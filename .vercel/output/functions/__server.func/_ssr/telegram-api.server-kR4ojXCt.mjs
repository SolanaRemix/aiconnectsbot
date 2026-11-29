import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { E as redactSecrets } from "./telegram-bot-BgsHq7zC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/telegram-api.server-kR4ojXCt.js
var telegram_api_server_exports = /* @__PURE__ */ __exportAll({
	telegramApi: () => telegramApi,
	telegramApiForm: () => telegramApiForm
});
async function telegramApi(method, body = {}) {
	const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
	if (!token) return {
		ok: false,
		description: "Telegram is not configured."
	};
	let last = "Telegram did not respond.";
	for (let attempt = 0; attempt < 2; attempt += 1) try {
		const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify(body),
			signal: AbortSignal.timeout(8e3)
		});
		const payload = await response.json().catch(() => null);
		if (response.ok && payload?.ok) return {
			ok: true,
			result: payload.result ?? null
		};
		last = redactSecrets(payload?.description || `Telegram returned ${response.status}.`);
		if (response.status !== 429 && response.status < 500) break;
	} catch (error) {
		last = redactSecrets(error instanceof Error ? error.message : "network");
	}
	console.error(JSON.stringify({
		level: "error",
		event: "telegram_api",
		method,
		message: last
	}));
	return {
		ok: false,
		description: last
	};
}
async function telegramApiForm(method, form) {
	const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
	if (!token) return {
		ok: false,
		description: "Telegram is not configured."
	};
	try {
		const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
			method: "POST",
			body: form,
			signal: AbortSignal.timeout(12e3)
		});
		const payload = await response.json().catch(() => null);
		if (response.ok && payload?.ok) return {
			ok: true,
			result: payload.result ?? null
		};
		const description = redactSecrets(payload?.description || `Telegram returned ${response.status}.`);
		console.error(JSON.stringify({
			level: "error",
			event: "telegram_api",
			method,
			message: description
		}));
		return {
			ok: false,
			description
		};
	} catch (error) {
		const description = redactSecrets(error instanceof Error ? error.message : "network");
		console.error(JSON.stringify({
			level: "error",
			event: "telegram_api",
			method,
			message: description
		}));
		return {
			ok: false,
			description
		};
	}
}
//#endregion
export { telegram_api_server_exports as n, telegramApi as t };
