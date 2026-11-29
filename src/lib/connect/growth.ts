export const CONTENT_KINDS = ["campaign", "caption", "article", "telegram", "brand", "translation", "hashtags"] as const;
export type ContentKind = (typeof CONTENT_KINDS)[number];

export function isContentKind(value: string): value is ContentKind {
  return (CONTENT_KINDS as readonly string[]).includes(value);
}

export function referralCredit(input: { ownerId: string; referredId: string; approved: boolean; alreadyCredited: boolean }): "ignore" | "duplicate" | "record" | "reward" {
  if (!input.ownerId || input.ownerId === input.referredId) return "ignore";
  if (input.alreadyCredited) return "duplicate";
  return input.approved ? "reward" : "record";
}

export function publishDecision(input: { draftStatus: string; automationEnabled: boolean; channel: string; token: boolean }): { ok: true } | { ok: false; error: string } {
  if (input.draftStatus !== "approved") return { ok: false, error: "Approve the draft before it can be published. Nothing was sent." };
  if (!input.automationEnabled) return { ok: false, error: "Growth automation is paused. Nothing was sent." };
  if (!input.channel.trim()) return { ok: false, error: "No Telegram channel is saved. Nothing was sent." };
  if (!input.token) return { ok: false, error: "Telegram is not configured. Nothing was sent." };
  return { ok: true };
}

export type SocialState = "NOT_CONFIGURED" | "CONFIGURED" | "VERIFIED" | "BLOCKED";

export function socialBoard(input: { telegramChannel: string; telegramToken: boolean; telegramPublishVerified: boolean }): { id: string; label: string; state: SocialState; detail: string }[] {
  let telegram: SocialState = "NOT_CONFIGURED";
  let detail = "No channel is saved. The bot will not post anywhere.";
  if (input.telegramPublishVerified) {
    telegram = "VERIFIED";
    detail = "A reviewed draft was sent to the saved Telegram channel.";
  } else if (input.telegramChannel && input.telegramToken) {
    telegram = "CONFIGURED";
    detail = "A channel and bot token exist. That is not a successful post.";
  } else if (input.telegramChannel || input.telegramToken) {
    telegram = "BLOCKED";
    detail = "Channel publishing needs both a saved channel and the bot token.";
  }
  const absent = (label: string) => ({
    id: label.toLowerCase(),
    label,
    state: "NOT_CONFIGURED" as const,
    detail: "No official API authorization is stored. Login scraping is not used.",
  });
  return [
    { id: "telegram_channel", label: "Telegram channel", state: telegram, detail },
    absent("Instagram"),
    absent("Facebook"),
    absent("TikTok"),
    absent("YouTube"),
  ];
}
