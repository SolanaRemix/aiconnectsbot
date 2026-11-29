import { a as getServerFnById, i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-B_uWSiVx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/api-EgsxENT2.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var getSite = createServerFn({ method: "GET" }).handler(createSsrRpc("987eddc245ac93559f4002ceede7a69fcc4fc7525eb013f6a9c880f56b040c3c"));
var trackReferral = createServerFn({ method: "POST" }).validator((input) => ({ code: String(input?.code ?? "") })).handler(createSsrRpc("83b3ddf39f2c8105810515f19195503d2e3fc7b4f37c5730655eaebdf2595edc"));
var getApp = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("4bfaa613b58eb82bf42f8da2e0f6a71f0218c09da31d236e9305c4dfca9a9909"));
var saveMyProfile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(createSsrRpc("7391cb87df5fcddf55d22371596da6aa1044ced9f936af6ca6227c5869f9fea3"));
var publishMyProfile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ referralCode: input?.referralCode?.slice(0, 16) })).handler(createSsrRpc("805104169b45e550fb9b6750b67ffdd1f86c0df697f47b5355a71d6a1a3226fa"));
var uploadMyPhoto = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ dataUrl: String(input?.dataUrl ?? "") })).handler(createSsrRpc("2a21f2b41ddeb5bab29dac99cf0ed6b9e5ba08717df933b1843d10758d92e1f0"));
var deleteMyPhoto = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ photoId: String(input?.photoId ?? "") })).handler(createSsrRpc("6244ef86fbd4755a286ef8157b3dcddd524ae966a843b00ddbc68d055adb6d2e"));
var reorderMyPhotos = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ ids: Array.isArray(input?.ids) ? input.ids.map(String).slice(0, 4) : [] })).handler(createSsrRpc("a6948ce9c3782061c64c8a35509883099c18a6482298d8336affc2a716ad190d"));
var getDeck = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("036ef8d3aacf1a452c9e61a4440fbaf2d1d3f2109124a2d4332d33b0d02f0275"));
var getMember = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ userId: String(input?.userId ?? "") })).handler(createSsrRpc("8d66e38d43bda4341a8e7eb7b71b5955d058da9bc89a63b2fbb447cab7a374cd"));
var likeMember = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ userId: String(input?.userId ?? "") })).handler(createSsrRpc("4b1348b7e4050a06487a63bf585be204fd1bd16f483e94ecfd1295a4406f6f0e"));
var passMember = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ userId: String(input?.userId ?? "") })).handler(createSsrRpc("58434ce6bddd43709efd30d825f7762940e9960ab2f60fc6d8978b8362902def"));
var undoAction = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("e1c54e277891a4e1354bdc7d1f90372656e801690ab19029aa1ea98383abcbd1"));
var getLikes = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("e870ba1da26f8a5f64fe0f465b455f99be7d83494e7aaf60b3defbca014c64a1"));
var getMatches = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("ab1ed5b42f55705c8e8257fdc79dfe602be986326776c3f3312393eb606443b1"));
var closeMatch = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ conversationId: String(input?.conversationId ?? "") })).handler(createSsrRpc("fd36eb4b1cf78cb60951f164864424f05ca3eb0b948811f2c0b54dd8f93cd1ca"));
var getThreads = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("aa4e958ff9e9ada88d2b963fd1a7edf6c19e15f248a05885808c66469bc96b83"));
var getThread = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ conversationId: String(input?.conversationId ?? "") })).handler(createSsrRpc("136f85a0b468f0a1ad798929703eaa1c88fdfd5497a2df07f908c10e7713161f"));
var postMessage = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	conversationId: String(input?.conversationId ?? ""),
	body: String(input?.body ?? "")
})).handler(createSsrRpc("f94a6974c3b0cd70794bb50f71f3019209f572082321373a8788f9ba6c3a6a34"));
var removeMessage = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ messageId: String(input?.messageId ?? "") })).handler(createSsrRpc("f715566f3e0b753bc3d2742e355000642b2daaf8bfb687d53ed0ea0399fd9790"));
var blockMember = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ userId: String(input?.userId ?? "") })).handler(createSsrRpc("996eb8b283586de6c15148dc1113ed07bffe8e11e63b4b950fded8508b14a071"));
var reportMember = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	userId: String(input?.userId ?? ""),
	reason: String(input?.reason ?? ""),
	details: String(input?.details ?? "")
})).handler(createSsrRpc("07a18bca01f0b1db54b397858732762cf0b5784d90919d41bca5b9a03a78882e"));
var getNotes = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("e8af737ee99ffdb2479d1f7186e5e58874972596b406531beaaadfbf00267426"));
var readNotes = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("856eba44010b2cc9b003fc323cfbc53a7d148b96f05fd01cd45bd7e99e860402"));
var openSupport = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	subject: String(input?.subject ?? ""),
	body: String(input?.body ?? "")
})).handler(createSsrRpc("314330c1d4a27fa530ebd71ec088c41e8e0e6c65910a5f72b4f387002f6e3649"));
var appealDecision = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ note: String(input?.note ?? "") })).handler(createSsrRpc("4d2b23b7fc3c7bc6123d865e8904178c67eb05bf75ee7b8123e3657ed4a434b6"));
var removeAccount = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ confirm: String(input?.confirm ?? "") })).handler(createSsrRpc("40967d1902629bf8c34048a4fef60586ca7fe201452d57b206b398d24246cf99"));
var getReferral = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("d28cf04803ba6a53f626508cccdce67ea6c9ab5ace1bd4fa75ca13adb232f0d8"));
var prepareTelegramLink = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("3313e4f4af2505d193b1594d755672f729a536bc6f5104b47bef0e4d2abbe416"));
var verifyTelegramLink = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ initData: String(input?.initData ?? "").slice(0, 4e3) })).handler(createSsrRpc("4d11d1c314af32d5eecd8314f4fab06064153fa8c5caadcddb806c165332288c"));
var askAssistant = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	feature: String(input?.feature ?? ""),
	content: String(input?.content ?? "")
})).handler(createSsrRpc("dd3fd8d9ae4594216bdd54978bd58ca398fb31fd1fcf5498ffe22d8f4e02f7d9"));
var startStarsCheckout = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ productId: String(input?.productId ?? "") })).handler(createSsrRpc("43085a641c9ab134e4ef6c2c6a4c3f4c155cee2002f74fef3a05a6f6334e6721"));
var claimAdmin = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({ secret: String(input?.secret ?? "").slice(0, 200) })).handler(createSsrRpc("b5ceae6d4aa3d92c9a8351066d899d251d5eb1d8bf4a86c8e2ec9b46ed74f649"));
var loadAdmin = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("80e61b511b906e2e4b6f6cd3ef7bcde4caeb3bff1c02f903561d4314131196f7"));
var loadAdminModule = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	module: String(input?.module ?? ""),
	query: String(input?.query ?? "")
})).handler(createSsrRpc("9245d2531315f37e6ceea3b6e184ead5e0afe1c0bc5dd2851ede46495215f1c1"));
var runAdminAction = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(createSsrRpc("fe3a1d9b45996d8257d2a93f81affa4a6f3db33a112cd717d7f3a5da568d76bf"));
var recordPageView = createServerFn({ method: "POST" }).validator((input) => ({ path: String(input?.path ?? "").slice(0, 80) })).handler(createSsrRpc("7975709287f88d21041e18c644229d94327b11420c5a4bcf1eb08d2e1cc6b58b"));
var loadGrowth = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("11017f0494b8d92151c73b3482480e10bbcd459ce2025e122d6889e2328531cf"));
var runGrowthAction = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input ?? {}).handler(createSsrRpc("9211b707ea3acac71e7b1e93970cdf712d52c426e98ae4176c3ebf99b30c9854"));
//#endregion
export { reorderMyPhotos as A, postMessage as C, recordPageView as D, readNotes as E, startStarsCheckout as F, trackReferral as I, undoAction as L, runAdminAction as M, runGrowthAction as N, removeAccount as O, saveMyProfile as P, uploadMyPhoto as R, passMember as S, publishMyProfile as T, likeMember as _, closeMatch as a, loadGrowth as b, getDeck as c, getMember as d, getNotes as f, getThreads as g, getThread as h, claimAdmin as i, reportMember as j, removeMessage as k, getLikes as l, getSite as m, askAssistant as n, deleteMyPhoto as o, getReferral as p, blockMember as r, getApp as s, appealDecision as t, getMatches as u, loadAdmin as v, prepareTelegramLink as w, openSupport as x, loadAdminModule as y, verifyTelegramLink as z };
