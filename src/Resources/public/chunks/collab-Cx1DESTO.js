import { B as e, E as t, L as n, Mt as r, N as i, R as a, Rt as o, dn as s, ft as c, g as l, gt as u, ht as d, i as f, k as ee, mn as p, mt as m, un as te, v as ne, vn as re, yt as ie } from "./lib-DjsgQUR_.js";
import { n as h, r as g, t as ae } from "./keys-BSv2pKhN.js";
// node_modules/.pnpm/lib0@0.2.119/node_modules/lib0/map.js
var _ = () => /* @__PURE__ */ new Map(), oe = (e) => {
	let t = _();
	return e.forEach((e, n) => {
		t.set(n, e);
	}), t;
}, v = (e, t, n) => {
	let r = e.get(t);
	return r === void 0 && e.set(t, r = n()), r;
}, se = (e, t) => {
	let n = [];
	for (let [r, i] of e) n.push(t(i, r));
	return n;
}, ce = (e, t) => {
	for (let [n, r] of e) if (t(r, n)) return !0;
	return !1;
}, le = () => /* @__PURE__ */ new Set(), ue = (e) => e[e.length - 1], de = (e, t) => {
	for (let n = 0; n < t.length; n++) e.push(t[n]);
}, y = Array.from, fe = (e, t) => {
	for (let n = 0; n < e.length; n++) if (!t(e[n], n, e)) return !1;
	return !0;
}, pe = (e, t) => {
	for (let n = 0; n < e.length; n++) if (t(e[n], n, e)) return !0;
	return !1;
}, me = (e, t) => {
	let n = Array(e);
	for (let r = 0; r < e; r++) n[r] = t(r, n);
	return n;
}, he = Array.isArray, ge = class {
	constructor() {
		this._observers = _();
	}
	on(e, t) {
		return v(this._observers, e, le).add(t), t;
	}
	once(e, t) {
		let n = (...r) => {
			this.off(e, n), t(...r);
		};
		this.on(e, n);
	}
	off(e, t) {
		let n = this._observers.get(e);
		n !== void 0 && (n.delete(t), n.size === 0 && this._observers.delete(e));
	}
	emit(e, t) {
		return y((this._observers.get(e) || _()).values()).forEach((e) => e(...t));
	}
	destroy() {
		this._observers = _();
	}
}, _e = class {
	constructor() {
		this._observers = _();
	}
	on(e, t) {
		v(this._observers, e, le).add(t);
	}
	once(e, t) {
		let n = (...r) => {
			this.off(e, n), t(...r);
		};
		this.on(e, n);
	}
	off(e, t) {
		let n = this._observers.get(e);
		n !== void 0 && (n.delete(t), n.size === 0 && this._observers.delete(e));
	}
	emit(e, t) {
		return y((this._observers.get(e) || _()).values()).forEach((e) => e(...t));
	}
	destroy() {
		this._observers = _();
	}
}, b = Math.floor, et = Math.abs, x = (e, t) => e < t ? e : t, S = (e, t) => e > t ? e : t, tt = (e) => e === 0 ? 1 / e < 0 : e < 0, nt = 1 << 29, rt = 2 ** 53 - 1, it = -(2 ** 53 - 1), at = Number.isInteger || ((e) => typeof e == "number" && isFinite(e) && b(e) === e), ot = String.fromCharCode;
ot(65535);
var st = (e) => e.toLowerCase(), ct = /^\s*/g, lt = (e) => e.replace(ct, ""), ut = /([A-Z])/g, dt = (e, t) => lt(e.replace(ut, (e) => `${t}${st(e)}`)), ft = (e) => {
	let t = unescape(encodeURIComponent(e)), n = t.length, r = new Uint8Array(n);
	for (let e = 0; e < n; e++) r[e] = t.codePointAt(e);
	return r;
}, pt = typeof TextEncoder < "u" ? new TextEncoder() : null, mt = pt ? (e) => pt.encode(e) : ft, ht = typeof TextDecoder > "u" ? null : new TextDecoder("utf-8", {
	fatal: !0,
	ignoreBOM: !0
});
/* c8 ignore start */
ht && ht.decode(/* @__PURE__ */ new Uint8Array()).length === 1 && 
/* c8 ignore next */
(ht = null);
var gt = (e, t) => me(t, () => e).join(""), _t = class {
	constructor() {
		this.cpos = 0, this.cbuf = /* @__PURE__ */ new Uint8Array(100), this.bufs = [];
	}
}, en = () => new _t(), tn = (e) => {
	let t = en();
	return e(t), C(t);
}, nn = (e) => {
	let t = e.cpos;
	for (let n = 0; n < e.bufs.length; n++) t += e.bufs[n].length;
	return t;
}, C = (e) => {
	let t = new Uint8Array(nn(e)), n = 0;
	for (let r = 0; r < e.bufs.length; r++) {
		let i = e.bufs[r];
		t.set(i, n), n += i.length;
	}
	return t.set(new Uint8Array(e.cbuf.buffer, 0, e.cpos), n), t;
}, rn = (e, t) => {
	let n = e.cbuf.length;
	n - e.cpos < t && (e.bufs.push(new Uint8Array(e.cbuf.buffer, 0, e.cpos)), e.cbuf = new Uint8Array(S(n, t) * 2), e.cpos = 0);
}, w = (e, t) => {
	let n = e.cbuf.length;
	e.cpos === n && (e.bufs.push(e.cbuf), e.cbuf = new Uint8Array(n * 2), e.cpos = 0), e.cbuf[e.cpos++] = t;
}, an = w, T = (e, t) => {
	for (; t > 127;) w(e, 128 | 127 & t), t = b(t / 128);
	w(e, 127 & t);
}, on = (e, t) => {
	let n = tt(t);
	for (n && (t = -t), w(e, (t > 63 ? 128 : 0) | (n ? 64 : 0) | 63 & t), t = b(t / 64); t > 0;) w(e, (t > 127 ? 128 : 0) | 127 & t), t = b(t / 128);
}, sn = /* @__PURE__ */ new Uint8Array(3e4), cn = sn.length / 3, ln = pt && pt.encodeInto ? (e, t) => {
	if (t.length < cn) {
		/* c8 ignore next */
		let n = pt.encodeInto(t, sn).written || 0;
		T(e, n);
		for (let t = 0; t < n; t++) w(e, sn[t]);
	} else E(e, mt(t));
} : (e, t) => {
	let n = unescape(encodeURIComponent(t)), r = n.length;
	T(e, r);
	for (let t = 0; t < r; t++) w(e, n.codePointAt(t));
}, un = (e, t) => {
	let n = e.cbuf.length, r = e.cpos, i = x(n - r, t.length), a = t.length - i;
	e.cbuf.set(t.subarray(0, i), r), e.cpos += i, a > 0 && (e.bufs.push(e.cbuf), e.cbuf = new Uint8Array(S(n * 2, a)), e.cbuf.set(t.subarray(i)), e.cpos = a);
}, E = (e, t) => {
	T(e, t.byteLength), un(e, t);
}, dn = (e, t) => {
	rn(e, t);
	let n = new DataView(e.cbuf.buffer, e.cpos, t);
	return e.cpos += t, n;
}, fn = (e, t) => dn(e, 4).setFloat32(0, t, !1), pn = (e, t) => dn(e, 8).setFloat64(0, t, !1), mn = (e, t) => dn(e, 8).setBigInt64(0, t, !1), hn = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(4)), gn = (e) => (hn.setFloat32(0, e), hn.getFloat32(0) === e), _n = (e, t) => {
	switch (typeof t) {
		case "string":
			w(e, 119), ln(e, t);
			break;
		case "number":
			at(t) && et(t) <= 0x7fffffff ? (w(e, 125), on(e, t)) : gn(t) ? (w(e, 124), fn(e, t)) : (w(e, 123), pn(e, t));
			break;
		case "bigint":
			w(e, 122), mn(e, t);
			break;
		case "object":
			if (t === null) w(e, 126);
			else if (he(t)) {
				w(e, 117), T(e, t.length);
				for (let n = 0; n < t.length; n++) _n(e, t[n]);
			} else if (t instanceof Uint8Array) w(e, 116), E(e, t);
			else {
				w(e, 118);
				let n = Object.keys(t);
				T(e, n.length);
				for (let r = 0; r < n.length; r++) {
					let i = n[r];
					ln(e, i), _n(e, t[i]);
				}
			}
			break;
		case "boolean":
			w(e, t ? 120 : 121);
			break;
		default: w(e, 127);
	}
}, er = class extends _t {
	constructor(e) {
		super(), this.w = e, this.s = null, this.count = 0;
	}
	write(e) {
		this.s === e ? this.count++ : (this.count > 0 && T(this, this.count - 1), this.count = 1, this.w(this, e), this.s = e);
	}
}, tr = (e) => {
	e.count > 0 && (on(e.encoder, e.count === 1 ? e.s : -e.s), e.count > 1 && T(e.encoder, e.count - 2));
}, nr = class {
	constructor() {
		this.encoder = new _t(), this.s = 0, this.count = 0;
	}
	write(e) {
		this.s === e ? this.count++ : (tr(this), this.count = 1, this.s = e);
	}
	toUint8Array() {
		return tr(this), C(this.encoder);
	}
}, rr = (e) => {
	if (e.count > 0) {
		let t = e.diff * 2 + (e.count === 1 ? 0 : 1);
		on(e.encoder, t), e.count > 1 && T(e.encoder, e.count - 2);
	}
}, ir = class {
	constructor() {
		this.encoder = new _t(), this.s = 0, this.count = 0, this.diff = 0;
	}
	write(e) {
		this.diff === e - this.s ? (this.s = e, this.count++) : (rr(this), this.count = 1, this.diff = e - this.s, this.s = e);
	}
	toUint8Array() {
		return rr(this), C(this.encoder);
	}
}, ar = class {
	constructor() {
		this.sarr = [], this.s = "", this.lensE = new nr();
	}
	write(e) {
		this.s += e, this.s.length > 19 && (this.sarr.push(this.s), this.s = ""), this.lensE.write(e.length);
	}
	toUint8Array() {
		let e = new _t();
		return this.sarr.push(this.s), this.s = "", ln(e, this.sarr.join("")), un(e, this.lensE.toUint8Array()), C(e);
	}
}, D = (e) => Error(e), O = () => {
	throw D("Method unimplemented");
}, k = () => {
	throw D("Unexpected case");
}, or = D("Unexpected end of array"), sr = D("Integer out of Range"), cr = (e, t, n) => {
	if (t < 0 || n < 0 || t + n > e.length) throw or;
	return new Uint8Array(e.buffer, e.byteOffset + t, n);
}, lr = (e, t, n) => {
	if (t < 0 || n < 0 || t + n > e.length) throw or;
	return new DataView(e.buffer, e.byteOffset + t, n);
}, ur = class {
	constructor(e) {
		this.arr = e, this.pos = 0;
	}
}, dr = (e) => new ur(e), fr = (e) => e.pos !== e.arr.length, pr = (e, t) => {
	let n = cr(e.arr, e.pos, t);
	return e.pos += t, n;
}, A = (e) => pr(e, j(e)), mr = (e) => e.arr[e.pos++], j = (e) => {
	let t = 0, n = 1, r = e.arr.length;
	for (; e.pos < r;) {
		let r = e.arr[e.pos++];
		if (t += (r & 127) * n, n *= 128, r < 128) return t;
		/* c8 ignore start */
		if (t > rt) throw sr;
	}
	throw or;
}, hr = (e) => {
	let t = e.arr[e.pos++], n = t & 63, r = 64, i = (t & 64) > 0 ? -1 : 1;
	if (!(t & 128)) return i * n;
	let a = e.arr.length;
	for (; e.pos < a;) {
		if (t = e.arr[e.pos++], n += (t & 127) * r, r *= 128, t < 128) return i * n;
		/* c8 ignore start */
		if (n > rt) throw sr;
	}
	throw or;
}, M = ht ? (e) => ht.decode(A(e)) : (e) => {
	let t = j(e);
	if (t === 0) return "";
	{
		let n = String.fromCodePoint(mr(e));
		if (--t < 100) for (; t--;) n += String.fromCodePoint(mr(e));
		else for (; t > 0;) {
			let r = t < 1e4 ? t : 1e4, i = e.arr.subarray(e.pos, e.pos + r);
			e.pos += r, n += String.fromCodePoint.apply(null, i), t -= r;
		}
		return decodeURIComponent(escape(n));
	}
}, gr = (e, t) => {
	let n = lr(e.arr, e.pos, t);
	return e.pos += t, n;
}, _r = [
	(e) => void 0,
	(e) => null,
	hr,
	(e) => gr(e, 4).getFloat32(0, !1),
	(e) => gr(e, 8).getFloat64(0, !1),
	(e) => gr(e, 8).getBigInt64(0, !1),
	(e) => !1,
	(e) => !0,
	M,
	(e) => {
		let t = j(e), n = {};
		for (let r = 0; r < t; r++) {
			let t = M(e);
			n[t] = ei(e);
		}
		return n;
	},
	(e) => {
		let t = j(e), n = [];
		for (let r = 0; r < t; r++) n.push(ei(e));
		return n;
	},
	A
], ei = (e) => _r[127 - mr(e)](e), ti = class extends ur {
	constructor(e, t) {
		super(e), this.reader = t, this.s = null, this.count = 0;
	}
	read() {
		return this.count === 0 && (this.s = this.reader(this), this.count = fr(this) ? j(this) + 1 : -1), this.count--, this.s;
	}
}, ni = class extends ur {
	constructor(e) {
		super(e), this.s = 0, this.count = 0;
	}
	read() {
		if (this.count === 0) {
			this.s = hr(this);
			let e = tt(this.s);
			this.count = 1, e && (this.s = -this.s, this.count = j(this) + 2);
		}
		return this.count--, this.s;
	}
}, ri = class extends ur {
	constructor(e) {
		super(e), this.s = 0, this.count = 0, this.diff = 0;
	}
	read() {
		if (this.count === 0) {
			let e = hr(this), t = e & 1;
			this.diff = b(e / 2), this.count = 1, t && (this.count = j(this) + 2);
		}
		return this.s += this.diff, this.count--, this.s;
	}
}, ii = class {
	constructor(e) {
		this.decoder = new ni(e), this.str = M(this.decoder), this.spos = 0;
	}
	read() {
		let e = this.spos + this.decoder.read(), t = this.str.slice(this.spos, e);
		return this.spos = e, t;
	}
};
crypto.subtle;
var ai = crypto.getRandomValues.bind(crypto), oi = Math.random, si = () => ai(/* @__PURE__ */ new Uint32Array(1))[0], ci = (e) => e[b(oi() * e.length)], li = "10000000-1000-4000-8000-100000000000", ui = () => li.replace(/[018]/g, (e) => (e ^ si() & 15 >> e / 4).toString(16)), di = Date.now, fi = (e) => new Promise(e);
Promise.all.bind(Promise);
// node_modules/.pnpm/lib0@0.2.119/node_modules/lib0/conditions.js
/* c8 ignore next */
var pi = (e) => e === void 0 ? null : e, mi = new class {
	constructor() {
		this.map = /* @__PURE__ */ new Map();
	}
	setItem(e, t) {
		this.map.set(e, t);
	}
	getItem(e) {
		return this.map.get(e);
	}
}();
/* c8 ignore start */
try {
	typeof localStorage < "u" && localStorage && (mi = localStorage);
} catch {}
/* c8 ignore stop */
/* c8 ignore next */
var hi = mi, gi = Symbol("Equality"), _i = (e, t) => e === t || !!e?.[gi]?.(t) || !1, ea = (e) => typeof e == "object", ta = Object.assign, na = Object.keys, ra = (e, t) => {
	for (let n in e) t(e[n], n);
}, ia = (e) => na(e).length, aa = (e) => {
	for (let t in e) return !1;
	return !0;
}, oa = (e, t) => {
	for (let n in e) if (!t(e[n], n)) return !1;
	return !0;
}, sa = (e, t) => Object.prototype.hasOwnProperty.call(e, t), ca = (e, t) => e === t || ia(e) === ia(t) && oa(e, (e, n) => (e !== void 0 || sa(t, n)) && _i(t[n], e)), la = Object.freeze, ua = (e) => {
	for (let t in e) {
		let n = e[t];
		(typeof n == "object" || typeof n == "function") && ua(e[t]);
	}
	return la(e);
}, da = (e, t, n = 0) => {
	try {
		for (; n < e.length; n++) e[n](...t);
	} finally {
		n < e.length && da(e, t, n + 1);
	}
}, fa = (e) => e, pa = (e, t) => {
	if (e === t) return !0;
	if (e == null || t == null || e.constructor !== t.constructor && (e.constructor || Object) !== (t.constructor || Object)) return !1;
	if (e[gi] != null) return e[gi](t);
	switch (e.constructor) {
		case ArrayBuffer: e = new Uint8Array(e), t = new Uint8Array(t);
		case Uint8Array:
			if (e.byteLength !== t.byteLength) return !1;
			for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
			break;
		case Set:
			if (e.size !== t.size) return !1;
			for (let n of e) if (!t.has(n)) return !1;
			break;
		case Map:
			if (e.size !== t.size) return !1;
			for (let n of e.keys()) if (!t.has(n) || !pa(e.get(n), t.get(n))) return !1;
			break;
		case void 0:
		case Object:
			if (ia(e) !== ia(t)) return !1;
			for (let n in e) if (!sa(e, n) || !pa(e[n], t[n])) return !1;
			break;
		case Array:
			if (e.length !== t.length) return !1;
			for (let n = 0; n < e.length; n++) if (!pa(e[n], t[n])) return !1;
			break;
		default: return !1;
	}
	return !0;
}, ma = (e, t) => t.includes(e), ha = typeof process < "u" && process.release && /node|io\.js/.test(process.release.name) && Object.prototype.toString.call(typeof process < "u" ? process : 0) === "[object process]", ga = typeof window < "u" && typeof document < "u" && !ha;
typeof navigator < "u" && /Mac/.test(navigator.platform);
var N, _a = [], eo = () => {
	if (N === void 0) {
		if (ha) {
			N = _();
			let e = process.argv, t = null;
			for (let n = 0; n < e.length; n++) {
				let r = e[n];
				r[0] === "-" ? (t !== null && N.set(t, ""), t = r) : t === null ? _a.push(r) : (N.set(t, r), t = null);
			}
			t !== null && N.set(t, "");
		} else typeof location == "object" ? (N = _(), (location.search || "?").slice(1).split("&").forEach((e) => {
			if (e.length !== 0) {
				let [t, n] = e.split("=");
				N.set(`--${dt(t, "-")}`, n), N.set(`-${dt(t, "-")}`, n);
			}
		})) : N = _();
	}
	return N;
}, to = (e) => eo().has(e), no = (e) => pi(ha ? process.env[e.toUpperCase().replaceAll("-", "_")] : hi.getItem(e)), ro = (e) => to("--" + e) || no(e) !== null, io = ro("production"), ao = ha && ma(process.env.FORCE_COLOR, [
	"true",
	"1",
	"2"
]) || !to("--no-colors") && !ro("no-color") && (!ha || process.stdout.isTTY) && (!ha || to("--color") || no("COLORTERM") !== null || (no("TERM") || "").includes("color")), oo = (e) => new Uint8Array(e), so = ga ? (e) => {
	let t = "";
	for (let n = 0; n < e.byteLength; n++) t += ot(e[n]);
	return btoa(t);
} : (e) => Buffer.from(e.buffer, e.byteOffset, e.byteLength).toString("base64"), co = (e) => {
	let t = oo(e.byteLength);
	return t.set(e), t;
}, lo = (e) => tn((t) => _n(t, e)), uo = class {
	constructor(e, t) {
		this.left = e, this.right = t;
	}
}, P = (e, t) => new uo(e, t), fo = (e) => e.next() >= .5, po = (e, t, n) => b(e.next() * (n + 1 - t) + t), mo = (e, t, n) => b(e.next() * (n + 1 - t) + t), ho = (e, t, n) => mo(e, t, n), go = (e) => ot(ho(e, 97, 122)), _o = (e, t = 0, n = 20) => {
	let r = ho(e, t, n), i = "";
	for (let t = 0; t < r; t++) i += go(e);
	return i;
}, es = (e, t) => t[ho(e, 0, t.length - 1)], ts = Symbol("0schema"), ns = class {
	constructor() {
		this._rerrs = [];
	}
	extend(e, t, n, r = null) {
		this._rerrs.push({
			path: e,
			expected: t,
			has: n,
			message: r
		});
	}
	toString() {
		let e = [];
		for (let t = this._rerrs.length - 1; t > 0; t--) {
			let n = this._rerrs[t];
			/* c8 ignore next */
			e.push(gt(" ", (this._rerrs.length - t) * 2) + `${n.path == null ? "" : `[${n.path}] `}${n.has} doesn't match ${n.expected}. ${n.message}`);
		}
		return e.join("\n");
	}
}, rs = (e, t) => e === t ? !0 : e == null || t == null || e.constructor !== t.constructor ? !1 : e[gi] ? _i(e, t) : he(e) ? fe(e, (e) => pe(t, (t) => rs(e, t))) : ea(e) ? oa(e, (e, n) => rs(e, t[n])) : !1, F = class {
	static _dilutes = !1;
	extends(e) {
		let [t, n] = [this.shape, e.shape];
		return this.constructor._dilutes && ([n, t] = [t, n]), rs(t, n);
	}
	equals(e) {
		return this.constructor === e.constructor && pa(this.shape, e.shape);
	}
	[ts]() {
		return !0;
	}
	[gi](e) {
		return this.equals(e);
	}
	validate(e) {
		return this.check(e);
	}
	/* c8 ignore start */
	check(e, t) {
		O();
	}
	/* c8 ignore stop */
	get nullable() {
		return gc(this, pl);
	}
	get optional() {
		return new fs(this);
	}
	cast(e) {
		return _l(e, this), e;
	}
	expect(e) {
		return _l(e, this), e;
	}
}, is = class extends F {
	constructor(e, t) {
		super(), this.shape = e, this._c = t;
	}
	check(e, t = void 0) {
		let n = e?.constructor === this.shape && (this._c == null || this._c(e));
		return !n && t?.extend(null, this.shape.name, e?.constructor.name, e?.constructor === this.shape ? "Check failed" : "Constructor match failed"), n;
	}
}, I = (e, t = null) => new is(e, t);
I(is);
var as = class extends F {
	constructor(e) {
		super(), this.shape = e;
	}
	check(e, t) {
		let n = this.shape(e);
		return !n && t?.extend(null, "custom prop", e?.constructor.name, "failed to check custom prop"), n;
	}
}, L = (e) => new as(e);
I(as);
var os = class extends F {
	constructor(e) {
		super(), this.shape = e;
	}
	check(e, t) {
		let n = this.shape.some((t) => t === e);
		return !n && t?.extend(null, this.shape.join(" | "), e.toString()), n;
	}
}, ss = (...e) => new os(e), cs = I(os), ls = RegExp.escape || ((e) => e.replace(/[().|&,$^[\]]/g, (e) => "\\" + e)), us = (e) => {
	if (cl.check(e)) return [ls(e)];
	if (cs.check(e)) return e.shape.map((e) => e + "");
	if (sl.check(e)) return ["[+-]?\\d+.?\\d*"];
	if (ll.check(e)) return [".*"];
	if (_c.check(e)) return e.shape.map(us).flat(1);
	/* c8 ignore next 2 */
	k();
};
I(class extends F {
	constructor(e) {
		super(), this.shape = e, this._r = RegExp("^" + e.map(us).map((e) => `(${e.join("|")})`).join("") + "$");
	}
	check(e, t) {
		let n = this._r.exec(e) != null;
		return !n && t?.extend(null, this._r.toString(), e.toString(), "String doesn't match string template."), n;
	}
});
var ds = Symbol("optional"), fs = class extends F {
	constructor(e) {
		super(), this.shape = e;
	}
	check(e, t) {
		let n = e === void 0 || this.shape.check(e);
		return !n && t?.extend(null, "undefined (optional)", "()"), n;
	}
	get [ds]() {
		return !0;
	}
}, ps = I(fs), ms = class extends F {
	check(e, t) {
		return t?.extend(null, "never", typeof e), !1;
	}
};
new ms(), I(ms);
var hs = class e extends F {
	constructor(e, t = !1) {
		super(), this.shape = e, this._isPartial = t;
	}
	static _dilutes = !0;
	get partial() {
		return new e(this.shape, !0);
	}
	check(e, t) {
		return e == null ? 
		/* c8 ignore next */
		(t?.extend(null, "object", "null"), !1) : oa(this.shape, (n, r) => {
			let i = this._isPartial && !sa(e, r) || n.check(e[r], t);
			return !i && t?.extend(r.toString(), n.toString(), typeof e[r], "Object property does not match"), i;
		});
	}
}, gs = (e) => new hs(e), _s = I(hs), ec = L((e) => e != null && (e.constructor === Object || e.constructor == null)), tc = class extends F {
	constructor(e, t) {
		super(), this.shape = {
			keys: e,
			values: t
		};
	}
	check(e, t) {
		return e != null && oa(e, (n, r) => {
			let i = this.shape.keys.check(r, t);
			return !i && t?.extend(r + "", "Record", typeof e, i ? "Key doesn't match schema" : "Value doesn't match value"), i && this.shape.values.check(n, t);
		});
	}
}, nc = (e, t) => new tc(e, t), rc = I(tc), ic = class extends F {
	constructor(e) {
		super(), this.shape = e;
	}
	check(e, t) {
		return e != null && oa(this.shape, (n, r) => {
			let i = n.check(e[r], t);
			return !i && t?.extend(r.toString(), "Tuple", typeof n), i;
		});
	}
}, ac = (...e) => new ic(e);
I(ic);
var oc = class extends F {
	constructor(e) {
		super(), this.shape = e.length === 1 ? e[0] : new hc(e);
	}
	check(e, t) {
		let n = he(e) && fe(e, (e) => this.shape.check(e));
		return !n && t?.extend(null, "Array", ""), n;
	}
}, sc = (...e) => new oc(e), cc = I(oc), lc = L((e) => he(e)), uc = class extends F {
	constructor(e, t) {
		super(), this.shape = e, this._c = t;
	}
	check(e, t) {
		let n = e instanceof this.shape && (this._c == null || this._c(e));
		return !n && t?.extend(null, this.shape.name, e?.constructor.name), n;
	}
}, dc = (e, t = null) => new uc(e, t);
I(uc);
var fc = dc(F), pc = I(class extends F {
	constructor(e) {
		super(), this.len = e.length - 1, this.args = ac(...e.slice(-1)), this.res = e[this.len];
	}
	check(e, t) {
		let n = e.constructor === Function && e.length <= this.len;
		return !n && t?.extend(null, "function", typeof e), n;
	}
}), mc = L((e) => typeof e == "function");
I(class extends F {
	constructor(e) {
		super(), this.shape = e;
	}
	check(e, t) {
		let n = fe(this.shape, (n) => n.check(e, t));
		return !n && t?.extend(null, "Intersectinon", typeof e), n;
	}
}, (e) => e.shape.length > 0);
var hc = class extends F {
	static _dilutes = !0;
	constructor(e) {
		super(), this.shape = e;
	}
	check(e, t) {
		let n = pe(this.shape, (n) => n.check(e, t));
		return t?.extend(null, "Union", typeof e), n;
	}
}, gc = (...e) => e.findIndex((e) => _c.check(e)) >= 0 ? gc(...e.map((e) => gl(e)).map((e) => _c.check(e) ? e.shape : [e]).flat(1)) : e.length === 1 ? e[0] : new hc(e), _c = I(hc), el = () => !0, tl = L(el), nl = I(as, (e) => e.shape === el), rl = L((e) => typeof e == "bigint"), il = L((e) => e === rl), al = L((e) => typeof e == "symbol");
L((e) => e === al);
var ol = L((e) => typeof e == "number"), sl = L((e) => e === ol), cl = L((e) => typeof e == "string"), ll = L((e) => e === cl), ul = L((e) => typeof e == "boolean"), dl = L((e) => e === ul), fl = ss(void 0);
I(os, (e) => e.shape.length === 1 && e.shape[0] === void 0), ss(void 0);
var pl = ss(null), ml = I(os, (e) => e.shape.length === 1 && e.shape[0] === null);
I(Uint8Array), I(is, (e) => e.shape === Uint8Array);
var hl = gc(ol, cl, pl, fl, rl, ul, al);
{
	let e = sc(tl), t = nc(cl, tl), n = gc(ol, cl, pl, ul, e, t);
	e.shape = n, t.shape.values = n;
}
var gl = (e) => {
	if (fc.check(e)) return e;
	if (ec.check(e)) {
		let t = {};
		for (let n in e) t[n] = gl(e[n]);
		return gs(t);
	}
	if (lc.check(e)) return gc(...e.map(gl));
	if (hl.check(e)) return ss(e);
	if (mc.check(e)) return I(e);
	/* c8 ignore next */
	k();
}, _l = io ? () => {} : (e, t) => {
	let n = new ns();
	if (!t.check(e, n)) throw D(`Expected value to be of type ${t.constructor.name}.
${n.toString()}`);
}, eu = class {
	constructor(e) {
		this.patterns = [], this.$state = e;
	}
	if(e, t) {
		return this.patterns.push({
			if: gl(e),
			h: t
		}), this;
	}
	else(e) {
		return this.if(tl, e);
	}
	done() {
		return (e, t) => {
			for (let n = 0; n < this.patterns.length; n++) {
				let r = this.patterns[n];
				if (r.if.check(e)) return r.h(e, t);
			}
			throw D("Unhandled pattern");
		};
	}
}, tu = ((e) => new eu(e))(tl).if(sl, (e, t) => po(t, it, rt)).if(ll, (e, t) => _o(t)).if(dl, (e, t) => fo(t)).if(il, (e, t) => BigInt(po(t, it, rt))).if(_c, (e, t) => nu(t, es(t, e.shape))).if(_s, (e, t) => {
	let n = {};
	for (let r in e.shape) {
		let i = e.shape[r];
		if (ps.check(i)) {
			if (fo(t)) continue;
			i = i.shape;
		}
		n[r] = tu(i, t);
	}
	return n;
}).if(cc, (e, t) => {
	let n = [], r = mo(t, 0, 42);
	for (let i = 0; i < r; i++) n.push(nu(t, e.shape));
	return n;
}).if(cs, (e, t) => es(t, e.shape)).if(ml, (e, t) => null).if(pc, (e, t) => {
	let n = nu(t, e.res);
	return () => n;
}).if(nl, (e, t) => nu(t, es(t, [
	ol,
	cl,
	pl,
	fl,
	rl,
	ul,
	sc(ol),
	nc(gc("a", "b", "c"), ol)
]))).if(rc, (e, t) => {
	let n = {}, r = po(t, 0, 3);
	for (let i = 0; i < r; i++) {
		let r = nu(t, e.shape.keys);
		n[r] = nu(t, e.shape.values);
	}
	return n;
}).done(), nu = (e, t) => tu(gl(t), e), ru = typeof document < "u" ? document : {};
L((e) => e.nodeType === cu), typeof DOMParser < "u" && new DOMParser(), L((e) => e.nodeType === au), L((e) => e.nodeType === ou);
var iu = (e) => se(e, (e, t) => `${t}:${e};`).join(""), au = ru.ELEMENT_NODE, ou = ru.TEXT_NODE;
ru.CDATA_SECTION_NODE, ru.COMMENT_NODE;
var su = ru.DOCUMENT_NODE;
ru.DOCUMENT_TYPE_NODE;
var cu = ru.DOCUMENT_FRAGMENT_NODE;
L((e) => e.nodeType === su);
/* c8 ignore stop */
// node_modules/.pnpm/lib0@0.2.119/node_modules/lib0/eventloop.js
var lu = ((e) => class {
	constructor(e) {
		this._ = e;
	}
	destroy() {
		e(this._);
	}
})(clearTimeout), uu = (e, t) => new lu(setTimeout(t, e)), R = Symbol, du = R(), fu = R(), pu = R(), mu = R(), hu = R(), gu = R(), _u = R(), ed = R(), td = R(), nd = (e) => {
	e.length === 1 && e[0]?.constructor === Function && (e = e[0]());
	let t = [], n = [], r = 0;
	for (; r < e.length; r++) {
		let n = e[r];
		if (n === void 0) break;
		if (n.constructor === String || n.constructor === Number) t.push(n);
		else if (n.constructor === Object) break;
	}
	for (r > 0 && n.push(t.join("")); r < e.length; r++) {
		let t = e[r];
		t instanceof Symbol || n.push(t);
	}
	return n;
};
di();
/* c8 ignore stop */
// node_modules/.pnpm/lib0@0.2.119/node_modules/lib0/logging.js
var rd = {
	[du]: P("font-weight", "bold"),
	[fu]: P("font-weight", "normal"),
	[pu]: P("color", "blue"),
	[hu]: P("color", "green"),
	[mu]: P("color", "grey"),
	[gu]: P("color", "red"),
	[_u]: P("color", "purple"),
	[ed]: P("color", "orange"),
	[td]: P("color", "black")
}, id = ao ? (e) => {
	e.length === 1 && e[0]?.constructor === Function && (e = e[0]());
	let t = [], n = [], r = _(), i = [], a = 0;
	for (; a < e.length; a++) {
		let i = e[a], o = rd[i];
		if (o !== void 0) r.set(o.left, o.right);
		else {
			if (i === void 0) break;
			if (i.constructor === String || i.constructor === Number) {
				let e = iu(r);
				a > 0 || e.length > 0 ? (t.push("%c" + i), n.push(e)) : t.push(i);
			} else break;
		}
	}
	for (a > 0 && (i = n).unshift(t.join("")); a < e.length; a++) {
		let t = e[a];
		t instanceof Symbol || i.push(t);
	}
	return i;
} : nd, ad = (...e) => {
	/* c8 ignore next */
	console.log(...id(e)), sd.forEach((t) => t.print(e));
}, od = (...e) => {
	console.warn(...id(e)), e.unshift(ed), sd.forEach((t) => t.print(e));
}, sd = le(), cd = (e) => ({
	[Symbol.iterator]() {
		return this;
	},
	next: e
}), ld = (e, t) => cd(() => {
	let n;
	do
		n = e.next();
	while (!n.done && !t(n.value));
	return n;
}), ud = (e, t) => cd(() => {
	let { done: n, value: r } = e.next();
	return {
		done: n,
		value: n ? void 0 : t(r)
	};
}), dd = class {
	constructor(e, t) {
		this.clock = e, this.len = t;
	}
}, fd = class {
	constructor() {
		this.clients = /* @__PURE__ */ new Map();
	}
}, pd = (e, t, n) => t.clients.forEach((t, r) => {
	let i = e.doc.store.clients.get(r);
	if (i != null) {
		let r = i[i.length - 1], a = r.id.clock + r.length;
		for (let r = 0, o = t[r]; r < t.length && o.clock < a; o = t[++r]) gh(e, i, o.clock, o.len, n);
	}
}), md = (e, t) => {
	let n = 0, r = e.length - 1;
	for (; n <= r;) {
		let i = b((n + r) / 2), a = e[i], o = a.clock;
		if (o <= t) {
			if (t < o + a.len) return i;
			n = i + 1;
		} else r = i - 1;
	}
	return null;
}, hd = (e, t) => {
	let n = e.clients.get(t.client);
	return n !== void 0 && md(n, t.clock) !== null;
}, gd = (e) => {
	e.clients.forEach((e) => {
		e.sort((e, t) => e.clock - t.clock);
		let t, n;
		for (n = t = 1; t < e.length; t++) {
			let r = e[n - 1], i = e[t];
			r.clock + r.len >= i.clock ? e[n - 1] = new dd(r.clock, S(r.len, i.clock + i.len - r.clock)) : (n < t && (e[n] = i), n++);
		}
		e.length = n;
	});
}, _d = (e) => {
	let t = new fd();
	for (let n = 0; n < e.length; n++) e[n].clients.forEach((r, i) => {
		if (!t.clients.has(i)) {
			let a = r.slice();
			for (let t = n + 1; t < e.length; t++) de(a, e[t].clients.get(i) || []);
			t.clients.set(i, a);
		}
	});
	return gd(t), t;
}, ef = (e, t, n, r) => {
	v(e.clients, t, () => []).push(new dd(n, r));
}, tf = () => new fd(), nf = (e) => {
	let t = tf();
	return e.clients.forEach((e, n) => {
		let r = [];
		for (let t = 0; t < e.length; t++) {
			let n = e[t];
			if (n.deleted) {
				let i = n.id.clock, a = n.length;
				if (t + 1 < e.length) for (let n = e[t + 1]; t + 1 < e.length && n.deleted; n = e[++t + 1]) a += n.length;
				r.push(new dd(i, a));
			}
		}
		r.length > 0 && t.clients.set(n, r);
	}), t;
}, rf = (e, t) => {
	T(e.restEncoder, t.clients.size), y(t.clients.entries()).sort((e, t) => t[0] - e[0]).forEach(([t, n]) => {
		e.resetDsCurVal(), T(e.restEncoder, t);
		let r = n.length;
		T(e.restEncoder, r);
		for (let t = 0; t < r; t++) {
			let r = n[t];
			e.writeDsClock(r.clock), e.writeDsLen(r.len);
		}
	});
}, af = (e) => {
	let t = new fd(), n = j(e.restDecoder);
	for (let r = 0; r < n; r++) {
		e.resetDsCurVal();
		let n = j(e.restDecoder), r = j(e.restDecoder);
		if (r > 0) {
			let i = v(t.clients, n, () => []);
			for (let t = 0; t < r; t++) i.push(new dd(e.readDsClock(), e.readDsLen()));
		}
	}
	return t;
}, of = (e, t, n) => {
	let r = new fd(), i = j(e.restDecoder);
	for (let a = 0; a < i; a++) {
		e.resetDsCurVal();
		let i = j(e.restDecoder), a = j(e.restDecoder), o = n.clients.get(i) || [], s = B(n, i);
		for (let n = 0; n < a; n++) {
			let n = e.readDsClock(), a = n + e.readDsLen();
			if (n < s) {
				s < a && ef(r, i, s, a - s);
				let e = V(o, n), c = o[e];
				for (!c.deleted && c.id.clock < n && (o.splice(e + 1, 0, s2(t, c, n - c.id.clock)), e++); e < o.length && (c = o[e++], c.id.clock < a);) c.deleted || (a < c.id.clock + c.length && o.splice(e, 0, s2(t, c, a - c.id.clock)), c.delete(t));
			} else ef(r, i, n, a - n);
		}
	}
	if (r.clients.size > 0) {
		let e = new gf();
		return T(e.restEncoder, 0), rf(e, r), e.toUint8Array();
	}
	return null;
}, sf = si, cf = class e extends ge {
	constructor({ guid: e = ui(), collectionid: t = null, gc: n = !0, gcFilter: r = () => !0, meta: i = null, autoLoad: a = !1, shouldLoad: o = !0 } = {}) {
		super(), this.gc = n, this.gcFilter = r, this.clientID = sf(), this.guid = e, this.collectionid = t, this.share = /* @__PURE__ */ new Map(), this.store = new lh(), this._transaction = null, this._transactionCleanups = [], this.subdocs = /* @__PURE__ */ new Set(), this._item = null, this.shouldLoad = o, this.autoLoad = a, this.meta = i, this.isLoaded = !1, this.isSynced = !1, this.isDestroyed = !1, this.whenLoaded = fi((e) => {
			this.on("load", () => {
				this.isLoaded = !0, e(this);
			});
		});
		let s = () => fi((e) => {
			let t = (n) => {
				(n === void 0 || n === !0) && (this.off("sync", t), e());
			};
			this.on("sync", t);
		});
		this.on("sync", (e) => {
			e === !1 && this.isSynced && (this.whenSynced = s()), this.isSynced = e === void 0 || e === !0, this.isSynced && !this.isLoaded && this.emit("load", [this]);
		}), this.whenSynced = s();
	}
	load() {
		let e = this._item;
		e !== null && !this.shouldLoad && U(e.parent.doc, (e) => {
			e.subdocsLoaded.add(this);
		}, null, !0), this.shouldLoad = !0;
	}
	getSubdocs() {
		return this.subdocs;
	}
	getSubdocGuids() {
		return new Set(y(this.subdocs).map((e) => e.guid));
	}
	transact(e, t = null) {
		return U(this, e, t);
	}
	get(e, t = G) {
		let n = v(this.share, e, () => {
			let e = new t();
			return e._integrate(this, null), e;
		}), r = n.constructor;
		if (t !== G && r !== t) {
			if (r === G) {
				let r = new t();
				r._map = n._map, n._map.forEach((e) => {
					for (; e !== null; e = e.left) e.parent = r;
				}), r._start = n._start;
				for (let e = r._start; e !== null; e = e.right) e.parent = r;
				return r._length = n._length, this.share.set(e, r), r._integrate(this, null), r;
			}
			throw Error(`Type with the name ${e} has already been defined with a different constructor`);
		}
		return n;
	}
	getArray(e = "") {
		return this.get(e, e0);
	}
	getText(e = "") {
		return this.get(e, rv);
	}
	getMap(e = "") {
		return this.get(e, r0);
	}
	getXmlElement(e = "") {
		return this.get(e, K);
	}
	getXmlFragment(e = "") {
		return this.get(e, ov);
	}
	toJSON() {
		let e = {};
		return this.share.forEach((t, n) => {
			e[n] = t.toJSON();
		}), e;
	}
	destroy() {
		this.isDestroyed = !0, y(this.subdocs).forEach((e) => e.destroy());
		let t = this._item;
		if (t !== null) {
			this._item = null;
			let n = t.content;
			n.doc = new e({
				guid: this.guid,
				...n.opts,
				shouldLoad: !1
			}), n.doc._item = t, U(t.parent.doc, (e) => {
				let r = n.doc;
				t.deleted || e.subdocsAdded.add(r), e.subdocsRemoved.add(this);
			}, null, !0);
		}
		this.emit("destroyed", [!0]), this.emit("destroy", [this]), super.destroy();
	}
}, lf = class {
	constructor(e) {
		this.restDecoder = e;
	}
	resetDsCurVal() {}
	readDsClock() {
		return j(this.restDecoder);
	}
	readDsLen() {
		return j(this.restDecoder);
	}
}, uf = class extends lf {
	readLeftID() {
		return z(j(this.restDecoder), j(this.restDecoder));
	}
	readRightID() {
		return z(j(this.restDecoder), j(this.restDecoder));
	}
	readClient() {
		return j(this.restDecoder);
	}
	readInfo() {
		return mr(this.restDecoder);
	}
	readString() {
		return M(this.restDecoder);
	}
	readParentInfo() {
		return j(this.restDecoder) === 1;
	}
	readTypeRef() {
		return j(this.restDecoder);
	}
	readLen() {
		return j(this.restDecoder);
	}
	readAny() {
		return ei(this.restDecoder);
	}
	readBuf() {
		return co(A(this.restDecoder));
	}
	readJSON() {
		return JSON.parse(M(this.restDecoder));
	}
	readKey() {
		return M(this.restDecoder);
	}
}, df = class {
	constructor(e) {
		this.dsCurrVal = 0, this.restDecoder = e;
	}
	resetDsCurVal() {
		this.dsCurrVal = 0;
	}
	readDsClock() {
		return this.dsCurrVal += j(this.restDecoder), this.dsCurrVal;
	}
	readDsLen() {
		let e = j(this.restDecoder) + 1;
		return this.dsCurrVal += e, e;
	}
}, ff = class extends df {
	constructor(e) {
		super(e), this.keys = [], j(e), this.keyClockDecoder = new ri(A(e)), this.clientDecoder = new ni(A(e)), this.leftClockDecoder = new ri(A(e)), this.rightClockDecoder = new ri(A(e)), this.infoDecoder = new ti(A(e), mr), this.stringDecoder = new ii(A(e)), this.parentInfoDecoder = new ti(A(e), mr), this.typeRefDecoder = new ni(A(e)), this.lenDecoder = new ni(A(e));
	}
	readLeftID() {
		return new rm(this.clientDecoder.read(), this.leftClockDecoder.read());
	}
	readRightID() {
		return new rm(this.clientDecoder.read(), this.rightClockDecoder.read());
	}
	readClient() {
		return this.clientDecoder.read();
	}
	readInfo() {
		return this.infoDecoder.read();
	}
	readString() {
		return this.stringDecoder.read();
	}
	readParentInfo() {
		return this.parentInfoDecoder.read() === 1;
	}
	readTypeRef() {
		return this.typeRefDecoder.read();
	}
	readLen() {
		return this.lenDecoder.read();
	}
	readAny() {
		return ei(this.restDecoder);
	}
	readBuf() {
		return A(this.restDecoder);
	}
	readJSON() {
		return ei(this.restDecoder);
	}
	readKey() {
		let e = this.keyClockDecoder.read();
		if (e < this.keys.length) return this.keys[e];
		{
			let e = this.stringDecoder.read();
			return this.keys.push(e), e;
		}
	}
}, pf = class {
	constructor() {
		this.restEncoder = en();
	}
	toUint8Array() {
		return C(this.restEncoder);
	}
	resetDsCurVal() {}
	writeDsClock(e) {
		T(this.restEncoder, e);
	}
	writeDsLen(e) {
		T(this.restEncoder, e);
	}
}, mf = class extends pf {
	writeLeftID(e) {
		T(this.restEncoder, e.client), T(this.restEncoder, e.clock);
	}
	writeRightID(e) {
		T(this.restEncoder, e.client), T(this.restEncoder, e.clock);
	}
	writeClient(e) {
		T(this.restEncoder, e);
	}
	writeInfo(e) {
		an(this.restEncoder, e);
	}
	writeString(e) {
		ln(this.restEncoder, e);
	}
	writeParentInfo(e) {
		T(this.restEncoder, +!!e);
	}
	writeTypeRef(e) {
		T(this.restEncoder, e);
	}
	writeLen(e) {
		T(this.restEncoder, e);
	}
	writeAny(e) {
		_n(this.restEncoder, e);
	}
	writeBuf(e) {
		E(this.restEncoder, e);
	}
	writeJSON(e) {
		ln(this.restEncoder, JSON.stringify(e));
	}
	writeKey(e) {
		ln(this.restEncoder, e);
	}
}, hf = class {
	constructor() {
		this.restEncoder = en(), this.dsCurrVal = 0;
	}
	toUint8Array() {
		return C(this.restEncoder);
	}
	resetDsCurVal() {
		this.dsCurrVal = 0;
	}
	writeDsClock(e) {
		let t = e - this.dsCurrVal;
		this.dsCurrVal = e, T(this.restEncoder, t);
	}
	writeDsLen(e) {
		e === 0 && k(), T(this.restEncoder, e - 1), this.dsCurrVal += e;
	}
}, gf = class extends hf {
	constructor() {
		super(), this.keyMap = /* @__PURE__ */ new Map(), this.keyClock = 0, this.keyClockEncoder = new ir(), this.clientEncoder = new nr(), this.leftClockEncoder = new ir(), this.rightClockEncoder = new ir(), this.infoEncoder = new er(an), this.stringEncoder = new ar(), this.parentInfoEncoder = new er(an), this.typeRefEncoder = new nr(), this.lenEncoder = new nr();
	}
	toUint8Array() {
		let e = en();
		return T(e, 0), E(e, this.keyClockEncoder.toUint8Array()), E(e, this.clientEncoder.toUint8Array()), E(e, this.leftClockEncoder.toUint8Array()), E(e, this.rightClockEncoder.toUint8Array()), E(e, C(this.infoEncoder)), E(e, this.stringEncoder.toUint8Array()), E(e, C(this.parentInfoEncoder)), E(e, this.typeRefEncoder.toUint8Array()), E(e, this.lenEncoder.toUint8Array()), un(e, C(this.restEncoder)), C(e);
	}
	writeLeftID(e) {
		this.clientEncoder.write(e.client), this.leftClockEncoder.write(e.clock);
	}
	writeRightID(e) {
		this.clientEncoder.write(e.client), this.rightClockEncoder.write(e.clock);
	}
	writeClient(e) {
		this.clientEncoder.write(e);
	}
	writeInfo(e) {
		this.infoEncoder.write(e);
	}
	writeString(e) {
		this.stringEncoder.write(e);
	}
	writeParentInfo(e) {
		this.parentInfoEncoder.write(+!!e);
	}
	writeTypeRef(e) {
		this.typeRefEncoder.write(e);
	}
	writeLen(e) {
		this.lenEncoder.write(e);
	}
	writeAny(e) {
		_n(this.restEncoder, e);
	}
	writeBuf(e) {
		E(this.restEncoder, e);
	}
	writeJSON(e) {
		_n(this.restEncoder, e);
	}
	writeKey(e) {
		let t = this.keyMap.get(e);
		t === void 0 ? (this.keyClockEncoder.write(this.keyClock++), this.stringEncoder.write(e)) : this.keyClockEncoder.write(t);
	}
}, _f = (e, t, n, r) => {
	r = S(r, t[0].id.clock);
	let i = V(t, r);
	T(e.restEncoder, t.length - i), e.writeClient(n), T(e.restEncoder, r);
	let a = t[i];
	a.write(e, r - a.id.clock);
	for (let n = i + 1; n < t.length; n++) t[n].write(e, 0);
}, ep = (e, t, n) => {
	let r = /* @__PURE__ */ new Map();
	n.forEach((e, n) => {
		B(t, n) > e && r.set(n, e);
	}), uh(t).forEach((e, t) => {
		n.has(t) || r.set(t, 0);
	}), T(e.restEncoder, r.size), y(r.entries()).sort((e, t) => t[0] - e[0]).forEach(([n, r]) => {
		_f(e, t.clients.get(n), n, r);
	});
}, tp = (e, t) => {
	let n = _(), r = j(e.restDecoder);
	for (let i = 0; i < r; i++) {
		let r = j(e.restDecoder), i = Array(r), a = e.readClient(), o = j(e.restDecoder);
		n.set(a, {
			i: 0,
			refs: i
		});
		for (let n = 0; n < r; n++) {
			let r = e.readInfo();
			switch (31 & r) {
				case 0: {
					let t = e.readLen();
					i[n] = new J(z(a, o), t), o += t;
					break;
				}
				case 10: {
					let t = j(e.restDecoder);
					i[n] = new Q(z(a, o), t), o += t;
					break;
				}
				default: {
					let s = !(r & 192), c = new Z(z(a, o), null, (r & 128) == 128 ? e.readLeftID() : null, null, (r & 64) == 64 ? e.readRightID() : null, s ? e.readParentInfo() ? t.get(e.readString()) : e.readLeftID() : null, s && (r & 32) == 32 ? e.readString() : null, u2(e, r));
					i[n] = c, o += c.length;
				}
			}
		}
	}
	return n;
}, np = (e, t, n) => {
	let r = [], i = y(n.keys()).sort((e, t) => e - t);
	if (i.length === 0) return null;
	let a = () => {
		if (i.length === 0) return null;
		let e = n.get(i[i.length - 1]);
		for (; e.refs.length === e.i;) if (i.pop(), i.length > 0) e = n.get(i[i.length - 1]);
		else return null;
		return e;
	}, o = a();
	if (o === null) return null;
	let s = new lh(), c = /* @__PURE__ */ new Map(), l = (e, t) => {
		let n = c.get(e);
		(n == null || n > t) && c.set(e, t);
	}, u = o.refs[o.i++], d = /* @__PURE__ */ new Map(), f = () => {
		for (let e of r) {
			let t = e.id.client, r = n.get(t);
			r ? (r.i--, s.clients.set(t, r.refs.slice(r.i)), n.delete(t), r.i = 0, r.refs = []) : s.clients.set(t, [e]), i = i.filter((e) => e !== t);
		}
		r.length = 0;
	};
	for (;;) {
		if (u.constructor !== Q) {
			let i = v(d, u.id.client, () => B(t, u.id.client)) - u.id.clock;
			if (i < 0) r.push(u), l(u.id.client, u.id.clock - 1), f();
			else {
				let a = u.getMissing(e, t);
				if (a !== null) {
					r.push(u);
					let e = n.get(a) || {
						refs: [],
						i: 0
					};
					if (e.refs.length === e.i) l(a, B(t, a)), f();
					else {
						u = e.refs[e.i++];
						continue;
					}
				} else (i === 0 || i < u.length) && (u.integrate(e, i), d.set(u.id.client, u.id.clock + u.length));
			}
		}
		if (r.length > 0) u = r.pop();
		else if (o !== null && o.i < o.refs.length) u = o.refs[o.i++];
		else {
			if ((o = a()) === null) break;
			u = o.refs[o.i++];
		}
	}
	if (s.clients.size > 0) {
		let e = new gf();
		return ep(e, s, /* @__PURE__ */ new Map()), T(e.restEncoder, 0), {
			missing: c,
			update: e.toUint8Array()
		};
	}
	return null;
}, rp = (e, t) => ep(e, t.doc.store, t.beforeState), ip = (e, t, n, r = new ff(e)) => U(t, (e) => {
	e.local = !1;
	let t = !1, n = e.doc, i = n.store, a = np(e, i, tp(r, n)), o = i.pendingStructs;
	if (o) {
		for (let [e, n] of o.missing) if (n < B(i, e)) {
			t = !0;
			break;
		}
		if (a) {
			for (let [e, t] of a.missing) {
				let n = o.missing.get(e);
				(n == null || n > t) && o.missing.set(e, t);
			}
			o.update = hg([o.update, a.update]);
		}
	} else i.pendingStructs = a;
	let s = of(r, e, i);
	if (i.pendingDs) {
		let t = new ff(dr(i.pendingDs));
		j(t.restDecoder);
		let n = of(t, e, i);
		i.pendingDs = s && n ? hg([s, n]) : s || n;
	} else i.pendingDs = s;
	if (t) {
		let t = i.pendingStructs.update;
		i.pendingStructs = null, ap(e.doc, t);
	}
}, n, !1), ap = (e, t, n, r = ff) => {
	let i = dr(t);
	ip(i, e, n, new r(i));
}, op = (e, t, n) => ap(e, t, n, uf), sp = (e, t, n = /* @__PURE__ */ new Map()) => {
	ep(e, t.store, n), rf(e, nf(t.store));
}, cp = (e, t = new Uint8Array([0]), n = new gf()) => {
	sp(n, e, dp(t));
	let r = [n.toUint8Array()];
	if (e.store.pendingDs && r.push(e.store.pendingDs), e.store.pendingStructs && r.push(gg(e.store.pendingStructs.update, t)), r.length > 1) {
		if (n.constructor === mf) return pg(r.map((e, t) => t === 0 ? e : r_(e)));
		if (n.constructor === gf) return hg(r);
	}
	return r[0];
}, lp = (e, t) => cp(e, t, new mf()), up = (e) => {
	let t = /* @__PURE__ */ new Map(), n = j(e.restDecoder);
	for (let r = 0; r < n; r++) {
		let n = j(e.restDecoder), r = j(e.restDecoder);
		t.set(n, r);
	}
	return t;
}, dp = (e) => up(new lf(dr(e))), fp = (e, t) => (T(e.restEncoder, t.size), y(t.entries()).sort((e, t) => t[0] - e[0]).forEach(([t, n]) => {
	T(e.restEncoder, t), T(e.restEncoder, n);
}), e), pp = (e, t) => fp(e, uh(t.store)), mp = (e, t = new hf()) => (e instanceof Map ? fp(t, e) : pp(t, e), t.toUint8Array()), hp = (e) => mp(e, new pf()), gp = class {
	constructor() {
		this.l = [];
	}
}, _p = () => new gp(), em = (e, t) => e.l.push(t), tm = (e, t) => {
	let n = e.l, r = n.length;
	e.l = n.filter((e) => t !== e), r === e.l.length && console.error("[yjs] Tried to remove event handler that doesn't exist.");
}, nm = (e, t, n) => da(e.l, [t, n]), rm = class {
	constructor(e, t) {
		this.client = e, this.clock = t;
	}
}, im = (e, t) => e === t || e !== null && t !== null && e.client === t.client && e.clock === t.clock, z = (e, t) => new rm(e, t), am = (e, t) => {
	T(e, t.client), T(e, t.clock);
}, om = (e) => z(j(e), j(e)), sm = (e) => {
	for (let [t, n] of e.doc.share.entries()) if (n === e) return t;
	throw k();
}, cm = (e, t) => {
	for (; t !== null;) {
		if (t.parent === e) return !0;
		t = t.parent._item;
	}
	return !1;
}, lm = class {
	constructor(e, t, n, r = 0) {
		this.type = e, this.tname = t, this.item = n, this.assoc = r;
	}
}, um = (e) => new lm(e.type == null ? null : z(e.type.client, e.type.clock), e.tname ?? null, e.item == null ? null : z(e.item.client, e.item.clock), e.assoc == null ? 0 : e.assoc), dm = class {
	constructor(e, t, n = 0) {
		this.type = e, this.index = t, this.assoc = n;
	}
}, fm = (e, t, n = 0) => new dm(e, t, n), pm = (e, t, n) => {
	let r = null, i = null;
	return e._item === null ? i = sm(e) : r = z(e._item.id.client, e._item.id.clock), new lm(r, i, t, n);
}, mm = (e, t, n = 0) => {
	let r = e._start;
	if (n < 0) {
		if (t === 0) return pm(e, null, n);
		t--;
	}
	for (; r !== null;) {
		if (!r.deleted && r.countable) {
			if (r.length > t) return pm(e, z(r.id.client, r.id.clock + t), n);
			t -= r.length;
		}
		if (r.right === null && n < 0) return pm(e, r.lastId, n);
		r = r.right;
	}
	return pm(e, null, n);
}, hm = (e, t) => {
	let { type: n, tname: r, item: i, assoc: a } = t;
	if (i !== null) T(e, 0), am(e, i);
	else if (r !== null) an(e, 1), ln(e, r);
	else if (n !== null) an(e, 2), am(e, n);
	else throw k();
	return on(e, a), e;
}, gm = (e) => {
	let t = en();
	return hm(t, e), C(t);
}, _m = (e) => {
	let t = null, n = null, r = null;
	switch (j(e)) {
		case 0:
			r = om(e);
			break;
		case 1:
			n = M(e);
			break;
		case 2: t = om(e);
	}
	let i = fr(e) ? hr(e) : 0;
	return new lm(t, n, r, i);
}, eh = (e) => _m(dr(e)), th = (e, t) => {
	let n = fh(e, t);
	return {
		item: n,
		diff: t.clock - n.id.clock
	};
}, nh = (e, t, n = !0) => {
	let r = t.store, i = e.item, a = e.type, o = e.tname, s = e.assoc, c = null, l = 0;
	if (i !== null) {
		if (B(r, i.client) <= i.clock) return null;
		let e = n ? a2(r, i) : th(r, i), t = e.item;
		if (!(t instanceof Z)) return null;
		if ((c = t.parent)._item === null || !c._item.deleted) {
			l = t.deleted || !t.countable ? 0 : e.diff + (s >= 0 ? 0 : 1);
			let n = t.left;
			for (; n !== null;) !n.deleted && n.countable && (l += n.length), n = n.left;
		}
	} else {
		if (o !== null) c = t.get(o);
		else if (a !== null) {
			if (B(r, a.client) <= a.clock) return null;
			let { item: e } = n ? a2(r, a) : { item: fh(r, a) };
			if (e instanceof Z && e.content instanceof X) c = e.content.type;
			else return null;
		} else throw k();
		l = s >= 0 ? c._length : 0;
	}
	return fm(c, l, e.assoc);
}, rh = (e, t) => e === t || e !== null && t !== null && e.tname === t.tname && im(e.item, t.item) && im(e.type, t.type) && e.assoc === t.assoc, ih = class {
	constructor(e, t) {
		this.ds = e, this.sv = t;
	}
}, ah = (e, t) => new ih(e, t);
ah(tf(), /* @__PURE__ */ new Map());
var oh = (e) => ah(nf(e.store), uh(e.store)), sh = (e, t) => t === void 0 ? !e.deleted : t.sv.has(e.id.client) && (t.sv.get(e.id.client) || 0) > e.id.clock && !hd(t.ds, e.id), ch = (e, t) => {
	let n = v(e.meta, ch, le), r = e.doc.store;
	n.has(t) || (t.sv.forEach((t, n) => {
		t < B(r, n) && H(e, z(n, t));
	}), pd(e, t.ds, (e) => {}), n.add(t));
}, lh = class {
	constructor() {
		this.clients = /* @__PURE__ */ new Map(), this.pendingStructs = null, this.pendingDs = null;
	}
}, uh = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.clients.forEach((e, n) => {
		let r = e[e.length - 1];
		t.set(n, r.id.clock + r.length);
	}), t;
}, B = (e, t) => {
	let n = e.clients.get(t);
	if (n === void 0) return 0;
	let r = n[n.length - 1];
	return r.id.clock + r.length;
}, dh = (e, t) => {
	let n = e.clients.get(t.id.client);
	if (n === void 0) n = [], e.clients.set(t.id.client, n);
	else {
		let e = n[n.length - 1];
		if (e.id.clock + e.length !== t.id.clock) throw k();
	}
	n.push(t);
}, V = (e, t) => {
	let n = 0, r = e.length - 1, i = e[r], a = i.id.clock;
	if (a === t) return r;
	let o = b(t / (a + i.length - 1) * r);
	for (; n <= r;) {
		if (i = e[o], (a = i.id.clock) <= t) {
			if (t < a + i.length) return o;
			n = o + 1;
		} else r = o - 1;
		o = b((n + r) / 2);
	}
	throw k();
}, fh = (e, t) => {
	let n = e.clients.get(t.client);
	return n[V(n, t.clock)];
}, ph = (e, t, n) => {
	let r = V(t, n), i = t[r];
	return i.id.clock < n && i instanceof Z ? (t.splice(r + 1, 0, s2(e, i, n - i.id.clock)), r + 1) : r;
}, H = (e, t) => {
	let n = e.doc.store.clients.get(t.client);
	return n[ph(e, n, t.clock)];
}, mh = (e, t, n) => {
	let r = t.clients.get(n.client), i = V(r, n.clock), a = r[i];
	return n.clock !== a.id.clock + a.length - 1 && a.constructor !== J && r.splice(i + 1, 0, s2(e, a, n.clock - a.id.clock + 1)), a;
}, hh = (e, t, n) => {
	let r = e.clients.get(t.id.client);
	r[V(r, t.id.clock)] = n;
}, gh = (e, t, n, r, i) => {
	if (r === 0) return;
	let a = n + r, o = ph(e, t, n), s;
	do
		s = t[o++], a < s.id.clock + s.length && ph(e, t, a), i(s);
	while (o < t.length && t[o].id.clock < a);
}, _h = class {
	constructor(e, t, n) {
		this.doc = e, this.deleteSet = new fd(), this.beforeState = uh(e.store), this.afterState = /* @__PURE__ */ new Map(), this.changed = /* @__PURE__ */ new Map(), this.changedParentTypes = /* @__PURE__ */ new Map(), this._mergeStructs = [], this.origin = t, this.meta = /* @__PURE__ */ new Map(), this.local = n, this.subdocsAdded = /* @__PURE__ */ new Set(), this.subdocsRemoved = /* @__PURE__ */ new Set(), this.subdocsLoaded = /* @__PURE__ */ new Set(), this._needFormattingCleanup = !1;
	}
}, eg = (e, t) => t.deleteSet.clients.size === 0 && !ce(t.afterState, (e, n) => t.beforeState.get(n) !== e) ? !1 : (gd(t.deleteSet), rp(e, t), rf(e, t.deleteSet), !0), tg = (e, t, n) => {
	let r = t._item;
	(r === null || r.id.clock < (e.beforeState.get(r.id.client) || 0) && !r.deleted) && v(e.changed, t, le).add(n);
}, ng = (e, t) => {
	let n = e[t], r = e[t - 1], i = t;
	for (; i > 0 && r.deleted === n.deleted && r.constructor === n.constructor && r.mergeWith(n); n = r, r = e[--i - 1]) n instanceof Z && n.parentSub !== null && n.parent._map.get(n.parentSub) === n && n.parent._map.set(n.parentSub, r);
	let a = t - i;
	return a && e.splice(t + 1 - a, a), a;
}, rg = (e, t, n) => {
	for (let [r, i] of e.clients.entries()) {
		let e = t.clients.get(r);
		for (let r = i.length - 1; r >= 0; r--) {
			let a = i[r], o = a.clock + a.len;
			for (let r = V(e, a.clock), i = e[r]; r < e.length && i.id.clock < o; i = e[++r]) {
				let i = e[r];
				if (a.clock + a.len <= i.id.clock) break;
				i instanceof Z && i.deleted && !i.keep && n(i) && i.gc(t, !1);
			}
		}
	}
}, ig = (e, t) => {
	e.clients.forEach((e, n) => {
		let r = t.clients.get(n);
		for (let t = e.length - 1; t >= 0; t--) {
			let n = e[t], i = x(r.length - 1, 1 + V(r, n.clock + n.len - 1));
			for (let e = i, t = r[e]; e > 0 && t.id.clock >= n.clock; t = r[e]) e -= 1 + ng(r, e);
		}
	});
}, ag = (e, t) => {
	if (t < e.length) {
		let n = e[t], r = n.doc, i = r.store, a = n.deleteSet, o = n._mergeStructs;
		try {
			gd(a), n.afterState = uh(n.doc.store), r.emit("beforeObserverCalls", [n, r]);
			let e = [];
			n.changed.forEach((t, r) => e.push(() => {
				r._item !== null && r._item.deleted || r._callObserver(n, t);
			})), e.push(() => {
				n.changedParentTypes.forEach((t, r) => {
					r._dEH.l.length > 0 && (r._item === null || !r._item.deleted) && e.push(() => {
						(t = t.filter((e) => e.target._item === null || !e.target._item.deleted)).forEach((e) => {
							e.currentTarget = r, e._path = null;
						}), t.sort((e, t) => e.path.length - t.path.length), nm(r._dEH, t, n);
					});
				}), e.push(() => r.emit("afterTransaction", [n, r])), e.push(() => {
					n._needFormattingCleanup && ev(n);
				});
			}), da(e, []);
		} finally {
			r.gc && rg(a, i, r.gcFilter), ig(a, i), n.afterState.forEach((e, t) => {
				let r = n.beforeState.get(t) || 0;
				if (r !== e) {
					let e = i.clients.get(t), n = S(V(e, r), 1);
					for (let t = e.length - 1; t >= n;) t -= 1 + ng(e, t);
				}
			});
			for (let e = o.length - 1; e >= 0; e--) {
				let { client: t, clock: n } = o[e].id, r = i.clients.get(t), a = V(r, n);
				a + 1 < r.length && ng(r, a + 1) > 1 || a > 0 && ng(r, a);
			}
			if (!n.local && n.afterState.get(r.clientID) !== n.beforeState.get(r.clientID) && (ad(ed, du, "[yjs] ", fu, gu, "Changed the client-id because another client seems to be using it."), r.clientID = sf()), r.emit("afterTransactionCleanup", [n, r]), r._observers.has("update")) {
				let e = new mf();
				eg(e, n) && r.emit("update", [
					e.toUint8Array(),
					n.origin,
					r,
					n
				]);
			}
			if (r._observers.has("updateV2")) {
				let e = new gf();
				eg(e, n) && r.emit("updateV2", [
					e.toUint8Array(),
					n.origin,
					r,
					n
				]);
			}
			let { subdocsAdded: s, subdocsLoaded: c, subdocsRemoved: l } = n;
			(s.size > 0 || l.size > 0 || c.size > 0) && (s.forEach((e) => {
				e.clientID = r.clientID, e.collectionid ??= r.collectionid, r.subdocs.add(e);
			}), l.forEach((e) => r.subdocs.delete(e)), r.emit("subdocs", [
				{
					loaded: c,
					added: s,
					removed: l
				},
				r,
				n
			]), l.forEach((e) => e.destroy())), e.length <= t + 1 ? (r._transactionCleanups = [], r.emit("afterAllTransactions", [r, e])) : ag(e, t + 1);
		}
	}
}, U = (e, t, n = null, r = !0) => {
	let i = e._transactionCleanups, a = !1, o = null;
	e._transaction === null && (a = !0, e._transaction = new _h(e, n, r), i.push(e._transaction), i.length === 1 && e.emit("beforeAllTransactions", [e]), e.emit("beforeTransaction", [e._transaction, e]));
	try {
		o = t(e._transaction);
	} finally {
		if (a) {
			let t = e._transaction === i[0];
			e._transaction = null, t && ag(i, 0);
		}
	}
	return o;
}, og = class {
	constructor(e, t) {
		this.insertions = t, this.deletions = e, this.meta = /* @__PURE__ */ new Map();
	}
}, sg = (e, t, n) => {
	pd(e, n.deletions, (n) => {
		n instanceof Z && t.scope.some((t) => t === e.doc || cm(t, n)) && o2(n, !1);
	});
}, cg = (e, t, n) => {
	let r = null, i = e.doc, a = e.scope;
	U(i, (n) => {
		for (; t.length > 0 && e.currStackItem === null;) {
			let r = i.store, o = t.pop(), s = /* @__PURE__ */ new Set(), c = [], l = !1;
			pd(n, o.insertions, (e) => {
				if (e instanceof Z) {
					if (e.redone !== null) {
						let { item: t, diff: i } = a2(r, e.id);
						i > 0 && (t = H(n, z(t.id.client, t.id.clock + i))), e = t;
					}
					!e.deleted && a.some((t) => t === n.doc || cm(t, e)) && c.push(e);
				}
			}), pd(n, o.deletions, (e) => {
				e instanceof Z && a.some((t) => t === n.doc || cm(t, e)) && !hd(o.insertions, e.id) && s.add(e);
			}), s.forEach((t) => {
				l = l2(n, t, s, o.insertions, e.ignoreRemoteMapChanges, e) !== null || l;
			});
			for (let t = c.length - 1; t >= 0; t--) {
				let r = c[t];
				e.deleteFilter(r) && (r.delete(n), l = !0);
			}
			e.currStackItem = l ? o : null;
		}
		n.changed.forEach((e, t) => {
			e.has(null) && t._searchMarker && (t._searchMarker.length = 0);
		}), r = n;
	}, e);
	let o = e.currStackItem;
	if (o != null) {
		let t = r.changedParentTypes;
		e.emit("stack-item-popped", [{
			stackItem: o,
			type: n,
			changedParentTypes: t,
			origin: e
		}, e]), e.currStackItem = null;
	}
	return o;
}, lg = class extends ge {
	constructor(e, { captureTimeout: t = 500, captureTransaction: n = (e) => !0, deleteFilter: r = () => !0, trackedOrigins: i = /* @__PURE__ */ new Set([null]), ignoreRemoteMapChanges: a = !1, doc: o = he(e) ? e[0].doc : e instanceof cf ? e : e.doc } = {}) {
		super(), this.scope = [], this.doc = o, this.addToScope(e), this.deleteFilter = r, i.add(this), this.trackedOrigins = i, this.captureTransaction = n, this.undoStack = [], this.redoStack = [], this.undoing = !1, this.redoing = !1, this.currStackItem = null, this.lastChange = 0, this.ignoreRemoteMapChanges = a, this.captureTimeout = t, this.afterTransactionHandler = (e) => {
			if (!this.captureTransaction(e) || !this.scope.some((t) => e.changedParentTypes.has(t) || t === this.doc) || !this.trackedOrigins.has(e.origin) && (!e.origin || !this.trackedOrigins.has(e.origin.constructor))) return;
			let t = this.undoing, n = this.redoing, r = t ? this.redoStack : this.undoStack;
			t ? this.stopCapturing() : n || this.clear(!1, !0);
			let i = new fd();
			e.afterState.forEach((t, n) => {
				let r = e.beforeState.get(n) || 0, a = t - r;
				a > 0 && ef(i, n, r, a);
			});
			let a = di(), o = !1;
			if (this.lastChange > 0 && a - this.lastChange < this.captureTimeout && r.length > 0 && !t && !n) {
				let t = r[r.length - 1];
				t.deletions = _d([t.deletions, e.deleteSet]), t.insertions = _d([t.insertions, i]);
			} else r.push(new og(e.deleteSet, i)), o = !0;
			!t && !n && (this.lastChange = a), pd(e, e.deleteSet, (t) => {
				t instanceof Z && this.scope.some((n) => n === e.doc || cm(n, t)) && o2(t, !0);
			});
			let s = [{
				stackItem: r[r.length - 1],
				origin: e.origin,
				type: t ? "redo" : "undo",
				changedParentTypes: e.changedParentTypes
			}, this];
			o ? this.emit("stack-item-added", s) : this.emit("stack-item-updated", s);
		}, this.destroy = this.destroy.bind(this), this.doc.on("afterTransaction", this.afterTransactionHandler), this.doc.on("destroy", this.destroy);
	}
	addToScope(e) {
		let t = new Set(this.scope);
		(e = he(e) ? e : [e]).forEach((e) => {
			t.has(e) || (t.add(e), (e instanceof G ? e.doc !== this.doc : e !== this.doc) && od("[yjs#509] Not same Y.Doc"), this.scope.push(e));
		});
	}
	addTrackedOrigin(e) {
		this.trackedOrigins.add(e);
	}
	removeTrackedOrigin(e) {
		this.trackedOrigins.delete(e);
	}
	clear(e = !0, t = !0) {
		(e && this.canUndo() || t && this.canRedo()) && this.doc.transact((n) => {
			e && (this.undoStack.forEach((e) => sg(n, this, e)), this.undoStack = []), t && (this.redoStack.forEach((e) => sg(n, this, e)), this.redoStack = []), this.emit("stack-cleared", [{
				undoStackCleared: e,
				redoStackCleared: t
			}]);
		});
	}
	stopCapturing() {
		this.lastChange = 0;
	}
	undo() {
		this.undoing = !0;
		let e;
		try {
			e = cg(this, this.undoStack, "undo");
		} finally {
			this.undoing = !1;
		}
		return e;
	}
	redo() {
		this.redoing = !0;
		let e;
		try {
			e = cg(this, this.redoStack, "redo");
		} finally {
			this.redoing = !1;
		}
		return e;
	}
	canUndo() {
		return this.undoStack.length > 0;
	}
	canRedo() {
		return this.redoStack.length > 0;
	}
	destroy() {
		this.trackedOrigins.delete(this), this.doc.off("afterTransaction", this.afterTransactionHandler), this.doc.off("destroy", this.destroy), super.destroy();
	}
};
function* ug(e) {
	let t = j(e.restDecoder);
	for (let n = 0; n < t; n++) {
		let t = j(e.restDecoder), n = e.readClient(), r = j(e.restDecoder);
		for (let i = 0; i < t; i++) {
			let t = e.readInfo();
			if (t === 10) {
				let t = j(e.restDecoder);
				yield new Q(z(n, r), t), r += t;
			} else if (31 & t) {
				let i = !(t & 192), a = new Z(z(n, r), null, (t & 128) == 128 ? e.readLeftID() : null, null, (t & 64) == 64 ? e.readRightID() : null, i ? e.readParentInfo() ? e.readString() : e.readLeftID() : null, i && (t & 32) == 32 ? e.readString() : null, u2(e, t));
				yield a, r += a.length;
			} else {
				let t = e.readLen();
				yield new J(z(n, r), t), r += t;
			}
		}
	}
}
var dg = class {
	constructor(e, t) {
		this.gen = ug(e), this.curr = null, this.done = !1, this.filterSkips = t, this.next();
	}
	next() {
		do
			this.curr = this.gen.next().value || null;
		while (this.filterSkips && this.curr !== null && this.curr.constructor === Q);
		return this.curr;
	}
}, fg = class {
	constructor(e) {
		this.currClient = 0, this.startClock = 0, this.written = 0, this.encoder = e, this.clientStructs = [];
	}
}, pg = (e) => hg(e, uf, mf), mg = (e, t) => {
	if (e.constructor === J) {
		let { client: n, clock: r } = e.id;
		return new J(z(n, r + t), e.length - t);
	}
	if (e.constructor === Q) {
		let { client: n, clock: r } = e.id;
		return new Q(z(n, r + t), e.length - t);
	}
	{
		let n = e, { client: r, clock: i } = n.id;
		return new Z(z(r, i + t), null, z(r, i + t - 1), null, n.rightOrigin, n.parent, n.parentSub, n.content.splice(t));
	}
}, hg = (e, t = ff, n = gf) => {
	if (e.length === 1) return e[0];
	let r = e.map((e) => new t(dr(e))), i = r.map((e) => new dg(e, !0)), a = null, o = new n(), s = new fg(o);
	for (; (i = i.filter((e) => e.curr !== null)).sort((e, t) => {
		if (e.curr.id.client === t.curr.id.client) {
			let n = e.curr.id.clock - t.curr.id.clock;
			return n === 0 ? e.curr.constructor === t.curr.constructor ? 0 : e.curr.constructor === Q ? 1 : -1 : n;
		}
		return t.curr.id.client - e.curr.id.client;
	}), i.length !== 0;) {
		let e = i[0], t = e.curr.id.client;
		if (a !== null) {
			let n = e.curr, r = !1;
			for (; n !== null && n.id.clock + n.length <= a.struct.id.clock + a.struct.length && n.id.client >= a.struct.id.client;) n = e.next(), r = !0;
			if (n === null || n.id.client !== t || r && n.id.clock > a.struct.id.clock + a.struct.length) continue;
			if (t !== a.struct.id.client) e_(s, a.struct, a.offset), a = {
				struct: n,
				offset: 0
			}, e.next();
			else if (a.struct.id.clock + a.struct.length < n.id.clock) {
				if (a.struct.constructor === Q) a.struct.length = n.id.clock + n.length - a.struct.id.clock;
				else {
					e_(s, a.struct, a.offset);
					let e = n.id.clock - a.struct.id.clock - a.struct.length;
					a = {
						struct: new Q(z(t, a.struct.id.clock + a.struct.length), e),
						offset: 0
					};
				}
			} else {
				let t = a.struct.id.clock + a.struct.length - n.id.clock;
				t > 0 && (a.struct.constructor === Q ? a.struct.length -= t : n = mg(n, t)), a.struct.mergeWith(n) || (e_(s, a.struct, a.offset), a = {
					struct: n,
					offset: 0
				}, e.next());
			}
		} else a = {
			struct: e.curr,
			offset: 0
		}, e.next();
		for (let n = e.curr; n !== null && n.id.client === t && n.id.clock === a.struct.id.clock + a.struct.length && n.constructor !== Q; n = e.next()) e_(s, a.struct, a.offset), a = {
			struct: n,
			offset: 0
		};
	}
	return a !== null && (e_(s, a.struct, a.offset), a = null), t_(s), rf(o, _d(r.map((e) => af(e)))), o.toUint8Array();
}, gg = (e, t, n = ff, r = gf) => {
	let i = dp(t), a = new r(), o = new fg(a), s = new n(dr(e)), c = new dg(s, !1);
	for (; c.curr;) {
		let e = c.curr, t = e.id.client, n = i.get(t) || 0;
		if (c.curr.constructor === Q) c.next();
		else if (e.id.clock + e.length > n) for (e_(o, e, S(n - e.id.clock, 0)), c.next(); c.curr && c.curr.id.client === t;) e_(o, c.curr, 0), c.next();
		else for (; c.curr && c.curr.id.client === t && c.curr.id.clock + c.curr.length <= n;) c.next();
	}
	return t_(o), rf(a, af(s)), a.toUint8Array();
}, _g = (e) => {
	e.written > 0 && (e.clientStructs.push({
		written: e.written,
		restEncoder: C(e.encoder.restEncoder)
	}), e.encoder.restEncoder = en(), e.written = 0);
}, e_ = (e, t, n) => {
	e.written > 0 && e.currClient !== t.id.client && _g(e), e.written === 0 && (e.currClient = t.id.client, e.encoder.writeClient(t.id.client), T(e.encoder.restEncoder, t.id.clock + n)), t.write(e.encoder, n), e.written++;
}, t_ = (e) => {
	_g(e);
	let t = e.encoder.restEncoder;
	T(t, e.clientStructs.length);
	for (let n = 0; n < e.clientStructs.length; n++) {
		let r = e.clientStructs[n];
		T(t, r.written), un(t, r.restEncoder);
	}
}, n_ = (e, t, n, r) => {
	let i = new n(dr(e)), a = new dg(i, !1), o = new r(), s = new fg(o);
	for (let e = a.curr; e !== null; e = a.next()) e_(s, t(e), 0);
	return t_(s), rf(o, af(i)), o.toUint8Array();
}, r_ = (e) => n_(e, fa, ff, mf), i_ = "You must not compute changes after the event-handler fired.", a_ = class {
	constructor(e, t) {
		this.target = e, this.currentTarget = e, this.transaction = t, this._changes = null, this._keys = null, this._delta = null, this._path = null;
	}
	get path() {
		return this._path ||= o_(this.currentTarget, this.target);
	}
	deletes(e) {
		return hd(this.transaction.deleteSet, e.id);
	}
	get keys() {
		if (this._keys === null) {
			if (this.transaction.doc._transactionCleanups.length === 0) throw D(i_);
			let e = /* @__PURE__ */ new Map(), t = this.target;
			this.transaction.changed.get(t).forEach((n) => {
				if (n !== null) {
					let r = t._map.get(n), i, a;
					if (this.adds(r)) {
						let e = r.left;
						for (; e !== null && this.adds(e);) e = e.left;
						if (this.deletes(r)) {
							if (e !== null && this.deletes(e)) i = "delete", a = ue(e.content.getContent());
							else return;
						} else e !== null && this.deletes(e) ? (i = "update", a = ue(e.content.getContent())) : (i = "add", a = void 0);
					} else if (this.deletes(r)) i = "delete", a = ue(r.content.getContent());
					else return;
					e.set(n, {
						action: i,
						oldValue: a
					});
				}
			}), this._keys = e;
		}
		return this._keys;
	}
	get delta() {
		return this.changes.delta;
	}
	adds(e) {
		return e.id.clock >= (this.transaction.beforeState.get(e.id.client) || 0);
	}
	get changes() {
		let e = this._changes;
		if (e === null) {
			if (this.transaction.doc._transactionCleanups.length === 0) throw D(i_);
			let t = this.target, n = le(), r = le(), i = [];
			if (e = {
				added: n,
				deleted: r,
				delta: i,
				keys: this.keys
			}, this.transaction.changed.get(t).has(null)) {
				let e = null, a = () => {
					e && i.push(e);
				};
				for (let i = t._start; i !== null; i = i.right) i.deleted ? this.deletes(i) && !this.adds(i) && ((e === null || e.delete === void 0) && (a(), e = { delete: 0 }), e.delete += i.length, r.add(i)) : this.adds(i) ? ((e === null || e.insert === void 0) && (a(), e = { insert: [] }), e.insert = e.insert.concat(i.content.getContent()), n.add(i)) : ((e === null || e.retain === void 0) && (a(), e = { retain: 0 }), e.retain += i.length);
				e !== null && e.retain === void 0 && a();
			}
			this._changes = e;
		}
		return e;
	}
}, o_ = (e, t) => {
	let n = [];
	for (; t._item !== null && t !== e;) {
		if (t._item.parentSub !== null) n.unshift(t._item.parentSub);
		else {
			let e = 0, r = t._item.parent._start;
			for (; r !== t._item && r !== null;) !r.deleted && r.countable && (e += r.length), r = r.right;
			n.unshift(e);
		}
		t = t._item.parent;
	}
	return n;
}, W = () => {
	od("Invalid access: Add Yjs type to a document before reading data.");
}, s_ = 80, c_ = 0, l_ = class {
	constructor(e, t) {
		e.marker = !0, this.p = e, this.index = t, this.timestamp = c_++;
	}
}, u_ = (e) => {
	e.timestamp = c_++;
}, d_ = (e, t, n) => {
	e.p.marker = !1, e.p = t, t.marker = !0, e.index = n, e.timestamp = c_++;
}, f_ = (e, t, n) => {
	if (e.length >= s_) {
		let r = e.reduce((e, t) => e.timestamp < t.timestamp ? e : t);
		return d_(r, t, n), r;
	}
	{
		let r = new l_(t, n);
		return e.push(r), r;
	}
}, p_ = (e, t) => {
	if (e._start === null || t === 0 || e._searchMarker === null) return null;
	let n = e._searchMarker.length === 0 ? null : e._searchMarker.reduce((e, n) => et(t - e.index) < et(t - n.index) ? e : n), r = e._start, i = 0;
	for (n !== null && (r = n.p, i = n.index, u_(n)); r.right !== null && i < t;) {
		if (!r.deleted && r.countable) {
			if (t < i + r.length) break;
			i += r.length;
		}
		r = r.right;
	}
	for (; r.left !== null && i > t;) !(r = r.left).deleted && r.countable && (i -= r.length);
	for (; r.left !== null && r.left.id.client === r.id.client && r.left.id.clock + r.left.length === r.id.clock;) !(r = r.left).deleted && r.countable && (i -= r.length);
	return n !== null && et(n.index - i) < r.parent.length / s_ ? (d_(n, r, i), n) : f_(e._searchMarker, r, i);
}, m_ = (e, t, n) => {
	for (let r = e.length - 1; r >= 0; r--) {
		let i = e[r];
		if (n > 0) {
			let t = i.p;
			for (t.marker = !1; t && (t.deleted || !t.countable);) (t = t.left) && !t.deleted && t.countable && (i.index -= t.length);
			if (t === null || t.marker === !0) {
				e.splice(r, 1);
				continue;
			}
			i.p = t, t.marker = !0;
		}
		(t < i.index || n > 0 && t === i.index) && (i.index = S(t, i.index + n));
	}
}, h_ = (e, t, n) => {
	let r = e, i = t.changedParentTypes;
	for (; v(i, e, () => []).push(n), e._item !== null;) e = e._item.parent;
	nm(r._eH, n, t);
}, G = class {
	constructor() {
		this._item = null, this._map = /* @__PURE__ */ new Map(), this._start = null, this.doc = null, this._length = 0, this._eH = _p(), this._dEH = _p(), this._searchMarker = null;
	}
	get parent() {
		return this._item ? this._item.parent : null;
	}
	_integrate(e, t) {
		this.doc = e, this._item = t;
	}
	_copy() {
		throw O();
	}
	clone() {
		throw O();
	}
	_write(e) {}
	get _first() {
		let e = this._start;
		for (; e !== null && e.deleted;) e = e.right;
		return e;
	}
	_callObserver(e, t) {
		!e.local && this._searchMarker && (this._searchMarker.length = 0);
	}
	observe(e) {
		em(this._eH, e);
	}
	observeDeep(e) {
		em(this._dEH, e);
	}
	unobserve(e) {
		tm(this._eH, e);
	}
	unobserveDeep(e) {
		tm(this._dEH, e);
	}
	toJSON() {}
}, g_ = (e, t, n) => {
	e.doc ?? W(), t < 0 && (t = e._length + t), n < 0 && (n = e._length + n);
	let r = n - t, i = [], a = e._start;
	for (; a !== null && r > 0;) {
		if (a.countable && !a.deleted) {
			let e = a.content.getContent();
			if (e.length <= t) t -= e.length;
			else {
				for (let n = t; n < e.length && r > 0; n++) i.push(e[n]), r--;
				t = 0;
			}
		}
		a = a.right;
	}
	return i;
}, __ = (e) => {
	e.doc ?? W();
	let t = [], n = e._start;
	for (; n !== null;) {
		if (n.countable && !n.deleted) {
			let e = n.content.getContent();
			for (let n = 0; n < e.length; n++) t.push(e[n]);
		}
		n = n.right;
	}
	return t;
}, e1 = (e, t) => {
	let n = [], r = e._start;
	for (; r !== null;) {
		if (r.countable && sh(r, t)) {
			let e = r.content.getContent();
			for (let t = 0; t < e.length; t++) n.push(e[t]);
		}
		r = r.right;
	}
	return n;
}, t1 = (e, t) => {
	let n = 0, r = e._start;
	for (e.doc ?? W(); r !== null;) {
		if (r.countable && !r.deleted) {
			let i = r.content.getContent();
			for (let r = 0; r < i.length; r++) t(i[r], n++, e);
		}
		r = r.right;
	}
}, n1 = (e, t) => {
	let n = [];
	return t1(e, (r, i) => {
		n.push(t(r, i, e));
	}), n;
}, r1 = (e) => {
	let t = e._start, n = null, r = 0;
	return {
		[Symbol.iterator]() {
			return this;
		},
		next: () => {
			if (n === null) {
				for (; t !== null && t.deleted;) t = t.right;
				if (t === null) return {
					done: !0,
					value: void 0
				};
				n = t.content.getContent(), r = 0, t = t.right;
			}
			let e = n[r++];
			return n.length <= r && (n = null), {
				done: !1,
				value: e
			};
		}
	};
}, i1 = (e, t) => {
	e.doc ?? W();
	let n = p_(e, t), r = e._start;
	for (n !== null && (r = n.p, t -= n.index); r !== null; r = r.right) if (!r.deleted && r.countable) {
		if (t < r.length) return r.content.getContent()[t];
		t -= r.length;
	}
}, a1 = (e, t, n, r) => {
	let i = n, a = e.doc, o = a.clientID, s = a.store, c = n === null ? t._start : n.right, l = [], u = () => {
		l.length > 0 && (i = new Z(z(o, B(s, o)), i, i && i.lastId, c, c && c.id, t, null, new uy(l)), i.integrate(e, 0), l = []);
	};
	r.forEach((n) => {
		if (n === null) l.push(n);
		else switch (n.constructor) {
			case Number:
			case Object:
			case Boolean:
			case Array:
			case String:
				l.push(n);
				break;
			default: switch (u(), n.constructor) {
				case Uint8Array:
				case ArrayBuffer:
					i = new Z(z(o, B(s, o)), i, i && i.lastId, c, c && c.id, t, null, new hv(new Uint8Array(n))), i.integrate(e, 0);
					break;
				case cf:
					i = new Z(z(o, B(s, o)), i, i && i.lastId, c, c && c.id, t, null, new ny(n)), i.integrate(e, 0);
					break;
				default: if (n instanceof G) i = new Z(z(o, B(s, o)), i, i && i.lastId, c, c && c.id, t, null, new X(n)), i.integrate(e, 0);
				else throw Error("Unexpected content type in insert operation");
			}
		}
	}), u();
}, o1 = () => D("Length exceeded!"), s1 = (e, t, n, r) => {
	if (n > t._length) throw o1();
	if (n === 0) return t._searchMarker && m_(t._searchMarker, n, r.length), a1(e, t, null, r);
	let i = n, a = p_(t, n), o = t._start;
	for (a !== null && (o = a.p, (n -= a.index) === 0 && (o = o.prev, n += o && o.countable && !o.deleted ? o.length : 0)); o !== null; o = o.right) if (!o.deleted && o.countable) {
		if (n <= o.length) {
			n < o.length && H(e, z(o.id.client, o.id.clock + n));
			break;
		}
		n -= o.length;
	}
	return t._searchMarker && m_(t._searchMarker, i, r.length), a1(e, t, o, r);
}, c1 = (e, t, n) => {
	let r = (t._searchMarker || []).reduce((e, t) => t.index > e.index ? t : e, {
		index: 0,
		p: t._start
	}).p;
	if (r) for (; r.right;) r = r.right;
	return a1(e, t, r, n);
}, l1 = (e, t, n, r) => {
	if (r === 0) return;
	let i = n, a = r, o = p_(t, n), s = t._start;
	for (o !== null && (s = o.p, n -= o.index); s !== null && n > 0; s = s.right) !s.deleted && s.countable && (n < s.length && H(e, z(s.id.client, s.id.clock + n)), n -= s.length);
	for (; r > 0 && s !== null;) s.deleted || (r < s.length && H(e, z(s.id.client, s.id.clock + r)), s.delete(e), r -= s.length), s = s.right;
	if (r > 0) throw o1();
	t._searchMarker && m_(t._searchMarker, i, -a + r);
}, u1 = (e, t, n) => {
	let r = t._map.get(n);
	r !== void 0 && r.delete(e);
}, d1 = (e, t, n, r) => {
	let i = t._map.get(n) || null, a = e.doc, o = a.clientID, s;
	if (r == null) s = new uy([r]);
	else switch (r.constructor) {
		case Number:
		case Object:
		case Boolean:
		case Array:
		case String:
		case Date:
		case BigInt:
			s = new uy([r]);
			break;
		case Uint8Array:
			s = new hv(r);
			break;
		case cf:
			s = new ny(r);
			break;
		default: if (r instanceof G) s = new X(r);
		else throw Error("Unexpected content type");
	}
	new Z(z(o, B(a.store, o)), i, i && i.lastId, null, null, t, n, s).integrate(e, 0);
}, f1 = (e, t) => {
	e.doc ?? W();
	let n = e._map.get(t);
	return n !== void 0 && !n.deleted ? n.content.getContent()[n.length - 1] : void 0;
}, p1 = (e) => {
	let t = {};
	return e.doc ?? W(), e._map.forEach((e, n) => {
		e.deleted || (t[n] = e.content.getContent()[e.length - 1]);
	}), t;
}, m1 = (e, t) => {
	e.doc ?? W();
	let n = e._map.get(t);
	return n !== void 0 && !n.deleted;
}, h1 = (e, t) => {
	let n = {};
	return e._map.forEach((e, r) => {
		let i = e;
		for (; i !== null && (!t.sv.has(i.id.client) || i.id.clock >= (t.sv.get(i.id.client) || 0));) i = i.left;
		i !== null && sh(i, t) && (n[r] = i.content.getContent()[i.length - 1]);
	}), n;
}, g1 = (e) => (e.doc ?? W(), ld(e._map.entries(), (e) => !e[1].deleted)), _1 = class extends a_ {}, e0 = class e extends G {
	constructor() {
		super(), this._prelimContent = [], this._searchMarker = [];
	}
	static from(t) {
		let n = new e();
		return n.push(t), n;
	}
	_integrate(e, t) {
		super._integrate(e, t), this.insert(0, this._prelimContent), this._prelimContent = null;
	}
	_copy() {
		return new e();
	}
	clone() {
		let t = new e();
		return t.insert(0, this.toArray().map((e) => e instanceof G ? e.clone() : e)), t;
	}
	get length() {
		return this.doc ?? W(), this._length;
	}
	_callObserver(e, t) {
		super._callObserver(e, t), h_(this, e, new _1(this, e));
	}
	insert(e, t) {
		this.doc === null ? this._prelimContent.splice(e, 0, ...t) : U(this.doc, (n) => {
			s1(n, this, e, t);
		});
	}
	push(e) {
		this.doc === null ? this._prelimContent.push(...e) : U(this.doc, (t) => {
			c1(t, this, e);
		});
	}
	unshift(e) {
		this.insert(0, e);
	}
	delete(e, t = 1) {
		this.doc === null ? this._prelimContent.splice(e, t) : U(this.doc, (n) => {
			l1(n, this, e, t);
		});
	}
	get(e) {
		return i1(this, e);
	}
	toArray() {
		return __(this);
	}
	slice(e = 0, t = this.length) {
		return g_(this, e, t);
	}
	toJSON() {
		return this.map((e) => e instanceof G ? e.toJSON() : e);
	}
	map(e) {
		return n1(this, e);
	}
	forEach(e) {
		t1(this, e);
	}
	[Symbol.iterator]() {
		return r1(this);
	}
	_write(e) {
		e.writeTypeRef(hy);
	}
}, t0 = (e) => new e0(), n0 = class extends a_ {
	constructor(e, t, n) {
		super(e, t), this.keysChanged = n;
	}
}, r0 = class e extends G {
	constructor(e) {
		super(), this._prelimContent = null, this._prelimContent = e === void 0 ? /* @__PURE__ */ new Map() : new Map(e);
	}
	_integrate(e, t) {
		super._integrate(e, t), this._prelimContent.forEach((e, t) => {
			this.set(t, e);
		}), this._prelimContent = null;
	}
	_copy() {
		return new e();
	}
	clone() {
		let t = new e();
		return this.forEach((e, n) => {
			t.set(n, e instanceof G ? e.clone() : e);
		}), t;
	}
	_callObserver(e, t) {
		h_(this, e, new n0(this, e, t));
	}
	toJSON() {
		this.doc ?? W();
		let e = {};
		return this._map.forEach((t, n) => {
			if (!t.deleted) {
				let r = t.content.getContent()[t.length - 1];
				e[n] = r instanceof G ? r.toJSON() : r;
			}
		}), e;
	}
	get size() {
		return [...g1(this)].length;
	}
	keys() {
		return ud(g1(this), (e) => e[0]);
	}
	values() {
		return ud(g1(this), (e) => e[1].content.getContent()[e[1].length - 1]);
	}
	entries() {
		return ud(g1(this), (e) => [e[0], e[1].content.getContent()[e[1].length - 1]]);
	}
	forEach(e) {
		this.doc ?? W(), this._map.forEach((t, n) => {
			t.deleted || e(t.content.getContent()[t.length - 1], n, this);
		});
	}
	[Symbol.iterator]() {
		return this.entries();
	}
	delete(e) {
		this.doc === null ? this._prelimContent.delete(e) : U(this.doc, (t) => {
			u1(t, this, e);
		});
	}
	set(e, t) {
		return this.doc === null ? this._prelimContent.set(e, t) : U(this.doc, (n) => {
			d1(n, this, e, t);
		}), t;
	}
	get(e) {
		return f1(this, e);
	}
	has(e) {
		return m1(this, e);
	}
	clear() {
		this.doc === null ? this._prelimContent.clear() : U(this.doc, (e) => {
			this.forEach(function(t, n, r) {
				u1(e, r, n);
			});
		});
	}
	_write(e) {
		e.writeTypeRef(gy);
	}
}, i0 = (e) => new r0(), a0 = (e, t) => e === t || typeof e == "object" && typeof t == "object" && e && t && ca(e, t), o0 = class {
	constructor(e, t, n, r) {
		this.left = e, this.right = t, this.index = n, this.currentAttributes = r;
	}
	forward() {
		this.right === null && k(), this.right.content.constructor === Y ? this.right.deleted || u0(this.currentAttributes, this.right.content) : this.right.deleted || (this.index += this.right.length), this.left = this.right, this.right = this.right.right;
	}
}, s0 = (e, t, n) => {
	for (; t.right !== null && n > 0;) t.right.content.constructor === Y ? t.right.deleted || u0(t.currentAttributes, t.right.content) : t.right.deleted || (n < t.right.length && H(e, z(t.right.id.client, t.right.id.clock + n)), t.index += t.right.length, n -= t.right.length), t.left = t.right, t.right = t.right.right;
	return t;
}, c0 = (e, t, n, r) => {
	let i = /* @__PURE__ */ new Map(), a = r ? p_(t, n) : null;
	return a ? s0(e, new o0(a.p.left, a.p, a.index, i), n - a.index) : s0(e, new o0(null, t._start, 0, i), n);
}, l0 = (e, t, n, r) => {
	for (; n.right !== null && (n.right.deleted === !0 || n.right.content.constructor === Y && a0(r.get(n.right.content.key), n.right.content.value));) n.right.deleted || r.delete(n.right.content.key), n.forward();
	let i = e.doc, a = i.clientID;
	r.forEach((r, o) => {
		let s = n.left, c = n.right, l = new Z(z(a, B(i.store, a)), s, s && s.lastId, c, c && c.id, t, null, new Y(o, r));
		l.integrate(e, 0), n.right = l, n.forward();
	});
}, u0 = (e, t) => {
	let { key: n, value: r } = t;
	r === null ? e.delete(n) : e.set(n, r);
}, d0 = (e, t) => {
	for (; e.right !== null && (e.right.deleted || e.right.content.constructor === Y && a0(t[e.right.content.key] ?? null, e.right.content.value));) e.forward();
}, f0 = (e, t, n, r) => {
	let i = e.doc, a = i.clientID, o = /* @__PURE__ */ new Map();
	for (let s in r) {
		let c = r[s], l = n.currentAttributes.get(s) ?? null;
		if (!a0(l, c)) {
			o.set(s, l);
			let { left: r, right: u } = n;
			n.right = new Z(z(a, B(i.store, a)), r, r && r.lastId, u, u && u.id, t, null, new Y(s, c)), n.right.integrate(e, 0), n.forward();
		}
	}
	return o;
}, p0 = (e, t, n, r, i) => {
	n.currentAttributes.forEach((e, t) => {
		i[t] === void 0 && (i[t] = null);
	});
	let a = e.doc, o = a.clientID;
	d0(n, i);
	let s = f0(e, t, n, i), c = r.constructor === String ? new fy(r) : r instanceof G ? new X(r) : new iy(r), { left: l, right: u, index: d } = n;
	t._searchMarker && m_(t._searchMarker, n.index, c.getLength()), (u = new Z(z(o, B(a.store, o)), l, l && l.lastId, u, u && u.id, t, null, c)).integrate(e, 0), n.right = u, n.index = d, n.forward(), l0(e, t, n, s);
}, m0 = (e, t, n, r, i) => {
	let a = e.doc, o = a.clientID;
	d0(n, i);
	let s = f0(e, t, n, i);
	e: for (; n.right !== null && (r > 0 || s.size > 0 && (n.right.deleted || n.right.content.constructor === Y));) {
		if (!n.right.deleted) switch (n.right.content.constructor) {
			case Y: {
				let { key: t, value: a } = n.right.content, o = i[t];
				if (o !== void 0) {
					if (a0(o, a)) s.delete(t);
					else {
						if (r === 0) break e;
						s.set(t, a);
					}
					n.right.delete(e);
				} else n.currentAttributes.set(t, a);
				break;
			}
			default: r < n.right.length && H(e, z(n.right.id.client, n.right.id.clock + r)), r -= n.right.length;
		}
		n.forward();
	}
	if (r > 0) {
		let i = "";
		for (; r > 0; r--) i += "\n";
		n.right = new Z(z(o, B(a.store, o)), n.left, n.left && n.left.lastId, n.right, n.right && n.right.id, t, null, new fy(i)), n.right.integrate(e, 0), n.forward();
	}
	l0(e, t, n, s);
}, h0 = (e, t, n, r, i) => {
	let a = t, o = _();
	for (; a && (!a.countable || a.deleted);) {
		if (!a.deleted && a.content.constructor === Y) {
			let e = a.content;
			o.set(e.key, e);
		}
		a = a.right;
	}
	let s = 0, c = !1;
	for (; t !== a;) {
		if (n === t && (c = !0), !t.deleted) {
			let n = t.content;
			switch (n.constructor) {
				case Y: {
					let { key: a, value: l } = n, u = r.get(a) ?? null;
					(o.get(a) !== n || u === l) && (t.delete(e), s++, !c && (i.get(a) ?? null) === l && u !== l && (u === null ? i.delete(a) : i.set(a, u))), !c && !t.deleted && u0(i, n);
				}
			}
		}
		t = t.right;
	}
	return s;
}, g0 = (e, t) => {
	for (; t && t.right && (t.right.deleted || !t.right.countable);) t = t.right;
	let n = /* @__PURE__ */ new Set();
	for (; t && (t.deleted || !t.countable);) {
		if (!t.deleted && t.content.constructor === Y) {
			let r = t.content.key;
			n.has(r) ? t.delete(e) : n.add(r);
		}
		t = t.left;
	}
}, _0 = (e) => {
	let t = 0;
	return U(e.doc, (n) => {
		let r = e._start, i = e._start, a = _(), o = oe(a);
		for (; i;) i.deleted === !1 && (i.content.constructor === Y ? u0(o, i.content) : (t += h0(n, r, i, a, o), a = oe(o), r = i)), i = i.right;
	}), t;
}, ev = (e) => {
	let t = /* @__PURE__ */ new Set(), n = e.doc;
	for (let [r, i] of e.afterState.entries()) {
		let a = e.beforeState.get(r) || 0;
		i !== a && gh(e, n.store.clients.get(r), a, i, (e) => {
			!e.deleted && e.content.constructor === Y && e.constructor !== J && t.add(e.parent);
		});
	}
	U(n, (n) => {
		pd(e, e.deleteSet, (e) => {
			if (e instanceof J || !e.parent._hasFormatting || t.has(e.parent)) return;
			let r = e.parent;
			e.content.constructor === Y ? t.add(r) : g0(n, e);
		});
		for (let e of t) _0(e);
	});
}, tv = (e, t, n) => {
	let r = n, i = oe(t.currentAttributes), a = t.right;
	for (; n > 0 && t.right !== null;) {
		if (t.right.deleted === !1) switch (t.right.content.constructor) {
			case X:
			case iy:
			case fy: n < t.right.length && H(e, z(t.right.id.client, t.right.id.clock + n)), n -= t.right.length, t.right.delete(e);
		}
		t.forward();
	}
	a && h0(e, a, t.right, i, t.currentAttributes);
	let o = (t.left || t.right).parent;
	return o._searchMarker && m_(o._searchMarker, t.index, -r + n), t;
}, nv = class extends a_ {
	constructor(e, t, n) {
		super(e, t), this.childListChanged = !1, this.keysChanged = /* @__PURE__ */ new Set(), n.forEach((e) => {
			e === null ? this.childListChanged = !0 : this.keysChanged.add(e);
		});
	}
	get changes() {
		if (this._changes === null) {
			let e = {
				keys: this.keys,
				delta: this.delta,
				added: /* @__PURE__ */ new Set(),
				deleted: /* @__PURE__ */ new Set()
			};
			this._changes = e;
		}
		return this._changes;
	}
	get delta() {
		if (this._delta === null) {
			let e = this.target.doc, t = [];
			U(e, (e) => {
				let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = this.target._start, a = null, o = {}, s = "", c = 0, l = 0, u = () => {
					if (a !== null) {
						let e = null;
						switch (a) {
							case "delete":
								l > 0 && (e = { delete: l }), l = 0;
								break;
							case "insert":
								(typeof s == "object" || s.length > 0) && (e = { insert: s }, n.size > 0 && (e.attributes = {}, n.forEach((t, n) => {
									t !== null && (e.attributes[n] = t);
								}))), s = "";
								break;
							case "retain": c > 0 && (e = { retain: c }, aa(o) || (e.attributes = ta({}, o))), c = 0;
						}
						e && t.push(e), a = null;
					}
				};
				for (; i !== null;) {
					switch (i.content.constructor) {
						case X:
						case iy:
							this.adds(i) ? this.deletes(i) || (u(), a = "insert", s = i.content.getContent()[0], u()) : this.deletes(i) ? (a !== "delete" && (u(), a = "delete"), l += 1) : i.deleted || (a !== "retain" && (u(), a = "retain"), c += 1);
							break;
						case fy:
							this.adds(i) ? this.deletes(i) || (a !== "insert" && (u(), a = "insert"), s += i.content.str) : this.deletes(i) ? (a !== "delete" && (u(), a = "delete"), l += i.length) : i.deleted || (a !== "retain" && (u(), a = "retain"), c += i.length);
							break;
						case Y: {
							let { key: t, value: s } = i.content;
							if (this.adds(i)) this.deletes(i) || (a0(n.get(t) ?? null, s) ? s !== null && i.delete(e) : (a === "retain" && u(), a0(s, r.get(t) ?? null) ? delete o[t] : o[t] = s));
							else if (this.deletes(i)) {
								r.set(t, s);
								let e = n.get(t) ?? null;
								a0(e, s) || (a === "retain" && u(), o[t] = e);
							} else if (!i.deleted) {
								r.set(t, s);
								let n = o[t];
								n !== void 0 && (a0(n, s) ? n !== null && i.delete(e) : (a === "retain" && u(), s === null ? delete o[t] : o[t] = s));
							}
							i.deleted || (a === "insert" && u(), u0(n, i.content));
						}
					}
					i = i.right;
				}
				for (u(); t.length > 0;) {
					let e = t[t.length - 1];
					if (e.retain !== void 0 && e.attributes === void 0) t.pop();
					else break;
				}
			}), this._delta = t;
		}
		return this._delta;
	}
}, rv = class e extends G {
	constructor(e) {
		super(), this._pending = e === void 0 ? [] : [() => this.insert(0, e)], this._searchMarker = [], this._hasFormatting = !1;
	}
	get length() {
		return this.doc ?? W(), this._length;
	}
	_integrate(e, t) {
		super._integrate(e, t);
		try {
			this._pending.forEach((e) => e());
		} catch (e) {
			console.error(e);
		}
		this._pending = null;
	}
	_copy() {
		return new e();
	}
	clone() {
		let t = new e();
		return t.applyDelta(this.toDelta()), t;
	}
	_callObserver(e, t) {
		super._callObserver(e, t);
		let n = new nv(this, e, t);
		h_(this, e, n), !e.local && this._hasFormatting && (e._needFormattingCleanup = !0);
	}
	toString() {
		this.doc ?? W();
		let e = "", t = this._start;
		for (; t !== null;) !t.deleted && t.countable && t.content.constructor === fy && (e += t.content.str), t = t.right;
		return e;
	}
	toJSON() {
		return this.toString();
	}
	applyDelta(e, { sanitize: t = !0 } = {}) {
		this.doc === null ? this._pending.push(() => this.applyDelta(e)) : U(this.doc, (n) => {
			let r = new o0(null, this._start, 0, /* @__PURE__ */ new Map());
			for (let i = 0; i < e.length; i++) {
				let a = e[i];
				if (a.insert !== void 0) {
					let o = !t && typeof a.insert == "string" && i === e.length - 1 && r.right === null && a.insert.slice(-1) === "\n" ? a.insert.slice(0, -1) : a.insert;
					(typeof o != "string" || o.length > 0) && p0(n, this, r, o, a.attributes || {});
				} else a.retain === void 0 ? a.delete !== void 0 && tv(n, r, a.delete) : m0(n, this, r, a.retain, a.attributes || {});
			}
		});
	}
	toDelta(e, t, n) {
		this.doc ?? W();
		let r = [], i = /* @__PURE__ */ new Map(), a = this.doc, o = "", s = this._start;
		function c() {
			if (o.length > 0) {
				let e = {}, t = !1;
				i.forEach((n, r) => {
					t = !0, e[r] = n;
				});
				let n = { insert: o };
				t && (n.attributes = e), r.push(n), o = "";
			}
		}
		let l = () => {
			for (; s !== null;) {
				if (sh(s, e) || t !== void 0 && sh(s, t)) switch (s.content.constructor) {
					case fy: {
						let r = i.get("ychange");
						e !== void 0 && !sh(s, e) ? (r === void 0 || r.user !== s.id.client || r.type !== "removed") && (c(), i.set("ychange", n ? n("removed", s.id) : { type: "removed" })) : t !== void 0 && !sh(s, t) ? (r === void 0 || r.user !== s.id.client || r.type !== "added") && (c(), i.set("ychange", n ? n("added", s.id) : { type: "added" })) : r !== void 0 && (c(), i.delete("ychange")), o += s.content.str;
						break;
					}
					case X:
					case iy: {
						c();
						let e = { insert: s.content.getContent()[0] };
						if (i.size > 0) {
							let t = {};
							e.attributes = t, i.forEach((e, n) => {
								t[n] = e;
							});
						}
						r.push(e);
						break;
					}
					case Y: sh(s, e) && (c(), u0(i, s.content));
				}
				s = s.right;
			}
			c();
		};
		return e || t ? U(a, (n) => {
			e && ch(n, e), t && ch(n, t), l();
		}, "cleanup") : l(), r;
	}
	insert(e, t, n) {
		if (t.length <= 0) return;
		let r = this.doc;
		r === null ? this._pending.push(() => this.insert(e, t, n)) : U(r, (r) => {
			let i = c0(r, this, e, !n);
			n || (n = {}, i.currentAttributes.forEach((e, t) => {
				n[t] = e;
			})), p0(r, this, i, t, n);
		});
	}
	insertEmbed(e, t, n) {
		let r = this.doc;
		r === null ? this._pending.push(() => this.insertEmbed(e, t, n || {})) : U(r, (r) => {
			let i = c0(r, this, e, !n);
			p0(r, this, i, t, n || {});
		});
	}
	delete(e, t) {
		if (t === 0) return;
		let n = this.doc;
		n === null ? this._pending.push(() => this.delete(e, t)) : U(n, (n) => {
			tv(n, c0(n, this, e, !0), t);
		});
	}
	format(e, t, n) {
		if (t === 0) return;
		let r = this.doc;
		r === null ? this._pending.push(() => this.format(e, t, n)) : U(r, (r) => {
			let i = c0(r, this, e, !1);
			i.right !== null && m0(r, this, i, t, n);
		});
	}
	removeAttribute(e) {
		this.doc === null ? this._pending.push(() => this.removeAttribute(e)) : U(this.doc, (t) => {
			u1(t, this, e);
		});
	}
	setAttribute(e, t) {
		this.doc === null ? this._pending.push(() => this.setAttribute(e, t)) : U(this.doc, (n) => {
			d1(n, this, e, t);
		});
	}
	getAttribute(e) {
		return f1(this, e);
	}
	getAttributes() {
		return p1(this);
	}
	_write(e) {
		e.writeTypeRef(_y);
	}
}, iv = (e) => new rv(), av = class {
	constructor(e, t = () => !0) {
		this._filter = t, this._root = e, this._currentNode = e._start, this._firstCall = !0, e.doc ?? W();
	}
	[Symbol.iterator]() {
		return this;
	}
	next() {
		let e = this._currentNode, t = e && e.content && e.content.type;
		if (e !== null && (!this._firstCall || e.deleted || !this._filter(t))) do
			if (t = e.content.type, !e.deleted && (t.constructor === K || t.constructor === ov) && t._start !== null) e = t._start;
			else for (; e !== null;) {
				let t = e.next;
				if (t !== null) {
					e = t;
					break;
				}
				e = e.parent === this._root ? null : e.parent._item;
			}
		while (e !== null && (e.deleted || !this._filter(e.content.type)));
		return this._firstCall = !1, e === null ? {
			value: void 0,
			done: !0
		} : (this._currentNode = e, {
			value: e.content.type,
			done: !1
		});
	}
}, ov = class e extends G {
	constructor() {
		super(), this._prelimContent = [];
	}
	get firstChild() {
		let e = this._first;
		return e ? e.content.getContent()[0] : null;
	}
	_integrate(e, t) {
		super._integrate(e, t), this.insert(0, this._prelimContent), this._prelimContent = null;
	}
	_copy() {
		return new e();
	}
	clone() {
		let t = new e();
		return t.insert(0, this.toArray().map((e) => e instanceof G ? e.clone() : e)), t;
	}
	get length() {
		return this.doc ?? W(), this._prelimContent === null ? this._length : this._prelimContent.length;
	}
	createTreeWalker(e) {
		return new av(this, e);
	}
	querySelector(e) {
		e = e.toUpperCase();
		let t = new av(this, (t) => t.nodeName && t.nodeName.toUpperCase() === e).next();
		return t.done ? null : t.value;
	}
	querySelectorAll(e) {
		return e = e.toUpperCase(), y(new av(this, (t) => t.nodeName && t.nodeName.toUpperCase() === e));
	}
	_callObserver(e, t) {
		h_(this, e, new lv(this, t, e));
	}
	toString() {
		return n1(this, (e) => e.toString()).join("");
	}
	toJSON() {
		return this.toString();
	}
	toDOM(e = document, t = {}, n) {
		let r = e.createDocumentFragment();
		return n !== void 0 && n._createAssociation(r, this), t1(this, (i) => {
			r.insertBefore(i.toDOM(e, t, n), null);
		}), r;
	}
	insert(e, t) {
		this.doc === null ? this._prelimContent.splice(e, 0, ...t) : U(this.doc, (n) => {
			s1(n, this, e, t);
		});
	}
	insertAfter(e, t) {
		if (this.doc !== null) U(this.doc, (n) => {
			let r = e && e instanceof G ? e._item : e;
			a1(n, this, r, t);
		});
		else {
			let n = this._prelimContent, r = e === null ? 0 : n.findIndex((t) => t === e) + 1;
			if (r === 0 && e !== null) throw D("Reference item not found");
			n.splice(r, 0, ...t);
		}
	}
	delete(e, t = 1) {
		this.doc === null ? this._prelimContent.splice(e, t) : U(this.doc, (n) => {
			l1(n, this, e, t);
		});
	}
	toArray() {
		return __(this);
	}
	push(e) {
		this.insert(this.length, e);
	}
	unshift(e) {
		this.insert(0, e);
	}
	get(e) {
		return i1(this, e);
	}
	slice(e = 0, t = this.length) {
		return g_(this, e, t);
	}
	forEach(e) {
		t1(this, e);
	}
	_write(e) {
		e.writeTypeRef(t2);
	}
}, sv = (e) => new ov(), K = class e extends ov {
	constructor(e = "UNDEFINED") {
		super(), this.nodeName = e, this._prelimAttrs = /* @__PURE__ */ new Map();
	}
	get nextSibling() {
		let e = this._item ? this._item.next : null;
		return e ? e.content.type : null;
	}
	get prevSibling() {
		let e = this._item ? this._item.prev : null;
		return e ? e.content.type : null;
	}
	_integrate(e, t) {
		super._integrate(e, t), this._prelimAttrs.forEach((e, t) => {
			this.setAttribute(t, e);
		}), this._prelimAttrs = null;
	}
	_copy() {
		return new e(this.nodeName);
	}
	clone() {
		let t = new e(this.nodeName);
		return ra(this.getAttributes(), (e, n) => {
			t.setAttribute(n, e);
		}), t.insert(0, this.toArray().map((e) => e instanceof G ? e.clone() : e)), t;
	}
	toString() {
		let e = this.getAttributes(), t = [], n = [];
		for (let t in e) n.push(t);
		n.sort();
		let r = n.length;
		for (let i = 0; i < r; i++) {
			let r = n[i];
			t.push(r + "=\"" + e[r] + "\"");
		}
		let i = this.nodeName.toLocaleLowerCase();
		return `<${i}${t.length > 0 ? " " + t.join(" ") : ""}>${super.toString()}</${i}>`;
	}
	removeAttribute(e) {
		this.doc === null ? this._prelimAttrs.delete(e) : U(this.doc, (t) => {
			u1(t, this, e);
		});
	}
	setAttribute(e, t) {
		this.doc === null ? this._prelimAttrs.set(e, t) : U(this.doc, (n) => {
			d1(n, this, e, t);
		});
	}
	getAttribute(e) {
		return f1(this, e);
	}
	hasAttribute(e) {
		return m1(this, e);
	}
	getAttributes(e) {
		return e ? h1(this, e) : p1(this);
	}
	toDOM(e = document, t = {}, n) {
		let r = e.createElement(this.nodeName), i = this.getAttributes();
		for (let e in i) {
			let t = i[e];
			typeof t == "string" && r.setAttribute(e, t);
		}
		return t1(this, (i) => {
			r.appendChild(i.toDOM(e, t, n));
		}), n !== void 0 && n._createAssociation(r, this), r;
	}
	_write(e) {
		e.writeTypeRef(e2), e.writeKey(this.nodeName);
	}
}, cv = (e) => new K(e.readKey()), lv = class extends a_ {
	constructor(e, t, n) {
		super(e, n), this.childListChanged = !1, this.attributesChanged = /* @__PURE__ */ new Set(), t.forEach((e) => {
			e === null ? this.childListChanged = !0 : this.attributesChanged.add(e);
		});
	}
}, uv = class e extends r0 {
	constructor(e) {
		super(), this.hookName = e;
	}
	_copy() {
		return new e(this.hookName);
	}
	clone() {
		let t = new e(this.hookName);
		return this.forEach((e, n) => {
			t.set(n, e);
		}), t;
	}
	toDOM(e = document, t = {}, n) {
		let r = t[this.hookName], i;
		return (i = r === void 0 ? document.createElement(this.hookName) : r.createDom(this)).setAttribute("data-yjs-hook", this.hookName), n !== void 0 && n._createAssociation(i, this), i;
	}
	_write(e) {
		e.writeTypeRef(n2), e.writeKey(this.hookName);
	}
}, dv = (e) => new uv(e.readKey()), q = class e extends rv {
	get nextSibling() {
		let e = this._item ? this._item.next : null;
		return e ? e.content.type : null;
	}
	get prevSibling() {
		let e = this._item ? this._item.prev : null;
		return e ? e.content.type : null;
	}
	_copy() {
		return new e();
	}
	clone() {
		let t = new e();
		return t.applyDelta(this.toDelta()), t;
	}
	toDOM(e = document, t, n) {
		let r = e.createTextNode(this.toString());
		return n !== void 0 && n._createAssociation(r, this), r;
	}
	toString() {
		return this.toDelta().map((e) => {
			let t = [];
			for (let n in e.attributes) {
				let r = [];
				for (let t in e.attributes[n]) r.push({
					key: t,
					value: e.attributes[n][t]
				});
				r.sort((e, t) => e.key < t.key ? -1 : 1), t.push({
					nodeName: n,
					attrs: r
				});
			}
			t.sort((e, t) => e.nodeName < t.nodeName ? -1 : 1);
			let n = "";
			for (let e = 0; e < t.length; e++) {
				let r = t[e];
				n += `<${r.nodeName}`;
				for (let e = 0; e < r.attrs.length; e++) {
					let t = r.attrs[e];
					n += ` ${t.key}="${t.value}"`;
				}
				n += ">";
			}
			n += e.insert;
			for (let e = t.length - 1; e >= 0; e--) n += `</${t[e].nodeName}>`;
			return n;
		}).join("");
	}
	toJSON() {
		return this.toString();
	}
	_write(e) {
		e.writeTypeRef(r2);
	}
}, fv = (e) => new q(), pv = class {
	constructor(e, t) {
		this.id = e, this.length = t;
	}
	get deleted() {
		throw O();
	}
	mergeWith(e) {
		return !1;
	}
	write(e, t, n) {
		throw O();
	}
	integrate(e, t) {
		throw O();
	}
}, mv = 0, J = class extends pv {
	get deleted() {
		return !0;
	}
	delete() {}
	mergeWith(e) {
		return this.constructor === e.constructor && (this.length += e.length, !0);
	}
	integrate(e, t) {
		t > 0 && (this.id.clock += t, this.length -= t), dh(e.doc.store, this);
	}
	write(e, t) {
		e.writeInfo(mv), e.writeLen(this.length - t);
	}
	getMissing(e, t) {
		return null;
	}
}, hv = class e {
	constructor(e) {
		this.content = e;
	}
	getLength() {
		return 1;
	}
	getContent() {
		return [this.content];
	}
	isCountable() {
		return !0;
	}
	copy() {
		return new e(this.content);
	}
	splice(e) {
		throw O();
	}
	mergeWith(e) {
		return !1;
	}
	integrate(e, t) {}
	delete(e) {}
	gc(e) {}
	write(e, t) {
		e.writeBuf(this.content);
	}
	getRef() {
		return 3;
	}
}, gv = (e) => new hv(e.readBuf()), _v = class e {
	constructor(e) {
		this.len = e;
	}
	getLength() {
		return this.len;
	}
	getContent() {
		return [];
	}
	isCountable() {
		return !1;
	}
	copy() {
		return new e(this.len);
	}
	splice(t) {
		let n = new e(this.len - t);
		return this.len = t, n;
	}
	mergeWith(e) {
		return this.len += e.len, !0;
	}
	integrate(e, t) {
		ef(e.deleteSet, t.id.client, t.id.clock, this.len), t.markDeleted();
	}
	delete(e) {}
	gc(e) {}
	write(e, t) {
		e.writeLen(this.len - t);
	}
	getRef() {
		return 1;
	}
}, ey = (e) => new _v(e.readLen()), ty = (e, t) => new cf({
	guid: e,
	...t,
	shouldLoad: t.shouldLoad || t.autoLoad || !1
}), ny = class e {
	constructor(e) {
		e._item && console.error("This document was already integrated as a sub-document. You should create a second instance instead with the same guid."), this.doc = e;
		let t = {};
		this.opts = t, e.gc || (t.gc = !1), e.autoLoad && (t.autoLoad = !0), e.meta !== null && (t.meta = e.meta);
	}
	getLength() {
		return 1;
	}
	getContent() {
		return [this.doc];
	}
	isCountable() {
		return !0;
	}
	copy() {
		return new e(ty(this.doc.guid, this.opts));
	}
	splice(e) {
		throw O();
	}
	mergeWith(e) {
		return !1;
	}
	integrate(e, t) {
		this.doc._item = t, e.subdocsAdded.add(this.doc), this.doc.shouldLoad && e.subdocsLoaded.add(this.doc);
	}
	delete(e) {
		e.subdocsAdded.has(this.doc) ? e.subdocsAdded.delete(this.doc) : e.subdocsRemoved.add(this.doc);
	}
	gc(e) {}
	write(e, t) {
		e.writeString(this.doc.guid), e.writeAny(this.opts);
	}
	getRef() {
		return 9;
	}
}, ry = (e) => new ny(ty(e.readString(), e.readAny())), iy = class e {
	constructor(e) {
		this.embed = e;
	}
	getLength() {
		return 1;
	}
	getContent() {
		return [this.embed];
	}
	isCountable() {
		return !0;
	}
	copy() {
		return new e(this.embed);
	}
	splice(e) {
		throw O();
	}
	mergeWith(e) {
		return !1;
	}
	integrate(e, t) {}
	delete(e) {}
	gc(e) {}
	write(e, t) {
		e.writeJSON(this.embed);
	}
	getRef() {
		return 5;
	}
}, ay = (e) => new iy(e.readJSON()), Y = class e {
	constructor(e, t) {
		this.key = e, this.value = t;
	}
	getLength() {
		return 1;
	}
	getContent() {
		return [];
	}
	isCountable() {
		return !1;
	}
	copy() {
		return new e(this.key, this.value);
	}
	splice(e) {
		throw O();
	}
	mergeWith(e) {
		return !1;
	}
	integrate(e, t) {
		let n = t.parent;
		n._searchMarker = null, n._hasFormatting = !0;
	}
	delete(e) {}
	gc(e) {}
	write(e, t) {
		e.writeKey(this.key), e.writeJSON(this.value);
	}
	getRef() {
		return 6;
	}
}, oy = (e) => new Y(e.readKey(), e.readJSON()), sy = class e {
	constructor(e) {
		this.arr = e;
	}
	getLength() {
		return this.arr.length;
	}
	getContent() {
		return this.arr;
	}
	isCountable() {
		return !0;
	}
	copy() {
		return new e(this.arr);
	}
	splice(t) {
		let n = new e(this.arr.slice(t));
		return this.arr = this.arr.slice(0, t), n;
	}
	mergeWith(e) {
		return this.arr = this.arr.concat(e.arr), !0;
	}
	integrate(e, t) {}
	delete(e) {}
	gc(e) {}
	write(e, t) {
		let n = this.arr.length;
		e.writeLen(n - t);
		for (let r = t; r < n; r++) {
			let t = this.arr[r];
			e.writeString(t === void 0 ? "undefined" : JSON.stringify(t));
		}
	}
	getRef() {
		return 2;
	}
}, cy = (e) => {
	let t = e.readLen(), n = [];
	for (let r = 0; r < t; r++) {
		let t = e.readString();
		t === "undefined" ? n.push(void 0) : n.push(JSON.parse(t));
	}
	return new sy(n);
}, ly = no("node_env") === "development", uy = class e {
	constructor(e) {
		this.arr = e, ly && ua(e);
	}
	getLength() {
		return this.arr.length;
	}
	getContent() {
		return this.arr;
	}
	isCountable() {
		return !0;
	}
	copy() {
		return new e(this.arr);
	}
	splice(t) {
		let n = new e(this.arr.slice(t));
		return this.arr = this.arr.slice(0, t), n;
	}
	mergeWith(e) {
		return this.arr = this.arr.concat(e.arr), !0;
	}
	integrate(e, t) {}
	delete(e) {}
	gc(e) {}
	write(e, t) {
		let n = this.arr.length;
		e.writeLen(n - t);
		for (let r = t; r < n; r++) {
			let t = this.arr[r];
			e.writeAny(t);
		}
	}
	getRef() {
		return 8;
	}
}, dy = (e) => {
	let t = e.readLen(), n = [];
	for (let r = 0; r < t; r++) n.push(e.readAny());
	return new uy(n);
}, fy = class e {
	constructor(e) {
		this.str = e;
	}
	getLength() {
		return this.str.length;
	}
	getContent() {
		return this.str.split("");
	}
	isCountable() {
		return !0;
	}
	copy() {
		return new e(this.str);
	}
	splice(t) {
		let n = new e(this.str.slice(t));
		this.str = this.str.slice(0, t);
		let r = this.str.charCodeAt(t - 1);
		return r >= 55296 && r <= 56319 && (this.str = this.str.slice(0, t - 1) + "�", n.str = "�" + n.str.slice(1)), n;
	}
	mergeWith(e) {
		return this.str += e.str, !0;
	}
	integrate(e, t) {}
	delete(e) {}
	gc(e) {}
	write(e, t) {
		e.writeString(t === 0 ? this.str : this.str.slice(t));
	}
	getRef() {
		return 4;
	}
}, py = (e) => new fy(e.readString()), my = [
	t0,
	i0,
	iv,
	cv,
	sv,
	dv,
	fv
], hy = 0, gy = 1, _y = 2, e2 = 3, t2 = 4, n2 = 5, r2 = 6, X = class e {
	constructor(e) {
		this.type = e;
	}
	getLength() {
		return 1;
	}
	getContent() {
		return [this.type];
	}
	isCountable() {
		return !0;
	}
	copy() {
		return new e(this.type._copy());
	}
	splice(e) {
		throw O();
	}
	mergeWith(e) {
		return !1;
	}
	integrate(e, t) {
		this.type._integrate(e.doc, t);
	}
	delete(e) {
		let t = this.type._start;
		for (; t !== null;) t.deleted ? t.id.clock < (e.beforeState.get(t.id.client) || 0) && e._mergeStructs.push(t) : t.delete(e), t = t.right;
		this.type._map.forEach((t) => {
			t.deleted ? t.id.clock < (e.beforeState.get(t.id.client) || 0) && e._mergeStructs.push(t) : t.delete(e);
		}), e.changed.delete(this.type);
	}
	gc(e) {
		let t = this.type._start;
		for (; t !== null;) t.gc(e, !0), t = t.right;
		this.type._start = null, this.type._map.forEach((t) => {
			for (; t !== null;) t.gc(e, !0), t = t.left;
		}), this.type._map = /* @__PURE__ */ new Map();
	}
	write(e, t) {
		this.type._write(e);
	}
	getRef() {
		return 7;
	}
}, i2 = (e) => new X(my[e.readTypeRef()](e)), a2 = (e, t) => {
	let n = t, r = 0, i;
	do
		r > 0 && (n = z(n.client, n.clock + r)), i = fh(e, n), r = n.clock - i.id.clock, n = i.redone;
	while (n !== null && i instanceof Z);
	return {
		item: i,
		diff: r
	};
}, o2 = (e, t) => {
	for (; e !== null && e.keep !== t;) e.keep = t, e = e.parent._item;
}, s2 = (e, t, n) => {
	let { client: r, clock: i } = t.id, a = new Z(z(r, i + n), t, z(r, i + n - 1), t.right, t.rightOrigin, t.parent, t.parentSub, t.content.splice(n));
	return t.deleted && a.markDeleted(), t.keep && (a.keep = !0), t.redone !== null && (a.redone = z(t.redone.client, t.redone.clock + n)), t.right = a, a.right !== null && (a.right.left = a), e._mergeStructs.push(a), a.parentSub !== null && a.right === null && a.parent._map.set(a.parentSub, a), t.length = n, a;
}, c2 = (e, t) => pe(e, (e) => hd(e.deletions, t)), l2 = (e, t, n, r, i, a) => {
	let o = e.doc, s = o.store, c = o.clientID, l = t.redone;
	if (l !== null) return H(e, l);
	let u = t.parent._item, d = null, f;
	if (u !== null && u.deleted === !0) {
		if (u.redone === null && (!n.has(u) || l2(e, u, n, r, i, a) === null)) return null;
		for (; u.redone !== null;) u = H(e, u.redone);
	}
	let ee = u === null ? t.parent : u.content.type;
	if (t.parentSub === null) {
		for (d = t.left, f = t; d !== null;) {
			let t = d;
			for (; t !== null && t.parent._item !== u;) t = t.redone === null ? null : H(e, t.redone);
			if (t !== null && t.parent._item === u) {
				d = t;
				break;
			}
			d = d.left;
		}
		for (; f !== null;) {
			let t = f;
			for (; t !== null && t.parent._item !== u;) t = t.redone === null ? null : H(e, t.redone);
			if (t !== null && t.parent._item === u) {
				f = t;
				break;
			}
			f = f.right;
		}
	} else {
		if (f = null, t.right && !i) {
			for (d = t; d !== null && d.right !== null && (d.right.redone || hd(r, d.right.id) || c2(a.undoStack, d.right.id) || c2(a.redoStack, d.right.id));) for (d = d.right; d.redone;) d = H(e, d.redone);
			if (d && d.right !== null) return null;
		} else d = ee._map.get(t.parentSub) || null;
		d !== null && d.parent._item !== u && (d = ee._map.get(t.parentSub) || null);
	}
	let p = z(c, B(s, c)), m = new Z(p, d, d && d.lastId, f, f && f.id, ee, t.parentSub, t.content.copy());
	return t.redone = p, o2(m, !0), m.integrate(e, 0), m;
}, Z = class e extends pv {
	constructor(e, t, n, r, i, a, o, s) {
		super(e, s.getLength()), this.origin = n, this.left = t, this.right = r, this.rightOrigin = i, this.parent = a, this.parentSub = o, this.redone = null, this.content = s, this.info = this.content.isCountable() ? 2 : 0;
	}
	set marker(e) {
		(this.info & 8) > 0 !== e && (this.info ^= 8);
	}
	get marker() {
		return (this.info & 8) > 0;
	}
	get keep() {
		return (this.info & 1) > 0;
	}
	set keep(e) {
		this.keep !== e && (this.info ^= 1);
	}
	get countable() {
		return (this.info & 2) > 0;
	}
	get deleted() {
		return (this.info & 4) > 0;
	}
	set deleted(e) {
		this.deleted !== e && (this.info ^= 4);
	}
	markDeleted() {
		this.info |= 4;
	}
	getMissing(t, n) {
		if (this.origin && this.origin.client !== this.id.client && this.origin.clock >= B(n, this.origin.client)) return this.origin.client;
		if (this.rightOrigin && this.rightOrigin.client !== this.id.client && this.rightOrigin.clock >= B(n, this.rightOrigin.client)) return this.rightOrigin.client;
		if (this.parent && this.parent.constructor === rm && this.id.client !== this.parent.client && this.parent.clock >= B(n, this.parent.client)) return this.parent.client;
		if (this.origin &&= (this.left = mh(t, n, this.origin), this.left.lastId), this.rightOrigin &&= (this.right = H(t, this.rightOrigin), this.right.id), this.left && this.left.constructor === J || this.right && this.right.constructor === J) this.parent = null;
		else if (!this.parent) this.left && this.left.constructor === e ? (this.parent = this.left.parent, this.parentSub = this.left.parentSub) : this.right && this.right.constructor === e && (this.parent = this.right.parent, this.parentSub = this.right.parentSub);
		else if (this.parent.constructor === rm) {
			let e = fh(n, this.parent);
			this.parent = e.constructor === J ? null : e.content.type;
		}
		return null;
	}
	integrate(e, t) {
		if (t > 0 && (this.id.clock += t, this.left = mh(e, e.doc.store, z(this.id.client, this.id.clock - 1)), this.origin = this.left.lastId, this.content = this.content.splice(t), this.length -= t), this.parent) {
			if (!this.left && (!this.right || this.right.left !== null) || this.left && this.left.right !== this.right) {
				let t = this.left, n;
				if (t !== null) n = t.right;
				else if (this.parentSub !== null) for (n = this.parent._map.get(this.parentSub) || null; n !== null && n.left !== null;) n = n.left;
				else n = this.parent._start;
				let r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
				for (; n !== null && n !== this.right;) {
					if (i.add(n), r.add(n), im(this.origin, n.origin)) {
						if (n.id.client < this.id.client) t = n, r.clear();
						else if (im(this.rightOrigin, n.rightOrigin)) break;
					} else if (n.origin !== null && i.has(fh(e.doc.store, n.origin))) r.has(fh(e.doc.store, n.origin)) || (t = n, r.clear());
					else break;
					n = n.right;
				}
				this.left = t;
			}
			if (this.left !== null) {
				let e = this.left.right;
				this.right = e, this.left.right = this;
			} else {
				let e;
				if (this.parentSub !== null) for (e = this.parent._map.get(this.parentSub) || null; e !== null && e.left !== null;) e = e.left;
				else e = this.parent._start, this.parent._start = this;
				this.right = e;
			}
			this.right === null ? this.parentSub !== null && (this.parent._map.set(this.parentSub, this), this.left !== null && this.left.delete(e)) : this.right.left = this, this.parentSub === null && this.countable && !this.deleted && (this.parent._length += this.length), dh(e.doc.store, this), this.content.integrate(e, this), tg(e, this.parent, this.parentSub), (this.parent._item !== null && this.parent._item.deleted || this.parentSub !== null && this.right !== null) && this.delete(e);
		} else new J(this.id, this.length).integrate(e, 0);
	}
	get next() {
		let e = this.right;
		for (; e !== null && e.deleted;) e = e.right;
		return e;
	}
	get prev() {
		let e = this.left;
		for (; e !== null && e.deleted;) e = e.left;
		return e;
	}
	get lastId() {
		return this.length === 1 ? this.id : z(this.id.client, this.id.clock + this.length - 1);
	}
	mergeWith(e) {
		if (this.constructor === e.constructor && im(e.origin, this.lastId) && this.right === e && im(this.rightOrigin, e.rightOrigin) && this.id.client === e.id.client && this.id.clock + this.length === e.id.clock && this.deleted === e.deleted && this.redone === null && e.redone === null && this.content.constructor === e.content.constructor && this.content.mergeWith(e.content)) {
			let t = this.parent._searchMarker;
			return t && t.forEach((t) => {
				t.p === e && (t.p = this, !this.deleted && this.countable && (t.index -= this.length));
			}), e.keep && (this.keep = !0), this.right = e.right, this.right !== null && (this.right.left = this), this.length += e.length, !0;
		}
		return !1;
	}
	delete(e) {
		if (!this.deleted) {
			let t = this.parent;
			this.countable && this.parentSub === null && (t._length -= this.length), this.markDeleted(), ef(e.deleteSet, this.id.client, this.id.clock, this.length), tg(e, t, this.parentSub), this.content.delete(e);
		}
	}
	gc(e, t) {
		if (!this.deleted) throw k();
		this.content.gc(e), t ? hh(e, this, new J(this.id, this.length)) : this.content = new _v(this.length);
	}
	write(e, t) {
		let n = t > 0 ? z(this.id.client, this.id.clock + t - 1) : this.origin, r = this.rightOrigin, i = this.parentSub, a = this.content.getRef() & 31 | (n === null ? 0 : 128) | (r === null ? 0 : 64) | (i === null ? 0 : 32);
		if (e.writeInfo(a), n !== null && e.writeLeftID(n), r !== null && e.writeRightID(r), n === null && r === null) {
			let t = this.parent;
			if (t._item !== void 0) {
				let n = t._item;
				if (n === null) {
					let n = sm(t);
					e.writeParentInfo(!0), e.writeString(n);
				} else e.writeParentInfo(!1), e.writeLeftID(n.id);
			} else t.constructor === String ? (e.writeParentInfo(!0), e.writeString(t)) : t.constructor === rm ? (e.writeParentInfo(!1), e.writeLeftID(t)) : k();
			i !== null && e.writeString(i);
		}
		this.content.write(e, t);
	}
}, u2 = (e, t) => d2[t & 31](e), d2 = [
	() => {
		k();
	},
	ey,
	cy,
	gv,
	py,
	ay,
	oy,
	i2,
	dy,
	ry,
	() => {
		k();
	}
], f2 = 10, Q = class extends pv {
	get deleted() {
		return !0;
	}
	delete() {}
	mergeWith(e) {
		return this.constructor === e.constructor && (this.length += e.length, !0);
	}
	integrate(e, t) {
		k();
	}
	write(e, t) {
		e.writeInfo(f2), T(e.restEncoder, this.length - t);
	}
	getMissing(e, t) {
		return null;
	}
}, p2 = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : {}, m2 = "__ $YJS$ __";
p2[m2] === !0 && console.error("Yjs was already imported. This breaks constructor checks and will lead to issues! - https://github.com/yjs/yjs/issues/438"), p2[m2] = !0;
// node_modules/.pnpm/y-protocols@1.0.7_yjs@13.6.33/node_modules/y-protocols/awareness.js
var h2 = 3e4, g2 = class extends _e {
	constructor(e) {
		super(), this.doc = e, this.clientID = e.clientID, this.states = /* @__PURE__ */ new Map(), this.meta = /* @__PURE__ */ new Map(), this._checkInterval = setInterval(() => {
			let e = di();
			this.getLocalState() !== null && 15e3 <= e - this.meta.get(this.clientID).lastUpdated && this.setLocalState(this.getLocalState());
			let t = [];
			this.meta.forEach((n, r) => {
				r !== this.clientID && 3e4 <= e - n.lastUpdated && this.states.has(r) && t.push(r);
			}), t.length > 0 && _2(this, t, "timeout");
		}, b(h2 / 10)), e.on("destroy", () => {
			this.destroy();
		}), this.setLocalState({});
	}
	destroy() {
		this.emit("destroy", [this]), this.setLocalState(null), super.destroy(), clearInterval(this._checkInterval);
	}
	getLocalState() {
		return this.states.get(this.clientID) || null;
	}
	setLocalState(e) {
		let t = this.clientID, n = this.meta.get(t), r = n === void 0 ? 0 : n.clock + 1, i = this.states.get(t);
		e === null ? this.states.delete(t) : this.states.set(t, e), this.meta.set(t, {
			clock: r,
			lastUpdated: di()
		});
		let a = [], o = [], s = [], c = [];
		e === null ? c.push(t) : i == null ? e != null && a.push(t) : (o.push(t), pa(i, e) || s.push(t)), (a.length > 0 || s.length > 0 || c.length > 0) && this.emit("change", [{
			added: a,
			updated: s,
			removed: c
		}, "local"]), this.emit("update", [{
			added: a,
			updated: o,
			removed: c
		}, "local"]);
	}
	setLocalStateField(e, t) {
		let n = this.getLocalState();
		n !== null && this.setLocalState({
			...n,
			[e]: t
		});
	}
	getStates() {
		return this.states;
	}
}, _2 = (e, t, n) => {
	let r = [];
	for (let n = 0; n < t.length; n++) {
		let i = t[n];
		if (e.states.has(i)) {
			if (e.states.delete(i), i === e.clientID) {
				let t = e.meta.get(i);
				e.meta.set(i, {
					clock: t.clock + 1,
					lastUpdated: di()
				});
			}
			r.push(i);
		}
	}
	r.length > 0 && (e.emit("change", [{
		added: [],
		updated: [],
		removed: r
	}, n]), e.emit("update", [{
		added: [],
		updated: [],
		removed: r
	}, n]));
}, e4 = (e, t, n = e.states) => {
	let r = t.length, i = en();
	T(i, r);
	for (let a = 0; a < r; a++) {
		let r = t[a], o = n.get(r) || null, s = e.meta.get(r).clock;
		T(i, r), T(i, s), ln(i, JSON.stringify(o));
	}
	return C(i);
}, t4 = (e, t, n) => {
	let r = dr(t), i = di(), a = [], o = [], s = [], c = [], l = j(r);
	for (let t = 0; t < l; t++) {
		let t = j(r), n = j(r), l = JSON.parse(M(r)), u = e.meta.get(t), d = e.states.get(t), f = u === void 0 ? 0 : u.clock;
		(f < n || f === n && l === null && e.states.has(t)) && (l === null ? t === e.clientID && e.getLocalState() != null ? n++ : e.states.delete(t) : e.states.set(t, l), e.meta.set(t, {
			clock: n,
			lastUpdated: i
		}), u === void 0 && l !== null ? a.push(t) : u !== void 0 && l === null ? c.push(t) : l !== null && (pa(l, d) || s.push(t), o.push(t)));
	}
	(a.length > 0 || s.length > 0 || c.length > 0) && e.emit("change", [{
		added: a,
		updated: s,
		removed: c
	}, n]), (a.length > 0 || o.length > 0 || c.length > 0) && e.emit("update", [{
		added: a,
		updated: o,
		removed: c
	}, n]);
}, n4 = () => {
	let e = !0;
	return (t, n) => {
		if (e) {
			e = !1;
			try {
				t();
			} finally {
				e = !0;
			}
		} else n !== void 0 && n();
	};
}, r4 = /[\uD800-\uDBFF]/, i4 = /[\uDC00-\uDFFF]/, a4 = (e, t) => {
	let n = 0, r = 0;
	for (; n < e.length && n < t.length && e[n] === t[n];) n++;
	for (n > 0 && r4.test(e[n - 1]) && n--; r + n < e.length && r + n < t.length && e[e.length - r - 1] === t[t.length - r - 1];) r++;
	return r > 0 && i4.test(e[e.length - r]) && r--, {
		index: n,
		remove: e.length - n - r,
		insert: t.slice(n, t.length - r)
	};
}, $ = (e, t) => e >>> t | e << 32 - t, o4 = (e) => $(e, 2) ^ $(e, 13) ^ $(e, 22), s4 = (e) => $(e, 6) ^ $(e, 11) ^ $(e, 25), c4 = (e) => $(e, 7) ^ $(e, 18) ^ e >>> 3, l4 = (e) => $(e, 17) ^ $(e, 19) ^ e >>> 10, u4 = new Uint32Array([
	0x428a2f98,
	0x71374491,
	0xb5c0fbcf,
	0xe9b5dba5,
	961987163,
	0x59f111f1,
	0x923f82a4,
	0xab1c5ed5,
	0xd807aa98,
	310598401,
	607225278,
	0x550c7dc3,
	0x72be5d74,
	0x80deb1fe,
	0x9bdc06a7,
	0xc19bf174,
	0xe49b69c1,
	0xefbe4786,
	0xfc19dc6,
	604807628,
	770255983,
	0x4a7484aa,
	0x5cb0a9dc,
	0x76f988da,
	0x983e5152,
	0xa831c66d,
	0xb00327c8,
	0xbf597fc7,
	0xc6e00bf3,
	0xd5a79147,
	0x6ca6351,
	338241895,
	666307205,
	773529912,
	0x4d2c6dfc,
	0x53380d13,
	0x650a7354,
	0x766a0abb,
	0x81c2c92e,
	0x92722c85,
	0xa2bfe8a1,
	0xa81a664b,
	0xc24b8b70,
	0xc76c51a3,
	0xd192e819,
	0xd6990624,
	0xf40e3585,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	0x4ed8aa4a,
	0x5b9cca4f,
	0x682e6ff3,
	0x748f82ee,
	0x78a5636f,
	0x84c87814,
	0x8cc70208,
	0x90befffa,
	0xa4506ceb,
	0xbef9a3f7,
	0xc67178f2
]), d4 = new Uint32Array([
	0x6a09e667,
	0xbb67ae85,
	0x3c6ef372,
	0xa54ff53a,
	0x510e527f,
	0x9b05688c,
	528734635,
	0x5be0cd19
]), f4 = class {
	constructor() {
		let e = /* @__PURE__ */ new ArrayBuffer(320);
		this._H = new Uint32Array(e, 0, 8), this._H.set(d4), this._W = new Uint32Array(e, 64, 64);
	}
	_updateHash() {
		let e = this._H, t = this._W;
		for (let e = 16; e < 64; e++) t[e] = l4(t[e - 2]) + t[e - 7] + c4(t[e - 15]) + t[e - 16];
		let n = e[0], r = e[1], i = e[2], a = e[3], o = e[4], s = e[5], c = e[6], l = e[7];
		for (let e = 0, u, d; e < 64; e++) u = l + s4(o) + (o & s ^ ~o & c) + u4[e] + t[e] >>> 0, d = o4(n) + (n & r ^ n & i ^ r & i) >>> 0, l = c, c = s, s = o, o = a + u >>> 0, a = i, i = r, r = n, n = u + d >>> 0;
		e[0] += n, e[1] += r, e[2] += i, e[3] += a, e[4] += o, e[5] += s, e[6] += c, e[7] += l;
	}
	digest(e) {
		let t = 0;
		for (; t + 56 <= e.length;) {
			let n = 0;
			for (; n < 16 && t + 3 < e.length; n++) this._W[n] = e[t++] << 24 | e[t++] << 16 | e[t++] << 8 | e[t++];
			if (t % 64 != 0) {
				for (this._W.fill(0, n, 16); t < e.length;) this._W[n] |= e[t] << (3 - t % 4) * 8, t++;
				this._W[n] |= 128 << (3 - t % 4) * 8;
			}
			this._updateHash();
		}
		let n = t % 64 != 0;
		this._W.fill(0, 0, 16);
		let r = 0;
		for (; t < e.length; r++) for (let n = 3; n >= 0 && t < e.length; n--) this._W[r] |= e[t++] << n * 8;
		n || (this._W[r - (t % 4 == 0 ? 0 : 1)] |= 128 << (3 - t % 4) * 8), this._W[14] = e.byteLength / nt, this._W[15] = e.byteLength * 8, this._updateHash();
		let i = /* @__PURE__ */ new Uint8Array(32);
		for (let e = 0; e < this._H.length; e++) for (let t = 0; t < 4; t++) i[e * 4 + t] = this._H[e] >>> (3 - t) * 8;
		return i;
	}
}, p4 = (e) => new f4().digest(e), m4 = (e) => {
	for (let t = 6; t < e.length; t++) e[t % 6] = e[t % 6] ^ e[t];
	return e.slice(0, 6);
}, h4 = (e) => so(m4(p4(lo(e)))), g4 = () => ({
	mapping: /* @__PURE__ */ new Map(),
	isOMark: /* @__PURE__ */ new Map()
}), _4 = (e, t) => t === void 0 ? !e.deleted : t.sv.has(e.id.client) && t.sv.get(e.id.client) > e.id.clock && !hd(t.ds, e.id), e3 = [{
	light: "#ecd44433",
	dark: "#ecd444"
}], t3 = (e, t, n) => {
	if (!e.has(n)) {
		if (e.size < t.length) {
			let n = le();
			e.forEach((e) => n.add(e)), t = t.filter((e) => !n.has(e));
		}
		e.set(n, ci(t));
	}
	return e.get(n);
}, n3 = (e, { colors: t = e3, colorMapping: n = /* @__PURE__ */ new Map(), permanentUserData: r = null, onFirstRender: i = () => {}, mapping: a } = {}) => {
	let o = !1, s = new a3(e, a), c = new d({
		props: { editable: (e) => {
			let t = h.getState(e);
			return t.snapshot == null && t.prevSnapshot == null;
		} },
		key: h,
		state: {
			init: (i, a) => ({
				type: e,
				doc: e.doc,
				binding: s,
				snapshot: null,
				prevSnapshot: null,
				isChangeOrigin: !1,
				isUndoRedoOperation: !1,
				addToHistory: !0,
				colors: t,
				colorMapping: n,
				permanentUserData: r
			}),
			apply: (e, t) => {
				let n = e.getMeta(h);
				if (n !== void 0) {
					t = Object.assign({}, t);
					for (let e in n) t[e] = n[e];
				}
				return t.addToHistory = e.getMeta("addToHistory") !== !1, t.isChangeOrigin = n !== void 0 && !!n.isChangeOrigin, t.isUndoRedoOperation = n !== void 0 && !!n.isChangeOrigin && !!n.isUndoRedoOperation, s.prosemirrorView !== null && n !== void 0 && (n.snapshot != null || n.prevSnapshot != null) && uu(0, () => {
					s.prosemirrorView != null && (n.restore == null ? s._renderSnapshot(n.snapshot, n.prevSnapshot, t) : (s._renderSnapshot(n.snapshot, n.snapshot, t), delete t.restore, delete t.snapshot, delete t.prevSnapshot, s.mux(() => {
						s._prosemirrorChanged(s.prosemirrorView.state.doc);
					})));
				}), t;
			}
		},
		view: (e) => (s.initView(e), a ?? s._forceRerender(), i(), {
			update: () => {
				let t = c.getState(e.state);
				if (t.snapshot == null && t.prevSnapshot == null && (o || e.state.doc.content.findDiffStart(e.state.doc.type.createAndFill().content) !== null)) {
					if (o = !0, t.addToHistory === !1 && !t.isChangeOrigin) {
						let t = g.getState(e.state), n = t && t.undoManager;
						n && n.stopCapturing();
					}
					s.mux(() => {
						t.doc.transact((n) => {
							n.meta.set("addToHistory", t.addToHistory), s._prosemirrorChanged(e.state.doc);
						}, h);
					});
				}
			},
			destroy: () => {
				s.destroy();
			}
		})
	});
	return c;
}, r3 = (e, t, n) => {
	if (t !== null && t.anchor !== null && t.head !== null) {
		if (t.type === "all") e.setSelection(new c(e.doc));
		else if (t.type === "node") {
			let r = m6(n.doc, n.type, t.anchor, n.mapping);
			e.setSelection(m.create(e.doc, r));
		} else {
			let r = m6(n.doc, n.type, t.anchor, n.mapping), i = m6(n.doc, n.type, t.head, n.mapping);
			if (r !== null && i !== null) {
				let t = ie.between(e.doc.resolve(r), e.doc.resolve(i));
				e.setSelection(t);
			}
		}
	}
}, i3 = (e, t) => ({
	type: t.selection.jsonID,
	anchor: f6(t.selection.anchor, e.type, e.mapping),
	head: f6(t.selection.head, e.type, e.mapping)
}), a3 = class {
	constructor(e, t = /* @__PURE__ */ new Map()) {
		this.type = e, this.prosemirrorView = null, this.mux = n4(), this.mapping = t, this.isOMark = /* @__PURE__ */ new Map(), this._observeFunction = this._typeChanged.bind(this), this.doc = e.doc, this.beforeTransactionSelection = null, this.beforeAllTransactions = () => {
			this.beforeTransactionSelection === null && this.prosemirrorView != null && (this.beforeTransactionSelection = i3(this, this.prosemirrorView.state));
		}, this.afterAllTransactions = () => {
			this.beforeTransactionSelection = null;
		}, this._domSelectionInView = null;
	}
	get _tr() {
		return this.prosemirrorView.state.tr.setMeta("addToHistory", !1);
	}
	_isLocalCursorInView() {
		return this.prosemirrorView.hasFocus() ? (ga && this._domSelectionInView === null && (uu(0, () => {
			this._domSelectionInView = null;
		}), this._domSelectionInView = this._isDomSelectionInView()), this._domSelectionInView) : !1;
	}
	_isDomSelectionInView() {
		let e = this.prosemirrorView._root.getSelection();
		if (e == null || e.anchorNode == null) return !1;
		let t = this.prosemirrorView._root.createRange();
		t.setStart(e.anchorNode, e.anchorOffset), t.setEnd(e.focusNode, e.focusOffset), t.getClientRects().length === 0 && t.startContainer && t.collapsed && t.selectNodeContents(t.startContainer);
		let n = t.getBoundingClientRect(), r = ru.documentElement;
		return n.bottom >= 0 && n.right >= 0 && n.left <= (window.innerWidth || r.clientWidth || 0) && n.top <= (window.innerHeight || r.clientHeight || 0);
	}
	renderSnapshot(e, t) {
		t ||= ah(tf(), /* @__PURE__ */ new Map()), this.prosemirrorView.dispatch(this._tr.setMeta(h, {
			snapshot: e,
			prevSnapshot: t
		}));
	}
	unrenderSnapshot() {
		this.mapping.clear(), this.mux(() => {
			let e = this.type.toArray().map((e) => s3(e, this.prosemirrorView.state.schema, this)).filter((e) => e !== null), t = this._tr.replace(0, this.prosemirrorView.state.doc.content.size, new o(r.from(e), 0, 0));
			t.setMeta(h, {
				snapshot: null,
				prevSnapshot: null
			}), this.prosemirrorView.dispatch(t);
		});
	}
	_forceRerender() {
		this.mapping.clear(), this.mux(() => {
			let e = this.beforeTransactionSelection === null ? this.prosemirrorView.state.selection : null, t = this.type.toArray().map((e) => s3(e, this.prosemirrorView.state.schema, this)).filter((e) => e !== null), n = this._tr.replace(0, this.prosemirrorView.state.doc.content.size, new o(r.from(t), 0, 0));
			if (e) {
				let t = x(S(e.anchor, 0), n.doc.content.size), r = x(S(e.head, 0), n.doc.content.size);
				n.setSelection(ie.create(n.doc, t, r));
			}
			this.prosemirrorView.dispatch(n.setMeta(h, {
				isChangeOrigin: !0,
				binding: this
			}));
		});
	}
	_renderSnapshot(e, t, n) {
		let i = this.doc, a = this.type;
		if ((e ||= oh(this.doc)) instanceof Uint8Array || t instanceof Uint8Array) {
			if (e instanceof Uint8Array && t instanceof Uint8Array || k(), i = new cf({ gc: !1 }), ap(i, t), t = oh(i), ap(i, e), e = oh(i), a._item === null) {
				let e = Array.from(this.doc.share.keys()).find((e) => this.doc.share.get(e) === this.type);
				a = i.getXmlFragment(e);
			} else {
				let e = i.store.clients.get(a._item.id.client) ?? [];
				a = e[V(e, a._item.id.clock)].content.type;
			}
		}
		this.mapping.clear(), this.mux(() => {
			i.transact((i) => {
				let s = n.permanentUserData;
				s && s.dss.forEach((e) => {
					pd(i, e, (e) => {});
				});
				let c = (e, t) => {
					let r = e === "added" ? s.getUserByClientId(t.client) : s.getUserByDeletedId(t);
					return {
						user: r,
						type: e,
						color: t3(n.colorMapping, n.colors, r)
					};
				}, l = e1(a, new ih(t.ds, e.sv)).map((n) => !n._item.deleted || _4(n._item, e) || _4(n._item, t) ? s3(n, this.prosemirrorView.state.schema, {
					mapping: /* @__PURE__ */ new Map(),
					isOMark: /* @__PURE__ */ new Map()
				}, e, t, c) : null).filter((e) => e !== null), u = this._tr.replace(0, this.prosemirrorView.state.doc.content.size, new o(r.from(l), 0, 0));
				this.prosemirrorView.dispatch(u.setMeta(h, { isChangeOrigin: !0 }));
			}, h);
		});
	}
	_typeChanged(e, t) {
		if (this.prosemirrorView == null) return;
		let n = h.getState(this.prosemirrorView.state);
		e.length === 0 || n.snapshot != null || n.prevSnapshot != null ? this.renderSnapshot(n.snapshot, n.prevSnapshot) : this.mux(() => {
			let e = (e, t) => this.mapping.delete(t);
			pd(t, t.deleteSet, (e) => {
				if (e.constructor === Z) {
					let t = e.content.type;
					t && this.mapping.delete(t);
				}
			}), t.changed.forEach(e), t.changedParentTypes.forEach(e);
			let n = this.type.toArray().map((e) => o3(e, this.prosemirrorView.state.schema, this)).filter((e) => e !== null), i = this._tr.replace(0, this.prosemirrorView.state.doc.content.size, new o(r.from(n), 0, 0));
			r3(i, this.beforeTransactionSelection, this), i = i.setMeta(h, {
				isChangeOrigin: !0,
				isUndoRedoOperation: t.origin instanceof lg
			}), this.beforeTransactionSelection !== null && this._isLocalCursorInView() && i.scrollIntoView(), this.prosemirrorView.dispatch(i);
		});
	}
	_prosemirrorChanged(e) {
		this.doc.transact(() => {
			s6(this.doc, this.type, e, this), this.beforeTransactionSelection = i3(this, this.prosemirrorView.state);
		}, h);
	}
	initView(e) {
		this.prosemirrorView != null && this.destroy(), this.prosemirrorView = e, this.doc.on("beforeAllTransactions", this.beforeAllTransactions), this.doc.on("afterAllTransactions", this.afterAllTransactions), this.type.observeDeep(this._observeFunction);
	}
	destroy() {
		this.prosemirrorView != null && (this.prosemirrorView = null, this.type.unobserveDeep(this._observeFunction), this.doc.off("beforeAllTransactions", this.beforeAllTransactions), this.doc.off("afterAllTransactions", this.afterAllTransactions));
	}
}, o3 = (e, t, n, r, i, a) => {
	let o = n.mapping.get(e);
	if (o === void 0) {
		if (e instanceof K) return s3(e, t, n, r, i, a);
		throw O();
	}
	return o;
}, s3 = (e, t, n, r, i, a) => {
	let o = [], s = (e) => {
		if (e instanceof K) {
			let s = o3(e, t, n, r, i, a);
			s !== null && o.push(s);
		} else {
			let s = e._item.right?.content?.type;
			s instanceof rv && !s._item.deleted && s._item.id.client === s.doc.clientID && (e.applyDelta([{ retain: e.length }, ...s.toDelta()]), s.doc.transact((e) => {
				s._item.delete(e);
			}));
			let c = c3(e, t, n, r, i, a);
			c !== null && c.forEach((e) => {
				e !== null && o.push(e);
			});
		}
	};
	r === void 0 || i === void 0 ? e.toArray().forEach(s) : e1(e, new ih(i.ds, r.sv)).forEach(s);
	try {
		let s = e.getAttributes(r);
		r !== void 0 && (_4(e._item, r) ? _4(e._item, i) || (s.ychange = a ? a("added", e._item.id) : { type: "added" }) : s.ychange = a ? a("removed", e._item.id) : { type: "removed" });
		let c = t.node(e.nodeName, s, o);
		return n.mapping.set(e, c), c;
	} catch {
		return e.doc.transact((t) => {
			e._item.delete(t);
		}, h), n.mapping.delete(e), null;
	}
}, c3 = (e, t, n, r, i, a) => {
	let o = [], s = e.toDelta(r, i, a);
	try {
		for (let e = 0; e < s.length; e++) {
			let n = s[e];
			o.push(t.text(n.insert, a6(n.attributes, t)));
		}
	} catch {
		return e.doc.transact((t) => {
			e._item.delete(t);
		}, h), null;
	}
	return o;
}, l3 = (e, t) => {
	let n = new q(), r = e.map((e) => ({
		insert: e.text,
		attributes: o6(e.marks, t)
	}));
	return n.applyDelta(r), t.mapping.set(n, e), n;
}, u3 = (e, t) => {
	let n = new K(e.type.name);
	for (let t in e.attrs) {
		let r = e.attrs[t];
		r !== null && t !== "ychange" && n.setAttribute(t, r);
	}
	return n.insert(0, m3(e).map((e) => d3(e, t))), t.mapping.set(n, e), n;
}, d3 = (e, t) => e instanceof Array ? l3(e, t) : u3(e, t), f3 = (e) => typeof e == "object" && !!e, p3 = (e, t) => {
	let n = Object.keys(e).filter((t) => e[t] !== null), r = n.length === (t == null ? 0 : Object.keys(t).filter((e) => t[e] !== null).length);
	for (let i = 0; i < n.length && r; i++) {
		let a = n[i], o = e[a], s = t[a];
		r = a === "ychange" || o === s || f3(o) && f3(s) && p3(o, s);
	}
	return r;
}, m3 = (e) => {
	let t = e.content.content, n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e];
		if (r.isText) {
			let r = [];
			for (let n = t[e]; e < t.length && n.isText; n = t[++e]) r.push(n);
			e--, n.push(r);
		} else n.push(r);
	}
	return n;
}, h3 = (e, t) => {
	let n = e.toDelta();
	return n.length === t.length && n.every((e, n) => e.insert === t[n].text && na(e.attributes || {}).length === t[n].marks.length && oa(e.attributes, (e, r) => {
		let i = i6(r);
		return p3(e, t[n].marks.find((e) => e.type.name === i)?.attrs);
	}));
}, g3 = (e, t) => {
	if (e instanceof K && !(t instanceof Array) && c6(e, t)) {
		let n = m3(t);
		return e._length === n.length && p3(e.getAttributes(), t.attrs) && e.toArray().every((e, t) => g3(e, n[t]));
	}
	return e instanceof q && t instanceof Array && h3(e, t);
}, _3 = (e, t) => e === t || e instanceof Array && t instanceof Array && e.length === t.length && e.every((e, n) => t[n] === e), e6 = (e, t, n) => {
	let r = e.toArray(), i = m3(t), a = i.length, o = r.length, s = x(o, a), c = 0, l = 0, u = !1;
	for (; c < s; c++) {
		let e = r[c], t = i[c];
		if (_3(n.mapping.get(e), t)) u = !0;
		else if (!g3(e, t)) break;
	}
	for (; c + l < s; l++) {
		let e = r[o - l - 1], t = i[a - l - 1];
		if (_3(n.mapping.get(e), t)) u = !0;
		else if (!g3(e, t)) break;
	}
	return {
		equalityFactor: c + l,
		foundMappedChild: u
	};
}, t6 = (e) => {
	let t = "", n = e._start, r = {};
	for (; n !== null;) n.deleted || (n.countable && n.content instanceof fy ? t += n.content.str : n.content instanceof Y && (r[n.content.key] = null)), n = n.right;
	return {
		str: t,
		nAttrs: r
	};
}, n6 = (e, t, n) => {
	n.mapping.set(e, t);
	let { nAttrs: r, str: i } = t6(e), a = t.map((e) => ({
		insert: e.text,
		attributes: Object.assign({}, r, o6(e.marks, n))
	})), { insert: o, remove: s, index: c } = a4(i, a.map((e) => e.insert).join(""));
	e.delete(c, s), e.insert(c, o), e.applyDelta(a.map((e) => ({
		retain: e.insert.length,
		attributes: e.attributes
	})));
}, r6 = /(.*)(--[a-zA-Z0-9+/=]{8})$/, i6 = (e) => r6.exec(e)?.[1] ?? e, a6 = (e, t) => {
	let n = [];
	for (let r in e) n.push(t.mark(i6(r), e[r]));
	return n;
}, o6 = (e, t) => {
	let n = {};
	return e.forEach((e) => {
		if (e.type.name !== "ychange") {
			let r = v(t.isOMark, e.type, () => !e.type.excludes(e.type));
			n[r ? `${e.type.name}--${h4(e.toJSON())}` : e.type.name] = e.attrs;
		}
	}), n;
}, s6 = (e, t, n, r) => {
	if (t instanceof K && t.nodeName !== n.type.name) throw Error("node name mismatch!");
	if (r.mapping.set(t, n), t instanceof K) {
		let e = t.getAttributes(), r = n.attrs;
		for (let n in r) r[n] === null ? t.removeAttribute(n) : e[n] !== r[n] && n !== "ychange" && t.setAttribute(n, r[n]);
		for (let n in e) r[n] === void 0 && t.removeAttribute(n);
	}
	let i = m3(n), a = i.length, o = t.toArray(), s = o.length, c = x(a, s), l = 0, u = 0;
	for (; l < c; l++) {
		let e = o[l], t = i[l];
		if (!_3(r.mapping.get(e), t)) {
			if (g3(e, t)) r.mapping.set(e, t);
			else break;
		}
	}
	for (; u + l < c; u++) {
		let e = o[s - u - 1], t = i[a - u - 1];
		if (!_3(r.mapping.get(e), t)) {
			if (g3(e, t)) r.mapping.set(e, t);
			else break;
		}
	}
	e.transact(() => {
		for (; s - l - u > 0 && a - l - u > 0;) {
			let n = o[l], c = i[l], d = o[s - u - 1], f = i[a - u - 1];
			if (n instanceof q && c instanceof Array) h3(n, c) || n6(n, c, r), l += 1;
			else {
				let i = n instanceof K && c6(n, c), a = d instanceof K && c6(d, f);
				if (i && a) {
					let e = e6(n, c, r), t = e6(d, f, r);
					e.foundMappedChild && !t.foundMappedChild ? a = !1 : !e.foundMappedChild && t.foundMappedChild || e.equalityFactor < t.equalityFactor ? i = !1 : a = !1;
				}
				i ? (s6(e, n, c, r), l += 1) : a ? (s6(e, d, f, r), u += 1) : (r.mapping.delete(t.get(l)), t.delete(l, 1), t.insert(l, [d3(c, r)]), l += 1);
			}
		}
		let n = s - l - u;
		if (s === 1 && a === 0 && o[0] instanceof q ? (r.mapping.delete(o[0]), o[0].delete(0, o[0].length)) : n > 0 && (t.slice(l, l + n).forEach((e) => r.mapping.delete(e)), t.delete(l, n)), l + u < a) {
			let e = [];
			for (let t = l; t < a - u; t++) e.push(d3(i[t], r));
			t.insert(l, e);
		}
	}, h);
}, c6 = (e, t) => !(t instanceof Array) && e.nodeName === t.type.name, l6 = null, u6 = () => {
	let e = l6;
	l6 = null, e.forEach((e, t) => {
		let n = t.state.tr, r = h.getState(t.state);
		r && r.binding && !r.binding.isDestroyed && (e.forEach((e, t) => {
			n.setMeta(t, e);
		}), t.dispatch(n));
	});
}, d6 = (e, t, n) => {
	l6 || (l6 = /* @__PURE__ */ new Map(), uu(0, u6)), v(l6, e, _).set(t, n);
}, f6 = (e, t, n) => {
	if (e === 0) return mm(t, 0, t.length === 0 ? -1 : 0);
	let r = t._first === null ? null : t._first.content.type;
	for (; r !== null && t !== r;) {
		if (r instanceof q) {
			if (r._length >= e) return mm(r, e, t.length === 0 ? -1 : 0);
			if (e -= r._length, r._item !== null && r._item.next !== null) r = r._item.next.content.type;
			else {
				do
					r = r._item === null ? null : r._item.parent, e--;
				while (r !== t && r !== null && r._item !== null && r._item.next === null);
				r !== null && r !== t && (r = r._item === null ? null : r._item.next.content.type);
			}
		} else {
			let i = (n.get(r) || { nodeSize: 0 }).nodeSize;
			if (r._first !== null && e < i) r = r._first.content.type, e--;
			else {
				if (e === 1 && r._length === 0 && i > 1) return new lm(r._item === null ? null : r._item.id, r._item === null ? sm(r) : null, null);
				if (e -= i, r._item !== null && r._item.next !== null) r = r._item.next.content.type;
				else {
					if (e === 0) return r = r._item === null ? r : r._item.parent, new lm(r._item === null ? null : r._item.id, r._item === null ? sm(r) : null, null);
					do
						r = r._item.parent, e--;
					while (r !== t && r._item.next === null);
					r !== t && (r = r._item.next.content.type);
				}
			}
		}
		if (r === null) throw k();
		if (e === 0 && r.constructor !== q && r !== t) return p6(r._item.parent, r._item);
	}
	return mm(t, t._length, t.length === 0 ? -1 : 0);
}, p6 = (e, t) => {
	let n = null, r = null;
	return e._item === null ? r = sm(e) : n = z(e._item.id.client, e._item.id.clock), new lm(n, r, t.id);
}, m6 = (e, t, n, r) => {
	let i = nh(n, e);
	if (i === null || i.type !== t && !cm(t, i.type._item)) return null;
	let a = i.type, o = 0;
	if (a.constructor === q) o = i.index;
	else if (a._item === null || !a._item.deleted) {
		let e = a._first, t = 0;
		for (; t < a._length && t < i.index && e !== null;) {
			if (!e.deleted) {
				let n = e.content.type;
				t++, n instanceof q ? o += n._length : o += r.get(n).nodeSize;
			}
			e = e.right;
		}
		o += 1;
	}
	for (; a !== t && a._item !== null;) {
		let e = a._item.parent;
		if (e._item === null || !e._item.deleted) {
			o += 1;
			let t = e._first;
			for (; t !== null;) {
				let e = t.content.type;
				if (e === a) break;
				t.deleted || (e instanceof q ? o += e._length : o += r.get(e).nodeSize), t = t.right;
			}
		}
		a = e;
	}
	return o - 1;
}, h6 = (e, t) => {
	let n = e.toArray().map((e) => s3(e, t, g4())).filter((e) => e !== null);
	return r.fromArray(n);
}, g6 = (e, t) => t.topNodeType.create(null, h6(e, t));
function _6(e, t = "prosemirror") {
	let n = new cf(), r = n.get(t, ov);
	return r.doc ? (function(e, t) {
		let n = t || new ov();
		return s6(n.doc ? n.doc : { transact: (e) => e(void 0) }, n, e, {
			mapping: /* @__PURE__ */ new Map(),
			isOMark: /* @__PURE__ */ new Map()
		}), n;
	}(e, r), r.doc) : n;
}
// node_modules/.pnpm/y-prosemirror@1.3.7_prosemirror-model@1.25.12_prosemirror-state@1.4.4_prosemirror-view@_e6845e2d8eca4ef34c233ab2c8429a58/node_modules/y-prosemirror/src/plugins/cursor-plugin.js
var eb = (e, t, n) => e !== t, tb = (e) => {
	let t = document.createElement("span");
	t.classList.add("ProseMirror-yjs-cursor"), t.setAttribute("style", `border-color: ${e.color}`);
	let n = document.createElement("div");
	n.setAttribute("style", `background-color: ${e.color}`), n.insertBefore(document.createTextNode(e.name), null);
	let r = document.createTextNode("⁠"), i = document.createTextNode("⁠");
	return t.insertBefore(r, null), t.insertBefore(n, null), t.insertBefore(i, null), t;
}, nb = (e) => ({
	style: `background-color: ${e.color}70`,
	class: "ProseMirror-yjs-selection"
}), rb = /^#[0-9a-fA-F]{6}$/, ib = (e, t, r, i, o) => {
	let s = h.getState(e), c = s.doc, l = [];
	return s.snapshot != null || s.prevSnapshot != null || s.binding.mapping.size === 0 ? a.create(e.doc, []) : (t.getStates().forEach((t, a) => {
		if (r(c.clientID, a, t) && t.cursor != null) {
			let r = t.user || {};
			r.color == null ? r.color = "#ffa500" : rb.test(r.color) || console.warn("A user uses an unsupported color format", r), r.name ??= `User: ${a}`;
			let u = m6(c, s.type, um(t.cursor.anchor), s.binding.mapping), d = m6(c, s.type, um(t.cursor.head), s.binding.mapping);
			if (u !== null && d !== null) {
				let t = S(e.doc.content.size - 1, 0);
				u = x(u, t), d = x(d, t), l.push(n.widget(d, () => i(r, a), {
					key: a + "",
					side: 10
				}));
				let s = x(u, d), c = S(u, d);
				l.push(n.inline(s, c, o(r, a), {
					inclusiveEnd: !0,
					inclusiveStart: !1
				}));
			}
		}
	}), a.create(e.doc, l));
}, ab = (e, { awarenessStateFilter: t = eb, cursorBuilder: n = tb, selectionBuilder: r = nb, getSelection: i = (e) => e.selection } = {}, a = "cursor") => new d({
	key: ae,
	state: {
		init(i, a) {
			return ib(a, e, t, n, r);
		},
		apply(i, a, o, s) {
			let c = h.getState(s), l = i.getMeta(ae);
			return c && c.isChangeOrigin || l && l.awarenessUpdated ? ib(s, e, t, n, r) : a.map(i.mapping, i.doc);
		}
	},
	props: { decorations: (e) => ae.getState(e) },
	view: (t) => {
		let n = () => {
			t.docView && d6(t, ae, { awarenessUpdated: !0 });
		}, r = () => {
			let n = h.getState(t.state), r = e.getLocalState() || {};
			if (t.hasFocus()) {
				let o = i(t.state), s = f6(o.anchor, n.type, n.binding.mapping), c = f6(o.head, n.type, n.binding.mapping);
				r.cursor != null && rh(um(r.cursor.anchor), s) && rh(um(r.cursor.head), c) || e.setLocalStateField(a, {
					anchor: s,
					head: c
				});
			} else r.cursor != null && m6(n.doc, n.type, um(r.cursor.anchor), n.binding.mapping) !== null && e.setLocalStateField(a, null);
		};
		return e.on("change", n), t.dom.addEventListener("focusin", r), t.dom.addEventListener("focusout", r), {
			update: r,
			destroy: () => {
				t.dom.removeEventListener("focusin", r), t.dom.removeEventListener("focusout", r), e.off("change", n), e.setLocalStateField(a, null);
			}
		};
	}
}), ob = (e) => g.getState(e)?.undoManager?.undo() != null, sb = (e) => g.getState(e)?.undoManager?.redo() != null, cb = /* @__PURE__ */ new Set(["paragraph"]), lb = (e, t) => !(e instanceof Z) || !(e.content instanceof X) || !(e.content.type instanceof rv || e.content.type instanceof K && t.has(e.content.type.nodeName)) || e.content.type._length === 0, ub = ({ protectedNodes: e = cb, trackedOrigins: t = [], undoManager: n = null } = {}) => new d({
	key: g,
	state: {
		init: (r, i) => {
			let a = h.getState(i), o = n || new lg(a.type, {
				trackedOrigins: new Set([h].concat(t)),
				deleteFilter: (t) => lb(t, e),
				captureTransaction: (e) => e.meta.get("addToHistory") !== !1
			});
			return {
				undoManager: o,
				prevSel: null,
				hasUndoOps: o.undoStack.length > 0,
				hasRedoOps: o.redoStack.length > 0
			};
		},
		apply: (e, t, n, r) => {
			let i = h.getState(r).binding, a = t.undoManager, o = a.undoStack.length > 0, s = a.redoStack.length > 0;
			return i ? {
				undoManager: a,
				prevSel: i3(i, n),
				hasUndoOps: o,
				hasRedoOps: s
			} : o !== t.hasUndoOps || s !== t.hasRedoOps ? Object.assign({}, t, {
				hasUndoOps: a.undoStack.length > 0,
				hasRedoOps: a.redoStack.length > 0
			}) : t;
		}
	},
	view: (e) => {
		let t = h.getState(e.state), n = g.getState(e.state).undoManager;
		return n.on("stack-item-added", ({ stackItem: n }) => {
			let r = t.binding;
			r && n.meta.set(r, g.getState(e.state).prevSel);
		}), n.on("stack-item-popped", ({ stackItem: e }) => {
			let n = t.binding;
			n && (n.beforeTransactionSelection = e.meta.get(n) || n.beforeTransactionSelection);
		}), { destroy: () => {
			n.destroy();
		} };
	}
}), db = new u("MILKDOWN_COLLAB_KEYMAP"), fb = [
	db,
	h,
	ae,
	g
], pb = class {
	#e = {};
	#t = null;
	#n = null;
	#r = null;
	#i = !1;
	#a(e) {
		if (!this.#r) throw p();
		let n = this.#r.get(i), r = this.#r.get(t);
		return ne(e, r, n);
	}
	#o() {
		if (!this.#t) throw re();
		let { ySyncOpts: t, yUndoOpts: n } = this.#e, r = [
			n3(this.#t, t),
			ub(n),
			new d({
				key: db,
				props: { handleKeyDown: e({
					"Mod-z": ob,
					"Mod-y": sb,
					"Mod-Shift-z": sb
				}) }
			})
		];
		if (this.#n) {
			let { yCursorOpts: e, yCursorStateField: t } = this.#e;
			r.push(ab(this.#n, e, t));
		}
		return r;
	}
	#s(e) {
		if (!this.#r) throw p();
		this.#r.set(ee, e);
		let t = this.#r.get(l), n = t.state.reconfigure({ plugins: e });
		t.updateState(n);
	}
	bindCtx(e) {
		return this.#r = e, this;
	}
	bindDoc(e) {
		return this.#t = e.getXmlFragment("prosemirror"), this;
	}
	bindXmlFragment(e) {
		return this.#t = e, this;
	}
	setOptions(e) {
		return this.#e = e, this;
	}
	mergeOptions(e) {
		return Object.assign(this.#e, e), this;
	}
	setAwareness(e) {
		return this.#n = e, this;
	}
	applyTemplate(e, t) {
		if (!this.#r) throw p();
		if (!this.#t) throw re();
		let n = t || ((e) => e.textContent.length === 0), r = this.#a(e), a = this.#r.get(i), o = g6(this.#t, a);
		if (r && n(o, r)) {
			let e = this.#t;
			e.delete(0, e.length);
			let t = _6(r), n = lp(t);
			e.doc && op(e.doc, n), t.destroy();
		}
		return this;
	}
	connect() {
		if (!this.#r) throw p();
		if (this.#i) return;
		let e = this.#r.get(ee), t = this.#o(), n = e.concat(t);
		return this.#s(n), this.#i = !0, this;
	}
	disconnect() {
		if (!this.#r) throw p();
		if (!this.#i) return this;
		let e = this.#r.get(ee).filter((e) => !e.spec.key || !fb.includes(e.spec.key));
		return this.#s(e), this.#i = !1, this;
	}
}, mb = /* @__PURE__ */ te(new pb(), "collabServiceCtx"), hb = /* @__PURE__ */ s("CollabReady"), gb = /* @__PURE__ */ (() => {
	let e = (e) => {
		let t = new pb();
		return e.inject(mb, t).record(hb), async () => (await e.wait(f), t.bindCtx(e), e.done(hb), () => {
			e.remove(mb).clearTimer(hb);
		});
	};
	return e.meta = {
		package: "@milkdown/plugin-collab",
		displayName: "Collab"
	}, e;
})(), _b = (e) => {
	let t = "";
	for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
	return btoa(t);
}, e8 = (e) => Uint8Array.from(atob(e), (e) => e.charCodeAt(0)), t8 = 262144, n8 = 3e4, r8 = 1e3, i8 = 6e4, a8 = 2e4, o8 = 1024, s8 = 2e4, c8 = 3e4, l8 = 6e4, u8 = (e, t, n) => typeof e == "number" && Number.isFinite(e) ? Math.min(n, Math.max(0, Math.round(e))) : t;
function d8(e, t, n = Date.now()) {
	let r = Math.min(n8, 1e3 * 2 ** t);
	if (!e) return r;
	let i = e.trim(), a;
	if (/^\d+(\.\d+)?$/.test(i)) a = Number(i) * 1e3;
	else {
		let e = Date.parse(i);
		if (Number.isNaN(e)) return r;
		a = e - n;
	}
	return Math.max(r, Math.min(i8, Math.max(r8, a)));
}
var f8 = class extends Error {}, p8 = (e) => [e.state, ...Array.isArray(e.updates) ? e.updates : []].filter((e) => typeof e == "string" && e !== "");
async function m8(e) {
	let t;
	try {
		t = await e.json();
	} catch {
		throw new f8("state: not JSON");
	}
	let { state: n, updates: r } = t ?? {};
	if (typeof n != "string" && !Array.isArray(r)) throw new f8("state: no state");
	return t;
}
var h8 = class {
	doc;
	base;
	hubUrl;
	topic;
	awareness;
	status = "connecting";
	seed = !1;
	failed = !1;
	quiet = !1;
	skippedPresence = !1;
	retryHint = 0;
	epoch = null;
	localEdits = !1;
	applied = null;
	following = /* @__PURE__ */ new Map();
	refusals = 0;
	wasOnline = !1;
	es = null;
	dirty = !1;
	retry = 0;
	closed = !1;
	connecting = null;
	seq = 0;
	reported = !1;
	listeners = /* @__PURE__ */ new Set();
	onOnline = () => void this.connect().catch(() => void 0);
	onOffline = () => {
		this.es?.close(), this.setStatus("offline");
	};
	onUnload = () => {
		this.flush(!0), _2(this.awareness, [this.doc.clientID], "window unload");
	};
	onPageHide = () => this.flush(!0);
	onVisibility = () => {
		document.visibilityState === "hidden" && this.flush();
	};
	pending = [];
	inFlight = !1;
	updateTimer = null;
	awarenessTimer = null;
	awarenessDue = !1;
	throttled = {
		update: 0,
		awareness: 0
	};
	blockedUntil = {
		update: 0,
		awareness: 0
	};
	unconfirmed = null;
	updateDelay;
	awarenessDelay;
	maxUpdateBytes;
	constructor(e, t, n, r, i = {}) {
		this.doc = e, this.base = t, this.hubUrl = n, this.topic = r, this.updateDelay = u8(i.updateDelay, 200, 2e3), this.awarenessDelay = u8(i.awarenessDelay, 750, 5e3), this.maxUpdateBytes = Math.max(1024, u8(i.maxUpdateBytes, t8, 67108864)), this.awareness = new g2(e), e.on("update", this.onDocUpdate), this.awareness.on("update", this.onAwarenessUpdate), window.addEventListener("online", this.onOnline), window.addEventListener("offline", this.onOffline), window.addEventListener("beforeunload", this.onUnload), window.addEventListener("pagehide", this.onPageHide), document.addEventListener("visibilitychange", this.onVisibility);
	}
	onStatus(e) {
		this.listeners.add(e);
	}
	get includedSeq() {
		return this.applied;
	}
	get hasLocalEdits() {
		return this.localEdits;
	}
	logReplaced() {
		this.closed || (this.closed = !0, this.es?.close(), this.setStatus("reset"));
	}
	withEpoch(e) {
		return this.epoch === null ? e : {
			...e,
			e: this.epoch
		};
	}
	noteStored(e, t) {
		if (!Number.isSafeInteger(e) || !Number.isSafeInteger(t)) return;
		let [n, r] = [e, t];
		r < 0 || n <= r || (this.following.size >= o8 && this.following.clear(), this.following.set(r, n), this.advanceApplied());
	}
	advanceApplied() {
		for (; this.applied !== null && this.following.has(this.applied);) {
			let e = this.following.get(this.applied);
			this.following.delete(this.applied), this.applied = e;
		}
	}
	async bounded(e, t) {
		let n = new AbortController(), r, i = new Promise((t, i) => {
			r = setTimeout(() => {
				i(/* @__PURE__ */ Error(`${e} timed out`)), n.abort();
			}, a8);
		});
		try {
			return await Promise.race([t(n.signal), i]);
		} finally {
			clearTimeout(r);
		}
	}
	get corrupt() {
		return this.reported;
	}
	get hasPendingChanges() {
		return this.dirty || this.pending.length > 0 || this.inFlight || this.unconfirmed !== null;
	}
	flush(e = !1) {
		if (this.updateTimer && clearTimeout(this.updateTimer), this.updateTimer = null, !e) {
			Date.now() < this.blockedUntil.update ? this.scheduleUpdates(0) : this.sendUpdates();
			return;
		}
		if (this.status !== "online" || !this.pending.length) return;
		let t = pg(this.pending);
		this.pending = [t], this.unconfirmed = t, this.dirty = !0;
		let n = JSON.stringify(this.withEpoch({
			c: this.doc.clientID,
			d: _b(t)
		}));
		fetch(`${this.base}/update`, {
			method: "POST",
			credentials: "same-origin",
			headers: { "Content-Type": "application/json" },
			body: n,
			keepalive: n.length <= l8
		}).then((e) => {
			e.ok && this.unconfirmed === t && (this.unconfirmed = null, this.pending[0] === t && this.pending.shift(), this.dirty = !1);
		}).catch(() => void 0);
	}
	connect() {
		return this.closed ? Promise.resolve() : (this.connecting ??= this.doConnect().catch((e) => {
			throw this.es?.close(), this.closed || this.connectFailed(e), e;
		}).finally(() => {
			this.connecting = null;
		}), this.connecting);
	}
	disconnect() {
		this.flush(!0), this.awarenessTimer && clearTimeout(this.awarenessTimer), this.closed = !0, this.es?.close(), this.doc.off("update", this.onDocUpdate), this.awareness.off("update", this.onAwarenessUpdate), window.removeEventListener("online", this.onOnline), window.removeEventListener("offline", this.onOffline), window.removeEventListener("beforeunload", this.onUnload), window.removeEventListener("pagehide", this.onPageHide), document.removeEventListener("visibilitychange", this.onVisibility), this.awareness.destroy(), this.setStatus("offline");
	}
	setStatus(e) {
		this.status = e, this.listeners.forEach((t) => t(e));
	}
	connectFailed(e) {
		if (e instanceof f8) {
			if (!this.wasOnline || this.quiet) {
				this.failed = !0, this.setStatus("offline");
				return;
			}
			this.retryHint = Math.min(c8, 1e3 * 2 ** this.refusals++);
		}
		this.wasOnline && this.setStatus("offline"), this.scheduleReconnect();
	}
	async doConnect() {
		this.setStatus("connecting"), this.es?.close();
		let e = {
			"X-Nowo-Collab-Client": String(this.doc.clientID),
			...this.epoch === null ? {} : { "X-Nowo-Collab-Epoch": this.epoch }
		}, t = await this.bounded("token", (t) => fetch(`${this.base}/token`, {
			method: "POST",
			credentials: "same-origin",
			headers: e,
			signal: t
		}));
		if (!t.ok) throw this.httpError("token", t);
		let n = new URL(this.hubUrl, location.href);
		n.searchParams.append("topic", this.topic);
		let r = new EventSource(n, { withCredentials: !0 });
		if (this.es = r, await this.bounded("hub", () => new Promise((e, t) => {
			r.onopen = () => e(), r.onerror = () => t(/* @__PURE__ */ Error("eventsource"));
		})), this.closed) return;
		r.onerror = () => {
			this.setStatus("offline"), r.close(), this.scheduleReconnect();
		}, r.onmessage = (e) => {
			try {
				this.onMessage(JSON.parse(e.data));
			} catch {}
		};
		let i = await this.bounded("state", async (t) => {
			let n = await fetch(`${this.base}/state`, {
				credentials: "same-origin",
				headers: e,
				signal: t
			});
			if (!n.ok) throw this.httpError("state", n);
			return m8(n);
		});
		if (this.closed) return;
		this.seed = i.seed === !0, this.seq = typeof i.seq == "number" && Number.isInteger(i.seq) ? i.seq : 0;
		let a = typeof i.epoch == "string" && i.epoch !== "" ? i.epoch : null;
		if (this.epoch !== null && a !== null && a !== this.epoch) {
			this.logReplaced();
			return;
		}
		this.epoch = a, this.applied = null;
		let o = new cf();
		try {
			for (let e of p8(i)) op(o, e8(e)), op(this.doc, e8(e), this);
		} catch {
			o.destroy(), await this.reportCorrupt();
			return;
		}
		typeof i.seq == "number" && Number.isInteger(i.seq) && (this.applied = i.seq, this.advanceApplied());
		let s = lp(this.doc, hp(o));
		o.destroy(), this.pending = [], this.unconfirmed = null, s.length > 2 && await this.post("update", s), this.dirty = !1, this.retry = 0, this.refusals = 0, this.wasOnline = !0, this.setStatus("online"), this.closed || (this.quiet ? this.skippedPresence = !0 : (i.compact === !0 && typeof i.seq == "number" && Number.isInteger(i.seq) && await this.compact(i.seq), await this.post("awareness", e4(this.awareness, [this.doc.clientID]))));
	}
	httpError(e, t) {
		let n = `${e} ${t.status}`;
		return [
			401,
			403,
			404
		].includes(t.status) ? new f8(n) : (t.status === 429 && (this.retryHint = d8(t.headers.get("Retry-After"), 0)), Error(n));
	}
	join() {
		this.quiet = !1, this.skippedPresence && this.scheduleAwareness(), this.skippedPresence = !1;
	}
	scheduleReconnect() {
		if (this.closed) return;
		let e = Math.max(this.retryHint, Math.min(5e3, 250 * 2 ** this.retry++));
		this.retryHint = 0, window.setTimeout(() => void this.connect().catch(() => void 0), e);
	}
	onMessage(e) {
		let t = this.epoch !== null && typeof e.e == "string";
		if (e.t === "r") {
			if (t && e.e === this.epoch) return;
			this.logReplaced();
			return;
		}
		if (t && e.e !== this.epoch) {
			this.connect().catch(() => void 0);
			return;
		}
		if (e.c === this.doc.clientID) {
			e.t === "u" && this.noteStored(e.s, e.p);
			return;
		}
		if (e.t === "u") {
			try {
				op(this.doc, e8(e.d), this), this.noteStored(e.s, e.p);
			} catch {
				this.reportCorrupt();
			}
			return;
		}
		let n = this.awareness.getStates().has(e.c);
		try {
			t4(this.awareness, e8(e.d), this);
		} catch {
			return;
		}
		n || this.scheduleAwareness();
	}
	async reportCorrupt() {
		let e = !this.reported;
		if (this.reported = !0, this.setStatus("offline"), e) try {
			await fetch(`${this.base}/corrupt`, {
				method: "POST",
				credentials: "same-origin",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(this.withEpoch({
					c: this.doc.clientID,
					s: this.seq
				}))
			});
		} catch {}
	}
	onDocUpdate = (e, t) => {
		t !== this && (this.localEdits = !0, this.status === "online" ? (this.pending.push(e), this.scheduleUpdates(this.updateDelay)) : this.dirty = !0);
	};
	scheduleUpdates(e) {
		if (this.updateTimer || this.closed) return;
		let t = Math.max(e, this.blockedUntil.update - Date.now());
		this.updateTimer = setTimeout(() => {
			this.updateTimer = null, this.sendUpdates();
		}, t);
	}
	async sendUpdates() {
		if (this.inFlight || !this.pending.length || this.status !== "online") return;
		if (Date.now() < this.blockedUntil.update) {
			this.scheduleUpdates(0);
			return;
		}
		let e = 0, t = 0;
		for (; e < this.pending.length && (e === 0 || t + this.pending[e].length <= this.maxUpdateBytes);) t += this.pending[e].length, e++;
		let n = this.pending.slice(0, e);
		this.pending = this.pending.slice(e);
		let r = n.length === 1 ? n[0] : pg(n);
		this.inFlight = !0;
		let i = await this.post("update", r);
		this.inFlight = !1, i === "sent" && n.includes(this.unconfirmed) && (this.unconfirmed = null, this.dirty = !1), i === "throttled" ? (this.pending.unshift(r), n.includes(this.unconfirmed) && (this.unconfirmed = r), this.scheduleUpdates(0)) : this.pending.length && this.scheduleUpdates(this.updateDelay);
	}
	scheduleAwareness() {
		if (this.quiet || (this.awarenessDue = !0, this.awarenessTimer || this.closed)) return;
		let e = Math.max(this.awarenessDelay, this.blockedUntil.awareness - Date.now());
		this.awarenessTimer = setTimeout(() => {
			this.awarenessTimer = null, this.awarenessDue && this.status === "online" && (this.awarenessDue = !1, this.post("awareness", e4(this.awareness, [this.doc.clientID])).then((e) => {
				e === "throttled" && this.scheduleAwareness();
			}));
		}, e);
	}
	onAwarenessUpdate = ({ added: e, updated: t, removed: n }, r) => {
		if (r === this || this.status !== "online" || this.quiet) return;
		let i = [
			...e,
			...t,
			...n
		].filter((e) => e === this.doc.clientID);
		i.length && (n.includes(this.doc.clientID) ? fetch(`${this.base}/awareness`, {
			method: "POST",
			credentials: "same-origin",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				c: this.doc.clientID,
				d: _b(e4(this.awareness, i))
			}),
			keepalive: !0
		}).catch(() => void 0) : this.scheduleAwareness());
	};
	async compact(e) {
		try {
			await fetch(`${this.base}/compact`, {
				method: "POST",
				credentials: "same-origin",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(this.withEpoch({
					c: this.doc.clientID,
					d: _b(lp(this.doc)),
					s: e
				})),
				signal: AbortSignal.timeout(s8)
			});
		} catch {}
	}
	async readStored(e) {
		if (e.headers.get("Content-Type")?.includes("json")) try {
			let t = await e.json();
			this.noteStored(t?.s, t?.p);
		} catch {}
	}
	async post(e, t) {
		try {
			let n = await fetch(`${this.base}/${e}`, {
				method: "POST",
				credentials: "same-origin",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(e === "update" ? this.withEpoch({
					c: this.doc.clientID,
					d: _b(t)
				}) : {
					c: this.doc.clientID,
					d: _b(t)
				}),
				signal: AbortSignal.timeout(s8)
			});
			if (e === "update" && n.status === 409 && (await n.clone().json().catch(() => null))?.error === "log_epoch") return this.dirty = !0, this.logReplaced(), "failed";
			if (n.status === 429) return this.blockedUntil[e] = Date.now() + d8(n.headers.get("Retry-After"), this.throttled[e]++), "throttled";
			if (!n.ok) throw Error(String(n.status));
			return this.throttled[e] = 0, e === "update" && await this.readStored(n), "sent";
		} catch (t) {
			return e === "update" && (this.dirty = !0), this.setStatus("offline"), e === "update" && t instanceof Error && (t.name === "TimeoutError" || t.name === "AbortError") && this.scheduleReconnect(), "failed";
		}
	}
}, g8 = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e) ? e : "#6b7280";
function _8(e) {
	let t = document.createElement("span");
	t.className = "ProseMirror-yjs-cursor", t.style.borderColor = g8(e.color);
	let n = document.createElement("div");
	return n.style.backgroundColor = g8(e.color), n.textContent = typeof e.name == "string" ? e.name.slice(0, 40) : "", t.append(document.createTextNode("⁠"), n, document.createTextNode("⁠")), t;
}
var ex = (e) => ({
	style: `background-color: ${g8(e.color)}70`,
	class: "ProseMirror-yjs-selection"
});
function tx(e) {
	let t = () => h.getState(e());
	return {
		encode: (e) => {
			let n = t();
			if (!n?.binding) return null;
			try {
				return _b(gm(f6(e, n.type, n.binding.mapping)));
			} catch {
				return null;
			}
		},
		decode: (e) => {
			let n = t();
			if (!n?.binding) return null;
			try {
				return m6(n.doc, n.type, eh(e8(e)), n.binding.mapping);
			} catch {
				return null;
			}
		}
	};
}
var nx = 1500, rx = { reload: () => window.location.reload() }, ix = 3, ax = 3e5, ox = () => {
	try {
		return window.sessionStorage;
	} catch {
		return null;
	}
};
function sx(e, t = ox(), n = Date.now()) {
	let r = `nowo-milkdown-reloads:${e}`, i;
	try {
		i = JSON.parse(t?.getItem(r) ?? "[]");
	} catch {
		i = [];
	}
	let a = (Array.isArray(i) ? i : []).filter((e) => typeof e == "number" && n - e < 3e5);
	if (a.length >= 3) return !1;
	try {
		t?.setItem(r, JSON.stringify([...a, n]));
	} catch {}
	return !0;
}
var cx = 5e3, lx = 6e4, ux = 31e3, dx = (e) => e instanceof K && e.nodeName === "paragraph" && e.toArray().every((e) => e instanceof q && e.toString().trim() === "");
function fx(e) {
	return e.toArray().every(dx);
}
var px = (e, t = () => void 0) => new d({
	filterTransaction: (t) => !t.docChanged || !e(),
	view: () => ({ update: (e, n) => {
		e.state.doc.eq(n.doc) || t();
	} })
});
function mx(e, t, n, r) {
	let i = new cf(), a = i.getXmlFragment("prosemirror"), o = new h8(i, t.url, t.hubUrl, t.topic, {
		updateDelay: t.updateDelay,
		awarenessDelay: t.awarenessDelay,
		maxUpdateBytes: t.maxUpdateBytes
	});
	o.awareness.setLocalStateField("user", t.user), o.quiet = !0;
	let s = "waiting", c = !1, l = !1, u = 0, d = 0, f = () => void 0, ee = new Promise((e) => {
		f = e;
	}), p = () => {
		c || (c = !0, window.clearTimeout(u), i.off("update", ie), o.disconnect());
	}, m = () => {
		s === "waiting" && (s = "standalone", window.clearTimeout(g), r.onReady(), r.onStatus("standalone"), f());
	}, te = () => !o.seed && fx(a) && n.trim() !== "", ne = () => {
		window.clearTimeout(u), u = window.setTimeout(() => {
			s === "bound" || c || (o.status === "online" && te() && !document.hidden && o.connect().catch(() => void 0), ne());
		}, ux);
	}, re = () => {
		if (!(s === "bound" || c || o.status !== "online")) {
			if (te()) u || ne();
			else if (s === "standalone" && !r.isUntouched()) p();
			else {
				r.onReady(), l = !0;
				try {
					e.action((e) => {
						let t = e.get(mb);
						t.setOptions({ yCursorOpts: {
							cursorBuilder: _8,
							selectionBuilder: ex
						} }), t.bindDoc(i).setAwareness(o.awareness), o.seed && t.applyTemplate(n, () => fx(a)), t.connect();
					});
				} catch (e) {
					console.error("nowo-milkdown", e), l = !1, m(), p();
					return;
				}
				l = !1, s = "bound", window.clearTimeout(g), window.clearTimeout(u), i.off("update", ie), o.join(), r.onStatus(o.status), f();
			}
		}
	}, ie = () => queueMicrotask(re);
	i.on("update", ie), o.onStatus((e) => {
		if (e === "reset") {
			if (s === "standalone" && !r.isUntouched()) {
				p();
				return;
			}
			let n = () => s === "bound" && o.epoch !== null && o.hasLocalEdits && !r.isUntouched(), i = () => {
				p(), r.onReplaced?.();
			};
			if (n()) {
				i();
				return;
			}
			r.onStatus(e), sx(t.topic) ? d = window.setTimeout(() => {
				s === "standalone" && !r.isUntouched() ? (p(), r.onStatus("standalone")) : n() ? i() : rx.reload();
			}, nx) : (m(), r.onReloadPaused());
		} else s === "bound" ? r.onStatus(e) : o.failed ? (m(), p()) : o.corrupt ? m() : e === "online" ? re() : s === "waiting" && r.onStatus("connecting");
	});
	let h = typeof t.connectTimeout == "number" && Number.isFinite(t.connectTimeout) ? Math.min(lx, Math.max(0, Math.round(t.connectTimeout))) : cx, g = window.setTimeout(m, h);
	return o.connect().catch(() => void 0), {
		provider: o,
		ready: ee,
		bound: () => s === "bound",
		edited: () => {
			s === "standalone" && !l && !r.isUntouched() && p();
		},
		stop: () => {
			window.clearTimeout(g), window.clearTimeout(d), s === "bound" && e.action((e) => e.get(mb).disconnect()), p(), f();
		}
	};
}
export { cx as DEFAULT_CONNECT_TIMEOUT, lx as MAX_CONNECT_TIMEOUT, ix as RELOAD_CAP, ax as RELOAD_WINDOW, nx as RESET_RELOAD_DELAY, ux as SEED_RECHECK, sx as allowReload, gb as collab, _8 as cursorBuilder, fx as isBlank, rx as page, g8 as safeColor, ex as selectionBuilder, mx as startCollaboration, px as waitPlugin, tx as yjsAnchors };
