# V1.2 publishing setup

Nothing posts until a person approves it and an owner has allowed publishing. There is no login scraping and no unsolicited direct message.

## Telegram channel

1. Put `TELEGRAM_BOT_TOKEN` and `TELEGRAM_WEBHOOK_SECRET` in the host secret store. Do not put them in the repo or in chat.
2. Add `@AiConnectsBot` as an administrator of the channel that should receive posts, with permission to post.
3. Sign in as the owner. Open Admin, then Growth.
4. Save the channel as `@name` or the numeric chat id.
5. Generate a draft. Read it. Approve it. The generate step only stores a draft when xAI returns text.
6. Turn on “Allow reviewed publishing.” It is off by default.
7. Press Publish, or set a time and press Schedule, then “Send due posts.”

A failed Telegram response is stored on the job. The draft is not marked published.

Status stays “not configured” with no channel, “configured” when a channel and token exist but nothing has been sent, and “verified” only after a job is stored as sent.

## Scheduled posts

The due-post route is `POST /api/v1/growth/publish-due` with header `x-cron-secret`. It answers 503 until `CRON_SECRET` is set on the host. It sends only jobs that are already approved, already due, and only while automation is on.

## Other networks

Instagram, Facebook, TikTok, and YouTube have no OAuth connection in this app. They are shown as not configured. Do not expect a post there.

## Brand files an owner can download

Growth shows links to the story, banner, and thumbnail frames. They are original layouts. They are not proof of reach.
