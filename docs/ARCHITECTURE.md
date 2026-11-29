# Architecture

One TanStack Start application. The website, the member app, and the Telegram bot share one PostgreSQL database, one entitlement model, and one moderation model.

## Surfaces

- Public routes (`/`, `/how-it-works`, `/safety`, `/membership`, legal pages, `/login`).
- Member app under `/app`, with a mobile bottom nav: Home, Discover, Matches, Messages, Profile. The same shell is what a Telegram Main Mini App should open.
- Admin at `/admin`. Role checks run on the server.
- Bot: `POST /api/v1/telegram/webhook`. Commands are answered only after a verified webhook secret. There is no separate bot process.
- Health: `GET /api/v1/health` (process up) and `GET /api/v1/ready` (database answers `select 1`).

Member actions are `createServerFn` calls in `src/lib/connect/api.ts`. Handlers load `repo.server.ts` only on the server. The browser never receives the database client.

## Identity

Website sessions are Better Auth (Google, X, email/password) with HTTP-only cookies on the deployed origin. The preview uses the platform's bearer hand-off. Every per-user query uses the verified `context.userId`.

Telegram identity is a row in `user_identities`. Mini App `initData` is checked with the Bot API HMAC (`WebAppData` secret) and a 15-minute `auth_date`. A valid signature links a Telegram user to an existing session. It does not mint a Better Auth session. Linking also works with a single-use code: the website issues it, the member sends `/link CODE` or `/start link_CODE` to the bot.

Accounts are never merged because two people typed the same display name.

## Matching

Eligibility is deterministic: 18+, published, visible, approved, not blocked, mutual gender and intention preferences, and the seeker's distance mode (anywhere, country, or city). Ranking then prefers shared interests, shared languages, shared intentions, and an active boost. Practice profiles are labeled, ranked last, and cannot like back. The UI does not show a compatibility percentage.

A match is inserted only when the other person already liked this member, both are real (not practice), neither has blocked the other, and no active match exists. The active pair is unique on the ordered key `(user_low, user_high)`.

## Messaging

Text only, polled by the open thread. A member can read a conversation only if they are a member of it and the match is still active. Unmatch removes the likes and closes the match. Message bodies are rate-limited in the repository.

## Money

Plans are rows, not hardcoded prices. Checkout creates an invoice, then asks Telegram for an invoice link. Entitlements are written only from `successful_payment` after the amount, currency, and payload match the stored invoice. Duplicate charge ids do nothing. Admin grants are stored as `provider = admin` with a zero amount. They are not Telegram charges.

## AI

Optional. `src/lib/connect/ai.server.ts` calls xAI chat completions when `XAI_API_KEY` is set and the `ai_enabled` flag is on. No key means an explicit unavailable error. Nothing is auto-sent.

## Media

Photos are resized in the browser and stored as data URLs in `profile_photos`. There is no object-storage account in this project. That is a launch limit, not a silent S3 integration. See `docs/DEPLOYMENT.md`.

## What was not split out

No Kubernetes, no second database, no Redis, no WebSockets, no card processor inside Telegram, no blockchain. Redis and realtime can wait until polling is actually too slow.
