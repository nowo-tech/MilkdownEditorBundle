import { Bt as e, Ft as t, Kt as n, Mt as r, Nt as i, Ot as a, Pt as o, Ut as s, Wt as c, yt as l } from "./lib-DngqToqI.js";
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
	let i = !1, a = t, c = t.$from.doc;
	if (t.depth >= 2 && t.$from.node(t.depth - 1).type.compatibleContent(n) && t.startIndex == 0) {
		if (t.$from.index(t.depth - 1) == 0) return !1;
		let e = c.resolve(t.start - 2);
		a = new s(e, e, t.depth), t.endIndex < t.parent.childCount && (t = new s(t.$from, c.resolve(t.$to.end(t.depth)), t.depth)), i = !0;
	}
	let l = o(a, n, r, t);
	return l ? (e && f(e, t, l, i, n), !0) : !1;
}
function f(t, r, o, s, c) {
	let l = e.empty;
	for (let t = o.length - 1; t >= 0; t--) l = e.from(o[t].type.create(o[t].attrs, l));
	t.step(new a(r.start - (s ? 2 : 0), r.end, r.start, r.end, new n(l, 0, 0), o.length, !0));
	let u = 0;
	for (let e = 0; e < o.length; e++) o[e].type == c && (u = e + 1);
	let d = o.length - u, f = r.start + o.length - (s ? 2 : 0), p = r.parent;
	for (let e = r.startIndex, n = r.endIndex, a = !0; e < n; e++, a = !1) !a && d && i(t.doc, f, d) && (t.split(f, d), f += 2 * d), f += p.child(e).nodeSize;
	return t;
}
function p(e, t) {
	return e instanceof c ? t == e : e.indexOf(t) > -1;
}
function m(t, r) {
	return function(a, o) {
		let { $from: s, $to: c, node: u } = a.selection;
		if (u && u.isBlock || s.depth < 2 || !s.sameParent(c)) return !1;
		let d = s.node(-1);
		if (!p(t, d.type)) return !1;
		if (s.parent.content.size == 0 && s.node(-1).childCount == s.indexAfter(-1)) {
			if (s.depth == 3 || !p(t, s.node(-3).type) || s.index(-2) != s.node(-2).childCount - 1) return !1;
			if (o) {
				let t = e.empty, r = s.index(-1) ? 1 : s.index(-2) ? 2 : 3;
				for (let n = s.depth - r; n >= s.depth - 3; n--) t = e.from(s.node(n).copy(t));
				let i = s.indexAfter(-1) < s.node(-2).childCount ? 1 : s.indexAfter(-2) < s.node(-3).childCount ? 2 : 3;
				t = t.append(e.from(s.node(-3).type.createAndFill()));
				let c = s.before(s.depth - (r - 1)), u = a.tr.replace(c, s.after(-i), new n(t, 4 - r, 0)), d = -1;
				u.doc.nodesBetween(c, u.doc.content.size, (e, t) => {
					if (d > -1) return !1;
					e.isTextblock && e.content.size == 0 && (d = t + 1);
				}), d > -1 && u.setSelection(l.near(u.doc.resolve(d))), o(u.scrollIntoView());
			}
			return !0;
		}
		let f = c.pos == s.end() ? d.contentMatchAt(0).defaultType : null, m = a.tr.delete(s.pos, c.pos), h = f || r ? [r ? {
			type: d.type,
			attrs: r
		} : null, f ? { type: f } : null] : void 0;
		return i(m.doc, s.pos, 2, h) ? (o && o(m.split(s.pos, 2, h).scrollIntoView()), !0) : !1;
	};
}
function h(e) {
	return function(t, n) {
		let { $from: r, $to: i } = t.selection, a = r.blockRange(i, (t) => t.childCount > 0 && p(e, t.firstChild.type));
		return a ? n ? p(e, r.node(a.depth - 1).type) ? g(t, n, a) : _(t, n, a) : !0 : !1;
	};
}
function g(i, o, c) {
	let l = i.tr, u = c.end, d = c.$to.end(c.depth), f = c.parent.child(c.endIndex - 1).type;
	u < d && (l.step(new a(u - 1, d, u, d, new n(e.from(f.create(null, c.parent.copy())), 1, 0), 1, !0)), c = new s(l.doc.resolve(c.$from.pos), l.doc.resolve(d), c.depth));
	let p = t(c);
	if (p == null) return !1;
	l.lift(c, p);
	let m = l.doc.resolve(l.mapping.map(u, -1) - 1);
	return r(l.doc, m.pos) && m.nodeBefore.type == m.nodeAfter.type && l.join(m.pos), o(l.scrollIntoView()), !0;
}
function _(t, r, i) {
	let o = t.tr, s = i.parent;
	for (let e = i.end, t = i.endIndex - 1, n = i.startIndex; t > n; t--) e -= s.child(t).nodeSize, o.delete(e - 1, e + 1);
	let c = o.doc.resolve(i.start), l = c.nodeAfter;
	if (o.mapping.map(i.end) != i.start + c.nodeAfter.nodeSize) return !1;
	let u = i.startIndex == 0, d = i.endIndex == s.childCount, f = c.node(-1), p = c.index(-1);
	if (!f.canReplace(p + +!u, p + 1, l.content.append(d ? e.empty : e.from(s)))) return !1;
	let m = c.pos, h = m + l.nodeSize;
	return o.step(new a(m - +!!u, h + +!!d, m + 1, h - 1, new n((u ? e.empty : e.from(s.copy(e.empty))).append(d ? e.empty : e.from(s.copy(e.empty))), +!u, +!d), +!u)), r(o.scrollIntoView()), !0;
}
function v(t) {
	return function(r, i) {
		let { $from: o, $to: s } = r.selection, c = o.blockRange(s, (e) => e.childCount > 0 && p(t, e.firstChild.type));
		if (!c) return !1;
		let l = c.startIndex;
		if (l == 0) return !1;
		let u = c.parent, d = u.child(l - 1);
		if (!p(t, d.type)) return !1;
		if (i) {
			let t = d.lastChild && d.lastChild.type == u.type, o = e.from(t ? d.lastChild.lastChild.type.create() : null), s = new n(e.from(d.type.create(null, e.from(u.type.create(null, o)))), t ? 3 : 1, 0), l = c.start, f = c.end;
			i(r.tr.step(new a(l - (t ? 3 : 1), f, l, f, s, 1, !0)).scrollIntoView());
		}
		return !0;
	};
}
export { d as a, u as i, v as n, m as r, h as t };
