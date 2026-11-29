import { i as getSql } from "./db-BHHahDEK.mjs";
import { _ as can } from "./telegram-bot-BgsHq7zC.mjs";
import { a as roleOf, c as publishDecision, l as socialBoard, r as nid, s as isContentKind } from "./repo.server-DmjfoOXN.mjs";
import { r as publicIndexPaths } from "./seo-D_65-8lu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/growth.server-B--dHqOn.js
var allowedPaths = new Set(publicIndexPaths());
async function settings() {
	const rows = await (await getSql())`select key, value from site_settings`;
	return Object.fromEntries(rows.map((row) => [row.key, row.value]));
}
async function automationEnabled() {
	return (await (await getSql())`select value from feature_flags where key = 'growth_automation'`)[0]?.value === true;
}
async function assertGrowth(actorId) {
	const role = await roleOf(actorId);
	if (!can(role, "manage_growth")) throw new Error("You do not have access to the growth studio.");
}
async function recordPageView(path) {
	const clean = path.split("?")[0]?.replace(/\/$/, "") || "/";
	const normal = clean === "" ? "/" : clean;
	if (!allowedPaths.has(normal)) return;
	await (await getSql())`
    insert into page_views (path, day, views) values (${normal}, current_date, 1)
    on conflict (path, day) do update set views = page_views.views + 1
  `;
}
async function growthSnapshot(actorId) {
	const role = await roleOf(actorId);
	if (!can(role, "view_metrics") && !can(role, "manage_growth")) throw new Error("You do not have access to growth analytics.");
	const sql = await getSql();
	const site = await settings();
	const row = (await sql`
    select
      (select coalesce(sum(views), 0)::int from page_views) as page_loads,
      (select count(*)::int from referral_events where event = 'click') as referral_clicks,
      (select count(*)::int from referral_events where event = 'profile_published') as referral_conversions,
      (select count(*)::int from user_profiles where is_practice = false and deleted_at is null) as registrations,
      (select count(*)::int from user_profiles where is_practice = false and status = 'active' and moderation_status = 'approved') as published,
      (select count(*)::int from matches where unmatched_at is null) as active_matches,
      (select count(*)::int from entitlements where status = 'active' and source = 'telegram_stars' and plan_id in ('premium', 'vip') and (ends_at is null or ends_at > now())) as star_memberships,
      (select coalesce(sum(amount), 0)::int from payment_transactions where currency = 'XTR' and status = 'paid') as stars_gross,
      (select coalesce(sum(amount), 0)::int from payment_transactions where currency = 'XTR' and status = 'refunded') as stars_refunded,
      (select count(*)::int from ai_requests where status = 'ok' and created_at >= date_trunc('month', now())) as ai_requests_month,
      (select coalesce(sum(input_tokens + output_tokens), 0)::int from ai_requests where status = 'ok' and created_at >= date_trunc('month', now())) as ai_tokens_month
  `)[0] ?? {};
	const num = (key) => Number(row[key] ?? 0);
	const sent = await sql`select count(*)::int as n from publish_jobs where channel = 'telegram' and status = 'sent'`;
	const draftRows = await sql`
    select id, kind, title, status, locale, left(body, 280) as preview, hashtags
    from content_drafts order by updated_at desc limit 40
  `;
	const jobRows = await sql`
    select id, status, target, error, sent_at::text
    from publish_jobs order by created_at desc limit 40
  `;
	const calendarRows = await sql`
    select id, title, scheduled_on::text, channel, notes
    from content_calendar order by scheduled_on asc limit 40
  `;
	const channel = site.telegram_channel ?? "";
	return {
		measured: {
			pageLoads: num("page_loads"),
			referralClicks: num("referral_clicks"),
			referralConversions: num("referral_conversions"),
			registrations: num("registrations"),
			publishedProfiles: num("published"),
			activeMatches: num("active_matches"),
			starMemberships: num("star_memberships"),
			starsGross: num("stars_gross"),
			starsRefunded: num("stars_refunded"),
			aiRequestsMonth: num("ai_requests_month"),
			aiTokensMonth: num("ai_tokens_month")
		},
		unavailable: [
			"Campaign impressions are not measured. No social network is authorized to return them.",
			"Unique visitors are not measured. Page loads are a counter, not people.",
			"Net revenue after Telegram fees is not estimated."
		],
		automationEnabled: await automationEnabled(),
		channel,
		aiConfigured: Boolean(process.env.XAI_API_KEY?.trim()),
		social: socialBoard({
			telegramChannel: channel,
			telegramToken: Boolean(process.env.TELEGRAM_BOT_TOKEN?.trim()),
			telegramPublishVerified: Number(sent[0]?.n ?? 0) > 0
		}),
		drafts: draftRows.map((row) => ({
			id: row.id,
			kind: row.kind,
			title: row.title,
			status: row.status,
			preview: row.preview,
			hashtags: row.hashtags
		})),
		jobs: jobRows.map((row) => ({
			id: row.id,
			status: row.status,
			target: row.target,
			error: row.error,
			sentAt: row.sent_at
		})),
		calendar: calendarRows.map((row) => ({
			id: row.id,
			title: row.title,
			scheduledOn: row.scheduled_on,
			channel: row.channel,
			notes: row.notes
		})),
		canEdit: can(role, "manage_growth")
	};
}
async function generateDraft(actorId, kind, brief, locale) {
	await assertGrowth(actorId);
	if (!isContentKind(kind)) throw new Error("Choose a content type from the list.");
	const topic = brief.trim().slice(0, 1200);
	if (topic.length < 8) throw new Error("Add a short brief so the draft has something real to use.");
	const { runAssist } = await import("./ai.server-hxWA67Zv.mjs");
	const result = await runAssist({
		userId: actorId,
		feature: `growth_${kind}`,
		content: `Locale: ${locale.slice(0, 12) || "en"}\nKind: ${kind}\nBrief:\n${topic}`,
		allowance: null,
		bypassAllowance: true,
		studio: true
	});
	if (!result.ok) throw new Error(result.error);
	const sql = await getSql();
	const id = nid("draft");
	const hashtags = kind === "hashtags" ? result.data.text.slice(0, 300) : "";
	await sql`
    insert into content_drafts (id, kind, title, brief, body, hashtags, status, locale, created_by)
    values (${id}, ${kind}, ${topic.slice(0, 80)}, ${topic}, ${result.data.text}, ${hashtags}, 'draft', ${locale.slice(0, 12) || "en"}, ${actorId})
  `;
	return {
		id,
		text: result.data.text,
		cached: result.data.cached,
		model: result.data.model
	};
}
async function reviewDraft(actorId, draftId, status) {
	await assertGrowth(actorId);
	const sql = await getSql();
	const rows = await sql`select status from content_drafts where id = ${draftId}`;
	if (!rows[0]) throw new Error("That draft does not exist.");
	if (rows[0].status === "published") throw new Error("A published draft cannot be moved back from here.");
	await sql`
    update content_drafts set
      status = ${status},
      approved_by = ${status === "approved" ? actorId : null},
      approved_at = ${status === "approved" ? (/* @__PURE__ */ new Date()).toISOString() : null},
      updated_at = now()
    where id = ${draftId}
  `;
}
async function sendTelegram(actorId, draftId, scheduledAt) {
	await assertGrowth(actorId);
	const sql = await getSql();
	const draft = (await sql`select status, body, title from content_drafts where id = ${draftId}`)[0];
	if (!draft) throw new Error("That draft does not exist.");
	const channel = ((await settings()).telegram_channel ?? "").trim();
	const decision = publishDecision({
		draftStatus: draft.status,
		automationEnabled: await automationEnabled(),
		channel,
		token: Boolean(process.env.TELEGRAM_BOT_TOKEN?.trim())
	});
	if (!decision.ok) throw new Error(decision.error);
	const jobId = nid("job");
	if (scheduledAt) {
		const when = new Date(scheduledAt);
		if (Number.isNaN(when.getTime()) || when.getTime() < Date.now() - 6e4) throw new Error("Choose a future time for the schedule.");
		await sql`
      insert into publish_jobs (id, draft_id, channel, target, status, scheduled_at, created_by)
      values (${jobId}, ${draftId}, 'telegram', ${channel}, 'scheduled', ${when.toISOString()}, ${actorId})
    `;
		await sql`
      insert into content_calendar (id, draft_id, title, scheduled_on, channel, notes, created_by)
      values (${nid("cal")}, ${draftId}, ${draft.title}, ${when.toISOString().slice(0, 10)}, 'telegram', 'Scheduled. Not sent yet.', ${actorId})
    `;
		return {
			id: jobId,
			status: "scheduled"
		};
	}
	const { telegramApi } = await import("./telegram-api.server-kR4ojXCt.mjs").then((n) => n.n);
	const sent = await telegramApi("sendMessage", {
		chat_id: channel,
		text: draft.body.slice(0, 3900)
	});
	if (!sent.ok) {
		await sql`
      insert into publish_jobs (id, draft_id, channel, target, status, error, created_by)
      values (${jobId}, ${draftId}, 'telegram', ${channel}, 'failed', ${sent.description.slice(0, 300)}, ${actorId})
    `;
		throw new Error(sent.description);
	}
	await sql`
    insert into publish_jobs (id, draft_id, channel, target, status, sent_at, created_by)
    values (${jobId}, ${draftId}, 'telegram', ${channel}, 'sent', now(), ${actorId})
  `;
	await sql`update content_drafts set status = 'published', updated_at = now() where id = ${draftId}`;
	return {
		id: jobId,
		status: "sent"
	};
}
async function publishDraft(actorId, draftId) {
	return sendTelegram(actorId, draftId, null);
}
async function scheduleDraft(actorId, draftId, when) {
	return sendTelegram(actorId, draftId, when);
}
async function saveChannel(actorId, channel) {
	await assertGrowth(actorId);
	const value = channel.trim().slice(0, 80);
	if (value && !/^(@[A-Za-z0-9_]{4,}|-?\d{5,})$/.test(value)) throw new Error("Use a public @channel name or a numeric chat id. Nothing else is stored.");
	await (await getSql())`
    insert into site_settings (key, value) values ('telegram_channel', ${value})
    on conflict (key) do update set value = excluded.value, updated_at = now()
  `;
	return value;
}
async function setAutomation(actorId, enabled) {
	await assertGrowth(actorId);
	const sql = await getSql();
	await sql`
    insert into feature_flags (key, value) values ('growth_automation', ${enabled ? "true" : "false"}::jsonb)
    on conflict (key) do update set value = excluded.value, updated_at = now()
  `;
	await sql`
    insert into audit_logs (id, actor_id, action, target, meta)
    values (${nid("aud")}, ${actorId}, 'growth_automation', null, ${JSON.stringify({ enabled })}::jsonb)
  `;
}
async function releaseDuePosts(actorId) {
	if (actorId !== "cron") await assertGrowth(actorId);
	if (!await automationEnabled()) return {
		sent: 0,
		paused: true
	};
	const sql = await getSql();
	const due = await sql`
    select j.id, j.draft_id, j.target, d.body, d.status
    from publish_jobs j
    join content_drafts d on d.id = j.draft_id
    where j.status = 'scheduled' and j.scheduled_at <= now()
    order by j.scheduled_at asc limit 10
  `;
	const { telegramApi } = await import("./telegram-api.server-kR4ojXCt.mjs").then((n) => n.n);
	let sent = 0;
	for (const job of due) {
		const decision = publishDecision({
			draftStatus: job.status,
			automationEnabled: true,
			channel: job.target,
			token: Boolean(process.env.TELEGRAM_BOT_TOKEN?.trim())
		});
		if (!decision.ok) {
			await sql`update publish_jobs set status = 'failed', error = ${decision.error.slice(0, 300)} where id = ${job.id}`;
			continue;
		}
		const result = await telegramApi("sendMessage", {
			chat_id: job.target,
			text: job.body.slice(0, 3900)
		});
		if (!result.ok) {
			await sql`update publish_jobs set status = 'failed', error = ${result.description.slice(0, 300)} where id = ${job.id}`;
			continue;
		}
		await sql`update publish_jobs set status = 'sent', sent_at = now(), error = null where id = ${job.id}`;
		await sql`update content_drafts set status = 'published', updated_at = now() where id = ${job.draft_id}`;
		sent += 1;
	}
	return {
		sent,
		paused: false
	};
}
//#endregion
export { generateDraft, growthSnapshot, publishDraft, recordPageView, releaseDuePosts, reviewDraft, saveChannel, scheduleDraft, setAutomation };
