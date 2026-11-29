import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { p as getReferral } from "./api-b-rR59kI.mjs";
import { o as btnClass } from "./chrome-B_lymAVC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/referral-B68oQXU1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Referral() {
	const [stats, setStats] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getReferral().then((result) => {
			if (result.ok) setStats(result.data);
		});
	}, []);
	const link = stats && typeof window !== "undefined" ? `${window.location.origin}/r/${stats.code}` : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl",
				children: "Referral"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted",
				children: "Rewards stay at zero until an owner sets them. Duplicate accounts are not paid twice. This does not message anyone for you."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-2xl text-primary",
				children: stats?.code ?? "…"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "break-all text-sm text-muted",
				children: link
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: btnClass("ghost"),
				onClick: async () => {
					await navigator.clipboard.writeText(link);
					toast.success("Link copied.");
				},
				children: "Copy link"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm",
				children: [
					"Clicks ",
					stats?.counts.click ?? 0,
					" · Published profiles ",
					stats?.counts.profile_published ?? 0
				]
			})
		]
	});
}
//#endregion
export { Referral as component };
