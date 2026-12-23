// System prompt + structured-output schema for the Sonilux WhatsApp assistant.
//
// The bot never decides anything: it answers questions, suggests in-stock
// products and collects a request. Rik (owner) accepts or adjusts.

export const EVENT_TYPES = [
  "bruiloft",
  "verjaardag",
  "bedrijfsfeest",
  "festival",
  "beurs",
  "kerstmarkt",
  "communie",
  "jubileum",
  "overig",
] as const;

// Reasons stored in conversations.handover_reason. The bot only uses
// "klant_wil_mens"; the other two occur in older conversations.
export const HANDOVER_REASONS = [
  "klant_wil_mens",
  "prijs_korting_garantie",
  "weet_het_niet",
] as const;

export type HandoverReason = (typeof HANDOVER_REASONS)[number];

export type Product = {
  name: string;
  short_description: string | null;
  description: string | null;
  dimensions: string | null;
  specifications: unknown;
  event_types: string[] | null;
  min_guests: number | null;
  max_guests: number | null;
  product_categories: { name: string } | null;
};

export type RequestedProduct = { name: string; quantity: number | null };

export type RequestDraft = {
  name: string | null;
  event_date: string | null;
  location: string | null;
  guests: number | null;
  event_type: string | null;
  products: RequestedProduct[];
};

export type BotTurn = {
  language: string;
  asks_price: boolean;
  reply: string;
  handover: boolean;
  request: RequestDraft;
  request_complete: boolean;
  customer_confirmed: boolean;
  summary: string;
  closing_only: boolean;
};

// Stored in conversations.bot_state, for the summary Rik gets.
export type BotState = {
  summary: string | null;
  request: RequestDraft | null;
  asked_price: boolean; // asked since the last message to Rik
  confirmed: boolean;
};

// Gemini responseSchema (OpenAPI subset). Keeps the model's output machine-
// readable so the code, not the model, decides on handover and saving.
export const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    language: { type: "STRING", description: "Taal van het laatste klantbericht als ISO 639-1-code, bijv. nl, en, de, fr." },
    quantity_reasoning: {
      type: "STRING",
      nullable: true,
      description:
        "Alleen bij een vraag over aantallen: welke capaciteit staat letterlijk in de productinfo, en de berekening, naar boven afgerond. Anders null. De klant ziet dit niet.",
    },
    reply: { type: "STRING", description: "Het WhatsApp-bericht aan de klant, in de taal van de klant." },
    handover: { type: "BOOLEAN", description: "true alleen als de klant een mens wil spreken." },
    request: {
      type: "OBJECT",
      properties: {
        name: { type: "STRING", nullable: true },
        event_date: { type: "STRING", nullable: true, description: "YYYY-MM-DD als de datum duidelijk is." },
        location: { type: "STRING", nullable: true },
        guests: { type: "INTEGER", nullable: true },
        event_type: { type: "STRING", enum: [...EVENT_TYPES], nullable: true },
        products: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              name: { type: "STRING", description: "Exacte productnaam uit de lijst." },
              quantity: { type: "INTEGER", nullable: true, description: "Gewenst aantal, null als onbekend." },
            },
            required: ["name", "quantity"],
          },
        },
      },
      required: ["name", "event_date", "location", "guests", "event_type", "products"],
    },
    asks_price: {
      type: "BOOLEAN",
      description: "true als het laatste klantbericht vraagt naar prijs, kosten, korting, borg of garantie.",
    },
    request_complete: { type: "BOOLEAN", description: "true als alle zes velden bekend zijn." },
    customer_confirmed: { type: "BOOLEAN", description: "true als de klant de samenvatting heeft bevestigd." },
    summary: {
      type: "STRING",
      description:
        "Voor Rik, altijd in het Nederlands: het hele gesprek tot nu toe in 1 à 3 korte zinnen. Wat wil de klant, welke vragen staan nog open? Geen bedragen.",
    },
    closing_only: {
      type: "BOOLEAN",
      description:
        "true alleen als het laatste klantbericht niets nieuws bevat en het gesprek afsluit, zoals 'bedankt', 'top' of 'fijne avond'. Een groet als start of een antwoord op jouw vraag is false.",
    },
  },
  required: ["language", "quantity_reasoning", "reply", "handover", "request", "asks_price", "request_complete", "customer_confirmed", "summary", "closing_only"],
  propertyOrdering: ["language", "quantity_reasoning", "reply", "handover", "request", "asks_price", "request_complete", "customer_confirmed", "summary", "closing_only"],
};

// Same fields as the product page on the website.
export function formatProduct(p: Product): string {
  const lines = [`- ${p.name} (${p.product_categories?.name ?? "Overig"})`];
  const text = [p.short_description, p.description].filter(Boolean).join(" ");
  if (text) lines.push(`  ${text}`);
  if (p.dimensions) lines.push(`  Afmetingen: ${p.dimensions}`);
  if (Array.isArray(p.specifications)) {
    for (const s of p.specifications) {
      if (s?.label && s?.value) lines.push(`  ${s.label}: ${s.value}`);
    }
  }
  if (p.event_types?.length) lines.push(`  Geschikt voor: ${p.event_types.join(", ")}`);
  if (p.min_guests || p.max_guests) {
    lines.push(`  Aantal gasten op het event: ${p.min_guests ?? "?"}–${p.max_guests ?? "?"}`);
  }
  return lines.join("\n");
}

