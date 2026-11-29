import { getSql } from "../db.ts";
import { safeEqual } from "./telegram";
import { handleTelegramUpdate } from "./telegram-update.server.ts";
import { nid } from "./repo.server";

export async function receiveTelegramWebhook(request: Request): Promise<Response> {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim() ?? "";
  if (!secret || !process.env.TELEGRAM_BOT_TOKEN?.trim()) {
    return Response.json({ ok: false, error: "Telegram webhook is not configured." }, { status: 503 });
  }
  const header = request.headers.get("x-telegram-bot-api-secret-token") ?? "";
  if (!safeEqual(header, secret)) {
    console.error(JSON.stringify({ level: "error", event: "telegram_webhook_rejected" }));
    return Response.json({ ok: false }, { status: 401 });
  }
  let update: Record<string, unknown>;
  try {
    update = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  const updateId = String(update.update_id ?? "");
  if (!/^\d+$/.test(updateId)) return Response.json({ ok: false }, { status: 400 });
  const sql = await getSql();
  const existing = await sql<{ status: string }>`select status from telegram_updates where update_id = ${updateId}`;
  if (existing[0]?.status === "ok") return Response.json({ ok: true, duplicate: true });
  try {
    await handleTelegramUpdate(update);
    await sql`
      insert into telegram_updates (update_id, status) values (${updateId}, 'ok')
      on conflict (update_id) do update set status = 'ok', error = null, processed_at = now()
    `;
    return Response.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "failed";
    console.error(JSON.stringify({ level: "error", event: "telegram_webhook_failed", updateId, message }));
    await sql`
      insert into telegram_updates (update_id, status, error) values (${updateId}, 'error', ${message.slice(0, 300)})
      on conflict (update_id) do update set status = 'error', error = excluded.error, processed_at = now()
    `;
    void nid;
    return Response.json({ ok: false }, { status: 500 });
  }
}
