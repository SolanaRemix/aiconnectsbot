# V1.1 operations

`productionReady = false`.

## Health

- `GET /api/v1/health` and `GET /api/v1/ready` are the process checks.
- Admin shows integration states. VERIFIED for Telegram means a prior Register stored a webhook URL that still matches the saved https origin. It is not a live poll on every page view.
- The webhook returns 503 until both Telegram secrets exist, 401 when the header does not match, and `{ ok: true, duplicate: true }` when `update_id` was already processed as `ok`.

## Daily operation

- One owner. Role changes are audited. Do not delete the last owner.
- Moderators review cases. An underage report hides that profile until a person decides. AI must not be the only reason for a severe penalty.
- Support can reply to tickets and cannot read message bodies through the admin tools.
- Stars refunds mark the ledger, then call `refundStarPayment` only when the bot token exists. If Telegram refuses, the ledger is already marked and the error is shown. Do not grant a replacement by hand unless you intend an admin grant, which is recorded as `admin`, not as a Telegram charge.
- Discovery can be paused with the `discovery_enabled` flag in business settings.
- Practice profiles stay labeled and are excluded from registration counts.

## Incidents

- Suspected token leak: revoke the bot token in BotFather, set the new token only in the host secret store, and press Register again. Do not commit the new token.
- Wrong bot on `getMe`: Register stops. Nothing is changed. Fix the secret, do not create another bot.
- Duplicate webhook deliveries are safe. A failed update is stored as `error` and can be retried by Telegram because it was not marked `ok`.
- Do not run a polling loop beside the webhook.

## What is not monitored yet

Backup success, xAI spend beyond the stored token totals, and webhook latency are not alerted from this app. The admin overview shows Stars gross, Stars refunded, AI token totals for successful requests, and open cases. Those numbers are database counts, not a provider invoice.
