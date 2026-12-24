// node_modules/.pnpm/@mermaid-js+shared@13.0.0_@mermaid-js+core@13.0.0/node_modules/@mermaid-js/shared/dist/layout/grown.js
var e = .01;
function t(t, n) {
	let r = n && n.width > t.width + e ? n.width : t.width, i = n && n.height > t.height + e ? n.height : t.height;
	return {
		width: r,
		height: i,
		dx: (r - t.width) / 2,
		dy: (i - t.height) / 2
	};
}
export { t };
