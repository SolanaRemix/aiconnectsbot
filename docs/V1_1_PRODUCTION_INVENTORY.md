# V1.1 production inventory

`productionReady = false`.

This inventory describes the application in this workspace on 2026-11-29. Status words mean what they say: a present API key is not CONNECTED, and a written rule is not VERIFIED against a live provider.

Repository observed: https://github.com/SolanaRemix/aiconnectsbot returns HTTP 200. This workspace was not force-pushed. Live site https://aiconnect.grok.me returns HTTP 200 and the product title. Public Telegram page https://t.me/AiConnectsBot shows AiConnect @AiConnectsBot. Bot API identity has not been confirmed with `getMe` because `TELEGRAM_BOT_TOKEN` is unset.

| Component | Status | Depends on | Remaining blocker |
| --- | --- | --- | --- |
| Public website routes | IMPLEMENTED, pages render | TanStack Start | Counsel review of legal drafts |
| Signed-in app shell | IMPLEMENTED | Better Auth session | None for navigation |
| Desktop navigation | IMPLEMENTED | Same app | Home, Discover, Matches, Messages, Profile, Likes, Notifications, Settings, Membership |
| Mobile navigation | IMPLEMENTED | Same app | Five primary tabs plus a second row for Likes, Notifications, Settings, Membership |
| Google / X / email sign-in | IMPLEMENTED | Host auth broker | Live broker credentials are injected on deploy, not stored here |
| Email verification | BLOCKED | `RESEND_API_KEY` or `SMTP_HOST` or `EMAIL_PROVIDER`, plus `REQUIRE_VERIFIED_EMAIL=true` | No mailer. Publication is not labeled verified. The gate stays off until both the flag and a mailer exist |
| Password recovery | IMPLEMENTED by Better Auth | Mailer for real delivery | Delivery is BLOCKED without a mailer |
| Account deletion | IMPLEMENTED | Session user id | Anonymizes profile, clears message bodies, keeps payment rows |
| Owner bootstrap | IMPLEMENTED, TESTED | `OPERATOR_BOOTSTRAP_SECRET` | Secret is unset. First visitor cannot become owner |
| Admin RBAC | IMPLEMENTED, unit-TESTED | Owner or super admin | Moderators cannot pay or grant. Support cannot read private messages. Analysts see totals |
| Integration board | IMPLEMENTED, unit-TESTED | Host secrets plus a confirmed webhook | Never shows CONNECTED from a key alone |
| @AiConnectsBot command catalog | IMPLEMENTED, unit-TESTED | Existing bot | Commands are registered only when an owner presses Register and Telegram accepts `getMe` |
| Webhook receiver | IMPLEMENTED | `TELEGRAM_BOT_TOKEN` and `TELEGRAM_WEBHOOK_SECRET` | Live probe returns HTTP 503. Secret mismatch is unit-TESTED. Duplicate `update_id` is schema-TESTED |
| Mini App initData | IMPLEMENTED, unit-TESTED | Bot token at verification time | HMAC, 15-minute freshness, tamper rejection |
| Mini App session minting | BLOCKED | Platform auth | Telegram must not mint a Better Auth session. Linking an already signed-in account is IMPLEMENTED |
| One canonical account | IMPLEMENTED | `user_identities` + link codes | A Telegram user who has never signed in on the web still needs Google, X, or email |
| Profiles and discovery | IMPLEMENTED | Database | Practice cards are labeled and never match |
| Mutual matching | IMPLEMENTED | Partial unique active pair | SQL invariant TESTED on PGLite. The TypeScript function was not imported by that test |
| Messaging | IMPLEMENTED | Active match membership | 20 messages / minute counted in SQL. No WebSocket |
| Blocks, reports, appeals | IMPLEMENTED | Human review | Underage reports hide the profile. AI does not ban alone. Report rate is 5 / hour in SQL |
| Notifications | IMPLEMENTED | In-app rows | Not pushed to Telegram unless the user opted in and a bot token exists. Reminders are stored, not auto-sent |
| xAI drafts | IMPLEMENTED | `XAI_API_KEY` | Key is present in this environment (not printed). No completion was called this pass, so status is CONFIGURED, not VERIFIED |
| OpenAI / Gemini | NOT IMPLEMENTED | — | Not claimed |
| Telegram Stars | IMPLEMENTED | Verified `successful_payment` | Checkout closed while the bot is unconfigured. No browser-success grant |
| Payment idempotency | IMPLEMENTED, schema-TESTED | Unique `(provider, provider_charge_id)` | No live Stars charge |
| Plans and prices | IMPLEMENTED | `plans` table | Hypotheses, editable by owner. Not a promise of matches |
| Referrals | IMPLEMENTED | Codes and events | Reward likes default to 0. No income is promised |
| Age assurance | BLOCKED | `AGE_ASSURANCE_PROVIDER` plus a real result | Date of birth is self-declared. No verified-age badge |
| Photo storage | BLOCKED | Private S3-compatible bucket and signed URLs | Photos remain data URLs in Postgres |
| Database | IMPLEMENTED | Neon when `DATABASE_URL` is set, else PGLite | `DATABASE_URL` is unset here. Production Postgres is not VERIFIED from this workspace |
| Migrations | IMPLEMENTED | `0001_auth.sql`, `0002_gods_connect.sql`, `0003_bot_identity.sql` | No V1.1 schema change was required |
| Backups | NOT VERIFIED | Database host | Documented. Not executed |
| Production build | PASS this workspace | `npm run build` | Exit 0, including PGLite asset staging. Deploy of this exact build was not confirmed on the live host |
| Automated tests | PASS for product tests | node:test | 16 product tests and 4 PGLite invariant tests. Template `npm test` still fails because auth is on and the brand card is custom. That is expected |
| Mobile and desktop homepage QA | TESTED | Browser smoke | Dev and production preview both render the homepage with no console errors. Signed-in flows were not clicked |
