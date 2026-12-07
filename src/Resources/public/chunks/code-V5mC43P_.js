import { n as e } from "./rolldown-runtime-BIlKYjNY.js";
import { A as t, B as n, C as r, D as i, E as a, F as o, G as s, H as c, I as l, J as u, K as d, L as f, M as p, N as m, O as h, P as g, R as _, S as v, T as y, U as b, V as x, W as S, X as C, Y as w, Z as ee, _ as te, a as T, b as ne, c as E, d as re, f as ie, g as ae, h as oe, i as se, j as ce, k as D, l as le, m as ue, n as de, o as fe, p as pe, q as me, r as O, s as he, t as ge, u as _e, v as ve, w as ye, x as be, y as xe, z as Se } from "./code-block-CRUAJIe7.js";
import { in as Ce } from "./lib-mHHIwPIm.js";
import { t as we } from "./mermaid-ZGC-RyT5.js";
import { a as Te } from "./runtime-BetbHeqE.js";
// node_modules/.pnpm/@lezer+common@1.5.5/node_modules/@lezer/common/dist/index.js
var Ee = 1024, De = 0, k = class {
	constructor(e, t) {
		this.from = e, this.to = t;
	}
}, A = class {
	constructor(e = {}) {
		this.id = De++, this.perNode = !!e.perNode, this.deserialize = e.deserialize || (() => {
			throw Error("This node type doesn't define a deserialize function");
		}), this.combine = e.combine || null;
	}
	add(e) {
		if (this.perNode) throw RangeError("Can't add per-node props to node types");
		return typeof e != "function" && (e = j.match(e)), (t) => {
			let n = e(t);
			return n === void 0 ? null : [this, n];
		};
	}
};
A.closedBy = new A({ deserialize: (e) => e.split(" ") }), A.openedBy = new A({ deserialize: (e) => e.split(" ") }), A.group = new A({ deserialize: (e) => e.split(" ") }), A.isolate = new A({ deserialize: (e) => {
	if (e && e != "rtl" && e != "ltr" && e != "auto") throw RangeError("Invalid value for isolate: " + e);
	return e || "auto";
} }), A.contextHash = new A({ perNode: !0 }), A.lookAhead = new A({ perNode: !0 }), A.mounted = new A({ perNode: !0 });
var Oe = class {
	constructor(e, t, n, r = !1) {
		this.tree = e, this.overlay = t, this.parser = n, this.bracketed = r;
	}
	static get(e) {
		return e && e.props && e.props[A.mounted.id];
	}
}, ke = Object.create(null), j = class e {
	constructor(e, t, n, r = 0) {
		this.name = e, this.props = t, this.id = n, this.flags = r;
	}
	static define(t) {
		let n = t.props && t.props.length ? Object.create(null) : ke, r = +!!t.top | (t.skipped ? 2 : 0) | (t.error ? 4 : 0) | (t.name == null ? 8 : 0), i = new e(t.name || "", n, t.id, r);
		if (t.props) {
			for (let e of t.props) if (Array.isArray(e) || (e = e(i)), e) {
				if (e[0].perNode) throw RangeError("Can't store a per-node prop on a node type");
				n[e[0].id] = e[1];
			}
		}
		return i;
	}
	prop(e) {
		return this.props[e.id];
	}
	get isTop() {
		return (this.flags & 1) > 0;
	}
	get isSkipped() {
		return (this.flags & 2) > 0;
	}
	get isError() {
		return (this.flags & 4) > 0;
	}
	get isAnonymous() {
		return (this.flags & 8) > 0;
	}
	is(e) {
		if (typeof e == "string") {
			if (this.name == e) return !0;
			let t = this.prop(A.group);
			return t ? t.indexOf(e) > -1 : !1;
		}
		return this.id == e;
	}
	static match(e) {
		let t = Object.create(null);
		for (let n in e) for (let r of n.split(" ")) t[r] = e[n];
		return (e) => {
			for (let n = e.prop(A.group), r = -1; r < (n ? n.length : 0); r++) {
				let i = t[r < 0 ? e.name : n[r]];
				if (i) return i;
			}
		};
	}
};
j.none = new j("", Object.create(null), 0, 8);
var Ae = class e {
	constructor(e) {
		this.types = e;
		for (let t = 0; t < e.length; t++) if (e[t].id != t) throw RangeError("Node type ids should correspond to array positions when creating a node set");
	}
	extend(...t) {
		let n = [];
		for (let e of this.types) {
			let r = null;
			for (let n of t) {
				let t = n(e);
				if (t) {
					r ||= Object.assign({}, e.props);
					let n = t[1], i = t[0];
					i.combine && i.id in r && (n = i.combine(r[i.id], n)), r[i.id] = n;
				}
			}
			n.push(r ? new j(e.name, r, e.id, e.flags) : e);
		}
		return new e(n);
	}
}, je = /* @__PURE__ */ new WeakMap(), Me = /* @__PURE__ */ new WeakMap(), M;
(function(e) {
	e[e.ExcludeBuffers = 1] = "ExcludeBuffers", e[e.IncludeAnonymous = 2] = "IncludeAnonymous", e[e.IgnoreMounts = 4] = "IgnoreMounts", e[e.IgnoreOverlays = 8] = "IgnoreOverlays", e[e.EnterBracketed = 16] = "EnterBracketed";
})(M ||= {});
var N = class e {
	constructor(e, t, n, r, i) {
		if (this.type = e, this.children = t, this.positions = n, this.length = r, this.props = null, i && i.length) {
			this.props = Object.create(null);
			for (let [e, t] of i) this.props[typeof e == "number" ? e : e.id] = t;
		}
	}
	toString() {
		let e = Oe.get(this);
		if (e && !e.overlay) return e.tree.toString();
		let t = "";
		for (let e of this.children) {
			let n = e.toString();
			n && (t && (t += ","), t += n);
		}
		return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (t.length ? "(" + t + ")" : "") : t;
	}
	cursor(e = 0) {
		return new Ge(this.topNode, e);
	}
	cursorAt(e, t = 0, n = 0) {
		let r = new Ge(je.get(this) || this.topNode);
		return r.moveTo(e, t), je.set(this, r._tree), r;
	}
	get topNode() {
		return new P(this, 0, 0, null);
	}
	resolve(e, t = 0) {
		let n = Ie(je.get(this) || this.topNode, e, t, !1);
		return je.set(this, n), n;
	}
	resolveInner(e, t = 0) {
		let n = Ie(Me.get(this) || this.topNode, e, t, !0);
		return Me.set(this, n), n;
	}
	resolveStack(e, t = 0) {
		return We(this, e, t);
	}
	iterate(e) {
		let { enter: t, leave: n, from: r = 0, to: i = this.length } = e, a = e.mode || 0, o = (a & M.IncludeAnonymous) > 0;
		for (let e = this.cursor(a | M.IncludeAnonymous);;) {
			let a = !1;
			if (e.from <= i && e.to >= r && (!o && e.type.isAnonymous || t(e) !== !1)) {
				if (e.firstChild()) continue;
				a = !0;
			}
			for (; a && n && (o || !e.type.isAnonymous) && n(e), !e.nextSibling();) {
				if (!e.parent()) return;
				a = !0;
			}
		}
	}
	prop(e) {
		return e.perNode ? this.props ? this.props[e.id] : void 0 : this.type.prop(e);
	}
	get propValues() {
		let e = [];
		if (this.props) for (let t in this.props) e.push([+t, this.props[t]]);
		return e;
	}
	balance(t = {}) {
		return this.children.length <= 8 ? this : Xe(j.none, this.children, this.positions, 0, this.children.length, 0, this.length, (t, n, r) => new e(this.type, t, n, r, this.propValues), t.makeTree || ((t, n, r) => new e(j.none, t, n, r)));
	}
	static build(e) {
		return qe(e);
	}
};
N.empty = new N(j.none, [], [], 0);
var Ne = class e {
	constructor(e, t) {
		this.buffer = e, this.index = t;
	}
	get id() {
		return this.buffer[this.index - 4];
	}
	get start() {
		return this.buffer[this.index - 3];
	}
	get end() {
		return this.buffer[this.index - 2];
	}
	get size() {
		return this.buffer[this.index - 1];
	}
	get pos() {
		return this.index;
	}
	next() {
		this.index -= 4;
	}
	fork() {
		return new e(this.buffer, this.index);
	}
}, Pe = class e {
	constructor(e, t, n) {
		this.buffer = e, this.length = t, this.set = n;
	}
	get type() {
		return j.none;
	}
	toString() {
		let e = [];
		for (let t = 0; t < this.buffer.length;) e.push(this.childString(t)), t = this.buffer[t + 3];
		return e.join(",");
	}
	childString(e) {
		let t = this.buffer[e], n = this.buffer[e + 3], r = this.set.types[t], i = r.name;
		if (/\W/.test(i) && !r.isError && (i = JSON.stringify(i)), e += 4, n == e) return i;
		let a = [];
		for (; e < n;) a.push(this.childString(e)), e = this.buffer[e + 3];
		return i + "(" + a.join(",") + ")";
	}
	findChild(e, t, n, r, i) {
		let { buffer: a } = this, o = -1;
		for (let s = e; s != t && !(Fe(i, r, a[s + 1], a[s + 2]) && (o = s, n > 0)); s = a[s + 3]);
		return o;
	}
	slice(t, n, r) {
		let i = this.buffer, a = new Uint16Array(n - t), o = 0;
		for (let e = t, s = 0; e < n;) {
			a[s++] = i[e++], a[s++] = i[e++] - r;
			let n = a[s++] = i[e++] - r;
			a[s++] = i[e++] - t, o = Math.max(o, n);
		}
		return new e(a, o, this.set);
	}
};
function Fe(e, t, n, r) {
	switch (e) {
		case -2: return n < t;
		case -1: return r >= t && n < t;
		case 0: return n < t && r > t;
		case 1: return n <= t && r > t;
		case 2: return r > t;
		case 4: return !0;
	}
}
function Ie(e, t, n, r) {
	for (; e.from == e.to || (n < 1 ? e.from >= t : e.from > t) || (n > -1 ? e.to <= t : e.to < t);) {
		let t = !r && e instanceof P && e.index < 0 ? null : e.parent;
		if (!t) return e;
		e = t;
	}
	let i = r ? 0 : M.IgnoreOverlays;
	if (r) for (let r = e, a = r.parent; a; r = a, a = r.parent) r instanceof P && r.index < 0 && a.enter(t, n, i)?.from != r.from && (e = a);
	for (;;) {
		let r = e.enter(t, n, i);
		if (!r) return e;
		e = r;
	}
}
var Le = class {
	cursor(e = 0) {
		return new Ge(this, e);
	}
	getChild(e, t = null, n = null) {
		let r = Re(this, e, t, n);
		return r.length ? r[0] : null;
	}
	getChildren(e, t = null, n = null) {
		return Re(this, e, t, n);
	}
	resolve(e, t = 0) {
		return Ie(this, e, t, !1);
	}
	resolveInner(e, t = 0) {
		return Ie(this, e, t, !0);
	}
	matchContext(e) {
		return ze(this.parent, e);
	}
	enterUnfinishedNodesBefore(e) {
		let t = this.childBefore(e), n = this;
		for (; t;) {
			let e = t.lastChild;
			if (!e || e.to != t.to) break;
			e.type.isError && e.from == e.to ? (n = t, t = e.prevSibling) : t = e;
		}
		return n;
	}
	get node() {
		return this;
	}
	get next() {
		return this.parent;
	}
}, P = class e extends Le {
	constructor(e, t, n, r) {
		super(), this._tree = e, this.from = t, this.index = n, this._parent = r;
	}
	get type() {
		return this._tree.type;
	}
	get name() {
		return this._tree.type.name;
	}
	get to() {
		return this.from + this._tree.length;
	}
	nextChild(t, n, r, i, a = 0) {
		for (let o = this;;) {
			for (let { children: s, positions: c } = o._tree, l = n > 0 ? s.length : -1; t != l; t += n) {
				let l = s[t], u = c[t] + o.from, d;
				if (a & M.EnterBracketed && l instanceof N && (d = Oe.get(l)) && !d.overlay && d.bracketed && r >= u && r <= u + l.length || Fe(i, r, u, u + l.length)) {
					if (l instanceof Pe) {
						if (a & M.ExcludeBuffers) continue;
						let e = l.findChild(0, l.buffer.length, n, r - u, i);
						if (e > -1) return new Ve(new Be(o, l, t, u), null, e);
					} else if (a & M.IncludeAnonymous || !l.type.isAnonymous || Ke(l)) {
						let s;
						if (!(a & M.IgnoreMounts) && (s = Oe.get(l)) && !s.overlay) return new e(s.tree, u, t, o);
						let c = new e(l, u, t, o);
						return a & M.IncludeAnonymous || !c.type.isAnonymous ? c : c.nextChild(n < 0 ? l.children.length - 1 : 0, n, r, i, a);
					}
				}
			}
			if (a & M.IncludeAnonymous || !o.type.isAnonymous || (t = o.index >= 0 ? o.index + n : n < 0 ? -1 : o._parent._tree.children.length, o = o._parent, !o)) return null;
		}
	}
	get firstChild() {
		return this.nextChild(0, 1, 0, 4);
	}
	get lastChild() {
		return this.nextChild(this._tree.children.length - 1, -1, 0, 4);
	}
	childAfter(e) {
		return this.nextChild(0, 1, e, 2);
	}
	childBefore(e) {
		return this.nextChild(this._tree.children.length - 1, -1, e, -2);
	}
	prop(e) {
		return this._tree.prop(e);
	}
	enter(t, n, r = 0) {
		let i;
		if (!(r & M.IgnoreOverlays) && (i = Oe.get(this._tree)) && i.overlay) {
			let a = t - this.from, o = r & M.EnterBracketed && i.bracketed;
			for (let { from: t, to: r } of i.overlay) if ((n > 0 || o ? t <= a : t < a) && (n < 0 || o ? r >= a : r > a)) return new e(i.tree, i.overlay[0].from + this.from, -1, this);
		}
		return this.nextChild(0, 1, t, n, r);
	}
	nextSignificantParent() {
		let e = this;
		for (; e.type.isAnonymous && e._parent;) e = e._parent;
		return e;
	}
	get parent() {
		return this._parent ? this._parent.nextSignificantParent() : null;
	}
	get nextSibling() {
		return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null;
	}
	get prevSibling() {
		return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null;
	}
	get tree() {
		return this._tree;
	}
	toTree() {
		return this._tree;
	}
	toString() {
		return this._tree.toString();
	}
};
function Re(e, t, n, r) {
	let i = e.cursor(), a = [];
	if (!i.firstChild()) return a;
	if (n != null) {
		for (let e = !1; !e;) if (e = i.type.is(n), !i.nextSibling()) return a;
	}
	for (;;) {
		if (r != null && i.type.is(r)) return a;
		if (i.type.is(t) && a.push(i.node), !i.nextSibling()) return r == null ? a : [];
	}
}
function ze(e, t, n = t.length - 1) {
	for (let r = e; n >= 0; r = r.parent) {
		if (!r) return !1;
		if (!r.type.isAnonymous) {
			if (t[n] && t[n] != r.name) return !1;
			n--;
		}
	}
	return !0;
}
var Be = class {
	constructor(e, t, n, r) {
		this.parent = e, this.buffer = t, this.index = n, this.start = r;
	}
}, Ve = class e extends Le {
	get name() {
		return this.type.name;
	}
	get from() {
		return this.context.start + this.context.buffer.buffer[this.index + 1];
	}
	get to() {
		return this.context.start + this.context.buffer.buffer[this.index + 2];
	}
	constructor(e, t, n) {
		super(), this.context = e, this._parent = t, this.index = n, this.type = e.buffer.set.types[e.buffer.buffer[n]];
	}
	child(t, n, r) {
		let { buffer: i } = this.context, a = i.findChild(this.index + 4, i.buffer[this.index + 3], t, n - this.context.start, r);
		return a < 0 ? null : new e(this.context, this, a);
	}
	get firstChild() {
		return this.child(1, 0, 4);
	}
	get lastChild() {
		return this.child(-1, 0, 4);
	}
	childAfter(e) {
		return this.child(1, e, 2);
	}
	childBefore(e) {
		return this.child(-1, e, -2);
	}
	prop(e) {
		return this.type.prop(e);
	}
	enter(t, n, r = 0) {
		if (r & M.ExcludeBuffers) return null;
		let { buffer: i } = this.context, a = i.findChild(this.index + 4, i.buffer[this.index + 3], n > 0 ? 1 : -1, t - this.context.start, n);
		return a < 0 ? null : new e(this.context, this, a);
	}
	get parent() {
		return this._parent || this.context.parent.nextSignificantParent();
	}
	externalSibling(e) {
		return this._parent ? null : this.context.parent.nextChild(this.context.index + e, e, 0, 4);
	}
	get nextSibling() {
		let { buffer: t } = this.context, n = t.buffer[this.index + 3];
		return n < (this._parent ? t.buffer[this._parent.index + 3] : t.buffer.length) ? new e(this.context, this._parent, n) : this.externalSibling(1);
	}
	get prevSibling() {
		let { buffer: t } = this.context, n = this._parent ? this._parent.index + 4 : 0;
		return this.index == n ? this.externalSibling(-1) : new e(this.context, this._parent, t.findChild(n, this.index, -1, 0, 4));
	}
	get tree() {
		return null;
	}
	toTree() {
		let e = [], t = [], { buffer: n } = this.context, r = this.index + 4, i = n.buffer[this.index + 3];
		if (i > r) {
			let a = n.buffer[this.index + 1];
			e.push(n.slice(r, i, a)), t.push(0);
		}
		return new N(this.type, e, t, this.to - this.from);
	}
	toString() {
		return this.context.buffer.childString(this.index);
	}
};
function He(e) {
	if (!e.length) return null;
	let t = 0, n = e[0];
	for (let r = 1; r < e.length; r++) {
		let i = e[r];
		(i.from > n.from || i.to < n.to) && (n = i, t = r);
	}
	let r = n instanceof P && n.index < 0 ? null : n.parent, i = e.slice();
	return r ? i[t] = r : i.splice(t, 1), new Ue(i, n);
}
var Ue = class {
	constructor(e, t) {
		this.heads = e, this.node = t;
	}
	get next() {
		return He(this.heads);
	}
};
function We(e, t, n) {
	let r = e.resolveInner(t, n), i = null;
	for (let e = r instanceof P ? r : r.context.parent; e; e = e.parent) if (e.index < 0) {
		let a = e.parent;
		(i ||= [r]).push(a.resolve(t, n)), e = a;
	} else {
		let a = Oe.get(e.tree);
		if (a && a.overlay && a.overlay[0].from <= t && a.overlay[a.overlay.length - 1].to >= t) {
			let o = new P(a.tree, a.overlay[0].from + e.from, -1, e);
			(i ||= [r]).push(Ie(o, t, n, !1));
		}
	}
	return i ? He(i) : r;
}
var Ge = class {
	get name() {
		return this.type.name;
	}
	constructor(e, t = 0) {
		if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = t & ~M.EnterBracketed, e instanceof P) this.yieldNode(e);
		else {
			this._tree = e.context.parent, this.buffer = e.context;
			for (let t = e._parent; t; t = t._parent) this.stack.unshift(t.index);
			this.bufferNode = e, this.yieldBuf(e.index);
		}
	}
	yieldNode(e) {
		return e ? (this._tree = e, this.type = e.type, this.from = e.from, this.to = e.to, !0) : !1;
	}
	yieldBuf(e, t) {
		this.index = e;
		let { start: n, buffer: r } = this.buffer;
		return this.type = t || r.set.types[r.buffer[e]], this.from = n + r.buffer[e + 1], this.to = n + r.buffer[e + 2], !0;
	}
	yield(e) {
		return e ? e instanceof P ? (this.buffer = null, this.yieldNode(e)) : (this.buffer = e.context, this.yieldBuf(e.index, e.type)) : !1;
	}
	toString() {
		return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString();
	}
	enterChild(e, t, n) {
		if (!this.buffer) return this.yield(this._tree.nextChild(e < 0 ? this._tree._tree.children.length - 1 : 0, e, t, n, this.mode));
		let { buffer: r } = this.buffer, i = r.findChild(this.index + 4, r.buffer[this.index + 3], e, t - this.buffer.start, n);
		return i < 0 ? !1 : (this.stack.push(this.index), this.yieldBuf(i));
	}
	firstChild() {
		return this.enterChild(1, 0, 4);
	}
	lastChild() {
		return this.enterChild(-1, 0, 4);
	}
	childAfter(e) {
		return this.enterChild(1, e, 2);
	}
	childBefore(e) {
		return this.enterChild(-1, e, -2);
	}
	enter(e, t, n = this.mode) {
		return this.buffer ? n & M.ExcludeBuffers ? !1 : this.enterChild(1, e, t) : this.yield(this._tree.enter(e, t, n));
	}
	parent() {
		if (!this.buffer) return this.yieldNode(this.mode & M.IncludeAnonymous ? this._tree._parent : this._tree.parent);
		if (this.stack.length) return this.yieldBuf(this.stack.pop());
		let e = this.mode & M.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
		return this.buffer = null, this.yieldNode(e);
	}
	sibling(e) {
		if (!this.buffer) return this._tree._parent ? this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + e, e, 0, 4, this.mode)) : !1;
		let { buffer: t } = this.buffer, n = this.stack.length - 1;
		if (e < 0) {
			let e = n < 0 ? 0 : this.stack[n] + 4;
			if (this.index != e) return this.yieldBuf(t.findChild(e, this.index, -1, 0, 4));
		} else {
			let e = t.buffer[this.index + 3];
			if (e < (n < 0 ? t.buffer.length : t.buffer[this.stack[n] + 3])) return this.yieldBuf(e);
		}
		return n < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + e, e, 0, 4, this.mode));
	}
	nextSibling() {
		return this.sibling(1);
	}
	prevSibling() {
		return this.sibling(-1);
	}
	atLastNode(e) {
		let t, n, { buffer: r } = this;
		if (r) {
			if (e > 0) {
				if (this.index < r.buffer.buffer.length) return !1;
			} else for (let e = 0; e < this.index; e++) if (r.buffer.buffer[e + 3] < this.index) return !1;
			({index: t, parent: n} = r);
		} else ({index: t, _parent: n} = this._tree);
		for (; n; {index: t, _parent: n} = n) if (t > -1) for (let r = t + e, i = e < 0 ? -1 : n._tree.children.length; r != i; r += e) {
			let e = n._tree.children[r];
			if (this.mode & M.IncludeAnonymous || e instanceof Pe || !e.type.isAnonymous || Ke(e)) return !1;
		}
		return !0;
	}
	move(e, t) {
		if (t && this.enterChild(e, 0, 4)) return !0;
		for (;;) {
			if (this.sibling(e)) return !0;
			if (this.atLastNode(e) || !this.parent()) return !1;
		}
	}
	next(e = !0) {
		return this.move(1, e);
	}
	prev(e = !0) {
		return this.move(-1, e);
	}
	moveTo(e, t = 0) {
		for (; (this.from == this.to || (t < 1 ? this.from >= e : this.from > e) || (t > -1 ? this.to <= e : this.to < e)) && this.parent(););
		for (; this.enterChild(1, e, t););
		return this;
	}
	get node() {
		if (!this.buffer) return this._tree;
		let e = this.bufferNode, t = null, n = 0;
		if (e && e.context == this.buffer) e: for (let r = this.index, i = this.stack.length; i >= 0;) {
			for (let a = e; a; a = a._parent) if (a.index == r) {
				if (r == this.index) return a;
				t = a, n = i + 1;
				break e;
			}
			r = this.stack[--i];
		}
		for (let e = n; e < this.stack.length; e++) t = new Ve(this.buffer, t, this.stack[e]);
		return this.bufferNode = new Ve(this.buffer, t, this.index);
	}
	get tree() {
		return this.buffer ? null : this._tree._tree;
	}
	iterate(e, t) {
		for (let n = 0;;) {
			let r = !1;
			if (this.type.isAnonymous || e(this) !== !1) {
				if (this.firstChild()) {
					n++;
					continue;
				}
				this.type.isAnonymous || (r = !0);
			}
			for (;;) {
				if (r && t && t(this), r = this.type.isAnonymous, !n) return;
				if (this.nextSibling()) break;
				this.parent(), n--, r = !0;
			}
		}
	}
	matchContext(e) {
		if (!this.buffer) return ze(this.node.parent, e);
		let { buffer: t } = this.buffer, { types: n } = t.set;
		for (let r = e.length - 1, i = this.stack.length - 1; r >= 0; i--) {
			if (i < 0) return ze(this._tree, e, r);
			let a = n[t.buffer[this.stack[i]]];
			if (!a.isAnonymous) {
				if (e[r] && e[r] != a.name) return !1;
				r--;
			}
		}
		return !0;
	}
};
function Ke(e) {
	return e.children.some((e) => e instanceof Pe || !e.type.isAnonymous || Ke(e));
}
function qe(e) {
	let { buffer: t, nodeSet: n, maxBufferLength: r = Ee, reused: i = [], minRepeatType: a = n.types.length } = e, o = Array.isArray(t) ? new Ne(t, t.length) : t, s = n.types, c = 0, l = 0;
	function u(e, t, _, v, y, b) {
		let { id: x, start: S, end: C, size: w } = o, ee = l, te = c;
		if (w < 0) {
			if (o.next(), w == -1) {
				let t = i[x];
				_.push(t), v.push(S - e);
				return;
			}
			if (w == -3) {
				c = x;
				return;
			}
			if (w == -4) {
				l = x;
				return;
			}
			throw RangeError(`Unrecognized record size: ${w}`);
		}
		let T = s[x], ne, E, re = S - e;
		if (C - S <= r && (E = h(o.pos - t, y))) {
			let t = new Uint16Array(E.size - E.skip), r = o.pos - E.size, i = t.length;
			for (; o.pos > r;) i = g(E.start, t, i);
			ne = new Pe(t, C - E.start, n), re = E.start - e;
		} else {
			let e = o.pos - w;
			o.next();
			let t = [], s = [], c = x >= a ? x : -1, h = 0, g = C, _ = ee;
			for (; o.pos > e;) c >= 0 && o.id == c && o.size >= 0 ? (o.end <= g - r && (p(t, s, S, h, o.end, g, c, _, te), h = t.length, g = o.end, _ = l), o.next()) : b > 2500 ? d(S, e, t, s) : (c >= 0 && o.size == -1 && i[o.id].type == n.types[c] && (h < t.length && p(t, s, S, h, o.end, g, c, _, te), h = t.length + 1, g = o.start, _ = l), u(S, e, t, s, c, b + 1));
			if (c >= 0 && h > 0 && h < t.length && p(t, s, S, h, S, g, c, _, te), t.reverse(), s.reverse(), c > -1 && h > 0) {
				let e = f(T, te);
				ne = Xe(T, t, s, 0, t.length, 0, C - S, e, e);
			} else ne = m(T, t, s, C - S, ee - C, te);
		}
		_.push(ne), v.push(re);
	}
	function d(e, t, i, a) {
		let s = [], c = 0, l = -1;
		for (; o.pos > t;) {
			let { id: e, start: t, end: n, size: i } = o;
			if (i > 4) o.next();
			else if (l > -1 && t < l) break;
			else l < 0 && (l = n - r), s.push(e, t, n), c++, o.next();
		}
		if (c) {
			let t = new Uint16Array(c * 4), r = s[s.length - 2];
			for (let e = s.length - 3, n = 0; e >= 0; e -= 3) t[n++] = s[e], t[n++] = s[e + 1] - r, t[n++] = s[e + 2] - r, t[n++] = n;
			i.push(new Pe(t, s[2] - r, n)), a.push(r - e);
		}
	}
	function f(e, t) {
		return (n, r, i) => {
			let a = 0, o = n.length - 1, s, c;
			if (o >= 0 && (s = n[o]) instanceof N) {
				if (!o && s.type == e && s.length == i) return s;
				(c = s.prop(A.lookAhead)) && (a = r[o] + s.length + c - i);
			}
			return m(e, n, r, i, a, t);
		};
	}
	function p(e, t, r, i, a, o, s, c, l) {
		let u = [], d = [];
		for (; e.length > i;) u.push(e.pop()), d.push(t.pop() + r - a);
		e.push(m(n.types[s], u, d, o - a, c - o, l)), t.push(a - r);
	}
	function m(e, t, n, r, i, a, o) {
		if (a) {
			let e = [A.contextHash, a];
			o = o ? [e].concat(o) : [e];
		}
		if (i > 25) {
			let e = [A.lookAhead, i];
			o = o ? [e].concat(o) : [e];
		}
		return new N(e, t, n, r, o);
	}
	function h(e, t) {
		let n = o.fork(), i = 0, s = 0, c = 0, l = n.end - r, u = {
			size: 0,
			start: 0,
			skip: 0
		};
		e: for (let r = n.pos - e; n.pos > r;) {
			let e = n.size;
			if (n.id == t && e >= 0) {
				u.size = i, u.start = s, u.skip = c, c += 4, i += 4, n.next();
				continue;
			}
			let o = n.pos - e;
			if (e < 0 || o < r || n.start < l) break;
			let d = n.id >= a ? 4 : 0, f = n.start;
			for (n.next(); n.pos > o;) {
				if (n.size < 0) {
					if (n.size == -3 || n.size == -4) d += 4;
					else break e;
				} else n.id >= a && (d += 4);
				n.next();
			}
			s = f, i += e, c += d;
		}
		return (t < 0 || i == e) && (u.size = i, u.start = s, u.skip = c), u.size > 4 ? u : void 0;
	}
	function g(e, t, n) {
		let { id: r, start: i, end: s, size: u } = o;
		if (o.next(), u >= 0 && r < a) {
			let a = n;
			if (u > 4) {
				let r = o.pos - (u - 4);
				for (; o.pos > r;) n = g(e, t, n);
			}
			t[--n] = a, t[--n] = s - e, t[--n] = i - e, t[--n] = r;
		} else u == -3 ? c = r : u == -4 && (l = r);
		return n;
	}
	let _ = [], v = [];
	for (; o.pos > 0;) u(e.start || 0, e.bufferStart || 0, _, v, -1, 0);
	let y = e.length ?? (_.length ? v[0] + _[0].length : 0);
	return new N(s[e.topID], _.reverse(), v.reverse(), y);
}
var Je = /* @__PURE__ */ new WeakMap();
function Ye(e, t) {
	if (!e.isAnonymous || t instanceof Pe || t.type != e) return 1;
	let n = Je.get(t);
	if (n == null) {
		n = 1;
		for (let r of t.children) {
			if (r.type != e || !(r instanceof N)) {
				n = 1;
				break;
			}
			n += Ye(e, r);
		}
		Je.set(t, n);
	}
	return n;
}
function Xe(e, t, n, r, i, a, o, s, c) {
	let l = 0;
	for (let n = r; n < i; n++) l += Ye(e, t[n]);
	let u = Math.ceil(l * 1.5 / 8), d = [], f = [];
	function p(t, n, r, i, o) {
		for (let s = r; s < i;) {
			let r = s, l = n[s], m = Ye(e, t[s]);
			for (s++; s < i; s++) {
				let n = Ye(e, t[s]);
				if (m + n >= u) break;
				m += n;
			}
			if (s == r + 1) {
				if (m > u) {
					let e = t[r];
					p(e.children, e.positions, 0, e.children.length, n[r] + o);
					continue;
				}
				d.push(t[r]);
			} else {
				let i = n[s - 1] + t[s - 1].length - l;
				d.push(Xe(e, t, n, r, s, l, i, null, c));
			}
			f.push(l + o - a);
		}
	}
	return p(t, n, r, i, 0), (s || c)(d, f, o);
}
var Ze = class {
	constructor() {
		this.map = /* @__PURE__ */ new WeakMap();
	}
	setBuffer(e, t, n) {
		let r = this.map.get(e);
		r || this.map.set(e, r = /* @__PURE__ */ new Map()), r.set(t, n);
	}
	getBuffer(e, t) {
		let n = this.map.get(e);
		return n && n.get(t);
	}
	set(e, t) {
		e instanceof Ve ? this.setBuffer(e.context.buffer, e.index, t) : e instanceof P && this.map.set(e.tree, t);
	}
	get(e) {
		return e instanceof Ve ? this.getBuffer(e.context.buffer, e.index) : e instanceof P ? this.map.get(e.tree) : void 0;
	}
	cursorSet(e, t) {
		e.buffer ? this.setBuffer(e.buffer.buffer, e.index, t) : this.map.set(e.tree, t);
	}
	cursorGet(e) {
		return e.buffer ? this.getBuffer(e.buffer.buffer, e.index) : this.map.get(e.tree);
	}
}, Qe = class e {
	constructor(e, t, n, r, i = !1, a = !1) {
		this.from = e, this.to = t, this.tree = n, this.offset = r, this.open = !!i | (a ? 2 : 0);
	}
	get openStart() {
		return (this.open & 1) > 0;
	}
	get openEnd() {
		return (this.open & 2) > 0;
	}
	static addTree(t, n = [], r = !1) {
		let i = [new e(0, t.length, t, 0, !1, r)];
		for (let e of n) e.to > t.length && i.push(e);
		return i;
	}
	static applyChanges(t, n, r = 128) {
		if (!n.length) return t;
		let i = [], a = 1, o = t.length ? t[0] : null;
		for (let s = 0, c = 0, l = 0;; s++) {
			let u = s < n.length ? n[s] : null, d = u ? u.fromA : 1e9;
			if (d - c >= r) for (; o && o.from < d;) {
				let n = o;
				if (c >= n.from || d <= n.to || l) {
					let t = Math.max(n.from, c) - l, r = Math.min(n.to, d) - l;
					n = t >= r ? null : new e(t, r, n.tree, n.offset + l, s > 0, !!u);
				}
				if (n && i.push(n), o.to > d) break;
				o = a < t.length ? t[a++] : null;
			}
			if (!u) break;
			c = u.toA, l = u.toA - u.toB;
		}
		return i;
	}
}, $e = class {
	startParse(e, t, n) {
		return typeof e == "string" && (e = new et(e)), n = n ? n.length ? n.map((e) => new k(e.from, e.to)) : [new k(0, 0)] : [new k(0, e.length)], this.createParse(e, t || [], n);
	}
	parse(e, t, n) {
		let r = this.startParse(e, t, n);
		for (;;) {
			let e = r.advance();
			if (e) return e;
		}
	}
}, et = class {
	constructor(e) {
		this.string = e;
	}
	get length() {
		return this.string.length;
	}
	chunk(e) {
		return this.string.slice(e);
	}
	get lineChunks() {
		return !1;
	}
	read(e, t) {
		return this.string.slice(e, t);
	}
};
function tt(e) {
	return (t, n, r, i) => new ot(t, e, n, r, i);
}
var nt = class {
	constructor(e, t, n, r, i, a) {
		this.parser = e, this.parse = t, this.overlay = n, this.bracketed = r, this.target = i, this.from = a;
	}
};
function rt(e) {
	if (!e.length || e.some((e) => e.from >= e.to)) throw RangeError("Invalid inner parse ranges given: " + JSON.stringify(e));
}
var it = class {
	constructor(e, t, n, r, i, a, o, s) {
		this.parser = e, this.predicate = t, this.mounts = n, this.index = r, this.start = i, this.bracketed = a, this.target = o, this.prev = s, this.depth = 0, this.ranges = [];
	}
}, at = new A({ perNode: !0 }), ot = class {
	constructor(e, t, n, r, i) {
		this.nest = t, this.input = n, this.fragments = r, this.ranges = i, this.inner = [], this.innerDone = 0, this.baseTree = null, this.stoppedAt = null, this.baseParse = e;
	}
	advance() {
		if (this.baseParse) {
			let e = this.baseParse.advance();
			if (!e) return null;
			if (this.baseParse = null, this.baseTree = e, this.startInner(), this.stoppedAt != null) for (let e of this.inner) e.parse.stopAt(this.stoppedAt);
		}
		if (this.innerDone == this.inner.length) {
			let e = this.baseTree;
			return this.stoppedAt != null && (e = new N(e.type, e.children, e.positions, e.length, e.propValues.concat([[at, this.stoppedAt]]))), e;
		}
		let e = this.inner[this.innerDone], t = e.parse.advance();
		if (t) {
			this.innerDone++;
			let n = Object.assign(Object.create(null), e.target.props);
			n[A.mounted.id] = new Oe(t, e.overlay, e.parser, e.bracketed), e.target.props = n;
		}
		return null;
	}
	get parsedPos() {
		if (this.baseParse) return 0;
		let e = this.input.length;
		for (let t = this.innerDone; t < this.inner.length; t++) this.inner[t].from < e && (e = Math.min(e, this.inner[t].parse.parsedPos));
		return e;
	}
	stopAt(e) {
		if (this.stoppedAt = e, this.baseParse) this.baseParse.stopAt(e);
		else for (let t = this.innerDone; t < this.inner.length; t++) this.inner[t].parse.stopAt(e);
	}
	startInner() {
		let e = new ft(this.fragments), t = null, n = null, r = new Ge(new P(this.baseTree, this.ranges[0].from, 0, null), M.IncludeAnonymous | M.IgnoreMounts);
		e: for (let i, a;;) {
			let o = !0, s;
			if (this.stoppedAt != null && r.from >= this.stoppedAt) o = !1;
			else if (e.hasNode(r)) {
				if (t) {
					let e = t.mounts.find((e) => e.frag.from <= r.from && e.frag.to >= r.to && e.mount.overlay);
					if (e) for (let n of e.mount.overlay) {
						let i = n.from + e.pos, a = n.to + e.pos;
						i >= r.from && a <= r.to && !t.ranges.some((e) => e.from < a && e.to > i) && t.ranges.push({
							from: i,
							to: a
						});
					}
				}
				o = !1;
			} else if (n && (a = st(n.ranges, r.from, r.to))) o = a != 2;
			else if (!r.type.isAnonymous && (i = this.nest(r, this.input)) && (r.from < r.to || !i.overlay)) {
				r.tree || (lt(r), t && t.depth++, n && n.depth++);
				let a = e.findMounts(r.from, i.parser);
				if (typeof i.overlay == "function") t = new it(i.parser, i.overlay, a, this.inner.length, r.from, !!i.bracketed, r.tree, t);
				else {
					let e = pt(this.ranges, i.overlay || (r.from < r.to ? [new k(r.from, r.to)] : []));
					e.length && rt(e), (e.length || !i.overlay) && this.inner.push(new nt(i.parser, e.length ? i.parser.startParse(this.input, ht(a, e), e) : i.parser.startParse(""), i.overlay ? i.overlay.map((e) => new k(e.from - r.from, e.to - r.from)) : null, !!i.bracketed, r.tree, e.length ? e[0].from : r.from)), i.overlay ? e.length && (n = {
						ranges: e,
						depth: 0,
						prev: n
					}) : o = !1;
				}
			} else if (t && (s = t.predicate(r)) && (s === !0 && (s = new k(r.from, r.to)), s.from < s.to)) {
				let e = t.ranges.length - 1;
				e >= 0 && t.ranges[e].to == s.from ? t.ranges[e] = {
					from: t.ranges[e].from,
					to: s.to
				} : t.ranges.push(s);
			}
			if (o && r.firstChild()) t && t.depth++, n && n.depth++;
			else for (; !r.nextSibling();) {
				if (!r.parent()) break e;
				if (t && !--t.depth) {
					let e = pt(this.ranges, t.ranges);
					e.length && (rt(e), this.inner.splice(t.index, 0, new nt(t.parser, t.parser.startParse(this.input, ht(t.mounts, e), e), t.ranges.map((e) => new k(e.from - t.start, e.to - t.start)), t.bracketed, t.target, e[0].from))), t = t.prev;
				}
				n && !--n.depth && (n = n.prev);
			}
		}
	}
};
function st(e, t, n) {
	for (let r of e) {
		if (r.from >= n) break;
		if (r.to > t) return r.from <= t && r.to >= n ? 2 : 1;
	}
	return 0;
}
function ct(e, t, n, r, i, a) {
	if (t < n) {
		let o = e.buffer[t + 1];
		r.push(e.slice(t, n, o)), i.push(o - a);
	}
}
function lt(e) {
	let { node: t } = e, n = [], r = t.context.buffer;
	do
		n.push(e.index), e.parent();
	while (!e.tree);
	let i = e.tree, a = i.children.indexOf(r), o = i.children[a], s = o.buffer, c = [a];
	function l(e, r, i, a, u, d) {
		let f = n[d], p = [], m = [];
		ct(o, e, f, p, m, a);
		let h = s[f + 1], g = s[f + 2];
		c.push(p.length);
		let _ = d ? l(f + 4, s[f + 3], o.set.types[s[f]], h, g - h, d - 1) : t.toTree();
		return p.push(_), m.push(h - a), ct(o, s[f + 3], r, p, m, a), new N(i, p, m, u);
	}
	i.children[a] = l(0, s.length, j.none, 0, o.length, n.length - 1);
	for (let t of c) {
		let n = e.tree.children[t], r = e.tree.positions[t];
		e.yield(new P(n, r + e.from, t, e._tree));
	}
}
var ut = class {
	constructor(e, t) {
		this.offset = t, this.done = !1, this.cursor = e.cursor(M.IncludeAnonymous | M.IgnoreMounts | M.ExcludeBuffers);
	}
	moveTo(e) {
		let { cursor: t } = this, n = e - this.offset;
		for (; !this.done && t.from < n;) if (!(t.to >= n && t.enter(n, 1, M.IncludeAnonymous | M.IgnoreMounts | M.IgnoreOverlays | M.ExcludeBuffers))) {
			if (t.to <= n) t.next(!1) || (this.done = !0);
			else break;
		}
	}
	hasNode(e) {
		if (this.moveTo(e.from), !this.done && this.cursor.from + this.offset == e.from && this.cursor.tree) for (let t = this.cursor.tree;;) {
			if (t == e.tree) return !0;
			if (t.children.length && t.positions[0] == 0 && t.children[0] instanceof N) t = t.children[0];
			else break;
		}
		return !1;
	}
};
function dt(e) {
	let t = e.tree.prop(at);
	return t == null ? e.to : Math.min(e.to, t - e.offset);
}
var ft = class {
	constructor(e) {
		if (this.fragments = e, this.curTo = 0, this.fragI = 0, e.length) {
			let t = this.curFrag = e[0];
			this.curTo = dt(t), this.inner = new ut(t.tree, -t.offset);
		} else this.curFrag = this.inner = null;
	}
	hasNode(e) {
		for (; this.curFrag && e.from >= this.curTo;) this.nextFrag();
		return this.curFrag && this.curFrag.from <= e.from && this.curTo >= e.to && this.inner.hasNode(e);
	}
	nextFrag() {
		if (this.fragI++, this.fragI == this.fragments.length) this.curFrag = this.inner = null;
		else {
			let e = this.curFrag = this.fragments[this.fragI];
			this.curTo = dt(e), this.inner = new ut(e.tree, -e.offset);
		}
	}
	findMounts(e, t) {
		let n = [];
		if (this.inner) {
			this.inner.cursor.moveTo(e, 1);
			for (let e = this.inner.cursor.node; e; e = e.parent) {
				let r = e.tree?.prop(A.mounted);
				if (r && r.parser == t) for (let t = this.fragI; t < this.fragments.length; t++) {
					let i = this.fragments[t];
					if (i.from >= e.to) break;
					i.tree == this.curFrag.tree && n.push({
						frag: i,
						pos: e.from - i.offset,
						mount: r
					});
				}
			}
		}
		return n;
	}
};
function pt(e, t) {
	let n = null, r = t;
	for (let i = 1, a = 0; i < e.length; i++) {
		let o = e[i - 1].to, s = e[i].from;
		for (; a < r.length; a++) {
			let e = r[a];
			if (e.from >= s) break;
			e.to <= o || (n || (r = n = t.slice()), e.from < o ? (n[a] = new k(e.from, o), e.to > s && n.splice(a + 1, 0, new k(s, e.to))) : e.to > s ? n[a--] = new k(s, e.to) : n.splice(a--, 1));
		}
	}
	return r;
}
function mt(e, t, n, r) {
	let i = 0, a = 0, o = !1, s = !1, c = -1e9, l = [];
	for (;;) {
		let u = i == e.length ? 1e9 : o ? e[i].to : e[i].from, d = a == t.length ? 1e9 : s ? t[a].to : t[a].from;
		if (o != s) {
			let e = Math.max(c, n), t = Math.min(u, d, r);
			e < t && l.push(new k(e, t));
		}
		if (c = Math.min(u, d), c == 1e9) break;
		u == c && (o ? (o = !1, i++) : o = !0), d == c && (s ? (s = !1, a++) : s = !0);
	}
	return l;
}
function ht(e, t) {
	let n = [];
	for (let { pos: r, mount: i, frag: a } of e) {
		let e = r + (i.overlay ? i.overlay[0].from : 0), o = e + i.tree.length, s = Math.max(a.from, e), c = Math.min(a.to, o);
		if (i.overlay) {
			let o = mt(t, i.overlay.map((e) => new k(e.from + r, e.to + r)), s, c);
			for (let t = 0, r = s;; t++) {
				let s = t == o.length, l = s ? c : o[t].from;
				if (l > r && n.push(new Qe(r, l, i.tree, -e, a.from >= r || a.openStart, a.to <= l || a.openEnd)), s) break;
				r = o[t].to;
			}
		} else n.push(new Qe(s, c, i.tree, -e, a.from >= e || a.openStart, a.to <= o || a.openEnd));
	}
	return n;
}
// node_modules/.pnpm/@lezer+highlight@1.2.5/node_modules/@lezer/highlight/dist/index.js
var gt = 0, _t = class e {
	constructor(e, t, n, r) {
		this.name = e, this.set = t, this.base = n, this.modified = r, this.id = gt++;
	}
	toString() {
		let { name: e } = this;
		for (let t of this.modified) t.name && (e = `${t.name}(${e})`);
		return e;
	}
	static define(t, n) {
		let r = typeof t == "string" ? t : "?";
		if (t instanceof e && (n = t), n?.base) throw Error("Can not derive from a modified tag");
		let i = new e(r, [], null, []);
		if (i.set.push(i), n) for (let e of n.set) i.set.push(e);
		return i;
	}
	static defineModifier(e) {
		let t = new yt(e);
		return (e) => e.modified.indexOf(t) > -1 ? e : yt.get(e.base || e, e.modified.concat(t).sort((e, t) => e.id - t.id));
	}
}, vt = 0, yt = class e {
	constructor(e) {
		this.name = e, this.instances = [], this.id = vt++;
	}
	static get(t, n) {
		if (!n.length) return t;
		let r = n[0].instances.find((e) => e.base == t && bt(n, e.modified));
		if (r) return r;
		let i = [], a = new _t(t.name, i, t, n);
		for (let e of n) e.instances.push(a);
		let o = xt(n);
		for (let n of t.set) if (!n.modified.length) for (let t of o) i.push(e.get(n, t));
		return a;
	}
};
function bt(e, t) {
	return e.length == t.length && e.every((e, n) => e == t[n]);
}
function xt(e) {
	let t = [[]];
	for (let n = 0; n < e.length; n++) for (let r = 0, i = t.length; r < i; r++) t.push(t[r].concat(e[n]));
	return t.sort((e, t) => t.length - e.length);
}
function St(e) {
	let t = Object.create(null);
	for (let n in e) {
		let r = e[n];
		Array.isArray(r) || (r = [r]);
		for (let e of n.split(" ")) if (e) {
			let n = [], i = 2, a = e;
			for (let t = 0;;) {
				if (a == "..." && t > 0 && t + 3 == e.length) {
					i = 1;
					break;
				}
				let r = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(a);
				if (!r) throw RangeError("Invalid path: " + e);
				if (n.push(r[0] == "*" ? "" : r[0][0] == "\"" ? JSON.parse(r[0]) : r[0]), t += r[0].length, t == e.length) break;
				let o = e[t++];
				if (t == e.length && o == "!") {
					i = 0;
					break;
				}
				if (o != "/") throw RangeError("Invalid path: " + e);
				a = e.slice(t);
			}
			let o = n.length - 1, s = n[o];
			if (!s) throw RangeError("Invalid path: " + e);
			t[s] = new wt(r, i, o > 0 ? n.slice(0, o) : null).sort(t[s]);
		}
	}
	return Ct.add(t);
}
var Ct = new A({ combine(e, t) {
	let n, r, i;
	for (; e || t;) {
		if (!e || t && e.depth <= t.depth ? (i = t, t = t.next) : (i = e, e = e.next), n && n.mode == i.mode && !i.context && !n.context) continue;
		let a = new wt(i.tags, i.mode, i.context);
		n ? n.next = a : r = a, n = a;
	}
	return r;
} }), wt = class {
	constructor(e, t, n, r) {
		this.tags = e, this.mode = t, this.context = n, this.next = r;
	}
	get opaque() {
		return this.mode == 0;
	}
	get inherit() {
		return this.mode == 1;
	}
	sort(e) {
		return !e || e.depth < this.depth ? (this.next = e, this) : (e.next = this.sort(e.next), e);
	}
	get depth() {
		return this.context ? this.context.length : 0;
	}
};
wt.empty = new wt([], 2, null);
function Tt(e, t) {
	let n = Object.create(null);
	for (let t of e) if (!Array.isArray(t.tag)) n[t.tag.id] = t.class;
	else for (let e of t.tag) n[e.id] = t.class;
	let { scope: r, all: i = null } = t || {};
	return {
		style: (e) => {
			let t = i;
			for (let r of e) for (let e of r.set) {
				let r = n[e.id];
				if (r) {
					t = t ? t + " " + r : r;
					break;
				}
			}
			return t;
		},
		scope: r
	};
}
function Et(e, t) {
	let n = null;
	for (let r of e) {
		let e = r.style(t);
		e && (n = n ? n + " " + e : e);
	}
	return n;
}
function Dt(e, t, n, r = 0, i = e.length) {
	let a = new Ot(r, Array.isArray(t) ? t : [t], n);
	a.highlightRange(e.cursor(), r, i, "", a.highlighters), a.flush(i);
}
var Ot = class {
	constructor(e, t, n) {
		this.at = e, this.highlighters = t, this.span = n, this.class = "";
	}
	startSpan(e, t) {
		t != this.class && (this.flush(e), e > this.at && (this.at = e), this.class = t);
	}
	flush(e) {
		e > this.at && this.class && this.span(this.at, e, this.class);
	}
	highlightRange(e, t, n, r, i) {
		let { type: a, from: o, to: s } = e;
		if (o >= n || s <= t) return;
		a.isTop && (i = this.highlighters.filter((e) => !e.scope || e.scope(a)));
		let c = r, l = kt(e) || wt.empty, u = Et(i, l.tags);
		if (u && (c && (c += " "), c += u, l.mode == 1 && (r += (r ? " " : "") + u)), this.startSpan(Math.max(t, o), c), l.opaque) return;
		let d = e.tree && e.tree.prop(A.mounted);
		if (d && d.overlay) {
			let a = e.node.enter(d.overlay[0].from + o, 1), l = this.highlighters.filter((e) => !e.scope || e.scope(d.tree.type)), u = e.firstChild();
			for (let f = 0, p = o;; f++) {
				let m = f < d.overlay.length ? d.overlay[f] : null, h = m ? m.from + o : s, g = Math.max(t, p), _ = Math.min(n, h);
				if (g < _ && u) for (; e.from < _ && (this.highlightRange(e, g, _, r, i), this.startSpan(Math.min(_, e.to), c), !(e.to >= h || !e.nextSibling())););
				if (!m || h > n) break;
				p = m.to + o, p > t && (this.highlightRange(a.cursor(), Math.max(t, m.from + o), Math.min(n, p), "", l), this.startSpan(Math.min(n, p), c));
			}
			u && e.parent();
		} else if (e.firstChild()) {
			d && (r = "");
			do
				if (!(e.to <= t)) {
					if (e.from >= n) break;
					this.highlightRange(e, t, n, r, i), this.startSpan(Math.min(n, e.to), c);
				}
			while (e.nextSibling());
			e.parent();
		}
	}
};
function kt(e) {
	let t = e.type.prop(Ct);
	for (; t && t.context && !e.matchContext(t.context);) t = t.next;
	return t || null;
}
var F = _t.define, At = F(), jt = F(), Mt = F(jt), Nt = F(jt), Pt = F(), Ft = F(Pt), It = F(Pt), Lt = F(), Rt = F(Lt), zt = F(), Bt = F(), Vt = F(), Ht = F(Vt), Ut = F(), I = {
	comment: At,
	lineComment: F(At),
	blockComment: F(At),
	docComment: F(At),
	name: jt,
	variableName: F(jt),
	typeName: Mt,
	tagName: F(Mt),
	propertyName: Nt,
	attributeName: F(Nt),
	className: F(jt),
	labelName: F(jt),
	namespace: F(jt),
	macroName: F(jt),
	literal: Pt,
	string: Ft,
	docString: F(Ft),
	character: F(Ft),
	attributeValue: F(Ft),
	number: It,
	integer: F(It),
	float: F(It),
	bool: F(Pt),
	regexp: F(Pt),
	escape: F(Pt),
	color: F(Pt),
	url: F(Pt),
	keyword: zt,
	self: F(zt),
	null: F(zt),
	atom: F(zt),
	unit: F(zt),
	modifier: F(zt),
	operatorKeyword: F(zt),
	controlKeyword: F(zt),
	definitionKeyword: F(zt),
	moduleKeyword: F(zt),
	operator: Bt,
	derefOperator: F(Bt),
	arithmeticOperator: F(Bt),
	logicOperator: F(Bt),
	bitwiseOperator: F(Bt),
	compareOperator: F(Bt),
	updateOperator: F(Bt),
	definitionOperator: F(Bt),
	typeOperator: F(Bt),
	controlOperator: F(Bt),
	punctuation: Vt,
	separator: F(Vt),
	bracket: Ht,
	angleBracket: F(Ht),
	squareBracket: F(Ht),
	paren: F(Ht),
	brace: F(Ht),
	content: Lt,
	heading: Rt,
	heading1: F(Rt),
	heading2: F(Rt),
	heading3: F(Rt),
	heading4: F(Rt),
	heading5: F(Rt),
	heading6: F(Rt),
	contentSeparator: F(Lt),
	list: F(Lt),
	quote: F(Lt),
	emphasis: F(Lt),
	strong: F(Lt),
	link: F(Lt),
	monospace: F(Lt),
	strikethrough: F(Lt),
	inserted: F(),
	deleted: F(),
	changed: F(),
	invalid: F(),
	meta: Ut,
	documentMeta: F(Ut),
	annotation: F(Ut),
	processingInstruction: F(Ut),
	definition: _t.defineModifier("definition"),
	constant: _t.defineModifier("constant"),
	function: _t.defineModifier("function"),
	standard: _t.defineModifier("standard"),
	local: _t.defineModifier("local"),
	special: _t.defineModifier("special")
};
for (let e in I) {
	let t = I[e];
	t instanceof _t && (t.name = e);
}
Tt([
	{
		tag: I.link,
		class: "tok-link"
	},
	{
		tag: I.heading,
		class: "tok-heading"
	},
	{
		tag: I.emphasis,
		class: "tok-emphasis"
	},
	{
		tag: I.strong,
		class: "tok-strong"
	},
	{
		tag: I.keyword,
		class: "tok-keyword"
	},
	{
		tag: I.atom,
		class: "tok-atom"
	},
	{
		tag: I.bool,
		class: "tok-bool"
	},
	{
		tag: I.url,
		class: "tok-url"
	},
	{
		tag: I.labelName,
		class: "tok-labelName"
	},
	{
		tag: I.inserted,
		class: "tok-inserted"
	},
	{
		tag: I.deleted,
		class: "tok-deleted"
	},
	{
		tag: I.literal,
		class: "tok-literal"
	},
	{
		tag: I.string,
		class: "tok-string"
	},
	{
		tag: I.number,
		class: "tok-number"
	},
	{
		tag: [
			I.regexp,
			I.escape,
			I.special(I.string)
		],
		class: "tok-string2"
	},
	{
		tag: I.variableName,
		class: "tok-variableName"
	},
	{
		tag: I.local(I.variableName),
		class: "tok-variableName tok-local"
	},
	{
		tag: I.definition(I.variableName),
		class: "tok-variableName tok-definition"
	},
	{
		tag: I.special(I.variableName),
		class: "tok-variableName2"
	},
	{
		tag: I.definition(I.propertyName),
		class: "tok-propertyName tok-definition"
	},
	{
		tag: I.typeName,
		class: "tok-typeName"
	},
	{
		tag: I.namespace,
		class: "tok-namespace"
	},
	{
		tag: I.className,
		class: "tok-className"
	},
	{
		tag: I.macroName,
		class: "tok-macroName"
	},
	{
		tag: I.propertyName,
		class: "tok-propertyName"
	},
	{
		tag: I.operator,
		class: "tok-operator"
	},
	{
		tag: I.comment,
		class: "tok-comment"
	},
	{
		tag: I.meta,
		class: "tok-meta"
	},
	{
		tag: I.invalid,
		class: "tok-invalid"
	},
	{
		tag: I.punctuation,
		class: "tok-punctuation"
	}
]);
// node_modules/.pnpm/style-mod@4.1.4/node_modules/style-mod/src/style-mod.js
var Wt = "ͼ", Gt = typeof Symbol > "u" ? "__ͼ" : Symbol.for(Wt), Kt = typeof Symbol > "u" ? "__styleSet" + Math.floor(Math.random() * 1e8) : Symbol("styleSet"), qt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : {}, Jt = class {
	constructor(e, t) {
		this.rules = [];
		let { finish: n } = t || {};
		function r(e) {
			return /^@/.test(e) ? [e] : e.split(/,\s*/);
		}
		function i(e, t, a, o) {
			let s = [], c = /^@(\w+)\b/.exec(e[0]), l = c && c[1] == "keyframes";
			if (c && t == null) return a.push(e[0] + ";");
			for (let n in t) {
				let o = t[n];
				if (/&/.test(n)) i(n.split(/,\s*/).map((t) => e.map((e) => t.replace(/&/, e))).reduce((e, t) => e.concat(t)), o, a);
				else if (o && typeof o == "object") {
					if (!c) throw RangeError("The value of a property (" + n + ") should be a primitive value.");
					i(r(n), o, s, l);
				} else o != null && s.push(n.replace(/_.*/, "").replace(/[A-Z]/g, (e) => "-" + e.toLowerCase()) + ": " + o + ";");
			}
			(s.length || l) && a.push((n && !c && !o ? e.map(n) : e).join(", ") + " {" + s.join(" ") + "}");
		}
		for (let t in e) i(r(t), e[t], this.rules);
	}
	getRules() {
		return this.rules.join("\n");
	}
	static newName() {
		let e = qt[Gt] || 1;
		return qt[Gt] = e + 1, Wt + e.toString(36);
	}
	static mount(e, t, n) {
		let r = e[Kt], i = n && n.nonce;
		r ? i && r.setNonce(i) : r = new Xt(e, i), r.mount(Array.isArray(t) ? t : [t], e);
	}
}, Yt = /* @__PURE__ */ new Map(), Xt = class {
	constructor(e, t) {
		let n = e.ownerDocument || e, r = n.defaultView;
		if (!e.head && e.adoptedStyleSheets && r.CSSStyleSheet) {
			let t = Yt.get(n);
			if (t) return e[Kt] = t;
			this.sheet = new r.CSSStyleSheet(), Yt.set(n, this);
		} else this.styleTag = n.createElement("style"), t && this.styleTag.setAttribute("nonce", t);
		this.modules = [], e[Kt] = this;
	}
	mount(e, t) {
		let n = this.sheet, r = 0, i = 0, a = !1;
		for (let t = 0; t < e.length; t++) {
			let o = e[t], s = this.modules.indexOf(o);
			if (s < i && s > -1 && (this.modules.splice(s, 1), a = !0, i--, s = -1), s == -1) {
				if (this.modules.splice(i++, 0, o), a = !0, n) for (let e = 0; e < o.rules.length; e++) n.insertRule(o.rules[e], r++);
			} else {
				for (; i < s;) r += this.modules[i++].rules.length;
				r += o.rules.length, i++;
			}
		}
		if (n) t.adoptedStyleSheets.indexOf(this.sheet) < 0 && (t.adoptedStyleSheets = [this.sheet, ...t.adoptedStyleSheets]);
		else {
			if (a) {
				let e = "";
				for (let t = 0; t < this.modules.length; t++) e += this.modules[t].getRules() + "\n";
				this.styleTag.textContent = e;
			}
			let e = t.head || t;
			this.styleTag.parentNode != e && e.insertBefore(this.styleTag, e.firstChild);
		}
	}
	setNonce(e) {
		this.styleTag && this.styleTag.getAttribute("nonce") != e && this.styleTag.setAttribute("nonce", e);
	}
};
// node_modules/.pnpm/@codemirror+streamparser@6.0.0/node_modules/@codemirror/streamparser/dist/index.js
function Zt(e, t, n, r = 0, i = 0) {
	t ?? (t = e.search(/[^\s\u00a0]/), t == -1 && (t = e.length));
	let a = i;
	for (let i = r; i < t; i++) e.charCodeAt(i) == 9 ? a += n - a % n : a++;
	return a;
}
var Qt = class {
	constructor(e, t, n, r) {
		this.string = e, this.tabSize = t, this.indentUnit = n, this.overrideIndent = r, this.pos = 0, this.start = 0, this.lastColumnPos = 0, this.lastColumnValue = 0;
	}
	eol() {
		return this.pos >= this.string.length;
	}
	sol() {
		return this.pos == 0;
	}
	peek() {
		return this.string.charAt(this.pos) || void 0;
	}
	next() {
		if (this.pos < this.string.length) return this.string.charAt(this.pos++);
	}
	eat(e) {
		let t = this.string.charAt(this.pos), n;
		if (n = typeof e == "string" ? t == e : t && (e instanceof RegExp ? e.test(t) : e(t)), n) return ++this.pos, t;
	}
	eatWhile(e) {
		let t = this.pos;
		for (; this.eat(e););
		return this.pos > t;
	}
	eatSpace() {
		let e = this.pos;
		for (; /[\s\u00a0]/.test(this.string.charAt(this.pos));) ++this.pos;
		return this.pos > e;
	}
	skipToEnd() {
		this.pos = this.string.length;
	}
	skipTo(e) {
		let t = this.string.indexOf(e, this.pos);
		if (t > -1) return this.pos = t, !0;
	}
	backUp(e) {
		this.pos -= e;
	}
	column() {
		return this.lastColumnPos < this.start && (this.lastColumnValue = Zt(this.string, this.start, this.tabSize, this.lastColumnPos, this.lastColumnValue), this.lastColumnPos = this.start), this.lastColumnValue;
	}
	indentation() {
		return this.overrideIndent ?? Zt(this.string, null, this.tabSize);
	}
	match(e, t, n) {
		if (typeof e == "string") {
			let r = (e) => n ? e.toLowerCase() : e;
			return r(this.string.substr(this.pos, e.length)) == r(e) ? (t !== !1 && (this.pos += e.length), !0) : null;
		}
		{
			let n = this.string.slice(this.pos).match(e);
			return n && n.index > 0 ? null : (n && t !== !1 && (this.pos += n[0].length), n);
		}
	}
	current() {
		return this.string.slice(this.start, this.pos);
	}
}, $t = /*@__PURE__*/ new A();
function en(e) {
	return l.define({ combine: e ? (t) => t.concat(e) : void 0 });
}
var tn = /*@__PURE__*/ new A(), L = class {
	constructor(e, t, n = [], r = "") {
		this.data = e, this.name = r, o.prototype.hasOwnProperty("tree") || Object.defineProperty(o.prototype, "tree", { get() {
			return R(this);
		} }), this.parser = t, this.extension = [pn.of(this), o.languageData.of((e, t, n) => {
			let r = nn(e, t, n), i = r.type.prop($t);
			if (!i) return [];
			let a = e.facet(i), o = r.type.prop(tn);
			if (o) {
				let i = r.resolve(t - r.from, n);
				for (let t of o) if (t.test(i, e)) {
					let n = e.facet(t.facet);
					return t.type == "replace" ? n : n.concat(a);
				}
			}
			return a;
		})].concat(n);
	}
	isActiveAt(e, t, n = -1) {
		return nn(e, t, n).type.prop($t) == this.data;
	}
	findRegions(e) {
		let t = e.facet(pn);
		if (t?.data == this.data) return [{
			from: 0,
			to: e.doc.length
		}];
		if (!t || !t.allowsNesting) return [];
		let n = [], r = (e, t) => {
			if (e.prop($t) == this.data) {
				n.push({
					from: t,
					to: t + e.length
				});
				return;
			}
			let i = e.prop(A.mounted);
			if (i) {
				if (i.tree.prop($t) == this.data) {
					if (i.overlay) for (let e of i.overlay) n.push({
						from: e.from + t,
						to: e.to + t
					});
					else n.push({
						from: t,
						to: t + e.length
					});
					return;
				}
				if (i.overlay) {
					let e = n.length;
					if (r(i.tree, i.overlay[0].from + t), n.length > e) return;
				}
			}
			for (let n = 0; n < e.children.length; n++) {
				let i = e.children[n];
				i instanceof N && r(i, e.positions[n] + t);
			}
		};
		return r(R(e), 0), n;
	}
	get allowsNesting() {
		return !0;
	}
};
L.setState = /*@__PURE__*/ c.define();
function nn(e, t, n) {
	let r = e.facet(pn), i = R(e).topNode;
	if (!r || r.allowsNesting) for (let e = i; e; e = e.enter(t, n, M.ExcludeBuffers | M.EnterBracketed)) e.type.isTop && (i = e);
	return i;
}
var rn = class e extends L {
	constructor(e, t, n) {
		super(e, t, [], n), this.parser = t;
	}
	static define(t) {
		let n = en(t.languageData);
		return new e(n, t.parser.configure({ props: [$t.add((e) => e.isTop ? n : void 0)] }), t.name);
	}
	configure(t, n) {
		return new e(this.data, this.parser.configure(t), n || this.name);
	}
	get allowsNesting() {
		return this.parser.hasWrappers();
	}
};
function R(e) {
	let t = e.field(L.state, !1);
	return t ? t.tree : N.empty;
}
var an = class {
	constructor(e) {
		this.doc = e, this.cursorPos = 0, this.string = "", this.cursor = e.iter();
	}
	get length() {
		return this.doc.length;
	}
	syncTo(e) {
		return this.string = this.cursor.next(e - this.cursorPos).value, this.cursorPos = e + this.string.length, this.cursorPos - this.string.length;
	}
	chunk(e) {
		return this.syncTo(e), this.string;
	}
	get lineChunks() {
		return !0;
	}
	read(e, t) {
		let n = this.cursorPos - this.string.length;
		return e < n || t >= this.cursorPos ? this.doc.sliceString(e, t) : this.string.slice(e - n, t - n);
	}
}, on = null, sn = class e {
	constructor(e, t, n = [], r, i, a, o, s) {
		this.parser = e, this.state = t, this.fragments = n, this.tree = r, this.treeLen = i, this.viewport = a, this.skipped = o, this.scheduleOn = s, this.parse = null, this.tempSkipped = [];
	}
	static create(t, n, r) {
		return new e(t, n, [], N.empty, 0, r, [], null);
	}
	startParse() {
		return this.parser.startParse(new an(this.state.doc), this.fragments);
	}
	work(e, t) {
		return t != null && t >= this.state.doc.length && (t = void 0), this.tree != N.empty && this.isDone(t ?? this.state.doc.length) ? (this.takeTree(), !0) : this.withContext(() => {
			if (typeof e == "number") {
				let t = Date.now() + e;
				e = () => Date.now() > t;
			}
			for (this.parse ||= this.startParse(), t != null && (this.parse.stoppedAt == null || this.parse.stoppedAt > t) && t < this.state.doc.length && this.parse.stopAt(t);;) {
				let n = this.parse.advance();
				if (n) {
					if (this.fragments = this.withoutTempSkipped(Qe.addTree(n, this.fragments, this.parse.stoppedAt != null)), this.treeLen = this.parse.stoppedAt ?? this.state.doc.length, this.tree = n, this.parse = null, this.treeLen < (t ?? this.state.doc.length)) this.parse = this.startParse();
					else return !0;
				}
				if (e()) return !1;
			}
		});
	}
	takeTree() {
		let e, t;
		this.parse && (e = this.parse.parsedPos) >= this.treeLen && ((this.parse.stoppedAt == null || this.parse.stoppedAt > e) && this.parse.stopAt(e), this.withContext(() => {
			for (; !(t = this.parse.advance()););
		}), this.treeLen = e, this.tree = t, this.fragments = this.withoutTempSkipped(Qe.addTree(this.tree, this.fragments, !0)), this.parse = null);
	}
	withContext(e) {
		let t = on;
		on = this;
		try {
			return e();
		} finally {
			on = t;
		}
	}
	withoutTempSkipped(e) {
		for (let t; t = this.tempSkipped.pop();) e = cn(e, t.from, t.to);
		return e;
	}
	changes(t, n) {
		let { fragments: r, tree: i, treeLen: a, viewport: o, skipped: s } = this;
		if (this.takeTree(), !t.empty) {
			let e = [];
			if (t.iterChangedRanges((t, n, r, i) => e.push({
				fromA: t,
				toA: n,
				fromB: r,
				toB: i
			})), r = Qe.applyChanges(r, e), i = N.empty, a = 0, o = {
				from: t.mapPos(o.from, -1),
				to: t.mapPos(o.to, 1)
			}, this.skipped.length) {
				s = [];
				for (let e of this.skipped) {
					let n = t.mapPos(e.from, 1), r = t.mapPos(e.to, -1);
					n < r && s.push({
						from: n,
						to: r
					});
				}
			}
		}
		return new e(this.parser, n, r, i, a, o, s, this.scheduleOn);
	}
	updateViewport(e) {
		if (this.viewport.from == e.from && this.viewport.to == e.to) return !1;
		this.viewport = e;
		let t = this.skipped.length;
		for (let t = 0; t < this.skipped.length; t++) {
			let { from: n, to: r } = this.skipped[t];
			n < e.to && r > e.from && (this.fragments = cn(this.fragments, n, r), this.skipped.splice(t--, 1));
		}
		return this.skipped.length >= t ? !1 : (this.reset(), !0);
	}
	reset() {
		this.parse &&= (this.takeTree(), null);
	}
	skipUntilInView(e, t) {
		this.skipped.push({
			from: e,
			to: t
		});
	}
	static getSkippingParser(e) {
		return new class extends $e {
			createParse(t, n, r) {
				let i = r[0].from, a = r[r.length - 1].to;
				return {
					parsedPos: i,
					advance() {
						let t = on;
						if (t) {
							for (let e of r) t.tempSkipped.push(e);
							e && (t.scheduleOn = t.scheduleOn ? Promise.all([t.scheduleOn, e]) : e);
						}
						return this.parsedPos = a, new N(j.none, [], [], a - i);
					},
					stoppedAt: null,
					stopAt() {}
				};
			}
		}();
	}
	isDone(e) {
		e = Math.min(e, this.state.doc.length);
		let t = this.fragments;
		return this.treeLen >= e && t.length && t[0].from == 0 && t[0].to >= e;
	}
	static get() {
		return on;
	}
};
function cn(e, t, n) {
	return Qe.applyChanges(e, [{
		fromA: t,
		toA: n,
		fromB: t,
		toB: n
	}]);
}
var ln = class e {
	constructor(e) {
		this.context = e, this.tree = e.tree;
	}
	apply(t) {
		if (!t.docChanged && this.tree == this.context.tree) return this;
		let n = this.context.changes(t.changes, t.state), r = this.context.treeLen == t.startState.doc.length ? void 0 : Math.max(t.changes.mapPos(this.context.treeLen), n.viewport.to);
		return n.work(20, r) || n.takeTree(), new e(n);
	}
	static init(t) {
		let n = Math.min(3e3, t.doc.length), r = sn.create(t.facet(pn).parser, t, {
			from: 0,
			to: n
		});
		return r.work(20, n) || r.takeTree(), new e(r);
	}
};
L.state = /*@__PURE__*/ b.define({
	create: ln.init,
	update(e, t) {
		for (let e of t.effects) if (e.is(L.setState)) return e.value;
		return t.startState.facet(pn) == t.state.facet(pn) ? e.apply(t) : ln.init(t.state);
	}
});
var un = (e) => {
	let t = setTimeout(() => e(), 500);
	return () => clearTimeout(t);
};
typeof requestIdleCallback < "u" && (un = (e) => {
	let t = -1, n = setTimeout(() => {
		t = requestIdleCallback(e, { timeout: 400 });
	}, 100);
	return () => t < 0 ? clearTimeout(n) : cancelIdleCallback(t);
});
var dn = typeof navigator < "u" && navigator.scheduling?.isInputPending ? () => navigator.scheduling.isInputPending() : null, fn = /*@__PURE__*/ he.fromClass(class {
	constructor(e) {
		this.view = e, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork();
	}
	update(e) {
		let t = this.view.state.field(L.state).context;
		(t.updateViewport(e.view.viewport) || this.view.viewport.to > t.treeLen) && this.scheduleWork(), (e.docChanged || e.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(t);
	}
	scheduleWork() {
		if (this.working) return;
		let { state: e } = this.view, t = e.field(L.state);
		t.tree == t.context.tree && t.context.isDone(e.doc.length) || (this.working = un(this.work));
	}
	work(e) {
		this.working = null;
		let t = Date.now();
		if (this.chunkEnd < t && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = t + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
		let { state: n, viewport: { to: r } } = this.view, i = n.field(L.state);
		if (i.tree == i.context.tree && i.context.isDone(r + 1e5)) return;
		let a = Date.now() + Math.min(this.chunkBudget, 100, e && !dn ? Math.max(25, e.timeRemaining() - 5) : 1e9), o = i.context.treeLen < r && n.doc.length > r + 1e3, s = i.context.work(() => dn && dn() || Date.now() > a, r + (o ? 0 : 1e5));
		this.chunkBudget -= Date.now() - t, (s || this.chunkBudget <= 0) && (i.context.takeTree(), this.view.dispatch({ effects: L.setState.of(new ln(i.context)) })), this.chunkBudget > 0 && (!s || o) && this.scheduleWork(), this.checkAsyncSchedule(i.context);
	}
	checkAsyncSchedule(e) {
		e.scheduleOn &&= (this.workScheduled++, e.scheduleOn.then(() => this.scheduleWork()).catch((e) => r(this.view.state, e)).then(() => this.workScheduled--), null);
	}
	destroy() {
		this.working && this.working();
	}
	isWorking() {
		return !!(this.working || this.workScheduled > 0);
	}
}, { eventHandlers: { focus() {
	this.scheduleWork();
} } }), pn = /*@__PURE__*/ l.define({
	combine(e) {
		return e.length ? e[0] : null;
	},
	enables: (e) => [
		L.state,
		fn,
		T.contentAttributes.compute([e], (t) => {
			let n = t.facet(e);
			return n && n.name ? { "data-language": n.name } : {};
		})
	]
}), mn = class {
	constructor(e, t = []) {
		this.language = e, this.support = t, this.extension = [e, t];
	}
}, z = class e {
	constructor(e, t, n, r, i, a = void 0) {
		this.name = e, this.alias = t, this.extensions = n, this.filename = r, this.loadFunc = i, this.support = a, this.loading = null;
	}
	load() {
		return this.loading ||= this.loadFunc().then((e) => this.support = e, (e) => {
			throw this.loading = null, e;
		});
	}
	static of(t) {
		let { load: n, support: r } = t;
		if (!n) {
			if (!r) throw RangeError("Must pass either 'load' or 'support' to LanguageDescription.of");
			n = () => Promise.resolve(r);
		}
		return new e(t.name, (t.alias || []).concat(t.name).map((e) => e.toLowerCase()), t.extensions || [], t.filename, n, r);
	}
	static matchFilename(e, t) {
		for (let n of e) if (n.filename && n.filename.test(t)) return n;
		let n = /\.([^.]+)$/.exec(t);
		if (n) {
			for (let t of e) if (t.extensions.indexOf(n[1]) > -1) return t;
		}
		return null;
	}
	static matchLanguageName(e, t, n = !0) {
		t = t.toLowerCase();
		for (let n of e) if (n.alias.some((e) => e == t)) return n;
		if (n) for (let n of e) for (let e of n.alias) {
			let r = t.indexOf(e);
			if (r > -1 && (e.length > 2 || !/\w/.test(t[r - 1]) && !/\w/.test(t[r + e.length]))) return n;
		}
		return null;
	}
}, hn = /*@__PURE__*/ l.define(), gn = /*@__PURE__*/ l.define({ combine: (e) => {
	if (!e.length) return "  ";
	let t = e[0];
	if (!t || /\S/.test(t) || Array.from(t).some((e) => e != t[0])) throw Error("Invalid indent unit: " + JSON.stringify(e[0]));
	return t;
} });
function _n(e) {
	let t = e.facet(gn);
	return t.charCodeAt(0) == 9 ? e.tabSize * t.length : t.length;
}
function vn(e, t) {
	let n = "", r = e.tabSize, i = e.facet(gn)[0];
	if (i == "	") {
		for (; t >= r;) n += "	", t -= r;
		i = " ";
	}
	for (let e = 0; e < t; e++) n += i;
	return n;
}
function yn(e, t) {
	e instanceof o && (e = new bn(e));
	for (let n of e.state.facet(hn)) {
		let r = n(e, t);
		if (r !== void 0) return r;
	}
	let n = R(e.state);
	return n.length >= t ? Sn(e, n, t) : null;
}
var bn = class {
	constructor(e, t = {}) {
		this.state = e, this.options = t, this.unit = _n(e);
	}
	lineAt(e, t = 1) {
		let n = this.state.doc.lineAt(e), { simulateBreak: r, simulateDoubleBreak: i } = this.options;
		return r != null && r >= n.from && r <= n.to ? i && r == e ? {
			text: "",
			from: e
		} : (t < 0 ? r < e : r <= e) ? {
			text: n.text.slice(r - n.from),
			from: r
		} : {
			text: n.text.slice(0, r - n.from),
			from: n.from
		} : n;
	}
	textAfterPos(e, t = 1) {
		if (this.options.simulateDoubleBreak && e == this.options.simulateBreak) return "";
		let { text: n, from: r } = this.lineAt(e, t);
		return n.slice(e - r, Math.min(n.length, e + 100 - r));
	}
	column(e, t = 1) {
		let { text: n, from: r } = this.lineAt(e, t), i = this.countColumn(n, e - r), a = this.options.overrideIndentation ? this.options.overrideIndentation(r) : -1;
		return a > -1 && (i += a - this.countColumn(n, n.search(/\S|$/))), i;
	}
	countColumn(e, t = e.length) {
		return w(e, this.state.tabSize, t);
	}
	lineIndent(e, t = 1) {
		let { text: n, from: r } = this.lineAt(e, t), i = this.options.overrideIndentation;
		if (i) {
			let e = i(r);
			if (e > -1) return e;
		}
		return this.countColumn(n, n.search(/\S|$/));
	}
	get simulatedBreak() {
		return this.options.simulateBreak || null;
	}
}, xn = /*@__PURE__*/ new A();
function Sn(e, t, n) {
	let r = t.resolveStack(n), i = t.resolveInner(n, -1).resolve(n, 0).enterUnfinishedNodesBefore(n);
	if (i != r.node) {
		let e = [];
		for (let t = i; t && !(t.from < r.node.from || t.to > r.node.to || t.from == r.node.from && t.type == r.node.type); t = t.parent) e.push(t);
		for (let t = e.length - 1; t >= 0; t--) r = {
			node: e[t],
			next: r
		};
	}
	return Cn(r, e, n);
}
function Cn(e, t, n) {
	for (let r = e; r; r = r.next) {
		let e = Tn(r.node);
		if (e) return e(Dn.create(t, n, r));
	}
	return 0;
}
function wn(e) {
	return e.pos == e.options.simulateBreak && e.options.simulateDoubleBreak;
}
function Tn(e) {
	let t = e.type.prop(xn);
	if (t) return t;
	let n = e.firstChild, r;
	if (n && (r = n.type.prop(A.closedBy))) {
		let t = e.lastChild, n = t && r.indexOf(t.name) > -1;
		return (e) => jn(e, !0, 1, void 0, n && !wn(e) ? t.from : void 0);
	}
	return e.parent == null ? En : null;
}
function En() {
	return 0;
}
var Dn = class e extends bn {
	constructor(e, t, n) {
		super(e.state, e.options), this.base = e, this.pos = t, this.context = n;
	}
	get node() {
		return this.context.node;
	}
	static create(t, n, r) {
		return new e(t, n, r);
	}
	get textAfter() {
		return this.textAfterPos(this.pos);
	}
	get baseIndent() {
		return this.baseIndentFor(this.node);
	}
	baseIndentFor(e) {
		let t = this.state.doc.lineAt(e.from);
		for (;;) {
			let n = e.resolve(t.from);
			for (; n.parent && n.parent.from == n.from;) n = n.parent;
			if (On(n, e)) break;
			t = this.state.doc.lineAt(n.from);
		}
		return this.lineIndent(t.from);
	}
	continue() {
		return Cn(this.context.next, this.base, this.pos);
	}
};
function On(e, t) {
	for (let n = t; n; n = n.parent) if (e == n) return !0;
	return !1;
}
function kn(e) {
	let t = e.node, n = t.childAfter(t.from), r = t.lastChild;
	if (!n) return null;
	let i = e.options.simulateBreak, a = e.state.doc.lineAt(n.from), o = i == null || i <= a.from ? a.to : Math.min(a.to, i);
	for (let e = n.to;;) {
		let i = t.childAfter(e);
		if (!i || i == r) return null;
		if (!i.type.isSkipped) {
			if (i.from >= o) return null;
			let e = /^ */.exec(a.text.slice(n.to - a.from))[0].length;
			return {
				from: n.from,
				to: n.to + e
			};
		}
		e = i.to;
	}
}
function An({ closing: e, align: t = !0, units: n = 1 }) {
	return (r) => jn(r, t, n, e);
}
function jn(e, t, n, r, i) {
	let a = e.textAfter, o = a.match(/^\s*/)[0].length, s = r && a.slice(o, o + r.length) == r || i == e.pos + o, c = t ? kn(e) : null;
	return c ? s ? e.column(c.from) : e.column(c.to) : e.baseIndent + (s ? 0 : e.unit * n);
}
var Mn = (e) => e.baseIndent;
function Nn({ except: e, units: t = 1 } = {}) {
	return (n) => {
		let r = e && e.test(n.textAfter);
		return n.baseIndent + (r ? 0 : t * n.unit);
	};
}
var Pn = 200;
function Fn() {
	return o.transactionFilter.of((e) => {
		if (!e.docChanged || !e.isUserEvent("input.type") && !e.isUserEvent("input.complete")) return e;
		let t = e.startState.languageDataAt("indentOnInput", e.startState.selection.main.head);
		if (!t.length) return e;
		let n = e.newDoc, { head: r } = e.newSelection.main, i = n.lineAt(r);
		if (r > i.from + Pn) return e;
		let a = n.sliceString(i.from, r);
		if (!t.some((e) => e.test(a))) return e;
		let { state: o } = e, s = -1, c = [];
		for (let { head: e } of o.selection.ranges) {
			let t = o.doc.lineAt(e);
			if (t.from == s) continue;
			s = t.from;
			let n = yn(o, t.from);
			if (n == null) continue;
			let r = /^\s*/.exec(t.text)[0], i = vn(o, n);
			r != i && c.push({
				from: t.from,
				to: t.from + r.length,
				insert: i
			});
		}
		return c.length ? [e, {
			changes: c,
			sequential: !0
		}] : e;
	});
}
var In = /*@__PURE__*/ l.define(), Ln = /*@__PURE__*/ new A();
function Rn(e) {
	let t = e.firstChild, n = e.lastChild;
	return t && t.to < n.from ? {
		from: t.to,
		to: n.type.isError ? e.to : n.from
	} : null;
}
function zn(e, t, n) {
	let r = R(e);
	if (r.length < n) return null;
	let i = r.resolveStack(n, 1), a = null;
	for (let o = i; o; o = o.next) {
		let i = o.node;
		if (i.to <= n || i.from > n) continue;
		if (a && i.from < t) break;
		let s = i.type.prop(Ln);
		if (s && (i.to < r.length - 50 || r.length == e.doc.length || !Bn(i))) {
			let r = s(i, e);
			r && r.from <= n && r.from >= t && r.to > n && (a = r);
		}
	}
	return a;
}
function Bn(e) {
	let t = e.lastChild;
	return t && t.to == e.to && t.type.isError;
}
function Vn(e, t, n) {
	for (let r of e.facet(In)) {
		let i = r(e, t, n);
		if (i) return i;
	}
	return zn(e, t, n);
}
function Hn(e, t) {
	let n = t.mapPos(e.from, 1), r = t.mapPos(e.to, -1);
	return n >= r ? void 0 : {
		from: n,
		to: r
	};
}
var Un = /*@__PURE__*/ c.define({ map: Hn }), Wn = /*@__PURE__*/ c.define({ map: Hn });
function Gn(e) {
	let t = [];
	for (let { head: n } of e.state.selection.ranges) t.some((e) => e.from <= n && e.to >= n) || t.push(e.lineBlockAt(n));
	return t;
}
var Kn = /*@__PURE__*/ b.define({
	create() {
		return O.none;
	},
	update(e, t) {
		t.isUserEvent("delete") && t.changes.iterChangedRanges((t, n) => e = qn(e, t, n)), e = e.map(t.changes);
		let n = [];
		for (let r of t.effects) r.is(Un) && !Yn(e, r.value.from, r.value.to) ? n.push(r.value) : r.is(Wn) && (e = e.update({
			filter: (e, t) => r.value.from != e || r.value.to != t,
			filterFrom: r.value.from,
			filterTo: r.value.to
		}));
		if (n.length) {
			let { preparePlaceholder: r } = t.state.facet(nr), i = n.map((e) => (r ? O.replace({ widget: new or(r(t.state, e)) }) : ar).range(e.from, e.to));
			e = e.update({ add: i });
		}
		return t.selection && (e = qn(e, t.selection.main.head)), e;
	},
	provide: (e) => T.decorations.from(e),
	toJSON(e, t) {
		let n = [];
		return e.between(0, t.doc.length, (e, t) => {
			n.push(e, t);
		}), n;
	},
	fromJSON(e) {
		if (!Array.isArray(e) || e.length % 2) throw RangeError("Invalid JSON for fold state");
		let t = [];
		for (let n = 0; n < e.length;) {
			let r = e[n++], i = e[n++];
			if (typeof r != "number" || typeof i != "number") throw RangeError("Invalid JSON for fold state");
			t.push(ar.range(r, i));
		}
		return O.set(t, !0);
	}
});
function qn(e, t, n = t) {
	let r = !1;
	return e.between(t, n, (e, i) => {
		e < n && i > t && (r = !0);
	}), r ? e.update({
		filterFrom: t,
		filterTo: n,
		filter: (e, r) => e >= n || r <= t
	}) : e;
}
function Jn(e, t, n) {
	var r;
	let i = null;
	return (r = e.field(Kn, !1)) == null || r.between(t, n, (e, t) => {
		(!i || i.from > e) && (i = {
			from: e,
			to: t
		});
	}), i;
}
function Yn(e, t, n) {
	let r = !1;
	return e.between(t, t, (e, i) => {
		e == t && i == n && (r = !0);
	}), r;
}
function Xn(e, t) {
	return e.field(Kn, !1) ? t : t.concat(c.appendConfig.of(rr()));
}
var Zn = (e) => {
	for (let t of Gn(e)) {
		let n = Vn(e.state, t.from, t.to);
		if (n) return e.dispatch({ effects: Xn(e.state, [Un.of(n), $n(e, n)]) }), !0;
	}
	return !1;
}, Qn = (e) => {
	if (!e.state.field(Kn, !1)) return !1;
	let t = [];
	for (let n of Gn(e)) {
		let r = Jn(e.state, n.from, n.to);
		r && t.push(Wn.of(r), $n(e, r, !1));
	}
	return t.length && e.dispatch({ effects: t }), t.length > 0;
};
function $n(e, t, n = !0) {
	let r = e.state.doc.lineAt(t.from).number, i = e.state.doc.lineAt(t.to).number;
	return T.announce.of(`${e.state.phrase(n ? "Folded lines" : "Unfolded lines")} ${r} ${e.state.phrase("to")} ${i}.`);
}
var er = [
	{
		key: "Ctrl-Shift-[",
		mac: "Cmd-Alt-[",
		run: Zn
	},
	{
		key: "Ctrl-Shift-]",
		mac: "Cmd-Alt-]",
		run: Qn
	},
	{
		key: "Ctrl-Alt-[",
		run: (e) => {
			let { state: t } = e, n = [];
			for (let r = 0; r < t.doc.length;) {
				let i = e.lineBlockAt(r), a = Vn(t, i.from, i.to);
				a && n.push(Un.of(a)), r = (a ? e.lineBlockAt(a.to) : i).to + 1;
			}
			return n.length && e.dispatch({ effects: Xn(e.state, n) }), !!n.length;
		}
	},
	{
		key: "Ctrl-Alt-]",
		run: (e) => {
			let t = e.state.field(Kn, !1);
			if (!t || !t.size) return !1;
			let n = [];
			return t.between(0, e.state.doc.length, (e, t) => {
				n.push(Wn.of({
					from: e,
					to: t
				}));
			}), e.dispatch({ effects: n }), !0;
		}
	}
], tr = {
	placeholderDOM: null,
	preparePlaceholder: null,
	placeholderText: "…"
}, nr = /*@__PURE__*/ l.define({ combine(e) {
	return u(e, tr);
} });
function rr(e) {
	let t = [Kn, ur];
	return e && t.push(nr.of(e)), t;
}
function ir(e, t) {
	let { state: n } = e, r = n.facet(nr), i = (t) => {
		let n = e.lineBlockAt(e.posAtDOM(t.target)), r = Jn(e.state, n.from, n.to);
		r && e.dispatch({ effects: Wn.of(r) }), t.preventDefault();
	};
	if (r.placeholderDOM) return r.placeholderDOM(e, i, t);
	let a = document.createElement("span");
	return a.textContent = r.placeholderText, a.setAttribute("aria-label", n.phrase("folded code")), a.title = n.phrase("unfold"), a.className = "cm-foldPlaceholder", a.onclick = i, a;
}
var ar = /*@__PURE__*/ O.replace({ widget: /*@__PURE__*/ new class extends E {
	toDOM(e) {
		return ir(e, null);
	}
}() }), or = class extends E {
	constructor(e) {
		super(), this.value = e;
	}
	eq(e) {
		return this.value == e.value;
	}
	toDOM(e) {
		return ir(e, this.value);
	}
}, sr = {
	openText: "⌄",
	closedText: "›",
	markerDOM: null,
	domEventHandlers: {},
	foldingChanged: () => !1
}, cr = class extends fe {
	constructor(e, t) {
		super(), this.config = e, this.open = t;
	}
	eq(e) {
		return this.config == e.config && this.open == e.open;
	}
	toDOM(e) {
		if (this.config.markerDOM) return this.config.markerDOM(this.open);
		let t = document.createElement("span");
		return t.textContent = this.open ? this.config.openText : this.config.closedText, t.title = e.state.phrase(this.open ? "Fold line" : "Unfold line"), t;
	}
};
function lr(e = {}) {
	let t = {
		...sr,
		...e
	}, r = new cr(t, !0), i = new cr(t, !1), a = he.fromClass(class {
		constructor(e) {
			this.from = e.viewport.from, this.markers = this.buildMarkers(e);
		}
		update(e) {
			(e.docChanged || e.viewportChanged || e.startState.facet(pn) != e.state.facet(pn) || e.startState.field(Kn, !1) != e.state.field(Kn, !1) || R(e.startState) != R(e.state) || t.foldingChanged(e)) && (this.markers = this.buildMarkers(e.view));
		}
		buildMarkers(e) {
			let t = new n();
			for (let n of e.viewportLineBlocks) {
				let a = Jn(e.state, n.from, n.to) ? i : Vn(e.state, n.from, n.to) ? r : null;
				a && t.add(n.from, n.from, a);
			}
			return t.finish();
		}
	}), { domEventHandlers: o } = t;
	return [
		a,
		ae({
			class: "cm-foldGutter",
			markers(e) {
				return e.plugin(a)?.markers || Se.empty;
			},
			initialSpacer() {
				return new cr(t, !1);
			},
			domEventHandlers: {
				...o,
				click: (e, t, n) => {
					if (o.click && o.click(e, t, n)) return !0;
					let r = Jn(e.state, t.from, t.to);
					if (r) return e.dispatch({ effects: Wn.of(r) }), !0;
					let i = Vn(e.state, t.from, t.to);
					return i ? (e.dispatch({ effects: Un.of(i) }), !0) : !1;
				}
			}
		}),
		rr()
	];
}
var ur = /*@__PURE__*/ T.baseTheme({
	".cm-foldPlaceholder": {
		backgroundColor: "#eee",
		border: "1px solid #ddd",
		color: "#888",
		borderRadius: ".2em",
		margin: "0 1px",
		padding: "0 1px",
		cursor: "pointer"
	},
	".cm-foldGutter span": {
		padding: "0 1px",
		cursor: "pointer"
	}
}), dr = class e {
	constructor(e, t) {
		this.specs = e;
		let n;
		function r(e) {
			let t = Jt.newName();
			return (n ||= Object.create(null))["." + t] = e, t;
		}
		let i = typeof t.all == "string" ? t.all : t.all ? r(t.all) : void 0, a = t.scope;
		this.scope = a instanceof L ? (e) => e.prop($t) == a.data : a ? (e) => e == a : void 0, this.style = Tt(e.map((e) => ({
			tag: e.tag,
			class: e.class || r(Object.assign({}, e, { tag: null }))
		})), { all: i }).style, this.module = n ? new Jt(n) : null, this.themeType = t.themeType;
	}
	static define(t, n) {
		return new e(t, n || {});
	}
}, fr = /*@__PURE__*/ l.define(), pr = /*@__PURE__*/ l.define({ combine(e) {
	return e.length ? [e[0]] : null;
} });
function mr(e) {
	let t = e.facet(fr);
	return t.length ? t : e.facet(pr);
}
function hr(e, t) {
	let n = [_r], r;
	return e instanceof dr && (e.module && n.push(T.styleModule.of(e.module)), r = e.themeType), t?.fallback ? n.push(pr.of(e)) : r ? n.push(fr.computeN([T.darkTheme], (t) => t.facet(T.darkTheme) == (r == "dark") ? [e] : [])) : n.push(fr.of(e)), n;
}
var gr = class {
	constructor(e) {
		this.markCache = Object.create(null), this.tree = R(e.state), this.decorations = this.buildDeco(e, mr(e.state)), this.decoratedTo = e.viewport.to;
	}
	update(e) {
		let t = R(e.state), n = mr(e.state), r = n != mr(e.startState), { viewport: i } = e.view, a = e.changes.mapPos(this.decoratedTo, 1);
		t.length < i.to && !r && t.type == this.tree.type && a >= i.to ? (this.decorations = this.decorations.map(e.changes), this.decoratedTo = a) : (t != this.tree || e.viewportChanged || r) && (this.tree = t, this.decorations = this.buildDeco(e.view, n), this.decoratedTo = i.to);
	}
	buildDeco(e, t) {
		if (!t || !this.tree.length) return O.none;
		let r = new n();
		for (let { from: n, to: i } of e.visibleRanges) Dt(this.tree, t, (e, t, n) => {
			r.add(e, t, this.markCache[n] || (this.markCache[n] = O.mark({ class: n })));
		}, n, i);
		return r.finish();
	}
}, _r = /*@__PURE__*/ _.high(/*@__PURE__*/ he.fromClass(gr, { decorations: (e) => e.decorations })), vr = /*@__PURE__*/ dr.define([
	{
		tag: I.meta,
		color: "#404740"
	},
	{
		tag: I.link,
		textDecoration: "underline"
	},
	{
		tag: I.heading,
		textDecoration: "underline",
		fontWeight: "bold"
	},
	{
		tag: I.emphasis,
		fontStyle: "italic"
	},
	{
		tag: I.strong,
		fontWeight: "bold"
	},
	{
		tag: I.strikethrough,
		textDecoration: "line-through"
	},
	{
		tag: I.keyword,
		color: "#708"
	},
	{
		tag: [
			I.atom,
			I.bool,
			I.url,
			I.contentSeparator,
			I.labelName
		],
		color: "#219"
	},
	{
		tag: [I.literal, I.inserted],
		color: "#164"
	},
	{
		tag: [I.string, I.deleted],
		color: "#a11"
	},
	{
		tag: [
			I.regexp,
			I.escape,
			/*@__PURE__*/ I.special(I.string)
		],
		color: "#e40"
	},
	{
		tag: /*@__PURE__*/ I.definition(I.variableName),
		color: "#00f"
	},
	{
		tag: /*@__PURE__*/ I.local(I.variableName),
		color: "#30a"
	},
	{
		tag: [I.typeName, I.namespace],
		color: "#085"
	},
	{
		tag: I.className,
		color: "#167"
	},
	{
		tag: [/*@__PURE__*/ I.special(I.variableName), I.macroName],
		color: "#256"
	},
	{
		tag: /*@__PURE__*/ I.definition(I.propertyName),
		color: "#00c"
	},
	{
		tag: I.comment,
		color: "#940"
	},
	{
		tag: I.invalid,
		color: "#f00"
	}
]), yr = /*@__PURE__*/ T.baseTheme({
	"&.cm-focused .cm-matchingBracket": { backgroundColor: "#328c8252" },
	"&.cm-focused .cm-nonmatchingBracket": { backgroundColor: "#bb555544" }
}), br = 1e4, xr = "()[]{}", Sr = /*@__PURE__*/ l.define({ combine(e) {
	return u(e, {
		afterCursor: !0,
		brackets: xr,
		maxScanDistance: br,
		renderMatch: Tr
	});
} }), Cr = /*@__PURE__*/ O.mark({ class: "cm-matchingBracket" }), wr = /*@__PURE__*/ O.mark({ class: "cm-nonmatchingBracket" });
function Tr(e) {
	let t = [], n = e.matched ? Cr : wr;
	return t.push(n.range(e.start.from, e.start.to)), e.end && t.push(n.range(e.end.from, e.end.to)), t;
}
function Er(e) {
	let t = [], n = e.facet(Sr);
	for (let r of e.selection.ranges) {
		if (!r.empty) continue;
		let i = Mr(e, r.head, -1, n) || r.head > 0 && Mr(e, r.head - 1, 1, n) || n.afterCursor && (Mr(e, r.head, 1, n) || r.head < e.doc.length && Mr(e, r.head + 1, -1, n));
		i && (t = t.concat(n.renderMatch(i, e)));
	}
	return O.set(t, !0);
}
var Dr = [/* @__PURE__ */ he.fromClass(class {
	constructor(e) {
		this.paused = !1, this.decorations = Er(e.state);
	}
	update(e) {
		(e.docChanged || e.selectionSet || this.paused) && (e.view.composing ? (this.decorations = this.decorations.map(e.changes), this.paused = !0) : (this.decorations = Er(e.state), this.paused = !1));
	}
}, { decorations: (e) => e.decorations }), yr];
function Or(e = {}) {
	return [Sr.of(e), Dr];
}
var kr = /*@__PURE__*/ new A();
function Ar(e, t, n) {
	let r = e.prop(t < 0 ? A.openedBy : A.closedBy);
	if (r) return r;
	if (e.name.length == 1) {
		let r = n.indexOf(e.name);
		if (r > -1 && r % 2 == +(t < 0)) return [n[r + t]];
	}
	return null;
}
function jr(e) {
	let t = e.type.prop(kr);
	return t ? t(e.node) : e;
}
function Mr(e, t, n, r = {}) {
	let i = r.maxScanDistance || br, a = r.brackets || xr, o = R(e), s = o.resolveInner(t, n);
	for (let r = s; r; r = r.parent) {
		let i = Ar(r.type, n, a);
		if (i && r.from < r.to) {
			let o = jr(r);
			if (o && (n > 0 ? t >= o.from && t < o.to : t > o.from && t <= o.to)) return Nr(e, t, n, r, o, i, a);
		}
	}
	return Pr(e, t, n, o, s.type, i, a);
}
function Nr(e, t, n, r, i, a, o) {
	let s = r.parent, c = {
		from: i.from,
		to: i.to
	}, l = 0, u = s?.cursor();
	if (u && (n < 0 ? u.childBefore(r.from) : u.childAfter(r.to))) do
		if (n < 0 ? u.to <= r.from : u.from >= r.to) {
			if (l == 0 && a.indexOf(u.type.name) > -1 && u.from < u.to) {
				let e = jr(u);
				return {
					start: c,
					end: e ? {
						from: e.from,
						to: e.to
					} : void 0,
					matched: !0
				};
			}
			if (Ar(u.type, n, o)) l++;
			else if (Ar(u.type, -n, o)) {
				if (l == 0) {
					let e = jr(u);
					return {
						start: c,
						end: e && e.from < e.to ? {
							from: e.from,
							to: e.to
						} : void 0,
						matched: !1
					};
				}
				l--;
			}
		}
	while (n < 0 ? u.prevSibling() : u.nextSibling());
	return {
		start: c,
		matched: !1
	};
}
function Pr(e, t, n, r, i, a, o) {
	if (n < 0 ? !t : t == e.doc.length) return null;
	let s = n < 0 ? e.sliceDoc(t - 1, t) : e.sliceDoc(t, t + 1), c = o.indexOf(s);
	if (c < 0 || c % 2 == 0 != n > 0) return null;
	let l = {
		from: n < 0 ? t - 1 : t,
		to: n > 0 ? t + 1 : t
	}, u = e.doc.iterRange(t, n > 0 ? e.doc.length : 0), d = 0;
	for (let e = 0; !u.next().done && e <= a;) {
		let a = u.value;
		n < 0 && (e += a.length);
		let s = t + e * n;
		for (let e = n > 0 ? 0 : a.length - 1, t = n > 0 ? a.length : -1; e != t; e += n) {
			let t = o.indexOf(a[e]);
			if (!(t < 0 || r.resolveInner(s + e, 1).type != i)) {
				if (t % 2 == 0 == n > 0) d++;
				else if (d == 1) return {
					start: l,
					end: {
						from: s + e,
						to: s + e + 1
					},
					matched: t >> 1 == c >> 1
				};
				else d--;
			}
		}
		n > 0 && (e += a.length);
	}
	return u.done ? {
		start: l,
		matched: !1
	} : null;
}
function Fr(e) {
	return {
		name: e.name || "",
		token: e.token,
		blankLine: e.blankLine || (() => {}),
		startState: e.startState || (() => !0),
		copyState: e.copyState || Ir,
		indent: e.indent || (() => null),
		languageData: e.languageData || {},
		tokenTable: e.tokenTable || Wr,
		mergeTokens: e.mergeTokens !== !1
	};
}
function Ir(e) {
	if (typeof e != "object") return e;
	let t = {};
	for (let n in e) {
		let r = e[n];
		t[n] = r instanceof Array ? r.slice() : r;
	}
	return t;
}
var Lr = /*@__PURE__*/ new WeakMap(), Rr = class e extends L {
	constructor(e) {
		let t = en(e.languageData), n = Fr(e), r, i = new class extends $e {
			createParse(e, t, n) {
				return new Hr(r, e, t, n);
			}
		}();
		super(t, i, [], e.name), this.topNode = ei(t, this), r = this, this.streamParser = n, this.stateAfter = new A({ perNode: !0 }), this.tokenTable = e.tokenTable ? new Xr(n.tokenTable) : Zr;
	}
	static define(t) {
		return new e(t);
	}
	getIndent(e) {
		let t, { overrideIndentation: n } = e.options;
		n && (t = Lr.get(e.state), t != null && t < e.pos - 1e4 && (t = void 0));
		let r = zr(this, e.node.tree, e.node.from, e.node.from, t ?? e.pos), i, a;
		if (r ? (a = r.state, i = r.pos + 1) : (a = this.streamParser.startState(e.unit), i = e.node.from), e.pos - i > 1e4) return null;
		for (; i < e.pos;) {
			let t = e.state.doc.lineAt(i), r = Math.min(e.pos, t.to);
			if (t.length) {
				let i = n ? n(t.from) : -1, o = new Qt(t.text, e.state.tabSize, e.unit, i < 0 ? void 0 : i);
				for (; o.pos < r - t.from;) Ur(this.streamParser.token, o, a);
			} else this.streamParser.blankLine(a, e.unit);
			if (r == e.pos) break;
			i = t.to + 1;
		}
		let o = e.lineAt(e.pos);
		return n && t == null && Lr.set(e.state, o.from), this.streamParser.indent(a, /^\s*(.*)/.exec(o.text)[1], e);
	}
	get allowsNesting() {
		return !1;
	}
};
function zr(e, t, n, r, i) {
	let a = n >= r && n + t.length <= i && t.prop(e.stateAfter);
	if (a) return {
		state: e.streamParser.copyState(a),
		pos: n + t.length
	};
	for (let a = t.children.length - 1; a >= 0; a--) {
		let o = t.children[a], s = n + t.positions[a], c = o instanceof N && s < i && zr(e, o, s, r, i);
		if (c) return c;
	}
	return null;
}
function Br(e, t, n, r, i) {
	if (i && n <= 0 && r >= t.length) return t;
	!i && n == 0 && t.type == e.topNode && (i = !0);
	for (let a = t.children.length - 1; a >= 0; a--) {
		let o = t.positions[a], s = t.children[a], c;
		if (o < r && s instanceof N) {
			if (!(c = Br(e, s, n - o, r - o, i))) break;
			return i ? new N(t.type, t.children.slice(0, a).concat(c), t.positions.slice(0, a + 1), o + c.length) : c;
		}
	}
	return null;
}
function Vr(e, t, n, r, i) {
	for (let i of t) {
		let t = i.from + (i.openStart ? 25 : 0), a = i.to - (i.openEnd ? 25 : 0), o = t <= n && a > n && zr(e, i.tree, 0 - i.offset, n, a), s;
		if (o && o.pos <= r && (s = Br(e, i.tree, n + i.offset, o.pos + i.offset, !1))) return {
			state: o.state,
			tree: s
		};
	}
	return {
		state: e.streamParser.startState(i ? _n(i) : 4),
		tree: N.empty
	};
}
var Hr = class {
	constructor(e, t, n, r) {
		this.lang = e, this.input = t, this.fragments = n, this.ranges = r, this.stoppedAt = null, this.chunks = [], this.chunkPos = [], this.chunk = [], this.chunkReused = void 0, this.rangeIndex = 0, this.to = r[r.length - 1].to;
		let i = sn.get(), a = r[0].from, { state: o, tree: s } = Vr(e, n, a, this.to, i?.state);
		this.state = o, this.parsedPos = this.chunkStart = a + s.length;
		for (let e = 0; e < s.children.length; e++) this.chunks.push(s.children[e]), this.chunkPos.push(s.positions[e]);
		i && this.parsedPos < i.viewport.from - 1e5 && r.some((e) => e.from <= i.viewport.from && e.to >= i.viewport.from) && (this.state = this.lang.streamParser.startState(_n(i.state)), i.skipUntilInView(this.parsedPos, i.viewport.from), this.parsedPos = i.viewport.from), this.moveRangeIndex();
	}
	advance() {
		let e = sn.get(), t = this.stoppedAt == null ? this.to : Math.min(this.to, this.stoppedAt), n = Math.min(t, this.chunkStart + 512);
		for (e && (n = Math.min(n, e.viewport.to)); this.parsedPos < n;) this.parseLine(e);
		return this.chunkStart < this.parsedPos && this.finishChunk(), this.parsedPos >= t ? this.finish() : e && this.parsedPos >= e.viewport.to ? (e.skipUntilInView(this.parsedPos, t), this.finish()) : null;
	}
	stopAt(e) {
		this.stoppedAt = e;
	}
	lineAfter(e) {
		let t = this.input.chunk(e);
		if (this.input.lineChunks) t == "\n" && (t = "");
		else {
			let e = t.indexOf("\n");
			e > -1 && (t = t.slice(0, e));
		}
		return e + t.length <= this.to ? t : t.slice(0, this.to - e);
	}
	nextLine() {
		let e = this.parsedPos, t = this.lineAfter(e), n = e + t.length;
		for (let e = this.rangeIndex;;) {
			let r = this.ranges[e].to;
			if (r >= n || (t = t.slice(0, r - (n - t.length)), e++, e == this.ranges.length)) break;
			let i = this.ranges[e].from, a = this.lineAfter(i);
			t += a, n = i + a.length;
		}
		return {
			line: t,
			end: n
		};
	}
	skipGapsTo(e, t, n) {
		for (;;) {
			let r = this.ranges[this.rangeIndex].to, i = e + t;
			if (n > 0 ? r > i : r >= i) break;
			let a = this.ranges[++this.rangeIndex].from;
			t += a - r;
		}
		return t;
	}
	moveRangeIndex() {
		for (; this.ranges[this.rangeIndex].to < this.parsedPos;) this.rangeIndex++;
	}
	emitToken(e, t, n, r) {
		let i = 4;
		if (this.ranges.length > 1) {
			r = this.skipGapsTo(t, r, 1), t += r;
			let e = this.chunk.length;
			r = this.skipGapsTo(n, r, -1), n += r, i += this.chunk.length - e;
		}
		let a = this.chunk.length - 4;
		return this.lang.streamParser.mergeTokens && i == 4 && a >= 0 && this.chunk[a] == e && this.chunk[a + 2] == t ? this.chunk[a + 2] = n : this.chunk.push(e, t, n, i), r;
	}
	parseLine(e) {
		let { line: t, end: n } = this.nextLine(), r = 0, { streamParser: i } = this.lang, a = new Qt(t, e ? e.state.tabSize : 4, e ? _n(e.state) : 2);
		if (a.eol()) i.blankLine(this.state, a.indentUnit);
		else for (; !a.eol();) {
			let e = Ur(i.token, a, this.state);
			if (e && (r = this.emitToken(this.lang.tokenTable.resolve(e), this.parsedPos + a.start, this.parsedPos + a.pos, r)), a.start > 1e4) break;
		}
		this.parsedPos = n, this.moveRangeIndex(), this.parsedPos < this.to && this.parsedPos++;
	}
	finishChunk() {
		let e = N.build({
			buffer: this.chunk,
			start: this.chunkStart,
			length: this.parsedPos - this.chunkStart,
			nodeSet: Kr,
			topID: 0,
			maxBufferLength: 512,
			reused: this.chunkReused
		});
		e = new N(e.type, e.children, e.positions, e.length, [[this.lang.stateAfter, this.lang.streamParser.copyState(this.state)]]), this.chunks.push(e), this.chunkPos.push(this.chunkStart - this.ranges[0].from), this.chunk = [], this.chunkReused = void 0, this.chunkStart = this.parsedPos;
	}
	finish() {
		return new N(this.lang.topNode, this.chunks, this.chunkPos, this.parsedPos - this.ranges[0].from).balance();
	}
};
function Ur(e, t, n) {
	t.start = t.pos;
	for (let r = 0; r < 10; r++) {
		let r = e(t, n);
		if (t.pos > t.start) return r;
	}
	throw Error("Stream parser failed to advance stream.");
}
var Wr = /*@__PURE__*/ Object.create(null), Gr = [j.none], Kr = /*@__PURE__*/ new Ae(Gr), qr = [], Jr = /*@__PURE__*/ Object.create(null), Yr = /*@__PURE__*/ Object.create(null);
for (let [e, t] of [
	["variable", "variableName"],
	["variable-2", "variableName.special"],
	["string-2", "string.special"],
	["def", "variableName.definition"],
	["tag", "tagName"],
	["attribute", "attributeName"],
	["type", "typeName"],
	["builtin", "variableName.standard"],
	["qualifier", "modifier"],
	["error", "invalid"],
	["header", "heading"],
	["property", "propertyName"]
]) Yr[e] = /*@__PURE__*/ $r(Wr, t);
var Xr = class {
	constructor(e) {
		this.extra = e, this.table = Object.assign(Object.create(null), Yr);
	}
	resolve(e) {
		return e ? this.table[e] || (this.table[e] = $r(this.extra, e)) : 0;
	}
}, Zr = /*@__PURE__*/ new Xr(Wr);
function Qr(e, t) {
	qr.indexOf(e) > -1 || (qr.push(e), console.warn(t));
}
function $r(e, t) {
	let n = [];
	for (let r of t.split(" ")) {
		let t = [];
		for (let n of r.split(".")) {
			let r = e[n] || I[n];
			r ? typeof r == "function" ? t.length ? t = t.map(r) : Qr(n, `Modifier ${n} used at start of tag`) : t.length ? Qr(n, `Tag ${n} used as modifier`) : t = Array.isArray(r) ? r : [r] : Qr(n, `Unknown highlighting tag ${n}`);
		}
		for (let e of t) n.push(e);
	}
	if (!n.length) return 0;
	let r = t.replace(/ /g, "_"), i = r + " " + n.map((e) => e.id), a = Jr[i];
	if (a) return a.id;
	let o = Jr[i] = j.define({
		id: Gr.length,
		name: r,
		props: [St({ [r]: n })]
	});
	return Gr.push(o), o.id;
}
function ei(e, t) {
	let n = j.define({
		id: Gr.length,
		name: "Document",
		props: [$t.add(() => e), xn.add(() => (e) => t.getIndent(e))],
		top: !0
	});
	return Gr.push(n), n;
}
se.RTL, se.LTR;
// node_modules/.pnpm/@lezer+common@1.5.7/node_modules/@lezer/common/dist/index.js
var ti = 1024, ni = 0, B = class {
	constructor(e, t) {
		this.from = e, this.to = t;
	}
}, V = class {
	constructor(e = {}) {
		this.id = ni++, this.perNode = !!e.perNode, this.deserialize = e.deserialize || (() => {
			throw Error("This node type doesn't define a deserialize function");
		}), this.combine = e.combine || null;
	}
	add(e) {
		if (this.perNode) throw RangeError("Can't add per-node props to node types");
		return typeof e != "function" && (e = ai.match(e)), (t) => {
			let n = e(t);
			return n === void 0 ? null : [this, n];
		};
	}
};
V.closedBy = new V({ deserialize: (e) => e.split(" ") }), V.openedBy = new V({ deserialize: (e) => e.split(" ") }), V.group = new V({ deserialize: (e) => e.split(" ") }), V.isolate = new V({ deserialize: (e) => {
	if (e && e != "rtl" && e != "ltr" && e != "auto") throw RangeError("Invalid value for isolate: " + e);
	return e || "auto";
} }), V.contextHash = new V({ perNode: !0 }), V.lookAhead = new V({ perNode: !0 }), V.mounted = new V({ perNode: !0 });
var ri = class {
	constructor(e, t, n, r = !1) {
		this.tree = e, this.overlay = t, this.parser = n, this.bracketed = r;
	}
	static get(e) {
		return e && e.props && e.props[V.mounted.id];
	}
}, ii = Object.create(null), ai = class e {
	constructor(e, t, n, r = 0) {
		this.name = e, this.props = t, this.id = n, this.flags = r;
	}
	static define(t) {
		let n = t.props && t.props.length ? Object.create(null) : ii, r = +!!t.top | (t.skipped ? 2 : 0) | (t.error ? 4 : 0) | (t.name == null ? 8 : 0), i = new e(t.name || "", n, t.id, r);
		if (t.props) {
			for (let e of t.props) if (Array.isArray(e) || (e = e(i)), e) {
				if (e[0].perNode) throw RangeError("Can't store a per-node prop on a node type");
				n[e[0].id] = e[1];
			}
		}
		return i;
	}
	prop(e) {
		return this.props[e.id];
	}
	get isTop() {
		return (this.flags & 1) > 0;
	}
	get isSkipped() {
		return (this.flags & 2) > 0;
	}
	get isError() {
		return (this.flags & 4) > 0;
	}
	get isAnonymous() {
		return (this.flags & 8) > 0;
	}
	is(e) {
		if (typeof e == "string") {
			if (this.name == e) return !0;
			let t = this.prop(V.group);
			return t ? t.indexOf(e) > -1 : !1;
		}
		return this.id == e;
	}
	static match(e) {
		let t = Object.create(null);
		for (let n in e) for (let r of n.split(" ")) t[r] = e[n];
		return (e) => {
			for (let n = e.prop(V.group), r = -1; r < (n ? n.length : 0); r++) {
				let i = t[r < 0 ? e.name : n[r]];
				if (i) return i;
			}
		};
	}
};
ai.none = new ai("", Object.create(null), 0, 8);
var oi = class e {
	constructor(e) {
		this.types = e;
		for (let t = 0; t < e.length; t++) if (e[t].id != t) throw RangeError("Node type ids should correspond to array positions when creating a node set");
	}
	extend(...t) {
		let n = [];
		for (let e of this.types) {
			let r = null;
			for (let n of t) {
				let t = n(e);
				if (t) {
					r ||= Object.assign({}, e.props);
					let n = t[1], i = t[0];
					i.combine && i.id in r && (n = i.combine(r[i.id], n)), r[i.id] = n;
				}
			}
			n.push(r ? new ai(e.name, r, e.id, e.flags) : e);
		}
		return new e(n);
	}
}, si = /* @__PURE__ */ new WeakMap(), ci = /* @__PURE__ */ new WeakMap(), H;
(function(e) {
	e[e.ExcludeBuffers = 1] = "ExcludeBuffers", e[e.IncludeAnonymous = 2] = "IncludeAnonymous", e[e.IgnoreMounts = 4] = "IgnoreMounts", e[e.IgnoreOverlays = 8] = "IgnoreOverlays", e[e.EnterBracketed = 16] = "EnterBracketed";
})(H ||= {});
var U = class e {
	constructor(e, t, n, r, i) {
		if (this.type = e, this.children = t, this.positions = n, this.length = r, this.props = null, i && i.length) {
			this.props = Object.create(null);
			for (let [e, t] of i) this.props[typeof e == "number" ? e : e.id] = t;
		}
	}
	toString() {
		let e = ri.get(this);
		if (e && !e.overlay) return e.tree.toString();
		let t = "";
		for (let e of this.children) {
			let n = e.toString();
			n && (t && (t += ","), t += n);
		}
		return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (t.length ? "(" + t + ")" : "") : t;
	}
	cursor(e = 0) {
		return new Si(this.topNode, e);
	}
	cursorAt(e, t = 0, n = 0) {
		let r = new Si(si.get(this) || this.topNode);
		return r.moveTo(e, t), si.set(this, r._tree), r;
	}
	get topNode() {
		return new mi(this, 0, 0, null);
	}
	resolve(e, t = 0) {
		let n = fi(si.get(this) || this.topNode, e, t, !1);
		return si.set(this, n), n;
	}
	resolveInner(e, t = 0) {
		let n = fi(ci.get(this) || this.topNode, e, t, !0);
		return ci.set(this, n), n;
	}
	resolveStack(e, t = 0) {
		return xi(this, e, t);
	}
	iterate(e) {
		let { enter: t, leave: n, from: r = 0, to: i = this.length } = e, a = e.mode || 0, o = (a & H.IncludeAnonymous) > 0;
		for (let e = this.cursor(a | H.IncludeAnonymous);;) {
			let a = !1;
			if (e.from <= i && e.to >= r && (!o && e.type.isAnonymous || t(e) !== !1)) {
				if (e.firstChild()) continue;
				a = !0;
			}
			for (; a && n && (o || !e.type.isAnonymous) && n(e), !e.nextSibling();) {
				if (!e.parent()) return;
				a = !0;
			}
		}
	}
	prop(e) {
		return e.perNode ? this.props ? this.props[e.id] : void 0 : this.type.prop(e);
	}
	get propValues() {
		let e = [];
		if (this.props) for (let t in this.props) e.push([+t, this.props[t]]);
		return e;
	}
	balance(t = {}) {
		return this.children.length <= 8 ? this : Di(ai.none, this.children, this.positions, 0, this.children.length, 0, this.length, (t, n, r) => new e(this.type, t, n, r, this.propValues), t.makeTree || ((t, n, r) => new e(ai.none, t, n, r)));
	}
	static build(e) {
		return wi(e);
	}
};
U.empty = new U(ai.none, [], [], 0);
var li = class e {
	constructor(e, t) {
		this.buffer = e, this.index = t;
	}
	get id() {
		return this.buffer[this.index - 4];
	}
	get start() {
		return this.buffer[this.index - 3];
	}
	get end() {
		return this.buffer[this.index - 2];
	}
	get size() {
		return this.buffer[this.index - 1];
	}
	get pos() {
		return this.index;
	}
	next() {
		this.index -= 4;
	}
	fork() {
		return new e(this.buffer, this.index);
	}
}, ui = class e {
	constructor(e, t, n) {
		this.buffer = e, this.length = t, this.set = n;
	}
	get type() {
		return ai.none;
	}
	toString() {
		let e = [];
		for (let t = 0; t < this.buffer.length;) e.push(this.childString(t)), t = this.buffer[t + 3];
		return e.join(",");
	}
	childString(e) {
		let t = this.buffer[e], n = this.buffer[e + 3], r = this.set.types[t], i = r.name;
		if (/\W/.test(i) && !r.isError && (i = JSON.stringify(i)), e += 4, n == e) return i;
		let a = [];
		for (; e < n;) a.push(this.childString(e)), e = this.buffer[e + 3];
		return i + "(" + a.join(",") + ")";
	}
	findChild(e, t, n, r, i) {
		let { buffer: a } = this, o = -1;
		for (let s = e; s != t && !(di(i, r, a[s + 1], a[s + 2]) && (o = s, n > 0)); s = a[s + 3]);
		return o;
	}
	slice(t, n, r) {
		let i = this.buffer, a = new Uint16Array(n - t), o = 0;
		for (let e = t, s = 0; e < n;) {
			a[s++] = i[e++], a[s++] = i[e++] - r;
			let n = a[s++] = i[e++] - r;
			a[s++] = i[e++] - t, o = Math.max(o, n);
		}
		return new e(a, o, this.set);
	}
};
function di(e, t, n, r) {
	switch (e) {
		case -2: return n < t;
		case -1: return r >= t && n < t;
		case 0: return n < t && r > t;
		case 1: return n <= t && r > t;
		case 2: return r > t;
		case 4: return !0;
	}
}
function fi(e, t, n, r) {
	for (; e.from == e.to || (n < 1 ? e.from >= t : e.from > t) || (n > -1 ? e.to <= t : e.to < t);) {
		let t = !r && e instanceof mi && e.index < 0 ? null : e.parent;
		if (!t) return e;
		e = t;
	}
	let i = r ? 0 : H.IgnoreOverlays;
	if (r) for (let r = e, a = r.parent; a; r = a, a = r.parent) r instanceof mi && r.index < 0 && a.enter(t, n, i)?.from != r.from && (e = a);
	for (;;) {
		let r = e.enter(t, n, i);
		if (!r) return e;
		e = r;
	}
}
var pi = class {
	cursor(e = 0) {
		return new Si(this, e);
	}
	getChild(e, t = null, n = null) {
		let r = hi(this, e, t, n);
		return r.length ? r[0] : null;
	}
	getChildren(e, t = null, n = null) {
		return hi(this, e, t, n);
	}
	resolve(e, t = 0) {
		return fi(this, e, t, !1);
	}
	resolveInner(e, t = 0) {
		return fi(this, e, t, !0);
	}
	matchContext(e) {
		return gi(this.parent, e);
	}
	enterUnfinishedNodesBefore(e) {
		let t = this.childBefore(e), n = this;
		for (; t;) {
			let e = t.lastChild;
			if (!e || e.to != t.to) break;
			e.type.isError && e.from == e.to ? (n = t, t = e.prevSibling) : t = e;
		}
		return n;
	}
	get node() {
		return this;
	}
	get next() {
		return this.parent;
	}
}, mi = class e extends pi {
	constructor(e, t, n, r) {
		super(), this._tree = e, this.from = t, this.index = n, this._parent = r;
	}
	get type() {
		return this._tree.type;
	}
	get name() {
		return this._tree.type.name;
	}
	get to() {
		return this.from + this._tree.length;
	}
	nextChild(t, n, r, i, a = 0) {
		for (let o = this;;) {
			for (let { children: s, positions: c } = o._tree, l = n > 0 ? s.length : -1; t != l; t += n) {
				let l = s[t], u = c[t] + o.from, d;
				if (a & H.EnterBracketed && l instanceof U && (d = ri.get(l)) && !d.overlay && d.bracketed && r >= u && r <= u + l.length || di(i, r, u, u + l.length)) {
					if (l instanceof ui) {
						if (a & H.ExcludeBuffers) continue;
						let e = l.findChild(0, l.buffer.length, n, r - u, i);
						if (e > -1) return new vi(new _i(o, l, t, u), null, e);
					} else if (a & H.IncludeAnonymous || !l.type.isAnonymous || Ci(l)) {
						let s;
						if (!(a & H.IgnoreMounts) && (s = ri.get(l)) && !s.overlay) return new e(s.tree, u, t, o);
						let c = new e(l, u, t, o);
						return a & H.IncludeAnonymous || !c.type.isAnonymous ? c : c.nextChild(n < 0 ? l.children.length - 1 : 0, n, r, i, a);
					}
				}
			}
			if (a & H.IncludeAnonymous || !o.type.isAnonymous || (t = o.index >= 0 ? o.index + n : n < 0 ? -1 : o._parent._tree.children.length, o = o._parent, !o)) return null;
		}
	}
	get firstChild() {
		return this.nextChild(0, 1, 0, 4);
	}
	get lastChild() {
		return this.nextChild(this._tree.children.length - 1, -1, 0, 4);
	}
	childAfter(e) {
		return this.nextChild(0, 1, e, 2);
	}
	childBefore(e) {
		return this.nextChild(this._tree.children.length - 1, -1, e, -2);
	}
	prop(e) {
		return this._tree.prop(e);
	}
	enter(t, n, r = 0) {
		let i;
		if (!(r & H.IgnoreOverlays) && (i = ri.get(this._tree)) && i.overlay) {
			let a = t - this.from, o = r & H.EnterBracketed && i.bracketed;
			for (let { from: t, to: r } of i.overlay) if ((n > 0 || o ? t <= a : t < a) && (n < 0 || o ? r >= a : r > a)) return new e(i.tree, i.overlay[0].from + this.from, -1, this);
		}
		return this.nextChild(0, 1, t, n, r);
	}
	nextSignificantParent() {
		let e = this;
		for (; e.type.isAnonymous && e._parent;) e = e._parent;
		return e;
	}
	get parent() {
		return this._parent ? this._parent.nextSignificantParent() : null;
	}
	get nextSibling() {
		return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null;
	}
	get prevSibling() {
		return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null;
	}
	get tree() {
		return this._tree;
	}
	toTree() {
		return this._tree;
	}
	toString() {
		return this._tree.toString();
	}
};
function hi(e, t, n, r) {
	let i = e.cursor(), a = [];
	if (!i.firstChild()) return a;
	if (n != null) {
		for (let e = !1; !e;) if (e = i.type.is(n), !i.nextSibling()) return a;
	}
	for (;;) {
		if (r != null && i.type.is(r)) return a;
		if (i.type.is(t) && a.push(i.node), !i.nextSibling()) return r == null ? a : [];
	}
}
function gi(e, t, n = t.length - 1) {
	for (let r = e; n >= 0; r = r.parent) {
		if (!r) return !1;
		if (!r.type.isAnonymous) {
			if (t[n] && t[n] != r.name) return !1;
			n--;
		}
	}
	return !0;
}
var _i = class {
	constructor(e, t, n, r) {
		this.parent = e, this.buffer = t, this.index = n, this.start = r;
	}
}, vi = class e extends pi {
	get name() {
		return this.type.name;
	}
	get from() {
		return this.context.start + this.context.buffer.buffer[this.index + 1];
	}
	get to() {
		return this.context.start + this.context.buffer.buffer[this.index + 2];
	}
	constructor(e, t, n) {
		super(), this.context = e, this._parent = t, this.index = n, this.type = e.buffer.set.types[e.buffer.buffer[n]];
	}
	child(t, n, r) {
		let { buffer: i } = this.context, a = i.findChild(this.index + 4, i.buffer[this.index + 3], t, n - this.context.start, r);
		return a < 0 ? null : new e(this.context, this, a);
	}
	get firstChild() {
		return this.child(1, 0, 4);
	}
	get lastChild() {
		return this.child(-1, 0, 4);
	}
	childAfter(e) {
		return this.child(1, e, 2);
	}
	childBefore(e) {
		return this.child(-1, e, -2);
	}
	prop(e) {
		return this.type.prop(e);
	}
	enter(t, n, r = 0) {
		if (r & H.ExcludeBuffers) return null;
		let { buffer: i } = this.context, a = i.findChild(this.index + 4, i.buffer[this.index + 3], n > 0 ? 1 : -1, t - this.context.start, n);
		return a < 0 ? null : new e(this.context, this, a);
	}
	get parent() {
		return this._parent || this.context.parent.nextSignificantParent();
	}
	externalSibling(e) {
		return this._parent ? null : this.context.parent.nextChild(this.context.index + e, e, 0, 4);
	}
	get nextSibling() {
		let { buffer: t } = this.context, n = t.buffer[this.index + 3];
		return n < (this._parent ? t.buffer[this._parent.index + 3] : t.buffer.length) ? new e(this.context, this._parent, n) : this.externalSibling(1);
	}
	get prevSibling() {
		let { buffer: t } = this.context, n = this._parent ? this._parent.index + 4 : 0;
		return this.index == n ? this.externalSibling(-1) : new e(this.context, this._parent, t.findChild(n, this.index, -1, 0, 4));
	}
	get tree() {
		return null;
	}
	toTree() {
		let e = [], t = [], { buffer: n } = this.context, r = this.index + 4, i = n.buffer[this.index + 3];
		if (i > r) {
			let a = n.buffer[this.index + 1];
			e.push(n.slice(r, i, a)), t.push(0);
		}
		return new U(this.type, e, t, this.to - this.from);
	}
	toString() {
		return this.context.buffer.childString(this.index);
	}
};
function yi(e) {
	if (!e.length) return null;
	let t = 0, n = e[0];
	for (let r = 1; r < e.length; r++) {
		let i = e[r];
		(i.from > n.from || i.to < n.to) && (n = i, t = r);
	}
	let r = n instanceof mi && n.index < 0 ? null : n.parent, i = e.slice();
	return r ? i[t] = r : i.splice(t, 1), new bi(i, n);
}
var bi = class {
	constructor(e, t) {
		this.heads = e, this.node = t;
	}
	get next() {
		return yi(this.heads);
	}
};
function xi(e, t, n) {
	let r = e.resolveInner(t, n), i = null;
	for (let e = r instanceof mi ? r : r.context.parent; e; e = e.parent) if (e.index < 0) {
		let a = e.parent;
		(i ||= [r]).push(a.resolve(t, n)), e = a;
	} else {
		let a = ri.get(e.tree);
		if (a && a.overlay && a.overlay[0].from <= t && a.overlay[a.overlay.length - 1].to >= t) {
			let o = new mi(a.tree, a.overlay[0].from + e.from, -1, e);
			(i ||= [r]).push(fi(o, t, n, !1));
		}
	}
	return i ? yi(i) : r;
}
var Si = class {
	get name() {
		return this.type.name;
	}
	constructor(e, t = 0) {
		if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = t & ~H.EnterBracketed, e instanceof mi) this.yieldNode(e);
		else {
			this._tree = e.context.parent, this.buffer = e.context;
			for (let t = e._parent; t; t = t._parent) this.stack.unshift(t.index);
			this.bufferNode = e, this.yieldBuf(e.index);
		}
	}
	yieldNode(e) {
		return e ? (this._tree = e, this.type = e.type, this.from = e.from, this.to = e.to, !0) : !1;
	}
	yieldBuf(e, t) {
		this.index = e;
		let { start: n, buffer: r } = this.buffer;
		return this.type = t || r.set.types[r.buffer[e]], this.from = n + r.buffer[e + 1], this.to = n + r.buffer[e + 2], !0;
	}
	yield(e) {
		return e ? e instanceof mi ? (this.buffer = null, this.yieldNode(e)) : (this.buffer = e.context, this.yieldBuf(e.index, e.type)) : !1;
	}
	toString() {
		return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString();
	}
	enterChild(e, t, n) {
		if (!this.buffer) return this.yield(this._tree.nextChild(e < 0 ? this._tree._tree.children.length - 1 : 0, e, t, n, this.mode));
		let { buffer: r } = this.buffer, i = r.findChild(this.index + 4, r.buffer[this.index + 3], e, t - this.buffer.start, n);
		return i < 0 ? !1 : (this.stack.push(this.index), this.yieldBuf(i));
	}
	firstChild() {
		return this.enterChild(1, 0, 4);
	}
	lastChild() {
		return this.enterChild(-1, 0, 4);
	}
	childAfter(e) {
		return this.enterChild(1, e, 2);
	}
	childBefore(e) {
		return this.enterChild(-1, e, -2);
	}
	enter(e, t, n = this.mode) {
		return this.buffer ? n & H.ExcludeBuffers ? !1 : this.enterChild(1, e, t) : this.yield(this._tree.enter(e, t, n));
	}
	parent() {
		if (!this.buffer) return this.yieldNode(this.mode & H.IncludeAnonymous ? this._tree._parent : this._tree.parent);
		if (this.stack.length) return this.yieldBuf(this.stack.pop());
		let e = this.mode & H.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
		return this.buffer = null, this.yieldNode(e);
	}
	sibling(e) {
		if (!this.buffer) return this._tree._parent ? this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + e, e, 0, 4, this.mode)) : !1;
		let { buffer: t } = this.buffer, n = this.stack.length - 1;
		if (e < 0) {
			let e = n < 0 ? 0 : this.stack[n] + 4;
			if (this.index != e) return this.yieldBuf(t.findChild(e, this.index, -1, 0, 4));
		} else {
			let e = t.buffer[this.index + 3];
			if (e < (n < 0 ? t.buffer.length : t.buffer[this.stack[n] + 3])) return this.yieldBuf(e);
		}
		return n < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + e, e, 0, 4, this.mode));
	}
	nextSibling() {
		return this.sibling(1);
	}
	prevSibling() {
		return this.sibling(-1);
	}
	atLastNode(e) {
		let t, n, { buffer: r } = this;
		if (r) {
			if (e > 0) {
				if (this.index < r.buffer.buffer.length) return !1;
			} else for (let e = 0; e < this.index; e++) if (r.buffer.buffer[e + 3] < this.index) return !1;
			({index: t, parent: n} = r);
		} else ({index: t, _parent: n} = this._tree);
		for (; n; {index: t, _parent: n} = n) if (t > -1) for (let r = t + e, i = e < 0 ? -1 : n._tree.children.length; r != i; r += e) {
			let e = n._tree.children[r];
			if (this.mode & H.IncludeAnonymous || e instanceof ui || !e.type.isAnonymous || Ci(e)) return !1;
		}
		return !0;
	}
	move(e, t) {
		if (t && this.enterChild(e, 0, 4)) return !0;
		for (;;) {
			if (this.sibling(e)) return !0;
			if (this.atLastNode(e) || !this.parent()) return !1;
		}
	}
	next(e = !0) {
		return this.move(1, e);
	}
	prev(e = !0) {
		return this.move(-1, e);
	}
	moveTo(e, t = 0) {
		for (; (this.from == this.to || (t < 1 ? this.from >= e : this.from > e) || (t > -1 ? this.to <= e : this.to < e)) && this.parent(););
		for (; this.enterChild(1, e, t););
		return this;
	}
	get node() {
		if (!this.buffer) return this._tree;
		let e = this.bufferNode, t = null, n = 0;
		if (e && e.context == this.buffer) e: for (let r = this.index, i = this.stack.length; i >= 0;) {
			for (let a = e; a; a = a._parent) if (a.index == r) {
				if (r == this.index) return a;
				t = a, n = i + 1;
				break e;
			}
			r = this.stack[--i];
		}
		for (let e = n; e < this.stack.length; e++) t = new vi(this.buffer, t, this.stack[e]);
		return this.bufferNode = new vi(this.buffer, t, this.index);
	}
	get tree() {
		return this.buffer ? null : this._tree._tree;
	}
	iterate(e, t) {
		for (let n = 0;;) {
			let r = !1;
			if (this.type.isAnonymous || e(this) !== !1) {
				if (this.firstChild()) {
					n++;
					continue;
				}
				this.type.isAnonymous || (r = !0);
			}
			for (;;) {
				if (r && t && t(this), r = this.type.isAnonymous, !n) return;
				if (this.nextSibling()) break;
				this.parent(), n--, r = !0;
			}
		}
	}
	matchContext(e) {
		if (!this.buffer) return gi(this.node.parent, e);
		let { buffer: t } = this.buffer, { types: n } = t.set;
		for (let r = e.length - 1, i = this.stack.length - 1; r >= 0; i--) {
			if (i < 0) return gi(this._tree, e, r);
			let a = n[t.buffer[this.stack[i]]];
			if (!a.isAnonymous) {
				if (e[r] && e[r] != a.name) return !1;
				r--;
			}
		}
		return !0;
	}
};
function Ci(e) {
	return e.children.some((e) => e instanceof ui || !e.type.isAnonymous || Ci(e));
}
function wi(e) {
	let { buffer: t, nodeSet: n, maxBufferLength: r = ti, reused: i = [], minRepeatType: a = n.types.length } = e, o = Array.isArray(t) ? new li(t, t.length) : t, s = n.types, c = 0, l = 0;
	function u(e, t, _, v, y, b) {
		let { id: x, start: S, end: C, size: w } = o;
		if (w < 0) {
			if (o.next(), w == -1) {
				let t = i[x];
				_.push(t), v.push(S - e);
				return;
			}
			if (w == -3) {
				c = x;
				return;
			}
			if (w == -4) {
				l = x;
				return;
			}
			throw RangeError(`Unrecognized record size: ${w}`);
		}
		let ee = s[x], te, T, ne = S - e;
		if (C - S <= r && (T = h(o.pos - t, y))) {
			let t = new Uint16Array(T.size - T.skip), r = o.pos - T.size, i = t.length;
			for (; o.pos > r;) i = g(T.start, t, i);
			te = new ui(t, C - T.start, n), ne = T.start - e;
		} else {
			let e = l, t = c, s = o.pos - w;
			o.next();
			let h = [], g = [], _ = x >= a ? x : -1, v = 0, y = C, T = e;
			for (; o.pos > s;) _ >= 0 && o.id == _ && o.size >= 0 ? (o.end <= y - r && (p(h, g, S, v, o.end, y, _, T, c), v = h.length, y = o.end, T = l), o.next()) : b > 2500 ? d(S, s, h, g) : (_ >= 0 && o.size == -1 && i[o.id].type == n.types[_] && (v < h.length && p(h, g, S, v, o.end, y, _, T, c), v = h.length + 1, y = o.start, T = l), u(S, s, h, g, _, b + 1));
			if (_ >= 0 && v > 0 && v < h.length && p(h, g, S, v, S, y, _, T, c), h.reverse(), g.reverse(), _ > -1 && v > 0) {
				let e = f(ee);
				te = Di(ee, h, g, 0, h.length, 0, C - S, e, e);
			} else te = m(ee, h, g, C - S, e - C, t);
		}
		_.push(te), v.push(ne);
	}
	function d(e, t, i, a) {
		let s = [], c = 0, l = -1;
		for (; o.pos > t;) {
			let { id: e, start: t, end: n, size: i } = o;
			if (i > 4) o.next();
			else if (l > -1 && t < l) break;
			else l < 0 && (l = n - r), s.push(e, t, n), c++, o.next();
		}
		if (c) {
			let t = new Uint16Array(c * 4), r = s[s.length - 2];
			for (let e = s.length - 3, n = 0; e >= 0; e -= 3) t[n++] = s[e], t[n++] = s[e + 1] - r, t[n++] = s[e + 2] - r, t[n++] = n;
			i.push(new ui(t, s[2] - r, n)), a.push(r - e);
		}
	}
	function f(e) {
		return (t, n, r) => {
			let i = 0, a = t.length - 1, o, s;
			if (a >= 0 && (o = t[a]) instanceof U) {
				if (!a && o.type == e && o.length == r) return o;
				(s = o.prop(V.lookAhead)) && (i = n[a] + o.length + s - r);
			}
			let c = 0;
			for (let e = 0; e < t.length; e++) if (t[e] instanceof U) {
				c = t[e].prop(V.contextHash) ?? 0;
				break;
			}
			return m(e, t, n, r, i, c);
		};
	}
	function p(e, t, r, i, a, o, s, c, l) {
		let u = [], d = [];
		for (; e.length > i;) u.push(e.pop()), d.push(t.pop() + r - a);
		e.push(m(n.types[s], u, d, o - a, c - o, l)), t.push(a - r);
	}
	function m(e, t, n, r, i, a, o) {
		if (a) {
			let e = [V.contextHash, a];
			o = o ? [e].concat(o) : [e];
		}
		if (i > 25) {
			let e = [V.lookAhead, i];
			o = o ? [e].concat(o) : [e];
		}
		return new U(e, t, n, r, o);
	}
	function h(e, t) {
		let n = o.fork(), i = 0, s = 0, c = 0, l = n.end - r, u = {
			size: 0,
			start: 0,
			skip: 0
		};
		e: for (let r = n.pos - e; n.pos > r;) {
			let e = n.size;
			if (n.id == t && e >= 0) {
				u.size = i, u.start = s, u.skip = c, c += 4, i += 4, n.next();
				continue;
			}
			let o = n.pos - e;
			if (e < 0 || o < r || n.start < l) break;
			let d = n.id >= a ? 4 : 0, f = n.start;
			for (n.next(); n.pos > o;) {
				if (n.size < 0) {
					if (n.size == -3 || n.size == -4) d += 4;
					else break e;
				} else n.id >= a && (d += 4);
				n.next();
			}
			s = f, i += e, c += d;
		}
		return (t < 0 || i == e) && (u.size = i, u.start = s, u.skip = c), u.size > 4 ? u : void 0;
	}
	function g(e, t, n) {
		let { id: r, start: i, end: s, size: u } = o;
		if (o.next(), u >= 0 && r < a) {
			let a = n;
			if (u > 4) {
				let r = o.pos - (u - 4);
				for (; o.pos > r;) n = g(e, t, n);
			}
			t[--n] = a, t[--n] = s - e, t[--n] = i - e, t[--n] = r;
		} else u == -3 ? c = r : u == -4 && (l = r);
		return n;
	}
	let _ = [], v = [];
	for (; o.pos > 0;) u(e.start || 0, e.bufferStart || 0, _, v, -1, 0);
	let y = e.length ?? (_.length ? v[0] + _[0].length : 0);
	return new U(s[e.topID], _.reverse(), v.reverse(), y);
}
var Ti = /* @__PURE__ */ new WeakMap();
function Ei(e, t) {
	if (!e.isAnonymous || t instanceof ui || t.type != e) return 1;
	let n = Ti.get(t);
	if (n == null) {
		n = 1;
		for (let r of t.children) {
			if (r.type != e || !(r instanceof U)) {
				n = 1;
				break;
			}
			n += Ei(e, r);
		}
		Ti.set(t, n);
	}
	return n;
}
function Di(e, t, n, r, i, a, o, s, c) {
	let l = 0;
	for (let n = r; n < i; n++) l += Ei(e, t[n]);
	let u = Math.ceil(l * 1.5 / 8), d = [], f = [];
	function p(t, n, r, i, o) {
		for (let s = r; s < i;) {
			let r = s, l = n[s], m = Ei(e, t[s]);
			for (s++; s < i; s++) {
				let n = Ei(e, t[s]);
				if (m + n >= u) break;
				m += n;
			}
			if (s == r + 1) {
				if (m > u) {
					let e = t[r];
					p(e.children, e.positions, 0, e.children.length, n[r] + o);
					continue;
				}
				d.push(t[r]);
			} else {
				let i = n[s - 1] + t[s - 1].length - l;
				d.push(Di(e, t, n, r, s, l, i, null, c));
			}
			f.push(l + o - a);
		}
	}
	return p(t, n, r, i, 0), (s || c)(d, f, o);
}
var Oi = class e {
	constructor(e, t, n, r, i = !1, a = !1) {
		this.from = e, this.to = t, this.tree = n, this.offset = r, this.open = !!i | (a ? 2 : 0);
	}
	get openStart() {
		return (this.open & 1) > 0;
	}
	get openEnd() {
		return (this.open & 2) > 0;
	}
	static addTree(t, n = [], r = !1) {
		let i = [new e(0, t.length, t, 0, !1, r)];
		for (let e of n) e.to > t.length && i.push(e);
		return i;
	}
	static applyChanges(t, n, r = 128) {
		if (!n.length) return t;
		let i = [], a = 1, o = t.length ? t[0] : null;
		for (let s = 0, c = 0, l = 0;; s++) {
			let u = s < n.length ? n[s] : null, d = u ? u.fromA : 1e9;
			if (d - c >= r) for (; o && o.from < d;) {
				let n = o;
				if (c >= n.from || d <= n.to || l) {
					let t = Math.max(n.from, c) - l, r = Math.min(n.to, d) - l;
					n = t >= r ? null : new e(t, r, n.tree, n.offset + l, n.openStart || s > 0, n.openEnd || !!u);
				}
				if (n && i.push(n), o.to > d) break;
				o = a < t.length ? t[a++] : null;
			}
			if (!u) break;
			c = u.toA, l = u.toA - u.toB;
		}
		return i;
	}
}, ki = class {
	startParse(e, t, n) {
		return typeof e == "string" && (e = new Ai(e)), n = n ? n.length ? n.map((e) => new B(e.from, e.to)) : [new B(0, 0)] : [new B(0, e.length)], this.createParse(e, t || [], n);
	}
	parse(e, t, n) {
		let r = this.startParse(e, t, n);
		for (;;) {
			let e = r.advance();
			if (e) return e;
		}
	}
}, Ai = class {
	constructor(e) {
		this.string = e;
	}
	get length() {
		return this.string.length;
	}
	chunk(e) {
		return this.string.slice(e);
	}
	get lineChunks() {
		return !1;
	}
	read(e, t) {
		return this.string.slice(e, t);
	}
};
function ji(e) {
	return (t, n, r, i) => new Li(t, e, n, r, i);
}
var Mi = class {
	constructor(e, t, n, r, i, a) {
		this.parser = e, this.parse = t, this.overlay = n, this.bracketed = r, this.target = i, this.from = a;
	}
};
function Ni(e) {
	if (!e.length || e.some((e) => e.from >= e.to)) throw RangeError("Invalid inner parse ranges given: " + JSON.stringify(e));
}
var Pi = class {
	constructor(e, t, n, r, i, a, o, s) {
		this.parser = e, this.predicate = t, this.mounts = n, this.index = r, this.start = i, this.bracketed = a, this.target = o, this.prev = s, this.depth = 0, this.ranges = [];
	}
}, Fi = new V({ perNode: !0 }), Ii = class {
	constructor(e, t) {
		this.cursor = t, this.overlay = null, this.covered = null, this.fragmentCursor = new Ui(e);
	}
}, Li = class {
	constructor(e, t, n, r, i) {
		this.nest = t, this.input = n, this.fragments = r, this.ranges = i, this.inner = [], this.innerDone = 0, this.baseTree = null, this.scan = null, this.stoppedAt = null, this.baseParse = e;
	}
	advance() {
		if (this.baseParse) {
			let e = this.baseParse.advance();
			if (!e) return null;
			this.baseParse = null, this.baseTree = e, this.scan = new Ii(this.fragments, new Si(new mi(e, this.ranges[0].from, 0, null), H.IncludeAnonymous | H.IgnoreMounts));
		}
		if (this.scan) {
			if (!this.scanInner()) return null;
			if (this.scan = null, this.stoppedAt != null) for (let e of this.inner) e.parse.stopAt(this.stoppedAt);
		}
		if (this.innerDone == this.inner.length) {
			let e = this.baseTree;
			return this.stoppedAt != null && (e = new U(e.type, e.children, e.positions, e.length, e.propValues.concat([[Fi, this.stoppedAt]]))), e;
		}
		let e = this.inner[this.innerDone], t = e.parse.advance();
		if (t) {
			this.innerDone++;
			let n = Object.assign(Object.create(null), e.target.props);
			n[V.mounted.id] = new ri(t, e.overlay, e.parser, e.bracketed), e.target.props = n;
		}
		return null;
	}
	get parsedPos() {
		if (this.baseParse) return 0;
		let e = this.input.length;
		if (this.scan) {
			e = this.scan.cursor.from;
			for (let t = this.scan.overlay; t; t = t.prev) e = Math.min(e, t.start);
		}
		for (let t = this.innerDone; t < this.inner.length; t++) this.inner[t].from < e && (e = Math.min(e, this.inner[t].parse.parsedPos));
		return e;
	}
	stopAt(e) {
		if (this.stoppedAt = e, this.baseParse) this.baseParse.stopAt(e);
		else for (let t = this.innerDone; t < this.inner.length; t++) this.inner[t].parse.stopAt(e);
	}
	scanInner() {
		let e = this.scan, { fragmentCursor: t, cursor: n } = e, { overlay: r, covered: i } = e, a = 0;
		e: for (let o, s;;) {
			if (a >= 2e3) return e.overlay = r, e.covered = i, !1;
			a++;
			let c = !0, l;
			if (this.stoppedAt != null && n.from >= this.stoppedAt) c = !1;
			else if (t.hasNode(n)) {
				if (r) {
					let e = r.mounts.find((e) => e.frag.from <= n.from && e.frag.to >= n.to && e.mount.overlay);
					if (e) for (let t of e.mount.overlay) {
						let i = t.from + e.pos, a = t.to + e.pos;
						i >= n.from && a <= n.to && !r.ranges.some((e) => e.from < a && e.to > i) && r.ranges.push({
							from: i,
							to: a
						});
					}
				}
				c = !1;
			} else if (i && (s = Ri(i.ranges, n.from, n.to))) c = s != 2;
			else if (!n.type.isAnonymous && (o = this.nest(n, this.input)) && (n.from < n.to || !o.overlay)) {
				n.tree || (Bi(n), r && r.depth++, i && i.depth++);
				let e = t.findMounts(n.from, o.parser);
				if (typeof o.overlay == "function") r = new Pi(o.parser, o.overlay, e, this.inner.length, n.from, !!o.bracketed, n.tree, r);
				else {
					let t = Wi(this.ranges, o.overlay || (n.from < n.to ? [new B(n.from, n.to)] : []));
					t.length && (Ni(t), a += 20), (t.length || !o.overlay) && this.inner.push(new Mi(o.parser, t.length ? o.parser.startParse(this.input, Ki(e, t), t) : o.parser.startParse(""), o.overlay ? o.overlay.map((e) => new B(e.from - n.from, e.to - n.from)) : null, !!o.bracketed, n.tree, t.length ? t[0].from : n.from)), o.overlay ? t.length && (i = {
						ranges: t,
						depth: 0,
						prev: i
					}) : c = !1;
				}
			} else if (r && (l = r.predicate(n)) && (l === !0 && (l = new B(n.from, n.to)), l.from < l.to)) {
				let e = r.ranges.length - 1;
				e >= 0 && r.ranges[e].to == l.from ? r.ranges[e] = {
					from: r.ranges[e].from,
					to: l.to
				} : r.ranges.push(l);
			}
			if (c && n.firstChild()) r && r.depth++, i && i.depth++;
			else for (; !n.nextSibling();) {
				if (!n.parent()) break e;
				if (r && !--r.depth) {
					let e = Wi(this.ranges, r.ranges);
					e.length && (Ni(e), a += 20, this.inner.splice(r.index, 0, new Mi(r.parser, r.parser.startParse(this.input, Ki(r.mounts, e), e), r.ranges.map((e) => new B(e.from - r.start, e.to - r.start)), r.bracketed, r.target, e[0].from))), r = r.prev;
				}
				i && !--i.depth && (i = i.prev);
			}
		}
		return !0;
	}
};
function Ri(e, t, n) {
	for (let r of e) {
		if (r.from >= n) break;
		if (r.to > t) return r.from <= t && r.to >= n ? 2 : 1;
	}
	return 0;
}
function zi(e, t, n, r, i, a) {
	if (t < n) {
		let o = e.buffer[t + 1];
		r.push(e.slice(t, n, o)), i.push(o - a);
	}
}
function Bi(e) {
	let { node: t } = e, n = [], r = t.context.buffer;
	do
		n.push(e.index), e.parent();
	while (!e.tree);
	let i = e.tree, a = i.children.indexOf(r), o = i.children[a], s = o.buffer, c = [a];
	function l(e, r, i, a, u, d) {
		let f = n[d], p = [], m = [];
		zi(o, e, f, p, m, a);
		let h = s[f + 1], g = s[f + 2];
		c.push(p.length);
		let _ = d ? l(f + 4, s[f + 3], o.set.types[s[f]], h, g - h, d - 1) : t.toTree();
		return p.push(_), m.push(h - a), zi(o, s[f + 3], r, p, m, a), new U(i, p, m, u);
	}
	i.children[a] = l(0, s.length, ai.none, 0, o.length, n.length - 1);
	for (let t of c) {
		let n = e.tree.children[t], r = e.tree.positions[t];
		e.yield(new mi(n, r + e.from, t, e._tree));
	}
}
var Vi = class {
	constructor(e, t) {
		this.offset = t, this.done = !1, this.cursor = e.cursor(H.IncludeAnonymous | H.IgnoreMounts | H.ExcludeBuffers);
	}
	moveTo(e) {
		let { cursor: t } = this, n = e - this.offset;
		for (; !this.done && t.from < n;) if (!(t.to >= n && t.enter(n, 1, H.IncludeAnonymous | H.IgnoreMounts | H.IgnoreOverlays | H.ExcludeBuffers))) {
			if (t.to <= n) t.next(!1) || (this.done = !0);
			else break;
		}
	}
	hasNode(e) {
		if (this.moveTo(e.from), !this.done && this.cursor.from + this.offset == e.from && this.cursor.tree) for (let t = this.cursor.tree;;) {
			if (t == e.tree) return !0;
			if (t.children.length && t.positions[0] == 0 && t.children[0] instanceof U) t = t.children[0];
			else break;
		}
		return !1;
	}
};
function Hi(e) {
	let t = e.tree.prop(Fi);
	return t == null ? e.to : Math.min(e.to, t - e.offset);
}
var Ui = class {
	constructor(e) {
		if (this.fragments = e, this.curTo = 0, this.fragI = 0, e.length) {
			let t = this.curFrag = e[0];
			this.curTo = Hi(t), this.inner = new Vi(t.tree, -t.offset);
		} else this.curFrag = this.inner = null;
	}
	hasNode(e) {
		for (; this.curFrag && e.from >= this.curTo;) this.nextFrag();
		return this.curFrag && this.curFrag.from <= e.from && this.curTo >= e.to && this.inner.hasNode(e);
	}
	nextFrag() {
		if (this.fragI++, this.fragI == this.fragments.length) this.curFrag = this.inner = null;
		else {
			let e = this.curFrag = this.fragments[this.fragI];
			this.curTo = Hi(e), this.inner = new Vi(e.tree, -e.offset);
		}
	}
	findMounts(e, t) {
		let n = [];
		if (this.inner) {
			this.inner.cursor.moveTo(e, 1);
			for (let e = this.inner.cursor.node; e; e = e.parent) {
				let r = e.tree?.prop(V.mounted);
				if (r && r.parser == t) for (let t = this.fragI; t < this.fragments.length; t++) {
					let i = this.fragments[t];
					if (i.from >= e.to) break;
					i.tree == this.curFrag.tree && n.push({
						frag: i,
						pos: e.from - i.offset,
						mount: r
					});
				}
			}
		}
		return n;
	}
};
function Wi(e, t) {
	let n = null, r = t;
	for (let i = 1, a = 0; i < e.length; i++) {
		let o = e[i - 1].to, s = e[i].from;
		for (; a < r.length; a++) {
			let e = r[a];
			if (e.from >= s) break;
			e.to <= o || (n || (r = n = t.slice()), e.from < o ? (n[a] = new B(e.from, o), e.to > s && n.splice(a + 1, 0, new B(s, e.to))) : e.to > s ? n[a--] = new B(s, e.to) : n.splice(a--, 1));
		}
	}
	return r;
}
function Gi(e, t, n, r) {
	let i = 0, a = 0, o = !1, s = !1, c = -1e9, l = [];
	for (;;) {
		let u = i == e.length ? 1e9 : o ? e[i].to : e[i].from, d = a == t.length ? 1e9 : s ? t[a].to : t[a].from;
		if (o != s) {
			let e = Math.max(c, n), t = Math.min(u, d, r);
			e < t && l.push(new B(e, t));
		}
		if (c = Math.min(u, d), c == 1e9) break;
		u == c && (o ? (o = !1, i++) : o = !0), d == c && (s ? (s = !1, a++) : s = !0);
	}
	return l;
}
function Ki(e, t) {
	let n = [];
	for (let { pos: r, mount: i, frag: a } of e) {
		let e = r + (i.overlay ? i.overlay[0].from : 0), o = e + i.tree.length, s = Math.max(a.from, e), c = Math.min(a.to, o);
		if (i.overlay) {
			let o = Gi(t, i.overlay.map((e) => new B(e.from + r, e.to + r)), s, c);
			for (let t = 0, r = s;; t++) {
				let s = t == o.length, l = s ? c : o[t].from;
				if (l > r && n.push(new Oi(r, l, i.tree, -e, a.from >= r || a.openStart, a.to <= l || a.openEnd)), s) break;
				r = o[t].to;
			}
		} else n.push(new Oi(s, c, i.tree, -e, a.from >= e || a.openStart, a.to <= o || a.openEnd));
	}
	return n;
}
// node_modules/.pnpm/@codemirror+autocomplete@6.20.4/node_modules/@codemirror/autocomplete/dist/index.js
var qi = class {
	constructor(e, t, n, r) {
		this.state = e, this.pos = t, this.explicit = n, this.view = r, this.abortListeners = [], this.abortOnDocChange = !1;
	}
	tokenBefore(e) {
		let t = R(this.state).resolveInner(this.pos, -1);
		for (; t && e.indexOf(t.name) < 0;) t = t.parent;
		return t ? {
			from: t.from,
			to: this.pos,
			text: this.state.sliceDoc(t.from, this.pos),
			type: t.type
		} : null;
	}
	matchBefore(e) {
		let t = this.state.doc.lineAt(this.pos), n = Math.max(t.from, this.pos - 250), r = t.text.slice(n - t.from, this.pos - t.from), i = r.search(ea(e, !1));
		return i < 0 ? null : {
			from: n + i,
			to: this.pos,
			text: r.slice(i)
		};
	}
	get aborted() {
		return this.abortListeners == null;
	}
	addEventListener(e, t, n) {
		e == "abort" && this.abortListeners && (this.abortListeners.push(t), n && n.onDocChange && (this.abortOnDocChange = !0));
	}
};
function Ji(e) {
	let t = Object.keys(e).join(""), n = /\w/.test(t);
	return n && (t = t.replace(/\w/g, "")), `[${n ? "\\w" : ""}${t.replace(/[^\w\s]/g, "\\$&")}]`;
}
function Yi(e) {
	let t = Object.create(null), n = Object.create(null);
	for (let { label: r } of e) {
		t[r[0]] = !0;
		for (let e = 1; e < r.length; e++) n[r[e]] = !0;
	}
	let r = Ji(t) + Ji(n) + "*$";
	return [RegExp("^" + r), new RegExp(r)];
}
function Xi(e) {
	let t = e.map((e) => typeof e == "string" ? { label: e } : e), [n, r] = t.every((e) => /^\w+$/.test(e.label)) ? [/\w*$/, /\w+$/] : Yi(t);
	return (e) => {
		let i = e.matchBefore(r);
		return i || e.explicit ? {
			from: i ? i.from : e.pos,
			options: t,
			validFor: n
		} : null;
	};
}
function Zi(e, t) {
	return (n) => {
		for (let t = R(n.state).resolveInner(n.pos, -1); t; t = t.parent) {
			if (e.indexOf(t.name) > -1) return null;
			if (t.type.isTop) break;
		}
		return t(n);
	};
}
var Qi = class {
	constructor(e, t, n, r) {
		this.completion = e, this.source = t, this.match = n, this.score = r;
	}
};
function $i(e) {
	return e.selection.main.from;
}
function ea(e, t) {
	let { source: n } = e, r = t && n[0] != "^", i = n[n.length - 1] != "$";
	return !r && !i ? e : RegExp(`${r ? "^" : ""}(?:${n})${i ? "$" : ""}`, e.flags ?? (e.ignoreCase ? "i" : ""));
}
var ta = /*@__PURE__*/ t.define();
function na(e, t, n, r) {
	let { main: i } = e.selection, a = n - i.from, o = r - i.from;
	return {
		...e.changeByRange((s) => {
			if (s != i && n != r && e.sliceDoc(s.from + a, s.from + o) != e.sliceDoc(n, r)) return { range: s };
			let c = e.toText(t);
			return {
				changes: {
					from: s.from + a,
					to: r == i.from ? s.to : s.from + o,
					insert: c
				},
				range: g.cursor(s.from + a + c.length)
			};
		}),
		scrollIntoView: !0,
		userEvent: "input.complete"
	};
}
var ra = /*@__PURE__*/ new WeakMap();
function ia(e) {
	if (!Array.isArray(e)) return e;
	let t = ra.get(e);
	return t || ra.set(e, t = Xi(e)), t;
}
var aa = /*@__PURE__*/ c.define(), oa = /*@__PURE__*/ c.define(), sa = class {
	constructor(e) {
		this.pattern = e, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
		for (let t = 0; t < e.length;) {
			let n = d(e, t), r = me(n);
			this.chars.push(n);
			let i = e.slice(t, t + r), a = i.toUpperCase();
			this.folded.push(d(a == i ? i.toLowerCase() : a, 0)), t += r;
		}
		this.astral = e.length != this.chars.length;
	}
	ret(e, t) {
		return this.score = e, this.matched = t, this;
	}
	match(e) {
		if (this.pattern.length == 0) return this.ret(-100, []);
		if (e.length < this.pattern.length) return null;
		let { chars: t, folded: n, any: r, precise: i, byWord: a } = this;
		if (t.length == 1) {
			let r = d(e, 0), i = me(r), a = i == e.length ? 0 : -100;
			if (r != t[0]) {
				if (r == n[0]) a += -200;
				else return null;
			}
			return this.ret(a, [0, i]);
		}
		let o = e.indexOf(this.pattern);
		if (o == 0) return this.ret(e.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
		let s = t.length, c = 0;
		if (o < 0) {
			for (let i = 0, a = Math.min(e.length, 200); i < a && c < s;) {
				let a = d(e, i);
				(a == t[c] || a == n[c]) && (r[c++] = i), i += me(a);
			}
			if (c < s) return null;
		}
		let l = 0, u = 0, f = !1, p = 0, m = -1, h = -1, g = /[a-z]/.test(e), _ = !0;
		for (let r = 0, c = Math.min(e.length, 200), v = 0; r < c && u < s;) {
			let c = d(e, r);
			o < 0 && (l < s && c == t[l] && (i[l++] = r), p < s && (c == t[p] || c == n[p] ? (p == 0 && (m = r), h = r + 1, p++) : p = 0));
			let y, b = c < 255 ? c >= 48 && c <= 57 || c >= 97 && c <= 122 ? 2 : +(c >= 65 && c <= 90) : (y = ee(c)) == y.toLowerCase() ? y == y.toUpperCase() ? 0 : 2 : 1;
			(!r || b == 1 && g || v == 0 && b != 0) && (t[u] == c || n[u] == c && (f = !0) ? a[u++] = r : a.length && (_ = !1)), v = b, r += me(c);
		}
		return u == s && a[0] == 0 && _ ? this.result(-100 + (f ? -200 : 0), a, e) : p == s && m == 0 ? this.ret(-200 - e.length + (h == e.length ? 0 : -100), [0, h]) : o > -1 ? this.ret(-700 - e.length, [o, o + this.pattern.length]) : p == s ? this.ret(-900 - e.length, [m, h]) : u == s ? this.result(-100 + (f ? -200 : 0) + -700 + (_ ? 0 : -1100), a, e) : t.length == 2 ? null : this.result((r[0] ? -700 : 0) - 1300, r, e);
	}
	result(e, t, n) {
		let r = [], i = 0;
		for (let e of t) {
			let t = e + (this.astral ? me(d(n, e)) : 1);
			i && r[i - 1] == e ? r[i - 1] = t : (r[i++] = e, r[i++] = t);
		}
		return this.ret(e - n.length, r);
	}
}, ca = class {
	constructor(e) {
		this.pattern = e, this.matched = [], this.score = 0, this.folded = e.toLowerCase();
	}
	match(e) {
		if (e.length < this.pattern.length) return null;
		let t = e.slice(0, this.pattern.length), n = t == this.pattern ? 0 : t.toLowerCase() == this.folded ? -200 : null;
		return n == null ? null : (this.matched = [0, t.length], this.score = n + (e.length == this.pattern.length ? 0 : -100), this);
	}
}, W = /*@__PURE__*/ l.define({ combine(e) {
	return u(e, {
		activateOnTyping: !0,
		activateOnCompletion: () => !1,
		activateOnTypingDelay: 100,
		selectOnOpen: !0,
		override: null,
		closeOnBlur: !0,
		maxRenderedOptions: 100,
		defaultKeymap: !0,
		tooltipClass: () => "",
		optionClass: () => "",
		aboveCursor: !1,
		icons: !0,
		addToOptions: [],
		positionInfo: ua,
		filterStrict: !1,
		compareCompletions: (e, t) => (e.sortText || e.label).localeCompare(t.sortText || t.label),
		interactionDelay: 75,
		updateSyncTime: 100
	}, {
		defaultKeymap: (e, t) => e && t,
		closeOnBlur: (e, t) => e && t,
		icons: (e, t) => e && t,
		tooltipClass: (e, t) => (n) => la(e(n), t(n)),
		optionClass: (e, t) => (n) => la(e(n), t(n)),
		addToOptions: (e, t) => e.concat(t),
		filterStrict: (e, t) => e || t
	});
} });
function la(e, t) {
	return e ? t ? e + " " + t : e : t;
}
function ua(e, t, n, r, i, a) {
	let o = e.textDirection == se.RTL, s = o, c = !1, l = "top", u, d, f = t.left - i.left, p = i.right - t.right, m = r.right - r.left, h = r.bottom - r.top;
	if (s && f < Math.min(m, p) ? s = !1 : !s && p < Math.min(m, f) && (s = !0), m <= (s ? f : p)) u = Math.max(i.top, Math.min(n.top, i.bottom - h)) - t.top, d = Math.min(400, s ? f : p);
	else {
		c = !0, d = Math.min(400, (o ? t.right : i.right - t.left) - 30);
		let e = i.bottom - t.bottom;
		e >= h || e > t.top ? u = n.bottom - t.top : (l = "bottom", u = t.bottom - n.top);
	}
	let g = (t.bottom - t.top) / a.offsetHeight, _ = (t.right - t.left) / a.offsetWidth;
	return {
		style: `${l}: ${u / g}px; max-width: ${d / _}px`,
		class: "cm-completionInfo-" + (c ? o ? "left-narrow" : "right-narrow" : s ? "left" : "right")
	};
}
var da = /*@__PURE__*/ c.define();
function fa(e) {
	let t = e.addToOptions.slice();
	return e.icons && t.push({
		render(e) {
			let t = document.createElement("div");
			return t.classList.add("cm-completionIcon"), e.type && t.classList.add(...e.type.split(/\s+/g).map((e) => "cm-completionIcon-" + e)), t.setAttribute("aria-hidden", "true"), t;
		},
		position: 20
	}), t.push({
		render(e, t, n, r) {
			let i = document.createElement("span");
			i.className = "cm-completionLabel";
			let a = e.displayLabel || e.label, o = 0;
			for (let e = 0; e < r.length;) {
				let t = r[e++], n = r[e++];
				t > o && i.appendChild(document.createTextNode(a.slice(o, t)));
				let s = i.appendChild(document.createElement("span"));
				s.appendChild(document.createTextNode(a.slice(t, n))), s.className = "cm-completionMatchedText", o = n;
			}
			return o < a.length && i.appendChild(document.createTextNode(a.slice(o))), i;
		},
		position: 50
	}, {
		render(e) {
			if (!e.detail) return null;
			let t = document.createElement("span");
			return t.className = "cm-completionDetail", t.textContent = e.detail, t;
		},
		position: 80
	}), t.sort((e, t) => e.position - t.position).map((e) => e.render);
}
function pa(e, t, n) {
	if (e <= n) return {
		from: 0,
		to: e
	};
	if (t < 0 && (t = 0), t <= e >> 1) {
		let e = Math.floor(t / n);
		return {
			from: e * n,
			to: (e + 1) * n
		};
	}
	let r = Math.ceil((e - t) / n);
	return {
		from: e - r * n,
		to: e - (r - 1) * n
	};
}
var ma = class {
	constructor(e, t, n) {
		this.view = e, this.stateField = t, this.applyCompletion = n, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
			read: () => this.measureInfo(),
			write: (e) => this.placeInfo(e),
			key: this
		}, this.space = null, this.currentClass = "";
		let r = e.state.field(t), { options: i, selected: a } = r.open, o = e.state.facet(W);
		this.optionContent = fa(o), this.optionClass = o.optionClass, this.tooltipClass = o.tooltipClass, this.range = pa(i.length, a, o.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(e.state), this.dom.addEventListener("mousedown", (n) => {
			let { options: r } = e.state.field(t).open;
			for (let t = n.target, i; t && t != this.dom; t = t.parentNode) if (t.nodeName == "LI" && (i = /-(\d+)$/.exec(t.id)) && +i[1] < r.length) {
				this.applyCompletion(e, r[+i[1]]), n.preventDefault();
				return;
			}
			if (n.target == this.list) {
				let t = this.list.classList.contains("cm-completionListIncompleteTop") && n.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && n.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
				t != null && (e.dispatch({ effects: da.of(t) }), n.preventDefault());
			}
		}), this.dom.addEventListener("focusout", (t) => {
			let n = e.state.field(this.stateField, !1);
			n && n.tooltip && e.state.facet(W).closeOnBlur && t.relatedTarget != e.contentDOM && e.dispatch({ effects: oa.of(null) });
		}), this.showOptions(i, r.id);
	}
	mount() {
		this.updateSel();
	}
	showOptions(e, t) {
		this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(e, t, this.range)), this.list.addEventListener("scroll", () => {
			this.info && this.view.requestMeasure(this.placeInfoReq);
		});
	}
	update(e) {
		let t = e.state.field(this.stateField), n = e.startState.field(this.stateField);
		if (this.updateTooltipClass(e.state), t != n) {
			let { options: r, selected: i, disabled: a } = t.open;
			n.open && n.open.options == r || (this.range = pa(r.length, i, e.state.facet(W).maxRenderedOptions), this.showOptions(r, t.id)), this.updateSel(), a != n.open?.disabled && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!a);
		}
	}
	updateTooltipClass(e) {
		let t = this.tooltipClass(e);
		if (t != this.currentClass) {
			for (let e of this.currentClass.split(" ")) e && this.dom.classList.remove(e);
			for (let e of t.split(" ")) e && this.dom.classList.add(e);
			this.currentClass = t;
		}
	}
	positioned(e) {
		this.space = e, this.info && this.view.requestMeasure(this.placeInfoReq);
	}
	updateSel() {
		let e = this.view.state.field(this.stateField), t = e.open;
		(t.selected > -1 && t.selected < this.range.from || t.selected >= this.range.to) && (this.range = pa(t.options.length, t.selected, this.view.state.facet(W).maxRenderedOptions), this.showOptions(t.options, e.id));
		let n = this.updateSelectedOption(t.selected);
		if (n) {
			this.destroyInfo();
			let { completion: i } = t.options[t.selected], { info: a } = i;
			if (!a) return;
			let o = typeof a == "string" ? document.createTextNode(a) : a(i);
			if (!o) return;
			"then" in o ? o.then((t) => {
				t && this.view.state.field(this.stateField, !1) == e && this.addInfoPane(t, i);
			}).catch((e) => r(this.view.state, e, "completion info")) : (this.addInfoPane(o, i), n.setAttribute("aria-describedby", this.info.id));
		}
	}
	addInfoPane(e, t) {
		this.destroyInfo();
		let n = this.info = document.createElement("div");
		if (n.className = "cm-tooltip cm-completionInfo", n.id = "cm-completionInfo-" + Math.floor(Math.random() * 65535).toString(16), e.nodeType != null) n.appendChild(e), this.infoDestroy = null;
		else {
			let { dom: t, destroy: r } = e;
			n.appendChild(t), this.infoDestroy = r || null;
		}
		this.dom.appendChild(n), this.view.requestMeasure(this.placeInfoReq);
	}
	updateSelectedOption(e) {
		let t = null;
		for (let n = this.list.firstChild, r = this.range.from; n; n = n.nextSibling, r++) n.nodeName != "LI" || !n.id ? r-- : r == e ? n.hasAttribute("aria-selected") || (n.setAttribute("aria-selected", "true"), t = n) : n.hasAttribute("aria-selected") && (n.removeAttribute("aria-selected"), n.removeAttribute("aria-describedby"));
		return t && ga(this.list, t), t;
	}
	measureInfo() {
		let e = this.dom.querySelector("[aria-selected]");
		if (!e || !this.info) return null;
		let t = this.dom.getBoundingClientRect(), n = this.info.getBoundingClientRect(), r = e.getBoundingClientRect(), i = this.space;
		if (!i) {
			let e = this.dom.ownerDocument.documentElement;
			i = {
				left: 0,
				top: 0,
				right: e.clientWidth,
				bottom: e.clientHeight
			};
		}
		return r.top > Math.min(i.bottom, t.bottom) - 10 || r.bottom < Math.max(i.top, t.top) + 10 ? null : this.view.state.facet(W).positionInfo(this.view, t, r, n, i, this.dom);
	}
	placeInfo(e) {
		this.info && (e ? (e.style && (this.info.style.cssText = e.style), this.info.className = "cm-tooltip cm-completionInfo " + (e.class || "")) : this.info.style.cssText = "top: -1e6px");
	}
	createListBox(e, t, n) {
		let r = document.createElement("ul");
		r.id = t, r.setAttribute("role", "listbox"), r.setAttribute("aria-expanded", "true"), r.setAttribute("aria-label", this.view.state.phrase("Completions")), r.addEventListener("mousedown", (e) => {
			e.target == r && e.preventDefault();
		});
		let i = null;
		for (let a = n.from; a < n.to; a++) {
			let { completion: o, match: s } = e[a], { section: c } = o;
			if (c) {
				let e = typeof c == "string" ? c : c.name;
				if (e != i && (a > n.from || n.from == 0)) {
					if (i = e, typeof c != "string" && c.header) r.appendChild(c.header(c));
					else {
						let t = r.appendChild(document.createElement("completion-section"));
						t.textContent = e;
					}
				}
			}
			let l = r.appendChild(document.createElement("li"));
			l.id = t + "-" + a, l.setAttribute("role", "option");
			let u = this.optionClass(o);
			u && (l.className = u);
			for (let e of this.optionContent) {
				let t = e(o, this.view.state, this.view, s);
				t && l.appendChild(t);
			}
		}
		return n.from && r.classList.add("cm-completionListIncompleteTop"), n.to < e.length && r.classList.add("cm-completionListIncompleteBottom"), r;
	}
	destroyInfo() {
		this.info &&= (this.infoDestroy && this.infoDestroy(), this.info.remove(), null);
	}
	destroy() {
		this.destroyInfo();
	}
};
function ha(e, t) {
	return (n) => new ma(n, e, t);
}
function ga(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect(), i = n.height / e.offsetHeight;
	r.top < n.top ? e.scrollTop -= (n.top - r.top) / i : r.bottom > n.bottom && (e.scrollTop += (r.bottom - n.bottom) / i);
}
function _a(e) {
	return (e.boost || 0) * 100 + (e.apply ? 10 : 0) + (e.info ? 5 : 0) + +!!e.type;
}
function va(e, t) {
	let n = [], r = null, i = null, a = (e) => {
		n.push(e);
		let { section: t } = e.completion;
		if (t) {
			r ||= [];
			let e = typeof t == "string" ? t : t.name;
			r.some((t) => t.name == e) || r.push(typeof t == "string" ? { name: e } : t);
		}
	}, o = t.facet(W);
	for (let r of e) if (r.hasResult()) {
		let e = r.result.getMatch;
		if (r.result.filter === !1) for (let t of r.result.options) a(new Qi(t, r.source, e ? e(t) : [], 1e9 - n.length));
		else {
			let n = t.sliceDoc(r.from, r.to), s, c = o.filterStrict ? new ca(n) : new sa(n);
			for (let t of r.result.options) if (s = c.match(t.label)) {
				let n = t.displayLabel ? e ? e(t, s.matched) : [] : s.matched, o = s.score + (t.boost || 0);
				if (a(new Qi(t, r.source, n, o)), typeof t.section == "object" && t.section.rank === "dynamic") {
					let { name: e } = t.section;
					i ||= Object.create(null), i[e] = Math.max(o, i[e] || -1e9);
				}
			}
		}
	}
	if (r) {
		let e = Object.create(null), t = 0, a = (e, t) => (e.rank === "dynamic" && t.rank === "dynamic" ? i[t.name] - i[e.name] : 0) || (typeof e.rank == "number" ? e.rank : 1e9) - (typeof t.rank == "number" ? t.rank : 1e9) || (e.name < t.name ? -1 : 1);
		for (let n of r.sort(a)) t -= 1e5, e[n.name] = t;
		for (let t of n) {
			let { section: n } = t.completion;
			n && (t.score += e[typeof n == "string" ? n : n.name]);
		}
	}
	let s = [], c = null, l = o.compareCompletions;
	for (let e of n.sort((e, t) => t.score - e.score || l(e.completion, t.completion))) {
		let t = e.completion;
		!c || c.label != t.label || c.detail != t.detail || c.type != null && t.type != null && c.type != t.type || c.apply != t.apply || c.boost != t.boost ? s.push(e) : _a(e.completion) > _a(c) && (s[s.length - 1] = e), c = e.completion;
	}
	return s;
}
var ya = class e {
	constructor(e, t, n, r, i, a) {
		this.options = e, this.attrs = t, this.tooltip = n, this.timestamp = r, this.selected = i, this.disabled = a;
	}
	setSelected(t, n) {
		return t == this.selected || t >= this.options.length ? this : new e(this.options, wa(n, t), this.tooltip, this.timestamp, t, this.disabled);
	}
	static build(t, n, r, i, a, o) {
		if (i && !o && t.some((e) => e.isPending)) return i.setDisabled();
		let s = va(t, n);
		if (!s.length) return i && t.some((e) => e.isPending) ? i.setDisabled() : null;
		let c = n.facet(W).selectOnOpen ? 0 : -1;
		if (i && i.selected != c && i.selected != -1) {
			let e = i.options[i.selected].completion;
			for (let t = 0; t < s.length; t++) if (s[t].completion == e) {
				c = t;
				break;
			}
		}
		return new e(s, wa(r, c), {
			pos: t.reduce((e, t) => t.hasResult() ? Math.min(e, t.from) : e, 1e8),
			create: Ma,
			above: a.aboveCursor
		}, i ? i.timestamp : Date.now(), c, !1);
	}
	map(t) {
		return new e(this.options, this.attrs, {
			...this.tooltip,
			pos: t.mapPos(this.tooltip.pos)
		}, this.timestamp, this.selected, this.disabled);
	}
	setDisabled() {
		return new e(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0);
	}
}, ba = class e {
	constructor(e, t, n) {
		this.active = e, this.id = t, this.open = n;
	}
	static start() {
		return new e(Ta, "cm-ac-" + Math.floor(Math.random() * 2e6).toString(36), null);
	}
	update(t) {
		let { state: n } = t, r = n.facet(W), i = (r.override || n.languageDataAt("autocomplete", $i(n)).map(ia)).map((e) => (this.active.find((t) => t.source == e) || new Da(e, +!!this.active.some((e) => e.state != 0))).update(t, r));
		i.length == this.active.length && i.every((e, t) => e == this.active[t]) && (i = this.active);
		let a = this.open, o = t.effects.some((e) => e.is(Aa));
		a && t.docChanged && (a = a.map(t.changes)), t.selection || i.some((e) => e.hasResult() && t.changes.touchesRange(e.from, e.to)) || !xa(i, this.active) || o ? a = ya.build(i, n, this.id, a, r, o) : a && a.disabled && !i.some((e) => e.isPending) && (a = null), !a && i.every((e) => !e.isPending) && i.some((e) => e.hasResult()) && (i = i.map((e) => e.hasResult() ? new Da(e.source, 0) : e));
		for (let e of t.effects) e.is(da) && (a &&= a.setSelected(e.value, this.id));
		return i == this.active && a == this.open ? this : new e(i, this.id, a);
	}
	get tooltip() {
		return this.open ? this.open.tooltip : null;
	}
	get attrs() {
		return this.open ? this.open.attrs : this.active.length ? Sa : Ca;
	}
};
function xa(e, t) {
	if (e == t) return !0;
	for (let n = 0, r = 0;;) {
		for (; n < e.length && !e[n].hasResult();) n++;
		for (; r < t.length && !t[r].hasResult();) r++;
		let i = n == e.length, a = r == t.length;
		if (i || a) return i == a;
		if (e[n++].result != t[r++].result) return !1;
	}
}
var Sa = { "aria-autocomplete": "list" }, Ca = {};
function wa(e, t) {
	let n = {
		"aria-autocomplete": "list",
		"aria-haspopup": "listbox",
		"aria-controls": e
	};
	return t > -1 && (n["aria-activedescendant"] = e + "-" + t), n;
}
var Ta = [];
function Ea(e, t) {
	if (e.isUserEvent("input.complete")) {
		let n = e.annotation(ta);
		if (n && t.activateOnCompletion(n)) return 12;
	}
	let n = e.isUserEvent("input.type");
	return n && t.activateOnTyping ? 5 : n ? 1 : e.isUserEvent("delete.backward") ? 2 : e.selection ? 8 : e.docChanged ? 16 : 0;
}
var Da = class e {
	constructor(e, t, n = !1) {
		this.source = e, this.state = t, this.explicit = n;
	}
	hasResult() {
		return !1;
	}
	get isPending() {
		return this.state == 1;
	}
	update(t, n) {
		let r = Ea(t, n), i = this;
		(r & 8 || r & 16 && this.touches(t)) && (i = new e(i.source, 0)), r & 4 && i.state == 0 && (i = new e(this.source, 1)), i = i.updateFor(t, r);
		for (let n of t.effects) if (n.is(aa)) i = new e(i.source, 1, n.value);
		else if (n.is(oa)) i = new e(i.source, 0);
		else if (n.is(Aa)) for (let e of n.value) e.source == i.source && (i = e);
		return i;
	}
	updateFor(e, t) {
		return this.map(e.changes);
	}
	map(e) {
		return this;
	}
	touches(e) {
		return e.changes.touchesRange($i(e.state));
	}
}, Oa = class e extends Da {
	constructor(e, t, n, r, i, a) {
		super(e, 3, t), this.limit = n, this.result = r, this.from = i, this.to = a;
	}
	hasResult() {
		return !0;
	}
	updateFor(t, n) {
		if (!(n & 3)) return this.map(t.changes);
		let r = this.result;
		r.map && !t.changes.empty && (r = r.map(r, t.changes));
		let i = t.changes.mapPos(this.from), a = t.changes.mapPos(this.to, 1), o = $i(t.state);
		if (o > a || !r || n & 2 && ($i(t.startState) == this.from || o < this.limit)) return new Da(this.source, n & 4 ? 1 : 0);
		let s = t.changes.mapPos(this.limit);
		return ka(r.validFor, t.state, i, a) ? new e(this.source, this.explicit, s, r, i, a) : r.update && (r = r.update(r, i, a, new qi(t.state, o, !1))) ? new e(this.source, this.explicit, s, r, r.from, r.to ?? $i(t.state)) : new Da(this.source, 1, this.explicit);
	}
	map(t) {
		if (t.empty) return this;
		let n = this.result.map ? this.result.map(this.result, t) : this.result;
		return n ? new e(this.source, this.explicit, t.mapPos(this.limit), n, t.mapPos(this.from), t.mapPos(this.to, 1)) : new Da(this.source, 0);
	}
	touches(e) {
		return e.changes.touchesRange(this.from, this.to);
	}
};
function ka(e, t, n, r) {
	if (!e) return !1;
	let i = t.sliceDoc(n, r);
	return typeof e == "function" ? e(i, n, r, t) : ea(e, !0).test(i);
}
var Aa = /*@__PURE__*/ c.define({ map(e, t) {
	return e.map((e) => e.map(t));
} }), G = /*@__PURE__*/ b.define({
	create() {
		return ba.start();
	},
	update(e, t) {
		return e.update(t);
	},
	provide: (e) => [h.from(e, (e) => e.tooltip), T.contentAttributes.from(e, (e) => e.attrs)]
});
function ja(e, t) {
	let n = t.completion.apply || t.completion.label, r = e.state.field(G).active.find((e) => e.source == t.source);
	return r instanceof Oa && (typeof n == "string" ? e.dispatch({
		...na(e.state, n, r.from, r.to),
		annotations: ta.of(t.completion)
	}) : n(e, t.completion, r.from, r.to), !0);
}
var Ma = /*@__PURE__*/ ha(G, ja);
function Na(e, t = "option") {
	return (n) => {
		let r = n.state.field(G, !1);
		if (!r || !r.open || r.open.disabled || Date.now() - r.open.timestamp < n.state.facet(W).interactionDelay) return !1;
		let i = 1, a;
		t == "page" && (a = oe(n, r.open.tooltip)) && (i = Math.max(2, Math.floor(a.dom.offsetHeight / a.dom.querySelector("li").offsetHeight) - 1));
		let { length: o } = r.open.options, s = r.open.selected > -1 ? r.open.selected + i * (e ? 1 : -1) : e ? 0 : o - 1;
		return s < 0 ? s = t == "page" ? 0 : o - 1 : s >= o && (s = t == "page" ? o - 1 : 0), n.dispatch({ effects: da.of(s) }), !0;
	};
}
var Pa = (e) => {
	let t = e.state.field(G, !1);
	return e.state.readOnly || !t || !t.open || t.open.selected < 0 || t.open.disabled || Date.now() - t.open.timestamp < e.state.facet(W).interactionDelay ? !1 : ja(e, t.open.options[t.open.selected]);
}, Fa = (e) => e.state.field(G, !1) ? (e.dispatch({ effects: aa.of(!0) }), !0) : !1, Ia = (e) => {
	let t = e.state.field(G, !1);
	return !t || !t.active.some((e) => e.state != 0) ? !1 : (e.dispatch({ effects: oa.of(null) }), !0);
}, La = class {
	constructor(e, t) {
		this.active = e, this.context = t, this.time = Date.now(), this.updates = [], this.done = void 0;
	}
}, Ra = 50, za = 1e3, Ba = /*@__PURE__*/ he.fromClass(class {
	constructor(e) {
		this.view = e, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
		for (let t of e.state.field(G).active) t.isPending && this.startQuery(t);
	}
	update(e) {
		let t = e.state.field(G), n = e.state.facet(W);
		if (!e.selectionSet && !e.docChanged && e.startState.field(G) == t) return;
		let i = e.transactions.some((e) => {
			let t = Ea(e, n);
			return t & 8 || (e.selection || e.docChanged) && !(t & 3);
		});
		for (let t = 0; t < this.running.length; t++) {
			let n = this.running[t];
			if (i || n.context.abortOnDocChange && e.docChanged || n.updates.length + e.transactions.length > Ra && Date.now() - n.time > za) {
				for (let e of n.context.abortListeners) try {
					e();
				} catch (e) {
					r(this.view.state, e);
				}
				n.context.abortListeners = null, this.running.splice(t--, 1);
			} else n.updates.push(...e.transactions);
		}
		this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), e.transactions.some((e) => e.effects.some((e) => e.is(aa))) && (this.pendingStart = !0);
		let a = this.pendingStart ? 50 : n.activateOnTypingDelay;
		if (this.debounceUpdate = t.active.some((e) => e.isPending && !this.running.some((t) => t.active.source == e.source)) ? setTimeout(() => this.startUpdate(), a) : -1, this.composing != 0) for (let t of e.transactions) t.isUserEvent("input.type") ? this.composing = 2 : this.composing == 2 && t.selection && (this.composing = 3);
	}
	startUpdate() {
		this.debounceUpdate = -1, this.pendingStart = !1;
		let { state: e } = this.view, t = e.field(G);
		for (let e of t.active) e.isPending && !this.running.some((t) => t.active.source == e.source) && this.startQuery(e);
		this.running.length && t.open && t.open.disabled && (this.debounceAccept = setTimeout(() => this.accept(), this.view.state.facet(W).updateSyncTime));
	}
	startQuery(e) {
		let { state: t } = this.view, n = new qi(t, $i(t), e.explicit, this.view), i = new La(e, n);
		this.running.push(i), Promise.resolve(e.source(n)).then((e) => {
			i.context.aborted || (i.done = e || null, this.scheduleAccept());
		}, (e) => {
			this.view.dispatch({ effects: oa.of(null) }), r(this.view.state, e);
		});
	}
	scheduleAccept() {
		this.running.every((e) => e.done !== void 0) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout(() => this.accept(), this.view.state.facet(W).updateSyncTime));
	}
	accept() {
		this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
		let e = [], t = this.view.state.facet(W), n = this.view.state.field(G);
		for (let r = 0; r < this.running.length; r++) {
			let i = this.running[r];
			if (i.done === void 0) continue;
			if (this.running.splice(r--, 1), i.done) {
				let n = $i(i.updates.length ? i.updates[0].startState : this.view.state), r = Math.min(n, i.done.from + +!i.active.explicit), a = new Oa(i.active.source, i.active.explicit, r, i.done, i.done.from, i.done.to ?? n);
				for (let e of i.updates) a = a.update(e, t);
				if (a.hasResult()) {
					e.push(a);
					continue;
				}
			}
			let a = n.active.find((e) => e.source == i.active.source);
			if (a && a.isPending) {
				if (i.done == null) {
					let n = new Da(i.active.source, 0);
					for (let e of i.updates) n = n.update(e, t);
					n.isPending || e.push(n);
				} else this.startQuery(a);
			}
		}
		(e.length || n.open && n.open.disabled) && this.view.dispatch({ effects: Aa.of(e) });
	}
}, { eventHandlers: {
	blur(e) {
		let t = this.view.state.field(G, !1);
		if (t && t.tooltip && this.view.state.facet(W).closeOnBlur) {
			let n = t.open && oe(this.view, t.open.tooltip);
			n && n.dom.contains(e.relatedTarget) || setTimeout(() => this.view.dispatch({ effects: oa.of(null) }), 10);
		}
	},
	compositionstart() {
		this.composing = 1;
	},
	compositionend() {
		this.composing == 3 && setTimeout(() => this.view.dispatch({ effects: aa.of(!1) }), 20), this.composing = 0;
	}
} }), Va = typeof navigator == "object" && /*@__PURE__*/ /Win/.test(navigator.platform), Ha = /*@__PURE__*/ _.highest(/*@__PURE__*/ T.domEventHandlers({ keydown(e, t) {
	let n = t.state.field(G, !1);
	if (!n || !n.open || n.open.disabled || n.open.selected < 0 || !e.key || e.key.length > 1 || e.ctrlKey && !(Va && e.altKey) || e.metaKey) return !1;
	let r = n.open.options[n.open.selected], i = n.active.find((e) => e.source == r.source), a = r.completion.commitCharacters || i.result.commitCharacters;
	return a && a.indexOf(e.key) > -1 && ja(t, r), !1;
} })), Ua = /*@__PURE__*/ T.baseTheme({
	".cm-tooltip.cm-tooltip-autocomplete": { "& > ul": {
		fontFamily: "monospace",
		whiteSpace: "nowrap",
		overflow: "hidden auto",
		maxWidth_fallback: "700px",
		maxWidth: "min(700px, 95vw)",
		minWidth: "250px",
		maxHeight: "10em",
		height: "100%",
		listStyle: "none",
		margin: 0,
		padding: 0,
		"& > li, & > completion-section": {
			padding: "1px 3px",
			lineHeight: 1.2
		},
		"& > li": {
			overflowX: "hidden",
			textOverflow: "ellipsis",
			cursor: "pointer"
		},
		"& > completion-section": {
			display: "list-item",
			borderBottom: "1px solid silver",
			paddingLeft: "0.5em",
			opacity: .7
		}
	} },
	"&light .cm-tooltip-autocomplete ul li[aria-selected]": {
		background: "#17c",
		color: "white"
	},
	"&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]": { background: "#777" },
	"&dark .cm-tooltip-autocomplete ul li[aria-selected]": {
		background: "#347",
		color: "white"
	},
	"&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]": { background: "#444" },
	".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after": {
		content: "\"···\"",
		opacity: .5,
		display: "block",
		textAlign: "center",
		cursor: "pointer"
	},
	".cm-tooltip.cm-completionInfo": {
		position: "absolute",
		padding: "3px 9px",
		width: "max-content",
		maxWidth: "400px",
		boxSizing: "border-box",
		whiteSpace: "pre-line"
	},
	".cm-completionInfo.cm-completionInfo-left": { right: "100%" },
	".cm-completionInfo.cm-completionInfo-right": { left: "100%" },
	".cm-completionInfo.cm-completionInfo-left-narrow": { right: "30px" },
	".cm-completionInfo.cm-completionInfo-right-narrow": { left: "30px" },
	"&light .cm-snippetField": { backgroundColor: "#00000022" },
	"&dark .cm-snippetField": { backgroundColor: "#ffffff22" },
	".cm-snippetFieldPosition": {
		verticalAlign: "text-top",
		width: 0,
		height: "1.15em",
		display: "inline-block",
		margin: "0 -0.7px -.7em",
		borderLeft: "1.4px dotted #888"
	},
	".cm-completionMatchedText": { textDecoration: "underline" },
	".cm-completionDetail": {
		marginLeft: "0.5em",
		fontStyle: "italic"
	},
	".cm-completionIcon": {
		fontSize: "90%",
		width: ".8em",
		display: "inline-block",
		textAlign: "center",
		paddingRight: ".6em",
		opacity: "0.6",
		boxSizing: "content-box"
	},
	".cm-completionIcon-function, .cm-completionIcon-method": { "&:after": { content: "'ƒ'" } },
	".cm-completionIcon-class": { "&:after": { content: "'○'" } },
	".cm-completionIcon-interface": { "&:after": { content: "'◌'" } },
	".cm-completionIcon-variable": { "&:after": { content: "'𝑥'" } },
	".cm-completionIcon-constant": { "&:after": { content: "'𝐶'" } },
	".cm-completionIcon-type": { "&:after": { content: "'𝑡'" } },
	".cm-completionIcon-enum": { "&:after": { content: "'∪'" } },
	".cm-completionIcon-property": { "&:after": { content: "'□'" } },
	".cm-completionIcon-keyword": { "&:after": { content: "'🔑︎'" } },
	".cm-completionIcon-namespace": { "&:after": { content: "'▢'" } },
	".cm-completionIcon-text": { "&:after": {
		content: "'abc'",
		fontSize: "50%",
		verticalAlign: "middle"
	} }
}), Wa = class {
	constructor(e, t, n, r) {
		this.field = e, this.line = t, this.from = n, this.to = r;
	}
}, Ga = class e {
	constructor(e, t, n) {
		this.field = e, this.from = t, this.to = n;
	}
	map(t) {
		let n = t.mapPos(this.from, -1, f.TrackDel), r = t.mapPos(this.to, 1, f.TrackDel);
		return n == null || r == null ? null : new e(this.field, n, r);
	}
}, Ka = class e {
	constructor(e, t) {
		this.lines = e, this.fieldPositions = t;
	}
	instantiate(e, t) {
		let n = [], r = [t], i = e.doc.lineAt(t), a = /^\s*/.exec(i.text)[0];
		for (let i of this.lines) {
			if (n.length) {
				let n = a, o = /^\t*/.exec(i)[0].length;
				for (let t = 0; t < o; t++) n += e.facet(gn);
				r.push(t + n.length - o), i = n + i.slice(o);
			}
			n.push(i), t += i.length + 1;
		}
		return {
			text: n,
			ranges: this.fieldPositions.map((e) => new Ga(e.field, r[e.line] + e.from, r[e.line] + e.to))
		};
	}
	static parse(t) {
		let n = [], r = [], i = [], a;
		for (let e of t.split(/\r\n?|\n/)) {
			for (; a = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(e);) {
				let t = a[1] ? +a[1] : null, o = a[2] || a[3] || "", s = -1;
				t === 0 && (t = 1e9);
				let c = o.replace(/\\[{}]/g, (e) => e[1]);
				for (let e = 0; e < n.length; e++) (t == null ? c && n[e].name == c : n[e].seq == t) && (s = e);
				if (s < 0) {
					let e = 0;
					for (; e < n.length && (t == null || n[e].seq != null && n[e].seq < t);) e++;
					n.splice(e, 0, {
						seq: t,
						name: c
					}), s = e;
					for (let e of i) e.field >= s && e.field++;
				}
				for (let e of i) if (e.line == r.length && e.from > a.index) {
					let t = a[2] ? 3 + (a[1] || "").length : 2;
					e.from -= t, e.to -= t;
				}
				i.push(new Wa(s, r.length, a.index, a.index + c.length)), e = e.slice(0, a.index) + o + e.slice(a.index + a[0].length);
			}
			e = e.replace(/\\([{}])/g, (e, t, n) => {
				for (let e of i) e.line == r.length && e.from > n && (e.from--, e.to--);
				return t;
			}), r.push(e);
		}
		return new e(r, i);
	}
}, qa = /*@__PURE__*/ O.widget({ widget: /*@__PURE__*/ new class extends E {
	toDOM() {
		let e = document.createElement("span");
		return e.className = "cm-snippetFieldPosition", e;
	}
	ignoreEvent() {
		return !1;
	}
}() }), Ja = /*@__PURE__*/ O.mark({ class: "cm-snippetField" }), Ya = class e {
	constructor(e, t) {
		this.ranges = e, this.active = t, this.deco = O.set(e.map((e) => (e.from == e.to ? qa : Ja).range(e.from, e.to)), !0);
	}
	map(t) {
		let n = [];
		for (let e of this.ranges) {
			let r = e.map(t);
			if (!r) return null;
			n.push(r);
		}
		return new e(n, this.active);
	}
	selectionInsideField(e) {
		return e.ranges.every((e) => this.ranges.some((t) => t.field == this.active && t.from <= e.from && t.to >= e.to));
	}
}, Xa = /*@__PURE__*/ c.define({ map(e, t) {
	return e && e.map(t);
} }), Za = /*@__PURE__*/ c.define(), Qa = /*@__PURE__*/ b.define({
	create() {
		return null;
	},
	update(e, t) {
		for (let n of t.effects) {
			if (n.is(Xa)) return n.value;
			if (n.is(Za) && e) return new Ya(e.ranges, n.value);
		}
		return e && t.docChanged && (e = e.map(t.changes)), e && t.selection && !e.selectionInsideField(t.selection) && (e = null), e;
	},
	provide: (e) => T.decorations.from(e, (e) => e ? e.deco : O.none)
});
function $a(e, t) {
	return g.create(e.filter((e) => e.field == t).map((e) => g.range(e.from, e.to)));
}
function eo(e) {
	let t = Ka.parse(e);
	return (e, n, r, i) => {
		let { text: a, ranges: o } = t.instantiate(e.state, r), { main: l } = e.state.selection, u = {
			changes: {
				from: r,
				to: i == l.from ? l.to : i,
				insert: S.of(a)
			},
			scrollIntoView: !0,
			annotations: n ? [ta.of(n), s.userEvent.of("input.complete")] : void 0
		};
		if (o.length && (u.selection = $a(o, 0)), o.some((e) => e.field > 0)) {
			let t = new Ya(o, 0), n = u.effects = [Xa.of(t)];
			e.state.field(Qa, !1) === void 0 && n.push(c.appendConfig.of([
				Qa,
				io,
				oo,
				Ua
			]));
		}
		e.dispatch(e.state.update(u));
	};
}
function to(e) {
	return ({ state: t, dispatch: n }) => {
		let r = t.field(Qa, !1);
		if (!r || e < 0 && r.active == 0) return !1;
		let i = r.active + e, a = e > 0 && !r.ranges.some((t) => t.field == i + e);
		return n(t.update({
			selection: $a(r.ranges, i),
			effects: Xa.of(a ? null : new Ya(r.ranges, i)),
			scrollIntoView: !0
		})), !0;
	};
}
var no = [{
	key: "Tab",
	run: /* @__PURE__ */ to(1),
	shift: /* @__PURE__ */ to(-1)
}, {
	key: "Escape",
	run: ({ state: e, dispatch: t }) => e.field(Qa, !1) ? (t(e.update({ effects: Xa.of(null) })), !0) : !1
}], ro = /*@__PURE__*/ l.define({ combine(e) {
	return e.length ? e[0] : no;
} }), io = /*@__PURE__*/ _.highest(/*@__PURE__*/ be.compute([ro], (e) => e.facet(ro)));
function ao(e, t) {
	return {
		...t,
		apply: eo(e)
	};
}
var oo = /*@__PURE__*/ T.domEventHandlers({ mousedown(e, t) {
	let n = t.state.field(Qa, !1), r;
	if (!n || (r = t.posAtCoords({
		x: e.clientX,
		y: e.clientY
	})) == null) return !1;
	let i = n.ranges.find((e) => e.from <= r && e.to >= r);
	return !i || i.field == n.active ? !1 : (t.dispatch({
		selection: $a(n.ranges, i.field),
		effects: Xa.of(n.ranges.some((e) => e.field > i.field) ? new Ya(n.ranges, i.field) : null),
		scrollIntoView: !0
	}), !0);
} }), so = {
	brackets: [
		"(",
		"[",
		"{",
		"'",
		"\""
	],
	before: ")]}:;>",
	stringPrefixes: []
}, co = /*@__PURE__*/ c.define({ map(e, t) {
	return t.mapPos(e, -1, f.TrackAfter) ?? void 0;
} }), lo = /*@__PURE__*/ new class extends x {}();
lo.startSide = 1, lo.endSide = -1;
var uo = /*@__PURE__*/ b.define({
	create() {
		return Se.empty;
	},
	update(e, t) {
		if (e = e.map(t.changes), t.selection) {
			let n = t.state.doc.lineAt(t.selection.main.head);
			e = e.update({ filter: (e) => e >= n.from && e <= n.to });
		}
		for (let n of t.effects) n.is(co) && (e = e.update({ add: [lo.range(n.value, n.value + 1)] }));
		return e;
	}
});
function fo() {
	return [_o, uo];
}
var po = "()[]{}<>«»»«［］｛｝";
function mo(e) {
	for (let t = 0; t < 16; t += 2) if (po.charCodeAt(t) == e) return po.charAt(t + 1);
	return ee(e < 128 ? e : e + 1);
}
function ho(e, t) {
	return e.languageDataAt("closeBrackets", t)[0] || so;
}
var go = typeof navigator == "object" && /*@__PURE__*/ /Android\b/.test(navigator.userAgent), _o = /*@__PURE__*/ T.inputHandler.of((e, t, n, r) => {
	if ((go ? e.composing : e.compositionStarted) || e.state.readOnly) return !1;
	let i = e.state.selection.main;
	if (r.length > 2 || r.length == 2 && me(d(r, 0)) == 1 || t != i.from || n != i.to) return !1;
	let a = yo(e.state, r);
	return a ? (e.dispatch(a), !0) : !1;
}), vo = [{
	key: "Backspace",
	run: ({ state: e, dispatch: t }) => {
		if (e.readOnly) return !1;
		let n = ho(e, e.selection.main.head).brackets || so.brackets, r = null, i = e.changeByRange((t) => {
			if (t.empty) {
				let r = So(e.doc, t.head);
				for (let i of n) if (i == r && xo(e.doc, t.head) == mo(d(i, 0))) return {
					changes: {
						from: t.head - i.length,
						to: t.head + i.length
					},
					range: g.cursor(t.head - i.length)
				};
			}
			return { range: r = t };
		});
		return r || t(e.update(i, {
			scrollIntoView: !0,
			userEvent: "delete.backward"
		})), !r;
	}
}];
function yo(e, t) {
	let n = ho(e, e.selection.main.head), r = n.brackets || so.brackets;
	for (let i of r) {
		let a = mo(d(i, 0));
		if (t == i) return a == i ? To(e, i, r.indexOf(i + i + i) > -1, n) : Co(e, i, a, n.before || so.before);
		if (t == a && bo(e, e.selection.main.from)) return wo(e, i, a);
	}
	return null;
}
function bo(e, t) {
	let n = !1;
	return e.field(uo).between(0, e.doc.length, (e) => {
		e == t && (n = !0);
	}), n;
}
function xo(e, t) {
	let n = e.sliceString(t, t + 2);
	return n.slice(0, me(d(n, 0)));
}
function So(e, t) {
	let n = e.sliceString(t - 2, t);
	return me(d(n, 0)) == n.length ? n : n.slice(1);
}
function Co(e, t, n, r) {
	let i = null, a = e.changeByRange((a) => {
		if (!a.empty) return {
			changes: [{
				insert: t,
				from: a.from
			}, {
				insert: n,
				from: a.to
			}],
			effects: co.of(a.to + t.length),
			range: g.range(a.anchor + t.length, a.head + t.length)
		};
		let o = xo(e.doc, a.head);
		return !o || /\s/.test(o) || r.indexOf(o) > -1 ? {
			changes: {
				insert: t + n,
				from: a.head
			},
			effects: co.of(a.head + t.length),
			range: g.cursor(a.head + t.length)
		} : { range: i = a };
	});
	return i ? null : e.update(a, {
		scrollIntoView: !0,
		userEvent: "input.type"
	});
}
function wo(e, t, n) {
	let r = null, i = e.changeByRange((t) => t.empty && xo(e.doc, t.head) == n ? {
		changes: {
			from: t.head,
			to: t.head + n.length,
			insert: n
		},
		range: g.cursor(t.head + n.length)
	} : r = { range: t });
	return r ? null : e.update(i, {
		scrollIntoView: !0,
		userEvent: "input.type"
	});
}
function To(e, t, n, r) {
	let i = r.stringPrefixes || so.stringPrefixes, a = null, o = e.changeByRange((r) => {
		if (!r.empty) return {
			changes: [{
				insert: t,
				from: r.from
			}, {
				insert: t,
				from: r.to
			}],
			effects: co.of(r.to + t.length),
			range: g.range(r.anchor + t.length, r.head + t.length)
		};
		let o = r.head, s = xo(e.doc, o), c;
		if (s == t) {
			if (Eo(e, o)) return {
				changes: {
					insert: t + t,
					from: o
				},
				effects: co.of(o + t.length),
				range: g.cursor(o + t.length)
			};
			if (bo(e, o)) {
				let r = n && e.sliceDoc(o, o + t.length * 3) == t + t + t ? t + t + t : t;
				return {
					changes: {
						from: o,
						to: o + r.length,
						insert: r
					},
					range: g.cursor(o + r.length)
				};
			}
		} else if (n && e.sliceDoc(o - 2 * t.length, o) == t + t && (c = Oo(e, o - 2 * t.length, i)) > -1 && Eo(e, c)) return {
			changes: {
				insert: t + t + t + t,
				from: o
			},
			effects: co.of(o + t.length),
			range: g.cursor(o + t.length)
		};
		else if (e.charCategorizer(o)(s) != m.Word && Oo(e, o, i) > -1 && !Do(e, o, t, i)) return {
			changes: {
				insert: t + t,
				from: o
			},
			effects: co.of(o + t.length),
			range: g.cursor(o + t.length)
		};
		return { range: a = r };
	});
	return a ? null : e.update(o, {
		scrollIntoView: !0,
		userEvent: "input.type"
	});
}
function Eo(e, t) {
	let n = R(e).resolveInner(t + 1);
	return n.parent && n.from == t;
}
function Do(e, t, n, r) {
	let i = R(e).resolveInner(t, -1), a = r.reduce((e, t) => Math.max(e, t.length), 0);
	for (let o = 0; o < 5; o++) {
		let o = e.sliceDoc(i.from, Math.min(i.to, i.from + n.length + a)), s = o.indexOf(n);
		if (!s || s > -1 && r.indexOf(o.slice(0, s)) > -1) {
			let t = i.firstChild;
			for (; t && t.from == i.from && t.to - t.from > n.length + s;) {
				if (e.sliceDoc(t.to - n.length, t.to) == n) return !1;
				t = t.firstChild;
			}
			return !0;
		}
		let c = i.to == t && i.parent;
		if (!c) break;
		i = c;
	}
	return !1;
}
function Oo(e, t, n) {
	let r = e.charCategorizer(t);
	if (r(e.sliceDoc(t - 1, t)) != m.Word) return t;
	for (let i of n) {
		let n = t - i.length;
		if (e.sliceDoc(n, t) == i && r(e.sliceDoc(n - 1, n)) != m.Word) return n;
	}
	return -1;
}
function ko(e = {}) {
	return [
		Ha,
		G,
		W.of(e),
		Ba,
		jo,
		Ua
	];
}
var Ao = [
	{
		key: "Ctrl-Space",
		run: Fa
	},
	{
		mac: "Alt-`",
		run: Fa
	},
	{
		mac: "Alt-i",
		run: Fa
	},
	{
		key: "Escape",
		run: Ia
	},
	{
		key: "ArrowDown",
		run: /*@__PURE__*/ Na(!0)
	},
	{
		key: "ArrowUp",
		run: /*@__PURE__*/ Na(!1)
	},
	{
		key: "PageDown",
		run: /*@__PURE__*/ Na(!0, "page")
	},
	{
		key: "PageUp",
		run: /*@__PURE__*/ Na(!1, "page")
	},
	{
		key: "Enter",
		run: Pa
	}
], jo = /*@__PURE__*/ _.highest(/*@__PURE__*/ be.computeN([W], (e) => e.facet(W).defaultKeymap ? [Ao] : [])), Mo = (e) => {
	let { state: t } = e, n = t.doc.lineAt(t.selection.main.from), r = Lo(e.state, n.from);
	return r.line ? Po(e) : r.block ? Io(e) : !1;
};
function No(e, t) {
	return ({ state: n, dispatch: r }) => {
		if (n.readOnly) return !1;
		let i = e(t, n);
		return i ? (r(n.update(i)), !0) : !1;
	};
}
var Po = /*@__PURE__*/ No(Ho, 0), Fo = /*@__PURE__*/ No(Vo, 0), Io = /*@__PURE__*/ No((e, t) => Vo(e, t, Bo(t)), 0);
function Lo(e, t) {
	let n = e.languageDataAt("commentTokens", t, 1);
	return n.length ? n[0] : {};
}
var Ro = 50;
function zo(e, { open: t, close: n }, r, i) {
	let a = e.sliceDoc(r - Ro, r), o = e.sliceDoc(i, i + Ro), s = /\s*$/.exec(a)[0].length, c = /^\s*/.exec(o)[0].length, l = a.length - s;
	if (a.slice(l - t.length, l) == t && o.slice(c, c + n.length) == n) return {
		open: {
			pos: r - s,
			margin: s && 1
		},
		close: {
			pos: i + c,
			margin: c && 1
		}
	};
	let u, d;
	i - r <= 100 ? u = d = e.sliceDoc(r, i) : (u = e.sliceDoc(r, r + Ro), d = e.sliceDoc(i - Ro, i));
	let f = /^\s*/.exec(u)[0].length, p = /\s*$/.exec(d)[0].length, m = d.length - p - n.length;
	return u.slice(f, f + t.length) == t && d.slice(m, m + n.length) == n ? {
		open: {
			pos: r + f + t.length,
			margin: +!!/\s/.test(u.charAt(f + t.length))
		},
		close: {
			pos: i - p - n.length,
			margin: +!!/\s/.test(d.charAt(m - 1))
		}
	} : null;
}
function Bo(e) {
	let t = [];
	for (let n of e.selection.ranges) {
		let r = e.doc.lineAt(n.from), i = n.to <= r.to ? r : e.doc.lineAt(n.to);
		i.from > r.from && i.from == n.to && (i = n.to == r.to + 1 ? r : e.doc.lineAt(n.to - 1));
		let a = t.length - 1;
		a >= 0 && t[a].to > r.from ? t[a].to = i.to : t.push({
			from: r.from + /^\s*/.exec(r.text)[0].length,
			to: i.to
		});
	}
	return t;
}
function Vo(e, t, n = t.selection.ranges) {
	let r = n.map((e) => Lo(t, e.from).block);
	if (!r.every((e) => e)) return null;
	let i = n.map((e, n) => zo(t, r[n], e.from, e.to));
	if (e != 2 && !i.every((e) => e)) return { changes: t.changes(n.map((e, t) => i[t] ? [] : [{
		from: e.from,
		insert: r[t].open + " "
	}, {
		from: e.to,
		insert: " " + r[t].close
	}])) };
	if (e != 1 && i.some((e) => e)) {
		let e = [];
		for (let t = 0, n; t < i.length; t++) if (n = i[t]) {
			let i = r[t], { open: a, close: o } = n;
			e.push({
				from: a.pos - i.open.length,
				to: a.pos + a.margin
			}, {
				from: o.pos - o.margin,
				to: o.pos + i.close.length
			});
		}
		return { changes: e };
	}
	return null;
}
function Ho(e, t, n = t.selection.ranges) {
	let r = [], i = -1;
	e: for (let { from: e, to: a } of n) {
		let n = r.length, o = 1e9, s;
		for (let n = e; n <= a;) {
			let c = t.doc.lineAt(n);
			if (s == null && (s = Lo(t, c.from).line, !s)) continue e;
			if (c.from > i && (e == a || a > c.from)) {
				i = c.from;
				let e = /^\s*/.exec(c.text)[0].length, t = e == c.length, n = c.text.slice(e, e + s.length) == s ? e : -1;
				e < c.text.length && e < o && (o = e), r.push({
					line: c,
					comment: n,
					token: s,
					indent: e,
					empty: t,
					single: !1
				});
			}
			n = c.to + 1;
		}
		if (o < 1e9) for (let e = n; e < r.length; e++) r[e].indent < r[e].line.text.length && (r[e].indent = o);
		r.length == n + 1 && (r[n].single = !0);
	}
	if (e != 2 && r.some((e) => e.comment < 0 && (!e.empty || e.single))) {
		let e = [];
		for (let { line: t, token: n, indent: i, empty: a, single: o } of r) (o || !a) && e.push({
			from: t.from + i,
			insert: n + " "
		});
		let n = t.changes(e);
		return {
			changes: n,
			selection: t.selection.map(n, 1)
		};
	}
	if (e != 1 && r.some((e) => e.comment >= 0)) {
		let e = [];
		for (let { line: t, comment: n, token: i } of r) if (n >= 0) {
			let r = t.from + n, a = r + i.length;
			t.text[a - t.from] == " " && a++, e.push({
				from: r,
				to: a
			});
		}
		return { changes: e };
	}
	return null;
}
var Uo = /*@__PURE__*/ t.define(), Wo = /*@__PURE__*/ t.define(), Go = /*@__PURE__*/ l.define(), Ko = /*@__PURE__*/ l.define({ combine(e) {
	return u(e, {
		minDepth: 100,
		newGroupDelay: 500,
		joinToEvent: (e, t) => t
	}, {
		minDepth: Math.max,
		newGroupDelay: Math.min,
		joinToEvent: (e, t) => (n, r) => e(n, r) || t(n, r)
	});
} }), qo = /*@__PURE__*/ b.define({
	create() {
		return ds.empty;
	},
	update(e, t) {
		let n = t.state.facet(Ko), r = t.annotation(Uo);
		if (r) {
			let i = es.fromTransaction(t, r.selection), a = r.side, o = a == 0 ? e.undone : e.done;
			return o = i ? ts(o, o.length, n.minDepth, i) : os(o, t.startState.selection), new ds(a == 0 ? r.rest : o, a == 0 ? o : r.rest);
		}
		let i = t.annotation(Wo);
		if ((i == "full" || i == "before") && (e = e.isolate()), t.annotation(s.addToHistory) === !1) return t.changes.empty ? e : e.addMapping(t.changes.desc);
		let a = es.fromTransaction(t), o = t.annotation(s.time), c = t.annotation(s.userEvent);
		return a ? e = e.addChanges(a, o, c, n, t) : t.selection && (e = e.addSelection(t.startState.selection, o, c, n.newGroupDelay)), (i == "full" || i == "after") && (e = e.isolate()), e;
	},
	toJSON(e) {
		return {
			done: e.done.map((e) => e.toJSON()),
			undone: e.undone.map((e) => e.toJSON())
		};
	},
	fromJSON(e) {
		return new ds(e.done.map(es.fromJSON), e.undone.map(es.fromJSON));
	}
});
function Jo(e = {}) {
	return [
		qo,
		Ko.of(e),
		T.domEventHandlers({ beforeinput(e, t) {
			let n = e.inputType == "historyUndo" ? Xo : e.inputType == "historyRedo" ? Zo : null;
			return n ? (e.preventDefault(), n(t)) : !1;
		} })
	];
}
function Yo(e, t) {
	return function({ state: n, dispatch: r }) {
		if (!t && n.readOnly) return !1;
		let i = n.field(qo, !1);
		if (!i) return !1;
		let a = i.pop(e, n, t);
		return a ? (r(a), !0) : !1;
	};
}
var Xo = /*@__PURE__*/ Yo(0, !1), Zo = /*@__PURE__*/ Yo(1, !1), Qo = /*@__PURE__*/ Yo(0, !0), $o = /*@__PURE__*/ Yo(1, !0), es = class e {
	constructor(e, t, n, r, i) {
		this.changes = e, this.effects = t, this.mapped = n, this.startSelection = r, this.selectionsAfter = i;
	}
	setSelAfter(t) {
		return new e(this.changes, this.effects, this.mapped, this.startSelection, t);
	}
	toJSON() {
		return {
			changes: this.changes?.toJSON(),
			mapped: this.mapped?.toJSON(),
			startSelection: this.startSelection?.toJSON(),
			selectionsAfter: this.selectionsAfter.map((e) => e.toJSON())
		};
	}
	static fromJSON(t) {
		return new e(t.changes && p.fromJSON(t.changes), [], t.mapped && ce.fromJSON(t.mapped), t.startSelection && g.fromJSON(t.startSelection), t.selectionsAfter.map(g.fromJSON));
	}
	static fromTransaction(t, n) {
		let r = K;
		for (let e of t.startState.facet(Go)) {
			let n = e(t);
			n.length && (r = r.concat(n));
		}
		return !r.length && t.changes.empty ? null : new e(t.changes.invert(t.startState.doc), r, void 0, n || t.startState.selection, K);
	}
	static selection(t) {
		return new e(void 0, K, void 0, void 0, t);
	}
};
function ts(e, t, n, r) {
	let i = t + 1 > n + 20 ? t - n - 1 : 0, a = e.slice(i, t);
	return a.push(r), a;
}
function ns(e, t) {
	let n = [], r = !1;
	return e.iterChangedRanges((e, t) => n.push(e, t)), t.iterChangedRanges((e, t, i, a) => {
		for (let e = 0; e < n.length;) {
			let t = n[e++], o = n[e++];
			a >= t && i <= o && (r = !0);
		}
	}), r;
}
function rs(e, t) {
	return e.ranges.length == t.ranges.length && e.ranges.filter((e, n) => e.empty != t.ranges[n].empty).length === 0;
}
function is(e, t) {
	return e.length ? t.length ? e.concat(t) : e : t;
}
var K = [], as = 200;
function os(e, t) {
	if (e.length) {
		let n = e[e.length - 1], r = n.selectionsAfter.slice(Math.max(0, n.selectionsAfter.length - as));
		return r.length && r[r.length - 1].eq(t) ? e : (r.push(t), ts(e, e.length - 1, 1e9, n.setSelAfter(r)));
	}
	return [es.selection([t])];
}
function ss(e) {
	let t = e[e.length - 1], n = e.slice();
	return n[e.length - 1] = t.setSelAfter(t.selectionsAfter.slice(0, t.selectionsAfter.length - 1)), n;
}
function cs(e, t) {
	if (!e.length) return e;
	let n = e.length, r = K;
	for (; n;) {
		let i = ls(e[n - 1], t, r);
		if (i.changes && !i.changes.empty || i.effects.length) {
			let t = e.slice(0, n);
			return t[n - 1] = i, t;
		}
		t = i.mapped, n--, r = i.selectionsAfter;
	}
	return r.length ? [es.selection(r)] : K;
}
function ls(e, t, n) {
	let r = is(e.selectionsAfter.length ? e.selectionsAfter.map((e) => e.map(t)) : K, n);
	if (!e.changes) return es.selection(r);
	let i = e.changes.map(t), a = t.mapDesc(e.changes, !0), o = e.mapped ? e.mapped.composeDesc(a) : a;
	return new es(i, c.mapEffects(e.effects, t), o, e.startSelection.map(a), r);
}
var us = /^(input\.type|delete)($|\.)/, ds = class e {
	constructor(e, t, n = 0, r = void 0) {
		this.done = e, this.undone = t, this.prevTime = n, this.prevUserEvent = r;
	}
	isolate() {
		return this.prevTime ? new e(this.done, this.undone) : this;
	}
	addChanges(t, n, r, i, a) {
		let o = this.done, s = o[o.length - 1];
		return o = s && s.changes && !s.changes.empty && t.changes && (!r || us.test(r)) && (!s.selectionsAfter.length && n - this.prevTime < i.newGroupDelay && i.joinToEvent(a, ns(s.changes, t.changes)) || r == "input.type.compose") ? ts(o, o.length - 1, i.minDepth, new es(t.changes.compose(s.changes), is(c.mapEffects(t.effects, s.changes), s.effects), s.mapped, s.startSelection, K)) : ts(o, o.length, i.minDepth, t), new e(o, K, n, r);
	}
	addSelection(t, n, r, i) {
		let a = this.done.length ? this.done[this.done.length - 1].selectionsAfter : K;
		return a.length > 0 && n - this.prevTime < i && r == this.prevUserEvent && r && /^select($|\.)/.test(r) && rs(a[a.length - 1], t) ? this : new e(os(this.done, t), this.undone, n, r);
	}
	addMapping(t) {
		return new e(cs(this.done, t), cs(this.undone, t), this.prevTime, this.prevUserEvent);
	}
	pop(e, t, n) {
		let r = e == 0 ? this.done : this.undone;
		if (r.length == 0) return null;
		let i = r[r.length - 1], a = i.selectionsAfter[0] || (i.startSelection ? i.startSelection.map(i.changes.invertedDesc, 1) : t.selection);
		if (n && i.selectionsAfter.length) return t.update({
			selection: i.selectionsAfter[i.selectionsAfter.length - 1],
			annotations: Uo.of({
				side: e,
				rest: ss(r),
				selection: a
			}),
			userEvent: e == 0 ? "select.undo" : "select.redo",
			scrollIntoView: !0
		});
		if (i.changes) {
			let n = r.length == 1 ? K : r.slice(0, r.length - 1);
			return i.mapped && (n = cs(n, i.mapped)), t.update({
				changes: i.changes,
				selection: i.startSelection,
				effects: i.effects,
				annotations: Uo.of({
					side: e,
					rest: n,
					selection: a
				}),
				filter: !1,
				userEvent: e == 0 ? "undo" : "redo",
				scrollIntoView: !0
			});
		}
		return null;
	}
};
ds.empty = /*@__PURE__*/ new ds(K, K);
var fs = [
	{
		key: "Mod-z",
		run: Xo,
		preventDefault: !0
	},
	{
		key: "Mod-y",
		mac: "Mod-Shift-z",
		run: Zo,
		preventDefault: !0
	},
	{
		linux: "Ctrl-Shift-z",
		run: Zo,
		preventDefault: !0
	},
	{
		key: "Mod-u",
		run: Qo,
		preventDefault: !0
	},
	{
		key: "Alt-u",
		mac: "Mod-Shift-u",
		run: $o,
		preventDefault: !0
	}
];
function ps(e, t) {
	return g.create(e.ranges.map(t), e.mainIndex);
}
function q(e, t) {
	return e.update({
		selection: t,
		scrollIntoView: !0,
		userEvent: "select"
	});
}
function J({ state: e, dispatch: t }, n) {
	let r = ps(e.selection, n);
	return !r.eq(e.selection, !0) && (t(q(e, r)), !0);
}
function ms(e, t) {
	return g.cursor(t ? e.to : e.from);
}
function hs(e, t) {
	return J(e, (n) => n.empty ? e.moveByChar(n, t) : ms(n, t));
}
function Y(e) {
	return e.textDirectionAt(e.state.selection.main.head) == se.LTR;
}
var gs = (e) => hs(e, !Y(e)), _s = (e) => hs(e, Y(e));
function vs(e, t) {
	return J(e, (n) => n.empty ? e.moveByGroup(n, t) : ms(n, t));
}
var ys = (e) => vs(e, !Y(e)), bs = (e) => vs(e, Y(e));
typeof Intl < "u" && Intl.Segmenter;
function xs(e, t, n) {
	if (t.type.prop(n)) return !0;
	let r = t.to - t.from;
	return r && (r > 2 || /[^\s,.;:]/.test(e.sliceDoc(t.from, t.to))) || t.firstChild;
}
function Ss(e, t, n) {
	let r = R(e).resolveInner(t.head), i = n ? V.closedBy : V.openedBy;
	for (let a = t.head;;) {
		let t = n ? r.childAfter(a) : r.childBefore(a);
		if (!t) break;
		xs(e, t, i) ? r = t : a = n ? t.to : t.from;
	}
	let a = r.type.prop(i), o, s;
	return s = a && (o = n ? Mr(e, r.from, 1) : Mr(e, r.to, -1)) && o.matched ? n ? o.end.to : o.end.from : n ? r.to : r.from, g.cursor(s, n ? -1 : 1);
}
var Cs = (e) => J(e, (t) => Ss(e.state, t, !Y(e))), ws = (e) => J(e, (t) => Ss(e.state, t, Y(e)));
function Ts(e, t) {
	return J(e, (n) => {
		if (!n.empty) return ms(n, t);
		let r = e.moveVertically(n, t);
		return r.head == n.head ? e.moveToLineBoundary(n, t) : r;
	});
}
var Es = (e) => Ts(e, !1), Ds = (e) => Ts(e, !0);
function Os(e) {
	let t = e.scrollDOM.clientHeight < e.scrollDOM.scrollHeight - 2, n = 0, r = 0, i;
	if (t) {
		for (let t of e.state.facet(T.scrollMargins)) {
			let i = t(e);
			i?.top && (n = Math.max(i?.top, n)), i?.bottom && (r = Math.max(i?.bottom, r));
		}
		i = e.scrollDOM.clientHeight - n - r;
	} else i = (e.dom.ownerDocument.defaultView || window).innerHeight;
	return {
		marginTop: n,
		marginBottom: r,
		selfScroll: t,
		height: Math.max(e.defaultLineHeight, i - 5)
	};
}
function ks(e, t) {
	let n = Os(e), { state: r } = e, i = ps(r.selection, (r) => r.empty ? e.moveVertically(r, t, n.height) : ms(r, t));
	if (i.eq(r.selection)) return !1;
	let a;
	if (n.selfScroll) {
		let t = e.coordsAtPos(r.selection.main.head), o = e.scrollDOM.getBoundingClientRect(), s = o.top + n.marginTop, c = o.bottom - n.marginBottom;
		t && t.top > s && t.bottom < c && (a = T.scrollIntoView(i.main.head, {
			y: "start",
			yMargin: t.top - s
		}));
	}
	return e.dispatch(q(r, i), { effects: a }), !0;
}
var As = (e) => ks(e, !1), js = (e) => ks(e, !0);
function Ms(e, t, n) {
	let r = e.lineBlockAt(t.head), i = e.moveToLineBoundary(t, n);
	if (i.head == t.head && i.head != (n ? r.to : r.from) && (i = e.moveToLineBoundary(t, n, !1)), !n && i.head == r.from && r.length) {
		let n = /^\s*/.exec(e.state.sliceDoc(r.from, Math.min(r.from + 100, r.to)))[0].length;
		n && t.head != r.from + n && (i = g.cursor(r.from + n));
	}
	return i;
}
var Ns = (e) => J(e, (t) => Ms(e, t, !0)), Ps = (e) => J(e, (t) => Ms(e, t, !1)), Fs = (e) => J(e, (t) => Ms(e, t, !Y(e))), Is = (e) => J(e, (t) => Ms(e, t, Y(e))), Ls = (e) => J(e, (t) => e.moveToLineBoundary(t, !1, !1)), Rs = (e) => J(e, (t) => e.moveToLineBoundary(t, !0, !1));
function zs(e, t, n) {
	let r = !1, i = ps(e.selection, (t) => {
		let i = Mr(e, t.head, -1) || Mr(e, t.head, 1) || t.head > 0 && Mr(e, t.head - 1, 1) || t.head < e.doc.length && Mr(e, t.head + 1, -1);
		if (!i || !i.end) return t;
		r = !0;
		let a = i.start.from == t.head ? i.end.to : i.end.from;
		return n ? g.range(t.anchor, a) : g.cursor(a);
	});
	return r ? (t(q(e, i)), !0) : !1;
}
var Bs = ({ state: e, dispatch: t }) => zs(e, t, !1);
function X(e, t, n) {
	let r = ps(e.state.selection, (e) => {
		e.undirectional && e.head >= e.anchor != t && (e = g.range(e.head, e.anchor));
		let r = n(e);
		return g.range(e.anchor, r.head, r.goalColumn, r.bidiLevel || void 0, r.assoc);
	});
	return !r.eq(e.state.selection) && (e.dispatch(q(e.state, r)), !0);
}
function Vs(e, t) {
	return X(e, t, (n) => e.moveByChar(n, t));
}
var Hs = (e) => Vs(e, !Y(e)), Us = (e) => Vs(e, Y(e));
function Ws(e, t) {
	return X(e, t, (n) => e.moveByGroup(n, t));
}
var Gs = (e) => Ws(e, !Y(e)), Ks = (e) => Ws(e, Y(e)), qs = (e) => {
	let t = !Y(e);
	return X(e, t, (n) => Ss(e.state, n, t));
}, Js = (e) => {
	let t = Y(e);
	return X(e, t, (n) => Ss(e.state, n, t));
};
function Ys(e, t) {
	return X(e, t, (n) => e.moveVertically(n, t));
}
var Xs = (e) => Ys(e, !1), Zs = (e) => Ys(e, !0);
function Qs(e, t) {
	return X(e, t, (n) => e.moveVertically(n, t, Os(e).height));
}
var $s = (e) => Qs(e, !1), ec = (e) => Qs(e, !0), tc = (e) => X(e, !0, (t) => Ms(e, t, !0)), nc = (e) => X(e, !1, (t) => Ms(e, t, !1)), rc = (e) => {
	let t = !Y(e);
	return X(e, t, (n) => Ms(e, n, t));
}, ic = (e) => {
	let t = Y(e);
	return X(e, t, (n) => Ms(e, n, t));
}, ac = (e) => X(e, !1, (t) => g.cursor(e.lineBlockAt(t.head).from)), oc = (e) => X(e, !0, (t) => g.cursor(e.lineBlockAt(t.head).to)), sc = ({ state: e, dispatch: t }) => (t(q(e, { anchor: 0 })), !0), cc = ({ state: e, dispatch: t }) => (t(q(e, { anchor: e.doc.length })), !0), lc = ({ state: e, dispatch: t }) => (t(q(e, {
	anchor: e.selection.main.anchor,
	head: 0
})), !0), uc = ({ state: e, dispatch: t }) => (t(q(e, {
	anchor: e.selection.main.anchor,
	head: e.doc.length
})), !0), dc = ({ state: e, dispatch: t }) => (t(e.update({
	selection: {
		anchor: 0,
		head: e.doc.length
	},
	userEvent: "select"
})), !0), fc = ({ state: e, dispatch: t }) => {
	let n = jc(e).map(({ from: t, to: n }) => g.undirectionalRange(t, Math.min(n + 1, e.doc.length)));
	return t(e.update({
		selection: g.create(n),
		userEvent: "select"
	})), !0;
}, pc = ({ state: e, dispatch: t }) => {
	let n = ps(e.selection, (t) => {
		let n = R(e), r = n.resolveStack(t.from, 1);
		if (t.empty) {
			let e = n.resolveStack(t.from, -1);
			e.node.from >= r.node.from && e.node.to <= r.node.to && (r = e);
		}
		for (let e = r; e; e = e.next) {
			let { node: n } = e;
			if ((n.from < t.from && n.to >= t.to || n.to > t.to && n.from <= t.from) && e.next) return g.undirectionalRange(n.from, n.to);
		}
		return t;
	});
	return !n.eq(e.selection) && (t(q(e, n)), !0);
};
function mc(e, t) {
	let { state: n } = e, r = n.selection, i = n.selection.ranges.slice();
	for (let r of n.selection.ranges) {
		let a = n.doc.lineAt(r.head);
		if (t ? a.to < e.state.doc.length : a.from > 0) for (let n = r;;) {
			let r = e.moveVertically(n, t);
			if (r.head < a.from || r.head > a.to) {
				i.some((e) => e.head == r.head) || i.push(r);
				break;
			}
			if (r.head == n.head) break;
			n = r;
		}
	}
	return i.length != r.ranges.length && (e.dispatch(q(n, g.create(i, i.length - 1))), !0);
}
var hc = (e) => mc(e, !1), gc = (e) => mc(e, !0), _c = ({ state: e, dispatch: t }) => {
	let n = e.selection, r = null;
	return n.ranges.length > 1 ? r = g.create([n.main]) : n.main.empty || (r = g.create([g.cursor(n.main.head)])), r ? (t(q(e, r)), !0) : !1;
};
function vc(e, t) {
	if (e.state.readOnly) return !1;
	let n = "delete.selection", { state: r } = e, i = r.changeByRange((r) => {
		let { from: i, to: a } = r;
		if (i == a) {
			let o = t(r);
			o < i ? (n = "delete.backward", o = yc(e, o, !1)) : o > i && (n = "delete.forward", o = yc(e, o, !0)), i = Math.min(i, o), a = Math.max(a, o);
		} else i = yc(e, i, !1), a = yc(e, a, !0);
		return i == a ? { range: r } : {
			changes: {
				from: i,
				to: a
			},
			range: g.cursor(i, i < r.head ? -1 : 1)
		};
	});
	return !i.changes.empty && (e.dispatch(r.update(i, {
		scrollIntoView: !0,
		userEvent: n,
		effects: n == "delete.selection" ? T.announce.of(r.phrase("Selection deleted")) : void 0
	})), !0);
}
function yc(e, t, n) {
	if (e instanceof T) for (let r of e.state.facet(T.atomicRanges).map((t) => t(e))) r.between(t, t, (e, r) => {
		e < t && r > t && (t = n ? r : e);
	});
	return t;
}
var bc = (e, t, n) => vc(e, (r) => {
	let i = r.from, { state: a } = e, o = a.doc.lineAt(i), s, c;
	if (n && !t && i > o.from && i < o.from + 200 && !/[^ \t]/.test(s = o.text.slice(0, i - o.from))) {
		if (s[s.length - 1] == "	") return i - 1;
		let e = w(s, a.tabSize) % _n(a) || _n(a);
		for (let t = 0; t < e && s[s.length - 1 - t] == " "; t++) i--;
		c = i;
	} else c = C(o.text, i - o.from, t, t) + o.from, c == i && o.number != (t ? a.doc.lines : 1) ? c += t ? 1 : -1 : !t && /[\ufe00-\ufe0f]/.test(o.text.slice(c - o.from, i - o.from)) && (c = C(o.text, c - o.from, !1, !1) + o.from);
	return c;
}), xc = (e) => bc(e, !1, !0), Sc = (e) => bc(e, !0, !1), Cc = (e, t) => vc(e, (n) => {
	let r = n.head, { state: i } = e, a = i.doc.lineAt(r), o = i.charCategorizer(r);
	for (let e = null;;) {
		if (r == (t ? a.to : a.from)) {
			r == n.head && a.number != (t ? i.doc.lines : 1) && (r += t ? 1 : -1);
			break;
		}
		let s = C(a.text, r - a.from, t) + a.from, c = a.text.slice(Math.min(r, s) - a.from, Math.max(r, s) - a.from), l = o(c);
		if (e != null && l != e) break;
		(c != " " || r != n.head) && (e = l), r = s;
	}
	return r;
}), wc = (e) => Cc(e, !1), Tc = (e) => Cc(e, !0), Ec = (e) => vc(e, (t) => {
	let n = e.lineBlockAt(t.head).to;
	return t.head < n ? n : Math.min(e.state.doc.length, t.head + 1);
}), Dc = (e) => vc(e, (t) => {
	let n = e.moveToLineBoundary(t, !1).head;
	return t.head > n ? n : Math.max(0, t.head - 1);
}), Oc = (e) => vc(e, (t) => {
	let n = e.moveToLineBoundary(t, !0).head;
	return t.head < n ? n : Math.min(e.state.doc.length, t.head + 1);
}), kc = ({ state: e, dispatch: t }) => {
	if (e.readOnly) return !1;
	let n = e.changeByRange((e) => ({
		changes: {
			from: e.from,
			to: e.to,
			insert: S.of(["", ""])
		},
		range: g.cursor(e.from)
	}));
	return t(e.update(n, {
		scrollIntoView: !0,
		userEvent: "input"
	})), !0;
}, Ac = ({ state: e, dispatch: t }) => {
	if (e.readOnly) return !1;
	let n = e.changeByRange((t) => {
		if (!t.empty || t.from == 0 || t.from == e.doc.length) return { range: t };
		let n = t.from, r = e.doc.lineAt(n), i = n == r.from ? n - 1 : C(r.text, n - r.from, !1) + r.from, a = n == r.to ? n + 1 : C(r.text, n - r.from, !0) + r.from;
		return {
			changes: {
				from: i,
				to: a,
				insert: e.doc.slice(n, a).append(e.doc.slice(i, n))
			},
			range: g.cursor(a)
		};
	});
	return !n.changes.empty && (t(e.update(n, {
		scrollIntoView: !0,
		userEvent: "move.character"
	})), !0);
};
function jc(e) {
	let t = [], n = -1;
	for (let r of e.selection.ranges) {
		let i = e.doc.lineAt(r.from), a = e.doc.lineAt(r.to);
		if (!r.empty && r.to == a.from && (a = e.doc.lineAt(r.to - 1)), n >= i.number) {
			let e = t[t.length - 1];
			e.to = a.to, e.ranges.push(r);
		} else t.push({
			from: i.from,
			to: a.to,
			ranges: [r]
		});
		n = a.number + 1;
	}
	return t;
}
function Mc(e, t, n) {
	if (e.readOnly) return !1;
	let r = [], i = [];
	for (let t of jc(e)) {
		if (n ? t.to == e.doc.length : t.from == 0) continue;
		let a = e.doc.lineAt(n ? t.to + 1 : t.from - 1), o = a.length + 1;
		if (n) {
			r.push({
				from: t.to,
				to: a.to
			}, {
				from: t.from,
				insert: a.text + e.lineBreak
			});
			for (let n of t.ranges) i.push(g.range(Math.min(e.doc.length, n.anchor + o), Math.min(e.doc.length, n.head + o)));
		} else {
			r.push({
				from: a.from,
				to: t.from
			}, {
				from: t.to,
				insert: e.lineBreak + a.text
			});
			for (let e of t.ranges) i.push(g.range(e.anchor - o, e.head - o));
		}
	}
	return r.length ? (t(e.update({
		changes: r,
		scrollIntoView: !0,
		selection: g.create(i, e.selection.mainIndex),
		userEvent: "move.line"
	})), !0) : !1;
}
var Nc = ({ state: e, dispatch: t }) => Mc(e, t, !1), Pc = ({ state: e, dispatch: t }) => Mc(e, t, !0);
function Fc(e, t, n) {
	if (e.readOnly) return !1;
	let r = [];
	for (let t of jc(e)) n ? r.push({
		from: t.from,
		insert: e.doc.slice(t.from, t.to) + e.lineBreak
	}) : r.push({
		from: t.to,
		insert: e.lineBreak + e.doc.slice(t.from, t.to)
	});
	let i = e.changes(r);
	return t(e.update({
		changes: i,
		selection: e.selection.map(i, n ? 1 : -1),
		scrollIntoView: !0,
		userEvent: "input.copyline"
	})), !0;
}
var Ic = ({ state: e, dispatch: t }) => Fc(e, t, !1), Lc = ({ state: e, dispatch: t }) => Fc(e, t, !0), Rc = (e) => {
	if (e.state.readOnly) return !1;
	let { state: t } = e, n = t.changes(jc(t).map(({ from: e, to: n }) => (e > 0 ? e-- : n < t.doc.length && n++, {
		from: e,
		to: n
	}))), r = ps(t.selection, (t) => {
		let n;
		if (e.lineWrapping) {
			let r = e.lineBlockAt(t.head), i = e.coordsAtPos(t.head, t.assoc || 1);
			i && (n = r.bottom + e.documentTop - i.bottom + e.defaultLineHeight / 2);
		}
		return e.moveVertically(t, !0, n);
	}).map(n);
	return e.dispatch({
		changes: n,
		selection: r,
		scrollIntoView: !0,
		userEvent: "delete.line"
	}), !0;
};
function zc(e, t) {
	if (/\(\)|\[\]|\{\}/.test(e.sliceDoc(t - 1, t + 1))) return {
		from: t,
		to: t
	};
	let n = R(e).resolveInner(t), r = n.childBefore(t), i = n.childAfter(t), a;
	return r && i && r.to <= t && i.from >= t && (a = r.type.prop(V.closedBy)) && a.indexOf(i.name) > -1 && e.doc.lineAt(r.to).from == e.doc.lineAt(i.from).from && !/\S/.test(e.sliceDoc(r.to, i.from)) ? {
		from: r.to,
		to: i.from
	} : null;
}
var Bc = /*@__PURE__*/ Hc(!1), Vc = /*@__PURE__*/ Hc(!0);
function Hc(e) {
	return ({ state: t, dispatch: n }) => {
		if (t.readOnly) return !1;
		let r = t.changeByRange((n) => {
			let { from: r, to: i } = n, a = t.doc.lineAt(r), o = !e && r == i && zc(t, r);
			e && (r = i = (i <= a.to ? a : t.doc.lineAt(i)).to);
			let s = new bn(t, {
				simulateBreak: r,
				simulateDoubleBreak: !!o
			}), c = yn(s, r);
			for (c ??= w(/^\s*/.exec(t.doc.lineAt(r).text)[0], t.tabSize); i < a.to && /\s/.test(a.text[i - a.from]);) i++;
			o ? {from: r, to: i} = o : r > a.from && r < a.from + 100 && !/\S/.test(a.text.slice(0, r)) && (r = a.from);
			let l = ["", vn(t, c)];
			return o && l.push(vn(t, s.lineIndent(a.from, -1))), {
				changes: {
					from: r,
					to: i,
					insert: S.of(l)
				},
				range: g.cursor(r + 1 + l[1].length)
			};
		});
		return n(t.update(r, {
			scrollIntoView: !0,
			userEvent: "input"
		})), !0;
	};
}
function Uc(e, t) {
	let n = -1;
	return e.changeByRange((r) => {
		let i = [];
		for (let a = r.from; a <= r.to;) {
			let o = e.doc.lineAt(a);
			o.number > n && (r.empty || r.to > o.from) && (t(o, i, r), n = o.number), a = o.to + 1;
		}
		let a = e.changes(i);
		return {
			changes: i,
			range: g.range(a.mapPos(r.anchor, 1), a.mapPos(r.head, 1))
		};
	});
}
var Wc = ({ state: e, dispatch: t }) => {
	if (e.readOnly) return !1;
	let n = Object.create(null), r = new bn(e, { overrideIndentation: (e) => n[e] ?? -1 }), i = Uc(e, (t, i, a) => {
		let o = yn(r, t.from);
		if (o == null) return;
		/\S/.test(t.text) || (o = 0);
		let s = /^\s*/.exec(t.text)[0], c = vn(e, o);
		(s != c || a.from < t.from + s.length) && (n[t.from] = o, i.push({
			from: t.from,
			to: t.from + s.length,
			insert: c
		}));
	});
	return i.changes.empty || t(e.update(i, { userEvent: "indent" })), !0;
}, Gc = ({ state: e, dispatch: t }) => !e.readOnly && (t(e.update(Uc(e, (t, n) => {
	n.push({
		from: t.from,
		insert: e.facet(gn)
	});
}), { userEvent: "input.indent" })), !0), Kc = ({ state: e, dispatch: t }) => !e.readOnly && (t(e.update(Uc(e, (t, n) => {
	let r = /^\s*/.exec(t.text)[0];
	if (!r) return;
	let i = w(r, e.tabSize), a = 0, o = vn(e, Math.max(0, i - _n(e)));
	for (; a < r.length && a < o.length && r.charCodeAt(a) == o.charCodeAt(a);) a++;
	n.push({
		from: t.from + a,
		to: t.from + r.length,
		insert: o.slice(a)
	});
}), { userEvent: "delete.dedent" })), !0), qc = (e) => (e.setTabFocusMode(), !0), Jc = [
	{
		key: "Ctrl-b",
		run: gs,
		shift: Hs,
		preventDefault: !0
	},
	{
		key: "Ctrl-f",
		run: _s,
		shift: Us
	},
	{
		key: "Ctrl-p",
		run: Es,
		shift: Xs
	},
	{
		key: "Ctrl-n",
		run: Ds,
		shift: Zs
	},
	{
		key: "Ctrl-a",
		run: Ls,
		shift: ac
	},
	{
		key: "Ctrl-e",
		run: Rs,
		shift: oc
	},
	{
		key: "Ctrl-d",
		run: Sc
	},
	{
		key: "Ctrl-h",
		run: xc
	},
	{
		key: "Ctrl-k",
		run: Ec
	},
	{
		key: "Ctrl-Alt-h",
		run: wc
	},
	{
		key: "Ctrl-o",
		run: kc
	},
	{
		key: "Ctrl-t",
		run: Ac
	},
	{
		key: "Ctrl-v",
		run: js
	}
], Yc = /*@__PURE__*/ [
	{
		key: "ArrowLeft",
		run: gs,
		shift: Hs,
		preventDefault: !0
	},
	{
		key: "Mod-ArrowLeft",
		mac: "Alt-ArrowLeft",
		run: ys,
		shift: Gs,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowLeft",
		run: Fs,
		shift: rc,
		preventDefault: !0
	},
	{
		key: "ArrowRight",
		run: _s,
		shift: Us,
		preventDefault: !0
	},
	{
		key: "Mod-ArrowRight",
		mac: "Alt-ArrowRight",
		run: bs,
		shift: Ks,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowRight",
		run: Is,
		shift: ic,
		preventDefault: !0
	},
	{
		key: "ArrowUp",
		run: Es,
		shift: Xs,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowUp",
		run: sc,
		shift: lc
	},
	{
		mac: "Ctrl-ArrowUp",
		run: As,
		shift: $s
	},
	{
		key: "ArrowDown",
		run: Ds,
		shift: Zs,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowDown",
		run: cc,
		shift: uc
	},
	{
		mac: "Ctrl-ArrowDown",
		run: js,
		shift: ec
	},
	{
		key: "PageUp",
		run: As,
		shift: $s
	},
	{
		key: "PageDown",
		run: js,
		shift: ec
	},
	{
		key: "Home",
		run: Ps,
		shift: nc,
		preventDefault: !0
	},
	{
		key: "Mod-Home",
		run: sc,
		shift: lc
	},
	{
		key: "End",
		run: Ns,
		shift: tc,
		preventDefault: !0
	},
	{
		key: "Mod-End",
		run: cc,
		shift: uc
	},
	{
		key: "Enter",
		run: Bc,
		shift: Bc
	},
	{
		key: "Mod-a",
		run: dc
	},
	{
		key: "Backspace",
		run: xc,
		shift: xc,
		preventDefault: !0
	},
	{
		key: "Delete",
		run: Sc,
		preventDefault: !0
	},
	{
		key: "Mod-Backspace",
		mac: "Alt-Backspace",
		run: wc,
		preventDefault: !0
	},
	{
		key: "Mod-Delete",
		mac: "Alt-Delete",
		run: Tc,
		preventDefault: !0
	},
	{
		mac: "Mod-Backspace",
		run: Dc,
		preventDefault: !0
	},
	{
		mac: "Mod-Delete",
		run: Oc,
		preventDefault: !0
	}
].concat(/*@__PURE__*/ Jc.map((e) => ({
	mac: e.key,
	run: e.run,
	shift: e.shift
}))), Xc = /*@__PURE__*/ [
	{
		key: "Alt-ArrowLeft",
		mac: "Ctrl-ArrowLeft",
		run: Cs,
		shift: qs
	},
	{
		key: "Alt-ArrowRight",
		mac: "Ctrl-ArrowRight",
		run: ws,
		shift: Js
	},
	{
		key: "Alt-ArrowUp",
		run: Nc
	},
	{
		key: "Shift-Alt-ArrowUp",
		run: Ic
	},
	{
		key: "Alt-ArrowDown",
		run: Pc
	},
	{
		key: "Shift-Alt-ArrowDown",
		run: Lc
	},
	{
		key: "Mod-Alt-ArrowUp",
		run: hc
	},
	{
		key: "Mod-Alt-ArrowDown",
		run: gc
	},
	{
		key: "Escape",
		run: _c
	},
	{
		key: "Mod-Enter",
		run: Vc
	},
	{
		key: "Alt-l",
		mac: "Ctrl-l",
		run: fc
	},
	{
		key: "Mod-i",
		run: pc,
		preventDefault: !0
	},
	{
		key: "Mod-[",
		run: Kc
	},
	{
		key: "Mod-]",
		run: Gc
	},
	{
		key: "Mod-Alt-\\",
		run: Wc
	},
	{
		key: "Shift-Mod-k",
		run: Rc
	},
	{
		key: "Shift-Mod-\\",
		run: Bs
	},
	{
		key: "Mod-/",
		run: Mo
	},
	{
		key: "Alt-A",
		mac: "Ctrl-A",
		run: Fo
	},
	{
		key: "Ctrl-m",
		mac: "Shift-Alt-m",
		run: qc
	}
].concat(Yc), Zc = {
	key: "Tab",
	run: Gc,
	shift: Kc
}, Qc = typeof String.prototype.normalize == "function" ? (e) => e.normalize("NFKD") : (e) => e, $c = class {
	constructor(e, t, n = 0, r = e.length, i, a) {
		this.test = a, this.value = {
			from: 0,
			to: 0,
			precise: !1
		}, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = e.iterRange(n, r), this.bufferStart = n, this.normalize = i ? (e) => i(Qc(e)) : Qc, this.query = this.normalize(t);
	}
	peek() {
		if (this.bufferPos == this.buffer.length) {
			if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
			this.bufferPos = 0, this.buffer = this.iter.value;
		}
		return d(this.buffer, this.bufferPos);
	}
	next() {
		for (; this.matches.length;) this.matches.pop();
		return this.nextOverlapping();
	}
	nextOverlapping() {
		for (;;) {
			let e = this.peek();
			if (e < 0) return this.done = !0, this;
			let t = ee(e), n = this.bufferStart + this.bufferPos;
			this.bufferPos += me(e);
			let r = this.normalize(t);
			if (r.length) for (let e = 0, i = n, a = !0;; e++) {
				let n = r.charCodeAt(e), o = this.match(n, i, a, this.bufferPos + this.bufferStart, e == r.length - 1);
				if (o) return this.value = o, this;
				if (e == r.length - 1) break;
				a && e < t.length && t.charCodeAt(e) == n ? i++ : a = !1;
			}
		}
	}
	match(e, t, n, r, i) {
		let a = null;
		for (let t = 0; t < this.matches.length;) {
			let n = this.matches[t], o = !1;
			this.query.charCodeAt(n.index) == e && (n.index == this.query.length - 1 ? a = {
				from: n.from,
				to: r,
				precise: i && n.precise
			} : (n.index++, o = !0)), o ? t++ : this.matches.splice(t, 1);
		}
		return this.query.charCodeAt(0) == e && (this.query.length == 1 ? a = {
			from: t,
			to: r,
			precise: n && i
		} : this.matches.push({
			from: t,
			index: 1,
			precise: n
		})), a && this.test && !this.test(a.from, a.to, this.buffer, this.bufferStart) && (a = null), a;
	}
};
typeof Symbol < "u" && ($c.prototype[Symbol.iterator] = function() {
	return this;
});
var el = {
	from: -1,
	to: -1,
	match: /*@__PURE__*/ /.*/.exec(""),
	precise: !0
}, tl = "gm" + (/x/.unicode == null ? "" : "u"), nl = class {
	constructor(e, t, n, r = 0, i = e.length) {
		if (this.text = e, this.to = i, this.curLine = "", this.done = !1, this.value = el, /\\[sWDnr]|\n|\r|\[\^/.test(t)) return new al(e, t, n, r, i);
		this.re = new RegExp(t, tl + (n?.ignoreCase ? "i" : "")), this.test = n?.test, this.iter = e.iter();
		let a = e.lineAt(r);
		this.curLineStart = a.from, this.matchPos = sl(e, r), this.getLine(this.curLineStart);
	}
	getLine(e) {
		this.iter.next(e), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next());
	}
	nextLine() {
		this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0);
	}
	next() {
		for (let e = this.matchPos - this.curLineStart;;) {
			this.re.lastIndex = e;
			let t = this.matchPos <= this.to && this.re.exec(this.curLine);
			if (t) {
				let n = this.curLineStart + t.index, r = n + t[0].length;
				if (this.matchPos = sl(this.text, r + +(n == r)), n == this.curLineStart + this.curLine.length && this.nextLine(), (n < r || n > this.value.to) && (!this.test || this.test(n, r, t))) return this.value = {
					from: n,
					to: r,
					precise: !0,
					match: t
				}, this;
				e = this.matchPos - this.curLineStart;
			} else if (this.curLineStart + this.curLine.length < this.to) this.nextLine(), e = 0;
			else return this.done = !0, this;
		}
	}
}, rl = /*@__PURE__*/ new WeakMap(), il = class e {
	constructor(e, t) {
		this.from = e, this.text = t;
	}
	get to() {
		return this.from + this.text.length;
	}
	static get(t, n, r) {
		let i = rl.get(t);
		if (!i || i.from >= r || i.to <= n) {
			let i = new e(n, t.sliceString(n, r));
			return rl.set(t, i), i;
		}
		if (i.from == n && i.to == r) return i;
		let { text: a, from: o } = i;
		return o > n && (a = t.sliceString(n, o) + a, o = n), i.to < r && (a += t.sliceString(i.to, r)), rl.set(t, new e(o, a)), new e(n, a.slice(n - o, r - o));
	}
}, al = class {
	constructor(e, t, n, r, i) {
		this.text = e, this.to = i, this.done = !1, this.value = el, this.matchPos = sl(e, r), this.re = new RegExp(t, tl + (n?.ignoreCase ? "i" : "")), this.test = n?.test, this.flat = il.get(e, r, this.chunkEnd(r + 5e3));
	}
	chunkEnd(e) {
		return e >= this.to ? this.to : this.text.lineAt(e).to;
	}
	next() {
		for (;;) {
			let e = this.re.lastIndex = this.matchPos - this.flat.from, t = this.re.exec(this.flat.text);
			if (t && !t[0] && t.index == e && (this.re.lastIndex = e + 1, t = this.re.exec(this.flat.text)), t) {
				let e = this.flat.from + t.index, n = e + t[0].length;
				if (this.flat.to >= this.to || t.index + t[0].length <= this.flat.text.length - 10) {
					if (this.matchPos = sl(this.text, n + +(e == n)), this.test && !this.test(e, n, t)) continue;
					return this.value = {
						from: e,
						to: n,
						precise: !0,
						match: t
					}, this;
				}
			}
			if (this.flat.to == this.to) return this.done = !0, this;
			this.flat = il.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + this.flat.text.length * 2));
		}
	}
};
typeof Symbol < "u" && (nl.prototype[Symbol.iterator] = al.prototype[Symbol.iterator] = function() {
	return this;
});
function ol(e) {
	try {
		return new RegExp(e, tl), !0;
	} catch {
		return !1;
	}
}
function sl(e, t) {
	if (t >= e.length) return t;
	let n = e.lineAt(t), r;
	for (; t < n.to && (r = n.text.charCodeAt(t - n.from)) >= 56320 && r < 57344;) t++;
	return t;
}
var cl = (e) => {
	let t = pe(e, "cm-goto-line");
	if (t) {
		let e = t.dom.querySelector("input[type=text]");
		return e && e.select(), !0;
	}
	let { state: n } = e, r = String(n.doc.lineAt(e.state.selection.main.head).number), { close: i, result: o } = a(e, {
		class: "cm-goto-line",
		label: n.phrase("Go to line"),
		input: {
			type: "text",
			name: "line",
			value: r
		},
		focus: !0,
		submitLabel: n.phrase("go")
	});
	return o.then((t) => {
		let r = t && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(t.elements.line.value);
		if (!r) {
			e.dispatch({ effects: i });
			return;
		}
		let a = n.doc.lineAt(n.selection.main.head), [, o, s, c, l] = r, u = c ? +c.slice(1) : 0, d = s ? +s : a.number;
		if (s && l) {
			let e = d / 100;
			o && (e = e * (o == "-" ? -1 : 1) + a.number / n.doc.lines), d = Math.round(n.doc.lines * e);
		} else s && o && (d = d * (o == "-" ? -1 : 1) + a.number);
		let f = n.doc.line(Math.max(1, Math.min(n.doc.lines, d))), p = g.cursor(f.from + Math.max(0, Math.min(u, f.length)));
		e.dispatch({
			effects: [i, T.scrollIntoView(p.from, { y: "center" })],
			selection: p
		});
	}), !0;
}, ll = {
	highlightWordAroundCursor: !1,
	minSelectionLength: 1,
	maxMatches: 100,
	wholeWords: !1
}, ul = /*@__PURE__*/ l.define({ combine(e) {
	return u(e, ll, {
		highlightWordAroundCursor: (e, t) => e || t,
		minSelectionLength: Math.min,
		maxMatches: Math.min
	});
} });
function dl(e) {
	let t = [_l, gl];
	return e && t.push(ul.of(e)), t;
}
var fl = /*@__PURE__*/ O.mark({ class: "cm-selectionMatch" }), pl = /*@__PURE__*/ O.mark({ class: "cm-selectionMatch cm-selectionMatch-main" });
function ml(e, t, n, r) {
	return (n == 0 || e(t.sliceDoc(n - 1, n)) != m.Word) && (r == t.doc.length || e(t.sliceDoc(r, r + 1)) != m.Word);
}
function hl(e, t, n, r) {
	return e(t.sliceDoc(n, n + 1)) == m.Word && e(t.sliceDoc(r - 1, r)) == m.Word;
}
var gl = /*@__PURE__*/ he.fromClass(class {
	constructor(e) {
		this.decorations = this.getDeco(e);
	}
	update(e) {
		(e.selectionSet || e.docChanged || e.viewportChanged) && (this.decorations = this.getDeco(e.view));
	}
	getDeco(e) {
		let t = e.state.facet(ul), { state: n } = e, r = n.selection;
		if (r.ranges.length > 1) return O.none;
		let i = r.main, a, o = null;
		if (i.empty) {
			if (!t.highlightWordAroundCursor) return O.none;
			let e = n.wordAt(i.head);
			if (!e) return O.none;
			o = n.charCategorizer(i.head), a = n.sliceDoc(e.from, e.to);
		} else {
			let e = i.to - i.from;
			if (e < t.minSelectionLength || e > 200) return O.none;
			if (t.wholeWords) {
				if (a = n.sliceDoc(i.from, i.to), o = n.charCategorizer(i.head), !(ml(o, n, i.from, i.to) && hl(o, n, i.from, i.to))) return O.none;
			} else if (a = n.sliceDoc(i.from, i.to), !a) return O.none;
		}
		let s = [];
		for (let r of e.visibleRanges) {
			let e = new $c(n.doc, a, r.from, r.to);
			for (; !e.next().done;) {
				let { from: r, to: a } = e.value;
				if ((!o || ml(o, n, r, a)) && (i.empty && r <= i.from && a >= i.to ? s.push(pl.range(r, a)) : (r >= i.to || a <= i.from) && s.push(fl.range(r, a)), s.length > t.maxMatches)) return O.none;
			}
		}
		return O.set(s);
	}
}, { decorations: (e) => e.decorations }), _l = /*@__PURE__*/ T.baseTheme({
	".cm-selectionMatch": { backgroundColor: "#99ff7780" },
	".cm-searchMatch .cm-selectionMatch": { backgroundColor: "transparent" }
}), vl = ({ state: e, dispatch: t }) => {
	let { selection: n } = e, r = g.create(n.ranges.map((t) => e.wordAt(t.head) || g.cursor(t.head)), n.mainIndex);
	return !r.eq(n) && (t(e.update({ selection: r })), !0);
};
function yl(e, t) {
	let { main: n, ranges: r } = e.selection, i = e.wordAt(n.head), a = i && i.from == n.from && i.to == n.to;
	for (let n = !1, i = new $c(e.doc, t, r[r.length - 1].to);;) if (i.next(), i.done) {
		if (n) return null;
		i = new $c(e.doc, t, 0, Math.max(0, r[r.length - 1].from - 1)), n = !0;
	} else {
		if (n && r.some((e) => e.from == i.value.from)) continue;
		if (a) {
			let t = e.wordAt(i.value.from);
			if (!t || t.from != i.value.from || t.to != i.value.to) continue;
		}
		return i.value;
	}
}
var bl = ({ state: e, dispatch: t }) => {
	let { ranges: n } = e.selection;
	if (n.some((e) => e.from === e.to)) return vl({
		state: e,
		dispatch: t
	});
	let r = e.sliceDoc(n[0].from, n[0].to);
	if (e.selection.ranges.some((t) => e.sliceDoc(t.from, t.to) != r)) return !1;
	let i = yl(e, r);
	return i ? (t(e.update({
		selection: e.selection.addRange(g.range(i.from, i.to), !1),
		effects: T.scrollIntoView(i.to)
	})), !0) : !1;
}, xl = /*@__PURE__*/ l.define({ combine(e) {
	return u(e, {
		top: !1,
		caseSensitive: !1,
		literal: !1,
		regexp: !1,
		wholeWord: !1,
		createPanel: (e) => new tu(e),
		scrollToMatch: (e) => T.scrollIntoView(e)
	});
} }), Sl = class {
	constructor(e) {
		this.search = e.search, this.caseSensitive = !!e.caseSensitive, this.literal = !!e.literal, this.regexp = !!e.regexp, this.replace = e.replace || "", this.valid = !!this.search && (!this.regexp || ol(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!e.wholeWord, this.test = e.test;
	}
	unquote(e) {
		return this.literal ? e : e.replace(/\\([nrt\\])/g, (e, t) => t == "n" ? "\n" : t == "r" ? "\r" : t == "t" ? "	" : "\\");
	}
	eq(e) {
		return this.search == e.search && this.replace == e.replace && this.caseSensitive == e.caseSensitive && this.regexp == e.regexp && this.wholeWord == e.wholeWord && this.test == e.test;
	}
	create() {
		return this.regexp ? new Nl(this) : new Dl(this);
	}
	getCursor(e, t = 0, n) {
		let r = e.doc ? e : o.create({ doc: e });
		return n ??= r.doc.length, this.regexp ? kl(this, r, t, n) : Tl(this, r, t, n);
	}
}, Cl = class {
	constructor(e) {
		this.spec = e;
	}
};
function wl(e, t, n) {
	return (r, i, a, o) => n && !n(r, i, a, o) ? !1 : e(r >= o && i <= o + a.length ? a.slice(r - o, i - o) : t.doc.sliceString(r, i), t, r, i);
}
function Tl(e, t, n, r) {
	let i;
	return e.wholeWord && (i = El(t.doc, t.charCategorizer(t.selection.main.head))), e.test && (i = wl(e.test, t, i)), new $c(t.doc, e.unquoted, n, r, e.caseSensitive ? void 0 : (e) => e.toLowerCase(), i);
}
function El(e, t) {
	return (n, r, i, a) => ((a >= n || a + i.length <= r) && (a = Math.max(0, n - 2), i = e.sliceString(a, Math.min(e.length, r + 2))), (t(Al(i, n - a)) != m.Word || t(jl(i, n - a)) != m.Word) && (t(jl(i, r - a)) != m.Word || t(Al(i, r - a)) != m.Word));
}
var Dl = class extends Cl {
	constructor(e) {
		super(e);
	}
	nextMatch(e, t, n) {
		let r = Tl(this.spec, e, n, e.doc.length).nextOverlapping();
		if (r.done) {
			let n = Math.min(e.doc.length, t + this.spec.unquoted.length);
			r = Tl(this.spec, e, 0, n).nextOverlapping();
		}
		return r.done || r.value.from == t && r.value.to == n ? null : r.value;
	}
	prevMatchInRange(e, t, n) {
		for (let r = n;;) {
			let n = Math.max(t, r - 1e4 - this.spec.unquoted.length), i = Tl(this.spec, e, n, r), a = null;
			for (; !i.nextOverlapping().done;) a = i.value;
			if (a) return a;
			if (n == t) return null;
			r -= 1e4;
		}
	}
	prevMatch(e, t, n) {
		let r = this.prevMatchInRange(e, 0, t);
		return r ||= this.prevMatchInRange(e, Math.max(0, n - this.spec.unquoted.length), e.doc.length), r && (r.from != t || r.to != n) ? r : null;
	}
	getReplacement(e) {
		return this.spec.unquote(this.spec.replace);
	}
	matchAll(e, t) {
		let n = Tl(this.spec, e, 0, e.doc.length), r = [];
		for (; !n.next().done;) {
			if (r.length >= t) return null;
			r.push(n.value);
		}
		return r;
	}
	highlight(e, t, n, r) {
		let i = Tl(this.spec, e, Math.max(0, t - this.spec.unquoted.length), Math.min(n + this.spec.unquoted.length, e.doc.length));
		for (; !i.next().done;) r(i.value.from, i.value.to);
	}
};
function Ol(e, t, n) {
	return (r, i, a) => (!n || n(r, i, a)) && e(a[0], t, r, i);
}
function kl(e, t, n, r) {
	let i;
	return e.wholeWord && (i = Ml(t.charCategorizer(t.selection.main.head))), e.test && (i = Ol(e.test, t, i)), new nl(t.doc, e.search, {
		ignoreCase: !e.caseSensitive,
		test: i
	}, n, r);
}
function Al(e, t) {
	return e.slice(C(e, t, !1), t);
}
function jl(e, t) {
	return e.slice(t, C(e, t));
}
function Ml(e) {
	return (t, n, r) => !r[0].length || (e(Al(r.input, r.index)) != m.Word || e(jl(r.input, r.index)) != m.Word) && (e(jl(r.input, r.index + r[0].length)) != m.Word || e(Al(r.input, r.index + r[0].length)) != m.Word);
}
var Nl = class extends Cl {
	nextMatch(e, t, n) {
		let r = kl(this.spec, e, n, e.doc.length).next();
		return r.done && (r = kl(this.spec, e, 0, t).next()), r.done ? null : r.value;
	}
	prevMatchInRange(e, t, n) {
		for (let r = 1;; r++) {
			let i = Math.max(t, n - r * 1e4), a = kl(this.spec, e, i, n), o = null;
			for (; !a.next().done;) o = a.value;
			if (o && (i == t || o.from > i + 10)) return o;
			if (i == t) return null;
		}
	}
	prevMatch(e, t, n) {
		return this.prevMatchInRange(e, 0, t) || this.prevMatchInRange(e, n, e.doc.length);
	}
	getReplacement(e) {
		return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, (t, n) => {
			if (n == "&") return e.match[0];
			if (n == "$") return "$";
			for (let t = n.length; t > 0; t--) {
				let r = +n.slice(0, t);
				if (r > 0 && r < e.match.length) return e.match[r] + n.slice(t);
			}
			return t;
		});
	}
	matchAll(e, t) {
		let n = kl(this.spec, e, 0, e.doc.length), r = [];
		for (; !n.next().done;) {
			if (r.length >= t) return null;
			r.push(n.value);
		}
		return r;
	}
	highlight(e, t, n, r) {
		let i = kl(this.spec, e, Math.max(0, t - 250), Math.min(n + 250, e.doc.length));
		for (; !i.next().done;) r(i.value.from, i.value.to);
	}
}, Pl = /*@__PURE__*/ c.define(), Fl = /*@__PURE__*/ c.define(), Il = /*@__PURE__*/ b.define({
	create(e) {
		return new Ll(Yl(e).create(), null);
	},
	update(e, t) {
		for (let n of t.effects) n.is(Pl) ? e = new Ll(n.value.create(), e.panel) : n.is(Fl) && (e = new Ll(e.query, n.value ? Jl : null));
		return e;
	},
	provide: (e) => i.from(e, (e) => e.panel)
}), Ll = class {
	constructor(e, t) {
		this.query = e, this.panel = t;
	}
}, Rl = /*@__PURE__*/ O.mark({ class: "cm-searchMatch" }), zl = /*@__PURE__*/ O.mark({ class: "cm-searchMatch cm-searchMatch-selected" }), Bl = /*@__PURE__*/ he.fromClass(class {
	constructor(e) {
		this.view = e, this.decorations = this.highlight(e.state.field(Il));
	}
	update(e) {
		let t = e.state.field(Il);
		(t != e.startState.field(Il) || e.docChanged || e.selectionSet || e.viewportChanged) && (this.decorations = this.highlight(t));
	}
	highlight({ query: e, panel: t }) {
		if (!t || !e.spec.valid) return O.none;
		let { view: r } = this, i = new n();
		for (let t = 0, n = r.visibleRanges, a = n.length; t < a; t++) {
			let { from: o, to: s } = n[t];
			for (; t < a - 1 && s > n[t + 1].from - 500;) s = n[++t].to;
			e.highlight(r.state, o, s, (e, t) => {
				let n = r.state.selection.ranges.some((n) => n.from == e && n.to == t);
				i.add(e, t, n ? zl : Rl);
			});
		}
		return i.finish();
	}
}, { decorations: (e) => e.decorations });
function Vl(e) {
	return (t) => {
		let n = t.state.field(Il, !1);
		return n && n.query.spec.valid ? e(t, n) : Ql(t);
	};
}
var Hl = /*@__PURE__*/ Vl((e, { query: t }) => {
	let { to: n } = e.state.selection.main, r = t.nextMatch(e.state, n, n);
	if (!r) return !1;
	let i = g.single(r.from, r.to), a = e.state.facet(xl);
	return e.dispatch({
		selection: i,
		effects: [iu(e, r), a.scrollToMatch(i.main, e)],
		userEvent: "select.search"
	}), Zl(e), !0;
}), Ul = /*@__PURE__*/ Vl((e, { query: t }) => {
	let { state: n } = e, { from: r } = n.selection.main, i = t.prevMatch(n, r, r);
	if (!i) return !1;
	let a = g.single(i.from, i.to), o = e.state.facet(xl);
	return e.dispatch({
		selection: a,
		effects: [iu(e, i), o.scrollToMatch(a.main, e)],
		userEvent: "select.search"
	}), Zl(e), !0;
}), Wl = /*@__PURE__*/ Vl((e, { query: t }) => {
	let n = t.matchAll(e.state, 1e3);
	return !n || !n.length ? !1 : (e.dispatch({
		selection: g.create(n.map((e) => g.range(e.from, e.to))),
		userEvent: "select.search.matches"
	}), !0);
}), Gl = ({ state: e, dispatch: t }) => {
	let n = e.selection;
	if (n.ranges.length > 1 || n.main.empty) return !1;
	let { from: r, to: i } = n.main, a = [], o = 0;
	for (let t = new $c(e.doc, e.sliceDoc(r, i)); !t.next().done;) {
		if (a.length > 1e3) return !1;
		t.value.from == r && (o = a.length), a.push(g.range(t.value.from, t.value.to));
	}
	return t(e.update({
		selection: g.create(a, o),
		userEvent: "select.search.matches"
	})), !0;
}, Kl = /*@__PURE__*/ Vl((e, { query: t }) => {
	let { state: n } = e, { from: r, to: i } = n.selection.main;
	if (n.readOnly) return !1;
	let a = t.nextMatch(n, r, r);
	if (!a) return !1;
	let o = a, s = [], c, l, u = [];
	o.precise ? o.from == r && o.to == i && (l = n.toText(t.getReplacement(o)), s.push({
		from: o.from,
		to: o.to,
		insert: l
	}), o = t.nextMatch(n, o.from, o.to), u.push(T.announce.of(n.phrase("replaced match on line $", n.doc.lineAt(r).number) + "."))) : o = t.nextMatch(n, o.from, o.to);
	let d = e.state.changes(s);
	return o && (c = g.single(o.from, o.to).map(d), u.push(iu(e, o)), u.push(n.facet(xl).scrollToMatch(c.main, e))), e.dispatch({
		changes: d,
		selection: c,
		effects: u,
		userEvent: "input.replace"
	}), !0;
}), ql = /*@__PURE__*/ Vl((e, { query: t }) => {
	if (e.state.readOnly) return !1;
	let n = [];
	for (let r of t.matchAll(e.state, 1e9)) {
		let { from: e, to: i, precise: a } = r;
		a && n.push({
			from: e,
			to: i,
			insert: t.getReplacement(r)
		});
	}
	if (!n.length) return !1;
	let r = e.state.phrase("replaced $ matches", n.length) + ".";
	return e.dispatch({
		changes: n,
		effects: T.announce.of(r),
		userEvent: "input.replace.all"
	}), !0;
});
function Jl(e) {
	return e.state.facet(xl).createPanel(e);
}
function Yl(e, t) {
	let n = e.selection.main, r = n.empty || n.to > n.from + 100 ? "" : e.sliceDoc(n.from, n.to);
	if (t && !r) return t;
	let i = e.facet(xl);
	return new Sl({
		search: t?.literal ?? i.literal ? r : r.replace(/\n/g, "\\n"),
		caseSensitive: t?.caseSensitive ?? i.caseSensitive,
		literal: t?.literal ?? i.literal,
		regexp: t?.regexp ?? i.regexp,
		wholeWord: t?.wholeWord ?? i.wholeWord
	});
}
function Xl(e) {
	let t = ue(e, Jl);
	return t && t.dom.querySelector("[main-field]");
}
function Zl(e) {
	let t = Xl(e);
	t && t == e.root.activeElement && t.select();
}
var Ql = (e) => {
	let t = e.state.field(Il, !1);
	if (t && t.panel) {
		let n = Xl(e);
		if (n && n != e.root.activeElement) {
			let r = Yl(e.state, t.query.spec);
			r.valid && e.dispatch({ effects: Pl.of(r) }), n.focus(), n.select();
		}
	} else e.dispatch({ effects: [Fl.of(!0), t ? Pl.of(Yl(e.state, t.query.spec)) : c.appendConfig.of(ou)] });
	return !0;
}, $l = (e) => {
	let t = e.state.field(Il, !1);
	if (!t || !t.panel) return !1;
	let n = ue(e, Jl);
	return n && n.dom.contains(e.root.activeElement) && e.focus(), e.dispatch({ effects: Fl.of(!1) }), !0;
}, eu = [
	{
		key: "Mod-f",
		run: Ql,
		scope: "editor search-panel"
	},
	{
		key: "F3",
		run: Hl,
		shift: Ul,
		scope: "editor search-panel",
		preventDefault: !0
	},
	{
		key: "Mod-g",
		run: Hl,
		shift: Ul,
		scope: "editor search-panel",
		preventDefault: !0
	},
	{
		key: "Escape",
		run: $l,
		scope: "editor search-panel"
	},
	{
		key: "Mod-Shift-l",
		run: Gl
	},
	{
		key: "Mod-Alt-g",
		run: cl
	},
	{
		key: "Mod-d",
		run: bl,
		preventDefault: !0
	}
], tu = class {
	constructor(e) {
		this.view = e;
		let t = this.query = e.state.field(Il).query.spec;
		this.commit = this.commit.bind(this), this.searchField = D("input", {
			value: t.search,
			placeholder: Z(e, "Find"),
			"aria-label": Z(e, "Find"),
			class: "cm-textfield",
			name: "search",
			form: "",
			"main-field": "true",
			onchange: this.commit,
			onkeyup: this.commit
		}), this.replaceField = D("input", {
			value: t.replace,
			placeholder: Z(e, "Replace"),
			"aria-label": Z(e, "Replace"),
			class: "cm-textfield",
			name: "replace",
			form: "",
			onchange: this.commit,
			onkeyup: this.commit
		}), this.caseField = D("input", {
			type: "checkbox",
			name: "case",
			form: "",
			checked: t.caseSensitive,
			onchange: this.commit
		}), this.reField = D("input", {
			type: "checkbox",
			name: "re",
			form: "",
			checked: t.regexp,
			onchange: this.commit
		}), this.wordField = D("input", {
			type: "checkbox",
			name: "word",
			form: "",
			checked: t.wholeWord,
			onchange: this.commit
		});
		function n(e, t, n) {
			return D("button", {
				class: "cm-button",
				name: e,
				onclick: t,
				type: "button"
			}, n);
		}
		this.dom = D("div", {
			onkeydown: (e) => this.keydown(e),
			class: "cm-search"
		}, [
			this.searchField,
			n("next", () => Hl(e), [Z(e, "next")]),
			n("prev", () => Ul(e), [Z(e, "previous")]),
			n("select", () => Wl(e), [Z(e, "all")]),
			D("label", null, [this.caseField, Z(e, "match case")]),
			D("label", null, [this.reField, Z(e, "regexp")]),
			D("label", null, [this.wordField, Z(e, "by word")]),
			...e.state.readOnly ? [] : [
				D("br"),
				this.replaceField,
				n("replace", () => Kl(e), [Z(e, "replace")]),
				n("replaceAll", () => ql(e), [Z(e, "replace all")])
			],
			D("button", {
				name: "close",
				onclick: () => $l(e),
				"aria-label": Z(e, "close"),
				type: "button"
			}, ["×"])
		]);
	}
	commit() {
		let e = new Sl({
			search: this.searchField.value,
			caseSensitive: this.caseField.checked,
			regexp: this.reField.checked,
			wholeWord: this.wordField.checked,
			replace: this.replaceField.value
		});
		e.eq(this.query) || (this.query = e, this.view.dispatch({ effects: Pl.of(e) }));
	}
	keydown(e) {
		y(this.view, e, "search-panel") ? e.preventDefault() : e.keyCode == 13 && e.target == this.searchField ? (e.preventDefault(), (e.shiftKey ? Ul : Hl)(this.view)) : e.keyCode == 13 && e.target == this.replaceField && (e.preventDefault(), Kl(this.view));
	}
	update(e) {
		for (let t of e.transactions) for (let e of t.effects) e.is(Pl) && !e.value.eq(this.query) && this.setQuery(e.value);
	}
	setQuery(e) {
		this.query = e, this.searchField.value = e.search, this.replaceField.value = e.replace, this.caseField.checked = e.caseSensitive, this.reField.checked = e.regexp, this.wordField.checked = e.wholeWord;
	}
	mount() {
		this.searchField.select();
	}
	get pos() {
		return 80;
	}
	get top() {
		return this.view.state.facet(xl).top;
	}
};
function Z(e, t) {
	return e.state.phrase(t);
}
var nu = 30, ru = /[\s\.,:;?!]/;
function iu(e, { from: t, to: n }) {
	let r = e.state.doc.lineAt(t), i = e.state.doc.lineAt(n).to, a = Math.max(r.from, t - nu), o = Math.min(i, n + nu), s = e.state.sliceDoc(a, o);
	if (a != r.from) {
		for (let e = 0; e < nu; e++) if (!ru.test(s[e + 1]) && ru.test(s[e])) {
			s = s.slice(e);
			break;
		}
	}
	if (o != i) {
		for (let e = s.length - 1; e > s.length - nu; e--) if (!ru.test(s[e - 1]) && ru.test(s[e])) {
			s = s.slice(0, e);
			break;
		}
	}
	return T.announce.of(`${e.state.phrase("current match")}. ${s} ${e.state.phrase("on line")} ${r.number}.`);
}
var au = /*@__PURE__*/ T.baseTheme({
	".cm-panel.cm-search": {
		padding: "2px 6px 4px",
		position: "relative",
		"& [name=close]": {
			position: "absolute",
			top: "0",
			right: "4px",
			backgroundColor: "inherit",
			border: "none",
			font: "inherit",
			padding: 0,
			margin: 0
		},
		"& input, & button, & label": { margin: ".2em .6em .2em 0" },
		"& input[type=checkbox]": { marginRight: ".2em" },
		"& label": {
			fontSize: "80%",
			whiteSpace: "pre"
		}
	},
	"&light .cm-searchMatch": { backgroundColor: "#ffff0054" },
	"&dark .cm-searchMatch": { backgroundColor: "#00ffff8a" },
	"&light .cm-searchMatch-selected": { backgroundColor: "#ff6a0054" },
	"&dark .cm-searchMatch-selected": { backgroundColor: "#ff00ff8a" }
}), ou = [
	Il,
	/*@__PURE__*/ _.low(Bl),
	au
], su = class {
	constructor(e, t, n) {
		this.from = e, this.to = t, this.diagnostic = n;
	}
}, cu = class e {
	constructor(e, t, n) {
		this.diagnostics = e, this.panel = t, this.selected = n;
	}
	static init(t, r, i) {
		let a = i.facet(xu).markerFilter;
		a && (t = a(t, i));
		let o = t.slice().sort((e, t) => e.from - t.from || e.to - t.to), s = new n(), c = [], l = 0, u = i.doc.iter(), d = 0, f = i.doc.length;
		for (let e = 0;;) {
			let t = e == o.length ? null : o[e];
			if (!t && !c.length) break;
			let n, r;
			if (c.length) n = l, r = c.reduce((e, t) => Math.min(e, t.to), t && t.from > n ? t.from : 1e8);
			else {
				if (n = t.from, n > f) break;
				r = t.to, c.push(t), e++;
			}
			for (; e < o.length;) {
				let t = o[e];
				if (t.from == n && (t.to > t.from || t.to == n)) c.push(t), e++, r = Math.min(t.to, r);
				else {
					r = Math.min(t.from, r);
					break;
				}
			}
			r = Math.min(r, f);
			let i = !1;
			if (c.some((e) => e.from == n && (e.to == r || r == f)) && (i = n == r, !i && r - n < 10)) {
				let e = n - (d + u.value.length);
				e > 0 && (u.next(e), d = n);
				for (let e = n;;) {
					if (e >= r) {
						i = !0;
						break;
					}
					if (!u.lineBreak && d + u.value.length > e) break;
					e = d + u.value.length, d += u.value.length, u.next();
				}
			}
			let a = Mu(c);
			if (i) s.add(n, n, O.widget({
				widget: new Tu(a),
				diagnostics: c.slice()
			}));
			else {
				let e = c.reduce((e, t) => t.markClass ? e + " " + t.markClass : e, "");
				s.add(n, r, O.mark({
					class: "cm-lintRange cm-lintRange-" + a + e,
					diagnostics: c.slice(),
					inclusiveEnd: c.some((e) => e.to > r)
				}));
			}
			if (l = r, l == f) break;
			for (let e = 0; e < c.length; e++) c[e].to <= l && c.splice(e--, 1);
		}
		let p = s.finish();
		return new e(p, r, lu(p));
	}
};
function lu(e, t = null, n = 0) {
	let r = null;
	return e.between(n, 1e9, (e, n, { spec: i }) => {
		if (!(t && i.diagnostics.indexOf(t) < 0)) {
			if (!r) r = new su(e, n, t || i.diagnostics[0]);
			else if (i.diagnostics.indexOf(r.diagnostic) < 0) return !1;
			else r = new su(r.from, n, r.diagnostic);
		}
	}), r;
}
function uu(e, t) {
	let n = t.pos, r = t.end || n, i = e.state.facet(xu).hideOn(e, n, r);
	if (i != null) return i;
	let a = e.startState.doc.lineAt(t.pos);
	return !!(e.effects.some((e) => e.is(fu)) || e.changes.touchesRange(a.from, Math.max(a.to, r)));
}
function du(e, t) {
	return e.field(Q, !1) ? t : t.concat(c.appendConfig.of(Pu));
}
var fu = /*@__PURE__*/ c.define(), pu = /*@__PURE__*/ c.define(), mu = /*@__PURE__*/ c.define(), Q = /*@__PURE__*/ b.define({
	create() {
		return new cu(O.none, null, null);
	},
	update(e, t) {
		if (t.docChanged && e.diagnostics.size) {
			let n = e.diagnostics.map(t.changes), r = null, i = e.panel;
			if (e.selected) {
				let i = t.changes.mapPos(e.selected.from, 1);
				r = lu(n, e.selected.diagnostic, i) || lu(n, null, i);
			}
			!n.size && i && t.state.facet(xu).autoPanel && (i = null), e = new cu(n, i, r);
		}
		for (let n of t.effects) if (n.is(fu)) {
			let r = t.state.facet(xu).autoPanel ? n.value.length ? Du.open : null : e.panel;
			e = cu.init(n.value, r, t.state);
		} else n.is(pu) ? e = new cu(e.diagnostics, n.value ? Du.open : null, e.selected) : n.is(mu) && (e = new cu(e.diagnostics, e.panel, n.value));
		return e;
	},
	provide: (e) => [i.from(e, (e) => e.panel), T.decorations.from(e, (e) => e.diagnostics)]
}), hu = /*@__PURE__*/ O.mark({ class: "cm-lintRange cm-lintRange-active" });
function gu(e, t, n) {
	let { diagnostics: r } = e.state.field(Q), i, a = -1, o = -1;
	r.between(t - +(n < 0), t + +(n > 0), (e, r, { spec: s }) => {
		if (t >= e && t <= r && (e == r || (t > e || n > 0) && (t < r || n < 0))) return i = s.diagnostics, a = e, o = r, !1;
	});
	let s = e.state.facet(xu).tooltipFilter;
	return i && s && (i = s(i, e.state)), i ? {
		pos: a,
		end: o,
		above: !0,
		create() {
			return { dom: _u(e, i) };
		}
	} : null;
}
function _u(e, t) {
	return D("ul", { class: "cm-tooltip-lint" }, t.map((t) => wu(e, t, !1)));
}
var vu = (e) => {
	let t = e.state.field(Q, !1);
	t && t.panel || e.dispatch({ effects: du(e.state, [pu.of(!0)]) });
	let n = ue(e, Du.open);
	return n && n.dom.querySelector(".cm-panel-lint ul").focus(), !0;
}, yu = (e) => {
	let t = e.state.field(Q, !1);
	return !t || !t.panel ? !1 : (e.dispatch({ effects: pu.of(!1) }), !0);
}, bu = [{
	key: "Mod-Shift-m",
	run: vu,
	preventDefault: !0
}, {
	key: "F8",
	run: (e) => {
		let t = e.state.field(Q, !1);
		if (!t) return !1;
		let n = e.state.selection.main, r = lu(t.diagnostics, null, n.to + 1);
		return !r && (r = lu(t.diagnostics, null, 0), !r || r.from == n.from && r.to == n.to) ? !1 : (e.dispatch({
			selection: {
				anchor: r.from,
				head: r.to
			},
			scrollIntoView: !0
		}), le(e, r.from, 1, {
			tooltip: Nu,
			until: (e) => e.docChanged || e.newSelection.main.head < r.from || e.newSelection.main.head > r.to
		}), !0);
	}
}], xu = /*@__PURE__*/ l.define({ combine(e) {
	return {
		sources: e.map((e) => e.source).filter((e) => e != null),
		...u(e.map((e) => e.config), {
			delay: 750,
			markerFilter: null,
			tooltipFilter: null,
			needsRefresh: null,
			hideOn: () => null
		}, {
			delay: Math.max,
			markerFilter: Su,
			tooltipFilter: Su,
			needsRefresh: (e, t) => e ? t ? (n) => e(n) || t(n) : e : t,
			hideOn: (e, t) => e ? t ? (n, r, i) => e(n, r, i) || t(n, r, i) : e : t,
			autoPanel: (e, t) => e || t
		})
	};
} });
function Su(e, t) {
	return e ? t ? (n, r) => t(e(n, r), r) : e : t;
}
function Cu(e) {
	let t = [];
	if (e) e: for (let { name: n } of e) {
		for (let e = 0; e < n.length; e++) {
			let r = n[e];
			if (/[a-zA-Z]/.test(r) && !t.some((e) => e.toLowerCase() == r.toLowerCase())) {
				t.push(r);
				continue e;
			}
		}
		t.push("");
	}
	return t;
}
function wu(e, t, n) {
	let r = n ? Cu(t.actions) : [];
	return D("li", { class: "cm-diagnostic cm-diagnostic-" + t.severity }, D("span", { class: "cm-diagnosticText" }, t.renderMessage ? t.renderMessage(e) : t.message), t.actions?.map((n, i) => {
		let a = 0, o = (r) => {
			if (r.preventDefault(), a > Date.now() - 100) return;
			let i = lu(e.state.field(Q).diagnostics, t);
			i && n.apply(e, i.from, i.to), a = Date.now();
		}, { name: s } = n, c = r[i] ? s.indexOf(r[i]) : -1, l = c < 0 ? s : [
			s.slice(0, c),
			D("u", s.slice(c, c + 1)),
			s.slice(c + 1)
		], u = n.markClass ? " " + n.markClass : "";
		return D("button", {
			type: "button",
			class: "cm-diagnosticAction" + u,
			onclick: o,
			onmousedown: o,
			"aria-label": ` Action: ${s}${c < 0 ? "" : ` (access key "${r[i]})"`}.`
		}, l);
	}), t.source && D("div", { class: "cm-diagnosticSource" }, t.source));
}
var Tu = class extends E {
	constructor(e) {
		super(), this.sev = e;
	}
	eq(e) {
		return e.sev == this.sev;
	}
	toDOM() {
		return D("span", { class: "cm-lintPoint cm-lintPoint-" + this.sev });
	}
}, Eu = class {
	constructor(e, t) {
		this.diagnostic = t, this.id = "item_" + Math.floor(Math.random() * 0xffffffff).toString(16), this.dom = wu(e, t, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option");
	}
}, Du = class e {
	constructor(e) {
		this.view = e, this.items = [];
		let t = (t) => {
			if (!(t.ctrlKey || t.altKey || t.metaKey)) {
				if (t.keyCode == 27) yu(this.view), this.view.focus();
				else if (t.keyCode == 38 || t.keyCode == 33) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
				else if (t.keyCode == 40 || t.keyCode == 34) this.moveSelection((this.selectedIndex + 1) % this.items.length);
				else if (t.keyCode == 36) this.moveSelection(0);
				else if (t.keyCode == 35) this.moveSelection(this.items.length - 1);
				else if (t.keyCode == 13) this.view.focus();
				else if (t.keyCode >= 65 && t.keyCode <= 90 && this.selectedIndex >= 0) {
					let { diagnostic: n } = this.items[this.selectedIndex], r = Cu(n.actions);
					for (let i = 0; i < r.length; i++) if (r[i].toUpperCase().charCodeAt(0) == t.keyCode) {
						let t = lu(this.view.state.field(Q).diagnostics, n);
						t && n.actions[i].apply(e, t.from, t.to);
					}
				} else return;
				t.preventDefault();
			}
		}, n = (e) => {
			for (let t = 0; t < this.items.length; t++) this.items[t].dom.contains(e.target) && this.moveSelection(t);
		};
		this.list = D("ul", {
			tabIndex: 0,
			role: "listbox",
			"aria-label": this.view.state.phrase("Diagnostics"),
			onkeydown: t,
			onclick: n
		}), this.dom = D("div", { class: "cm-panel-lint" }, this.list, D("button", {
			type: "button",
			name: "close",
			"aria-label": this.view.state.phrase("close"),
			onclick: () => yu(this.view)
		}, "×")), this.update();
	}
	get selectedIndex() {
		let e = this.view.state.field(Q).selected;
		if (!e) return -1;
		for (let t = 0; t < this.items.length; t++) if (this.items[t].diagnostic == e.diagnostic) return t;
		return -1;
	}
	update() {
		let { diagnostics: e, selected: t } = this.view.state.field(Q), n = 0, r = !1, i = null, a = /* @__PURE__ */ new Set();
		for (e.between(0, this.view.state.doc.length, (e, o, { spec: s }) => {
			for (let e of s.diagnostics) {
				if (a.has(e)) continue;
				a.add(e);
				let o = -1, s;
				for (let t = n; t < this.items.length; t++) if (this.items[t].diagnostic == e) {
					o = t;
					break;
				}
				o < 0 ? (s = new Eu(this.view, e), this.items.splice(n, 0, s), r = !0) : (s = this.items[o], o > n && (this.items.splice(n, o - n), r = !0)), t && s.diagnostic == t.diagnostic ? s.dom.hasAttribute("aria-selected") || (s.dom.setAttribute("aria-selected", "true"), i = s) : s.dom.hasAttribute("aria-selected") && s.dom.removeAttribute("aria-selected"), n++;
			}
		}); n < this.items.length && !(this.items.length == 1 && this.items[0].diagnostic.from < 0);) r = !0, this.items.pop();
		this.items.length == 0 && (this.items.push(new Eu(this.view, {
			from: -1,
			to: -1,
			severity: "info",
			message: this.view.state.phrase("No diagnostics")
		})), r = !0), i ? (this.list.setAttribute("aria-activedescendant", i.id), this.view.requestMeasure({
			key: this,
			read: () => ({
				sel: i.dom.getBoundingClientRect(),
				panel: this.list.getBoundingClientRect()
			}),
			write: ({ sel: e, panel: t }) => {
				let n = t.height / this.list.offsetHeight;
				e.top < t.top ? this.list.scrollTop -= (t.top - e.top) / n : e.bottom > t.bottom && (this.list.scrollTop += (e.bottom - t.bottom) / n);
			}
		})) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), r && this.sync();
	}
	sync() {
		let e = this.list.firstChild;
		function t() {
			let t = e;
			e = t.nextSibling, t.remove();
		}
		for (let n of this.items) if (n.dom.parentNode == this.list) {
			for (; e != n.dom;) t();
			e = n.dom.nextSibling;
		} else this.list.insertBefore(n.dom, e);
		for (; e;) t();
	}
	moveSelection(e) {
		if (this.selectedIndex < 0) return;
		let t = lu(this.view.state.field(Q).diagnostics, this.items[e].diagnostic);
		t && this.view.dispatch({
			selection: {
				anchor: t.from,
				head: t.to
			},
			scrollIntoView: !0,
			effects: mu.of(t)
		});
	}
	static open(t) {
		return new e(t);
	}
};
function Ou(e, t = "viewBox=\"0 0 40 40\"") {
	return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${t}>${encodeURIComponent(e)}</svg>')`;
}
function ku(e) {
	return Ou(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${e}" fill="none" stroke-width=".7"/>`, "width=\"6\" height=\"3\"");
}
var Au = /*@__PURE__*/ T.baseTheme({
	".cm-diagnostic": {
		padding: "3px 6px 3px 8px",
		marginLeft: "-1px",
		display: "block",
		whiteSpace: "pre-wrap"
	},
	".cm-diagnostic-error": { borderLeft: "5px solid #d11" },
	".cm-diagnostic-warning": { borderLeft: "5px solid orange" },
	".cm-diagnostic-info": { borderLeft: "5px solid #999" },
	".cm-diagnostic-hint": { borderLeft: "5px solid #66d" },
	".cm-diagnosticAction": {
		font: "inherit",
		border: "none",
		padding: "2px 4px",
		backgroundColor: "#444",
		color: "white",
		borderRadius: "3px",
		marginLeft: "8px",
		cursor: "pointer"
	},
	".cm-diagnosticSource": {
		fontSize: "70%",
		opacity: .7
	},
	".cm-lintRange": {
		backgroundPosition: "left bottom",
		backgroundRepeat: "repeat-x",
		paddingBottom: "0.7px"
	},
	".cm-lintRange-error": { backgroundImage: /*@__PURE__*/ ku("#f11") },
	".cm-lintRange-warning": { backgroundImage: /*@__PURE__*/ ku("orange") },
	".cm-lintRange-info": { backgroundImage: /*@__PURE__*/ ku("#999") },
	".cm-lintRange-hint": { backgroundImage: /*@__PURE__*/ ku("#66d") },
	".cm-lintRange-active": { backgroundColor: "#ffdd9980" },
	".cm-tooltip-lint": {
		padding: 0,
		margin: 0
	},
	".cm-lintPoint": {
		position: "relative",
		"&:after": {
			content: "\"\"",
			position: "absolute",
			bottom: 0,
			left: "-2px",
			borderLeft: "3px solid transparent",
			borderRight: "3px solid transparent",
			borderBottom: "4px solid #d11"
		}
	},
	".cm-lintPoint-warning": { "&:after": { borderBottomColor: "orange" } },
	".cm-lintPoint-info": { "&:after": { borderBottomColor: "#999" } },
	".cm-lintPoint-hint": { "&:after": { borderBottomColor: "#66d" } },
	".cm-panel.cm-panel-lint": {
		position: "relative",
		"& ul": {
			maxHeight: "100px",
			overflowY: "auto",
			"& [aria-selected]": {
				backgroundColor: "#ddd",
				"& u": { textDecoration: "underline" }
			},
			"&:focus [aria-selected]": {
				background_fallback: "#bdf",
				backgroundColor: "Highlight",
				color_fallback: "white",
				color: "HighlightText"
			},
			"& u": { textDecoration: "none" },
			padding: 0,
			margin: 0
		},
		"& [name=close]": {
			position: "absolute",
			top: "0",
			right: "2px",
			background: "inherit",
			border: "none",
			font: "inherit",
			padding: 0,
			margin: 0
		}
	},
	"&dark .cm-lintRange-active": { backgroundColor: "#86714a80" },
	"&dark .cm-panel.cm-panel-lint ul": { "& [aria-selected]": { backgroundColor: "#2e343e" } }
});
function ju(e) {
	return e == "error" ? 4 : e == "warning" ? 3 : e == "info" ? 2 : 1;
}
function Mu(e) {
	let t = "hint", n = 1;
	for (let r of e) {
		let e = ju(r.severity);
		e > n && (n = e, t = r.severity);
	}
	return t;
}
var Nu = /*@__PURE__*/ ne(gu, { hideOn: uu }), Pu = [
	Q,
	/*@__PURE__*/ T.decorations.compute([Q], (e) => {
		let { selected: t, panel: n } = e.field(Q);
		return !t || !n || t.from == t.to ? O.none : O.set([hu.range(t.from, t.to)]);
	}),
	Nu,
	Au
], Fu = [
	v(),
	ve(),
	xe(),
	Jo(),
	lr(),
	re(),
	ie(),
	o.allowMultipleSelections.of(!0),
	Fn(),
	hr(vr, { fallback: !0 }),
	Or(),
	fo(),
	ko(),
	ye(),
	_e(),
	te(),
	dl(),
	be.of([
		...vo,
		...Xc,
		...eu,
		...fs,
		...er,
		...Ao,
		...bu
	])
];
Ce([], "FeaturesCtx"), Ce({}, "CrepeCtx");
function Iu(e) {
	return e.use("FeaturesCtx");
}
function Lu(e) {
	return (t) => {
		Iu(t).update((t) => t.includes(e) ? t : [...t, e]);
	};
}
var Ru = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    fill=\"none\"\n    viewBox=\"0 0 24 24\"\n    stroke-width=\"1.5\"\n    stroke=\"currentColor\"\n    class=\"w-6 h-6\"\n  >\n    <path\n      stroke-linecap=\"round\"\n      stroke-linejoin=\"round\"\n      d=\"M19.5 8.25l-7.5 7.5-7.5-7.5\"\n    />\n  </svg>\n", zu = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <g clip-path=\"url(#clip0_1098_15553)\">\n      <path\n        d=\"M18.3007 5.70973C17.9107 5.31973 17.2807 5.31973 16.8907 5.70973L12.0007 10.5897L7.1107 5.69973C6.7207 5.30973 6.0907 5.30973 5.7007 5.69973C5.3107 6.08973 5.3107 6.71973 5.7007 7.10973L10.5907 11.9997L5.7007 16.8897C5.3107 17.2797 5.3107 17.9097 5.7007 18.2997C6.0907 18.6897 6.7207 18.6897 7.1107 18.2997L12.0007 13.4097L16.8907 18.2997C17.2807 18.6897 17.9107 18.6897 18.3007 18.2997C18.6907 17.9097 18.6907 17.2797 18.3007 16.8897L13.4107 11.9997L18.3007 7.10973C18.6807 6.72973 18.6807 6.08973 18.3007 5.70973Z\"\n      />\n    </g>\n    <defs>\n      <clipPath id=\"clip0_1098_15553\">\n        <rect width=\"24\" height=\"24\" />\n      </clipPath>\n    </defs>\n  </svg>\n", Bu = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    height=\"24px\"\n    viewBox=\"0 -960 960 960\"\n    width=\"24px\"\n    fill=\"none\"\n  >\n    <path\n      d=\"M360-240q-33 0-56.5-23.5T280-320v-480q0-33 23.5-56.5T360-880h360q33 0 56.5 23.5T800-800v480q0 33-23.5 56.5T720-240H360Zm0-80h360v-480H360v480ZM200-80q-33 0-56.5-23.5T120-160v-560h80v560h440v80H200Zm160-240v-480 480Z\"\n    />\n  </svg>\n", Vu = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <g clip-path=\"url(#clip0_1013_1585)\">\n      <path\n        d=\"M14.06 9.02L14.98 9.94L5.92 19H5V18.08L14.06 9.02ZM17.66 3C17.41 3 17.15 3.1 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C18.17 3.09 17.92 3 17.66 3ZM14.06 6.19L3 17.25V21H6.75L17.81 9.94L14.06 6.19Z\"\n      />\n    </g>\n    <defs>\n      <clipPath id=\"clip0_1013_1585\">\n        <rect width=\"24\" height=\"24\" />\n      </clipPath>\n    </defs>\n  </svg>\n", Hu = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    fill=\"none\"\n    viewBox=\"0 0 24 24\"\n    stroke-width=\"1.5\"\n    stroke=\"currentColor\"\n    class=\"w-6 h-6\"\n  >\n    <path\n      stroke-linecap=\"round\"\n      stroke-linejoin=\"round\"\n      d=\"M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z\"\n    />\n  </svg>\n", Uu = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    height=\"24px\"\n    viewBox=\"0 -960 960 960\"\n    width=\"24px\"\n  >\n    <path\n      d=\"m644-428-58-58q9-47-27-88t-93-32l-58-58q17-8 34.5-12t37.5-4q75 0 127.5 52.5T660-500q0 20-4 37.5T644-428Zm128 126-58-56q38-29 67.5-63.5T832-500q-50-101-143.5-160.5T480-720q-29 0-57 4t-55 12l-62-62q41-17 84-25.5t90-8.5q151 0 269 83.5T920-500q-23 59-60.5 109.5T772-302Zm20 246L624-222q-35 11-70.5 16.5T480-200q-151 0-269-83.5T40-500q21-53 53-98.5t73-81.5L56-792l56-56 736 736-56 56ZM222-624q-29 26-53 57t-41 67q50 101 143.5 160.5T480-280q20 0 39-2.5t39-5.5l-36-38q-11 3-21 4.5t-21 1.5q-75 0-127.5-52.5T300-500q0-11 1.5-21t4.5-21l-84-82Zm319 93Zm-151 75Z\"\n    />\n  </svg>\n", Wu = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(Wu || {}), Gu = Ce([], "CodeMirrorThemeCtx"), Ku = T.baseTheme({
	"&light": { backgroundColor: "var(--crepe-color-surface)" },
	"&light .cm-gutters": {
		backgroundColor: "var(--crepe-color-surface)",
		border: "none"
	},
	"&light .cm-panels": {
		backgroundColor: "var(--crepe-color-surface)",
		color: "var(--crepe-color-on-surface)"
	}
}), qu = (e, t = {}) => {
	e.config(Lu(Wu.CodeMirror)).config((e) => {
		let { languages: n = [], theme: r = [] } = t, i = be.of(Xc.concat(Zc)), a = (e) => [
			i,
			Fu,
			e,
			...t.extensions ?? [],
			Ku
		];
		e.inject(Gu, r), e.use(Gu).on((t) => {
			e.update(de.key, (e) => ({
				...e,
				extensions: a(t)
			}));
		}), e.update(de.key, (e) => ({
			extensions: a(r),
			languages: n,
			expandIcon: t.expandIcon || Ru,
			searchIcon: t.searchIcon || Hu,
			clearSearchIcon: t.clearSearchIcon || zu,
			searchPlaceholder: t.searchPlaceholder || "Search language",
			copyText: t.copyText || "Copy",
			copyIcon: t.copyIcon || Bu,
			onCopy: t.onCopy || (() => {}),
			noResultText: t.noResultText || "No result",
			renderLanguage: t.renderLanguage || e.renderLanguage,
			renderPreview: t.renderPreview || e.renderPreview,
			previewToggleButton: (e) => [t.previewToggleIcon?.call(t, e) || (e ? Vu : Uu), t.previewToggleText?.call(t, e) || (e ? "Edit" : "Hide")].map((e) => e.trim()).join(" "),
			previewLabel: t.previewLabel || e.previewLabel,
			previewLoading: t.previewLoading || e.previewLoading,
			previewOnlyByDefault: t.previewOnlyByDefault ?? e.previewOnlyByDefault
		}));
	}).use(ge);
};
// node_modules/.pnpm/@codemirror+language-data@6.5.2/node_modules/@codemirror/language-data/dist/index.js
function $(e) {
	return new mn(Rr.define(e));
}
function Ju(e) {
	return import("./dist-O5mIWZAQ.js").then((t) => t.sql({ dialect: t[e] }));
}
var Yu = [
	/*@__PURE__*/ z.of({
		name: "C",
		extensions: [
			"c",
			"h",
			"ino"
		],
		load() {
			return import("./dist-kwiq1NZh.js").then((e) => e.cpp());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "C++",
		alias: ["cpp"],
		extensions: [
			"cpp",
			"c++",
			"cc",
			"cxx",
			"hpp",
			"h++",
			"hh",
			"hxx"
		],
		load() {
			return import("./dist-kwiq1NZh.js").then((e) => e.cpp());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "CQL",
		alias: ["cassandra"],
		extensions: ["cql"],
		load() {
			return Ju("Cassandra");
		}
	}),
	/*@__PURE__*/ z.of({
		name: "CSS",
		extensions: ["css"],
		load() {
			return import("./dist-WDLjhgtT.js").then((e) => e.i).then((e) => e.css());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Go",
		extensions: ["go"],
		load() {
			return import("./dist-Dc9_JtnE.js").then((e) => e.go());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "HTML",
		alias: ["xhtml"],
		extensions: [
			"html",
			"htm",
			"handlebars",
			"hbs"
		],
		load() {
			return import("./dist-BB3vIoVk.js").then((e) => e.html());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Java",
		extensions: ["java"],
		load() {
			return import("./dist-C6b5D7iH.js").then((e) => e.java());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "JavaScript",
		alias: [
			"ecmascript",
			"js",
			"node"
		],
		extensions: [
			"js",
			"mjs",
			"cjs"
		],
		load() {
			return import("./dist-DfX2CqLI.js").then((e) => e.t).then((e) => e.javascript());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Jinja",
		extensions: [
			"j2",
			"jinja",
			"jinja2"
		],
		load() {
			return import("./dist-DVMYBLLO.js").then((e) => e.jinja());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "JSON",
		alias: ["json5"],
		extensions: ["json", "map"],
		load() {
			return import("./dist-BweZO0Hs.js").then((e) => e.json());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "JSX",
		extensions: ["jsx"],
		load() {
			return import("./dist-DfX2CqLI.js").then((e) => e.t).then((e) => e.javascript({ jsx: !0 }));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "LESS",
		extensions: ["less"],
		load() {
			return import("./dist-CSyayJfQ.js").then((e) => e.less());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Liquid",
		extensions: ["liquid"],
		load() {
			return import("./dist-T3Fprenu.js").then((e) => e.liquid());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "MariaDB SQL",
		load() {
			return Ju("MariaSQL");
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Markdown",
		extensions: [
			"md",
			"markdown",
			"mkd"
		],
		load() {
			return import("./dist-D0-N8N1l.js").then((e) => e.markdown());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "MS SQL",
		load() {
			return Ju("MSSQL");
		}
	}),
	/*@__PURE__*/ z.of({
		name: "MySQL",
		load() {
			return Ju("MySQL");
		}
	}),
	/*@__PURE__*/ z.of({
		name: "PHP",
		extensions: [
			"php",
			"php3",
			"php4",
			"php5",
			"php7",
			"phtml"
		],
		load() {
			return import("./dist-auwNLeWe.js").then((e) => e.php());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "PLSQL",
		extensions: ["pls"],
		load() {
			return Ju("PLSQL");
		}
	}),
	/*@__PURE__*/ z.of({
		name: "PostgreSQL",
		load() {
			return Ju("PostgreSQL");
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Python",
		extensions: [
			"BUILD",
			"bzl",
			"py",
			"pyw"
		],
		filename: /^(BUCK|BUILD)$/,
		load() {
			return import("./dist-CztGNHw8.js").then((e) => e.python());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Rust",
		extensions: ["rs"],
		load() {
			return import("./dist-bXJEQB1-.js").then((e) => e.rust());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Sass",
		extensions: ["sass"],
		load() {
			return import("./dist-B7Xf5aJC.js").then((e) => e.sass({ indented: !0 }));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "SCSS",
		extensions: ["scss"],
		load() {
			return import("./dist-B7Xf5aJC.js").then((e) => e.sass());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "SQL",
		extensions: ["sql"],
		load() {
			return Ju("StandardSQL");
		}
	}),
	/*@__PURE__*/ z.of({
		name: "SQLite",
		load() {
			return Ju("SQLite");
		}
	}),
	/*@__PURE__*/ z.of({
		name: "TSX",
		extensions: ["tsx"],
		load() {
			return import("./dist-DfX2CqLI.js").then((e) => e.t).then((e) => e.javascript({
				jsx: !0,
				typescript: !0
			}));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "TypeScript",
		alias: ["ts"],
		extensions: [
			"ts",
			"mts",
			"cts"
		],
		load() {
			return import("./dist-DfX2CqLI.js").then((e) => e.t).then((e) => e.javascript({ typescript: !0 }));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "WebAssembly",
		extensions: ["wat", "wast"],
		load() {
			return import("./dist-BzgAEpeO.js").then((e) => e.wast());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "XML",
		alias: [
			"rss",
			"wsdl",
			"xsd"
		],
		extensions: [
			"xml",
			"xsl",
			"xsd",
			"svg"
		],
		load() {
			return import("./dist-CQdFtaw_.js").then((e) => e.xml());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "YAML",
		alias: ["yml"],
		extensions: ["yaml", "yml"],
		load() {
			return import("./dist-6Cn6juod.js").then((e) => e.yaml());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "APL",
		extensions: ["dyalog", "apl"],
		load() {
			return import("./apl-DAOTUjmJ.js").then((e) => $(e.apl));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "PGP",
		alias: ["asciiarmor"],
		extensions: [
			"asc",
			"pgp",
			"sig"
		],
		load() {
			return import("./asciiarmor-DkfbmyUC.js").then((e) => $(e.asciiArmor));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "ASN.1",
		extensions: ["asn", "asn1"],
		load() {
			return import("./asn1-DAFnrk4c.js").then((e) => $(e.asn1({})));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Asterisk",
		filename: /^extensions\.conf$/i,
		load() {
			return import("./asterisk-CGZXyAEA.js").then((e) => $(e.asterisk));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Brainfuck",
		extensions: ["b", "bf"],
		load() {
			return import("./brainfuck-Cqj4uc68.js").then((e) => $(e.brainfuck));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Cobol",
		extensions: ["cob", "cpy"],
		load() {
			return import("./cobol-CDYwFMMk.js").then((e) => $(e.cobol));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "C#",
		alias: ["csharp", "cs"],
		extensions: ["cs"],
		load() {
			return import("./clike-4UmaX4th.js").then((e) => $(e.csharp));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Clojure",
		extensions: [
			"clj",
			"cljc",
			"cljx"
		],
		load() {
			return import("./clojure-CMAXb8E0.js").then((e) => $(e.clojure));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "ClojureScript",
		extensions: ["cljs"],
		load() {
			return import("./clojure-CMAXb8E0.js").then((e) => $(e.clojure));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Closure Stylesheets (GSS)",
		extensions: ["gss"],
		load() {
			return import("./css-FQWHOTIj.js").then((e) => $(e.gss));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "CMake",
		extensions: ["cmake", "cmake.in"],
		filename: /^CMakeLists\.txt$/,
		load() {
			return import("./cmake-aAx0oeo4.js").then((e) => $(e.cmake));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "CoffeeScript",
		alias: ["coffee", "coffee-script"],
		extensions: ["coffee"],
		load() {
			return import("./coffeescript-Bu8RiNbr.js").then((e) => $(e.coffeeScript));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Common Lisp",
		alias: ["lisp"],
		extensions: [
			"cl",
			"lisp",
			"el"
		],
		load() {
			return import("./commonlisp-CdVE5yuH.js").then((e) => $(e.commonLisp));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Cypher",
		extensions: ["cyp", "cypher"],
		load() {
			return import("./cypher-DoNeBDvn.js").then((e) => $(e.cypher));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Cython",
		extensions: [
			"pyx",
			"pxd",
			"pxi"
		],
		load() {
			return import("./python-DcFFCEsS.js").then((e) => $(e.cython));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Crystal",
		extensions: ["cr"],
		load() {
			return import("./crystal-D8QtbbMG.js").then((e) => $(e.crystal));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "D",
		extensions: ["d"],
		load() {
			return import("./d-nKbRcN9b.js").then((e) => $(e.d));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Dart",
		extensions: ["dart"],
		load() {
			return import("./clike-4UmaX4th.js").then((e) => $(e.dart));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "diff",
		extensions: ["diff", "patch"],
		load() {
			return import("./diff-BWVOyxsB.js").then((e) => $(e.diff));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Dockerfile",
		filename: /^Dockerfile$/,
		load() {
			return import("./dockerfile-lYRHMNvH.js").then((e) => $(e.dockerFile));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "DTD",
		extensions: ["dtd"],
		load() {
			return import("./dtd-Cf4flc-z.js").then((e) => $(e.dtd));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Dylan",
		extensions: [
			"dylan",
			"dyl",
			"intr"
		],
		load() {
			return import("./dylan-GMUcNHYD.js").then((e) => $(e.dylan));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "EBNF",
		load() {
			return import("./ebnf-BRhxte40.js").then((e) => $(e.ebnf));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "ECL",
		extensions: ["ecl"],
		load() {
			return import("./ecl-BWek2LdR.js").then((e) => $(e.ecl));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "edn",
		extensions: ["edn"],
		load() {
			return import("./clojure-CMAXb8E0.js").then((e) => $(e.clojure));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Eiffel",
		extensions: ["e"],
		load() {
			return import("./eiffel-qP1GnPGe.js").then((e) => $(e.eiffel));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Elm",
		extensions: ["elm"],
		load() {
			return import("./elm-v7eWW-0Z.js").then((e) => $(e.elm));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Erlang",
		extensions: ["erl"],
		load() {
			return import("./erlang-1Wf_mJF-.js").then((e) => $(e.erlang));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Esper",
		load() {
			return import("./sql-_G2PSLGH.js").then((e) => $(e.esper));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Factor",
		extensions: ["factor"],
		load() {
			return import("./factor-B7YP-R-Y.js").then((e) => $(e.factor));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "FCL",
		load() {
			return import("./fcl-IirCjJsg.js").then((e) => $(e.fcl));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Forth",
		extensions: [
			"forth",
			"fth",
			"4th"
		],
		load() {
			return import("./forth-DXK-L0jT.js").then((e) => $(e.forth));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Fortran",
		extensions: [
			"f",
			"for",
			"f77",
			"f90",
			"f95"
		],
		load() {
			return import("./fortran--IwuQoMF.js").then((e) => $(e.fortran));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "F#",
		alias: ["fsharp"],
		extensions: ["fs"],
		load() {
			return import("./mllike-BUNnvhLw.js").then((e) => $(e.fSharp));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Gas",
		extensions: ["s"],
		load() {
			return import("./gas-D9YL64MR.js").then((e) => $(e.gas));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Gherkin",
		extensions: ["feature"],
		load() {
			return import("./gherkin-CHTx1lSE.js").then((e) => $(e.gherkin));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Groovy",
		extensions: ["groovy", "gradle"],
		filename: /^Jenkinsfile$/,
		load() {
			return import("./groovy-BUqGQkvn.js").then((e) => $(e.groovy));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Haskell",
		extensions: ["hs"],
		load() {
			return import("./haskell-BJ0h2C5S.js").then((e) => $(e.haskell));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Haxe",
		extensions: ["hx"],
		load() {
			return import("./haxe-Bg7TY0vR.js").then((e) => $(e.haxe));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "HXML",
		extensions: ["hxml"],
		load() {
			return import("./haxe-Bg7TY0vR.js").then((e) => $(e.hxml));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "HTTP",
		load() {
			return import("./http-DYbr-MwD.js").then((e) => $(e.http));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "IDL",
		extensions: ["pro"],
		load() {
			return import("./idl-C6fi2Q6-.js").then((e) => $(e.idl));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "JSON-LD",
		alias: ["jsonld"],
		extensions: ["jsonld"],
		load() {
			return import("./javascript-BUKVl4dx.js").then((e) => $(e.jsonld));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Julia",
		extensions: ["jl"],
		load() {
			return import("./julia-CZQzdWXv.js").then((e) => $(e.julia));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Kotlin",
		extensions: ["kt", "kts"],
		load() {
			return import("./clike-4UmaX4th.js").then((e) => $(e.kotlin));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "LiveScript",
		alias: ["ls"],
		extensions: ["ls"],
		load() {
			return import("./livescript-b5hbS8Z3.js").then((e) => $(e.liveScript));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Lua",
		extensions: ["lua"],
		load() {
			return import("./lua-B1j5N8Zu.js").then((e) => $(e.lua));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "mIRC",
		extensions: ["mrc"],
		load() {
			return import("./mirc-Bme4Ui3t.js").then((e) => $(e.mirc));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Mathematica",
		extensions: [
			"m",
			"nb",
			"wl",
			"wls"
		],
		load() {
			return import("./mathematica-DOh0ucds.js").then((e) => $(e.mathematica));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Modelica",
		extensions: ["mo"],
		load() {
			return import("./modelica-D7HT-v5B.js").then((e) => $(e.modelica));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "MUMPS",
		extensions: ["mps"],
		load() {
			return import("./mumps-CXyPmqwI.js").then((e) => $(e.mumps));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Mbox",
		extensions: ["mbox"],
		load() {
			return import("./mbox-Crm1ekE4.js").then((e) => $(e.mbox));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Nginx",
		filename: /nginx.*\.conf$/i,
		load() {
			return import("./nginx--LhP2PTG.js").then((e) => $(e.nginx));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "NSIS",
		extensions: ["nsh", "nsi"],
		load() {
			return import("./nsis-ClksjNbT.js").then((e) => $(e.nsis));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "NTriples",
		extensions: ["nt", "nq"],
		load() {
			return import("./ntriples-vCRyEjhG.js").then((e) => $(e.ntriples));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Objective-C",
		alias: ["objective-c", "objc"],
		extensions: ["m"],
		load() {
			return import("./clike-4UmaX4th.js").then((e) => $(e.objectiveC));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Objective-C++",
		alias: ["objective-c++", "objc++"],
		extensions: ["mm"],
		load() {
			return import("./clike-4UmaX4th.js").then((e) => $(e.objectiveCpp));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "OCaml",
		extensions: [
			"ml",
			"mli",
			"mll",
			"mly"
		],
		load() {
			return import("./mllike-BUNnvhLw.js").then((e) => $(e.oCaml));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Octave",
		extensions: ["m"],
		load() {
			return import("./octave-_7RAdtEm.js").then((e) => $(e.octave));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Oz",
		extensions: ["oz"],
		load() {
			return import("./oz-DJaEZbpN.js").then((e) => $(e.oz));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Pascal",
		extensions: ["p", "pas"],
		load() {
			return import("./pascal-CpqJQwun.js").then((e) => $(e.pascal));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Perl",
		extensions: ["pl", "pm"],
		load() {
			return import("./perl-Dr18xZ4O.js").then((e) => $(e.perl));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Pig",
		extensions: ["pig"],
		load() {
			return import("./pig-Db5OcIHf.js").then((e) => $(e.pig));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "PowerShell",
		extensions: [
			"ps1",
			"psd1",
			"psm1"
		],
		load() {
			return import("./powershell-D3oUVNIv.js").then((e) => $(e.powerShell));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Properties files",
		alias: ["ini", "properties"],
		extensions: [
			"properties",
			"ini",
			"in"
		],
		load() {
			return import("./properties-BUwLDbV6.js").then((e) => $(e.properties));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "ProtoBuf",
		extensions: ["proto"],
		load() {
			return import("./protobuf-Bq3kWTpI.js").then((e) => $(e.protobuf));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Pug",
		alias: ["jade"],
		extensions: ["pug", "jade"],
		load() {
			return import("./pug-Wycwew6N.js").then((e) => $(e.pug));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Puppet",
		extensions: ["pp"],
		load() {
			return import("./puppet-CStR0Ls7.js").then((e) => $(e.puppet));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Q",
		extensions: ["q"],
		load() {
			return import("./q-CNfhog-D.js").then((e) => $(e.q));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "R",
		alias: ["rscript"],
		extensions: ["r", "R"],
		load() {
			return import("./r-B08I36xf.js").then((e) => $(e.r));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "RPM Changes",
		load() {
			return import("./rpm-DSA1RMPT.js").then((e) => $(e.rpmChanges));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "RPM Spec",
		extensions: ["spec"],
		load() {
			return import("./rpm-DSA1RMPT.js").then((e) => $(e.rpmSpec));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Ruby",
		alias: [
			"jruby",
			"macruby",
			"rake",
			"rb",
			"rbx"
		],
		extensions: ["rb"],
		filename: /^(Gemfile|Rakefile)$/,
		load() {
			return import("./ruby-B5j4oXoF.js").then((e) => $(e.ruby));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "SAS",
		extensions: ["sas"],
		load() {
			return import("./sas-BbDqp0Qx.js").then((e) => $(e.sas));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Scala",
		extensions: ["scala"],
		load() {
			return import("./clike-4UmaX4th.js").then((e) => $(e.scala));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Scheme",
		extensions: ["scm", "ss"],
		load() {
			return import("./scheme-BgiHH8Wj.js").then((e) => $(e.scheme));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Shell",
		alias: [
			"bash",
			"sh",
			"zsh"
		],
		extensions: [
			"sh",
			"ksh",
			"bash"
		],
		filename: /^PKGBUILD$/,
		load() {
			return import("./shell-DvhIPpgi.js").then((e) => $(e.shell));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Sieve",
		extensions: ["siv", "sieve"],
		load() {
			return import("./sieve-DNL5zO2I.js").then((e) => $(e.sieve));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Smalltalk",
		extensions: ["st"],
		load() {
			return import("./smalltalk-DhXhOvsV.js").then((e) => $(e.smalltalk));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Solr",
		load() {
			return import("./solr-B4Go315h.js").then((e) => $(e.solr));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "SML",
		extensions: [
			"sml",
			"sig",
			"fun",
			"smackspec"
		],
		load() {
			return import("./mllike-BUNnvhLw.js").then((e) => $(e.sml));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "SPARQL",
		alias: ["sparul"],
		extensions: ["rq", "sparql"],
		load() {
			return import("./sparql-CryENGFv.js").then((e) => $(e.sparql));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Spreadsheet",
		alias: ["excel", "formula"],
		load() {
			return import("./spreadsheet-DU5i2Z6w.js").then((e) => $(e.spreadsheet));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Squirrel",
		extensions: ["nut"],
		load() {
			return import("./clike-4UmaX4th.js").then((e) => $(e.squirrel));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Stylus",
		extensions: ["styl"],
		load() {
			return import("./stylus-BW3SURu1.js").then((e) => $(e.stylus));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Swift",
		extensions: ["swift"],
		load() {
			return import("./swift-C4VMgzlm.js").then((e) => $(e.swift));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "sTeX",
		load() {
			return import("./stex-Do_xXuO4.js").then((e) => $(e.stex));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "LaTeX",
		alias: ["tex"],
		extensions: [
			"text",
			"ltx",
			"tex"
		],
		load() {
			return import("./stex-Do_xXuO4.js").then((e) => $(e.stex));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "SystemVerilog",
		extensions: [
			"v",
			"sv",
			"svh"
		],
		load() {
			return import("./verilog-C_ldm6n7.js").then((e) => $(e.verilog));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Tcl",
		extensions: ["tcl"],
		load() {
			return import("./tcl-WSKvha_r.js").then((e) => $(e.tcl));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Textile",
		extensions: ["textile"],
		load() {
			return import("./textile-CBicNMFj.js").then((e) => $(e.textile));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "TiddlyWiki",
		load() {
			return import("./tiddlywiki-C5lpJ0N4.js").then((e) => $(e.tiddlyWiki));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Tiki wiki",
		load() {
			return import("./tiki-5CEQIBB5.js").then((e) => $(e.tiki));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "TOML",
		extensions: ["toml"],
		load() {
			return import("./toml-DKgINPfN.js").then((e) => $(e.toml));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Troff",
		extensions: [
			"1",
			"2",
			"3",
			"4",
			"5",
			"6",
			"7",
			"8",
			"9"
		],
		load() {
			return import("./troff-CUNSy2t-.js").then((e) => $(e.troff));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "TTCN",
		extensions: [
			"ttcn",
			"ttcn3",
			"ttcnpp"
		],
		load() {
			return import("./ttcn-r9ltkO_m.js").then((e) => $(e.ttcn));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "TTCN_CFG",
		extensions: ["cfg"],
		load() {
			return import("./ttcn-cfg-ChnizI51.js").then((e) => $(e.ttcnCfg));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Turtle",
		extensions: ["ttl"],
		load() {
			return import("./turtle-BpAA6yNt.js").then((e) => $(e.turtle));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Web IDL",
		extensions: ["webidl"],
		load() {
			return import("./webidl-DI8x0yDG.js").then((e) => $(e.webIDL));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "VB.NET",
		extensions: ["vb"],
		load() {
			return import("./vb-Ca_XjHI9.js").then((e) => $(e.vb));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "VBScript",
		extensions: ["vbs"],
		load() {
			return import("./vbscript-C-AVnjSx.js").then((e) => $(e.vbScript));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Velocity",
		extensions: ["vtl"],
		load() {
			return import("./velocity-DkhrWbSN.js").then((e) => $(e.velocity));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Verilog",
		extensions: ["v"],
		load() {
			return import("./verilog-C_ldm6n7.js").then((e) => $(e.verilog));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "VHDL",
		extensions: ["vhd", "vhdl"],
		load() {
			return import("./vhdl-k5UWdFl7.js").then((e) => $(e.vhdl));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "XQuery",
		extensions: [
			"xy",
			"xquery",
			"xq",
			"xqm",
			"xqy"
		],
		load() {
			return import("./xquery-CvCWWq6M.js").then((e) => $(e.xQuery));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Yacas",
		extensions: ["ys"],
		load() {
			return import("./yacas-BioqmUvp.js").then((e) => $(e.yacas));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Z80",
		extensions: ["z80"],
		load() {
			return import("./z80-SkgVR2uf.js").then((e) => $(e.z80));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "MscGen",
		extensions: [
			"mscgen",
			"mscin",
			"msc"
		],
		load() {
			return import("./mscgen-C_npc-2E.js").then((e) => $(e.mscgen));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Xù",
		extensions: ["xu"],
		load() {
			return import("./mscgen-C_npc-2E.js").then((e) => $(e.xu));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "MsGenny",
		extensions: ["msgenny"],
		load() {
			return import("./mscgen-C_npc-2E.js").then((e) => $(e.msgenny));
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Vue",
		extensions: ["vue"],
		load() {
			return import("./dist-BFERiVJI.js").then((e) => e.vue());
		}
	}),
	/*@__PURE__*/ z.of({
		name: "Angular Template",
		load() {
			return import("./dist-DIrO-E1p.js").then((e) => e.angular());
		}
	})
], Xu = (e) => `var(--nowo-milkdown-code-${e})`, Zu = dr.define([
	{
		tag: [
			I.keyword,
			I.modifier,
			I.operatorKeyword,
			I.controlKeyword,
			I.definitionKeyword,
			I.moduleKeyword
		],
		color: Xu("keyword")
	},
	{
		tag: [
			I.string,
			I.special(I.string),
			I.regexp,
			I.escape
		],
		color: Xu("string")
	},
	{
		tag: [
			I.comment,
			I.lineComment,
			I.blockComment,
			I.docComment
		],
		color: Xu("comment"),
		fontStyle: "italic"
	},
	{
		tag: [
			I.number,
			I.bool,
			I.null,
			I.atom,
			I.unit
		],
		color: Xu("number")
	},
	{
		tag: [
			I.function(I.variableName),
			I.function(I.propertyName),
			I.macroName
		],
		color: Xu("function")
	},
	{
		tag: [
			I.typeName,
			I.className,
			I.namespace,
			I.standard(I.typeName)
		],
		color: Xu("type")
	},
	{
		tag: [
			I.propertyName,
			I.attributeName,
			I.labelName
		],
		color: Xu("property")
	},
	{
		tag: [I.tagName, I.angleBracket],
		color: Xu("tag")
	},
	{
		tag: [
			I.meta,
			I.processingInstruction,
			I.annotation
		],
		color: Xu("meta")
	},
	{
		tag: [I.heading, I.strong],
		fontWeight: "700"
	},
	{
		tag: I.emphasis,
		fontStyle: "italic"
	},
	{
		tag: I.link,
		textDecoration: "underline"
	},
	{
		tag: I.invalid,
		color: Xu("invalid")
	}
]), Qu = /* @__PURE__ */ e({
	addCodeMirror: () => ed,
	codeMirrorConfig: () => $u
});
function $u(e, t) {
	return {
		extensions: [
			T.cspNonce.of(e.nonce),
			T.contentAttributes.of({ "aria-label": Te(e, "code.content") }),
			hr(Zu)
		],
		languages: Yu,
		searchPlaceholder: Te(e, "code.language"),
		copyText: Te(e, "code.copy"),
		noResultText: Te(e, "suggest.empty"),
		previewLabel: Te(e, "code.preview"),
		renderPreview: (n, r, i) => {
			if (!t || n.toLowerCase() !== "mermaid" || r.trim() === "") return null;
			we(r, e.nonce, e.dark(), Te(e, "slash.mermaid")).then((e) => {
				let t = document.createElement("div");
				t.className = "nowo-md-mermaid", t.append(e), i(t);
			}, (e) => {
				let t = document.createElement("p");
				t.className = "nowo-milkdown-preview-error", t.textContent = e instanceof Error ? e.message : String(e), i(t);
			});
		}
	};
}
function ed(e, t, n) {
	e.addFeature(qu, $u(t, n));
}
export { R as A, $e as B, Rn as C, gn as D, xn as E, M as F, tt as H, A as I, Ae as L, St as M, I as N, $t as O, Ee as P, j as R, Mn as S, In as T, N as V, sn as _, ao as a, ed as addCodeMirror, en as b, oi as c, $u as codeMirrorConfig, U as d, ji as f, mn as g, z as h, Zi as i, _t as j, tn as k, ai as l, L as m, qi as n, H as o, rn as p, Xi as r, V as s, Qu as t, ki as u, kr as v, Ln as w, An as x, Nn as y, Ze as z };
