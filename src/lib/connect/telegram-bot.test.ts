import assert from "node:assert/strict";
import test from "node:test";
import { BOT_COMMANDS, EXPECTED_BOT_USERNAME, isExpectedBot, redactSecrets, telegramReadiness } from "./telegram-bot.ts";

const REQUIRED = [
  "/start",
  "/help",
  "/app",
  "/profile",
  "/discover",
  "/matches",
  "/likes",
  "/settings",
  "/premium",
  "/referral",
  "/privacy",
  "/terms",
  "/support",
  "/report",
  "/paysupport",
  "/deleteaccount",
];

test("the existing bot command list covers every required command once", () => {
  const commands = BOT_COMMANDS.map((item) => `/${item.command}`);
  assert.deepEqual(commands, REQUIRED);
  assert.equal(new Set(commands).size, commands.length);
  assert.equal(EXPECTED_BOT_USERNAME, "AiConnectsBot");
});

test("only @AiConnectsBot is accepted as the existing bot", () => {
  assert.equal(isExpectedBot("AiConnectsBot"), true);
  assert.equal(isExpectedBot("@aiconnectsbot"), true);
  assert.equal(isExpectedBot("SomeOtherBot"), false);
  assert.equal(isExpectedBot(""), false);
});

test("readiness stays blocked until token, secret, and https URL all exist", () => {
  const missing = telegramReadiness({ token: false, secret: false, publicAppUrl: "" });
  assert.equal(missing.ready, false);
  assert.equal(missing.webhookUrl, "");
  assert.ok(missing.blocked.some((line) => line.includes("TELEGRAM_BOT_TOKEN")));

  const http = telegramReadiness({ token: true, secret: true, publicAppUrl: "http://example.com" });
  assert.equal(http.ready, false);

  const ready = telegramReadiness({ token: true, secret: true, publicAppUrl: "https://connect.example/" });
  assert.equal(ready.ready, true);
  assert.equal(ready.webhookUrl, "https://connect.example/api/v1/telegram/webhook");
  assert.equal(ready.miniAppUrl, "https://connect.example/app");
});

test("secret-shaped strings are redacted before they can be stored or shown", () => {
  const raw = "bad token 123456789:AAHexampletokenvalue_morechars here";
  assert.equal(redactSecrets(raw).includes("123456789:"), false);
  assert.match(redactSecrets(raw), /\[redacted\]/);
});
