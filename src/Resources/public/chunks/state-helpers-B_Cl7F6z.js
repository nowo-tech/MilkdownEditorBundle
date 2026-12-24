import { n as e, r as t, t as n } from "./state-lexer-BDxcB6Oi.js";
// node_modules/.pnpm/@mermaid-js+shared@13.0.0_@mermaid-js+core@13.0.0/node_modules/@mermaid-js/shared/dist/parser/state-helpers.js
function r(t, n, r) {
	let i = t;
	if (n && i.includes("\"")) {
		let e = [], t = 0;
		for (let a = i.indexOf("\""); a !== -1; a = i.indexOf("\"", a + 1)) (n[r(a)] ?? 0) & 1 && (e.push(i.slice(t, a), "'"), t = a + 1);
		e.push(i.slice(t)), i = e.join("");
	}
	return e(i);
}
var i = class extends n {
	prepare(e) {
		return t(e);
	}
	run(e, t, n = -1) {
		this.trim(), this.loop(e, t);
		let r = this.endKind();
		return r !== -1 && r !== n && this.emit(r, this.len, this.len), n !== -1 && this.emit(n, this.len, this.len), this.trivia(this.src.length + 1), this.w.finish(this.src);
	}
};
export { r as n, i as t };
