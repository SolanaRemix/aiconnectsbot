# AI providers

AI is optional. Discovery, matching, and messaging work with the key absent. The UI must show the provider error. It must not fill in a fake reply.

## What is implemented

`src/lib/connect/ai.server.ts` calls `https://api.x.ai/v1/chat/completions` with `XAI_API_KEY` (server only). Default model is `grok-4.5`, overridable by the `ai_model` feature flag (restricted to a simple model-name pattern).

Features a signed-in member can request: improve an introduction, conversation starters, shared-interest notes, translation, language-exchange topics, and a respectful rewrite. Moderators can request `moderation_assist`. The member approves any draft before it is saved. The assistant never likes, matches, or sends a message.

## Controls

- No key, or `ai_enabled` false: request fails with an unavailable message.
- Per-plan monthly allowance (`ai_monthly_allowance` on the plan). Free seed is 3, Premium 30, VIP 100. Moderator assist does not consume the member allowance.
- Global monthly token cap (`ai_monthly_token_cap`, seed 200000 input+output tokens across successful requests). Over the cap, requests stop.
- Output is capped (`max_tokens` 320) and the prompt forbids compatibility guarantees and sensitive-trait inference.
- Identical user+feature+text is cached for 7 days.
- One retry on HTTP 429 or 503, then an error row in `ai_requests`. Network failures are logged and not replaced with invented text.
- Timeout is 20 seconds.

## What is not implemented

OpenAI and Gemini adapters. The interface is one function, `runAssist`. Adding a provider means a new server module and a flag, not a client key. Do not put provider secrets in `VITE_` variables.

Token counts are whatever the provider returns. If the payload omits usage, the row stores zeros and the cap under-counts. Treat the cap as an application brake, not an invoice.
