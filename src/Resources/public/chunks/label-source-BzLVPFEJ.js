import { t as e } from "./markdown-warning-BUKxODEz.js";
// node_modules/.pnpm/@mermaid-js+diagram-ishikawa@13.0.0_@mermaid-js+core@13.0.0_@mermaid-js+shared@13.0.0_@mermaid-js+core@13.0.0_/node_modules/@mermaid-js/diagram-ishikawa/dist/model.js
var t = (e) => e % 2 == 0 ? "upper" : "lower";
function n(e, t) {
	let n = [], r = (e, t) => {
		for (let r = e.length - 1; r >= 0; r--) n.push([
			e[r],
			t,
			r === e.length - 1
		]);
	};
	r(e, 1);
	for (let e = n.pop(); e !== void 0; e = n.pop()) {
		let [n, i, a] = e;
		t(n, i, a), r(n.causes, i + 1);
	}
}
function r(e) {
	let t = 0;
	return n(e, () => t++), t;
}
// node_modules/.pnpm/@mermaid-js+diagram-ishikawa@13.0.0_@mermaid-js+core@13.0.0_@mermaid-js+shared@13.0.0_@mermaid-js+core@13.0.0_/node_modules/@mermaid-js/diagram-ishikawa/dist/labels.js
function i(e) {
	let t = [];
	return e.effect && t.push(e.effect.text), n(e.causes, (e) => t.push(e.text)), t;
}
function a(e, t = (e) => e) {
	return e.map((e) => t(e.map((e) => e.text).join(""))).join(" ").replace(/\s+/g, " ").trim();
}
function o(e) {
	return e?.replace(/\s+/g, " ").trim() || void 0;
}
// node_modules/.pnpm/@mermaid-js+diagram-ishikawa@13.0.0_@mermaid-js+core@13.0.0_@mermaid-js+shared@13.0.0_@mermaid-js+core@13.0.0_/node_modules/@mermaid-js/diagram-ishikawa/dist/label-source.js
var s = (t, n) => e(t, void 0, n);
export { r as a, o as i, i as n, n as o, a as r, t as s, s as t };
