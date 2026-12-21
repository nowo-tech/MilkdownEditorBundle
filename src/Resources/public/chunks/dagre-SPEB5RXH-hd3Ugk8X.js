import { c as e, i as t, n, o as r, r as i, s as a, t as o } from "./chunk-KQLB2F66-B3kh---y.js";
import { A as s, Kn as c, S as l, T as u, Un as d, f, p, s as m, v as h, w as g, xn as ee } from "./mermaid.core-VA4VK0h1.js";
import { A as te, B as _, C as v, D as y, E as ne, F as b, G as re, H as x, I as ie, J as ae, K as oe, L as se, M as ce, N as le, O as ue, P as S, Q as de, R as fe, S as pe, T as me, U as he, V as ge, W as _e, X as et, Y as tt, Z as C, _ as w, a as T, b as nt, c as rt, d as it, f as E, g as at, h as ot, i as D, j as st, k as ct, l as lt, m as ut, n as O, o as k, p as dt, q as ft, r as A, s as pt, t as j, u as mt, v as ht, w as gt, x as _t, y as en, z as M } from "./graphlib-Br8G03SZ.js";
import { n as tn, t as nn } from "./now-D6UcW9CW.js";
import { a as rn, i as an, n as on, o as sn, r as N, t as P } from "./isObject-B8z7zvJP.js";
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/toFinite.js
var cn = 1 / 0, ln = 17976931348623157e292;
function F(e) {
	return e ? (e = tn(e)) === cn || e === -cn ? (e < 0 ? -1 : 1) * ln : e === e ? e : 0 : e === 0 ? e : 0;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseCreate.js
var un = Object.create, dn = function() {
	function e() {}
	return function(t) {
		if (!P(t)) return {};
		if (un) return un(t);
		e.prototype = t;
		var n = new e();
		return e.prototype = void 0, n;
	};
}();
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copyArray.js
function fn(e, t) {
	var n = -1, r = e.length;
	for (t ||= Array(r); ++n < r;) t[n] = e[n];
	return t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssignValue.js
function I(e, t, n) {
	t == "__proto__" && ft ? ft(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assignValue.js
var pn = Object.prototype.hasOwnProperty;
function L(e, t, n) {
	var r = e[t];
	(!(pn.call(e, t) && x(r, n)) || n === void 0 && !(t in e)) && I(e, t, n);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copyObject.js
function R(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? I(n, s, c) : L(n, s, c);
	}
	return n;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isIterateeCall.js
function z(e, t, n) {
	if (!P(n)) return !1;
	var r = typeof t;
	return (r == "number" ? M(n) && he(t, n.length) : r == "string" && t in n) ? x(n[t], e) : !1;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeKeysIn.js
function mn(e) {
	var t = [];
	if (e != null) for (var n in Object(e)) t.push(n);
	return t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseKeysIn.js
var hn = Object.prototype.hasOwnProperty;
function gn(e) {
	if (!P(e)) return mn(e);
	var t = fe(e), n = [];
	for (var r in e) (r != "constructor" || !t && hn.call(e, r)) && n.push(r);
	return n;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/keysIn.js
function B(e) {
	return M(e) ? ce(e, !0) : gn(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/flatten.js
function V(e) {
	return e != null && e.length ? v(e, 1) : [];
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getPrototype.js
var _n = st(Object.getPrototypeOf, Object), er = "[object Object]", tr = Function.prototype, nr = Object.prototype, rr = tr.toString, ir = nr.hasOwnProperty, ar = rr.call(Object);
function or(e) {
	if (!N(e) || an(e) != er) return !1;
	var t = _n(e);
	if (t === null) return !0;
	var n = ir.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && rr.call(n) == ar;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hasUnicode.js
var sr = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]"), cr = typeof exports == "object" && exports && !exports.nodeType && exports, lr = cr && typeof module == "object" && module && !module.nodeType && module, ur = lr && lr.exports === cr ? sn.Buffer : void 0, dr = ur ? ur.allocUnsafe : void 0;
function fr(e, t) {
	if (t) return e.slice();
	var n = e.length, r = dr ? dr(n) : new e.constructor(n);
	return e.copy(r), r;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getSymbolsIn.js
var pr = Object.getOwnPropertySymbols ? function(e) {
	for (var t = []; e;) gt(t, nt(e)), e = _n(e);
	return t;
} : _t;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getAllKeysIn.js
function mr(e) {
	return en(e, B, pr);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneArray.js
var hr = Object.prototype.hasOwnProperty;
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneArrayBuffer.js
function gr(e) {
	var t = new e.constructor(e.byteLength);
	return new at(t).set(new at(e)), t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneDataView.js
function _r(e, t) {
	var n = t ? gr(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.byteLength);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneRegExp.js
var ei = /\w*$/;
function ti(e) {
	var t = new e.constructor(e.source, ei.exec(e));
	return t.lastIndex = e.lastIndex, t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneSymbol.js
var ni = rn ? rn.prototype : void 0, ri = ni ? ni.valueOf : void 0;
function ii(e) {
	return ri ? Object(ri.call(e)) : {};
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneTypedArray.js
function ai(e, t) {
	var n = t ? gr(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.length);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneByTag.js
var oi = "[object Boolean]", si = "[object Date]", ci = "[object Map]", li = "[object Number]", ui = "[object RegExp]", di = "[object Set]", fi = "[object String]", pi = "[object Symbol]", mi = "[object ArrayBuffer]", hi = "[object DataView]", gi = "[object Float32Array]", _i = "[object Float64Array]", ea = "[object Int8Array]", ta = "[object Int16Array]", na = "[object Int32Array]", ra = "[object Uint8Array]", ia = "[object Uint8ClampedArray]", aa = "[object Uint16Array]", oa = "[object Uint32Array]";
function sa(e, t, n) {
	var r = e.constructor;
	switch (t) {
		case mi: return gr(e);
		case oi:
		case si: return new r(+e);
		case hi: return _r(e, n);
		case gi:
		case _i:
		case ea:
		case ta:
		case na:
		case ra:
		case ia:
		case aa:
		case oa: return ai(e, n);
		case ci: return new r();
		case li:
		case fi: return new r(e);
		case ui: return ti(e);
		case di: return new r();
		case pi: return ii(e);
	}
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneObject.js
function ca(e) {
	return typeof e.constructor == "function" && !fe(e) ? dn(_n(e)) : {};
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsMap.js
var la = "[object Map]", ua = S && S.isMap, da = ua ? b(ua) : function(e) {
	return N(e) && w(e) == la;
}, fa = "[object Set]", pa = S && S.isSet, ma = pa ? b(pa) : function(e) {
	return N(e) && w(e) == fa;
}, ha = 1, ga = 2, _a = 4, eo = "[object Arguments]", to = "[object Function]", no = "[object GeneratorFunction]", ro = "[object Object]", H = {};
H[eo] = H["[object Array]"] = H["[object ArrayBuffer]"] = H["[object DataView]"] = H["[object Boolean]"] = H["[object Date]"] = H["[object Float32Array]"] = H["[object Float64Array]"] = H["[object Int8Array]"] = H["[object Int16Array]"] = H["[object Int32Array]"] = H["[object Map]"] = H["[object Number]"] = H[ro] = H["[object RegExp]"] = H["[object Set]"] = H["[object String]"] = H["[object Symbol]"] = H["[object Uint8Array]"] = H["[object Uint8ClampedArray]"] = H["[object Uint16Array]"] = H["[object Uint32Array]"] = !0, H["[object Error]"] = H[to] = H["[object WeakMap]"] = !1;
function U(e, t, n, r, i, a) {
	var o, s = t & ha, c = t & ga, l = t & _a;
	if (n && (o = i ? n(e, r, i, a) : n(e)), o !== void 0) return o;
	if (!P(e)) return e;
	var u = C(e);
	if (u) {
		if (o = function(e) {
			var t = e.length, n = new e.constructor(t);
			return t && typeof e[0] == "string" && hr.call(e, "index") && (n.index = e.index, n.input = e.input), n;
		}(e), !s) return fn(e, o);
	} else {
		var d = w(e), f = d == to || d == no;
		if (ie(e)) return fr(e, s);
		if (d == ro || d == eo || f && !i) {
			if (o = c || f ? {} : ca(e), !s) return c ? function(e, t) {
				return R(e, pr(e), t);
			}(e, function(e, t) {
				return e && R(t, B(t), e);
			}(o, e)) : function(e, t) {
				return R(e, nt(e), t);
			}(e, function(e, t) {
				return e && R(t, ct(t), e);
			}(o, e));
		} else {
			if (!H[d]) return i ? e : {};
			o = sa(e, d, s);
		}
	}
	a ||= new pe();
	var p = a.get(e);
	if (p) return p;
	a.set(e, o), ma(e) ? e.forEach(function(r) {
		o.add(U(r, t, n, r, e, a));
	}) : da(e) && e.forEach(function(r, i) {
		o.set(i, U(r, t, n, i, e, a));
	});
	var m = u ? void 0 : (l ? c ? mr : ht : c ? B : ct)(e);
	return re(m || e, function(r, i) {
		m && (i = r, r = e[i]), L(o, i, U(r, t, n, i, e, a));
	}), o;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/cloneDeep.js
var io = 1, ao = 4;
function oo(e) {
	return U(e, io | ao);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/defaults.js
var so = Object.prototype, co = so.hasOwnProperty, lo = _(function(e, t) {
	e = Object(e);
	var n = -1, r = t.length, i = r > 2 ? t[2] : void 0;
	for (i && z(t[0], t[1], i) && (r = 1); ++n < r;) for (var a = t[n], o = B(a), s = -1, c = o.length; ++s < c;) {
		var l = o[s], u = e[l];
		(u === void 0 || x(u, so[l]) && !co.call(e, l)) && (e[l] = a[l]);
	}
	return e;
});
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assignMergeValue.js
function uo(e, t, n) {
	(n !== void 0 && !x(e[t], n) || n === void 0 && !(t in e)) && I(e, t, n);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_safeGet.js
function fo(e, t) {
	if ((t !== "constructor" || typeof e[t] != "function") && t != "__proto__") return e[t];
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseMergeDeep.js
function po(e, t, n, r, i, a, o) {
	var s = fo(e, n), c = fo(t, n), l = o.get(c);
	if (l) uo(e, n, l);
	else {
		var u = a ? a(s, c, n + "", e, t, o) : void 0, d = u === void 0;
		if (d) {
			var f = C(c), p = !f && ie(c), m = !f && !p && le(c);
			u = c, f || p || m ? C(s) ? u = s : rt(s) ? u = fn(s) : p ? (d = !1, u = fr(c, !0)) : m ? (d = !1, u = ai(c, !0)) : u = [] : or(c) || se(c) ? (u = s, se(s) ? u = function(e) {
				return R(e, B(e));
			}(s) : (!P(s) || tt(s)) && (u = ca(c))) : d = !1;
		}
		d && (o.set(c, u), i(u, c, r, a, o), o.delete(c)), uo(e, n, u);
	}
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseMerge.js
function mo(e, t, n, r, i) {
	e !== t && it(t, function(a, o) {
		if (i ||= new pe(), P(a)) po(e, t, o, n, mo, r, i);
		else {
			var s = r ? r(fo(e, o), a, o + "", e, t, i) : void 0;
			s === void 0 && (s = a), uo(e, o, s);
		}
	}, B);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/last.js
function W(e) {
	var t = e == null ? 0 : e.length;
	return t ? e[t - 1] : void 0;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/findIndex.js
var ho = Math.max, go = function(e) {
	return function(t, n, r) {
		var i = Object(t);
		if (!M(t)) {
			var a = E(n, 3);
			t = ct(t), n = function(e) {
				return a(i[e], e, i);
			};
		}
		var o = e(t, n, r);
		return o > -1 ? i[a ? t[o] : o] : void 0;
	};
}(function(e, t, n) {
	var r = e == null ? 0 : e.length;
	if (!r) return -1;
	var i = n == null ? 0 : function(e) {
		var t = F(e), n = t % 1;
		return t === t ? n ? t - n : t : 0;
	}(n);
	return i < 0 && (i = ho(r + i, 0)), _e(e, E(t, 3), i);
});
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseMap.js
function _o(e, t) {
	var n = -1, r = M(e) ? Array(e.length) : [];
	return lt(e, function(e, i, a) {
		r[++n] = t(e, i, a);
	}), r;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/map.js
function G(e, t) {
	return (C(e) ? de : _o)(e, E(t, 3));
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGt.js
function es(e, t) {
	return e > t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseHas.js
var ts = Object.prototype.hasOwnProperty;
function ns(e, t) {
	return e != null && ts.call(e, t);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/has.js
function rs(e, t) {
	return e != null && ot(e, t, ns);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isString.js
var is = "[object String]";
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseLt.js
function as(e, t) {
	return e < t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/mapValues.js
function K(e, t) {
	var n = {};
	return t = E(t, 3), mt(e, function(e, r, i) {
		I(n, r, t(e, r, i));
	}), n;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseExtremum.js
function os(e, t, n) {
	for (var r = -1, i = e.length; ++r < i;) {
		var a = e[r], o = t(a);
		if (o != null && (s === void 0 ? o === o && !on(o) : n(o, s))) var s = o, c = a;
	}
	return c;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/max.js
function q(e) {
	return e && e.length ? os(e, et, es) : void 0;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/merge.js
var ss = function(e) {
	return _(function(t, n) {
		var r = -1, i = n.length, a = i > 1 ? n[i - 1] : void 0, o = i > 2 ? n[2] : void 0;
		for (a = e.length > 3 && typeof a == "function" ? (i--, a) : void 0, o && z(n[0], n[1], o) && (a = i < 3 ? void 0 : a, i = 1), t = Object(t); ++r < i;) {
			var s = n[r];
			s && e(t, s, r, a);
		}
		return t;
	});
}(function(e, t, n) {
	mo(e, t, n);
});
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/min.js
function J(e) {
	return e && e.length ? os(e, et, as) : void 0;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/minBy.js
function cs(e, t) {
	return e && e.length ? os(e, E(t, 2), as) : void 0;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseSet.js
function ls(e, t, n, r) {
	if (!P(e)) return e;
	t = y(t, e);
	for (var i = -1, a = t.length, o = a - 1, s = e; s != null && ++i < a;) {
		var c = ne(t[i]), l = n;
		if (c === "__proto__" || c === "constructor" || c === "prototype") return e;
		if (i != o) {
			var u = s[c];
			(l = r ? r(u, c, s) : void 0) === void 0 && (l = P(u) ? u : he(t[i + 1]) ? [] : {});
		}
		L(s, c, l), s = s[c];
	}
	return e;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_basePickBy.js
function us(e, t, n) {
	for (var r = -1, i = t.length, a = {}; ++r < i;) {
		var o = t[r], s = me(e, o);
		n(s, o) && ls(a, y(o, e), s);
	}
	return a;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseSortBy.js
function ds(e, t) {
	var n = e.length;
	for (e.sort(t); n--;) e[n] = e[n].value;
	return e;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_compareAscending.js
function fs(e, t) {
	if (e !== t) {
		var n = e !== void 0, r = e === null, i = e === e, a = on(e), o = t !== void 0, s = t === null, c = t === t, l = on(t);
		if (!s && !l && !a && e > t || a && o && c && !s && !l || r && o && c || !n && c || !i) return 1;
		if (!r && !a && !l && e < t || l && n && i && !r && !a || s && n && i || !o && i || !c) return -1;
	}
	return 0;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_compareMultiple.js
function ps(e, t, n) {
	for (var r = -1, i = e.criteria, a = t.criteria, o = i.length, s = n.length; ++r < o;) {
		var c = fs(i[r], a[r]);
		if (c) return r >= s ? c : c * (n[r] == "desc" ? -1 : 1);
	}
	return e.index - t.index;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseOrderBy.js
function ms(e, t, n) {
	t = t.length ? de(t, function(e) {
		return C(e) ? function(t) {
			return me(t, e.length === 1 ? e[0] : e);
		} : e;
	}) : [et];
	var r = -1;
	return t = de(t, b(E)), ds(_o(e, function(e, n, i) {
		return {
			criteria: de(t, function(t) {
				return t(e);
			}),
			index: ++r,
			value: e
		};
	}), function(e, t) {
		return ps(e, t, n);
	});
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_asciiSize.js
var hs = dt("length"), gs = "\\ud800-\\udfff", _s = "[" + gs + "]", ec = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]", tc = "\\ud83c[\\udffb-\\udfff]", nc = "(?:" + ec + "|" + tc + ")", rc = "[^" + gs + "]", ic = "(?:\\ud83c[\\udde6-\\uddff]){2}", ac = "[\\ud800-\\udbff][\\udc00-\\udfff]", oc = nc + "?", sc = "[\\ufe0e\\ufe0f]?", cc = "(?:\\u200d(?:" + [
	rc,
	ic,
	ac
].join("|") + ")" + sc + oc + ")*", lc = sc + oc + cc, uc = "(?:" + [
	rc + ec + "?",
	ec,
	ic,
	ac,
	_s
].join("|") + ")", dc = RegExp(tc + "(?=" + tc + ")|" + uc + lc, "g");
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stringSize.js
function fc(e) {
	return function(e) {
		return sr.test(e);
	}(e) ? function(e) {
		for (var t = dc.lastIndex = 0; dc.test(e);) ++t;
		return t;
	}(e) : hs(e);
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/pick.js
var pc = function(e) {
	return oe(ge(e, void 0, V), e + "");
}(function(e, t) {
	return e == null ? {} : function(e, t) {
		return us(e, t, function(t, n) {
			return ut(e, n);
		});
	}(e, t);
}), mc = Math.ceil, hc = Math.max, Y = function(e) {
	return function(t, n, r) {
		return r && typeof r != "number" && z(t, n, r) && (n = r = void 0), t = F(t), n === void 0 ? (n = t, t = 0) : n = F(n), r = r === void 0 ? t < n ? 1 : -1 : F(r), function(e, t, n, r) {
			for (var i = -1, a = hc(mc((t - e) / (n || 1)), 0), o = Array(a); a--;) o[++i] = e, e += n;
			return o;
		}(t, n, r, e);
	};
}(), gc = "[object Map]", _c = "[object Set]";
function el(e) {
	if (e == null) return 0;
	if (M(e)) return typeof e == "string" || !C(e) && N(e) && an(e) == is ? fc(e) : e.length;
	var t = w(e);
	return t == gc || t == _c ? e.size : te(e).length;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/sortBy.js
var X = _(function(e, t) {
	if (e == null) return [];
	var n = t.length;
	return n > 1 && z(e, t[0], t[1]) ? t = [] : n > 2 && z(t[0], t[1], t[2]) && (t = [t[0]]), ms(e, v(t, 1), []);
}), tl = 0;
function nl(e) {
	var t = ++tl;
	return ue(e) + t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseZipObject.js
function rl(e, t, n) {
	for (var r = -1, i = e.length, a = t.length, o = {}; ++r < i;) {
		var s = r < a ? t[r] : void 0;
		n(o, e[r], s);
	}
	return o;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/zipObject.js
function il(e, t) {
	return rl(e || [], t || [], L);
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/data/list.js
var al = class {
	constructor() {
		var e = {};
		e._next = e._prev = e, this._sentinel = e;
	}
	dequeue() {
		var e = this._sentinel, t = e._prev;
		if (t !== e) return ol(t), t;
	}
	enqueue(e) {
		var t = this._sentinel;
		e._prev && e._next && ol(e), e._next = t._next, t._next._prev = e, t._next = e, e._prev = t;
	}
	toString() {
		for (var e = [], t = this._sentinel, n = t._prev; n !== t;) e.push(JSON.stringify(n, sl)), n = n._prev;
		return "[" + e.join(", ") + "]";
	}
};
function ol(e) {
	e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function sl(e, t) {
	if (e !== "_next" && e !== "_prev") return t;
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/greedy-fas.js
var cl = ae(1);
function ll(e, t) {
	if (e.nodeCount() <= 1) return [];
	var n = fl(e, t || cl);
	return V(G(ul(n.graph, n.buckets, n.zeroIdx), function(t) {
		return e.outEdges(t.v, t.w);
	}));
}
function ul(e, t, n) {
	for (var r = [], i = t[t.length - 1], a = t[0], o; e.nodeCount();) {
		for (; o = a.dequeue();) dl(e, t, n, o);
		for (; o = i.dequeue();) dl(e, t, n, o);
		if (e.nodeCount()) {
			for (var s = t.length - 2; s > 0; --s) if (o = t[s].dequeue()) {
				r = r.concat(dl(e, t, n, o, !0));
				break;
			}
		}
	}
	return r;
}
function dl(e, t, n, r, i) {
	var a = i ? [] : void 0;
	return k(e.inEdges(r.v), function(r) {
		var o = e.edge(r), s = e.node(r.v);
		i && a.push({
			v: r.v,
			w: r.w
		}), s.out -= o, pl(t, n, s);
	}), k(e.outEdges(r.v), function(r) {
		var i = e.edge(r), a = r.w, o = e.node(a);
		o.in -= i, pl(t, n, o);
	}), e.removeNode(r.v), a;
}
function fl(e, t) {
	var n = new j(), r = 0, i = 0;
	k(e.nodes(), function(e) {
		n.setNode(e, {
			v: e,
			in: 0,
			out: 0
		});
	}), k(e.edges(), function(e) {
		var a = n.edge(e.v, e.w) || 0, o = t(e), s = a + o;
		n.setEdge(e.v, e.w, s), i = Math.max(i, n.node(e.v).out += o), r = Math.max(r, n.node(e.w).in += o);
	});
	var a = Y(i + r + 3).map(function() {
		return new al();
	}), o = r + 1;
	return k(n.nodes(), function(e) {
		pl(a, o, n.node(e));
	}), {
		graph: n,
		buckets: a,
		zeroIdx: o
	};
}
function pl(e, t, n) {
	n.out ? n.in ? e[n.out - n.in + t].enqueue(n) : e[e.length - 1].enqueue(n) : e[0].enqueue(n);
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/acyclic.js
function ml(e) {
	var t = e.graph().acyclicer === "greedy" ? ll(e, function(e) {
		return function(t) {
			return e.edge(t).weight;
		};
	}(e)) : hl(e);
	k(t, function(t) {
		var n = e.edge(t);
		e.removeEdge(t), n.forwardName = t.name, n.reversed = !0, e.setEdge(t.w, t.v, n, nl("rev"));
	});
}
function hl(e) {
	var t = [], n = {}, r = {};
	function i(a) {
		Object.prototype.hasOwnProperty.call(r, a) || (r[a] = !0, n[a] = !0, k(e.outEdges(a), function(e) {
			Object.prototype.hasOwnProperty.call(n, e.w) ? t.push(e) : i(e.w);
		}), delete n[a]);
	}
	return k(e.nodes(), i), t;
}
function gl(e) {
	k(e.edges(), function(t) {
		var n = e.edge(t);
		if (n.reversed) {
			e.removeEdge(t);
			var r = n.forwardName;
			delete n.reversed, delete n.forwardName, e.setEdge(t.w, t.v, n, r);
		}
	});
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/util.js
function Z(e, t, n, r) {
	var i;
	do
		i = nl(r);
	while (e.hasNode(i));
	return n.dummy = t, e.setNode(i, n), i;
}
function _l(e) {
	var t = new j().setGraph(e.graph());
	return k(e.nodes(), function(n) {
		t.setNode(n, e.node(n));
	}), k(e.edges(), function(n) {
		var r = t.edge(n.v, n.w) || {
			weight: 0,
			minlen: 1
		}, i = e.edge(n);
		t.setEdge(n.v, n.w, {
			weight: r.weight + i.weight,
			minlen: Math.max(r.minlen, i.minlen)
		});
	}), t;
}
function eu(e) {
	var t = new j({ multigraph: e.isMultigraph() }).setGraph(e.graph());
	return k(e.nodes(), function(n) {
		e.children(n).length || t.setNode(n, e.node(n));
	}), k(e.edges(), function(n) {
		t.setEdge(n, e.edge(n));
	}), t;
}
function tu(e, t) {
	var n = e.x, r = e.y, i = t.x - n, a = t.y - r, o = e.width / 2, s = e.height / 2;
	if (!i && !a) throw Error("Not possible to find intersection inside of the rectangle");
	var c, l;
	return Math.abs(a) * o > Math.abs(i) * s ? (a < 0 && (s = -s), c = s * i / a, l = s) : (i < 0 && (o = -o), c = o, l = o * a / i), {
		x: n + c,
		y: r + l
	};
}
function nu(e) {
	var t = G(Y(ou(e) + 1), function() {
		return [];
	});
	return k(e.nodes(), function(n) {
		var r = e.node(n), i = r.rank;
		A(i) || (t[i][r.order] = n);
	}), t;
}
function ru(e) {
	var t = J(G(e.nodes(), function(t) {
		return e.node(t).rank;
	}));
	k(e.nodes(), function(n) {
		var r = e.node(n);
		rs(r, "rank") && (r.rank -= t);
	});
}
function iu(e) {
	var t = J(G(e.nodes(), function(t) {
		return e.node(t).rank;
	})), n = [];
	k(e.nodes(), function(r) {
		var i = e.node(r).rank - t;
		n[i] || (n[i] = []), n[i].push(r);
	});
	var r = 0, i = e.graph().nodeRankFactor;
	k(n, function(t, n) {
		A(t) && n % i !== 0 ? --r : r && k(t, function(t) {
			e.node(t).rank += r;
		});
	});
}
function au(e, t, n, r) {
	var i = {
		width: 0,
		height: 0
	};
	return arguments.length >= 4 && (i.rank = n, i.order = r), Z(e, "border", i, t);
}
function ou(e) {
	return q(G(e.nodes(), function(t) {
		var n = e.node(t).rank;
		if (!A(n)) return n;
	}));
}
function su(e, t) {
	var n = nn();
	try {
		return t();
	} finally {
		console.log(e + " time: " + (nn() - n) + "ms");
	}
}
function cu(e, t) {
	return t();
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/add-border-segments.js
function lu(e) {
	function t(n) {
		var r = e.children(n), i = e.node(n);
		if (r.length && k(r, t), Object.prototype.hasOwnProperty.call(i, "minRank")) {
			i.borderLeft = [], i.borderRight = [];
			for (var a = i.minRank, o = i.maxRank + 1; a < o; ++a) uu(e, "borderLeft", "_bl", n, i, a), uu(e, "borderRight", "_br", n, i, a);
		}
	}
	k(e.children(), t);
}
function uu(e, t, n, r, i, a) {
	var o = {
		width: 0,
		height: 0,
		rank: a,
		borderType: t
	}, s = i[t][a - 1], c = Z(e, "border", o, n);
	i[t][a] = c, e.setParent(c, r), s && e.setEdge(s, c, { weight: 1 });
}
function du(e) {
	k(e.nodes(), function(t) {
		fu(e.node(t));
	}), k(e.edges(), function(t) {
		fu(e.edge(t));
	});
}
function fu(e) {
	var t = e.width;
	e.width = e.height, e.height = t;
}
function pu(e) {
	k(e.nodes(), function(t) {
		mu(e.node(t));
	}), k(e.edges(), function(t) {
		var n = e.edge(t);
		k(n.points, mu), Object.prototype.hasOwnProperty.call(n, "y") && mu(n);
	});
}
function mu(e) {
	e.y = -e.y;
}
function hu(e) {
	k(e.nodes(), function(t) {
		gu(e.node(t));
	}), k(e.edges(), function(t) {
		var n = e.edge(t);
		k(n.points, gu), Object.prototype.hasOwnProperty.call(n, "x") && gu(n);
	});
}
function gu(e) {
	var t = e.x;
	e.x = e.y, e.y = t;
}
function _u(e, t) {
	var n = t.v, r = e.node(n).rank, i = t.w, a = e.node(i).rank, o = t.name, s = e.edge(t), c = s.labelRank;
	if (a !== r + 1) {
		e.removeEdge(t);
		var l = void 0, u, d = 0;
		for (++r; r < a; ++d, ++r) s.points = [], l = {
			width: 0,
			height: 0,
			edgeLabel: s,
			edgeObj: t,
			rank: r
		}, u = Z(e, "edge", l, "_d"), r === c && (l.width = s.width, l.height = s.height, l.dummy = "edge-label", l.labelpos = s.labelpos), e.setEdge(n, u, { weight: s.weight }, o), d === 0 && e.graph().dummyChains.push(u), n = u;
		e.setEdge(n, i, { weight: s.weight }, o);
	}
}
function ed(e) {
	k(e.graph().dummyChains, function(t) {
		var n = e.node(t), r = n.edgeLabel, i;
		for (e.setEdge(n.edgeObj, r); n.dummy;) i = e.successors(t)[0], e.removeNode(t), r.points.push({
			x: n.x,
			y: n.y
		}), n.dummy === "edge-label" && (r.x = n.x, r.y = n.y, r.width = n.width, r.height = n.height), t = i, n = e.node(t);
	});
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/rank/util.js
function td(e) {
	var t = {};
	function n(r) {
		var i = e.node(r);
		if (Object.prototype.hasOwnProperty.call(t, r)) return i.rank;
		t[r] = !0;
		var a = J(G(e.outEdges(r), function(t) {
			return n(t.w) - e.edge(t).minlen;
		}));
		return (a === 1e400 || a == null) && (a = 0), i.rank = a;
	}
	k(e.sources(), n);
}
function Q(e, t) {
	return e.node(t.w).rank - e.node(t.v).rank - e.edge(t).minlen;
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/rank/feasible-tree.js
function nd(e) {
	var t = new j({ directed: !1 }), n = e.nodes()[0], r = e.nodeCount();
	t.setNode(n, {});
	for (var i, a; rd(t, e) < r;) i = id(t, e), a = t.hasNode(i.v) ? Q(e, i) : -Q(e, i), ad(t, e, a);
	return t;
}
function rd(e, t) {
	function n(r) {
		k(t.nodeEdges(r), function(i) {
			var a = i.v, o = r === a ? i.w : a;
			!e.hasNode(o) && !Q(t, i) && (e.setNode(o, {}), e.setEdge(r, o, {}), n(o));
		});
	}
	return k(e.nodes(), n), e.nodeCount();
}
function id(e, t) {
	return cs(t.edges(), function(n) {
		if (e.hasNode(n.v) !== e.hasNode(n.w)) return Q(t, n);
	});
}
function ad(e, t, n) {
	k(e.nodes(), function(e) {
		t.node(e).rank += n;
	});
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/graphlib/alg/topsort.js
ae(1), ae(1), function(e) {
	var t = {}, n = {}, r = [];
	function i(a) {
		if (Object.prototype.hasOwnProperty.call(n, a)) throw new od();
		Object.prototype.hasOwnProperty.call(t, a) || (n[a] = !0, t[a] = !0, k(e.predecessors(a), i), delete n[a], r.push(a));
	}
	if (k(e.sinks(), i), el(t) !== e.nodeCount()) throw new od();
	return r;
}.CycleException = od;
function od() {}
od.prototype = /* @__PURE__ */ Error();
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/graphlib/alg/dfs.js
function sd(e, t, n) {
	C(t) || (t = [t]);
	var r = (e.isDirected() ? e.successors : e.neighbors).bind(e), i = [], a = {};
	return k(t, function(t) {
		if (!e.hasNode(t)) throw Error("Graph does not have node: " + t);
		cd(e, t, n === "post", a, r, i);
	}), i;
}
function cd(e, t, n, r, i, a) {
	Object.prototype.hasOwnProperty.call(r, t) || (r[t] = !0, n || a.push(t), k(i(t), function(t) {
		cd(e, t, n, r, i, a);
	}), n && a.push(t));
}
$.initLowLimValues = dd, $.initCutValues = ld, $.calcCutValue = ud, $.leaveEdge = pd, $.enterEdge = md, $.exchangeEdges = hd;
function $(e) {
	e = _l(e), td(e);
	var t = nd(e);
	dd(t), ld(t, e);
	for (var n, r; n = pd(t);) r = md(t, e, n), hd(t, e, n, r);
}
function ld(e, t) {
	var n = function(e, t) {
		return sd(e, t, "post");
	}(e, e.nodes());
	n = n.slice(0, n.length - 1), k(n, function(n) {
		(function(e, t, n) {
			var r = e.node(n).parent;
			e.edge(n, r).cutvalue = ud(e, t, n);
		})(e, t, n);
	});
}
function ud(e, t, n) {
	var r = e.node(n).parent, i = !0, a = t.edge(n, r), o = 0;
	return a ||= (i = !1, t.edge(r, n)), o = a.weight, k(t.nodeEdges(n), function(a) {
		var s = a.v === n, c = s ? a.w : a.v;
		if (c !== r) {
			var l = s === i, u = t.edge(a).weight;
			if (o += l ? u : -u, function(e, t, n) {
				return e.hasEdge(t, n);
			}(e, n, c)) {
				var d = e.edge(n, c).cutvalue;
				o += l ? -d : d;
			}
		}
	}), o;
}
function dd(e, t) {
	arguments.length < 2 && (t = e.nodes()[0]), fd(e, {}, 1, t);
}
function fd(e, t, n, r, i) {
	var a = n, o = e.node(r);
	return t[r] = !0, k(e.neighbors(r), function(i) {
		Object.prototype.hasOwnProperty.call(t, i) || (n = fd(e, t, n, i, r));
	}), o.low = a, o.lim = n++, i ? o.parent = i : delete o.parent, n;
}
function pd(e) {
	return go(e.edges(), function(t) {
		return e.edge(t).cutvalue < 0;
	});
}
function md(e, t, n) {
	var r = n.v, i = n.w;
	t.hasEdge(r, i) || (r = n.w, i = n.v);
	var a = e.node(r), o = e.node(i), s = a, c = !1;
	return a.lim > o.lim && (s = o, c = !0), cs(T(t.edges(), function(t) {
		return c === _d(e, e.node(t.v), s) && c !== _d(e, e.node(t.w), s);
	}), function(e) {
		return Q(t, e);
	});
}
function hd(e, t, n, r) {
	var i = n.v, a = n.w;
	e.removeEdge(i, a), e.setEdge(r.v, r.w, {}), dd(e), ld(e, t), gd(e, t);
}
function gd(e, t) {
	var n = function(e, t) {
		return sd(e, t, "pre");
	}(e, go(e.nodes(), function(e) {
		return !t.node(e).parent;
	}));
	n = n.slice(1), k(n, function(n) {
		var r = e.node(n).parent, i = t.edge(n, r), a = !1;
		i || (i = t.edge(r, n), a = !0), t.node(n).rank = t.node(r).rank + (a ? i.minlen : -i.minlen);
	});
}
function _d(e, t, n) {
	return n.low <= t.lim && t.lim <= n.lim;
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/rank/index.js
function ef(e) {
	switch (e.graph().ranker) {
		case "network-simplex":
			rf(e);
			break;
		case "tight-tree":
			nf(e);
			break;
		case "longest-path":
			tf(e);
			break;
		default: rf(e);
	}
}
var tf = td;
function nf(e) {
	td(e), nd(e);
}
function rf(e) {
	$(e);
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/nesting-graph.js
function af(e) {
	var t = Z(e, "root", {}, "_root"), n = sf(e), r = q(D(n)) - 1, i = 2 * r + 1;
	e.graph().nestingRoot = t, k(e.edges(), function(t) {
		e.edge(t).minlen *= i;
	});
	var a = function(e) {
		return O(e.edges(), function(t, n) {
			return t + e.edge(n).weight;
		}, 0);
	}(e) + 1;
	k(e.children(), function(o) {
		of(e, t, i, a, r, n, o);
	}), e.graph().nodeRankFactor = i;
}
function of(e, t, n, r, i, a, o) {
	var s = e.children(o);
	if (!s.length) o !== t && e.setEdge(t, o, {
		weight: 0,
		minlen: n
	});
	else {
		var c = au(e, "_bt"), l = au(e, "_bb"), u = e.node(o);
		e.setParent(c, o), u.borderTop = c, e.setParent(l, o), u.borderBottom = l, k(s, function(s) {
			of(e, t, n, r, i, a, s);
			var u = e.node(s), d = u.borderTop ? u.borderTop : s, f = u.borderBottom ? u.borderBottom : s, p = u.borderTop ? r : 2 * r, m = d === f ? i - a[o] + 1 : 1;
			e.setEdge(c, d, {
				weight: p,
				minlen: m,
				nestingEdge: !0
			}), e.setEdge(f, l, {
				weight: p,
				minlen: m,
				nestingEdge: !0
			});
		}), e.parent(o) || e.setEdge(t, c, {
			weight: 0,
			minlen: i + a[o]
		});
	}
}
function sf(e) {
	var t = {};
	function n(r, i) {
		var a = e.children(r);
		a && a.length && k(a, function(e) {
			n(e, i + 1);
		}), t[r] = i;
	}
	return k(e.children(), function(e) {
		n(e, 1);
	}), t;
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/order/add-subgraph-constraints.js
function cf(e, t, n) {
	var r = {}, i;
	k(n, function(n) {
		for (var a = e.parent(n), o, s; a;) {
			if ((o = e.parent(a)) ? (s = r[o], r[o] = a) : (s = i, i = a), s && s !== a) {
				t.setEdge(s, a);
				return;
			}
			a = o;
		}
	});
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/order/build-layer-graph.js
function lf(e, t, n) {
	var r = function(e) {
		for (var t; e.hasNode(t = nl("_root")););
		return t;
	}(e), i = new j({ compound: !0 }).setGraph({ root: r }).setDefaultNodeLabel(function(t) {
		return e.node(t);
	});
	return k(e.nodes(), function(a) {
		var o = e.node(a), s = e.parent(a);
		(o.rank === t || o.minRank <= t && t <= o.maxRank) && (i.setNode(a), i.setParent(a, s || r), k(e[n](a), function(t) {
			var n = t.v === a ? t.w : t.v, r = i.edge(n, a), o = A(r) ? 0 : r.weight;
			i.setEdge(n, a, { weight: e.edge(t).weight + o });
		}), Object.prototype.hasOwnProperty.call(o, "minRank") && i.setNode(a, {
			borderLeft: o.borderLeft[t],
			borderRight: o.borderRight[t]
		}));
	}), i;
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/order/cross-count.js
function uf(e, t) {
	for (var n = 0, r = 1; r < t.length; ++r) n += df(e, t[r - 1], t[r]);
	return n;
}
function df(e, t, n) {
	for (var r = il(n, G(n, function(e, t) {
		return t;
	})), i = V(G(t, function(t) {
		return X(G(e.outEdges(t), function(t) {
			return {
				pos: r[t.w],
				weight: e.edge(t).weight
			};
		}), "pos");
	})), a = 1; a < n.length;) a <<= 1;
	var o = 2 * a - 1;
	--a;
	var s = G(Array(o), function() {
		return 0;
	}), c = 0;
	return k(i.forEach(function(e) {
		var t = e.pos + a;
		s[t] += e.weight;
		for (var n = 0; t > 0;) t % 2 && (n += s[t + 1]), t = t - 1 >> 1, s[t] += e.weight;
		c += e.weight * n;
	})), c;
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/order/init-order.js
function ff(e) {
	var t = {}, n = T(e.nodes(), function(t) {
		return !e.children(t).length;
	}), r = G(Y(q(G(n, function(t) {
		return e.node(t).rank;
	})) + 1), function() {
		return [];
	});
	function i(n) {
		rs(t, n) || (t[n] = !0, r[e.node(n).rank].push(n), k(e.successors(n), i));
	}
	var a = X(n, function(t) {
		return e.node(t).rank;
	});
	return k(a, i), r;
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/order/barycenter.js
function pf(e, t) {
	return G(t, function(t) {
		var n = e.inEdges(t);
		if (n.length) {
			var r = O(n, function(t, n) {
				var r = e.edge(n), i = e.node(n.v);
				return {
					sum: t.sum + r.weight * i.order,
					weight: t.weight + r.weight
				};
			}, {
				sum: 0,
				weight: 0
			});
			return {
				v: t,
				barycenter: r.sum / r.weight,
				weight: r.weight
			};
		}
		return { v: t };
	});
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/order/resolve-conflicts.js
function mf(e, t) {
	var n = {};
	return k(e, function(e, t) {
		var r = n[e.v] = {
			indegree: 0,
			in: [],
			out: [],
			vs: [e.v],
			i: t
		};
		A(e.barycenter) || (r.barycenter = e.barycenter, r.weight = e.weight);
	}), k(t.edges(), function(e) {
		var t = n[e.v], r = n[e.w];
		!A(t) && !A(r) && (r.indegree++, t.out.push(n[e.w]));
	}), hf(T(n, function(e) {
		return !e.indegree;
	}));
}
function hf(e) {
	var t = [];
	function n(e) {
		return function(t) {
			t.merged || (A(t.barycenter) || A(e.barycenter) || t.barycenter >= e.barycenter) && gf(e, t);
		};
	}
	function r(t) {
		return function(n) {
			n.in.push(t), --n.indegree === 0 && e.push(n);
		};
	}
	for (; e.length;) {
		var i = e.pop();
		t.push(i), k(i.in.reverse(), n(i)), k(i.out, r(i));
	}
	return G(T(t, function(e) {
		return !e.merged;
	}), function(e) {
		return pc(e, [
			"vs",
			"i",
			"barycenter",
			"weight"
		]);
	});
}
function gf(e, t) {
	var n = 0, r = 0;
	e.weight && (n += e.barycenter * e.weight, r += e.weight), t.weight && (n += t.barycenter * t.weight, r += t.weight), e.vs = t.vs.concat(e.vs), e.barycenter = n / r, e.weight = r, e.i = Math.min(t.i, e.i), t.merged = !0;
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/order/sort.js
function _f(e, t) {
	var n = function(e, t) {
		var n = {
			lhs: [],
			rhs: []
		};
		return k(e, function(e) {
			t(e) ? n.lhs.push(e) : n.rhs.push(e);
		}), n;
	}(e, function(e) {
		return Object.prototype.hasOwnProperty.call(e, "barycenter");
	}), r = n.lhs, i = X(n.rhs, function(e) {
		return -e.i;
	}), a = [], o = 0, s = 0, c = 0;
	r.sort(function(e) {
		return function(t, n) {
			return t.barycenter < n.barycenter ? -1 : t.barycenter > n.barycenter ? 1 : e ? n.i - t.i : t.i - n.i;
		};
	}(!!t)), c = ep(a, i, c), k(r, function(e) {
		c += e.vs.length, a.push(e.vs), o += e.barycenter * e.weight, s += e.weight, c = ep(a, i, c);
	});
	var l = { vs: V(a) };
	return s && (l.barycenter = o / s, l.weight = s), l;
}
function ep(e, t, n) {
	for (var r; t.length && (r = W(t)).i <= n;) t.pop(), e.push(r.vs), n++;
	return n;
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/order/sort-subgraph.js
function tp(e, t, n, r) {
	var i = e.children(t), a = e.node(t), o = a ? a.borderLeft : void 0, s = a ? a.borderRight : void 0, c = {};
	o && (i = T(i, function(e) {
		return e !== o && e !== s;
	}));
	var l = pf(e, i);
	k(l, function(t) {
		if (e.children(t.v).length) {
			var i = tp(e, t.v, n, r);
			c[t.v] = i, Object.prototype.hasOwnProperty.call(i, "barycenter") && np(t, i);
		}
	});
	var u = mf(l, n);
	(function(e, t) {
		k(e, function(e) {
			e.vs = V(e.vs.map(function(e) {
				return t[e] ? t[e].vs : e;
			}));
		});
	})(u, c);
	var d = _f(u, r);
	if (o && (d.vs = V([
		o,
		d.vs,
		s
	]), e.predecessors(o).length)) {
		var f = e.node(e.predecessors(o)[0]), p = e.node(e.predecessors(s)[0]);
		Object.prototype.hasOwnProperty.call(d, "barycenter") || (d.barycenter = 0, d.weight = 0), d.barycenter = (d.barycenter * d.weight + f.order + p.order) / (d.weight + 2), d.weight += 2;
	}
	return d;
}
function np(e, t) {
	A(e.barycenter) ? (e.barycenter = t.barycenter, e.weight = t.weight) : (e.barycenter = (e.barycenter * e.weight + t.barycenter * t.weight) / (e.weight + t.weight), e.weight += t.weight);
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/order/index.js
function rp(e) {
	var t = ou(e), n = ip(e, Y(1, t + 1), "inEdges"), r = ip(e, Y(t - 1, -1, -1), "outEdges"), i = ff(e);
	op(e, i);
	for (var a = 1e400, o, s = 0, c = 0; c < 4; ++s, ++c) {
		ap(s % 2 ? n : r, s % 4 >= 2), i = nu(e);
		var l = uf(e, i);
		l < a && (c = 0, o = oo(i), a = l);
	}
	op(e, o);
}
function ip(e, t, n) {
	return G(t, function(t) {
		return lf(e, t, n);
	});
}
function ap(e, t) {
	var n = new j();
	k(e, function(e) {
		var r = tp(e, e.graph().root, n, t);
		k(r.vs, function(t, n) {
			e.node(t).order = n;
		}), cf(e, n, r.vs);
	});
}
function op(e, t) {
	k(t, function(t) {
		k(t, function(t, n) {
			e.node(t).order = n;
		});
	});
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/parent-dummy-chains.js
function sp(e) {
	var t = lp(e);
	k(e.graph().dummyChains, function(n) {
		for (var r = e.node(n), i = r.edgeObj, a = cp(e, t, i.v, i.w), o = a.path, s = a.lca, c = 0, l = o[c], u = !0; n !== i.w;) {
			if (r = e.node(n), u) {
				for (; (l = o[c]) !== s && e.node(l).maxRank < r.rank;) c++;
				l === s && (u = !1);
			}
			if (!u) {
				for (; c < o.length - 1 && e.node(l = o[c + 1]).minRank <= r.rank;) c++;
				l = o[c];
			}
			e.setParent(n, l), n = e.successors(n)[0];
		}
	});
}
function cp(e, t, n, r) {
	var i = [], a = [], o = Math.min(t[n].low, t[r].low), s = Math.max(t[n].lim, t[r].lim), c = n, l;
	do
		c = e.parent(c), i.push(c);
	while (c && (t[c].low > o || s > t[c].lim));
	for (l = c, c = r; (c = e.parent(c)) !== l;) a.push(c);
	return {
		path: i.concat(a.reverse()),
		lca: l
	};
}
function lp(e) {
	var t = {}, n = 0;
	function r(i) {
		var a = n;
		k(e.children(i), r), t[i] = {
			low: a,
			lim: n++
		};
	}
	return k(e.children(), r), t;
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/position/bk.js
function up(e, t) {
	var n = {};
	return O(t, function(t, r) {
		var i = 0, a = 0, o = t.length, s = W(r);
		return k(r, function(t, c) {
			var l = function(e, t) {
				if (e.node(t).dummy) return go(e.predecessors(t), function(t) {
					return e.node(t).dummy;
				});
			}(e, t), u = l ? e.node(l).order : o;
			(l || t === s) && (k(r.slice(a, c + 1), function(t) {
				k(e.predecessors(t), function(r) {
					var a = e.node(r), o = a.order;
					(o < i || u < o) && !(a.dummy && e.node(t).dummy) && fp(n, r, t);
				});
			}), a = c + 1, i = u);
		}), r;
	}), n;
}
function dp(e, t) {
	var n = {};
	function r(t, r, i, a, o) {
		var s;
		k(Y(r, i), function(r) {
			s = t[r], e.node(s).dummy && k(e.predecessors(s), function(t) {
				var r = e.node(t);
				r.dummy && (r.order < a || r.order > o) && fp(n, t, s);
			});
		});
	}
	return O(t, function(t, n) {
		var i = -1, a, o = 0;
		return k(n, function(s, c) {
			if (e.node(s).dummy === "border") {
				var l = e.predecessors(s);
				l.length && (a = e.node(l[0]).order, r(n, o, c, i, a), o = c, i = a);
			}
			r(n, o, n.length, a, t.length);
		}), n;
	}), n;
}
function fp(e, t, n) {
	if (t > n) {
		var r = t;
		t = n, n = r;
	}
	Object.prototype.hasOwnProperty.call(e, t) || Object.defineProperty(e, t, {
		enumerable: !0,
		configurable: !0,
		value: {},
		writable: !0
	});
	var i = e[t];
	Object.defineProperty(i, n, {
		enumerable: !0,
		configurable: !0,
		value: !0,
		writable: !0
	});
}
function pp(e, t, n) {
	if (t > n) {
		var r = t;
		t = n, n = r;
	}
	return !!e[t] && Object.prototype.hasOwnProperty.call(e[t], n);
}
function mp(e, t, n, r) {
	var i = {}, a = {}, o = {};
	return k(t, function(e) {
		k(e, function(e, t) {
			i[e] = e, a[e] = e, o[e] = t;
		});
	}), k(t, function(e) {
		var t = -1;
		k(e, function(e) {
			var s = r(e);
			if (s.length) {
				s = X(s, function(e) {
					return o[e];
				});
				for (var c = (s.length - 1) / 2, l = Math.floor(c), u = Math.ceil(c); l <= u; ++l) {
					var d = s[l];
					a[e] === e && t < o[d] && !pp(n, e, d) && (a[d] = e, a[e] = i[e] = i[d], t = o[d]);
				}
			}
		});
	}), {
		root: i,
		align: a
	};
}
function hp(e, t, n, r, i) {
	var a = {}, o = gp(e, t, n, i), s = i ? "borderLeft" : "borderRight";
	function c(e, t) {
		for (var n = o.nodes(), r = n.pop(), i = {}; r;) i[r] ? e(r) : (i[r] = !0, n.push(r), n = n.concat(t(r))), r = n.pop();
	}
	return c(function(e) {
		a[e] = o.inEdges(e).reduce(function(e, t) {
			return Math.max(e, a[t.v] + o.edge(t));
		}, 0);
	}, o.predecessors.bind(o)), c(function(t) {
		var n = o.outEdges(t).reduce(function(e, t) {
			return Math.min(e, a[t.w] - o.edge(t));
		}, 1e400), r = e.node(t);
		n !== 1e400 && r.borderType !== s && (a[t] = Math.max(a[t], n));
	}, o.successors.bind(o)), k(r, function(e) {
		a[e] = a[n[e]];
	}), a;
}
function gp(e, t, n, r) {
	var i = new j(), a = e.graph(), o = rm(a.nodesep, a.edgesep, r);
	return k(t, function(t) {
		var r;
		k(t, function(t) {
			var a = n[t];
			if (i.setNode(a), r) {
				var s = n[r], c = i.edge(s, a);
				i.setEdge(s, a, Math.max(o(e, t, r), c || 0));
			}
			r = t;
		});
	}), i;
}
function _p(e, t) {
	return cs(D(t), function(t) {
		var n = -1e400, r = 1e400;
		return function(e, t) {
			return e == null ? e : it(e, pt(t), B);
		}(t, function(t, i) {
			var a = function(e, t) {
				return e.node(t).width;
			}(e, i) / 2;
			n = Math.max(t + a, n), r = Math.min(t - a, r);
		}), n - r;
	});
}
function em(e, t) {
	var n = D(t), r = J(n), i = q(n);
	k(["u", "d"], function(n) {
		k(["l", "r"], function(a) {
			var o = n + a, s = e[o], c;
			if (s !== t) {
				var l = D(s);
				(c = a === "l" ? r - J(l) : i - q(l)) && (e[o] = K(s, function(e) {
					return e + c;
				}));
			}
		});
	});
}
function tm(e, t) {
	return K(e.ul, function(n, r) {
		if (t) return e[t.toLowerCase()][r];
		var i = X(G(e, r));
		return (i[1] + i[2]) / 2;
	});
}
function nm(e) {
	var t = nu(e), n = ss(up(e, t), dp(e, t)), r = {}, i;
	return k(["u", "d"], function(a) {
		i = a === "u" ? t : D(t).reverse(), k(["l", "r"], function(t) {
			t === "r" && (i = G(i, function(e) {
				return D(e).reverse();
			}));
			var o = (a === "u" ? e.predecessors : e.successors).bind(e), s = mp(e, i, n, o), c = hp(e, i, s.root, s.align, t === "r");
			t === "r" && (c = K(c, function(e) {
				return -e;
			})), r[a + t] = c;
		});
	}), em(r, _p(e, r)), tm(r, e.graph().align);
}
function rm(e, t, n) {
	return function(r, i, a) {
		var o = r.node(i), s = r.node(a), c = 0, l;
		if (c += o.width / 2, Object.prototype.hasOwnProperty.call(o, "labelpos")) switch (o.labelpos.toLowerCase()) {
			case "l":
				l = -o.width / 2;
				break;
			case "r": l = o.width / 2;
		}
		if (l && (c += n ? l : -l), l = 0, c += (o.dummy ? t : e) / 2, c += (s.dummy ? t : e) / 2, c += s.width / 2, Object.prototype.hasOwnProperty.call(s, "labelpos")) switch (s.labelpos.toLowerCase()) {
			case "l":
				l = s.width / 2;
				break;
			case "r": l = -s.width / 2;
		}
		return l && (c += n ? l : -l), l = 0, c;
	};
}
function im(e) {
	var t = nu(e), n = e.graph().ranksep, r = 0;
	k(t, function(t) {
		var i = q(G(t, function(t) {
			return e.node(t).height;
		}));
		k(t, function(t) {
			e.node(t).y = r + i / 2;
		}), r += i + n;
	});
}
// node_modules/.pnpm/dagre-d3-es@7.0.14/node_modules/dagre-d3-es/src/dagre/layout.js
function am(e, t) {
	var n = t && t.debugTiming ? su : cu;
	n("layout", () => {
		var t = n("  buildLayoutGraph", () => gm(e));
		n("  runLayout", () => om(t, n)), n("  updateInputGraph", () => sm(e, t));
	});
}
function om(e, t) {
	t("    makeSpaceForEdgeLabels", () => _m(e)), t("    removeSelfEdges", () => oh(e)), t("    acyclic", () => ml(e)), t("    nestingGraph.run", () => af(e)), t("    rank", () => ef(eu(e))), t("    injectEdgeLabelProxies", () => eh(e)), t("    removeEmptyRanks", () => iu(e)), t("    nestingGraph.cleanup", () => function(e) {
		var t = e.graph();
		e.removeNode(t.nestingRoot), delete t.nestingRoot, k(e.edges(), function(t) {
			e.edge(t).nestingEdge && e.removeEdge(t);
		});
	}(e)), t("    normalizeRanks", () => ru(e)), t("    assignRankMinMax", () => th(e)), t("    removeEdgeLabelProxies", () => function(e) {
		k(e.nodes(), function(t) {
			var n = e.node(t);
			n.dummy === "edge-proxy" && (e.edge(n.e).labelRank = n.rank, e.removeNode(t));
		});
	}(e)), t("    normalize.run", () => function(e) {
		e.graph().dummyChains = [], k(e.edges(), function(t) {
			_u(e, t);
		});
	}(e)), t("    parentDummyChains", () => sp(e)), t("    addBorderSegments", () => lu(e)), t("    order", () => rp(e)), t("    insertSelfEdges", () => sh(e)), t("    adjustCoordinateSystem", () => function(e) {
		var t = e.graph().rankdir.toLowerCase();
		(t === "lr" || t === "rl") && du(e);
	}(e)), t("    position", () => function(e) {
		e = eu(e), im(e), function(e, t) {
			return e && mt(e, pt(t));
		}(nm(e), function(t, n) {
			e.node(n).x = t;
		});
	}(e)), t("    positionSelfEdges", () => ch(e)), t("    removeBorderNodes", () => ah(e)), t("    normalize.undo", () => ed(e)), t("    fixupEdgeLabelCoords", () => ih(e)), t("    undoCoordinateSystem", () => function(e) {
		var t = e.graph().rankdir.toLowerCase();
		(t === "bt" || t === "rl") && pu(e), (t === "lr" || t === "rl") && (hu(e), du(e));
	}(e)), t("    translateGraph", () => nh(e)), t("    assignNodeIntersects", () => rh(e)), t("    reversePoints", () => function(e) {
		k(e.edges(), function(t) {
			var n = e.edge(t);
			n.reversed && n.points.reverse();
		});
	}(e)), t("    acyclic.undo", () => gl(e));
}
function sm(e, t) {
	k(e.nodes(), function(n) {
		var r = e.node(n), i = t.node(n);
		r && (r.x = i.x, r.y = i.y, t.children(n).length && (r.width = i.width, r.height = i.height));
	}), k(e.edges(), function(n) {
		var r = e.edge(n), i = t.edge(n);
		r.points = i.points, Object.prototype.hasOwnProperty.call(i, "x") && (r.x = i.x, r.y = i.y);
	}), e.graph().width = t.graph().width, e.graph().height = t.graph().height;
}
var cm = [
	"nodesep",
	"edgesep",
	"ranksep",
	"marginx",
	"marginy"
], lm = {
	ranksep: 50,
	edgesep: 20,
	nodesep: 50,
	rankdir: "tb"
}, um = [
	"acyclicer",
	"ranker",
	"rankdir",
	"align"
], dm = ["width", "height"], fm = {
	width: 0,
	height: 0
}, pm = [
	"minlen",
	"weight",
	"width",
	"height",
	"labeloffset"
], mm = {
	minlen: 1,
	weight: 1,
	width: 0,
	height: 0,
	labeloffset: 10,
	labelpos: "r"
}, hm = ["labelpos"];
function gm(e) {
	var t = new j({
		multigraph: !0,
		compound: !0
	}), n = uh(e.graph());
	return t.setGraph(ss({}, lm, lh(n, cm), pc(n, um))), k(e.nodes(), function(n) {
		var r = uh(e.node(n));
		t.setNode(n, lo(lh(r, dm), fm)), t.setParent(n, e.parent(n));
	}), k(e.edges(), function(n) {
		var r = uh(e.edge(n));
		t.setEdge(n, ss({}, mm, lh(r, pm), pc(r, hm)));
	}), t;
}
function _m(e) {
	var t = e.graph();
	t.ranksep /= 2, k(e.edges(), function(n) {
		var r = e.edge(n);
		r.minlen *= 2, r.labelpos.toLowerCase() !== "c" && (t.rankdir === "TB" || t.rankdir === "BT" ? r.width += r.labeloffset : r.height += r.labeloffset);
	});
}
function eh(e) {
	k(e.edges(), function(t) {
		var n = e.edge(t);
		if (n.width && n.height) {
			var r = e.node(t.v);
			Z(e, "edge-proxy", {
				rank: (e.node(t.w).rank - r.rank) / 2 + r.rank,
				e: t
			}, "_ep");
		}
	});
}
function th(e) {
	var t = 0;
	k(e.nodes(), function(n) {
		var r = e.node(n);
		r.borderTop && (r.minRank = e.node(r.borderTop).rank, r.maxRank = e.node(r.borderBottom).rank, t = q(t, r.maxRank));
	}), e.graph().maxRank = t;
}
function nh(e) {
	var t = 1e400, n = 0, r = 1e400, i = 0, a = e.graph(), o = a.marginx || 0, s = a.marginy || 0;
	function c(e) {
		var a = e.x, o = e.y, s = e.width, c = e.height;
		t = Math.min(t, a - s / 2), n = Math.max(n, a + s / 2), r = Math.min(r, o - c / 2), i = Math.max(i, o + c / 2);
	}
	k(e.nodes(), function(t) {
		c(e.node(t));
	}), k(e.edges(), function(t) {
		var n = e.edge(t);
		Object.prototype.hasOwnProperty.call(n, "x") && c(n);
	}), t -= o, r -= s, k(e.nodes(), function(n) {
		var i = e.node(n);
		i.x -= t, i.y -= r;
	}), k(e.edges(), function(n) {
		var i = e.edge(n);
		k(i.points, function(e) {
			e.x -= t, e.y -= r;
		}), Object.prototype.hasOwnProperty.call(i, "x") && (i.x -= t), Object.prototype.hasOwnProperty.call(i, "y") && (i.y -= r);
	}), a.width = n - t + o, a.height = i - r + s;
}
function rh(e) {
	k(e.edges(), function(t) {
		var n = e.edge(t), r = e.node(t.v), i = e.node(t.w), a, o;
		n.points ? (a = n.points[0], o = n.points[n.points.length - 1]) : (n.points = [], a = i, o = r), n.points.unshift(tu(r, a)), n.points.push(tu(i, o));
	});
}
function ih(e) {
	k(e.edges(), function(t) {
		var n = e.edge(t);
		if (Object.prototype.hasOwnProperty.call(n, "x")) switch ((n.labelpos === "l" || n.labelpos === "r") && (n.width -= n.labeloffset), n.labelpos) {
			case "l":
				n.x -= n.width / 2 + n.labeloffset;
				break;
			case "r": n.x += n.width / 2 + n.labeloffset;
		}
	});
}
function ah(e) {
	k(e.nodes(), function(t) {
		if (e.children(t).length) {
			var n = e.node(t), r = e.node(n.borderTop), i = e.node(n.borderBottom), a = e.node(W(n.borderLeft)), o = e.node(W(n.borderRight));
			n.width = Math.abs(o.x - a.x), n.height = Math.abs(i.y - r.y), n.x = a.x + n.width / 2, n.y = r.y + n.height / 2;
		}
	}), k(e.nodes(), function(t) {
		e.node(t).dummy === "border" && e.removeNode(t);
	});
}
function oh(e) {
	k(e.edges(), function(t) {
		if (t.v === t.w) {
			var n = e.node(t.v);
			n.selfEdges ||= [], n.selfEdges.push({
				e: t,
				label: e.edge(t)
			}), e.removeEdge(t);
		}
	});
}
function sh(e) {
	var t = nu(e);
	k(t, function(t) {
		var n = 0;
		k(t, function(t, r) {
			var i = e.node(t);
			i.order = r + n, k(i.selfEdges, function(t) {
				Z(e, "selfedge", {
					width: t.label.width,
					height: t.label.height,
					rank: i.rank,
					order: r + ++n,
					e: t.e,
					label: t.label
				}, "_se");
			}), delete i.selfEdges;
		});
	});
}
function ch(e) {
	k(e.nodes(), function(t) {
		var n = e.node(t);
		if (n.dummy === "selfedge") {
			var r = e.node(n.e.v), i = r.x + r.width / 2, a = r.y, o = n.x - i, s = r.height / 2;
			e.setEdge(n.e, n.label), e.removeNode(t), n.label.points = [
				{
					x: i + 2 * o / 3,
					y: a - s
				},
				{
					x: i + 5 * o / 6,
					y: a - s
				},
				{
					x: i + o,
					y: a
				},
				{
					x: i + 5 * o / 6,
					y: a + s
				},
				{
					x: i + 2 * o / 3,
					y: a + s
				}
			], n.label.x = n.x, n.label.y = n.y;
		}
	});
}
function lh(e, t) {
	return K(pc(e, t), Number);
}
function uh(e) {
	var t = {};
	return k(e, function(e, n) {
		t[n.toLowerCase()] = e;
	}), t;
}
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/dagre-SPEB5RXH.mjs
var dh = /* @__PURE__ */ c((e, t, n) => Math.max(t, Math.min(n, e)), "clamp"), fh = /* @__PURE__ */ c((e = "TB") => {
	switch (e) {
		case "BT": return "bottom";
		case "LR": return "right";
		case "RL": return "left";
		default: return "top";
	}
}, "getDefaultSelfLoopSide"), ph = /* @__PURE__ */ c((e) => e === "flowchart" || e === "flowchart-v2" || e === "stateDiagram" || e === "er" || e === "classDiagram", "shouldMergeSelfLoopSegments"), mh = [
	"x",
	"y",
	"width",
	"height",
	"labelBBox",
	"intersect",
	"calcIntersect",
	"diff",
	"clusterNode"
], hh = /* @__PURE__ */ c((e, t, n, r, i) => {
	let a = [], o = /* @__PURE__ */ new Set();
	if (n.forEach(({ start: e, end: t }) => {
		e !== r && o.add(e), t !== r && o.add(t);
	}), o.forEach((t) => {
		let n = e.node(t);
		typeof n?.x == "number" && typeof n?.y == "number" && a.push(n);
	}), a.length === 0 && n.forEach(({ edge: e }) => {
		(e.points ?? []).forEach((e) => {
			typeof e?.x == "number" && typeof e?.y == "number" && a.push(e);
		});
	}), a.length === 0) return fh(i);
	let s = a.reduce((e, t) => ({
		x: e.x + t.x / a.length,
		y: e.y + t.y / a.length
	}), {
		x: 0,
		y: 0
	}), c = s.x - t.x, l = s.y - t.y;
	return Math.abs(c) > Math.abs(l) ? c > 0 ? "right" : "left" : Math.abs(l) > 0 ? l > 0 ? "bottom" : "top" : fh(i);
}, "getSelfLoopSide"), gh = /* @__PURE__ */ c((e, t = "top", n = 0, r = 0) => {
	let i = e.x, a = e.y - n, o = e.width / 2, s = e.height / 2, c = Math.max(36, Math.min(100, e.width * .8)), l = dh(Math.max(r, e.width * .35), 36, c), u = dh(Math.min(e.width, e.height) * .45, 24, 48);
	switch (t) {
		case "bottom": {
			let e = a + s;
			return [
				{
					x: i - l / 2,
					y: e
				},
				{
					x: i - l / 2,
					y: e + u
				},
				{
					x: i + l / 2,
					y: e + u
				},
				{
					x: i + l / 2,
					y: e
				}
			];
		}
		case "right": {
			let e = i + o;
			return [
				{
					x: e,
					y: a - l / 2
				},
				{
					x: e + u,
					y: a - l / 2
				},
				{
					x: e + u,
					y: a + l / 2
				},
				{
					x: e,
					y: a + l / 2
				}
			];
		}
		case "left": {
			let e = i - o;
			return [
				{
					x: e,
					y: a - l / 2
				},
				{
					x: e - u,
					y: a - l / 2
				},
				{
					x: e - u,
					y: a + l / 2
				},
				{
					x: e,
					y: a + l / 2
				}
			];
		}
		default: {
			let e = a - s;
			return [
				{
					x: i - l / 2,
					y: e
				},
				{
					x: i - l / 2,
					y: e - u
				},
				{
					x: i + l / 2,
					y: e - u
				},
				{
					x: i + l / 2,
					y: e
				}
			];
		}
	}
}, "getSelfLoopPoints"), _h = /* @__PURE__ */ c((e, t, n = "top", r = 0, i = {}) => {
	let a = e.x, o = e.y - r, s = i.width ?? 0, c = i.height ?? 0;
	switch (n) {
		case "bottom": return {
			x: a,
			y: Math.max(...t.map((e) => e.y)) + c / 2 + 4
		};
		case "right": return {
			x: Math.max(...t.map((e) => e.x)) + s / 2 + 4,
			y: o
		};
		case "left": return {
			x: Math.min(...t.map((e) => e.x)) - s / 2 - 4,
			y: o
		};
		default: return {
			x: a,
			y: Math.min(...t.map((e) => e.y)) - c / 2 - 4
		};
	}
}, "getSelfLoopLabelPosition"), eg = /* @__PURE__ */ c((e, t = 0, { mergeSelfLoops: n = !0 } = {}) => {
	let r = /* @__PURE__ */ new Map(), i = [], a = e.graph()?.rankdir;
	return e.edges().forEach((t) => {
		let a = e.edge(t);
		if (n && a.selfLoop) {
			let e = a.selfLoop.id;
			r.has(e) || r.set(e, []), r.get(e).push({
				edge: a,
				start: t.v,
				end: t.w
			});
		} else i.push({
			edge: a,
			start: t.v,
			end: t.w
		});
	}), r.forEach((n) => {
		if (n.length !== 3) {
			n.forEach((e) => i.push(e));
			return;
		}
		n.sort((e, t) => e.edge.selfLoop.order - t.edge.selfLoop.order);
		let [r, o, s] = n, c = r.edge.originalEdge ?? o.edge.originalEdge ?? s.edge.originalEdge ?? o.edge, l = e.node(c.start);
		if (!l) {
			n.forEach((e) => i.push(e));
			return;
		}
		let u = {
			width: o.edge.width,
			height: o.edge.height
		}, d = hh(e, l, n, c.start, a), f = gh(l, d, t, u.width ?? 0), p = _h(l, f, d, t, u), m = {
			...o.edge,
			...c,
			id: c.id,
			points: f,
			start: c.start,
			end: c.end,
			x: p.x,
			y: p.y,
			width: u.width,
			height: u.height,
			labelStyle: o.edge.labelStyle,
			fromCluster: r.edge.fromCluster ?? o.edge.fromCluster ?? s.edge.fromCluster,
			toCluster: r.edge.toCluster ?? o.edge.toCluster ?? s.edge.toCluster
		};
		delete m.selfLoop, delete m.originalEdge, i.push({
			edge: m,
			start: m.start,
			end: m.end
		});
	}), i;
}, "getEdgesToRender"), tg = /* @__PURE__ */ c(async ({ element: e, graph: i, diagramType: o, id: f, parentCluster: m, siteConfig: h }) => {
	let g = i.graph().rankdir;
	d.trace("Dir in recursive render - dir:", g);
	let { clusters: ee, edgePaths: te, edgeLabels: _, nodes: v, rootGroups: y } = t(e, { edgePathsClass: "edgePaths" });
	i.nodes() ? d.info("Recursive render XXX", i.nodes()) : d.info("No nodes found for", i), i.edges().length > 0 && d.info("Recursive edges", i.edge(i.edges()[0]));
	let ne = ph(o);
	await Promise.all(i.nodes().map(async function(e) {
		let t = i.node(e);
		if (m !== void 0) {
			let t = JSON.parse(JSON.stringify(m.clusterData));
			d.trace("Setting data for parent cluster XXX\n Node.id = ", e, "\n data=", t.height, "\nParent cluster", m.height), i.setNode(m.id, t), i.parent(e) || (d.trace("Setting parent", e, m.id), i.setParent(e, m.id, t));
		}
		if (d.info("(Insert) Node XXX" + e + ": " + JSON.stringify(i.node(e))), t?.clusterNode) {
			d.info("Cluster identified XBX", e, t.width, i.node(e));
			let { ranksep: n, nodesep: r } = i.graph();
			t.graph.setGraph({
				...t.graph.graph(),
				ranksep: n + 25,
				nodesep: r
			});
			let a = await cg({
				element: v,
				graph: t.graph,
				diagramType: o,
				id: f,
				parentCluster: i.node(e),
				siteConfig: h
			}), c = a.elem;
			s(t, c), t.diff = a.diff || 0, d.info("New compound node after recursive render XAX", e, "width", t.width, "height", t.height), u(c, t);
		} else i.children(e).length > 0 ? (d.trace("Cluster - the non recursive path XBX", e, t.id, t, t.width, "Graph:", i), d.trace(r(t.id, i)), n.set(t.id, {
			id: r(t.id, i),
			node: t
		})) : (d.trace("Node - the non recursive path XAX", e, v, i.node(e), g), await a(v, i.node(e), {
			config: h,
			dir: g
		}));
	})), await (/* @__PURE__ */ c(async () => {
		let e = i.edges().map(async function(e) {
			let t = i.edge(e.v, e.w, e.name);
			if (d.info("Edge " + e.v + " -> " + e.w + ": " + JSON.stringify(e)), d.info("Edge " + e.v + " -> " + e.w + ": ", e, " ", JSON.stringify(i.edge(e))), d.info("Fix", n, "ids:", e.v, e.w, "Translating: ", n.get(e.v), n.get(e.w)), ne && t.selfLoop) {
				if (t.selfLoop.order !== 1) return;
				let e = {
					...t.originalEdge,
					...t,
					id: t.selfLoop.id,
					startLabelLeft: t.originalEdge?.startLabelLeft ?? t.startLabelLeft,
					startLabelRight: t.originalEdge?.startLabelRight ?? t.startLabelRight,
					endLabelLeft: t.originalEdge?.endLabelLeft ?? t.endLabelLeft,
					endLabelRight: t.originalEdge?.endLabelRight ?? t.endLabelRight
				};
				await p(_, e), t.width = e.width, t.height = e.height, t.labelStyle = e.labelStyle;
			} else await p(_, t);
		});
		await Promise.all(e);
	}, "processEdges"))();
	let { subGraphTitleTotalMargin: b } = l(h);
	return {
		elem: y,
		graph: i,
		groups: {
			clusters: ee,
			edgePaths: te,
			edgeLabels: _,
			nodes: v,
			rootGroups: y
		},
		diagramType: o,
		id: f,
		mergeSelfLoops: ne,
		subGraphTitleTotalMargin: b
	};
}, "measureDagreGraph"), ng = /* @__PURE__ */ c((e) => {
	d.info("############################################# XXX"), d.info("###                Layout                 ### XXX"), d.info("############################################# XXX"), am(e);
}, "runDagreGraphLayout"), rg = /* @__PURE__ */ c((e, t, n) => {
	let r = e.node(t);
	if (!r) return;
	let i = { ...r };
	return r?.clusterNode ? i.y = (r.y ?? 0) + n : e.children(t).length > 0 ? i.height = (r.height ?? 0) + n : i.y = (r.y ?? 0) + n / 2, i;
}, "normalizeDagreNode"), ig = /* @__PURE__ */ c((e, t) => {
	mh.forEach((n) => {
		t[n] !== void 0 && (e[n] = t[n]);
	});
}, "applyDagreNodeLayout"), ag = /* @__PURE__ */ c((e, t, n, r) => ({
	...e,
	start: e.start ?? t,
	end: e.end ?? n,
	points: (e.points ?? []).map((e) => ({
		...e,
		y: typeof e.y == "number" ? e.y + r : e.y
	}))
}), "normalizeDagreEdge"), og = /* @__PURE__ */ c((t, n) => {
	let { graph: r, mergeSelfLoops: i, subGraphTitleTotalMargin: a = 0 } = n, o = new Map(t.nodes.map((e) => [e.id, e]));
	e(r).forEach((e) => {
		let t = rg(r, e, a);
		if (!t) return;
		ig(r.node(e), t);
		let n = o.get(e);
		n && ig(n, t);
	});
	let s = a / 2;
	return t.edges = eg(r, s, { mergeSelfLoops: i }).map(({ edge: e, start: t, end: n }) => ag(e, t, n, s)), t;
}, "applyDagreLayoutResult"), sg = /* @__PURE__ */ c(async ({ elem: t, graph: r, groups: { clusters: i, edgePaths: a }, diagramType: o, id: s, mergeSelfLoops: c, subGraphTitleTotalMargin: l }) => {
	let u = 0;
	await Promise.all(e(r).map(async function(e) {
		let t = r.node(e);
		if (d.info("Position XBX => " + e + ": (" + t.x, "," + t.y, ") width: ", t.width, " height: ", t.height), t?.clusterNode) t.y += l, d.info("A tainted cluster node XBX1", e, t.id, t.width, t.height, t.x, t.y, r.parent(e)), n.get(t.id).node = t, g(t);
		else if (r.children(e).length > 0) {
			d.info("A pure cluster node XBX1", e, t.id, t.x, t.y, t.width, t.height, r.parent(e)), t.height += l, r.node(t.parentId);
			let a = t?.padding / 2 || 0, o = t?.labelBBox?.height || 0, s = o - a || 0;
			d.debug("OffsetY", s, "labelHeight", o, "halfPadding", a), await m(i, t), n.get(t.id).node = t;
		} else {
			let e = r.node(t.parentId);
			t.y += l / 2, d.info("A regular node XBX1 - using the padding", t.id, "parent", t.parentId, t.width, t.height, t.x, t.y, "offsetY", t.offsetY, "parent", e, e?.offsetY, t), g(t);
		}
	}));
	let p = l / 2;
	return eg(r, p, { mergeSelfLoops: c }).forEach(function({ edge: e, start: t, end: i }) {
		d.info("Edge " + t + " -> " + i + ": " + JSON.stringify(e), e), e.points.forEach((e) => e.y += p);
		let c = r.node(t), l = r.node(i), u = f(a, e, n, o, c, l, s);
		h(e, u);
	}), r.nodes().forEach(function(e) {
		let t = r.node(e);
		d.info(e, t.type, t.diff), t.isGroup && (u = t.diff);
	}), d.warn("Returning from recursive render XAX", t, u), {
		elem: t,
		diff: u
	};
}, "paintDagreLayoutCore"), cg = /* @__PURE__ */ c(async (e) => {
	let t = await tg(e);
	return ng(t.graph), await sg(t);
}, "renderDagreSubgraph"), lg = /* @__PURE__ */ c((e) => {
	let t = new j({
		multigraph: !0,
		compound: !0
	}).setGraph({
		rankdir: e.direction,
		nodesep: e.config?.nodeSpacing || e.nodeSpacing || e.config?.flowchart?.nodeSpacing,
		ranksep: e.config?.rankSpacing || e.rankSpacing || e.config?.flowchart?.rankSpacing,
		marginx: 8,
		marginy: 8
	}).setDefaultEdgeLabel(function() {
		return {};
	});
	return e.nodes.forEach((e) => {
		t.setNode(e.id, { ...e }), e.parentId && t.setParent(e.id, e.parentId);
	}), d.debug("Edges:", e.edges), e.edges.forEach((e) => {
		if (e.start === e.end) {
			let n = e.start, r = n + "---" + n + "---1", i = n + "---" + n + "---2", a = t.node(n);
			t.setNode(r, {
				domId: r,
				id: r,
				parentId: a.parentId,
				labelStyle: "",
				label: "",
				padding: 0,
				shape: "labelRect",
				style: "",
				width: 10,
				height: 10
			}), t.setParent(r, a.parentId), t.setNode(i, {
				domId: i,
				id: i,
				parentId: a.parentId,
				labelStyle: "",
				padding: 0,
				shape: "labelRect",
				label: "",
				style: "",
				width: 10,
				height: 10
			}), t.setParent(i, a.parentId);
			let o = structuredClone(e), s = structuredClone(e), c = structuredClone(e), l = structuredClone(e);
			s.originalEdge = o, s.selfLoop = {
				id: o.id,
				order: 0
			}, c.originalEdge = o, c.selfLoop = {
				id: o.id,
				order: 1
			}, l.originalEdge = o, l.selfLoop = {
				id: o.id,
				order: 2
			}, s.label = "", s.arrowTypeEnd = "none", s.endLabelLeft = "", s.endLabelRight = "", s.startLabelLeft = "", s.id = n + "-cyclic-special-1", c.startLabelRight = "", c.startLabelLeft = "", c.endLabelLeft = "", c.endLabelRight = "", c.arrowTypeStart = "none", c.arrowTypeEnd = "none", c.id = n + "-cyclic-special-mid", l.label = "", l.startLabelRight = "", l.startLabelLeft = "", l.arrowTypeStart = "none", a.isGroup && (s.fromCluster = n, l.toCluster = n), l.id = n + "-cyclic-special-2", l.arrowTypeStart = "none", t.setEdge(n, r, s, n + "-cyclic-special-0"), t.setEdge(r, i, c, n + "-cyclic-special-1"), t.setEdge(i, n, l, n + "-cyclic-special-2");
		} else t.setEdge(e.start, e.end, { ...e }, e.id);
	}), o(t), { graph: t };
}, "prepareLayoutForDagre"), ug = /* @__PURE__ */ c(async (e, { element: t, preparedLayout: n }) => {
	let r = n ?? lg(e), i = ee(), a = await tg({
		element: t,
		graph: r.graph,
		diagramType: e.type,
		id: e.diagramId,
		parentCluster: void 0,
		siteConfig: i
	});
	return r.measuredLayout = a, a;
}, "measureDagreLayout"), dg = /* @__PURE__ */ c((e, t) => {
	let n = t.preparedLayout?.measuredLayout;
	if (!n) throw Error("runDagreLayoutCore requires measureDagreLayout to run first");
	return ng(n.graph), og(e, n), n;
}, "runDagreLayoutCore"), fg = i({
	prepareLayout: lg,
	measureLayout: ug,
	runLayoutCore: dg,
	paintOptions: {
		clusterDb: n,
		getNodes: /* @__PURE__ */ c((t, { measure: n }) => e(n.graph).map((e) => n.graph.node(e)).filter(Boolean), "getDagrePaintNodes"),
		getEdgeNode: /* @__PURE__ */ c((e, t, { measure: n }) => e ? n.graph.node(e) : void 0, "getDagreEdgeNode"),
		skipNode: /* @__PURE__ */ c((e, { measure: t }) => !t.graph.hasNode(e.id), "skipNode"),
		isCluster: /* @__PURE__ */ c((e, { measure: t }) => t.graph.hasNode(e.id) && (t.graph.children(e.id) ?? []).length > 0, "isCluster")
	}
});
export { og as applyDagreLayoutResult, eg as getEdgesToRender, ug as measureDagreLayout, lg as prepareLayoutForDagre, fg as render, dg as runDagreLayoutCore };
