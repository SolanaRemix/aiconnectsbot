import { createFileRoute } from "@tanstack/react-router";
import { receiveTelegramWebhook } from "@/lib/connect/telegram-webhook.server";

export const Route = createFileRoute("/api/v1/telegram/webhook")({
  server: {
    handlers: {
      POST: ({ request }) => receiveTelegramWebhook(request),
    },
  },
});
