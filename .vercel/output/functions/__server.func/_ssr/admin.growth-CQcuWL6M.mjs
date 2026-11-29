import { o as __toESM } from "../_runtime.mjs";
import { o as CONTENT_KINDS } from "./repo.server-DmjfoOXN.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { N as runGrowthAction, b as loadGrowth } from "./api-EgsxENT2.mjs";
import { c as useCurrentUserState, i as RedirectToSignIn, o as btnClass } from "./chrome-A1CcI8qC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.growth-CQcuWL6M.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function GrowthDesk() {
	const { user, isPending } = useCurrentUserState();
	const [home, setHome] = (0, import_react.useState)(null);
	const [brief, setBrief] = (0, import_react.useState)("Adults looking for language exchange in another country. No fake testimonials.");
	const [kind, setKind] = (0, import_react.useState)("telegram");
	const [channel, setChannel] = (0, import_react.useState)("");
	const [when, setWhen] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!user) return;
		loadGrowth().then((result) => {
			setHome(result);
			if (result.ok) setChannel(result.data.channel);
		});
	}, [user]);
	async function reload() {
		const result = await loadGrowth();
		setHome(result);
		if (result.ok) setChannel(result.data.channel);
	}
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "min-h-screen bg-bg" });
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	const data = home && home.ok ? home.data : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-screen bg-bg px-4 py-6 text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-5xl space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl",
						children: "Growth"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/admin",
						className: "text-sm text-primary",
						children: "Admin"
					})]
				}),
				home && !home.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-danger",
					children: home.error
				}) : null,
				data ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "glass space-y-3 rounded-card p-4 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg",
								children: "Measured"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-3 sm:grid-cols-3",
								children: Object.entries({
									"Page loads": data.measured.pageLoads,
									"Referral clicks": data.measured.referralClicks,
									"Referral profiles": data.measured.referralConversions,
									Registrations: data.measured.registrations,
									"Published profiles": data.measured.publishedProfiles,
									"Active matches": data.measured.activeMatches,
									"Star memberships": data.measured.starMemberships,
									"Stars collected": data.measured.starsGross,
									"Stars refunded": data.measured.starsRefunded,
									"AI requests": data.measured.aiRequestsMonth,
									"AI tokens": data.measured.aiTokensMonth
								}).map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "rounded-2xl border border-line px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted",
										children: label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-2xl tabular-nums",
										children: value
									})]
								}, label))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "list-disc space-y-1 pl-5 text-muted",
								children: data.unavailable.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: line }, line))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "glass space-y-2 rounded-card p-4 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg",
							children: "Social integrations"
						}), data.social.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-primary",
								children: row.state
							}),
							" · ",
							row.label,
							". ",
							row.detail
						] }, row.id))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "glass space-y-3 rounded-card p-4 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg",
								children: "Automation"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-muted",
								children: [
									"Paused by default. Publishing still needs an approved draft and an explicit send. AI: ",
									data.aiConfigured ? "key present, not a verified campaign" : "not configured — drafts will not be invented",
									"."
								]
							}),
							data.canEdit ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: btnClass(data.automationEnabled ? "primary" : "ghost"),
									onClick: () => act({
										kind: "automation",
										enabled: !data.automationEnabled
									}, reload),
									children: data.automationEnabled ? "Pause automation" : "Allow reviewed publishing"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: btnClass("ghost"),
									onClick: () => act({ kind: "due" }, reload),
									children: "Send due posts"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted",
								children: "You can view totals. Editing the studio needs an owner or super admin."
							}),
							data.canEdit ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "flex flex-col gap-2 sm:flex-row",
								onSubmit: (event) => {
									event.preventDefault();
									act({
										kind: "channel",
										channel
									}, reload);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "min-h-11 flex-1 rounded-full border border-line bg-bg px-4",
									value: channel,
									onChange: (event) => setChannel(event.target.value),
									placeholder: "@yourchannel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: btnClass("ghost"),
									type: "submit",
									children: "Save channel"
								})]
							}) : null
						]
					}),
					data.canEdit ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "glass space-y-3 rounded-card p-4 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg",
								children: "Content studio"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "space-y-2",
								onSubmit: (event) => {
									event.preventDefault();
									act({
										kind: "generate",
										contentKind: kind,
										brief,
										locale: "en"
									}, reload);
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										className: "min-h-11 w-full rounded-full border border-line bg-bg px-4",
										value: kind,
										onChange: (event) => setKind(event.target.value),
										children: CONTENT_KINDS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: item,
											children: item
										}, item))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										className: "min-h-28 w-full rounded-2xl border border-line bg-bg px-3 py-3",
										value: brief,
										onChange: (event) => setBrief(event.target.value)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: btnClass(),
										type: "submit",
										children: "Generate draft"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-muted",
								children: ["Schedule time", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "mt-1 min-h-11 w-full rounded-full border border-line bg-bg px-4",
									type: "datetime-local",
									value: when,
									onChange: (event) => setWhen(event.target.value)
								})]
							})
						]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "space-y-2",
						children: data.drafts.map((draft) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "glass space-y-2 rounded-card p-4 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-primary",
									children: [
										draft.status,
										" · ",
										draft.kind
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-lg",
									children: draft.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "whitespace-pre-wrap text-muted",
									children: draft.preview
								}),
								data.canEdit ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: btnClass("ghost"),
											onClick: () => act({
												kind: "review",
												id: draft.id,
												status: "approved"
											}, reload),
											children: "Approve"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: btnClass("ghost"),
											onClick: () => act({
												kind: "review",
												id: draft.id,
												status: "rejected"
											}, reload),
											children: "Reject"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: btnClass(),
											onClick: () => act({
												kind: "publish",
												id: draft.id
											}, reload),
											children: "Publish"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: btnClass("ghost"),
											onClick: () => act({
												kind: "schedule",
												id: draft.id,
												when
											}, reload),
											children: "Schedule"
										})
									]
								}) : null
							]
						}, draft.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "glass space-y-2 rounded-card p-4 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg",
								children: "Publishing history"
							}),
							data.jobs.map((job) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								job.status,
								" · ",
								job.target,
								" ",
								job.sentAt ?? "",
								" ",
								job.error ?? ""
							] }, job.id)),
							data.jobs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted",
								children: "No posts have been sent."
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "glass space-y-3 rounded-card p-4 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg",
								children: "Brand assets"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted",
								children: "Templates only. They do not include testimonials or member photos."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 md:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/brand/story.svg",
										className: "rounded-2xl border border-line p-3",
										children: "Story frame"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/brand/banner.svg",
										className: "rounded-2xl border border-line p-3",
										children: "Banner"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/brand/thumb.svg",
										className: "rounded-2xl border border-line p-3",
										children: "Thumbnail"
									})
								]
							})
						]
					})
				] }) : null
			]
		})
	});
}
async function act(data, onDone) {
	const result = await runGrowthAction({ data });
	if (!result.ok) toast.error(result.error);
	else {
		toast.success("Saved.");
		onDone();
	}
}
//#endregion
export { GrowthDesk as component };
