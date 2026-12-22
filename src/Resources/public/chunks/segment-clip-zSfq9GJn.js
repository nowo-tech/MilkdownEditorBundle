// node_modules/.pnpm/@mermaid-js+shared@13.0.0_@mermaid-js+core@13.0.0/node_modules/@mermaid-js/shared/dist/layout/segment-clip.js
function e({ x: e, y: t }, { x: n, y: r }, { x0: i, y0: a, x1: o, y1: s }) {
	let c = 0, l = 1;
	for (let [u, d] of [
		[-n, e - i],
		[n, o - e],
		[-r, t - a],
		[r, s - t]
	]) if (u === 0) {
		if (d < 0) return;
	} else u < 0 ? c = Math.max(c, d / u) : l = Math.min(l, d / u);
	return c <= l ? [c, l] : void 0;
}
export { e as t };
