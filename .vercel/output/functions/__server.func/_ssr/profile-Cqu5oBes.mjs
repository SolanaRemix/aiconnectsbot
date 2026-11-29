import { o as __toESM } from "../_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { A as reorderMyPhotos, P as saveMyProfile, R as uploadMyPhoto, n as askAssistant, o as deleteMyPhoto } from "./api-EgsxENT2.mjs";
import { o as btnClass, s as useApp } from "./chrome-A1CcI8qC.mjs";
import { t as compressImage } from "./images-C0jLw6G9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-Cqu5oBes.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Profile() {
	const { snapshot, reload } = useApp();
	const profile = snapshot?.profile;
	const [bio, setBio] = (0, import_react.useState)(profile?.bio ?? "");
	const [draft, setDraft] = (0, import_react.useState)(null);
	if (!profile) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/app/onboarding",
		className: btnClass(),
		children: "Create your profile"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl",
				children: profile.displayName
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: profile.moderationStatus === "approved" ? "Visible when discovery is on." : `Moderation: ${profile.moderationStatus}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-2",
				children: profile.photos.map((photo, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: photo.dataUrl,
						alt: "",
						className: "aspect-square w-full rounded-card object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: index === 0,
							onClick: async () => {
								const ids = profile.photos.map((item) => item.id);
								[ids[index - 1], ids[index]] = [ids[index], ids[index - 1]];
								await reorderMyPhotos({ data: { ids } });
								reload();
							},
							children: "Earlier"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-danger",
							onClick: async () => {
								await deleteMyPhoto({ data: { photoId: photo.id } });
								reload();
							},
							children: "Remove"
						})]
					})]
				}, photo.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "file",
				accept: "image/jpeg,image/png,image/webp",
				onChange: async (event) => {
					const file = event.target.files?.[0];
					if (!file) return;
					const dataUrl = await compressImage(file);
					const result = await uploadMyPhoto({ data: { dataUrl } });
					if (!result.ok) toast.error(result.error);
					else reload();
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				className: "w-full rounded-xl border border-line bg-bg px-3 py-3",
				rows: 5,
				value: bio,
				onChange: (event) => setBio(event.target.value)
			}),
			draft ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-card border border-accent/40 p-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-accent-2",
						children: "Draft from Grok — nothing is published until you save."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2",
						children: draft
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: btnClass("ghost"),
						onClick: () => {
							setBio(draft);
							setDraft(null);
						},
						children: "Use this draft"
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: btnClass(),
					onClick: async () => {
						const result = await saveMyProfile({ data: { bio } });
						if (!result.ok) toast.error(result.error);
						else {
							toast.success("Saved.");
							reload();
						}
					},
					children: "Save introduction"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: btnClass("ghost"),
					onClick: async () => {
						const result = await askAssistant({ data: {
							feature: "improve_intro",
							content: bio || profile.bio
						} });
						if (!result.ok) toast.error(result.error);
						else setDraft(result.data.text);
					},
					children: "Improve with Grok"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-3 text-sm text-primary",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/app/settings",
						children: "Settings"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/app/premium",
						children: "Premium"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/app/vip",
						children: "VIP"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/app/referral",
						children: "Referral"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/app/privacy",
						children: "Privacy"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/app/support",
						children: "Support"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/app/delete",
						children: "Delete account"
					}),
					snapshot?.adminRole || snapshot?.canClaimOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/admin",
						children: "Admin"
					}) : null
				]
			})
		]
	});
}
//#endregion
export { Profile as component };
