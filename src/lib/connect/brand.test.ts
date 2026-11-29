import assert from "node:assert/strict";
import test from "node:test";
import { BOT_DISPLAY_NAME, REQUESTED_SHORT_DESCRIPTION, TELEGRAM_LIMITS, botIdentity, brandFieldErrors } from "./brand.ts";
import { publishDecision, referralCredit, socialBoard } from "./growth.ts";
import { SEO_PAGES, publicIndexPaths } from "./seo.ts";

test("telegram brand copy stays inside Bot API limits", () => {
  const copy = botIdentity();
  assert.equal(brandFieldErrors().length, 0);
  assert.equal(copy.name, BOT_DISPLAY_NAME);
  assert.ok(copy.name.length <= TELEGRAM_LIMITS.name);
  assert.ok(copy.shortDescription.length <= TELEGRAM_LIMITS.shortDescription);
  assert.ok(copy.description.length <= TELEGRAM_LIMITS.description);
  assert.equal(copy.shortWasTrimmed, REQUESTED_SHORT_DESCRIPTION.length > TELEGRAM_LIMITS.shortDescription);
  assert.match(copy.shortDescription, /^Meet people worldwide/);
  assert.match(copy.welcome, /AiConnectsBot/);
  assert.match(copy.welcome, /both people like each other/);
});

test("publishing stays closed until a person approves and automation is on", () => {
  assert.equal(publishDecision({ draftStatus: "draft", automationEnabled: true, channel: "@gods", token: true }).ok, false);
  assert.equal(publishDecision({ draftStatus: "approved", automationEnabled: false, channel: "@gods", token: true }).ok, false);
  assert.equal(publishDecision({ draftStatus: "approved", automationEnabled: true, channel: "", token: true }).ok, false);
  assert.equal(publishDecision({ draftStatus: "approved", automationEnabled: true, channel: "@gods", token: false }).ok, false);
  assert.equal(publishDecision({ draftStatus: "approved", automationEnabled: true, channel: "@gods", token: true }).ok, true);
});

test("referrals do not pay the inviter for themselves or an unapproved profile", () => {
  assert.equal(referralCredit({ ownerId: "a", referredId: "a", approved: true, alreadyCredited: false }), "ignore");
  assert.equal(referralCredit({ ownerId: "a", referredId: "b", approved: false, alreadyCredited: false }), "record");
  assert.equal(referralCredit({ ownerId: "a", referredId: "b", approved: true, alreadyCredited: true }), "duplicate");
  assert.equal(referralCredit({ ownerId: "a", referredId: "b", approved: true, alreadyCredited: false }), "reward");
});

test("social networks stay unconfigured until a real post exists", () => {
  const board = socialBoard({ telegramChannel: "@gods", telegramToken: true, telegramPublishVerified: false });
  assert.equal(board.find((row) => row.id === "telegram_channel")?.state, "CONFIGURED");
  assert.equal(board.find((row) => row.id === "instagram")?.state, "NOT_CONFIGURED");
  const verified = socialBoard({ telegramChannel: "@gods", telegramToken: true, telegramPublishVerified: true });
  assert.equal(verified[0]?.state, "VERIFIED");
});

test("public pages have unique titles and descriptions", () => {
  const titles = SEO_PAGES.map((page) => page.title);
  const descriptions = SEO_PAGES.map((page) => page.description);
  assert.equal(new Set(titles).size, titles.length);
  assert.equal(new Set(descriptions).size, descriptions.length);
  assert.equal(new Set(publicIndexPaths()).size, publicIndexPaths().length);
  for (const page of SEO_PAGES) {
    assert.ok(page.description.length >= 40 && page.description.length <= 180, page.path);
    assert.ok(!/guaranteed match|search ranking|#1/i.test(page.description), page.path);
  }
  for (const path of ["/international-dating", "/global-friendships", "/meet-worldwide", "/language-exchange", "/ai-introductions", "/shared-interests", "/safety", "/membership"]) {
    assert.ok(publicIndexPaths().includes(path));
  }
});
