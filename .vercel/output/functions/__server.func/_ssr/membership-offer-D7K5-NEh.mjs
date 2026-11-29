import { o as __toESM } from "../_runtime.mjs";
import { v as formatMoney } from "./telegram-bot-BgsHq7zC.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { F as startStarsCheckout, m as getSite } from "./api-EgsxENT2.mjs";
import { o as btnClass, s as useApp } from "./chrome-A1CcI8qC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/membership-offer-D7K5-NEh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MembershipOffer({ productId }) {
	const { snapshot } = useApp();
	const [plan, setPlan] = (0, import_react.useState)(null);
	const [boost, setBoost] = (0, import_react.useState)(null);
	const [pack, setPack] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getSite().then((site) => {
			setPlan(site.plans.find((item) => item.id === productId) ?? null);
			setBoost(site.plans.find((item) => item.id === "boost_24h") ?? null);
			setPack(site.plans.find((item) => item.id === "likes_pack") ?? null);
		});
	}, [productId]);
	async function buy(id) {
		const result = await startStarsCheckout({ data: { productId: id } });
		if (!result.ok) toast.error(result.error);
		else window.open(result.data.url, "_blank", "noopener,noreferrer");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl",
				children: plan?.name ?? "Membership"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-muted",
				children: [
					"You are on ",
					snapshot?.planName,
					". A plan does not guarantee a match. Current access ends ",
					snapshot?.boostUntil ? `and a boost runs until ${snapshot.boostUntil}` : "when the paid period ends",
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "glass space-y-3 rounded-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-primary",
						children: plan ? `${formatMoney(plan.priceCents)} target · ${plan.starsAmount} Stars` : "Loading price"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-1 text-sm text-muted",
						children: plan?.perks.map((perk) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: perk }, perk))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: btnClass(),
						disabled: !snapshot?.integrations.telegram,
						onClick: () => buy(productId),
						children: snapshot?.integrations.telegram ? "Pay with Telegram Stars" : "Stars checkout is not configured"
					})
				]
			}),
			productId === "premium" && boost ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "glass space-y-3 rounded-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl",
						children: "24-hour boost"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [boost.starsAmount, " Stars. Higher placement only. Not a guaranteed introduction."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: btnClass("accent"),
						disabled: !snapshot?.integrations.telegram,
						onClick: () => buy("boost_24h"),
						children: "Boost"
					})
				]
			}) : null,
			productId === "premium" && pack ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "glass space-y-3 rounded-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl",
						children: "Extra likes"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							pack.starsAmount,
							" Stars. ",
							pack.bonusLikes,
							" additional likes, used after the daily allowance. Not a guaranteed match."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: btnClass("ghost"),
						disabled: !snapshot?.integrations.telegram,
						onClick: () => buy("likes_pack"),
						children: "Buy extra likes"
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/refunds",
				className: "text-sm text-primary",
				children: "Payment and refund policy"
			})
		]
	});
}
//#endregion
export { MembershipOffer as t };
