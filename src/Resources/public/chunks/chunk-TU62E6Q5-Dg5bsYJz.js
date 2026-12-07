import { Wn as e, hn as t, qn as n } from "./mermaid.core-NGSRwiI8.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-TU62E6Q5.mjs
var r = /* @__PURE__ */ n((n, r, o, s) => {
	n.attr("class", o);
	let { width: c, height: l, x: u, y: d } = i(n, r);
	t(n, l, c, s);
	let f = a(u, d, c, l, r);
	n.attr("viewBox", f), e.debug(`viewBox configured: ${f} with padding: ${r}`);
}, "setupViewPortForSVG"), i = /* @__PURE__ */ n((e, t) => {
	let n = e.node()?.getBBox() || {
		width: 0,
		height: 0,
		x: 0,
		y: 0
	};
	return {
		width: n.width + t * 2,
		height: n.height + t * 2,
		x: n.x,
		y: n.y
	};
}, "calculateDimensionsWithPadding"), a = /* @__PURE__ */ n((e, t, n, r, i) => `${e - i} ${t - i} ${n} ${r}`, "createViewBox");
export { r as t };
