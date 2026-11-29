//#region node_modules/.nitro/vite/services/ssr/assets/telegram-bot-BgsHq7zC.js
var GENDERS = [
	{
		id: "woman",
		label: "Woman"
	},
	{
		id: "man",
		label: "Man"
	},
	{
		id: "nonbinary",
		label: "Non-binary"
	},
	{
		id: "other",
		label: "Another gender"
	}
];
var INTENTIONS = [
	{
		id: "dating",
		label: "Dating"
	},
	{
		id: "friendship",
		label: "Friendship"
	},
	{
		id: "language",
		label: "Language exchange"
	}
];
var GEO_MODES = [
	{
		id: "anywhere",
		label: "Anywhere"
	},
	{
		id: "country",
		label: "My country"
	},
	{
		id: "city",
		label: "My city"
	}
];
var INTERESTS = [
	"Travel",
	"Cooking",
	"Coffee",
	"Film",
	"Music",
	"Hiking",
	"Reading",
	"Photography",
	"Languages",
	"Fitness",
	"Art",
	"Gaming",
	"Startups",
	"Football",
	"Running",
	"Yoga",
	"Design",
	"Markets",
	"Volunteering",
	"Live music",
	"Cycling",
	"Museums",
	"Writing",
	"Dancing",
	"Beach",
	"Mountains",
	"Pets",
	"Science",
	"Fashion"
];
var LANGUAGES = [
	"English",
	"Spanish",
	"French",
	"Portuguese",
	"German",
	"Italian",
	"Arabic",
	"Mandarin",
	"Japanese",
	"Korean",
	"Hindi",
	"Russian",
	"Turkish",
	"Dutch",
	"Swedish",
	"Polish",
	"Ukrainian",
	"Vietnamese",
	"Thai",
	"Indonesian",
	"Greek",
	"Hebrew",
	"Romanian",
	"Czech",
	"Hungarian",
	"Finnish",
	"Danish",
	"Norwegian",
	"Swahili",
	"Filipino"
];
var COUNTRIES = [
	"Argentina",
	"Australia",
	"Austria",
	"Belgium",
	"Brazil",
	"Canada",
	"Chile",
	"China",
	"Colombia",
	"Czechia",
	"Denmark",
	"Egypt",
	"Finland",
	"France",
	"Germany",
	"Ghana",
	"Greece",
	"Hungary",
	"India",
	"Indonesia",
	"Ireland",
	"Israel",
	"Italy",
	"Japan",
	"Jordan",
	"Kenya",
	"Malaysia",
	"Mexico",
	"Morocco",
	"Netherlands",
	"New Zealand",
	"Nigeria",
	"Norway",
	"Philippines",
	"Poland",
	"Portugal",
	"Romania",
	"Saudi Arabia",
	"Singapore",
	"South Africa",
	"South Korea",
	"Spain",
	"Sweden",
	"Switzerland",
	"Taiwan",
	"Thailand",
	"Turkey",
	"Ukraine",
	"United Arab Emirates",
	"United Kingdom",
	"United States",
	"Vietnam"
];
var REPORT_REASONS = [
	{
		id: "harassment",
		label: "Harassment"
	},
	{
		id: "impersonation",
		label: "Impersonation"
	},
	{
		id: "scam",
		label: "Scam or financial exploitation"
	},
	{
		id: "spam",
		label: "Spam"
	},
	{
		id: "underage",
		label: "May be under 18"
	},
	{
		id: "nonconsensual",
		label: "Non-consensual content"
	},
	{
		id: "other",
		label: "Something else"
	}
];
var PERMISSIONS = {
	owner: [
		"view_metrics",
		"view_users",
		"view_user_email",
		"moderate",
		"suspend_user",
		"view_payments",
		"edit_plans",
		"edit_business",
		"grant_entitlement",
		"refund",
		"view_support",
		"reply_support",
		"view_audit",
		"manage_roles",
		"ai_settings",
		"view_referrals",
		"manage_growth"
	],
	super_admin: [
		"view_metrics",
		"view_users",
		"view_user_email",
		"moderate",
		"suspend_user",
		"view_payments",
		"edit_plans",
		"edit_business",
		"grant_entitlement",
		"refund",
		"view_support",
		"reply_support",
		"view_audit",
		"manage_roles",
		"ai_settings",
		"view_referrals",
		"manage_growth"
	],
	moderator: [
		"view_metrics",
		"view_users",
		"moderate",
		"suspend_user",
		"view_referrals"
	],
	support: [
		"view_users",
		"view_user_email",
		"view_support",
		"reply_support"
	],
	analyst: ["view_metrics", "view_referrals"]
};
function can(role, action) {
	if (!role || !(role in PERMISSIONS)) return false;
	return PERMISSIONS[role].includes(action);
}
function isEligible(seeker, candidate) {
	if (candidate.age < 18 || candidate.age > 120) return false;
	if (candidate.age < seeker.ageMin || candidate.age > seeker.ageMax) return false;
	if (!seeker.lookingFor.includes(candidate.gender)) return false;
	if (!candidate.lookingFor.includes(seeker.gender)) return false;
	if (seeker.intentions.length > 0 && candidate.intentions.length > 0) {
		if (!seeker.intentions.some((item) => candidate.intentions.includes(item))) return false;
	}
	if (seeker.geoMode === "country" && seeker.country && candidate.country !== seeker.country) return false;
	if (seeker.geoMode === "city" && seeker.city && candidate.city.toLowerCase() !== seeker.city.toLowerCase()) return false;
	if (seeker.requireSharedLanguage) {
		if (!seeker.languages.some((language) => candidate.languages.includes(language))) return false;
	}
	return true;
}
function scoreCandidate(seeker, candidate) {
	const sharedInterests = seeker.interests.filter((item) => candidate.interests.includes(item)).length;
	const sharedLanguages = seeker.languages.filter((item) => candidate.languages.includes(item)).length;
	const sharedIntentions = seeker.intentions.filter((item) => candidate.intentions.includes(item)).length;
	let score = sharedInterests * 3 + sharedLanguages * 2 + sharedIntentions * 2;
	if (seeker.country && candidate.country === seeker.country) score += 2;
	if (seeker.city && candidate.city.toLowerCase() === seeker.city.toLowerCase()) score += 2;
	if (candidate.boosted) score += 4;
	if (candidate.isPractice) score -= 3;
	return score;
}
function rankCandidates(seeker, candidates) {
	return candidates.filter((candidate) => isEligible(seeker, candidate)).sort((a, b) => {
		const delta = scoreCandidate(seeker, b) - scoreCandidate(seeker, a);
		if (delta !== 0) return delta;
		return a.userId < b.userId ? -1 : a.userId > b.userId ? 1 : 0;
	});
}
function shared(left, right) {
	return left.filter((item) => right.includes(item));
}
function ageFromDob(dob, today = /* @__PURE__ */ new Date()) {
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dob);
	if (!match) return null;
	const year = Number(match[1]);
	const month = Number(match[2]);
	const day = Number(match[3]);
	const born = new Date(Date.UTC(year, month - 1, day));
	if (born.getUTCFullYear() !== year || born.getUTCMonth() !== month - 1 || born.getUTCDate() !== day) return null;
	const now = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
	let age = now.getUTCFullYear() - year;
	const monthDelta = now.getUTCMonth() - (month - 1);
	if (monthDelta < 0 || monthDelta === 0 && now.getUTCDate() < day) age -= 1;
	return age;
}
function pairKey(a, b) {
	if (!a || !b || a === b) return null;
	return a < b ? [a, b] : [b, a];
}
var REVIEW_PATTERNS = [
	{
		reason: "link",
		pattern: /https?:\/\//i
	},
	{
		reason: "off-platform contact or payment",
		pattern: /\b(t\.me|telegram\.me|whatsapp|cash\s*app|venmo|paypal|wire\s+transfer|crypto)\b/i
	},
	{
		reason: "possible minor reference",
		pattern: /\b(underage|under\sage|jailbait|preteen)\b/i
	},
	{
		reason: "long number",
		pattern: /\b\d{7,}\b/
	}
];
function reviewReasons(text) {
	return REVIEW_PATTERNS.filter((item) => item.pattern.test(text)).map((item) => item.reason);
}
var NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M} .'-]{1,30}$/u;
function validateDisplayName(name) {
	const trimmed = name.trim().replace(/\s+/g, " ");
	if (!NAME_PATTERN.test(trimmed)) return "Use 2–31 letters. You can include spaces, apostrophes, and hyphens.";
	if (reviewReasons(trimmed).length) return "That name needs a different wording.";
	return null;
}
function validateDob(dob, today = /* @__PURE__ */ new Date()) {
	const age = ageFromDob(dob, today);
	if (age === null) return "Enter a real date of birth.";
	if (age < 18) return "GODS CONNECT is for adults 18 and older.";
	if (age > 100) return "Check the date of birth.";
	return null;
}
function memberOf(value, allowed) {
	return allowed.includes(value);
}
function formatMoney(cents, currency = "USD") {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency
	}).format(cents / 100);
}
function labelFor(list, id) {
	return list.find((item) => item.id === id)?.label ?? id;
}
function portraitDataUrl(label, hue) {
	const mark = label.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase() || "GC";
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 520"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="hsl(${hue} 78% 52%)"/><stop offset="100%" stop-color="hsl(${(hue + 46) % 360} 62% 28%)"/></linearGradient></defs><rect width="400" height="520" fill="#101629"/><rect x="24" y="24" width="352" height="472" rx="36" fill="url(#g)"/><circle cx="200" cy="188" r="58" fill="none" stroke="rgba(245,247,255,.85)" stroke-width="3"/><path d="M96 392c18-72 62-104 104-104s86 32 104 104" fill="none" stroke="rgba(245,247,255,.85)" stroke-width="3"/><text x="200" y="204" text-anchor="middle" font-family="sans-serif" font-size="40" fill="#F5F7FF">${mark}</text></svg>`;
	return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
var PRACTICE_PROFILES = [
	{
		userId: "practice-mara",
		displayName: "Mara Ellison",
		dateOfBirth: "1997-04-12",
		gender: "woman",
		city: "Lisbon",
		country: "Portugal",
		bio: "Practice profile for trying the deck. Not a real member. I would talk about food, film, and learning Portuguese.",
		intentions: ["dating", "language"],
		languages: ["English", "Portuguese"],
		interests: [
			"Travel",
			"Cooking",
			"Film",
			"Languages"
		],
		hue: 190
	},
	{
		userId: "practice-kenji",
		displayName: "Kenji Sato",
		dateOfBirth: "1995-06-02",
		gender: "man",
		city: "Osaka",
		country: "Japan",
		bio: "Practice profile for trying the deck. Not a real member. Design, coffee, and slow weekend rides would be the real topics.",
		intentions: ["friendship", "language"],
		languages: ["Japanese", "English"],
		interests: [
			"Design",
			"Coffee",
			"Cycling",
			"Art"
		],
		hue: 262
	},
	{
		userId: "practice-amira",
		displayName: "Amira Haddad",
		dateOfBirth: "1999-01-20",
		gender: "woman",
		city: "Amman",
		country: "Jordan",
		bio: "Practice profile for trying the deck. Not a real member. Poetry, hiking, and long conversations would be the point.",
		intentions: ["dating"],
		languages: [
			"Arabic",
			"English",
			"French"
		],
		interests: [
			"Hiking",
			"Writing",
			"Travel",
			"Museums"
		],
		hue: 18
	},
	{
		userId: "practice-luca",
		displayName: "Luca Bianchi",
		dateOfBirth: "1992-09-15",
		gender: "man",
		city: "Milan",
		country: "Italy",
		bio: "Practice profile for trying the deck. Not a real member. Cooking, football, and live music are the stand-ins.",
		intentions: ["friendship"],
		languages: ["Italian", "English"],
		interests: [
			"Cooking",
			"Football",
			"Live music",
			"Travel"
		],
		hue: 140
	},
	{
		userId: "practice-sofia",
		displayName: "Sofia Nguyen",
		dateOfBirth: "2000-03-08",
		gender: "woman",
		city: "Melbourne",
		country: "Australia",
		bio: "Practice profile for trying the deck. Not a real member. Language exchange, markets, and photography would be the offer.",
		intentions: ["language", "friendship"],
		languages: ["Vietnamese", "English"],
		interests: [
			"Languages",
			"Markets",
			"Photography",
			"Coffee"
		],
		hue: 320
	},
	{
		userId: "practice-jonah",
		displayName: "Jonah Adeyemi",
		dateOfBirth: "1996-11-11",
		gender: "man",
		city: "Accra",
		country: "Ghana",
		bio: "Practice profile for trying the deck. Not a real member. Music, running, and early-stage ideas would be the conversation.",
		intentions: ["dating", "friendship"],
		languages: ["English"],
		interests: [
			"Music",
			"Running",
			"Startups",
			"Travel"
		],
		hue: 42
	},
	{
		userId: "practice-noor",
		displayName: "Noor Rahman",
		dateOfBirth: "1998-07-19",
		gender: "nonbinary",
		city: "Berlin",
		country: "Germany",
		bio: "Practice profile for trying the deck. Not a real member. Museums, writing, and friendship across cities would be the draw.",
		intentions: ["friendship", "language"],
		languages: ["English", "German"],
		interests: [
			"Museums",
			"Writing",
			"Art",
			"Languages"
		],
		hue: 210
	}
];
function operatorLabel(name) {
	return name.trim() || "the operator (legal entity not yet provided)";
}
/** Shared brand language. Not a credential and not a claim of live Telegram registration. */
var BRAND_NAME = "GODS CONNECT AI";
var BRAND_TAGLINE = "MEET BEYOND BOUNDARIES.";
var BOT_DISPLAY_NAME = "GODS CONNECT AI | Global Connections";
/** The sentence supplied for Telegram's short description. The API allows 120 characters. */
var REQUESTED_SHORT_DESCRIPTION = "Meet people worldwide. AI-powered dating, friendship and meaningful connections. Discover your people. Start connecting.";
var TELEGRAM_LIMITS = {
	name: 64,
	shortDescription: 120,
	description: 512,
	commandDescription: 256
};
function within(value, limit) {
	return value.length <= limit ? value : value.slice(0, limit).trim();
}
/** Kept inside the 120-character About limit while preserving the supplied opening. */
var BOT_SHORT_DESCRIPTION = within(120 <= TELEGRAM_LIMITS.shortDescription ? REQUESTED_SHORT_DESCRIPTION : "Meet people worldwide. AI-powered dating, friendship and meaningful connections. Discover your people.", TELEGRAM_LIMITS.shortDescription);
var BOT_DESCRIPTION = within("GODS CONNECT AI helps adults meet beyond boundaries. One profile is for dating, friendship, and language exchange with people in other cities and countries. AI can draft an introduction or a translation. You approve every word. A match exists only when both people like each other. Practice cards are labeled and are not members. Open the Mini App to begin.", TELEGRAM_LIMITS.description);
var BOT_WELCOME = [
	"GODS CONNECT AI",
	"Meet beyond boundaries.",
	"",
	"You are in the official bot @AiConnectsBot. This is for adults 18 and over who want dating, friendship, or language exchange.",
	"",
	"Open the Mini App to create one real profile. A match happens only when both people like each other. Practice cards are labeled and are not members. AI can draft words for you. It never sends them, and it never invents a match.",
	"",
	"Start with /app, /discover, /premium, or /referral. /help lists every command."
].join("\n");
function botIdentity() {
	return {
		name: BOT_DISPLAY_NAME,
		description: BOT_DESCRIPTION,
		shortDescription: BOT_SHORT_DESCRIPTION,
		welcome: BOT_WELCOME,
		menuLabel: "Open app",
		shortWasTrimmed: BOT_SHORT_DESCRIPTION !== REQUESTED_SHORT_DESCRIPTION
	};
}
/** Public identity of the existing bot. Not a credential. */
var EXPECTED_BOT_USERNAME = "AiConnectsBot";
/** Live site already serving this product. Used only when the operator has not saved a URL. */
var EXPECTED_PUBLIC_URL = "https://aiconnect.grok.me";
var BOT_COMMANDS = [
	{
		command: "start",
		description: "Start GODS CONNECT"
	},
	{
		command: "help",
		description: "Show commands"
	},
	{
		command: "app",
		description: "Open the Mini App"
	},
	{
		command: "profile",
		description: "How profiles work"
	},
	{
		command: "discover",
		description: "How discovery works"
	},
	{
		command: "matches",
		description: "How matches work"
	},
	{
		command: "likes",
		description: "Daily likes and plans"
	},
	{
		command: "settings",
		description: "Privacy and pause"
	},
	{
		command: "premium",
		description: "Membership, not a promise"
	},
	{
		command: "referral",
		description: "Your referral code"
	},
	{
		command: "privacy",
		description: "Privacy policy"
	},
	{
		command: "terms",
		description: "Terms of service"
	},
	{
		command: "support",
		description: "Contact support"
	},
	{
		command: "report",
		description: "How to report someone"
	},
	{
		command: "paysupport",
		description: "Stars payment help"
	},
	{
		command: "deleteaccount",
		description: "How account deletion works"
	}
];
BOT_COMMANDS.map((item) => `/${item.command}`);
function botProfileCopy() {
	const copy = botIdentity();
	return {
		name: copy.name,
		description: copy.description,
		shortDescription: copy.shortDescription,
		menuLabel: copy.menuLabel
	};
}
function isExpectedBot(username) {
	return (username ?? "").replace(/^@/, "").toLowerCase() === EXPECTED_BOT_USERNAME.toLowerCase();
}
function redactSecrets(text) {
	return text.replace(/\b\d{6,}:[A-Za-z0-9_-]{20,}\b/g, "[redacted]");
}
function telegramReadiness(input) {
	const blocked = [];
	if (!input.token) blocked.push("TELEGRAM_BOT_TOKEN is not set in the host secret store. The existing @AiConnectsBot token must be added there. Do not put it in the repository, the website, or a chat.");
	if (!input.secret) blocked.push("TELEGRAM_WEBHOOK_SECRET is not set. Generate a long random secret in the host secret store. The app sends it to Telegram only during webhook registration.");
	const url = input.publicAppUrl.trim().replace(/\/$/, "");
	if (!url) blocked.push("No public app URL is saved. Set the deployed https address in Admin before registering the webhook. A private preview is not a Telegram webhook target.");
	else if (!/^https:\/\//i.test(url)) blocked.push("The public app URL must be https. Telegram will not deliver webhooks to any other scheme.");
	return {
		ready: blocked.length === 0,
		blocked,
		webhookUrl: /^https:\/\//i.test(url) ? `${url}/api/v1/telegram/webhook` : "",
		miniAppUrl: /^https:\/\//i.test(url) ? `${url}/app` : ""
	};
}
//#endregion
export { validateDisplayName as A, pairKey as C, reviewReasons as D, redactSecrets as E, shared as O, operatorLabel as S, rankCandidates as T, can as _, COUNTRIES as a, labelFor as b, GENDERS as c, INTERESTS as d, LANGUAGES as f, botProfileCopy as g, ageFromDob as h, BRAND_TAGLINE as i, validateDob as j, telegramReadiness as k, GEO_MODES as l, REPORT_REASONS as m, BOT_WELCOME as n, EXPECTED_BOT_USERNAME as o, PRACTICE_PROFILES as p, BRAND_NAME as r, EXPECTED_PUBLIC_URL as s, BOT_COMMANDS as t, INTENTIONS as u, formatMoney as v, portraitDataUrl as w, memberOf as x, isExpectedBot as y };
