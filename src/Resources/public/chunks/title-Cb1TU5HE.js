// node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/layout/title.js
function e(e) {
	return e.titlePosition?.startsWith("bottom") === !0;
}
function t(e) {
	return e.titlePosition?.endsWith("left") ? -1 : +!!e.titlePosition?.endsWith("right");
}
function n(n, [r, i, a, o], s, c) {
	let l = t(n), u = (a - r) / 2 - c - (n.title?.width ?? 0) / 2;
	return {
		x: (r + a) / 2 + l * u,
		y: e(n) ? o - s : i + s
	};
}
export { e as n, n as r, t };
