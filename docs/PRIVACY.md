# Privacy operations

The member-facing Privacy Policy, Terms, Cookies, Community Guidelines, Refunds, and Deletion pages are rendered from `src/lib/connect/legal.ts`. They are drafts. A lawyer has to review them before a public launch. The pages say that.

## Operator identity

`site_settings` holds `legal_entity_name`, `support_email`, and `business_address`. They ship empty. The policy text uses "the operator has not published" until an owner saves them. Do not invent a company, an address, or an email in code.

## What is collected

Account identity from the sign-in provider, profile fields the member submits, photos, likes, passes, matches, messages, blocks, reports, referral clicks, support tickets, and Stars payment identifiers. AI features send the text the member submits to xAI when that feature is used.

Not collected: card numbers, precise GPS, a public date of birth.

## Purpose

Operating discovery and messaging, safety review, memberships the member paid for, and support. Ranking uses stated preferences, shared interests, shared languages, general location, and boosts. It does not infer sensitive traits.

## Retention

Profile content lives until deletion or a moderation removal. Payments and a deletion marker remain. Message text is cleared on account deletion. AI cache rows are keyed by a hash of the submitted text and expire from reads after 7 days; they are not a separate purge job yet.

## Rights in this version

The member can edit the profile, pause or hide discovery, block, report, and delete the account in the app. There is no self-serve export file. Access and correction requests go to the support address once the operator publishes one.

## Jurisdictions

Do not claim the service is open worldwide. Age-assurance, dating-service, consumer, and privacy rules differ. Launch a country only after those are reviewed and moderation can cover the language. English is the only interface language. Profile languages are data, not a translated UI.

## Cookies

Essential session cookies only, plus session storage for a referral code and, in the live preview, the platform bearer token. No advertising cookies are implemented.
