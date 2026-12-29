import { R as e, _t as t, vt as n, z as r } from "./lib-DngqToqI.js";
import { u as i } from "./lib-A6rTC8Zi.js";
import { a, o, t as s } from "./heading-slug-DU8HfFXp.js";
// src/Resources/assets/src/plugins/heading-ids.ts
function c(e) {
	let t = [];
	e.doc.descendants((e, n) => t.length >= 1e3 ? !1 : (e.type.name === "heading" && t.push({
		pos: n,
		text: e.textContent,
		explicit: a(e.attrs.id)
	}), e.isBlock));
	let n = o(t);
	return new Map(t.map((e, t) => [e.pos, s + n[t]]));
}
var l = new n("nowo-milkdown-heading-ids"), u = (t) => r.create(t.doc, [...c(t)].map(([n, r]) => e.node(n, n + t.doc.nodeAt(n).nodeSize, { id: r }))), d = i(() => new t({
	key: l,
	state: {
		init: (e, t) => u(t),
		apply: (e, t, n, r) => e.docChanged ? u(r) : t
	},
	props: { decorations: (e) => l.getState(e) }
}));
export { d as headingIdsPlugin };
