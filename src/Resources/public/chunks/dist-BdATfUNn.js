import { Dt as e, Et as t, Ft as n, It as r, Mt as i, Ot as a, Rt as o, St as s, Tt as c, _t as l } from "./lib-Co2vyXVX.js";
// node_modules/.pnpm/prosemirror-schema-list@1.6.0/node_modules/prosemirror-schema-list/dist/index.js
function u(e, t = null) {
	return function(n, r) {
		let { $from: i, $to: a } = n.selection, o = i.blockRange(a);
		if (!o) return !1;
		let s = r ? n.tr : null;
		return d(s, o, e, t) ? (r && r(s.scrollIntoView()), !0) : !1;
	};
}
function d(t, r, i, a = null) {
	let o = !1, s = r, c = r.$from.doc;
	if (r.depth >= 2 && r.$from.node(r.depth - 1).type.compatibleContent(i) && r.startIndex == 0) {
		if (r.$from.index(r.depth - 1) == 0) return !1;
		let e = c.resolve(r.start - 2);
		s = new n(e, e, r.depth), r.endIndex < r.parent.childCount && (r = new n(r.$from, c.resolve(r.$to.end(r.depth)), r.depth)), o = !0;
	}
	let l = e(s, i, a, r);
	return l ? (t && f(t, r, l, o, i), !0) : !1;
}
function f(e, n, r, a, c) {
	let l = i.empty;
	for (let e = r.length - 1; e >= 0; e--) l = i.from(r[e].type.create(r[e].attrs, l));
	e.step(new s(n.start - (a ? 2 : 0), n.end, n.start, n.end, new o(l, 0, 0), r.length, !0));
	let u = 0;
	for (let e = 0; e < r.length; e++) r[e].type == c && (u = e + 1);
	let d = r.length - u, f = n.start + r.length - (a ? 2 : 0), p = n.parent;
	for (let r = n.startIndex, i = n.endIndex, a = !0; r < i; r++, a = !1) !a && d && t(e.doc, f, d) && (e.split(f, d), f += 2 * d), f += p.child(r).nodeSize;
	return e;
}
function p(e, t) {
	return e instanceof r ? t == e : e.indexOf(t) > -1;
}
function m(e, n) {
	return function(r, a) {
		let { $from: s, $to: c, node: u } = r.selection;
		if (u && u.isBlock || s.depth < 2 || !s.sameParent(c)) return !1;
		let d = s.node(-1);
		if (!p(e, d.type)) return !1;
		if (s.parent.content.size == 0 && s.node(-1).childCount == s.indexAfter(-1)) {
			if (s.depth == 3 || !p(e, s.node(-3).type) || s.index(-2) != s.node(-2).childCount - 1) return !1;
			if (a) {
				let e = i.empty, t = s.index(-1) ? 1 : s.index(-2) ? 2 : 3;
				for (let n = s.depth - t; n >= s.depth - 3; n--) e = i.from(s.node(n).copy(e));
				let n = s.indexAfter(-1) < s.node(-2).childCount ? 1 : s.indexAfter(-2) < s.node(-3).childCount ? 2 : 3;
				e = e.append(i.from(s.node(-3).type.createAndFill()));
				let c = s.before(s.depth - (t - 1)), u = r.tr.replace(c, s.after(-n), new o(e, 4 - t, 0)), d = -1;
				u.doc.nodesBetween(c, u.doc.content.size, (e, t) => {
					if (d > -1) return !1;
					e.isTextblock && e.content.size == 0 && (d = t + 1);
				}), d > -1 && u.setSelection(l.near(u.doc.resolve(d))), a(u.scrollIntoView());
			}
			return !0;
		}
		let f = c.pos == s.end() ? d.contentMatchAt(0).defaultType : null, m = r.tr.delete(s.pos, c.pos), h = f ? [n ? {
			type: d.type,
			attrs: n
		} : null, { type: f }] : void 0;
		return t(m.doc, s.pos, 2, h) ? (a && a(m.split(s.pos, 2, h).scrollIntoView()), !0) : !1;
	};
}
function h(e) {
	return function(t, n) {
		let { $from: r, $to: i } = t.selection, a = r.blockRange(i, (t) => t.childCount > 0 && p(e, t.firstChild.type));
		return a ? n ? p(e, r.node(a.depth - 1).type) ? g(t, n, a) : _(t, n, a) : !0 : !1;
	};
}
function g(e, t, r) {
	let l = e.tr, u = r.end, d = r.$to.end(r.depth), f = r.parent.child(r.endIndex - 1).type;
	u < d && (l.step(new s(u - 1, d, u, d, new o(i.from(f.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new n(l.doc.resolve(r.$from.pos), l.doc.resolve(d), r.depth));
	let p = a(r);
	if (p == null) return !1;
	l.lift(r, p);
	let m = l.doc.resolve(l.mapping.map(u, -1) - 1);
	return c(l.doc, m.pos) && m.nodeBefore.type == m.nodeAfter.type && l.join(m.pos), t(l.scrollIntoView()), !0;
}
function _(e, t, n) {
	let r = e.tr, a = n.parent;
	for (let e = n.end, t = n.endIndex - 1, i = n.startIndex; t > i; t--) e -= a.child(t).nodeSize, r.delete(e - 1, e + 1);
	let c = r.doc.resolve(n.start), l = c.nodeAfter;
	if (r.mapping.map(n.end) != n.start + c.nodeAfter.nodeSize) return !1;
	let u = n.startIndex == 0, d = n.endIndex == a.childCount, f = c.node(-1), p = c.index(-1);
	if (!f.canReplace(p + +!u, p + 1, l.content.append(d ? i.empty : i.from(a)))) return !1;
	let m = c.pos, h = m + l.nodeSize;
	return r.step(new s(m - +!!u, h + +!!d, m + 1, h - 1, new o((u ? i.empty : i.from(a.copy(i.empty))).append(d ? i.empty : i.from(a.copy(i.empty))), +!u, +!d), +!u)), t(r.scrollIntoView()), !0;
}
function v(e) {
	return function(t, n) {
		let { $from: r, $to: a } = t.selection, c = r.blockRange(a, (t) => t.childCount > 0 && p(e, t.firstChild.type));
		if (!c) return !1;
		let l = c.startIndex;
		if (l == 0) return !1;
		let u = c.parent, d = u.child(l - 1);
		if (!p(e, d.type)) return !1;
		if (n) {
			let e = d.lastChild && d.lastChild.type == u.type, r = i.from(e ? d.lastChild.lastChild.type.create() : null), a = new o(i.from(d.type.create(null, i.from(u.type.create(null, r)))), e ? 3 : 1, 0), l = c.start, f = c.end;
			n(t.tr.step(new s(l - (e ? 3 : 1), f, l, f, a, 1, !0)).scrollIntoView());
		}
		return !0;
	};
}
export { d as a, u as i, v as n, m as r, h as t };
