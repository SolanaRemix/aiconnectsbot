# V1.1 security review

`productionReady = false`. This is an engineering review of the code that ships, not a third-party audit.

## Controls that are in the code

- Private server functions use the Better Auth session user id. Browser-supplied user ids are not trusted for those operations.
- Owner creation requires `OPERATOR_BOOTSTRAP_SECRET`, compared with a timing-safe equality check, and only while zero owners exist. The secret is trimmed, sliced to 200 characters at the boundary, and not written to the audit log. There is no hardcoded admin password.
- Role changes require `manage_roles`. The last owner cannot be removed. Moderators cannot edit plans, grant memberships, or refund. Support cannot read private conversations. Analysts get aggregate metrics.
- Webhook secret compare is timing-safe. Missing configuration fails closed with 503. Logs for rejection do not include the header or the secret. Bot API errors are redacted for token-shaped strings.
- `initData` checks HMAC and a 15-minute `auth_date`. Used hashes are stored so the same payload cannot link twice. A Telegram id already linked to someone else is rejected.
- Telegram does not create a Better Auth session. That would be a second login system. Linking requires an existing session or a one-time link code.
- Matches use a canonical pair and a partial unique index. Messaging checks conversation membership and that the match is still active and not blocked.
- Payments grant on a unique charge id after amount and `XTR` checks. Invoice creation does not grant.
- Message and report limits are SQL counts, so they survive a new serverless instance. They are not a global lock across overlapping requests.
- Account deletion anonymizes the profile, clears message bodies, deletes sessions, and keeps payment rows.
- Profile text review looks for contact grabs and possible minor references. It does not infer sexuality, religion, or health.

## Known gaps

- No email delivery, so addresses are not verified. The publication gate is off until the operator sets `REQUIRE_VERIFIED_EMAIL` and a mailer. Turning the flag on without a mailer closes publication on purpose.
- Photos are data URLs in the database. That is not private object storage.
- Age is self-declared. No verified badge exists, and none should be drawn.
- Rate limits can race by a small margin under concurrent requests. They are still durable.
- Admin search uses the operator's query inside a parameterized `ILIKE`. It is not a public endpoint.
- This review did not include a penetration test, dependency CVE scan beyond the TanStack Start floor (1.168.60, which meets the known minimum), or a review of the live host's cookie flags.
- Policies are drafts. Launching in a specific country still needs counsel and, where required, an age-assurance provider whose result is checked on the server.

## Secret handling

Do not search git history for tokens in order to copy them. Do not print `XAI_API_KEY`, the bot token, or the bootstrap secret. This pass confirmed only whether those names were non-empty.
