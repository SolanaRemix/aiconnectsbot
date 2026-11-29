import { o as __toESM } from "../_runtime.mjs";
import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { L as string, N as number, P as object, R as union, j as literal } from "../_libs/@better-auth/core+[...].mjs";
import { i as getSql, t as dbSource } from "./db-BnGWrjjb.mjs";
import { n as auth } from "./server-D0BEZrjj.mjs";
import { t as createTicket } from "./repo.server-BuRh0Wkk.mjs";
import { t as telegramApi } from "./telegram-api.server-BzC0IQyE.mjs";
import { t as safeEqual } from "./telegram-DjbyQVcN.mjs";
import { Q as require_react, T as require_jsx_runtime, _ as Outlet, b as createRootRoute, f as Scripts, g as createRouter, p as HeadContent, v as lazyRouteComponent, w as useRouter, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TriangleAlert } from "../_libs/lucide-react.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-GENJwBWg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 bg-bg px-6 text-center text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-danger",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-muted",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-C5nQZPib.css";
var Route$40 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "GODS CONNECT AI" },
			{
				name: "description",
				content: "An international social discovery app for dating, friendship, and language exchange. Adults only."
			},
			{
				name: "theme-color",
				content: "#080B16"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Syne:wght@700;800&display=swap"
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "sitemap",
				href: "/sitemap.xml"
			}
		]
	}),
	component: RootDocument,
	notFoundComponent: NotFound
});
function NotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-screen max-w-lg flex-col justify-center gap-3 px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-primary",
				children: "404"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl text-fg",
				children: "That page is not on GODS CONNECT."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "/",
				className: "text-primary",
				children: "Back home"
			})
		]
	});
}
function RootDocument() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "dark",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, { theme: "dark" })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
var $$splitComponentImporter$33 = () => import("./routes-DRuN37M3.mjs");
var Route$39 = createFileRoute("/")({
	component: lazyRouteComponent($$splitComponentImporter$33, "component"),
	head: () => ({ meta: [{ title: "GODS CONNECT AI — Real people. Real connections." }, {
		name: "description",
		content: "Meet adults for dating, friendship, and language exchange. Matching works without AI. Memberships never promise a relationship."
	}] })
});
var $$splitComponentImporter$32 = () => import("./about-83E-9M05.mjs");
var Route$38 = createFileRoute("/about")({ component: lazyRouteComponent($$splitComponentImporter$32, "component") });
var $$splitComponentImporter$31 = () => import("./admin-BZfWkHOV.mjs");
var Route$37 = createFileRoute("/admin")({ component: lazyRouteComponent($$splitComponentImporter$31, "component") });
var $$splitComponentImporter$30 = () => import("./route-C5OsU0F8.mjs");
var Route$36 = createFileRoute("/app")({ component: lazyRouteComponent($$splitComponentImporter$30, "component") });
var $$splitComponentImporter$29 = () => import("./contact-DG2k4YAO.mjs");
var Route$35 = createFileRoute("/contact")({ component: lazyRouteComponent($$splitComponentImporter$29, "component") });
var $$splitComponentImporter$28 = () => import("./cookies-gsxKSVbx.mjs");
var Route$34 = createFileRoute("/cookies")({ component: lazyRouteComponent($$splitComponentImporter$28, "component") });
var $$splitComponentImporter$27 = () => import("./deletion-DahjG_Jn.mjs");
var Route$33 = createFileRoute("/deletion")({ component: lazyRouteComponent($$splitComponentImporter$27, "component") });
var $$splitComponentImporter$26 = () => import("./faq-BZew1JGI.mjs");
var Route$32 = createFileRoute("/faq")({ component: lazyRouteComponent($$splitComponentImporter$26, "component") });
var $$splitComponentImporter$25 = () => import("./guidelines-DExAhqm6.mjs");
var Route$31 = createFileRoute("/guidelines")({ component: lazyRouteComponent($$splitComponentImporter$25, "component") });
var $$splitComponentImporter$24 = () => import("./how-it-works-CtQAKZXU.mjs");
var Route$30 = createFileRoute("/how-it-works")({ component: lazyRouteComponent($$splitComponentImporter$24, "component") });
var $$splitComponentImporter$23 = () => import("./login-DbbNkWVN.mjs");
var Route$29 = createFileRoute("/login")({
	component: lazyRouteComponent($$splitComponentImporter$23, "component"),
	head: () => ({ meta: [{ title: "Sign in — GODS CONNECT AI" }] })
});
var $$splitComponentImporter$22 = () => import("./membership-CYDcQCPu.mjs");
var Route$28 = createFileRoute("/membership")({
	component: lazyRouteComponent($$splitComponentImporter$22, "component"),
	head: () => ({ meta: [{ title: "Membership — GODS CONNECT AI" }] })
});
var $$splitComponentImporter$21 = () => import("./privacy-pUh5NTOI.mjs");
var Route$27 = createFileRoute("/privacy")({ component: lazyRouteComponent($$splitComponentImporter$21, "component") });
var $$splitComponentImporter$20 = () => import("./refunds-CZHcAn7N.mjs");
var Route$26 = createFileRoute("/refunds")({ component: lazyRouteComponent($$splitComponentImporter$20, "component") });
var Route$25 = createFileRoute("/robots.txt")({ server: { handlers: { GET: ({ request }) => {
	const body = `User-agent: *\nAllow: /\nDisallow: /app\nDisallow: /admin\nDisallow: /api\nDisallow: /r\n\nSitemap: ${new URL(request.url).origin}/sitemap.xml\n`;
	return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
} } } });
var $$splitComponentImporter$19 = () => import("./safety-Dcl24iaC.mjs");
var Route$24 = createFileRoute("/safety")({ component: lazyRouteComponent($$splitComponentImporter$19, "component") });
var PATHS = [
	"/",
	"/how-it-works",
	"/safety",
	"/about",
	"/membership",
	"/faq",
	"/contact",
	"/privacy",
	"/terms",
	"/cookies",
	"/guidelines",
	"/refunds",
	"/deletion"
];
var Route$23 = createFileRoute("/sitemap.xml")({ server: { handlers: { GET: ({ request }) => {
	const origin = new URL(request.url).origin;
	const body = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${PATHS.map((path) => `<url><loc>${origin}${path}</loc></url>`).join("")}</urlset>`;
	return new Response(body, { headers: { "content-type": "application/xml" } });
} } } });
var $$splitComponentImporter$18 = () => import("./terms-BAmNtbVk.mjs");
var Route$22 = createFileRoute("/terms")({ component: lazyRouteComponent($$splitComponentImporter$18, "component") });
var $$splitComponentImporter$17 = () => import("./app-Bgp_aGhi.mjs");
var Route$21 = createFileRoute("/app/")({ component: lazyRouteComponent($$splitComponentImporter$17, "component") });
var $$splitComponentImporter$16 = () => import("./delete-DiB54MSP.mjs");
var Route$20 = createFileRoute("/app/delete")({ component: lazyRouteComponent($$splitComponentImporter$16, "component") });
var $$splitComponentImporter$15 = () => import("./discover-hyJ9fkDN.mjs");
var Route$19 = createFileRoute("/app/discover")({ component: lazyRouteComponent($$splitComponentImporter$15, "component") });
var $$splitComponentImporter$14 = () => import("./likes-DATICH-6.mjs");
var Route$18 = createFileRoute("/app/likes")({ component: lazyRouteComponent($$splitComponentImporter$14, "component") });
var $$splitComponentImporter$13 = () => import("./matches-BwPRWfeK.mjs");
var Route$17 = createFileRoute("/app/matches")({ component: lazyRouteComponent($$splitComponentImporter$13, "component") });
var $$splitComponentImporter$12 = () => import("./notifications-CTb26oIl.mjs");
var Route$16 = createFileRoute("/app/notifications")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var $$splitComponentImporter$11 = () => import("./onboarding-ELEC5sEx.mjs");
var Route$15 = createFileRoute("/app/onboarding")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("./premium-CkIz6Obs.mjs");
var Route$14 = createFileRoute("/app/premium")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./privacy-Doif97UG.mjs");
var Route$13 = createFileRoute("/app/privacy")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./profile-bBa30uKS.mjs");
var Route$12 = createFileRoute("/app/profile")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./referral-B68oQXU1.mjs");
var Route$11 = createFileRoute("/app/referral")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./settings-D6N_g4hs.mjs");
var Route$10 = createFileRoute("/app/settings")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./support-Dg7YZcSI.mjs");
var Route$9 = createFileRoute("/app/support")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./vip-Bx95-2CU.mjs");
var Route$8 = createFileRoute("/app/vip")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("../_code-CEZOVG_K.mjs");
var Route$7 = createFileRoute("/r/$code")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var Route$6 = createFileRoute("/api/auth/$")({ server: { handlers: {
	GET: ({ request }) => auth.handler(request),
	POST: ({ request }) => auth.handler(request)
} } });
var Route$5 = createFileRoute("/api/v1/health")({ server: { handlers: { GET: () => Response.json({
	ok: true,
	service: "gods-connect"
}) } } });
var Route$4 = createFileRoute("/api/v1/ready")({ server: { handlers: { GET: async () => {
	try {
		await (await getSql())`select 1 as ok`;
		return Response.json({
			ok: true,
			database: dbSource === "neon" ? "postgres" : "preview"
		});
	} catch {
		return Response.json({ ok: false }, { status: 503 });
	}
} } } });
var $$splitComponentImporter$2 = () => import("./messages-DdoafSxf.mjs");
var Route$3 = createFileRoute("/app/messages/")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("../_conversationId-DoZ_a7qf.mjs");
var Route$2 = createFileRoute("/app/messages/$conversationId")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("../_userId-BfC5yzG3.mjs");
var Route$1 = createFileRoute("/app/people/$userId")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
async function telegramRequest(method, body) {
	const result = await telegramApi(method, body);
	if (!result.ok && result.description !== "Telegram is not configured.") console.error(JSON.stringify({
		level: "error",
		event: "telegram_reply_failed",
		method
	}));
}
async function handleTelegramUpdate(update) {
	const { precheckout, applyPayment, consumeLinkCode, findUserByTelegram, getPublicSite } = await import("./repo.server-BuRh0Wkk.mjs").then((n) => n.i);
	const appUrl = (await getPublicSite()).publicAppUrl || "";
	const message = update.message;
	const pre = update.pre_checkout_query;
	if (pre?.id) {
		const decision = await precheckout(String(pre.invoice_payload ?? ""), Number(pre.total_amount ?? 0), String(pre.currency ?? ""));
		await telegramRequest("answerPreCheckoutQuery", {
			pre_checkout_query_id: pre.id,
			ok: decision.ok,
			error_message: decision.ok ? void 0 : decision.error
		});
		return;
	}
	const chatId = message?.chat?.id;
	const fromId = message?.from?.id ? String(message.from.id) : "";
	if (!chatId) return;
	if (message?.successful_payment) {
		const payment = message.successful_payment;
		const result = await applyPayment({
			payload: String(payment.invoice_payload ?? ""),
			amount: Number(payment.total_amount ?? 0),
			currency: String(payment.currency ?? ""),
			chargeId: String(payment.telegram_payment_charge_id ?? ""),
			telegramUserId: fromId
		});
		await telegramRequest("sendMessage", {
			chat_id: chatId,
			text: result === "granted" ? "Payment received. The membership or boost is active in GODS CONNECT. This does not guarantee a match." : result === "duplicate" ? "That payment was already recorded." : "Payment received but it did not match an open invoice. It was not applied. Contact support with /paysupport."
		});
		return;
	}
	const text = message?.text?.trim() ?? "";
	const [commandRaw, arg] = text.split(/\s+/, 2);
	const command = commandRaw.split("@")[0]?.toLowerCase() ?? "";
	const linked = fromId ? await findUserByTelegram(fromId) : null;
	const lines = {
		"/start": "GODS CONNECT AI helps adults find dating, friendship, and language exchange. Open the app to create your profile. Practice cards are labeled and are not real members.",
		"/help": "Commands: /app /profile /discover /matches /likes /settings /premium /referral /privacy /terms /support /report /paysupport /deleteaccount",
		"/app": appUrl ? `Open the app: ${appUrl}/app` : "Open GODS CONNECT from the website once the operator sets the public URL.",
		"/profile": "Profiles are edited in the app. A date of birth is stored privately and never shown in full.",
		"/discover": "Discovery only shows eligible, visible adults. It works without AI.",
		"/matches": "A match is created only after both people like each other.",
		"/likes": "Daily likes depend on your membership. Prices are set by the operator.",
		"/settings": "Pause discovery, hide your profile, or manage privacy inside the app.",
		"/premium": "Premium and VIP are digital access passes. They do not guarantee matches or relationships.",
		"/referral": "Share your code from the app. Rewards, if any, are configured by the operator and skip duplicate accounts.",
		"/privacy": appUrl ? `Privacy policy: ${appUrl}/privacy` : "Read the privacy policy on the GODS CONNECT website.",
		"/terms": appUrl ? `Terms: ${appUrl}/terms` : "Read the terms on the GODS CONNECT website.",
		"/support": "Use /support plus a short note after your account is linked, or open Support in the app.",
		"/report": "Report someone from their profile inside the app. Do not put private details in this chat.",
		"/paysupport": "For a Stars purchase, open Support in the app and include the payment time. Refunds are reviewed. They are not automatic.",
		"/deleteaccount": "Deletion is confirmed inside the app, not from this chat, so someone else cannot delete your account."
	};
	if (command === "/start" && arg?.startsWith("link_")) {
		const linkedResult = await consumeLinkCode(arg.slice(5), fromId, message?.from?.username ?? null);
		await telegramRequest("sendMessage", {
			chat_id: chatId,
			text: linkedResult.ok ? "Telegram is linked to your GODS CONNECT account." : linkedResult.error
		});
		return;
	}
	if (command === "/start" && arg?.startsWith("ref_")) {
		await telegramRequest("sendMessage", {
			chat_id: chatId,
			text: appUrl ? `Create your account, then this referral will be waiting: ${appUrl}/r/${arg.slice(4)}` : `Referral code: ${arg.slice(4)}. Enter it when you publish your profile.`
		});
		return;
	}
	if (command === "/link" && arg) {
		const linkedResult = await consumeLinkCode(arg, fromId, message?.from?.username ?? null);
		await telegramRequest("sendMessage", {
			chat_id: chatId,
			text: linkedResult.ok ? "Telegram is linked to your GODS CONNECT account." : linkedResult.error
		});
		return;
	}
	if (command === "/premium" && linked) {
		await telegramRequest("sendMessage", {
			chat_id: chatId,
			text: `${lines["/premium"]} Checkout stays inside Telegram Stars from the Premium screen. You are linked${message?.from?.username ? ` as @${message.from.username}` : ""}.`
		});
		return;
	}
	if (command === "/support" && linked && arg) {
		await createTicket(linked, "Telegram support", text.slice(0, 2e3));
		await telegramRequest("sendMessage", {
			chat_id: chatId,
			text: "Support request saved. A person will review it. This chat is not a live agent."
		});
		return;
	}
	await telegramRequest("sendMessage", {
		chat_id: chatId,
		text: lines[command] ?? "Use /help to see commands. GODS CONNECT will not message you unless you start the bot or opt in."
	});
}
async function receiveTelegramWebhook(request) {
	const secret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim() ?? "";
	if (!secret || !process.env.TELEGRAM_BOT_TOKEN?.trim()) return Response.json({
		ok: false,
		error: "Telegram webhook is not configured."
	}, { status: 503 });
	const header = request.headers.get("x-telegram-bot-api-secret-token") ?? "";
	if (!safeEqual(header, secret)) {
		console.error(JSON.stringify({
			level: "error",
			event: "telegram_webhook_rejected"
		}));
		return Response.json({ ok: false }, { status: 401 });
	}
	let update;
	try {
		update = await request.json();
	} catch {
		return Response.json({ ok: false }, { status: 400 });
	}
	const updateId = String(update.update_id ?? "");
	if (!/^\d+$/.test(updateId)) return Response.json({ ok: false }, { status: 400 });
	const sql = await getSql();
	if ((await sql`select status from telegram_updates where update_id = ${updateId}`)[0]?.status === "ok") return Response.json({
		ok: true,
		duplicate: true
	});
	try {
		await handleTelegramUpdate(update);
		await sql`
      insert into telegram_updates (update_id, status) values (${updateId}, 'ok')
      on conflict (update_id) do update set status = 'ok', error = null, processed_at = now()
    `;
		return Response.json({ ok: true });
	} catch (error) {
		const message = error instanceof Error ? error.message : "failed";
		console.error(JSON.stringify({
			level: "error",
			event: "telegram_webhook_failed",
			updateId,
			message
		}));
		await sql`
      insert into telegram_updates (update_id, status, error) values (${updateId}, 'error', ${message.slice(0, 300)})
      on conflict (update_id) do update set status = 'error', error = excluded.error, processed_at = now()
    `;
		return Response.json({ ok: false }, { status: 500 });
	}
}
var Route = createFileRoute("/api/v1/telegram/webhook")({ server: { handlers: { POST: ({ request }) => receiveTelegramWebhook(request) } } });
var IndexRoute = Route$39.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$40
});
var AboutRoute = Route$38.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$40
});
var AdminRoute = Route$37.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$40
});
var AppRouteRoute = Route$36.update({
	id: "/app",
	path: "/app",
	getParentRoute: () => Route$40
});
var ContactRoute = Route$35.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$40
});
var CookiesRoute = Route$34.update({
	id: "/cookies",
	path: "/cookies",
	getParentRoute: () => Route$40
});
var DeletionRoute = Route$33.update({
	id: "/deletion",
	path: "/deletion",
	getParentRoute: () => Route$40
});
var FaqRoute = Route$32.update({
	id: "/faq",
	path: "/faq",
	getParentRoute: () => Route$40
});
var GuidelinesRoute = Route$31.update({
	id: "/guidelines",
	path: "/guidelines",
	getParentRoute: () => Route$40
});
var HowItWorksRoute = Route$30.update({
	id: "/how-it-works",
	path: "/how-it-works",
	getParentRoute: () => Route$40
});
var LoginRoute = Route$29.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$40
});
var MembershipRoute = Route$28.update({
	id: "/membership",
	path: "/membership",
	getParentRoute: () => Route$40
});
var PrivacyRoute = Route$27.update({
	id: "/privacy",
	path: "/privacy",
	getParentRoute: () => Route$40
});
var RefundsRoute = Route$26.update({
	id: "/refunds",
	path: "/refunds",
	getParentRoute: () => Route$40
});
var RobotsDottxtRoute = Route$25.update({
	id: "/robots.txt",
	path: "/robots.txt",
	getParentRoute: () => Route$40
});
var SafetyRoute = Route$24.update({
	id: "/safety",
	path: "/safety",
	getParentRoute: () => Route$40
});
var SitemapDotxmlRoute = Route$23.update({
	id: "/sitemap.xml",
	path: "/sitemap.xml",
	getParentRoute: () => Route$40
});
var TermsRoute = Route$22.update({
	id: "/terms",
	path: "/terms",
	getParentRoute: () => Route$40
});
var AppIndexRoute = Route$21.update({
	id: "/",
	path: "/",
	getParentRoute: () => AppRouteRoute
});
var AppDeleteRoute = Route$20.update({
	id: "/delete",
	path: "/delete",
	getParentRoute: () => AppRouteRoute
});
var AppDiscoverRoute = Route$19.update({
	id: "/discover",
	path: "/discover",
	getParentRoute: () => AppRouteRoute
});
var AppLikesRoute = Route$18.update({
	id: "/likes",
	path: "/likes",
	getParentRoute: () => AppRouteRoute
});
var AppMatchesRoute = Route$17.update({
	id: "/matches",
	path: "/matches",
	getParentRoute: () => AppRouteRoute
});
var AppNotificationsRoute = Route$16.update({
	id: "/notifications",
	path: "/notifications",
	getParentRoute: () => AppRouteRoute
});
var AppOnboardingRoute = Route$15.update({
	id: "/onboarding",
	path: "/onboarding",
	getParentRoute: () => AppRouteRoute
});
var AppPremiumRoute = Route$14.update({
	id: "/premium",
	path: "/premium",
	getParentRoute: () => AppRouteRoute
});
var AppPrivacyRoute = Route$13.update({
	id: "/privacy",
	path: "/privacy",
	getParentRoute: () => AppRouteRoute
});
var AppProfileRoute = Route$12.update({
	id: "/profile",
	path: "/profile",
	getParentRoute: () => AppRouteRoute
});
var AppReferralRoute = Route$11.update({
	id: "/referral",
	path: "/referral",
	getParentRoute: () => AppRouteRoute
});
var AppSettingsRoute = Route$10.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => AppRouteRoute
});
var AppSupportRoute = Route$9.update({
	id: "/support",
	path: "/support",
	getParentRoute: () => AppRouteRoute
});
var AppVipRoute = Route$8.update({
	id: "/vip",
	path: "/vip",
	getParentRoute: () => AppRouteRoute
});
var RCodeRoute = Route$7.update({
	id: "/r/$code",
	path: "/r/$code",
	getParentRoute: () => Route$40
});
var ApiAuthSplatRoute = Route$6.update({
	id: "/api/auth/$",
	path: "/api/auth/$",
	getParentRoute: () => Route$40
});
var ApiV1HealthRoute = Route$5.update({
	id: "/api/v1/health",
	path: "/api/v1/health",
	getParentRoute: () => Route$40
});
var ApiV1ReadyRoute = Route$4.update({
	id: "/api/v1/ready",
	path: "/api/v1/ready",
	getParentRoute: () => Route$40
});
var AppMessagesIndexRoute = Route$3.update({
	id: "/messages/",
	path: "/messages/",
	getParentRoute: () => AppRouteRoute
});
var AppMessagesConversationIdRoute = Route$2.update({
	id: "/messages/$conversationId",
	path: "/messages/$conversationId",
	getParentRoute: () => AppRouteRoute
});
var AppPeopleUserIdRoute = Route$1.update({
	id: "/people/$userId",
	path: "/people/$userId",
	getParentRoute: () => AppRouteRoute
});
var ApiV1TelegramWebhookRoute = Route.update({
	id: "/api/v1/telegram/webhook",
	path: "/api/v1/telegram/webhook",
	getParentRoute: () => Route$40
});
var AppRouteRouteChildren = {
	AppDeleteRoute,
	AppDiscoverRoute,
	AppLikesRoute,
	AppMatchesRoute,
	AppNotificationsRoute,
	AppOnboardingRoute,
	AppPremiumRoute,
	AppPrivacyRoute,
	AppProfileRoute,
	AppReferralRoute,
	AppSettingsRoute,
	AppSupportRoute,
	AppVipRoute,
	AppIndexRoute,
	AppMessagesConversationIdRoute,
	AppPeopleUserIdRoute,
	AppMessagesIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AppRouteRoute: AppRouteRoute._addFileChildren(AppRouteRouteChildren),
	AboutRoute,
	AdminRoute,
	ContactRoute,
	CookiesRoute,
	DeletionRoute,
	FaqRoute,
	GuidelinesRoute,
	HowItWorksRoute,
	LoginRoute,
	MembershipRoute,
	PrivacyRoute,
	RefundsRoute,
	RobotsDottxtRoute,
	SafetyRoute,
	SitemapDotxmlRoute,
	TermsRoute,
	RCodeRoute,
	ApiAuthSplatRoute,
	ApiV1HealthRoute,
	ApiV1ReadyRoute,
	ApiV1TelegramWebhookRoute
};
var routeTree = Route$40._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { Route$7 as i, Route$1 as n, Route$2 as r, router_exports as t };
