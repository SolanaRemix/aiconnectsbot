# GODS CONNECT AI

International social discovery for adults: dating, friendship, and language exchange. One application serves the public website, the signed-in app (including the Telegram Mini App shell), and the Telegram bot webhook.

This is a working product structure. It is **not production-ready**. Legal copy is a draft. Telegram Stars, xAI, email verification, age assurance, and object storage are not connected until the operator supplies them. Practice discovery cards are labeled examples, not members.

## What you can do

- Public site: home, how it works, safety, about, membership, FAQ, contact, and the legal drafts.
- Sign in with Google, X, or email and password. Telegram does not create a website session by itself.
- Onboard, publish a profile, browse eligible people, like or pass, match only when both people like, and message matches.
- Block, report, pause discovery, hide a profile, and delete an account.
- Premium, VIP, a 24-hour boost, and an extra-likes pack. Prices live in the database. Stars checkout stays closed until the bot is configured.
- Referrals, support tickets, and an admin desk. Owner access requires `OPERATOR_BOOTSTRAP_SECRET` in the host secret store. The first visitor cannot claim owner.

## Status words

| Area | Status |
| --- | --- |
| Website, app UI, profiles, discovery, matching, messaging, blocks, reports | IMPLEMENTED |
| Sign-in (Google, X, email/password) | IMPLEMENTED. Live provider credentials are injected on deploy, not stored here. |
| Telegram webhook, commands, Stars invoice flow | IMPLEMENTED for the existing bot @AiConnectsBot. API connection is BLOCKED until `TELEGRAM_BOT_TOKEN` and `TELEGRAM_WEBHOOK_SECRET` are in the host secret store and an owner registers the webhook. |
| xAI drafts | IMPLEMENTED. INTEGRATED only when `XAI_API_KEY` is present. Drafts are not sent automatically. |
| Payments | IMPLEMENTED. TESTED only as unit rules. A real Stars charge has not been VERIFIED. |
| Production launch | NOT production-ready. See `docs/PRODUCTION_ACCEPTANCE.md`. |

## Operator setup

Environment variables are injected by the host. Do not commit a dotenv file. The list and the remaining owner steps are in `docs/DEPLOYMENT.md`.

Legal entity name, support email, address, bot username, and public URL start blank. An owner sets them in Admin → Business. Until then the site says they are unpublished.

## Docs

- `docs/ARCHITECTURE.md`
- `docs/DATABASE.md`
- `docs/TELEGRAM_SETUP.md`
- `docs/PAYMENTS.md`
- `docs/AI_PROVIDERS.md`
- `docs/SECURITY.md`
- `docs/PRIVACY.md`
- `docs/DEPLOYMENT.md`
- `docs/TESTING.md`
- `docs/PRODUCTION_ACCEPTANCE.md`
- `docs/COST_MODEL.md`
