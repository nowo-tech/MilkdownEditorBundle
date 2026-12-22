import { t as e } from "./tokens-C66k-jWn.js";
// node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/parser-kit/recovery.js
function t(t, n) {
	t.recovering();
	let r = t.start, i = r;
	for (; t.kind !== e.EOF && n[t.kind] !== 1;) i = t.end, t.next();
	return {
		start: r,
		end: i
	};
}
export { t };
