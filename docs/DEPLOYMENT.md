# Deployment

The app is a TanStack Start / Nitro build aimed at Vercel. `npm run build` writes `.vercel/output` and runs migrations when `DATABASE_URL` is set. With no database URL, migrate skips; the preview database applies SQL itself.

Auth is on: `.grok/app-env.json` does not set `VITE_AUTH_ENABLED` to `false`, and `deploy.database` is `true`. Do not create a `.env` file in this project. The host injects secrets.

## Variables the operator must set

| Name | Where | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | server, injected on deploy | Postgres connection. Required for a real launch. |
| `VITE_AUTH_ENABLED` | build, platform | Leave unset or `true`. `false` turns the whole product into a single dev user and must not be used here. |
| `BETTER_AUTH_URL` | server | Public origin. Injected on deploy. |
| `GROK_AUTH_CLIENT_ID` / `GROK_AUTH_CLIENT_SECRET` / `GROK_AUTH_ISSUER` | server | Google and X broker. Injected on deploy. Preview uses a baked client. |
| `TELEGRAM_BOT_TOKEN` | server | Bot API. Absent = bot and Stars unavailable. |
| `TELEGRAM_WEBHOOK_SECRET` | server | Webhook header. Required together with the token. |
| `OPERATOR_BOOTSTRAP_SECRET` | server | One-time secret for the first owner. Absent = nobody can become owner. |

`VITE_` names are visible to the browser. Never prefix a token or API key with `VITE_`.

Also set in Admin after the first owner claim, not as env: legal name, support email, address, bot username, public app URL.

## First boot

1. Deploy with the database flag so Postgres exists.
2. Confirm `GET /api/v1/ready` returns `ok: true`.
3. Sign in. Open `/admin` and enter `OPERATOR_BOOTSTRAP_SECRET`. That works once, only while no owner exists, and only if the secret matches. There is no first-visitor claim.
4. Save business details.
5. Create the bot and set the webhook (`docs/TELEGRAM_SETUP.md`).
6. Run a Stars test payment in Telegram's test mode before enabling a live bot. This repo cannot do that step for you.
7. Have counsel review `docs/PRIVACY.md` and the in-app policies.

## HTTPS and domain

The host terminates TLS. Telegram webhooks and Mini Apps require HTTPS. Point the Mini App at `https://<domain>/app`.

## Recovery

- Database: use the provider's backup and restore. Re-deploy the same build. Migrations are idempotent by filename.
- Bad release: roll back the deployment. Do not hand-edit production rows to "fix" a match.
- Lost owner: there is no password reset backdoor. Keep a second `super_admin` before the owner is the only admin.

## Object storage

Not configured. Photos sit in Postgres. That will get expensive and slow. Move to private S3-compatible storage with signed URLs before a large beta. Do not write uploads to the server disk; the deploy filesystem is read-only.

## Monitoring

Structured error logs go to the platform log drain. There is no separate metrics vendor. Admin overview numbers are SQL counts, not estimated dashboards. Empty tables show zeros, not sample charts.
