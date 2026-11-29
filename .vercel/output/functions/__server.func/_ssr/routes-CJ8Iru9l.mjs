import { o as __toESM } from "../_runtime.mjs";
import { v as formatMoney, w as portraitDataUrl } from "./telegram-bot-BgsHq7zC.mjs";
import { n as pageJsonLd } from "./seo-D_65-8lu.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { m as getSite } from "./api-EgsxENT2.mjs";
import { a as SiteFrame, o as btnClass } from "./chrome-A1CcI8qC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CJ8Iru9l.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const [site, setSite] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getSite().then(setSite).catch(() => setSite(null));
	}, []);
	const premium = site?.plans.find((plan) => plan.id === "premium");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteFrame, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		type: "application/ld+json",
		dangerouslySetInnerHTML: { __html: JSON.stringify(pageJsonLd("/")) }
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold tracking-wide text-primary",
					children: "Meet beyond boundaries · Adults 18+"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "rise mt-3 text-5xl leading-none text-fg md:text-6xl",
					children: "Real people. Real connections."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-lg text-muted",
					children: "GODS CONNECT AI is a social discovery home for dating, friendship, and language exchange. The deck is honest: practice cards are labeled, and a match exists only when both people say yes."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/login",
						className: btnClass(),
						children: "Create your profile"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/how-it-works",
						className: btnClass("ghost"),
						children: "How it works"
					})]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass relative overflow-hidden rounded-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: portraitDataUrl("Mara", 198),
					alt: "",
					className: "h-80 w-full object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2 p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-warning",
							children: "Example card — not a real member"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl",
							children: "Mara, 29"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Lisbon · Dating and language exchange"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm",
							children: "Shared interests would appear here only when they are actually shared with you."
						})
					]
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto grid max-w-6xl gap-4 px-4 pb-16 md:grid-cols-3",
			children: [
				[
					"/international-dating",
					"Dating",
					"Meaningful relationships, without a fake compatibility percentage."
				],
				[
					"/global-friendships",
					"Friendship",
					"People in other cities and cultures, on purpose."
				],
				[
					"/language-exchange",
					"Language exchange",
					"Practice a language with someone who asked for that."
				]
			].map(([href, title, copy]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href,
				className: "glass rounded-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl text-primary",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: copy
				})]
			}, title))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-6xl px-4 pb-16",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass rounded-card p-6 md:flex md:items-end md:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-3xl",
					children: "Membership is access, not a promise."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 max-w-2xl text-muted",
					children: [
						"Premium is a hypothesis at ",
						premium ? formatMoney(premium.priceCents) : "the operator's price",
						" per month, or ",
						premium?.starsAmount ?? "—",
						" Telegram Stars when Stars checkout is configured. It is not configured until the operator adds a bot token and webhook secret."
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/membership",
					className: `${btnClass()} mt-4`,
					children: "See plans"
				})]
			})
		})
	] })] });
}
//#endregion
export { Home as component };
