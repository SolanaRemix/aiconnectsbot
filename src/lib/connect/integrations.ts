export type IntegrationState = "NOT_CONFIGURED" | "CONFIGURED" | "CONNECTED" | "TESTED" | "VERIFIED" | "BLOCKED";

export type IntegrationRow = { id: string; label: string; state: IntegrationState; detail: string };

/** A present secret is never CONNECTED or VERIFIED by itself. */
export function integrationBoard(input: {
  telegramToken: boolean;
  telegramSecret: boolean;
  publicHttps: boolean;
  telegramWebhookVerified: boolean;
  xaiKey: boolean;
  emailProvider: boolean;
  objectStorage: boolean;
  ageProvider: boolean;
}): IntegrationRow[] {
  let telegram: IntegrationState = "NOT_CONFIGURED";
  let telegramDetail = "TELEGRAM_BOT_TOKEN and TELEGRAM_WEBHOOK_SECRET are unset. @AiConnectsBot is reserved and has not been changed.";
  if (input.telegramWebhookVerified) {
    telegram = "VERIFIED";
    telegramDetail = "Telegram confirmed the webhook URL for @AiConnectsBot.";
  } else if (input.telegramToken && input.telegramSecret && input.publicHttps) {
    telegram = "CONFIGURED";
    telegramDetail = "Secrets and an https URL exist. Register @AiConnectsBot in Admin. A key alone is not a connection.";
  } else if (input.telegramToken || input.telegramSecret) {
    telegram = "BLOCKED";
    telegramDetail = "Only part of the Telegram setup is present. Both secrets and the https URL are required.";
  }

  return [
    { id: "telegram", label: "Telegram @AiConnectsBot", state: telegram, detail: telegramDetail },
    {
      id: "xai",
      label: "xAI",
      state: input.xaiKey ? "CONFIGURED" : "NOT_CONFIGURED",
      detail: input.xaiKey
        ? "XAI_API_KEY is present. That is not a verified provider response. Use AI from a profile or message to spend a real request."
        : "XAI_API_KEY is absent. AI stays unavailable. No reply is invented.",
    },
    {
      id: "email",
      label: "Email verification",
      state: input.emailProvider ? "CONFIGURED" : "BLOCKED",
      detail: input.emailProvider
        ? "An email provider is configured. Delivery still has to be tested."
        : "No email provider is configured. Addresses are not verified. Publication is not treated as a verified-email launch.",
    },
    {
      id: "storage",
      label: "Private photo storage",
      state: input.objectStorage ? "CONFIGURED" : "BLOCKED",
      detail: input.objectStorage
        ? "Object storage credentials exist. Uploads are not switched until signed URLs are tested."
        : "Photos remain in the database. Private object storage is not configured.",
    },
    {
      id: "age",
      label: "Age assurance",
      state: input.ageProvider ? "CONFIGURED" : "BLOCKED",
      detail: input.ageProvider
        ? "An age-assurance provider is named. A verified badge is still not issued without a provider result."
        : "Only a self-declared date of birth is collected. No verified-age badge is shown.",
    },
  ];
}
