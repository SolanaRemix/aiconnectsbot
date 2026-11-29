import { i as getSql } from "./db-BnGWrjjb.mjs";
import { T as telegramReadiness, f as botProfileCopy, h as isExpectedBot, p as can, r as EXPECTED_BOT_USERNAME, t as BOT_COMMANDS } from "./telegram-bot-ZvcjwrTv.mjs";
import { a as roleOf, r as nid } from "./repo.server-BuRh0Wkk.mjs";
import { t as telegramApi } from "./telegram-api.server-BzC0IQyE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/telegram-sync.server-BPOFRHoc.js
async function remember(key, value) {
	await (await getSql())`
    insert into site_settings (key, value) values (${key}, ${value.slice(0, 300)})
    on conflict (key) do update set value = excluded.value, updated_at = now()
  `;
}
async function syncExistingBot(actorId) {
	const role = await roleOf(actorId);
	if (!can(role, "edit_business")) throw new Error("You do not have access to connect the bot.");
	const { getPublicSite } = await import("./repo.server-BuRh0Wkk.mjs").then((n) => n.i);
	const site = await getPublicSite();
	const readiness = telegramReadiness({
		token: Boolean(process.env.TELEGRAM_BOT_TOKEN?.trim()),
		secret: Boolean(process.env.TELEGRAM_WEBHOOK_SECRET?.trim()),
		publicAppUrl: site.publicAppUrl
	});
	const report = {
		ok: false,
		username: null,
		commandsSet: false,
		descriptionSet: false,
		menuSet: false,
		webhookRegistered: false,
		webhookUrl: readiness.webhookUrl,
		blocked: [...readiness.blocked]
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
	const username = String(me.result?.username ?? "");
	report.username = username;
	if (!isExpectedBot(username)) {
		report.blocked.push(username ? `The token belongs to @${username}, not @${EXPECTED_BOT_USERNAME}. No second bot was created and nothing was changed.` : `Telegram did not return a username. Expected @${EXPECTED_BOT_USERNAME}. Nothing was changed.`);
		await remember("telegram_sync_state", "wrong_bot");
		return report;
	}
	const commands = await telegramApi("setMyCommands", { commands: BOT_COMMANDS.map((item) => ({ ...item })) });
	report.commandsSet = commands.ok;
	if (!commands.ok) report.blocked.push(commands.description);
	const copy = botProfileCopy();
	const described = await telegramApi("setMyDescription", { description: copy.description });
	const short = await telegramApi("setMyShortDescription", { short_description: copy.shortDescription });
	report.descriptionSet = described.ok && short.ok;
	if (!described.ok) report.blocked.push(described.description);
	if (!short.ok) report.blocked.push(short.description);
	if (readiness.miniAppUrl) {
		const menu = await telegramApi("setChatMenuButton", { menu_button: {
			type: "web_app",
			text: "Open",
			web_app: { url: readiness.miniAppUrl }
		} });
		report.menuSet = menu.ok;
		if (!menu.ok) report.blocked.push(menu.description);
	}
	if (readiness.ready) {
		const secret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim() ?? "";
		const hook = await telegramApi("setWebhook", {
			url: readiness.webhookUrl,
			secret_token: secret,
			allowed_updates: ["message", "pre_checkout_query"],
			drop_pending_updates: false
		});
		if (!hook.ok) report.blocked.push(hook.description);
		const info = await telegramApi("getWebhookInfo");
		const actual = info.ok ? String(info.result?.url ?? "") : "";
		report.webhookRegistered = hook.ok && actual === readiness.webhookUrl;
		if (info.ok && actual !== readiness.webhookUrl) report.blocked.push("Telegram did not confirm the webhook URL. Nothing is treated as registered.");
		if (!info.ok) report.blocked.push(info.description);
	}
	report.ok = report.blocked.length === 0 && report.commandsSet && report.webhookRegistered;
	await remember("bot_username", EXPECTED_BOT_USERNAME);
	await remember("telegram_sync_state", report.ok ? "ok" : "blocked");
	if (report.webhookRegistered) await remember("telegram_webhook_url", readiness.webhookUrl);
	await (await getSql())`
    insert into audit_logs (id, actor_id, action, target, meta)
    values (${nid("aud")}, ${actorId}, 'telegram_sync', ${EXPECTED_BOT_USERNAME}, ${JSON.stringify({
		ok: report.ok,
		commandsSet: report.commandsSet,
		webhookRegistered: report.webhookRegistered,
		blocked: report.blocked.length
	})}::jsonb)
  `;
	return report;
}
//#endregion
export { syncExistingBot };
