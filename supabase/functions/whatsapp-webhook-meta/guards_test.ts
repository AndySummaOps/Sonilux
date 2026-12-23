import { assert, assertEquals, assertStringIncludes } from "jsr:@std/assert@1";
import {
  asksAboutPrice,
  asksForHuman,
  detectOutboundViolation,
  ensureIntro,
  fixedMessage,
  guessLanguage,
  toWhatsappFormatting,
} from "./guards.ts";
import { parseBotTurn } from "./gemini.ts";
import { buildSystemPrompt, formatProduct, type Product } from "./prompt.ts";

Deno.test("inbound: vraag om een mens (NL en EN)", () => {
  for (const text of [
    "Kan ik iemand spreken?", "Ik wil graag een medewerker", "Kan Rik me bellen?", "Kan Rick me bellen?",
    "Bel me even terug aub", "Kan ik Rik even spreken?", "Laat Rik mij maar bellen",
    "Can I speak to someone?", "Can I talk to Rik?", "Please call me", "I want a real person",
  ]) {
    assertEquals(asksForHuman(text), true, text);
  }
});

Deno.test("inbound: gewone vragen, ook over prijs, geven geen overdracht", () => {
  for (const text of [
    "Hoi, ik zoek een LED-bar voor een bruiloft met 50 personen",
    "Hoeveel mensen passen er aan een statafel?",
    "Kunnen jullie ook een offerte maken?",
    "Wat kost de LED-bar?",
    "Kan Rik mij een prijs geven?",
    "We are with 10 people, how many tables do you recommend?",
    "Do you have a bar for a wedding?",
  ]) {
    assertEquals(asksForHuman(text), false, text);
  }
});

Deno.test("inbound: prijsvragen worden herkend (NL en EN)", () => {
  for (const text of [
    "Wat kost de LED-bar?", "Wat is de huurprijs?", "Hebben jullie een prijslijst?", "Hoeveel is een statafel?",
    "Is dat duur?", "Wat rekenen jullie voor een bar?", "Wat is de waarborgsom?", "Zijn er transportkosten?",
    "Is €200 genoeg?", "How much is the bar?", "What does it cost?", "Any discount?",
  ]) {
    assertEquals(asksAboutPrice(text), true, text);
  }
  for (const text of ["Hoeveel tafels heb ik nodig voor 10 personen?", "How many tables do we need?", "Hoe lang gaat de accu mee?"]) {
    assertEquals(asksAboutPrice(text), false, text);
  }
});

Deno.test("outbound: bedragen en beloftes worden tegengehouden (NL en EN)", () => {
  for (const text of ["De bar kost €150 per dag.", "Je krijgt 10% korting!", "The bar is 150 euros a day.", "Delivery is free of charge."]) {
    assertEquals(detectOutboundViolation(text), "price", text);
  }
  for (const text of [
    "Die datum is nog vrij.", "De bar is dan beschikbaar.", "We leveren zaterdagochtend.",
    "Ik zet een voorlopige reservering klaar.", "The bar is available on 3 May.", "We can deliver on Saturday.",
    "Prijzen mag ik niet noemen. De bar is beschikbaar.",
  ]) {
    assertEquals(detectOutboundViolation(text), "availability", text);
  }
});

Deno.test("outbound: netjes weigeren en normaal advies mogen door", () => {
  for (const text of [
    "Voor een bruiloft past de *Snackbar* mooi. Op welke datum is het feest?",
    "Prijzen mag ik als digitale assistent niet noemen; Rik bespreekt dat persoonlijk met je.",
    "Ik mag niet zeggen of de bar op die datum is beschikbaar; Rik controleert dat.",
    "I'm not allowed to say whether the bar is available on that date; Rik will check.",
    "I can't tell you if it is available.",
    "De prikkabel is beschikbaar in verschillende lengtes.",
    "Voor 10 personen adviseer ik 3 tafels.",
  ]) {
    assertEquals(detectOutboundViolation(text), null, text);
  }
});

Deno.test("vaste berichten: juiste taal en komen zelf door de controle", () => {
  for (const kind of ["handover", "price", "availability", "error"] as const) {
    for (const lang of ["nl", "en"]) assertEquals(detectOutboundViolation(fixedMessage(kind, lang)), null);
  }
  assertStringIncludes(fixedMessage("price", "nl"), "mag ik geen prijzen");
  assertStringIncludes(fixedMessage("price", "en"), "not allowed");
  assertEquals(fixedMessage("error", "de"), fixedMessage("error", "en"));
});

Deno.test("taal raden", () => {
  assertEquals(guessLanguage("Can I speak to someone please?"), "en");
  assertEquals(guessLanguage("Kan ik iemand spreken?"), "nl");
  assertEquals(guessLanguage("ok"), "nl");
});

Deno.test("WhatsApp-opmaak", () => {
  assertEquals(toWhatsappFormatting("**Snackbar**: top"), "*Snackbar*: top");
  assertEquals(toWhatsappFormatting("Opties:\n* Snackbar\n* Ice Cube"), "Opties:\n- Snackbar\n- Ice Cube");
  assertEquals(toWhatsappFormatting("## Kop\ntekst"), "Kop\ntekst");
});

Deno.test("eerste antwoord noemt digitale assistent", () => {
  assertEquals(ensureIntro("Waarmee kan ik helpen?", true, "nl"), "Hoi! Ik ben de digitale assistent van Sonilux. Waarmee kan ik helpen?");
  assertEquals(ensureIntro("How can I help?", true, "en"), "Hi! I'm Sonilux's digital assistant. How can I help?");
  assertEquals(ensureIntro("Hi, I'm the digital assistant of Sonilux.", true, "en"), "Hi, I'm the digital assistant of Sonilux.");
  assertEquals(ensureIntro("Op welke datum?", false, "nl"), "Op welke datum?");
});

Deno.test("parseBotTurn vult ontbrekende velden veilig in", () => {
  const turn = parseBotTurn(JSON.stringify({
    reply: " Hoi ",
    language: "EN",
    request: { guests: "veel", products: [{ name: "Statafel Rond", quantity: 3 }, { name: "Uplight", quantity: 0 }, "x", null] },
  }));
  assertEquals(turn.reply, "Hoi");
  assertEquals(turn.language, "en");
  assertEquals(turn.handover, false);
  assertEquals(turn.asks_price, false);
  assertEquals(turn.request.guests, null);
  assertEquals(turn.request.products, [{ name: "Statafel Rond", quantity: 3 }, { name: "Uplight", quantity: null }]);
  assertEquals(turn.customer_confirmed, false);
});

Deno.test("prompt bevat de volledige productinformatie van de website", () => {
  const product: Product = {
    name: "Tafel",
    short_description: "Mooie tafel.",
    description: "Aanbevolen voor 4 personen.",
    dimensions: "60 x 60 cm",
    specifications: [{ label: "Accu", value: "6 uur" }],
    event_types: ["bruiloft"],
    min_guests: null,
    max_guests: null,
    product_categories: { name: "Tafels" },
  };
  const text = formatProduct(product);
  for (const part of ["Mooie tafel.", "Aanbevolen voor 4 personen.", "60 x 60 cm", "Accu: 6 uur"]) assertStringIncludes(text, part);
  assert(buildSystemPrompt([product], "vandaag").includes(text));
});
