import { C as e, g as t } from "./dist-DOnphVI9.js";
// node_modules/.pnpm/@mermaid-js+shared@13.0.0_@mermaid-js+core@13.0.0/node_modules/@mermaid-js/shared/dist/parser/fold.js
function n(n, r) {
	if (!n.startsWith("@{") || !n.endsWith("}")) return;
	let { value: i, diagnostics: a } = t(n.slice(1));
	if (!a.some((e) => e.severity === "error") && e(i) && Object.keys(i).length === 1) return r.find((e) => e === i.view);
}
function r(e) {
	return n(e, ["collapsed"]) !== void 0;
}
export { r as n, n as t };
