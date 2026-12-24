import { z as e } from "./dist-DOnphVI9.js";
// node_modules/.pnpm/@mermaid-js+shared@13.0.0_@mermaid-js+core@13.0.0/node_modules/@mermaid-js/shared/dist/config/authored.js
function t(t) {
	let n = t.themeVariables, r = /* @__PURE__ */ new Set();
	if (typeof n != "object" || !n) return r;
	for (let [t, i] of Object.entries(n)) typeof i == "string" && e(i) !== void 0 && r.add(t);
	return r;
}
export { t };
