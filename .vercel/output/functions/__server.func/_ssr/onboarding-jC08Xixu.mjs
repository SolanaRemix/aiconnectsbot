import { o as __toESM } from "../_runtime.mjs";
import { a as COUNTRIES, c as GENDERS, d as INTERESTS, f as LANGUAGES, l as GEO_MODES, u as INTENTIONS } from "./telegram-bot-BgsHq7zC.mjs";
import { C as useNavigate, Q as require_react, T as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { P as saveMyProfile, R as uploadMyPhoto, T as publishMyProfile } from "./api-EgsxENT2.mjs";
import { o as btnClass, s as useApp } from "./chrome-A1CcI8qC.mjs";
import { t as compressImage } from "./images-C0jLw6G9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/onboarding-jC08Xixu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STEPS = 16;
function Onboarding() {
	const { snapshot, reload } = useApp();
	const profile = snapshot?.profile ?? null;
	const navigate = useNavigate();
	const [step, setStep] = (0, import_react.useState)(() => firstStep(profile));
	const [pending, setPending] = (0, import_react.useState)(false);
	const [adult, setAdult] = (0, import_react.useState)(profile?.adultConfirmed ?? false);
	const [name, setName] = (0, import_react.useState)(profile?.displayName ?? "");
	const [dob, setDob] = (0, import_react.useState)(profile?.dateOfBirth ?? "");
	const [gender, setGender] = (0, import_react.useState)(profile?.gender ?? "");
	const [lookingFor, setLookingFor] = (0, import_react.useState)(profile?.lookingFor ?? []);
	const [country, setCountry] = (0, import_react.useState)(profile?.country ?? "");
	const [city, setCity] = (0, import_react.useState)(profile?.city ?? "");
	const [bio, setBio] = (0, import_react.useState)(profile?.bio ?? "");
	const [interests, setInterests] = (0, import_react.useState)(profile?.interests ?? []);
	const [languages, setLanguages] = (0, import_react.useState)(profile?.languages ?? []);
	const [intentions, setIntentions] = (0, import_react.useState)(profile?.intentions ?? []);
	const [geoMode, setGeoMode] = (0, import_react.useState)(profile?.geoMode ?? "anywhere");
	const [showCity, setShowCity] = (0, import_react.useState)(profile?.showCity ?? true);
	const [policies, setPolicies] = (0, import_react.useState)(profile?.policiesAccepted ?? false);
	const [referral, setReferral] = (0, import_react.useState)(() => typeof window === "undefined" ? "" : sessionStorage.getItem("gc_ref") ?? "");
	const title = (0, import_react.useMemo)(() => [
		"",
		"Adults only",
		"Your name",
		"Date of birth",
		"Gender",
		"Who you want to meet",
		"Country",
		"City or area",
		"Photos",
		"Introduction",
		"Interests",
		"Languages",
		"Intention",
		"Distance",
		"Privacy",
		"Policies",
		"Publish"
	][step], [step]);
	async function save(partial) {
		setPending(true);
		const result = await saveMyProfile({ data: partial });
		setPending(false);
		if (!result.ok) {
			toast.error(result.error);
			return false;
		}
		await reload();
		return true;
	}
	async function next() {
		if (step === 1) {
			if (!adult) return toast.error("Confirm that you are 18 or older.");
			setStep(2);
			return;
		}
		if (step === 4) {
			if (await save({
				displayName: name,
				dateOfBirth: dob,
				gender,
				adultConfirmed: true
			})) setStep(5);
			return;
		}
		if (step === 5 && !await save({ lookingFor })) return;
		if (step === 6 && !await save({ country })) return;
		if (step === 7 && !await save({ city })) return;
		if (step === 9 && !await save({ bio })) return;
		if (step === 10 && !await save({ interests })) return;
		if (step === 11 && !await save({ languages })) return;
		if (step === 12 && !await save({ intentions })) return;
		if (step === 13 && !await save({ geoMode })) return;
		if (step === 14 && !await save({ showCity })) return;
		if (step === 15 && !await save({ acceptPolicies: policies || void 0 })) return;
		if (step < 16) setStep(step + 1);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"Step ",
					step,
					" of ",
					STEPS
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 h-1 rounded-full bg-surface",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-1 rounded-full bg-primary",
					style: { width: `${step / STEPS * 100}%` }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 text-3xl",
				children: title
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass space-y-4 rounded-card p-4",
			children: [
				step === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex min-h-11 items-start gap-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: adult,
						onChange: (event) => setAdult(event.target.checked)
					}), "I am 18 or older. A checkbox is not an identity document. Places that require stronger age checks are not launched yet."]
				}) : null,
				step === 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Display name",
					value: name,
					onChange: setName
				}) : null,
				step === 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Date of birth",
					type: "date",
					value: dob,
					onChange: setDob
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "We store this to calculate your age. Your full date of birth is never shown."
				})] }) : null,
				step === 4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choices, {
					options: GENDERS,
					value: gender ? [gender] : [],
					single: true,
					onChange: (values) => setGender(values[0] ?? "")
				}) : null,
				step === 5 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choices, {
					options: GENDERS,
					value: lookingFor,
					onChange: setLookingFor
				}) : null,
				step === 6 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: ["Country", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: "mt-1 w-full rounded-xl border border-line bg-bg px-3 py-3",
						value: country,
						onChange: (event) => setCountry(event.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Select"
						}), COUNTRIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item }, item))]
					})]
				}) : null,
				step === 7 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "City or general area",
					value: city,
					onChange: setCity
				}) : null,
				step === 8 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [profile?.photos.length ?? 0, " of 4 photos. At least one is required."]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "block w-full text-sm",
						type: "file",
						accept: "image/jpeg,image/png,image/webp",
						onChange: async (event) => {
							const file = event.target.files?.[0];
							if (!file) return;
							try {
								const dataUrl = await compressImage(file);
								const result = await uploadMyPhoto({ data: { dataUrl } });
								if (!result.ok) toast.error(result.error);
								else reload();
							} catch (error) {
								toast.error(error instanceof Error ? error.message : "Could not add that photo.");
							}
						}
					})]
				}) : null,
				step === 9 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Introduction",
					value: bio,
					onChange: setBio,
					area: true
				}) : null,
				step === 10 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipPick, {
					options: INTERESTS,
					value: interests,
					onChange: setInterests
				}) : null,
				step === 11 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipPick, {
					options: LANGUAGES,
					value: languages,
					onChange: setLanguages
				}) : null,
				step === 12 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choices, {
					options: INTENTIONS,
					value: intentions,
					onChange: setIntentions
				}) : null,
				step === 13 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choices, {
					options: GEO_MODES,
					value: [geoMode],
					single: true,
					onChange: (values) => setGeoMode(values[0] || "anywhere")
				}) : null,
				step === 14 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex min-h-11 items-center gap-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: showCity,
						onChange: (event) => setShowCity(event.target.checked)
					}), "Show my city. Your coordinates are never collected."]
				}) : null,
				step === 15 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex min-h-11 items-start gap-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: policies,
						onChange: (event) => setPolicies(event.target.checked)
					}), "I accept the privacy policy, terms, and community guidelines. They still need legal review before a public launch."]
				}) : null,
				step === 16 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 text-sm text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Publishing runs a text check. Links, payment asks, and minor-related wording go to human review instead of the deck." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Referral code, optional",
							value: referral,
							onChange: setReferral
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: btnClass(),
							disabled: pending,
							onClick: async () => {
								setPending(true);
								const result = await publishMyProfile({ data: { referralCode: referral } });
								setPending(false);
								if (!result.ok) toast.error(result.error);
								else {
									toast.success(result.data.moderationStatus === "review" ? "Published and held for review." : "Profile published.");
									await reload();
									navigate({ to: "/app" });
								}
							},
							children: "Publish profile"
						})
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [
						step > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: btnClass("ghost"),
							onClick: () => setStep(step - 1),
							children: "Back"
						}) : null,
						step < 16 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: btnClass(),
							disabled: pending,
							onClick: next,
							children: "Continue"
						}) : null,
						step === 14 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: btnClass("ghost"),
							onClick: () => setStep(15),
							children: "Skip"
						}) : null
					]
				})
			]
		})]
	});
}
function firstStep(profile) {
	if (!profile?.adultConfirmed) return 1;
	if (!profile.displayName) return 2;
	if (!profile.dateOfBirth) return 3;
	if (!profile.gender) return 4;
	if (!profile.lookingFor.length) return 5;
	if (!profile.country) return 6;
	if (!profile.city) return 7;
	if (!profile.photos.length) return 8;
	if (profile.bio.trim().length < 40) return 9;
	if (profile.interests.length < 3) return 10;
	if (!profile.languages.length) return 11;
	if (!profile.intentions.length) return 12;
	if (!profile.policiesAccepted) return 15;
	return 16;
}
function Field({ label, value, onChange, type = "text", area = false }) {
	const className = "mt-1 w-full rounded-xl border border-line bg-bg px-3 py-3";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm",
		children: [label, area ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
			className,
			rows: 5,
			value,
			onChange: (event) => onChange(event.target.value)
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className,
			type,
			value,
			onChange: (event) => onChange(event.target.value)
		})]
	});
}
function Choices({ options, value, onChange, single = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap gap-2",
		children: options.map((option) => {
			const active = value.includes(option.id);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: active ? btnClass() : btnClass("ghost"),
				onClick: () => onChange(single ? [option.id] : active ? value.filter((item) => item !== option.id) : [...value, option.id]),
				children: option.label
			}, option.id);
		})
	});
}
function ChipPick({ options, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap gap-2",
		children: options.map((option) => {
			const active = value.includes(option);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: active ? btnClass() : btnClass("ghost"),
				onClick: () => onChange(active ? value.filter((item) => item !== option) : [...value, option]),
				children: option
			}, option);
		})
	});
}
var SplitComponent = Onboarding;
//#endregion
export { SplitComponent as component };
