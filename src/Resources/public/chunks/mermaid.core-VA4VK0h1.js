import { i as e, t } from "./rolldown-runtime-BIlKYjNY.js";
import { t as n } from "./purify.es-ijrkfYT4.js";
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
		var e = 1e3, t = 6e4, n = 36e5, r = "millisecond", i = "second", a = "minute", o = "hour", s = "week", c = "month", l = "quarter", u = "year", d = "date", f = "Invalid Date", p = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, m = /\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, h = {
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
		}, g = function(e, t, n) {
			var r = String(e);
			return !r || r.length >= t ? e : "" + Array(t + 1 - r.length).join(n) + e;
		}, _ = {
			s: g,
			z: function(e) {
				var t = -e.utcOffset(), n = Math.abs(t), r = Math.floor(n / 60), i = n % 60;
				return (t <= 0 ? "+" : "-") + g(r, 2, "0") + ":" + g(i, 2, "0");
			},
			m: function e(t, n) {
				if (t.date() < n.date()) return -e(n, t);
				var r = 12 * (n.year() - t.year()) + (n.month() - t.month()), i = t.clone().add(r, c), a = n - i < 0, o = t.clone().add(r + (a ? -1 : 1), c);
				return +(-(r + (n - i) / (a ? i - o : o - i)) || 0);
			},
			a: function(e) {
				return e < 0 ? Math.ceil(e) || 0 : Math.floor(e);
			},
			p: function(e) {
				return {
					M: c,
					y: u,
					w: s,
					d: "day",
					D: d,
					h: o,
					m: a,
					s: i,
					ms: r,
					Q: l
				}[e] || String(e || "").toLowerCase().replace(/s$/, "");
			},
			u: function(e) {
				return e === void 0;
			}
		}, v = "en", y = {};
		y[v] = h;
		var b = "$isDayjsObject", x = function(e) {
			return e instanceof T || !(!e || !e[b]);
		}, S = function e(t, n, r) {
			var i;
			if (!t) return v;
			if (typeof t == "string") {
				var a = t.toLowerCase();
				y[a] && (i = a), n && (y[a] = n, i = a);
				var o = t.split("-");
				if (!i && o.length > 1) return e(o[0]);
			} else {
				var s = t.name;
				y[s] = t, i = s;
			}
			return !r && i && (v = i), i || !r && v;
		}, C = function(e, t) {
			if (x(e)) return e.clone();
			var n = typeof t == "object" ? t : {};
			return n.date = e, n.args = arguments, new T(n);
		}, w = _;
		w.l = S, w.i = x, w.w = function(e, t) {
			return C(e, {
				locale: t.$L,
				utc: t.$u,
				x: t.$x,
				$offset: t.$offset
			});
		};
		var T = function() {
			function h(e) {
				this.$L = S(e.locale, null, !0), this.parse(e), this.$x = this.$x || e.x || {}, this[b] = !0;
			}
			var g = h.prototype;
			return g.parse = function(e) {
				this.$d = function(e) {
					var t = e.date, n = e.utc;
					if (t === null) return /* @__PURE__ */ new Date(NaN);
					if (w.u(t)) return /* @__PURE__ */ new Date();
					if (t instanceof Date) return new Date(t);
					if (typeof t == "string" && !/Z$/i.test(t)) {
						var r = t.match(p);
						if (r) {
							var i = r[2] - 1 || 0, a = (r[7] || "0").substring(0, 3);
							return n ? new Date(Date.UTC(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a)) : new Date(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a);
						}
					}
					return new Date(t);
				}(e), this.init();
			}, g.init = function() {
				var e = this.$d;
				this.$y = e.getFullYear(), this.$M = e.getMonth(), this.$D = e.getDate(), this.$W = e.getDay(), this.$H = e.getHours(), this.$m = e.getMinutes(), this.$s = e.getSeconds(), this.$ms = e.getMilliseconds();
			}, g.$utils = function() {
				return w;
			}, g.isValid = function() {
				return this.$d.toString() !== f;
			}, g.isSame = function(e, t) {
				var n = C(e);
				return this.startOf(t) <= n && n <= this.endOf(t);
			}, g.isAfter = function(e, t) {
				return C(e) < this.startOf(t);
			}, g.isBefore = function(e, t) {
				return this.endOf(t) < C(e);
			}, g.$g = function(e, t, n) {
				return w.u(e) ? this[t] : this.set(n, e);
			}, g.unix = function() {
				return Math.floor(this.valueOf() / 1e3);
			}, g.valueOf = function() {
				return this.$d.getTime();
			}, g.startOf = function(e, t) {
				var n = this, r = !!w.u(t) || t, l = w.p(e), f = function(e, t) {
					var i = w.w(n.$u ? Date.UTC(n.$y, t, e) : new Date(n.$y, t, e), n);
					return r ? i : i.endOf("day");
				}, p = function(e, t) {
					return w.w(n.toDate()[e].apply(n.toDate("s"), (r ? [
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
				}, m = this.$W, h = this.$M, g = this.$D, _ = "set" + (this.$u ? "UTC" : "");
				switch (l) {
					case u: return r ? f(1, 0) : f(31, 11);
					case c: return r ? f(1, h) : f(0, h + 1);
					case s:
						var v = this.$locale().weekStart || 0, y = (m < v ? m + 7 : m) - v;
						return f(r ? g - y : g + (6 - y), h);
					case "day":
					case d: return p(_ + "Hours", 0);
					case o: return p(_ + "Minutes", 1);
					case a: return p(_ + "Seconds", 2);
					case i: return p(_ + "Milliseconds", 3);
					default: return this.clone();
				}
			}, g.endOf = function(e) {
				return this.startOf(e, !1);
			}, g.$set = function(e, t) {
				var n, s = w.p(e), l = "set" + (this.$u ? "UTC" : ""), f = (n = {}, n.day = l + "Date", n[d] = l + "Date", n[c] = l + "Month", n[u] = l + "FullYear", n[o] = l + "Hours", n[a] = l + "Minutes", n[i] = l + "Seconds", n[r] = l + "Milliseconds", n)[s], p = s === "day" ? this.$D + (t - this.$W) : t;
				if (s === c || s === u) {
					var m = this.clone().set(d, 1);
					m.$d[f](p), m.init(), this.$d = m.set(d, Math.min(this.$D, m.daysInMonth())).$d;
				} else f && this.$d[f](p);
				return this.init(), this;
			}, g.set = function(e, t) {
				return this.clone().$set(e, t);
			}, g.get = function(e) {
				return this[w.p(e)]();
			}, g.add = function(r, l) {
				var d, f = this;
				r = Number(r);
				var p = w.p(l), m = function(e) {
					var t = C(f);
					return w.w(t.date(t.date() + Math.round(e * r)), f);
				};
				if (p === c) return this.set(c, this.$M + r);
				if (p === u) return this.set(u, this.$y + r);
				if (p === "day") return m(1);
				if (p === s) return m(7);
				var h = (d = {}, d[a] = t, d[o] = n, d[i] = e, d)[p] || 1, g = this.$d.getTime() + r * h;
				return w.w(g, this);
			}, g.subtract = function(e, t) {
				return this.add(-1 * e, t);
			}, g.format = function(e) {
				var t = this, n = this.$locale();
				if (!this.isValid()) return n.invalidDate || f;
				var r = e || "YYYY-MM-DDTHH:mm:ssZ", i = w.z(this), a = this.$H, o = this.$m, s = this.$M, c = n.weekdays, l = n.months, u = n.meridiem, d = function(e, n, i, a) {
					return e && (e[n] || e(t, r)) || i[n].slice(0, a);
				}, p = function(e) {
					return w.s(a % 12 || 12, e, "0");
				}, h = u || function(e, t, n) {
					var r = e < 12 ? "AM" : "PM";
					return n ? r.toLowerCase() : r;
				};
				return r.replace(m, (function(e, r) {
					return r || function(e) {
						switch (e) {
							case "YY": return String(t.$y).slice(-2);
							case "YYYY": return w.s(t.$y, 4, "0");
							case "M": return s + 1;
							case "MM": return w.s(s + 1, 2, "0");
							case "MMM": return d(n.monthsShort, s, l, 3);
							case "MMMM": return d(l, s);
							case "D": return t.$D;
							case "DD": return w.s(t.$D, 2, "0");
							case "d": return String(t.$W);
							case "dd": return d(n.weekdaysMin, t.$W, c, 2);
							case "ddd": return d(n.weekdaysShort, t.$W, c, 3);
							case "dddd": return c[t.$W];
							case "H": return String(a);
							case "HH": return w.s(a, 2, "0");
							case "h": return p(1);
							case "hh": return p(2);
							case "a": return h(a, o, !0);
							case "A": return h(a, o, !1);
							case "m": return String(o);
							case "mm": return w.s(o, 2, "0");
							case "s": return String(t.$s);
							case "ss": return w.s(t.$s, 2, "0");
							case "SSS": return w.s(t.$ms, 3, "0");
							case "Z": return i;
						}
						return null;
					}(e) || i.replace(":", "");
				}));
			}, g.utcOffset = function() {
				return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
			}, g.diff = function(r, d, f) {
				var p, m = this, h = w.p(d), g = C(r), _ = (g.utcOffset() - this.utcOffset()) * t, v = this - g, y = function() {
					return w.m(m, g);
				};
				switch (h) {
					case u:
						p = y() / 12;
						break;
					case c:
						p = y();
						break;
					case l:
						p = y() / 3;
						break;
					case s:
						p = (v - _) / 6048e5;
						break;
					case "day":
						p = (v - _) / 864e5;
						break;
					case o:
						p = v / n;
						break;
					case a:
						p = v / t;
						break;
					case i:
						p = v / e;
						break;
					default: p = v;
				}
				return f ? p : w.a(p);
			}, g.daysInMonth = function() {
				return this.endOf(c).$D;
			}, g.$locale = function() {
				return y[this.$L];
			}, g.locale = function(e, t) {
				if (!e) return this.$L;
				var n = this.clone(), r = S(e, t, !0);
				return r && (n.$L = r), n;
			}, g.clone = function() {
				return w.w(this.$d, this);
			}, g.toDate = function() {
				return new Date(this.valueOf());
			}, g.toJSON = function() {
				return this.isValid() ? this.toISOString() : null;
			}, g.toISOString = function() {
				return this.$d.toISOString();
			}, g.toString = function() {
				return this.$d.toUTCString();
			}, h;
		}(), E = T.prototype;
		return C.prototype = E, [
			["$ms", r],
			["$s", i],
			["$m", a],
			["$H", o],
			["$W", "day"],
			["$M", c],
			["$y", u],
			["$D", d]
		].forEach((function(e) {
			E[e[1]] = function(t) {
				return this.$g(t, e[0], e[1]);
			};
		})), C.extend = function(e, t) {
			return e.$i ||= (e(t, T, C), !0), C;
		}, C.locale = S, C.isDayjs = x, C.unix = function(e) {
			return C(1e3 * e);
		}, C.en = y[v], C.Ls = y, C.p = {}, C;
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
		t += e.slice(n, o) + "\n", r = n = a + 1;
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
}, "getThemeVariables"), et = class {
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
}, tt = /* @__PURE__ */ i((e) => {
	let t = new et();
	return t.calculate(e), t;
}, "getThemeVariables"), nt = class {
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
}, rt = /* @__PURE__ */ i((e) => {
	let t = new nt();
	return t.calculate(e), t;
}, "getThemeVariables"), it = class {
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
}, at = /* @__PURE__ */ i((e) => {
	let t = new it();
	return t.calculate(e), t;
}, "getThemeVariables"), ot = class {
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
}, st = /* @__PURE__ */ i((e) => {
	let t = new ot();
	return t.calculate(e), t;
}, "getThemeVariables"), ct = class {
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
}, lt = {
	base: { getThemeVariables: ge },
	dark: { getThemeVariables: ve },
	default: { getThemeVariables: be },
	forest: { getThemeVariables: Se },
	neutral: { getThemeVariables: we },
	neo: { getThemeVariables: Ee },
	"neo-dark": { getThemeVariables: tt },
	redux: { getThemeVariables: rt },
	"redux-dark": { getThemeVariables: at },
	"redux-color": { getThemeVariables: st },
	"redux-dark-color": { getThemeVariables: /* @__PURE__ */ i((e) => {
		let t = new ct();
		return t.calculate(e), t;
	}, "getThemeVariables") }
}, ut = {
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
}, dt = {
	...ut,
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
	themeVariables: lt.default.getThemeVariables(),
	sequence: {
		...ut.sequence,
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
		theme: ut.class?.theme,
		look: ut.class?.look,
		layout: ut.class?.layout,
		hideEmptyMembersBox: !1,
		hierarchicalNamespaces: !0
	},
	gantt: {
		...ut.gantt,
		tickInterval: void 0,
		useWidth: void 0
	},
	c4: {
		...ut.c4,
		useWidth: void 0,
		personFont: /* @__PURE__ */ i(function() {
			return {
				fontFamily: this.personFontFamily,
				fontSize: this.personFontSize,
				fontWeight: this.personFontWeight
			};
		}, "personFont"),
		flowchart: {
			...ut.flowchart,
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
		...ut.pie,
		useWidth: 984
	},
	xyChart: {
		...ut.xyChart,
		useWidth: void 0
	},
	requirement: {
		...ut.requirement,
		useWidth: void 0
	},
	packet: { ...ut.packet },
	eventmodeling: { ...ut.eventmodeling },
	treeView: {
		...ut.treeView,
		useWidth: void 0
	},
	radar: { ...ut.radar },
	usecase: { ...ut.usecase },
	railroad: {
		...ut.railroad,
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
	ishikawa: { ...ut.ishikawa },
	sankey: {
		...ut.sankey,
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
	venn: { ...ut.venn },
	cynefin: { ...ut.cynefin }
}, ft = /* @__PURE__ */ i((e, t = "") => Object.keys(e).reduce((n, r) => Array.isArray(e[r]) ? n : typeof e[r] == "object" && e[r] !== null ? [
	...n,
	t + r,
	...ft(e[r], "")
] : [...n, t + r], []), "keyify"), pt = new Set(ft(dt, "")), mt = dt, ht = {
	"flowchart-v2": "flowchart",
	"flowchart-elk": "flowchart",
	classDiagram: "class",
	stateDiagram: "state",
	xychart: "xyChart",
	railroadAbnf: "railroad",
	railroadEbnf: "railroad",
	railroadPeg: "railroad"
}, gt = /* @__PURE__ */ i((e) => ht[e] ?? e, "getDiagramConfigKey"), _t = {
	nodeColors: /^#[\da-f]{3,8}$|^rgb\([\d\s%,.]+\)$|^hsl\([\d\s%,.]+\)$|^[a-z]+$/i,
	filenameIcons: /^[\w-]+(?::[\w-]+)?$/,
	extensionIcons: /^[\w-]+(?::[\w-]+)?$/
}, vt = /* @__PURE__ */ i((e, t) => {
	for (let n of Object.keys(e)) {
		let r = e[n];
		(n.startsWith("__") || n.includes("proto") || n.includes("constr") || typeof r != "string" || !t.test(r)) && (l.debug("sanitize deleting dictionary entry:", n, r), delete e[n]);
	}
}, "sanitizeDictionaryConfig"), yt = /* @__PURE__ */ i((e) => {
	if (l.debug("sanitizeDirective called with", e), typeof e == "object" && e) {
		if (Array.isArray(e)) e.forEach((e) => yt(e));
		else {
			for (let t of Object.keys(e)) if (l.debug("Checking key", t), t.startsWith("__") || t.includes("proto") || t.includes("constr") || !pt.has(t) || e[t] == null) l.debug("sanitize deleting key: ", t), delete e[t];
			else if (typeof e[t] == "object") {
				let n = _t[t];
				n ? vt(e[t], n) : (l.debug("sanitizing object", t), yt(e[t]));
			} else for (let n of [
				"themeCSS",
				"fontFamily",
				"altFontFamily"
			]) t.includes(n) && (l.debug("sanitizing css option", t), e[t] = bt(e[t]));
			if (e.themeVariables) for (let t of Object.keys(e.themeVariables)) {
				let n = e.themeVariables[t];
				n?.match && !n.match(/^[\d "#%(),.;A-Za-z]+$/) && (e.themeVariables[t] = "");
			}
			l.debug("After sanitization", e);
		}
	}
}, "sanitizeDirective"), bt = /* @__PURE__ */ i((e) => {
	let t = 0, n = 0;
	for (let r of e) {
		if (t < n) return "{ /* ERROR: Unbalanced CSS */ }";
		r === "{" ? t++ : r === "}" && n++;
	}
	return t === n ? e : "{ /* ERROR: Unbalanced CSS */ }";
}, "sanitizeCss"), xt = Object.freeze(mt), St = [
	"theme",
	"look",
	"layout"
], Ct = /* @__PURE__ */ new Set([
	"classic",
	"handDrawn",
	"neo"
]), wt = /* @__PURE__ */ i((e, t) => e === "theme" ? t === "null" || Object.hasOwn(lt, t) : e !== "look" || Ct.has(t), "isUsableAppearance"), Tt = /* @__PURE__ */ i((e, t, n) => {
	if (e) return [e[t]?.[n], e[n]].find((e) => e !== void 0 && wt(n, e));
}, "readAppearance"), Et = /* @__PURE__ */ i((e) => !(e === !1 || [
	"false",
	"null",
	"0"
].includes(String(e).trim().toLowerCase())), "evaluate"), en = L({}, xt), tn, nn = {}, rn = [], an = L({}, xt), on, sn = /* @__PURE__ */ i((e, t) => {
	if (!on) return;
	let n = [
		t,
		...[...rn].reverse(),
		nn,
		xt
	], r = e[on];
	for (let t of St) for (let i of n) {
		let n = Tt(i, on, t);
		if (n !== void 0) {
			e[t] = n, r?.[t] !== void 0 && (r[t] = n);
			break;
		}
	}
}, "resolveAppearance"), cn = /* @__PURE__ */ i((e, t) => {
	let n = L({}, e), r = {};
	for (let e of t) hn(e), r = L(r, e);
	if (n = L(n, r), sn(n, r), (r.theme || n.theme !== e.theme) && n.theme && Object.hasOwn(lt, n.theme)) {
		let e = L(L({}, tn).themeVariables || {}, r.themeVariables);
		n.themeVariables = lt[n.theme].getThemeVariables(e);
	}
	return an = n, xn(an), an;
}, "updateCurrentConfig"), ln = /* @__PURE__ */ i((e) => {
	on = e === void 0 ? void 0 : gt(e), cn(en, rn);
}, "setDiagramConfigScope"), un = /* @__PURE__ */ i((e) => (en = L({}, xt), en = L(en, e), nn = L({}, e), e.theme && Object.hasOwn(lt, e.theme) && (en.themeVariables = lt[e.theme].getThemeVariables(e.themeVariables)), cn(en, rn), en), "setSiteConfig"), dn = /* @__PURE__ */ i((e) => {
	tn = L({}, e);
}, "saveConfigFromInitialize"), fn = /* @__PURE__ */ i((e) => (en = L(en, e), nn = L(nn, e), cn(en, rn), en), "updateSiteConfig"), pn = /* @__PURE__ */ i(() => L({}, en), "getSiteConfig"), mn = /* @__PURE__ */ i((e) => (cn(an, [e]), z()), "setConfig"), z = /* @__PURE__ */ i(() => L({}, an), "getConfig"), hn = /* @__PURE__ */ i((e) => {
	e && (["secure", ...en.secure ?? []].forEach((t) => {
		Object.hasOwn(e, t) && (l.debug(`Denied attempt to modify a secure key ${t}`, e[t]), delete e[t]);
	}), Object.keys(e).forEach((t) => {
		t.startsWith("__") && delete e[t];
	}), Object.keys(e).forEach((t) => {
		typeof e[t] == "string" && (e[t].includes("<") || e[t].includes(">") || e[t].includes("url(data:")) && delete e[t], typeof e[t] == "object" && hn(e[t]);
	}));
}, "sanitize"), gn = /* @__PURE__ */ i((e) => {
	yt(e), e.fontFamily && !e.themeVariables?.fontFamily && (e.themeVariables = {
		...e.themeVariables,
		fontFamily: e.fontFamily
	}), rn.push(e), cn(en, rn);
}, "addDirective"), _n = /* @__PURE__ */ i((e = en) => {
	rn = [], on = void 0, cn(e, rn);
}, "reset"), vn = {
	LAZY_LOAD_DEPRECATED: "The configuration options lazyLoadedDiagrams and loadExternalDiagramsAtStartup are deprecated. Please use registerExternalDiagrams instead.",
	FLOWCHART_HTML_LABELS_DEPRECATED: "flowchart.htmlLabels is deprecated. Please use global htmlLabels instead."
}, yn = {}, bn = /* @__PURE__ */ i((e) => {
	yn[e] || (l.warn(vn[e]), yn[e] = !0);
}, "issueWarning"), xn = /* @__PURE__ */ i((e) => {
	e && (e.lazyLoadedDiagrams || e.loadExternalDiagramsAtStartup) && bn("LAZY_LOAD_DEPRECATED");
}, "checkConfig"), Sn = /* @__PURE__ */ i(() => {
	let e = {};
	tn && (e = L(e, tn));
	for (let t of rn) e = L(e, t);
	return e;
}, "getUserDefinedConfig"), Cn = /* @__PURE__ */ i((e) => (e.flowchart?.htmlLabels != null && bn("FLOWCHART_HTML_LABELS_DEPRECATED"), Et(e.htmlLabels ?? e.flowchart?.htmlLabels ?? !0)), "getEffectiveHtmlLabels"), wn = /<\/?br\s*\/?>/gi, Tn = new RegExp(wn.source, "i"), En = /* @__PURE__ */ i((e) => e ? lr(e).replace(/\\n/g, "#br#").split("#br#") : [""], "getRows"), er = /* @__PURE__ */ (() => {
	let e = !1;
	return () => {
		e ||= (tr(), !0);
	};
})();
function tr() {
	let e = "data-temp-href-target";
	n.addHook("beforeSanitizeAttributes", (t) => {
		t.tagName === "A" && t.hasAttribute("target") && t.setAttribute(e, t.getAttribute("target") ?? "");
	}), n.addHook("afterSanitizeAttributes", (t) => {
		t.tagName === "A" && t.hasAttribute(e) && (t.setAttribute("target", t.getAttribute(e) ?? ""), t.removeAttribute(e), t.getAttribute("target") === "_blank" && t.setAttribute("rel", "noopener"));
	});
}
i(tr, "setupDompurifyHooks");
var nr = /* @__PURE__ */ i((e) => (er(), n.sanitize(e)), "removeScript"), rr = /* @__PURE__ */ i((e, t) => {
	if (Cn(t)) {
		let n = t.securityLevel;
		n === "antiscript" || n === "strict" || n === "sandbox" ? e = nr(e) : n !== "loose" && (e = lr(e), e = e.replace(/</g, "&lt;").replace(/>/g, "&gt;"), e = e.replace(/=/g, "&equals;"), e = cr(e));
	}
	return e;
}, "sanitizeMore"), ir = /* @__PURE__ */ i((e, t) => e &&= t.dompurifyConfig ? n.sanitize(rr(e, t), t.dompurifyConfig).toString() : n.sanitize(rr(e, t), { FORBID_TAGS: ["style"] }).toString(), "sanitizeText"), ar = /* @__PURE__ */ i((e, t) => typeof e == "string" ? ir(e, t) : e.flat().map((e) => ir(e, t)), "sanitizeTextOrArray"), or = /* @__PURE__ */ i((e) => Tn.test(e), "hasBreaks"), sr = /* @__PURE__ */ i((e) => e.split(wn), "splitBreaks"), cr = /* @__PURE__ */ i((e) => e.replace(/#br#/g, "<br/>"), "placeholderToBreak"), lr = /* @__PURE__ */ i((e) => e.replace(wn, "#br#"), "breakToPlaceholder"), ur = /* @__PURE__ */ i((e) => {
	let t = "";
	return e && (t = window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.search, t = CSS.escape(t)), t;
}, "getUrl"), dr = /* @__PURE__ */ i(function(...e) {
	let t = e.filter((e) => !isNaN(e));
	return Math.max(...t);
}, "getMax"), fr = /* @__PURE__ */ i(function(...e) {
	let t = e.filter((e) => !isNaN(e));
	return Math.min(...t);
}, "getMin"), pr = /* @__PURE__ */ i(function(e) {
	let t = e.split(/(,)/), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e];
		if (r === "," && e > 0 && e + 1 < t.length) {
			let i = t[e - 1], a = t[e + 1];
			hr(i, a) && (r = i + "," + a, e++, n.pop());
		}
		n.push(gr(r));
	}
	return n.join("");
}, "parseGenericTypes"), mr = /* @__PURE__ */ i((e, t) => Math.max(0, e.split(t).length - 1), "countOccurrence"), hr = /* @__PURE__ */ i((e, t) => {
	let n = mr(e, "~"), r = mr(t, "~");
	return n === 1 && r === 1;
}, "shouldCombineSets"), gr = /* @__PURE__ */ i((e) => {
	let t = mr(e, "~"), n = !1;
	if (t <= 1) return e;
	t % 2 != 0 && e.startsWith("~") && (e = e.substring(1), n = !0);
	let r = [...e], i = r.indexOf("~"), a = r.lastIndexOf("~");
	for (; i !== -1 && a !== -1 && i !== a;) r[i] = "<", r[a] = ">", i = r.indexOf("~"), a = r.lastIndexOf("~");
	return n && r.unshift("~"), r.join("");
}, "processSet"), _r = /* @__PURE__ */ i(() => window.MathMLElement !== void 0, "isMathMLSupported"), vr = /\$\$(.*?)\$\$/g, yr = /* @__PURE__ */ i((e) => (e.match(vr)?.length ?? 0) > 0, "hasKatex"), br = /* @__PURE__ */ i(async (e, t) => {
	let n = document.createElement("div");
	n.innerHTML = await Sr(e, t), n.id = "katex-temp", n.style.visibility = "hidden", n.style.position = "absolute", n.style.top = "0", document.querySelector("body")?.insertAdjacentElement("beforeend", n);
	let r = {
		width: n.clientWidth,
		height: n.clientHeight
	};
	return n.remove(), r;
}, "calculateMathMLDimensions"), xr = /* @__PURE__ */ i(async (e, t) => {
	if (!yr(e)) return e;
	if (!(_r() || t.legacyMathML || t.forceLegacyMathML)) return e.replace(vr, "MathML is unsupported in this environment.");
	{
		let { default: n } = await import("./katex-CE72JL_U.js"), r = t.forceLegacyMathML || !_r() && t.legacyMathML ? "htmlAndMathml" : "mathml";
		return e.split(wn).map((e) => yr(e) ? `<div style="display: flex; align-items: center; justify-content: center; white-space: nowrap;">${e}</div>` : `<div>${e}</div>`).join("").replace(vr, (e, t) => n.renderToString(t, {
			throwOnError: !0,
			displayMode: !0,
			output: r
		}).replace(/\n/g, " ").replace(/<annotation.*<\/annotation>/g, ""));
	}
}, "renderKatexUnsanitized"), Sr = /* @__PURE__ */ i(async (e, t) => ir(await xr(e, t), t), "renderKatexSanitized"), Cr = {
	getRows: En,
	sanitizeText: ir,
	sanitizeTextOrArray: ar,
	hasBreaks: or,
	splitBreaks: sr,
	lineBreakRegex: wn,
	removeScript: nr,
	getUrl: ur,
	evaluate: Et,
	getMax: dr,
	getMin: fr
}, wr = /* @__PURE__ */ i(function(e, t) {
	for (let n of t) e.attr(n[0], n[1]);
}, "d3Attrs"), Tr = /* @__PURE__ */ i(function(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	return n ? (r.set("width", "100%"), r.set("style", `max-width: ${t}px;`)) : (r.set("height", e), r.set("width", t)), r;
}, "calculateSvgSizeAttrs"), Er = /* @__PURE__ */ i(function(e, t, n, r) {
	wr(e, Tr(t, n, r));
}, "configureSvgSize"), ei = /* @__PURE__ */ i(function(e, t, n, r) {
	let i = t.node().getBBox(), a = i.width, o = i.height;
	l.info(`SVG bounds: ${a}x${o}`, i);
	let s = 0, c = 0;
	l.info(`Graph bounds: ${s}x${c}`, e), s = a + n * 2, c = o + n * 2, l.info(`Calculated bounds: ${s}x${c}`), Er(t, c, s, r);
	let u = `${i.x - n} ${i.y - n} ${i.width + 2 * n} ${i.height + 2 * n}`;
	t.attr("viewBox", u);
}, "setupGraphViewbox"), ti = {};
function ni(e) {
	return [...e.cssRules].map((e) => e.cssText).join("\n");
}
i(ni, "cssStyleSheetToString");
var ri = /* @__PURE__ */ i((e, t, n, r) => {
	let i = "";
	return e in ti && ti[e] ? i = ti[e]({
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
}, "getStyles"), ii = /* @__PURE__ */ i((e, t) => {
	t !== void 0 && (ti[e] = t);
}, "addStylesForDiagram"), ai = ri, oi = {};
a(oi, {
	clear: () => di,
	getAccDescription: () => hi,
	getAccTitle: () => pi,
	getDiagramTitle: () => _i,
	setAccDescription: () => mi,
	setAccTitle: () => fi,
	setDiagramTitle: () => gi
});
var si = "", ci = "", li = "", ui = /* @__PURE__ */ i((e) => ir(e, z()), "sanitizeText"), di = /* @__PURE__ */ i(() => {
	ci = li = si = "";
}, "clear"), fi = /* @__PURE__ */ i((e) => {
	si = ui(e).replace(/^\s+/g, "");
}, "setAccTitle"), pi = /* @__PURE__ */ i(() => si, "getAccTitle"), mi = /* @__PURE__ */ i((e) => {
	li = ui(e).replace(/\n\s+/g, "\n");
}, "setAccDescription"), hi = /* @__PURE__ */ i(() => li, "getAccDescription"), gi = /* @__PURE__ */ i((e) => {
	ci = ui(e);
}, "setDiagramTitle"), _i = /* @__PURE__ */ i(() => ci, "getDiagramTitle"), vi = l, yi = u, B = z, bi = mn, xi = xt, Si = /* @__PURE__ */ i((e) => ir(e, B()), "sanitizeText"), Ci = ei, wi = /* @__PURE__ */ i(() => oi, "getCommonDb"), Ti = {}, Ei = /* @__PURE__ */ i((e, t, n) => {
	Ti[e] && vi.warn(`Diagram with id ${e} already registered. Overwriting.`), Ti[e] = t, n && ce(e, n), ii(e, t.styles), t.injectUtils?.(vi, yi, B, Si, Ci, wi(), () => {});
}, "registerDiagram"), ea = /* @__PURE__ */ i((e) => {
	if (e in Ti) return Ti[e];
	throw new ta(e);
}, "getDiagram"), ta = class extends Error {
	static {
		i(this, "DiagramNotFoundError");
	}
	constructor(e) {
		super(`Diagram ${e} not found.`);
	}
}, na = { value: () => {} };
function ra() {
	for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
		if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw Error("illegal type: " + r);
		n[r] = [];
	}
	return new ia(n);
}
function ia(e) {
	this._ = e;
}
function aa(e, t) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var n = "", r = e.indexOf(".");
		if (r >= 0 && (n = e.slice(r + 1), e = e.slice(0, r)), e && !t.hasOwnProperty(e)) throw Error("unknown type: " + e);
		return {
			type: e,
			name: n
		};
	});
}
ia.prototype = ra.prototype = {
	constructor: ia,
	on: function(e, t) {
		var n = this._, r = aa(e + "", n), i, a = -1, o = r.length;
		if (arguments.length < 2) {
			for (; ++a < o;) if ((i = (e = r[a]).type) && (i = oa(n[i], e.name))) return i;
		} else {
			if (t != null && typeof t != "function") throw Error("invalid callback: " + t);
			for (; ++a < o;) if (i = (e = r[a]).type) n[i] = sa(n[i], e.name, t);
			else if (t == null) for (i in n) n[i] = sa(n[i], e.name, null);
			return this;
		}
	},
	copy: function() {
		var e = {}, t = this._;
		for (var n in t) e[n] = t[n].slice();
		return new ia(e);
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
function oa(e, t) {
	for (var n = 0, r = e.length, i; n < r; ++n) if ((i = e[n]).name === t) return i.value;
}
function sa(e, t, n) {
	for (var r = 0, i = e.length; r < i; ++r) if (e[r].name === t) {
		e[r] = na, e = e.slice(0, r).concat(e.slice(r + 1));
		break;
	}
	return n != null && e.push({
		name: t,
		value: n
	}), e;
}
var ca = {
	svg: "http://www.w3.org/2000/svg",
	xhtml: "http://www.w3.org/1999/xhtml",
	xlink: "http://www.w3.org/1999/xlink",
	xml: "http://www.w3.org/XML/1998/namespace",
	xmlns: "http://www.w3.org/2000/xmlns/"
};
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/namespace.js
function la(e) {
	var t = e += "", n = t.indexOf(":");
	return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), ca.hasOwnProperty(t) ? {
		space: ca[t],
		local: e
	} : e;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/creator.js
function ua(e) {
	return function() {
		var t = this.ownerDocument, n = this.namespaceURI;
		return n === "http://www.w3.org/1999/xhtml" && t.documentElement.namespaceURI === "http://www.w3.org/1999/xhtml" ? t.createElement(e) : t.createElementNS(n, e);
	};
}
function da(e) {
	return function() {
		return this.ownerDocument.createElementNS(e.space, e.local);
	};
}
function fa(e) {
	var t = la(e);
	return (t.local ? da : ua)(t);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selector.js
function pa() {}
function ma(e) {
	return e == null ? pa : function() {
		return this.querySelector(e);
	};
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selectorAll.js
function ha() {
	return [];
}
function ga(e) {
	return e == null ? ha : function() {
		return this.querySelectorAll(e);
	};
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/matcher.js
function _a(e) {
	return function() {
		return this.matches(e);
	};
}
function va(e) {
	return function(t) {
		return t.matches(e);
	};
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/selectChild.js
var ya = Array.prototype.find;
function ba() {
	return this.firstElementChild;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/selectChildren.js
var xa = Array.prototype.filter;
function Sa() {
	return Array.from(this.children);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/sparse.js
function Ca(e) {
	return Array(e.length);
}
function wa(e, t) {
	this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
wa.prototype = {
	constructor: wa,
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
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/data.js
function Ta(e, t, n, r, i, a) {
	for (var o = 0, s, c = t.length, l = a.length; o < l; ++o) (s = t[o]) ? (s.__data__ = a[o], r[o] = s) : n[o] = new wa(e, a[o]);
	for (; o < c; ++o) (s = t[o]) && (i[o] = s);
}
function Ea(e, t, n, r, i, a, o) {
	var s, c, l = /* @__PURE__ */ new Map(), u = t.length, d = a.length, f = Array(u), p;
	for (s = 0; s < u; ++s) (c = t[s]) && (f[s] = p = o.call(c, c.__data__, s, t) + "", l.has(p) ? i[s] = c : l.set(p, c));
	for (s = 0; s < d; ++s) p = o.call(e, a[s], s, a) + "", (c = l.get(p)) ? (r[s] = c, c.__data__ = a[s], l.delete(p)) : n[s] = new wa(e, a[s]);
	for (s = 0; s < u; ++s) (c = t[s]) && l.get(f[s]) === c && (i[s] = c);
}
function eo(e) {
	return e.__data__;
}
function to(e) {
	return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function no(e, t) {
	return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/attr.js
function ro(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function io(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function ao(e, t) {
	return function() {
		this.setAttribute(e, t);
	};
}
function oo(e, t) {
	return function() {
		this.setAttributeNS(e.space, e.local, t);
	};
}
function so(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
	};
}
function co(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
	};
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/window.js
function lo(e) {
	return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/style.js
function uo(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function fo(e, t, n) {
	return function() {
		this.style.setProperty(e, t, n);
	};
}
function po(e, t, n) {
	return function() {
		var r = t.apply(this, arguments);
		r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
	};
}
function mo(e, t) {
	return e.style.getPropertyValue(t) || lo(e).getComputedStyle(e, null).getPropertyValue(t);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/property.js
function ho(e) {
	return function() {
		delete this[e];
	};
}
function go(e, t) {
	return function() {
		this[e] = t;
	};
}
function _o(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? delete this[e] : this[e] = n;
	};
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/classed.js
function vo(e) {
	return e.trim().split(/^|\s+/);
}
function yo(e) {
	return e.classList || new bo(e);
}
function bo(e) {
	this._node = e, this._names = vo(e.getAttribute("class") || "");
}
bo.prototype = {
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
function xo(e, t) {
	for (var n = yo(e), r = -1, i = t.length; ++r < i;) n.add(t[r]);
}
function So(e, t) {
	for (var n = yo(e), r = -1, i = t.length; ++r < i;) n.remove(t[r]);
}
function Co(e) {
	return function() {
		xo(this, e);
	};
}
function wo(e) {
	return function() {
		So(this, e);
	};
}
function To(e, t) {
	return function() {
		(t.apply(this, arguments) ? xo : So)(this, e);
	};
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/text.js
function Eo() {
	this.textContent = "";
}
function es(e) {
	return function() {
		this.textContent = e;
	};
}
function ts(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.textContent = t ?? "";
	};
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/html.js
function ns() {
	this.innerHTML = "";
}
function rs(e) {
	return function() {
		this.innerHTML = e;
	};
}
function is(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.innerHTML = t ?? "";
	};
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/raise.js
function as() {
	this.nextSibling && this.parentNode.appendChild(this);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/lower.js
function os() {
	this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/insert.js
function ss() {
	return null;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/remove.js
function cs() {
	var e = this.parentNode;
	e && e.removeChild(this);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/clone.js
function ls() {
	var e = this.cloneNode(!1), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function us() {
	var e = this.cloneNode(!0), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function ds(e) {
	return function() {
		var t = this.__on;
		if (t) {
			for (var n = 0, r = -1, i = t.length, a; n < i; ++n) a = t[n], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++r] = a;
			++r ? t.length = r : delete this.__on;
		}
	};
}
function fs(e, t, n) {
	return function() {
		var r = this.__on, i, a = function(e) {
			return function(t) {
				e.call(this, t, this.__data__);
			};
		}(t);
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
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/dispatch.js
function ps(e, t, n) {
	var r = lo(e), i = r.CustomEvent;
	typeof i == "function" ? i = new i(t, n) : (i = r.document.createEvent("Event"), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i);
}
function ms(e, t) {
	return function() {
		return ps(this, e, t);
	};
}
function hs(e, t) {
	return function() {
		return ps(this, e, t.apply(this, arguments));
	};
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/index.js
var gs = [null];
function _s(e, t) {
	this._groups = e, this._parents = t;
}
function vs() {
	return new _s([[document.documentElement]], gs);
}
_s.prototype = vs.prototype = {
	constructor: _s,
	select: 
	// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/select.js
	function(e) {
		typeof e != "function" && (e = ma(e));
		for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = Array(o), c, l, u = 0; u < o; ++u) (c = a[u]) && (l = e.call(c, c.__data__, u, a)) && ("__data__" in c && (l.__data__ = c.__data__), s[u] = l);
		return new _s(r, this._parents);
	},
	selectAll: function(e) {
		e = typeof e == "function" ? function(e) {
			return function() {
				var t = e.apply(this, arguments);
				return t == null ? [] : Array.isArray(t) ? t : Array.from(t);
			};
		}(e) : ga(e);
		for (var t = this._groups, n = t.length, r = [], i = [], a = 0; a < n; ++a) for (var o = t[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && (r.push(e.call(c, c.__data__, l, o)), i.push(c));
		return new _s(r, i);
	},
	selectChild: function(e) {
		return this.select(e == null ? ba : function(e) {
			return function() {
				return ya.call(this.children, e);
			};
		}(typeof e == "function" ? e : va(e)));
	},
	selectChildren: function(e) {
		return this.selectAll(e == null ? Sa : function(e) {
			return function() {
				return xa.call(this.children, e);
			};
		}(typeof e == "function" ? e : va(e)));
	},
	filter: 
	// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/filter.js
	function(e) {
		typeof e != "function" && (e = _a(e));
		for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
		return new _s(r, this._parents);
	},
	data: function(e, t) {
		if (!arguments.length) return Array.from(this, eo);
		var n = t ? Ea : Ta, r = this._parents, i = this._groups;
		typeof e != "function" && (e = function(e) {
			return function() {
				return e;
			};
		}(e));
		for (var a = i.length, o = Array(a), s = Array(a), c = Array(a), l = 0; l < a; ++l) {
			var u = r[l], d = i[l], f = d.length, p = to(e.call(u, u && u.__data__, l, r)), m = p.length, h = s[l] = Array(m), g = o[l] = Array(m);
			n(u, d, h, g, c[l] = Array(f), p, t);
			for (var _ = 0, v = 0, y, b; _ < m; ++_) if (y = h[_]) {
				for (_ >= v && (v = _ + 1); !(b = g[v]) && ++v < m;);
				y._next = b || null;
			}
		}
		return o = new _s(o, r), o._enter = s, o._exit = c, o;
	},
	enter: 
	// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/enter.js
	function() {
		return new _s(this._enter || this._groups.map(Ca), this._parents);
	},
	exit: 
	// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/exit.js
	function() {
		return new _s(this._exit || this._groups.map(Ca), this._parents);
	},
	join: 
	// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/join.js
	function(e, t, n) {
		var r = this.enter(), i = this, a = this.exit();
		return typeof e == "function" ? (r = e(r), r &&= r.selection()) : r = r.append(e + ""), t != null && (i = t(i), i &&= i.selection()), n == null ? a.remove() : n(a), r && i ? r.merge(i).order() : i;
	},
	merge: 
	// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/merge.js
	function(e) {
		for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, i = n.length, a = r.length, o = Math.min(i, a), s = Array(i), c = 0; c < o; ++c) for (var l = n[c], u = r[c], d = l.length, f = s[c] = Array(d), p, m = 0; m < d; ++m) (p = l[m] || u[m]) && (f[m] = p);
		for (; c < i; ++c) s[c] = n[c];
		return new _s(s, this._parents);
	},
	selection: function() {
		return this;
	},
	order: 
	// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/order.js
	function() {
		for (var e = this._groups, t = -1, n = e.length; ++t < n;) for (var r = e[t], i = r.length - 1, a = r[i], o; --i >= 0;) (o = r[i]) && (a && o.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(o, a), a = o);
		return this;
	},
	sort: 
	// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/sort.js
	function(e) {
		e ||= no;
		function t(t, n) {
			return t && n ? e(t.__data__, n.__data__) : !t - !n;
		}
		for (var n = this._groups, r = n.length, i = Array(r), a = 0; a < r; ++a) {
			for (var o = n[a], s = o.length, c = i[a] = Array(s), l, u = 0; u < s; ++u) (l = o[u]) && (c[u] = l);
			c.sort(t);
		}
		return new _s(i, this._parents).order();
	},
	call: 
	// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/call.js
	function() {
		var e = arguments[0];
		return arguments[0] = this, e.apply(null, arguments), this;
	},
	nodes: 
	// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/nodes.js
	function() {
		return Array.from(this);
	},
	node: 
	// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/node.js
	function() {
		for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length; i < a; ++i) {
			var o = r[i];
			if (o) return o;
		}
		return null;
	},
	size: 
	// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/size.js
	function() {
		let e = 0;
		for (let t of this) ++e;
		return e;
	},
	empty: 
	// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/empty.js
	function() {
		return !this.node();
	},
	each: 
	// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/each.js
	function(e) {
		for (var t = this._groups, n = 0, r = t.length; n < r; ++n) for (var i = t[n], a = 0, o = i.length, s; a < o; ++a) (s = i[a]) && e.call(s, s.__data__, a, i);
		return this;
	},
	attr: function(e, t) {
		var n = la(e);
		if (arguments.length < 2) {
			var r = this.node();
			return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
		}
		return this.each((t == null ? n.local ? io : ro : typeof t == "function" ? n.local ? co : so : n.local ? oo : ao)(n, t));
	},
	style: function(e, t, n) {
		return arguments.length > 1 ? this.each((t == null ? uo : typeof t == "function" ? po : fo)(e, t, n ?? "")) : mo(this.node(), e);
	},
	property: function(e, t) {
		return arguments.length > 1 ? this.each((t == null ? ho : typeof t == "function" ? _o : go)(e, t)) : this.node()[e];
	},
	classed: function(e, t) {
		var n = vo(e + "");
		if (arguments.length < 2) {
			for (var r = yo(this.node()), i = -1, a = n.length; ++i < a;) if (!r.contains(n[i])) return !1;
			return !0;
		}
		return this.each((typeof t == "function" ? To : t ? Co : wo)(n, t));
	},
	text: function(e) {
		return arguments.length ? this.each(e == null ? Eo : (typeof e == "function" ? ts : es)(e)) : this.node().textContent;
	},
	html: function(e) {
		return arguments.length ? this.each(e == null ? ns : (typeof e == "function" ? is : rs)(e)) : this.node().innerHTML;
	},
	raise: function() {
		return this.each(as);
	},
	lower: function() {
		return this.each(os);
	},
	append: 
	// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/append.js
	function(e) {
		var t = typeof e == "function" ? e : fa(e);
		return this.select(function() {
			return this.appendChild(t.apply(this, arguments));
		});
	},
	insert: function(e, t) {
		var n = typeof e == "function" ? e : fa(e), r = t == null ? ss : typeof t == "function" ? t : ma(t);
		return this.select(function() {
			return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
		});
	},
	remove: function() {
		return this.each(cs);
	},
	clone: function(e) {
		return this.select(e ? us : ls);
	},
	datum: 
	// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/datum.js
	function(e) {
		return arguments.length ? this.property("__data__", e) : this.node().__data__;
	},
	on: function(e, t, n) {
		var r = (e + "").trim().split(/^|\s+/).map(function(e) {
			var t = "", n = e.indexOf(".");
			return n >= 0 && (t = e.slice(n + 1), e = e.slice(0, n)), {
				type: e,
				name: t
			};
		}), i, a = r.length, o;
		if (arguments.length < 2) {
			var s = this.node().__on;
			if (s) {
				for (var c = 0, l = s.length, u; c < l; ++c) for (i = 0, u = s[c]; i < a; ++i) if ((o = r[i]).type === u.type && o.name === u.name) return u.value;
			}
		} else {
			for (s = t ? fs : ds, i = 0; i < a; ++i) this.each(s(r[i], t, n));
			return this;
		}
	},
	dispatch: function(e, t) {
		return this.each((typeof t == "function" ? hs : ms)(e, t));
	},
	[Symbol.iterator]: 
	// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/iterator.js
	function* () {
		for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length, o; i < a; ++i) (o = r[i]) && (yield o);
	}
};
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/select.js
function V(e) {
	return typeof e == "string" ? new _s([[document.querySelector(e)]], [document.documentElement]) : new _s([[e]], gs);
}
// node_modules/.pnpm/d3-color@3.1.0/node_modules/d3-color/src/define.js
function ys(e, t, n) {
	e.prototype = t.prototype = n, n.constructor = e;
}
function bs(e, t) {
	var n = Object.create(e.prototype);
	for (var r in t) n[r] = t[r];
	return n;
}
// node_modules/.pnpm/d3-color@3.1.0/node_modules/d3-color/src/color.js
function xs() {}
var Ss = .7, Cs = 1 / Ss, ws = "\\s*([+-]?\\d+)\\s*", Ts = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Es = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", ec = /^#([0-9a-f]{3,8})$/, tc = RegExp(`^rgb\\(${ws},${ws},${ws}\\)$`), nc = RegExp(`^rgb\\(${Es},${Es},${Es}\\)$`), rc = RegExp(`^rgba\\(${ws},${ws},${ws},${Ts}\\)$`), ic = RegExp(`^rgba\\(${Es},${Es},${Es},${Ts}\\)$`), ac = RegExp(`^hsl\\(${Ts},${Es},${Es}\\)$`), oc = RegExp(`^hsla\\(${Ts},${Es},${Es},${Ts}\\)$`), sc = {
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
ys(xs, uc, {
	copy(e) {
		return Object.assign(new this.constructor(), this, e);
	},
	displayable() {
		return this.rgb().displayable();
	},
	hex: cc,
	formatHex: cc,
	formatHex8: function() {
		return this.rgb().formatHex8();
	},
	formatHsl: function() {
		return Sc(this).formatHsl();
	},
	formatRgb: lc,
	toString: lc
});
function cc() {
	return this.rgb().formatHex();
}
function lc() {
	return this.rgb().formatRgb();
}
function uc(e) {
	var t, n;
	return e = (e + "").trim().toLowerCase(), (t = ec.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? dc(t) : n === 3 ? new hc(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? fc(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? fc(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = tc.exec(e)) ? new hc(t[1], t[2], t[3], 1) : (t = nc.exec(e)) ? new hc(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = rc.exec(e)) ? fc(t[1], t[2], t[3], t[4]) : (t = ic.exec(e)) ? fc(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = ac.exec(e)) ? xc(t[1], t[2] / 100, t[3] / 100, 1) : (t = oc.exec(e)) ? xc(t[1], t[2] / 100, t[3] / 100, t[4]) : sc.hasOwnProperty(e) ? dc(sc[e]) : e === "transparent" ? new hc(NaN, NaN, NaN, 0) : null;
}
function dc(e) {
	return new hc(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function fc(e, t, n, r) {
	return r <= 0 && (e = t = n = NaN), new hc(e, t, n, r);
}
function pc(e) {
	return e instanceof xs || (e = uc(e)), e ? (e = e.rgb(), new hc(e.r, e.g, e.b, e.opacity)) : new hc();
}
function mc(e, t, n, r) {
	return arguments.length === 1 ? pc(e) : new hc(e, t, n, r ?? 1);
}
function hc(e, t, n, r) {
	this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
ys(hc, mc, bs(xs, {
	brighter(e) {
		return e = e == null ? Cs : Cs ** +e, new hc(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? Ss : Ss ** +e, new hc(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	rgb() {
		return this;
	},
	clamp() {
		return new hc(yc(this.r), yc(this.g), yc(this.b), vc(this.opacity));
	},
	displayable() {
		return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
	},
	hex: gc,
	formatHex: gc,
	formatHex8: function() {
		return `#${bc(this.r)}${bc(this.g)}${bc(this.b)}${bc((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
	},
	formatRgb: _c,
	toString: _c
}));
function gc() {
	return `#${bc(this.r)}${bc(this.g)}${bc(this.b)}`;
}
function _c() {
	let e = vc(this.opacity);
	return `${e === 1 ? "rgb(" : "rgba("}${yc(this.r)}, ${yc(this.g)}, ${yc(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function vc(e) {
	return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function yc(e) {
	return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function bc(e) {
	return ((e = yc(e)) < 16 ? "0" : "") + e.toString(16);
}
function xc(e, t, n, r) {
	return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Cc(e, t, n, r);
}
function Sc(e) {
	if (e instanceof Cc) return new Cc(e.h, e.s, e.l, e.opacity);
	if (e instanceof xs || (e = uc(e)), !e) return new Cc();
	if (e instanceof Cc) return e;
	e = e.rgb();
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = Math.min(t, n, r), a = Math.max(t, n, r), o = NaN, s = a - i, c = (a + i) / 2;
	return s ? (o = t === a ? (n - r) / s + (n < r) * 6 : n === a ? (r - t) / s + 2 : (t - n) / s + 4, s /= c < .5 ? a + i : 2 - a - i, o *= 60) : s = c > 0 && c < 1 ? 0 : o, new Cc(o, s, c, e.opacity);
}
function Cc(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
ys(Cc, function(e, t, n, r) {
	return arguments.length === 1 ? Sc(e) : new Cc(e, t, n, r ?? 1);
}, bs(xs, {
	brighter(e) {
		return e = e == null ? Cs : Cs ** +e, new Cc(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? Ss : Ss ** +e, new Cc(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < .5 ? n : 1 - n) * t, i = 2 * n - r;
		return new hc(Ec(e >= 240 ? e - 240 : e + 120, i, r), Ec(e, i, r), Ec(e < 120 ? e + 240 : e - 120, i, r), this.opacity);
	},
	clamp() {
		return new Cc(wc(this.h), Tc(this.s), Tc(this.l), vc(this.opacity));
	},
	displayable() {
		return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
	},
	formatHsl() {
		let e = vc(this.opacity);
		return `${e === 1 ? "hsl(" : "hsla("}${wc(this.h)}, ${Tc(this.s) * 100}%, ${Tc(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
	}
}));
function wc(e) {
	return (e = (e || 0) % 360) < 0 ? e + 360 : e;
}
function Tc(e) {
	return Math.max(0, Math.min(1, e || 0));
}
function Ec(e, t, n) {
	return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/constant.js
var el = (e) => () => e;
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/color.js
function tl(e, t) {
	return function(n) {
		return e + n * t;
	};
}
function nl(e, t) {
	var n = t - e;
	return n ? tl(e, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n) : el(isNaN(e) ? t : e);
}
function rl(e) {
	return (e = +e) == 1 ? il : function(t, n) {
		return n - t ? function(e, t, n) {
			return e **= +n, t = t ** +n - e, n = 1 / n, function(r) {
				return (e + r * t) ** +n;
			};
		}(t, n, e) : el(isNaN(t) ? n : t);
	};
}
function il(e, t) {
	var n = t - e;
	return n ? tl(e, n) : el(isNaN(e) ? t : e);
}
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/rgb.js
var al = (function e(t) {
	var n = rl(t);
	function r(e, t) {
		var r = n((e = mc(e)).r, (t = mc(t)).r), i = n(e.g, t.g), a = n(e.b, t.b), o = il(e.opacity, t.opacity);
		return function(t) {
			return e.r = r(t), e.g = i(t), e.b = a(t), e.opacity = o(t), e + "";
		};
	}
	return r.gamma = e, r;
})(1);
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/number.js
function ol(e, t) {
	return e = +e, t = +t, function(n) {
		return e * (1 - n) + t * n;
	};
}
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/string.js
var sl = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, cl = new RegExp(sl.source, "g");
function ll(e, t) {
	var n = sl.lastIndex = cl.lastIndex = 0, r, i, a, o = -1, s = [], c = [];
	for (e += "", t += ""; (r = sl.exec(e)) && (i = cl.exec(t));) (a = i.index) > n && (a = t.slice(n, a), s[o] ? s[o] += a : s[++o] = a), (r = r[0]) === (i = i[0]) ? s[o] ? s[o] += i : s[++o] = i : (s[++o] = null, c.push({
		i: o,
		x: ol(r, i)
	})), n = cl.lastIndex;
	return n < t.length && (a = t.slice(n), s[o] ? s[o] += a : s[++o] = a), s.length < 2 ? c[0] ? function(e) {
		return function(t) {
			return e(t) + "";
		};
	}(c[0].x) : function(e) {
		return function() {
			return e;
		};
	}(t) : (t = c.length, function(e) {
		for (var n = 0, r; n < t; ++n) s[(r = c[n]).i] = r.x(e);
		return s.join("");
	});
}
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/transform/decompose.js
var ul = 180 / Math.PI, dl = {
	translateX: 0,
	translateY: 0,
	rotate: 0,
	skewX: 0,
	scaleX: 1,
	scaleY: 1
};
function fl(e, t, n, r, i, a) {
	var o, s, c;
	return (o = Math.sqrt(e * e + t * t)) && (e /= o, t /= o), (c = e * n + t * r) && (n -= e * c, r -= t * c), (s = Math.sqrt(n * n + r * r)) && (n /= s, r /= s, c /= s), e * r < t * n && (e = -e, t = -t, c = -c, o = -o), {
		translateX: i,
		translateY: a,
		rotate: Math.atan2(t, e) * ul,
		skewX: Math.atan(c) * ul,
		scaleX: o,
		scaleY: s
	};
}
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/transform/parse.js
var pl;
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/transform/index.js
function ml(e, t, n, r) {
	function i(e) {
		return e.length ? e.pop() + " " : "";
	}
	function a(e, r, i, a, o, s) {
		if (e !== i || r !== a) {
			var c = o.push("translate(", null, t, null, n);
			s.push({
				i: c - 4,
				x: ol(e, i)
			}, {
				i: c - 2,
				x: ol(r, a)
			});
		} else (i || a) && o.push("translate(" + i + t + a + n);
	}
	function o(e, t, n, a) {
		e === t ? t && n.push(i(n) + "rotate(" + t + r) : (e - t > 180 ? t += 360 : t - e > 180 && (e += 360), a.push({
			i: n.push(i(n) + "rotate(", null, r) - 2,
			x: ol(e, t)
		}));
	}
	function s(e, t, n, a) {
		e === t ? t && n.push(i(n) + "skewX(" + t + r) : a.push({
			i: n.push(i(n) + "skewX(", null, r) - 2,
			x: ol(e, t)
		});
	}
	function c(e, t, n, r, a, o) {
		if (e !== n || t !== r) {
			var s = a.push(i(a) + "scale(", null, ",", null, ")");
			o.push({
				i: s - 4,
				x: ol(e, n)
			}, {
				i: s - 2,
				x: ol(t, r)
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
var hl = ml(function(e) {
	let t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
	return t.isIdentity ? dl : fl(t.a, t.b, t.c, t.d, t.e, t.f);
}, "px, ", "px)", "deg)"), gl = ml(function(e) {
	return e == null || ((pl ||= document.createElementNS("http://www.w3.org/2000/svg", "g")).setAttribute("transform", e), !(e = pl.transform.baseVal.consolidate())) ? dl : (e = e.matrix, fl(e.a, e.b, e.c, e.d, e.e, e.f));
}, ", ", ")", ")"), _l = 0, vl = 0, yl = 0, bl = 1e3, xl, Sl, Cl = 0, wl = 0, Tl = 0, El = typeof performance == "object" && performance.now ? performance : Date, eu = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
	setTimeout(e, 17);
};
function tu() {
	return wl ||= (eu(nu), El.now() + Tl);
}
function nu() {
	wl = 0;
}
function ru() {
	this._call = this._time = this._next = null;
}
ru.prototype = iu.prototype = {
	constructor: ru,
	restart: function(e, t, n) {
		if (typeof e != "function") throw TypeError("callback is not a function");
		n = (n == null ? tu() : +n) + (t == null ? 0 : +t), !this._next && Sl !== this && (Sl ? Sl._next = this : xl = this, Sl = this), this._call = e, this._time = n, lu();
	},
	stop: function() {
		this._call && (this._call = null, this._time = 1e400, lu());
	}
};
function iu(e, t, n) {
	var r = new ru();
	return r.restart(e, t, n), r;
}
function au() {
	tu(), ++_l;
	for (var e = xl, t; e;) (t = wl - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
	--_l;
}
function ou() {
	wl = (Cl = El.now()) + Tl, _l = vl = 0;
	try {
		au();
	} finally {
		_l = 0, cu(), wl = 0;
	}
}
function su() {
	var e = El.now(), t = e - Cl;
	t > bl && (Tl -= t, Cl = e);
}
function cu() {
	for (var e, t = xl, n, r = 1e400; t;) t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : xl = n);
	Sl = e, lu(r);
}
function lu(e) {
	_l || (vl &&= clearTimeout(vl), e - wl > 24 ? (e < 1e400 && (vl = setTimeout(ou, e - El.now() - Tl)), yl &&= clearInterval(yl)) : (yl ||= (Cl = El.now(), setInterval(su, bl)), _l = 1, eu(ou)));
}
// node_modules/.pnpm/d3-timer@3.0.1/node_modules/d3-timer/src/timeout.js
function uu(e, t, n) {
	var r = new ru();
	return t = t == null ? 0 : +t, r.restart((n) => {
		r.stop(), e(n + t);
	}, t, n), r;
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/schedule.js
var du = ra("start", "end", "cancel", "interrupt"), fu = [];
function pu(e, t, n, r, i, a) {
	var o = e.__transition;
	if (!o) e.__transition = {};
	else if (n in o) return;
	_u(e, n, {
		name: t,
		index: r,
		group: i,
		on: du,
		tween: fu,
		time: a.time,
		delay: a.delay,
		duration: a.duration,
		ease: a.ease,
		timer: null,
		state: 0
	});
}
function mu(e, t) {
	var n = gu(e, t);
	if (n.state > 0) throw Error("too late; already scheduled");
	return n;
}
function hu(e, t) {
	var n = gu(e, t);
	if (n.state > 3) throw Error("too late; already running");
	return n;
}
function gu(e, t) {
	var n = e.__transition;
	if (!n || !(n = n[t])) throw Error("transition not found");
	return n;
}
function _u(e, t, n) {
	var r = e.__transition, i;
	r[t] = n, n.timer = iu(function(e) {
		n.state = 1, n.timer.restart(a, n.delay, n.time), n.delay <= e && a(e - n.delay);
	}, 0, n.time);
	function a(c) {
		var l, u, d, f;
		if (n.state !== 1) return s();
		for (l in r) if ((f = r[l]).name === n.name) {
			if (f.state === 3) return uu(a);
			f.state === 4 ? (f.state = 6, f.timer.stop(), f.on.call("interrupt", e, e.__data__, f.index, f.group), delete r[l]) : +l < t && (f.state = 6, f.timer.stop(), f.on.call("cancel", e, e.__data__, f.index, f.group), delete r[l]);
		}
		if (uu(function() {
			n.state === 3 && (n.state = 4, n.timer.restart(o, n.delay, n.time), o(c));
		}), n.state = 2, n.on.call("start", e, e.__data__, n.index, n.group), n.state === 2) {
			for (n.state = 3, i = Array(d = n.tween.length), l = 0, u = -1; l < d; ++l) (f = n.tween[l].value.call(e, e.__data__, n.index, n.group)) && (i[++u] = f);
			i.length = u + 1;
		}
	}
	function o(t) {
		for (var r = t < n.duration ? n.ease.call(null, t / n.duration) : (n.timer.restart(s), n.state = 5, 1), a = -1, o = i.length; ++a < o;) i[a].call(e, r);
		n.state === 5 && (n.on.call("end", e, e.__data__, n.index, n.group), s());
	}
	function s() {
		for (var i in n.state = 6, n.timer.stop(), delete r[t], r) return;
		delete e.__transition;
	}
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/interrupt.js
function vu(e, t) {
	var n = e.__transition, r, i, a = !0, o;
	if (n) {
		for (o in t = t == null ? null : t + "", n) (r = n[o]).name === t ? (i = r.state > 2 && r.state < 5, r.state = 6, r.timer.stop(), r.on.call(i ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[o]) : a = !1;
		a && delete e.__transition;
	}
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/tween.js
function yu(e, t) {
	var n, r;
	return function() {
		var i = hu(this, e), a = i.tween;
		if (a !== n) {
			r = n = a;
			for (var o = 0, s = r.length; o < s; ++o) if (r[o].name === t) {
				(r = r.slice()).splice(o, 1);
				break;
			}
		}
		i.tween = r;
	};
}
function bu(e, t, n) {
	var r, i;
	if (typeof n != "function") throw Error();
	return function() {
		var a = hu(this, e), o = a.tween;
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
function xu(e, t, n) {
	var r = e._id;
	return e.each(function() {
		var e = hu(this, r);
		(e.value ||= {})[t] = n.apply(this, arguments);
	}), function(e) {
		return gu(e, r).value[t];
	};
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/interpolate.js
function Su(e, t) {
	var n;
	return (typeof t == "number" ? ol : t instanceof uc ? al : (n = uc(t)) ? (t = n, al) : ll)(e, t);
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/attr.js
function Cu(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function wu(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function Tu(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = this.getAttribute(e);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function Eu(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = this.getAttributeNS(e.space, e.local);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function ed(e, t, n) {
	var r, i, a;
	return function() {
		var o, s = n(this), c;
		return s == null ? void this.removeAttribute(e) : (o = this.getAttribute(e), c = s + "", o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s)));
	};
}
function td(e, t, n) {
	var r, i, a;
	return function() {
		var o, s = n(this), c;
		return s == null ? void this.removeAttributeNS(e.space, e.local) : (o = this.getAttributeNS(e.space, e.local), c = s + "", o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s)));
	};
}
function nd(e, t) {
	var n, r;
	function i() {
		var i = t.apply(this, arguments);
		return i !== r && (n = (r = i) && function(e, t) {
			return function(n) {
				this.setAttributeNS(e.space, e.local, t.call(this, n));
			};
		}(e, i)), n;
	}
	return i._value = t, i;
}
function rd(e, t) {
	var n, r;
	function i() {
		var i = t.apply(this, arguments);
		return i !== r && (n = (r = i) && function(e, t) {
			return function(n) {
				this.setAttribute(e, t.call(this, n));
			};
		}(e, i)), n;
	}
	return i._value = t, i;
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/delay.js
function id(e, t) {
	return function() {
		mu(this, e).delay = +t.apply(this, arguments);
	};
}
function ad(e, t) {
	return t = +t, function() {
		mu(this, e).delay = t;
	};
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/duration.js
function od(e, t) {
	return function() {
		hu(this, e).duration = +t.apply(this, arguments);
	};
}
function sd(e, t) {
	return t = +t, function() {
		hu(this, e).duration = t;
	};
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/ease.js
function cd(e, t) {
	if (typeof t != "function") throw Error();
	return function() {
		hu(this, e).ease = t;
	};
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/easeVarying.js
function ld(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		if (typeof n != "function") throw Error();
		hu(this, e).ease = n;
	};
}
function ud(e, t, n) {
	var r, i, a = (t + "").trim().split(/^|\s+/).every(function(e) {
		var t = e.indexOf(".");
		return t >= 0 && (e = e.slice(0, t)), !e || e === "start";
	}) ? mu : hu;
	return function() {
		var o = a(this, e), s = o.on;
		s !== r && (i = (r = s).copy()).on(t, n), o.on = i;
	};
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/remove.js
function dd(e) {
	return function() {
		var t = this.parentNode;
		for (var n in this.__transition) if (+n !== e) return;
		t && t.removeChild(this);
	};
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/selection.js
var fd = vs.prototype.constructor;
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/style.js
function pd(e, t) {
	var n, r, i;
	return function() {
		var a = mo(this, e), o = (this.style.removeProperty(e), mo(this, e));
		return a === o ? null : a === n && o === r ? i : i = t(n = a, r = o);
	};
}
function md(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function hd(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = mo(this, e);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function gd(e, t, n) {
	var r, i, a;
	return function() {
		var o = mo(this, e), s = n(this), c = s + "";
		return s ?? (c = s = (this.style.removeProperty(e), mo(this, e))), o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s));
	};
}
function _d(e, t) {
	var n, r, i, a = "style." + t, o = "end." + a, s;
	return function() {
		var c = hu(this, e), l = c.on, u = c.value[a] == null ? s ||= md(t) : void 0;
		(l !== n || i !== u) && (r = (n = l).copy()).on(o, i = u), c.on = r;
	};
}
function vd(e, t, n) {
	var r, i;
	function a() {
		var a = t.apply(this, arguments);
		return a !== i && (r = (i = a) && function(e, t, n) {
			return function(r) {
				this.style.setProperty(e, t.call(this, r), n);
			};
		}(e, a, n)), r;
	}
	return a._value = t, a;
}
function yd(e) {
	var t, n;
	function r() {
		var r = e.apply(this, arguments);
		return r !== n && (t = (n = r) && function(e) {
			return function(t) {
				this.textContent = e.call(this, t);
			};
		}(r)), t;
	}
	return r._value = e, r;
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/index.js
var bd = 0;
function xd(e, t, n, r) {
	this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function Sd() {
	return ++bd;
}
var Cd = vs.prototype;
xd.prototype = {
	constructor: xd,
	select: 
	// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/select.js
	function(e) {
		var t = this._name, n = this._id;
		typeof e != "function" && (e = ma(e));
		for (var r = this._groups, i = r.length, a = Array(i), o = 0; o < i; ++o) for (var s = r[o], c = s.length, l = a[o] = Array(c), u, d, f = 0; f < c; ++f) (u = s[f]) && (d = e.call(u, u.__data__, f, s)) && ("__data__" in u && (d.__data__ = u.__data__), l[f] = d, pu(l[f], t, n, f, l, gu(u, n)));
		return new xd(a, this._parents, t, n);
	},
	selectAll: 
	// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/selectAll.js
	function(e) {
		var t = this._name, n = this._id;
		typeof e != "function" && (e = ga(e));
		for (var r = this._groups, i = r.length, a = [], o = [], s = 0; s < i; ++s) for (var c = r[s], l = c.length, u, d = 0; d < l; ++d) if (u = c[d]) {
			for (var f = e.call(u, u.__data__, d, c), p, m = gu(u, n), h = 0, g = f.length; h < g; ++h) (p = f[h]) && pu(p, t, n, h, f, m);
			a.push(f), o.push(u);
		}
		return new xd(a, o, t, n);
	},
	selectChild: Cd.selectChild,
	selectChildren: Cd.selectChildren,
	filter: 
	// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/filter.js
	function(e) {
		typeof e != "function" && (e = _a(e));
		for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
		return new xd(r, this._parents, this._name, this._id);
	},
	merge: 
	// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/merge.js
	function(e) {
		if (e._id !== this._id) throw Error();
		for (var t = this._groups, n = e._groups, r = t.length, i = n.length, a = Math.min(r, i), o = Array(r), s = 0; s < a; ++s) for (var c = t[s], l = n[s], u = c.length, d = o[s] = Array(u), f, p = 0; p < u; ++p) (f = c[p] || l[p]) && (d[p] = f);
		for (; s < r; ++s) o[s] = t[s];
		return new xd(o, this._parents, this._name, this._id);
	},
	selection: function() {
		return new fd(this._groups, this._parents);
	},
	transition: 
	// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/transition.js
	function() {
		for (var e = this._name, t = this._id, n = Sd(), r = this._groups, i = r.length, a = 0; a < i; ++a) for (var o = r[a], s = o.length, c, l = 0; l < s; ++l) if (c = o[l]) {
			var u = gu(c, t);
			pu(c, e, n, l, o, {
				time: u.time + u.delay + u.duration,
				delay: 0,
				duration: u.duration,
				ease: u.ease
			});
		}
		return new xd(r, this._parents, e, n);
	},
	call: Cd.call,
	nodes: Cd.nodes,
	node: Cd.node,
	size: Cd.size,
	empty: Cd.empty,
	each: Cd.each,
	on: function(e, t) {
		var n = this._id;
		return arguments.length < 2 ? gu(this.node(), n).on.on(e) : this.each(ud(n, e, t));
	},
	attr: function(e, t) {
		var n = la(e), r = n === "transform" ? gl : Su;
		return this.attrTween(e, typeof t == "function" ? (n.local ? td : ed)(n, r, xu(this, "attr." + e, t)) : t == null ? (n.local ? wu : Cu)(n) : (n.local ? Eu : Tu)(n, r, t));
	},
	attrTween: function(e, t) {
		var n = "attr." + e;
		if (arguments.length < 2) return (n = this.tween(n)) && n._value;
		if (t == null) return this.tween(n, null);
		if (typeof t != "function") throw Error();
		var r = la(e);
		return this.tween(n, (r.local ? nd : rd)(r, t));
	},
	style: function(e, t, n) {
		var r = (e += "") == "transform" ? hl : Su;
		return t == null ? this.styleTween(e, pd(e, r)).on("end.style." + e, md(e)) : typeof t == "function" ? this.styleTween(e, gd(e, r, xu(this, "style." + e, t))).each(_d(this._id, e)) : this.styleTween(e, hd(e, r, t), n).on("end.style." + e, null);
	},
	styleTween: function(e, t, n) {
		var r = "style." + (e += "");
		if (arguments.length < 2) return (r = this.tween(r)) && r._value;
		if (t == null) return this.tween(r, null);
		if (typeof t != "function") throw Error();
		return this.tween(r, vd(e, t, n ?? ""));
	},
	text: function(e) {
		return this.tween("text", typeof e == "function" ? function(e) {
			return function() {
				var t = e(this);
				this.textContent = t ?? "";
			};
		}(xu(this, "text", e)) : function(e) {
			return function() {
				this.textContent = e;
			};
		}(e == null ? "" : e + ""));
	},
	textTween: function(e) {
		var t = "text";
		if (arguments.length < 1) return (t = this.tween(t)) && t._value;
		if (e == null) return this.tween(t, null);
		if (typeof e != "function") throw Error();
		return this.tween(t, yd(e));
	},
	remove: function() {
		return this.on("end.remove", dd(this._id));
	},
	tween: function(e, t) {
		var n = this._id;
		if (e += "", arguments.length < 2) {
			for (var r = gu(this.node(), n).tween, i = 0, a = r.length, o; i < a; ++i) if ((o = r[i]).name === e) return o.value;
			return null;
		}
		return this.each((t == null ? yu : bu)(n, e, t));
	},
	delay: function(e) {
		var t = this._id;
		return arguments.length ? this.each((typeof e == "function" ? id : ad)(t, e)) : gu(this.node(), t).delay;
	},
	duration: function(e) {
		var t = this._id;
		return arguments.length ? this.each((typeof e == "function" ? od : sd)(t, e)) : gu(this.node(), t).duration;
	},
	ease: function(e) {
		var t = this._id;
		return arguments.length ? this.each(cd(t, e)) : gu(this.node(), t).ease;
	},
	easeVarying: function(e) {
		if (typeof e != "function") throw Error();
		return this.each(ld(this._id, e));
	},
	end: 
	// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/end.js
	function() {
		var e, t, n = this, r = n._id, i = n.size();
		return new Promise(function(a, o) {
			var s = { value: o }, c = { value: function() {
				--i === 0 && a();
			} };
			n.each(function() {
				var n = hu(this, r), i = n.on;
				i !== e && ((t = (e = i).copy())._.cancel.push(s), t._.interrupt.push(s), t._.end.push(c)), n.on = t;
			}), i === 0 && a();
		});
	},
	[Symbol.iterator]: Cd[Symbol.iterator]
};
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/selection/transition.js
var wd = {
	time: null,
	delay: 0,
	duration: 250,
	ease: 
	// node_modules/.pnpm/d3-ease@3.0.1/node_modules/d3-ease/src/cubic.js
	function(e) {
		return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
	}
};
function Td(e, t) {
	for (var n; !(n = e.__transition) || !(n = n[t]);) if (!(e = e.parentNode)) throw Error(`transition ${t} not found`);
	return n;
}
vs.prototype.interrupt = function(e) {
	return this.each(function() {
		vu(this, e);
	});
}, vs.prototype.transition = function(e) {
	var t, n;
	e instanceof xd ? (t = e._id, e = e._name) : (t = Sd(), (n = wd).time = tu(), e = e == null ? null : e + "");
	for (var r = this._groups, i = r.length, a = 0; a < i; ++a) for (var o = r[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && pu(c, e, t, l, o, n || Td(c, t));
	return new xd(r, this._parents, e, t);
};
// node_modules/.pnpm/d3-brush@3.0.0/node_modules/d3-brush/src/brush.js
var { abs: Ed, max: ef, min: tf } = Math;
["w", "e"].map(nf), ["n", "s"].map(nf), [
	"n",
	"w",
	"e",
	"s",
	"nw",
	"ne",
	"sw",
	"se"
].map(nf);
function nf(e) {
	return { type: e };
}
// node_modules/.pnpm/d3-path@3.1.0/node_modules/d3-path/src/path.js
var rf = Math.PI, af = 2 * rf, of = 1e-6, sf = af - of;
function cf(e) {
	this._ += e[0];
	for (let t = 1, n = e.length; t < n; ++t) this._ += arguments[t] + e[t];
}
function lf(e) {
	let t = Math.floor(e);
	if (!(t >= 0)) throw Error(`invalid digits: ${e}`);
	if (t > 15) return cf;
	let n = 10 ** t;
	return function(e) {
		this._ += e[0];
		for (let t = 1, r = e.length; t < r; ++t) this._ += Math.round(arguments[t] * n) / n + e[t];
	};
}
var uf = class {
	constructor(e) {
		this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = e == null ? cf : lf(e);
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
		if (e = +e, t = +t, n = +n, r = +r, (i = +i) < 0) throw Error(`negative radius: ${i}`);
		let a = this._x1, o = this._y1, s = n - e, c = r - t, l = a - e, u = o - t, d = l * l + u * u;
		if (this._x1 === null) this._append`M${this._x1 = e},${this._y1 = t}`;
		else if (d > of) {
			if (!(Math.abs(u * s - c * l) > of) || !i) this._append`L${this._x1 = e},${this._y1 = t}`;
			else {
				let f = n - a, p = r - o, m = s * s + c * c, h = f * f + p * p, g = Math.sqrt(m), _ = Math.sqrt(d), v = i * Math.tan((rf - Math.acos((m + d - h) / (2 * g * _))) / 2), y = v / _, b = v / g;
				Math.abs(y - 1) > of && this._append`L${e + y * l},${t + y * u}`, this._append`A${i},${i},0,0,${+(u * f > l * p)},${this._x1 = e + b * s},${this._y1 = t + b * c}`;
			}
		}
	}
	arc(e, t, n, r, i, a) {
		if (e = +e, t = +t, n = +n, a = !!a, n < 0) throw Error(`negative radius: ${n}`);
		let o = n * Math.cos(r), s = n * Math.sin(r), c = e + o, l = t + s, u = 1 ^ a, d = a ? r - i : i - r;
		this._x1 === null ? this._append`M${c},${l}` : (Math.abs(this._x1 - c) > of || Math.abs(this._y1 - l) > of) && this._append`L${c},${l}`, n && (d < 0 && (d = d % af + af), d > sf ? this._append`A${n},${n},0,1,${u},${e - o},${t - s}A${n},${n},0,1,${u},${this._x1 = c},${this._y1 = l}` : d > of && this._append`A${n},${n},0,${+(d >= rf)},${u},${this._x1 = e + n * Math.cos(i)},${this._y1 = t + n * Math.sin(i)}`);
	}
	rect(e, t, n, r) {
		this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +t}h${n = +n}v${+r}h${-n}Z`;
	}
	toString() {
		return this._;
	}
};
uf.prototype;
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/constant.js
function df(e) {
	return function() {
		return e;
	};
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/math.js
var ff = Math.abs, pf = Math.atan2, mf = Math.cos, hf = Math.max, gf = Math.min, _f = Math.sin, vf = Math.sqrt, yf = 1e-12, bf = Math.PI, xf = bf / 2, Sf = 2 * bf;
function Cf(e) {
	return e > 1 ? 0 : e < -1 ? bf : Math.acos(e);
}
function wf(e) {
	return e >= 1 ? xf : e <= -1 ? -xf : Math.asin(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/path.js
function Tf(e) {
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
	}, () => new uf(t);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/array.js
function Ef(e) {
	return typeof e == "object" && "length" in e ? e : Array.from(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/linear.js
function ep(e) {
	this._context = e;
}
ep.prototype = {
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
function tp(e) {
	return new ep(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/point.js
function np(e) {
	return e[0];
}
function rp(e) {
	return e[1];
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/line.js
function ip(e, t) {
	var n = df(!0), r = null, i = tp, a = null, o = Tf(s);
	e = typeof e == "function" ? e : e === void 0 ? np : df(e), t = typeof t == "function" ? t : t === void 0 ? rp : df(t);
	function s(s) {
		var c, l = (s = Ef(s)).length, u, d = !1, f;
		for (r ?? (a = i(f = o())), c = 0; c <= l; ++c) !(c < l && n(u = s[c], c, s)) === d && ((d = !d) ? a.lineStart() : a.lineEnd()), d && a.point(+e(u, c, s), +t(u, c, s));
		if (f) return a = null, f + "" || null;
	}
	return s.x = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : df(+t), s) : e;
	}, s.y = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : df(+e), s) : t;
	}, s.defined = function(e) {
		return arguments.length ? (n = typeof e == "function" ? e : df(!!e), s) : n;
	}, s.curve = function(e) {
		return arguments.length ? (i = e, r != null && (a = i(r)), s) : i;
	}, s.context = function(e) {
		return arguments.length ? (e == null ? r = a = null : a = i(r = e), s) : r;
	}, s;
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/bump.js
var ap = class {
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
function op(e) {
	return new ap(e, !0);
}
function sp(e) {
	return new ap(e, !1);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/noop.js
function cp() {}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/basis.js
function lp(e, t, n) {
	e._context.bezierCurveTo((2 * e._x0 + e._x1) / 3, (2 * e._y0 + e._y1) / 3, (e._x0 + 2 * e._x1) / 3, (e._y0 + 2 * e._y1) / 3, (e._x0 + 4 * e._x1 + t) / 6, (e._y0 + 4 * e._y1 + n) / 6);
}
function up(e) {
	this._context = e;
}
up.prototype = {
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
			case 3: lp(this, this._x1, this._y1);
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
			default: lp(this, e, t);
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
};
function dp(e) {
	return new up(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/basisClosed.js
function fp(e) {
	this._context = e;
}
fp.prototype = {
	areaStart: cp,
	areaEnd: cp,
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
			default: lp(this, e, t);
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
};
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/basisOpen.js
function pp(e) {
	this._context = e;
}
pp.prototype = {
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
			default: lp(this, e, t);
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
};
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/bundle.js
function mp(e, t) {
	this._basis = new up(e), this._beta = t;
}
mp.prototype = {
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
var hp = (function e(t) {
	function n(e) {
		return t === 1 ? new up(e) : new mp(e, t);
	}
	return n.beta = function(t) {
		return e(+t);
	}, n;
})(.85);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/cardinal.js
function gp(e, t, n) {
	e._context.bezierCurveTo(e._x1 + e._k * (e._x2 - e._x0), e._y1 + e._k * (e._y2 - e._y0), e._x2 + e._k * (e._x1 - t), e._y2 + e._k * (e._y1 - n), e._x2, e._y2);
}
function _p(e, t) {
	this._context = e, this._k = (1 - t) / 6;
}
_p.prototype = {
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
			case 3: gp(this, this._x1, this._y1);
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
			default: gp(this, e, t);
		}
		this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var vp = (function e(t) {
	function n(e) {
		return new _p(e, t);
	}
	return n.tension = function(t) {
		return e(+t);
	}, n;
})(0);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/cardinalClosed.js
function yp(e, t) {
	this._context = e, this._k = (1 - t) / 6;
}
yp.prototype = {
	areaStart: cp,
	areaEnd: cp,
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
			default: gp(this, e, t);
		}
		this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var bp = (function e(t) {
	function n(e) {
		return new yp(e, t);
	}
	return n.tension = function(t) {
		return e(+t);
	}, n;
})(0);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/cardinalOpen.js
function xp(e, t) {
	this._context = e, this._k = (1 - t) / 6;
}
xp.prototype = {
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
			default: gp(this, e, t);
		}
		this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var Sp = (function e(t) {
	function n(e) {
		return new xp(e, t);
	}
	return n.tension = function(t) {
		return e(+t);
	}, n;
})(0);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/catmullRom.js
function Cp(e, t, n) {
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
function wp(e, t) {
	this._context = e, this._alpha = t;
}
wp.prototype = {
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
			default: Cp(this, e, t);
		}
		this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var Tp = (function e(t) {
	function n(e) {
		return t ? new wp(e, t) : new _p(e, 0);
	}
	return n.alpha = function(t) {
		return e(+t);
	}, n;
})(.5);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/catmullRomClosed.js
function Ep(e, t) {
	this._context = e, this._alpha = t;
}
Ep.prototype = {
	areaStart: cp,
	areaEnd: cp,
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
			default: Cp(this, e, t);
		}
		this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var em = (function e(t) {
	function n(e) {
		return t ? new Ep(e, t) : new yp(e, 0);
	}
	return n.alpha = function(t) {
		return e(+t);
	}, n;
})(.5);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/catmullRomOpen.js
function tm(e, t) {
	this._context = e, this._alpha = t;
}
tm.prototype = {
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
			default: Cp(this, e, t);
		}
		this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var nm = (function e(t) {
	function n(e) {
		return t ? new tm(e, t) : new xp(e, 0);
	}
	return n.alpha = function(t) {
		return e(+t);
	}, n;
})(.5);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/linearClosed.js
function rm(e) {
	this._context = e;
}
rm.prototype = {
	areaStart: cp,
	areaEnd: cp,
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
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/monotone.js
function im(e) {
	return e < 0 ? -1 : 1;
}
function am(e, t, n) {
	var r = e._x1 - e._x0, i = t - e._x1, a = (e._y1 - e._y0) / (r || i < 0 && -0), o = (n - e._y1) / (i || r < 0 && -0), s = (a * i + o * r) / (r + i);
	return (im(a) + im(o)) * Math.min(Math.abs(a), Math.abs(o), .5 * Math.abs(s)) || 0;
}
function om(e, t) {
	var n = e._x1 - e._x0;
	return n ? (3 * (e._y1 - e._y0) / n - t) / 2 : t;
}
function sm(e, t, n) {
	var r = e._x0, i = e._y0, a = e._x1, o = e._y1, s = (a - r) / 3;
	e._context.bezierCurveTo(r + s, i + s * t, a - s, o - s * n, a, o);
}
function cm(e) {
	this._context = e;
}
cm.prototype = {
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
			case 3: sm(this, this._t0, om(this, this._t0));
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
					this._point = 3, sm(this, om(this, n = am(this, e, t)), n);
					break;
				default: sm(this, this._t0, n = am(this, e, t));
			}
			this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t, this._t0 = n;
		}
	}
};
function lm(e) {
	this._context = new um(e);
}
(lm.prototype = Object.create(cm.prototype)).point = function(e, t) {
	cm.prototype.point.call(this, t, e);
};
function um(e) {
	this._context = e;
}
um.prototype = {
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
function dm(e) {
	return new cm(e);
}
function fm(e) {
	return new lm(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/natural.js
function pm(e) {
	this._context = e;
}
pm.prototype = {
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
			else for (var r = mm(e), i = mm(t), a = 0, o = 1; o < n; ++a, ++o) this._context.bezierCurveTo(r[0][a], i[0][a], r[1][a], i[1][a], e[o], t[o]);
		}
		(this._line || this._line !== 0 && n === 1) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null;
	},
	point: function(e, t) {
		this._x.push(+e), this._y.push(+t);
	}
};
function mm(e) {
	var t, n = e.length - 1, r, i = Array(n), a = Array(n), o = Array(n);
	for (i[0] = 0, a[0] = 2, o[0] = e[0] + 2 * e[1], t = 1; t < n - 1; ++t) i[t] = 1, a[t] = 4, o[t] = 4 * e[t] + 2 * e[t + 1];
	for (i[n - 1] = 2, a[n - 1] = 7, o[n - 1] = 8 * e[n - 1] + e[n], t = 1; t < n; ++t) r = i[t] / a[t - 1], a[t] -= r, o[t] -= r * o[t - 1];
	for (i[n - 1] = o[n - 1] / a[n - 1], t = n - 2; t >= 0; --t) i[t] = (o[t] - i[t + 1]) / a[t];
	for (a[n - 1] = (e[n] + i[n - 1]) / 2, t = 0; t < n - 1; ++t) a[t] = 2 * e[t + 1] - i[t + 1];
	return [i, a];
}
function hm(e) {
	return new pm(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/step.js
function gm(e, t) {
	this._context = e, this._t = t;
}
gm.prototype = {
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
function _m(e) {
	return new gm(e, .5);
}
function vm(e) {
	return new gm(e, 0);
}
function ym(e) {
	return new gm(e, 1);
}
// node_modules/.pnpm/d3-zoom@3.0.0/node_modules/d3-zoom/src/transform.js
function bm(e, t, n) {
	this.k = e, this.x = t, this.y = n;
}
bm.prototype = {
	constructor: bm,
	scale: function(e) {
		return e === 1 ? this : new bm(this.k * e, this.x, this.y);
	},
	translate: function(e, t) {
		return e === 0 & t === 0 ? this : new bm(this.k, this.x + this.k * e, this.y + this.k * t);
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
var xm = new bm(1, 0, 0);
(function(e) {
	for (; !e.__zoom;) if (!(e = e.parentNode)) return xm;
	return e.__zoom;
}).prototype = bm.prototype;
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-OHR5NZHT.mjs
var Sm = /* @__PURE__ */ i((e) => {
	let { securityLevel: t } = B(), n = V("body");
	return t === "sandbox" && (n = V((V(`#i${e}`).node()?.contentDocument ?? document).body)), n.select(`#${e}`);
}, "selectSvgElement"), Cm = Object.freeze({
	left: 0,
	top: 0,
	width: 16,
	height: 16
}), wm = Object.freeze({
	rotate: 0,
	vFlip: !1,
	hFlip: !1
}), Tm = Object.freeze({
	...Cm,
	...wm
}), Em = Object.freeze({
	...Tm,
	body: "",
	hidden: !1
}), eh = Object.freeze({
	width: null,
	height: null
}), th = Object.freeze({
	...eh,
	...wm
}), nh = (e, t, n, r = "") => {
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
		return t && !rh(a) ? null : a;
	}
	let a = i[0], o = a.split("-");
	if (o.length > 1) {
		let e = {
			provider: r,
			prefix: o.shift(),
			name: o.join("-")
		};
		return t && !rh(e) ? null : e;
	}
	if (n && r === "") {
		let e = {
			provider: r,
			prefix: "",
			name: a
		};
		return t && !rh(e, n) ? null : e;
	}
	return null;
}, rh = (e, t) => e ? !!((t && e.prefix === "" || e.prefix) && e.name) : !1;
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/icon/transformations.js
function ih(e, t) {
	let n = {};
	!e.hFlip != !t.hFlip && (n.hFlip = !0), !e.vFlip != !t.vFlip && (n.vFlip = !0);
	let r = ((e.rotate || 0) + (t.rotate || 0)) % 4;
	return r && (n.rotate = r), n;
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/icon/merge.js
function ah(e, t) {
	let n = ih(e, t);
	for (let r in Em) r in wm ? r in e && !(r in n) && (n[r] = wm[r]) : r in t ? n[r] = t[r] : r in e && (n[r] = e[r]);
	return n;
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/icon-set/tree.js
function oh(e, t) {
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
function sh(e, t, n) {
	let r = e.icons, i = e.aliases || Object.create(null), a = {};
	function o(e) {
		a = ah(r[e] || i[e], a);
	}
	return o(t), n.forEach(o), ah(e, a);
}
function ch(e, t) {
	if (e.icons[t]) return sh(e, t, []);
	let n = oh(e, [t])[t];
	return n ? sh(e, t, n) : null;
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/svg/size.js
var lh = /(-?[0-9.]*[0-9]+[0-9.]*)/g, uh = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function dh(e, t, n) {
	if (t === 1) return e;
	if (n ||= 100, typeof e == "number") return Math.ceil(e * t * n) / n;
	if (typeof e != "string") return e;
	let r = e.split(lh);
	if (r === null || !r.length) return e;
	let i = [], a = r.shift(), o = uh.test(a);
	for (;;) {
		if (o) {
			let e = parseFloat(a);
			isNaN(e) ? i.push(a) : i.push(Math.ceil(e * t * n) / n);
		} else i.push(a);
		if ((a = r.shift()) === void 0) return i.join("");
		o = !o;
	}
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/svg/defs.js
function fh(e, t = "defs") {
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
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/svg/build.js
var ph = (e) => e === "unset" || e === "undefined" || e === "none";
function mh(e, t) {
	let n = {
		...Tm,
		...e
	}, r = {
		...th,
		...t
	}, i = {
		left: n.left,
		top: n.top,
		width: n.width,
		height: n.height
	}, a = n.body;
	[n, r].forEach((e) => {
		let t = [], n = e.hFlip, r = e.vFlip, o = e.rotate, s;
		switch (n ? r ? o += 2 : (t.push("translate(" + (i.width + i.left).toString() + " " + (0 - i.top).toString() + ")"), t.push("scale(-1 1)"), i.top = i.left = 0) : r && (t.push("translate(" + (0 - i.left).toString() + " " + (i.height + i.top).toString() + ")"), t.push("scale(1 -1)"), i.top = i.left = 0), o < 0 && (o -= Math.floor(o / 4) * 4), o %= 4) {
			case 1:
				s = i.height / 2 + i.top, t.unshift("rotate(90 " + s.toString() + " " + s.toString() + ")");
				break;
			case 2:
				t.unshift("rotate(180 " + (i.width / 2 + i.left).toString() + " " + (i.height / 2 + i.top).toString() + ")");
				break;
			case 3: s = i.width / 2 + i.left, t.unshift("rotate(-90 " + s.toString() + " " + s.toString() + ")");
		}
		o % 2 == 1 && (i.left !== i.top && (s = i.left, i.left = i.top, i.top = s), i.width !== i.height && (s = i.width, i.width = i.height, i.height = s)), t.length && (a = function(e, t, n) {
			let r = fh(e);
			return function(e, t) {
				return e ? "<defs>" + e + "</defs>" + t : t;
			}(r.defs, t + r.content + n);
		}(a, "<g transform=\"" + t.join(" ") + "\">", "</g>"));
	});
	let o = r.width, s = r.height, c = i.width, l = i.height, u, d;
	o === null ? (d = s === null ? "1em" : s === "auto" ? l : s, u = dh(d, c / l)) : (u = o === "auto" ? c : o, d = s === null ? dh(u, l / c) : s === "auto" ? l : s);
	let f = {}, p = (e, t) => {
		ph(t) || (f[e] = t.toString());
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
var hh = /\sid="(\S+)"/g, gh = /* @__PURE__ */ new Map();
function _h(e) {
	let t = [], n;
	for (; n = hh.exec(e);) t.push(n[1]);
	if (!t.length) return e;
	let r = "suffix" + (Math.random() * 16777216 | Date.now()).toString(16);
	return t.forEach((t) => {
		let n = function(e) {
			e = e.replace(/[0-9]+$/, "") || "a";
			let t = gh.get(e) || 0;
			return gh.set(e, t + 1), t ? `${e}${t}` : e;
		}(t), i = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		e = e.replace(RegExp("([#;\"])(" + i + ")([\")]|\\.[a-z])", "g"), "$1" + n + r + "$3");
	}), e = e.replace(new RegExp(r, "g"), "");
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/svg/html.js
function vh(e, t) {
	let n = e.indexOf("xlink:") === -1 ? "" : " xmlns:xlink=\"http://www.w3.org/1999/xlink\"";
	for (let e in t) n += " " + e + "=\"" + t[e] + "\"";
	return "<svg xmlns=\"http://www.w3.org/2000/svg\"" + n + ">" + e + "</svg>";
}
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-R3KSYZAL.mjs
var yh = {
	body: "<g><rect width=\"80\" height=\"80\" style=\"fill: #087ebf; stroke-width: 0px;\"/><text transform=\"translate(21.16 64.67)\" style=\"fill: #fff; font-family: ArialMT, Arial; font-size: 67.75px;\"><tspan x=\"0\" y=\"0\">?</tspan></text></g>",
	height: 80,
	width: 80
}, bh = /* @__PURE__ */ new Map(), xh = /* @__PURE__ */ new Map(), Sh = /* @__PURE__ */ i((e) => {
	for (let t of e) {
		if (!t.name) throw Error("Invalid icon loader. Must have a \"name\" property with non-empty string value.");
		if (l.debug("Registering icon pack:", t.name), "loader" in t) xh.set(t.name, t.loader);
		else if ("icons" in t) bh.set(t.name, t.icons);
		else throw l.error("Invalid icon loader:", t), Error("Invalid icon loader. Must have either \"icons\" or \"loader\" property.");
	}
}, "registerIconPacks"), Ch = /* @__PURE__ */ i((e) => bh.has(e) || xh.has(e), "isIconPackRegistered"), wh = /* @__PURE__ */ i(async (e, t) => {
	let n = nh(e, !0, t !== void 0);
	if (!n) throw Error(`Invalid icon name: ${e}`);
	let r = n.prefix || t;
	if (!r) throw Error(`Icon name must contain a prefix: ${e}`);
	let i = bh.get(r);
	if (!i) {
		let e = xh.get(r);
		if (!e) throw Error(`Icon set not found: ${n.prefix}`);
		try {
			i = {
				...await e(),
				prefix: r
			}, bh.set(r, i);
		} catch (e) {
			throw l.error(e), Error(`Failed to load icon set: ${n.prefix}`);
		}
	}
	let a = ch(i, n.name);
	if (!a) throw Error(`Icon not found: ${e}`);
	return a;
}, "getRegisteredIconData"), Th = /* @__PURE__ */ i(async (e) => {
	try {
		return await wh(e), !0;
	} catch {
		return !1;
	}
}, "isIconAvailable"), Eh = /* @__PURE__ */ i(async (e, t, n) => {
	let r;
	try {
		r = await wh(e, t?.fallbackPrefix);
	} catch (e) {
		l.error(e), r = yh;
	}
	let i = mh(r, t);
	return ir(vh(_h(i.body), {
		...i.attributes,
		...n
	}), z());
}, "getIconSVG"), eg = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.BLANK_URL = e.relativeFirstCharacters = e.whitespaceEscapeCharsRegex = e.urlSchemeRegex = e.ctrlCharactersRegex = e.htmlCtrlEntityRegex = e.htmlEntitiesRegex = e.invalidProtocolRegex = void 0, e.invalidProtocolRegex = /^([^\w]*)(javascript|data|vbscript)/im, e.htmlEntitiesRegex = /&#(\w+)(^\w|;)?/g, e.htmlCtrlEntityRegex = /&(newline|tab);/gi, e.ctrlCharactersRegex = /[\u0000-\u001F\u007F-\u009F\u2000-\u200D\uFEFF]/gim, e.urlSchemeRegex = /^.+(:|&colon;)/gim, e.whitespaceEscapeCharsRegex = /(\\|%5[cC])((%(6[eE]|72|74))|[nrt])/g, e.relativeFirstCharacters = [".", "/"], e.BLANK_URL = "about:blank";
})), tg = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.sanitizeUrl = function(e) {
		if (!e) return t.BLANK_URL;
		var i, a = r(e.trim());
		do
			a = n(a).replace(t.htmlCtrlEntityRegex, "").replace(t.ctrlCharactersRegex, "").replace(t.whitespaceEscapeCharsRegex, "").trim(), a = r(a), i = a.match(t.ctrlCharactersRegex) || a.match(t.htmlEntitiesRegex) || a.match(t.htmlCtrlEntityRegex) || a.match(t.whitespaceEscapeCharsRegex);
		while (i && i.length > 0);
		var o = a;
		if (!o) return t.BLANK_URL;
		if (function(e) {
			return t.relativeFirstCharacters.indexOf(e[0]) > -1;
		}(o)) return o;
		var s = o.trimStart(), c = s.match(t.urlSchemeRegex);
		if (!c) return o;
		var l = c[0].toLowerCase().trim();
		if (t.invalidProtocolRegex.test(l)) return t.BLANK_URL;
		var u = s.replace(/\\/g, "/");
		if (l === "mailto:" || l.includes("://")) return u;
		if (l === "http:" || l === "https:") {
			if (!function(e) {
				return URL.canParse(e);
			}(u)) return t.BLANK_URL;
			var d = new URL(u);
			return d.protocol = d.protocol.toLowerCase(), d.hostname = d.hostname.toLowerCase(), d.toString();
		}
		return u;
	};
	var t = eg();
	function n(e) {
		return e.replace(t.ctrlCharactersRegex, "").replace(t.htmlEntitiesRegex, function(e, t) {
			return String.fromCharCode(t);
		});
	}
	function r(e) {
		try {
			return decodeURIComponent(e);
		} catch {
			return e;
		}
	}
}));
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isPlainObject.mjs
function ng(e) {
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
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isArrayLike.mjs
function rg(e) {
	var t;
	return e != null && typeof e != "function" && (t = e.length, Number.isSafeInteger(t) && t >= 0);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/_internal/isUnsafeProperty.mjs
function ig(e) {
	return e === "__proto__";
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/_internal/hasOwn.mjs
var ag = Object.prototype.hasOwnProperty;
function og(e, t) {
	return ag.call(e, t);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/predicate/isPrimitive.mjs
function sg(e) {
	return e == null || typeof e != "object" && typeof e != "function";
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/_internal/getTag.mjs
function cg(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/_internal/tags.mjs
var lg = "[object RegExp]", ug = "[object String]", dg = "[object Number]", fg = "[object Boolean]", pg = "[object Arguments]", mg = "[object Symbol]", hg = "[object Date]", gg = "[object Map]", _g = "[object Set]", vg = "[object Array]", yg = "[object ArrayBuffer]", bg = "[object Object]", xg = "[object DataView]", Sg = "[object Uint8Array]", Cg = "[object Uint8ClampedArray]", wg = "[object Uint16Array]", Tg = "[object Uint32Array]", Eg = "[object Int8Array]", e_ = "[object Int16Array]", t_ = "[object Int32Array]", n_ = "[object Float32Array]", r_ = "[object Float64Array]", i_ = typeof globalThis == "object" && globalThis || typeof window == "object" && window || typeof self == "object" && self || typeof global == "object" && global || (function() {
	return this;
})();
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/predicate/isBuffer.mjs
function a_(e) {
	return i_.Buffer !== void 0 && i_.Buffer.isBuffer(e);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/predicate/isTypedArray.mjs
function o_(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isTypedArray.mjs
function s_(e) {
	return o_(e);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/_internal/getSymbols.mjs
function c_(e) {
	return Object.getOwnPropertySymbols(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
function l_(e, t, n, r, i) {
	if (i != null) {
		let a = i(e, t, n, r);
		if (a !== void 0) return a;
	}
	if (sg(e)) return e;
	if (r.has(e)) return r.get(e);
	if (Array.isArray(e)) {
		let t = Array(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = l_(e[a], a, n, r, i);
		return og(e, "index") && (t.index = e.index), og(e, "input") && (t.input = e.input), t;
	}
	if (e instanceof Date) return new Date(e.getTime());
	if (e instanceof RegExp) {
		let t = new RegExp(e.source, e.flags);
		return t.lastIndex = e.lastIndex, t;
	}
	if (e instanceof Map) {
		let t = /* @__PURE__ */ new Map();
		return r.set(e, t), e.forEach((e, a) => {
			t.set(a, l_(e, a, n, r, i));
		}), t;
	}
	if (e instanceof Set) {
		let t = /* @__PURE__ */ new Set();
		return r.set(e, t), e.forEach((e) => {
			t.add(l_(e, void 0, n, r, i));
		}), t;
	}
	if (function(e) {
		return a_(e);
	}(e)) return e.subarray();
	if (s_(e)) {
		let t = new (Object.getPrototypeOf(e)).constructor(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = l_(e[a], a, n, r, i);
		return t;
	}
	if (e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
	if (e instanceof DataView) {
		let t = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
		return r.set(e, t), u_(t, e, n, r, i), t;
	}
	if (typeof File < "u" && e instanceof File) {
		let t = new File([e], e.name, { type: e.type });
		return r.set(e, t), u_(t, e, n, r, i), t;
	}
	if (typeof Blob < "u" && e instanceof Blob) {
		let t = new Blob([e], { type: e.type });
		return r.set(e, t), u_(t, e, n, r, i), t;
	}
	let a = cg(e);
	if (a === "[object Error]") return e === n ? {} : e;
	switch (a) {
		case dg:
		case ug:
		case fg: {
			let t = new e.constructor(e.valueOf());
			return r.set(e, t), u_(t, e, n, r, i), t;
		}
		case pg: {
			let t = {};
			return r.set(e, t), u_(t, e, n, r, i), t.length = e.length, t[Symbol.iterator] = e[Symbol.iterator], t;
		}
	}
	if (typeof e == "object" && function(e) {
		switch (e) {
			case pg:
			case vg:
			case yg:
			case xg:
			case fg:
			case hg:
			case n_:
			case r_:
			case Eg:
			case e_:
			case t_:
			case gg:
			case dg:
			case bg:
			case lg:
			case _g:
			case ug:
			case mg:
			case Sg:
			case Cg:
			case wg:
			case Tg: return !0;
			default: return !1;
		}
	}(a)) {
		let t = a === "[object Object]" && typeof e.constructor != "function" ? {} : Object.create(Object.getPrototypeOf(e));
		return r.set(e, t), u_(t, e, n, r, i), t;
	}
	return e;
}
function u_(e, t, n, r, i) {
	let a = [...Object.keys(t), ...c_(t)];
	for (let o = 0; o < a.length; o++) {
		let s = a[o], c = Object.getOwnPropertyDescriptor(e, s);
		(c == null || c.writable) && (e[s] = l_(t[s], s, n, r, i));
	}
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/object/cloneDeep.mjs
function d_(e) {
	return function(e, t) {
		return l_(e, void 0, e, /* @__PURE__ */ new Map(), t);
	}(e);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isArguments.mjs
function f_(e) {
	return typeof e == "object" && !!e && cg(e) === "[object Arguments]";
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isObjectLike.mjs
function p_(e) {
	return typeof e == "object" && !!e;
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isArrayLikeObject.mjs
function m_(e) {
	return p_(e) && rg(e);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/function/memoize.mjs
function h_(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError("Expected a function");
	let n = function(...r) {
		let i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		let o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (h_.Cache || Map)(), n;
}
h_.Cache = Map;
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/_internal/baseClone.mjs
function g_(e) {
	if (sg(e)) return e;
	if (Array.isArray(e) || o_(e) || e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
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
function __(e, ...t) {
	let n = t.slice(0, -1), r = t[t.length - 1], i = e;
	for (let e = 0; e < n.length; e++) {
		let t = n[e];
		i = v_(i, t, r, /* @__PURE__ */ new Map());
	}
	return i;
}
function v_(e, t, n, r) {
	if (sg(e) && (e = Object(e)), typeof t != "object" || !t) return e;
	if (r.has(t)) return g_(r.get(t));
	if (r.set(t, e), Array.isArray(t)) {
		t = t.slice();
		for (let e = 0; e < t.length; e++) e in t || (t[e] = void 0);
	}
	let i = [...Object.keys(t), ...c_(t)];
	for (let a = 0; a < i.length; a++) {
		let o = i[a];
		if (ig(o)) continue;
		let s = t[o], c = e[o];
		if (f_(s) && (s = Object.assign({}, s)), f_(c) && (c = Object.assign({}, c)), a_(s) && (s = d_(s)), Array.isArray(s)) {
			if (Array.isArray(c)) {
				let e = [], t = Reflect.ownKeys(c);
				for (let n = 0; n < t.length; n++) {
					let r = t[n];
					e[r] = c[r];
				}
				c = e;
			} else if (m_(c)) {
				let e = [];
				for (let t = 0; t < c.length; t++) e[t] = c[t];
				c = e;
			} else c = [];
		}
		let l = n(c, s, o, e, t, r);
		l === void 0 ? Array.isArray(s) || p_(c) && p_(s) && (ng(c) || ng(s) || s_(c) || s_(s)) ? e[o] = v_(c, s, n, r) : c == null && ng(s) ? e[o] = v_({}, s, n, r) : c == null && s_(s) ? e[o] = d_(s) : (c === void 0 || s !== void 0) && (e[o] = s) : e[o] = l;
	}
	return e;
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/function/noop.mjs
function y_() {}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/object/merge.mjs
function b_(e, ...t) {
	return __(e, ...t, y_);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isEmpty.mjs
function x_(e) {
	if (e == null) return !0;
	if (rg(e)) return typeof e.splice != "function" && typeof e != "string" && !a_(e) && !s_(e) && !f_(e) ? !1 : e.length === 0;
	if (typeof e == "object" || typeof e == "function") {
		if (e instanceof Map || e instanceof Set) return e.size === 0;
		let t = Object.keys(e);
		return function(e) {
			let t = e?.constructor;
			return e === (typeof t == "function" ? t.prototype : Object.prototype);
		}(e) ? t.filter((e) => e !== "constructor").length === 0 : t.length === 0;
	}
	return !0;
}
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-6MUBBAK2.mjs
var S_ = tg(), C_ = {
	curveBasis: dp,
	curveBasisClosed: function(e) {
		return new fp(e);
	},
	curveBasisOpen: function(e) {
		return new pp(e);
	},
	curveBumpX: op,
	curveBumpY: sp,
	curveBundle: hp,
	curveCardinalClosed: bp,
	curveCardinalOpen: Sp,
	curveCardinal: vp,
	curveCatmullRomClosed: em,
	curveCatmullRomOpen: nm,
	curveCatmullRom: Tp,
	curveLinear: tp,
	curveLinearClosed: function(e) {
		return new rm(e);
	},
	curveMonotoneX: dm,
	curveMonotoneY: fm,
	curveNatural: hm,
	curveStep: _m,
	curveStepAfter: ym,
	curveStepBefore: vm
}, w_ = /\s*(?:(\w+)(?=:):|(\w+))\s*(?:(\w+)|((?:(?!}%{2}).|\r?\n)*))?\s*(?:}%{2})?/gi, T_ = /* @__PURE__ */ i(function(e, t) {
	let n = E_(e, /(?:init\b)|(?:initialize\b)/), r = {};
	if (Array.isArray(n)) {
		let e = n.map((e) => e.args);
		yt(e), r = L(r, [...e]);
	} else r = n.args;
	if (!r) return;
	let i = oe(e, t), a = "config";
	return r[a] !== void 0 && (i === "flowchart-v2" && (i = "flowchart"), r[i] = r[a], delete r[a]), r;
}, "detectInit"), E_ = /* @__PURE__ */ i(function(e, t = null) {
	try {
		let n = RegExp(`[%]{2}(?![{]${w_.source})(?=[}][%]{2}).*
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
}, "detectDirective"), e1 = /* @__PURE__ */ i(function(e) {
	return e.replace(P, "");
}, "removeDirectives"), t1 = /* @__PURE__ */ i(function(e, t) {
	for (let [n, r] of t.entries()) if (r.match(e)) return n;
	return -1;
}, "isSubstringInArray");
function n1(e, t) {
	return e ? C_[`curve${e.charAt(0).toUpperCase() + e.slice(1)}`] ?? t : t;
}
i(n1, "interpolateToCurve");
function r1(e, t) {
	let n = e.trim();
	if (n) return t.securityLevel === "loose" ? n : (0, S_.sanitizeUrl)(n);
}
i(r1, "formatUrl");
var i1 = /* @__PURE__ */ i((e, ...t) => {
	let n = e.split("."), r = n.length - 1, i = n[r], a = window;
	for (let t = 0; t < r; t++) if (!(a = a[n[t]])) {
		l.error(`Function name: ${e} not found in window`);
		return;
	}
	a[i](...t);
}, "runFunc");
function a1(e, t) {
	return !e || !t ? 0 : Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
i(a1, "distance");
function o1(e) {
	let t, n = 0;
	return e.forEach((e) => {
		n += a1(e, t), t = e;
	}), l1(e, n / 2);
}
i(o1, "traverseEdge");
function s1(e) {
	return e.length === 1 ? e[0] : o1(e);
}
i(s1, "calcLabelPosition");
var c1 = /* @__PURE__ */ i((e, t = 2) => {
	let n = 10 ** t;
	return Math.round(e * n) / n;
}, "roundNumber"), l1 = /* @__PURE__ */ i((e, t) => {
	let n, r = t;
	for (let t of e) {
		if (n) {
			let e = a1(t, n);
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
					x: c1((1 - i) * n.x + i * t.x, 5),
					y: c1((1 - i) * n.y + i * t.y, 5)
				};
			}
		}
		n = t;
	}
	throw Error("Could not find a suitable point for the given distance");
}, "calculatePoint"), u1 = /* @__PURE__ */ i((e, t, n) => {
	l.info(`our points ${JSON.stringify(t)}`), t[0] !== n && (t = t.reverse());
	let r = l1(t, 25), i = e ? 10 : 5, a = Math.atan2(t[0].y - r.y, t[0].x - r.x), o = {
		x: 0,
		y: 0
	};
	return o.x = Math.sin(a) * i + (t[0].x + r.x) / 2, o.y = -Math.cos(a) * i + (t[0].y + r.y) / 2, o;
}, "calcCardinalityPosition");
function d1(e, t, n) {
	let r = structuredClone(n);
	l.info("our points", r), t !== "start_left" && t !== "start_right" && r.reverse();
	let i = l1(r, 25 + e), a = 10 + e * .5, o = Math.atan2(r[0].y - i.y, r[0].x - i.x), s = {
		x: 0,
		y: 0
	};
	return t === "start_left" ? (s.x = Math.sin(o + Math.PI) * a + (r[0].x + i.x) / 2, s.y = -Math.cos(o + Math.PI) * a + (r[0].y + i.y) / 2) : t === "end_right" ? (s.x = Math.sin(o - Math.PI) * a + (r[0].x + i.x) / 2, s.y = -Math.cos(o - Math.PI) * a + (r[0].y + i.y) / 2) : (s.x = Math.sin(o) * a + (r[0].x + i.x) / 2, s.y = -Math.cos(o) * a + (r[0].y + i.y) / 2), s;
}
i(d1, "calcTerminalLabelPosition");
function f1(e) {
	let t = "", n = "";
	for (let r of e) r !== void 0 && (r.startsWith("color:") || r.startsWith("text-align:") ? n = n + r + ";" : t = t + r + ";");
	return {
		style: t,
		labelStyle: n
	};
}
i(f1, "getStylesFromArray");
var p1 = 0, m1 = /* @__PURE__ */ i(() => (p1++, "id-" + Math.random().toString(36).substr(2, 12) + "-" + p1), "generateId");
function h1(e) {
	let t = "";
	for (let n = 0; n < e; n++) t += "0123456789abcdef".charAt(Math.floor(Math.random() * 16));
	return t;
}
i(h1, "makeRandomHex");
var g1 = /* @__PURE__ */ i((e) => h1(e.length), "random"), _1 = /* @__PURE__ */ i(function() {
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
}, "getTextObj"), v1 = /* @__PURE__ */ i(function(e, t) {
	let n = t.text.replace(Cr.lineBreakRegex, " "), [, r] = r0(t.fontSize), i = e.append("text");
	i.attr("x", t.x), i.attr("y", t.y), i.style("text-anchor", t.anchor), i.style("font-family", t.fontFamily), i.style("font-size", r), i.style("font-weight", t.fontWeight), i.attr("fill", t.fill), t.class !== void 0 && i.attr("class", t.class);
	let a = i.append("tspan");
	return a.attr("x", t.x + t.textMargin * 2), a.attr("fill", t.fill), a.text(n), i;
}, "drawSimpleText"), y1 = h_((e, t, n) => {
	if (!e || (n = Object.assign({
		fontSize: 12,
		fontWeight: 400,
		fontFamily: "Arial",
		joinWith: "<br/>"
	}, n), Cr.hasBreaks(e))) return e;
	let r = e.split(" ").filter(Boolean), i = [], a = "";
	return r.forEach((e, o) => {
		let s = S1(`${e} `, n), c = S1(a, n);
		if (s > t) {
			let { hyphenatedStrings: r, remainingWord: o } = b1(e, t, "-", n);
			i.push(a, ...r), a = o;
		} else c + s >= t ? (i.push(a), a = e) : a = [a, e].filter(Boolean).join(" ");
		o + 1 === r.length && i.push(a);
	}), i.filter((e) => e !== "").join(n.joinWith);
}, (e, t, n) => `${e}${t}${n.fontSize}${n.fontWeight}${n.fontFamily}${n.joinWith}`), b1 = h_((e, t, n = "-", r) => {
	r = Object.assign({
		fontSize: 12,
		fontWeight: 400,
		fontFamily: "Arial",
		margin: 0
	}, r);
	let i = [...e], a = [], o = "";
	return i.forEach((e, s) => {
		let c = `${o}${e}`;
		if (S1(c, r) >= t) {
			let e = s + 1, t = i.length === e, r = `${c}${n}`;
			a.push(t ? c : r), o = "";
		} else o = c;
	}), {
		hyphenatedStrings: a,
		remainingWord: o
	};
}, (e, t, n = "-", r) => `${e}${t}${n}${r.fontSize}${r.fontWeight}${r.fontFamily}`);
function x1(e, t) {
	return C1(e, t).height;
}
i(x1, "calculateTextHeight");
function S1(e, t) {
	return C1(e, t).width;
}
i(S1, "calculateTextWidth");
var C1 = h_((e, t) => {
	let { fontSize: n = 12, fontFamily: r = "Arial", fontWeight: i = 400 } = t;
	if (!e) return {
		width: 0,
		height: 0
	};
	let [, a] = r0(n), o = ["sans-serif", r], s = e.split(Cr.lineBreakRegex), c = [], l = V("body");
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
			let o = _1();
			o.text = r || "​";
			let s = v1(u, o).style("font-size", a).style("font-weight", i).style("font-family", e), c = (s._groups || s)[0][0].getBBox();
			if (c.width === 0 && c.height === 0) throw Error("svg element not in render tree");
			n.width = Math.round(Math.max(n.width, c.width)), t = Math.round(c.height), n.height += t, n.lineHeight = Math.round(Math.max(n.lineHeight, t));
		}
		c.push(n);
	}
	return u.remove(), c[isNaN(c[1].height) || isNaN(c[1].width) || isNaN(c[1].lineHeight) || c[0].height > c[1].height && c[0].width > c[1].width && c[0].lineHeight > c[1].lineHeight ? 0 : 1];
}, (e, t) => `${e}${t.fontSize}${t.fontWeight}${t.fontFamily}`), w1 = class {
	constructor(e = !1, t) {
		this.count = 0, this.count = t ? t.length : 0, this.next = e ? () => this.count++ : () => Date.now();
	}
	static {
		i(this, "InitIDGenerator");
	}
}, T1, E1 = /* @__PURE__ */ i(function(e) {
	return T1 ||= document.createElement("div"), e = escape(e).replace(/%26/g, "&").replace(/%23/g, "#").replace(/%3B/g, ";"), T1.innerHTML = e, unescape(T1.textContent);
}, "entityDecode");
function e0(e) {
	return "str" in e;
}
i(e0, "isDetailedError");
function t0(e) {
	return e instanceof Error ? e.message : String(e);
}
i(t0, "getErrorMessage");
var n0 = /* @__PURE__ */ i((e, t, n, r) => {
	if (!r) return;
	let i = e.node()?.getBBox();
	i && e.append("text").text(r).attr("text-anchor", "middle").attr("x", i.x + i.width / 2).attr("y", -n).attr("class", t);
}, "insertTitle"), r0 = /* @__PURE__ */ i((e) => {
	if (typeof e == "number") return [e, e + "px"];
	let t = parseInt(e ?? "", 10);
	return Number.isNaN(t) ? [void 0, void 0] : e === String(t) ? [t, e + "px"] : [t, e];
}, "parseFontSize");
function i0(e, t) {
	return b_({}, e, t);
}
i(i0, "cleanAndMerge");
var a0 = {
	assignWithDepth: L,
	wrapLabel: y1,
	calculateTextHeight: x1,
	calculateTextWidth: S1,
	calculateTextDimensions: C1,
	cleanAndMerge: i0,
	detectInit: T_,
	detectDirective: E_,
	isSubstringInArray: t1,
	interpolateToCurve: n1,
	calcLabelPosition: s1,
	calcCardinalityPosition: u1,
	calcTerminalLabelPosition: d1,
	formatUrl: r1,
	getStylesFromArray: f1,
	generateId: m1,
	random: g1,
	runFunc: i1,
	entityDecode: E1,
	insertTitle: n0,
	isLabelCoordinateInPath: u0,
	parseFontSize: r0,
	InitIDGenerator: w1
}, o0 = /* @__PURE__ */ i(function(e) {
	let t = e;
	return t = t.replace(/style.*:\S*#.*;/g, function(e) {
		return e.substring(0, e.length - 1);
	}), t = t.replace(/classDef.*:\S*#.*;/g, function(e) {
		return e.substring(0, e.length - 1);
	}), t = t.replace(/#\w+;/g, function(e) {
		let t = e.substring(1, e.length - 1);
		return /^\+?\d+$/.test(t) ? "ﬂ°°" + t + "¶ß" : "ﬂ°" + t + "¶ß";
	});
}, "encodeEntities"), s0 = /* @__PURE__ */ i(function(e) {
	return e.replace(/ﬂ°°/g, "&#").replace(/ﬂ°/g, "&").replace(/¶ß/g, ";");
}, "decodeEntities"), c0 = /* @__PURE__ */ i((e, t, { counter: n = 0, prefix: r, suffix: i }, a) => a || `${r ? `${r}_` : ""}${e}_${t}_${n}${i ? `_${i}` : ""}`, "getEdgeId");
function l0(e) {
	return e ?? null;
}
i(l0, "handleUndefinedAttr");
function u0(e, t) {
	let n = Math.round(e.x), r = Math.round(e.y), i = t.replace(/(\d+\.\d+)/g, (e) => Math.round(parseFloat(e)).toString());
	return i.includes(n.toString()) || i.includes(r.toString());
}
i(u0, "isLabelCoordinateInPath");
// node_modules/.pnpm/marked@16.4.2/node_modules/marked/lib/marked.esm.js
function d0() {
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
var f0 = d0();
function p0(e) {
	f0 = e;
}
var m0 = { exec: () => null };
function H(e, t = "") {
	let n = typeof e == "string" ? e : e.source, r = {
		replace: (e, t) => {
			let i = typeof t == "string" ? t : t.source;
			return i = i.replace(g0.caret, "$1"), n = n.replace(e, i), r;
		},
		getRegex: () => new RegExp(n, t)
	};
	return r;
}
var h0 = (() => {
	try {
		return !0;
	} catch {
		return !1;
	}
})(), g0 = {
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
}, _0 = /^(?:[ \t]*(?:\n|$))+/, v0 = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, y0 = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, b0 = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, x0 = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, S0 = /(?:[*+-]|\d{1,9}[.)])/, C0 = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, w0 = H(C0).replace(/bull/g, S0).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), T0 = H(C0).replace(/bull/g, S0).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), E0 = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, ev = /^[^\n]+/, tv = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/, nv = H(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", tv).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), rv = H(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, S0).getRegex(), iv = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", av = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, ov = H("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", av).replace("tag", iv).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), sv = H(E0).replace("hr", b0).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", iv).getRegex(), cv = {
	blockquote: H(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", sv).getRegex(),
	code: v0,
	def: nv,
	fences: y0,
	heading: x0,
	hr: b0,
	html: ov,
	lheading: w0,
	list: rv,
	newline: _0,
	paragraph: sv,
	table: m0,
	text: ev
}, lv = H("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", b0).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", iv).getRegex(), uv = {
	...cv,
	lheading: T0,
	table: lv,
	paragraph: H(E0).replace("hr", b0).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", lv).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", iv).getRegex()
}, dv = {
	...cv,
	html: H("^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:\"[^\"]*\"|'[^']*'|\\s[^'\"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))").replace("comment", av).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
	def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
	heading: /^(#{1,6})(.*)(?:\n+|$)/,
	fences: m0,
	lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
	paragraph: H(E0).replace("hr", b0).replace("heading", " *#{1,6} *[^\n]").replace("lheading", w0).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, fv = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, pv = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, mv = /^( {2,}|\\)\n(?!\s*$)/, hv = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, gv = /[\p{P}\p{S}]/u, _v = /[\s\p{P}\p{S}]/u, vv = /[^\s\p{P}\p{S}]/u, yv = H(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, _v).getRegex(), bv = /(?!~)[\p{P}\p{S}]/u, xv = /(?!~)[\s\p{P}\p{S}]/u, Sv = /(?:[^\s\p{P}\p{S}]|~)/u, Cv = H(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", h0 ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex(), wv = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, Tv = H(wv, "u").replace(/punct/g, gv).getRegex(), Ev = H(wv, "u").replace(/punct/g, bv).getRegex(), ey = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", ty = H(ey, "gu").replace(/notPunctSpace/g, vv).replace(/punctSpace/g, _v).replace(/punct/g, gv).getRegex(), ny = H(ey, "gu").replace(/notPunctSpace/g, Sv).replace(/punctSpace/g, xv).replace(/punct/g, bv).getRegex(), ry = H("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, vv).replace(/punctSpace/g, _v).replace(/punct/g, gv).getRegex(), iy = H(/\\(punct)/, "gu").replace(/punct/g, gv).getRegex(), ay = H(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), oy = H(av).replace("(?:-->|$)", "-->").getRegex(), sy = H("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", oy).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), cy = /(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+[^`]*?`+(?!`)|[^\[\]\\`])*?/, ly = H(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", cy).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), uy = H(/^!?\[(label)\]\[(ref)\]/).replace("label", cy).replace("ref", tv).getRegex(), dy = H(/^!?\[(ref)\](?:\[\])?/).replace("ref", tv).getRegex(), fy = H("reflink|nolink(?!\\()", "g").replace("reflink", uy).replace("nolink", dy).getRegex(), py = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, my = {
	_backpedal: m0,
	anyPunctuation: iy,
	autolink: ay,
	blockSkip: Cv,
	br: mv,
	code: pv,
	del: m0,
	emStrongLDelim: Tv,
	emStrongRDelimAst: ty,
	emStrongRDelimUnd: ry,
	escape: fv,
	link: ly,
	nolink: dy,
	punctuation: yv,
	reflink: uy,
	reflinkSearch: fy,
	tag: sy,
	text: hv,
	url: m0
}, hy = {
	...my,
	link: H(/^!?\[(label)\]\((.*?)\)/).replace("label", cy).getRegex(),
	reflink: H(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", cy).getRegex()
}, gy = {
	...my,
	emStrongRDelimAst: ny,
	emStrongLDelim: Ev,
	url: H(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol", py).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
	_backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
	del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,
	text: H(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol", py).getRegex()
}, _y = {
	...gy,
	br: H(mv).replace("{2,}", "*").getRegex(),
	text: H(gy.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, vy = {
	normal: cv,
	gfm: uv,
	pedantic: dv
}, yy = {
	normal: my,
	gfm: gy,
	breaks: _y,
	pedantic: hy
}, by = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}, xy = (e) => by[e];
function Sy(e, t) {
	if (t) {
		if (g0.escapeTest.test(e)) return e.replace(g0.escapeReplace, xy);
	} else if (g0.escapeTestNoEncode.test(e)) return e.replace(g0.escapeReplaceNoEncode, xy);
	return e;
}
function Cy(e) {
	try {
		e = encodeURI(e).replace(g0.percentDecode, "%");
	} catch {
		return null;
	}
	return e;
}
function wy(e, t) {
	let n = e.replace(g0.findPipe, (e, t, n) => {
		let r = !1, i = t;
		for (; --i >= 0 && n[i] === "\\";) r = !r;
		return r ? "|" : " |";
	}).split(g0.splitPipe), r = 0;
	if (n[0].trim() || n.shift(), n.length > 0 && !n.at(-1)?.trim() && n.pop(), t) {
		if (n.length > t) n.splice(t);
		else for (; n.length < t;) n.push("");
	}
	for (; r < n.length; r++) n[r] = n[r].trim().replace(g0.slashPipe, "|");
	return n;
}
function Ty(e, t, n) {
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
function Ey(e, t) {
	if (e.indexOf(t[1]) === -1) return -1;
	let n = 0;
	for (let r = 0; r < e.length; r++) if (e[r] === "\\") r++;
	else if (e[r] === t[0]) n++;
	else if (e[r] === t[1] && --n < 0) return r;
	return n > 0 ? -2 : -1;
}
function e2(e, t, n, r, i) {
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
function t2(e, t, n) {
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
var n2 = class {
	options;
	rules;
	lexer;
	constructor(e) {
		this.options = e || f0;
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
				text: this.options.pedantic ? e : Ty(e, "\n")
			};
		}
	}
	fences(e) {
		let t = this.rules.block.fences.exec(e);
		if (t) {
			let e = t[0], n = t2(e, t[3] || "", this.rules);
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
				let t = Ty(e, "#");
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
			raw: Ty(t[0], "\n")
		};
	}
	blockquote(e) {
		let t = this.rules.block.blockquote.exec(e);
		if (t) {
			let e = Ty(t[0], "\n").split("\n"), n = "", r = "", i = [];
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
				this.options.gfm && (f = this.rules.other.listIsTask.exec(s)) && (p = f[0] !== "[ ] ", s = s.replace(this.rules.other.listReplaceTask, "")), i.items.push({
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
		let n = wy(t[1]), r = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split("\n") : [], a = {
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
			for (let e of i) a.rows.push(wy(e, a.header.length).map((e, t) => ({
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
				let t = Ty(e.slice(0, -1), "\\");
				if ((e.length - t.length) % 2 == 0) return;
			} else {
				let e = Ey(t[2], "()");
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
			return n = n.trim(), this.rules.other.startAngleBracket.test(n) && (n = this.options.pedantic && !this.rules.other.endAngleBracket.test(e) ? n.slice(1) : n.slice(1, -1)), e2(t, {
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
			return e2(n, e, n[0], this.lexer, this.rules);
		}
	}
	emStrong(e, t, n = "") {
		let r = this.rules.inline.emStrongLDelim.exec(e);
		if (!(!r || r[3] && n.match(this.rules.other.unicodeAlphaNumeric)) && (!(r[1] || r[2]) || !n || this.rules.inline.punctuation.exec(n))) {
			let n = [...r[0]].length - 1, i, a, o = n, s = 0, c = r[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
			for (c.lastIndex = 0, t = t.slice(-1 * e.length + n); (r = c.exec(t)) != null;) {
				if (!(i = r[1] || r[2] || r[3] || r[4] || r[5] || r[6])) continue;
				if (a = [...i].length, r[3] || r[4]) {
					o += a;
					continue;
				}
				if ((r[5] || r[6]) && n % 3 && !((n + a) % 3)) {
					s += a;
					continue;
				}
				if ((o -= a) > 0) continue;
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
}, r2 = class e {
	tokens;
	options;
	state;
	tokenizer;
	inlineQueue;
	constructor(e) {
		this.tokens = [], this.tokens.links = Object.create(null), this.options = e || f0, this.options.tokenizer = this.options.tokenizer || new n2(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
			inLink: !1,
			inRawBlock: !1,
			top: !0
		};
		let t = {
			other: g0,
			block: vy.normal,
			inline: yy.normal
		};
		this.options.pedantic ? (t.block = vy.pedantic, t.inline = yy.pedantic) : this.options.gfm && (t.block = vy.gfm, t.inline = this.options.breaks ? yy.breaks : yy.gfm), this.tokenizer.rules = t;
	}
	static get rules() {
		return {
			block: vy,
			inline: yy
		};
	}
	static lex(t, n) {
		return new e(n).lex(t);
	}
	static lexInline(t, n) {
		return new e(n).inlineTokens(t);
	}
	lex(e) {
		e = e.replace(g0.carriageReturn, "\n"), this.blockTokens(e, this.tokens);
		for (let e = 0; e < this.inlineQueue.length; e++) {
			let t = this.inlineQueue[e];
			this.inlineTokens(t.src, t.tokens);
		}
		return this.inlineQueue = [], this.tokens;
	}
	blockTokens(e, t = [], n = !1) {
		for (this.options.pedantic && (e = e.replace(g0.tabCharGlobal, "    ").replace(g0.spaceLine, "")); e;) {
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
					typeof (r = e.call({ lexer: this }, n)) == "number" && r >= 0 && (t = Math.min(t, r));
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
		let n = e, r = null, i;
		if (this.tokens.links) {
			let e = Object.keys(this.tokens.links);
			if (e.length > 0) for (; (r = this.tokenizer.rules.inline.reflinkSearch.exec(n)) != null;) e.includes(r[0].slice(r[0].lastIndexOf("[") + 1, -1)) && (n = n.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + n.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
		}
		for (; (r = this.tokenizer.rules.inline.anyPunctuation.exec(n)) != null;) n = n.slice(0, r.index) + "++" + n.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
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
					typeof (r = e.call({ lexer: this }, n)) == "number" && r >= 0 && (t = Math.min(t, r));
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
}, i2 = class {
	options;
	parser;
	constructor(e) {
		this.options = e || f0;
	}
	space(e) {
		return "";
	}
	code({ text: e, lang: t, escaped: n }) {
		let r = (t || "").match(g0.notSpaceStart)?.[0], i = e.replace(g0.endingNewline, "") + "\n";
		return r ? "<pre><code class=\"language-" + Sy(r) + "\">" + (n ? i : Sy(i, !0)) + "</code></pre>\n" : "<pre><code>" + (n ? i : Sy(i, !0)) + "</code></pre>\n";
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
			e.loose ? e.tokens[0]?.type === "paragraph" ? (e.tokens[0].text = n + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = n + " " + Sy(e.tokens[0].tokens[0].text), e.tokens[0].tokens[0].escaped = !0)) : e.tokens.unshift({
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
		return `<code>${Sy(e, !0)}</code>`;
	}
	br(e) {
		return "<br>";
	}
	del({ tokens: e }) {
		return `<del>${this.parser.parseInline(e)}</del>`;
	}
	link({ href: e, title: t, tokens: n }) {
		let r = this.parser.parseInline(n), i = Cy(e);
		if (i === null) return r;
		e = i;
		let a = "<a href=\"" + e + "\"";
		return t && (a += " title=\"" + Sy(t) + "\""), a += ">" + r + "</a>";
	}
	image({ href: e, title: t, text: n, tokens: r }) {
		r && (n = this.parser.parseInline(r, this.parser.textRenderer));
		let i = Cy(e);
		if (i === null) return Sy(n);
		e = i;
		let a = `<img src="${e}" alt="${n}"`;
		return t && (a += ` title="${Sy(t)}"`), a += ">";
	}
	text(e) {
		return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : Sy(e.text);
	}
}, a2 = class {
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
}, o2 = class e {
	options;
	renderer;
	textRenderer;
	constructor(e) {
		this.options = e || f0, this.options.renderer = this.options.renderer || new i2(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new a2();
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
}, s2 = class {
	options;
	block;
	constructor(e) {
		this.options = e || f0;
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
		return this.block ? r2.lex : r2.lexInline;
	}
	provideParser() {
		return this.block ? o2.parse : o2.parseInline;
	}
}, c2 = new class {
	defaults = d0();
	options = this.setOptions;
	parse = this.parseMarkdown(!0);
	parseInline = this.parseMarkdown(!1);
	Parser = o2;
	Renderer = i2;
	TextRenderer = a2;
	Lexer = r2;
	Tokenizer = n2;
	Hooks = s2;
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
				let t = this.defaults.renderer || new i2(this.defaults);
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
				let t = this.defaults.tokenizer || new n2(this.defaults);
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
				let t = this.defaults.hooks || new s2();
				for (let n in e.hooks) {
					if (!(n in t)) throw Error(`hook '${n}' does not exist`);
					if (["options", "block"].includes(n)) continue;
					let r = n, i = e.hooks[r], a = t[r];
					t[r] = s2.passThroughHooks.has(n) ? (e) => {
						if (this.defaults.async && s2.passThroughHooksRespectAsync.has(n)) return (async () => {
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
		return r2.lex(e, t ?? this.defaults);
	}
	parser(e, t) {
		return o2.parse(e, t ?? this.defaults);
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
				let n = i.hooks ? await i.hooks.preprocess(t) : t, r = await (i.hooks ? await i.hooks.provideLexer() : e ? r2.lex : r2.lexInline)(n, i), a = i.hooks ? await i.hooks.processAllTokens(r) : r;
				i.walkTokens && await Promise.all(this.walkTokens(a, i.walkTokens));
				let o = await (i.hooks ? await i.hooks.provideParser() : e ? o2.parse : o2.parseInline)(a, i);
				return i.hooks ? await i.hooks.postprocess(o) : o;
			})().catch(a);
			try {
				i.hooks && (t = i.hooks.preprocess(t));
				let n = (i.hooks ? i.hooks.provideLexer() : e ? r2.lex : r2.lexInline)(t, i);
				i.hooks && (n = i.hooks.processAllTokens(n)), i.walkTokens && this.walkTokens(n, i.walkTokens);
				let r = (i.hooks ? i.hooks.provideParser() : e ? o2.parse : o2.parseInline)(n, i);
				return i.hooks && (r = i.hooks.postprocess(r)), r;
			} catch (e) {
				return a(e);
			}
		};
	}
	onError(e, t) {
		return (n) => {
			if (n.message += "\nPlease report this to https://github.com/markedjs/marked.", e) {
				let e = "<p>An error occurred:</p><pre>" + Sy(n.message + "", !0) + "</pre>";
				return t ? Promise.resolve(e) : e;
			}
			if (t) return Promise.reject(n);
			throw n;
		};
	}
}();
function U(e, t) {
	return c2.parse(e, t);
}
U.options = U.setOptions = function(e) {
	return c2.setOptions(e), U.defaults = c2.defaults, p0(U.defaults), U;
}, U.getDefaults = d0, U.defaults = f0, U.use = function(...e) {
	return c2.use(...e), U.defaults = c2.defaults, p0(U.defaults), U;
}, U.walkTokens = function(e, t) {
	return c2.walkTokens(e, t);
}, U.parseInline = c2.parseInline, U.Parser = o2, U.parser = o2.parse, U.Renderer = i2, U.TextRenderer = a2, U.Lexer = r2, U.lexer = r2.lex, U.Tokenizer = n2, U.Hooks = s2, U.parse = U, U.options, U.setOptions, U.use, U.walkTokens, U.parseInline, o2.parse, r2.lex;
// node_modules/.pnpm/ts-dedent@2.3.0/node_modules/ts-dedent/esm/index.js
function l2(e) {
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
var u2 = typeof performance < "u" && typeof performance.now == "function", d2 = /* @__PURE__ */ i(() => u2 ? performance.now() : 0, "now"), f2 = "🧜 ", p2 = "Mermaid render", m2 = "Mermaid", h2 = {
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
		let n = d2();
		try {
			return t();
		} finally {
			this.buckets[e] = (this.buckets[e] ?? 0) + (d2() - n);
		}
	}
	async tick(e, t) {
		if (!this.enabled) return t();
		let n = d2();
		try {
			return await t();
		} finally {
			this.buckets[e] = (this.buckets[e] ?? 0) + (d2() - n);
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
			start: d2(),
			duration: -1,
			children: []
		}, n = this.stack.at(-1);
		if (n ? n.children.push(t) : this.roots.push(t), this.stack.push(t), u2 && typeof performance.mark == "function") try {
			performance.mark(`${f2}${e} ▶`);
		} catch {}
	}
	end() {
		if (!this.enabled) return;
		let e = this.stack.pop();
		if (!e) return;
		let t = d2();
		if (e.duration = t - e.start, u2 && typeof performance.measure == "function") try {
			performance.measure(`${f2}${e.name}`, {
				start: e.start,
				end: t,
				detail: { devtools: {
					dataType: "track-entry",
					track: p2,
					trackGroup: m2,
					color: h2[e.name] ?? "primary",
					tooltipText: `${e.name} — ${e.duration.toFixed(1)} ms`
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
		console.log(`${f2}mermaid render profile · ${r}
${a.join("\n")}`);
	}
}), globalThis.injected ??= {
	includeLargeFeatures: !0,
	profiling: !1,
	version: "0.0.0"
};
function g2(e, { markdownAutoWrap: t }) {
	return l2(e.replace(/<br\/>/g, "\n").replace(/\n{2,}/g, "\n"));
}
i(g2, "preprocessMarkdown");
function _2(e) {
	return e.split(/\\n|\n|<br\s*\/?>/gi).map((e) => e.trim().match(/<[^>]+>|[^\s<>]+/g)?.map((e) => ({
		content: e,
		type: "normal"
	})) ?? []);
}
i(_2, "nonMarkdownToLines");
function v2(e, t = {}) {
	let n = g2(e, t), r = U.lexer(n), a = [[]], o = 0;
	function s(e, t = "normal") {
		e.type === "text" ? e.text.split("\n").forEach((e, n) => {
			n !== 0 && (o++, a.push([])), e.split(" ").forEach((e) => {
				(e = e.replace(/&#39;/g, "'")) && a[o].push({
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
i(v2, "markdownToLines");
function y2(e) {
	return e ? `<p>${e.replace(/\\n|\n/g, "<br />")}</p>` : "";
}
i(y2, "nonMarkdownToHTML");
function b2(e, { markdownAutoWrap: t } = {}) {
	let n = U.lexer(e);
	function r(e) {
		return e.type === "text" ? t === !1 ? e.text.replace(/\n */g, "<br/>").replace(/ /g, "&nbsp;") : e.text.replace(/\n */g, "<br/>") : e.type === "strong" ? `<strong>${e.tokens?.map(r).join("")}</strong>` : e.type === "em" ? `<em>${e.tokens?.map(r).join("")}</em>` : e.type === "paragraph" ? `<p>${e.tokens?.map(r).join("")}</p>` : e.type === "space" ? "" : e.type === "html" ? `${e.text}` : e.type === "escape" ? e.text : (l.warn(`Unsupported markdown: ${e.type}`), e.raw);
	}
	return i(r, "output"), n.map(r).join("");
}
i(b2, "markdownToHTML");
var x2 = (function(e) {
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
})(typeof window < "u" ? window : globalThis), S2 = {
	initialize: /* @__PURE__ */ i(function() {
		this._tasks = /* @__PURE__ */ new Map();
	}, "initialize"),
	mutate: /* @__PURE__ */ i(function(e, t) {
		return C2(this, "mutate", e, t);
	}, "mutate"),
	measure: /* @__PURE__ */ i(function(e, t) {
		return C2(this, "measure", e, t);
	}, "measure"),
	clear: /* @__PURE__ */ i(function(e) {
		var t = this._tasks, n = t.get(e);
		this.fastdom.clear(n), t.delete(e);
	}, "clear")
};
function C2(e, t, n, r) {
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
i(C2, "create");
var { initialize: w2, mutate: T2, measure: E2, clear: e4 } = S2, t4 = S2, n4 = x2.extend({ raf(e) {
	typeof queueMicrotask == "function" ? queueMicrotask(e) : setTimeout(e, 0);
} }).extend(t4);
function r4(e) {
	return Intl.Segmenter ? [...new Intl.Segmenter().segment(e)].map((e) => e.segment) : [...e];
}
i(r4, "splitTextToChars");
function i4(e, t) {
	return a4(e, [], r4(t.content), t.type);
}
i(i4, "splitWordToFitWidth");
function a4(e, t, n, r) {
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
	}]) ? a4(e, o, a, r) : (t.length === 0 && i && (t.push(i), n.shift()), [{
		content: t.join(""),
		type: r
	}, {
		content: n.join(""),
		type: r
	}]);
}
i(a4, "splitWordToFitWidthRecursion");
function o4(e, t) {
	if (e.some(({ content: e }) => e.includes("\n"))) throw Error("splitLineToFitWidth does not support newlines in the line");
	return s4(e, t);
}
i(o4, "splitLineToFitWidth");
function s4(e, t, n = [], r = []) {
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
	}), o.push(a), t(o)) return s4(e, t, n, o);
	if (r.length > 0) n.push(r), e.unshift(a);
	else if (a.content) {
		let [r, i] = i4(t, a);
		n.push([r]), i.content && e.unshift(i);
	}
	return s4(e, t, n);
}
i(s4, "splitLineToFitWidthRecursion");
function c4(e, t) {
	t && e.attr("style", t);
}
i(c4, "applyStyle");
var l4 = 16384;
async function u4(e, t, n, r, i = !1, a = z(), o = 0) {
	let s = e.append("foreignObject");
	s.attr("width", `${Math.min(10 * n, l4)}px`), s.attr("height", `${Math.min(10 * n, l4)}px`);
	let c = s.append("xhtml:div"), l = yr(t.label) ? await Sr(t.label.replace(Cr.lineBreakRegex, "\n"), a) : ir(t.label, a), u = t.isNode ? "nodeLabel" : "edgeLabel", d = c.append("span");
	d.html(l), c4(d, t.labelStyle), d.attr("class", `${u} ${r}`), c4(c, t.labelStyle), c.style("display", "table-cell"), c.style("white-space", "nowrap"), c.style("line-height", "1.5"), n !== 1e400 && (c.style("max-width", n + "px"), c.style("text-align", "center")), c.attr("xmlns", "http://www.w3.org/1999/xhtml"), i && c.attr("class", "labelBkg");
	let f = await n4.measure(() => c.node().getBoundingClientRect());
	return f.width === n ? (c.style("display", "table"), c.style("white-space", "break-spaces"), c.style("width", n + "px")) : f.width < o && (c.style("display", "table"), c.style("width", o + "px"), c.style("text-align", "center")), s.node();
}
i(u4, "addHtmlSpan");
function d4(e, t, n, r = !1) {
	let i = e.append("tspan").attr("class", "text-outer-tspan").attr("x", 0).attr("y", t * n - .1 + "em").attr("dy", n + "em");
	return r && i.attr("text-anchor", "middle"), i;
}
i(d4, "createTspan");
function f4(e, t, n) {
	let r = e.append("text"), i = d4(r, 1, t);
	g4(i, n);
	let a = i.node().getComputedTextLength();
	return r.remove(), a;
}
i(f4, "computeWidthOfText");
function p4(e, t, n) {
	let r = e.append("text"), i = d4(r, 1, t);
	g4(i, [{
		content: n,
		type: "normal"
	}]);
	let a = i.node()?.getBoundingClientRect();
	return a && r.remove(), a;
}
i(p4, "computeDimensionOfText");
function m4(e, t, n, r = !1, a = !1) {
	let o = 1.1, s = t.append("g"), c = s.insert("rect").attr("class", "background").attr("style", "stroke: none"), l = s.append("text").attr("y", "-10.1");
	a && l.attr("text-anchor", "middle");
	let u = 0;
	for (let t of n) {
		let n = /* @__PURE__ */ i((t) => f4(s, o, t) <= e, "checkWidth"), r = n(t) ? [t] : o4(t, n);
		for (let e of r) g4(d4(l, u, o, a), e), u++;
	}
	if (r) {
		let e = l.node().getBBox();
		return c.attr("x", e.x - 2).attr("y", e.y - 2).attr("width", e.width + 4).attr("height", e.height + 4), s.node();
	}
	return l.node();
}
i(m4, "createFormattedText");
function h4(e) {
	return e.replace(/&(amp|lt|gt);/g, (e, t) => {
		switch (t) {
			case "amp": return "&";
			case "lt": return "<";
			case "gt": return ">";
			default: return e;
		}
	});
}
i(h4, "decodeHTMLEntities");
function g4(e, t) {
	e.text(""), t.forEach((t, n) => {
		let r = e.append("tspan").attr("font-style", t.type === "em" ? "italic" : "normal").attr("class", "text-inner-tspan").attr("font-weight", t.type === "strong" ? "bold" : "normal");
		n === 0 ? r.text(h4(t.content)) : r.text(" " + h4(t.content));
	});
}
i(g4, "updateTextContentAndStyles");
async function _4(e, t = {}) {
	let n = [];
	e.replace(/(fa[bklrs]?):fa-([\w-]+)/g, (e, r, i) => (n.push((async () => {
		let n = `${r}:${i}`;
		return await Th(n) ? await Eh(n, void 0, { class: "label-icon" }) : `<i class='${ir(e, t).replace(":", " ")}'></i>`;
	})()), e));
	let r = await Promise.all(n);
	return e.replace(/(fa[bklrs]?):fa-([\w-]+)/g, () => r.shift() ?? "");
}
i(_4, "replaceIconSubstring");
var v4 = /* @__PURE__ */ i(async (e, t = "", { style: n = "", isTitle: r = !1, classes: i = "", useHtmlLabels: a = !0, markdown: o = !0, isNode: s = !0, width: c = 200, minWidth: u = 0, addSvgBackground: d = !1 } = {}, f) => {
	if (l.debug("XYZ createText", t, n, r, i, a, s, "addSvgBackground: ", d), a) {
		let r = await _4(s0(o ? b2(t, f) : y2(t)), f), a = t.replace(/\\\\/g, "\\");
		return await u4(e, {
			isNode: s,
			label: yr(t) ? a : r,
			labelStyle: n.replace("fill:", "color:")
		}, c, i, d, f, u);
	}
	{
		let i = s0(t.replace(/<br\s*\/?>/g, "<br/>")), a = m4(c, e, o ? v2(i.replace("<br>", "<br/>"), f) : _2(i), t ? d : !1, !s);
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
}, "createText"), y4 = /* @__PURE__ */ i((e, t) => {
	let { theme: n, themeVariables: r } = t, { useGradient: a, gradientStart: o, gradientStop: s } = r ?? {}, c = e.attr("id"), l = n?.includes("dark") ? "#FFFFFF" : "#000000", u = /* @__PURE__ */ i((t, n, r) => e.append("defs").append("filter").attr("id", t).attr("height", n).attr("width", n).append("feDropShadow").attr("dx", r).attr("dy", r).attr("stdDeviation", 0).attr("flood-opacity", "0.06").attr("flood-color", l), "dropShadow");
	if (u(`${c}-drop-shadow`, "130%", "4"), u(`${c}-drop-shadow-small`, "150%", "2"), !a) return;
	let d = e.append("linearGradient").attr("id", `${c}-gradient`).attr("gradientUnits", "objectBoundingBox").attr("x1", "0%").attr("y1", "0%").attr("x2", "100%").attr("y2", "0%");
	d.append("svg:stop").attr("offset", "0%").attr("stop-color", o).attr("stop-opacity", 1), d.append("svg:stop").attr("offset", "100%").attr("stop-color", s).attr("stop-opacity", 1);
}, "insertLookDefs"), b4 = /* @__PURE__ */ i((e) => {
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
}, "solidStateFill"), x4 = /* @__PURE__ */ i((e) => Array.isArray(e) ? e : e ? e.split(";").map((e) => e.trim()).filter(Boolean) : [], "normalizeStyleList"), S4 = /* @__PURE__ */ i((e) => {
	let t = C4([
		...e.cssCompiledStyles || [],
		...e.cssStyles || [],
		...x4(e.labelStyle)
	]);
	return {
		stylesMap: t,
		stylesArray: [...t]
	};
}, "compileStyles"), C4 = /* @__PURE__ */ i((e) => {
	let t = /* @__PURE__ */ new Map();
	return e.forEach((e) => {
		let [n, r] = e.split(":");
		t.set(n.trim(), r?.trim());
	}), t;
}, "styles2Map"), w4 = /* @__PURE__ */ i((e) => e === "color" || e === "font-size" || e === "font-family" || e === "font-weight" || e === "font-style" || e === "text-decoration" || e === "text-align" || e === "text-transform" || e === "line-height" || e === "letter-spacing" || e === "word-spacing" || e === "text-shadow" || e === "text-overflow" || e === "white-space" || e === "word-wrap" || e === "word-break" || e === "overflow-wrap" || e === "hyphens", "isLabelStyle"), W = /* @__PURE__ */ i((e) => {
	let { stylesArray: t } = S4(e), n = [], r = [], i = [], a = [];
	return t.forEach((e) => {
		let t = e[0];
		w4(t) ? n.push(e.join(":") + " !important") : (r.push(e.join(":") + " !important"), t.includes("stroke") && i.push(e.join(":") + " !important"), t === "fill" && a.push(e.join(":") + " !important"));
	}), {
		labelStyles: n.join(";"),
		nodeStyles: r.join(";"),
		stylesArray: t,
		borderStyles: i,
		backgroundStyles: a
	};
}, "styles2String"), G = /* @__PURE__ */ i((e, t) => {
	let { themeVariables: n, handDrawnSeed: r } = B(), { nodeBorder: i, mainBkg: a } = n, { stylesMap: o } = S4(e);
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
		strokeLineDash: T4(o.get("stroke-dasharray"))
	}, t);
}, "userNodeOverrides"), T4 = /* @__PURE__ */ i((e) => {
	if (!e) return [0, 0];
	let t = e.trim().split(/\s+/).map(Number);
	if (t.length === 1) {
		let e = isNaN(t[0]) ? 0 : t[0];
		return [e, e];
	}
	return [isNaN(t[0]) ? 0 : t[0], isNaN(t[1]) ? 0 : t[1]];
}, "getStrokeDashArray"), E4 = /* @__PURE__ */ new Set(["redux-color", "redux-dark-color"]), e3 = 12, t3 = 64, n3 = /* @__PURE__ */ i((e) => Array.isArray(e) && e.length > 0, "hasPalette"), r3 = /* @__PURE__ */ i((e, t) => e != null && E4.has(e) && n3(t), "isColorTheme"), i3 = /^[\w-]+$/, a3 = /* @__PURE__ */ i((e) => {
	let t = typeof e == "string" || typeof e == "number" ? String(e) : "";
	return i3.test(t) ? t : "classic";
}, "safeLook"), o3 = /* @__PURE__ */ i((e) => n3(e) ? e.length : 0, "paletteSlotCount"), s3 = /* @__PURE__ */ i((e, t) => n3(t) ? o3(t) : typeof e == "number" && Number.isInteger(e) && e > 0 && e <= t3 ? e : e3, "colorSlotCount"), c3 = /* @__PURE__ */ i((e, t, n, r) => {
	if (t === void 0 || !r3(n, r)) return;
	let i = t % o3(r);
	e.attr("data-color-id", `color-${i}`);
}, "stampColorSlot");
// node_modules/.pnpm/roughjs@4.6.6/node_modules/roughjs/bundled/rough.esm.js
function l3(e, t, n) {
	if (e && e.length) {
		let [r, i] = t, a = Math.PI / 180 * n, o = Math.cos(a), s = Math.sin(a);
		for (let t of e) {
			let [e, n] = t;
			t[0] = (e - r) * o - (n - i) * s + r, t[1] = (e - r) * s + (n - i) * o + i;
		}
	}
}
function u3(e, t) {
	return e[0] === t[0] && e[1] === t[1];
}
function d3(e, t, n, r = 1) {
	let i = n, a = Math.max(t, .1), o = e[0] && e[0][0] && typeof e[0][0] == "number" ? [e] : e, s = [0, 0];
	if (i) for (let e of o) l3(e, s, i);
	let c = function(e, t, n) {
		let r = [];
		for (let t of e) {
			let e = [...t];
			u3(e[0], e[e.length - 1]) || e.push([e[0][0], e[0][1]]), e.length > 2 && r.push(e);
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
			if ((o = o.filter(((e) => !(e.edge.ymax <= s)))).sort(((e, t) => e.edge.x === t.edge.x ? 0 : (e.edge.x - t.edge.x) / Math.abs(e.edge.x - t.edge.x))), (n !== 1 || c % t == 0) && o.length > 1) for (let e = 0; e < o.length; e += 2) {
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
		for (let e of o) l3(e, s, -i);
		{
			let e = c, t = s, n = -i, r = [];
			e.forEach(((e) => r.push(...e))), l3(r, t, n);
		}
	}
	return c;
}
function f3(e, t) {
	let n = t.hachureAngle + 90, r = t.hachureGap;
	r < 0 && (r = 4 * t.strokeWidth), r = Math.round(Math.max(r, .1));
	let i = 1;
	return t.roughness >= 1 && (t.randomizer?.next() || Math.random()) > .7 && (i = r), d3(e, r, n, i || 1);
}
var p3 = class {
	constructor(e) {
		this.helper = e;
	}
	fillPolygons(e, t) {
		return this._fillPolygons(e, t);
	}
	_fillPolygons(e, t) {
		let n = f3(e, t);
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
function m3(e) {
	let t = e[0], n = e[1];
	return Math.sqrt((t[0] - n[0]) ** 2 + (t[1] - n[1]) ** 2);
}
var h3 = class extends p3 {
	fillPolygons(e, t) {
		let n = t.hachureGap;
		n < 0 && (n = 4 * t.strokeWidth), n = Math.max(n, .1);
		let r = f3(e, Object.assign({}, t, { hachureGap: n })), i = Math.PI / 180 * t.hachureAngle, a = [], o = .5 * n * Math.cos(i), s = .5 * n * Math.sin(i);
		for (let [e, t] of r) m3([e, t]) && a.push([[e[0] - o, e[1] + s], [...t]], [[e[0] + o, e[1] - s], [...t]]);
		return {
			type: "fillSketch",
			ops: this.renderLines(a, t)
		};
	}
}, g3 = class extends p3 {
	fillPolygons(e, t) {
		let n = this._fillPolygons(e, t), r = Object.assign({}, t, { hachureAngle: t.hachureAngle + 90 }), i = this._fillPolygons(e, r);
		return n.ops = n.ops.concat(i.ops), n;
	}
}, _3 = class {
	constructor(e) {
		this.helper = e;
	}
	fillPolygons(e, t) {
		let n = f3(e, t = Object.assign({}, t, { hachureAngle: 0 }));
		return this.dotsOnLines(n, t);
	}
	dotsOnLines(e, t) {
		let n = [], r = t.hachureGap;
		r < 0 && (r = 4 * t.strokeWidth), r = Math.max(r, .1);
		let i = t.fillWeight;
		i < 0 && (i = t.strokeWidth / 2);
		let a = r / 4;
		for (let o of e) {
			let e = m3(o), s = e / r, c = Math.ceil(s) - 1, l = e - c * r, u = (o[0][0] + o[1][0]) / 2 - r / 4, d = Math.min(o[0][1], o[1][1]);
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
}, v3 = class {
	constructor(e) {
		this.helper = e;
	}
	fillPolygons(e, t) {
		let n = f3(e, t);
		return {
			type: "fillSketch",
			ops: this.dashedLine(n, t)
		};
	}
	dashedLine(e, t) {
		let n = t.dashOffset < 0 ? t.hachureGap < 0 ? 4 * t.strokeWidth : t.hachureGap : t.dashOffset, r = t.dashGap < 0 ? t.hachureGap < 0 ? 4 * t.strokeWidth : t.hachureGap : t.dashGap, i = [];
		return e.forEach(((e) => {
			let a = m3(e), o = Math.floor(a / (n + r)), s = (a + r - o * (n + r)) / 2, c = e[0], l = e[1];
			c[0] > l[0] && (c = e[1], l = e[0]);
			let u = Math.atan((l[1] - c[1]) / (l[0] - c[0]));
			for (let e = 0; e < o; e++) {
				let a = e * (n + r), o = a + n, l = [c[0] + a * Math.cos(u) + s * Math.cos(u), c[1] + a * Math.sin(u) + s * Math.sin(u)], d = [c[0] + o * Math.cos(u) + s * Math.cos(u), c[1] + o * Math.sin(u) + s * Math.sin(u)];
				i.push(...this.helper.doubleLineOps(l[0], l[1], d[0], d[1], t));
			}
		})), i;
	}
}, y3 = class {
	constructor(e) {
		this.helper = e;
	}
	fillPolygons(e, t) {
		let n = t.hachureGap < 0 ? 4 * t.strokeWidth : t.hachureGap, r = t.zigzagOffset < 0 ? n : t.zigzagOffset, i = f3(e, t = Object.assign({}, t, { hachureGap: n + r }));
		return {
			type: "fillSketch",
			ops: this.zigzagLines(i, r, t)
		};
	}
	zigzagLines(e, t, n) {
		let r = [];
		return e.forEach(((e) => {
			let i = m3(e), a = Math.round(i / (2 * t)), o = e[0], s = e[1];
			o[0] > s[0] && (o = e[1], s = e[0]);
			let c = Math.atan((s[1] - o[1]) / (s[0] - o[0]));
			for (let e = 0; e < a; e++) {
				let i = 2 * e * t, a = 2 * (e + 1) * t, s = Math.sqrt(2 * t ** 2), l = [o[0] + i * Math.cos(c), o[1] + i * Math.sin(c)], u = [o[0] + a * Math.cos(c), o[1] + a * Math.sin(c)], d = [l[0] + s * Math.cos(c + Math.PI / 4), l[1] + s * Math.sin(c + Math.PI / 4)];
				r.push(...this.helper.doubleLineOps(l[0], l[1], d[0], d[1], n), ...this.helper.doubleLineOps(d[0], d[1], u[0], u[1], n));
			}
		})), r;
	}
}, b3 = {}, x3 = class {
	constructor(e) {
		this.seed = e;
	}
	next() {
		return this.seed ? (2 ** 31 - 1 & (this.seed = Math.imul(48271, this.seed))) / 2 ** 31 : Math.random();
	}
}, S3 = 0, C3 = 1, w3 = 2, T3 = {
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
function E3(e, t) {
	return e.type === t;
}
function e6(e) {
	let t = [], n = function(e) {
		let t = [];
		for (; e !== "";) if (e.match(/^([ \t\r\n,]+)/)) e = e.substr(RegExp.$1.length);
		else if (e.match(/^([aAcChHlLmMqQsStTvVzZ])/)) t[t.length] = {
			type: S3,
			text: RegExp.$1
		}, e = e.substr(RegExp.$1.length);
		else {
			if (!e.match(/^(([-+]?[0-9]+(\.[0-9]*)?|[-+]?\.[0-9]+)([eE][-+]?[0-9]+)?)/)) return [];
			t[t.length] = {
				type: C3,
				text: `${parseFloat(RegExp.$1)}`
			}, e = e.substr(RegExp.$1.length);
		}
		return t[t.length] = {
			type: w3,
			text: ""
		}, t;
	}(e), r = "BOD", i = 0, a = n[i];
	for (; !E3(a, w3);) {
		let o = 0, s = [];
		if (r === "BOD") {
			if (a.text !== "M" && a.text !== "m") return e6("M0,0" + e);
			i++, o = T3[a.text], r = a.text;
		} else E3(a, C3) ? o = T3[r] : (i++, o = T3[a.text], r = a.text);
		if (!(i + o < n.length)) throw Error("Path data ended short");
		for (let e = i; e < i + o; e++) {
			let t = n[e];
			if (!E3(t, C3)) throw Error("Param not a number: " + r + "," + t.text);
			s[s.length] = +t.text;
		}
		if (typeof T3[r] != "number") throw Error("Bad segment: " + r);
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
function t6(e) {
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
function n6(e) {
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
				}), r = c, i = l) : (r !== c || i !== l) && (i6(r, i, c, l, e, n, a, o, s).forEach((function(e) {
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
function r6(e, t, n) {
	return [e * Math.cos(n) - t * Math.sin(n), e * Math.sin(n) + t * Math.cos(n)];
}
function i6(e, t, n, r, i, a, o, s, c, l) {
	let u = (d = o, Math.PI * d / 180);
	var d;
	let f = [], p = 0, m = 0, h = 0, g = 0;
	if (l) [p, m, h, g] = l;
	else {
		[e, t] = r6(e, t, -u), [n, r] = r6(n, r, -u);
		let o = (e - n) / 2, l = (t - r) / 2, d = o * o / (i * i) + l * l / (a * a);
		d > 1 && (d = Math.sqrt(d), i *= d, a *= d);
		let f = i * i, _ = a * a, v = f * _ - f * l * l - _ * o * o, y = f * l * l + _ * o * o, b = (s === c ? -1 : 1) * Math.sqrt(Math.abs(v / y));
		h = b * i * l / a + (e + n) / 2, g = b * -a * o / i + (t + r) / 2, p = Math.asin(parseFloat(((t - g) / a).toFixed(9))), m = Math.asin(parseFloat(((r - g) / a).toFixed(9))), e < h && (p = Math.PI - p), n < h && (m = Math.PI - m), p < 0 && (p = 2 * Math.PI + p), m < 0 && (m = 2 * Math.PI + m), c && p > m && (p -= 2 * Math.PI), !c && m > p && (m -= 2 * Math.PI);
	}
	let _ = m - p;
	if (Math.abs(_) > 120 * Math.PI / 180) {
		let e = m, t = n, s = r;
		m = c && m > p ? p + 120 * Math.PI / 180 : p + 120 * Math.PI / 180 * -1, f = i6(n = h + i * Math.cos(m), r = g + a * Math.sin(m), t, s, i, a, o, 0, c, [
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
			let n = r6(f[t][0], f[t][1], u), r = r6(f[t + 1][0], f[t + 1][1], u), i = r6(f[t + 2][0], f[t + 2][1], u);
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
var a6 = {
	randOffset: function(e, t) {
		return K(e, t);
	},
	randOffsetWithRange: function(e, t, n) {
		return v6(e, t, n);
	},
	ellipse: function(e, t, n, r, i) {
		return d6(e, t, i, u6(n, r, i)).opset;
	},
	doubleLineOps: function(e, t, n, r, i) {
		return y6(e, t, n, r, i, !0);
	}
};
function o6(e, t, n, r, i) {
	return {
		type: "path",
		ops: y6(e, t, n, r, i)
	};
}
function s6(e, t, n) {
	let r = (e || []).length;
	if (r > 2) {
		let i = [];
		for (let t = 0; t < r - 1; t++) i.push(...y6(e[t][0], e[t][1], e[t + 1][0], e[t + 1][1], n));
		return t && i.push(...y6(e[r - 1][0], e[r - 1][1], e[0][0], e[0][1], n)), {
			type: "path",
			ops: i
		};
	}
	return r === 2 ? o6(e[0][0], e[0][1], e[1][0], e[1][1], n) : {
		type: "path",
		ops: []
	};
}
function c6(e, t, n, r, i) {
	return function(e, t) {
		return s6(e, !0, t);
	}([
		[e, t],
		[e + n, t],
		[e + n, t + r],
		[e, t + r]
	], i);
}
function l6(e, t) {
	if (e.length) {
		let n = typeof e[0][0] == "number" ? [e] : e, r = x6(n[0], 1 + .2 * t.roughness, t), i = t.disableMultiStroke ? [] : x6(n[0], 1.5 * (1 + .22 * t.roughness), g6(t));
		for (let e = 1; e < n.length; e++) {
			let a = n[e];
			if (a.length) {
				let e = x6(a, 1 + .2 * t.roughness, t), n = t.disableMultiStroke ? [] : x6(a, 1.5 * (1 + .22 * t.roughness), g6(t));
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
function u6(e, t, n) {
	let r = Math.sqrt(2 * Math.PI * Math.sqrt(((e / 2) ** 2 + (t / 2) ** 2) / 2)), i = Math.ceil(Math.max(n.curveStepCount, n.curveStepCount / Math.sqrt(200) * r)), a = 2 * Math.PI / i, o = Math.abs(e / 2), s = Math.abs(t / 2), c = 1 - n.curveFitting;
	return o += K(o * c, n), s += K(s * c, n), {
		increment: a,
		rx: o,
		ry: s
	};
}
function d6(e, t, n, r) {
	let [i, a] = C6(r.increment, e, t, r.rx, r.ry, 1, r.increment * v6(.1, v6(.4, 1, n), n), n), o = S6(i, null, n);
	if (!n.disableMultiStroke && n.roughness !== 0) {
		let [i] = C6(r.increment, e, t, r.rx, r.ry, 1.5, 0, n), a = S6(i, null, n);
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
function f6(e, t, n, r, i, a, o, s, c) {
	let l = e, u = t, d = Math.abs(n / 2), f = Math.abs(r / 2);
	d += K(.01 * d, c), f += K(.01 * f, c);
	let p = i, m = a;
	for (; p < 0;) p += 2 * Math.PI, m += 2 * Math.PI;
	m - p > 2 * Math.PI && (p = 0, m = 2 * Math.PI);
	let h = 2 * Math.PI / c.curveStepCount, g = Math.min(h / 2, (m - p) / 2), _ = w6(g, l, u, d, f, p, m, 1, c);
	if (!c.disableMultiStroke) {
		let e = w6(g, l, u, d, f, p, m, 1.5, c);
		_.push(...e);
	}
	return o && (s ? _.push(...y6(l, u, l + d * Math.cos(p), u + f * Math.sin(p), c), ...y6(l, u, l + d * Math.cos(m), u + f * Math.sin(m), c)) : _.push({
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
function p6(e, t) {
	let n = n6(t6(e6(e))), r = [], i = [0, 0], a = [0, 0];
	for (let { key: e, data: o } of n) switch (e) {
		case "M":
			a = [o[0], o[1]], i = [o[0], o[1]];
			break;
		case "L":
			r.push(...y6(a[0], a[1], o[0], o[1], t)), a = [o[0], o[1]];
			break;
		case "C": {
			let [e, n, i, s, c, l] = o;
			r.push(...T6(e, n, i, s, c, l, a, t)), a = [c, l];
			break;
		}
		case "Z": r.push(...y6(a[0], a[1], i[0], i[1], t)), a = [i[0], i[1]];
	}
	return {
		type: "path",
		ops: r
	};
}
function m6(e, t) {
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
function h6(e, t) {
	return function(e, t) {
		let n = e.fillStyle || "hachure";
		if (!b3[n]) switch (n) {
			case "zigzag":
				b3[n] || (b3[n] = new h3(t));
				break;
			case "cross-hatch":
				b3[n] || (b3[n] = new g3(t));
				break;
			case "dots":
				b3[n] || (b3[n] = new _3(t));
				break;
			case "dashed":
				b3[n] || (b3[n] = new v3(t));
				break;
			case "zigzag-line":
				b3[n] || (b3[n] = new y3(t));
				break;
			default: n = "hachure", b3[n] || (b3[n] = new p3(t));
		}
		return b3[n];
	}(t, a6).fillPolygons(e, t);
}
function g6(e) {
	let t = Object.assign({}, e);
	return t.randomizer = void 0, e.seed && (t.seed = e.seed + 1), t;
}
function _6(e) {
	return e.randomizer ||= new x3(e.seed || 0), e.randomizer.next();
}
function v6(e, t, n, r = 1) {
	return n.roughness * r * (_6(n) * (t - e) + e);
}
function K(e, t, n = 1) {
	return v6(-e, e, t, n);
}
function y6(e, t, n, r, i, a = !1) {
	let o = a ? i.disableMultiStrokeFill : i.disableMultiStroke, s = b6(e, t, n, r, i, !0, !1);
	if (o) return s;
	let c = b6(e, t, n, r, i, !0, !0);
	return s.concat(c);
}
function b6(e, t, n, r, i, a, o) {
	let s = (e - n) ** 2 + (t - r) ** 2, c = Math.sqrt(s), l = 1;
	l = c < 200 ? 1 : c > 500 ? .4 : -.0016668 * c + 1.233334;
	let u = i.maxRandomnessOffset || 0;
	u * u * 100 > s && (u = c / 10);
	let d = u / 2, f = .2 + .2 * _6(i), p = i.bowing * i.maxRandomnessOffset * (r - t) / 200, m = i.bowing * i.maxRandomnessOffset * (e - n) / 200;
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
function x6(e, t, n) {
	if (!e.length) return [];
	let r = [];
	r.push([e[0][0] + K(t, n), e[0][1] + K(t, n)]), r.push([e[0][0] + K(t, n), e[0][1] + K(t, n)]);
	for (let i = 1; i < e.length; i++) r.push([e[i][0] + K(t, n), e[i][1] + K(t, n)]), i === e.length - 1 && r.push([e[i][0] + K(t, n), e[i][1] + K(t, n)]);
	return S6(r, null, n);
}
function S6(e, t, n) {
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
	})) : r === 2 && i.push(...b6(e[0][0], e[0][1], e[1][0], e[1][1], n, !0, !0));
	return i;
}
function C6(e, t, n, r, i, a, o, s) {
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
function w6(e, t, n, r, i, a, o, s, c) {
	let l = a + K(.1, c), u = [];
	u.push([K(s, c) + t + .9 * r * Math.cos(l - e), K(s, c) + n + .9 * i * Math.sin(l - e)]);
	for (let a = l; a <= o; a += e) u.push([K(s, c) + t + r * Math.cos(a), K(s, c) + n + i * Math.sin(a)]);
	return u.push([t + r * Math.cos(o), n + i * Math.sin(o)]), u.push([t + r * Math.cos(o), n + i * Math.sin(o)]), S6(u, null, c);
}
function T6(e, t, n, r, i, a, o, s) {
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
function E6(e) {
	return [...e];
}
function eb(e, t = 0) {
	let n = e.length;
	if (n < 3) throw Error("A curve must have at least three points.");
	let r = [];
	if (n === 3) r.push(E6(e[0]), E6(e[1]), E6(e[2]), E6(e[2]));
	else {
		let n = [];
		n.push(e[0], e[0]);
		for (let t = 1; t < e.length; t++) n.push(e[t]), t === e.length - 1 && n.push(e[t]);
		let i = [], a = 1 - t;
		r.push(E6(n[0]));
		for (let e = 1; e + 2 < n.length; e++) {
			let t = n[e];
			i[0] = [t[0], t[1]], i[1] = [t[0] + (a * n[e + 1][0] - a * n[e - 1][0]) / 6, t[1] + (a * n[e + 1][1] - a * n[e - 1][1]) / 6], i[2] = [n[e + 1][0] + (a * n[e][0] - a * n[e + 2][0]) / 6, n[e + 1][1] + (a * n[e][1] - a * n[e + 2][1]) / 6], i[3] = [n[e + 1][0], n[e + 1][1]], r.push(i[1], i[2], i[3]);
		}
	}
	return r;
}
function tb(e, t) {
	return (e[0] - t[0]) ** 2 + (e[1] - t[1]) ** 2;
}
function nb(e, t, n) {
	let r = tb(t, n);
	if (r === 0) return tb(e, t);
	let i = ((e[0] - t[0]) * (n[0] - t[0]) + (e[1] - t[1]) * (n[1] - t[1])) / r;
	return i = Math.max(0, Math.min(1, i)), tb(e, rb(t, n, i));
}
function rb(e, t, n) {
	return [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n];
}
function ib(e, t, n, r) {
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
		i.length ? (a = i[i.length - 1], o = n, Math.sqrt(tb(a, o)) > 1 && i.push(n)) : i.push(n), i.push(e[t + 3]);
	} else {
		let r = .5, a = e[t + 0], o = e[t + 1], s = e[t + 2], c = e[t + 3], l = rb(a, o, r), u = rb(o, s, r), d = rb(s, c, r), f = rb(l, u, r), p = rb(u, d, r), m = rb(f, p, r);
		ib([
			a,
			l,
			f,
			m
		], 0, n, i), ib([
			m,
			p,
			d,
			c
		], 0, n, i);
	}
	var a, o;
	return i;
}
function ab(e, t) {
	return ob(e, 0, e.length, t);
}
function ob(e, t, n, r, i) {
	let a = i || [], o = e[t], s = e[n - 1], c = 0, l = 1;
	for (let r = t + 1; r < n - 1; ++r) {
		let t = nb(e[r], o, s);
		t > c && (c = t, l = r);
	}
	return Math.sqrt(c) > r ? (ob(e, t, l + 1, r, a), ob(e, l, n, r, a)) : (a.length || a.push(o), a.push(s)), a;
}
function sb(e, t = .15, n) {
	let r = [], i = (e.length - 1) / 3;
	for (let n = 0; n < i; n++) ib(e, 3 * n, t, r);
	return n && n > 0 ? ob(r, 0, r.length, n) : r;
}
var cb = "none", lb = class {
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
		return this._d("line", [o6(e, t, n, r, a)], a);
	}
	rectangle(e, t, n, r, i) {
		let a = this._o(i), o = [], s = c6(e, t, n, r, a);
		if (a.fill) {
			let i = [
				[e, t],
				[e + n, t],
				[e + n, t + r],
				[e, t + r]
			];
			a.fillStyle === "solid" ? o.push(m6([i], a)) : o.push(h6([i], a));
		}
		return a.stroke !== cb && o.push(s), this._d("rectangle", o, a);
	}
	ellipse(e, t, n, r, i) {
		let a = this._o(i), o = [], s = u6(n, r, a), c = d6(e, t, a, s);
		if (a.fill) {
			if (a.fillStyle === "solid") {
				let n = d6(e, t, a, s).opset;
				n.type = "fillPath", o.push(n);
			} else o.push(h6([c.estimatedPoints], a));
		}
		return a.stroke !== cb && o.push(c.opset), this._d("ellipse", o, a);
	}
	circle(e, t, n, r) {
		let i = this.ellipse(e, t, n, n, r);
		return i.shape = "circle", i;
	}
	linearPath(e, t) {
		let n = this._o(t);
		return this._d("linearPath", [s6(e, !1, n)], n);
	}
	arc(e, t, n, r, i, a, o = !1, s) {
		let c = this._o(s), l = [], u = f6(e, t, n, r, i, a, o, !0, c);
		if (o && c.fill) {
			if (c.fillStyle === "solid") {
				let o = Object.assign({}, c);
				o.disableMultiStroke = !0;
				let s = f6(e, t, n, r, i, a, !0, !1, o);
				s.type = "fillPath", l.push(s);
			} else l.push(function(e, t, n, r, i, a, o) {
				let s = e, c = t, l = Math.abs(n / 2), u = Math.abs(r / 2);
				l += K(.01 * l, o), u += K(.01 * u, o);
				let d = i, f = a;
				for (; d < 0;) d += 2 * Math.PI, f += 2 * Math.PI;
				f - d > 2 * Math.PI && (d = 0, f = 2 * Math.PI);
				let p = (f - d) / o.curveStepCount, m = [];
				for (let e = d; e <= f; e += p) m.push([s + l * Math.cos(e), c + u * Math.sin(e)]);
				return m.push([s + l * Math.cos(f), c + u * Math.sin(f)]), m.push([s, c]), h6([m], o);
			}(e, t, n, r, i, a, c));
		}
		return c.stroke !== cb && l.push(u), this._d("arc", l, c);
	}
	curve(e, t) {
		let n = this._o(t), r = [], i = l6(e, n);
		if (n.fill && n.fill !== cb) {
			if (n.fillStyle === "solid") {
				let t = l6(e, Object.assign(Object.assign({}, n), {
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
					for (let r of e) r.length < 3 ? t.push(...r) : r.length === 3 ? t.push(...sb(eb([
						r[0],
						r[0],
						r[1],
						r[2]
					]), 10, (1 + n.roughness) / 2)) : t.push(...sb(eb(r), 10, (1 + n.roughness) / 2));
				}
				t.length && r.push(h6([t], n));
			}
		}
		return n.stroke !== cb && r.push(i), this._d("curve", r, n);
	}
	polygon(e, t) {
		let n = this._o(t), r = [], i = s6(e, !0, n);
		return n.fill && (n.fillStyle === "solid" ? r.push(m6([e], n)) : r.push(h6([e], n))), n.stroke !== cb && r.push(i), this._d("polygon", r, n);
	}
	path(e, t) {
		let n = this._o(t), r = [];
		if (!e) return this._d("path", r, n);
		e = (e || "").replace(/\n/g, " ").replace(/(-\s)/g, "-").replace("/(ss)/g", " ");
		let i = n.fill && n.fill !== "transparent" && n.fill !== cb, a = n.stroke !== cb, o = !!(n.simplification && n.simplification < 1), s = function(e, t, n) {
			let r = n6(t6(e6(e))), i = [], a = [], o = [0, 0], s = [], c = () => {
				s.length >= 4 && a.push(...sb(s, t)), s = [];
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
				let t = ab(e, n);
				t.length && u.push(t);
			}
			return u;
		}(e, 1, o ? 4 - 4 * (n.simplification || 1) : (1 + n.roughness) / 2), c = p6(e, n);
		if (i) {
			if (n.fillStyle === "solid") {
				if (s.length === 1) {
					let t = p6(e, Object.assign(Object.assign({}, n), {
						disableMultiStroke: !0,
						roughness: n.roughness ? n.roughness + n.fillShapeRoughnessGain : 0
					}));
					r.push({
						type: "fillPath",
						ops: this._mergedShape(t.ops)
					});
				} else r.push(m6(s, n));
			} else r.push(h6(s, n));
		}
		return a && (o ? s.forEach(((e) => {
			r.push(s6(e, !1, n));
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
						fill: cb
					};
					break;
				case "fillPath":
					t = {
						d: this.opsToPath(e),
						stroke: cb,
						strokeWidth: 0,
						fill: n.fill || cb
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
			stroke: t.fill || cb,
			strokeWidth: n,
			fill: cb
		};
	}
	_mergedShape(e) {
		return e.filter(((e, t) => t === 0 || e.op !== "move"));
	}
}, ub = class {
	constructor(e, t) {
		this.canvas = e, this.ctx = this.canvas.getContext("2d"), this.gen = new lb(t);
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
}, db = "http://www.w3.org/2000/svg", fb = class {
	constructor(e, t) {
		this.svg = e, this.gen = new lb(t);
	}
	draw(e) {
		let t = e.sets || [], n = e.options || this.getDefaultOptions(), r = this.svg.ownerDocument || window.document, i = r.createElementNS(db, "g"), a = e.options.fixedDecimalPlaceDigits;
		for (let o of t) {
			let t = null;
			switch (o.type) {
				case "path":
					t = r.createElementNS(db, "path"), t.setAttribute("d", this.opsToPath(o, a)), t.setAttribute("stroke", n.stroke), t.setAttribute("stroke-width", n.strokeWidth + ""), t.setAttribute("fill", "none"), n.strokeLineDash && t.setAttribute("stroke-dasharray", n.strokeLineDash.join(" ").trim()), n.strokeLineDashOffset && t.setAttribute("stroke-dashoffset", `${n.strokeLineDashOffset}`);
					break;
				case "fillPath":
					t = r.createElementNS(db, "path"), t.setAttribute("d", this.opsToPath(o, a)), t.setAttribute("stroke", "none"), t.setAttribute("stroke-width", "0"), t.setAttribute("fill", n.fill || ""), e.shape !== "curve" && e.shape !== "polygon" || t.setAttribute("fill-rule", "evenodd");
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
		let i = e.createElementNS(db, "path");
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
	canvas: (e, t) => new ub(e, t),
	svg: (e, t) => new fb(e, t),
	generator: (e) => new lb(e),
	newSeed: () => lb.newSeed()
}, pb = 1, mb = 3;
async function hb(e) {
	let t = e.getElementsByTagName("img");
	if (!t || t.length === 0) return;
	let n = !gb(e);
	await Promise.all([...t].map((e) => new Promise((t) => {
		function r() {
			if (e.style.display = "flex", e.style.flexDirection = "column", n) {
				let [t = mt.fontSize] = r0(B().fontSize ? B().fontSize : window.getComputedStyle(document.body).fontSize), n = t * 5 + "px";
				e.style.minWidth = n, e.style.maxWidth = n;
			} else e.style.width = "100%";
			t(e);
		}
		i(r, "setupImage"), setTimeout(() => {
			e.complete && r();
		}), e.addEventListener("error", r), e.addEventListener("load", r);
	})));
}
i(hb, "configureLabelImages");
function gb(e) {
	return e.nodeType === mb ? e.textContent?.trim() !== "" : e.nodeType !== pb || e.tagName.toLowerCase() === "img" ? !1 : [...e.childNodes].some(gb);
}
i(gb, "hasTextBesidesImages");
var _b = 3, vb = 32, yb = /* @__PURE__ */ i(async (e, t, n) => {
	let r = B(), i = e.insert("g").attr("class", n ?? "node default").attr("id", t.domId || t.id), a = i.insert("g").attr("class", "label").attr("style", l0(t.labelStyle)), o = [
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
	].filter((e) => e.text), s = t.width ? Math.max(t.width - 2 * (t.padding ?? 0), vb) : B().flowchart?.wrappingWidth ?? 200, c = r.c4?.wrap ?? !0 ? s : 1e400, l = await Promise.all(o.map(async (e) => {
		let n = a.append("g").attr("class", e.cssClass), i = await v4(n, ir(s0(e.text ?? ""), r), {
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
	for (let { el: e, box: t } of l) e.attr("transform", `translate(${u / 2 - t.x - t.width / 2}, ${d - t.y})`), d += t.height + _b;
	let f = l.length > 0 ? d - _b : 0;
	return a.insert("rect", ":first-child"), a.attr("transform", `translate(${-u / 2}, ${-f / 2})`), {
		shapeSvg: i,
		bbox: a.node().getBBox(),
		halfPadding: (t.padding ?? 0) / 2,
		label: a
	};
}, "c4LabelHelper"), bb = /* @__PURE__ */ i((e, t) => {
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
	if (t.stereotype !== void 0) return yb(e, t, n);
	let i, a = t.useHtmlLabels || Et(B()?.htmlLabels);
	i = n || "node default";
	let o = e.insert("g").attr("class", i).attr("id", t.domId || t.id), s = o.insert("g").attr("class", "label").attr("style", l0(t.labelStyle)), c;
	c = t.label === void 0 ? "" : typeof t.label == "string" ? t.label : t.label[0];
	let l = !!t.icon || !!t.img, u = t.labelType === "markdown", d = c && !t.width && !r ? t.minWidth ?? 0 : 0, f = await v4(s, ir(s0(c), B()), {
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
		await hb(e), m = await n4.measure(() => e.getBoundingClientRect()), m = bb(m, d), t.attr("width", m.width), t.attr("height", m.height);
	} else m = await n4.measure(() => f.getBBox()), m = bb(m, d);
	return a ? s.attr("transform", "translate(" + -m.width / 2 + ", " + -m.height / 2 + ")") : s.attr("transform", "translate(0, " + -m.height / 2 + ")"), t.centerLabel && s.attr("transform", "translate(" + -m.width / 2 + ", " + -m.height / 2 + ")"), s.insert("rect", ":first-child"), {
		shapeSvg: o,
		bbox: m,
		halfPadding: p,
		label: s
	};
}, "labelHelper"), xb = /* @__PURE__ */ i(async (e, t, n) => {
	let r = n.useHtmlLabels ?? Cn(B()), i = e.insert("g").attr("class", "label").attr("style", n.labelStyle || ""), a = await v4(i, ir(s0(t), B()), {
		useHtmlLabels: r,
		width: n.width || B()?.flowchart?.wrappingWidth,
		style: n.labelStyle,
		addSvgBackground: !!n.icon || !!n.img
	}), o = n.padding / 2, s;
	if (Cn(B())) {
		let e = a.children[0], t = V(a);
		s = await n4.measure(() => e.getBoundingClientRect()), t.attr("width", s.width), t.attr("height", s.height);
	} else s = await n4.measure(() => a.getBBox());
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
function Sb(e, t, n, r, i, a) {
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
i(Sb, "generateFullSineWavePoints");
function Cb(e, t, n, r, i, a) {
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
i(Cb, "generateCirclePoints");
function wb(e) {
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
i(wb, "mergePaths");
var Tb = /* @__PURE__ */ i((e, t) => {
	var n = e.x, r = e.y, i = t.x - n, a = t.y - r, o = e.width / 2, s = e.height / 2, c, l;
	return Math.abs(a) * o > Math.abs(i) * s ? (a < 0 && (s = -s), c = a === 0 ? 0 : s * i / a, l = s) : (i < 0 && (o = -o), c = o, l = i === 0 ? 0 : o * a / i), {
		x: n + c,
		y: r + l
	};
}, "intersectRect");
function Eb(e, t) {
	return e.intersect(t);
}
i(Eb, "intersectNode");
var e8 = Eb;
function t8(e, t, n, r) {
	var i = e.x, a = e.y, o = i - r.x, s = a - r.y, c = Math.sqrt(t * t * s * s + n * n * o * o), l = Math.abs(t * n * o / c);
	r.x < i && (l = -l);
	var u = Math.abs(t * n * s / c);
	return r.y < a && (u = -u), {
		x: i + l,
		y: a + u
	};
}
i(t8, "intersectEllipse");
var n8 = t8;
function r8(e, t, n) {
	return n8(e, t, t, n);
}
i(r8, "intersectCircle");
var i8 = r8;
function a8(e, t, n, r) {
	{
		let i = t.y - e.y, a = e.x - t.x, o = t.x * e.y - e.x * t.y, s = i * n.x + a * n.y + o, c = i * r.x + a * r.y + o, l = 1e-6;
		if (s !== 0 && c !== 0 && o8(s, c)) return;
		let u = r.y - n.y, d = n.x - r.x, f = r.x * n.y - n.x * r.y, p = u * e.x + d * e.y + f, m = u * t.x + d * t.y + f;
		if (Math.abs(p) < l && Math.abs(m) < l && o8(p, m)) return;
		let h = i * d - u * a;
		return h === 0 ? void 0 : {
			x: (a * f - d * o) / h,
			y: (u * o - i * f) / h
		};
	}
}
i(a8, "intersectLine");
function o8(e, t) {
	return e * t > 0;
}
i(o8, "sameSign");
var s8 = a8;
function c8(e, t, n) {
	let r = e.x, i = e.y, a = [], o = 1e400, s = 1e400;
	typeof t.forEach == "function" ? t.forEach(function(e) {
		o = Math.min(o, e.x), s = Math.min(s, e.y);
	}) : (o = Math.min(o, t.x), s = Math.min(s, t.y));
	let c = r - e.width / 2 - o, l = i - e.height / 2 - s;
	for (let r = 0; r < t.length; r++) {
		let i = t[r], o = t[r < t.length - 1 ? r + 1 : 0], s = s8(e, n, {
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
i(c8, "intersectPolygon");
var Q = {
	node: e8,
	circle: i8,
	ellipse: n8,
	polygon: c8,
	rect: Tb
}, l8 = /* @__PURE__ */ i((e, t, n, r, i) => [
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
].join(" "), "createRoundedRectPathD"), u8 = /* @__PURE__ */ i(async (e, t, n, r = !1, i = !1) => {
	let a = t || "";
	typeof a == "object" && (a = a[0]);
	let o = B(), s = Cn(o);
	return await v4(e, a, {
		style: n,
		isTitle: r,
		useHtmlLabels: s,
		markdown: !1,
		isNode: i,
		width: 1e400
	}, o);
}, "createLabel");
function d8(e, t) {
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
	return d.attr("class", "anchor").attr("style", l0(o)), Y(t, d), t.intersect = function(e) {
		return l.info("Circle intersect", t, 1, e), Q.circle(t, 1, e);
	}, a;
}
i(d8, "anchor");
function f8(e, t, n, r, i, a, o) {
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
i(f8, "generateArcPoints");
function p8(e, t, n) {
	let [r, i] = [t, n].sort((e, t) => t - e);
	return i * (1 - Math.sqrt(1 - (e / r / 2) ** 2));
}
i(p8, "calculateArcSagitta");
async function m8(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let a = t.padding ?? 0, o = t.look === "neo" ? 16 : a, s = t.look === "neo" ? 12 : a, c = /* @__PURE__ */ i((e) => e + s, "calcTotalHeight"), l = /* @__PURE__ */ i((e) => {
		let t = e / 2;
		return [t / (2.5 + e / 50), t];
	}, "calcEllipseRadius"), { shapeSvg: u, bbox: d } = await J(e, t, X(t)), f = c(t?.height ? t?.height : d.height), [p, m] = l(f), h = p8(f, p, m), g = (t?.width ? t?.width : d.width) + o * 2 + h - h, _ = f, { cssStyles: v } = t, y = [
		{
			x: g / 2,
			y: -_ / 2
		},
		{
			x: -g / 2,
			y: -_ / 2
		},
		...f8(-g / 2, -_ / 2, -g / 2, _ / 2, p, m, !1),
		{
			x: g / 2,
			y: _ / 2
		},
		...f8(g / 2, _ / 2, g / 2, -_ / 2, p, m, !0)
	], b = q.svg(u), x = G(t, {});
	t.look !== "handDrawn" && (x.roughness = 0, x.fillStyle = "solid");
	let S = Z(y), C = b.path(S, x), w = u.insert(() => C, ":first-child");
	return w.attr("class", "basic label-container outer-path"), v && t.look !== "handDrawn" && w.selectAll("path").attr("style", v), r && t.look !== "handDrawn" && w.selectAll("path").attr("style", r), w.attr("transform", `translate(${p / 2}, 0)`), Y(t, w), t.intersect = function(e) {
		return Q.polygon(t, y, e);
	}, u;
}
i(m8, "bowTieRect");
async function h8(e, t, { config: { themeVariables: n } }) {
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
i(h8, "bucket");
var g8 = 20, _8 = 8, v8 = 80, y8 = 8;
function b8(e) {
	let { themeVariables: t } = B(), n = t.clusterBkg, r = t.clusterBorder;
	return e === "flow" ? {
		rx: 10,
		fill: "none",
		stroke: t.flowContainerStroke || t.secondaryBorderColor,
		strokeWidth: .75,
		cssClass: "flow-collapsed"
	} : {
		rx: y8,
		fill: n,
		stroke: r,
		cssClass: "collapsed-group"
	};
}
i(b8, "getCollapsedStyle");
async function x8(e, t) {
	let n = b8(t.metadata?.containerType), { fill: r, stroke: i } = n, { nodeStyles: a } = W(t), { shapeSvg: o, bbox: s } = await J(e, t, X(t)), { theme: c, themeVariables: l } = B();
	c3(o, t.colorIndex, c, l.borderColorArray);
	let u = t.padding ?? 8, d = s.height, f = Math.max(s.width + u * 2, v8, t?.width ?? 0), p = Math.max(d + _8 + g8 + u * 2, t?.height ?? 0), m = -f / 2, h = -p / 2, g = -(_8 + g8) / 2, _ = o.select(".label"), v;
	if (_ && (t.useHtmlLabels ?? Cn(B()) ? _.attr("transform", `translate(${-s.width / 2}, ${-s.height / 2 + g})`) : _.attr("transform", `translate(0, ${-s.height / 2 + g})`)), t.look === "handDrawn") {
		let e = q.svg(o), a = G(t, {
			fill: r,
			stroke: i,
			...n.strokeWidth === void 0 ? {} : { strokeWidth: n.strokeWidth },
			...r === "none" ? { fillWeight: 0 } : { fillStyle: "solid" }
		}), s = e.path(l8(m, h, f, p, n.rx), a);
		(v = o.insert(() => s, ":first-child")).attr("class", "basic label-container " + n.cssClass).attr("style", l0(t.cssStyles));
	} else (v = o.insert("rect", ":first-child")).attr("class", "basic label-container " + n.cssClass).attr("style", a).attr("rx", n.rx).attr("ry", n.rx).attr("x", m).attr("y", h).attr("width", f).attr("height", p).attr("fill", r).attr("stroke", i), n.strokeWidth !== void 0 && v.attr("stroke-width", n.strokeWidth + "px");
	let y = h + u + d + _8;
	o.append("line").attr("class", "collapsed-separator").attr("x1", m + 8).attr("y1", y).attr("x2", m + f - 8).attr("y2", y).attr("stroke", i).attr("stroke-dasharray", "3, 3");
	let b = y + g8 / 2;
	for (let e = -1; e <= 1; e++) o.append("circle").attr("class", "collapsed-indicator").attr("cx", e * 10).attr("cy", b).attr("r", 2.5).attr("fill", i);
	return Y(t, v), t.calcIntersect = function(e, t) {
		return Q.rect(e, t);
	}, t.intersect = function(e) {
		return Q.rect(t, e);
	}, o;
}
i(x8, "collapsedGroup");
function S8(e, t, n, r) {
	return e.insert("polygon", ":first-child").attr("points", r.map(function(e) {
		return e.x + "," + e.y;
	}).join(" ")).attr("class", "label-container").attr("transform", "translate(" + -t / 2 + "," + n / 2 + ")");
}
i(S8, "insertPolygonShape");
var C8 = [
	"right",
	"left",
	"up",
	"down"
], w8 = "point", T8 = /* @__PURE__ */ i((e) => {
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
}, "expandAndDeduplicateDirections"), E8 = /* @__PURE__ */ i((e) => C8.filter((t) => e.has(t)).join("|") || w8, "getDirectionKey"), ex = {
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
	[w8]: () => [{
		x: 0,
		y: 0
	}]
}, tx = /* @__PURE__ */ i((e, t, n, r) => {
	let i = T8(e), a = (n.padding ?? 0) / 2, o = t.height + 4 * a, s = o / 2, c = r ?? t.width + 2 * s + 2 * a;
	return (ex[E8(i)] ?? ex[w8])({
		height: o,
		midpoint: s,
		padding: a,
		width: c
	});
}, "getArrowPoints");
async function nx(e, t) {
	let n = t, { shapeSvg: r, bbox: i } = await J(e, n, X(n)), a = n.padding ?? 0, o = i.height + 2 * a, s = o / 2, c = i.width + 2 * s + a, l = n.width ?? 0, u = n.positioned && (n.widthInColumns ?? 1) > 1 && l > c ? l : c, d = tx(n.directions ?? [], i, n, u), f = S8(r, u, o, d);
	return f.attr("style", n.style ?? null), Y(n, f), n.intersect = function(e) {
		return Q.polygon(n, d, e);
	}, r;
}
i(nx, "block_arrow");
async function rx(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, label: s } = await J(e, t, X(t)), c = n?.nodeBorder ?? n?.lineColor ?? "currentColor", l = t.padding ?? 12, u = Math.max(o.width + l * 2, t.width ?? 0, 90), d = Math.max(o.height + l * 2 + 18, t.height ?? 0), f = -d / 2, { cssStyles: p } = t, m = a.insert("g", ":first-child").attr("class", "basic label-container");
	if (t.look === "handDrawn") {
		let e = q.svg(a).path(l8(-u / 2, f, u, d, 12), G(t, {}));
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
i(rx, "browser");
var ix = 12;
async function ax(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 28 : i, o = t.look === "neo" ? 24 : i, { shapeSvg: s, bbox: c } = await J(e, t, X(t)), l = (t?.width ?? c.width) + (t.look === "neo" ? a * 2 : a + ix), u = (t?.height ?? c.height) + (t.look === "neo" ? o * 2 : o), d = l, f = -u, p = [
		{
			x: 0 + ix,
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
			y: f + ix
		},
		{
			x: 0 + ix,
			y: f
		}
	], m, { cssStyles: h } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(s), n = G(t, {}), r = Z(p), i = e.path(r, n);
		m = s.insert(() => i, ":first-child").attr("transform", `translate(${-l / 2}, ${u / 2})`), h && m.attr("style", h);
	} else m = S8(s, l, u, p);
	return r && m.attr("style", r), Y(t, m), t.intersect = function(e) {
		return Q.polygon(t, p, e);
	}, s;
}
i(ax, "card");
function ox(e, t) {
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
i(ox, "choice");
async function sx(e, t, n) {
	let { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, halfPadding: s } = await J(e, t, X(t), { ignoreMinWidth: !0 }), c = n?.padding ?? s, u = Math.sqrt(o.width ** 2 + o.height ** 2) / 2, d = t.look === "neo" ? u + 16 : u + c, f, { cssStyles: p } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(a), n = G(t, {}), r = e.circle(0, 0, d * 2, n);
		(f = a.insert(() => r, ":first-child")).attr("class", "basic label-container").attr("style", l0(p));
	} else f = a.insert("circle", ":first-child").attr("class", "basic label-container").attr("style", i).attr("r", d).attr("cx", 0).attr("cy", 0);
	return Y(t, f), t.calcIntersect = function(e, t) {
		let n = e.width / 2;
		return Q.circle(e, n, t);
	}, t.intersect = function(e) {
		return l.info("Circle intersect", t, d, e), Q.circle(t, d, e);
	}, a;
}
i(sx, "circle");
async function cx(e, t) {
	let n = t, { shapeSvg: r, bbox: i, halfPadding: a } = await J(e, n, [
		"node",
		n.cssClasses,
		n.class
	].filter(Boolean).join(" ")), o = r.insert("rect", ":first-child"), s = n.padding ?? 0, c = n.positioned ? n.width ?? 0 : i.width + s, l = n.positioned ? n.height ?? 0 : i.height + s, u = n.positioned ? -c / 2 : -i.width / 2 - a, d = n.positioned ? -l / 2 : -i.height / 2 - a;
	return o.attr("class", "basic cluster composite label-container").attr("style", n.style ?? null).attr("rx", n.rx ?? null).attr("ry", n.ry ?? null).attr("x", u).attr("y", d).attr("width", c).attr("height", l), Y(n, o), n.intersect = function(e) {
		return Q.rect(n, e);
	}, r;
}
i(cx, "composite");
async function lx(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, label: s } = await J(e, t, X(t)), c = n?.nodeBorder ?? n?.lineColor ?? "currentColor", l = t.padding ?? 12, u = Math.max(o.width + l * 2, t.width ?? 0, 90), d = Math.max(o.height + l * 2 + 20, t.height ?? 0), f = -d / 2, { cssStyles: p } = t, m = a.insert("g", ":first-child").attr("class", "basic label-container");
	if (t.look === "handDrawn") {
		let e = q.svg(a).path(l8(-u / 2, f, u, d, 12), G(t, {}));
		m.node()?.appendChild(e), p && m.attr("style", p);
	} else m.append("rect").attr("x", -u / 2).attr("y", f).attr("width", u).attr("height", d).attr("rx", 12).attr("ry", 12).attr("style", i);
	m.append("text").attr("x", -u / 2 + 12).attr("y", f + 16).attr("class", "console-glyph").attr("style", `font-family:monospace;font-weight:bold;font-size:14px;fill:${c}`).text(">_"), Y(t, m);
	let h = f + 20 + (d - 20) / 2;
	return s.attr("transform", `translate(${-(o.width / 2) - (o.x - (o.left ?? 0))}, ${h - o.height / 2 - (o.y - (o.top ?? 0))})`), t.intersect = function(e) {
		return Q.rect(t, e);
	}, a;
}
i(lx, "consoleWindow");
function ux(e) {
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
i(ux, "createLine");
function dx(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n, t.label = "";
	let i = e.insert("g").attr("class", X(t)).attr("id", t.domId ?? t.id), a = Math.max(30, t?.width ?? 0), { cssStyles: o } = t, s = q.svg(i), c = G(t, {});
	t.look !== "handDrawn" && (c.roughness = 0, c.fillStyle = "solid");
	let u = s.circle(0, 0, a * 2, c), d = ux(a), f = s.path(d, c), p = i.insert(() => u, ":first-child");
	return p.insert(() => f), p.attr("class", "outer-path"), o && t.look !== "handDrawn" && p.selectAll("path").attr("style", o), r && t.look !== "handDrawn" && p.selectAll("path").attr("style", r), Y(t, p), t.intersect = function(e) {
		return l.info("crossedCircle intersect", t, {
			radius: a,
			point: e
		}), Q.circle(t, a, e);
	}, i;
}
i(dx, "crossedCircle");
function fx(e, t, n, r = 100, i = 0, a = 180) {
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
i(fx, "generateCirclePoints");
async function px(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await J(e, t, X(t)), s = t.look === "neo" ? 18 : t.padding ?? 0, c = t.look === "neo" ? 12 : t.padding ?? 0, l = a.width + s, u = a.height + c, d = Math.max(5, u * .1), { cssStyles: f } = t, p = [
		...fx(l / 2, -u / 2, d, 30, -90, 0),
		{
			x: -l / 2 - d,
			y: d
		},
		...fx(l / 2 + d * 2, -d, d, 20, -180, -270),
		...fx(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: -l / 2 - d,
			y: -u / 2
		},
		...fx(l / 2, u / 2, d, 20, 0, 90)
	], m = [
		{
			x: l / 2,
			y: -u / 2 - d
		},
		{
			x: -l / 2,
			y: -u / 2 - d
		},
		...fx(l / 2, -u / 2, d, 20, -90, 0),
		{
			x: -l / 2 - d,
			y: -d
		},
		...fx(l / 2 + l * .1, -d, d, 20, -180, -270),
		...fx(l / 2 + l * .1, d, d, 20, -90, -180),
		{
			x: -l / 2 - d,
			y: u / 2
		},
		...fx(l / 2, u / 2, d, 20, 0, 90),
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
i(px, "curlyBraceLeft");
function mx(e, t, n, r = 100, i = 0, a = 180) {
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
i(mx, "generateCirclePoints");
async function hx(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await J(e, t, X(t)), s = t.look === "neo" ? 18 : t.padding ?? 0, c = t.look === "neo" ? 12 : t.padding ?? 0, l = a.width + (t.look === "neo" ? s * 2 : s), u = a.height + (t.look === "neo" ? c * 2 : c), d = Math.max(5, u * .1), { cssStyles: f } = t, p = [
		...mx(l / 2, -u / 2, d, 20, -90, 0),
		{
			x: l / 2 + d,
			y: -d
		},
		...mx(l / 2 + d * 2, -d, d, 20, -180, -270),
		...mx(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: l / 2 + d,
			y: u / 2
		},
		...mx(l / 2, u / 2, d, 20, 0, 90)
	], m = [
		{
			x: -l / 2,
			y: -u / 2 - d
		},
		{
			x: l / 2,
			y: -u / 2 - d
		},
		...mx(l / 2, -u / 2, d, 20, -90, 0),
		{
			x: l / 2 + d,
			y: -d
		},
		...mx(l / 2 + d * 2, -d, d, 20, -180, -270),
		...mx(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: l / 2 + d,
			y: u / 2
		},
		...mx(l / 2, u / 2, d, 20, 0, 90),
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
i(hx, "curlyBraceRight");
function gx(e, t, n, r = 100, i = 0, a = 180) {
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
i(gx, "generateCirclePoints");
async function _x(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await J(e, t, X(t)), s = t.look === "neo" ? 18 : t.padding ?? 0, c = t.look === "neo" ? 12 : t.padding ?? 0, l = a.width + (t.look === "neo" ? s * 2 : s), u = a.height + (t.look === "neo" ? c * 2 : c), d = Math.max(5, u * .1), { cssStyles: f } = t, p = [
		...gx(l / 2, -u / 2, d, 30, -90, 0),
		{
			x: -l / 2 - d,
			y: d
		},
		...gx(l / 2 + d * 2, -d, d, 20, -180, -270),
		...gx(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: -l / 2 - d,
			y: -u / 2
		},
		...gx(l / 2, u / 2, d, 20, 0, 90)
	], m = [
		...gx(-l / 2 + d + d / 2, -u / 2, d, 20, -90, -180),
		{
			x: l / 2 - d / 2,
			y: d
		},
		...gx(-l / 2 - d / 2, -d, d, 20, 0, 90),
		...gx(-l / 2 - d / 2, d, d, 20, -90, 0),
		{
			x: l / 2 - d / 2,
			y: -d
		},
		...gx(-l / 2 + d + d / 2, u / 2, d, 30, -180, -270)
	], h = [
		{
			x: l / 2,
			y: -u / 2 - d
		},
		{
			x: -l / 2,
			y: -u / 2 - d
		},
		...gx(l / 2, -u / 2, d, 20, -90, 0),
		{
			x: -l / 2 - d,
			y: -d
		},
		...gx(l / 2 + d * 2, -d, d, 20, -180, -270),
		...gx(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: -l / 2 - d,
			y: u / 2
		},
		...gx(l / 2, u / 2, d, 20, 0, 90),
		{
			x: -l / 2,
			y: u / 2 + d
		},
		{
			x: l / 2 - d - d / 2,
			y: u / 2 + d
		},
		...gx(-l / 2 + d + d / 2, -u / 2, d, 20, -90, -180),
		{
			x: l / 2 - d / 2,
			y: d
		},
		...gx(-l / 2 - d / 2, -d, d, 20, 0, 90),
		...gx(-l / 2 - d / 2, d, d, 20, -90, 0),
		{
			x: l / 2 - d / 2,
			y: -d
		},
		...gx(-l / 2 + d + d / 2, u / 2, d, 30, -180, -270)
	], g = q.svg(i), _ = G(t, { fill: "none" });
	t.look !== "handDrawn" && (_.roughness = 0, _.fillStyle = "solid");
	let v = Z(p).replace("Z", ""), y = g.path(v, _), b = Z(m).replace("Z", ""), x = g.path(b, _), S = Z(h), C = g.path(S, { ..._ }), w = i.insert("g", ":first-child");
	return w.insert(() => C, ":first-child").attr("stroke-opacity", 0), w.insert(() => y, ":first-child"), w.insert(() => x, ":first-child"), w.attr("class", "text"), f && t.look !== "handDrawn" && w.selectAll("path").attr("style", f), r && t.look !== "handDrawn" && w.selectAll("path").attr("style", r), w.attr("transform", `translate(${d - d / 4}, 0)`), o.attr("transform", `translate(${-l / 2 + (t.padding ?? 0) / 2 - (a.x - (a.left ?? 0))},${-u / 2 + (t.padding ?? 0) / 2 - (a.y - (a.top ?? 0))})`), Y(t, w), t.intersect = function(e) {
		return Q.polygon(t, h, e);
	}, i;
}
i(_x, "curlyBraces");
async function vx(e, t) {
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
		...Cb(-y, -v / 2, u, 50, 270, 90)
	], S = Z(x), C = h.path(S, g), w = s.insert(() => C, ":first-child");
	return w.attr("class", "basic label-container outer-path"), m && t.look !== "handDrawn" && w.selectChildren("path").attr("style", m), r && t.look !== "handDrawn" && w.selectChildren("path").attr("style", r), w.attr("transform", `translate(${-p / 2}, ${-l / 2})`), Y(t, w), t.intersect = function(e) {
		return Q.polygon(t, x, e);
	}, s;
}
i(vx, "curvedTrapezoid");
async function yx(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await J(e, t, X(t)), s = t.padding ?? 20, c = Math.max(a.width + s * 2, t.width ?? 0, 100), l = Math.min(Math.max(c * .23, 16), 56), u = l * .27, d = Math.max(a.height + s * 2, t.height ? t.height - (2 * l - u) : 0), f = Math.min(c * .177, d * .45), p = d + 2 * l - u, m = -p / 2, h = m + 2 * l - u, g = i.insert("g", ":first-child").attr("class", "basic label-container"), { cssStyles: _ } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(i), n = G(t, {}), r = e.path(l8(-c / 2, h, c, d, f), n), a = e.circle(0, m + l, l * 2, n);
		g.insert(() => a, ":first-child"), g.insert(() => r, ":first-child"), _ && g.attr("style", _);
	} else g.append("rect").attr("x", -c / 2).attr("y", h).attr("width", c).attr("height", d).attr("rx", f).attr("ry", f).attr("style", r), g.append("circle").attr("cx", 0).attr("cy", m + l).attr("r", l).attr("style", r);
	Y(t, g);
	let v = h + d / 2;
	o.attr("transform", `translate(${-(a.width / 2) - (a.x - (a.left ?? 0))}, ${v - a.height / 2 - (a.y - (a.top ?? 0))})`);
	let y = m + l, b = Math.asin(Math.min(1, (h - y) / l)) * 180 / Math.PI, x = [
		...Cb(0, -y, l, 24, 180 + b, -b),
		...Cb(-(-c / 2 + f), -(h + f), f, 12, 90, 0),
		...Cb(-(-c / 2 + f), -(p / 2 - f), f, 12, 360, 270),
		...Cb(-(c / 2 - f), -(p / 2 - f), f, 12, 270, 180),
		...Cb(-(c / 2 - f), -(h + f), f, 12, 180, 90)
	];
	return t.intersect = function(e) {
		return Q.polygon(t, x, e);
	}, i;
}
i(yx, "person");
var bx = /* @__PURE__ */ i((e, t, n, r, i, a) => [
	`M${e},${t + a}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`a${i},${a} 0,0,0 ${-n},0`,
	`l0,${r}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`l0,${-r}`
].join(" "), "createCylinderPathD"), xx = /* @__PURE__ */ i((e, t, n, r, i, a) => [
	`M${e},${t + a}`,
	`M${e + n},${t + a}`,
	`a${i},${a} 0,0,0 ${-n},0`,
	`l0,${r}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`l0,${-r}`
].join(" "), "createOuterCylinderPathD"), Sx = /* @__PURE__ */ i((e, t, n, r, i, a) => [`M${e - n / 2},${-r / 2}`, `a${i},${a} 0,0,0 ${n},0`].join(" "), "createInnerCylinderPathD"), Cx = 8, wx = 8;
async function Tx(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 24 : i, o = t.look === "neo" ? 24 : i, s = t.width ?? 0;
	if (t.width && (t.width -= o, t.width < wx && (t.width = wx)), t.height) {
		let e = s / 2 / (2.5 + s / 50);
		t.height = t.height - a - e * 3, t.height < Cx && (t.height = Cx);
	}
	let { shapeSvg: c, bbox: l, label: u } = await J(e, t, X(t)), d = Math.max(t.width ?? 0, l.width) + o, f = d / 2, p = f / (2.5 + d / 50), m = Math.max(t.height ?? 0, l.height) + a + p, h, { cssStyles: g } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(c), n = xx(0, 0, d, m, f, p), r = Sx(0, p, d, m, f, p), i = G(t, {}), a = e.path(n, i), o = e.path(r, G(t, { fill: "none" }));
		h = c.insert(() => o, ":first-child"), (h = c.insert(() => a, ":first-child")).attr("class", "basic label-container"), g && h.attr("style", g);
	} else {
		let e = bx(0, 0, d, m, f, p);
		h = c.insert("path", ":first-child").attr("d", e).attr("class", "basic label-container outer-path").attr("style", l0(g)).attr("style", r);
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
i(Tx, "cylinder");
async function Ex(e, t, n) {
	let { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o } = await J(e, t, X(t)), s = Math.max(o.width + n.labelPaddingX * 2, t?.width || 0), c = Math.max(o.height + n.labelPaddingY * 2, t?.height || 0), l = -s / 2, u = -c / 2, d, { rx: f, ry: p } = t, { cssStyles: m } = t;
	if (n?.rx && n.ry && (f = n.rx, p = n.ry), t.look === "handDrawn") {
		let e = q.svg(a), n = G(t, {}), r = f || p ? e.path(l8(l, u, s, c, f || 0), n) : e.rectangle(l, u, s, c, n);
		(d = a.insert(() => r, ":first-child")).attr("class", "basic label-container").attr("style", l0(m));
	} else (d = a.insert("rect", ":first-child")).attr("class", "basic label-container").attr("style", i).attr("rx", l0(f)).attr("ry", l0(p)).attr("x", l).attr("y", u).attr("width", s).attr("height", c);
	return Y(t, d, t.look === "handDrawn" ? void 0 : {
		width: s,
		height: c
	}), t.calcIntersect = function(e, t) {
		return Q.rect(e, t);
	}, t.intersect = function(e) {
		return Q.rect(t, e);
	}, a;
}
i(Ex, "drawRect");
async function e5(e, t) {
	let { cssClasses: n, labelPaddingX: r, labelPaddingY: i, padding: a, width: o, height: s } = t, c = await Ex(e, t, {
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
i(e5, "datastore");
async function t5(e, t) {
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
i(t5, "dividedRectangle");
async function n5(e, t) {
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
		(p = s.insert("g", ":first-child")).attr("class", l0(t.cssClasses)).attr("style", l0(m)), p.node()?.appendChild(i), p.node()?.appendChild(a);
	} else {
		p = s.insert("g", ":first-child");
		let e = p.insert("circle", ":first-child"), t = p.insert("circle");
		p.attr("class", "basic label-container").attr("style", r), e.attr("class", "outer-circle").attr("style", r).attr("r", f).attr("cx", 0).attr("cy", 0), t.attr("class", "inner-circle").attr("style", r).attr("r", d).attr("cx", 0).attr("cy", 0);
	}
	return Y(t, p), t.intersect = function(e) {
		return l.info("DoubleCircle intersect", t, f, e), Q.circle(t, f, e);
	}, s;
}
i(n5, "doublecircle");
async function r5(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, halfPadding: o } = await J(e, t, X(t)), { theme: s, themeVariables: c } = B();
	c3(i, t.colorIndex, s, c.borderColorArray);
	let l = o ?? 10, u = a.width / 2 + l * 2, d = a.height / 2 + l * 2, f, { cssStyles: p } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(i), n = G(t, {}), r = e.ellipse(0, 0, u * 2, d * 2, n);
		(f = i.insert(() => r, ":first-child")).attr("class", "basic label-container"), p && f.attr("style", p);
	} else f = i.insert("ellipse", ":first-child").attr("class", "basic label-container").attr("style", r).attr("rx", u).attr("ry", d).attr("cx", 0).attr("cy", 0);
	return t.width = u * 2, t.height = d * 2, Y(t, f), t.calcIntersect = function(e, t) {
		let n = e.width / 2, r = e.height / 2;
		return Q.ellipse(e, n, r, t);
	}, t.intersect = function(e) {
		return Q.ellipse(t, u, d, e);
	}, i;
}
i(r5, "usecaseEllipse");
function i5(e, t, { config: { themeVariables: n } }) {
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
i(i5, "filledCircle");
var a5 = 10, o5 = 10;
async function s5(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? i * 2 : i;
	(t.width || t.height) && (t.height = t?.height ?? 0, t.height < a5 && (t.height = a5), t.width = (t?.width ?? 0) - a - a / 2, t.width < o5 && (t.width = o5));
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
i(s5, "flippedTriangle");
async function c5(e, t) {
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
i(c5, "folder");
function l5(e, t, { dir: n, config: { state: r, themeVariables: i } }) {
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
i(l5, "forkJoin");
async function u5(e, t) {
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
		...Cb(-f / 2 + u, 0, u, 50, 90, 270),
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
i(u5, "halfRoundedRectangle");
var d5 = /* @__PURE__ */ i((e, t, n, r, i) => [
	`M${e + i},${t}`,
	`L${e + n - i},${t}`,
	`L${e + n},${t - r / 2}`,
	`L${e + n - i},${t - r}`,
	`L${e + i},${t - r}`,
	`L${e},${t - r / 2}`,
	"Z"
].join(" "), "createHexagonPathD");
async function f5(e, t) {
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
		let e = q.svg(c), n = G(t, {}), r = d5(0, 0, f, u, d), i = e.path(r, n);
		m = c.insert(() => i, ":first-child").attr("transform", `translate(${-f / 2}, ${u / 2})`), h && m.attr("style", h);
	} else m = S8(c, f, u, p);
	return r && m.attr("style", r), t.width = f, t.height = u, Y(t, m), t.intersect = function(e) {
		return Q.polygon(t, p, e);
	}, c;
}
i(f5, "hexagon");
async function p5(e, t) {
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
i(p5, "hourglass");
async function m5(e, t, { config: { themeVariables: n, flowchart: r } }) {
	let { labelStyles: i } = W(t);
	t.labelStyle = i;
	let a = t.assetHeight ?? 48, o = t.assetWidth ?? 48, s = Math.max(a, o), c = r?.wrappingWidth;
	t.width = Math.max(s, c ?? 0);
	let { shapeSvg: u, bbox: d, label: f } = await J(e, t, "icon-shape default"), p = t.pos === "t", m = s, h = s, { nodeBorder: g } = n, { stylesMap: _ } = S4(t), v = -h / 2, y = -m / 2, b = t.label ? 8 : 0, x = q.svg(u), S = G(t, {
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
		e.html(`<g>${await Eh(t.icon, {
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
i(m5, "icon");
async function h5(e, t, { config: { themeVariables: n, flowchart: r } }) {
	let { labelStyles: i } = W(t);
	t.labelStyle = i;
	let a = t.assetHeight ?? 48, o = t.assetWidth ?? 48, s = Math.max(a, o), c = r?.wrappingWidth;
	t.width = Math.max(s, c ?? 0);
	let { shapeSvg: u, bbox: d, label: f } = await J(e, t, "icon-shape default"), p = t.label ? 8 : 0, m = t.pos === "t", { nodeBorder: h, mainBkg: g } = n, { stylesMap: _ } = S4(t), v = q.svg(u), y = G(t, {});
	t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid"), y.stroke = _.get("fill") ?? g;
	let b = u.append("g");
	t.icon && b.html(`<g>${await Eh(t.icon, {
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
i(h5, "iconCircle");
async function g5(e, t, { config: { themeVariables: n, flowchart: r } }) {
	let { labelStyles: i } = W(t);
	t.labelStyle = i;
	let a = t.assetHeight ?? 48, o = t.assetWidth ?? 48, s = Math.max(a, o), c = r?.wrappingWidth;
	t.width = Math.max(s, c ?? 0);
	let { shapeSvg: u, bbox: d, halfPadding: f, label: p } = await J(e, t, "icon-shape default"), m = t.pos === "t", h = s + f * 2, g = s + f * 2, { nodeBorder: _, mainBkg: v } = n, { stylesMap: y } = S4(t), b = -g / 2, x = -h / 2, S = t.label ? 8 : 0, C = q.svg(u), w = G(t, {});
	t.look !== "handDrawn" && (w.roughness = 0, w.fillStyle = "solid"), w.stroke = y.get("fill") ?? v;
	let T = C.path(l8(b, x, g, h, 5), w), E = Math.max(g, d.width), D = h + d.height + S, O = C.rectangle(-E / 2, -D / 2, E, D, {
		...w,
		fill: "transparent",
		stroke: "none"
	}), k = u.insert(() => T, ":first-child").attr("class", "icon-shape2"), A = u.insert(() => O);
	if (t.icon) {
		let e = u.append("g");
		e.html(`<g>${await Eh(t.icon, {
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
i(g5, "iconRounded");
async function _5(e, t, { config: { themeVariables: n, flowchart: r } }) {
	let { labelStyles: i } = W(t);
	t.labelStyle = i;
	let a = t.assetHeight ?? 48, o = t.assetWidth ?? 48, s = Math.max(a, o), c = r?.wrappingWidth;
	t.width = Math.max(s, c ?? 0);
	let { shapeSvg: u, bbox: d, halfPadding: f, label: p } = await J(e, t, "icon-shape default"), m = t.pos === "t", h = s + f * 2, g = s + f * 2, { nodeBorder: _, mainBkg: v } = n, { stylesMap: y } = S4(t), b = -g / 2, x = -h / 2, S = t.label ? 8 : 0, C = q.svg(u), w = G(t, {});
	t.look !== "handDrawn" && (w.roughness = 0, w.fillStyle = "solid"), w.stroke = y.get("fill") ?? v;
	let T = C.path(l8(b, x, g, h, .1), w), E = Math.max(g, d.width), D = h + d.height + S, O = C.rectangle(-E / 2, -D / 2, E, D, {
		...w,
		fill: "transparent",
		stroke: "none"
	}), k = u.insert(() => T, ":first-child"), A = u.insert(() => O);
	if (t.icon) {
		let e = u.append("g");
		e.html(`<g>${await Eh(t.icon, {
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
i(_5, "iconSquare");
async function v5(e, t, { config: { flowchart: n } }) {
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
i(v5, "imageSquare");
async function y5(e, t) {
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
	} else f = S8(s, u, l, d);
	return r && f.attr("style", r), t.width = u, t.height = l, Y(t, f), t.intersect = function(e) {
		return Q.polygon(t, d, e);
	}, s;
}
i(y5, "inv_trapezoid");
async function b5(e, t) {
	let { shapeSvg: n, bbox: r, label: i } = await J(e, t, "label"), a = n.insert("rect", ":first-child");
	return a.attr("width", .1).attr("height", .1), n.attr("class", "label edgeLabel"), i.attr("transform", `translate(${-(r.width / 2) - (r.x - (r.left ?? 0))}, ${-(r.height / 2) - (r.y - (r.top ?? 0))})`), Y(t, a), t.intersect = function(e) {
		return Q.rect(t, e);
	}, n;
}
i(b5, "labelRect");
async function x5(e, t) {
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
	} else f = S8(s, u, l, d);
	return r && f.attr("style", r), t.width = u, t.height = l, Y(t, f), t.intersect = function(e) {
		return Q.polygon(t, d, e);
	}, s;
}
i(x5, "lean_left");
async function S5(e, t) {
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
	} else f = S8(s, u, l, d);
	return r && f.attr("style", r), t.width = u, t.height = l, Y(t, f), t.intersect = function(e) {
		return Q.polygon(t, d, e);
	}, s;
}
i(S5, "lean_right");
function C5(e, t) {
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
i(C5, "lightningBolt");
var w5 = /* @__PURE__ */ i((e, t, n, r, i, a, o) => [
	`M${e},${t + a}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`a${i},${a} 0,0,0 ${-n},0`,
	`l0,${r}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`l0,${-r}`,
	`M${e},${t + a + o}`,
	`a${i},${a} 0,0,0 ${n},0`
].join(" "), "createCylinderPathD"), T5 = /* @__PURE__ */ i((e, t, n, r, i, a, o) => [
	`M${e},${t + a}`,
	`M${e + n},${t + a}`,
	`a${i},${a} 0,0,0 ${-n},0`,
	`l0,${r}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`l0,${-r}`,
	`M${e},${t + a + o}`,
	`a${i},${a} 0,0,0 ${n},0`
].join(" "), "createOuterCylinderPathD"), E5 = /* @__PURE__ */ i((e, t, n, r, i, a) => [`M${e - n / 2},${-r / 2}`, `a${i},${a} 0,0,0 ${n},0`].join(" "), "createInnerCylinderPathD"), e7 = 10, t7 = 10;
async function n7(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 24 : i;
	if (t.width || t.height) {
		let e = t.width ?? 0;
		t.width = (t.width ?? 0) - a, t.width < t7 && (t.width = t7);
		let n = e / 2 / (2.5 + e / 50);
		t.height = (t.height ?? 0) - o - n * 3, t.height < e7 && (t.height = e7);
	}
	let { shapeSvg: s, bbox: c, label: l } = await J(e, t, X(t)), u = (t?.width ? t?.width : c.width) + a * 2, d = u / 2, f = d / (2.5 + u / 50), p = (t?.height ? t?.height : c.height) + f + o * 2, m = p * .1, h, { cssStyles: g } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(s), n = T5(0, 0, u, p, d, f, m), r = E5(0, f, u, p, d, f), i = G(t, {}), a = e.path(n, i), o = e.path(r, i);
		s.insert(() => o, ":first-child").attr("class", "line"), (h = s.insert(() => a, ":first-child")).attr("class", "basic label-container"), g && h.attr("style", g);
	} else {
		let e = w5(0, 0, u, p, d, f, m);
		h = s.insert("path", ":first-child").attr("d", e).attr("class", "basic label-container outer-path").attr("style", l0(g)).attr("style", r);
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
i(n7, "linedCylinder");
async function r7(e, t) {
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
		...Sb(-u / 2 - u / 2 * .1, p / 2, u / 2 + u / 2 * .1, p / 2, f, .8),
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
i(r7, "linedWaveEdgedRect");
var i7 = 56, a7 = 72, o7 = 8, s7 = 2, c7 = 8, l7 = {
	normal: "usecase-actor-shape usecase-actor-normal",
	hollow: "usecase-actor-hollow",
	awesome: "usecase-actor-awesome",
	icon: "usecase-actor-icon"
}, u7 = Math.PI / 3, d7 = .6, f7 = /* @__PURE__ */ i((e, t) => {
	let n = t * d7, r = t * Math.sqrt(1 - d7 ** 2), i = Math.cos(u7), a = -Math.sin(u7), o = n * -a, s = e + n * i, c = r * i, l = r * a;
	return `M ${o - c} ${s - l} L ${o + c} ${s + l}`;
}, "businessMarkerPathForCircle"), p7 = {
	normal: f7(-24, 12),
	hollow: f7(-23, 9),
	awesome: f7(-21, 13),
	icon: "M 12 -8 L 26 -26"
}, m7 = /* @__PURE__ */ i((e, t, n) => {
	let r = (t.x ?? 0) - (t.left ?? 0), i = (t.y ?? 0) - (t.top ?? 0);
	e.attr("transform", `translate(${-t.width / 2 - r},${n - t.height / 2 - i})`);
}, "positionLabel"), h7 = /* @__PURE__ */ i((e, t, n, r, i = !1) => {
	if (t.look === "handDrawn") {
		let a = q.svg(e).path(n, G(t, i ? { fill: "none" } : {}));
		return e.insert(() => a, ":first-child").attr("class", r);
	}
	let a = e.append("path").attr("class", r).attr("d", n);
	return i && a.attr("fill", "none"), a;
}, "appendActorPath"), g7 = /* @__PURE__ */ i((e, t, n, r, i, a, o = !1) => {
	if (t.look === "handDrawn") {
		let s = q.svg(e).circle(n, r, i * 2, G(t, o ? { fill: "none" } : {}));
		return e.insert(() => s, ":first-child").attr("class", a);
	}
	let s = e.append("circle").attr("class", a).attr("cx", n).attr("cy", r).attr("r", i);
	return o && s.attr("fill", "none"), s;
}, "appendActorCircle"), _7 = /* @__PURE__ */ i((e, t, n) => {
	t.business && e.append("path").attr("class", "usecase-business-marker usecase-actor-business-marker").attr("d", p7[n]).attr("fill", "none").attr("style", "stroke: inherit !important; stroke-width: inherit !important");
}, "appendBusinessActorMarker");
async function v7(e, t, n, r) {
	let { labelStyles: i, nodeStyles: a } = W(t);
	t.labelStyle = i;
	let { shapeSvg: o, bbox: s, label: c } = await J(e, n === "icon" || t.stereotype !== void 0 ? {
		...t,
		icon: n === "icon" ? void 0 : t.icon,
		stereotype: void 0
	} : t, X(t, `usecase-actor-variant usecase-actor-${n}`)), l = t.accessibleName ?? t.label;
	l && o.attr("role", "img").attr("aria-label", l), c.attr("class", "label actor-label usecase-actor-label");
	let { theme: u, themeVariables: d } = B(), f, p;
	if (c3(o, t.colorIndex, u, d.borderColorArray), t.stereotype) {
		let e = await xb(o, `«${t.stereotype}»`, {
			labelStyle: i,
			useHtmlLabels: t.useHtmlLabels,
			padding: 0,
			centerLabel: !0,
			width: t.wrappingWidth
		});
		f = e.label.attr("class", "label usecase-stereotype"), p = e.bbox;
	}
	let m = o.append("g").attr("class", `usecase-actor-glyph ${l7[n]}`).attr("style", a || null);
	await r(m, t), _7(m, t, n);
	let h = t.padding ?? c7, g = p?.height ?? 0, _ = a7 + o7 + s.height + (p ? g + s7 : 0), v = Math.max(i7, s.width, p?.width ?? 0) + h * 2, y = _ + h * 2, b = -_ / 2;
	m.attr("transform", `translate(0,${b + a7 / 2})`);
	let x = b + a7 + o7;
	return f && p && (x += g / 2, m7(f, p, x), x += g / 2 + s7), m7(c, s, x + s.height / 2), Y(t, o.insert("rect", ":first-child").attr("class", "usecase-actor-outline").attr("x", -v / 2).attr("y", -y / 2).attr("width", v).attr("height", y).attr("opacity", 0).attr("aria-hidden", "true")), t.intersect = (e) => Q.rect(t, e), o;
}
i(v7, "renderUsecaseActor");
var y7 = "M 0 -12 C 6.627 -12 12 -17.373 12 -24 C 12 -30.627 6.627 -36 0 -36 C -6.627 -36 -12 -30.627 -12 -24 C -12 -17.373 -6.627 -12 0 -12 Z M 0 -12 V 8 M -17 -5 H 17 M 0 8 L -15 28 M 0 8 L 15 28";
async function b7(e, t) {
	return v7(e, t, "normal", (e, t) => {
		h7(e, t, y7, "usecase-actor-stick");
	});
}
i(b7, "usecaseActor");
var x7 = "M 0 -34 C 7.18 -34 13 -28.18 13 -21 C 13 -13.82 7.18 -8 0 -8 C -7.18 -8 -13 -13.82 -13 -21 C -13 -28.18 -7.18 -34 0 -34 Z M -24 25 C -24 7 -14 -3 0 -3 C 14 -3 24 7 24 25 C 24 28 21 30 18 30 H -18 C -21 30 -24 28 -24 25 Z";
async function S7(e, t) {
	return v7(e, t, "awesome", (e, t) => {
		h7(e, t, x7, "usecase-actor-awesome-silhouette");
	});
}
i(S7, "usecaseActorAwesome");
var C7 = "M -22 -10 H 22 V 0 H 6 L 22 17 L 13 28 L 0 13 L -13 28 L -22 17 L -6 0 H -22 Z";
async function w7(e, t) {
	return v7(e, t, "hollow", (e, t) => {
		g7(e, t, 0, -23, 9, "usecase-actor-hollow-head", !0), h7(e, t, C7, "usecase-actor-hollow-body", !0);
	});
}
i(w7, "usecaseActorHollow");
var T7 = 52, E7 = 42, e9 = -2, t9 = /* @__PURE__ */ i(async (e, t) => {
	let n = -T7 / 2, r = e9 - T7 / 2;
	if (t.look === "handDrawn") {
		let i = q.svg(e).rectangle(n, r, T7, T7, G(t, {}));
		e.insert(() => i, ":first-child").attr("class", "usecase-actor-icon-frame");
	} else e.append("rect").attr("class", "usecase-actor-icon-frame").attr("x", n).attr("y", r).attr("width", T7).attr("height", T7).attr("rx", 4).attr("ry", 4);
	let i = t.icon ?? "", a = await Th(i.includes(":") ? i : `fa:${i}`), o = await Eh(i, {
		height: E7,
		width: E7,
		fallbackPrefix: "fa"
	}), s = e.append("g").attr("class", `usecase-actor-icon-symbol${a ? "" : " usecase-actor-icon-fallback"}`).attr("aria-hidden", "true").html(`<g>${o}</g>`), c = s.node()?.getBBox();
	c && s.attr("transform", `translate(${-c.width / 2 - c.x},${e9 - c.height / 2 - c.y})`);
}, "drawIconActor");
async function n9(e, t) {
	return v7(e, t, "icon", t9);
}
i(n9, "usecaseActorIcon");
var r9 = /* @__PURE__ */ i((e, t, n) => {
	let r = (t.x ?? 0) - (t.left ?? 0), i = (t.y ?? 0) - (t.top ?? 0);
	e.attr("transform", `translate(${-t.width / 2 - r},${n - t.height / 2 - i})`);
}, "positionLabel");
async function i9(e, t) {
	let n = t, { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, halfPadding: s, label: c } = await J(e, n.stereotype ? {
		...t,
		stereotype: void 0
	} : t, X(t, "usecase-business-shape"));
	c.attr("class", "label usecase-label");
	let { theme: l, themeVariables: u } = B(), d, f;
	if (c3(a, t.colorIndex, l, u.borderColorArray), n.stereotype) {
		let e = await xb(a, `«${n.stereotype}»`, {
			labelStyle: r,
			useHtmlLabels: t.useHtmlLabels,
			padding: 0,
			centerLabel: !0,
			width: t.wrappingWidth
		});
		d = e.label.attr("class", "label usecase-stereotype"), f = e.bbox;
	}
	let p = f ? 2 : 0, m = o.height + (f?.height ?? 0) + p, h = Math.max(o.width, f?.width ?? 0), g = s ?? 10, _ = h / 2 + g * 2, v = m / 2 + g * 2, y = Math.min(Math.max(g / 5, 1), g / 2), b = h / 2 + y, x = _ - y, S = b / _, C = x / _, w = v * Math.sqrt(Math.max(0, 1 - S * S)), T = -v * Math.sqrt(Math.max(0, 1 - C * C)), E;
	if (d && f && r9(d, f, -m / 2 + f.height / 2), r9(c, o, m / 2 - o.height / 2), t.look === "handDrawn") {
		let e = q.svg(a).ellipse(0, 0, _ * 2, v * 2, G(t, {}));
		E = a.insert(() => e, ":first-child").attr("class", "basic label-container usecase-business-ellipse");
	} else E = a.insert("ellipse", ":first-child").attr("class", "basic label-container usecase-business-ellipse").attr("style", i).attr("rx", _).attr("ry", v).attr("cx", 0).attr("cy", 0);
	a.append("path").attr("class", "usecase-business-marker").attr("d", `M ${b} ${w} L ${x} ${T}`).attr("fill", "none").attr("style", i || null);
	let D = n.accessibleName ?? n.label;
	return D && a.attr("role", "img").attr("aria-label", D), Y(t, E), t.calcIntersect = (e, t) => Q.ellipse(e, e.width / 2, e.height / 2, t), t.intersect = (e) => Q.ellipse(t, _, v, e), a;
}
i(i9, "usecaseBusiness");
var a9 = 8, o9 = 4, s9 = 1, c9 = /* @__PURE__ */ i((e, t, n, r) => {
	let i = (t.x ?? 0) - (t.left ?? 0), a = (t.y ?? 0) - (t.top ?? 0);
	e.attr("transform", `translate(${n - t.width / 2 - i},${r - t.height / 2 - a})`);
}, "positionLabel"), l9 = /* @__PURE__ */ i((e) => {
	let t = Number.parseFloat(e ?? "");
	return Number.isFinite(t) && t >= 0 ? t : s9;
}, "numericStrokeWidth");
async function u9(e, t) {
	let n = t, { labelStyles: r, nodeStyles: a } = W(t), { stylesMap: o } = S4(t);
	t.labelStyle = r;
	let { shapeSvg: s, bbox: c, label: l } = await J(e, t, X(t, "usecase-json-table"));
	s.attr("role", "img"), n.accessibleName && s.attr("aria-label", n.accessibleName), l.attr("class", "label usecase-json-title");
	let u = s.append("g").attr("class", "usecase-json-table-grid"), d = [];
	for (let e of n.jsonRows ?? []) {
		let n = await xb(u, e.key, {
			labelStyle: r,
			useHtmlLabels: t.useHtmlLabels,
			padding: 0,
			centerLabel: !0
		}), i = await xb(u, e.value, {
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
	let f = Math.max(0, ...d.map(({ key: e }) => e.bbox.width)) + a9 * 2, p = Math.max(0, ...d.map(({ value: e }) => e.bbox.width)) + a9 * 2, m = c.width + a9 * 2, h = Math.max(m, f + p), g = p + Math.max(0, h - f - p), _ = c.height + o9 * 2, v = d.map(({ key: e, value: t }) => Math.max(e.bbox.height, t.bbox.height) + o9 * 2), y = _ + v.reduce((e, t) => e + t, 0), b = l9(o.get("stroke-width")), x = h + b * 2, S = y + b * 2, C = -h / 2, w = -y / 2, T = t.look === "handDrawn" ? q.svg(s) : void 0, E = T ? G(t, {}) : void 0, D = /* @__PURE__ */ i((e, t, n, r, i, o) => {
		if (T && E) {
			let a = T.rectangle(n, r, i, o, E);
			return e.insert(() => a, ":first-child").attr("class", t);
		}
		return e.insert("rect", ":first-child").attr("class", t).attr("x", n).attr("y", r).attr("width", i).attr("height", o).attr("style", a);
	}, "insertCell"), O = D(s, "label-container usecase-json-border", -x / 2, -S / 2, x, S);
	D(u, "usecase-json-cell usecase-json-title-cell", C, w, h, _), u.node()?.append(l.node()), c9(l, c, 0, w + _ / 2);
	let k = w + _;
	return d.forEach(({ key: e, value: t }, n) => {
		let r = v[n], i = u.append("g").attr("class", "usecase-json-row").attr("data-row-index", n).attr("transform", `translate(0,${k})`);
		D(i, "usecase-json-cell usecase-json-key-cell", C, 0, f, r), D(i, "usecase-json-cell usecase-json-value-cell", C + f, 0, g, r), i.node()?.append(e.label.node(), t.label.node()), c9(e.label, e.bbox, C + f / 2, r / 2), c9(t.label, t.bbox, C + f + g / 2, r / 2), k += r;
	}), Y(t, O), t.intersect = (e) => Q.rect(t, e), s;
}
i(u9, "usecaseJsonTable");
async function d9(e, t) {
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
	t.look !== "handDrawn" && (C = wb(C), T = wb(T));
	let E = c.insert("g", ":first-child");
	return E.insert(() => C), E.insert(() => T), E.attr("class", "basic label-container outer-path"), _ && t.look !== "handDrawn" && E.selectAll("path").attr("style", _), r && t.look !== "handDrawn" && E.selectAll("path").attr("style", r), u.attr("transform", `translate(${-(l.width / 2) - s - (l.x - (l.left ?? 0))}, ${-(l.height / 2) + s - (l.y - (l.top ?? 0))})`), Y(t, E), t.intersect = function(e) {
		return Q.polygon(t, b, e);
	}, c;
}
i(d9, "multiRect");
async function f9(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await J(e, t, X(t)), s = t.padding ?? 0, c = t.look === "neo" ? 16 : s, l = t.look === "neo" ? 12 : s, u = !0;
	(t.width || t.height) && (u = !1, t.width = (t?.width ?? 0) - c * 2, t.height = (t?.height ?? 0) - l * 3);
	let d = Math.max(a.width, t?.width ?? 0) + c * 2, f = Math.max(a.height, t?.height ?? 0) + l * 3, p = t.look === "neo" ? f / 4 : f / 8, m = f + (u ? p / 2 : -p / 2), h = -d / 2, g = -m / 2, { cssStyles: _ } = t, v = Sb(h - 10, g + m + 10, h + d - 10, g + m + 10, p, .8), y = v?.[v.length - 1], b = [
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
i(f9, "multiWaveEdgedRectangle");
async function p9(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r, t.useHtmlLabels || Cn(z()) || (t.centerLabel = !0);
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
i(p9, "note");
var m9 = /* @__PURE__ */ i((e, t, n) => [
	`M${e + n / 2},${t}`,
	`L${e + n},${t - n / 2}`,
	`L${e + n / 2},${t - n}`,
	`L${e},${t - n / 2}`,
	"Z"
].join(" "), "createDecisionBoxPathD");
async function h9(e, t) {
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
		let e = q.svg(i), n = G(t, {}), r = m9(0, 0, o), a = e.path(r, n);
		l = i.insert(() => a, ":first-child").attr("transform", `translate(${-o / 2 + s}, ${o / 2})`), u && l.attr("style", u);
	} else (l = S8(i, o, o, c)).attr("transform", `translate(${-o / 2 + s}, ${o / 2})`);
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
i(h9, "question");
async function g9(e, t) {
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
i(g9, "rect_left_inv_arrow");
async function _9(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t), i;
	t.labelStyle = n, i = t.cssClasses ? "node " + t.cssClasses : "node default";
	let a = e.insert("g").attr("class", i).attr("id", t.domId || t.id), o = a.insert("g"), s = a.insert("g").attr("class", "label").attr("style", r), c = t.description, u = await u8(s, t.label, t.labelStyle, !0, !0), d = {
		width: 0,
		height: 0
	};
	if (Cn(B())) {
		let e = u.children[0], t = V(u);
		d = e.getBoundingClientRect(), t.attr("width", d.width), t.attr("height", d.height);
	}
	l.info("Text 2", c);
	let f = c || [], p = u.getBBox(), m = await u8(s, Array.isArray(f) ? f.join("<br/>") : f, t.labelStyle, !0, !0), h = m.children[0], g = V(m);
	d = h.getBoundingClientRect(), g.attr("width", d.width), g.attr("height", d.height);
	let _ = (t.padding || 0) / 2;
	V(m).attr("transform", "translate( " + (d.width > p.width ? 0 : (p.width - d.width) / 2) + ", " + (p.height + _ + 5) + ")"), V(u).attr("transform", "translate( " + (d.width < p.width ? 0 : -(p.width - d.width) / 2) + ", 0)"), d = s.node().getBBox(), s.attr("transform", "translate(" + -d.width / 2 + ", " + (-d.height / 2 - _ + 3) + ")");
	let v = d.width + (t.padding || 0), y = d.height + (t.padding || 0), b = -d.width / 2 - _, x = -d.height / 2 - _, S, C;
	if (t.look === "handDrawn") {
		let e = q.svg(a), n = G(t, {}), r = e.path(l8(b, x, v, y, t.rx || 0), n), i = e.line(-d.width / 2 - _, -d.height / 2 - _ + p.height + _, d.width / 2 + _, -d.height / 2 - _ + p.height + _, n);
		C = a.insert(() => (l.debug("Rough node insert CXC", r), i), ":first-child"), S = a.insert(() => (l.debug("Rough node insert CXC", r), r), ":first-child");
	} else S = o.insert("rect", ":first-child"), C = o.insert("line"), S.attr("class", "outer title-state").attr("style", r).attr("x", -d.width / 2 - _).attr("y", -d.height / 2 - _).attr("width", d.width + (t.padding || 0)).attr("height", d.height + (t.padding || 0)), C.attr("class", "divider").attr("x1", -d.width / 2 - _).attr("x2", d.width / 2 + _).attr("y1", -d.height / 2 - _ + p.height + _).attr("y2", -d.height / 2 - _ + p.height + _);
	return Y(t, S), t.intersect = function(e) {
		return Q.rect(t, e);
	}, a;
}
i(_9, "rectWithTitle");
async function v9(e, t, { config: { themeVariables: n } }) {
	let r = n?.radius ?? 5;
	return Ex(e, t, {
		rx: r,
		ry: r,
		classes: "",
		labelPaddingX: (t?.padding ?? 0) * 1,
		labelPaddingY: (t?.padding ?? 0) * 1
	});
}
i(v9, "roundedRect");
var y9 = 8;
async function b9(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.look === "neo" ? 16 : t.padding ?? 0, a = t.look === "neo" ? 12 : t.padding ?? 0, { shapeSvg: o, bbox: s, label: c } = await J(e, t, X(t)), l = (t?.width ?? s.width) + i * 2 + (t.look === "neo" ? y9 : y9 * 2), u = (t?.height ?? s.height) + a * 2, d = l - y9, f = u, p = y9 - l / 2, m = -u / 2, { cssStyles: h } = t, g = q.svg(o), _ = G(t, {});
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
			x: p - y9,
			y: m + f
		},
		{
			x: p - y9,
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
	return b.attr("class", "basic label-container outer-path").attr("style", l0(h)), r && t.look !== "handDrawn" && b.selectAll("path").attr("style", r), h && t.look !== "handDrawn" && b.selectAll("path").attr("style", r), c.attr("transform", `translate(${y9 / 2 - s.width / 2 - (s.x - (s.left ?? 0))}, ${-(s.height / 2) - (s.y - (s.top ?? 0))})`), Y(t, b), t.intersect = function(e) {
		return Q.rect(t, e);
	}, o;
}
i(b9, "shadedProcess");
async function x9(e, t) {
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
i(x9, "slopedRect");
async function S9(e, t) {
	let n = t.padding ?? 0, r = t.look === "neo" ? 16 : n * 2, i = t.look === "neo" ? 12 : n, a = await Ex(e, t, {
		rx: 0,
		ry: 0,
		classes: "",
		labelPaddingX: t.labelPaddingX ?? r,
		labelPaddingY: i
	});
	if (t.colorIndex !== void 0) {
		let { theme: e, themeVariables: n } = B();
		c3(a, t.colorIndex, e, n.borderColorArray);
	}
	return a;
}
i(S9, "squareRect");
var C9 = 50, w9 = /* @__PURE__ */ i((e, t, n) => {
	let r = e.height + n, i = r * Math.cos(Math.PI / (2 * (C9 - 1))), a = Math.sqrt(Math.max(0, i ** 2 - e.height ** 2));
	return {
		w: Math.max(e.width + r / 4 + t, 1.5 * r + (r - i), e.width + t + r - a),
		h: r
	};
}, "stadiumDimensions");
async function T9(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 40 : i, o = t.look === "neo" ? 24 : i, { shapeSvg: s, bbox: c } = await J(e, t, X(t)), { w: l, h: u } = w9(c, a, o), d = u / 2, { cssStyles: f } = t, p = q.svg(s), m = G(t, {});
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
		...Cb(-l / 2 + d, 0, d, C9, 90, 270),
		{
			x: l / 2 - d,
			y: u / 2
		},
		...Cb(l / 2 - d, 0, d, C9, 270, 450)
	], g = Z(h), _ = p.path(g, m), v = s.insert(() => _, ":first-child");
	return v.attr("class", "basic label-container outer-path"), f && t.look !== "handDrawn" && v.selectChildren("path").attr("style", f), r && t.look !== "handDrawn" && v.selectChildren("path").attr("style", r), Y(t, v), t.intersect = function(e) {
		return Q.polygon(t, h, e);
	}, s;
}
i(T9, "stadium");
async function E9(e, t) {
	return Ex(e, t, {
		rx: t.look === "neo" ? 3 : 5,
		ry: t.look === "neo" ? 3 : 5,
		classes: "flowchart-node"
	});
}
i(E9, "state");
function eS(e, t, { config: { themeVariables: n } }) {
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
i(eS, "stateEnd");
function tS(e, t, { config: { themeVariables: n } }) {
	let { lineColor: r, nodeShadow: i } = n;
	(t.width || t.height) && ((t.width ?? 0) < 14 && (t.width = 14), (t.height ?? 0) < 14 && (t.height = 14)), t.width ||= 14, t.height ||= 14;
	let a = e.insert("g").attr("class", "node default").attr("id", t.domId || t.id), o;
	if (t.look === "handDrawn") {
		let e = q.svg(a).circle(0, 0, t.width, b4(r));
		(o = a.insert(() => e)).attr("class", "state-start").attr("r", (t.width ?? 7) / 2).attr("width", t.width ?? 14).attr("height", t.height ?? 14);
	} else (o = a.insert("circle", ":first-child")).attr("class", "state-start").attr("r", (t.width ?? 7) / 2).attr("width", t.width ?? 14).attr("height", t.height ?? 14);
	if (t.width < 25 && i && t.look !== "handDrawn") {
		let t = e.node()?.ownerSVGElement?.id ?? "", n = t ? `${t}-drop-shadow-small` : "drop-shadow-small";
		o.attr("style", `filter:url(#${n})`);
	}
	return Y(t, o), t.intersect = function(e) {
		return Q.circle(t, (t.width ?? 7) / 2, e);
	}, a;
}
i(tS, "stateStart");
var nS = 8;
async function rS(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t?.padding ?? 8, a = t.look === "neo" ? 28 : i, o = t.look === "neo" ? 12 : i, { shapeSvg: s, bbox: c } = await J(e, t, X(t)), l = Math.max(c.width + 2 * nS + a, t.width ?? 0), u = Math.max(c.height + o, t.height ?? 0), d = l - 2 * nS, f = u, p = -l / 2, m = -u / 2, h = [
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
		let e = q.svg(s), n = G(t, {}), r = e.rectangle(p, m, d + 16, f, n), i = e.line(p + nS, m, p + nS, m + f, n), a = e.line(p + nS + d, m, p + nS + d, m + f, n);
		s.insert(() => i, ":first-child"), s.insert(() => a, ":first-child");
		let o = s.insert(() => r, ":first-child"), { cssStyles: c } = t;
		o.attr("class", "basic label-container").attr("style", l0(c)), Y(t, o);
	} else {
		let e = S8(s, d, f, h);
		r && e.attr("style", r), Y(t, e);
	}
	return t.intersect = function(e) {
		return Q.polygon(t, h, e);
	}, s;
}
i(rS, "subroutine");
var iS = .2;
async function aS(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i;
	(t.width || t.height) && (t.height = Math.max((t?.height ?? 0) - o * 2, 10), t.width = Math.max((t?.width ?? 0) - a * 2 - iS * (t.height + o * 2), 10));
	let { shapeSvg: s, bbox: c } = await J(e, t, X(t)), l = (t?.height ? t?.height : c.height) + o * 2, u = iS * l, d = iS * l, f = (t?.width ? t?.width : c.width) + a * 2 + u - u, p = l, m = -f / 2, h = -p / 2, { cssStyles: g } = t, _ = q.svg(s), v = G(t, {}), y = [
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
i(aS, "taggedRect");
async function oS(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await J(e, t, X(t)), s = Math.max(a.width + (t.padding ?? 0) * 2, t?.width ?? 0), c = Math.max(a.height + (t.padding ?? 0) * 2, t?.height ?? 0), l = c / 8, u = .2 * s, d = .2 * c, f = c + l, { cssStyles: p } = t, m = q.svg(i), h = G(t, {});
	t.look !== "handDrawn" && (h.roughness = 0, h.fillStyle = "solid");
	let g = [
		{
			x: -s / 2 - s / 2 * .1,
			y: f / 2
		},
		...Sb(-s / 2 - s / 2 * .1, f / 2, s / 2 + s / 2 * .1, f / 2, l, .8),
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
		...Sb(_ + s, (v + c) * 1.25, _ + s - u, (v + c) * 1.3, -c * .02, .5)
	], b = Z(g), x = m.path(b, h), S = Z(y), C = m.path(S, {
		...h,
		fillStyle: "solid"
	}), w = i.insert(() => C, ":first-child");
	return w.insert(() => x, ":first-child"), w.attr("class", "basic label-container outer-path"), p && t.look !== "handDrawn" && w.selectAll("path").attr("style", p), r && t.look !== "handDrawn" && w.selectAll("path").attr("style", r), w.attr("transform", `translate(0,${-l / 2})`), o.attr("transform", `translate(${-s / 2 + (t.padding ?? 0) - (a.x - (a.left ?? 0))},${-c / 2 + (t.padding ?? 0) - l / 2 - (a.y - (a.top ?? 0))})`), Y(t, w), t.intersect = function(e) {
		return Q.polygon(t, g, e);
	}, i;
}
i(oS, "taggedWaveEdgedRectangle");
async function sS(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a } = await J(e, t, X(t)), o = Math.max(a.width + (t.padding ?? 0), t?.width || 0), s = Math.max(a.height + (t.padding ?? 0), t?.height || 0), c = -o / 2, l = -s / 2, u = i.insert("rect", ":first-child");
	return u.attr("class", "text").attr("style", r).attr("rx", 0).attr("ry", 0).attr("x", c).attr("y", l).attr("width", o).attr("height", s), Y(t, u), t.intersect = function(e) {
		return Q.rect(t, e);
	}, i;
}
i(sS, "text");
var cS = /* @__PURE__ */ i((e, t, n, r, i, a) => `M${e},${t}
    a${i},${a} 0,0,1 0,${-r}
    l${n},0
    a${i},${a} 0,0,1 0,${r}
    M${n},${-r}
    a${i},${a} 0,0,0 0,${r}
    l${-n},0`, "createCylinderPathD"), lS = /* @__PURE__ */ i((e, t, n, r, i, a) => [
	`M${e},${t}`,
	`M${e + n},${t}`,
	`a${i},${a} 0,0,0 0,${-r}`,
	`l${-n},0`,
	`a${i},${a} 0,0,0 0,${r}`,
	`l${n},0`
].join(" "), "createOuterCylinderPathD"), uS = /* @__PURE__ */ i((e, t, n, r, i, a) => [`M${e + n / 2},${-r / 2}`, `a${i},${a} 0,0,0 0,${r}`].join(" "), "createInnerCylinderPathD"), dS = 5, fS = 10;
async function pS(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 12 : i / 2, o = t.height ?? 0;
	if (t.height && (t.height -= a, t.height < dS && (t.height = dS)), t.width) {
		let e = o / 2 / (2.5 + o / 50);
		t.width = t.width - a - e * 3, t.width < fS && (t.width = fS);
	}
	let { shapeSvg: s, bbox: c, label: l } = await J(e, t, X(t)), u = Math.max(t.height ?? 0, c.height) + a, d = u / 2, f = d / (2.5 + u / 50), p = Math.max(t.width ?? 0, c.width) + f + a, { cssStyles: m } = t, h;
	if (t.look === "handDrawn") {
		let e = q.svg(s), n = lS(0, 0, p, u, f, d), r = uS(0, 0, p, u, f, d), i = e.path(n, G(t, {})), a = e.path(r, G(t, { fill: "none" }));
		h = s.insert(() => a, ":first-child"), (h = s.insert(() => i, ":first-child")).attr("class", "basic label-container"), m && h.attr("style", m);
	} else {
		let e = cS(0, 0, p, u, f, d);
		(h = s.insert("path", ":first-child").attr("d", e).attr("class", "basic label-container").attr("style", l0(m)).attr("style", r)).attr("class", "basic label-container outer-path"), m && h.selectAll("path").attr("style", m), r && h.selectAll("path").attr("style", r);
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
i(pS, "tiltedCylinder");
async function mS(e, t) {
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
	} else f = S8(s, u, l, d);
	return r && f.attr("style", r), t.width = u, t.height = l, Y(t, f), t.intersect = function(e) {
		return Q.polygon(t, d, e);
	}, s;
}
i(mS, "trapezoid");
async function hS(e, t) {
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
i(hS, "trapezoidalPentagon");
var gS = 10, _S = 10;
async function vS(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? i * 2 : i;
	(t.width || t.height) && (t.width = ((t?.width ?? 0) - a) / 2, t.width < _S && (t.width = _S), t.height = t?.height ?? 0, t.height < gS && (t.height = gS));
	let { shapeSvg: o, bbox: s, label: c } = await J(e, t, X(t)), u = Et(B().flowchart?.htmlLabels), d = (t?.width ? t?.width : s.width) + a, f = t?.height ? t?.height : d + s.height, p = f, m = [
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
i(vS, "triangle");
async function yS(e, t) {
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
		...Sb(-d / 2 - _, m / 2, d / 2 + _, m / 2, p, .8),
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
i(yS, "waveEdgedRectangle");
async function bS(e, t) {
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
		...Sb(-l / 2, f / 2, l / 2, f / 2, d, 1),
		{
			x: l / 2,
			y: -f / 2
		},
		...Sb(l / 2, -f / 2, -l / 2, -f / 2, d, -1)
	], _ = Z(g), v = m.path(_, h), y = s.insert(() => v, ":first-child");
	return y.attr("class", "basic label-container"), p && t.look !== "handDrawn" && y.selectAll("path").attr("style", p), r && t.look !== "handDrawn" && y.selectAll("path").attr("style", r), Y(t, y), t.intersect = function(e) {
		return Q.polygon(t, g, e);
	}, s;
}
i(bS, "waveRectangle");
var xS = 10;
async function SS(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t.look === "neo" ? 16 : t.padding ?? 0, a = t.look === "neo" ? 12 : t.padding ?? 0;
	(t.width || t.height) && (t.width = Math.max((t?.width ?? 0) - i * 2 - xS, 10), t.height = Math.max((t?.height ?? 0) - a * 2 - xS, 10));
	let { shapeSvg: o, bbox: s, label: c } = await J(e, t, X(t)), l = (t?.width ? t?.width : s.width) + i * 2 + xS, u = (t?.height ? t?.height : s.height) + a * 2 + xS, d = l - xS, f = u - xS, p = -d / 2, m = -f / 2, { cssStyles: h } = t, g = q.svg(o), _ = G(t, {}), v = [
		{
			x: p - xS,
			y: m - xS
		},
		{
			x: p - xS,
			y: m + f
		},
		{
			x: p + d,
			y: m + f
		},
		{
			x: p + d,
			y: m - xS
		}
	], y = `M${p - xS},${m - xS} L${p + d},${m - xS} L${p + d},${m + f} L${p - xS},${m + f} L${p - xS},${m - xS}
                M${p - xS},${m} L${p + d},${m}
                M${p},${m - xS} L${p},${m + f}`;
	t.look !== "handDrawn" && (_.roughness = 0, _.fillStyle = "solid");
	let b = g.path(y, _), x = o.insert(() => b, ":first-child");
	return x.attr("transform", `translate(${xS / 2}, ${xS / 2})`), x.attr("class", "basic label-container outer-path"), h && t.look !== "handDrawn" && x.selectAll("path").attr("style", h), r && t.look !== "handDrawn" && x.selectAll("path").attr("style", r), c.attr("transform", `translate(${-(s.width / 2) + xS / 2 - (s.x - (s.left ?? 0))}, ${-(s.height / 2) + xS / 2 - (s.y - (s.top ?? 0))})`), Y(t, x), t.intersect = function(e) {
		return Q.polygon(t, v, e);
	}, o;
}
i(SS, "windowPane");
var CS = /* @__PURE__ */ new Set(["redux-color", "redux-dark-color"]), wS = /* @__PURE__ */ new Set([
	"redux",
	"redux-dark",
	"redux-color",
	"redux-dark-color"
]);
async function TS(e, t) {
	let n = t;
	n.alias && (t.label = n.alias);
	let { theme: r, themeVariables: i } = z(), { rowEven: a, rowOdd: o, nodeBorder: s, borderColorArray: c } = i;
	if (t.look === "handDrawn") {
		let { themeVariables: n } = z(), { background: r } = n;
		await TS(e, {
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
		S1(t.label, l) + i.labelPaddingX * 2 < l.er.minEntityWidth && (t.width = l.er.minEntityWidth);
		let a = await Ex(e, t, i);
		if (r != null && CS.has(r)) {
			let e = n.colorIndex ?? 0;
			a.attr("data-color-id", `color-${e % c.length}`);
		}
		if (!Et(l.htmlLabels)) {
			let e = a.select("text"), t = e.node()?.getBBox();
			e.attr("transform", `translate(${-t.width / 2}, 0)`);
		}
		return a;
	}
	l.htmlLabels || (u *= 1.25, d *= 1.25);
	let h = X(t);
	h ||= "node default";
	let g = e.insert("g").attr("class", h).attr("id", t.domId || t.id), _ = await ES(g, t.label ?? "", l, 0, 0, ["name"], p);
	_.height += d;
	let v = 0, y = [], b = [], x = 0, S = 0, C = 0, w = 0, T = !0, E = !0;
	for (let e of n.attributes) {
		let t = await ES(g, e.type, l, 0, v, ["attribute-type"], p);
		x = Math.max(x, t.width + u);
		let n = await ES(g, e.name, l, 0, v, ["attribute-name"], p);
		S = Math.max(S, n.width + u);
		let r = await ES(g, e.keys.join(), l, 0, v, ["attribute-keys"], p);
		C = Math.max(C, r.width + u);
		let i = await ES(g, e.comment, l, 0, v, ["attribute-comment"], p);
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
	}), g.select(".name").attr("transform", "translate(" + -_.width / 2 + ", " + (F + d / 2) + ")"), r != null && CS.has(r)) {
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
	let re = 1e-4, I = eC(P, _.height + F, ee + P, _.height + F, re), ie = A.polygon(I.map((e) => [e.x, e.y]), j);
	if (g.insert(() => ie).attr("class", "divider"), I = eC(x + P, _.height + F, x + P, N + F, re), ie = A.polygon(I.map((e) => [e.x, e.y]), j), g.insert(() => ie).attr("class", "divider"), T) {
		let e = x + S + P;
		I = eC(e, _.height + F, e, N + F, re), ie = A.polygon(I.map((e) => [e.x, e.y]), j), g.insert(() => ie).attr("class", "divider");
	}
	if (E) {
		let e = x + S + C + P;
		I = eC(e, _.height + F, e, N + F, re), ie = A.polygon(I.map((e) => [e.x, e.y]), j), g.insert(() => ie).attr("class", "divider");
	}
	for (let e of y) {
		let t = _.height + F + e;
		I = eC(P, t, ee + P, t, re), ie = A.polygon(I.map((e) => [e.x, e.y]), j), g.insert(() => ie).attr("class", "divider");
	}
	if (Y(t, ne), m && t.look !== "handDrawn") {
		if (r != null && wS.has(r)) g.selectAll("path").attr("style", m);
		else {
			let e = m.split(";")?.filter((e) => e.includes("stroke"))?.map((e) => `${e}`).join("; ");
			g.selectAll("path").attr("style", e ?? ""), g.selectAll(".row-rect-even path").attr("style", m);
		}
	}
	return t.intersect = function(e) {
		return Q.rect(t, e);
	}, g;
}
i(TS, "erBox");
async function ES(e, t, n, r = 0, i = 0, a = [], o = "") {
	let s = e.insert("g").attr("class", `label ${a.join(" ")}`).attr("transform", `translate(${r}, ${i})`).attr("style", o);
	t !== pr(t) && (t = pr(t), t = t.replaceAll("<", "&lt;").replaceAll(">", "&gt;"));
	let c = s.node().appendChild(await v4(s, t, {
		width: S1(t, n) + 100,
		style: o,
		useHtmlLabels: n.htmlLabels
	}, n));
	if (t.includes("&lt;") || t.includes("&gt;")) {
		let e = c.children[0];
		for (e.textContent = e.textContent.replaceAll("&lt;", "<").replaceAll("&gt;", ">"); e.childNodes[0];) e = e.childNodes[0], e.textContent = e.textContent.replaceAll("&lt;", "<").replaceAll("&gt;", ">");
	}
	let l = c.getBBox();
	if (Et(n.htmlLabels)) {
		let e = c.children[0];
		e.style.textAlign = "start";
		let t = V(c);
		l = e.getBoundingClientRect(), t.attr("width", l.width), t.attr("height", l.height);
	}
	return l;
}
i(ES, "addText");
function eC(e, t, n, r, i) {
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
i(eC, "lineToPolygon");
async function tC(e, t, n, r, i = n.class.padding ?? 12) {
	let a = r ? 0 : 3, o = e.insert("g").attr("class", X(t)).attr("id", t.domId || t.id), s = null, c = null, l = null, u = null, d = 0, f = 0, p = 0;
	if (s = o.insert("g").attr("class", "annotation-group text"), t.annotations.length > 0) {
		let e = t.annotations[0];
		await nC(s, { text: `«${e}»` }, 0), d = s.node().getBBox().height;
	}
	c = o.insert("g").attr("class", "label-group text"), await nC(c, t, 0, ["font-weight: bolder"]);
	let m = c.node().getBBox();
	f = m.height, l = o.insert("g").attr("class", "members-group text");
	let h = 0;
	for (let e of t.members) {
		let t = await nC(l, e, h, [e.parseClassifier()]);
		h += t + a;
	}
	(p = l.node().getBBox().height) <= 0 && (p = i / 2), u = o.insert("g").attr("class", "methods-group text");
	let g = 0;
	for (let e of t.methods) {
		let t = await nC(u, e, g, [e.parseClassifier()]);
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
i(tC, "textHelper");
async function nC(e, t, n, r = []) {
	let i = e.insert("g").attr("class", "label").attr("style", r.join("; ")), a = z(), o = "useHtmlLabels" in t ? t.useHtmlLabels : Et(a.htmlLabels) ?? !0, s = "";
	s = "text" in t ? t.text : t.label, !o && s.startsWith("\\") && (s = s.substring(1)), yr(s) && (o = !0);
	let c = await v4(i, Si(s0(s)), {
		width: S1(s, a) + 50,
		classes: "markdown-node-label",
		useHtmlLabels: o
	}, a), l, u = 1;
	if (o) {
		let e = c.children[0], t = V(c);
		u = e.innerHTML.split("<br>").length, e.innerHTML.includes("</math>") && (u += e.innerHTML.split("<mrow>").length - 1), await hb(e), l = e.getBoundingClientRect(), t.attr("width", l.width), t.attr("height", l.height);
	} else {
		r.includes("font-weight: bolder") && V(c).selectAll("tspan").attr("font-weight", ""), u = c.children.length;
		let e = c.children[0];
		(c.textContent === "" || c.textContent.includes("&gt")) && (e.textContent = s[0] + s.substring(1).replaceAll("&gt;", ">").replaceAll("&lt;", "<").trim(), s[1] === " " && (e.textContent = e.textContent[0] + " " + e.textContent.substring(1))), e.textContent === "undefined" && (e.textContent = ""), l = c.getBBox();
	}
	return i.attr("transform", "translate(0," + (-l.height / (2 * u) + n) + ")"), l.height;
}
i(nC, "addText");
async function rC(e, t) {
	let n = B(), { theme: r, themeVariables: i } = n, { useGradient: a, borderColorArray: o } = i, s = n.class.padding ?? 12, c = s, l = t.useHtmlLabels ?? Et(n.htmlLabels) ?? !0, u = t;
	u.annotations = u.annotations ?? [], u.members = u.members ?? [], u.methods = u.methods ?? [];
	let { shapeSvg: d, bbox: f } = await tC(e, t, n, l, c);
	c3(d, t.colorIndex, r, o);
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
i(rC, "classBox");
async function iC(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let i = t, a = t, o = "verifyMethod" in t, s = X(t), c = B(), { themeVariables: l } = c, { borderColorArray: u, requirementEdgeLabelBackground: d } = l, f = c.layout === "elk" ? "start" : "center", p = e.insert("g").attr("class", s).attr("id", t.domId ?? t.id), m;
	m = o ? await aC(p, `&lt;&lt;${i.type}&gt;&gt;`, 0, t.labelStyle) : await aC(p, "&lt;&lt;Element&gt;&gt;", 0, t.labelStyle);
	let h = m, g = await aC(p, i.name, h, t.labelStyle + "; font-weight: bold;");
	if (h += g + 20, o) {
		let e = await aC(p, `${i.requirementId ? `ID: ${i.requirementId}` : ""}`, h, t.labelStyle, f);
		h += e;
		let n = await aC(p, `${i.text ? `Text: ${i.text}` : ""}`, h, t.labelStyle, f);
		h += n;
		let r = await aC(p, `${i.risk ? `Risk: ${i.risk}` : ""}`, h, t.labelStyle, f);
		h += r, await aC(p, `${i.verifyMethod ? `Verification: ${i.verifyMethod}` : ""}`, h, t.labelStyle, f);
	} else {
		let e = await aC(p, `${a.type ? `Type: ${a.type}` : ""}`, h, t.labelStyle, f);
		h += e, await aC(p, `${a.docRef ? `Doc Ref: ${a.docRef}` : ""}`, h, t.labelStyle, f);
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
i(iC, "requirementBox");
async function aC(e, t, n, r = "", i = "center") {
	if (t === "") return 0;
	let a = e.insert("g").attr("class", "label").attr("style", r), o = B(), s = o.htmlLabels ?? !0, c = await v4(a, Si(s0(t)), {
		width: S1(t, o) + 50,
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
i(aC, "addText");
var oC = /* @__PURE__ */ i((e) => {
	switch (e) {
		case "Very High": return "red";
		case "High": return "orange";
		case "Medium": return null;
		case "Low": return "blue";
		case "Very Low": return "lightblue";
	}
}, "colorFromPriority");
async function sC(e, t, { config: n }) {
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
	d ? {label: p, bbox: m} = await xb(d, "ticket" in t && t.ticket || "", f) : {label: p, bbox: m} = await xb(o, "ticket" in t && t.ticket || "", f);
	let { label: h, bbox: g } = await xb(o, "assigned" in t && t.assigned || "", f);
	t.width = a;
	let _ = t?.width || 0, v = Math.max(m.height, g.height) / 2, y = Math.max(s.height + 20, t?.height || 0) + v, b = -_ / 2, x = -y / 2;
	c.attr("transform", "translate(" + (l - _ / 2) + ", " + (-v - s.height / 2) + ")"), p.attr("transform", "translate(" + (l - _ / 2) + ", " + (-v + s.height / 2) + ")"), h.attr("transform", "translate(" + (l + _ / 2 - g.width - 20) + ", " + (-v + s.height / 2) + ")");
	let S, { rx: C, ry: w } = t, { cssStyles: T } = t;
	if (t.look === "handDrawn") {
		let e = q.svg(o), n = G(t, {}), r = C || w ? e.path(l8(b, x, _, y, C || 0), n) : e.rectangle(b, x, _, y, n);
		(S = o.insert(() => r, ":first-child")).attr("class", "basic label-container").attr("style", T || null);
	} else {
		(S = o.insert("rect", ":first-child")).attr("class", "basic label-container __APA__").attr("style", i).attr("rx", C ?? 5).attr("ry", w ?? 5).attr("x", b).attr("y", x).attr("width", _).attr("height", y);
		let e = "priority" in t && t.priority;
		if (e) {
			let t = o.append("line"), n = b + 2, r = x + Math.floor((C ?? 0) / 2), i = x + y - Math.floor((C ?? 0) / 2);
			t.attr("x1", n).attr("y1", r).attr("x2", n).attr("y2", i).attr("stroke-width", "4").attr("stroke", oC(e));
		}
	}
	return Y(t, S), t.height = y, t.intersect = function(e) {
		return Q.rect(t, e);
	}, o;
}
i(sC, "kanbanItem");
async function cC(e, t) {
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
		(_ = i.insert(() => r, ":first-child")).attr("class", "basic label-container").attr("style", l0(f));
	} else _ = i.insert("path", ":first-child").attr("class", "basic label-container").attr("style", r).attr("d", v);
	return _.attr("transform", `translate(${-h / 2}, ${-g / 2})`), Y(t, _), t.calcIntersect = function(e, t) {
		return Q.rect(e, t);
	}, t.intersect = function(e) {
		return l.info("Bang intersect", t, e), Q.rect(t, e);
	}, i;
}
i(cC, "bang");
async function lC(e, t) {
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
		(g = i.insert(() => r, ":first-child")).attr("class", "basic label-container").attr("style", l0(h));
	} else g = i.insert("path", ":first-child").attr("class", "basic label-container").attr("style", r).attr("d", _);
	return s.attr("transform", `translate(${-a.width / 2}, ${-a.height / 2})`), g.attr("transform", `translate(${-c / 2}, ${-u / 2})`), Y(t, g), t.calcIntersect = function(e, t) {
		return Q.rect(e, t);
	}, t.intersect = function(e) {
		return l.info("Cloud intersect", t, e), Q.rect(t, e);
	}, i;
}
i(lC, "cloud");
async function uC(e, t) {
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
	if (!t.domId) throw Error(`defaultMindmapNode: node "${t.id}" is missing a domId — was render.ts domId prefixing skipped?`);
	let d = i.append("path").attr("id", t.domId).attr("class", "node-bkg node-" + t.type).attr("style", r).attr("d", u);
	return i.append("line").attr("class", "node-line-").attr("x1", -c / 2).attr("y1", l / 2).attr("x2", c / 2).attr("y2", l / 2), s.attr("transform", `translate(${-a.width / 2}, ${-a.height / 2})`), i.append(() => s.node()), Y(t, d), t.calcIntersect = function(e, t) {
		return Q.rect(e, t);
	}, t.intersect = function(e) {
		return Q.rect(t, e);
	}, i;
}
i(uC, "defaultMindmapNode");
async function dC(e, t) {
	return sx(e, t, { padding: t.padding ?? 0 });
}
i(dC, "mindmapCircle");
var fC = 36, pC = 50, mC = 100, hC = 80, gC = 6, _C = 16, vC = "bpmn", yC = {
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
}, bC;
async function xC() {
	return bC ??= import("./bpmnIcons-APHXDYXF-CcM-CLEH.js").then(({ bpmnIcons: e }) => {
		Ch(e.prefix) || Sh([{
			name: e.prefix,
			icons: e
		}]);
	});
}
i(xC, "ensureBpmnIcons");
function SC(e) {
	let t = e.metadata?.dataDirection;
	return t === "input" || t === "output" ? t : void 0;
}
i(SC, "dataDirectionOf");
function CC(e) {
	return e.metadata?.isCollection === !0;
}
i(CC, "isCollectionData");
async function wC(e, t) {
	return await xC(), Eh(e, {
		height: t,
		width: t,
		fallbackPrefix: vC
	});
}
i(wC, "glyphSvg");
var TC = /* @__PURE__ */ i((e, t, n) => {
	let r = (t.x ?? 0) - (t.left ?? 0), i = (t.y ?? 0) - (t.top ?? 0);
	e.attr("transform", `translate(${-t.width / 2 - r},${n - t.height / 2 - i})`);
}, "positionLabelBelow"), EC = /* @__PURE__ */ i(async (e, t, n) => {
	if (!t) return;
	let r = e.append("g").attr("class", "bpmn-glyph");
	r.html(`<g>${await wC(t, n)}</g>`), r.attr("transform", `translate(${-n / 2}, ${-n / 2})`);
}, "appendGlyph"), ew = /* @__PURE__ */ i((e, t, n, r, i) => {
	i && (t.metadata = {
		...t.metadata ?? {},
		drawnExtent: i
	});
	let a = e.insert("rect", ":first-child").attr("class", "bpmn-bounds").attr("x", -n / 2).attr("y", -r / 2).attr("width", n).attr("height", r).attr("opacity", 0).attr("aria-hidden", "true");
	return Y(t, a), a;
}, "reserveBounds"), tw = 8, nw = /* @__PURE__ */ i((e, t, n) => Math.min(Math.max(e, t), n), "clamp"), rw = /* @__PURE__ */ i((e, t, n, r, a) => {
	let o = e.x ?? 0, s = e.y ?? 0, c = t / 2, l = n / 2, u = r.x - o, d = r.y - s, f = a ?? (Math.abs(u) * l > Math.abs(d) * c ? u >= 0 ? "right" : "left" : d >= 0 ? "bottom" : "top"), p = /* @__PURE__ */ i((e) => Math.max(0, e - Math.min(tw, e / 2)), "reach");
	return f === "left" || f === "right" ? {
		x: o + (f === "right" ? c : -c),
		y: nw(r.y, s - p(l), s + p(l))
	} : {
		x: nw(r.x, o - p(c), o + p(c)),
		y: s + (f === "bottom" ? l : -l)
	};
}, "faceProjectIntersect"), iw = /* @__PURE__ */ i((e, t, n) => {
	let r = e.x ?? 0, i = e.y ?? 0, a = t / 2, o = n.x - r, s = n.y - i, c = a * .85;
	if (Math.abs(s) >= Math.abs(o)) {
		let e = nw(o, -c, c);
		return {
			x: r + e,
			y: i + Math.sign(s || 1) * Math.sqrt(a * a - e * e)
		};
	}
	let l = nw(s, -c, c);
	return {
		x: r + Math.sign(o || 1) * Math.sqrt(a * a - l * l),
		y: i + l
	};
}, "ringIntersect"), aw = /* @__PURE__ */ i((e, t, n, r) => {
	let i = e.x ?? 0, a = e.y ?? 0, o = t / 2, s = n / 2, c = r.x - i, l = r.y - a;
	return Math.abs(c) * s > Math.abs(l) * o ? {
		x: i + Math.sign(c) * o,
		y: a
	} : {
		x: i,
		y: a + Math.sign(l || 1) * s
	};
}, "faceCentreIntersect");
async function ow(e, t, n) {
	let r = t, { labelStyles: i, nodeStyles: a } = W(t);
	t.labelStyle = i;
	let { rings: o, strokeWidth: s } = yC[n], c = fC / 2, { shapeSvg: l, bbox: u, label: d } = await J(e, t, X(t, `bpmn-event bpmn-event-${n}`)), f = l.insert("g", ":first-child").attr("class", "bpmn-event-body");
	f.attr("style", a);
	for (let e = 0; e < o; e++) f.append("circle").attr("class", e === 0 ? "bpmn-event-ring" : "bpmn-event-ring bpmn-event-ring-inner").attr("r", c - e * 3).style("stroke-width", `${s}px`);
	await EC(f, r.icon, _C);
	let p = u.height > 0 && !!t.label, m = fC + 2 * (p ? gC + u.height : 0), h = Math.max(fC, p ? u.width : 0);
	return p && TC(d, u, c + gC + u.height / 2), ew(l, t, h, m, {
		width: fC,
		height: fC
	}), t.intersect = function(e) {
		return iw(t, fC, e);
	}, l;
}
i(ow, "renderBpmnEvent");
async function sw(e, t) {
	return ow(e, t, "start");
}
i(sw, "bpmnStart");
async function cw(e, t) {
	return ow(e, t, "intermediate");
}
i(cw, "bpmnIntermediate");
async function lw(e, t) {
	return ow(e, t, "boundary");
}
i(lw, "bpmnBoundary");
async function uw(e, t) {
	return ow(e, t, "end");
}
i(uw, "bpmnEnd");
async function dw(e, t) {
	let n = t, { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r;
	let a = pC / 2, { shapeSvg: o, bbox: s, label: c } = await J(e, t, X(t, "bpmn-gateway")), l = o.insert("g", ":first-child").attr("class", "bpmn-gateway-body");
	l.append("polygon").attr("class", "bpmn-gateway-diamond").attr("points", `0,${-a} ${a},0 0,${a} ${-a},0`).attr("style", i), await EC(l, n.icon, _C + 2);
	let u = s.height > 0 && !!t.label, d = pC + 2 * (u ? gC + s.height : 0), f = Math.max(pC, u ? s.width : 0);
	return u && TC(c, s, a + gC + s.height / 2), ew(o, t, f, d, {
		width: pC,
		height: pC
	}), t.intersect = function(e) {
		return aw(t, pC, pC, e);
	}, o;
}
i(dw, "bpmnGateway");
async function fw(e, t) {
	let n = t, { labelStyles: r, nodeStyles: i } = W(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, label: s } = await J(e, t, X(t, "bpmn-activity")), c = n.markers ?? [], l = n.icon, u = l ? _C + 6 : 10, d = c.length > 0 ? _C + 4 : 10, f = Math.max(mC, o.width + 16), p = Math.max(hC, o.height + u + d), m = a.insert("g", ":first-child").attr("class", "bpmn-activity-body");
	if (m.append("rect").attr("class", "bpmn-activity-rect").attr("x", -f / 2).attr("y", -p / 2).attr("width", f).attr("height", p).attr("rx", 10).attr("ry", 10).attr("style", i), l) {
		let e = m.append("g").attr("class", "bpmn-activity-icon");
		e.html(`<g>${await wC(l, _C)}</g>`), e.attr("transform", `translate(${-f / 2 + 6}, ${-p / 2 + 6})`);
	}
	if (c.length > 0) {
		let e = m.append("g").attr("class", "bpmn-activity-markers"), t = _C - 2, n = c.length * t;
		for (let [r, i] of c.entries()) {
			let a = e.append("g");
			a.html(`<g>${await wC(i, t)}</g>`), a.attr("transform", `translate(${-n / 2 + r * t}, 0)`);
		}
		e.attr("transform", `translate(0, ${p / 2 - t - 3})`);
	}
	return o.height > 0 && TC(s, o, (-p / 2 + u + (p / 2 - d)) / 2), Y(t, m), t.intersect = function(e) {
		return rw(t, f, p, e);
	}, a;
}
i(fw, "bpmnActivity");
var pw = 36, mw = 50, hw = 10;
async function gw(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await J(e, t, X(t, "bpmn-data-object")), s = i.insert("g", ":first-child").attr("class", "bpmn-data-body"), c = -pw / 2, l = -mw / 2, u = pw / 2, d = mw / 2;
	s.append("path").attr("class", "bpmn-data-page").attr("d", `M${c},${l} H${u - hw} L${u},${l + hw} V${d} H${c} Z`).attr("style", r), s.append("path").attr("class", "bpmn-data-fold").attr("d", `M${u - hw},${l} V${l + hw} H${u}`);
	let f = SC(t);
	f && s.append("path").attr("class", `bpmn-data-arrow bpmn-data-arrow-${f}`).attr("d", `M${c + 4},${l + 9} h7 v-3 l5,4.5 -5,4.5 v-3 h-7 Z`), CC(t) && s.append("path").attr("class", "bpmn-data-collection").attr("d", `M-4,${d - 11} v9 M0,${d - 11} v9 M4,${d - 11} v9`);
	let p = a.height > 0 && !!t.label, m = mw + 2 * (p ? gC + a.height : 0), h = Math.max(pw, p ? a.width : 0);
	return p && TC(o, a, mw / 2 + gC + a.height / 2), ew(i, t, h, m, {
		width: pw,
		height: mw
	}), t.intersect = function(e) {
		return rw(t, pw, mw, e);
	}, i;
}
i(gw, "bpmnDataObject");
var _w = 50;
async function vw(e, t) {
	let { labelStyles: n, nodeStyles: r } = W(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await J(e, t, X(t, "bpmn-data-store")), s = i.insert("g", ":first-child").attr("class", "bpmn-data-body"), c = _w / 2;
	s.append("path").attr("class", "bpmn-store-body").attr("d", `M${-c},${-c + 6} a${c},6 0 0 1 ${_w},0 V${c - 6} a${c},6 0 0 1 ${-_w},0 Z`).attr("style", r);
	for (let e of [
		0,
		5,
		10
	]) s.append("path").attr("class", "bpmn-store-rings").attr("d", `M${-c},${-c + 6 + e} a${c},6 0 0 0 ${_w},0`);
	let l = a.height > 0 && !!t.label, u = _w + 2 * (l ? gC + a.height : 0), d = Math.max(_w, l ? a.width : 0);
	return l && TC(o, a, c + gC + a.height / 2), ew(i, t, d, u, {
		width: _w,
		height: _w
	}), t.intersect = function(e) {
		return rw(t, _w, _w, e);
	}, i;
}
i(vw, "bpmnDataStore");
async function yw(e, t) {
	let { labelStyles: n } = W(t);
	t.labelStyle = n, t.wrappingWidth = 160;
	let { shapeSvg: r, bbox: i, label: a } = await J(e, t, X(t, "bpmn-annotation")), o = Math.max(28, i.height + 16), s = i.width + 16 + 6, c = t.metadata?.attachFace === "right" ? "right" : "left";
	r.insert("g", ":first-child").attr("class", "bpmn-annotation-body").append("path").attr("class", "bpmn-annotation-bracket").attr("d", c === "right" ? `M${s / 2 - 6},${-o / 2} h6 V${o / 2} h-6` : `M${-s / 2 + 6},${-o / 2} h-6 V${o / 2} h6`);
	let l = c === "right" ? -s / 2 + 8 : -s / 2 + 8 + 6;
	return a.attr("transform", `translate(${l - (i.x ?? 0) + (i.left ?? 0)},${-i.height / 2 - ((i.y ?? 0) - (i.top ?? 0))})`), ew(r, t, s, o), t.intersect = function(e) {
		return rw(t, s, o, e, c);
	}, r;
}
i(yw, "bpmnAnnotation");
var bw = [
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
		handler: S9
	},
	{
		semanticName: "Event",
		name: "Rounded Rectangle",
		shortName: "rounded",
		description: "Represents an event",
		aliases: ["event"],
		internalAliases: ["roundedRect"],
		handler: v9
	},
	{
		semanticName: "Terminal Point",
		name: "Stadium",
		shortName: "stadium",
		description: "Terminal point",
		aliases: ["terminal", "pill"],
		handler: T9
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
		handler: rS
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
		handler: Tx
	},
	{
		semanticName: "Data Store",
		name: "Data Store",
		shortName: "datastore",
		description: "Data flow diagram data store",
		aliases: ["data-store"],
		handler: e5
	},
	{
		semanticName: "Folder",
		name: "Folder",
		shortName: "folder",
		description: "Folder or directory",
		aliases: ["directory"],
		handler: c5
	},
	{
		semanticName: "Bucket",
		name: "Bucket",
		shortName: "bucket",
		description: "Object storage bucket",
		handler: h8
	},
	{
		semanticName: "Console",
		name: "Console (terminal window)",
		shortName: "console",
		description: "Terminal or console window",
		handler: lx
	},
	{
		semanticName: "Browser",
		name: "Browser",
		shortName: "browser",
		description: "Browser window",
		handler: rx
	},
	{
		semanticName: "Person",
		name: "Person",
		shortName: "person",
		description: "Person (circular head above a rounded body)",
		handler: yx
	},
	{
		semanticName: "Start",
		name: "Circle",
		shortName: "circle",
		description: "Starting point",
		aliases: ["circ"],
		handler: sx
	},
	{
		semanticName: "Bang",
		name: "Bang",
		shortName: "bang",
		description: "Bang",
		aliases: ["bang"],
		handler: cC
	},
	{
		semanticName: "Cloud",
		name: "Cloud",
		shortName: "cloud",
		description: "cloud",
		aliases: ["cloud"],
		handler: lC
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
		handler: h9
	},
	{
		semanticName: "Prepare Conditional",
		name: "Hexagon",
		shortName: "hex",
		description: "Preparation or condition step",
		aliases: ["hexagon", "prepare"],
		handler: f5
	},
	{
		semanticName: "Data Input/Output",
		name: "Lean Right",
		shortName: "lean-r",
		description: "Represents input or output",
		aliases: ["lean-right", "in-out"],
		internalAliases: ["lean_right"],
		handler: S5
	},
	{
		semanticName: "Data Input/Output",
		name: "Lean Left",
		shortName: "lean-l",
		description: "Represents output or input",
		aliases: ["lean-left", "out-in"],
		internalAliases: ["lean_left"],
		handler: x5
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
		handler: mS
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
		handler: y5
	},
	{
		semanticName: "Stop",
		name: "Double Circle",
		shortName: "dbl-circ",
		description: "Represents a stop point",
		aliases: ["double-circle"],
		internalAliases: ["doublecircle"],
		handler: n5
	},
	{
		semanticName: "Text Block",
		name: "Text Block",
		shortName: "text",
		description: "Text block",
		handler: sS
	},
	{
		semanticName: "Card",
		name: "Notched Rectangle",
		shortName: "notch-rect",
		description: "Represents a card",
		aliases: ["card", "notched-rectangle"],
		handler: ax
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
		handler: b9
	},
	{
		semanticName: "Start",
		name: "Small Circle",
		shortName: "sm-circ",
		description: "Small starting point",
		aliases: ["start", "small-circle"],
		internalAliases: ["stateStart"],
		handler: tS
	},
	{
		semanticName: "Stop",
		name: "Framed Circle",
		shortName: "fr-circ",
		description: "Stop point",
		aliases: ["stop", "framed-circle"],
		internalAliases: ["stateEnd"],
		handler: eS
	},
	{
		semanticName: "Fork/Join",
		name: "Filled Rectangle",
		shortName: "fork",
		description: "Fork or join in process flow",
		aliases: ["join"],
		internalAliases: ["forkJoin"],
		handler: l5
	},
	{
		semanticName: "Collate",
		name: "Hourglass",
		shortName: "hourglass",
		description: "Represents a collate operation",
		aliases: ["hourglass", "collate"],
		handler: p5
	},
	{
		semanticName: "Comment",
		name: "Curly Brace",
		shortName: "brace",
		description: "Adds a comment",
		aliases: ["comment", "brace-l"],
		handler: px
	},
	{
		semanticName: "Comment Right",
		name: "Curly Brace",
		shortName: "brace-r",
		description: "Adds a comment",
		handler: hx
	},
	{
		semanticName: "Comment with braces on both sides",
		name: "Curly Braces",
		shortName: "braces",
		description: "Adds a comment",
		handler: _x
	},
	{
		semanticName: "Com Link",
		name: "Lightning Bolt",
		shortName: "bolt",
		description: "Communication link",
		aliases: ["com-link", "lightning-bolt"],
		handler: C5
	},
	{
		semanticName: "Document",
		name: "Document",
		shortName: "doc",
		description: "Represents a document",
		aliases: ["doc", "document"],
		handler: yS
	},
	{
		semanticName: "Delay",
		name: "Half-Rounded Rectangle",
		shortName: "delay",
		description: "Represents a delay",
		aliases: ["half-rounded-rectangle"],
		handler: u5
	},
	{
		semanticName: "Direct Access Storage",
		name: "Horizontal Cylinder",
		shortName: "h-cyl",
		description: "Direct access storage",
		aliases: ["das", "horizontal-cylinder"],
		handler: pS
	},
	{
		semanticName: "Disk Storage",
		name: "Lined Cylinder",
		shortName: "lin-cyl",
		description: "Disk storage",
		aliases: ["disk", "lined-cylinder"],
		handler: n7
	},
	{
		semanticName: "Display",
		name: "Curved Trapezoid",
		shortName: "curv-trap",
		description: "Represents a display",
		aliases: ["curved-trapezoid", "display"],
		handler: vx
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
		handler: t5
	},
	{
		semanticName: "Extract",
		name: "Triangle",
		shortName: "tri",
		description: "Extraction process",
		aliases: ["extract", "triangle"],
		handler: vS
	},
	{
		semanticName: "Internal Storage",
		name: "Window Pane",
		shortName: "win-pane",
		description: "Internal storage",
		aliases: ["internal-storage", "window-pane"],
		handler: SS
	},
	{
		semanticName: "Junction",
		name: "Filled Circle",
		shortName: "f-circ",
		description: "Junction point",
		aliases: ["junction", "filled-circle"],
		handler: i5
	},
	{
		semanticName: "Loop Limit",
		name: "Trapezoidal Pentagon",
		shortName: "notch-pent",
		description: "Loop limit step",
		aliases: ["loop-limit", "notched-pentagon"],
		handler: hS
	},
	{
		semanticName: "Manual File",
		name: "Flipped Triangle",
		shortName: "flip-tri",
		description: "Manual file operation",
		aliases: ["manual-file", "flipped-triangle"],
		handler: s5
	},
	{
		semanticName: "Manual Input",
		name: "Sloped Rectangle",
		shortName: "sl-rect",
		description: "Manual input step",
		aliases: ["manual-input", "sloped-rectangle"],
		handler: x9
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
		handler: f9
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
		handler: d9
	},
	{
		semanticName: "Stored Data",
		name: "Bow Tie Rectangle",
		shortName: "bow-rect",
		description: "Stored data",
		aliases: ["stored-data", "bow-tie-rectangle"],
		handler: m8
	},
	{
		semanticName: "Summary",
		name: "Crossed Circle",
		shortName: "cross-circ",
		description: "Summary",
		aliases: ["summary", "crossed-circle"],
		handler: dx
	},
	{
		semanticName: "Tagged Document",
		name: "Tagged Document",
		shortName: "tag-doc",
		description: "Tagged document",
		aliases: ["tag-doc", "tagged-document"],
		handler: oS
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
		handler: aS
	},
	{
		semanticName: "Paper Tape",
		name: "Flag",
		shortName: "flag",
		description: "Paper tape",
		aliases: ["paper-tape"],
		handler: bS
	},
	{
		semanticName: "Odd",
		name: "Odd",
		shortName: "odd",
		description: "Odd shape",
		internalAliases: ["rect_left_inv_arrow"],
		handler: g9
	},
	{
		semanticName: "Lined Document",
		name: "Lined Document",
		shortName: "lin-doc",
		description: "Lined document",
		aliases: ["lined-document"],
		handler: r7
	}
], xw = (/* @__PURE__ */ i(() => {
	let e = [...Object.entries({
		state: E9,
		choice: ox,
		note: p9,
		composite: cx,
		rectWithTitle: _9,
		labelRect: b5,
		block_arrow: nx,
		collapsedGroup: x8,
		iconSquare: _5,
		iconCircle: h5,
		icon: m5,
		iconRounded: g5,
		imageSquare: v5,
		anchor: d8,
		kanbanItem: sC,
		mindmapCircle: dC,
		defaultMindmapNode: uC,
		classBox: rC,
		erBox: TS,
		requirementBox: iC,
		usecaseActor: b7,
		usecaseActorHollow: w7,
		usecaseActorAwesome: S7,
		usecaseActorIcon: n9,
		usecaseBusiness: i9,
		usecaseEllipse: r5,
		usecaseJsonTable: u9,
		"bpmn-start": sw,
		"bpmn-intermediate": cw,
		"bpmn-boundary": lw,
		"bpmn-end": uw,
		"bpmn-gateway": dw,
		"bpmn-activity": fw,
		"bpmn-data": gw,
		"bpmn-data-store": vw,
		"bpmn-annotation": yw
	}), ...bw.flatMap((e) => [
		e.shortName,
		..."aliases" in e ? e.aliases : [],
		..."internalAliases" in e ? e.internalAliases : []
	].map((t) => [t, e.handler]))];
	return Object.fromEntries(e);
}, "generateShapeMap"))();
function Sw(e) {
	return e in xw;
}
i(Sw, "isValidShape");
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-LEVMRMFU.mjs
var Cw = /* @__PURE__ */ i(({ flowchart: e }) => {
	let t = e?.subGraphTitleMargin?.top ?? 0, n = e?.subGraphTitleMargin?.bottom ?? 0;
	return {
		subGraphTitleTopMargin: t,
		subGraphTitleBottomMargin: n,
		subGraphTitleTotalMargin: t + n
	};
}, "getSubGraphTitleMargins"), ww = /* @__PURE__ */ new Map();
async function Tw(e, t, n) {
	let r, i;
	t.shape === "rect" && (t.shape = t.rx && t.ry ? "roundedRect" : "squareRect");
	let a = t.shape ? xw[t.shape] : void 0;
	if (!a) throw Error(`No such shape: ${t.shape}. Please check your syntax.`);
	if (t.link) {
		let o;
		n.config.securityLevel === "sandbox" ? o = "_top" : t.linkTarget && (o = t.linkTarget || "_blank"), r = e.insert("svg:a").attr("xlink:href", t.link).attr("target", o ?? null), i = await a(r, t, n);
	} else r = i = await a(e, t, n);
	return r.attr("data-look", l0(t.look)), t.tooltip && i.attr("title", t.tooltip), ww.set(t.id, r), t.haveCallback && r.attr("class", r.attr("class") + " clickable"), r;
}
i(Tw, "insertNode");
var Ew = /* @__PURE__ */ i((e, t) => {
	ww.set(t.id, e);
}, "setNodeElem"), eT = /* @__PURE__ */ i(() => {
	ww.clear();
}, "clear"), tT = /* @__PURE__ */ i((e) => {
	let t = ww.get(e.id);
	l.trace("Transforming node", e.diff, e, "translate(" + (e.x - e.width / 2 - 5) + ", " + e.width / 2 + ")");
	let n = e.diff || 0;
	return e.clusterNode ? t.attr("transform", "translate(" + (e.x + n - e.width / 2) + ", " + (e.y - e.height / 2 - 8) + ")") : t.attr("transform", "translate(" + e.x + ", " + e.y + ")"), n;
}, "positionNode"), nT = /* @__PURE__ */ i((e, t) => {
	if (t) return "translate(" + -e.width / 2 + ", " + -e.height / 2 + ")";
	let n = e.x ?? 0, r = e.y ?? 0;
	return "translate(" + -(n + e.width / 2) + ", " + -(r + e.height / 2) + ")";
}, "computeLabelTransform"), rT = {
	aggregation: 17.25,
	extension: 17.25,
	composition: 17.25,
	dependency: 6,
	lollipop: 13.5,
	arrow_point: 4,
	arrow_barb: 0,
	arrow_barb_neo: 5.5
}, iT = {
	arrow_point: 4,
	arrow_cross: 12.5,
	arrow_circle: 12.5,
	arrow_open_head: 4,
	arrow_hollow_circle: 8
};
function aT(e, t) {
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
i(aT, "calculateDeltaAndAngle");
var $ = /* @__PURE__ */ i((e) => Array.isArray(e) ? {
	x: e[0],
	y: e[1]
} : e, "pointTransformer"), oT = /* @__PURE__ */ i((e) => ({
	x: /* @__PURE__ */ i(function(t, n, r) {
		let i = 0, a = $(r[0]).x < $(r[r.length - 1]).x ? "left" : "right";
		if (n === 0 && Object.hasOwn(rT, e.arrowTypeStart)) {
			let { angle: t, deltaX: n } = aT(r[0], r[1]);
			i = rT[e.arrowTypeStart] * Math.cos(t) * (n >= 0 ? 1 : -1);
		} else if (n === r.length - 1 && Object.hasOwn(rT, e.arrowTypeEnd)) {
			let { angle: t, deltaX: n } = aT(r[r.length - 1], r[r.length - 2]);
			i = rT[e.arrowTypeEnd] * Math.cos(t) * (n >= 0 ? 1 : -1);
		}
		let o = Math.abs($(t).x - $(r[r.length - 1]).x), s = Math.abs($(t).y - $(r[r.length - 1]).y), c = Math.abs($(t).x - $(r[0]).x), l = Math.abs($(t).y - $(r[0]).y), u = rT[e.arrowTypeStart], d = rT[e.arrowTypeEnd];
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
		if (n === 0 && Object.hasOwn(rT, e.arrowTypeStart)) {
			let { angle: t, deltaY: n } = aT(r[0], r[1]);
			i = rT[e.arrowTypeStart] * Math.abs(Math.sin(t)) * (n >= 0 ? 1 : -1);
		} else if (n === r.length - 1 && Object.hasOwn(rT, e.arrowTypeEnd)) {
			let { angle: t, deltaY: n } = aT(r[r.length - 1], r[r.length - 2]);
			i = rT[e.arrowTypeEnd] * Math.abs(Math.sin(t)) * (n >= 0 ? 1 : -1);
		}
		let o = Math.abs($(t).y - $(r[r.length - 1]).y), s = Math.abs($(t).x - $(r[r.length - 1]).x), c = Math.abs($(t).y - $(r[0]).y), l = Math.abs($(t).x - $(r[0]).x), u = rT[e.arrowTypeStart], d = rT[e.arrowTypeEnd];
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
}), "getLineFunctionsWithOffset"), sT = 1, cT = /* @__PURE__ */ i((e) => typeof e == "number" && Number.isFinite(e) && e > 0 ? e : sT, "getStepDuration"), lT = /* @__PURE__ */ i((e) => typeof e.step == "number" && Number.isInteger(e.step) && e.step > 0, "isStepEdge"), uT = [
	.25,
	.35,
	.15,
	.65,
	.75,
	.5,
	.85,
	.1,
	.9
], dT = 9, fT = 11, pT = 2, mT = "#333333", hT = 12, gT = 6, _T = 14, vT = .01, yT = 4.5, bT = /translate\(\s*(-?[\d.e]+)[\s,]+(-?[\d.e]+)/i, xT = 4, ST = .6, CT = 4, wT = /* @__PURE__ */ i((e, t, n = sT) => {
	let r = Math.max(t, e);
	return {
		begin: (e - 1) * n,
		dur: n,
		gap: (r - 1) * n
	};
}, "getEdgeStepTiming"), TT = /* @__PURE__ */ i((e) => `step_${Array.from(e, (e) => /[\dA-Za-z]/.test(e) ? e : `_${(e.codePointAt(0) ?? 0).toString(16)}_`).join("")}`, "toAnimationId"), ET = /* @__PURE__ */ i((e) => {
	let t = /^m\s*(-?[\d.e]+)[\s,]+(-?[\d.e]+)/i.exec(e.trim());
	return t ? `translate(${t[1]},${t[2]}) ` : "";
}, "pathStartTranslate"), eE = /* @__PURE__ */ i((e) => Array.from(e, (t, n) => {
	let r = t.codePointAt(0) ?? 0;
	if (r === 0) return "�";
	let i = r <= 31 || r === 127, a = /\d/.test(t) && (n === 0 || n === 1 && e.startsWith("-"));
	return i || a ? `\\${r.toString(16)} ` : e === "-" ? "\\-" : r >= 128 || /[\w-]/.test(t) ? t : `\\${t}`;
}).join(""), "escapeCssIdentifierFallback"), tE = /* @__PURE__ */ i((e) => typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(e) : eE(e), "escapeCssIdentifier"), nE = /* @__PURE__ */ i((e, t) => {
	let n = e.node(), r = n?.ownerSVGElement ?? n?.closest?.("svg") ?? n, i = t || r?.getAttribute("id");
	if (!r || !i || r.querySelector("style.edge-step-style")) return;
	let a = `#${tE(i)} `, o = r.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "style");
	o.setAttribute("class", "edge-step-style"), o.textContent = `@media (prefers-reduced-motion: reduce) { ${a}.edge-step-dot, ${a}.edge-step-highlight { display: none; } }`, r.appendChild(o);
}, "ensureReducedMotionStyle"), rE = /* @__PURE__ */ i((e, t) => {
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
}, "pointAlongPolyline"), iE = /* @__PURE__ */ i((e, t) => {
	let n = typeof t?.getTotalLength == "function" ? t.getTotalLength() : 0, r = t?.getPointAtLength?.bind(t);
	return n > 0 && r ? (e) => {
		let { x: t, y: i } = r(n * e);
		return {
			x: t,
			y: i
		};
	} : (t) => rE(e, t);
}, "createPathSampler"), aE = /* @__PURE__ */ i((e, t) => Math.min(1e400, ...t.map((t) => {
	let n = Math.max(Math.abs(e.x - t.x) - t.halfWidth, 0), r = Math.max(Math.abs(e.y - t.y) - t.halfHeight, 0);
	return Math.hypot(n, r) - dT;
})), "roomAround"), oE = /* @__PURE__ */ i((e, t) => {
	let n = e(t), r = e(Math.max(t - vT, 0)), i = e(Math.min(t + vT, 1));
	if (!n || !r || !i) return [];
	let a = Math.hypot(i.x - r.x, i.y - r.y);
	if (a === 0) return [];
	let o = {
		x: -(i.y - r.y) / a,
		y: (i.x - r.x) / a
	};
	return [1, -1].map((e) => ({
		x: n.x + o.x * _T * e,
		y: n.y + o.y * _T * e
	}));
}, "besideThePath"), sE = /* @__PURE__ */ i((e, t) => {
	let n = [...uT.map(e), ...uT.flatMap((t) => oE(e, t))], r, i = -1e400;
	for (let e of n) {
		if (!e || !Number.isFinite(e.x) || !Number.isFinite(e.y)) continue;
		let n = aE(e, t);
		if (n >= pT) return e;
		n > i && (r = e, i = n);
	}
	return r;
}, "chooseBadgePosition"), cE = /* @__PURE__ */ i((e, t) => ({
	...e,
	halfWidth: t,
	halfHeight: t
}), "square"), lE = /* @__PURE__ */ i((e) => {
	let t = bT.exec(e.getAttribute("transform") ?? "");
	return t ? {
		x: Number(t[1]),
		y: Number(t[2])
	} : {
		x: 0,
		y: 0
	};
}, "translationOf"), uE = /* @__PURE__ */ i((e) => {
	let t = {
		x: 0,
		y: 0
	};
	for (let n = e; n && n.localName !== "svg"; n = n.parentElement) {
		let { x: e, y: r } = lE(n);
		t.x += e, t.y += r;
	}
	return t;
}, "offsetInSvg"), dE = /* @__PURE__ */ i((e, t) => {
	if (!bT.test(e.getAttribute("transform") ?? "")) return;
	let n = uE(e), r = n.x - t.x, i = n.y - t.y, a = e.getBBox?.();
	if (a) return {
		x: r + a.x + a.width / 2,
		y: i + a.y + a.height / 2,
		halfWidth: a.width / 2,
		halfHeight: a.height / 2
	};
}, "boxedObstacle"), fE = /* @__PURE__ */ i((e) => {
	try {
		let t = JSON.parse(atob(e.getAttribute("data-points") ?? ""));
		return Array.isArray(t) ? t : [];
	} catch {
		return [];
	}
}, "readPoints"), pE = /* @__PURE__ */ i((e, t) => {
	let n = Math.hypot(e.x - t.x, e.y - t.y);
	if (n === 0) return cE(e, hT);
	let r = {
		x: (e.x - t.x) / n,
		y: (e.y - t.y) / n
	}, i = hT / 2;
	return {
		x: e.x - r.x * i,
		y: e.y - r.y * i,
		halfWidth: Math.abs(r.x) * i + Math.abs(r.y) * gT,
		halfHeight: Math.abs(r.y) * i + Math.abs(r.x) * gT
	};
}, "arrowheadObstacle"), mE = /* @__PURE__ */ i((e, t) => {
	let n = e.getAttribute(t);
	return !!n && n !== "none";
}, "hasMarker"), hE = /* @__PURE__ */ i((e, t) => {
	let n = fE(e).filter((e) => Number.isFinite(e?.x) && Number.isFinite(e?.y));
	if (n.length === 0) return [];
	let r = uE(e), a = /* @__PURE__ */ i((e) => ({
		x: e.x + r.x - t.x,
		y: e.y + r.y - t.y
	}), "toSvg"), o = n.length - 1, s = [];
	return mE(e, "marker-start") && s.push(pE(a(n[0]), a(n[Math.min(1, o)]))), mE(e, "marker-end") && s.push(pE(a(n[o]), a(n[Math.max(o - 1, 0)]))), s;
}, "arrowheadObstacles"), gE = /* @__PURE__ */ i((e) => {
	let t = {
		x: 0,
		y: 0
	}, n = [...e?.querySelectorAll(".edgeLabel, .node") ?? []].map((e) => dE(e, t)).filter((e) => e !== void 0), r = [...e?.querySelectorAll("path[data-edge=\"true\"]") ?? []].flatMap((e) => hE(e, t));
	return [...n, ...r];
}, "collectBadgeObstacles"), _E = /* @__PURE__ */ i((e, t) => {
	if (!e.label || t.length === 0) return [];
	let { x: n, y: r } = a0.calcLabelPosition(t);
	return [{
		x: n,
		y: r,
		halfWidth: (e.width ?? 0) / 2,
		halfHeight: (e.height ?? 0) / 2
	}];
}, "edgeLabelObstacles"), vE = /* @__PURE__ */ i((e) => {
	let t = e / 255;
	return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
}, "linearChannel"), yE = /* @__PURE__ */ i((e) => {
	try {
		let [t, n, r] = [
			"r",
			"g",
			"b"
		].map((t) => vE(T(e, t)));
		return .2126 * t + .7152 * n + .0722 * r;
	} catch {}
}, "relativeLuminance"), bE = /* @__PURE__ */ i((e, t) => {
	let n = yE(e), r = yE(t);
	return n === void 0 || r === void 0 ? 0 : (Math.max(n, r) + .05) / (Math.min(n, r) + .05);
}, "contrastRatio"), xE = /* @__PURE__ */ i((e, t) => {
	let n = [
		...t.filter((e) => !!e),
		"#ffffff",
		"#000000"
	].map((t) => ({
		color: t,
		ratio: bE(e, t)
	}));
	return (n.find(({ ratio: e }) => e >= yT) ?? n.reduce((e, t) => t.ratio > e.ratio ? t : e)).color;
}, "pickBadgeTextColor"), SE = /* @__PURE__ */ i((e) => {
	let t = e?.replace(/^stroke:\s*/, "").trim();
	return t === "" ? void 0 : t;
}, "bareColor"), CE = /* @__PURE__ */ i((e, t, n, r = gE(e.node()?.closest("svg"))) => {
	if (!lT(t) || !t.showStepNumber) return;
	let i = uE(e.node()), a = r.map((e) => ({
		...e,
		x: e.x - i.x,
		y: e.y - i.y
	})), o = sE(iE(n.points, n.pathNode), [...a, ..._E(t, n.points)]);
	if (!o) return;
	let s = SE(n.color) ?? mT, c = e.append("g").attr("class", "edge-step-badge").attr("transform", `translate(${o.x},${o.y})`).attr("pointer-events", "none").attr("data-step", t.step);
	return c.append("circle").attr("r", dT).attr("fill", s), c.append("text").attr("text-anchor", "middle").attr("dominant-baseline", "central").attr("font-size", fT).attr("fill", xE(s, n.textColors ?? [])).text(String(t.step)), cE({
		x: o.x + i.x,
		y: o.y + i.y
	}, dT);
}, "insertEdgeStepBadge"), wE = /* @__PURE__ */ i((e, t, n) => {
	e.append("animateTransform").attr("attributeName", "transform").attr("type", "scale").attr("values", "1;1").attr("dur", `${n}s`).attr("begin", `${t}.begin`).attr("fill", "remove");
}, "showWhileStepPlays"), TE = /* @__PURE__ */ i((e, t, n, r, i) => {
	if (!lT(t) || !n) return;
	let { begin: a, dur: o, gap: s } = wT(t.step, t.stepCount ?? t.step, cT(t.stepDuration)), c = TT(`${r}-${t.id}-step`), l = `${ET(n)}scale(0)`, u = i?.replace(/^stroke:\s*/, "");
	wE(e.append("path").attr("class", "edge-step-highlight").attr("aria-hidden", "true").attr("d", n).attr("fill", "none").attr("stroke", u ?? "currentColor").attr("stroke-width", xT).attr("stroke-linecap", "round").attr("stroke-opacity", ST).attr("pointer-events", "none").attr("transform", l).attr("data-step", t.step), c, o);
	let d = e.append("circle").attr("class", "edge-step-dot").attr("r", CT).attr("aria-hidden", "true").attr("transform", l).attr("data-step", t.step);
	u && d.attr("fill", u).attr("stroke", "none"), d.append("animateMotion").attr("id", c).attr("path", n).attr("dur", `${o}s`).attr("begin", `${a}s;${c}.end+${s}s`).attr("fill", "remove"), wE(d, c, o), nE(e, r);
}, "insertEdgeStepDot"), EE = /* @__PURE__ */ new WeakMap(), eD = /* @__PURE__ */ i((e) => {
	let t = e.querySelector(":scope > g.edge-step-badges");
	if (t) return t;
	let n = e.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "g");
	return n.setAttribute("class", "edge-step-badges"), e.appendChild(n);
}, "badgeLayer"), tD = /* @__PURE__ */ i((e) => {
	let t = e ? EE.get(e) : void 0;
	if (!e || !t) return;
	EE.delete(e);
	let n = gE(e);
	for (let { elem: e, edge: r, options: i } of t) {
		let t = e.node()?.parentElement;
		if (!t) continue;
		let a = CE(V(eD(t)), r, i, n);
		a && n.push(a);
	}
}, "placeQueuedStepBadges"), nD = /* @__PURE__ */ i((e, t, n, r, i) => {
	TE(e, t, n, r, i.color);
	let a = e.node(), o = a?.ownerSVGElement ?? a;
	o && lT(t) && t.showStepNumber && EE.set(o, [...EE.get(o) ?? [], {
		elem: e,
		edge: t,
		options: i
	}]);
}, "insertEdgeStepMarks"), rD = /* @__PURE__ */ i((e, t, n, r, i, a = !1, o) => {
	t.arrowTypeStart && oD(e, "start", t.arrowTypeStart, n, r, i, a, o), t.arrowTypeEnd && oD(e, "end", t.arrowTypeEnd, n, r, i, a, o);
}, "addEdgeMarkers"), iD = {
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
}, aD = [
	"cross",
	"point",
	"circle",
	"lollipop",
	"aggregation",
	"extension",
	"composition",
	"dependency",
	"barb"
], oD = /* @__PURE__ */ i((e, t, n, r, i, a, o = !1, s) => {
	if (!n || n === "none") return;
	let c = iD[n], u = c && aD.includes(c.type);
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
}, "addEdgeMarker"), sD = /* @__PURE__ */ i((e) => typeof e == "string" ? e : B()?.flowchart?.curve, "resolveEdgeCurveType"), cD = /* @__PURE__ */ new Map(), lD = /* @__PURE__ */ new Map(), uD = /* @__PURE__ */ i(() => {
	cD.clear(), lD.clear();
}, "clear"), dD = /* @__PURE__ */ i((e) => !!(e.label || e.startLabelLeft || e.startLabelRight || e.endLabelLeft || e.endLabelRight), "hasEdgeLabel"), fD = /* @__PURE__ */ i((e) => e ? typeof e == "string" ? e : e.reduce((e, t) => e + ";" + t, "") : "", "getLabelStyles"), pD = /* @__PURE__ */ i(async (e, t) => {
	let n = B(), r = Cn(n), { labelStyles: i } = W(t);
	t.labelStyle = i;
	let a = e.insert("g").attr("class", "edgeLabel"), o = a.insert("g").attr("class", "label").attr("data-id", t.id), s = t.labelType === "markdown", c = await v4(e, t.label, {
		style: fD(t.labelStyle),
		useHtmlLabels: r,
		addSvgBackground: !0,
		isNode: !1,
		markdown: s,
		width: void 0
	}, n);
	o.node().appendChild(c), l.info("abc82", t, t.labelType);
	let u, d, f;
	if (r) {
		let e = c.children[0], t = V(c);
		d = u = await n4.measure(() => e.getBoundingClientRect()), t.attr("width", u.width), t.attr("height", u.height);
	} else {
		let e = V(c).select("text").node();
		await n4.measure(() => {
			u = c.getBBox(), d = e && typeof e.getBBox == "function" ? e.getBBox() : u;
		});
	}
	if (o.attr("transform", nT(d, r)), cD.set(t.id, a), t.width = u.width, t.height = u.height, t.startLabelLeft) {
		let n = e.insert("g").attr("class", "edgeTerminals"), i = n.insert("g").attr("class", "inner"), a = await u8(i, t.startLabelLeft, fD(t.labelStyle) || "", !1, !1);
		f = a;
		let o = a.getBBox();
		if (r) {
			let e = a.children[0], t = V(a);
			o = e.getBoundingClientRect(), t.attr("width", o.width), t.attr("height", o.height);
		}
		i.attr("transform", nT(o, r)), lD.get(t.id) || lD.set(t.id, {}), lD.get(t.id).startLeft = n, hD(f, t.startLabelLeft, o), mD(t, "startLeft", o);
	}
	if (t.startLabelRight) {
		let n = e.insert("g").attr("class", "edgeTerminals"), i = n.insert("g").attr("class", "inner"), a = await u8(i, t.startLabelRight, fD(t.labelStyle) || "", !1, !1);
		f = a;
		let o = a.getBBox();
		if (r) {
			let e = a.children[0], t = V(a);
			o = e.getBoundingClientRect(), t.attr("width", o.width), t.attr("height", o.height);
		}
		i.attr("transform", nT(o, r)), lD.get(t.id) || lD.set(t.id, {}), lD.get(t.id).startRight = n, hD(f, t.startLabelRight, o), mD(t, "startRight", o);
	}
	if (t.endLabelLeft) {
		let n = e.insert("g").attr("class", "edgeTerminals"), i = n.insert("g").attr("class", "inner"), a = await u8(i, t.endLabelLeft, fD(t.labelStyle) || "", !1, !1);
		f = a;
		let o = a.getBBox();
		if (r) {
			let e = a.children[0], t = V(a);
			o = e.getBoundingClientRect(), t.attr("width", o.width), t.attr("height", o.height);
		}
		i.attr("transform", nT(o, r)), lD.get(t.id) || lD.set(t.id, {}), lD.get(t.id).endLeft = n, hD(f, t.endLabelLeft, o), mD(t, "endLeft", o);
	}
	if (t.endLabelRight) {
		let n = e.insert("g").attr("class", "edgeTerminals"), i = n.insert("g").attr("class", "inner"), a = await u8(i, t.endLabelRight, fD(t.labelStyle) || "", !1, !1);
		f = a;
		let o = a.getBBox();
		if (r) {
			let e = a.children[0], t = V(a);
			o = e.getBoundingClientRect(), t.attr("width", o.width), t.attr("height", o.height);
		}
		i.attr("transform", nT(o, r)), lD.get(t.id) || lD.set(t.id, {}), lD.get(t.id).endRight = n, hD(f, t.endLabelRight, o), mD(t, "endRight", o);
	}
	return c;
}, "insertEdgeLabel");
function mD(e, t, n) {
	e.terminalLabelSizes ??= {}, e.terminalLabelSizes[t] = {
		width: n.width,
		height: n.height
	};
}
i(mD, "recordTerminalLabelSize");
function hD(e, t, n) {
	Cn(B()) && e && (e.style.width = Math.max(t.length * 9, n.width) + "px", e.style.height = n.height + "px");
}
i(hD, "setTerminalWidth");
var gD = /* @__PURE__ */ i((e, t) => {
	let n = e.x, r = e.y;
	if (t?.updatedPath) {
		let i = a0.calcLabelPosition(t.updatedPath);
		if (t.originalPath) {
			let a = a0.calcLabelPosition(t.originalPath);
			n = e.x + (i.x - a.x), r = e.y + (i.y - a.y);
		} else n = i.x, r = i.y;
	}
	return {
		x: n,
		y: r
	};
}, "resolveEdgeLabelPosition"), _D = /* @__PURE__ */ i((e, t) => {
	l.debug("Moving label abc88 ", e.id, e.label, cD.get(e.id), t);
	let { subGraphTitleTotalMargin: n } = Cw(B());
	if (e.label) {
		let r = cD.get(e.id), { x: i, y: a } = gD(e, t);
		l.debug("Moving label " + e.label + " from (", e.x, ",", e.y, ") to (", i, ",", a, ") abc88"), r.attr("transform", `translate(${i}, ${a + n / 2})`);
	}
	let r = t.updatedPath ? t.updatedPath : t.originalPath;
	if (e.startLabelLeft) {
		let t = lD.get(e.id).startLeft, n = e.x, i = e.y;
		if (r) {
			let t = a0.calcTerminalLabelPosition(e.arrowTypeStart ? 10 : 0, "start_left", r);
			n = t.x, i = t.y;
		}
		t.attr("transform", `translate(${n}, ${i})`);
	}
	if (e.startLabelRight) {
		let t = lD.get(e.id).startRight, n = e.x, i = e.y;
		if (r) {
			let t = a0.calcTerminalLabelPosition(e.arrowTypeStart ? 10 : 0, "start_right", r);
			n = t.x, i = t.y;
		}
		t.attr("transform", `translate(${n}, ${i})`);
	}
	if (e.endLabelLeft) {
		let t = lD.get(e.id).endLeft, n = e.x, i = e.y;
		if (r) {
			let t = a0.calcTerminalLabelPosition(e.arrowTypeEnd ? 10 : 0, "end_left", r);
			n = t.x, i = t.y;
		}
		t.attr("transform", `translate(${n}, ${i})`);
	}
	if (e.endLabelRight) {
		let t = lD.get(e.id).endRight, n = e.x, i = e.y;
		if (r) {
			let t = a0.calcTerminalLabelPosition(e.arrowTypeEnd ? 10 : 0, "end_right", r);
			n = t.x, i = t.y;
		}
		t.attr("transform", `translate(${n}, ${i})`);
	}
}, "positionEdgeLabel"), vD = .5, yD = /* @__PURE__ */ i((e, t) => Math.abs(e.x - t.x) < vD, "sharesColumn"), bD = /* @__PURE__ */ i((e, t) => Math.abs(e.y - t.y) < vD, "sharesRow"), xD = /* @__PURE__ */ i((e, t) => yD(e, t) && bD(e, t), "coincides");
function SD(e, t, n) {
	return yD(e, t) && !bD(e, t) ? yD(n, t) : bD(e, t) && !yD(e, t) ? bD(n, t) : yD(n, t) || bD(n, t);
}
i(SD, "keepsArrivalAxis");
function CD(e, t, n) {
	return xD(e, t) ? {
		heading: t,
		from: n
	} : {
		heading: e,
		from: t
	};
}
i(CD, "arrivalSegment");
function wD({ heading: e, from: t }, n, r) {
	return (e.x - t.x) * (r.x - n.x) + (e.y - t.y) * (r.y - n.y) < 0;
}
i(wD, "runsAgainstHeading");
function TD({ heading: e, from: t }, n, r) {
	return bD(e, t) && !yD(e, t) ? {
		x: r.x,
		y: n.y
	} : yD(e, t) && !bD(e, t) ? {
		x: n.x,
		y: r.y
	} : r;
}
i(TD, "snapToArrivalAxis");
function ED(e, t, n, r) {
	if ((yD(e, t) || bD(e, t)) && !SD(e, t, r)) return e;
	let i = CD(e, t, n);
	return wD(i, t, r) ? t : TD(i, t, r);
}
i(ED, "dockFinalPoint");
function eO(e) {
	let t = Object.hasOwn(rT, e) ? rT[e] : 0;
	return Number.isFinite(t) ? t : 0;
}
i(eO, "markerPullBack");
function tO({ originalLast: e, lastInner: t, newLast: n, minLength: r }) {
	let i = !xD(e, t), a = Math.hypot(n.x - t.x, n.y - t.y);
	return a >= Math.max(vD, r) ? n : i && a >= vD ? e : void 0;
}
i(tO, "finalDockPoint");
var nO = /* @__PURE__ */ i((e, t) => {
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
}, "orthogonalizeToLabelClippedPoints"), rO = /* @__PURE__ */ i((e, t) => {
	let n = e.x, r = e.y, i = Math.abs(t.x - n), a = Math.abs(t.y - r), o = e.width / 2, s = e.height / 2;
	return i >= o || a >= s;
}, "outsideNode"), iO = /* @__PURE__ */ i((e, t, n) => {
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
}, "intersection"), aO = /* @__PURE__ */ i((e, t) => {
	l.warn("abc88 cutPathAtIntersect", e, t);
	let n = [], r = e[0], i = !1;
	return e.forEach((e) => {
		if (l.info("abc88 checking point", e, t), !rO(t, e) && !i) {
			let a = iO(t, r, e);
			l.debug("abc88 inside", e, r, a), l.debug("abc88 intersection", a, t);
			let o = !1;
			n.forEach((e) => {
				o ||= e.x === a.x && e.y === a.y;
			}), n.some((e) => e.x === a.x && e.y === a.y) ? l.warn("abc88 no intersect", a, n) : n.push(a), i = !0;
		} else l.warn("abc88 outside", e, r), r = e, i || n.push(e);
	}), l.debug("returning points", n), n;
}, "cutPathAtIntersect");
function oO(e) {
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
i(oO, "extractCornerPoints");
var sO = /* @__PURE__ */ i(function(e, t, n) {
	let r = t.x - e.x, i = t.y - e.y, a = n / Math.sqrt(r * r + i * i);
	return {
		x: t.x - a * r,
		y: t.y - a * i
	};
}, "findAdjacentPoint"), cO = /* @__PURE__ */ i(function(e) {
	let { cornerPointPositions: t } = oO(e), n = [];
	for (let r = 0; r < e.length; r++) if (t.includes(r)) {
		let t = e[r - 1], i = e[r + 1], a = e[r], o = sO(t, a, 5), s = sO(i, a, 5), c = s.x - o.x, u = s.y - o.y;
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
}, "fixCorners"), lO = /* @__PURE__ */ i((e, t, n) => {
	let r = e - t - n, i = Math.floor(r / 4);
	return `0 ${t} ${Array(Number.isFinite(i) ? Math.max(0, i) : 0).fill("2 2").join(" ")} ${n}`;
}, "generateDashArray"), uO = /* @__PURE__ */ i(function(e, t, n, r, i, a, o, s = !1, c = void 0) {
	if (!o) throw Error(`insertEdge: missing diagramId for edge "${t.id}" — edge IDs require a diagram prefix for uniqueness`);
	let { handDrawnSeed: u, layout: d } = B(), f = c ?? d, p = t.points, m = !1, h = i;
	var g = a;
	let _ = [];
	for (let e in t.cssCompiledStyles) w4(e) || _.push(t.cssCompiledStyles[e]);
	if (f === "swimlane") {
		if (!s && g.intersect && h.intersect && Array.isArray(p) && p.length >= 2) {
			if (p.length === 2) {
				let [e, t] = p;
				p = yD(e, t) || bD(e, t) ? [h.intersect(e), g.intersect(t)] : [h.intersect(t), g.intersect(e)];
			} else {
				let e = p.slice(1, -1), n = e[0], r = e[e.length - 1], i = h.intersect(n), a = p[p.length - 1], o = g.intersect(r), s = tO({
					originalLast: a,
					lastInner: r,
					newLast: ED(a, r, e.at(-2) ?? p[0], o),
					minLength: eO(t.arrowTypeEnd)
				}), c = Math.abs(i.x - n.x) < vD && Math.abs(i.y - n.y) < vD ? [] : [i], l = s ? [s] : [];
				p = [
					...c,
					...e,
					...l
				];
			}
		}
		p = nO(t, p);
	} else g.intersect && h.intersect && !s && ((p = p.slice(1, t.points.length - 1)).unshift(h.intersect(p[0])), p.push(g.intersect(p[p.length - 1])));
	let v = btoa(JSON.stringify(p));
	t.toCluster && (l.info("to cluster abc88", n.get(t.toCluster)), p = aO(t.points, n.get(t.toCluster).node), m = !0), t.fromCluster && (l.debug("from cluster abc88", n.get(t.fromCluster), JSON.stringify(p, null, 2)), p = aO(p.reverse(), n.get(t.fromCluster).node).reverse(), m = !0);
	let y = p.filter((e) => !Number.isNaN(e.y)), b = sD(t.curve);
	b !== "rounded" && (y = cO(y));
	let x = tp;
	switch (b) {
		case "linear":
			x = tp;
			break;
		case "basis":
			x = dp;
			break;
		case "cardinal":
			x = vp;
			break;
		case "bumpX":
			x = op;
			break;
		case "bumpY":
			x = sp;
			break;
		case "catmullRom":
			x = Tp;
			break;
		case "monotoneX":
			x = dm;
			break;
		case "monotoneY":
			x = fm;
			break;
		case "natural":
			x = hm;
			break;
		case "step":
			x = _m;
			break;
		case "stepAfter":
			x = ym;
			break;
		case "stepBefore":
			x = vm;
			break;
		case "rounded":
			x = tp;
			break;
		default: x = dp;
	}
	let { x: S, y: C } = oT(t), w = ip().x(S).y(C).curve(x), T;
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
	let E, D = b === "rounded" ? dO(pO(y, t), 5) : w(y), O = Array.isArray(t.style) ? t.style : [t.style], k = O.find((e) => e?.startsWith("stroke:")), A = "";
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
		let a = E.node(), s = typeof a.getTotalLength == "function" ? a.getTotalLength() : 0, c = iT[t.arrowTypeStart] || 0, l = iT[t.arrowTypeEnd] || 0;
		if (t.look === "neo" && !j) {
			let e = `stroke-dasharray: ${t.pattern === "dotted" || t.pattern === "dashed" ? lO(s, c, l) : `0 ${c} ${s - c - l} ${l}`}; stroke-dashoffset: 0;`;
			E.attr("style", e + E.attr("style"));
		}
	}
	if (E.attr("data-edge", !0), E.attr("data-et", "edge"), E.attr("data-id", t.id), E.attr("data-points", v), E.attr("data-look", l0(t.look)), t.step !== void 0) {
		let { themeVariables: n } = B(), r = k ?? n?.lineColor;
		nD(e, t, D, o, {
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
	rD(E, t, M, o, r, ee, k);
	let N = Math.floor(p.length / 2), P = p[N];
	a0.isLabelCoordinateInPath(P, E.attr("d")) || (m = !0);
	let F = {};
	return m && (F.updatedPath = p), F.originalPath = t.points, F;
}, "insertEdge");
function dO(e, t) {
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
i(dO, "generateRoundedPath");
function fO(e, t) {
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
i(fO, "calculateDeltaAndAngle");
function pO(e, t) {
	let n = e.map((e) => ({ ...e }));
	if (e.length >= 2 && rT[t.arrowTypeStart]) {
		let r = rT[t.arrowTypeStart], i = e[0], { angle: a } = fO(i, e[1]), o = r * Math.cos(a), s = r * Math.sin(a);
		n[0].x = i.x + o, n[0].y = i.y + s;
	}
	let r = e.length;
	if (r >= 2 && rT[t.arrowTypeEnd]) {
		let i = rT[t.arrowTypeEnd], a = e[r - 1], { angle: o } = fO(e[r - 2], a), s = i * Math.cos(o), c = i * Math.sin(o);
		n[r - 1].x = a.x - s, n[r - 1].y = a.y - c;
	}
	return n;
}
i(pO, "applyMarkerOffsetsToPoints");
var mO = /* @__PURE__ */ i((e, t, n, r) => {
	t.forEach((t) => {
		hO[t](e, n, r);
	});
}, "insertMarkers"), hO = {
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
}, gO = mO, _O = /* @__PURE__ */ i(async (e, t, { variant: n = "swimlane" } = {}) => {
	let r = n === "pool", i = r ? "pool swimlane" : "swimlane", a = r ? "pool-label swimlane-label" : "swimlane-label", o = r ? "pool-title swimlane-title" : "swimlane-title", s = r ? "pool-body swimlane-body" : "swimlane-body", c = B(), { theme: u, themeVariables: d, handDrawnSeed: f } = c, { clusterBkg: p, clusterBorder: m, borderColorArray: h } = d, g = m, { labelStyles: _, nodeStyles: v, borderStyles: y, backgroundStyles: b } = W(t), x = e.insert("g").attr("class", "cluster " + i + " " + (t.cssClasses || "")).attr("id", t.domId ?? t.id).attr("data-id", t.id).attr("data-et", "cluster").attr("data-look", t.look);
	c3(x, t.colorIndex, u, h);
	let S = Et(c.flowchart.htmlLabels), C = t.direction === "LR", w = x.insert("g").attr("class", "cluster-label " + a), T = await v4(w, t.label, {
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
		return Tb(t, e);
	}, {
		cluster: x,
		labelBBox: E
	};
}, "swimlane"), vO = /* @__PURE__ */ i(async (e, t) => {
	l.info("Creating subgraph rect for ", t.id, t);
	let n = B(), { theme: r, themeVariables: i, handDrawnSeed: a } = n, { clusterBkg: o, clusterBorder: s, borderColorArray: c } = i, { labelStyles: u, nodeStyles: d, borderStyles: f, backgroundStyles: p } = W(t), m = e.insert("g").attr("class", "cluster " + t.cssClasses).attr("id", t.domId).attr("data-look", t.look);
	c3(m, t.colorIndex, r, c);
	let h = Cn(n), g = m.insert("g").attr("class", "cluster-label "), _;
	_ = t.labelType === "markdown" ? await v4(g, t.label, {
		style: t.labelStyle,
		useHtmlLabels: h,
		isNode: !0,
		width: t.width
	}) : await u8(g, t.label, t.labelStyle || "", !1, !0);
	let v = _.getBBox();
	if (Cn(n)) {
		let e = _.children[0], t = V(_);
		v = e.getBoundingClientRect(), t.attr("width", v.width), t.attr("height", v.height);
	}
	let y = t.width <= v.width + t.padding ? v.width + t.padding : t.width;
	t.diff = t.width <= v.width + t.padding ? (y - t.width) / 2 - t.padding : -t.padding;
	let b = t.height, x = t.x - y / 2, S = t.y - b / 2, C;
	if (l.trace("Data ", t, JSON.stringify(t)), t.look === "handDrawn") {
		let e = q.svg(m), n = G(t, {
			roughness: .7,
			fill: o,
			stroke: s,
			fillWeight: 3,
			seed: a
		}), r = e.path(l8(x, S, y, b, 0), n);
		(C = m.insert(() => (l.debug("Rough node insert CXC", r), r), ":first-child")).select("path:nth-child(2)").attr("style", f.join(";")), C.select("path").attr("style", p.join(";").replace("fill", "stroke"));
	} else (C = m.insert("rect", ":first-child")).attr("style", d).attr("rx", t.rx).attr("ry", t.ry).attr("x", x).attr("y", S).attr("width", y).attr("height", b);
	let { subGraphTitleTopMargin: w } = Cw(n);
	if (g.attr("transform", `translate(${t.x - v.width / 2}, ${t.y - t.height / 2 + w})`), u) {
		let e = g.select("span");
		e && e.attr("style", u);
	}
	let T = C.node().getBBox();
	return t.offsetX = 0, t.width = T.width, t.height = T.height, t.offsetY = v.height - t.padding / 2, t.intersect = function(e) {
		return Tb(t, e);
	}, {
		cluster: m,
		labelBBox: v
	};
}, "rect"), yO = /* @__PURE__ */ i((e, t) => {
	let n = e.insert("g").attr("class", "note-cluster").attr("id", t.domId), r = n.insert("rect", ":first-child"), i = 0 * t.padding, a = i / 2;
	r.attr("rx", t.rx).attr("ry", t.ry).attr("x", t.x - t.width / 2 - a).attr("y", t.y - t.height / 2 - a).attr("width", t.width + i).attr("height", t.height + i).attr("fill", "none");
	let o = r.node().getBBox();
	return t.width = o.width, t.height = o.height, t.intersect = function(e) {
		return Tb(t, e);
	}, {
		cluster: n,
		labelBBox: {
			width: 0,
			height: 0
		}
	};
}, "noteGroup"), bO = /* @__PURE__ */ i(async (e, t) => {
	let n = B(), { theme: r, themeVariables: i, handDrawnSeed: a } = n, { altBackground: o, borderColorArray: s, compositeBackground: c, compositeTitleBackground: l, nodeBorder: u } = i, d = e.insert("g").attr("class", t.cssClasses).attr("id", t.domId).attr("data-id", t.id).attr("data-look", t.look);
	c3(d, t.colorIndex, r, s);
	let f = d.insert("g", ":first-child"), p = d.insert("g").attr("class", "cluster-label"), m = d.append("rect"), h = await u8(p, t.label, t.labelStyle, void 0, !0), g = h.getBBox();
	if (Cn(n)) {
		let e = h.children[0], t = V(h);
		g = e.getBoundingClientRect(), t.attr("width", g.width), t.attr("height", g.height);
	}
	let _ = 0 * t.padding, v = _ / 2, y = (t.width <= g.width + t.padding ? g.width + t.padding : t.width) + _;
	t.diff = t.width <= g.width + t.padding ? (y - t.width) / 2 - t.padding : -t.padding;
	let b = t.height + _, x = t.height + _ - g.height - 6, S = t.x - y / 2, C = t.y - b / 2;
	t.width = y;
	let w = t.y - t.height / 2 - v + g.height + 2, T;
	if (t.look === "handDrawn") {
		let e = t.cssClasses.includes("statediagram-cluster-alt"), n = q.svg(d), r = t.rx || t.ry ? n.path(l8(S, C, y, b, 10), {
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
	} else (T = f.insert("rect", ":first-child")).attr("class", "outer").attr("x", S).attr("y", C).attr("width", y).attr("height", b).attr("data-look", t.look), m.attr("class", "inner").attr("x", S).attr("y", w).attr("width", y).attr("height", x);
	return p.attr("transform", `translate(${t.x - g.width / 2}, ${C + 1 - (Cn(n) ? 0 : 3)})`), t.height = T.node().getBBox().height, t.offsetX = 0, t.offsetY = g.height - t.padding / 2, t.labelBBox = g, t.intersect = function(e) {
		return Tb(t, e);
	}, {
		cluster: d,
		labelBBox: g
	};
}, "roundedWithTitle"), xO = /* @__PURE__ */ i(async (e, t) => {
	l.info("Creating subgraph rect for ", t.id, t);
	let n = B(), { themeVariables: r, handDrawnSeed: i } = n, { clusterBkg: a, clusterBorder: o } = r, { labelStyles: s, nodeStyles: c, borderStyles: u, backgroundStyles: d } = W(t), f = e.insert("g").attr("class", "cluster " + t.cssClasses).attr("id", t.domId).attr("data-look", t.look), p = Cn(n), m = f.insert("g").attr("class", "cluster-label "), h = await v4(m, t.label, {
		style: t.labelStyle,
		useHtmlLabels: p,
		isNode: !0,
		width: t.width
	}), g = h.getBBox();
	if (Cn(n)) {
		let e = h.children[0], t = V(h);
		g = e.getBoundingClientRect(), t.attr("width", g.width), t.attr("height", g.height);
	}
	let _ = t.width <= g.width + t.padding ? g.width + t.padding : t.width;
	t.diff = t.width <= g.width + t.padding ? (_ - t.width) / 2 - t.padding : -t.padding;
	let v = t.height, y = t.x - _ / 2, b = t.y - v / 2, x;
	if (l.trace("Data ", t, JSON.stringify(t)), t.look === "handDrawn") {
		let e = q.svg(f), n = G(t, {
			roughness: .7,
			fill: a,
			stroke: o,
			fillWeight: 4,
			seed: i
		}), r = e.path(l8(y, b, _, v, t.rx), n);
		(x = f.insert(() => (l.debug("Rough node insert CXC", r), r), ":first-child")).select("path:nth-child(2)").attr("style", u.join(";")), x.select("path").attr("style", d.join(";").replace("fill", "stroke"));
	} else (x = f.insert("rect", ":first-child")).attr("style", c).attr("rx", t.rx).attr("ry", t.ry).attr("x", y).attr("y", b).attr("width", _).attr("height", v);
	let { subGraphTitleTopMargin: S } = Cw(n);
	if (m.attr("transform", `translate(${t.x - g.width / 2}, ${t.y - t.height / 2 + S})`), s) {
		let e = m.select("span");
		e && e.attr("style", s);
	}
	let C = x.node().getBBox();
	return t.offsetX = 0, t.width = C.width, t.height = C.height, t.offsetY = g.height - t.padding / 2, t.intersect = function(e) {
		return Tb(t, e);
	}, {
		cluster: f,
		labelBBox: g
	};
}, "kanbanSection"), SO = /* @__PURE__ */ i((e, t) => {
	let { theme: n, themeVariables: r, handDrawnSeed: i } = B(), { altBackground: a, nodeBorder: o, borderColorArray: s } = r, c = e.insert("g").attr("class", t.cssClasses).attr("id", t.domId).attr("data-look", t.look);
	c3(c, t.colorIndex, n, s);
	let l = c.insert("g", ":first-child"), u = 0 * t.padding, d = t.width + u;
	t.diff = -t.padding;
	let f = t.height + u, p = t.x - d / 2, m = t.y - f / 2, h;
	if (t.width = d, t.look === "handDrawn") {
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
		return Tb(t, e);
	}, {
		cluster: c,
		labelBBox: {}
	};
}, "divider"), CO = /* @__PURE__ */ i(async (e, t, n) => {
	l.info(`Creating ${n.cssClass} for `, t.id, t);
	let r = B(), { theme: i, themeVariables: a, handDrawnSeed: o } = r, { borderColorArray: s } = a, { labelStyles: c, borderStyles: u } = W(t), d = e.insert("g").attr("class", "cluster " + n.cssClass + " " + t.cssClasses).attr("id", t.domId ?? t.id).attr("data-look", t.look);
	c3(d, t.colorIndex, i, s);
	let f = Cn(r), p = d.insert("g").attr("class", "cluster-label"), m = {
		width: 0,
		height: 0
	}, h = t.label?.trim();
	if (h) {
		let e;
		if (e = t.labelType === "markdown" ? await v4(p, t.label, {
			style: t.labelStyle,
			useHtmlLabels: f,
			isNode: !0,
			width: t.width
		}) : await u8(p, t.label, t.labelStyle || "", !1, !0), m = e.getBBox(), f) {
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
		}), i = e.path(l8(v, y, g, _, n.rx), r);
		(b = d.insert(() => i, ":first-child")).select("path:nth-child(2)").attr("style", u.join(";"));
	} else (b = d.insert("rect", ":first-child")).attr("rx", n.rx).attr("ry", n.rx).attr("x", v).attr("y", y).attr("width", g).attr("height", _).attr("fill", n.fill).attr("stroke", n.stroke).attr("stroke-width", n.strokeWidth + "px"), n.strokeDash && b.attr("stroke-dasharray", n.strokeDash.join(", "));
	if (h) {
		let { subGraphTitleTopMargin: e } = Cw(r);
		if (p.attr("transform", `translate(${t.x - m.width / 2}, ${t.y - t.height / 2 + e})`), c) {
			let e = p.select("span");
			e && e.attr("style", c);
		}
	}
	let x = b.node().getBBox();
	return t.offsetX = 0, t.width = x.width, t.height = x.height, t.offsetY = m.height - t.padding / 2, t.intersect = function(e) {
		return Tb(t, e);
	}, {
		cluster: d,
		labelBBox: m
	};
}, "createContainerGroup"), wO = /* @__PURE__ */ i(async (e, t) => {
	let { themeVariables: n } = B();
	return CO(e, t, {
		cssClass: "flow-cluster",
		rx: 10,
		fill: "none",
		stroke: n.flowContainerStroke || n.secondaryBorderColor,
		strokeWidth: .75,
		roughness: .7
	});
}, "flowGroup"), TO = /* @__PURE__ */ i((e, t) => {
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
}, "getUsecaseSystemBoundaryGeometry"), EO = {
	rect: vO,
	squareRect: vO,
	roundedWithTitle: bO,
	noteGroup: yO,
	divider: SO,
	kanbanSection: xO,
	flowGroup: wO,
	usecaseSystemBoundary: /* @__PURE__ */ i(async (e, t) => {
		l.info("Creating usecase system boundary for ", t.id, t);
		let n = B(), { theme: r, themeVariables: i, handDrawnSeed: a } = n, { clusterBkg: o, clusterBorder: s, borderColorArray: c } = i, { labelStyles: u, nodeStyles: d } = W(t), { stylesMap: f } = S4(t), p = t.boundaryType || "rect", m = e.insert("g").attr("class", `cluster usecase-system-boundary usecase-system-boundary-${p} ${t.cssClasses}`).attr("id", typeof t.domId == "string" ? t.domId : t.id).attr("data-boundary-type", p).attr("data-look", t.look);
		c3(m, t.colorIndex, r, c);
		let h = Cn(n), g = m.insert("g").attr("class", "cluster-label system-boundary-title"), _ = await v4(g, t.label, {
			style: u,
			useHtmlLabels: h,
			isNode: !0
		}), v = _.getBBox();
		if (h) {
			let e = _.children[0], t = V(_);
			v = e.getBoundingClientRect(), t.attr("width", v.width), t.attr("height", v.height);
		}
		let { width: y, height: b, x, y: S, bodyY: C, bodyHeight: w, tabHeight: T, tabWidth: E } = TO(t, v);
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
		let { subGraphTitleTopMargin: O } = Cw(n);
		return p === "package" ? g.attr("transform", `translate(${x + (E - v.width) / 2}, ${S + (T - v.height) / 2})`) : g.attr("transform", `translate(${t.x - v.width / 2}, ${S + O})`), u && (g.attr("style", u), g.select("span").attr("style", u)), t.offsetX = 0, t.width = y, t.height = b, t.offsetY = v.height - t.padding / 2, t.labelBBox = v, t.intersect = function(e) {
			return Tb(t, e);
		}, {
			cluster: m,
			labelBBox: v
		};
	}, "usecaseSystemBoundary"),
	swimlane: _O,
	pool: /* @__PURE__ */ i((e, t) => _O(e, t, { variant: "pool" }), "pool")
}, ek = /* @__PURE__ */ new Set(["noteGroup", "divider"]), tk = /* @__PURE__ */ i((e) => !ek.has(e ?? "rect"), "clusterPaintsTitle"), nk = /* @__PURE__ */ new Map(), rk = /* @__PURE__ */ i(async (e, t) => {
	let n = await EO[t.shape || "rect"](e, t);
	return nk.set(t.id, n), n;
}, "insertCluster"), ik = /* @__PURE__ */ i(() => {
	nk = /* @__PURE__ */ new Map();
}, "clear"), ak = {
	common: Cr,
	getConfig: z,
	insertCluster: rk,
	insertEdge: uO,
	insertEdgeLabel: pD,
	insertMarkers: gO,
	insertNode: Tw,
	interpolateToCurve: n1,
	labelHelper: J,
	log: l,
	positionEdgeLabel: _D
}, ok = [
	"elk.stress",
	"elk.force",
	"elk.mrtree",
	"elk.sporeOverlap",
	"elk.box",
	"elk.rectpacking"
], sk = /* @__PURE__ */ Object.create(null), ck = /* @__PURE__ */ i((e) => {
	for (let t of e) sk[t.name] = t;
}, "registerLayoutLoaders"), lk = /* @__PURE__ */ i(() => {
	let e = /* @__PURE__ */ i(async () => await import("./elk-XV6XMXQE-DVnlmdQ7.js"), "loader");
	return [{
		name: "elk",
		loader: e,
		algorithm: "elk.layered"
	}, ...ok.map((t) => ({
		name: t,
		loader: e,
		algorithm: t
	}))];
}, "elkLayoutLoaders");
(/* @__PURE__ */ i(() => {
	ck([
		{
			name: "dagre",
			loader: /* @__PURE__ */ i(async () => await import("./dagre-SPEB5RXH-hd3Ugk8X.js"), "loader")
		},
		{
			name: "swimlane",
			loader: /* @__PURE__ */ i(async () => await import("./swimlanes-UMQ2AFYF-BIY83ERT.js"), "loader")
		},
		{
			name: "cose-bilkent",
			loader: /* @__PURE__ */ i(async () => await import("./cose-bilkent-JH36ORCC-DZAZDFnP.js"), "loader")
		},
		...lk()
	]);
}, "registerDefaultLayoutLoaders"))();
var uk = /* @__PURE__ */ i(async (e, t) => {
	if (!Object.hasOwn(sk, e.layoutAlgorithm)) throw Error(`Unknown layout algorithm: ${e.layoutAlgorithm}`);
	if (e.diagramId) for (let t of e.nodes) {
		let n = t.domId || t.id;
		t.domId = `${e.diagramId}-${n}`;
	}
	let n = sk[e.layoutAlgorithm], r = await n.loader();
	y4(t, e.config);
	let i = await r.render(e, t, ak, { algorithm: n.algorithm });
	return tD(t.node()), i;
}, "render"), dk = "dagre", fk = /* @__PURE__ */ i((e = "", { fallback: t = dk } = {}) => {
	if (Object.hasOwn(sk, e)) return e;
	for (let n of [t, dk]) if (Object.hasOwn(sk, n)) return l.warn(`Layout algorithm ${e} is not registered. Using ${n} as fallback.`), n;
	throw Error(`Neither layout algorithm ${e}, ${t}, nor ${dk} is registered.`);
}, "getRegisteredLayoutAlgorithm");
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-HPSUCWAI.mjs
function pk(e) {
	return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
i(pk, "getDefaultExportFromCjs");
var mk = {}, hk = {}, gk = {}, _k;
function vk() {
	if (_k) return gk;
	_k = 1;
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
	return i(o, "isNegativeZero"), gk.isNothing = e, gk.isObject = t, gk.toArray = n, gk.repeat = a, gk.isNegativeZero = o, gk.extend = r, gk;
}
i(vk, "requireCommon");
var yk, bk;
function xk() {
	if (bk) return yk;
	bk = 1;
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
	}, "toString"), yk = t;
}
i(xk, "requireException");
var Sk, Ck;
function wk() {
	if (Ck) return Sk;
	Ck = 1;
	let e = vk();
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
	return i(r, "makeSnippet"), Sk = r;
}
i(wk, "requireSnippet");
var Tk, Ek;
function eA() {
	if (Ek) return Tk;
	Ek = 1;
	let e = xk(), t = [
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
	return i(a, "Type2"), Tk = a;
}
i(eA, "requireType");
var tA, nA;
function rA() {
	if (nA) return tA;
	nA = 1;
	let e = xk(), t = eA();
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
	}, "extend"), tA = a;
}
i(rA, "requireSchema");
var iA, aA;
function oA() {
	return aA ? iA : (aA = 1, iA = new (eA())("tag:yaml.org,2002:str", {
		kind: "scalar",
		construct: /* @__PURE__ */ i(function(e) {
			return e === null ? "" : e;
		}, "construct")
	}));
}
i(oA, "requireStr");
var sA, cA;
function lA() {
	return cA ? sA : (cA = 1, sA = new (eA())("tag:yaml.org,2002:seq", {
		kind: "sequence",
		construct: /* @__PURE__ */ i(function(e) {
			return e === null ? [] : e;
		}, "construct")
	}));
}
i(lA, "requireSeq");
var uA, dA;
function fA() {
	return dA ? uA : (dA = 1, uA = new (eA())("tag:yaml.org,2002:map", {
		kind: "mapping",
		construct: /* @__PURE__ */ i(function(e) {
			return e === null ? {} : e;
		}, "construct")
	}));
}
i(fA, "requireMap");
var pA, mA;
function hA() {
	return mA ? pA : (mA = 1, pA = new (rA())({ explicit: [
		oA(),
		lA(),
		fA()
	] }));
}
i(hA, "requireFailsafe");
var gA, _A;
function vA() {
	if (_A) return gA;
	_A = 1;
	let e = eA();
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
	return i(r, "isNull"), gA = new e("tag:yaml.org,2002:null", {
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
	});
}
i(vA, "require_null");
var yA, bA;
function xA() {
	if (bA) return yA;
	bA = 1;
	let e = eA();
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
	return i(r, "isBoolean"), yA = new e("tag:yaml.org,2002:bool", {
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
	});
}
i(xA, "requireBool");
var SA, CA;
function wA() {
	if (CA) return SA;
	CA = 1;
	let e = vk(), t = eA();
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
			if ((c = e[++i]) === "b") {
				for (i++; i < t; i++) {
					if ((c = e[i]) !== "0" && c !== "1") return !1;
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
	return i(l, "isInteger"), SA = new t("tag:yaml.org,2002:int", {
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
	});
}
i(wA, "requireInt");
var TA, EA;
function ej() {
	if (EA) return TA;
	EA = 1;
	let e = vk(), t = eA(), n = /* @__PURE__ */ RegExp("^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), r = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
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
	return i(l, "isFloat"), TA = new t("tag:yaml.org,2002:float", {
		kind: "scalar",
		resolve: a,
		construct: o,
		predicate: l,
		represent: c,
		defaultStyle: "lowercase"
	});
}
i(ej, "requireFloat");
var tj, nj;
function rj() {
	return nj ? tj : (nj = 1, tj = hA().extend({ implicit: [
		vA(),
		xA(),
		wA(),
		ej()
	] }));
}
i(rj, "requireJson");
var ij, aj;
function oj() {
	return aj ? ij : (aj = 1, ij = rj());
}
i(oj, "requireCore");
var sj, cj;
function lj() {
	if (cj) return sj;
	cj = 1;
	let e = eA(), t = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), n = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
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
	return i(o, "representYamlTimestamp"), sj = new e("tag:yaml.org,2002:timestamp", {
		kind: "scalar",
		resolve: r,
		construct: a,
		instanceOf: Date,
		represent: o
	});
}
i(lj, "requireTimestamp");
var uj, dj;
function fj() {
	if (dj) return uj;
	dj = 1;
	let e = eA();
	function t(e) {
		return e === "<<" || e === null;
	}
	return i(t, "resolveYamlMerge"), uj = new e("tag:yaml.org,2002:merge", {
		kind: "scalar",
		resolve: t
	});
}
i(fj, "requireMerge");
var pj, mj;
function hj() {
	if (mj) return pj;
	mj = 1;
	let e = eA();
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
	return i(a, "isBinary"), pj = new e("tag:yaml.org,2002:binary", {
		kind: "scalar",
		resolve: t,
		construct: n,
		predicate: a,
		represent: r
	});
}
i(hj, "requireBinary");
var gj, _j;
function vj() {
	if (_j) return gj;
	_j = 1;
	let e = eA(), t = Object.prototype.hasOwnProperty, n = Object.prototype.toString;
	function r(e) {
		if (e === null) return !0;
		let r = {}, i = e;
		for (let e = 0, a = i.length; e < a; e += 1) {
			let a = i[e], o = !1, s;
			if (n.call(a) !== "[object Object]") return !1;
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
	return i(a, "constructYamlOmap"), gj = new e("tag:yaml.org,2002:omap", {
		kind: "sequence",
		resolve: r,
		construct: a
	});
}
i(vj, "requireOmap");
var yj, bj;
function xj() {
	if (bj) return yj;
	bj = 1;
	let e = eA(), t = Object.prototype.toString;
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
	return i(r, "constructYamlPairs"), yj = new e("tag:yaml.org,2002:pairs", {
		kind: "sequence",
		resolve: n,
		construct: r
	});
}
i(xj, "requirePairs");
var Sj, Cj;
function wj() {
	if (Cj) return Sj;
	Cj = 1;
	let e = eA(), t = Object.prototype.hasOwnProperty;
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
	return i(r, "constructYamlSet"), Sj = new e("tag:yaml.org,2002:set", {
		kind: "mapping",
		resolve: n,
		construct: r
	});
}
i(wj, "requireSet");
var Tj, Ej;
function eM() {
	return Ej ? Tj : (Ej = 1, Tj = oj().extend({
		implicit: [lj(), fj()],
		explicit: [
			hj(),
			vj(),
			xj(),
			wj()
		]
	}));
}
i(eM, "require_default");
var tM;
function nM() {
	if (tM) return hk;
	tM = 1;
	let e = vk(), t = xk(), n = wk(), r = eM(), a = Object.prototype.hasOwnProperty, o = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, s = /[\x85\u2028\u2029]/, c = /[,\[\]{}]/, l = /^(?:!|!!|![0-9A-Za-z-]+!)$/, u = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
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
		return !!((n === 45 || n === 46) && n === e.input.charCodeAt(t + 1) && n === e.input.charCodeAt(t + 2) && (t += 3, (n = e.input.charCodeAt(t)) === 0 || m(n)));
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
			if (P(e, n, e.position, !0), (i = e.input.charCodeAt(++e.position)) === 39) n = e.position, e.position++, r = e.position;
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
			if (I(e, !0, t), (v = e.input.charCodeAt(e.position)) === l) return e.position++, e.tag = o, e.anchor = c, e.kind = f ? "mapping" : "sequence", e.result = s, !0;
			n ? v === 44 && E(e, "expected the node content, but found ','") : E(e, "missed comma between flow collection entries"), g = h = _ = null, u = d = !1, v === 63 && m(e.input.charCodeAt(e.position + 1)) && (u = d = !0, e.position++, I(e, !0, t)), r = e.line, i = e.lineStart, a = e.position, he(e, t, 1, !1, !0), g = e.tag, h = e.result, I(e, !0, t), v = e.input.charCodeAt(e.position), (d || e.line === r) && v === 58 && (u = !0, v = e.input.charCodeAt(++e.position), I(e, !0, t), he(e, t, 1, !1, !0), _ = e.result), f ? ne(e, s, p, g, h, _, r, i, a) : u ? s.push(ne(e, null, p, g, h, _, r, i, a)) : s.push(h), I(e, !0, t), (v = e.input.charCodeAt(e.position)) === 44 ? (n = !0, v = e.input.charCodeAt(++e.position)) : n = !1;
		}
		E(e, "unexpected end of the stream within a flow collection");
	}
	i(le, "readFlowCollection");
	function ue(t, n) {
		let r, i = 1, a = !1, o = !1, s = n, c = 0, l = !1, u, d = t.input.charCodeAt(t.position);
		if (d === 124) r = !1;
		else if (d === 62) r = !0;
		else return !1;
		for (t.kind = "scalar", t.result = ""; d !== 0;) if ((d = t.input.charCodeAt(++t.position)) === 43 || d === 45) i === 1 ? i = d === 43 ? 3 : 2 : E(t, "repeat of a chomping mode identifier");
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
			r ? p(d) ? (l = !0, t.result += e.repeat("\n", a ? 1 + c : c)) : l ? (l = !1, t.result += e.repeat("\n", c + 1)) : c === 0 ? a && (t.result += " ") : t.result += e.repeat("\n", c) : t.result += e.repeat("\n", a ? 1 + c : c), o = a = !0, c = 0;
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
			if ((v === 63 || v === 58) && m(y)) v === 63 ? (g && (ne(e, l, u, d, f, null, i, a, o), d = f = h = null), r = g = _ = !0) : g ? (g = !1, r = !0) : E(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, v = y;
			else {
				if (i = e.line, a = e.lineStart, o = e.position, !he(e, n, 2, !1, !0)) break;
				if (e.line === b) {
					for (v = e.input.charCodeAt(e.position); p(v);) v = e.input.charCodeAt(++e.position);
					if (v === 58) v = e.input.charCodeAt(++e.position), m(v) || E(e, "a whitespace character is expected after the key-value separator within a block mapping"), g && (ne(e, l, u, d, f, null, i, a, o), d = f = h = null), _ = !0, r = g = !1, d = e.tag, f = e.result;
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
		e.tag !== null && E(e, "duplication of a tag property"), (o = e.input.charCodeAt(++e.position)) === 60 ? (t = !0, o = e.input.charCodeAt(++e.position)) : o === 33 ? (n = !0, r = "!!", o = e.input.charCodeAt(++e.position)) : r = "!";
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
			for (let t = 0, n = e.implicitTypes.length; t < n; t += 1) if ((f = e.implicitTypes[t]).resolve(e.result)) {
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
	return i(ye, "load2"), hk.loadAll = ve, hk.load = ye, hk;
}
i(nM, "requireLoader");
var rM = {}, iM;
function aM() {
	if (iM) return rM;
	iM = 1;
	let e = vk(), t = xk(), n = eM(), r = Object.prototype.toString, a = Object.prototype.hasOwnProperty, o = 65279, s = {};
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
		return n >= 55296 && n <= 56319 && t + 1 < e.length && (r = e.charCodeAt(t + 1)) >= 56320 && r <= 57343 ? (n - 55296) * 1024 + r - 56320 + 65536 : n;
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
				if ((l = S(e, c)) === 10) d = !0, p && (f ||= c - m - 1 > r && e[m + 1] !== " ", m = c);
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
		for (; r = n.exec(e);) (s = r.index) - i > t && (a = o > i ? o : s, c += "\n" + e.slice(i, a), i = a + 1), o = s;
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
	return i(re, "dump2"), rM.dump = re, rM;
}
i(aM, "requireDumper");
var oM;
function sM() {
	if (oM) return mk;
	oM = 1;
	let e = nM(), t = aM();
	function n(e, t) {
		return function() {
			throw Error("Function yaml." + e + " is removed in js-yaml 4. Use yaml." + t + " instead, which is now safe by default.");
		};
	}
	return i(n, "renamed"), mk.Type = eA(), mk.Schema = rA(), mk.FAILSAFE_SCHEMA = hA(), mk.JSON_SCHEMA = rj(), mk.CORE_SCHEMA = oj(), mk.DEFAULT_SCHEMA = eM(), mk.load = e.load, mk.loadAll = e.loadAll, mk.dump = t.dump, mk.YAMLException = xk(), mk.types = {
		binary: hj(),
		float: ej(),
		map: fA(),
		null: vA(),
		pairs: xj(),
		set: wj(),
		timestamp: lj(),
		bool: xA(),
		int: wA(),
		merge: fj(),
		omap: vj(),
		seq: lA(),
		str: oA()
	}, mk.safeLoad = n("safeLoad", "load"), mk.safeLoadAll = n("safeLoadAll", "loadAll"), mk.safeDump = n("safeDump", "dump"), mk;
}
i(sM, "requireJsYaml");
var { Type: cM, Schema: lM, FAILSAFE_SCHEMA: uM, JSON_SCHEMA: dM, CORE_SCHEMA: fM, DEFAULT_SCHEMA: pM, load: mM, loadAll: hM, dump: gM, YAMLException: _M, types: vM, safeLoad: yM, safeLoadAll: bM, safeDump: xM } = /* @__PURE__ */ pk(sM()), SM = "comm", CM = "rule", wM = "decl", TM = "@import", EM = "@namespace", eN = "@keyframes", tN = "@layer", nN = Math.abs, rN = String.fromCharCode;
function iN(e) {
	return e.trim();
}
function aN(e, t, n) {
	return e.replace(t, n);
}
function oN(e, t) {
	return e.charCodeAt(t) | 0;
}
function sN(e, t, n) {
	return e.slice(t, n);
}
function cN(e) {
	return e.length;
}
function lN(e) {
	return e.length;
}
function uN(e, t) {
	return t.push(e), e;
}
// node_modules/.pnpm/stylis@4.4.0/node_modules/stylis/src/Tokenizer.js
var dN = 1, fN = 1, pN = 0, mN = 0, hN = 0, gN = "";
function _N(e, t, n, r, i, a, o, s) {
	return {
		value: e,
		root: t,
		parent: n,
		type: r,
		props: i,
		children: a,
		line: dN,
		column: fN,
		length: o,
		return: "",
		siblings: s
	};
}
function vN() {
	return hN = mN > 0 ? oN(gN, --mN) : 0, fN--, hN === 10 && (fN = 1, dN--), hN;
}
function yN() {
	return hN = mN < pN ? oN(gN, mN++) : 0, fN++, hN === 10 && (fN = 1, dN++), hN;
}
function bN() {
	return oN(gN, mN);
}
function xN() {
	return mN;
}
function SN(e, t) {
	return sN(gN, e, t);
}
function CN(e) {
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
function wN(e) {
	return iN(SN(mN - 1, eP(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function TN(e) {
	for (; (hN = bN()) && hN < 33;) yN();
	return CN(e) > 2 || CN(hN) > 3 ? "" : " ";
}
function EN(e, t) {
	for (; --t && yN() && !(hN < 48 || hN > 102 || hN > 57 && hN < 65 || hN > 70 && hN < 97););
	return SN(e, xN() + (t < 6 && bN() == 32 && yN() == 32));
}
function eP(e) {
	for (; yN();) switch (hN) {
		case e: return mN;
		case 34:
		case 39:
			e !== 34 && e !== 39 && eP(hN);
			break;
		case 40:
			e === 41 && eP(e);
			break;
		case 92: yN();
	}
	return mN;
}
function tP(e, t) {
	for (; yN() && e + hN !== 57 && (e + hN !== 84 || bN() !== 47););
	return "/*" + SN(t, mN - 1) + "*" + rN(e === 47 ? e : yN());
}
function nP(e) {
	for (; !CN(bN());) yN();
	return SN(e, mN);
}
function rP(e, t, n, r, i, a, o, s, c) {
	for (var l = 0, u = 0, d = o, f = 0, p = 0, m = 0, h = 1, g = 1, _ = 1, v = 0, y = 0, b = "", x = i, S = a, C = r, w = b; g;) switch (m = y, y = yN()) {
		case 40:
			m != 108 && oN(w, d - 1) == 58 ? (v++, w += "(") : w += wN(y);
			break;
		case 41:
			v--, w += ")";
			break;
		case 34:
		case 39:
		case 91:
			w += wN(y);
			break;
		case 9:
		case 10:
		case 13:
		case 32:
			if (v > 0) {
				w += rN(y);
				break;
			}
			w += TN(m);
			break;
		case 92:
			w += EN(xN() - 1, 7);
			continue;
		case 47:
			switch (bN()) {
				case 42:
				case 47:
					uN(aP(tP(yN(), xN()), t, n, c), c), (CN(m || 1) == 5 || CN(bN() || 1) == 5) && cN(w) && sN(w, -1, void 0) !== " " && (w += " ");
					break;
				default: w += "/";
			}
			break;
		case 123 * h: s[l++] = cN(w) * _;
		case 125 * h:
		case 59:
		case 0:
			if (v > 0 && y) {
				w += rN(y);
				break;
			}
			switch (y) {
				case 0:
				case 125: g = 0;
				case 59 + u:
					_ == -1 && (w = aN(w, /\f/g, "")), p > 0 && (cN(w) - d || h === 0) && uN(p > 32 ? oP(w + ";", r, n, d - 1, c) : oP(aN(w, " ", "") + ";", r, n, d - 2, c), c);
					break;
				case 59: w += ";";
				default: if (uN(C = iP(w, t, n, l, u, i, s, b, x = [], S = [], d, a), a), y === 123) {
					if (u === 0) rP(w, t, C, C, x, a, d, s, S);
					else {
						switch (f) {
							case 99: if (oN(w, 3) === 110) break;
							case 108: if (oN(w, 2) === 97) break;
							default: u = 0;
							case 100:
							case 109:
							case 115:
						}
						u ? rP(e, C, C, r && uN(iP(e, C, C, 0, 0, i, s, b, i, x = [], d, S), S), i, S, d, s, r ? x : S) : rP(w, C, C, C, [""], S, 0, s, S);
					}
				}
			}
			l = u = p = 0, h = _ = 1, b = w = "", d = o;
			break;
		case 58: d = 1 + cN(w), p = m;
		default:
			if (h < 1) {
				if (y == 123) --h;
				else if (y == 125 && h++ == 0 && vN() == 125) continue;
			}
			switch (w += rN(y), y * h) {
				case 38:
					_ = u > 0 ? 1 : (w += "\f", -1);
					break;
				case 44:
					if (v > 0) break;
					s[l++] = (cN(w) - 1) * _, _ = 1;
					break;
				case 64:
					bN() === 45 && (w += wN(yN())), f = bN(), u = d = cN(b = w += nP(xN())), y++;
					break;
				case 45: m === 45 && cN(w) == 2 && (h = 0);
			}
	}
	return a;
}
function iP(e, t, n, r, i, a, o, s, c, l, u, d) {
	for (var f = i - 1, p = i === 0 ? a : [""], m = lN(p), h = 0, g = 0, _ = 0; h < r; ++h) for (var v = 0, y = sN(e, f + 1, f = nN(g = o[h])), b = e; v < m; ++v) (b = iN(g > 0 ? p[v] + " " + y : aN(y, /&\f/g, p[v]))) && (c[_++] = b);
	return _N(e, t, n, i === 0 ? CM : s, c, l, u, d);
}
function aP(e, t, n, r) {
	return _N(e, t, n, SM, rN(hN), sN(e, 2, -2), 0, r);
}
function oP(e, t, n, r, i) {
	return _N(e, t, n, wM, sN(e, 0, r), sN(e, r + 1, -1), r, i);
}
// node_modules/.pnpm/stylis@4.4.0/node_modules/stylis/src/Serializer.js
function sP(e, t) {
	for (var n = "", r = 0; r < e.length; r++) n += t(e[r], r, e, t) || "";
	return n;
}
function cP(e, t, n, r) {
	switch (e.type) {
		case tN: if (e.children.length) break;
		case TM:
		case EM:
		case wM: return e.return = e.return || e.value;
		case SM: return "";
		case eN: return e.return = e.value + "{" + sP(e.children, r) + "}";
		case CM: if (!cN(e.value = e.props.join(","))) return "";
	}
	return cN(n = sP(e.children, r)) ? e.return = e.value + "{" + n + "}" : "";
}
// node_modules/.pnpm/stylis@4.4.0/node_modules/stylis/src/Middleware.js
function lP(e) {
	var t = lN(e);
	return function(n, r, i, a) {
		for (var o = "", s = 0; s < t; s++) o += e[s](n, r, i, a) || "";
		return o;
	};
}
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/mermaid.core.mjs
var uP = "c4", dP = {
	id: uP,
	detector: /* @__PURE__ */ i((e) => /^\s*C4Context|C4Container|C4Component|C4Dynamic|C4Deployment/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./c4Diagram-KJ2TOQU5-BZpzWMT2.js");
		return {
			id: uP,
			diagram: e
		};
	}, "loader")
}, fP = "flowchart-v2", pP = {
	id: fP,
	detector: /* @__PURE__ */ i((e) => /^\s*(graph|flowchart)/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./flowDiagram-MALGAFMO-Cm6XrJ21.js");
		return {
			id: fP,
			diagram: e
		};
	}, "loader")
}, mP = "agentflow", hP = {
	id: mP,
	detector: /* @__PURE__ */ i((e) => /^\s*agentflow-beta\b/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./diagram-3B7GL73J-BOhT7Kj7.js");
		return {
			id: mP,
			diagram: e
		};
	}, "loader")
}, gP = "swimlane", _P = {
	id: gP,
	detector: /* @__PURE__ */ i((e) => /^\s*swimlane-beta\b/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./swimlanesDiagram-OMPLPG4O-CYFuwpBi.js");
		return {
			id: gP,
			diagram: e
		};
	}, "loader")
}, vP = "er", yP = {
	id: vP,
	detector: /* @__PURE__ */ i((e) => /^\s*erDiagram/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./erDiagram-EYBAPDEH-BeMK_k7v.js");
		return {
			id: vP,
			diagram: e
		};
	}, "loader")
}, bP = "gitGraph", xP = {
	id: bP,
	detector: /* @__PURE__ */ i((e) => /^\s*gitGraph/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./gitGraphDiagram-STJD7YCW-UeQUST43.js");
		return {
			id: bP,
			diagram: e
		};
	}, "loader")
}, SP = "gantt", CP = {
	id: SP,
	detector: /* @__PURE__ */ i((e) => /^\s*gantt/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./ganttDiagram-23REXITY-D2bSd8nn.js");
		return {
			id: SP,
			diagram: e
		};
	}, "loader")
}, wP = "info", TP = {
	id: wP,
	detector: /* @__PURE__ */ i((e) => /^\s*info/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./infoDiagram-KBXO4MBG-Cs4fAT0N.js");
		return {
			id: wP,
			diagram: e
		};
	}, "loader")
}, EP = "pie", eF = {
	id: EP,
	detector: /* @__PURE__ */ i((e) => /^\s*pie/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./pieDiagram-J4AKIIQI-CJeTkLoU.js");
		return {
			id: EP,
			diagram: e
		};
	}, "loader")
}, tF = "quadrantChart", nF = {
	id: tF,
	detector: /* @__PURE__ */ i((e) => /^\s*quadrantChart/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./quadrantDiagram-XTYBLID2-U2JxJFCu.js");
		return {
			id: tF,
			diagram: e
		};
	}, "loader")
}, rF = "xychart", iF = {
	id: rF,
	detector: /* @__PURE__ */ i((e) => /^\s*xychart(-beta)?/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./xychartDiagram-GGNKY7IX-D7j9Mp5r.js");
		return {
			id: rF,
			diagram: e
		};
	}, "loader")
}, aF = "requirement", oF = {
	id: aF,
	detector: /* @__PURE__ */ i((e) => /^\s*requirement(Diagram)?/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./requirementDiagram-Y7LWUY3S-DnJpMzoG.js");
		return {
			id: aF,
			diagram: e
		};
	}, "loader")
}, sF = "sequence", cF = {
	id: sF,
	detector: /* @__PURE__ */ i((e) => /^\s*sequenceDiagram/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./sequenceDiagram-5NDRBG5M-DfnrRM1P.js");
		return {
			id: sF,
			diagram: e
		};
	}, "loader")
}, lF = "classDiagram", uF = {
	id: lF,
	detector: /* @__PURE__ */ i((e) => /^\s*classDiagram/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./classDiagram-v2-L25IHNXF-DZTsk_TN.js");
		return {
			id: lF,
			diagram: e
		};
	}, "loader")
}, dF = "stateDiagram", fF = {
	id: dF,
	detector: /* @__PURE__ */ i((e) => /^\s*stateDiagram/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./stateDiagram-v2-FJ4FJNEA-fz_V86e8.js");
		return {
			id: dF,
			diagram: e
		};
	}, "loader")
}, pF = "journey", mF = {
	id: pF,
	detector: /* @__PURE__ */ i((e) => /^\s*journey/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./journeyDiagram-OPLOXDXO-BzzIceFp.js");
		return {
			id: pF,
			diagram: e
		};
	}, "loader")
}, hF = 4, gF = 75, _F = /* @__PURE__ */ i((e) => {
	let t = [];
	for (let n of e.split(/\s+/)) {
		let e = [...n];
		for (; e.length > gF;) t.push(e.slice(0, gF).join("")), e = e.slice(gF);
		e.length > 0 && t.push(e.join(""));
	}
	let n = [], r = "";
	for (let e of t) {
		let t = r ? `${r} ${e}` : e;
		[...t].length > gF ? (n.push(r), r = e) : r = t;
	}
	if (r && n.push(r), n.length > hF) {
		n.length = hF;
		let e = n[hF - 1] ?? "";
		n[hF - 1] = `${[...e].slice(0, gF - 3).join("")}...`;
	}
	return n;
}, "wrapErrorMessage"), vF = { draw: /* @__PURE__ */ i((e, t, n, r) => {
	l.debug("rendering svg for syntax error\n");
	let i = Sm(t), a = i.append("g"), o = _F(r?.db.getErrorMessage?.() ?? ""), s = o.length > 0 ? 500 + o.length * 56 : 512;
	i.attr("viewBox", `0 0 2412 ${s}`), Er(i, 100, s, !0), a.append("path").attr("class", "error-icon").attr("d", "m411.313,123.313c6.25-6.25 6.25-16.375 0-22.625s-16.375-6.25-22.625,0l-32,32-9.375,9.375-20.688-20.688c-12.484-12.5-32.766-12.5-45.25,0l-16,16c-1.261,1.261-2.304,2.648-3.31,4.051-21.739-8.561-45.324-13.426-70.065-13.426-105.867,0-192,86.133-192,192s86.133,192 192,192 192-86.133 192-192c0-24.741-4.864-48.327-13.426-70.065 1.402-1.007 2.79-2.049 4.051-3.31l16-16c12.5-12.492 12.5-32.758 0-45.25l-20.688-20.688 9.375-9.375 32.001-31.999zm-219.313,100.687c-52.938,0-96,43.063-96,96 0,8.836-7.164,16-16,16s-16-7.164-16-16c0-70.578 57.422-128 128-128 8.836,0 16,7.164 16,16s-7.164,16-16,16z"), a.append("path").attr("class", "error-icon").attr("d", "m459.02,148.98c-6.25-6.25-16.375-6.25-22.625,0s-6.25,16.375 0,22.625l16,16c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688 6.25-6.25 6.25-16.375 0-22.625l-16.001-16z"), a.append("path").attr("class", "error-icon").attr("d", "m340.395,75.605c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688 6.25-6.25 6.25-16.375 0-22.625l-16-16c-6.25-6.25-16.375-6.25-22.625,0s-6.25,16.375 0,22.625l15.999,16z"), a.append("path").attr("class", "error-icon").attr("d", "m400,64c8.844,0 16-7.164 16-16v-32c0-8.836-7.156-16-16-16-8.844,0-16,7.164-16,16v32c0,8.836 7.156,16 16,16z"), a.append("path").attr("class", "error-icon").attr("d", "m496,96.586h-32c-8.844,0-16,7.164-16,16 0,8.836 7.156,16 16,16h32c8.844,0 16-7.164 16-16 0-8.836-7.156-16-16-16z"), a.append("path").attr("class", "error-icon").attr("d", "m436.98,75.605c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688l32-32c6.25-6.25 6.25-16.375 0-22.625s-16.375-6.25-22.625,0l-32,32c-6.251,6.25-6.251,16.375-0.001,22.625z"), a.append("text").attr("class", "error-text").attr("x", 1440).attr("y", 250).attr("font-size", "150px").style("text-anchor", "middle").text("Syntax error in text"), a.append("text").attr("class", "error-text").attr("x", 1250).attr("y", 400).attr("font-size", "100px").style("text-anchor", "middle").text(`mermaid version ${n}`), o.forEach((e, t) => {
		a.append("text").attr("class", "error-text").attr("x", 1440).attr("y", 510 + t * 56).attr("font-size", "42px").style("text-anchor", "middle").text(e);
	});
}, "draw") }, yF = vF, bF, xF = {
	db: {
		clear() {
			bF = void 0;
		},
		setErrorMessage(e) {
			bF = e;
		},
		getErrorMessage() {
			return bF;
		}
	},
	renderer: vF,
	parser: { parse: /* @__PURE__ */ i(() => {}, "parse") }
}, SF = "flowchart-elk", CF = {
	id: SF,
	detector: /* @__PURE__ */ i((e, t = {}) => /^\s*flowchart-elk/.test(e) ? (t.layout = "elk", !0) : !1, "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./flowDiagram-MALGAFMO-Cm6XrJ21.js");
		return {
			id: SF,
			diagram: e
		};
	}, "loader")
}, wF = "timeline", TF = {
	id: wF,
	detector: /* @__PURE__ */ i((e) => /^\s*timeline/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./timeline-definition-SEUHKTQE-QTLEKjue.js");
		return {
			id: wF,
			diagram: e
		};
	}, "loader")
}, EF = "mindmap", eI = {
	id: EF,
	detector: /* @__PURE__ */ i((e) => /^\s*mindmap/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./mindmap-definition-I2QAS2VK-COwSLrd6.js");
		return {
			id: EF,
			diagram: e
		};
	}, "loader")
}, tI = "kanban", nI = {
	id: tI,
	detector: /* @__PURE__ */ i((e) => /^\s*kanban/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./kanban-definition-BZKZHSQY-99KW-fxj.js");
		return {
			id: tI,
			diagram: e
		};
	}, "loader")
}, rI = "sankey", iI = {
	id: rI,
	detector: /* @__PURE__ */ i((e) => /^\s*sankey(-beta)?/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./sankeyDiagram-WGJFYUXA-CMh68GBA.js");
		return {
			id: rI,
			diagram: e
		};
	}, "loader")
}, aI = "packet", oI = {
	id: aI,
	detector: /* @__PURE__ */ i((e) => /^\s*packet(-beta)?/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./diagram-DNEMPZML-BIBd68Ez.js");
		return {
			id: aI,
			diagram: e
		};
	}, "loader")
}, sI = "radar", cI = {
	id: sI,
	detector: /* @__PURE__ */ i((e) => /^\s*radar-beta/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./diagram-L3MUGCDN-pQfaaVac.js");
		return {
			id: sI,
			diagram: e
		};
	}, "loader")
}, lI = "block", uI = {
	id: lI,
	detector: /* @__PURE__ */ i((e) => /^\s*block(-beta)?/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./blockDiagram-APKKGZFW-SlAHPmmK.js");
		return {
			id: lI,
			diagram: e
		};
	}, "loader")
}, dI = "treeView", fI = {
	id: dI,
	detector: /* @__PURE__ */ i((e) => /^\s*treeView-beta/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./diagram-XPFHEONP-DWhzadeS.js");
		return {
			id: dI,
			diagram: e
		};
	}, "loader")
}, pI = "architecture", mI = {
	id: pI,
	detector: /* @__PURE__ */ i((e) => /^\s*architecture/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./architectureDiagram-YGSQEFNW-Dj9aVpAJ.js");
		return {
			id: pI,
			diagram: e
		};
	}, "loader")
}, hI = "eventmodeling", gI = {
	id: hI,
	detector: /* @__PURE__ */ i((e) => /^\s*eventmodeling/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./diagram-MHCOC4E2-Dl3d9RX2.js");
		return {
			id: hI,
			diagram: e
		};
	}, "loader")
}, _I = "ishikawa", vI = {
	id: _I,
	detector: /* @__PURE__ */ i((e) => /^\s*ishikawa(-beta)?\b/i.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./ishikawaDiagram-M35NCXHK-BucTMmEK.js");
		return {
			id: _I,
			diagram: e
		};
	}, "loader")
}, yI = "venn", bI = {
	id: yI,
	detector: /* @__PURE__ */ i((e) => /^\s*venn-beta/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./vennDiagram-NNMJR3RB-BuSSpO2R.js");
		return {
			id: yI,
			diagram: e
		};
	}, "loader")
}, xI = "treemap", SI = {
	id: xI,
	detector: /* @__PURE__ */ i((e) => /^\s*treemap/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./diagram-LA4NIPWU-BIkeyntW.js");
		return {
			id: xI,
			diagram: e
		};
	}, "loader")
}, CI = "usecase", wI = {
	id: CI,
	detector: /* @__PURE__ */ i((e) => /^\s*usecase-beta(?:\s|$)/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./usecaseDiagram-AFA6YXN4-BozUkt0v.js");
		return {
			id: CI,
			diagram: e
		};
	}, "loader")
}, TI = "wardley", EI = {
	id: TI,
	detector: /* @__PURE__ */ i((e) => /^\s*wardley-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./wardleyDiagram-S7YFUSEH-DktgYcMN.js");
		return {
			id: TI,
			diagram: e
		};
	}, "loader")
}, eL = "cynefin", tL = {
	id: eL,
	detector: /* @__PURE__ */ i((e) => /^\s*cynefin-beta(?:[\s:]|$)/.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./cynefinDiagram-L36ESFBY-DEhOXbzl.js");
		return {
			id: eL,
			diagram: e
		};
	}, "loader")
}, nL = "railroad", rL = {
	id: nL,
	detector: /* @__PURE__ */ i((e) => /^\s*railroad-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./railroadDiagram-MRQ6NCDL-C7MFJvau.js");
		return {
			id: nL,
			diagram: e
		};
	}, "loader")
}, iL = "railroadEbnf", aL = {
	id: iL,
	detector: /* @__PURE__ */ i((e) => /^\s*railroad-ebnf-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./ebnfDiagram-UZSYDL2S-Dbb7z_lE.js");
		return {
			id: iL,
			diagram: e
		};
	}, "loader")
}, oL = "railroadAbnf", sL = {
	id: oL,
	detector: /* @__PURE__ */ i((e) => /^\s*railroad-abnf-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./abnfDiagram-S7VZAUFO-DZpgy1yA.js");
		return {
			id: oL,
			diagram: e
		};
	}, "loader")
}, cL = "railroadPeg", lL = {
	id: cL,
	detector: /* @__PURE__ */ i((e) => /^\s*railroad-peg-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ i(async () => {
		let { diagram: e } = await import("./pegDiagram-FD4XPPHP-CIdghmzD.js");
		return {
			id: cL,
			diagram: e
		};
	}, "loader")
}, uL = !1, dL = /* @__PURE__ */ i(() => {
	uL || (uL = !0, Ei("error", xF, (e) => e.toLowerCase().trim() === "error"), Ei("---", {
		db: { clear: /* @__PURE__ */ i(() => {}, "clear") },
		styles: {},
		renderer: { draw: /* @__PURE__ */ i(() => {}, "draw") },
		parser: { parse: /* @__PURE__ */ i(() => {
			throw Error("Diagrams beginning with --- are not valid. If you were trying to use a YAML front-matter, please ensure that you've correctly opened and closed the YAML front-matter with un-indented `---` blocks");
		}, "parse") },
		init: /* @__PURE__ */ i(() => null, "init")
	}, (e) => e.toLowerCase().trimStart().startsWith("---")), se(CF, eI, mI), se(hP, dP, nI, uF, yP, CP, TP, eF, oF, cF, _P, pP, TF, xP, fF, mF, nF, iI, oI, iF, uI, gI, fI, cI, vI, SI, rL, aL, sL, lL, bI, EI, tL, wI));
}, "addDiagrams"), fL = /* @__PURE__ */ i(async () => {
	l.debug("Loading registered diagrams");
	let e = (await Promise.allSettled(Object.entries(ae).map(async ([e, { detector: t, loader: n }]) => {
		if (n) try {
			ea(e);
		} catch {
			try {
				let { diagram: e, id: r } = await n();
				Ei(r, e, t);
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
}, "loadRegisteredDiagrams"), pL = "graphics-document document";
function mL(e, t) {
	e.attr("role", pL), t !== "" && e.attr("aria-roledescription", t);
}
i(mL, "setA11yDiagramInfo");
function hL(e, t, n, r) {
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
i(hL, "addSVGa11yTitleDescription");
var gL = class e {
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
			ea(a);
		} catch {
			let e = le(a);
			if (!e) throw new ie(`Diagram ${a} not found.`);
			let { id: t, diagram: n } = await e();
			Ei(t, n);
		}
		let { db: o, parser: s, renderer: c, init: u } = ea(a);
		s.parser && (s.parser.yy = o), o.clear?.(), u?.(i), n.title && o.setDiagramTitle?.(n.title);
		let d = r.cleaned;
		if (o.preserveCommentsWhenParsing && r.withComments) {
			let e = i.maxTextSize ?? mt.maxTextSize;
			r.withComments.length > e ? l.warn(`Comment-preserving source exceeds maxTextSize (${r.withComments.length} > ${e}); parsing the comment-stripped text instead. Reported source positions will not account for comment lines.`) : d = r.withComments;
		}
		let f = o0(d) + "\n";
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
}, _L = [], vL = /* @__PURE__ */ i(() => {
	_L.forEach((e) => {
		e();
	}), _L = [];
}, "attachFunctions"), yL = /* @__PURE__ */ i((e) => e.replace(/^\s*%%(?!{)[^\n]+\n?/gm, "").trimStart(), "cleanupComments");
function bL(e) {
	let t = I(e);
	if (!t) return {
		text: e,
		metadata: {}
	};
	let n = t.indent, r = mM(n ? t.body.split("\n").map((e) => e.startsWith(n) ? e.slice(n.length) : e).join("\n") : t.body, { schema: dM }) ?? {};
	r = typeof r == "object" && !Array.isArray(r) ? r : {};
	let i = {};
	return r.displayMode && (i.displayMode = r.displayMode.toString()), r.title && (i.title = r.title.toString()), r.config && (i.config = r.config), {
		text: e.slice(t.length),
		metadata: i
	};
}
i(bL, "extractFrontMatter");
var xL = /* @__PURE__ */ i((e) => e.replace(/\r\n?/g, "\n").replace(/<(\w+)([^>]*)>/g, (e, t, n) => "<" + t + n.replace(/="([^"]*)"/g, "='$1'") + ">"), "cleanupText"), SL = /* @__PURE__ */ i((e) => {
	let { text: t, metadata: n } = bL(e), { displayMode: r, title: i, config: a = {} } = n;
	return r && (a.gantt ||= {}, a.gantt.displayMode = r), {
		title: i,
		config: a,
		text: t
	};
}, "processFrontmatter"), CL = /* @__PURE__ */ i((e) => {
	let t = a0.detectInit(e) ?? {}, n = a0.detectDirective(e, "wrap");
	return Array.isArray(n) ? t.wrap = n.some(({ type: e }) => e === "wrap") : n?.type === "wrap" && (t.wrap = !0), {
		text: e1(e),
		directive: t
	};
}, "processDirectives");
function wL(e) {
	let t = e, n = xL(e), r = SL(n), i = CL(r.text), a = i0(r.config, i.directive), o = i.text;
	return {
		code: {
			raw: t,
			cleaned: yL(o),
			withComments: o,
			frontmatterLineOffset: n.length > r.text.length ? (n.substring(0, n.length - r.text.length).match(/\n/g) ?? []).length : 0
		},
		title: r.title,
		config: a
	};
}
i(wL, "preprocessDiagram");
function TL(e) {
	let t = new TextEncoder().encode(e), n = Array.from(t, (e) => String.fromCodePoint(e)).join("");
	return btoa(n);
}
i(TL, "toBase64");
var EL = 5e4, eR = "graph TB;a[Maximum text size in diagram exceeded];style a fill:#faa", tR = "sandbox", nR = "loose", rR = "http://www.w3.org/2000/svg", iR = "http://www.w3.org/1999/xlink", aR = "http://www.w3.org/1999/xhtml", oR = "100%", sR = "100%", cR = "border:0;margin:0;", lR = "margin:0", uR = "allow-top-navigation-by-user-activation allow-popups", dR = "The \"iframe\" tag is not supported by your browser.", fR = ["foreignobject"], pR = ["dominant-baseline"];
function mR(e) {
	let t = wL(e), n;
	_n();
	try {
		n = oe(t.code.cleaned, z());
	} catch {
		n = void 0;
	}
	return ln(n), gn(t.config ?? {}), t;
}
i(mR, "processAndSetConfigs");
async function hR(e, t) {
	dL();
	try {
		let { code: t, config: n } = mR(e);
		return {
			diagramType: (await gL.fromText(t)).type,
			config: n
		};
	} catch (e) {
		if (t?.suppressErrors) return !1;
		throw e;
	} finally {
		ln(void 0);
	}
}
i(hR, "parse");
var gR = /* @__PURE__ */ i((e, t, n = []) => `.${e} ${t} ${bt(`{ ${n.join(" !important; ")} !important; }`)}`, "cssImportantStyles"), _R = /* @__PURE__ */ i((e, t = /* @__PURE__ */ new Map()) => {
	let n = new CSSStyleSheet();
	if (e.fontFamily !== void 0 && n.insertRule(`:root { --mermaid-font-family: ${e.fontFamily}}`, n.cssRules.length), e.altFontFamily !== void 0 && n.insertRule(`:root { --mermaid-alt-font-family: ${e.altFontFamily}}`, n.cssRules.length), t instanceof Map) {
		let r = Cn(e) ? ["> *", "span"] : [
			"rect",
			"polygon",
			"ellipse",
			"circle",
			"path"
		];
		t.forEach((e) => {
			x_(e.styles) || r.forEach((t) => {
				n.insertRule(gR(e.id, t, e.styles), n.cssRules.length);
			}), x_(e.textStyles) || n.insertRule(gR(e.id, "tspan", (e?.textStyles || []).map((e) => e.replace("color", "fill"))), n.cssRules.length);
		});
	}
	let r = "";
	if (e.themeCSS !== void 0) {
		if (typeof n.replaceSync == "function") {
			let t = new CSSStyleSheet();
			t.replaceSync(e.themeCSS), r = ni(t) + "\n";
		} else r += `${e.themeCSS}
`;
	}
	return r + ni(n);
}, "createCssStyles"), vR = /* @__PURE__ */ i((e, t) => sP(function(e) {
	return function(e) {
		return gN = "", e;
	}(rP("", null, null, null, [""], e = function(e) {
		return dN = fN = 1, pN = cN(gN = e), mN = 0, [];
	}(e), 0, [0], e));
}(`${e}{${t}}`), lP([/* @__PURE__ */ i(function(t, n, r, i) {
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
	].includes(t.type) || (l.warn(`Removing unsupported at-rule ${t.type} from CSS`), t.type = SM));
}, "addNamespace"), cP])), "compileCSS"), yR = /* @__PURE__ */ i((e, t, n, r) => vR(r, ai(t, _R(e, n), {
	...e.themeVariables,
	theme: e.theme,
	look: e.look
}, r)), "createUserStyles"), bR = /* @__PURE__ */ i((e = "", t, n) => {
	let r = e;
	return !n && !t && (r = r.replace(/marker-end="url\([\d+./:=?A-Za-z-]*?#/g, "marker-end=\"url(#")), r = s0(r), r = r.replace(/<br>/g, "<br/>");
}, "cleanUpSvgCode"), xR = /* @__PURE__ */ i((e = "", t) => `<iframe style="width:${oR};height:${t?.viewBox?.baseVal?.height ? t.viewBox.baseVal.height + "px" : sR};${cR}" src="data:text/html;charset=UTF-8;base64,${TL(`<body style="${lR}">${e}</body>`)}" sandbox="${uR}">
  ${dR}
</iframe>`, "putIntoIFrame"), SR = /* @__PURE__ */ i((e, t, n, r, i) => {
	let a = e.append("div");
	a.attr("id", n), r && a.attr("style", r);
	let o = a.append("svg").attr("id", t).attr("width", "100%").attr("xmlns", rR);
	return i && o.attr("xmlns:xlink", i), o.append("g"), e;
}, "appendDivSvgG");
function CR(e, t) {
	return e.append("iframe").attr("id", t).attr("style", "width: 100%; height: 100%;").attr("sandbox", "");
}
i(CR, "sandboxedIframe");
var wR = /* @__PURE__ */ i((e, t, n, r) => {
	e.getElementById(t)?.remove(), e.getElementById(n)?.remove(), e.getElementById(r)?.remove();
}, "removeExistingElements"), TR = /* @__PURE__ */ i(async function(e, t, r) {
	dL();
	let a = mR(t), o = a.code;
	t = o.cleaned;
	let s = z();
	l.debug(s), t.length > (s?.maxTextSize ?? EL) && (t = eR, o = {
		raw: t,
		cleaned: t
	});
	let c = `#${e}`, u = "i" + e, d = "#" + u, f = "d" + e, p = "#" + f, m = /* @__PURE__ */ i(() => {
		let e = V(g ? d : p).node();
		e && "remove" in e && e.remove();
	}, "removeTempElements"), h = V(document.body), g = s.securityLevel === tR, _ = s.securityLevel === nR, v = s.fontFamily, y, b;
	r === void 0 ? (wR(document, e, f, u), g ? (h = V(CR(V(document.body), u).nodes()[0].contentDocument.body), h.node().style.margin = "0") : h = V("body"), SR(h, e, f)) : (r && (r.innerHTML = ""), g ? (h = V(CR(V(r), u).nodes()[0].contentDocument.body), h.node().style.margin = "0") : h = V(r), SR(h, e, f, `font-family: ${v}`, iR));
	try {
		y = await gL.fromText(o, { title: a.title });
	} catch (e) {
		if (s.suppressErrorRendering) throw m(), e;
		y = await gL.fromText("error"), b = e, y.db.setErrorMessage?.(t0(e));
	}
	let x = h.select(p).node(), S = y.type, C = x.firstChild, w = C.firstChild, T = yR(s, S, y.renderer.getClasses?.(t, y), c), E = document.createElement("style");
	E.innerHTML = T, C.insertBefore(E, w);
	try {
		await y.renderer.draw(t, e, "12.3.0", y);
	} catch (n) {
		throw s.suppressErrorRendering ? m() : yF.draw(t, e, "12.3.0"), n;
	}
	nz(S, h.select(`${p} svg`), y.db.getAccTitle?.(), y.db.getAccDescription?.());
	let D = (/* @__PURE__ */ i(() => {
		h.select(`[id="${e}"]`).selectAll("foreignobject > *").attr("xmlns", aR);
		let t = h.select(p).node().innerHTML;
		if (l.debug("config.arrowMarkerAbsolute", s.arrowMarkerAbsolute), t = bR(t, g, Et(s.arrowMarkerAbsolute)), g) {
			let e = h.select(p + " svg").node();
			t = xR(t, e);
		} else _ || (t = n.sanitize(t, {
			ADD_TAGS: fR,
			ADD_ATTR: pR,
			HTML_INTEGRATION_POINTS: { foreignobject: !0 }
		}));
		return vL(), t;
	}, "serializeSvg"))();
	if (b) throw b;
	return m(), {
		diagramType: S,
		svg: D,
		bindFunctions: y.db.bindFunctions
	};
}, "renderDiagram"), ER = /* @__PURE__ */ i(async function(e, t, n) {
	try {
		return await TR(e, t, n);
	} finally {
		ln(void 0);
	}
}, "render");
function ez(e = {}) {
	let t = L({}, e);
	t?.fontFamily && !t.themeVariables?.fontFamily && (t.themeVariables ||= {}, t.themeVariables.fontFamily = t.fontFamily), dn(t);
	let n = xt.theme;
	t?.theme && Object.hasOwn(lt, t.theme) ? t.themeVariables = lt[t.theme].getThemeVariables(t.themeVariables) : t && (t.theme != null && t.theme !== "null" && (t.theme = n), t.themeVariables = lt[n].getThemeVariables(t.themeVariables)), u((typeof t == "object" ? un(t) : pn()).logLevel), dL();
}
i(ez, "initialize");
var tz = /* @__PURE__ */ i((e, t = {}) => {
	let { code: n } = wL(e);
	return gL.fromText(n, t);
}, "getDiagramFromText");
function nz(e, t, n, r) {
	mL(t, e), hL(t, n, r, t.attr("id"));
}
i(nz, "addA11yInfo");
var rz = Object.freeze({
	render: ER,
	parse: hR,
	getDiagramFromText: tz,
	initialize: ez,
	getConfig: z,
	setConfig: mn,
	getSiteConfig: pn,
	updateSiteConfig: fn,
	reset: /* @__PURE__ */ i(() => {
		_n();
	}, "reset"),
	globalReset: /* @__PURE__ */ i(() => {
		_n(xt);
	}, "globalReset"),
	defaultConfig: xt
});
u(z().logLevel), _n(z());
var iz = /* @__PURE__ */ i((e, t, n) => {
	l.warn(e), e0(e) ? (n && n(e.str, e.hash), t.push({
		...e,
		message: e.str,
		error: e
	})) : (n && n(e), e instanceof Error && t.push({
		str: e.message,
		message: e.message,
		hash: e.name,
		error: e
	}));
}, "handleError"), az = /* @__PURE__ */ i(async function(e = { querySelector: ".mermaid" }) {
	try {
		await oz(e);
	} catch (t) {
		if (e0(t) && l.error(t.str), _z.parseError && _z.parseError(t), !e.suppressErrors) throw l.error("Use the suppressErrors option to suppress these errors"), t;
	}
}, "run"), oz = /* @__PURE__ */ i(async function({ postRenderCallback: e, querySelector: t, nodes: n } = { querySelector: ".mermaid" }) {
	let r = rz.getConfig(), i;
	if (l.debug(`${e ? "" : "No "}Callback function found`), n) i = n;
	else if (t) i = document.querySelectorAll(t);
	else throw Error("Nodes and querySelector are both undefined");
	l.debug(`Found ${i.length} diagrams`), r?.startOnLoad !== void 0 && (l.debug("Start On Load: " + r?.startOnLoad), rz.updateSiteConfig({ startOnLoad: r?.startOnLoad }));
	let a = new a0.InitIDGenerator(r.deterministicIds, r.deterministicIDSeed), o, s = [];
	for (let t of Array.from(i)) {
		if (l.info("Rendering diagram: " + t.id), t.getAttribute("data-processed")) continue;
		t.setAttribute("data-processed", "true");
		let n = `mermaid-${a.next()}`;
		o = t.innerHTML, o = l2(a0.entityDecode(o)).trim().replace(/<br\s*\/?>/gi, "<br/>");
		let r = a0.detectInit(o);
		r && l.debug("Detected early reinit: ", r);
		try {
			let { svg: r, bindFunctions: i } = await gz(n, o, t);
			t.innerHTML = r, e && await e(n), i && i(t);
		} catch (e) {
			iz(e, s, _z.parseError);
		}
	}
	if (s.length > 0) throw s[0];
}, "runThrowsErrors"), sz = /* @__PURE__ */ i(function(e) {
	rz.initialize(e);
}, "initialize"), cz = /* @__PURE__ */ i(async function(e, t, n) {
	l.warn("mermaid.init is deprecated. Please use run instead."), e && sz(e);
	let r = {
		postRenderCallback: n,
		querySelector: ".mermaid"
	};
	typeof t == "string" ? r.querySelector = t : t && (r.nodes = t instanceof HTMLElement ? [t] : t), await az(r);
}, "init"), lz = /* @__PURE__ */ i(async (e, { lazyLoad: t = !0 } = {}) => {
	dL(), se(...e), t === !1 && await fL();
}, "registerExternalDiagrams"), uz = /* @__PURE__ */ i(function() {
	if (_z.startOnLoad) {
		let { startOnLoad: e } = rz.getConfig();
		e && _z.run().catch((e) => l.error("Mermaid failed to initialize", e));
	}
}, "contentLoaded");
typeof document < "u" && window.addEventListener("load", uz, !1);
var dz = /* @__PURE__ */ i(function(e) {
	_z.parseError = e;
}, "setParseErrorHandler"), fz = [], pz = !1, mz = /* @__PURE__ */ i(async () => {
	if (!pz) {
		for (pz = !0; fz.length > 0;) {
			let e = fz.shift();
			if (e) try {
				await e();
			} catch (e) {
				l.error("Error executing queue", e);
			}
		}
		pz = !1;
	}
}, "executeQueue"), hz = /* @__PURE__ */ i(async (e, t) => new Promise((n, r) => {
	let a = /* @__PURE__ */ i(() => new Promise((i, a) => {
		rz.parse(e, t).then((e) => {
			i(e), n(e);
		}, (e) => {
			l.error("Error parsing", e), _z.parseError?.(e), a(e), r(e);
		});
	}), "performCall");
	fz.push(a), mz().catch(r);
}), "parse"), gz = /* @__PURE__ */ i((e, t, n) => new Promise((r, a) => {
	let o = /* @__PURE__ */ i(() => new Promise((i, o) => {
		rz.render(e, t, n).then((e) => {
			i(e), r(e);
		}, (e) => {
			l.error("Error parsing", e), _z.parseError?.(e), o(e), a(e);
		});
	}), "performCall");
	fz.push(o), mz().catch(a);
}), "render"), _z = {
	startOnLoad: !0,
	mermaidAPI: rz,
	parse: hz,
	render: gz,
	init: cz,
	run: az,
	registerExternalDiagrams: lz,
	registerLayoutLoaders: ck,
	initialize: sz,
	parseError: void 0,
	contentLoaded: uz,
	setParseErrorHandler: dz,
	detectType: oe,
	registerIconPacks: Sh,
	getRegisteredDiagramsMetadata: /* @__PURE__ */ i(() => Object.keys(ae).map((e) => ({ id: e })), "getRegisteredDiagramsMetadata")
}, vz = _z;
export { g1 as $, al as $t, Y as A, ir as An, Sh as At, W as B, O as Bn, pf as Bt, Tw as C, be as Cn, Sg as Ct, Sw as D, wn as Dn, og as Dt, Q as E, yr as En, sg as Et, r3 as F, ei as Fn, Ef as Ft, C1 as G, a as Gn, gf as Gt, p4 as H, w as Hn, yf as Ht, o3 as I, Ci as In, Tf as It, i0 as J, vf as Jt, x1 as K, i as Kn, bf as Kt, a3 as L, j as Ln, ff as Lt, E4 as M, fi as Mn, Sm as Mt, s3 as N, bi as Nn, ip as Nt, J as O, pr as On, tg as Ot, n3 as P, gi as Pn, tp as Pt, r0 as Q, ol as Qt, c3 as R, A as Rn, Cf as Rt, Cw as S, _i as Sn, Tg as St, Ew as T, Sn as Tn, cg as Tt, v4 as U, l as Un, xf as Ut, y4 as V, T as Vn, mf as Vt, v2 as W, o as Wn, hf as Wt, c0 as X, df as Xt, m1 as Y, Sf as Yt, f1 as Z, ll as Zt, gO as _, mt as _n, lg as _t, ik as a, uc as an, vg as at, lD as b, z as bn, mg as bt, uD as c, bs as cn, hg as ct, dD as d, vz as default, br as dn, e_ as dt, nl as en, a0 as et, uO as f, di as fn, t_ as ft, iT as g, xi as gn, bg as gt, rT as h, Er as hn, dg as ht, uk as i, hc as in, yg as it, q as j, mi as jn, yh as jt, xw as k, Sr as kn, Eh as kt, cD as l, V as ln, n_ as lt, lT as m, Cr as mn, gg as mt, mM as n, el as nn, s_ as nt, tk as o, pc as on, fg as ot, pD as p, oi as pn, Eg as pt, S1 as q, _f as qt, fk as r, xs as rn, pg as rt, rk as s, ys as sn, xg as st, dM as t, il as tn, y1 as tt, cT as u, L as un, r_ as ut, _D as v, hi as vn, _g as vt, tT as w, ur as wn, Cg as wt, eT as x, B as xn, wg as xt, gD as y, pi as yn, ug as yt, w4 as z, k as zn, wf as zt };
