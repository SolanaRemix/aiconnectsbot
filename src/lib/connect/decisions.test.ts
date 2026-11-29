import assert from "node:assert/strict";
import test from "node:test";
import { decideOwnerBootstrap } from "./bootstrap.ts";
import { classifyCharge, duplicateUpdateDecision, messageRateDecision, publicationEmailGate, reportRateDecision } from "./decisions.ts";
import { integrationBoard } from "./integrations.ts";
import { decideWebhookGate } from "./telegram.ts";

test("owner bootstrap refuses a first visitor unless the host secret matches", () => {
  const missing = decideOwnerBootstrap(0, "anything", "");
  assert.equal(missing.ok, false);
  const wrong = decideOwnerBootstrap(0, "nope", "correct-secret");
  assert.equal(wrong.ok, false);
  const ok = decideOwnerBootstrap(0, " correct-secret ", "correct-secret");
  assert.equal(ok.ok, true);
  const taken = decideOwnerBootstrap(1, "correct-secret", "correct-secret");
  assert.equal(taken.ok, false);
});

test("integration board never treats a key as connected", () => {
  const rows = integrationBoard({
    telegramToken: true,
    telegramSecret: true,
    publicHttps: true,
    telegramWebhookVerified: false,
    xaiKey: true,
    emailProvider: false,
    objectStorage: false,
    ageProvider: false,
  });
  const byId = Object.fromEntries(rows.map((row) => [row.id, row.state]));
  assert.equal(byId.telegram, "CONFIGURED");
  assert.equal(byId.xai, "CONFIGURED");
  assert.equal(byId.email, "BLOCKED");
  assert.equal(byId.storage, "BLOCKED");
  assert.equal(byId.age, "BLOCKED");
  assert.equal(rows.some((row) => row.state === "CONNECTED" || row.state === "VERIFIED"), false);

  const verified = integrationBoard({
    telegramToken: true,
    telegramSecret: true,
    publicHttps: true,
    telegramWebhookVerified: true,
    xaiKey: false,
    emailProvider: false,
    objectStorage: false,
    ageProvider: false,
  });
  assert.equal(verified[0]?.state, "VERIFIED");
});

test("webhook gate fails closed without secrets and rejects a bad header", () => {
  const closed = decideWebhookGate({ tokenSet: false, secret: "", header: "x" });
  assert.equal(closed.status, 503);
  const partial = decideWebhookGate({ tokenSet: true, secret: "", header: "x" });
  assert.equal(partial.status, 503);
  const wrong = decideWebhookGate({ tokenSet: true, secret: "long-secret-value", header: "other-secret-value" });
  assert.equal(wrong.status, 401);
  const ok = decideWebhookGate({ tokenSet: true, secret: "long-secret-value", header: "long-secret-value" });
  assert.equal(ok.status, 200);
});

test("payments, duplicate updates, and rate limits fail closed", () => {
  assert.equal(classifyCharge({ hasInvoice: false, invoiceAmount: 1, invoiceCurrency: "XTR", amount: 1, currency: "XTR", inserted: true }), "mismatch");
  assert.equal(classifyCharge({ hasInvoice: true, invoiceAmount: 500, invoiceCurrency: "XTR", amount: 100, currency: "XTR", inserted: true }), "mismatch");
  assert.equal(classifyCharge({ hasInvoice: true, invoiceAmount: 500, invoiceCurrency: "USD", amount: 500, currency: "XTR", inserted: true }), "mismatch");
  assert.equal(classifyCharge({ hasInvoice: true, invoiceAmount: 500, invoiceCurrency: "XTR", amount: 500, currency: "XTR", inserted: false }), "duplicate");
  assert.equal(classifyCharge({ hasInvoice: true, invoiceAmount: 500, invoiceCurrency: "XTR", amount: 500, currency: "XTR", inserted: true }), "granted");
  assert.equal(duplicateUpdateDecision("ok"), "duplicate");
  assert.equal(duplicateUpdateDecision("error"), "process");
  assert.equal(duplicateUpdateDecision(null), "process");
  assert.equal(messageRateDecision(19), "allow");
  assert.equal(messageRateDecision(20), "limit");
  assert.equal(reportRateDecision(4), "allow");
  assert.equal(reportRateDecision(5), "limit");
});

test("publication does not pretend an email is verified", () => {
  assert.equal(publicationEmailGate({ requireVerified: false, emailProvider: false, emailVerified: false }).ok, true);
  const blocked = publicationEmailGate({ requireVerified: true, emailProvider: false, emailVerified: false });
  assert.equal(blocked.ok, false);
  const unverified = publicationEmailGate({ requireVerified: true, emailProvider: true, emailVerified: false });
  assert.equal(unverified.ok, false);
  assert.equal(publicationEmailGate({ requireVerified: true, emailProvider: true, emailVerified: true }).ok, true);
});
