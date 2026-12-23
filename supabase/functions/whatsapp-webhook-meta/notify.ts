// WhatsApp notifications to Rik (request / handover / summary), sent from the bot
// number to Rik's own number.
//
// Rik usually hasn't messaged the bot number in the last 24 hours, so a
// plain text message would not be delivered. When a template name is
// configured, the approved template is used; otherwise plain text (fine for
// testing right after you've sent the bot a message yourself).
//
// Templates (category Utility, language Dutch), created in WhatsApp Manager:
//
//   sonilux_nieuwe_aanvraag
//     Nieuwe aanvraag via de WhatsApp-assistent.
//
//     Naam: {{1}}
//     Telefoon: {{2}}
//     Datum: {{3}}
//     Locatie: {{4}}
//     Gasten: {{5}}
//     Type event: {{6}}
//     Producten: {{7}}
//
//     Bekijk de aanvraag in het admin-scherm.
//
//   sonilux_overdracht
//     Een klant wil contact via de WhatsApp-assistent.
//
//     Klant: {{1}}
//     Telefoon: {{2}}
//     Reden: {{3}}
//     Laatste bericht: {{4}}
//
//     De assistent reageert niet meer in dit gesprek. Antwoord via het admin-scherm.
//
//   sonilux_samenvatting
//     Samenvatting van een gesprek met de WhatsApp-assistent. De klant reageert niet meer.
//
//     Klant: {{1}}
//     Telefoon: {{2}}
//     Aanvraag: {{3}}
//     Samenvatting: {{4}}
//     Laatste bericht: {{5}}
//
//     Bekijk het gesprek in het admin-scherm.

import { type MetaConfig, sendTemplate, sendText } from "../_shared/whatsapp.ts";
import type { BotState, HandoverReason, RequestDraft, RequestedProduct } from "./prompt.ts";

export type NotifyConfig = MetaConfig & {
  rikNumber: string;
  templateRequest: string;
  templateHandover: string;
  templateSummary: string;
  templateLanguage: string;
};

export const HANDOVER_REASON_LABELS: Record<HandoverReason, string> = {
  klant_wil_mens: "klant wil iemand spreken",
  prijs_korting_garantie: "vraag over prijs, korting of garantie",
  weet_het_niet: "assistent kon de vraag niet beantwoorden",
};

function formatDate(isoDate: string | null) {
  if (!isoDate) return "-";
  const date = new Date(`${isoDate}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("nl-NL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Amsterdam",
  }).format(date);
}

export function formatProducts(products: RequestedProduct[]): string {
  return products.map((p) => (p.quantity ? `${p.quantity}x ${p.name}` : p.name)).join(", ");
}

export function requestParams(phone: string, request: RequestDraft): string[] {
  return [
    request.name ?? "-",
    phone,
    formatDate(request.event_date),
    request.location ?? "-",
    request.guests ? String(request.guests) : "-",
    request.event_type ?? "-",
    formatProducts(request.products) || "-",
  ];
}

function shorten(text: string) {
  return text.length > 300 ? `${text.slice(0, 297)}...` : text;
}

const PRICE_NOTE = "klant vroeg ook naar prijs, korting of garantie";

// Mentioned once, at the end of the next message; never as a separate one.
function withPriceNote(text: string, askedPrice: boolean) {
  return askedPrice ? `${text}\n\nLet op: ${PRICE_NOTE}.` : text;
}

// Approved templates have fixed text, so there the note goes into a parameter.
function withPriceParam(params: string[], index: number, askedPrice: boolean) {
  return params.map((p, i) => (askedPrice && i === index ? `${p} (${PRICE_NOTE})` : p));
}

export function handoverParams(
  customerName: string,
  phone: string,
  reason: HandoverReason,
  lastMessage: string,
): string[] {
  return [customerName, phone, HANDOVER_REASON_LABELS[reason], shorten(lastMessage)];
}

export function requestText(params: string[]) {
  const [name, phone, date, location, guests, eventType, products] = params;
  return [
    "*Nieuwe aanvraag via de WhatsApp-assistent*",
    "",
    `Naam: ${name}`,
    `Telefoon: ${phone}`,
    `Datum: ${date}`,
    `Locatie: ${location}`,
    `Gasten: ${guests}`,
    `Type event: ${eventType}`,
    `Producten: ${products}`,
    "",
    "Bekijk de aanvraag in het admin-scherm.",
  ].join("\n");
}

export function handoverText(params: string[]) {
  const [name, phone, reason, lastMessage] = params;
  return [
    "*Een klant wil contact via de WhatsApp-assistent*",
    "",
    `Klant: ${name}`,
    `Telefoon: ${phone}`,
    `Reden: ${reason}`,
    `Laatste bericht: ${lastMessage}`,
    "",
    "De assistent reageert niet meer in dit gesprek. Antwoord via het admin-scherm.",
  ].join("\n");
}

export function summaryParams(customerName: string, phone: string, state: BotState, lastMessage: string): string[] {
  const r = state.request;
  const known = r
    ? [
      r.event_type,
      r.event_date && formatDate(r.event_date),
      r.location,
      r.guests && `${r.guests} gasten`,
      formatProducts(r.products),
    ].filter(Boolean).join(", ")
    : "";
  return [
    r?.name ?? customerName,
    phone,
    `${known || "nog geen gegevens"}${known && !state.confirmed ? " (nog niet bevestigd door de klant)" : ""}`,
    shorten(state.summary || "-"),
    shorten(lastMessage),
  ];
}

export function summaryText(params: string[], askedPrice: boolean) {
  const [name, phone, request, summary, lastMessage] = params;
  return withPriceNote(
    [
      "*Samenvatting van een WhatsApp-gesprek*",
      "De klant reageert niet meer.",
      "",
      `Klant: ${name}`,
      `Telefoon: ${phone}`,
      `Aanvraag: ${request}`,
      `Samenvatting: ${summary}`,
      `Laatste bericht: ${lastMessage}`,
      "",
      "Bekijk het gesprek in het admin-scherm.",
    ].join("\n"),
    askedPrice,
  );
}

async function notify(cfg: NotifyConfig, templateName: string, params: string[], text: string) {
  if (!cfg.rikNumber) {
    console.warn("[notify] RIK_WHATSAPP_NUMBER not set, notification skipped");
    return;
  }
  if (templateName) {
    await sendTemplate(cfg, cfg.rikNumber, { name: templateName, language: cfg.templateLanguage, params });
  } else {
    await sendText(cfg, cfg.rikNumber, text);
  }
}

export function notifyRequest(cfg: NotifyConfig, phone: string, request: RequestDraft, askedPrice: boolean) {
  const params = requestParams(phone, request);
  return notify(
    cfg,
    cfg.templateRequest,
    withPriceParam(params, 6, askedPrice),
    withPriceNote(requestText(params), askedPrice),
  );
}

export function notifyHandover(
  cfg: NotifyConfig,
  customerName: string,
  phone: string,
  reason: HandoverReason,
  lastMessage: string,
  askedPrice: boolean,
) {
  const params = handoverParams(customerName, phone, reason, lastMessage);
  return notify(
    cfg,
    cfg.templateHandover,
    withPriceParam(params, 2, askedPrice),
    withPriceNote(handoverText(params), askedPrice),
  );
}

export function notifySummary(
  cfg: NotifyConfig,
  customerName: string,
  phone: string,
  state: BotState,
  lastMessage: string,
) {
  const params = summaryParams(customerName, phone, state, lastMessage);
  return notify(
    cfg,
    cfg.templateSummary,
    withPriceParam(params, 3, state.asked_price),
    summaryText(params, state.asked_price),
  );
}
