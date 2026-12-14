import { Bt as e, Ct as t, Dt as n, Et as r, Lt as i, Ot as a, Pt as o, Rt as s, _t as c, kt as l } from "./lib-LPSyW7Ii.js";
// node_modules/.pnpm/prosemirror-schema-list@1.6.1/node_modules/prosemirror-schema-list/dist/index.js
function u(e, t = null) {
	return function(n, r) {
		let { $from: i, $to: a } = n.selection, o = i.blockRange(a);
		if (!o) return !1;
		let s = r ? n.tr : null;
		return d(s, o, e, t) ? (r && r(s.scrollIntoView()), !0) : !1;
	};
}
function d(e, t, n, r = null) {
	let o = !1, s = t, c = t.$from.doc;
	if (t.depth >= 2 && t.$from.node(t.depth - 1).type.compatibleContent(n) && t.startIndex == 0) {
		if (t.$from.index(t.depth - 1) == 0) return !1;
		let e = c.resolve(t.start - 2);
		s = new i(e, e, t.depth), t.endIndex < t.parent.childCount && (t = new i(t.$from, c.resolve(t.$to.end(t.depth)), t.depth)), o = !0;
	}
	let l = a(s, n, r, t);
	return l ? (e && f(e, t, l, o, n), !0) : !1;
}
function f(r, i, a, s, c) {
	let l = o.empty;
	for (let e = a.length - 1; e >= 0; e--) l = o.from(a[e].type.create(a[e].attrs, l));
	r.step(new t(i.start - (s ? 2 : 0), i.end, i.start, i.end, new e(l, 0, 0), a.length, !0));
	let u = 0;
	for (let e = 0; e < a.length; e++) a[e].type == c && (u = e + 1);
	let d = a.length - u, f = i.start + a.length - (s ? 2 : 0), p = i.parent;
	for (let e = i.startIndex, t = i.endIndex, a = !0; e < t; e++, a = !1) !a && d && n(r.doc, f, d) && (r.split(f, d), f += 2 * d), f += p.child(e).nodeSize;
	return r;
}
function p(e, t) {
	return e instanceof s ? t == e : e.indexOf(t) > -1;
}
function m(t, r) {
	return function(i, a) {
		let { $from: s, $to: l, node: u } = i.selection;
		if (u && u.isBlock || s.depth < 2 || !s.sameParent(l)) return !1;
		let d = s.node(-1);
		if (!p(t, d.type)) return !1;
		if (s.parent.content.size == 0 && s.node(-1).childCount == s.indexAfter(-1)) {
			if (s.depth == 3 || !p(t, s.node(-3).type) || s.index(-2) != s.node(-2).childCount - 1) return !1;
			if (a) {
				let t = o.empty, n = s.index(-1) ? 1 : s.index(-2) ? 2 : 3;
				for (let e = s.depth - n; e >= s.depth - 3; e--) t = o.from(s.node(e).copy(t));
				let r = s.indexAfter(-1) < s.node(-2).childCount ? 1 : s.indexAfter(-2) < s.node(-3).childCount ? 2 : 3;
				t = t.append(o.from(s.node(-3).type.createAndFill()));
				let l = s.before(s.depth - (n - 1)), u = i.tr.replace(l, s.after(-r), new e(t, 4 - n, 0)), d = -1;
				u.doc.nodesBetween(l, u.doc.content.size, (e, t) => {
					if (d > -1) return !1;
					e.isTextblock && e.content.size == 0 && (d = t + 1);
				}), d > -1 && u.setSelection(c.near(u.doc.resolve(d))), a(u.scrollIntoView());
			}
			return !0;
		}
		let f = l.pos == s.end() ? d.contentMatchAt(0).defaultType : null, m = i.tr.delete(s.pos, l.pos), h = f || r ? [r ? {
			type: d.type,
			attrs: r
		} : null, f ? { type: f } : null] : void 0;
		return n(m.doc, s.pos, 2, h) ? (a && a(m.split(s.pos, 2, h).scrollIntoView()), !0) : !1;
	};
}
function h(e) {
	return function(t, n) {
		let { $from: r, $to: i } = t.selection, a = r.blockRange(i, (t) => t.childCount > 0 && p(e, t.firstChild.type));
		return a ? n ? p(e, r.node(a.depth - 1).type) ? g(t, n, a) : _(t, n, a) : !0 : !1;
	};
}
function g(n, a, s) {
	let c = n.tr, u = s.end, d = s.$to.end(s.depth), f = s.parent.child(s.endIndex - 1).type;
	u < d && (c.step(new t(u - 1, d, u, d, new e(o.from(f.create(null, s.parent.copy())), 1, 0), 1, !0)), s = new i(c.doc.resolve(s.$from.pos), c.doc.resolve(d), s.depth));
	let p = l(s);
	if (p == null) return !1;
	c.lift(s, p);
	let m = c.doc.resolve(c.mapping.map(u, -1) - 1);
	return r(c.doc, m.pos) && m.nodeBefore.type == m.nodeAfter.type && c.join(m.pos), a(c.scrollIntoView()), !0;
}
function _(n, r, i) {
	let a = n.tr, s = i.parent;
	for (let e = i.end, t = i.endIndex - 1, n = i.startIndex; t > n; t--) e -= s.child(t).nodeSize, a.delete(e - 1, e + 1);
	let c = a.doc.resolve(i.start), l = c.nodeAfter;
	if (a.mapping.map(i.end) != i.start + c.nodeAfter.nodeSize) return !1;
	let u = i.startIndex == 0, d = i.endIndex == s.childCount, f = c.node(-1), p = c.index(-1);
	if (!f.canReplace(p + +!u, p + 1, l.content.append(d ? o.empty : o.from(s)))) return !1;
	let m = c.pos, h = m + l.nodeSize;
	return a.step(new t(m - +!!u, h + +!!d, m + 1, h - 1, new e((u ? o.empty : o.from(s.copy(o.empty))).append(d ? o.empty : o.from(s.copy(o.empty))), +!u, +!d), +!u)), r(a.scrollIntoView()), !0;
}
function v(n) {
	return function(r, i) {
		let { $from: a, $to: s } = r.selection, c = a.blockRange(s, (e) => e.childCount > 0 && p(n, e.firstChild.type));
		if (!c) return !1;
		let l = c.startIndex;
		if (l == 0) return !1;
		let u = c.parent, d = u.child(l - 1);
		if (!p(n, d.type)) return !1;
		if (i) {
			let n = d.lastChild && d.lastChild.type == u.type, a = o.from(n ? d.lastChild.lastChild.type.create() : null), s = new e(o.from(d.type.create(null, o.from(u.type.create(null, a)))), n ? 3 : 1, 0), l = c.start, f = c.end;
			i(r.tr.step(new t(l - (n ? 3 : 1), f, l, f, s, 1, !0)).scrollIntoView());
		}
		return !0;
	};
}
export { d as a, u as i, v as n, m as r, h as t };
