import { n as e } from "./rolldown-runtime-BIlKYjNY.js";
import { A as t, B as n, C as r, D as i, E as a, F as o, G as s, H as c, I as l, J as u, K as d, L as f, M as p, N as m, O as h, P as g, Q as _, R as v, S as ee, T as te, U as y, V as b, W as x, X as S, Y as ne, Z as C, _ as re, a as w, b as ie, c as ae, d as oe, f as se, g as ce, h as le, i as ue, j as de, k as T, l as fe, m as pe, n as me, o as he, p as ge, q as E, r as D, s as _e, t as ve, u as ye, v as be, w as xe, x as Se, y as Ce, z as we } from "./code-block-DGagXoBD.js";
import { $t as Te } from "./lib-BOIDmxsk.js";
import { t as Ee } from "./mermaid-DlHlMzRD.js";
import { a as De } from "./runtime-DdFbD5Nl.js";
// node_modules/.pnpm/@lezer+common@1.5.5/node_modules/@lezer/common/dist/index.js
var Oe = 1024, ke = 0, O = class {
	constructor(e, t) {
		this.from = e, this.to = t;
	}
}, k = class {
	constructor(e = {}) {
		this.id = ke++, this.perNode = !!e.perNode, this.deserialize = e.deserialize || (() => {
			throw Error("This node type doesn't define a deserialize function");
		}), this.combine = e.combine || null;
	}
	add(e) {
		if (this.perNode) throw RangeError("Can't add per-node props to node types");
		return typeof e != "function" && (e = A.match(e)), (t) => {
			let n = e(t);
			return n === void 0 ? null : [this, n];
		};
	}
};
k.closedBy = new k({ deserialize: (e) => e.split(" ") }), k.openedBy = new k({ deserialize: (e) => e.split(" ") }), k.group = new k({ deserialize: (e) => e.split(" ") }), k.isolate = new k({ deserialize: (e) => {
	if (e && e != "rtl" && e != "ltr" && e != "auto") throw RangeError("Invalid value for isolate: " + e);
	return e || "auto";
} }), k.contextHash = new k({ perNode: !0 }), k.lookAhead = new k({ perNode: !0 }), k.mounted = new k({ perNode: !0 });
var Ae = class {
	constructor(e, t, n, r = !1) {
		this.tree = e, this.overlay = t, this.parser = n, this.bracketed = r;
	}
	static get(e) {
		return e && e.props && e.props[k.mounted.id];
	}
}, je = Object.create(null), A = class e {
	constructor(e, t, n, r = 0) {
		this.name = e, this.props = t, this.id = n, this.flags = r;
	}
	static define(t) {
		let n = t.props && t.props.length ? Object.create(null) : je, r = +!!t.top | (t.skipped ? 2 : 0) | (t.error ? 4 : 0) | (t.name == null ? 8 : 0), i = new e(t.name || "", n, t.id, r);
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
			let t = this.prop(k.group);
			return t ? t.indexOf(e) > -1 : !1;
		}
		return this.id == e;
	}
	static match(e) {
		let t = Object.create(null);
		for (let n in e) for (let r of n.split(" ")) t[r] = e[n];
		return (e) => {
			for (let n = e.prop(k.group), r = -1; r < (n ? n.length : 0); r++) {
				let i = t[r < 0 ? e.name : n[r]];
				if (i) return i;
			}
		};
	}
};
A.none = new A("", Object.create(null), 0, 8);
var Me = class e {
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
			n.push(r ? new A(e.name, r, e.id, e.flags) : e);
		}
		return new e(n);
	}
}, Ne = /* @__PURE__ */ new WeakMap(), Pe = /* @__PURE__ */ new WeakMap(), j;
(function(e) {
	e[e.ExcludeBuffers = 1] = "ExcludeBuffers", e[e.IncludeAnonymous = 2] = "IncludeAnonymous", e[e.IgnoreMounts = 4] = "IgnoreMounts", e[e.IgnoreOverlays = 8] = "IgnoreOverlays", e[e.EnterBracketed = 16] = "EnterBracketed";
})(j ||= {});
var M = class e {
	constructor(e, t, n, r, i) {
		if (this.type = e, this.children = t, this.positions = n, this.length = r, this.props = null, i && i.length) {
			this.props = Object.create(null);
			for (let [e, t] of i) this.props[typeof e == "number" ? e : e.id] = t;
		}
	}
	toString() {
		let e = Ae.get(this);
		if (e && !e.overlay) return e.tree.toString();
		let t = "";
		for (let e of this.children) {
			let n = e.toString();
			n && (t && (t += ","), t += n);
		}
		return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (t.length ? "(" + t + ")" : "") : t;
	}
	cursor(e = 0) {
		return new qe(this.topNode, e);
	}
	cursorAt(e, t = 0, n = 0) {
		let r = new qe(Ne.get(this) || this.topNode);
		return r.moveTo(e, t), Ne.set(this, r._tree), r;
	}
	get topNode() {
		return new N(this, 0, 0, null);
	}
	resolve(e, t = 0) {
		let n = Re(Ne.get(this) || this.topNode, e, t, !1);
		return Ne.set(this, n), n;
	}
	resolveInner(e, t = 0) {
		let n = Re(Pe.get(this) || this.topNode, e, t, !0);
		return Pe.set(this, n), n;
	}
	resolveStack(e, t = 0) {
		return Ke(this, e, t);
	}
	iterate(e) {
		let { enter: t, leave: n, from: r = 0, to: i = this.length } = e, a = e.mode || 0, o = (a & j.IncludeAnonymous) > 0;
		for (let e = this.cursor(a | j.IncludeAnonymous);;) {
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
		return this.children.length <= 8 ? this : Qe(A.none, this.children, this.positions, 0, this.children.length, 0, this.length, (t, n, r) => new e(this.type, t, n, r, this.propValues), t.makeTree || ((t, n, r) => new e(A.none, t, n, r)));
	}
	static build(e) {
		return Ye(e);
	}
};
M.empty = new M(A.none, [], [], 0);
var Fe = class e {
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
}, Ie = class e {
	constructor(e, t, n) {
		this.buffer = e, this.length = t, this.set = n;
	}
	get type() {
		return A.none;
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
		for (let s = e; s != t && !(Le(i, r, a[s + 1], a[s + 2]) && (o = s, n > 0)); s = a[s + 3]);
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
function Le(e, t, n, r) {
	switch (e) {
		case -2: return n < t;
		case -1: return r >= t && n < t;
		case 0: return n < t && r > t;
		case 1: return n <= t && r > t;
		case 2: return r > t;
		case 4: return !0;
	}
}
function Re(e, t, n, r) {
	for (; e.from == e.to || (n < 1 ? e.from >= t : e.from > t) || (n > -1 ? e.to <= t : e.to < t);) {
		let t = !r && e instanceof N && e.index < 0 ? null : e.parent;
		if (!t) return e;
		e = t;
	}
	let i = r ? 0 : j.IgnoreOverlays;
	if (r) for (let r = e, a = r.parent; a; r = a, a = r.parent) r instanceof N && r.index < 0 && a.enter(t, n, i)?.from != r.from && (e = a);
	for (;;) {
		let r = e.enter(t, n, i);
		if (!r) return e;
		e = r;
	}
}
var ze = class {
	cursor(e = 0) {
		return new qe(this, e);
	}
	getChild(e, t = null, n = null) {
		let r = Be(this, e, t, n);
		return r.length ? r[0] : null;
	}
	getChildren(e, t = null, n = null) {
		return Be(this, e, t, n);
	}
	resolve(e, t = 0) {
		return Re(this, e, t, !1);
	}
	resolveInner(e, t = 0) {
		return Re(this, e, t, !0);
	}
	matchContext(e) {
		return Ve(this.parent, e);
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
}, N = class e extends ze {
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
				if (a & j.EnterBracketed && l instanceof M && (d = Ae.get(l)) && !d.overlay && d.bracketed && r >= u && r <= u + l.length || Le(i, r, u, u + l.length)) {
					if (l instanceof Ie) {
						if (a & j.ExcludeBuffers) continue;
						let e = l.findChild(0, l.buffer.length, n, r - u, i);
						if (e > -1) return new Ue(new He(o, l, t, u), null, e);
					} else if (a & j.IncludeAnonymous || !l.type.isAnonymous || Je(l)) {
						let s;
						if (!(a & j.IgnoreMounts) && (s = Ae.get(l)) && !s.overlay) return new e(s.tree, u, t, o);
						let c = new e(l, u, t, o);
						return a & j.IncludeAnonymous || !c.type.isAnonymous ? c : c.nextChild(n < 0 ? l.children.length - 1 : 0, n, r, i, a);
					}
				}
			}
			if (a & j.IncludeAnonymous || !o.type.isAnonymous || (t = o.index >= 0 ? o.index + n : n < 0 ? -1 : o._parent._tree.children.length, o = o._parent, !o)) return null;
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
		if (!(r & j.IgnoreOverlays) && (i = Ae.get(this._tree)) && i.overlay) {
			let a = t - this.from, o = r & j.EnterBracketed && i.bracketed;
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
function Be(e, t, n, r) {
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
function Ve(e, t, n = t.length - 1) {
	for (let r = e; n >= 0; r = r.parent) {
		if (!r) return !1;
		if (!r.type.isAnonymous) {
			if (t[n] && t[n] != r.name) return !1;
			n--;
		}
	}
	return !0;
}
var He = class {
	constructor(e, t, n, r) {
		this.parent = e, this.buffer = t, this.index = n, this.start = r;
	}
}, Ue = class e extends ze {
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
		if (r & j.ExcludeBuffers) return null;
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
		return new M(this.type, e, t, this.to - this.from);
	}
	toString() {
		return this.context.buffer.childString(this.index);
	}
};
function We(e) {
	if (!e.length) return null;
	let t = 0, n = e[0];
	for (let r = 1; r < e.length; r++) {
		let i = e[r];
		(i.from > n.from || i.to < n.to) && (n = i, t = r);
	}
	let r = n instanceof N && n.index < 0 ? null : n.parent, i = e.slice();
	return r ? i[t] = r : i.splice(t, 1), new Ge(i, n);
}
var Ge = class {
	constructor(e, t) {
		this.heads = e, this.node = t;
	}
	get next() {
		return We(this.heads);
	}
};
function Ke(e, t, n) {
	let r = e.resolveInner(t, n), i = null;
	for (let e = r instanceof N ? r : r.context.parent; e; e = e.parent) if (e.index < 0) {
		let a = e.parent;
		(i ||= [r]).push(a.resolve(t, n)), e = a;
	} else {
		let a = Ae.get(e.tree);
		if (a && a.overlay && a.overlay[0].from <= t && a.overlay[a.overlay.length - 1].to >= t) {
			let o = new N(a.tree, a.overlay[0].from + e.from, -1, e);
			(i ||= [r]).push(Re(o, t, n, !1));
		}
	}
	return i ? We(i) : r;
}
var qe = class {
	get name() {
		return this.type.name;
	}
	constructor(e, t = 0) {
		if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = t & ~j.EnterBracketed, e instanceof N) this.yieldNode(e);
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
		return e ? e instanceof N ? (this.buffer = null, this.yieldNode(e)) : (this.buffer = e.context, this.yieldBuf(e.index, e.type)) : !1;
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
		return this.buffer ? n & j.ExcludeBuffers ? !1 : this.enterChild(1, e, t) : this.yield(this._tree.enter(e, t, n));
	}
	parent() {
		if (!this.buffer) return this.yieldNode(this.mode & j.IncludeAnonymous ? this._tree._parent : this._tree.parent);
		if (this.stack.length) return this.yieldBuf(this.stack.pop());
		let e = this.mode & j.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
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
			if (this.mode & j.IncludeAnonymous || e instanceof Ie || !e.type.isAnonymous || Je(e)) return !1;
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
		for (let e = n; e < this.stack.length; e++) t = new Ue(this.buffer, t, this.stack[e]);
		return this.bufferNode = new Ue(this.buffer, t, this.index);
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
		if (!this.buffer) return Ve(this.node.parent, e);
		let { buffer: t } = this.buffer, { types: n } = t.set;
		for (let r = e.length - 1, i = this.stack.length - 1; r >= 0; i--) {
			if (i < 0) return Ve(this._tree, e, r);
			let a = n[t.buffer[this.stack[i]]];
			if (!a.isAnonymous) {
				if (e[r] && e[r] != a.name) return !1;
				r--;
			}
		}
		return !0;
	}
};
function Je(e) {
	return e.children.some((e) => e instanceof Ie || !e.type.isAnonymous || Je(e));
}
function Ye(e) {
	let { buffer: t, nodeSet: n, maxBufferLength: r = Oe, reused: i = [], minRepeatType: a = n.types.length } = e, o = Array.isArray(t) ? new Fe(t, t.length) : t, s = n.types, c = 0, l = 0;
	function u(e, t, _, v, ee, te) {
		let { id: y, start: b, end: x, size: S } = o, ne = l, C = c;
		if (S < 0) {
			if (o.next(), S == -1) {
				let t = i[y];
				_.push(t), v.push(b - e);
				return;
			}
			if (S == -3) {
				c = y;
				return;
			}
			if (S == -4) {
				l = y;
				return;
			}
			throw RangeError(`Unrecognized record size: ${S}`);
		}
		let re = s[y], w, ie, ae = b - e;
		if (x - b <= r && (ie = h(o.pos - t, ee))) {
			let t = new Uint16Array(ie.size - ie.skip), r = o.pos - ie.size, i = t.length;
			for (; o.pos > r;) i = g(ie.start, t, i);
			w = new Ie(t, x - ie.start, n), ae = ie.start - e;
		} else {
			let e = o.pos - S;
			o.next();
			let t = [], s = [], c = y >= a ? y : -1, h = 0, g = x, _ = ne;
			for (; o.pos > e;) c >= 0 && o.id == c && o.size >= 0 ? (o.end <= g - r && (p(t, s, b, h, o.end, g, c, _, C), h = t.length, g = o.end, _ = l), o.next()) : te > 2500 ? d(b, e, t, s) : (c >= 0 && o.size == -1 && i[o.id].type == n.types[c] && (h < t.length && p(t, s, b, h, o.end, g, c, _, C), h = t.length + 1, g = o.start, _ = l), u(b, e, t, s, c, te + 1));
			if (c >= 0 && h > 0 && h < t.length && p(t, s, b, h, b, g, c, _, C), t.reverse(), s.reverse(), c > -1 && h > 0) {
				let e = f(re, C);
				w = Qe(re, t, s, 0, t.length, 0, x - b, e, e);
			} else w = m(re, t, s, x - b, ne - x, C);
		}
		_.push(w), v.push(ae);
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
			i.push(new Ie(t, s[2] - r, n)), a.push(r - e);
		}
	}
	function f(e, t) {
		return (n, r, i) => {
			let a = 0, o = n.length - 1, s, c;
			if (o >= 0 && (s = n[o]) instanceof M) {
				if (!o && s.type == e && s.length == i) return s;
				(c = s.prop(k.lookAhead)) && (a = r[o] + s.length + c - i);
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
			let e = [k.contextHash, a];
			o = o ? [e].concat(o) : [e];
		}
		if (i > 25) {
			let e = [k.lookAhead, i];
			o = o ? [e].concat(o) : [e];
		}
		return new M(e, t, n, r, o);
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
	let ee = e.length ?? (_.length ? v[0] + _[0].length : 0);
	return new M(s[e.topID], _.reverse(), v.reverse(), ee);
}
var Xe = /* @__PURE__ */ new WeakMap();
function Ze(e, t) {
	if (!e.isAnonymous || t instanceof Ie || t.type != e) return 1;
	let n = Xe.get(t);
	if (n == null) {
		n = 1;
		for (let r of t.children) {
			if (r.type != e || !(r instanceof M)) {
				n = 1;
				break;
			}
			n += Ze(e, r);
		}
		Xe.set(t, n);
	}
	return n;
}
function Qe(e, t, n, r, i, a, o, s, c) {
	let l = 0;
	for (let n = r; n < i; n++) l += Ze(e, t[n]);
	let u = Math.ceil(l * 1.5 / 8), d = [], f = [];
	function p(t, n, r, i, o) {
		for (let s = r; s < i;) {
			let r = s, l = n[s], m = Ze(e, t[s]);
			for (s++; s < i; s++) {
				let n = Ze(e, t[s]);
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
				d.push(Qe(e, t, n, r, s, l, i, null, c));
			}
			f.push(l + o - a);
		}
	}
	return p(t, n, r, i, 0), (s || c)(d, f, o);
}
var $e = class {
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
		e instanceof Ue ? this.setBuffer(e.context.buffer, e.index, t) : e instanceof N && this.map.set(e.tree, t);
	}
	get(e) {
		return e instanceof Ue ? this.getBuffer(e.context.buffer, e.index) : e instanceof N ? this.map.get(e.tree) : void 0;
	}
	cursorSet(e, t) {
		e.buffer ? this.setBuffer(e.buffer.buffer, e.index, t) : this.map.set(e.tree, t);
	}
	cursorGet(e) {
		return e.buffer ? this.getBuffer(e.buffer.buffer, e.index) : this.map.get(e.tree);
	}
}, et = class e {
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
}, tt = class {
	startParse(e, t, n) {
		return typeof e == "string" && (e = new nt(e)), n = n ? n.length ? n.map((e) => new O(e.from, e.to)) : [new O(0, 0)] : [new O(0, e.length)], this.createParse(e, t || [], n);
	}
	parse(e, t, n) {
		let r = this.startParse(e, t, n);
		for (;;) {
			let e = r.advance();
			if (e) return e;
		}
	}
}, nt = class {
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
function rt(e) {
	return (t, n, r, i) => new ct(t, e, n, r, i);
}
var it = class {
	constructor(e, t, n, r, i, a) {
		this.parser = e, this.parse = t, this.overlay = n, this.bracketed = r, this.target = i, this.from = a;
	}
};
function at(e) {
	if (!e.length || e.some((e) => e.from >= e.to)) throw RangeError("Invalid inner parse ranges given: " + JSON.stringify(e));
}
var ot = class {
	constructor(e, t, n, r, i, a, o, s) {
		this.parser = e, this.predicate = t, this.mounts = n, this.index = r, this.start = i, this.bracketed = a, this.target = o, this.prev = s, this.depth = 0, this.ranges = [];
	}
}, st = new k({ perNode: !0 }), ct = class {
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
			return this.stoppedAt != null && (e = new M(e.type, e.children, e.positions, e.length, e.propValues.concat([[st, this.stoppedAt]]))), e;
		}
		let e = this.inner[this.innerDone], t = e.parse.advance();
		if (t) {
			this.innerDone++;
			let n = Object.assign(Object.create(null), e.target.props);
			n[k.mounted.id] = new Ae(t, e.overlay, e.parser, e.bracketed), e.target.props = n;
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
		let e = new mt(this.fragments), t = null, n = null, r = new qe(new N(this.baseTree, this.ranges[0].from, 0, null), j.IncludeAnonymous | j.IgnoreMounts);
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
			} else if (n && (a = lt(n.ranges, r.from, r.to))) o = a != 2;
			else if (!r.type.isAnonymous && (i = this.nest(r, this.input)) && (r.from < r.to || !i.overlay)) {
				r.tree || (dt(r), t && t.depth++, n && n.depth++);
				let a = e.findMounts(r.from, i.parser);
				if (typeof i.overlay == "function") t = new ot(i.parser, i.overlay, a, this.inner.length, r.from, !!i.bracketed, r.tree, t);
				else {
					let e = ht(this.ranges, i.overlay || (r.from < r.to ? [new O(r.from, r.to)] : []));
					e.length && at(e), (e.length || !i.overlay) && this.inner.push(new it(i.parser, e.length ? i.parser.startParse(this.input, _t(a, e), e) : i.parser.startParse(""), i.overlay ? i.overlay.map((e) => new O(e.from - r.from, e.to - r.from)) : null, !!i.bracketed, r.tree, e.length ? e[0].from : r.from)), i.overlay ? e.length && (n = {
						ranges: e,
						depth: 0,
						prev: n
					}) : o = !1;
				}
			} else if (t && (s = t.predicate(r)) && (s === !0 && (s = new O(r.from, r.to)), s.from < s.to)) {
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
					let e = ht(this.ranges, t.ranges);
					e.length && (at(e), this.inner.splice(t.index, 0, new it(t.parser, t.parser.startParse(this.input, _t(t.mounts, e), e), t.ranges.map((e) => new O(e.from - t.start, e.to - t.start)), t.bracketed, t.target, e[0].from))), t = t.prev;
				}
				n && !--n.depth && (n = n.prev);
			}
		}
	}
};
function lt(e, t, n) {
	for (let r of e) {
		if (r.from >= n) break;
		if (r.to > t) return r.from <= t && r.to >= n ? 2 : 1;
	}
	return 0;
}
function ut(e, t, n, r, i, a) {
	if (t < n) {
		let o = e.buffer[t + 1];
		r.push(e.slice(t, n, o)), i.push(o - a);
	}
}
function dt(e) {
	let { node: t } = e, n = [], r = t.context.buffer;
	do
		n.push(e.index), e.parent();
	while (!e.tree);
	let i = e.tree, a = i.children.indexOf(r), o = i.children[a], s = o.buffer, c = [a];
	function l(e, r, i, a, u, d) {
		let f = n[d], p = [], m = [];
		ut(o, e, f, p, m, a);
		let h = s[f + 1], g = s[f + 2];
		c.push(p.length);
		let _ = d ? l(f + 4, s[f + 3], o.set.types[s[f]], h, g - h, d - 1) : t.toTree();
		return p.push(_), m.push(h - a), ut(o, s[f + 3], r, p, m, a), new M(i, p, m, u);
	}
	i.children[a] = l(0, s.length, A.none, 0, o.length, n.length - 1);
	for (let t of c) {
		let n = e.tree.children[t], r = e.tree.positions[t];
		e.yield(new N(n, r + e.from, t, e._tree));
	}
}
var ft = class {
	constructor(e, t) {
		this.offset = t, this.done = !1, this.cursor = e.cursor(j.IncludeAnonymous | j.IgnoreMounts | j.ExcludeBuffers);
	}
	moveTo(e) {
		let { cursor: t } = this, n = e - this.offset;
		for (; !this.done && t.from < n;) if (!(t.to >= n && t.enter(n, 1, j.IncludeAnonymous | j.IgnoreMounts | j.IgnoreOverlays | j.ExcludeBuffers))) {
			if (t.to <= n) t.next(!1) || (this.done = !0);
			else break;
		}
	}
	hasNode(e) {
		if (this.moveTo(e.from), !this.done && this.cursor.from + this.offset == e.from && this.cursor.tree) for (let t = this.cursor.tree;;) {
			if (t == e.tree) return !0;
			if (t.children.length && t.positions[0] == 0 && t.children[0] instanceof M) t = t.children[0];
			else break;
		}
		return !1;
	}
};
function pt(e) {
	let t = e.tree.prop(st);
	return t == null ? e.to : Math.min(e.to, t - e.offset);
}
var mt = class {
	constructor(e) {
		if (this.fragments = e, this.curTo = 0, this.fragI = 0, e.length) {
			let t = this.curFrag = e[0];
			this.curTo = pt(t), this.inner = new ft(t.tree, -t.offset);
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
			this.curTo = pt(e), this.inner = new ft(e.tree, -e.offset);
		}
	}
	findMounts(e, t) {
		let n = [];
		if (this.inner) {
			this.inner.cursor.moveTo(e, 1);
			for (let e = this.inner.cursor.node; e; e = e.parent) {
				let r = e.tree?.prop(k.mounted);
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
function ht(e, t) {
	let n = null, r = t;
	for (let i = 1, a = 0; i < e.length; i++) {
		let o = e[i - 1].to, s = e[i].from;
		for (; a < r.length; a++) {
			let e = r[a];
			if (e.from >= s) break;
			e.to <= o || (n || (r = n = t.slice()), e.from < o ? (n[a] = new O(e.from, o), e.to > s && n.splice(a + 1, 0, new O(s, e.to))) : e.to > s ? n[a--] = new O(s, e.to) : n.splice(a--, 1));
		}
	}
	return r;
}
function gt(e, t, n, r) {
	let i = 0, a = 0, o = !1, s = !1, c = -1e9, l = [];
	for (;;) {
		let u = i == e.length ? 1e9 : o ? e[i].to : e[i].from, d = a == t.length ? 1e9 : s ? t[a].to : t[a].from;
		if (o != s) {
			let e = Math.max(c, n), t = Math.min(u, d, r);
			e < t && l.push(new O(e, t));
		}
		if (c = Math.min(u, d), c == 1e9) break;
		u == c && (o ? (o = !1, i++) : o = !0), d == c && (s ? (s = !1, a++) : s = !0);
	}
	return l;
}
function _t(e, t) {
	let n = [];
	for (let { pos: r, mount: i, frag: a } of e) {
		let e = r + (i.overlay ? i.overlay[0].from : 0), o = e + i.tree.length, s = Math.max(a.from, e), c = Math.min(a.to, o);
		if (i.overlay) {
			let o = gt(t, i.overlay.map((e) => new O(e.from + r, e.to + r)), s, c);
			for (let t = 0, r = s;; t++) {
				let s = t == o.length, l = s ? c : o[t].from;
				if (l > r && n.push(new et(r, l, i.tree, -e, a.from >= r || a.openStart, a.to <= l || a.openEnd)), s) break;
				r = o[t].to;
			}
		} else n.push(new et(s, c, i.tree, -e, a.from >= e || a.openStart, a.to <= o || a.openEnd));
	}
	return n;
}
// node_modules/.pnpm/@lezer+highlight@1.2.5/node_modules/@lezer/highlight/dist/index.js
var vt = 0, P = class e {
	constructor(e, t, n, r) {
		this.name = e, this.set = t, this.base = n, this.modified = r, this.id = vt++;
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
		let t = new bt(e);
		return (e) => e.modified.indexOf(t) > -1 ? e : bt.get(e.base || e, e.modified.concat(t).sort((e, t) => e.id - t.id));
	}
}, yt = 0, bt = class e {
	constructor(e) {
		this.name = e, this.instances = [], this.id = yt++;
	}
	static get(t, n) {
		if (!n.length) return t;
		let r = n[0].instances.find((e) => e.base == t && xt(n, e.modified));
		if (r) return r;
		let i = [], a = new P(t.name, i, t, n);
		for (let e of n) e.instances.push(a);
		let o = St(n);
		for (let n of t.set) if (!n.modified.length) for (let t of o) i.push(e.get(n, t));
		return a;
	}
};
function xt(e, t) {
	return e.length == t.length && e.every((e, n) => e == t[n]);
}
function St(e) {
	let t = [[]];
	for (let n = 0; n < e.length; n++) for (let r = 0, i = t.length; r < i; r++) t.push(t[r].concat(e[n]));
	return t.sort((e, t) => t.length - e.length);
}
function Ct(e) {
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
			t[s] = new Tt(r, i, o > 0 ? n.slice(0, o) : null).sort(t[s]);
		}
	}
	return wt.add(t);
}
var wt = new k({ combine(e, t) {
	let n, r, i;
	for (; e || t;) {
		if (!e || t && e.depth <= t.depth ? (i = t, t = t.next) : (i = e, e = e.next), n && n.mode == i.mode && !i.context && !n.context) continue;
		let a = new Tt(i.tags, i.mode, i.context);
		n ? n.next = a : r = a, n = a;
	}
	return r;
} }), Tt = class {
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
Tt.empty = new Tt([], 2, null);
function Et(e, t) {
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
function Dt(e, t) {
	let n = null;
	for (let r of e) {
		let e = r.style(t);
		e && (n = n ? n + " " + e : e);
	}
	return n;
}
function Ot(e, t, n, r = 0, i = e.length) {
	let a = new kt(r, Array.isArray(t) ? t : [t], n);
	a.highlightRange(e.cursor(), r, i, "", a.highlighters), a.flush(i);
}
var kt = class {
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
		let c = r, l = At(e) || Tt.empty, u = Dt(i, l.tags);
		if (u && (c && (c += " "), c += u, l.mode == 1 && (r += (r ? " " : "") + u)), this.startSpan(Math.max(t, o), c), l.opaque) return;
		let d = e.tree && e.tree.prop(k.mounted);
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
function At(e) {
	let t = e.type.prop(wt);
	for (; t && t.context && !e.matchContext(t.context);) t = t.next;
	return t || null;
}
var F = P.define, jt = F(), Mt = F(), Nt = F(Mt), Pt = F(Mt), Ft = F(), It = F(Ft), Lt = F(Ft), I = F(), Rt = F(I), L = F(), R = F(), zt = F(), Bt = F(zt), Vt = F(), z = {
	comment: jt,
	lineComment: F(jt),
	blockComment: F(jt),
	docComment: F(jt),
	name: Mt,
	variableName: F(Mt),
	typeName: Nt,
	tagName: F(Nt),
	propertyName: Pt,
	attributeName: F(Pt),
	className: F(Mt),
	labelName: F(Mt),
	namespace: F(Mt),
	macroName: F(Mt),
	literal: Ft,
	string: It,
	docString: F(It),
	character: F(It),
	attributeValue: F(It),
	number: Lt,
	integer: F(Lt),
	float: F(Lt),
	bool: F(Ft),
	regexp: F(Ft),
	escape: F(Ft),
	color: F(Ft),
	url: F(Ft),
	keyword: L,
	self: F(L),
	null: F(L),
	atom: F(L),
	unit: F(L),
	modifier: F(L),
	operatorKeyword: F(L),
	controlKeyword: F(L),
	definitionKeyword: F(L),
	moduleKeyword: F(L),
	operator: R,
	derefOperator: F(R),
	arithmeticOperator: F(R),
	logicOperator: F(R),
	bitwiseOperator: F(R),
	compareOperator: F(R),
	updateOperator: F(R),
	definitionOperator: F(R),
	typeOperator: F(R),
	controlOperator: F(R),
	punctuation: zt,
	separator: F(zt),
	bracket: Bt,
	angleBracket: F(Bt),
	squareBracket: F(Bt),
	paren: F(Bt),
	brace: F(Bt),
	content: I,
	heading: Rt,
	heading1: F(Rt),
	heading2: F(Rt),
	heading3: F(Rt),
	heading4: F(Rt),
	heading5: F(Rt),
	heading6: F(Rt),
	contentSeparator: F(I),
	list: F(I),
	quote: F(I),
	emphasis: F(I),
	strong: F(I),
	link: F(I),
	monospace: F(I),
	strikethrough: F(I),
	inserted: F(),
	deleted: F(),
	changed: F(),
	invalid: F(),
	meta: Vt,
	documentMeta: F(Vt),
	annotation: F(Vt),
	processingInstruction: F(Vt),
	definition: P.defineModifier("definition"),
	constant: P.defineModifier("constant"),
	function: P.defineModifier("function"),
	standard: P.defineModifier("standard"),
	local: P.defineModifier("local"),
	special: P.defineModifier("special")
};
for (let e in z) {
	let t = z[e];
	t instanceof P && (t.name = e);
}
Et([
	{
		tag: z.link,
		class: "tok-link"
	},
	{
		tag: z.heading,
		class: "tok-heading"
	},
	{
		tag: z.emphasis,
		class: "tok-emphasis"
	},
	{
		tag: z.strong,
		class: "tok-strong"
	},
	{
		tag: z.keyword,
		class: "tok-keyword"
	},
	{
		tag: z.atom,
		class: "tok-atom"
	},
	{
		tag: z.bool,
		class: "tok-bool"
	},
	{
		tag: z.url,
		class: "tok-url"
	},
	{
		tag: z.labelName,
		class: "tok-labelName"
	},
	{
		tag: z.inserted,
		class: "tok-inserted"
	},
	{
		tag: z.deleted,
		class: "tok-deleted"
	},
	{
		tag: z.literal,
		class: "tok-literal"
	},
	{
		tag: z.string,
		class: "tok-string"
	},
	{
		tag: z.number,
		class: "tok-number"
	},
	{
		tag: [
			z.regexp,
			z.escape,
			z.special(z.string)
		],
		class: "tok-string2"
	},
	{
		tag: z.variableName,
		class: "tok-variableName"
	},
	{
		tag: z.local(z.variableName),
		class: "tok-variableName tok-local"
	},
	{
		tag: z.definition(z.variableName),
		class: "tok-variableName tok-definition"
	},
	{
		tag: z.special(z.variableName),
		class: "tok-variableName2"
	},
	{
		tag: z.definition(z.propertyName),
		class: "tok-propertyName tok-definition"
	},
	{
		tag: z.typeName,
		class: "tok-typeName"
	},
	{
		tag: z.namespace,
		class: "tok-namespace"
	},
	{
		tag: z.className,
		class: "tok-className"
	},
	{
		tag: z.macroName,
		class: "tok-macroName"
	},
	{
		tag: z.propertyName,
		class: "tok-propertyName"
	},
	{
		tag: z.operator,
		class: "tok-operator"
	},
	{
		tag: z.comment,
		class: "tok-comment"
	},
	{
		tag: z.meta,
		class: "tok-meta"
	},
	{
		tag: z.invalid,
		class: "tok-invalid"
	},
	{
		tag: z.punctuation,
		class: "tok-punctuation"
	}
]);
// node_modules/.pnpm/@codemirror+streamparser@6.0.0/node_modules/@codemirror/streamparser/dist/index.js
function Ht(e, t, n, r = 0, i = 0) {
	t ?? (t = e.search(/[^\s\u00a0]/), t == -1 && (t = e.length));
	let a = i;
	for (let i = r; i < t; i++) e.charCodeAt(i) == 9 ? a += n - a % n : a++;
	return a;
}
var Ut = class {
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
		return this.lastColumnPos < this.start && (this.lastColumnValue = Ht(this.string, this.start, this.tabSize, this.lastColumnPos, this.lastColumnValue), this.lastColumnPos = this.start), this.lastColumnValue;
	}
	indentation() {
		return this.overrideIndent ?? Ht(this.string, null, this.tabSize);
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
}, Wt = /*@__PURE__*/ new k();
function Gt(e) {
	return f.define({ combine: e ? (t) => t.concat(e) : void 0 });
}
var Kt = /*@__PURE__*/ new k(), B = class {
	constructor(e, t, n = [], r = "") {
		this.data = e, this.name = r, l.prototype.hasOwnProperty("tree") || Object.defineProperty(l.prototype, "tree", { get() {
			return V(this);
		} }), this.parser = t, this.extension = [rn.of(this), l.languageData.of((e, t, n) => {
			let r = qt(e, t, n), i = r.type.prop(Wt);
			if (!i) return [];
			let a = e.facet(i), o = r.type.prop(Kt);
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
		return qt(e, t, n).type.prop(Wt) == this.data;
	}
	findRegions(e) {
		let t = e.facet(rn);
		if (t?.data == this.data) return [{
			from: 0,
			to: e.doc.length
		}];
		if (!t || !t.allowsNesting) return [];
		let n = [], r = (e, t) => {
			if (e.prop(Wt) == this.data) {
				n.push({
					from: t,
					to: t + e.length
				});
				return;
			}
			let i = e.prop(k.mounted);
			if (i) {
				if (i.tree.prop(Wt) == this.data) {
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
				i instanceof M && r(i, e.positions[n] + t);
			}
		};
		return r(V(e), 0), n;
	}
	get allowsNesting() {
		return !0;
	}
};
B.setState = /*@__PURE__*/ y.define();
function qt(e, t, n) {
	let r = e.facet(rn), i = V(e).topNode;
	if (!r || r.allowsNesting) for (let e = i; e; e = e.enter(t, n, j.ExcludeBuffers | j.EnterBracketed)) e.type.isTop && (i = e);
	return i;
}
var Jt = class e extends B {
	constructor(e, t, n) {
		super(e, t, [], n), this.parser = t;
	}
	static define(t) {
		let n = Gt(t.languageData);
		return new e(n, t.parser.configure({ props: [Wt.add((e) => e.isTop ? n : void 0)] }), t.name);
	}
	configure(t, n) {
		return new e(this.data, this.parser.configure(t), n || this.name);
	}
	get allowsNesting() {
		return this.parser.hasWrappers();
	}
};
function V(e) {
	let t = e.field(B.state, !1);
	return t ? t.tree : M.empty;
}
var Yt = class {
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
}, Xt = null, Zt = class e {
	constructor(e, t, n = [], r, i, a, o, s) {
		this.parser = e, this.state = t, this.fragments = n, this.tree = r, this.treeLen = i, this.viewport = a, this.skipped = o, this.scheduleOn = s, this.parse = null, this.tempSkipped = [];
	}
	static create(t, n, r) {
		return new e(t, n, [], M.empty, 0, r, [], null);
	}
	startParse() {
		return this.parser.startParse(new Yt(this.state.doc), this.fragments);
	}
	work(e, t) {
		return t != null && t >= this.state.doc.length && (t = void 0), this.tree != M.empty && this.isDone(t ?? this.state.doc.length) ? (this.takeTree(), !0) : this.withContext(() => {
			if (typeof e == "number") {
				let t = Date.now() + e;
				e = () => Date.now() > t;
			}
			for (this.parse ||= this.startParse(), t != null && (this.parse.stoppedAt == null || this.parse.stoppedAt > t) && t < this.state.doc.length && this.parse.stopAt(t);;) {
				let n = this.parse.advance();
				if (n) {
					if (this.fragments = this.withoutTempSkipped(et.addTree(n, this.fragments, this.parse.stoppedAt != null)), this.treeLen = this.parse.stoppedAt ?? this.state.doc.length, this.tree = n, this.parse = null, this.treeLen < (t ?? this.state.doc.length)) this.parse = this.startParse();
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
		}), this.treeLen = e, this.tree = t, this.fragments = this.withoutTempSkipped(et.addTree(this.tree, this.fragments, !0)), this.parse = null);
	}
	withContext(e) {
		let t = Xt;
		Xt = this;
		try {
			return e();
		} finally {
			Xt = t;
		}
	}
	withoutTempSkipped(e) {
		for (let t; t = this.tempSkipped.pop();) e = Qt(e, t.from, t.to);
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
			})), r = et.applyChanges(r, e), i = M.empty, a = 0, o = {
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
			n < e.to && r > e.from && (this.fragments = Qt(this.fragments, n, r), this.skipped.splice(t--, 1));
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
		return new class extends tt {
			createParse(t, n, r) {
				let i = r[0].from, a = r[r.length - 1].to;
				return {
					parsedPos: i,
					advance() {
						let t = Xt;
						if (t) {
							for (let e of r) t.tempSkipped.push(e);
							e && (t.scheduleOn = t.scheduleOn ? Promise.all([t.scheduleOn, e]) : e);
						}
						return this.parsedPos = a, new M(A.none, [], [], a - i);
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
		return Xt;
	}
};
function Qt(e, t, n) {
	return et.applyChanges(e, [{
		fromA: t,
		toA: n,
		fromB: t,
		toB: n
	}]);
}
var $t = class e {
	constructor(e) {
		this.context = e, this.tree = e.tree;
	}
	apply(t) {
		if (!t.docChanged && this.tree == this.context.tree) return this;
		let n = this.context.changes(t.changes, t.state), r = this.context.treeLen == t.startState.doc.length ? void 0 : Math.max(t.changes.mapPos(this.context.treeLen), n.viewport.to);
		return n.work(20, r) || n.takeTree(), new e(n);
	}
	static init(t) {
		let n = Math.min(3e3, t.doc.length), r = Zt.create(t.facet(rn).parser, t, {
			from: 0,
			to: n
		});
		return r.work(20, n) || r.takeTree(), new e(r);
	}
};
B.state = /*@__PURE__*/ x.define({
	create: $t.init,
	update(e, t) {
		for (let e of t.effects) if (e.is(B.setState)) return e.value;
		return t.startState.facet(rn) == t.state.facet(rn) ? e.apply(t) : $t.init(t.state);
	}
});
var en = (e) => {
	let t = setTimeout(() => e(), 500);
	return () => clearTimeout(t);
};
typeof requestIdleCallback < "u" && (en = (e) => {
	let t = -1, n = setTimeout(() => {
		t = requestIdleCallback(e, { timeout: 400 });
	}, 100);
	return () => t < 0 ? clearTimeout(n) : cancelIdleCallback(t);
});
var tn = typeof navigator < "u" && navigator.scheduling?.isInputPending ? () => navigator.scheduling.isInputPending() : null, nn = /*@__PURE__*/ _e.fromClass(class {
	constructor(e) {
		this.view = e, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork();
	}
	update(e) {
		let t = this.view.state.field(B.state).context;
		(t.updateViewport(e.view.viewport) || this.view.viewport.to > t.treeLen) && this.scheduleWork(), (e.docChanged || e.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(t);
	}
	scheduleWork() {
		if (this.working) return;
		let { state: e } = this.view, t = e.field(B.state);
		t.tree == t.context.tree && t.context.isDone(e.doc.length) || (this.working = en(this.work));
	}
	work(e) {
		this.working = null;
		let t = Date.now();
		if (this.chunkEnd < t && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = t + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
		let { state: n, viewport: { to: r } } = this.view, i = n.field(B.state);
		if (i.tree == i.context.tree && i.context.isDone(r + 1e5)) return;
		let a = Date.now() + Math.min(this.chunkBudget, 100, e && !tn ? Math.max(25, e.timeRemaining() - 5) : 1e9), o = i.context.treeLen < r && n.doc.length > r + 1e3, s = i.context.work(() => tn && tn() || Date.now() > a, r + (o ? 0 : 1e5));
		this.chunkBudget -= Date.now() - t, (s || this.chunkBudget <= 0) && (i.context.takeTree(), this.view.dispatch({ effects: B.setState.of(new $t(i.context)) })), this.chunkBudget > 0 && (!s || o) && this.scheduleWork(), this.checkAsyncSchedule(i.context);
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
} } }), rn = /*@__PURE__*/ f.define({
	combine(e) {
		return e.length ? e[0] : null;
	},
	enables: (e) => [
		B.state,
		nn,
		w.contentAttributes.compute([e], (t) => {
			let n = t.facet(e);
			return n && n.name ? { "data-language": n.name } : {};
		})
	]
}), an = class {
	constructor(e, t = []) {
		this.language = e, this.support = t, this.extension = [e, t];
	}
}, H = class e {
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
}, on = /*@__PURE__*/ f.define(), sn = /*@__PURE__*/ f.define({ combine: (e) => {
	if (!e.length) return "  ";
	let t = e[0];
	if (!t || /\S/.test(t) || Array.from(t).some((e) => e != t[0])) throw Error("Invalid indent unit: " + JSON.stringify(e[0]));
	return t;
} });
function cn(e) {
	let t = e.facet(sn);
	return t.charCodeAt(0) == 9 ? e.tabSize * t.length : t.length;
}
function ln(e, t) {
	let n = "", r = e.tabSize, i = e.facet(sn)[0];
	if (i == "	") {
		for (; t >= r;) n += "	", t -= r;
		i = " ";
	}
	for (let e = 0; e < t; e++) n += i;
	return n;
}
function un(e, t) {
	e instanceof l && (e = new dn(e));
	for (let n of e.state.facet(on)) {
		let r = n(e, t);
		if (r !== void 0) return r;
	}
	let n = V(e.state);
	return n.length >= t ? pn(e, n, t) : null;
}
var dn = class {
	constructor(e, t = {}) {
		this.state = e, this.options = t, this.unit = cn(e);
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
		return S(e, this.state.tabSize, t);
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
}, fn = /*@__PURE__*/ new k();
function pn(e, t, n) {
	let r = t.resolveStack(n), i = t.resolveInner(n, -1).resolve(n, 0).enterUnfinishedNodesBefore(n);
	if (i != r.node) {
		let e = [];
		for (let t = i; t && !(t.from < r.node.from || t.to > r.node.to || t.from == r.node.from && t.type == r.node.type); t = t.parent) e.push(t);
		for (let t = e.length - 1; t >= 0; t--) r = {
			node: e[t],
			next: r
		};
	}
	return mn(r, e, n);
}
function mn(e, t, n) {
	for (let r = e; r; r = r.next) {
		let e = gn(r.node);
		if (e) return e(vn.create(t, n, r));
	}
	return 0;
}
function hn(e) {
	return e.pos == e.options.simulateBreak && e.options.simulateDoubleBreak;
}
function gn(e) {
	let t = e.type.prop(fn);
	if (t) return t;
	let n = e.firstChild, r;
	if (n && (r = n.type.prop(k.closedBy))) {
		let t = e.lastChild, n = t && r.indexOf(t.name) > -1;
		return (e) => Sn(e, !0, 1, void 0, n && !hn(e) ? t.from : void 0);
	}
	return e.parent == null ? _n : null;
}
function _n() {
	return 0;
}
var vn = class e extends dn {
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
			if (yn(n, e)) break;
			t = this.state.doc.lineAt(n.from);
		}
		return this.lineIndent(t.from);
	}
	continue() {
		return mn(this.context.next, this.base, this.pos);
	}
};
function yn(e, t) {
	for (let n = t; n; n = n.parent) if (e == n) return !0;
	return !1;
}
function bn(e) {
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
function xn({ closing: e, align: t = !0, units: n = 1 }) {
	return (r) => Sn(r, t, n, e);
}
function Sn(e, t, n, r, i) {
	let a = e.textAfter, o = a.match(/^\s*/)[0].length, s = r && a.slice(o, o + r.length) == r || i == e.pos + o, c = t ? bn(e) : null;
	return c ? s ? e.column(c.from) : e.column(c.to) : e.baseIndent + (s ? 0 : e.unit * n);
}
var Cn = (e) => e.baseIndent;
function wn({ except: e, units: t = 1 } = {}) {
	return (n) => {
		let r = e && e.test(n.textAfter);
		return n.baseIndent + (r ? 0 : t * n.unit);
	};
}
var Tn = 200;
function En() {
	return l.transactionFilter.of((e) => {
		if (!e.docChanged || !e.isUserEvent("input.type") && !e.isUserEvent("input.complete")) return e;
		let t = e.startState.languageDataAt("indentOnInput", e.startState.selection.main.head);
		if (!t.length) return e;
		let n = e.newDoc, { head: r } = e.newSelection.main, i = n.lineAt(r);
		if (r > i.from + Tn) return e;
		let a = n.sliceString(i.from, r);
		if (!t.some((e) => e.test(a))) return e;
		let { state: o } = e, s = -1, c = [];
		for (let { head: e } of o.selection.ranges) {
			let t = o.doc.lineAt(e);
			if (t.from == s) continue;
			s = t.from;
			let n = un(o, t.from);
			if (n == null) continue;
			let r = /^\s*/.exec(t.text)[0], i = ln(o, n);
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
var Dn = /*@__PURE__*/ f.define(), On = /*@__PURE__*/ new k();
function kn(e) {
	let t = e.firstChild, n = e.lastChild;
	return t && t.to < n.from ? {
		from: t.to,
		to: n.type.isError ? e.to : n.from
	} : null;
}
function An(e, t, n) {
	let r = V(e);
	if (r.length < n) return null;
	let i = r.resolveStack(n, 1), a = null;
	for (let o = i; o; o = o.next) {
		let i = o.node;
		if (i.to <= n || i.from > n) continue;
		if (a && i.from < t) break;
		let s = i.type.prop(On);
		if (s && (i.to < r.length - 50 || r.length == e.doc.length || !jn(i))) {
			let r = s(i, e);
			r && r.from <= n && r.from >= t && r.to > n && (a = r);
		}
	}
	return a;
}
function jn(e) {
	let t = e.lastChild;
	return t && t.to == e.to && t.type.isError;
}
function Mn(e, t, n) {
	for (let r of e.facet(Dn)) {
		let i = r(e, t, n);
		if (i) return i;
	}
	return An(e, t, n);
}
function Nn(e, t) {
	let n = t.mapPos(e.from, 1), r = t.mapPos(e.to, -1);
	return n >= r ? void 0 : {
		from: n,
		to: r
	};
}
var Pn = /*@__PURE__*/ y.define({ map: Nn }), Fn = /*@__PURE__*/ y.define({ map: Nn });
function In(e) {
	let t = [];
	for (let { head: n } of e.state.selection.ranges) t.some((e) => e.from <= n && e.to >= n) || t.push(e.lineBlockAt(n));
	return t;
}
var Ln = /*@__PURE__*/ x.define({
	create() {
		return D.none;
	},
	update(e, t) {
		t.isUserEvent("delete") && t.changes.iterChangedRanges((t, n) => e = Rn(e, t, n)), e = e.map(t.changes);
		let n = [];
		for (let r of t.effects) r.is(Pn) && !Bn(e, r.value.from, r.value.to) ? n.push(r.value) : r.is(Fn) && (e = e.update({
			filter: (e, t) => r.value.from != e || r.value.to != t,
			filterFrom: r.value.from,
			filterTo: r.value.to
		}));
		if (n.length) {
			let { preparePlaceholder: r } = t.state.facet(qn), i = n.map((e) => (r ? D.replace({ widget: new Zn(r(t.state, e)) }) : Xn).range(e.from, e.to));
			e = e.update({ add: i });
		}
		return t.selection && (e = Rn(e, t.selection.main.head)), e;
	},
	provide: (e) => w.decorations.from(e),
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
			t.push(Xn.range(r, i));
		}
		return D.set(t, !0);
	}
});
function Rn(e, t, n = t) {
	let r = !1;
	return e.between(t, n, (e, i) => {
		e < n && i > t && (r = !0);
	}), r ? e.update({
		filterFrom: t,
		filterTo: n,
		filter: (e, r) => e >= n || r <= t
	}) : e;
}
function zn(e, t, n) {
	var r;
	let i = null;
	return (r = e.field(Ln, !1)) == null || r.between(t, n, (e, t) => {
		(!i || i.from > e) && (i = {
			from: e,
			to: t
		});
	}), i;
}
function Bn(e, t, n) {
	let r = !1;
	return e.between(t, t, (e, i) => {
		e == t && i == n && (r = !0);
	}), r;
}
function Vn(e, t) {
	return e.field(Ln, !1) ? t : t.concat(y.appendConfig.of(Jn()));
}
var Hn = (e) => {
	for (let t of In(e)) {
		let n = Mn(e.state, t.from, t.to);
		if (n) return e.dispatch({ effects: Vn(e.state, [Pn.of(n), Wn(e, n)]) }), !0;
	}
	return !1;
}, Un = (e) => {
	if (!e.state.field(Ln, !1)) return !1;
	let t = [];
	for (let n of In(e)) {
		let r = zn(e.state, n.from, n.to);
		r && t.push(Fn.of(r), Wn(e, r, !1));
	}
	return t.length && e.dispatch({ effects: t }), t.length > 0;
};
function Wn(e, t, n = !0) {
	let r = e.state.doc.lineAt(t.from).number, i = e.state.doc.lineAt(t.to).number;
	return w.announce.of(`${e.state.phrase(n ? "Folded lines" : "Unfolded lines")} ${r} ${e.state.phrase("to")} ${i}.`);
}
var Gn = [
	{
		key: "Ctrl-Shift-[",
		mac: "Cmd-Alt-[",
		run: Hn
	},
	{
		key: "Ctrl-Shift-]",
		mac: "Cmd-Alt-]",
		run: Un
	},
	{
		key: "Ctrl-Alt-[",
		run: (e) => {
			let { state: t } = e, n = [];
			for (let r = 0; r < t.doc.length;) {
				let i = e.lineBlockAt(r), a = Mn(t, i.from, i.to);
				a && n.push(Pn.of(a)), r = (a ? e.lineBlockAt(a.to) : i).to + 1;
			}
			return n.length && e.dispatch({ effects: Vn(e.state, n) }), !!n.length;
		}
	},
	{
		key: "Ctrl-Alt-]",
		run: (e) => {
			let t = e.state.field(Ln, !1);
			if (!t || !t.size) return !1;
			let n = [];
			return t.between(0, e.state.doc.length, (e, t) => {
				n.push(Fn.of({
					from: e,
					to: t
				}));
			}), e.dispatch({ effects: n }), !0;
		}
	}
], Kn = {
	placeholderDOM: null,
	preparePlaceholder: null,
	placeholderText: "…"
}, qn = /*@__PURE__*/ f.define({ combine(e) {
	return ne(e, Kn);
} });
function Jn(e) {
	let t = [Ln, tr];
	return e && t.push(qn.of(e)), t;
}
function Yn(e, t) {
	let { state: n } = e, r = n.facet(qn), i = (t) => {
		let n = e.lineBlockAt(e.posAtDOM(t.target)), r = zn(e.state, n.from, n.to);
		r && e.dispatch({ effects: Fn.of(r) }), t.preventDefault();
	};
	if (r.placeholderDOM) return r.placeholderDOM(e, i, t);
	let a = document.createElement("span");
	return a.textContent = r.placeholderText, a.setAttribute("aria-label", n.phrase("folded code")), a.title = n.phrase("unfold"), a.className = "cm-foldPlaceholder", a.onclick = i, a;
}
var Xn = /*@__PURE__*/ D.replace({ widget: /*@__PURE__*/ new class extends ae {
	toDOM(e) {
		return Yn(e, null);
	}
}() }), Zn = class extends ae {
	constructor(e) {
		super(), this.value = e;
	}
	eq(e) {
		return this.value == e.value;
	}
	toDOM(e) {
		return Yn(e, this.value);
	}
}, Qn = {
	openText: "⌄",
	closedText: "›",
	markerDOM: null,
	domEventHandlers: {},
	foldingChanged: () => !1
}, $n = class extends he {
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
function er(e = {}) {
	let t = {
		...Qn,
		...e
	}, r = new $n(t, !0), i = new $n(t, !1), a = _e.fromClass(class {
		constructor(e) {
			this.from = e.viewport.from, this.markers = this.buildMarkers(e);
		}
		update(e) {
			(e.docChanged || e.viewportChanged || e.startState.facet(rn) != e.state.facet(rn) || e.startState.field(Ln, !1) != e.state.field(Ln, !1) || V(e.startState) != V(e.state) || t.foldingChanged(e)) && (this.markers = this.buildMarkers(e.view));
		}
		buildMarkers(e) {
			let t = new b();
			for (let n of e.viewportLineBlocks) {
				let a = zn(e.state, n.from, n.to) ? i : Mn(e.state, n.from, n.to) ? r : null;
				a && t.add(n.from, n.from, a);
			}
			return t.finish();
		}
	}), { domEventHandlers: o } = t;
	return [
		a,
		ce({
			class: "cm-foldGutter",
			markers(e) {
				return e.plugin(a)?.markers || n.empty;
			},
			initialSpacer() {
				return new $n(t, !1);
			},
			domEventHandlers: {
				...o,
				click: (e, t, n) => {
					if (o.click && o.click(e, t, n)) return !0;
					let r = zn(e.state, t.from, t.to);
					if (r) return e.dispatch({ effects: Fn.of(r) }), !0;
					let i = Mn(e.state, t.from, t.to);
					return i ? (e.dispatch({ effects: Pn.of(i) }), !0) : !1;
				}
			}
		}),
		Jn()
	];
}
var tr = /*@__PURE__*/ w.baseTheme({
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
}), nr = class e {
	constructor(e, n) {
		this.specs = e;
		let r;
		function i(e) {
			let n = t.newName();
			return (r ||= Object.create(null))["." + n] = e, n;
		}
		let a = typeof n.all == "string" ? n.all : n.all ? i(n.all) : void 0, o = n.scope;
		this.scope = o instanceof B ? (e) => e.prop(Wt) == o.data : o ? (e) => e == o : void 0, this.style = Et(e.map((e) => ({
			tag: e.tag,
			class: e.class || i(Object.assign({}, e, { tag: null }))
		})), { all: a }).style, this.module = r ? new t(r) : null, this.themeType = n.themeType;
	}
	static define(t, n) {
		return new e(t, n || {});
	}
}, rr = /*@__PURE__*/ f.define(), ir = /*@__PURE__*/ f.define({ combine(e) {
	return e.length ? [e[0]] : null;
} });
function ar(e) {
	let t = e.facet(rr);
	return t.length ? t : e.facet(ir);
}
function or(e, t) {
	let n = [cr], r;
	return e instanceof nr && (e.module && n.push(w.styleModule.of(e.module)), r = e.themeType), t?.fallback ? n.push(ir.of(e)) : r ? n.push(rr.computeN([w.darkTheme], (t) => t.facet(w.darkTheme) == (r == "dark") ? [e] : [])) : n.push(rr.of(e)), n;
}
var sr = class {
	constructor(e) {
		this.markCache = Object.create(null), this.tree = V(e.state), this.decorations = this.buildDeco(e, ar(e.state)), this.decoratedTo = e.viewport.to;
	}
	update(e) {
		let t = V(e.state), n = ar(e.state), r = n != ar(e.startState), { viewport: i } = e.view, a = e.changes.mapPos(this.decoratedTo, 1);
		t.length < i.to && !r && t.type == this.tree.type && a >= i.to ? (this.decorations = this.decorations.map(e.changes), this.decoratedTo = a) : (t != this.tree || e.viewportChanged || r) && (this.tree = t, this.decorations = this.buildDeco(e.view, n), this.decoratedTo = i.to);
	}
	buildDeco(e, t) {
		if (!t || !this.tree.length) return D.none;
		let n = new b();
		for (let { from: r, to: i } of e.visibleRanges) Ot(this.tree, t, (e, t, r) => {
			n.add(e, t, this.markCache[r] || (this.markCache[r] = D.mark({ class: r })));
		}, r, i);
		return n.finish();
	}
}, cr = /*@__PURE__*/ we.high(/*@__PURE__*/ _e.fromClass(sr, { decorations: (e) => e.decorations })), lr = /*@__PURE__*/ nr.define([
	{
		tag: z.meta,
		color: "#404740"
	},
	{
		tag: z.link,
		textDecoration: "underline"
	},
	{
		tag: z.heading,
		textDecoration: "underline",
		fontWeight: "bold"
	},
	{
		tag: z.emphasis,
		fontStyle: "italic"
	},
	{
		tag: z.strong,
		fontWeight: "bold"
	},
	{
		tag: z.strikethrough,
		textDecoration: "line-through"
	},
	{
		tag: z.keyword,
		color: "#708"
	},
	{
		tag: [
			z.atom,
			z.bool,
			z.url,
			z.contentSeparator,
			z.labelName
		],
		color: "#219"
	},
	{
		tag: [z.literal, z.inserted],
		color: "#164"
	},
	{
		tag: [z.string, z.deleted],
		color: "#a11"
	},
	{
		tag: [
			z.regexp,
			z.escape,
			/*@__PURE__*/ z.special(z.string)
		],
		color: "#e40"
	},
	{
		tag: /*@__PURE__*/ z.definition(z.variableName),
		color: "#00f"
	},
	{
		tag: /*@__PURE__*/ z.local(z.variableName),
		color: "#30a"
	},
	{
		tag: [z.typeName, z.namespace],
		color: "#085"
	},
	{
		tag: z.className,
		color: "#167"
	},
	{
		tag: [/*@__PURE__*/ z.special(z.variableName), z.macroName],
		color: "#256"
	},
	{
		tag: /*@__PURE__*/ z.definition(z.propertyName),
		color: "#00c"
	},
	{
		tag: z.comment,
		color: "#940"
	},
	{
		tag: z.invalid,
		color: "#f00"
	}
]), ur = /*@__PURE__*/ w.baseTheme({
	"&.cm-focused .cm-matchingBracket": { backgroundColor: "#328c8252" },
	"&.cm-focused .cm-nonmatchingBracket": { backgroundColor: "#bb555544" }
}), dr = 1e4, fr = "()[]{}", pr = /*@__PURE__*/ f.define({ combine(e) {
	return ne(e, {
		afterCursor: !0,
		brackets: fr,
		maxScanDistance: dr,
		renderMatch: gr
	});
} }), mr = /*@__PURE__*/ D.mark({ class: "cm-matchingBracket" }), hr = /*@__PURE__*/ D.mark({ class: "cm-nonmatchingBracket" });
function gr(e) {
	let t = [], n = e.matched ? mr : hr;
	return t.push(n.range(e.start.from, e.start.to)), e.end && t.push(n.range(e.end.from, e.end.to)), t;
}
function _r(e) {
	let t = [], n = e.facet(pr);
	for (let r of e.selection.ranges) {
		if (!r.empty) continue;
		let i = U(e, r.head, -1, n) || r.head > 0 && U(e, r.head - 1, 1, n) || n.afterCursor && (U(e, r.head, 1, n) || r.head < e.doc.length && U(e, r.head + 1, -1, n));
		i && (t = t.concat(n.renderMatch(i, e)));
	}
	return D.set(t, !0);
}
var vr = [/* @__PURE__ */ _e.fromClass(class {
	constructor(e) {
		this.paused = !1, this.decorations = _r(e.state);
	}
	update(e) {
		(e.docChanged || e.selectionSet || this.paused) && (e.view.composing ? (this.decorations = this.decorations.map(e.changes), this.paused = !0) : (this.decorations = _r(e.state), this.paused = !1));
	}
}, { decorations: (e) => e.decorations }), ur];
function yr(e = {}) {
	return [pr.of(e), vr];
}
var br = /*@__PURE__*/ new k();
function xr(e, t, n) {
	let r = e.prop(t < 0 ? k.openedBy : k.closedBy);
	if (r) return r;
	if (e.name.length == 1) {
		let r = n.indexOf(e.name);
		if (r > -1 && r % 2 == +(t < 0)) return [n[r + t]];
	}
	return null;
}
function Sr(e) {
	let t = e.type.prop(br);
	return t ? t(e.node) : e;
}
function U(e, t, n, r = {}) {
	let i = r.maxScanDistance || dr, a = r.brackets || fr, o = V(e), s = o.resolveInner(t, n);
	for (let r = s; r; r = r.parent) {
		let i = xr(r.type, n, a);
		if (i && r.from < r.to) {
			let o = Sr(r);
			if (o && (n > 0 ? t >= o.from && t < o.to : t > o.from && t <= o.to)) return Cr(e, t, n, r, o, i, a);
		}
	}
	return wr(e, t, n, o, s.type, i, a);
}
function Cr(e, t, n, r, i, a, o) {
	let s = r.parent, c = {
		from: i.from,
		to: i.to
	}, l = 0, u = s?.cursor();
	if (u && (n < 0 ? u.childBefore(r.from) : u.childAfter(r.to))) do
		if (n < 0 ? u.to <= r.from : u.from >= r.to) {
			if (l == 0 && a.indexOf(u.type.name) > -1 && u.from < u.to) {
				let e = Sr(u);
				return {
					start: c,
					end: e ? {
						from: e.from,
						to: e.to
					} : void 0,
					matched: !0
				};
			}
			if (xr(u.type, n, o)) l++;
			else if (xr(u.type, -n, o)) {
				if (l == 0) {
					let e = Sr(u);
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
function wr(e, t, n, r, i, a, o) {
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
function Tr(e) {
	return {
		name: e.name || "",
		token: e.token,
		blankLine: e.blankLine || (() => {}),
		startState: e.startState || (() => !0),
		copyState: e.copyState || Er,
		indent: e.indent || (() => null),
		languageData: e.languageData || {},
		tokenTable: e.tokenTable || Pr,
		mergeTokens: e.mergeTokens !== !1
	};
}
function Er(e) {
	if (typeof e != "object") return e;
	let t = {};
	for (let n in e) {
		let r = e[n];
		t[n] = r instanceof Array ? r.slice() : r;
	}
	return t;
}
var Dr = /*@__PURE__*/ new WeakMap(), Or = class e extends B {
	constructor(e) {
		let t = Gt(e.languageData), n = Tr(e), r, i = new class extends tt {
			createParse(e, t, n) {
				return new Mr(r, e, t, n);
			}
		}();
		super(t, i, [], e.name), this.topNode = Wr(t, this), r = this, this.streamParser = n, this.stateAfter = new k({ perNode: !0 }), this.tokenTable = e.tokenTable ? new Br(n.tokenTable) : Vr;
	}
	static define(t) {
		return new e(t);
	}
	getIndent(e) {
		let t, { overrideIndentation: n } = e.options;
		n && (t = Dr.get(e.state), t != null && t < e.pos - 1e4 && (t = void 0));
		let r = kr(this, e.node.tree, e.node.from, e.node.from, t ?? e.pos), i, a;
		if (r ? (a = r.state, i = r.pos + 1) : (a = this.streamParser.startState(e.unit), i = e.node.from), e.pos - i > 1e4) return null;
		for (; i < e.pos;) {
			let t = e.state.doc.lineAt(i), r = Math.min(e.pos, t.to);
			if (t.length) {
				let i = n ? n(t.from) : -1, o = new Ut(t.text, e.state.tabSize, e.unit, i < 0 ? void 0 : i);
				for (; o.pos < r - t.from;) Nr(this.streamParser.token, o, a);
			} else this.streamParser.blankLine(a, e.unit);
			if (r == e.pos) break;
			i = t.to + 1;
		}
		let o = e.lineAt(e.pos);
		return n && t == null && Dr.set(e.state, o.from), this.streamParser.indent(a, /^\s*(.*)/.exec(o.text)[1], e);
	}
	get allowsNesting() {
		return !1;
	}
};
function kr(e, t, n, r, i) {
	let a = n >= r && n + t.length <= i && t.prop(e.stateAfter);
	if (a) return {
		state: e.streamParser.copyState(a),
		pos: n + t.length
	};
	for (let a = t.children.length - 1; a >= 0; a--) {
		let o = t.children[a], s = n + t.positions[a], c = o instanceof M && s < i && kr(e, o, s, r, i);
		if (c) return c;
	}
	return null;
}
function Ar(e, t, n, r, i) {
	if (i && n <= 0 && r >= t.length) return t;
	!i && n == 0 && t.type == e.topNode && (i = !0);
	for (let a = t.children.length - 1; a >= 0; a--) {
		let o = t.positions[a], s = t.children[a], c;
		if (o < r && s instanceof M) {
			if (!(c = Ar(e, s, n - o, r - o, i))) break;
			return i ? new M(t.type, t.children.slice(0, a).concat(c), t.positions.slice(0, a + 1), o + c.length) : c;
		}
	}
	return null;
}
function jr(e, t, n, r, i) {
	for (let i of t) {
		let t = i.from + (i.openStart ? 25 : 0), a = i.to - (i.openEnd ? 25 : 0), o = t <= n && a > n && kr(e, i.tree, 0 - i.offset, n, a), s;
		if (o && o.pos <= r && (s = Ar(e, i.tree, n + i.offset, o.pos + i.offset, !1))) return {
			state: o.state,
			tree: s
		};
	}
	return {
		state: e.streamParser.startState(i ? cn(i) : 4),
		tree: M.empty
	};
}
var Mr = class {
	constructor(e, t, n, r) {
		this.lang = e, this.input = t, this.fragments = n, this.ranges = r, this.stoppedAt = null, this.chunks = [], this.chunkPos = [], this.chunk = [], this.chunkReused = void 0, this.rangeIndex = 0, this.to = r[r.length - 1].to;
		let i = Zt.get(), a = r[0].from, { state: o, tree: s } = jr(e, n, a, this.to, i?.state);
		this.state = o, this.parsedPos = this.chunkStart = a + s.length;
		for (let e = 0; e < s.children.length; e++) this.chunks.push(s.children[e]), this.chunkPos.push(s.positions[e]);
		i && this.parsedPos < i.viewport.from - 1e5 && r.some((e) => e.from <= i.viewport.from && e.to >= i.viewport.from) && (this.state = this.lang.streamParser.startState(cn(i.state)), i.skipUntilInView(this.parsedPos, i.viewport.from), this.parsedPos = i.viewport.from), this.moveRangeIndex();
	}
	advance() {
		let e = Zt.get(), t = this.stoppedAt == null ? this.to : Math.min(this.to, this.stoppedAt), n = Math.min(t, this.chunkStart + 512);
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
		let { line: t, end: n } = this.nextLine(), r = 0, { streamParser: i } = this.lang, a = new Ut(t, e ? e.state.tabSize : 4, e ? cn(e.state) : 2);
		if (a.eol()) i.blankLine(this.state, a.indentUnit);
		else for (; !a.eol();) {
			let e = Nr(i.token, a, this.state);
			if (e && (r = this.emitToken(this.lang.tokenTable.resolve(e), this.parsedPos + a.start, this.parsedPos + a.pos, r)), a.start > 1e4) break;
		}
		this.parsedPos = n, this.moveRangeIndex(), this.parsedPos < this.to && this.parsedPos++;
	}
	finishChunk() {
		let e = M.build({
			buffer: this.chunk,
			start: this.chunkStart,
			length: this.parsedPos - this.chunkStart,
			nodeSet: Ir,
			topID: 0,
			maxBufferLength: 512,
			reused: this.chunkReused
		});
		e = new M(e.type, e.children, e.positions, e.length, [[this.lang.stateAfter, this.lang.streamParser.copyState(this.state)]]), this.chunks.push(e), this.chunkPos.push(this.chunkStart - this.ranges[0].from), this.chunk = [], this.chunkReused = void 0, this.chunkStart = this.parsedPos;
	}
	finish() {
		return new M(this.lang.topNode, this.chunks, this.chunkPos, this.parsedPos - this.ranges[0].from).balance();
	}
};
function Nr(e, t, n) {
	t.start = t.pos;
	for (let r = 0; r < 10; r++) {
		let r = e(t, n);
		if (t.pos > t.start) return r;
	}
	throw Error("Stream parser failed to advance stream.");
}
var Pr = /*@__PURE__*/ Object.create(null), Fr = [A.none], Ir = /*@__PURE__*/ new Me(Fr), Lr = [], Rr = /*@__PURE__*/ Object.create(null), zr = /*@__PURE__*/ Object.create(null);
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
]) zr[e] = /*@__PURE__*/ Ur(Pr, t);
var Br = class {
	constructor(e) {
		this.extra = e, this.table = Object.assign(Object.create(null), zr);
	}
	resolve(e) {
		return e ? this.table[e] || (this.table[e] = Ur(this.extra, e)) : 0;
	}
}, Vr = /*@__PURE__*/ new Br(Pr);
function Hr(e, t) {
	Lr.indexOf(e) > -1 || (Lr.push(e), console.warn(t));
}
function Ur(e, t) {
	let n = [];
	for (let r of t.split(" ")) {
		let t = [];
		for (let n of r.split(".")) {
			let r = e[n] || z[n];
			r ? typeof r == "function" ? t.length ? t = t.map(r) : Hr(n, `Modifier ${n} used at start of tag`) : t.length ? Hr(n, `Tag ${n} used as modifier`) : t = Array.isArray(r) ? r : [r] : Hr(n, `Unknown highlighting tag ${n}`);
		}
		for (let e of t) n.push(e);
	}
	if (!n.length) return 0;
	let r = t.replace(/ /g, "_"), i = r + " " + n.map((e) => e.id), a = Rr[i];
	if (a) return a.id;
	let o = Rr[i] = A.define({
		id: Fr.length,
		name: r,
		props: [Ct({ [r]: n })]
	});
	return Fr.push(o), o.id;
}
function Wr(e, t) {
	let n = A.define({
		id: Fr.length,
		name: "Document",
		props: [Wt.add(() => e), fn.add(() => (e) => t.getIndent(e))],
		top: !0
	});
	return Fr.push(n), n;
}
ue.RTL, ue.LTR;
// node_modules/.pnpm/@codemirror+autocomplete@6.20.4/node_modules/@codemirror/autocomplete/dist/index.js
var Gr = class {
	constructor(e, t, n, r) {
		this.state = e, this.pos = t, this.explicit = n, this.view = r, this.abortListeners = [], this.abortOnDocChange = !1;
	}
	tokenBefore(e) {
		let t = V(this.state).resolveInner(this.pos, -1);
		for (; t && e.indexOf(t.name) < 0;) t = t.parent;
		return t ? {
			from: t.from,
			to: this.pos,
			text: this.state.sliceDoc(t.from, this.pos),
			type: t.type
		} : null;
	}
	matchBefore(e) {
		let t = this.state.doc.lineAt(this.pos), n = Math.max(t.from, this.pos - 250), r = t.text.slice(n - t.from, this.pos - t.from), i = r.search(Qr(e, !1));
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
function Kr(e) {
	let t = Object.keys(e).join(""), n = /\w/.test(t);
	return n && (t = t.replace(/\w/g, "")), `[${n ? "\\w" : ""}${t.replace(/[^\w\s]/g, "\\$&")}]`;
}
function qr(e) {
	let t = Object.create(null), n = Object.create(null);
	for (let { label: r } of e) {
		t[r[0]] = !0;
		for (let e = 1; e < r.length; e++) n[r[e]] = !0;
	}
	let r = Kr(t) + Kr(n) + "*$";
	return [RegExp("^" + r), new RegExp(r)];
}
function Jr(e) {
	let t = e.map((e) => typeof e == "string" ? { label: e } : e), [n, r] = t.every((e) => /^\w+$/.test(e.label)) ? [/\w*$/, /\w+$/] : qr(t);
	return (e) => {
		let i = e.matchBefore(r);
		return i || e.explicit ? {
			from: i ? i.from : e.pos,
			options: t,
			validFor: n
		} : null;
	};
}
function Yr(e, t) {
	return (n) => {
		for (let t = V(n.state).resolveInner(n.pos, -1); t; t = t.parent) {
			if (e.indexOf(t.name) > -1) return null;
			if (t.type.isTop) break;
		}
		return t(n);
	};
}
var Xr = class {
	constructor(e, t, n, r) {
		this.completion = e, this.source = t, this.match = n, this.score = r;
	}
};
function Zr(e) {
	return e.selection.main.from;
}
function Qr(e, t) {
	let { source: n } = e, r = t && n[0] != "^", i = n[n.length - 1] != "$";
	return !r && !i ? e : RegExp(`${r ? "^" : ""}(?:${n})${i ? "$" : ""}`, e.flags ?? (e.ignoreCase ? "i" : ""));
}
var $r = /*@__PURE__*/ de.define();
function ei(e, t, n, r) {
	let { main: i } = e.selection, a = n - i.from, s = r - i.from;
	return {
		...e.changeByRange((c) => {
			if (c != i && n != r && e.sliceDoc(c.from + a, c.from + s) != e.sliceDoc(n, r)) return { range: c };
			let l = e.toText(t);
			return {
				changes: {
					from: c.from + a,
					to: r == i.from ? c.to : c.from + s,
					insert: l
				},
				range: o.cursor(c.from + a + l.length)
			};
		}),
		scrollIntoView: !0,
		userEvent: "input.complete"
	};
}
var ti = /*@__PURE__*/ new WeakMap();
function ni(e) {
	if (!Array.isArray(e)) return e;
	let t = ti.get(e);
	return t || ti.set(e, t = Jr(e)), t;
}
var ri = /*@__PURE__*/ y.define(), ii = /*@__PURE__*/ y.define(), ai = class {
	constructor(e) {
		this.pattern = e, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
		for (let t = 0; t < e.length;) {
			let n = E(e, t), r = u(n);
			this.chars.push(n);
			let i = e.slice(t, t + r), a = i.toUpperCase();
			this.folded.push(E(a == i ? i.toLowerCase() : a, 0)), t += r;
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
			let r = E(e, 0), i = u(r), a = i == e.length ? 0 : -100;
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
				let a = E(e, i);
				(a == t[c] || a == n[c]) && (r[c++] = i), i += u(a);
			}
			if (c < s) return null;
		}
		let l = 0, d = 0, f = !1, p = 0, m = -1, h = -1, g = /[a-z]/.test(e), v = !0;
		for (let r = 0, c = Math.min(e.length, 200), ee = 0; r < c && d < s;) {
			let c = E(e, r);
			o < 0 && (l < s && c == t[l] && (i[l++] = r), p < s && (c == t[p] || c == n[p] ? (p == 0 && (m = r), h = r + 1, p++) : p = 0));
			let te, y = c < 255 ? c >= 48 && c <= 57 || c >= 97 && c <= 122 ? 2 : +(c >= 65 && c <= 90) : (te = _(c)) == te.toLowerCase() ? te == te.toUpperCase() ? 0 : 2 : 1;
			(!r || y == 1 && g || ee == 0 && y != 0) && (t[d] == c || n[d] == c && (f = !0) ? a[d++] = r : a.length && (v = !1)), ee = y, r += u(c);
		}
		return d == s && a[0] == 0 && v ? this.result(-100 + (f ? -200 : 0), a, e) : p == s && m == 0 ? this.ret(-200 - e.length + (h == e.length ? 0 : -100), [0, h]) : o > -1 ? this.ret(-700 - e.length, [o, o + this.pattern.length]) : p == s ? this.ret(-900 - e.length, [m, h]) : d == s ? this.result(-100 + (f ? -200 : 0) + -700 + (v ? 0 : -1100), a, e) : t.length == 2 ? null : this.result((r[0] ? -700 : 0) - 1300, r, e);
	}
	result(e, t, n) {
		let r = [], i = 0;
		for (let e of t) {
			let t = e + (this.astral ? u(E(n, e)) : 1);
			i && r[i - 1] == e ? r[i - 1] = t : (r[i++] = e, r[i++] = t);
		}
		return this.ret(e - n.length, r);
	}
}, oi = class {
	constructor(e) {
		this.pattern = e, this.matched = [], this.score = 0, this.folded = e.toLowerCase();
	}
	match(e) {
		if (e.length < this.pattern.length) return null;
		let t = e.slice(0, this.pattern.length), n = t == this.pattern ? 0 : t.toLowerCase() == this.folded ? -200 : null;
		return n == null ? null : (this.matched = [0, t.length], this.score = n + (e.length == this.pattern.length ? 0 : -100), this);
	}
}, W = /*@__PURE__*/ f.define({ combine(e) {
	return ne(e, {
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
		positionInfo: ci,
		filterStrict: !1,
		compareCompletions: (e, t) => (e.sortText || e.label).localeCompare(t.sortText || t.label),
		interactionDelay: 75,
		updateSyncTime: 100
	}, {
		defaultKeymap: (e, t) => e && t,
		closeOnBlur: (e, t) => e && t,
		icons: (e, t) => e && t,
		tooltipClass: (e, t) => (n) => si(e(n), t(n)),
		optionClass: (e, t) => (n) => si(e(n), t(n)),
		addToOptions: (e, t) => e.concat(t),
		filterStrict: (e, t) => e || t
	});
} });
function si(e, t) {
	return e ? t ? e + " " + t : e : t;
}
function ci(e, t, n, r, i, a) {
	let o = e.textDirection == ue.RTL, s = o, c = !1, l = "top", u, d, f = t.left - i.left, p = i.right - t.right, m = r.right - r.left, h = r.bottom - r.top;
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
var li = /*@__PURE__*/ y.define();
function ui(e) {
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
function di(e, t, n) {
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
var fi = class {
	constructor(e, t, n) {
		this.view = e, this.stateField = t, this.applyCompletion = n, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
			read: () => this.measureInfo(),
			write: (e) => this.placeInfo(e),
			key: this
		}, this.space = null, this.currentClass = "";
		let r = e.state.field(t), { options: i, selected: a } = r.open, o = e.state.facet(W);
		this.optionContent = ui(o), this.optionClass = o.optionClass, this.tooltipClass = o.tooltipClass, this.range = di(i.length, a, o.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(e.state), this.dom.addEventListener("mousedown", (n) => {
			let { options: r } = e.state.field(t).open;
			for (let t = n.target, i; t && t != this.dom; t = t.parentNode) if (t.nodeName == "LI" && (i = /-(\d+)$/.exec(t.id)) && +i[1] < r.length) {
				this.applyCompletion(e, r[+i[1]]), n.preventDefault();
				return;
			}
			if (n.target == this.list) {
				let t = this.list.classList.contains("cm-completionListIncompleteTop") && n.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && n.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
				t != null && (e.dispatch({ effects: li.of(t) }), n.preventDefault());
			}
		}), this.dom.addEventListener("focusout", (t) => {
			let n = e.state.field(this.stateField, !1);
			n && n.tooltip && e.state.facet(W).closeOnBlur && t.relatedTarget != e.contentDOM && e.dispatch({ effects: ii.of(null) });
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
			n.open && n.open.options == r || (this.range = di(r.length, i, e.state.facet(W).maxRenderedOptions), this.showOptions(r, t.id)), this.updateSel(), a != n.open?.disabled && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!a);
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
		(t.selected > -1 && t.selected < this.range.from || t.selected >= this.range.to) && (this.range = di(t.options.length, t.selected, this.view.state.facet(W).maxRenderedOptions), this.showOptions(t.options, e.id));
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
		return t && mi(this.list, t), t;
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
function pi(e, t) {
	return (n) => new fi(n, e, t);
}
function mi(e, t) {
	let n = e.getBoundingClientRect(), r = t.getBoundingClientRect(), i = n.height / e.offsetHeight;
	r.top < n.top ? e.scrollTop -= (n.top - r.top) / i : r.bottom > n.bottom && (e.scrollTop += (r.bottom - n.bottom) / i);
}
function hi(e) {
	return (e.boost || 0) * 100 + (e.apply ? 10 : 0) + (e.info ? 5 : 0) + +!!e.type;
}
function gi(e, t) {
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
		if (r.result.filter === !1) for (let t of r.result.options) a(new Xr(t, r.source, e ? e(t) : [], 1e9 - n.length));
		else {
			let n = t.sliceDoc(r.from, r.to), s, c = o.filterStrict ? new oi(n) : new ai(n);
			for (let t of r.result.options) if (s = c.match(t.label)) {
				let n = t.displayLabel ? e ? e(t, s.matched) : [] : s.matched, o = s.score + (t.boost || 0);
				if (a(new Xr(t, r.source, n, o)), typeof t.section == "object" && t.section.rank === "dynamic") {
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
		!c || c.label != t.label || c.detail != t.detail || c.type != null && t.type != null && c.type != t.type || c.apply != t.apply || c.boost != t.boost ? s.push(e) : hi(e.completion) > hi(c) && (s[s.length - 1] = e), c = e.completion;
	}
	return s;
}
var _i = class e {
	constructor(e, t, n, r, i, a) {
		this.options = e, this.attrs = t, this.tooltip = n, this.timestamp = r, this.selected = i, this.disabled = a;
	}
	setSelected(t, n) {
		return t == this.selected || t >= this.options.length ? this : new e(this.options, Si(n, t), this.tooltip, this.timestamp, t, this.disabled);
	}
	static build(t, n, r, i, a, o) {
		if (i && !o && t.some((e) => e.isPending)) return i.setDisabled();
		let s = gi(t, n);
		if (!s.length) return i && t.some((e) => e.isPending) ? i.setDisabled() : null;
		let c = n.facet(W).selectOnOpen ? 0 : -1;
		if (i && i.selected != c && i.selected != -1) {
			let e = i.options[i.selected].completion;
			for (let t = 0; t < s.length; t++) if (s[t].completion == e) {
				c = t;
				break;
			}
		}
		return new e(s, Si(r, c), {
			pos: t.reduce((e, t) => t.hasResult() ? Math.min(e, t.from) : e, 1e8),
			create: Ai,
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
}, vi = class e {
	constructor(e, t, n) {
		this.active = e, this.id = t, this.open = n;
	}
	static start() {
		return new e(Ci, "cm-ac-" + Math.floor(Math.random() * 2e6).toString(36), null);
	}
	update(t) {
		let { state: n } = t, r = n.facet(W), i = (r.override || n.languageDataAt("autocomplete", Zr(n)).map(ni)).map((e) => (this.active.find((t) => t.source == e) || new Ti(e, +!!this.active.some((e) => e.state != 0))).update(t, r));
		i.length == this.active.length && i.every((e, t) => e == this.active[t]) && (i = this.active);
		let a = this.open, o = t.effects.some((e) => e.is(Oi));
		a && t.docChanged && (a = a.map(t.changes)), t.selection || i.some((e) => e.hasResult() && t.changes.touchesRange(e.from, e.to)) || !yi(i, this.active) || o ? a = _i.build(i, n, this.id, a, r, o) : a && a.disabled && !i.some((e) => e.isPending) && (a = null), !a && i.every((e) => !e.isPending) && i.some((e) => e.hasResult()) && (i = i.map((e) => e.hasResult() ? new Ti(e.source, 0) : e));
		for (let e of t.effects) e.is(li) && (a &&= a.setSelected(e.value, this.id));
		return i == this.active && a == this.open ? this : new e(i, this.id, a);
	}
	get tooltip() {
		return this.open ? this.open.tooltip : null;
	}
	get attrs() {
		return this.open ? this.open.attrs : this.active.length ? bi : xi;
	}
};
function yi(e, t) {
	if (e == t) return !0;
	for (let n = 0, r = 0;;) {
		for (; n < e.length && !e[n].hasResult();) n++;
		for (; r < t.length && !t[r].hasResult();) r++;
		let i = n == e.length, a = r == t.length;
		if (i || a) return i == a;
		if (e[n++].result != t[r++].result) return !1;
	}
}
var bi = { "aria-autocomplete": "list" }, xi = {};
function Si(e, t) {
	let n = {
		"aria-autocomplete": "list",
		"aria-haspopup": "listbox",
		"aria-controls": e
	};
	return t > -1 && (n["aria-activedescendant"] = e + "-" + t), n;
}
var Ci = [];
function wi(e, t) {
	if (e.isUserEvent("input.complete")) {
		let n = e.annotation($r);
		if (n && t.activateOnCompletion(n)) return 12;
	}
	let n = e.isUserEvent("input.type");
	return n && t.activateOnTyping ? 5 : n ? 1 : e.isUserEvent("delete.backward") ? 2 : e.selection ? 8 : e.docChanged ? 16 : 0;
}
var Ti = class e {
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
		let r = wi(t, n), i = this;
		(r & 8 || r & 16 && this.touches(t)) && (i = new e(i.source, 0)), r & 4 && i.state == 0 && (i = new e(this.source, 1)), i = i.updateFor(t, r);
		for (let n of t.effects) if (n.is(ri)) i = new e(i.source, 1, n.value);
		else if (n.is(ii)) i = new e(i.source, 0);
		else if (n.is(Oi)) for (let e of n.value) e.source == i.source && (i = e);
		return i;
	}
	updateFor(e, t) {
		return this.map(e.changes);
	}
	map(e) {
		return this;
	}
	touches(e) {
		return e.changes.touchesRange(Zr(e.state));
	}
}, Ei = class e extends Ti {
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
		let i = t.changes.mapPos(this.from), a = t.changes.mapPos(this.to, 1), o = Zr(t.state);
		if (o > a || !r || n & 2 && (Zr(t.startState) == this.from || o < this.limit)) return new Ti(this.source, n & 4 ? 1 : 0);
		let s = t.changes.mapPos(this.limit);
		return Di(r.validFor, t.state, i, a) ? new e(this.source, this.explicit, s, r, i, a) : r.update && (r = r.update(r, i, a, new Gr(t.state, o, !1))) ? new e(this.source, this.explicit, s, r, r.from, r.to ?? Zr(t.state)) : new Ti(this.source, 1, this.explicit);
	}
	map(t) {
		if (t.empty) return this;
		let n = this.result.map ? this.result.map(this.result, t) : this.result;
		return n ? new e(this.source, this.explicit, t.mapPos(this.limit), n, t.mapPos(this.from), t.mapPos(this.to, 1)) : new Ti(this.source, 0);
	}
	touches(e) {
		return e.changes.touchesRange(this.from, this.to);
	}
};
function Di(e, t, n, r) {
	if (!e) return !1;
	let i = t.sliceDoc(n, r);
	return typeof e == "function" ? e(i, n, r, t) : Qr(e, !0).test(i);
}
var Oi = /*@__PURE__*/ y.define({ map(e, t) {
	return e.map((e) => e.map(t));
} }), G = /*@__PURE__*/ x.define({
	create() {
		return vi.start();
	},
	update(e, t) {
		return e.update(t);
	},
	provide: (e) => [h.from(e, (e) => e.tooltip), w.contentAttributes.from(e, (e) => e.attrs)]
});
function ki(e, t) {
	let n = t.completion.apply || t.completion.label, r = e.state.field(G).active.find((e) => e.source == t.source);
	return r instanceof Ei && (typeof n == "string" ? e.dispatch({
		...ei(e.state, n, r.from, r.to),
		annotations: $r.of(t.completion)
	}) : n(e, t.completion, r.from, r.to), !0);
}
var Ai = /*@__PURE__*/ pi(G, ki);
function ji(e, t = "option") {
	return (n) => {
		let r = n.state.field(G, !1);
		if (!r || !r.open || r.open.disabled || Date.now() - r.open.timestamp < n.state.facet(W).interactionDelay) return !1;
		let i = 1, a;
		t == "page" && (a = le(n, r.open.tooltip)) && (i = Math.max(2, Math.floor(a.dom.offsetHeight / a.dom.querySelector("li").offsetHeight) - 1));
		let { length: o } = r.open.options, s = r.open.selected > -1 ? r.open.selected + i * (e ? 1 : -1) : e ? 0 : o - 1;
		return s < 0 ? s = t == "page" ? 0 : o - 1 : s >= o && (s = t == "page" ? o - 1 : 0), n.dispatch({ effects: li.of(s) }), !0;
	};
}
var Mi = (e) => {
	let t = e.state.field(G, !1);
	return e.state.readOnly || !t || !t.open || t.open.selected < 0 || t.open.disabled || Date.now() - t.open.timestamp < e.state.facet(W).interactionDelay ? !1 : ki(e, t.open.options[t.open.selected]);
}, Ni = (e) => e.state.field(G, !1) ? (e.dispatch({ effects: ri.of(!0) }), !0) : !1, Pi = (e) => {
	let t = e.state.field(G, !1);
	return !t || !t.active.some((e) => e.state != 0) ? !1 : (e.dispatch({ effects: ii.of(null) }), !0);
}, Fi = class {
	constructor(e, t) {
		this.active = e, this.context = t, this.time = Date.now(), this.updates = [], this.done = void 0;
	}
}, Ii = 50, Li = 1e3, Ri = /*@__PURE__*/ _e.fromClass(class {
	constructor(e) {
		this.view = e, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
		for (let t of e.state.field(G).active) t.isPending && this.startQuery(t);
	}
	update(e) {
		let t = e.state.field(G), n = e.state.facet(W);
		if (!e.selectionSet && !e.docChanged && e.startState.field(G) == t) return;
		let i = e.transactions.some((e) => {
			let t = wi(e, n);
			return t & 8 || (e.selection || e.docChanged) && !(t & 3);
		});
		for (let t = 0; t < this.running.length; t++) {
			let n = this.running[t];
			if (i || n.context.abortOnDocChange && e.docChanged || n.updates.length + e.transactions.length > Ii && Date.now() - n.time > Li) {
				for (let e of n.context.abortListeners) try {
					e();
				} catch (e) {
					r(this.view.state, e);
				}
				n.context.abortListeners = null, this.running.splice(t--, 1);
			} else n.updates.push(...e.transactions);
		}
		this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), e.transactions.some((e) => e.effects.some((e) => e.is(ri))) && (this.pendingStart = !0);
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
		let { state: t } = this.view, n = new Gr(t, Zr(t), e.explicit, this.view), i = new Fi(e, n);
		this.running.push(i), Promise.resolve(e.source(n)).then((e) => {
			i.context.aborted || (i.done = e || null, this.scheduleAccept());
		}, (e) => {
			this.view.dispatch({ effects: ii.of(null) }), r(this.view.state, e);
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
				let n = Zr(i.updates.length ? i.updates[0].startState : this.view.state), r = Math.min(n, i.done.from + +!i.active.explicit), a = new Ei(i.active.source, i.active.explicit, r, i.done, i.done.from, i.done.to ?? n);
				for (let e of i.updates) a = a.update(e, t);
				if (a.hasResult()) {
					e.push(a);
					continue;
				}
			}
			let a = n.active.find((e) => e.source == i.active.source);
			if (a && a.isPending) {
				if (i.done == null) {
					let n = new Ti(i.active.source, 0);
					for (let e of i.updates) n = n.update(e, t);
					n.isPending || e.push(n);
				} else this.startQuery(a);
			}
		}
		(e.length || n.open && n.open.disabled) && this.view.dispatch({ effects: Oi.of(e) });
	}
}, { eventHandlers: {
	blur(e) {
		let t = this.view.state.field(G, !1);
		if (t && t.tooltip && this.view.state.facet(W).closeOnBlur) {
			let n = t.open && le(this.view, t.open.tooltip);
			n && n.dom.contains(e.relatedTarget) || setTimeout(() => this.view.dispatch({ effects: ii.of(null) }), 10);
		}
	},
	compositionstart() {
		this.composing = 1;
	},
	compositionend() {
		this.composing == 3 && setTimeout(() => this.view.dispatch({ effects: ri.of(!1) }), 20), this.composing = 0;
	}
} }), zi = typeof navigator == "object" && /*@__PURE__*/ /Win/.test(navigator.platform), Bi = /*@__PURE__*/ we.highest(/*@__PURE__*/ w.domEventHandlers({ keydown(e, t) {
	let n = t.state.field(G, !1);
	if (!n || !n.open || n.open.disabled || n.open.selected < 0 || !e.key || e.key.length > 1 || e.ctrlKey && !(zi && e.altKey) || e.metaKey) return !1;
	let r = n.open.options[n.open.selected], i = n.active.find((e) => e.source == r.source), a = r.completion.commitCharacters || i.result.commitCharacters;
	return a && a.indexOf(e.key) > -1 && ki(t, r), !1;
} })), Vi = /*@__PURE__*/ w.baseTheme({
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
}), Hi = class {
	constructor(e, t, n, r) {
		this.field = e, this.line = t, this.from = n, this.to = r;
	}
}, Ui = class e {
	constructor(e, t, n) {
		this.field = e, this.from = t, this.to = n;
	}
	map(t) {
		let n = t.mapPos(this.from, -1, v.TrackDel), r = t.mapPos(this.to, 1, v.TrackDel);
		return n == null || r == null ? null : new e(this.field, n, r);
	}
}, Wi = class e {
	constructor(e, t) {
		this.lines = e, this.fieldPositions = t;
	}
	instantiate(e, t) {
		let n = [], r = [t], i = e.doc.lineAt(t), a = /^\s*/.exec(i.text)[0];
		for (let i of this.lines) {
			if (n.length) {
				let n = a, o = /^\t*/.exec(i)[0].length;
				for (let t = 0; t < o; t++) n += e.facet(sn);
				r.push(t + n.length - o), i = n + i.slice(o);
			}
			n.push(i), t += i.length + 1;
		}
		return {
			text: n,
			ranges: this.fieldPositions.map((e) => new Ui(e.field, r[e.line] + e.from, r[e.line] + e.to))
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
				i.push(new Hi(s, r.length, a.index, a.index + c.length)), e = e.slice(0, a.index) + o + e.slice(a.index + a[0].length);
			}
			e = e.replace(/\\([{}])/g, (e, t, n) => {
				for (let e of i) e.line == r.length && e.from > n && (e.from--, e.to--);
				return t;
			}), r.push(e);
		}
		return new e(r, i);
	}
}, Gi = /*@__PURE__*/ D.widget({ widget: /*@__PURE__*/ new class extends ae {
	toDOM() {
		let e = document.createElement("span");
		return e.className = "cm-snippetFieldPosition", e;
	}
	ignoreEvent() {
		return !1;
	}
}() }), Ki = /*@__PURE__*/ D.mark({ class: "cm-snippetField" }), qi = class e {
	constructor(e, t) {
		this.ranges = e, this.active = t, this.deco = D.set(e.map((e) => (e.from == e.to ? Gi : Ki).range(e.from, e.to)), !0);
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
}, Ji = /*@__PURE__*/ y.define({ map(e, t) {
	return e && e.map(t);
} }), Yi = /*@__PURE__*/ y.define(), Xi = /*@__PURE__*/ x.define({
	create() {
		return null;
	},
	update(e, t) {
		for (let n of t.effects) {
			if (n.is(Ji)) return n.value;
			if (n.is(Yi) && e) return new qi(e.ranges, n.value);
		}
		return e && t.docChanged && (e = e.map(t.changes)), e && t.selection && !e.selectionInsideField(t.selection) && (e = null), e;
	},
	provide: (e) => w.decorations.from(e, (e) => e ? e.deco : D.none)
});
function Zi(e, t) {
	return o.create(e.filter((e) => e.field == t).map((e) => o.range(e.from, e.to)));
}
function Qi(e) {
	let t = Wi.parse(e);
	return (e, n, r, i) => {
		let { text: a, ranges: o } = t.instantiate(e.state, r), { main: c } = e.state.selection, l = {
			changes: {
				from: r,
				to: i == c.from ? c.to : i,
				insert: s.of(a)
			},
			scrollIntoView: !0,
			annotations: n ? [$r.of(n), d.userEvent.of("input.complete")] : void 0
		};
		if (o.length && (l.selection = Zi(o, 0)), o.some((e) => e.field > 0)) {
			let t = new qi(o, 0), n = l.effects = [Ji.of(t)];
			e.state.field(Xi, !1) === void 0 && n.push(y.appendConfig.of([
				Xi,
				na,
				ia,
				Vi
			]));
		}
		e.dispatch(e.state.update(l));
	};
}
function $i(e) {
	return ({ state: t, dispatch: n }) => {
		let r = t.field(Xi, !1);
		if (!r || e < 0 && r.active == 0) return !1;
		let i = r.active + e, a = e > 0 && !r.ranges.some((t) => t.field == i + e);
		return n(t.update({
			selection: Zi(r.ranges, i),
			effects: Ji.of(a ? null : new qi(r.ranges, i)),
			scrollIntoView: !0
		})), !0;
	};
}
var ea = [{
	key: "Tab",
	run: /* @__PURE__ */ $i(1),
	shift: /* @__PURE__ */ $i(-1)
}, {
	key: "Escape",
	run: ({ state: e, dispatch: t }) => e.field(Xi, !1) ? (t(e.update({ effects: Ji.of(null) })), !0) : !1
}], ta = /*@__PURE__*/ f.define({ combine(e) {
	return e.length ? e[0] : ea;
} }), na = /*@__PURE__*/ we.highest(/*@__PURE__*/ Se.compute([ta], (e) => e.facet(ta)));
function ra(e, t) {
	return {
		...t,
		apply: Qi(e)
	};
}
var ia = /*@__PURE__*/ w.domEventHandlers({ mousedown(e, t) {
	let n = t.state.field(Xi, !1), r;
	if (!n || (r = t.posAtCoords({
		x: e.clientX,
		y: e.clientY
	})) == null) return !1;
	let i = n.ranges.find((e) => e.from <= r && e.to >= r);
	return !i || i.field == n.active ? !1 : (t.dispatch({
		selection: Zi(n.ranges, i.field),
		effects: Ji.of(n.ranges.some((e) => e.field > i.field) ? new qi(n.ranges, i.field) : null),
		scrollIntoView: !0
	}), !0);
} }), aa = {
	brackets: [
		"(",
		"[",
		"{",
		"'",
		"\""
	],
	before: ")]}:;>",
	stringPrefixes: []
}, oa = /*@__PURE__*/ y.define({ map(e, t) {
	return t.mapPos(e, -1, v.TrackAfter) ?? void 0;
} }), sa = /*@__PURE__*/ new class extends c {}();
sa.startSide = 1, sa.endSide = -1;
var ca = /*@__PURE__*/ x.define({
	create() {
		return n.empty;
	},
	update(e, t) {
		if (e = e.map(t.changes), t.selection) {
			let n = t.state.doc.lineAt(t.selection.main.head);
			e = e.update({ filter: (e) => e >= n.from && e <= n.to });
		}
		for (let n of t.effects) n.is(oa) && (e = e.update({ add: [sa.range(n.value, n.value + 1)] }));
		return e;
	}
});
function la() {
	return [ma, ca];
}
var ua = "()[]{}<>«»»«［］｛｝";
function da(e) {
	for (let t = 0; t < 16; t += 2) if (ua.charCodeAt(t) == e) return ua.charAt(t + 1);
	return _(e < 128 ? e : e + 1);
}
function fa(e, t) {
	return e.languageDataAt("closeBrackets", t)[0] || aa;
}
var pa = typeof navigator == "object" && /*@__PURE__*/ /Android\b/.test(navigator.userAgent), ma = /*@__PURE__*/ w.inputHandler.of((e, t, n, r) => {
	if ((pa ? e.composing : e.compositionStarted) || e.state.readOnly) return !1;
	let i = e.state.selection.main;
	if (r.length > 2 || r.length == 2 && u(E(r, 0)) == 1 || t != i.from || n != i.to) return !1;
	let a = ga(e.state, r);
	return a ? (e.dispatch(a), !0) : !1;
}), ha = [{
	key: "Backspace",
	run: ({ state: e, dispatch: t }) => {
		if (e.readOnly) return !1;
		let n = fa(e, e.selection.main.head).brackets || aa.brackets, r = null, i = e.changeByRange((t) => {
			if (t.empty) {
				let r = ya(e.doc, t.head);
				for (let i of n) if (i == r && va(e.doc, t.head) == da(E(i, 0))) return {
					changes: {
						from: t.head - i.length,
						to: t.head + i.length
					},
					range: o.cursor(t.head - i.length)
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
function ga(e, t) {
	let n = fa(e, e.selection.main.head), r = n.brackets || aa.brackets;
	for (let i of r) {
		let a = da(E(i, 0));
		if (t == i) return a == i ? Sa(e, i, r.indexOf(i + i + i) > -1, n) : ba(e, i, a, n.before || aa.before);
		if (t == a && _a(e, e.selection.main.from)) return xa(e, i, a);
	}
	return null;
}
function _a(e, t) {
	let n = !1;
	return e.field(ca).between(0, e.doc.length, (e) => {
		e == t && (n = !0);
	}), n;
}
function va(e, t) {
	let n = e.sliceString(t, t + 2);
	return n.slice(0, u(E(n, 0)));
}
function ya(e, t) {
	let n = e.sliceString(t - 2, t);
	return u(E(n, 0)) == n.length ? n : n.slice(1);
}
function ba(e, t, n, r) {
	let i = null, a = e.changeByRange((a) => {
		if (!a.empty) return {
			changes: [{
				insert: t,
				from: a.from
			}, {
				insert: n,
				from: a.to
			}],
			effects: oa.of(a.to + t.length),
			range: o.range(a.anchor + t.length, a.head + t.length)
		};
		let s = va(e.doc, a.head);
		return !s || /\s/.test(s) || r.indexOf(s) > -1 ? {
			changes: {
				insert: t + n,
				from: a.head
			},
			effects: oa.of(a.head + t.length),
			range: o.cursor(a.head + t.length)
		} : { range: i = a };
	});
	return i ? null : e.update(a, {
		scrollIntoView: !0,
		userEvent: "input.type"
	});
}
function xa(e, t, n) {
	let r = null, i = e.changeByRange((t) => t.empty && va(e.doc, t.head) == n ? {
		changes: {
			from: t.head,
			to: t.head + n.length,
			insert: n
		},
		range: o.cursor(t.head + n.length)
	} : r = { range: t });
	return r ? null : e.update(i, {
		scrollIntoView: !0,
		userEvent: "input.type"
	});
}
function Sa(e, t, n, r) {
	let i = r.stringPrefixes || aa.stringPrefixes, a = null, s = e.changeByRange((r) => {
		if (!r.empty) return {
			changes: [{
				insert: t,
				from: r.from
			}, {
				insert: t,
				from: r.to
			}],
			effects: oa.of(r.to + t.length),
			range: o.range(r.anchor + t.length, r.head + t.length)
		};
		let s = r.head, c = va(e.doc, s), l;
		if (c == t) {
			if (Ca(e, s)) return {
				changes: {
					insert: t + t,
					from: s
				},
				effects: oa.of(s + t.length),
				range: o.cursor(s + t.length)
			};
			if (_a(e, s)) {
				let r = n && e.sliceDoc(s, s + t.length * 3) == t + t + t ? t + t + t : t;
				return {
					changes: {
						from: s,
						to: s + r.length,
						insert: r
					},
					range: o.cursor(s + r.length)
				};
			}
		} else if (n && e.sliceDoc(s - 2 * t.length, s) == t + t && (l = Ta(e, s - 2 * t.length, i)) > -1 && Ca(e, l)) return {
			changes: {
				insert: t + t + t + t,
				from: s
			},
			effects: oa.of(s + t.length),
			range: o.cursor(s + t.length)
		};
		else if (e.charCategorizer(s)(c) != g.Word && Ta(e, s, i) > -1 && !wa(e, s, t, i)) return {
			changes: {
				insert: t + t,
				from: s
			},
			effects: oa.of(s + t.length),
			range: o.cursor(s + t.length)
		};
		return { range: a = r };
	});
	return a ? null : e.update(s, {
		scrollIntoView: !0,
		userEvent: "input.type"
	});
}
function Ca(e, t) {
	let n = V(e).resolveInner(t + 1);
	return n.parent && n.from == t;
}
function wa(e, t, n, r) {
	let i = V(e).resolveInner(t, -1), a = r.reduce((e, t) => Math.max(e, t.length), 0);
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
function Ta(e, t, n) {
	let r = e.charCategorizer(t);
	if (r(e.sliceDoc(t - 1, t)) != g.Word) return t;
	for (let i of n) {
		let n = t - i.length;
		if (e.sliceDoc(n, t) == i && r(e.sliceDoc(n - 1, n)) != g.Word) return n;
	}
	return -1;
}
function Ea(e = {}) {
	return [
		Bi,
		G,
		W.of(e),
		Ri,
		Oa,
		Vi
	];
}
var Da = [
	{
		key: "Ctrl-Space",
		run: Ni
	},
	{
		mac: "Alt-`",
		run: Ni
	},
	{
		mac: "Alt-i",
		run: Ni
	},
	{
		key: "Escape",
		run: Pi
	},
	{
		key: "ArrowDown",
		run: /*@__PURE__*/ ji(!0)
	},
	{
		key: "ArrowUp",
		run: /*@__PURE__*/ ji(!1)
	},
	{
		key: "PageDown",
		run: /*@__PURE__*/ ji(!0, "page")
	},
	{
		key: "PageUp",
		run: /*@__PURE__*/ ji(!1, "page")
	},
	{
		key: "Enter",
		run: Mi
	}
], Oa = /*@__PURE__*/ we.highest(/*@__PURE__*/ Se.computeN([W], (e) => e.facet(W).defaultKeymap ? [Da] : [])), ka = (e) => {
	let { state: t } = e, n = t.doc.lineAt(t.selection.main.from), r = Pa(e.state, n.from);
	return r.line ? ja(e) : r.block ? Na(e) : !1;
};
function Aa(e, t) {
	return ({ state: n, dispatch: r }) => {
		if (n.readOnly) return !1;
		let i = e(t, n);
		return i ? (r(n.update(i)), !0) : !1;
	};
}
var ja = /*@__PURE__*/ Aa(za, 0), Ma = /*@__PURE__*/ Aa(Ra, 0), Na = /*@__PURE__*/ Aa((e, t) => Ra(e, t, La(t)), 0);
function Pa(e, t) {
	let n = e.languageDataAt("commentTokens", t, 1);
	return n.length ? n[0] : {};
}
var Fa = 50;
function Ia(e, { open: t, close: n }, r, i) {
	let a = e.sliceDoc(r - Fa, r), o = e.sliceDoc(i, i + Fa), s = /\s*$/.exec(a)[0].length, c = /^\s*/.exec(o)[0].length, l = a.length - s;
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
	i - r <= 100 ? u = d = e.sliceDoc(r, i) : (u = e.sliceDoc(r, r + Fa), d = e.sliceDoc(i - Fa, i));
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
function La(e) {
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
function Ra(e, t, n = t.selection.ranges) {
	let r = n.map((e) => Pa(t, e.from).block);
	if (!r.every((e) => e)) return null;
	let i = n.map((e, n) => Ia(t, r[n], e.from, e.to));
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
function za(e, t, n = t.selection.ranges) {
	let r = [], i = -1;
	e: for (let { from: e, to: a } of n) {
		let n = r.length, o = 1e9, s;
		for (let n = e; n <= a;) {
			let c = t.doc.lineAt(n);
			if (s == null && (s = Pa(t, c.from).line, !s)) continue e;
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
var Ba = /*@__PURE__*/ de.define(), Va = /*@__PURE__*/ de.define(), Ha = /*@__PURE__*/ f.define(), Ua = /*@__PURE__*/ f.define({ combine(e) {
	return ne(e, {
		minDepth: 100,
		newGroupDelay: 500,
		joinToEvent: (e, t) => t
	}, {
		minDepth: Math.max,
		newGroupDelay: Math.min,
		joinToEvent: (e, t) => (n, r) => e(n, r) || t(n, r)
	});
} }), Wa = /*@__PURE__*/ x.define({
	create() {
		return co.empty;
	},
	update(e, t) {
		let n = t.state.facet(Ua), r = t.annotation(Ba);
		if (r) {
			let i = Za.fromTransaction(t, r.selection), a = r.side, o = a == 0 ? e.undone : e.done;
			return o = i ? Qa(o, o.length, n.minDepth, i) : ro(o, t.startState.selection), new co(a == 0 ? r.rest : o, a == 0 ? o : r.rest);
		}
		let i = t.annotation(Va);
		if ((i == "full" || i == "before") && (e = e.isolate()), t.annotation(d.addToHistory) === !1) return t.changes.empty ? e : e.addMapping(t.changes.desc);
		let a = Za.fromTransaction(t), o = t.annotation(d.time), s = t.annotation(d.userEvent);
		return a ? e = e.addChanges(a, o, s, n, t) : t.selection && (e = e.addSelection(t.startState.selection, o, s, n.newGroupDelay)), (i == "full" || i == "after") && (e = e.isolate()), e;
	},
	toJSON(e) {
		return {
			done: e.done.map((e) => e.toJSON()),
			undone: e.undone.map((e) => e.toJSON())
		};
	},
	fromJSON(e) {
		return new co(e.done.map(Za.fromJSON), e.undone.map(Za.fromJSON));
	}
});
function Ga(e = {}) {
	return [
		Wa,
		Ua.of(e),
		w.domEventHandlers({ beforeinput(e, t) {
			let n = e.inputType == "historyUndo" ? qa : e.inputType == "historyRedo" ? Ja : null;
			return n ? (e.preventDefault(), n(t)) : !1;
		} })
	];
}
function Ka(e, t) {
	return function({ state: n, dispatch: r }) {
		if (!t && n.readOnly) return !1;
		let i = n.field(Wa, !1);
		if (!i) return !1;
		let a = i.pop(e, n, t);
		return a ? (r(a), !0) : !1;
	};
}
var qa = /*@__PURE__*/ Ka(0, !1), Ja = /*@__PURE__*/ Ka(1, !1), Ya = /*@__PURE__*/ Ka(0, !0), Xa = /*@__PURE__*/ Ka(1, !0), Za = class e {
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
		return new e(t.changes && m.fromJSON(t.changes), [], t.mapped && p.fromJSON(t.mapped), t.startSelection && o.fromJSON(t.startSelection), t.selectionsAfter.map(o.fromJSON));
	}
	static fromTransaction(t, n) {
		let r = K;
		for (let e of t.startState.facet(Ha)) {
			let n = e(t);
			n.length && (r = r.concat(n));
		}
		return !r.length && t.changes.empty ? null : new e(t.changes.invert(t.startState.doc), r, void 0, n || t.startState.selection, K);
	}
	static selection(t) {
		return new e(void 0, K, void 0, void 0, t);
	}
};
function Qa(e, t, n, r) {
	let i = t + 1 > n + 20 ? t - n - 1 : 0, a = e.slice(i, t);
	return a.push(r), a;
}
function $a(e, t) {
	let n = [], r = !1;
	return e.iterChangedRanges((e, t) => n.push(e, t)), t.iterChangedRanges((e, t, i, a) => {
		for (let e = 0; e < n.length;) {
			let t = n[e++], o = n[e++];
			a >= t && i <= o && (r = !0);
		}
	}), r;
}
function eo(e, t) {
	return e.ranges.length == t.ranges.length && e.ranges.filter((e, n) => e.empty != t.ranges[n].empty).length === 0;
}
function to(e, t) {
	return e.length ? t.length ? e.concat(t) : e : t;
}
var K = [], no = 200;
function ro(e, t) {
	if (e.length) {
		let n = e[e.length - 1], r = n.selectionsAfter.slice(Math.max(0, n.selectionsAfter.length - no));
		return r.length && r[r.length - 1].eq(t) ? e : (r.push(t), Qa(e, e.length - 1, 1e9, n.setSelAfter(r)));
	}
	return [Za.selection([t])];
}
function io(e) {
	let t = e[e.length - 1], n = e.slice();
	return n[e.length - 1] = t.setSelAfter(t.selectionsAfter.slice(0, t.selectionsAfter.length - 1)), n;
}
function ao(e, t) {
	if (!e.length) return e;
	let n = e.length, r = K;
	for (; n;) {
		let i = oo(e[n - 1], t, r);
		if (i.changes && !i.changes.empty || i.effects.length) {
			let t = e.slice(0, n);
			return t[n - 1] = i, t;
		}
		t = i.mapped, n--, r = i.selectionsAfter;
	}
	return r.length ? [Za.selection(r)] : K;
}
function oo(e, t, n) {
	let r = to(e.selectionsAfter.length ? e.selectionsAfter.map((e) => e.map(t)) : K, n);
	if (!e.changes) return Za.selection(r);
	let i = e.changes.map(t), a = t.mapDesc(e.changes, !0), o = e.mapped ? e.mapped.composeDesc(a) : a;
	return new Za(i, y.mapEffects(e.effects, t), o, e.startSelection.map(a), r);
}
var so = /^(input\.type|delete)($|\.)/, co = class e {
	constructor(e, t, n = 0, r = void 0) {
		this.done = e, this.undone = t, this.prevTime = n, this.prevUserEvent = r;
	}
	isolate() {
		return this.prevTime ? new e(this.done, this.undone) : this;
	}
	addChanges(t, n, r, i, a) {
		let o = this.done, s = o[o.length - 1];
		return o = s && s.changes && !s.changes.empty && t.changes && (!r || so.test(r)) && (!s.selectionsAfter.length && n - this.prevTime < i.newGroupDelay && i.joinToEvent(a, $a(s.changes, t.changes)) || r == "input.type.compose") ? Qa(o, o.length - 1, i.minDepth, new Za(t.changes.compose(s.changes), to(y.mapEffects(t.effects, s.changes), s.effects), s.mapped, s.startSelection, K)) : Qa(o, o.length, i.minDepth, t), new e(o, K, n, r);
	}
	addSelection(t, n, r, i) {
		let a = this.done.length ? this.done[this.done.length - 1].selectionsAfter : K;
		return a.length > 0 && n - this.prevTime < i && r == this.prevUserEvent && r && /^select($|\.)/.test(r) && eo(a[a.length - 1], t) ? this : new e(ro(this.done, t), this.undone, n, r);
	}
	addMapping(t) {
		return new e(ao(this.done, t), ao(this.undone, t), this.prevTime, this.prevUserEvent);
	}
	pop(e, t, n) {
		let r = e == 0 ? this.done : this.undone;
		if (r.length == 0) return null;
		let i = r[r.length - 1], a = i.selectionsAfter[0] || (i.startSelection ? i.startSelection.map(i.changes.invertedDesc, 1) : t.selection);
		if (n && i.selectionsAfter.length) return t.update({
			selection: i.selectionsAfter[i.selectionsAfter.length - 1],
			annotations: Ba.of({
				side: e,
				rest: io(r),
				selection: a
			}),
			userEvent: e == 0 ? "select.undo" : "select.redo",
			scrollIntoView: !0
		});
		if (i.changes) {
			let n = r.length == 1 ? K : r.slice(0, r.length - 1);
			return i.mapped && (n = ao(n, i.mapped)), t.update({
				changes: i.changes,
				selection: i.startSelection,
				effects: i.effects,
				annotations: Ba.of({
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
co.empty = /*@__PURE__*/ new co(K, K);
var lo = [
	{
		key: "Mod-z",
		run: qa,
		preventDefault: !0
	},
	{
		key: "Mod-y",
		mac: "Mod-Shift-z",
		run: Ja,
		preventDefault: !0
	},
	{
		linux: "Ctrl-Shift-z",
		run: Ja,
		preventDefault: !0
	},
	{
		key: "Mod-u",
		run: Ya,
		preventDefault: !0
	},
	{
		key: "Alt-u",
		mac: "Mod-Shift-u",
		run: Xa,
		preventDefault: !0
	}
];
function uo(e, t) {
	return o.create(e.ranges.map(t), e.mainIndex);
}
function q(e, t) {
	return e.update({
		selection: t,
		scrollIntoView: !0,
		userEvent: "select"
	});
}
function J({ state: e, dispatch: t }, n) {
	let r = uo(e.selection, n);
	return !r.eq(e.selection, !0) && (t(q(e, r)), !0);
}
function fo(e, t) {
	return o.cursor(t ? e.to : e.from);
}
function po(e, t) {
	return J(e, (n) => n.empty ? e.moveByChar(n, t) : fo(n, t));
}
function Y(e) {
	return e.textDirectionAt(e.state.selection.main.head) == ue.LTR;
}
var mo = (e) => po(e, !Y(e)), ho = (e) => po(e, Y(e));
function go(e, t) {
	return J(e, (n) => n.empty ? e.moveByGroup(n, t) : fo(n, t));
}
var _o = (e) => go(e, !Y(e)), vo = (e) => go(e, Y(e));
typeof Intl < "u" && Intl.Segmenter;
function yo(e, t, n) {
	if (t.type.prop(n)) return !0;
	let r = t.to - t.from;
	return r && (r > 2 || /[^\s,.;:]/.test(e.sliceDoc(t.from, t.to))) || t.firstChild;
}
function bo(e, t, n) {
	let r = V(e).resolveInner(t.head), i = n ? k.closedBy : k.openedBy;
	for (let a = t.head;;) {
		let t = n ? r.childAfter(a) : r.childBefore(a);
		if (!t) break;
		yo(e, t, i) ? r = t : a = n ? t.to : t.from;
	}
	let a = r.type.prop(i), s, c;
	return c = a && (s = n ? U(e, r.from, 1) : U(e, r.to, -1)) && s.matched ? n ? s.end.to : s.end.from : n ? r.to : r.from, o.cursor(c, n ? -1 : 1);
}
var xo = (e) => J(e, (t) => bo(e.state, t, !Y(e))), So = (e) => J(e, (t) => bo(e.state, t, Y(e)));
function Co(e, t) {
	return J(e, (n) => {
		if (!n.empty) return fo(n, t);
		let r = e.moveVertically(n, t);
		return r.head == n.head ? e.moveToLineBoundary(n, t) : r;
	});
}
var wo = (e) => Co(e, !1), To = (e) => Co(e, !0);
function Eo(e) {
	let t = e.scrollDOM.clientHeight < e.scrollDOM.scrollHeight - 2, n = 0, r = 0, i;
	if (t) {
		for (let t of e.state.facet(w.scrollMargins)) {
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
function Do(e, t) {
	let n = Eo(e), { state: r } = e, i = uo(r.selection, (r) => r.empty ? e.moveVertically(r, t, n.height) : fo(r, t));
	if (i.eq(r.selection)) return !1;
	let a;
	if (n.selfScroll) {
		let t = e.coordsAtPos(r.selection.main.head), o = e.scrollDOM.getBoundingClientRect(), s = o.top + n.marginTop, c = o.bottom - n.marginBottom;
		t && t.top > s && t.bottom < c && (a = w.scrollIntoView(i.main.head, {
			y: "start",
			yMargin: t.top - s
		}));
	}
	return e.dispatch(q(r, i), { effects: a }), !0;
}
var Oo = (e) => Do(e, !1), ko = (e) => Do(e, !0);
function Ao(e, t, n) {
	let r = e.lineBlockAt(t.head), i = e.moveToLineBoundary(t, n);
	if (i.head == t.head && i.head != (n ? r.to : r.from) && (i = e.moveToLineBoundary(t, n, !1)), !n && i.head == r.from && r.length) {
		let n = /^\s*/.exec(e.state.sliceDoc(r.from, Math.min(r.from + 100, r.to)))[0].length;
		n && t.head != r.from + n && (i = o.cursor(r.from + n));
	}
	return i;
}
var jo = (e) => J(e, (t) => Ao(e, t, !0)), Mo = (e) => J(e, (t) => Ao(e, t, !1)), No = (e) => J(e, (t) => Ao(e, t, !Y(e))), Po = (e) => J(e, (t) => Ao(e, t, Y(e))), Fo = (e) => J(e, (t) => e.moveToLineBoundary(t, !1, !1)), Io = (e) => J(e, (t) => e.moveToLineBoundary(t, !0, !1));
function Lo(e, t, n) {
	let r = !1, i = uo(e.selection, (t) => {
		let i = U(e, t.head, -1) || U(e, t.head, 1) || t.head > 0 && U(e, t.head - 1, 1) || t.head < e.doc.length && U(e, t.head + 1, -1);
		if (!i || !i.end) return t;
		r = !0;
		let a = i.start.from == t.head ? i.end.to : i.end.from;
		return n ? o.range(t.anchor, a) : o.cursor(a);
	});
	return r ? (t(q(e, i)), !0) : !1;
}
var Ro = ({ state: e, dispatch: t }) => Lo(e, t, !1);
function X(e, t, n) {
	let r = uo(e.state.selection, (e) => {
		e.undirectional && e.head >= e.anchor != t && (e = o.range(e.head, e.anchor));
		let r = n(e);
		return o.range(e.anchor, r.head, r.goalColumn, r.bidiLevel || void 0, r.assoc);
	});
	return !r.eq(e.state.selection) && (e.dispatch(q(e.state, r)), !0);
}
function zo(e, t) {
	return X(e, t, (n) => e.moveByChar(n, t));
}
var Bo = (e) => zo(e, !Y(e)), Vo = (e) => zo(e, Y(e));
function Ho(e, t) {
	return X(e, t, (n) => e.moveByGroup(n, t));
}
var Uo = (e) => Ho(e, !Y(e)), Wo = (e) => Ho(e, Y(e)), Go = (e) => {
	let t = !Y(e);
	return X(e, t, (n) => bo(e.state, n, t));
}, Ko = (e) => {
	let t = Y(e);
	return X(e, t, (n) => bo(e.state, n, t));
};
function qo(e, t) {
	return X(e, t, (n) => e.moveVertically(n, t));
}
var Jo = (e) => qo(e, !1), Yo = (e) => qo(e, !0);
function Xo(e, t) {
	return X(e, t, (n) => e.moveVertically(n, t, Eo(e).height));
}
var Zo = (e) => Xo(e, !1), Qo = (e) => Xo(e, !0), $o = (e) => X(e, !0, (t) => Ao(e, t, !0)), es = (e) => X(e, !1, (t) => Ao(e, t, !1)), ts = (e) => {
	let t = !Y(e);
	return X(e, t, (n) => Ao(e, n, t));
}, ns = (e) => {
	let t = Y(e);
	return X(e, t, (n) => Ao(e, n, t));
}, rs = (e) => X(e, !1, (t) => o.cursor(e.lineBlockAt(t.head).from)), is = (e) => X(e, !0, (t) => o.cursor(e.lineBlockAt(t.head).to)), as = ({ state: e, dispatch: t }) => (t(q(e, { anchor: 0 })), !0), os = ({ state: e, dispatch: t }) => (t(q(e, { anchor: e.doc.length })), !0), ss = ({ state: e, dispatch: t }) => (t(q(e, {
	anchor: e.selection.main.anchor,
	head: 0
})), !0), cs = ({ state: e, dispatch: t }) => (t(q(e, {
	anchor: e.selection.main.anchor,
	head: e.doc.length
})), !0), ls = ({ state: e, dispatch: t }) => (t(e.update({
	selection: {
		anchor: 0,
		head: e.doc.length
	},
	userEvent: "select"
})), !0), us = ({ state: e, dispatch: t }) => {
	let n = ks(e).map(({ from: t, to: n }) => o.undirectionalRange(t, Math.min(n + 1, e.doc.length)));
	return t(e.update({
		selection: o.create(n),
		userEvent: "select"
	})), !0;
}, ds = ({ state: e, dispatch: t }) => {
	let n = uo(e.selection, (t) => {
		let n = V(e), r = n.resolveStack(t.from, 1);
		if (t.empty) {
			let e = n.resolveStack(t.from, -1);
			e.node.from >= r.node.from && e.node.to <= r.node.to && (r = e);
		}
		for (let e = r; e; e = e.next) {
			let { node: n } = e;
			if ((n.from < t.from && n.to >= t.to || n.to > t.to && n.from <= t.from) && e.next) return o.undirectionalRange(n.from, n.to);
		}
		return t;
	});
	return !n.eq(e.selection) && (t(q(e, n)), !0);
};
function fs(e, t) {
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
	return i.length != r.ranges.length && (e.dispatch(q(n, o.create(i, i.length - 1))), !0);
}
var ps = (e) => fs(e, !1), ms = (e) => fs(e, !0), hs = ({ state: e, dispatch: t }) => {
	let n = e.selection, r = null;
	return n.ranges.length > 1 ? r = o.create([n.main]) : n.main.empty || (r = o.create([o.cursor(n.main.head)])), r ? (t(q(e, r)), !0) : !1;
};
function gs(e, t) {
	if (e.state.readOnly) return !1;
	let n = "delete.selection", { state: r } = e, i = r.changeByRange((r) => {
		let { from: i, to: a } = r;
		if (i == a) {
			let o = t(r);
			o < i ? (n = "delete.backward", o = _s(e, o, !1)) : o > i && (n = "delete.forward", o = _s(e, o, !0)), i = Math.min(i, o), a = Math.max(a, o);
		} else i = _s(e, i, !1), a = _s(e, a, !0);
		return i == a ? { range: r } : {
			changes: {
				from: i,
				to: a
			},
			range: o.cursor(i, i < r.head ? -1 : 1)
		};
	});
	return !i.changes.empty && (e.dispatch(r.update(i, {
		scrollIntoView: !0,
		userEvent: n,
		effects: n == "delete.selection" ? w.announce.of(r.phrase("Selection deleted")) : void 0
	})), !0);
}
function _s(e, t, n) {
	if (e instanceof w) for (let r of e.state.facet(w.atomicRanges).map((t) => t(e))) r.between(t, t, (e, r) => {
		e < t && r > t && (t = n ? r : e);
	});
	return t;
}
var vs = (e, t, n) => gs(e, (r) => {
	let i = r.from, { state: a } = e, o = a.doc.lineAt(i), s, c;
	if (n && !t && i > o.from && i < o.from + 200 && !/[^ \t]/.test(s = o.text.slice(0, i - o.from))) {
		if (s[s.length - 1] == "	") return i - 1;
		let e = S(s, a.tabSize) % cn(a) || cn(a);
		for (let t = 0; t < e && s[s.length - 1 - t] == " "; t++) i--;
		c = i;
	} else c = C(o.text, i - o.from, t, t) + o.from, c == i && o.number != (t ? a.doc.lines : 1) ? c += t ? 1 : -1 : !t && /[\ufe00-\ufe0f]/.test(o.text.slice(c - o.from, i - o.from)) && (c = C(o.text, c - o.from, !1, !1) + o.from);
	return c;
}), ys = (e) => vs(e, !1, !0), bs = (e) => vs(e, !0, !1), xs = (e, t) => gs(e, (n) => {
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
}), Ss = (e) => xs(e, !1), Cs = (e) => xs(e, !0), ws = (e) => gs(e, (t) => {
	let n = e.lineBlockAt(t.head).to;
	return t.head < n ? n : Math.min(e.state.doc.length, t.head + 1);
}), Ts = (e) => gs(e, (t) => {
	let n = e.moveToLineBoundary(t, !1).head;
	return t.head > n ? n : Math.max(0, t.head - 1);
}), Es = (e) => gs(e, (t) => {
	let n = e.moveToLineBoundary(t, !0).head;
	return t.head < n ? n : Math.min(e.state.doc.length, t.head + 1);
}), Ds = ({ state: e, dispatch: t }) => {
	if (e.readOnly) return !1;
	let n = e.changeByRange((e) => ({
		changes: {
			from: e.from,
			to: e.to,
			insert: s.of(["", ""])
		},
		range: o.cursor(e.from)
	}));
	return t(e.update(n, {
		scrollIntoView: !0,
		userEvent: "input"
	})), !0;
}, Os = ({ state: e, dispatch: t }) => {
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
			range: o.cursor(a)
		};
	});
	return !n.changes.empty && (t(e.update(n, {
		scrollIntoView: !0,
		userEvent: "move.character"
	})), !0);
};
function ks(e) {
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
function As(e, t, n) {
	if (e.readOnly) return !1;
	let r = [], i = [];
	for (let t of ks(e)) {
		if (n ? t.to == e.doc.length : t.from == 0) continue;
		let a = e.doc.lineAt(n ? t.to + 1 : t.from - 1), s = a.length + 1;
		if (n) {
			r.push({
				from: t.to,
				to: a.to
			}, {
				from: t.from,
				insert: a.text + e.lineBreak
			});
			for (let n of t.ranges) i.push(o.range(Math.min(e.doc.length, n.anchor + s), Math.min(e.doc.length, n.head + s)));
		} else {
			r.push({
				from: a.from,
				to: t.from
			}, {
				from: t.to,
				insert: e.lineBreak + a.text
			});
			for (let e of t.ranges) i.push(o.range(e.anchor - s, e.head - s));
		}
	}
	return r.length ? (t(e.update({
		changes: r,
		scrollIntoView: !0,
		selection: o.create(i, e.selection.mainIndex),
		userEvent: "move.line"
	})), !0) : !1;
}
var js = ({ state: e, dispatch: t }) => As(e, t, !1), Ms = ({ state: e, dispatch: t }) => As(e, t, !0);
function Ns(e, t, n) {
	if (e.readOnly) return !1;
	let r = [];
	for (let t of ks(e)) n ? r.push({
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
var Ps = ({ state: e, dispatch: t }) => Ns(e, t, !1), Fs = ({ state: e, dispatch: t }) => Ns(e, t, !0), Is = (e) => {
	if (e.state.readOnly) return !1;
	let { state: t } = e, n = t.changes(ks(t).map(({ from: e, to: n }) => (e > 0 ? e-- : n < t.doc.length && n++, {
		from: e,
		to: n
	}))), r = uo(t.selection, (t) => {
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
function Ls(e, t) {
	if (/\(\)|\[\]|\{\}/.test(e.sliceDoc(t - 1, t + 1))) return {
		from: t,
		to: t
	};
	let n = V(e).resolveInner(t), r = n.childBefore(t), i = n.childAfter(t), a;
	return r && i && r.to <= t && i.from >= t && (a = r.type.prop(k.closedBy)) && a.indexOf(i.name) > -1 && e.doc.lineAt(r.to).from == e.doc.lineAt(i.from).from && !/\S/.test(e.sliceDoc(r.to, i.from)) ? {
		from: r.to,
		to: i.from
	} : null;
}
var Rs = /*@__PURE__*/ Bs(!1), zs = /*@__PURE__*/ Bs(!0);
function Bs(e) {
	return ({ state: t, dispatch: n }) => {
		if (t.readOnly) return !1;
		let r = t.changeByRange((n) => {
			let { from: r, to: i } = n, a = t.doc.lineAt(r), c = !e && r == i && Ls(t, r);
			e && (r = i = (i <= a.to ? a : t.doc.lineAt(i)).to);
			let l = new dn(t, {
				simulateBreak: r,
				simulateDoubleBreak: !!c
			}), u = un(l, r);
			for (u ??= S(/^\s*/.exec(t.doc.lineAt(r).text)[0], t.tabSize); i < a.to && /\s/.test(a.text[i - a.from]);) i++;
			c ? {from: r, to: i} = c : r > a.from && r < a.from + 100 && !/\S/.test(a.text.slice(0, r)) && (r = a.from);
			let d = ["", ln(t, u)];
			return c && d.push(ln(t, l.lineIndent(a.from, -1))), {
				changes: {
					from: r,
					to: i,
					insert: s.of(d)
				},
				range: o.cursor(r + 1 + d[1].length)
			};
		});
		return n(t.update(r, {
			scrollIntoView: !0,
			userEvent: "input"
		})), !0;
	};
}
function Vs(e, t) {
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
			range: o.range(a.mapPos(r.anchor, 1), a.mapPos(r.head, 1))
		};
	});
}
var Hs = ({ state: e, dispatch: t }) => {
	if (e.readOnly) return !1;
	let n = Object.create(null), r = new dn(e, { overrideIndentation: (e) => n[e] ?? -1 }), i = Vs(e, (t, i, a) => {
		let o = un(r, t.from);
		if (o == null) return;
		/\S/.test(t.text) || (o = 0);
		let s = /^\s*/.exec(t.text)[0], c = ln(e, o);
		(s != c || a.from < t.from + s.length) && (n[t.from] = o, i.push({
			from: t.from,
			to: t.from + s.length,
			insert: c
		}));
	});
	return i.changes.empty || t(e.update(i, { userEvent: "indent" })), !0;
}, Us = ({ state: e, dispatch: t }) => !e.readOnly && (t(e.update(Vs(e, (t, n) => {
	n.push({
		from: t.from,
		insert: e.facet(sn)
	});
}), { userEvent: "input.indent" })), !0), Ws = ({ state: e, dispatch: t }) => !e.readOnly && (t(e.update(Vs(e, (t, n) => {
	let r = /^\s*/.exec(t.text)[0];
	if (!r) return;
	let i = S(r, e.tabSize), a = 0, o = ln(e, Math.max(0, i - cn(e)));
	for (; a < r.length && a < o.length && r.charCodeAt(a) == o.charCodeAt(a);) a++;
	n.push({
		from: t.from + a,
		to: t.from + r.length,
		insert: o.slice(a)
	});
}), { userEvent: "delete.dedent" })), !0), Gs = (e) => (e.setTabFocusMode(), !0), Ks = [
	{
		key: "Ctrl-b",
		run: mo,
		shift: Bo,
		preventDefault: !0
	},
	{
		key: "Ctrl-f",
		run: ho,
		shift: Vo
	},
	{
		key: "Ctrl-p",
		run: wo,
		shift: Jo
	},
	{
		key: "Ctrl-n",
		run: To,
		shift: Yo
	},
	{
		key: "Ctrl-a",
		run: Fo,
		shift: rs
	},
	{
		key: "Ctrl-e",
		run: Io,
		shift: is
	},
	{
		key: "Ctrl-d",
		run: bs
	},
	{
		key: "Ctrl-h",
		run: ys
	},
	{
		key: "Ctrl-k",
		run: ws
	},
	{
		key: "Ctrl-Alt-h",
		run: Ss
	},
	{
		key: "Ctrl-o",
		run: Ds
	},
	{
		key: "Ctrl-t",
		run: Os
	},
	{
		key: "Ctrl-v",
		run: ko
	}
], qs = /*@__PURE__*/ [
	{
		key: "ArrowLeft",
		run: mo,
		shift: Bo,
		preventDefault: !0
	},
	{
		key: "Mod-ArrowLeft",
		mac: "Alt-ArrowLeft",
		run: _o,
		shift: Uo,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowLeft",
		run: No,
		shift: ts,
		preventDefault: !0
	},
	{
		key: "ArrowRight",
		run: ho,
		shift: Vo,
		preventDefault: !0
	},
	{
		key: "Mod-ArrowRight",
		mac: "Alt-ArrowRight",
		run: vo,
		shift: Wo,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowRight",
		run: Po,
		shift: ns,
		preventDefault: !0
	},
	{
		key: "ArrowUp",
		run: wo,
		shift: Jo,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowUp",
		run: as,
		shift: ss
	},
	{
		mac: "Ctrl-ArrowUp",
		run: Oo,
		shift: Zo
	},
	{
		key: "ArrowDown",
		run: To,
		shift: Yo,
		preventDefault: !0
	},
	{
		mac: "Cmd-ArrowDown",
		run: os,
		shift: cs
	},
	{
		mac: "Ctrl-ArrowDown",
		run: ko,
		shift: Qo
	},
	{
		key: "PageUp",
		run: Oo,
		shift: Zo
	},
	{
		key: "PageDown",
		run: ko,
		shift: Qo
	},
	{
		key: "Home",
		run: Mo,
		shift: es,
		preventDefault: !0
	},
	{
		key: "Mod-Home",
		run: as,
		shift: ss
	},
	{
		key: "End",
		run: jo,
		shift: $o,
		preventDefault: !0
	},
	{
		key: "Mod-End",
		run: os,
		shift: cs
	},
	{
		key: "Enter",
		run: Rs,
		shift: Rs
	},
	{
		key: "Mod-a",
		run: ls
	},
	{
		key: "Backspace",
		run: ys,
		shift: ys,
		preventDefault: !0
	},
	{
		key: "Delete",
		run: bs,
		preventDefault: !0
	},
	{
		key: "Mod-Backspace",
		mac: "Alt-Backspace",
		run: Ss,
		preventDefault: !0
	},
	{
		key: "Mod-Delete",
		mac: "Alt-Delete",
		run: Cs,
		preventDefault: !0
	},
	{
		mac: "Mod-Backspace",
		run: Ts,
		preventDefault: !0
	},
	{
		mac: "Mod-Delete",
		run: Es,
		preventDefault: !0
	}
].concat(/*@__PURE__*/ Ks.map((e) => ({
	mac: e.key,
	run: e.run,
	shift: e.shift
}))), Js = /*@__PURE__*/ [
	{
		key: "Alt-ArrowLeft",
		mac: "Ctrl-ArrowLeft",
		run: xo,
		shift: Go
	},
	{
		key: "Alt-ArrowRight",
		mac: "Ctrl-ArrowRight",
		run: So,
		shift: Ko
	},
	{
		key: "Alt-ArrowUp",
		run: js
	},
	{
		key: "Shift-Alt-ArrowUp",
		run: Ps
	},
	{
		key: "Alt-ArrowDown",
		run: Ms
	},
	{
		key: "Shift-Alt-ArrowDown",
		run: Fs
	},
	{
		key: "Mod-Alt-ArrowUp",
		run: ps
	},
	{
		key: "Mod-Alt-ArrowDown",
		run: ms
	},
	{
		key: "Escape",
		run: hs
	},
	{
		key: "Mod-Enter",
		run: zs
	},
	{
		key: "Alt-l",
		mac: "Ctrl-l",
		run: us
	},
	{
		key: "Mod-i",
		run: ds,
		preventDefault: !0
	},
	{
		key: "Mod-[",
		run: Ws
	},
	{
		key: "Mod-]",
		run: Us
	},
	{
		key: "Mod-Alt-\\",
		run: Hs
	},
	{
		key: "Shift-Mod-k",
		run: Is
	},
	{
		key: "Shift-Mod-\\",
		run: Ro
	},
	{
		key: "Mod-/",
		run: ka
	},
	{
		key: "Alt-A",
		mac: "Ctrl-A",
		run: Ma
	},
	{
		key: "Ctrl-m",
		mac: "Shift-Alt-m",
		run: Gs
	}
].concat(qs), Ys = {
	key: "Tab",
	run: Us,
	shift: Ws
}, Xs = typeof String.prototype.normalize == "function" ? (e) => e.normalize("NFKD") : (e) => e, Zs = class {
	constructor(e, t, n = 0, r = e.length, i, a) {
		this.test = a, this.value = {
			from: 0,
			to: 0,
			precise: !1
		}, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = e.iterRange(n, r), this.bufferStart = n, this.normalize = i ? (e) => i(Xs(e)) : Xs, this.query = this.normalize(t);
	}
	peek() {
		if (this.bufferPos == this.buffer.length) {
			if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
			this.bufferPos = 0, this.buffer = this.iter.value;
		}
		return E(this.buffer, this.bufferPos);
	}
	next() {
		for (; this.matches.length;) this.matches.pop();
		return this.nextOverlapping();
	}
	nextOverlapping() {
		for (;;) {
			let e = this.peek();
			if (e < 0) return this.done = !0, this;
			let t = _(e), n = this.bufferStart + this.bufferPos;
			this.bufferPos += u(e);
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
typeof Symbol < "u" && (Zs.prototype[Symbol.iterator] = function() {
	return this;
});
var Qs = {
	from: -1,
	to: -1,
	match: /*@__PURE__*/ /.*/.exec(""),
	precise: !0
}, $s = "gm" + (/x/.unicode == null ? "" : "u"), ec = class {
	constructor(e, t, n, r = 0, i = e.length) {
		if (this.text = e, this.to = i, this.curLine = "", this.done = !1, this.value = Qs, /\\[sWDnr]|\n|\r|\[\^/.test(t)) return new rc(e, t, n, r, i);
		this.re = new RegExp(t, $s + (n?.ignoreCase ? "i" : "")), this.test = n?.test, this.iter = e.iter();
		let a = e.lineAt(r);
		this.curLineStart = a.from, this.matchPos = ac(e, r), this.getLine(this.curLineStart);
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
				if (this.matchPos = ac(this.text, r + +(n == r)), n == this.curLineStart + this.curLine.length && this.nextLine(), (n < r || n > this.value.to) && (!this.test || this.test(n, r, t))) return this.value = {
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
}, tc = /*@__PURE__*/ new WeakMap(), nc = class e {
	constructor(e, t) {
		this.from = e, this.text = t;
	}
	get to() {
		return this.from + this.text.length;
	}
	static get(t, n, r) {
		let i = tc.get(t);
		if (!i || i.from >= r || i.to <= n) {
			let i = new e(n, t.sliceString(n, r));
			return tc.set(t, i), i;
		}
		if (i.from == n && i.to == r) return i;
		let { text: a, from: o } = i;
		return o > n && (a = t.sliceString(n, o) + a, o = n), i.to < r && (a += t.sliceString(i.to, r)), tc.set(t, new e(o, a)), new e(n, a.slice(n - o, r - o));
	}
}, rc = class {
	constructor(e, t, n, r, i) {
		this.text = e, this.to = i, this.done = !1, this.value = Qs, this.matchPos = ac(e, r), this.re = new RegExp(t, $s + (n?.ignoreCase ? "i" : "")), this.test = n?.test, this.flat = nc.get(e, r, this.chunkEnd(r + 5e3));
	}
	chunkEnd(e) {
		return e >= this.to ? this.to : this.text.lineAt(e).to;
	}
	next() {
		for (;;) {
			let e = this.re.lastIndex = this.matchPos - this.flat.from, t = this.re.exec(this.flat.text);
			if (t && !t[0] && t.index == e && (this.re.lastIndex = e + 1, t = this.re.exec(this.flat.text)), t) {
				let e = this.flat.from + t.index, n = e + t[0].length;
				if ((this.flat.to >= this.to || t.index + t[0].length <= this.flat.text.length - 10) && (!this.test || this.test(e, n, t))) return this.value = {
					from: e,
					to: n,
					precise: !0,
					match: t
				}, this.matchPos = ac(this.text, n + +(e == n)), this;
			}
			if (this.flat.to == this.to) return this.done = !0, this;
			this.flat = nc.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + this.flat.text.length * 2));
		}
	}
};
typeof Symbol < "u" && (ec.prototype[Symbol.iterator] = rc.prototype[Symbol.iterator] = function() {
	return this;
});
function ic(e) {
	try {
		return new RegExp(e, $s), !0;
	} catch {
		return !1;
	}
}
function ac(e, t) {
	if (t >= e.length) return t;
	let n = e.lineAt(t), r;
	for (; t < n.to && (r = n.text.charCodeAt(t - n.from)) >= 56320 && r < 57344;) t++;
	return t;
}
var oc = (e) => {
	let t = ge(e, "cm-goto-line");
	if (t) {
		let e = t.dom.querySelector("input[type=text]");
		return e && e.select(), !0;
	}
	let { state: n } = e, r = String(n.doc.lineAt(e.state.selection.main.head).number), { close: i, result: s } = a(e, {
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
	return s.then((t) => {
		let r = t && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(t.elements.line.value);
		if (!r) {
			e.dispatch({ effects: i });
			return;
		}
		let a = n.doc.lineAt(n.selection.main.head), [, s, c, l, u] = r, d = l ? +l.slice(1) : 0, f = c ? +c : a.number;
		if (c && u) {
			let e = f / 100;
			s && (e = e * (s == "-" ? -1 : 1) + a.number / n.doc.lines), f = Math.round(n.doc.lines * e);
		} else c && s && (f = f * (s == "-" ? -1 : 1) + a.number);
		let p = n.doc.line(Math.max(1, Math.min(n.doc.lines, f))), m = o.cursor(p.from + Math.max(0, Math.min(d, p.length)));
		e.dispatch({
			effects: [i, w.scrollIntoView(m.from, { y: "center" })],
			selection: m
		});
	}), !0;
}, sc = {
	highlightWordAroundCursor: !1,
	minSelectionLength: 1,
	maxMatches: 100,
	wholeWords: !1
}, cc = /*@__PURE__*/ f.define({ combine(e) {
	return ne(e, sc, {
		highlightWordAroundCursor: (e, t) => e || t,
		minSelectionLength: Math.min,
		maxMatches: Math.min
	});
} });
function lc(e) {
	let t = [hc, mc];
	return e && t.push(cc.of(e)), t;
}
var uc = /*@__PURE__*/ D.mark({ class: "cm-selectionMatch" }), dc = /*@__PURE__*/ D.mark({ class: "cm-selectionMatch cm-selectionMatch-main" });
function fc(e, t, n, r) {
	return (n == 0 || e(t.sliceDoc(n - 1, n)) != g.Word) && (r == t.doc.length || e(t.sliceDoc(r, r + 1)) != g.Word);
}
function pc(e, t, n, r) {
	return e(t.sliceDoc(n, n + 1)) == g.Word && e(t.sliceDoc(r - 1, r)) == g.Word;
}
var mc = /*@__PURE__*/ _e.fromClass(class {
	constructor(e) {
		this.decorations = this.getDeco(e);
	}
	update(e) {
		(e.selectionSet || e.docChanged || e.viewportChanged) && (this.decorations = this.getDeco(e.view));
	}
	getDeco(e) {
		let t = e.state.facet(cc), { state: n } = e, r = n.selection;
		if (r.ranges.length > 1) return D.none;
		let i = r.main, a, o = null;
		if (i.empty) {
			if (!t.highlightWordAroundCursor) return D.none;
			let e = n.wordAt(i.head);
			if (!e) return D.none;
			o = n.charCategorizer(i.head), a = n.sliceDoc(e.from, e.to);
		} else {
			let e = i.to - i.from;
			if (e < t.minSelectionLength || e > 200) return D.none;
			if (t.wholeWords) {
				if (a = n.sliceDoc(i.from, i.to), o = n.charCategorizer(i.head), !(fc(o, n, i.from, i.to) && pc(o, n, i.from, i.to))) return D.none;
			} else if (a = n.sliceDoc(i.from, i.to), !a) return D.none;
		}
		let s = [];
		for (let r of e.visibleRanges) {
			let e = new Zs(n.doc, a, r.from, r.to);
			for (; !e.next().done;) {
				let { from: r, to: a } = e.value;
				if ((!o || fc(o, n, r, a)) && (i.empty && r <= i.from && a >= i.to ? s.push(dc.range(r, a)) : (r >= i.to || a <= i.from) && s.push(uc.range(r, a)), s.length > t.maxMatches)) return D.none;
			}
		}
		return D.set(s);
	}
}, { decorations: (e) => e.decorations }), hc = /*@__PURE__*/ w.baseTheme({
	".cm-selectionMatch": { backgroundColor: "#99ff7780" },
	".cm-searchMatch .cm-selectionMatch": { backgroundColor: "transparent" }
}), gc = ({ state: e, dispatch: t }) => {
	let { selection: n } = e, r = o.create(n.ranges.map((t) => e.wordAt(t.head) || o.cursor(t.head)), n.mainIndex);
	return !r.eq(n) && (t(e.update({ selection: r })), !0);
};
function _c(e, t) {
	let { main: n, ranges: r } = e.selection, i = e.wordAt(n.head), a = i && i.from == n.from && i.to == n.to;
	for (let n = !1, i = new Zs(e.doc, t, r[r.length - 1].to);;) if (i.next(), i.done) {
		if (n) return null;
		i = new Zs(e.doc, t, 0, Math.max(0, r[r.length - 1].from - 1)), n = !0;
	} else {
		if (n && r.some((e) => e.from == i.value.from)) continue;
		if (a) {
			let t = e.wordAt(i.value.from);
			if (!t || t.from != i.value.from || t.to != i.value.to) continue;
		}
		return i.value;
	}
}
var vc = ({ state: e, dispatch: t }) => {
	let { ranges: n } = e.selection;
	if (n.some((e) => e.from === e.to)) return gc({
		state: e,
		dispatch: t
	});
	let r = e.sliceDoc(n[0].from, n[0].to);
	if (e.selection.ranges.some((t) => e.sliceDoc(t.from, t.to) != r)) return !1;
	let i = _c(e, r);
	return i ? (t(e.update({
		selection: e.selection.addRange(o.range(i.from, i.to), !1),
		effects: w.scrollIntoView(i.to)
	})), !0) : !1;
}, yc = /*@__PURE__*/ f.define({ combine(e) {
	return ne(e, {
		top: !1,
		caseSensitive: !1,
		literal: !1,
		regexp: !1,
		wholeWord: !1,
		createPanel: (e) => new $c(e),
		scrollToMatch: (e) => w.scrollIntoView(e)
	});
} }), bc = class {
	constructor(e) {
		this.search = e.search, this.caseSensitive = !!e.caseSensitive, this.literal = !!e.literal, this.regexp = !!e.regexp, this.replace = e.replace || "", this.valid = !!this.search && (!this.regexp || ic(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!e.wholeWord, this.test = e.test;
	}
	unquote(e) {
		return this.literal ? e : e.replace(/\\([nrt\\])/g, (e, t) => t == "n" ? "\n" : t == "r" ? "\r" : t == "t" ? "	" : "\\");
	}
	eq(e) {
		return this.search == e.search && this.replace == e.replace && this.caseSensitive == e.caseSensitive && this.regexp == e.regexp && this.wholeWord == e.wholeWord && this.test == e.test;
	}
	create() {
		return this.regexp ? new jc(this) : new Tc(this);
	}
	getCursor(e, t = 0, n) {
		let r = e.doc ? e : l.create({ doc: e });
		return n ??= r.doc.length, this.regexp ? Dc(this, r, t, n) : Cc(this, r, t, n);
	}
}, xc = class {
	constructor(e) {
		this.spec = e;
	}
};
function Sc(e, t, n) {
	return (r, i, a, o) => n && !n(r, i, a, o) ? !1 : e(r >= o && i <= o + a.length ? a.slice(r - o, i - o) : t.doc.sliceString(r, i), t, r, i);
}
function Cc(e, t, n, r) {
	let i;
	return e.wholeWord && (i = wc(t.doc, t.charCategorizer(t.selection.main.head))), e.test && (i = Sc(e.test, t, i)), new Zs(t.doc, e.unquoted, n, r, e.caseSensitive ? void 0 : (e) => e.toLowerCase(), i);
}
function wc(e, t) {
	return (n, r, i, a) => ((a > n || a + i.length < r) && (a = Math.max(0, n - 2), i = e.sliceString(a, Math.min(e.length, r + 2))), (t(Oc(i, n - a)) != g.Word || t(kc(i, n - a)) != g.Word) && (t(kc(i, r - a)) != g.Word || t(Oc(i, r - a)) != g.Word));
}
var Tc = class extends xc {
	constructor(e) {
		super(e);
	}
	nextMatch(e, t, n) {
		let r = Cc(this.spec, e, n, e.doc.length).nextOverlapping();
		if (r.done) {
			let n = Math.min(e.doc.length, t + this.spec.unquoted.length);
			r = Cc(this.spec, e, 0, n).nextOverlapping();
		}
		return r.done || r.value.from == t && r.value.to == n ? null : r.value;
	}
	prevMatchInRange(e, t, n) {
		for (let r = n;;) {
			let n = Math.max(t, r - 1e4 - this.spec.unquoted.length), i = Cc(this.spec, e, n, r), a = null;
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
		let n = Cc(this.spec, e, 0, e.doc.length), r = [];
		for (; !n.next().done;) {
			if (r.length >= t) return null;
			r.push(n.value);
		}
		return r;
	}
	highlight(e, t, n, r) {
		let i = Cc(this.spec, e, Math.max(0, t - this.spec.unquoted.length), Math.min(n + this.spec.unquoted.length, e.doc.length));
		for (; !i.next().done;) r(i.value.from, i.value.to);
	}
};
function Ec(e, t, n) {
	return (r, i, a) => (!n || n(r, i, a)) && e(a[0], t, r, i);
}
function Dc(e, t, n, r) {
	let i;
	return e.wholeWord && (i = Ac(t.charCategorizer(t.selection.main.head))), e.test && (i = Ec(e.test, t, i)), new ec(t.doc, e.search, {
		ignoreCase: !e.caseSensitive,
		test: i
	}, n, r);
}
function Oc(e, t) {
	return e.slice(C(e, t, !1), t);
}
function kc(e, t) {
	return e.slice(t, C(e, t));
}
function Ac(e) {
	return (t, n, r) => !r[0].length || (e(Oc(r.input, r.index)) != g.Word || e(kc(r.input, r.index)) != g.Word) && (e(kc(r.input, r.index + r[0].length)) != g.Word || e(Oc(r.input, r.index + r[0].length)) != g.Word);
}
var jc = class extends xc {
	nextMatch(e, t, n) {
		let r = Dc(this.spec, e, n, e.doc.length).next();
		return r.done && (r = Dc(this.spec, e, 0, t).next()), r.done ? null : r.value;
	}
	prevMatchInRange(e, t, n) {
		for (let r = 1;; r++) {
			let i = Math.max(t, n - r * 1e4), a = Dc(this.spec, e, i, n), o = null;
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
		let n = Dc(this.spec, e, 0, e.doc.length), r = [];
		for (; !n.next().done;) {
			if (r.length >= t) return null;
			r.push(n.value);
		}
		return r;
	}
	highlight(e, t, n, r) {
		let i = Dc(this.spec, e, Math.max(0, t - 250), Math.min(n + 250, e.doc.length));
		for (; !i.next().done;) r(i.value.from, i.value.to);
	}
}, Mc = /*@__PURE__*/ y.define(), Nc = /*@__PURE__*/ y.define(), Pc = /*@__PURE__*/ x.define({
	create(e) {
		return new Fc(qc(e).create(), null);
	},
	update(e, t) {
		for (let n of t.effects) n.is(Mc) ? e = new Fc(n.value.create(), e.panel) : n.is(Nc) && (e = new Fc(e.query, n.value ? Kc : null));
		return e;
	},
	provide: (e) => i.from(e, (e) => e.panel)
}), Fc = class {
	constructor(e, t) {
		this.query = e, this.panel = t;
	}
}, Ic = /*@__PURE__*/ D.mark({ class: "cm-searchMatch" }), Lc = /*@__PURE__*/ D.mark({ class: "cm-searchMatch cm-searchMatch-selected" }), Rc = /*@__PURE__*/ _e.fromClass(class {
	constructor(e) {
		this.view = e, this.decorations = this.highlight(e.state.field(Pc));
	}
	update(e) {
		let t = e.state.field(Pc);
		(t != e.startState.field(Pc) || e.docChanged || e.selectionSet || e.viewportChanged) && (this.decorations = this.highlight(t));
	}
	highlight({ query: e, panel: t }) {
		if (!t || !e.spec.valid) return D.none;
		let { view: n } = this, r = new b();
		for (let t = 0, i = n.visibleRanges, a = i.length; t < a; t++) {
			let { from: o, to: s } = i[t];
			for (; t < a - 1 && s > i[t + 1].from - 500;) s = i[++t].to;
			e.highlight(n.state, o, s, (e, t) => {
				let i = n.state.selection.ranges.some((n) => n.from == e && n.to == t);
				r.add(e, t, i ? Lc : Ic);
			});
		}
		return r.finish();
	}
}, { decorations: (e) => e.decorations });
function zc(e) {
	return (t) => {
		let n = t.state.field(Pc, !1);
		return n && n.query.spec.valid ? e(t, n) : Xc(t);
	};
}
var Bc = /*@__PURE__*/ zc((e, { query: t }) => {
	let { to: n } = e.state.selection.main, r = t.nextMatch(e.state, n, n);
	if (!r) return !1;
	let i = o.single(r.from, r.to), a = e.state.facet(yc);
	return e.dispatch({
		selection: i,
		effects: [nl(e, r), a.scrollToMatch(i.main, e)],
		userEvent: "select.search"
	}), Yc(e), !0;
}), Vc = /*@__PURE__*/ zc((e, { query: t }) => {
	let { state: n } = e, { from: r } = n.selection.main, i = t.prevMatch(n, r, r);
	if (!i) return !1;
	let a = o.single(i.from, i.to), s = e.state.facet(yc);
	return e.dispatch({
		selection: a,
		effects: [nl(e, i), s.scrollToMatch(a.main, e)],
		userEvent: "select.search"
	}), Yc(e), !0;
}), Hc = /*@__PURE__*/ zc((e, { query: t }) => {
	let n = t.matchAll(e.state, 1e3);
	return !n || !n.length ? !1 : (e.dispatch({
		selection: o.create(n.map((e) => o.range(e.from, e.to))),
		userEvent: "select.search.matches"
	}), !0);
}), Uc = ({ state: e, dispatch: t }) => {
	let n = e.selection;
	if (n.ranges.length > 1 || n.main.empty) return !1;
	let { from: r, to: i } = n.main, a = [], s = 0;
	for (let t = new Zs(e.doc, e.sliceDoc(r, i)); !t.next().done;) {
		if (a.length > 1e3) return !1;
		t.value.from == r && (s = a.length), a.push(o.range(t.value.from, t.value.to));
	}
	return t(e.update({
		selection: o.create(a, s),
		userEvent: "select.search.matches"
	})), !0;
}, Wc = /*@__PURE__*/ zc((e, { query: t }) => {
	let { state: n } = e, { from: r, to: i } = n.selection.main;
	if (n.readOnly) return !1;
	let a = t.nextMatch(n, r, r);
	if (!a) return !1;
	let s = a, c = [], l, u, d = [];
	s.precise ? s.from == r && s.to == i && (u = n.toText(t.getReplacement(s)), c.push({
		from: s.from,
		to: s.to,
		insert: u
	}), s = t.nextMatch(n, s.from, s.to), d.push(w.announce.of(n.phrase("replaced match on line $", n.doc.lineAt(r).number) + "."))) : s = t.nextMatch(n, s.from, s.to);
	let f = e.state.changes(c);
	return s && (l = o.single(s.from, s.to).map(f), d.push(nl(e, s)), d.push(n.facet(yc).scrollToMatch(l.main, e))), e.dispatch({
		changes: f,
		selection: l,
		effects: d,
		userEvent: "input.replace"
	}), !0;
}), Gc = /*@__PURE__*/ zc((e, { query: t }) => {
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
		effects: w.announce.of(r),
		userEvent: "input.replace.all"
	}), !0;
});
function Kc(e) {
	return e.state.facet(yc).createPanel(e);
}
function qc(e, t) {
	let n = e.selection.main, r = n.empty || n.to > n.from + 100 ? "" : e.sliceDoc(n.from, n.to);
	if (t && !r) return t;
	let i = e.facet(yc);
	return new bc({
		search: t?.literal ?? i.literal ? r : r.replace(/\n/g, "\\n"),
		caseSensitive: t?.caseSensitive ?? i.caseSensitive,
		literal: t?.literal ?? i.literal,
		regexp: t?.regexp ?? i.regexp,
		wholeWord: t?.wholeWord ?? i.wholeWord
	});
}
function Jc(e) {
	let t = pe(e, Kc);
	return t && t.dom.querySelector("[main-field]");
}
function Yc(e) {
	let t = Jc(e);
	t && t == e.root.activeElement && t.select();
}
var Xc = (e) => {
	let t = e.state.field(Pc, !1);
	if (t && t.panel) {
		let n = Jc(e);
		if (n && n != e.root.activeElement) {
			let r = qc(e.state, t.query.spec);
			r.valid && e.dispatch({ effects: Mc.of(r) }), n.focus(), n.select();
		}
	} else e.dispatch({ effects: [Nc.of(!0), t ? Mc.of(qc(e.state, t.query.spec)) : y.appendConfig.of(il)] });
	return !0;
}, Zc = (e) => {
	let t = e.state.field(Pc, !1);
	if (!t || !t.panel) return !1;
	let n = pe(e, Kc);
	return n && n.dom.contains(e.root.activeElement) && e.focus(), e.dispatch({ effects: Nc.of(!1) }), !0;
}, Qc = [
	{
		key: "Mod-f",
		run: Xc,
		scope: "editor search-panel"
	},
	{
		key: "F3",
		run: Bc,
		shift: Vc,
		scope: "editor search-panel",
		preventDefault: !0
	},
	{
		key: "Mod-g",
		run: Bc,
		shift: Vc,
		scope: "editor search-panel",
		preventDefault: !0
	},
	{
		key: "Escape",
		run: Zc,
		scope: "editor search-panel"
	},
	{
		key: "Mod-Shift-l",
		run: Uc
	},
	{
		key: "Mod-Alt-g",
		run: oc
	},
	{
		key: "Mod-d",
		run: vc,
		preventDefault: !0
	}
], $c = class {
	constructor(e) {
		this.view = e;
		let t = this.query = e.state.field(Pc).query.spec;
		this.commit = this.commit.bind(this), this.searchField = T("input", {
			value: t.search,
			placeholder: Z(e, "Find"),
			"aria-label": Z(e, "Find"),
			class: "cm-textfield",
			name: "search",
			form: "",
			"main-field": "true",
			onchange: this.commit,
			onkeyup: this.commit
		}), this.replaceField = T("input", {
			value: t.replace,
			placeholder: Z(e, "Replace"),
			"aria-label": Z(e, "Replace"),
			class: "cm-textfield",
			name: "replace",
			form: "",
			onchange: this.commit,
			onkeyup: this.commit
		}), this.caseField = T("input", {
			type: "checkbox",
			name: "case",
			form: "",
			checked: t.caseSensitive,
			onchange: this.commit
		}), this.reField = T("input", {
			type: "checkbox",
			name: "re",
			form: "",
			checked: t.regexp,
			onchange: this.commit
		}), this.wordField = T("input", {
			type: "checkbox",
			name: "word",
			form: "",
			checked: t.wholeWord,
			onchange: this.commit
		});
		function n(e, t, n) {
			return T("button", {
				class: "cm-button",
				name: e,
				onclick: t,
				type: "button"
			}, n);
		}
		this.dom = T("div", {
			onkeydown: (e) => this.keydown(e),
			class: "cm-search"
		}, [
			this.searchField,
			n("next", () => Bc(e), [Z(e, "next")]),
			n("prev", () => Vc(e), [Z(e, "previous")]),
			n("select", () => Hc(e), [Z(e, "all")]),
			T("label", null, [this.caseField, Z(e, "match case")]),
			T("label", null, [this.reField, Z(e, "regexp")]),
			T("label", null, [this.wordField, Z(e, "by word")]),
			...e.state.readOnly ? [] : [
				T("br"),
				this.replaceField,
				n("replace", () => Wc(e), [Z(e, "replace")]),
				n("replaceAll", () => Gc(e), [Z(e, "replace all")])
			],
			T("button", {
				name: "close",
				onclick: () => Zc(e),
				"aria-label": Z(e, "close"),
				type: "button"
			}, ["×"])
		]);
	}
	commit() {
		let e = new bc({
			search: this.searchField.value,
			caseSensitive: this.caseField.checked,
			regexp: this.reField.checked,
			wholeWord: this.wordField.checked,
			replace: this.replaceField.value
		});
		e.eq(this.query) || (this.query = e, this.view.dispatch({ effects: Mc.of(e) }));
	}
	keydown(e) {
		te(this.view, e, "search-panel") ? e.preventDefault() : e.keyCode == 13 && e.target == this.searchField ? (e.preventDefault(), (e.shiftKey ? Vc : Bc)(this.view)) : e.keyCode == 13 && e.target == this.replaceField && (e.preventDefault(), Wc(this.view));
	}
	update(e) {
		for (let t of e.transactions) for (let e of t.effects) e.is(Mc) && !e.value.eq(this.query) && this.setQuery(e.value);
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
		return this.view.state.facet(yc).top;
	}
};
function Z(e, t) {
	return e.state.phrase(t);
}
var el = 30, tl = /[\s\.,:;?!]/;
function nl(e, { from: t, to: n }) {
	let r = e.state.doc.lineAt(t), i = e.state.doc.lineAt(n).to, a = Math.max(r.from, t - el), o = Math.min(i, n + el), s = e.state.sliceDoc(a, o);
	if (a != r.from) {
		for (let e = 0; e < el; e++) if (!tl.test(s[e + 1]) && tl.test(s[e])) {
			s = s.slice(e);
			break;
		}
	}
	if (o != i) {
		for (let e = s.length - 1; e > s.length - el; e--) if (!tl.test(s[e - 1]) && tl.test(s[e])) {
			s = s.slice(0, e);
			break;
		}
	}
	return w.announce.of(`${e.state.phrase("current match")}. ${s} ${e.state.phrase("on line")} ${r.number}.`);
}
var rl = /*@__PURE__*/ w.baseTheme({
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
}), il = [
	Pc,
	/*@__PURE__*/ we.low(Rc),
	rl
], al = class {
	constructor(e, t, n) {
		this.from = e, this.to = t, this.diagnostic = n;
	}
}, ol = class e {
	constructor(e, t, n) {
		this.diagnostics = e, this.panel = t, this.selected = n;
	}
	static init(t, n, r) {
		let i = r.facet(yl).markerFilter;
		i && (t = i(t, r));
		let a = t.slice().sort((e, t) => e.from - t.from || e.to - t.to), o = new b(), s = [], c = 0, l = r.doc.iter(), u = 0, d = r.doc.length;
		for (let e = 0;;) {
			let t = e == a.length ? null : a[e];
			if (!t && !s.length) break;
			let n, r;
			if (s.length) n = c, r = s.reduce((e, t) => Math.min(e, t.to), t && t.from > n ? t.from : 1e8);
			else {
				if (n = t.from, n > d) break;
				r = t.to, s.push(t), e++;
			}
			for (; e < a.length;) {
				let t = a[e];
				if (t.from == n && (t.to > t.from || t.to == n)) s.push(t), e++, r = Math.min(t.to, r);
				else {
					r = Math.min(t.from, r);
					break;
				}
			}
			r = Math.min(r, d);
			let i = !1;
			if (s.some((e) => e.from == n && (e.to == r || r == d)) && (i = n == r, !i && r - n < 10)) {
				let e = n - (u + l.value.length);
				e > 0 && (l.next(e), u = n);
				for (let e = n;;) {
					if (e >= r) {
						i = !0;
						break;
					}
					if (!l.lineBreak && u + l.value.length > e) break;
					e = u + l.value.length, u += l.value.length, l.next();
				}
			}
			let f = Al(s);
			if (i) o.add(n, n, D.widget({
				widget: new Cl(f),
				diagnostics: s.slice()
			}));
			else {
				let e = s.reduce((e, t) => t.markClass ? e + " " + t.markClass : e, "");
				o.add(n, r, D.mark({
					class: "cm-lintRange cm-lintRange-" + f + e,
					diagnostics: s.slice(),
					inclusiveEnd: s.some((e) => e.to > r)
				}));
			}
			if (c = r, c == d) break;
			for (let e = 0; e < s.length; e++) s[e].to <= c && s.splice(e--, 1);
		}
		let f = o.finish();
		return new e(f, n, sl(f));
	}
};
function sl(e, t = null, n = 0) {
	let r = null;
	return e.between(n, 1e9, (e, n, { spec: i }) => {
		if (!(t && i.diagnostics.indexOf(t) < 0)) {
			if (!r) r = new al(e, n, t || i.diagnostics[0]);
			else if (i.diagnostics.indexOf(r.diagnostic) < 0) return !1;
			else r = new al(r.from, n, r.diagnostic);
		}
	}), r;
}
function cl(e, t) {
	let n = t.pos, r = t.end || n, i = e.state.facet(yl).hideOn(e, n, r);
	if (i != null) return i;
	let a = e.startState.doc.lineAt(t.pos);
	return !!(e.effects.some((e) => e.is(ul)) || e.changes.touchesRange(a.from, Math.max(a.to, r)));
}
function ll(e, t) {
	return e.field(Q, !1) ? t : t.concat(y.appendConfig.of(Ml));
}
var ul = /*@__PURE__*/ y.define(), dl = /*@__PURE__*/ y.define(), fl = /*@__PURE__*/ y.define(), Q = /*@__PURE__*/ x.define({
	create() {
		return new ol(D.none, null, null);
	},
	update(e, t) {
		if (t.docChanged && e.diagnostics.size) {
			let n = e.diagnostics.map(t.changes), r = null, i = e.panel;
			if (e.selected) {
				let i = t.changes.mapPos(e.selected.from, 1);
				r = sl(n, e.selected.diagnostic, i) || sl(n, null, i);
			}
			!n.size && i && t.state.facet(yl).autoPanel && (i = null), e = new ol(n, i, r);
		}
		for (let n of t.effects) if (n.is(ul)) {
			let r = t.state.facet(yl).autoPanel ? n.value.length ? Tl.open : null : e.panel;
			e = ol.init(n.value, r, t.state);
		} else n.is(dl) ? e = new ol(e.diagnostics, n.value ? Tl.open : null, e.selected) : n.is(fl) && (e = new ol(e.diagnostics, e.panel, n.value));
		return e;
	},
	provide: (e) => [i.from(e, (e) => e.panel), w.decorations.from(e, (e) => e.diagnostics)]
}), pl = /*@__PURE__*/ D.mark({ class: "cm-lintRange cm-lintRange-active" });
function ml(e, t, n) {
	let { diagnostics: r } = e.state.field(Q), i, a = -1, o = -1;
	r.between(t - +(n < 0), t + +(n > 0), (e, r, { spec: s }) => {
		if (t >= e && t <= r && (e == r || (t > e || n > 0) && (t < r || n < 0))) return i = s.diagnostics, a = e, o = r, !1;
	});
	let s = e.state.facet(yl).tooltipFilter;
	return i && s && (i = s(i, e.state)), i ? {
		pos: a,
		end: o,
		above: !0,
		create() {
			return { dom: hl(e, i) };
		}
	} : null;
}
function hl(e, t) {
	return T("ul", { class: "cm-tooltip-lint" }, t.map((t) => Sl(e, t, !1)));
}
var gl = (e) => {
	let t = e.state.field(Q, !1);
	t && t.panel || e.dispatch({ effects: ll(e.state, [dl.of(!0)]) });
	let n = pe(e, Tl.open);
	return n && n.dom.querySelector(".cm-panel-lint ul").focus(), !0;
}, _l = (e) => {
	let t = e.state.field(Q, !1);
	return !t || !t.panel ? !1 : (e.dispatch({ effects: dl.of(!1) }), !0);
}, vl = [{
	key: "Mod-Shift-m",
	run: gl,
	preventDefault: !0
}, {
	key: "F8",
	run: (e) => {
		let t = e.state.field(Q, !1);
		if (!t) return !1;
		let n = e.state.selection.main, r = sl(t.diagnostics, null, n.to + 1);
		return !r && (r = sl(t.diagnostics, null, 0), !r || r.from == n.from && r.to == n.to) ? !1 : (e.dispatch({
			selection: {
				anchor: r.from,
				head: r.to
			},
			scrollIntoView: !0
		}), fe(e, r.from, 1, {
			tooltip: jl,
			until: (e) => e.docChanged || e.newSelection.main.head < r.from || e.newSelection.main.head > r.to
		}), !0);
	}
}], yl = /*@__PURE__*/ f.define({ combine(e) {
	return {
		sources: e.map((e) => e.source).filter((e) => e != null),
		...ne(e.map((e) => e.config), {
			delay: 750,
			markerFilter: null,
			tooltipFilter: null,
			needsRefresh: null,
			hideOn: () => null
		}, {
			delay: Math.max,
			markerFilter: bl,
			tooltipFilter: bl,
			needsRefresh: (e, t) => e ? t ? (n) => e(n) || t(n) : e : t,
			hideOn: (e, t) => e ? t ? (n, r, i) => e(n, r, i) || t(n, r, i) : e : t,
			autoPanel: (e, t) => e || t
		})
	};
} });
function bl(e, t) {
	return e ? t ? (n, r) => t(e(n, r), r) : e : t;
}
function xl(e) {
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
function Sl(e, t, n) {
	let r = n ? xl(t.actions) : [];
	return T("li", { class: "cm-diagnostic cm-diagnostic-" + t.severity }, T("span", { class: "cm-diagnosticText" }, t.renderMessage ? t.renderMessage(e) : t.message), t.actions?.map((n, i) => {
		let a = !1, o = (r) => {
			if (r.preventDefault(), a) return;
			a = !0;
			let i = sl(e.state.field(Q).diagnostics, t);
			i && n.apply(e, i.from, i.to);
		}, { name: s } = n, c = r[i] ? s.indexOf(r[i]) : -1, l = c < 0 ? s : [
			s.slice(0, c),
			T("u", s.slice(c, c + 1)),
			s.slice(c + 1)
		], u = n.markClass ? " " + n.markClass : "";
		return T("button", {
			type: "button",
			class: "cm-diagnosticAction" + u,
			onclick: o,
			onmousedown: o,
			"aria-label": ` Action: ${s}${c < 0 ? "" : ` (access key "${r[i]})"`}.`
		}, l);
	}), t.source && T("div", { class: "cm-diagnosticSource" }, t.source));
}
var Cl = class extends ae {
	constructor(e) {
		super(), this.sev = e;
	}
	eq(e) {
		return e.sev == this.sev;
	}
	toDOM() {
		return T("span", { class: "cm-lintPoint cm-lintPoint-" + this.sev });
	}
}, wl = class {
	constructor(e, t) {
		this.diagnostic = t, this.id = "item_" + Math.floor(Math.random() * 0xffffffff).toString(16), this.dom = Sl(e, t, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option");
	}
}, Tl = class e {
	constructor(e) {
		this.view = e, this.items = [];
		let t = (t) => {
			if (!(t.ctrlKey || t.altKey || t.metaKey)) {
				if (t.keyCode == 27) _l(this.view), this.view.focus();
				else if (t.keyCode == 38 || t.keyCode == 33) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
				else if (t.keyCode == 40 || t.keyCode == 34) this.moveSelection((this.selectedIndex + 1) % this.items.length);
				else if (t.keyCode == 36) this.moveSelection(0);
				else if (t.keyCode == 35) this.moveSelection(this.items.length - 1);
				else if (t.keyCode == 13) this.view.focus();
				else if (t.keyCode >= 65 && t.keyCode <= 90 && this.selectedIndex >= 0) {
					let { diagnostic: n } = this.items[this.selectedIndex], r = xl(n.actions);
					for (let i = 0; i < r.length; i++) if (r[i].toUpperCase().charCodeAt(0) == t.keyCode) {
						let t = sl(this.view.state.field(Q).diagnostics, n);
						t && n.actions[i].apply(e, t.from, t.to);
					}
				} else return;
				t.preventDefault();
			}
		}, n = (e) => {
			for (let t = 0; t < this.items.length; t++) this.items[t].dom.contains(e.target) && this.moveSelection(t);
		};
		this.list = T("ul", {
			tabIndex: 0,
			role: "listbox",
			"aria-label": this.view.state.phrase("Diagnostics"),
			onkeydown: t,
			onclick: n
		}), this.dom = T("div", { class: "cm-panel-lint" }, this.list, T("button", {
			type: "button",
			name: "close",
			"aria-label": this.view.state.phrase("close"),
			onclick: () => _l(this.view)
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
				o < 0 ? (s = new wl(this.view, e), this.items.splice(n, 0, s), r = !0) : (s = this.items[o], o > n && (this.items.splice(n, o - n), r = !0)), t && s.diagnostic == t.diagnostic ? s.dom.hasAttribute("aria-selected") || (s.dom.setAttribute("aria-selected", "true"), i = s) : s.dom.hasAttribute("aria-selected") && s.dom.removeAttribute("aria-selected"), n++;
			}
		}); n < this.items.length && !(this.items.length == 1 && this.items[0].diagnostic.from < 0);) r = !0, this.items.pop();
		this.items.length == 0 && (this.items.push(new wl(this.view, {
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
		let t = sl(this.view.state.field(Q).diagnostics, this.items[e].diagnostic);
		t && this.view.dispatch({
			selection: {
				anchor: t.from,
				head: t.to
			},
			scrollIntoView: !0,
			effects: fl.of(t)
		});
	}
	static open(t) {
		return new e(t);
	}
};
function El(e, t = "viewBox=\"0 0 40 40\"") {
	return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${t}>${encodeURIComponent(e)}</svg>')`;
}
function Dl(e) {
	return El(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${e}" fill="none" stroke-width=".7"/>`, "width=\"6\" height=\"3\"");
}
var Ol = /*@__PURE__*/ w.baseTheme({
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
	".cm-lintRange-error": { backgroundImage: /*@__PURE__*/ Dl("#f11") },
	".cm-lintRange-warning": { backgroundImage: /*@__PURE__*/ Dl("orange") },
	".cm-lintRange-info": { backgroundImage: /*@__PURE__*/ Dl("#999") },
	".cm-lintRange-hint": { backgroundImage: /*@__PURE__*/ Dl("#66d") },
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
function kl(e) {
	return e == "error" ? 4 : e == "warning" ? 3 : e == "info" ? 2 : 1;
}
function Al(e) {
	let t = "hint", n = 1;
	for (let r of e) {
		let e = kl(r.severity);
		e > n && (n = e, t = r.severity);
	}
	return t;
}
var jl = /*@__PURE__*/ ie(ml, { hideOn: cl }), Ml = [
	Q,
	/*@__PURE__*/ w.decorations.compute([Q], (e) => {
		let { selected: t, panel: n } = e.field(Q);
		return !t || !n || t.from == t.to ? D.none : D.set([pl.range(t.from, t.to)]);
	}),
	jl,
	Ol
], Nl = [
	ee(),
	be(),
	Ce(),
	Ga(),
	er(),
	oe(),
	se(),
	l.allowMultipleSelections.of(!0),
	En(),
	or(lr, { fallback: !0 }),
	yr(),
	la(),
	Ea(),
	xe(),
	ye(),
	re(),
	lc(),
	Se.of([
		...ha,
		...Js,
		...Qc,
		...lo,
		...Gn,
		...Da,
		...vl
	])
];
Te([], "FeaturesCtx"), Te({}, "CrepeCtx");
function Pl(e) {
	return e.use("FeaturesCtx");
}
function Fl(e) {
	return (t) => {
		Pl(t).update((t) => t.includes(e) ? t : [...t, e]);
	};
}
var Il = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    fill=\"none\"\n    viewBox=\"0 0 24 24\"\n    stroke-width=\"1.5\"\n    stroke=\"currentColor\"\n    class=\"w-6 h-6\"\n  >\n    <path\n      stroke-linecap=\"round\"\n      stroke-linejoin=\"round\"\n      d=\"M19.5 8.25l-7.5 7.5-7.5-7.5\"\n    />\n  </svg>\n", Ll = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <g clip-path=\"url(#clip0_1098_15553)\">\n      <path\n        d=\"M18.3007 5.70973C17.9107 5.31973 17.2807 5.31973 16.8907 5.70973L12.0007 10.5897L7.1107 5.69973C6.7207 5.30973 6.0907 5.30973 5.7007 5.69973C5.3107 6.08973 5.3107 6.71973 5.7007 7.10973L10.5907 11.9997L5.7007 16.8897C5.3107 17.2797 5.3107 17.9097 5.7007 18.2997C6.0907 18.6897 6.7207 18.6897 7.1107 18.2997L12.0007 13.4097L16.8907 18.2997C17.2807 18.6897 17.9107 18.6897 18.3007 18.2997C18.6907 17.9097 18.6907 17.2797 18.3007 16.8897L13.4107 11.9997L18.3007 7.10973C18.6807 6.72973 18.6807 6.08973 18.3007 5.70973Z\"\n      />\n    </g>\n    <defs>\n      <clipPath id=\"clip0_1098_15553\">\n        <rect width=\"24\" height=\"24\" />\n      </clipPath>\n    </defs>\n  </svg>\n", Rl = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    height=\"24px\"\n    viewBox=\"0 -960 960 960\"\n    width=\"24px\"\n    fill=\"none\"\n  >\n    <path\n      d=\"M360-240q-33 0-56.5-23.5T280-320v-480q0-33 23.5-56.5T360-880h360q33 0 56.5 23.5T800-800v480q0 33-23.5 56.5T720-240H360Zm0-80h360v-480H360v480ZM200-80q-33 0-56.5-23.5T120-160v-560h80v560h440v80H200Zm160-240v-480 480Z\"\n    />\n  </svg>\n", zl = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <g clip-path=\"url(#clip0_1013_1585)\">\n      <path\n        d=\"M14.06 9.02L14.98 9.94L5.92 19H5V18.08L14.06 9.02ZM17.66 3C17.41 3 17.15 3.1 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C18.17 3.09 17.92 3 17.66 3ZM14.06 6.19L3 17.25V21H6.75L17.81 9.94L14.06 6.19Z\"\n      />\n    </g>\n    <defs>\n      <clipPath id=\"clip0_1013_1585\">\n        <rect width=\"24\" height=\"24\" />\n      </clipPath>\n    </defs>\n  </svg>\n", Bl = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    fill=\"none\"\n    viewBox=\"0 0 24 24\"\n    stroke-width=\"1.5\"\n    stroke=\"currentColor\"\n    class=\"w-6 h-6\"\n  >\n    <path\n      stroke-linecap=\"round\"\n      stroke-linejoin=\"round\"\n      d=\"M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z\"\n    />\n  </svg>\n", Vl = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    height=\"24px\"\n    viewBox=\"0 -960 960 960\"\n    width=\"24px\"\n  >\n    <path\n      d=\"m644-428-58-58q9-47-27-88t-93-32l-58-58q17-8 34.5-12t37.5-4q75 0 127.5 52.5T660-500q0 20-4 37.5T644-428Zm128 126-58-56q38-29 67.5-63.5T832-500q-50-101-143.5-160.5T480-720q-29 0-57 4t-55 12l-62-62q41-17 84-25.5t90-8.5q151 0 269 83.5T920-500q-23 59-60.5 109.5T772-302Zm20 246L624-222q-35 11-70.5 16.5T480-200q-151 0-269-83.5T40-500q21-53 53-98.5t73-81.5L56-792l56-56 736 736-56 56ZM222-624q-29 26-53 57t-41 67q50 101 143.5 160.5T480-280q20 0 39-2.5t39-5.5l-36-38q-11 3-21 4.5t-21 1.5q-75 0-127.5-52.5T300-500q0-11 1.5-21t4.5-21l-84-82Zm319 93Zm-151 75Z\"\n    />\n  </svg>\n", Hl = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(Hl || {}), Ul = Te([], "CodeMirrorThemeCtx"), Wl = (e, t = {}) => {
	e.config(Fl(Hl.CodeMirror)).config((e) => {
		let { languages: n = [], theme: r = [] } = t, i = Se.of(Js.concat(Ys)), a = (e) => [
			i,
			Nl,
			e,
			...t.extensions ?? []
		];
		e.inject(Ul, r), e.use(Ul).on((t) => {
			e.update(me.key, (e) => ({
				...e,
				extensions: a(t)
			}));
		}), e.update(me.key, (e) => ({
			extensions: a(r),
			languages: n,
			expandIcon: t.expandIcon || Il,
			searchIcon: t.searchIcon || Bl,
			clearSearchIcon: t.clearSearchIcon || Ll,
			searchPlaceholder: t.searchPlaceholder || "Search language",
			copyText: t.copyText || "Copy",
			copyIcon: t.copyIcon || Rl,
			onCopy: t.onCopy || (() => {}),
			noResultText: t.noResultText || "No result",
			renderLanguage: t.renderLanguage || e.renderLanguage,
			renderPreview: t.renderPreview || e.renderPreview,
			previewToggleButton: (e) => [t.previewToggleIcon?.call(t, e) || (e ? zl : Vl), t.previewToggleText?.call(t, e) || (e ? "Edit" : "Hide")].map((e) => e.trim()).join(" "),
			previewLabel: t.previewLabel || e.previewLabel,
			previewLoading: t.previewLoading || e.previewLoading,
			previewOnlyByDefault: t.previewOnlyByDefault ?? e.previewOnlyByDefault
		}));
	}).use(ve);
};
// node_modules/.pnpm/@codemirror+language-data@6.5.2/node_modules/@codemirror/language-data/dist/index.js
function $(e) {
	return new an(Or.define(e));
}
function Gl(e) {
	return import("./dist-1UOAEAPQ.js").then((t) => t.sql({ dialect: t[e] }));
}
var Kl = [
	/*@__PURE__*/ H.of({
		name: "C",
		extensions: [
			"c",
			"h",
			"ino"
		],
		load() {
			return import("./dist-CkE1Y61b.js").then((e) => e.cpp());
		}
	}),
	/*@__PURE__*/ H.of({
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
			return import("./dist-CkE1Y61b.js").then((e) => e.cpp());
		}
	}),
	/*@__PURE__*/ H.of({
		name: "CQL",
		alias: ["cassandra"],
		extensions: ["cql"],
		load() {
			return Gl("Cassandra");
		}
	}),
	/*@__PURE__*/ H.of({
		name: "CSS",
		extensions: ["css"],
		load() {
			return import("./dist-ry1nSQGb.js").then((e) => e.i).then((e) => e.css());
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Go",
		extensions: ["go"],
		load() {
			return import("./dist-BQ1IITWy.js").then((e) => e.go());
		}
	}),
	/*@__PURE__*/ H.of({
		name: "HTML",
		alias: ["xhtml"],
		extensions: [
			"html",
			"htm",
			"handlebars",
			"hbs"
		],
		load() {
			return import("./dist-KfY-vYjk.js").then((e) => e.html());
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Java",
		extensions: ["java"],
		load() {
			return import("./dist-G52wVTNe.js").then((e) => e.java());
		}
	}),
	/*@__PURE__*/ H.of({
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
			return import("./dist-B5z16IvI.js").then((e) => e.t).then((e) => e.javascript());
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Jinja",
		extensions: [
			"j2",
			"jinja",
			"jinja2"
		],
		load() {
			return import("./dist-Dh2Oog3r.js").then((e) => e.jinja());
		}
	}),
	/*@__PURE__*/ H.of({
		name: "JSON",
		alias: ["json5"],
		extensions: ["json", "map"],
		load() {
			return import("./dist-BHcQUNID.js").then((e) => e.json());
		}
	}),
	/*@__PURE__*/ H.of({
		name: "JSX",
		extensions: ["jsx"],
		load() {
			return import("./dist-B5z16IvI.js").then((e) => e.t).then((e) => e.javascript({ jsx: !0 }));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "LESS",
		extensions: ["less"],
		load() {
			return import("./dist--vxijNMz.js").then((e) => e.less());
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Liquid",
		extensions: ["liquid"],
		load() {
			return import("./dist-jSIcinhB.js").then((e) => e.liquid());
		}
	}),
	/*@__PURE__*/ H.of({
		name: "MariaDB SQL",
		load() {
			return Gl("MariaSQL");
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Markdown",
		extensions: [
			"md",
			"markdown",
			"mkd"
		],
		load() {
			return import("./dist-BcE2LPAD.js").then((e) => e.markdown());
		}
	}),
	/*@__PURE__*/ H.of({
		name: "MS SQL",
		load() {
			return Gl("MSSQL");
		}
	}),
	/*@__PURE__*/ H.of({
		name: "MySQL",
		load() {
			return Gl("MySQL");
		}
	}),
	/*@__PURE__*/ H.of({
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
			return import("./dist-DJ4oK0xm.js").then((e) => e.php());
		}
	}),
	/*@__PURE__*/ H.of({
		name: "PLSQL",
		extensions: ["pls"],
		load() {
			return Gl("PLSQL");
		}
	}),
	/*@__PURE__*/ H.of({
		name: "PostgreSQL",
		load() {
			return Gl("PostgreSQL");
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Python",
		extensions: [
			"BUILD",
			"bzl",
			"py",
			"pyw"
		],
		filename: /^(BUCK|BUILD)$/,
		load() {
			return import("./dist-cBXYM4mz.js").then((e) => e.python());
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Rust",
		extensions: ["rs"],
		load() {
			return import("./dist-CexyB1e9.js").then((e) => e.rust());
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Sass",
		extensions: ["sass"],
		load() {
			return import("./dist-BSB_0-Tt.js").then((e) => e.sass({ indented: !0 }));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "SCSS",
		extensions: ["scss"],
		load() {
			return import("./dist-BSB_0-Tt.js").then((e) => e.sass());
		}
	}),
	/*@__PURE__*/ H.of({
		name: "SQL",
		extensions: ["sql"],
		load() {
			return Gl("StandardSQL");
		}
	}),
	/*@__PURE__*/ H.of({
		name: "SQLite",
		load() {
			return Gl("SQLite");
		}
	}),
	/*@__PURE__*/ H.of({
		name: "TSX",
		extensions: ["tsx"],
		load() {
			return import("./dist-B5z16IvI.js").then((e) => e.t).then((e) => e.javascript({
				jsx: !0,
				typescript: !0
			}));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "TypeScript",
		alias: ["ts"],
		extensions: [
			"ts",
			"mts",
			"cts"
		],
		load() {
			return import("./dist-B5z16IvI.js").then((e) => e.t).then((e) => e.javascript({ typescript: !0 }));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "WebAssembly",
		extensions: ["wat", "wast"],
		load() {
			return import("./dist-BIpHvl1P.js").then((e) => e.wast());
		}
	}),
	/*@__PURE__*/ H.of({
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
			return import("./dist-ueXVBJ5f.js").then((e) => e.xml());
		}
	}),
	/*@__PURE__*/ H.of({
		name: "YAML",
		alias: ["yml"],
		extensions: ["yaml", "yml"],
		load() {
			return import("./dist-Cglw_1Oq.js").then((e) => e.yaml());
		}
	}),
	/*@__PURE__*/ H.of({
		name: "APL",
		extensions: ["dyalog", "apl"],
		load() {
			return import("./apl-DAOTUjmJ.js").then((e) => $(e.apl));
		}
	}),
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
		name: "ASN.1",
		extensions: ["asn", "asn1"],
		load() {
			return import("./asn1-DAFnrk4c.js").then((e) => $(e.asn1({})));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Asterisk",
		filename: /^extensions\.conf$/i,
		load() {
			return import("./asterisk-CGZXyAEA.js").then((e) => $(e.asterisk));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Brainfuck",
		extensions: ["b", "bf"],
		load() {
			return import("./brainfuck-Cqj4uc68.js").then((e) => $(e.brainfuck));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Cobol",
		extensions: ["cob", "cpy"],
		load() {
			return import("./cobol-CDYwFMMk.js").then((e) => $(e.cobol));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "C#",
		alias: ["csharp", "cs"],
		extensions: ["cs"],
		load() {
			return import("./clike-4UmaX4th.js").then((e) => $(e.csharp));
		}
	}),
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
		name: "ClojureScript",
		extensions: ["cljs"],
		load() {
			return import("./clojure-CMAXb8E0.js").then((e) => $(e.clojure));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Closure Stylesheets (GSS)",
		extensions: ["gss"],
		load() {
			return import("./css-FQWHOTIj.js").then((e) => $(e.gss));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "CMake",
		extensions: ["cmake", "cmake.in"],
		filename: /^CMakeLists\.txt$/,
		load() {
			return import("./cmake-aAx0oeo4.js").then((e) => $(e.cmake));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "CoffeeScript",
		alias: ["coffee", "coffee-script"],
		extensions: ["coffee"],
		load() {
			return import("./coffeescript-Bu8RiNbr.js").then((e) => $(e.coffeeScript));
		}
	}),
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
		name: "Cypher",
		extensions: ["cyp", "cypher"],
		load() {
			return import("./cypher-DoNeBDvn.js").then((e) => $(e.cypher));
		}
	}),
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
		name: "Crystal",
		extensions: ["cr"],
		load() {
			return import("./crystal-D8QtbbMG.js").then((e) => $(e.crystal));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "D",
		extensions: ["d"],
		load() {
			return import("./d-nKbRcN9b.js").then((e) => $(e.d));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Dart",
		extensions: ["dart"],
		load() {
			return import("./clike-4UmaX4th.js").then((e) => $(e.dart));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "diff",
		extensions: ["diff", "patch"],
		load() {
			return import("./diff-BWVOyxsB.js").then((e) => $(e.diff));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Dockerfile",
		filename: /^Dockerfile$/,
		load() {
			return import("./dockerfile-lYRHMNvH.js").then((e) => $(e.dockerFile));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "DTD",
		extensions: ["dtd"],
		load() {
			return import("./dtd-Cf4flc-z.js").then((e) => $(e.dtd));
		}
	}),
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
		name: "EBNF",
		load() {
			return import("./ebnf-BRhxte40.js").then((e) => $(e.ebnf));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "ECL",
		extensions: ["ecl"],
		load() {
			return import("./ecl-BWek2LdR.js").then((e) => $(e.ecl));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "edn",
		extensions: ["edn"],
		load() {
			return import("./clojure-CMAXb8E0.js").then((e) => $(e.clojure));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Eiffel",
		extensions: ["e"],
		load() {
			return import("./eiffel-qP1GnPGe.js").then((e) => $(e.eiffel));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Elm",
		extensions: ["elm"],
		load() {
			return import("./elm-v7eWW-0Z.js").then((e) => $(e.elm));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Erlang",
		extensions: ["erl"],
		load() {
			return import("./erlang-1Wf_mJF-.js").then((e) => $(e.erlang));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Esper",
		load() {
			return import("./sql-_G2PSLGH.js").then((e) => $(e.esper));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Factor",
		extensions: ["factor"],
		load() {
			return import("./factor-B7YP-R-Y.js").then((e) => $(e.factor));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "FCL",
		load() {
			return import("./fcl-IirCjJsg.js").then((e) => $(e.fcl));
		}
	}),
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
		name: "F#",
		alias: ["fsharp"],
		extensions: ["fs"],
		load() {
			return import("./mllike-BUNnvhLw.js").then((e) => $(e.fSharp));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Gas",
		extensions: ["s"],
		load() {
			return import("./gas-D9YL64MR.js").then((e) => $(e.gas));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Gherkin",
		extensions: ["feature"],
		load() {
			return import("./gherkin-CHTx1lSE.js").then((e) => $(e.gherkin));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Groovy",
		extensions: ["groovy", "gradle"],
		filename: /^Jenkinsfile$/,
		load() {
			return import("./groovy-BUqGQkvn.js").then((e) => $(e.groovy));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Haskell",
		extensions: ["hs"],
		load() {
			return import("./haskell-BJ0h2C5S.js").then((e) => $(e.haskell));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Haxe",
		extensions: ["hx"],
		load() {
			return import("./haxe-Bg7TY0vR.js").then((e) => $(e.haxe));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "HXML",
		extensions: ["hxml"],
		load() {
			return import("./haxe-Bg7TY0vR.js").then((e) => $(e.hxml));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "HTTP",
		load() {
			return import("./http-DYbr-MwD.js").then((e) => $(e.http));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "IDL",
		extensions: ["pro"],
		load() {
			return import("./idl-C6fi2Q6-.js").then((e) => $(e.idl));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "JSON-LD",
		alias: ["jsonld"],
		extensions: ["jsonld"],
		load() {
			return import("./javascript-BUKVl4dx.js").then((e) => $(e.jsonld));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Julia",
		extensions: ["jl"],
		load() {
			return import("./julia-CZQzdWXv.js").then((e) => $(e.julia));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Kotlin",
		extensions: ["kt", "kts"],
		load() {
			return import("./clike-4UmaX4th.js").then((e) => $(e.kotlin));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "LiveScript",
		alias: ["ls"],
		extensions: ["ls"],
		load() {
			return import("./livescript-b5hbS8Z3.js").then((e) => $(e.liveScript));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Lua",
		extensions: ["lua"],
		load() {
			return import("./lua-B1j5N8Zu.js").then((e) => $(e.lua));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "mIRC",
		extensions: ["mrc"],
		load() {
			return import("./mirc-Bme4Ui3t.js").then((e) => $(e.mirc));
		}
	}),
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
		name: "Modelica",
		extensions: ["mo"],
		load() {
			return import("./modelica-D7HT-v5B.js").then((e) => $(e.modelica));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "MUMPS",
		extensions: ["mps"],
		load() {
			return import("./mumps-CXyPmqwI.js").then((e) => $(e.mumps));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Mbox",
		extensions: ["mbox"],
		load() {
			return import("./mbox-Crm1ekE4.js").then((e) => $(e.mbox));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Nginx",
		filename: /nginx.*\.conf$/i,
		load() {
			return import("./nginx--LhP2PTG.js").then((e) => $(e.nginx));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "NSIS",
		extensions: ["nsh", "nsi"],
		load() {
			return import("./nsis-ClksjNbT.js").then((e) => $(e.nsis));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "NTriples",
		extensions: ["nt", "nq"],
		load() {
			return import("./ntriples-vCRyEjhG.js").then((e) => $(e.ntriples));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Objective-C",
		alias: ["objective-c", "objc"],
		extensions: ["m"],
		load() {
			return import("./clike-4UmaX4th.js").then((e) => $(e.objectiveC));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Objective-C++",
		alias: ["objective-c++", "objc++"],
		extensions: ["mm"],
		load() {
			return import("./clike-4UmaX4th.js").then((e) => $(e.objectiveCpp));
		}
	}),
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
		name: "Octave",
		extensions: ["m"],
		load() {
			return import("./octave-_7RAdtEm.js").then((e) => $(e.octave));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Oz",
		extensions: ["oz"],
		load() {
			return import("./oz-DJaEZbpN.js").then((e) => $(e.oz));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Pascal",
		extensions: ["p", "pas"],
		load() {
			return import("./pascal-CpqJQwun.js").then((e) => $(e.pascal));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Perl",
		extensions: ["pl", "pm"],
		load() {
			return import("./perl-Dr18xZ4O.js").then((e) => $(e.perl));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Pig",
		extensions: ["pig"],
		load() {
			return import("./pig-Db5OcIHf.js").then((e) => $(e.pig));
		}
	}),
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
		name: "ProtoBuf",
		extensions: ["proto"],
		load() {
			return import("./protobuf-Bq3kWTpI.js").then((e) => $(e.protobuf));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Pug",
		alias: ["jade"],
		extensions: ["pug", "jade"],
		load() {
			return import("./pug-Wycwew6N.js").then((e) => $(e.pug));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Puppet",
		extensions: ["pp"],
		load() {
			return import("./puppet-CStR0Ls7.js").then((e) => $(e.puppet));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Q",
		extensions: ["q"],
		load() {
			return import("./q-CNfhog-D.js").then((e) => $(e.q));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "R",
		alias: ["rscript"],
		extensions: ["r", "R"],
		load() {
			return import("./r-B08I36xf.js").then((e) => $(e.r));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "RPM Changes",
		load() {
			return import("./rpm-DSA1RMPT.js").then((e) => $(e.rpmChanges));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "RPM Spec",
		extensions: ["spec"],
		load() {
			return import("./rpm-DSA1RMPT.js").then((e) => $(e.rpmSpec));
		}
	}),
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
		name: "SAS",
		extensions: ["sas"],
		load() {
			return import("./sas-BbDqp0Qx.js").then((e) => $(e.sas));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Scala",
		extensions: ["scala"],
		load() {
			return import("./clike-4UmaX4th.js").then((e) => $(e.scala));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Scheme",
		extensions: ["scm", "ss"],
		load() {
			return import("./scheme-BgiHH8Wj.js").then((e) => $(e.scheme));
		}
	}),
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
		name: "Sieve",
		extensions: ["siv", "sieve"],
		load() {
			return import("./sieve-DNL5zO2I.js").then((e) => $(e.sieve));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Smalltalk",
		extensions: ["st"],
		load() {
			return import("./smalltalk-DhXhOvsV.js").then((e) => $(e.smalltalk));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Solr",
		load() {
			return import("./solr-B4Go315h.js").then((e) => $(e.solr));
		}
	}),
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
		name: "SPARQL",
		alias: ["sparul"],
		extensions: ["rq", "sparql"],
		load() {
			return import("./sparql-CryENGFv.js").then((e) => $(e.sparql));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Spreadsheet",
		alias: ["excel", "formula"],
		load() {
			return import("./spreadsheet-DU5i2Z6w.js").then((e) => $(e.spreadsheet));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Squirrel",
		extensions: ["nut"],
		load() {
			return import("./clike-4UmaX4th.js").then((e) => $(e.squirrel));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Stylus",
		extensions: ["styl"],
		load() {
			return import("./stylus-BW3SURu1.js").then((e) => $(e.stylus));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Swift",
		extensions: ["swift"],
		load() {
			return import("./swift-C4VMgzlm.js").then((e) => $(e.swift));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "sTeX",
		load() {
			return import("./stex-Do_xXuO4.js").then((e) => $(e.stex));
		}
	}),
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
		name: "Tcl",
		extensions: ["tcl"],
		load() {
			return import("./tcl-WSKvha_r.js").then((e) => $(e.tcl));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Textile",
		extensions: ["textile"],
		load() {
			return import("./textile-CBicNMFj.js").then((e) => $(e.textile));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "TiddlyWiki",
		load() {
			return import("./tiddlywiki-C5lpJ0N4.js").then((e) => $(e.tiddlyWiki));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Tiki wiki",
		load() {
			return import("./tiki-5CEQIBB5.js").then((e) => $(e.tiki));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "TOML",
		extensions: ["toml"],
		load() {
			return import("./toml-DKgINPfN.js").then((e) => $(e.toml));
		}
	}),
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
		name: "TTCN_CFG",
		extensions: ["cfg"],
		load() {
			return import("./ttcn-cfg-ChnizI51.js").then((e) => $(e.ttcnCfg));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Turtle",
		extensions: ["ttl"],
		load() {
			return import("./turtle-BpAA6yNt.js").then((e) => $(e.turtle));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Web IDL",
		extensions: ["webidl"],
		load() {
			return import("./webidl-DI8x0yDG.js").then((e) => $(e.webIDL));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "VB.NET",
		extensions: ["vb"],
		load() {
			return import("./vb-Ca_XjHI9.js").then((e) => $(e.vb));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "VBScript",
		extensions: ["vbs"],
		load() {
			return import("./vbscript-C-AVnjSx.js").then((e) => $(e.vbScript));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Velocity",
		extensions: ["vtl"],
		load() {
			return import("./velocity-DkhrWbSN.js").then((e) => $(e.velocity));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Verilog",
		extensions: ["v"],
		load() {
			return import("./verilog-C_ldm6n7.js").then((e) => $(e.verilog));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "VHDL",
		extensions: ["vhd", "vhdl"],
		load() {
			return import("./vhdl-k5UWdFl7.js").then((e) => $(e.vhdl));
		}
	}),
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
		name: "Yacas",
		extensions: ["ys"],
		load() {
			return import("./yacas-BioqmUvp.js").then((e) => $(e.yacas));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Z80",
		extensions: ["z80"],
		load() {
			return import("./z80-SkgVR2uf.js").then((e) => $(e.z80));
		}
	}),
	/*@__PURE__*/ H.of({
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
	/*@__PURE__*/ H.of({
		name: "Xù",
		extensions: ["xu"],
		load() {
			return import("./mscgen-C_npc-2E.js").then((e) => $(e.xu));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "MsGenny",
		extensions: ["msgenny"],
		load() {
			return import("./mscgen-C_npc-2E.js").then((e) => $(e.msgenny));
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Vue",
		extensions: ["vue"],
		load() {
			return import("./dist-CD1eUJUO.js").then((e) => e.vue());
		}
	}),
	/*@__PURE__*/ H.of({
		name: "Angular Template",
		load() {
			return import("./dist-28UszKGX.js").then((e) => e.angular());
		}
	})
], ql = (e) => `var(--nowo-milkdown-code-${e})`, Jl = nr.define([
	{
		tag: [
			z.keyword,
			z.modifier,
			z.operatorKeyword,
			z.controlKeyword,
			z.definitionKeyword,
			z.moduleKeyword
		],
		color: ql("keyword")
	},
	{
		tag: [
			z.string,
			z.special(z.string),
			z.regexp,
			z.escape
		],
		color: ql("string")
	},
	{
		tag: [
			z.comment,
			z.lineComment,
			z.blockComment,
			z.docComment
		],
		color: ql("comment"),
		fontStyle: "italic"
	},
	{
		tag: [
			z.number,
			z.bool,
			z.null,
			z.atom,
			z.unit
		],
		color: ql("number")
	},
	{
		tag: [
			z.function(z.variableName),
			z.function(z.propertyName),
			z.macroName
		],
		color: ql("function")
	},
	{
		tag: [
			z.typeName,
			z.className,
			z.namespace,
			z.standard(z.typeName)
		],
		color: ql("type")
	},
	{
		tag: [
			z.propertyName,
			z.attributeName,
			z.labelName
		],
		color: ql("property")
	},
	{
		tag: [z.tagName, z.angleBracket],
		color: ql("tag")
	},
	{
		tag: [
			z.meta,
			z.processingInstruction,
			z.annotation
		],
		color: ql("meta")
	},
	{
		tag: [z.heading, z.strong],
		fontWeight: "700"
	},
	{
		tag: z.emphasis,
		fontStyle: "italic"
	},
	{
		tag: z.link,
		textDecoration: "underline"
	},
	{
		tag: z.invalid,
		color: ql("invalid")
	}
]), Yl = /* @__PURE__ */ e({
	addCodeMirror: () => Zl,
	codeMirrorConfig: () => Xl
});
function Xl(e, t) {
	return {
		extensions: [
			w.cspNonce.of(e.nonce),
			w.contentAttributes.of({ "aria-label": De(e, "code.content") }),
			or(Jl)
		],
		languages: Kl,
		searchPlaceholder: De(e, "code.language"),
		copyText: De(e, "code.copy"),
		noResultText: De(e, "suggest.empty"),
		previewLabel: De(e, "code.preview"),
		renderPreview: (n, r, i) => {
			if (!t || n.toLowerCase() !== "mermaid" || r.trim() === "") return null;
			Ee(r, e.nonce, e.dark(), De(e, "slash.mermaid")).then((e) => {
				let t = document.createElement("div");
				t.className = "nowo-md-mermaid", t.append(e), i(t);
			}, (e) => {
				let t = document.createElement("p");
				t.className = "nowo-milkdown-preview-error", t.textContent = e instanceof Error ? e.message : String(e), i(t);
			});
		}
	};
}
function Zl(e, t, n) {
	e.addFeature(Wl, Xl(t, n));
}
export { Me as A, V as C, Oe as D, z as E, rt as F, $e as M, tt as N, j as O, M as P, Kt as S, Ct as T, On as _, ra as a, Zl as addCodeMirror, sn as b, H as c, Xl as codeMirrorConfig, br as d, wn as f, kn as g, Cn as h, Yr as i, A as j, k, an as l, xn as m, Gr as n, Jt as o, Gt as p, Jr as r, B as s, Yl as t, Zt as u, Dn as v, P as w, Wt as x, fn as y };
