import { o as __toESM } from "../_runtime.mjs";
import { g as labelFor, i as GENDERS, u as REPORT_REASONS } from "./telegram-bot-ZvcjwrTv.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { _ as likeMember, k as reportMember, r as blockMember, x as passMember } from "./api-b-rR59kI.mjs";
import { o as btnClass } from "./chrome-B_lymAVC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/member-card-DJ1K0ymL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MemberCard({ card, onDone }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [reason, setReason] = (0, import_react.useState)("spam");
	const [details, setDetails] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(false);
	async function act(kind) {
		setPending(true);
		if (kind === "like") {
			const result = await likeMember({ data: { userId: card.userId } });
			setPending(false);
			if (!result.ok) {
				toast.error(result.error);
				return;
			}
			if (result.data.matched) toast.success("It's a match.");
			if (card.isPractice) toast("Practice profiles never like you back.");
			onDone?.();
			return;
		}
		const result = await passMember({ data: { userId: card.userId } });
		setPending(false);
		if (!result.ok) {
			toast.error(result.error);
			return;
		}
		onDone?.();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "glass overflow-hidden rounded-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative aspect-[3/4] max-h-[28rem] bg-surface",
				children: [card.photos[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: card.photos[0],
					alt: "",
					className: "h-full w-full object-cover"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid h-full place-items-center text-muted",
					children: "No photo"
				}), card.isPractice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "absolute left-3 top-3 rounded-full bg-bg/80 px-3 py-1 text-xs text-warning",
					children: "Practice profile — not a real member"
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-2xl",
						children: [
							card.displayName,
							", ",
							card.age
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							[card.city, card.country].filter(Boolean).join(", "),
							" · ",
							labelFor(GENDERS, card.gender)
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-fg/90",
						children: card.bio
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2 text-xs",
						children: [card.intentions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full border border-line px-2 py-1 text-primary",
							children: item
						}, item)), card.languages.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full border border-line px-2 py-1 text-muted",
							children: item
						}, item))]
					}),
					card.sharedInterests.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-accent-2",
						children: ["Shared interests: ", card.sharedInterests.join(", ")]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: btnClass("ghost"),
							disabled: pending,
							onClick: () => act("pass"),
							children: "Pass"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: btnClass(),
							disabled: pending,
							onClick: () => act("like"),
							children: "Like"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/app/people/$userId",
							params: { userId: card.userId },
							className: "text-primary",
							children: "View profile"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-muted",
							onClick: () => setOpen(true),
							children: "Report or block"
						})]
					})
				]
			}),
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-3 border-t border-line p-4",
				onSubmit: async (event) => {
					event.preventDefault();
					const result = await reportMember({ data: {
						userId: card.userId,
						reason,
						details
					} });
					if (!result.ok) toast.error(result.error);
					else {
						toast.success("Report sent. The reporter stays private.");
						setOpen(false);
					}
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: ["Reason", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: "mt-1 w-full rounded-xl border border-line bg-bg px-3 py-3",
							value: reason,
							onChange: (event) => setReason(event.target.value),
							children: REPORT_REASONS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item.id,
								children: item.label
							}, item.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: ["Details, optional", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: "mt-1 w-full rounded-xl border border-line bg-bg px-3 py-3",
							value: details,
							onChange: (event) => setDetails(event.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: btnClass(),
							type: "submit",
							children: "Send report"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: btnClass("danger"),
							type: "button",
							onClick: async () => {
								const result = await blockMember({ data: { userId: card.userId } });
								if (!result.ok) toast.error(result.error);
								else {
									toast.success("Blocked.");
									onDone?.();
								}
							},
							children: "Block"
						})]
					})
				]
			}) : null
		]
	});
}
//#endregion
export { MemberCard as t };
