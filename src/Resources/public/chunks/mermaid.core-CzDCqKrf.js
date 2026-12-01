import { i as e, t } from "./rolldown-runtime-BIlKYjNY.js";
import { t as n } from "./purify.es-CZ6K1J3y.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-Y2CYZVJY.mjs
var r = Object.defineProperty, i = (e, t) => r(e, "name", {
	value: t,
	configurable: !0
}), a = (e, t) => {
	for (var n in t) r(e, n, {
		get: t[n],
		enumerable: !0
	});
}, o = /* @__PURE__ */ t(((e, t, n) => {
	var r;
	(function(n, i) {
		typeof e == "object" && t !== void 0 ? t.exports = i() : typeof r == "function" && r.amd ? r(i) : (n = typeof globalThis < "u" ? globalThis : n || self).dayjs = i();
	})(n, (function() {
		var e = 1e3, t = 6e4, n = 36e5, r = "millisecond", i = "second", a = "minute", o = "hour", s = "day", c = "week", l = "month", u = "quarter", d = "year", f = "date", p = "Invalid Date", m = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, h = /\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, g = {
			name: "en",
			weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
			months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
			ordinal: function(e) {
				var t = [
					"th",
					"st",
					"nd",
					"rd"
				], n = e % 100;
				return "[" + e + (t[(n - 20) % 10] || t[n] || t[0]) + "]";
			}
		}, _ = function(e, t, n) {
			var r = String(e);
			return !r || r.length >= t ? e : "" + Array(t + 1 - r.length).join(n) + e;
		}, v = {
			s: _,
			z: function(e) {
				var t = -e.utcOffset(), n = Math.abs(t), r = Math.floor(n / 60), i = n % 60;
				return (t <= 0 ? "+" : "-") + _(r, 2, "0") + ":" + _(i, 2, "0");
			},
			m: function e(t, n) {
				if (t.date() < n.date()) return -e(n, t);
				var r = 12 * (n.year() - t.year()) + (n.month() - t.month()), i = t.clone().add(r, l), a = n - i < 0, o = t.clone().add(r + (a ? -1 : 1), l);
				return +(-(r + (n - i) / (a ? i - o : o - i)) || 0);
			},
			a: function(e) {
				return e < 0 ? Math.ceil(e) || 0 : Math.floor(e);
			},
			p: function(e) {
				return {
					M: l,
					y: d,
					w: c,
					d: s,
					D: f,
					h: o,
					m: a,
					s: i,
					ms: r,
					Q: u
				}[e] || String(e || "").toLowerCase().replace(/s$/, "");
			},
			u: function(e) {
				return e === void 0;
			}
		}, y = "en", b = {};
		b[y] = g;
		var x = "$isDayjsObject", S = function(e) {
			return e instanceof E || !(!e || !e[x]);
		}, C = function e(t, n, r) {
			var i;
			if (!t) return y;
			if (typeof t == "string") {
				var a = t.toLowerCase();
				b[a] && (i = a), n && (b[a] = n, i = a);
				var o = t.split("-");
				if (!i && o.length > 1) return e(o[0]);
			} else {
				var s = t.name;
				b[s] = t, i = s;
			}
			return !r && i && (y = i), i || !r && y;
		}, w = function(e, t) {
			if (S(e)) return e.clone();
			var n = typeof t == "object" ? t : {};
			return n.date = e, n.args = arguments, new E(n);
		}, T = v;
		T.l = C, T.i = S, T.w = function(e, t) {
			return w(e, {
				locale: t.$L,
				utc: t.$u,
				x: t.$x,
				$offset: t.$offset
			});
		};
		var E = function() {
			function g(e) {
				this.$L = C(e.locale, null, !0), this.parse(e), this.$x = this.$x || e.x || {}, this[x] = !0;
			}
			var _ = g.prototype;
			return _.parse = function(e) {
				this.$d = function(e) {
					var t = e.date, n = e.utc;
					if (t === null) return /* @__PURE__ */ new Date(NaN);
					if (T.u(t)) return /* @__PURE__ */ new Date();
					if (t instanceof Date) return new Date(t);
					if (typeof t == "string" && !/Z$/i.test(t)) {
						var r = t.match(m);
						if (r) {
							var i = r[2] - 1 || 0, a = (r[7] || "0").substring(0, 3);
							return n ? new Date(Date.UTC(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a)) : new Date(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a);
						}
					}
					return new Date(t);
				}(e), this.init();
			}, _.init = function() {
				var e = this.$d;
				this.$y = e.getFullYear(), this.$M = e.getMonth(), this.$D = e.getDate(), this.$W = e.getDay(), this.$H = e.getHours(), this.$m = e.getMinutes(), this.$s = e.getSeconds(), this.$ms = e.getMilliseconds();
			}, _.$utils = function() {
				return T;
			}, _.isValid = function() {
				return this.$d.toString() !== p;
			}, _.isSame = function(e, t) {
				var n = w(e);
				return this.startOf(t) <= n && n <= this.endOf(t);
			}, _.isAfter = function(e, t) {
				return w(e) < this.startOf(t);
			}, _.isBefore = function(e, t) {
				return this.endOf(t) < w(e);
			}, _.$g = function(e, t, n) {
				return T.u(e) ? this[t] : this.set(n, e);
			}, _.unix = function() {
				return Math.floor(this.valueOf() / 1e3);
			}, _.valueOf = function() {
				return this.$d.getTime();
			}, _.startOf = function(e, t) {
				var n = this, r = !!T.u(t) || t, u = T.p(e), p = function(e, t) {
					var i = T.w(n.$u ? Date.UTC(n.$y, t, e) : new Date(n.$y, t, e), n);
					return r ? i : i.endOf(s);
				}, m = function(e, t) {
					return T.w(n.toDate()[e].apply(n.toDate("s"), (r ? [
						0,
						0,
						0,
						0
					] : [
						23,
						59,
						59,
						999
					]).slice(t)), n);
				}, h = this.$W, g = this.$M, _ = this.$D, v = "set" + (this.$u ? "UTC" : "");
				switch (u) {
					case d: return r ? p(1, 0) : p(31, 11);
					case l: return r ? p(1, g) : p(0, g + 1);
					case c:
						var y = this.$locale().weekStart || 0, b = (h < y ? h + 7 : h) - y;
						return p(r ? _ - b : _ + (6 - b), g);
					case s:
					case f: return m(v + "Hours", 0);
					case o: return m(v + "Minutes", 1);
					case a: return m(v + "Seconds", 2);
					case i: return m(v + "Milliseconds", 3);
					default: return this.clone();
				}
			}, _.endOf = function(e) {
				return this.startOf(e, !1);
			}, _.$set = function(e, t) {
				var n, c = T.p(e), u = "set" + (this.$u ? "UTC" : ""), p = (n = {}, n[s] = u + "Date", n[f] = u + "Date", n[l] = u + "Month", n[d] = u + "FullYear", n[o] = u + "Hours", n[a] = u + "Minutes", n[i] = u + "Seconds", n[r] = u + "Milliseconds", n)[c], m = c === s ? this.$D + (t - this.$W) : t;
				if (c === l || c === d) {
					var h = this.clone().set(f, 1);
					h.$d[p](m), h.init(), this.$d = h.set(f, Math.min(this.$D, h.daysInMonth())).$d;
				} else p && this.$d[p](m);
				return this.init(), this;
			}, _.set = function(e, t) {
				return this.clone().$set(e, t);
			}, _.get = function(e) {
				return this[T.p(e)]();
			}, _.add = function(r, u) {
				var f, p = this;
				r = Number(r);
				var m = T.p(u), h = function(e) {
					var t = w(p);
					return T.w(t.date(t.date() + Math.round(e * r)), p);
				};
				if (m === l) return this.set(l, this.$M + r);
				if (m === d) return this.set(d, this.$y + r);
				if (m === s) return h(1);
				if (m === c) return h(7);
				var g = (f = {}, f[a] = t, f[o] = n, f[i] = e, f)[m] || 1, _ = this.$d.getTime() + r * g;
				return T.w(_, this);
			}, _.subtract = function(e, t) {
				return this.add(-1 * e, t);
			}, _.format = function(e) {
				var t = this, n = this.$locale();
				if (!this.isValid()) return n.invalidDate || p;
				var r = e || "YYYY-MM-DDTHH:mm:ssZ", i = T.z(this), a = this.$H, o = this.$m, s = this.$M, c = n.weekdays, l = n.months, u = n.meridiem, d = function(e, n, i, a) {
					return e && (e[n] || e(t, r)) || i[n].slice(0, a);
				}, f = function(e) {
					return T.s(a % 12 || 12, e, "0");
				}, m = u || function(e, t, n) {
					var r = e < 12 ? "AM" : "PM";
					return n ? r.toLowerCase() : r;
				};
				return r.replace(h, (function(e, r) {
					return r || function(e) {
						switch (e) {
							case "YY": return String(t.$y).slice(-2);
							case "YYYY": return T.s(t.$y, 4, "0");
							case "M": return s + 1;
							case "MM": return T.s(s + 1, 2, "0");
							case "MMM": return d(n.monthsShort, s, l, 3);
							case "MMMM": return d(l, s);
							case "D": return t.$D;
							case "DD": return T.s(t.$D, 2, "0");
							case "d": return String(t.$W);
							case "dd": return d(n.weekdaysMin, t.$W, c, 2);
							case "ddd": return d(n.weekdaysShort, t.$W, c, 3);
							case "dddd": return c[t.$W];
							case "H": return String(a);
							case "HH": return T.s(a, 2, "0");
							case "h": return f(1);
							case "hh": return f(2);
							case "a": return m(a, o, !0);
							case "A": return m(a, o, !1);
							case "m": return String(o);
							case "mm": return T.s(o, 2, "0");
							case "s": return String(t.$s);
							case "ss": return T.s(t.$s, 2, "0");
							case "SSS": return T.s(t.$ms, 3, "0");
							case "Z": return i;
						}
						return null;
					}(e) || i.replace(":", "");
				}));
			}, _.utcOffset = function() {
				return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
			}, _.diff = function(r, f, p) {
				var m, h = this, g = T.p(f), _ = w(r), v = (_.utcOffset() - this.utcOffset()) * t, y = this - _, b = function() {
					return T.m(h, _);
				};
				switch (g) {
					case d:
						m = b() / 12;
						break;
					case l:
						m = b();
						break;
					case u:
						m = b() / 3;
						break;
					case c:
						m = (y - v) / 6048e5;
						break;
					case s:
						m = (y - v) / 864e5;
						break;
					case o:
						m = y / n;
						break;
					case a:
						m = y / t;
						break;
					case i:
						m = y / e;
						break;
					default: m = y;
				}
				return p ? m : T.a(m);
			}, _.daysInMonth = function() {
				return this.endOf(l).$D;
			}, _.$locale = function() {
				return b[this.$L];
			}, _.locale = function(e, t) {
				if (!e) return this.$L;
				var n = this.clone(), r = C(e, t, !0);
				return r && (n.$L = r), n;
			}, _.clone = function() {
				return T.w(this.$d, this);
			}, _.toDate = function() {
				return new Date(this.valueOf());
			}, _.toJSON = function() {
				return this.isValid() ? this.toISOString() : null;
			}, _.toISOString = function() {
				return this.$d.toISOString();
			}, _.toString = function() {
				return this.$d.toUTCString();
			}, g;
		}(), D = E.prototype;
		return w.prototype = D, [
			["$ms", r],
			["$s", i],
			["$m", a],
			["$H", o],
			["$W", s],
			["$M", l],
			["$y", d],
			["$D", f]
		].forEach((function(e) {
			D[e[1]] = function(t) {
				return this.$g(t, e[0], e[1]);
			};
		})), w.extend = function(e, t) {
			return e.$i ||= (e(t, E, w), !0), w;
		}, w.locale = C, w.isDayjs = S, w.unix = function(e) {
			return w(1e3 * e);
		}, w.en = b[y], w.Ls = b, w.p = {}, w;
	}));
})), s = /* @__PURE__ */ e(o(), 1), c = {
	trace: 0,
	debug: 1,
	info: 2,
	warn: 3,
	error: 4,
	fatal: 5
}, l = {
	trace: /* @__PURE__ */ i((...e) => {}, "trace"),
	debug: /* @__PURE__ */ i((...e) => {}, "debug"),
	info: /* @__PURE__ */ i((...e) => {}, "info"),
	warn: /* @__PURE__ */ i((...e) => {}, "warn"),
	error: /* @__PURE__ */ i((...e) => {}, "error"),
	fatal: /* @__PURE__ */ i((...e) => {}, "fatal")
}, u = /* @__PURE__ */ i(function(e = "fatal") {
	let t = c.fatal;
	typeof e == "string" ? e.toLowerCase() in c && (t = c[e]) : typeof e == "number" && (t = e), l.trace = () => {}, l.debug = () => {}, l.info = () => {}, l.warn = () => {}, l.error = () => {}, l.fatal = () => {}, t <= c.fatal && (l.fatal = console.error ? console.error.bind(console, d("FATAL"), "color: orange") : console.log.bind(console, "\x1B[35m", d("FATAL"))), t <= c.error && (l.error = console.error ? console.error.bind(console, d("ERROR"), "color: orange") : console.log.bind(console, "\x1B[31m", d("ERROR"))), t <= c.warn && (l.warn = console.warn ? console.warn.bind(console, d("WARN"), "color: orange") : console.log.bind(console, "\x1B[33m", d("WARN"))), t <= c.info && (l.info = console.info ? console.info.bind(console, d("INFO"), "color: lightblue") : console.log.bind(console, "\x1B[34m", d("INFO"))), t <= c.debug && (l.debug = console.debug ? console.debug.bind(console, d("DEBUG"), "color: lightgreen") : console.log.bind(console, "\x1B[32m", d("DEBUG"))), t <= c.trace && (l.trace = console.debug ? console.debug.bind(console, d("TRACE"), "color: lightgreen") : console.log.bind(console, "\x1B[32m", d("TRACE")));
}, "setLogLevel"), d = /* @__PURE__ */ i((e) => `%c${(0, s.default)().format("ss.SSS")} : ${e} : `, "format"), f = {
	min: {
		r: 0,
		g: 0,
		b: 0,
		s: 0,
		l: 0,
		a: 0
	},
	max: {
		r: 255,
		g: 255,
		b: 255,
		h: 360,
		s: 100,
		l: 100,
		a: 1
	},
	clamp: {
		r: (e) => e >= 255 ? 255 : e < 0 ? 0 : e,
		g: (e) => e >= 255 ? 255 : e < 0 ? 0 : e,
		b: (e) => e >= 255 ? 255 : e < 0 ? 0 : e,
		h: (e) => e % 360,
		s: (e) => e >= 100 ? 100 : e < 0 ? 0 : e,
		l: (e) => e >= 100 ? 100 : e < 0 ? 0 : e,
		a: (e) => e >= 1 ? 1 : e < 0 ? 0 : e
	},
	toLinear: (e) => {
		let t = e / 255;
		return e > .03928 ? ((t + .055) / 1.055) ** 2.4 : t / 12.92;
	},
	hue2rgb: (e, t, n) => (n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e),
	hsl2rgb: ({ h: e, s: t, l: n }, r) => {
		if (!t) return n * 2.55;
		e /= 360, t /= 100, n /= 100;
		let i = n < .5 ? n * (1 + t) : n + t - n * t, a = 2 * n - i;
		switch (r) {
			case "r": return f.hue2rgb(a, i, e + 1 / 3) * 255;
			case "g": return f.hue2rgb(a, i, e) * 255;
			case "b": return f.hue2rgb(a, i, e - 1 / 3) * 255;
		}
	},
	rgb2hsl: ({ r: e, g: t, b: n }, r) => {
		e /= 255, t /= 255, n /= 255;
		let i = Math.max(e, t, n), a = Math.min(e, t, n), o = (i + a) / 2;
		if (r === "l") return o * 100;
		if (i === a) return 0;
		let s = i - a, c = o > .5 ? s / (2 - i - a) : s / (i + a);
		if (r === "s") return c * 100;
		switch (i) {
			case e: return ((t - n) / s + (t < n ? 6 : 0)) * 60;
			case t: return ((n - e) / s + 2) * 60;
			case n: return ((e - t) / s + 4) * 60;
			default: return -1;
		}
	}
}, p = {
	channel: f,
	lang: {
		clamp: (e, t, n) => t > n ? Math.min(t, Math.max(n, e)) : Math.min(n, Math.max(t, e)),
		round: (e) => Math.round(e * 1e10) / 1e10
	},
	unit: { dec2hex: (e) => {
		let t = Math.round(e).toString(16);
		return t.length > 1 ? t : `0${t}`;
	} }
}, m = {};
for (let e = 0; e <= 255; e++) m[e] = p.unit.dec2hex(e);
var h = {
	ALL: 0,
	RGB: 1,
	HSL: 2
}, g = class {
	constructor() {
		this.type = h.ALL;
	}
	get() {
		return this.type;
	}
	set(e) {
		if (this.type && this.type !== e) throw Error("Cannot change both RGB and HSL channels at the same time");
		this.type = e;
	}
	reset() {
		this.type = h.ALL;
	}
	is(e) {
		return this.type === e;
	}
}, _ = new class {
	constructor(e, t) {
		this.color = t, this.changed = !1, this.data = e, this.type = new g();
	}
	set(e, t) {
		return this.color = t, this.changed = !1, this.data = e, this.type.type = h.ALL, this;
	}
	_ensureHSL() {
		let e = this.data, { h: t, s: n, l: r } = e;
		t === void 0 && (e.h = p.channel.rgb2hsl(e, "h")), n === void 0 && (e.s = p.channel.rgb2hsl(e, "s")), r === void 0 && (e.l = p.channel.rgb2hsl(e, "l"));
	}
	_ensureRGB() {
		let e = this.data, { r: t, g: n, b: r } = e;
		t === void 0 && (e.r = p.channel.hsl2rgb(e, "r")), n === void 0 && (e.g = p.channel.hsl2rgb(e, "g")), r === void 0 && (e.b = p.channel.hsl2rgb(e, "b"));
	}
	get r() {
		let e = this.data, t = e.r;
		return !this.type.is(h.HSL) && t !== void 0 ? t : (this._ensureHSL(), p.channel.hsl2rgb(e, "r"));
	}
	get g() {
		let e = this.data, t = e.g;
		return !this.type.is(h.HSL) && t !== void 0 ? t : (this._ensureHSL(), p.channel.hsl2rgb(e, "g"));
	}
	get b() {
		let e = this.data, t = e.b;
		return !this.type.is(h.HSL) && t !== void 0 ? t : (this._ensureHSL(), p.channel.hsl2rgb(e, "b"));
	}
	get h() {
		let e = this.data, t = e.h;
		return !this.type.is(h.RGB) && t !== void 0 ? t : (this._ensureRGB(), p.channel.rgb2hsl(e, "h"));
	}
	get s() {
		let e = this.data, t = e.s;
		return !this.type.is(h.RGB) && t !== void 0 ? t : (this._ensureRGB(), p.channel.rgb2hsl(e, "s"));
	}
	get l() {
		let e = this.data, t = e.l;
		return !this.type.is(h.RGB) && t !== void 0 ? t : (this._ensureRGB(), p.channel.rgb2hsl(e, "l"));
	}
	get a() {
		return this.data.a;
	}
	set r(e) {
		this.type.set(h.RGB), this.changed = !0, this.data.r = e;
	}
	set g(e) {
		this.type.set(h.RGB), this.changed = !0, this.data.g = e;
	}
	set b(e) {
		this.type.set(h.RGB), this.changed = !0, this.data.b = e;
	}
	set h(e) {
		this.type.set(h.HSL), this.changed = !0, this.data.h = e;
	}
	set s(e) {
		this.type.set(h.HSL), this.changed = !0, this.data.s = e;
	}
	set l(e) {
		this.type.set(h.HSL), this.changed = !0, this.data.l = e;
	}
	set a(e) {
		this.changed = !0, this.data.a = e;
	}
}({
	r: 0,
	g: 0,
	b: 0,
	a: 0
}, "transparent"), v = {
	re: /^#((?:[a-f0-9]{2}){2,4}|[a-f0-9]{3})$/i,
	parse: (e) => {
		if (e.charCodeAt(0) !== 35) return;
		let t = e.match(v.re);
		if (!t) return;
		let n = t[1], r = parseInt(n, 16), i = n.length, a = i % 4 == 0, o = i > 4, s = o ? 1 : 17, c = o ? 8 : 4, l = a ? 0 : -1, u = o ? 255 : 15;
		return _.set({
			r: (r >> c * (l + 3) & u) * s,
			g: (r >> c * (l + 2) & u) * s,
			b: (r >> c * (l + 1) & u) * s,
			a: a ? (r & u) * s / 255 : 1
		}, e);
	},
	stringify: (e) => {
		let { r: t, g: n, b: r, a: i } = e;
		return i < 1 ? `#${m[Math.round(t)]}${m[Math.round(n)]}${m[Math.round(r)]}${m[Math.round(i * 255)]}` : `#${m[Math.round(t)]}${m[Math.round(n)]}${m[Math.round(r)]}`;
	}
}, y = {
	re: /^hsla?\(\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?(?:deg|grad|rad|turn)?)\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?%)\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?%)(?:\s*?(?:,|\/)\s*?\+?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?(%)?))?\s*?\)$/i,
	hueRe: /^(.+?)(deg|grad|rad|turn)$/i,
	_hue2deg: (e) => {
		let t = e.match(y.hueRe);
		if (t) {
			let [, e, n] = t;
			switch (n) {
				case "grad": return p.channel.clamp.h(parseFloat(e) * .9);
				case "rad": return p.channel.clamp.h(parseFloat(e) * 180 / Math.PI);
				case "turn": return p.channel.clamp.h(parseFloat(e) * 360);
			}
		}
		return p.channel.clamp.h(parseFloat(e));
	},
	parse: (e) => {
		let t = e.charCodeAt(0);
		if (t !== 104 && t !== 72) return;
		let n = e.match(y.re);
		if (!n) return;
		let [, r, i, a, o, s] = n;
		return _.set({
			h: y._hue2deg(r),
			s: p.channel.clamp.s(parseFloat(i)),
			l: p.channel.clamp.l(parseFloat(a)),
			a: o ? p.channel.clamp.a(s ? parseFloat(o) / 100 : parseFloat(o)) : 1
		}, e);
	},
	stringify: (e) => {
		let { h: t, s: n, l: r, a: i } = e;
		return i < 1 ? `hsla(${p.lang.round(t)}, ${p.lang.round(n)}%, ${p.lang.round(r)}%, ${i})` : `hsl(${p.lang.round(t)}, ${p.lang.round(n)}%, ${p.lang.round(r)}%)`;
	}
}, b = {
	colors: {
		aliceblue: "#f0f8ff",
		antiquewhite: "#faebd7",
		aqua: "#00ffff",
		aquamarine: "#7fffd4",
		azure: "#f0ffff",
		beige: "#f5f5dc",
		bisque: "#ffe4c4",
		black: "#000000",
		blanchedalmond: "#ffebcd",
		blue: "#0000ff",
		blueviolet: "#8a2be2",
		brown: "#a52a2a",
		burlywood: "#deb887",
		cadetblue: "#5f9ea0",
		chartreuse: "#7fff00",
		chocolate: "#d2691e",
		coral: "#ff7f50",
		cornflowerblue: "#6495ed",
		cornsilk: "#fff8dc",
		crimson: "#dc143c",
		cyanaqua: "#00ffff",
		darkblue: "#00008b",
		darkcyan: "#008b8b",
		darkgoldenrod: "#b8860b",
		darkgray: "#a9a9a9",
		darkgreen: "#006400",
		darkgrey: "#a9a9a9",
		darkkhaki: "#bdb76b",
		darkmagenta: "#8b008b",
		darkolivegreen: "#556b2f",
		darkorange: "#ff8c00",
		darkorchid: "#9932cc",
		darkred: "#8b0000",
		darksalmon: "#e9967a",
		darkseagreen: "#8fbc8f",
		darkslateblue: "#483d8b",
		darkslategray: "#2f4f4f",
		darkslategrey: "#2f4f4f",
		darkturquoise: "#00ced1",
		darkviolet: "#9400d3",
		deeppink: "#ff1493",
		deepskyblue: "#00bfff",
		dimgray: "#696969",
		dimgrey: "#696969",
		dodgerblue: "#1e90ff",
		firebrick: "#b22222",
		floralwhite: "#fffaf0",
		forestgreen: "#228b22",
		fuchsia: "#ff00ff",
		gainsboro: "#dcdcdc",
		ghostwhite: "#f8f8ff",
		gold: "#ffd700",
		goldenrod: "#daa520",
		gray: "#808080",
		green: "#008000",
		greenyellow: "#adff2f",
		grey: "#808080",
		honeydew: "#f0fff0",
		hotpink: "#ff69b4",
		indianred: "#cd5c5c",
		indigo: "#4b0082",
		ivory: "#fffff0",
		khaki: "#f0e68c",
		lavender: "#e6e6fa",
		lavenderblush: "#fff0f5",
		lawngreen: "#7cfc00",
		lemonchiffon: "#fffacd",
		lightblue: "#add8e6",
		lightcoral: "#f08080",
		lightcyan: "#e0ffff",
		lightgoldenrodyellow: "#fafad2",
		lightgray: "#d3d3d3",
		lightgreen: "#90ee90",
		lightgrey: "#d3d3d3",
		lightpink: "#ffb6c1",
		lightsalmon: "#ffa07a",
		lightseagreen: "#20b2aa",
		lightskyblue: "#87cefa",
		lightslategray: "#778899",
		lightslategrey: "#778899",
		lightsteelblue: "#b0c4de",
		lightyellow: "#ffffe0",
		lime: "#00ff00",
		limegreen: "#32cd32",
		linen: "#faf0e6",
		magenta: "#ff00ff",
		maroon: "#800000",
		mediumaquamarine: "#66cdaa",
		mediumblue: "#0000cd",
		mediumorchid: "#ba55d3",
		mediumpurple: "#9370db",
		mediumseagreen: "#3cb371",
		mediumslateblue: "#7b68ee",
		mediumspringgreen: "#00fa9a",
		mediumturquoise: "#48d1cc",
		mediumvioletred: "#c71585",
		midnightblue: "#191970",
		mintcream: "#f5fffa",
		mistyrose: "#ffe4e1",
		moccasin: "#ffe4b5",
		navajowhite: "#ffdead",
		navy: "#000080",
		oldlace: "#fdf5e6",
		olive: "#808000",
		olivedrab: "#6b8e23",
		orange: "#ffa500",
		orangered: "#ff4500",
		orchid: "#da70d6",
		palegoldenrod: "#eee8aa",
		palegreen: "#98fb98",
		paleturquoise: "#afeeee",
		palevioletred: "#db7093",
		papayawhip: "#ffefd5",
		peachpuff: "#ffdab9",
		peru: "#cd853f",
		pink: "#ffc0cb",
		plum: "#dda0dd",
		powderblue: "#b0e0e6",
		purple: "#800080",
		rebeccapurple: "#663399",
		red: "#ff0000",
		rosybrown: "#bc8f8f",
		royalblue: "#4169e1",
		saddlebrown: "#8b4513",
		salmon: "#fa8072",
		sandybrown: "#f4a460",
		seagreen: "#2e8b57",
		seashell: "#fff5ee",
		sienna: "#a0522d",
		silver: "#c0c0c0",
		skyblue: "#87ceeb",
		slateblue: "#6a5acd",
		slategray: "#708090",
		slategrey: "#708090",
		snow: "#fffafa",
		springgreen: "#00ff7f",
		tan: "#d2b48c",
		teal: "#008080",
		thistle: "#d8bfd8",
		transparent: "#00000000",
		turquoise: "#40e0d0",
		violet: "#ee82ee",
		wheat: "#f5deb3",
		white: "#ffffff",
		whitesmoke: "#f5f5f5",
		yellow: "#ffff00",
		yellowgreen: "#9acd32"
	},
	parse: (e) => {
		e = e.toLowerCase();
		let t = b.colors[e];
		if (t) return v.parse(t);
	},
	stringify: (e) => {
		let t = v.stringify(e);
		for (let e in b.colors) if (b.colors[e] === t) return e;
	}
}, x = {
	re: /^rgba?\(\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?))\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?))\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?))(?:\s*?(?:,|\/)\s*?\+?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?)))?\s*?\)$/i,
	parse: (e) => {
		let t = e.charCodeAt(0);
		if (t !== 114 && t !== 82) return;
		let n = e.match(x.re);
		if (!n) return;
		let [, r, i, a, o, s, c, l, u] = n;
		return _.set({
			r: p.channel.clamp.r(i ? parseFloat(r) * 2.55 : parseFloat(r)),
			g: p.channel.clamp.g(o ? parseFloat(a) * 2.55 : parseFloat(a)),
			b: p.channel.clamp.b(c ? parseFloat(s) * 2.55 : parseFloat(s)),
			a: l ? p.channel.clamp.a(u ? parseFloat(l) / 100 : parseFloat(l)) : 1
		}, e);
	},
	stringify: (e) => {
		let { r: t, g: n, b: r, a: i } = e;
		return i < 1 ? `rgba(${p.lang.round(t)}, ${p.lang.round(n)}, ${p.lang.round(r)}, ${p.lang.round(i)})` : `rgb(${p.lang.round(t)}, ${p.lang.round(n)}, ${p.lang.round(r)})`;
	}
}, S = {
	format: {
		keyword: b,
		hex: v,
		rgb: x,
		rgba: x,
		hsl: y,
		hsla: y
	},
	parse: (e) => {
		if (typeof e != "string") return e;
		let t = v.parse(e) || x.parse(e) || y.parse(e) || b.parse(e);
		if (t) return t;
		throw Error(`Unsupported color format: "${e}"`);
	},
	stringify: (e) => !e.changed && e.color ? e.color : e.type.is(h.HSL) || e.data.r === void 0 ? y.stringify(e) : e.a < 1 || !Number.isInteger(e.r) || !Number.isInteger(e.g) || !Number.isInteger(e.b) ? x.stringify(e) : v.stringify(e)
}, C = (e, t) => {
	let n = S.parse(e);
	for (let e in t) n[e] = p.channel.clamp[e](t[e]);
	return S.stringify(n);
}, w = (e, t, n = 0, r = 1) => {
	if (typeof e != "number") return C(e, { a: t });
	let i = _.set({
		r: p.channel.clamp.r(e),
		g: p.channel.clamp.g(t),
		b: p.channel.clamp.b(n),
		a: p.channel.clamp.a(r)
	});
	return S.stringify(i);
}, T = (e, t) => p.lang.round(S.parse(e)[t]), E = (e) => {
	let { r: t, g: n, b: r } = S.parse(e), i = .2126 * p.channel.toLinear(t) + .7152 * p.channel.toLinear(n) + .0722 * p.channel.toLinear(r);
	return p.lang.round(i);
}, D = (e) => E(e) >= .5, O = (e) => !D(e), k = (e, t, n) => {
	let r = S.parse(e), i = r[t], a = p.channel.clamp[t](i + n);
	return i !== a && (r[t] = a), S.stringify(r);
}, A = (e, t) => k(e, "l", t), j = (e, t) => k(e, "l", -t), M = (e, t) => {
	let n = S.parse(e), r = {};
	for (let e in t) t[e] && (r[e] = n[e] + t[e]);
	return C(e, r);
}, ee = (e, t, n = 50) => {
	let { r, g: i, b: a, a: o } = S.parse(e), { r: s, g: c, b: l, a: u } = S.parse(t), d = n / 100, f = d * 2 - 1, p = o - u, m = ((f * p === -1 ? f : (f + p) / (1 + f * p)) + 1) / 2, h = 1 - m;
	return w(r * m + s * h, i * m + c * h, a * m + l * h, o * d + u * (1 - d));
}, N = (e, t = 100) => {
	let n = S.parse(e);
	return n.r = 255 - n.r, n.g = 255 - n.g, n.b = 255 - n.b, ee(n, e, t);
}, P = /%{2}{\s*(?:(\w+)\s*:|(\w+))\s*(?:(\w+)|((?:(?!}%{2}).|\r?\n)*))?\s*(?:}%{2})?/gi, F = /\s/, te = /* @__PURE__ */ i((e) => {
	let t = "", n = 0, r = 0;
	for (; r < e.length;) {
		let i = e.indexOf("%%", r);
		if (i === -1) break;
		let a = e.indexOf("\n", i);
		if (a === -1) break;
		let o = i;
		for (; o > n && F.test(e[o - 1]);) o--;
		t += e.slice(n, o) + "\n", n = a + 1, r = n;
	}
	return t + e.slice(n);
}, "stripAnyComments"), ne = /* @__PURE__ */ i((e) => e === "\n" || e === "\r", "isLineBreak"), re = /* @__PURE__ */ i((e, t) => {
	let n = -1;
	for (let r = t; r < e.length && F.test(e[r]); r++) ne(e[r]) && (n = r);
	return n;
}, "lastLineBreakInWhitespaceRun"), I = /* @__PURE__ */ i((e) => {
	let t = 0;
	for (; t < e.length && F.test(e[t]) && !ne(e[t]);) t++;
	let n = e.slice(0, t);
	if (!e.startsWith("---", t)) return;
	let r = [];
	for (let n = t + 3; n < e.length && F.test(e[n]); n++) ne(e[n]) && r.push(n);
	if (r.length === 0) return;
	let a = `${n}---`, o = /* @__PURE__ */ i((t) => ne(e[t]) && e.startsWith(a, t + 1) ? re(e, t + 1 + a.length) : -1, "closingEnd"), s = r[0] + 1, c = -1;
	for (let t = s; t < e.length; t++) o(t) !== -1 && (c = t);
	if (c === -1) return;
	let l = r[0];
	for (let e of r) e < c && (l = e);
	let u = l + 1;
	for (let t = u; t <= c; t++) {
		let r = o(t);
		if (r !== -1) return {
			indent: n,
			body: e.slice(u, t),
			length: r + 1
		};
	}
}, "matchFrontMatter"), ie = class extends Error {
	static {
		i(this, "UnknownDiagramError");
	}
	constructor(e) {
		super(e), this.name = "UnknownDiagramError";
	}
}, ae = {}, oe = /* @__PURE__ */ i(function(e, t) {
	let n = I(e);
	e = te((n ? e.slice(n.length) : e).replace(P, ""));
	for (let [n, { detector: r }] of Object.entries(ae)) if (r(e, t)) return n;
	throw new ie(`No diagram type detected matching given configuration for text: ${e}`);
}, "detectType"), se = /* @__PURE__ */ i((...e) => {
	for (let { id: t, detector: n, loader: r } of e) ce(t, n, r);
}, "registerLazyLoadedDiagrams"), ce = /* @__PURE__ */ i((e, t, n) => {
	ae[e] && l.warn(`Detector with key ${e} already exists. Overwriting.`), ae[e] = {
		detector: t,
		loader: n
	}, l.debug(`Detector with key ${e} added${n ? " with loader" : ""}`);
}, "addDetector"), le = /* @__PURE__ */ i((e) => ae[e].loader, "getDiagramLoader"), ue = /* @__PURE__ */ i((e, t, { depth: n = 2 } = {}) => {
	let r = { depth: n };
	if (Array.isArray(t) && !Array.isArray(e)) return t.forEach((t) => ue(e, t, r)), e;
	if (Array.isArray(t) && Array.isArray(e)) return t.forEach((t) => {
		e.includes(t) || e.push(t);
	}), e;
	if (e == null || n <= 0) return typeof e == "object" && e && typeof t == "object" ? Object.assign(e, t) : t;
	if (t != null && typeof e == "object" && typeof t == "object") {
		let r = e;
		Object.entries(t).forEach(([t, i]) => {
			if (typeof i == "object") {
				if (i === null) return;
				Object.hasOwn(e, t) || Object.defineProperty(e, t, {
					value: void 0,
					writable: !0,
					enumerable: !0,
					configurable: !0
				}), r[t] === void 0 && (r[t] = Array.isArray(i) ? [] : {}), typeof r[t] == "object" && (r[t] = ue(r[t], i, { depth: n - 1 }));
			} else typeof r[t] != "object" && (Object.hasOwn(e, t) ? r[t] = i : Object.defineProperty(e, t, {
				value: i,
				writable: !0,
				enumerable: !0,
				configurable: !0
			}));
		});
	}
	return e;
}, "assignWithDepth"), L = ue, de = "#ffffff", fe = "#f2f2f2", R = /* @__PURE__ */ i((e, t) => t ? M(e, {
	s: -40,
	l: 10
}) : M(e, {
	s: -40,
	l: -10
}), "mkBorder"), pe = /* @__PURE__ */ i((e) => typeof e == "object" && !!e && !Array.isArray(e), "isPlainObject"), me = /* @__PURE__ */ i((e, t) => pe(e) && pe(t) ? {
	...e,
	...t
} : t, "applyOverride"), he = class {
	static {
		i(this, "Theme");
	}
	constructor() {
		this.background = "#f4f4f4", this.primaryColor = "#fff4dd", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#333", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.fontFamily = "\"trebuchet ms\", verdana, arial, sans-serif", this.fontSize = "16px", this.useGradient = !0, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,1))";
	}
	updateColors() {
		if (this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#333"), this.secondaryColor = this.secondaryColor || M(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || M(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || R(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || R(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || R(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || R(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#333", this.secondaryTextColor = this.secondaryTextColor || N(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || N(this.tertiaryColor), this.lineColor = this.lineColor || N(this.background), this.arrowheadColor = this.arrowheadColor || N(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || j(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || N(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.sectionBkgColor = this.sectionBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || this.secondaryColor, this.sectionBkgColor2 = this.sectionBkgColor2 || this.primaryColor, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || A(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.vertLineColor = this.vertLineColor || "navy", this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.noteFontWeight = this.noteFontWeight || "normal", this.fontWeight = this.fontWeight || "normal", this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.darkMode ? (this.rowOdd = this.rowOdd || j(this.mainBkg, 5) || "#ffffff", this.rowEven = this.rowEven || j(this.mainBkg, 10)) : (this.rowOdd = this.rowOdd || A(this.mainBkg, 75) || "#ffffff", this.rowEven = this.rowEven || A(this.mainBkg, 5)), this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || this.tertiaryColor, this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || M(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || M(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || M(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || M(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || M(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || M(this.primaryColor, {
			h: 210,
			l: 150
		}), this.cScale9 = this.cScale9 || M(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || M(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || M(this.primaryColor, { h: 330 }), this.darkMode) for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = j(this["cScale" + e], 75);
		else for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = j(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || N(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || j(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let e = this.darkMode ? -4 : -1;
		for (let t = 0; t < 5; t++) this["surface" + t] = this["surface" + t] || M(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (5 + t * 3)
		}), this["surfacePeer" + t] = this["surfacePeer" + t] || M(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (8 + t * 3)
		});
		this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || this.primaryColor, this.fillType1 = this.fillType1 || this.secondaryColor, this.fillType2 = this.fillType2 || M(this.primaryColor, { h: 64 }), this.fillType3 = this.fillType3 || M(this.secondaryColor, { h: 64 }), this.fillType4 = this.fillType4 || M(this.primaryColor, { h: -64 }), this.fillType5 = this.fillType5 || M(this.secondaryColor, { h: -64 }), this.fillType6 = this.fillType6 || M(this.primaryColor, { h: 128 }), this.fillType7 = this.fillType7 || M(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || M(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || M(this.secondaryColor, { l: -10 }), this.pie6 = this.pie6 || M(this.tertiaryColor, { l: -10 }), this.pie7 = this.pie7 || M(this.primaryColor, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || M(this.primaryColor, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || M(this.primaryColor, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || M(this.primaryColor, {
			h: 60,
			l: -20
		}), this.pie11 = this.pie11 || M(this.primaryColor, {
			h: -60,
			l: -20
		}), this.pie12 = this.pie12 || M(this.primaryColor, {
			h: 120,
			l: -10
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.venn1 = this.venn1 ?? M(this.primaryColor, { l: -30 }), this.venn2 = this.venn2 ?? M(this.secondaryColor, { l: -30 }), this.venn3 = this.venn3 ?? M(this.tertiaryColor, { l: -30 }), this.venn4 = this.venn4 ?? M(this.primaryColor, {
			h: 60,
			l: -30
		}), this.venn5 = this.venn5 ?? M(this.primaryColor, {
			h: -60,
			l: -30
		}), this.venn6 = this.venn6 ?? M(this.secondaryColor, {
			h: 60,
			l: -30
		}), this.venn7 = this.venn7 ?? M(this.primaryColor, {
			h: 120,
			l: -30
		}), this.venn8 = this.venn8 ?? M(this.secondaryColor, {
			h: 120,
			l: -30
		}), this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
			domainFontSize: this.cynefin?.domainFontSize || 16,
			itemFontSize: this.cynefin?.itemFontSize || 12,
			boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
			boundaryWidth: this.cynefin?.boundaryWidth || 2,
			cliffColor: this.cynefin?.cliffColor || "#8B0000",
			cliffWidth: this.cynefin?.cliffWidth || 4,
			arrowColor: this.cynefin?.arrowColor || this.lineColor,
			arrowWidth: this.cynefin?.arrowWidth || 2,
			complexBg: this.cynefin?.complexBg || "#E8F5E9",
			complicatedBg: this.cynefin?.complicatedBg || "#E3F2FD",
			chaoticBg: this.cynefin?.chaoticBg || "#FBE9E7",
			clearBg: this.cynefin?.clearBg || "#FFF8E1",
			confusionBg: this.cynefin?.confusionBg || "#F3E5F5",
			textColor: this.cynefin?.textColor || this.textColor,
			labelColor: this.cynefin?.labelColor || this.primaryTextColor
		}, this.radar = {
			axisColor: this.radar?.axisColor || this.lineColor,
			axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
			axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
			curveOpacity: this.radar?.curveOpacity || .5,
			curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
			graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
			graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
			graticuleOpacity: this.radar?.graticuleOpacity || .3,
			legendBoxSize: this.radar?.legendBoxSize || 12,
			legendFontSize: this.radar?.legendFontSize || 12
		}, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#dc3545", this.wardley = {
			backgroundColor: this.wardley?.backgroundColor || this.background,
			axisColor: this.wardley?.axisColor || this.lineColor,
			axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
			gridColor: this.wardley?.gridColor || this.gridColor,
			componentFill: this.wardley?.componentFill || this.background,
			componentStroke: this.wardley?.componentStroke || this.lineColor,
			componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
			linkStroke: this.wardley?.linkStroke || this.lineColor,
			evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
			annotationStroke: this.wardley?.annotationStroke || this.lineColor,
			annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
			annotationFill: this.wardley?.annotationFill || this.background
		}, this.archEdgeColor = this.archEdgeColor || "#777", this.archEdgeArrowColor = this.archEdgeArrowColor || "#777", this.archEdgeWidth = this.archEdgeWidth || "3", this.archGroupBorderColor = this.archGroupBorderColor || "#000", this.archGroupBorderWidth = this.archGroupBorderWidth || "2px", this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || M(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || M(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || M(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || M(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || M(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || M(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || O(this.quadrant1Fill) ? A(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || M(this.primaryColor, { h: -30 }), this.git4 = this.git4 || M(this.primaryColor, { h: -60 }), this.git5 = this.git5 || M(this.primaryColor, { h: -90 }), this.git6 = this.git6 || M(this.primaryColor, { h: 60 }), this.git7 = this.git7 || M(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || N(this.git0), this.gitInv1 = this.gitInv1 || N(this.git1), this.gitInv2 = this.gitInv2 || N(this.git2), this.gitInv3 = this.gitInv3 || N(this.git3), this.gitInv4 = this.gitInv4 || N(this.git4), this.gitInv5 = this.gitInv5 || N(this.git5), this.gitInv6 = this.gitInv6 || N(this.git6), this.gitInv7 = this.gitInv7 || N(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || de, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || fe, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = me(this[t], e[t]);
		}), Object.hasOwn(e, "nodeBorder") && !Object.hasOwn(e, "useGradient") && (this.useGradient = !1);
	}
}, ge = /* @__PURE__ */ i((e) => {
	let t = new he();
	return t.calculate(e), t;
}, "getThemeVariables"), _e = class {
	static {
		i(this, "Theme");
	}
	constructor() {
		this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = A(this.primaryColor, 16), this.tertiaryColor = M(this.primaryColor, { h: -160 }), this.primaryBorderColor = N(this.background), this.secondaryBorderColor = R(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = R(this.tertiaryColor, this.darkMode), this.primaryTextColor = N(this.primaryColor), this.secondaryTextColor = N(this.secondaryColor), this.tertiaryTextColor = N(this.tertiaryColor), this.lineColor = N(this.background), this.textColor = N(this.background), this.mainBkg = "#1f2020", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = A(N("#323D47"), 10), this.lineColor = "calculated", this.border1 = "#ccc", this.border2 = w(255, 255, 255, .25), this.arrowheadColor = "calculated", this.fontFamily = "\"trebuchet ms\", verdana, arial, sans-serif", this.fontSize = "16px", this.labelBackground = "#181818", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "#F9FFFE", this.edgeLabelBackground = "calculated", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "calculated", this.actorLineColor = "calculated", this.signalColor = "calculated", this.signalTextColor = "calculated", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "calculated", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "#fff5ad", this.noteTextColor = "calculated", this.activationBorderColor = "calculated", this.activationBkgColor = "calculated", this.sequenceNumberColor = "black", this.clusterBkg = "#302F3D", this.sectionBkgColor = j("#EAE8D9", 30), this.altSectionBkgColor = "calculated", this.sectionBkgColor2 = "#EAE8D9", this.excludeBkgColor = j(this.sectionBkgColor, 10), this.taskBorderColor = w(255, 255, 255, 70), this.taskBkgColor = "calculated", this.taskTextColor = "calculated", this.taskTextLightColor = "calculated", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = w(255, 255, 255, 50), this.activeTaskBkgColor = "#81B1DB", this.gridColor = "calculated", this.doneTaskBkgColor = "calculated", this.doneTaskBorderColor = "grey", this.critBorderColor = "#E83737", this.critBkgColor = "#E83737", this.taskTextDarkColor = "calculated", this.todayLineColor = "#DB5757", this.vertLineColor = "#00BFFF", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.rowOdd = this.rowOdd || A(this.mainBkg, 5) || "#ffffff", this.rowEven = this.rowEven || j(this.mainBkg, 10), this.labelColor = "calculated", this.errorBkgColor = "#a44141", this.errorTextColor = "#ddd", this.useGradient = !0, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,1))", this.noteFontWeight = this.noteFontWeight || "normal", this.fontWeight = this.fontWeight || "normal";
	}
	updateColors() {
		this.secondBkg = A(this.mainBkg, 16), this.lineColor = this.mainContrastColor, this.arrowheadColor = this.mainContrastColor, this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.edgeLabelBackground = A(this.labelBackground, 25), this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = this.border1, this.actorBkg = this.mainBkg, this.actorTextColor = this.mainContrastColor, this.actorLineColor = this.actorBorder, this.signalColor = this.mainContrastColor, this.signalTextColor = this.mainContrastColor, this.labelBoxBkgColor = this.actorBkg, this.labelBoxBorderColor = this.actorBorder, this.labelTextColor = this.mainContrastColor, this.loopTextColor = this.mainContrastColor, this.noteBorderColor = this.secondaryBorderColor, this.noteBkgColor = this.secondBkg, this.noteTextColor = this.secondaryTextColor, this.activationBorderColor = this.border1, this.activationBkgColor = this.secondBkg, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.background, this.taskBkgColor = A(this.mainBkg, 23), this.taskTextColor = this.darkTextColor, this.taskTextLightColor = this.mainContrastColor, this.taskTextOutsideColor = this.taskTextLightColor, this.gridColor = this.mainContrastColor, this.doneTaskBkgColor = this.mainContrastColor, this.taskTextDarkColor = N(this.doneTaskBkgColor), this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#555", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.primaryBorderColor, this.specialStateColor = "#f4f4f4", this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = M(this.primaryColor, { h: 64 }), this.fillType3 = M(this.secondaryColor, { h: 64 }), this.fillType4 = M(this.primaryColor, { h: -64 }), this.fillType5 = M(this.secondaryColor, { h: -64 }), this.fillType6 = M(this.primaryColor, { h: 128 }), this.fillType7 = M(this.secondaryColor, { h: 128 }), this.cScale1 = this.cScale1 || "#0b0000", this.cScale2 = this.cScale2 || "#4d1037", this.cScale3 = this.cScale3 || "#3f5258", this.cScale4 = this.cScale4 || "#4f2f1b", this.cScale5 = this.cScale5 || "#6e0a0a", this.cScale6 = this.cScale6 || "#3b0048", this.cScale7 = this.cScale7 || "#995a01", this.cScale8 = this.cScale8 || "#154706", this.cScale9 = this.cScale9 || "#161722", this.cScale10 = this.cScale10 || "#00296f", this.cScale11 = this.cScale11 || "#01629c", this.cScale12 = this.cScale12 || "#010029", this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || M(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || M(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || M(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || M(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || M(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || M(this.primaryColor, { h: 210 }), this.cScale9 = this.cScale9 || M(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || M(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || M(this.primaryColor, { h: 330 });
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || N(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 10);
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || M(this.mainBkg, {
			h: 30,
			s: -30,
			l: -(-10 + e * 4)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || M(this.mainBkg, {
			h: 30,
			s: -30,
			l: -(-7 + e * 4)
		});
		this.scaleLabelColor = this.scaleLabelColor || (this.darkMode ? "black" : this.labelTextColor);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["pie" + e] = this["cScale" + e];
		this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.mainContrastColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.mainContrastColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7";
		for (let e = 0; e < 8; e++) this["venn" + (e + 1)] = this["venn" + (e + 1)] ?? A(this["cScale" + e], 30);
		this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
			domainFontSize: this.cynefin?.domainFontSize || 16,
			itemFontSize: this.cynefin?.itemFontSize || 12,
			boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
			boundaryWidth: this.cynefin?.boundaryWidth || 2,
			cliffColor: this.cynefin?.cliffColor || "#FF6B6B",
			cliffWidth: this.cynefin?.cliffWidth || 4,
			arrowColor: this.cynefin?.arrowColor || this.lineColor,
			arrowWidth: this.cynefin?.arrowWidth || 2,
			complexBg: this.cynefin?.complexBg || "#1B5E20",
			complicatedBg: this.cynefin?.complicatedBg || "#0D47A1",
			chaoticBg: this.cynefin?.chaoticBg || "#BF360C",
			clearBg: this.cynefin?.clearBg || "#F57F17",
			confusionBg: this.cynefin?.confusionBg || "#4A148C",
			textColor: this.cynefin?.textColor || this.textColor,
			labelColor: this.cynefin?.labelColor || this.primaryTextColor
		}, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || M(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || M(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || M(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || M(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || M(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || M(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || O(this.quadrant1Fill) ? A(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#3498db,#2ecc71,#e74c3c,#f1c40f,#bdc3c7,#ffffff,#34495e,#9b59b6,#1abc9c,#e67e22"
		}, this.packet = {
			startByteColor: this.primaryTextColor,
			endByteColor: this.primaryTextColor,
			labelColor: this.primaryTextColor,
			titleColor: this.primaryTextColor,
			blockStrokeColor: this.primaryTextColor,
			blockFillColor: this.background
		}, this.radar = {
			axisColor: this.radar?.axisColor || this.lineColor,
			axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
			axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
			curveOpacity: this.radar?.curveOpacity || .5,
			curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
			graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
			graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
			graticuleOpacity: this.radar?.graticuleOpacity || .3,
			legendBoxSize: this.radar?.legendBoxSize || 12,
			legendFontSize: this.radar?.legendFontSize || 12
		}, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#ff6b6b", this.wardley = {
			backgroundColor: this.wardley?.backgroundColor || this.background,
			axisColor: this.wardley?.axisColor || this.lineColor,
			axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
			gridColor: this.wardley?.gridColor || this.gridColor,
			componentFill: this.wardley?.componentFill || this.mainBkg,
			componentStroke: this.wardley?.componentStroke || this.lineColor,
			componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
			linkStroke: this.wardley?.linkStroke || this.lineColor,
			evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
			annotationStroke: this.wardley?.annotationStroke || this.lineColor,
			annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
			annotationFill: this.wardley?.annotationFill || this.mainBkg
		}, this.classText = this.primaryTextColor, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = A(this.secondaryColor, 20), this.git1 = A(this.pie2 || this.secondaryColor, 20), this.git2 = A(this.pie3 || this.tertiaryColor, 20), this.git3 = A(this.pie4 || M(this.primaryColor, { h: -30 }), 20), this.git4 = A(this.pie5 || M(this.primaryColor, { h: -60 }), 20), this.git5 = A(this.pie6 || M(this.primaryColor, { h: -90 }), 10), this.git6 = A(this.pie7 || M(this.primaryColor, { h: 60 }), 10), this.git7 = A(this.pie8 || M(this.primaryColor, { h: 120 }), 20), this.gitInv0 = this.gitInv0 || N(this.git0), this.gitInv1 = this.gitInv1 || N(this.git1), this.gitInv2 = this.gitInv2 || N(this.git2), this.gitInv3 = this.gitInv3 || N(this.git3), this.gitInv4 = this.gitInv4 || N(this.git4), this.gitInv5 = this.gitInv5 || N(this.git5), this.gitInv6 = this.gitInv6 || N(this.git6), this.gitInv7 = this.gitInv7 || N(this.git7), this.gitBranchLabel0 = this.gitBranchLabel0 || N(this.labelTextColor), this.gitBranchLabel1 = this.gitBranchLabel1 || this.labelTextColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.labelTextColor, this.gitBranchLabel3 = this.gitBranchLabel3 || N(this.labelTextColor), this.gitBranchLabel4 = this.gitBranchLabel4 || this.labelTextColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.labelTextColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.labelTextColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.labelTextColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "#2d2d2d", this.emUiStroke = this.emUiStroke || "#555", this.emProcessorFill = this.emProcessorFill || A("#5a3d5c", 10), this.emProcessorStroke = this.emProcessorStroke || "#8a6d8c", this.emReadModelFill = this.emReadModelFill || A("#3d5a2d", 10), this.emReadModelStroke = this.emReadModelStroke || "#6d8c5c", this.emCommandFill = this.emCommandFill || A("#2d3d5a", 10), this.emCommandStroke = this.emCommandStroke || "#5c6d8c", this.emEventFill = this.emEventFill || A("#5a452d", 10), this.emEventStroke = this.emEventStroke || "#8c755c", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || A(this.background, 5), this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || A(this.background, 12), this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || A(this.background, 12), this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || A(this.background, 2), this.nodeBorder = this.nodeBorder || "#999";
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = me(this[t], e[t]);
		});
	}
}, ve = /* @__PURE__ */ i((e) => {
	let t = new _e();
	return t.calculate(e), t;
}, "getThemeVariables"), ye = class {
	static {
		i(this, "Theme");
	}
	constructor() {
		this.background = "#f4f4f4", this.primaryColor = "#ECECFF", this.secondaryColor = M(this.primaryColor, { h: 120 }), this.secondaryColor = "#ffffde", this.tertiaryColor = M(this.primaryColor, { h: -160 }), this.primaryBorderColor = R(this.primaryColor, this.darkMode), this.secondaryBorderColor = R(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = R(this.tertiaryColor, this.darkMode), this.primaryTextColor = N(this.primaryColor), this.secondaryTextColor = N(this.secondaryColor), this.tertiaryTextColor = N(this.tertiaryColor), this.lineColor = N(this.background), this.textColor = N(this.background), this.background = "white", this.mainBkg = "#ECECFF", this.secondBkg = "#ffffde", this.lineColor = "#333333", this.border1 = "#9370DB", this.primaryBorderColor = R(this.primaryColor, this.darkMode), this.border2 = "#aaaa33", this.arrowheadColor = "#333333", this.fontFamily = "\"trebuchet ms\", verdana, arial, sans-serif", this.fontSize = "16px", this.labelBackground = "rgba(232,232,232, 0.8)", this.textColor = "#333", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "calculated", this.edgeLabelBackground = "calculated", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "black", this.actorLineColor = "calculated", this.signalColor = "calculated", this.signalTextColor = "calculated", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "calculated", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "#fff5ad", this.noteTextColor = "calculated", this.activationBorderColor = "#666", this.activationBkgColor = "#f4f4f4", this.sequenceNumberColor = "white", this.clusterBkg = "#FBFBFF", this.sectionBkgColor = "calculated", this.altSectionBkgColor = "calculated", this.sectionBkgColor2 = "calculated", this.excludeBkgColor = "#eeeeee", this.taskBorderColor = "calculated", this.taskBkgColor = "calculated", this.taskTextLightColor = "calculated", this.taskTextColor = this.taskTextLightColor, this.taskTextDarkColor = "calculated", this.taskTextOutsideColor = this.taskTextDarkColor, this.taskTextClickableColor = "calculated", this.activeTaskBorderColor = "calculated", this.activeTaskBkgColor = "calculated", this.gridColor = "calculated", this.doneTaskBkgColor = "calculated", this.doneTaskBorderColor = "calculated", this.critBorderColor = "calculated", this.critBkgColor = "calculated", this.todayLineColor = "calculated", this.vertLineColor = "calculated", this.sectionBkgColor = w(102, 102, 255, .49), this.altSectionBkgColor = "white", this.sectionBkgColor2 = "#fff400", this.taskBorderColor = "#534fbc", this.taskBkgColor = "#8a90dd", this.taskTextLightColor = "white", this.taskTextColor = "calculated", this.taskTextDarkColor = "black", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = "#534fbc", this.activeTaskBkgColor = "#bfc7ff", this.gridColor = "lightgrey", this.doneTaskBkgColor = "lightgrey", this.doneTaskBorderColor = "grey", this.critBorderColor = "#ff8888", this.critBkgColor = "red", this.todayLineColor = "red", this.vertLineColor = "navy", this.noteFontWeight = this.noteFontWeight || "normal", this.fontWeight = this.fontWeight || "normal", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.rowOdd = "calculated", this.rowEven = "calculated", this.labelColor = "black", this.errorBkgColor = "#552222", this.errorTextColor = "#552222", this.useGradient = !1, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow(1px 2px 2px rgba(185, 185, 185, 1))", this.updateColors();
	}
	updateColors() {
		this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || M(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || M(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || M(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || M(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || M(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || M(this.primaryColor, { h: 210 }), this.cScale9 = this.cScale9 || M(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || M(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || M(this.primaryColor, { h: 330 }), this.cScalePeer1 = this.cScalePeer1 || j(this.secondaryColor, 45), this.cScalePeer2 = this.cScalePeer2 || j(this.tertiaryColor, 40);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = j(this["cScale" + e], 10), this["cScalePeer" + e] = this["cScalePeer" + e] || j(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || M(this["cScale" + e], { h: 180 });
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || M(this.mainBkg, {
			h: 30,
			l: -(5 + e * 5)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || M(this.mainBkg, {
			h: 30,
			l: -(7 + e * 5)
		});
		if (this.scaleLabelColor = this.scaleLabelColor !== "calculated" && this.scaleLabelColor ? this.scaleLabelColor : this.labelTextColor, this.labelTextColor !== "calculated") {
			this.cScaleLabel0 = this.cScaleLabel0 || N(this.labelTextColor), this.cScaleLabel3 = this.cScaleLabel3 || N(this.labelTextColor);
			for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.labelTextColor;
		}
		this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.titleColor = this.textColor, this.edgeLabelBackground = this.labelBackground, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = this.border1, this.actorBkg = this.mainBkg, this.labelBoxBkgColor = this.actorBkg, this.signalColor = this.textColor, this.signalTextColor = this.textColor, this.labelBoxBorderColor = this.actorBorder, this.labelTextColor = this.actorTextColor, this.loopTextColor = this.actorTextColor, this.noteBorderColor = this.border2, this.noteTextColor = this.actorTextColor, this.actorLineColor = this.actorBorder, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.taskTextColor = this.taskTextLightColor, this.taskTextOutsideColor = this.taskTextDarkColor, this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.rowOdd = this.rowOdd || A(this.primaryColor, 75) || "#ffffff", this.rowEven = this.rowEven || A(this.primaryColor, 1), this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.specialStateColor = this.lineColor, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.classText = this.primaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = M(this.primaryColor, { h: 64 }), this.fillType3 = M(this.secondaryColor, { h: 64 }), this.fillType4 = M(this.primaryColor, { h: -64 }), this.fillType5 = M(this.secondaryColor, { h: -64 }), this.fillType6 = M(this.primaryColor, { h: 128 }), this.fillType7 = M(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || M(this.tertiaryColor, { l: -40 }), this.pie4 = this.pie4 || M(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || M(this.secondaryColor, { l: -30 }), this.pie6 = this.pie6 || M(this.tertiaryColor, { l: -20 }), this.pie7 = this.pie7 || M(this.primaryColor, {
			h: 60,
			l: -20
		}), this.pie8 = this.pie8 || M(this.primaryColor, {
			h: -60,
			l: -40
		}), this.pie9 = this.pie9 || M(this.primaryColor, {
			h: 120,
			l: -40
		}), this.pie10 = this.pie10 || M(this.primaryColor, {
			h: 60,
			l: -40
		}), this.pie11 = this.pie11 || M(this.primaryColor, {
			h: -90,
			l: -40
		}), this.pie12 = this.pie12 || M(this.primaryColor, {
			h: 120,
			l: -30
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.venn1 = this.venn1 ?? M(this.primaryColor, { l: -30 }), this.venn2 = this.venn2 ?? M(this.secondaryColor, { l: -30 }), this.venn3 = this.venn3 ?? M(this.tertiaryColor, { l: -40 }), this.venn4 = this.venn4 ?? M(this.primaryColor, {
			h: 60,
			l: -30
		}), this.venn5 = this.venn5 ?? M(this.primaryColor, {
			h: -60,
			l: -30
		}), this.venn6 = this.venn6 ?? M(this.secondaryColor, {
			h: 60,
			l: -30
		}), this.venn7 = this.venn7 ?? M(this.primaryColor, {
			h: 120,
			l: -30
		}), this.venn8 = this.venn8 ?? M(this.secondaryColor, {
			h: 120,
			l: -30
		}), this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
			domainFontSize: this.cynefin?.domainFontSize || 16,
			itemFontSize: this.cynefin?.itemFontSize || 12,
			boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
			boundaryWidth: this.cynefin?.boundaryWidth || 2,
			cliffColor: this.cynefin?.cliffColor || "#8B0000",
			cliffWidth: this.cynefin?.cliffWidth || 4,
			arrowColor: this.cynefin?.arrowColor || this.lineColor,
			arrowWidth: this.cynefin?.arrowWidth || 2,
			complexBg: this.cynefin?.complexBg || "#E8F5E9",
			complicatedBg: this.cynefin?.complicatedBg || "#E3F2FD",
			chaoticBg: this.cynefin?.chaoticBg || "#FBE9E7",
			clearBg: this.cynefin?.clearBg || "#FFF8E1",
			confusionBg: this.cynefin?.confusionBg || "#F3E5F5",
			textColor: this.cynefin?.textColor || this.textColor,
			labelColor: this.cynefin?.labelColor || this.primaryTextColor
		}, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || M(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || M(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || M(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || M(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || M(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || M(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || O(this.quadrant1Fill) ? A(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.radar = {
			axisColor: this.radar?.axisColor || this.lineColor,
			axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
			axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
			curveOpacity: this.radar?.curveOpacity || .5,
			curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
			graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
			graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
			graticuleOpacity: this.radar?.graticuleOpacity || .3,
			legendBoxSize: this.radar?.legendBoxSize || 12,
			legendFontSize: this.radar?.legendFontSize || 12
		}, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#dc3545", this.wardley = {
			backgroundColor: this.wardley?.backgroundColor || this.background,
			axisColor: this.wardley?.axisColor || this.lineColor,
			axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
			gridColor: this.wardley?.gridColor || this.gridColor,
			componentFill: this.wardley?.componentFill || this.background,
			componentStroke: this.wardley?.componentStroke || this.lineColor,
			componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
			linkStroke: this.wardley?.linkStroke || this.lineColor,
			evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
			annotationStroke: this.wardley?.annotationStroke || this.lineColor,
			annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
			annotationFill: this.wardley?.annotationFill || this.background
		}, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#ECECFF,#8493A6,#FFC3A0,#DCDDE1,#B8E994,#D1A36F,#C3CDE6,#FFB6C1,#496078,#F8F3E3"
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || this.labelBackground, this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || M(this.primaryColor, { h: -30 }), this.git4 = this.git4 || M(this.primaryColor, { h: -60 }), this.git5 = this.git5 || M(this.primaryColor, { h: -90 }), this.git6 = this.git6 || M(this.primaryColor, { h: 60 }), this.git7 = this.git7 || M(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || j(N(this.git0), 25), this.gitInv1 = this.gitInv1 || N(this.git1), this.gitInv2 = this.gitInv2 || N(this.git2), this.gitInv3 = this.gitInv3 || N(this.git3), this.gitInv4 = this.gitInv4 || N(this.git4), this.gitInv5 = this.gitInv5 || N(this.git5), this.gitInv6 = this.gitInv6 || N(this.git6), this.gitInv7 = this.gitInv7 || N(this.git7), this.gitBranchLabel0 = this.gitBranchLabel0 || N(this.labelTextColor), this.gitBranchLabel1 = this.gitBranchLabel1 || this.labelTextColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.labelTextColor, this.gitBranchLabel3 = this.gitBranchLabel3 || N(this.labelTextColor), this.gitBranchLabel4 = this.gitBranchLabel4 || this.labelTextColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.labelTextColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.labelTextColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.labelTextColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || de, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || fe;
	}
	calculate(e) {
		if (Object.keys(this).forEach((e) => {
			this[e] === "calculated" && (this[e] = void 0);
		}), typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = me(this[t], e[t]);
		});
	}
}, be = /* @__PURE__ */ i((e) => {
	let t = new ye();
	return t.calculate(e), t;
}, "getThemeVariables"), xe = class {
	static {
		i(this, "Theme");
	}
	constructor() {
		this.background = "#f4f4f4", this.primaryColor = "#cde498", this.secondaryColor = "#cdffb2", this.background = "white", this.mainBkg = "#cde498", this.secondBkg = "#cdffb2", this.lineColor = "green", this.border1 = "#13540c", this.border2 = "#6eaa49", this.arrowheadColor = "green", this.fontFamily = "\"trebuchet ms\", verdana, arial, sans-serif", this.fontSize = "16px", this.tertiaryColor = A("#cde498", 10), this.primaryBorderColor = R(this.primaryColor, this.darkMode), this.secondaryBorderColor = R(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = R(this.tertiaryColor, this.darkMode), this.primaryTextColor = N(this.primaryColor), this.secondaryTextColor = N(this.secondaryColor), this.tertiaryTextColor = N(this.primaryColor), this.lineColor = N(this.background), this.textColor = N(this.background), this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "#333", this.edgeLabelBackground = "#e8e8e8", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "black", this.actorLineColor = "calculated", this.signalColor = "#333", this.signalTextColor = "#333", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "#326932", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "#fff5ad", this.noteTextColor = "calculated", this.activationBorderColor = "#666", this.activationBkgColor = "#f4f4f4", this.sequenceNumberColor = "white", this.sectionBkgColor = "#6eaa49", this.altSectionBkgColor = "white", this.sectionBkgColor2 = "#6eaa49", this.excludeBkgColor = "#eeeeee", this.taskBorderColor = "calculated", this.taskBkgColor = "#487e3a", this.taskTextLightColor = "white", this.taskTextColor = "calculated", this.taskTextDarkColor = "black", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = "calculated", this.activeTaskBkgColor = "calculated", this.gridColor = "lightgrey", this.doneTaskBkgColor = "lightgrey", this.doneTaskBorderColor = "grey", this.critBorderColor = "#ff8888", this.critBkgColor = "red", this.todayLineColor = "red", this.vertLineColor = "#00BFFF", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal", this.labelColor = "black", this.errorBkgColor = "#552222", this.errorTextColor = "#552222", this.useGradient = !0, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,0.5))";
	}
	updateColors() {
		this.actorBorder = j(this.mainBkg, 20), this.actorBkg = this.mainBkg, this.labelBoxBkgColor = this.actorBkg, this.labelTextColor = this.actorTextColor, this.loopTextColor = this.actorTextColor, this.noteBorderColor = this.border2, this.noteTextColor = this.actorTextColor, this.actorLineColor = this.actorBorder, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || M(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || M(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || M(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || M(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || M(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || M(this.primaryColor, { h: 210 }), this.cScale9 = this.cScale9 || M(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || M(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || M(this.primaryColor, { h: 330 }), this.cScalePeer1 = this.cScalePeer1 || j(this.secondaryColor, 45), this.cScalePeer2 = this.cScalePeer2 || j(this.tertiaryColor, 40);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = j(this["cScale" + e], 10), this["cScalePeer" + e] = this["cScalePeer" + e] || j(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || M(this["cScale" + e], { h: 180 });
		this.scaleLabelColor = this.scaleLabelColor !== "calculated" && this.scaleLabelColor ? this.scaleLabelColor : this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || M(this.mainBkg, {
			h: 30,
			s: -30,
			l: -(5 + e * 5)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || M(this.mainBkg, {
			h: 30,
			s: -30,
			l: -(8 + e * 5)
		});
		this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.taskBorderColor = this.border1, this.taskTextColor = this.taskTextLightColor, this.taskTextOutsideColor = this.taskTextDarkColor, this.activeTaskBorderColor = this.taskBorderColor, this.activeTaskBkgColor = this.mainBkg, this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.rowOdd = this.rowOdd || A(this.mainBkg, 75) || "#ffffff", this.rowEven = this.rowEven || A(this.mainBkg, 20), this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.primaryBorderColor, this.specialStateColor = this.lineColor, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.classText = this.primaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = M(this.primaryColor, { h: 64 }), this.fillType3 = M(this.secondaryColor, { h: 64 }), this.fillType4 = M(this.primaryColor, { h: -64 }), this.fillType5 = M(this.secondaryColor, { h: -64 }), this.fillType6 = M(this.primaryColor, { h: 128 }), this.fillType7 = M(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || M(this.primaryColor, { l: -30 }), this.pie5 = this.pie5 || M(this.secondaryColor, { l: -30 }), this.pie6 = this.pie6 || M(this.tertiaryColor, {
			h: 40,
			l: -40
		}), this.pie7 = this.pie7 || M(this.primaryColor, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || M(this.primaryColor, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || M(this.primaryColor, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || M(this.primaryColor, {
			h: 60,
			l: -50
		}), this.pie11 = this.pie11 || M(this.primaryColor, {
			h: -60,
			l: -50
		}), this.pie12 = this.pie12 || M(this.primaryColor, {
			h: 120,
			l: -50
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.venn1 = this.venn1 ?? M(this.primaryColor, { l: -30 }), this.venn2 = this.venn2 ?? M(this.secondaryColor, { l: -30 }), this.venn3 = this.venn3 ?? M(this.tertiaryColor, { l: -30 }), this.venn4 = this.venn4 ?? M(this.primaryColor, {
			h: 60,
			l: -30
		}), this.venn5 = this.venn5 ?? M(this.primaryColor, {
			h: -60,
			l: -30
		}), this.venn6 = this.venn6 ?? M(this.secondaryColor, {
			h: 60,
			l: -30
		}), this.venn7 = this.venn7 ?? M(this.primaryColor, {
			h: 120,
			l: -30
		}), this.venn8 = this.venn8 ?? M(this.secondaryColor, {
			h: 120,
			l: -30
		}), this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
			domainFontSize: this.cynefin?.domainFontSize || 16,
			itemFontSize: this.cynefin?.itemFontSize || 12,
			boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
			boundaryWidth: this.cynefin?.boundaryWidth || 2,
			cliffColor: this.cynefin?.cliffColor || "#8B4513",
			cliffWidth: this.cynefin?.cliffWidth || 4,
			arrowColor: this.cynefin?.arrowColor || this.lineColor,
			arrowWidth: this.cynefin?.arrowWidth || 2,
			complexBg: this.cynefin?.complexBg || "#C8E6C9",
			complicatedBg: this.cynefin?.complicatedBg || "#DCEDC8",
			chaoticBg: this.cynefin?.chaoticBg || "#FFE0B2",
			clearBg: this.cynefin?.clearBg || "#FFF9C4",
			confusionBg: this.cynefin?.confusionBg || "#D7CCC8",
			textColor: this.cynefin?.textColor || this.textColor,
			labelColor: this.cynefin?.labelColor || this.primaryTextColor
		}, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || M(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || M(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || M(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || M(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || M(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || M(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || O(this.quadrant1Fill) ? A(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.packet = {
			startByteColor: this.primaryTextColor,
			endByteColor: this.primaryTextColor,
			labelColor: this.primaryTextColor,
			titleColor: this.primaryTextColor,
			blockStrokeColor: this.primaryTextColor,
			blockFillColor: this.mainBkg
		}, this.radar = {
			axisColor: this.radar?.axisColor || this.lineColor,
			axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
			axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
			curveOpacity: this.radar?.curveOpacity || .5,
			curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
			graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
			graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
			graticuleOpacity: this.radar?.graticuleOpacity || .3,
			legendBoxSize: this.radar?.legendBoxSize || 12,
			legendFontSize: this.radar?.legendFontSize || 12
		}, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#dc3545", this.wardley = {
			backgroundColor: this.wardley?.backgroundColor || this.background,
			axisColor: this.wardley?.axisColor || this.lineColor,
			axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
			gridColor: this.wardley?.gridColor || this.gridColor,
			componentFill: this.wardley?.componentFill || this.background,
			componentStroke: this.wardley?.componentStroke || this.lineColor,
			componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
			linkStroke: this.wardley?.linkStroke || this.lineColor,
			evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
			annotationStroke: this.wardley?.annotationStroke || this.lineColor,
			annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
			annotationFill: this.wardley?.annotationFill || this.background
		}, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#CDE498,#FF6B6B,#A0D2DB,#D7BDE2,#F0F0F0,#FFC3A0,#7FD8BE,#FF9A8B,#FAF3E0,#FFF176"
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || this.edgeLabelBackground, this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || M(this.primaryColor, { h: -30 }), this.git4 = this.git4 || M(this.primaryColor, { h: -60 }), this.git5 = this.git5 || M(this.primaryColor, { h: -90 }), this.git6 = this.git6 || M(this.primaryColor, { h: 60 }), this.git7 = this.git7 || M(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || N(this.git0), this.gitInv1 = this.gitInv1 || N(this.git1), this.gitInv2 = this.gitInv2 || N(this.git2), this.gitInv3 = this.gitInv3 || N(this.git3), this.gitInv4 = this.gitInv4 || N(this.git4), this.gitInv5 = this.gitInv5 || N(this.git5), this.gitInv6 = this.gitInv6 || N(this.git6), this.gitInv7 = this.gitInv7 || N(this.git7), this.gitBranchLabel0 = this.gitBranchLabel0 || N(this.labelTextColor), this.gitBranchLabel1 = this.gitBranchLabel1 || this.labelTextColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.labelTextColor, this.gitBranchLabel3 = this.gitBranchLabel3 || N(this.labelTextColor), this.gitBranchLabel4 = this.gitBranchLabel4 || this.labelTextColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.labelTextColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.labelTextColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.labelTextColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || de, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || fe;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = me(this[t], e[t]);
		});
	}
}, Se = /* @__PURE__ */ i((e) => {
	let t = new xe();
	return t.calculate(e), t;
}, "getThemeVariables"), Ce = class {
	static {
		i(this, "Theme");
	}
	constructor() {
		this.primaryColor = "#eee", this.contrast = "#707070", this.secondaryColor = A(this.contrast, 55), this.background = "#ffffff", this.tertiaryColor = M(this.primaryColor, { h: -160 }), this.primaryBorderColor = R(this.primaryColor, this.darkMode), this.secondaryBorderColor = R(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = R(this.tertiaryColor, this.darkMode), this.primaryTextColor = N(this.primaryColor), this.secondaryTextColor = N(this.secondaryColor), this.tertiaryTextColor = N(this.tertiaryColor), this.lineColor = N(this.background), this.textColor = N(this.background), this.mainBkg = "#eee", this.secondBkg = "calculated", this.lineColor = "#666", this.border1 = "#999", this.border2 = "calculated", this.note = "#ffa", this.text = "#333", this.critical = "#d42", this.done = "#bbb", this.arrowheadColor = "#333333", this.fontFamily = "\"trebuchet ms\", verdana, arial, sans-serif", this.fontSize = "16px", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "calculated", this.edgeLabelBackground = "white", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "calculated", this.actorLineColor = this.actorBorder, this.signalColor = "calculated", this.signalTextColor = "calculated", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "calculated", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "calculated", this.noteTextColor = "calculated", this.activationBorderColor = "#666", this.activationBkgColor = "#f4f4f4", this.sequenceNumberColor = "white", this.sectionBkgColor = "calculated", this.altSectionBkgColor = "white", this.sectionBkgColor2 = "calculated", this.excludeBkgColor = "#eeeeee", this.taskBorderColor = "calculated", this.taskBkgColor = "calculated", this.taskTextLightColor = "white", this.taskTextColor = "calculated", this.taskTextDarkColor = "calculated", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = "calculated", this.activeTaskBkgColor = "calculated", this.gridColor = "calculated", this.doneTaskBkgColor = "calculated", this.doneTaskBorderColor = "calculated", this.critBkgColor = "calculated", this.critBorderColor = "calculated", this.todayLineColor = "calculated", this.vertLineColor = "calculated", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal", this.rowOdd = this.rowOdd || A(this.mainBkg, 75) || "#ffffff", this.rowEven = this.rowEven || "#f4f4f4", this.labelColor = "black", this.errorBkgColor = "#552222", this.errorTextColor = "#552222", this.useGradient = !0, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,1))";
	}
	updateColors() {
		this.secondBkg = A(this.contrast, 55), this.border2 = this.contrast, this.actorBorder = A(this.border1, 23), this.actorBkg = this.mainBkg, this.actorTextColor = this.text, this.actorLineColor = this.actorBorder, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.signalColor = this.text, this.signalTextColor = this.text, this.labelBoxBkgColor = this.actorBkg, this.labelBoxBorderColor = this.actorBorder, this.labelTextColor = this.text, this.loopTextColor = this.text, this.noteBorderColor = "#999", this.noteBkgColor = "#666", this.noteTextColor = "#fff", this.cScale0 = this.cScale0 || "#555", this.cScale1 = this.cScale1 || "#F4F4F4", this.cScale2 = this.cScale2 || "#555", this.cScale3 = this.cScale3 || "#BBB", this.cScale4 = this.cScale4 || "#777", this.cScale5 = this.cScale5 || "#999", this.cScale6 = this.cScale6 || "#DDD", this.cScale7 = this.cScale7 || "#FFF", this.cScale8 = this.cScale8 || "#DDD", this.cScale9 = this.cScale9 || "#BBB", this.cScale10 = this.cScale10 || "#999", this.cScale11 = this.cScale11 || "#777";
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || N(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || j(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.cScaleLabel0 = this.cScaleLabel0 || this.cScale1, this.cScaleLabel2 = this.cScaleLabel2 || this.cScale1;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || M(this.mainBkg, { l: -(5 + e * 5) }), this["surfacePeer" + e] = this["surfacePeer" + e] || M(this.mainBkg, { l: -(8 + e * 5) });
		this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.titleColor = this.text, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.sectionBkgColor = A(this.contrast, 30), this.sectionBkgColor2 = A(this.contrast, 30), this.taskBorderColor = j(this.contrast, 10), this.taskBkgColor = this.contrast, this.taskTextColor = this.taskTextLightColor, this.taskTextDarkColor = this.text, this.taskTextOutsideColor = this.taskTextDarkColor, this.activeTaskBorderColor = this.taskBorderColor, this.activeTaskBkgColor = this.mainBkg, this.gridColor = A(this.border1, 30), this.doneTaskBkgColor = this.done, this.doneTaskBorderColor = this.lineColor, this.critBkgColor = this.critical, this.critBorderColor = j(this.critBkgColor, 10), this.todayLineColor = this.critBkgColor, this.vertLineColor = this.critBkgColor, this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.transitionColor = this.transitionColor || "#000", this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f4f4f4", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.stateBorder = this.stateBorder || "#000", this.innerEndBackground = this.primaryBorderColor, this.specialStateColor = "#222", this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.classText = this.primaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = M(this.primaryColor, { h: 64 }), this.fillType3 = M(this.secondaryColor, { h: 64 }), this.fillType4 = M(this.primaryColor, { h: -64 }), this.fillType5 = M(this.secondaryColor, { h: -64 }), this.fillType6 = M(this.primaryColor, { h: 128 }), this.fillType7 = M(this.secondaryColor, { h: 128 });
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["pie" + e] = this["cScale" + e];
		this.pie12 = this.pie0, this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7";
		for (let e = 0; e < 8; e++) this["venn" + (e + 1)] = this["venn" + (e + 1)] ?? this["cScale" + e];
		this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.cynefin = {
			domainFontSize: this.cynefin?.domainFontSize || 16,
			itemFontSize: this.cynefin?.itemFontSize || 12,
			boundaryColor: this.cynefin?.boundaryColor || this.lineColor,
			boundaryWidth: this.cynefin?.boundaryWidth || 2,
			cliffColor: this.cynefin?.cliffColor || "#8B0000",
			cliffWidth: this.cynefin?.cliffWidth || 4,
			arrowColor: this.cynefin?.arrowColor || this.lineColor,
			arrowWidth: this.cynefin?.arrowWidth || 2,
			complexBg: this.cynefin?.complexBg || "#E8F5E9",
			complicatedBg: this.cynefin?.complicatedBg || "#E3F2FD",
			chaoticBg: this.cynefin?.chaoticBg || "#FBE9E7",
			clearBg: this.cynefin?.clearBg || "#FFF8E1",
			confusionBg: this.cynefin?.confusionBg || "#F3E5F5",
			textColor: this.cynefin?.textColor || this.textColor,
			labelColor: this.cynefin?.labelColor || this.primaryTextColor
		}, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || M(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || M(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || M(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || M(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || M(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || M(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || O(this.quadrant1Fill) ? A(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			dataLabelColor: this.xyChart?.dataLabelColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#EEE,#6BB8E4,#8ACB88,#C7ACD6,#E8DCC2,#FFB2A8,#FFF380,#7E8D91,#FFD8B1,#FAF3E0"
		}, this.radar = {
			axisColor: this.radar?.axisColor || this.lineColor,
			axisStrokeWidth: this.radar?.axisStrokeWidth || 2,
			axisLabelFontSize: this.radar?.axisLabelFontSize || 12,
			curveOpacity: this.radar?.curveOpacity || .5,
			curveStrokeWidth: this.radar?.curveStrokeWidth || 2,
			graticuleColor: this.radar?.graticuleColor || "#DEDEDE",
			graticuleStrokeWidth: this.radar?.graticuleStrokeWidth || 1,
			graticuleOpacity: this.radar?.graticuleOpacity || .3,
			legendBoxSize: this.radar?.legendBoxSize || 12,
			legendFontSize: this.radar?.legendFontSize || 12
		}, this.wardleyEvolutionColor = this.wardleyEvolutionColor || "#dc3545", this.wardley = {
			backgroundColor: this.wardley?.backgroundColor || this.background,
			axisColor: this.wardley?.axisColor || this.lineColor,
			axisTextColor: this.wardley?.axisTextColor || this.primaryTextColor,
			gridColor: this.wardley?.gridColor || this.gridColor,
			componentFill: this.wardley?.componentFill || this.background,
			componentStroke: this.wardley?.componentStroke || this.lineColor,
			componentLabelColor: this.wardley?.componentLabelColor || this.primaryTextColor,
			linkStroke: this.wardley?.linkStroke || this.lineColor,
			evolutionStroke: this.wardley?.evolutionStroke || this.wardleyEvolutionColor,
			annotationStroke: this.wardley?.annotationStroke || this.lineColor,
			annotationTextColor: this.wardley?.annotationTextColor || this.primaryTextColor,
			annotationFill: this.wardley?.annotationFill || this.background
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || this.edgeLabelBackground, this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = j(this.pie1, 25) || this.primaryColor, this.git1 = this.pie2 || this.secondaryColor, this.git2 = this.pie3 || this.tertiaryColor, this.git3 = this.pie4 || M(this.primaryColor, { h: -30 }), this.git4 = this.pie5 || M(this.primaryColor, { h: -60 }), this.git5 = this.pie6 || M(this.primaryColor, { h: -90 }), this.git6 = this.pie7 || M(this.primaryColor, { h: 60 }), this.git7 = this.pie8 || M(this.primaryColor, { h: 120 }), this.gitInv0 = this.gitInv0 || N(this.git0), this.gitInv1 = this.gitInv1 || N(this.git1), this.gitInv2 = this.gitInv2 || N(this.git2), this.gitInv3 = this.gitInv3 || N(this.git3), this.gitInv4 = this.gitInv4 || N(this.git4), this.gitInv5 = this.gitInv5 || N(this.git5), this.gitInv6 = this.gitInv6 || N(this.git6), this.gitInv7 = this.gitInv7 || N(this.git7), this.branchLabelColor = this.branchLabelColor || this.labelTextColor, this.gitBranchLabel0 = this.branchLabelColor, this.gitBranchLabel1 = "white", this.gitBranchLabel2 = this.branchLabelColor, this.gitBranchLabel3 = "white", this.gitBranchLabel4 = this.branchLabelColor, this.gitBranchLabel5 = this.branchLabelColor, this.gitBranchLabel6 = this.branchLabelColor, this.gitBranchLabel7 = this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || de, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || fe;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = me(this[t], e[t]);
		});
	}
}, we = /* @__PURE__ */ i((e) => {
	let t = new Ce();
	return t.calculate(e), t;
}, "getThemeVariables"), Te = class {
	static {
		i(this, "Theme");
	}
	constructor() {
		this.background = "#ffffff", this.primaryColor = "#cccccc", this.mainBkg = "#ffffff", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#333", this.THEME_COLOR_LIMIT = 12, this.radius = 3, this.strokeWidth = 2, this.primaryBorderColor = R(this.primaryColor, this.darkMode), this.fontFamily = "arial, sans-serif", this.fontSize = "14px", this.nodeBorder = "#000000", this.stateBorder = "#000000", this.useGradient = !0, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "drop-shadow( 0px 1px 2px rgba(0, 0, 0, 0.25));", this.tertiaryColor = "#ffffff", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal";
	}
	updateColors() {
		this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#333"), this.secondaryColor = this.secondaryColor || M(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || M(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || R(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || R(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || R(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || R(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#333", this.secondaryTextColor = this.secondaryTextColor || N(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || N(this.tertiaryColor), this.lineColor = this.lineColor || N(this.background), this.arrowheadColor = this.arrowheadColor || N(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || j(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || N(this.lineColor), this.rectBkgColor = this.rectBkgColor || (O(this.background) ? A(this.background, 4) : j(this.background, 4));
		let e = "#ECECFE", t = "#E9E9F1", n = M(e, {
			h: 180,
			l: 5
		});
		if (this.sectionBkgColor = this.sectionBkgColor || n, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || t, this.sectionBkgColor2 = this.sectionBkgColor2 || e, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || e, this.activeTaskBorderColor = this.activeTaskBorderColor || e, this.activeTaskBkgColor = this.activeTaskBkgColor || A(e, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || e, this.cScale1 = this.cScale1 || t, this.cScale2 = this.cScale2 || n, this.cScale3 = this.cScale3 || M(e, { h: 30 }), this.cScale4 = this.cScale4 || M(e, { h: 60 }), this.cScale5 = this.cScale5 || M(e, { h: 90 }), this.cScale6 = this.cScale6 || M(e, { h: 120 }), this.cScale7 = this.cScale7 || M(e, { h: 150 }), this.cScale8 = this.cScale8 || M(e, {
			h: 210,
			l: 150
		}), this.cScale9 = this.cScale9 || M(e, { h: 270 }), this.cScale10 = this.cScale10 || M(e, { h: 300 }), this.cScale11 = this.cScale11 || M(e, { h: 330 }), this.darkMode) for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = j(this["cScale" + e], 75);
		else for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = j(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || N(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || j(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let r = this.darkMode ? -4 : -1;
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || M(this.mainBkg, {
			h: 180,
			s: -15,
			l: r * (5 + e * 3)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || M(this.mainBkg, {
			h: 180,
			s: -15,
			l: r * (8 + e * 3)
		});
		this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || e, this.fillType1 = this.fillType1 || t, this.fillType2 = this.fillType2 || M(e, { h: 64 }), this.fillType3 = this.fillType3 || M(t, { h: 64 }), this.fillType4 = this.fillType4 || M(e, { h: -64 }), this.fillType5 = this.fillType5 || M(t, { h: -64 }), this.fillType6 = this.fillType6 || M(e, { h: 128 }), this.fillType7 = this.fillType7 || M(t, { h: 128 }), this.pie1 = this.pie1 || e, this.pie2 = this.pie2 || t, this.pie3 = this.pie3 || n, this.pie4 = this.pie4 || M(e, { l: -10 }), this.pie5 = this.pie5 || M(t, { l: -10 }), this.pie6 = this.pie6 || M(n, { l: -10 }), this.pie7 = this.pie7 || M(e, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || M(e, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || M(e, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || M(e, {
			h: 60,
			l: -20
		}), this.pie11 = this.pie11 || M(e, {
			h: -60,
			l: -20
		}), this.pie12 = this.pie12 || M(e, {
			h: 120,
			l: -10
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || e, this.quadrant2Fill = this.quadrant2Fill || M(e, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || M(e, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || M(e, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || M(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || M(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || M(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || O(this.quadrant1Fill) ? A(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
		}, this.requirementBackground = this.requirementBackground || e, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || e, this.git1 = this.git1 || t, this.git2 = this.git2 || n, this.git3 = this.git3 || M(e, { h: -30 }), this.git4 = this.git4 || M(e, { h: -60 }), this.git5 = this.git5 || M(e, { h: -90 }), this.git6 = this.git6 || M(e, { h: 60 }), this.git7 = this.git7 || M(e, { h: 120 }), this.darkMode ? (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || N(this.git0), this.gitInv1 = this.gitInv1 || N(this.git1), this.gitInv2 = this.gitInv2 || N(this.git2), this.gitInv3 = this.gitInv3 || N(this.git3), this.gitInv4 = this.gitInv4 || N(this.git4), this.gitInv5 = this.gitInv5 || N(this.git5), this.gitInv6 = this.gitInv6 || N(this.git6), this.gitInv7 = this.gitInv7 || N(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || de, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || fe;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = me(this[t], e[t]);
		});
	}
}, Ee = /* @__PURE__ */ i((e) => {
	let t = new Te();
	return t.calculate(e), t;
}, "getThemeVariables"), De = class {
	static {
		i(this, "Theme");
	}
	constructor() {
		this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = A(this.primaryColor, 16), this.tertiaryColor = M(this.primaryColor, { h: -160 }), this.primaryBorderColor = N(this.background), this.secondaryBorderColor = R(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = R(this.tertiaryColor, this.darkMode), this.primaryTextColor = N(this.primaryColor), this.secondaryTextColor = N(this.secondaryColor), this.tertiaryTextColor = N(this.tertiaryColor), this.mainBkg = "#2a2020", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = A(N("#323D47"), 10), this.border1 = "#ccc", this.border2 = w(255, 255, 255, .25), this.arrowheadColor = N(this.background), this.fontFamily = "arial, sans-serif", this.fontSize = "14px", this.labelBackground = "#181818", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 3, this.strokeWidth = 1, this.noteBkgColor = "#fff5ad", this.noteTextColor = "#333", this.THEME_COLOR_LIMIT = 12, this.fontFamily = "arial, sans-serif", this.fontSize = "14px", this.useGradient = !0, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,0.2))", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal";
	}
	updateColors() {
		if (this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#333"), this.secondaryColor = this.secondaryColor || M(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || M(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || R(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || R(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || R(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || R(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#333", this.secondaryTextColor = this.secondaryTextColor || N(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || N(this.tertiaryColor), this.lineColor = this.lineColor || N(this.background), this.arrowheadColor = this.arrowheadColor || N(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.secondBkg = this.secondBkg === "calculated" ? A(this.mainBkg, 16) : this.secondBkg, this.nodeBorder = this.nodeBorder || this.border1, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || j(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || N(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.sectionBkgColor = this.sectionBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || this.secondaryColor, this.sectionBkgColor2 = this.sectionBkgColor2 || this.primaryColor, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || A(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || this.secondBkg, this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || M(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || M(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || M(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || M(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || M(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || M(this.primaryColor, {
			h: 210,
			l: 150
		}), this.cScale9 = this.cScale9 || M(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || M(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || M(this.primaryColor, { h: 330 }), this.darkMode) for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = j(this["cScale" + e], 75);
		else for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = j(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || N(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || j(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let e = this.darkMode ? -4 : -1;
		for (let t = 0; t < 5; t++) this["surface" + t] = this["surface" + t] || M(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (5 + t * 3)
		}), this["surfacePeer" + t] = this["surfacePeer" + t] || M(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (8 + t * 3)
		});
		this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || this.primaryColor, this.fillType1 = this.fillType1 || this.secondaryColor, this.fillType2 = this.fillType2 || M(this.primaryColor, { h: 64 }), this.fillType3 = this.fillType3 || M(this.secondaryColor, { h: 64 }), this.fillType4 = this.fillType4 || M(this.primaryColor, { h: -64 }), this.fillType5 = this.fillType5 || M(this.secondaryColor, { h: -64 }), this.fillType6 = this.fillType6 || M(this.primaryColor, { h: 128 }), this.fillType7 = this.fillType7 || M(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || M(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || M(this.secondaryColor, { l: -10 }), this.pie6 = this.pie6 || M(this.tertiaryColor, { l: -10 }), this.pie7 = this.pie7 || M(this.primaryColor, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || M(this.primaryColor, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || M(this.primaryColor, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || M(this.primaryColor, {
			h: 60,
			l: -20
		}), this.pie11 = this.pie11 || M(this.primaryColor, {
			h: -60,
			l: -20
		}), this.pie12 = this.pie12 || M(this.primaryColor, {
			h: 120,
			l: -10
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || M(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || M(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || M(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || M(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || M(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || M(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || O(this.quadrant1Fill) ? A(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || "#0b0000", this.git1 = this.git1 || "#4d1037", this.git2 = this.git2 || "#3f5258", this.git3 = this.git3 || "#4f2f1b", this.git4 = this.git4 || "#6e0a0a", this.git5 = this.git5 || "#3b0048", this.git6 = this.git6 || "#995a01", this.git7 = this.git7 || "#154706", this.gitDarkMode = !0, this.gitDarkMode ? (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || N(this.git0), this.gitInv1 = this.gitInv1 || N(this.git1), this.gitInv2 = this.gitInv2 || N(this.git2), this.gitInv3 = this.gitInv3 || N(this.git3), this.gitInv4 = this.gitInv4 || N(this.git4), this.gitInv5 = this.gitInv5 || N(this.git5), this.gitInv6 = this.gitInv6 || N(this.git6), this.gitInv7 = this.gitInv7 || N(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || de, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || fe;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = me(this[t], e[t]);
		});
	}
}, Oe = /* @__PURE__ */ i((e) => {
	let t = new De();
	return t.calculate(e), t;
}, "getThemeVariables"), ke = class {
	static {
		i(this, "Theme");
	}
	constructor() {
		this.background = "#ffffff", this.primaryColor = "#cccccc", this.mainBkg = "#ffffff", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#28253D", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.primaryBorderColor = R("#28253D", this.darkMode), this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.nodeBorder = "#28253D", this.stateBorder = "#28253D", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.tertiaryColor = "#ffffff", this.clusterBkg = "#F9F9FB", this.clusterBorder = "#BDBCCC", this.noteBorderColor = "#FACC15", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.actorBorder = "#28253D", this.filterColor = "#000000";
	}
	updateColors() {
		this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#28253D"), this.secondaryColor = this.secondaryColor || M(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || M(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || R(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || R(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || R(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || R(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#FEF9C3", this.noteTextColor = this.noteTextColor || "#28253D", this.secondaryTextColor = this.secondaryTextColor || N(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || N(this.tertiaryColor), this.lineColor = this.lineColor || N(this.background), this.arrowheadColor = this.arrowheadColor || N(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.noteFontWeight = 600, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || j(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || N(this.lineColor), this.rectBkgColor = this.rectBkgColor || (O(this.background) ? A(this.background, 4) : j(this.background, 4));
		let e = "#ECECFE", t = "#E9E9F1", n = M(e, {
			h: 180,
			l: 5
		});
		this.sectionBkgColor = this.sectionBkgColor || n, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || t, this.sectionBkgColor2 = this.sectionBkgColor2 || e, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || e, this.activeTaskBorderColor = this.activeTaskBorderColor || e, this.activeTaskBkgColor = this.activeTaskBkgColor || A(e, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.compositeTitleBackground = "#F9F9FB", this.altBackground = "#F9F9FB", this.stateEdgeLabelBackground = "#FFFFFF", this.fontWeight = 600, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = this.mainBkg;
		if (this.darkMode) for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = j(this["cScale" + e], 75);
		else for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = j(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || N(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || j(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let r = this.darkMode ? -4 : -1;
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || M(this.mainBkg, {
			h: 180,
			s: -15,
			l: r * (5 + e * 3)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || M(this.mainBkg, {
			h: 180,
			s: -15,
			l: r * (8 + e * 3)
		});
		this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || e, this.fillType1 = this.fillType1 || t, this.fillType2 = this.fillType2 || M(e, { h: 64 }), this.fillType3 = this.fillType3 || M(t, { h: 64 }), this.fillType4 = this.fillType4 || M(e, { h: -64 }), this.fillType5 = this.fillType5 || M(t, { h: -64 }), this.fillType6 = this.fillType6 || M(e, { h: 128 }), this.fillType7 = this.fillType7 || M(t, { h: 128 }), this.pie1 = this.pie1 || e, this.pie2 = this.pie2 || t, this.pie3 = this.pie3 || n, this.pie4 = this.pie4 || M(e, { l: -10 }), this.pie5 = this.pie5 || M(t, { l: -10 }), this.pie6 = this.pie6 || M(n, { l: -10 }), this.pie7 = this.pie7 || M(e, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || M(e, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || M(e, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || M(e, {
			h: 60,
			l: -20
		}), this.pie11 = this.pie11 || M(e, {
			h: -60,
			l: -20
		}), this.pie12 = this.pie12 || M(e, {
			h: 120,
			l: -10
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || e, this.quadrant2Fill = this.quadrant2Fill || M(e, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || M(e, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || M(e, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || M(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || M(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || M(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || O(this.quadrant1Fill) ? A(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
		}, this.requirementBackground = this.requirementBackground || e, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.requirementEdgeLabelBackground = "#FFFFFF", this.git0 = this.git0 || e, this.git1 = this.git1 || t, this.git2 = this.git2 || n, this.git3 = this.git3 || M(e, { h: -30 }), this.git4 = this.git4 || M(e, { h: -60 }), this.git5 = this.git5 || M(e, { h: -90 }), this.git6 = this.git6 || M(e, { h: 60 }), this.git7 = this.git7 || M(e, { h: 120 }), this.darkMode ? (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || N(this.git0), this.gitInv1 = this.gitInv1 || N(this.git1), this.gitInv2 = this.gitInv2 || N(this.git2), this.gitInv3 = this.gitInv3 || N(this.git3), this.gitInv4 = this.gitInv4 || N(this.git4), this.gitInv5 = this.gitInv5 || N(this.git5), this.gitInv6 = this.gitInv6 || N(this.git6), this.gitInv7 = this.gitInv7 || N(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.erEdgeLabelBackground = "#FFFFFF", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || de, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || fe;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = me(this[t], e[t]);
		});
	}
}, Ae = /* @__PURE__ */ i((e) => {
	let t = new ke();
	return t.calculate(e), t;
}, "getThemeVariables"), je = class {
	static {
		i(this, "Theme");
	}
	constructor() {
		this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = A(this.primaryColor, 16), this.tertiaryColor = M(this.primaryColor, { h: -160 }), this.primaryBorderColor = N(this.background), this.secondaryBorderColor = R(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = R(this.tertiaryColor, this.darkMode), this.primaryTextColor = N(this.primaryColor), this.secondaryTextColor = N(this.secondaryColor), this.tertiaryTextColor = N(this.tertiaryColor), this.mainBkg = "#111113", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = A(N("#323D47"), 10), this.border1 = "#ccc", this.border2 = w(255, 255, 255, .25), this.arrowheadColor = N(this.background), this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.labelBackground = "#111113", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.noteBkgColor = this.noteBkgColor ?? "#FEF9C3", this.noteTextColor = this.noteTextColor ?? "#28253D", this.THEME_COLOR_LIMIT = 12, this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.nodeBorder = "#FFFFFF", this.stateBorder = "#FFFFFF", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.clusterBkg = "#1E1A2E", this.clusterBorder = "#BDBCCC", this.noteBorderColor = "#FACC15", this.noteFontWeight = 600, this.filterColor = "#FFFFFF";
	}
	updateColors() {
		if (this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#FFFFFF"), this.secondaryColor = this.secondaryColor || M(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || M(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || R(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || R(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || R(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || R(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#FFFFFF", this.secondaryTextColor = this.secondaryTextColor || N(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || N(this.tertiaryColor), this.lineColor = this.lineColor || N(this.background), this.arrowheadColor = this.arrowheadColor || N(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.secondBkg = this.secondBkg === "calculated" ? A(this.mainBkg, 16) : this.secondBkg, this.nodeBorder = this.nodeBorder || this.border1, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = "#FFFFFF", this.signalColor = "#FFFFFF", this.labelBoxBorderColor = "#BDBCCC", this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || j(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || N(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.sectionBkgColor = this.sectionBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || this.secondaryColor, this.sectionBkgColor2 = this.sectionBkgColor2 || this.primaryColor, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || A(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || this.secondBkg, this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.compositeBackground = "#16141F", this.altBackground = "#16141F", this.compositeTitleBackground = "#16141F", this.stateEdgeLabelBackground = "#16141F", this.fontWeight = 600, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || M(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || M(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || M(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || M(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || M(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || M(this.primaryColor, {
			h: 210,
			l: 150
		}), this.cScale9 = this.cScale9 || M(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || M(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || M(this.primaryColor, { h: 330 }), this.darkMode) for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = j(this["cScale" + e], 75);
		else for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = j(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || N(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || j(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let e = this.darkMode ? -4 : -1;
		for (let t = 0; t < 5; t++) this["surface" + t] = this["surface" + t] || M(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (5 + t * 3)
		}), this["surfacePeer" + t] = this["surfacePeer" + t] || M(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (8 + t * 3)
		});
		this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || this.primaryColor, this.fillType1 = this.fillType1 || this.secondaryColor, this.fillType2 = this.fillType2 || M(this.primaryColor, { h: 64 }), this.fillType3 = this.fillType3 || M(this.secondaryColor, { h: 64 }), this.fillType4 = this.fillType4 || M(this.primaryColor, { h: -64 }), this.fillType5 = this.fillType5 || M(this.secondaryColor, { h: -64 }), this.fillType6 = this.fillType6 || M(this.primaryColor, { h: 128 }), this.fillType7 = this.fillType7 || M(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || M(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || M(this.secondaryColor, { l: -10 }), this.pie6 = this.pie6 || M(this.tertiaryColor, { l: -10 }), this.pie7 = this.pie7 || M(this.primaryColor, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || M(this.primaryColor, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || M(this.primaryColor, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || M(this.primaryColor, {
			h: 60,
			l: -20
		}), this.pie11 = this.pie11 || M(this.primaryColor, {
			h: -60,
			l: -20
		}), this.pie12 = this.pie12 || M(this.primaryColor, {
			h: 120,
			l: -10
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || M(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || M(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || M(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || M(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || M(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || M(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || O(this.quadrant1Fill) ? A(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.requirementEdgeLabelBackground = "#16141F", this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || M(this.primaryColor, { h: -30 }), this.git4 = this.git4 || M(this.primaryColor, { h: -60 }), this.git5 = this.git5 || M(this.primaryColor, { h: -90 }), this.git6 = this.git6 || M(this.primaryColor, { h: 60 }), this.git7 = this.git7 || M(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || N(this.git0), this.gitInv1 = this.gitInv1 || N(this.git1), this.gitInv2 = this.gitInv2 || N(this.git2), this.gitInv3 = this.gitInv3 || N(this.git3), this.gitInv4 = this.gitInv4 || N(this.git4), this.gitInv5 = this.gitInv5 || N(this.git5), this.gitInv6 = this.gitInv6 || N(this.git6), this.gitInv7 = this.gitInv7 || N(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.erEdgeLabelBackground = "#16141F", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || de, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || fe;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = me(this[t], e[t]);
		});
	}
}, Me = /* @__PURE__ */ i((e) => {
	let t = new je();
	return t.calculate(e), t;
}, "getThemeVariables"), Ne = class {
	static {
		i(this, "Theme");
	}
	constructor() {
		this.background = "#ffffff", this.primaryColor = "#cccccc", this.mainBkg = "#ffffff", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#28253D", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.primaryBorderColor = R("#28253D", this.darkMode), this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.nodeBorder = "#28253D", this.stateBorder = "#28253D", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.tertiaryColor = "#ffffff", this.clusterBkg = "#F9F9FB", this.clusterBorder = "#BDBCCC", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.actorBorder = "#28253D", this.noteBorderColor = "#FACC15", this.noteFontWeight = 600, this.borderColorArray = [
			"#E879F9",
			"#2DD4BF",
			"#FB923C",
			"#22D3EE",
			"#4ADE80",
			"#A78BFA",
			"#F87171",
			"#FACC15",
			"#818CF8",
			"#A3E635 ",
			"#38BDF8",
			"#FB7185"
		], this.bkgColorArray = [
			"#FDF4FF",
			"#F0FDFA",
			"#FFF7ED",
			"#ECFEFF",
			"#F0FDF4",
			"#F5F3FF",
			"#FEF2F2",
			"#FEFCE8",
			"#EEF2FF",
			"#F7FEE7",
			"#F0F9FF",
			"#FFF1F2"
		], this.usecaseActorBorder = "#A78BFA", this.usecaseActorBkg = "#F5F3FF", this.usecaseBorder = "#2DD4BF", this.usecaseBkg = "#F0FDFA", this.usecaseBoundaryBorder = "#BDBCCC", this.usecaseBoundaryBkg = "#FAFAFC", this.usecaseIncludeLine = "#38BDF8", this.usecaseExtendLine = "#FB923C", this.filterColor = "#000000";
	}
	updateColors() {
		this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#28253D"), this.secondaryColor = this.secondaryColor || M(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || M(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || R(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || R(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || R(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || R(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#28253D", this.secondaryTextColor = this.secondaryTextColor || N(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || N(this.tertiaryColor), this.lineColor = this.lineColor || N(this.background), this.arrowheadColor = this.arrowheadColor || N(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || j(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || N(this.lineColor), this.rectBkgColor = this.rectBkgColor || (O(this.background) ? A(this.background, 4) : j(this.background, 4));
		let e = "#ECECFE", t = M(e, {
			h: 180,
			l: 5
		});
		this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || e, this.activeTaskBorderColor = this.activeTaskBorderColor || e, this.activeTaskBkgColor = this.activeTaskBkgColor || A(e, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateEdgeLabelBackground = this.stateEdgeLabelBackground || "#FFFFFF", this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#F9F9FB", this.compositeTitleBackground = this.compositeTitleBackground || "#F9F9FB", this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || "#f4a8ff", this.cScale1 = this.cScale1 || "#46ecd5", this.cScale2 = this.cScale2 || "#ffb86a", this.cScale3 = this.cScale3 || "#dab2ff", this.cScale4 = this.cScale4 || "#7bf1a8", this.cScale5 = this.cScale5 || "#c4b4ff", this.cScale6 = this.cScale6 || "#ffa2a2", this.cScale7 = this.cScale7 || "#ffdf20", this.cScale8 = this.cScale8 || "#a3b3ff", this.cScale9 = this.cScale9 || "#bbf451", this.cScale10 = this.cScale10 || "#74d4ff", this.cScale11 = this.cScale11 || "#ffa1ad", this.sectionBkgColor = this.sectionBkgColor || this.cScale0, this.sectionBkgColor2 = this.sectionBkgColor2 || this.cScale1, this.altSectionBkgColor = this.altSectionBkgColor || "white";
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || N(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || j(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let n = this.darkMode ? -4 : -1;
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || M(this.mainBkg, {
			h: 180,
			s: -15,
			l: n * (5 + e * 3)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || M(this.mainBkg, {
			h: 180,
			s: -15,
			l: n * (8 + e * 3)
		});
		this.classText = this.classText || this.textColor;
		for (let e = 0; e < 8; e++) this["fillType" + e] = this["fillType" + e] || this.bkgColorArray[e];
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["pie" + (e + 1)] = this["pie" + (e + 1)] || this["cScale" + e];
		this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7";
		for (let e = 0; e < 8; e++) this["venn" + (e + 1)] = this["venn" + (e + 1)] ?? this.borderColorArray[e % this.borderColorArray.length];
		this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || e, this.quadrant2Fill = this.quadrant2Fill || M(e, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || M(e, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || M(e, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || M(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || M(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || M(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || O(this.quadrant1Fill) ? A(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
		}, this.requirementBackground = this.requirementBackground || e, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.requirementEdgeLabelBackground = "#FFFFFF", this.git0 = this.git0 || e, this.git1 = this.git1 || "#E9E9F1", this.git2 = this.git2 || t, this.git3 = this.git3 || M(e, { h: -30 }), this.git4 = this.git4 || M(e, { h: -60 }), this.git5 = this.git5 || M(e, { h: -90 }), this.git6 = this.git6 || M(e, { h: 60 }), this.git7 = this.git7 || M(e, { h: 120 }), this.darkMode ? (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || N(this.git0), this.gitInv1 = this.gitInv1 || N(this.git1), this.gitInv2 = this.gitInv2 || N(this.git2), this.gitInv3 = this.gitInv3 || N(this.git3), this.gitInv4 = this.gitInv4 || N(this.git4), this.gitInv5 = this.gitInv5 || N(this.git5), this.gitInv6 = this.gitInv6 || N(this.git6), this.gitInv7 = this.gitInv7 || N(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.fontWeight = 600, this.erEdgeLabelBackground = "#FFFFFF", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || de, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || fe;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = me(this[t], e[t]);
		});
	}
}, Pe = /* @__PURE__ */ i((e) => {
	let t = new Ne();
	return t.calculate(e), t;
}, "getThemeVariables"), Fe = class {
	static {
		i(this, "Theme");
	}
	constructor() {
		this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = A(this.primaryColor, 16), this.tertiaryColor = M(this.primaryColor, { h: -160 }), this.primaryBorderColor = N(this.background), this.secondaryBorderColor = R(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = R(this.tertiaryColor, this.darkMode), this.primaryTextColor = N(this.primaryColor), this.secondaryTextColor = N(this.secondaryColor), this.tertiaryTextColor = N(this.tertiaryColor), this.mainBkg = "#111113", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = A(N("#323D47"), 10), this.border1 = "#ccc", this.border2 = w(255, 255, 255, .25), this.arrowheadColor = N(this.background), this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.labelBackground = "#111113", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.noteBkgColor = this.noteBkgColor ?? "#FEF9C3", this.noteTextColor = this.noteTextColor ?? "#28253D", this.THEME_COLOR_LIMIT = 12, this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.nodeBorder = "#FFFFFF", this.stateBorder = "#FFFFFF", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.clusterBkg = "#1E1A2E", this.clusterBorder = "#BDBCCC", this.noteBorderColor = "#FACC15", this.noteFontWeight = 600, this.borderColorArray = [
			"#E879F9",
			"#2DD4BF",
			"#FB923C",
			"#22D3EE",
			"#4ADE80",
			"#A78BFA",
			"#F87171",
			"#FACC15",
			"#818CF8",
			"#A3E635 ",
			"#38BDF8",
			"#FB7185"
		], this.bkgColorArray = [], this.usecaseActorBorder = "#A78BFA", this.usecaseBorder = "#2DD4BF", this.usecaseBoundaryBorder = "#BDBCCC", this.usecaseIncludeLine = "#38BDF8", this.usecaseExtendLine = "#FB923C", this.filterColor = "#FFFFFF";
	}
	updateColors() {
		this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#FFFFFF"), this.secondaryColor = this.secondaryColor || M(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || M(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || R(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || R(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || R(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || R(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#FFFFFF", this.secondaryTextColor = this.secondaryTextColor || N(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || N(this.tertiaryColor), this.lineColor = this.lineColor || N(this.background), this.arrowheadColor = this.arrowheadColor || N(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.secondBkg = this.secondBkg === "calculated" ? A(this.mainBkg, 16) : this.secondBkg, this.nodeBorder = this.nodeBorder || this.border1, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = "#FFFFFF", this.signalColor = "#FFFFFF", this.labelBoxBorderColor = "#BDBCCC", this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || j(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || N(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.rootLabelColor = "#FFFFFF", this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || A(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || this.secondBkg, this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateEdgeLabelBackground = this.stateEdgeLabelBackground || "#16141F", this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || "#16141F", this.altBackground = this.altBackground || "#16141F", this.compositeTitleBackground = this.compositeTitleBackground || "#16141F", this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || "#f4a8ff", this.cScale1 = this.cScale1 || "#46ecd5", this.cScale2 = this.cScale2 || "#ffb86a", this.cScale3 = this.cScale3 || "#dab2ff", this.cScale4 = this.cScale4 || "#7bf1a8", this.cScale5 = this.cScale5 || "#c4b4ff", this.cScale6 = this.cScale6 || "#ffa2a2", this.cScale7 = this.cScale7 || "#ffdf20", this.cScale8 = this.cScale8 || "#a3b3ff", this.cScale9 = this.cScale9 || "#bbf451", this.cScale10 = this.cScale10 || "#74d4ff", this.cScale11 = this.cScale11 || "#ffa1ad", this.sectionBkgColor = this.sectionBkgColor || this.cScale0, this.sectionBkgColor2 = this.sectionBkgColor2 || this.cScale1, this.altSectionBkgColor = this.altSectionBkgColor || this.background;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || N(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || j(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = j(this["cScale" + e], 75);
		let e = this.darkMode ? -4 : -1;
		for (let t = 0; t < 5; t++) this["surface" + t] = this["surface" + t] || M(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (5 + t * 3)
		}), this["surfacePeer" + t] = this["surfacePeer" + t] || M(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (8 + t * 3)
		});
		this.classText = this.classText || this.textColor, [
			"#701a75",
			"#134e4a",
			"#7c2d12",
			"#581c87",
			"#14532d",
			"#4c1d95",
			"#7f1d1d",
			"#713f12"
		].forEach((e, t) => {
			this["fillType" + t] = this["fillType" + t] || e;
		});
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["pie" + (e + 1)] = this["pie" + (e + 1)] || this["cScale" + e];
		this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || "#28253D", this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7";
		for (let e = 0; e < 8; e++) this["venn" + (e + 1)] = this["venn" + (e + 1)] ?? this.borderColorArray[e % this.borderColorArray.length];
		this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || M(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || M(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || M(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || M(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || M(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || M(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || O(this.quadrant1Fill) ? A(this.quadrant1Fill) : j(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
			backgroundColor: this.xyChart?.backgroundColor || this.background,
			titleColor: this.xyChart?.titleColor || this.primaryTextColor,
			legendTextColor: this.xyChart?.legendTextColor || this.primaryTextColor,
			xAxisTitleColor: this.xyChart?.xAxisTitleColor || this.primaryTextColor,
			xAxisLabelColor: this.xyChart?.xAxisLabelColor || this.primaryTextColor,
			xAxisTickColor: this.xyChart?.xAxisTickColor || this.primaryTextColor,
			xAxisLineColor: this.xyChart?.xAxisLineColor || this.primaryTextColor,
			yAxisTitleColor: this.xyChart?.yAxisTitleColor || this.primaryTextColor,
			yAxisLabelColor: this.xyChart?.yAxisLabelColor || this.primaryTextColor,
			yAxisTickColor: this.xyChart?.yAxisTickColor || this.primaryTextColor,
			yAxisLineColor: this.xyChart?.yAxisLineColor || this.primaryTextColor,
			plotColorPalette: this.xyChart?.plotColorPalette || "#FFF4DD,#FFD8B1,#FFA07A,#ECEFF1,#D6DBDF,#C3E0A8,#FFB6A4,#FFD74D,#738FA7,#FFFFF0"
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? j(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.requirementEdgeLabelBackground = "#16141F", this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || M(this.primaryColor, { h: -30 }), this.git4 = this.git4 || M(this.primaryColor, { h: -60 }), this.git5 = this.git5 || M(this.primaryColor, { h: -90 }), this.git6 = this.git6 || M(this.primaryColor, { h: 60 }), this.git7 = this.git7 || M(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)) : (this.git0 = j(this.git0, 25), this.git1 = j(this.git1, 25), this.git2 = j(this.git2, 25), this.git3 = j(this.git3, 25), this.git4 = j(this.git4, 25), this.git5 = j(this.git5, 25), this.git6 = j(this.git6, 25), this.git7 = j(this.git7, 25)), this.gitInv0 = this.gitInv0 || N(this.git0), this.gitInv1 = this.gitInv1 || N(this.git1), this.gitInv2 = this.gitInv2 || N(this.git2), this.gitInv3 = this.gitInv3 || N(this.git3), this.gitInv4 = this.gitInv4 || N(this.git4), this.gitInv5 = this.gitInv5 || N(this.git5), this.gitInv6 = this.gitInv6 || N(this.git6), this.gitInv7 = this.gitInv7 || N(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.fontWeight = 600, this.erEdgeLabelBackground = "#16141F", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || de, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || fe;
	}
	calculate(e) {
		if (typeof e != "object") {
			this.updateColors();
			return;
		}
		let t = Object.keys(e);
		t.forEach((t) => {
			this[t] = e[t];
		}), this.updateColors(), t.forEach((t) => {
			this[t] = me(this[t], e[t]);
		});
	}
}, Ie = {
	base: { getThemeVariables: ge },
	dark: { getThemeVariables: ve },
	default: { getThemeVariables: be },
	forest: { getThemeVariables: Se },
	neutral: { getThemeVariables: we },
	neo: { getThemeVariables: Ee },
	"neo-dark": { getThemeVariables: Oe },
	redux: { getThemeVariables: Ae },
	"redux-dark": { getThemeVariables: Me },
	"redux-color": { getThemeVariables: Pe },
	"redux-dark-color": { getThemeVariables: /* @__PURE__ */ i((e) => {
		let t = new Fe();
		return t.calculate(e), t;
	}, "getThemeVariables") }
}, Le = {
	flowchart: {
		useMaxWidth: !0,
		theme: "redux-color",
		look: "neo",
		titleTopMargin: 25,
		subGraphTitleMargin: {
			top: 0,
			bottom: 0
		},
		diagramPadding: 8,
		htmlLabels: null,
		nodeSpacing: 50,
		rankSpacing: 50,
		curve: "basis",
		padding: 15,
		wrappingWidth: 120,
		minNodeWidth: 120,
		stepDuration: 1,
		stepNumbers: !1,
		inheritDir: !1
	},
	swimlane: {
		useMaxWidth: !0,
		theme: "redux-color",
		look: "neo",
		layout: "swimlane",
		lineHops: "arc",
		ignoreCrossLaneEdges: !0,
		optimizeRanksByCrossings: !0,
		automaticLaneOrdering: !1
	},
	agentflow: {
		useMaxWidth: !0,
		theme: "redux-color",
		look: "neo",
		titleTopMargin: 25,
		diagramPadding: 8,
		nodeSpacing: 50,
		rankSpacing: 50,
		wrappingWidth: 120,
		minNodeWidth: 120
	},
	sequence: {
		useMaxWidth: !0,
		theme: "redux-color",
		look: "neo",
		hideUnusedParticipants: !1,
		activationWidth: 10,
		diagramMarginX: 50,
		diagramMarginY: 10,
		actorMargin: 50,
		width: 150,
		height: 65,
		boxMargin: 10,
		boxTextMargin: 5,
		noteMargin: 10,
		messageMargin: 35,
		messageAlign: "center",
		mirrorActors: !0,
		forceMenus: !1,
		bottomMarginAdj: 1,
		rightAngles: !1,
		showSequenceNumbers: !1,
		actorFontSize: 14,
		actorFontFamily: "\"Open Sans\", sans-serif",
		actorFontWeight: 400,
		noteFontSize: 14,
		noteFontFamily: "\"trebuchet ms\", verdana, arial, sans-serif",
		noteFontWeight: 400,
		noteAlign: "center",
		messageFontSize: 16,
		messageFontFamily: "\"trebuchet ms\", verdana, arial, sans-serif",
		messageFontWeight: 400,
		wrap: !1,
		wrapPadding: 10,
		labelBoxWidth: 50,
		labelBoxHeight: 20
	},
	gantt: {
		useMaxWidth: !0,
		titleTopMargin: 25,
		barHeight: 20,
		barGap: 4,
		topPadding: 50,
		rightPadding: 75,
		leftPadding: 75,
		gridLineStartPadding: 35,
		fontSize: 11,
		sectionFontSize: 11,
		numberSectionStyles: 4,
		axisFormat: "%Y-%m-%d",
		topAxis: !1,
		displayMode: "",
		weekday: "sunday"
	},
	journey: {
		useMaxWidth: !0,
		diagramMarginX: 50,
		diagramMarginY: 10,
		leftMargin: 150,
		maxLabelWidth: 360,
		width: 150,
		height: 50,
		boxMargin: 10,
		boxTextMargin: 5,
		noteMargin: 10,
		messageMargin: 35,
		messageAlign: "center",
		bottomMarginAdj: 1,
		rightAngles: !1,
		taskFontSize: 14,
		taskFontFamily: "\"Open Sans\", sans-serif",
		taskMargin: 50,
		activationWidth: 10,
		textPlacement: "fo",
		actorColours: [
			"#8FBC8F",
			"#7CFC00",
			"#00FFFF",
			"#20B2AA",
			"#B0E0E6",
			"#FFFFE0"
		],
		sectionFills: [
			"#191970",
			"#8B008B",
			"#4B0082",
			"#2F4F4F",
			"#800000",
			"#8B4513",
			"#00008B"
		],
		sectionColours: ["#fff"],
		titleColor: "",
		titleFontFamily: "\"trebuchet ms\", verdana, arial, sans-serif",
		titleFontSize: "4ex"
	},
	class: {
		useMaxWidth: !0,
		theme: "redux-color",
		look: "neo",
		titleTopMargin: 25,
		arrowMarkerAbsolute: !1,
		dividerMargin: 10,
		padding: 5,
		textHeight: 10,
		htmlLabels: !1,
		hideEmptyMembersBox: !1,
		hierarchicalNamespaces: !0
	},
	state: {
		useMaxWidth: !0,
		theme: "redux-color",
		look: "neo",
		layout: "elk",
		wrappingWidth: 120,
		minNodeWidth: 120,
		titleTopMargin: 25,
		dividerMargin: 10,
		sizeUnit: 5,
		padding: 8,
		textHeight: 10,
		titleShift: -15,
		noteMargin: 10,
		forkWidth: 70,
		forkHeight: 7,
		miniPadding: 2,
		fontSizeFactor: 5.02,
		fontSize: 24,
		labelHeight: 16,
		edgeLengthFactor: "20",
		compositTitleSize: 35,
		radius: 5
	},
	er: {
		useMaxWidth: !0,
		theme: "redux-color",
		look: "neo",
		titleTopMargin: 25,
		diagramPadding: 20,
		layoutDirection: "TB",
		minEntityWidth: 100,
		minEntityHeight: 75,
		entityPadding: 15,
		nodeSpacing: 140,
		rankSpacing: 80,
		stroke: "gray",
		fill: "honeydew",
		fontSize: 12
	},
	pie: {
		useMaxWidth: !0,
		textPosition: .75,
		donutHole: 0,
		legendPosition: "right",
		highlightSlice: ""
	},
	quadrantChart: {
		useMaxWidth: !0,
		chartWidth: 500,
		chartHeight: 500,
		titleFontSize: 20,
		titlePadding: 10,
		quadrantPadding: 5,
		xAxisLabelPadding: 5,
		yAxisLabelPadding: 5,
		xAxisLabelFontSize: 16,
		yAxisLabelFontSize: 16,
		quadrantLabelFontSize: 16,
		quadrantTextTopPadding: 5,
		pointTextPadding: 5,
		pointLabelFontSize: 12,
		pointRadius: 5,
		xAxisPosition: "top",
		yAxisPosition: "left",
		quadrantInternalBorderStrokeWidth: 1,
		quadrantExternalBorderStrokeWidth: 2
	},
	xyChart: {
		useMaxWidth: !0,
		width: 700,
		height: 500,
		titleFontSize: 20,
		titlePadding: 10,
		showDataLabel: !1,
		showDataLabelOutsideBar: !1,
		showTitle: !0,
		showLegend: !0,
		legendFontSize: 14,
		legendPadding: 10,
		xAxis: {
			$ref: "#/$defs/XYChartAxisConfig",
			showLabel: !0,
			labelFontSize: 14,
			labelPadding: 5,
			showTitle: !0,
			titleFontSize: 16,
			titlePadding: 5,
			showTick: !0,
			tickLength: 5,
			tickWidth: 2,
			showAxisLine: !0,
			axisLineWidth: 2,
			labelRotation: 0
		},
		yAxis: {
			$ref: "#/$defs/XYChartAxisConfig",
			showLabel: !0,
			labelFontSize: 14,
			labelPadding: 5,
			showTitle: !0,
			titleFontSize: 16,
			titlePadding: 5,
			showTick: !0,
			tickLength: 5,
			tickWidth: 2,
			showAxisLine: !0,
			axisLineWidth: 2,
			labelRotation: 0
		},
		chartOrientation: "vertical",
		plotReservedSpacePercent: 50
	},
	requirement: {
		useMaxWidth: !0,
		theme: "redux-color",
		look: "neo",
		rect_fill: "#f9f9f9",
		text_color: "#333",
		rect_border_size: "0.5px",
		rect_border_color: "#bbb",
		rect_min_width: 200,
		rect_min_height: 200,
		fontSize: 14,
		rect_padding: 10,
		line_height: 20
	},
	mindmap: {
		useMaxWidth: !0,
		colorBy: "branch",
		padding: 10,
		maxNodeWidth: 200,
		layoutAlgorithm: "cose-bilkent"
	},
	ishikawa: {
		useMaxWidth: !0,
		diagramPadding: 20
	},
	kanban: {
		useMaxWidth: !0,
		padding: 8,
		sectionWidth: 200,
		ticketBaseUrl: ""
	},
	timeline: {
		useMaxWidth: !0,
		diagramMarginX: 50,
		diagramMarginY: 10,
		leftMargin: 150,
		width: 150,
		height: 50,
		boxMargin: 10,
		boxTextMargin: 5,
		noteMargin: 10,
		messageMargin: 35,
		messageAlign: "center",
		bottomMarginAdj: 1,
		rightAngles: !1,
		taskFontSize: 14,
		taskFontFamily: "\"Open Sans\", sans-serif",
		taskMargin: 50,
		activationWidth: 10,
		textPlacement: "fo",
		actorColours: [
			"#8FBC8F",
			"#7CFC00",
			"#00FFFF",
			"#20B2AA",
			"#B0E0E6",
			"#FFFFE0"
		],
		sectionFills: [
			"#191970",
			"#8B008B",
			"#4B0082",
			"#2F4F4F",
			"#800000",
			"#8B4513",
			"#00008B"
		],
		sectionColours: ["#fff"],
		disableMulticolor: !1
	},
	gitGraph: {
		useMaxWidth: !0,
		titleTopMargin: 25,
		diagramPadding: 8,
		nodeLabel: {
			width: 75,
			height: 100,
			x: -25,
			y: 0
		},
		mainBranchName: "main",
		mainBranchOrder: 0,
		showCommitLabel: !0,
		showBranches: !0,
		rotateCommitLabel: !0,
		parallelCommits: !1,
		arrowMarkerAbsolute: !1
	},
	c4: {
		useMaxWidth: !0,
		diagramMarginX: 50,
		diagramMarginY: 10,
		c4ShapeMargin: 50,
		c4ShapePadding: 20,
		width: 216,
		height: 60,
		boxMargin: 10,
		c4ShapeInRow: 4,
		nextLinePaddingX: 0,
		c4BoundaryInRow: 2,
		personFontSize: 14,
		personFontFamily: "\"Open Sans\", sans-serif",
		personFontWeight: "normal",
		external_personFontSize: 14,
		external_personFontFamily: "\"Open Sans\", sans-serif",
		external_personFontWeight: "normal",
		systemFontSize: 14,
		systemFontFamily: "\"Open Sans\", sans-serif",
		systemFontWeight: "normal",
		external_systemFontSize: 14,
		external_systemFontFamily: "\"Open Sans\", sans-serif",
		external_systemFontWeight: "normal",
		system_dbFontSize: 14,
		system_dbFontFamily: "\"Open Sans\", sans-serif",
		system_dbFontWeight: "normal",
		external_system_dbFontSize: 14,
		external_system_dbFontFamily: "\"Open Sans\", sans-serif",
		external_system_dbFontWeight: "normal",
		system_queueFontSize: 14,
		system_queueFontFamily: "\"Open Sans\", sans-serif",
		system_queueFontWeight: "normal",
		external_system_queueFontSize: 14,
		external_system_queueFontFamily: "\"Open Sans\", sans-serif",
		external_system_queueFontWeight: "normal",
		boundaryFontSize: 14,
		boundaryFontFamily: "\"Open Sans\", sans-serif",
		boundaryFontWeight: "normal",
		messageFontSize: 12,
		messageFontFamily: "\"Open Sans\", sans-serif",
		messageFontWeight: "normal",
		containerFontSize: 14,
		containerFontFamily: "\"Open Sans\", sans-serif",
		containerFontWeight: "normal",
		external_containerFontSize: 14,
		external_containerFontFamily: "\"Open Sans\", sans-serif",
		external_containerFontWeight: "normal",
		container_dbFontSize: 14,
		container_dbFontFamily: "\"Open Sans\", sans-serif",
		container_dbFontWeight: "normal",
		external_container_dbFontSize: 14,
		external_container_dbFontFamily: "\"Open Sans\", sans-serif",
		external_container_dbFontWeight: "normal",
		container_queueFontSize: 14,
		container_queueFontFamily: "\"Open Sans\", sans-serif",
		container_queueFontWeight: "normal",
		external_container_queueFontSize: 14,
		external_container_queueFontFamily: "\"Open Sans\", sans-serif",
		external_container_queueFontWeight: "normal",
		componentFontSize: 14,
		componentFontFamily: "\"Open Sans\", sans-serif",
		componentFontWeight: "normal",
		external_componentFontSize: 14,
		external_componentFontFamily: "\"Open Sans\", sans-serif",
		external_componentFontWeight: "normal",
		component_dbFontSize: 14,
		component_dbFontFamily: "\"Open Sans\", sans-serif",
		component_dbFontWeight: "normal",
		external_component_dbFontSize: 14,
		external_component_dbFontFamily: "\"Open Sans\", sans-serif",
		external_component_dbFontWeight: "normal",
		component_queueFontSize: 14,
		component_queueFontFamily: "\"Open Sans\", sans-serif",
		component_queueFontWeight: "normal",
		external_component_queueFontSize: 14,
		external_component_queueFontFamily: "\"Open Sans\", sans-serif",
		external_component_queueFontWeight: "normal",
		wrap: !0,
		wrapPadding: 10,
		person_bg_color: "#08427B",
		person_border_color: "#073B6F",
		external_person_bg_color: "#686868",
		external_person_border_color: "#8A8A8A",
		system_bg_color: "#1168BD",
		system_border_color: "#3C7FC0",
		system_db_bg_color: "#1168BD",
		system_db_border_color: "#3C7FC0",
		system_queue_bg_color: "#1168BD",
		system_queue_border_color: "#3C7FC0",
		external_system_bg_color: "#999999",
		external_system_border_color: "#8A8A8A",
		external_system_db_bg_color: "#999999",
		external_system_db_border_color: "#8A8A8A",
		external_system_queue_bg_color: "#999999",
		external_system_queue_border_color: "#8A8A8A",
		container_bg_color: "#438DD5",
		container_border_color: "#3C7FC0",
		container_db_bg_color: "#438DD5",
		container_db_border_color: "#3C7FC0",
		container_queue_bg_color: "#438DD5",
		container_queue_border_color: "#3C7FC0",
		external_container_bg_color: "#B3B3B3",
		external_container_border_color: "#A6A6A6",
		external_container_db_bg_color: "#B3B3B3",
		external_container_db_border_color: "#A6A6A6",
		external_container_queue_bg_color: "#B3B3B3",
		external_container_queue_border_color: "#A6A6A6",
		component_bg_color: "#85BBF0",
		component_border_color: "#78A8D8",
		component_db_bg_color: "#85BBF0",
		component_db_border_color: "#78A8D8",
		component_queue_bg_color: "#85BBF0",
		component_queue_border_color: "#78A8D8",
		external_component_bg_color: "#CCCCCC",
		external_component_border_color: "#BFBFBF",
		external_component_db_bg_color: "#CCCCCC",
		external_component_db_border_color: "#BFBFBF",
		external_component_queue_bg_color: "#CCCCCC",
		external_component_queue_border_color: "#BFBFBF"
	},
	sankey: {
		useMaxWidth: !0,
		width: 600,
		height: 400,
		linkColor: "gradient",
		nodeAlignment: "justify",
		showValues: !0,
		prefix: "",
		suffix: "",
		nodeWidth: 10,
		nodePadding: 12,
		labelStyle: "legacy"
	},
	block: {
		useMaxWidth: !0,
		padding: 8
	},
	packet: {
		useMaxWidth: !0,
		rowHeight: 32,
		bitWidth: 32,
		bitsPerRow: 32,
		showBits: !0,
		bitOrder: "ascending",
		paddingX: 5,
		paddingY: 5
	},
	treeView: {
		useMaxWidth: !0,
		rowIndent: 10,
		paddingX: 5,
		paddingY: 5,
		lineThickness: 1,
		showIcons: !1,
		defaultIconPack: "",
		filenameIcons: {},
		extensionIcons: {}
	},
	architecture: {
		useMaxWidth: !0,
		padding: 40,
		iconSize: 80,
		fontSize: 16,
		randomize: !1,
		nodeSeparation: 75,
		idealEdgeLengthMultiplier: 1.5,
		edgeElasticity: .45,
		numIter: 2500,
		seed: 1
	},
	eventmodeling: {
		useMaxWidth: !0,
		padding: 30,
		rowHeight: 32
	},
	radar: {
		useMaxWidth: !0,
		width: 600,
		height: 600,
		marginTop: 50,
		marginRight: 50,
		marginBottom: 50,
		marginLeft: 50,
		axisScaleFactor: 1,
		axisLabelFactor: 1.05,
		curveTension: .17
	},
	usecase: {
		useMaxWidth: !0,
		theme: "redux-color",
		look: "neo",
		wrappingWidth: 120,
		minNodeWidth: 120,
		actorFontSize: 14,
		actorFontFamily: "\"Open Sans\", sans-serif",
		actorFontWeight: "normal",
		usecaseFontSize: 12,
		usecaseFontFamily: "\"Open Sans\", sans-serif",
		usecaseFontWeight: "normal",
		nodeSpacing: 50,
		rankSpacing: 50,
		diagramPadding: 20,
		colorScheme: "role"
	},
	venn: {
		useMaxWidth: !0,
		theme: "redux-color",
		look: "neo",
		width: 800,
		height: 450,
		padding: 8,
		useDebugLayout: !1
	},
	cynefin: {
		useMaxWidth: !0,
		width: 800,
		height: 600,
		padding: 40,
		showDomainDescriptions: !0,
		boundaryAmplitude: 8,
		seed: 0
	},
	theme: "default",
	look: "classic",
	handDrawnSeed: 0,
	layout: "elk",
	maxTextSize: 5e4,
	maxEdges: 500,
	darkMode: !1,
	fontFamily: "\"trebuchet ms\", verdana, arial, sans-serif;",
	logLevel: 5,
	securityLevel: "strict",
	startOnLoad: !0,
	arrowMarkerAbsolute: !1,
	secure: [
		"secure",
		"securityLevel",
		"startOnLoad",
		"maxTextSize",
		"suppressErrorRendering",
		"maxEdges"
	],
	legacyMathML: !1,
	forceLegacyMathML: !1,
	deterministicIds: !1,
	fontSize: 16,
	markdownAutoWrap: !0,
	suppressErrorRendering: !1
}, Re = {
	...Le,
	deterministicIDSeed: void 0,
	elk: {
		mergeEdges: !1,
		straightenEdges: !0,
		lineHops: !0,
		preset: "default",
		nodePlacementStrategy: void 0,
		layeringStrategy: void 0,
		cycleBreakingStrategy: void 0,
		layeringLayerBound: 4,
		nodePlacementAlignment: void 0,
		forceNodeModelOrder: !1,
		considerModelOrder: "NODES_AND_EDGES",
		keepEntryNodeOnTop: !1,
		orientFeedbackEdges: !0
	},
	themeCSS: void 0,
	themeVariables: Ie.default.getThemeVariables(),
	sequence: {
		...Le.sequence,
		messageFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.messageFontFamily,
				fontSize: this.messageFontSize,
				fontWeight: this.messageFontWeight
			};
		}, "messageFont"),
		noteFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.noteFontFamily,
				fontSize: this.noteFontSize,
				fontWeight: this.noteFontWeight
			};
		}, "noteFont"),
		actorFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.actorFontFamily,
				fontSize: this.actorFontSize,
				fontWeight: this.actorFontWeight
			};
		}, "actorFont")
	},
	class: {
		theme: Le.class?.theme,
		look: Le.class?.look,
		layout: Le.class?.layout,
		hideEmptyMembersBox: !1,
		hierarchicalNamespaces: !0
	},
	gantt: {
		...Le.gantt,
		tickInterval: void 0,
		useWidth: void 0
	},
	c4: {
		...Le.c4,
		useWidth: void 0,
		personFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.personFontFamily,
				fontSize: this.personFontSize,
				fontWeight: this.personFontWeight
			};
		}, "personFont"),
		flowchart: {
			...Le.flowchart,
			inheritDir: !1
		},
		external_personFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.external_personFontFamily,
				fontSize: this.external_personFontSize,
				fontWeight: this.external_personFontWeight
			};
		}, "external_personFont"),
		systemFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.systemFontFamily,
				fontSize: this.systemFontSize,
				fontWeight: this.systemFontWeight
			};
		}, "systemFont"),
		external_systemFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.external_systemFontFamily,
				fontSize: this.external_systemFontSize,
				fontWeight: this.external_systemFontWeight
			};
		}, "external_systemFont"),
		system_dbFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.system_dbFontFamily,
				fontSize: this.system_dbFontSize,
				fontWeight: this.system_dbFontWeight
			};
		}, "system_dbFont"),
		external_system_dbFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.external_system_dbFontFamily,
				fontSize: this.external_system_dbFontSize,
				fontWeight: this.external_system_dbFontWeight
			};
		}, "external_system_dbFont"),
		system_queueFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.system_queueFontFamily,
				fontSize: this.system_queueFontSize,
				fontWeight: this.system_queueFontWeight
			};
		}, "system_queueFont"),
		external_system_queueFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.external_system_queueFontFamily,
				fontSize: this.external_system_queueFontSize,
				fontWeight: this.external_system_queueFontWeight
			};
		}, "external_system_queueFont"),
		containerFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.containerFontFamily,
				fontSize: this.containerFontSize,
				fontWeight: this.containerFontWeight
			};
		}, "containerFont"),
		external_containerFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.external_containerFontFamily,
				fontSize: this.external_containerFontSize,
				fontWeight: this.external_containerFontWeight
			};
		}, "external_containerFont"),
		container_dbFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.container_dbFontFamily,
				fontSize: this.container_dbFontSize,
				fontWeight: this.container_dbFontWeight
			};
		}, "container_dbFont"),
		external_container_dbFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.external_container_dbFontFamily,
				fontSize: this.external_container_dbFontSize,
				fontWeight: this.external_container_dbFontWeight
			};
		}, "external_container_dbFont"),
		container_queueFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.container_queueFontFamily,
				fontSize: this.container_queueFontSize,
				fontWeight: this.container_queueFontWeight
			};
		}, "container_queueFont"),
		external_container_queueFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.external_container_queueFontFamily,
				fontSize: this.external_container_queueFontSize,
				fontWeight: this.external_container_queueFontWeight
			};
		}, "external_container_queueFont"),
		componentFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.componentFontFamily,
				fontSize: this.componentFontSize,
				fontWeight: this.componentFontWeight
			};
		}, "componentFont"),
		external_componentFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.external_componentFontFamily,
				fontSize: this.external_componentFontSize,
				fontWeight: this.external_componentFontWeight
			};
		}, "external_componentFont"),
		component_dbFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.component_dbFontFamily,
				fontSize: this.component_dbFontSize,
				fontWeight: this.component_dbFontWeight
			};
		}, "component_dbFont"),
		external_component_dbFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.external_component_dbFontFamily,
				fontSize: this.external_component_dbFontSize,
				fontWeight: this.external_component_dbFontWeight
			};
		}, "external_component_dbFont"),
		component_queueFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.component_queueFontFamily,
				fontSize: this.component_queueFontSize,
				fontWeight: this.component_queueFontWeight
			};
		}, "component_queueFont"),
		external_component_queueFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.external_component_queueFontFamily,
				fontSize: this.external_component_queueFontSize,
				fontWeight: this.external_component_queueFontWeight
			};
		}, "external_component_queueFont"),
		boundaryFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.boundaryFontFamily,
				fontSize: this.boundaryFontSize,
				fontWeight: this.boundaryFontWeight
			};
		}, "boundaryFont"),
		messageFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.messageFontFamily,
				fontSize: this.messageFontSize,
				fontWeight: this.messageFontWeight
			};
		}, "messageFont")
	},
	pie: {
		...Le.pie,
		useWidth: 984
	},
	xyChart: {
		...Le.xyChart,
		useWidth: void 0
	},
	requirement: {
		...Le.requirement,
		useWidth: void 0
	},
	packet: { ...Le.packet },
	eventmodeling: { ...Le.eventmodeling },
	treeView: {
		...Le.treeView,
		useWidth: void 0
	},
	radar: { ...Le.radar },
	usecase: { ...Le.usecase },
	railroad: {
		...Le.railroad,
		fontSize: void 0,
		fontFamily: void 0,
		terminalFill: void 0,
		terminalStroke: void 0,
		terminalTextColor: void 0,
		nonTerminalFill: void 0,
		nonTerminalStroke: void 0,
		nonTerminalTextColor: void 0,
		lineColor: void 0,
		markerFill: void 0,
		commentFill: void 0,
		commentStroke: void 0,
		commentTextColor: void 0,
		specialFill: void 0,
		specialStroke: void 0,
		ruleNameColor: void 0
	},
	ishikawa: { ...Le.ishikawa },
	sankey: {
		...Le.sankey,
		nodeColors: void 0
	},
	treemap: {
		useMaxWidth: !0,
		padding: 10,
		diagramPadding: 8,
		showValues: !0,
		nodeWidth: 100,
		nodeHeight: 40,
		borderWidth: 1,
		valueFontSize: 12,
		labelFontSize: 14,
		valueFormat: ","
	},
	venn: { ...Le.venn },
	cynefin: { ...Le.cynefin }
}, ze = /* @__PURE__ */ i((e, t = "") => Object.keys(e).reduce((n, r) => Array.isArray(e[r]) ? n : typeof e[r] == "object" && e[r] !== null ? [
	...n,
	t + r,
	...ze(e[r], "")
] : [...n, t + r], []), "keyify"), Be = new Set(ze(Re, "")), Ve = Re, He = {
	"flowchart-v2": "flowchart",
	"flowchart-elk": "flowchart",
	classDiagram: "class",
	stateDiagram: "state",
	xychart: "xyChart",
	railroadAbnf: "railroad",
	railroadEbnf: "railroad",
	railroadPeg: "railroad"
}, Ue = /* @__PURE__ */ i((e) => He[e] ?? e, "getDiagramConfigKey"), We = {
	nodeColors: /^#[\da-f]{3,8}$|^rgb\([\d\s%,.]+\)$|^hsl\([\d\s%,.]+\)$|^[a-z]+$/i,
	filenameIcons: /^[\w-]+(?::[\w-]+)?$/,
	extensionIcons: /^[\w-]+(?::[\w-]+)?$/
}, Ge = /* @__PURE__ */ i((e, t) => {
	for (let n of Object.keys(e)) {
		let r = e[n];
		(n.startsWith("__") || n.includes("proto") || n.includes("constr") || typeof r != "string" || !t.test(r)) && (l.debug("sanitize deleting dictionary entry:", n, r), delete e[n]);
	}
}, "sanitizeDictionaryConfig"), Ke = /* @__PURE__ */ i((e) => {
	if (l.debug("sanitizeDirective called with", e), typeof e == "object" && e) {
		if (Array.isArray(e)) e.forEach((e) => Ke(e));
		else {
			for (let t of Object.keys(e)) if (l.debug("Checking key", t), t.startsWith("__") || t.includes("proto") || t.includes("constr") || !Be.has(t) || e[t] == null) l.debug("sanitize deleting key: ", t), delete e[t];
			else if (typeof e[t] == "object") {
				let n = We[t];
				n ? Ge(e[t], n) : (l.debug("sanitizing object", t), Ke(e[t]));
			} else for (let n of [
				"themeCSS",
				"fontFamily",
				"altFontFamily"
			]) t.includes(n) && (l.debug("sanitizing css option", t), e[t] = qe(e[t]));
			if (e.themeVariables) for (let t of Object.keys(e.themeVariables)) {
				let n = e.themeVariables[t];
				n?.match && !n.match(/^[\d "#%(),.;A-Za-z]+$/) && (e.themeVariables[t] = "");
			}
			l.debug("After sanitization", e);
		}
	}
}, "sanitizeDirective"), qe = /* @__PURE__ */ i((e) => {
	let t = 0, n = 0;
	for (let r of e) {
		if (t < n) return "{ /* ERROR: Unbalanced CSS */ }";
		r === "{" ? t++ : r === "}" && n++;
	}
	return t === n ? e : "{ /* ERROR: Unbalanced CSS */ }";
}, "sanitizeCss"), Je = Object.freeze(Ve), Ye = [
	"theme",
	"look",
	"layout"
], Xe = /* @__PURE__ */ new Set([
	"classic",
	"handDrawn",
	"neo"
]), Ze = /* @__PURE__ */ i((e, t) => e === "theme" ? t === "null" || Object.hasOwn(Ie, t) : e !== "look" || Xe.has(t), "isUsableAppearance"), Qe = /* @__PURE__ */ i((e, t, n) => {
	if (e) return [e[t]?.[n], e[n]].find((e) => e !== void 0 && Ze(n, e));
}, "readAppearance"), $e = /* @__PURE__ */ i((e) => !(e === !1 || [
	"false",
	"null",
	"0"
].includes(String(e).trim().toLowerCase())), "evaluate"), et = L({}, Je), tt, nt = {}, rt = [], it = L({}, Je), at, ot = /* @__PURE__ */ i((e, t) => {
	if (!at) return;
	let n = [
		t,
		...[...rt].reverse(),
		nt,
		Je
	], r = e[at];
	for (let t of Ye) for (let i of n) {
		let n = Qe(i, at, t);
		if (n !== void 0) {
			e[t] = n, r?.[t] !== void 0 && (r[t] = n);
			break;
		}
	}
}, "resolveAppearance"), st = /* @__PURE__ */ i((e, t) => {
	let n = L({}, e), r = {};
	for (let e of t) mt(e), r = L(r, e);
	if (n = L(n, r), ot(n, r), (r.theme || n.theme !== e.theme) && n.theme && Object.hasOwn(Ie, n.theme)) {
		let e = L(L({}, tt).themeVariables || {}, r.themeVariables);
		n.themeVariables = Ie[n.theme].getThemeVariables(e);
	}
	return it = n, bt(it), it;
}, "updateCurrentConfig"), ct = /* @__PURE__ */ i((e) => {
	at = e === void 0 ? void 0 : Ue(e), st(et, rt);
}, "setDiagramConfigScope"), lt = /* @__PURE__ */ i((e) => (et = L({}, Je), et = L(et, e), nt = L({}, e), e.theme && Object.hasOwn(Ie, e.theme) && (et.themeVariables = Ie[e.theme].getThemeVariables(e.themeVariables)), st(et, rt), et), "setSiteConfig"), ut = /* @__PURE__ */ i((e) => {
	tt = L({}, e);
}, "saveConfigFromInitialize"), dt = /* @__PURE__ */ i((e) => (et = L(et, e), nt = L(nt, e), st(et, rt), et), "updateSiteConfig"), ft = /* @__PURE__ */ i(() => L({}, et), "getSiteConfig"), pt = /* @__PURE__ */ i((e) => (st(it, [e]), z()), "setConfig"), z = /* @__PURE__ */ i(() => L({}, it), "getConfig"), mt = /* @__PURE__ */ i((e) => {
	e && (["secure", ...et.secure ?? []].forEach((t) => {
		Object.hasOwn(e, t) && (l.debug(`Denied attempt to modify a secure key ${t}`, e[t]), delete e[t]);
	}), Object.keys(e).forEach((t) => {
		t.startsWith("__") && delete e[t];
	}), Object.keys(e).forEach((t) => {
		typeof e[t] == "string" && (e[t].includes("<") || e[t].includes(">") || e[t].includes("url(data:")) && delete e[t], typeof e[t] == "object" && mt(e[t]);
	}));
}, "sanitize"), ht = /* @__PURE__ */ i((e) => {
	Ke(e), e.fontFamily && !e.themeVariables?.fontFamily && (e.themeVariables = {
		...e.themeVariables,
		fontFamily: e.fontFamily
	}), rt.push(e), st(et, rt);
}, "addDirective"), gt = /* @__PURE__ */ i((e = et) => {
	rt = [], at = void 0, st(e, rt);
}, "reset"), _t = {
	LAZY_LOAD_DEPRECATED: "The configuration options lazyLoadedDiagrams and loadExternalDiagramsAtStartup are deprecated. Please use registerExternalDiagrams instead.",
	FLOWCHART_HTML_LABELS_DEPRECATED: "flowchart.htmlLabels is deprecated. Please use global htmlLabels instead."
}, vt = {}, yt = /* @__PURE__ */ i((e) => {
	vt[e] || (l.warn(_t[e]), vt[e] = !0);
}, "issueWarning"), bt = /* @__PURE__ */ i((e) => {
	e && (e.lazyLoadedDiagrams || e.loadExternalDiagramsAtStartup) && yt("LAZY_LOAD_DEPRECATED");
}, "checkConfig"), xt = /* @__PURE__ */ i(() => {
	let e = {};
	tt && (e = L(e, tt));
	for (let t of rt) e = L(e, t);
	return e;
}, "getUserDefinedConfig"), St = /* @__PURE__ */ i((e) => (e.flowchart?.htmlLabels != null && yt("FLOWCHART_HTML_LABELS_DEPRECATED"), $e(e.htmlLabels ?? e.flowchart?.htmlLabels ?? !0)), "getEffectiveHtmlLabels"), Ct = /<\/?br\s*\/?>/gi, wt = new RegExp(Ct.source, "i"), Tt = /* @__PURE__ */ i((e) => e ? Ft(e).replace(/\\n/g, "#br#").split("#br#") : [""], "getRows"), Et = /* @__PURE__ */ (() => {
	let e = !1;
	return () => {
		e ||= (Dt(), !0);
	};
})();
function Dt() {
	let e = "data-temp-href-target";
	n.addHook("beforeSanitizeAttributes", (t) => {
		t.tagName === "A" && t.hasAttribute("target") && t.setAttribute(e, t.getAttribute("target") ?? "");
	}), n.addHook("afterSanitizeAttributes", (t) => {
		t.tagName === "A" && t.hasAttribute(e) && (t.setAttribute("target", t.getAttribute(e) ?? ""), t.removeAttribute(e), t.getAttribute("target") === "_blank" && t.setAttribute("rel", "noopener"));
	});
}
i(Dt, "setupDompurifyHooks");
var Ot = /* @__PURE__ */ i((e) => (Et(), n.sanitize(e)), "removeScript"), kt = /* @__PURE__ */ i((e, t) => {
	if (St(t)) {
		let n = t.securityLevel;
		n === "antiscript" || n === "strict" || n === "sandbox" ? e = Ot(e) : n !== "loose" && (e = Ft(e), e = e.replace(/</g, "&lt;").replace(/>/g, "&gt;"), e = e.replace(/=/g, "&equals;"), e = Pt(e));
	}
	return e;
}, "sanitizeMore"), At = /* @__PURE__ */ i((e, t) => e && (e = t.dompurifyConfig ? n.sanitize(kt(e, t), t.dompurifyConfig).toString() : n.sanitize(kt(e, t), { FORBID_TAGS: ["style"] }).toString(), e), "sanitizeText"), jt = /* @__PURE__ */ i((e, t) => typeof e == "string" ? At(e, t) : e.flat().map((e) => At(e, t)), "sanitizeTextOrArray"), Mt = /* @__PURE__ */ i((e) => wt.test(e), "hasBreaks"), Nt = /* @__PURE__ */ i((e) => e.split(Ct), "splitBreaks"), Pt = /* @__PURE__ */ i((e) => e.replace(/#br#/g, "<br/>"), "placeholderToBreak"), Ft = /* @__PURE__ */ i((e) => e.replace(Ct, "#br#"), "breakToPlaceholder"), It = /* @__PURE__ */ i((e) => {
	let t = "";
	return e && (t = window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.search, t = CSS.escape(t)), t;
}, "getUrl"), Lt = /* @__PURE__ */ i(function(...e) {
	let t = e.filter((e) => !isNaN(e));
	return Math.max(...t);
}, "getMax"), Rt = /* @__PURE__ */ i(function(...e) {
	let t = e.filter((e) => !isNaN(e));
	return Math.min(...t);
}, "getMin"), zt = /* @__PURE__ */ i(function(e) {
	let t = e.split(/(,)/), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e];
		if (r === "," && e > 0 && e + 1 < t.length) {
			let i = t[e - 1], a = t[e + 1];
			Vt(i, a) && (r = i + "," + a, e++, n.pop());
		}
		n.push(Ht(r));
	}
	return n.join("");
}, "parseGenericTypes"), Bt = /* @__PURE__ */ i((e, t) => Math.max(0, e.split(t).length - 1), "countOccurrence"), Vt = /* @__PURE__ */ i((e, t) => {
	let n = Bt(e, "~"), r = Bt(t, "~");
	return n === 1 && r === 1;
}, "shouldCombineSets"), Ht = /* @__PURE__ */ i((e) => {
	let t = Bt(e, "~"), n = !1;
	if (t <= 1) return e;
	t % 2 != 0 && e.startsWith("~") && (e = e.substring(1), n = !0);
	let r = [...e], i = r.indexOf("~"), a = r.lastIndexOf("~");
	for (; i !== -1 && a !== -1 && i !== a;) r[i] = "<", r[a] = ">", i = r.indexOf("~"), a = r.lastIndexOf("~");
	return n && r.unshift("~"), r.join("");
}, "processSet"), Ut = /* @__PURE__ */ i(() => window.MathMLElement !== void 0, "isMathMLSupported"), Wt = /\$\$(.*?)\$\$/g, Gt = /* @__PURE__ */ i((e) => (e.match(Wt)?.length ?? 0) > 0, "hasKatex"), Kt = /* @__PURE__ */ i(async (e, t) => {
	let n = document.createElement("div");
	n.innerHTML = await Jt(e, t), n.id = "katex-temp", n.style.visibility = "hidden", n.style.position = "absolute", n.style.top = "0", document.querySelector("body")?.insertAdjacentElement("beforeend", n);
	let r = {
		width: n.clientWidth,
		height: n.clientHeight
	};
	return n.remove(), r;
}, "calculateMathMLDimensions"), qt = /* @__PURE__ */ i(async (e, t) => {
	if (!Gt(e)) return e;
	if (!(Ut() || t.legacyMathML || t.forceLegacyMathML)) return e.replace(Wt, "MathML is unsupported in this environment.");
	{
		let { default: n } = await import("./katex-DYrbUC6w.js"), r = t.forceLegacyMathML || !Ut() && t.legacyMathML ? "htmlAndMathml" : "mathml";
		return e.split(Ct).map((e) => Gt(e) ? `<div style="display: flex; align-items: center; justify-content: center; white-space: nowrap;">${e}</div>` : `<div>${e}</div>`).join("").replace(Wt, (e, t) => n.renderToString(t, {
			throwOnError: !0,
			displayMode: !0,
			output: r
		}).replace(/\n/g, " ").replace(/<annotation.*<\/annotation>/g, ""));
	}
}, "renderKatexUnsanitized"), Jt = /* @__PURE__ */ i(async (e, t) => At(await qt(e, t), t), "renderKatexSanitized"), Yt = {
	getRows: Tt,
	sanitizeText: At,
	sanitizeTextOrArray: jt,
	hasBreaks: Mt,
	splitBreaks: Nt,
	lineBreakRegex: Ct,
	removeScript: Ot,
	getUrl: It,
	evaluate: $e,
	getMax: Lt,
	getMin: Rt
}, Xt = /* @__PURE__ */ i(function(e, t) {
	for (let n of t) e.attr(n[0], n[1]);
}, "d3Attrs"), Zt = /* @__PURE__ */ i(function(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	return n ? (r.set("width", "100%"), r.set("style", `max-width: ${t}px;`)) : (r.set("height", e), r.set("width", t)), r;
}, "calculateSvgSizeAttrs"), Qt = /* @__PURE__ */ i(function(e, t, n, r) {
	Xt(e, Zt(t, n, r));
}, "configureSvgSize"), $t = /* @__PURE__ */ i(function(e, t, n, r) {
	let i = t.node().getBBox(), a = i.width, o = i.height;
	l.info(`SVG bounds: ${a}x${o}`, i);
	let s = 0, c = 0;
	l.info(`Graph bounds: ${s}x${c}`, e), s = a + n * 2, c = o + n * 2, l.info(`Calculated bounds: ${s}x${c}`), Qt(t, c, s, r);
	let u = `${i.x - n} ${i.y - n} ${i.width + 2 * n} ${i.height + 2 * n}`;
	t.attr("viewBox", u);
}, "setupGraphViewbox"), en = {};
function tn(e) {
	return [...e.cssRules].map((e) => e.cssText).join("\n");
}
i(tn, "cssStyleSheetToString");
var nn = /* @__PURE__ */ i((e, t, n, r) => {
	let i = "";
	return e in en && en[e] ? i = en[e]({
		...n,
		svgId: r
	}) : l.warn(`No theme found for ${e}`), `& {
    font-family: ${n.fontFamily};
    font-size: ${n.fontSize};
    fill: ${n.textColor}
  }
  @keyframes edge-animation-frame {
    from {
      stroke-dashoffset: 0;
    }
  }
  @keyframes dash {
    to {
      stroke-dashoffset: 0;
    }
  }
  & .edge-animation-slow {
    stroke-dasharray: 9,5 !important;
    stroke-dashoffset: 900;
    animation: dash 50s linear infinite;
    stroke-linecap: round;
  }
  & .edge-animation-fast {
    stroke-dasharray: 9,5 !important;
    stroke-dashoffset: 900;
    animation: dash 20s linear infinite;
    stroke-linecap: round;
  }
  /* Classes common for multiple diagrams */

  & .error-icon {
    fill: ${n.errorBkgColor};
  }
  & .error-text {
    fill: ${n.errorTextColor};
    stroke: ${n.errorTextColor};
  }

  & .edge-thickness-normal {
    stroke-width: ${n.strokeWidth ?? 1}px;
  }
  & .edge-thickness-thick {
    stroke-width: 3.5px
  }
  & .edge-pattern-solid {
    stroke-dasharray: 0;
  }
  & .edge-thickness-invisible {
    stroke-width: 0;
    fill: none;
  }
  & .edge-pattern-dashed{
    stroke-dasharray: 3;
  }
  .edge-pattern-dotted {
    stroke-dasharray: 2;
  }

  & .marker {
    fill: ${n.lineColor};
    stroke: ${n.lineColor};
  }
  & .marker.cross {
    stroke: ${n.lineColor};
  }

  & svg {
    font-family: ${n.fontFamily};
    font-size: ${n.fontSize};
  }
   & p {
    margin: 0
   }

  ${i}
  .node .neo-node {
    stroke: ${n.nodeBorder};
  }

  [data-look="neo"].node rect, [data-look="neo"].cluster rect, [data-look="neo"].node polygon {
    stroke: ${n.useGradient ? "url(" + r + "-gradient)" : n.nodeBorder};
    filter: ${n.dropShadow ? n.dropShadow.replace("url(#drop-shadow)", `url(${r}-drop-shadow)`) : "none"};
  }
  [data-look="neo"].swimlane.cluster rect {
    filter: none;
  }


  [data-look="neo"].node path {
    stroke: ${n.useGradient ? "url(" + r + "-gradient)" : n.nodeBorder};
    stroke-width: ${n.strokeWidth ?? 1}px;
  }

  [data-look="neo"].node .outer-path {
    filter: ${n.dropShadow ? n.dropShadow.replace("url(#drop-shadow)", `url(${r}-drop-shadow)`) : "none"};
  }

  [data-look="neo"].node .neo-line path {
    stroke: ${n.nodeBorder};
    filter: none;
  }

  [data-look="neo"].node circle{
    stroke: ${n.useGradient ? "url(" + r + "-gradient)" : n.nodeBorder};
    filter: ${n.dropShadow ? n.dropShadow.replace("url(#drop-shadow)", `url(${r}-drop-shadow)`) : "none"};
  }

  [data-look="neo"].node circle .state-start{
    fill: #000000;
  }

  [data-look="neo"].icon-shape .icon {
    fill: ${n.useGradient ? "url(" + r + "-gradient)" : n.nodeBorder};
    filter: ${n.dropShadow ? n.dropShadow.replace("url(#drop-shadow)", `url(${r}-drop-shadow)`) : "none"};
  }

    [data-look="neo"].icon-shape .icon-neo path {
    stroke: ${n.useGradient ? "url(" + r + "-gradient)" : n.nodeBorder};
    filter: ${n.dropShadow ? n.dropShadow.replace("url(#drop-shadow)", `url(${r}-drop-shadow)`) : "none"};
  }

  ${t}
`;
}, "getStyles"), rn = /* @__PURE__ */ i((e, t) => {
	t !== void 0 && (en[e] = t);
}, "addStylesForDiagram"), an = nn, on = {};
a(on, {
	clear: () => dn,
	getAccDescription: () => hn,
	getAccTitle: () => pn,
	getDiagramTitle: () => _n,
	setAccDescription: () => mn,
	setAccTitle: () => fn,
	setDiagramTitle: () => gn
});
var sn = "", cn = "", ln = "", un = /* @__PURE__ */ i((e) => At(e, z()), "sanitizeText"), dn = /* @__PURE__ */ i(() => {
	sn = "", ln = "", cn = "";
}, "clear"), fn = /* @__PURE__ */ i((e) => {
	sn = un(e).replace(/^\s+/g, "");
}, "setAccTitle"), pn = /* @__PURE__ */ i(() => sn, "getAccTitle"), mn = /* @__PURE__ */ i((e) => {
	ln = un(e).replace(/\n\s+/g, "\n");
}, "setAccDescription"), hn = /* @__PURE__ */ i(() => ln, "getAccDescription"), gn = /* @__PURE__ */ i((e) => {
	cn = un(e);
}, "setDiagramTitle"), _n = /* @__PURE__ */ i(() => cn, "getDiagramTitle"), vn = l, yn = u, B = z, bn = pt, xn = Je, Sn = /* @__PURE__ */ i((e) => At(e, B()), "sanitizeText"), Cn = $t, wn = /* @__PURE__ */ i(() => on, "getCommonDb"), Tn = {}, En = /* @__PURE__ */ i((e, t, n) => {
	Tn[e] && vn.warn(`Diagram with id ${e} already registered. Overwriting.`), Tn[e] = t, n && ce(e, n), rn(e, t.styles), t.injectUtils?.(vn, yn, B, Sn, Cn, wn(), () => {});
}, "registerDiagram"), Dn = /* @__PURE__ */ i((e) => {
	if (e in Tn) return Tn[e];
	throw new On(e);
}, "getDiagram"), On = class extends Error {
	static {
		i(this, "DiagramNotFoundError");
	}
	constructor(e) {
		super(`Diagram ${e} not found.`);
	}
}, kn = { value: () => {} };
function An() {
	for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
		if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw Error("illegal type: " + r);
		n[r] = [];
	}
	return new jn(n);
}
function jn(e) {
	this._ = e;
}
function Mn(e, t) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var n = "", r = e.indexOf(".");
		if (r >= 0 && (n = e.slice(r + 1), e = e.slice(0, r)), e && !t.hasOwnProperty(e)) throw Error("unknown type: " + e);
		return {
			type: e,
			name: n
		};
	});
}
jn.prototype = An.prototype = {
	constructor: jn,
	on: function(e, t) {
		var n = this._, r = Mn(e + "", n), i, a = -1, o = r.length;
		if (arguments.length < 2) {
			for (; ++a < o;) if ((i = (e = r[a]).type) && (i = Nn(n[i], e.name))) return i;
		} else {
			if (t != null && typeof t != "function") throw Error("invalid callback: " + t);
			for (; ++a < o;) if (i = (e = r[a]).type) n[i] = Pn(n[i], e.name, t);
			else if (t == null) for (i in n) n[i] = Pn(n[i], e.name, null);
			return this;
		}
	},
	copy: function() {
		var e = {}, t = this._;
		for (var n in t) e[n] = t[n].slice();
		return new jn(e);
	},
	call: function(e, t) {
		if ((i = arguments.length - 2) > 0) for (var n = Array(i), r = 0, i, a; r < i; ++r) n[r] = arguments[r + 2];
		if (!this._.hasOwnProperty(e)) throw Error("unknown type: " + e);
		for (a = this._[e], r = 0, i = a.length; r < i; ++r) a[r].value.apply(t, n);
	},
	apply: function(e, t, n) {
		if (!this._.hasOwnProperty(e)) throw Error("unknown type: " + e);
		for (var r = this._[e], i = 0, a = r.length; i < a; ++i) r[i].value.apply(t, n);
	}
};
function Nn(e, t) {
	for (var n = 0, r = e.length, i; n < r; ++n) if ((i = e[n]).name === t) return i.value;
}
function Pn(e, t, n) {
	for (var r = 0, i = e.length; r < i; ++r) if (e[r].name === t) {
		e[r] = kn, e = e.slice(0, r).concat(e.slice(r + 1));
		break;
	}
	return n != null && e.push({
		name: t,
		value: n
	}), e;
}
var Fn = {
	svg: "http://www.w3.org/2000/svg",
	xhtml: "http://www.w3.org/1999/xhtml",
	xlink: "http://www.w3.org/1999/xlink",
	xml: "http://www.w3.org/XML/1998/namespace",
	xmlns: "http://www.w3.org/2000/xmlns/"
};
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/namespace.js
function In(e) {
	var t = e += "", n = t.indexOf(":");
	return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Fn.hasOwnProperty(t) ? {
		space: Fn[t],
		local: e
	} : e;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/creator.js
function Ln(e) {
	return function() {
		var t = this.ownerDocument, n = this.namespaceURI;
		return n === "http://www.w3.org/1999/xhtml" && t.documentElement.namespaceURI === "http://www.w3.org/1999/xhtml" ? t.createElement(e) : t.createElementNS(n, e);
	};
}
function Rn(e) {
	return function() {
		return this.ownerDocument.createElementNS(e.space, e.local);
	};
}
function zn(e) {
	var t = In(e);
	return (t.local ? Rn : Ln)(t);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selector.js
function Bn() {}
function Vn(e) {
	return e == null ? Bn : function() {
		return this.querySelector(e);
	};
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/select.js
function Hn(e) {
	typeof e != "function" && (e = Vn(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = Array(o), c, l, u = 0; u < o; ++u) (c = a[u]) && (l = e.call(c, c.__data__, u, a)) && ("__data__" in c && (l.__data__ = c.__data__), s[u] = l);
	return new Ai(r, this._parents);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/array.js
function Un(e) {
	return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selectorAll.js
function Wn() {
	return [];
}
function Gn(e) {
	return e == null ? Wn : function() {
		return this.querySelectorAll(e);
	};
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/selectAll.js
function Kn(e) {
	return function() {
		return Un(e.apply(this, arguments));
	};
}
function qn(e) {
	e = typeof e == "function" ? Kn(e) : Gn(e);
	for (var t = this._groups, n = t.length, r = [], i = [], a = 0; a < n; ++a) for (var o = t[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && (r.push(e.call(c, c.__data__, l, o)), i.push(c));
	return new Ai(r, i);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/matcher.js
function Jn(e) {
	return function() {
		return this.matches(e);
	};
}
function Yn(e) {
	return function(t) {
		return t.matches(e);
	};
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/selectChild.js
var Xn = Array.prototype.find;
function Zn(e) {
	return function() {
		return Xn.call(this.children, e);
	};
}
function Qn() {
	return this.firstElementChild;
}
function $n(e) {
	return this.select(e == null ? Qn : Zn(typeof e == "function" ? e : Yn(e)));
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/selectChildren.js
var er = Array.prototype.filter;
function tr() {
	return Array.from(this.children);
}
function nr(e) {
	return function() {
		return er.call(this.children, e);
	};
}
function rr(e) {
	return this.selectAll(e == null ? tr : nr(typeof e == "function" ? e : Yn(e)));
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/filter.js
function ir(e) {
	typeof e != "function" && (e = Jn(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
	return new Ai(r, this._parents);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/sparse.js
function ar(e) {
	return Array(e.length);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/enter.js
function or() {
	return new Ai(this._enter || this._groups.map(ar), this._parents);
}
function sr(e, t) {
	this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
sr.prototype = {
	constructor: sr,
	appendChild: function(e) {
		return this._parent.insertBefore(e, this._next);
	},
	insertBefore: function(e, t) {
		return this._parent.insertBefore(e, t);
	},
	querySelector: function(e) {
		return this._parent.querySelector(e);
	},
	querySelectorAll: function(e) {
		return this._parent.querySelectorAll(e);
	}
};
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/constant.js
function cr(e) {
	return function() {
		return e;
	};
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/data.js
function lr(e, t, n, r, i, a) {
	for (var o = 0, s, c = t.length, l = a.length; o < l; ++o) (s = t[o]) ? (s.__data__ = a[o], r[o] = s) : n[o] = new sr(e, a[o]);
	for (; o < c; ++o) (s = t[o]) && (i[o] = s);
}
function ur(e, t, n, r, i, a, o) {
	var s, c, l = /* @__PURE__ */ new Map(), u = t.length, d = a.length, f = Array(u), p;
	for (s = 0; s < u; ++s) (c = t[s]) && (f[s] = p = o.call(c, c.__data__, s, t) + "", l.has(p) ? i[s] = c : l.set(p, c));
	for (s = 0; s < d; ++s) p = o.call(e, a[s], s, a) + "", (c = l.get(p)) ? (r[s] = c, c.__data__ = a[s], l.delete(p)) : n[s] = new sr(e, a[s]);
	for (s = 0; s < u; ++s) (c = t[s]) && l.get(f[s]) === c && (i[s] = c);
}
function dr(e) {
	return e.__data__;
}
function fr(e, t) {
	if (!arguments.length) return Array.from(this, dr);
	var n = t ? ur : lr, r = this._parents, i = this._groups;
	typeof e != "function" && (e = cr(e));
	for (var a = i.length, o = Array(a), s = Array(a), c = Array(a), l = 0; l < a; ++l) {
		var u = r[l], d = i[l], f = d.length, p = pr(e.call(u, u && u.__data__, l, r)), m = p.length, h = s[l] = Array(m), g = o[l] = Array(m);
		n(u, d, h, g, c[l] = Array(f), p, t);
		for (var _ = 0, v = 0, y, b; _ < m; ++_) if (y = h[_]) {
			for (_ >= v && (v = _ + 1); !(b = g[v]) && ++v < m;);
			y._next = b || null;
		}
	}
	return o = new Ai(o, r), o._enter = s, o._exit = c, o;
}
function pr(e) {
	return typeof e == "object" && "length" in e ? e : Array.from(e);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/exit.js
function mr() {
	return new Ai(this._exit || this._groups.map(ar), this._parents);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/join.js
function hr(e, t, n) {
	var r = this.enter(), i = this, a = this.exit();
	return typeof e == "function" ? (r = e(r), r &&= r.selection()) : r = r.append(e + ""), t != null && (i = t(i), i &&= i.selection()), n == null ? a.remove() : n(a), r && i ? r.merge(i).order() : i;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/merge.js
function gr(e) {
	for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, i = n.length, a = r.length, o = Math.min(i, a), s = Array(i), c = 0; c < o; ++c) for (var l = n[c], u = r[c], d = l.length, f = s[c] = Array(d), p, m = 0; m < d; ++m) (p = l[m] || u[m]) && (f[m] = p);
	for (; c < i; ++c) s[c] = n[c];
	return new Ai(s, this._parents);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/order.js
function _r() {
	for (var e = this._groups, t = -1, n = e.length; ++t < n;) for (var r = e[t], i = r.length - 1, a = r[i], o; --i >= 0;) (o = r[i]) && (a && o.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(o, a), a = o);
	return this;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/sort.js
function vr(e) {
	e ||= yr;
	function t(t, n) {
		return t && n ? e(t.__data__, n.__data__) : !t - !n;
	}
	for (var n = this._groups, r = n.length, i = Array(r), a = 0; a < r; ++a) {
		for (var o = n[a], s = o.length, c = i[a] = Array(s), l, u = 0; u < s; ++u) (l = o[u]) && (c[u] = l);
		c.sort(t);
	}
	return new Ai(i, this._parents).order();
}
function yr(e, t) {
	return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/call.js
function br() {
	var e = arguments[0];
	return arguments[0] = this, e.apply(null, arguments), this;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/nodes.js
function xr() {
	return Array.from(this);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/node.js
function Sr() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length; i < a; ++i) {
		var o = r[i];
		if (o) return o;
	}
	return null;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/size.js
function Cr() {
	let e = 0;
	for (let t of this) ++e;
	return e;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/empty.js
function wr() {
	return !this.node();
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/each.js
function Tr(e) {
	for (var t = this._groups, n = 0, r = t.length; n < r; ++n) for (var i = t[n], a = 0, o = i.length, s; a < o; ++a) (s = i[a]) && e.call(s, s.__data__, a, i);
	return this;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/attr.js
function Er(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function Dr(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function Or(e, t) {
	return function() {
		this.setAttribute(e, t);
	};
}
function kr(e, t) {
	return function() {
		this.setAttributeNS(e.space, e.local, t);
	};
}
function Ar(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
	};
}
function jr(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
	};
}
function Mr(e, t) {
	var n = In(e);
	if (arguments.length < 2) {
		var r = this.node();
		return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
	}
	return this.each((t == null ? n.local ? Dr : Er : typeof t == "function" ? n.local ? jr : Ar : n.local ? kr : Or)(n, t));
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/window.js
function Nr(e) {
	return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/style.js
function Pr(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function Fr(e, t, n) {
	return function() {
		this.style.setProperty(e, t, n);
	};
}
function Ir(e, t, n) {
	return function() {
		var r = t.apply(this, arguments);
		r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
	};
}
function Lr(e, t, n) {
	return arguments.length > 1 ? this.each((t == null ? Pr : typeof t == "function" ? Ir : Fr)(e, t, n ?? "")) : Rr(this.node(), e);
}
function Rr(e, t) {
	return e.style.getPropertyValue(t) || Nr(e).getComputedStyle(e, null).getPropertyValue(t);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/property.js
function zr(e) {
	return function() {
		delete this[e];
	};
}
function Br(e, t) {
	return function() {
		this[e] = t;
	};
}
function Vr(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? delete this[e] : this[e] = n;
	};
}
function Hr(e, t) {
	return arguments.length > 1 ? this.each((t == null ? zr : typeof t == "function" ? Vr : Br)(e, t)) : this.node()[e];
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/classed.js
function Ur(e) {
	return e.trim().split(/^|\s+/);
}
function Wr(e) {
	return e.classList || new Gr(e);
}
function Gr(e) {
	this._node = e, this._names = Ur(e.getAttribute("class") || "");
}
Gr.prototype = {
	add: function(e) {
		this._names.indexOf(e) < 0 && (this._names.push(e), this._node.setAttribute("class", this._names.join(" ")));
	},
	remove: function(e) {
		var t = this._names.indexOf(e);
		t >= 0 && (this._names.splice(t, 1), this._node.setAttribute("class", this._names.join(" ")));
	},
	contains: function(e) {
		return this._names.indexOf(e) >= 0;
	}
};
function Kr(e, t) {
	for (var n = Wr(e), r = -1, i = t.length; ++r < i;) n.add(t[r]);
}
function qr(e, t) {
	for (var n = Wr(e), r = -1, i = t.length; ++r < i;) n.remove(t[r]);
}
function Jr(e) {
	return function() {
		Kr(this, e);
	};
}
function Yr(e) {
	return function() {
		qr(this, e);
	};
}
function Xr(e, t) {
	return function() {
		(t.apply(this, arguments) ? Kr : qr)(this, e);
	};
}
function Zr(e, t) {
	var n = Ur(e + "");
	if (arguments.length < 2) {
		for (var r = Wr(this.node()), i = -1, a = n.length; ++i < a;) if (!r.contains(n[i])) return !1;
		return !0;
	}
	return this.each((typeof t == "function" ? Xr : t ? Jr : Yr)(n, t));
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/text.js
function Qr() {
	this.textContent = "";
}
function $r(e) {
	return function() {
		this.textContent = e;
	};
}
function ei(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.textContent = t ?? "";
	};
}
function ti(e) {
	return arguments.length ? this.each(e == null ? Qr : (typeof e == "function" ? ei : $r)(e)) : this.node().textContent;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/html.js
function ni() {
	this.innerHTML = "";
}
function ri(e) {
	return function() {
		this.innerHTML = e;
	};
}
function ii(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.innerHTML = t ?? "";
	};
}
function ai(e) {
	return arguments.length ? this.each(e == null ? ni : (typeof e == "function" ? ii : ri)(e)) : this.node().innerHTML;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/raise.js
function oi() {
	this.nextSibling && this.parentNode.appendChild(this);
}
function si() {
	return this.each(oi);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/lower.js
function ci() {
	this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function li() {
	return this.each(ci);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/append.js
function ui(e) {
	var t = typeof e == "function" ? e : zn(e);
	return this.select(function() {
		return this.appendChild(t.apply(this, arguments));
	});
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/insert.js
function di() {
	return null;
}
function fi(e, t) {
	var n = typeof e == "function" ? e : zn(e), r = t == null ? di : typeof t == "function" ? t : Vn(t);
	return this.select(function() {
		return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
	});
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/remove.js
function pi() {
	var e = this.parentNode;
	e && e.removeChild(this);
}
function mi() {
	return this.each(pi);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/clone.js
function hi() {
	var e = this.cloneNode(!1), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function gi() {
	var e = this.cloneNode(!0), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function _i(e) {
	return this.select(e ? gi : hi);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/datum.js
function vi(e) {
	return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/on.js
function yi(e) {
	return function(t) {
		e.call(this, t, this.__data__);
	};
}
function bi(e) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var t = "", n = e.indexOf(".");
		return n >= 0 && (t = e.slice(n + 1), e = e.slice(0, n)), {
			type: e,
			name: t
		};
	});
}
function xi(e) {
	return function() {
		var t = this.__on;
		if (t) {
			for (var n = 0, r = -1, i = t.length, a; n < i; ++n) a = t[n], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++r] = a;
			++r ? t.length = r : delete this.__on;
		}
	};
}
function Si(e, t, n) {
	return function() {
		var r = this.__on, i, a = yi(t);
		if (r) {
			for (var o = 0, s = r.length; o < s; ++o) if ((i = r[o]).type === e.type && i.name === e.name) {
				this.removeEventListener(i.type, i.listener, i.options), this.addEventListener(i.type, i.listener = a, i.options = n), i.value = t;
				return;
			}
		}
		this.addEventListener(e.type, a, n), i = {
			type: e.type,
			name: e.name,
			value: t,
			listener: a,
			options: n
		}, r ? r.push(i) : this.__on = [i];
	};
}
function Ci(e, t, n) {
	var r = bi(e + ""), i, a = r.length, o;
	if (arguments.length < 2) {
		var s = this.node().__on;
		if (s) {
			for (var c = 0, l = s.length, u; c < l; ++c) for (i = 0, u = s[c]; i < a; ++i) if ((o = r[i]).type === u.type && o.name === u.name) return u.value;
		}
	} else {
		for (s = t ? Si : xi, i = 0; i < a; ++i) this.each(s(r[i], t, n));
		return this;
	}
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/dispatch.js
function wi(e, t, n) {
	var r = Nr(e), i = r.CustomEvent;
	typeof i == "function" ? i = new i(t, n) : (i = r.document.createEvent("Event"), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i);
}
function Ti(e, t) {
	return function() {
		return wi(this, e, t);
	};
}
function Ei(e, t) {
	return function() {
		return wi(this, e, t.apply(this, arguments));
	};
}
function Di(e, t) {
	return this.each((typeof t == "function" ? Ei : Ti)(e, t));
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/iterator.js
function* Oi() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length, o; i < a; ++i) (o = r[i]) && (yield o);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/index.js
var ki = [null];
function Ai(e, t) {
	this._groups = e, this._parents = t;
}
function ji() {
	return new Ai([[document.documentElement]], ki);
}
function Mi() {
	return this;
}
Ai.prototype = ji.prototype = {
	constructor: Ai,
	select: Hn,
	selectAll: qn,
	selectChild: $n,
	selectChildren: rr,
	filter: ir,
	data: fr,
	enter: or,
	exit: mr,
	join: hr,
	merge: gr,
	selection: Mi,
	order: _r,
	sort: vr,
	call: br,
	nodes: xr,
	node: Sr,
	size: Cr,
	empty: wr,
	each: Tr,
	attr: Mr,
	style: Lr,
	property: Hr,
	classed: Zr,
	text: ti,
	html: ai,
	raise: si,
	lower: li,
	append: ui,
	insert: fi,
	remove: mi,
	clone: _i,
	datum: vi,
	on: Ci,
	dispatch: Di,
	[Symbol.iterator]: Oi
};
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/select.js
function V(e) {
	return typeof e == "string" ? new Ai([[document.querySelector(e)]], [document.documentElement]) : new Ai([[e]], ki);
}
// node_modules/.pnpm/d3-color@3.1.0/node_modules/d3-color/src/define.js
function Ni(e, t, n) {
	e.prototype = t.prototype = n, n.constructor = e;
}
function Pi(e, t) {
	var n = Object.create(e.prototype);
	for (var r in t) n[r] = t[r];
	return n;
}
// node_modules/.pnpm/d3-color@3.1.0/node_modules/d3-color/src/color.js
function Fi() {}
var Ii = .7, Li = 1 / Ii, Ri = "\\s*([+-]?\\d+)\\s*", zi = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Bi = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", Vi = /^#([0-9a-f]{3,8})$/, Hi = RegExp(`^rgb\\(${Ri},${Ri},${Ri}\\)$`), Ui = RegExp(`^rgb\\(${Bi},${Bi},${Bi}\\)$`), Wi = RegExp(`^rgba\\(${Ri},${Ri},${Ri},${zi}\\)$`), Gi = RegExp(`^rgba\\(${Bi},${Bi},${Bi},${zi}\\)$`), Ki = RegExp(`^hsl\\(${zi},${Bi},${Bi}\\)$`), qi = RegExp(`^hsla\\(${zi},${Bi},${Bi},${zi}\\)$`), Ji = {
	aliceblue: 0xf0f8ff,
	antiquewhite: 0xfaebd7,
	aqua: 65535,
	aquamarine: 8388564,
	azure: 0xf0ffff,
	beige: 0xf5f5dc,
	bisque: 0xffe4c4,
	black: 0,
	blanchedalmond: 0xffebcd,
	blue: 255,
	blueviolet: 9055202,
	brown: 0xa52a2a,
	burlywood: 0xdeb887,
	cadetblue: 6266528,
	chartreuse: 8388352,
	chocolate: 0xd2691e,
	coral: 0xff7f50,
	cornflowerblue: 6591981,
	cornsilk: 0xfff8dc,
	crimson: 0xdc143c,
	cyan: 65535,
	darkblue: 139,
	darkcyan: 35723,
	darkgoldenrod: 0xb8860b,
	darkgray: 0xa9a9a9,
	darkgreen: 25600,
	darkgrey: 0xa9a9a9,
	darkkhaki: 0xbdb76b,
	darkmagenta: 9109643,
	darkolivegreen: 5597999,
	darkorange: 0xff8c00,
	darkorchid: 0x9932cc,
	darkred: 9109504,
	darksalmon: 0xe9967a,
	darkseagreen: 9419919,
	darkslateblue: 4734347,
	darkslategray: 3100495,
	darkslategrey: 3100495,
	darkturquoise: 52945,
	darkviolet: 9699539,
	deeppink: 0xff1493,
	deepskyblue: 49151,
	dimgray: 6908265,
	dimgrey: 6908265,
	dodgerblue: 2003199,
	firebrick: 0xb22222,
	floralwhite: 0xfffaf0,
	forestgreen: 2263842,
	fuchsia: 0xff00ff,
	gainsboro: 0xdcdcdc,
	ghostwhite: 0xf8f8ff,
	gold: 0xffd700,
	goldenrod: 0xdaa520,
	gray: 8421504,
	green: 32768,
	greenyellow: 0xadff2f,
	grey: 8421504,
	honeydew: 0xf0fff0,
	hotpink: 0xff69b4,
	indianred: 0xcd5c5c,
	indigo: 4915330,
	ivory: 0xfffff0,
	khaki: 0xf0e68c,
	lavender: 0xe6e6fa,
	lavenderblush: 0xfff0f5,
	lawngreen: 8190976,
	lemonchiffon: 0xfffacd,
	lightblue: 0xadd8e6,
	lightcoral: 0xf08080,
	lightcyan: 0xe0ffff,
	lightgoldenrodyellow: 0xfafad2,
	lightgray: 0xd3d3d3,
	lightgreen: 9498256,
	lightgrey: 0xd3d3d3,
	lightpink: 0xffb6c1,
	lightsalmon: 0xffa07a,
	lightseagreen: 2142890,
	lightskyblue: 8900346,
	lightslategray: 7833753,
	lightslategrey: 7833753,
	lightsteelblue: 0xb0c4de,
	lightyellow: 0xffffe0,
	lime: 65280,
	limegreen: 3329330,
	linen: 0xfaf0e6,
	magenta: 0xff00ff,
	maroon: 8388608,
	mediumaquamarine: 6737322,
	mediumblue: 205,
	mediumorchid: 0xba55d3,
	mediumpurple: 9662683,
	mediumseagreen: 3978097,
	mediumslateblue: 8087790,
	mediumspringgreen: 64154,
	mediumturquoise: 4772300,
	mediumvioletred: 0xc71585,
	midnightblue: 1644912,
	mintcream: 0xf5fffa,
	mistyrose: 0xffe4e1,
	moccasin: 0xffe4b5,
	navajowhite: 0xffdead,
	navy: 128,
	oldlace: 0xfdf5e6,
	olive: 8421376,
	olivedrab: 7048739,
	orange: 0xffa500,
	orangered: 0xff4500,
	orchid: 0xda70d6,
	palegoldenrod: 0xeee8aa,
	palegreen: 0x98fb98,
	paleturquoise: 0xafeeee,
	palevioletred: 0xdb7093,
	papayawhip: 0xffefd5,
	peachpuff: 0xffdab9,
	peru: 0xcd853f,
	pink: 0xffc0cb,
	plum: 0xdda0dd,
	powderblue: 0xb0e0e6,
	purple: 8388736,
	rebeccapurple: 6697881,
	red: 0xff0000,
	rosybrown: 0xbc8f8f,
	royalblue: 4286945,
	saddlebrown: 9127187,
	salmon: 0xfa8072,
	sandybrown: 0xf4a460,
	seagreen: 3050327,
	seashell: 0xfff5ee,
	sienna: 0xa0522d,
	silver: 0xc0c0c0,
	skyblue: 8900331,
	slateblue: 6970061,
	slategray: 7372944,
	slategrey: 7372944,
	snow: 0xfffafa,
	springgreen: 65407,
	steelblue: 4620980,
	tan: 0xd2b48c,
	teal: 32896,
	thistle: 0xd8bfd8,
	tomato: 0xff6347,
	turquoise: 4251856,
	violet: 0xee82ee,
	wheat: 0xf5deb3,
	white: 0xffffff,
	whitesmoke: 0xf5f5f5,
	yellow: 0xffff00,
	yellowgreen: 0x9acd32
};
Ni(Fi, $i, {
	copy(e) {
		return Object.assign(new this.constructor(), this, e);
	},
	displayable() {
		return this.rgb().displayable();
	},
	hex: Yi,
	formatHex: Yi,
	formatHex8: Xi,
	formatHsl: Zi,
	formatRgb: Qi,
	toString: Qi
});
function Yi() {
	return this.rgb().formatHex();
}
function Xi() {
	return this.rgb().formatHex8();
}
function Zi() {
	return fa(this).formatHsl();
}
function Qi() {
	return this.rgb().formatRgb();
}
function $i(e) {
	var t, n;
	return e = (e + "").trim().toLowerCase(), (t = Vi.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? ea(t) : n === 3 ? new ia(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? ta(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? ta(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = Hi.exec(e)) ? new ia(t[1], t[2], t[3], 1) : (t = Ui.exec(e)) ? new ia(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Wi.exec(e)) ? ta(t[1], t[2], t[3], t[4]) : (t = Gi.exec(e)) ? ta(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = Ki.exec(e)) ? da(t[1], t[2] / 100, t[3] / 100, 1) : (t = qi.exec(e)) ? da(t[1], t[2] / 100, t[3] / 100, t[4]) : Ji.hasOwnProperty(e) ? ea(Ji[e]) : e === "transparent" ? new ia(NaN, NaN, NaN, 0) : null;
}
function ea(e) {
	return new ia(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function ta(e, t, n, r) {
	return r <= 0 && (e = t = n = NaN), new ia(e, t, n, r);
}
function na(e) {
	return e instanceof Fi || (e = $i(e)), e ? (e = e.rgb(), new ia(e.r, e.g, e.b, e.opacity)) : new ia();
}
function ra(e, t, n, r) {
	return arguments.length === 1 ? na(e) : new ia(e, t, n, r ?? 1);
}
function ia(e, t, n, r) {
	this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
Ni(ia, ra, Pi(Fi, {
	brighter(e) {
		return e = e == null ? Li : Li ** +e, new ia(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? Ii : Ii ** +e, new ia(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	rgb() {
		return this;
	},
	clamp() {
		return new ia(la(this.r), la(this.g), la(this.b), ca(this.opacity));
	},
	displayable() {
		return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
	},
	hex: aa,
	formatHex: aa,
	formatHex8: oa,
	formatRgb: sa,
	toString: sa
}));
function aa() {
	return `#${ua(this.r)}${ua(this.g)}${ua(this.b)}`;
}
function oa() {
	return `#${ua(this.r)}${ua(this.g)}${ua(this.b)}${ua((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function sa() {
	let e = ca(this.opacity);
	return `${e === 1 ? "rgb(" : "rgba("}${la(this.r)}, ${la(this.g)}, ${la(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function ca(e) {
	return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function la(e) {
	return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function ua(e) {
	return e = la(e), (e < 16 ? "0" : "") + e.toString(16);
}
function da(e, t, n, r) {
	return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new ma(e, t, n, r);
}
function fa(e) {
	if (e instanceof ma) return new ma(e.h, e.s, e.l, e.opacity);
	if (e instanceof Fi || (e = $i(e)), !e) return new ma();
	if (e instanceof ma) return e;
	e = e.rgb();
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = Math.min(t, n, r), a = Math.max(t, n, r), o = NaN, s = a - i, c = (a + i) / 2;
	return s ? (o = t === a ? (n - r) / s + (n < r) * 6 : n === a ? (r - t) / s + 2 : (t - n) / s + 4, s /= c < .5 ? a + i : 2 - a - i, o *= 60) : s = c > 0 && c < 1 ? 0 : o, new ma(o, s, c, e.opacity);
}
function pa(e, t, n, r) {
	return arguments.length === 1 ? fa(e) : new ma(e, t, n, r ?? 1);
}
function ma(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
Ni(ma, pa, Pi(Fi, {
	brighter(e) {
		return e = e == null ? Li : Li ** +e, new ma(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? Ii : Ii ** +e, new ma(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < .5 ? n : 1 - n) * t, i = 2 * n - r;
		return new ia(_a(e >= 240 ? e - 240 : e + 120, i, r), _a(e, i, r), _a(e < 120 ? e + 240 : e - 120, i, r), this.opacity);
	},
	clamp() {
		return new ma(ha(this.h), ga(this.s), ga(this.l), ca(this.opacity));
	},
	displayable() {
		return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
	},
	formatHsl() {
		let e = ca(this.opacity);
		return `${e === 1 ? "hsl(" : "hsla("}${ha(this.h)}, ${ga(this.s) * 100}%, ${ga(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
	}
}));
function ha(e) {
	return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function ga(e) {
	return Math.max(0, Math.min(1, e || 0));
}
function _a(e, t, n) {
	return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/constant.js
var va = (e) => () => e;
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/color.js
function ya(e, t) {
	return function(n) {
		return e + n * t;
	};
}
function ba(e, t, n) {
	return e **= +n, t = t ** +n - e, n = 1 / n, function(r) {
		return (e + r * t) ** +n;
	};
}
function xa(e, t) {
	var n = t - e;
	return n ? ya(e, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n) : va(isNaN(e) ? t : e);
}
function Sa(e) {
	return (e = +e) == 1 ? Ca : function(t, n) {
		return n - t ? ba(t, n, e) : va(isNaN(t) ? n : t);
	};
}
function Ca(e, t) {
	var n = t - e;
	return n ? ya(e, n) : va(isNaN(e) ? t : e);
}
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/rgb.js
var wa = (function e(t) {
	var n = Sa(t);
	function r(e, t) {
		var r = n((e = ra(e)).r, (t = ra(t)).r), i = n(e.g, t.g), a = n(e.b, t.b), o = Ca(e.opacity, t.opacity);
		return function(t) {
			return e.r = r(t), e.g = i(t), e.b = a(t), e.opacity = o(t), e + "";
		};
	}
	return r.gamma = e, r;
})(1);
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/number.js
function Ta(e, t) {
	return e = +e, t = +t, function(n) {
		return e * (1 - n) + t * n;
	};
}
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/string.js
var Ea = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Da = new RegExp(Ea.source, "g");
function Oa(e) {
	return function() {
		return e;
	};
}
function ka(e) {
	return function(t) {
		return e(t) + "";
	};
}
function Aa(e, t) {
	var n = Ea.lastIndex = Da.lastIndex = 0, r, i, a, o = -1, s = [], c = [];
	for (e += "", t += ""; (r = Ea.exec(e)) && (i = Da.exec(t));) (a = i.index) > n && (a = t.slice(n, a), s[o] ? s[o] += a : s[++o] = a), (r = r[0]) === (i = i[0]) ? s[o] ? s[o] += i : s[++o] = i : (s[++o] = null, c.push({
		i: o,
		x: Ta(r, i)
	})), n = Da.lastIndex;
	return n < t.length && (a = t.slice(n), s[o] ? s[o] += a : s[++o] = a), s.length < 2 ? c[0] ? ka(c[0].x) : Oa(t) : (t = c.length, function(e) {
		for (var n = 0, r; n < t; ++n) s[(r = c[n]).i] = r.x(e);
		return s.join("");
	});
}
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/transform/decompose.js
var ja = 180 / Math.PI, Ma = {
	translateX: 0,
	translateY: 0,
	rotate: 0,
	skewX: 0,
	scaleX: 1,
	scaleY: 1
};
function Na(e, t, n, r, i, a) {
	var o, s, c;
	return (o = Math.sqrt(e * e + t * t)) && (e /= o, t /= o), (c = e * n + t * r) && (n -= e * c, r -= t * c), (s = Math.sqrt(n * n + r * r)) && (n /= s, r /= s, c /= s), e * r < t * n && (e = -e, t = -t, c = -c, o = -o), {
		translateX: i,
		translateY: a,
		rotate: Math.atan2(t, e) * ja,
		skewX: Math.atan(c) * ja,
		scaleX: o,
		scaleY: s
	};
}
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/transform/parse.js
var Pa;
function Fa(e) {
	let t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
	return t.isIdentity ? Ma : Na(t.a, t.b, t.c, t.d, t.e, t.f);
}
function Ia(e) {
	return e == null || (Pa ||= document.createElementNS("http://www.w3.org/2000/svg", "g"), Pa.setAttribute("transform", e), !(e = Pa.transform.baseVal.consolidate())) ? Ma : (e = e.matrix, Na(e.a, e.b, e.c, e.d, e.e, e.f));
}
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/transform/index.js
function La(e, t, n, r) {
	function i(e) {
		return e.length ? e.pop() + " " : "";
	}
	function a(e, r, i, a, o, s) {
		if (e !== i || r !== a) {
			var c = o.push("translate(", null, t, null, n);
			s.push({
				i: c - 4,
				x: Ta(e, i)
			}, {
				i: c - 2,
				x: Ta(r, a)
			});
		} else (i || a) && o.push("translate(" + i + t + a + n);
	}
	function o(e, t, n, a) {
		e === t ? t && n.push(i(n) + "rotate(" + t + r) : (e - t > 180 ? t += 360 : t - e > 180 && (e += 360), a.push({
			i: n.push(i(n) + "rotate(", null, r) - 2,
			x: Ta(e, t)
		}));
	}
	function s(e, t, n, a) {
		e === t ? t && n.push(i(n) + "skewX(" + t + r) : a.push({
			i: n.push(i(n) + "skewX(", null, r) - 2,
			x: Ta(e, t)
		});
	}
	function c(e, t, n, r, a, o) {
		if (e !== n || t !== r) {
			var s = a.push(i(a) + "scale(", null, ",", null, ")");
			o.push({
				i: s - 4,
				x: Ta(e, n)
			}, {
				i: s - 2,
				x: Ta(t, r)
			});
		} else (n !== 1 || r !== 1) && a.push(i(a) + "scale(" + n + "," + r + ")");
	}
	return function(t, n) {
		var r = [], i = [];
		return t = e(t), n = e(n), a(t.translateX, t.translateY, n.translateX, n.translateY, r, i), o(t.rotate, n.rotate, r, i), s(t.skewX, n.skewX, r, i), c(t.scaleX, t.scaleY, n.scaleX, n.scaleY, r, i), t = n = null, function(e) {
			for (var t = -1, n = i.length, a; ++t < n;) r[(a = i[t]).i] = a.x(e);
			return r.join("");
		};
	};
}
var Ra = La(Fa, "px, ", "px)", "deg)"), za = La(Ia, ", ", ")", ")"), Ba = 0, Va = 0, Ha = 0, Ua = 1e3, Wa, Ga, Ka = 0, qa = 0, Ja = 0, Ya = typeof performance == "object" && performance.now ? performance : Date, Xa = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
	setTimeout(e, 17);
};
function Za() {
	return qa ||= (Xa(Qa), Ya.now() + Ja);
}
function Qa() {
	qa = 0;
}
function $a() {
	this._call = this._time = this._next = null;
}
$a.prototype = eo.prototype = {
	constructor: $a,
	restart: function(e, t, n) {
		if (typeof e != "function") throw TypeError("callback is not a function");
		n = (n == null ? Za() : +n) + (t == null ? 0 : +t), !this._next && Ga !== this && (Ga ? Ga._next = this : Wa = this, Ga = this), this._call = e, this._time = n, ao();
	},
	stop: function() {
		this._call && (this._call = null, this._time = 1e400, ao());
	}
};
function eo(e, t, n) {
	var r = new $a();
	return r.restart(e, t, n), r;
}
function to() {
	Za(), ++Ba;
	for (var e = Wa, t; e;) (t = qa - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
	--Ba;
}
function no() {
	qa = (Ka = Ya.now()) + Ja, Ba = Va = 0;
	try {
		to();
	} finally {
		Ba = 0, io(), qa = 0;
	}
}
function ro() {
	var e = Ya.now(), t = e - Ka;
	t > Ua && (Ja -= t, Ka = e);
}
function io() {
	for (var e, t = Wa, n, r = 1e400; t;) t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Wa = n);
	Ga = e, ao(r);
}
function ao(e) {
	Ba || (Va &&= clearTimeout(Va), e - qa > 24 ? (e < 1e400 && (Va = setTimeout(no, e - Ya.now() - Ja)), Ha &&= clearInterval(Ha)) : (Ha ||= (Ka = Ya.now(), setInterval(ro, Ua)), Ba = 1, Xa(no)));
}
// node_modules/.pnpm/d3-timer@3.0.1/node_modules/d3-timer/src/timeout.js
function oo(e, t, n) {
	var r = new $a();
	return t = t == null ? 0 : +t, r.restart((n) => {
		r.stop(), e(n + t);
	}, t, n), r;
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/schedule.js
var so = An("start", "end", "cancel", "interrupt"), co = [];
function lo(e, t, n, r, i, a) {
	var o = e.__transition;
	if (!o) e.__transition = {};
	else if (n in o) return;
	mo(e, n, {
		name: t,
		index: r,
		group: i,
		on: so,
		tween: co,
		time: a.time,
		delay: a.delay,
		duration: a.duration,
		ease: a.ease,
		timer: null,
		state: 0
	});
}
function uo(e, t) {
	var n = po(e, t);
	if (n.state > 0) throw Error("too late; already scheduled");
	return n;
}
function fo(e, t) {
	var n = po(e, t);
	if (n.state > 3) throw Error("too late; already running");
	return n;
}
function po(e, t) {
	var n = e.__transition;
	if (!n || !(n = n[t])) throw Error("transition not found");
	return n;
}
function mo(e, t, n) {
	var r = e.__transition, i;
	r[t] = n, n.timer = eo(a, 0, n.time);
	function a(e) {
		n.state = 1, n.timer.restart(o, n.delay, n.time), n.delay <= e && o(e - n.delay);
	}
	function o(a) {
		var l, u, d, f;
		if (n.state !== 1) return c();
		for (l in r) if (f = r[l], f.name === n.name) {
			if (f.state === 3) return oo(o);
			f.state === 4 ? (f.state = 6, f.timer.stop(), f.on.call("interrupt", e, e.__data__, f.index, f.group), delete r[l]) : +l < t && (f.state = 6, f.timer.stop(), f.on.call("cancel", e, e.__data__, f.index, f.group), delete r[l]);
		}
		if (oo(function() {
			n.state === 3 && (n.state = 4, n.timer.restart(s, n.delay, n.time), s(a));
		}), n.state = 2, n.on.call("start", e, e.__data__, n.index, n.group), n.state === 2) {
			for (n.state = 3, i = Array(d = n.tween.length), l = 0, u = -1; l < d; ++l) (f = n.tween[l].value.call(e, e.__data__, n.index, n.group)) && (i[++u] = f);
			i.length = u + 1;
		}
	}
	function s(t) {
		for (var r = t < n.duration ? n.ease.call(null, t / n.duration) : (n.timer.restart(c), n.state = 5, 1), a = -1, o = i.length; ++a < o;) i[a].call(e, r);
		n.state === 5 && (n.on.call("end", e, e.__data__, n.index, n.group), c());
	}
	function c() {
		for (var i in n.state = 6, n.timer.stop(), delete r[t], r) return;
		delete e.__transition;
	}
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/interrupt.js
function ho(e, t) {
	var n = e.__transition, r, i, a = !0, o;
	if (n) {
		for (o in t = t == null ? null : t + "", n) (r = n[o]).name === t ? (i = r.state > 2 && r.state < 5, r.state = 6, r.timer.stop(), r.on.call(i ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[o]) : a = !1;
		a && delete e.__transition;
	}
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/tween.js
function go(e, t) {
	var n, r;
	return function() {
		var i = fo(this, e), a = i.tween;
		if (a !== n) {
			r = n = a;
			for (var o = 0, s = r.length; o < s; ++o) if (r[o].name === t) {
				r = r.slice(), r.splice(o, 1);
				break;
			}
		}
		i.tween = r;
	};
}
function _o(e, t, n) {
	var r, i;
	if (typeof n != "function") throw Error();
	return function() {
		var a = fo(this, e), o = a.tween;
		if (o !== r) {
			i = (r = o).slice();
			for (var s = {
				name: t,
				value: n
			}, c = 0, l = i.length; c < l; ++c) if (i[c].name === t) {
				i[c] = s;
				break;
			}
			c === l && i.push(s);
		}
		a.tween = i;
	};
}
function vo(e, t) {
	var n = this._id;
	if (e += "", arguments.length < 2) {
		for (var r = po(this.node(), n).tween, i = 0, a = r.length, o; i < a; ++i) if ((o = r[i]).name === e) return o.value;
		return null;
	}
	return this.each((t == null ? go : _o)(n, e, t));
}
function yo(e, t, n) {
	var r = e._id;
	return e.each(function() {
		var e = fo(this, r);
		(e.value ||= {})[t] = n.apply(this, arguments);
	}), function(e) {
		return po(e, r).value[t];
	};
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/interpolate.js
function bo(e, t) {
	var n;
	return (typeof t == "number" ? Ta : t instanceof $i ? wa : (n = $i(t)) ? (t = n, wa) : Aa)(e, t);
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/attr.js
function xo(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function So(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function Co(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = this.getAttribute(e);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function wo(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = this.getAttributeNS(e.space, e.local);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function To(e, t, n) {
	var r, i, a;
	return function() {
		var o, s = n(this), c;
		return s == null ? void this.removeAttribute(e) : (o = this.getAttribute(e), c = s + "", o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s)));
	};
}
function Eo(e, t, n) {
	var r, i, a;
	return function() {
		var o, s = n(this), c;
		return s == null ? void this.removeAttributeNS(e.space, e.local) : (o = this.getAttributeNS(e.space, e.local), c = s + "", o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s)));
	};
}
function Do(e, t) {
	var n = In(e), r = n === "transform" ? za : bo;
	return this.attrTween(e, typeof t == "function" ? (n.local ? Eo : To)(n, r, yo(this, "attr." + e, t)) : t == null ? (n.local ? So : xo)(n) : (n.local ? wo : Co)(n, r, t));
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/attrTween.js
function Oo(e, t) {
	return function(n) {
		this.setAttribute(e, t.call(this, n));
	};
}
function ko(e, t) {
	return function(n) {
		this.setAttributeNS(e.space, e.local, t.call(this, n));
	};
}
function Ao(e, t) {
	var n, r;
	function i() {
		var i = t.apply(this, arguments);
		return i !== r && (n = (r = i) && ko(e, i)), n;
	}
	return i._value = t, i;
}
function jo(e, t) {
	var n, r;
	function i() {
		var i = t.apply(this, arguments);
		return i !== r && (n = (r = i) && Oo(e, i)), n;
	}
	return i._value = t, i;
}
function Mo(e, t) {
	var n = "attr." + e;
	if (arguments.length < 2) return (n = this.tween(n)) && n._value;
	if (t == null) return this.tween(n, null);
	if (typeof t != "function") throw Error();
	var r = In(e);
	return this.tween(n, (r.local ? Ao : jo)(r, t));
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/delay.js
function No(e, t) {
	return function() {
		uo(this, e).delay = +t.apply(this, arguments);
	};
}
function Po(e, t) {
	return t = +t, function() {
		uo(this, e).delay = t;
	};
}
function Fo(e) {
	var t = this._id;
	return arguments.length ? this.each((typeof e == "function" ? No : Po)(t, e)) : po(this.node(), t).delay;
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/duration.js
function Io(e, t) {
	return function() {
		fo(this, e).duration = +t.apply(this, arguments);
	};
}
function Lo(e, t) {
	return t = +t, function() {
		fo(this, e).duration = t;
	};
}
function Ro(e) {
	var t = this._id;
	return arguments.length ? this.each((typeof e == "function" ? Io : Lo)(t, e)) : po(this.node(), t).duration;
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/ease.js
function zo(e, t) {
	if (typeof t != "function") throw Error();
	return function() {
		fo(this, e).ease = t;
	};
}
function Bo(e) {
	var t = this._id;
	return arguments.length ? this.each(zo(t, e)) : po(this.node(), t).ease;
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/easeVarying.js
function Vo(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		if (typeof n != "function") throw Error();
		fo(this, e).ease = n;
	};
}
function Ho(e) {
	if (typeof e != "function") throw Error();
	return this.each(Vo(this._id, e));
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/filter.js
function Uo(e) {
	typeof e != "function" && (e = Jn(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
	return new vs(r, this._parents, this._name, this._id);
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/merge.js
function Wo(e) {
	if (e._id !== this._id) throw Error();
	for (var t = this._groups, n = e._groups, r = t.length, i = n.length, a = Math.min(r, i), o = Array(r), s = 0; s < a; ++s) for (var c = t[s], l = n[s], u = c.length, d = o[s] = Array(u), f, p = 0; p < u; ++p) (f = c[p] || l[p]) && (d[p] = f);
	for (; s < r; ++s) o[s] = t[s];
	return new vs(o, this._parents, this._name, this._id);
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/on.js
function Go(e) {
	return (e + "").trim().split(/^|\s+/).every(function(e) {
		var t = e.indexOf(".");
		return t >= 0 && (e = e.slice(0, t)), !e || e === "start";
	});
}
function Ko(e, t, n) {
	var r, i, a = Go(t) ? uo : fo;
	return function() {
		var o = a(this, e), s = o.on;
		s !== r && (i = (r = s).copy()).on(t, n), o.on = i;
	};
}
function qo(e, t) {
	var n = this._id;
	return arguments.length < 2 ? po(this.node(), n).on.on(e) : this.each(Ko(n, e, t));
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/remove.js
function Jo(e) {
	return function() {
		var t = this.parentNode;
		for (var n in this.__transition) if (+n !== e) return;
		t && t.removeChild(this);
	};
}
function Yo() {
	return this.on("end.remove", Jo(this._id));
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/select.js
function Xo(e) {
	var t = this._name, n = this._id;
	typeof e != "function" && (e = Vn(e));
	for (var r = this._groups, i = r.length, a = Array(i), o = 0; o < i; ++o) for (var s = r[o], c = s.length, l = a[o] = Array(c), u, d, f = 0; f < c; ++f) (u = s[f]) && (d = e.call(u, u.__data__, f, s)) && ("__data__" in u && (d.__data__ = u.__data__), l[f] = d, lo(l[f], t, n, f, l, po(u, n)));
	return new vs(a, this._parents, t, n);
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/selectAll.js
function Zo(e) {
	var t = this._name, n = this._id;
	typeof e != "function" && (e = Gn(e));
	for (var r = this._groups, i = r.length, a = [], o = [], s = 0; s < i; ++s) for (var c = r[s], l = c.length, u, d = 0; d < l; ++d) if (u = c[d]) {
		for (var f = e.call(u, u.__data__, d, c), p, m = po(u, n), h = 0, g = f.length; h < g; ++h) (p = f[h]) && lo(p, t, n, h, f, m);
		a.push(f), o.push(u);
	}
	return new vs(a, o, t, n);
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/selection.js
var Qo = ji.prototype.constructor;
function $o() {
	return new Qo(this._groups, this._parents);
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/style.js
function es(e, t) {
	var n, r, i;
	return function() {
		var a = Rr(this, e), o = (this.style.removeProperty(e), Rr(this, e));
		return a === o ? null : a === n && o === r ? i : i = t(n = a, r = o);
	};
}
function ts(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function ns(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = Rr(this, e);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function rs(e, t, n) {
	var r, i, a;
	return function() {
		var o = Rr(this, e), s = n(this), c = s + "";
		return s ?? (c = s = (this.style.removeProperty(e), Rr(this, e))), o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s));
	};
}
function is(e, t) {
	var n, r, i, a = "style." + t, o = "end." + a, s;
	return function() {
		var c = fo(this, e), l = c.on, u = c.value[a] == null ? s ||= ts(t) : void 0;
		(l !== n || i !== u) && (r = (n = l).copy()).on(o, i = u), c.on = r;
	};
}
function as(e, t, n) {
	var r = (e += "") == "transform" ? Ra : bo;
	return t == null ? this.styleTween(e, es(e, r)).on("end.style." + e, ts(e)) : typeof t == "function" ? this.styleTween(e, rs(e, r, yo(this, "style." + e, t))).each(is(this._id, e)) : this.styleTween(e, ns(e, r, t), n).on("end.style." + e, null);
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/styleTween.js
function os(e, t, n) {
	return function(r) {
		this.style.setProperty(e, t.call(this, r), n);
	};
}
function ss(e, t, n) {
	var r, i;
	function a() {
		var a = t.apply(this, arguments);
		return a !== i && (r = (i = a) && os(e, a, n)), r;
	}
	return a._value = t, a;
}
function cs(e, t, n) {
	var r = "style." + (e += "");
	if (arguments.length < 2) return (r = this.tween(r)) && r._value;
	if (t == null) return this.tween(r, null);
	if (typeof t != "function") throw Error();
	return this.tween(r, ss(e, t, n ?? ""));
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/text.js
function ls(e) {
	return function() {
		this.textContent = e;
	};
}
function us(e) {
	return function() {
		var t = e(this);
		this.textContent = t ?? "";
	};
}
function ds(e) {
	return this.tween("text", typeof e == "function" ? us(yo(this, "text", e)) : ls(e == null ? "" : e + ""));
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/textTween.js
function fs(e) {
	return function(t) {
		this.textContent = e.call(this, t);
	};
}
function ps(e) {
	var t, n;
	function r() {
		var r = e.apply(this, arguments);
		return r !== n && (t = (n = r) && fs(r)), t;
	}
	return r._value = e, r;
}
function ms(e) {
	var t = "text";
	if (arguments.length < 1) return (t = this.tween(t)) && t._value;
	if (e == null) return this.tween(t, null);
	if (typeof e != "function") throw Error();
	return this.tween(t, ps(e));
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/transition.js
function hs() {
	for (var e = this._name, t = this._id, n = ys(), r = this._groups, i = r.length, a = 0; a < i; ++a) for (var o = r[a], s = o.length, c, l = 0; l < s; ++l) if (c = o[l]) {
		var u = po(c, t);
		lo(c, e, n, l, o, {
			time: u.time + u.delay + u.duration,
			delay: 0,
			duration: u.duration,
			ease: u.ease
		});
	}
	return new vs(r, this._parents, e, n);
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/end.js
function gs() {
	var e, t, n = this, r = n._id, i = n.size();
	return new Promise(function(a, o) {
		var s = { value: o }, c = { value: function() {
			--i === 0 && a();
		} };
		n.each(function() {
			var n = fo(this, r), i = n.on;
			i !== e && (t = (e = i).copy(), t._.cancel.push(s), t._.interrupt.push(s), t._.end.push(c)), n.on = t;
		}), i === 0 && a();
	});
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/index.js
var _s = 0;
function vs(e, t, n, r) {
	this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function ys() {
	return ++_s;
}
var bs = ji.prototype;
vs.prototype = {
	constructor: vs,
	select: Xo,
	selectAll: Zo,
	selectChild: bs.selectChild,
	selectChildren: bs.selectChildren,
	filter: Uo,
	merge: Wo,
	selection: $o,
	transition: hs,
	call: bs.call,
	nodes: bs.nodes,
	node: bs.node,
	size: bs.size,
	empty: bs.empty,
	each: bs.each,
	on: qo,
	attr: Do,
	attrTween: Mo,
	style: as,
	styleTween: cs,
	text: ds,
	textTween: ms,
	remove: Yo,
	tween: vo,
	delay: Fo,
	duration: Ro,
	ease: Bo,
	easeVarying: Ho,
	end: gs,
	[Symbol.iterator]: bs[Symbol.iterator]
};
// node_modules/.pnpm/d3-ease@3.0.1/node_modules/d3-ease/src/cubic.js
function xs(e) {
	return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/selection/transition.js
var Ss = {
	time: null,
	delay: 0,
	duration: 250,
	ease: xs
};
function Cs(e, t) {
	for (var n; !(n = e.__transition) || !(n = n[t]);) if (!(e = e.parentNode)) throw Error(`transition ${t} not found`);
	return n;
}
ji.prototype.interrupt = function(e) {
	return this.each(function() {
		ho(this, e);
	});
}, ji.prototype.transition = function(e) {
	var t, n;
	e instanceof vs ? (t = e._id, e = e._name) : (t = ys(), (n = Ss).time = Za(), e = e == null ? null : e + "");
	for (var r = this._groups, i = r.length, a = 0; a < i; ++a) for (var o = r[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && lo(c, e, t, l, o, n || Cs(c, t));
	return new vs(r, this._parents, e, t);
};
// node_modules/.pnpm/d3-brush@3.0.0/node_modules/d3-brush/src/brush.js
var { abs: ws, max: Ts, min: Es } = Math;
["w", "e"].map(Ds), ["n", "s"].map(Ds), [
	"n",
	"w",
	"e",
	"s",
	"nw",
	"ne",
	"sw",
	"se"
].map(Ds);
function Ds(e) {
	return { type: e };
}
// node_modules/.pnpm/d3-path@3.1.0/node_modules/d3-path/src/path.js
var Os = Math.PI, ks = 2 * Os, As = 1e-6, js = ks - As;
function Ms(e) {
	this._ += e[0];
	for (let t = 1, n = e.length; t < n; ++t) this._ += arguments[t] + e[t];
}
function Ns(e) {
	let t = Math.floor(e);
	if (!(t >= 0)) throw Error(`invalid digits: ${e}`);
	if (t > 15) return Ms;
	let n = 10 ** t;
	return function(e) {
		this._ += e[0];
		for (let t = 1, r = e.length; t < r; ++t) this._ += Math.round(arguments[t] * n) / n + e[t];
	};
}
var Ps = class {
	constructor(e) {
		this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = e == null ? Ms : Ns(e);
	}
	moveTo(e, t) {
		this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +t}`;
	}
	closePath() {
		this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`);
	}
	lineTo(e, t) {
		this._append`L${this._x1 = +e},${this._y1 = +t}`;
	}
	quadraticCurveTo(e, t, n, r) {
		this._append`Q${+e},${+t},${this._x1 = +n},${this._y1 = +r}`;
	}
	bezierCurveTo(e, t, n, r, i, a) {
		this._append`C${+e},${+t},${+n},${+r},${this._x1 = +i},${this._y1 = +a}`;
	}
	arcTo(e, t, n, r, i) {
		if (e = +e, t = +t, n = +n, r = +r, i = +i, i < 0) throw Error(`negative radius: ${i}`);
		let a = this._x1, o = this._y1, s = n - e, c = r - t, l = a - e, u = o - t, d = l * l + u * u;
		if (this._x1 === null) this._append`M${this._x1 = e},${this._y1 = t}`;
		else if (d > As) {
			if (!(Math.abs(u * s - c * l) > As) || !i) this._append`L${this._x1 = e},${this._y1 = t}`;
			else {
				let f = n - a, p = r - o, m = s * s + c * c, h = f * f + p * p, g = Math.sqrt(m), _ = Math.sqrt(d), v = i * Math.tan((Os - Math.acos((m + d - h) / (2 * g * _))) / 2), y = v / _, b = v / g;
				Math.abs(y - 1) > As && this._append`L${e + y * l},${t + y * u}`, this._append`A${i},${i},0,0,${+(u * f > l * p)},${this._x1 = e + b * s},${this._y1 = t + b * c}`;
			}
		}
	}
	arc(e, t, n, r, i, a) {
		if (e = +e, t = +t, n = +n, a = !!a, n < 0) throw Error(`negative radius: ${n}`);
		let o = n * Math.cos(r), s = n * Math.sin(r), c = e + o, l = t + s, u = 1 ^ a, d = a ? r - i : i - r;
		this._x1 === null ? this._append`M${c},${l}` : (Math.abs(this._x1 - c) > As || Math.abs(this._y1 - l) > As) && this._append`L${c},${l}`, n && (d < 0 && (d = d % ks + ks), d > js ? this._append`A${n},${n},0,1,${u},${e - o},${t - s}A${n},${n},0,1,${u},${this._x1 = c},${this._y1 = l}` : d > As && this._append`A${n},${n},0,${+(d >= Os)},${u},${this._x1 = e + n * Math.cos(i)},${this._y1 = t + n * Math.sin(i)}`);
	}
	rect(e, t, n, r) {
		this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +t}h${n = +n}v${+r}h${-n}Z`;
	}
	toString() {
		return this._;
	}
};
Ps.prototype;
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/constant.js
function Fs(e) {
	return function() {
		return e;
	};
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/math.js
var Is = Math.abs, Ls = Math.atan2, Rs = Math.cos, zs = Math.max, Bs = Math.min, Vs = Math.sin, Hs = Math.sqrt, Us = 1e-12, Ws = Math.PI, Gs = Ws / 2, Ks = 2 * Ws;
function qs(e) {
	return e > 1 ? 0 : e < -1 ? Ws : Math.acos(e);
}
function Js(e) {
	return e >= 1 ? Gs : e <= -1 ? -Gs : Math.asin(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/path.js
function Ys(e) {
	let t = 3;
	return e.digits = function(n) {
		if (!arguments.length) return t;
		if (n == null) t = null;
		else {
			let e = Math.floor(n);
			if (!(e >= 0)) throw RangeError(`invalid digits: ${n}`);
			t = e;
		}
		return e;
	}, () => new Ps(t);
}
Array.prototype.slice;
function Xs(e) {
	return typeof e == "object" && "length" in e ? e : Array.from(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/linear.js
function Zs(e) {
	this._context = e;
}
Zs.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._point = 0;
	},
	lineEnd: function() {
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1: this._point = 2;
			default: this._context.lineTo(e, t);
		}
	}
};
function Qs(e) {
	return new Zs(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/point.js
function $s(e) {
	return e[0];
}
function ec(e) {
	return e[1];
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/line.js
function tc(e, t) {
	var n = Fs(!0), r = null, i = Qs, a = null, o = Ys(s);
	e = typeof e == "function" ? e : e === void 0 ? $s : Fs(e), t = typeof t == "function" ? t : t === void 0 ? ec : Fs(t);
	function s(s) {
		var c, l = (s = Xs(s)).length, u, d = !1, f;
		for (r ?? (a = i(f = o())), c = 0; c <= l; ++c) !(c < l && n(u = s[c], c, s)) === d && ((d = !d) ? a.lineStart() : a.lineEnd()), d && a.point(+e(u, c, s), +t(u, c, s));
		if (f) return a = null, f + "" || null;
	}
	return s.x = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : Fs(+t), s) : e;
	}, s.y = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : Fs(+e), s) : t;
	}, s.defined = function(e) {
		return arguments.length ? (n = typeof e == "function" ? e : Fs(!!e), s) : n;
	}, s.curve = function(e) {
		return arguments.length ? (i = e, r != null && (a = i(r)), s) : i;
	}, s.context = function(e) {
		return arguments.length ? (e == null ? r = a = null : a = i(r = e), s) : r;
	}, s;
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/bump.js
var nc = class {
	constructor(e, t) {
		this._context = e, this._x = t;
	}
	areaStart() {
		this._line = 0;
	}
	areaEnd() {
		this._line = NaN;
	}
	lineStart() {
		this._point = 0;
	}
	lineEnd() {
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	}
	point(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1: this._point = 2;
			default: this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + e) / 2, this._y0, this._x0, t, e, t) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + t) / 2, e, this._y0, e, t);
		}
		this._x0 = e, this._y0 = t;
	}
};
function rc(e) {
	return new nc(e, !0);
}
function ic(e) {
	return new nc(e, !1);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/noop.js
function ac() {}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/basis.js
function oc(e, t, n) {
	e._context.bezierCurveTo((2 * e._x0 + e._x1) / 3, (2 * e._y0 + e._y1) / 3, (e._x0 + 2 * e._x1) / 3, (e._y0 + 2 * e._y1) / 3, (e._x0 + 4 * e._x1 + t) / 6, (e._y0 + 4 * e._y1 + n) / 6);
}
function sc(e) {
	this._context = e;
}
sc.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 3: oc(this, this._x1, this._y1);
			case 2: this._context.lineTo(this._x1, this._y1);
		}
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1:
				this._point = 2;
				break;
			case 2: this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
			default: oc(this, e, t);
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
};
function cc(e) {
	return new sc(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/basisClosed.js
function lc(e) {
	this._context = e;
}
lc.prototype = {
	areaStart: ac,
	areaEnd: ac,
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 1:
				this._context.moveTo(this._x2, this._y2), this._context.closePath();
				break;
			case 2:
				this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
				break;
			case 3: this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4);
		}
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._x2 = e, this._y2 = t;
				break;
			case 1:
				this._point = 2, this._x3 = e, this._y3 = t;
				break;
			case 2:
				this._point = 3, this._x4 = e, this._y4 = t, this._context.moveTo((this._x0 + 4 * this._x1 + e) / 6, (this._y0 + 4 * this._y1 + t) / 6);
				break;
			default: oc(this, e, t);
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
};
function uc(e) {
	return new lc(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/basisOpen.js
function dc(e) {
	this._context = e;
}
dc.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
	},
	lineEnd: function() {
		(this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1;
				break;
			case 1:
				this._point = 2;
				break;
			case 2:
				this._point = 3;
				var n = (this._x0 + 4 * this._x1 + e) / 6, r = (this._y0 + 4 * this._y1 + t) / 6;
				this._line ? this._context.lineTo(n, r) : this._context.moveTo(n, r);
				break;
			case 3: this._point = 4;
			default: oc(this, e, t);
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
};
function fc(e) {
	return new dc(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/bundle.js
function pc(e, t) {
	this._basis = new sc(e), this._beta = t;
}
pc.prototype = {
	lineStart: function() {
		this._x = [], this._y = [], this._basis.lineStart();
	},
	lineEnd: function() {
		var e = this._x, t = this._y, n = e.length - 1;
		if (n > 0) for (var r = e[0], i = t[0], a = e[n] - r, o = t[n] - i, s = -1, c; ++s <= n;) c = s / n, this._basis.point(this._beta * e[s] + (1 - this._beta) * (r + c * a), this._beta * t[s] + (1 - this._beta) * (i + c * o));
		this._x = this._y = null, this._basis.lineEnd();
	},
	point: function(e, t) {
		this._x.push(+e), this._y.push(+t);
	}
};
var mc = (function e(t) {
	function n(e) {
		return t === 1 ? new sc(e) : new pc(e, t);
	}
	return n.beta = function(t) {
		return e(+t);
	}, n;
})(.85);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/cardinal.js
function hc(e, t, n) {
	e._context.bezierCurveTo(e._x1 + e._k * (e._x2 - e._x0), e._y1 + e._k * (e._y2 - e._y0), e._x2 + e._k * (e._x1 - t), e._y2 + e._k * (e._y1 - n), e._x2, e._y2);
}
function gc(e, t) {
	this._context = e, this._k = (1 - t) / 6;
}
gc.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 2:
				this._context.lineTo(this._x2, this._y2);
				break;
			case 3: hc(this, this._x1, this._y1);
		}
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1:
				this._point = 2, this._x1 = e, this._y1 = t;
				break;
			case 2: this._point = 3;
			default: hc(this, e, t);
		}
		this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var _c = (function e(t) {
	function n(e) {
		return new gc(e, t);
	}
	return n.tension = function(t) {
		return e(+t);
	}, n;
})(0);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/cardinalClosed.js
function vc(e, t) {
	this._context = e, this._k = (1 - t) / 6;
}
vc.prototype = {
	areaStart: ac,
	areaEnd: ac,
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 1:
				this._context.moveTo(this._x3, this._y3), this._context.closePath();
				break;
			case 2:
				this._context.lineTo(this._x3, this._y3), this._context.closePath();
				break;
			case 3: this.point(this._x3, this._y3), this.point(this._x4, this._y4), this.point(this._x5, this._y5);
		}
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._x3 = e, this._y3 = t;
				break;
			case 1:
				this._point = 2, this._context.moveTo(this._x4 = e, this._y4 = t);
				break;
			case 2:
				this._point = 3, this._x5 = e, this._y5 = t;
				break;
			default: hc(this, e, t);
		}
		this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var yc = (function e(t) {
	function n(e) {
		return new vc(e, t);
	}
	return n.tension = function(t) {
		return e(+t);
	}, n;
})(0);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/cardinalOpen.js
function bc(e, t) {
	this._context = e, this._k = (1 - t) / 6;
}
bc.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0;
	},
	lineEnd: function() {
		(this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1;
				break;
			case 1:
				this._point = 2;
				break;
			case 2:
				this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
				break;
			case 3: this._point = 4;
			default: hc(this, e, t);
		}
		this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var xc = (function e(t) {
	function n(e) {
		return new bc(e, t);
	}
	return n.tension = function(t) {
		return e(+t);
	}, n;
})(0);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/catmullRom.js
function Sc(e, t, n) {
	var r = e._x1, i = e._y1, a = e._x2, o = e._y2;
	if (e._l01_a > 1e-12) {
		var s = 2 * e._l01_2a + 3 * e._l01_a * e._l12_a + e._l12_2a, c = 3 * e._l01_a * (e._l01_a + e._l12_a);
		r = (r * s - e._x0 * e._l12_2a + e._x2 * e._l01_2a) / c, i = (i * s - e._y0 * e._l12_2a + e._y2 * e._l01_2a) / c;
	}
	if (e._l23_a > 1e-12) {
		var l = 2 * e._l23_2a + 3 * e._l23_a * e._l12_a + e._l12_2a, u = 3 * e._l23_a * (e._l23_a + e._l12_a);
		a = (a * l + e._x1 * e._l23_2a - t * e._l12_2a) / u, o = (o * l + e._y1 * e._l23_2a - n * e._l12_2a) / u;
	}
	e._context.bezierCurveTo(r, i, a, o, e._x2, e._y2);
}
function Cc(e, t) {
	this._context = e, this._alpha = t;
}
Cc.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 2:
				this._context.lineTo(this._x2, this._y2);
				break;
			case 3: this.point(this._x2, this._y2);
		}
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		if (e = +e, t = +t, this._point) {
			var n = this._x2 - e, r = this._y2 - t;
			this._l23_a = Math.sqrt(this._l23_2a = (n * n + r * r) ** +this._alpha);
		}
		switch (this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1:
				this._point = 2;
				break;
			case 2: this._point = 3;
			default: Sc(this, e, t);
		}
		this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var wc = (function e(t) {
	function n(e) {
		return t ? new Cc(e, t) : new gc(e, 0);
	}
	return n.alpha = function(t) {
		return e(+t);
	}, n;
})(.5);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/catmullRomClosed.js
function Tc(e, t) {
	this._context = e, this._alpha = t;
}
Tc.prototype = {
	areaStart: ac,
	areaEnd: ac,
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 1:
				this._context.moveTo(this._x3, this._y3), this._context.closePath();
				break;
			case 2:
				this._context.lineTo(this._x3, this._y3), this._context.closePath();
				break;
			case 3: this.point(this._x3, this._y3), this.point(this._x4, this._y4), this.point(this._x5, this._y5);
		}
	},
	point: function(e, t) {
		if (e = +e, t = +t, this._point) {
			var n = this._x2 - e, r = this._y2 - t;
			this._l23_a = Math.sqrt(this._l23_2a = (n * n + r * r) ** +this._alpha);
		}
		switch (this._point) {
			case 0:
				this._point = 1, this._x3 = e, this._y3 = t;
				break;
			case 1:
				this._point = 2, this._context.moveTo(this._x4 = e, this._y4 = t);
				break;
			case 2:
				this._point = 3, this._x5 = e, this._y5 = t;
				break;
			default: Sc(this, e, t);
		}
		this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var Ec = (function e(t) {
	function n(e) {
		return t ? new Tc(e, t) : new vc(e, 0);
	}
	return n.alpha = function(t) {
		return e(+t);
	}, n;
})(.5);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/catmullRomOpen.js
function Dc(e, t) {
	this._context = e, this._alpha = t;
}
Dc.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
	},
	lineEnd: function() {
		(this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		if (e = +e, t = +t, this._point) {
			var n = this._x2 - e, r = this._y2 - t;
			this._l23_a = Math.sqrt(this._l23_2a = (n * n + r * r) ** +this._alpha);
		}
		switch (this._point) {
			case 0:
				this._point = 1;
				break;
			case 1:
				this._point = 2;
				break;
			case 2:
				this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
				break;
			case 3: this._point = 4;
			default: Sc(this, e, t);
		}
		this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var Oc = (function e(t) {
	function n(e) {
		return t ? new Dc(e, t) : new bc(e, 0);
	}
	return n.alpha = function(t) {
		return e(+t);
	}, n;
})(.5);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/linearClosed.js
function kc(e) {
	this._context = e;
}
kc.prototype = {
	areaStart: ac,
	areaEnd: ac,
	lineStart: function() {
		this._point = 0;
	},
	lineEnd: function() {
		this._point && this._context.closePath();
	},
	point: function(e, t) {
		e = +e, t = +t, this._point ? this._context.lineTo(e, t) : (this._point = 1, this._context.moveTo(e, t));
	}
};
function Ac(e) {
	return new kc(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/monotone.js
function jc(e) {
	return e < 0 ? -1 : 1;
}
function Mc(e, t, n) {
	var r = e._x1 - e._x0, i = t - e._x1, a = (e._y1 - e._y0) / (r || i < 0 && -0), o = (n - e._y1) / (i || r < 0 && -0), s = (a * i + o * r) / (r + i);
	return (jc(a) + jc(o)) * Math.min(Math.abs(a), Math.abs(o), .5 * Math.abs(s)) || 0;
}
function Nc(e, t) {
	var n = e._x1 - e._x0;
	return n ? (3 * (e._y1 - e._y0) / n - t) / 2 : t;
}
function Pc(e, t, n) {
	var r = e._x0, i = e._y0, a = e._x1, o = e._y1, s = (a - r) / 3;
	e._context.bezierCurveTo(r + s, i + s * t, a - s, o - s * n, a, o);
}
function Fc(e) {
	this._context = e;
}
Fc.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 2:
				this._context.lineTo(this._x1, this._y1);
				break;
			case 3: Pc(this, this._t0, Nc(this, this._t0));
		}
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		var n = NaN;
		if (e = +e, t = +t, e !== this._x1 || t !== this._y1) {
			switch (this._point) {
				case 0:
					this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
					break;
				case 1:
					this._point = 2;
					break;
				case 2:
					this._point = 3, Pc(this, Nc(this, n = Mc(this, e, t)), n);
					break;
				default: Pc(this, this._t0, n = Mc(this, e, t));
			}
			this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t, this._t0 = n;
		}
	}
};
function Ic(e) {
	this._context = new Lc(e);
}
(Ic.prototype = Object.create(Fc.prototype)).point = function(e, t) {
	Fc.prototype.point.call(this, t, e);
};
function Lc(e) {
	this._context = e;
}
Lc.prototype = {
	moveTo: function(e, t) {
		this._context.moveTo(t, e);
	},
	closePath: function() {
		this._context.closePath();
	},
	lineTo: function(e, t) {
		this._context.lineTo(t, e);
	},
	bezierCurveTo: function(e, t, n, r, i, a) {
		this._context.bezierCurveTo(t, e, r, n, a, i);
	}
};
function Rc(e) {
	return new Fc(e);
}
function zc(e) {
	return new Ic(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/natural.js
function Bc(e) {
	this._context = e;
}
Bc.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x = [], this._y = [];
	},
	lineEnd: function() {
		var e = this._x, t = this._y, n = e.length;
		if (n) {
			if (this._line ? this._context.lineTo(e[0], t[0]) : this._context.moveTo(e[0], t[0]), n === 2) this._context.lineTo(e[1], t[1]);
			else for (var r = Vc(e), i = Vc(t), a = 0, o = 1; o < n; ++a, ++o) this._context.bezierCurveTo(r[0][a], i[0][a], r[1][a], i[1][a], e[o], t[o]);
		}
		(this._line || this._line !== 0 && n === 1) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null;
	},
	point: function(e, t) {
		this._x.push(+e), this._y.push(+t);
	}
};
function Vc(e) {
	var t, n = e.length - 1, r, i = Array(n), a = Array(n), o = Array(n);
	for (i[0] = 0, a[0] = 2, o[0] = e[0] + 2 * e[1], t = 1; t < n - 1; ++t) i[t] = 1, a[t] = 4, o[t] = 4 * e[t] + 2 * e[t + 1];
	for (i[n - 1] = 2, a[n - 1] = 7, o[n - 1] = 8 * e[n - 1] + e[n], t = 1; t < n; ++t) r = i[t] / a[t - 1], a[t] -= r, o[t] -= r * o[t - 1];
	for (i[n - 1] = o[n - 1] / a[n - 1], t = n - 2; t >= 0; --t) i[t] = (o[t] - i[t + 1]) / a[t];
	for (a[n - 1] = (e[n] + i[n - 1]) / 2, t = 0; t < n - 1; ++t) a[t] = 2 * e[t + 1] - i[t + 1];
	return [i, a];
}
function Hc(e) {
	return new Bc(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/step.js
function Uc(e, t) {
	this._context = e, this._t = t;
}
Uc.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x = this._y = NaN, this._point = 0;
	},
	lineEnd: function() {
		0 < this._t && this._t < 1 && this._point === 2 && this._context.lineTo(this._x, this._y), (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line);
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1: this._point = 2;
			default: if (this._t <= 0) this._context.lineTo(this._x, t), this._context.lineTo(e, t);
			else {
				var n = this._x * (1 - this._t) + e * this._t;
				this._context.lineTo(n, this._y), this._context.lineTo(n, t);
			}
		}
		this._x = e, this._y = t;
	}
};
function Wc(e) {
	return new Uc(e, .5);
}
function Gc(e) {
	return new Uc(e, 0);
}
function Kc(e) {
	return new Uc(e, 1);
}
// node_modules/.pnpm/d3-zoom@3.0.0/node_modules/d3-zoom/src/transform.js
function qc(e, t, n) {
	this.k = e, this.x = t, this.y = n;
}
qc.prototype = {
	constructor: qc,
	scale: function(e) {
		return e === 1 ? this : new qc(this.k * e, this.x, this.y);
	},
	translate: function(e, t) {
		return e === 0 & t === 0 ? this : new qc(this.k, this.x + this.k * e, this.y + this.k * t);
	},
	apply: function(e) {
		return [e[0] * this.k + this.x, e[1] * this.k + this.y];
	},
	applyX: function(e) {
		return e * this.k + this.x;
	},
	applyY: function(e) {
		return e * this.k + this.y;
	},
	invert: function(e) {
		return [(e[0] - this.x) / this.k, (e[1] - this.y) / this.k];
	},
	invertX: function(e) {
		return (e - this.x) / this.k;
	},
	invertY: function(e) {
		return (e - this.y) / this.k;
	},
	rescaleX: function(e) {
		return e.copy().domain(e.range().map(this.invertX, this).map(e.invert, e));
	},
	rescaleY: function(e) {
		return e.copy().domain(e.range().map(this.invertY, this).map(e.invert, e));
	},
	toString: function() {
		return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
	}
};
var Jc = new qc(1, 0, 0);
Yc.prototype = qc.prototype;
function Yc(e) {
	for (; !e.__zoom;) if (!(e = e.parentNode)) return Jc;
	return e.__zoom;
}
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-OHR5NZHT.mjs
var Xc = /* @__PURE__ */ i((e) => {
	let { securityLevel: t } = B(), n = V("body");
	return t === "sandbox" && (n = V((V(`#i${e}`).node()?.contentDocument ?? document).body)), n.select(`#${e}`);
}, "selectSvgElement"), Zc = Object.freeze({
	left: 0,
	top: 0,
	width: 16,
	height: 16
}), Qc = Object.freeze({
	rotate: 0,
	vFlip: !1,
	hFlip: !1
}), $c = Object.freeze({
	...Zc,
	...Qc
}), el = Object.freeze({
	...$c,
	body: "",
	hidden: !1
}), tl = Object.freeze({
	width: null,
	height: null
}), nl = Object.freeze({
	...tl,
	...Qc
}), rl = (e, t, n, r = "") => {
	let i = e.split(":");
	if (e.slice(0, 1) === "@") {
		if (i.length < 2 || i.length > 3) return null;
		r = i.shift().slice(1);
	}
	if (i.length > 3 || !i.length) return null;
	if (i.length > 1) {
		let e = i.pop(), n = i.pop(), a = {
			provider: i.length > 0 ? i[0] : r,
			prefix: n,
			name: e
		};
		return t && !il(a) ? null : a;
	}
	let a = i[0], o = a.split("-");
	if (o.length > 1) {
		let e = {
			provider: r,
			prefix: o.shift(),
			name: o.join("-")
		};
		return t && !il(e) ? null : e;
	}
	if (n && r === "") {
		let e = {
			provider: r,
			prefix: "",
			name: a
		};
		return t && !il(e, n) ? null : e;
	}
	return null;
}, il = (e, t) => e ? !!((t && e.prefix === "" || e.prefix) && e.name) : !1;
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/icon/transformations.js
function al(e, t) {
	let n = {};
	!e.hFlip != !t.hFlip && (n.hFlip = !0), !e.vFlip != !t.vFlip && (n.vFlip = !0);
	let r = ((e.rotate || 0) + (t.rotate || 0)) % 4;
	return r && (n.rotate = r), n;
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/icon/merge.js
function ol(e, t) {
	let n = al(e, t);
	for (let r in el) r in Qc ? r in e && !(r in n) && (n[r] = Qc[r]) : r in t ? n[r] = t[r] : r in e && (n[r] = e[r]);
	return n;
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/icon-set/tree.js
function sl(e, t) {
	let n = e.icons, r = e.aliases || Object.create(null), i = Object.create(null);
	function a(e) {
		if (n[e]) return i[e] = [];
		if (!(e in i)) {
			i[e] = null;
			let t = r[e] && r[e].parent, n = t && a(t);
			n && (i[e] = [t].concat(n));
		}
		return i[e];
	}
	return (t || Object.keys(n).concat(Object.keys(r))).forEach(a), i;
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/icon-set/get-icon.js
function cl(e, t, n) {
	let r = e.icons, i = e.aliases || Object.create(null), a = {};
	function o(e) {
		a = ol(r[e] || i[e], a);
	}
	return o(t), n.forEach(o), ol(e, a);
}
function ll(e, t) {
	if (e.icons[t]) return cl(e, t, []);
	let n = sl(e, [t])[t];
	return n ? cl(e, t, n) : null;
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/svg/size.js
var ul = /(-?[0-9.]*[0-9]+[0-9.]*)/g, dl = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function fl(e, t, n) {
	if (t === 1) return e;
	if (n ||= 100, typeof e == "number") return Math.ceil(e * t * n) / n;
	if (typeof e != "string") return e;
	let r = e.split(ul);
	if (r === null || !r.length) return e;
	let i = [], a = r.shift(), o = dl.test(a);
	for (;;) {
		if (o) {
			let e = parseFloat(a);
			isNaN(e) ? i.push(a) : i.push(Math.ceil(e * t * n) / n);
		} else i.push(a);
		if (a = r.shift(), a === void 0) return i.join("");
		o = !o;
	}
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/svg/defs.js
function pl(e, t = "defs") {
	let n = "", r = e.indexOf("<" + t);
	for (; r >= 0;) {
		let i = e.indexOf(">", r), a = e.indexOf("</" + t);
		if (i === -1 || a === -1) break;
		let o = e.indexOf(">", a);
		if (o === -1) break;
		n += e.slice(i + 1, a).trim(), e = e.slice(0, r).trim() + e.slice(o + 1);
	}
	return {
		defs: n,
		content: e
	};
}
function ml(e, t) {
	return e ? "<defs>" + e + "</defs>" + t : t;
}
function hl(e, t, n) {
	let r = pl(e);
	return ml(r.defs, t + r.content + n);
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/svg/build.js
var gl = (e) => e === "unset" || e === "undefined" || e === "none";
function _l(e, t) {
	let n = {
		...$c,
		...e
	}, r = {
		...nl,
		...t
	}, i = {
		left: n.left,
		top: n.top,
		width: n.width,
		height: n.height
	}, a = n.body;
	[n, r].forEach((e) => {
		let t = [], n = e.hFlip, r = e.vFlip, o = e.rotate;
		n ? r ? o += 2 : (t.push("translate(" + (i.width + i.left).toString() + " " + (0 - i.top).toString() + ")"), t.push("scale(-1 1)"), i.top = i.left = 0) : r && (t.push("translate(" + (0 - i.left).toString() + " " + (i.height + i.top).toString() + ")"), t.push("scale(1 -1)"), i.top = i.left = 0);
		let s;
		switch (o < 0 && (o -= Math.floor(o / 4) * 4), o %= 4, o) {
			case 1:
				s = i.height / 2 + i.top, t.unshift("rotate(90 " + s.toString() + " " + s.toString() + ")");
				break;
			case 2:
				t.unshift("rotate(180 " + (i.width / 2 + i.left).toString() + " " + (i.height / 2 + i.top).toString() + ")");
				break;
			case 3: s = i.width / 2 + i.left, t.unshift("rotate(-90 " + s.toString() + " " + s.toString() + ")");
		}
		o % 2 == 1 && (i.left !== i.top && (s = i.left, i.left = i.top, i.top = s), i.width !== i.height && (s = i.width, i.width = i.height, i.height = s)), t.length && (a = hl(a, "<g transform=\"" + t.join(" ") + "\">", "</g>"));
	});
	let o = r.width, s = r.height, c = i.width, l = i.height, u, d;
	o === null ? (d = s === null ? "1em" : s === "auto" ? l : s, u = fl(d, c / l)) : (u = o === "auto" ? c : o, d = s === null ? fl(u, l / c) : s === "auto" ? l : s);
	let f = {}, p = (e, t) => {
		gl(t) || (f[e] = t.toString());
	};
	p("width", u), p("height", d);
	let m = [
		i.left,
		i.top,
		c,
		l
	];
	return f.viewBox = m.join(" "), {
		attributes: f,
		viewBox: m,
		body: a
	};
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/svg/id.js
var vl = /\sid="(\S+)"/g, yl = /* @__PURE__ */ new Map();
function bl(e) {
	e = e.replace(/[0-9]+$/, "") || "a";
	let t = yl.get(e) || 0;
	return yl.set(e, t + 1), t ? `${e}${t}` : e;
}
function xl(e) {
	let t = [], n;
	for (; n = vl.exec(e);) t.push(n[1]);
	if (!t.length) return e;
	let r = "suffix" + (Math.random() * 16777216 | Date.now()).toString(16);
	return t.forEach((t) => {
		let n = bl(t), i = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		e = e.replace(RegExp("([#;\"])(" + i + ")([\")]|\\.[a-z])", "g"), "$1" + n + r + "$3");
	}), e = e.replace(new RegExp(r, "g"), ""), e;
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/svg/html.js
function Sl(e, t) {
	let n = e.indexOf("xlink:") === -1 ? "" : " xmlns:xlink=\"http://www.w3.org/1999/xlink\"";
	for (let e in t) n += " " + e + "=\"" + t[e] + "\"";
	return "<svg xmlns=\"http://www.w3.org/2000/svg\"" + n + ">" + e + "</svg>";
}
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-R3KSYZAL.mjs
var Cl = {
	body: "<g><rect width=\"80\" height=\"80\" style=\"fill: #087ebf; stroke-width: 0px;\"/><text transform=\"translate(21.16 64.67)\" style=\"fill: #fff; font-family: ArialMT, Arial; font-size: 67.75px;\"><tspan x=\"0\" y=\"0\">?</tspan></text></g>",
	height: 80,
	width: 80
}, wl = /* @__PURE__ */ new Map(), Tl = /* @__PURE__ */ new Map(), El = /* @__PURE__ */ i((e) => {
	for (let t of e) {
		if (!t.name) throw Error("Invalid icon loader. Must have a \"name\" property with non-empty string value.");
		if (l.debug("Registering icon pack:", t.name), "loader" in t) Tl.set(t.name, t.loader);
		else if ("icons" in t) wl.set(t.name, t.icons);
		else throw l.error("Invalid icon loader:", t), Error("Invalid icon loader. Must have either \"icons\" or \"loader\" property.");
	}
}, "registerIconPacks"), Dl = /* @__PURE__ */ i((e) => wl.has(e) || Tl.has(e), "isIconPackRegistered"), Ol = /* @__PURE__ */ i(async (e, t) => {
	let n = rl(e, !0, t !== void 0);
	if (!n) throw Error(`Invalid icon name: ${e}`);
	let r = n.prefix || t;
	if (!r) throw Error(`Icon name must contain a prefix: ${e}`);
	let i = wl.get(r);
	if (!i) {
		let e = Tl.get(r);
		if (!e) throw Error(`Icon set not found: ${n.prefix}`);
		try {
			i = {
				...await e(),
				prefix: r
			}, wl.set(r, i);
		} catch (e) {
			throw l.error(e), Error(`Failed to load icon set: ${n.prefix}`);
		}
	}
	let a = ll(i, n.name);
	if (!a) throw Error(`Icon not found: ${e}`);
	return a;
}, "getRegisteredIconData"), kl = /* @__PURE__ */ i(async (e) => {
	try {
		return await Ol(e), !0;
	} catch {
		return !1;
	}
}, "isIconAvailable"), Al = /* @__PURE__ */ i(async (e, t, n) => {
	let r;
	try {
		r = await Ol(e, t?.fallbackPrefix);
	} catch (e) {
		l.error(e), r = Cl;
	}
	let i = _l(r, t);
	return At(Sl(xl(i.body), {
		...i.attributes,
		...n
	}), z());
}, "getIconSVG"), jl = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.BLANK_URL = e.relativeFirstCharacters = e.whitespaceEscapeCharsRegex = e.urlSchemeRegex = e.ctrlCharactersRegex = e.htmlCtrlEntityRegex = e.htmlEntitiesRegex = e.invalidProtocolRegex = void 0, e.invalidProtocolRegex = /^([^\w]*)(javascript|data|vbscript)/im, e.htmlEntitiesRegex = /&#(\w+)(^\w|;)?/g, e.htmlCtrlEntityRegex = /&(newline|tab);/gi, e.ctrlCharactersRegex = /[\u0000-\u001F\u007F-\u009F\u2000-\u200D\uFEFF]/gim, e.urlSchemeRegex = /^.+(:|&colon;)/gim, e.whitespaceEscapeCharsRegex = /(\\|%5[cC])((%(6[eE]|72|74))|[nrt])/g, e.relativeFirstCharacters = [".", "/"], e.BLANK_URL = "about:blank";
})), Ml = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.sanitizeUrl = o;
	var t = jl();
	function n(e) {
		return t.relativeFirstCharacters.indexOf(e[0]) > -1;
	}
	function r(e) {
		return e.replace(t.ctrlCharactersRegex, "").replace(t.htmlEntitiesRegex, function(e, t) {
			return String.fromCharCode(t);
		});
	}
	function i(e) {
		return URL.canParse(e);
	}
	function a(e) {
		try {
			return decodeURIComponent(e);
		} catch {
			return e;
		}
	}
	function o(e) {
		if (!e) return t.BLANK_URL;
		var o, s = a(e.trim());
		do
			s = r(s).replace(t.htmlCtrlEntityRegex, "").replace(t.ctrlCharactersRegex, "").replace(t.whitespaceEscapeCharsRegex, "").trim(), s = a(s), o = s.match(t.ctrlCharactersRegex) || s.match(t.htmlEntitiesRegex) || s.match(t.htmlCtrlEntityRegex) || s.match(t.whitespaceEscapeCharsRegex);
		while (o && o.length > 0);
		var c = s;
		if (!c) return t.BLANK_URL;
		if (n(c)) return c;
		var l = c.trimStart(), u = l.match(t.urlSchemeRegex);
		if (!u) return c;
		var d = u[0].toLowerCase().trim();
		if (t.invalidProtocolRegex.test(d)) return t.BLANK_URL;
		var f = l.replace(/\\/g, "/");
		if (d === "mailto:" || d.includes("://")) return f;
		if (d === "http:" || d === "https:") {
			if (!i(f)) return t.BLANK_URL;
			var p = new URL(f);
			return p.protocol = p.protocol.toLowerCase(), p.hostname = p.hostname.toLowerCase(), p.toString();
		}
		return f;
	}
}));
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isPlainObject.mjs
function Nl(e) {
	if (typeof e != "object" || !e) return !1;
	if (Object.getPrototypeOf(e) === null) return !0;
	if (Object.prototype.toString.call(e) !== "[object Object]") {
		let t = e[Symbol.toStringTag];
		return t == null || !Object.getOwnPropertyDescriptor(e, Symbol.toStringTag)?.writable ? !1 : e.toString() === `[object ${t}]`;
	}
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/predicate/isLength.mjs
function Pl(e) {
	return Number.isSafeInteger(e) && e >= 0;
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isArrayLike.mjs
function Fl(e) {
	return e != null && typeof e != "function" && Pl(e.length);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/_internal/isUnsafeProperty.mjs
function Il(e) {
	return e === "__proto__";
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/_internal/hasOwn.mjs
var Ll = Object.prototype.hasOwnProperty;
function Rl(e, t) {
	return Ll.call(e, t);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/predicate/isPrimitive.mjs
function zl(e) {
	return e == null || typeof e != "object" && typeof e != "function";
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/_internal/getTag.mjs
function Bl(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/_internal/tags.mjs
var Vl = "[object RegExp]", Hl = "[object String]", Ul = "[object Number]", Wl = "[object Boolean]", Gl = "[object Arguments]", Kl = "[object Symbol]", ql = "[object Date]", Jl = "[object Map]", Yl = "[object Set]", Xl = "[object Array]", Zl = "[object ArrayBuffer]", Ql = "[object Object]", $l = "[object DataView]", eu = "[object Uint8Array]", tu = "[object Uint8ClampedArray]", nu = "[object Uint16Array]", ru = "[object Uint32Array]", iu = "[object Int8Array]", au = "[object Int16Array]", ou = "[object Int32Array]", su = "[object Float32Array]", cu = "[object Float64Array]", lu = typeof globalThis == "object" && globalThis || typeof window == "object" && window || typeof self == "object" && self || typeof global == "object" && global || (function() {
	return this;
})();
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/predicate/isBuffer.mjs
function uu(e) {
	return lu.Buffer !== void 0 && lu.Buffer.isBuffer(e);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isBuffer.mjs
function du(e) {
	return uu(e);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/predicate/isTypedArray.mjs
function fu(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isTypedArray.mjs
function pu(e) {
	return fu(e);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/_internal/getSymbols.mjs
function mu(e) {
	return Object.getOwnPropertySymbols(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/object/cloneDeepWith.mjs
function hu(e, t) {
	return gu(e, void 0, e, /* @__PURE__ */ new Map(), t);
}
function gu(e, t, n, r, i) {
	if (i != null) {
		let a = i(e, t, n, r);
		if (a !== void 0) return a;
	}
	if (zl(e)) return e;
	if (r.has(e)) return r.get(e);
	if (Array.isArray(e)) {
		let t = Array(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = gu(e[a], a, n, r, i);
		return Rl(e, "index") && (t.index = e.index), Rl(e, "input") && (t.input = e.input), t;
	}
	if (e instanceof Date) return new Date(e.getTime());
	if (e instanceof RegExp) {
		let t = new RegExp(e.source, e.flags);
		return t.lastIndex = e.lastIndex, t;
	}
	if (e instanceof Map) {
		let t = /* @__PURE__ */ new Map();
		return r.set(e, t), e.forEach((e, a) => {
			t.set(a, gu(e, a, n, r, i));
		}), t;
	}
	if (e instanceof Set) {
		let t = /* @__PURE__ */ new Set();
		return r.set(e, t), e.forEach((e) => {
			t.add(gu(e, void 0, n, r, i));
		}), t;
	}
	if (du(e)) return e.subarray();
	if (pu(e)) {
		let t = new (Object.getPrototypeOf(e)).constructor(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = gu(e[a], a, n, r, i);
		return t;
	}
	if (e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
	if (e instanceof DataView) {
		let t = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
		return r.set(e, t), _u(t, e, n, r, i), t;
	}
	if (typeof File < "u" && e instanceof File) {
		let t = new File([e], e.name, { type: e.type });
		return r.set(e, t), _u(t, e, n, r, i), t;
	}
	if (typeof Blob < "u" && e instanceof Blob) {
		let t = new Blob([e], { type: e.type });
		return r.set(e, t), _u(t, e, n, r, i), t;
	}
	let a = Bl(e);
	if (a === "[object Error]") return e === n ? {} : e;
	switch (a) {
		case Ul:
		case Hl:
		case Wl: {
			let t = new e.constructor(e.valueOf());
			return r.set(e, t), _u(t, e, n, r, i), t;
		}
		case Gl: {
			let t = {};
			return r.set(e, t), _u(t, e, n, r, i), t.length = e.length, t[Symbol.iterator] = e[Symbol.iterator], t;
		}
	}
	if (typeof e == "object" && vu(a)) {
		let t = a === "[object Object]" && typeof e.constructor != "function" ? {} : Object.create(Object.getPrototypeOf(e));
		return r.set(e, t), _u(t, e, n, r, i), t;
	}
	return e;
}
function _u(e, t, n, r, i) {
	let a = [...Object.keys(t), ...mu(t)];
	for (let o = 0; o < a.length; o++) {
		let s = a[o], c = Object.getOwnPropertyDescriptor(e, s);
		(c == null || c.writable) && (e[s] = gu(t[s], s, n, r, i));
	}
}
function vu(e) {
	switch (e) {
		case Gl:
		case Xl:
		case Zl:
		case $l:
		case Wl:
		case ql:
		case su:
		case cu:
		case iu:
		case au:
		case ou:
		case Jl:
		case Ul:
		case Ql:
		case Vl:
		case Yl:
		case Hl:
		case Kl:
		case eu:
		case tu:
		case nu:
		case ru: return !0;
		default: return !1;
	}
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/object/cloneDeep.mjs
function yu(e) {
	return hu(e);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isArguments.mjs
function bu(e) {
	return typeof e == "object" && !!e && Bl(e) === "[object Arguments]";
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isObjectLike.mjs
function xu(e) {
	return typeof e == "object" && !!e;
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isArrayLikeObject.mjs
function Su(e) {
	return xu(e) && Fl(e);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/_internal/isPrototype.mjs
function Cu(e) {
	let t = e?.constructor;
	return e === (typeof t == "function" ? t.prototype : Object.prototype);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/function/memoize.mjs
function wu(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError("Expected a function");
	let n = function(...r) {
		let i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		let o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (wu.Cache || Map)(), n;
}
wu.Cache = Map;
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/_internal/baseClone.mjs
function Tu(e) {
	if (zl(e)) return e;
	if (Array.isArray(e) || fu(e) || e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
	let t = Object.getPrototypeOf(e);
	if (t == null) return Object.assign(Object.create(t), e);
	let n = t.constructor;
	if (e instanceof Date || e instanceof Map || e instanceof Set) return new n(e);
	if (e instanceof RegExp) {
		let t = new n(e);
		return t.lastIndex = e.lastIndex, t;
	}
	if (e instanceof DataView) return new n(e.buffer.slice(0));
	if (e instanceof Error) {
		let t;
		return t = typeof AggregateError < "u" && e instanceof AggregateError ? new n(e.errors, e.message, { cause: e.cause }) : new n(e.message, { cause: e.cause }), t.stack = e.stack, Object.assign(t, e), t;
	}
	if (typeof File < "u" && e instanceof File) return new n([e], e.name, {
		type: e.type,
		lastModified: e.lastModified
	});
	if (typeof e == "object") {
		let n = Object.create(t);
		return Object.assign(n, e);
	}
	return e;
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/object/mergeWith.mjs
function Eu(e, ...t) {
	let n = t.slice(0, -1), r = t[t.length - 1], i = e;
	for (let e = 0; e < n.length; e++) {
		let t = n[e];
		i = Du(i, t, r, /* @__PURE__ */ new Map());
	}
	return i;
}
function Du(e, t, n, r) {
	if (zl(e) && (e = Object(e)), typeof t != "object" || !t) return e;
	if (r.has(t)) return Tu(r.get(t));
	if (r.set(t, e), Array.isArray(t)) {
		t = t.slice();
		for (let e = 0; e < t.length; e++) e in t || (t[e] = void 0);
	}
	let i = [...Object.keys(t), ...mu(t)];
	for (let a = 0; a < i.length; a++) {
		let o = i[a];
		if (Il(o)) continue;
		let s = t[o], c = e[o];
		if (bu(s) && (s = Object.assign({}, s)), bu(c) && (c = Object.assign({}, c)), uu(s) && (s = yu(s)), Array.isArray(s)) {
			if (Array.isArray(c)) {
				let e = [], t = Reflect.ownKeys(c);
				for (let n = 0; n < t.length; n++) {
					let r = t[n];
					e[r] = c[r];
				}
				c = e;
			} else if (Su(c)) {
				let e = [];
				for (let t = 0; t < c.length; t++) e[t] = c[t];
				c = e;
			} else c = [];
		}
		let l = n(c, s, o, e, t, r);
		l === void 0 ? Array.isArray(s) || xu(c) && xu(s) && (Nl(c) || Nl(s) || pu(c) || pu(s)) ? e[o] = Du(c, s, n, r) : c == null && Nl(s) ? e[o] = Du({}, s, n, r) : c == null && pu(s) ? e[o] = yu(s) : (c === void 0 || s !== void 0) && (e[o] = s) : e[o] = l;
	}
	return e;
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/function/noop.mjs
function Ou() {}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/object/merge.mjs
function ku(e, ...t) {
	return Eu(e, ...t, Ou);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isEmpty.mjs
function Au(e) {
	if (e == null) return !0;
	if (Fl(e)) return typeof e.splice != "function" && typeof e != "string" && !uu(e) && !pu(e) && !bu(e) ? !1 : e.length === 0;
	if (typeof e == "object" || typeof e == "function") {
		if (e instanceof Map || e instanceof Set) return e.size === 0;
		let t = Object.keys(e);
		return Cu(e) ? t.filter((e) => e !== "constructor").length === 0 : t.length === 0;
	}
	return !0;
}
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-6MUBBAK2.mjs
var ju = Ml(), Mu = {
	curveBasis: cc,
	curveBasisClosed: uc,
	curveBasisOpen: fc,
	curveBumpX: rc,
	curveBumpY: ic,
	curveBundle: mc,
	curveCardinalClosed: yc,
	curveCardinalOpen: xc,
	curveCardinal: _c,
	curveCatmullRomClosed: Ec,
	curveCatmullRomOpen: Oc,
	curveCatmullRom: wc,
	curveLinear: Qs,
	curveLinearClosed: Ac,
	curveMonotoneX: Rc,
	curveMonotoneY: zc,
	curveNatural: Hc,
	curveStep: Wc,
	curveStepAfter: Kc,
	curveStepBefore: Gc
}, Nu = /\s*(?:(\w+)(?=:):|(\w+))\s*(?:(\w+)|((?:(?!}%{2}).|\r?\n)*))?\s*(?:}%{2})?/gi, Pu = /* @__PURE__ */ i(function(e, t) {
	let n = Fu(e, /(?:init\b)|(?:initialize\b)/), r = {};
	if (Array.isArray(n)) {
		let e = n.map((e) => e.args);
		Ke(e), r = L(r, [...e]);
	} else r = n.args;
	if (!r) return;
	let i = oe(e, t), a = "config";
	return r[a] !== void 0 && (i === "flowchart-v2" && (i = "flowchart"), r[i] = r[a], delete r[a]), r;
}, "detectInit"), Fu = /* @__PURE__ */ i(function(e, t = null) {
	try {
		let n = RegExp(`[%]{2}(?![{]${Nu.source})(?=[}][%]{2}).*
`, "ig");
		e = e.trim().replace(n, "").replace(/'/gm, "\""), l.debug(`Detecting diagram directive${t === null ? "" : " type:" + t} based on the text:${e}`);
		let r, i = [];
		for (; (r = P.exec(e)) !== null;) if (r.index === P.lastIndex && P.lastIndex++, r && !t || t && r[1]?.match(t) || t && r[2]?.match(t)) {
			let e = r[1] ? r[1] : r[2], t = r[3] ? r[3].trim() : r[4] ? JSON.parse(r[4].trim()) : null;
			i.push({
				type: e,
				args: t
			});
		}
		return i.length === 0 ? {
			type: e,
			args: null
		} : i.length === 1 ? i[0] : i;
	} catch (n) {
		return l.error(`ERROR: ${n.message} - Unable to parse directive type: '${t}' based on the text: '${e}'`), {
			type: void 0,
			args: null
		};
	}
}, "detectDirective"), Iu = /* @__PURE__ */ i(function(e) {
	return e.replace(P, "");
}, "removeDirectives"), Lu = /* @__PURE__ */ i(function(e, t) {
	for (let [n, r] of t.entries()) if (r.match(e)) return n;
	return -1;
}, "isSubstringInArray");
function Ru(e, t) {
	return e ? Mu[`curve${e.charAt(0).toUpperCase() + e.slice(1)}`] ?? t : t;
}
i(Ru, "interpolateToCurve");
function zu(e, t) {
	let n = e.trim();
	if (n) return t.securityLevel === "loose" ? n : (0, ju.sanitizeUrl)(n);
}
i(zu, "formatUrl");
var Bu = /* @__PURE__ */ i((e, ...t) => {
	let n = e.split("."), r = n.length - 1, i = n[r], a = window;
	for (let t = 0; t < r; t++) if (a = a[n[t]], !a) {
		l.error(`Function name: ${e} not found in window`);
		return;
	}
	a[i](...t);
}, "runFunc");
function Vu(e, t) {
	return !e || !t ? 0 : Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
i(Vu, "distance");
function Hu(e) {
	let t, n = 0;
	return e.forEach((e) => {
		n += Vu(e, t), t = e;
	}), Gu(e, n / 2);
}
i(Hu, "traverseEdge");
function Uu(e) {
	return e.length === 1 ? e[0] : Hu(e);
}
i(Uu, "calcLabelPosition");
var Wu = /* @__PURE__ */ i((e, t = 2) => {
	let n = 10 ** t;
	return Math.round(e * n) / n;
}, "roundNumber"), Gu = /* @__PURE__ */ i((e, t) => {
	let n, r = t;
	for (let t of e) {
		if (n) {
			let e = Vu(t, n);
			if (e === 0) return n;
			if (e < r) r -= e;
			else {
				let i = r / e;
				if (i <= 0) return n;
				if (i >= 1) return {
					x: t.x,
					y: t.y
				};
				if (i > 0 && i < 1) return {
					x: Wu((1 - i) * n.x + i * t.x, 5),
					y: Wu((1 - i) * n.y + i * t.y, 5)
				};
			}
		}
		n = t;
	}
	throw Error("Could not find a suitable point for the given distance");
}, "calculatePoint"), Ku = /* @__PURE__ */ i((e, t, n) => {
	l.info(`our points ${JSON.stringify(t)}`), t[0] !== n && (t = t.reverse());
	let r = Gu(t, 25), i = e ? 10 : 5, a = Math.atan2(t[0].y - r.y, t[0].x - r.x), o = {
		x: 0,
		y: 0
	};
	return o.x = Math.sin(a) * i + (t[0].x + r.x) / 2, o.y = -Math.cos(a) * i + (t[0].y + r.y) / 2, o;
}, "calcCardinalityPosition");
function qu(e, t, n) {
	let r = structuredClone(n);
	l.info("our points", r), t !== "start_left" && t !== "start_right" && r.reverse();
	let i = Gu(r, 25 + e), a = 10 + e * .5, o = Math.atan2(r[0].y - i.y, r[0].x - i.x), s = {
		x: 0,
		y: 0
	};
	return t === "start_left" ? (s.x = Math.sin(o + Math.PI) * a + (r[0].x + i.x) / 2, s.y = -Math.cos(o + Math.PI) * a + (r[0].y + i.y) / 2) : t === "end_right" ? (s.x = Math.sin(o - Math.PI) * a + (r[0].x + i.x) / 2, s.y = -Math.cos(o - Math.PI) * a + (r[0].y + i.y) / 2) : (s.x = Math.sin(o) * a + (r[0].x + i.x) / 2, s.y = -Math.cos(o) * a + (r[0].y + i.y) / 2), s;
}
i(qu, "calcTerminalLabelPosition");
function Ju(e) {
	let t = "", n = "";
	for (let r of e) r !== void 0 && (r.startsWith("color:") || r.startsWith("text-align:") ? n = n + r + ";" : t = t + r + ";");
	return {
		style: t,
		labelStyle: n
	};
}
i(Ju, "getStylesFromArray");
var Yu = 0, Xu = /* @__PURE__ */ i(() => (Yu++, "id-" + Math.random().toString(36).substr(2, 12) + "-" + Yu), "generateId");
function Zu(e) {
	let t = "";
	for (let n = 0; n < e; n++) t += "0123456789abcdef".charAt(Math.floor(Math.random() * 16));
	return t;
}
i(Zu, "makeRandomHex");
var Qu = /* @__PURE__ */ i((e) => Zu(e.length), "random"), $u = /* @__PURE__ */ i(function() {
	return {
		x: 0,
		y: 0,
		fill: void 0,
		anchor: "start",
		style: "#666",
		width: 100,
		height: 100,
		textMargin: 0,
		rx: 0,
		ry: 0,
		valign: void 0,
		text: ""
	};
}, "getTextObj"), ed = /* @__PURE__ */ i(function(e, t) {
	let n = t.text.replace(Yt.lineBreakRegex, " "), [, r] = fd(t.fontSize), i = e.append("text");
	i.attr("x", t.x), i.attr("y", t.y), i.style("text-anchor", t.anchor), i.style("font-family", t.fontFamily), i.style("font-size", r), i.style("font-weight", t.fontWeight), i.attr("fill", t.fill), t.class !== void 0 && i.attr("class", t.class);
	let a = i.append("tspan");
	return a.attr("x", t.x + t.textMargin * 2), a.attr("fill", t.fill), a.text(n), i;
}, "drawSimpleText"), td = wu((e, t, n) => {
	if (!e || (n = Object.assign({
		fontSize: 12,
		fontWeight: 400,
		fontFamily: "Arial",
		joinWith: "<br/>"
	}, n), Yt.hasBreaks(e))) return e;
	let r = e.split(" ").filter(Boolean), i = [], a = "";
	return r.forEach((e, o) => {
		let s = id(`${e} `, n), c = id(a, n);
		if (s > t) {
			let { hyphenatedStrings: r, remainingWord: o } = nd(e, t, "-", n);
			i.push(a, ...r), a = o;
		} else c + s >= t ? (i.push(a), a = e) : a = [a, e].filter(Boolean).join(" ");
		o + 1 === r.length && i.push(a);
	}), i.filter((e) => e !== "").join(n.joinWith);
}, (e, t, n) => `${e}${t}${n.fontSize}${n.fontWeight}${n.fontFamily}${n.joinWith}`), nd = wu((e, t, n = "-", r) => {
	r = Object.assign({
		fontSize: 12,
		fontWeight: 400,
		fontFamily: "Arial",
		margin: 0
	}, r);
	let i = [...e], a = [], o = "";
	return i.forEach((e, s) => {
		let c = `${o}${e}`;
		if (id(c, r) >= t) {
			let e = s + 1, t = i.length === e, r = `${c}${n}`;
			a.push(t ? c : r), o = "";
		} else o = c;
	}), {
		hyphenatedStrings: a,
		remainingWord: o
	};
}, (e, t, n = "-", r) => `${e}${t}${n}${r.fontSize}${r.fontWeight}${r.fontFamily}`);
function rd(e, t) {
	return ad(e, t).height;
}
i(rd, "calculateTextHeight");
function id(e, t) {
	return ad(e, t).width;
}
i(id, "calculateTextWidth");
var ad = wu((e, t) => {
	let { fontSize: n = 12, fontFamily: r = "Arial", fontWeight: i = 400 } = t;
	if (!e) return {
		width: 0,
		height: 0
	};
	let [, a] = fd(n), o = ["sans-serif", r], s = e.split(Yt.lineBreakRegex), c = [], l = V("body");
	if (!l.remove) return {
		width: 0,
		height: 0,
		lineHeight: 0
	};
	let u = l.append("svg");
	for (let e of o) {
		let t = 0, n = {
			width: 0,
			height: 0,
			lineHeight: 0
		};
		for (let r of s) {
			let o = $u();
			o.text = r || "​";
			let s = ed(u, o).style("font-size", a).style("font-weight", i).style("font-family", e), c = (s._groups || s)[0][0].getBBox();
			if (c.width === 0 && c.height === 0) throw Error("svg element not in render tree");
			n.width = Math.round(Math.max(n.width, c.width)), t = Math.round(c.height), n.height += t, n.lineHeight = Math.round(Math.max(n.lineHeight, t));
		}
		c.push(n);
	}
	return u.remove(), c[isNaN(c[1].height) || isNaN(c[1].width) || isNaN(c[1].lineHeight) || c[0].height > c[1].height && c[0].width > c[1].width && c[0].lineHeight > c[1].lineHeight ? 0 : 1];
}, (e, t) => `${e}${t.fontSize}${t.fontWeight}${t.fontFamily}`), od = class {
	constructor(e = !1, t) {
		this.count = 0, this.count = t ? t.length : 0, this.next = e ? () => this.count++ : () => Date.now();
	}
	static {
		i(this, "InitIDGenerator");
	}
}, sd, cd = /* @__PURE__ */ i(function(e) {
	return sd ||= document.createElement("div"), e = escape(e).replace(/%26/g, "&").replace(/%23/g, "#").replace(/%3B/g, ";"), sd.innerHTML = e, unescape(sd.textContent);
}, "entityDecode");
function ld(e) {
	return "str" in e;
}
i(ld, "isDetailedError");
function ud(e) {
	return e instanceof Error ? e.message : String(e);
}
i(ud, "getErrorMessage");
var dd = /* @__PURE__ */ i((e, t, n, r) => {
	if (!r) return;
	let i = e.node()?.getBBox();
	i && e.append("text").text(r).attr("text-anchor", "middle").attr("x", i.x + i.width / 2).attr("y", -n).attr("class", t);
}, "insertTitle"), fd = /* @__PURE__ */ i((e) => {
	if (typeof e == "number") return [e, e + "px"];
	let t = parseInt(e ?? "", 10);
	return Number.isNaN(t) ? [void 0, void 0] : e === String(t) ? [t, e + "px"] : [t, e];
}, "parseFontSize");
function pd(e, t) {
	return ku({}, e, t);
}
i(pd, "cleanAndMerge");
var md = {
	assignWithDepth: L,
	wrapLabel: td,
	calculateTextHeight: rd,
	calculateTextWidth: id,
	calculateTextDimensions: ad,
	cleanAndMerge: pd,
	detectInit: Pu,
	detectDirective: Fu,
	isSubstringInArray: Lu,
	interpolateToCurve: Ru,
	calcLabelPosition: Uu,
	calcCardinalityPosition: Ku,
	calcTerminalLabelPosition: qu,
	formatUrl: zu,
	getStylesFromArray: Ju,
	generateId: Xu,
	random: Qu,
	runFunc: Bu,
	entityDecode: cd,
	insertTitle: dd,
	isLabelCoordinateInPath: yd,
	parseFontSize: fd,
	InitIDGenerator: od
}, hd = /* @__PURE__ */ i(function(e) {
	let t = e;
	return t = t.replace(/style.*:\S*#.*;/g, function(e) {
		return e.substring(0, e.length - 1);
	}), t = t.replace(/classDef.*:\S*#.*;/g, function(e) {
		return e.substring(0, e.length - 1);
	}), t = t.replace(/#\w+;/g, function(e) {
		let t = e.substring(1, e.length - 1);
		return /^\+?\d+$/.test(t) ? "ﬂ°°" + t + "¶ß" : "ﬂ°" + t + "¶ß";
	}), t;
}, "encodeEntities"), gd = /* @__PURE__ */ i(function(e) {
	return e.replace(/ﬂ°°/g, "&#").replace(/ﬂ°/g, "&").replace(/¶ß/g, ";");
}, "decodeEntities"), _d = /* @__PURE__ */ i((e, t, { counter: n = 0, prefix: r, suffix: i }, a) => a || `${r ? `${r}_` : ""}${e}_${t}_${n}${i ? `_${i}` : ""}`, "getEdgeId");
function vd(e) {
	return e ?? null;
}
i(vd, "handleUndefinedAttr");
function yd(e, t) {
	let n = Math.round(e.x), r = Math.round(e.y), i = t.replace(/(\d+\.\d+)/g, (e) => Math.round(parseFloat(e)).toString());
	return i.includes(n.toString()) || i.includes(r.toString());
}
i(yd, "isLabelCoordinateInPath");
// node_modules/.pnpm/marked@16.4.2/node_modules/marked/lib/marked.esm.js
function bd() {
	return {
		async: !1,
		breaks: !1,
		extensions: null,
		gfm: !0,
		hooks: null,
		pedantic: !1,
		renderer: null,
		silent: !1,
		tokenizer: null,
		walkTokens: null
	};
}
var xd = bd();
function Sd(e) {
	xd = e;
}
var Cd = { exec: () => null };
function H(e, t = "") {
	let n = typeof e == "string" ? e : e.source, r = {
		replace: (e, t) => {
			let i = typeof t == "string" ? t : t.source;
			return i = i.replace(Td.caret, "$1"), n = n.replace(e, i), r;
		},
		getRegex: () => new RegExp(n, t)
	};
	return r;
}
var wd = (() => {
	try {
		return !0;
	} catch {
		return !1;
	}
})(), Td = {
	codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm,
	outputLinkReplace: /\\([\[\]])/g,
	indentCodeCompensation: /^(\s+)(?:```)/,
	beginningSpace: /^\s+/,
	endingHash: /#$/,
	startingSpaceChar: /^ /,
	endingSpaceChar: / $/,
	nonSpaceChar: /[^ ]/,
	newLineCharGlobal: /\n/g,
	tabCharGlobal: /\t/g,
	multipleSpaceGlobal: /\s+/g,
	blankLine: /^[ \t]*$/,
	doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
	blockquoteStart: /^ {0,3}>/,
	blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g,
	blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
	listReplaceTabs: /^\t+/,
	listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
	listIsTask: /^\[[ xX]\] /,
	listReplaceTask: /^\[[ xX]\] +/,
	anyLine: /\n.*\n/,
	hrefBrackets: /^<(.*)>$/,
	tableDelimiter: /[:|]/,
	tableAlignChars: /^\||\| *$/g,
	tableRowBlankLine: /\n[ \t]*$/,
	tableAlignRight: /^ *-+: *$/,
	tableAlignCenter: /^ *:-+: *$/,
	tableAlignLeft: /^ *:-+ *$/,
	startATag: /^<a /i,
	endATag: /^<\/a>/i,
	startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
	endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
	startAngleBracket: /^</,
	endAngleBracket: />$/,
	pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
	unicodeAlphaNumeric: /[\p{L}\p{N}]/u,
	escapeTest: /[&<>"']/,
	escapeReplace: /[&<>"']/g,
	escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
	escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
	unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/gi,
	caret: /(^|[^\[])\^/g,
	percentDecode: /%25/g,
	findPipe: /\|/g,
	splitPipe: / \|/,
	slashPipe: /\\\|/g,
	carriageReturn: /\r\n|\r/g,
	spaceLine: /^ +$/gm,
	notSpaceStart: /^\S*/,
	endingNewline: /\n$/,
	listItemRegex: (e) => RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),
	nextBulletRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
	hrRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
	fencesBeginRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}(?:\`\`\`|~~~)`),
	headingBeginRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}#`),
	htmlBeginRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}<(?:[a-z].*>|!--)`, "i")
}, Ed = /^(?:[ \t]*(?:\n|$))+/, Dd = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, Od = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, kd = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, Ad = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, jd = /(?:[*+-]|\d{1,9}[.)])/, Md = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, Nd = H(Md).replace(/bull/g, jd).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), Pd = H(Md).replace(/bull/g, jd).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), Fd = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, Id = /^[^\n]+/, Ld = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/, Rd = H(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", Ld).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), zd = H(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, jd).getRegex(), Bd = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", Vd = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, Hd = H("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", Vd).replace("tag", Bd).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), Ud = H(Fd).replace("hr", kd).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Bd).getRegex(), Wd = {
	blockquote: H(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", Ud).getRegex(),
	code: Dd,
	def: Rd,
	fences: Od,
	heading: Ad,
	hr: kd,
	html: Hd,
	lheading: Nd,
	list: zd,
	newline: Ed,
	paragraph: Ud,
	table: Cd,
	text: Id
}, Gd = H("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", kd).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Bd).getRegex(), Kd = {
	...Wd,
	lheading: Pd,
	table: Gd,
	paragraph: H(Fd).replace("hr", kd).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", Gd).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Bd).getRegex()
}, qd = {
	...Wd,
	html: H("^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:\"[^\"]*\"|'[^']*'|\\s[^'\"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))").replace("comment", Vd).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
	def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
	heading: /^(#{1,6})(.*)(?:\n+|$)/,
	fences: Cd,
	lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
	paragraph: H(Fd).replace("hr", kd).replace("heading", " *#{1,6} *[^\n]").replace("lheading", Nd).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, Jd = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, Yd = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, Xd = /^( {2,}|\\)\n(?!\s*$)/, Zd = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, Qd = /[\p{P}\p{S}]/u, $d = /[\s\p{P}\p{S}]/u, ef = /[^\s\p{P}\p{S}]/u, tf = H(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, $d).getRegex(), nf = /(?!~)[\p{P}\p{S}]/u, rf = /(?!~)[\s\p{P}\p{S}]/u, af = /(?:[^\s\p{P}\p{S}]|~)/u, of = H(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", wd ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex(), sf = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, cf = H(sf, "u").replace(/punct/g, Qd).getRegex(), lf = H(sf, "u").replace(/punct/g, nf).getRegex(), uf = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", df = H(uf, "gu").replace(/notPunctSpace/g, ef).replace(/punctSpace/g, $d).replace(/punct/g, Qd).getRegex(), ff = H(uf, "gu").replace(/notPunctSpace/g, af).replace(/punctSpace/g, rf).replace(/punct/g, nf).getRegex(), pf = H("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, ef).replace(/punctSpace/g, $d).replace(/punct/g, Qd).getRegex(), mf = H(/\\(punct)/, "gu").replace(/punct/g, Qd).getRegex(), hf = H(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), gf = H(Vd).replace("(?:-->|$)", "-->").getRegex(), _f = H("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", gf).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), vf = /(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+[^`]*?`+(?!`)|[^\[\]\\`])*?/, yf = H(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", vf).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), bf = H(/^!?\[(label)\]\[(ref)\]/).replace("label", vf).replace("ref", Ld).getRegex(), xf = H(/^!?\[(ref)\](?:\[\])?/).replace("ref", Ld).getRegex(), Sf = H("reflink|nolink(?!\\()", "g").replace("reflink", bf).replace("nolink", xf).getRegex(), Cf = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, wf = {
	_backpedal: Cd,
	anyPunctuation: mf,
	autolink: hf,
	blockSkip: of,
	br: Xd,
	code: Yd,
	del: Cd,
	emStrongLDelim: cf,
	emStrongRDelimAst: df,
	emStrongRDelimUnd: pf,
	escape: Jd,
	link: yf,
	nolink: xf,
	punctuation: tf,
	reflink: bf,
	reflinkSearch: Sf,
	tag: _f,
	text: Zd,
	url: Cd
}, Tf = {
	...wf,
	link: H(/^!?\[(label)\]\((.*?)\)/).replace("label", vf).getRegex(),
	reflink: H(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", vf).getRegex()
}, Ef = {
	...wf,
	emStrongRDelimAst: ff,
	emStrongLDelim: lf,
	url: H(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol", Cf).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
	_backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
	del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,
	text: H(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol", Cf).getRegex()
}, Df = {
	...Ef,
	br: H(Xd).replace("{2,}", "*").getRegex(),
	text: H(Ef.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, Of = {
	normal: Wd,
	gfm: Kd,
	pedantic: qd
}, kf = {
	normal: wf,
	gfm: Ef,
	breaks: Df,
	pedantic: Tf
}, Af = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}, jf = (e) => Af[e];
function Mf(e, t) {
	if (t) {
		if (Td.escapeTest.test(e)) return e.replace(Td.escapeReplace, jf);
	} else if (Td.escapeTestNoEncode.test(e)) return e.replace(Td.escapeReplaceNoEncode, jf);
	return e;
}
function Nf(e) {
	try {
		e = encodeURI(e).replace(Td.percentDecode, "%");
	} catch {
		return null;
	}
	return e;
}
function Pf(e, t) {
	let n = e.replace(Td.findPipe, (e, t, n) => {
		let r = !1, i = t;
		for (; --i >= 0 && n[i] === "\\";) r = !r;
		return r ? "|" : " |";
	}).split(Td.splitPipe), r = 0;
	if (n[0].trim() || n.shift(), n.length > 0 && !n.at(-1)?.trim() && n.pop(), t) {
		if (n.length > t) n.splice(t);
		else for (; n.length < t;) n.push("");
	}
	for (; r < n.length; r++) n[r] = n[r].trim().replace(Td.slashPipe, "|");
	return n;
}
function Ff(e, t, n) {
	let r = e.length;
	if (r === 0) return "";
	let i = 0;
	for (; i < r;) {
		let a = e.charAt(r - i - 1);
		if (a === t && !n) i++;
		else if (a !== t && n) i++;
		else break;
	}
	return e.slice(0, r - i);
}
function If(e, t) {
	if (e.indexOf(t[1]) === -1) return -1;
	let n = 0;
	for (let r = 0; r < e.length; r++) if (e[r] === "\\") r++;
	else if (e[r] === t[0]) n++;
	else if (e[r] === t[1] && (n--, n < 0)) return r;
	return n > 0 ? -2 : -1;
}
function Lf(e, t, n, r, i) {
	let a = t.href, o = t.title || null, s = e[1].replace(i.other.outputLinkReplace, "$1");
	r.state.inLink = !0;
	let c = {
		type: e[0].charAt(0) === "!" ? "image" : "link",
		raw: n,
		href: a,
		title: o,
		text: s,
		tokens: r.inlineTokens(s)
	};
	return r.state.inLink = !1, c;
}
function Rf(e, t, n) {
	let r = e.match(n.other.indentCodeCompensation);
	if (r === null) return t;
	let i = r[1];
	return t.split("\n").map((e) => {
		let t = e.match(n.other.beginningSpace);
		if (t === null) return e;
		let [r] = t;
		return r.length >= i.length ? e.slice(i.length) : e;
	}).join("\n");
}
var zf = class {
	options;
	rules;
	lexer;
	constructor(e) {
		this.options = e || xd;
	}
	space(e) {
		let t = this.rules.block.newline.exec(e);
		if (t && t[0].length > 0) return {
			type: "space",
			raw: t[0]
		};
	}
	code(e) {
		let t = this.rules.block.code.exec(e);
		if (t) {
			let e = t[0].replace(this.rules.other.codeRemoveIndent, "");
			return {
				type: "code",
				raw: t[0],
				codeBlockStyle: "indented",
				text: this.options.pedantic ? e : Ff(e, "\n")
			};
		}
	}
	fences(e) {
		let t = this.rules.block.fences.exec(e);
		if (t) {
			let e = t[0], n = Rf(e, t[3] || "", this.rules);
			return {
				type: "code",
				raw: e,
				lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
				text: n
			};
		}
	}
	heading(e) {
		let t = this.rules.block.heading.exec(e);
		if (t) {
			let e = t[2].trim();
			if (this.rules.other.endingHash.test(e)) {
				let t = Ff(e, "#");
				(this.options.pedantic || !t || this.rules.other.endingSpaceChar.test(t)) && (e = t.trim());
			}
			return {
				type: "heading",
				raw: t[0],
				depth: t[1].length,
				text: e,
				tokens: this.lexer.inline(e)
			};
		}
	}
	hr(e) {
		let t = this.rules.block.hr.exec(e);
		if (t) return {
			type: "hr",
			raw: Ff(t[0], "\n")
		};
	}
	blockquote(e) {
		let t = this.rules.block.blockquote.exec(e);
		if (t) {
			let e = Ff(t[0], "\n").split("\n"), n = "", r = "", i = [];
			for (; e.length > 0;) {
				let t = !1, a = [], o = 0;
				for (; o < e.length; o++) if (this.rules.other.blockquoteStart.test(e[o])) a.push(e[o]), t = !0;
				else if (!t) a.push(e[o]);
				else break;
				e = e.slice(o);
				let s = a.join("\n"), c = s.replace(this.rules.other.blockquoteSetextReplace, "\n    $1").replace(this.rules.other.blockquoteSetextReplace2, "");
				n = n ? `${n}
${s}` : s, r = r ? `${r}
${c}` : c;
				let l = this.lexer.state.top;
				if (this.lexer.state.top = !0, this.lexer.blockTokens(c, i, !0), this.lexer.state.top = l, e.length === 0) break;
				let u = i.at(-1);
				if (u?.type === "code") break;
				if (u?.type === "blockquote") {
					let t = u, a = t.raw + "\n" + e.join("\n"), o = this.blockquote(a);
					i[i.length - 1] = o, n = n.substring(0, n.length - t.raw.length) + o.raw, r = r.substring(0, r.length - t.text.length) + o.text;
					break;
				}
				if (u?.type === "list") {
					let t = u, a = t.raw + "\n" + e.join("\n"), o = this.list(a);
					i[i.length - 1] = o, n = n.substring(0, n.length - u.raw.length) + o.raw, r = r.substring(0, r.length - t.raw.length) + o.raw, e = a.substring(i.at(-1).raw.length).split("\n");
				}
			}
			return {
				type: "blockquote",
				raw: n,
				tokens: i,
				text: r
			};
		}
	}
	list(e) {
		let t = this.rules.block.list.exec(e);
		if (t) {
			let n = t[1].trim(), r = n.length > 1, i = {
				type: "list",
				raw: "",
				ordered: r,
				start: r ? +n.slice(0, -1) : "",
				loose: !1,
				items: []
			};
			n = r ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = r ? n : "[*+-]");
			let a = this.rules.other.listItemRegex(n), o = !1;
			for (; e;) {
				let n = !1, r = "", s = "";
				if (!(t = a.exec(e)) || this.rules.block.hr.test(e)) break;
				r = t[0], e = e.substring(r.length);
				let c = t[2].split("\n", 1)[0].replace(this.rules.other.listReplaceTabs, (e) => " ".repeat(3 * e.length)), l = e.split("\n", 1)[0], u = !c.trim(), d = 0;
				if (this.options.pedantic ? (d = 2, s = c.trimStart()) : u ? d = t[1].length + 1 : (d = t[2].search(this.rules.other.nonSpaceChar), d = d > 4 ? 1 : d, s = c.slice(d), d += t[1].length), u && this.rules.other.blankLine.test(l) && (r += l + "\n", e = e.substring(l.length + 1), n = !0), !n) {
					let t = this.rules.other.nextBulletRegex(d), n = this.rules.other.hrRegex(d), i = this.rules.other.fencesBeginRegex(d), a = this.rules.other.headingBeginRegex(d), o = this.rules.other.htmlBeginRegex(d);
					for (; e;) {
						let f = e.split("\n", 1)[0], p;
						if (l = f, this.options.pedantic ? (l = l.replace(this.rules.other.listReplaceNesting, "  "), p = l) : p = l.replace(this.rules.other.tabCharGlobal, "    "), i.test(l) || a.test(l) || o.test(l) || t.test(l) || n.test(l)) break;
						if (p.search(this.rules.other.nonSpaceChar) >= d || !l.trim()) s += "\n" + p.slice(d);
						else {
							if (u || c.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || i.test(c) || a.test(c) || n.test(c)) break;
							s += "\n" + l;
						}
						!u && !l.trim() && (u = !0), r += f + "\n", e = e.substring(f.length + 1), c = p.slice(d);
					}
				}
				i.loose || (o ? i.loose = !0 : this.rules.other.doubleBlankLine.test(r) && (o = !0));
				let f = null, p;
				this.options.gfm && (f = this.rules.other.listIsTask.exec(s), f && (p = f[0] !== "[ ] ", s = s.replace(this.rules.other.listReplaceTask, ""))), i.items.push({
					type: "list_item",
					raw: r,
					task: !!f,
					checked: p,
					loose: !1,
					text: s,
					tokens: []
				}), i.raw += r;
			}
			let s = i.items.at(-1);
			if (s) s.raw = s.raw.trimEnd(), s.text = s.text.trimEnd();
			else return;
			i.raw = i.raw.trimEnd();
			for (let e = 0; e < i.items.length; e++) if (this.lexer.state.top = !1, i.items[e].tokens = this.lexer.blockTokens(i.items[e].text, []), !i.loose) {
				let t = i.items[e].tokens.filter((e) => e.type === "space");
				i.loose = t.length > 0 && t.some((e) => this.rules.other.anyLine.test(e.raw));
			}
			if (i.loose) for (let e = 0; e < i.items.length; e++) i.items[e].loose = !0;
			return i;
		}
	}
	html(e) {
		let t = this.rules.block.html.exec(e);
		if (t) return {
			type: "html",
			block: !0,
			raw: t[0],
			pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
			text: t[0]
		};
	}
	def(e) {
		let t = this.rules.block.def.exec(e);
		if (t) {
			let e = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), n = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", r = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
			return {
				type: "def",
				tag: e,
				raw: t[0],
				href: n,
				title: r
			};
		}
	}
	table(e) {
		let t = this.rules.block.table.exec(e);
		if (!t || !this.rules.other.tableDelimiter.test(t[2])) return;
		let n = Pf(t[1]), r = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split("\n") : [], a = {
			type: "table",
			raw: t[0],
			header: [],
			align: [],
			rows: []
		};
		if (n.length === r.length) {
			for (let e of r) this.rules.other.tableAlignRight.test(e) ? a.align.push("right") : this.rules.other.tableAlignCenter.test(e) ? a.align.push("center") : this.rules.other.tableAlignLeft.test(e) ? a.align.push("left") : a.align.push(null);
			for (let e = 0; e < n.length; e++) a.header.push({
				text: n[e],
				tokens: this.lexer.inline(n[e]),
				header: !0,
				align: a.align[e]
			});
			for (let e of i) a.rows.push(Pf(e, a.header.length).map((e, t) => ({
				text: e,
				tokens: this.lexer.inline(e),
				header: !1,
				align: a.align[t]
			})));
			return a;
		}
	}
	lheading(e) {
		let t = this.rules.block.lheading.exec(e);
		if (t) return {
			type: "heading",
			raw: t[0],
			depth: t[2].charAt(0) === "=" ? 1 : 2,
			text: t[1],
			tokens: this.lexer.inline(t[1])
		};
	}
	paragraph(e) {
		let t = this.rules.block.paragraph.exec(e);
		if (t) {
			let e = t[1].charAt(t[1].length - 1) === "\n" ? t[1].slice(0, -1) : t[1];
			return {
				type: "paragraph",
				raw: t[0],
				text: e,
				tokens: this.lexer.inline(e)
			};
		}
	}
	text(e) {
		let t = this.rules.block.text.exec(e);
		if (t) return {
			type: "text",
			raw: t[0],
			text: t[0],
			tokens: this.lexer.inline(t[0])
		};
	}
	escape(e) {
		let t = this.rules.inline.escape.exec(e);
		if (t) return {
			type: "escape",
			raw: t[0],
			text: t[1]
		};
	}
	tag(e) {
		let t = this.rules.inline.tag.exec(e);
		if (t) return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = !1), {
			type: "html",
			raw: t[0],
			inLink: this.lexer.state.inLink,
			inRawBlock: this.lexer.state.inRawBlock,
			block: !1,
			text: t[0]
		};
	}
	link(e) {
		let t = this.rules.inline.link.exec(e);
		if (t) {
			let e = t[2].trim();
			if (!this.options.pedantic && this.rules.other.startAngleBracket.test(e)) {
				if (!this.rules.other.endAngleBracket.test(e)) return;
				let t = Ff(e.slice(0, -1), "\\");
				if ((e.length - t.length) % 2 == 0) return;
			} else {
				let e = If(t[2], "()");
				if (e === -2) return;
				if (e > -1) {
					let n = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + e;
					t[2] = t[2].substring(0, e), t[0] = t[0].substring(0, n).trim(), t[3] = "";
				}
			}
			let n = t[2], r = "";
			if (this.options.pedantic) {
				let e = this.rules.other.pedanticHrefTitle.exec(n);
				e && (n = e[1], r = e[3]);
			} else r = t[3] ? t[3].slice(1, -1) : "";
			return n = n.trim(), this.rules.other.startAngleBracket.test(n) && (n = this.options.pedantic && !this.rules.other.endAngleBracket.test(e) ? n.slice(1) : n.slice(1, -1)), Lf(t, {
				href: n && n.replace(this.rules.inline.anyPunctuation, "$1"),
				title: r && r.replace(this.rules.inline.anyPunctuation, "$1")
			}, t[0], this.lexer, this.rules);
		}
	}
	reflink(e, t) {
		let n;
		if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
			let e = t[(n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " ").toLowerCase()];
			if (!e) {
				let e = n[0].charAt(0);
				return {
					type: "text",
					raw: e,
					text: e
				};
			}
			return Lf(n, e, n[0], this.lexer, this.rules);
		}
	}
	emStrong(e, t, n = "") {
		let r = this.rules.inline.emStrongLDelim.exec(e);
		if (!(!r || r[3] && n.match(this.rules.other.unicodeAlphaNumeric)) && (!(r[1] || r[2]) || !n || this.rules.inline.punctuation.exec(n))) {
			let n = [...r[0]].length - 1, i, a, o = n, s = 0, c = r[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
			for (c.lastIndex = 0, t = t.slice(-1 * e.length + n); (r = c.exec(t)) != null;) {
				if (i = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !i) continue;
				if (a = [...i].length, r[3] || r[4]) {
					o += a;
					continue;
				}
				if ((r[5] || r[6]) && n % 3 && !((n + a) % 3)) {
					s += a;
					continue;
				}
				if (o -= a, o > 0) continue;
				a = Math.min(a, a + o + s);
				let t = [...r[0]][0].length, c = e.slice(0, n + r.index + t + a);
				if (Math.min(n, a) % 2) {
					let e = c.slice(1, -1);
					return {
						type: "em",
						raw: c,
						text: e,
						tokens: this.lexer.inlineTokens(e)
					};
				}
				let l = c.slice(2, -2);
				return {
					type: "strong",
					raw: c,
					text: l,
					tokens: this.lexer.inlineTokens(l)
				};
			}
		}
	}
	codespan(e) {
		let t = this.rules.inline.code.exec(e);
		if (t) {
			let e = t[2].replace(this.rules.other.newLineCharGlobal, " "), n = this.rules.other.nonSpaceChar.test(e), r = this.rules.other.startingSpaceChar.test(e) && this.rules.other.endingSpaceChar.test(e);
			return n && r && (e = e.substring(1, e.length - 1)), {
				type: "codespan",
				raw: t[0],
				text: e
			};
		}
	}
	br(e) {
		let t = this.rules.inline.br.exec(e);
		if (t) return {
			type: "br",
			raw: t[0]
		};
	}
	del(e) {
		let t = this.rules.inline.del.exec(e);
		if (t) return {
			type: "del",
			raw: t[0],
			text: t[2],
			tokens: this.lexer.inlineTokens(t[2])
		};
	}
	autolink(e) {
		let t = this.rules.inline.autolink.exec(e);
		if (t) {
			let e, n;
			return t[2] === "@" ? (e = t[1], n = "mailto:" + e) : (e = t[1], n = e), {
				type: "link",
				raw: t[0],
				text: e,
				href: n,
				tokens: [{
					type: "text",
					raw: e,
					text: e
				}]
			};
		}
	}
	url(e) {
		let t;
		if (t = this.rules.inline.url.exec(e)) {
			let e, n;
			if (t[2] === "@") e = t[0], n = "mailto:" + e;
			else {
				let r;
				do
					r = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
				while (r !== t[0]);
				e = t[0], n = t[1] === "www." ? "http://" + t[0] : t[0];
			}
			return {
				type: "link",
				raw: t[0],
				text: e,
				href: n,
				tokens: [{
					type: "text",
					raw: e,
					text: e
				}]
			};
		}
	}
	inlineText(e) {
		let t = this.rules.inline.text.exec(e);
		if (t) {
			let e = this.lexer.state.inRawBlock;
			return {
				type: "text",
				raw: t[0],
				text: t[0],
				escaped: e
			};
		}
	}
}, Bf = class e {
	tokens;
	options;
	state;
	tokenizer;
	inlineQueue;
	constructor(e) {
		this.tokens = [], this.tokens.links = Object.create(null), this.options = e || xd, this.options.tokenizer = this.options.tokenizer || new zf(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
			inLink: !1,
			inRawBlock: !1,
			top: !0
		};
		let t = {
			other: Td,
			block: Of.normal,
			inline: kf.normal
		};
		this.options.pedantic ? (t.block = Of.pedantic, t.inline = kf.pedantic) : this.options.gfm && (t.block = Of.gfm, t.inline = this.options.breaks ? kf.breaks : kf.gfm), this.tokenizer.rules = t;
	}
	static get rules() {
		return {
			block: Of,
			inline: kf
		};
	}
	static lex(t, n) {
		return new e(n).lex(t);
	}
	static lexInline(t, n) {
		return new e(n).inlineTokens(t);
	}
	lex(e) {
		e = e.replace(Td.carriageReturn, "\n"), this.blockTokens(e, this.tokens);
		for (let e = 0; e < this.inlineQueue.length; e++) {
			let t = this.inlineQueue[e];
			this.inlineTokens(t.src, t.tokens);
		}
		return this.inlineQueue = [], this.tokens;
	}
	blockTokens(e, t = [], n = !1) {
		for (this.options.pedantic && (e = e.replace(Td.tabCharGlobal, "    ").replace(Td.spaceLine, "")); e;) {
			let r;
			if (this.options.extensions?.block?.some((n) => (r = n.call({ lexer: this }, e, t)) ? (e = e.substring(r.raw.length), t.push(r), !0) : !1)) continue;
			if (r = this.tokenizer.space(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				r.raw.length === 1 && n !== void 0 ? n.raw += "\n" : t.push(r);
				continue;
			}
			if (r = this.tokenizer.code(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (n.raw += (n.raw.endsWith("\n") ? "" : "\n") + r.raw, n.text += "\n" + r.text, this.inlineQueue.at(-1).src = n.text) : t.push(r);
				continue;
			}
			if ((r = this.tokenizer.fences(e)) || (r = this.tokenizer.heading(e)) || (r = this.tokenizer.hr(e)) || (r = this.tokenizer.blockquote(e)) || (r = this.tokenizer.list(e)) || (r = this.tokenizer.html(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.def(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (n.raw += (n.raw.endsWith("\n") ? "" : "\n") + r.raw, n.text += "\n" + r.raw, this.inlineQueue.at(-1).src = n.text) : this.tokens.links[r.tag] || (this.tokens.links[r.tag] = {
					href: r.href,
					title: r.title
				}, t.push(r));
				continue;
			}
			if ((r = this.tokenizer.table(e)) || (r = this.tokenizer.lheading(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			let i = e;
			if (this.options.extensions?.startBlock) {
				let t = 1 / 0, n = e.slice(1), r;
				this.options.extensions.startBlock.forEach((e) => {
					r = e.call({ lexer: this }, n), typeof r == "number" && r >= 0 && (t = Math.min(t, r));
				}), t < 1 / 0 && t >= 0 && (i = e.substring(0, t + 1));
			}
			if (this.state.top && (r = this.tokenizer.paragraph(i))) {
				let a = t.at(-1);
				n && a?.type === "paragraph" ? (a.raw += (a.raw.endsWith("\n") ? "" : "\n") + r.raw, a.text += "\n" + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = a.text) : t.push(r), n = i.length !== e.length, e = e.substring(r.raw.length);
			} else if (r = this.tokenizer.text(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "text" ? (n.raw += (n.raw.endsWith("\n") ? "" : "\n") + r.raw, n.text += "\n" + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = n.text) : t.push(r);
			} else if (e) {
				let t = "Infinite loop on byte: " + e.charCodeAt(0);
				if (this.options.silent) {
					console.error(t);
					break;
				}
				throw Error(t);
			}
		}
		return this.state.top = !0, t;
	}
	inline(e, t = []) {
		return this.inlineQueue.push({
			src: e,
			tokens: t
		}), t;
	}
	inlineTokens(e, t = []) {
		let n = e, r = null;
		if (this.tokens.links) {
			let e = Object.keys(this.tokens.links);
			if (e.length > 0) for (; (r = this.tokenizer.rules.inline.reflinkSearch.exec(n)) != null;) e.includes(r[0].slice(r[0].lastIndexOf("[") + 1, -1)) && (n = n.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + n.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
		}
		for (; (r = this.tokenizer.rules.inline.anyPunctuation.exec(n)) != null;) n = n.slice(0, r.index) + "++" + n.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
		let i;
		for (; (r = this.tokenizer.rules.inline.blockSkip.exec(n)) != null;) i = r[2] ? r[2].length : 0, n = n.slice(0, r.index + i) + "[" + "a".repeat(r[0].length - i - 2) + "]" + n.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
		n = this.options.hooks?.emStrongMask?.call({ lexer: this }, n) ?? n;
		let a = !1, o = "";
		for (; e;) {
			a || (o = ""), a = !1;
			let r;
			if (this.options.extensions?.inline?.some((n) => (r = n.call({ lexer: this }, e, t)) ? (e = e.substring(r.raw.length), t.push(r), !0) : !1)) continue;
			if ((r = this.tokenizer.escape(e)) || (r = this.tokenizer.tag(e)) || (r = this.tokenizer.link(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.reflink(e, this.tokens.links)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				r.type === "text" && n?.type === "text" ? (n.raw += r.raw, n.text += r.text) : t.push(r);
				continue;
			}
			if ((r = this.tokenizer.emStrong(e, n, o)) || (r = this.tokenizer.codespan(e)) || (r = this.tokenizer.br(e)) || (r = this.tokenizer.del(e)) || (r = this.tokenizer.autolink(e)) || !this.state.inLink && (r = this.tokenizer.url(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			let i = e;
			if (this.options.extensions?.startInline) {
				let t = 1 / 0, n = e.slice(1), r;
				this.options.extensions.startInline.forEach((e) => {
					r = e.call({ lexer: this }, n), typeof r == "number" && r >= 0 && (t = Math.min(t, r));
				}), t < 1 / 0 && t >= 0 && (i = e.substring(0, t + 1));
			}
			if (r = this.tokenizer.inlineText(i)) {
				e = e.substring(r.raw.length), r.raw.slice(-1) !== "_" && (o = r.raw.slice(-1)), a = !0;
				let n = t.at(-1);
				n?.type === "text" ? (n.raw += r.raw, n.text += r.text) : t.push(r);
			} else if (e) {
				let t = "Infinite loop on byte: " + e.charCodeAt(0);
				if (this.options.silent) {
					console.error(t);
					break;
				}
				throw Error(t);
			}
		}
		return t;
	}
}, Vf = class {
	options;
	parser;
	constructor(e) {
		this.options = e || xd;
	}
	space(e) {
		return "";
	}
	code({ text: e, lang: t, escaped: n }) {
		let r = (t || "").match(Td.notSpaceStart)?.[0], i = e.replace(Td.endingNewline, "") + "\n";
		return r ? "<pre><code class=\"language-" + Mf(r) + "\">" + (n ? i : Mf(i, !0)) + "</code></pre>\n" : "<pre><code>" + (n ? i : Mf(i, !0)) + "</code></pre>\n";
	}
	blockquote({ tokens: e }) {
		return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
	}
	html({ text: e }) {
		return e;
	}
	def(e) {
		return "";
	}
	heading({ tokens: e, depth: t }) {
		return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
	}
	hr(e) {
		return "<hr>\n";
	}
	list(e) {
		let t = e.ordered, n = e.start, r = "";
		for (let t = 0; t < e.items.length; t++) {
			let n = e.items[t];
			r += this.listitem(n);
		}
		let i = t ? "ol" : "ul", a = t && n !== 1 ? " start=\"" + n + "\"" : "";
		return "<" + i + a + ">\n" + r + "</" + i + ">\n";
	}
	listitem(e) {
		let t = "";
		if (e.task) {
			let n = this.checkbox({ checked: !!e.checked });
			e.loose ? e.tokens[0]?.type === "paragraph" ? (e.tokens[0].text = n + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = n + " " + Mf(e.tokens[0].tokens[0].text), e.tokens[0].tokens[0].escaped = !0)) : e.tokens.unshift({
				type: "text",
				raw: n + " ",
				text: n + " ",
				escaped: !0
			}) : t += n + " ";
		}
		return t += this.parser.parse(e.tokens, !!e.loose), `<li>${t}</li>
`;
	}
	checkbox({ checked: e }) {
		return "<input " + (e ? "checked=\"\" " : "") + "disabled=\"\" type=\"checkbox\">";
	}
	paragraph({ tokens: e }) {
		return `<p>${this.parser.parseInline(e)}</p>
`;
	}
	table(e) {
		let t = "", n = "";
		for (let t = 0; t < e.header.length; t++) n += this.tablecell(e.header[t]);
		t += this.tablerow({ text: n });
		let r = "";
		for (let t = 0; t < e.rows.length; t++) {
			let i = e.rows[t];
			n = "";
			for (let e = 0; e < i.length; e++) n += this.tablecell(i[e]);
			r += this.tablerow({ text: n });
		}
		return r &&= `<tbody>${r}</tbody>`, "<table>\n<thead>\n" + t + "</thead>\n" + r + "</table>\n";
	}
	tablerow({ text: e }) {
		return `<tr>
${e}</tr>
`;
	}
	tablecell(e) {
		let t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
		return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
	}
	strong({ tokens: e }) {
		return `<strong>${this.parser.parseInline(e)}</strong>`;
	}
	em({ tokens: e }) {
		return `<em>${this.parser.parseInline(e)}</em>`;
	}
	codespan({ text: e }) {
		return `<code>${Mf(e, !0)}</code>`;
	}
	br(e) {
		return "<br>";
	}
	del({ tokens: e }) {
		return `<del>${this.parser.parseInline(e)}</del>`;
	}
	link({ href: e, title: t, tokens: n }) {
		let r = this.parser.parseInline(n), i = Nf(e);
		if (i === null) return r;
		e = i;
		let a = "<a href=\"" + e + "\"";
		return t && (a += " title=\"" + Mf(t) + "\""), a += ">" + r + "</a>", a;
	}
	image({ href: e, title: t, text: n, tokens: r }) {
		r && (n = this.parser.parseInline(r, this.parser.textRenderer));
		let i = Nf(e);
		if (i === null) return Mf(n);
		e = i;
		let a = `<img src="${e}" alt="${n}"`;
		return t && (a += ` title="${Mf(t)}"`), a += ">", a;
	}
	text(e) {
		return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : Mf(e.text);
	}
}, Hf = class {
	strong({ text: e }) {
		return e;
	}
	em({ text: e }) {
		return e;
	}
	codespan({ text: e }) {
		return e;
	}
	del({ text: e }) {
		return e;
	}
	html({ text: e }) {
		return e;
	}
	text({ text: e }) {
		return e;
	}
	link({ text: e }) {
		return "" + e;
	}
	image({ text: e }) {
		return "" + e;
	}
	br() {
		return "";
	}
}, Uf = class e {
	options;
	renderer;
	textRenderer;
	constructor(e) {
		this.options = e || xd, this.options.renderer = this.options.renderer || new Vf(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new Hf();
	}
	static parse(t, n) {
		return new e(n).parse(t);
	}
	static parseInline(t, n) {
		return new e(n).parseInline(t);
	}
	parse(e, t = !0) {
		let n = "";
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (this.options.extensions?.renderers?.[i.type]) {
				let e = i, t = this.options.extensions.renderers[e.type].call({ parser: this }, e);
				if (t !== !1 || ![
					"space",
					"hr",
					"heading",
					"code",
					"table",
					"blockquote",
					"list",
					"html",
					"def",
					"paragraph",
					"text"
				].includes(e.type)) {
					n += t || "";
					continue;
				}
			}
			let a = i;
			switch (a.type) {
				case "space":
					n += this.renderer.space(a);
					continue;
				case "hr":
					n += this.renderer.hr(a);
					continue;
				case "heading":
					n += this.renderer.heading(a);
					continue;
				case "code":
					n += this.renderer.code(a);
					continue;
				case "table":
					n += this.renderer.table(a);
					continue;
				case "blockquote":
					n += this.renderer.blockquote(a);
					continue;
				case "list":
					n += this.renderer.list(a);
					continue;
				case "html":
					n += this.renderer.html(a);
					continue;
				case "def":
					n += this.renderer.def(a);
					continue;
				case "paragraph":
					n += this.renderer.paragraph(a);
					continue;
				case "text": {
					let i = a, o = this.renderer.text(i);
					for (; r + 1 < e.length && e[r + 1].type === "text";) i = e[++r], o += "\n" + this.renderer.text(i);
					n += t ? this.renderer.paragraph({
						type: "paragraph",
						raw: o,
						text: o,
						tokens: [{
							type: "text",
							raw: o,
							text: o,
							escaped: !0
						}]
					}) : o;
					continue;
				}
				default: {
					let e = "Token with \"" + a.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return n;
	}
	parseInline(e, t = this.renderer) {
		let n = "";
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (this.options.extensions?.renderers?.[i.type]) {
				let e = this.options.extensions.renderers[i.type].call({ parser: this }, i);
				if (e !== !1 || ![
					"escape",
					"html",
					"link",
					"image",
					"strong",
					"em",
					"codespan",
					"br",
					"del",
					"text"
				].includes(i.type)) {
					n += e || "";
					continue;
				}
			}
			let a = i;
			switch (a.type) {
				case "escape":
					n += t.text(a);
					break;
				case "html":
					n += t.html(a);
					break;
				case "link":
					n += t.link(a);
					break;
				case "image":
					n += t.image(a);
					break;
				case "strong":
					n += t.strong(a);
					break;
				case "em":
					n += t.em(a);
					break;
				case "codespan":
					n += t.codespan(a);
					break;
				case "br":
					n += t.br(a);
					break;
				case "del":
					n += t.del(a);
					break;
				case "text":
					n += t.text(a);
					break;
				default: {
					let e = "Token with \"" + a.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return n;
	}
}, Wf = class {
	options;
	block;
	constructor(e) {
		this.options = e || xd;
	}
	static passThroughHooks = /* @__PURE__ */ new Set([
		"preprocess",
		"postprocess",
		"processAllTokens",
		"emStrongMask"
	]);
	static passThroughHooksRespectAsync = /* @__PURE__ */ new Set([
		"preprocess",
		"postprocess",
		"processAllTokens"
	]);
	preprocess(e) {
		return e;
	}
	postprocess(e) {
		return e;
	}
	processAllTokens(e) {
		return e;
	}
	emStrongMask(e) {
		return e;
	}
	provideLexer() {
		return this.block ? Bf.lex : Bf.lexInline;
	}
	provideParser() {
		return this.block ? Uf.parse : Uf.parseInline;
	}
}, Gf = new class {
	defaults = bd();
	options = this.setOptions;
	parse = this.parseMarkdown(!0);
	parseInline = this.parseMarkdown(!1);
	Parser = Uf;
	Renderer = Vf;
	TextRenderer = Hf;
	Lexer = Bf;
	Tokenizer = zf;
	Hooks = Wf;
	constructor(...e) {
		this.use(...e);
	}
	walkTokens(e, t) {
		let n = [];
		for (let r of e) switch (n = n.concat(t.call(this, r)), r.type) {
			case "table": {
				let e = r;
				for (let r of e.header) n = n.concat(this.walkTokens(r.tokens, t));
				for (let r of e.rows) for (let e of r) n = n.concat(this.walkTokens(e.tokens, t));
				break;
			}
			case "list": {
				let e = r;
				n = n.concat(this.walkTokens(e.items, t));
				break;
			}
			default: {
				let e = r;
				this.defaults.extensions?.childTokens?.[e.type] ? this.defaults.extensions.childTokens[e.type].forEach((r) => {
					let i = e[r].flat(1 / 0);
					n = n.concat(this.walkTokens(i, t));
				}) : e.tokens && (n = n.concat(this.walkTokens(e.tokens, t)));
			}
		}
		return n;
	}
	use(...e) {
		let t = this.defaults.extensions || {
			renderers: {},
			childTokens: {}
		};
		return e.forEach((e) => {
			let n = { ...e };
			if (n.async = this.defaults.async || n.async || !1, e.extensions && (e.extensions.forEach((e) => {
				if (!e.name) throw Error("extension name required");
				if ("renderer" in e) {
					let n = t.renderers[e.name];
					n ? t.renderers[e.name] = function(...t) {
						let r = e.renderer.apply(this, t);
						return r === !1 && (r = n.apply(this, t)), r;
					} : t.renderers[e.name] = e.renderer;
				}
				if ("tokenizer" in e) {
					if (!e.level || e.level !== "block" && e.level !== "inline") throw Error("extension level must be 'block' or 'inline'");
					let n = t[e.level];
					n ? n.unshift(e.tokenizer) : t[e.level] = [e.tokenizer], e.start && (e.level === "block" ? t.startBlock ? t.startBlock.push(e.start) : t.startBlock = [e.start] : e.level === "inline" && (t.startInline ? t.startInline.push(e.start) : t.startInline = [e.start]));
				}
				"childTokens" in e && e.childTokens && (t.childTokens[e.name] = e.childTokens);
			}), n.extensions = t), e.renderer) {
				let t = this.defaults.renderer || new Vf(this.defaults);
				for (let n in e.renderer) {
					if (!(n in t)) throw Error(`renderer '${n}' does not exist`);
					if (["options", "parser"].includes(n)) continue;
					let r = n, i = e.renderer[r], a = t[r];
					t[r] = (...e) => {
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n || "";
					};
				}
				n.renderer = t;
			}
			if (e.tokenizer) {
				let t = this.defaults.tokenizer || new zf(this.defaults);
				for (let n in e.tokenizer) {
					if (!(n in t)) throw Error(`tokenizer '${n}' does not exist`);
					if ([
						"options",
						"rules",
						"lexer"
					].includes(n)) continue;
					let r = n, i = e.tokenizer[r], a = t[r];
					t[r] = (...e) => {
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n;
					};
				}
				n.tokenizer = t;
			}
			if (e.hooks) {
				let t = this.defaults.hooks || new Wf();
				for (let n in e.hooks) {
					if (!(n in t)) throw Error(`hook '${n}' does not exist`);
					if (["options", "block"].includes(n)) continue;
					let r = n, i = e.hooks[r], a = t[r];
					t[r] = Wf.passThroughHooks.has(n) ? (e) => {
						if (this.defaults.async && Wf.passThroughHooksRespectAsync.has(n)) return (async () => {
							let n = await i.call(t, e);
							return a.call(t, n);
						})();
						let r = i.call(t, e);
						return a.call(t, r);
					} : (...e) => {
						if (this.defaults.async) return (async () => {
							let n = await i.apply(t, e);
							return n === !1 && (n = await a.apply(t, e)), n;
						})();
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n;
					};
				}
				n.hooks = t;
			}
			if (e.walkTokens) {
				let t = this.defaults.walkTokens, r = e.walkTokens;
				n.walkTokens = function(e) {
					let n = [];
					return n.push(r.call(this, e)), t && (n = n.concat(t.call(this, e))), n;
				};
			}
			this.defaults = {
				...this.defaults,
				...n
			};
		}), this;
	}
	setOptions(e) {
		return this.defaults = {
			...this.defaults,
			...e
		}, this;
	}
	lexer(e, t) {
		return Bf.lex(e, t ?? this.defaults);
	}
	parser(e, t) {
		return Uf.parse(e, t ?? this.defaults);
	}
	parseMarkdown(e) {
		return (t, n) => {
			let r = { ...n }, i = {
				...this.defaults,
				...r
			}, a = this.onError(!!i.silent, !!i.async);
			if (this.defaults.async === !0 && r.async === !1) return a(/* @__PURE__ */ Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
			if (typeof t > "u" || t === null) return a(/* @__PURE__ */ Error("marked(): input parameter is undefined or null"));
			if (typeof t != "string") return a(/* @__PURE__ */ Error("marked(): input parameter is of type " + Object.prototype.toString.call(t) + ", string expected"));
			if (i.hooks && (i.hooks.options = i, i.hooks.block = e), i.async) return (async () => {
				let n = i.hooks ? await i.hooks.preprocess(t) : t, r = await (i.hooks ? await i.hooks.provideLexer() : e ? Bf.lex : Bf.lexInline)(n, i), a = i.hooks ? await i.hooks.processAllTokens(r) : r;
				i.walkTokens && await Promise.all(this.walkTokens(a, i.walkTokens));
				let o = await (i.hooks ? await i.hooks.provideParser() : e ? Uf.parse : Uf.parseInline)(a, i);
				return i.hooks ? await i.hooks.postprocess(o) : o;
			})().catch(a);
			try {
				i.hooks && (t = i.hooks.preprocess(t));
				let n = (i.hooks ? i.hooks.provideLexer() : e ? Bf.lex : Bf.lexInline)(t, i);
				i.hooks && (n = i.hooks.processAllTokens(n)), i.walkTokens && this.walkTokens(n, i.walkTokens);
				let r = (i.hooks ? i.hooks.provideParser() : e ? Uf.parse : Uf.parseInline)(n, i);
				return i.hooks && (r = i.hooks.postprocess(r)), r;
			} catch (e) {
				return a(e);
			}
		};
	}
	onError(e, t) {
		return (n) => {
			if (n.message += "\nPlease report this to https://github.com/markedjs/marked.", e) {
				let e = "<p>An error occurred:</p><pre>" + Mf(n.message + "", !0) + "</pre>";
				return t ? Promise.resolve(e) : e;
			}
			if (t) return Promise.reject(n);
			throw n;
		};
	}
}();
function U(e, t) {
	return Gf.parse(e, t);
}
U.options = U.setOptions = function(e) {
	return Gf.setOptions(e), U.defaults = Gf.defaults, Sd(U.defaults), U;
}, U.getDefaults = bd, U.defaults = xd, U.use = function(...e) {
	return Gf.use(...e), U.defaults = Gf.defaults, Sd(U.defaults), U;
}, U.walkTokens = function(e, t) {
	return Gf.walkTokens(e, t);
}, U.parseInline = Gf.parseInline, U.Parser = Uf, U.parser = Uf.parse, U.Renderer = Vf, U.TextRenderer = Hf, U.Lexer = Bf, U.lexer = Bf.lex, U.Tokenizer = zf, U.Hooks = Wf, U.parse = U, U.options, U.setOptions, U.use, U.walkTokens, U.parseInline, Uf.parse, Bf.lex;
// node_modules/.pnpm/ts-dedent@2.3.0/node_modules/ts-dedent/esm/index.js
function Kf(e) {
	var t = [...arguments].slice(1), n = Array.from(typeof e == "string" ? [e] : e);
	n[n.length - 1] = n[n.length - 1].replace(/\r?\n([\t ]*)$/, "");
	var r = n.reduce(function(e, t) {
		var n = t.match(/\n([\t ]+|(?!\s).)/g);
		return n ? e.concat(n.map(function(e) {
			return e.match(/[\t ]/g)?.length ?? 0;
		})) : e;
	}, []);
	if (r.length) {
		var i = RegExp(`
[	 ]{${Math.min.apply(Math, r)}}`, "g");
		n = n.map(function(e) {
			return e.replace(i, "\n");
		});
	}
	n[0] = n[0].replace(/^\r?\n/, "");
	var a = n[0];
	return t.forEach(function(e, t) {
		var r = a.match(/(?:^|\n)( *)$/), i = r ? r[1] : "", o = e;
		typeof e == "string" && e.includes("\n") && (o = String(e).split("\n").map(function(e, t) {
			return t === 0 ? e : `${i}${e}`;
		}).join("\n")), a += o + n[t + 1];
	}), a;
}
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-STOXU5M4.mjs
var qf = typeof performance < "u" && typeof performance.now == "function", Jf = /* @__PURE__ */ i(() => qf ? performance.now() : 0, "now"), Yf = "🧜 ", Xf = "Mermaid render", Zf = "Mermaid", Qf = {
	parse: "tertiary",
	prepare: "secondary",
	measure: "primary",
	layout: "primary-dark",
	layoutCore: "error",
	draw: "primary-light",
	paint: "secondary-dark",
	serialize: "tertiary-dark",
	render: "primary-light"
};
(class {
	constructor() {
		this.enabled = !1, this.autoPrint = !0, this.records = [], this.maxRecords = 200, this.roots = [], this.stack = [], this.buckets = {};
	}
	static {
		i(this, "Profiler");
	}
	enable() {
		return this.enabled = !0, this;
	}
	disable() {
		return this.enabled = !1, this;
	}
	start(e) {
		this.enabled && (this.roots = [], this.stack = [], this.buckets = {}, this.begin(e));
	}
	tickSync(e, t) {
		if (!this.enabled) return t();
		let n = Jf();
		try {
			return t();
		} finally {
			this.buckets[e] = (this.buckets[e] ?? 0) + (Jf() - n);
		}
	}
	async tick(e, t) {
		if (!this.enabled) return t();
		let n = Jf();
		try {
			return await t();
		} finally {
			this.buckets[e] = (this.buckets[e] ?? 0) + (Jf() - n);
		}
	}
	stop() {
		if (!this.enabled) return;
		for (; this.stack.length > 0;) this.end();
		let e = this.roots.at(-1), t = this.runLabel ?? e?.name;
		return e && (this.records.push({
			label: t ?? e.name,
			tree: e,
			buckets: { ...this.buckets }
		}), this.records.length > this.maxRecords && this.records.splice(0, this.records.length - this.maxRecords), this.autoPrint && this.printSummary(e, t)), this.runLabel = void 0, e;
	}
	begin(e) {
		if (!this.enabled) return;
		let t = {
			name: e,
			start: Jf(),
			duration: -1,
			children: []
		}, n = this.stack.at(-1);
		if (n ? n.children.push(t) : this.roots.push(t), this.stack.push(t), qf && typeof performance.mark == "function") try {
			performance.mark(`${Yf}${e} \u25B6`);
		} catch {}
	}
	end() {
		if (!this.enabled) return;
		let e = this.stack.pop();
		if (!e) return;
		let t = Jf();
		if (e.duration = t - e.start, qf && typeof performance.measure == "function") try {
			performance.measure(`${Yf}${e.name}`, {
				start: e.start,
				end: t,
				detail: { devtools: {
					dataType: "track-entry",
					track: Xf,
					trackGroup: Zf,
					color: Qf[e.name] ?? "primary",
					tooltipText: `${e.name} \u2014 ${e.duration.toFixed(1)} ms`
				} }
			});
		} catch {}
	}
	async span(e, t) {
		if (!this.enabled) return t();
		this.begin(e);
		try {
			return await t();
		} finally {
			this.end();
		}
	}
	report() {
		return this.records.at(-1)?.tree ?? this.roots.at(-1);
	}
	clear() {
		this.records.length = 0, this.roots = [], this.stack = [], this.runLabel = void 0;
	}
	reset() {
		this.roots = [], this.stack = [];
	}
	printSummary(e = this.report(), t) {
		if (!e) return;
		let n = e.duration, r = t && t !== e.name ? `${e.name} [${t}]` : e.name, a = ["ms        %    phase"], o = /* @__PURE__ */ i((e, t) => {
			let r = "  ".repeat(t), i = e.duration.toFixed(1).padStart(8), s = n > 0 ? `${(e.duration / n * 100).toFixed(0).padStart(3)}%` : "   -";
			a.push(`${i}  ${s}  ${r}${e.name}`);
			for (let n of e.children) o(n, t + 1);
			if (e.children.length > 0) {
				let t = e.children.reduce((e, t) => e + t.duration, 0), n = e.duration - t;
				if (n > .5) {
					let e = n.toFixed(1).padStart(8);
					a.push(`${e}       ${r}  (self)`);
				}
			}
		}, "walk");
		o(e, 0);
		let s = Object.keys(this.buckets);
		if (s.length > 0) {
			a.push("—— buckets (summed) ——");
			for (let e of s) a.push(`${this.buckets[e].toFixed(1).padStart(8)}       ${e}`);
		}
		console.log(`${Yf}mermaid render profile \xB7 ${r}
${a.join("\n")}`);
	}
}), globalThis.injected ??= {
	includeLargeFeatures: !0,
	profiling: !1,
	version: "0.0.0"
};
function $f(e, { markdownAutoWrap: t }) {
	return Kf(e.replace(/<br\/>/g, "\n").replace(/\n{2,}/g, "\n"));
}
i($f, "preprocessMarkdown");
function ep(e) {
	return e.split(/\\n|\n|<br\s*\/?>/gi).map((e) => e.trim().match(/<[^>]+>|[^\s<>]+/g)?.map((e) => ({
		content: e,
		type: "normal"
	})) ?? []);
}
i(ep, "nonMarkdownToLines");
function tp(e, t = {}) {
	let n = $f(e, t), r = U.lexer(n), a = [[]], o = 0;
	function s(e, t = "normal") {
		e.type === "text" ? e.text.split("\n").forEach((e, n) => {
			n !== 0 && (o++, a.push([])), e.split(" ").forEach((e) => {
				e = e.replace(/&#39;/g, "'"), e && a[o].push({
					content: e,
					type: t
				});
			});
		}) : e.type === "strong" || e.type === "em" ? e.tokens.forEach((t) => {
			s(t, e.type);
		}) : e.type === "html" && a[o].push({
			content: e.text,
			type: "normal"
		});
	}
	return i(s, "processNode"), r.forEach((e) => {
		e.type === "paragraph" ? e.tokens?.forEach((e) => {
			s(e);
		}) : e.type === "html" ? a[o].push({
			content: e.text,
			type: "normal"
		}) : a[o].push({
			content: e.raw,
			type: "normal"
		});
	}), a;
}
i(tp, "markdownToLines");
function np(e) {
	return e ? `<p>${e.replace(/\\n|\n/g, "<br />")}</p>` : "";
}
i(np, "nonMarkdownToHTML");
function rp(e, { markdownAutoWrap: t } = {}) {
	let n = U.lexer(e);
	function r(e) {
		return e.type === "text" ? t === !1 ? e.text.replace(/\n */g, "<br/>").replace(/ /g, "&nbsp;") : e.text.replace(/\n */g, "<br/>") : e.type === "strong" ? `<strong>${e.tokens?.map(r).join("")}</strong>` : e.type === "em" ? `<em>${e.tokens?.map(r).join("")}</em>` : e.type === "paragraph" ? `<p>${e.tokens?.map(r).join("")}</p>` : e.type === "space" ? "" : e.type === "html" ? `${e.text}` : e.type === "escape" ? e.text : (l.warn(`Unsupported markdown: ${e.type}`), e.raw);
	}
	return i(r, "output"), n.map(r).join("");
}
i(rp, "markdownToHTML");
var ip = (function(e) {
	var t = e.requestAnimationFrame || e.webkitRequestAnimationFrame || e.mozRequestAnimationFrame || e.msRequestAnimationFrame || function(e) {
		return setTimeout(e, 16);
	};
	function n() {
		var n = this;
		n.reads = [], n.writes = [], n.raf = t.bind(e);
	}
	i(n, "FastDom"), n.prototype = {
		constructor: n,
		runTasks: /* @__PURE__ */ i(function(e) {
			for (var t; t = e.shift();) t();
		}, "runTasks"),
		measure: /* @__PURE__ */ i(function(e, t) {
			var n = t ? e.bind(t) : e;
			return this.reads.push(n), r(this), n;
		}, "measure"),
		mutate: /* @__PURE__ */ i(function(e, t) {
			var n = t ? e.bind(t) : e;
			return this.writes.push(n), r(this), n;
		}, "mutate"),
		clear: /* @__PURE__ */ i(function(e) {
			return o(this.reads, e) || o(this.writes, e);
		}, "clear"),
		extend: /* @__PURE__ */ i(function(e) {
			if (typeof e != "object") throw Error("expected object");
			var t = Object.create(this);
			return s(t, e), t.fastdom = this, t.initialize && t.initialize(), t;
		}, "extend"),
		catch: null
	};
	function r(e) {
		e.scheduled || (e.scheduled = !0, e.raf(a.bind(null, e)));
	}
	i(r, "scheduleFlush");
	function a(e) {
		var t = e.writes, n = e.reads, i;
		try {
			n.length, e.runTasks(n), t.length, e.runTasks(t);
		} catch (e) {
			i = e;
		}
		if (e.scheduled = !1, (n.length || t.length) && r(e), i) {
			if (i.message, e.catch) e.catch(i);
			else throw i;
		}
	}
	i(a, "flush");
	function o(e, t) {
		var n = e.indexOf(t);
		return !!~n && !!e.splice(n, 1);
	}
	i(o, "remove");
	function s(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}
	return i(s, "mixin"), e.fastdom = e.fastdom || new n();
})(typeof window < "u" ? window : globalThis), ap = {
	initialize: /* @__PURE__ */ i(function() {
		this._tasks = /* @__PURE__ */ new Map();
	}, "initialize"),
	mutate: /* @__PURE__ */ i(function(e, t) {
		return op(this, "mutate", e, t);
	}, "mutate"),
	measure: /* @__PURE__ */ i(function(e, t) {
		return op(this, "measure", e, t);
	}, "measure"),
	clear: /* @__PURE__ */ i(function(e) {
		var t = this._tasks, n = t.get(e);
		this.fastdom.clear(n), t.delete(e);
	}, "clear")
};
function op(e, t, n, r) {
	var i = e._tasks, a = e.fastdom, o, s = new Promise(function(e, c) {
		o = a[t](function() {
			i.delete(s);
			try {
				e(r ? n.call(r) : n());
			} catch (e) {
				c(e);
			}
		}, r);
	});
	return i.set(s, o), s;
}
i(op, "create");
var { initialize: sp, mutate: cp, measure: lp, clear: up } = ap, dp = ap, fp = ip.extend({ raf(e) {
	typeof queueMicrotask == "function" ? queueMicrotask(e) : setTimeout(e, 0);
} }).extend(dp);
function pp(e) {
	return Intl.Segmenter ? [...new Intl.Segmenter().segment(e)].map((e) => e.segment) : [...e];
}
i(pp, "splitTextToChars");
function mp(e, t) {
	return hp(e, [], pp(t.content), t.type);
}
i(mp, "splitWordToFitWidth");
function hp(e, t, n, r) {
	if (n.length === 0) return [{
		content: t.join(""),
		type: r
	}, {
		content: "",
		type: r
	}];
	let [i, ...a] = n, o = [...t, i];
	return e([{
		content: o.join(""),
		type: r
	}]) ? hp(e, o, a, r) : (t.length === 0 && i && (t.push(i), n.shift()), [{
		content: t.join(""),
		type: r
	}, {
		content: n.join(""),
		type: r
	}]);
}
i(hp, "splitWordToFitWidthRecursion");
function gp(e, t) {
	if (e.some(({ content: e }) => e.includes("\n"))) throw Error("splitLineToFitWidth does not support newlines in the line");
	return _p(e, t);
}
i(gp, "splitLineToFitWidth");
function _p(e, t, n = [], r = []) {
	if (e.length === 0) return r.length > 0 && n.push(r), n.length > 0 ? n : [];
	let i = "";
	e[0].content === " " && (i = " ", e.shift());
	let a = e.shift() ?? {
		content: " ",
		type: "normal"
	}, o = [...r];
	if (i !== "" && o.push({
		content: i,
		type: "normal"
	}), o.push(a), t(o)) return _p(e, t, n, o);
	if (r.length > 0) n.push(r), e.unshift(a);
	else if (a.content) {
		let [r, i] = mp(t, a);
		n.push([r]), i.content && e.unshift(i);
	}
	return _p(e, t, n);
}
i(_p, "splitLineToFitWidthRecursion");
function vp(e, t) {
	t && e.attr("style", t);
}
i(vp, "applyStyle");
var yp = 16384;
async function bp(e, t, n, r, i = !1, a = z(), o = 0) {
	let s = e.append("foreignObject");
	s.attr("width", `${Math.min(10 * n, yp)}px`), s.attr("height", `${Math.min(10 * n, yp)}px`);
	let c = s.append("xhtml:div"), l = Gt(t.label) ? await Jt(t.label.replace(Yt.lineBreakRegex, "\n"), a) : At(t.label, a), u = t.isNode ? "nodeLabel" : "edgeLabel", d = c.append("span");
	d.html(l), vp(d, t.labelStyle), d.attr("class", `${u} ${r}`), vp(c, t.labelStyle), c.style("display", "table-cell"), c.style("white-space", "nowrap"), c.style("line-height", "1.5"), n !== 1e400 && (c.style("max-width", n + "px"), c.style("text-align", "center")), c.attr("xmlns", "http://www.w3.org/1999/xhtml"), i && c.attr("class", "labelBkg");
	let f = await fp.measure(() => c.node().getBoundingClientRect());
	return f.width === n ? (c.style("display", "table"), c.style("white-space", "break-spaces"), c.style("width", n + "px")) : f.width < o && (c.style("display", "table"), c.style("width", o + "px"), c.style("text-align", "center")), s.node();
}
i(bp, "addHtmlSpan");
function xp(e, t, n, r = !1) {
	let i = e.append("tspan").attr("class", "text-outer-tspan").attr("x", 0).attr("y", t * n - .1 + "em").attr("dy", n + "em");
	return r && i.attr("text-anchor", "middle"), i;
}
i(xp, "createTspan");
function Sp(e, t, n) {
	let r = e.append("text"), i = xp(r, 1, t);
	Ep(i, n);
	let a = i.node().getComputedTextLength();
	return r.remove(), a;
}
i(Sp, "computeWidthOfText");
function Cp(e, t, n) {
	let r = e.append("text"), i = xp(r, 1, t);
	Ep(i, [{
		content: n,
		type: "normal"
	}]);
	let a = i.node()?.getBoundingClientRect();
	return a && r.remove(), a;
}
i(Cp, "computeDimensionOfText");
function wp(e, t, n, r = !1, a = !1) {
	let o = 1.1, s = t.append("g"), c = s.insert("rect").attr("class", "background").attr("style", "stroke: none"), l = s.append("text").attr("y", "-10.1");
	a && l.attr("text-anchor", "middle");
	let u = 0;
	for (let t of n) {
		let n = /* @__PURE__ */ i((t) => Sp(s, o, t) <= e, "checkWidth"), r = n(t) ? [t] : gp(t, n);
		for (let e of r) Ep(xp(l, u, o, a), e), u++;
	}
	if (r) {
		let e = l.node().getBBox();
		return c.attr("x", e.x - 2).attr("y", e.y - 2).attr("width", e.width + 4).attr("height", e.height + 4), s.node();
	}
	return l.node();
}
i(wp, "createFormattedText");
function Tp(e) {
	return e.replace(/&(amp|lt|gt);/g, (e, t) => {
		switch (t) {
			case "amp": return "&";
			case "lt": return "<";
			case "gt": return ">";
			default: return e;
		}
	});
}
i(Tp, "decodeHTMLEntities");
function Ep(e, t) {
	e.text(""), t.forEach((t, n) => {
		let r = e.append("tspan").attr("font-style", t.type === "em" ? "italic" : "normal").attr("class", "text-inner-tspan").attr("font-weight", t.type === "strong" ? "bold" : "normal");
		n === 0 ? r.text(Tp(t.content)) : r.text(" " + Tp(t.content));
	});
}
i(Ep, "updateTextContentAndStyles");
async function Dp(e, t = {}) {
	let n = [];
	e.replace(/(fa[bklrs]?):fa-([\w-]+)/g, (e, r, i) => (n.push((async () => {
		let n = `${r}:${i}`;
		return await kl(n) ? await Al(n, void 0, { class: "label-icon" }) : `<i class='${At(e, t).replace(":", " ")}'></i>`;
	})()), e));
	let r = await Promise.all(n);
	return e.replace(/(fa[bklrs]?):fa-([\w-]+)/g, () => r.shift() ?? "");
}
i(Dp, "replaceIconSubstring");
var Op = /* @__PURE__ */ i(async (e, t = "", { style: n = "", isTitle: r = !1, classes: i = "", useHtmlLabels: a = !0, markdown: o = !0, isNode: s = !0, width: c = 200, minWidth: u = 0, addSvgBackground: d = !1 } = {}, f) => {
	if (l.debug("XYZ createText", t, n, r, i, a, s, "addSvgBackground: ", d), a) {
		let r = await Dp(gd(o ? rp(t, f) : np(t)), f), a = t.replace(/\\\\/g, "\\");
		return await bp(e, {
			isNode: s,
			label: Gt(t) ? a : r,
			labelStyle: n.replace("fill:", "color:")
		}, c, i, d, f, u);
	}
	{
		let i = gd(t.replace(/<br\s*\/?>/g, "<br/>")), a = wp(c, e, o ? tp(i.replace("<br>", "<br/>"), f) : ep(i), t ? d : !1, !s);
		if (s) {
			/stroke:/.exec(n) && (n = n.replace("stroke:", "lineColor:"));
			let e = n.replace(/stroke:[^;]+;?/g, "").replace(/stroke-width:[^;]+;?/g, "").replace(/fill:[^;]+;?/g, "").replace(/color:/g, "fill:");
			V(a).attr("style", e);
		} else {
			let e = n.replace(/stroke:[^;]+;?/g, "").replace(/stroke-width:[^;]+;?/g, "").replace(/fill:[^;]+;?/g, "").replace(/background:/g, "fill:");
			V(a).select("rect").attr("style", e.replace(/background:/g, "fill:"));
			let t = n.replace(/stroke:[^;]+;?/g, "").replace(/stroke-width:[^;]+;?/g, "").replace(/fill:[^;]+;?/g, "").replace(/color:/g, "fill:");
			V(a).select("text").attr("style", t);
		}
		return r ? V(a).selectAll("tspan.text-outer-tspan").classed("title-row", !0) : V(a).selectAll("tspan.text-outer-tspan").classed("row", !0), a;
	}
}, "createText"), kp = /* @__PURE__ */ i((e, t) => {
	let { theme: n, themeVariables: r } = t, { useGradient: a, gradientStart: o, gradientStop: s } = r ?? {}, c = e.attr("id"), l = n?.includes("dark") ? "#FFFFFF" : "#000000", u = /* @__PURE__ */ i((t, n, r) => e.append("defs").append("filter").attr("id", t).attr("height", n).attr("width", n).append("feDropShadow").attr("dx", r).attr("dy", r).attr("stdDeviation", 0).attr("flood-opacity", "0.06").attr("flood-color", l), "dropShadow");
	if (u(`${c}-drop-shadow`, "130%", "4"), u(`${c}-drop-shadow-small`, "150%", "2"), !a) return;
	let d = e.append("linearGradient").attr("id", `${c}-gradient`).attr("gradientUnits", "objectBoundingBox").attr("x1", "0%").attr("y1", "0%").attr("x2", "100%").attr("y2", "0%");
	d.append("svg:stop").attr("offset", "0%").attr("stop-color", o).attr("stop-opacity", 1), d.append("svg:stop").attr("offset", "100%").attr("stop-color", s).attr("stop-opacity", 1);
}, "insertLookDefs"), Ap = /* @__PURE__ */ i((e) => {
	let { handDrawnSeed: t } = B();
	return {
		fill: e,
		hachureAngle: 120,
		hachureGap: 1.5,
		fillWeight: 1.5,
		roughness: .7,
		stroke: e,
		seed: t
	};
}, "solidStateFill"), jp = /* @__PURE__ */ i((e) => Array.isArray(e) ? e : e ? e.split(";").map((e) => e.trim()).filter(Boolean) : [], "normalizeStyleList"), Mp = /* @__PURE__ */ i((e) => {
	let t = Np([
		...e.cssCompiledStyles || [],
		...e.cssStyles || [],
		...jp(e.labelStyle)
	]);
	return {
		stylesMap: t,
		stylesArray: [...t]
	};
}, "compileStyles"), Np = /* @__PURE__ */ i((e) => {
	let t = /* @__PURE__ */ new Map();
	return e.forEach((e) => {
		let [n, r] = e.split(":");
		t.set(n.trim(), r?.trim());
	}), t;
}, "styles2Map"), Pp = /* @__PURE__ */ i((e) => e === "color" || e === "font-size" || e === "font-family" || e === "font-weight" || e === "font-style" || e === "text-decoration" || e === "text-align" || e === "text-transform" || e === "line-height" || e === "letter-spacing" || e === "word-spacing" || e === "text-shadow" || e === "text-overflow" || e === "white-space" || e === "word-wrap" || e === "word-break" || e === "overflow-wrap" || e === "hyphens", "isLabelStyle"), W = /* @__PURE__ */ i((e) => {
	let { stylesArray: t } = Mp(e), n = [], r = [], i = [], a = [];
	return t.forEach((e) => {
		let t = e[0];
		Pp(t) ? n.push(e.join(":") + " !important") : (r.push(e.join(":") + " !important"), t.includes("stroke") && i.push(e.join(":") + " !important"), t === "fill" && a.push(e.join(":") + " !important"));
	}), {
		labelStyles: n.join(";"),
		nodeStyles: r.join(";"),
		stylesArray: t,
		borderStyles: i,
		backgroundStyles: a
	};
}, "styles2String"), G = /* @__PURE__ */ i((e, t) => {
	let { themeVariables: n, handDrawnSeed: r } = B(), { nodeBorder: i, mainBkg: a } = n, { stylesMap: o } = Mp(e);
	return Object.assign({
		roughness: .7,
		fill: o.get("fill") || a,
		fillStyle: "hachure",
		fillWeight: 1.5,
		hachureGap: 1.5,
		stroke: o.get("stroke") || i,
		seed: r,
		strokeWidth: o.get("stroke-width")?.replace("px", "") || 1.3,
		fillLineDash: [0, 0],
		strokeLineDash: Fp(o.get("stroke-dasharray"))
	}, t);
}, "userNodeOverrides"), Fp = /* @__PURE__ */ i((e) => {
	if (!e) return [0, 0];
	let t = e.trim().split(/\s+/).map(Number);
	if (t.length === 1) {
		let e = isNaN(t[0]) ? 0 : t[0];
		return [e, e];
	}
	return [isNaN(t[0]) ? 0 : t[0], isNaN(t[1]) ? 0 : t[1]];
}, "getStrokeDashArray"), Ip = /* @__PURE__ */ new Set(["redux-color", "redux-dark-color"]), Lp = 12, Rp = 64, zp = /* @__PURE__ */ i((e) => Array.isArray(e) && e.length > 0, "hasPalette"), Bp = /* @__PURE__ */ i((e, t) => e != null && Ip.has(e) && zp(t), "isColorTheme"), Vp = /^[\w-]+$/, Hp = /* @__PURE__ */ i((e) => {
	let t = typeof e == "string" || typeof e == "number" ? String(e) : "";
	return Vp.test(t) ? t : "classic";
}, "safeLook"), Up = /* @__PURE__ */ i((e) => zp(e) ? e.length : 0, "paletteSlotCount"), Wp = /* @__PURE__ */ i((e, t) => zp(t) ? Up(t) : typeof e == "number" && Number.isInteger(e) && e > 0 && e <= Rp ? e : Lp, "colorSlotCount"), Gp = /* @__PURE__ */ i((e, t, n, r) => {
	if (t === void 0 || !Bp(n, r)) return;
	let i = t % Up(r);
	e.attr("data-color-id", `color-${i}`);
}, "stampColorSlot");
// node_modules/.pnpm/roughjs@4.6.6/node_modules/roughjs/bundled/rough.esm.js
function Kp(e, t, n) {
	if (e && e.length) {
		let [r, i] = t, a = Math.PI / 180 * n, o = Math.cos(a), s = Math.sin(a);
		for (let t of e) {
			let [e, n] = t;
			t[0] = (e - r) * o - (n - i) * s + r, t[1] = (e - r) * s + (n - i) * o + i;
		}
	}
}
function qp(e, t) {
	return e[0] === t[0] && e[1] === t[1];
}
function Jp(e, t, n, r = 1) {
	let i = n, a = Math.max(t, .1), o = e[0] && e[0][0] && typeof e[0][0] == "number" ? [e] : e, s = [0, 0];
	if (i) for (let e of o) Kp(e, s, i);
	let c = function(e, t, n) {
		let r = [];
		for (let t of e) {
			let e = [...t];
			qp(e[0], e[e.length - 1]) || e.push([e[0][0], e[0][1]]), e.length > 2 && r.push(e);
		}
		let i = [];
		t = Math.max(t, .1);
		let a = [];
		for (let e of r) for (let t = 0; t < e.length - 1; t++) {
			let n = e[t], r = e[t + 1];
			if (n[1] !== r[1]) {
				let e = Math.min(n[1], r[1]);
				a.push({
					ymin: e,
					ymax: Math.max(n[1], r[1]),
					x: e === n[1] ? n[0] : r[0],
					islope: (r[0] - n[0]) / (r[1] - n[1])
				});
			}
		}
		if (a.sort(((e, t) => e.ymin < t.ymin ? -1 : e.ymin > t.ymin ? 1 : e.x < t.x ? -1 : e.x > t.x ? 1 : e.ymax === t.ymax ? 0 : (e.ymax - t.ymax) / Math.abs(e.ymax - t.ymax))), !a.length) return i;
		let o = [], s = a[0].ymin, c = 0;
		for (; o.length || a.length;) {
			if (a.length) {
				let e = -1;
				for (let t = 0; t < a.length && !(a[t].ymin > s); t++) e = t;
				a.splice(0, e + 1).forEach(((e) => {
					o.push({
						s,
						edge: e
					});
				}));
			}
			if (o = o.filter(((e) => !(e.edge.ymax <= s))), o.sort(((e, t) => e.edge.x === t.edge.x ? 0 : (e.edge.x - t.edge.x) / Math.abs(e.edge.x - t.edge.x))), (n !== 1 || c % t == 0) && o.length > 1) for (let e = 0; e < o.length; e += 2) {
				let t = e + 1;
				if (t >= o.length) break;
				let n = o[e].edge, r = o[t].edge;
				i.push([[Math.round(n.x), s], [Math.round(r.x), s]]);
			}
			s += n, o.forEach(((e) => {
				e.edge.x = e.edge.x + n * e.edge.islope;
			})), c++;
		}
		return i;
	}(o, a, r);
	if (i) {
		for (let e of o) Kp(e, s, -i);
		(function(e, t, n) {
			let r = [];
			e.forEach(((e) => r.push(...e))), Kp(r, t, n);
		})(c, s, -i);
	}
	return c;
}
function Yp(e, t) {
	let n = t.hachureAngle + 90, r = t.hachureGap;
	r < 0 && (r = 4 * t.strokeWidth), r = Math.round(Math.max(r, .1));
	let i = 1;
	return t.roughness >= 1 && (t.randomizer?.next() || Math.random()) > .7 && (i = r), Jp(e, r, n, i || 1);
}
var Xp = class {
	constructor(e) {
		this.helper = e;
	}
	fillPolygons(e, t) {
		return this._fillPolygons(e, t);
	}
	_fillPolygons(e, t) {
		let n = Yp(e, t);
		return {
			type: "fillSketch",
			ops: this.renderLines(n, t)
		};
	}
	renderLines(e, t) {
		let n = [];
		for (let r of e) n.push(...this.helper.doubleLineOps(r[0][0], r[0][1], r[1][0], r[1][1], t));
		return n;
	}
};
function Zp(e) {
	let t = e[0], n = e[1];
	return Math.sqrt((t[0] - n[0]) ** 2 + (t[1] - n[1]) ** 2);
}
var Qp = class extends Xp {
	fillPolygons(e, t) {
		let n = t.hachureGap;
		n < 0 && (n = 4 * t.strokeWidth), n = Math.max(n, .1);
		let r = Yp(e, Object.assign({}, t, { hachureGap: n })), i = Math.PI / 180 * t.hachureAngle, a = [], o = .5 * n * Math.cos(i), s = .5 * n * Math.sin(i);
		for (let [e, t] of r) Zp([e, t]) && a.push([[e[0] - o, e[1] + s], [...t]], [[e[0] + o, e[1] - s], [...t]]);
		return {
			type: "fillSketch",
			ops: this.renderLines(a, t)
		};
	}
}, $p = class extends Xp {
	fillPolygons(e, t) {
		let n = this._fillPolygons(e, t), r = Object.assign({}, t, { hachureAngle: t.hachureAngle + 90 }), i = this._fillPolygons(e, r);
		return n.ops = n.ops.concat(i.ops), n;
	}
}, em = class {
	constructor(e) {
		this.helper = e;
	}
	fillPolygons(e, t) {
		let n = Yp(e, t = Object.assign({}, t, { hachureAngle: 0 }));
		return this.dotsOnLines(n, t);
	}
	dotsOnLines(e, t) {
		let n = [], r = t.hachureGap;
		r < 0 && (r = 4 * t.strokeWidth), r = Math.max(r, .1);
		let i = t.fillWeight;
		i < 0 && (i = t.strokeWidth / 2);
		let a = r / 4;
		for (let o of e) {
			let e = Zp(o), s = e / r, c = Math.ceil(s) - 1, l = e - c * r, u = (o[0][0] + o[1][0]) / 2 - r / 4, d = Math.min(o[0][1], o[1][1]);
			for (let e = 0; e < c; e++) {
				let o = d + l + e * r, s = u - a + 2 * Math.random() * a, c = o - a + 2 * Math.random() * a, f = this.helper.ellipse(s, c, i, i, t);
				n.push(...f.ops);
			}
		}
		return {
			type: "fillSketch",
			ops: n
		};
	}
}, tm = class {
	constructor(e) {
		this.helper = e;
	}
	fillPolygons(e, t) {
		let n = Yp(e, t);
		return {
			type: "fillSketch",
			ops: this.dashedLine(n, t)
		};
	}
	dashedLine(e, t) {
		let n = t.dashOffset < 0 ? t.hachureGap < 0 ? 4 * t.strokeWidth : t.hachureGap : t.dashOffset, r = t.dashGap < 0 ? t.hachureGap < 0 ? 4 * t.strokeWidth : t.hachureGap : t.dashGap, i = [];
		return e.forEach(((e) => {
			let a = Zp(e), o = Math.floor(a / (n + r)), s = (a + r - o * (n + r)) / 2, c = e[0], l = e[1];
			c[0] > l[0] && (c = e[1], l = e[0]);
			let u = Math.atan((l[1] - c[1]) / (l[0] - c[0]));
			for (let e = 0; e < o; e++) {
				let a = e * (n + r), o = a + n, l = [c[0] + a * Math.cos(u) + s * Math.cos(u), c[1] + a * Math.sin(u) + s * Math.sin(u)], d = [c[0] + o * Math.cos(u) + s * Math.cos(u), c[1] + o * Math.sin(u) + s * Math.sin(u)];
				i.push(...this.helper.doubleLineOps(l[0], l[1], d[0], d[1], t));
			}
		})), i;
	}
}, nm = class {
	constructor(e) {
		this.helper = e;
	}
	fillPolygons(e, t) {
		let n = t.hachureGap < 0 ? 4 * t.strokeWidth : t.hachureGap, r = t.zigzagOffset < 0 ? n : t.zigzagOffset, i = Yp(e, t = Object.assign({}, t, { hachureGap: n + r }));
		return {
			type: "fillSketch",
			ops: this.zigzagLines(i, r, t)
		};
	}
	zigzagLines(e, t, n) {
		let r = [];
		return e.forEach(((e) => {
			let i = Zp(e), a = Math.round(i / (2 * t)), o = e[0], s = e[1];
			o[0] > s[0] && (o = e[1], s = e[0]);
			let c = Math.atan((s[1] - o[1]) / (s[0] - o[0]));
			for (let e = 0; e < a; e++) {
				let i = 2 * e * t, a = 2 * (e + 1) * t, s = Math.sqrt(2 * t ** 2), l = [o[0] + i * Math.cos(c), o[1] + i * Math.sin(c)], u = [o[0] + a * Math.cos(c), o[1] + a * Math.sin(c)], d = [l[0] + s * Math.cos(c + Math.PI / 4), l[1] + s * Math.sin(c + Math.PI / 4)];
				r.push(...this.helper.doubleLineOps(l[0], l[1], d[0], d[1], n), ...this.helper.doubleLineOps(d[0], d[1], u[0], u[1], n));
			}
		})), r;
	}
}, rm = {}, im = class {
	constructor(e) {
		this.seed = e;
	}
	next() {
		return this.seed ? (2 ** 31 - 1 & (this.seed = Math.imul(48271, this.seed))) / 2 ** 31 : Math.random();
	}
}, am = 0, om = 1, sm = 2, cm = {
	A: 7,
	a: 7,
	C: 6,
	c: 6,
	H: 1,
	h: 1,
	L: 2,
	l: 2,
	M: 2,
	m: 2,
	Q: 4,
	q: 4,
	S: 4,
	s: 4,
	T: 2,
	t: 2,
	V: 1,
	v: 1,
	Z: 0,
	z: 0
};
function lm(e, t) {
	return e.type === t;
}
function um(e) {
	let t = [], n = function(e) {
		let t = [];
		for (; e !== "";) if (e.match(/^([ \t\r\n,]+)/)) e = e.substr(RegExp.$1.length);
		else if (e.match(/^([aAcChHlLmMqQsStTvVzZ])/)) t[t.length] = {
			type: am,
			text: RegExp.$1
		}, e = e.substr(RegExp.$1.length);
		else {
			if (!e.match(/^(([-+]?[0-9]+(\.[0-9]*)?|[-+]?\.[0-9]+)([eE][-+]?[0-9]+)?)/)) return [];
			t[t.length] = {
				type: om,
				text: `${parseFloat(RegExp.$1)}`
			}, e = e.substr(RegExp.$1.length);
		}
		return t[t.length] = {
			type: sm,
			text: ""
		}, t;
	}(e), r = "BOD", i = 0, a = n[i];
	for (; !lm(a, sm);) {
		let o = 0, s = [];
		if (r === "BOD") {
			if (a.text !== "M" && a.text !== "m") return um("M0,0" + e);
			i++, o = cm[a.text], r = a.text;
		} else lm(a, om) ? o = cm[r] : (i++, o = cm[a.text], r = a.text);
		if (!(i + o < n.length)) throw Error("Path data ended short");
		for (let e = i; e < i + o; e++) {
			let t = n[e];
			if (!lm(t, om)) throw Error("Param not a number: " + r + "," + t.text);
			s[s.length] = +t.text;
		}
		if (typeof cm[r] != "number") throw Error("Bad segment: " + r);
		{
			let e = {
				key: r,
				data: s
			};
			t.push(e), i += o, a = n[i], r === "M" && (r = "L"), r === "m" && (r = "l");
		}
	}
	return t;
}
function dm(e) {
	let t = 0, n = 0, r = 0, i = 0, a = [];
	for (let { key: o, data: s } of e) switch (o) {
		case "M":
			a.push({
				key: "M",
				data: [...s]
			}), [t, n] = s, [r, i] = s;
			break;
		case "m":
			t += s[0], n += s[1], a.push({
				key: "M",
				data: [t, n]
			}), r = t, i = n;
			break;
		case "L":
			a.push({
				key: "L",
				data: [...s]
			}), [t, n] = s;
			break;
		case "l":
			t += s[0], n += s[1], a.push({
				key: "L",
				data: [t, n]
			});
			break;
		case "C":
			a.push({
				key: "C",
				data: [...s]
			}), t = s[4], n = s[5];
			break;
		case "c": {
			let e = s.map(((e, r) => r % 2 ? e + n : e + t));
			a.push({
				key: "C",
				data: e
			}), t = e[4], n = e[5];
			break;
		}
		case "Q":
			a.push({
				key: "Q",
				data: [...s]
			}), t = s[2], n = s[3];
			break;
		case "q": {
			let e = s.map(((e, r) => r % 2 ? e + n : e + t));
			a.push({
				key: "Q",
				data: e
			}), t = e[2], n = e[3];
			break;
		}
		case "A":
			a.push({
				key: "A",
				data: [...s]
			}), t = s[5], n = s[6];
			break;
		case "a":
			t += s[5], n += s[6], a.push({
				key: "A",
				data: [
					s[0],
					s[1],
					s[2],
					s[3],
					s[4],
					t,
					n
				]
			});
			break;
		case "H":
			a.push({
				key: "H",
				data: [...s]
			}), t = s[0];
			break;
		case "h":
			t += s[0], a.push({
				key: "H",
				data: [t]
			});
			break;
		case "V":
			a.push({
				key: "V",
				data: [...s]
			}), n = s[0];
			break;
		case "v":
			n += s[0], a.push({
				key: "V",
				data: [n]
			});
			break;
		case "S":
			a.push({
				key: "S",
				data: [...s]
			}), t = s[2], n = s[3];
			break;
		case "s": {
			let e = s.map(((e, r) => r % 2 ? e + n : e + t));
			a.push({
				key: "S",
				data: e
			}), t = e[2], n = e[3];
			break;
		}
		case "T":
			a.push({
				key: "T",
				data: [...s]
			}), t = s[0], n = s[1];
			break;
		case "t":
			t += s[0], n += s[1], a.push({
				key: "T",
				data: [t, n]
			});
			break;
		case "Z":
		case "z": a.push({
			key: "Z",
			data: []
		}), t = r, n = i;
	}
	return a;
}
function fm(e) {
	let t = [], n = "", r = 0, i = 0, a = 0, o = 0, s = 0, c = 0;
	for (let { key: l, data: u } of e) {
		switch (l) {
			case "M":
				t.push({
					key: "M",
					data: [...u]
				}), [r, i] = u, [a, o] = u;
				break;
			case "C":
				t.push({
					key: "C",
					data: [...u]
				}), r = u[4], i = u[5], s = u[2], c = u[3];
				break;
			case "L":
				t.push({
					key: "L",
					data: [...u]
				}), [r, i] = u;
				break;
			case "H":
				r = u[0], t.push({
					key: "L",
					data: [r, i]
				});
				break;
			case "V":
				i = u[0], t.push({
					key: "L",
					data: [r, i]
				});
				break;
			case "S": {
				let e = 0, a = 0;
				n === "C" || n === "S" ? (e = r + (r - s), a = i + (i - c)) : (e = r, a = i), t.push({
					key: "C",
					data: [
						e,
						a,
						...u
					]
				}), s = u[0], c = u[1], r = u[2], i = u[3];
				break;
			}
			case "T": {
				let [e, a] = u, o = 0, l = 0;
				n === "Q" || n === "T" ? (o = r + (r - s), l = i + (i - c)) : (o = r, l = i);
				let d = r + 2 * (o - r) / 3, f = i + 2 * (l - i) / 3, p = e + 2 * (o - e) / 3, m = a + 2 * (l - a) / 3;
				t.push({
					key: "C",
					data: [
						d,
						f,
						p,
						m,
						e,
						a
					]
				}), s = o, c = l, r = e, i = a;
				break;
			}
			case "Q": {
				let [e, n, a, o] = u, l = r + 2 * (e - r) / 3, d = i + 2 * (n - i) / 3, f = a + 2 * (e - a) / 3, p = o + 2 * (n - o) / 3;
				t.push({
					key: "C",
					data: [
						l,
						d,
						f,
						p,
						a,
						o
					]
				}), s = e, c = n, r = a, i = o;
				break;
			}
			case "A": {
				let e = Math.abs(u[0]), n = Math.abs(u[1]), a = u[2], o = u[3], s = u[4], c = u[5], l = u[6];
				e === 0 || n === 0 ? (t.push({
					key: "C",
					data: [
						r,
						i,
						c,
						l,
						c,
						l
					]
				}), r = c, i = l) : (r !== c || i !== l) && (mm(r, i, c, l, e, n, a, o, s).forEach((function(e) {
					t.push({
						key: "C",
						data: e
					});
				})), r = c, i = l);
				break;
			}
			case "Z": t.push({
				key: "Z",
				data: []
			}), r = a, i = o;
		}
		n = l;
	}
	return t;
}
function pm(e, t, n) {
	return [e * Math.cos(n) - t * Math.sin(n), e * Math.sin(n) + t * Math.cos(n)];
}
function mm(e, t, n, r, i, a, o, s, c, l) {
	let u = (d = o, Math.PI * d / 180);
	var d;
	let f = [], p = 0, m = 0, h = 0, g = 0;
	if (l) [p, m, h, g] = l;
	else {
		[e, t] = pm(e, t, -u), [n, r] = pm(n, r, -u);
		let o = (e - n) / 2, l = (t - r) / 2, d = o * o / (i * i) + l * l / (a * a);
		d > 1 && (d = Math.sqrt(d), i *= d, a *= d);
		let f = i * i, _ = a * a, v = f * _ - f * l * l - _ * o * o, y = f * l * l + _ * o * o, b = (s === c ? -1 : 1) * Math.sqrt(Math.abs(v / y));
		h = b * i * l / a + (e + n) / 2, g = b * -a * o / i + (t + r) / 2, p = Math.asin(parseFloat(((t - g) / a).toFixed(9))), m = Math.asin(parseFloat(((r - g) / a).toFixed(9))), e < h && (p = Math.PI - p), n < h && (m = Math.PI - m), p < 0 && (p = 2 * Math.PI + p), m < 0 && (m = 2 * Math.PI + m), c && p > m && (p -= 2 * Math.PI), !c && m > p && (m -= 2 * Math.PI);
	}
	let _ = m - p;
	if (Math.abs(_) > 120 * Math.PI / 180) {
		let e = m, t = n, s = r;
		m = c && m > p ? p + 120 * Math.PI / 180 : p + 120 * Math.PI / 180 * -1, f = mm(n = h + i * Math.cos(m), r = g + a * Math.sin(m), t, s, i, a, o, 0, c, [
			m,
			e,
			h,
			g
		]);
	}
	_ = m - p;
	let v = Math.cos(p), y = Math.sin(p), b = Math.cos(m), x = Math.sin(m), S = Math.tan(_ / 4), C = 4 / 3 * i * S, w = 4 / 3 * a * S, T = [e, t], E = [e + C * y, t - w * v], D = [n + C * x, r - w * b], O = [n, r];
	if (E[0] = 2 * T[0] - E[0], E[1] = 2 * T[1] - E[1], l) return [
		E,
		D,
		O
	].concat(f);
	{
		f = [
			E,
			D,
			O
		].concat(f);
		let e = [];
		for (let t = 0; t < f.length; t += 3) {
			let n = pm(f[t][0], f[t][1], u), r = pm(f[t + 1][0], f[t + 1][1], u), i = pm(f[t + 2][0], f[t + 2][1], u);
			e.push([
				n[0],
				n[1],
				r[0],
				r[1],
				i[0],
				i[1]
			]);
		}
		return e;
	}
}
var hm = {
	randOffset: function(e, t) {
		return K(e, t);
	},
	randOffsetWithRange: function(e, t, n) {
		return Om(e, t, n);
	},
	ellipse: function(e, t, n, r, i) {
		return xm(e, t, i, bm(n, r, i)).opset;
	},
	doubleLineOps: function(e, t, n, r, i) {
		return km(e, t, n, r, i, !0);
	}
};
function gm(e, t, n, r, i) {
	return {
		type: "path",
		ops: km(e, t, n, r, i)
	};
}
function _m(e, t, n) {
	let r = (e || []).length;
	if (r > 2) {
		let i = [];
		for (let t = 0; t < r - 1; t++) i.push(...km(e[t][0], e[t][1], e[t + 1][0], e[t + 1][1], n));
		return t && i.push(...km(e[r - 1][0], e[r - 1][1], e[0][0], e[0][1], n)), {
			type: "path",
			ops: i
		};
	}
	return r === 2 ? gm(e[0][0], e[0][1], e[1][0], e[1][1], n) : {
		type: "path",
		ops: []
	};
}
function vm(e, t, n, r, i) {
	return function(e, t) {
		return _m(e, !0, t);
	}([
		[e, t],
		[e + n, t],
		[e + n, t + r],
		[e, t + r]
	], i);
}
function ym(e, t) {
	if (e.length) {
		let n = typeof e[0][0] == "number" ? [e] : e, r = jm(n[0], 1 + .2 * t.roughness, t), i = t.disableMultiStroke ? [] : jm(n[0], 1.5 * (1 + .22 * t.roughness), Em(t));
		for (let e = 1; e < n.length; e++) {
			let a = n[e];
			if (a.length) {
				let e = jm(a, 1 + .2 * t.roughness, t), n = t.disableMultiStroke ? [] : jm(a, 1.5 * (1 + .22 * t.roughness), Em(t));
				for (let t of e) t.op !== "move" && r.push(t);
				for (let e of n) e.op !== "move" && i.push(e);
			}
		}
		return {
			type: "path",
			ops: r.concat(i)
		};
	}
	return {
		type: "path",
		ops: []
	};
}
function bm(e, t, n) {
	let r = Math.sqrt(2 * Math.PI * Math.sqrt(((e / 2) ** 2 + (t / 2) ** 2) / 2)), i = Math.ceil(Math.max(n.curveStepCount, n.curveStepCount / Math.sqrt(200) * r)), a = 2 * Math.PI / i, o = Math.abs(e / 2), s = Math.abs(t / 2), c = 1 - n.curveFitting;
	return o += K(o * c, n), s += K(s * c, n), {
		increment: a,
		rx: o,
		ry: s
	};
}
function xm(e, t, n, r) {
	let [i, a] = Nm(r.increment, e, t, r.rx, r.ry, 1, r.increment * Om(.1, Om(.4, 1, n), n), n), o = Mm(i, null, n);
	if (!n.disableMultiStroke && n.roughness !== 0) {
		let [i] = Nm(r.increment, e, t, r.rx, r.ry, 1.5, 0, n), a = Mm(i, null, n);
		o = o.concat(a);
	}
	return {
		estimatedPoints: a,
		opset: {
			type: "path",
			ops: o
		}
	};
}
function Sm(e, t, n, r, i, a, o, s, c) {
	let l = e, u = t, d = Math.abs(n / 2), f = Math.abs(r / 2);
	d += K(.01 * d, c), f += K(.01 * f, c);
	let p = i, m = a;
	for (; p < 0;) p += 2 * Math.PI, m += 2 * Math.PI;
	m - p > 2 * Math.PI && (p = 0, m = 2 * Math.PI);
	let h = 2 * Math.PI / c.curveStepCount, g = Math.min(h / 2, (m - p) / 2), _ = Pm(g, l, u, d, f, p, m, 1, c);
	if (!c.disableMultiStroke) {
		let e = Pm(g, l, u, d, f, p, m, 1.5, c);
		_.push(...e);
	}
	return o && (s ? _.push(...km(l, u, l + d * Math.cos(p), u + f * Math.sin(p), c), ...km(l, u, l + d * Math.cos(m), u + f * Math.sin(m), c)) : _.push({
		op: "lineTo",
		data: [l, u]
	}, {
		op: "lineTo",
		data: [l + d * Math.cos(p), u + f * Math.sin(p)]
	})), {
		type: "path",
		ops: _
	};
}
function Cm(e, t) {
	let n = fm(dm(um(e))), r = [], i = [0, 0], a = [0, 0];
	for (let { key: e, data: o } of n) switch (e) {
		case "M":
			a = [o[0], o[1]], i = [o[0], o[1]];
			break;
		case "L":
			r.push(...km(a[0], a[1], o[0], o[1], t)), a = [o[0], o[1]];
			break;
		case "C": {
			let [e, n, i, s, c, l] = o;
			r.push(...Fm(e, n, i, s, c, l, a, t)), a = [c, l];
			break;
		}
		case "Z": r.push(...km(a[0], a[1], i[0], i[1], t)), a = [i[0], i[1]];
	}
	return {
		type: "path",
		ops: r
	};
}
function wm(e, t) {
	let n = [];
	for (let r of e) if (r.length) {
		let e = t.maxRandomnessOffset || 0, i = r.length;
		if (i > 2) {
			n.push({
				op: "move",
				data: [r[0][0] + K(e, t), r[0][1] + K(e, t)]
			});
			for (let a = 1; a < i; a++) n.push({
				op: "lineTo",
				data: [r[a][0] + K(e, t), r[a][1] + K(e, t)]
			});
		}
	}
	return {
		type: "fillPath",
		ops: n
	};
}
function Tm(e, t) {
	return function(e, t) {
		let n = e.fillStyle || "hachure";
		if (!rm[n]) switch (n) {
			case "zigzag":
				rm[n] || (rm[n] = new Qp(t));
				break;
			case "cross-hatch":
				rm[n] || (rm[n] = new $p(t));
				break;
			case "dots":
				rm[n] || (rm[n] = new em(t));
				break;
			case "dashed":
				rm[n] || (rm[n] = new tm(t));
				break;
			case "zigzag-line":
				rm[n] || (rm[n] = new nm(t));
				break;
			default: n = "hachure", rm[n] || (rm[n] = new Xp(t));
		}
		return rm[n];
	}(t, hm).fillPolygons(e, t);
}
function Em(e) {
	let t = Object.assign({}, e);
	return t.randomizer = void 0, e.seed && (t.seed = e.seed + 1), t;
}
function Dm(e) {
	return e.randomizer ||= new im(e.seed || 0), e.randomizer.next();
}
function Om(e, t, n, r = 1) {
	return n.roughness * r * (Dm(n) * (t - e) + e);
}
function K(e, t, n = 1) {
	return Om(-e, e, t, n);
}
function km(e, t, n, r, i, a = !1) {
	let o = a ? i.disableMultiStrokeFill : i.disableMultiStroke, s = Am(e, t, n, r, i, !0, !1);
	if (o) return s;
	let c = Am(e, t, n, r, i, !0, !0);
	return s.concat(c);
}
function Am(e, t, n, r, i, a, o) {
	let s = (e - n) ** 2 + (t - r) ** 2, c = Math.sqrt(s), l = 1;
	l = c < 200 ? 1 : c > 500 ? .4 : -.0016668 * c + 1.233334;
	let u = i.maxRandomnessOffset || 0;
	u * u * 100 > s && (u = c / 10);
	let d = u / 2, f = .2 + .2 * Dm(i), p = i.bowing * i.maxRandomnessOffset * (r - t) / 200, m = i.bowing * i.maxRandomnessOffset * (e - n) / 200;
	p = K(p, i, l), m = K(m, i, l);
	let h = [], g = () => K(d, i, l), _ = () => K(u, i, l), v = i.preserveVertices;
	return a && (o ? h.push({
		op: "move",
		data: [e + (v ? 0 : g()), t + (v ? 0 : g())]
	}) : h.push({
		op: "move",
		data: [e + (v ? 0 : K(u, i, l)), t + (v ? 0 : K(u, i, l))]
	})), o ? h.push({
		op: "bcurveTo",
		data: [
			p + e + (n - e) * f + g(),
			m + t + (r - t) * f + g(),
			p + e + 2 * (n - e) * f + g(),
			m + t + 2 * (r - t) * f + g(),
			n + (v ? 0 : g()),
			r + (v ? 0 : g())
		]
	}) : h.push({
		op: "bcurveTo",
		data: [
			p + e + (n - e) * f + _(),
			m + t + (r - t) * f + _(),
			p + e + 2 * (n - e) * f + _(),
			m + t + 2 * (r - t) * f + _(),
			n + (v ? 0 : _()),
			r + (v ? 0 : _())
		]
	}), h;
}
function jm(e, t, n) {
	if (!e.length) return [];
	let r = [];
	r.push([e[0][0] + K(t, n), e[0][1] + K(t, n)]), r.push([e[0][0] + K(t, n), e[0][1] + K(t, n)]);
	for (let i = 1; i < e.length; i++) r.push([e[i][0] + K(t, n), e[i][1] + K(t, n)]), i === e.length - 1 && r.push([e[i][0] + K(t, n), e[i][1] + K(t, n)]);
	return Mm(r, null, n);
}
function Mm(e, t, n) {
	let r = e.length, i = [];
	if (r > 3) {
		let a = [], o = 1 - n.curveTightness;
		i.push({
			op: "move",
			data: [e[1][0], e[1][1]]
		});
		for (let t = 1; t + 2 < r; t++) {
			let n = e[t];
			a[0] = [n[0], n[1]], a[1] = [n[0] + (o * e[t + 1][0] - o * e[t - 1][0]) / 6, n[1] + (o * e[t + 1][1] - o * e[t - 1][1]) / 6], a[2] = [e[t + 1][0] + (o * e[t][0] - o * e[t + 2][0]) / 6, e[t + 1][1] + (o * e[t][1] - o * e[t + 2][1]) / 6], a[3] = [e[t + 1][0], e[t + 1][1]], i.push({
				op: "bcurveTo",
				data: [
					a[1][0],
					a[1][1],
					a[2][0],
					a[2][1],
					a[3][0],
					a[3][1]
				]
			});
		}
		if (t && t.length === 2) {
			let e = n.maxRandomnessOffset;
			i.push({
				op: "lineTo",
				data: [t[0] + K(e, n), t[1] + K(e, n)]
			});
		}
	} else r === 3 ? (i.push({
		op: "move",
		data: [e[1][0], e[1][1]]
	}), i.push({
		op: "bcurveTo",
		data: [
			e[1][0],
			e[1][1],
			e[2][0],
			e[2][1],
			e[2][0],
			e[2][1]
		]
	})) : r === 2 && i.push(...Am(e[0][0], e[0][1], e[1][0], e[1][1], n, !0, !0));
	return i;
}
function Nm(e, t, n, r, i, a, o, s) {
	let c = [], l = [];
	if (s.roughness === 0) {
		e /= 4, l.push([t + r * Math.cos(-e), n + i * Math.sin(-e)]);
		for (let a = 0; a <= 2 * Math.PI; a += e) {
			let e = [t + r * Math.cos(a), n + i * Math.sin(a)];
			c.push(e), l.push(e);
		}
		l.push([t + r * Math.cos(0), n + i * Math.sin(0)]), l.push([t + r * Math.cos(e), n + i * Math.sin(e)]);
	} else {
		let u = K(.5, s) - Math.PI / 2;
		l.push([K(a, s) + t + .9 * r * Math.cos(u - e), K(a, s) + n + .9 * i * Math.sin(u - e)]);
		let d = 2 * Math.PI + u - .01;
		for (let o = u; o < d; o += e) {
			let e = [K(a, s) + t + r * Math.cos(o), K(a, s) + n + i * Math.sin(o)];
			c.push(e), l.push(e);
		}
		l.push([K(a, s) + t + r * Math.cos(u + 2 * Math.PI + .5 * o), K(a, s) + n + i * Math.sin(u + 2 * Math.PI + .5 * o)]), l.push([K(a, s) + t + .98 * r * Math.cos(u + o), K(a, s) + n + .98 * i * Math.sin(u + o)]), l.push([K(a, s) + t + .9 * r * Math.cos(u + .5 * o), K(a, s) + n + .9 * i * Math.sin(u + .5 * o)]);
	}
	return [l, c];
}
function Pm(e, t, n, r, i, a, o, s, c) {
	let l = a + K(.1, c), u = [];
	u.push([K(s, c) + t + .9 * r * Math.cos(l - e), K(s, c) + n + .9 * i * Math.sin(l - e)]);
	for (let a = l; a <= o; a += e) u.push([K(s, c) + t + r * Math.cos(a), K(s, c) + n + i * Math.sin(a)]);
	return u.push([t + r * Math.cos(o), n + i * Math.sin(o)]), u.push([t + r * Math.cos(o), n + i * Math.sin(o)]), Mm(u, null, c);
}
function Fm(e, t, n, r, i, a, o, s) {
	let c = [], l = [s.maxRandomnessOffset || 1, (s.maxRandomnessOffset || 1) + .3], u = [0, 0], d = s.disableMultiStroke ? 1 : 2, f = s.preserveVertices;
	for (let p = 0; p < d; p++) p === 0 ? c.push({
		op: "move",
		data: [o[0], o[1]]
	}) : c.push({
		op: "move",
		data: [o[0] + (f ? 0 : K(l[0], s)), o[1] + (f ? 0 : K(l[0], s))]
	}), u = f ? [i, a] : [i + K(l[p], s), a + K(l[p], s)], c.push({
		op: "bcurveTo",
		data: [
			e + K(l[p], s),
			t + K(l[p], s),
			n + K(l[p], s),
			r + K(l[p], s),
			u[0],
			u[1]
		]
	});
	return c;
}
function Im(e) {
	return [...e];
}
function Lm(e, t = 0) {
	let n = e.length;
	if (n < 3) throw Error("A curve must have at least three points.");
	let r = [];
	if (n === 3) r.push(Im(e[0]), Im(e[1]), Im(e[2]), Im(e[2]));
	else {
		let n = [];
		n.push(e[0], e[0]);
		for (let t = 1; t < e.length; t++) n.push(e[t]), t === e.length - 1 && n.push(e[t]);
		let i = [], a = 1 - t;
		r.push(Im(n[0]));
		for (let e = 1; e + 2 < n.length; e++) {
			let t = n[e];
			i[0] = [t[0], t[1]], i[1] = [t[0] + (a * n[e + 1][0] - a * n[e - 1][0]) / 6, t[1] + (a * n[e + 1][1] - a * n[e - 1][1]) / 6], i[2] = [n[e + 1][0] + (a * n[e][0] - a * n[e + 2][0]) / 6, n[e + 1][1] + (a * n[e][1] - a * n[e + 2][1]) / 6], i[3] = [n[e + 1][0], n[e + 1][1]], r.push(i[1], i[2], i[3]);
		}
	}
	return r;
}
function Rm(e, t) {
	return (e[0] - t[0]) ** 2 + (e[1] - t[1]) ** 2;
}
function zm(e, t, n) {
	let r = Rm(t, n);
	if (r === 0) return Rm(e, t);
	let i = ((e[0] - t[0]) * (n[0] - t[0]) + (e[1] - t[1]) * (n[1] - t[1])) / r;
	return i = Math.max(0, Math.min(1, i)), Rm(e, Bm(t, n, i));
}
function Bm(e, t, n) {
	return [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n];
}
function Vm(e, t, n, r) {
	let i = r || [];
	if (function(e, t) {
		let n = e[t + 0], r = e[t + 1], i = e[t + 2], a = e[t + 3], o = 3 * r[0] - 2 * n[0] - a[0];
		o *= o;
		let s = 3 * r[1] - 2 * n[1] - a[1];
		s *= s;
		let c = 3 * i[0] - 2 * a[0] - n[0];
		c *= c;
		let l = 3 * i[1] - 2 * a[1] - n[1];
		return l *= l, o < c && (o = c), s < l && (s = l), o + s;
	}(e, t) < n) {
		let n = e[t + 0];
		i.length ? (a = i[i.length - 1], o = n, Math.sqrt(Rm(a, o)) > 1 && i.push(n)) : i.push(n), i.push(e[t + 3]);
	} else {
		let r = .5, a = e[t + 0], o = e[t + 1], s = e[t + 2], c = e[t + 3], l = Bm(a, o, r), u = Bm(o, s, r), d = Bm(s, c, r), f = Bm(l, u, r), p = Bm(u, d, r), m = Bm(f, p, r);
		Vm([
			a,
			l,
			f,
			m
		], 0, n, i), Vm([
			m,
			p,
			d,
			c
		], 0, n, i);
	}
	var a, o;
	return i;
}
function Hm(e, t) {
	return Um(e, 0, e.length, t);
}
function Um(e, t, n, r, i) {
	let a = i || [], o = e[t], s = e[n - 1], c = 0, l = 1;
	for (let r = t + 1; r < n - 1; ++r) {
		let t = zm(e[r], o, s);
		t > c && (c = t, l = r);
	}
	return Math.sqrt(c) > r ? (Um(e, t, l + 1, r, a), Um(e, l, n, r, a)) : (a.length || a.push(o), a.push(s)), a;
}
function Wm(e, t = .15, n) {
	let r = [], i = (e.length - 1) / 3;
	for (let n = 0; n < i; n++) Vm(e, 3 * n, t, r);
	return n && n > 0 ? Um(r, 0, r.length, n) : r;
}
var Gm = "none", Km = class {
	constructor(e) {
		this.defaultOptions = {
			maxRandomnessOffset: 2,
			roughness: 1,
			bowing: 1,
			stroke: "#000",
			strokeWidth: 1,
			curveTightness: 0,
			curveFitting: .95,
			curveStepCount: 9,
			fillStyle: "hachure",
			fillWeight: -1,
			hachureAngle: -41,
			hachureGap: -1,
			dashOffset: -1,
			dashGap: -1,
			zigzagOffset: -1,
			seed: 0,
			disableMultiStroke: !1,
			disableMultiStrokeFill: !1,
			preserveVertices: !1,
			fillShapeRoughnessGain: .8
		}, this.config = e || {}, this.config.options && (this.defaultOptions = this._o(this.config.options));
	}
	static newSeed() {
		return Math.floor(Math.random() * 2 ** 31);
	}
	_o(e) {
		return e ? Object.assign({}, this.defaultOptions, e) : this.defaultOptions;
	}
	_d(e, t, n) {
		return {
			shape: e,
			sets: t || [],
			options: n || this.defaultOptions
		};
	}
	line(e, t, n, r, i) {
		let a = this._o(i);
		return this._d("line", [gm(e, t, n, r, a)], a);
	}
	rectangle(e, t, n, r, i) {
		let a = this._o(i), o = [], s = vm(e, t, n, r, a);
		if (a.fill) {
			let i = [
				[e, t],
				[e + n, t],
				[e + n, t + r],
				[e, t + r]
			];
			a.fillStyle === "solid" ? o.push(wm([i], a)) : o.push(Tm([i], a));
		}
		return a.stroke !== Gm && o.push(s), this._d("rectangle", o, a);
	}
	ellipse(e, t, n, r, i) {
		let a = this._o(i), o = [], s = bm(n, r, a), c = xm(e, t, a, s);
		if (a.fill) {
			if (a.fillStyle === "solid") {
				let n = xm(e, t, a, s).opset;
				n.type = "fillPath", o.push(n);
			} else o.push(Tm([c.estimatedPoints], a));
		}
		return a.stroke !== Gm && o.push(c.opset), this._d("ellipse", o, a);
	}
	circle(e, t, n, r) {
		let i = this.ellipse(e, t, n, n, r);
		return i.shape = "circle", i;
	}
	linearPath(e, t) {
		let n = this._o(t);
		return this._d("linearPath", [_m(e, !1, n)], n);
	}
	arc(e, t, n, r, i, a, o = !1, s) {
		let c = this._o(s), l = [], u = Sm(e, t, n, r, i, a, o, !0, c);
		if (o && c.fill) {
			if (c.fillStyle === "solid") {
				let o = Object.assign({}, c);
				o.disableMultiStroke = !0;
				let s = Sm(e, t, n, r, i, a, !0, !1, o);
				s.type = "fillPath", l.push(s);
			} else l.push(function(e, t, n, r, i, a, o) {
				let s = e, c = t, l = Math.abs(n / 2), u = Math.abs(r / 2);
				l += K(.01 * l, o), u += K(.01 * u, o);
				let d = i, f = a;
				for (; d < 0;) d += 2 * Math.PI, f += 2 * Math.PI;
				f - d > 2 * Math.PI && (d = 0, f = 2 * Math.PI);
				let p = (f - d) / o.curveStepCount, m = [];
				for (let e = d; e <= f; e += p) m.push([s + l * Math.cos(e), c + u * Math.sin(e)]);
				return m.push([s + l * Math.cos(f), c + u * Math.sin(f)]), m.push([s, c]), Tm([m], o);
			}(e, t, n, r, i, a, c));
		}
		return c.stroke !== Gm && l.push(u), this._d("arc", l, c);
	}
	curve(e, t) {
		let n = this._o(t), r = [], i = ym(e, n);
		if (n.fill && n.fill !== Gm) {
			if (n.fillStyle === "solid") {
				let t = ym(e, Object.assign(Object.assign({}, n), {
					disableMultiStroke: !0,
					roughness: n.roughness ? n.roughness + n.fillShapeRoughnessGain : 0
				}));
				r.push({
					type: "fillPath",
					ops: this._mergedShape(t.ops)
				});
			} else {
				let t = [], i = e;
				if (i.length) {
					let e = typeof i[0][0] == "number" ? [i] : i;
					for (let r of e) r.length < 3 ? t.push(...r) : r.length === 3 ? t.push(...Wm(Lm([
						r[0],
						r[0],
						r[1],
						r[2]
					]), 10, (1 + n.roughness) / 2)) : t.push(...Wm(Lm(r), 10, (1 + n.roughness) / 2));
				}
				t.length && r.push(Tm([t], n));
			}
		}
		return n.stroke !== Gm && r.push(i), this._d("curve", r, n);
	}
	polygon(e, t) {
		let n = this._o(t), r = [], i = _m(e, !0, n);
		return n.fill && (n.fillStyle === "solid" ? r.push(wm([e], n)) : r.push(Tm([e], n))), n.stroke !== Gm && r.push(i), this._d("polygon", r, n);
	}
	path(e, t) {
		let n = this._o(t), r = [];
		if (!e) return this._d("path", r, n);
		e = (e || "").replace(/\n/g, " ").replace(/(-\s)/g, "-").replace("/(ss)/g", " ");
		let i = n.fill && n.fill !== "transparent" && n.fill !== Gm, a = n.stroke !== Gm, o = !!(n.simplification && n.simplification < 1), s = function(e, t, n) {
			let r = fm(dm(um(e))), i = [], a = [], o = [0, 0], s = [], c = () => {
				s.length >= 4 && a.push(...Wm(s, t)), s = [];
			}, l = () => {
				c(), a.length && (i.push(a), a = []);
			};
			for (let { key: e, data: t } of r) switch (e) {
				case "M":
					l(), o = [t[0], t[1]], a.push(o);
					break;
				case "L":
					c(), a.push([t[0], t[1]]);
					break;
				case "C":
					if (!s.length) {
						let e = a.length ? a[a.length - 1] : o;
						s.push([e[0], e[1]]);
					}
					s.push([t[0], t[1]]), s.push([t[2], t[3]]), s.push([t[4], t[5]]);
					break;
				case "Z": c(), a.push([o[0], o[1]]);
			}
			if (l(), !n) return i;
			let u = [];
			for (let e of i) {
				let t = Hm(e, n);
				t.length && u.push(t);
			}
			return u;
		}(e, 1, o ? 4 - 4 * (n.simplification || 1) : (1 + n.roughness) / 2), c = Cm(e, n);
		if (i) {
			if (n.fillStyle === "solid") {
				if (s.length === 1) {
					let t = Cm(e, Object.assign(Object.assign({}, n), {
						disableMultiStroke: !0,
						roughness: n.roughness ? n.roughness + n.fillShapeRoughnessGain : 0
					}));
					r.push({
						type: "fillPath",
						ops: this._mergedShape(t.ops)
					});
				} else r.push(wm(s, n));
			} else r.push(Tm(s, n));
		}
		return a && (o ? s.forEach(((e) => {
			r.push(_m(e, !1, n));
		})) : r.push(c)), this._d("path", r, n);
	}
	opsToPath(e, t) {
		let n = "";
		for (let r of e.ops) {
			let e = typeof t == "number" && t >= 0 ? r.data.map(((e) => +e.toFixed(t))) : r.data;
			switch (r.op) {
				case "move":
					n += `M${e[0]} ${e[1]} `;
					break;
				case "bcurveTo":
					n += `C${e[0]} ${e[1]}, ${e[2]} ${e[3]}, ${e[4]} ${e[5]} `;
					break;
				case "lineTo": n += `L${e[0]} ${e[1]} `;
			}
		}
		return n.trim();
	}
	toPaths(e) {
		let t = e.sets || [], n = e.options || this.defaultOptions, r = [];
		for (let e of t) {
			let t = null;
			switch (e.type) {
				case "path":
					t = {
						d: this.opsToPath(e),
						stroke: n.stroke,
						strokeWidth: n.strokeWidth,
						fill: Gm
					};
					break;
				case "fillPath":
					t = {
						d: this.opsToPath(e),
						stroke: Gm,
						strokeWidth: 0,
						fill: n.fill || Gm
					};
					break;
				case "fillSketch": t = this.fillSketch(e, n);
			}
			t && r.push(t);
		}
		return r;
	}
	fillSketch(e, t) {
		let n = t.fillWeight;
		return n < 0 && (n = t.strokeWidth / 2), {
			d: this.opsToPath(e),
			stroke: t.fill || Gm,
			strokeWidth: n,
			fill: Gm
		};
	}
	_mergedShape(e) {
		return e.filter(((e, t) => t === 0 || e.op !== "move"));
	}
}, qm = class {
	constructor(e, t) {
		this.canvas = e, this.ctx = this.canvas.getContext("2d"), this.gen = new Km(t);
	}
	draw(e) {
		let t = e.sets || [], n = e.options || this.getDefaultOptions(), r = this.ctx, i = e.options.fixedDecimalPlaceDigits;
		for (let a of t) switch (a.type) {
			case "path":
				r.save(), r.strokeStyle = n.stroke === "none" ? "transparent" : n.stroke, r.lineWidth = n.strokeWidth, n.strokeLineDash && r.setLineDash(n.strokeLineDash), n.strokeLineDashOffset && (r.lineDashOffset = n.strokeLineDashOffset), this._drawToContext(r, a, i), r.restore();
				break;
			case "fillPath": {
				r.save(), r.fillStyle = n.fill || "";
				let t = e.shape === "curve" || e.shape === "polygon" || e.shape === "path" ? "evenodd" : "nonzero";
				this._drawToContext(r, a, i, t), r.restore();
				break;
			}
			case "fillSketch": this.fillSketch(r, a, n);
		}
	}
	fillSketch(e, t, n) {
		let r = n.fillWeight;
		r < 0 && (r = n.strokeWidth / 2), e.save(), n.fillLineDash && e.setLineDash(n.fillLineDash), n.fillLineDashOffset && (e.lineDashOffset = n.fillLineDashOffset), e.strokeStyle = n.fill || "", e.lineWidth = r, this._drawToContext(e, t, n.fixedDecimalPlaceDigits), e.restore();
	}
	_drawToContext(e, t, n, r = "nonzero") {
		e.beginPath();
		for (let r of t.ops) {
			let t = typeof n == "number" && n >= 0 ? r.data.map(((e) => +e.toFixed(n))) : r.data;
			switch (r.op) {
				case "move":
					e.moveTo(t[0], t[1]);
					break;
				case "bcurveTo":
					e.bezierCurveTo(t[0], t[1], t[2], t[3], t[4], t[5]);
					break;
				case "lineTo": e.lineTo(t[0], t[1]);
			}
		}
		t.type === "fillPath" ? e.fill(r) : e.stroke();
	}
	get generator() {
		return this.gen;
	}
	getDefaultOptions() {
		return this.gen.defaultOptions;
	}
	line(e, t, n, r, i) {
		let a = this.gen.line(e, t, n, r, i);
		return this.draw(a), a;
	}
	rectangle(e, t, n, r, i) {
		let a = this.gen.rectangle(e, t, n, r, i);
		return this.draw(a), a;
	}
	ellipse(e, t, n, r, i) {
		let a = this.gen.ellipse(e, t, n, r, i);
		return this.draw(a), a;
	}
	circle(e, t, n, r) {
		let i = this.gen.circle(e, t, n, r);
		return this.draw(i), i;
	}
	linearPath(e, t) {
		let n = this.gen.linearPath(e, t);
		return this.draw(n), n;
	}
	polygon(e, t) {
		let n = this.gen.polygon(e, t);
		return this.draw(n), n;
	}
	arc(e, t, n, r, i, a, o = !1, s) {
		let c = this.gen.arc(e, t, n, r, i, a, o, s);
		return this.draw(c), c;
	}
	curve(e, t) {
		let n = this.gen.curve(e, t);
		return this.draw(n), n;
	}
	path(e, t) {
		let n = this.gen.path(e, t);
		return this.draw(n), n;
	}
}, Jm = "http://www.w3.org/2000/svg", Ym = class {
	constructor(e, t) {
		this.svg = e, this.gen = new Km(t);
	}
	draw(e) {
		let t = e.sets || [], n = e.options || this.getDefaultOptions(), r = this.svg.ownerDocument || window.document, i = r.createElementNS(Jm, "g"), a = e.options.fixedDecimalPlaceDigits;
		for (let o of t) {
			let t = null;
			switch (o.type) {
				case "path":
					t = r.createElementNS(Jm, "path"), t.setAttribute("d", this.opsToPath(o, a)), t.setAttribute("stroke", n.stroke), t.setAttribute("stroke-width", n.strokeWidth + ""), t.setAttribute("fill", "none"), n.strokeLineDash && t.setAttribute("stroke-dasharray", n.strokeLineDash.join(" ").trim()), n.strokeLineDashOffset && t.setAttribute("stroke-dashoffset", `${n.strokeLineDashOffset}`);
					break;
				case "fillPath":
					t = r.createElementNS(Jm, "path"), t.setAttribute("d", this.opsToPath(o, a)), t.setAttribute("stroke", "none"), t.setAttribute("stroke-width", "0"), t.setAttribute("fill", n.fill || ""), e.shape !== "curve" && e.shape !== "polygon" || t.setAttribute("fill-rule", "evenodd");
					break;
				case "fillSketch": t = this.fillSketch(r, o, n);
			}
			t && i.appendChild(t);
		}
		return i;
	}
	fillSketch(e, t, n) {
		let r = n.fillWeight;
		r < 0 && (r = n.strokeWidth / 2);
		let i = e.createElementNS(Jm, "path");
		return i.setAttribute("d", this.opsToPath(t, n.fixedDecimalPlaceDigits)), i.setAttribute("stroke", n.fill || ""), i.setAttribute("stroke-width", r + ""), i.setAttribute("fill", "none"), n.fillLineDash && i.setAttribute("stroke-dasharray", n.fillLineDash.join(" ").trim()), n.fillLineDashOffset && i.setAttribute("stroke-dashoffset", `${n.fillLineDashOffset}`), i;
	}
	get generator() {
		return this.gen;
	}
	getDefaultOptions() {
		return this.gen.defaultOptions;
	}
	opsToPath(e, t) {
		return this.gen.opsToPath(e, t);
	}
	line(e, t, n, r, i) {
		let a = this.gen.line(e, t, n, r, i);
		return this.draw(a);
	}
	rectangle(e, t, n, r, i) {
		let a = this.gen.rectangle(e, t, n, r, i);
		return this.draw(a);
	}
	ellipse(e, t, n, r, i) {
		let a = this.gen.ellipse(e, t, n, r, i);
		return this.draw(a);
	}
	circle(e, t, n, r) {
		let i = this.gen.circle(e, t, n, r);
		return this.draw(i);
	}
	linearPath(e, t) {
		let n = this.gen.linearPath(e, t);
		return this.draw(n);
	}
	polygon(e, t) {
		let n = this.gen.polygon(e, t);
		return this.draw(n);
	}
	arc(e, t, n, r, i, a, o = !1, s) {
		let c = this.gen.arc(e, t, n, r, i, a, o, s);
		return this.draw(c);
	}
	curve(e, t) {
		let n = this.gen.curve(e, t);
		return this.draw(n);
	}
	path(e, t) {
		let n = this.gen.path(e, t);
		return this.draw(n);
	}
}, q = {
	canvas: (e, t) => new qm(e, t),
	svg: (e, t) => new Ym(e, t),
	generator: (e) => new Km(e),
	newSeed: () => Km.newSeed()
}, Xm = 1, Zm = 3;
async function Qm(e) {
	let t = e.getElementsByTagName("img");
	if (!t || t.length === 0) return;
	let n = !$m(e);
	await Promise.all([...t].map((e) => new Promise((t) => {
		function r() {
			if (e.style.display = "flex", e.style.flexDirection = "column", n) {
				let [t = Ve.fontSize] = fd(B().fontSize ? B().fontSize : window.getComputedStyle(document.body).fontSize), n = t * 5 + "px";
				e.style.minWidth = n, e.style.maxWidth = n;
			} else e.style.width = "100%";
			t(e);
		}
		i(r, "setupImage"), setTimeout(() => {
			e.complete && r();
		}), e.addEventListener("error", r), e.addEventListener("load", r);
	})));
}
i(Qm, "configureLabelImages");
function $m(e) {
	return e.nodeType === Zm ? e.textContent?.trim() !== "" : e.nodeType !== Xm || e.tagName.toLowerCase() === "img" ? !1 : [...e.childNodes].some($m);
}
i($m, "hasTextBesidesImages");
var eh = 3, th = 32, nh = /* @__PURE__ */ i(async (e, t, n) => {
	let r = B(), i = e.insert("g").attr("class", n ?? "node default").attr("id", t.domId || t.id), a = i.insert("g").attr("class", "label").attr("style", vd(t.labelStyle)), o = [
		{
			text: typeof t.label == "string" ? t.label : t.label?.[0] ?? "",
			cssClass: "c4-name"
		},
		{
			text: t.stereotype,
			cssClass: "c4-type"
		},
		...(t.description ?? []).map((e) => ({
			text: e,
			cssClass: "c4-descr"
		}))
	].filter((e) => e.text), s = t.width ? Math.max(t.width - 2 * (t.padding ?? 0), th) : B().flowchart?.wrappingWidth ?? 200, c = r.c4?.wrap ?? !0 ? s : 1e400, l = await Promise.all(o.map(async (e) => {
		let n = a.append("g").attr("class", e.cssClass), i = await Op(n, At(gd(e.text ?? ""), r), {
			useHtmlLabels: !1,
			markdown: !1,
			isNode: !0,
			width: c,
			style: t.labelStyle
		}, r);
		return V(i).selectAll("tspan.text-outer-tspan").attr("text-anchor", "middle"), V(i).selectAll("tspan.text-inner-tspan").attr("font-weight", null).attr("font-style", null), {
			el: n,
			box: n.node().getBBox()
		};
	})), u = Math.max(...l.map(({ box: e }) => e.width), 0), d = 0;
	for (let { el: e, box: t } of l) e.attr("transform", `translate(${u / 2 - t.x - t.width / 2}, ${d - t.y})`), d += t.height + eh;
	let f = l.length > 0 ? d - eh : 0;
	return a.insert("rect", ":first-child"), a.attr("transform", `translate(${-u / 2}, ${-f / 2})`), {
		shapeSvg: i,
		bbox: a.node().getBBox(),
		halfPadding: (t.padding ?? 0) / 2,
		label: a
	};
}, "c4LabelHelper"), rh = /* @__PURE__ */ i((e, t) => {
	let { x: n, y: r, width: a, height: o } = e;
	return a >= t ? e : "left" in e ? {
		x: n,
		y: r,
		width: t,
		height: o,
		top: r,
		left: n,
		bottom: r + o,
		right: n + t,
		toJSON: /* @__PURE__ */ i(() => ({}), "toJSON")
	} : {
		x: n - (t - a) / 2,
		y: r,
		width: t,
		height: o
	};
}, "withMinWidth"), J = /* @__PURE__ */ i(async (e, t, n, { ignoreMinWidth: r = !1 } = {}) => {
	if (t.stereotype !== void 0) return nh(e, t, n);
	let i, a = t.useHtmlLabels || $e(B()?.htmlLabels);
	i = n || "node default";
	let o = e.insert("g").attr("class", i).attr("id", t.domId || t.id), s = o.insert("g").attr("class", "label").attr("style", vd(t.labelStyle)), c;
	c = t.label === void 0 ? "" : typeof t.label == "string" ? t.label : t.label[0];
	let l = !!t.icon || !!t.img, u = t.labelType === "markdown", d = c && !t.width && !r ? t.minWidth ?? 0 : 0, f = await Op(s, At(gd(c), B()), {
		useHtmlLabels: a,
		width: t.width || t.wrappingWidth || B().flowchart?.wrappingWidth,
		minWidth: d,
		classes: u ? "markdown-node-label" : "",
		style: t.labelStyle,
		addSvgBackground: l,
		markdown: u
	}, B()), p = (t?.padding ?? 0) / 2, m;
	if (a) {
		let e = f.children[0], t = V(f);
		await Qm(e), m = await fp.measure(() => e.getBoundingClientRect()), m = rh(m, d), t.attr("width", m.width), t.attr("height", m.height);
	} else m = await fp.measure(() => f.getBBox()), m = rh(m, d);
	return a ? s.attr("transform", "translate(" + -m.width / 2 + ", " + -m.height / 2 + ")") : s.attr("transform", "translate(0, " + -m.height / 2 + ")"), t.centerLabel && s.attr("transform", "translate(" + -m.width / 2 + ", " + -m.height / 2 + ")"), s.insert("rect", ":first-child"), {
		shapeSvg: o,
		bbox: m,
		halfPadding: p,
		label: s
	};
}, "labelHelper"), ih = /* @__PURE__ */ i(async (e, t, n) => {
	let r = n.useHtmlLabels ?? St(B()), i = e.insert("g").attr("class", "label").attr("style", n.labelStyle || ""), a = await Op(i, At(gd(t), B()), {
		useHtmlLabels: r,
		width: n.width || B()?.flowchart?.wrappingWidth,
		style: n.labelStyle,
		addSvgBackground: !!n.icon || !!n.img
	}), o = n.padding / 2, s;
	if (St(B())) {
		let e = a.children[0], t = V(a);
		s = await fp.measure(() => e.getBoundingClientRect()), t.attr("width", s.width), t.attr("height", s.height);
	} else s = await fp.measure(() => a.getBBox());
	return r ? i.attr("transform", "translate(" + -s.width / 2 + ", " + -s.height / 2 + ")") : i.attr("transform", "translate(0, " + -s.height / 2 + ")"), n.centerLabel && i.attr("transform", "translate(" + -s.width / 2 + ", " + -s.height / 2 + ")"), i.insert("rect", ":first-child"), {
		shapeSvg: e,
		bbox: s,
		halfPadding: o,
		label: i
	};
}, "insertLabel"), Y = /* @__PURE__ */ i((e, t, n) => {
	if (n) {
		e.width = n.width, e.height = n.height;
		return;
	}
	let r = t.node().getBBox();
	e.width = r.width, e.height = r.height;
}, "updateNodeBounds"), X = /* @__PURE__ */ i((e, t) => (e.look === "handDrawn" ? "rough-node" : "node") + " " + e.cssClasses + " " + (t || ""), "getNodeClasses");
function Z(e) {
	let t = e.map((e, t) => `${t === 0 ? "M" : "L"}${e.x},${e.y}`);
	return t.push("Z"), t.join(" ");
}
i(Z, "createPathFromPoints");
function ah(e, t, n, r, i, a) {
	let o = [], s = n - e, c = r - t, l = s / a, u = 2 * Math.PI / l, d = t + c / 2;
	for (let t = 0; t <= 50; t++) {
		let n = e + t / 50 * s, r = d + i * Math.sin(u * (n - e));
		o.push({
			x: n,
			y: r
		});
	}
	return o;
}
i(ah, "generateFullSineWavePoints");
function oh(e, t, n, r, i, a) {
	let o = [], s = i * Math.PI / 180, c = (a * Math.PI / 180 - s) / (r - 1);
	for (let i = 0; i < r; i++) {
		let r = s + i * c, a = e + n * Math.cos(r), l = t + n * Math.sin(r);
		o.push({
			x: -a,
			y: -l
		});
	}
	return o;
}
i(oh, "generateCirclePoints");
function sh(e) {
	let t = Array.from(e.childNodes).filter((e) => e.tagName === "path"), n = document.createElementNS("http://www.w3.org/2000/svg", "path"), r = t.map((e) => e.getAttribute("d")).filter((e) => e !== null).join(" ");
	n.setAttribute("d", r);
	let a = t.find((e) => e.getAttribute("fill") !== "none"), o = t.find((e) => e.getAttribute("stroke") !== "none"), s = /* @__PURE__ */ i((e, t) => e?.getAttribute(t) ?? void 0, "getAttr");
	if (a) {
		let e = {
			fill: s(a, "fill"),
			"fill-opacity": s(a, "fill-opacity") ?? "1"
		};
		Object.entries(e).forEach(([e, t]) => {
			t && n.setAttribute(e, t);
		});
	}
	if (o) {
		let e = {
			stroke: s(o, "stroke"),
			"stroke-width": s(o, "stroke-width") ?? "1",
			"stroke-opacity": s(o, "stroke-opacity") ?? "1"
		};
		Object.entries(e).forEach(([e, t]) => {
			t && n.setAttribute(e, t);
		});
	}
	let c = document.createElementNS("http://www.w3.org/2000/svg", "g");
	return c.appendChild(n), c;
}
i(sh, "mergePaths");
var ch = /* @__PURE__ */ i((e, t) => {
	var n = e.x, r = e.y, i = t.x - n, a = t.y - r, o = e.width / 2, s = e.height / 2, c, l;
	return Math.abs(a) * o > Math.abs(i) * s ? (a < 0 && (s = -s), c = a === 0 ? 0 : s * i / a, l = s) : (i < 0 && (o = -o), c = o, l = i === 0 ? 0 : o * a / i), {
		x: n + c,
		y: r + l
	};
}, "intersectRect");
function lh(e, t) {
	return e.intersect(t);
}
i(lh, "intersectNode");
var uh = lh;
function dh(e, t, n, r) {
	var i = e.x, a = e.y, o = i - r.x, s = a - r.y, c = Math.sqrt(t * t * s * s + n * n * o * o), l = Math.abs(t * n * o / c);
	r.x < i && (l = -l);
	var u = Math.abs(t * n * s / c);
	return r.y < a && (u = -u), {
		x: i + l,
		y: a + u
	};
}
i(dh, "intersectEllipse");
var fh = dh;
function ph(e, t, n) {
	return fh(e, t, t, n);
}
i(ph, "intersectCircle");
var mh = ph;
function hh(e, t, n, r) {
	{
		let i = t.y - e.y, a = e.x - t.x, o = t.x * e.y - e.x * t.y, s = i * n.x + a * n.y + o, c = i * r.x + a * r.y + o, l = 1e-6;
		if (s !== 0 && c !== 0 && gh(s, c)) return;
		let u = r.y - n.y, d = n.x - r.x, f = r.x * n.y - n.x * r.y, p = u * e.x + d * e.y + f, m = u * t.x + d * t.y + f;
		if (Math.abs(p) < l && Math.abs(m) < l && gh(p, m)) return;
		let h = i * d - u * a;
		return h === 0 ? void 0 : {
			x: (a * f - d * o) / h,
			y: (u * o - i * f) / h
		};
	}
}
i(hh, "intersectLine");
function gh(e, t) {
	return e * t > 0;
}
i(gh, "sameSign");
var _h = hh;
function vh(e, t, n) {
	let r = e.x, i = e.y, a = [], o = 1e400, s = 1e400;
	typeof t.forEach == "function" ? t.forEach(function(e) {
		o = Math.min(o, e.x), s = Math.min(s, e.y);
	}) : (o = Math.min(o, t.x), s = Math.min(s, t.y));
	let c = r - e.width / 2 - o, l = i - e.height / 2 - s;
	for (let r = 0; r < t.length; r++) {
		let i = t[r], o = t[r < t.length - 1 ? r + 1 : 0], s = _h(e, n, {
			x: c + i.x,
			y: l + i.y
		}, {
			x: c + o.x,
			y: l + o.y
		});
		s && a.push(s);
	}
	return a.length ? (a.length > 1 && a.sort(function(e, t) {
		let r = e.x - n.x, i = e.y - n.y, a = Math.sqrt(r * r + i * i), o = t.x - n.x, s = t.y - n.y, c = Math.sqrt(o * o + s * s);
		return a < c ? -1 : a === c ? 0 : 1;
	}), a[0]) : e;
}
i(vh, "intersectPolygon");
var Q = {
	node: uh,
	circle: mh,
	ellipse: fh,
	polygon: vh,
	rect: ch
}, yh = /* @__PURE__ */ i((e, t, n, r, i) => [
	"M",
	e + i,
	t,
	"H",
	e + n - i,
	"A",
	i,
	i,
	0,
	0,
	1,
	e + n,
	t + i,
	"V",
	t + r - i,
	"A",
	i,
	i,
	0,
	0,
	1,
	e + n - i,
	t + r,
	"H",
	e + i,
	"A",
	i,
	i,
	0,
	0,
	1,
	e,
	t + r - i,
	"V",
	t + i,
	"A",
	i,
	i,
	0,
	0,
	1,
	e + i,
	t,
	"Z"
].join(" "), "createRoundedRectPathD"), bh = /* @__PURE__ */ i(async (e, t, n, r = !1, i = !1) => {
	let a = t || "";
	typeof a == "object" && (a = a[0]);
	let o = B(), s = St(o);
	return await Op(e, a, {
		style: n,
		isTitle: r,
		useHtmlLabels: s,
		markdown: !1,
		isNode: i,
		width: 1e400
	}, o);
}, "createLabel");
function xh(e, t) {
	let { labelStyles: n } = W(t);
	t.labelStyle = n;
	let r = X(t), i = r;
	r || (i = "anchor");
	let a = e.insert("g").attr("class", i).attr("id", t.domId || t.id), { cssStyles: o } = t, s = q.svg(a), c = G(t, {
		fill: "black",
		stroke: "none",
		fillStyle: "solid"
	});
	t.look !== "handDrawn" && (c.roughness = 0);
	let u = s.circle(0, 0, 2, c), d = a.insert(() => u, ":first-child");
	return d.attr("class", "anchor").attr("style", vd(o)), Y(t, d), t.intersect = function(e) {
		return l.info("Circle intersect", t, 1, e), Q.circle(t, 1, e);
	}, a;
}
i(xh, "anchor");
function Sh(e, t, n, r, i, a, o) {
	let s = (e + n) / 2, c = (t + r) / 2, l = Math.atan2(r - t, n - e), u = (n - e) / 2, d = (r - t) / 2, f = u / i, p = d / a, m = Math.sqrt(f ** 2 + p ** 2);
	if (m > 1) throw Error("The given radii are too small to create an arc between the points.");
	let h = Math.sqrt(1 - m ** 2), g = s + h * a * Math.sin(l) * (o ? -1 : 1), _ = c - h * i * Math.cos(l) * (o ? -1 : 1), v = Math.atan2((t - _) / a, (e - g) / i), y = Math.atan2((r - _) / a, (n - g) / i) - v;
	o && y < 0 && (y += 2 * Math.PI), !o && y > 0 && (y -= 2 * Math.PI);
	let b = [];
	for (let e = 0; e < 20; e++) {
		let t = v + e / 19 * y, n = g + i * Math.cos(t), r = _ + a * Math.sin(t);
		b.push({
			x: n,
			y: r
		});
	}
	return b;
}
i(Sh, "generateArcPoints");
function Ch(e, t, n) {
	let [r, i] = [t, n].sort((e, t) => t - e);
	return i * (1 - Math.sqrt(1 - (e / r / 2) ** 2));
}
i(Ch, "calculateArcSagitta");
async function wh(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let a = t.padding ?? 0, o = t.look === "neo" ? 16 : a, s = t.look === "neo" ? 12 : a, c = /* @__PURE__ */ i((e) => e + s, "calcTotalHeight"), l = /* @__PURE__ */ i((e) => {
		let t = e / 2;
		return [t / (2.5 + e / 50), t];
	}, "calcEllipseRadius"), { shapeSvg: u, bbox: d } = await J(e, t, X(t)), f = c(t?.height ? t?.height : d.height), [p, m] = l(f), h = Ch(f, p, m), g = (t?.width ? t?.width : d.width) + o * 2 + h - h, _ = f, { cssStyles: v } = t, y = [
		{
			x: g / 2,
			y: -_ / 2
		},
		{
			x: -g / 2,
			y: -_ / 2
		},
		...Sh(-g / 2, -_ / 2, -g / 2, _ / 2, p, m, !1),
		{
			x: g / 2,
			y: _ / 2
		},
		...Sh(g / 2, _ / 2, g / 2, -_ / 2, p, m, !0)
	], b = q.svg(u), x = G(t, {});
	t.look !== "handDrawn" && (x.roughness = 0, x.fillStyle = "solid");
	let S = Z(y), C = b.path(S, x), w = u.insert(() => C, ":first-child");
	return w.attr("class", "basic label-container outer-path"), v && t.look !== "handDrawn" && w.selectAll("path").attr("style", v), r && t.look !== "handDrawn" && w.selectAll("path").attr("style", r), w.attr("transform", `translate(${p / 2}, 0)`), Y(t, w), t.intersect = function(e) {
		return Q.polygon(t, y, e);
	}, u;
}
i(wh, "bowTieRect");
async function Th(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: a } = W(t);
	t.labelStyle = r;
	let { shapeSvg: o, bbox: s, label: c } = await J(e, t, X(t)), l = n?.nodeBorder ?? n?.lineColor ?? "currentColor", u = t.padding ?? 12, d = Math.max(s.width + u * 2, t.width ?? 0, 80), f = Math.max(Math.min(d * .08, 12), 5), p = Math.max(s.height + u * 2 + f, t.height ?? 0), m = -p / 2 + f, h = p / 2, g = d * .72, _ = [
		`M${-d / 2},${m}`,
		`L${-g / 2},${h}`,
		`A${g / 2},${f} 0 0 0 ${g / 2},${h}`,
		`L${d / 2},${m}`,
		`A${d / 2},${f} 0 0 0 ${-d / 2},${m}`,
		"Z"
	].join(" "), { cssStyles: v } = t, y = o.insert("g", ":first-child").attr("class", "basic label-container");
	if (t.look === "handDrawn") {
		let e = q.svg(o).path(_, G(t, {}));
		y.node()?.appendChild(e), v && y.attr("style", v);
	} else y.append("path").attr("d", _).attr("style", a);
	y.append("ellipse").attr("cx", 0).attr("cy", m).attr("rx", d / 2).attr("ry", f).attr("style", `fill:none;stroke:${l};stroke-width:1px`), Y(t, y);
	let b = m + (h - m) / 2;
	c.attr("transform", `translate(${-(s.width / 2) - (s.x - (s.left ?? 0))}, ${b - s.height / 2 - (s.y - (s.top ?? 0))})`);
	let x = /* @__PURE__ */ i((e, t, n) => Array.from({ length: 13 }, (r, i) => {
		let a = Math.PI - i * Math.PI / 12;
		return {
			x: e * Math.cos(a),
			y: t + n * f * Math.sin(a)
		};
	}), "arc"), S = [...x(d / 2, m, -1), ...x(g / 2, h, 1).reverse()];
	return t.intersect = function(e) {
		return Q.polygon(t, S, e);
	}, o;
}
i(Th, "bucket");
var Eh = 20, Dh = 8, Oh = 80, kh = 8;
function Ah(e) {
	let { themeVariables: t } = B(), n = t.clusterBkg, r = t.clusterBorder;
	return e === "flow" ? {
		rx: 10,
		fill: "none",
		stroke: t.flowContainerStroke || t.secondaryBorderColor,
		strokeWidth: .75,
		cssClass: "flow-collapsed"
	} : {
		rx: kh,
		fill: n,
		stroke: r,
		cssClass: "collapsed-group"
	};
}
i(Ah, "getCollapsedStyle");
async function jh(e, t) {
	let n = Ah(t.metadata?.containerType), { fill: r, stroke: i } = n, { nodeStyles: a } = W(t), { shapeSvg: o, bbox: s } = await J(e, t, X(t)), { theme: c, themeVariables: l } = B();
	Gp(o, t.colorIndex, c, l.borderColorArray);
	let u = t.padding ?? 8, d = s.height, f = Math.max(s.width + u * 2, Oh, t?.width ?? 0), p = Math.max(d + Dh + Eh + u * 2, t?.height ?? 0), m = -f / 2, h = -p / 2, g = -(Dh + Eh) / 2, _ = o.select(".label");
	_ && (t.useHtmlLabels ?? St(B()) ? _.attr("transform", `translate(${-s.width / 2}, ${-s.height / 2 + g})`) : _.attr("transform", `translate(0, ${-s.height / 2 + g})`));
	let v;
	if (t.look === "handDrawn") {
		let e = q.svg(o), a = G(t, {
			fill: r,
			stroke: i,
			...n.strokeWidth === void 0 ? {} : { strokeWidth: n.strokeWidth },
			...r === "none" ? { fillWeight: 0 } : { fillStyle: "solid" }
		}), s = e.path(yh(m, h, f, p, n.rx), a);
		v = o.insert(() => s, ":first-child"), v.attr("class", "basic label-container " + n.cssClass).attr("style", vd(t.cssStyles));
	} else v = o.insert("rect", ":first-child"), v.attr("class", "basic label-container " + n.cssClass).attr("style", a).attr("rx", n.rx).attr("ry", n.rx).attr("x", m).attr("y", h).attr("width", f).attr("height", p).attr("fill", r).attr("stroke", i), n.strokeWidth !== void 0 && v.attr("stroke-width", n.strokeWidth + "px");
	let y = h + u + d + Dh;
	o.append("line").attr("class", "collapsed-separator").attr("x1", m + 8).attr("y1", y).attr("x2", m + f - 8).attr("y2", y).attr("stroke", i).attr("stroke-dasharray", "3, 3");
	let b = y + Eh / 2;
	for (let e = -1; e <= 1; e++) o.append("circle").attr("class", "collapsed-indicator").attr("cx", e * 10).attr("cy", b).attr("r", 2.5).attr("fill", i);
	return Y(t, v), t.calcIntersect = function(e, t) {
		return Q.rect(e, t);
	}, t.intersect = function(e) {
		return Q.rect(t, e);
	}, o;
}
i(jh, "collapsedGroup");
function Mh(e, t, n, r) {
	return e.insert("polygon", ":first-child").attr("points", r.map(function(e) {
		return e.x + "," + e.y;
	}).join(" ")).attr("class", "label-container").attr("transform", "translate(" + -t / 2 + "," + n / 2 + ")");
}
i(Mh, "insertPolygonShape");
var Nh = [
	"right",
	"left",
	"up",
	"down"
], Ph = "point", Fh = /* @__PURE__ */ i((e) => {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) switch (n) {
		case "x":
			t.add("right"), t.add("left");
			break;
		case "y":
			t.add("up"), t.add("down");
			break;
		default: t.add(n);
	}
	return t;
}, "expandAndDeduplicateDirections"), Ih = /* @__PURE__ */ i((e) => Nh.filter((t) => e.has(t)).join("|") || Ph, "getDirectionKey"), Lh = {
	"right|left|up|down": /* @__PURE__ */ i(({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: 0,
			y: 0
		},
		{
			x: t,
			y: 0
		},
		{
			x: r / 2,
			y: 2 * n
		},
		{
			x: r - t,
			y: 0
		},
		{
			x: r,
			y: 0
		},
		{
			x: r,
			y: -e / 3
		},
		{
			x: r + 2 * n,
			y: -e / 2
		},
		{
			x: r,
			y: -2 * e / 3
		},
		{
			x: r,
			y: -e
		},
		{
			x: r - t,
			y: -e
		},
		{
			x: r / 2,
			y: -e - 2 * n
		},
		{
			x: t,
			y: -e
		},
		{
			x: 0,
			y: -e
		},
		{
			x: 0,
			y: -2 * e / 3
		},
		{
			x: -2 * n,
			y: -e / 2
		},
		{
			x: 0,
			y: -e / 3
		}
	], "right|left|up|down"),
	"right|left|up": /* @__PURE__ */ i(({ height: e, midpoint: t, width: n }) => [
		{
			x: t,
			y: 0
		},
		{
			x: n - t,
			y: 0
		},
		{
			x: n,
			y: -e / 2
		},
		{
			x: n - t,
			y: -e
		},
		{
			x: t,
			y: -e
		},
		{
			x: 0,
			y: -e / 2
		}
	], "right|left|up"),
	"right|left|down": /* @__PURE__ */ i(({ height: e, midpoint: t, width: n }) => [
		{
			x: 0,
			y: 0
		},
		{
			x: t,
			y: -e
		},
		{
			x: n - t,
			y: -e
		},
		{
			x: n,
			y: 0
		}
	], "right|left|down"),
	"right|up|down": /* @__PURE__ */ i(({ height: e, midpoint: t, width: n }) => [
		{
			x: 0,
			y: 0
		},
		{
			x: n,
			y: -t
		},
		{
			x: n,
			y: -e + t
		},
		{
			x: 0,
			y: -e
		}
	], "right|up|down"),
	"left|up|down": /* @__PURE__ */ i(({ height: e, midpoint: t, width: n }) => [
		{
			x: n,
			y: 0
		},
		{
			x: 0,
			y: -t
		},
		{
			x: 0,
			y: -e + t
		},
		{
			x: n,
			y: -e
		}
	], "left|up|down"),
	"right|left": /* @__PURE__ */ i(({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: t,
			y: 0
		},
		{
			x: t,
			y: -n
		},
		{
			x: r - t,
			y: -n
		},
		{
			x: r - t,
			y: 0
		},
		{
			x: r,
			y: -e / 2
		},
		{
			x: r - t,
			y: -e
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: t,
			y: -e
		},
		{
			x: 0,
			y: -e / 2
		}
	], "right|left"),
	"up|down": /* @__PURE__ */ i(({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: r / 2,
			y: 0
		},
		{
			x: 0,
			y: -n
		},
		{
			x: t,
			y: -n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: 0,
			y: -e + n
		},
		{
			x: r / 2,
			y: -e
		},
		{
			x: r,
			y: -e + n
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: r - t,
			y: -n
		},
		{
			x: r,
			y: -n
		}
	], "up|down"),
	"right|up": /* @__PURE__ */ i(({ height: e, midpoint: t, width: n }) => [
		{
			x: 0,
			y: 0
		},
		{
			x: n,
			y: -t
		},
		{
			x: 0,
			y: -e
		}
	], "right|up"),
	"right|down": /* @__PURE__ */ i(({ height: e, width: t }) => [
		{
			x: 0,
			y: 0
		},
		{
			x: t,
			y: 0
		},
		{
			x: 0,
			y: -e
		}
	], "right|down"),
	"left|up": /* @__PURE__ */ i(({ height: e, midpoint: t, width: n }) => [
		{
			x: n,
			y: 0
		},
		{
			x: 0,
			y: -t
		},
		{
			x: n,
			y: -e
		}
	], "left|up"),
	"left|down": /* @__PURE__ */ i(({ height: e, width: t }) => [
		{
			x: t,
			y: 0
		},
		{
			x: 0,
			y: 0
		},
		{
			x: t,
			y: -e
		}
	], "left|down"),
	right: /* @__PURE__ */ i(({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: t,
			y: -n
		},
		{
			x: t,
			y: -n
		},
		{
			x: r - t,
			y: -n
		},
		{
			x: r - t,
			y: 0
		},
		{
			x: r,
			y: -e / 2
		},
		{
			x: r - t,
			y: -e
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: t,
			y: -e + n
		}
	], "right"),
	left: /* @__PURE__ */ i(({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: t,
			y: 0
		},
		{
			x: t,
			y: -n
		},
		{
			x: r - t,
			y: -n
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: t,
			y: -e
		},
		{
			x: 0,
			y: -e / 2
		}
	], "left"),
	up: /* @__PURE__ */ i(({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: t,
			y: -n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: 0,
			y: -e + n
		},
		{
			x: r / 2,
			y: -e
		},
		{
			x: r,
			y: -e + n
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: r - t,
			y: -n
		}
	], "up"),
	down: /* @__PURE__ */ i(({ height: e, midpoint: t, padding: n, width: r }) => [
		{
			x: r / 2,
			y: 0
		},
		{
			x: 0,
			y: -n
		},
		{
			x: t,
			y: -n
		},
		{
			x: t,
			y: -e + n
		},
		{
			x: r - t,
			y: -e + n
		},
		{
			x: r - t,
			y: -n
		},
		{
			x: r,
			y: -n
		}
	], "down"),
	[Ph]: () => [{
		x: 0,
		y: 0
	}]
}, Rh = /* @__PURE__ */ i((e, t, n, r) => {
	let i = Fh(e), a = (n.padding ?? 0) / 2, o = t.height + 4 * a, s = o / 2, c = r ?? t.width + 2 * s + 2 * a;
	return (Lh[Ih(i)] ?? Lh[Ph])({
		height: o,
		midpoint: s,
		padding: a,
		width: c
	});
}, "getArrowPoints");
async function zh(e, t) {
	let n = t, { shapeSvg: r, bbox: i } = await J(e, n, X(n)), a = n.padding ?? 0, o = i.height + 2 * a, s = o / 2, c = i.width + 2 * s + a, l = n.width ?? 0, u = n.positioned && (n.widthInColumns ?? 1) > 1 && l > c ? l : c, d = Rh(n.directions ?? [], i, n, u), f = Mh(r, u, o, d);
	return f.attr("style", n.style ?? null), Y(n, f), n.intersect = function(e) {
		return Q.polygon(n, d, e);
	}, r;
}
i(zh, "block_arrow");
async function Bh(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, label: s } = await J(e, t, X(t)), c = n?.nodeBorder ?? n?.lineColor ?? "currentColor", l = t.padding ?? 12, u = Math.max(o.width + l * 2, t.width ?? 0, 90), d = Math.max(o.height + l * 2 + 18, t.height ?? 0), f = -d / 2, { cssStyles: p } = t, m = a.insert("g", ":first-child").attr("class", "basic label-container");
	if (t.look === "handDrawn") {
		let e = q.svg(a).path(yh(-u / 2, f, u, d, 12), G(t, {}));
		m.node()?.appendChild(e), p && m.attr("style", p);
	} else m.append("rect").attr("x", -u / 2).attr("y", f).attr("width", u).attr("height", d).attr("rx", 12).attr("ry", 12).attr("style", i);
	m.append("line").attr("x1", -u / 2).attr("y1", f + 18).attr("x2", u / 2).attr("y2", f + 18).attr("style", `stroke:${c};stroke-width:1px`);
	for (let e = 0; e < 3; e++) m.append("circle").attr("cx", -u / 2 + 12 + e * 9).attr("cy", f + 9).attr("r", 2.5).attr("style", `fill:${c};stroke:none`);
	m.append("rect").attr("class", "browser-address-bar").attr("x", -u / 2 + 44).attr("y", f + 4).attr("width", Math.max(u - 56, 10)).attr("height", 10).attr("rx", 3).attr("ry", 3).attr("style", `fill:none;stroke:${c};stroke-width:1px;opacity:0.6`), Y(t, m);
	let h = f + 18 + (d - 18) / 2;
	return s.attr("transform", `translate(${-(o.width / 2) - (o.x - (o.left ?? 0))}, ${h - o.height / 2 - (o.y - (o.top ?? 0))})`), t.intersect = function(e) {
		return Q.rect(t, e);
	}, a;
}
i(Bh, "browser");
var Vh = 12;
async function Hh(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 28 : i, o = t.look === "neo" ? 24 : i, { shapeSvg: s, bbox: c } = await J(e, t, X(t)), l = (t?.width ?? c.width) + (t.look === "neo" ? a * 2 : a + Vh), u = (t?.height ?? c.height) + (t.look === "neo" ? o * 2 : o), d = l, f = -u, p = [
		{
			x: 0 + Vh,
			y: f
		},
		{
			x: d,
			y: f
		},
		{
			x: d,
			y: 0
		},
		{
			x: 0,
			y: 0
		},
		{
			x: 0,
			y: f + Vh
		},
		{
			x: 0 + Vh,
			y: f
		}
	], m, { cssStyles: h } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(s), n = G(t, {}), r = Z(p), i = e.path(r, n);
		m = s.insert(() => i, ":first-child").attr("transform", `translate(${-l / 2}, ${u / 2})`), h && m.attr("style", h);
	} else m = Mh(s, l, u, p);
	return r && m.attr("style", r), Y(t, m), t.intersect = function(e) {
		return Q.polygon(t, p, e);
	}, s;
}
i(Hh, "card");
function Uh(e, t) {
	let { nodeStyles: n } = W(t);
	t.label = "";
	let r = e.insert("g").attr("class", X(t)).attr("id", t.domId ?? t.id), { cssStyles: i } = t, a = Math.max(28, t.width ?? 0), o = [
		{
			x: 0,
			y: a / 2
		},
		{
			x: a / 2,
			y: 0
		},
		{
			x: 0,
			y: -a / 2
		},
		{
			x: -a / 2,
			y: 0
		}
	], s = q.svg(r), c = G(t, {});
	t.look !== "handDrawn" && (c.roughness = 0, c.fillStyle = "solid");
	let l = Z(o), u = s.path(l, c), d = r.insert(() => u, ":first-child");
	return i && t.look !== "handDrawn" && d.selectAll("path").attr("style", i), n && t.look !== "handDrawn" && d.selectAll("path").attr("style", n), t.width = 28, t.height = 28, t.intersect = function(e) {
		return Q.polygon(t, o, e);
	}, r;
}
i(Uh, "choice");
async function Wh(e, t, n) {
	let { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, halfPadding: s } = await J(e, t, X(t), { ignoreMinWidth: !0 }), c = n?.padding ?? s, u = Math.sqrt(o.width ** 2 + o.height ** 2) / 2, d = t.look === "neo" ? u + 16 : u + c, f, { cssStyles: p } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(a), n = G(t, {}), r = e.circle(0, 0, d * 2, n);
		f = a.insert(() => r, ":first-child"), f.attr("class", "basic label-container").attr("style", vd(p));
	} else f = a.insert("circle", ":first-child").attr("class", "basic label-container").attr("style", i).attr("r", d).attr("cx", 0).attr("cy", 0);
	return Y(t, f), t.calcIntersect = function(e, t) {
		let n = e.width / 2;
		return Q.circle(e, n, t);
	}, t.intersect = function(e) {
		return l.info("Circle intersect", t, d, e), Q.circle(t, d, e);
	}, a;
}
i(Wh, "circle");
async function Gh(e, t) {
	let n = t, { shapeSvg: r, bbox: i, halfPadding: a } = await J(e, n, [
		"node",
		n.cssClasses,
		n.class
	].filter(Boolean).join(" ")), o = r.insert("rect", ":first-child"), s = n.padding ?? 0, c = n.positioned ? n.width ?? 0 : i.width + s, l = n.positioned ? n.height ?? 0 : i.height + s, u = n.positioned ? -c / 2 : -i.width / 2 - a, d = n.positioned ? -l / 2 : -i.height / 2 - a;
	return o.attr("class", "basic cluster composite label-container").attr("style", n.style ?? null).attr("rx", n.rx ?? null).attr("ry", n.ry ?? null).attr("x", u).attr("y", d).attr("width", c).attr("height", l), Y(n, o), n.intersect = function(e) {
		return Q.rect(n, e);
	}, r;
}
i(Gh, "composite");
async function Kh(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, label: s } = await J(e, t, X(t)), c = n?.nodeBorder ?? n?.lineColor ?? "currentColor", l = t.padding ?? 12, u = Math.max(o.width + l * 2, t.width ?? 0, 90), d = Math.max(o.height + l * 2 + 20, t.height ?? 0), f = -d / 2, { cssStyles: p } = t, m = a.insert("g", ":first-child").attr("class", "basic label-container");
	if (t.look === "handDrawn") {
		let e = q.svg(a).path(yh(-u / 2, f, u, d, 12), G(t, {}));
		m.node()?.appendChild(e), p && m.attr("style", p);
	} else m.append("rect").attr("x", -u / 2).attr("y", f).attr("width", u).attr("height", d).attr("rx", 12).attr("ry", 12).attr("style", i);
	m.append("text").attr("x", -u / 2 + 12).attr("y", f + 16).attr("class", "console-glyph").attr("style", `font-family:monospace;font-weight:bold;font-size:14px;fill:${c}`).text(">_"), Y(t, m);
	let h = f + 20 + (d - 20) / 2;
	return s.attr("transform", `translate(${-(o.width / 2) - (o.x - (o.left ?? 0))}, ${h - o.height / 2 - (o.y - (o.top ?? 0))})`), t.intersect = function(e) {
		return Q.rect(t, e);
	}, a;
}
i(Kh, "consoleWindow");
function qh(e) {
	let t = Math.cos(Math.PI / 4), n = Math.sin(Math.PI / 4), r = e * 2, i = {
		x: r / 2 * t,
		y: r / 2 * n
	}, a = {
		x: -(r / 2) * t,
		y: r / 2 * n
	}, o = {
		x: -(r / 2) * t,
		y: -(r / 2) * n
	}, s = {
		x: r / 2 * t,
		y: -(r / 2) * n
	};
	return `M ${a.x},${a.y} L ${s.x},${s.y}
                   M ${i.x},${i.y} L ${o.x},${o.y}`;
}
i(qh, "createLine");
function Jh(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n, t.label = "";
	let i = e.insert("g").attr("class", X(t)).attr("id", t.domId ?? t.id), a = Math.max(30, t?.width ?? 0), { cssStyles: o } = t, s = q.svg(i), c = G(t, {});
	t.look !== "handDrawn" && (c.roughness = 0, c.fillStyle = "solid");
	let u = s.circle(0, 0, a * 2, c), d = qh(a), f = s.path(d, c), p = i.insert(() => u, ":first-child");
	return p.insert(() => f), p.attr("class", "outer-path"), o && t.look !== "handDrawn" && p.selectAll("path").attr("style", o), r && t.look !== "handDrawn" && p.selectAll("path").attr("style", r), Y(t, p), t.intersect = function(e) {
		return l.info("crossedCircle intersect", t, {
			radius: a,
			point: e
		}), Q.circle(t, a, e);
	}, i;
}
i(Jh, "crossedCircle");
function Yh(e, t, n, r = 100, i = 0, a = 180) {
	let o = [], s = i * Math.PI / 180, c = (a * Math.PI / 180 - s) / (r - 1);
	for (let i = 0; i < r; i++) {
		let r = s + i * c, a = e + n * Math.cos(r), l = t + n * Math.sin(r);
		o.push({
			x: -a,
			y: -l
		});
	}
	return o;
}
i(Yh, "generateCirclePoints");
async function Xh(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await J(e, t, X(t)), s = t.look === "neo" ? 18 : t.padding ?? 0, c = t.look === "neo" ? 12 : t.padding ?? 0, l = a.width + s, u = a.height + c, d = Math.max(5, u * .1), { cssStyles: f } = t, p = [
		...Yh(l / 2, -u / 2, d, 30, -90, 0),
		{
			x: -l / 2 - d,
			y: d
		},
		...Yh(l / 2 + d * 2, -d, d, 20, -180, -270),
		...Yh(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: -l / 2 - d,
			y: -u / 2
		},
		...Yh(l / 2, u / 2, d, 20, 0, 90)
	], m = [
		{
			x: l / 2,
			y: -u / 2 - d
		},
		{
			x: -l / 2,
			y: -u / 2 - d
		},
		...Yh(l / 2, -u / 2, d, 20, -90, 0),
		{
			x: -l / 2 - d,
			y: -d
		},
		...Yh(l / 2 + l * .1, -d, d, 20, -180, -270),
		...Yh(l / 2 + l * .1, d, d, 20, -90, -180),
		{
			x: -l / 2 - d,
			y: u / 2
		},
		...Yh(l / 2, u / 2, d, 20, 0, 90),
		{
			x: -l / 2,
			y: u / 2 + d
		},
		{
			x: l / 2,
			y: u / 2 + d
		}
	], h = q.svg(i), g = G(t, { fill: "none" });
	t.look !== "handDrawn" && (g.roughness = 0, g.fillStyle = "solid");
	let _ = Z(p).replace("Z", ""), v = h.path(_, g), y = Z(m), b = h.path(y, { ...g }), x = i.insert("g", ":first-child");
	return x.insert(() => b, ":first-child").attr("stroke-opacity", 0), x.insert(() => v, ":first-child"), x.attr("class", "text"), f && t.look !== "handDrawn" && x.selectAll("path").attr("style", f), r && t.look !== "handDrawn" && x.selectAll("path").attr("style", r), x.attr("transform", `translate(${d}, 0)`), o.attr("transform", `translate(${-l / 2 + d - (a.x - (a.left ?? 0))},${-u / 2 + (t.padding ?? 0) / 2 - (a.y - (a.top ?? 0))})`), Y(t, x), t.intersect = function(e) {
		return Q.polygon(t, m, e);
	}, i;
}
i(Xh, "curlyBraceLeft");
function Zh(e, t, n, r = 100, i = 0, a = 180) {
	let o = [], s = i * Math.PI / 180, c = (a * Math.PI / 180 - s) / (r - 1);
	for (let i = 0; i < r; i++) {
		let r = s + i * c, a = e + n * Math.cos(r), l = t + n * Math.sin(r);
		o.push({
			x: a,
			y: l
		});
	}
	return o;
}
i(Zh, "generateCirclePoints");
async function Qh(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await J(e, t, X(t)), s = t.look === "neo" ? 18 : t.padding ?? 0, c = t.look === "neo" ? 12 : t.padding ?? 0, l = a.width + (t.look === "neo" ? s * 2 : s), u = a.height + (t.look === "neo" ? c * 2 : c), d = Math.max(5, u * .1), { cssStyles: f } = t, p = [
		...Zh(l / 2, -u / 2, d, 20, -90, 0),
		{
			x: l / 2 + d,
			y: -d
		},
		...Zh(l / 2 + d * 2, -d, d, 20, -180, -270),
		...Zh(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: l / 2 + d,
			y: u / 2
		},
		...Zh(l / 2, u / 2, d, 20, 0, 90)
	], m = [
		{
			x: -l / 2,
			y: -u / 2 - d
		},
		{
			x: l / 2,
			y: -u / 2 - d
		},
		...Zh(l / 2, -u / 2, d, 20, -90, 0),
		{
			x: l / 2 + d,
			y: -d
		},
		...Zh(l / 2 + d * 2, -d, d, 20, -180, -270),
		...Zh(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: l / 2 + d,
			y: u / 2
		},
		...Zh(l / 2, u / 2, d, 20, 0, 90),
		{
			x: l / 2,
			y: u / 2 + d
		},
		{
			x: -l / 2,
			y: u / 2 + d
		}
	], h = q.svg(i), g = G(t, { fill: "none" });
	t.look !== "handDrawn" && (g.roughness = 0, g.fillStyle = "solid");
	let _ = Z(p).replace("Z", ""), v = h.path(_, g), y = Z(m), b = h.path(y, { ...g }), x = i.insert("g", ":first-child");
	return x.insert(() => b, ":first-child").attr("stroke-opacity", 0), x.insert(() => v, ":first-child"), x.attr("class", "text"), f && t.look !== "handDrawn" && x.selectAll("path").attr("style", f), r && t.look !== "handDrawn" && x.selectAll("path").attr("style", r), x.attr("transform", `translate(${-d}, 0)`), o.attr("transform", `translate(${-l / 2 + (t.padding ?? 0) / 2 - (a.x - (a.left ?? 0))},${-u / 2 + (t.padding ?? 0) / 2 - (a.y - (a.top ?? 0))})`), Y(t, x), t.intersect = function(e) {
		return Q.polygon(t, m, e);
	}, i;
}
i(Qh, "curlyBraceRight");
function $h(e, t, n, r = 100, i = 0, a = 180) {
	let o = [], s = i * Math.PI / 180, c = (a * Math.PI / 180 - s) / (r - 1);
	for (let i = 0; i < r; i++) {
		let r = s + i * c, a = e + n * Math.cos(r), l = t + n * Math.sin(r);
		o.push({
			x: -a,
			y: -l
		});
	}
	return o;
}
i($h, "generateCirclePoints");
async function eg(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await J(e, t, X(t)), s = t.look === "neo" ? 18 : t.padding ?? 0, c = t.look === "neo" ? 12 : t.padding ?? 0, l = a.width + (t.look === "neo" ? s * 2 : s), u = a.height + (t.look === "neo" ? c * 2 : c), d = Math.max(5, u * .1), { cssStyles: f } = t, p = [
		...$h(l / 2, -u / 2, d, 30, -90, 0),
		{
			x: -l / 2 - d,
			y: d
		},
		...$h(l / 2 + d * 2, -d, d, 20, -180, -270),
		...$h(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: -l / 2 - d,
			y: -u / 2
		},
		...$h(l / 2, u / 2, d, 20, 0, 90)
	], m = [
		...$h(-l / 2 + d + d / 2, -u / 2, d, 20, -90, -180),
		{
			x: l / 2 - d / 2,
			y: d
		},
		...$h(-l / 2 - d / 2, -d, d, 20, 0, 90),
		...$h(-l / 2 - d / 2, d, d, 20, -90, 0),
		{
			x: l / 2 - d / 2,
			y: -d
		},
		...$h(-l / 2 + d + d / 2, u / 2, d, 30, -180, -270)
	], h = [
		{
			x: l / 2,
			y: -u / 2 - d
		},
		{
			x: -l / 2,
			y: -u / 2 - d
		},
		...$h(l / 2, -u / 2, d, 20, -90, 0),
		{
			x: -l / 2 - d,
			y: -d
		},
		...$h(l / 2 + d * 2, -d, d, 20, -180, -270),
		...$h(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: -l / 2 - d,
			y: u / 2
		},
		...$h(l / 2, u / 2, d, 20, 0, 90),
		{
			x: -l / 2,
			y: u / 2 + d
		},
		{
			x: l / 2 - d - d / 2,
			y: u / 2 + d
		},
		...$h(-l / 2 + d + d / 2, -u / 2, d, 20, -90, -180),
		{
			x: l / 2 - d / 2,
			y: d
		},
		...$h(-l / 2 - d / 2, -d, d, 20, 0, 90),
		...$h(-l / 2 - d / 2, d, d, 20, -90, 0),
		{
			x: l / 2 - d / 2,
			y: -d
		},
		...$h(-l / 2 + d + d / 2, u / 2, d, 30, -180, -270)
	], g = q.svg(i), _ = G(t, { fill: "none" });
	t.look !== "handDrawn" && (_.roughness = 0, _.fillStyle = "solid");
	let v = Z(p).replace("Z", ""), y = g.path(v, _), b = Z(m).replace("Z", ""), x = g.path(b, _), S = Z(h), C = g.path(S, { ..._ }), w = i.insert("g", ":first-child");
	return w.insert(() => C, ":first-child").attr("stroke-opacity", 0), w.insert(() => y, ":first-child"), w.insert(() => x, ":first-child"), w.attr("class", "text"), f && t.look !== "handDrawn" && w.selectAll("path").attr("style", f), r && t.look !== "handDrawn" && w.selectAll("path").attr("style", r), w.attr("transform", `translate(${d - d / 4}, 0)`), o.attr("transform", `translate(${-l / 2 + (t.padding ?? 0) / 2 - (a.x - (a.left ?? 0))},${-u / 2 + (t.padding ?? 0) / 2 - (a.y - (a.top ?? 0))})`), Y(t, w), t.intersect = function(e) {
		return Q.polygon(t, h, e);
	}, i;
}
i(eg, "curlyBraces");
async function tg(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i, { shapeSvg: s, bbox: c } = await J(e, t, X(t)), l = Math.max(5, c.height + o * 2, t?.height ?? 0), u = l / 2, d = u - Math.sqrt(Math.max(0, u ** 2 - (c.height / 2) ** 2)), f = Math.max(l / 4, d), p = Math.max(20, c.width + a * 2 + f * 2, (c.width + a * 2) * 1.25, t?.width ?? 0), { cssStyles: m } = t, h = q.svg(s), g = G(t, {});
	t.look !== "handDrawn" && (g.roughness = 0, g.fillStyle = "solid");
	let _ = p, v = l, y = _ - u, b = v / 4, x = [
		{
			x: y,
			y: 0
		},
		{
			x: b,
			y: 0
		},
		{
			x: 0,
			y: v / 2
		},
		{
			x: b,
			y: v
		},
		{
			x: y,
			y: v
		},
		...oh(-y, -v / 2, u, 50, 270, 90)
	], S = Z(x), C = h.path(S, g), w = s.insert(() => C, ":first-child");
	return w.attr("class", "basic label-container outer-path"), m && t.look !== "handDrawn" && w.selectChildren("path").attr("style", m), r && t.look !== "handDrawn" && w.selectChildren("path").attr("style", r), w.attr("transform", `translate(${-p / 2}, ${-l / 2})`), Y(t, w), t.intersect = function(e) {
		return Q.polygon(t, x, e);
	}, s;
}
i(tg, "curvedTrapezoid");
async function ng(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await J(e, t, X(t)), s = t.padding ?? 20, c = Math.max(a.width + s * 2, t.width ?? 0, 100), l = Math.min(Math.max(c * .23, 16), 56), u = l * .27, d = Math.max(a.height + s * 2, t.height ? t.height - (2 * l - u) : 0), f = Math.min(c * .177, d * .45), p = d + 2 * l - u, m = -p / 2, h = m + 2 * l - u, g = i.insert("g", ":first-child").attr("class", "basic label-container"), { cssStyles: _ } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(i), n = G(t, {}), r = e.path(yh(-c / 2, h, c, d, f), n), a = e.circle(0, m + l, l * 2, n);
		g.insert(() => a, ":first-child"), g.insert(() => r, ":first-child"), _ && g.attr("style", _);
	} else g.append("rect").attr("x", -c / 2).attr("y", h).attr("width", c).attr("height", d).attr("rx", f).attr("ry", f).attr("style", r), g.append("circle").attr("cx", 0).attr("cy", m + l).attr("r", l).attr("style", r);
	Y(t, g);
	let v = h + d / 2;
	o.attr("transform", `translate(${-(a.width / 2) - (a.x - (a.left ?? 0))}, ${v - a.height / 2 - (a.y - (a.top ?? 0))})`);
	let y = m + l, b = Math.asin(Math.min(1, (h - y) / l)) * 180 / Math.PI, x = [
		...oh(0, -y, l, 24, 180 + b, -b),
		...oh(-(-c / 2 + f), -(h + f), f, 12, 90, 0),
		...oh(-(-c / 2 + f), -(p / 2 - f), f, 12, 360, 270),
		...oh(-(c / 2 - f), -(p / 2 - f), f, 12, 270, 180),
		...oh(-(c / 2 - f), -(h + f), f, 12, 180, 90)
	];
	return t.intersect = function(e) {
		return Q.polygon(t, x, e);
	}, i;
}
i(ng, "person");
var rg = /* @__PURE__ */ i((e, t, n, r, i, a) => [
	`M${e},${t + a}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`a${i},${a} 0,0,0 ${-n},0`,
	`l0,${r}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`l0,${-r}`
].join(" "), "createCylinderPathD"), ig = /* @__PURE__ */ i((e, t, n, r, i, a) => [
	`M${e},${t + a}`,
	`M${e + n},${t + a}`,
	`a${i},${a} 0,0,0 ${-n},0`,
	`l0,${r}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`l0,${-r}`
].join(" "), "createOuterCylinderPathD"), ag = /* @__PURE__ */ i((e, t, n, r, i, a) => [`M${e - n / 2},${-r / 2}`, `a${i},${a} 0,0,0 ${n},0`].join(" "), "createInnerCylinderPathD"), og = 8, sg = 8;
async function cg(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 24 : i, o = t.look === "neo" ? 24 : i, s = t.width ?? 0;
	if (t.width && (t.width -= o, t.width < sg && (t.width = sg)), t.height) {
		let e = s / 2 / (2.5 + s / 50);
		t.height = t.height - a - e * 3, t.height < og && (t.height = og);
	}
	let { shapeSvg: c, bbox: l, label: u } = await J(e, t, X(t)), d = Math.max(t.width ?? 0, l.width) + o, f = d / 2, p = f / (2.5 + d / 50), m = Math.max(t.height ?? 0, l.height) + a + p, h, { cssStyles: g } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(c), n = ig(0, 0, d, m, f, p), r = ag(0, p, d, m, f, p), i = G(t, {}), a = e.path(n, i), o = e.path(r, G(t, { fill: "none" }));
		h = c.insert(() => o, ":first-child"), h = c.insert(() => a, ":first-child"), h.attr("class", "basic label-container"), g && h.attr("style", g);
	} else {
		let e = rg(0, 0, d, m, f, p);
		h = c.insert("path", ":first-child").attr("d", e).attr("class", "basic label-container outer-path").attr("style", vd(g)).attr("style", r);
	}
	return h.attr("label-offset-y", p), h.attr("transform", `translate(${-d / 2}, ${-(m / 2 + p)})`), Y(t, h), u.attr("transform", `translate(${-(l.width / 2) - (l.x - (l.left ?? 0))}, ${-(l.height / 2) + (t.padding ?? 0) / 1.5 - (l.y - (l.top ?? 0))})`), t.intersect = function(e) {
		let n = Q.rect(t, e), r = n.x - (t.x ?? 0);
		if (f != 0 && (Math.abs(r) < (t.width ?? 0) / 2 || Math.abs(r) == (t.width ?? 0) / 2 && Math.abs(n.y - (t.y ?? 0)) > (t.height ?? 0) / 2 - p)) {
			let i = p * p * (1 - r * r / (f * f));
			i > 0 && (i = Math.sqrt(i)), i = p - i, e.y - (t.y ?? 0) > 0 && (i = -i), n.y += i;
		}
		return n;
	}, c;
}
i(cg, "cylinder");
async function lg(e, t, n) {
	let { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o } = await J(e, t, X(t)), s = Math.max(o.width + n.labelPaddingX * 2, t?.width || 0), c = Math.max(o.height + n.labelPaddingY * 2, t?.height || 0), l = -s / 2, u = -c / 2, d, { rx: f, ry: p } = t, { cssStyles: m } = t;
	if (n?.rx && n.ry && (f = n.rx, p = n.ry), t.look === "handDrawn") {
		let e = q.svg(a), n = G(t, {}), r = f || p ? e.path(yh(l, u, s, c, f || 0), n) : e.rectangle(l, u, s, c, n);
		d = a.insert(() => r, ":first-child"), d.attr("class", "basic label-container").attr("style", vd(m));
	} else d = a.insert("rect", ":first-child"), d.attr("class", "basic label-container").attr("style", i).attr("rx", vd(f)).attr("ry", vd(p)).attr("x", l).attr("y", u).attr("width", s).attr("height", c);
	return Y(t, d, t.look === "handDrawn" ? void 0 : {
		width: s,
		height: c
	}), t.calcIntersect = function(e, t) {
		return Q.rect(e, t);
	}, t.intersect = function(e) {
		return Q.rect(t, e);
	}, a;
}
i(lg, "drawRect");
async function ug(e, t) {
	let { cssClasses: n, labelPaddingX: r, labelPaddingY: i, padding: a, width: o, height: s } = t, c = await lg(e, t, {
		rx: 0,
		ry: 0,
		classes: n ?? "",
		labelPaddingX: r ?? (a ?? 0) * 2,
		labelPaddingY: i ?? a ?? 0
	});
	if (t.look === "handDrawn") {
		let e = q.svg(c), n = G(t, {}), r = c.select(".basic.label-container > path:nth-child(2)"), i = r.node();
		if (!i) return c;
		let a = null;
		if (i instanceof SVGGraphicsElement) a = i.getBBox();
		else return c;
		return c.insert(() => e.line(a.x, a.y, a.x + a.width, a.y, n), ".basic.label-container g.label"), c.insert(() => e.line(a.x, a.y + a.height, a.x + a.width, a.y + a.height, n), ".basic.label-container g.label"), r.remove(), c;
	}
	let l = c.select(".basic.label-container"), u = (Number(l.attr("width")) || o) ?? 0, d = (Number(l.attr("height")) || s) ?? 0;
	return u > 0 && d > 0 && l.attr("stroke-dasharray", `${u} ${d}`), c;
}
i(ug, "datastore");
async function dg(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.look === "neo" ? 16 : t.padding ?? 0, a = t.look === "neo" ? 16 : t.padding ?? 0, { shapeSvg: o, bbox: s, label: c } = await J(e, t, X(t)), l = s.width + i, u = s.height + a, d = u * .2, f = -l / 2, p = -u / 2 - d / 2, { cssStyles: m } = t, h = q.svg(o), g = G(t, {});
	t.look !== "handDrawn" && (g.roughness = 0, g.fillStyle = "solid");
	let _ = [
		{
			x: f,
			y: p + d
		},
		{
			x: -f,
			y: p + d
		},
		{
			x: -f,
			y: -p
		},
		{
			x: f,
			y: -p
		},
		{
			x: f,
			y: p
		},
		{
			x: -f,
			y: p
		},
		{
			x: -f,
			y: p + d
		}
	], v = h.polygon(_.map((e) => [e.x, e.y]), g), y = o.insert(() => v, ":first-child");
	return y.attr("class", "basic label-container outer-path"), m && t.look !== "handDrawn" && y.selectAll("path").attr("style", m), r && t.look !== "handDrawn" && y.selectAll("path").attr("style", r), c.attr("transform", `translate(${f + (t.padding ?? 0) / 2 - (s.x - (s.left ?? 0))}, ${p + d + (t.padding ?? 0) / 2 - (s.y - (s.top ?? 0))})`), Y(t, y), t.intersect = function(e) {
		return Q.rect(t, e);
	}, o;
}
i(dg, "dividedRectangle");
async function fg(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t), i = t.look === "neo" ? 12 : 5;
	t.labelStyle = n;
	let a = t.padding ?? 0, o = t.look === "neo" ? 16 : a, { shapeSvg: s, bbox: c } = await J(e, t, X(t), { ignoreMinWidth: !0 }), u = Math.sqrt(c.width ** 2 + c.height ** 2) / 2, d = (t?.width ? t?.width / 2 : u) + (o ?? 0), f = d + i, p, { cssStyles: m } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(s), n = G(t, {
			roughness: .2,
			strokeWidth: 2.5
		}), r = G(t, {
			roughness: .2,
			strokeWidth: 1.5
		}), i = e.circle(0, 0, f * 2, n), a = e.circle(0, 0, d * 2, r);
		p = s.insert("g", ":first-child"), p.attr("class", vd(t.cssClasses)).attr("style", vd(m)), p.node()?.appendChild(i), p.node()?.appendChild(a);
	} else {
		p = s.insert("g", ":first-child");
		let e = p.insert("circle", ":first-child"), t = p.insert("circle");
		p.attr("class", "basic label-container").attr("style", r), e.attr("class", "outer-circle").attr("style", r).attr("r", f).attr("cx", 0).attr("cy", 0), t.attr("class", "inner-circle").attr("style", r).attr("r", d).attr("cx", 0).attr("cy", 0);
	}
	return Y(t, p), t.intersect = function(e) {
		return l.info("DoubleCircle intersect", t, f, e), Q.circle(t, f, e);
	}, s;
}
i(fg, "doublecircle");
async function pg(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, halfPadding: o } = await J(e, t, X(t)), { theme: s, themeVariables: c } = B();
	Gp(i, t.colorIndex, s, c.borderColorArray);
	let l = o ?? 10, u = a.width / 2 + l * 2, d = a.height / 2 + l * 2, f, { cssStyles: p } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(i), n = G(t, {}), r = e.ellipse(0, 0, u * 2, d * 2, n);
		f = i.insert(() => r, ":first-child"), f.attr("class", "basic label-container"), p && f.attr("style", p);
	} else f = i.insert("ellipse", ":first-child").attr("class", "basic label-container").attr("style", r).attr("rx", u).attr("ry", d).attr("cx", 0).attr("cy", 0);
	return t.width = u * 2, t.height = d * 2, Y(t, f), t.calcIntersect = function(e, t) {
		let n = e.width / 2, r = e.height / 2;
		return Q.ellipse(e, n, r, t);
	}, t.intersect = function(e) {
		return Q.ellipse(t, u, d, e);
	}, i;
}
i(pg, "usecaseEllipse");
function mg(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = W(t);
	t.label = "", t.labelStyle = r;
	let a = e.insert("g").attr("class", X(t)).attr("id", t.domId ?? t.id), { cssStyles: o } = t, s = q.svg(a), { nodeBorder: c } = n, u = G(t, { fillStyle: "solid" });
	t.look !== "handDrawn" && (u.roughness = 0);
	let d = s.circle(0, 0, 14, u), f = a.insert(() => d, ":first-child");
	return f.selectAll("path").attr("style", `fill: ${c} !important;`), o && o.length > 0 && t.look !== "handDrawn" && f.selectAll("path").attr("style", o), i && t.look !== "handDrawn" && f.selectAll("path").attr("style", i), Y(t, f), t.intersect = function(e) {
		return l.info("filledCircle intersect", t, {
			radius: 7,
			point: e
		}), Q.circle(t, 7, e);
	}, a;
}
i(mg, "filledCircle");
var hg = 10, gg = 10;
async function _g(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? i * 2 : i;
	(t.width || t.height) && (t.height = t?.height ?? 0, t.height < hg && (t.height = hg), t.width = (t?.width ?? 0) - a - a / 2, t.width < gg && (t.width = gg));
	let { shapeSvg: o, bbox: s, label: c } = await J(e, t, X(t)), u = (t?.width ? t?.width : s.width) + (a ?? 0), d = t?.height ? t?.height : u + s.height, f = d, p = [
		{
			x: 0,
			y: -d
		},
		{
			x: f,
			y: -d
		},
		{
			x: f / 2,
			y: 0
		}
	], { cssStyles: m } = t, h = q.svg(o), g = G(t, {});
	t.look !== "handDrawn" && (g.roughness = 0, g.fillStyle = "solid");
	let _ = Z(p), v = h.path(_, g), y = o.insert(() => v, ":first-child").attr("transform", `translate(${-d / 2}, ${d / 2})`).attr("class", "outer-path");
	return m && t.look !== "handDrawn" && y.selectChildren("path").attr("style", m), r && t.look !== "handDrawn" && y.selectChildren("path").attr("style", r), t.width = u, t.height = d, Y(t, y), c.attr("transform", `translate(${-s.width / 2 - (s.x - (s.left ?? 0))}, ${-d / 2 + (t.padding ?? 0) / 2 + (s.y - (s.top ?? 0))})`), t.intersect = function(e) {
		return l.info("Triangle intersect", t, p, e), Q.polygon(t, p, e);
	}, o;
}
i(_g, "flippedTriangle");
async function vg(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await J(e, t, X(t)), s = t.padding ?? 12, c = Math.max(a.width + s * 2, t.width ?? 0, 90), l = a.height + s * 2, u = Math.max(Math.min(l * .16, 14), 8), d = Math.max(l + u, t.height ?? 0), f = d - u, p = Math.max(c * .38, 28), m = -d / 2, h = [
		{
			x: -c / 2,
			y: m
		},
		{
			x: -c / 2 + p,
			y: m
		},
		{
			x: -c / 2 + p,
			y: m + u
		},
		{
			x: c / 2,
			y: m + u
		},
		{
			x: c / 2,
			y: d / 2
		},
		{
			x: -c / 2,
			y: d / 2
		}
	], g = [
		`M${h[0].x},${h[0].y}`,
		...h.slice(1).map((e) => `L${e.x},${e.y}`),
		"Z"
	].join(" "), { cssStyles: _ } = t, v;
	if (t.look === "handDrawn") {
		let e = q.svg(i).path(g, G(t, {}));
		v = i.insert(() => e, ":first-child").attr("class", "basic label-container"), _ && v.attr("style", _);
	} else v = i.insert("path", ":first-child").attr("d", g).attr("class", "basic label-container").attr("style", r);
	t.look === "handDrawn" ? Y(t, v) : Y(t, v, {
		width: c,
		height: d
	});
	let y = m + u + f / 2;
	return o.attr("transform", `translate(${-(a.width / 2) - (a.x - (a.left ?? 0))}, ${y - a.height / 2 - (a.y - (a.top ?? 0))})`), t.intersect = function(e) {
		return Q.polygon(t, h, e);
	}, i;
}
i(vg, "folder");
function yg(e, t, { dir: n, config: { state: r, themeVariables: i } }) {
	let { nodeStyles: a } = W(t);
	t.label = "";
	let o = e.insert("g").attr("class", X(t)).attr("id", t.domId ?? t.id), { cssStyles: s } = t, c = Math.max(70, t?.width ?? 0), l = Math.max(10, t?.height ?? 0);
	(n === "LR" || n === "RL") && (c = Math.max(10, t?.width ?? 0), l = Math.max(70, t?.height ?? 0));
	let u = -1 * c / 2, d = -1 * l / 2, f = q.svg(o), p = G(t, {
		stroke: i.lineColor,
		fill: i.lineColor
	});
	t.look !== "handDrawn" && (p.roughness = 0, p.fillStyle = "solid");
	let m = f.rectangle(u, d, c, l, p), h = o.insert(() => m, ":first-child");
	s && t.look !== "handDrawn" && h.selectAll("path").attr("style", s), a && t.look !== "handDrawn" && h.selectAll("path").attr("style", a), Y(t, h);
	let g = r?.padding ?? 0;
	return t.width && t.height && (t.width += g / 2 || 0, t.height += g / 2 || 0), t.intersect = function(e) {
		return Q.rect(t, e);
	}, o;
}
i(yg, "forkJoin");
async function bg(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.look === "neo" ? 16 : t.padding ?? 0, a = t.look === "neo" ? 12 : t.padding ?? 0;
	(t.width || t.height) && (t.height = (t?.height ?? 0) - a * 2, t.height < 10 && (t.height = 10), t.width = (t?.width ?? 0) - i * 2, t.width < 15 && (t.width = 15));
	let { shapeSvg: o, bbox: s } = await J(e, t, X(t)), c = (t?.height ? t?.height : Math.max(10, s.height)) + a * 2, u = c / 2, d = u - Math.sqrt(Math.max(0, u ** 2 - (s.height / 2) ** 2)), f = (t?.width ? t?.width : Math.max(15, s.width) + d * 2) + i * 2, { cssStyles: p } = t, m = q.svg(o), h = G(t, {});
	t.look !== "handDrawn" && (h.roughness = 0, h.fillStyle = "solid");
	let g = [
		{
			x: -f / 2,
			y: -c / 2
		},
		{
			x: f / 2 - u,
			y: -c / 2
		},
		...oh(-f / 2 + u, 0, u, 50, 90, 270),
		{
			x: f / 2 - u,
			y: c / 2
		},
		{
			x: -f / 2,
			y: c / 2
		}
	], _ = Z(g), v = m.path(_, h), y = o.insert(() => v, ":first-child");
	return y.attr("class", "basic label-container outer-path"), p && t.look !== "handDrawn" && y.selectChildren("path").attr("style", p), r && t.look !== "handDrawn" && y.selectChildren("path").attr("style", r), Y(t, y), t.intersect = function(e) {
		return l.info("Pill intersect", t, {
			radius: u,
			point: e
		}), Q.polygon(t, g, e);
	}, o;
}
i(bg, "halfRoundedRectangle");
var xg = /* @__PURE__ */ i((e, t, n, r, i) => [
	`M${e + i},${t}`,
	`L${e + n - i},${t}`,
	`L${e + n},${t - r / 2}`,
	`L${e + n - i},${t - r}`,
	`L${e + i},${t - r}`,
	`L${e},${t - r / 2}`,
	"Z"
].join(" "), "createHexagonPathD");
async function Sg(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t), i = t.look === "neo" ? 3.5 : 4;
	t.labelStyle = n;
	let a = t.padding ?? 0, o = t.look === "neo" ? 70 : a, s = t.look === "neo" ? 32 : a;
	if (t.width || t.height) {
		let e = (t.height ?? 0) / i;
		t.width = (t?.width ?? 0) - 2 * e - s, t.height = (t.height ?? 0) - o;
	}
	let { shapeSvg: c, bbox: l } = await J(e, t, X(t)), u = (t?.height ? t?.height : l.height) + o, d = u / i, f = (t?.width ? t?.width : l.width) + 2 * d + s, p = [
		{
			x: d,
			y: 0
		},
		{
			x: f - d,
			y: 0
		},
		{
			x: f,
			y: -u / 2
		},
		{
			x: f - d,
			y: -u
		},
		{
			x: d,
			y: -u
		},
		{
			x: 0,
			y: -u / 2
		}
	], m, { cssStyles: h } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(c), n = G(t, {}), r = xg(0, 0, f, u, d), i = e.path(r, n);
		m = c.insert(() => i, ":first-child").attr("transform", `translate(${-f / 2}, ${u / 2})`), h && m.attr("style", h);
	} else m = Mh(c, f, u, p);
	return r && m.attr("style", r), t.width = f, t.height = u, Y(t, m), t.intersect = function(e) {
		return Q.polygon(t, p, e);
	}, c;
}
i(Sg, "hexagon");
async function Cg(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.label = "", t.labelStyle = n;
	let { shapeSvg: i } = await J(e, t, X(t)), a = Math.max(30, t?.width ?? 0), o = Math.max(30, t?.height ?? 0), { cssStyles: s } = t, c = q.svg(i), u = G(t, {});
	t.look !== "handDrawn" && (u.roughness = 0, u.fillStyle = "solid");
	let d = [
		{
			x: 0,
			y: 0
		},
		{
			x: a,
			y: 0
		},
		{
			x: 0,
			y: o
		},
		{
			x: a,
			y: o
		}
	], f = Z(d), p = c.path(f, u), m = i.insert(() => p, ":first-child");
	return m.attr("class", "basic label-container outer-path"), s && t.look !== "handDrawn" && m.selectChildren("path").attr("style", s), r && t.look !== "handDrawn" && m.selectChildren("path").attr("style", r), m.attr("transform", `translate(${-a / 2}, ${-o / 2})`), Y(t, m), t.intersect = function(e) {
		return l.info("Pill intersect", t, { points: d }), Q.polygon(t, d, e);
	}, i;
}
i(Cg, "hourglass");
async function wg(e, t, { config: { themeVariables: n, flowchart: r } }) {
	let { labelStyles: i } = W(t);
	t.labelStyle = i;
	let a = t.assetHeight ?? 48, o = t.assetWidth ?? 48, s = Math.max(a, o), c = r?.wrappingWidth;
	t.width = Math.max(s, c ?? 0);
	let { shapeSvg: u, bbox: d, label: f } = await J(e, t, "icon-shape default"), p = t.pos === "t", m = s, h = s, { nodeBorder: g } = n, { stylesMap: _ } = Mp(t), v = -h / 2, y = -m / 2, b = t.label ? 8 : 0, x = q.svg(u), S = G(t, {
		stroke: "none",
		fill: "none"
	});
	t.look !== "handDrawn" && (S.roughness = 0, S.fillStyle = "solid");
	let C = x.rectangle(v, y, h, m, S), w = Math.max(h, d.width), T = m + d.height + b, E = x.rectangle(-w / 2, -T / 2, w, T, {
		...S,
		fill: "transparent",
		stroke: "none"
	}), D = u.insert(() => C, ":first-child"), O = u.insert(() => E);
	if (t.icon) {
		let e = u.append("g");
		e.html(`<g>${await Al(t.icon, {
			height: s,
			width: s,
			fallbackPrefix: ""
		})}</g>`);
		let n = e.node().getBBox(), r = n.width, i = n.height, a = n.x, o = n.y;
		e.attr("transform", `translate(${-r / 2 - a},${p ? d.height / 2 + b / 2 - i / 2 - o : -d.height / 2 - b / 2 - i / 2 - o})`), e.attr("style", `color: ${_.get("stroke") ?? g};`);
	}
	return f.attr("transform", `translate(${-d.width / 2 - (d.x - (d.left ?? 0))},${p ? -T / 2 : T / 2 - d.height})`), D.attr("transform", `translate(0,${p ? d.height / 2 + b / 2 : -d.height / 2 - b / 2})`), Y(t, O), t.intersect = function(e) {
		if (l.info("iconSquare intersect", t, e), !t.label) return Q.rect(t, e);
		let n = t.x ?? 0, r = t.y ?? 0, i = t.height ?? 0, a = [];
		return a = p ? [
			{
				x: n - d.width / 2,
				y: r - i / 2
			},
			{
				x: n + d.width / 2,
				y: r - i / 2
			},
			{
				x: n + d.width / 2,
				y: r - i / 2 + d.height + b
			},
			{
				x: n + h / 2,
				y: r - i / 2 + d.height + b
			},
			{
				x: n + h / 2,
				y: r + i / 2
			},
			{
				x: n - h / 2,
				y: r + i / 2
			},
			{
				x: n - h / 2,
				y: r - i / 2 + d.height + b
			},
			{
				x: n - d.width / 2,
				y: r - i / 2 + d.height + b
			}
		] : [
			{
				x: n - h / 2,
				y: r - i / 2
			},
			{
				x: n + h / 2,
				y: r - i / 2
			},
			{
				x: n + h / 2,
				y: r - i / 2 + m
			},
			{
				x: n + d.width / 2,
				y: r - i / 2 + m
			},
			{
				x: n + d.width / 2 / 2,
				y: r + i / 2
			},
			{
				x: n - d.width / 2,
				y: r + i / 2
			},
			{
				x: n - d.width / 2,
				y: r - i / 2 + m
			},
			{
				x: n - h / 2,
				y: r - i / 2 + m
			}
		], Q.polygon(t, a, e);
	}, u;
}
i(wg, "icon");
async function Tg(e, t, { config: { themeVariables: n, flowchart: r } }) {
	let { labelStyles: i } = W(t);
	t.labelStyle = i;
	let a = t.assetHeight ?? 48, o = t.assetWidth ?? 48, s = Math.max(a, o), c = r?.wrappingWidth;
	t.width = Math.max(s, c ?? 0);
	let { shapeSvg: u, bbox: d, label: f } = await J(e, t, "icon-shape default"), p = t.label ? 8 : 0, m = t.pos === "t", { nodeBorder: h, mainBkg: g } = n, { stylesMap: _ } = Mp(t), v = q.svg(u), y = G(t, {});
	t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid"), y.stroke = _.get("fill") ?? g;
	let b = u.append("g");
	t.icon && b.html(`<g>${await Al(t.icon, {
		height: s,
		width: s,
		fallbackPrefix: ""
	})}</g>`);
	let x = b.node().getBBox(), S = x.width, C = x.height, w = x.x, T = x.y, E = Math.max(S, C) * Math.SQRT2 + 40, D = v.circle(0, 0, E, y), O = Math.max(E, d.width), k = E + d.height + p, A = v.rectangle(-O / 2, -k / 2, O, k, {
		...y,
		fill: "transparent",
		stroke: "none"
	}), j = u.insert(() => D, ":first-child"), M = u.insert(() => A);
	return b.attr("transform", `translate(${-S / 2 - w},${m ? d.height / 2 + p / 2 - C / 2 - T : -d.height / 2 - p / 2 - C / 2 - T})`), b.attr("style", `color: ${_.get("stroke") ?? h};`), f.attr("transform", `translate(${-d.width / 2 - (d.x - (d.left ?? 0))},${m ? -k / 2 : k / 2 - d.height})`), j.attr("transform", `translate(0,${m ? d.height / 2 + p / 2 : -d.height / 2 - p / 2})`), Y(t, M), t.intersect = function(e) {
		return l.info("iconSquare intersect", t, e), Q.rect(t, e);
	}, u;
}
i(Tg, "iconCircle");
async function Eg(e, t, { config: { themeVariables: n, flowchart: r } }) {
	let { labelStyles: i } = W(t);
	t.labelStyle = i;
	let a = t.assetHeight ?? 48, o = t.assetWidth ?? 48, s = Math.max(a, o), c = r?.wrappingWidth;
	t.width = Math.max(s, c ?? 0);
	let { shapeSvg: u, bbox: d, halfPadding: f, label: p } = await J(e, t, "icon-shape default"), m = t.pos === "t", h = s + f * 2, g = s + f * 2, { nodeBorder: _, mainBkg: v } = n, { stylesMap: y } = Mp(t), b = -g / 2, x = -h / 2, S = t.label ? 8 : 0, C = q.svg(u), w = G(t, {});
	t.look !== "handDrawn" && (w.roughness = 0, w.fillStyle = "solid"), w.stroke = y.get("fill") ?? v;
	let T = C.path(yh(b, x, g, h, 5), w), E = Math.max(g, d.width), D = h + d.height + S, O = C.rectangle(-E / 2, -D / 2, E, D, {
		...w,
		fill: "transparent",
		stroke: "none"
	}), k = u.insert(() => T, ":first-child").attr("class", "icon-shape2"), A = u.insert(() => O);
	if (t.icon) {
		let e = u.append("g");
		e.html(`<g>${await Al(t.icon, {
			height: s,
			width: s,
			fallbackPrefix: ""
		})}</g>`);
		let n = e.node().getBBox(), r = n.width, i = n.height, a = n.x, o = n.y;
		e.attr("transform", `translate(${-r / 2 - a},${m ? d.height / 2 + S / 2 - i / 2 - o : -d.height / 2 - S / 2 - i / 2 - o})`), e.attr("style", `color: ${y.get("stroke") ?? _};`);
	}
	return p.attr("transform", `translate(${-d.width / 2 - (d.x - (d.left ?? 0))},${m ? -D / 2 : D / 2 - d.height})`), k.attr("transform", `translate(0,${m ? d.height / 2 + S / 2 : -d.height / 2 - S / 2})`), Y(t, A), t.intersect = function(e) {
		if (l.info("iconSquare intersect", t, e), !t.label) return Q.rect(t, e);
		let n = t.x ?? 0, r = t.y ?? 0, i = t.height ?? 0, a = [];
		return a = m ? [
			{
				x: n - d.width / 2,
				y: r - i / 2
			},
			{
				x: n + d.width / 2,
				y: r - i / 2
			},
			{
				x: n + d.width / 2,
				y: r - i / 2 + d.height + S
			},
			{
				x: n + g / 2,
				y: r - i / 2 + d.height + S
			},
			{
				x: n + g / 2,
				y: r + i / 2
			},
			{
				x: n - g / 2,
				y: r + i / 2
			},
			{
				x: n - g / 2,
				y: r - i / 2 + d.height + S
			},
			{
				x: n - d.width / 2,
				y: r - i / 2 + d.height + S
			}
		] : [
			{
				x: n - g / 2,
				y: r - i / 2
			},
			{
				x: n + g / 2,
				y: r - i / 2
			},
			{
				x: n + g / 2,
				y: r - i / 2 + h
			},
			{
				x: n + d.width / 2,
				y: r - i / 2 + h
			},
			{
				x: n + d.width / 2 / 2,
				y: r + i / 2
			},
			{
				x: n - d.width / 2,
				y: r + i / 2
			},
			{
				x: n - d.width / 2,
				y: r - i / 2 + h
			},
			{
				x: n - g / 2,
				y: r - i / 2 + h
			}
		], Q.polygon(t, a, e);
	}, u;
}
i(Eg, "iconRounded");
async function Dg(e, t, { config: { themeVariables: n, flowchart: r } }) {
	let { labelStyles: i } = W(t);
	t.labelStyle = i;
	let a = t.assetHeight ?? 48, o = t.assetWidth ?? 48, s = Math.max(a, o), c = r?.wrappingWidth;
	t.width = Math.max(s, c ?? 0);
	let { shapeSvg: u, bbox: d, halfPadding: f, label: p } = await J(e, t, "icon-shape default"), m = t.pos === "t", h = s + f * 2, g = s + f * 2, { nodeBorder: _, mainBkg: v } = n, { stylesMap: y } = Mp(t), b = -g / 2, x = -h / 2, S = t.label ? 8 : 0, C = q.svg(u), w = G(t, {});
	t.look !== "handDrawn" && (w.roughness = 0, w.fillStyle = "solid"), w.stroke = y.get("fill") ?? v;
	let T = C.path(yh(b, x, g, h, .1), w), E = Math.max(g, d.width), D = h + d.height + S, O = C.rectangle(-E / 2, -D / 2, E, D, {
		...w,
		fill: "transparent",
		stroke: "none"
	}), k = u.insert(() => T, ":first-child"), A = u.insert(() => O);
	if (t.icon) {
		let e = u.append("g");
		e.html(`<g>${await Al(t.icon, {
			height: s,
			width: s,
			fallbackPrefix: ""
		})}</g>`);
		let n = e.node().getBBox(), r = n.width, i = n.height, a = n.x, o = n.y;
		e.attr("transform", `translate(${-r / 2 - a},${m ? d.height / 2 + S / 2 - i / 2 - o : -d.height / 2 - S / 2 - i / 2 - o})`), e.attr("style", `color: ${y.get("stroke") ?? _};`);
	}
	return p.attr("transform", `translate(${-d.width / 2 - (d.x - (d.left ?? 0))},${m ? -D / 2 : D / 2 - d.height})`), k.attr("transform", `translate(0,${m ? d.height / 2 + S / 2 : -d.height / 2 - S / 2})`), Y(t, A), t.intersect = function(e) {
		if (l.info("iconSquare intersect", t, e), !t.label) return Q.rect(t, e);
		let n = t.x ?? 0, r = t.y ?? 0, i = t.height ?? 0, a = [];
		return a = m ? [
			{
				x: n - d.width / 2,
				y: r - i / 2
			},
			{
				x: n + d.width / 2,
				y: r - i / 2
			},
			{
				x: n + d.width / 2,
				y: r - i / 2 + d.height + S
			},
			{
				x: n + g / 2,
				y: r - i / 2 + d.height + S
			},
			{
				x: n + g / 2,
				y: r + i / 2
			},
			{
				x: n - g / 2,
				y: r + i / 2
			},
			{
				x: n - g / 2,
				y: r - i / 2 + d.height + S
			},
			{
				x: n - d.width / 2,
				y: r - i / 2 + d.height + S
			}
		] : [
			{
				x: n - g / 2,
				y: r - i / 2
			},
			{
				x: n + g / 2,
				y: r - i / 2
			},
			{
				x: n + g / 2,
				y: r - i / 2 + h
			},
			{
				x: n + d.width / 2,
				y: r - i / 2 + h
			},
			{
				x: n + d.width / 2 / 2,
				y: r + i / 2
			},
			{
				x: n - d.width / 2,
				y: r + i / 2
			},
			{
				x: n - d.width / 2,
				y: r - i / 2 + h
			},
			{
				x: n - g / 2,
				y: r - i / 2 + h
			}
		], Q.polygon(t, a, e);
	}, u;
}
i(Dg, "iconSquare");
async function Og(e, t, { config: { flowchart: n } }) {
	let r = new Image();
	r.src = t?.img ?? "", await r.decode();
	let i = Number(r.naturalWidth.toString().replace("px", "")), a = Number(r.naturalHeight.toString().replace("px", ""));
	t.imageAspectRatio = i / a;
	let { labelStyles: o } = W(t);
	t.labelStyle = o;
	let s = n?.wrappingWidth;
	t.defaultWidth = n?.wrappingWidth;
	let c = Math.max(t.label ? s ?? 0 : 0, t?.assetWidth ?? i), u = t.constraint === "on" && t?.assetHeight ? t.assetHeight * t.imageAspectRatio : c, d = t.constraint === "on" ? u / t.imageAspectRatio : t?.assetHeight ?? a;
	t.width = Math.max(u, s ?? 0);
	let { shapeSvg: f, bbox: p, label: m } = await J(e, t, "image-shape default"), h = t.pos === "t", g = -u / 2, _ = -d / 2, v = t.label ? 8 : 0, y = q.svg(f), b = G(t, {});
	t.look !== "handDrawn" && (b.roughness = 0, b.fillStyle = "solid");
	let x = y.rectangle(g, _, u, d, b), S = Math.max(u, p.width), C = d + p.height + v, w = y.rectangle(-S / 2, -C / 2, S, C, {
		...b,
		fill: "none",
		stroke: "none"
	}), T = f.insert(() => x, ":first-child"), E = f.insert(() => w);
	if (t.img) {
		let e = f.append("image");
		e.attr("href", t.img), e.attr("width", u), e.attr("height", d), e.attr("preserveAspectRatio", "none"), e.attr("transform", `translate(${-u / 2},${h ? C / 2 - d : -C / 2})`);
	}
	return m.attr("transform", `translate(${-p.width / 2 - (p.x - (p.left ?? 0))},${h ? -d / 2 - p.height / 2 - v / 2 : d / 2 - p.height / 2 + v / 2})`), T.attr("transform", `translate(0,${h ? p.height / 2 + v / 2 : -p.height / 2 - v / 2})`), Y(t, E), t.intersect = function(e) {
		if (l.info("iconSquare intersect", t, e), !t.label) return Q.rect(t, e);
		let n = t.x ?? 0, r = t.y ?? 0, i = t.height ?? 0, a = [];
		return a = h ? [
			{
				x: n - p.width / 2,
				y: r - i / 2
			},
			{
				x: n + p.width / 2,
				y: r - i / 2
			},
			{
				x: n + p.width / 2,
				y: r - i / 2 + p.height + v
			},
			{
				x: n + u / 2,
				y: r - i / 2 + p.height + v
			},
			{
				x: n + u / 2,
				y: r + i / 2
			},
			{
				x: n - u / 2,
				y: r + i / 2
			},
			{
				x: n - u / 2,
				y: r - i / 2 + p.height + v
			},
			{
				x: n - p.width / 2,
				y: r - i / 2 + p.height + v
			}
		] : [
			{
				x: n - u / 2,
				y: r - i / 2
			},
			{
				x: n + u / 2,
				y: r - i / 2
			},
			{
				x: n + u / 2,
				y: r - i / 2 + d
			},
			{
				x: n + p.width / 2,
				y: r - i / 2 + d
			},
			{
				x: n + p.width / 2 / 2,
				y: r + i / 2
			},
			{
				x: n - p.width / 2,
				y: r + i / 2
			},
			{
				x: n - p.width / 2,
				y: r - i / 2 + d
			},
			{
				x: n - u / 2,
				y: r - i / 2 + d
			}
		], Q.polygon(t, a, e);
	}, f;
}
i(Og, "imageSquare");
async function kg(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = i, o = t.look === "neo" ? i * 2 : i, { shapeSvg: s, bbox: c } = await J(e, t, X(t)), l = Math.max(c.height + a * 2, t.height ?? 0), u = Math.max(c.width + o * 2, (t.width ?? 0) - l), d = [
		{
			x: 0,
			y: 0
		},
		{
			x: u,
			y: 0
		},
		{
			x: u + 3 * l / 6,
			y: -l
		},
		{
			x: -3 * l / 6,
			y: -l
		}
	], f, { cssStyles: p } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(s), n = G(t, {}), r = Z(d), i = e.path(r, n);
		f = s.insert(() => i, ":first-child").attr("transform", `translate(${-u / 2}, ${l / 2})`), p && f.attr("style", p);
	} else f = Mh(s, u, l, d);
	return r && f.attr("style", r), t.width = u, t.height = l, Y(t, f), t.intersect = function(e) {
		return Q.polygon(t, d, e);
	}, s;
}
i(kg, "inv_trapezoid");
async function Ag(e, t) {
	let { shapeSvg: n, bbox: r, label: i } = await J(e, t, "label"), a = n.insert("rect", ":first-child");
	return a.attr("width", .1).attr("height", .1), n.attr("class", "label edgeLabel"), i.attr("transform", `translate(${-(r.width / 2) - (r.x - (r.left ?? 0))}, ${-(r.height / 2) - (r.y - (r.top ?? 0))})`), Y(t, a), t.intersect = function(e) {
		return Q.rect(t, e);
	}, n;
}
i(Ag, "labelRect");
async function jg(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = i, o = t.look === "neo" ? i * 2 : i, { shapeSvg: s, bbox: c } = await J(e, t, X(t)), l = Math.max(c.height + a, t.height ?? 0), u = Math.max(c.width + o, (t.width ?? 0) - l), d = [
		{
			x: 0,
			y: 0
		},
		{
			x: u + 3 * l / 6,
			y: 0
		},
		{
			x: u,
			y: -l
		},
		{
			x: -(3 * l) / 6,
			y: -l
		}
	], f, { cssStyles: p } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(s), n = G(t, {}), r = Z(d), i = e.path(r, n);
		f = s.insert(() => i, ":first-child").attr("transform", `translate(${-u / 2}, ${l / 2})`), p && f.attr("style", p);
	} else f = Mh(s, u, l, d);
	return r && f.attr("style", r), t.width = u, t.height = l, Y(t, f), t.intersect = function(e) {
		return Q.polygon(t, d, e);
	}, s;
}
i(jg, "lean_left");
async function Mg(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = i, o = t.look === "neo" ? i * 2 : i, { shapeSvg: s, bbox: c } = await J(e, t, X(t)), l = Math.max(c.height + a, t.height ?? 0), u = Math.max(c.width + o, (t.width ?? 0) - l), d = [
		{
			x: -3 * l / 6,
			y: 0
		},
		{
			x: u,
			y: 0
		},
		{
			x: u + 3 * l / 6,
			y: -l
		},
		{
			x: 0,
			y: -l
		}
	], f, { cssStyles: p } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(s), n = G(t, {}), r = Z(d), i = e.path(r, n);
		f = s.insert(() => i, ":first-child").attr("transform", `translate(${-u / 2}, ${l / 2})`), p && f.attr("style", p);
	} else f = Mh(s, u, l, d);
	return r && f.attr("style", r), t.width = u, t.height = l, Y(t, f), t.intersect = function(e) {
		return Q.polygon(t, d, e);
	}, s;
}
i(Mg, "lean_right");
function Ng(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.label = "", t.labelStyle = n;
	let i = e.insert("g").attr("class", X(t)).attr("id", t.domId ?? t.id), { cssStyles: a } = t, o = Math.max(35, t?.width ?? 0), s = Math.max(35, t?.height ?? 0), c = [
		{
			x: o,
			y: 0
		},
		{
			x: 0,
			y: s + 3.5
		},
		{
			x: o - 14,
			y: s + 3.5
		},
		{
			x: 0,
			y: 2 * s
		},
		{
			x: o,
			y: s - 3.5
		},
		{
			x: 14,
			y: s - 3.5
		}
	], u = q.svg(i), d = G(t, {});
	t.look !== "handDrawn" && (d.roughness = 0, d.fillStyle = "solid");
	let f = Z(c), p = u.path(f, d), m = i.insert(() => p, ":first-child");
	return m.attr("class", "outer-path"), a && t.look !== "handDrawn" && m.selectAll("path").attr("style", a), r && t.look !== "handDrawn" && m.selectAll("path").attr("style", r), m.attr("transform", `translate(-${o / 2},${-s})`), Y(t, m), t.intersect = function(e) {
		return l.info("lightningBolt intersect", t, e), Q.polygon(t, c, e);
	}, i;
}
i(Ng, "lightningBolt");
var Pg = /* @__PURE__ */ i((e, t, n, r, i, a, o) => [
	`M${e},${t + a}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`a${i},${a} 0,0,0 ${-n},0`,
	`l0,${r}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`l0,${-r}`,
	`M${e},${t + a + o}`,
	`a${i},${a} 0,0,0 ${n},0`
].join(" "), "createCylinderPathD"), Fg = /* @__PURE__ */ i((e, t, n, r, i, a, o) => [
	`M${e},${t + a}`,
	`M${e + n},${t + a}`,
	`a${i},${a} 0,0,0 ${-n},0`,
	`l0,${r}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`l0,${-r}`,
	`M${e},${t + a + o}`,
	`a${i},${a} 0,0,0 ${n},0`
].join(" "), "createOuterCylinderPathD"), Ig = /* @__PURE__ */ i((e, t, n, r, i, a) => [`M${e - n / 2},${-r / 2}`, `a${i},${a} 0,0,0 ${n},0`].join(" "), "createInnerCylinderPathD"), Lg = 10, Rg = 10;
async function zg(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 24 : i;
	if (t.width || t.height) {
		let e = t.width ?? 0;
		t.width = (t.width ?? 0) - a, t.width < Rg && (t.width = Rg);
		let n = e / 2 / (2.5 + e / 50);
		t.height = (t.height ?? 0) - o - n * 3, t.height < Lg && (t.height = Lg);
	}
	let { shapeSvg: s, bbox: c, label: l } = await J(e, t, X(t)), u = (t?.width ? t?.width : c.width) + a * 2, d = u / 2, f = d / (2.5 + u / 50), p = (t?.height ? t?.height : c.height) + f + o * 2, m = p * .1, h, { cssStyles: g } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(s), n = Fg(0, 0, u, p, d, f, m), r = Ig(0, f, u, p, d, f), i = G(t, {}), a = e.path(n, i), o = e.path(r, i);
		s.insert(() => o, ":first-child").attr("class", "line"), h = s.insert(() => a, ":first-child"), h.attr("class", "basic label-container"), g && h.attr("style", g);
	} else {
		let e = Pg(0, 0, u, p, d, f, m);
		h = s.insert("path", ":first-child").attr("d", e).attr("class", "basic label-container outer-path").attr("style", vd(g)).attr("style", r);
	}
	return h.attr("label-offset-y", f), h.attr("transform", `translate(${-u / 2}, ${-(p / 2 + f)})`), Y(t, h), l.attr("transform", `translate(${-(c.width / 2) - (c.x - (c.left ?? 0))}, ${-(c.height / 2) + f - (c.y - (c.top ?? 0))})`), t.intersect = function(e) {
		let n = Q.rect(t, e), r = n.x - (t.x ?? 0);
		if (d != 0 && (Math.abs(r) < (t.width ?? 0) / 2 || Math.abs(r) == (t.width ?? 0) / 2 && Math.abs(n.y - (t.y ?? 0)) > (t.height ?? 0) / 2 - f)) {
			let i = f * f * (1 - r * r / (d * d));
			i > 0 && (i = Math.sqrt(i)), i = f - i, e.y - (t.y ?? 0) > 0 && (i = -i), n.y += i;
		}
		return n;
	}, s;
}
i(zg, "linedCylinder");
async function Bg(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i;
	(t.width || t.height) && (t.width = (t.width ?? 0) * 10 / 11 - a * 2, t.width < 10 && (t.width = 10), t.height = (t?.height ?? 0) - o * 2, t.height < 10 && (t.height = 10));
	let { shapeSvg: s, bbox: c, label: l } = await J(e, t, X(t)), u = (t?.width ? t?.width : c.width) + (a ?? 0) * 2, d = (t?.height ? t?.height : c.height) + (o ?? 0) * 2, f = t.look === "neo" ? d / 4 : d / 8, p = d + f, { cssStyles: m } = t, h = q.svg(s), g = G(t, {});
	t.look !== "handDrawn" && (g.roughness = 0, g.fillStyle = "solid");
	let _ = [
		{
			x: -u / 2 - u / 2 * .1,
			y: -p / 2
		},
		{
			x: -u / 2 - u / 2 * .1,
			y: p / 2
		},
		...ah(-u / 2 - u / 2 * .1, p / 2, u / 2 + u / 2 * .1, p / 2, f, .8),
		{
			x: u / 2 + u / 2 * .1,
			y: -p / 2
		},
		{
			x: -u / 2 - u / 2 * .1,
			y: -p / 2
		},
		{
			x: -u / 2,
			y: -p / 2
		},
		{
			x: -u / 2,
			y: p / 2 * 1.1
		},
		{
			x: -u / 2,
			y: -p / 2
		}
	], v = h.polygon(_.map((e) => [e.x, e.y]), g), y = s.insert(() => v, ":first-child");
	return y.attr("class", "basic label-container outer-path"), m && t.look !== "handDrawn" && y.selectAll("path").attr("style", m), r && t.look !== "handDrawn" && y.selectAll("path").attr("style", r), y.attr("transform", `translate(0,${-f / 2})`), l.attr("transform", `translate(${-u / 2 + (t.padding ?? 0) + u / 2 * .1 / 2 - (c.x - (c.left ?? 0))},${-d / 2 + (t.padding ?? 0) - f - (c.y - (c.top ?? 0))})`), Y(t, y), t.intersect = function(e) {
		return Q.polygon(t, _, e);
	}, s;
}
i(Bg, "linedWaveEdgedRect");
var Vg = 56, Hg = 72, Ug = 8, Wg = 2, Gg = 8, Kg = {
	normal: "usecase-actor-shape usecase-actor-normal",
	hollow: "usecase-actor-hollow",
	awesome: "usecase-actor-awesome",
	icon: "usecase-actor-icon"
}, qg = Math.PI / 3, Jg = .6, Yg = /* @__PURE__ */ i((e, t) => {
	let n = t * Jg, r = t * Math.sqrt(1 - Jg ** 2), i = Math.cos(qg), a = -Math.sin(qg), o = n * -a, s = e + n * i, c = r * i, l = r * a;
	return `M ${o - c} ${s - l} L ${o + c} ${s + l}`;
}, "businessMarkerPathForCircle"), Xg = {
	normal: Yg(-24, 12),
	hollow: Yg(-23, 9),
	awesome: Yg(-21, 13),
	icon: "M 12 -8 L 26 -26"
}, Zg = /* @__PURE__ */ i((e, t, n) => {
	let r = (t.x ?? 0) - (t.left ?? 0), i = (t.y ?? 0) - (t.top ?? 0);
	e.attr("transform", `translate(${-t.width / 2 - r},${n - t.height / 2 - i})`);
}, "positionLabel"), Qg = /* @__PURE__ */ i((e, t, n, r, i = !1) => {
	if (t.look === "handDrawn") {
		let a = q.svg(e).path(n, G(t, i ? { fill: "none" } : {}));
		return e.insert(() => a, ":first-child").attr("class", r);
	}
	let a = e.append("path").attr("class", r).attr("d", n);
	return i && a.attr("fill", "none"), a;
}, "appendActorPath"), $g = /* @__PURE__ */ i((e, t, n, r, i, a, o = !1) => {
	if (t.look === "handDrawn") {
		let s = q.svg(e).circle(n, r, i * 2, G(t, o ? { fill: "none" } : {}));
		return e.insert(() => s, ":first-child").attr("class", a);
	}
	let s = e.append("circle").attr("class", a).attr("cx", n).attr("cy", r).attr("r", i);
	return o && s.attr("fill", "none"), s;
}, "appendActorCircle"), e_ = /* @__PURE__ */ i((e, t, n) => {
	t.business && e.append("path").attr("class", "usecase-business-marker usecase-actor-business-marker").attr("d", Xg[n]).attr("fill", "none").attr("style", "stroke: inherit !important; stroke-width: inherit !important");
}, "appendBusinessActorMarker");
async function t_(e, t, n, r) {
	let { labelStyles: i, nodeStyles: a } = W(t);
	t.labelStyle = i;
	let { shapeSvg: o, bbox: s, label: c } = await J(e, n === "icon" || t.stereotype !== void 0 ? {
		...t,
		icon: n === "icon" ? void 0 : t.icon,
		stereotype: void 0
	} : t, X(t, `usecase-actor-variant usecase-actor-${n}`)), l = t.accessibleName ?? t.label;
	l && o.attr("role", "img").attr("aria-label", l), c.attr("class", "label actor-label usecase-actor-label");
	let { theme: u, themeVariables: d } = B();
	Gp(o, t.colorIndex, u, d.borderColorArray);
	let f, p;
	if (t.stereotype) {
		let e = await ih(o, `\xAB${t.stereotype}\xBB`, {
			labelStyle: i,
			useHtmlLabels: t.useHtmlLabels,
			padding: 0,
			centerLabel: !0,
			width: t.wrappingWidth
		});
		f = e.label.attr("class", "label usecase-stereotype"), p = e.bbox;
	}
	let m = o.append("g").attr("class", `usecase-actor-glyph ${Kg[n]}`).attr("style", a || null);
	await r(m, t), e_(m, t, n);
	let h = t.padding ?? Gg, g = p?.height ?? 0, _ = Hg + Ug + s.height + (p ? g + Wg : 0), v = Math.max(Vg, s.width, p?.width ?? 0) + h * 2, y = _ + h * 2, b = -_ / 2;
	m.attr("transform", `translate(0,${b + Hg / 2})`);
	let x = b + Hg + Ug;
	return f && p && (x += g / 2, Zg(f, p, x), x += g / 2 + Wg), Zg(c, s, x + s.height / 2), Y(t, o.insert("rect", ":first-child").attr("class", "usecase-actor-outline").attr("x", -v / 2).attr("y", -y / 2).attr("width", v).attr("height", y).attr("opacity", 0).attr("aria-hidden", "true")), t.intersect = (e) => Q.rect(t, e), o;
}
i(t_, "renderUsecaseActor");
var n_ = "M 0 -12 C 6.627 -12 12 -17.373 12 -24 C 12 -30.627 6.627 -36 0 -36 C -6.627 -36 -12 -30.627 -12 -24 C -12 -17.373 -6.627 -12 0 -12 Z M 0 -12 V 8 M -17 -5 H 17 M 0 8 L -15 28 M 0 8 L 15 28";
async function r_(e, t) {
	return t_(e, t, "normal", (e, t) => {
		Qg(e, t, n_, "usecase-actor-stick");
	});
}
i(r_, "usecaseActor");
var i_ = "M 0 -34 C 7.18 -34 13 -28.18 13 -21 C 13 -13.82 7.18 -8 0 -8 C -7.18 -8 -13 -13.82 -13 -21 C -13 -28.18 -7.18 -34 0 -34 Z M -24 25 C -24 7 -14 -3 0 -3 C 14 -3 24 7 24 25 C 24 28 21 30 18 30 H -18 C -21 30 -24 28 -24 25 Z";
async function a_(e, t) {
	return t_(e, t, "awesome", (e, t) => {
		Qg(e, t, i_, "usecase-actor-awesome-silhouette");
	});
}
i(a_, "usecaseActorAwesome");
var o_ = "M -22 -10 H 22 V 0 H 6 L 22 17 L 13 28 L 0 13 L -13 28 L -22 17 L -6 0 H -22 Z";
async function s_(e, t) {
	return t_(e, t, "hollow", (e, t) => {
		$g(e, t, 0, -23, 9, "usecase-actor-hollow-head", !0), Qg(e, t, o_, "usecase-actor-hollow-body", !0);
	});
}
i(s_, "usecaseActorHollow");
var c_ = 52, l_ = 42, u_ = -2, d_ = /* @__PURE__ */ i(async (e, t) => {
	let n = -c_ / 2, r = u_ - c_ / 2;
	if (t.look === "handDrawn") {
		let i = q.svg(e).rectangle(n, r, c_, c_, G(t, {}));
		e.insert(() => i, ":first-child").attr("class", "usecase-actor-icon-frame");
	} else e.append("rect").attr("class", "usecase-actor-icon-frame").attr("x", n).attr("y", r).attr("width", c_).attr("height", c_).attr("rx", 4).attr("ry", 4);
	let i = t.icon ?? "", a = await kl(i.includes(":") ? i : `fa:${i}`), o = await Al(i, {
		height: l_,
		width: l_,
		fallbackPrefix: "fa"
	}), s = e.append("g").attr("class", `usecase-actor-icon-symbol${a ? "" : " usecase-actor-icon-fallback"}`).attr("aria-hidden", "true").html(`<g>${o}</g>`), c = s.node()?.getBBox();
	c && s.attr("transform", `translate(${-c.width / 2 - c.x},${u_ - c.height / 2 - c.y})`);
}, "drawIconActor");
async function f_(e, t) {
	return t_(e, t, "icon", d_);
}
i(f_, "usecaseActorIcon");
var p_ = /* @__PURE__ */ i((e, t, n) => {
	let r = (t.x ?? 0) - (t.left ?? 0), i = (t.y ?? 0) - (t.top ?? 0);
	e.attr("transform", `translate(${-t.width / 2 - r},${n - t.height / 2 - i})`);
}, "positionLabel");
async function m_(e, t) {
	let n = t, { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, halfPadding: s, label: c } = await J(e, n.stereotype ? {
		...t,
		stereotype: void 0
	} : t, X(t, "usecase-business-shape"));
	c.attr("class", "label usecase-label");
	let { theme: l, themeVariables: u } = B();
	Gp(a, t.colorIndex, l, u.borderColorArray);
	let d, f;
	if (n.stereotype) {
		let e = await ih(a, `\xAB${n.stereotype}\xBB`, {
			labelStyle: r,
			useHtmlLabels: t.useHtmlLabels,
			padding: 0,
			centerLabel: !0,
			width: t.wrappingWidth
		});
		d = e.label.attr("class", "label usecase-stereotype"), f = e.bbox;
	}
	let p = f ? 2 : 0, m = o.height + (f?.height ?? 0) + p, h = Math.max(o.width, f?.width ?? 0), g = s ?? 10, _ = h / 2 + g * 2, v = m / 2 + g * 2, y = Math.min(Math.max(g / 5, 1), g / 2), b = h / 2 + y, x = _ - y, S = b / _, C = x / _, w = v * Math.sqrt(Math.max(0, 1 - S * S)), T = -v * Math.sqrt(Math.max(0, 1 - C * C));
	d && f && p_(d, f, -m / 2 + f.height / 2), p_(c, o, m / 2 - o.height / 2);
	let E;
	if (t.look === "handDrawn") {
		let e = q.svg(a).ellipse(0, 0, _ * 2, v * 2, G(t, {}));
		E = a.insert(() => e, ":first-child").attr("class", "basic label-container usecase-business-ellipse");
	} else E = a.insert("ellipse", ":first-child").attr("class", "basic label-container usecase-business-ellipse").attr("style", i).attr("rx", _).attr("ry", v).attr("cx", 0).attr("cy", 0);
	a.append("path").attr("class", "usecase-business-marker").attr("d", `M ${b} ${w} L ${x} ${T}`).attr("fill", "none").attr("style", i || null);
	let D = n.accessibleName ?? n.label;
	return D && a.attr("role", "img").attr("aria-label", D), Y(t, E), t.calcIntersect = (e, t) => Q.ellipse(e, e.width / 2, e.height / 2, t), t.intersect = (e) => Q.ellipse(t, _, v, e), a;
}
i(m_, "usecaseBusiness");
var h_ = 8, g_ = 4, __ = 1, v_ = /* @__PURE__ */ i((e, t, n, r) => {
	let i = (t.x ?? 0) - (t.left ?? 0), a = (t.y ?? 0) - (t.top ?? 0);
	e.attr("transform", `translate(${n - t.width / 2 - i},${r - t.height / 2 - a})`);
}, "positionLabel"), y_ = /* @__PURE__ */ i((e) => {
	let t = Number.parseFloat(e ?? "");
	return Number.isFinite(t) && t >= 0 ? t : __;
}, "numericStrokeWidth");
async function b_(e, t) {
	let n = t, { labelStyles: r, nodeStyles: a } = W(t), { stylesMap: o } = Mp(t);
	t.labelStyle = r;
	let { shapeSvg: s, bbox: c, label: l } = await J(e, t, X(t, "usecase-json-table"));
	s.attr("role", "img"), n.accessibleName && s.attr("aria-label", n.accessibleName), l.attr("class", "label usecase-json-title");
	let u = s.append("g").attr("class", "usecase-json-table-grid"), d = [];
	for (let e of n.jsonRows ?? []) {
		let n = await ih(u, e.key, {
			labelStyle: r,
			useHtmlLabels: t.useHtmlLabels,
			padding: 0,
			centerLabel: !0
		}), i = await ih(u, e.value, {
			labelStyle: r,
			useHtmlLabels: t.useHtmlLabels,
			padding: 0,
			centerLabel: !0
		});
		d.push({
			key: {
				label: n.label.attr("class", "label usecase-json-key"),
				bbox: n.bbox
			},
			value: {
				label: i.label.attr("class", "label usecase-json-value"),
				bbox: i.bbox
			}
		});
	}
	let f = Math.max(0, ...d.map(({ key: e }) => e.bbox.width)) + h_ * 2, p = Math.max(0, ...d.map(({ value: e }) => e.bbox.width)) + h_ * 2, m = c.width + h_ * 2, h = Math.max(m, f + p), g = p + Math.max(0, h - f - p), _ = c.height + g_ * 2, v = d.map(({ key: e, value: t }) => Math.max(e.bbox.height, t.bbox.height) + g_ * 2), y = _ + v.reduce((e, t) => e + t, 0), b = y_(o.get("stroke-width")), x = h + b * 2, S = y + b * 2, C = -h / 2, w = -y / 2, T = t.look === "handDrawn" ? q.svg(s) : void 0, E = T ? G(t, {}) : void 0, D = /* @__PURE__ */ i((e, t, n, r, i, o) => {
		if (T && E) {
			let a = T.rectangle(n, r, i, o, E);
			return e.insert(() => a, ":first-child").attr("class", t);
		}
		return e.insert("rect", ":first-child").attr("class", t).attr("x", n).attr("y", r).attr("width", i).attr("height", o).attr("style", a);
	}, "insertCell"), O = D(s, "label-container usecase-json-border", -x / 2, -S / 2, x, S);
	D(u, "usecase-json-cell usecase-json-title-cell", C, w, h, _), u.node()?.append(l.node()), v_(l, c, 0, w + _ / 2);
	let k = w + _;
	return d.forEach(({ key: e, value: t }, n) => {
		let r = v[n], i = u.append("g").attr("class", "usecase-json-row").attr("data-row-index", n).attr("transform", `translate(0,${k})`);
		D(i, "usecase-json-cell usecase-json-key-cell", C, 0, f, r), D(i, "usecase-json-cell usecase-json-value-cell", C + f, 0, g, r), i.node()?.append(e.label.node(), t.label.node()), v_(e.label, e.bbox, C + f / 2, r / 2), v_(t.label, t.bbox, C + f + g / 2, r / 2), k += r;
	}), Y(t, O), t.intersect = (e) => Q.rect(t, e), s;
}
i(b_, "usecaseJsonTable");
async function x_(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i, s = t.look === "neo" ? 10 : 5;
	(t.width || t.height) && (t.width = Math.max((t?.width ?? 0) - a * 2 - 2 * s, 10), t.height = Math.max((t?.height ?? 0) - o * 2 - 2 * s, 10));
	let { shapeSvg: c, bbox: l, label: u } = await J(e, t, X(t)), d = (t?.width ? t?.width : l.width) + a * 2 + 2 * s, f = (t?.height ? t?.height : l.height) + o * 2 + 2 * s, p = d - 2 * s, m = f - 2 * s, h = -p / 2, g = -m / 2, { cssStyles: _ } = t, v = q.svg(c), y = G(t, {}), b = [
		{
			x: h - s,
			y: g + s
		},
		{
			x: h - s,
			y: g + m + s
		},
		{
			x: h + p - s,
			y: g + m + s
		},
		{
			x: h + p - s,
			y: g + m
		},
		{
			x: h + p,
			y: g + m
		},
		{
			x: h + p,
			y: g + m - s
		},
		{
			x: h + p + s,
			y: g + m - s
		},
		{
			x: h + p + s,
			y: g - s
		},
		{
			x: h + s,
			y: g - s
		},
		{
			x: h + s,
			y: g
		},
		{
			x: h,
			y: g
		},
		{
			x: h,
			y: g + s
		}
	], x = [
		{
			x: h,
			y: g + s
		},
		{
			x: h + p - s,
			y: g + s
		},
		{
			x: h + p - s,
			y: g + m
		},
		{
			x: h + p,
			y: g + m
		},
		{
			x: h + p,
			y: g
		},
		{
			x: h,
			y: g
		}
	];
	t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
	let S = Z(b), C = v.path(S, y), w = Z(x), T = v.path(w, y);
	t.look !== "handDrawn" && (C = sh(C), T = sh(T));
	let E = c.insert("g", ":first-child");
	return E.insert(() => C), E.insert(() => T), E.attr("class", "basic label-container outer-path"), _ && t.look !== "handDrawn" && E.selectAll("path").attr("style", _), r && t.look !== "handDrawn" && E.selectAll("path").attr("style", r), u.attr("transform", `translate(${-(l.width / 2) - s - (l.x - (l.left ?? 0))}, ${-(l.height / 2) + s - (l.y - (l.top ?? 0))})`), Y(t, E), t.intersect = function(e) {
		return Q.polygon(t, b, e);
	}, c;
}
i(x_, "multiRect");
async function S_(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await J(e, t, X(t)), s = t.padding ?? 0, c = t.look === "neo" ? 16 : s, l = t.look === "neo" ? 12 : s, u = !0;
	(t.width || t.height) && (u = !1, t.width = (t?.width ?? 0) - c * 2, t.height = (t?.height ?? 0) - l * 3);
	let d = Math.max(a.width, t?.width ?? 0) + c * 2, f = Math.max(a.height, t?.height ?? 0) + l * 3, p = t.look === "neo" ? f / 4 : f / 8, m = f + (u ? p / 2 : -p / 2), h = -d / 2, g = -m / 2, { cssStyles: _ } = t, v = ah(h - 10, g + m + 10, h + d - 10, g + m + 10, p, .8), y = v?.[v.length - 1], b = [
		{
			x: h - 10,
			y: g + 10
		},
		{
			x: h - 10,
			y: g + m + 10
		},
		...v,
		{
			x: h + d - 10,
			y: y.y - 10
		},
		{
			x: h + d,
			y: y.y - 10
		},
		{
			x: h + d,
			y: y.y - 20
		},
		{
			x: h + d + 10,
			y: y.y - 20
		},
		{
			x: h + d + 10,
			y: g - 10
		},
		{
			x: h + 10,
			y: g - 10
		},
		{
			x: h + 10,
			y: g
		},
		{
			x: h,
			y: g
		},
		{
			x: h,
			y: g + 10
		}
	], x = [
		{
			x: h,
			y: g + 10
		},
		{
			x: h + d - 10,
			y: g + 10
		},
		{
			x: h + d - 10,
			y: y.y - 10
		},
		{
			x: h + d,
			y: y.y - 10
		},
		{
			x: h + d,
			y: g
		},
		{
			x: h,
			y: g
		}
	], S = q.svg(i), C = G(t, {});
	t.look !== "handDrawn" && (C.roughness = 0, C.fillStyle = "solid");
	let w = Z(b), T = S.path(w, C), E = Z(x), D = S.path(E, C), O = i.insert(() => T, ":first-child");
	return O.insert(() => D), O.attr("class", "basic label-container outer-path"), _ && t.look !== "handDrawn" && O.selectAll("path").attr("style", _), r && t.look !== "handDrawn" && O.selectAll("path").attr("style", r), O.attr("transform", `translate(0,${-p / 2})`), o.attr("transform", `translate(${-(a.width / 2) - 10 - (a.x - (a.left ?? 0))}, ${-(a.height / 2) + 10 - p - (a.y - (a.top ?? 0))})`), Y(t, O), t.intersect = function(e) {
		return Q.polygon(t, b, e);
	}, i;
}
i(S_, "multiWaveEdgedRectangle");
async function C_(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r, t.useHtmlLabels || St(z()) || (t.centerLabel = !0);
	let { shapeSvg: a, bbox: o, label: s } = await J(e, t, X(t)), c = Math.max(o.width + (t.padding ?? 0) * 2, t?.width ?? 0), l = Math.max(o.height + (t.padding ?? 0) * 2, t?.height ?? 0), u = -c / 2, d = -l / 2, { cssStyles: f } = t, p = q.svg(a), m = G(t, {
		fill: n.noteBkgColor,
		stroke: n.noteBorderColor
	});
	t.look !== "handDrawn" && (m.roughness = 0, m.fillStyle = "solid");
	let h = p.rectangle(u, d, c, l, m), g = a.insert(() => h, ":first-child");
	return g.attr("class", "basic label-container outer-path"), s.attr("class", "label noteLabel"), f && t.look !== "handDrawn" && g.selectAll("path").attr("style", f), i && t.look !== "handDrawn" && g.selectAll("path").attr("style", i), s.attr("transform", `translate(${-o.width / 2 - (o.x - (o.left ?? 0))}, ${-(o.height / 2) - (o.y - (o.top ?? 0))})`), Y(t, g), t.intersect = function(e) {
		return Q.rect(t, e);
	}, a;
}
i(C_, "note");
var w_ = /* @__PURE__ */ i((e, t, n) => [
	`M${e + n / 2},${t}`,
	`L${e + n},${t - n / 2}`,
	`L${e + n / 2},${t - n}`,
	`L${e},${t - n / 2}`,
	"Z"
].join(" "), "createDecisionBoxPathD");
async function T_(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a } = await J(e, t, X(t)), o = a.width + (t.padding ?? 0) + (a.height + (t.padding ?? 0)), s = .5, c = [
		{
			x: o / 2,
			y: 0
		},
		{
			x: o,
			y: -o / 2
		},
		{
			x: o / 2,
			y: -o
		},
		{
			x: 0,
			y: -o / 2
		}
	], l, { cssStyles: u } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(i), n = G(t, {}), r = w_(0, 0, o), a = e.path(r, n);
		l = i.insert(() => a, ":first-child").attr("transform", `translate(${-o / 2 + s}, ${o / 2})`), u && l.attr("style", u);
	} else l = Mh(i, o, o, c), l.attr("transform", `translate(${-o / 2 + s}, ${o / 2})`);
	return r && l.attr("style", r), Y(t, l), t.calcIntersect = function(e, t) {
		let n = e.width, r = [
			{
				x: n / 2,
				y: 0
			},
			{
				x: n,
				y: -n / 2
			},
			{
				x: n / 2,
				y: -n
			},
			{
				x: 0,
				y: -n / 2
			}
		];
		return Q.polygon(e, r, t);
	}, t.intersect = function(e) {
		return this.calcIntersect(t, e);
	}, i;
}
i(T_, "question");
async function E_(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 21 : i ?? 0, o = t.look === "neo" ? 12 : i ?? 0, { shapeSvg: s, bbox: c, label: l } = await J(e, t, X(t)), u = c.width + (t.look === "neo" ? a * 2 : a), d = Math.max(c.height + (t.look === "neo" ? o * 2 : o), t.height ?? 0), f = d / 4, p = -Math.max(u, (t.width ?? 0) - f) / 2, m = -d / 2, h = m / 2, g = [
		{
			x: p + h,
			y: m
		},
		{
			x: p,
			y: 0
		},
		{
			x: p + h,
			y: -m
		},
		{
			x: -p,
			y: -m
		},
		{
			x: -p,
			y: m
		}
	], { cssStyles: _ } = t, v = q.svg(s), y = G(t, {});
	t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
	let b = Z(g), x = v.path(b, y), S = s.insert(() => x, ":first-child");
	return S.attr("class", "basic label-container outer-path"), _ && t.look !== "handDrawn" && S.selectAll("path").attr("style", _), r && t.look !== "handDrawn" && S.selectAll("path").attr("style", r), S.attr("transform", `translate(${-h / 2},0)`), l.attr("transform", `translate(${-h / 2 - c.width / 2 - (c.x - (c.left ?? 0))}, ${-(c.height / 2) - (c.y - (c.top ?? 0))})`), Y(t, S), t.intersect = function(e) {
		return Q.polygon(t, g, e);
	}, s;
}
i(E_, "rect_left_inv_arrow");
async function D_(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i;
	i = t.cssClasses ? "node " + t.cssClasses : "node default";
	let a = e.insert("g").attr("class", i).attr("id", t.domId || t.id), o = a.insert("g"), s = a.insert("g").attr("class", "label").attr("style", r), c = t.description, u = await bh(s, t.label, t.labelStyle, !0, !0), d = {
		width: 0,
		height: 0
	};
	if (St(B())) {
		let e = u.children[0], t = V(u);
		d = e.getBoundingClientRect(), t.attr("width", d.width), t.attr("height", d.height);
	}
	l.info("Text 2", c);
	let f = c || [], p = u.getBBox(), m = await bh(s, Array.isArray(f) ? f.join("<br/>") : f, t.labelStyle, !0, !0), h = m.children[0], g = V(m);
	d = h.getBoundingClientRect(), g.attr("width", d.width), g.attr("height", d.height);
	let _ = (t.padding || 0) / 2;
	V(m).attr("transform", "translate( " + (d.width > p.width ? 0 : (p.width - d.width) / 2) + ", " + (p.height + _ + 5) + ")"), V(u).attr("transform", "translate( " + (d.width < p.width ? 0 : -(p.width - d.width) / 2) + ", 0)"), d = s.node().getBBox(), s.attr("transform", "translate(" + -d.width / 2 + ", " + (-d.height / 2 - _ + 3) + ")");
	let v = d.width + (t.padding || 0), y = d.height + (t.padding || 0), b = -d.width / 2 - _, x = -d.height / 2 - _, S, C;
	if (t.look === "handDrawn") {
		let e = q.svg(a), n = G(t, {}), r = e.path(yh(b, x, v, y, t.rx || 0), n), i = e.line(-d.width / 2 - _, -d.height / 2 - _ + p.height + _, d.width / 2 + _, -d.height / 2 - _ + p.height + _, n);
		C = a.insert(() => (l.debug("Rough node insert CXC", r), i), ":first-child"), S = a.insert(() => (l.debug("Rough node insert CXC", r), r), ":first-child");
	} else S = o.insert("rect", ":first-child"), C = o.insert("line"), S.attr("class", "outer title-state").attr("style", r).attr("x", -d.width / 2 - _).attr("y", -d.height / 2 - _).attr("width", d.width + (t.padding || 0)).attr("height", d.height + (t.padding || 0)), C.attr("class", "divider").attr("x1", -d.width / 2 - _).attr("x2", d.width / 2 + _).attr("y1", -d.height / 2 - _ + p.height + _).attr("y2", -d.height / 2 - _ + p.height + _);
	return Y(t, S), t.intersect = function(e) {
		return Q.rect(t, e);
	}, a;
}
i(D_, "rectWithTitle");
async function O_(e, t, { config: { themeVariables: n } }) {
	let r = n?.radius ?? 5;
	return lg(e, t, {
		rx: r,
		ry: r,
		classes: "",
		labelPaddingX: (t?.padding ?? 0) * 1,
		labelPaddingY: (t?.padding ?? 0) * 1
	});
}
i(O_, "roundedRect");
var k_ = 8;
async function A_(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.look === "neo" ? 16 : t.padding ?? 0, a = t.look === "neo" ? 12 : t.padding ?? 0, { shapeSvg: o, bbox: s, label: c } = await J(e, t, X(t)), l = (t?.width ?? s.width) + i * 2 + (t.look === "neo" ? k_ : k_ * 2), u = (t?.height ?? s.height) + a * 2, d = l - k_, f = u, p = k_ - l / 2, m = -u / 2, { cssStyles: h } = t, g = q.svg(o), _ = G(t, {});
	t.look !== "handDrawn" && (_.roughness = 0, _.fillStyle = "solid");
	let v = [
		{
			x: p,
			y: m
		},
		{
			x: p + d,
			y: m
		},
		{
			x: p + d,
			y: m + f
		},
		{
			x: p - k_,
			y: m + f
		},
		{
			x: p - k_,
			y: m
		},
		{
			x: p,
			y: m
		},
		{
			x: p,
			y: m + f
		}
	], y = g.polygon(v.map((e) => [e.x, e.y]), _), b = o.insert(() => y, ":first-child");
	return b.attr("class", "basic label-container outer-path").attr("style", vd(h)), r && t.look !== "handDrawn" && b.selectAll("path").attr("style", r), h && t.look !== "handDrawn" && b.selectAll("path").attr("style", r), c.attr("transform", `translate(${k_ / 2 - s.width / 2 - (s.x - (s.left ?? 0))}, ${-(s.height / 2) - (s.y - (s.top ?? 0))})`), Y(t, b), t.intersect = function(e) {
		return Q.rect(t, e);
	}, o;
}
i(A_, "shadedProcess");
async function j_(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i;
	(t.width || t.height) && (t.width = Math.max((t?.width ?? 0) - a * 2, 10), t.height = Math.max((t?.height ?? 0) / 1.5 - o * 2, 10));
	let { shapeSvg: s, bbox: c, label: l } = await J(e, t, X(t)), u = (t?.width ? t?.width : c.width) + a * 2, d = ((t?.height ? t?.height : c.height) + o * 2) * 1.5, f = u, p = d / 1.5, m = -f / 2, h = -p / 2, { cssStyles: g } = t, _ = q.svg(s), v = G(t, {});
	t.look !== "handDrawn" && (v.roughness = 0, v.fillStyle = "solid");
	let y = [
		{
			x: m,
			y: h
		},
		{
			x: m,
			y: h + p
		},
		{
			x: m + f,
			y: h + p
		},
		{
			x: m + f,
			y: h - p / 2
		}
	], b = Z(y), x = _.path(b, v), S = s.insert(() => x, ":first-child");
	return S.attr("class", "basic label-container  outer-path"), g && t.look !== "handDrawn" && S.selectChildren("path").attr("style", g), r && t.look !== "handDrawn" && S.selectChildren("path").attr("style", r), S.attr("transform", `translate(0, ${p / 4})`), l.attr("transform", `translate(${-f / 2 + (t.padding ?? 0) - (c.x - (c.left ?? 0))}, ${-p / 4 + (t.padding ?? 0) - (c.y - (c.top ?? 0))})`), Y(t, S), t.intersect = function(e) {
		return Q.polygon(t, y, e);
	}, s;
}
i(j_, "slopedRect");
async function M_(e, t) {
	let n = t.padding ?? 0, r = t.look === "neo" ? 16 : n * 2, i = t.look === "neo" ? 12 : n, a = await lg(e, t, {
		rx: 0,
		ry: 0,
		classes: "",
		labelPaddingX: t.labelPaddingX ?? r,
		labelPaddingY: i
	});
	if (t.colorIndex !== void 0) {
		let { theme: e, themeVariables: n } = B();
		Gp(a, t.colorIndex, e, n.borderColorArray);
	}
	return a;
}
i(M_, "squareRect");
var N_ = 50, P_ = /* @__PURE__ */ i((e, t, n) => {
	let r = e.height + n, i = r * Math.cos(Math.PI / (2 * (N_ - 1))), a = Math.sqrt(Math.max(0, i ** 2 - e.height ** 2));
	return {
		w: Math.max(e.width + r / 4 + t, 1.5 * r + (r - i), e.width + t + r - a),
		h: r
	};
}, "stadiumDimensions");
async function F_(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 40 : i, o = t.look === "neo" ? 24 : i, { shapeSvg: s, bbox: c } = await J(e, t, X(t)), { w: l, h: u } = P_(c, a, o), d = u / 2, { cssStyles: f } = t, p = q.svg(s), m = G(t, {});
	t.look !== "handDrawn" && (m.roughness = 0, m.fillStyle = "solid");
	let h = [
		{
			x: -l / 2 + d,
			y: -u / 2
		},
		{
			x: l / 2 - d,
			y: -u / 2
		},
		...oh(-l / 2 + d, 0, d, N_, 90, 270),
		{
			x: l / 2 - d,
			y: u / 2
		},
		...oh(l / 2 - d, 0, d, N_, 270, 450)
	], g = Z(h), _ = p.path(g, m), v = s.insert(() => _, ":first-child");
	return v.attr("class", "basic label-container outer-path"), f && t.look !== "handDrawn" && v.selectChildren("path").attr("style", f), r && t.look !== "handDrawn" && v.selectChildren("path").attr("style", r), Y(t, v), t.intersect = function(e) {
		return Q.polygon(t, h, e);
	}, s;
}
i(F_, "stadium");
async function I_(e, t) {
	return lg(e, t, {
		rx: t.look === "neo" ? 3 : 5,
		ry: t.look === "neo" ? 3 : 5,
		classes: "flowchart-node"
	});
}
i(I_, "state");
function L_(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r;
	let { cssStyles: a } = t, { lineColor: o, stateBorder: s, nodeBorder: c, nodeShadow: l } = n;
	(t.width || t.height) && ((t.width ?? 0) < 14 && (t.width = 14), (t.height ?? 0) < 14 && (t.height = 14)), t.width ||= 14, t.height ||= 14;
	let u = e.insert("g").attr("class", "node default").attr("id", t.domId ?? t.id), d = q.svg(u), f = G(t, {});
	t.look !== "handDrawn" && (f.roughness = 0, f.fillStyle = "solid");
	let p = d.circle(0, 0, t.width, {
		...f,
		stroke: o,
		strokeWidth: 2
	}), m = s ?? c, h = (t.width ?? 0) * 5 / 14, g = d.circle(0, 0, h, {
		...f,
		fill: m,
		stroke: m,
		strokeWidth: 2,
		fillStyle: "solid"
	}), _ = u.insert(() => p, ":first-child");
	if (_.insert(() => g), t.look !== "handDrawn" && _.attr("class", "outer-path"), a && _.selectAll("path").attr("style", a), i && _.selectAll("path").attr("style", i), t.width < 25 && l && t.look !== "handDrawn") {
		let t = e.node()?.ownerSVGElement?.id ?? "", n = t ? `${t}-drop-shadow-small` : "drop-shadow-small";
		_.attr("style", `filter:url(#${n})`);
	}
	return Y(t, _), t.intersect = function(e) {
		return Q.circle(t, (t.width ?? 0) / 2, e);
	}, u;
}
i(L_, "stateEnd");
function R_(e, t, { config: { themeVariables: n } }) {
	let { lineColor: r, nodeShadow: i } = n;
	(t.width || t.height) && ((t.width ?? 0) < 14 && (t.width = 14), (t.height ?? 0) < 14 && (t.height = 14)), t.width ||= 14, t.height ||= 14;
	let a = e.insert("g").attr("class", "node default").attr("id", t.domId || t.id), o;
	if (t.look === "handDrawn") {
		let e = q.svg(a).circle(0, 0, t.width, Ap(r));
		o = a.insert(() => e), o.attr("class", "state-start").attr("r", (t.width ?? 7) / 2).attr("width", t.width ?? 14).attr("height", t.height ?? 14);
	} else o = a.insert("circle", ":first-child"), o.attr("class", "state-start").attr("r", (t.width ?? 7) / 2).attr("width", t.width ?? 14).attr("height", t.height ?? 14);
	if (t.width < 25 && i && t.look !== "handDrawn") {
		let t = e.node()?.ownerSVGElement?.id ?? "", n = t ? `${t}-drop-shadow-small` : "drop-shadow-small";
		o.attr("style", `filter:url(#${n})`);
	}
	return Y(t, o), t.intersect = function(e) {
		return Q.circle(t, (t.width ?? 7) / 2, e);
	}, a;
}
i(R_, "stateStart");
var z_ = 8;
async function B_(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t?.padding ?? 8, a = t.look === "neo" ? 28 : i, o = t.look === "neo" ? 12 : i, { shapeSvg: s, bbox: c } = await J(e, t, X(t)), l = Math.max(c.width + 2 * z_ + a, t.width ?? 0), u = Math.max(c.height + o, t.height ?? 0), d = l - 2 * z_, f = u, p = -l / 2, m = -u / 2, h = [
		{
			x: 0,
			y: 0
		},
		{
			x: d,
			y: 0
		},
		{
			x: d,
			y: -f
		},
		{
			x: 0,
			y: -f
		},
		{
			x: 0,
			y: 0
		},
		{
			x: -8,
			y: 0
		},
		{
			x: d + 8,
			y: 0
		},
		{
			x: d + 8,
			y: -f
		},
		{
			x: -8,
			y: -f
		},
		{
			x: -8,
			y: 0
		}
	];
	if (t.look === "handDrawn") {
		let e = q.svg(s), n = G(t, {}), r = e.rectangle(p, m, d + 16, f, n), i = e.line(p + z_, m, p + z_, m + f, n), a = e.line(p + z_ + d, m, p + z_ + d, m + f, n);
		s.insert(() => i, ":first-child"), s.insert(() => a, ":first-child");
		let o = s.insert(() => r, ":first-child"), { cssStyles: c } = t;
		o.attr("class", "basic label-container").attr("style", vd(c)), Y(t, o);
	} else {
		let e = Mh(s, d, f, h);
		r && e.attr("style", r), Y(t, e);
	}
	return t.intersect = function(e) {
		return Q.polygon(t, h, e);
	}, s;
}
i(B_, "subroutine");
var V_ = .2;
async function H_(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i;
	(t.width || t.height) && (t.height = Math.max((t?.height ?? 0) - o * 2, 10), t.width = Math.max((t?.width ?? 0) - a * 2 - V_ * (t.height + o * 2), 10));
	let { shapeSvg: s, bbox: c } = await J(e, t, X(t)), l = (t?.height ? t?.height : c.height) + o * 2, u = V_ * l, d = V_ * l, f = (t?.width ? t?.width : c.width) + a * 2 + u - u, p = l, m = -f / 2, h = -p / 2, { cssStyles: g } = t, _ = q.svg(s), v = G(t, {}), y = [
		{
			x: m - u / 2,
			y: h
		},
		{
			x: m + f + u / 2,
			y: h
		},
		{
			x: m + f + u / 2,
			y: h + p
		},
		{
			x: m - u / 2,
			y: h + p
		}
	], b = [
		{
			x: m + f - u / 2,
			y: h + p
		},
		{
			x: m + f + u / 2,
			y: h + p
		},
		{
			x: m + f + u / 2,
			y: h + p - d
		}
	];
	t.look !== "handDrawn" && (v.roughness = 0, v.fillStyle = "solid");
	let x = Z(y), S = _.path(x, v), C = Z(b), w = _.path(C, {
		...v,
		fillStyle: "solid"
	}), T = s.insert(() => w, ":first-child");
	return T.insert(() => S, ":first-child"), T.attr("class", "basic label-container outer-path"), g && t.look !== "handDrawn" && T.selectAll("path").attr("style", g), r && t.look !== "handDrawn" && T.selectAll("path").attr("style", r), Y(t, T), t.intersect = function(e) {
		return Q.polygon(t, y, e);
	}, s;
}
i(H_, "taggedRect");
async function U_(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await J(e, t, X(t)), s = Math.max(a.width + (t.padding ?? 0) * 2, t?.width ?? 0), c = Math.max(a.height + (t.padding ?? 0) * 2, t?.height ?? 0), l = c / 8, u = .2 * s, d = .2 * c, f = c + l, { cssStyles: p } = t, m = q.svg(i), h = G(t, {});
	t.look !== "handDrawn" && (h.roughness = 0, h.fillStyle = "solid");
	let g = [
		{
			x: -s / 2 - s / 2 * .1,
			y: f / 2
		},
		...ah(-s / 2 - s / 2 * .1, f / 2, s / 2 + s / 2 * .1, f / 2, l, .8),
		{
			x: s / 2 + s / 2 * .1,
			y: -f / 2
		},
		{
			x: -s / 2 - s / 2 * .1,
			y: -f / 2
		}
	], _ = -s / 2 + s / 2 * .1, v = -f / 2 - d * .4, y = [
		{
			x: _ + s - u,
			y: (v + c) * 1.3
		},
		{
			x: _ + s,
			y: v + c - d
		},
		{
			x: _ + s,
			y: (v + c) * .9
		},
		...ah(_ + s, (v + c) * 1.25, _ + s - u, (v + c) * 1.3, -c * .02, .5)
	], b = Z(g), x = m.path(b, h), S = Z(y), C = m.path(S, {
		...h,
		fillStyle: "solid"
	}), w = i.insert(() => C, ":first-child");
	return w.insert(() => x, ":first-child"), w.attr("class", "basic label-container outer-path"), p && t.look !== "handDrawn" && w.selectAll("path").attr("style", p), r && t.look !== "handDrawn" && w.selectAll("path").attr("style", r), w.attr("transform", `translate(0,${-l / 2})`), o.attr("transform", `translate(${-s / 2 + (t.padding ?? 0) - (a.x - (a.left ?? 0))},${-c / 2 + (t.padding ?? 0) - l / 2 - (a.y - (a.top ?? 0))})`), Y(t, w), t.intersect = function(e) {
		return Q.polygon(t, g, e);
	}, i;
}
i(U_, "taggedWaveEdgedRectangle");
async function W_(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a } = await J(e, t, X(t)), o = Math.max(a.width + (t.padding ?? 0), t?.width || 0), s = Math.max(a.height + (t.padding ?? 0), t?.height || 0), c = -o / 2, l = -s / 2, u = i.insert("rect", ":first-child");
	return u.attr("class", "text").attr("style", r).attr("rx", 0).attr("ry", 0).attr("x", c).attr("y", l).attr("width", o).attr("height", s), Y(t, u), t.intersect = function(e) {
		return Q.rect(t, e);
	}, i;
}
i(W_, "text");
var G_ = /* @__PURE__ */ i((e, t, n, r, i, a) => `M${e},${t}
    a${i},${a} 0,0,1 0,${-r}
    l${n},0
    a${i},${a} 0,0,1 0,${r}
    M${n},${-r}
    a${i},${a} 0,0,0 0,${r}
    l${-n},0`, "createCylinderPathD"), K_ = /* @__PURE__ */ i((e, t, n, r, i, a) => [
	`M${e},${t}`,
	`M${e + n},${t}`,
	`a${i},${a} 0,0,0 0,${-r}`,
	`l${-n},0`,
	`a${i},${a} 0,0,0 0,${r}`,
	`l${n},0`
].join(" "), "createOuterCylinderPathD"), q_ = /* @__PURE__ */ i((e, t, n, r, i, a) => [`M${e + n / 2},${-r / 2}`, `a${i},${a} 0,0,0 0,${r}`].join(" "), "createInnerCylinderPathD"), J_ = 5, Y_ = 10;
async function X_(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 12 : i / 2, o = t.height ?? 0;
	if (t.height && (t.height -= a, t.height < J_ && (t.height = J_)), t.width) {
		let e = o / 2 / (2.5 + o / 50);
		t.width = t.width - a - e * 3, t.width < Y_ && (t.width = Y_);
	}
	let { shapeSvg: s, bbox: c, label: l } = await J(e, t, X(t)), u = Math.max(t.height ?? 0, c.height) + a, d = u / 2, f = d / (2.5 + u / 50), p = Math.max(t.width ?? 0, c.width) + f + a, { cssStyles: m } = t, h;
	if (t.look === "handDrawn") {
		let e = q.svg(s), n = K_(0, 0, p, u, f, d), r = q_(0, 0, p, u, f, d), i = e.path(n, G(t, {})), a = e.path(r, G(t, { fill: "none" }));
		h = s.insert(() => a, ":first-child"), h = s.insert(() => i, ":first-child"), h.attr("class", "basic label-container"), m && h.attr("style", m);
	} else {
		let e = G_(0, 0, p, u, f, d);
		h = s.insert("path", ":first-child").attr("d", e).attr("class", "basic label-container").attr("style", vd(m)).attr("style", r), h.attr("class", "basic label-container outer-path"), m && h.selectAll("path").attr("style", m), r && h.selectAll("path").attr("style", r);
	}
	return h.attr("label-offset-x", f), h.attr("transform", `translate(${-p / 2}, ${u / 2} )`), l.attr("transform", `translate(${-(c.width / 2) - f - (c.x - (c.left ?? 0))}, ${-(c.height / 2) - (c.y - (c.top ?? 0))})`), Y(t, h), t.intersect = function(e) {
		let n = Q.rect(t, e), r = n.y - (t.y ?? 0);
		if (d != 0 && (Math.abs(r) < (t.height ?? 0) / 2 || Math.abs(r) == (t.height ?? 0) / 2 && Math.abs(n.x - (t.x ?? 0)) > (t.width ?? 0) / 2 - f)) {
			let i = f * f * (1 - r * r / (d * d));
			i != 0 && (i = Math.sqrt(Math.abs(i))), i = f - i, e.x - (t.x ?? 0) > 0 && (i = -i), n.x += i;
		}
		return n;
	}, s;
}
i(X_, "tiltedCylinder");
async function Z_(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = (t.look, i), o = t.look === "neo" ? i * 2 : i, { shapeSvg: s, bbox: c } = await J(e, t, X(t)), l = Math.max(c.height + a, t.height ?? 0), u = Math.max(c.width + o, (t.width ?? 0) - l), d = [
		{
			x: -3 * l / 6,
			y: 0
		},
		{
			x: u + 3 * l / 6,
			y: 0
		},
		{
			x: u,
			y: -l
		},
		{
			x: 0,
			y: -l
		}
	], f, { cssStyles: p } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(s), n = G(t, {}), r = Z(d), i = e.path(r, n);
		f = s.insert(() => i, ":first-child").attr("transform", `translate(${-u / 2}, ${l / 2})`), p && f.attr("style", p);
	} else f = Mh(s, u, l, d);
	return r && f.attr("style", r), t.width = u, t.height = l, Y(t, f), t.intersect = function(e) {
		return Q.polygon(t, d, e);
	}, s;
}
i(Z_, "trapezoid");
async function Q_(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i;
	(t.width || t.height) && (t.height = (t.height ?? 0) - o * 2, t.height < 5 && (t.height = 5), t.width = (t.width ?? 0) - a * 2, t.width < 15 && (t.width = 15));
	let { shapeSvg: s, bbox: c } = await J(e, t, X(t)), l = (t?.width ? t?.width : c.width) + a * 2, u = (t?.height ? t?.height : c.height) + o * 2, { cssStyles: d } = t, f = q.svg(s), p = G(t, {});
	t.look !== "handDrawn" && (p.roughness = 0, p.fillStyle = "solid");
	let m = [
		{
			x: -l / 2 * .8,
			y: -u / 2
		},
		{
			x: l / 2 * .8,
			y: -u / 2
		},
		{
			x: l / 2,
			y: -u / 2 * .6
		},
		{
			x: l / 2,
			y: u / 2
		},
		{
			x: -l / 2,
			y: u / 2
		},
		{
			x: -l / 2,
			y: -u / 2 * .6
		}
	], h = Z(m), g = f.path(h, p), _ = s.insert(() => g, ":first-child");
	return _.attr("class", "basic label-container outer-path"), d && t.look !== "handDrawn" && _.selectChildren("path").attr("style", d), r && t.look !== "handDrawn" && _.selectChildren("path").attr("style", r), Y(t, _), t.intersect = function(e) {
		return Q.polygon(t, m, e);
	}, s;
}
i(Q_, "trapezoidalPentagon");
var $_ = 10, e1 = 10;
async function t1(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? i * 2 : i;
	(t.width || t.height) && (t.width = ((t?.width ?? 0) - a) / 2, t.width < e1 && (t.width = e1), t.height = t?.height ?? 0, t.height < $_ && (t.height = $_));
	let { shapeSvg: o, bbox: s, label: c } = await J(e, t, X(t)), u = $e(B().flowchart?.htmlLabels), d = (t?.width ? t?.width : s.width) + a, f = t?.height ? t?.height : d + s.height, p = f, m = [
		{
			x: 0,
			y: 0
		},
		{
			x: p,
			y: 0
		},
		{
			x: p / 2,
			y: -f
		}
	], { cssStyles: h } = t, g = q.svg(o), _ = G(t, {});
	t.look !== "handDrawn" && (_.roughness = 0, _.fillStyle = "solid");
	let v = Z(m), y = g.path(v, _), b = o.insert(() => y, ":first-child").attr("transform", `translate(${-f / 2}, ${f / 2})`).attr("class", "outer-path");
	return h && t.look !== "handDrawn" && b.selectChildren("path").attr("style", h), r && t.look !== "handDrawn" && b.selectChildren("path").attr("style", r), t.width = d, t.height = f, Y(t, b), c.attr("transform", `translate(${-s.width / 2 - (s.x - (s.left ?? 0))}, ${f / 2 - (s.height + (t.padding ?? 0) / (u ? 2 : 1) - (s.y - (s.top ?? 0)))})`), t.intersect = function(e) {
		return l.info("Triangle intersect", t, m, e), Q.polygon(t, m, e);
	}, o;
}
i(t1, "triangle");
async function n1(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i, s = !0;
	(t.width || t.height) && (s = !1, t.width = (t?.width ?? 0) - a * 2, t.width < 10 && (t.width = 10), t.height = (t?.height ?? 0) - o * 2, t.height < 10 && (t.height = 10));
	let { shapeSvg: c, bbox: l, label: u } = await J(e, t, X(t)), d = (t?.width ? t?.width : l.width) + (a ?? 0) * 2, f = (t?.height ? t?.height : l.height) + (o ?? 0) * 2, p = t.look === "neo" ? f / 4 : f / 8, m = f + (s ? p : -p), { cssStyles: h } = t, g = 14 - d, _ = g > 0 ? g / 2 : 0, v = q.svg(c), y = G(t, {});
	t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
	let b = [
		{
			x: -d / 2 - _,
			y: m / 2
		},
		...ah(-d / 2 - _, m / 2, d / 2 + _, m / 2, p, .8),
		{
			x: d / 2 + _,
			y: -m / 2
		},
		{
			x: -d / 2 - _,
			y: -m / 2
		}
	], x = Z(b), S = v.path(x, y), C = c.insert(() => S, ":first-child");
	return C.attr("class", "basic label-container outer-path"), h && t.look !== "handDrawn" && C.selectAll("path").attr("style", h), r && t.look !== "handDrawn" && C.selectAll("path").attr("style", r), C.attr("transform", `translate(0,${-p / 2})`), u.attr("transform", `translate(${-d / 2 + (t.padding ?? 0) - (l.x - (l.left ?? 0))},${-f / 2 + (t.padding ?? 0) - p - (l.y - (l.top ?? 0))})`), Y(t, C), t.intersect = function(e) {
		return Q.polygon(t, b, e);
	}, c;
}
i(n1, "waveEdgedRectangle");
async function r1(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 20 : i;
	if (t.width || t.height) {
		t.width = t?.width ?? 0, t.width < 20 && (t.width = 20), t.height = t?.height ?? 0, t.height < 10 && (t.height = 10);
		let e = Math.min(t.height * .2, t.height / 4);
		t.height = Math.ceil(t.height - o - 20 / 9 * e), t.width -= a * 2;
	}
	let { shapeSvg: s, bbox: c } = await J(e, t, X(t)), l = (t?.width ? t?.width : c.width) + a * 2, u = (t?.height ? t?.height : c.height) + o, d = u / 8, f = u + d * 2, { cssStyles: p } = t, m = q.svg(s), h = G(t, {});
	t.look !== "handDrawn" && (h.roughness = 0, h.fillStyle = "solid");
	let g = [
		{
			x: -l / 2,
			y: f / 2
		},
		...ah(-l / 2, f / 2, l / 2, f / 2, d, 1),
		{
			x: l / 2,
			y: -f / 2
		},
		...ah(l / 2, -f / 2, -l / 2, -f / 2, d, -1)
	], _ = Z(g), v = m.path(_, h), y = s.insert(() => v, ":first-child");
	return y.attr("class", "basic label-container"), p && t.look !== "handDrawn" && y.selectAll("path").attr("style", p), r && t.look !== "handDrawn" && y.selectAll("path").attr("style", r), Y(t, y), t.intersect = function(e) {
		return Q.polygon(t, g, e);
	}, s;
}
i(r1, "waveRectangle");
var i1 = 10;
async function a1(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.look === "neo" ? 16 : t.padding ?? 0, a = t.look === "neo" ? 12 : t.padding ?? 0;
	(t.width || t.height) && (t.width = Math.max((t?.width ?? 0) - i * 2 - i1, 10), t.height = Math.max((t?.height ?? 0) - a * 2 - i1, 10));
	let { shapeSvg: o, bbox: s, label: c } = await J(e, t, X(t)), l = (t?.width ? t?.width : s.width) + i * 2 + i1, u = (t?.height ? t?.height : s.height) + a * 2 + i1, d = l - i1, f = u - i1, p = -d / 2, m = -f / 2, { cssStyles: h } = t, g = q.svg(o), _ = G(t, {}), v = [
		{
			x: p - i1,
			y: m - i1
		},
		{
			x: p - i1,
			y: m + f
		},
		{
			x: p + d,
			y: m + f
		},
		{
			x: p + d,
			y: m - i1
		}
	], y = `M${p - i1},${m - i1} L${p + d},${m - i1} L${p + d},${m + f} L${p - i1},${m + f} L${p - i1},${m - i1}
                M${p - i1},${m} L${p + d},${m}
                M${p},${m - i1} L${p},${m + f}`;
	t.look !== "handDrawn" && (_.roughness = 0, _.fillStyle = "solid");
	let b = g.path(y, _), x = o.insert(() => b, ":first-child");
	return x.attr("transform", `translate(${i1 / 2}, ${i1 / 2})`), x.attr("class", "basic label-container outer-path"), h && t.look !== "handDrawn" && x.selectAll("path").attr("style", h), r && t.look !== "handDrawn" && x.selectAll("path").attr("style", r), c.attr("transform", `translate(${-(s.width / 2) + i1 / 2 - (s.x - (s.left ?? 0))}, ${-(s.height / 2) + i1 / 2 - (s.y - (s.top ?? 0))})`), Y(t, x), t.intersect = function(e) {
		return Q.polygon(t, v, e);
	}, o;
}
i(a1, "windowPane");
var o1 = /* @__PURE__ */ new Set(["redux-color", "redux-dark-color"]), s1 = /* @__PURE__ */ new Set([
	"redux",
	"redux-dark",
	"redux-color",
	"redux-dark-color"
]);
async function c1(e, t) {
	let n = t;
	n.alias && (t.label = n.alias);
	let { theme: r, themeVariables: i } = z(), { rowEven: a, rowOdd: o, nodeBorder: s, borderColorArray: c } = i;
	if (t.look === "handDrawn") {
		let { themeVariables: n } = z(), { background: r } = n;
		await c1(e, {
			...t,
			id: t.id + "-background",
			domId: (t.domId || t.id) + "-background",
			look: "default",
			cssStyles: ["stroke: none", `fill: ${r}`]
		});
	}
	let l = z();
	t.useHtmlLabels = l.htmlLabels;
	let u = l.er?.diagramPadding ?? 10, d = l.er?.entityPadding ?? 6, { cssStyles: f } = t, { labelStyles: p, nodeStyles: m } = W(t);
	if (n.attributes.length === 0 && t.label) {
		let i = {
			rx: 0,
			ry: 0,
			labelPaddingX: u,
			labelPaddingY: u * 1.5,
			classes: ""
		};
		id(t.label, l) + i.labelPaddingX * 2 < l.er.minEntityWidth && (t.width = l.er.minEntityWidth);
		let a = await lg(e, t, i);
		if (r != null && o1.has(r)) {
			let e = n.colorIndex ?? 0;
			a.attr("data-color-id", `color-${e % c.length}`);
		}
		if (!$e(l.htmlLabels)) {
			let e = a.select("text"), t = e.node()?.getBBox();
			e.attr("transform", `translate(${-t.width / 2}, 0)`);
		}
		return a;
	}
	l.htmlLabels || (u *= 1.25, d *= 1.25);
	let h = X(t);
	h ||= "node default";
	let g = e.insert("g").attr("class", h).attr("id", t.domId || t.id), _ = await l1(g, t.label ?? "", l, 0, 0, ["name"], p);
	_.height += d;
	let v = 0, y = [], b = [], x = 0, S = 0, C = 0, w = 0, T = !0, E = !0;
	for (let e of n.attributes) {
		let t = await l1(g, e.type, l, 0, v, ["attribute-type"], p);
		x = Math.max(x, t.width + u);
		let n = await l1(g, e.name, l, 0, v, ["attribute-name"], p);
		S = Math.max(S, n.width + u);
		let r = await l1(g, e.keys.join(), l, 0, v, ["attribute-keys"], p);
		C = Math.max(C, r.width + u);
		let i = await l1(g, e.comment, l, 0, v, ["attribute-comment"], p);
		w = Math.max(w, i.width + u);
		let a = Math.max(t.height, n.height, r.height, i.height) + d;
		b.push({
			yOffset: v,
			rowHeight: a
		}), v += a;
	}
	let D = 4;
	C <= u && (T = !1, C = 0, D--), w <= u && (E = !1, w = 0, D--);
	let O = g.node().getBBox();
	if (_.width + u * 2 - (x + S + C + w) > 0) {
		let e = _.width + u * 2 - (x + S + C + w);
		x += e / D, S += e / D, C > 0 && (C += e / D), w > 0 && (w += e / D);
	}
	let k = x + S + C + w, A = q.svg(g), j = G(t, {});
	t.look !== "handDrawn" && (j.roughness = 0, j.fillStyle = "solid");
	let M = 0;
	b.length > 0 && (M = b.reduce((e, t) => e + (t?.rowHeight ?? 0), 0));
	let ee = Math.max(O.width + u * 2, t?.width || 0, k), N = Math.max((M ?? 0) + _.height, t?.height || 0), P = -ee / 2, F = -N / 2;
	if (g.selectAll("g:not(:first-child)").each((e, t, n) => {
		let r = V(n[t]), i = r.attr("transform"), a = 0, o = 0;
		if (i) {
			let e = RegExp(/translate\(([^,]+),([^)]+)\)/).exec(i);
			e && (a = parseFloat(e[1]), o = parseFloat(e[2]), r.attr("class").includes("attribute-name") ? a += x : r.attr("class").includes("attribute-keys") ? a += x + S : r.attr("class").includes("attribute-comment") && (a += x + S + C));
		}
		r.attr("transform", `translate(${P + u / 2 + a}, ${o + F + _.height + d / 2})`);
	}), g.select(".name").attr("transform", "translate(" + -_.width / 2 + ", " + (F + d / 2) + ")"), r != null && o1.has(r)) {
		let e = n.colorIndex ?? 0;
		g.attr("data-color-id", `color-${e % c.length}`);
	}
	let te = A.rectangle(P, F, ee, N, j), ne = g.insert(() => te, ":first-child").attr("class", "outer-path").attr("style", f.join(""));
	y.push(0);
	for (let [e, t] of b.entries()) {
		let n = (e + 1) % 2 == 0 && t.yOffset !== 0, r = A.rectangle(P, _.height + F + t?.yOffset, ee, t?.rowHeight, {
			...j,
			fill: n ? a : o,
			stroke: s
		});
		g.insert(() => r, "g.label").attr("style", f.join("")).attr("class", `row-rect-${n ? "even" : "odd"}`);
	}
	let re = 1e-4, I = u1(P, _.height + F, ee + P, _.height + F, re), ie = A.polygon(I.map((e) => [e.x, e.y]), j);
	if (g.insert(() => ie).attr("class", "divider"), I = u1(x + P, _.height + F, x + P, N + F, re), ie = A.polygon(I.map((e) => [e.x, e.y]), j), g.insert(() => ie).attr("class", "divider"), T) {
		let e = x + S + P;
		I = u1(e, _.height + F, e, N + F, re), ie = A.polygon(I.map((e) => [e.x, e.y]), j), g.insert(() => ie).attr("class", "divider");
	}
	if (E) {
		let e = x + S + C + P;
		I = u1(e, _.height + F, e, N + F, re), ie = A.polygon(I.map((e) => [e.x, e.y]), j), g.insert(() => ie).attr("class", "divider");
	}
	for (let e of y) {
		let t = _.height + F + e;
		I = u1(P, t, ee + P, t, re), ie = A.polygon(I.map((e) => [e.x, e.y]), j), g.insert(() => ie).attr("class", "divider");
	}
	if (Y(t, ne), m && t.look !== "handDrawn") {
		if (r != null && s1.has(r)) g.selectAll("path").attr("style", m);
		else {
			let e = m.split(";")?.filter((e) => e.includes("stroke"))?.map((e) => `${e}`).join("; ");
			g.selectAll("path").attr("style", e ?? ""), g.selectAll(".row-rect-even path").attr("style", m);
		}
	}
	return t.intersect = function(e) {
		return Q.rect(t, e);
	}, g;
}
i(c1, "erBox");
async function l1(e, t, n, r = 0, i = 0, a = [], o = "") {
	let s = e.insert("g").attr("class", `label ${a.join(" ")}`).attr("transform", `translate(${r}, ${i})`).attr("style", o);
	t !== zt(t) && (t = zt(t), t = t.replaceAll("<", "&lt;").replaceAll(">", "&gt;"));
	let c = s.node().appendChild(await Op(s, t, {
		width: id(t, n) + 100,
		style: o,
		useHtmlLabels: n.htmlLabels
	}, n));
	if (t.includes("&lt;") || t.includes("&gt;")) {
		let e = c.children[0];
		for (e.textContent = e.textContent.replaceAll("&lt;", "<").replaceAll("&gt;", ">"); e.childNodes[0];) e = e.childNodes[0], e.textContent = e.textContent.replaceAll("&lt;", "<").replaceAll("&gt;", ">");
	}
	let l = c.getBBox();
	if ($e(n.htmlLabels)) {
		let e = c.children[0];
		e.style.textAlign = "start";
		let t = V(c);
		l = e.getBoundingClientRect(), t.attr("width", l.width), t.attr("height", l.height);
	}
	return l;
}
i(l1, "addText");
function u1(e, t, n, r, i) {
	return e === n ? [
		{
			x: e - i / 2,
			y: t
		},
		{
			x: e + i / 2,
			y: t
		},
		{
			x: n + i / 2,
			y: r
		},
		{
			x: n - i / 2,
			y: r
		}
	] : [
		{
			x: e,
			y: t - i / 2
		},
		{
			x: e,
			y: t + i / 2
		},
		{
			x: n,
			y: r + i / 2
		},
		{
			x: n,
			y: r - i / 2
		}
	];
}
i(u1, "lineToPolygon");
async function d1(e, t, n, r, i = n.class.padding ?? 12) {
	let a = r ? 0 : 3, o = e.insert("g").attr("class", X(t)).attr("id", t.domId || t.id), s = null, c = null, l = null, u = null, d = 0, f = 0, p = 0;
	if (s = o.insert("g").attr("class", "annotation-group text"), t.annotations.length > 0) {
		let e = t.annotations[0];
		await f1(s, { text: `\xAB${e}\xBB` }, 0), d = s.node().getBBox().height;
	}
	c = o.insert("g").attr("class", "label-group text"), await f1(c, t, 0, ["font-weight: bolder"]);
	let m = c.node().getBBox();
	f = m.height, l = o.insert("g").attr("class", "members-group text");
	let h = 0;
	for (let e of t.members) {
		let t = await f1(l, e, h, [e.parseClassifier()]);
		h += t + a;
	}
	p = l.node().getBBox().height, p <= 0 && (p = i / 2), u = o.insert("g").attr("class", "methods-group text");
	let g = 0;
	for (let e of t.methods) {
		let t = await f1(u, e, g, [e.parseClassifier()]);
		g += t + a;
	}
	let _ = o.node().getBBox();
	if (s !== null) {
		let e = s.node().getBBox();
		s.attr("transform", `translate(${-e.width / 2})`);
	}
	return c.attr("transform", `translate(${-m.width / 2}, ${d})`), _ = o.node().getBBox(), l.attr("transform", `translate(0, ${d + f + i * 2})`), _ = o.node().getBBox(), u.attr("transform", `translate(0, ${d + f + (p ? p + i * 4 : i * 2)})`), _ = o.node().getBBox(), {
		shapeSvg: o,
		bbox: _
	};
}
i(d1, "textHelper");
async function f1(e, t, n, r = []) {
	let i = e.insert("g").attr("class", "label").attr("style", r.join("; ")), a = z(), o = "useHtmlLabels" in t ? t.useHtmlLabels : $e(a.htmlLabels) ?? !0, s = "";
	s = "text" in t ? t.text : t.label, !o && s.startsWith("\\") && (s = s.substring(1)), Gt(s) && (o = !0);
	let c = await Op(i, Sn(gd(s)), {
		width: id(s, a) + 50,
		classes: "markdown-node-label",
		useHtmlLabels: o
	}, a), l, u = 1;
	if (o) {
		let e = c.children[0], t = V(c);
		u = e.innerHTML.split("<br>").length, e.innerHTML.includes("</math>") && (u += e.innerHTML.split("<mrow>").length - 1), await Qm(e), l = e.getBoundingClientRect(), t.attr("width", l.width), t.attr("height", l.height);
	} else {
		r.includes("font-weight: bolder") && V(c).selectAll("tspan").attr("font-weight", ""), u = c.children.length;
		let e = c.children[0];
		(c.textContent === "" || c.textContent.includes("&gt")) && (e.textContent = s[0] + s.substring(1).replaceAll("&gt;", ">").replaceAll("&lt;", "<").trim(), s[1] === " " && (e.textContent = e.textContent[0] + " " + e.textContent.substring(1))), e.textContent === "undefined" && (e.textContent = ""), l = c.getBBox();
	}
	return i.attr("transform", "translate(0," + (-l.height / (2 * u) + n) + ")"), l.height;
}
i(f1, "addText");
async function p1(e, t) {
	let n = B(), { theme: r, themeVariables: i } = n, { useGradient: a, borderColorArray: o } = i, s = n.class.padding ?? 12, c = s, l = t.useHtmlLabels ?? $e(n.htmlLabels) ?? !0, u = t;
	u.annotations = u.annotations ?? [], u.members = u.members ?? [], u.methods = u.methods ?? [];
	let { shapeSvg: d, bbox: f } = await d1(e, t, n, l, c);
	Gp(d, t.colorIndex, r, o);
	let { labelStyles: p, nodeStyles: m } = W(t);
	t.labelStyle = p, t.cssStyles = u.styles || "";
	let h = u.styles?.join(";") || m || "";
	t.cssStyles ||= h.replaceAll("!important", "").split(";");
	let g = u.members.length === 0 && u.methods.length === 0 && !n.class?.hideEmptyMembersBox, _ = q.svg(d), v = G(t, {});
	t.look !== "handDrawn" && (v.roughness = 0, v.fillStyle = "solid");
	let y = Math.max(t.width ?? 0, f.width), b = Math.max(t.height ?? 0, f.height), x = (t.height ?? 0) > f.height;
	u.members.length === 0 && u.methods.length === 0 ? b += c : u.members.length > 0 && u.methods.length === 0 && (b += c * 2);
	let S = -y / 2, C = -b / 2, w = g ? s * 2 : u.members.length === 0 && u.methods.length === 0 ? -s : 0;
	x && (w = s * 2);
	let T = _.rectangle(S - s, C - s - (g ? s : u.members.length === 0 && u.methods.length === 0 ? -s / 2 : 0), y + 2 * s, b + 2 * s + w, v), E = d.insert(() => T, ":first-child");
	E.attr("class", "basic label-container outer-path");
	let D = E.node().getBBox(), O = d.select(".annotation-group").node().getBBox().height - (g ? s / 2 : 0) || 0, k = d.select(".label-group").node().getBBox().height - (g ? s / 2 : 0) || 0, A = d.select(".members-group").node().getBBox().height - (g ? s / 2 : 0) || 0, j = (O + k + C + s - (C - s - (g ? s : u.members.length === 0 && u.methods.length === 0 ? -s / 2 : 0))) / 2;
	if (d.selectAll(".text").each((e, t, r) => {
		let i = V(r[t]), a = i.attr("transform"), o = 0;
		if (a) {
			let e = RegExp(/translate\(([^,]+),([^)]+)\)/).exec(a);
			e && (o = parseFloat(e[2]));
		}
		let f = o + C + s - (g ? s : u.members.length === 0 && u.methods.length === 0 ? -s / 2 : 0);
		if (i.attr("class").includes("methods-group")) {
			let e = Math.max(A, c / 2);
			f = x ? Math.max(j, O + k + e + C + c * 2 + s) + c * 2 : O + k + e + C + c * 4 + s;
		}
		u.members.length === 0 && u.methods.length === 0 && n.class?.hideEmptyMembersBox && (f = u.annotations.length > 0 ? o - c : o), l || (f -= 4);
		let p = S;
		(i.attr("class").includes("label-group") || i.attr("class").includes("annotation-group")) && (p = -i.node()?.getBBox().width / 2 || 0, d.selectAll("text").each(function(e, t, n) {
			window.getComputedStyle(n[t]).textAnchor === "middle" && (p = 0);
		})), i.attr("transform", `translate(${p}, ${f})`);
	}), u.members.length > 0 || u.methods.length > 0 || g) {
		let e = O + k + C + s, n = _.line(D.x, e, D.x + D.width, e + .001, v);
		d.insert(() => n).attr("class", `divider${t.look === "neo" && !a ? " neo-line" : ""}`).attr("style", h);
	}
	if (g || u.members.length > 0 || u.methods.length > 0) {
		let e = O + k + A + C + c * 2 + s, n = _.line(D.x, x ? Math.max(j, e) : e, D.x + D.width, (x ? Math.max(j, e) : e) + .001, v);
		d.insert(() => n).attr("class", `divider${t.look === "neo" && !a ? " neo-line" : ""}`).attr("style", h);
	}
	if (u.look !== "handDrawn" && d.selectAll("path").attr("style", h), E.select(":nth-child(2)").attr("style", h), d.selectAll(".divider").select("path").attr("style", h), t.labelStyle ? d.selectAll("span").attr("style", t.labelStyle) : d.selectAll("span").attr("style", h), !l) {
		let e = RegExp(/color\s*:\s*([^;]*)/), t = e.exec(h);
		if (t) {
			let e = t[0].replace("color", "fill");
			d.selectAll("tspan").attr("style", e);
		} else if (p) {
			let t = e.exec(p);
			if (t) {
				let e = t[0].replace("color", "fill");
				d.selectAll("tspan").attr("style", e);
			}
		}
	}
	return Y(t, E), t.intersect = function(e) {
		return Q.rect(t, e);
	}, d;
}
i(p1, "classBox");
async function m1(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t, a = t, o = "verifyMethod" in t, s = X(t), c = B(), { themeVariables: l } = c, { borderColorArray: u, requirementEdgeLabelBackground: d } = l, f = c.layout === "elk" ? "start" : "center", p = e.insert("g").attr("class", s).attr("id", t.domId ?? t.id), m;
	m = o ? await h1(p, `&lt;&lt;${i.type}&gt;&gt;`, 0, t.labelStyle) : await h1(p, "&lt;&lt;Element&gt;&gt;", 0, t.labelStyle);
	let h = m, g = await h1(p, i.name, h, t.labelStyle + "; font-weight: bold;");
	if (h += g + 20, o) {
		let e = await h1(p, `${i.requirementId ? `ID: ${i.requirementId}` : ""}`, h, t.labelStyle, f);
		h += e;
		let n = await h1(p, `${i.text ? `Text: ${i.text}` : ""}`, h, t.labelStyle, f);
		h += n;
		let r = await h1(p, `${i.risk ? `Risk: ${i.risk}` : ""}`, h, t.labelStyle, f);
		h += r, await h1(p, `${i.verifyMethod ? `Verification: ${i.verifyMethod}` : ""}`, h, t.labelStyle, f);
	} else {
		let e = await h1(p, `${a.type ? `Type: ${a.type}` : ""}`, h, t.labelStyle, f);
		h += e, await h1(p, `${a.docRef ? `Doc Ref: ${a.docRef}` : ""}`, h, t.labelStyle, f);
	}
	let _ = (p.node()?.getBBox().width ?? 200) + 20, v = (p.node()?.getBBox().height ?? 200) + 20, y = -_ / 2, b = -v / 2, x = q.svg(p), S = G(t, {});
	t.look !== "handDrawn" && (S.roughness = 0, S.fillStyle = "solid");
	let C = x.rectangle(y, b, _, v, S), w = p.insert(() => C, ":first-child");
	if (w.attr("class", "basic label-container outer-path").attr("style", r), u?.length) {
		let e = t.colorIndex ?? 0;
		p.attr("data-color-id", `color-${e % u.length}`);
	}
	if (p.selectAll(".label").each((e, t, n) => {
		let r = V(n[t]), i = r.attr("transform"), a = 0, o = 0;
		if (i) {
			let e = RegExp(/translate\(([^,]+),([^)]+)\)/).exec(i);
			e && (a = parseFloat(e[1]), o = parseFloat(e[2]));
		}
		let s = o - v / 2, c = y + 10;
		(t === 0 || t === 1) && (c = a), r.attr("transform", `translate(${c}, ${s + 20})`);
	}), h > m + g + 20) {
		let e = b + m + g + 20, n;
		if (t.look === "neo") {
			let t = .001, r = [
				[y, e],
				[y + _, e],
				[y + _, e + t],
				[y, e + t]
			];
			n = x.polygon(r, S);
		} else n = x.line(y, e, y + _, e, S);
		p.insert(() => n).attr("class", "divider");
	}
	return Y(t, w), t.intersect = function(e) {
		return Q.rect(t, e);
	}, r && t.look !== "handDrawn" && (d || u?.length) && p.selectAll("path").attr("style", r), p;
}
i(m1, "requirementBox");
async function h1(e, t, n, r = "", i = "center") {
	if (t === "") return 0;
	let a = e.insert("g").attr("class", "label").attr("style", r), o = B(), s = o.htmlLabels ?? !0, c = await Op(a, Sn(gd(t)), {
		width: id(t, o) + 50,
		classes: "markdown-node-label",
		useHtmlLabels: s,
		style: r
	}, o), l;
	if (s) {
		let e = c.children[0], t = V(c);
		i === "start" && V(e).style("text-align", "left"), l = e.getBoundingClientRect(), t.attr("width", l.width), t.attr("height", l.height);
	} else {
		let e = c.children[0];
		for (let t of e.children) r && t.setAttribute("style", r);
		if (i === "start") {
			e.setAttribute("text-anchor", "start");
			for (let t of e.children) t.setAttribute("text-anchor", "start");
		}
		l = c.getBBox(), l.height += 6;
	}
	return a.attr("transform", `translate(${-l.width / 2},${-l.height / 2 + n})`), l.height;
}
i(h1, "addText");
var g1 = /* @__PURE__ */ i((e) => {
	switch (e) {
		case "Very High": return "red";
		case "High": return "orange";
		case "Medium": return null;
		case "Low": return "blue";
		case "Very Low": return "lightblue";
	}
}, "colorFromPriority");
async function _1(e, t, { config: n }) {
	let { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r || "";
	let a = t.width;
	t.width = (t.width ?? 200) - 10;
	let { shapeSvg: o, bbox: s, label: c } = await J(e, t, X(t)), l = t.padding || 10, u = "", d;
	"ticket" in t && t.ticket && n?.kanban?.ticketBaseUrl && (u = n?.kanban?.ticketBaseUrl.replace("#TICKET#", t.ticket), d = o.insert("svg:a", ":first-child").attr("class", "kanban-ticket-link").attr("xlink:href", u).attr("target", "_blank"));
	let f = {
		useHtmlLabels: t.useHtmlLabels,
		labelStyle: t.labelStyle || "",
		width: t.width,
		img: t.img,
		padding: t.padding || 8,
		centerLabel: !1
	}, p, m;
	d ? {label: p, bbox: m} = await ih(d, "ticket" in t && t.ticket || "", f) : {label: p, bbox: m} = await ih(o, "ticket" in t && t.ticket || "", f);
	let { label: h, bbox: g } = await ih(o, "assigned" in t && t.assigned || "", f);
	t.width = a;
	let _ = t?.width || 0, v = Math.max(m.height, g.height) / 2, y = Math.max(s.height + 20, t?.height || 0) + v, b = -_ / 2, x = -y / 2;
	c.attr("transform", "translate(" + (l - _ / 2) + ", " + (-v - s.height / 2) + ")"), p.attr("transform", "translate(" + (l - _ / 2) + ", " + (-v + s.height / 2) + ")"), h.attr("transform", "translate(" + (l + _ / 2 - g.width - 20) + ", " + (-v + s.height / 2) + ")");
	let S, { rx: C, ry: w } = t, { cssStyles: T } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(o), n = G(t, {}), r = C || w ? e.path(yh(b, x, _, y, C || 0), n) : e.rectangle(b, x, _, y, n);
		S = o.insert(() => r, ":first-child"), S.attr("class", "basic label-container").attr("style", T || null);
	} else {
		S = o.insert("rect", ":first-child"), S.attr("class", "basic label-container __APA__").attr("style", i).attr("rx", C ?? 5).attr("ry", w ?? 5).attr("x", b).attr("y", x).attr("width", _).attr("height", y);
		let e = "priority" in t && t.priority;
		if (e) {
			let t = o.append("line"), n = b + 2, r = x + Math.floor((C ?? 0) / 2), i = x + y - Math.floor((C ?? 0) / 2);
			t.attr("x1", n).attr("y1", r).attr("x2", n).attr("y2", i).attr("stroke-width", "4").attr("stroke", g1(e));
		}
	}
	return Y(t, S), t.height = y, t.intersect = function(e) {
		return Q.rect(t, e);
	}, o;
}
i(_1, "kanbanItem");
async function v1(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, halfPadding: o, label: s } = await J(e, t, X(t)), c = a.width + 10 * o, u = a.height + 8 * o, d = .15 * c, { cssStyles: f } = t, p = a.width + 20, m = a.height + 20, h = Math.max(c, p), g = Math.max(u, m);
	s.attr("transform", `translate(${-a.width / 2}, ${-a.height / 2})`);
	let _, v = `M0 0 
    a${d},${d} 1 0,0 ${h * .25},${-1 * g * .1}
    a${d},${d} 1 0,0 ${h * .25},0
    a${d},${d} 1 0,0 ${h * .25},0
    a${d},${d} 1 0,0 ${h * .25},${g * .1}

    a${d},${d} 1 0,0 ${h * .15},${g * .33}
    a${d * .8},${d * .8} 1 0,0 0,${g * .34}
    a${d},${d} 1 0,0 ${-1 * h * .15},${g * .33}

    a${d},${d} 1 0,0 ${-1 * h * .25},${g * .15}
    a${d},${d} 1 0,0 ${-1 * h * .25},0
    a${d},${d} 1 0,0 ${-1 * h * .25},0
    a${d},${d} 1 0,0 ${-1 * h * .25},${-1 * g * .15}

    a${d},${d} 1 0,0 ${-1 * h * .1},${-1 * g * .33}
    a${d * .8},${d * .8} 1 0,0 0,${-1 * g * .34}
    a${d},${d} 1 0,0 ${h * .1},${-1 * g * .33}
  H0 V0 Z`;
	if (t.look === "handDrawn") {
		let e = q.svg(i), n = G(t, {}), r = e.path(v, n);
		_ = i.insert(() => r, ":first-child"), _.attr("class", "basic label-container").attr("style", vd(f));
	} else _ = i.insert("path", ":first-child").attr("class", "basic label-container").attr("style", r).attr("d", v);
	return _.attr("transform", `translate(${-h / 2}, ${-g / 2})`), Y(t, _), t.calcIntersect = function(e, t) {
		return Q.rect(e, t);
	}, t.intersect = function(e) {
		return l.info("Bang intersect", t, e), Q.rect(t, e);
	}, i;
}
i(v1, "bang");
async function y1(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, halfPadding: o, label: s } = await J(e, t, X(t)), c = a.width + 2 * o, u = a.height + 2 * o, d = .15 * c, f = .25 * c, p = .35 * c, m = .2 * c, { cssStyles: h } = t, g, _ = `M0 0 
    a${d},${d} 0 0,1 ${c * .25},${-1 * c * .1}
    a${p},${p} 1 0,1 ${c * .4},${-1 * c * .1}
    a${f},${f} 1 0,1 ${c * .35},${c * .2}

    a${d},${d} 1 0,1 ${c * .15},${u * .35}
    a${m},${m} 1 0,1 ${-1 * c * .15},${u * .65}

    a${f},${d} 1 0,1 ${-1 * c * .25},${c * .15}
    a${p},${p} 1 0,1 ${-1 * c * .5},0
    a${d},${d} 1 0,1 ${-1 * c * .25},${-1 * c * .15}

    a${d},${d} 1 0,1 ${-1 * c * .1},${-1 * u * .35}
    a${m},${m} 1 0,1 ${c * .1},${-1 * u * .65}
  H0 V0 Z`;
	if (t.look === "handDrawn") {
		let e = q.svg(i), n = G(t, {}), r = e.path(_, n);
		g = i.insert(() => r, ":first-child"), g.attr("class", "basic label-container").attr("style", vd(h));
	} else g = i.insert("path", ":first-child").attr("class", "basic label-container").attr("style", r).attr("d", _);
	return s.attr("transform", `translate(${-a.width / 2}, ${-a.height / 2})`), g.attr("transform", `translate(${-c / 2}, ${-u / 2})`), Y(t, g), t.calcIntersect = function(e, t) {
		return Q.rect(e, t);
	}, t.intersect = function(e) {
		return l.info("Cloud intersect", t, e), Q.rect(t, e);
	}, i;
}
i(y1, "cloud");
async function b1(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, halfPadding: o, label: s } = await J(e, t, X(t)), c = a.width + 8 * o, l = a.height + 2 * o, u = t.look === "neo" ? `
    M${-c / 2} ${l / 2 - 5}
    v${-l + 10}
    q0,-5 5,-5
    h${c - 10}
    q5,0 5,5
    v${l - 5}
    H${-c / 2}
    Z
  ` : `
    M${-c / 2} ${l / 2 - 5}
    v${-l + 10}
    q0,-5 5,-5
    h${c - 10}
    q5,0 5,5
    v${l - 10}
    q0,5 -5,5
    h${-(c - 10)}
    q-5,0 -5,-5
    Z
  `;
	if (!t.domId) throw Error(`defaultMindmapNode: node "${t.id}" is missing a domId \u2014 was render.ts domId prefixing skipped?`);
	let d = i.append("path").attr("id", t.domId).attr("class", "node-bkg node-" + t.type).attr("style", r).attr("d", u);
	return i.append("line").attr("class", "node-line-").attr("x1", -c / 2).attr("y1", l / 2).attr("x2", c / 2).attr("y2", l / 2), s.attr("transform", `translate(${-a.width / 2}, ${-a.height / 2})`), i.append(() => s.node()), Y(t, d), t.calcIntersect = function(e, t) {
		return Q.rect(e, t);
	}, t.intersect = function(e) {
		return Q.rect(t, e);
	}, i;
}
i(b1, "defaultMindmapNode");
async function x1(e, t) {
	return Wh(e, t, { padding: t.padding ?? 0 });
}
i(x1, "mindmapCircle");
var S1 = 36, C1 = 50, w1 = 100, T1 = 80, E1 = 6, D1 = 16, O1 = "bpmn", k1 = {
	start: {
		rings: 1,
		strokeWidth: 1.6
	},
	intermediate: {
		rings: 2,
		strokeWidth: 1.4
	},
	boundary: {
		rings: 2,
		strokeWidth: 1.4
	},
	end: {
		rings: 1,
		strokeWidth: 3.4
	}
}, A1;
async function j1() {
	return A1 ??= import("./bpmnIcons-APHXDYXF-CcM-CLEH.js").then(({ bpmnIcons: e }) => {
		Dl(e.prefix) || El([{
			name: e.prefix,
			icons: e
		}]);
	}), A1;
}
i(j1, "ensureBpmnIcons");
function M1(e) {
	let t = e.metadata?.dataDirection;
	return t === "input" || t === "output" ? t : void 0;
}
i(M1, "dataDirectionOf");
function N1(e) {
	return e.metadata?.isCollection === !0;
}
i(N1, "isCollectionData");
async function P1(e, t) {
	return await j1(), Al(e, {
		height: t,
		width: t,
		fallbackPrefix: O1
	});
}
i(P1, "glyphSvg");
var F1 = /* @__PURE__ */ i((e, t, n) => {
	let r = (t.x ?? 0) - (t.left ?? 0), i = (t.y ?? 0) - (t.top ?? 0);
	e.attr("transform", `translate(${-t.width / 2 - r},${n - t.height / 2 - i})`);
}, "positionLabelBelow"), I1 = /* @__PURE__ */ i(async (e, t, n) => {
	if (!t) return;
	let r = e.append("g").attr("class", "bpmn-glyph");
	r.html(`<g>${await P1(t, n)}</g>`), r.attr("transform", `translate(${-n / 2}, ${-n / 2})`);
}, "appendGlyph"), L1 = /* @__PURE__ */ i((e, t, n, r, i) => {
	i && (t.metadata = {
		...t.metadata ?? {},
		drawnExtent: i
	});
	let a = e.insert("rect", ":first-child").attr("class", "bpmn-bounds").attr("x", -n / 2).attr("y", -r / 2).attr("width", n).attr("height", r).attr("opacity", 0).attr("aria-hidden", "true");
	return Y(t, a), a;
}, "reserveBounds"), R1 = 8, z1 = /* @__PURE__ */ i((e, t, n) => Math.min(Math.max(e, t), n), "clamp"), B1 = /* @__PURE__ */ i((e, t, n, r, a) => {
	let o = e.x ?? 0, s = e.y ?? 0, c = t / 2, l = n / 2, u = r.x - o, d = r.y - s, f = a ?? (Math.abs(u) * l > Math.abs(d) * c ? u >= 0 ? "right" : "left" : d >= 0 ? "bottom" : "top"), p = /* @__PURE__ */ i((e) => Math.max(0, e - Math.min(R1, e / 2)), "reach");
	return f === "left" || f === "right" ? {
		x: o + (f === "right" ? c : -c),
		y: z1(r.y, s - p(l), s + p(l))
	} : {
		x: z1(r.x, o - p(c), o + p(c)),
		y: s + (f === "bottom" ? l : -l)
	};
}, "faceProjectIntersect"), V1 = /* @__PURE__ */ i((e, t, n) => {
	let r = e.x ?? 0, i = e.y ?? 0, a = t / 2, o = n.x - r, s = n.y - i, c = a * .85;
	if (Math.abs(s) >= Math.abs(o)) {
		let e = z1(o, -c, c);
		return {
			x: r + e,
			y: i + Math.sign(s || 1) * Math.sqrt(a * a - e * e)
		};
	}
	let l = z1(s, -c, c);
	return {
		x: r + Math.sign(o || 1) * Math.sqrt(a * a - l * l),
		y: i + l
	};
}, "ringIntersect"), H1 = /* @__PURE__ */ i((e, t, n, r) => {
	let i = e.x ?? 0, a = e.y ?? 0, o = t / 2, s = n / 2, c = r.x - i, l = r.y - a;
	return Math.abs(c) * s > Math.abs(l) * o ? {
		x: i + Math.sign(c) * o,
		y: a
	} : {
		x: i,
		y: a + Math.sign(l || 1) * s
	};
}, "faceCentreIntersect");
async function U1(e, t, n) {
	let r = t, { labelStyles: i, nodeStyles: a } = W(t);
	t.labelStyle = i;
	let { rings: o, strokeWidth: s } = k1[n], c = S1 / 2, { shapeSvg: l, bbox: u, label: d } = await J(e, t, X(t, `bpmn-event bpmn-event-${n}`)), f = l.insert("g", ":first-child").attr("class", "bpmn-event-body");
	f.attr("style", a);
	for (let e = 0; e < o; e++) f.append("circle").attr("class", e === 0 ? "bpmn-event-ring" : "bpmn-event-ring bpmn-event-ring-inner").attr("r", c - e * 3).style("stroke-width", `${s}px`);
	await I1(f, r.icon, D1);
	let p = u.height > 0 && !!t.label, m = S1 + 2 * (p ? E1 + u.height : 0), h = Math.max(S1, p ? u.width : 0);
	return p && F1(d, u, c + E1 + u.height / 2), L1(l, t, h, m, {
		width: S1,
		height: S1
	}), t.intersect = function(e) {
		return V1(t, S1, e);
	}, l;
}
i(U1, "renderBpmnEvent");
async function W1(e, t) {
	return U1(e, t, "start");
}
i(W1, "bpmnStart");
async function G1(e, t) {
	return U1(e, t, "intermediate");
}
i(G1, "bpmnIntermediate");
async function K1(e, t) {
	return U1(e, t, "boundary");
}
i(K1, "bpmnBoundary");
async function q1(e, t) {
	return U1(e, t, "end");
}
i(q1, "bpmnEnd");
async function J1(e, t) {
	let n = t, { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r;
	let a = C1 / 2, { shapeSvg: o, bbox: s, label: c } = await J(e, t, X(t, "bpmn-gateway")), l = o.insert("g", ":first-child").attr("class", "bpmn-gateway-body");
	l.append("polygon").attr("class", "bpmn-gateway-diamond").attr("points", `0,${-a} ${a},0 0,${a} ${-a},0`).attr("style", i), await I1(l, n.icon, D1 + 2);
	let u = s.height > 0 && !!t.label, d = C1 + 2 * (u ? E1 + s.height : 0), f = Math.max(C1, u ? s.width : 0);
	return u && F1(c, s, a + E1 + s.height / 2), L1(o, t, f, d, {
		width: C1,
		height: C1
	}), t.intersect = function(e) {
		return H1(t, C1, C1, e);
	}, o;
}
i(J1, "bpmnGateway");
async function Y1(e, t) {
	let n = t, { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, label: s } = await J(e, t, X(t, "bpmn-activity")), c = n.markers ?? [], l = n.icon, u = l ? D1 + 6 : 10, d = c.length > 0 ? D1 + 4 : 10, f = Math.max(w1, o.width + 16), p = Math.max(T1, o.height + u + d), m = a.insert("g", ":first-child").attr("class", "bpmn-activity-body");
	if (m.append("rect").attr("class", "bpmn-activity-rect").attr("x", -f / 2).attr("y", -p / 2).attr("width", f).attr("height", p).attr("rx", 10).attr("ry", 10).attr("style", i), l) {
		let e = m.append("g").attr("class", "bpmn-activity-icon");
		e.html(`<g>${await P1(l, D1)}</g>`), e.attr("transform", `translate(${-f / 2 + 6}, ${-p / 2 + 6})`);
	}
	if (c.length > 0) {
		let e = m.append("g").attr("class", "bpmn-activity-markers"), t = D1 - 2, n = c.length * t;
		for (let [r, i] of c.entries()) {
			let a = e.append("g");
			a.html(`<g>${await P1(i, t)}</g>`), a.attr("transform", `translate(${-n / 2 + r * t}, 0)`);
		}
		e.attr("transform", `translate(0, ${p / 2 - t - 3})`);
	}
	return o.height > 0 && F1(s, o, (-p / 2 + u + (p / 2 - d)) / 2), Y(t, m), t.intersect = function(e) {
		return B1(t, f, p, e);
	}, a;
}
i(Y1, "bpmnActivity");
var X1 = 36, Z1 = 50, Q1 = 10;
async function $1(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await J(e, t, X(t, "bpmn-data-object")), s = i.insert("g", ":first-child").attr("class", "bpmn-data-body"), c = -X1 / 2, l = -Z1 / 2, u = X1 / 2, d = Z1 / 2;
	s.append("path").attr("class", "bpmn-data-page").attr("d", `M${c},${l} H${u - Q1} L${u},${l + Q1} V${d} H${c} Z`).attr("style", r), s.append("path").attr("class", "bpmn-data-fold").attr("d", `M${u - Q1},${l} V${l + Q1} H${u}`);
	let f = M1(t);
	f && s.append("path").attr("class", `bpmn-data-arrow bpmn-data-arrow-${f}`).attr("d", `M${c + 4},${l + 9} h7 v-3 l5,4.5 -5,4.5 v-3 h-7 Z`), N1(t) && s.append("path").attr("class", "bpmn-data-collection").attr("d", `M-4,${d - 11} v9 M0,${d - 11} v9 M4,${d - 11} v9`);
	let p = a.height > 0 && !!t.label, m = Z1 + 2 * (p ? E1 + a.height : 0), h = Math.max(X1, p ? a.width : 0);
	return p && F1(o, a, Z1 / 2 + E1 + a.height / 2), L1(i, t, h, m, {
		width: X1,
		height: Z1
	}), t.intersect = function(e) {
		return B1(t, X1, Z1, e);
	}, i;
}
i($1, "bpmnDataObject");
var e0 = 50;
async function t0(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await J(e, t, X(t, "bpmn-data-store")), s = i.insert("g", ":first-child").attr("class", "bpmn-data-body"), c = e0 / 2;
	s.append("path").attr("class", "bpmn-store-body").attr("d", `M${-c},${-c + 6} a${c},6 0 0 1 ${e0},0 V${c - 6} a${c},6 0 0 1 ${-e0},0 Z`).attr("style", r);
	for (let e of [
		0,
		5,
		10
	]) s.append("path").attr("class", "bpmn-store-rings").attr("d", `M${-c},${-c + 6 + e} a${c},6 0 0 0 ${e0},0`);
	let l = a.height > 0 && !!t.label, u = e0 + 2 * (l ? E1 + a.height : 0), d = Math.max(e0, l ? a.width : 0);
	return l && F1(o, a, c + E1 + a.height / 2), L1(i, t, d, u, {
		width: e0,
		height: e0
	}), t.intersect = function(e) {
		return B1(t, e0, e0, e);
	}, i;
}
i(t0, "bpmnDataStore");
async function n0(e, t) {
	let { labelStyles: n } = W(t);
	t.labelStyle = n, t.wrappingWidth = 160;
	let { shapeSvg: r, bbox: i, label: a } = await J(e, t, X(t, "bpmn-annotation")), o = Math.max(28, i.height + 16), s = i.width + 16 + 6, c = t.metadata?.attachFace === "right" ? "right" : "left";
	r.insert("g", ":first-child").attr("class", "bpmn-annotation-body").append("path").attr("class", "bpmn-annotation-bracket").attr("d", c === "right" ? `M${s / 2 - 6},${-o / 2} h6 V${o / 2} h-6` : `M${-s / 2 + 6},${-o / 2} h-6 V${o / 2} h6`);
	let l = c === "right" ? -s / 2 + 8 : -s / 2 + 8 + 6;
	return a.attr("transform", `translate(${l - (i.x ?? 0) + (i.left ?? 0)},${-i.height / 2 - ((i.y ?? 0) - (i.top ?? 0))})`), L1(r, t, s, o), t.intersect = function(e) {
		return B1(t, s, o, e, c);
	}, r;
}
i(n0, "bpmnAnnotation");
var r0 = [
	{
		semanticName: "Process",
		name: "Rectangle",
		shortName: "rect",
		description: "Standard process shape",
		aliases: [
			"proc",
			"process",
			"rectangle"
		],
		internalAliases: ["squareRect"],
		handler: M_
	},
	{
		semanticName: "Event",
		name: "Rounded Rectangle",
		shortName: "rounded",
		description: "Represents an event",
		aliases: ["event"],
		internalAliases: ["roundedRect"],
		handler: O_
	},
	{
		semanticName: "Terminal Point",
		name: "Stadium",
		shortName: "stadium",
		description: "Terminal point",
		aliases: ["terminal", "pill"],
		handler: F_
	},
	{
		semanticName: "Subprocess",
		name: "Framed Rectangle",
		shortName: "fr-rect",
		description: "Subprocess",
		aliases: [
			"subprocess",
			"subproc",
			"framed-rectangle",
			"subroutine"
		],
		handler: B_
	},
	{
		semanticName: "Database",
		name: "Cylinder",
		shortName: "cyl",
		description: "Database storage",
		aliases: [
			"db",
			"database",
			"cylinder"
		],
		handler: cg
	},
	{
		semanticName: "Data Store",
		name: "Data Store",
		shortName: "datastore",
		description: "Data flow diagram data store",
		aliases: ["data-store"],
		handler: ug
	},
	{
		semanticName: "Folder",
		name: "Folder",
		shortName: "folder",
		description: "Folder or directory",
		aliases: ["directory"],
		handler: vg
	},
	{
		semanticName: "Bucket",
		name: "Bucket",
		shortName: "bucket",
		description: "Object storage bucket",
		handler: Th
	},
	{
		semanticName: "Console",
		name: "Console (terminal window)",
		shortName: "console",
		description: "Terminal or console window",
		handler: Kh
	},
	{
		semanticName: "Browser",
		name: "Browser",
		shortName: "browser",
		description: "Browser window",
		handler: Bh
	},
	{
		semanticName: "Person",
		name: "Person",
		shortName: "person",
		description: "Person (circular head above a rounded body)",
		handler: ng
	},
	{
		semanticName: "Start",
		name: "Circle",
		shortName: "circle",
		description: "Starting point",
		aliases: ["circ"],
		handler: Wh
	},
	{
		semanticName: "Bang",
		name: "Bang",
		shortName: "bang",
		description: "Bang",
		aliases: ["bang"],
		handler: v1
	},
	{
		semanticName: "Cloud",
		name: "Cloud",
		shortName: "cloud",
		description: "cloud",
		aliases: ["cloud"],
		handler: y1
	},
	{
		semanticName: "Decision",
		name: "Diamond",
		shortName: "diam",
		description: "Decision-making step",
		aliases: [
			"decision",
			"diamond",
			"question"
		],
		handler: T_
	},
	{
		semanticName: "Prepare Conditional",
		name: "Hexagon",
		shortName: "hex",
		description: "Preparation or condition step",
		aliases: ["hexagon", "prepare"],
		handler: Sg
	},
	{
		semanticName: "Data Input/Output",
		name: "Lean Right",
		shortName: "lean-r",
		description: "Represents input or output",
		aliases: ["lean-right", "in-out"],
		internalAliases: ["lean_right"],
		handler: Mg
	},
	{
		semanticName: "Data Input/Output",
		name: "Lean Left",
		shortName: "lean-l",
		description: "Represents output or input",
		aliases: ["lean-left", "out-in"],
		internalAliases: ["lean_left"],
		handler: jg
	},
	{
		semanticName: "Priority Action",
		name: "Trapezoid Base Bottom",
		shortName: "trap-b",
		description: "Priority action",
		aliases: [
			"priority",
			"trapezoid-bottom",
			"trapezoid"
		],
		handler: Z_
	},
	{
		semanticName: "Manual Operation",
		name: "Trapezoid Base Top",
		shortName: "trap-t",
		description: "Represents a manual task",
		aliases: [
			"manual",
			"trapezoid-top",
			"inv-trapezoid"
		],
		internalAliases: ["inv_trapezoid"],
		handler: kg
	},
	{
		semanticName: "Stop",
		name: "Double Circle",
		shortName: "dbl-circ",
		description: "Represents a stop point",
		aliases: ["double-circle"],
		internalAliases: ["doublecircle"],
		handler: fg
	},
	{
		semanticName: "Text Block",
		name: "Text Block",
		shortName: "text",
		description: "Text block",
		handler: W_
	},
	{
		semanticName: "Card",
		name: "Notched Rectangle",
		shortName: "notch-rect",
		description: "Represents a card",
		aliases: ["card", "notched-rectangle"],
		handler: Hh
	},
	{
		semanticName: "Lined/Shaded Process",
		name: "Lined Rectangle",
		shortName: "lin-rect",
		description: "Lined process shape",
		aliases: [
			"lined-rectangle",
			"lined-process",
			"lin-proc",
			"shaded-process"
		],
		handler: A_
	},
	{
		semanticName: "Start",
		name: "Small Circle",
		shortName: "sm-circ",
		description: "Small starting point",
		aliases: ["start", "small-circle"],
		internalAliases: ["stateStart"],
		handler: R_
	},
	{
		semanticName: "Stop",
		name: "Framed Circle",
		shortName: "fr-circ",
		description: "Stop point",
		aliases: ["stop", "framed-circle"],
		internalAliases: ["stateEnd"],
		handler: L_
	},
	{
		semanticName: "Fork/Join",
		name: "Filled Rectangle",
		shortName: "fork",
		description: "Fork or join in process flow",
		aliases: ["join"],
		internalAliases: ["forkJoin"],
		handler: yg
	},
	{
		semanticName: "Collate",
		name: "Hourglass",
		shortName: "hourglass",
		description: "Represents a collate operation",
		aliases: ["hourglass", "collate"],
		handler: Cg
	},
	{
		semanticName: "Comment",
		name: "Curly Brace",
		shortName: "brace",
		description: "Adds a comment",
		aliases: ["comment", "brace-l"],
		handler: Xh
	},
	{
		semanticName: "Comment Right",
		name: "Curly Brace",
		shortName: "brace-r",
		description: "Adds a comment",
		handler: Qh
	},
	{
		semanticName: "Comment with braces on both sides",
		name: "Curly Braces",
		shortName: "braces",
		description: "Adds a comment",
		handler: eg
	},
	{
		semanticName: "Com Link",
		name: "Lightning Bolt",
		shortName: "bolt",
		description: "Communication link",
		aliases: ["com-link", "lightning-bolt"],
		handler: Ng
	},
	{
		semanticName: "Document",
		name: "Document",
		shortName: "doc",
		description: "Represents a document",
		aliases: ["doc", "document"],
		handler: n1
	},
	{
		semanticName: "Delay",
		name: "Half-Rounded Rectangle",
		shortName: "delay",
		description: "Represents a delay",
		aliases: ["half-rounded-rectangle"],
		handler: bg
	},
	{
		semanticName: "Direct Access Storage",
		name: "Horizontal Cylinder",
		shortName: "h-cyl",
		description: "Direct access storage",
		aliases: ["das", "horizontal-cylinder"],
		handler: X_
	},
	{
		semanticName: "Disk Storage",
		name: "Lined Cylinder",
		shortName: "lin-cyl",
		description: "Disk storage",
		aliases: ["disk", "lined-cylinder"],
		handler: zg
	},
	{
		semanticName: "Display",
		name: "Curved Trapezoid",
		shortName: "curv-trap",
		description: "Represents a display",
		aliases: ["curved-trapezoid", "display"],
		handler: tg
	},
	{
		semanticName: "Divided Process",
		name: "Divided Rectangle",
		shortName: "div-rect",
		description: "Divided process shape",
		aliases: [
			"div-proc",
			"divided-rectangle",
			"divided-process"
		],
		handler: dg
	},
	{
		semanticName: "Extract",
		name: "Triangle",
		shortName: "tri",
		description: "Extraction process",
		aliases: ["extract", "triangle"],
		handler: t1
	},
	{
		semanticName: "Internal Storage",
		name: "Window Pane",
		shortName: "win-pane",
		description: "Internal storage",
		aliases: ["internal-storage", "window-pane"],
		handler: a1
	},
	{
		semanticName: "Junction",
		name: "Filled Circle",
		shortName: "f-circ",
		description: "Junction point",
		aliases: ["junction", "filled-circle"],
		handler: mg
	},
	{
		semanticName: "Loop Limit",
		name: "Trapezoidal Pentagon",
		shortName: "notch-pent",
		description: "Loop limit step",
		aliases: ["loop-limit", "notched-pentagon"],
		handler: Q_
	},
	{
		semanticName: "Manual File",
		name: "Flipped Triangle",
		shortName: "flip-tri",
		description: "Manual file operation",
		aliases: ["manual-file", "flipped-triangle"],
		handler: _g
	},
	{
		semanticName: "Manual Input",
		name: "Sloped Rectangle",
		shortName: "sl-rect",
		description: "Manual input step",
		aliases: ["manual-input", "sloped-rectangle"],
		handler: j_
	},
	{
		semanticName: "Multi-Document",
		name: "Stacked Document",
		shortName: "docs",
		description: "Multiple documents",
		aliases: [
			"documents",
			"st-doc",
			"stacked-document"
		],
		handler: S_
	},
	{
		semanticName: "Multi-Process",
		name: "Stacked Rectangle",
		shortName: "st-rect",
		description: "Multiple processes",
		aliases: [
			"procs",
			"processes",
			"stacked-rectangle"
		],
		handler: x_
	},
	{
		semanticName: "Stored Data",
		name: "Bow Tie Rectangle",
		shortName: "bow-rect",
		description: "Stored data",
		aliases: ["stored-data", "bow-tie-rectangle"],
		handler: wh
	},
	{
		semanticName: "Summary",
		name: "Crossed Circle",
		shortName: "cross-circ",
		description: "Summary",
		aliases: ["summary", "crossed-circle"],
		handler: Jh
	},
	{
		semanticName: "Tagged Document",
		name: "Tagged Document",
		shortName: "tag-doc",
		description: "Tagged document",
		aliases: ["tag-doc", "tagged-document"],
		handler: U_
	},
	{
		semanticName: "Tagged Process",
		name: "Tagged Rectangle",
		shortName: "tag-rect",
		description: "Tagged process",
		aliases: [
			"tagged-rectangle",
			"tag-proc",
			"tagged-process"
		],
		handler: H_
	},
	{
		semanticName: "Paper Tape",
		name: "Flag",
		shortName: "flag",
		description: "Paper tape",
		aliases: ["paper-tape"],
		handler: r1
	},
	{
		semanticName: "Odd",
		name: "Odd",
		shortName: "odd",
		description: "Odd shape",
		internalAliases: ["rect_left_inv_arrow"],
		handler: E_
	},
	{
		semanticName: "Lined Document",
		name: "Lined Document",
		shortName: "lin-doc",
		description: "Lined document",
		aliases: ["lined-document"],
		handler: Bg
	}
], i0 = (/* @__PURE__ */ i(() => {
	let e = [...Object.entries({
		state: I_,
		choice: Uh,
		note: C_,
		composite: Gh,
		rectWithTitle: D_,
		labelRect: Ag,
		block_arrow: zh,
		collapsedGroup: jh,
		iconSquare: Dg,
		iconCircle: Tg,
		icon: wg,
		iconRounded: Eg,
		imageSquare: Og,
		anchor: xh,
		kanbanItem: _1,
		mindmapCircle: x1,
		defaultMindmapNode: b1,
		classBox: p1,
		erBox: c1,
		requirementBox: m1,
		usecaseActor: r_,
		usecaseActorHollow: s_,
		usecaseActorAwesome: a_,
		usecaseActorIcon: f_,
		usecaseBusiness: m_,
		usecaseEllipse: pg,
		usecaseJsonTable: b_,
		"bpmn-start": W1,
		"bpmn-intermediate": G1,
		"bpmn-boundary": K1,
		"bpmn-end": q1,
		"bpmn-gateway": J1,
		"bpmn-activity": Y1,
		"bpmn-data": $1,
		"bpmn-data-store": t0,
		"bpmn-annotation": n0
	}), ...r0.flatMap((e) => [
		e.shortName,
		..."aliases" in e ? e.aliases : [],
		..."internalAliases" in e ? e.internalAliases : []
	].map((t) => [t, e.handler]))];
	return Object.fromEntries(e);
}, "generateShapeMap"))();
function a0(e) {
	return e in i0;
}
i(a0, "isValidShape");
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-LEVMRMFU.mjs
var o0 = /* @__PURE__ */ i(({ flowchart: e }) => {
	let t = e?.subGraphTitleMargin?.top ?? 0, n = e?.subGraphTitleMargin?.bottom ?? 0;
	return {
		subGraphTitleTopMargin: t,
		subGraphTitleBottomMargin: n,
		subGraphTitleTotalMargin: t + n
	};
}, "getSubGraphTitleMargins"), s0 = /* @__PURE__ */ new Map();
async function c0(e, t, n) {
	let r, i;
	t.shape === "rect" && (t.shape = t.rx && t.ry ? "roundedRect" : "squareRect");
	let a = t.shape ? i0[t.shape] : void 0;
	if (!a) throw Error(`No such shape: ${t.shape}. Please check your syntax.`);
	if (t.link) {
		let o;
		n.config.securityLevel === "sandbox" ? o = "_top" : t.linkTarget && (o = t.linkTarget || "_blank"), r = e.insert("svg:a").attr("xlink:href", t.link).attr("target", o ?? null), i = await a(r, t, n);
	} else i = await a(e, t, n), r = i;
	return r.attr("data-look", vd(t.look)), t.tooltip && i.attr("title", t.tooltip), s0.set(t.id, r), t.haveCallback && r.attr("class", r.attr("class") + " clickable"), r;
}
i(c0, "insertNode");
var l0 = /* @__PURE__ */ i((e, t) => {
	s0.set(t.id, e);
}, "setNodeElem"), u0 = /* @__PURE__ */ i(() => {
	s0.clear();
}, "clear"), d0 = /* @__PURE__ */ i((e) => {
	let t = s0.get(e.id);
	l.trace("Transforming node", e.diff, e, "translate(" + (e.x - e.width / 2 - 5) + ", " + e.width / 2 + ")");
	let n = e.diff || 0;
	return e.clusterNode ? t.attr("transform", "translate(" + (e.x + n - e.width / 2) + ", " + (e.y - e.height / 2 - 8) + ")") : t.attr("transform", "translate(" + e.x + ", " + e.y + ")"), n;
}, "positionNode"), f0 = /* @__PURE__ */ i((e, t) => {
	if (t) return "translate(" + -e.width / 2 + ", " + -e.height / 2 + ")";
	let n = e.x ?? 0, r = e.y ?? 0;
	return "translate(" + -(n + e.width / 2) + ", " + -(r + e.height / 2) + ")";
}, "computeLabelTransform"), p0 = {
	aggregation: 17.25,
	extension: 17.25,
	composition: 17.25,
	dependency: 6,
	lollipop: 13.5,
	arrow_point: 4,
	arrow_barb: 0,
	arrow_barb_neo: 5.5
}, m0 = {
	arrow_point: 4,
	arrow_cross: 12.5,
	arrow_circle: 12.5,
	arrow_open_head: 4,
	arrow_hollow_circle: 8
};
function h0(e, t) {
	if (e === void 0 || t === void 0) return {
		angle: 0,
		deltaX: 0,
		deltaY: 0
	};
	e = $(e), t = $(t);
	let [n, r] = [e.x, e.y], [i, a] = [t.x, t.y], o = i - n, s = a - r;
	return {
		angle: Math.atan(s / o),
		deltaX: o,
		deltaY: s
	};
}
i(h0, "calculateDeltaAndAngle");
var $ = /* @__PURE__ */ i((e) => Array.isArray(e) ? {
	x: e[0],
	y: e[1]
} : e, "pointTransformer"), g0 = /* @__PURE__ */ i((e) => ({
	x: /* @__PURE__ */ i(function(t, n, r) {
		let i = 0, a = $(r[0]).x < $(r[r.length - 1]).x ? "left" : "right";
		if (n === 0 && Object.hasOwn(p0, e.arrowTypeStart)) {
			let { angle: t, deltaX: n } = h0(r[0], r[1]);
			i = p0[e.arrowTypeStart] * Math.cos(t) * (n >= 0 ? 1 : -1);
		} else if (n === r.length - 1 && Object.hasOwn(p0, e.arrowTypeEnd)) {
			let { angle: t, deltaX: n } = h0(r[r.length - 1], r[r.length - 2]);
			i = p0[e.arrowTypeEnd] * Math.cos(t) * (n >= 0 ? 1 : -1);
		}
		let o = Math.abs($(t).x - $(r[r.length - 1]).x), s = Math.abs($(t).y - $(r[r.length - 1]).y), c = Math.abs($(t).x - $(r[0]).x), l = Math.abs($(t).y - $(r[0]).y), u = p0[e.arrowTypeStart], d = p0[e.arrowTypeEnd];
		if (o < d && o > 0 && s < d) {
			let e = d + 1 - o;
			e *= a === "right" ? -1 : 1, i -= e;
		}
		if (c < u && c > 0 && l < u) {
			let e = u + 1 - c;
			e *= a === "right" ? -1 : 1, i += e;
		}
		return $(t).x + i;
	}, "x"),
	y: /* @__PURE__ */ i(function(t, n, r) {
		let i = 0, a = $(r[0]).y < $(r[r.length - 1]).y ? "down" : "up";
		if (n === 0 && Object.hasOwn(p0, e.arrowTypeStart)) {
			let { angle: t, deltaY: n } = h0(r[0], r[1]);
			i = p0[e.arrowTypeStart] * Math.abs(Math.sin(t)) * (n >= 0 ? 1 : -1);
		} else if (n === r.length - 1 && Object.hasOwn(p0, e.arrowTypeEnd)) {
			let { angle: t, deltaY: n } = h0(r[r.length - 1], r[r.length - 2]);
			i = p0[e.arrowTypeEnd] * Math.abs(Math.sin(t)) * (n >= 0 ? 1 : -1);
		}
		let o = Math.abs($(t).y - $(r[r.length - 1]).y), s = Math.abs($(t).x - $(r[r.length - 1]).x), c = Math.abs($(t).y - $(r[0]).y), l = Math.abs($(t).x - $(r[0]).x), u = p0[e.arrowTypeStart], d = p0[e.arrowTypeEnd];
		if (o < d && o > 0 && s < d) {
			let e = d + 1 - o;
			e *= a === "up" ? -1 : 1, i -= e;
		}
		if (c < u && c > 0 && l < u) {
			let e = u + 1 - c;
			e *= a === "up" ? -1 : 1, i += e;
		}
		return $(t).y + i;
	}, "y")
}), "getLineFunctionsWithOffset"), _0 = 1, v0 = /* @__PURE__ */ i((e) => typeof e == "number" && Number.isFinite(e) && e > 0 ? e : _0, "getStepDuration"), y0 = /* @__PURE__ */ i((e) => typeof e.step == "number" && Number.isInteger(e.step) && e.step > 0, "isStepEdge"), b0 = [
	.25,
	.35,
	.15,
	.65,
	.75,
	.5,
	.85,
	.1,
	.9
], x0 = 9, S0 = 11, C0 = 2, w0 = "#333333", T0 = 12, E0 = 6, D0 = 14, O0 = .01, k0 = 4.5, A0 = /translate\(\s*(-?[\d.e]+)[\s,]+(-?[\d.e]+)/i, j0 = 4, M0 = .6, N0 = 4, P0 = /* @__PURE__ */ i((e, t, n = _0) => {
	let r = Math.max(t, e);
	return {
		begin: (e - 1) * n,
		dur: n,
		gap: (r - 1) * n
	};
}, "getEdgeStepTiming"), F0 = /* @__PURE__ */ i((e) => `step_${Array.from(e, (e) => /[\dA-Za-z]/.test(e) ? e : `_${(e.codePointAt(0) ?? 0).toString(16)}_`).join("")}`, "toAnimationId"), I0 = /* @__PURE__ */ i((e) => {
	let t = /^m\s*(-?[\d.e]+)[\s,]+(-?[\d.e]+)/i.exec(e.trim());
	return t ? `translate(${t[1]},${t[2]}) ` : "";
}, "pathStartTranslate"), L0 = /* @__PURE__ */ i((e) => Array.from(e, (t, n) => {
	let r = t.codePointAt(0) ?? 0;
	if (r === 0) return "�";
	let i = r <= 31 || r === 127, a = /\d/.test(t) && (n === 0 || n === 1 && e.startsWith("-"));
	return i || a ? `\\${r.toString(16)} ` : e === "-" ? "\\-" : r >= 128 || /[\w-]/.test(t) ? t : `\\${t}`;
}).join(""), "escapeCssIdentifierFallback"), R0 = /* @__PURE__ */ i((e) => typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(e) : L0(e), "escapeCssIdentifier"), z0 = /* @__PURE__ */ i((e, t) => {
	let n = e.node(), r = n?.ownerSVGElement ?? n?.closest?.("svg") ?? n, i = t || r?.getAttribute("id");
	if (!r || !i || r.querySelector("style.edge-step-style")) return;
	let a = `#${R0(i)} `, o = r.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "style");
	o.setAttribute("class", "edge-step-style"), o.textContent = `@media (prefers-reduced-motion: reduce) { ${a}.edge-step-dot, ${a}.edge-step-highlight { display: none; } }`, r.appendChild(o);
}, "ensureReducedMotionStyle"), B0 = /* @__PURE__ */ i((e, t) => {
	let n = e.filter((e) => Number.isFinite(e.x) && Number.isFinite(e.y));
	if (n.length === 0) return;
	let r = n.slice(1).map((e, t) => Math.hypot(e.x - n[t].x, e.y - n[t].y)), i = r.reduce((e, t) => e + t, 0) * t;
	for (let [e, t] of r.entries()) {
		if (i <= t && t > 0) {
			let r = i / t, a = n[e], o = n[e + 1];
			return {
				x: a.x + (o.x - a.x) * r,
				y: a.y + (o.y - a.y) * r
			};
		}
		i -= t;
	}
	return n[n.length - 1];
}, "pointAlongPolyline"), V0 = /* @__PURE__ */ i((e, t) => {
	let n = typeof t?.getTotalLength == "function" ? t.getTotalLength() : 0, r = t?.getPointAtLength?.bind(t);
	return n > 0 && r ? (e) => {
		let { x: t, y: i } = r(n * e);
		return {
			x: t,
			y: i
		};
	} : (t) => B0(e, t);
}, "createPathSampler"), H0 = /* @__PURE__ */ i((e, t) => Math.min(1e400, ...t.map((t) => {
	let n = Math.max(Math.abs(e.x - t.x) - t.halfWidth, 0), r = Math.max(Math.abs(e.y - t.y) - t.halfHeight, 0);
	return Math.hypot(n, r) - x0;
})), "roomAround"), U0 = /* @__PURE__ */ i((e, t) => {
	let n = e(t), r = e(Math.max(t - O0, 0)), i = e(Math.min(t + O0, 1));
	if (!n || !r || !i) return [];
	let a = Math.hypot(i.x - r.x, i.y - r.y);
	if (a === 0) return [];
	let o = {
		x: -(i.y - r.y) / a,
		y: (i.x - r.x) / a
	};
	return [1, -1].map((e) => ({
		x: n.x + o.x * D0 * e,
		y: n.y + o.y * D0 * e
	}));
}, "besideThePath"), W0 = /* @__PURE__ */ i((e, t) => {
	let n = [...b0.map(e), ...b0.flatMap((t) => U0(e, t))], r, i = -1e400;
	for (let e of n) {
		if (!e || !Number.isFinite(e.x) || !Number.isFinite(e.y)) continue;
		let n = H0(e, t);
		if (n >= C0) return e;
		n > i && (r = e, i = n);
	}
	return r;
}, "chooseBadgePosition"), G0 = /* @__PURE__ */ i((e, t) => ({
	...e,
	halfWidth: t,
	halfHeight: t
}), "square"), K0 = /* @__PURE__ */ i((e) => {
	let t = A0.exec(e.getAttribute("transform") ?? "");
	return t ? {
		x: Number(t[1]),
		y: Number(t[2])
	} : {
		x: 0,
		y: 0
	};
}, "translationOf"), q0 = /* @__PURE__ */ i((e) => {
	let t = {
		x: 0,
		y: 0
	};
	for (let n = e; n && n.localName !== "svg"; n = n.parentElement) {
		let { x: e, y: r } = K0(n);
		t.x += e, t.y += r;
	}
	return t;
}, "offsetInSvg"), J0 = /* @__PURE__ */ i((e, t) => {
	if (!A0.test(e.getAttribute("transform") ?? "")) return;
	let n = q0(e), r = n.x - t.x, i = n.y - t.y, a = e.getBBox?.();
	if (a) return {
		x: r + a.x + a.width / 2,
		y: i + a.y + a.height / 2,
		halfWidth: a.width / 2,
		halfHeight: a.height / 2
	};
}, "boxedObstacle"), Y0 = /* @__PURE__ */ i((e) => {
	try {
		let t = JSON.parse(atob(e.getAttribute("data-points") ?? ""));
		return Array.isArray(t) ? t : [];
	} catch {
		return [];
	}
}, "readPoints"), X0 = /* @__PURE__ */ i((e, t) => {
	let n = Math.hypot(e.x - t.x, e.y - t.y);
	if (n === 0) return G0(e, T0);
	let r = {
		x: (e.x - t.x) / n,
		y: (e.y - t.y) / n
	}, i = T0 / 2;
	return {
		x: e.x - r.x * i,
		y: e.y - r.y * i,
		halfWidth: Math.abs(r.x) * i + Math.abs(r.y) * E0,
		halfHeight: Math.abs(r.y) * i + Math.abs(r.x) * E0
	};
}, "arrowheadObstacle"), Z0 = /* @__PURE__ */ i((e, t) => {
	let n = e.getAttribute(t);
	return !!n && n !== "none";
}, "hasMarker"), Q0 = /* @__PURE__ */ i((e, t) => {
	let n = Y0(e).filter((e) => Number.isFinite(e?.x) && Number.isFinite(e?.y));
	if (n.length === 0) return [];
	let r = q0(e), a = /* @__PURE__ */ i((e) => ({
		x: e.x + r.x - t.x,
		y: e.y + r.y - t.y
	}), "toSvg"), o = n.length - 1, s = [];
	return Z0(e, "marker-start") && s.push(X0(a(n[0]), a(n[Math.min(1, o)]))), Z0(e, "marker-end") && s.push(X0(a(n[o]), a(n[Math.max(o - 1, 0)]))), s;
}, "arrowheadObstacles"), $0 = /* @__PURE__ */ i((e) => {
	let t = {
		x: 0,
		y: 0
	}, n = [...e?.querySelectorAll(".edgeLabel, .node") ?? []].map((e) => J0(e, t)).filter((e) => e !== void 0), r = [...e?.querySelectorAll("path[data-edge=\"true\"]") ?? []].flatMap((e) => Q0(e, t));
	return [...n, ...r];
}, "collectBadgeObstacles"), ev = /* @__PURE__ */ i((e, t) => {
	if (!e.label || t.length === 0) return [];
	let { x: n, y: r } = md.calcLabelPosition(t);
	return [{
		x: n,
		y: r,
		halfWidth: (e.width ?? 0) / 2,
		halfHeight: (e.height ?? 0) / 2
	}];
}, "edgeLabelObstacles"), tv = /* @__PURE__ */ i((e) => {
	let t = e / 255;
	return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
}, "linearChannel"), nv = /* @__PURE__ */ i((e) => {
	try {
		let [t, n, r] = [
			"r",
			"g",
			"b"
		].map((t) => tv(T(e, t)));
		return .2126 * t + .7152 * n + .0722 * r;
	} catch {
		return;
	}
}, "relativeLuminance"), rv = /* @__PURE__ */ i((e, t) => {
	let n = nv(e), r = nv(t);
	return n === void 0 || r === void 0 ? 0 : (Math.max(n, r) + .05) / (Math.min(n, r) + .05);
}, "contrastRatio"), iv = /* @__PURE__ */ i((e, t) => {
	let n = [
		...t.filter((e) => !!e),
		"#ffffff",
		"#000000"
	].map((t) => ({
		color: t,
		ratio: rv(e, t)
	}));
	return (n.find(({ ratio: e }) => e >= k0) ?? n.reduce((e, t) => t.ratio > e.ratio ? t : e)).color;
}, "pickBadgeTextColor"), av = /* @__PURE__ */ i((e) => {
	let t = e?.replace(/^stroke:\s*/, "").trim();
	return t === "" ? void 0 : t;
}, "bareColor"), ov = /* @__PURE__ */ i((e, t, n, r = $0(e.node()?.closest("svg"))) => {
	if (!y0(t) || !t.showStepNumber) return;
	let i = q0(e.node()), a = r.map((e) => ({
		...e,
		x: e.x - i.x,
		y: e.y - i.y
	})), o = W0(V0(n.points, n.pathNode), [...a, ...ev(t, n.points)]);
	if (!o) return;
	let s = av(n.color) ?? w0, c = e.append("g").attr("class", "edge-step-badge").attr("transform", `translate(${o.x},${o.y})`).attr("pointer-events", "none").attr("data-step", t.step);
	return c.append("circle").attr("r", x0).attr("fill", s), c.append("text").attr("text-anchor", "middle").attr("dominant-baseline", "central").attr("font-size", S0).attr("fill", iv(s, n.textColors ?? [])).text(String(t.step)), G0({
		x: o.x + i.x,
		y: o.y + i.y
	}, x0);
}, "insertEdgeStepBadge"), sv = /* @__PURE__ */ i((e, t, n) => {
	e.append("animateTransform").attr("attributeName", "transform").attr("type", "scale").attr("values", "1;1").attr("dur", `${n}s`).attr("begin", `${t}.begin`).attr("fill", "remove");
}, "showWhileStepPlays"), cv = /* @__PURE__ */ i((e, t, n, r, i) => {
	if (!y0(t) || !n) return;
	let { begin: a, dur: o, gap: s } = P0(t.step, t.stepCount ?? t.step, v0(t.stepDuration)), c = F0(`${r}-${t.id}-step`), l = `${I0(n)}scale(0)`, u = i?.replace(/^stroke:\s*/, "");
	sv(e.append("path").attr("class", "edge-step-highlight").attr("aria-hidden", "true").attr("d", n).attr("fill", "none").attr("stroke", u ?? "currentColor").attr("stroke-width", j0).attr("stroke-linecap", "round").attr("stroke-opacity", M0).attr("pointer-events", "none").attr("transform", l).attr("data-step", t.step), c, o);
	let d = e.append("circle").attr("class", "edge-step-dot").attr("r", N0).attr("aria-hidden", "true").attr("transform", l).attr("data-step", t.step);
	u && d.attr("fill", u).attr("stroke", "none"), d.append("animateMotion").attr("id", c).attr("path", n).attr("dur", `${o}s`).attr("begin", `${a}s;${c}.end+${s}s`).attr("fill", "remove"), sv(d, c, o), z0(e, r);
}, "insertEdgeStepDot"), lv = /* @__PURE__ */ new WeakMap(), uv = /* @__PURE__ */ i((e) => {
	let t = e.querySelector(":scope > g.edge-step-badges");
	if (t) return t;
	let n = e.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "g");
	return n.setAttribute("class", "edge-step-badges"), e.appendChild(n);
}, "badgeLayer"), dv = /* @__PURE__ */ i((e) => {
	let t = e ? lv.get(e) : void 0;
	if (!e || !t) return;
	lv.delete(e);
	let n = $0(e);
	for (let { elem: e, edge: r, options: i } of t) {
		let t = e.node()?.parentElement;
		if (!t) continue;
		let a = ov(V(uv(t)), r, i, n);
		a && n.push(a);
	}
}, "placeQueuedStepBadges"), fv = /* @__PURE__ */ i((e, t, n, r, i) => {
	cv(e, t, n, r, i.color);
	let a = e.node(), o = a?.ownerSVGElement ?? a;
	o && y0(t) && t.showStepNumber && lv.set(o, [...lv.get(o) ?? [], {
		elem: e,
		edge: t,
		options: i
	}]);
}, "insertEdgeStepMarks"), pv = /* @__PURE__ */ i((e, t, n, r, i, a = !1, o) => {
	t.arrowTypeStart && gv(e, "start", t.arrowTypeStart, n, r, i, a, o), t.arrowTypeEnd && gv(e, "end", t.arrowTypeEnd, n, r, i, a, o);
}, "addEdgeMarkers"), mv = {
	arrow_cross: {
		type: "cross",
		fill: !1
	},
	arrow_point: {
		type: "point",
		fill: !0
	},
	arrow_barb: {
		type: "barb",
		fill: !0
	},
	arrow_barb_neo: {
		type: "barb",
		fill: !0
	},
	arrow_circle: {
		type: "circle",
		fill: !1
	},
	arrow_open_head: {
		type: "openArrow",
		fill: !1
	},
	arrow_hollow_circle: {
		type: "hollowCircle",
		fill: !1
	},
	arrow_hierarchy: {
		type: "hierarchy",
		fill: !1
	},
	aggregation: {
		type: "aggregation",
		fill: !1
	},
	extension: {
		type: "extension",
		fill: !1
	},
	composition: {
		type: "composition",
		fill: !0
	},
	dependency: {
		type: "dependency",
		fill: !0
	},
	lollipop: {
		type: "lollipop",
		fill: !1
	},
	only_one: {
		type: "onlyOne",
		fill: !1
	},
	zero_or_one: {
		type: "zeroOrOne",
		fill: !1
	},
	one_or_more: {
		type: "oneOrMore",
		fill: !1
	},
	zero_or_more: {
		type: "zeroOrMore",
		fill: !1
	},
	requirement_arrow: {
		type: "requirement_arrow",
		fill: !1
	},
	requirement_contains: {
		type: "requirement_contains",
		fill: !1
	}
}, hv = [
	"cross",
	"point",
	"circle",
	"lollipop",
	"aggregation",
	"extension",
	"composition",
	"dependency",
	"barb"
], gv = /* @__PURE__ */ i((e, t, n, r, i, a, o = !1, s) => {
	if (!n || n === "none") return;
	let c = mv[n], u = c && hv.includes(c.type);
	if (!c) {
		l.warn(`Unknown arrow type: ${n}`);
		return;
	}
	let d = `${i}_${a}-${c.type}${t === "start" ? "Start" : "End"}${o && u ? "-margin" : ""}`;
	if (s && s.trim() !== "") {
		let n = `${d}_${s.replace(/[^\dA-Za-z]/g, "_")}`;
		if (!document.getElementById(n)) {
			let e = document.getElementById(d);
			if (e) {
				let t = e.cloneNode(!0);
				t.id = n, t.querySelectorAll("path, circle, line").forEach((e) => {
					e.setAttribute("stroke", s), c.fill && e.setAttribute("fill", s);
				}), e.parentNode?.appendChild(t);
			}
		}
		e.attr(`marker-${t}`, `url(${r}#${n})`);
	} else e.attr(`marker-${t}`, `url(${r}#${d})`);
}, "addEdgeMarker"), _v = /* @__PURE__ */ i((e) => typeof e == "string" ? e : B()?.flowchart?.curve, "resolveEdgeCurveType"), vv = /* @__PURE__ */ new Map(), yv = /* @__PURE__ */ new Map(), bv = /* @__PURE__ */ i(() => {
	vv.clear(), yv.clear();
}, "clear"), xv = /* @__PURE__ */ i((e) => !!(e.label || e.startLabelLeft || e.startLabelRight || e.endLabelLeft || e.endLabelRight), "hasEdgeLabel"), Sv = /* @__PURE__ */ i((e) => e ? typeof e == "string" ? e : e.reduce((e, t) => e + ";" + t, "") : "", "getLabelStyles"), Cv = /* @__PURE__ */ i(async (e, t) => {
	let n = B(), r = St(n), { labelStyles: i } = W(t);
	t.labelStyle = i;
	let a = e.insert("g").attr("class", "edgeLabel"), o = a.insert("g").attr("class", "label").attr("data-id", t.id), s = t.labelType === "markdown", c = await Op(e, t.label, {
		style: Sv(t.labelStyle),
		useHtmlLabels: r,
		addSvgBackground: !0,
		isNode: !1,
		markdown: s,
		width: void 0
	}, n);
	o.node().appendChild(c), l.info("abc82", t, t.labelType);
	let u, d;
	if (r) {
		let e = c.children[0], t = V(c);
		u = await fp.measure(() => e.getBoundingClientRect()), d = u, t.attr("width", u.width), t.attr("height", u.height);
	} else {
		let e = V(c).select("text").node();
		await fp.measure(() => {
			u = c.getBBox(), d = e && typeof e.getBBox == "function" ? e.getBBox() : u;
		});
	}
	o.attr("transform", f0(d, r)), vv.set(t.id, a), t.width = u.width, t.height = u.height;
	let f;
	if (t.startLabelLeft) {
		let n = e.insert("g").attr("class", "edgeTerminals"), i = n.insert("g").attr("class", "inner"), a = await bh(i, t.startLabelLeft, Sv(t.labelStyle) || "", !1, !1);
		f = a;
		let o = a.getBBox();
		if (r) {
			let e = a.children[0], t = V(a);
			o = e.getBoundingClientRect(), t.attr("width", o.width), t.attr("height", o.height);
		}
		i.attr("transform", f0(o, r)), yv.get(t.id) || yv.set(t.id, {}), yv.get(t.id).startLeft = n, Tv(f, t.startLabelLeft, o), wv(t, "startLeft", o);
	}
	if (t.startLabelRight) {
		let n = e.insert("g").attr("class", "edgeTerminals"), i = n.insert("g").attr("class", "inner"), a = await bh(i, t.startLabelRight, Sv(t.labelStyle) || "", !1, !1);
		f = a;
		let o = a.getBBox();
		if (r) {
			let e = a.children[0], t = V(a);
			o = e.getBoundingClientRect(), t.attr("width", o.width), t.attr("height", o.height);
		}
		i.attr("transform", f0(o, r)), yv.get(t.id) || yv.set(t.id, {}), yv.get(t.id).startRight = n, Tv(f, t.startLabelRight, o), wv(t, "startRight", o);
	}
	if (t.endLabelLeft) {
		let n = e.insert("g").attr("class", "edgeTerminals"), i = n.insert("g").attr("class", "inner"), a = await bh(i, t.endLabelLeft, Sv(t.labelStyle) || "", !1, !1);
		f = a;
		let o = a.getBBox();
		if (r) {
			let e = a.children[0], t = V(a);
			o = e.getBoundingClientRect(), t.attr("width", o.width), t.attr("height", o.height);
		}
		i.attr("transform", f0(o, r)), yv.get(t.id) || yv.set(t.id, {}), yv.get(t.id).endLeft = n, Tv(f, t.endLabelLeft, o), wv(t, "endLeft", o);
	}
	if (t.endLabelRight) {
		let n = e.insert("g").attr("class", "edgeTerminals"), i = n.insert("g").attr("class", "inner"), a = await bh(i, t.endLabelRight, Sv(t.labelStyle) || "", !1, !1);
		f = a;
		let o = a.getBBox();
		if (r) {
			let e = a.children[0], t = V(a);
			o = e.getBoundingClientRect(), t.attr("width", o.width), t.attr("height", o.height);
		}
		i.attr("transform", f0(o, r)), yv.get(t.id) || yv.set(t.id, {}), yv.get(t.id).endRight = n, Tv(f, t.endLabelRight, o), wv(t, "endRight", o);
	}
	return c;
}, "insertEdgeLabel");
function wv(e, t, n) {
	e.terminalLabelSizes ??= {}, e.terminalLabelSizes[t] = {
		width: n.width,
		height: n.height
	};
}
i(wv, "recordTerminalLabelSize");
function Tv(e, t, n) {
	St(B()) && e && (e.style.width = Math.max(t.length * 9, n.width) + "px", e.style.height = n.height + "px");
}
i(Tv, "setTerminalWidth");
var Ev = /* @__PURE__ */ i((e, t) => {
	let n = e.x, r = e.y;
	if (t?.updatedPath) {
		let i = md.calcLabelPosition(t.updatedPath);
		if (t.originalPath) {
			let a = md.calcLabelPosition(t.originalPath);
			n = e.x + (i.x - a.x), r = e.y + (i.y - a.y);
		} else n = i.x, r = i.y;
	}
	return {
		x: n,
		y: r
	};
}, "resolveEdgeLabelPosition"), Dv = /* @__PURE__ */ i((e, t) => {
	l.debug("Moving label abc88 ", e.id, e.label, vv.get(e.id), t);
	let { subGraphTitleTotalMargin: n } = o0(B());
	if (e.label) {
		let r = vv.get(e.id), { x: i, y: a } = Ev(e, t);
		l.debug("Moving label " + e.label + " from (", e.x, ",", e.y, ") to (", i, ",", a, ") abc88"), r.attr("transform", `translate(${i}, ${a + n / 2})`);
	}
	let r = t.updatedPath ? t.updatedPath : t.originalPath;
	if (e.startLabelLeft) {
		let t = yv.get(e.id).startLeft, n = e.x, i = e.y;
		if (r) {
			let t = md.calcTerminalLabelPosition(e.arrowTypeStart ? 10 : 0, "start_left", r);
			n = t.x, i = t.y;
		}
		t.attr("transform", `translate(${n}, ${i})`);
	}
	if (e.startLabelRight) {
		let t = yv.get(e.id).startRight, n = e.x, i = e.y;
		if (r) {
			let t = md.calcTerminalLabelPosition(e.arrowTypeStart ? 10 : 0, "start_right", r);
			n = t.x, i = t.y;
		}
		t.attr("transform", `translate(${n}, ${i})`);
	}
	if (e.endLabelLeft) {
		let t = yv.get(e.id).endLeft, n = e.x, i = e.y;
		if (r) {
			let t = md.calcTerminalLabelPosition(e.arrowTypeEnd ? 10 : 0, "end_left", r);
			n = t.x, i = t.y;
		}
		t.attr("transform", `translate(${n}, ${i})`);
	}
	if (e.endLabelRight) {
		let t = yv.get(e.id).endRight, n = e.x, i = e.y;
		if (r) {
			let t = md.calcTerminalLabelPosition(e.arrowTypeEnd ? 10 : 0, "end_right", r);
			n = t.x, i = t.y;
		}
		t.attr("transform", `translate(${n}, ${i})`);
	}
}, "positionEdgeLabel"), Ov = .5, kv = /* @__PURE__ */ i((e, t) => Math.abs(e.x - t.x) < Ov, "sharesColumn"), Av = /* @__PURE__ */ i((e, t) => Math.abs(e.y - t.y) < Ov, "sharesRow"), jv = /* @__PURE__ */ i((e, t) => kv(e, t) && Av(e, t), "coincides");
function Mv(e, t, n) {
	return kv(e, t) && !Av(e, t) ? kv(n, t) : Av(e, t) && !kv(e, t) ? Av(n, t) : kv(n, t) || Av(n, t);
}
i(Mv, "keepsArrivalAxis");
function Nv(e, t, n) {
	return jv(e, t) ? {
		heading: t,
		from: n
	} : {
		heading: e,
		from: t
	};
}
i(Nv, "arrivalSegment");
function Pv({ heading: e, from: t }, n, r) {
	return (e.x - t.x) * (r.x - n.x) + (e.y - t.y) * (r.y - n.y) < 0;
}
i(Pv, "runsAgainstHeading");
function Fv({ heading: e, from: t }, n, r) {
	return Av(e, t) && !kv(e, t) ? {
		x: r.x,
		y: n.y
	} : kv(e, t) && !Av(e, t) ? {
		x: n.x,
		y: r.y
	} : r;
}
i(Fv, "snapToArrivalAxis");
function Iv(e, t, n, r) {
	if ((kv(e, t) || Av(e, t)) && !Mv(e, t, r)) return e;
	let i = Nv(e, t, n);
	return Pv(i, t, r) ? t : Fv(i, t, r);
}
i(Iv, "dockFinalPoint");
function Lv(e) {
	let t = Object.hasOwn(p0, e) ? p0[e] : 0;
	return Number.isFinite(t) ? t : 0;
}
i(Lv, "markerPullBack");
function Rv({ originalLast: e, lastInner: t, newLast: n, minLength: r }) {
	let i = !jv(e, t), a = Math.hypot(n.x - t.x, n.y - t.y);
	return a >= Math.max(Ov, r) ? n : i && a >= Ov ? e : void 0;
}
i(Rv, "finalDockPoint");
var zv = /* @__PURE__ */ i((e, t) => {
	if (!e?.isLabelEdge || !e?.id?.endsWith("-to-label") || !Array.isArray(t) || t.length !== 2) return t;
	let [n, r] = t, i = Math.abs(r.x - n.x), a = Math.abs(r.y - n.y);
	return i < .001 || a < .001 ? t : a >= i ? [
		n,
		{
			x: n.x,
			y: r.y
		},
		r
	] : [
		n,
		{
			x: r.x,
			y: n.y
		},
		r
	];
}, "orthogonalizeToLabelClippedPoints"), Bv = /* @__PURE__ */ i((e, t) => {
	let n = e.x, r = e.y, i = Math.abs(t.x - n), a = Math.abs(t.y - r), o = e.width / 2, s = e.height / 2;
	return i >= o || a >= s;
}, "outsideNode"), Vv = /* @__PURE__ */ i((e, t, n) => {
	l.debug(`intersection calc abc89:
  outsidePoint: ${JSON.stringify(t)}
  insidePoint : ${JSON.stringify(n)}
  node        : x:${e.x} y:${e.y} w:${e.width} h:${e.height}`);
	let r = e.x, i = e.y, a = Math.abs(r - n.x), o = e.width / 2, s = n.x < t.x ? o - a : o + a, c = e.height / 2, u = Math.abs(t.y - n.y), d = Math.abs(t.x - n.x);
	if (Math.abs(i - t.y) * o > Math.abs(r - t.x) * c) {
		let e = n.y < t.y ? t.y - c - i : i - c - t.y;
		s = d * e / u;
		let r = {
			x: n.x < t.x ? n.x + s : n.x - d + s,
			y: n.y < t.y ? n.y + u - e : n.y - u + e
		};
		return s === 0 && (r.x = t.x, r.y = t.y), d === 0 && (r.x = t.x), u === 0 && (r.y = t.y), l.debug(`abc89 top/bottom calc, Q ${u}, q ${e}, R ${d}, r ${s}`, r), r;
	}
	{
		s = n.x < t.x ? t.x - o - r : r - o - t.x;
		let e = u * s / d, i = n.x < t.x ? n.x + d - s : n.x - d + s, a = n.y < t.y ? n.y + e : n.y - e;
		return l.debug(`sides calc abc89, Q ${u}, q ${e}, R ${d}, r ${s}`, {
			_x: i,
			_y: a
		}), s === 0 && (i = t.x, a = t.y), d === 0 && (i = t.x), u === 0 && (a = t.y), {
			x: i,
			y: a
		};
	}
}, "intersection"), Hv = /* @__PURE__ */ i((e, t) => {
	l.warn("abc88 cutPathAtIntersect", e, t);
	let n = [], r = e[0], i = !1;
	return e.forEach((e) => {
		if (l.info("abc88 checking point", e, t), !Bv(t, e) && !i) {
			let a = Vv(t, r, e);
			l.debug("abc88 inside", e, r, a), l.debug("abc88 intersection", a, t);
			let o = !1;
			n.forEach((e) => {
				o ||= e.x === a.x && e.y === a.y;
			}), n.some((e) => e.x === a.x && e.y === a.y) ? l.warn("abc88 no intersect", a, n) : n.push(a), i = !0;
		} else l.warn("abc88 outside", e, r), r = e, i || n.push(e);
	}), l.debug("returning points", n), n;
}, "cutPathAtIntersect");
function Uv(e) {
	let t = [], n = [];
	for (let r = 1; r < e.length - 1; r++) {
		let i = e[r - 1], a = e[r], o = e[r + 1];
		(i.x === a.x && a.y === o.y && Math.abs(a.x - o.x) > 5 && Math.abs(a.y - i.y) > 5 || i.y === a.y && a.x === o.x && Math.abs(a.x - i.x) > 5 && Math.abs(a.y - o.y) > 5) && (t.push(a), n.push(r));
	}
	return {
		cornerPoints: t,
		cornerPointPositions: n
	};
}
i(Uv, "extractCornerPoints");
var Wv = /* @__PURE__ */ i(function(e, t, n) {
	let r = t.x - e.x, i = t.y - e.y, a = n / Math.sqrt(r * r + i * i);
	return {
		x: t.x - a * r,
		y: t.y - a * i
	};
}, "findAdjacentPoint"), Gv = /* @__PURE__ */ i(function(e) {
	let { cornerPointPositions: t } = Uv(e), n = [];
	for (let r = 0; r < e.length; r++) if (t.includes(r)) {
		let t = e[r - 1], i = e[r + 1], a = e[r], o = Wv(t, a, 5), s = Wv(i, a, 5), c = s.x - o.x, u = s.y - o.y;
		n.push(o);
		let d = Math.sqrt(2) * 2, f = {
			x: a.x,
			y: a.y
		};
		Math.abs(i.x - t.x) > 10 && Math.abs(i.y - t.y) >= 10 ? (l.debug("Corner point fixing", Math.abs(i.x - t.x), Math.abs(i.y - t.y)), f = a.x === o.x ? {
			x: c < 0 ? o.x - 5 + d : o.x + 5 - d,
			y: u < 0 ? o.y - d : o.y + d
		} : {
			x: c < 0 ? o.x - d : o.x + d,
			y: u < 0 ? o.y - 5 + d : o.y + 5 - d
		}) : l.debug("Corner point skipping fixing", Math.abs(i.x - t.x), Math.abs(i.y - t.y)), n.push(f, s);
	} else n.push(e[r]);
	return n;
}, "fixCorners"), Kv = /* @__PURE__ */ i((e, t, n) => {
	let r = e - t - n, i = Math.floor(r / 4);
	return `0 ${t} ${Array(Number.isFinite(i) ? Math.max(0, i) : 0).fill("2 2").join(" ")} ${n}`;
}, "generateDashArray"), qv = /* @__PURE__ */ i(function(e, t, n, r, i, a, o, s = !1, c = void 0) {
	if (!o) throw Error(`insertEdge: missing diagramId for edge "${t.id}" \u2014 edge IDs require a diagram prefix for uniqueness`);
	let { handDrawnSeed: u, layout: d } = B(), f = c ?? d, p = t.points, m = !1, h = i;
	var g = a;
	let _ = [];
	for (let e in t.cssCompiledStyles) Pp(e) || _.push(t.cssCompiledStyles[e]);
	if (f === "swimlane") {
		if (!s && g.intersect && h.intersect && Array.isArray(p) && p.length >= 2) {
			if (p.length === 2) {
				let [e, t] = p;
				p = kv(e, t) || Av(e, t) ? [h.intersect(e), g.intersect(t)] : [h.intersect(t), g.intersect(e)];
			} else {
				let e = p.slice(1, -1), n = e[0], r = e[e.length - 1], i = h.intersect(n), a = p[p.length - 1], o = g.intersect(r), s = Rv({
					originalLast: a,
					lastInner: r,
					newLast: Iv(a, r, e.at(-2) ?? p[0], o),
					minLength: Lv(t.arrowTypeEnd)
				}), c = Math.abs(i.x - n.x) < Ov && Math.abs(i.y - n.y) < Ov ? [] : [i], l = s ? [s] : [];
				p = [
					...c,
					...e,
					...l
				];
			}
		}
		p = zv(t, p);
	} else g.intersect && h.intersect && !s && (p = p.slice(1, t.points.length - 1), p.unshift(h.intersect(p[0])), p.push(g.intersect(p[p.length - 1])));
	let v = btoa(JSON.stringify(p));
	t.toCluster && (l.info("to cluster abc88", n.get(t.toCluster)), p = Hv(t.points, n.get(t.toCluster).node), m = !0), t.fromCluster && (l.debug("from cluster abc88", n.get(t.fromCluster), JSON.stringify(p, null, 2)), p = Hv(p.reverse(), n.get(t.fromCluster).node).reverse(), m = !0);
	let y = p.filter((e) => !Number.isNaN(e.y)), b = _v(t.curve);
	b !== "rounded" && (y = Gv(y));
	let x = Qs;
	switch (b) {
		case "linear":
			x = Qs;
			break;
		case "basis":
			x = cc;
			break;
		case "cardinal":
			x = _c;
			break;
		case "bumpX":
			x = rc;
			break;
		case "bumpY":
			x = ic;
			break;
		case "catmullRom":
			x = wc;
			break;
		case "monotoneX":
			x = Rc;
			break;
		case "monotoneY":
			x = zc;
			break;
		case "natural":
			x = Hc;
			break;
		case "step":
			x = Wc;
			break;
		case "stepAfter":
			x = Kc;
			break;
		case "stepBefore":
			x = Gc;
			break;
		case "rounded":
			x = Qs;
			break;
		default: x = cc;
	}
	let { x: S, y: C } = g0(t), w = tc().x(S).y(C).curve(x), T;
	switch (t.thickness) {
		case "normal":
			T = "edge-thickness-normal";
			break;
		case "thick":
			T = "edge-thickness-thick";
			break;
		case "invisible":
			T = "edge-thickness-invisible";
			break;
		default: T = "edge-thickness-normal";
	}
	switch (t.pattern) {
		case "solid":
			T += " edge-pattern-solid";
			break;
		case "dotted":
			T += " edge-pattern-dotted";
			break;
		case "dashed":
			T += " edge-pattern-dashed";
			break;
		default: T += " edge-pattern-solid";
	}
	let E, D = b === "rounded" ? Jv(Xv(y, t), 5) : w(y), O = Array.isArray(t.style) ? t.style : [t.style], k = O.find((e) => e?.startsWith("stroke:")), A = "";
	t.animate && (A = "edge-animation-fast"), t.animation && (A = "edge-animation-" + t.animation);
	let j = !1;
	if (t.look === "handDrawn") {
		let n = q.svg(e);
		Object.assign([], y);
		let r = n.path(D, {
			roughness: .3,
			seed: u
		});
		T += " transition", E = V(r).select("path").attr("id", `${o}-${t.id}`).attr("class", " " + T + (t.classes ? " " + t.classes : "") + (A ? " " + A : "")).attr("style", O ? O.reduce((e, t) => e + ";" + t, "") : "");
		let i = E.attr("d");
		E.attr("d", i), e.node().appendChild(E.node());
	} else {
		let n = _.join(";"), r = O ? O.reduce((e, t) => e + t + ";", "") : "", i = (n ? n + ";" + r + ";" : r) + ";" + (O ? O.reduce((e, t) => e + ";" + t, "") : "");
		E = e.append("path").attr("d", D).attr("id", `${o}-${t.id}`).attr("class", " " + T + (t.classes ? " " + t.classes : "") + (A ? " " + A : "")).attr("style", i), k = i.match(/stroke:([^;]+)/)?.[1], j = t.animate === !0 || !!t.animation || n.includes("animation");
		let a = E.node(), s = typeof a.getTotalLength == "function" ? a.getTotalLength() : 0, c = m0[t.arrowTypeStart] || 0, l = m0[t.arrowTypeEnd] || 0;
		if (t.look === "neo" && !j) {
			let e = `stroke-dasharray: ${t.pattern === "dotted" || t.pattern === "dashed" ? Kv(s, c, l) : `0 ${c} ${s - c - l} ${l}`}; stroke-dashoffset: 0;`;
			E.attr("style", e + E.attr("style"));
		}
	}
	if (E.attr("data-edge", !0), E.attr("data-et", "edge"), E.attr("data-id", t.id), E.attr("data-points", v), E.attr("data-look", vd(t.look)), t.step !== void 0) {
		let { themeVariables: n } = B(), r = k ?? n?.lineColor;
		fv(e, t, D, o, {
			points: y,
			pathNode: E.node(),
			color: r,
			textColors: [n?.background, n?.primaryTextColor]
		});
	}
	t.showPoints && y.forEach((t) => {
		e.append("circle").style("stroke", "red").style("fill", "red").attr("r", 1).attr("cx", t.x).attr("cy", t.y);
	});
	let M = "";
	(B().flowchart.arrowMarkerAbsolute || B().state.arrowMarkerAbsolute) && (M = window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.search, M = M.replace(/\(/g, "\\(").replace(/\)/g, "\\)")), l.info("arrowTypeStart", t.arrowTypeStart), l.info("arrowTypeEnd", t.arrowTypeEnd);
	let ee = !j && t?.look === "neo";
	pv(E, t, M, o, r, ee, k);
	let N = Math.floor(p.length / 2), P = p[N];
	md.isLabelCoordinateInPath(P, E.attr("d")) || (m = !0);
	let F = {};
	return m && (F.updatedPath = p), F.originalPath = t.points, F;
}, "insertEdge");
function Jv(e, t) {
	if (e.length < 2) return "";
	let n = "", r = e.length, i = 1e-5;
	for (let a = 0; a < r; a++) {
		let o = e[a], s = e[a - 1], c = e[a + 1];
		if (a === 0) n += `M${o.x},${o.y}`;
		else if (a === r - 1) n += `L${o.x},${o.y}`;
		else {
			let e = o.x - s.x, r = o.y - s.y, a = c.x - o.x, l = c.y - o.y, u = Math.hypot(e, r), d = Math.hypot(a, l);
			if (u < i || d < i) {
				n += `L${o.x},${o.y}`;
				continue;
			}
			let f = e / u, p = r / u, m = a / d, h = l / d, g = f * m + p * h, _ = Math.acos(Math.max(-1, Math.min(1, g)));
			if (_ < i || Math.abs(Math.PI - _) < i) {
				n += `L${o.x},${o.y}`;
				continue;
			}
			let v = Math.min(t / Math.sin(_ / 2), u / 2, d / 2), y = o.x - f * v, b = o.y - p * v, x = o.x + m * v, S = o.y + h * v;
			n += `L${y},${b}`, n += `Q${o.x},${o.y} ${x},${S}`;
		}
	}
	return n;
}
i(Jv, "generateRoundedPath");
function Yv(e, t) {
	if (!e || !t) return {
		angle: 0,
		deltaX: 0,
		deltaY: 0
	};
	let n = t.x - e.x, r = t.y - e.y;
	return {
		angle: Math.atan2(r, n),
		deltaX: n,
		deltaY: r
	};
}
i(Yv, "calculateDeltaAndAngle");
function Xv(e, t) {
	let n = e.map((e) => ({ ...e }));
	if (e.length >= 2 && p0[t.arrowTypeStart]) {
		let r = p0[t.arrowTypeStart], i = e[0], { angle: a } = Yv(i, e[1]), o = r * Math.cos(a), s = r * Math.sin(a);
		n[0].x = i.x + o, n[0].y = i.y + s;
	}
	let r = e.length;
	if (r >= 2 && p0[t.arrowTypeEnd]) {
		let i = p0[t.arrowTypeEnd], a = e[r - 1], { angle: o } = Yv(e[r - 2], a), s = i * Math.cos(o), c = i * Math.sin(o);
		n[r - 1].x = a.x - s, n[r - 1].y = a.y - c;
	}
	return n;
}
i(Xv, "applyMarkerOffsetsToPoints");
var Zv = /* @__PURE__ */ i((e, t, n, r) => {
	t.forEach((t) => {
		Qv[t](e, n, r);
	});
}, "insertMarkers"), Qv = {
	extension: /* @__PURE__ */ i((e, t, n) => {
		l.trace("Making markers for ", n), e.append("defs").append("marker").attr("id", n + "_" + t + "-extensionStart").attr("class", "marker extension " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 1,7 L18,13 V 1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-extensionEnd").attr("class", "marker extension " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 1,1 V 13 L18,7 Z"), e.append("marker").attr("id", n + "_" + t + "-extensionStart-margin").attr("class", "marker extension " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").attr("viewBox", "0 0 20 14").append("polygon").attr("points", "10,7 18,13 18,1").style("stroke-width", 2).style("stroke-dasharray", "0"), e.append("defs").append("marker").attr("id", n + "_" + t + "-extensionEnd-margin").attr("class", "marker extension " + t).attr("refX", 9).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").attr("viewBox", "0 0 20 14").append("polygon").attr("points", "10,1 10,13 18,7").style("stroke-width", 2).style("stroke-dasharray", "0");
	}, "extension"),
	composition: /* @__PURE__ */ i((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-compositionStart").attr("class", "marker composition " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-compositionEnd").attr("class", "marker composition " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-compositionStart-margin").attr("class", "marker composition " + t).attr("refX", 15).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("viewBox", "0 0 15 15").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-compositionEnd-margin").attr("class", "marker composition " + t).attr("refX", 3.5).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("d", "M 18,7 L9,13 L1,7 L9,1 Z");
	}, "composition"),
	aggregation: /* @__PURE__ */ i((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-aggregationStart").attr("class", "marker aggregation " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-aggregationEnd").attr("class", "marker aggregation " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-aggregationStart-margin").attr("class", "marker aggregation " + t).attr("refX", 15).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 2).attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-aggregationEnd-margin").attr("class", "marker aggregation " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 2).attr("d", "M 18,7 L9,13 L1,7 L9,1 Z");
	}, "aggregation"),
	dependency: /* @__PURE__ */ i((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-dependencyStart").attr("class", "marker dependency " + t).attr("refX", 6).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 5,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-dependencyEnd").attr("class", "marker dependency " + t).attr("refX", 13).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L14,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-dependencyStart-margin").attr("class", "marker dependency " + t).attr("refX", 4).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("d", "M 5,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-dependencyEnd-margin").attr("class", "marker dependency " + t).attr("refX", 16).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("d", "M 18,7 L9,13 L14,7 L9,1 Z");
	}, "dependency"),
	lollipop: /* @__PURE__ */ i((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-lollipopStart").attr("class", "marker lollipop " + t).attr("refX", 13).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6), e.append("defs").append("marker").attr("id", n + "_" + t + "-lollipopEnd").attr("class", "marker lollipop " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6), e.append("defs").append("marker").attr("id", n + "_" + t + "-lollipopStart-margin").attr("class", "marker lollipop " + t).attr("refX", 13).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6).attr("stroke-width", 2), e.append("defs").append("marker").attr("id", n + "_" + t + "-lollipopEnd-margin").attr("class", "marker lollipop " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6).attr("stroke-width", 2);
	}, "lollipop"),
	point: /* @__PURE__ */ i((e, t, n) => {
		e.append("marker").attr("id", n + "_" + t + "-pointEnd").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", 5).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 8).attr("markerHeight", 8).attr("orient", "auto").append("path").attr("d", "M 0 0 L 10 5 L 0 10 z").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-pointStart").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", 4.5).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 8).attr("markerHeight", 8).attr("orient", "auto").append("path").attr("d", "M 0 5 L 10 10 L 10 0 z").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-pointEnd-margin").attr("class", "marker " + t).attr("viewBox", "0 0 11.5 14").attr("refX", 11.5).attr("refY", 7).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 10.5).attr("markerHeight", 14).attr("orient", "auto").append("path").attr("d", "M 0 0 L 11.5 7 L 0 14 z").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-pointStart-margin").attr("class", "marker " + t).attr("viewBox", "0 0 11.5 14").attr("refX", 1).attr("refY", 7).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11.5).attr("markerHeight", 14).attr("orient", "auto").append("polygon").attr("points", "0,7 11.5,14 11.5,0").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0");
	}, "point"),
	circle: /* @__PURE__ */ i((e, t, n) => {
		e.append("marker").attr("id", n + "_" + t + "-circleEnd").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", 11).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-circleStart").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", -1).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-circleEnd-margin").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refY", 5).attr("refX", 12.25).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 14).attr("markerHeight", 14).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-circleStart-margin").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", -2).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 14).attr("markerHeight", 14).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0");
	}, "circle"),
	cross: /* @__PURE__ */ i((e, t, n) => {
		e.append("marker").attr("id", n + "_" + t + "-crossEnd").attr("class", "marker cross " + t).attr("viewBox", "0 0 11 11").attr("refX", 12).attr("refY", 5.2).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("path").attr("d", "M 1,1 l 9,9 M 10,1 l -9,9").attr("class", "arrowMarkerPath").style("stroke-width", 2).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-crossStart").attr("class", "marker cross " + t).attr("viewBox", "0 0 11 11").attr("refX", -1).attr("refY", 5.2).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("path").attr("d", "M 1,1 l 9,9 M 10,1 l -9,9").attr("class", "arrowMarkerPath").style("stroke-width", 2).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-crossEnd-margin").attr("class", "marker cross " + t).attr("viewBox", "0 0 15 15").attr("refX", 17.7).attr("refY", 7.5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 12).attr("orient", "auto").append("path").attr("d", "M 1,1 L 14,14 M 1,14 L 14,1").attr("class", "arrowMarkerPath").style("stroke-width", 2.5), e.append("marker").attr("id", n + "_" + t + "-crossStart-margin").attr("class", "marker cross " + t).attr("viewBox", "0 0 15 15").attr("refX", -3.5).attr("refY", 7.5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 12).attr("orient", "auto").append("path").attr("d", "M 1,1 L 14,14 M 1,14 L 14,1").attr("class", "arrowMarkerPath").style("stroke-width", 2.5).style("stroke-dasharray", "1,0");
	}, "cross"),
	barb: /* @__PURE__ */ i((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-barbEnd").attr("refX", 19).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 14).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto").append("path").attr("d", "M 19,7 L9,13 L14,7 L9,1 Z");
	}, "barb"),
	barbNeo: /* @__PURE__ */ i((e, t, n) => {
		let { themeVariables: r } = z(), { transitionColor: i } = r;
		e.append("defs").append("marker").attr("id", n + "_" + t + "-barbEnd").attr("refX", 19).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 14).attr("markerUnits", "strokeWidth").attr("orient", "auto").append("path").attr("d", "M 19,7 L11,14 L13,7 L11,0 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-barbEnd-margin").attr("refX", 17).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 14).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto").append("path").attr("d", "M 19,7 L11,14 L13,7 L11,0 Z").attr("fill", `${i}`);
	}, "barbNeo"),
	hierarchy: /* @__PURE__ */ i((e, t, n) => {
		e.append("marker").attr("id", n + "_" + t + "-hierarchyEnd").attr("class", "marker hierarchy " + t).attr("viewBox", "0 0 12 10").attr("refX", 10).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 10).attr("orient", "auto").append("path").attr("d", "M 0 0 L 6 5 L 0 10 M 4 0 L 10 5 L 4 10").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0").style("fill", "none"), e.append("marker").attr("id", n + "_" + t + "-hierarchyStart").attr("class", "marker hierarchy " + t).attr("viewBox", "0 0 12 10").attr("refX", 2).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 10).attr("orient", "auto").append("path").attr("d", "M 12 0 L 6 5 L 12 10 M 8 0 L 2 5 L 8 10").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0").style("fill", "none");
	}, "hierarchy"),
	only_one: /* @__PURE__ */ i((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-onlyOneStart").attr("class", "marker onlyOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").append("path").attr("d", "M9,0 L9,18 M15,0 L15,18"), e.append("defs").append("marker").attr("id", n + "_" + t + "-onlyOneEnd").attr("class", "marker onlyOne " + t).attr("refX", 18).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").append("path").attr("d", "M3,0 L3,18 M9,0 L9,18");
	}, "only_one"),
	zero_or_one: /* @__PURE__ */ i((e, t, n) => {
		let r = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrOneStart").attr("class", "marker zeroOrOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("orient", "auto");
		r.append("circle").attr("fill", "white").attr("cx", 21).attr("cy", 9).attr("r", 6), r.append("path").attr("d", "M9,0 L9,18");
		let i = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrOneEnd").attr("class", "marker zeroOrOne " + t).attr("refX", 30).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("orient", "auto");
		i.append("circle").attr("fill", "white").attr("cx", 9).attr("cy", 9).attr("r", 6), i.append("path").attr("d", "M21,0 L21,18");
	}, "zero_or_one"),
	one_or_more: /* @__PURE__ */ i((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-oneOrMoreStart").attr("class", "marker oneOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("orient", "auto").append("path").attr("d", "M0,18 Q 18,0 36,18 Q 18,36 0,18 M42,9 L42,27"), e.append("defs").append("marker").attr("id", n + "_" + t + "-oneOrMoreEnd").attr("class", "marker oneOrMore " + t).attr("refX", 27).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("orient", "auto").append("path").attr("d", "M3,9 L3,27 M9,18 Q27,0 45,18 Q27,36 9,18");
	}, "one_or_more"),
	zero_or_more: /* @__PURE__ */ i((e, t, n) => {
		let r = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrMoreStart").attr("class", "marker zeroOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("orient", "auto");
		r.append("circle").attr("fill", "white").attr("cx", 48).attr("cy", 18).attr("r", 6), r.append("path").attr("d", "M0,18 Q18,0 36,18 Q18,36 0,18");
		let i = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrMoreEnd").attr("class", "marker zeroOrMore " + t).attr("refX", 39).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("orient", "auto");
		i.append("circle").attr("fill", "white").attr("cx", 9).attr("cy", 18).attr("r", 6), i.append("path").attr("d", "M21,18 Q39,0 57,18 Q39,36 21,18");
	}, "zero_or_more"),
	only_one_neo: /* @__PURE__ */ i((e, t, n) => {
		let { themeVariables: r } = z(), { strokeWidth: i } = r;
		e.append("defs").append("marker").attr("id", n + "_" + t + "-onlyOneStart").attr("class", "marker onlyOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M9,0 L9,18 M15,0 L15,18").attr("stroke-width", `${i}`), e.append("defs").append("marker").attr("id", n + "_" + t + "-onlyOneEnd").attr("class", "marker onlyOne " + t).attr("refX", 18).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M3,0 L3,18 M9,0 L9,18").attr("stroke-width", `${i}`);
	}, "only_one_neo"),
	zero_or_one_neo: /* @__PURE__ */ i((e, t, n) => {
		let { themeVariables: r } = z(), { strokeWidth: i, mainBkg: a } = r, o = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrOneStart").attr("class", "marker zeroOrOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse");
		o.append("circle").attr("fill", a ?? "white").attr("cx", 21).attr("cy", 9).attr("stroke-width", `${i}`).attr("r", 6), o.append("path").attr("d", "M9,0 L9,18").attr("stroke-width", `${i}`);
		let s = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrOneEnd").attr("class", "marker zeroOrOne " + t).attr("refX", 30).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto");
		s.append("circle").attr("fill", a ?? "white").attr("cx", 9).attr("cy", 9).attr("stroke-width", `${i}`).attr("r", 6), s.append("path").attr("d", "M21,0 L21,18").attr("stroke-width", `${i}`);
	}, "zero_or_one_neo"),
	one_or_more_neo: /* @__PURE__ */ i((e, t, n) => {
		let { themeVariables: r } = z(), { strokeWidth: i } = r;
		e.append("defs").append("marker").attr("id", n + "_" + t + "-oneOrMoreStart").attr("class", "marker oneOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M0,18 Q 18,0 36,18 Q 18,36 0,18 M42,9 L42,27").attr("stroke-width", `${i}`), e.append("defs").append("marker").attr("id", n + "_" + t + "-oneOrMoreEnd").attr("class", "marker oneOrMore " + t).attr("refX", 27).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto").append("path").attr("d", "M3,9 L3,27 M9,18 Q27,0 45,18 Q27,36 9,18").attr("stroke-width", `${i}`);
	}, "one_or_more_neo"),
	zero_or_more_neo: /* @__PURE__ */ i((e, t, n) => {
		let { themeVariables: r } = z(), { strokeWidth: i, mainBkg: a } = r, o = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrMoreStart").attr("class", "marker zeroOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto");
		o.append("circle").attr("fill", a ?? "white").attr("cx", 45.5).attr("cy", 18).attr("r", 6).attr("stroke-width", `${i}`), o.append("path").attr("d", "M0,18 Q18,0 36,18 Q18,36 0,18").attr("stroke-width", `${i}`);
		let s = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrMoreEnd").attr("class", "marker zeroOrMore " + t).attr("refX", 39).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse");
		s.append("circle").attr("fill", a ?? "white").attr("cx", 11).attr("cy", 18).attr("r", 6).attr("stroke-width", `${i}`), s.append("path").attr("d", "M21,18 Q39,0 57,18 Q39,36 21,18").attr("stroke-width", `${i}`);
	}, "zero_or_more_neo"),
	requirement_arrow: /* @__PURE__ */ i((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-requirement_arrowEnd").attr("refX", 20).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").append("path").attr("d", "M0,0\n      L20,10\n      M20,10\n      L0,20");
	}, "requirement_arrow"),
	requirement_contains: /* @__PURE__ */ i((e, t, n) => {
		let r = e.append("defs").append("marker").attr("id", n + "_" + t + "-requirement_containsStart").attr("refX", 0).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").append("g");
		r.append("circle").attr("cx", 10).attr("cy", 10).attr("r", 9).attr("fill", "none"), r.append("line").attr("x1", 1).attr("x2", 19).attr("y1", 10).attr("y2", 10), r.append("line").attr("y1", 1).attr("y2", 19).attr("x1", 10).attr("x2", 10);
	}, "requirement_contains"),
	requirement_arrow_neo: /* @__PURE__ */ i((e, t, n) => {
		let { themeVariables: r } = z(), { strokeWidth: i } = r;
		e.append("defs").append("marker").attr("id", n + "_" + t + "-requirement_arrowEnd").attr("refX", 20).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").attr("stroke-width", `${i}`).attr("viewBox", "0 0 25 20").append("path").attr("d", "M0,0\n      L20,10\n      M20,10\n      L0,20").attr("stroke-linejoin", "miter");
	}, "requirement_arrow_neo"),
	requirement_contains_neo: /* @__PURE__ */ i((e, t, n) => {
		let { themeVariables: r } = z(), { strokeWidth: i } = r, a = e.append("defs").append("marker").attr("id", n + "_" + t + "-requirement_containsStart").attr("refX", 0).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("g");
		a.append("circle").attr("cx", 10).attr("cy", 10).attr("r", 9).attr("fill", "none"), a.append("line").attr("x1", 1).attr("x2", 19).attr("y1", 10).attr("y2", 10), a.append("line").attr("y1", 1).attr("y2", 19).attr("x1", 10).attr("x2", 10), a.selectAll("*").attr("stroke-width", `${i}`);
	}, "requirement_contains_neo"),
	openArrow: /* @__PURE__ */ i((e, t, n) => {
		e.append("marker").attr("id", n + "_" + t + "-openArrowEnd").attr("class", "marker openArrow " + t).attr("viewBox", "0 0 12 12").attr("refX", 11).attr("refY", 6).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 12).attr("orient", "auto").append("path").attr("d", "M 1 1 L 11 6 L 1 11").attr("class", "arrowMarkerPath").style("stroke-width", 1.4).style("stroke-linecap", "round").style("stroke-linejoin", "round").style("stroke-dasharray", "1,0").style("fill", "none"), e.append("marker").attr("id", n + "_" + t + "-openArrowStart").attr("class", "marker openArrow " + t).attr("viewBox", "0 0 12 12").attr("refX", 1).attr("refY", 6).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 12).attr("orient", "auto").append("path").attr("d", "M 11 1 L 1 6 L 11 11").attr("class", "arrowMarkerPath").style("stroke-width", 1.4).style("stroke-linecap", "round").style("stroke-linejoin", "round").style("stroke-dasharray", "1,0").style("fill", "none");
	}, "openArrow"),
	hollowCircle: /* @__PURE__ */ i((e, t, n) => {
		e.append("marker").attr("id", n + "_" + t + "-hollowCircleStart").attr("class", "marker hollowCircle " + t).attr("viewBox", "0 0 10 10").attr("refX", 0).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 10).attr("markerHeight", 10).attr("orient", "auto").append("circle").attr("cx", 5).attr("cy", 5).attr("r", 3.6).attr("class", "arrowMarkerPath").style("stroke-width", 1.4).style("stroke-dasharray", "1,0").style("fill", "none"), e.append("marker").attr("id", n + "_" + t + "-hollowCircleEnd").attr("class", "marker hollowCircle " + t).attr("viewBox", "0 0 10 10").attr("refX", 10).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 10).attr("markerHeight", 10).attr("orient", "auto").append("circle").attr("cx", 5).attr("cy", 5).attr("r", 3.6).attr("class", "arrowMarkerPath").style("stroke-width", 1.4).style("stroke-dasharray", "1,0").style("fill", "none");
	}, "hollowCircle")
}, $v = Zv, ey = /* @__PURE__ */ i(async (e, t, { variant: n = "swimlane" } = {}) => {
	let r = n === "pool", i = r ? "pool swimlane" : "swimlane", a = r ? "pool-label swimlane-label" : "swimlane-label", o = r ? "pool-title swimlane-title" : "swimlane-title", s = r ? "pool-body swimlane-body" : "swimlane-body", c = B(), { theme: u, themeVariables: d, handDrawnSeed: f } = c, { clusterBkg: p, clusterBorder: m, borderColorArray: h } = d, g = m, { labelStyles: _, nodeStyles: v, borderStyles: y, backgroundStyles: b } = W(t), x = e.insert("g").attr("class", "cluster " + i + " " + (t.cssClasses || "")).attr("id", t.domId ?? t.id).attr("data-id", t.id).attr("data-et", "cluster").attr("data-look", t.look);
	Gp(x, t.colorIndex, u, h);
	let S = $e(c.flowchart.htmlLabels), C = t.direction === "LR", w = x.insert("g").attr("class", "cluster-label " + a), T = await Op(w, t.label, {
		style: t.labelStyle,
		useHtmlLabels: S,
		isNode: !0,
		width: t.width
	}), E = T.getBBox();
	if (S) {
		let e = T.children[0], t = V(T);
		E = e.getBoundingClientRect(), t.attr("width", E.width), t.attr("height", E.height);
	}
	let D = t.padding ?? 0, O = t.width <= E.width + D ? E.width + D : t.width;
	t.diff = t.width <= E.width + D ? (O - t.width) / 2 - D : -D;
	let k = t.height, A = t.y - k / 2, j = t.y + k / 2, M = t.x - O / 2, ee = t.swimlaneContentTop === void 0 ? A + k / 3 : t.swimlaneContentTop, N = C ? 4 : 0, P = E.height + 2 * N, F, te;
	if (C) {
		let e = Math.max(P, E.height + 2 * N), n = M + e, r = Math.max(0, O - e);
		if (t.look === "handDrawn") {
			let i = q.svg(x), a = G(t, {
				roughness: .7,
				fill: p,
				stroke: g,
				seed: f
			}), c = G(t, {
				roughness: .7,
				fill: "none",
				stroke: g,
				seed: f
			}), l = i.rectangle(M, A, e, k, a);
			F = x.insert(() => l, ":first-child").attr("class", o);
			let u = i.rectangle(n, A, r, k, c);
			te = x.insert(() => u, ":first-child").attr("class", s), F.select("path:nth-child(2)").attr("style", y.join(";")), F.select("path").attr("style", b.join(";").replace("fill", "stroke"));
		} else F = x.insert("rect", ":first-child"), te = x.insert("rect", ":first-child"), F.attr("class", o).attr("style", v).attr("x", M).attr("y", A).attr("width", e).attr("height", k).attr("fill", p).attr("stroke", g), te.attr("class", s).attr("style", v).attr("x", n).attr("y", A).attr("width", r).attr("height", k).attr("fill", "none").attr("stroke", g);
		let i = M + e / 2, a = t.y;
		w.attr("transform", `translate(${i}, ${a}) rotate(-90) translate(${-E.width / 2}, ${-E.height / 2})`);
	} else {
		let e = Math.max(0, ee - A), n = Math.min(P, e), r = A + n, i = Math.max(0, j - r), a = t.x - O / 2;
		if (t.look === "handDrawn") {
			let e = q.svg(x), c = G(t, {
				roughness: .7,
				fill: p,
				stroke: g,
				fillWeight: 3,
				seed: f
			}), l = G(t, {
				roughness: .7,
				fill: "none",
				stroke: g,
				seed: f
			}), u = e.rectangle(a, A, O, n, c);
			F = x.insert(() => u, ":first-child").attr("class", o);
			let d = e.rectangle(a, r, O, i, l);
			te = x.insert(() => d, ":first-child").attr("class", s), F.select("path:nth-child(2)").attr("style", y.join(";")), F.select("path").attr("style", b.join(";").replace("fill", "stroke"));
		} else F = x.insert("rect", ":first-child"), te = x.insert("rect", ":first-child"), F.attr("class", o).attr("style", v).attr("x", a).attr("y", A).attr("width", O).attr("height", n).attr("fill", p).attr("stroke", g), te.attr("class", s).attr("style", v).attr("x", a).attr("y", r).attr("width", O).attr("height", i).attr("fill", "none").attr("stroke", g);
		let c = t.x - E.width / 2, l = A + (n - E.height) / 2;
		w.attr("transform", `translate(${c}, ${l})`);
	}
	if (l.trace("Swimlane data ", t, JSON.stringify(t)), _) {
		let e = w.select("span");
		e && e.attr("style", _);
	}
	return t.offsetX = 0, t.width = O, t.height = k, t.offsetY = E.height - D / 2, t.intersect = function(e) {
		return ch(t, e);
	}, {
		cluster: x,
		labelBBox: E
	};
}, "swimlane"), ty = /* @__PURE__ */ i(async (e, t) => {
	l.info("Creating subgraph rect for ", t.id, t);
	let n = B(), { theme: r, themeVariables: i, handDrawnSeed: a } = n, { clusterBkg: o, clusterBorder: s, borderColorArray: c } = i, { labelStyles: u, nodeStyles: d, borderStyles: f, backgroundStyles: p } = W(t), m = e.insert("g").attr("class", "cluster " + t.cssClasses).attr("id", t.domId).attr("data-look", t.look);
	Gp(m, t.colorIndex, r, c);
	let h = St(n), g = m.insert("g").attr("class", "cluster-label "), _;
	_ = t.labelType === "markdown" ? await Op(g, t.label, {
		style: t.labelStyle,
		useHtmlLabels: h,
		isNode: !0,
		width: t.width
	}) : await bh(g, t.label, t.labelStyle || "", !1, !0);
	let v = _.getBBox();
	if (St(n)) {
		let e = _.children[0], t = V(_);
		v = e.getBoundingClientRect(), t.attr("width", v.width), t.attr("height", v.height);
	}
	let y = t.width <= v.width + t.padding ? v.width + t.padding : t.width;
	t.diff = t.width <= v.width + t.padding ? (y - t.width) / 2 - t.padding : -t.padding;
	let b = t.height, x = t.x - y / 2, S = t.y - b / 2;
	l.trace("Data ", t, JSON.stringify(t));
	let C;
	if (t.look === "handDrawn") {
		let e = q.svg(m), n = G(t, {
			roughness: .7,
			fill: o,
			stroke: s,
			fillWeight: 3,
			seed: a
		}), r = e.path(yh(x, S, y, b, 0), n);
		C = m.insert(() => (l.debug("Rough node insert CXC", r), r), ":first-child"), C.select("path:nth-child(2)").attr("style", f.join(";")), C.select("path").attr("style", p.join(";").replace("fill", "stroke"));
	} else C = m.insert("rect", ":first-child"), C.attr("style", d).attr("rx", t.rx).attr("ry", t.ry).attr("x", x).attr("y", S).attr("width", y).attr("height", b);
	let { subGraphTitleTopMargin: w } = o0(n);
	if (g.attr("transform", `translate(${t.x - v.width / 2}, ${t.y - t.height / 2 + w})`), u) {
		let e = g.select("span");
		e && e.attr("style", u);
	}
	let T = C.node().getBBox();
	return t.offsetX = 0, t.width = T.width, t.height = T.height, t.offsetY = v.height - t.padding / 2, t.intersect = function(e) {
		return ch(t, e);
	}, {
		cluster: m,
		labelBBox: v
	};
}, "rect"), ny = /* @__PURE__ */ i((e, t) => {
	let n = e.insert("g").attr("class", "note-cluster").attr("id", t.domId), r = n.insert("rect", ":first-child"), i = 0 * t.padding, a = i / 2;
	r.attr("rx", t.rx).attr("ry", t.ry).attr("x", t.x - t.width / 2 - a).attr("y", t.y - t.height / 2 - a).attr("width", t.width + i).attr("height", t.height + i).attr("fill", "none");
	let o = r.node().getBBox();
	return t.width = o.width, t.height = o.height, t.intersect = function(e) {
		return ch(t, e);
	}, {
		cluster: n,
		labelBBox: {
			width: 0,
			height: 0
		}
	};
}, "noteGroup"), ry = /* @__PURE__ */ i(async (e, t) => {
	let n = B(), { theme: r, themeVariables: i, handDrawnSeed: a } = n, { altBackground: o, borderColorArray: s, compositeBackground: c, compositeTitleBackground: l, nodeBorder: u } = i, d = e.insert("g").attr("class", t.cssClasses).attr("id", t.domId).attr("data-id", t.id).attr("data-look", t.look);
	Gp(d, t.colorIndex, r, s);
	let f = d.insert("g", ":first-child"), p = d.insert("g").attr("class", "cluster-label"), m = d.append("rect"), h = await bh(p, t.label, t.labelStyle, void 0, !0), g = h.getBBox();
	if (St(n)) {
		let e = h.children[0], t = V(h);
		g = e.getBoundingClientRect(), t.attr("width", g.width), t.attr("height", g.height);
	}
	let _ = 0 * t.padding, v = _ / 2, y = (t.width <= g.width + t.padding ? g.width + t.padding : t.width) + _;
	t.diff = t.width <= g.width + t.padding ? (y - t.width) / 2 - t.padding : -t.padding;
	let b = t.height + _, x = t.height + _ - g.height - 6, S = t.x - y / 2, C = t.y - b / 2;
	t.width = y;
	let w = t.y - t.height / 2 - v + g.height + 2, T;
	if (t.look === "handDrawn") {
		let e = t.cssClasses.includes("statediagram-cluster-alt"), n = q.svg(d), r = t.rx || t.ry ? n.path(yh(S, C, y, b, 10), {
			roughness: .7,
			fill: l,
			fillStyle: "solid",
			stroke: u,
			seed: a
		}) : n.rectangle(S, C, y, b, { seed: a });
		T = d.insert(() => r, ":first-child");
		let i = n.rectangle(S, w, y, x, {
			fill: e ? o : c,
			fillStyle: e ? "hachure" : "solid",
			stroke: u,
			seed: a
		});
		T = d.insert(() => r, ":first-child"), m = d.insert(() => i), T.attr("class", "outer"), m.attr("class", "inner");
	} else T = f.insert("rect", ":first-child"), T.attr("class", "outer").attr("x", S).attr("y", C).attr("width", y).attr("height", b).attr("data-look", t.look), m.attr("class", "inner").attr("x", S).attr("y", w).attr("width", y).attr("height", x);
	return p.attr("transform", `translate(${t.x - g.width / 2}, ${C + 1 - (St(n) ? 0 : 3)})`), t.height = T.node().getBBox().height, t.offsetX = 0, t.offsetY = g.height - t.padding / 2, t.labelBBox = g, t.intersect = function(e) {
		return ch(t, e);
	}, {
		cluster: d,
		labelBBox: g
	};
}, "roundedWithTitle"), iy = /* @__PURE__ */ i(async (e, t) => {
	l.info("Creating subgraph rect for ", t.id, t);
	let n = B(), { themeVariables: r, handDrawnSeed: i } = n, { clusterBkg: a, clusterBorder: o } = r, { labelStyles: s, nodeStyles: c, borderStyles: u, backgroundStyles: d } = W(t), f = e.insert("g").attr("class", "cluster " + t.cssClasses).attr("id", t.domId).attr("data-look", t.look), p = St(n), m = f.insert("g").attr("class", "cluster-label "), h = await Op(m, t.label, {
		style: t.labelStyle,
		useHtmlLabels: p,
		isNode: !0,
		width: t.width
	}), g = h.getBBox();
	if (St(n)) {
		let e = h.children[0], t = V(h);
		g = e.getBoundingClientRect(), t.attr("width", g.width), t.attr("height", g.height);
	}
	let _ = t.width <= g.width + t.padding ? g.width + t.padding : t.width;
	t.diff = t.width <= g.width + t.padding ? (_ - t.width) / 2 - t.padding : -t.padding;
	let v = t.height, y = t.x - _ / 2, b = t.y - v / 2;
	l.trace("Data ", t, JSON.stringify(t));
	let x;
	if (t.look === "handDrawn") {
		let e = q.svg(f), n = G(t, {
			roughness: .7,
			fill: a,
			stroke: o,
			fillWeight: 4,
			seed: i
		}), r = e.path(yh(y, b, _, v, t.rx), n);
		x = f.insert(() => (l.debug("Rough node insert CXC", r), r), ":first-child"), x.select("path:nth-child(2)").attr("style", u.join(";")), x.select("path").attr("style", d.join(";").replace("fill", "stroke"));
	} else x = f.insert("rect", ":first-child"), x.attr("style", c).attr("rx", t.rx).attr("ry", t.ry).attr("x", y).attr("y", b).attr("width", _).attr("height", v);
	let { subGraphTitleTopMargin: S } = o0(n);
	if (m.attr("transform", `translate(${t.x - g.width / 2}, ${t.y - t.height / 2 + S})`), s) {
		let e = m.select("span");
		e && e.attr("style", s);
	}
	let C = x.node().getBBox();
	return t.offsetX = 0, t.width = C.width, t.height = C.height, t.offsetY = g.height - t.padding / 2, t.intersect = function(e) {
		return ch(t, e);
	}, {
		cluster: f,
		labelBBox: g
	};
}, "kanbanSection"), ay = /* @__PURE__ */ i((e, t) => {
	let { theme: n, themeVariables: r, handDrawnSeed: i } = B(), { altBackground: a, nodeBorder: o, borderColorArray: s } = r, c = e.insert("g").attr("class", t.cssClasses).attr("id", t.domId).attr("data-look", t.look);
	Gp(c, t.colorIndex, n, s);
	let l = c.insert("g", ":first-child"), u = 0 * t.padding, d = t.width + u;
	t.diff = -t.padding;
	let f = t.height + u, p = t.x - d / 2, m = t.y - f / 2;
	t.width = d;
	let h;
	if (t.look === "handDrawn") {
		let e = q.svg(c).rectangle(p, m, d, f, {
			fill: a ?? "#efefef",
			fillStyle: "solid",
			roughness: .5,
			strokeLineDash: [5],
			stroke: o,
			seed: i
		});
		h = c.insert(() => e, ":first-child").attr("class", "divider");
	} else {
		h = l.insert("rect", ":first-child");
		let e = "outer";
		e = (t.look, "divider"), h.attr("class", e).attr("x", p).attr("y", m).attr("width", d).attr("height", f).attr("data-look", t.look);
	}
	return t.height = h.node().getBBox().height, t.offsetX = 0, t.offsetY = 0, t.intersect = function(e) {
		return ch(t, e);
	}, {
		cluster: c,
		labelBBox: {}
	};
}, "divider"), oy = /* @__PURE__ */ i(async (e, t, n) => {
	l.info(`Creating ${n.cssClass} for `, t.id, t);
	let r = B(), { theme: i, themeVariables: a, handDrawnSeed: o } = r, { borderColorArray: s } = a, { labelStyles: c, borderStyles: u } = W(t), d = e.insert("g").attr("class", "cluster " + n.cssClass + " " + t.cssClasses).attr("id", t.domId ?? t.id).attr("data-look", t.look);
	Gp(d, t.colorIndex, i, s);
	let f = St(r), p = d.insert("g").attr("class", "cluster-label"), m = {
		width: 0,
		height: 0
	}, h = t.label?.trim();
	if (h) {
		let e;
		if (e = t.labelType === "markdown" ? await Op(p, t.label, {
			style: t.labelStyle,
			useHtmlLabels: f,
			isNode: !0,
			width: t.width
		}) : await bh(p, t.label, t.labelStyle || "", !1, !0), m = e.getBBox(), f) {
			let t = e.children[0], n = V(e);
			m = t.getBoundingClientRect(), n.attr("width", m.width), n.attr("height", m.height);
		}
	}
	let g = t.width <= m.width + t.padding ? m.width + t.padding : t.width;
	t.diff = t.width <= m.width + t.padding ? (g - t.width) / 2 - t.padding : -t.padding;
	let _ = t.height, v = t.x - g / 2, y = t.y - _ / 2, b;
	if (t.look === "handDrawn") {
		let e = q.svg(d), r = G(t, {
			roughness: n.roughness,
			fill: n.fill,
			stroke: n.stroke,
			strokeWidth: n.strokeWidth,
			seed: o,
			...n.fill === "none" ? { fillWeight: 0 } : { fillStyle: "solid" },
			...n.strokeDash ? { strokeLineDash: n.strokeDash } : {}
		}), i = e.path(yh(v, y, g, _, n.rx), r);
		b = d.insert(() => i, ":first-child"), b.select("path:nth-child(2)").attr("style", u.join(";"));
	} else b = d.insert("rect", ":first-child"), b.attr("rx", n.rx).attr("ry", n.rx).attr("x", v).attr("y", y).attr("width", g).attr("height", _).attr("fill", n.fill).attr("stroke", n.stroke).attr("stroke-width", n.strokeWidth + "px"), n.strokeDash && b.attr("stroke-dasharray", n.strokeDash.join(", "));
	if (h) {
		let { subGraphTitleTopMargin: e } = o0(r);
		if (p.attr("transform", `translate(${t.x - m.width / 2}, ${t.y - t.height / 2 + e})`), c) {
			let e = p.select("span");
			e && e.attr("style", c);
		}
	}
	let x = b.node().getBBox();
	return t.offsetX = 0, t.width = x.width, t.height = x.height, t.offsetY = m.height - t.padding / 2, t.intersect = function(e) {
		return ch(t, e);
	}, {
		cluster: d,
		labelBBox: m
	};
}, "createContainerGroup"), sy = /* @__PURE__ */ i(async (e, t) => {
	let { themeVariables: n } = B();
	return oy(e, t, {
		cssClass: "flow-cluster",
		rx: 10,
		fill: "none",
		stroke: n.flowContainerStroke || n.secondaryBorderColor,
		strokeWidth: .75,
		roughness: .7
	});
}, "flowGroup"), cy = /* @__PURE__ */ i((e, t) => {
	let n = e.boundaryType || "rect", r = n === "package" ? 20 : e.padding, i = n === "package" ? t.height + 10 : 0, a = Math.max(e.width, t.width + r), o = n === "package" ? Math.max(e.height, i + e.padding * 2) : e.height, s = e.x - a / 2, c = e.y - o / 2;
	return {
		boundaryType: n,
		width: a,
		height: o,
		x: s,
		y: c,
		bodyY: c + i,
		bodyHeight: o - i,
		tabHeight: i,
		tabWidth: n === "package" ? Math.min(a, Math.max(80, t.width + 20)) : 0
	};
}, "getUsecaseSystemBoundaryGeometry"), ly = {
	rect: ty,
	squareRect: ty,
	roundedWithTitle: ry,
	noteGroup: ny,
	divider: ay,
	kanbanSection: iy,
	flowGroup: sy,
	usecaseSystemBoundary: /* @__PURE__ */ i(async (e, t) => {
		l.info("Creating usecase system boundary for ", t.id, t);
		let n = B(), { theme: r, themeVariables: i, handDrawnSeed: a } = n, { clusterBkg: o, clusterBorder: s, borderColorArray: c } = i, { labelStyles: u, nodeStyles: d } = W(t), { stylesMap: f } = Mp(t), p = t.boundaryType || "rect", m = e.insert("g").attr("class", `cluster usecase-system-boundary usecase-system-boundary-${p} ${t.cssClasses}`).attr("id", typeof t.domId == "string" ? t.domId : t.id).attr("data-boundary-type", p).attr("data-look", t.look);
		Gp(m, t.colorIndex, r, c);
		let h = St(n), g = m.insert("g").attr("class", "cluster-label system-boundary-title"), _ = await Op(g, t.label, {
			style: u,
			useHtmlLabels: h,
			isNode: !0
		}), v = _.getBBox();
		if (h) {
			let e = _.children[0], t = V(_);
			v = e.getBoundingClientRect(), t.attr("width", v.width), t.attr("height", v.height);
		}
		let { width: y, height: b, x, y: S, bodyY: C, bodyHeight: w, tabHeight: T, tabWidth: E } = cy(t, v);
		t.diff = t.width <= v.width + t.padding ? (y - t.width) / 2 - t.padding : -t.padding;
		let D = G(t, {
			fill: f.get("fill") || o,
			stroke: f.get("stroke") || s,
			strokeWidth: f.get("stroke-width")?.replace("px", "") || 1,
			seed: a
		});
		if (t.look === "handDrawn") {
			let e = q.svg(m), t = e.rectangle(x, C, y, w, D);
			if (m.insert(() => t, ":first-child").attr("class", "boundary-body label-container"), p === "package") {
				let t = e.rectangle(x, S, E, T, D);
				m.insert(() => t, ":first-child").attr("class", "boundary-tab system-boundary-package-tab label-container");
			}
		} else m.insert("rect", ":first-child").attr("class", "boundary-body label-container").attr("style", d).attr("x", x).attr("y", C).attr("width", y).attr("height", w), p === "package" && m.insert("rect", ":first-child").attr("class", "boundary-tab system-boundary-package-tab label-container").attr("style", d).attr("x", x).attr("y", S).attr("width", E).attr("height", T);
		let { subGraphTitleTopMargin: O } = o0(n);
		return p === "package" ? g.attr("transform", `translate(${x + (E - v.width) / 2}, ${S + (T - v.height) / 2})`) : g.attr("transform", `translate(${t.x - v.width / 2}, ${S + O})`), u && (g.attr("style", u), g.select("span").attr("style", u)), t.offsetX = 0, t.width = y, t.height = b, t.offsetY = v.height - t.padding / 2, t.labelBBox = v, t.intersect = function(e) {
			return ch(t, e);
		}, {
			cluster: m,
			labelBBox: v
		};
	}, "usecaseSystemBoundary"),
	swimlane: ey,
	pool: /* @__PURE__ */ i((e, t) => ey(e, t, { variant: "pool" }), "pool")
}, uy = /* @__PURE__ */ new Set(["noteGroup", "divider"]), dy = /* @__PURE__ */ i((e) => !uy.has(e ?? "rect"), "clusterPaintsTitle"), fy = /* @__PURE__ */ new Map(), py = /* @__PURE__ */ i(async (e, t) => {
	let n = await ly[t.shape || "rect"](e, t);
	return fy.set(t.id, n), n;
}, "insertCluster"), my = /* @__PURE__ */ i(() => {
	fy = /* @__PURE__ */ new Map();
}, "clear"), hy = {
	common: Yt,
	getConfig: z,
	insertCluster: py,
	insertEdge: qv,
	insertEdgeLabel: Cv,
	insertMarkers: $v,
	insertNode: c0,
	interpolateToCurve: Ru,
	labelHelper: J,
	log: l,
	positionEdgeLabel: Dv
}, gy = [
	"elk.stress",
	"elk.force",
	"elk.mrtree",
	"elk.sporeOverlap",
	"elk.box",
	"elk.rectpacking"
], _y = /* @__PURE__ */ Object.create(null), vy = /* @__PURE__ */ i((e) => {
	for (let t of e) _y[t.name] = t;
}, "registerLayoutLoaders"), yy = /* @__PURE__ */ i(() => {
	let e = /* @__PURE__ */ i(async () => await import("./elk-XV6XMXQE-BtU0td3s.js"), "loader");
	return [{
		name: "elk",
		loader: e,
		algorithm: "elk.layered"
	}, ...gy.map((t) => ({
		name: t,
		loader: e,
		algorithm: t
	}))];
}, "elkLayoutLoaders");
(/* @__PURE__ */ i(() => {
	vy([
		{
			name: "dagre",
			loader: /* @__PURE__ */ i(async () => await import("./dagre-SPEB5RXH-C1QzdPdt.js"), "loader")
		},
		{
			name: "swimlane",
			loader: /* @__PURE__ */ i(async () => await import("./swimlanes-UMQ2AFYF-CjaVlnlX.js"), "loader")
		},
		{
			name: "cose-bilkent",
			loader: /* @__PURE__ */ i(async () => await import("./cose-bilkent-JH36ORCC-vWim5KnE.js"), "loader")
		},
		...yy()
	]);
}, "registerDefaultLayoutLoaders"))();
var by = /* @__PURE__ */ i(async (e, t) => {
	if (!Object.hasOwn(_y, e.layoutAlgorithm)) throw Error(`Unknown layout algorithm: ${e.layoutAlgorithm}`);
	if (e.diagramId) for (let t of e.nodes) {
		let n = t.domId || t.id;
		t.domId = `${e.diagramId}-${n}`;
	}
	let n = _y[e.layoutAlgorithm], r = await n.loader();
	kp(t, e.config);
	let i = await r.render(e, t, hy, { algorithm: n.algorithm });
	return dv(t.node()), i;
}, "render"), xy = "dagre", Sy = /* @__PURE__ */ i((e = "", { fallback: t = xy } = {}) => {
	if (Object.hasOwn(_y, e)) return e;
	for (let n of [t, xy]) if (Object.hasOwn(_y, n)) return l.warn(`Layout algorithm ${e} is not registered. Using ${n} as fallback.`), n;
	throw Error(`Neither layout algorithm ${e}, ${t}, nor ${xy} is registered.`);
}, "getRegisteredLayoutAlgorithm");
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-HPSUCWAI.mjs
function Cy(e) {
	return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
i(Cy, "getDefaultExportFromCjs");
var wy = {}, Ty = {}, Ey = {}, Dy;
function Oy() {
	if (Dy) return Ey;
	Dy = 1;
	function e(e) {
		return e == null;
	}
	i(e, "isNothing");
	function t(e) {
		return typeof e == "object" && !!e;
	}
	i(t, "isObject");
	function n(t) {
		return Array.isArray(t) ? t : e(t) ? [] : [t];
	}
	i(n, "toArray");
	function r(e, t) {
		if (t) {
			let n = Object.keys(t);
			for (let r = 0, i = n.length; r < i; r += 1) {
				let i = n[r];
				e[i] = t[i];
			}
		}
		return e;
	}
	i(r, "extend");
	function a(e, t) {
		let n = "";
		for (let r = 0; r < t; r += 1) n += e;
		return n;
	}
	i(a, "repeat");
	function o(e) {
		return e === 0 && 1 / e == -1e400;
	}
	return i(o, "isNegativeZero"), Ey.isNothing = e, Ey.isObject = t, Ey.toArray = n, Ey.repeat = a, Ey.isNegativeZero = o, Ey.extend = r, Ey;
}
i(Oy, "requireCommon");
var ky, Ay;
function jy() {
	if (Ay) return ky;
	Ay = 1;
	function e(e, t) {
		let n = "", r = e.reason || "(unknown reason)";
		return e.mark ? (e.mark.name && (n += "in \"" + e.mark.name + "\" "), n += "(" + (e.mark.line + 1) + ":" + (e.mark.column + 1) + ")", !t && e.mark.snippet && (n += "\n\n" + e.mark.snippet), r + " " + n) : r;
	}
	i(e, "formatError");
	function t(t, n) {
		Error.call(this), this.name = "YAMLException", this.reason = t, this.mark = n, this.message = e(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = (/* @__PURE__ */ Error()).stack || "";
	}
	return i(t, "YAMLException2"), t.prototype = Object.create(Error.prototype), t.prototype.constructor = t, t.prototype.toString = /* @__PURE__ */ i(function(t) {
		return this.name + ": " + e(this, t);
	}, "toString"), ky = t, ky;
}
i(jy, "requireException");
var My, Ny;
function Py() {
	if (Ny) return My;
	Ny = 1;
	let e = Oy();
	function t(e, t, n, r, i) {
		let a = "", o = "", s = Math.floor(i / 2) - 1;
		return r - t > s && (a = " ... ", t = r - s + a.length), n - r > s && (o = " ...", n = r + s - o.length), {
			str: a + e.slice(t, n).replace(/\t/g, "→") + o,
			pos: r - t + a.length
		};
	}
	i(t, "getLine");
	function n(t, n) {
		return e.repeat(" ", n - t.length) + t;
	}
	i(n, "padStart");
	function r(r, i) {
		if (i = Object.create(i || null), !r.buffer) return null;
		i.maxLength || (i.maxLength = 79), typeof i.indent != "number" && (i.indent = 1), typeof i.linesBefore != "number" && (i.linesBefore = 3), typeof i.linesAfter != "number" && (i.linesAfter = 2);
		let a = /\r?\n|\r|\0/g, o = [0], s = [], c, l = -1;
		for (; c = a.exec(r.buffer);) s.push(c.index), o.push(c.index + c[0].length), r.position <= c.index && l < 0 && (l = o.length - 2);
		l < 0 && (l = o.length - 1);
		let u = "", d = Math.min(r.line + i.linesAfter, s.length).toString().length, f = i.maxLength - (i.indent + d + 3);
		for (let a = 1; a <= i.linesBefore && !(l - a < 0); a++) {
			let c = t(r.buffer, o[l - a], s[l - a], r.position - (o[l] - o[l - a]), f);
			u = e.repeat(" ", i.indent) + n((r.line - a + 1).toString(), d) + " | " + c.str + "\n" + u;
		}
		let p = t(r.buffer, o[l], s[l], r.position, f);
		u += e.repeat(" ", i.indent) + n((r.line + 1).toString(), d) + " | " + p.str + "\n", u += e.repeat("-", i.indent + d + 3 + p.pos) + "^\n";
		for (let a = 1; a <= i.linesAfter && !(l + a >= s.length); a++) {
			let c = t(r.buffer, o[l + a], s[l + a], r.position - (o[l] - o[l + a]), f);
			u += e.repeat(" ", i.indent) + n((r.line + a + 1).toString(), d) + " | " + c.str + "\n";
		}
		return u.replace(/\n$/, "");
	}
	return i(r, "makeSnippet"), My = r, My;
}
i(Py, "requireSnippet");
var Fy, Iy;
function Ly() {
	if (Iy) return Fy;
	Iy = 1;
	let e = jy(), t = [
		"kind",
		"multi",
		"resolve",
		"construct",
		"instanceOf",
		"predicate",
		"represent",
		"representName",
		"defaultStyle",
		"styleAliases"
	], n = [
		"scalar",
		"sequence",
		"mapping"
	];
	function r(e) {
		let t = {};
		return e !== null && Object.keys(e).forEach(function(n) {
			e[n].forEach(function(e) {
				t[String(e)] = n;
			});
		}), t;
	}
	i(r, "compileStyleAliases");
	function a(i, a) {
		if (a ||= {}, Object.keys(a).forEach(function(n) {
			if (t.indexOf(n) === -1) throw new e("Unknown option \"" + n + "\" is met in definition of \"" + i + "\" YAML type.");
		}), this.options = a, this.tag = i, this.kind = a.kind || null, this.resolve = a.resolve || function() {
			return !0;
		}, this.construct = a.construct || function(e) {
			return e;
		}, this.instanceOf = a.instanceOf || null, this.predicate = a.predicate || null, this.represent = a.represent || null, this.representName = a.representName || null, this.defaultStyle = a.defaultStyle || null, this.multi = a.multi || !1, this.styleAliases = r(a.styleAliases || null), n.indexOf(this.kind) === -1) throw new e("Unknown kind \"" + this.kind + "\" is specified for \"" + i + "\" YAML type.");
	}
	return i(a, "Type2"), Fy = a, Fy;
}
i(Ly, "requireType");
var Ry, zy;
function By() {
	if (zy) return Ry;
	zy = 1;
	let e = jy(), t = Ly();
	function n(e, t) {
		let n = [];
		return e[t].forEach(function(e) {
			let t = n.length;
			n.forEach(function(n, r) {
				n.tag === e.tag && n.kind === e.kind && n.multi === e.multi && (t = r);
			}), n[t] = e;
		}), n;
	}
	i(n, "compileList");
	function r() {
		let e = {
			scalar: {},
			sequence: {},
			mapping: {},
			fallback: {},
			multi: {
				scalar: [],
				sequence: [],
				mapping: [],
				fallback: []
			}
		};
		function t(t) {
			t.multi ? (e.multi[t.kind].push(t), e.multi.fallback.push(t)) : e[t.kind][t.tag] = e.fallback[t.tag] = t;
		}
		i(t, "collectType");
		for (let e = 0, n = arguments.length; e < n; e += 1) arguments[e].forEach(t);
		return e;
	}
	i(r, "compileMap");
	function a(e) {
		return this.extend(e);
	}
	return i(a, "Schema2"), a.prototype.extend = /* @__PURE__ */ i(function(i) {
		let o = [], s = [];
		if (i instanceof t) s.push(i);
		else if (Array.isArray(i)) s = s.concat(i);
		else if (i && (Array.isArray(i.implicit) || Array.isArray(i.explicit))) i.implicit && (o = o.concat(i.implicit)), i.explicit && (s = s.concat(i.explicit));
		else throw new e("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
		o.forEach(function(n) {
			if (!(n instanceof t)) throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
			if (n.loadKind && n.loadKind !== "scalar") throw new e("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
			if (n.multi) throw new e("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
		}), s.forEach(function(n) {
			if (!(n instanceof t)) throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
		});
		let c = Object.create(a.prototype);
		return c.implicit = (this.implicit || []).concat(o), c.explicit = (this.explicit || []).concat(s), c.compiledImplicit = n(c, "implicit"), c.compiledExplicit = n(c, "explicit"), c.compiledTypeMap = r(c.compiledImplicit, c.compiledExplicit), c;
	}, "extend"), Ry = a, Ry;
}
i(By, "requireSchema");
var Vy, Hy;
function Uy() {
	return Hy || (Hy = 1, Vy = new (Ly())("tag:yaml.org,2002:str", {
		kind: "scalar",
		construct: /* @__PURE__ */ i(function(e) {
			return e === null ? "" : e;
		}, "construct")
	})), Vy;
}
i(Uy, "requireStr");
var Wy, Gy;
function Ky() {
	return Gy || (Gy = 1, Wy = new (Ly())("tag:yaml.org,2002:seq", {
		kind: "sequence",
		construct: /* @__PURE__ */ i(function(e) {
			return e === null ? [] : e;
		}, "construct")
	})), Wy;
}
i(Ky, "requireSeq");
var qy, Jy;
function Yy() {
	return Jy || (Jy = 1, qy = new (Ly())("tag:yaml.org,2002:map", {
		kind: "mapping",
		construct: /* @__PURE__ */ i(function(e) {
			return e === null ? {} : e;
		}, "construct")
	})), qy;
}
i(Yy, "requireMap");
var Xy, Zy;
function Qy() {
	return Zy || (Zy = 1, Xy = new (By())({ explicit: [
		Uy(),
		Ky(),
		Yy()
	] })), Xy;
}
i(Qy, "requireFailsafe");
var $y, e2;
function t2() {
	if (e2) return $y;
	e2 = 1;
	let e = Ly();
	function t(e) {
		if (e === null) return !0;
		let t = e.length;
		return t === 1 && e === "~" || t === 4 && (e === "null" || e === "Null" || e === "NULL");
	}
	i(t, "resolveYamlNull");
	function n() {
		return null;
	}
	i(n, "constructYamlNull");
	function r(e) {
		return e === null;
	}
	return i(r, "isNull"), $y = new e("tag:yaml.org,2002:null", {
		kind: "scalar",
		resolve: t,
		construct: n,
		predicate: r,
		represent: {
			canonical: /* @__PURE__ */ i(function() {
				return "~";
			}, "canonical"),
			lowercase: /* @__PURE__ */ i(function() {
				return "null";
			}, "lowercase"),
			uppercase: /* @__PURE__ */ i(function() {
				return "NULL";
			}, "uppercase"),
			camelcase: /* @__PURE__ */ i(function() {
				return "Null";
			}, "camelcase"),
			empty: /* @__PURE__ */ i(function() {
				return "";
			}, "empty")
		},
		defaultStyle: "lowercase"
	}), $y;
}
i(t2, "require_null");
var n2, r2;
function i2() {
	if (r2) return n2;
	r2 = 1;
	let e = Ly();
	function t(e) {
		if (e === null) return !1;
		let t = e.length;
		return t === 4 && (e === "true" || e === "True" || e === "TRUE") || t === 5 && (e === "false" || e === "False" || e === "FALSE");
	}
	i(t, "resolveYamlBoolean");
	function n(e) {
		return e === "true" || e === "True" || e === "TRUE";
	}
	i(n, "constructYamlBoolean");
	function r(e) {
		return Object.prototype.toString.call(e) === "[object Boolean]";
	}
	return i(r, "isBoolean"), n2 = new e("tag:yaml.org,2002:bool", {
		kind: "scalar",
		resolve: t,
		construct: n,
		predicate: r,
		represent: {
			lowercase: /* @__PURE__ */ i(function(e) {
				return e ? "true" : "false";
			}, "lowercase"),
			uppercase: /* @__PURE__ */ i(function(e) {
				return e ? "TRUE" : "FALSE";
			}, "uppercase"),
			camelcase: /* @__PURE__ */ i(function(e) {
				return e ? "True" : "False";
			}, "camelcase")
		},
		defaultStyle: "lowercase"
	}), n2;
}
i(i2, "requireBool");
var a2, o2;
function s2() {
	if (o2) return a2;
	o2 = 1;
	let e = Oy(), t = Ly();
	function n(e) {
		return e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102;
	}
	i(n, "isHexCode");
	function r(e) {
		return e >= 48 && e <= 55;
	}
	i(r, "isOctCode");
	function a(e) {
		return e >= 48 && e <= 57;
	}
	i(a, "isDecCode");
	function o(e) {
		if (e === null) return !1;
		let t = e.length, i = 0, o = !1;
		if (!t) return !1;
		let c = e[i];
		if ((c === "-" || c === "+") && (c = e[++i]), c === "0") {
			if (i + 1 === t) return !0;
			if (c = e[++i], c === "b") {
				for (i++; i < t; i++) {
					if (c = e[i], c !== "0" && c !== "1") return !1;
					o = !0;
				}
				return o && isFinite(s(e));
			}
			if (c === "x") {
				for (i++; i < t; i++) {
					if (!n(e.charCodeAt(i))) return !1;
					o = !0;
				}
				return o && isFinite(s(e));
			}
			if (c === "o") {
				for (i++; i < t; i++) {
					if (!r(e.charCodeAt(i))) return !1;
					o = !0;
				}
				return o && isFinite(s(e));
			}
		}
		for (; i < t; i++) {
			if (!a(e.charCodeAt(i))) return !1;
			o = !0;
		}
		return o ? isFinite(s(e)) : !1;
	}
	i(o, "resolveYamlInteger");
	function s(e) {
		let t = e, n = 1, r = t[0];
		if ((r === "-" || r === "+") && (r === "-" && (n = -1), t = t.slice(1), r = t[0]), t === "0") return 0;
		if (r === "0") {
			if (t[1] === "b") return n * parseInt(t.slice(2), 2);
			if (t[1] === "x") return n * parseInt(t.slice(2), 16);
			if (t[1] === "o") return n * parseInt(t.slice(2), 8);
		}
		return n * parseInt(t, 10);
	}
	i(s, "parseYamlInteger");
	function c(e) {
		return s(e);
	}
	i(c, "constructYamlInteger");
	function l(t) {
		return Object.prototype.toString.call(t) === "[object Number]" && t % 1 == 0 && !e.isNegativeZero(t);
	}
	return i(l, "isInteger"), a2 = new t("tag:yaml.org,2002:int", {
		kind: "scalar",
		resolve: o,
		construct: c,
		predicate: l,
		represent: {
			binary: /* @__PURE__ */ i(function(e) {
				return e >= 0 ? "0b" + e.toString(2) : "-0b" + e.toString(2).slice(1);
			}, "binary"),
			octal: /* @__PURE__ */ i(function(e) {
				return e >= 0 ? "0o" + e.toString(8) : "-0o" + e.toString(8).slice(1);
			}, "octal"),
			decimal: /* @__PURE__ */ i(function(e) {
				return e.toString(10);
			}, "decimal"),
			hexadecimal: /* @__PURE__ */ i(function(e) {
				return e >= 0 ? "0x" + e.toString(16).toUpperCase() : "-0x" + e.toString(16).toUpperCase().slice(1);
			}, "hexadecimal")
		},
		defaultStyle: "decimal",
		styleAliases: {
			binary: [2, "bin"],
			octal: [8, "oct"],
			decimal: [10, "dec"],
			hexadecimal: [16, "hex"]
		}
	}), a2;
}
i(s2, "requireInt");
var c2, l2;
function u2() {
	if (l2) return c2;
	l2 = 1;
	let e = Oy(), t = Ly(), n = /* @__PURE__ */ RegExp("^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), r = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
	function a(e) {
		return e === null || !n.test(e) ? !1 : isFinite(parseFloat(e, 10)) ? !0 : r.test(e);
	}
	i(a, "resolveYamlFloat");
	function o(e) {
		let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
		return "+-".indexOf(t[0]) >= 0 && (t = t.slice(1)), t === ".inf" ? n === 1 ? 1e400 : -1e400 : t === ".nan" ? NaN : n * parseFloat(t, 10);
	}
	i(o, "constructYamlFloat");
	let s = /^[-+]?[0-9]+e/;
	function c(t, n) {
		if (isNaN(t)) switch (n) {
			case "lowercase": return ".nan";
			case "uppercase": return ".NAN";
			case "camelcase": return ".NaN";
		}
		else if (t === 1e400) switch (n) {
			case "lowercase": return ".inf";
			case "uppercase": return ".INF";
			case "camelcase": return ".Inf";
		}
		else if (t === -1e400) switch (n) {
			case "lowercase": return "-.inf";
			case "uppercase": return "-.INF";
			case "camelcase": return "-.Inf";
		}
		else if (e.isNegativeZero(t)) return "-0.0";
		let r = t.toString(10);
		return s.test(r) ? r.replace("e", ".e") : r;
	}
	i(c, "representYamlFloat");
	function l(t) {
		return Object.prototype.toString.call(t) === "[object Number]" && (t % 1 != 0 || e.isNegativeZero(t));
	}
	return i(l, "isFloat"), c2 = new t("tag:yaml.org,2002:float", {
		kind: "scalar",
		resolve: a,
		construct: o,
		predicate: l,
		represent: c,
		defaultStyle: "lowercase"
	}), c2;
}
i(u2, "requireFloat");
var d2, f2;
function p2() {
	return f2 || (f2 = 1, d2 = Qy().extend({ implicit: [
		t2(),
		i2(),
		s2(),
		u2()
	] })), d2;
}
i(p2, "requireJson");
var m2, h2;
function g2() {
	return h2 || (h2 = 1, m2 = p2()), m2;
}
i(g2, "requireCore");
var _2, v2;
function y2() {
	if (v2) return _2;
	v2 = 1;
	let e = Ly(), t = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), n = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
	function r(e) {
		return e === null ? !1 : t.exec(e) !== null || n.exec(e) !== null;
	}
	i(r, "resolveYamlTimestamp");
	function a(e) {
		let r = 0, i = null, a = t.exec(e);
		if (a === null && (a = n.exec(e)), a === null) throw Error("Date resolve error");
		let o = +a[1], s = a[2] - 1, c = +a[3];
		if (!a[4]) return new Date(Date.UTC(o, s, c));
		let l = +a[4], u = +a[5], d = +a[6];
		if (a[7]) {
			for (r = a[7].slice(0, 3); r.length < 3;) r += "0";
			r = +r;
		}
		if (a[9]) {
			let e = +a[10], t = +(a[11] || 0);
			i = (e * 60 + t) * 6e4, a[9] === "-" && (i = -i);
		}
		let f = new Date(Date.UTC(o, s, c, l, u, d, r));
		return i && f.setTime(f.getTime() - i), f;
	}
	i(a, "constructYamlTimestamp");
	function o(e) {
		return e.toISOString();
	}
	return i(o, "representYamlTimestamp"), _2 = new e("tag:yaml.org,2002:timestamp", {
		kind: "scalar",
		resolve: r,
		construct: a,
		instanceOf: Date,
		represent: o
	}), _2;
}
i(y2, "requireTimestamp");
var b2, x2;
function S2() {
	if (x2) return b2;
	x2 = 1;
	let e = Ly();
	function t(e) {
		return e === "<<" || e === null;
	}
	return i(t, "resolveYamlMerge"), b2 = new e("tag:yaml.org,2002:merge", {
		kind: "scalar",
		resolve: t
	}), b2;
}
i(S2, "requireMerge");
var C2, w2;
function T2() {
	if (w2) return C2;
	w2 = 1;
	let e = Ly();
	function t(e) {
		if (e === null) return !1;
		let t = 0, n = e.length;
		for (let r = 0; r < n; r++) {
			let n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r".indexOf(e.charAt(r));
			if (!(n > 64)) {
				if (n < 0) return !1;
				t += 6;
			}
		}
		return t % 8 == 0;
	}
	i(t, "resolveYamlBinary");
	function n(e) {
		let t = e.replace(/[\r\n=]/g, ""), n = t.length, r = 0, i = [];
		for (let e = 0; e < n; e++) e % 4 == 0 && e && (i.push(r >> 16 & 255), i.push(r >> 8 & 255), i.push(r & 255)), r = r << 6 | "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r".indexOf(t.charAt(e));
		let a = n % 4 * 6;
		return a === 0 ? (i.push(r >> 16 & 255), i.push(r >> 8 & 255), i.push(r & 255)) : a === 18 ? (i.push(r >> 10 & 255), i.push(r >> 2 & 255)) : a === 12 && i.push(r >> 4 & 255), new Uint8Array(i);
	}
	i(n, "constructYamlBinary");
	function r(e) {
		let t = "", n = 0, r = e.length, i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r";
		for (let a = 0; a < r; a++) a % 3 == 0 && a && (t += i[n >> 18 & 63], t += i[n >> 12 & 63], t += i[n >> 6 & 63], t += i[n & 63]), n = (n << 8) + e[a];
		let a = r % 3;
		return a === 0 ? (t += i[n >> 18 & 63], t += i[n >> 12 & 63], t += i[n >> 6 & 63], t += i[n & 63]) : a === 2 ? (t += i[n >> 10 & 63], t += i[n >> 4 & 63], t += i[n << 2 & 63], t += i[64]) : a === 1 && (t += i[n >> 2 & 63], t += i[n << 4 & 63], t += i[64], t += i[64]), t;
	}
	i(r, "representYamlBinary");
	function a(e) {
		return Object.prototype.toString.call(e) === "[object Uint8Array]";
	}
	return i(a, "isBinary"), C2 = new e("tag:yaml.org,2002:binary", {
		kind: "scalar",
		resolve: t,
		construct: n,
		predicate: a,
		represent: r
	}), C2;
}
i(T2, "requireBinary");
var E2, D2;
function O2() {
	if (D2) return E2;
	D2 = 1;
	let e = Ly(), t = Object.prototype.hasOwnProperty, n = Object.prototype.toString;
	function r(e) {
		if (e === null) return !0;
		let r = {}, i = e;
		for (let e = 0, a = i.length; e < a; e += 1) {
			let a = i[e], o = !1;
			if (n.call(a) !== "[object Object]") return !1;
			let s;
			for (s in a) if (t.call(a, s)) {
				if (!o) o = !0;
				else return !1;
			}
			if (!o || t.call(r, s)) return !1;
			Object.defineProperty(r, s, { value: !0 });
		}
		return !0;
	}
	i(r, "resolveYamlOmap");
	function a(e) {
		return e === null ? [] : e;
	}
	return i(a, "constructYamlOmap"), E2 = new e("tag:yaml.org,2002:omap", {
		kind: "sequence",
		resolve: r,
		construct: a
	}), E2;
}
i(O2, "requireOmap");
var k2, A2;
function j2() {
	if (A2) return k2;
	A2 = 1;
	let e = Ly(), t = Object.prototype.toString;
	function n(e) {
		if (e === null) return !0;
		let n = e, r = Array(n.length);
		for (let e = 0, i = n.length; e < i; e += 1) {
			let i = n[e];
			if (t.call(i) !== "[object Object]") return !1;
			let a = Object.keys(i);
			if (a.length !== 1) return !1;
			r[e] = [a[0], i[a[0]]];
		}
		return !0;
	}
	i(n, "resolveYamlPairs");
	function r(e) {
		if (e === null) return [];
		let t = e, n = Array(t.length);
		for (let e = 0, r = t.length; e < r; e += 1) {
			let r = t[e], i = Object.keys(r);
			n[e] = [i[0], r[i[0]]];
		}
		return n;
	}
	return i(r, "constructYamlPairs"), k2 = new e("tag:yaml.org,2002:pairs", {
		kind: "sequence",
		resolve: n,
		construct: r
	}), k2;
}
i(j2, "requirePairs");
var M2, N2;
function P2() {
	if (N2) return M2;
	N2 = 1;
	let e = Ly(), t = Object.prototype.hasOwnProperty;
	function n(e) {
		if (e === null) return !0;
		let n = e;
		for (let e in n) if (t.call(n, e) && n[e] !== null) return !1;
		return !0;
	}
	i(n, "resolveYamlSet");
	function r(e) {
		return e === null ? {} : e;
	}
	return i(r, "constructYamlSet"), M2 = new e("tag:yaml.org,2002:set", {
		kind: "mapping",
		resolve: n,
		construct: r
	}), M2;
}
i(P2, "requireSet");
var F2, I2;
function L2() {
	return I2 || (I2 = 1, F2 = g2().extend({
		implicit: [y2(), S2()],
		explicit: [
			T2(),
			O2(),
			j2(),
			P2()
		]
	})), F2;
}
i(L2, "require_default");
var R2;
function z2() {
	if (R2) return Ty;
	R2 = 1;
	let e = Oy(), t = jy(), n = Py(), r = L2(), a = Object.prototype.hasOwnProperty, o = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, s = /[\x85\u2028\u2029]/, c = /[,\[\]{}]/, l = /^(?:!|!!|![0-9A-Za-z-]+!)$/, u = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
	function d(e) {
		return Object.prototype.toString.call(e);
	}
	i(d, "_class");
	function f(e) {
		return e === 10 || e === 13;
	}
	i(f, "isEol");
	function p(e) {
		return e === 9 || e === 32;
	}
	i(p, "isWhiteSpace");
	function m(e) {
		return e === 9 || e === 32 || e === 10 || e === 13;
	}
	i(m, "isWsOrEol");
	function h(e) {
		return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
	}
	i(h, "isFlowIndicator");
	function g(e) {
		if (e >= 48 && e <= 57) return e - 48;
		let t = e | 32;
		return t >= 97 && t <= 102 ? t - 97 + 10 : -1;
	}
	i(g, "fromHexCode");
	function _(e) {
		return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
	}
	i(_, "escapedHexLen");
	function v(e) {
		return e >= 48 && e <= 57 ? e - 48 : -1;
	}
	i(v, "fromDecimalCode");
	function y(e) {
		switch (e) {
			case 48: return "\0";
			case 97: return "\x07";
			case 98: return "\b";
			case 116:
			case 9: return "	";
			case 110: return "\n";
			case 118: return "\v";
			case 102: return "\f";
			case 114: return "\r";
			case 101: return "\x1B";
			case 32: return " ";
			case 34: return "\"";
			case 47: return "/";
			case 92: return "\\";
			case 78: return "";
			case 95: return "\xA0";
			case 76: return "\u2028";
			case 80: return "\u2029";
			default: return "";
		}
	}
	i(y, "simpleEscapeSequence");
	function b(e) {
		return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode((e - 65536 >> 10) + 55296, (e - 65536 & 1023) + 56320);
	}
	i(b, "charFromCodepoint");
	function x(e, t, n) {
		t === "__proto__" ? Object.defineProperty(e, t, {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			value: n
		}) : e[t] = n;
	}
	i(x, "setProperty");
	let S = Array(256), C = Array(256);
	for (let e = 0; e < 256; e++) S[e] = +!!y(e), C[e] = y(e);
	function w(e, t) {
		this.input = e, this.filename = t.filename || null, this.schema = t.schema || r, this.onWarning = t.onWarning || null, this.legacy = t.legacy || !1, this.json = t.json || !1, this.listener = t.listener || null, this.maxDepth = typeof t.maxDepth == "number" ? t.maxDepth : 100, this.maxTotalMergeKeys = typeof t.maxTotalMergeKeys == "number" ? t.maxTotalMergeKeys : 1e4, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = e.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.totalMergeKeys = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
	}
	i(w, "State");
	function T(e, r) {
		let i = {
			name: e.filename,
			buffer: e.input.slice(0, -1),
			position: e.position,
			line: e.line,
			column: e.position - e.lineStart
		};
		return i.snippet = n(i), new t(r, i);
	}
	i(T, "generateError");
	function E(e, t) {
		throw T(e, t);
	}
	i(E, "throwError");
	function D(e, t) {
		e.onWarning && e.onWarning.call(null, T(e, t));
	}
	i(D, "throwWarning");
	function O(e, t, n) {
		let r = e.anchorMapTransactions;
		if (r.length !== 0) {
			let n = r[r.length - 1];
			a.call(n, t) || (n[t] = {
				existed: a.call(e.anchorMap, t),
				value: e.anchorMap[t]
			});
		}
		e.anchorMap[t] = n;
	}
	i(O, "storeAnchor");
	function k(e) {
		e.anchorMapTransactions.push(/* @__PURE__ */ Object.create(null));
	}
	i(k, "beginAnchorTransaction");
	function A(e) {
		let t = e.anchorMapTransactions.pop(), n = e.anchorMapTransactions;
		if (n.length === 0) return;
		let r = n[n.length - 1], i = Object.keys(t);
		for (let e = 0, n = i.length; e < n; e += 1) {
			let n = i[e];
			a.call(r, n) || (r[n] = t[n]);
		}
	}
	i(A, "commitAnchorTransaction");
	function j(e) {
		let t = e.anchorMapTransactions.pop(), n = Object.keys(t);
		for (let r = n.length - 1; r >= 0; --r) {
			let i = t[n[r]];
			i.existed ? e.anchorMap[n[r]] = i.value : delete e.anchorMap[n[r]];
		}
	}
	i(j, "rollbackAnchorTransaction");
	function M(e) {
		return {
			position: e.position,
			line: e.line,
			lineStart: e.lineStart,
			lineIndent: e.lineIndent,
			firstTabInLine: e.firstTabInLine,
			tag: e.tag,
			anchor: e.anchor,
			kind: e.kind,
			result: e.result
		};
	}
	i(M, "snapshotState");
	function ee(e, t) {
		e.position = t.position, e.line = t.line, e.lineStart = t.lineStart, e.lineIndent = t.lineIndent, e.firstTabInLine = t.firstTabInLine, e.tag = t.tag, e.anchor = t.anchor, e.kind = t.kind, e.result = t.result;
	}
	i(ee, "restoreState");
	let N = {
		YAML: /* @__PURE__ */ i(function(e, t, n) {
			e.version !== null && E(e, "duplication of %YAML directive"), n.length !== 1 && E(e, "YAML directive accepts exactly one argument");
			let r = /^([0-9]+)\.([0-9]+)$/.exec(n[0]);
			r === null && E(e, "ill-formed argument of the YAML directive");
			let i = parseInt(r[1], 10), a = parseInt(r[2], 10);
			i !== 1 && E(e, "unacceptable YAML version of the document"), e.version = n[0], e.checkLineBreaks = a < 2, a !== 1 && a !== 2 && D(e, "unsupported YAML version of the document");
		}, "handleYamlDirective"),
		TAG: /* @__PURE__ */ i(function(e, t, n) {
			let r;
			n.length !== 2 && E(e, "TAG directive accepts exactly two arguments");
			let i = n[0];
			r = n[1], l.test(i) || E(e, "ill-formed tag handle (first argument) of the TAG directive"), a.call(e.tagMap, i) && E(e, "there is a previously declared suffix for \"" + i + "\" tag handle"), u.test(r) || E(e, "ill-formed tag prefix (second argument) of the TAG directive");
			try {
				r = decodeURIComponent(r);
			} catch {
				E(e, "tag prefix is malformed: " + r);
			}
			e.tagMap[i] = r;
		}, "handleTagDirective")
	};
	function P(e, t, n, r) {
		if (t < n) {
			let i = e.input.slice(t, n);
			if (r) for (let t = 0, n = i.length; t < n; t += 1) {
				let n = i.charCodeAt(t);
				n === 9 || n >= 32 && n <= 1114111 || E(e, "expected valid JSON character");
			}
			else o.test(i) && E(e, "the stream contains non-printable characters");
			e.result += i;
		}
	}
	i(P, "captureSegment");
	function F(e) {
		e.totalMergeKeys++, e.maxTotalMergeKeys !== -1 && e.totalMergeKeys > e.maxTotalMergeKeys && E(e, "merge keys exceeded maxTotalMergeKeys (" + e.maxTotalMergeKeys + ")");
	}
	i(F, "chargeMergeWork");
	function te(t, n, r, i) {
		e.isObject(r) || E(t, "cannot merge mappings; the provided source object is unacceptable"), F(t);
		let o = Object.keys(r);
		for (let e = 0, s = o.length; e < s; e += 1) {
			let s = o[e];
			F(t), a.call(n, s) || (x(n, s, r[s]), i[s] = !0);
		}
	}
	i(te, "mergeMappings");
	function ne(e, t, n, r, i, o, s, c, l) {
		if (Array.isArray(i)) {
			i = Array.prototype.slice.call(i);
			for (let t = 0, n = i.length; t < n; t += 1) Array.isArray(i[t]) && E(e, "nested arrays are not supported inside keys"), typeof i == "object" && d(i[t]) === "[object Object]" && (i[t] = "[object Object]");
		}
		if (typeof i == "object" && d(i) === "[object Object]" && (i = "[object Object]"), i = String(i), t === null && (t = {}), r === "tag:yaml.org,2002:merge") {
			if (Array.isArray(o)) {
				o.length > 100 && E(e, "abnormal merge sequence size");
				for (let r = 0, i = o.length; r < i; r += 1) te(e, t, o[r], n);
			} else te(e, t, o, n);
		} else !e.json && !a.call(n, i) && a.call(t, i) && (e.line = s || e.line, e.lineStart = c || e.lineStart, e.position = l || e.position, E(e, "duplicated mapping key")), x(t, i, o), delete n[i];
		return t;
	}
	i(ne, "storeMappingPair");
	function re(e) {
		let t = e.input.charCodeAt(e.position);
		t === 10 ? e.position++ : t === 13 ? (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++) : E(e, "a line break is expected"), e.line += 1, e.lineStart = e.position, e.firstTabInLine = -1;
	}
	i(re, "readLineBreak");
	function I(e, t, n) {
		let r = 0, i = e.input.charCodeAt(e.position);
		for (; i !== 0;) {
			for (; p(i);) i === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), i = e.input.charCodeAt(++e.position);
			if (t && i === 35) do
				i = e.input.charCodeAt(++e.position);
			while (i !== 10 && i !== 13 && i !== 0);
			if (f(i)) for (re(e), i = e.input.charCodeAt(e.position), r++, e.lineIndent = 0; i === 32;) e.lineIndent++, i = e.input.charCodeAt(++e.position);
			else break;
		}
		return n !== -1 && r !== 0 && e.lineIndent < n && D(e, "deficient indentation"), r;
	}
	i(I, "skipSeparationSpace");
	function ie(e) {
		let t = e.position, n = e.input.charCodeAt(t);
		return !!((n === 45 || n === 46) && n === e.input.charCodeAt(t + 1) && n === e.input.charCodeAt(t + 2) && (t += 3, n = e.input.charCodeAt(t), n === 0 || m(n)));
	}
	i(ie, "testDocumentSeparator");
	function ae(t, n) {
		n === 1 ? t.result += " " : n > 1 && (t.result += e.repeat("\n", n - 1));
	}
	i(ae, "writeFoldedLines");
	function oe(e, t, n) {
		let r, i, a, o, s, c, l = e.kind, u = e.result, d = e.input.charCodeAt(e.position);
		if (m(d) || h(d) || d === 35 || d === 38 || d === 42 || d === 33 || d === 124 || d === 62 || d === 39 || d === 34 || d === 37 || d === 64 || d === 96) return !1;
		if (d === 63 || d === 45) {
			let t = e.input.charCodeAt(e.position + 1);
			if (m(t) || n && h(t)) return !1;
		}
		for (e.kind = "scalar", e.result = "", r = i = e.position, a = !1; d !== 0;) {
			if (d === 58) {
				let t = e.input.charCodeAt(e.position + 1);
				if (m(t) || n && h(t)) break;
			} else if (d === 35) {
				if (m(e.input.charCodeAt(e.position - 1))) break;
			} else if (e.position === e.lineStart && ie(e) || n && h(d)) break;
			else if (f(d)) {
				if (o = e.line, s = e.lineStart, c = e.lineIndent, I(e, !1, -1), e.lineIndent >= t) {
					a = !0, d = e.input.charCodeAt(e.position);
					continue;
				}
				e.position = i, e.line = o, e.lineStart = s, e.lineIndent = c;
				break;
			}
			a &&= (P(e, r, i, !1), ae(e, e.line - o), r = i = e.position, !1), p(d) || (i = e.position + 1), d = e.input.charCodeAt(++e.position);
		}
		return P(e, r, i, !1), e.result ? !0 : (e.kind = l, e.result = u, !1);
	}
	i(oe, "readPlainScalar");
	function se(e, t) {
		let n, r, i = e.input.charCodeAt(e.position);
		if (i !== 39) return !1;
		for (e.kind = "scalar", e.result = "", e.position++, n = r = e.position; (i = e.input.charCodeAt(e.position)) !== 0;) if (i === 39) {
			if (P(e, n, e.position, !0), i = e.input.charCodeAt(++e.position), i === 39) n = e.position, e.position++, r = e.position;
			else return !0;
		} else f(i) ? (P(e, n, r, !0), ae(e, I(e, !1, t)), n = r = e.position) : e.position === e.lineStart && ie(e) ? E(e, "unexpected end of the document within a single quoted scalar") : (e.position++, p(i) || (r = e.position));
		E(e, "unexpected end of the stream within a single quoted scalar");
	}
	i(se, "readSingleQuotedScalar");
	function ce(e, t) {
		let n, r, i, a = e.input.charCodeAt(e.position);
		if (a !== 34) return !1;
		for (e.kind = "scalar", e.result = "", e.position++, n = r = e.position; (a = e.input.charCodeAt(e.position)) !== 0;) if (a === 34) return P(e, n, e.position, !0), e.position++, !0;
		else if (a === 92) {
			if (P(e, n, e.position, !0), a = e.input.charCodeAt(++e.position), f(a)) I(e, !1, t);
			else if (a < 256 && S[a]) e.result += C[a], e.position++;
			else if ((i = _(a)) > 0) {
				let t = i, n = 0;
				for (; t > 0; t--) a = e.input.charCodeAt(++e.position), (i = g(a)) >= 0 ? n = (n << 4) + i : E(e, "expected hexadecimal character");
				e.result += b(n), e.position++;
			} else E(e, "unknown escape sequence");
			n = r = e.position;
		} else f(a) ? (P(e, n, r, !0), ae(e, I(e, !1, t)), n = r = e.position) : e.position === e.lineStart && ie(e) ? E(e, "unexpected end of the document within a double quoted scalar") : (e.position++, p(a) || (r = e.position));
		E(e, "unexpected end of the stream within a double quoted scalar");
	}
	i(ce, "readDoubleQuotedScalar");
	function le(e, t) {
		let n = !0, r, i, a, o = e.tag, s, c = e.anchor, l, u, d, f, p = /* @__PURE__ */ Object.create(null), h, g, _, v = e.input.charCodeAt(e.position);
		if (v === 91) l = 93, f = !1, s = [];
		else if (v === 123) l = 125, f = !0, s = {};
		else return !1;
		for (e.anchor !== null && O(e, e.anchor, s), v = e.input.charCodeAt(++e.position); v !== 0;) {
			if (I(e, !0, t), v = e.input.charCodeAt(e.position), v === l) return e.position++, e.tag = o, e.anchor = c, e.kind = f ? "mapping" : "sequence", e.result = s, !0;
			n ? v === 44 && E(e, "expected the node content, but found ','") : E(e, "missed comma between flow collection entries"), g = h = _ = null, u = d = !1, v === 63 && m(e.input.charCodeAt(e.position + 1)) && (u = d = !0, e.position++, I(e, !0, t)), r = e.line, i = e.lineStart, a = e.position, he(e, t, 1, !1, !0), g = e.tag, h = e.result, I(e, !0, t), v = e.input.charCodeAt(e.position), (d || e.line === r) && v === 58 && (u = !0, v = e.input.charCodeAt(++e.position), I(e, !0, t), he(e, t, 1, !1, !0), _ = e.result), f ? ne(e, s, p, g, h, _, r, i, a) : u ? s.push(ne(e, null, p, g, h, _, r, i, a)) : s.push(h), I(e, !0, t), v = e.input.charCodeAt(e.position), v === 44 ? (n = !0, v = e.input.charCodeAt(++e.position)) : n = !1;
		}
		E(e, "unexpected end of the stream within a flow collection");
	}
	i(le, "readFlowCollection");
	function ue(t, n) {
		let r, i = 1, a = !1, o = !1, s = n, c = 0, l = !1, u, d = t.input.charCodeAt(t.position);
		if (d === 124) r = !1;
		else if (d === 62) r = !0;
		else return !1;
		for (t.kind = "scalar", t.result = ""; d !== 0;) if (d = t.input.charCodeAt(++t.position), d === 43 || d === 45) i === 1 ? i = d === 43 ? 3 : 2 : E(t, "repeat of a chomping mode identifier");
		else if ((u = v(d)) >= 0) u === 0 ? E(t, "bad explicit indentation width of a block scalar; it cannot be less than one") : o ? E(t, "repeat of an indentation width identifier") : (s = n + u - 1, o = !0);
		else break;
		if (p(d)) {
			do
				d = t.input.charCodeAt(++t.position);
			while (p(d));
			if (d === 35) do
				d = t.input.charCodeAt(++t.position);
			while (!f(d) && d !== 0);
		}
		for (; d !== 0;) {
			for (re(t), t.lineIndent = 0, d = t.input.charCodeAt(t.position); (!o || t.lineIndent < s) && d === 32;) t.lineIndent++, d = t.input.charCodeAt(++t.position);
			if (!o && t.lineIndent > s && (s = t.lineIndent), f(d)) {
				c++;
				continue;
			}
			if (!o && s === 0 && E(t, "missing indentation for block scalar"), t.lineIndent < s) {
				i === 3 ? t.result += e.repeat("\n", a ? 1 + c : c) : i === 1 && a && (t.result += "\n");
				break;
			}
			r ? p(d) ? (l = !0, t.result += e.repeat("\n", a ? 1 + c : c)) : l ? (l = !1, t.result += e.repeat("\n", c + 1)) : c === 0 ? a && (t.result += " ") : t.result += e.repeat("\n", c) : t.result += e.repeat("\n", a ? 1 + c : c), a = !0, o = !0, c = 0;
			let n = t.position;
			for (; !f(d) && d !== 0;) d = t.input.charCodeAt(++t.position);
			P(t, n, t.position, !1);
		}
		return !0;
	}
	i(ue, "readBlockScalar");
	function L(e, t) {
		let n = e.tag, r = e.anchor, i = [], a = !1;
		if (e.firstTabInLine !== -1) return !1;
		e.anchor !== null && O(e, e.anchor, i);
		let o = e.input.charCodeAt(e.position);
		for (; o !== 0 && (e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, E(e, "tab characters must not be used in indentation")), o === 45 && m(e.input.charCodeAt(e.position + 1)));) {
			if (a = !0, e.position++, I(e, !0, -1) && e.lineIndent <= t) {
				i.push(null), o = e.input.charCodeAt(e.position);
				continue;
			}
			let n = e.line;
			if (he(e, t, 3, !1, !0), i.push(e.result), I(e, !0, -1), o = e.input.charCodeAt(e.position), (e.line === n || e.lineIndent > t) && o !== 0) E(e, "bad indentation of a sequence entry");
			else if (e.lineIndent < t) break;
		}
		return a ? (e.tag = n, e.anchor = r, e.kind = "sequence", e.result = i, !0) : !1;
	}
	i(L, "readBlockSequence");
	function de(e, t, n) {
		let r, i, a, o, s = e.tag, c = e.anchor, l = {}, u = /* @__PURE__ */ Object.create(null), d = null, f = null, h = null, g = !1, _ = !1;
		if (e.firstTabInLine !== -1) return !1;
		e.anchor !== null && O(e, e.anchor, l);
		let v = e.input.charCodeAt(e.position);
		for (; v !== 0;) {
			!g && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, E(e, "tab characters must not be used in indentation"));
			let y = e.input.charCodeAt(e.position + 1), b = e.line;
			if ((v === 63 || v === 58) && m(y)) v === 63 ? (g && (ne(e, l, u, d, f, null, i, a, o), d = f = h = null), _ = !0, g = !0, r = !0) : g ? (g = !1, r = !0) : E(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, v = y;
			else {
				if (i = e.line, a = e.lineStart, o = e.position, !he(e, n, 2, !1, !0)) break;
				if (e.line === b) {
					for (v = e.input.charCodeAt(e.position); p(v);) v = e.input.charCodeAt(++e.position);
					if (v === 58) v = e.input.charCodeAt(++e.position), m(v) || E(e, "a whitespace character is expected after the key-value separator within a block mapping"), g && (ne(e, l, u, d, f, null, i, a, o), d = f = h = null), _ = !0, g = !1, r = !1, d = e.tag, f = e.result;
					else if (_) E(e, "can not read an implicit mapping pair; a colon is missed");
					else return e.tag = s, e.anchor = c, !0;
				} else if (_) E(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
				else return e.tag = s, e.anchor = c, !0;
			}
			if ((e.line === b || e.lineIndent > t) && (g && (i = e.line, a = e.lineStart, o = e.position), he(e, t, 4, !0, r) && (g ? f = e.result : h = e.result), g || (ne(e, l, u, d, f, h, i, a, o), d = f = h = null), I(e, !0, -1), v = e.input.charCodeAt(e.position)), (e.line === b || e.lineIndent > t) && v !== 0) E(e, "bad indentation of a mapping entry");
			else if (e.lineIndent < t) break;
		}
		return g && ne(e, l, u, d, f, null, i, a, o), _ && (e.tag = s, e.anchor = c, e.kind = "mapping", e.result = l), _;
	}
	i(de, "readBlockMapping");
	function fe(e) {
		let t = !1, n = !1, r, i, o = e.input.charCodeAt(e.position);
		if (o !== 33) return !1;
		e.tag !== null && E(e, "duplication of a tag property"), o = e.input.charCodeAt(++e.position), o === 60 ? (t = !0, o = e.input.charCodeAt(++e.position)) : o === 33 ? (n = !0, r = "!!", o = e.input.charCodeAt(++e.position)) : r = "!";
		let s = e.position;
		if (t) {
			do
				o = e.input.charCodeAt(++e.position);
			while (o !== 0 && o !== 62);
			e.position < e.length ? (i = e.input.slice(s, e.position), o = e.input.charCodeAt(++e.position)) : E(e, "unexpected end of the stream within a verbatim tag");
		} else {
			for (; o !== 0 && !m(o);) o === 33 && (n ? E(e, "tag suffix cannot contain exclamation marks") : (r = e.input.slice(s - 1, e.position + 1), l.test(r) || E(e, "named tag handle cannot contain such characters"), n = !0, s = e.position + 1)), o = e.input.charCodeAt(++e.position);
			i = e.input.slice(s, e.position), c.test(i) && E(e, "tag suffix cannot contain flow indicator characters");
		}
		i && !u.test(i) && E(e, "tag name cannot contain such characters: " + i);
		try {
			i = decodeURIComponent(i);
		} catch {
			E(e, "tag name is malformed: " + i);
		}
		return t ? e.tag = i : a.call(e.tagMap, r) ? e.tag = e.tagMap[r] + i : r === "!" ? e.tag = "!" + i : r === "!!" ? e.tag = "tag:yaml.org,2002:" + i : E(e, "undeclared tag handle \"" + r + "\""), !0;
	}
	i(fe, "readTagProperty");
	function R(e) {
		let t = e.input.charCodeAt(e.position);
		if (t !== 38) return !1;
		e.anchor !== null && E(e, "duplication of an anchor property"), t = e.input.charCodeAt(++e.position);
		let n = e.position;
		for (; t !== 0 && !m(t) && !h(t);) t = e.input.charCodeAt(++e.position);
		return e.position === n && E(e, "name of an anchor node must contain at least one character"), e.anchor = e.input.slice(n, e.position), !0;
	}
	i(R, "readAnchorProperty");
	function pe(e) {
		let t = e.input.charCodeAt(e.position);
		if (t !== 42) return !1;
		t = e.input.charCodeAt(++e.position);
		let n = e.position;
		for (; t !== 0 && !m(t) && !h(t);) t = e.input.charCodeAt(++e.position);
		e.position === n && E(e, "name of an alias node must contain at least one character");
		let r = e.input.slice(n, e.position);
		return a.call(e.anchorMap, r) || E(e, "unidentified alias \"" + r + "\""), e.result = e.anchorMap[r], I(e, !0, -1), !0;
	}
	i(pe, "readAlias");
	function me(e, t, n, r) {
		let i = M(e);
		return k(e), ee(e, t), e.tag = null, e.anchor = null, e.kind = null, e.result = null, de(e, n, r) && e.kind === "mapping" ? (A(e), !0) : (j(e), ee(e, i), !1);
	}
	i(me, "tryReadBlockMappingFromProperty");
	function he(e, t, n, r, i) {
		let o, s, c = 1, l = !1, u = !1, d = null, f, p, m;
		e.depth >= e.maxDepth && E(e, "nesting exceeded maxDepth (" + e.maxDepth + ")"), e.depth += 1, e.listener !== null && e.listener("open", e), e.tag = null, e.anchor = null, e.kind = null, e.result = null;
		let h = o = s = n === 4 || n === 3;
		if (r && I(e, !0, -1) && (l = !0, e.lineIndent > t ? c = 1 : e.lineIndent === t ? c = 0 : e.lineIndent < t && (c = -1)), c === 1) for (;;) {
			let n = e.input.charCodeAt(e.position), r = M(e);
			if (l && (n === 33 && e.tag !== null || n === 38 && e.anchor !== null) || !fe(e) && !R(e)) break;
			d === null && (d = r), I(e, !0, -1) ? (l = !0, s = h, e.lineIndent > t ? c = 1 : e.lineIndent === t ? c = 0 : e.lineIndent < t && (c = -1)) : s = !1;
		}
		if (s &&= l || i, c === 1 || n === 4) {
			if (p = n === 1 || n === 2 ? t : t + 1, m = e.position - e.lineStart, c === 1) {
				if (s && (L(e, m) || de(e, m, p)) || le(e, p)) u = !0;
				else {
					let t = e.input.charCodeAt(e.position);
					d !== null && h && !s && t !== 124 && t !== 62 && me(e, d, d.position - d.lineStart, p) || o && ue(e, p) || se(e, p) || ce(e, p) ? u = !0 : pe(e) ? (u = !0, (e.tag !== null || e.anchor !== null) && E(e, "alias node should not have any properties")) : oe(e, p, n === 1) && (u = !0, e.tag === null && (e.tag = "?")), e.anchor !== null && O(e, e.anchor, e.result);
				}
			} else c === 0 && (u = s && L(e, m));
		}
		if (e.tag === null) e.anchor !== null && O(e, e.anchor, e.result);
		else if (e.tag === "?") {
			e.result !== null && e.kind !== "scalar" && E(e, "unacceptable node kind for !<?> tag; it should be \"scalar\", not \"" + e.kind + "\"");
			for (let t = 0, n = e.implicitTypes.length; t < n; t += 1) if (f = e.implicitTypes[t], f.resolve(e.result)) {
				e.result = f.construct(e.result), e.tag = f.tag, e.anchor !== null && O(e, e.anchor, e.result);
				break;
			}
		} else if (e.tag !== "!") {
			if (a.call(e.typeMap[e.kind || "fallback"], e.tag)) f = e.typeMap[e.kind || "fallback"][e.tag];
			else {
				f = null;
				let t = e.typeMap.multi[e.kind || "fallback"];
				for (let n = 0, r = t.length; n < r; n += 1) if (e.tag.slice(0, t[n].tag.length) === t[n].tag) {
					f = t[n];
					break;
				}
			}
			f || E(e, "unknown tag !<" + e.tag + ">"), e.result !== null && f.kind !== e.kind && E(e, "unacceptable node kind for !<" + e.tag + "> tag; it should be \"" + f.kind + "\", not \"" + e.kind + "\""), f.resolve(e.result, e.tag) ? (e.result = f.construct(e.result, e.tag), e.anchor !== null && O(e, e.anchor, e.result)) : E(e, "cannot resolve a node with !<" + e.tag + "> explicit tag");
		}
		return e.listener !== null && e.listener("close", e), --e.depth, e.tag !== null || e.anchor !== null || u;
	}
	i(he, "composeNode");
	function ge(e) {
		let t = e.position, n = !1, r;
		for (e.version = null, e.checkLineBreaks = e.legacy, e.tagMap = /* @__PURE__ */ Object.create(null), e.anchorMap = /* @__PURE__ */ Object.create(null); (r = e.input.charCodeAt(e.position)) !== 0 && (I(e, !0, -1), r = e.input.charCodeAt(e.position), !(e.lineIndent > 0 || r !== 37));) {
			n = !0, r = e.input.charCodeAt(++e.position);
			let t = e.position;
			for (; r !== 0 && !m(r);) r = e.input.charCodeAt(++e.position);
			let i = e.input.slice(t, e.position), o = [];
			for (i.length < 1 && E(e, "directive name must not be less than one character in length"); r !== 0;) {
				for (; p(r);) r = e.input.charCodeAt(++e.position);
				if (r === 35) {
					do
						r = e.input.charCodeAt(++e.position);
					while (r !== 0 && !f(r));
					break;
				}
				if (f(r)) break;
				for (t = e.position; r !== 0 && !m(r);) r = e.input.charCodeAt(++e.position);
				o.push(e.input.slice(t, e.position));
			}
			r !== 0 && re(e), a.call(N, i) ? N[i](e, i, o) : D(e, "unknown document directive \"" + i + "\"");
		}
		I(e, !0, -1), e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 ? (e.position += 3, I(e, !0, -1)) : n && E(e, "directives end mark is expected"), he(e, e.lineIndent - 1, 4, !1, !0), I(e, !0, -1), e.checkLineBreaks && s.test(e.input.slice(t, e.position)) && D(e, "non-ASCII line breaks are interpreted as content"), e.documents.push(e.result), e.position === e.lineStart && ie(e) ? e.input.charCodeAt(e.position) === 46 && (e.position += 3, I(e, !0, -1)) : e.position < e.length - 1 && E(e, "end of the stream or a document separator is expected");
	}
	i(ge, "readDocument");
	function _e(e, t) {
		e = String(e), t ||= {}, e.length !== 0 && (e.charCodeAt(e.length - 1) !== 10 && e.charCodeAt(e.length - 1) !== 13 && (e += "\n"), e.charCodeAt(0) === 65279 && (e = e.slice(1)));
		let n = new w(e, t), r = e.indexOf("\0");
		for (r !== -1 && (n.position = r, E(n, "null byte is not allowed in input")), n.input += "\0"; n.input.charCodeAt(n.position) === 32;) n.lineIndent += 1, n.position += 1;
		for (; n.position < n.length - 1;) ge(n);
		return n.documents;
	}
	i(_e, "loadDocuments");
	function ve(e, t, n) {
		typeof t == "object" && t && n === void 0 && (n = t, t = null);
		let r = _e(e, n);
		if (typeof t != "function") return r;
		for (let e = 0, n = r.length; e < n; e += 1) t(r[e]);
	}
	i(ve, "loadAll2");
	function ye(e, n) {
		let r = _e(e, n);
		if (r.length !== 0) {
			if (r.length === 1) return r[0];
			throw new t("expected a single document in the stream, but found more");
		}
	}
	return i(ye, "load2"), Ty.loadAll = ve, Ty.load = ye, Ty;
}
i(z2, "requireLoader");
var B2 = {}, V2;
function H2() {
	if (V2) return B2;
	V2 = 1;
	let e = Oy(), t = jy(), n = L2(), r = Object.prototype.toString, a = Object.prototype.hasOwnProperty, o = 65279, s = {};
	s[0] = "\\0", s[7] = "\\a", s[8] = "\\b", s[9] = "\\t", s[10] = "\\n", s[11] = "\\v", s[12] = "\\f", s[13] = "\\r", s[27] = "\\e", s[34] = "\\\"", s[92] = "\\\\", s[133] = "\\N", s[160] = "\\_", s[8232] = "\\L", s[8233] = "\\P";
	let c = [
		"y",
		"Y",
		"yes",
		"Yes",
		"YES",
		"on",
		"On",
		"ON",
		"n",
		"N",
		"no",
		"No",
		"NO",
		"off",
		"Off",
		"OFF"
	], l = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
	function u(e, t) {
		if (t === null) return {};
		let n = {}, r = Object.keys(t);
		for (let i = 0, o = r.length; i < o; i += 1) {
			let o = r[i], s = String(t[o]);
			o.slice(0, 2) === "!!" && (o = "tag:yaml.org,2002:" + o.slice(2));
			let c = e.compiledTypeMap.fallback[o];
			c && a.call(c.styleAliases, s) && (s = c.styleAliases[s]), n[o] = s;
		}
		return n;
	}
	i(u, "compileStyleMap");
	function d(n) {
		let r, i, a = n.toString(16).toUpperCase();
		if (n <= 255) r = "x", i = 2;
		else if (n <= 65535) r = "u", i = 4;
		else if (n <= 0xffffffff) r = "U", i = 8;
		else throw new t("code point within a string may not be greater than 0xFFFFFFFF");
		return "\\" + r + e.repeat("0", i - a.length) + a;
	}
	i(d, "encodeHex");
	function f(t) {
		this.schema = t.schema || n, this.indent = Math.max(1, t.indent || 2), this.noArrayIndent = t.noArrayIndent || !1, this.skipInvalid = t.skipInvalid || !1, this.flowLevel = e.isNothing(t.flowLevel) ? -1 : t.flowLevel, this.styleMap = u(this.schema, t.styles || null), this.sortKeys = t.sortKeys || !1, this.lineWidth = t.lineWidth || 80, this.noRefs = t.noRefs || !1, this.noCompatMode = t.noCompatMode || !1, this.condenseFlow = t.condenseFlow || !1, this.quotingType = t.quotingType === "\"" ? 2 : 1, this.forceQuotes = t.forceQuotes || !1, this.replacer = typeof t.replacer == "function" ? t.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
	}
	i(f, "State");
	function p(t, n) {
		let r = e.repeat(" ", n), i = 0, a = "", o = t.length;
		for (; i < o;) {
			let e, n = t.indexOf("\n", i);
			n === -1 ? (e = t.slice(i), i = o) : (e = t.slice(i, n + 1), i = n + 1), e.length && e !== "\n" && (a += r), a += e;
		}
		return a;
	}
	i(p, "indentString");
	function m(t, n) {
		return "\n" + e.repeat(" ", t.indent * n);
	}
	i(m, "generateNextLine");
	function h(e, t) {
		for (let n = 0, r = e.implicitTypes.length; n < r; n += 1) if (e.implicitTypes[n].resolve(t)) return !0;
		return !1;
	}
	i(h, "testImplicitResolving");
	function g(e) {
		return e === 32 || e === 9;
	}
	i(g, "isWhitespace");
	function _(e) {
		return e >= 32 && e <= 126 || e >= 161 && e <= 55295 && e !== 8232 && e !== 8233 || e >= 57344 && e <= 65533 && e !== o || e >= 65536 && e <= 1114111;
	}
	i(_, "isPrintable");
	function v(e) {
		return _(e) && e !== o && e !== 13 && e !== 10;
	}
	i(v, "isNsCharOrWhitespace");
	function y(e, t, n) {
		let r = v(e), i = r && !g(e);
		return (n ? r : r && e !== 44 && e !== 91 && e !== 93 && e !== 123 && e !== 125) && e !== 35 && !(t === 58 && !i) || v(t) && !g(t) && e === 35 || t === 58 && i;
	}
	i(y, "isPlainSafe");
	function b(e) {
		return _(e) && e !== o && !g(e) && e !== 45 && e !== 63 && e !== 58 && e !== 44 && e !== 91 && e !== 93 && e !== 123 && e !== 125 && e !== 35 && e !== 38 && e !== 42 && e !== 33 && e !== 124 && e !== 61 && e !== 62 && e !== 39 && e !== 34 && e !== 37 && e !== 64 && e !== 96;
	}
	i(b, "isPlainSafeFirst");
	function x(e) {
		return !g(e) && e !== 58;
	}
	i(x, "isPlainSafeLast");
	function S(e, t) {
		let n = e.charCodeAt(t), r;
		return n >= 55296 && n <= 56319 && t + 1 < e.length && (r = e.charCodeAt(t + 1), r >= 56320 && r <= 57343) ? (n - 55296) * 1024 + r - 56320 + 65536 : n;
	}
	i(S, "codePointAt");
	function C(e) {
		return /^\n* /.test(e);
	}
	i(C, "needIndentIndicator");
	function w(e, t, n, r, i, a, o, s) {
		let c, l = 0, u = null, d = !1, f = !1, p = r !== -1, m = -1, h = b(S(e, 0)) && x(S(e, e.length - 1));
		if (t || o) for (c = 0; c < e.length; l >= 65536 ? c += 2 : c++) {
			if (l = S(e, c), !_(l)) return 5;
			h &&= y(l, u, s), u = l;
		}
		else {
			for (c = 0; c < e.length; l >= 65536 ? c += 2 : c++) {
				if (l = S(e, c), l === 10) d = !0, p && (f ||= c - m - 1 > r && e[m + 1] !== " ", m = c);
				else if (!_(l)) return 5;
				h &&= y(l, u, s), u = l;
			}
			f ||= p && c - m - 1 > r && e[m + 1] !== " ";
		}
		return !d && !f ? h && !o && !i(e) ? 1 : a === 2 ? 5 : 2 : n > 9 && C(e) ? 5 : o ? a === 2 ? 5 : 2 : f ? 4 : 3;
	}
	i(w, "chooseScalarStyle");
	function T(e, n, r, a, o) {
		e.dump = (function() {
			if (n.length === 0) return e.quotingType === 2 ? "\"\"" : "''";
			if (!e.noCompatMode && (c.indexOf(n) !== -1 || l.test(n))) return e.quotingType === 2 ? "\"" + n + "\"" : "'" + n + "'";
			let s = e.indent * Math.max(1, r), u = e.lineWidth === -1 ? -1 : Math.max(Math.min(e.lineWidth, 40), e.lineWidth - s), d = a || e.flowLevel > -1 && r >= e.flowLevel;
			function f(t) {
				return h(e, t);
			}
			switch (i(f, "testAmbiguity"), w(n, d, e.indent, u, f, e.quotingType, e.forceQuotes && !a, o)) {
				case 1: return n;
				case 2: return "'" + n.replace(/'/g, "''") + "'";
				case 3: return "|" + E(n, e.indent) + D(p(n, s));
				case 4: return ">" + E(n, e.indent) + D(p(O(n, u), s));
				case 5: return "\"" + A(n) + "\"";
				default: throw new t("impossible error: invalid scalar style");
			}
		})();
	}
	i(T, "writeScalar");
	function E(e, t) {
		let n = C(e) ? String(t) : "", r = e[e.length - 1] === "\n";
		return n + (r && (e[e.length - 2] === "\n" || e === "\n") ? "+" : r ? "" : "-") + "\n";
	}
	i(E, "blockHeader");
	function D(e) {
		return e[e.length - 1] === "\n" ? e.slice(0, -1) : e;
	}
	i(D, "dropEndingNewline");
	function O(e, t) {
		let n = /(\n+)([^\n]*)/g, r = (function() {
			let r = e.indexOf("\n");
			return r = r === -1 ? e.length : r, n.lastIndex = r, k(e.slice(0, r), t);
		})(), i = e[0] === "\n" || e[0] === " ", a, o;
		for (; o = n.exec(e);) {
			let e = o[1], n = o[2];
			a = n[0] === " ", r += e + (!i && !a && n !== "" ? "\n" : "") + k(n, t), i = a;
		}
		return r;
	}
	i(O, "foldString");
	function k(e, t) {
		if (e === "" || e[0] === " ") return e;
		let n = / [^ ]/g, r, i = 0, a, o = 0, s = 0, c = "";
		for (; r = n.exec(e);) s = r.index, s - i > t && (a = o > i ? o : s, c += "\n" + e.slice(i, a), i = a + 1), o = s;
		return c += "\n", e.length - i > t && o > i ? c += e.slice(i, o) + "\n" + e.slice(o + 1) : c += e.slice(i), c.slice(1);
	}
	i(k, "foldLine");
	function A(e) {
		let t = "", n = 0;
		for (let r = 0; r < e.length; n >= 65536 ? r += 2 : r++) {
			n = S(e, r);
			let i = s[n];
			!i && _(n) ? (t += e[r], n >= 65536 && (t += e[r + 1])) : t += i || d(n);
		}
		return t;
	}
	i(A, "escapeString");
	function j(e, t, n) {
		let r = "", i = e.tag;
		for (let i = 0, a = n.length; i < a; i += 1) {
			let a = n[i];
			e.replacer && (a = e.replacer.call(n, String(i), a)), (F(e, t, a, !1, !1) || a === void 0 && F(e, t, null, !1, !1)) && (r !== "" && (r += "," + (e.condenseFlow ? "" : " ")), r += e.dump);
		}
		e.tag = i, e.dump = "[" + r + "]";
	}
	i(j, "writeFlowSequence");
	function M(e, t, n, r) {
		let i = "", a = e.tag;
		for (let a = 0, o = n.length; a < o; a += 1) {
			let o = n[a];
			e.replacer && (o = e.replacer.call(n, String(a), o)), (F(e, t + 1, o, !0, !0, !1, !0) || o === void 0 && F(e, t + 1, null, !0, !0, !1, !0)) && (r && i === "" || (i += m(e, t)), e.dump && e.dump.charCodeAt(0) === 10 ? i += "-" : i += "- ", i += e.dump);
		}
		e.tag = a, e.dump = i || "[]";
	}
	i(M, "writeBlockSequence");
	function ee(e, t, n) {
		let r = "", i = e.tag, a = Object.keys(n);
		for (let i = 0, o = a.length; i < o; i += 1) {
			let o = "";
			r !== "" && (o += ", "), e.condenseFlow && (o += "\"");
			let s = a[i], c = n[s];
			e.replacer && (c = e.replacer.call(n, s, c)), F(e, t, s, !1, !1) && (e.dump.length > 1024 && (o += "? "), o += e.dump + (e.condenseFlow ? "\"" : "") + ":" + (e.condenseFlow ? "" : " "), F(e, t, c, !1, !1) && (o += e.dump, r += o));
		}
		e.tag = i, e.dump = "{" + r + "}";
	}
	i(ee, "writeFlowMapping");
	function N(e, n, r, i) {
		let a = "", o = e.tag, s = Object.keys(r);
		if (e.sortKeys === !0) s.sort();
		else if (typeof e.sortKeys == "function") s.sort(e.sortKeys);
		else if (e.sortKeys) throw new t("sortKeys must be a boolean or a function");
		for (let t = 0, o = s.length; t < o; t += 1) {
			let o = "";
			i && a === "" || (o += m(e, n));
			let c = s[t], l = r[c];
			if (e.replacer && (l = e.replacer.call(r, c, l)), !F(e, n + 1, c, !0, !0, !0)) continue;
			let u = e.tag !== null && e.tag !== "?" || e.dump && e.dump.length > 1024;
			u && (e.dump && e.dump.charCodeAt(0) === 10 ? o += "?" : o += "? "), o += e.dump, u && (o += m(e, n)), F(e, n + 1, l, !0, u) && (e.dump && e.dump.charCodeAt(0) === 10 ? o += ":" : o += ": ", o += e.dump, a += o);
		}
		e.tag = o, e.dump = a || "{}";
	}
	i(N, "writeBlockMapping");
	function P(e, n, i) {
		let o = i ? e.explicitTypes : e.implicitTypes;
		for (let s = 0, c = o.length; s < c; s += 1) {
			let c = o[s];
			if ((c.instanceOf || c.predicate) && (!c.instanceOf || typeof n == "object" && n instanceof c.instanceOf) && (!c.predicate || c.predicate(n))) {
				if (e.tag = i ? c.multi && c.representName ? c.representName(n) : c.tag : "?", c.represent) {
					let i = e.styleMap[c.tag] || c.defaultStyle, o;
					if (r.call(c.represent) === "[object Function]") o = c.represent(n, i);
					else if (a.call(c.represent, i)) o = c.represent[i](n, i);
					else throw new t("!<" + c.tag + "> tag resolver accepts not \"" + i + "\" style");
					e.dump = o;
				}
				return !0;
			}
		}
		return !1;
	}
	i(P, "detectType");
	function F(e, n, i, a, o, s, c) {
		e.tag = null, e.dump = i, P(e, i, !1) || P(e, i, !0);
		let l = r.call(e.dump), u = a;
		a &&= e.flowLevel < 0 || e.flowLevel > n;
		let d = l === "[object Object]" || l === "[object Array]", f, p;
		if (d && (f = e.duplicates.indexOf(i), p = f !== -1), (e.tag !== null && e.tag !== "?" || p || e.indent !== 2 && n > 0) && (o = !1), p && e.usedDuplicates[f]) e.dump = "*ref_" + f;
		else {
			if (d && p && !e.usedDuplicates[f] && (e.usedDuplicates[f] = !0), l === "[object Object]") a && Object.keys(e.dump).length !== 0 ? (N(e, n, e.dump, o), p && (e.dump = "&ref_" + f + e.dump)) : (ee(e, n, e.dump), p && (e.dump = "&ref_" + f + " " + e.dump));
			else if (l === "[object Array]") a && e.dump.length !== 0 ? (e.noArrayIndent && !c && n > 0 ? M(e, n - 1, e.dump, o) : M(e, n, e.dump, o), p && (e.dump = "&ref_" + f + e.dump)) : (j(e, n, e.dump), p && (e.dump = "&ref_" + f + " " + e.dump));
			else if (l === "[object String]") e.tag !== "?" && T(e, e.dump, n, s, u);
			else if (l === "[object Undefined]") return !1;
			else {
				if (e.skipInvalid) return !1;
				throw new t("unacceptable kind of an object to dump " + l);
			}
			if (e.tag !== null && e.tag !== "?") {
				let t = encodeURI(e.tag[0] === "!" ? e.tag.slice(1) : e.tag).replace(/!/g, "%21");
				t = e.tag[0] === "!" ? "!" + t : t.slice(0, 18) === "tag:yaml.org,2002:" ? "!!" + t.slice(18) : "!<" + t + ">", e.dump = t + " " + e.dump;
			}
		}
		return !0;
	}
	i(F, "writeNode");
	function te(e, t) {
		let n = [], r = [];
		ne(e, n, r);
		let i = r.length;
		for (let e = 0; e < i; e += 1) t.duplicates.push(n[r[e]]);
		t.usedDuplicates = Array(i);
	}
	i(te, "getDuplicateReferences");
	function ne(e, t, n) {
		if (typeof e == "object" && e) {
			let r = t.indexOf(e);
			if (r !== -1) n.indexOf(r) === -1 && n.push(r);
			else if (t.push(e), Array.isArray(e)) for (let r = 0, i = e.length; r < i; r += 1) ne(e[r], t, n);
			else {
				let r = Object.keys(e);
				for (let i = 0, a = r.length; i < a; i += 1) ne(e[r[i]], t, n);
			}
		}
	}
	i(ne, "inspectNode");
	function re(e, t) {
		t ||= {};
		let n = new f(t);
		n.noRefs || te(e, n);
		let r = e;
		return n.replacer && (r = n.replacer.call({ "": r }, "", r)), F(n, 0, r, !0, !0) ? n.dump + "\n" : "";
	}
	return i(re, "dump2"), B2.dump = re, B2;
}
i(H2, "requireDumper");
var U2;
function W2() {
	if (U2) return wy;
	U2 = 1;
	let e = z2(), t = H2();
	function n(e, t) {
		return function() {
			throw Error("Function yaml." + e + " is removed in js-yaml 4. Use yaml." + t + " instead, which is now safe by default.");
		};
	}
	return i(n, "renamed"), wy.Type = Ly(), wy.Schema = By(), wy.FAILSAFE_SCHEMA = Qy(), wy.JSON_SCHEMA = p2(), wy.CORE_SCHEMA = g2(), wy.DEFAULT_SCHEMA = L2(), wy.load = e.load, wy.loadAll = e.loadAll, wy.dump = t.dump, wy.YAMLException = jy(), wy.types = {
		binary: T2(),
		float: u2(),
		map: Yy(),
		null: t2(),
		pairs: j2(),
		set: P2(),
		timestamp: y2(),
		bool: i2(),
		int: s2(),
		merge: S2(),
		omap: O2(),
		seq: Ky(),
		str: Uy()
	}, wy.safeLoad = n("safeLoad", "load"), wy.safeLoadAll = n("safeLoadAll", "loadAll"), wy.safeDump = n("safeDump", "dump"), wy;
}
i(W2, "requireJsYaml");
var { Type: G2, Schema: K2, FAILSAFE_SCHEMA: q2, JSON_SCHEMA: J2, CORE_SCHEMA: Y2, DEFAULT_SCHEMA: X2, load: Z2, loadAll: Q2, dump: $2, YAMLException: e4, types: t4, safeLoad: n4, safeLoadAll: r4, safeDump: i4 } = /* @__PURE__ */ Cy(W2()), a4 = "comm", o4 = "rule", s4 = "decl", c4 = "@import", l4 = "@namespace", u4 = "@keyframes", d4 = "@layer", f4 = Math.abs, p4 = String.fromCharCode;
function m4(e) {
	return e.trim();
}
function h4(e, t, n) {
	return e.replace(t, n);
}
function g4(e, t) {
	return e.charCodeAt(t) | 0;
}
function _4(e, t, n) {
	return e.slice(t, n);
}
function v4(e) {
	return e.length;
}
function y4(e) {
	return e.length;
}
function b4(e, t) {
	return t.push(e), e;
}
// node_modules/.pnpm/stylis@4.4.0/node_modules/stylis/src/Tokenizer.js
var x4 = 1, S4 = 1, C4 = 0, w4 = 0, T4 = 0, E4 = "";
function D4(e, t, n, r, i, a, o, s) {
	return {
		value: e,
		root: t,
		parent: n,
		type: r,
		props: i,
		children: a,
		line: x4,
		column: S4,
		length: o,
		return: "",
		siblings: s
	};
}
function O4() {
	return T4;
}
function k4() {
	return T4 = w4 > 0 ? g4(E4, --w4) : 0, S4--, T4 === 10 && (S4 = 1, x4--), T4;
}
function A4() {
	return T4 = w4 < C4 ? g4(E4, w4++) : 0, S4++, T4 === 10 && (S4 = 1, x4++), T4;
}
function j4() {
	return g4(E4, w4);
}
function M4() {
	return w4;
}
function N4(e, t) {
	return _4(E4, e, t);
}
function P4(e) {
	switch (e) {
		case 0:
		case 9:
		case 10:
		case 13:
		case 32: return 5;
		case 33:
		case 43:
		case 44:
		case 47:
		case 62:
		case 64:
		case 126:
		case 59:
		case 123:
		case 125: return 4;
		case 58: return 3;
		case 34:
		case 39:
		case 40:
		case 91: return 2;
		case 41:
		case 93: return 1;
	}
	return 0;
}
function F4(e) {
	return x4 = S4 = 1, C4 = v4(E4 = e), w4 = 0, [];
}
function I4(e) {
	return E4 = "", e;
}
function L4(e) {
	return m4(N4(w4 - 1, B4(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function R4(e) {
	for (; (T4 = j4()) && T4 < 33;) A4();
	return P4(e) > 2 || P4(T4) > 3 ? "" : " ";
}
function z4(e, t) {
	for (; --t && A4() && !(T4 < 48 || T4 > 102 || T4 > 57 && T4 < 65 || T4 > 70 && T4 < 97););
	return N4(e, M4() + (t < 6 && j4() == 32 && A4() == 32));
}
function B4(e) {
	for (; A4();) switch (T4) {
		case e: return w4;
		case 34:
		case 39:
			e !== 34 && e !== 39 && B4(T4);
			break;
		case 40:
			e === 41 && B4(e);
			break;
		case 92: A4();
	}
	return w4;
}
function V4(e, t) {
	for (; A4() && e + T4 !== 57 && (e + T4 !== 84 || j4() !== 47););
	return "/*" + N4(t, w4 - 1) + "*" + p4(e === 47 ? e : A4());
}
function H4(e) {
	for (; !P4(j4());) A4();
	return N4(e, w4);
}
// node_modules/.pnpm/stylis@4.4.0/node_modules/stylis/src/Parser.js
function U4(e) {
	return I4(W4("", null, null, null, [""], e = F4(e), 0, [0], e));
}
function W4(e, t, n, r, i, a, o, s, c) {
	for (var l = 0, u = 0, d = o, f = 0, p = 0, m = 0, h = 1, g = 1, _ = 1, v = 0, y = 0, b = "", x = i, S = a, C = r, w = b; g;) switch (m = y, y = A4()) {
		case 40:
			m != 108 && g4(w, d - 1) == 58 ? (v++, w += "(") : w += L4(y);
			break;
		case 41:
			v--, w += ")";
			break;
		case 34:
		case 39:
		case 91:
			w += L4(y);
			break;
		case 9:
		case 10:
		case 13:
		case 32:
			if (v > 0) {
				w += p4(y);
				break;
			}
			w += R4(m);
			break;
		case 92:
			w += z4(M4() - 1, 7);
			continue;
		case 47:
			switch (j4()) {
				case 42:
				case 47:
					b4(K4(V4(A4(), M4()), t, n, c), c), (P4(m || 1) == 5 || P4(j4() || 1) == 5) && v4(w) && _4(w, -1, void 0) !== " " && (w += " ");
					break;
				default: w += "/";
			}
			break;
		case 123 * h: s[l++] = v4(w) * _;
		case 125 * h:
		case 59:
		case 0:
			if (v > 0 && y) {
				w += p4(y);
				break;
			}
			switch (y) {
				case 0:
				case 125: g = 0;
				case 59 + u:
					_ == -1 && (w = h4(w, /\f/g, "")), p > 0 && (v4(w) - d || h === 0) && b4(p > 32 ? q4(w + ";", r, n, d - 1, c) : q4(h4(w, " ", "") + ";", r, n, d - 2, c), c);
					break;
				case 59: w += ";";
				default: if (b4(C = G4(w, t, n, l, u, i, s, b, x = [], S = [], d, a), a), y === 123) {
					if (u === 0) W4(w, t, C, C, x, a, d, s, S);
					else {
						switch (f) {
							case 99: if (g4(w, 3) === 110) break;
							case 108: if (g4(w, 2) === 97) break;
							default: u = 0;
							case 100:
							case 109:
							case 115:
						}
						u ? W4(e, C, C, r && b4(G4(e, C, C, 0, 0, i, s, b, i, x = [], d, S), S), i, S, d, s, r ? x : S) : W4(w, C, C, C, [""], S, 0, s, S);
					}
				}
			}
			l = u = p = 0, h = _ = 1, b = w = "", d = o;
			break;
		case 58: d = 1 + v4(w), p = m;
		default:
			if (h < 1) {
				if (y == 123) --h;
				else if (y == 125 && h++ == 0 && k4() == 125) continue;
			}
			switch (w += p4(y), y * h) {
				case 38:
					_ = u > 0 ? 1 : (w += "\f", -1);
					break;
				case 44:
					if (v > 0) break;
					s[l++] = (v4(w) - 1) * _, _ = 1;
					break;
				case 64:
					j4() === 45 && (w += L4(A4())), f = j4(), u = d = v4(b = w += H4(M4())), y++;
					break;
				case 45: m === 45 && v4(w) == 2 && (h = 0);
			}
	}
	return a;
}
function G4(e, t, n, r, i, a, o, s, c, l, u, d) {
	for (var f = i - 1, p = i === 0 ? a : [""], m = y4(p), h = 0, g = 0, _ = 0; h < r; ++h) for (var v = 0, y = _4(e, f + 1, f = f4(g = o[h])), b = e; v < m; ++v) (b = m4(g > 0 ? p[v] + " " + y : h4(y, /&\f/g, p[v]))) && (c[_++] = b);
	return D4(e, t, n, i === 0 ? o4 : s, c, l, u, d);
}
function K4(e, t, n, r) {
	return D4(e, t, n, a4, p4(O4()), _4(e, 2, -2), 0, r);
}
function q4(e, t, n, r, i) {
	return D4(e, t, n, s4, _4(e, 0, r), _4(e, r + 1, -1), r, i);
}
// node_modules/.pnpm/stylis@4.4.0/node_modules/stylis/src/Serializer.js
function J4(e, t) {
	for (var n = "", r = 0; r < e.length; r++) n += t(e[r], r, e, t) || "";
	return n;
}
function Y4(e, t, n, r) {
	switch (e.type) {
		case d4: if (e.children.length) break;
		case c4:
		case l4:
		case s4: return e.return = e.return || e.value;
		case a4: return "";
		case u4: return e.return = e.value + "{" + J4(e.children, r) + "}";
		case o4: if (!v4(e.value = e.props.join(","))) return "";
	}
	return v4(n = J4(e.children, r)) ? e.return = e.value + "{" + n + "}" : "";
}
// node_modules/.pnpm/stylis@4.4.0/node_modules/stylis/src/Middleware.js
function X4(e) {
	var t = y4(e);
	return function(n, r, i, a) {
		for (var o = "", s = 0; s < t; s++) o += e[s](n, r, i, a) || "";
		return o;
	};
}
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/mermaid.core.mjs
var Z4 = "c4", Q4 = {
	id: Z4,
	detector: /* @__PURE__ */ i((e) => /^\s*C4Context|C4Container|C4Component|C4Dynamic|C4Deployment/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./c4Diagram-KJ2TOQU5-iSbuS4Bt.js");
		return {
			id: Z4,
			diagram: e
		};
	}, "loader")
}, $4 = "flowchart-v2", e3 = {
	id: $4,
	detector: /* @__PURE__ */ i((e) => /^\s*(graph|flowchart)/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./flowDiagram-MALGAFMO-xzv7R6Rb.js");
		return {
			id: $4,
			diagram: e
		};
	}, "loader")
}, t3 = "agentflow", n3 = {
	id: t3,
	detector: /* @__PURE__ */ i((e) => /^\s*agentflow-beta\b/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./diagram-3B7GL73J-CUTgfoEY.js");
		return {
			id: t3,
			diagram: e
		};
	}, "loader")
}, r3 = "swimlane", i3 = {
	id: r3,
	detector: /* @__PURE__ */ i((e) => /^\s*swimlane-beta\b/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./swimlanesDiagram-OMPLPG4O-CVMgwOgd.js");
		return {
			id: r3,
			diagram: e
		};
	}, "loader")
}, a3 = "er", o3 = {
	id: a3,
	detector: /* @__PURE__ */ i((e) => /^\s*erDiagram/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./erDiagram-EYBAPDEH-Dt-rSaQv.js");
		return {
			id: a3,
			diagram: e
		};
	}, "loader")
}, s3 = "gitGraph", c3 = {
	id: s3,
	detector: /* @__PURE__ */ i((e) => /^\s*gitGraph/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./gitGraphDiagram-STJD7YCW-C9qTVUuJ.js");
		return {
			id: s3,
			diagram: e
		};
	}, "loader")
}, l3 = "gantt", u3 = {
	id: l3,
	detector: /* @__PURE__ */ i((e) => /^\s*gantt/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./ganttDiagram-23REXITY-C68lVNkn.js");
		return {
			id: l3,
			diagram: e
		};
	}, "loader")
}, d3 = "info", f3 = {
	id: d3,
	detector: /* @__PURE__ */ i((e) => /^\s*info/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./infoDiagram-KBXO4MBG-CgwrT2OI.js");
		return {
			id: d3,
			diagram: e
		};
	}, "loader")
}, p3 = "pie", m3 = {
	id: p3,
	detector: /* @__PURE__ */ i((e) => /^\s*pie/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./pieDiagram-J4AKIIQI-C9TlA02_.js");
		return {
			id: p3,
			diagram: e
		};
	}, "loader")
}, h3 = "quadrantChart", g3 = {
	id: h3,
	detector: /* @__PURE__ */ i((e) => /^\s*quadrantChart/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./quadrantDiagram-XTYBLID2-DN_GgPxv.js");
		return {
			id: h3,
			diagram: e
		};
	}, "loader")
}, _3 = "xychart", v3 = {
	id: _3,
	detector: /* @__PURE__ */ i((e) => /^\s*xychart(-beta)?/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./xychartDiagram-GGNKY7IX-IBx0dInj.js");
		return {
			id: _3,
			diagram: e
		};
	}, "loader")
}, y3 = "requirement", b3 = {
	id: y3,
	detector: /* @__PURE__ */ i((e) => /^\s*requirement(Diagram)?/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./requirementDiagram-Y7LWUY3S-CUaB43ke.js");
		return {
			id: y3,
			diagram: e
		};
	}, "loader")
}, x3 = "sequence", S3 = {
	id: x3,
	detector: /* @__PURE__ */ i((e) => /^\s*sequenceDiagram/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./sequenceDiagram-5NDRBG5M-DH-0DoJG.js");
		return {
			id: x3,
			diagram: e
		};
	}, "loader")
}, C3 = "classDiagram", w3 = {
	id: C3,
	detector: /* @__PURE__ */ i((e) => /^\s*classDiagram/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./classDiagram-v2-L25IHNXF-CyGKqNFa.js");
		return {
			id: C3,
			diagram: e
		};
	}, "loader")
}, T3 = "stateDiagram", E3 = {
	id: T3,
	detector: /* @__PURE__ */ i((e) => /^\s*stateDiagram/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./stateDiagram-v2-FJ4FJNEA-BihYmbRo.js");
		return {
			id: T3,
			diagram: e
		};
	}, "loader")
}, D3 = "journey", O3 = {
	id: D3,
	detector: /* @__PURE__ */ i((e) => /^\s*journey/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./journeyDiagram-OPLOXDXO-Chnb4ZV3.js");
		return {
			id: D3,
			diagram: e
		};
	}, "loader")
}, k3 = 4, A3 = 75, j3 = /* @__PURE__ */ i((e) => {
	let t = [];
	for (let n of e.split(/\s+/)) {
		let e = [...n];
		for (; e.length > A3;) t.push(e.slice(0, A3).join("")), e = e.slice(A3);
		e.length > 0 && t.push(e.join(""));
	}
	let n = [], r = "";
	for (let e of t) {
		let t = r ? `${r} ${e}` : e;
		[...t].length > A3 ? (n.push(r), r = e) : r = t;
	}
	if (r && n.push(r), n.length > k3) {
		n.length = k3;
		let e = n[k3 - 1] ?? "";
		n[k3 - 1] = `${[...e].slice(0, A3 - 3).join("")}...`;
	}
	return n;
}, "wrapErrorMessage"), M3 = { draw: /* @__PURE__ */ i((e, t, n, r) => {
	l.debug("rendering svg for syntax error\n");
	let i = Xc(t), a = i.append("g"), o = j3(r?.db.getErrorMessage?.() ?? ""), s = o.length > 0 ? 500 + o.length * 56 : 512;
	i.attr("viewBox", `0 0 2412 ${s}`), Qt(i, 100, s, !0), a.append("path").attr("class", "error-icon").attr("d", "m411.313,123.313c6.25-6.25 6.25-16.375 0-22.625s-16.375-6.25-22.625,0l-32,32-9.375,9.375-20.688-20.688c-12.484-12.5-32.766-12.5-45.25,0l-16,16c-1.261,1.261-2.304,2.648-3.31,4.051-21.739-8.561-45.324-13.426-70.065-13.426-105.867,0-192,86.133-192,192s86.133,192 192,192 192-86.133 192-192c0-24.741-4.864-48.327-13.426-70.065 1.402-1.007 2.79-2.049 4.051-3.31l16-16c12.5-12.492 12.5-32.758 0-45.25l-20.688-20.688 9.375-9.375 32.001-31.999zm-219.313,100.687c-52.938,0-96,43.063-96,96 0,8.836-7.164,16-16,16s-16-7.164-16-16c0-70.578 57.422-128 128-128 8.836,0 16,7.164 16,16s-7.164,16-16,16z"), a.append("path").attr("class", "error-icon").attr("d", "m459.02,148.98c-6.25-6.25-16.375-6.25-22.625,0s-6.25,16.375 0,22.625l16,16c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688 6.25-6.25 6.25-16.375 0-22.625l-16.001-16z"), a.append("path").attr("class", "error-icon").attr("d", "m340.395,75.605c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688 6.25-6.25 6.25-16.375 0-22.625l-16-16c-6.25-6.25-16.375-6.25-22.625,0s-6.25,16.375 0,22.625l15.999,16z"), a.append("path").attr("class", "error-icon").attr("d", "m400,64c8.844,0 16-7.164 16-16v-32c0-8.836-7.156-16-16-16-8.844,0-16,7.164-16,16v32c0,8.836 7.156,16 16,16z"), a.append("path").attr("class", "error-icon").attr("d", "m496,96.586h-32c-8.844,0-16,7.164-16,16 0,8.836 7.156,16 16,16h32c8.844,0 16-7.164 16-16 0-8.836-7.156-16-16-16z"), a.append("path").attr("class", "error-icon").attr("d", "m436.98,75.605c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688l32-32c6.25-6.25 6.25-16.375 0-22.625s-16.375-6.25-22.625,0l-32,32c-6.251,6.25-6.251,16.375-0.001,22.625z"), a.append("text").attr("class", "error-text").attr("x", 1440).attr("y", 250).attr("font-size", "150px").style("text-anchor", "middle").text("Syntax error in text"), a.append("text").attr("class", "error-text").attr("x", 1250).attr("y", 400).attr("font-size", "100px").style("text-anchor", "middle").text(`mermaid version ${n}`), o.forEach((e, t) => {
		a.append("text").attr("class", "error-text").attr("x", 1440).attr("y", 510 + t * 56).attr("font-size", "42px").style("text-anchor", "middle").text(e);
	});
}, "draw") }, N3 = M3, P3, F3 = {
	db: {
		clear() {
			P3 = void 0;
		},
		setErrorMessage(e) {
			P3 = e;
		},
		getErrorMessage() {
			return P3;
		}
	},
	renderer: M3,
	parser: { parse: /* @__PURE__ */ i(() => {}, "parse") }
}, I3 = "flowchart-elk", L3 = {
	id: I3,
	detector: /* @__PURE__ */ i((e, t = {}) => /^\s*flowchart-elk/.test(e) ? (t.layout = "elk", !0) : !1, "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./flowDiagram-MALGAFMO-xzv7R6Rb.js");
		return {
			id: I3,
			diagram: e
		};
	}, "loader")
}, R3 = "timeline", z3 = {
	id: R3,
	detector: /* @__PURE__ */ i((e) => /^\s*timeline/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./timeline-definition-SEUHKTQE-BHzXZgUG.js");
		return {
			id: R3,
			diagram: e
		};
	}, "loader")
}, B3 = "mindmap", V3 = {
	id: B3,
	detector: /* @__PURE__ */ i((e) => /^\s*mindmap/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./mindmap-definition-I2QAS2VK-KzhxkT-h.js");
		return {
			id: B3,
			diagram: e
		};
	}, "loader")
}, H3 = "kanban", U3 = {
	id: H3,
	detector: /* @__PURE__ */ i((e) => /^\s*kanban/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./kanban-definition-BZKZHSQY-D7K-Dhmy.js");
		return {
			id: H3,
			diagram: e
		};
	}, "loader")
}, W3 = "sankey", G3 = {
	id: W3,
	detector: /* @__PURE__ */ i((e) => /^\s*sankey(-beta)?/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./sankeyDiagram-WGJFYUXA-ClYpFBgo.js");
		return {
			id: W3,
			diagram: e
		};
	}, "loader")
}, K3 = "packet", q3 = {
	id: K3,
	detector: /* @__PURE__ */ i((e) => /^\s*packet(-beta)?/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./diagram-DNEMPZML-CmijKPOc.js");
		return {
			id: K3,
			diagram: e
		};
	}, "loader")
}, J3 = "radar", Y3 = {
	id: J3,
	detector: /* @__PURE__ */ i((e) => /^\s*radar-beta/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./diagram-L3MUGCDN-DusQJDTR.js");
		return {
			id: J3,
			diagram: e
		};
	}, "loader")
}, X3 = "block", Z3 = {
	id: X3,
	detector: /* @__PURE__ */ i((e) => /^\s*block(-beta)?/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./blockDiagram-APKKGZFW-C1aLLlgL.js");
		return {
			id: X3,
			diagram: e
		};
	}, "loader")
}, Q3 = "treeView", $3 = {
	id: Q3,
	detector: /* @__PURE__ */ i((e) => /^\s*treeView-beta/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./diagram-XPFHEONP-Cm2IgvKG.js");
		return {
			id: Q3,
			diagram: e
		};
	}, "loader")
}, e6 = "architecture", t6 = {
	id: e6,
	detector: /* @__PURE__ */ i((e) => /^\s*architecture/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./architectureDiagram-YGSQEFNW-DLziZ16Z.js");
		return {
			id: e6,
			diagram: e
		};
	}, "loader")
}, n6 = "eventmodeling", r6 = {
	id: n6,
	detector: /* @__PURE__ */ i((e) => /^\s*eventmodeling/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./diagram-MHCOC4E2-B8D4peML.js");
		return {
			id: n6,
			diagram: e
		};
	}, "loader")
}, i6 = "ishikawa", a6 = {
	id: i6,
	detector: /* @__PURE__ */ i((e) => /^\s*ishikawa(-beta)?\b/i.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./ishikawaDiagram-M35NCXHK-iIh7720Z.js");
		return {
			id: i6,
			diagram: e
		};
	}, "loader")
}, o6 = "venn", s6 = {
	id: o6,
	detector: /* @__PURE__ */ i((e) => /^\s*venn-beta/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./vennDiagram-NNMJR3RB-DiufJJLy.js");
		return {
			id: o6,
			diagram: e
		};
	}, "loader")
}, c6 = "treemap", l6 = {
	id: c6,
	detector: /* @__PURE__ */ i((e) => /^\s*treemap/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./diagram-LA4NIPWU-B7l6Lyu5.js");
		return {
			id: c6,
			diagram: e
		};
	}, "loader")
}, u6 = "usecase", d6 = {
	id: u6,
	detector: /* @__PURE__ */ i((e) => /^\s*usecase-beta(?:\s|$)/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./usecaseDiagram-AFA6YXN4-CEO56yyN.js");
		return {
			id: u6,
			diagram: e
		};
	}, "loader")
}, f6 = "wardley", p6 = {
	id: f6,
	detector: /* @__PURE__ */ i((e) => /^\s*wardley-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./wardleyDiagram-S7YFUSEH-DlWvEBvA.js");
		return {
			id: f6,
			diagram: e
		};
	}, "loader")
}, m6 = "cynefin", h6 = {
	id: m6,
	detector: /* @__PURE__ */ i((e) => /^\s*cynefin-beta(?:[\s:]|$)/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./cynefinDiagram-L36ESFBY-y_-s4DfU.js");
		return {
			id: m6,
			diagram: e
		};
	}, "loader")
}, g6 = "railroad", _6 = {
	id: g6,
	detector: /* @__PURE__ */ i((e) => /^\s*railroad-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./railroadDiagram-MRQ6NCDL-DvZ_mmpW.js");
		return {
			id: g6,
			diagram: e
		};
	}, "loader")
}, v6 = "railroadEbnf", y6 = {
	id: v6,
	detector: /* @__PURE__ */ i((e) => /^\s*railroad-ebnf-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./ebnfDiagram-UZSYDL2S-z7Z1iOgz.js");
		return {
			id: v6,
			diagram: e
		};
	}, "loader")
}, b6 = "railroadAbnf", x6 = {
	id: b6,
	detector: /* @__PURE__ */ i((e) => /^\s*railroad-abnf-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./abnfDiagram-S7VZAUFO-BxX8KJcB.js");
		return {
			id: b6,
			diagram: e
		};
	}, "loader")
}, S6 = "railroadPeg", C6 = {
	id: S6,
	detector: /* @__PURE__ */ i((e) => /^\s*railroad-peg-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./pegDiagram-FD4XPPHP-CmJVHj4x.js");
		return {
			id: S6,
			diagram: e
		};
	}, "loader")
}, w6 = !1, T6 = /* @__PURE__ */ i(() => {
	w6 || (w6 = !0, En("error", F3, (e) => e.toLowerCase().trim() === "error"), En("---", {
		db: { clear: /* @__PURE__ */ i(() => {}, "clear") },
		styles: {},
		renderer: { draw: /* @__PURE__ */ i(() => {}, "draw") },
		parser: { parse: /* @__PURE__ */ i(() => {
			throw Error("Diagrams beginning with --- are not valid. If you were trying to use a YAML front-matter, please ensure that you've correctly opened and closed the YAML front-matter with un-indented `---` blocks");
		}, "parse") },
		init: /* @__PURE__ */ i(() => null, "init")
	}, (e) => e.toLowerCase().trimStart().startsWith("---")), se(L3, V3, t6), se(n3, Q4, U3, w3, o3, u3, f3, m3, b3, S3, i3, e3, z3, c3, E3, O3, g3, G3, q3, v3, Z3, r6, $3, Y3, a6, l6, _6, y6, x6, C6, s6, p6, h6, d6));
}, "addDiagrams"), E6 = /* @__PURE__ */ i(async () => {
	l.debug("Loading registered diagrams");
	let e = (await Promise.allSettled(Object.entries(ae).map(async ([e, { detector: t, loader: n }]) => {
		if (n) try {
			Dn(e);
		} catch {
			try {
				let { diagram: e, id: r } = await n();
				En(r, e, t);
			} catch (t) {
				throw l.error(`Failed to load external diagram with key ${e}. Removing from detectors.`), delete ae[e], t;
			}
		}
	}))).filter((e) => e.status === "rejected");
	if (e.length > 0) {
		l.error(`Failed to load ${e.length} external diagrams`);
		for (let t of e) l.error(t);
		throw Error(`Failed to load ${e.length} external diagrams`);
	}
}, "loadRegisteredDiagrams"), D6 = "graphics-document document";
function O6(e, t) {
	e.attr("role", D6), t !== "" && e.attr("aria-roledescription", t);
}
i(O6, "setA11yDiagramInfo");
function k6(e, t, n, r) {
	if (e.insert !== void 0) {
		if (n) {
			let t = `chart-desc-${r}`;
			e.attr("aria-describedby", t), e.insert("desc", ":first-child").attr("id", t).text(n);
		}
		if (t) {
			let n = `chart-title-${r}`;
			e.attr("aria-labelledby", n), e.insert("title", ":first-child").attr("id", n).text(t);
		}
	}
}
i(k6, "addSVGa11yTitleDescription");
var A6 = class e {
	constructor(e, t, n, r, i) {
		this.type = e, this.text = t, this.db = n, this.parser = r, this.renderer = i;
	}
	static {
		i(this, "Diagram");
	}
	static async fromText(t, n = {}) {
		let r = typeof t == "string" ? {
			raw: t,
			cleaned: t
		} : t, i = z(), a = oe(r.cleaned, i);
		try {
			Dn(a);
		} catch {
			let e = le(a);
			if (!e) throw new ie(`Diagram ${a} not found.`);
			let { id: t, diagram: n } = await e();
			En(t, n);
		}
		let { db: o, parser: s, renderer: c, init: u } = Dn(a);
		s.parser && (s.parser.yy = o), o.clear?.(), u?.(i), n.title && o.setDiagramTitle?.(n.title);
		let d = r.cleaned;
		if (o.preserveCommentsWhenParsing && r.withComments) {
			let e = i.maxTextSize ?? Ve.maxTextSize;
			r.withComments.length > e ? l.warn(`Comment-preserving source exceeds maxTextSize (${r.withComments.length} > ${e}); parsing the comment-stripped text instead. Reported source positions will not account for comment lines.`) : d = r.withComments;
		}
		let f = hd(d) + "\n";
		return r.frontmatterLineOffset && o.setFrontmatterLineOffset?.(r.frontmatterLineOffset), await s.parse(f), new e(a, f, o, s, c);
	}
	async render(e, t) {
		await this.renderer.draw(this.text, e, t, this);
	}
	getParser() {
		return this.parser;
	}
	getType() {
		return this.type;
	}
}, j6 = [], M6 = /* @__PURE__ */ i(() => {
	j6.forEach((e) => {
		e();
	}), j6 = [];
}, "attachFunctions"), N6 = /* @__PURE__ */ i((e) => e.replace(/^\s*%%(?!{)[^\n]+\n?/gm, "").trimStart(), "cleanupComments");
function P6(e) {
	let t = I(e);
	if (!t) return {
		text: e,
		metadata: {}
	};
	let n = t.indent, r = Z2(n ? t.body.split("\n").map((e) => e.startsWith(n) ? e.slice(n.length) : e).join("\n") : t.body, { schema: J2 }) ?? {};
	r = typeof r == "object" && !Array.isArray(r) ? r : {};
	let i = {};
	return r.displayMode && (i.displayMode = r.displayMode.toString()), r.title && (i.title = r.title.toString()), r.config && (i.config = r.config), {
		text: e.slice(t.length),
		metadata: i
	};
}
i(P6, "extractFrontMatter");
var F6 = /* @__PURE__ */ i((e) => e.replace(/\r\n?/g, "\n").replace(/<(\w+)([^>]*)>/g, (e, t, n) => "<" + t + n.replace(/="([^"]*)"/g, "='$1'") + ">"), "cleanupText"), I6 = /* @__PURE__ */ i((e) => {
	let { text: t, metadata: n } = P6(e), { displayMode: r, title: i, config: a = {} } = n;
	return r && (a.gantt ||= {}, a.gantt.displayMode = r), {
		title: i,
		config: a,
		text: t
	};
}, "processFrontmatter"), L6 = /* @__PURE__ */ i((e) => {
	let t = md.detectInit(e) ?? {}, n = md.detectDirective(e, "wrap");
	return Array.isArray(n) ? t.wrap = n.some(({ type: e }) => e === "wrap") : n?.type === "wrap" && (t.wrap = !0), {
		text: Iu(e),
		directive: t
	};
}, "processDirectives");
function R6(e) {
	let t = e, n = F6(e), r = I6(n), i = L6(r.text), a = pd(r.config, i.directive), o = i.text;
	return {
		code: {
			raw: t,
			cleaned: N6(o),
			withComments: o,
			frontmatterLineOffset: n.length > r.text.length ? (n.substring(0, n.length - r.text.length).match(/\n/g) ?? []).length : 0
		},
		title: r.title,
		config: a
	};
}
i(R6, "preprocessDiagram");
function z6(e) {
	let t = new TextEncoder().encode(e), n = Array.from(t, (e) => String.fromCodePoint(e)).join("");
	return btoa(n);
}
i(z6, "toBase64");
var B6 = 5e4, V6 = "graph TB;a[Maximum text size in diagram exceeded];style a fill:#faa", H6 = "sandbox", U6 = "loose", W6 = "http://www.w3.org/2000/svg", G6 = "http://www.w3.org/1999/xlink", K6 = "http://www.w3.org/1999/xhtml", q6 = "100%", J6 = "100%", Y6 = "border:0;margin:0;", X6 = "margin:0", Z6 = "allow-top-navigation-by-user-activation allow-popups", Q6 = "The \"iframe\" tag is not supported by your browser.", $6 = ["foreignobject"], eb = ["dominant-baseline"];
function tb(e) {
	let t = R6(e);
	gt();
	let n;
	try {
		n = oe(t.code.cleaned, z());
	} catch {
		n = void 0;
	}
	return ct(n), ht(t.config ?? {}), t;
}
i(tb, "processAndSetConfigs");
async function nb(e, t) {
	T6();
	try {
		let { code: t, config: n } = tb(e);
		return {
			diagramType: (await A6.fromText(t)).type,
			config: n
		};
	} catch (e) {
		if (t?.suppressErrors) return !1;
		throw e;
	} finally {
		ct(void 0);
	}
}
i(nb, "parse");
var rb = /* @__PURE__ */ i((e, t, n = []) => `.${e} ${t} ${qe(`{ ${n.join(" !important; ")} !important; }`)}`, "cssImportantStyles"), ib = /* @__PURE__ */ i((e, t = /* @__PURE__ */ new Map()) => {
	let n = new CSSStyleSheet();
	if (e.fontFamily !== void 0 && n.insertRule(`:root { --mermaid-font-family: ${e.fontFamily}}`, n.cssRules.length), e.altFontFamily !== void 0 && n.insertRule(`:root { --mermaid-alt-font-family: ${e.altFontFamily}}`, n.cssRules.length), t instanceof Map) {
		let r = St(e) ? ["> *", "span"] : [
			"rect",
			"polygon",
			"ellipse",
			"circle",
			"path"
		];
		t.forEach((e) => {
			Au(e.styles) || r.forEach((t) => {
				n.insertRule(rb(e.id, t, e.styles), n.cssRules.length);
			}), Au(e.textStyles) || n.insertRule(rb(e.id, "tspan", (e?.textStyles || []).map((e) => e.replace("color", "fill"))), n.cssRules.length);
		});
	}
	let r = "";
	if (e.themeCSS !== void 0) {
		if (typeof n.replaceSync == "function") {
			let t = new CSSStyleSheet();
			t.replaceSync(e.themeCSS), r = tn(t) + "\n";
		} else r += `${e.themeCSS}
`;
	}
	return r + tn(n);
}, "createCssStyles"), ab = /* @__PURE__ */ i((e, t) => J4(U4(`${e}{${t}}`), X4([/* @__PURE__ */ i(function(t, n, r, i) {
	if (t.type === "rule" && Array.isArray(t.props)) {
		if (t.parent && t.parent.type === "@keyframes") return;
		t.props = t.props.map((n) => n === e && Array.isArray(t.children) && t.children.every((e) => e.type === "decl" && (/* @__PURE__ */ new Set([
			"font-family",
			"font-size",
			"fill"
		])).has(e.props)) ? n : !n.startsWith(`${e} `) && !n.startsWith(`${e}>`) || n.startsWith(`${e} ||`) ? `${e} ${n}` : n);
	} else t.type.startsWith("@") && ([
		"@media",
		"@supports",
		"@layer",
		"@scope",
		"@container",
		"@starting-style",
		"@keyframes"
	].includes(t.type) || (l.warn(`Removing unsupported at-rule ${t.type} from CSS`), t.type = a4));
}, "addNamespace"), Y4])), "compileCSS"), ob = /* @__PURE__ */ i((e, t, n, r) => ab(r, an(t, ib(e, n), {
	...e.themeVariables,
	theme: e.theme,
	look: e.look
}, r)), "createUserStyles"), sb = /* @__PURE__ */ i((e = "", t, n) => {
	let r = e;
	return !n && !t && (r = r.replace(/marker-end="url\([\d+./:=?A-Za-z-]*?#/g, "marker-end=\"url(#")), r = gd(r), r = r.replace(/<br>/g, "<br/>"), r;
}, "cleanUpSvgCode"), cb = /* @__PURE__ */ i((e = "", t) => `<iframe style="width:${q6};height:${t?.viewBox?.baseVal?.height ? t.viewBox.baseVal.height + "px" : J6};${Y6}" src="data:text/html;charset=UTF-8;base64,${z6(`<body style="${X6}">${e}</body>`)}" sandbox="${Z6}">
  ${Q6}
</iframe>`, "putIntoIFrame"), lb = /* @__PURE__ */ i((e, t, n, r, i) => {
	let a = e.append("div");
	a.attr("id", n), r && a.attr("style", r);
	let o = a.append("svg").attr("id", t).attr("width", "100%").attr("xmlns", W6);
	return i && o.attr("xmlns:xlink", i), o.append("g"), e;
}, "appendDivSvgG");
function ub(e, t) {
	return e.append("iframe").attr("id", t).attr("style", "width: 100%; height: 100%;").attr("sandbox", "");
}
i(ub, "sandboxedIframe");
var db = /* @__PURE__ */ i((e, t, n, r) => {
	e.getElementById(t)?.remove(), e.getElementById(n)?.remove(), e.getElementById(r)?.remove();
}, "removeExistingElements"), fb = /* @__PURE__ */ i(async function(e, t, r) {
	T6();
	let a = tb(t), o = a.code;
	t = o.cleaned;
	let s = z();
	l.debug(s), t.length > (s?.maxTextSize ?? B6) && (t = V6, o = {
		raw: t,
		cleaned: t
	});
	let c = `#${e}`, u = "i" + e, d = "#" + u, f = "d" + e, p = "#" + f, m = /* @__PURE__ */ i(() => {
		let e = V(g ? d : p).node();
		e && "remove" in e && e.remove();
	}, "removeTempElements"), h = V(document.body), g = s.securityLevel === H6, _ = s.securityLevel === U6, v = s.fontFamily;
	r === void 0 ? (db(document, e, f, u), g ? (h = V(ub(V(document.body), u).nodes()[0].contentDocument.body), h.node().style.margin = "0") : h = V("body"), lb(h, e, f)) : (r && (r.innerHTML = ""), g ? (h = V(ub(V(r), u).nodes()[0].contentDocument.body), h.node().style.margin = "0") : h = V(r), lb(h, e, f, `font-family: ${v}`, G6));
	let y, b;
	try {
		y = await A6.fromText(o, { title: a.title });
	} catch (e) {
		if (s.suppressErrorRendering) throw m(), e;
		y = await A6.fromText("error"), b = e, y.db.setErrorMessage?.(ud(e));
	}
	let x = h.select(p).node(), S = y.type, C = x.firstChild, w = C.firstChild, T = ob(s, S, y.renderer.getClasses?.(t, y), c), E = document.createElement("style");
	E.innerHTML = T, C.insertBefore(E, w);
	try {
		await y.renderer.draw(t, e, "12.3.0", y);
	} catch (n) {
		throw s.suppressErrorRendering ? m() : N3.draw(t, e, "12.3.0"), n;
	}
	gb(S, h.select(`${p} svg`), y.db.getAccTitle?.(), y.db.getAccDescription?.());
	let D = (/* @__PURE__ */ i(() => {
		h.select(`[id="${e}"]`).selectAll("foreignobject > *").attr("xmlns", K6);
		let t = h.select(p).node().innerHTML;
		if (l.debug("config.arrowMarkerAbsolute", s.arrowMarkerAbsolute), t = sb(t, g, $e(s.arrowMarkerAbsolute)), g) {
			let e = h.select(p + " svg").node();
			t = cb(t, e);
		} else _ || (t = n.sanitize(t, {
			ADD_TAGS: $6,
			ADD_ATTR: eb,
			HTML_INTEGRATION_POINTS: { foreignobject: !0 }
		}));
		return M6(), t;
	}, "serializeSvg"))();
	if (b) throw b;
	return m(), {
		diagramType: S,
		svg: D,
		bindFunctions: y.db.bindFunctions
	};
}, "renderDiagram"), pb = /* @__PURE__ */ i(async function(e, t, n) {
	try {
		return await fb(e, t, n);
	} finally {
		ct(void 0);
	}
}, "render");
function mb(e = {}) {
	let t = L({}, e);
	t?.fontFamily && !t.themeVariables?.fontFamily && (t.themeVariables ||= {}, t.themeVariables.fontFamily = t.fontFamily), ut(t);
	let n = Je.theme;
	t?.theme && Object.hasOwn(Ie, t.theme) ? t.themeVariables = Ie[t.theme].getThemeVariables(t.themeVariables) : t && (t.theme != null && t.theme !== "null" && (t.theme = n), t.themeVariables = Ie[n].getThemeVariables(t.themeVariables)), u((typeof t == "object" ? lt(t) : ft()).logLevel), T6();
}
i(mb, "initialize");
var hb = /* @__PURE__ */ i((e, t = {}) => {
	let { code: n } = R6(e);
	return A6.fromText(n, t);
}, "getDiagramFromText");
function gb(e, t, n, r) {
	O6(t, e), k6(t, n, r, t.attr("id"));
}
i(gb, "addA11yInfo");
var _b = Object.freeze({
	render: pb,
	parse: nb,
	getDiagramFromText: hb,
	initialize: mb,
	getConfig: z,
	setConfig: pt,
	getSiteConfig: ft,
	updateSiteConfig: dt,
	reset: /* @__PURE__ */ i(() => {
		gt();
	}, "reset"),
	globalReset: /* @__PURE__ */ i(() => {
		gt(Je);
	}, "globalReset"),
	defaultConfig: Je
});
u(z().logLevel), gt(z());
var vb = /* @__PURE__ */ i((e, t, n) => {
	l.warn(e), ld(e) ? (n && n(e.str, e.hash), t.push({
		...e,
		message: e.str,
		error: e
	})) : (n && n(e), e instanceof Error && t.push({
		str: e.message,
		message: e.message,
		hash: e.name,
		error: e
	}));
}, "handleError"), yb = /* @__PURE__ */ i(async function(e = { querySelector: ".mermaid" }) {
	try {
		await bb(e);
	} catch (t) {
		if (ld(t) && l.error(t.str), jb.parseError && jb.parseError(t), !e.suppressErrors) throw l.error("Use the suppressErrors option to suppress these errors"), t;
	}
}, "run"), bb = /* @__PURE__ */ i(async function({ postRenderCallback: e, querySelector: t, nodes: n } = { querySelector: ".mermaid" }) {
	let r = _b.getConfig();
	l.debug(`${e ? "" : "No "}Callback function found`);
	let i;
	if (n) i = n;
	else if (t) i = document.querySelectorAll(t);
	else throw Error("Nodes and querySelector are both undefined");
	l.debug(`Found ${i.length} diagrams`), r?.startOnLoad !== void 0 && (l.debug("Start On Load: " + r?.startOnLoad), _b.updateSiteConfig({ startOnLoad: r?.startOnLoad }));
	let a = new md.InitIDGenerator(r.deterministicIds, r.deterministicIDSeed), o, s = [];
	for (let t of Array.from(i)) {
		if (l.info("Rendering diagram: " + t.id), t.getAttribute("data-processed")) continue;
		t.setAttribute("data-processed", "true");
		let n = `mermaid-${a.next()}`;
		o = t.innerHTML, o = Kf(md.entityDecode(o)).trim().replace(/<br\s*\/?>/gi, "<br/>");
		let r = md.detectInit(o);
		r && l.debug("Detected early reinit: ", r);
		try {
			let { svg: r, bindFunctions: i } = await Ab(n, o, t);
			t.innerHTML = r, e && await e(n), i && i(t);
		} catch (e) {
			vb(e, s, jb.parseError);
		}
	}
	if (s.length > 0) throw s[0];
}, "runThrowsErrors"), xb = /* @__PURE__ */ i(function(e) {
	_b.initialize(e);
}, "initialize"), Sb = /* @__PURE__ */ i(async function(e, t, n) {
	l.warn("mermaid.init is deprecated. Please use run instead."), e && xb(e);
	let r = {
		postRenderCallback: n,
		querySelector: ".mermaid"
	};
	typeof t == "string" ? r.querySelector = t : t && (r.nodes = t instanceof HTMLElement ? [t] : t), await yb(r);
}, "init"), Cb = /* @__PURE__ */ i(async (e, { lazyLoad: t = !0 } = {}) => {
	T6(), se(...e), t === !1 && await E6();
}, "registerExternalDiagrams"), wb = /* @__PURE__ */ i(function() {
	if (jb.startOnLoad) {
		let { startOnLoad: e } = _b.getConfig();
		e && jb.run().catch((e) => l.error("Mermaid failed to initialize", e));
	}
}, "contentLoaded");
typeof document < "u" && window.addEventListener("load", wb, !1);
var Tb = /* @__PURE__ */ i(function(e) {
	jb.parseError = e;
}, "setParseErrorHandler"), Eb = [], Db = !1, Ob = /* @__PURE__ */ i(async () => {
	if (!Db) {
		for (Db = !0; Eb.length > 0;) {
			let e = Eb.shift();
			if (e) try {
				await e();
			} catch (e) {
				l.error("Error executing queue", e);
			}
		}
		Db = !1;
	}
}, "executeQueue"), kb = /* @__PURE__ */ i(async (e, t) => new Promise((n, r) => {
	let a = /* @__PURE__ */ i(() => new Promise((i, a) => {
		_b.parse(e, t).then((e) => {
			i(e), n(e);
		}, (e) => {
			l.error("Error parsing", e), jb.parseError?.(e), a(e), r(e);
		});
	}), "performCall");
	Eb.push(a), Ob().catch(r);
}), "parse"), Ab = /* @__PURE__ */ i((e, t, n) => new Promise((r, a) => {
	let o = /* @__PURE__ */ i(() => new Promise((i, o) => {
		_b.render(e, t, n).then((e) => {
			i(e), r(e);
		}, (e) => {
			l.error("Error parsing", e), jb.parseError?.(e), o(e), a(e);
		});
	}), "performCall");
	Eb.push(o), Ob().catch(a);
}), "render"), jb = {
	startOnLoad: !0,
	mermaidAPI: _b,
	parse: kb,
	render: Ab,
	init: Sb,
	run: yb,
	registerExternalDiagrams: Cb,
	registerLayoutLoaders: vy,
	initialize: xb,
	parseError: void 0,
	contentLoaded: wb,
	setParseErrorHandler: Tb,
	detectType: oe,
	registerIconPacks: El,
	getRegisteredDiagramsMetadata: /* @__PURE__ */ i(() => Object.keys(ae).map((e) => ({ id: e })), "getRegisteredDiagramsMetadata")
}, Mb = jb;
export { Qu as $, wa as $t, Y as A, At as An, El as At, W as B, O as Bn, Ls as Bt, c0 as C, be as Cn, eu as Ct, a0 as D, Ct as Dn, Rl as Dt, Q as E, Gt as En, zl as Et, Bp as F, $t as Fn, Xs as Ft, ad as G, a as Gn, Bs as Gt, Cp as H, w as Hn, Us as Ht, Up as I, Cn as In, Ys as It, pd as J, Hs as Jt, rd as K, i as Kn, Ws as Kt, Hp as L, j as Ln, Is as Lt, Ip as M, fn as Mn, Xc as Mt, Wp as N, bn as Nn, tc as Nt, J as O, zt as On, Ml as Ot, zp as P, gn as Pn, Qs as Pt, fd as Q, Ta as Qt, Gp as R, A as Rn, qs as Rt, o0 as S, _n as Sn, ru as St, l0 as T, xt as Tn, Bl as Tt, Op as U, l as Un, Gs as Ut, kp as V, T as Vn, Rs as Vt, tp as W, o as Wn, zs as Wt, _d as X, Fs as Xt, Xu as Y, Ks as Yt, Ju as Z, Aa as Zt, $v as _, Ve as _n, Vl as _t, my as a, $i as an, Xl as at, yv as b, z as bn, Kl as bt, bv as c, Pi as cn, ql as ct, xv as d, Mb as default, Kt as dn, au as dt, xa as en, md as et, qv as f, dn as fn, ou as ft, m0 as g, xn as gn, Ql as gt, p0 as h, Qt as hn, Ul as ht, by as i, ia as in, Zl as it, q as j, mn as jn, Cl as jt, i0 as k, Jt as kn, Al as kt, vv as l, V as ln, su as lt, y0 as m, Yt as mn, Jl as mt, Z2 as n, va as nn, pu as nt, dy as o, na as on, Wl as ot, Cv as p, on as pn, iu as pt, id as q, Vs as qt, Sy as r, Fi as rn, Gl as rt, py as s, Ni as sn, $l as st, J2 as t, Ca as tn, td as tt, v0 as u, L as un, cu as ut, Dv as v, hn as vn, Yl as vt, d0 as w, It as wn, tu as wt, u0 as x, B as xn, nu as xt, Ev as y, pn as yn, Hl as yt, Pp as z, k as zn, Js as zt };
