import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { x as openSupport } from "./api-EgsxENT2.mjs";
import { a as SiteFrame, c as useCurrentUserState, o as btnClass } from "./chrome-A1CcI8qC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-DK_baC63.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Contact() {
	const { user, isPending } = useCurrentUserState();
	const [subject, setSubject] = (0, import_react.useState)("");
	const [body, setBody] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-xl space-y-4 px-4 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl",
				children: "Contact"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted",
				children: "Support email is whatever the operator saved in admin. Until then, signed-in members can open a ticket here. It is stored for a person to read. It is not an instant reply."
			}),
			isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-11 rounded-full bg-surface" }) : null,
			!isPending && !user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/login",
				className: btnClass(),
				children: "Sign in to write"
			}) : null,
			user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "glass space-y-3 rounded-card p-4",
				onSubmit: async (event) => {
					event.preventDefault();
					const result = await openSupport({ data: {
						subject,
						body
					} });
					if (!result.ok) toast.error(result.error);
					else {
						toast.success("Ticket saved.");
						setSubject("");
						setBody("");
					}
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "w-full rounded-xl border border-line bg-bg px-3 py-3",
						placeholder: "Subject",
						value: subject,
						onChange: (event) => setSubject(event.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: "w-full rounded-xl border border-line bg-bg px-3 py-3",
						rows: 5,
						placeholder: "What happened?",
						value: body,
						onChange: (event) => setBody(event.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: btnClass(),
						type: "submit",
						children: "Send"
					})
				]
			}) : null
		]
	}) });
}
//#endregion
export { Contact as component };
