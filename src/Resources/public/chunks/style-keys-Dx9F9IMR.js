import { R as e, tt as t } from "./dist-DOnphVI9.js";
// node_modules/.pnpm/@mermaid-js+diagram-c4@13.0.0_@mermaid-js+core@13.0.0_@mermaid-js+shared@13.0.0_@mermaid-js+core@13.0.0_/node_modules/@mermaid-js/diagram-c4/dist/beta/model.js
function n(e) {
	return "kind" in e;
}
// node_modules/.pnpm/@mermaid-js+diagram-c4@13.0.0_@mermaid-js+core@13.0.0_@mermaid-js+shared@13.0.0_@mermaid-js+core@13.0.0_/node_modules/@mermaid-js/diagram-c4/dist/beta/colour.js
var r = /^[\w-]+$/, i = /^currentColor$/i;
function a(n) {
	return !r.test(n) || i.test(n) || t(n) ? e(n) : void 0;
}
// node_modules/.pnpm/@mermaid-js+diagram-c4@13.0.0_@mermaid-js+core@13.0.0_@mermaid-js+shared@13.0.0_@mermaid-js+core@13.0.0_/node_modules/@mermaid-js/diagram-c4/dist/beta/style-keys.js
var o = /* @__PURE__ */ new Set([
	"fill",
	"stroke",
	"color",
	"line"
]);
function s(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.styles) {
		let e = t.get(n.target);
		e ? e.push(n) : t.set(n.target, [n]);
	}
	return t;
}
function c(e, t) {
	let n = {};
	for (let r of t) for (let t of e.get(r) ?? []) for (let { key: e, value: i } of t.entries) o.has(e) && (n[e] = {
		key: e,
		value: i,
		target: r,
		ast: t.ast
	});
	return n;
}
export { n as i, s as n, a as r, c as t };
