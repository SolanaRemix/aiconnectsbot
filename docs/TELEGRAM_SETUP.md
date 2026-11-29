# Telegram — existing bot @AiConnectsBot

GODS CONNECT uses the existing public bot **@AiConnectsBot** (display name AiConnect). Do not create a second bot.

The website, Mini App, and bot already share one backend. Commands, webhook verification, Stars invoices, and account linking are implemented. They stay closed until the host has the real secrets.

## What is not in this repository

These are host secrets. They are unset in the current environment. Do not commit them, do not put them in frontend code, and do not paste them into the app or a public file.

| Name | Purpose |
| --- | --- |
| `TELEGRAM_BOT_TOKEN` | Existing @AiConnectsBot token from BotFather. |
| `TELEGRAM_WEBHOOK_SECRET` | Long random string. Sent to Telegram only by the admin Register action. |

Also set the deployed **https** origin in Admin → business `public_app_url` (or the business settings row). A private preview URL is not a webhook target.

## Register without creating a bot

1. Add the two secrets in the host secret store.
2. Save the public https URL.
3. Sign in as owner and choose **Register @AiConnectsBot**.

That action calls Telegram `getMe`. If the token belongs to any other username, it stops and changes nothing. If it is @AiConnectsBot, it sets the command list, description, Mini App menu button, and webhook, then reads `getWebhookInfo` and accepts the registration only when the URL matches.

Webhook path: `https://<public host>/api/v1/telegram/webhook`

Header checked: `X-Telegram-Bot-Api-Secret-Token`

Duplicate `update_id` values are stored and not applied twice. A missing or wrong secret returns 401. With the secrets unset, the route returns 503 and does not pretend to process updates.

## Commands

`/start` `/help` `/app` `/profile` `/discover` `/matches` `/likes` `/settings` `/premium` `/referral` `/privacy` `/terms` `/support` `/report` `/paysupport` `/deleteaccount`

`/start link_<code>` and `/link <code>` attach Telegram to an existing signed-in website account. They do not create a separate user. The Mini App does not mint a website session from `initData` alone; a signed-in session plus a valid `initData` signature links the identity.

## Still blocked until you do the steps above

- Live webhook delivery from Telegram.
- Mini App launch button on the real bot.
- Stars charges and premium grants from a real `successful_payment`.

There is no polling consumer. Do not run a second poller beside the webhook.
