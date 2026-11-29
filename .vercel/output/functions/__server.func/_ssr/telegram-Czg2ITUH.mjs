import { r as __exportAll } from "../_runtime.mjs";
import { t as __exportAll$1 } from "./rolldown-runtime-D7D4PA-g.mjs";
import { createHmac, timingSafeEqual } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/telegram-Czg2ITUH.js
var telegram_Czg2ITUH_exports = /* @__PURE__ */ __exportAll({
	n: () => safeEqual,
	r: () => telegram_exports,
	t: () => decideWebhookGate
});
var telegram_exports = /* @__PURE__ */ __exportAll$1({
	decideWebhookGate: () => decideWebhookGate,
	parseInitPairs: () => parseInitPairs,
	safeEqual: () => safeEqual,
	verifyTelegramInitData: () => verifyTelegramInitData
});
function safeEqual(a, b) {
	const left = Buffer.from(a);
	const right = Buffer.from(b);
	if (left.length !== right.length || left.length === 0) return false;
	return timingSafeEqual(left, right);
}
function parseInitPairs(initData) {
	const pairs = /* @__PURE__ */ new Map();
	for (const part of initData.split("&")) {
		if (!part) continue;
		const index = part.indexOf("=");
		if (index <= 0) continue;
		const key = decodeURIComponent(part.slice(0, index));
		const value = decodeURIComponent(part.slice(index + 1));
		pairs.set(key, value);
	}
	return pairs;
}
function verifyTelegramInitData(initData, botToken, nowMs = Date.now()) {
	if (!botToken) return {
		ok: false,
		error: "Telegram is not configured."
	};
	const pairs = parseInitPairs(initData);
	const hash = pairs.get("hash");
	if (!hash || !/^[a-f0-9]{64}$/i.test(hash)) return {
		ok: false,
		error: "Missing Telegram signature."
	};
	const lines = [];
	for (const [key, value] of pairs) if (key !== "hash") lines.push(`${key}=${value}`);
	lines.sort();
	const secret = createHmac("sha256", "WebAppData").update(botToken).digest();
	if (!safeEqual(createHmac("sha256", secret).update(lines.join("\n")).digest("hex"), hash)) return {
		ok: false,
		error: "Telegram authentication was rejected."
	};
	const authDate = Number(pairs.get("auth_date") || 0);
	if (!Number.isFinite(authDate) || Math.abs(nowMs / 1e3 - authDate) > 900) return {
		ok: false,
		error: "Telegram authentication expired. Open the app again."
	};
	const userRaw = pairs.get("user");
	if (!userRaw) return {
		ok: false,
		error: "Telegram did not include an account."
	};
	let parsed;
	try {
		parsed = JSON.parse(userRaw);
	} catch {
		return {
			ok: false,
			error: "Telegram account payload was unreadable."
		};
	}
	if (!parsed.id) return {
		ok: false,
		error: "Telegram account id was missing."
	};
	return {
		ok: true,
		hash,
		authDate,
		user: {
			id: String(parsed.id),
			username: parsed.username ?? null,
			name: parsed.first_name ?? ""
		}
	};
}
/** Missing token or secret fails closed. A wrong header is rejected. The secret is never echoed. */
function decideWebhookGate(input) {
	if (!input.tokenSet || !input.secret.trim()) return {
		status: 503,
		error: "Telegram webhook is not configured."
	};
	if (!safeEqual(input.header, input.secret.trim())) return { status: 401 };
	return { status: 200 };
}
//#endregion
export { safeEqual as n, telegram_Czg2ITUH_exports as r, decideWebhookGate as t };
