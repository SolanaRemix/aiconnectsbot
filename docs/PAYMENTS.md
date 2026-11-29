# Payments

Digital goods inside Telegram use Telegram Stars (`XTR`) through the Bot API. The website does not charge cards. No card number or CVV is collected or stored.

## Rules

1. An invoice row is written before Telegram is asked for a link. Payload shape: `v1|<productId>|<userId>|<nonce>`.
2. Checkout is refused unless both the bot token and the webhook secret are set. Creating an invoice is not a purchase.
3. `pre_checkout_query` is answered `ok` only when the invoice is still open and the amount and currency match. Approval does not grant access.
4. `successful_payment` grants the entitlement only when currency is `XTR` and the amount matches the stored invoice. The charge id is unique. A second event for the same charge returns `duplicate` and does not add another entitlement.
5. A mismatched payload is stored as `mismatch` and is not applied.
6. Refunds are an admin action. The ledger is marked refunded and the active entitlement for that payment ends. If the provider is Telegram and a charge id is present, the server calls `refundStarPayment`. If the bot token is missing, the ledger still says refunded and the error says Stars were not returned.
7. Admin grants use `provider = admin` and amount 0. They are labeled as grants, not as Telegram revenue.

## Products

| Id | Kind | Seed hypothesis |
| --- | --- | --- |
| free | membership | $0, 8 likes/day, 3 AI assists |
| premium | membership, 30 days | $9.99 target, 500 Stars, 40 likes, undo, 30 AI assists |
| vip | membership, 30 days | $19.99 target, 1000 Stars, 80 likes, 100 AI assists |
| boost_24h | boost | 250 Stars, 24 hours of higher placement |
| likes_pack | credits | 150 Stars, 30 bonus likes |

The dollar figures are targets for people comparing plans. The charged amount inside Telegram is the Stars figure on the plan row. Owners edit both in Admin. The UI reads the database.

Premium and VIP replace each other. A boost is separate. Extra likes sit in `like_wallets` and are spent only after the daily allowance.

Expired memberships lose the paid daily-like cap because active entitlements are filtered by `ends_at`. That logic is in the repository. It has not been exercised against a real Telegram subscription renewal, because recurring Stars subscriptions are not implemented. Access is a fixed period per successful payment.

## What is not sold

Guaranteed matches, guaranteed relationships, or a specific person. Copy on the membership screens says so.

## Website checkout

Not implemented. A future card processor must stay out of the Telegram Mini App so it does not bypass Stars. Entitlements would still go through the same grant function, with a different `source`.
