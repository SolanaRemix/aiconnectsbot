/** Shared brand language. Not a credential and not a claim of live Telegram registration. */
export const BRAND_NAME = "GODS CONNECT AI";
export const BRAND_TAGLINE = "MEET BEYOND BOUNDARIES.";
export const BOT_DISPLAY_NAME = "GODS CONNECT AI | Global Connections";

/** The sentence supplied for Telegram's short description. The API allows 120 characters. */
export const REQUESTED_SHORT_DESCRIPTION =
  "Meet people worldwide. AI-powered dating, friendship and meaningful connections. Discover your people. Start connecting.";

export const TELEGRAM_LIMITS = {
  name: 64,
  shortDescription: 120,
  description: 512,
  commandDescription: 256,
} as const;

function within(value: string, limit: number): string {
  return value.length <= limit ? value : value.slice(0, limit).trim();
}

/** Kept inside the 120-character About limit while preserving the supplied opening. */
export const BOT_SHORT_DESCRIPTION = within(
  REQUESTED_SHORT_DESCRIPTION.length <= TELEGRAM_LIMITS.shortDescription
    ? REQUESTED_SHORT_DESCRIPTION
    : "Meet people worldwide. AI-powered dating, friendship and meaningful connections. Discover your people.",
  TELEGRAM_LIMITS.shortDescription,
);

export const BOT_DESCRIPTION = within(
  "GODS CONNECT AI helps adults meet beyond boundaries. One profile is for dating, friendship, and language exchange with people in other cities and countries. AI can draft an introduction or a translation. You approve every word. A match exists only when both people like each other. Practice cards are labeled and are not members. Open the Mini App to begin.",
  TELEGRAM_LIMITS.description,
);

export const BOT_WELCOME = [
  "GODS CONNECT AI",
  "Meet beyond boundaries.",
  "",
  "You are in the official bot @AiConnectsBot. This is for adults 18 and over who want dating, friendship, or language exchange.",
  "",
  "Open the Mini App to create one real profile. A match happens only when both people like each other. Practice cards are labeled and are not members. AI can draft words for you. It never sends them, and it never invents a match.",
  "",
  "Start with /app, /discover, /premium, or /referral. /help lists every command.",
].join("\n");

export function botIdentity() {
  return {
    name: BOT_DISPLAY_NAME,
    description: BOT_DESCRIPTION,
    shortDescription: BOT_SHORT_DESCRIPTION,
    welcome: BOT_WELCOME,
    menuLabel: "Open app",
    shortWasTrimmed: BOT_SHORT_DESCRIPTION !== REQUESTED_SHORT_DESCRIPTION,
  };
}

export function brandFieldErrors(): string[] {
  const errors: string[] = [];
  const copy = botIdentity();
  if (!copy.name.trim() || copy.name.length > TELEGRAM_LIMITS.name) errors.push("Bot display name is outside Telegram's 0–64 character limit.");
  if (copy.shortDescription.length > TELEGRAM_LIMITS.shortDescription) errors.push("Short description exceeds 120 characters.");
  if (copy.description.length > TELEGRAM_LIMITS.description) errors.push("Description exceeds 512 characters.");
  if (copy.menuLabel.length > 64) errors.push("Menu label is too long.");
  return errors;
}
