// node_modules/.pnpm/@mermaid-js+shared@13.0.0_@mermaid-js+core@13.0.0/node_modules/@mermaid-js/shared/dist/layout/bounds.js
var e = class {
	x0 = 1e400;
	y0 = 1e400;
	x1 = -1e400;
	y1 = -1e400;
	add(e) {
		this.x0 = Math.min(this.x0, e.x), this.y0 = Math.min(this.y0, e.y), this.x1 = Math.max(this.x1, e.x + e.width), this.y1 = Math.max(this.y1, e.y + e.height);
	}
	rect() {
		return {
			x: this.x0,
			y: this.y0,
			width: this.x1 - this.x0,
			height: this.y1 - this.y0
		};
	}
};
function t(t) {
	if (t.length === 0) return {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
	let n = new e();
	for (let e of t) n.add(e);
	return n.rect();
}
export { t as n, e as t };
