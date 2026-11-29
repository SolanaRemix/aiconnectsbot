/** Public identity of the existing bot. Not a credential. */
export const EXPECTED_BOT_USERNAME = "AiConnectsBot";

export const BOT_COMMANDS = [
  { command: "start", description: "Start GODS CONNECT" },
  { command: "help", description: "Show commands" },
  { command: "app", description: "Open the Mini App" },
  { command: "profile", description: "How profiles work" },
  { command: "discover", description: "How discovery works" },
  { command: "matches", description: "How matches work" },
  { command: "likes", description: "Daily likes and plans" },
  { command: "settings", description: "Privacy and pause" },
  { command: "premium", description: "Membership, not a promise" },
  { command: "referral", description: "Your referral code" },
  { command: "privacy", description: "Privacy policy" },
  { command: "terms", description: "Terms of service" },
  { command: "support", description: "Contact support" },
  { command: "report", description: "How to report someone" },
  { command: "paysupport", description: "Stars payment help" },
  { command: "deleteaccount", description: "How account deletion works" },
] as const;

export const REQUIRED_COMMANDS = BOT_COMMANDS.map((item) => `/${item.command}`);

const BOT_DESCRIPTION =
  "GODS CONNECT AI helps adults find dating, friendship, and language exchange. Open the Mini App to use your real profile. Practice cards are labeled and are not members.";

const BOT_SHORT_DESCRIPTION = "Adult social discovery. Matches only when both people like each other.";

export function botProfileCopy() {
  return { description: BOT_DESCRIPTION, shortDescription: BOT_SHORT_DESCRIPTION };
}

export function isExpectedBot(username: string | null | undefined): boolean {
  return (username ?? "").replace(/^@/, "").toLowerCase() === EXPECTED_BOT_USERNAME.toLowerCase();
}

export function redactSecrets(text: string): string {
  return text.replace(/\b\d{6,}:[A-Za-z0-9_-]{20,}\b/g, "[redacted]");
}

export function telegramReadiness(input: { token: boolean; secret: boolean; publicAppUrl: string }): {
  ready: boolean;
  blocked: string[];
  webhookUrl: string;
  miniAppUrl: string;
} {
  const blocked: string[] = [];
  if (!input.token) {
    blocked.push("TELEGRAM_BOT_TOKEN is not set in the host secret store. The existing @AiConnectsBot token must be added there. Do not put it in the repository, the website, or a chat.");
  }
  if (!input.secret) {
    blocked.push("TELEGRAM_WEBHOOK_SECRET is not set. Generate a long random secret in the host secret store. The app sends it to Telegram only during webhook registration.");
  }
  const url = input.publicAppUrl.trim().replace(/\/$/, "");
  if (!url) {
    blocked.push("No public app URL is saved. Set the deployed https address in Admin before registering the webhook. A private preview is not a Telegram webhook target.");
  } else if (!/^https:\/\//i.test(url)) {
    blocked.push("The public app URL must be https. Telegram will not deliver webhooks to any other scheme.");
  }
  return {
    ready: blocked.length === 0,
    blocked,
    webhookUrl: /^https:\/\//i.test(url) ? `${url}/api/v1/telegram/webhook` : "",
    miniAppUrl: /^https:\/\//i.test(url) ? `${url}/app` : "",
  };
}
