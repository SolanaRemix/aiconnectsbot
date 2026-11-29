import { getSql } from "../db.ts";
import { nid, roleOf } from "./repo.server";
import { telegramApi } from "./telegram-api.server";
import { BOT_COMMANDS, EXPECTED_BOT_USERNAME, botProfileCopy, isExpectedBot, telegramReadiness } from "./telegram-bot";
import { can } from "./domain";

export type TelegramSyncReport = {
  ok: boolean;
  username: string | null;
  commandsSet: boolean;
  descriptionSet: boolean;
  nameSet: boolean;
  photoSet: boolean;
  menuSet: boolean;
  webhookRegistered: boolean;
  webhookUrl: string;
  blocked: string[];
};

async function remember(key: string, value: string) {
  const sql = await getSql();
  await sql`
    insert into site_settings (key, value) values (${key}, ${value.slice(0, 300)})
    on conflict (key) do update set value = excluded.value, updated_at = now()
  `;
}

export async function syncExistingBot(actorId: string): Promise<TelegramSyncReport> {
  const role = await roleOf(actorId);
  if (!can(role, "edit_business")) throw new Error("You do not have access to connect the bot.");
  const { getPublicSite } = await import("./repo.server.ts");
  const site = await getPublicSite();
  const readiness = telegramReadiness({
    token: Boolean(process.env.TELEGRAM_BOT_TOKEN?.trim()),
    secret: Boolean(process.env.TELEGRAM_WEBHOOK_SECRET?.trim()),
    publicAppUrl: site.publicAppUrl,
  });
  const report: TelegramSyncReport = {
    ok: false,
    username: null,
    commandsSet: false,
    descriptionSet: false,
    nameSet: false,
    photoSet: false,
    menuSet: false,
    webhookRegistered: false,
    webhookUrl: readiness.webhookUrl,
    blocked: [...readiness.blocked],
  };
  if (!process.env.TELEGRAM_BOT_TOKEN?.trim()) {
    await remember("telegram_sync_state", "blocked");
    return report;
  }

  const me = await telegramApi("getMe");
  if (!me.ok) {
    report.blocked.push(me.description);
    await remember("telegram_sync_state", "blocked");
    return report;
  }
  const username = String((me.result as { username?: string } | null)?.username ?? "");
  report.username = username;
  if (!isExpectedBot(username)) {
    report.blocked.push(
      username
        ? `The token belongs to @${username}, not @${EXPECTED_BOT_USERNAME}. No second bot was created and nothing was changed.`
        : `Telegram did not return a username. Expected @${EXPECTED_BOT_USERNAME}. Nothing was changed.`,
    );
    await remember("telegram_sync_state", "wrong_bot");
    return report;
  }

  const copy = botProfileCopy();
  const named = await telegramApi("setMyName", { name: copy.name });
  const currentName = await telegramApi("getMyName");
  const appliedName = currentName.ok ? String((currentName.result as { name?: string } | null)?.name ?? "") : "";
  report.nameSet = named.ok && appliedName === copy.name;
  if (!report.nameSet) report.blocked.push(named.ok ? "Telegram did not confirm the display name." : named.description);

  const commands = await telegramApi("setMyCommands", { commands: BOT_COMMANDS.map((item) => ({ ...item })) });
  report.commandsSet = commands.ok;
  if (!commands.ok) report.blocked.push(commands.description);

  const described = await telegramApi("setMyDescription", { description: copy.description });
  const short = await telegramApi("setMyShortDescription", { short_description: copy.shortDescription });
  report.descriptionSet = described.ok && short.ok;
  if (!described.ok) report.blocked.push(described.description);
  if (!short.ok) report.blocked.push(short.description);
  const confirmedShort = await telegramApi("getMyShortDescription");
  const appliedShort = confirmedShort.ok ? String((confirmedShort.result as { short_description?: string } | null)?.short_description ?? "") : "";
  if (confirmedShort.ok && appliedShort !== copy.shortDescription) {
    report.descriptionSet = false;
    report.blocked.push("Telegram did not keep the short description that was sent.");
  }

  if (readiness.miniAppUrl) {
    const menu = await telegramApi("setChatMenuButton", {
      menu_button: { type: "web_app", text: copy.menuLabel, web_app: { url: readiness.miniAppUrl } },
    });
    report.menuSet = menu.ok;
    if (!menu.ok) report.blocked.push(menu.description);
  }

  const { readFile } = await import("node:fs/promises");
  const { join } = await import("node:path");
  let artworkFound = false;
  for (const fileName of ["bot-avatar.jpg", "bot-avatar.png"]) {
    try {
      const bytes = await readFile(join(process.cwd(), "public", "brand", fileName));
      artworkFound = true;
      const form = new FormData();
      form.append("photo", JSON.stringify({ type: "static", photo: "attach://avatar" }));
      form.append("avatar", new Blob([bytes], { type: fileName.endsWith(".png") ? "image/png" : "image/jpeg" }), fileName);
      const { telegramApiForm } = await import("./telegram-api.server.ts");
      const photo = await telegramApiForm("setMyProfilePhoto", form);
      report.photoSet = photo.ok;
      if (!photo.ok) report.blocked.push(photo.description);
      break;
    } catch {
      // Try the next artwork file.
    }
  }
  if (!artworkFound) report.blocked.push("Profile artwork is not on the server yet, so the bot photo was not changed.");

  if (readiness.ready) {
    const secret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim() ?? "";
    const hook = await telegramApi("setWebhook", {
      url: readiness.webhookUrl,
      secret_token: secret,
      allowed_updates: ["message", "pre_checkout_query"],
      drop_pending_updates: false,
    });
    if (!hook.ok) report.blocked.push(hook.description);
    const info = await telegramApi("getWebhookInfo");
    const actual = info.ok ? String((info.result as { url?: string } | null)?.url ?? "") : "";
    report.webhookRegistered = hook.ok && actual === readiness.webhookUrl;
    if (info.ok && actual !== readiness.webhookUrl) {
      report.blocked.push("Telegram did not confirm the webhook URL. Nothing is treated as registered.");
    }
    if (!info.ok) report.blocked.push(info.description);
  }

  report.ok = report.blocked.length === 0 && report.commandsSet && report.webhookRegistered;
  await remember("bot_username", EXPECTED_BOT_USERNAME);
  await remember("telegram_sync_state", report.ok ? "ok" : "blocked");
  if (report.webhookRegistered) await remember("telegram_webhook_url", readiness.webhookUrl);
  const sql = await getSql();
  await sql`
    insert into audit_logs (id, actor_id, action, target, meta)
    values (${nid("aud")}, ${actorId}, 'telegram_sync', ${EXPECTED_BOT_USERNAME}, ${JSON.stringify({
      ok: report.ok,
      commandsSet: report.commandsSet,
      webhookRegistered: report.webhookRegistered,
      blocked: report.blocked.length,
    })}::jsonb)
  `;
  return report;
}
