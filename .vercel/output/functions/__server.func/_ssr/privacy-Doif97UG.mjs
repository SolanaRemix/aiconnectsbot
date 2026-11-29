import { T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/privacy-Doif97UG.js
var import_jsx_runtime = require_jsx_runtime();
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "space-y-3 text-sm leading-6 text-muted",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-4xl text-fg",
			children: "Your privacy"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Other members can see your display name, age, gender, country, city if you allow it, photos, introduction, interests, languages, and intentions. They cannot see your email, date of birth, or exact location." }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Pause discovery or hide your profile in Settings. Premium can browse without being shown." }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/privacy",
			className: "text-primary",
			children: "Full privacy policy"
		})
	]
});
//#endregion
export { SplitComponent as component };
