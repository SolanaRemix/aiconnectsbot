import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as getLikes } from "./api-b-rR59kI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/likes-DATICH-6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Likes() {
	const [data, setData] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getLikes().then((result) => {
			if (result.ok) setData(result.data);
		});
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl",
				children: "Likes"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
				title: "People who liked you",
				cards: data?.incoming
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
				title: "People you liked",
				cards: data?.outgoing
			})
		]
	});
}
function List({ title, cards }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "text-xl",
		children: title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3 space-y-2",
		children: [(cards ?? []).map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/app/people/$userId",
			params: { userId: card.userId },
			className: "glass flex items-center gap-3 rounded-card p-3",
			children: [card.photos[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: card.photos[0],
				alt: "",
				className: "h-14 w-14 rounded-xl object-cover"
			}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
				card.displayName,
				", ",
				card.age,
				card.isPractice ? " · Practice" : ""
			] })]
		}, card.userId)), cards && cards.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "None yet."
		}) : null]
	})] });
}
//#endregion
export { Likes as component };
