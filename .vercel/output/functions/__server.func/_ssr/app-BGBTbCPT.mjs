import { T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as btnClass, r as Panel, s as useApp } from "./chrome-A1CcI8qC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app-BGBTbCPT.js
var import_jsx_runtime = require_jsx_runtime();
function AppHome() {
	const { snapshot } = useApp();
	if (!snapshot) return null;
	const profile = snapshot.profile;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-primary",
					children: snapshot.planName
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-4xl",
					children: profile ? `Hello, ${profile.displayName}` : "Welcome"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-muted",
					children: [
						snapshot.likesRemaining,
						" likes left today, plus ",
						snapshot.bonusLikes,
						" extra. AI assists left this month: ",
						snapshot.aiRemaining === null ? "unavailable" : snapshot.aiRemaining,
						"."
					]
				})
			] }),
			profile?.moderationStatus === "review" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-card border border-warning/40 p-4 text-sm text-warning",
				children: "Your profile is in review, so it is hidden from discovery."
			}) : null,
			snapshot.emailVerified ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-card border border-warning/40 p-4 text-sm text-warning",
				children: "Your email is not verified. There is no verified-email badge, and a mailer is not connected."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Today",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/app/discover",
							className: btnClass(),
							children: "Discover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/app/likes",
							className: btnClass("ghost"),
							children: "Likes"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/app/notifications",
							className: btnClass("ghost"),
							children: [
								"Notifications (",
								snapshot.unreadNotifications,
								")"
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Practice cards",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "The deck includes labeled practice profiles so you can try discovery before other members arrive. They are not people, they do not like you back, and they are excluded from registration counts."
				})
			})
		]
	});
}
//#endregion
export { AppHome as component };
