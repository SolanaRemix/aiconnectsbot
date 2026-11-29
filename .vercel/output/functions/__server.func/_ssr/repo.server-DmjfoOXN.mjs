import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { i as getSql } from "./db-BHHahDEK.mjs";
import { A as validateDisplayName, C as pairKey, D as reviewReasons, O as shared, T as rankCandidates, _ as can, a as COUNTRIES, b as labelFor, c as GENDERS, d as INTERESTS, f as LANGUAGES, h as ageFromDob, j as validateDob, l as GEO_MODES, o as EXPECTED_BOT_USERNAME, p as PRACTICE_PROFILES, s as EXPECTED_PUBLIC_URL, u as INTENTIONS, w as portraitDataUrl, x as memberOf } from "./telegram-bot-BgsHq7zC.mjs";
import { n as safeEqual } from "./telegram-Czg2ITUH.mjs";
import { randomBytes, randomUUID } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/repo.server-DmjfoOXN.js
function decideOwnerBootstrap(owners, provided, configured) {
	if (owners > 0) return {
		ok: false,
		error: "An owner already exists."
	};
	if (!configured.trim()) return {
		ok: false,
		error: "Owner bootstrap is not configured. Set OPERATOR_BOOTSTRAP_SECRET in the host secret store. The first visitor cannot become owner."
	};
	if (!safeEqual(provided.trim(), configured.trim())) return {
		ok: false,
		error: "Bootstrap secret did not match. Owner access was not granted."
	};
	return { ok: true };
}
/** Pure admission rules. No I/O, no invented provider results. */
function publicationEmailGate(input) {
	if (!input.requireVerified) return { ok: true };
	if (!input.emailProvider) return {
		ok: false,
		error: "Verified email is required before publication, but no email provider is configured. Publication stays closed."
	};
	if (!input.emailVerified) return {
		ok: false,
		error: "Verify your email before publishing a public profile."
	};
	return { ok: true };
}
function classifyCharge(input) {
	if (!input.hasInvoice || input.currency !== "XTR" || input.invoiceCurrency !== "XTR" || input.invoiceAmount !== input.amount) return "mismatch";
	if (!input.inserted) return "duplicate";
	return "granted";
}
function duplicateUpdateDecision(status) {
	return status === "ok" ? "duplicate" : "process";
}
function messageRateDecision(recentCount, limit = 20) {
	return recentCount >= limit ? "limit" : "allow";
}
function reportRateDecision(recentCount, limit = 5) {
	return recentCount >= limit ? "limit" : "allow";
}
var CONTENT_KINDS = [
	"campaign",
	"caption",
	"article",
	"telegram",
	"brand",
	"translation",
	"hashtags"
];
function isContentKind(value) {
	return CONTENT_KINDS.includes(value);
}
function referralCredit(input) {
	if (!input.ownerId || input.ownerId === input.referredId) return "ignore";
	if (input.alreadyCredited) return "duplicate";
	return input.approved ? "reward" : "record";
}
function publishDecision(input) {
	if (input.draftStatus !== "approved") return {
		ok: false,
		error: "Approve the draft before it can be published. Nothing was sent."
	};
	if (!input.automationEnabled) return {
		ok: false,
		error: "Growth automation is paused. Nothing was sent."
	};
	if (!input.channel.trim()) return {
		ok: false,
		error: "No Telegram channel is saved. Nothing was sent."
	};
	if (!input.token) return {
		ok: false,
		error: "Telegram is not configured. Nothing was sent."
	};
	return { ok: true };
}
function socialBoard(input) {
	let telegram = "NOT_CONFIGURED";
	let detail = "No channel is saved. The bot will not post anywhere.";
	if (input.telegramPublishVerified) {
		telegram = "VERIFIED";
		detail = "A reviewed draft was sent to the saved Telegram channel.";
	} else if (input.telegramChannel && input.telegramToken) {
		telegram = "CONFIGURED";
		detail = "A channel and bot token exist. That is not a successful post.";
	} else if (input.telegramChannel || input.telegramToken) {
		telegram = "BLOCKED";
		detail = "Channel publishing needs both a saved channel and the bot token.";
	}
	const absent = (label) => ({
		id: label.toLowerCase(),
		label,
		state: "NOT_CONFIGURED",
		detail: "No official API authorization is stored. Login scraping is not used."
	});
	return [
		{
			id: "telegram_channel",
			label: "Telegram channel",
			state: telegram,
			detail
		},
		absent("Instagram"),
		absent("Facebook"),
		absent("TikTok"),
		absent("YouTube")
	];
}
var repo_server_exports = /* @__PURE__ */ __exportAll({
	addPhoto: () => addPhoto,
	adminAudit: () => adminAudit,
	adminBusiness: () => adminBusiness,
	adminCases: () => adminCases,
	adminGrant: () => adminGrant,
	adminOverview: () => adminOverview,
	adminPayments: () => adminPayments,
	adminPlans: () => adminPlans,
	adminReplyTicket: () => adminReplyTicket,
	adminSaveBusiness: () => adminSaveBusiness,
	adminSearchUsers: () => adminSearchUsers,
	adminSetProfile: () => adminSetProfile,
	adminSetPublicUrl: () => adminSetPublicUrl,
	adminSetRole: () => adminSetRole,
	adminTickets: () => adminTickets,
	adminUpdatePlan: () => adminUpdatePlan,
	aiAllowance: () => aiAllowance,
	applyPayment: () => applyPayment,
	assertUserPhoto: () => assertUserPhoto,
	blockUser: () => blockUser,
	can: () => can,
	claimOwner: () => claimOwner,
	consumeLinkCode: () => consumeLinkCode,
	createLinkCode: () => createLinkCode,
	createTicket: () => createTicket,
	deleteAccount: () => deleteAccount,
	deleteOwnMessage: () => deleteOwnMessage,
	discover: () => discover,
	ensureFoundation: () => ensureFoundation,
	findUserByTelegram: () => findUserByTelegram,
	getPerson: () => getPerson,
	getPublicSite: () => getPublicSite,
	getSnapshot: () => getSnapshot,
	integrationFlags: () => integrationFlags,
	linkTelegram: () => linkTelegram,
	listConversations: () => listConversations,
	listLikes: () => listLikes,
	listMatches: () => listMatches,
	listMessages: () => listMessages,
	listNotifications: () => listNotifications,
	markNotifications: () => markNotifications,
	markRefunded: () => markRefunded,
	nid: () => nid,
	openInvoice: () => openInvoice,
	precheckout: () => precheckout,
	publishProfile: () => publishProfile,
	recordLike: () => recordLike,
	recordPass: () => recordPass,
	referralStats: () => referralStats,
	removePhoto: () => removePhoto,
	reorderPhotos: () => reorderPhotos,
	reportUser: () => reportUser,
	roleOf: () => roleOf,
	saveProfile: () => saveProfile,
	sendMessage: () => sendMessage,
	submitAppeal: () => submitAppeal,
	telegramWebhookVerified: () => telegramWebhookVerified,
	trackReferralClick: () => trackReferralClick,
	undoLast: () => undoLast,
	unmatch: () => unmatch
});
function nid(prefix) {
	return `${prefix}_${randomUUID()}`;
}
function asStrings(value) {
	if (Array.isArray(value)) return value.filter((item) => typeof item === "string");
	if (typeof value === "string") try {
		return asStrings(JSON.parse(value));
	} catch {
		return [];
	}
	return [];
}
function asFlag(value) {
	return value === true || value === "t" || value === "true" || value === 1;
}
function asInt(value) {
	const number = typeof value === "number" ? value : Number(value ?? 0);
	return Number.isFinite(number) ? number : 0;
}
function log(event, fields) {
	console.error(JSON.stringify({
		level: "error",
		event,
		...fields
	}));
}
var foundation = null;
function ensureFoundation() {
	foundation ??= seedFoundation().catch((error) => {
		foundation = null;
		throw error;
	});
	return foundation;
}
async function seedFoundation() {
	const sql = await getSql();
	for (const language of LANGUAGES) await sql`insert into languages (code, label) values (${language}, ${language}) on conflict (code) do nothing`;
	for (const profile of PRACTICE_PROFILES) {
		const age = ageFromDob(profile.dateOfBirth);
		if (age === null || age < 18) continue;
		await sql`
      insert into user_profiles (
        user_id, display_name, date_of_birth, gender, bio, country, city,
        intentions, languages, interests, looking_for, geo_mode,
        show_city, discovery_paused, profile_hidden, browse_privately,
        status, moderation_status, adult_confirmed, policies_accepted_at, is_practice
      ) values (
        ${profile.userId}, ${profile.displayName}, ${profile.dateOfBirth}, ${profile.gender}, ${profile.bio},
        ${profile.country}, ${profile.city},
        ${JSON.stringify(profile.intentions)}::jsonb, ${JSON.stringify(profile.languages)}::jsonb,
        ${JSON.stringify(profile.interests)}::jsonb, ${JSON.stringify([
			"woman",
			"man",
			"nonbinary",
			"other"
		])}::jsonb,
        'anywhere', true, false, false, false, 'active', 'approved', true, now(), true
      )
      on conflict (user_id) do nothing
    `;
		if (!(await sql`select id from profile_photos where user_id = ${profile.userId} limit 1`)[0]) await sql`
        insert into profile_photos (id, user_id, data_url, position)
        values (${nid("photo")}, ${profile.userId}, ${portraitDataUrl(profile.displayName, profile.hue)}, 0)
      `;
	}
}
function integrationFlags() {
	const token = Boolean(process.env.TELEGRAM_BOT_TOKEN?.trim());
	const secret = Boolean(process.env.TELEGRAM_WEBHOOK_SECRET?.trim());
	return {
		telegram: token && secret,
		ai: Boolean(process.env.XAI_API_KEY?.trim())
	};
}
async function settings(sql) {
	const rows = await sql`select key, value from site_settings`;
	return Object.fromEntries(rows.map((row) => [row.key, row.value]));
}
function mapPlan(row) {
	return {
		id: String(row.id),
		name: String(row.name),
		priceCents: asInt(row.price_cents),
		currency: String(row.currency ?? "USD"),
		starsAmount: asInt(row.stars_amount),
		dailyLikes: asInt(row.daily_likes),
		bonusLikes: asInt(row.bonus_likes),
		aiMonthlyAllowance: asInt(row.ai_monthly_allowance),
		durationDays: row.duration_days == null ? null : asInt(row.duration_days),
		kind: String(row.kind),
		perks: asStrings(row.perks)
	};
}
async function getPublicSite() {
	await ensureFoundation();
	const sql = await getSql();
	const site = await settings(sql);
	if (!site.bot_username) {
		await sql`
      insert into site_settings (key, value) values ('bot_username', ${EXPECTED_BOT_USERNAME})
      on conflict (key) do update set value = excluded.value, updated_at = now()
      where site_settings.value = ''
    `;
		site.bot_username = EXPECTED_BOT_USERNAME;
	}
	if (!site.public_app_url) {
		await sql`
      insert into site_settings (key, value) values ('public_app_url', ${EXPECTED_PUBLIC_URL})
      on conflict (key) do update set value = excluded.value, updated_at = now()
      where site_settings.value = ''
    `;
		site.public_app_url = EXPECTED_PUBLIC_URL;
	}
	const plans = await sql`select * from plans where active = true order by price_cents asc`;
	return {
		legalName: site.legal_entity_name ?? "",
		supportEmail: site.support_email ?? "",
		address: site.business_address ?? "",
		botUsername: site.bot_username ?? "",
		publicAppUrl: site.public_app_url ?? "",
		plans: plans.map(mapPlan),
		integrations: integrationFlags(),
		legalReviewRequired: true
	};
}
async function telegramWebhookVerified() {
	const site = await settings(await getSql());
	const url = (site.public_app_url ?? "").trim().replace(/\/$/, "");
	const expected = /^https:\/\//i.test(url) ? `${url}/api/v1/telegram/webhook` : "";
	return site.telegram_sync_state === "ok" && expected.length > 0 && site.telegram_webhook_url === expected;
}
async function expireStale(sql, userId) {
	if (userId) {
		await sql`
      update entitlements set status = 'expired'
      where user_id = ${userId} and status = 'active' and ends_at is not null and ends_at <= now()
    `;
		return;
	}
	await sql`
    update entitlements set status = 'expired'
    where status = 'active' and ends_at is not null and ends_at <= now()
  `;
}
async function tierFor(sql, userId) {
	await expireStale(sql, userId);
	const rows = await sql`
    select plan_id from entitlements
    where user_id = ${userId} and status = 'active' and plan_id in ('premium', 'vip')
      and (ends_at is null or ends_at > now())
  `;
	if (rows.some((row) => row.plan_id === "vip")) return "vip";
	if (rows.some((row) => row.plan_id === "premium")) return "premium";
	return "free";
}
function mapSelf(row, photos, reminders) {
	const dob = row.date_of_birth ? String(row.date_of_birth).slice(0, 10) : null;
	return {
		userId: String(row.user_id),
		displayName: String(row.display_name),
		dateOfBirth: dob,
		age: dob ? ageFromDob(dob) : null,
		gender: String(row.gender),
		bio: String(row.bio ?? ""),
		country: String(row.country ?? ""),
		city: String(row.city ?? ""),
		showCity: asFlag(row.show_city),
		intentions: asStrings(row.intentions),
		languages: asStrings(row.languages),
		interests: asStrings(row.interests),
		lookingFor: asStrings(row.looking_for),
		geoMode: memberOf(String(row.geo_mode), GEO_MODES.map((item) => item.id)) ? String(row.geo_mode) : "anywhere",
		ageMin: asInt(row.age_min) || 18,
		ageMax: asInt(row.age_max) || 99,
		requireSharedLanguage: asFlag(row.require_shared_language),
		discoveryPaused: asFlag(row.discovery_paused),
		profileHidden: asFlag(row.profile_hidden),
		browsePrivately: asFlag(row.browse_privately),
		status: String(row.status),
		moderationStatus: String(row.moderation_status),
		moderationNote: String(row.moderation_note ?? ""),
		isPractice: asFlag(row.is_practice),
		adultConfirmed: asFlag(row.adult_confirmed),
		policiesAccepted: Boolean(row.policies_accepted_at),
		photos,
		discoveryReminders: reminders
	};
}
async function photosFor(sql, userId) {
	return (await sql`
    select id, data_url from profile_photos where user_id = ${userId} order by position asc, created_at asc
  `).map((row) => ({
		id: row.id,
		dataUrl: row.data_url
	}));
}
async function loadSelf(sql, userId) {
	const rows = await sql`select * from user_profiles where user_id = ${userId}`;
	if (!rows[0] || asFlag(rows[0].is_practice)) return rows[0] ? mapSelf(rows[0], await photosFor(sql, userId), false) : null;
	const prefs = await sql`select discovery_reminders from user_preferences where user_id = ${userId}`;
	return mapSelf(rows[0], await photosFor(sql, userId), asFlag(prefs[0]?.discovery_reminders));
}
async function ensureReferral(sql, userId) {
	const existing = await sql`select code from referral_codes where user_id = ${userId}`;
	if (existing[0]) return existing[0].code;
	for (let attempt = 0; attempt < 5; attempt += 1) {
		const code = Array.from(randomBytes(8), (byte) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[byte % 32]).join("");
		try {
			await sql`insert into referral_codes (user_id, code) values (${userId}, ${code})`;
			return code;
		} catch {
			const again = await sql`select code from referral_codes where user_id = ${userId}`;
			if (again[0]) return again[0].code;
		}
	}
	throw new Error("Could not create a referral code.");
}
async function getSnapshot(userId) {
	await ensureFoundation();
	const sql = await getSql();
	const profile = await loadSelf(sql, userId);
	const tier = await tierFor(sql, userId);
	const planRows = await sql`select * from plans where id = ${tier}`;
	const plan = planRows[0] ? mapPlan(planRows[0]) : null;
	const used = await sql`
    select count(*)::int as n from likes
    where from_user_id = ${userId} and action = 'like' and created_at >= date_trunc('day', now())
  `;
	const bonus = asInt((await sql`select bonus_likes from like_wallets where user_id = ${userId}`)[0]?.bonus_likes);
	const limit = plan?.dailyLikes ?? 8;
	const likesRemaining = Math.max(0, limit - asInt(used[0]?.n));
	const aiUsed = await sql`
    select count(*)::int as n from ai_requests
    where user_id = ${userId} and status = 'ok' and feature <> 'moderation_assist' and created_at >= date_trunc('month', now())
  `;
	const allowance = plan?.aiMonthlyAllowance ?? 0;
	const notes = await sql`
    select count(*)::int as n from notifications where user_id = ${userId} and read_at is null
  `;
	const unreadMessages = await sql`
    select count(*)::int as n
    from messages msg
    join conversations c on c.id = msg.conversation_id
    join matches m on m.id = c.match_id and m.unmatched_at is null
    join conversation_members cm on cm.conversation_id = c.id and cm.user_id = ${userId}
    where msg.sender_id <> ${userId} and msg.read_at is null and msg.deleted_at is null
  `;
	const role = await sql`select role from admin_roles where user_id = ${userId}`;
	const owners = await sql`select count(*)::int as n from admin_roles where role = 'owner'`;
	const account = await sql`select "emailVerified" as verified from "user" where id = ${userId}`;
	const telegram = await sql`
    select label from user_identities where user_id = ${userId} and provider = 'telegram' limit 1
  `;
	const boost = await sql`
    select ends_at::text as ends_at from entitlements
    where user_id = ${userId} and plan_id = 'boost_24h' and status = 'active' and ends_at > now()
    order by ends_at desc limit 1
  `;
	const code = profile && !profile.isPractice ? await ensureReferral(sql, userId) : null;
	return {
		profile: profile && !profile.isPractice ? profile : profile?.isPractice ? null : profile,
		tier,
		planName: plan?.name ?? "Free",
		likesRemaining,
		likesLimit: limit,
		bonusLikes: bonus,
		aiRemaining: integrationFlags().ai ? Math.max(0, allowance - asInt(aiUsed[0]?.n)) : null,
		unreadNotifications: asInt(notes[0]?.n),
		unreadMessages: asInt(unreadMessages[0]?.n),
		adminRole: role[0]?.role ?? null,
		referralCode: code,
		telegram: {
			linked: Boolean(telegram[0]),
			label: telegram[0]?.label ?? null
		},
		integrations: integrationFlags(),
		boostUntil: boost[0]?.ends_at ?? null,
		canClaimOwner: !role[0] && asInt(owners[0]?.n) === 0,
		emailVerified: Boolean(account[0]?.verified),
		emailVerificationRequired: process.env.REQUIRE_VERIFIED_EMAIL?.trim() === "true"
	};
}
function assertList(values, allowed, label) {
	const unique = [...new Set(values.map((value) => value.trim()))];
	if (unique.some((value) => !allowed.includes(value))) throw new Error(`Choose ${label} from the list.`);
	return unique;
}
async function saveProfile(userId, input) {
	await ensureFoundation();
	const sql = await getSql();
	const current = await loadSelf(sql, userId);
	if (current?.status === "deleted") throw new Error("This account has been deleted.");
	const tier = await tierFor(sql, userId);
	const displayName = input.displayName?.trim().replace(/\s+/g, " ");
	if (displayName !== void 0) {
		const error = validateDisplayName(displayName);
		if (error) throw new Error(error);
	}
	if (input.dateOfBirth !== void 0) {
		const error = validateDob(input.dateOfBirth);
		if (error) throw new Error(error);
	}
	if (input.gender !== void 0 && !memberOf(input.gender, GENDERS.map((item) => item.id))) throw new Error("Choose a gender from the list.");
	const lookingFor = input.lookingFor ? assertList(input.lookingFor, GENDERS.map((item) => item.id), "who you want to meet") : void 0;
	const interests = input.interests ? assertList(input.interests, INTERESTS, "interests") : void 0;
	const languages = input.languages ? assertList(input.languages, LANGUAGES, "languages") : void 0;
	const intentions = input.intentions ? assertList(input.intentions, INTENTIONS.map((item) => item.id), "intentions") : void 0;
	if (input.country !== void 0 && !memberOf(input.country, COUNTRIES)) throw new Error("Choose a country from the list.");
	if (input.city !== void 0 && (input.city.trim().length < 2 || input.city.trim().length > 40)) throw new Error("Enter a city or general area.");
	if (input.bio !== void 0 && input.bio.trim().length > 500) throw new Error("Keep the introduction under 500 characters.");
	if (input.geoMode !== void 0 && !memberOf(input.geoMode, GEO_MODES.map((item) => item.id))) throw new Error("Choose a distance preference.");
	const ageMin = input.ageMin ?? current?.ageMin ?? 18;
	const ageMax = input.ageMax ?? current?.ageMax ?? 99;
	if (ageMin < 18 || ageMax > 99 || ageMin > ageMax) throw new Error("Age preferences must stay between 18 and 99.");
	if (input.requireSharedLanguage && tier === "free") throw new Error("Shared-language filtering is part of Premium.");
	if (input.browsePrivately && tier === "free") throw new Error("Private browsing is part of Premium.");
	if (input.adultConfirmed === false) throw new Error("This service is only for adults.");
	if (!current) {
		if (!displayName || !input.dateOfBirth || !input.gender || input.adultConfirmed !== true) throw new Error("Confirm you are 18 or older, then add your name, date of birth, and gender.");
		await sql`
      insert into user_profiles (
        user_id, display_name, date_of_birth, gender, adult_confirmed, looking_for, status, moderation_status, profile_hidden
      ) values (
        ${userId}, ${displayName}, ${input.dateOfBirth}, ${input.gender}, true,
        ${JSON.stringify(lookingFor ?? [])}::jsonb, 'draft', 'pending', true
      )
    `;
		await sql`
      insert into user_preferences (user_id, discovery_reminders) values (${userId}, false)
      on conflict (user_id) do nothing
    `;
		await ensureReferral(sql, userId);
	}
	const sets = [];
	const values = [];
	const push = (column, value, cast) => {
		values.push(value);
		sets.push(`${column} = $${values.length}${cast ? `::${cast}` : ""}`);
	};
	if (displayName !== void 0) push("display_name", displayName);
	if (input.dateOfBirth !== void 0) push("date_of_birth", input.dateOfBirth);
	if (input.gender !== void 0) push("gender", input.gender);
	if (lookingFor) push("looking_for", JSON.stringify(lookingFor), "jsonb");
	if (interests) push("interests", JSON.stringify(interests), "jsonb");
	if (languages) push("languages", JSON.stringify(languages), "jsonb");
	if (intentions) push("intentions", JSON.stringify(intentions), "jsonb");
	if (input.country !== void 0) push("country", input.country);
	if (input.city !== void 0) push("city", input.city.trim());
	if (input.bio !== void 0) push("bio", input.bio.trim());
	if (input.geoMode !== void 0) push("geo_mode", input.geoMode);
	if (input.ageMin !== void 0) push("age_min", input.ageMin);
	if (input.ageMax !== void 0) push("age_max", input.ageMax);
	if (input.requireSharedLanguage !== void 0) push("require_shared_language", input.requireSharedLanguage);
	if (input.showCity !== void 0) push("show_city", input.showCity);
	if (input.discoveryPaused !== void 0) push("discovery_paused", input.discoveryPaused);
	if (input.profileHidden !== void 0) push("profile_hidden", input.profileHidden);
	if (input.browsePrivately !== void 0) push("browse_privately", input.browsePrivately);
	if (input.acceptPolicies) push("policies_accepted_at", (/* @__PURE__ */ new Date()).toISOString());
	if (sets.length) {
		values.push(userId);
		await sql.query(`update user_profiles set ${sets.join(", ")}, updated_at = now() where user_id = $${values.length} and is_practice = false`, values);
	}
	if (input.discoveryReminders !== void 0) await sql`
      insert into user_preferences (user_id, discovery_reminders) values (${userId}, ${input.discoveryReminders})
      on conflict (user_id) do update set discovery_reminders = excluded.discovery_reminders, updated_at = now()
    `;
	const next = await loadSelf(sql, userId);
	if (!next) throw new Error("Profile could not be saved.");
	if (interests || languages) await syncTags(sql, userId, next.languages, next.interests);
	return next;
}
async function syncTags(sql, userId, languages, interests) {
	await sql`delete from user_languages where user_id = ${userId}`;
	await sql`delete from user_interests where user_id = ${userId}`;
	for (const code of languages) {
		await sql`insert into languages (code, label) values (${code}, ${code}) on conflict (code) do nothing`;
		await sql`insert into user_languages (user_id, code) values (${userId}, ${code}) on conflict do nothing`;
	}
	for (const interest of interests) await sql`insert into user_interests (user_id, interest) values (${userId}, ${interest}) on conflict do nothing`;
}
async function publishProfile(userId, referralCode) {
	const profile = await saveProfile(userId, {});
	if (!profile.adultConfirmed || !profile.dateOfBirth || profile.age === null || profile.age < 18) throw new Error("Confirm you are an adult with a valid date of birth.");
	if (!profile.displayName || !profile.gender || profile.lookingFor.length === 0) throw new Error("Finish who you are and who you want to meet.");
	if (!profile.country || !profile.city) throw new Error("Add a country and a general area.");
	if (profile.photos.length === 0) throw new Error("Add at least one photo.");
	if (profile.bio.trim().length < 40) throw new Error("Write an introduction of at least 40 characters.");
	if (profile.interests.length < 3) throw new Error("Choose at least three interests.");
	if (profile.languages.length < 1) throw new Error("Choose at least one language.");
	if (profile.intentions.length < 1) throw new Error("Choose what you are here for.");
	if (!profile.policiesAccepted) throw new Error("Accept the policies to publish.");
	const sql = await getSql();
	const account = await sql`select "emailVerified" as verified from "user" where id = ${userId}`;
	const emailGate = publicationEmailGate({
		requireVerified: process.env.REQUIRE_VERIFIED_EMAIL?.trim() === "true",
		emailProvider: Boolean(process.env.RESEND_API_KEY?.trim() || process.env.SMTP_HOST?.trim() || process.env.EMAIL_PROVIDER?.trim()),
		emailVerified: Boolean(account[0]?.verified)
	});
	if (!emailGate.ok) throw new Error(emailGate.error);
	const reasons = reviewReasons(`${profile.displayName}\n${profile.bio}`);
	await sql`
    update user_profiles set
      status = 'active',
      moderation_status = ${reasons.length ? "review" : "approved"},
      moderation_note = ${reasons.join(", ")},
      profile_hidden = ${reasons.length > 0},
      updated_at = now()
    where user_id = ${userId} and is_practice = false
  `;
	if (referralCode) await attributeReferral(userId, referralCode);
	const next = await loadSelf(sql, userId);
	if (!next) throw new Error("Profile could not be published.");
	return next;
}
async function attributeReferral(userId, code) {
	const normalized = code.trim().toUpperCase();
	if (!/^[A-Z0-9]{8}$/.test(normalized)) return;
	const sql = await getSql();
	const owner = await sql`select user_id from referral_codes where code = ${normalized}`;
	if (!owner[0]) return;
	const profile = await sql`
    select moderation_status, is_practice from user_profiles where user_id = ${userId}
  `;
	const decision = referralCredit({
		ownerId: owner[0].user_id,
		referredId: userId,
		approved: profile[0]?.moderation_status === "approved" && !profile[0]?.is_practice,
		alreadyCredited: false
	});
	if (decision === "ignore") return;
	if (!(await sql`
    insert into referral_events (id, code, referred_user_id, event)
    values (${nid("ref")}, ${normalized}, ${userId}, 'profile_published')
    on conflict do nothing
    returning id
  `)[0] || decision !== "reward") return;
	const likes = asInt((await sql`select value from feature_flags where key = 'referral_reward_likes'`)[0]?.value);
	if (likes > 0) {
		await sql`
      insert into like_wallets (user_id, bonus_likes) values (${owner[0].user_id}, ${likes})
      on conflict (user_id) do update set bonus_likes = like_wallets.bonus_likes + ${likes}
    `;
		await sql`
      insert into notifications (id, user_id, kind, title, body, href)
      values (${nid("ntf")}, ${owner[0].user_id}, 'referral', 'Referral completed', 'Someone you invited published a profile.', '/app/referral')
    `;
	}
}
async function trackReferralClick(code) {
	const normalized = code.trim().toUpperCase();
	if (!/^[A-Z0-9]{8}$/.test(normalized)) return;
	await ensureFoundation();
	const sql = await getSql();
	if (!(await sql`select 1 as ok from referral_codes where code = ${normalized}`)[0]) return;
	if (asInt((await sql`
    select count(*)::int as n from referral_events
    where code = ${normalized} and event = 'click' and created_at > now() - interval '1 hour'
  `)[0]?.n) > 100) return;
	await sql`
    insert into referral_events (id, code, event) values (${nid("ref")}, ${normalized}, 'click')
  `;
}
var PHOTO_LIMIT = 4;
function assertUserPhoto(dataUrl) {
	const match = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
	if (!match) throw new Error("Use a JPEG, PNG, or WebP photo.");
	if (dataUrl.length > 18e4) throw new Error("That photo is still too large. Try another.");
	const bytes = Buffer.from(match[2], "base64");
	const jpeg = bytes[0] === 255 && bytes[1] === 216;
	const png = bytes[0] === 137 && bytes[1] === 80;
	const webp = bytes.length > 12 && bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP";
	if (!jpeg && !png && !webp) throw new Error("That file is not a valid image.");
}
async function addPhoto(userId, dataUrl) {
	assertUserPhoto(dataUrl);
	await ensureFoundation();
	const sql = await getSql();
	const profile = await loadSelf(sql, userId);
	if (!profile || profile.isPractice) throw new Error("Create your profile before adding photos.");
	if (profile.photos.length >= PHOTO_LIMIT) throw new Error("Four photos is the maximum.");
	await sql`
    insert into profile_photos (id, user_id, data_url, position)
    values (${nid("photo")}, ${userId}, ${dataUrl}, ${profile.photos.length})
  `;
	const next = await loadSelf(sql, userId);
	if (!next) throw new Error("Photo could not be saved.");
	return next;
}
async function removePhoto(userId, photoId) {
	const sql = await getSql();
	await sql`delete from profile_photos where id = ${photoId} and user_id = ${userId}`;
	const next = await loadSelf(sql, userId);
	if (!next) throw new Error("Profile is missing.");
	return next;
}
async function reorderPhotos(userId, ids) {
	const sql = await getSql();
	const photos = await photosFor(sql, userId);
	if (ids.length !== photos.length || ids.some((id) => !photos.find((photo) => photo.id === id))) throw new Error("Refresh and try reordering again.");
	for (let index = 0; index < ids.length; index += 1) await sql`update profile_photos set position = ${index} where id = ${ids[index]} and user_id = ${userId}`;
	const next = await loadSelf(sql, userId);
	if (!next) throw new Error("Profile is missing.");
	return next;
}
async function blocked(sql, a, b) {
	const rows = await sql`
    select 1 as ok from blocks
    where (blocker_id = ${a} and blocked_id = ${b}) or (blocker_id = ${b} and blocked_id = ${a})
    limit 1
  `;
	return Boolean(rows[0]);
}
async function toCard(sql, row, viewer) {
	const dob = String(row.date_of_birth).slice(0, 10);
	const interests = asStrings(row.interests);
	const languages = asStrings(row.languages);
	const photo = await sql`
    select data_url from profile_photos where user_id = ${String(row.user_id)} order by position asc limit 3
  `;
	return {
		userId: String(row.user_id),
		displayName: String(row.display_name),
		age: ageFromDob(dob) ?? 0,
		gender: String(row.gender),
		bio: String(row.bio ?? ""),
		country: String(row.country ?? ""),
		city: asFlag(row.show_city) ? String(row.city ?? "") : null,
		intentions: asStrings(row.intentions),
		languages,
		interests,
		sharedInterests: viewer ? shared(viewer.interests, interests) : [],
		sharedLanguages: viewer ? shared(viewer.languages, languages) : [],
		photos: photo.map((item) => item.data_url),
		isPractice: asFlag(row.is_practice),
		boosted: asFlag(row.boosted)
	};
}
async function discover(userId) {
	await ensureFoundation();
	const sql = await getSql();
	if ((await sql`select value from feature_flags where key = 'discovery_enabled'`)[0]?.value === false) throw new Error("Discovery is paused by the operator.");
	const viewer = await loadSelf(sql, userId);
	if (!viewer || viewer.status !== "active" || viewer.moderationStatus === "rejected") throw new Error("Publish your profile before discovering people.");
	if (viewer.moderationStatus === "review") throw new Error("Your profile is in review, so discovery is paused.");
	const tier = await tierFor(sql, userId);
	const rows = await sql`
    select p.*, exists (
      select 1 from entitlements e
      where e.user_id = p.user_id and e.plan_id = 'boost_24h' and e.status = 'active' and (e.ends_at is null or e.ends_at > now())
    ) as boosted
    from user_profiles p
    where p.user_id <> ${userId}
      and p.status = 'active'
      and p.deleted_at is null
      and p.profile_hidden = false
      and p.discovery_paused = false
      and p.moderation_status = 'approved'
      and p.adult_confirmed = true
      and p.browse_privately = false
      and p.date_of_birth is not null
      and not exists (
        select 1 from blocks b
        where (b.blocker_id = ${userId} and b.blocked_id = p.user_id)
           or (b.blocker_id = p.user_id and b.blocked_id = ${userId})
      )
      and not exists (
        select 1 from likes l where l.from_user_id = ${userId} and l.to_user_id = p.user_id
      )
    limit 200
  `;
	const seeker = {
		interests: viewer.interests,
		languages: viewer.languages,
		intentions: viewer.intentions,
		country: viewer.country,
		city: viewer.city,
		gender: viewer.gender,
		lookingFor: viewer.lookingFor,
		geoMode: viewer.geoMode,
		ageMin: viewer.ageMin,
		ageMax: viewer.ageMax,
		requireSharedLanguage: tier !== "free" && viewer.requireSharedLanguage
	};
	const ranked = rankCandidates(seeker, rows.map((row) => ({
		userId: String(row.user_id),
		interests: asStrings(row.interests),
		languages: asStrings(row.languages),
		intentions: asStrings(row.intentions),
		country: String(row.country ?? ""),
		city: String(row.city ?? ""),
		gender: String(row.gender),
		lookingFor: asStrings(row.looking_for),
		age: ageFromDob(String(row.date_of_birth).slice(0, 10)) ?? 0,
		isPractice: asFlag(row.is_practice),
		boosted: asFlag(row.boosted)
	}))).slice(0, 12);
	const byId = new Map(rows.map((row) => [String(row.user_id), row]));
	const cards = [];
	for (const item of ranked) {
		const row = byId.get(item.userId);
		if (row) cards.push(await toCard(sql, row, viewer));
	}
	return cards;
}
async function getPerson(viewerId, targetId) {
	await ensureFoundation();
	const sql = await getSql();
	if (await blocked(sql, viewerId, targetId)) throw new Error("This profile is not available.");
	const row = (await sql`
    select p.*, false as boosted from user_profiles p
    where p.user_id = ${targetId} and p.deleted_at is null and p.status <> 'deleted'
  `)[0];
	if (!row) throw new Error("That profile is not available.");
	const viewer = await loadSelf(sql, viewerId);
	const matched = await sql`
    select 1 as ok from matches
    where unmatched_at is null
      and user_low = least(${viewerId}, ${targetId})
      and user_high = greatest(${viewerId}, ${targetId})
    limit 1
  `;
	if (!(targetId === viewerId || asFlag(row.is_practice) || String(row.status) === "active" && String(row.moderation_status) === "approved" && !asFlag(row.profile_hidden) && !asFlag(row.discovery_paused) || Boolean(matched[0]))) throw new Error("That profile is not available.");
	return toCard(sql, row, viewer);
}
async function assertTarget(sql, targetId) {
	const rows = await sql`
    select * from user_profiles
    where user_id = ${targetId} and status = 'active' and deleted_at is null
      and moderation_status = 'approved' and profile_hidden = false
  `;
	if (!rows[0]) throw new Error("That person is not available.");
	return rows[0];
}
async function spendLike(sql, userId) {
	const plans = await sql`select * from plans where id = ${await tierFor(sql, userId)}`;
	const limit = plans[0] ? mapPlan(plans[0]).dailyLikes : 8;
	if (asInt((await sql`
    select count(*)::int as n from likes
    where from_user_id = ${userId} and action = 'like' and created_at >= date_trunc('day', now())
  `)[0]?.n) < limit) return;
	if (asInt((await sql`select bonus_likes from like_wallets where user_id = ${userId}`)[0]?.bonus_likes) <= 0) throw new Error("You have used today's likes. Premium raises the daily allowance.");
	await sql`update like_wallets set bonus_likes = bonus_likes - 1 where user_id = ${userId} and bonus_likes > 0`;
}
async function recordLike(userId, targetId) {
	await ensureFoundation();
	if (userId === targetId) throw new Error("You cannot like your own profile.");
	const sql = await getSql();
	if (await blocked(sql, userId, targetId)) throw new Error("This profile is not available.");
	const target = await assertTarget(sql, targetId);
	if ((await sql`
    select id from matches
    where unmatched_at is null and user_low = least(${userId}, ${targetId}) and user_high = greatest(${userId}, ${targetId})
  `)[0]) return {
		matched: true,
		conversationId: null
	};
	if ((await sql`
    select action from likes where from_user_id = ${userId} and to_user_id = ${targetId}
  `)[0]?.action !== "like") await spendLike(sql, userId);
	await sql`
    insert into likes (id, from_user_id, to_user_id, action)
    values (${nid("like")}, ${userId}, ${targetId}, 'like')
    on conflict (from_user_id, to_user_id) do update set action = 'like'
  `;
	if (asFlag(target.is_practice)) return {
		matched: false,
		conversationId: null
	};
	const matchId = nid("match");
	const conversationId = nid("conv");
	const pair = pairKey(userId, targetId);
	if (!pair) return {
		matched: false,
		conversationId: null
	};
	try {
		const created = await sql`
      insert into matches (id, user_low, user_high)
      select ${matchId}, ${pair[0]}, ${pair[1]}
      where exists (
        select 1 from likes where from_user_id = ${targetId} and to_user_id = ${userId} and action = 'like'
      )
      and not exists (
        select 1 from blocks b
        where (b.blocker_id = ${userId} and b.blocked_id = ${targetId})
           or (b.blocker_id = ${targetId} and b.blocked_id = ${userId})
      )
      and not exists (
        select 1 from matches m where m.user_low = ${pair[0]} and m.user_high = ${pair[1]} and m.unmatched_at is null
      )
      returning id
    `;
		if (!created[0]) return {
			matched: false,
			conversationId: null
		};
		await sql`insert into conversations (id, match_id) values (${conversationId}, ${created[0].id})`;
		await sql`
      insert into conversation_members (conversation_id, user_id) values
      (${conversationId}, ${userId}), (${conversationId}, ${targetId})
      on conflict do nothing
    `;
		await sql`
      insert into notifications (id, user_id, kind, title, body, href) values
      (${nid("ntf")}, ${userId}, 'match', 'New match', 'You both liked each other.', ${`/app/messages/${conversationId}`}),
      (${nid("ntf")}, ${targetId}, 'match', 'New match', 'You both liked each other.', ${`/app/messages/${conversationId}`})
    `;
		return {
			matched: true,
			conversationId
		};
	} catch (error) {
		log("match_insert_failed", { message: error instanceof Error ? error.message : "match" });
		const again = await sql`
      select c.id from conversations c
      join matches m on m.id = c.match_id
      where m.unmatched_at is null and m.user_low = ${pair[0]} and m.user_high = ${pair[1]}
    `;
		if (again[0]) return {
			matched: true,
			conversationId: again[0].id
		};
		throw new Error("Like was saved, but the match could not be opened. Try again.");
	}
}
async function recordPass(userId, targetId) {
	await ensureFoundation();
	if (userId === targetId) throw new Error("You cannot pass on your own profile.");
	const sql = await getSql();
	if ((await sql`
    select 1 as ok from matches
    where unmatched_at is null and user_low = least(${userId}, ${targetId}) and user_high = greatest(${userId}, ${targetId})
  `)[0]) throw new Error("You already matched. Unmatch from the match if you want to stop.");
	await assertTarget(sql, targetId);
	await sql`
    insert into likes (id, from_user_id, to_user_id, action)
    values (${nid("like")}, ${userId}, ${targetId}, 'pass')
    on conflict (from_user_id, to_user_id) do update set action = 'pass'
  `;
}
async function undoLast(userId) {
	await ensureFoundation();
	const sql = await getSql();
	if (await tierFor(sql, userId) === "free") throw new Error("Undo is part of Premium.");
	const last = await sql`
    select id, to_user_id, created_at::text from likes
    where from_user_id = ${userId}
    order by created_at desc limit 1
  `;
	if (!last[0]) throw new Error("There is nothing to undo.");
	const ageMs = Date.now() - new Date(last[0].created_at).getTime();
	if (Number.isFinite(ageMs) && ageMs > 18e5) throw new Error("Undo is only available for 30 minutes.");
	const pair = pairKey(userId, last[0].to_user_id);
	if (pair) {
		if ((await sql`
      select 1 as ok from matches where unmatched_at is null and user_low = ${pair[0]} and user_high = ${pair[1]}
    `)[0]) throw new Error("That like already became a match.");
	}
	await sql`delete from likes where id = ${last[0].id} and from_user_id = ${userId}`;
}
async function listLikes(userId) {
	await ensureFoundation();
	const sql = await getSql();
	const viewer = await loadSelf(sql, userId);
	const outgoingIds = await sql`
    select to_user_id from likes where from_user_id = ${userId} and action = 'like' order by created_at desc limit 50
  `;
	const incomingIds = await sql`
    select from_user_id from likes where to_user_id = ${userId} and action = 'like' order by created_at desc limit 50
  `;
	const load = async (id) => {
		if (await blocked(sql, userId, id)) return null;
		const rows = await sql`select *, false as boosted from user_profiles where user_id = ${id} and deleted_at is null`;
		if (!rows[0]) return null;
		return toCard(sql, rows[0], viewer);
	};
	const outgoing = [];
	for (const row of outgoingIds) {
		const card = await load(row.to_user_id);
		if (card) outgoing.push(card);
	}
	const incoming = [];
	for (const row of incomingIds) {
		const card = await load(row.from_user_id);
		if (card) incoming.push(card);
	}
	return {
		outgoing,
		incoming
	};
}
async function listMatches(userId) {
	await ensureFoundation();
	const sql = await getSql();
	const rows = await sql`
    select case when m.user_low = ${userId} then m.user_high else m.user_low end as other_id,
      c.id as conversation_id, m.created_at::text as created_at
    from matches m
    join conversations c on c.match_id = m.id
    where m.unmatched_at is null and (m.user_low = ${userId} or m.user_high = ${userId})
    order by m.created_at desc
  `;
	const viewer = await loadSelf(sql, userId);
	const matches = [];
	for (const row of rows) {
		if (await blocked(sql, userId, row.other_id)) continue;
		const profile = await sql`select *, false as boosted from user_profiles where user_id = ${row.other_id}`;
		if (!profile[0]) continue;
		matches.push({
			conversationId: row.conversation_id,
			createdAt: row.created_at,
			person: await toCard(sql, profile[0], viewer)
		});
	}
	return matches;
}
async function conversationFor(sql, userId, conversationId) {
	const row = (await sql`
    select case when m.user_low = ${userId} then m.user_high else m.user_low end as other_id,
      m.unmatched_at::text as unmatched_at
    from conversations c
    join matches m on m.id = c.match_id
    join conversation_members cm on cm.conversation_id = c.id and cm.user_id = ${userId}
    where c.id = ${conversationId}
  `)[0];
	if (!row || row.unmatched_at) return null;
	if (await blocked(sql, userId, row.other_id)) return null;
	return row;
}
async function listConversations(userId) {
	await ensureFoundation();
	const sql = await getSql();
	const rows = await sql`
    select c.id,
      case when m.user_low = ${userId} then m.user_high else m.user_low end as other_id,
      (
        select body from messages msg
        where msg.conversation_id = c.id and msg.deleted_at is null
        order by msg.created_at desc limit 1
      ) as last_body,
      (
        select count(*)::int from messages msg
        where msg.conversation_id = c.id and msg.sender_id <> ${userId} and msg.read_at is null and msg.deleted_at is null
      ) as unread
    from conversations c
    join matches m on m.id = c.match_id and m.unmatched_at is null
    join conversation_members cm on cm.conversation_id = c.id and cm.user_id = ${userId}
    order by c.created_at desc
  `;
	const items = [];
	for (const row of rows) {
		if (await blocked(sql, userId, row.other_id)) continue;
		const name = await sql`select display_name from user_profiles where user_id = ${row.other_id}`;
		items.push({
			id: row.id,
			otherId: row.other_id,
			name: name[0]?.display_name ?? "Member",
			lastBody: row.last_body,
			unread: asInt(row.unread)
		});
	}
	return items;
}
async function listMessages(userId, conversationId) {
	await ensureFoundation();
	const sql = await getSql();
	if (!await conversationFor(sql, userId, conversationId)) throw new Error("That conversation is not available.");
	await sql`
    update messages set read_at = now()
    where conversation_id = ${conversationId} and sender_id <> ${userId} and read_at is null
  `;
	return (await sql`
    select id, sender_id, body, created_at::text, read_at::text, deleted_at::text
    from messages where conversation_id = ${conversationId}
    order by created_at asc limit 100
  `).map((row) => ({
		id: row.id,
		mine: row.sender_id === userId,
		body: row.deleted_at ? "" : row.body,
		deleted: Boolean(row.deleted_at),
		createdAt: row.created_at,
		readAt: row.read_at
	}));
}
async function sendMessage(userId, conversationId, body) {
	const text = body.trim();
	if (text.length < 1 || text.length > 2e3) throw new Error("Write a message under 2000 characters.");
	if (reviewReasons(text).includes("possible minor reference")) throw new Error("That message cannot be sent.");
	await ensureFoundation();
	const sql = await getSql();
	const access = await conversationFor(sql, userId, conversationId);
	if (!access) throw new Error("That conversation is not available.");
	if (messageRateDecision(asInt((await sql`
    select count(*)::int as n from messages where sender_id = ${userId} and created_at > now() - interval '1 minute'
  `)[0]?.n)) === "limit") throw new Error("Slow down a little, then send again.");
	await sql`
    insert into messages (id, conversation_id, sender_id, body) values (${nid("msg")}, ${conversationId}, ${userId}, ${text})
  `;
	await sql`
    insert into notifications (id, user_id, kind, title, body, href)
    values (${nid("ntf")}, ${access.other_id}, 'message', 'New message', 'You have a new message.', ${`/app/messages/${conversationId}`})
  `;
}
async function deleteOwnMessage(userId, messageId) {
	await (await getSql())`
    update messages set body = '', deleted_at = now()
    where id = ${messageId} and sender_id = ${userId} and deleted_at is null
  `;
}
async function unmatch(userId, conversationId) {
	await ensureFoundation();
	const sql = await getSql();
	const rows = await sql`
    select m.id as match_id, case when m.user_low = ${userId} then m.user_high else m.user_low end as other_id
    from conversations c
    join matches m on m.id = c.match_id and m.unmatched_at is null
    join conversation_members cm on cm.conversation_id = c.id and cm.user_id = ${userId}
    where c.id = ${conversationId}
  `;
	if (!rows[0]) throw new Error("That match is already closed.");
	await sql`update matches set unmatched_at = now(), unmatched_by = ${userId} where id = ${rows[0].match_id}`;
	await sql`
    delete from likes
    where (from_user_id = ${userId} and to_user_id = ${rows[0].other_id})
       or (from_user_id = ${rows[0].other_id} and to_user_id = ${userId})
  `;
}
async function blockUser(userId, targetId) {
	if (userId === targetId) throw new Error("You cannot block yourself.");
	await ensureFoundation();
	const sql = await getSql();
	await sql`
    insert into blocks (blocker_id, blocked_id) values (${userId}, ${targetId})
    on conflict do nothing
  `;
	await sql`
    delete from likes
    where (from_user_id = ${userId} and to_user_id = ${targetId})
       or (from_user_id = ${targetId} and to_user_id = ${userId})
  `;
	await sql`
    update matches set unmatched_at = now(), unmatched_by = ${userId}
    where unmatched_at is null and user_low = least(${userId}, ${targetId}) and user_high = greatest(${userId}, ${targetId})
  `;
}
async function reportUser(userId, targetId, reason, details) {
	if (userId === targetId) throw new Error("You cannot report yourself.");
	if (![
		"harassment",
		"impersonation",
		"scam",
		"spam",
		"underage",
		"nonconsensual",
		"other"
	].includes(reason)) throw new Error("Choose a report reason.");
	const note = details.trim().slice(0, 1e3);
	await ensureFoundation();
	const sql = await getSql();
	if (reportRateDecision(asInt((await sql`
    select count(*)::int as n from reports where reporter_id = ${userId} and created_at > now() - interval '1 hour'
  `)[0]?.n)) === "limit") throw new Error("You have sent several reports. Wait before sending another.");
	const reportId = nid("rpt");
	await sql`
    insert into reports (id, reporter_id, target_user_id, reason, details)
    values (${reportId}, ${userId}, ${targetId}, ${reason}, ${note})
  `;
	await sql`
    insert into moderation_cases (id, report_id, target_user_id, status, priority, notes)
    values (${nid("case")}, ${reportId}, ${targetId}, 'open', ${reason === "underage" ? "high" : "normal"}, ${reason})
  `;
	if (reason === "underage") await sql`
      update user_profiles set moderation_status = 'review', discovery_paused = true, profile_hidden = true, moderation_note = 'age report'
      where user_id = ${targetId} and is_practice = false
    `;
}
async function listNotifications(userId) {
	await ensureFoundation();
	return (await getSql())`
    select id, title, body, href, created_at::text, read_at::text
    from notifications where user_id = ${userId}
    order by created_at desc limit 50
  `;
}
async function markNotifications(userId) {
	await (await getSql())`update notifications set read_at = now() where user_id = ${userId} and read_at is null`;
}
async function createTicket(userId, subject, body) {
	const title = subject.trim();
	const text = body.trim();
	if (title.length < 3 || title.length > 80) throw new Error("Add a short subject.");
	if (text.length < 10 || text.length > 2e3) throw new Error("Describe the issue in 10 to 2000 characters.");
	await ensureFoundation();
	await (await getSql())`
    insert into support_tickets (id, user_id, subject, body) values (${nid("tkt")}, ${userId}, ${title}, ${text})
  `;
}
async function submitAppeal(userId, note) {
	const text = note.trim();
	if (text.length < 10) throw new Error("Explain the appeal in a few sentences.");
	const sql = await getSql();
	if (!await loadSelf(sql, userId)) throw new Error("Create a profile first.");
	await sql`
    insert into moderation_cases (id, target_user_id, status, priority, notes)
    values (${nid("case")}, ${userId}, 'appeal', 'normal', ${text.slice(0, 2e3)})
  `;
}
async function deleteAccount(userId, confirm) {
	if (confirm !== "DELETE") throw new Error("Type DELETE to confirm.");
	await ensureFoundation();
	const sql = await getSql();
	await sql`delete from profile_photos where user_id = ${userId}`;
	await sql`delete from user_languages where user_id = ${userId}`;
	await sql`delete from user_interests where user_id = ${userId}`;
	await sql`delete from user_identities where user_id = ${userId}`;
	await sql`delete from notifications where user_id = ${userId}`;
	await sql`update messages set body = '', deleted_at = now() where sender_id = ${userId} and deleted_at is null`;
	await sql`
    update user_profiles set
      display_name = 'Deleted member', bio = '', city = '', country = '',
      interests = '[]'::jsonb, languages = '[]'::jsonb, intentions = '[]'::jsonb, looking_for = '[]'::jsonb,
      date_of_birth = null, status = 'deleted', profile_hidden = true, discovery_paused = true,
      deleted_at = now(), updated_at = now()
    where user_id = ${userId}
  `;
	await sql`
    update "user" set name = 'Deleted member', email = ${`deleted_${userId}@invalid.local`}, image = null
    where id = ${userId}
  `;
	await sql`delete from "session" where "userId" = ${userId}`;
	await sql`
    insert into account_deletions (user_id, completed_at) values (${userId}, now())
    on conflict (user_id) do update set completed_at = now()
  `;
	await audit(userId, "account_deleted", userId, {});
}
async function createLinkCode(userId) {
	await ensureFoundation();
	const sql = await getSql();
	const token = Array.from(randomBytes(6), (byte) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[byte % 32]).join("");
	await sql`
    insert into link_tokens (token, user_id, purpose, expires_at)
    values (${token}, ${userId}, 'telegram', now() + interval '15 minutes')
  `;
	return token;
}
async function linkTelegram(userId, telegramUserId, label, initHash) {
	await ensureFoundation();
	const sql = await getSql();
	if (initHash) {
		if ((await sql`select 1 as ok from used_init_hashes where hash = ${initHash}`)[0]) throw new Error("That Telegram sign-in was already used.");
	}
	const taken = await sql`
    select user_id from user_identities where provider = 'telegram' and provider_user_id = ${telegramUserId}
  `;
	if (taken[0] && taken[0].user_id !== userId) throw new Error("That Telegram account is already linked to someone else.");
	if (!taken[0]) await sql`
      insert into user_identities (id, user_id, provider, provider_user_id, label)
      values (${nid("idn")}, ${userId}, 'telegram', ${telegramUserId}, ${label})
    `;
	if (initHash) await sql`insert into used_init_hashes (hash) values (${initHash}) on conflict do nothing`;
	await audit(userId, "telegram_linked", telegramUserId, {});
}
async function consumeLinkCode(code, telegramUserId, label) {
	await ensureFoundation();
	const rows = await (await getSql())`
    update link_tokens set used_at = now()
    where token = ${code.toUpperCase()} and purpose = 'telegram' and used_at is null and expires_at > now()
    returning user_id
  `;
	if (!rows[0]) return {
		ok: false,
		error: "That link code is invalid or expired."
	};
	try {
		await linkTelegram(rows[0].user_id, telegramUserId, label);
	} catch (error) {
		return {
			ok: false,
			error: error instanceof Error ? error.message : "Could not link."
		};
	}
	return { ok: true };
}
async function findUserByTelegram(telegramUserId) {
	return (await (await getSql())`
    select user_id from user_identities where provider = 'telegram' and provider_user_id = ${telegramUserId}
  `)[0]?.user_id ?? null;
}
async function openInvoice(userId, productId) {
	await ensureFoundation();
	if (!integrationFlags().telegram) throw new Error("Telegram Stars is not configured, so checkout is closed.");
	const sql = await getSql();
	const plans = await sql`select * from plans where id = ${productId} and active = true`;
	const plan = plans[0] ? mapPlan(plans[0]) : null;
	if (!plan || plan.starsAmount <= 0) throw new Error("That product cannot be bought with Stars.");
	const payload = `v1|${plan.id}|${userId}|${randomUUID()}`;
	await sql`
    insert into invoices (payload, user_id, product_id, amount, currency)
    values (${payload}, ${userId}, ${plan.id}, ${plan.starsAmount}, 'XTR')
  `;
	return {
		payload,
		amount: plan.starsAmount,
		title: plan.name,
		description: `${plan.name} on GODS CONNECT. Digital access only. Not a guaranteed match.`
	};
}
async function precheckout(payload, amount, currency) {
	await ensureFoundation();
	const invoice = (await (await getSql())`
    select amount, currency, status from invoices where payload = ${payload}
  `)[0];
	if (!invoice || invoice.status !== "open") return {
		ok: false,
		error: "This invoice is no longer payable."
	};
	if (currency !== "XTR" || asInt(invoice.amount) !== amount || invoice.currency !== "XTR") return {
		ok: false,
		error: "The price does not match the invoice."
	};
	return { ok: true };
}
async function applyPayment(input) {
	await ensureFoundation();
	const sql = await getSql();
	const invoice = (await sql`
    select user_id, product_id, amount, currency, status from invoices where payload = ${input.payload}
  `)[0];
	if (!invoice || input.currency !== "XTR" || asInt(invoice.amount) !== input.amount) {
		await sql`
      insert into payment_transactions (
        id, user_id, provider, provider_charge_id, telegram_user_id, invoice_payload, product_id, amount, currency, status
      ) values (
        ${nid("pay")}, ${invoice?.user_id ?? "unknown"}, 'telegram_stars', ${input.chargeId}, ${input.telegramUserId},
        ${input.payload}, ${invoice?.product_id ?? "unknown"}, ${input.amount}, ${input.currency}, 'mismatch'
      )
      on conflict do nothing
    `;
		log("payment_mismatch", {
			payload: input.payload,
			amount: input.amount
		});
		return "mismatch";
	}
	const inserted = await sql`
    insert into payment_transactions (
      id, user_id, provider, provider_charge_id, telegram_user_id, invoice_payload, product_id, amount, currency, status
    ) values (
      ${nid("pay")}, ${invoice.user_id}, 'telegram_stars', ${input.chargeId}, ${input.telegramUserId},
      ${input.payload}, ${invoice.product_id}, ${input.amount}, 'XTR', 'paid'
    )
    on conflict do nothing
    returning id
  `;
	if (!inserted[0]) return classifyCharge({
		hasInvoice: true,
		invoiceAmount: asInt(invoice.amount),
		invoiceCurrency: invoice.currency,
		amount: input.amount,
		currency: input.currency,
		inserted: false
	});
	await grantProduct(sql, invoice.user_id, invoice.product_id, inserted[0].id, "telegram_stars");
	await sql`update invoices set status = 'paid' where payload = ${input.payload}`;
	await sql`
    insert into notifications (id, user_id, kind, title, body, href)
    values (${nid("ntf")}, ${invoice.user_id}, 'payment', 'Payment received', ${`${labelFor([], invoice.product_id)} is active.`}, '/app/premium')
  `;
	await audit(invoice.user_id, "payment_granted", inserted[0].id, { product: invoice.product_id });
	return classifyCharge({
		hasInvoice: true,
		invoiceAmount: asInt(invoice.amount),
		invoiceCurrency: invoice.currency,
		amount: input.amount,
		currency: "XTR",
		inserted: true
	});
}
async function grantProduct(sql, userId, productId, paymentId, source) {
	const plans = await sql`select * from plans where id = ${productId}`;
	const plan = plans[0] ? mapPlan(plans[0]) : null;
	if (!plan) throw new Error("Unknown product.");
	if (plan.kind === "membership") {
		await sql`
      update entitlements set status = 'replaced'
      where user_id = ${userId} and status = 'active' and plan_id in ('premium', 'vip')
    `;
		const days = plan.durationDays ?? 30;
		await sql`
      insert into entitlements (id, user_id, plan_id, source, status, ends_at, payment_id)
      values (${nid("ent")}, ${userId}, ${plan.id}, ${source}, 'active', now() + ((${String(days)} || ' days')::interval), ${paymentId})
    `;
		return;
	}
	if (plan.kind === "boost") {
		await sql`
      insert into entitlements (id, user_id, plan_id, source, status, ends_at, payment_id)
      values (${nid("ent")}, ${userId}, ${plan.id}, ${source}, 'active', now() + interval '24 hours', ${paymentId})
    `;
		return;
	}
	await sql`
    insert into like_wallets (user_id, bonus_likes) values (${userId}, ${plan.bonusLikes})
    on conflict (user_id) do update set bonus_likes = like_wallets.bonus_likes + ${plan.bonusLikes}
  `;
	await sql`
    insert into entitlements (id, user_id, plan_id, source, status, payment_id)
    values (${nid("ent")}, ${userId}, ${plan.id}, ${source}, 'consumed', ${paymentId})
  `;
}
async function adminGrant(actorId, userId, productId) {
	await assertCan(actorId, "grant_entitlement");
	const sql = await getSql();
	const paymentId = nid("pay");
	await sql`
    insert into payment_transactions (id, user_id, provider, invoice_payload, product_id, amount, currency, status)
    values (${paymentId}, ${userId}, 'admin', ${`admin|${productId}|${userId}`}, ${productId}, 0, 'USD', 'admin_grant')
  `;
	await grantProduct(sql, userId, productId, paymentId, "admin");
	await audit(actorId, "admin_grant", userId, {
		productId,
		paymentId
	});
}
async function markRefunded(actorId, paymentId) {
	await assertCan(actorId, "refund");
	const sql = await getSql();
	const payment = (await sql`
    select provider, provider_charge_id, telegram_user_id, user_id, product_id, status
    from payment_transactions where id = ${paymentId}
  `)[0];
	if (!payment) throw new Error("Payment not found.");
	if (payment.status === "refunded") return {
		provider: payment.provider,
		chargeId: payment.provider_charge_id,
		telegramUserId: payment.telegram_user_id
	};
	await sql`update payment_transactions set status = 'refunded', updated_at = now() where id = ${paymentId}`;
	await sql`update entitlements set status = 'refunded', ends_at = now() where payment_id = ${paymentId} and status = 'active'`;
	if (payment.product_id === "likes_pack") await sql`
      update like_wallets set bonus_likes = greatest(0, bonus_likes - ${asInt((await sql`select bonus_likes from plans where id = 'likes_pack'`)[0]?.bonus_likes)}) where user_id = ${payment.user_id}
    `;
	await audit(actorId, "payment_refunded", paymentId, { userId: payment.user_id });
	return {
		provider: payment.provider,
		chargeId: payment.provider_charge_id,
		telegramUserId: payment.telegram_user_id
	};
}
async function referralStats(userId) {
	await ensureFoundation();
	const sql = await getSql();
	const code = await ensureReferral(sql, userId);
	const counts = await sql`
    select event, count(*)::int as n from referral_events where code = ${code} group by event
  `;
	return {
		code,
		counts: Object.fromEntries(counts.map((row) => [row.event, asInt(row.n)]))
	};
}
async function audit(actorId, action, target, meta) {
	await (await getSql())`
    insert into audit_logs (id, actor_id, action, target, meta)
    values (${nid("aud")}, ${actorId}, ${action}, ${target}, ${JSON.stringify(meta)}::jsonb)
  `;
}
async function assertCan(userId, action) {
	const role = (await (await getSql())`select role from admin_roles where user_id = ${userId}`)[0]?.role ?? null;
	if (!can(role, action)) throw new Error("You do not have access to that.");
	return role;
}
async function claimOwner(userId, secret) {
	await ensureFoundation();
	const sql = await getSql();
	const decision = decideOwnerBootstrap(asInt((await sql`select count(*)::int as n from admin_roles where role = 'owner'`)[0]?.n), secret, process.env.OPERATOR_BOOTSTRAP_SECRET ?? "");
	if (!decision.ok) throw new Error(decision.error);
	await sql`insert into admin_roles (user_id, role) values (${userId}, 'owner')`;
	await audit(userId, "owner_claimed", userId, { method: "bootstrap" });
}
async function adminOverview(userId) {
	await assertCan(userId, "view_metrics");
	await ensureFoundation();
	const sql = await getSql();
	await expireStale(sql);
	const row = (await sql`
    select
      (select count(*)::int from user_profiles where is_practice = false and deleted_at is null) as registrations,
      (select count(*)::int from user_profiles where is_practice = false and status = 'active' and moderation_status = 'approved') as published,
      (select count(distinct user_id)::int from (
        select from_user_id as user_id from likes where created_at >= date_trunc('day', now()) and from_user_id not like 'practice-%'
        union select sender_id from messages where created_at >= date_trunc('day', now()) and sender_id not like 'practice-%'
        union select user_id from user_profiles where updated_at >= date_trunc('day', now()) and is_practice = false
      ) active_today) as active_today,
      (select count(*)::int from likes where action = 'like' and created_at >= date_trunc('day', now())) as likes_today,
      (select count(*)::int from matches where unmatched_at is null) as active_matches,
      (select count(*)::int from messages where deleted_at is null) as messages,
      (select count(*)::int from entitlements where status = 'active' and plan_id in ('premium', 'vip') and (ends_at is null or ends_at > now())) as subscribers,
      (select count(*)::int from entitlements where status = 'expired' and plan_id in ('premium', 'vip')) as expired_memberships,
      (select coalesce(sum(amount), 0)::int from payment_transactions where currency = 'XTR' and status = 'paid') as stars_gross,
      (select coalesce(sum(amount), 0)::int from payment_transactions where currency = 'XTR' and status = 'refunded') as stars_refunded,
      (select count(*)::int from payment_transactions where status = 'refunded') as refund_count,
      (select count(*)::int from referral_events where event = 'profile_published') as referral_conversions,
      (select count(*)::int from ai_requests where status = 'ok' and created_at >= date_trunc('month', now())) as ai_requests_month,
      (select coalesce(sum(input_tokens + output_tokens), 0)::int from ai_requests where status = 'ok' and created_at >= date_trunc('month', now())) as ai_tokens_month,
      (select count(*)::int from moderation_cases where status in ('open', 'appeal')) as open_cases
  `)[0] ?? {};
	return {
		registrations: asInt(row.registrations),
		published: asInt(row.published),
		activeToday: asInt(row.active_today),
		likesToday: asInt(row.likes_today),
		activeMatches: asInt(row.active_matches),
		messages: asInt(row.messages),
		subscribers: asInt(row.subscribers),
		expiredMemberships: asInt(row.expired_memberships),
		starsGross: asInt(row.stars_gross),
		starsRefunded: asInt(row.stars_refunded),
		refundCount: asInt(row.refund_count),
		referralConversions: asInt(row.referral_conversions),
		aiRequestsMonth: asInt(row.ai_requests_month),
		aiTokensMonth: asInt(row.ai_tokens_month),
		openCases: asInt(row.open_cases)
	};
}
async function adminSearchUsers(actorId, query) {
	const role = await assertCan(actorId, "view_users");
	const q = query.trim().slice(0, 60);
	const rows = await (await getSql())`
    select u.id, u.email, p.display_name, p.status, r.role
    from "user" u
    left join user_profiles p on p.user_id = u.id
    left join admin_roles r on r.user_id = u.id
    where u.email ilike ${`%${q}%`} or p.display_name ilike ${`%${q}%`}
    order by u."createdAt" desc limit 20
  `;
	const showEmail = can(role, "view_user_email");
	return rows.map((row) => ({
		id: row.id,
		email: showEmail ? row.email : null,
		displayName: row.display_name,
		status: row.status,
		role: row.role
	}));
}
async function adminSetProfile(actorId, targetId, action, note) {
	await assertCan(actorId, action === "suspend" || action === "reinstate" ? "suspend_user" : "moderate");
	const sql = await getSql();
	if (action === "approve") await sql`update user_profiles set moderation_status = 'approved', profile_hidden = false, status = 'active', moderation_note = ${note.slice(0, 300)} where user_id = ${targetId}`;
	else if (action === "reject") await sql`update user_profiles set moderation_status = 'rejected', profile_hidden = true, discovery_paused = true, moderation_note = ${note.slice(0, 300)} where user_id = ${targetId}`;
	else if (action === "suspend") await sql`update user_profiles set status = 'suspended', profile_hidden = true, discovery_paused = true, moderation_note = ${note.slice(0, 300)} where user_id = ${targetId}`;
	else await sql`update user_profiles set status = 'active', moderation_status = 'approved', profile_hidden = false, discovery_paused = false, moderation_note = ${note.slice(0, 300)} where user_id = ${targetId} and status <> 'deleted'`;
	await sql`
    update moderation_cases set status = 'closed', notes = notes || ${`\n${action}: ${note.slice(0, 300)}`}, updated_at = now()
    where target_user_id = ${targetId} and status in ('open', 'appeal')
  `;
	await audit(actorId, `profile_${action}`, targetId, { note: note.slice(0, 300) });
}
async function adminCases(actorId) {
	await assertCan(actorId, "moderate");
	return (await getSql())`
    select c.id, c.target_user_id, c.status, c.priority, c.notes, c.created_at::text, p.display_name, r.reason
    from moderation_cases c
    left join user_profiles p on p.user_id = c.target_user_id
    left join reports r on r.id = c.report_id
    order by c.created_at desc limit 50
  `;
}
async function adminPayments(actorId) {
	await assertCan(actorId, "view_payments");
	return (await getSql())`
    select id, user_id, provider, product_id, amount, currency, status, created_at::text
    from payment_transactions order by created_at desc limit 50
  `;
}
async function adminPlans(actorId) {
	await assertCan(actorId, "edit_plans");
	return (await (await getSql())`select * from plans order by price_cents`).map(mapPlan);
}
async function adminUpdatePlan(actorId, plan) {
	await assertCan(actorId, "edit_plans");
	if (plan.priceCents < 0 || plan.starsAmount < 0 || plan.dailyLikes < 0 || plan.aiMonthlyAllowance < 0) throw new Error("Limits cannot be negative.");
	await (await getSql())`
    update plans set
      name = ${plan.name.slice(0, 40)},
      price_cents = ${plan.priceCents},
      stars_amount = ${plan.starsAmount},
      daily_likes = ${plan.dailyLikes},
      bonus_likes = ${plan.bonusLikes},
      ai_monthly_allowance = ${plan.aiMonthlyAllowance},
      perks = ${JSON.stringify(plan.perks.slice(0, 8))}::jsonb,
      active = ${true},
      updated_at = now()
    where id = ${plan.id}
  `;
	await audit(actorId, "plan_updated", plan.id, {
		starsAmount: plan.starsAmount,
		priceCents: plan.priceCents
	});
}
async function adminTickets(actorId) {
	await assertCan(actorId, "view_support");
	return (await getSql())`
    select id, user_id, subject, body, status, staff_note, created_at::text
    from support_tickets order by created_at desc limit 50
  `;
}
async function adminReplyTicket(actorId, ticketId, note, status) {
	await assertCan(actorId, "reply_support");
	await (await getSql())`update support_tickets set staff_note = ${note.slice(0, 2e3)}, status = ${status} where id = ${ticketId}`;
	await audit(actorId, "ticket_updated", ticketId, { status });
}
async function adminAudit(actorId) {
	await assertCan(actorId, "view_audit");
	return (await getSql())`select id, actor_id, action, target, meta, created_at::text from audit_logs order by created_at desc limit 80`;
}
async function adminSetRole(actorId, targetId, role) {
	await assertCan(actorId, "manage_roles");
	const sql = await getSql();
	if (role === null) {
		if ((await sql`select role from admin_roles where user_id = ${targetId}`)[0]?.role === "owner") {
			if (asInt((await sql`select count(*)::int as n from admin_roles where role = 'owner'`)[0]?.n) <= 1) throw new Error("Keep at least one owner.");
		}
		await sql`delete from admin_roles where user_id = ${targetId}`;
	} else if (!memberOf(role, [
		"owner",
		"super_admin",
		"moderator",
		"support",
		"analyst"
	])) throw new Error("Unknown role.");
	else await sql`
      insert into admin_roles (user_id, role) values (${targetId}, ${role})
      on conflict (user_id) do update set role = excluded.role
    `;
	await audit(actorId, "role_changed", targetId, { role });
}
async function adminSaveBusiness(actorId, input) {
	await assertCan(actorId, "edit_business");
	const sql = await getSql();
	const requested = input.botUsername.replace(/^@/, "").trim();
	if (requested && requested.toLowerCase() !== "AiConnectsBot".toLowerCase()) throw new Error(`This product stays on the existing bot @${EXPECTED_BOT_USERNAME}. A second bot is not created.`);
	const entries = [
		["legal_entity_name", input.legalName.slice(0, 120)],
		["support_email", input.supportEmail.slice(0, 120)],
		["business_address", input.address.slice(0, 200)],
		["bot_username", EXPECTED_BOT_USERNAME],
		["public_app_url", input.publicAppUrl.slice(0, 200)]
	];
	for (const [key, value] of entries) await sql`
      insert into site_settings (key, value) values (${key}, ${value})
      on conflict (key) do update set value = excluded.value, updated_at = now()
    `;
	await assertCan(actorId, "ai_settings");
	await sql`
    insert into feature_flags (key, value) values ('ai_enabled', ${input.aiEnabled ? "true" : "false"}::jsonb)
    on conflict (key) do update set value = excluded.value, updated_at = now()
  `;
	await sql`
    insert into feature_flags (key, value) values ('discovery_enabled', ${input.discoveryEnabled ? "true" : "false"}::jsonb)
    on conflict (key) do update set value = excluded.value, updated_at = now()
  `;
	const reward = Math.max(0, Math.min(100, input.referralRewardLikes));
	await sql`
    insert into feature_flags (key, value) values ('referral_reward_likes', ${JSON.stringify(reward)}::jsonb)
    on conflict (key) do update set value = excluded.value, updated_at = now()
  `;
	await audit(actorId, "business_updated", null, {});
}
async function adminSetPublicUrl(actorId, url) {
	await assertCan(actorId, "edit_business");
	const trimmed = url.trim().slice(0, 200);
	if (trimmed && !/^https:\/\//i.test(trimmed)) throw new Error("The public app URL must start with https://.");
	await (await getSql())`
    insert into site_settings (key, value) values ('public_app_url', ${trimmed})
    on conflict (key) do update set value = excluded.value, updated_at = now()
  `;
	await audit(actorId, "public_url_updated", null, { set: Boolean(trimmed) });
	return trimmed;
}
async function adminBusiness(actorId) {
	await assertCan(actorId, "edit_business");
	return getPublicSite();
}
async function aiAllowance(userId) {
	const sql = await getSql();
	return asInt((await sql`select ai_monthly_allowance from plans where id = ${await tierFor(sql, userId)}`)[0]?.ai_monthly_allowance);
}
async function roleOf(userId) {
	return (await (await getSql())`select role from admin_roles where user_id = ${userId}`)[0]?.role ?? null;
}
//#endregion
export { roleOf as a, publishDecision as c, repo_server_exports as i, socialBoard as l, ensureFoundation as n, CONTENT_KINDS as o, nid as r, isContentKind as s, createTicket as t, duplicateUpdateDecision as u };
