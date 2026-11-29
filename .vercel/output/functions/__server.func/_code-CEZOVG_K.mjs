import { o as __toESM } from "./_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime } from "./_libs/@tanstack/react-router+[...].mjs";
import { i as Route$7 } from "./_ssr/router-GENJwBWg.mjs";
import { N as trackReferral } from "./_ssr/api-b-rR59kI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_code-CEZOVG_K.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ReferralLand() {
	const { code } = Route$7.useParams();
	(0, import_react.useEffect)(() => {
		const normalized = code.toUpperCase();
		sessionStorage.setItem("gc_ref", normalized);
		trackReferral({ data: { code: normalized } }).finally(() => {
			window.location.assign("/login");
		});
	}, [code]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-screen place-items-center text-muted",
		children: "Opening GODS CONNECT…"
	});
}
//#endregion
export { ReferralLand as component };
