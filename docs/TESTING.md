# Testing

## Automated

Product unit tests:

```text
node --experimental-strip-types --test src/lib/connect/domain.test.ts src/lib/connect/telegram.test.ts
```

They cover age rejection, mutual eligibility, ranking without a public score, canonical match keys, role permissions, contact-grab detection, and Telegram `initData` signature success and tamper rejection.

`npm test` also runs the workspace template suite. Several of those tests expect auth to stay off and the share card to stay the template default. This product turns auth on and ships its own card, so those template assertions fail on purpose. The product tests above are the ones that describe GODS CONNECT.

There is no database integration test in `npm test`. PGLite cannot boot under plain `node --test` because migration loading uses Vite's `import.meta.glob`. Do not claim the match insert was integration-tested.

`npx tsc --noEmit` and `npm run build` are the type and bundle gates.

## What a human still has to do with two accounts

These are not marked VERIFIED:

1. Two real sign-ins like each other and get one match.
2. A block stops a like.
3. A report opens a case and hides an under-18 claim.
4. Unmatched people cannot open the thread.
5. A Stars test payment grants once, and a replay does not grant again.
6. A refund calls Telegram and ends the entitlement.
7. An expired `ends_at` drops the member back to free limits.
8. A referral code on publish attributes once and ignores a self-referral.

Practice cards in Discover are safe to like in the preview. They never match.

## Preview QA

The dev server is checked in a browser on a desktop width and a phone width, including screenshots. That checks that the page renders. It does not check a mutual match between two sessions.
