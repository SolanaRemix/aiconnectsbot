# Production acceptance

Decision: **not production-ready.** `productionReady = false`.

V1.1 evidence, blockers, and the owner checklist are in [docs/V1_1_PRODUCTION_ACCEPTANCE.md](V1_1_PRODUCTION_ACCEPTANCE.md). This older note is kept so earlier links still resolve. Do not treat it as the current gate record.

The app runs, the schema exists, and the money and match rules are written so they fail closed. Several gates are unimplemented as live checks, and external systems are not connected from this workspace.

| Gate | Result |
| --- | --- |
| 1 UI events | IMPLEMENTED for the screens that ship. Not every path was clicked in a browser. |
| 2 Client handlers | IMPLEMENTED. Inputs are validated on the server function. |
| 3 API | IMPLEMENTED as server functions plus health, ready, and the Telegram webhook. Not a separate REST process. |
| 4 Auth and RBAC | IMPLEMENTED. Email verification is BLOCKED (no verifier). Admin claim is the bootstrap. |
| 5 Ownership | IMPLEMENTED. Queries use the session user id. Not penetration-tested. |
| 6 Business rules | IMPLEMENTED and unit-TESTED for eligibility, ranking, and permissions. Mutual-match SQL is not integration-TESTED. |
| 7 Database | IMPLEMENTED. Migrations apply on preview startup and on deploy when `DATABASE_URL` is set. |
| 8 Providers | Telegram and xAI are IMPLEMENTED and BLOCKED until secrets exist. Not INTEGRATED here. |
| 9 Payments | IMPLEMENTED, not VERIFIED against Telegram. No fake success path. |
| 10 Audit | IMPLEMENTED for admin mutations and payment grants. |
| 11 Automated tests | Product unit tests TESTED (7 passing). Full template `npm test` fails because auth is on. No end-to-end suite. |
| 12 Failure recovery | Invoice mismatch and duplicate charge ids are IMPLEMENTED. Not VERIFIED with a provider replay. |

## Scenario checklist

| # | Scenario | Status |
| --- | --- | --- |
| 1 | New Telegram user starts the bot | IMPLEMENTED, BLOCKED without a bot token |
| 2 | Returning website user | IMPLEMENTED via Better Auth |
| 3 | Invalid Telegram auth rejected | TESTED (unit) |
| 4–7 | Create, edit, photo, pause | IMPLEMENTED |
| 8 | Eligible recommendations | IMPLEMENTED. Preview shows labeled practice cards |
| 9 | Like | IMPLEMENTED |
| 10 | Mutual like creates one match | IMPLEMENTED in SQL, not VERIFIED with two accounts |
| 11 | Block | IMPLEMENTED |
| 12 | Report opens a case | IMPLEMENTED |
| 13–14 | Messages only for matches | IMPLEMENTED |
| 15–16 | Real AI success and failure | IMPLEMENTED, BLOCKED without `XAI_API_KEY`. Failure returns an error, not fake text |
| 17–20 | Stars invoice, grant, idempotency, refund | IMPLEMENTED, not VERIFIED |
| 21 | Expiry | IMPLEMENTED via `ends_at` |
| 22 | Referral | IMPLEMENTED. Reward likes default to 0 |
| 23 | Admin permissions | TESTED (unit) |
| 24 | Account linking | IMPLEMENTED as link codes and `initData`. Mini App session minting is BLOCKED |
| 25 | Deletion | IMPLEMENTED |

## Launch blockers

- Counsel review of policies and of dating / age / privacy law for the first country.
- A real age-assurance method if that country requires one.
- Email verification, or a decision to launch without password sign-up.
- Telegram bot, webhook, and a Stars test payment.
- Owner business identity filled in.
- Photo storage that is not a Postgres data URL, before volume grows.
- Two-account manual pass of match, block, message, and refund.
