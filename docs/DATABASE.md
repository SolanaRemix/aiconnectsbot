# Database

PostgreSQL in production (`DATABASE_URL`, node-postgres). The preview uses embedded PGLite and applies the same SQL files on startup. Migrations live in `migrations/*.sql` and are applied by basename, so a file is not run twice.

- `migrations/0001_auth.sql` — Better Auth tables. Copied from `migrations/auth/`. Do not edit the copy by hand; keep it identical to the source.
- `migrations/0002_gods_connect.sql` — product schema.

## Product tables

`user_profiles`, `profile_photos`, `languages`, `user_languages`, `user_interests`, `user_preferences`, `likes`, `matches`, `conversations`, `conversation_members`, `messages`, `blocks`, `reports`, `moderation_cases`, `plans`, `invoices`, `entitlements`, `payment_transactions`, `like_wallets`, `referral_codes`, `referral_events`, `ai_requests`, `ai_cache`, `notifications`, `support_tickets`, `admin_roles`, `audit_logs`, `feature_flags`, `user_identities`, `link_tokens`, `telegram_updates`, `used_init_hashes`, `site_settings`, `account_deletions`.

Better Auth owns `user`, `session`, `account`, and `verification` (from `0001_auth.sql`). Product profiles use that user id as text. There is no second user table.

## Constraints that matter

- `likes` is unique per `(from_user_id, to_user_id)` and cannot be a self-like.
- Active matches are unique on `(user_low, user_high)` where `unmatched_at` is null, and `user_low < user_high`.
- `payment_transactions` is unique on `(provider, provider_charge_id)` when a charge id exists.
- `telegram_updates` stores the update id so a replay does not process twice.
- `used_init_hashes` stores a Mini App hash so the same `initData` is not reused to link again.

## Seeds

Plans: `free` (8 likes/day, 3 AI assists), `premium` (999 cents / 500 Stars hypothesis, 40 likes, 30 AI, 30 days), `vip` (1999 cents / 1000 Stars, 80 likes, 100 AI), `boost_24h` (250 Stars), `likes_pack` (150 Stars, 30 bonus likes). These are hypotheses. Change them in Admin, not in scattered UI constants. `on conflict do nothing` means an existing database keeps the operator's prices.

Feature flags: `ai_enabled`, `discovery_enabled`, `referral_reward_likes` (default 0), `ai_monthly_token_cap` (200000), `ai_model` (`grok-4.5`).

Site settings start empty: legal name, support email, address, bot username, public URL.

Practice profiles are inserted by the application on first use (`is_practice = true`), not by SQL, so they are not counted as registrations. Their portraits are generated SVG, not photographs of people.

## Deletion

Account deletion anonymizes the profile, removes photos, languages, interests, identities, and message bodies, and keeps payment rows plus a deletion timestamp. That is the retention choice for financial records. It is not a certified erasure workflow.

## Backup

Production backups are the managed Postgres provider's job. Restore by pointing `DATABASE_URL` at a recovered database. Do not invent a second backup product here. Preview PGLite data dies with the process.
