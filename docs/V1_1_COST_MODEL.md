# V1.1 cost model

`productionReady = false`.

Nothing in this file is a quote, an invoice, or a guarantee. Earlier planning ranges are not an operating-cost promise.

## What the architecture spends

| Piece | How it is billed | Assumption used here | What changes the bill |
| --- | --- | --- | --- |
| One web app | Host compute for the existing Vercel-style deploy | Included in the current project hosting | Traffic, function duration, build minutes |
| Postgres | Managed database when `DATABASE_URL` is set | Preview uses PGLite and costs nothing extra | Storage, especially while photos are data URLs |
| Telegram bot | Bot API is not a per-message fee in this app | One existing bot, webhook, no polling | None until Stars volume exists |
| Telegram Stars | Telegram's rules and fees | Prices in `plans` are hypotheses: Premium 500 Stars, VIP 1000, boost 250, likes pack 150. USD labels are 999 and 1999 cents | Admin can change Stars amounts. Net after Telegram fees is not estimated |
| xAI | App owner's key, user-initiated only | Monthly cap flag default 200000 tokens. Per-plan allowances are in `plans` | Each accepted draft. No call is made on page load |
| Email | Not connected | Zero | A mailer will add per-message cost |
| Object storage | Not connected | Zero | Required before photo volume grows. Database storage is the current cost |
| Age assurance | Not connected | Zero | Provider pricing only if a jurisdiction requires it |
| Redis / WebSockets | Not used | Zero | Do not add them without a measured need |

## What is counted in the product

Admin overview sums Stars amounts stored as `paid` and `refunded`. It does not subtract a fee schedule, because that schedule was not verified. AI tokens are summed from successful `ai_requests` rows. Failed calls are not treated as free in the provider's own invoice; they are simply not in that success total.

## Membership copy

Premium and VIP change like and AI allowances. They do not sell a match, a relationship, or a reply. Referral rewards default to zero likes and must not be described as income.
