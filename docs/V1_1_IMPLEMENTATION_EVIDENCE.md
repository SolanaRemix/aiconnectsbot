# V1.1 implementation evidence

Recorded from this workspace. Nothing below is a simulated provider success.

## What changed in this pass

- Owner provisioning now calls `decideOwnerBootstrap`. It refuses when `OPERATOR_BOOTSTRAP_SECRET` is empty, when the secret does not match, or when an owner already exists. The secret is not written to `audit_logs`.
- Admin shows a password field, not a one-click claim.
- Integration statuses use `NOT_CONFIGURED`, `CONFIGURED`, `CONNECTED`, `TESTED`, `VERIFIED`, and `BLOCKED`. A key alone cannot become CONNECTED.
- An empty public URL is filled with `https://aiconnect.grok.me` only when the stored value is blank. A non-empty operator URL is left alone. The webhook is not registered by that fill.
- Webhook admission is `decideWebhookGate`: missing token or secret returns 503; a wrong header returns 401.
- Message sends stay capped at 20 per minute in SQL. Reports are capped at 5 per hour in SQL.
- Publication checks email only when `REQUIRE_VERIFIED_EMAIL=true`. That flag is unset, so preview publishing is not bricked. No verified badge is shown.
- Desktop navigation includes Likes, Notifications, Settings, and Membership. Mobile keeps five primary tabs and adds those four as a second row.

## Executed checks

| Check | Result |
| --- | --- |
| `tsc --noEmit` | Exit 0 |
| `@tanstack/react-start` | 1.168.60 |
| Product unit tests | 16 pass, 0 fail (`domain`, `telegram`, `telegram-bot`, `decisions`) |
| PGLite SQL invariants | 4 pass: one mutual match, stranger excluded, duplicate charge rejected, duplicate update id rejected, payment row kept after profile anonymization |
| `npm run build` | Exit 0. Migrate skipped because `DATABASE_URL` is unset |
| `GET /` on the dev server | HTTP 200, title GODS CONNECT AI, no console errors, no horizontal overflow, desktop and mobile screenshots show the homepage |
| Production preview `GET /` | HTTP 200, same title, no console errors. Body-text order differs only by where "Sign in" sits. The page is not blank |
| `POST /api/v1/telegram/webhook` with a fake secret | HTTP 503 `Telegram webhook is not configured.` |
| `https://aiconnect.grok.me/` | HTTP 200, product title in the HTML |
| `https://t.me/AiConnectsBot` | HTTP 200, public text includes AiConnect @AiConnectsBot |
| `https://github.com/SolanaRemix/aiconnectsbot` | HTTP 200 |

## Not executed

- `getMe`, `setWebhook`, or any other Telegram method. The token is unset. Calling the API would fail and must not be faked.
- A Stars payment, refund, or invoice link.
- An xAI completion. `XAI_API_KEY` is present and was not printed. Presence is CONFIGURED, not VERIFIED.
- A Neon backup or restore.
- A signed-in two-browser match. The SQL test uses isolated PGLite and does not import `src/lib/db.ts` (`import.meta.glob` is not available under plain node:test).
- A push to GitHub.

## Environment presence only

Values were not printed.

| Name | Present |
| --- | --- |
| `TELEGRAM_BOT_TOKEN` | no |
| `TELEGRAM_WEBHOOK_SECRET` | no |
| `DATABASE_URL` | no |
| `OPERATOR_BOOTSTRAP_SECRET` | no |
| `XAI_API_KEY` | yes |
| `RESEND_API_KEY` / `SMTP_HOST` / `EMAIL_PROVIDER` | no |
| `S3_BUCKET` | no |
| `AGE_ASSURANCE_PROVIDER` | no |
| `REQUIRE_VERIFIED_EMAIL` | no |
