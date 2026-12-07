import { n as e } from "./rolldown-runtime-BIlKYjNY.js";
import { $ as t, Ct as n, at as r, ct as i, et as a, kt as o, nt as s, ot as c, st as l, ut as u } from "./lib-mHHIwPIm.js";
import { u as d } from "./lib-7WV3gUjR.js";
import { i as f } from "./dist-I6jtGZzW.js";
import { d as p, l as m, r as h, u as g } from "./directives-Bg_n88KP.js";
import { a as _ } from "./runtime-BetbHeqE.js";
import { t as v } from "./menu-Dm_n0-h8.js";
// src/Resources/assets/src/commands/blocks.ts
function y(e) {
	let { selection: t } = e;
	if (t instanceof r && t.$from.depth === 0) return {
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
	return (n, r) => {
		let i = n.schema.nodes;
		switch (e) {
			case "text": return a(i.paragraph)(n, r) ? !0 : t(n, r);
			case "h1":
			case "h2":
			case "h3": return a(i.heading, { level: Number(e.slice(1)) })(n, r);
			case "code": return a(i.code_block, { language: "" })(n, r);
			case "quote": return s(i.blockquote)(n, r);
			case "bullet_list": return f(i.bullet_list)(n, r);
			case "ordered_list": return f(i.ordered_list)(n, r);
			case "task_list": return f(i.bullet_list)(n, (e) => {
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
				r?.(e);
			});
		}
	};
}
function S(e, t) {
	let n = e.doc.resolve(Math.min(t + 1, e.doc.content.size));
	return e.setSelection(u.near(n));
}
function C(e, t) {
	let n = y(e);
	if (!n) return !1;
	if (t) {
		let r = n.pos + n.node.nodeSize;
		t(S(e.tr.insert(r, n.node.copy(n.node.content)), r).scrollIntoView());
	}
	return !0;
}
function w(e, t) {
	let n = y(e);
	if (!n) return !1;
	if (t) {
		let r = e.tr, a = r.doc.resolve(n.pos).parent;
		if (a.childCount === 1 && n.depth === 1) r.replaceWith(n.pos, n.pos + n.node.nodeSize, e.schema.nodes.paragraph.create());
		else if (a.childCount === 1) {
			let e = r.doc.resolve(n.pos);
			r.delete(e.before(), e.after());
		} else r.delete(n.pos, n.pos + n.node.nodeSize);
		let o = r.doc.resolve(Math.min(n.pos, r.doc.content.size));
		t(r.setSelection(i.near(o, -1)).scrollIntoView());
	}
	return !0;
}
function T(e) {
	return (t, r) => {
		let i = y(t);
		if (!i) return !1;
		let a = t.doc.resolve(i.pos), o = a.index(), s = a.parent, c = o + e;
		if (c < 0 || c >= s.childCount) return !1;
		if (r) {
			let a = s.child(c), o = t.selection.from - i.pos, l = e === -1 ? i.pos - a.nodeSize : i.pos, d = e === -1 ? i.pos + i.node.nodeSize : i.pos + i.node.nodeSize + a.nodeSize, f = e === -1 ? n.from([i.node, a]) : n.from([a, i.node]), p = t.tr.replaceWith(l, d, f), m = e === -1 ? l : l + a.nodeSize, h = p.doc.resolve(Math.min(m + o, p.doc.content.size));
			r(p.setSelection(u.near(h)).scrollIntoView());
		}
		return !0;
	};
}
function E(e, t) {
	return (r, i) => {
		let a = e.replace(/\r\n?/g, "\n").split("\n");
		if (i) {
			if (a.length === 1) i(r.tr.insertText(a[0]).scrollIntoView());
			else {
				let e = a.map((e) => t.nodes.paragraph.create(null, e ? t.text(e) : null));
				i(r.tr.replaceSelection(new o(n.from(e), 1, 1)).scrollIntoView());
			}
		}
		return !0;
	};
}
function D(e) {
	let t = e.state, n = t.selection.getBookmark();
	return (r) => {
		e.state.doc === t.doc && (e.state.selection.eq(t.selection) || e.dispatch(e.state.tr.setSelection(n.resolve(e.state.doc))), r(e.state, e.dispatch), e.focus());
	};
}
// src/Resources/assets/src/commands/colors.ts
var O = /* @__PURE__ */ e({
	colorItems: () => P,
	colorMenuPlugin: () => L,
	currentColors: () => j,
	openColorMenu: () => I,
	setBlockColor: () => N,
	setInlineColor: () => M
});
function k(e, t) {
	let { from: n, to: r } = e.selection, i = null;
	return e.doc.nodesBetween(n, r, (e) => {
		if (i) return !1;
		let n = e.marks.find((e) => e.type === t && e.attrs.name === "mark");
		return n && (i = n), !0;
	}), i ? g(i.attrs.attributes) : {};
}
function A(e) {
	let t = e.selection.$from;
	if (t.depth < 1) return null;
	let n = t.node(1), r = n.type.name === "containerDirective" && n.attrs.name === "align";
	return {
		pos: t.before(1),
		node: n,
		container: r
	};
}
function j(e, t) {
	let n = e.schema.marks.textDirective, r = t && n ? k(e, n) : (() => {
		let t = A(e);
		return t?.container ? g(t.node.attrs.attributes) : {};
	})();
	return {
		text: m(r.text),
		bg: m(r.bg) ?? (t ? m(r.color) : null)
	};
}
function M(e, t) {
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
function N(e, t) {
	return (n, r) => {
		let i = A(n), a = n.schema.nodes.containerDirective;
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
function P(e, t, n, r) {
	let i = j(e, n), a = n ? M : N, o = [];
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
var F = /* @__PURE__ */ new WeakMap();
function I(e, t) {
	let n = F.get(e);
	if (!n) {
		let r = e.dom.closest(".nowo-milkdown") ?? document.body;
		n = new v(r, _(t, "menu.color"), (t) => {
			t && e.focus();
		}), F.set(e, n);
	}
	let r = D(e), i = e.coordsAtPos(e.state.selection.to);
	return n.open([P(e.state, t, !e.state.selection.empty, r)], i.left, i.bottom + 4), n;
}
var L = d(() => new c({
	key: new l("nowo-milkdown-color-menu"),
	view: () => ({ update: (e, t) => {
		let n = F.get(e);
		n?.isOpen && e.state.doc !== t.doc && n.closeAll(!1);
	} })
}));
export { C as a, D as c, P as colorItems, L as colorMenuPlugin, j as currentColors, w as i, x as l, b as n, E as o, I as openColorMenu, y as r, T as s, N as setBlockColor, M as setInlineColor, O as t };
