import { Mt as e, Rt as t, _t as n, ct as r, dt as i, gt as a, ht as o, lt as s, mt as c, yn as l, yt as u } from "./lib-Co2vyXVX.js";
import { u as d } from "./lib-C-83SOjG.js";
import { i as f } from "./dist-BdATfUNn.js";
import { d as p, l as m, r as h, u as g } from "./directives-CrjNhuRy.js";
import { a as _ } from "./runtime-BO5yJ_BS.js";
import { t as v } from "./menu-17LOoJSU.js";
// src/Resources/assets/src/commands/blocks.ts
function y(e) {
	let { selection: t } = e;
	if (t instanceof c && t.$from.depth === 0) return {
		pos: t.from,
		node: t.node,
		depth: 1
	};
	let n = t.$from;
	for (let e = n.depth; e > 0; e--) if (n.node(e).type.name === "list_item") return {
		pos: n.before(e),
		node: n.node(e),
		depth: e
	};
	return n.depth < 1 ? null : {
		pos: n.before(1),
		node: n.node(1),
		depth: 1
	};
}
var b = [
	"text",
	"h1",
	"h2",
	"h3",
	"bullet_list",
	"ordered_list",
	"task_list",
	"quote",
	"code"
];
function x(e) {
	return (t, n) => {
		let a = t.schema.nodes;
		switch (e) {
			case "text": return s(a.paragraph)(t, n) ? !0 : r(t, n);
			case "h1":
			case "h2":
			case "h3": return s(a.heading, { level: Number(e.slice(1)) })(t, n);
			case "code": return s(a.code_block, { language: "" })(t, n);
			case "quote": return i(a.blockquote)(t, n);
			case "bullet_list": return f(a.bullet_list)(t, n);
			case "ordered_list": return f(a.ordered_list)(t, n);
			case "task_list": return f(a.bullet_list)(t, (e) => {
				let t = e.selection.$from;
				for (let n = t.depth; n > 0; n--) {
					let r = t.node(n);
					if (r.type.name === "list_item") {
						e.setNodeMarkup(t.before(n), void 0, {
							...r.attrs,
							checked: !1
						});
						break;
					}
				}
				n?.(e);
			});
		}
	};
}
function S(e, t) {
	let n = y(e);
	if (!n) return !1;
	if (t) {
		let r = n.pos + n.node.nodeSize;
		t(function(e, t) {
			let n = e.doc.resolve(Math.min(t + 1, e.doc.content.size));
			return e.setSelection(u.near(n));
		}(e.tr.insert(r, n.node.copy(n.node.content)), r).scrollIntoView());
	}
	return !0;
}
function C(e, t) {
	let r = y(e);
	if (!r) return !1;
	if (t) {
		let i = e.tr, a = i.doc.resolve(r.pos).parent;
		if (a.childCount === 1 && r.depth === 1) i.replaceWith(r.pos, r.pos + r.node.nodeSize, e.schema.nodes.paragraph.create());
		else if (a.childCount === 1) {
			let e = i.doc.resolve(r.pos);
			i.delete(e.before(), e.after());
		} else i.delete(r.pos, r.pos + r.node.nodeSize);
		let o = i.doc.resolve(Math.min(r.pos, i.doc.content.size));
		t(i.setSelection(n.near(o, -1)).scrollIntoView());
	}
	return !0;
}
function w(t) {
	return (n, r) => {
		let i = y(n);
		if (!i) return !1;
		let a = n.doc.resolve(i.pos), o = a.index(), s = a.parent, c = o + t;
		if (c < 0 || c >= s.childCount) return !1;
		if (r) {
			let a = s.child(c), o = n.selection.from - i.pos, l = t === -1 ? i.pos - a.nodeSize : i.pos, d = t === -1 ? i.pos + i.node.nodeSize : i.pos + i.node.nodeSize + a.nodeSize, f = t === -1 ? e.from([i.node, a]) : e.from([a, i.node]), p = n.tr.replaceWith(l, d, f), m = t === -1 ? l : l + a.nodeSize, h = p.doc.resolve(Math.min(m + o, p.doc.content.size));
			r(p.setSelection(u.near(h)).scrollIntoView());
		}
		return !0;
	};
}
function T(n, r) {
	return (i, a) => {
		let o = n.replace(/\r\n?/g, "\n").split("\n");
		if (a) {
			if (o.length === 1) a(i.tr.insertText(o[0]).scrollIntoView());
			else {
				let n = o.map((e) => r.nodes.paragraph.create(null, e ? r.text(e) : null));
				a(i.tr.replaceSelection(new t(e.from(n), 1, 1)).scrollIntoView());
			}
		}
		return !0;
	};
}
function E(e) {
	let t = e.state, n = t.selection.getBookmark();
	return (r) => {
		e.state.doc === t.doc && (e.state.selection.eq(t.selection) || e.dispatch(e.state.tr.setSelection(n.resolve(e.state.doc))), r(e.state, e.dispatch), e.focus());
	};
}
// src/Resources/assets/src/commands/colors.ts
var D = /* @__PURE__ */ l({
	colorItems: () => N,
	colorMenuPlugin: () => I,
	currentColors: () => A,
	openColorMenu: () => F,
	setBlockColor: () => M,
	setInlineColor: () => j
});
function O(e, t) {
	let { from: n, to: r } = e.selection, i = null;
	return e.doc.nodesBetween(n, r, (e) => {
		if (i) return !1;
		let n = e.marks.find((e) => e.type === t && e.attrs.name === "mark");
		return n && (i = n), !0;
	}), i ? g(i.attrs.attributes) : {};
}
function k(e) {
	let t = e.selection.$from;
	if (t.depth < 1) return null;
	let n = t.node(1), r = n.type.name === "containerDirective" && n.attrs.name === "align";
	return {
		pos: t.before(1),
		node: n,
		container: r
	};
}
function A(e, t) {
	let n = e.schema.marks.textDirective, r = t && n ? O(e, n) : (() => {
		let t = k(e);
		return t?.container ? g(t.node.attrs.attributes) : {};
	})();
	return {
		text: m(r.text),
		bg: m(r.bg) ?? (t ? m(r.color) : null)
	};
}
function j(e, t) {
	return (n, r) => {
		let i = n.schema.marks.textDirective, { from: a, to: o, empty: s } = n.selection;
		if (!i || s) return !1;
		if (r) {
			let s = n.tr;
			n.doc.nodesBetween(a, o, (n, r) => {
				if (!n.isText) return !0;
				let c = n.marks.filter((e) => e.type === i);
				if (c.some((e) => e.attrs.name !== "mark")) return !1;
				let l = Math.max(a, r), u = Math.min(o, r + n.nodeSize), d = c.length ? g(c[0].attrs.attributes) : {};
				e === "bg" && delete d.color, t ? d[e] = t : delete d[e];
				for (let e of c) s.removeMark(l, u, e);
				return Object.keys(d).some((e) => e === "text" || e === "bg" || e === "color") && s.addMark(l, u, i.create({
					name: "mark",
					attributes: p(d)
				})), !1;
			}), r(s);
		}
		return !0;
	};
}
function M(e, t) {
	return (n, r) => {
		let i = k(n), a = n.schema.nodes.containerDirective;
		if (!i || !a) return !1;
		if (!r) return !0;
		let { pos: o, node: s, container: c } = i, l = n.selection.from - o;
		if (c) {
			let i = g(s.attrs.attributes);
			if (t ? i[e] = t : delete i[e], Object.keys(i).length) return r(n.tr.setNodeMarkup(o, void 0, {
				...s.attrs,
				attributes: p(i)
			})), !0;
			let a = n.tr.replaceWith(o, o + s.nodeSize, s.content);
			return r(a.setSelection(u.near(a.doc.resolve(Math.max(o + l - 1, 0)))).scrollIntoView()), !0;
		}
		if (!t) return !0;
		let d = a.create({
			name: "align",
			label: "",
			attributes: p({ [e]: t })
		}, s), f = n.tr.replaceWith(o, o + s.nodeSize, d);
		return r(f.setSelection(u.near(f.doc.resolve(Math.min(o + l + 1, f.doc.content.size)))).scrollIntoView()), !0;
	};
}
function N(e, t, n, r) {
	let i = A(e, n), a = n ? j : M, o = [];
	for (let e of ["text", "bg"]) {
		let n = e === "text" ? "text" : "background";
		o.push({
			id: `${e}_default`,
			label: _(t, `color.default_${n}`),
			checked: i[e] === null,
			separatorBefore: e === "bg",
			run: () => r(a(e, null))
		});
		for (let s of h.filter((e) => t.colors.length === 0 || t.colors.includes(e))) o.push({
			id: `${e}_${s}`,
			label: _(t, `color.${n}`, { color: _(t, `color.${s}`) }),
			swatch: e === "text" ? `nowo-milkdown-color--${s}` : `nowo-milkdown-bg--${s}`,
			checked: i[e] === s,
			run: () => r(a(e, s))
		});
	}
	return o;
}
var P = /* @__PURE__ */ new WeakMap();
function F(e, t) {
	let n = P.get(e);
	if (!n) {
		let r = e.dom.closest(".nowo-milkdown") ?? document.body;
		n = new v(r, _(t, "menu.color"), (t) => {
			t && e.focus();
		}), P.set(e, n);
	}
	let r = E(e), i = e.coordsAtPos(e.state.selection.to);
	return n.open([N(e.state, t, !e.state.selection.empty, r)], i.left, i.bottom + 4), n;
}
var I = d(() => new o({
	key: new a("nowo-milkdown-color-menu"),
	view: () => ({ update: (e, t) => {
		let n = P.get(e);
		n?.isOpen && e.state.doc !== t.doc && n.closeAll(!1);
	} })
}));
export { S as a, E as c, N as colorItems, I as colorMenuPlugin, A as currentColors, C as i, x as l, b as n, T as o, F as openColorMenu, y as r, w as s, M as setBlockColor, j as setInlineColor, D as t };
