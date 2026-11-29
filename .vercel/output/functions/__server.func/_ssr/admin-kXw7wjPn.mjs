import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { M as runAdminAction, i as claimAdmin, v as loadAdmin, y as loadAdminModule } from "./api-EgsxENT2.mjs";
import { c as useCurrentUserState, i as RedirectToSignIn, o as btnClass } from "./chrome-A1CcI8qC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-kXw7wjPn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MODULES = [
	"users",
	"cases",
	"payments",
	"plans",
	"tickets",
	"audit",
	"business"
];
function Admin() {
	const { user, isPending } = useCurrentUserState();
	const [home, setHome] = (0, import_react.useState)(null);
	const [module, setModule] = (0, import_react.useState)("overview");
	const [payload, setPayload] = (0, import_react.useState)(null);
	const [query, setQuery] = (0, import_react.useState)("");
	const [secret, setSecret] = (0, import_react.useState)("");
	async function refresh() {
		const result = await loadAdmin();
		setHome(result);
	}
	(0, import_react.useEffect)(() => {
		if (user) refresh();
	}, [user?.id]);
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "min-h-screen bg-bg" });
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	const data = home && home.ok ? home.data : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-screen bg-bg px-4 py-6 text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-3xl",
							children: "Admin"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/app",
							className: "text-sm text-primary",
							children: "Back to app"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/admin/growth",
							className: "text-sm text-primary",
							children: "Growth"
						})
					]
				}),
				home && !home.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-danger",
					children: home.error
				}) : null,
				data?.canClaim ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "glass space-y-3 rounded-card p-4",
					onSubmit: async (event) => {
						event.preventDefault();
						const result = await claimAdmin({ data: { secret } });
						setSecret("");
						if (!result.ok) toast.error(result.error);
						else {
							toast.success("Owner access provisioned. Bootstrap will refuse the next claim.");
							refresh();
						}
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg",
							children: "Provision the owner"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "The first visitor is not an owner. Enter the one-time OPERATOR_BOOTSTRAP_SECRET from the host secret store. It is not saved in the app and it is not written to the audit log."
						}),
						data.bootstrapConfigured ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-warning",
							children: "Bootstrap is not configured. Set OPERATOR_BOOTSTRAP_SECRET on the host before this form can succeed."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "min-h-11 w-full rounded-full border border-line bg-bg px-4",
							type: "password",
							autoComplete: "off",
							value: secret,
							onChange: (event) => setSecret(event.target.value),
							placeholder: "Bootstrap secret"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: btnClass(),
							type: "submit",
							children: "Provision owner"
						})
					]
				}) : null,
				data?.role ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"Signed in as ",
						data.role,
						". Moderators cannot change prices. Support cannot read private messages. Analysts see totals only."
					]
				}) : null,
				data?.telegram ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "glass space-y-2 rounded-card p-4 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-lg",
							children: ["Existing bot @", data.expectedBot]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted",
							children: data.telegram.ready ? "Token, webhook secret, and public HTTPS URL are present. Register confirms Telegram accepted them. A key alone is not a connection." : "Not connected. Nothing is simulated."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "list-disc space-y-1 pl-5 text-muted",
							children: data.telegram.blocked.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: line }, line))
						}),
						data.role === "owner" || data.role === "super_admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicUrlForm, { onSaved: refresh }) : null,
						data.role === "owner" || data.role === "super_admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: btnClass(),
							onClick: async () => {
								const result = await runAdminAction({ data: { kind: "sync_telegram" } });
								if (!result.ok) toast.error(result.error);
								else if (!result.data.telegram?.ok) toast.error(result.data.telegram?.blocked[0] || "Telegram did not accept the registration.");
								else toast.success("Existing bot registered. Webhook confirmed.");
								refresh();
							},
							children: ["Register @", data.expectedBot]
						}) : null
					]
				}) : null,
				data?.integrations ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "glass space-y-2 rounded-card p-4 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg",
							children: "Integrations"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted",
							children: "A stored key is never shown as connected. Status changes only after a confirmed provider result."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2",
							children: data.integrations.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-2xl border border-line px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: row.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: stateClass(row.state),
										children: row.state
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted",
									children: row.detail
								})]
							}, row.id))
						})
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: btnClass(module === "overview" ? "primary" : "ghost"),
						onClick: () => setModule("overview"),
						children: "Overview"
					}), MODULES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: btnClass(module === item ? "primary" : "ghost"),
						onClick: async () => {
							setModule(item);
							const result = await loadAdminModule({ data: {
								module: item,
								query
							} });
							if (!result.ok) toast.error(result.error);
							else setPayload(JSON.parse(result.data.json));
						},
						children: item
					}, item))]
				}),
				module === "overview" && data?.overview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overview, { overview: data.overview }) : null,
				module === "users" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex gap-2",
					onSubmit: async (event) => {
						event.preventDefault();
						const result = await loadAdminModule({ data: {
							module: "users",
							query
						} });
						if (!result.ok) toast.error(result.error);
						else setPayload(JSON.parse(result.data.json));
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "min-h-11 flex-1 rounded-full border border-line bg-surface px-4",
						value: query,
						onChange: (event) => setQuery(event.target.value),
						placeholder: "Search name or email"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: btnClass(),
						type: "submit",
						children: "Search"
					})]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminTables, {
					module,
					payload,
					onDone: async () => {
						const result = await loadAdminModule({ data: {
							module,
							query
						} });
						if (result.ok) setPayload(JSON.parse(result.data.json));
						refresh();
					}
				})
			]
		})
	});
}
function stateClass(state) {
	if (state === "VERIFIED" || state === "CONNECTED" || state === "TESTED") return "text-success";
	if (state === "CONFIGURED") return "text-primary";
	if (state === "BLOCKED") return "text-danger";
	return "text-muted";
}
function PublicUrlForm({ onSaved }) {
	const [url, setUrl] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "flex flex-col gap-2 sm:flex-row",
		onSubmit: async (event) => {
			event.preventDefault();
			const result = await runAdminAction({ data: {
				kind: "public_url",
				url
			} });
			if (!result.ok) toast.error(result.error);
			else {
				toast.success("Public URL saved. It is not a webhook until you register the bot.");
				onSaved();
			}
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: "min-h-11 flex-1 rounded-full border border-line bg-bg px-4",
			value: url,
			onChange: (event) => setUrl(event.target.value),
			placeholder: "https://your-deployed-domain"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: btnClass("ghost"),
			type: "submit",
			children: "Save public URL"
		})]
	});
}
function Overview({ overview }) {
	const rows = [
		["Registrations", overview.registrations],
		["Published profiles", overview.published],
		["Active today", overview.activeToday],
		["Likes today", overview.likesToday],
		["Active matches", overview.activeMatches],
		["Messages", overview.messages],
		["Paid subscribers", overview.subscribers],
		["Expired memberships", overview.expiredMemberships],
		["Stars collected", overview.starsGross],
		["Stars refunded", overview.starsRefunded],
		["Refund count", overview.refundCount],
		["Referral conversions", overview.referralConversions],
		["AI requests this month", overview.aiRequestsMonth],
		["AI tokens this month", overview.aiTokensMonth],
		["Open cases", overview.openCases]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-3 sm:grid-cols-3",
		children: [rows.map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "glass rounded-card p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-2xl tabular-nums",
				children: String(value ?? 0)
			})]
		}, String(label))), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted sm:col-span-3",
			children: "Stars totals are gross amounts reported by Telegram. Fees and net proceeds are not estimated. Practice profiles are excluded from registrations."
		})]
	});
}
function AdminTables({ module, payload, onDone }) {
	const record = payload ?? {};
	if (module === "cases") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-3",
		children: (record.cases ?? []).map((item) => {
			const row = item;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "glass rounded-card p-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						row.display_name,
						" · ",
						row.reason || row.status
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted",
						children: row.notes
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-wrap gap-2",
						children: [
							"approve",
							"reject",
							"suspend",
							"reinstate"
						].map((action) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: btnClass("ghost"),
							onClick: () => act({
								kind: "profile",
								userId: row.target_user_id,
								action,
								note: action
							}, onDone),
							children: action
						}, action))
					})
				]
			}, row.id);
		})
	});
	if (module === "payments") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-2 text-sm",
		children: (record.payments ?? []).map((item) => {
			const row = item;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass flex items-center justify-between rounded-card p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					row.provider,
					" ",
					row.product_id,
					" ",
					row.amount,
					" ",
					row.currency,
					" ",
					row.status
				] }), row.status === "paid" || row.status === "admin_grant" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: btnClass("ghost"),
					onClick: () => act({
						kind: "refund",
						paymentId: row.id
					}, onDone),
					children: "Refund"
				}) : null]
			}, row.id);
		})
	});
	if (module === "users") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-2 text-sm",
		children: (record.users ?? []).map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass space-y-2 rounded-card p-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				row.displayName || "No profile",
				" ",
				row.email ? `· ${row.email}` : "",
				" · ",
				row.status || "no profile",
				" · ",
				row.role || "member"
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [[
					"moderator",
					"support",
					"analyst",
					"super_admin"
				].map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: btnClass("ghost"),
					onClick: () => act({
						kind: "role",
						userId: row.id,
						role
					}, onDone),
					children: role
				}, role)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: btnClass("ghost"),
					onClick: () => act({
						kind: "grant",
						userId: row.id,
						productId: "premium"
					}, onDone),
					children: "Grant Premium"
				})]
			})]
		}, row.id))
	});
	if (module === "tickets") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-2 text-sm",
		children: (record.tickets ?? []).map((item) => {
			const row = item;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "glass space-y-2 rounded-card p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: row.subject
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: row.body }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: btnClass("ghost"),
						onClick: () => act({
							kind: "ticket",
							ticketId: row.id,
							note: "Reviewed",
							status: "closed"
						}, onDone),
						children: "Close"
					})
				]
			}, row.id);
		})
	});
	if (!payload || module === "overview") return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
		className: "overflow-auto rounded-card bg-surface p-3 text-xs",
		children: JSON.stringify(payload, null, 2)
	});
}
async function act(data, onDone) {
	const result = await runAdminAction({ data });
	if (!result.ok) toast.error(result.error);
	else {
		toast.success("Saved.");
		onDone();
	}
}
//#endregion
export { Admin as component };
