# V1.1 deployment

`productionReady = false`.

The app stays one TanStack Start service. `npm run build` writes the Vercel output, stages PGLite assets for the fallback database, and runs SQL migrations only when `DATABASE_URL` is set. This pass built successfully. Migrate skipped because that URL is unset. Do not add a second backend or a second bot.

## Secrets

The host secret store is the only place for these. Never commit a dotenv file and never prefix a secret with `VITE_`.

| Name | Required for launch | Effect when missing |
| --- | --- | --- |
| `DATABASE_URL` | Yes for a durable launch | Preview uses embedded PGLite. That data is not a production database |
| `OPERATOR_BOOTSTRAP_SECRET` | Yes, once | Admin cannot create an owner |
| `TELEGRAM_BOT_TOKEN` | Yes for the bot and Stars | Webhook returns 503. Checkout stays closed |
| `TELEGRAM_WEBHOOK_SECRET` | Yes with the token | Same 503. Register will not call Telegram |
| `XAI_API_KEY` | Optional | AI stays unavailable. No invented text |
| `REQUIRE_VERIFIED_EMAIL` | Only after a mailer works | Leave unset until then, or publication closes |
| `RESEND_API_KEY` or `SMTP_HOST` or `EMAIL_PROVIDER` | Before a verified-email launch | Email stays BLOCKED |
| `S3_BUCKET` and a storage secret | Before scaling photos | Photos stay in the database. Credentials alone do not switch storage |
| `AGE_ASSURANCE_PROVIDER` | Where the law requires it | No verified-age badge |

Auth broker variables (`BETTER_AUTH_URL`, Google/X client) are injected by the platform on deploy. Do not copy them into the repo.

## After the secrets exist

1. Deploy this application to the existing domain. Do not point Telegram at a private preview.
2. Sign in with Google, X, or email.
3. Open Admin and submit the bootstrap secret once.
4. Confirm the public URL is the https domain. The blank value becomes `https://aiconnect.grok.me` and does not overwrite a saved URL.
5. Press Register @AiConnectsBot. The server calls `getMe` first. If the username is not AiConnectsBot it stops and changes nothing.
6. Treat the webhook as registered only when `getWebhookInfo` returns the same URL. There is no polling consumer.

## What this pass did not deploy

The live site was reachable and showed this product. This workspace build was not confirmed to be the build currently serving that domain. Publishing from the host is the owner's step after secrets are set.
