import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import test from "node:test";
import { verifyTelegramInitData } from "./telegram.ts";

function sign(fields: Record<string, string>, botToken: string): string {
  const lines = Object.entries(fields)
    .filter(([key]) => key !== "hash")
    .map(([key, value]) => `${key}=${value}`)
    .sort();
  const secret = createHmac("sha256", "WebAppData").update(botToken).digest();
  const hash = createHmac("sha256", secret).update(lines.join("\n")).digest("hex");
  const params = new URLSearchParams({ ...fields, hash });
  return params.toString();
}

test("accepts a fresh signed Telegram init payload and rejects tampering", () => {
  const token = "123456:test-token";
  const authDate = "1700000000";
  const user = JSON.stringify({ id: 42, username: "ada", first_name: "Ada" });
  const initData = sign({ auth_date: authDate, query_id: "aa", user }, token);
  const ok = verifyTelegramInitData(initData, token, 1700000000 * 1000);
  assert.equal(ok.ok, true);
  if (ok.ok) assert.equal(ok.user.id, "42");

  const tampered = initData.replace("ada", "eve");
  const bad = verifyTelegramInitData(tampered, token, 1700000000 * 1000);
  assert.equal(bad.ok, false);

  const stale = verifyTelegramInitData(initData, token, 1700000000 * 1000 + 20 * 60 * 1000);
  assert.equal(stale.ok, false);
  assert.equal(verifyTelegramInitData(initData, "", 1700000000 * 1000).ok, false);
});
