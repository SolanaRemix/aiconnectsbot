import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { g as getThreads } from "./api-EgsxENT2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/messages-CCTTe8I7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Threads() {
	const [rows, setRows] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		getThreads().then((result) => {
			if (result.ok) setRows(result.data);
		});
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl",
				children: "Messages"
			}),
			rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted",
				children: "Conversations open after a mutual like."
			}) : null,
			rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/app/messages/$conversationId",
				params: { conversationId: row.id },
				className: "glass block rounded-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold",
						children: row.name
					}),
					row.unread ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-2 text-primary",
						children: [row.unread, " new"]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: row.lastBody || "No messages yet"
					})
				]
			}, row.id))
		]
	});
}
//#endregion
export { Threads as component };
