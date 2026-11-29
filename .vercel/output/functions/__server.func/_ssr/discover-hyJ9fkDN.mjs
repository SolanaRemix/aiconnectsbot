import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { P as undoAction, c as getDeck } from "./api-b-rR59kI.mjs";
import { o as btnClass, s as useApp } from "./chrome-B_lymAVC.mjs";
import { t as MemberCard } from "./member-card-DJ1K0ymL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/discover-hyJ9fkDN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Discover() {
	const { snapshot, reload } = useApp();
	const [cards, setCards] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getDeck().then((result) => {
			if (result.ok) setCards(result.data);
			else setError(result.error);
		}).catch(() => setError("Discovery failed."));
	}, [snapshot?.profile?.status]);
	const card = cards?.[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl",
					children: "Discover"
				}), snapshot?.tier !== "free" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: btnClass("ghost"),
					onClick: async () => {
						const result = await undoAction();
						if (!result.ok) toast.error(result.error);
						else {
							toast.success("Last action removed.");
							const next = await getDeck();
							if (next.ok) setCards(next.data);
							reload();
						}
					},
					children: "Undo"
				}) : null]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-warning",
				children: error
			}) : null,
			!error && !card ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted",
				children: "No one else fits your preferences right now."
			}) : null,
			card ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemberCard, {
				card,
				onDone: () => {
					setCards((current) => current?.slice(1) ?? []);
					reload();
				}
			}) : null
		]
	});
}
//#endregion
export { Discover as component };
