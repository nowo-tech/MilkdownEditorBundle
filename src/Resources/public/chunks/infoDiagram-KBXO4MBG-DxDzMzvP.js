import { Mt as e, Wn as t, hn as n, qn as r } from "./mermaid.core-NGSRwiI8.js";
import { n as i } from "./mermaid-parser.core-BcepyC2X.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/infoDiagram-KBXO4MBG.mjs
var a = { parse: /* @__PURE__ */ r(async (e) => {
	let n = await i("info", e);
	t.debug(n);
}, "parse") }, o = { version: "12.3.0" }, s = {
	parser: a,
	db: { getVersion: /* @__PURE__ */ r(() => o.version, "getVersion") },
	renderer: { draw: /* @__PURE__ */ r((r, i, a) => {
		t.debug("rendering info diagram\n" + r);
		let o = e(i);
		n(o, 100, 400, !0), o.append("g").append("text").attr("x", 100).attr("y", 40).attr("class", "version").attr("font-size", 32).style("text-anchor", "middle").text(`v${a}`);
	}, "draw") }
};
export { s as diagram };
