// node_modules/.pnpm/@vue+shared@3.5.44/node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = {}, n = [], r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), S = (e) => x(e).slice(8, -1), C = (e) => x(e) === "[object Object]", w = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, T = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ee = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, te = /-\w/g, E = ee((e) => e.replace(te, (e) => e.slice(1).toUpperCase())), ne = /\B([A-Z])/g, D = ee((e) => e.replace(ne, "-$1").toLowerCase()), re = ee((e) => e.charAt(0).toUpperCase() + e.slice(1)), ie = ee((e) => e ? `on${re(e)}` : ""), O = (e, t) => !Object.is(e, t), ae = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, k = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, oe = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, se, ce = () => se ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function le(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? pe(r) : le(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var ue = /;(?![^(]*\))/g, de = /:([^]+)/, fe = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function pe(e) {
	let t = {};
	return e.replace(fe, (e) => e.startsWith("/*") ? "" : e).split(ue).forEach((e) => {
		if (e) {
			let n = e.split(de);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function me(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = me(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var A = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", he = /* @__PURE__ */ e(A);
A + "";
function ge(e) {
	return !!e || e === "";
}
function _e(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = rt(e[i], t[i], n);
	return r;
}
function et(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && rt(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function tt(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? et(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !rt(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function nt(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function rt(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? nt(e, t, n, _e) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : nt(e, t, n, tt) : String(e) === String(t))));
}
// node_modules/.pnpm/@vue+reactivity@3.5.44/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var j, it = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && j && (j.active ? (this.parent = j, this.index = (j.scopes || (j.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = j;
			try {
				return j = this, e();
			} finally {
				j = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = j, j = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (j === this) j = this.prevScope;
			else {
				let e = j;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
}, M, at = /* @__PURE__ */ new WeakSet(), ot = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, j && (j.active ? j.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, at.has(this) && (at.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ut(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, nn(this), pt(this);
		let e = M, t = N;
		M = this, N = !0;
		try {
			return this.fn();
		} finally {
			mt(this), M = e, N = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) _t(e);
			this.deps = this.depsTail = void 0, nn(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? at.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		ht(this) && this.run();
	}
	get dirty() {
		return ht(this);
	}
}, st = 0, ct, lt;
function ut(e, t = !1) {
	e.flags |= 8, t ? (e.next = lt, lt = e) : (e.next = ct, ct = e);
}
function dt() {
	st++;
}
function ft() {
	if (--st > 0) return;
	if (lt) {
		let e = lt;
		for (lt = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; ct;) {
		let t = ct;
		for (ct = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function pt(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function mt(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), _t(r), en(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function ht(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (gt(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function gt(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === rn) || (e.globalVersion = rn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ht(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = M, r = N;
	M = e, N = !0;
	try {
		pt(e);
		let n = e.fn(e._value);
		(t.version === 0 || O(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		M = n, N = r, mt(e), e.flags &= -3;
	}
}
function _t(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) _t(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function en(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var N = !0, tn = [];
function P() {
	tn.push(N), N = !1;
}
function F() {
	let e = tn.pop();
	N = e === void 0 || e;
}
function nn(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = M;
		M = void 0;
		try {
			t();
		} finally {
			M = e;
		}
	}
}
var rn = 0, an = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, on = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!M || !N || M === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== M) t = this.activeLink = new an(M, this), M.deps ? (t.prevDep = M.depsTail, M.depsTail.nextDep = t, M.depsTail = t) : M.deps = M.depsTail = t, sn(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = M.depsTail, t.nextDep = void 0, M.depsTail.nextDep = t, M.depsTail = t, M.deps === t && (M.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, rn++, this.notify(e);
	}
	notify(e) {
		dt();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			ft();
		}
	}
};
function sn(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) sn(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var cn = /* @__PURE__ */ new WeakMap(), ln = /* @__PURE__ */ Symbol(""), un = /* @__PURE__ */ Symbol(""), dn = /* @__PURE__ */ Symbol("");
function I(e, t, n) {
	if (N && M) {
		let t = cn.get(e);
		t || cn.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new on()), r.map = t, r.key = n), r.track();
	}
}
function fn(e, t, n, r, i, a) {
	let o = cn.get(e);
	if (!o) {
		rn++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (dt(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === dn || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(dn)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(ln)), f(e) && s(o.get(un)));
				break;
			case "delete":
				i || (s(o.get(ln)), f(e) && s(o.get(un)));
				break;
			case "set": f(e) && s(o.get(ln));
		}
	}
	ft();
}
function pn(e) {
	let t = /* @__PURE__ */ z(e);
	return t === e || (I(t, "iterate", dn), /* @__PURE__ */ R(e)) ? t : /* @__PURE__ */ mi(e) ? /* @__PURE__ */ pi(e) ? t.map((e) => gi(B(e))) : t.map(gi) : t.map(B);
}
function mn(e) {
	return I(e = /* @__PURE__ */ z(e), "iterate", dn), e;
}
function L(e, t) {
	return /* @__PURE__ */ mi(e) ? gi(/* @__PURE__ */ pi(e) ? B(t) : t) : B(t);
}
var hn = {
	__proto__: null,
	[Symbol.iterator]() {
		return gn(this, Symbol.iterator, (e) => L(this, e));
	},
	concat(...e) {
		return pn(this).concat(...e.map((e) => d(e) ? pn(e) : e));
	},
	entries() {
		return gn(this, "entries", (e) => (e[1] = L(this, e[1]), e));
	},
	every(e, t) {
		return tr(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return tr(this, "filter", e, t, (e) => e.map((e) => L(this, e)), arguments);
	},
	find(e, t) {
		return tr(this, "find", e, t, (e) => L(this, e), arguments);
	},
	findIndex(e, t) {
		return tr(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return tr(this, "findLast", e, t, (e) => L(this, e), arguments);
	},
	findLastIndex(e, t) {
		return tr(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return tr(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return rr(this, "includes", e);
	},
	indexOf(...e) {
		return rr(this, "indexOf", e);
	},
	join(e) {
		return pn(this).join(e);
	},
	lastIndexOf(...e) {
		return rr(this, "lastIndexOf", e);
	},
	map(e, t) {
		return tr(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return ir(this, "pop");
	},
	push(...e) {
		return ir(this, "push", e);
	},
	reduce(e, ...t) {
		return nr(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return nr(this, "reduceRight", e, t);
	},
	shift() {
		return ir(this, "shift");
	},
	some(e, t) {
		return tr(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return ir(this, "splice", e);
	},
	toReversed() {
		return pn(this).toReversed();
	},
	toSorted(e) {
		return pn(this).toSorted(e);
	},
	toSpliced(...e) {
		return pn(this).toSpliced(...e);
	},
	unshift(...e) {
		return ir(this, "unshift", e);
	},
	values() {
		return gn(this, "values", (e) => L(this, e));
	}
};
function gn(e, t, n) {
	let r = mn(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ R(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => _n(a.next(), n), i !== er[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => _n(a._next(), n);
	}
	return a;
}
function _n(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var er = Array.prototype;
function tr(e, t, n, r, i, a) {
	let o = mn(e), s = o !== e && !/* @__PURE__ */ R(e), c = o[t];
	if (c !== er[t]) {
		let t = c.apply(e, a);
		return s ? B(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, L(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function nr(e, t, n, r) {
	let i = mn(e), a = i !== e && !/* @__PURE__ */ R(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = L(e, t)), n.call(this, t, L(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? L(e, c) : c;
}
function rr(e, t, n) {
	let r = /* @__PURE__ */ z(e);
	I(r, "iterate", dn);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ hi(n[0]) ? (n[0] = /* @__PURE__ */ z(n[0]), r[t](...n)) : i;
}
function ir(e, t, n = []) {
	P(), dt();
	let r = (/* @__PURE__ */ z(e))[t].apply(e, n);
	return ft(), F(), r;
}
var ar = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), or = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function sr(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ z(this);
	return I(t, "has", e), t.hasOwnProperty(e);
}
var cr = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? ci : si : i ? oi : ai).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = hn[t])) return e;
			if (t === "hasOwnProperty") return sr;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ V(e) ? e : n);
		if ((_(t) ? or.has(t) : ar(t)) || (r || I(e, "get", t), i)) return o;
		if (/* @__PURE__ */ V(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ di(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ di(o) : /* @__PURE__ */ ui(o) : o;
	}
}, lr = class extends cr {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ mi(i);
			if (!/* @__PURE__ */ R(n) && !/* @__PURE__ */ mi(n) && (i = /* @__PURE__ */ z(i), n = /* @__PURE__ */ z(n)), !a && /* @__PURE__ */ V(i) && !/* @__PURE__ */ V(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ V(e) ? e : r);
		return e === /* @__PURE__ */ z(r) && s && (o ? O(n, i) && fn(e, "set", t, n, i) : fn(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && fn(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && or.has(t) || I(e, "has", t), n;
	}
	ownKeys(e) {
		return I(e, "iterate", d(e) ? "length" : ln), Reflect.ownKeys(e);
	}
}, ur = class extends cr {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, dr = /* @__PURE__ */ new lr(), fr = /* @__PURE__ */ new ur(), pr = /* @__PURE__ */ new lr(!0), mr = (e) => e, hr = (e) => Reflect.getPrototypeOf(e);
function gr(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ z(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? mr : t ? gi : B;
		return !t && I(a, "iterate", l ? un : ln), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function _r(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function ei(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ z(r), a = /* @__PURE__ */ z(n);
			e || (O(n, a) && I(i, "get", n), I(i, "get", a));
			let { has: o } = hr(i), s = t ? mr : e ? gi : B;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && I(/* @__PURE__ */ z(t), "iterate", ln), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ z(n), i = /* @__PURE__ */ z(t);
			return e || (O(t, i) && I(r, "has", t), I(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ z(a), s = t ? mr : e ? gi : B;
			return !e && I(o, "iterate", ln), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: _r("add"),
		set: _r("set"),
		delete: _r("delete"),
		clear: _r("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ z(this), r = hr(n), i = /* @__PURE__ */ z(e), a = !t && !/* @__PURE__ */ R(e) && !/* @__PURE__ */ mi(e) ? i : e;
			return r.has.call(n, a) || O(e, a) && r.has.call(n, e) || O(i, a) && r.has.call(n, i) || (n.add(a), fn(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ R(n) || /* @__PURE__ */ mi(n) || (n = /* @__PURE__ */ z(n));
			let r = /* @__PURE__ */ z(this), { has: i, get: a } = hr(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ z(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? O(n, s) && fn(r, "set", e, n, s) : fn(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ z(this), { has: n, get: r } = hr(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ z(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && fn(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ z(this), t = e.size !== 0, n = e.clear();
			return t && fn(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = gr(r, e, t);
	}), n;
}
function ti(e, t) {
	let n = ei(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var ni = { get: /* @__PURE__ */ ti(!1, !1) }, ri = { get: /* @__PURE__ */ ti(!1, !0) }, ii = { get: /* @__PURE__ */ ti(!0, !1) }, ai = /* @__PURE__ */ new WeakMap(), oi = /* @__PURE__ */ new WeakMap(), si = /* @__PURE__ */ new WeakMap(), ci = /* @__PURE__ */ new WeakMap();
function li(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function ui(e) {
	return /* @__PURE__ */ mi(e) ? e : fi(e, !1, dr, ni, ai);
}
// @__NO_SIDE_EFFECTS__
function di(e) {
	return fi(e, !0, fr, ii, si);
}
function fi(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = li(S(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function pi(e) {
	return /* @__PURE__ */ mi(e) ? /* @__PURE__ */ pi(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function mi(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function R(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function hi(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function z(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ z(t) : e;
}
var B = (e) => v(e) ? /* @__PURE__ */ ui(e) : e, gi = (e) => v(e) ? /* @__PURE__ */ di(e) : e;
// @__NO_SIDE_EFFECTS__
function V(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function _i(e) {
	return ta(e, !1);
}
// @__NO_SIDE_EFFECTS__
function ea(e) {
	return ta(e, !0);
}
function ta(e, t) {
	return /* @__PURE__ */ V(e) ? e : new na(e, t);
}
var na = class {
	constructor(e, t) {
		this.dep = new on(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ z(e), this._value = t ? e : B(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ R(e) || /* @__PURE__ */ mi(e);
		e = n ? e : /* @__PURE__ */ z(e), O(e, t) && (this._rawValue = e, this._value = n ? e : B(e), this.dep.trigger());
	}
}, ra = {
	get: (e, t, n) => {
		var r;
		return t === "__v_raw" ? e : (r = Reflect.get(e, t, n), /* @__PURE__ */ V(r) ? r.value : r);
	},
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ V(i) && !/* @__PURE__ */ V(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function ia(e) {
	return /* @__PURE__ */ pi(e) ? e : new Proxy(e, ra);
}
var aa = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new on(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = rn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && M !== this) return ut(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return gt(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function oa(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new aa(r, i, n);
}
var sa = {}, ca = /* @__PURE__ */ new WeakMap(), la = void 0;
function ua(e, t = !1, n = la) {
	if (n) {
		let t = ca.get(n);
		t || ca.set(n, t = []), t.push(e);
	}
}
function da(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ R(e) || o === !1 || o === 0 ? fa(e, 1) : fa(e), m, g, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ V(e) ? (g = () => e.value, y = /* @__PURE__ */ R(e)) : /* @__PURE__ */ pi(e) ? (g = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ pi(e) || /* @__PURE__ */ R(e)), g = () => e.map((e) => {
		if (/* @__PURE__ */ V(e)) return e.value;
		if (/* @__PURE__ */ pi(e)) return p(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : g = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			P();
			try {
				_();
			} finally {
				F();
			}
		}
		let t = la;
		la = m;
		try {
			return f ? f(e, 3, [v]) : e(v);
		} finally {
			la = t;
		}
	} : r, n && o) {
		let e = g, t = o === !0 ? 1e400 : o;
		g = () => fa(e(), t);
	}
	let x = j, S = () => {
		m.stop(), x && x.active && c(x.effects, m);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			try {
				return e(...t);
			} finally {
				S();
			}
		};
	}
	let C = b ? Array(e.length).fill(sa) : sa, w = (e) => {
		if (m.flags & 1 && (m.dirty || e)) {
			if (n) {
				let t = m.run();
				if (e || o || y || (b ? t.some((e, t) => O(e, C[t])) : O(t, C))) {
					let e = la;
					P();
					try {
						_ && _(), la = m;
						let e = [
							t,
							C === sa ? void 0 : b && C[0] === sa ? [] : C,
							v
						];
						C = t, f ? f(n, 3, e) : n(...e);
					} finally {
						la = e, F();
					}
				}
			} else m.run();
		}
	};
	return u && u(w), m = new ot(g), m.scheduler = l ? () => l(w, !1) : w, v = (e) => ua(e, !1, m), _ = m.onStop = () => {
		let e = ca.get(m);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			ca.delete(m);
		}
	}, n ? a ? w(!0) : C = m.run() : l ? l(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function fa(e, t = 1e400, n) {
	if (t <= 0 || !v(e) || e.__v_skip || ((n ||= /* @__PURE__ */ new Map()).get(e) || 0) >= t) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ V(e)) fa(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) fa(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		fa(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) fa(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && fa(e[r], t, n);
	}
	return e;
}
// node_modules/.pnpm/@vue+runtime-core@3.5.44/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function pa(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		ma(e, t, n);
	}
}
function H(e, t, n, r) {
	if (h(e)) {
		let i = pa(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			ma(e, t, n);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(H(e[a], t, n, r));
		return i;
	}
}
function ma(e, n, r, i = !0) {
	let a = n ? n.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, a = `https://vuejs.org/error-reference/#runtime-${r}`;
		for (; t;) {
			let n = t.ec;
			if (n) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, a) === !1) return;
			}
			t = t.parent;
		}
		if (o) {
			P(), pa(o, null, 10, [
				e,
				i,
				a
			]), F();
			return;
		}
	}
	ha(e, r, a, i, s);
}
function ha(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var U = [], W = -1, G = [], ga = null, _a = 0, eo = /* @__PURE__ */ Promise.resolve(), to = null;
function no(e) {
	let t = to || eo;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function ro(e) {
	let t = W + 1, n = U.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = U[r], a = fo(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function io(e) {
	if (!(e.flags & 1)) {
		let t = fo(e), n = U[U.length - 1];
		!n || !(e.flags & 2) && t >= fo(n) ? U.push(e) : U.splice(ro(t), 0, e), e.flags |= 1, ao();
	}
}
function ao() {
	to ||= eo.then(po);
}
function oo(e) {
	if (!d(e)) ga && e.id === -1 ? ga.splice(_a + 1, 0, e) : e.flags & 1 || (G.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) G.push(e[t]);
	ao();
}
function so(e, t, n, r = W + 1) {
	for (; r < U.length; r++) {
		let n = U[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			U.splice(r, 1), r = e ? r - 1 : W, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function co(e, t, n = 0) {
	if (G.length) {
		let e = G, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < G.length; i++) {
				let a = G[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? G[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => fo(e) - fo(t));
		if (G.length = r, ga) {
			for (let e = 0; e < i.length; e++) ga.push(i[e]);
			return;
		}
		for (ga = i, _a = 0; _a < ga.length; _a++) {
			let e = ga[_a];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		ga = null, _a = 0;
	}
}
var lo = !1;
function uo(e, t) {
	if (lo) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(G);
	e(), lo = !0;
	try {
		so(void 0, t), co(void 0, n, t);
	} finally {
		lo = !1;
	}
}
var fo = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function po(e) {
	try {
		for (W = 0; W < U.length; W++) {
			let e = U[W];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), pa(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; W < U.length; W++) {
			let e = U[W];
			e && (e.flags &= -2);
		}
		W = -1, U.length = 0, co(e), to = null, (U.length || G.length) && po(e);
	}
}
var mo, ho = [], go = !1;
function _o(e, ...t) {
	mo ? mo.emit(e, ...t) : go || ho.push({
		event: e,
		args: t
	});
}
function es(e, t) {
	(mo = e) ? (mo.enabled = !0, ho.forEach(({ event: e, args: t }) => mo.emit(e, ...t)), ho = []) : typeof window < "u" && window.HTMLElement && !(window.navigator?.userAgent)?.includes("jsdom") ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((e) => {
		es(e, t);
	}), setTimeout(() => {
		mo || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, go = !0, ho = []);
	}, 3e3)) : (go = !0, ho = []);
}
var ts = /* @__PURE__ */ as("component:added"), ns = /* @__PURE__ */ as("component:updated"), rs = /* @__PURE__ */ as("component:removed"), is = (e) => {
	mo && typeof mo.cleanupBuffer == "function" && !mo.cleanupBuffer(e) && rs(e);
};
// @__NO_SIDE_EFFECTS__
function as(e) {
	return (t) => {
		_o(e, t.appContext.app, t.uid, t.parent ? t.parent.uid : void 0, t);
	};
}
var K = null, os = null;
function ss(e) {
	let t = K;
	return K = e, os = e && e.type.__scopeId || null, t;
}
function cs(e, t = K, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && dp(-1);
		let i = ss(t), a = sp.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = sp.length; e > a; e--) lp();
			ss(i), r._d && dp(1);
		}
		return __VUE_PROD_DEVTOOLS__ && ns(t), o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function ls(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (P(), H(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), F());
	}
}
function us(e, t) {
	if (Q) {
		let n = Q.provides, r = Q.parent && Q.parent.provides;
		r === n && (n = Q.provides = Object.create(r)), n[e] = t;
	}
}
function ds(e, t, n = !1) {
	let r = lm();
	if (r || _u) {
		let i = _u ? _u._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var fs = /* @__PURE__ */ Symbol.for("v-scx"), ps = () => ds(fs);
function ms(e, t) {
	return gs(e, null, t);
}
function hs(e, t, n) {
	return gs(e, t, n);
}
function gs(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (hm) {
		if (c === "sync") {
			let e = ps();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = Q;
	u.call = (e, t, n) => H(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, J(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : io(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = da(e, n, u);
	return hm && (f ? f.push(h) : d && h()), h;
}
function _s(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? ec(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = fm(this), s = gs(i, a.bind(r), n);
	return o(), s;
}
function ec(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var tc = /* @__PURE__ */ Symbol("_vte"), nc = (e) => e.__isTeleport, rc = /* @__PURE__ */ Symbol("_leaveCb");
function ic(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== X) {
			t = n;
			break;
		}
	}
	return t;
}
function ac(e) {
	if (!hc(e)) return nc(e.type) && e.children ? ic(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function oc(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		oc(nc(n.type) && ac(n) || n, t);
	} else if (e.shapeFlag & 128) e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	else if (e.transition = t, e.type === Y && d(e.children)) {
		let n = od(e.children, !1);
		n && oc(n, t);
	}
}
function sc(e) {
	if (e.component) return sc(e.component.subTree);
	if (e.type === Y) {
		let t = d(e.children) && od(e.children, !1);
		return t ? sc(t) : void 0;
	}
	if (e.type !== X) return e;
}
// @__NO_SIDE_EFFECTS__
function cc(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function lc(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function uc(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var dc = /* @__PURE__ */ new WeakMap();
function fc(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => fc(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (mc(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && fc(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? rh(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ z(v), b = v === t ? i : (e) => !uc(_, e) && u(y, e), x = (e, t) => !(t && uc(_, t));
	if (m != null && m !== p) {
		if (pc(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ V(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) pa(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ V(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : _[p] : x(p) || !e.k ? p.value : _[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) _[p] = [s], b(p) && (v[p] = _[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (_[e.k] = t);
					}
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n && (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l));
			};
			if (l) {
				let t = () => {
					i(), dc.delete(e);
				};
				t.id = -1, dc.set(e, t), J(t, r);
			} else pc(e), i();
		}
	}
}
function pc(e) {
	let t = dc.get(e);
	t && (t.flags |= 8, dc.delete(e));
}
ce().requestIdleCallback, ce().cancelIdleCallback;
var mc = (e) => !!e.type.__asyncLoader, hc = (e) => e.type.__isKeepAlive;
function gc(e, t) {
	el(e, "a", t);
}
function _c(e, t) {
	el(e, "da", t);
}
function el(e, t, n = Q) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (nl(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) hc(e.parent.vnode) && tl(r, t, n, e), e = e.parent;
	}
}
function tl(e, t, n, r) {
	let i = nl(t, e, r, !0);
	ll(() => {
		c(r[t], i);
	}, n);
}
function nl(e, t, n = Q, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			P();
			let i = fm(n), a = H(t, n, e, r);
			return i(), F(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var rl = (e) => (t, n = Q) => {
	hm && e !== "sp" || nl(e, (...e) => t(...e), n);
}, il = rl("bm"), al = rl("m"), ol = rl("bu"), sl = rl("u"), cl = rl("bum"), ll = rl("um"), ul = rl("sp"), dl = rl("rtg"), fl = rl("rtc");
function pl(e, t = Q) {
	nl("ec", e, t);
}
var ml = /* @__PURE__ */ Symbol.for("v-ndc"), hl = (e) => e ? mm(e) ? rh(e) : hl(e.parent) : null, gl = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => hl(e.parent),
	$root: (e) => hl(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => __VUE_OPTIONS_API__ ? su(e) : e.type,
	$forceUpdate: (e) => e.f ||= () => {
		io(e.update);
	},
	$nextTick: (e) => e.n ||= no.bind(e.proxy),
	$watch: (e) => __VUE_OPTIONS_API__ ? _s.bind(e) : r
}), _l = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), eu = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (_l(i, n)) return s[n] = 1, i[n];
			else if (__VUE_OPTIONS_API__ && a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else (!__VUE_OPTIONS_API__ || nu) && (s[n] = 0);
		}
		let d = gl[n], f, p;
		if (d) return n === "$attrs" && I(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return _l(a, n) ? (a[n] = r, !0) : __VUE_OPTIONS_API__ && i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || __VUE_OPTIONS_API__ && e !== t && c[0] !== "$" && u(e, c) || _l(n, c) || u(o, c) || u(i, c) || u(gl, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function tu(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var nu = !0;
function ru(e) {
	let t = su(e), n = e.proxy, i = e.ctx;
	nu = !1, t.beforeCreate && au(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: ee, renderTriggered: te, errorCaptured: E, serverPrefetch: ne, expose: D, inheritAttrs: re, components: ie, directives: O, filters: ae } = t;
	if (u && iu(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ ui(t));
	}
	if (nu = !0, o) for (let e in o) {
		let t = o[e], a = ih({
			get: h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r,
			set: !h(t) && h(t.set) ? t.set.bind(n) : r
		});
		Object.defineProperty(i, e, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		});
	}
	if (c) for (let e in c) ou(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			us(t, e[t]);
		});
	}
	f && au(f, e, "c");
	function k(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (k(il, p), k(al, m), k(ol, g), k(sl, _), k(gc, y), k(_c, b), k(pl, E), k(fl, ee), k(dl, te), k(cl, S), k(ll, w), k(ul, ne), d(D)) {
		if (D.length) {
			let t = e.exposed ||= {};
			D.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	T && e.render === r && (e.render = T), re != null && (e.inheritAttrs = re), ie && (e.components = ie), O && (e.directives = O), ne && lc(e);
}
function iu(e, t, n = r) {
	d(e) && (e = du(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? ds(r.from || n, r.default, !0) : ds(r.from || n) : ds(r), /* @__PURE__ */ V(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function au(e, t, n) {
	H(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function ou(e, t, n, r) {
	let i = r.includes(".") ? ec(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && hs(i, n);
	} else if (h(e)) hs(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => ou(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) && hs(i, r, e);
		}
	}
}
function su(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => cu(c, e, o, !0)), cu(c, t, o)), v(t) && a.set(t, c), c;
}
function cu(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && cu(e, a, n, !0), i && i.forEach((t) => cu(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = lu[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var lu = {
	data: uu,
	props: pu,
	emits: pu,
	methods: fu,
	computed: fu,
	beforeCreate: q,
	created: q,
	beforeMount: q,
	mounted: q,
	beforeUpdate: q,
	updated: q,
	beforeDestroy: q,
	beforeUnmount: q,
	destroyed: q,
	unmounted: q,
	activated: q,
	deactivated: q,
	errorCaptured: q,
	serverPrefetch: q,
	components: fu,
	directives: fu,
	watch: function(e, t) {
		if (!e) return t;
		if (!t) return e;
		let n = s(/* @__PURE__ */ Object.create(null), e);
		for (let r in t) n[r] = q(e[r], t[r]);
		return n;
	},
	provide: uu,
	inject: function(e, t) {
		return fu(du(e), du(t));
	}
};
function uu(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function du(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function q(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function fu(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function pu(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), tu(e), tu(t ?? {})) : t;
}
function mu() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var hu = 0;
function gu(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = mu(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: hu++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: oh,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) && (a.add(e), e(l, ...t))), l;
			},
			mixin(e) {
				return __VUE_OPTIONS_API__ && (i.mixins.includes(e) || i.mixins.push(e)), l;
			},
			component(e, t) {
				return t ? (i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (!c) {
					let u = l._ceVNode || Z(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, __VUE_PROD_DEVTOOLS__ && (l._instance = u.component, function(e, t) {
						_o("app:init", e, t, {
							Fragment: Y,
							Text: ap,
							Comment: X,
							Static: op
						});
					}(l, oh)), rh(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (H(o, l._instance, 16), e(null, l._container), __VUE_PROD_DEVTOOLS__ && (l._instance = null, function(e) {
					_o("app:unmount", e);
				}(l)), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = _u;
				_u = l;
				try {
					return e();
				} finally {
					_u = t;
				}
			}
		};
		return l;
	};
}
var _u = null, ed = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${E(t)}Modifiers`] || e[`${D(t)}Modifiers`];
function td(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && ed(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(oe))), __VUE_PROD_DEVTOOLS__ && function(e, t, n) {
		_o("component:emit", e.appContext.app, e, t, n);
	}(e, n, a);
	let c, l = i[c = ie(n)] || i[c = ie(E(n))];
	!l && o && (l = i[c = ie(D(n))]), l && H(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, H(u, e, 6, a);
	}
}
var nd = /* @__PURE__ */ new WeakMap();
function rd(e, t, n = !1) {
	let r = __VUE_OPTIONS_API__ && n ? nd : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (__VUE_OPTIONS_API__ && !h(e)) {
		let r = (e) => {
			let n = rd(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function id(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, D(t)) || u(e, t));
}
function ad(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = ss(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = tm(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = tm(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : sd(c);
		}
	} catch (t) {
		sp.length = 0, ma(t, e, 1), v = Z(X);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = cd(y, a)), b = _p(b, y, !1, !0));
	}
	return n.dirs && (b = _p(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && oc(nc(b.type) && ac(b) || b, n.transition), v = b, ss(_), v;
}
function od(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (fp(r)) {
			if (r.type !== X || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var sd = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, cd = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function ld(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? ud(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (dd(o, r, n) && !id(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || ud(r, o, l) : !!o;
	return !1;
}
function ud(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || dd(t, e, a) && !id(n, a)) return !0;
	}
	return !1;
}
function dd(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !rt(r, i) : r !== i;
}
function fd({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var pd = {}, md = () => Object.create(pd), hd = (e) => Object.getPrototypeOf(e) === pd;
function gd(e, t, n, r = !1) {
	let i = {}, a = md();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), ef(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ function(e) {
		return fi(e, !1, pr, ri, oi);
	}(i) : e.type.props ? i : a, e.attrs = a;
}
function _d(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ z(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (id(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = E(o);
						i[t] = tf(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		ef(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = D(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = tf(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && fn(e.attrs, "set", "");
}
function ef(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = E(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : id(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ z(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = tf(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function tf(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = fm(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === D(n)) && (r = !0));
	}
	return r;
}
var nf = /* @__PURE__ */ new WeakMap();
function rf(e, r, i = !1) {
	let a = __VUE_OPTIONS_API__ && i ? nf : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (__VUE_OPTIONS_API__ && !h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = rf(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = E(c[e]);
		af(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = E(e);
		if (af(t)) {
			let n = c[e], r = l[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
			if (d(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = h(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = h(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
		}
	}
	let m = [l, f];
	return v(e) && a.set(e, m), m;
}
function af(e) {
	return e[0] !== "$" && !T(e);
}
var of = (e) => e === "_" || e === "_ctx" || e === "$stable", sf = (e) => d(e) ? e.map(tm) : [tm(e)], cf = (e, t, n) => {
	if (t._n) return t;
	let r = cs((...e) => sf(t(...e)), n);
	return r._c = !1, r;
}, lf = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (of(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = cf(n, i, r);
		else if (i != null) {
			let e = sf(i);
			t[n] = () => e;
		}
	}
}, uf = (e, t) => {
	let n = sf(t);
	e.slots.default = () => n;
}, df = (e, t, n) => {
	for (let r in t) (n || !of(r)) && (e[r] = t[r]);
}, ff = (e, t, n) => {
	let r = e.slots = md();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (df(r, t, n), n && k(r, "_", e, !0)) : lf(t, r);
	} else t && uf(e, t);
}, pf = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : df(a, n, r) : (o = !n.$stable, lf(n, a)), s = n;
	} else n && (uf(e, n), s = { default: 1 });
	if (o) for (let e in a) !of(e) && s[e] == null && delete a[e];
}, J = function(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : oo(e);
};
function mf(e, i) {
	typeof __VUE_OPTIONS_API__ != "boolean" && (ce().__VUE_OPTIONS_API__ = !0), typeof __VUE_PROD_DEVTOOLS__ != "boolean" && (ce().__VUE_PROD_DEVTOOLS__ = !1), typeof __VUE_PROD_HYDRATION_MISMATCH_DETAILS__ != "boolean" && (ce().__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ = !1);
	let a = ce();
	a.__VUE__ = !0, __VUE_PROD_DEVTOOLS__ && es(a.__VUE_DEVTOOLS_GLOBAL_HOOK__, a);
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !pp(e, t) && (i = tt(e), A(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case ap:
				y(e, t, r, i);
				break;
			case X:
				b(e, t, r, i);
				break;
			case op:
				e ?? x(t, r, i, s);
				break;
			case Y:
				ie(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? w(e, t, r, i, a, o, s, c, l) : f & 6 ? O(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, rt);
		}
		d != null && a ? fc(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && fc(e.ref, null, o, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, w = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) ee(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), ne(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ee = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && E(e.children, d, null, r, i, hf(e, a), s, u), _ && ls(e, null, r, "created"), te(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && am(f, r, e);
		}
		__VUE_PROD_DEVTOOLS__ && (k(d, "__vnode", e, !0), k(d, "__vueParentComponent", r, !0)), _ && ls(e, null, r, "beforeMount");
		let v = function(e, t) {
			return (!e || e && !e.pendingBranch) && t && !t.persisted;
		}(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && J(() => {
			try {
				f && am(f, r, e), v && g.enter(d), _ && ls(e, null, r, "mounted");
			} finally {}
		}, i);
	}, te = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || ip(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				te(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, E = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? nm(e[l]) : tm(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, ne = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el;
		__VUE_PROD_DEVTOOLS__ && (l.__vnode = n);
		let { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && gf(r, !1), (g = h.onVnodeBeforeUpdate) && am(g, r, n, e), f && ls(n, e, r, "beforeUpdate"), r && gf(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? D(e.dynamicChildren, d, l, r, i, hf(n, a), o) : s || de(e, n, l, null, r, i, hf(n, a), o, !1), u > 0) {
			if (u & 16) re(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && re(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && J(() => {
			g && am(g, r, n, e), f && ls(n, e, r, "updated");
		}, i);
	}, D = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || rp(c), d = u && (c.type === Y || !pp(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, re = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !T(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (T(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, ie = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), E(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (D(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && _f(e, t, !0)) : de(e, t, n, f, i, a, s, c, l);
	}, O = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : oe(t, n, r, i, a, o, c) : se(e, t, c);
	}, oe = (e, t, n, r, i, a, o) => {
		let s = e.component = cm(e, r, i);
		if (hc(e) && (s.ctx.renderer = rt), gm(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, le, o, a), !e.el) {
				let r = s.subTree = Z(X);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else le(s, e, t, n, i, a, o);
	}, se = (e, t, n) => {
		let r = t.component = e.component;
		if (ld(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, ue(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, le = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = tp(e);
					if (n) {
						t && (t.el = c.el, ue(e, t, o)), n.asyncDep.then(() => {
							J(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				gf(e, !1), t ? (t.el = c.el, ue(e, t, o)) : t = c, n && ae(n), (d = t.props && t.props.onVnodeBeforeUpdate) && am(d, s, t, c), gf(e, !0);
				let f = ad(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), tt(p), e, i, a), t.el = f.el, u === null && fd(e, f.el), r && J(r, i), (d = t.props && t.props.onVnodeUpdated) && J(() => am(d, s, t, c), i), __VUE_PROD_DEVTOOLS__ && ns(e);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = mc(t);
				if (gf(e, !1), l && ae(l), !m && (o = c && c.onVnodeBeforeMount) && am(o, d, t), gf(e, !0), s && it) {
					let t = () => {
						e.subTree = ad(e), it(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = ad(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && J(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					J(() => am(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && mc(d.vnode) && d.vnode.shapeFlag & 256) && e.a && J(e.a, i), e.isMounted = !0, __VUE_PROD_DEVTOOLS__ && ts(e), t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new ot(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => io(u), gf(e, !0), l();
	}, ue = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, _d(e, t.props, r, n), pf(e, t.children, n), P(), so(e), F();
	}, de = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				pe(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				fe(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && et(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? pe(l, d, n, r, i, a, o, s, c) : et(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && E(d, n, r, i, a, o, s, c));
	}, fe = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? nm(t[p]) : tm(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? et(e, a, o, !0, !1, f) : E(t, r, i, a, o, s, c, l, f);
	}, pe = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? nm(t[u]) : tm(t[u]);
			if (pp(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? nm(t[p]) : tm(t[p]);
			if (pp(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? nm(t[u]) : tm(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) A(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? nm(t[u]) : tm(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u], i;
				if (y >= b) A(n, a, o, !0);
				else {
					if (n.key != null) i = g.get(n.key);
					else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && pp(n, t[_])) {
						i = _;
						break;
					}
					i === void 0 ? A(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
				}
			}
			let w = x ? ep(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || rp(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? me(n, r, p, 2) : _--);
			}
		}
	}, me = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) me(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, rt);
		else if (c === Y) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) me(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === op) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[rc] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), J(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[rc];
					a._isLeaving && a[rc](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, A = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (P(), fc(s, null, n, e, !0), F()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !mc(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && am(_, t, e), u & 6) _e(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && ls(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, rt, r) : l && !l.hasOnce && (a !== Y || d > 0 && d & 64) ? et(l, t, n, !1, !0) : (a === Y && d & 384 || !i && u & 16) && et(c, t, n), r && he(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && J(() => {
			_ && am(_, t, e), h && ls(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, he = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === Y;
		if (a && !i) {
			ge(n, r);
			return;
		}
		if (t === op) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? sc(e) : e, c = () => {
			a ? m(n) && ge(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, ge = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, _e = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		np(c), np(l), r && ae(r), i.stop(), a ? (a.flags |= 8, A(o, e, t, n)) : e.vnode.el && o && (o.transition = e.vnode.transition, A(o, e, t, n)), s && J(s, t), J(() => {
			e.isUnmounted = !0;
		}, t), __VUE_PROD_DEVTOOLS__ && is(e);
	}, et = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) A(e[o], t, n, r, i);
	}, tt = (e) => {
		if (e.shapeFlag & 6) return tt(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[tc];
		return n ? h(n) : t;
	}, nt = (e, t, n) => {
		uo(() => {
			e == null ? t._vnode && A(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : sm);
	}, rt = {
		p: v,
		um: A,
		m: me,
		r: he,
		mt: oe,
		mc: E,
		pc: de,
		pbc: D,
		n: tt,
		o: e
	}, j, it;
	return i && ([j, it] = i(rt)), {
		render: nt,
		hydrate: j,
		createApp: gu(nt, j)
	};
}
function hf({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function gf({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function _f(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = nm(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && _f(t, a)), a.type === ap && (a.patchFlag === -1 && (a = i[e] = nm(a)), a.el = t.el), a.type === X && !a.el && (a.el = t.el);
	}
}
function ep(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function tp(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : tp(t);
}
function np(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function rp(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? rp(t.subTree) : null;
}
var ip = (e) => e.__isSuspense, Y = /* @__PURE__ */ Symbol.for("v-fgt"), ap = /* @__PURE__ */ Symbol.for("v-txt"), X = /* @__PURE__ */ Symbol.for("v-cmt"), op = /* @__PURE__ */ Symbol.for("v-stc"), sp = [], cp = null;
function lp() {
	sp.pop(), cp = sp[sp.length - 1] || null;
}
var up = 1;
function dp(e, t = !1) {
	up += e, e < 0 && cp && t && (cp.hasOnce = !0);
}
function fp(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function pp(e, t) {
	return e.type === t.type && e.key === t.key;
}
var mp = ({ key: e }) => e ?? null, hp = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ V(e) || h(e) ? {
	i: K,
	r: e,
	k: t,
	f: !!n
} : e);
function gp(e, t = null, n = null, r = 0, i = null, a = e === Y ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && mp(t),
		ref: t && hp(t),
		scopeId: os,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: K
	};
	return s ? (rm(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), up > 0 && !o && cp && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && cp.push(c), c;
}
var Z = function(e, t = null, n = null, r = 0, i = null, a = !1) {
	var o;
	if (e && e !== ml || (e = X), fp(e)) {
		let r = _p(e, t, !0);
		return n && rm(r, n), up > 0 && !a && cp && (r.shapeFlag & 6 ? cp[cp.indexOf(e)] = r : cp.push(r)), r.patchFlag = -2, r;
	}
	if (o = e, h(o) && "__vccOpts" in o && (e = e.__vccOpts), t) {
		t = function(e) {
			return e ? /* @__PURE__ */ hi(e) || hd(e) ? s({}, e) : e : null;
		}(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = me(e)), v(n) && (/* @__PURE__ */ hi(n) && !d(n) && (n = s({}, n)), t.style = le(n));
	}
	let c = g(e) ? 1 : ip(e) ? 128 : nc(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return gp(e, t, n, r, i, c, a, !0);
};
function _p(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? im(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && mp(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(hp(t)) : [a, hp(t)] : hp(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== Y ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && _p(e.ssContent),
		ssFallback: e.ssFallback && _p(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && oc(u, c.clone(u)), u;
}
function em(e = " ", t = 0) {
	return Z(ap, null, e, t);
}
function tm(e) {
	return e == null || typeof e == "boolean" ? Z(X) : d(e) ? Z(Y, null, e.slice()) : fp(e) ? nm(e) : Z(ap, null, String(e));
}
function nm(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : _p(e);
}
function rm(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), rm(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !hd(t) ? t._ctx = K : r === 3 && K && (K.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			rm(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: K
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [em(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function im(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = me([t.class, r.class]));
		else if (e === "style") t.style = le([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function am(e, t, n, r = null) {
	H(e, t, 7, [n, r]);
}
var om = mu(), sm = 0;
function cm(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || om, o = {
		uid: sm++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new it(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: rf(i, a),
		emitsOptions: rd(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = td.bind(null, o), e.ce && e.ce(o), o;
}
var Q = null, lm = () => Q || K, um, dm;
{
	let e = ce(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	um = t("__VUE_INSTANCE_SETTERS__", (e) => Q = e), dm = t("__VUE_SSR_SETTERS__", (e) => hm = e);
}
var fm = (e) => {
	let t = Q;
	return um(e), e.scope.on(), () => {
		e.scope.off(), um(t);
	};
}, pm = () => {
	Q && Q.scope.off(), um(null);
};
function mm(e) {
	return e.vnode.shapeFlag & 4;
}
var hm = !1;
function gm(e, t = !1, n = !1) {
	t && dm(t);
	let { props: r, children: i } = e.vnode, a = mm(e);
	gd(e, r, a, t), ff(e, i, n || t);
	let o = a ? _m(e, t) : void 0;
	return t && dm(!1), o;
}
function _m(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, eu);
	let { setup: r } = n;
	if (r) {
		P();
		let n = e.setupContext = r.length > 1 ? function(e) {
			return {
				attrs: new Proxy(e.attrs, nh),
				slots: e.slots,
				emit: e.emit,
				expose: (t) => {
					e.exposed = t || {};
				}
			};
		}(e) : null, i = fm(e), a = pa(r, e, 0, [e.props, n]), o = y(a);
		if (F(), i(), (o || e.sp) && !mc(e) && lc(e), o) {
			if (a.then(pm, pm), t) return a.then((n) => {
				dm(!0);
				try {
					eh(e, n, t);
				} finally {
					dm(!1);
				}
			}).catch((t) => {
				ma(t, e, 0);
			});
			e.asyncDep = a;
		} else eh(e, a, t);
	} else th(e, t);
}
function eh(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (__VUE_PROD_DEVTOOLS__ && (e.devtoolsRawSetupState = t), e.setupState = ia(t)), th(e, n);
}
function th(e, t, n) {
	let i = e.type;
	if (e.render ||= i.render || r, __VUE_OPTIONS_API__) {
		let t = fm(e);
		P();
		try {
			ru(e);
		} finally {
			F(), t();
		}
	}
}
var nh = { get(e, t) {
	return I(e, "get", ""), e[t];
} };
function rh(e) {
	var t;
	return e.exposed ? e.exposeProxy ||= new Proxy(ia((t = e.exposed, !u(t, "__v_skip") && Object.isExtensible(t) && k(t, "__v_skip", !0), t)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in gl) return gl[n](e);
		},
		has(e, t) {
			return t in e || t in gl;
		}
	}) : e.proxy;
}
var ih = (e, t) => /* @__PURE__ */ oa(e, t, hm);
function ah(e, t, n) {
	try {
		dp(-1);
		let r = arguments.length;
		return r === 2 ? v(t) && !d(t) ? fp(t) ? Z(e, null, [t]) : Z(e, t) : Z(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && fp(n) && (n = [n]), Z(e, t, n));
	} finally {
		dp(1);
	}
}
var oh = "3.5.44", sh = void 0, ch = typeof window < "u" && window.trustedTypes;
if (ch) try {
	sh = /* @__PURE__ */ ch.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var lh = sh ? (e) => sh.createHTML(e) : (e) => e, uh = "http://www.w3.org/2000/svg", dh = "http://www.w3.org/1998/Math/MathML", fh = typeof document < "u" ? document : null, ph = fh && /* @__PURE__ */ fh.createElement("template"), mh = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? fh.createElementNS(uh, e) : t === "mathml" ? fh.createElementNS(dh, e) : n ? fh.createElement(e, { is: n }) : fh.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => fh.createTextNode(e),
	createComment: (e) => fh.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => fh.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			ph.innerHTML = lh(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = ph.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, hh = /* @__PURE__ */ Symbol("_vtc"), gh = /* @__PURE__ */ Symbol("_vod"), _h = /* @__PURE__ */ Symbol("_vsh"), eg = /* @__PURE__ */ Symbol(""), tg = /(?:^|;)\s*display\s*:/;
function ng(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? ig(r, t, "");
			}
			else for (let e in t) n[e] ?? ig(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? ig(r, i, "") : cg(e, i, !g(t) && t ? t[i] : void 0, o) || ig(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[eg];
			e && (n += ";" + e), r.cssText = n, a = tg.test(n);
		}
	} else t && e.removeAttribute("style");
	gh in e && (i && t === n || (e[gh] = a ? r.display : ""), e[_h] && (r.display = "none"));
}
var rg = /\s*!important$/;
function ig(e, t, n) {
	if (d(n)) n.forEach((n) => ig(e, t, n));
	else if (n ??= "", t.startsWith("--")) rg.test(n) ? e.setProperty(t, n.replace(rg, ""), "important") : e.setProperty(t, n);
	else {
		let r = sg(e, t);
		rg.test(n) ? e.setProperty(D(r), n.replace(rg, ""), "important") : e[r] = n;
	}
}
var ag = [
	"Webkit",
	"Moz",
	"ms"
], og = {};
function sg(e, t) {
	let n = og[t];
	if (n) return n;
	let r = E(t);
	if (r !== "filter" && r in e) return og[t] = r;
	r = re(r);
	for (let n = 0; n < ag.length; n++) {
		let i = ag[n] + r;
		if (i in e) return og[t] = i;
	}
	return t;
}
function cg(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var lg = "http://www.w3.org/1999/xlink";
function ug(e, t, n, r, i, a = he(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(lg, t.slice(6, t.length)) : e.setAttributeNS(lg, t, n) : n == null || a && !ge(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function dg(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? lh(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = ge(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
var fg = /* @__PURE__ */ Symbol("_vei");
function pg(e, t, n, r, i = null) {
	let a = e[fg] || (e[fg] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = gg(t);
		r ? function(e, t, n, r) {
			e.addEventListener(t, n, r);
		}(e, n, a[t] = n_(r, i), s) : o && (function(e, t, n, r) {
			e.removeEventListener(t, n, r);
		}(e, n, o, s), a[t] = void 0);
	}
}
var mg = /(Once|Passive|Capture)$/, hg = /^on:?(?:Once|Passive|Capture)$/;
function gg(e) {
	let t, n;
	for (; (n = e.match(mg)) && !hg.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : D(e.slice(2)), t];
}
var _g = 0, e_ = /* @__PURE__ */ Promise.resolve(), t_ = () => _g ||= (e_.then(() => _g = 0), Date.now());
function n_(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (d(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && H(e, t, 5, a);
			}
		} else H(r, t, 5, [e]);
	};
	return n.value = e, n.attached = t_(), n;
}
var r_ = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123;
function i_(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && r_(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return r_(t) && g(n) ? !1 : t in e;
}
function a_(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = E(t);
	return Array.isArray(n) ? n.some((e) => E(e) === r) : Object.keys(n).some((e) => E(e) === r);
}
var o_ = /* @__PURE__ */ s({ patchProp: (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? function(e, t, n) {
		let r = e[hh];
		r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
	}(e, r, c) : t === "style" ? ng(e, n, r) : a(t) ? o(t) || pg(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : i_(e, t, r, c)) ? (dg(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || ug(e, t, r, c, s, t !== "value")) : e._isVueCE && (a_(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? dg(e, E(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), ug(e, t, r, c));
} }, mh), s_, c_ = ((...e) => {
	let t = (s_ ||= function(e) {
		return mf(e);
	}(o_)).createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = g(e) ? document.querySelector(e) : e;
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, l_(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function l_(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function u_(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = u_(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function d_() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = u_(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/@floating-ui+utils@0.2.12/node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var f_ = Math.min, p_ = Math.max, m_ = Math.round, h_ = Math.floor, g_ = (e) => ({
	x: e,
	y: e
}), __ = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function e1(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function t1(e) {
	return e.split("-")[0];
}
function n1(e) {
	return e.split("-")[1];
}
function r1(e) {
	return e === "x" ? "y" : "x";
}
function i1(e) {
	return e === "y" ? "height" : "width";
}
function a1(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function o1(e) {
	return r1(a1(e));
}
function s1(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var c1 = ["left", "right"], l1 = ["right", "left"], u1 = ["top", "bottom"], d1 = ["bottom", "top"];
function f1(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? l1 : c1 : t ? c1 : l1;
		case "left":
		case "right": return t ? u1 : d1;
		default: return [];
	}
}
function p1(e) {
	let t = t1(e);
	return __[t] + e.slice(t.length);
}
function m1(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
// node_modules/.pnpm/@floating-ui+core@1.8.0/node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function h1(e, t, n) {
	let { reference: r, floating: i } = e, a = a1(t), o = o1(t), s = i1(o), c = t1(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	let m = n1(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function g1(e, t) {
	var n, r;
	t === void 0 && (t = {});
	let { x: i, y: a, platform: o, rects: s, elements: c, strategy: l } = e, { boundary: u = "clippingAncestors", rootBoundary: d = "viewport", elementContext: f = "floating", altBoundary: p = !1, padding: m = 0 } = e1(t, e), h = typeof (r = m) == "number" ? {
		top: r,
		right: r,
		bottom: r,
		left: r
	} : (n = r, {
		top: n.top ?? 0,
		right: n.right ?? 0,
		bottom: n.bottom ?? 0,
		left: n.left ?? 0
	}), g = c[p ? f === "floating" ? "reference" : "floating" : f], _ = m1(await o.getClippingRect({
		element: await (o.isElement == null ? void 0 : o.isElement(g)) ?? !0 ? g : g.contextElement || await (o.getDocumentElement == null ? void 0 : o.getDocumentElement(c.floating)),
		boundary: u,
		rootBoundary: d,
		strategy: l
	})), v = f === "floating" ? {
		x: i,
		y: a,
		width: s.floating.width,
		height: s.floating.height
	} : s.reference, y = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(c.floating)), b = await (o.isElement == null ? void 0 : o.isElement(y)) && await (o.getScale == null ? void 0 : o.getScale(y)) || {
		x: 1,
		y: 1
	}, x = m1(o.convertOffsetParentRelativeRectToViewportRelativeRect ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: c,
		rect: v,
		offsetParent: y,
		strategy: l
	}) : v);
	return {
		top: (_.top - x.top + h.top) / b.y,
		bottom: (x.bottom - _.bottom + h.bottom) / b.y,
		left: (_.left - x.left + h.left) / b.x,
		right: (x.right - _.right + h.right) / b.x
	};
}
var _1 = 50, e0 = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: g1
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = h1(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < _1 && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = h1(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, t0 = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n, r, i;
			let { placement: a, middlewareData: o, rects: s, initialPlacement: c, platform: l, elements: u } = t, { mainAxis: d = !0, crossAxis: f = !0, fallbackPlacements: p, fallbackStrategy: m = "bestFit", fallbackAxisSideDirection: h = "none", flipAlignment: g = !0, ..._ } = e1(e, t);
			if ((i = o.arrow) != null && i.alignmentOffset) return {};
			let v = t1(a), y = a1(c), b = t1(c) === c, x = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)), S = p || (b || !g ? [p1(c)] : (n = c, r = p1(n), [
				s1(n),
				r,
				s1(r)
			])), C = h !== "none";
			!p && C && S.push(...function(e, t, n, r) {
				let i = n1(e), a = f1(t1(e), n === "start", r);
				return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(s1)))), a;
			}(c, g, h, x));
			let w = [c, ...S], T = await l.detectOverflow(t, _), ee = [], te = o.flip?.overflows || [];
			if (d && ee.push(T[v]), f) {
				let e = function(e, t, n) {
					n === void 0 && (n = !1);
					let r = n1(e), i = o1(e), a = i1(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
					return t.reference[a] > t.floating[a] && (o = p1(o)), [o, p1(o)];
				}(a, s, x);
				ee.push(T[e[0]], T[e[1]]);
			}
			if (te = [...te, {
				placement: a,
				overflows: ee
			}], !ee.every((e) => e <= 0)) {
				let e = (o.flip?.index || 0) + 1, t = w[e];
				if (t && (f !== "alignment" || y === a1(t) || te.every((e) => a1(e.placement) !== y || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: te
					},
					reset: { placement: t }
				};
				let n = te.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (m) {
					case "bestFit": {
						let e = te.filter((e) => {
							if (C) {
								let t = a1(e.placement);
								return t === y || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement": n = c;
				}
				if (a !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, n0 = /*#__PURE__*/ new Set(["left", "top"]);
async function r0(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = t1(n), s = n1(n), c = a1(n) === "y", l = n0.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = e1(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var i0 = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await r0(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, a0 = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = e1(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = a1(i), p = r1(f), m = u[p], h = u[f], g = (e, t) => function(e, t, n) {
				return p_(e, f_(t, n));
			}(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
			o && (m = g(p, m)), s && (h = g(f, h));
			let _ = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				..._,
				data: {
					x: _.x - n,
					y: _.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
};
// node_modules/.pnpm/@floating-ui+utils@0.2.12/node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function o0() {
	return typeof window < "u";
}
function s0(e) {
	return l0(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function $(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function c0(e) {
	return ((l0(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function l0(e) {
	return o0() ? e instanceof Node || e instanceof $(e).Node : !1;
}
function u0(e) {
	return o0() ? e instanceof Element || e instanceof $(e).Element : !1;
}
function d0(e) {
	return o0() ? e instanceof HTMLElement || e instanceof $(e).HTMLElement : !1;
}
function f0(e) {
	return !o0() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof $(e).ShadowRoot;
}
function p0(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = ov(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function m0(e) {
	return /^(table|td|th)$/.test(s0(e));
}
function h0(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var g0 = /transform|translate|scale|rotate|perspective|filter/, _0 = /paint|layout|strict|content/, ev = (e) => !!e && e !== "none", tv;
function nv(e) {
	let t = u0(e) ? ov(e) : e;
	return ev(t.transform) || ev(t.translate) || ev(t.scale) || ev(t.rotate) || ev(t.perspective) || !iv() && (ev(t.backdropFilter) || ev(t.filter)) || g0.test(t.willChange || "") || _0.test(t.contain || "");
}
function rv(e) {
	let t = cv(e);
	for (; d0(t) && !av(t);) {
		if (nv(t)) return t;
		if (h0(t)) return null;
		t = cv(t);
	}
	return null;
}
function iv() {
	return tv ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
}
function av(e) {
	return /^(html|body|#document)$/.test(s0(e));
}
function ov(e) {
	return $(e).getComputedStyle(e);
}
function sv(e) {
	return u0(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function cv(e) {
	if (s0(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || f0(e) && e.host || c0(e);
	return f0(t) ? t.host : t;
}
function lv(e) {
	let t = cv(e);
	return av(t) ? (e.ownerDocument || e).body : d0(t) && p0(t) ? t : lv(t);
}
function uv(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = lv(e), i = r === e.ownerDocument?.body, a = $(r);
	if (i) {
		let e = dv(a);
		return t.concat(a, a.visualViewport || [], p0(r) ? r : [], e && n ? uv(e) : []);
	}
	return t.concat(r, uv(r, [], n));
}
function dv(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// node_modules/.pnpm/@floating-ui+dom@1.8.0/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function fv(e) {
	let t = ov(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = d0(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = m_(n) !== a || m_(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function pv(e) {
	return u0(e) ? e : e.contextElement;
}
function mv(e) {
	let t = pv(e);
	if (!d0(t)) return g_(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = fv(t), o = (a ? m_(n.width) : n.width) / r, s = (a ? m_(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var hv = /*#__PURE__*/ g_(0);
function gv(e) {
	let t = $(e);
	return !iv() || !t.visualViewport ? hv : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function _v(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = pv(e), o = g_(1);
	t && (r ? u0(r) && (o = mv(r)) : o = mv(e));
	let s = function(e, t, n) {
		return t === void 0 && (t = !1), !!n && t && n === $(e);
	}(a, n, r) ? gv(a) : g_(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = $(a), t = u0(r) ? $(r) : r, n = e, i = dv(n);
		for (; i && t !== n;) {
			let e = mv(i), t = i.getBoundingClientRect(), r = ov(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = $(i), i = dv(n);
		}
	}
	return m1({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function ey(e, t) {
	let n = sv(e).scrollLeft;
	return t ? t.left + n : _v(c0(e)).left + n;
}
function ty(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - ey(e, n),
		y: n.top + t.scrollTop
	};
}
function ny(e) {
	let t = sv(e), n = e.ownerDocument.body, r = p_(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = p_(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + ey(e), o = -t.scrollTop;
	return ov(n).direction === "rtl" && (a += p_(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var ry = 25;
function iy(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = $(e), a = c0(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !iv() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (ey(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= ry && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function ay(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = iy(e, n, t);
	else if (t === "document") r = ny(c0(e));
	else if (u0(t)) r = function(e, t) {
		let n = _v(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = mv(e);
		return {
			width: e.clientWidth * a.x,
			height: e.clientHeight * a.y,
			x: i * a.x,
			y: r * a.y
		};
	}(t, n);
	else {
		let n = gv(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return m1(r);
}
function oy(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = uv(e, [], !1).filter((e) => u0(e) && s0(e) !== "body"), i = null, a = ov(e).position === "fixed", o = a ? cv(e) : e;
	for (; u0(o) && !av(o);) {
		let e = ov(o), t = nv(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = cv(o);
	}
	return t.set(e, r), r;
}
function sy(e, t, n) {
	let r = d0(t), i = c0(t), a = n === "fixed", o = _v(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = g_(0);
	if ((r || !a) && ((s0(t) !== "body" || p0(i)) && (s = sv(t)), r)) {
		let e = _v(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = ey(i));
	let l = i && !r && !a ? ty(i, s) : g_(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function cy(e) {
	return ov(e).position === "static";
}
function ly(e, t) {
	if (!d0(e) || ov(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return c0(e) === n && (n = n.ownerDocument.body), n;
}
function uy(e, t) {
	let n = $(e);
	if (h0(e)) return n;
	if (!d0(e)) {
		let t = cv(e);
		for (; t && !av(t);) {
			if (u0(t) && !cy(t)) return t;
			t = cv(t);
		}
		return n;
	}
	let r = ly(e, t);
	for (; r && m0(r) && cy(r);) r = ly(r, t);
	return r && av(r) && cy(r) && !nv(r) ? n : r || rv(e) || n;
}
var dy = {
	convertOffsetParentRelativeRectToViewportRelativeRect: function(e) {
		let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = c0(r), s = t ? h0(t.floating) : !1;
		if (r === o || s && a) return n;
		let c = {
			scrollLeft: 0,
			scrollTop: 0
		}, l = g_(1), u = g_(0), d = d0(r);
		if ((d || !a) && ((s0(r) !== "body" || p0(o)) && (c = sv(r)), d)) {
			let e = _v(r);
			l = mv(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
		}
		let f = o && !d && !a ? ty(o, c) : g_(0);
		return {
			width: n.width * l.x,
			height: n.height * l.y,
			x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
			y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
		};
	},
	getDocumentElement: c0,
	getClippingRect: function(e) {
		let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? h0(t) ? [] : oy(t, this._c) : [].concat(n), r], o = ay(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
		for (let e = 1; e < a.length; e++) {
			let n = ay(t, a[e], i);
			s = p_(n.top, s), c = f_(n.right, c), l = f_(n.bottom, l), u = p_(n.left, u);
		}
		return {
			width: c - u,
			height: l - s,
			x: u,
			y: s
		};
	},
	getOffsetParent: uy,
	getElementRects: async function(e) {
		let t = this.getOffsetParent || uy, n = await (0, this.getDimensions)(e.floating);
		return {
			reference: sy(e.reference, await t(e.floating), e.strategy),
			floating: {
				x: 0,
				y: 0,
				width: n.width,
				height: n.height
			}
		};
	},
	getClientRects: function(e) {
		return e.getClientRects ? Array.from(e.getClientRects()) : [];
	},
	getDimensions: function(e) {
		let { width: t, height: n } = fv(e);
		return {
			width: t,
			height: n
		};
	},
	getScale: mv,
	isElement: u0,
	isRTL: function(e) {
		return ov(e).direction === "rtl";
	}
};
function fy(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function py(e, t, n) {
	let r = null, i, a = c0(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = h_(d), h = h_(a.clientWidth - (u + f)), g = h_(a.clientHeight - (d + p)), _ = h_(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: p_(0, f_(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!fy(l, e.getBoundingClientRect())) return s();
			if (n !== c) {
				if (!y) return s();
				n ? s(!1, n) : i = setTimeout(() => {
					s(!1, 1e-7);
				}, 1e3);
			}
			y = !1;
		}
		try {
			r = new IntersectionObserver(b, {
				...v,
				root: a.ownerDocument
			});
		} catch {
			r = new IntersectionObserver(b, v);
		}
		r.observe(e);
	}
	let c = $(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function my(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = pv(e), u = i || a ? [...l ? uv(l) : [], ...t ? uv(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? py(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? _v(e) : null;
	c && g();
	function g() {
		let t = _v(e);
		h && !fy(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var hy = i0, gy = a0, _y = t0, e2 = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...dy,
		...i.platform,
		_c: r
	};
	return e0(e, t, {
		...i,
		platform: a
	});
};
export { _i as _, gy as a, Y as c, ah as d, no as f, ms as g, hs as h, hy as i, ih as l, ll as m, e2 as n, d_ as o, al as p, _y as r, c_ as s, my as t, cc as u, ea as v };
