import { i as seoPage, n as pageJsonLd } from "./seo-D_65-8lu.mjs";
import { T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as SiteFrame, o as btnClass } from "./chrome-A1CcI8qC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/guide-nwwxJM6R.js
var import_jsx_runtime = require_jsx_runtime();
function Guide({ path }) {
	const page = seoPage(path);
	if (!page?.h1) return null;
	const jsonLd = pageJsonLd(path);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl space-y-6 px-4 py-12",
		children: [
			jsonLd ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				dangerouslySetInnerHTML: { __html: JSON.stringify(jsonLd) }
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold tracking-wide text-primary",
				children: "GODS CONNECT AI"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl leading-tight md:text-5xl",
				children: page.h1
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-lg text-muted",
				children: page.lede
			}),
			(page.sections ?? []).map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "glass space-y-3 rounded-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl",
					children: section.heading
				}), section.paragraphs.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-6 text-muted",
					children: paragraph
				}, paragraph))]
			}, section.heading)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [(page.links ?? []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: item.to,
					className: btnClass("ghost"),
					children: item.label
				}, item.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/login",
					className: btnClass(),
					children: "Create your profile"
				})]
			})
		]
	}) });
}
//#endregion
export { Guide as t };
