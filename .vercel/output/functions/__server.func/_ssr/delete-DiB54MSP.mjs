import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { E as removeAccount } from "./api-b-rR59kI.mjs";
import { i as signOut } from "./client-IWHfIGH2.mjs";
import { o as btnClass } from "./chrome-B_lymAVC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/delete-DiB54MSP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DeleteAccount() {
	const [confirm, setConfirm] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "space-y-3",
		onSubmit: async (event) => {
			event.preventDefault();
			const result = await removeAccount({ data: { confirm } });
			if (!result.ok) toast.error(result.error);
			else {
				toast.success("Account deleted.");
				await signOut("/");
			}
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl",
				children: "Delete account"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Photos, introduction, location, and the text of your messages are removed. Payment records stay. Type DELETE to confirm."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: "w-full rounded-xl border border-line bg-bg px-3 py-3",
				value: confirm,
				onChange: (event) => setConfirm(event.target.value)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: btnClass("danger"),
				type: "submit",
				children: "Delete my account"
			})
		]
	});
}
//#endregion
export { DeleteAccount as component };
