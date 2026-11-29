import { createHash } from "node:crypto";
import { getSql } from "../db.ts";
import type { Result } from "./domain";
import { ensureFoundation, nid } from "./repo.server";

const FEATURES = new Set([
  "improve_intro",
  "conversation_starters",
  "shared_interests",
  "translate",
  "language_topics",
  "respectful_rewrite",
  "moderation_assist",
  "growth_campaign",
  "growth_caption",
  "growth_article",
  "growth_telegram",
  "growth_brand",
  "growth_translate",
  "growth_hashtags",
]);

function log(event: string, fields: Record<string, unknown>) {
  console.error(JSON.stringify({ level: "error", event, ...fields }));
}

export async function runAssist(input: {
  userId: string;
  feature: string;
  content: string;
  allowance: number | null;
  bypassAllowance?: boolean;
  studio?: boolean;
}): Promise<Result<{ text: string; cached: boolean; model: string }>> {
  await ensureFoundation();
  if (!FEATURES.has(input.feature)) return { ok: false, error: "That AI feature does not exist." };
  const content = input.content.trim().slice(0, 1500);
  if (content.length < 2) return { ok: false, error: "Add a little more text first." };

  const apiKey = process.env.XAI_API_KEY?.trim();
  if (!apiKey) return { ok: false, error: "AI is not available until xAI is connected." };

  const sql = await getSql();
  const flags = await sql<{ key: string; value: unknown }>`select key, value from feature_flags where key in ('ai_enabled', 'ai_model', 'ai_monthly_token_cap')`;
  const flag = (key: string) => flags.find((row) => row.key === key)?.value;
  if (flag("ai_enabled") === false) return { ok: false, error: "AI is turned off by the operator." };

  const modelRaw = flag("ai_model");
  const model = typeof modelRaw === "string" && /^[a-z0-9.\-]+$/i.test(modelRaw) ? modelRaw : "grok-4.5";
  const capRaw = flag("ai_monthly_token_cap");
  const cap = typeof capRaw === "number" ? capRaw : Number(capRaw ?? 200000);

  const month = await sql<{ tokens: number }>`
    select coalesce(sum(input_tokens + output_tokens), 0)::int as tokens
    from ai_requests
    where created_at >= date_trunc('month', now()) and status = 'ok'
  `;
  if ((month[0]?.tokens ?? 0) >= cap) {
    return { ok: false, error: "The monthly AI spending limit has been reached." };
  }

  if (!input.bypassAllowance) {
    const used = await sql<{ n: number }>`
      select count(*)::int as n from ai_requests
      where user_id = ${input.userId}
        and status = 'ok'
        and feature <> 'moderation_assist'
        and created_at >= date_trunc('month', now())
    `;
    if ((input.allowance ?? 0) <= (used[0]?.n ?? 0)) {
      return { ok: false, error: "You have used this month's AI allowance." };
    }
  }

  const cacheKey = createHash("sha256").update(`${input.userId}|${input.feature}|${content}`).digest("hex");
  const cached = await sql<{ result: string }>`
    select result from ai_cache
    where cache_key = ${cacheKey} and created_at > now() - interval '7 days'
  `;
  if (cached[0]?.result) return { ok: true, data: { text: cached[0].result, cached: true, model } };

  const system = input.studio
    ? [
        "You draft marketing copy for the operator of GODS CONNECT AI, an adults-only social discovery product.",
        "This is a draft. A person must approve it before it is published.",
        "Do not invent testimonials, member counts, revenue, or search rankings.",
        "Do not promise a match, a relationship, or that anyone has been identity-checked.",
        "Do not suggest spam or unsolicited direct messages.",
        "Write in the requested locale when one is given. Otherwise write in English.",
        "If the kind is hashtags, return only hashtags separated by spaces.",
      ].join(" ")
    : [
        "You help adults on GODS CONNECT, a social discovery product.",
        "Never pretend a message was sent.",
        "Never claim to be the human user.",
        "Never guarantee compatibility or a relationship.",
        "Do not infer race, religion, health, politics, or other sensitive traits.",
        "Use only the details provided.",
        "Keep the reply under 120 words.",
        "This text is a draft the user must approve before it is published.",
      ].join(" ");

  const body = {
    model,
    max_tokens: input.studio ? 700 : 320,
    temperature: 0.4,
    messages: [
      { role: "system", content: system },
      { role: "user", content: `Feature: ${input.feature}\n\n${content}` },
    ],
  };

  let response: Response | null = null;
  let lastStatus = 0;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      response = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(20000),
      });
      lastStatus = response.status;
      if (response.ok || (response.status !== 429 && response.status !== 503)) break;
    } catch (error) {
      log("ai_fetch_failed", { feature: input.feature, attempt, message: error instanceof Error ? error.message : "fetch" });
      response = null;
    }
  }

  if (!response || !response.ok) {
    await sql`
      insert into ai_requests (id, user_id, feature, provider, model, status, error)
      values (${nid("ai")}, ${input.userId}, ${input.feature}, 'xai', ${model}, 'error', ${`http_${lastStatus || "network"}`})
    `;
    log("ai_provider_failed", { feature: input.feature, status: lastStatus || "network" });
    return { ok: false, error: "AI did not respond. Nothing was invented in its place." };
  }

  const payload = (await response.json()) as {
    choices?: { message?: { content?: string } }[];
    usage?: { prompt_tokens?: number; completion_tokens?: number };
  };
  const text = payload.choices?.[0]?.message?.content?.trim() ?? "";
  if (!text) {
    await sql`
      insert into ai_requests (id, user_id, feature, provider, model, status, error)
      values (${nid("ai")}, ${input.userId}, ${input.feature}, 'xai', ${model}, 'error', 'empty')
    `;
    return { ok: false, error: "AI returned an empty draft." };
  }

  const inputTokens = payload.usage?.prompt_tokens ?? 0;
  const outputTokens = payload.usage?.completion_tokens ?? 0;
  await sql`
    insert into ai_requests (id, user_id, feature, provider, model, status, input_tokens, output_tokens)
    values (${nid("ai")}, ${input.userId}, ${input.feature}, 'xai', ${model}, 'ok', ${inputTokens}, ${outputTokens})
  `;
  await sql`
    insert into ai_cache (cache_key, user_id, feature, result)
    values (${cacheKey}, ${input.userId}, ${input.feature}, ${text})
    on conflict (cache_key) do update set result = excluded.result, created_at = now()
  `;
  return { ok: true, data: { text, cached: false, model } };
}
