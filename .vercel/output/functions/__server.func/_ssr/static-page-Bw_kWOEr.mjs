import { T as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as SiteFrame } from "./chrome-A1CcI8qC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/static-page-Bw_kWOEr.js
var import_jsx_runtime = require_jsx_runtime();
function StaticPage({ title, lede, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl space-y-4 px-4 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-lg text-muted",
				children: lede
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4 text-sm leading-6 text-fg/90",
				children
			})
		]
	}) });
}
//#endregion
export { StaticPage as t };
