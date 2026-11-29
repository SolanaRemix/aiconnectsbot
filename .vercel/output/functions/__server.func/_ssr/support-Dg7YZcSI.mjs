import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { b as openSupport } from "./api-b-rR59kI.mjs";
import { o as btnClass } from "./chrome-B_lymAVC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/support-Dg7YZcSI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Support() {
	const [subject, setSubject] = (0, import_react.useState)("");
	const [body, setBody] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "space-y-3",
		onSubmit: async (event) => {
			event.preventDefault();
			const result = await openSupport({ data: {
				subject,
				body
			} });
			if (!result.ok) toast.error(result.error);
			else {
				toast.success("Ticket saved for a person to read.");
				setSubject("");
				setBody("");
			}
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl",
				children: "Support"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: "w-full rounded-xl border border-line bg-bg px-3 py-3",
				placeholder: "Subject",
				value: subject,
				onChange: (event) => setSubject(event.target.value)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				className: "w-full rounded-xl border border-line bg-bg px-3 py-3",
				rows: 6,
				placeholder: "What do you need?",
				value: body,
				onChange: (event) => setBody(event.target.value)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: btnClass(),
				type: "submit",
				children: "Send ticket"
			})
		]
	});
}
//#endregion
export { Support as component };
