import { o as __toESM } from "./_runtime.mjs";
import { Q as require_react, T as require_jsx_runtime } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as Route$1 } from "./_ssr/router-GENJwBWg.mjs";
import { d as getMember } from "./_ssr/api-b-rR59kI.mjs";
import { t as MemberCard } from "./_ssr/member-card-DJ1K0ymL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_userId-BfC5yzG3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Person() {
	const { userId } = Route$1.useParams();
	const [card, setCard] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getMember({ data: { userId } }).then((result) => {
			if (result.ok) setCard(result.data);
			else setError(result.error);
		});
	}, [userId]);
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-danger",
		children: error
	});
	if (!card) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "glass h-40 animate-pulse rounded-card" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemberCard, { card });
}
//#endregion
export { Person as component };
