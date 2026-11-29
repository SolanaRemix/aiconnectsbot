# V1.2 brand implementation

The product name is still GODS CONNECT AI. The tagline used on the website is “Meet beyond boundaries.” No second bot was created.

## Telegram copy, ready but not applied

Telegram’s current limits were checked before the copy was stored: display name 0–64, short description 0–120, full description 0–512.

| Field | Value | Length | Sent to Telegram |
| --- | --- | --- | --- |
| Display name | GODS CONNECT AI \| Global Connections | 36 | No. `TELEGRAM_BOT_TOKEN` is unset. |
| Short description | The supplied sentence, unchanged | 120 | No |
| Full description | Adults-only description of dating, friendship, language exchange, approved AI drafts, and mutual likes | 357 | No |
| Commands | The existing 16 commands | within limits | No |
| Welcome | Premium onboarding on `/start` | — | Only after a real webhook delivery |
| Menu button | “Open app” to the public `/app` URL | — | No |
| Profile photo | `public/brand/bot-avatar.jpg` | local file | No |

`getMe` still runs before any profile change. If the token belongs to another username, nothing is changed. Registration remains the Admin button for `@AiConnectsBot`.

The supplied short description is exactly 120 characters, so it was not shortened.

## Where the brand is used

The same name and tagline are on the public header, footer, homepage, guide pages, and the bot welcome text. Colors stay the existing dark glass palette: `#080b16`, `#101629`, `#00cfff`, `#8b5cff`, with the existing red and green status colors.

Reusable frames, not member photos and not testimonials:

- `public/brand/story.svg`
- `public/brand/banner.svg`
- `public/brand/thumb.svg`
- `public/brand/bot-avatar.svg` and the JPEG/PNG rendered from it

The site-wide share card was left as the existing `public/og.jpg`. The platform injector owns `og:image`. Per-page share images are not supported.

## What is not true yet

Telegram has not confirmed the new name, description, menu, or photo. Until an owner registers the existing bot, the public Telegram profile can still show the previous text.
