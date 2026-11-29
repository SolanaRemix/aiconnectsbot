import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as closeMatch, u as getMatches } from "./api-b-rR59kI.mjs";
import { o as btnClass } from "./chrome-B_lymAVC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/matches-BwPRWfeK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Matches() {
	const [rows, setRows] = (0, import_react.useState)([]);
	async function load() {
		const result = await getMatches();
		return result.ok ? result.data : [];
	}
	(0, import_react.useEffect)(() => {
		load().then(setRows);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl",
				children: "Matches"
			}),
			rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted",
				children: "When someone you like likes you back, the match shows up here. Practice profiles do not match."
			}) : null,
			rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "glass flex items-center justify-between gap-3 rounded-card p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/app/messages/$conversationId",
					params: { conversationId: row.conversationId },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: row.person.displayName }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							row.person.city,
							" ",
							row.person.country
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: btnClass("ghost"),
					onClick: async () => {
						const result = await closeMatch({ data: { conversationId: row.conversationId } });
						if (!result.ok) toast.error(result.error);
						else setRows(await load());
					},
					children: "Unmatch"
				})]
			}, row.conversationId))
		]
	});
}
//#endregion
export { Matches as component };
