import { Ct as e, Dt as t, Et as n, _t as r, bt as i, ct as a, kt as o, mt as s, vt as c, yt as l } from "./lib-mHHIwPIm.js";
// node_modules/.pnpm/prosemirror-schema-list@1.6.1/node_modules/prosemirror-schema-list/dist/index.js
function u(e, t = null) {
	return function(n, r) {
		let { $from: i, $to: a } = n.selection, o = i.blockRange(a);
		if (!o) return !1;
		let s = r ? n.tr : null;
		return d(s, o, e, t) ? (r && r(s.scrollIntoView()), !0) : !1;
	};
}
function d(e, t, r, i = null) {
	let a = !1, o = t, s = t.$from.doc;
	if (t.depth >= 2 && t.$from.node(t.depth - 1).type.compatibleContent(r) && t.startIndex == 0) {
		if (t.$from.index(t.depth - 1) == 0) return !1;
		let e = s.resolve(t.start - 2);
		o = new n(e, e, t.depth), t.endIndex < t.parent.childCount && (t = new n(t.$from, s.resolve(t.$to.end(t.depth)), t.depth)), a = !0;
	}
	let c = l(o, r, i, t);
	return c ? (e && f(e, t, c, a, r), !0) : !1;
}
function f(t, n, r, i, a) {
	let l = e.empty;
	for (let t = r.length - 1; t >= 0; t--) l = e.from(r[t].type.create(r[t].attrs, l));
	t.step(new s(n.start - (i ? 2 : 0), n.end, n.start, n.end, new o(l, 0, 0), r.length, !0));
	let u = 0;
	for (let e = 0; e < r.length; e++) r[e].type == a && (u = e + 1);
	let d = r.length - u, f = n.start + r.length - (i ? 2 : 0), p = n.parent;
	for (let e = n.startIndex, r = n.endIndex, i = !0; e < r; e++, i = !1) !i && d && c(t.doc, f, d) && (t.split(f, d), f += 2 * d), f += p.child(e).nodeSize;
	return t;
}
function p(e, n) {
	return e instanceof t ? n == e : e.indexOf(n) > -1;
}
function m(t, n) {
	return function(r, i) {
		let { $from: s, $to: l, node: u } = r.selection;
		if (u && u.isBlock || s.depth < 2 || !s.sameParent(l)) return !1;
		let d = s.node(-1);
		if (!p(t, d.type)) return !1;
		if (s.parent.content.size == 0 && s.node(-1).childCount == s.indexAfter(-1)) {
			if (s.depth == 3 || !p(t, s.node(-3).type) || s.index(-2) != s.node(-2).childCount - 1) return !1;
			if (i) {
				let t = e.empty, n = s.index(-1) ? 1 : s.index(-2) ? 2 : 3;
				for (let r = s.depth - n; r >= s.depth - 3; r--) t = e.from(s.node(r).copy(t));
				let c = s.indexAfter(-1) < s.node(-2).childCount ? 1 : s.indexAfter(-2) < s.node(-3).childCount ? 2 : 3;
				t = t.append(e.from(s.node(-3).type.createAndFill()));
				let l = s.before(s.depth - (n - 1)), u = r.tr.replace(l, s.after(-c), new o(t, 4 - n, 0)), d = -1;
				u.doc.nodesBetween(l, u.doc.content.size, (e, t) => {
					if (d > -1) return !1;
					e.isTextblock && e.content.size == 0 && (d = t + 1);
				}), d > -1 && u.setSelection(a.near(u.doc.resolve(d))), i(u.scrollIntoView());
			}
			return !0;
		}
		let f = l.pos == s.end() ? d.contentMatchAt(0).defaultType : null, m = r.tr.delete(s.pos, l.pos), h = f || n ? [n ? {
			type: d.type,
			attrs: n
		} : null, f ? { type: f } : null] : void 0;
		return c(m.doc, s.pos, 2, h) ? (i && i(m.split(s.pos, 2, h).scrollIntoView()), !0) : !1;
	};
}
function h(e) {
	return function(t, n) {
		let { $from: r, $to: i } = t.selection, a = r.blockRange(i, (t) => t.childCount > 0 && p(e, t.firstChild.type));
		return a ? n ? p(e, r.node(a.depth - 1).type) ? g(t, n, a) : _(t, n, a) : !0 : !1;
	};
}
function g(t, a, c) {
	let l = t.tr, u = c.end, d = c.$to.end(c.depth), f = c.parent.child(c.endIndex - 1).type;
	u < d && (l.step(new s(u - 1, d, u, d, new o(e.from(f.create(null, c.parent.copy())), 1, 0), 1, !0)), c = new n(l.doc.resolve(c.$from.pos), l.doc.resolve(d), c.depth));
	let p = i(c);
	if (p == null) return !1;
	l.lift(c, p);
	let m = l.doc.resolve(l.mapping.map(u, -1) - 1);
	return r(l.doc, m.pos) && m.nodeBefore.type == m.nodeAfter.type && l.join(m.pos), a(l.scrollIntoView()), !0;
}
function _(t, n, r) {
	let i = t.tr, a = r.parent;
	for (let e = r.end, t = r.endIndex - 1, n = r.startIndex; t > n; t--) e -= a.child(t).nodeSize, i.delete(e - 1, e + 1);
	let c = i.doc.resolve(r.start), l = c.nodeAfter;
	if (i.mapping.map(r.end) != r.start + c.nodeAfter.nodeSize) return !1;
	let u = r.startIndex == 0, d = r.endIndex == a.childCount, f = c.node(-1), p = c.index(-1);
	if (!f.canReplace(p + +!u, p + 1, l.content.append(d ? e.empty : e.from(a)))) return !1;
	let m = c.pos, h = m + l.nodeSize;
	return i.step(new s(m - +!!u, h + +!!d, m + 1, h - 1, new o((u ? e.empty : e.from(a.copy(e.empty))).append(d ? e.empty : e.from(a.copy(e.empty))), +!u, +!d), +!u)), n(i.scrollIntoView()), !0;
}
function v(t) {
	return function(n, r) {
		let { $from: i, $to: a } = n.selection, c = i.blockRange(a, (e) => e.childCount > 0 && p(t, e.firstChild.type));
		if (!c) return !1;
		let l = c.startIndex;
		if (l == 0) return !1;
		let u = c.parent, d = u.child(l - 1);
		if (!p(t, d.type)) return !1;
		if (r) {
			let t = d.lastChild && d.lastChild.type == u.type, i = e.from(t ? d.lastChild.lastChild.type.create() : null), a = new o(e.from(d.type.create(null, e.from(u.type.create(null, i)))), t ? 3 : 1, 0), l = c.start, f = c.end;
			r(n.tr.step(new s(l - (t ? 3 : 1), f, l, f, a, 1, !0)).scrollIntoView());
		}
		return !0;
	};
}
export { u as i, v as n, m as r, h as t };
