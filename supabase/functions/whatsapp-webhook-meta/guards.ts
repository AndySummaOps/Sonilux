// Deterministic safety checks around the model. The prompt asks Gemini to
// follow the rules, but these checks make sure a slip never reaches a customer.

const ASKS_FOR_HUMAN_NL =
  /\b(mens|medewerker|iemand\s+(spreken|bellen)|(rik|rick|eigenaar)\s+(\w+\s+)?spreken|echte?\s+persoon|persoonlijk\s+contact|bel\s+me|bellen|terugbellen|telefonisch)\b/i;

const ASKS_FOR_HUMAN_EN =
  /\b((speak|talk)\s+(to|with)\s+(a|an|the|some\w*|your|rik|rick)\b|real\s+person|human|call\s+me|call\s+you|by\s+phone)/i;

// Checked on the customer's message, before calling the model. The model can
// also decide this itself; this makes sure a clear request is never missed.
export function asksForHuman(text: string): boolean {
  return ASKS_FOR_HUMAN_NL.test(text) || ASKS_FOR_HUMAN_EN.test(text);
}

const ASKS_ABOUT_PRICE =
  /(€|\b(\w*prijs\w*|\w*prijzen|kost|\w*kosten|\w*tarief|\w*tarieven|korting\w*|garantie\w*|goedkoop\w*|duur|borg|waarborgsom|euro|budget|price\w*|pricing|costs?|discount\w*|warranty|cheap\w*|expensive|deposit|how\s+much\s+(is|are|does|do|would))\b|\bhoeveel\s+(is|zijn)\s+(een|de|het)\b|\bwat\s+(rekenen|vragen)\s+jullie\b)/i;

// Only decides whether this is mentioned in the next message to Rik.
export function asksAboutPrice(text: string): boolean {
  return ASKS_ABOUT_PRICE.test(text);
}

// A real amount or absolute promise, not the topic itself: "prijzen mag ik
// niet noemen" must stay allowed.
const STATES_COMMITMENT =
  /([€£$]\s?\d|\d\s*[€£]|\d+\s*(euro'?s?|eur|pounds?|dollars?)\b|\d+\s*,-|\d+\s*%|\bgratis\b|\bgegarandeerd\b|\bfree\s+of\s+charge\b|\bfor\s+free\b|\bguaranteed\b)/i;

const PROMISES_AVAILABILITY =
  /\b(is|zijn|staat|staan)\s+(nog\s+|dan\s+|gewoon\s+)*(vrij|beschikbaar)\b|\b(wij|we)\s+(leveren|bezorgen|brengen)\b|\breservering\b|\bgereserveerd\b|\b(is|are)\s+(still\s+)?available\b|\bwe\s+(will\s+|can\s+)?deliver\b|\b(is|are|have)\s+reserved\b/i;

// "Verkrijgbaar in kleuren"-zinnen gaan over uitvoeringen, niet over een datum.
const ABOUT_VARIANTS =
  /\b(beschikbaar|available)\s+in\s+(verschillende|meerdere|diverse|alle|twee|warm|different|various|multiple|several|two|all)\b/i;

// Saying that you may not or cannot tell is exactly what we want.
const DECLINES =
  /\b(mag|kan)\b[^.!?]*\b(niet|niets|geen)\b|\b(niet|niets|geen)\b[^.!?]*\b(mag|kan)\b|\b(can(no|')t|can’t|not\s+allowed|not\s+able|unable|may\s+not)\b/i;

export type Violation = "price" | "availability";

// Checked on the model's reply, before sending it.
export function detectOutboundViolation(reply: string): Violation | null {
  if (STATES_COMMITMENT.test(reply)) return "price";
  for (const sentence of reply.split(/(?<=[.!?])\s+|\n+/)) {
    if (PROMISES_AVAILABILITY.test(sentence) && !DECLINES.test(sentence) && !ABOUT_VARIANTS.test(sentence)) {
      return "availability";
    }
  }
  return null;
}

type FixedMessage = "handover" | "price" | "availability" | "error";

const FIXED_MESSAGES: Record<"nl" | "en", Record<FixedMessage, string>> = {
  nl: {
    handover:
      "Prima! Ik geef je bericht door aan Rik van Sonilux; hij neemt zo snel mogelijk persoonlijk contact met je op.",
    price:
      "Als digitale assistent mag ik geen prijzen, kortingen of garanties noemen; dat bespreekt Rik persoonlijk met je. Ik help je wel graag met productadvies en je aanvraag. Waar ben je naar op zoek?",
    availability:
      "Als digitale assistent mag ik niets toezeggen over beschikbaarheid of levering; dat controleert Rik voor je. Ik help je wel graag met productadvies en je aanvraag. Waar ben je naar op zoek?",
    error: "Sorry, er ging even iets mis aan mijn kant. Wil je je bericht nog een keer sturen?",
  },
  en: {
    handover: "Of course! I'll pass your message on to Rik from Sonilux; he will contact you personally as soon as possible.",
    price:
      "As a digital assistant I'm not allowed to mention prices, discounts or guarantees; Rik will discuss those with you personally. I'm happy to help with product advice and your request. What are you looking for?",
    availability:
      "As a digital assistant I'm not allowed to make promises about availability or delivery; Rik will check that for you. I'm happy to help with product advice and your request. What are you looking for?",
    error: "Sorry, something went wrong on my side. Could you send your message again?",
  },
};

// Fixed messages exist in Dutch and English; other languages get English.
export function fixedMessage(kind: FixedMessage, language: string): string {
  return FIXED_MESSAGES[language === "nl" ? "nl" : "en"][kind];
}

const ENGLISH_WORDS =
  /\b(the|you|your|what|how|hello|hi|please|thanks|do|does|have|can|could|would|i|i'm|my|and|for|with|to|are|speak|call|me)\b/gi;
const DUTCH_WORDS =
  /\b(de|het|een|ik|je|jij|jullie|wat|hoe|hallo|hoi|graag|kan|kunnen|wil|voor|met|en|van|zijn|heb|hebben|mij|spreken|bellen|naar)\b/gi;

// Only used when the model hasn't told us the language.
export function guessLanguage(text: string): "nl" | "en" {
  const count = (re: RegExp) => text.match(re)?.length ?? 0;
  return count(ENGLISH_WORDS) > count(DUTCH_WORDS) ? "en" : "nl";
}

// Gemini tends to write Markdown; WhatsApp uses *bold* and plain "- " lists.
export function toWhatsappFormatting(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "*$1*")
    .replace(/__(.+?)__/g, "_$1_")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[*•]\s+/gm, "- ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function ensureIntro(reply: string, isFirstReply: boolean, language: string): string {
  if (!isFirstReply || /digital\w*\s+assist[ae]nt/i.test(reply)) return reply;
  if (language === "nl") return `Hoi! Ik ben de digitale assistent van Sonilux. ${reply}`;
  if (language === "en") return `Hi! I'm Sonilux's digital assistant. ${reply}`;
  return reply; // the prompt asks the model to introduce itself in the customer's language
}
