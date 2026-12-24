// node_modules/.pnpm/@mermaid-js+diagram-pie@13.0.0_@mermaid-js+core@13.0.0_@mermaid-js+shared@13.0.0_@mermaid-js+core@13.0.0_/node_modules/@mermaid-js/diagram-pie/dist/shares.js
function e(e) {
	let t = 0, n = 0;
	for (let r of e) t += r, r > n && (n = r);
	if (Number.isFinite(t)) return {
		unit: 1,
		sum: t
	};
	let r = 0;
	for (let t of e) r += t / n;
	return {
		unit: n,
		sum: r
	};
}
export { e as t };
