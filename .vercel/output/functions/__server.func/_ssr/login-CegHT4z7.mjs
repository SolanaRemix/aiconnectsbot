import { o as __toESM } from "../_runtime.mjs";
import { t as GROK_PROVIDERS } from "./server-sTlSMgJV.mjs";
import { Q as require_react, S as Navigate, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as signIn, t as authClient } from "./client-IWHfIGH2.mjs";
import { a as SiteFrame, c as useCurrentUserState, o as btnClass } from "./chrome-A1CcI8qC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-CegHT4z7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Login() {
	const { user, isPending } = useCurrentUserState();
	const [mode, setMode] = (0, import_react.useState)("up");
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(false);
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "min-h-[50vh]" }) });
	if (user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to: "/app" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto grid min-h-[70vh] max-w-md place-items-center px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass w-full space-y-4 rounded-card p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl",
					children: "Enter GODS CONNECT"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Google, X, or email. Email delivery for verification is not connected, so the password is stored hashed and ownership of the inbox is not proven yet."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-2",
					children: GROK_PROVIDERS.map((provider) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: btnClass("ghost"),
						onClick: () => signIn(provider.providerId, { callbackURL: "/app" }),
						children: ["Continue with ", provider.label]
					}, provider.providerId))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "space-y-3",
					onSubmit: async (event) => {
						event.preventDefault();
						setError(null);
						if (password.length < 10 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
							setError("Use at least 10 characters with a letter and a number.");
							return;
						}
						setPending(true);
						const result = mode === "up" ? await authClient.signUp.email({
							email,
							password,
							name: name.trim() || email.split("@")[0] || "Member",
							callbackURL: "/app"
						}) : await authClient.signIn.email({
							email,
							password,
							callbackURL: "/app"
						});
						setPending(false);
						if (result.error) setError(result.error.message ?? "Could not sign in.");
						else window.location.assign("/app");
					},
					children: [
						mode === "up" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "w-full rounded-xl border border-line bg-bg px-3 py-3",
							placeholder: "Name",
							value: name,
							onChange: (event) => setName(event.target.value)
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "w-full rounded-xl border border-line bg-bg px-3 py-3",
							type: "email",
							required: true,
							placeholder: "Email",
							value: email,
							onChange: (event) => setEmail(event.target.value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "w-full rounded-xl border border-line bg-bg px-3 py-3",
							type: "password",
							required: true,
							placeholder: "Password",
							value: password,
							onChange: (event) => setPassword(event.target.value)
						}),
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-danger",
							children: error
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: btnClass(),
							type: "submit",
							disabled: pending,
							children: mode === "up" ? "Create account" : "Sign in with email"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "text-sm text-primary",
					onClick: () => setMode(mode === "up" ? "in" : "up"),
					children: mode === "up" ? "I already have an account" : "Create an account"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted",
					children: [
						"By continuing you agree to review the ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/terms",
							className: "text-primary",
							children: "terms"
						}),
						" and ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/privacy",
							className: "text-primary",
							children: "privacy policy"
						}),
						" before publishing a profile."
					]
				})
			]
		})
	}) });
}
//#endregion
export { Login as component };
