import { o as __toESM } from "./_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { r as Route$2 } from "./_ssr/router-GENJwBWg.mjs";
import { D as removeMessage, S as postMessage, h as getThread, n as askAssistant } from "./_ssr/api-b-rR59kI.mjs";
import { o as btnClass } from "./_ssr/chrome-B_lymAVC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_conversationId-DoZ_a7qf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Thread() {
	const { conversationId } = Route$2.useParams();
	const [rows, setRows] = (0, import_react.useState)([]);
	const [text, setText] = (0, import_react.useState)("");
	const [draft, setDraft] = (0, import_react.useState)(null);
	async function load() {
		const result = await getThread({ data: { conversationId } });
		if (result.ok) setRows(result.data);
	}
	(0, import_react.useEffect)(() => {
		load();
		const timer = window.setInterval(() => {
			if (document.visibilityState === "visible") load();
		}, 8e3);
		return () => window.clearInterval(timer);
	}, [conversationId]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl",
				children: "Conversation"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: row.mine ? "ml-8 rounded-2xl bg-primary/15 p-3" : "mr-8 rounded-2xl bg-surface p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: row.deleted ? "Message deleted" : row.body }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted",
							children: row.mine && row.readAt ? "Read" : row.createdAt.slice(0, 16).replace("T", " ")
						}),
						row.mine && !row.deleted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-xs text-muted",
							onClick: async () => {
								await removeMessage({ data: { messageId: row.id } });
								load();
							},
							children: "Delete"
						}) : null
					]
				}, row.id))
			}),
			draft ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-card border border-accent/40 p-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-accent-2",
						children: "Draft from Grok — review before you send. It was not sent."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2",
						children: draft
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: `${btnClass("ghost")} mt-2`,
						onClick: () => {
							setText(draft);
							setDraft(null);
						},
						children: "Use this draft"
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex gap-2",
				onSubmit: async (event) => {
					event.preventDefault();
					const result = await postMessage({ data: {
						conversationId,
						body: text
					} });
					if (!result.ok) toast.error(result.error);
					else {
						setText("");
						load();
					}
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "min-h-11 flex-1 rounded-full border border-line bg-bg px-4",
					value: text,
					onChange: (event) => setText(event.target.value),
					placeholder: "Write a message"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: btnClass(),
					type: "submit",
					children: "Send"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: btnClass("ghost"),
				onClick: async () => {
					const result = await askAssistant({ data: {
						feature: "conversation_starters",
						content: "Write one respectful opener for a new match. Do not invent private facts. Keep it under 30 words."
					} });
					if (!result.ok) toast.error(result.error);
					else setDraft(result.data.text);
				},
				children: "Suggest a starter"
			})
		]
	});
}
//#endregion
export { Thread as component };
