# V1.1 production acceptance

`productionReady = false`.

A legal review, a mailer, age assurance where required, private photo storage, a confirmed Telegram webhook, and a verified Stars payment are still open. Those are mandatory before a public launch.

## Twelve gates

| Gate | Evidence | Status |
| --- | --- | --- |
| 1 UI event | Homepage clicked by the smoke browser. Admin claim is a real form. Stars buttons stay disabled without the bot | TESTED for the homepage. Not every signed-in control |
| 2 Client handler | Server functions validate input. Claim sends only a sliced secret | IMPLEMENTED |
| 3 API | `src/lib/connect/api.ts` plus health, ready, and the webhook | IMPLEMENTED |
| 4 Auth and RBAC | Better Auth session. `can()` unit-tested. Bootstrap unit-tested | TESTED for rules. Not a penetration test |
| 5 Ownership | Server functions use `context.userId`. Conversations require membership | IMPLEMENTED |
| 6 Business rules | Eligibility, ranking, permissions, payment classification, rate limits | TESTED as pure functions |
| 7 Database transaction | Migrations apply on PGLite startup. Unique active match and charge id enforced | TESTED on isolated PGLite |
| 8 External provider | Telegram webhook 503. xAI key present, no call made. No mailer, storage, or age provider | BLOCKED or CONFIGURED, not VERIFIED |
| 9 Read-back | Admin overview reads counts from SQL. Not demonstrated against Neon | IMPLEMENTED |
| 10 Audit | Owner claim, roles, plans, payments, Telegram sync write `audit_logs` without secrets | IMPLEMENTED |
| 11 Automated test | 16 + 4 passing tests listed in the evidence note | PASS for those tests |
| 12 Failure and rollback | Wrong webhook secret, duplicate charge, duplicate update, bootstrap mismatch | TESTED as rules and schema. Provider replay not VERIFIED |

## Final status

| Component | Status |
| --- | --- |
| Existing repository preserved | VERIFIED (GitHub HTTP 200; this pass did not push or replace it) |
| Existing website | VERIFIED (https://aiconnect.grok.me HTTP 200, product title) |
| Existing domain | VERIFIED (same response) |
| Existing Telegram identity | VERIFIED as the public page @AiConnectsBot. Bot API identity is not VERIFIED |
| Telegram Bot API | BLOCKED |
| Webhook | BLOCKED |
| Mini App authentication | BLOCKED for session minting. initData linking is IMPLEMENTED and unit-TESTED |
| Website authentication | IMPLEMENTED. Live Google/X broker not re-tested from this workspace |
| PostgreSQL | BLOCKED as a production database (`DATABASE_URL` unset). Schema TESTED on PGLite |
| Profile management | IMPLEMENTED |
| Discovery | IMPLEMENTED |
| Mutual matching | TESTED at the schema. Application function not imported by the SQL test |
| Messaging | IMPLEMENTED |
| Blocking and reporting | IMPLEMENTED |
| Moderation | IMPLEMENTED. Human review required for penalties |
| AI provider | CONFIGURED, not VERIFIED |
| Telegram Stars | BLOCKED |
| Age assurance | BLOCKED |
| Email verification | BLOCKED |
| Object storage | BLOCKED |
| Admin RBAC | TESTED as permission rules |
| Mobile QA | TESTED for the public homepage |
| Desktop QA | TESTED for the public homepage |
| Production build | PASS |
| Automated tests | PASS for the product suite named above |
| Backup and recovery | NOT VERIFIED |
| Production deployment | BLOCKED until this build is what the live host is running and the secrets below exist |

## Owner actions

Set these in the host secret store. Do not paste them into the repository, the website, or chat.

1. `OPERATOR_BOOTSTRAP_SECRET` — long random string. Sign in, open Admin, enter it once. After an owner exists the path refuses.
2. `TELEGRAM_BOT_TOKEN` — the token you already own for @AiConnectsBot. Do not create a second bot.
3. `TELEGRAM_WEBHOOK_SECRET` — long random string. The app sends it to Telegram only during Register.
4. `DATABASE_URL` — managed Postgres, if the host has not already injected it on deploy.
5. Confirm the public URL is `https://aiconnect.grok.me` (filled automatically when blank) or replace it in Admin if the domain changes. Then press Register @AiConnectsBot. Success is `getMe` returning AiConnectsBot and `getWebhookInfo` matching `https://<domain>/api/v1/telegram/webhook`.
6. Optional later: a mailer, then `REQUIRE_VERIFIED_EMAIL=true`. `S3_BUCKET` plus a secret does not move photos until signed URLs are built. `AGE_ASSURANCE_PROVIDER` does not issue a badge until a provider result is stored.
7. Counsel reviews the policy drafts before a public launch in any country.

## How to verify afterward

- Webhook without the secret header stays 401 once the secret is set, and 503 only while it is unset.
- Admin integration row for Telegram becomes VERIFIED only after Register stores a matching webhook URL. CONFIGURED means the secrets exist and Telegram has not confirmed them.
- A Stars entitlement appears only after a real `successful_payment` with a new charge id. Creating an invoice does not grant it.
- AI becomes VERIFIED only after a user-initiated request returns provider text. A key alone stays CONFIGURED.
