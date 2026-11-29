# Cost model

Figures are planning assumptions, not a quote and not measured usage. Prices move. Check the vendor pages before spending.

## Shape

One web app, one Postgres database, one Telegram bot, optional xAI. No Kubernetes, no Redis, no GPU, no second region.

## Assumptions for a private beta (about 50 people)

- Hosting: a small always-on Node host or the platform's included app hosting. Budget **$0–20 / month** if the platform bill is separate, otherwise a hobby instance is the wrong place for other people's messages. Prefer a paid tier once real accounts exist. Assumption: **$20 / month**.
- Postgres: a small managed database, well under 1 GB at 50 users if photos stay small. Assumption: **$0–25 / month** (neon-class free tier can cover the beta; leave it before you depend on it). Photos-in-rows will blow this up. Budget **$25 / month** once photos move, plus object storage at about **$0.02 / GB-month** plus egress.
- Telegram Bot API and Stars: no platform fee from us to Telegram for the bot. Stars pricing is Telegram's. Our seed of 500 Stars for Premium is a hypothesis, not a collected dollar. Telegram's conversion and fee schedule is theirs. Record gross Stars, refunds, and do not call the remainder profit until fees are known.
- xAI: only on click. Cap is 200,000 tokens / month in the flag. At a rough blended **$5 / million tokens** (assumption, confirm on xAI pricing), a full cap is about **$1**. The risk is a bug looping the endpoint, which the cap and the per-user allowance are there to stop. Set a provider spending alert anyway.
- Email: not connected. If you add verification later, budget a transactional email provider, often **$0–15 / month** at this size.
- Domain: about **$15 / year**.
- Age assurance or identity vendor: not selected. Do not put a number here. It is often the expensive line, and it is a launch blocker where required.

## Beta total

About **$30–70 / month** plus domain, assuming photos stay tiny, AI stays inside the cap, and no verification vendor. This is not a forecast of revenue.

## Revenue hypothesis, not a projection

Premium target $9.99 and VIP $19.99 are seeds. Stage 2 in the product brief (10 paying members) would be on the order of **$100–200 / month** gross if they all picked Premium and nobody refunded. Stars amounts will not match those dollars one-for-one. Do not spend ad money to chase that.

## What we refused to buy

Recommendation SaaS, video calls, a blockchain, a second database, and a custom moderation model host. Human review time is the real operating cost and is not in the infrastructure number.
