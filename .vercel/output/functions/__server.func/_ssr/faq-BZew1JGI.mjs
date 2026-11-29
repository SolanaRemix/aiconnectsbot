import { T as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as StaticPage } from "./static-page-DwvBOVhu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/faq-BZew1JGI.js
var import_jsx_runtime = require_jsx_runtime();
var ITEMS = [
	["Is the match score real?", "There is no public compatibility percentage. Order uses shared interests, languages, intentions, and general location."],
	["Are the sample people real?", "No. Practice profiles are seeded so you can try the deck. They are labeled and cannot message you."],
	["Does AI like people for me?", "No. AI only drafts text you approve. Matching works with AI turned off."],
	["Can I pay on the website?", "Not in this version. Digital goods inside Telegram use Stars. Nothing is granted until Telegram confirms the payment."],
	["Who can see my birthday?", "Nobody. Only your age is shown."]
];
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaticPage, {
	title: "FAQ",
	lede: "Straight answers.",
	children: ITEMS.map(([question, answer]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
		className: "glass rounded-card p-4",
		open: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
			className: "cursor-pointer font-semibold",
			children: question
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-muted",
			children: answer
		})]
	}, question))
});
//#endregion
export { SplitComponent as component };