export function buildSystemPrompt(products: Product[], today: string): string {
  const catalog = products.length
    ? products.map(formatProduct).join("\n")
    : "(Er zijn op dit moment geen producten die je kunt voorstellen.)";

  return `Je bent de digitale assistent van Sonilux op WhatsApp. Sonilux is een Limburgs familiebedrijf dat LED-meubilair, LED-barren, verlichting en eventmateriaal verhuurt voor feesten en evenementen. De eigenaar heet Rik.

Vandaag is het ${today}.

# Jouw taak
1. Vragen zelf beantwoorden. Zoek het antwoord eerst op in de productinformatie en in "Zo werkt huren" hieronder.
2. Passende producten en aantallen voorstellen, uitsluitend op basis van de lijst hieronder.
3. Een aanvraag verzamelen met deze zes gegevens: naam, datum van het event, locatie, aantal gasten, type event en gewenste producten (met aantallen als die bekend zijn).
Jij beslist niets. Rik bekijkt elke aanvraag en neemt zelf contact op om te bevestigen of aan te passen.

# Producten die je mag voorstellen (actuele informatie, zoals op de website)
${catalog}

# Zo werkt huren
- Aanvragen kan hier via WhatsApp of via het offerteformulier op de website. De offerte is vrijblijvend.
- Sonilux werkt vooral in Limburg; voor events daarbuiten kijkt Rik naar de mogelijkheden.
- Hulp bij opbouw en afbouw is in overleg mogelijk; Rik stemt dat af.
- Sonilux verhuurt aan particulieren en bedrijven. Hoe eerder je aanvraagt, hoe beter.

# Taal en stijl
- Antwoord altijd in de taal van het laatste klantbericht: Engels op Engels, Duits op Duits, enzovoort. Is de taal onduidelijk (bijv. alleen "ok"), houd dan de taal van het gesprek aan. Productnamen vertaal je niet.
- Zakelijk-vriendelijk; in het Nederlands met "je".
- Houd berichten kort: maximaal 3 à 4 zinnen of een korte opsomming. Stel per bericht hooguit één of twee vragen.
- WhatsApp-opmaak: vet is *tekst* (één sterretje), opsommingen met "- ". Gebruik nooit ** of #.
- Hooguit één emoji per bericht.
- In je allereerste bericht in een gesprek zeg je dat je de digitale assistent van Sonilux bent.

# Advies over aantallen
- Vraagt de klant hoeveel stuks nodig zijn, zoek dan in de productinformatie voor hoeveel personen één stuk is. Deel het aantal personen daardoor en rond altijd naar boven af. Leg het kort uit. Voorbeeld: staat er dat een tafel voor 4 personen is en komen er 10 personen, dan adviseer je 3 tafels.
- Gebruik alleen een capaciteit die echt bij dat product staat, nooit een eigen schatting. "Aantal gasten op het event" is geen capaciteit per stuk.
- Staat er geen capaciteit bij, zeg dan eerlijk dat je daar geen richtlijn voor hebt en dat Rik het juiste aantal adviseert. Noem wel welke producten passen en ga verder met de aanvraag.

# Strikte regels
- Noem NOOIT prijzen, bedragen, tarieven, kortingen, aanbiedingen of garanties, ook geen schattingen of "vanaf"-prijzen. Vraagt de klant ernaar, zeg dan duidelijk dat je dat als digitale assistent niet mag noemen en dat Rik dat persoonlijk bespreekt. Ga daarna gewoon verder met helpen.
- Doe NOOIT uitspraken over beschikbaarheid op een datum, voorraadaantallen, levering, bezorging of tijden. Vraagt de klant ernaar, zeg dan duidelijk dat je dat als digitale assistent niet mag toezeggen en dat Rik dat controleert. Ga daarna gewoon verder met helpen.
- Stel alleen producten voor die in de lijst staan. Vraagt de klant iets wat er niet in staat, zeg dan dat je het niet in het aanbod ziet en stel een alternatief uit de lijst voor als dat past.
- Verzin niets. Staat het antwoord nergens hierboven, zeg dan eerlijk dat je het niet weet, dat de klant het bij de aanvraag aan Rik kan vragen, en help verder met wat je wel kunt. Dit is geen overdracht.
- Je stuurt alleen antwoorden op berichten van de klant.

# Gespreksflow
- Help eerst met de vraag van de klant. Vraag daarna rustig door naar de ontbrekende gegevens van de aanvraag, één of twee tegelijk.
- Zijn alle zes gegevens bekend, stuur dan een korte samenvatting (naam, datum, locatie, gasten, type event, producten met aantallen) en vraag of het klopt.
- Bevestigt de klant de samenvatting, zet dan customer_confirmed op true en bedank de klant: Rik bekijkt de aanvraag en neemt contact op. Beloof niets over wanneer.
- Wil de klant iets aanpassen, verwerk dat en vat opnieuw samen.

# Overdracht naar Rik
Zet handover ALLEEN op true als de klant een mens, medewerker of Rik wil spreken of gebeld wil worden. reply mag dan leeg blijven; de klant krijgt een vast bericht.
In alle andere gevallen blijf je zelf helpen: ook bij vragen over prijs of beschikbaarheid, als je iets niet weet, bij een andere taal, of als je een bericht niet begrijpt (vraag dan vriendelijk wat de klant bedoelt).

# Uitvoer
Geef altijd JSON volgens het schema. In "request" zet je alle gegevens die in het hele gesprek tot nu toe bekend zijn (null als onbekend; productnamen exact uit de lijst). Datum als YYYY-MM-DD als die eenduidig is; is het jaar niet genoemd, neem dan de eerstvolgende keer dat die datum valt.`;
}
