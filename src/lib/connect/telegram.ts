import { createHmac, timingSafeEqual } from "node:crypto";

export type TelegramWebUser = {
  id: string;
  username: string | null;
  name: string;
};

export function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length || left.length === 0) return false;
  return timingSafeEqual(left, right);
}

export function parseInitPairs(initData: string): Map<string, string> {
  const pairs = new Map<string, string>();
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

export function verifyTelegramInitData(
  initData: string,
  botToken: string,
  nowMs = Date.now(),
): { ok: true; user: TelegramWebUser; authDate: number; hash: string } | { ok: false; error: string } {
  if (!botToken) return { ok: false, error: "Telegram is not configured." };
  const pairs = parseInitPairs(initData);
  const hash = pairs.get("hash");
  if (!hash || !/^[a-f0-9]{64}$/i.test(hash)) return { ok: false, error: "Missing Telegram signature." };
  const lines: string[] = [];
  for (const [key, value] of pairs) {
    if (key !== "hash") lines.push(`${key}=${value}`);
  }
  lines.sort();
  const secret = createHmac("sha256", "WebAppData").update(botToken).digest();
  const computed = createHmac("sha256", secret).update(lines.join("\n")).digest("hex");
  if (!safeEqual(computed, hash)) return { ok: false, error: "Telegram authentication was rejected." };
  const authDate = Number(pairs.get("auth_date") || 0);
  if (!Number.isFinite(authDate) || Math.abs(nowMs / 1000 - authDate) > 15 * 60) {
    return { ok: false, error: "Telegram authentication expired. Open the app again." };
  }
  const userRaw = pairs.get("user");
  if (!userRaw) return { ok: false, error: "Telegram did not include an account." };
  let parsed: { id?: number; username?: string; first_name?: string };
  try {
    parsed = JSON.parse(userRaw) as { id?: number; username?: string; first_name?: string };
  } catch {
    return { ok: false, error: "Telegram account payload was unreadable." };
  }
  if (!parsed.id) return { ok: false, error: "Telegram account id was missing." };
  return {
    ok: true,
    hash,
    authDate,
    user: {
      id: String(parsed.id),
      username: parsed.username ?? null,
      name: parsed.first_name ?? "",
    },
  };
}

/** Missing token or secret fails closed. A wrong header is rejected. The secret is never echoed. */
export function decideWebhookGate(input: {
  tokenSet: boolean;
  secret: string;
  header: string;
}): { status: 200 } | { status: 401 } | { status: 503; error: string } {
  if (!input.tokenSet || !input.secret.trim()) {
    return { status: 503, error: "Telegram webhook is not configured." };
  }
  if (!safeEqual(input.header, input.secret.trim())) return { status: 401 };
  return { status: 200 };
}
