import { getSql } from "../db.ts";
import { decideWebhookGate } from "./telegram.ts";
import { handleTelegramUpdate } from "./telegram-update.server.ts";
import { duplicateUpdateDecision } from "./decisions.ts";
import { nid } from "./repo.server.ts";

export async function receiveTelegramWebhook(request: Request): Promise<Response> {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim() ?? "";
  const gate = decideWebhookGate({
    tokenSet: Boolean(process.env.TELEGRAM_BOT_TOKEN?.trim()),
    secret,
    header: request.headers.get("x-telegram-bot-api-secret-token") ?? "",
  });
  if (gate.status === 503) {
    return Response.json({ ok: false, error: gate.error }, { status: 503 });
  }
  if (gate.status === 401) {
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
  if (duplicateUpdateDecision(existing[0]?.status) === "duplicate") return Response.json({ ok: true, duplicate: true });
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
