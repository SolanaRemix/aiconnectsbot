import { o as __toESM } from "../_runtime.mjs";
import { m as formatMoney } from "./telegram-bot-ZvcjwrTv.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { m as getSite } from "./api-b-rR59kI.mjs";
import { a as SiteFrame, o as btnClass } from "./chrome-B_lymAVC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/membership-CYDcQCPu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Membership() {
	const [site, setSite] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getSite().then(setSite).catch(() => setSite(null));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-5xl space-y-6 px-4 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl",
				children: "Membership"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-muted",
				children: [
					"Prices are operator settings, not a charge on this website. Card checkout is not enabled. Telegram Stars works only after the bot and webhook are configured. Stars status: ",
					site?.integrations.telegram ? "configured" : "not configured",
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid-cols-3",
				children: (site?.plans ?? []).filter((plan) => plan.kind === "membership").map((plan) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "glass rounded-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl",
							children: plan.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-primary",
							children: plan.priceCents === 0 ? "Free" : `${formatMoney(plan.priceCents)} / ${plan.starsAmount} Stars`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 space-y-2 text-sm text-muted",
							children: plan.perks.map((perk) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: perk }, perk))
						})
					]
				}, plan.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/app/premium",
				className: btnClass(),
				children: "Review Premium in the app"
			})
		]
	}) });
}
//#endregion
export { Membership as component };
