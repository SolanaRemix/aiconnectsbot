import { _ as can, k as telegramReadiness, o as EXPECTED_BOT_USERNAME } from "./telegram-bot-BgsHq7zC.mjs";
import { i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-B_uWSiVx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/api-DdbhWj6V.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
/** A present secret is never CONNECTED or VERIFIED by itself. */
function integrationBoard(input) {
	let telegram = "NOT_CONFIGURED";
	let telegramDetail = "TELEGRAM_BOT_TOKEN and TELEGRAM_WEBHOOK_SECRET are unset. @AiConnectsBot is reserved and has not been changed.";
	if (input.telegramWebhookVerified) {
		telegram = "VERIFIED";
		telegramDetail = "Telegram confirmed the webhook URL for @AiConnectsBot.";
	} else if (input.telegramToken && input.telegramSecret && input.publicHttps) {
		telegram = "CONFIGURED";
		telegramDetail = "Secrets and an https URL exist. Register @AiConnectsBot in Admin. A key alone is not a connection.";
	} else if (input.telegramToken || input.telegramSecret) {
		telegram = "BLOCKED";
		telegramDetail = "Only part of the Telegram setup is present. Both secrets and the https URL are required.";
	}
	return [
		{
			id: "telegram",
			label: "Telegram @AiConnectsBot",
			state: telegram,
			detail: telegramDetail
		},
		{
			id: "xai",
			label: "xAI",
			state: input.xaiKey ? "CONFIGURED" : "NOT_CONFIGURED",
			detail: input.xaiKey ? "XAI_API_KEY is present. That is not a verified provider response. Use AI from a profile or message to spend a real request." : "XAI_API_KEY is absent. AI stays unavailable. No reply is invented."
		},
		{
			id: "email",
			label: "Email verification",
			state: input.emailProvider ? "CONFIGURED" : "BLOCKED",
			detail: input.emailProvider ? "An email provider is configured. Delivery still has to be tested." : "No email provider is configured. Addresses are not verified. Publication is not treated as a verified-email launch."
		},
		{
			id: "storage",
			label: "Private photo storage",
			state: input.objectStorage ? "CONFIGURED" : "BLOCKED",
			detail: input.objectStorage ? "Object storage credentials exist. Uploads are not switched until signed URLs are tested." : "Photos remain in the database. Private object storage is not configured."
		},
		{
			id: "age",
			label: "Age assurance",
			state: input.ageProvider ? "CONFIGURED" : "BLOCKED",
			detail: input.ageProvider ? "An age-assurance provider is named. A verified badge is still not issued without a provider result." : "Only a self-declared date of birth is collected. No verified-age badge is shown."
		}
	];
}
function fail(error) {
	const message = error instanceof Error ? error.message : "Something went wrong. Try again.";
	if (/syntax error|relation |column |duplicate key/i.test(message)) {
		console.error(JSON.stringify({
			level: "error",
			event: "db_error",
			message
		}));
		return {
			ok: false,
			error: "Something went wrong. Try again."
		};
	}
	return {
		ok: false,
		error: message
	};
}
async function wrap(work) {
	try {
		return {
			ok: true,
			data: await work()
		};
	} catch (error) {
		return fail(error);
	}
}
var getSite_createServerFn_handler = createServerRpc({
	id: "987eddc245ac93559f4002ceede7a69fcc4fc7525eb013f6a9c880f56b040c3c",
	name: "getSite",
	filename: "src/lib/connect/api.ts"
}, (opts) => getSite.__executeServer(opts));
var getSite = createServerFn({ method: "GET" }).handler(getSite_createServerFn_handler, async () => {
	const { getPublicSite } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return getPublicSite();
});
var trackReferral_createServerFn_handler = createServerRpc({
	id: "83b3ddf39f2c8105810515f19195503d2e3fc7b4f37c5730655eaebdf2595edc",
	name: "trackReferral",
	filename: "src/lib/connect/api.ts"
}, (opts) => trackReferral.__executeServer(opts));
var trackReferral = createServerFn({ method: "POST" }).validator((input) => ({ code: String(input?.code ?? "") })).handler(trackReferral_createServerFn_handler, async ({ data }) => {
	const { trackReferralClick } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	await trackReferralClick(data.code);
	return { ok: true };
});
var getApp_createServerFn_handler = createServerRpc({
	id: "4bfaa613b58eb82bf42f8da2e0f6a71f0218c09da31d236e9305c4dfca9a9909",
	name: "getApp",
	filename: "src/lib/connect/api.ts"
}, (opts) => getApp.__executeServer(opts));
var getApp = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getApp_createServerFn_handler, async ({ context }) => {
	const { getSnapshot } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => getSnapshot(context.userId));
});
var saveMyProfile_createServerFn_handler = createServerRpc({
	id: "7391cb87df5fcddf55d22371596da6aa1044ced9f936af6ca6227c5869f9fea3",
	name: "saveMyProfile",
	filename: "src/lib/connect/api.ts"
}, (opts) => saveMyProfile.__executeServer(opts));
var saveMyProfile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(saveMyProfile_createServerFn_handler, async ({ context, data }) => {
	const { saveProfile } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => saveProfile(context.userId, data));
});
var publishMyProfile_createServerFn_handler = createServerRpc({
	id: "805104169b45e550fb9b6750b67ffdd1f86c0df697f47b5355a71d6a1a3226fa",
	name: "publishMyProfile",
	filename: "src/lib/connect/api.ts"
}, (opts) => publishMyProfile.__executeServer(opts));
var publishMyProfile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ referralCode: input?.referralCode?.slice(0, 16) })).handler(publishMyProfile_createServerFn_handler, async ({ context, data }) => {
	const { publishProfile } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => publishProfile(context.userId, data.referralCode));
});
var uploadMyPhoto_createServerFn_handler = createServerRpc({
	id: "2a21f2b41ddeb5bab29dac99cf0ed6b9e5ba08717df933b1843d10758d92e1f0",
	name: "uploadMyPhoto",
	filename: "src/lib/connect/api.ts"
}, (opts) => uploadMyPhoto.__executeServer(opts));
var uploadMyPhoto = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ dataUrl: String(input?.dataUrl ?? "") })).handler(uploadMyPhoto_createServerFn_handler, async ({ context, data }) => {
	const { addPhoto } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => addPhoto(context.userId, data.dataUrl));
});
var deleteMyPhoto_createServerFn_handler = createServerRpc({
	id: "6244ef86fbd4755a286ef8157b3dcddd524ae966a843b00ddbc68d055adb6d2e",
	name: "deleteMyPhoto",
	filename: "src/lib/connect/api.ts"
}, (opts) => deleteMyPhoto.__executeServer(opts));
var deleteMyPhoto = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ photoId: String(input?.photoId ?? "") })).handler(deleteMyPhoto_createServerFn_handler, async ({ context, data }) => {
	const { removePhoto } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => removePhoto(context.userId, data.photoId));
});
var reorderMyPhotos_createServerFn_handler = createServerRpc({
	id: "a6948ce9c3782061c64c8a35509883099c18a6482298d8336affc2a716ad190d",
	name: "reorderMyPhotos",
	filename: "src/lib/connect/api.ts"
}, (opts) => reorderMyPhotos.__executeServer(opts));
var reorderMyPhotos = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ ids: Array.isArray(input?.ids) ? input.ids.map(String).slice(0, 4) : [] })).handler(reorderMyPhotos_createServerFn_handler, async ({ context, data }) => {
	const { reorderPhotos } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => reorderPhotos(context.userId, data.ids));
});
var getDeck_createServerFn_handler = createServerRpc({
	id: "036ef8d3aacf1a452c9e61a4440fbaf2d1d3f2109124a2d4332d33b0d02f0275",
	name: "getDeck",
	filename: "src/lib/connect/api.ts"
}, (opts) => getDeck.__executeServer(opts));
var getDeck = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getDeck_createServerFn_handler, async ({ context }) => {
	const { discover } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => discover(context.userId));
});
var getMember_createServerFn_handler = createServerRpc({
	id: "8d66e38d43bda4341a8e7eb7b71b5955d058da9bc89a63b2fbb447cab7a374cd",
	name: "getMember",
	filename: "src/lib/connect/api.ts"
}, (opts) => getMember.__executeServer(opts));
var getMember = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ userId: String(input?.userId ?? "") })).handler(getMember_createServerFn_handler, async ({ context, data }) => {
	const { getPerson } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => getPerson(context.userId, data.userId));
});
var likeMember_createServerFn_handler = createServerRpc({
	id: "4b1348b7e4050a06487a63bf585be204fd1bd16f483e94ecfd1295a4406f6f0e",
	name: "likeMember",
	filename: "src/lib/connect/api.ts"
}, (opts) => likeMember.__executeServer(opts));
var likeMember = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ userId: String(input?.userId ?? "") })).handler(likeMember_createServerFn_handler, async ({ context, data }) => {
	const { recordLike } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => recordLike(context.userId, data.userId));
});
var passMember_createServerFn_handler = createServerRpc({
	id: "58434ce6bddd43709efd30d825f7762940e9960ab2f60fc6d8978b8362902def",
	name: "passMember",
	filename: "src/lib/connect/api.ts"
}, (opts) => passMember.__executeServer(opts));
var passMember = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ userId: String(input?.userId ?? "") })).handler(passMember_createServerFn_handler, async ({ context, data }) => {
	const { recordPass } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => recordPass(context.userId, data.userId));
});
var undoAction_createServerFn_handler = createServerRpc({
	id: "e1c54e277891a4e1354bdc7d1f90372656e801690ab19029aa1ea98383abcbd1",
	name: "undoAction",
	filename: "src/lib/connect/api.ts"
}, (opts) => undoAction.__executeServer(opts));
var undoAction = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(undoAction_createServerFn_handler, async ({ context }) => {
	const { undoLast } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => undoLast(context.userId));
});
var getLikes_createServerFn_handler = createServerRpc({
	id: "e870ba1da26f8a5f64fe0f465b455f99be7d83494e7aaf60b3defbca014c64a1",
	name: "getLikes",
	filename: "src/lib/connect/api.ts"
}, (opts) => getLikes.__executeServer(opts));
var getLikes = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getLikes_createServerFn_handler, async ({ context }) => {
	const { listLikes } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => listLikes(context.userId));
});
var getMatches_createServerFn_handler = createServerRpc({
	id: "ab1ed5b42f55705c8e8257fdc79dfe602be986326776c3f3312393eb606443b1",
	name: "getMatches",
	filename: "src/lib/connect/api.ts"
}, (opts) => getMatches.__executeServer(opts));
var getMatches = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getMatches_createServerFn_handler, async ({ context }) => {
	const { listMatches } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => listMatches(context.userId));
});
var closeMatch_createServerFn_handler = createServerRpc({
	id: "fd36eb4b1cf78cb60951f164864424f05ca3eb0b948811f2c0b54dd8f93cd1ca",
	name: "closeMatch",
	filename: "src/lib/connect/api.ts"
}, (opts) => closeMatch.__executeServer(opts));
var closeMatch = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ conversationId: String(input?.conversationId ?? "") })).handler(closeMatch_createServerFn_handler, async ({ context, data }) => {
	const { unmatch } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => unmatch(context.userId, data.conversationId));
});
var getThreads_createServerFn_handler = createServerRpc({
	id: "aa4e958ff9e9ada88d2b963fd1a7edf6c19e15f248a05885808c66469bc96b83",
	name: "getThreads",
	filename: "src/lib/connect/api.ts"
}, (opts) => getThreads.__executeServer(opts));
var getThreads = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getThreads_createServerFn_handler, async ({ context }) => {
	const { listConversations } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => listConversations(context.userId));
});
var getThread_createServerFn_handler = createServerRpc({
	id: "136f85a0b468f0a1ad798929703eaa1c88fdfd5497a2df07f908c10e7713161f",
	name: "getThread",
	filename: "src/lib/connect/api.ts"
}, (opts) => getThread.__executeServer(opts));
var getThread = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ conversationId: String(input?.conversationId ?? "") })).handler(getThread_createServerFn_handler, async ({ context, data }) => {
	const { listMessages } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => listMessages(context.userId, data.conversationId));
});
var postMessage_createServerFn_handler = createServerRpc({
	id: "f94a6974c3b0cd70794bb50f71f3019209f572082321373a8788f9ba6c3a6a34",
	name: "postMessage",
	filename: "src/lib/connect/api.ts"
}, (opts) => postMessage.__executeServer(opts));
var postMessage = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	conversationId: String(input?.conversationId ?? ""),
	body: String(input?.body ?? "")
})).handler(postMessage_createServerFn_handler, async ({ context, data }) => {
	const { sendMessage } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => sendMessage(context.userId, data.conversationId, data.body));
});
var removeMessage_createServerFn_handler = createServerRpc({
	id: "f715566f3e0b753bc3d2742e355000642b2daaf8bfb687d53ed0ea0399fd9790",
	name: "removeMessage",
	filename: "src/lib/connect/api.ts"
}, (opts) => removeMessage.__executeServer(opts));
var removeMessage = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ messageId: String(input?.messageId ?? "") })).handler(removeMessage_createServerFn_handler, async ({ context, data }) => {
	const { deleteOwnMessage } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => deleteOwnMessage(context.userId, data.messageId));
});
var blockMember_createServerFn_handler = createServerRpc({
	id: "996eb8b283586de6c15148dc1113ed07bffe8e11e63b4b950fded8508b14a071",
	name: "blockMember",
	filename: "src/lib/connect/api.ts"
}, (opts) => blockMember.__executeServer(opts));
var blockMember = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ userId: String(input?.userId ?? "") })).handler(blockMember_createServerFn_handler, async ({ context, data }) => {
	const { blockUser } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => blockUser(context.userId, data.userId));
});
var reportMember_createServerFn_handler = createServerRpc({
	id: "07a18bca01f0b1db54b397858732762cf0b5784d90919d41bca5b9a03a78882e",
	name: "reportMember",
	filename: "src/lib/connect/api.ts"
}, (opts) => reportMember.__executeServer(opts));
var reportMember = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	userId: String(input?.userId ?? ""),
	reason: String(input?.reason ?? ""),
	details: String(input?.details ?? "")
})).handler(reportMember_createServerFn_handler, async ({ context, data }) => {
	const { reportUser } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => reportUser(context.userId, data.userId, data.reason, data.details));
});
var getNotes_createServerFn_handler = createServerRpc({
	id: "e8af737ee99ffdb2479d1f7186e5e58874972596b406531beaaadfbf00267426",
	name: "getNotes",
	filename: "src/lib/connect/api.ts"
}, (opts) => getNotes.__executeServer(opts));
var getNotes = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getNotes_createServerFn_handler, async ({ context }) => {
	const { listNotifications } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => listNotifications(context.userId));
});
var readNotes_createServerFn_handler = createServerRpc({
	id: "856eba44010b2cc9b003fc323cfbc53a7d148b96f05fd01cd45bd7e99e860402",
	name: "readNotes",
	filename: "src/lib/connect/api.ts"
}, (opts) => readNotes.__executeServer(opts));
var readNotes = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(readNotes_createServerFn_handler, async ({ context }) => {
	const { markNotifications } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => markNotifications(context.userId));
});
var openSupport_createServerFn_handler = createServerRpc({
	id: "314330c1d4a27fa530ebd71ec088c41e8e0e6c65910a5f72b4f387002f6e3649",
	name: "openSupport",
	filename: "src/lib/connect/api.ts"
}, (opts) => openSupport.__executeServer(opts));
var openSupport = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	subject: String(input?.subject ?? ""),
	body: String(input?.body ?? "")
})).handler(openSupport_createServerFn_handler, async ({ context, data }) => {
	const { createTicket } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => createTicket(context.userId, data.subject, data.body));
});
var appealDecision_createServerFn_handler = createServerRpc({
	id: "4d2b23b7fc3c7bc6123d865e8904178c67eb05bf75ee7b8123e3657ed4a434b6",
	name: "appealDecision",
	filename: "src/lib/connect/api.ts"
}, (opts) => appealDecision.__executeServer(opts));
var appealDecision = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ note: String(input?.note ?? "") })).handler(appealDecision_createServerFn_handler, async ({ context, data }) => {
	const { submitAppeal } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => submitAppeal(context.userId, data.note));
});
var removeAccount_createServerFn_handler = createServerRpc({
	id: "40967d1902629bf8c34048a4fef60586ca7fe201452d57b206b398d24246cf99",
	name: "removeAccount",
	filename: "src/lib/connect/api.ts"
}, (opts) => removeAccount.__executeServer(opts));
var removeAccount = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ confirm: String(input?.confirm ?? "") })).handler(removeAccount_createServerFn_handler, async ({ context, data }) => {
	const { deleteAccount } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => deleteAccount(context.userId, data.confirm));
});
var getReferral_createServerFn_handler = createServerRpc({
	id: "d28cf04803ba6a53f626508cccdce67ea6c9ab5ace1bd4fa75ca13adb232f0d8",
	name: "getReferral",
	filename: "src/lib/connect/api.ts"
}, (opts) => getReferral.__executeServer(opts));
var getReferral = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getReferral_createServerFn_handler, async ({ context }) => {
	const { referralStats } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => referralStats(context.userId));
});
var prepareTelegramLink_createServerFn_handler = createServerRpc({
	id: "3313e4f4af2505d193b1594d755672f729a536bc6f5104b47bef0e4d2abbe416",
	name: "prepareTelegramLink",
	filename: "src/lib/connect/api.ts"
}, (opts) => prepareTelegramLink.__executeServer(opts));
var prepareTelegramLink = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(prepareTelegramLink_createServerFn_handler, async ({ context }) => {
	const { createLinkCode } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => createLinkCode(context.userId));
});
var verifyTelegramLink_createServerFn_handler = createServerRpc({
	id: "4d11d1c314af32d5eecd8314f4fab06064153fa8c5caadcddb806c165332288c",
	name: "verifyTelegramLink",
	filename: "src/lib/connect/api.ts"
}, (opts) => verifyTelegramLink.__executeServer(opts));
var verifyTelegramLink = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ initData: String(input?.initData ?? "").slice(0, 4e3) })).handler(verifyTelegramLink_createServerFn_handler, async ({ context, data }) => wrap(async () => {
	const { linkTelegram } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	const { verifyTelegramInitData } = await import("./telegram-Czg2ITUH.mjs").then((n) => n.r).then((n) => n.r);
	const token = process.env.TELEGRAM_BOT_TOKEN?.trim() ?? "";
	const checked = verifyTelegramInitData(data.initData, token);
	if (!checked.ok) throw new Error(checked.error);
	await linkTelegram(context.userId, checked.user.id, checked.user.username, checked.hash);
	return { username: checked.user.username };
}));
var askAssistant_createServerFn_handler = createServerRpc({
	id: "dd3fd8d9ae4594216bdd54978bd58ca398fb31fd1fcf5498ffe22d8f4e02f7d9",
	name: "askAssistant",
	filename: "src/lib/connect/api.ts"
}, (opts) => askAssistant.__executeServer(opts));
var askAssistant = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	feature: String(input?.feature ?? ""),
	content: String(input?.content ?? "")
})).handler(askAssistant_createServerFn_handler, async ({ context, data }) => {
	try {
		const { roleOf, aiAllowance } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
		const { runAssist } = await import("./ai.server-hxWA67Zv.mjs");
		const role = await roleOf(context.userId);
		const moderator = data.feature === "moderation_assist" && can(role, "moderate");
		if (data.feature === "moderation_assist" && !moderator) return {
			ok: false,
			error: "Only moderators can use that assist."
		};
		const allowance = await aiAllowance(context.userId);
		return await runAssist({
			userId: context.userId,
			feature: data.feature,
			content: data.content,
			allowance,
			bypassAllowance: moderator
		});
	} catch (error) {
		return fail(error);
	}
});
var startStarsCheckout_createServerFn_handler = createServerRpc({
	id: "43085a641c9ab134e4ef6c2c6a4c3f4c155cee2002f74fef3a05a6f6334e6721",
	name: "startStarsCheckout",
	filename: "src/lib/connect/api.ts"
}, (opts) => startStarsCheckout.__executeServer(opts));
var startStarsCheckout = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ productId: String(input?.productId ?? "") })).handler(startStarsCheckout_createServerFn_handler, async ({ context, data }) => wrap(async () => {
	const { openInvoice } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	const invoice = await openInvoice(context.userId, data.productId);
	const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
	if (!token || !process.env.TELEGRAM_WEBHOOK_SECRET?.trim()) throw new Error("Telegram Stars is not configured. No membership was granted.");
	const response = await fetch(`https://api.telegram.org/bot${token}/createInvoiceLink`, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({
			title: invoice.title,
			description: invoice.description,
			payload: invoice.payload,
			currency: "XTR",
			prices: [{
				label: invoice.title,
				amount: invoice.amount
			}]
		}),
		signal: AbortSignal.timeout(8e3)
	});
	if (!response.ok) throw new Error("Telegram did not create an invoice. No membership was granted.");
	const body = await response.json();
	if (!body.ok || !body.result) throw new Error("Telegram did not create an invoice. No membership was granted.");
	return {
		url: body.result,
		amount: invoice.amount,
		product: invoice.title
	};
}));
var claimAdmin_createServerFn_handler = createServerRpc({
	id: "b5ceae6d4aa3d92c9a8351066d899d251d5eb1d8bf4a86c8e2ec9b46ed74f649",
	name: "claimAdmin",
	filename: "src/lib/connect/api.ts"
}, (opts) => claimAdmin.__executeServer(opts));
var claimAdmin = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ secret: String(input?.secret ?? "").slice(0, 200) })).handler(claimAdmin_createServerFn_handler, async ({ context, data }) => {
	const { claimOwner } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	return wrap(() => claimOwner(context.userId, data.secret));
});
var loadAdmin_createServerFn_handler = createServerRpc({
	id: "80e61b511b906e2e4b6f6cd3ef7bcde4caeb3bff1c02f903561d4314131196f7",
	name: "loadAdmin",
	filename: "src/lib/connect/api.ts"
}, (opts) => loadAdmin.__executeServer(opts));
var loadAdmin = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(loadAdmin_createServerFn_handler, async ({ context }) => wrap(async () => {
	const { getSnapshot, adminOverview, getPublicSite, telegramWebhookVerified } = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	const snapshot = await getSnapshot(context.userId);
	if (!snapshot.adminRole && !snapshot.canClaimOwner) throw new Error("You do not have admin access.");
	const site = await getPublicSite();
	const token = Boolean(process.env.TELEGRAM_BOT_TOKEN?.trim());
	const secret = Boolean(process.env.TELEGRAM_WEBHOOK_SECRET?.trim());
	return {
		role: snapshot.adminRole,
		canClaim: snapshot.canClaimOwner,
		bootstrapConfigured: Boolean(process.env.OPERATOR_BOOTSTRAP_SECRET?.trim()),
		expectedBot: EXPECTED_BOT_USERNAME,
		telegram: telegramReadiness({
			token,
			secret,
			publicAppUrl: site.publicAppUrl
		}),
		integrations: integrationBoard({
			telegramToken: token,
			telegramSecret: secret,
			publicHttps: /^https:\/\//i.test(site.publicAppUrl),
			telegramWebhookVerified: await telegramWebhookVerified(),
			xaiKey: Boolean(process.env.XAI_API_KEY?.trim()),
			emailProvider: Boolean(process.env.RESEND_API_KEY?.trim() || process.env.SMTP_HOST?.trim() || process.env.EMAIL_PROVIDER?.trim()),
			objectStorage: Boolean(process.env.S3_BUCKET?.trim() && (process.env.S3_SECRET_ACCESS_KEY?.trim() || process.env.AWS_SECRET_ACCESS_KEY?.trim())),
			ageProvider: Boolean(process.env.AGE_ASSURANCE_PROVIDER?.trim())
		}),
		overview: snapshot.adminRole && can(snapshot.adminRole, "view_metrics") ? await adminOverview(context.userId) : null
	};
}));
var loadAdminModule_createServerFn_handler = createServerRpc({
	id: "9245d2531315f37e6ceea3b6e184ead5e0afe1c0bc5dd2851ede46495215f1c1",
	name: "loadAdminModule",
	filename: "src/lib/connect/api.ts"
}, (opts) => loadAdminModule.__executeServer(opts));
var loadAdminModule = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	module: String(input?.module ?? ""),
	query: String(input?.query ?? "")
})).handler(loadAdminModule_createServerFn_handler, async ({ context, data }) => wrap(async () => {
	const repo = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	if (data.module === "users") return { json: JSON.stringify({ users: await repo.adminSearchUsers(context.userId, data.query || "a") }) };
	if (data.module === "cases") return { json: JSON.stringify({ cases: await repo.adminCases(context.userId) }) };
	if (data.module === "payments") return { json: JSON.stringify({ payments: await repo.adminPayments(context.userId) }) };
	if (data.module === "plans") return { json: JSON.stringify({ plans: await repo.adminPlans(context.userId) }) };
	if (data.module === "tickets") return { json: JSON.stringify({ tickets: await repo.adminTickets(context.userId) }) };
	if (data.module === "audit") return { json: JSON.stringify({ audit: await repo.adminAudit(context.userId) }) };
	if (data.module === "business") return { json: JSON.stringify({ business: await repo.adminBusiness(context.userId) }) };
	throw new Error("Unknown admin module.");
}));
var runAdminAction_createServerFn_handler = createServerRpc({
	id: "fe3a1d9b45996d8257d2a93f81affa4a6f3db33a112cd717d7f3a5da568d76bf",
	name: "runAdminAction",
	filename: "src/lib/connect/api.ts"
}, (opts) => runAdminAction.__executeServer(opts));
var runAdminAction = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(runAdminAction_createServerFn_handler, async ({ context, data }) => wrap(async () => {
	const repo = await import("./repo.server-DmjfoOXN.mjs").then((n) => n.i);
	const kind = String(data.kind ?? "");
	if (kind === "profile") {
		await repo.adminSetProfile(context.userId, String(data.userId), data.action, String(data.note ?? ""));
		return { done: true };
	}
	if (kind === "grant") {
		await repo.adminGrant(context.userId, String(data.userId), String(data.productId));
		return { done: true };
	}
	if (kind === "refund") {
		const payment = await repo.markRefunded(context.userId, String(data.paymentId));
		if (payment.provider === "telegram_stars" && payment.chargeId && payment.telegramUserId) {
			const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
			if (!token) throw new Error("The ledger was marked refunded, but Telegram is not configured to return Stars.");
			const body = await (await fetch(`https://api.telegram.org/bot${token}/refundStarPayment`, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					user_id: Number(payment.telegramUserId),
					telegram_payment_charge_id: payment.chargeId
				}),
				signal: AbortSignal.timeout(8e3)
			})).json();
			if (!body.ok) throw new Error(body.description || "Telegram refused the refund. The ledger is already marked refunded.");
		}
		return { done: true };
	}
	if (kind === "plan") {
		await repo.adminUpdatePlan(context.userId, data.plan);
		return { done: true };
	}
	if (kind === "ticket") {
		await repo.adminReplyTicket(context.userId, String(data.ticketId), String(data.note ?? ""), data.status === "closed" ? "closed" : "open");
		return { done: true };
	}
	if (kind === "role") {
		await repo.adminSetRole(context.userId, String(data.userId), data.role ? String(data.role) : null);
		return { done: true };
	}
	if (kind === "business") {
		await repo.adminSaveBusiness(context.userId, data.business);
		return { done: true };
	}
	if (kind === "sync_telegram") {
		const { syncExistingBot } = await import("./telegram-sync.server-DN3j77ZE.mjs");
		const telegram = await syncExistingBot(context.userId);
		return {
			done: telegram.ok,
			telegram
		};
	}
	if (kind === "public_url") return {
		done: true,
		url: await repo.adminSetPublicUrl(context.userId, String(data.url ?? ""))
	};
	throw new Error("Unknown admin action.");
}));
var recordPageView_createServerFn_handler = createServerRpc({
	id: "7975709287f88d21041e18c644229d94327b11420c5a4bcf1eb08d2e1cc6b58b",
	name: "recordPageView",
	filename: "src/lib/connect/api.ts"
}, (opts) => recordPageView.__executeServer(opts));
var recordPageView = createServerFn({ method: "POST" }).validator((input) => ({ path: String(input?.path ?? "").slice(0, 80) })).handler(recordPageView_createServerFn_handler, async ({ data }) => {
	const { recordPageView: record } = await import("./growth.server-B--dHqOn.mjs");
	await record(data.path);
	return { ok: true };
});
var loadGrowth_createServerFn_handler = createServerRpc({
	id: "11017f0494b8d92151c73b3482480e10bbcd459ce2025e122d6889e2328531cf",
	name: "loadGrowth",
	filename: "src/lib/connect/api.ts"
}, (opts) => loadGrowth.__executeServer(opts));
var loadGrowth = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(loadGrowth_createServerFn_handler, async ({ context }) => {
	const { growthSnapshot } = await import("./growth.server-B--dHqOn.mjs");
	return wrap(() => growthSnapshot(context.userId));
});
var runGrowthAction_createServerFn_handler = createServerRpc({
	id: "9211b707ea3acac71e7b1e93970cdf712d52c426e98ae4176c3ebf99b30c9854",
	name: "runGrowthAction",
	filename: "src/lib/connect/api.ts"
}, (opts) => runGrowthAction.__executeServer(opts));
var runGrowthAction = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(runGrowthAction_createServerFn_handler, async ({ context, data }) => wrap(async () => {
	const growth = await import("./growth.server-B--dHqOn.mjs");
	const kind = String(data.kind ?? "");
	if (kind === "generate") return {
		done: true,
		draft: await growth.generateDraft(context.userId, String(data.contentKind ?? ""), String(data.brief ?? ""), String(data.locale ?? "en"))
	};
	if (kind === "review") {
		await growth.reviewDraft(context.userId, String(data.id ?? ""), data.status === "rejected" ? "rejected" : "approved");
		return { done: true };
	}
	if (kind === "publish") return {
		done: true,
		job: await growth.publishDraft(context.userId, String(data.id ?? ""))
	};
	if (kind === "schedule") return {
		done: true,
		job: await growth.scheduleDraft(context.userId, String(data.id ?? ""), String(data.when ?? ""))
	};
	if (kind === "channel") return {
		done: true,
		channel: await growth.saveChannel(context.userId, String(data.channel ?? ""))
	};
	if (kind === "automation") {
		await growth.setAutomation(context.userId, data.enabled === true);
		return { done: true };
	}
	if (kind === "due") return {
		done: true,
		result: await growth.releaseDuePosts(context.userId)
	};
	throw new Error("Unknown growth action.");
}));
//#endregion
export { appealDecision_createServerFn_handler, askAssistant_createServerFn_handler, blockMember_createServerFn_handler, claimAdmin_createServerFn_handler, closeMatch_createServerFn_handler, deleteMyPhoto_createServerFn_handler, getApp_createServerFn_handler, getDeck_createServerFn_handler, getLikes_createServerFn_handler, getMatches_createServerFn_handler, getMember_createServerFn_handler, getNotes_createServerFn_handler, getReferral_createServerFn_handler, getSite_createServerFn_handler, getThread_createServerFn_handler, getThreads_createServerFn_handler, likeMember_createServerFn_handler, loadAdminModule_createServerFn_handler, loadAdmin_createServerFn_handler, loadGrowth_createServerFn_handler, openSupport_createServerFn_handler, passMember_createServerFn_handler, postMessage_createServerFn_handler, prepareTelegramLink_createServerFn_handler, publishMyProfile_createServerFn_handler, readNotes_createServerFn_handler, recordPageView_createServerFn_handler, removeAccount_createServerFn_handler, removeMessage_createServerFn_handler, reorderMyPhotos_createServerFn_handler, reportMember_createServerFn_handler, runAdminAction_createServerFn_handler, runGrowthAction_createServerFn_handler, saveMyProfile_createServerFn_handler, startStarsCheckout_createServerFn_handler, trackReferral_createServerFn_handler, undoAction_createServerFn_handler, uploadMyPhoto_createServerFn_handler, verifyTelegramLink_createServerFn_handler };
