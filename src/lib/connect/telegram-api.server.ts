import { redactSecrets } from "./telegram-bot";

export type TelegramApiResult = { ok: true; result: unknown } | { ok: false; description: string };

export async function telegramApi(method: string, body: Record<string, unknown> = {}): Promise<TelegramApiResult> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (!token) return { ok: false, description: "Telegram is not configured." };
  let last = "Telegram did not respond.";
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(8000),
      });
      const payload = (await response.json().catch(() => null)) as { ok?: boolean; description?: string; result?: unknown } | null;
      if (response.ok && payload?.ok) return { ok: true, result: payload.result ?? null };
      last = redactSecrets(payload?.description || `Telegram returned ${response.status}.`);
      if (response.status !== 429 && response.status < 500) break;
    } catch (error) {
      last = redactSecrets(error instanceof Error ? error.message : "network");
    }
  }
  console.error(JSON.stringify({ level: "error", event: "telegram_api", method, message: last }));
  return { ok: false, description: last };
}

export async function telegramApiForm(method: string, form: FormData): Promise<TelegramApiResult> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (!token) return { ok: false, description: "Telegram is not configured." };
  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(12000),
    });
    const payload = (await response.json().catch(() => null)) as { ok?: boolean; description?: string; result?: unknown } | null;
    if (response.ok && payload?.ok) return { ok: true, result: payload.result ?? null };
    const description = redactSecrets(payload?.description || `Telegram returned ${response.status}.`);
    console.error(JSON.stringify({ level: "error", event: "telegram_api", method, message: description }));
    return { ok: false, description };
  } catch (error) {
    const description = redactSecrets(error instanceof Error ? error.message : "network");
    console.error(JSON.stringify({ level: "error", event: "telegram_api", method, message: description }));
    return { ok: false, description };
  }
}
