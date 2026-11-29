import { S as redactSecrets } from "./telegram-bot-ZvcjwrTv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/telegram-api.server-BzC0IQyE.js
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
//#endregion
export { telegramApi as t };
