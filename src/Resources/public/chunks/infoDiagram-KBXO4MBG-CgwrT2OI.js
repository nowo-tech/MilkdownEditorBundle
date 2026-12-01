import { Kn as e, Mt as t, Un as n, hn as r } from "./mermaid.core-CzDCqKrf.js";
import { n as i } from "./mermaid-parser.core-BcepyC2X.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/infoDiagram-KBXO4MBG.mjs
var a = { parse: /* @__PURE__ */ e(async (e) => {
	let t = await i("info", e);
	n.debug(t);
}, "parse") }, o = { version: "12.3.0" }, s = {
	parser: a,
	db: { getVersion: /* @__PURE__ */ e(() => o.version, "getVersion") },
	renderer: { draw: /* @__PURE__ */ e((e, i, a) => {
		n.debug("rendering info diagram\n" + e);
		let o = t(i);
		r(o, 100, 400, !0), o.append("g").append("text").attr("x", 100).attr("y", 40).attr("class", "version").attr("font-size", 32).style("text-anchor", "middle").text(`v${a}`);
	}, "draw") }
};
export { s as diagram };
