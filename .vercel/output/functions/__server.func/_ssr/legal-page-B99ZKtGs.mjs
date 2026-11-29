import { o as __toESM } from "../_runtime.mjs";
import { S as operatorLabel } from "./telegram-bot-BgsHq7zC.mjs";
import { Q as require_react, T as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { m as getSite } from "./api-EgsxENT2.mjs";
import { a as SiteFrame } from "./chrome-A1CcI8qC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/legal-page-B99ZKtGs.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function legalDocument(id, business) {
	const operator = operatorLabel(business.legalName);
	const contact = business.supportEmail.trim() || "a support address the operator has not published yet";
	const address = business.address.trim() || "an address the operator has not published yet";
	const shared = {
		operator,
		contact,
		address,
		banner: "Draft for qualified legal review before public launch. This is not legal advice. Do not advertise the service in a jurisdiction until age-assurance, privacy, consumer, and dating-service rules for that place have been reviewed."
	};
	const docs = {
		privacy: {
			title: "Privacy Policy",
			sections: [
				{
					heading: "Who is responsible",
					paragraphs: [`${operator} operates GODS CONNECT AI. Contact: ${contact}. Address: ${address}.`]
				},
				{
					heading: "What we collect",
					paragraphs: ["Account data from Google, X, or email sign-in: name, email, and a session. Profile data you submit: display name, date of birth (used to calculate age and then hidden), gender, discovery preferences, country, city or general area, introduction, interests, languages, intentions, and photos. Usage data: likes, passes, matches, messages, blocks, reports, referrals, and support requests. Payment data from Telegram Stars: product, amount in Stars, Telegram payment identifiers, and entitlement status. We do not store card numbers or CVV. If you use an AI feature, the text you submit is sent to the configured model provider."]
				},
				{
					heading: "Why",
					paragraphs: ["To create your account, show eligible adults, deliver messages between matches, keep the community safe, provide memberships you purchase, and respond to support. Discovery ranking uses preferences you set, shared interests and languages, and general location. It does not infer race, religion, health, or politics."]
				},
				{
					heading: "Retention",
					paragraphs: ["Active profile data stays until you delete the account or the operator removes it. Payment records are kept after deletion because they are financial records. Deleted accounts are anonymized: photos, introduction, city, and message text are removed. Telegram link records are removed. A dated deletion record remains without your profile content."]
				},
				{
					heading: "Your rights",
					paragraphs: ["You can access and edit your profile, pause discovery, hide your profile, export nothing automatically in this version, and delete the account in the app. Contact the operator to raise an access or correction request. Identity verification beyond self-declared age is not configured."]
				}
			]
		},
		terms: {
			title: "Terms of Service",
			sections: [
				{
					heading: "The service",
					paragraphs: [`GODS CONNECT AI is an adult social discovery service run by ${operator}. It helps people meet for dating, friendship, or language exchange. It does not promise a match, a relationship, or anyone's conduct.`]
				},
				{
					heading: "Eligibility",
					paragraphs: ["You must be 18 or older. A date of birth and a confirmation are required. That is not a government identity check. Where the law requires stronger age assurance, the service must not launch until that process exists."]
				},
				{
					heading: "Your conduct",
					paragraphs: ["You will not harass, threaten, impersonate, scam, exploit, traffic, spam, dox, or post non-consensual or sexual content involving anyone who is under 18. Reports can pause discovery while a person reviews the case. Automated tools are not the only basis for a severe ban."]
				},
				{
					heading: "Memberships",
					paragraphs: ["Free access includes a profile, limited daily likes, matching, and messaging. Paid plans change allowances. Prices live in operator settings and can change before you pay. Inside Telegram, digital purchases use Telegram Stars. A membership starts only after a verified successful payment, not when an invoice is created."]
				}
			]
		},
		cookies: {
			title: "Cookie Policy",
			sections: [{
				heading: "What we use",
				paragraphs: ["Essential sign-in cookies keep you logged in. The live preview may also use a session token stored in session storage. Public pages also add one to a daily page-load counter. That counter stores the path and the day, not your name. We do not run advertising cookies or sell browsing profiles."]
			}, {
				heading: "How to control them",
				paragraphs: ["Blocking essential cookies will sign you out. Referral codes may be stored in session storage on this device until you publish a profile."]
			}]
		},
		guidelines: {
			title: "Community Guidelines",
			sections: [{
				heading: "Not allowed",
				paragraphs: ["Minors. Harassment. Threats. Impersonation. Scams. Requests for money. Financial exploitation. Trafficking. Non-consensual intimate content. Doxxing. Spam. Fraud. Hate or sexual content involving anyone under 18, which will be removed and reported where required."]
			}, {
				heading: "How reports work",
				paragraphs: ["Use Report on a profile. The reporter is not shown to the reported person. A human can approve, reject, suspend, or reinstate. You can appeal from Settings if your profile is rejected or suspended."]
			}]
		},
		refunds: {
			title: "Payment and Refund Policy",
			sections: [
				{
					heading: "What you are buying",
					paragraphs: ["Digital allowances: more daily discovery actions, private browsing, AI drafts, or a 24-hour visibility boost. Nothing here is a guaranteed introduction, date, or relationship."]
				},
				{
					heading: "Telegram Stars",
					paragraphs: ["Stars purchases are confirmed by Telegram's payment update. Duplicate notices do not grant a second membership. If the amount does not match the stored invoice, the payment is recorded as a mismatch and is not applied."]
				},
				{
					heading: "Refunds and cancellation",
					paragraphs: [`Ask through Support or /paysupport. An owner can mark a refund and, when Telegram supports it, request a Stars refund to the paying Telegram account. Access ends when the entitlement is refunded or its end date passes. Website card checkout is not enabled. Contact: ${contact}.`]
				}
			]
		},
		deletion: {
			title: "Account Deletion Policy",
			sections: [
				{
					heading: "How to delete",
					paragraphs: ["Open Account deletion in the app and type DELETE. A chat command cannot delete an account."]
				},
				{
					heading: "What is removed",
					paragraphs: ["Photos, introduction, location text, interests, languages, Telegram link, notifications, and the text of messages you sent. Your sign-in name and email are replaced. Sessions are revoked."]
				},
				{
					heading: "What is kept",
					paragraphs: ["Payment and refund records, a deletion timestamp, and moderation records that no longer contain your profile story. Those remain for fraud, accounting, and safety."]
				}
			]
		}
	};
	return {
		...shared,
		...docs[id]
	};
}
function LegalPage({ id }) {
	const [copy, setCopy] = (0, import_react.useState)(() => legalDocument(id, {
		legalName: "",
		supportEmail: "",
		address: ""
	}));
	(0, import_react.useEffect)(() => {
		getSite().then((site) => {
			setCopy(legalDocument(id, {
				legalName: site.legalName,
				supportEmail: site.supportEmail,
				address: site.address
			}));
		}).catch(() => void 0);
	}, [id]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl space-y-6 px-4 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-card border border-warning/40 bg-warning/10 p-4 text-sm text-warning",
				children: copy.banner
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-4xl",
				children: copy.title
			}),
			copy.sections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl",
					children: section.heading
				}), section.paragraphs.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-6 text-muted",
					children: paragraph
				}, paragraph))]
			}, section.heading))
		]
	}) });
}
//#endregion
export { LegalPage as t };
