# Security

## Authentication

- Website sessions: Better Auth. Google and X go through the platform broker. Email and password is enabled in `src/lib/auth/email-password.ts`. Passwords are hashed by Better Auth, not stored by product code.
- Email verification is not connected. A password account can exist without a verified inbox. Treat that as BLOCKED for a public launch.
- Server functions that touch a person use `authMiddleware`. The user id comes from the session, not from the client body.
- Telegram `initData` is HMAC-SHA256 with the WebAppData secret, `auth_date` must be within 15 minutes, and the hash is stored so it cannot link twice. Comparison of the webhook secret uses a timing-safe equal.
- There is no hardcoded admin password. The first owner is created only when `OPERATOR_BOOTSTRAP_SECRET` matches a timing-safe compare and no owner exists. The secret is not stored in the audit log. Later roles are assigned by an owner or super admin and written to `audit_logs`.

## Authorization

Moderators cannot edit plans, grant memberships, or refund. Support can see tickets and user emails, not payment configuration and not message bodies. Analysts see metrics and referrals only. Private conversations are loaded only for a participant.

## Abuse

Reports create a moderation case. The reporter id is not shown on the public profile. A report that the subject is under 18 hides the profile pending a human decision. Text checks flag phone numbers, emails, and payment handles. They do not classify race, religion, health, or politics.

Automated review is not allowed to be the only severe decision: bans and appeals are human actions in Admin.

Blocking stops discovery and new likes in both directions.

## Payments

See `docs/PAYMENTS.md`. Invoice creation and pre-checkout do not grant access.

## Data

- Date of birth is stored and never rendered in full. Public cards show age.
- City and country are general. There is no coordinate column.
- Photos are data URLs in Postgres. Validate type and size in the upload handler before insert. There is no malware scanner.
- Account deletion anonymizes profile content and message bodies and keeps payment rows.

## Logging

Failures are JSON lines: database errors, Telegram HTTP errors, AI failures, payment mismatches. Secrets are not written into those lines. Do not log `initData`, bot tokens, or raw payment payloads beyond the ids already stored in tables.

## Known gaps

- No verified-age vendor. A checkbox plus date of birth is not proof of age where the law requires more.
- No verified-profile badge. Do not add one from a photo or from a model.
- No Web Application Firewall, no dedicated rate-limit store. Message sends and likes have application checks only.
- Session fixation and CSRF protections are the ones Better Auth and the platform middleware already apply. Do not weaken cookie flags to debug a login.
- Legal pages are drafts. See `docs/PRIVACY.md`.
