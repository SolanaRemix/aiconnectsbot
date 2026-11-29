# V1.2 growth verification

No campaign was published. No revenue is claimed. Impressions are not measured.

## What was executed

| Check | Result |
| --- | --- |
| Typecheck | Pass |
| Production build | Pass |
| Product unit tests, including brand limits, publish rules, referral credit, and unique SEO copy | Pass |
| Homepage, dev and production build | 200, no console errors, no horizontal overflow |
| xAI `grok-4.5` one short completion | HTTP 200, a short reply was returned. The key was not printed. |
| Telegram `getMe` / `setMyName` / channel post | Not run. Token is unset. |
| Signed-in click through Content Studio | Not run. No owner session was created. |

The one model reply proves the provider answers. It does not prove a campaign, a translation, or a publish. Inside the product, AI stays “key present” until an owner generates a draft from Growth.

## Analytics that are measured

Growth totals come from the database:

- page loads (path and day only, not unique people)
- referral clicks and published-profile events
- registrations and approved profiles, excluding practice cards
- active matches
- Star memberships that came from `telegram_stars`
- Stars collected and Stars refunded
- AI requests and tokens this month

## Analytics that are not measured

- Campaign impressions
- Unique visitors
- Net revenue after Telegram’s fee
- Instagram, Facebook, TikTok, or YouTube results

Those rows stay unavailable or not configured. A saved channel name is not treated as a successful post.

## Publishing

Automation is off until an owner turns it on. A draft must be approved. Publish then needs a saved `@channel` or numeric chat id and the bot token. Otherwise the action stops and nothing is marked sent.

`POST /api/v1/growth/publish-due` returns 503 while `CRON_SECRET` is unset. A wrong secret would be 401. No scheduled post was sent.

## Referrals

Website links and `https://t.me/AiConnectsBot?start=ref_CODE` are shown on the referral screen. Self-referral is ignored. A repeated published-profile event is ignored by the unique index. Likes are added only when a reward is configured and the new profile is approved. Clicks are not rewards. This was not replayed with two live accounts.
