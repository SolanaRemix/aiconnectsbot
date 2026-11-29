import { o as __toESM } from "../_runtime.mjs";
import { o as EXPECTED_BOT_USERNAME } from "./telegram-bot-BgsHq7zC.mjs";
import { Q as require_react, T as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { P as saveMyProfile, t as appealDecision, w as prepareTelegramLink, z as verifyTelegramLink } from "./api-EgsxENT2.mjs";
import { o as btnClass, s as useApp, t as AccountChip } from "./chrome-A1CcI8qC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-DHICIXBV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Settings() {
	const { snapshot, reload } = useApp();
	const profile = snapshot?.profile;
	const [code, setCode] = (0, import_react.useState)(null);
	const [appeal, setAppeal] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const telegram = window.Telegram?.WebApp;
		if (!telegram?.initData) return;
		telegram.ready();
		verifyTelegramLink({ data: { initData: telegram.initData } }).then((result) => {
			if (!result.ok) toast.error(result.error);
			else {
				toast.success("Telegram account linked.");
				reload();
			}
		});
	}, [reload]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl",
				children: "Settings"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountChip, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"Existing bot: @",
					EXPECTED_BOT_USERNAME,
					". Bot API: ",
					snapshot?.integrations.telegram ? "secrets present, not verified until Register succeeds" : "not configured — no webhook or Stars charge will be sent",
					". AI: ",
					snapshot?.integrations.ai ? "key present, not a verified reply" : "unavailable",
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"Email: ",
					snapshot?.emailVerified ? "the sign-in provider marked this address verified" : "not verified",
					". ",
					snapshot?.emailVerificationRequired ? "Publication requires a verified email." : "Publication is not gated on email verification until the operator turns that on and connects a mailer. No verified badge is shown."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"Telegram link: ",
					snapshot?.telegram.linked ? snapshot.telegram.label || "linked" : "not linked",
					". Linking does not create a website session. Sign in with Google, X, or email, then link Telegram."
				]
			}),
			profile ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass space-y-3 rounded-card p-4 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						label: "Pause discovery",
						checked: profile.discoveryPaused,
						onChange: (discoveryPaused) => save({ discoveryPaused })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						label: "Hide my profile",
						checked: profile.profileHidden,
						onChange: (profileHidden) => save({ profileHidden })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						label: "Private browsing (Premium)",
						checked: profile.browsePrivately,
						onChange: (browsePrivately) => save({ browsePrivately })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						label: "Discovery reminders (stored only — not sent automatically)",
						checked: profile.discoveryReminders,
						onChange: (discoveryReminders) => save({ discoveryReminders })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						label: "Require a shared language (Premium)",
						checked: profile.requireSharedLanguage,
						onChange: (requireSharedLanguage) => save({ requireSharedLanguage })
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: btnClass("ghost"),
				onClick: async () => {
					const result = await prepareTelegramLink();
					if (!result.ok) toast.error(result.error);
					else setCode(result.data);
				},
				children: "Create a Telegram link code"
			}),
			code ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm",
				children: [
					"Send ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: ["/link ", code] }),
					" to @",
					EXPECTED_BOT_USERNAME,
					" within 15 minutes. The code binds that Telegram account to this signed-in user. Opening the Mini App does not sign you in by itself, because Telegram cannot mint a website session."
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-2",
				onSubmit: async (event) => {
					event.preventDefault();
					const result = await appealDecision({ data: { note: appeal } });
					if (!result.ok) toast.error(result.error);
					else toast.success("Appeal sent to moderators.");
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: "w-full rounded-xl border border-line bg-bg px-3 py-3",
					placeholder: "Appeal a rejection or suspension",
					value: appeal,
					onChange: (event) => setAppeal(event.target.value)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: btnClass("ghost"),
					type: "submit",
					children: "Submit appeal"
				})]
			})
		]
	});
	async function save(data) {
		const result = await saveMyProfile({ data });
		if (!result.ok) toast.error(result.error);
		else reload();
	}
}
function Toggle({ label, checked, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex min-h-11 items-center justify-between gap-3",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "checkbox",
			checked,
			onChange: (event) => onChange(event.target.checked)
		})]
	});
}
//#endregion
export { Settings as component };
