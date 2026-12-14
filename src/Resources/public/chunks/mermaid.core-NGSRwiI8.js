import { i as e, t } from "./rolldown-runtime-BIlKYjNY.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-Y2CYZVJY.mjs
var n = Object.defineProperty, r = (e, t) => n(e, "name", {
	value: t,
	configurable: !0
}), i = (e, t) => {
	for (var r in t) n(e, r, {
		get: t[r],
		enumerable: !0
	});
}, a = /* @__PURE__ */ t(((e, t, n) => {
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
})), o = /* @__PURE__ */ e(a(), 1), s = {
	trace: 0,
	debug: 1,
	info: 2,
	warn: 3,
	error: 4,
	fatal: 5
}, c = {
	trace: /* @__PURE__ */ r((...e) => {}, "trace"),
	debug: /* @__PURE__ */ r((...e) => {}, "debug"),
	info: /* @__PURE__ */ r((...e) => {}, "info"),
	warn: /* @__PURE__ */ r((...e) => {}, "warn"),
	error: /* @__PURE__ */ r((...e) => {}, "error"),
	fatal: /* @__PURE__ */ r((...e) => {}, "fatal")
}, l = /* @__PURE__ */ r(function(e = "fatal") {
	let t = s.fatal;
	typeof e == "string" ? e.toLowerCase() in s && (t = s[e]) : typeof e == "number" && (t = e), c.trace = () => {}, c.debug = () => {}, c.info = () => {}, c.warn = () => {}, c.error = () => {}, c.fatal = () => {}, t <= s.fatal && (c.fatal = console.error ? console.error.bind(console, u("FATAL"), "color: orange") : console.log.bind(console, "\x1B[35m", u("FATAL"))), t <= s.error && (c.error = console.error ? console.error.bind(console, u("ERROR"), "color: orange") : console.log.bind(console, "\x1B[31m", u("ERROR"))), t <= s.warn && (c.warn = console.warn ? console.warn.bind(console, u("WARN"), "color: orange") : console.log.bind(console, "\x1B[33m", u("WARN"))), t <= s.info && (c.info = console.info ? console.info.bind(console, u("INFO"), "color: lightblue") : console.log.bind(console, "\x1B[34m", u("INFO"))), t <= s.debug && (c.debug = console.debug ? console.debug.bind(console, u("DEBUG"), "color: lightgreen") : console.log.bind(console, "\x1B[32m", u("DEBUG"))), t <= s.trace && (c.trace = console.debug ? console.debug.bind(console, u("TRACE"), "color: lightgreen") : console.log.bind(console, "\x1B[32m", u("TRACE")));
}, "setLogLevel"), u = /* @__PURE__ */ r((e) => `%c${(0, o.default)().format("ss.SSS")} : ${e} : `, "format"), d = {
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
			case "r": return d.hue2rgb(a, i, e + 1 / 3) * 255;
			case "g": return d.hue2rgb(a, i, e) * 255;
			case "b": return d.hue2rgb(a, i, e - 1 / 3) * 255;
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
}, f = {
	channel: d,
	lang: {
		clamp: (e, t, n) => t > n ? Math.min(t, Math.max(n, e)) : Math.min(n, Math.max(t, e)),
		round: (e) => Math.round(e * 1e10) / 1e10
	},
	unit: { dec2hex: (e) => {
		let t = Math.round(e).toString(16);
		return t.length > 1 ? t : `0${t}`;
	} }
}, p = {};
for (let e = 0; e <= 255; e++) p[e] = f.unit.dec2hex(e);
var m = {
	ALL: 0,
	RGB: 1,
	HSL: 2
}, h = class {
	constructor() {
		this.type = m.ALL;
	}
	get() {
		return this.type;
	}
	set(e) {
		if (this.type && this.type !== e) throw Error("Cannot change both RGB and HSL channels at the same time");
		this.type = e;
	}
	reset() {
		this.type = m.ALL;
	}
	is(e) {
		return this.type === e;
	}
}, g = new class {
	constructor(e, t) {
		this.color = t, this.changed = !1, this.data = e, this.type = new h();
	}
	set(e, t) {
		return this.color = t, this.changed = !1, this.data = e, this.type.type = m.ALL, this;
	}
	_ensureHSL() {
		let e = this.data, { h: t, s: n, l: r } = e;
		t === void 0 && (e.h = f.channel.rgb2hsl(e, "h")), n === void 0 && (e.s = f.channel.rgb2hsl(e, "s")), r === void 0 && (e.l = f.channel.rgb2hsl(e, "l"));
	}
	_ensureRGB() {
		let e = this.data, { r: t, g: n, b: r } = e;
		t === void 0 && (e.r = f.channel.hsl2rgb(e, "r")), n === void 0 && (e.g = f.channel.hsl2rgb(e, "g")), r === void 0 && (e.b = f.channel.hsl2rgb(e, "b"));
	}
	get r() {
		let e = this.data, t = e.r;
		return !this.type.is(m.HSL) && t !== void 0 ? t : (this._ensureHSL(), f.channel.hsl2rgb(e, "r"));
	}
	get g() {
		let e = this.data, t = e.g;
		return !this.type.is(m.HSL) && t !== void 0 ? t : (this._ensureHSL(), f.channel.hsl2rgb(e, "g"));
	}
	get b() {
		let e = this.data, t = e.b;
		return !this.type.is(m.HSL) && t !== void 0 ? t : (this._ensureHSL(), f.channel.hsl2rgb(e, "b"));
	}
	get h() {
		let e = this.data, t = e.h;
		return !this.type.is(m.RGB) && t !== void 0 ? t : (this._ensureRGB(), f.channel.rgb2hsl(e, "h"));
	}
	get s() {
		let e = this.data, t = e.s;
		return !this.type.is(m.RGB) && t !== void 0 ? t : (this._ensureRGB(), f.channel.rgb2hsl(e, "s"));
	}
	get l() {
		let e = this.data, t = e.l;
		return !this.type.is(m.RGB) && t !== void 0 ? t : (this._ensureRGB(), f.channel.rgb2hsl(e, "l"));
	}
	get a() {
		return this.data.a;
	}
	set r(e) {
		this.type.set(m.RGB), this.changed = !0, this.data.r = e;
	}
	set g(e) {
		this.type.set(m.RGB), this.changed = !0, this.data.g = e;
	}
	set b(e) {
		this.type.set(m.RGB), this.changed = !0, this.data.b = e;
	}
	set h(e) {
		this.type.set(m.HSL), this.changed = !0, this.data.h = e;
	}
	set s(e) {
		this.type.set(m.HSL), this.changed = !0, this.data.s = e;
	}
	set l(e) {
		this.type.set(m.HSL), this.changed = !0, this.data.l = e;
	}
	set a(e) {
		this.changed = !0, this.data.a = e;
	}
}({
	r: 0,
	g: 0,
	b: 0,
	a: 0
}, "transparent"), _ = {
	re: /^#((?:[a-f0-9]{2}){2,4}|[a-f0-9]{3})$/i,
	parse: (e) => {
		if (e.charCodeAt(0) !== 35) return;
		let t = e.match(_.re);
		if (!t) return;
		let n = t[1], r = parseInt(n, 16), i = n.length, a = i % 4 == 0, o = i > 4, s = o ? 1 : 17, c = o ? 8 : 4, l = a ? 0 : -1, u = o ? 255 : 15;
		return g.set({
			r: (r >> c * (l + 3) & u) * s,
			g: (r >> c * (l + 2) & u) * s,
			b: (r >> c * (l + 1) & u) * s,
			a: a ? (r & u) * s / 255 : 1
		}, e);
	},
	stringify: (e) => {
		let { r: t, g: n, b: r, a: i } = e;
		return i < 1 ? `#${p[Math.round(t)]}${p[Math.round(n)]}${p[Math.round(r)]}${p[Math.round(i * 255)]}` : `#${p[Math.round(t)]}${p[Math.round(n)]}${p[Math.round(r)]}`;
	}
}, v = {
	re: /^hsla?\(\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?(?:deg|grad|rad|turn)?)\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?%)\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?%)(?:\s*?(?:,|\/)\s*?\+?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e-?\d+)?(%)?))?\s*?\)$/i,
	hueRe: /^(.+?)(deg|grad|rad|turn)$/i,
	_hue2deg: (e) => {
		let t = e.match(v.hueRe);
		if (t) {
			let [, e, n] = t;
			switch (n) {
				case "grad": return f.channel.clamp.h(parseFloat(e) * .9);
				case "rad": return f.channel.clamp.h(parseFloat(e) * 180 / Math.PI);
				case "turn": return f.channel.clamp.h(parseFloat(e) * 360);
			}
		}
		return f.channel.clamp.h(parseFloat(e));
	},
	parse: (e) => {
		let t = e.charCodeAt(0);
		if (t !== 104 && t !== 72) return;
		let n = e.match(v.re);
		if (!n) return;
		let [, r, i, a, o, s] = n;
		return g.set({
			h: v._hue2deg(r),
			s: f.channel.clamp.s(parseFloat(i)),
			l: f.channel.clamp.l(parseFloat(a)),
			a: o ? f.channel.clamp.a(s ? parseFloat(o) / 100 : parseFloat(o)) : 1
		}, e);
	},
	stringify: (e) => {
		let { h: t, s: n, l: r, a: i } = e;
		return i < 1 ? `hsla(${f.lang.round(t)}, ${f.lang.round(n)}%, ${f.lang.round(r)}%, ${i})` : `hsl(${f.lang.round(t)}, ${f.lang.round(n)}%, ${f.lang.round(r)}%)`;
	}
}, y = {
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
		let t = y.colors[e];
		if (t) return _.parse(t);
	},
	stringify: (e) => {
		let t = _.stringify(e);
		for (let e in y.colors) if (y.colors[e] === t) return e;
	}
}, b = {
	re: /^rgba?\(\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?))\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?))\s*?(?:,|\s)\s*?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?))(?:\s*?(?:,|\/)\s*?\+?(-?(?:\d+(?:\.\d+)?|(?:\.\d+))(?:e\d+)?(%?)))?\s*?\)$/i,
	parse: (e) => {
		let t = e.charCodeAt(0);
		if (t !== 114 && t !== 82) return;
		let n = e.match(b.re);
		if (!n) return;
		let [, r, i, a, o, s, c, l, u] = n;
		return g.set({
			r: f.channel.clamp.r(i ? parseFloat(r) * 2.55 : parseFloat(r)),
			g: f.channel.clamp.g(o ? parseFloat(a) * 2.55 : parseFloat(a)),
			b: f.channel.clamp.b(c ? parseFloat(s) * 2.55 : parseFloat(s)),
			a: l ? f.channel.clamp.a(u ? parseFloat(l) / 100 : parseFloat(l)) : 1
		}, e);
	},
	stringify: (e) => {
		let { r: t, g: n, b: r, a: i } = e;
		return i < 1 ? `rgba(${f.lang.round(t)}, ${f.lang.round(n)}, ${f.lang.round(r)}, ${f.lang.round(i)})` : `rgb(${f.lang.round(t)}, ${f.lang.round(n)}, ${f.lang.round(r)})`;
	}
}, x = {
	format: {
		keyword: y,
		hex: _,
		rgb: b,
		rgba: b,
		hsl: v,
		hsla: v
	},
	parse: (e) => {
		if (typeof e != "string") return e;
		let t = _.parse(e) || b.parse(e) || v.parse(e) || y.parse(e);
		if (t) return t;
		throw Error(`Unsupported color format: "${e}"`);
	},
	stringify: (e) => !e.changed && e.color ? e.color : e.type.is(m.HSL) || e.data.r === void 0 ? v.stringify(e) : e.a < 1 || !Number.isInteger(e.r) || !Number.isInteger(e.g) || !Number.isInteger(e.b) ? b.stringify(e) : _.stringify(e)
}, S = (e, t) => {
	let n = x.parse(e);
	for (let e in t) n[e] = f.channel.clamp[e](t[e]);
	return x.stringify(n);
}, C = (e, t, n = 0, r = 1) => {
	if (typeof e != "number") return S(e, { a: t });
	let i = g.set({
		r: f.channel.clamp.r(e),
		g: f.channel.clamp.g(t),
		b: f.channel.clamp.b(n),
		a: f.channel.clamp.a(r)
	});
	return x.stringify(i);
}, w = (e, t) => f.lang.round(x.parse(e)[t]), T = (e) => {
	let { r: t, g: n, b: r } = x.parse(e), i = .2126 * f.channel.toLinear(t) + .7152 * f.channel.toLinear(n) + .0722 * f.channel.toLinear(r);
	return f.lang.round(i);
}, E = (e) => T(e) >= .5, D = (e) => !E(e), O = (e, t, n) => {
	let r = x.parse(e), i = r[t], a = f.channel.clamp[t](i + n);
	return i !== a && (r[t] = a), x.stringify(r);
}, k = (e, t) => O(e, "l", t), A = (e, t) => O(e, "l", -t), j = (e, t) => {
	let n = x.parse(e), r = {};
	for (let e in t) t[e] && (r[e] = n[e] + t[e]);
	return S(e, r);
}, ee = (e, t, n = 50) => {
	let { r, g: i, b: a, a: o } = x.parse(e), { r: s, g: c, b: l, a: u } = x.parse(t), d = n / 100, f = d * 2 - 1, p = o - u, m = ((f * p === -1 ? f : (f + p) / (1 + f * p)) + 1) / 2, h = 1 - m;
	return C(r * m + s * h, i * m + c * h, a * m + l * h, o * d + u * (1 - d));
}, M = (e, t = 100) => {
	let n = x.parse(e);
	return n.r = 255 - n.r, n.g = 255 - n.g, n.b = 255 - n.b, ee(n, e, t);
};
// node_modules/.pnpm/dompurify@3.4.17/node_modules/dompurify/dist/purify.es.mjs
function te(e, t) {
	this.v = e, this.k = t;
}
function N(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function P(e) {
	if (Array.isArray(e)) return e;
}
function ne(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function re() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ie(e, t) {
	return P(e) || ne(e, t) || F(e, t) || re();
}
function F(e, t) {
	if (e) {
		if (typeof e == "string") return N(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? N(e, t) : void 0;
	}
}
function ae(e) {
	var t, n;
	function r(t, n) {
		try {
			var a = e[t](n), o = a.value, s = o instanceof te;
			Promise.resolve(s ? o.v : o).then(function(n) {
				if (s) {
					var c = t === "return" && o.k ? t : "next";
					if (!o.k || n.done) return r(c, n);
					n = e[c](n).value;
				}
				i(!!a.done, n);
			}, function(e) {
				r("throw", e);
			});
		} catch (e) {
			i(2, e);
		}
	}
	function i(e, i) {
		e === 2 ? t.reject(i) : t.resolve({
			value: i,
			done: e
		}), (t = t.next) ? r(t.key, t.arg) : n = null;
	}
	this._invoke = function(e, i) {
		return new Promise(function(a, o) {
			var s = {
				key: e,
				arg: i,
				resolve: a,
				reject: o,
				next: null
			};
			n ? n = n.next = s : (t = n = s, r(e, i));
		});
	}, typeof e.return != "function" && (this.return = void 0);
}
ae.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, ae.prototype.next = function(e) {
	return this._invoke("next", e);
}, ae.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, ae.prototype.return = function(e) {
	return this._invoke("return", e);
};
var oe = Object.entries, I = Object.setPrototypeOf, se = Object.isFrozen, ce = Object.getPrototypeOf, le = Object.getOwnPropertyDescriptor, ue = Object.freeze, de = Object.seal, fe = Object.create, pe = typeof Reflect < "u" && Reflect, me = pe.apply, he = pe.construct;
ue ||= function(e) {
	return e;
}, de ||= function(e) {
	return e;
}, me ||= function(e, t) {
	var n = [...arguments].slice(2);
	return e.apply(t, n);
}, he ||= function(e) {
	return new e(...[...arguments].slice(1));
};
var ge = L(Array.prototype.forEach);
Array.prototype.indexOf;
var _e = L(Array.prototype.lastIndexOf), ve = L(Array.prototype.pop), ye = L(Array.prototype.push), be = L(Array.prototype.slice), xe = L(Array.prototype.splice), Se = Array.isArray, Ce = Be(Set), we = L(Set.prototype.add), Te = L(Set.prototype.has), Ee = L(String.prototype.toLowerCase), De = L(String.prototype.toString), Oe = L(String.prototype.match), ke = L(String.prototype.replace), Ae = L(String.prototype.indexOf), je = L(String.prototype.trim), Me = L(Number.prototype.toString), Ne = L(Boolean.prototype.toString), Pe = typeof BigInt > "u" ? null : L(BigInt.prototype.toString), Fe = typeof Symbol > "u" ? null : L(Symbol.prototype.toString), Ie = L(Object.prototype.hasOwnProperty), Le = L(Object.prototype.toString), Re = L(RegExp.prototype.test), ze = Be(TypeError);
function L(e) {
	return function(t) {
		t instanceof RegExp && (t.lastIndex = 0);
		var n = [...arguments].slice(1);
		return me(e, t, n);
	};
}
function Be(e) {
	return function() {
		return he(e, [...arguments]);
	};
}
function R(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Ee;
	if (I && I(e, null), !Se(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		if (typeof i == "string") {
			let e = n(i);
			e !== i && (se(t) || (t[r] = e), i = e);
		}
		e[i] = !0;
	}
	return e;
}
function Ve(e) {
	for (let t = 0; t < e.length; t++) Ie(e, t) || (e[t] = null);
	return e;
}
function He(e) {
	let t = fe(null);
	for (let r of oe(e)) {
		var n = ie(r, 2);
		let i = n[0], a = n[1];
		Ie(e, i) && (t[i] = Se(a) ? Ve(a) : a && typeof a == "object" && a.constructor === Object ? He(a) : a);
	}
	return t;
}
function Ue(e) {
	switch (typeof e) {
		case "string": return e;
		case "number": return Me(e);
		case "boolean": return Ne(e);
		case "bigint": return Pe ? Pe(e) : "0";
		case "symbol": return Fe ? Fe(e) : "Symbol()";
		case "undefined": return Le(e);
		case "function":
		case "object": {
			if (e === null) return Le(e);
			let t = e, n = We(t, "toString");
			if (typeof n == "function") {
				let e = n(t);
				return typeof e == "string" ? e : Le(e);
			}
			return Le(e);
		}
		default: return Le(e);
	}
}
function We(e, t) {
	for (; e !== null;) {
		let n = le(e, t);
		if (n) {
			if (n.get) return L(n.get);
			if (typeof n.value == "function") return L(n.value);
		}
		e = ce(e);
	}
	function n() {
		return null;
	}
	return n;
}
function Ge(e, t) {
	for (; e !== null;) {
		let n = le(e, t);
		if (n) return n.get ? L(n.get) : null;
		e = ce(e);
	}
	return null;
}
function Ke(e) {
	try {
		return Re(e, ""), !0;
	} catch {
		return !1;
	}
}
var qe = ue(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), Je = ue(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.enterkeyhint.exportparts.filter.font.g.glyph.glyphref.hkern.image.inputmode.line.lineargradient.marker.mask.metadata.mpath.part.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), Ye = ue([
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence"
]), Xe = ue([
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
]), Ze = ue(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), Qe = ue([
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"mprescripts",
	"none"
]), $e = ue(["#text"]), et = ue(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), tt = ue(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), nt = ue(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), rt = ue([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), it = de(/{{[\w\W]*|^[\w\W]*}}/g), at = de(/<%[\w\W]*|^[\w\W]*%>/g), ot = de(/\${[\w\W]*/g), st = de(/^data-[\-\w.\u00B7-\uFFFF]+$/), ct = de(/^aria-[\-\w]+$/), lt = de(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), ut = de(/^(?:\w+script|data):/i), dt = de(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), ft = de(/^html$/i), pt = de(/^[a-z][.\w]*(-[.\w]+)+$/i), mt = de(/<[/\w!]/g), ht = de(/<[/\w]/g), gt = de(/<\/no(script|embed|frames)/i), _t = de(/\/>/i), vt = {
	element: 1,
	attribute: 2,
	text: 3,
	cdataSection: 4,
	entityReference: 5,
	entityNode: 6,
	processingInstruction: 7,
	comment: 8,
	document: 9,
	documentType: 10,
	documentFragment: 11,
	notation: 12
}, yt = ue(R({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
])), bt = function() {
	return typeof window > "u" ? null : window;
}, xt = function(e, t) {
	if (typeof e != "object" || typeof e.createPolicy != "function") return null;
	let n = null, r = "data-tt-policy-suffix";
	t && t.hasAttribute(r) && (n = t.getAttribute(r));
	let i = "dompurify" + (n ? "#" + n : "");
	try {
		return e.createPolicy(i, {
			createHTML(e) {
				return e;
			},
			createScriptURL(e) {
				return e;
			}
		});
	} catch {
		return console.warn("TrustedTypes policy " + i + " could not be created."), null;
	}
}, St = function() {
	return {
		afterSanitizeAttributes: [],
		afterSanitizeElements: [],
		afterSanitizeShadowDOM: [],
		beforeSanitizeAttributes: [],
		beforeSanitizeElements: [],
		beforeSanitizeShadowDOM: [],
		uponSanitizeAttribute: [],
		uponSanitizeElement: [],
		uponSanitizeShadowNode: []
	};
}, Ct = function(e, t, n, r) {
	return Ie(e, t) && Se(e[t]) ? R(r.base ? He(r.base) : {}, e[t], r.transform) : n;
}, wt = function(e, t, n) {
	let r = Ie(e, t) ? e[t] : void 0;
	return r && typeof r == "object" ? He(r) : n();
};
function Tt() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : bt(), t = (e) => Tt(e);
	if (t.version = "3.4.17", t.removed = [], !e || !e.document || e.document.nodeType !== vt.document || !e.Element) return t.isSupported = !1, t;
	let n = e.document, r = n, i = r.currentScript;
	e.DocumentFragment;
	let a = e.HTMLTemplateElement, o = e.Node, s = e.Element, c = e.NodeFilter;
	e.NamedNodeMap === void 0 && (e.NamedNodeMap || e.MozNamedAttrMap), e.HTMLFormElement;
	let l = e.DOMParser, u = e.trustedTypes, d = s.prototype, f = We(d, "cloneNode"), p = We(d, "remove"), m = We(d, "removeAttributeNode"), h = We(d, "nextSibling"), g = We(d, "childNodes"), _ = We(d, "parentNode"), v = We(d, "shadowRoot"), y = We(d, "attributes"), b = o && o.prototype ? We(o.prototype, "nodeType") : null, x = o && o.prototype ? We(o.prototype, "nodeName") : null, S = o && o.prototype ? We(o.prototype, "ownerDocument") : null, C = function(e) {
		return b ? b(e) : e.nodeType;
	}, w = function(e) {
		return x ? x(e) : e.nodeName;
	}, T = Ge(d, "namespaceURI"), E = function(e) {
		return T ? T(e) : e.namespaceURI;
	};
	if (typeof a == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let D, O = "", k, A = !1, j = 0, ee = function() {
		if (j > 0) throw ze("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, M = function(e) {
		ee(), j++;
		try {
			return D.createHTML(e);
		} finally {
			j--;
		}
	}, te = function(e) {
		ee(), j++;
		try {
			return D.createScriptURL(e);
		} finally {
			j--;
		}
	}, N = function() {
		return A ||= (k = xt(u, i), !0), k;
	}, P = n, ne = P.implementation, re = P.createNodeIterator, ie = P.createDocumentFragment, F = P.getElementsByTagName, ae = r.importNode, I = St();
	t.isSupported = typeof oe == "function" && typeof _ == "function" && ne && ne.createHTMLDocument !== void 0;
	let se = it, ce = at, le = ot, pe = st, me = ct, he = ut, Me = dt, Ne = pt, Pe = lt, Fe = null, Le = R({}, [
		...qe,
		...Je,
		...Ye,
		...Ze,
		...$e
	]), L = null, Be = R({}, [
		...et,
		...tt,
		...nt,
		...rt
	]), Ve = Object.seal(fe(null, {
		tagNameCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeNameCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		allowCustomizedBuiltInElements: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: !1
		}
	})), Et = null, Dt = null, Ot = Object.seal(fe(null, {
		tagCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		}
	})), kt = !0, At = !0, jt = !1, Mt = !0, Nt = !1, Pt = !0, Ft = !1, It = !1, Lt = null, Rt = null, zt = !1, Bt = !1, Vt = !1, Ht = !1, z = !0, Ut = !1, Wt = "user-content-", Gt = !0, Kt = !1, qt = null, Jt = {}, Yt = null, Xt = R({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), Zt = null, Qt = R({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), $t = null, en = R({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns"
	]), tn = "http://www.w3.org/1998/Math/MathML", nn = "http://www.w3.org/2000/svg", rn = "http://www.w3.org/1999/xhtml", an = rn, on = !1, sn = null, cn = R({}, [
		tn,
		nn,
		rn
	], De), ln = ue([
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	]), un = R({}, ln), dn = ue(["annotation-xml"]), fn = R({}, dn), pn = R({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), mn = null, hn = ["application/xhtml+xml", "text/html"], gn = null, _n = null, vn = n.createElement("form"), yn = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, bn = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		if (_n && _n === e) return;
		e && typeof e == "object" || (e = {}), e = He(e), mn = hn.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, gn = mn === "application/xhtml+xml" ? De : Ee, Fe = Ct(e, "ALLOWED_TAGS", Le, { transform: gn }), L = Ct(e, "ALLOWED_ATTR", Be, { transform: gn }), sn = Ct(e, "ALLOWED_NAMESPACES", cn, { transform: De }), $t = Ct(e, "ADD_URI_SAFE_ATTR", en, {
			transform: gn,
			base: en
		}), Zt = Ct(e, "ADD_DATA_URI_TAGS", Qt, {
			transform: gn,
			base: Qt
		}), Yt = Ct(e, "FORBID_CONTENTS", Xt, { transform: gn }), Et = Ct(e, "FORBID_TAGS", He({}), { transform: gn }), Dt = Ct(e, "FORBID_ATTR", He({}), { transform: gn }), Jt = Ie(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? He(e.USE_PROFILES) : e.USE_PROFILES : !1, kt = e.ALLOW_ARIA_ATTR !== !1, At = e.ALLOW_DATA_ATTR !== !1, jt = e.ALLOW_UNKNOWN_PROTOCOLS || !1, Mt = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Nt = e.SAFE_FOR_TEMPLATES || !1, Pt = e.SAFE_FOR_XML !== !1, Ft = e.WHOLE_DOCUMENT || !1, Bt = e.RETURN_DOM || !1, Vt = e.RETURN_DOM_FRAGMENT || !1, Ht = e.RETURN_TRUSTED_TYPE || !1, zt = e.FORCE_BODY || !1, z = e.SANITIZE_DOM !== !1, Ut = e.SANITIZE_NAMED_PROPS || !1, Gt = e.KEEP_CONTENT !== !1, Kt = e.IN_PLACE || !1, Pe = Ke(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : lt, an = typeof e.NAMESPACE == "string" ? e.NAMESPACE : rn, un = wt(e, "MATHML_TEXT_INTEGRATION_POINTS", () => R({}, ln)), fn = wt(e, "HTML_INTEGRATION_POINTS", () => R({}, dn));
		let t = wt(e, "CUSTOM_ELEMENT_HANDLING", () => fe(null));
		if (Ve = fe(null), Ie(t, "tagNameCheck") && yn(t.tagNameCheck) && (Ve.tagNameCheck = t.tagNameCheck), Ie(t, "attributeNameCheck") && yn(t.attributeNameCheck) && (Ve.attributeNameCheck = t.attributeNameCheck), Ie(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (Ve.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), de(Ve), Nt && (At = !1), Vt && (Bt = !0), Jt && (Fe = R({}, $e), L = fe(null), Jt.html === !0 && (R(Fe, qe), R(L, et)), Jt.svg === !0 && (R(Fe, Je), R(L, tt), R(L, rt)), Jt.svgFilters === !0 && (R(Fe, Ye), R(L, tt), R(L, rt)), Jt.mathMl === !0 && (R(Fe, Ze), R(L, nt), R(L, rt))), Ot.tagCheck = null, Ot.attributeCheck = null, Ie(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? Ot.tagCheck = e.ADD_TAGS : Se(e.ADD_TAGS) && (Fe === Le && (Fe = He(Fe)), R(Fe, e.ADD_TAGS, gn))), Ie(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? Ot.attributeCheck = e.ADD_ATTR : Se(e.ADD_ATTR) && (L === Be && (L = He(L)), R(L, e.ADD_ATTR, gn))), Ie(e, "ADD_FORBID_CONTENTS") && Se(e.ADD_FORBID_CONTENTS) && (Yt === Xt && (Yt = He(Yt)), R(Yt, e.ADD_FORBID_CONTENTS, gn)), Gt && (Fe["#text"] = !0), Ft && R(Fe, [
			"html",
			"head",
			"body"
		]), Fe.table && (R(Fe, ["tbody"]), delete Et.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw ze("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw ze("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = D;
			D = e.TRUSTED_TYPES_POLICY;
			try {
				O = M("");
			} catch (e) {
				throw D = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (D = void 0, O = "") : (D === void 0 && (D = N()), D && typeof O == "string" && (O = M("")));
		ue && ue(e), _n = e;
	}, xn = R({}, [
		...Je,
		...Ye,
		...Xe
	]), Sn = R({}, [...Ze, ...Qe]), Cn = function(e, t, n) {
		return t.namespaceURI === rn ? e === "svg" : t.namespaceURI === tn ? e === "svg" && (n === "annotation-xml" || un[n]) : !!xn[e];
	}, wn = function(e, t, n) {
		return t.namespaceURI === rn ? e === "math" : t.namespaceURI === nn ? e === "math" && fn[n] : !!Sn[e];
	}, Tn = function(e, t, n) {
		return t.namespaceURI === nn && !fn[n] || t.namespaceURI === tn && !un[n] ? !1 : !Sn[e] && (pn[e] || !xn[e]);
	}, En = function(e) {
		let t = E(e), n = Ee(w(e)), r = _(e), i, a;
		return r && C(r) === vt.element ? (i = { namespaceURI: E(r) }, a = Ee(w(r))) : (i = { namespaceURI: an }, a = "template"), sn[t] ? t === nn ? Cn(n, i, a) : t === tn ? wn(n, i, a) : t === rn ? Tn(n, i, a) : !!(mn === "application/xhtml+xml" && sn[t]) : !1;
	}, Dn = function(e) {
		ye(t.removed, { element: e });
		try {
			_(e).removeChild(e);
		} catch {
			if (p(e), !_(e)) throw ze("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		}
	}, On = function(e, t, n) {
		try {
			m(e, t);
		} catch {
			try {
				e.removeAttribute(n);
			} catch {}
		}
	}, kn = function(e) {
		Nn(e);
		let t = g(e);
		t && ge(be(t), (e) => {
			try {
				p(e);
			} catch {}
		});
		let n = C(e) === vt.element ? y(e) : null;
		if (n) for (let t = n.length - 1; t >= 0; --t) {
			let r = n[t], i = r && r.name;
			typeof i == "string" && On(e, r, i);
		}
	}, An = function(e, n, r) {
		if (!r) try {
			r = n.getAttributeNode(e);
		} catch {
			r = null;
		}
		ye(t.removed, {
			attribute: r || null,
			from: n
		});
		try {
			r ? m(n, r) : n.removeAttribute(e);
		} catch {
			try {
				n.removeAttribute(e);
			} catch {}
		}
		if (e === "is") {
			if (Bt || Vt) try {
				Dn(n);
			} catch {}
			else try {
				n.setAttribute(e, "");
			} catch {}
		}
	}, jn = function(e) {
		let t = y(e);
		if (t) for (let n = t.length - 1; n >= 0; --n) {
			let r = t[n], i = r && r.name;
			typeof i != "string" || L[gn(i)] || On(e, r, i);
		}
	}, Mn = function(e, t) {
		let n = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r = [e];
		for (; r.length > 0;) {
			let e = r.pop();
			if (t(e) === !1) continue;
			if (n && C(e) === vt.element) {
				let t = v(e);
				qn(t) && r.push(t);
			}
			let i = g(e);
			if (i) for (let e = i.length - 1; e >= 0; --e) r.push(i[e]);
		}
	}, Nn = function(e) {
		Mn(e, (e) => {
			C(e) === vt.element && jn(e);
		});
	}, Pn = function(e) {
		let t = [];
		return Mn(e, (e) => {
			t.push(e);
		}, !0), t;
	}, Fn = function(e, t) {
		let n = Ce();
		ge(Pn(e), (e) => {
			C(e) === vt.element && we(n, e);
		}), ge(t, (e) => {
			C(e) === vt.element && !Te(n, e) && jn(e);
		});
	}, In = function(e, n) {
		let r = !1;
		return ge(t.removed, (t) => {
			t.element && (r ||= t.element === e, Nn(t.element));
		}), Fn(e, n), r;
	}, Ln = function(e, t) {
		let n = qt, r = null, i = () => (r || (r = Ce(), ge(t, (e) => {
			we(r, e);
		})), r);
		for (let t = 0;; t++) {
			let r = Pn(e), a = [e], o = !1;
			if (ge(r, (e) => {
				C(e) === vt.documentFragment ? ye(a, e) : !o && !Te(n, e) && (o = Te(i(), e));
			}), !o) return;
			if (t >= 8) throw ze("the tree kept changing during in-place sanitization; refusing to return it");
			ge(a, (t, n) => {
				Rn(t, n > 0, e, i());
			});
		}
	}, Rn = function(e, t, n, r) {
		let i = Un(e), a;
		for (; a = i.nextNode();) Te(r, a) && !Te(qt, a) && (t && Yn(I.uponSanitizeShadowNode, a, null), tr(a, n), cr(a, n), qn(a.content) && lr(a.content));
	}, zn = function(e) {
		qt && we(qt, e);
	}, Bn = function(e, t) {
		return Pt ? e === "patchsrc" || e === "for" && t !== "label" && t !== "output" : !1;
	}, Vn = function(e) {
		Pt && Mn(e, (e) => {
			let t = C(e);
			if (t === vt.processingInstruction || t === vt.comment && Re(ht, e.data)) {
				try {
					p(e);
				} catch {}
				return !1;
			}
			if (t === vt.element) {
				let t = e, n = gn(w(e));
				try {
					t.hasAttribute && t.hasAttribute("patchsrc") && t.removeAttribute("patchsrc"), t.hasAttribute && t.hasAttribute("for") && Bn("for", n) && t.removeAttribute("for");
				} catch {}
			}
			return !0;
		});
	}, Hn = function(e) {
		let t = null, r = null;
		if (zt) e = "<remove></remove>" + e;
		else {
			let t = Oe(e, /^[\r\n\t ]+/);
			r = t && t[0];
		}
		mn === "application/xhtml+xml" && an === rn && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = D ? M(e) : e;
		if (an === rn) try {
			t = new l().parseFromString(i, mn);
		} catch {}
		if (!t || !t.documentElement) {
			t = ne.createDocument(an, "template", null);
			try {
				t.documentElement.innerHTML = on ? O : i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null), an === rn ? F.call(t, Ft ? "html" : "body")[0] : Ft ? t.documentElement : a;
	}, Un = function(e) {
		let t = S ? S(e) : e.ownerDocument;
		return re.call(t || e, e, c.SHOW_ELEMENT | c.SHOW_COMMENT | c.SHOW_TEXT | c.SHOW_PROCESSING_INSTRUCTION | c.SHOW_CDATA_SECTION, null);
	}, Wn = function(e) {
		return e = ke(e, se, " "), e = ke(e, ce, " "), e = ke(e, le, " "), e;
	}, B = function(e) {
		Gn(e);
		let t = e.querySelectorAll?.call(e, "template");
		t && ge(t, (e) => {
			qn(e.content) && B(e.content);
		});
	}, Gn = function(e) {
		e.normalize();
		let t = S ? S(e) : e.ownerDocument, n = re.call(t || e, e, c.SHOW_TEXT | c.SHOW_COMMENT | c.SHOW_CDATA_SECTION | c.SHOW_PROCESSING_INSTRUCTION, null), r = n.nextNode();
		for (; r;) r.data = Wn(r.data), r = n.nextNode();
	}, Kn = function(e) {
		let t = x ? x(e) : null;
		return typeof t != "string" || gn(t) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== y(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== b(e) || e.childNodes !== g(e);
	}, qn = function(e) {
		if (!b || typeof e != "object" || !e) return !1;
		try {
			return b(e) === vt.documentFragment;
		} catch {
			return !1;
		}
	}, Jn = function(e) {
		if (!b || typeof e != "object" || !e) return !1;
		try {
			return typeof b(e) == "number";
		} catch {
			return !1;
		}
	};
	function Yn(e, n, r) {
		e.length !== 0 && ge(e, (e) => {
			e.call(t, n, r, _n);
		});
	}
	let Xn = function(e, t) {
		return !!(Pt && e.hasChildNodes() && !Jn(e.firstElementChild) && Re(mt, e.textContent) && Re(mt, e.innerHTML) || Pt && yt[t] && C(e) === vt.element && E(e) === rn && (Jn(e.firstElementChild) || typeof e.textContent == "string" && Re(mt, e.textContent)) || e.nodeType === vt.processingInstruction || Pt && e.nodeType === vt.comment && Re(ht, e.data));
	}, Zn = function(e, t) {
		return e instanceof RegExp ? Re(e, t) : e instanceof Function && !!e(t, ...[...arguments].slice(2));
	}, Qn = function(e, t, n) {
		if (!Et[t] && ir(t) && Zn(Ve.tagNameCheck, t)) return !1;
		if (Gt && !Yt[t] && !Yt[Ee(t)]) {
			let t = _(e), r = g(e);
			if (r && t) {
				let i = r.length;
				for (let a = i - 1; a >= 0; --a) {
					let i = e === n ? f(r[a], !0) : r[a];
					t.insertBefore(i, h(e));
				}
			}
		}
		return Dn(e), !0;
	}, $n = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? He(t) : t;
	}, er = function(e, t) {
		return e === t || _(e) !== null ? !1 : (Kt && Nn(e), !0);
	}, tr = function(e, n) {
		if (zn(e), Yn(I.beforeSanitizeElements, e, null), er(e, n)) return !0;
		if (Kn(e)) return Dn(e), !0;
		let r = gn(w(e));
		if (Fe = $n(I.uponSanitizeElement, Fe, Le, Lt), Yn(I.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: Fe
		}), er(e, n)) return !0;
		if (Xn(e, r)) return Dn(e), !0;
		if (Et[r] || !(Ot.tagCheck instanceof Function && Ot.tagCheck(r)) && !Fe[r]) {
			let t = Qn(e, r, n);
			return t === !1 && (Yn(I.afterSanitizeElements, e, null), er(e, n)) ? !0 : t;
		}
		if (C(e) === vt.element && !En(e) || (r === "noscript" || r === "noembed" || r === "noframes") && Re(gt, e.innerHTML)) return Dn(e), !0;
		if (Nt && e.nodeType === vt.text) {
			let n = Wn(e.textContent);
			e.textContent !== n && (ye(t.removed, { element: e.cloneNode() }), e.textContent = n);
		}
		return Yn(I.afterSanitizeElements, e, null), er(e, n);
	}, nr = function(e, t, r) {
		if (Dt[t] || Bn(t, e) || z && (t === "id" || t === "name") && (r in n || r in vn)) return !1;
		let i = L[t] || Ot.attributeCheck instanceof Function && Ot.attributeCheck(t, e);
		return At && Re(pe, t) || kt && Re(me, t) ? !0 : i ? $t[t] || Re(Pe, ke(r, Me, "")) || (t === "src" || t === "xlink:href" || t === "href") && e !== "script" && Ae(r, "data:") === 0 && Zt[e] || jt && !Re(he, ke(r, Me, "")) ? !0 : !r : ir(e) && Zn(Ve.tagNameCheck, e) && Zn(Ve.attributeNameCheck, t, e) || t === "is" && Ve.allowCustomizedBuiltInElements && Zn(Ve.tagNameCheck, r);
	}, rr = R({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), ir = function(e) {
		return !rr[Ee(e)] && Re(Ne, e);
	}, ar = function(e, t, n, r) {
		if (D && typeof u == "object" && typeof u.getAttributeType == "function" && !n) switch (u.getAttributeType(e, t)) {
			case "TrustedHTML": return M(r);
			case "TrustedScriptURL": return te(r);
		}
		return r;
	}, or = function(e, t, n, r) {
		try {
			return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !Kn(e) || (Dn(e), !1);
		} catch {
			return An(t, e), !1;
		}
	}, sr = function(e, t) {
		return Pt && Re(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, t) ? !0 : Ee(e) === "attributename" && Oe(t, "href") !== null;
	}, cr = function(e, n) {
		if (Yn(I.beforeSanitizeAttributes, e, null), er(e, n)) return;
		let r = e.attributes;
		if (!r || Kn(e)) return;
		L = $n(I.uponSanitizeAttribute, L, Be, Rt);
		let i = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: L,
			forceKeepAttr: void 0
		}, a = r.length, o = gn(e.nodeName);
		for (; a--;) {
			let n = r[a], s = n.name, c = n.namespaceURI, l = n.value, u = gn(s), d = l, f = s === "value" ? d : je(d), p = !1;
			i.attrName = u, i.attrValue = f, i.keepAttr = !0, i.forceKeepAttr = void 0, Yn(I.uponSanitizeAttribute, e, i), f = i.attrValue, Ut && (u === "id" || u === "name") && Ae(f, Wt) !== 0 && (An(s, e, n), f = Wt + f, p = !0), sr(s, f) ? An(s, e, n) : i.forceKeepAttr || (i.keepAttr ? !Mt && Re(_t, f) ? An(s, e, n) : (Nt && (f = Wn(f)), nr(o, u, f) ? (f = ar(o, u, c, f), f !== d && or(e, s, c, f) && p && ve(t.removed)) : An(s, e, n)) : An(s, e, n));
		}
		Yn(I.afterSanitizeAttributes, e, null), er(e, n);
	}, lr = function(e) {
		let t = null, n = Un(e);
		for (Yn(I.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if (Yn(I.uponSanitizeShadowNode, t, null), tr(t, e), cr(t, e), qn(t.content) && lr(t.content), C(t) === vt.element) {
			let e = v(t);
			qn(e) && (ur(e), lr(e));
		}
		Nt && Gn(e), Yn(I.afterSanitizeShadowDOM, e, null);
	}, ur = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				lr(e.shadow);
				continue;
			}
			let n = e.node, r = C(n) === vt.element, i = g(n);
			if (i) for (let e = i.length - 1; e >= 0; --e) t.push({
				node: i[e],
				shadow: null
			});
			if (r) {
				let e = x ? x(n) : null;
				if (typeof e == "string" && gn(e) === "template") {
					let e = n.content;
					qn(e) && t.push({
						node: e,
						shadow: null
					});
				}
			}
			if (r) {
				let e = v(n);
				qn(e) && t.push({
					node: null,
					shadow: e
				}, {
					node: e,
					shadow: null
				});
			}
		}
	};
	return t.sanitize = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = null, a = null, o = null, s = null;
		if (on = !e, on && (e = "<!-->"), typeof e != "string" && !Jn(e) && (e = Ue(e), typeof e != "string")) throw ze("dirty is not a string, aborting");
		if (!t.isSupported) return e;
		It ? (Fe = Lt, L = Rt) : bn(n), (I.uponSanitizeElement.length > 0 || I.uponSanitizeAttribute.length > 0) && (Fe = He(Fe)), I.uponSanitizeAttribute.length > 0 && (L = He(L)), t.removed = [];
		let c = Kt && typeof e != "string" && Jn(e), l = [], u = qt;
		if (c) {
			Vn(e);
			let t = w(e);
			if (typeof t == "string") {
				let n = gn(t);
				if (!Fe[n] || Et[n]) throw kn(e), ze("root node is forbidden and cannot be sanitized in-place");
			}
			if (Kn(e)) throw kn(e), ze("root node is clobbered and cannot be sanitized in-place");
			l = Pn(e), qt = Ce();
		} else if (Jn(e)) i = Hn("<!---->"), a = i.ownerDocument.importNode(e, !0), a.nodeType === vt.element && a.nodeName === "BODY" || a.nodeName === "HTML" ? i = a : i.appendChild(a), ur(i);
		else {
			if (!Bt && !Nt && !Ft && e.indexOf("<") === -1) return D && Ht ? M(e) : e;
			if (i = Hn(e), !i) return Bt ? null : Ht ? O : "";
		}
		i && zt && Dn(i.firstChild);
		let d = c ? e : i;
		try {
			c && ur(e);
			let t = Un(d);
			for (; o = t.nextNode();) tr(o, d), cr(o, d), qn(o.content) && lr(o.content);
			c && Ln(e, l);
		} catch (t) {
			throw c && (kn(e), In(e, l)), t;
		} finally {
			qt = u;
		}
		if (c) {
			if (In(e, l)) throw ze("a node selected for removal could not be safely returned; refusing to sanitize in place");
			return Nt && B(e), e;
		}
		if (Bt) {
			if (Nt && B(i), Vt) for (s = ie.call(i.ownerDocument); i.firstChild;) s.appendChild(i.firstChild);
			else s = i;
			return (L.shadowroot || L.shadowrootmode) && (s = ae.call(r, s, !0)), s;
		}
		let f = Ft ? i.outerHTML : i.innerHTML;
		return Ft && Fe["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && Re(ft, i.ownerDocument.doctype.name) && (f = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + f), Nt && (f = Wn(f)), D && Ht ? M(f) : f;
	}, t.setConfig = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		bn(e), It = !0, Lt = Fe, Rt = L;
	}, t.clearConfig = function() {
		_n = null, It = !1, Lt = null, Rt = null, D = k, O = "";
	}, t.isValidAttribute = function(e, t, n) {
		_n || bn({});
		let r = gn(e), i = gn(t);
		return typeof n == "string" && (sr(t, n) || !Mt && Re(_t, n)) ? !1 : nr(r, i, n);
	}, t.addHook = function(e, t) {
		typeof t == "function" && Ie(I, e) && ye(I[e], t);
	}, t.removeHook = function(e, t) {
		if (Ie(I, e)) {
			if (t !== void 0) {
				let n = _e(I[e], t);
				return n === -1 ? void 0 : xe(I[e], n, 1)[0];
			}
			return ve(I[e]);
		}
	}, t.removeHooks = function(e) {
		Ie(I, e) && (I[e] = []);
	}, t.removeAllHooks = function() {
		I = St();
	}, t;
}
var Et = Tt(), Dt = /%{2}{\s*(?:(\w+)\s*:|(\w+))\s*(?:(\w+)|((?:(?!}%{2}).|\r?\n)*))?\s*(?:}%{2})?/gi, Ot = /\s/, kt = /* @__PURE__ */ r((e) => {
	let t = "", n = 0, r = 0;
	for (; r < e.length;) {
		let i = e.indexOf("%%", r);
		if (i === -1) break;
		let a = e.indexOf("\n", i);
		if (a === -1) break;
		let o = i;
		for (; o > n && Ot.test(e[o - 1]);) o--;
		t += e.slice(n, o) + "\n", n = a + 1, r = n;
	}
	return t + e.slice(n);
}, "stripAnyComments"), At = /* @__PURE__ */ r((e) => e === "\n" || e === "\r", "isLineBreak"), jt = /* @__PURE__ */ r((e, t) => {
	let n = -1;
	for (let r = t; r < e.length && Ot.test(e[r]); r++) At(e[r]) && (n = r);
	return n;
}, "lastLineBreakInWhitespaceRun"), Mt = /* @__PURE__ */ r((e) => {
	let t = 0;
	for (; t < e.length && Ot.test(e[t]) && !At(e[t]);) t++;
	let n = e.slice(0, t);
	if (!e.startsWith("---", t)) return;
	let i = [];
	for (let n = t + 3; n < e.length && Ot.test(e[n]); n++) At(e[n]) && i.push(n);
	if (i.length === 0) return;
	let a = `${n}---`, o = /* @__PURE__ */ r((t) => At(e[t]) && e.startsWith(a, t + 1) ? jt(e, t + 1 + a.length) : -1, "closingEnd"), s = i[0] + 1, c = -1;
	for (let t = s; t < e.length; t++) o(t) !== -1 && (c = t);
	if (c === -1) return;
	let l = i[0];
	for (let e of i) e < c && (l = e);
	let u = l + 1;
	for (let t = u; t <= c; t++) {
		let r = o(t);
		if (r !== -1) return {
			indent: n,
			body: e.slice(u, t),
			length: r + 1
		};
	}
}, "matchFrontMatter"), Nt = class extends Error {
	static {
		r(this, "UnknownDiagramError");
	}
	constructor(e) {
		super(e), this.name = "UnknownDiagramError";
	}
}, Pt = {}, Ft = /* @__PURE__ */ r(function(e, t) {
	let n = Mt(e);
	e = kt((n ? e.slice(n.length) : e).replace(Dt, ""));
	for (let [n, { detector: r }] of Object.entries(Pt)) if (r(e, t)) return n;
	throw new Nt(`No diagram type detected matching given configuration for text: ${e}`);
}, "detectType"), It = /* @__PURE__ */ r((...e) => {
	for (let { id: t, detector: n, loader: r } of e) Lt(t, n, r);
}, "registerLazyLoadedDiagrams"), Lt = /* @__PURE__ */ r((e, t, n) => {
	Pt[e] && c.warn(`Detector with key ${e} already exists. Overwriting.`), Pt[e] = {
		detector: t,
		loader: n
	}, c.debug(`Detector with key ${e} added${n ? " with loader" : ""}`);
}, "addDetector"), Rt = /* @__PURE__ */ r((e) => Pt[e].loader, "getDiagramLoader"), zt = /* @__PURE__ */ r((e, t, { depth: n = 2 } = {}) => {
	let r = { depth: n };
	if (Array.isArray(t) && !Array.isArray(e)) return t.forEach((t) => zt(e, t, r)), e;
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
				}), r[t] === void 0 && (r[t] = Array.isArray(i) ? [] : {}), typeof r[t] == "object" && (r[t] = zt(r[t], i, { depth: n - 1 }));
			} else typeof r[t] != "object" && (Object.hasOwn(e, t) ? r[t] = i : Object.defineProperty(e, t, {
				value: i,
				writable: !0,
				enumerable: !0,
				configurable: !0
			}));
		});
	}
	return e;
}, "assignWithDepth"), Bt = zt, Vt = "#ffffff", Ht = "#f2f2f2", z = /* @__PURE__ */ r((e, t) => t ? j(e, {
	s: -40,
	l: 10
}) : j(e, {
	s: -40,
	l: -10
}), "mkBorder"), Ut = /* @__PURE__ */ r((e) => typeof e == "object" && !!e && !Array.isArray(e), "isPlainObject"), Wt = /* @__PURE__ */ r((e, t) => Ut(e) && Ut(t) ? {
	...e,
	...t
} : t, "applyOverride"), Gt = class {
	static {
		r(this, "Theme");
	}
	constructor() {
		this.background = "#f4f4f4", this.primaryColor = "#fff4dd", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#333", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.fontFamily = "\"trebuchet ms\", verdana, arial, sans-serif", this.fontSize = "16px", this.useGradient = !0, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,1))";
	}
	updateColors() {
		if (this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#333"), this.secondaryColor = this.secondaryColor || j(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || j(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || z(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || z(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || z(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || z(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#333", this.secondaryTextColor = this.secondaryTextColor || M(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || M(this.tertiaryColor), this.lineColor = this.lineColor || M(this.background), this.arrowheadColor = this.arrowheadColor || M(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? A(this.secondaryColor, 30) : this.secondaryColor), this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || A(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || M(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.sectionBkgColor = this.sectionBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || this.secondaryColor, this.sectionBkgColor2 = this.sectionBkgColor2 || this.primaryColor, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || k(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.vertLineColor = this.vertLineColor || "navy", this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.noteFontWeight = this.noteFontWeight || "normal", this.fontWeight = this.fontWeight || "normal", this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.darkMode ? (this.rowOdd = this.rowOdd || A(this.mainBkg, 5) || "#ffffff", this.rowEven = this.rowEven || A(this.mainBkg, 10)) : (this.rowOdd = this.rowOdd || k(this.mainBkg, 75) || "#ffffff", this.rowEven = this.rowEven || k(this.mainBkg, 5)), this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || this.tertiaryColor, this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || j(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || j(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || j(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || j(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || j(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || j(this.primaryColor, {
			h: 210,
			l: 150
		}), this.cScale9 = this.cScale9 || j(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || j(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || j(this.primaryColor, { h: 330 }), this.darkMode) for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = A(this["cScale" + e], 75);
		else for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = A(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || M(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || k(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let e = this.darkMode ? -4 : -1;
		for (let t = 0; t < 5; t++) this["surface" + t] = this["surface" + t] || j(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (5 + t * 3)
		}), this["surfacePeer" + t] = this["surfacePeer" + t] || j(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (8 + t * 3)
		});
		this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || this.primaryColor, this.fillType1 = this.fillType1 || this.secondaryColor, this.fillType2 = this.fillType2 || j(this.primaryColor, { h: 64 }), this.fillType3 = this.fillType3 || j(this.secondaryColor, { h: 64 }), this.fillType4 = this.fillType4 || j(this.primaryColor, { h: -64 }), this.fillType5 = this.fillType5 || j(this.secondaryColor, { h: -64 }), this.fillType6 = this.fillType6 || j(this.primaryColor, { h: 128 }), this.fillType7 = this.fillType7 || j(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || j(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || j(this.secondaryColor, { l: -10 }), this.pie6 = this.pie6 || j(this.tertiaryColor, { l: -10 }), this.pie7 = this.pie7 || j(this.primaryColor, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || j(this.primaryColor, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || j(this.primaryColor, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || j(this.primaryColor, {
			h: 60,
			l: -20
		}), this.pie11 = this.pie11 || j(this.primaryColor, {
			h: -60,
			l: -20
		}), this.pie12 = this.pie12 || j(this.primaryColor, {
			h: 120,
			l: -10
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.venn1 = this.venn1 ?? j(this.primaryColor, { l: -30 }), this.venn2 = this.venn2 ?? j(this.secondaryColor, { l: -30 }), this.venn3 = this.venn3 ?? j(this.tertiaryColor, { l: -30 }), this.venn4 = this.venn4 ?? j(this.primaryColor, {
			h: 60,
			l: -30
		}), this.venn5 = this.venn5 ?? j(this.primaryColor, {
			h: -60,
			l: -30
		}), this.venn6 = this.venn6 ?? j(this.secondaryColor, {
			h: 60,
			l: -30
		}), this.venn7 = this.venn7 ?? j(this.primaryColor, {
			h: 120,
			l: -30
		}), this.venn8 = this.venn8 ?? j(this.secondaryColor, {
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
		}, this.archEdgeColor = this.archEdgeColor || "#777", this.archEdgeArrowColor = this.archEdgeArrowColor || "#777", this.archEdgeWidth = this.archEdgeWidth || "3", this.archGroupBorderColor = this.archGroupBorderColor || "#000", this.archGroupBorderWidth = this.archGroupBorderWidth || "2px", this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || j(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || j(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || j(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || j(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || j(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || j(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || D(this.quadrant1Fill) ? k(this.quadrant1Fill) : A(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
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
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? A(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || j(this.primaryColor, { h: -30 }), this.git4 = this.git4 || j(this.primaryColor, { h: -60 }), this.git5 = this.git5 || j(this.primaryColor, { h: -90 }), this.git6 = this.git6 || j(this.primaryColor, { h: 60 }), this.git7 = this.git7 || j(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = k(this.git0, 25), this.git1 = k(this.git1, 25), this.git2 = k(this.git2, 25), this.git3 = k(this.git3, 25), this.git4 = k(this.git4, 25), this.git5 = k(this.git5, 25), this.git6 = k(this.git6, 25), this.git7 = k(this.git7, 25)) : (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Vt, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ht, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor;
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
			this[t] = Wt(this[t], e[t]);
		}), Object.hasOwn(e, "nodeBorder") && !Object.hasOwn(e, "useGradient") && (this.useGradient = !1);
	}
}, Kt = /* @__PURE__ */ r((e) => {
	let t = new Gt();
	return t.calculate(e), t;
}, "getThemeVariables"), qt = class {
	static {
		r(this, "Theme");
	}
	constructor() {
		this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = k(this.primaryColor, 16), this.tertiaryColor = j(this.primaryColor, { h: -160 }), this.primaryBorderColor = M(this.background), this.secondaryBorderColor = z(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = z(this.tertiaryColor, this.darkMode), this.primaryTextColor = M(this.primaryColor), this.secondaryTextColor = M(this.secondaryColor), this.tertiaryTextColor = M(this.tertiaryColor), this.lineColor = M(this.background), this.textColor = M(this.background), this.mainBkg = "#1f2020", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = k(M("#323D47"), 10), this.lineColor = "calculated", this.border1 = "#ccc", this.border2 = C(255, 255, 255, .25), this.arrowheadColor = "calculated", this.fontFamily = "\"trebuchet ms\", verdana, arial, sans-serif", this.fontSize = "16px", this.labelBackground = "#181818", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "#F9FFFE", this.edgeLabelBackground = "calculated", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "calculated", this.actorLineColor = "calculated", this.signalColor = "calculated", this.signalTextColor = "calculated", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "calculated", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "#fff5ad", this.noteTextColor = "calculated", this.activationBorderColor = "calculated", this.activationBkgColor = "calculated", this.sequenceNumberColor = "black", this.clusterBkg = "#302F3D", this.sectionBkgColor = A("#EAE8D9", 30), this.altSectionBkgColor = "calculated", this.sectionBkgColor2 = "#EAE8D9", this.excludeBkgColor = A(this.sectionBkgColor, 10), this.taskBorderColor = C(255, 255, 255, 70), this.taskBkgColor = "calculated", this.taskTextColor = "calculated", this.taskTextLightColor = "calculated", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = C(255, 255, 255, 50), this.activeTaskBkgColor = "#81B1DB", this.gridColor = "calculated", this.doneTaskBkgColor = "calculated", this.doneTaskBorderColor = "grey", this.critBorderColor = "#E83737", this.critBkgColor = "#E83737", this.taskTextDarkColor = "calculated", this.todayLineColor = "#DB5757", this.vertLineColor = "#00BFFF", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.rowOdd = this.rowOdd || k(this.mainBkg, 5) || "#ffffff", this.rowEven = this.rowEven || A(this.mainBkg, 10), this.labelColor = "calculated", this.errorBkgColor = "#a44141", this.errorTextColor = "#ddd", this.useGradient = !0, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,1))", this.noteFontWeight = this.noteFontWeight || "normal", this.fontWeight = this.fontWeight || "normal";
	}
	updateColors() {
		this.secondBkg = k(this.mainBkg, 16), this.lineColor = this.mainContrastColor, this.arrowheadColor = this.mainContrastColor, this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.edgeLabelBackground = k(this.labelBackground, 25), this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = this.border1, this.actorBkg = this.mainBkg, this.actorTextColor = this.mainContrastColor, this.actorLineColor = this.actorBorder, this.signalColor = this.mainContrastColor, this.signalTextColor = this.mainContrastColor, this.labelBoxBkgColor = this.actorBkg, this.labelBoxBorderColor = this.actorBorder, this.labelTextColor = this.mainContrastColor, this.loopTextColor = this.mainContrastColor, this.noteBorderColor = this.secondaryBorderColor, this.noteBkgColor = this.secondBkg, this.noteTextColor = this.secondaryTextColor, this.activationBorderColor = this.border1, this.activationBkgColor = this.secondBkg, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.background, this.taskBkgColor = k(this.mainBkg, 23), this.taskTextColor = this.darkTextColor, this.taskTextLightColor = this.mainContrastColor, this.taskTextOutsideColor = this.taskTextLightColor, this.gridColor = this.mainContrastColor, this.doneTaskBkgColor = this.mainContrastColor, this.taskTextDarkColor = M(this.doneTaskBkgColor), this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#555", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.primaryBorderColor, this.specialStateColor = "#f4f4f4", this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = j(this.primaryColor, { h: 64 }), this.fillType3 = j(this.secondaryColor, { h: 64 }), this.fillType4 = j(this.primaryColor, { h: -64 }), this.fillType5 = j(this.secondaryColor, { h: -64 }), this.fillType6 = j(this.primaryColor, { h: 128 }), this.fillType7 = j(this.secondaryColor, { h: 128 }), this.cScale1 = this.cScale1 || "#0b0000", this.cScale2 = this.cScale2 || "#4d1037", this.cScale3 = this.cScale3 || "#3f5258", this.cScale4 = this.cScale4 || "#4f2f1b", this.cScale5 = this.cScale5 || "#6e0a0a", this.cScale6 = this.cScale6 || "#3b0048", this.cScale7 = this.cScale7 || "#995a01", this.cScale8 = this.cScale8 || "#154706", this.cScale9 = this.cScale9 || "#161722", this.cScale10 = this.cScale10 || "#00296f", this.cScale11 = this.cScale11 || "#01629c", this.cScale12 = this.cScale12 || "#010029", this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || j(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || j(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || j(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || j(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || j(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || j(this.primaryColor, { h: 210 }), this.cScale9 = this.cScale9 || j(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || j(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || j(this.primaryColor, { h: 330 });
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || M(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScalePeer" + e] = this["cScalePeer" + e] || k(this["cScale" + e], 10);
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || j(this.mainBkg, {
			h: 30,
			s: -30,
			l: -(-10 + e * 4)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || j(this.mainBkg, {
			h: 30,
			s: -30,
			l: -(-7 + e * 4)
		});
		this.scaleLabelColor = this.scaleLabelColor || (this.darkMode ? "black" : this.labelTextColor);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["pie" + e] = this["cScale" + e];
		this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.mainContrastColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.mainContrastColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7";
		for (let e = 0; e < 8; e++) this["venn" + (e + 1)] = this["venn" + (e + 1)] ?? k(this["cScale" + e], 30);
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
		}, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || j(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || j(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || j(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || j(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || j(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || j(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || D(this.quadrant1Fill) ? k(this.quadrant1Fill) : A(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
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
		}, this.classText = this.primaryTextColor, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? A(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = k(this.secondaryColor, 20), this.git1 = k(this.pie2 || this.secondaryColor, 20), this.git2 = k(this.pie3 || this.tertiaryColor, 20), this.git3 = k(this.pie4 || j(this.primaryColor, { h: -30 }), 20), this.git4 = k(this.pie5 || j(this.primaryColor, { h: -60 }), 20), this.git5 = k(this.pie6 || j(this.primaryColor, { h: -90 }), 10), this.git6 = k(this.pie7 || j(this.primaryColor, { h: 60 }), 10), this.git7 = k(this.pie8 || j(this.primaryColor, { h: 120 }), 20), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.gitBranchLabel0 = this.gitBranchLabel0 || M(this.labelTextColor), this.gitBranchLabel1 = this.gitBranchLabel1 || this.labelTextColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.labelTextColor, this.gitBranchLabel3 = this.gitBranchLabel3 || M(this.labelTextColor), this.gitBranchLabel4 = this.gitBranchLabel4 || this.labelTextColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.labelTextColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.labelTextColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.labelTextColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "#2d2d2d", this.emUiStroke = this.emUiStroke || "#555", this.emProcessorFill = this.emProcessorFill || k("#5a3d5c", 10), this.emProcessorStroke = this.emProcessorStroke || "#8a6d8c", this.emReadModelFill = this.emReadModelFill || k("#3d5a2d", 10), this.emReadModelStroke = this.emReadModelStroke || "#6d8c5c", this.emCommandFill = this.emCommandFill || k("#2d3d5a", 10), this.emCommandStroke = this.emCommandStroke || "#5c6d8c", this.emEventFill = this.emEventFill || k("#5a452d", 10), this.emEventStroke = this.emEventStroke || "#8c755c", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || k(this.background, 5), this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || k(this.background, 12), this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || k(this.background, 12), this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || k(this.background, 2), this.nodeBorder = this.nodeBorder || "#999";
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
			this[t] = Wt(this[t], e[t]);
		});
	}
}, Jt = /* @__PURE__ */ r((e) => {
	let t = new qt();
	return t.calculate(e), t;
}, "getThemeVariables"), Yt = class {
	static {
		r(this, "Theme");
	}
	constructor() {
		this.background = "#f4f4f4", this.primaryColor = "#ECECFF", this.secondaryColor = j(this.primaryColor, { h: 120 }), this.secondaryColor = "#ffffde", this.tertiaryColor = j(this.primaryColor, { h: -160 }), this.primaryBorderColor = z(this.primaryColor, this.darkMode), this.secondaryBorderColor = z(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = z(this.tertiaryColor, this.darkMode), this.primaryTextColor = M(this.primaryColor), this.secondaryTextColor = M(this.secondaryColor), this.tertiaryTextColor = M(this.tertiaryColor), this.lineColor = M(this.background), this.textColor = M(this.background), this.background = "white", this.mainBkg = "#ECECFF", this.secondBkg = "#ffffde", this.lineColor = "#333333", this.border1 = "#9370DB", this.primaryBorderColor = z(this.primaryColor, this.darkMode), this.border2 = "#aaaa33", this.arrowheadColor = "#333333", this.fontFamily = "\"trebuchet ms\", verdana, arial, sans-serif", this.fontSize = "16px", this.labelBackground = "rgba(232,232,232, 0.8)", this.textColor = "#333", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "calculated", this.edgeLabelBackground = "calculated", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "black", this.actorLineColor = "calculated", this.signalColor = "calculated", this.signalTextColor = "calculated", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "calculated", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "#fff5ad", this.noteTextColor = "calculated", this.activationBorderColor = "#666", this.activationBkgColor = "#f4f4f4", this.sequenceNumberColor = "white", this.clusterBkg = "#FBFBFF", this.sectionBkgColor = "calculated", this.altSectionBkgColor = "calculated", this.sectionBkgColor2 = "calculated", this.excludeBkgColor = "#eeeeee", this.taskBorderColor = "calculated", this.taskBkgColor = "calculated", this.taskTextLightColor = "calculated", this.taskTextColor = this.taskTextLightColor, this.taskTextDarkColor = "calculated", this.taskTextOutsideColor = this.taskTextDarkColor, this.taskTextClickableColor = "calculated", this.activeTaskBorderColor = "calculated", this.activeTaskBkgColor = "calculated", this.gridColor = "calculated", this.doneTaskBkgColor = "calculated", this.doneTaskBorderColor = "calculated", this.critBorderColor = "calculated", this.critBkgColor = "calculated", this.todayLineColor = "calculated", this.vertLineColor = "calculated", this.sectionBkgColor = C(102, 102, 255, .49), this.altSectionBkgColor = "white", this.sectionBkgColor2 = "#fff400", this.taskBorderColor = "#534fbc", this.taskBkgColor = "#8a90dd", this.taskTextLightColor = "white", this.taskTextColor = "calculated", this.taskTextDarkColor = "black", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = "#534fbc", this.activeTaskBkgColor = "#bfc7ff", this.gridColor = "lightgrey", this.doneTaskBkgColor = "lightgrey", this.doneTaskBorderColor = "grey", this.critBorderColor = "#ff8888", this.critBkgColor = "red", this.todayLineColor = "red", this.vertLineColor = "navy", this.noteFontWeight = this.noteFontWeight || "normal", this.fontWeight = this.fontWeight || "normal", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.rowOdd = "calculated", this.rowEven = "calculated", this.labelColor = "black", this.errorBkgColor = "#552222", this.errorTextColor = "#552222", this.useGradient = !1, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow(1px 2px 2px rgba(185, 185, 185, 1))", this.updateColors();
	}
	updateColors() {
		this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || j(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || j(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || j(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || j(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || j(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || j(this.primaryColor, { h: 210 }), this.cScale9 = this.cScale9 || j(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || j(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || j(this.primaryColor, { h: 330 }), this.cScalePeer1 = this.cScalePeer1 || A(this.secondaryColor, 45), this.cScalePeer2 = this.cScalePeer2 || A(this.tertiaryColor, 40);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = A(this["cScale" + e], 10), this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || j(this["cScale" + e], { h: 180 });
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || j(this.mainBkg, {
			h: 30,
			l: -(5 + e * 5)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || j(this.mainBkg, {
			h: 30,
			l: -(7 + e * 5)
		});
		if (this.scaleLabelColor = this.scaleLabelColor !== "calculated" && this.scaleLabelColor ? this.scaleLabelColor : this.labelTextColor, this.labelTextColor !== "calculated") {
			this.cScaleLabel0 = this.cScaleLabel0 || M(this.labelTextColor), this.cScaleLabel3 = this.cScaleLabel3 || M(this.labelTextColor);
			for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.labelTextColor;
		}
		this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.titleColor = this.textColor, this.edgeLabelBackground = this.labelBackground, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = this.border1, this.actorBkg = this.mainBkg, this.labelBoxBkgColor = this.actorBkg, this.signalColor = this.textColor, this.signalTextColor = this.textColor, this.labelBoxBorderColor = this.actorBorder, this.labelTextColor = this.actorTextColor, this.loopTextColor = this.actorTextColor, this.noteBorderColor = this.border2, this.noteTextColor = this.actorTextColor, this.actorLineColor = this.actorBorder, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.taskTextColor = this.taskTextLightColor, this.taskTextOutsideColor = this.taskTextDarkColor, this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.rowOdd = this.rowOdd || k(this.primaryColor, 75) || "#ffffff", this.rowEven = this.rowEven || k(this.primaryColor, 1), this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.specialStateColor = this.lineColor, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.classText = this.primaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = j(this.primaryColor, { h: 64 }), this.fillType3 = j(this.secondaryColor, { h: 64 }), this.fillType4 = j(this.primaryColor, { h: -64 }), this.fillType5 = j(this.secondaryColor, { h: -64 }), this.fillType6 = j(this.primaryColor, { h: 128 }), this.fillType7 = j(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || j(this.tertiaryColor, { l: -40 }), this.pie4 = this.pie4 || j(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || j(this.secondaryColor, { l: -30 }), this.pie6 = this.pie6 || j(this.tertiaryColor, { l: -20 }), this.pie7 = this.pie7 || j(this.primaryColor, {
			h: 60,
			l: -20
		}), this.pie8 = this.pie8 || j(this.primaryColor, {
			h: -60,
			l: -40
		}), this.pie9 = this.pie9 || j(this.primaryColor, {
			h: 120,
			l: -40
		}), this.pie10 = this.pie10 || j(this.primaryColor, {
			h: 60,
			l: -40
		}), this.pie11 = this.pie11 || j(this.primaryColor, {
			h: -90,
			l: -40
		}), this.pie12 = this.pie12 || j(this.primaryColor, {
			h: 120,
			l: -30
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.venn1 = this.venn1 ?? j(this.primaryColor, { l: -30 }), this.venn2 = this.venn2 ?? j(this.secondaryColor, { l: -30 }), this.venn3 = this.venn3 ?? j(this.tertiaryColor, { l: -40 }), this.venn4 = this.venn4 ?? j(this.primaryColor, {
			h: 60,
			l: -30
		}), this.venn5 = this.venn5 ?? j(this.primaryColor, {
			h: -60,
			l: -30
		}), this.venn6 = this.venn6 ?? j(this.secondaryColor, {
			h: 60,
			l: -30
		}), this.venn7 = this.venn7 ?? j(this.primaryColor, {
			h: 120,
			l: -30
		}), this.venn8 = this.venn8 ?? j(this.secondaryColor, {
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
		}, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || j(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || j(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || j(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || j(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || j(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || j(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || D(this.quadrant1Fill) ? k(this.quadrant1Fill) : A(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.radar = {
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
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || this.labelBackground, this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || j(this.primaryColor, { h: -30 }), this.git4 = this.git4 || j(this.primaryColor, { h: -60 }), this.git5 = this.git5 || j(this.primaryColor, { h: -90 }), this.git6 = this.git6 || j(this.primaryColor, { h: 60 }), this.git7 = this.git7 || j(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = k(this.git0, 25), this.git1 = k(this.git1, 25), this.git2 = k(this.git2, 25), this.git3 = k(this.git3, 25), this.git4 = k(this.git4, 25), this.git5 = k(this.git5, 25), this.git6 = k(this.git6, 25), this.git7 = k(this.git7, 25)) : (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)), this.gitInv0 = this.gitInv0 || A(M(this.git0), 25), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.gitBranchLabel0 = this.gitBranchLabel0 || M(this.labelTextColor), this.gitBranchLabel1 = this.gitBranchLabel1 || this.labelTextColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.labelTextColor, this.gitBranchLabel3 = this.gitBranchLabel3 || M(this.labelTextColor), this.gitBranchLabel4 = this.gitBranchLabel4 || this.labelTextColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.labelTextColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.labelTextColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.labelTextColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Vt, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ht;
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
			this[t] = Wt(this[t], e[t]);
		});
	}
}, Xt = /* @__PURE__ */ r((e) => {
	let t = new Yt();
	return t.calculate(e), t;
}, "getThemeVariables"), Zt = class {
	static {
		r(this, "Theme");
	}
	constructor() {
		this.background = "#f4f4f4", this.primaryColor = "#cde498", this.secondaryColor = "#cdffb2", this.background = "white", this.mainBkg = "#cde498", this.secondBkg = "#cdffb2", this.lineColor = "green", this.border1 = "#13540c", this.border2 = "#6eaa49", this.arrowheadColor = "green", this.fontFamily = "\"trebuchet ms\", verdana, arial, sans-serif", this.fontSize = "16px", this.tertiaryColor = k("#cde498", 10), this.primaryBorderColor = z(this.primaryColor, this.darkMode), this.secondaryBorderColor = z(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = z(this.tertiaryColor, this.darkMode), this.primaryTextColor = M(this.primaryColor), this.secondaryTextColor = M(this.secondaryColor), this.tertiaryTextColor = M(this.primaryColor), this.lineColor = M(this.background), this.textColor = M(this.background), this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "#333", this.edgeLabelBackground = "#e8e8e8", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "black", this.actorLineColor = "calculated", this.signalColor = "#333", this.signalTextColor = "#333", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "#326932", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "#fff5ad", this.noteTextColor = "calculated", this.activationBorderColor = "#666", this.activationBkgColor = "#f4f4f4", this.sequenceNumberColor = "white", this.sectionBkgColor = "#6eaa49", this.altSectionBkgColor = "white", this.sectionBkgColor2 = "#6eaa49", this.excludeBkgColor = "#eeeeee", this.taskBorderColor = "calculated", this.taskBkgColor = "#487e3a", this.taskTextLightColor = "white", this.taskTextColor = "calculated", this.taskTextDarkColor = "black", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = "calculated", this.activeTaskBkgColor = "calculated", this.gridColor = "lightgrey", this.doneTaskBkgColor = "lightgrey", this.doneTaskBorderColor = "grey", this.critBorderColor = "#ff8888", this.critBkgColor = "red", this.todayLineColor = "red", this.vertLineColor = "#00BFFF", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal", this.labelColor = "black", this.errorBkgColor = "#552222", this.errorTextColor = "#552222", this.useGradient = !0, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,0.5))";
	}
	updateColors() {
		this.actorBorder = A(this.mainBkg, 20), this.actorBkg = this.mainBkg, this.labelBoxBkgColor = this.actorBkg, this.labelTextColor = this.actorTextColor, this.loopTextColor = this.actorTextColor, this.noteBorderColor = this.border2, this.noteTextColor = this.actorTextColor, this.actorLineColor = this.actorBorder, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || j(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || j(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || j(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || j(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || j(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || j(this.primaryColor, { h: 210 }), this.cScale9 = this.cScale9 || j(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || j(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || j(this.primaryColor, { h: 330 }), this.cScalePeer1 = this.cScalePeer1 || A(this.secondaryColor, 45), this.cScalePeer2 = this.cScalePeer2 || A(this.tertiaryColor, 40);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = A(this["cScale" + e], 10), this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || j(this["cScale" + e], { h: 180 });
		this.scaleLabelColor = this.scaleLabelColor !== "calculated" && this.scaleLabelColor ? this.scaleLabelColor : this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || j(this.mainBkg, {
			h: 30,
			s: -30,
			l: -(5 + e * 5)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || j(this.mainBkg, {
			h: 30,
			s: -30,
			l: -(8 + e * 5)
		});
		this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.taskBorderColor = this.border1, this.taskTextColor = this.taskTextLightColor, this.taskTextOutsideColor = this.taskTextDarkColor, this.activeTaskBorderColor = this.taskBorderColor, this.activeTaskBkgColor = this.mainBkg, this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.rowOdd = this.rowOdd || k(this.mainBkg, 75) || "#ffffff", this.rowEven = this.rowEven || k(this.mainBkg, 20), this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.primaryBorderColor, this.specialStateColor = this.lineColor, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.classText = this.primaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = j(this.primaryColor, { h: 64 }), this.fillType3 = j(this.secondaryColor, { h: 64 }), this.fillType4 = j(this.primaryColor, { h: -64 }), this.fillType5 = j(this.secondaryColor, { h: -64 }), this.fillType6 = j(this.primaryColor, { h: 128 }), this.fillType7 = j(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || j(this.primaryColor, { l: -30 }), this.pie5 = this.pie5 || j(this.secondaryColor, { l: -30 }), this.pie6 = this.pie6 || j(this.tertiaryColor, {
			h: 40,
			l: -40
		}), this.pie7 = this.pie7 || j(this.primaryColor, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || j(this.primaryColor, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || j(this.primaryColor, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || j(this.primaryColor, {
			h: 60,
			l: -50
		}), this.pie11 = this.pie11 || j(this.primaryColor, {
			h: -60,
			l: -50
		}), this.pie12 = this.pie12 || j(this.primaryColor, {
			h: 120,
			l: -50
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.venn1 = this.venn1 ?? j(this.primaryColor, { l: -30 }), this.venn2 = this.venn2 ?? j(this.secondaryColor, { l: -30 }), this.venn3 = this.venn3 ?? j(this.tertiaryColor, { l: -30 }), this.venn4 = this.venn4 ?? j(this.primaryColor, {
			h: 60,
			l: -30
		}), this.venn5 = this.venn5 ?? j(this.primaryColor, {
			h: -60,
			l: -30
		}), this.venn6 = this.venn6 ?? j(this.secondaryColor, {
			h: 60,
			l: -30
		}), this.venn7 = this.venn7 ?? j(this.primaryColor, {
			h: 120,
			l: -30
		}), this.venn8 = this.venn8 ?? j(this.secondaryColor, {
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
		}, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || j(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || j(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || j(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || j(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || j(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || j(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || D(this.quadrant1Fill) ? k(this.quadrant1Fill) : A(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.packet = {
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
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || this.edgeLabelBackground, this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || j(this.primaryColor, { h: -30 }), this.git4 = this.git4 || j(this.primaryColor, { h: -60 }), this.git5 = this.git5 || j(this.primaryColor, { h: -90 }), this.git6 = this.git6 || j(this.primaryColor, { h: 60 }), this.git7 = this.git7 || j(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = k(this.git0, 25), this.git1 = k(this.git1, 25), this.git2 = k(this.git2, 25), this.git3 = k(this.git3, 25), this.git4 = k(this.git4, 25), this.git5 = k(this.git5, 25), this.git6 = k(this.git6, 25), this.git7 = k(this.git7, 25)) : (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.gitBranchLabel0 = this.gitBranchLabel0 || M(this.labelTextColor), this.gitBranchLabel1 = this.gitBranchLabel1 || this.labelTextColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.labelTextColor, this.gitBranchLabel3 = this.gitBranchLabel3 || M(this.labelTextColor), this.gitBranchLabel4 = this.gitBranchLabel4 || this.labelTextColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.labelTextColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.labelTextColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.labelTextColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Vt, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ht;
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
			this[t] = Wt(this[t], e[t]);
		});
	}
}, Qt = /* @__PURE__ */ r((e) => {
	let t = new Zt();
	return t.calculate(e), t;
}, "getThemeVariables"), $t = class {
	static {
		r(this, "Theme");
	}
	constructor() {
		this.primaryColor = "#eee", this.contrast = "#707070", this.secondaryColor = k(this.contrast, 55), this.background = "#ffffff", this.tertiaryColor = j(this.primaryColor, { h: -160 }), this.primaryBorderColor = z(this.primaryColor, this.darkMode), this.secondaryBorderColor = z(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = z(this.tertiaryColor, this.darkMode), this.primaryTextColor = M(this.primaryColor), this.secondaryTextColor = M(this.secondaryColor), this.tertiaryTextColor = M(this.tertiaryColor), this.lineColor = M(this.background), this.textColor = M(this.background), this.mainBkg = "#eee", this.secondBkg = "calculated", this.lineColor = "#666", this.border1 = "#999", this.border2 = "calculated", this.note = "#ffa", this.text = "#333", this.critical = "#d42", this.done = "#bbb", this.arrowheadColor = "#333333", this.fontFamily = "\"trebuchet ms\", verdana, arial, sans-serif", this.fontSize = "16px", this.THEME_COLOR_LIMIT = 12, this.radius = 5, this.strokeWidth = 1, this.nodeBkg = "calculated", this.nodeBorder = "calculated", this.clusterBkg = "calculated", this.clusterBorder = "calculated", this.defaultLinkColor = "calculated", this.titleColor = "calculated", this.edgeLabelBackground = "white", this.actorBorder = "calculated", this.actorBkg = "calculated", this.actorTextColor = "calculated", this.actorLineColor = this.actorBorder, this.signalColor = "calculated", this.signalTextColor = "calculated", this.labelBoxBkgColor = "calculated", this.labelBoxBorderColor = "calculated", this.labelTextColor = "calculated", this.loopTextColor = "calculated", this.noteBorderColor = "calculated", this.noteBkgColor = "calculated", this.noteTextColor = "calculated", this.activationBorderColor = "#666", this.activationBkgColor = "#f4f4f4", this.sequenceNumberColor = "white", this.sectionBkgColor = "calculated", this.altSectionBkgColor = "white", this.sectionBkgColor2 = "calculated", this.excludeBkgColor = "#eeeeee", this.taskBorderColor = "calculated", this.taskBkgColor = "calculated", this.taskTextLightColor = "white", this.taskTextColor = "calculated", this.taskTextDarkColor = "calculated", this.taskTextOutsideColor = "calculated", this.taskTextClickableColor = "#003163", this.activeTaskBorderColor = "calculated", this.activeTaskBkgColor = "calculated", this.gridColor = "calculated", this.doneTaskBkgColor = "calculated", this.doneTaskBorderColor = "calculated", this.critBkgColor = "calculated", this.critBorderColor = "calculated", this.todayLineColor = "calculated", this.vertLineColor = "calculated", this.personBorder = this.primaryBorderColor, this.personBkg = this.mainBkg, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal", this.rowOdd = this.rowOdd || k(this.mainBkg, 75) || "#ffffff", this.rowEven = this.rowEven || "#f4f4f4", this.labelColor = "black", this.errorBkgColor = "#552222", this.errorTextColor = "#552222", this.useGradient = !0, this.gradientStart = this.primaryBorderColor, this.gradientStop = this.secondaryBorderColor, this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,1))";
	}
	updateColors() {
		this.secondBkg = k(this.contrast, 55), this.border2 = this.contrast, this.actorBorder = k(this.border1, 23), this.actorBkg = this.mainBkg, this.actorTextColor = this.text, this.actorLineColor = this.actorBorder, this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.signalColor = this.text, this.signalTextColor = this.text, this.labelBoxBkgColor = this.actorBkg, this.labelBoxBorderColor = this.actorBorder, this.labelTextColor = this.text, this.loopTextColor = this.text, this.noteBorderColor = "#999", this.noteBkgColor = "#666", this.noteTextColor = "#fff", this.cScale0 = this.cScale0 || "#555", this.cScale1 = this.cScale1 || "#F4F4F4", this.cScale2 = this.cScale2 || "#555", this.cScale3 = this.cScale3 || "#BBB", this.cScale4 = this.cScale4 || "#777", this.cScale5 = this.cScale5 || "#999", this.cScale6 = this.cScale6 || "#DDD", this.cScale7 = this.cScale7 || "#FFF", this.cScale8 = this.cScale8 || "#DDD", this.cScale9 = this.cScale9 || "#BBB", this.cScale10 = this.cScale10 || "#999", this.cScale11 = this.cScale11 || "#777";
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || M(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || k(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.cScaleLabel0 = this.cScaleLabel0 || this.cScale1, this.cScaleLabel2 = this.cScaleLabel2 || this.cScale1;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || j(this.mainBkg, { l: -(5 + e * 5) }), this["surfacePeer" + e] = this["surfacePeer" + e] || j(this.mainBkg, { l: -(8 + e * 5) });
		this.nodeBkg = this.mainBkg, this.nodeBorder = this.border1, this.clusterBkg = this.secondBkg, this.clusterBorder = this.border2, this.defaultLinkColor = this.lineColor, this.titleColor = this.text, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.sectionBkgColor = k(this.contrast, 30), this.sectionBkgColor2 = k(this.contrast, 30), this.taskBorderColor = A(this.contrast, 10), this.taskBkgColor = this.contrast, this.taskTextColor = this.taskTextLightColor, this.taskTextDarkColor = this.text, this.taskTextOutsideColor = this.taskTextDarkColor, this.activeTaskBorderColor = this.taskBorderColor, this.activeTaskBkgColor = this.mainBkg, this.gridColor = k(this.border1, 30), this.doneTaskBkgColor = this.done, this.doneTaskBorderColor = this.lineColor, this.critBkgColor = this.critical, this.critBorderColor = A(this.critBkgColor, 10), this.todayLineColor = this.critBkgColor, this.vertLineColor = this.critBkgColor, this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.transitionColor = this.transitionColor || "#000", this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f4f4f4", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.stateBorder = this.stateBorder || "#000", this.innerEndBackground = this.primaryBorderColor, this.specialStateColor = "#222", this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.classText = this.primaryTextColor, this.fillType0 = this.primaryColor, this.fillType1 = this.secondaryColor, this.fillType2 = j(this.primaryColor, { h: 64 }), this.fillType3 = j(this.secondaryColor, { h: 64 }), this.fillType4 = j(this.primaryColor, { h: -64 }), this.fillType5 = j(this.secondaryColor, { h: -64 }), this.fillType6 = j(this.primaryColor, { h: 128 }), this.fillType7 = j(this.secondaryColor, { h: 128 });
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
		}, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || j(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || j(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || j(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || j(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || j(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || j(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || D(this.quadrant1Fill) ? k(this.quadrant1Fill) : A(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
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
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || this.edgeLabelBackground, this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = A(this.pie1, 25) || this.primaryColor, this.git1 = this.pie2 || this.secondaryColor, this.git2 = this.pie3 || this.tertiaryColor, this.git3 = this.pie4 || j(this.primaryColor, { h: -30 }), this.git4 = this.pie5 || j(this.primaryColor, { h: -60 }), this.git5 = this.pie6 || j(this.primaryColor, { h: -90 }), this.git6 = this.pie7 || j(this.primaryColor, { h: 60 }), this.git7 = this.pie8 || j(this.primaryColor, { h: 120 }), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.branchLabelColor = this.branchLabelColor || this.labelTextColor, this.gitBranchLabel0 = this.branchLabelColor, this.gitBranchLabel1 = "white", this.gitBranchLabel2 = this.branchLabelColor, this.gitBranchLabel3 = "white", this.gitBranchLabel4 = this.branchLabelColor, this.gitBranchLabel5 = this.branchLabelColor, this.gitBranchLabel6 = this.branchLabelColor, this.gitBranchLabel7 = this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.emUiFill = this.emUiFill || "white", this.emUiStroke = this.emUiStroke || "#dbdada", this.emProcessorFill = this.emProcessorFill || "#edb3f6", this.emProcessorStroke = this.emProcessorStroke || "#b88cbf", this.emReadModelFill = this.emReadModelFill || "#d3f1a2", this.emReadModelStroke = this.emReadModelStroke || "#a3b732", this.emCommandFill = this.emCommandFill || "#bcd6fe", this.emCommandStroke = this.emCommandStroke || "#679ac3", this.emEventFill = this.emEventFill || "#ffb778", this.emEventStroke = this.emEventStroke || "#c19a0f", this.emSwimlaneBackgroundOdd = this.emSwimlaneBackgroundOdd || "rgb(250,250,250)", this.emSwimlaneBackgroundStroke = this.emSwimlaneBackgroundStroke || "rgb(240,240,240)", this.emArrowhead = this.emArrowhead || this.lineColor, this.emRelationStroke = this.emRelationStroke || this.lineColor, this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Vt, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ht;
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
			this[t] = Wt(this[t], e[t]);
		});
	}
}, en = /* @__PURE__ */ r((e) => {
	let t = new $t();
	return t.calculate(e), t;
}, "getThemeVariables"), tn = class {
	static {
		r(this, "Theme");
	}
	constructor() {
		this.background = "#ffffff", this.primaryColor = "#cccccc", this.mainBkg = "#ffffff", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#333", this.THEME_COLOR_LIMIT = 12, this.radius = 3, this.strokeWidth = 2, this.primaryBorderColor = z(this.primaryColor, this.darkMode), this.fontFamily = "arial, sans-serif", this.fontSize = "14px", this.nodeBorder = "#000000", this.stateBorder = "#000000", this.useGradient = !0, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "drop-shadow( 0px 1px 2px rgba(0, 0, 0, 0.25));", this.tertiaryColor = "#ffffff", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal";
	}
	updateColors() {
		this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#333"), this.secondaryColor = this.secondaryColor || j(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || j(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || z(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || z(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || z(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || z(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#333", this.secondaryTextColor = this.secondaryTextColor || M(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || M(this.tertiaryColor), this.lineColor = this.lineColor || M(this.background), this.arrowheadColor = this.arrowheadColor || M(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? A(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || A(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || M(this.lineColor), this.rectBkgColor = this.rectBkgColor || (D(this.background) ? k(this.background, 4) : A(this.background, 4));
		let e = "#ECECFE", t = "#E9E9F1", n = j(e, {
			h: 180,
			l: 5
		});
		if (this.sectionBkgColor = this.sectionBkgColor || n, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || t, this.sectionBkgColor2 = this.sectionBkgColor2 || e, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || e, this.activeTaskBorderColor = this.activeTaskBorderColor || e, this.activeTaskBkgColor = this.activeTaskBkgColor || k(e, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || e, this.cScale1 = this.cScale1 || t, this.cScale2 = this.cScale2 || n, this.cScale3 = this.cScale3 || j(e, { h: 30 }), this.cScale4 = this.cScale4 || j(e, { h: 60 }), this.cScale5 = this.cScale5 || j(e, { h: 90 }), this.cScale6 = this.cScale6 || j(e, { h: 120 }), this.cScale7 = this.cScale7 || j(e, { h: 150 }), this.cScale8 = this.cScale8 || j(e, {
			h: 210,
			l: 150
		}), this.cScale9 = this.cScale9 || j(e, { h: 270 }), this.cScale10 = this.cScale10 || j(e, { h: 300 }), this.cScale11 = this.cScale11 || j(e, { h: 330 }), this.darkMode) for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = A(this["cScale" + e], 75);
		else for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = A(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || M(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || k(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let r = this.darkMode ? -4 : -1;
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || j(this.mainBkg, {
			h: 180,
			s: -15,
			l: r * (5 + e * 3)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || j(this.mainBkg, {
			h: 180,
			s: -15,
			l: r * (8 + e * 3)
		});
		this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || e, this.fillType1 = this.fillType1 || t, this.fillType2 = this.fillType2 || j(e, { h: 64 }), this.fillType3 = this.fillType3 || j(t, { h: 64 }), this.fillType4 = this.fillType4 || j(e, { h: -64 }), this.fillType5 = this.fillType5 || j(t, { h: -64 }), this.fillType6 = this.fillType6 || j(e, { h: 128 }), this.fillType7 = this.fillType7 || j(t, { h: 128 }), this.pie1 = this.pie1 || e, this.pie2 = this.pie2 || t, this.pie3 = this.pie3 || n, this.pie4 = this.pie4 || j(e, { l: -10 }), this.pie5 = this.pie5 || j(t, { l: -10 }), this.pie6 = this.pie6 || j(n, { l: -10 }), this.pie7 = this.pie7 || j(e, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || j(e, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || j(e, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || j(e, {
			h: 60,
			l: -20
		}), this.pie11 = this.pie11 || j(e, {
			h: -60,
			l: -20
		}), this.pie12 = this.pie12 || j(e, {
			h: 120,
			l: -10
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || e, this.quadrant2Fill = this.quadrant2Fill || j(e, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || j(e, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || j(e, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || j(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || j(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || j(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || D(this.quadrant1Fill) ? k(this.quadrant1Fill) : A(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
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
		}, this.requirementBackground = this.requirementBackground || e, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? A(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || e, this.git1 = this.git1 || t, this.git2 = this.git2 || n, this.git3 = this.git3 || j(e, { h: -30 }), this.git4 = this.git4 || j(e, { h: -60 }), this.git5 = this.git5 || j(e, { h: -90 }), this.git6 = this.git6 || j(e, { h: 60 }), this.git7 = this.git7 || j(e, { h: 120 }), this.darkMode ? (this.git0 = k(this.git0, 25), this.git1 = k(this.git1, 25), this.git2 = k(this.git2, 25), this.git3 = k(this.git3, 25), this.git4 = k(this.git4, 25), this.git5 = k(this.git5, 25), this.git6 = k(this.git6, 25), this.git7 = k(this.git7, 25)) : (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Vt, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ht;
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
			this[t] = Wt(this[t], e[t]);
		});
	}
}, nn = /* @__PURE__ */ r((e) => {
	let t = new tn();
	return t.calculate(e), t;
}, "getThemeVariables"), rn = class {
	static {
		r(this, "Theme");
	}
	constructor() {
		this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = k(this.primaryColor, 16), this.tertiaryColor = j(this.primaryColor, { h: -160 }), this.primaryBorderColor = M(this.background), this.secondaryBorderColor = z(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = z(this.tertiaryColor, this.darkMode), this.primaryTextColor = M(this.primaryColor), this.secondaryTextColor = M(this.secondaryColor), this.tertiaryTextColor = M(this.tertiaryColor), this.mainBkg = "#2a2020", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = k(M("#323D47"), 10), this.border1 = "#ccc", this.border2 = C(255, 255, 255, .25), this.arrowheadColor = M(this.background), this.fontFamily = "arial, sans-serif", this.fontSize = "14px", this.labelBackground = "#181818", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 3, this.strokeWidth = 1, this.noteBkgColor = "#fff5ad", this.noteTextColor = "#333", this.THEME_COLOR_LIMIT = 12, this.fontFamily = "arial, sans-serif", this.fontSize = "14px", this.useGradient = !0, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "drop-shadow( 1px 2px 2px rgba(185,185,185,0.2))", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.noteFontWeight = "normal", this.fontWeight = "normal";
	}
	updateColors() {
		if (this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#333"), this.secondaryColor = this.secondaryColor || j(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || j(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || z(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || z(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || z(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || z(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#333", this.secondaryTextColor = this.secondaryTextColor || M(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || M(this.tertiaryColor), this.lineColor = this.lineColor || M(this.background), this.arrowheadColor = this.arrowheadColor || M(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.secondBkg = this.secondBkg === "calculated" ? k(this.mainBkg, 16) : this.secondBkg, this.nodeBorder = this.nodeBorder || this.border1, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? A(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || A(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || M(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.sectionBkgColor = this.sectionBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || this.secondaryColor, this.sectionBkgColor2 = this.sectionBkgColor2 || this.primaryColor, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || k(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || this.secondBkg, this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || j(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || j(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || j(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || j(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || j(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || j(this.primaryColor, {
			h: 210,
			l: 150
		}), this.cScale9 = this.cScale9 || j(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || j(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || j(this.primaryColor, { h: 330 }), this.darkMode) for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = A(this["cScale" + e], 75);
		else for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = A(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || M(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || k(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let e = this.darkMode ? -4 : -1;
		for (let t = 0; t < 5; t++) this["surface" + t] = this["surface" + t] || j(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (5 + t * 3)
		}), this["surfacePeer" + t] = this["surfacePeer" + t] || j(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (8 + t * 3)
		});
		this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || this.primaryColor, this.fillType1 = this.fillType1 || this.secondaryColor, this.fillType2 = this.fillType2 || j(this.primaryColor, { h: 64 }), this.fillType3 = this.fillType3 || j(this.secondaryColor, { h: 64 }), this.fillType4 = this.fillType4 || j(this.primaryColor, { h: -64 }), this.fillType5 = this.fillType5 || j(this.secondaryColor, { h: -64 }), this.fillType6 = this.fillType6 || j(this.primaryColor, { h: 128 }), this.fillType7 = this.fillType7 || j(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || j(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || j(this.secondaryColor, { l: -10 }), this.pie6 = this.pie6 || j(this.tertiaryColor, { l: -10 }), this.pie7 = this.pie7 || j(this.primaryColor, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || j(this.primaryColor, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || j(this.primaryColor, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || j(this.primaryColor, {
			h: 60,
			l: -20
		}), this.pie11 = this.pie11 || j(this.primaryColor, {
			h: -60,
			l: -20
		}), this.pie12 = this.pie12 || j(this.primaryColor, {
			h: 120,
			l: -10
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || j(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || j(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || j(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || j(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || j(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || j(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || D(this.quadrant1Fill) ? k(this.quadrant1Fill) : A(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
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
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? A(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.git0 = this.git0 || "#0b0000", this.git1 = this.git1 || "#4d1037", this.git2 = this.git2 || "#3f5258", this.git3 = this.git3 || "#4f2f1b", this.git4 = this.git4 || "#6e0a0a", this.git5 = this.git5 || "#3b0048", this.git6 = this.git6 || "#995a01", this.git7 = this.git7 || "#154706", this.gitDarkMode = !0, this.gitDarkMode ? (this.git0 = k(this.git0, 25), this.git1 = k(this.git1, 25), this.git2 = k(this.git2, 25), this.git3 = k(this.git3, 25), this.git4 = k(this.git4, 25), this.git5 = k(this.git5, 25), this.git6 = k(this.git6, 25), this.git7 = k(this.git7, 25)) : (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Vt, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ht;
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
			this[t] = Wt(this[t], e[t]);
		});
	}
}, an = /* @__PURE__ */ r((e) => {
	let t = new rn();
	return t.calculate(e), t;
}, "getThemeVariables"), on = class {
	static {
		r(this, "Theme");
	}
	constructor() {
		this.background = "#ffffff", this.primaryColor = "#cccccc", this.mainBkg = "#ffffff", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#28253D", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.primaryBorderColor = z("#28253D", this.darkMode), this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.nodeBorder = "#28253D", this.stateBorder = "#28253D", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.tertiaryColor = "#ffffff", this.clusterBkg = "#F9F9FB", this.clusterBorder = "#BDBCCC", this.noteBorderColor = "#FACC15", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.actorBorder = "#28253D", this.filterColor = "#000000";
	}
	updateColors() {
		this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#28253D"), this.secondaryColor = this.secondaryColor || j(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || j(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || z(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || z(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || z(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || z(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#FEF9C3", this.noteTextColor = this.noteTextColor || "#28253D", this.secondaryTextColor = this.secondaryTextColor || M(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || M(this.tertiaryColor), this.lineColor = this.lineColor || M(this.background), this.arrowheadColor = this.arrowheadColor || M(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? A(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.noteFontWeight = 600, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || A(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || M(this.lineColor), this.rectBkgColor = this.rectBkgColor || (D(this.background) ? k(this.background, 4) : A(this.background, 4));
		let e = "#ECECFE", t = "#E9E9F1", n = j(e, {
			h: 180,
			l: 5
		});
		this.sectionBkgColor = this.sectionBkgColor || n, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || t, this.sectionBkgColor2 = this.sectionBkgColor2 || e, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || e, this.activeTaskBorderColor = this.activeTaskBorderColor || e, this.activeTaskBkgColor = this.activeTaskBkgColor || k(e, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.compositeTitleBackground = "#F9F9FB", this.altBackground = "#F9F9FB", this.stateEdgeLabelBackground = "#FFFFFF", this.fontWeight = 600, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = this.mainBkg;
		if (this.darkMode) for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = A(this["cScale" + e], 75);
		else for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = A(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || M(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || k(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let r = this.darkMode ? -4 : -1;
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || j(this.mainBkg, {
			h: 180,
			s: -15,
			l: r * (5 + e * 3)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || j(this.mainBkg, {
			h: 180,
			s: -15,
			l: r * (8 + e * 3)
		});
		this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || e, this.fillType1 = this.fillType1 || t, this.fillType2 = this.fillType2 || j(e, { h: 64 }), this.fillType3 = this.fillType3 || j(t, { h: 64 }), this.fillType4 = this.fillType4 || j(e, { h: -64 }), this.fillType5 = this.fillType5 || j(t, { h: -64 }), this.fillType6 = this.fillType6 || j(e, { h: 128 }), this.fillType7 = this.fillType7 || j(t, { h: 128 }), this.pie1 = this.pie1 || e, this.pie2 = this.pie2 || t, this.pie3 = this.pie3 || n, this.pie4 = this.pie4 || j(e, { l: -10 }), this.pie5 = this.pie5 || j(t, { l: -10 }), this.pie6 = this.pie6 || j(n, { l: -10 }), this.pie7 = this.pie7 || j(e, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || j(e, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || j(e, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || j(e, {
			h: 60,
			l: -20
		}), this.pie11 = this.pie11 || j(e, {
			h: -60,
			l: -20
		}), this.pie12 = this.pie12 || j(e, {
			h: 120,
			l: -10
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || e, this.quadrant2Fill = this.quadrant2Fill || j(e, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || j(e, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || j(e, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || j(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || j(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || j(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || D(this.quadrant1Fill) ? k(this.quadrant1Fill) : A(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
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
		}, this.requirementBackground = this.requirementBackground || e, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? A(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.requirementEdgeLabelBackground = "#FFFFFF", this.git0 = this.git0 || e, this.git1 = this.git1 || t, this.git2 = this.git2 || n, this.git3 = this.git3 || j(e, { h: -30 }), this.git4 = this.git4 || j(e, { h: -60 }), this.git5 = this.git5 || j(e, { h: -90 }), this.git6 = this.git6 || j(e, { h: 60 }), this.git7 = this.git7 || j(e, { h: 120 }), this.darkMode ? (this.git0 = k(this.git0, 25), this.git1 = k(this.git1, 25), this.git2 = k(this.git2, 25), this.git3 = k(this.git3, 25), this.git4 = k(this.git4, 25), this.git5 = k(this.git5, 25), this.git6 = k(this.git6, 25), this.git7 = k(this.git7, 25)) : (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.erEdgeLabelBackground = "#FFFFFF", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Vt, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ht;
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
			this[t] = Wt(this[t], e[t]);
		});
	}
}, sn = /* @__PURE__ */ r((e) => {
	let t = new on();
	return t.calculate(e), t;
}, "getThemeVariables"), cn = class {
	static {
		r(this, "Theme");
	}
	constructor() {
		this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = k(this.primaryColor, 16), this.tertiaryColor = j(this.primaryColor, { h: -160 }), this.primaryBorderColor = M(this.background), this.secondaryBorderColor = z(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = z(this.tertiaryColor, this.darkMode), this.primaryTextColor = M(this.primaryColor), this.secondaryTextColor = M(this.secondaryColor), this.tertiaryTextColor = M(this.tertiaryColor), this.mainBkg = "#111113", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = k(M("#323D47"), 10), this.border1 = "#ccc", this.border2 = C(255, 255, 255, .25), this.arrowheadColor = M(this.background), this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.labelBackground = "#111113", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.noteBkgColor = this.noteBkgColor ?? "#FEF9C3", this.noteTextColor = this.noteTextColor ?? "#28253D", this.THEME_COLOR_LIMIT = 12, this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.nodeBorder = "#FFFFFF", this.stateBorder = "#FFFFFF", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.clusterBkg = "#1E1A2E", this.clusterBorder = "#BDBCCC", this.noteBorderColor = "#FACC15", this.noteFontWeight = 600, this.filterColor = "#FFFFFF";
	}
	updateColors() {
		if (this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#FFFFFF"), this.secondaryColor = this.secondaryColor || j(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || j(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || z(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || z(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || z(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || z(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#FFFFFF", this.secondaryTextColor = this.secondaryTextColor || M(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || M(this.tertiaryColor), this.lineColor = this.lineColor || M(this.background), this.arrowheadColor = this.arrowheadColor || M(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.secondBkg = this.secondBkg === "calculated" ? k(this.mainBkg, 16) : this.secondBkg, this.nodeBorder = this.nodeBorder || this.border1, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? A(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = "#FFFFFF", this.signalColor = "#FFFFFF", this.labelBoxBorderColor = "#BDBCCC", this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || A(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || M(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.sectionBkgColor = this.sectionBkgColor || this.tertiaryColor, this.altSectionBkgColor = this.altSectionBkgColor || "white", this.sectionBkgColor = this.sectionBkgColor || this.secondaryColor, this.sectionBkgColor2 = this.sectionBkgColor2 || this.primaryColor, this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || k(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || this.secondBkg, this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.compositeBackground = "#16141F", this.altBackground = "#16141F", this.compositeTitleBackground = "#16141F", this.stateEdgeLabelBackground = "#16141F", this.fontWeight = 600, this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#f0f0f0", this.compositeTitleBackground = this.compositeTitleBackground || this.mainBkg, this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || this.primaryColor, this.cScale1 = this.cScale1 || this.secondaryColor, this.cScale2 = this.cScale2 || this.tertiaryColor, this.cScale3 = this.cScale3 || j(this.primaryColor, { h: 30 }), this.cScale4 = this.cScale4 || j(this.primaryColor, { h: 60 }), this.cScale5 = this.cScale5 || j(this.primaryColor, { h: 90 }), this.cScale6 = this.cScale6 || j(this.primaryColor, { h: 120 }), this.cScale7 = this.cScale7 || j(this.primaryColor, { h: 150 }), this.cScale8 = this.cScale8 || j(this.primaryColor, {
			h: 210,
			l: 150
		}), this.cScale9 = this.cScale9 || j(this.primaryColor, { h: 270 }), this.cScale10 = this.cScale10 || j(this.primaryColor, { h: 300 }), this.cScale11 = this.cScale11 || j(this.primaryColor, { h: 330 }), this.darkMode) for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = A(this["cScale" + e], 75);
		else for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScale" + e] = A(this["cScale" + e], 25);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || M(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || k(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let e = this.darkMode ? -4 : -1;
		for (let t = 0; t < 5; t++) this["surface" + t] = this["surface" + t] || j(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (5 + t * 3)
		}), this["surfacePeer" + t] = this["surfacePeer" + t] || j(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (8 + t * 3)
		});
		this.classText = this.classText || this.textColor, this.fillType0 = this.fillType0 || this.primaryColor, this.fillType1 = this.fillType1 || this.secondaryColor, this.fillType2 = this.fillType2 || j(this.primaryColor, { h: 64 }), this.fillType3 = this.fillType3 || j(this.secondaryColor, { h: 64 }), this.fillType4 = this.fillType4 || j(this.primaryColor, { h: -64 }), this.fillType5 = this.fillType5 || j(this.secondaryColor, { h: -64 }), this.fillType6 = this.fillType6 || j(this.primaryColor, { h: 128 }), this.fillType7 = this.fillType7 || j(this.secondaryColor, { h: 128 }), this.pie1 = this.pie1 || this.primaryColor, this.pie2 = this.pie2 || this.secondaryColor, this.pie3 = this.pie3 || this.tertiaryColor, this.pie4 = this.pie4 || j(this.primaryColor, { l: -10 }), this.pie5 = this.pie5 || j(this.secondaryColor, { l: -10 }), this.pie6 = this.pie6 || j(this.tertiaryColor, { l: -10 }), this.pie7 = this.pie7 || j(this.primaryColor, {
			h: 60,
			l: -10
		}), this.pie8 = this.pie8 || j(this.primaryColor, {
			h: -60,
			l: -10
		}), this.pie9 = this.pie9 || j(this.primaryColor, {
			h: 120,
			l: 0
		}), this.pie10 = this.pie10 || j(this.primaryColor, {
			h: 60,
			l: -20
		}), this.pie11 = this.pie11 || j(this.primaryColor, {
			h: -60,
			l: -20
		}), this.pie12 = this.pie12 || j(this.primaryColor, {
			h: 120,
			l: -10
		}), this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7", this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || j(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || j(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || j(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || j(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || j(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || j(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || D(this.quadrant1Fill) ? k(this.quadrant1Fill) : A(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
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
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? A(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.requirementEdgeLabelBackground = "#16141F", this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || j(this.primaryColor, { h: -30 }), this.git4 = this.git4 || j(this.primaryColor, { h: -60 }), this.git5 = this.git5 || j(this.primaryColor, { h: -90 }), this.git6 = this.git6 || j(this.primaryColor, { h: 60 }), this.git7 = this.git7 || j(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = k(this.git0, 25), this.git1 = k(this.git1, 25), this.git2 = k(this.git2, 25), this.git3 = k(this.git3, 25), this.git4 = k(this.git4, 25), this.git5 = k(this.git5, 25), this.git6 = k(this.git6, 25), this.git7 = k(this.git7, 25)) : (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.erEdgeLabelBackground = "#16141F", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Vt, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ht;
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
			this[t] = Wt(this[t], e[t]);
		});
	}
}, ln = /* @__PURE__ */ r((e) => {
	let t = new cn();
	return t.calculate(e), t;
}, "getThemeVariables"), un = class {
	static {
		r(this, "Theme");
	}
	constructor() {
		this.background = "#ffffff", this.primaryColor = "#cccccc", this.mainBkg = "#ffffff", this.noteBkgColor = "#fff5ad", this.noteTextColor = "#28253D", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.primaryBorderColor = z("#28253D", this.darkMode), this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.nodeBorder = "#28253D", this.stateBorder = "#28253D", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.tertiaryColor = "#ffffff", this.clusterBkg = "#F9F9FB", this.clusterBorder = "#BDBCCC", this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.actorBorder = "#28253D", this.noteBorderColor = "#FACC15", this.noteFontWeight = 600, this.borderColorArray = [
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
		this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#28253D"), this.secondaryColor = this.secondaryColor || j(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || j(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || z(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || z(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || z(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || z(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#28253D", this.secondaryTextColor = this.secondaryTextColor || M(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || M(this.tertiaryColor), this.lineColor = this.lineColor || M(this.background), this.arrowheadColor = this.arrowheadColor || M(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.nodeBorder = this.nodeBorder || this.primaryBorderColor, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? A(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || A(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || M(this.lineColor), this.rectBkgColor = this.rectBkgColor || (D(this.background) ? k(this.background, 4) : A(this.background, 4));
		let e = "#ECECFE", t = j(e, {
			h: 180,
			l: 5
		});
		this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || e, this.activeTaskBorderColor = this.activeTaskBorderColor || e, this.activeTaskBkgColor = this.activeTaskBkgColor || k(e, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || "lightgrey", this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateEdgeLabelBackground = this.stateEdgeLabelBackground || "#FFFFFF", this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || this.background || this.tertiaryColor, this.altBackground = this.altBackground || "#F9F9FB", this.compositeTitleBackground = this.compositeTitleBackground || "#F9F9FB", this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || "#f4a8ff", this.cScale1 = this.cScale1 || "#46ecd5", this.cScale2 = this.cScale2 || "#ffb86a", this.cScale3 = this.cScale3 || "#dab2ff", this.cScale4 = this.cScale4 || "#7bf1a8", this.cScale5 = this.cScale5 || "#c4b4ff", this.cScale6 = this.cScale6 || "#ffa2a2", this.cScale7 = this.cScale7 || "#ffdf20", this.cScale8 = this.cScale8 || "#a3b3ff", this.cScale9 = this.cScale9 || "#bbf451", this.cScale10 = this.cScale10 || "#74d4ff", this.cScale11 = this.cScale11 || "#ffa1ad", this.sectionBkgColor = this.sectionBkgColor || this.cScale0, this.sectionBkgColor2 = this.sectionBkgColor2 || this.cScale1, this.altSectionBkgColor = this.altSectionBkgColor || "white";
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || M(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || k(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = this["cScaleLabel" + e] || this.scaleLabelColor;
		let n = this.darkMode ? -4 : -1;
		for (let e = 0; e < 5; e++) this["surface" + e] = this["surface" + e] || j(this.mainBkg, {
			h: 180,
			s: -15,
			l: n * (5 + e * 3)
		}), this["surfacePeer" + e] = this["surfacePeer" + e] || j(this.mainBkg, {
			h: 180,
			s: -15,
			l: n * (8 + e * 3)
		});
		this.classText = this.classText || this.textColor;
		for (let e = 0; e < 8; e++) this["fillType" + e] = this["fillType" + e] || this.bkgColorArray[e];
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["pie" + (e + 1)] = this["pie" + (e + 1)] || this["cScale" + e];
		this.pieTitleTextSize = this.pieTitleTextSize || "25px", this.pieTitleTextColor = this.pieTitleTextColor || this.taskTextDarkColor, this.pieSectionTextSize = this.pieSectionTextSize || "17px", this.pieSectionTextColor = this.pieSectionTextColor || this.textColor, this.pieLegendTextSize = this.pieLegendTextSize || "17px", this.pieLegendTextColor = this.pieLegendTextColor || this.taskTextDarkColor, this.pieStrokeColor = this.pieStrokeColor || "black", this.pieStrokeWidth = this.pieStrokeWidth || "2px", this.pieOuterStrokeWidth = this.pieOuterStrokeWidth || "2px", this.pieOuterStrokeColor = this.pieOuterStrokeColor || "black", this.pieOpacity = this.pieOpacity || "0.7";
		for (let e = 0; e < 8; e++) this["venn" + (e + 1)] = this["venn" + (e + 1)] ?? this.borderColorArray[e % this.borderColorArray.length];
		this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || e, this.quadrant2Fill = this.quadrant2Fill || j(e, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || j(e, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || j(e, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || j(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || j(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || j(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || D(this.quadrant1Fill) ? k(this.quadrant1Fill) : A(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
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
		}, this.requirementBackground = this.requirementBackground || e, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? A(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.requirementEdgeLabelBackground = "#FFFFFF", this.git0 = this.git0 || e, this.git1 = this.git1 || "#E9E9F1", this.git2 = this.git2 || t, this.git3 = this.git3 || j(e, { h: -30 }), this.git4 = this.git4 || j(e, { h: -60 }), this.git5 = this.git5 || j(e, { h: -90 }), this.git6 = this.git6 || j(e, { h: 60 }), this.git7 = this.git7 || j(e, { h: 120 }), this.darkMode ? (this.git0 = k(this.git0, 25), this.git1 = k(this.git1, 25), this.git2 = k(this.git2, 25), this.git3 = k(this.git3, 25), this.git4 = k(this.git4, 25), this.git5 = k(this.git5, 25), this.git6 = k(this.git6, 25), this.git7 = k(this.git7, 25)) : (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.fontWeight = 600, this.erEdgeLabelBackground = "#FFFFFF", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Vt, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ht;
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
			this[t] = Wt(this[t], e[t]);
		});
	}
}, dn = /* @__PURE__ */ r((e) => {
	let t = new un();
	return t.calculate(e), t;
}, "getThemeVariables"), fn = class {
	static {
		r(this, "Theme");
	}
	constructor() {
		this.background = "#333", this.primaryColor = "#1f2020", this.secondaryColor = k(this.primaryColor, 16), this.tertiaryColor = j(this.primaryColor, { h: -160 }), this.primaryBorderColor = M(this.background), this.secondaryBorderColor = z(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = z(this.tertiaryColor, this.darkMode), this.primaryTextColor = M(this.primaryColor), this.secondaryTextColor = M(this.secondaryColor), this.tertiaryTextColor = M(this.tertiaryColor), this.mainBkg = "#111113", this.secondBkg = "calculated", this.mainContrastColor = "lightgrey", this.darkTextColor = k(M("#323D47"), 10), this.border1 = "#ccc", this.border2 = C(255, 255, 255, .25), this.arrowheadColor = M(this.background), this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.labelBackground = "#111113", this.textColor = "#ccc", this.THEME_COLOR_LIMIT = 12, this.radius = 12, this.strokeWidth = 2, this.noteBkgColor = this.noteBkgColor ?? "#FEF9C3", this.noteTextColor = this.noteTextColor ?? "#28253D", this.THEME_COLOR_LIMIT = 12, this.fontFamily = "\"Recursive Variable\", arial, sans-serif", this.fontSize = "14px", this.nodeBorder = "#FFFFFF", this.stateBorder = "#FFFFFF", this.useGradient = !1, this.gradientStart = "#0042eb", this.gradientStop = "#eb0042", this.dropShadow = "url(#drop-shadow)", this.nodeShadow = !0, this.archEdgeColor = "calculated", this.archEdgeArrowColor = "calculated", this.archEdgeWidth = "3", this.archGroupBorderColor = this.primaryBorderColor, this.archGroupBorderWidth = "2px", this.clusterBkg = "#1E1A2E", this.clusterBorder = "#BDBCCC", this.noteBorderColor = "#FACC15", this.noteFontWeight = 600, this.borderColorArray = [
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
		this.primaryTextColor = this.primaryTextColor || (this.darkMode ? "#eee" : "#FFFFFF"), this.secondaryColor = this.secondaryColor || j(this.primaryColor, { h: -120 }), this.tertiaryColor = this.tertiaryColor || j(this.primaryColor, {
			h: 180,
			l: 5
		}), this.primaryBorderColor = this.primaryBorderColor || z(this.primaryColor, this.darkMode), this.secondaryBorderColor = this.secondaryBorderColor || z(this.secondaryColor, this.darkMode), this.tertiaryBorderColor = this.tertiaryBorderColor || z(this.tertiaryColor, this.darkMode), this.noteBorderColor = this.noteBorderColor || z(this.noteBkgColor, this.darkMode), this.noteBkgColor = this.noteBkgColor || "#fff5ad", this.noteTextColor = this.noteTextColor || "#FFFFFF", this.secondaryTextColor = this.secondaryTextColor || M(this.secondaryColor), this.tertiaryTextColor = this.tertiaryTextColor || M(this.tertiaryColor), this.lineColor = this.lineColor || M(this.background), this.arrowheadColor = this.arrowheadColor || M(this.background), this.textColor = this.textColor || this.primaryTextColor, this.border2 = this.border2 || this.tertiaryBorderColor, this.nodeBkg = this.nodeBkg || this.primaryColor, this.mainBkg = this.mainBkg || this.primaryColor, this.secondBkg = this.secondBkg === "calculated" ? k(this.mainBkg, 16) : this.secondBkg, this.nodeBorder = this.nodeBorder || this.border1, this.clusterBkg = this.clusterBkg || this.tertiaryColor, this.clusterBorder = this.clusterBorder || this.tertiaryBorderColor, this.defaultLinkColor = this.defaultLinkColor || this.lineColor, this.titleColor = this.titleColor || this.tertiaryTextColor, this.edgeLabelBackground = this.edgeLabelBackground || (this.darkMode ? A(this.secondaryColor, 30) : this.secondaryColor), this.nodeTextColor = this.nodeTextColor || this.primaryTextColor, this.flowContainerStroke = this.flowContainerStroke || this.secondaryBorderColor, this.actorBorder = "#FFFFFF", this.signalColor = "#FFFFFF", this.labelBoxBorderColor = "#BDBCCC", this.actorBorder = this.actorBorder || this.primaryBorderColor, this.actorBkg = this.actorBkg || this.mainBkg, this.actorTextColor = this.actorTextColor || this.primaryTextColor, this.actorLineColor = this.actorLineColor || this.actorBorder, this.labelBoxBkgColor = this.labelBoxBkgColor || this.actorBkg, this.signalColor = this.signalColor || this.textColor, this.signalTextColor = this.signalTextColor || this.textColor, this.labelBoxBorderColor = this.labelBoxBorderColor || this.actorBorder, this.labelTextColor = this.labelTextColor || this.actorTextColor, this.loopTextColor = this.loopTextColor || this.actorTextColor, this.activationBorderColor = this.activationBorderColor || A(this.secondaryColor, 10), this.activationBkgColor = this.activationBkgColor || this.secondaryColor, this.sequenceNumberColor = this.sequenceNumberColor || M(this.lineColor), this.rectBkgColor = this.rectBkgColor || this.tertiaryColor, this.rootLabelColor = "#FFFFFF", this.excludeBkgColor = this.excludeBkgColor || "#eeeeee", this.taskBorderColor = this.taskBorderColor || this.primaryBorderColor, this.taskBkgColor = this.taskBkgColor || this.primaryColor, this.activeTaskBorderColor = this.activeTaskBorderColor || this.primaryColor, this.activeTaskBkgColor = this.activeTaskBkgColor || k(this.primaryColor, 23), this.gridColor = this.gridColor || "lightgrey", this.doneTaskBkgColor = this.doneTaskBkgColor || this.secondBkg, this.doneTaskBorderColor = this.doneTaskBorderColor || "grey", this.critBorderColor = this.critBorderColor || "#ff8888", this.critBkgColor = this.critBkgColor || "red", this.todayLineColor = this.todayLineColor || "red", this.taskTextColor = this.taskTextColor || this.textColor, this.vertLineColor = this.vertLineColor || this.primaryBorderColor, this.taskTextOutsideColor = this.taskTextOutsideColor || this.textColor, this.taskTextLightColor = this.taskTextLightColor || this.textColor, this.taskTextColor = this.taskTextColor || this.primaryTextColor, this.taskTextDarkColor = this.taskTextDarkColor || this.textColor, this.taskTextClickableColor = this.taskTextClickableColor || "#003163", this.archEdgeColor = this.lineColor, this.archEdgeArrowColor = this.lineColor, this.personBorder = this.personBorder || this.primaryBorderColor, this.personBkg = this.personBkg || this.mainBkg, this.transitionColor = this.transitionColor || this.lineColor, this.transitionLabelColor = this.transitionLabelColor || this.textColor, this.stateLabelColor = this.stateLabelColor || this.stateBkg || this.primaryTextColor, this.stateEdgeLabelBackground = this.stateEdgeLabelBackground || "#16141F", this.stateBkg = this.stateBkg || this.mainBkg, this.labelBackgroundColor = this.labelBackgroundColor || this.stateBkg, this.compositeBackground = this.compositeBackground || "#16141F", this.altBackground = this.altBackground || "#16141F", this.compositeTitleBackground = this.compositeTitleBackground || "#16141F", this.compositeBorder = this.compositeBorder || this.nodeBorder, this.innerEndBackground = this.nodeBorder, this.errorBkgColor = this.errorBkgColor || this.tertiaryColor, this.errorTextColor = this.errorTextColor || this.tertiaryTextColor, this.transitionColor = this.transitionColor || this.lineColor, this.specialStateColor = this.lineColor, this.cScale0 = this.cScale0 || "#f4a8ff", this.cScale1 = this.cScale1 || "#46ecd5", this.cScale2 = this.cScale2 || "#ffb86a", this.cScale3 = this.cScale3 || "#dab2ff", this.cScale4 = this.cScale4 || "#7bf1a8", this.cScale5 = this.cScale5 || "#c4b4ff", this.cScale6 = this.cScale6 || "#ffa2a2", this.cScale7 = this.cScale7 || "#ffdf20", this.cScale8 = this.cScale8 || "#a3b3ff", this.cScale9 = this.cScale9 || "#bbf451", this.cScale10 = this.cScale10 || "#74d4ff", this.cScale11 = this.cScale11 || "#ffa1ad", this.sectionBkgColor = this.sectionBkgColor || this.cScale0, this.sectionBkgColor2 = this.sectionBkgColor2 || this.cScale1, this.altSectionBkgColor = this.altSectionBkgColor || this.background;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleInv" + e] = this["cScaleInv" + e] || M(this["cScale" + e]);
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this.darkMode ? this["cScalePeer" + e] = this["cScalePeer" + e] || k(this["cScale" + e], 10) : this["cScalePeer" + e] = this["cScalePeer" + e] || A(this["cScale" + e], 10);
		this.scaleLabelColor = this.scaleLabelColor || this.labelTextColor;
		for (let e = 0; e < this.THEME_COLOR_LIMIT; e++) this["cScaleLabel" + e] = A(this["cScale" + e], 75);
		let e = this.darkMode ? -4 : -1;
		for (let t = 0; t < 5; t++) this["surface" + t] = this["surface" + t] || j(this.mainBkg, {
			h: 180,
			s: -15,
			l: e * (5 + t * 3)
		}), this["surfacePeer" + t] = this["surfacePeer" + t] || j(this.mainBkg, {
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
		this.vennTitleTextColor = this.vennTitleTextColor ?? this.titleColor, this.vennSetTextColor = this.vennSetTextColor ?? this.textColor, this.quadrant1Fill = this.quadrant1Fill || this.primaryColor, this.quadrant2Fill = this.quadrant2Fill || j(this.primaryColor, {
			r: 5,
			g: 5,
			b: 5
		}), this.quadrant3Fill = this.quadrant3Fill || j(this.primaryColor, {
			r: 10,
			g: 10,
			b: 10
		}), this.quadrant4Fill = this.quadrant4Fill || j(this.primaryColor, {
			r: 15,
			g: 15,
			b: 15
		}), this.quadrant1TextFill = this.quadrant1TextFill || this.primaryTextColor, this.quadrant2TextFill = this.quadrant2TextFill || j(this.primaryTextColor, {
			r: -5,
			g: -5,
			b: -5
		}), this.quadrant3TextFill = this.quadrant3TextFill || j(this.primaryTextColor, {
			r: -10,
			g: -10,
			b: -10
		}), this.quadrant4TextFill = this.quadrant4TextFill || j(this.primaryTextColor, {
			r: -15,
			g: -15,
			b: -15
		}), this.quadrantPointFill = this.quadrantPointFill || D(this.quadrant1Fill) ? k(this.quadrant1Fill) : A(this.quadrant1Fill), this.quadrantPointTextFill = this.quadrantPointTextFill || this.primaryTextColor, this.quadrantXAxisTextFill = this.quadrantXAxisTextFill || this.primaryTextColor, this.quadrantYAxisTextFill = this.quadrantYAxisTextFill || this.primaryTextColor, this.quadrantInternalBorderStrokeFill = this.quadrantInternalBorderStrokeFill || this.primaryBorderColor, this.quadrantExternalBorderStrokeFill = this.quadrantExternalBorderStrokeFill || this.primaryBorderColor, this.quadrantTitleFill = this.quadrantTitleFill || this.primaryTextColor, this.xyChart = {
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
		}, this.requirementBackground = this.requirementBackground || this.primaryColor, this.requirementBorderColor = this.requirementBorderColor || this.primaryBorderColor, this.requirementBorderSize = this.requirementBorderSize || "1", this.requirementTextColor = this.requirementTextColor || this.primaryTextColor, this.relationColor = this.relationColor || this.lineColor, this.relationLabelBackground = this.relationLabelBackground || (this.darkMode ? A(this.secondaryColor, 30) : this.secondaryColor), this.relationLabelColor = this.relationLabelColor || this.actorTextColor, this.requirementEdgeLabelBackground = "#16141F", this.git0 = this.git0 || this.primaryColor, this.git1 = this.git1 || this.secondaryColor, this.git2 = this.git2 || this.tertiaryColor, this.git3 = this.git3 || j(this.primaryColor, { h: -30 }), this.git4 = this.git4 || j(this.primaryColor, { h: -60 }), this.git5 = this.git5 || j(this.primaryColor, { h: -90 }), this.git6 = this.git6 || j(this.primaryColor, { h: 60 }), this.git7 = this.git7 || j(this.primaryColor, { h: 120 }), this.darkMode ? (this.git0 = k(this.git0, 25), this.git1 = k(this.git1, 25), this.git2 = k(this.git2, 25), this.git3 = k(this.git3, 25), this.git4 = k(this.git4, 25), this.git5 = k(this.git5, 25), this.git6 = k(this.git6, 25), this.git7 = k(this.git7, 25)) : (this.git0 = A(this.git0, 25), this.git1 = A(this.git1, 25), this.git2 = A(this.git2, 25), this.git3 = A(this.git3, 25), this.git4 = A(this.git4, 25), this.git5 = A(this.git5, 25), this.git6 = A(this.git6, 25), this.git7 = A(this.git7, 25)), this.gitInv0 = this.gitInv0 || M(this.git0), this.gitInv1 = this.gitInv1 || M(this.git1), this.gitInv2 = this.gitInv2 || M(this.git2), this.gitInv3 = this.gitInv3 || M(this.git3), this.gitInv4 = this.gitInv4 || M(this.git4), this.gitInv5 = this.gitInv5 || M(this.git5), this.gitInv6 = this.gitInv6 || M(this.git6), this.gitInv7 = this.gitInv7 || M(this.git7), this.branchLabelColor = this.branchLabelColor || (this.darkMode ? "black" : this.labelTextColor), this.gitBranchLabel0 = this.gitBranchLabel0 || this.branchLabelColor, this.gitBranchLabel1 = this.gitBranchLabel1 || this.branchLabelColor, this.gitBranchLabel2 = this.gitBranchLabel2 || this.branchLabelColor, this.gitBranchLabel3 = this.gitBranchLabel3 || this.branchLabelColor, this.gitBranchLabel4 = this.gitBranchLabel4 || this.branchLabelColor, this.gitBranchLabel5 = this.gitBranchLabel5 || this.branchLabelColor, this.gitBranchLabel6 = this.gitBranchLabel6 || this.branchLabelColor, this.gitBranchLabel7 = this.gitBranchLabel7 || this.branchLabelColor, this.tagLabelColor = this.tagLabelColor || this.primaryTextColor, this.tagLabelBackground = this.tagLabelBackground || this.primaryColor, this.tagLabelBorder = this.tagBorder || this.primaryBorderColor, this.tagLabelFontSize = this.tagLabelFontSize || "10px", this.commitLabelColor = this.commitLabelColor || this.secondaryTextColor, this.commitLabelBackground = this.commitLabelBackground || this.secondaryColor, this.commitLabelFontSize = this.commitLabelFontSize || "10px", this.commitLineColor = this.commitLineColor ?? "#BDBCCC", this.fontWeight = 600, this.erEdgeLabelBackground = "#16141F", this.attributeBackgroundColorOdd = this.attributeBackgroundColorOdd || Vt, this.attributeBackgroundColorEven = this.attributeBackgroundColorEven || Ht;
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
			this[t] = Wt(this[t], e[t]);
		});
	}
}, pn = {
	base: { getThemeVariables: Kt },
	dark: { getThemeVariables: Jt },
	default: { getThemeVariables: Xt },
	forest: { getThemeVariables: Qt },
	neutral: { getThemeVariables: en },
	neo: { getThemeVariables: nn },
	"neo-dark": { getThemeVariables: an },
	redux: { getThemeVariables: sn },
	"redux-dark": { getThemeVariables: ln },
	"redux-color": { getThemeVariables: dn },
	"redux-dark-color": { getThemeVariables: /* @__PURE__ */ r((e) => {
		let t = new fn();
		return t.calculate(e), t;
	}, "getThemeVariables") }
}, mn = {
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
}, hn = {
	...mn,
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
	themeVariables: pn.default.getThemeVariables(),
	sequence: {
		...mn.sequence,
		messageFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.messageFontFamily,
				fontSize: this.messageFontSize,
				fontWeight: this.messageFontWeight
			};
		}, "messageFont"),
		noteFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.noteFontFamily,
				fontSize: this.noteFontSize,
				fontWeight: this.noteFontWeight
			};
		}, "noteFont"),
		actorFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.actorFontFamily,
				fontSize: this.actorFontSize,
				fontWeight: this.actorFontWeight
			};
		}, "actorFont")
	},
	class: {
		theme: mn.class?.theme,
		look: mn.class?.look,
		layout: mn.class?.layout,
		hideEmptyMembersBox: !1,
		hierarchicalNamespaces: !0
	},
	gantt: {
		...mn.gantt,
		tickInterval: void 0,
		useWidth: void 0
	},
	c4: {
		...mn.c4,
		useWidth: void 0,
		personFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.personFontFamily,
				fontSize: this.personFontSize,
				fontWeight: this.personFontWeight
			};
		}, "personFont"),
		flowchart: {
			...mn.flowchart,
			inheritDir: !1
		},
		external_personFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.external_personFontFamily,
				fontSize: this.external_personFontSize,
				fontWeight: this.external_personFontWeight
			};
		}, "external_personFont"),
		systemFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.systemFontFamily,
				fontSize: this.systemFontSize,
				fontWeight: this.systemFontWeight
			};
		}, "systemFont"),
		external_systemFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.external_systemFontFamily,
				fontSize: this.external_systemFontSize,
				fontWeight: this.external_systemFontWeight
			};
		}, "external_systemFont"),
		system_dbFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.system_dbFontFamily,
				fontSize: this.system_dbFontSize,
				fontWeight: this.system_dbFontWeight
			};
		}, "system_dbFont"),
		external_system_dbFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.external_system_dbFontFamily,
				fontSize: this.external_system_dbFontSize,
				fontWeight: this.external_system_dbFontWeight
			};
		}, "external_system_dbFont"),
		system_queueFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.system_queueFontFamily,
				fontSize: this.system_queueFontSize,
				fontWeight: this.system_queueFontWeight
			};
		}, "system_queueFont"),
		external_system_queueFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.external_system_queueFontFamily,
				fontSize: this.external_system_queueFontSize,
				fontWeight: this.external_system_queueFontWeight
			};
		}, "external_system_queueFont"),
		containerFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.containerFontFamily,
				fontSize: this.containerFontSize,
				fontWeight: this.containerFontWeight
			};
		}, "containerFont"),
		external_containerFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.external_containerFontFamily,
				fontSize: this.external_containerFontSize,
				fontWeight: this.external_containerFontWeight
			};
		}, "external_containerFont"),
		container_dbFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.container_dbFontFamily,
				fontSize: this.container_dbFontSize,
				fontWeight: this.container_dbFontWeight
			};
		}, "container_dbFont"),
		external_container_dbFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.external_container_dbFontFamily,
				fontSize: this.external_container_dbFontSize,
				fontWeight: this.external_container_dbFontWeight
			};
		}, "external_container_dbFont"),
		container_queueFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.container_queueFontFamily,
				fontSize: this.container_queueFontSize,
				fontWeight: this.container_queueFontWeight
			};
		}, "container_queueFont"),
		external_container_queueFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.external_container_queueFontFamily,
				fontSize: this.external_container_queueFontSize,
				fontWeight: this.external_container_queueFontWeight
			};
		}, "external_container_queueFont"),
		componentFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.componentFontFamily,
				fontSize: this.componentFontSize,
				fontWeight: this.componentFontWeight
			};
		}, "componentFont"),
		external_componentFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.external_componentFontFamily,
				fontSize: this.external_componentFontSize,
				fontWeight: this.external_componentFontWeight
			};
		}, "external_componentFont"),
		component_dbFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.component_dbFontFamily,
				fontSize: this.component_dbFontSize,
				fontWeight: this.component_dbFontWeight
			};
		}, "component_dbFont"),
		external_component_dbFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.external_component_dbFontFamily,
				fontSize: this.external_component_dbFontSize,
				fontWeight: this.external_component_dbFontWeight
			};
		}, "external_component_dbFont"),
		component_queueFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.component_queueFontFamily,
				fontSize: this.component_queueFontSize,
				fontWeight: this.component_queueFontWeight
			};
		}, "component_queueFont"),
		external_component_queueFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.external_component_queueFontFamily,
				fontSize: this.external_component_queueFontSize,
				fontWeight: this.external_component_queueFontWeight
			};
		}, "external_component_queueFont"),
		boundaryFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.boundaryFontFamily,
				fontSize: this.boundaryFontSize,
				fontWeight: this.boundaryFontWeight
			};
		}, "boundaryFont"),
		messageFont: /* @__PURE__ */ r(function() {
			return {
				fontFamily: this.messageFontFamily,
				fontSize: this.messageFontSize,
				fontWeight: this.messageFontWeight
			};
		}, "messageFont")
	},
	pie: {
		...mn.pie,
		useWidth: 984
	},
	xyChart: {
		...mn.xyChart,
		useWidth: void 0
	},
	requirement: {
		...mn.requirement,
		useWidth: void 0
	},
	packet: { ...mn.packet },
	eventmodeling: { ...mn.eventmodeling },
	treeView: {
		...mn.treeView,
		useWidth: void 0
	},
	radar: { ...mn.radar },
	usecase: { ...mn.usecase },
	railroad: {
		...mn.railroad,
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
	ishikawa: { ...mn.ishikawa },
	sankey: {
		...mn.sankey,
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
	venn: { ...mn.venn },
	cynefin: { ...mn.cynefin }
}, gn = /* @__PURE__ */ r((e, t = "") => Object.keys(e).reduce((n, r) => Array.isArray(e[r]) ? n : typeof e[r] == "object" && e[r] !== null ? [
	...n,
	t + r,
	...gn(e[r], "")
] : [...n, t + r], []), "keyify"), _n = new Set(gn(hn, "")), vn = hn, yn = {
	"flowchart-v2": "flowchart",
	"flowchart-elk": "flowchart",
	classDiagram: "class",
	stateDiagram: "state",
	xychart: "xyChart",
	railroadAbnf: "railroad",
	railroadEbnf: "railroad",
	railroadPeg: "railroad"
}, bn = /* @__PURE__ */ r((e) => yn[e] ?? e, "getDiagramConfigKey"), xn = {
	nodeColors: /^#[\da-f]{3,8}$|^rgb\([\d\s%,.]+\)$|^hsl\([\d\s%,.]+\)$|^[a-z]+$/i,
	filenameIcons: /^[\w-]+(?::[\w-]+)?$/,
	extensionIcons: /^[\w-]+(?::[\w-]+)?$/
}, Sn = /* @__PURE__ */ r((e, t) => {
	for (let n of Object.keys(e)) {
		let r = e[n];
		(n.startsWith("__") || n.includes("proto") || n.includes("constr") || typeof r != "string" || !t.test(r)) && (c.debug("sanitize deleting dictionary entry:", n, r), delete e[n]);
	}
}, "sanitizeDictionaryConfig"), Cn = /* @__PURE__ */ r((e) => {
	if (c.debug("sanitizeDirective called with", e), typeof e == "object" && e) {
		if (Array.isArray(e)) e.forEach((e) => Cn(e));
		else {
			for (let t of Object.keys(e)) if (c.debug("Checking key", t), t.startsWith("__") || t.includes("proto") || t.includes("constr") || !_n.has(t) || e[t] == null) c.debug("sanitize deleting key: ", t), delete e[t];
			else if (typeof e[t] == "object") {
				let n = xn[t];
				n ? Sn(e[t], n) : (c.debug("sanitizing object", t), Cn(e[t]));
			} else for (let n of [
				"themeCSS",
				"fontFamily",
				"altFontFamily"
			]) t.includes(n) && (c.debug("sanitizing css option", t), e[t] = wn(e[t]));
			if (e.themeVariables) for (let t of Object.keys(e.themeVariables)) {
				let n = e.themeVariables[t];
				n?.match && !n.match(/^[\d "#%(),.;A-Za-z]+$/) && (e.themeVariables[t] = "");
			}
			c.debug("After sanitization", e);
		}
	}
}, "sanitizeDirective"), wn = /* @__PURE__ */ r((e) => {
	let t = 0, n = 0;
	for (let r of e) {
		if (t < n) return "{ /* ERROR: Unbalanced CSS */ }";
		r === "{" ? t++ : r === "}" && n++;
	}
	return t === n ? e : "{ /* ERROR: Unbalanced CSS */ }";
}, "sanitizeCss"), Tn = Object.freeze(vn), En = [
	"theme",
	"look",
	"layout"
], Dn = /* @__PURE__ */ new Set([
	"classic",
	"handDrawn",
	"neo"
]), On = /* @__PURE__ */ r((e, t) => e === "theme" ? t === "null" || Object.hasOwn(pn, t) : e !== "look" || Dn.has(t), "isUsableAppearance"), kn = /* @__PURE__ */ r((e, t, n) => {
	if (e) return [e[t]?.[n], e[n]].find((e) => e !== void 0 && On(n, e));
}, "readAppearance"), An = /* @__PURE__ */ r((e) => !(e === !1 || [
	"false",
	"null",
	"0"
].includes(String(e).trim().toLowerCase())), "evaluate"), jn = Bt({}, Tn), Mn, Nn = {}, Pn = [], Fn = Bt({}, Tn), In, Ln = /* @__PURE__ */ r((e, t) => {
	if (!In) return;
	let n = [
		t,
		...[...Pn].reverse(),
		Nn,
		Tn
	], r = e[In];
	for (let t of En) for (let i of n) {
		let n = kn(i, In, t);
		if (n !== void 0) {
			e[t] = n, r?.[t] !== void 0 && (r[t] = n);
			break;
		}
	}
}, "resolveAppearance"), Rn = /* @__PURE__ */ r((e, t) => {
	let n = Bt({}, e), r = {};
	for (let e of t) Gn(e), r = Bt(r, e);
	if (n = Bt(n, r), Ln(n, r), (r.theme || n.theme !== e.theme) && n.theme && Object.hasOwn(pn, n.theme)) {
		let e = Bt(Bt({}, Mn).themeVariables || {}, r.themeVariables);
		n.themeVariables = pn[n.theme].getThemeVariables(e);
	}
	return Fn = n, Zn(Fn), Fn;
}, "updateCurrentConfig"), zn = /* @__PURE__ */ r((e) => {
	In = e === void 0 ? void 0 : bn(e), Rn(jn, Pn);
}, "setDiagramConfigScope"), Bn = /* @__PURE__ */ r((e) => (jn = Bt({}, Tn), jn = Bt(jn, e), Nn = Bt({}, e), e.theme && Object.hasOwn(pn, e.theme) && (jn.themeVariables = pn[e.theme].getThemeVariables(e.themeVariables)), Rn(jn, Pn), jn), "setSiteConfig"), Vn = /* @__PURE__ */ r((e) => {
	Mn = Bt({}, e);
}, "saveConfigFromInitialize"), Hn = /* @__PURE__ */ r((e) => (jn = Bt(jn, e), Nn = Bt(Nn, e), Rn(jn, Pn), jn), "updateSiteConfig"), Un = /* @__PURE__ */ r(() => Bt({}, jn), "getSiteConfig"), Wn = /* @__PURE__ */ r((e) => (Rn(Fn, [e]), B()), "setConfig"), B = /* @__PURE__ */ r(() => Bt({}, Fn), "getConfig"), Gn = /* @__PURE__ */ r((e) => {
	e && (["secure", ...jn.secure ?? []].forEach((t) => {
		Object.hasOwn(e, t) && (c.debug(`Denied attempt to modify a secure key ${t}`, e[t]), delete e[t]);
	}), Object.keys(e).forEach((t) => {
		t.startsWith("__") && delete e[t];
	}), Object.keys(e).forEach((t) => {
		typeof e[t] == "string" && (e[t].includes("<") || e[t].includes(">") || e[t].includes("url(data:")) && delete e[t], typeof e[t] == "object" && Gn(e[t]);
	}));
}, "sanitize"), Kn = /* @__PURE__ */ r((e) => {
	Cn(e), e.fontFamily && !e.themeVariables?.fontFamily && (e.themeVariables = {
		...e.themeVariables,
		fontFamily: e.fontFamily
	}), Pn.push(e), Rn(jn, Pn);
}, "addDirective"), qn = /* @__PURE__ */ r((e = jn) => {
	Pn = [], In = void 0, Rn(e, Pn);
}, "reset"), Jn = {
	LAZY_LOAD_DEPRECATED: "The configuration options lazyLoadedDiagrams and loadExternalDiagramsAtStartup are deprecated. Please use registerExternalDiagrams instead.",
	FLOWCHART_HTML_LABELS_DEPRECATED: "flowchart.htmlLabels is deprecated. Please use global htmlLabels instead."
}, Yn = {}, Xn = /* @__PURE__ */ r((e) => {
	Yn[e] || (c.warn(Jn[e]), Yn[e] = !0);
}, "issueWarning"), Zn = /* @__PURE__ */ r((e) => {
	e && (e.lazyLoadedDiagrams || e.loadExternalDiagramsAtStartup) && Xn("LAZY_LOAD_DEPRECATED");
}, "checkConfig"), Qn = /* @__PURE__ */ r(() => {
	let e = {};
	Mn && (e = Bt(e, Mn));
	for (let t of Pn) e = Bt(e, t);
	return e;
}, "getUserDefinedConfig"), $n = /* @__PURE__ */ r((e) => (e.flowchart?.htmlLabels != null && Xn("FLOWCHART_HTML_LABELS_DEPRECATED"), An(e.htmlLabels ?? e.flowchart?.htmlLabels ?? !0)), "getEffectiveHtmlLabels"), er = /<\/?br\s*\/?>/gi, tr = new RegExp(er.source, "i"), nr = /* @__PURE__ */ r((e) => e ? fr(e).replace(/\\n/g, "#br#").split("#br#") : [""], "getRows"), rr = /* @__PURE__ */ (() => {
	let e = !1;
	return () => {
		e ||= (ir(), !0);
	};
})();
function ir() {
	let e = "data-temp-href-target";
	Et.addHook("beforeSanitizeAttributes", (t) => {
		t.tagName === "A" && t.hasAttribute("target") && t.setAttribute(e, t.getAttribute("target") ?? "");
	}), Et.addHook("afterSanitizeAttributes", (t) => {
		t.tagName === "A" && t.hasAttribute(e) && (t.setAttribute("target", t.getAttribute(e) ?? ""), t.removeAttribute(e), t.getAttribute("target") === "_blank" && t.setAttribute("rel", "noopener"));
	});
}
r(ir, "setupDompurifyHooks");
var ar = /* @__PURE__ */ r((e) => (rr(), Et.sanitize(e)), "removeScript"), or = /* @__PURE__ */ r((e, t) => {
	if ($n(t)) {
		let n = t.securityLevel;
		n === "antiscript" || n === "strict" || n === "sandbox" ? e = ar(e) : n !== "loose" && (e = fr(e), e = e.replace(/</g, "&lt;").replace(/>/g, "&gt;"), e = e.replace(/=/g, "&equals;"), e = dr(e));
	}
	return e;
}, "sanitizeMore"), sr = /* @__PURE__ */ r((e, t) => e && (e = t.dompurifyConfig ? Et.sanitize(or(e, t), t.dompurifyConfig).toString() : Et.sanitize(or(e, t), { FORBID_TAGS: ["style"] }).toString(), e), "sanitizeText"), cr = /* @__PURE__ */ r((e, t) => typeof e == "string" ? sr(e, t) : e.flat().map((e) => sr(e, t)), "sanitizeTextOrArray"), lr = /* @__PURE__ */ r((e) => tr.test(e), "hasBreaks"), ur = /* @__PURE__ */ r((e) => e.split(er), "splitBreaks"), dr = /* @__PURE__ */ r((e) => e.replace(/#br#/g, "<br/>"), "placeholderToBreak"), fr = /* @__PURE__ */ r((e) => e.replace(er, "#br#"), "breakToPlaceholder"), pr = /* @__PURE__ */ r((e) => {
	let t = "";
	return e && (t = window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.search, t = CSS.escape(t)), t;
}, "getUrl"), mr = /* @__PURE__ */ r(function(...e) {
	let t = e.filter((e) => !isNaN(e));
	return Math.max(...t);
}, "getMax"), hr = /* @__PURE__ */ r(function(...e) {
	let t = e.filter((e) => !isNaN(e));
	return Math.min(...t);
}, "getMin"), gr = /* @__PURE__ */ r(function(e) {
	let t = e.split(/(,)/), n = [];
	for (let e = 0; e < t.length; e++) {
		let r = t[e];
		if (r === "," && e > 0 && e + 1 < t.length) {
			let i = t[e - 1], a = t[e + 1];
			vr(i, a) && (r = i + "," + a, e++, n.pop());
		}
		n.push(yr(r));
	}
	return n.join("");
}, "parseGenericTypes"), _r = /* @__PURE__ */ r((e, t) => Math.max(0, e.split(t).length - 1), "countOccurrence"), vr = /* @__PURE__ */ r((e, t) => {
	let n = _r(e, "~"), r = _r(t, "~");
	return n === 1 && r === 1;
}, "shouldCombineSets"), yr = /* @__PURE__ */ r((e) => {
	let t = _r(e, "~"), n = !1;
	if (t <= 1) return e;
	t % 2 != 0 && e.startsWith("~") && (e = e.substring(1), n = !0);
	let r = [...e], i = r.indexOf("~"), a = r.lastIndexOf("~");
	for (; i !== -1 && a !== -1 && i !== a;) r[i] = "<", r[a] = ">", i = r.indexOf("~"), a = r.lastIndexOf("~");
	return n && r.unshift("~"), r.join("");
}, "processSet"), br = /* @__PURE__ */ r(() => window.MathMLElement !== void 0, "isMathMLSupported"), xr = /\$\$(.*?)\$\$/g, Sr = /* @__PURE__ */ r((e) => (e.match(xr)?.length ?? 0) > 0, "hasKatex"), Cr = /* @__PURE__ */ r(async (e, t) => {
	let n = document.createElement("div");
	n.innerHTML = await Tr(e, t), n.id = "katex-temp", n.style.visibility = "hidden", n.style.position = "absolute", n.style.top = "0", document.querySelector("body")?.insertAdjacentElement("beforeend", n);
	let r = {
		width: n.clientWidth,
		height: n.clientHeight
	};
	return n.remove(), r;
}, "calculateMathMLDimensions"), wr = /* @__PURE__ */ r(async (e, t) => {
	if (!Sr(e)) return e;
	if (!(br() || t.legacyMathML || t.forceLegacyMathML)) return e.replace(xr, "MathML is unsupported in this environment.");
	{
		let { default: n } = await import("./katex-DYrbUC6w.js"), r = t.forceLegacyMathML || !br() && t.legacyMathML ? "htmlAndMathml" : "mathml";
		return e.split(er).map((e) => Sr(e) ? `<div style="display: flex; align-items: center; justify-content: center; white-space: nowrap;">${e}</div>` : `<div>${e}</div>`).join("").replace(xr, (e, t) => n.renderToString(t, {
			throwOnError: !0,
			displayMode: !0,
			output: r
		}).replace(/\n/g, " ").replace(/<annotation.*<\/annotation>/g, ""));
	}
}, "renderKatexUnsanitized"), Tr = /* @__PURE__ */ r(async (e, t) => sr(await wr(e, t), t), "renderKatexSanitized"), Er = {
	getRows: nr,
	sanitizeText: sr,
	sanitizeTextOrArray: cr,
	hasBreaks: lr,
	splitBreaks: ur,
	lineBreakRegex: er,
	removeScript: ar,
	getUrl: pr,
	evaluate: An,
	getMax: mr,
	getMin: hr
}, Dr = /* @__PURE__ */ r(function(e, t) {
	for (let n of t) e.attr(n[0], n[1]);
}, "d3Attrs"), Or = /* @__PURE__ */ r(function(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	return n ? (r.set("width", "100%"), r.set("style", `max-width: ${t}px;`)) : (r.set("height", e), r.set("width", t)), r;
}, "calculateSvgSizeAttrs"), kr = /* @__PURE__ */ r(function(e, t, n, r) {
	Dr(e, Or(t, n, r));
}, "configureSvgSize"), Ar = /* @__PURE__ */ r(function(e, t, n, r) {
	let i = t.node().getBBox(), a = i.width, o = i.height;
	c.info(`SVG bounds: ${a}x${o}`, i);
	let s = 0, l = 0;
	c.info(`Graph bounds: ${s}x${l}`, e), s = a + n * 2, l = o + n * 2, c.info(`Calculated bounds: ${s}x${l}`), kr(t, l, s, r);
	let u = `${i.x - n} ${i.y - n} ${i.width + 2 * n} ${i.height + 2 * n}`;
	t.attr("viewBox", u);
}, "setupGraphViewbox"), jr = {};
function Mr(e) {
	return [...e.cssRules].map((e) => e.cssText).join("\n");
}
r(Mr, "cssStyleSheetToString");
var Nr = /* @__PURE__ */ r((e, t, n, r) => {
	let i = "";
	return e in jr && jr[e] ? i = jr[e]({
		...n,
		svgId: r
	}) : c.warn(`No theme found for ${e}`), `& {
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
}, "getStyles"), Pr = /* @__PURE__ */ r((e, t) => {
	t !== void 0 && (jr[e] = t);
}, "addStylesForDiagram"), Fr = Nr, Ir = {};
i(Ir, {
	clear: () => Vr,
	getAccDescription: () => Gr,
	getAccTitle: () => Ur,
	getDiagramTitle: () => qr,
	setAccDescription: () => Wr,
	setAccTitle: () => Hr,
	setDiagramTitle: () => Kr
});
var Lr = "", Rr = "", zr = "", Br = /* @__PURE__ */ r((e) => sr(e, B()), "sanitizeText"), Vr = /* @__PURE__ */ r(() => {
	Lr = "", zr = "", Rr = "";
}, "clear"), Hr = /* @__PURE__ */ r((e) => {
	Lr = Br(e).replace(/^\s+/g, "");
}, "setAccTitle"), Ur = /* @__PURE__ */ r(() => Lr, "getAccTitle"), Wr = /* @__PURE__ */ r((e) => {
	zr = Br(e).replace(/\n\s+/g, "\n");
}, "setAccDescription"), Gr = /* @__PURE__ */ r(() => zr, "getAccDescription"), Kr = /* @__PURE__ */ r((e) => {
	Rr = Br(e);
}, "setDiagramTitle"), qr = /* @__PURE__ */ r(() => Rr, "getDiagramTitle"), Jr = c, Yr = l, V = B, Xr = Wn, Zr = Tn, Qr = /* @__PURE__ */ r((e) => sr(e, V()), "sanitizeText"), $r = Ar, ei = /* @__PURE__ */ r(() => Ir, "getCommonDb"), ti = {}, ni = /* @__PURE__ */ r((e, t, n) => {
	ti[e] && Jr.warn(`Diagram with id ${e} already registered. Overwriting.`), ti[e] = t, n && Lt(e, n), Pr(e, t.styles), t.injectUtils?.(Jr, Yr, V, Qr, $r, ei(), () => {});
}, "registerDiagram"), ri = /* @__PURE__ */ r((e) => {
	if (e in ti) return ti[e];
	throw new ii(e);
}, "getDiagram"), ii = class extends Error {
	static {
		r(this, "DiagramNotFoundError");
	}
	constructor(e) {
		super(`Diagram ${e} not found.`);
	}
}, ai = { value: () => {} };
function oi() {
	for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
		if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw Error("illegal type: " + r);
		n[r] = [];
	}
	return new si(n);
}
function si(e) {
	this._ = e;
}
function ci(e, t) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var n = "", r = e.indexOf(".");
		if (r >= 0 && (n = e.slice(r + 1), e = e.slice(0, r)), e && !t.hasOwnProperty(e)) throw Error("unknown type: " + e);
		return {
			type: e,
			name: n
		};
	});
}
si.prototype = oi.prototype = {
	constructor: si,
	on: function(e, t) {
		var n = this._, r = ci(e + "", n), i, a = -1, o = r.length;
		if (arguments.length < 2) {
			for (; ++a < o;) if ((i = (e = r[a]).type) && (i = li(n[i], e.name))) return i;
		} else {
			if (t != null && typeof t != "function") throw Error("invalid callback: " + t);
			for (; ++a < o;) if (i = (e = r[a]).type) n[i] = ui(n[i], e.name, t);
			else if (t == null) for (i in n) n[i] = ui(n[i], e.name, null);
			return this;
		}
	},
	copy: function() {
		var e = {}, t = this._;
		for (var n in t) e[n] = t[n].slice();
		return new si(e);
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
function li(e, t) {
	for (var n = 0, r = e.length, i; n < r; ++n) if ((i = e[n]).name === t) return i.value;
}
function ui(e, t, n) {
	for (var r = 0, i = e.length; r < i; ++r) if (e[r].name === t) {
		e[r] = ai, e = e.slice(0, r).concat(e.slice(r + 1));
		break;
	}
	return n != null && e.push({
		name: t,
		value: n
	}), e;
}
var di = {
	svg: "http://www.w3.org/2000/svg",
	xhtml: "http://www.w3.org/1999/xhtml",
	xlink: "http://www.w3.org/1999/xlink",
	xml: "http://www.w3.org/XML/1998/namespace",
	xmlns: "http://www.w3.org/2000/xmlns/"
};
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/namespace.js
function fi(e) {
	var t = e += "", n = t.indexOf(":");
	return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), di.hasOwnProperty(t) ? {
		space: di[t],
		local: e
	} : e;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/creator.js
function pi(e) {
	return function() {
		var t = this.ownerDocument, n = this.namespaceURI;
		return n === "http://www.w3.org/1999/xhtml" && t.documentElement.namespaceURI === "http://www.w3.org/1999/xhtml" ? t.createElement(e) : t.createElementNS(n, e);
	};
}
function mi(e) {
	return function() {
		return this.ownerDocument.createElementNS(e.space, e.local);
	};
}
function hi(e) {
	var t = fi(e);
	return (t.local ? mi : pi)(t);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selector.js
function gi() {}
function _i(e) {
	return e == null ? gi : function() {
		return this.querySelector(e);
	};
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/select.js
function vi(e) {
	typeof e != "function" && (e = _i(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = Array(o), c, l, u = 0; u < o; ++u) (c = a[u]) && (l = e.call(c, c.__data__, u, a)) && ("__data__" in c && (l.__data__ = c.__data__), s[u] = l);
	return new oo(r, this._parents);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/array.js
function yi(e) {
	return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selectorAll.js
function bi() {
	return [];
}
function xi(e) {
	return e == null ? bi : function() {
		return this.querySelectorAll(e);
	};
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/selectAll.js
function Si(e) {
	return function() {
		return yi(e.apply(this, arguments));
	};
}
function Ci(e) {
	e = typeof e == "function" ? Si(e) : xi(e);
	for (var t = this._groups, n = t.length, r = [], i = [], a = 0; a < n; ++a) for (var o = t[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && (r.push(e.call(c, c.__data__, l, o)), i.push(c));
	return new oo(r, i);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/matcher.js
function wi(e) {
	return function() {
		return this.matches(e);
	};
}
function Ti(e) {
	return function(t) {
		return t.matches(e);
	};
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/selectChild.js
var Ei = Array.prototype.find;
function Di(e) {
	return function() {
		return Ei.call(this.children, e);
	};
}
function Oi() {
	return this.firstElementChild;
}
function ki(e) {
	return this.select(e == null ? Oi : Di(typeof e == "function" ? e : Ti(e)));
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/selectChildren.js
var Ai = Array.prototype.filter;
function ji() {
	return Array.from(this.children);
}
function Mi(e) {
	return function() {
		return Ai.call(this.children, e);
	};
}
function Ni(e) {
	return this.selectAll(e == null ? ji : Mi(typeof e == "function" ? e : Ti(e)));
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/filter.js
function Pi(e) {
	typeof e != "function" && (e = wi(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
	return new oo(r, this._parents);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/sparse.js
function Fi(e) {
	return Array(e.length);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/enter.js
function Ii() {
	return new oo(this._enter || this._groups.map(Fi), this._parents);
}
function Li(e, t) {
	this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Li.prototype = {
	constructor: Li,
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
function Ri(e) {
	return function() {
		return e;
	};
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/data.js
function zi(e, t, n, r, i, a) {
	for (var o = 0, s, c = t.length, l = a.length; o < l; ++o) (s = t[o]) ? (s.__data__ = a[o], r[o] = s) : n[o] = new Li(e, a[o]);
	for (; o < c; ++o) (s = t[o]) && (i[o] = s);
}
function Bi(e, t, n, r, i, a, o) {
	var s, c, l = /* @__PURE__ */ new Map(), u = t.length, d = a.length, f = Array(u), p;
	for (s = 0; s < u; ++s) (c = t[s]) && (f[s] = p = o.call(c, c.__data__, s, t) + "", l.has(p) ? i[s] = c : l.set(p, c));
	for (s = 0; s < d; ++s) p = o.call(e, a[s], s, a) + "", (c = l.get(p)) ? (r[s] = c, c.__data__ = a[s], l.delete(p)) : n[s] = new Li(e, a[s]);
	for (s = 0; s < u; ++s) (c = t[s]) && l.get(f[s]) === c && (i[s] = c);
}
function Vi(e) {
	return e.__data__;
}
function Hi(e, t) {
	if (!arguments.length) return Array.from(this, Vi);
	var n = t ? Bi : zi, r = this._parents, i = this._groups;
	typeof e != "function" && (e = Ri(e));
	for (var a = i.length, o = Array(a), s = Array(a), c = Array(a), l = 0; l < a; ++l) {
		var u = r[l], d = i[l], f = d.length, p = Ui(e.call(u, u && u.__data__, l, r)), m = p.length, h = s[l] = Array(m), g = o[l] = Array(m);
		n(u, d, h, g, c[l] = Array(f), p, t);
		for (var _ = 0, v = 0, y, b; _ < m; ++_) if (y = h[_]) {
			for (_ >= v && (v = _ + 1); !(b = g[v]) && ++v < m;);
			y._next = b || null;
		}
	}
	return o = new oo(o, r), o._enter = s, o._exit = c, o;
}
function Ui(e) {
	return typeof e == "object" && "length" in e ? e : Array.from(e);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/exit.js
function Wi() {
	return new oo(this._exit || this._groups.map(Fi), this._parents);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/join.js
function Gi(e, t, n) {
	var r = this.enter(), i = this, a = this.exit();
	return typeof e == "function" ? (r = e(r), r &&= r.selection()) : r = r.append(e + ""), t != null && (i = t(i), i &&= i.selection()), n == null ? a.remove() : n(a), r && i ? r.merge(i).order() : i;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/merge.js
function Ki(e) {
	for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, i = n.length, a = r.length, o = Math.min(i, a), s = Array(i), c = 0; c < o; ++c) for (var l = n[c], u = r[c], d = l.length, f = s[c] = Array(d), p, m = 0; m < d; ++m) (p = l[m] || u[m]) && (f[m] = p);
	for (; c < i; ++c) s[c] = n[c];
	return new oo(s, this._parents);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/order.js
function qi() {
	for (var e = this._groups, t = -1, n = e.length; ++t < n;) for (var r = e[t], i = r.length - 1, a = r[i], o; --i >= 0;) (o = r[i]) && (a && o.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(o, a), a = o);
	return this;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/sort.js
function Ji(e) {
	e ||= Yi;
	function t(t, n) {
		return t && n ? e(t.__data__, n.__data__) : !t - !n;
	}
	for (var n = this._groups, r = n.length, i = Array(r), a = 0; a < r; ++a) {
		for (var o = n[a], s = o.length, c = i[a] = Array(s), l, u = 0; u < s; ++u) (l = o[u]) && (c[u] = l);
		c.sort(t);
	}
	return new oo(i, this._parents).order();
}
function Yi(e, t) {
	return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/call.js
function Xi() {
	var e = arguments[0];
	return arguments[0] = this, e.apply(null, arguments), this;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/nodes.js
function Zi() {
	return Array.from(this);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/node.js
function Qi() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length; i < a; ++i) {
		var o = r[i];
		if (o) return o;
	}
	return null;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/size.js
function $i() {
	let e = 0;
	for (let t of this) ++e;
	return e;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/empty.js
function ea() {
	return !this.node();
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/each.js
function ta(e) {
	for (var t = this._groups, n = 0, r = t.length; n < r; ++n) for (var i = t[n], a = 0, o = i.length, s; a < o; ++a) (s = i[a]) && e.call(s, s.__data__, a, i);
	return this;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/attr.js
function na(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function ra(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function ia(e, t) {
	return function() {
		this.setAttribute(e, t);
	};
}
function aa(e, t) {
	return function() {
		this.setAttributeNS(e.space, e.local, t);
	};
}
function oa(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
	};
}
function sa(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
	};
}
function ca(e, t) {
	var n = fi(e);
	if (arguments.length < 2) {
		var r = this.node();
		return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
	}
	return this.each((t == null ? n.local ? ra : na : typeof t == "function" ? n.local ? sa : oa : n.local ? aa : ia)(n, t));
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/window.js
function la(e) {
	return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/style.js
function ua(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function da(e, t, n) {
	return function() {
		this.style.setProperty(e, t, n);
	};
}
function fa(e, t, n) {
	return function() {
		var r = t.apply(this, arguments);
		r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
	};
}
function pa(e, t, n) {
	return arguments.length > 1 ? this.each((t == null ? ua : typeof t == "function" ? fa : da)(e, t, n ?? "")) : ma(this.node(), e);
}
function ma(e, t) {
	return e.style.getPropertyValue(t) || la(e).getComputedStyle(e, null).getPropertyValue(t);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/property.js
function ha(e) {
	return function() {
		delete this[e];
	};
}
function ga(e, t) {
	return function() {
		this[e] = t;
	};
}
function _a(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? delete this[e] : this[e] = n;
	};
}
function va(e, t) {
	return arguments.length > 1 ? this.each((t == null ? ha : typeof t == "function" ? _a : ga)(e, t)) : this.node()[e];
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/classed.js
function ya(e) {
	return e.trim().split(/^|\s+/);
}
function ba(e) {
	return e.classList || new xa(e);
}
function xa(e) {
	this._node = e, this._names = ya(e.getAttribute("class") || "");
}
xa.prototype = {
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
function Sa(e, t) {
	for (var n = ba(e), r = -1, i = t.length; ++r < i;) n.add(t[r]);
}
function Ca(e, t) {
	for (var n = ba(e), r = -1, i = t.length; ++r < i;) n.remove(t[r]);
}
function wa(e) {
	return function() {
		Sa(this, e);
	};
}
function Ta(e) {
	return function() {
		Ca(this, e);
	};
}
function Ea(e, t) {
	return function() {
		(t.apply(this, arguments) ? Sa : Ca)(this, e);
	};
}
function Da(e, t) {
	var n = ya(e + "");
	if (arguments.length < 2) {
		for (var r = ba(this.node()), i = -1, a = n.length; ++i < a;) if (!r.contains(n[i])) return !1;
		return !0;
	}
	return this.each((typeof t == "function" ? Ea : t ? wa : Ta)(n, t));
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/text.js
function Oa() {
	this.textContent = "";
}
function ka(e) {
	return function() {
		this.textContent = e;
	};
}
function Aa(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.textContent = t ?? "";
	};
}
function ja(e) {
	return arguments.length ? this.each(e == null ? Oa : (typeof e == "function" ? Aa : ka)(e)) : this.node().textContent;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/html.js
function Ma() {
	this.innerHTML = "";
}
function Na(e) {
	return function() {
		this.innerHTML = e;
	};
}
function Pa(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.innerHTML = t ?? "";
	};
}
function Fa(e) {
	return arguments.length ? this.each(e == null ? Ma : (typeof e == "function" ? Pa : Na)(e)) : this.node().innerHTML;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/raise.js
function Ia() {
	this.nextSibling && this.parentNode.appendChild(this);
}
function La() {
	return this.each(Ia);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/lower.js
function Ra() {
	this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function za() {
	return this.each(Ra);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/append.js
function Ba(e) {
	var t = typeof e == "function" ? e : hi(e);
	return this.select(function() {
		return this.appendChild(t.apply(this, arguments));
	});
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/insert.js
function Va() {
	return null;
}
function Ha(e, t) {
	var n = typeof e == "function" ? e : hi(e), r = t == null ? Va : typeof t == "function" ? t : _i(t);
	return this.select(function() {
		return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
	});
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/remove.js
function Ua() {
	var e = this.parentNode;
	e && e.removeChild(this);
}
function Wa() {
	return this.each(Ua);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/clone.js
function Ga() {
	var e = this.cloneNode(!1), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Ka() {
	var e = this.cloneNode(!0), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function qa(e) {
	return this.select(e ? Ka : Ga);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/datum.js
function Ja(e) {
	return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/on.js
function Ya(e) {
	return function(t) {
		e.call(this, t, this.__data__);
	};
}
function Xa(e) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var t = "", n = e.indexOf(".");
		return n >= 0 && (t = e.slice(n + 1), e = e.slice(0, n)), {
			type: e,
			name: t
		};
	});
}
function Za(e) {
	return function() {
		var t = this.__on;
		if (t) {
			for (var n = 0, r = -1, i = t.length, a; n < i; ++n) a = t[n], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++r] = a;
			++r ? t.length = r : delete this.__on;
		}
	};
}
function Qa(e, t, n) {
	return function() {
		var r = this.__on, i, a = Ya(t);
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
function $a(e, t, n) {
	var r = Xa(e + ""), i, a = r.length, o;
	if (arguments.length < 2) {
		var s = this.node().__on;
		if (s) {
			for (var c = 0, l = s.length, u; c < l; ++c) for (i = 0, u = s[c]; i < a; ++i) if ((o = r[i]).type === u.type && o.name === u.name) return u.value;
		}
	} else {
		for (s = t ? Qa : Za, i = 0; i < a; ++i) this.each(s(r[i], t, n));
		return this;
	}
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/dispatch.js
function eo(e, t, n) {
	var r = la(e), i = r.CustomEvent;
	typeof i == "function" ? i = new i(t, n) : (i = r.document.createEvent("Event"), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i);
}
function to(e, t) {
	return function() {
		return eo(this, e, t);
	};
}
function no(e, t) {
	return function() {
		return eo(this, e, t.apply(this, arguments));
	};
}
function ro(e, t) {
	return this.each((typeof t == "function" ? no : to)(e, t));
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/iterator.js
function* io() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length, o; i < a; ++i) (o = r[i]) && (yield o);
}
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/index.js
var ao = [null];
function oo(e, t) {
	this._groups = e, this._parents = t;
}
function so() {
	return new oo([[document.documentElement]], ao);
}
function co() {
	return this;
}
oo.prototype = so.prototype = {
	constructor: oo,
	select: vi,
	selectAll: Ci,
	selectChild: ki,
	selectChildren: Ni,
	filter: Pi,
	data: Hi,
	enter: Ii,
	exit: Wi,
	join: Gi,
	merge: Ki,
	selection: co,
	order: qi,
	sort: Ji,
	call: Xi,
	nodes: Zi,
	node: Qi,
	size: $i,
	empty: ea,
	each: ta,
	attr: ca,
	style: pa,
	property: va,
	classed: Da,
	text: ja,
	html: Fa,
	raise: La,
	lower: za,
	append: Ba,
	insert: Ha,
	remove: Wa,
	clone: qa,
	datum: Ja,
	on: $a,
	dispatch: ro,
	[Symbol.iterator]: io
};
// node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/select.js
function H(e) {
	return typeof e == "string" ? new oo([[document.querySelector(e)]], [document.documentElement]) : new oo([[e]], ao);
}
// node_modules/.pnpm/d3-color@3.1.0/node_modules/d3-color/src/define.js
function lo(e, t, n) {
	e.prototype = t.prototype = n, n.constructor = e;
}
function uo(e, t) {
	var n = Object.create(e.prototype);
	for (var r in t) n[r] = t[r];
	return n;
}
// node_modules/.pnpm/d3-color@3.1.0/node_modules/d3-color/src/color.js
function fo() {}
var po = .7, mo = 1 / po, ho = "\\s*([+-]?\\d+)\\s*", go = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", _o = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", vo = /^#([0-9a-f]{3,8})$/, yo = RegExp(`^rgb\\(${ho},${ho},${ho}\\)$`), bo = RegExp(`^rgb\\(${_o},${_o},${_o}\\)$`), xo = RegExp(`^rgba\\(${ho},${ho},${ho},${go}\\)$`), So = RegExp(`^rgba\\(${_o},${_o},${_o},${go}\\)$`), Co = RegExp(`^hsl\\(${go},${_o},${_o}\\)$`), wo = RegExp(`^hsla\\(${go},${_o},${_o},${go}\\)$`), To = {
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
lo(fo, Ao, {
	copy(e) {
		return Object.assign(new this.constructor(), this, e);
	},
	displayable() {
		return this.rgb().displayable();
	},
	hex: Eo,
	formatHex: Eo,
	formatHex8: Do,
	formatHsl: Oo,
	formatRgb: ko,
	toString: ko
});
function Eo() {
	return this.rgb().formatHex();
}
function Do() {
	return this.rgb().formatHex8();
}
function Oo() {
	return Uo(this).formatHsl();
}
function ko() {
	return this.rgb().formatRgb();
}
function Ao(e) {
	var t, n;
	return e = (e + "").trim().toLowerCase(), (t = vo.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? jo(t) : n === 3 ? new Fo(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Mo(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Mo(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = yo.exec(e)) ? new Fo(t[1], t[2], t[3], 1) : (t = bo.exec(e)) ? new Fo(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = xo.exec(e)) ? Mo(t[1], t[2], t[3], t[4]) : (t = So.exec(e)) ? Mo(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = Co.exec(e)) ? Ho(t[1], t[2] / 100, t[3] / 100, 1) : (t = wo.exec(e)) ? Ho(t[1], t[2] / 100, t[3] / 100, t[4]) : To.hasOwnProperty(e) ? jo(To[e]) : e === "transparent" ? new Fo(NaN, NaN, NaN, 0) : null;
}
function jo(e) {
	return new Fo(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Mo(e, t, n, r) {
	return r <= 0 && (e = t = n = NaN), new Fo(e, t, n, r);
}
function No(e) {
	return e instanceof fo || (e = Ao(e)), e ? (e = e.rgb(), new Fo(e.r, e.g, e.b, e.opacity)) : new Fo();
}
function Po(e, t, n, r) {
	return arguments.length === 1 ? No(e) : new Fo(e, t, n, r ?? 1);
}
function Fo(e, t, n, r) {
	this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
lo(Fo, Po, uo(fo, {
	brighter(e) {
		return e = e == null ? mo : mo ** +e, new Fo(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? po : po ** +e, new Fo(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	rgb() {
		return this;
	},
	clamp() {
		return new Fo(Bo(this.r), Bo(this.g), Bo(this.b), zo(this.opacity));
	},
	displayable() {
		return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
	},
	hex: Io,
	formatHex: Io,
	formatHex8: Lo,
	formatRgb: Ro,
	toString: Ro
}));
function Io() {
	return `#${Vo(this.r)}${Vo(this.g)}${Vo(this.b)}`;
}
function Lo() {
	return `#${Vo(this.r)}${Vo(this.g)}${Vo(this.b)}${Vo((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Ro() {
	let e = zo(this.opacity);
	return `${e === 1 ? "rgb(" : "rgba("}${Bo(this.r)}, ${Bo(this.g)}, ${Bo(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function zo(e) {
	return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Bo(e) {
	return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Vo(e) {
	return e = Bo(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Ho(e, t, n, r) {
	return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Go(e, t, n, r);
}
function Uo(e) {
	if (e instanceof Go) return new Go(e.h, e.s, e.l, e.opacity);
	if (e instanceof fo || (e = Ao(e)), !e) return new Go();
	if (e instanceof Go) return e;
	e = e.rgb();
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = Math.min(t, n, r), a = Math.max(t, n, r), o = NaN, s = a - i, c = (a + i) / 2;
	return s ? (o = t === a ? (n - r) / s + (n < r) * 6 : n === a ? (r - t) / s + 2 : (t - n) / s + 4, s /= c < .5 ? a + i : 2 - a - i, o *= 60) : s = c > 0 && c < 1 ? 0 : o, new Go(o, s, c, e.opacity);
}
function Wo(e, t, n, r) {
	return arguments.length === 1 ? Uo(e) : new Go(e, t, n, r ?? 1);
}
function Go(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
lo(Go, Wo, uo(fo, {
	brighter(e) {
		return e = e == null ? mo : mo ** +e, new Go(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? po : po ** +e, new Go(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < .5 ? n : 1 - n) * t, i = 2 * n - r;
		return new Fo(Jo(e >= 240 ? e - 240 : e + 120, i, r), Jo(e, i, r), Jo(e < 120 ? e + 240 : e - 120, i, r), this.opacity);
	},
	clamp() {
		return new Go(Ko(this.h), qo(this.s), qo(this.l), zo(this.opacity));
	},
	displayable() {
		return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
	},
	formatHsl() {
		let e = zo(this.opacity);
		return `${e === 1 ? "hsl(" : "hsla("}${Ko(this.h)}, ${qo(this.s) * 100}%, ${qo(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
	}
}));
function Ko(e) {
	return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function qo(e) {
	return Math.max(0, Math.min(1, e || 0));
}
function Jo(e, t, n) {
	return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/constant.js
var Yo = (e) => () => e;
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/color.js
function Xo(e, t) {
	return function(n) {
		return e + n * t;
	};
}
function Zo(e, t, n) {
	return e **= +n, t = t ** +n - e, n = 1 / n, function(r) {
		return (e + r * t) ** +n;
	};
}
function Qo(e, t) {
	var n = t - e;
	return n ? Xo(e, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n) : Yo(isNaN(e) ? t : e);
}
function $o(e) {
	return (e = +e) == 1 ? es : function(t, n) {
		return n - t ? Zo(t, n, e) : Yo(isNaN(t) ? n : t);
	};
}
function es(e, t) {
	var n = t - e;
	return n ? Xo(e, n) : Yo(isNaN(e) ? t : e);
}
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/rgb.js
var ts = (function e(t) {
	var n = $o(t);
	function r(e, t) {
		var r = n((e = Po(e)).r, (t = Po(t)).r), i = n(e.g, t.g), a = n(e.b, t.b), o = es(e.opacity, t.opacity);
		return function(t) {
			return e.r = r(t), e.g = i(t), e.b = a(t), e.opacity = o(t), e + "";
		};
	}
	return r.gamma = e, r;
})(1);
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/number.js
function ns(e, t) {
	return e = +e, t = +t, function(n) {
		return e * (1 - n) + t * n;
	};
}
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/string.js
var rs = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, is = new RegExp(rs.source, "g");
function as(e) {
	return function() {
		return e;
	};
}
function os(e) {
	return function(t) {
		return e(t) + "";
	};
}
function ss(e, t) {
	var n = rs.lastIndex = is.lastIndex = 0, r, i, a, o = -1, s = [], c = [];
	for (e += "", t += ""; (r = rs.exec(e)) && (i = is.exec(t));) (a = i.index) > n && (a = t.slice(n, a), s[o] ? s[o] += a : s[++o] = a), (r = r[0]) === (i = i[0]) ? s[o] ? s[o] += i : s[++o] = i : (s[++o] = null, c.push({
		i: o,
		x: ns(r, i)
	})), n = is.lastIndex;
	return n < t.length && (a = t.slice(n), s[o] ? s[o] += a : s[++o] = a), s.length < 2 ? c[0] ? os(c[0].x) : as(t) : (t = c.length, function(e) {
		for (var n = 0, r; n < t; ++n) s[(r = c[n]).i] = r.x(e);
		return s.join("");
	});
}
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/transform/decompose.js
var cs = 180 / Math.PI, ls = {
	translateX: 0,
	translateY: 0,
	rotate: 0,
	skewX: 0,
	scaleX: 1,
	scaleY: 1
};
function us(e, t, n, r, i, a) {
	var o, s, c;
	return (o = Math.sqrt(e * e + t * t)) && (e /= o, t /= o), (c = e * n + t * r) && (n -= e * c, r -= t * c), (s = Math.sqrt(n * n + r * r)) && (n /= s, r /= s, c /= s), e * r < t * n && (e = -e, t = -t, c = -c, o = -o), {
		translateX: i,
		translateY: a,
		rotate: Math.atan2(t, e) * cs,
		skewX: Math.atan(c) * cs,
		scaleX: o,
		scaleY: s
	};
}
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/transform/parse.js
var ds;
function fs(e) {
	let t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
	return t.isIdentity ? ls : us(t.a, t.b, t.c, t.d, t.e, t.f);
}
function ps(e) {
	return e == null || (ds ||= document.createElementNS("http://www.w3.org/2000/svg", "g"), ds.setAttribute("transform", e), !(e = ds.transform.baseVal.consolidate())) ? ls : (e = e.matrix, us(e.a, e.b, e.c, e.d, e.e, e.f));
}
// node_modules/.pnpm/d3-interpolate@3.0.1/node_modules/d3-interpolate/src/transform/index.js
function ms(e, t, n, r) {
	function i(e) {
		return e.length ? e.pop() + " " : "";
	}
	function a(e, r, i, a, o, s) {
		if (e !== i || r !== a) {
			var c = o.push("translate(", null, t, null, n);
			s.push({
				i: c - 4,
				x: ns(e, i)
			}, {
				i: c - 2,
				x: ns(r, a)
			});
		} else (i || a) && o.push("translate(" + i + t + a + n);
	}
	function o(e, t, n, a) {
		e === t ? t && n.push(i(n) + "rotate(" + t + r) : (e - t > 180 ? t += 360 : t - e > 180 && (e += 360), a.push({
			i: n.push(i(n) + "rotate(", null, r) - 2,
			x: ns(e, t)
		}));
	}
	function s(e, t, n, a) {
		e === t ? t && n.push(i(n) + "skewX(" + t + r) : a.push({
			i: n.push(i(n) + "skewX(", null, r) - 2,
			x: ns(e, t)
		});
	}
	function c(e, t, n, r, a, o) {
		if (e !== n || t !== r) {
			var s = a.push(i(a) + "scale(", null, ",", null, ")");
			o.push({
				i: s - 4,
				x: ns(e, n)
			}, {
				i: s - 2,
				x: ns(t, r)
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
var hs = ms(fs, "px, ", "px)", "deg)"), gs = ms(ps, ", ", ")", ")"), _s = 0, vs = 0, ys = 0, bs = 1e3, xs, Ss, Cs = 0, ws = 0, Ts = 0, Es = typeof performance == "object" && performance.now ? performance : Date, Ds = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
	setTimeout(e, 17);
};
function Os() {
	return ws ||= (Ds(ks), Es.now() + Ts);
}
function ks() {
	ws = 0;
}
function As() {
	this._call = this._time = this._next = null;
}
As.prototype = js.prototype = {
	constructor: As,
	restart: function(e, t, n) {
		if (typeof e != "function") throw TypeError("callback is not a function");
		n = (n == null ? Os() : +n) + (t == null ? 0 : +t), !this._next && Ss !== this && (Ss ? Ss._next = this : xs = this, Ss = this), this._call = e, this._time = n, Is();
	},
	stop: function() {
		this._call && (this._call = null, this._time = 1e400, Is());
	}
};
function js(e, t, n) {
	var r = new As();
	return r.restart(e, t, n), r;
}
function Ms() {
	Os(), ++_s;
	for (var e = xs, t; e;) (t = ws - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
	--_s;
}
function Ns() {
	ws = (Cs = Es.now()) + Ts, _s = vs = 0;
	try {
		Ms();
	} finally {
		_s = 0, Fs(), ws = 0;
	}
}
function Ps() {
	var e = Es.now(), t = e - Cs;
	t > bs && (Ts -= t, Cs = e);
}
function Fs() {
	for (var e, t = xs, n, r = 1e400; t;) t._call ? (r > t._time && (r = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : xs = n);
	Ss = e, Is(r);
}
function Is(e) {
	_s || (vs &&= clearTimeout(vs), e - ws > 24 ? (e < 1e400 && (vs = setTimeout(Ns, e - Es.now() - Ts)), ys &&= clearInterval(ys)) : (ys ||= (Cs = Es.now(), setInterval(Ps, bs)), _s = 1, Ds(Ns)));
}
// node_modules/.pnpm/d3-timer@3.0.1/node_modules/d3-timer/src/timeout.js
function Ls(e, t, n) {
	var r = new As();
	return t = t == null ? 0 : +t, r.restart((n) => {
		r.stop(), e(n + t);
	}, t, n), r;
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/schedule.js
var Rs = oi("start", "end", "cancel", "interrupt"), zs = [];
function Bs(e, t, n, r, i, a) {
	var o = e.__transition;
	if (!o) e.__transition = {};
	else if (n in o) return;
	Ws(e, n, {
		name: t,
		index: r,
		group: i,
		on: Rs,
		tween: zs,
		time: a.time,
		delay: a.delay,
		duration: a.duration,
		ease: a.ease,
		timer: null,
		state: 0
	});
}
function Vs(e, t) {
	var n = Us(e, t);
	if (n.state > 0) throw Error("too late; already scheduled");
	return n;
}
function Hs(e, t) {
	var n = Us(e, t);
	if (n.state > 3) throw Error("too late; already running");
	return n;
}
function Us(e, t) {
	var n = e.__transition;
	if (!n || !(n = n[t])) throw Error("transition not found");
	return n;
}
function Ws(e, t, n) {
	var r = e.__transition, i;
	r[t] = n, n.timer = js(a, 0, n.time);
	function a(e) {
		n.state = 1, n.timer.restart(o, n.delay, n.time), n.delay <= e && o(e - n.delay);
	}
	function o(a) {
		var l, u, d, f;
		if (n.state !== 1) return c();
		for (l in r) if (f = r[l], f.name === n.name) {
			if (f.state === 3) return Ls(o);
			f.state === 4 ? (f.state = 6, f.timer.stop(), f.on.call("interrupt", e, e.__data__, f.index, f.group), delete r[l]) : +l < t && (f.state = 6, f.timer.stop(), f.on.call("cancel", e, e.__data__, f.index, f.group), delete r[l]);
		}
		if (Ls(function() {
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
function Gs(e, t) {
	var n = e.__transition, r, i, a = !0, o;
	if (n) {
		for (o in t = t == null ? null : t + "", n) (r = n[o]).name === t ? (i = r.state > 2 && r.state < 5, r.state = 6, r.timer.stop(), r.on.call(i ? "interrupt" : "cancel", e, e.__data__, r.index, r.group), delete n[o]) : a = !1;
		a && delete e.__transition;
	}
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/tween.js
function Ks(e, t) {
	var n, r;
	return function() {
		var i = Hs(this, e), a = i.tween;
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
function qs(e, t, n) {
	var r, i;
	if (typeof n != "function") throw Error();
	return function() {
		var a = Hs(this, e), o = a.tween;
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
function Js(e, t) {
	var n = this._id;
	if (e += "", arguments.length < 2) {
		for (var r = Us(this.node(), n).tween, i = 0, a = r.length, o; i < a; ++i) if ((o = r[i]).name === e) return o.value;
		return null;
	}
	return this.each((t == null ? Ks : qs)(n, e, t));
}
function Ys(e, t, n) {
	var r = e._id;
	return e.each(function() {
		var e = Hs(this, r);
		(e.value ||= {})[t] = n.apply(this, arguments);
	}), function(e) {
		return Us(e, r).value[t];
	};
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/interpolate.js
function Xs(e, t) {
	var n;
	return (typeof t == "number" ? ns : t instanceof Ao ? ts : (n = Ao(t)) ? (t = n, ts) : ss)(e, t);
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/attr.js
function Zs(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function Qs(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function $s(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = this.getAttribute(e);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function ec(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = this.getAttributeNS(e.space, e.local);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function tc(e, t, n) {
	var r, i, a;
	return function() {
		var o, s = n(this), c;
		return s == null ? void this.removeAttribute(e) : (o = this.getAttribute(e), c = s + "", o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s)));
	};
}
function nc(e, t, n) {
	var r, i, a;
	return function() {
		var o, s = n(this), c;
		return s == null ? void this.removeAttributeNS(e.space, e.local) : (o = this.getAttributeNS(e.space, e.local), c = s + "", o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s)));
	};
}
function rc(e, t) {
	var n = fi(e), r = n === "transform" ? gs : Xs;
	return this.attrTween(e, typeof t == "function" ? (n.local ? nc : tc)(n, r, Ys(this, "attr." + e, t)) : t == null ? (n.local ? Qs : Zs)(n) : (n.local ? ec : $s)(n, r, t));
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/attrTween.js
function ic(e, t) {
	return function(n) {
		this.setAttribute(e, t.call(this, n));
	};
}
function ac(e, t) {
	return function(n) {
		this.setAttributeNS(e.space, e.local, t.call(this, n));
	};
}
function oc(e, t) {
	var n, r;
	function i() {
		var i = t.apply(this, arguments);
		return i !== r && (n = (r = i) && ac(e, i)), n;
	}
	return i._value = t, i;
}
function sc(e, t) {
	var n, r;
	function i() {
		var i = t.apply(this, arguments);
		return i !== r && (n = (r = i) && ic(e, i)), n;
	}
	return i._value = t, i;
}
function cc(e, t) {
	var n = "attr." + e;
	if (arguments.length < 2) return (n = this.tween(n)) && n._value;
	if (t == null) return this.tween(n, null);
	if (typeof t != "function") throw Error();
	var r = fi(e);
	return this.tween(n, (r.local ? oc : sc)(r, t));
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/delay.js
function lc(e, t) {
	return function() {
		Vs(this, e).delay = +t.apply(this, arguments);
	};
}
function uc(e, t) {
	return t = +t, function() {
		Vs(this, e).delay = t;
	};
}
function dc(e) {
	var t = this._id;
	return arguments.length ? this.each((typeof e == "function" ? lc : uc)(t, e)) : Us(this.node(), t).delay;
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/duration.js
function fc(e, t) {
	return function() {
		Hs(this, e).duration = +t.apply(this, arguments);
	};
}
function pc(e, t) {
	return t = +t, function() {
		Hs(this, e).duration = t;
	};
}
function mc(e) {
	var t = this._id;
	return arguments.length ? this.each((typeof e == "function" ? fc : pc)(t, e)) : Us(this.node(), t).duration;
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/ease.js
function hc(e, t) {
	if (typeof t != "function") throw Error();
	return function() {
		Hs(this, e).ease = t;
	};
}
function gc(e) {
	var t = this._id;
	return arguments.length ? this.each(hc(t, e)) : Us(this.node(), t).ease;
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/easeVarying.js
function _c(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		if (typeof n != "function") throw Error();
		Hs(this, e).ease = n;
	};
}
function vc(e) {
	if (typeof e != "function") throw Error();
	return this.each(_c(this._id, e));
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/filter.js
function yc(e) {
	typeof e != "function" && (e = wi(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
	return new Jc(r, this._parents, this._name, this._id);
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/merge.js
function bc(e) {
	if (e._id !== this._id) throw Error();
	for (var t = this._groups, n = e._groups, r = t.length, i = n.length, a = Math.min(r, i), o = Array(r), s = 0; s < a; ++s) for (var c = t[s], l = n[s], u = c.length, d = o[s] = Array(u), f, p = 0; p < u; ++p) (f = c[p] || l[p]) && (d[p] = f);
	for (; s < r; ++s) o[s] = t[s];
	return new Jc(o, this._parents, this._name, this._id);
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/on.js
function xc(e) {
	return (e + "").trim().split(/^|\s+/).every(function(e) {
		var t = e.indexOf(".");
		return t >= 0 && (e = e.slice(0, t)), !e || e === "start";
	});
}
function Sc(e, t, n) {
	var r, i, a = xc(t) ? Vs : Hs;
	return function() {
		var o = a(this, e), s = o.on;
		s !== r && (i = (r = s).copy()).on(t, n), o.on = i;
	};
}
function Cc(e, t) {
	var n = this._id;
	return arguments.length < 2 ? Us(this.node(), n).on.on(e) : this.each(Sc(n, e, t));
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/remove.js
function wc(e) {
	return function() {
		var t = this.parentNode;
		for (var n in this.__transition) if (+n !== e) return;
		t && t.removeChild(this);
	};
}
function Tc() {
	return this.on("end.remove", wc(this._id));
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/select.js
function Ec(e) {
	var t = this._name, n = this._id;
	typeof e != "function" && (e = _i(e));
	for (var r = this._groups, i = r.length, a = Array(i), o = 0; o < i; ++o) for (var s = r[o], c = s.length, l = a[o] = Array(c), u, d, f = 0; f < c; ++f) (u = s[f]) && (d = e.call(u, u.__data__, f, s)) && ("__data__" in u && (d.__data__ = u.__data__), l[f] = d, Bs(l[f], t, n, f, l, Us(u, n)));
	return new Jc(a, this._parents, t, n);
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/selectAll.js
function Dc(e) {
	var t = this._name, n = this._id;
	typeof e != "function" && (e = xi(e));
	for (var r = this._groups, i = r.length, a = [], o = [], s = 0; s < i; ++s) for (var c = r[s], l = c.length, u, d = 0; d < l; ++d) if (u = c[d]) {
		for (var f = e.call(u, u.__data__, d, c), p, m = Us(u, n), h = 0, g = f.length; h < g; ++h) (p = f[h]) && Bs(p, t, n, h, f, m);
		a.push(f), o.push(u);
	}
	return new Jc(a, o, t, n);
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/selection.js
var Oc = so.prototype.constructor;
function kc() {
	return new Oc(this._groups, this._parents);
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/style.js
function Ac(e, t) {
	var n, r, i;
	return function() {
		var a = ma(this, e), o = (this.style.removeProperty(e), ma(this, e));
		return a === o ? null : a === n && o === r ? i : i = t(n = a, r = o);
	};
}
function jc(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function Mc(e, t, n) {
	var r, i = n + "", a;
	return function() {
		var o = ma(this, e);
		return o === i ? null : o === r ? a : a = t(r = o, n);
	};
}
function Nc(e, t, n) {
	var r, i, a;
	return function() {
		var o = ma(this, e), s = n(this), c = s + "";
		return s ?? (c = s = (this.style.removeProperty(e), ma(this, e))), o === c ? null : o === r && c === i ? a : (i = c, a = t(r = o, s));
	};
}
function Pc(e, t) {
	var n, r, i, a = "style." + t, o = "end." + a, s;
	return function() {
		var c = Hs(this, e), l = c.on, u = c.value[a] == null ? s ||= jc(t) : void 0;
		(l !== n || i !== u) && (r = (n = l).copy()).on(o, i = u), c.on = r;
	};
}
function Fc(e, t, n) {
	var r = (e += "") == "transform" ? hs : Xs;
	return t == null ? this.styleTween(e, Ac(e, r)).on("end.style." + e, jc(e)) : typeof t == "function" ? this.styleTween(e, Nc(e, r, Ys(this, "style." + e, t))).each(Pc(this._id, e)) : this.styleTween(e, Mc(e, r, t), n).on("end.style." + e, null);
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/styleTween.js
function Ic(e, t, n) {
	return function(r) {
		this.style.setProperty(e, t.call(this, r), n);
	};
}
function Lc(e, t, n) {
	var r, i;
	function a() {
		var a = t.apply(this, arguments);
		return a !== i && (r = (i = a) && Ic(e, a, n)), r;
	}
	return a._value = t, a;
}
function Rc(e, t, n) {
	var r = "style." + (e += "");
	if (arguments.length < 2) return (r = this.tween(r)) && r._value;
	if (t == null) return this.tween(r, null);
	if (typeof t != "function") throw Error();
	return this.tween(r, Lc(e, t, n ?? ""));
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/text.js
function zc(e) {
	return function() {
		this.textContent = e;
	};
}
function Bc(e) {
	return function() {
		var t = e(this);
		this.textContent = t ?? "";
	};
}
function Vc(e) {
	return this.tween("text", typeof e == "function" ? Bc(Ys(this, "text", e)) : zc(e == null ? "" : e + ""));
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/textTween.js
function Hc(e) {
	return function(t) {
		this.textContent = e.call(this, t);
	};
}
function Uc(e) {
	var t, n;
	function r() {
		var r = e.apply(this, arguments);
		return r !== n && (t = (n = r) && Hc(r)), t;
	}
	return r._value = e, r;
}
function Wc(e) {
	var t = "text";
	if (arguments.length < 1) return (t = this.tween(t)) && t._value;
	if (e == null) return this.tween(t, null);
	if (typeof e != "function") throw Error();
	return this.tween(t, Uc(e));
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/transition.js
function Gc() {
	for (var e = this._name, t = this._id, n = Yc(), r = this._groups, i = r.length, a = 0; a < i; ++a) for (var o = r[a], s = o.length, c, l = 0; l < s; ++l) if (c = o[l]) {
		var u = Us(c, t);
		Bs(c, e, n, l, o, {
			time: u.time + u.delay + u.duration,
			delay: 0,
			duration: u.duration,
			ease: u.ease
		});
	}
	return new Jc(r, this._parents, e, n);
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/end.js
function Kc() {
	var e, t, n = this, r = n._id, i = n.size();
	return new Promise(function(a, o) {
		var s = { value: o }, c = { value: function() {
			--i === 0 && a();
		} };
		n.each(function() {
			var n = Hs(this, r), i = n.on;
			i !== e && (t = (e = i).copy(), t._.cancel.push(s), t._.interrupt.push(s), t._.end.push(c)), n.on = t;
		}), i === 0 && a();
	});
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/transition/index.js
var qc = 0;
function Jc(e, t, n, r) {
	this._groups = e, this._parents = t, this._name = n, this._id = r;
}
function Yc() {
	return ++qc;
}
var Xc = so.prototype;
Jc.prototype = {
	constructor: Jc,
	select: Ec,
	selectAll: Dc,
	selectChild: Xc.selectChild,
	selectChildren: Xc.selectChildren,
	filter: yc,
	merge: bc,
	selection: kc,
	transition: Gc,
	call: Xc.call,
	nodes: Xc.nodes,
	node: Xc.node,
	size: Xc.size,
	empty: Xc.empty,
	each: Xc.each,
	on: Cc,
	attr: rc,
	attrTween: cc,
	style: Fc,
	styleTween: Rc,
	text: Vc,
	textTween: Wc,
	remove: Tc,
	tween: Js,
	delay: dc,
	duration: mc,
	ease: gc,
	easeVarying: vc,
	end: Kc,
	[Symbol.iterator]: Xc[Symbol.iterator]
};
// node_modules/.pnpm/d3-ease@3.0.1/node_modules/d3-ease/src/cubic.js
function Zc(e) {
	return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
// node_modules/.pnpm/d3-transition@3.0.1_d3-selection@3.0.0/node_modules/d3-transition/src/selection/transition.js
var Qc = {
	time: null,
	delay: 0,
	duration: 250,
	ease: Zc
};
function $c(e, t) {
	for (var n; !(n = e.__transition) || !(n = n[t]);) if (!(e = e.parentNode)) throw Error(`transition ${t} not found`);
	return n;
}
so.prototype.interrupt = function(e) {
	return this.each(function() {
		Gs(this, e);
	});
}, so.prototype.transition = function(e) {
	var t, n;
	e instanceof Jc ? (t = e._id, e = e._name) : (t = Yc(), (n = Qc).time = Os(), e = e == null ? null : e + "");
	for (var r = this._groups, i = r.length, a = 0; a < i; ++a) for (var o = r[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && Bs(c, e, t, l, o, n || $c(c, t));
	return new Jc(r, this._parents, e, t);
};
// node_modules/.pnpm/d3-brush@3.0.0/node_modules/d3-brush/src/brush.js
var { abs: el, max: tl, min: nl } = Math;
["w", "e"].map(rl), ["n", "s"].map(rl), [
	"n",
	"w",
	"e",
	"s",
	"nw",
	"ne",
	"sw",
	"se"
].map(rl);
function rl(e) {
	return { type: e };
}
// node_modules/.pnpm/d3-path@3.1.0/node_modules/d3-path/src/path.js
var il = Math.PI, al = 2 * il, ol = 1e-6, sl = al - ol;
function cl(e) {
	this._ += e[0];
	for (let t = 1, n = e.length; t < n; ++t) this._ += arguments[t] + e[t];
}
function ll(e) {
	let t = Math.floor(e);
	if (!(t >= 0)) throw Error(`invalid digits: ${e}`);
	if (t > 15) return cl;
	let n = 10 ** t;
	return function(e) {
		this._ += e[0];
		for (let t = 1, r = e.length; t < r; ++t) this._ += Math.round(arguments[t] * n) / n + e[t];
	};
}
var ul = class {
	constructor(e) {
		this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = e == null ? cl : ll(e);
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
		else if (d > ol) {
			if (!(Math.abs(u * s - c * l) > ol) || !i) this._append`L${this._x1 = e},${this._y1 = t}`;
			else {
				let f = n - a, p = r - o, m = s * s + c * c, h = f * f + p * p, g = Math.sqrt(m), _ = Math.sqrt(d), v = i * Math.tan((il - Math.acos((m + d - h) / (2 * g * _))) / 2), y = v / _, b = v / g;
				Math.abs(y - 1) > ol && this._append`L${e + y * l},${t + y * u}`, this._append`A${i},${i},0,0,${+(u * f > l * p)},${this._x1 = e + b * s},${this._y1 = t + b * c}`;
			}
		}
	}
	arc(e, t, n, r, i, a) {
		if (e = +e, t = +t, n = +n, a = !!a, n < 0) throw Error(`negative radius: ${n}`);
		let o = n * Math.cos(r), s = n * Math.sin(r), c = e + o, l = t + s, u = 1 ^ a, d = a ? r - i : i - r;
		this._x1 === null ? this._append`M${c},${l}` : (Math.abs(this._x1 - c) > ol || Math.abs(this._y1 - l) > ol) && this._append`L${c},${l}`, n && (d < 0 && (d = d % al + al), d > sl ? this._append`A${n},${n},0,1,${u},${e - o},${t - s}A${n},${n},0,1,${u},${this._x1 = c},${this._y1 = l}` : d > ol && this._append`A${n},${n},0,${+(d >= il)},${u},${this._x1 = e + n * Math.cos(i)},${this._y1 = t + n * Math.sin(i)}`);
	}
	rect(e, t, n, r) {
		this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +t}h${n = +n}v${+r}h${-n}Z`;
	}
	toString() {
		return this._;
	}
};
ul.prototype;
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/constant.js
function dl(e) {
	return function() {
		return e;
	};
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/math.js
var fl = Math.abs, pl = Math.atan2, ml = Math.cos, hl = Math.max, gl = Math.min, _l = Math.sin, vl = Math.sqrt, yl = 1e-12, bl = Math.PI, xl = bl / 2, Sl = 2 * bl;
function Cl(e) {
	return e > 1 ? 0 : e < -1 ? bl : Math.acos(e);
}
function wl(e) {
	return e >= 1 ? xl : e <= -1 ? -xl : Math.asin(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/path.js
function Tl(e) {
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
	}, () => new ul(t);
}
Array.prototype.slice;
function El(e) {
	return typeof e == "object" && "length" in e ? e : Array.from(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/linear.js
function Dl(e) {
	this._context = e;
}
Dl.prototype = {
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
function Ol(e) {
	return new Dl(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/point.js
function kl(e) {
	return e[0];
}
function Al(e) {
	return e[1];
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/line.js
function jl(e, t) {
	var n = dl(!0), r = null, i = Ol, a = null, o = Tl(s);
	e = typeof e == "function" ? e : e === void 0 ? kl : dl(e), t = typeof t == "function" ? t : t === void 0 ? Al : dl(t);
	function s(s) {
		var c, l = (s = El(s)).length, u, d = !1, f;
		for (r ?? (a = i(f = o())), c = 0; c <= l; ++c) !(c < l && n(u = s[c], c, s)) === d && ((d = !d) ? a.lineStart() : a.lineEnd()), d && a.point(+e(u, c, s), +t(u, c, s));
		if (f) return a = null, f + "" || null;
	}
	return s.x = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : dl(+t), s) : e;
	}, s.y = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : dl(+e), s) : t;
	}, s.defined = function(e) {
		return arguments.length ? (n = typeof e == "function" ? e : dl(!!e), s) : n;
	}, s.curve = function(e) {
		return arguments.length ? (i = e, r != null && (a = i(r)), s) : i;
	}, s.context = function(e) {
		return arguments.length ? (e == null ? r = a = null : a = i(r = e), s) : r;
	}, s;
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/bump.js
var Ml = class {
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
function Nl(e) {
	return new Ml(e, !0);
}
function Pl(e) {
	return new Ml(e, !1);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/noop.js
function Fl() {}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/basis.js
function Il(e, t, n) {
	e._context.bezierCurveTo((2 * e._x0 + e._x1) / 3, (2 * e._y0 + e._y1) / 3, (e._x0 + 2 * e._x1) / 3, (e._y0 + 2 * e._y1) / 3, (e._x0 + 4 * e._x1 + t) / 6, (e._y0 + 4 * e._y1 + n) / 6);
}
function Ll(e) {
	this._context = e;
}
Ll.prototype = {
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
			case 3: Il(this, this._x1, this._y1);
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
			default: Il(this, e, t);
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
};
function Rl(e) {
	return new Ll(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/basisClosed.js
function zl(e) {
	this._context = e;
}
zl.prototype = {
	areaStart: Fl,
	areaEnd: Fl,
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
			default: Il(this, e, t);
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
};
function Bl(e) {
	return new zl(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/basisOpen.js
function Vl(e) {
	this._context = e;
}
Vl.prototype = {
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
			default: Il(this, e, t);
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
};
function Hl(e) {
	return new Vl(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/bundle.js
function Ul(e, t) {
	this._basis = new Ll(e), this._beta = t;
}
Ul.prototype = {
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
var Wl = (function e(t) {
	function n(e) {
		return t === 1 ? new Ll(e) : new Ul(e, t);
	}
	return n.beta = function(t) {
		return e(+t);
	}, n;
})(.85);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/cardinal.js
function Gl(e, t, n) {
	e._context.bezierCurveTo(e._x1 + e._k * (e._x2 - e._x0), e._y1 + e._k * (e._y2 - e._y0), e._x2 + e._k * (e._x1 - t), e._y2 + e._k * (e._y1 - n), e._x2, e._y2);
}
function Kl(e, t) {
	this._context = e, this._k = (1 - t) / 6;
}
Kl.prototype = {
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
			case 3: Gl(this, this._x1, this._y1);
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
			default: Gl(this, e, t);
		}
		this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var ql = (function e(t) {
	function n(e) {
		return new Kl(e, t);
	}
	return n.tension = function(t) {
		return e(+t);
	}, n;
})(0);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/cardinalClosed.js
function Jl(e, t) {
	this._context = e, this._k = (1 - t) / 6;
}
Jl.prototype = {
	areaStart: Fl,
	areaEnd: Fl,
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
			default: Gl(this, e, t);
		}
		this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var Yl = (function e(t) {
	function n(e) {
		return new Jl(e, t);
	}
	return n.tension = function(t) {
		return e(+t);
	}, n;
})(0);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/cardinalOpen.js
function Xl(e, t) {
	this._context = e, this._k = (1 - t) / 6;
}
Xl.prototype = {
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
			default: Gl(this, e, t);
		}
		this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var Zl = (function e(t) {
	function n(e) {
		return new Xl(e, t);
	}
	return n.tension = function(t) {
		return e(+t);
	}, n;
})(0);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/catmullRom.js
function Ql(e, t, n) {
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
function $l(e, t) {
	this._context = e, this._alpha = t;
}
$l.prototype = {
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
			default: Ql(this, e, t);
		}
		this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var eu = (function e(t) {
	function n(e) {
		return t ? new $l(e, t) : new Kl(e, 0);
	}
	return n.alpha = function(t) {
		return e(+t);
	}, n;
})(.5);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/catmullRomClosed.js
function tu(e, t) {
	this._context = e, this._alpha = t;
}
tu.prototype = {
	areaStart: Fl,
	areaEnd: Fl,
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
			default: Ql(this, e, t);
		}
		this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var nu = (function e(t) {
	function n(e) {
		return t ? new tu(e, t) : new Jl(e, 0);
	}
	return n.alpha = function(t) {
		return e(+t);
	}, n;
})(.5);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/catmullRomOpen.js
function ru(e, t) {
	this._context = e, this._alpha = t;
}
ru.prototype = {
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
			default: Ql(this, e, t);
		}
		this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
};
var iu = (function e(t) {
	function n(e) {
		return t ? new ru(e, t) : new Xl(e, 0);
	}
	return n.alpha = function(t) {
		return e(+t);
	}, n;
})(.5);
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/linearClosed.js
function au(e) {
	this._context = e;
}
au.prototype = {
	areaStart: Fl,
	areaEnd: Fl,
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
function ou(e) {
	return new au(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/monotone.js
function su(e) {
	return e < 0 ? -1 : 1;
}
function cu(e, t, n) {
	var r = e._x1 - e._x0, i = t - e._x1, a = (e._y1 - e._y0) / (r || i < 0 && -0), o = (n - e._y1) / (i || r < 0 && -0), s = (a * i + o * r) / (r + i);
	return (su(a) + su(o)) * Math.min(Math.abs(a), Math.abs(o), .5 * Math.abs(s)) || 0;
}
function lu(e, t) {
	var n = e._x1 - e._x0;
	return n ? (3 * (e._y1 - e._y0) / n - t) / 2 : t;
}
function uu(e, t, n) {
	var r = e._x0, i = e._y0, a = e._x1, o = e._y1, s = (a - r) / 3;
	e._context.bezierCurveTo(r + s, i + s * t, a - s, o - s * n, a, o);
}
function du(e) {
	this._context = e;
}
du.prototype = {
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
			case 3: uu(this, this._t0, lu(this, this._t0));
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
					this._point = 3, uu(this, lu(this, n = cu(this, e, t)), n);
					break;
				default: uu(this, this._t0, n = cu(this, e, t));
			}
			this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t, this._t0 = n;
		}
	}
};
function fu(e) {
	this._context = new pu(e);
}
(fu.prototype = Object.create(du.prototype)).point = function(e, t) {
	du.prototype.point.call(this, t, e);
};
function pu(e) {
	this._context = e;
}
pu.prototype = {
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
function mu(e) {
	return new du(e);
}
function hu(e) {
	return new fu(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/natural.js
function gu(e) {
	this._context = e;
}
gu.prototype = {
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
			else for (var r = _u(e), i = _u(t), a = 0, o = 1; o < n; ++a, ++o) this._context.bezierCurveTo(r[0][a], i[0][a], r[1][a], i[1][a], e[o], t[o]);
		}
		(this._line || this._line !== 0 && n === 1) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null;
	},
	point: function(e, t) {
		this._x.push(+e), this._y.push(+t);
	}
};
function _u(e) {
	var t, n = e.length - 1, r, i = Array(n), a = Array(n), o = Array(n);
	for (i[0] = 0, a[0] = 2, o[0] = e[0] + 2 * e[1], t = 1; t < n - 1; ++t) i[t] = 1, a[t] = 4, o[t] = 4 * e[t] + 2 * e[t + 1];
	for (i[n - 1] = 2, a[n - 1] = 7, o[n - 1] = 8 * e[n - 1] + e[n], t = 1; t < n; ++t) r = i[t] / a[t - 1], a[t] -= r, o[t] -= r * o[t - 1];
	for (i[n - 1] = o[n - 1] / a[n - 1], t = n - 2; t >= 0; --t) i[t] = (o[t] - i[t + 1]) / a[t];
	for (a[n - 1] = (e[n] + i[n - 1]) / 2, t = 0; t < n - 1; ++t) a[t] = 2 * e[t + 1] - i[t + 1];
	return [i, a];
}
function vu(e) {
	return new gu(e);
}
// node_modules/.pnpm/d3-shape@3.2.0/node_modules/d3-shape/src/curve/step.js
function yu(e, t) {
	this._context = e, this._t = t;
}
yu.prototype = {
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
function bu(e) {
	return new yu(e, .5);
}
function xu(e) {
	return new yu(e, 0);
}
function Su(e) {
	return new yu(e, 1);
}
// node_modules/.pnpm/d3-zoom@3.0.0/node_modules/d3-zoom/src/transform.js
function Cu(e, t, n) {
	this.k = e, this.x = t, this.y = n;
}
Cu.prototype = {
	constructor: Cu,
	scale: function(e) {
		return e === 1 ? this : new Cu(this.k * e, this.x, this.y);
	},
	translate: function(e, t) {
		return e === 0 & t === 0 ? this : new Cu(this.k, this.x + this.k * e, this.y + this.k * t);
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
var wu = new Cu(1, 0, 0);
Tu.prototype = Cu.prototype;
function Tu(e) {
	for (; !e.__zoom;) if (!(e = e.parentNode)) return wu;
	return e.__zoom;
}
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-OHR5NZHT.mjs
var Eu = /* @__PURE__ */ r((e) => {
	let { securityLevel: t } = V(), n = H("body");
	return t === "sandbox" && (n = H((H(`#i${e}`).node()?.contentDocument ?? document).body)), n.select(`#${e}`);
}, "selectSvgElement"), Du = Object.freeze({
	left: 0,
	top: 0,
	width: 16,
	height: 16
}), Ou = Object.freeze({
	rotate: 0,
	vFlip: !1,
	hFlip: !1
}), ku = Object.freeze({
	...Du,
	...Ou
}), Au = Object.freeze({
	...ku,
	body: "",
	hidden: !1
}), ju = Object.freeze({
	width: null,
	height: null
}), Mu = Object.freeze({
	...ju,
	...Ou
}), Nu = (e, t, n, r = "") => {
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
		return t && !Pu(a) ? null : a;
	}
	let a = i[0], o = a.split("-");
	if (o.length > 1) {
		let e = {
			provider: r,
			prefix: o.shift(),
			name: o.join("-")
		};
		return t && !Pu(e) ? null : e;
	}
	if (n && r === "") {
		let e = {
			provider: r,
			prefix: "",
			name: a
		};
		return t && !Pu(e, n) ? null : e;
	}
	return null;
}, Pu = (e, t) => e ? !!((t && e.prefix === "" || e.prefix) && e.name) : !1;
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/icon/transformations.js
function Fu(e, t) {
	let n = {};
	!e.hFlip != !t.hFlip && (n.hFlip = !0), !e.vFlip != !t.vFlip && (n.vFlip = !0);
	let r = ((e.rotate || 0) + (t.rotate || 0)) % 4;
	return r && (n.rotate = r), n;
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/icon/merge.js
function Iu(e, t) {
	let n = Fu(e, t);
	for (let r in Au) r in Ou ? r in e && !(r in n) && (n[r] = Ou[r]) : r in t ? n[r] = t[r] : r in e && (n[r] = e[r]);
	return n;
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/icon-set/tree.js
function Lu(e, t) {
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
function Ru(e, t, n) {
	let r = e.icons, i = e.aliases || Object.create(null), a = {};
	function o(e) {
		a = Iu(r[e] || i[e], a);
	}
	return o(t), n.forEach(o), Iu(e, a);
}
function zu(e, t) {
	if (e.icons[t]) return Ru(e, t, []);
	let n = Lu(e, [t])[t];
	return n ? Ru(e, t, n) : null;
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/svg/size.js
var Bu = /(-?[0-9.]*[0-9]+[0-9.]*)/g, Vu = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
function Hu(e, t, n) {
	if (t === 1) return e;
	if (n ||= 100, typeof e == "number") return Math.ceil(e * t * n) / n;
	if (typeof e != "string") return e;
	let r = e.split(Bu);
	if (r === null || !r.length) return e;
	let i = [], a = r.shift(), o = Vu.test(a);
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
function Uu(e, t = "defs") {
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
function Wu(e, t) {
	return e ? "<defs>" + e + "</defs>" + t : t;
}
function Gu(e, t, n) {
	let r = Uu(e);
	return Wu(r.defs, t + r.content + n);
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/svg/build.js
var Ku = (e) => e === "unset" || e === "undefined" || e === "none";
function qu(e, t) {
	let n = {
		...ku,
		...e
	}, r = {
		...Mu,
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
		o % 2 == 1 && (i.left !== i.top && (s = i.left, i.left = i.top, i.top = s), i.width !== i.height && (s = i.width, i.width = i.height, i.height = s)), t.length && (a = Gu(a, "<g transform=\"" + t.join(" ") + "\">", "</g>"));
	});
	let o = r.width, s = r.height, c = i.width, l = i.height, u, d;
	o === null ? (d = s === null ? "1em" : s === "auto" ? l : s, u = Hu(d, c / l)) : (u = o === "auto" ? c : o, d = s === null ? Hu(u, l / c) : s === "auto" ? l : s);
	let f = {}, p = (e, t) => {
		Ku(t) || (f[e] = t.toString());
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
var Ju = /\sid="(\S+)"/g, Yu = /* @__PURE__ */ new Map();
function Xu(e) {
	e = e.replace(/[0-9]+$/, "") || "a";
	let t = Yu.get(e) || 0;
	return Yu.set(e, t + 1), t ? `${e}${t}` : e;
}
function Zu(e) {
	let t = [], n;
	for (; n = Ju.exec(e);) t.push(n[1]);
	if (!t.length) return e;
	let r = "suffix" + (Math.random() * 16777216 | Date.now()).toString(16);
	return t.forEach((t) => {
		let n = Xu(t), i = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		e = e.replace(RegExp("([#;\"])(" + i + ")([\")]|\\.[a-z])", "g"), "$1" + n + r + "$3");
	}), e = e.replace(new RegExp(r, "g"), ""), e;
}
// node_modules/.pnpm/@iconify+utils@3.1.7/node_modules/@iconify/utils/lib/svg/html.js
function Qu(e, t) {
	let n = e.indexOf("xlink:") === -1 ? "" : " xmlns:xlink=\"http://www.w3.org/1999/xlink\"";
	for (let e in t) n += " " + e + "=\"" + t[e] + "\"";
	return "<svg xmlns=\"http://www.w3.org/2000/svg\"" + n + ">" + e + "</svg>";
}
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-R3KSYZAL.mjs
var $u = {
	body: "<g><rect width=\"80\" height=\"80\" style=\"fill: #087ebf; stroke-width: 0px;\"/><text transform=\"translate(21.16 64.67)\" style=\"fill: #fff; font-family: ArialMT, Arial; font-size: 67.75px;\"><tspan x=\"0\" y=\"0\">?</tspan></text></g>",
	height: 80,
	width: 80
}, ed = /* @__PURE__ */ new Map(), td = /* @__PURE__ */ new Map(), nd = /* @__PURE__ */ r((e) => {
	for (let t of e) {
		if (!t.name) throw Error("Invalid icon loader. Must have a \"name\" property with non-empty string value.");
		if (c.debug("Registering icon pack:", t.name), "loader" in t) td.set(t.name, t.loader);
		else if ("icons" in t) ed.set(t.name, t.icons);
		else throw c.error("Invalid icon loader:", t), Error("Invalid icon loader. Must have either \"icons\" or \"loader\" property.");
	}
}, "registerIconPacks"), rd = /* @__PURE__ */ r((e) => ed.has(e) || td.has(e), "isIconPackRegistered"), id = /* @__PURE__ */ r(async (e, t) => {
	let n = Nu(e, !0, t !== void 0);
	if (!n) throw Error(`Invalid icon name: ${e}`);
	let r = n.prefix || t;
	if (!r) throw Error(`Icon name must contain a prefix: ${e}`);
	let i = ed.get(r);
	if (!i) {
		let e = td.get(r);
		if (!e) throw Error(`Icon set not found: ${n.prefix}`);
		try {
			i = {
				...await e(),
				prefix: r
			}, ed.set(r, i);
		} catch (e) {
			throw c.error(e), Error(`Failed to load icon set: ${n.prefix}`);
		}
	}
	let a = zu(i, n.name);
	if (!a) throw Error(`Icon not found: ${e}`);
	return a;
}, "getRegisteredIconData"), ad = /* @__PURE__ */ r(async (e) => {
	try {
		return await id(e), !0;
	} catch {
		return !1;
	}
}, "isIconAvailable"), od = /* @__PURE__ */ r(async (e, t, n) => {
	let r;
	try {
		r = await id(e, t?.fallbackPrefix);
	} catch (e) {
		c.error(e), r = $u;
	}
	let i = qu(r, t);
	return sr(Qu(Zu(i.body), {
		...i.attributes,
		...n
	}), B());
}, "getIconSVG"), sd = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.BLANK_URL = e.relativeFirstCharacters = e.whitespaceEscapeCharsRegex = e.urlSchemeRegex = e.ctrlCharactersRegex = e.htmlCtrlEntityRegex = e.htmlEntitiesRegex = e.invalidProtocolRegex = void 0, e.invalidProtocolRegex = /^([^\w]*)(javascript|data|vbscript)/im, e.htmlEntitiesRegex = /&#(\w+)(^\w|;)?/g, e.htmlCtrlEntityRegex = /&(newline|tab);/gi, e.ctrlCharactersRegex = /[\u0000-\u001F\u007F-\u009F\u2000-\u200D\uFEFF]/gim, e.urlSchemeRegex = /^.+(:|&colon;)/gim, e.whitespaceEscapeCharsRegex = /(\\|%5[cC])((%(6[eE]|72|74))|[nrt])/g, e.relativeFirstCharacters = [".", "/"], e.BLANK_URL = "about:blank";
})), cd = /* @__PURE__ */ t(((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.sanitizeUrl = o;
	var t = sd();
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
function ld(e) {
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
function ud(e) {
	return Number.isSafeInteger(e) && e >= 0;
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isArrayLike.mjs
function dd(e) {
	return e != null && typeof e != "function" && ud(e.length);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/_internal/isUnsafeProperty.mjs
function fd(e) {
	return e === "__proto__";
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/_internal/hasOwn.mjs
var pd = Object.prototype.hasOwnProperty;
function md(e, t) {
	return pd.call(e, t);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/predicate/isPrimitive.mjs
function hd(e) {
	return e == null || typeof e != "object" && typeof e != "function";
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/_internal/getTag.mjs
function gd(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/_internal/tags.mjs
var _d = "[object RegExp]", vd = "[object String]", yd = "[object Number]", bd = "[object Boolean]", xd = "[object Arguments]", Sd = "[object Symbol]", Cd = "[object Date]", wd = "[object Map]", Td = "[object Set]", Ed = "[object Array]", Dd = "[object ArrayBuffer]", Od = "[object Object]", kd = "[object DataView]", Ad = "[object Uint8Array]", jd = "[object Uint8ClampedArray]", Md = "[object Uint16Array]", Nd = "[object Uint32Array]", Pd = "[object Int8Array]", Fd = "[object Int16Array]", Id = "[object Int32Array]", Ld = "[object Float32Array]", Rd = "[object Float64Array]", zd = typeof globalThis == "object" && globalThis || typeof window == "object" && window || typeof self == "object" && self || typeof global == "object" && global || (function() {
	return this;
})();
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/predicate/isBuffer.mjs
function Bd(e) {
	return zd.Buffer !== void 0 && zd.Buffer.isBuffer(e);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isBuffer.mjs
function Vd(e) {
	return Bd(e);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/predicate/isTypedArray.mjs
function Hd(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isTypedArray.mjs
function Ud(e) {
	return Hd(e);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/_internal/getSymbols.mjs
function Wd(e) {
	return Object.getOwnPropertySymbols(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/object/cloneDeepWith.mjs
function Gd(e, t) {
	return Kd(e, void 0, e, /* @__PURE__ */ new Map(), t);
}
function Kd(e, t, n, r, i) {
	if (i != null) {
		let a = i(e, t, n, r);
		if (a !== void 0) return a;
	}
	if (hd(e)) return e;
	if (r.has(e)) return r.get(e);
	if (Array.isArray(e)) {
		let t = Array(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = Kd(e[a], a, n, r, i);
		return md(e, "index") && (t.index = e.index), md(e, "input") && (t.input = e.input), t;
	}
	if (e instanceof Date) return new Date(e.getTime());
	if (e instanceof RegExp) {
		let t = new RegExp(e.source, e.flags);
		return t.lastIndex = e.lastIndex, t;
	}
	if (e instanceof Map) {
		let t = /* @__PURE__ */ new Map();
		return r.set(e, t), e.forEach((e, a) => {
			t.set(a, Kd(e, a, n, r, i));
		}), t;
	}
	if (e instanceof Set) {
		let t = /* @__PURE__ */ new Set();
		return r.set(e, t), e.forEach((e) => {
			t.add(Kd(e, void 0, n, r, i));
		}), t;
	}
	if (Vd(e)) return e.subarray();
	if (Ud(e)) {
		let t = new (Object.getPrototypeOf(e)).constructor(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = Kd(e[a], a, n, r, i);
		return t;
	}
	if (e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
	if (e instanceof DataView) {
		let t = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
		return r.set(e, t), qd(t, e, n, r, i), t;
	}
	if (typeof File < "u" && e instanceof File) {
		let t = new File([e], e.name, { type: e.type });
		return r.set(e, t), qd(t, e, n, r, i), t;
	}
	if (typeof Blob < "u" && e instanceof Blob) {
		let t = new Blob([e], { type: e.type });
		return r.set(e, t), qd(t, e, n, r, i), t;
	}
	let a = gd(e);
	if (a === "[object Error]") return e === n ? {} : e;
	switch (a) {
		case yd:
		case vd:
		case bd: {
			let t = new e.constructor(e.valueOf());
			return r.set(e, t), qd(t, e, n, r, i), t;
		}
		case xd: {
			let t = {};
			return r.set(e, t), qd(t, e, n, r, i), t.length = e.length, t[Symbol.iterator] = e[Symbol.iterator], t;
		}
	}
	if (typeof e == "object" && Jd(a)) {
		let t = a === "[object Object]" && typeof e.constructor != "function" ? {} : Object.create(Object.getPrototypeOf(e));
		return r.set(e, t), qd(t, e, n, r, i), t;
	}
	return e;
}
function qd(e, t, n, r, i) {
	let a = [...Object.keys(t), ...Wd(t)];
	for (let o = 0; o < a.length; o++) {
		let s = a[o], c = Object.getOwnPropertyDescriptor(e, s);
		(c == null || c.writable) && (e[s] = Kd(t[s], s, n, r, i));
	}
}
function Jd(e) {
	switch (e) {
		case xd:
		case Ed:
		case Dd:
		case kd:
		case bd:
		case Cd:
		case Ld:
		case Rd:
		case Pd:
		case Fd:
		case Id:
		case wd:
		case yd:
		case Od:
		case _d:
		case Td:
		case vd:
		case Sd:
		case Ad:
		case jd:
		case Md:
		case Nd: return !0;
		default: return !1;
	}
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/object/cloneDeep.mjs
function Yd(e) {
	return Gd(e);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isArguments.mjs
function Xd(e) {
	return typeof e == "object" && !!e && gd(e) === "[object Arguments]";
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isObjectLike.mjs
function Zd(e) {
	return typeof e == "object" && !!e;
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isArrayLikeObject.mjs
function Qd(e) {
	return Zd(e) && dd(e);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/_internal/isPrototype.mjs
function $d(e) {
	let t = e?.constructor;
	return e === (typeof t == "function" ? t.prototype : Object.prototype);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/function/memoize.mjs
function ef(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError("Expected a function");
	let n = function(...r) {
		let i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		let o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (ef.Cache || Map)(), n;
}
ef.Cache = Map;
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/_internal/baseClone.mjs
function tf(e) {
	if (hd(e)) return e;
	if (Array.isArray(e) || Hd(e) || e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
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
function nf(e, ...t) {
	let n = t.slice(0, -1), r = t[t.length - 1], i = e;
	for (let e = 0; e < n.length; e++) {
		let t = n[e];
		i = rf(i, t, r, /* @__PURE__ */ new Map());
	}
	return i;
}
function rf(e, t, n, r) {
	if (hd(e) && (e = Object(e)), typeof t != "object" || !t) return e;
	if (r.has(t)) return tf(r.get(t));
	if (r.set(t, e), Array.isArray(t)) {
		t = t.slice();
		for (let e = 0; e < t.length; e++) e in t || (t[e] = void 0);
	}
	let i = [...Object.keys(t), ...Wd(t)];
	for (let a = 0; a < i.length; a++) {
		let o = i[a];
		if (fd(o)) continue;
		let s = t[o], c = e[o];
		if (Xd(s) && (s = Object.assign({}, s)), Xd(c) && (c = Object.assign({}, c)), Bd(s) && (s = Yd(s)), Array.isArray(s)) {
			if (Array.isArray(c)) {
				let e = [], t = Reflect.ownKeys(c);
				for (let n = 0; n < t.length; n++) {
					let r = t[n];
					e[r] = c[r];
				}
				c = e;
			} else if (Qd(c)) {
				let e = [];
				for (let t = 0; t < c.length; t++) e[t] = c[t];
				c = e;
			} else c = [];
		}
		let l = n(c, s, o, e, t, r);
		l === void 0 ? Array.isArray(s) || Zd(c) && Zd(s) && (ld(c) || ld(s) || Ud(c) || Ud(s)) ? e[o] = rf(c, s, n, r) : c == null && ld(s) ? e[o] = rf({}, s, n, r) : c == null && Ud(s) ? e[o] = Yd(s) : (c === void 0 || s !== void 0) && (e[o] = s) : e[o] = l;
	}
	return e;
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/function/noop.mjs
function af() {}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/object/merge.mjs
function of(e, ...t) {
	return nf(e, ...t, af);
}
// node_modules/.pnpm/es-toolkit@1.53.1/node_modules/es-toolkit/dist/compat/predicate/isEmpty.mjs
function sf(e) {
	if (e == null) return !0;
	if (dd(e)) return typeof e.splice != "function" && typeof e != "string" && !Bd(e) && !Ud(e) && !Xd(e) ? !1 : e.length === 0;
	if (typeof e == "object" || typeof e == "function") {
		if (e instanceof Map || e instanceof Set) return e.size === 0;
		let t = Object.keys(e);
		return $d(e) ? t.filter((e) => e !== "constructor").length === 0 : t.length === 0;
	}
	return !0;
}
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-6MUBBAK2.mjs
var cf = cd(), lf = {
	curveBasis: Rl,
	curveBasisClosed: Bl,
	curveBasisOpen: Hl,
	curveBumpX: Nl,
	curveBumpY: Pl,
	curveBundle: Wl,
	curveCardinalClosed: Yl,
	curveCardinalOpen: Zl,
	curveCardinal: ql,
	curveCatmullRomClosed: nu,
	curveCatmullRomOpen: iu,
	curveCatmullRom: eu,
	curveLinear: Ol,
	curveLinearClosed: ou,
	curveMonotoneX: mu,
	curveMonotoneY: hu,
	curveNatural: vu,
	curveStep: bu,
	curveStepAfter: Su,
	curveStepBefore: xu
}, uf = /\s*(?:(\w+)(?=:):|(\w+))\s*(?:(\w+)|((?:(?!}%{2}).|\r?\n)*))?\s*(?:}%{2})?/gi, df = /* @__PURE__ */ r(function(e, t) {
	let n = ff(e, /(?:init\b)|(?:initialize\b)/), r = {};
	if (Array.isArray(n)) {
		let e = n.map((e) => e.args);
		Cn(e), r = Bt(r, [...e]);
	} else r = n.args;
	if (!r) return;
	let i = Ft(e, t), a = "config";
	return r[a] !== void 0 && (i === "flowchart-v2" && (i = "flowchart"), r[i] = r[a], delete r[a]), r;
}, "detectInit"), ff = /* @__PURE__ */ r(function(e, t = null) {
	try {
		let n = RegExp(`[%]{2}(?![{]${uf.source})(?=[}][%]{2}).*
`, "ig");
		e = e.trim().replace(n, "").replace(/'/gm, "\""), c.debug(`Detecting diagram directive${t === null ? "" : " type:" + t} based on the text:${e}`);
		let r, i = [];
		for (; (r = Dt.exec(e)) !== null;) if (r.index === Dt.lastIndex && Dt.lastIndex++, r && !t || t && r[1]?.match(t) || t && r[2]?.match(t)) {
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
		return c.error(`ERROR: ${n.message} - Unable to parse directive type: '${t}' based on the text: '${e}'`), {
			type: void 0,
			args: null
		};
	}
}, "detectDirective"), pf = /* @__PURE__ */ r(function(e) {
	return e.replace(Dt, "");
}, "removeDirectives"), mf = /* @__PURE__ */ r(function(e, t) {
	for (let [n, r] of t.entries()) if (r.match(e)) return n;
	return -1;
}, "isSubstringInArray");
function hf(e, t) {
	return e ? lf[`curve${e.charAt(0).toUpperCase() + e.slice(1)}`] ?? t : t;
}
r(hf, "interpolateToCurve");
function gf(e, t) {
	let n = e.trim();
	if (n) return t.securityLevel === "loose" ? n : (0, cf.sanitizeUrl)(n);
}
r(gf, "formatUrl");
var _f = /* @__PURE__ */ r((e, ...t) => {
	let n = e.split("."), r = n.length - 1, i = n[r], a = window;
	for (let t = 0; t < r; t++) if (a = a[n[t]], !a) {
		c.error(`Function name: ${e} not found in window`);
		return;
	}
	a[i](...t);
}, "runFunc");
function vf(e, t) {
	return !e || !t ? 0 : Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
r(vf, "distance");
function yf(e) {
	let t, n = 0;
	return e.forEach((e) => {
		n += vf(e, t), t = e;
	}), Sf(e, n / 2);
}
r(yf, "traverseEdge");
function bf(e) {
	return e.length === 1 ? e[0] : yf(e);
}
r(bf, "calcLabelPosition");
var xf = /* @__PURE__ */ r((e, t = 2) => {
	let n = 10 ** t;
	return Math.round(e * n) / n;
}, "roundNumber"), Sf = /* @__PURE__ */ r((e, t) => {
	let n, r = t;
	for (let t of e) {
		if (n) {
			let e = vf(t, n);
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
					x: xf((1 - i) * n.x + i * t.x, 5),
					y: xf((1 - i) * n.y + i * t.y, 5)
				};
			}
		}
		n = t;
	}
	throw Error("Could not find a suitable point for the given distance");
}, "calculatePoint"), Cf = /* @__PURE__ */ r((e, t, n) => {
	c.info(`our points ${JSON.stringify(t)}`), t[0] !== n && (t = t.reverse());
	let r = Sf(t, 25), i = e ? 10 : 5, a = Math.atan2(t[0].y - r.y, t[0].x - r.x), o = {
		x: 0,
		y: 0
	};
	return o.x = Math.sin(a) * i + (t[0].x + r.x) / 2, o.y = -Math.cos(a) * i + (t[0].y + r.y) / 2, o;
}, "calcCardinalityPosition");
function wf(e, t, n) {
	let r = structuredClone(n);
	c.info("our points", r), t !== "start_left" && t !== "start_right" && r.reverse();
	let i = Sf(r, 25 + e), a = 10 + e * .5, o = Math.atan2(r[0].y - i.y, r[0].x - i.x), s = {
		x: 0,
		y: 0
	};
	return t === "start_left" ? (s.x = Math.sin(o + Math.PI) * a + (r[0].x + i.x) / 2, s.y = -Math.cos(o + Math.PI) * a + (r[0].y + i.y) / 2) : t === "end_right" ? (s.x = Math.sin(o - Math.PI) * a + (r[0].x + i.x) / 2, s.y = -Math.cos(o - Math.PI) * a + (r[0].y + i.y) / 2) : (s.x = Math.sin(o) * a + (r[0].x + i.x) / 2, s.y = -Math.cos(o) * a + (r[0].y + i.y) / 2), s;
}
r(wf, "calcTerminalLabelPosition");
function Tf(e) {
	let t = "", n = "";
	for (let r of e) r !== void 0 && (r.startsWith("color:") || r.startsWith("text-align:") ? n = n + r + ";" : t = t + r + ";");
	return {
		style: t,
		labelStyle: n
	};
}
r(Tf, "getStylesFromArray");
var Ef = 0, Df = /* @__PURE__ */ r(() => (Ef++, "id-" + Math.random().toString(36).substr(2, 12) + "-" + Ef), "generateId");
function Of(e) {
	let t = "";
	for (let n = 0; n < e; n++) t += "0123456789abcdef".charAt(Math.floor(Math.random() * 16));
	return t;
}
r(Of, "makeRandomHex");
var kf = /* @__PURE__ */ r((e) => Of(e.length), "random"), Af = /* @__PURE__ */ r(function() {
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
}, "getTextObj"), jf = /* @__PURE__ */ r(function(e, t) {
	let n = t.text.replace(Er.lineBreakRegex, " "), [, r] = Uf(t.fontSize), i = e.append("text");
	i.attr("x", t.x), i.attr("y", t.y), i.style("text-anchor", t.anchor), i.style("font-family", t.fontFamily), i.style("font-size", r), i.style("font-weight", t.fontWeight), i.attr("fill", t.fill), t.class !== void 0 && i.attr("class", t.class);
	let a = i.append("tspan");
	return a.attr("x", t.x + t.textMargin * 2), a.attr("fill", t.fill), a.text(n), i;
}, "drawSimpleText"), Mf = ef((e, t, n) => {
	if (!e || (n = Object.assign({
		fontSize: 12,
		fontWeight: 400,
		fontFamily: "Arial",
		joinWith: "<br/>"
	}, n), Er.hasBreaks(e))) return e;
	let r = e.split(" ").filter(Boolean), i = [], a = "";
	return r.forEach((e, o) => {
		let s = Ff(`${e} `, n), c = Ff(a, n);
		if (s > t) {
			let { hyphenatedStrings: r, remainingWord: o } = Nf(e, t, "-", n);
			i.push(a, ...r), a = o;
		} else c + s >= t ? (i.push(a), a = e) : a = [a, e].filter(Boolean).join(" ");
		o + 1 === r.length && i.push(a);
	}), i.filter((e) => e !== "").join(n.joinWith);
}, (e, t, n) => `${e}${t}${n.fontSize}${n.fontWeight}${n.fontFamily}${n.joinWith}`), Nf = ef((e, t, n = "-", r) => {
	r = Object.assign({
		fontSize: 12,
		fontWeight: 400,
		fontFamily: "Arial",
		margin: 0
	}, r);
	let i = [...e], a = [], o = "";
	return i.forEach((e, s) => {
		let c = `${o}${e}`;
		if (Ff(c, r) >= t) {
			let e = s + 1, t = i.length === e, r = `${c}${n}`;
			a.push(t ? c : r), o = "";
		} else o = c;
	}), {
		hyphenatedStrings: a,
		remainingWord: o
	};
}, (e, t, n = "-", r) => `${e}${t}${n}${r.fontSize}${r.fontWeight}${r.fontFamily}`);
function Pf(e, t) {
	return If(e, t).height;
}
r(Pf, "calculateTextHeight");
function Ff(e, t) {
	return If(e, t).width;
}
r(Ff, "calculateTextWidth");
var If = ef((e, t) => {
	let { fontSize: n = 12, fontFamily: r = "Arial", fontWeight: i = 400 } = t;
	if (!e) return {
		width: 0,
		height: 0
	};
	let [, a] = Uf(n), o = ["sans-serif", r], s = e.split(Er.lineBreakRegex), c = [], l = H("body");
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
			let o = Af();
			o.text = r || "​";
			let s = jf(u, o).style("font-size", a).style("font-weight", i).style("font-family", e), c = (s._groups || s)[0][0].getBBox();
			if (c.width === 0 && c.height === 0) throw Error("svg element not in render tree");
			n.width = Math.round(Math.max(n.width, c.width)), t = Math.round(c.height), n.height += t, n.lineHeight = Math.round(Math.max(n.lineHeight, t));
		}
		c.push(n);
	}
	return u.remove(), c[isNaN(c[1].height) || isNaN(c[1].width) || isNaN(c[1].lineHeight) || c[0].height > c[1].height && c[0].width > c[1].width && c[0].lineHeight > c[1].lineHeight ? 0 : 1];
}, (e, t) => `${e}${t.fontSize}${t.fontWeight}${t.fontFamily}`), Lf = class {
	constructor(e = !1, t) {
		this.count = 0, this.count = t ? t.length : 0, this.next = e ? () => this.count++ : () => Date.now();
	}
	static {
		r(this, "InitIDGenerator");
	}
}, Rf, zf = /* @__PURE__ */ r(function(e) {
	return Rf ||= document.createElement("div"), e = escape(e).replace(/%26/g, "&").replace(/%23/g, "#").replace(/%3B/g, ";"), Rf.innerHTML = e, unescape(Rf.textContent);
}, "entityDecode");
function Bf(e) {
	return "str" in e;
}
r(Bf, "isDetailedError");
function Vf(e) {
	return e instanceof Error ? e.message : String(e);
}
r(Vf, "getErrorMessage");
var Hf = /* @__PURE__ */ r((e, t, n, r) => {
	if (!r) return;
	let i = e.node()?.getBBox();
	i && e.append("text").text(r).attr("text-anchor", "middle").attr("x", i.x + i.width / 2).attr("y", -n).attr("class", t);
}, "insertTitle"), Uf = /* @__PURE__ */ r((e) => {
	if (typeof e == "number") return [e, e + "px"];
	let t = parseInt(e ?? "", 10);
	return Number.isNaN(t) ? [void 0, void 0] : e === String(t) ? [t, e + "px"] : [t, e];
}, "parseFontSize");
function Wf(e, t) {
	return of({}, e, t);
}
r(Wf, "cleanAndMerge");
var Gf = {
	assignWithDepth: Bt,
	wrapLabel: Mf,
	calculateTextHeight: Pf,
	calculateTextWidth: Ff,
	calculateTextDimensions: If,
	cleanAndMerge: Wf,
	detectInit: df,
	detectDirective: ff,
	isSubstringInArray: mf,
	interpolateToCurve: hf,
	calcLabelPosition: bf,
	calcCardinalityPosition: Cf,
	calcTerminalLabelPosition: wf,
	formatUrl: gf,
	getStylesFromArray: Tf,
	generateId: Df,
	random: kf,
	runFunc: _f,
	entityDecode: zf,
	insertTitle: Hf,
	isLabelCoordinateInPath: Xf,
	parseFontSize: Uf,
	InitIDGenerator: Lf
}, Kf = /* @__PURE__ */ r(function(e) {
	let t = e;
	return t = t.replace(/style.*:\S*#.*;/g, function(e) {
		return e.substring(0, e.length - 1);
	}), t = t.replace(/classDef.*:\S*#.*;/g, function(e) {
		return e.substring(0, e.length - 1);
	}), t = t.replace(/#\w+;/g, function(e) {
		let t = e.substring(1, e.length - 1);
		return /^\+?\d+$/.test(t) ? "ﬂ°°" + t + "¶ß" : "ﬂ°" + t + "¶ß";
	}), t;
}, "encodeEntities"), qf = /* @__PURE__ */ r(function(e) {
	return e.replace(/ﬂ°°/g, "&#").replace(/ﬂ°/g, "&").replace(/¶ß/g, ";");
}, "decodeEntities"), Jf = /* @__PURE__ */ r((e, t, { counter: n = 0, prefix: r, suffix: i }, a) => a || `${r ? `${r}_` : ""}${e}_${t}_${n}${i ? `_${i}` : ""}`, "getEdgeId");
function Yf(e) {
	return e ?? null;
}
r(Yf, "handleUndefinedAttr");
function Xf(e, t) {
	let n = Math.round(e.x), r = Math.round(e.y), i = t.replace(/(\d+\.\d+)/g, (e) => Math.round(parseFloat(e)).toString());
	return i.includes(n.toString()) || i.includes(r.toString());
}
r(Xf, "isLabelCoordinateInPath");
// node_modules/.pnpm/marked@16.4.2/node_modules/marked/lib/marked.esm.js
function Zf() {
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
var Qf = Zf();
function $f(e) {
	Qf = e;
}
var ep = { exec: () => null };
function U(e, t = "") {
	let n = typeof e == "string" ? e : e.source, r = {
		replace: (e, t) => {
			let i = typeof t == "string" ? t : t.source;
			return i = i.replace(np.caret, "$1"), n = n.replace(e, i), r;
		},
		getRegex: () => new RegExp(n, t)
	};
	return r;
}
var tp = (() => {
	try {
		return !0;
	} catch {
		return !1;
	}
})(), np = {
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
}, rp = /^(?:[ \t]*(?:\n|$))+/, ip = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, ap = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, op = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, sp = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, cp = /(?:[*+-]|\d{1,9}[.)])/, lp = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, up = U(lp).replace(/bull/g, cp).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), dp = U(lp).replace(/bull/g, cp).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), fp = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, pp = /^[^\n]+/, mp = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/, hp = U(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", mp).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), gp = U(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, cp).getRegex(), _p = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", vp = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, yp = U("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", vp).replace("tag", _p).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), bp = U(fp).replace("hr", op).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", _p).getRegex(), xp = {
	blockquote: U(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", bp).getRegex(),
	code: ip,
	def: hp,
	fences: ap,
	heading: sp,
	hr: op,
	html: yp,
	lheading: up,
	list: gp,
	newline: rp,
	paragraph: bp,
	table: ep,
	text: pp
}, Sp = U("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", op).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", _p).getRegex(), Cp = {
	...xp,
	lheading: dp,
	table: Sp,
	paragraph: U(fp).replace("hr", op).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", Sp).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", _p).getRegex()
}, wp = {
	...xp,
	html: U("^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:\"[^\"]*\"|'[^']*'|\\s[^'\"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))").replace("comment", vp).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
	def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
	heading: /^(#{1,6})(.*)(?:\n+|$)/,
	fences: ep,
	lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
	paragraph: U(fp).replace("hr", op).replace("heading", " *#{1,6} *[^\n]").replace("lheading", up).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, Tp = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, Ep = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, Dp = /^( {2,}|\\)\n(?!\s*$)/, Op = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, kp = /[\p{P}\p{S}]/u, Ap = /[\s\p{P}\p{S}]/u, jp = /[^\s\p{P}\p{S}]/u, Mp = U(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, Ap).getRegex(), Np = /(?!~)[\p{P}\p{S}]/u, Pp = /(?!~)[\s\p{P}\p{S}]/u, Fp = /(?:[^\s\p{P}\p{S}]|~)/u, Ip = U(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", tp ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex(), Lp = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, Rp = U(Lp, "u").replace(/punct/g, kp).getRegex(), zp = U(Lp, "u").replace(/punct/g, Np).getRegex(), Bp = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", Vp = U(Bp, "gu").replace(/notPunctSpace/g, jp).replace(/punctSpace/g, Ap).replace(/punct/g, kp).getRegex(), Hp = U(Bp, "gu").replace(/notPunctSpace/g, Fp).replace(/punctSpace/g, Pp).replace(/punct/g, Np).getRegex(), Up = U("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, jp).replace(/punctSpace/g, Ap).replace(/punct/g, kp).getRegex(), Wp = U(/\\(punct)/, "gu").replace(/punct/g, kp).getRegex(), Gp = U(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), Kp = U(vp).replace("(?:-->|$)", "-->").getRegex(), qp = U("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", Kp).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), Jp = /(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+[^`]*?`+(?!`)|[^\[\]\\`])*?/, Yp = U(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", Jp).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), Xp = U(/^!?\[(label)\]\[(ref)\]/).replace("label", Jp).replace("ref", mp).getRegex(), Zp = U(/^!?\[(ref)\](?:\[\])?/).replace("ref", mp).getRegex(), Qp = U("reflink|nolink(?!\\()", "g").replace("reflink", Xp).replace("nolink", Zp).getRegex(), $p = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, em = {
	_backpedal: ep,
	anyPunctuation: Wp,
	autolink: Gp,
	blockSkip: Ip,
	br: Dp,
	code: Ep,
	del: ep,
	emStrongLDelim: Rp,
	emStrongRDelimAst: Vp,
	emStrongRDelimUnd: Up,
	escape: Tp,
	link: Yp,
	nolink: Zp,
	punctuation: Mp,
	reflink: Xp,
	reflinkSearch: Qp,
	tag: qp,
	text: Op,
	url: ep
}, tm = {
	...em,
	link: U(/^!?\[(label)\]\((.*?)\)/).replace("label", Jp).getRegex(),
	reflink: U(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", Jp).getRegex()
}, nm = {
	...em,
	emStrongRDelimAst: Hp,
	emStrongLDelim: zp,
	url: U(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol", $p).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
	_backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
	del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,
	text: U(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol", $p).getRegex()
}, rm = {
	...nm,
	br: U(Dp).replace("{2,}", "*").getRegex(),
	text: U(nm.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, im = {
	normal: xp,
	gfm: Cp,
	pedantic: wp
}, am = {
	normal: em,
	gfm: nm,
	breaks: rm,
	pedantic: tm
}, om = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}, sm = (e) => om[e];
function cm(e, t) {
	if (t) {
		if (np.escapeTest.test(e)) return e.replace(np.escapeReplace, sm);
	} else if (np.escapeTestNoEncode.test(e)) return e.replace(np.escapeReplaceNoEncode, sm);
	return e;
}
function lm(e) {
	try {
		e = encodeURI(e).replace(np.percentDecode, "%");
	} catch {
		return null;
	}
	return e;
}
function um(e, t) {
	let n = e.replace(np.findPipe, (e, t, n) => {
		let r = !1, i = t;
		for (; --i >= 0 && n[i] === "\\";) r = !r;
		return r ? "|" : " |";
	}).split(np.splitPipe), r = 0;
	if (n[0].trim() || n.shift(), n.length > 0 && !n.at(-1)?.trim() && n.pop(), t) {
		if (n.length > t) n.splice(t);
		else for (; n.length < t;) n.push("");
	}
	for (; r < n.length; r++) n[r] = n[r].trim().replace(np.slashPipe, "|");
	return n;
}
function dm(e, t, n) {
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
function fm(e, t) {
	if (e.indexOf(t[1]) === -1) return -1;
	let n = 0;
	for (let r = 0; r < e.length; r++) if (e[r] === "\\") r++;
	else if (e[r] === t[0]) n++;
	else if (e[r] === t[1] && (n--, n < 0)) return r;
	return n > 0 ? -2 : -1;
}
function pm(e, t, n, r, i) {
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
function mm(e, t, n) {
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
var hm = class {
	options;
	rules;
	lexer;
	constructor(e) {
		this.options = e || Qf;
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
				text: this.options.pedantic ? e : dm(e, "\n")
			};
		}
	}
	fences(e) {
		let t = this.rules.block.fences.exec(e);
		if (t) {
			let e = t[0], n = mm(e, t[3] || "", this.rules);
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
				let t = dm(e, "#");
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
			raw: dm(t[0], "\n")
		};
	}
	blockquote(e) {
		let t = this.rules.block.blockquote.exec(e);
		if (t) {
			let e = dm(t[0], "\n").split("\n"), n = "", r = "", i = [];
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
		let n = um(t[1]), r = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split("\n") : [], a = {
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
			for (let e of i) a.rows.push(um(e, a.header.length).map((e, t) => ({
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
				let t = dm(e.slice(0, -1), "\\");
				if ((e.length - t.length) % 2 == 0) return;
			} else {
				let e = fm(t[2], "()");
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
			return n = n.trim(), this.rules.other.startAngleBracket.test(n) && (n = this.options.pedantic && !this.rules.other.endAngleBracket.test(e) ? n.slice(1) : n.slice(1, -1)), pm(t, {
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
			return pm(n, e, n[0], this.lexer, this.rules);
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
}, gm = class e {
	tokens;
	options;
	state;
	tokenizer;
	inlineQueue;
	constructor(e) {
		this.tokens = [], this.tokens.links = Object.create(null), this.options = e || Qf, this.options.tokenizer = this.options.tokenizer || new hm(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
			inLink: !1,
			inRawBlock: !1,
			top: !0
		};
		let t = {
			other: np,
			block: im.normal,
			inline: am.normal
		};
		this.options.pedantic ? (t.block = im.pedantic, t.inline = am.pedantic) : this.options.gfm && (t.block = im.gfm, t.inline = this.options.breaks ? am.breaks : am.gfm), this.tokenizer.rules = t;
	}
	static get rules() {
		return {
			block: im,
			inline: am
		};
	}
	static lex(t, n) {
		return new e(n).lex(t);
	}
	static lexInline(t, n) {
		return new e(n).inlineTokens(t);
	}
	lex(e) {
		e = e.replace(np.carriageReturn, "\n"), this.blockTokens(e, this.tokens);
		for (let e = 0; e < this.inlineQueue.length; e++) {
			let t = this.inlineQueue[e];
			this.inlineTokens(t.src, t.tokens);
		}
		return this.inlineQueue = [], this.tokens;
	}
	blockTokens(e, t = [], n = !1) {
		for (this.options.pedantic && (e = e.replace(np.tabCharGlobal, "    ").replace(np.spaceLine, "")); e;) {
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
}, _m = class {
	options;
	parser;
	constructor(e) {
		this.options = e || Qf;
	}
	space(e) {
		return "";
	}
	code({ text: e, lang: t, escaped: n }) {
		let r = (t || "").match(np.notSpaceStart)?.[0], i = e.replace(np.endingNewline, "") + "\n";
		return r ? "<pre><code class=\"language-" + cm(r) + "\">" + (n ? i : cm(i, !0)) + "</code></pre>\n" : "<pre><code>" + (n ? i : cm(i, !0)) + "</code></pre>\n";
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
			e.loose ? e.tokens[0]?.type === "paragraph" ? (e.tokens[0].text = n + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = n + " " + cm(e.tokens[0].tokens[0].text), e.tokens[0].tokens[0].escaped = !0)) : e.tokens.unshift({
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
		return `<code>${cm(e, !0)}</code>`;
	}
	br(e) {
		return "<br>";
	}
	del({ tokens: e }) {
		return `<del>${this.parser.parseInline(e)}</del>`;
	}
	link({ href: e, title: t, tokens: n }) {
		let r = this.parser.parseInline(n), i = lm(e);
		if (i === null) return r;
		e = i;
		let a = "<a href=\"" + e + "\"";
		return t && (a += " title=\"" + cm(t) + "\""), a += ">" + r + "</a>", a;
	}
	image({ href: e, title: t, text: n, tokens: r }) {
		r && (n = this.parser.parseInline(r, this.parser.textRenderer));
		let i = lm(e);
		if (i === null) return cm(n);
		e = i;
		let a = `<img src="${e}" alt="${n}"`;
		return t && (a += ` title="${cm(t)}"`), a += ">", a;
	}
	text(e) {
		return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : cm(e.text);
	}
}, vm = class {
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
}, ym = class e {
	options;
	renderer;
	textRenderer;
	constructor(e) {
		this.options = e || Qf, this.options.renderer = this.options.renderer || new _m(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new vm();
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
}, bm = class {
	options;
	block;
	constructor(e) {
		this.options = e || Qf;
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
		return this.block ? gm.lex : gm.lexInline;
	}
	provideParser() {
		return this.block ? ym.parse : ym.parseInline;
	}
}, xm = new class {
	defaults = Zf();
	options = this.setOptions;
	parse = this.parseMarkdown(!0);
	parseInline = this.parseMarkdown(!1);
	Parser = ym;
	Renderer = _m;
	TextRenderer = vm;
	Lexer = gm;
	Tokenizer = hm;
	Hooks = bm;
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
				let t = this.defaults.renderer || new _m(this.defaults);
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
				let t = this.defaults.tokenizer || new hm(this.defaults);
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
				let t = this.defaults.hooks || new bm();
				for (let n in e.hooks) {
					if (!(n in t)) throw Error(`hook '${n}' does not exist`);
					if (["options", "block"].includes(n)) continue;
					let r = n, i = e.hooks[r], a = t[r];
					t[r] = bm.passThroughHooks.has(n) ? (e) => {
						if (this.defaults.async && bm.passThroughHooksRespectAsync.has(n)) return (async () => {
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
		return gm.lex(e, t ?? this.defaults);
	}
	parser(e, t) {
		return ym.parse(e, t ?? this.defaults);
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
				let n = i.hooks ? await i.hooks.preprocess(t) : t, r = await (i.hooks ? await i.hooks.provideLexer() : e ? gm.lex : gm.lexInline)(n, i), a = i.hooks ? await i.hooks.processAllTokens(r) : r;
				i.walkTokens && await Promise.all(this.walkTokens(a, i.walkTokens));
				let o = await (i.hooks ? await i.hooks.provideParser() : e ? ym.parse : ym.parseInline)(a, i);
				return i.hooks ? await i.hooks.postprocess(o) : o;
			})().catch(a);
			try {
				i.hooks && (t = i.hooks.preprocess(t));
				let n = (i.hooks ? i.hooks.provideLexer() : e ? gm.lex : gm.lexInline)(t, i);
				i.hooks && (n = i.hooks.processAllTokens(n)), i.walkTokens && this.walkTokens(n, i.walkTokens);
				let r = (i.hooks ? i.hooks.provideParser() : e ? ym.parse : ym.parseInline)(n, i);
				return i.hooks && (r = i.hooks.postprocess(r)), r;
			} catch (e) {
				return a(e);
			}
		};
	}
	onError(e, t) {
		return (n) => {
			if (n.message += "\nPlease report this to https://github.com/markedjs/marked.", e) {
				let e = "<p>An error occurred:</p><pre>" + cm(n.message + "", !0) + "</pre>";
				return t ? Promise.resolve(e) : e;
			}
			if (t) return Promise.reject(n);
			throw n;
		};
	}
}();
function W(e, t) {
	return xm.parse(e, t);
}
W.options = W.setOptions = function(e) {
	return xm.setOptions(e), W.defaults = xm.defaults, $f(W.defaults), W;
}, W.getDefaults = Zf, W.defaults = Qf, W.use = function(...e) {
	return xm.use(...e), W.defaults = xm.defaults, $f(W.defaults), W;
}, W.walkTokens = function(e, t) {
	return xm.walkTokens(e, t);
}, W.parseInline = xm.parseInline, W.Parser = ym, W.parser = ym.parse, W.Renderer = _m, W.TextRenderer = vm, W.Lexer = gm, W.lexer = gm.lex, W.Tokenizer = hm, W.Hooks = bm, W.parse = W, W.options, W.setOptions, W.use, W.walkTokens, W.parseInline, ym.parse, gm.lex;
// node_modules/.pnpm/ts-dedent@2.3.0/node_modules/ts-dedent/esm/index.js
function Sm(e) {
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
var Cm = typeof performance < "u" && typeof performance.now == "function", wm = /* @__PURE__ */ r(() => Cm ? performance.now() : 0, "now"), Tm = "🧜 ", Em = "Mermaid render", Dm = "Mermaid", Om = {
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
		r(this, "Profiler");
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
		let n = wm();
		try {
			return t();
		} finally {
			this.buckets[e] = (this.buckets[e] ?? 0) + (wm() - n);
		}
	}
	async tick(e, t) {
		if (!this.enabled) return t();
		let n = wm();
		try {
			return await t();
		} finally {
			this.buckets[e] = (this.buckets[e] ?? 0) + (wm() - n);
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
			start: wm(),
			duration: -1,
			children: []
		}, n = this.stack.at(-1);
		if (n ? n.children.push(t) : this.roots.push(t), this.stack.push(t), Cm && typeof performance.mark == "function") try {
			performance.mark(`${Tm}${e} \u25B6`);
		} catch {}
	}
	end() {
		if (!this.enabled) return;
		let e = this.stack.pop();
		if (!e) return;
		let t = wm();
		if (e.duration = t - e.start, Cm && typeof performance.measure == "function") try {
			performance.measure(`${Tm}${e.name}`, {
				start: e.start,
				end: t,
				detail: { devtools: {
					dataType: "track-entry",
					track: Em,
					trackGroup: Dm,
					color: Om[e.name] ?? "primary",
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
		let n = e.duration, i = t && t !== e.name ? `${e.name} [${t}]` : e.name, a = ["ms        %    phase"], o = /* @__PURE__ */ r((e, t) => {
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
		console.log(`${Tm}mermaid render profile \xB7 ${i}
${a.join("\n")}`);
	}
}), globalThis.injected ??= {
	includeLargeFeatures: !0,
	profiling: !1,
	version: "0.0.0"
};
function km(e, { markdownAutoWrap: t }) {
	return Sm(e.replace(/<br\/>/g, "\n").replace(/\n{2,}/g, "\n"));
}
r(km, "preprocessMarkdown");
function Am(e) {
	return e.split(/\\n|\n|<br\s*\/?>/gi).map((e) => e.trim().match(/<[^>]+>|[^\s<>]+/g)?.map((e) => ({
		content: e,
		type: "normal"
	})) ?? []);
}
r(Am, "nonMarkdownToLines");
function jm(e, t = {}) {
	let n = km(e, t), i = W.lexer(n), a = [[]], o = 0;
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
	return r(s, "processNode"), i.forEach((e) => {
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
r(jm, "markdownToLines");
function Mm(e) {
	return e ? `<p>${e.replace(/\\n|\n/g, "<br />")}</p>` : "";
}
r(Mm, "nonMarkdownToHTML");
function Nm(e, { markdownAutoWrap: t } = {}) {
	let n = W.lexer(e);
	function i(e) {
		return e.type === "text" ? t === !1 ? e.text.replace(/\n */g, "<br/>").replace(/ /g, "&nbsp;") : e.text.replace(/\n */g, "<br/>") : e.type === "strong" ? `<strong>${e.tokens?.map(i).join("")}</strong>` : e.type === "em" ? `<em>${e.tokens?.map(i).join("")}</em>` : e.type === "paragraph" ? `<p>${e.tokens?.map(i).join("")}</p>` : e.type === "space" ? "" : e.type === "html" ? `${e.text}` : e.type === "escape" ? e.text : (c.warn(`Unsupported markdown: ${e.type}`), e.raw);
	}
	return r(i, "output"), n.map(i).join("");
}
r(Nm, "markdownToHTML");
var Pm = (function(e) {
	var t = e.requestAnimationFrame || e.webkitRequestAnimationFrame || e.mozRequestAnimationFrame || e.msRequestAnimationFrame || function(e) {
		return setTimeout(e, 16);
	};
	function n() {
		var n = this;
		n.reads = [], n.writes = [], n.raf = t.bind(e);
	}
	r(n, "FastDom"), n.prototype = {
		constructor: n,
		runTasks: /* @__PURE__ */ r(function(e) {
			for (var t; t = e.shift();) t();
		}, "runTasks"),
		measure: /* @__PURE__ */ r(function(e, t) {
			var n = t ? e.bind(t) : e;
			return this.reads.push(n), i(this), n;
		}, "measure"),
		mutate: /* @__PURE__ */ r(function(e, t) {
			var n = t ? e.bind(t) : e;
			return this.writes.push(n), i(this), n;
		}, "mutate"),
		clear: /* @__PURE__ */ r(function(e) {
			return o(this.reads, e) || o(this.writes, e);
		}, "clear"),
		extend: /* @__PURE__ */ r(function(e) {
			if (typeof e != "object") throw Error("expected object");
			var t = Object.create(this);
			return s(t, e), t.fastdom = this, t.initialize && t.initialize(), t;
		}, "extend"),
		catch: null
	};
	function i(e) {
		e.scheduled || (e.scheduled = !0, e.raf(a.bind(null, e)));
	}
	r(i, "scheduleFlush");
	function a(e) {
		var t = e.writes, n = e.reads, r;
		try {
			n.length, e.runTasks(n), t.length, e.runTasks(t);
		} catch (e) {
			r = e;
		}
		if (e.scheduled = !1, (n.length || t.length) && i(e), r) {
			if (r.message, e.catch) e.catch(r);
			else throw r;
		}
	}
	r(a, "flush");
	function o(e, t) {
		var n = e.indexOf(t);
		return !!~n && !!e.splice(n, 1);
	}
	r(o, "remove");
	function s(e, t) {
		for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	}
	return r(s, "mixin"), e.fastdom = e.fastdom || new n();
})(typeof window < "u" ? window : globalThis), Fm = {
	initialize: /* @__PURE__ */ r(function() {
		this._tasks = /* @__PURE__ */ new Map();
	}, "initialize"),
	mutate: /* @__PURE__ */ r(function(e, t) {
		return Im(this, "mutate", e, t);
	}, "mutate"),
	measure: /* @__PURE__ */ r(function(e, t) {
		return Im(this, "measure", e, t);
	}, "measure"),
	clear: /* @__PURE__ */ r(function(e) {
		var t = this._tasks, n = t.get(e);
		this.fastdom.clear(n), t.delete(e);
	}, "clear")
};
function Im(e, t, n, r) {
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
r(Im, "create");
var { initialize: Lm, mutate: Rm, measure: zm, clear: Bm } = Fm, Vm = Fm, Hm = Pm.extend({ raf(e) {
	typeof queueMicrotask == "function" ? queueMicrotask(e) : setTimeout(e, 0);
} }).extend(Vm);
function Um(e) {
	return Intl.Segmenter ? [...new Intl.Segmenter().segment(e)].map((e) => e.segment) : [...e];
}
r(Um, "splitTextToChars");
function Wm(e, t) {
	return Gm(e, [], Um(t.content), t.type);
}
r(Wm, "splitWordToFitWidth");
function Gm(e, t, n, r) {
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
	}]) ? Gm(e, o, a, r) : (t.length === 0 && i && (t.push(i), n.shift()), [{
		content: t.join(""),
		type: r
	}, {
		content: n.join(""),
		type: r
	}]);
}
r(Gm, "splitWordToFitWidthRecursion");
function Km(e, t) {
	if (e.some(({ content: e }) => e.includes("\n"))) throw Error("splitLineToFitWidth does not support newlines in the line");
	return qm(e, t);
}
r(Km, "splitLineToFitWidth");
function qm(e, t, n = [], r = []) {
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
	}), o.push(a), t(o)) return qm(e, t, n, o);
	if (r.length > 0) n.push(r), e.unshift(a);
	else if (a.content) {
		let [r, i] = Wm(t, a);
		n.push([r]), i.content && e.unshift(i);
	}
	return qm(e, t, n);
}
r(qm, "splitLineToFitWidthRecursion");
function Jm(e, t) {
	t && e.attr("style", t);
}
r(Jm, "applyStyle");
var Ym = 16384;
async function Xm(e, t, n, r, i = !1, a = B(), o = 0) {
	let s = e.append("foreignObject");
	s.attr("width", `${Math.min(10 * n, Ym)}px`), s.attr("height", `${Math.min(10 * n, Ym)}px`);
	let c = s.append("xhtml:div"), l = Sr(t.label) ? await Tr(t.label.replace(Er.lineBreakRegex, "\n"), a) : sr(t.label, a), u = t.isNode ? "nodeLabel" : "edgeLabel", d = c.append("span");
	d.html(l), Jm(d, t.labelStyle), d.attr("class", `${u} ${r}`), Jm(c, t.labelStyle), c.style("display", "table-cell"), c.style("white-space", "nowrap"), c.style("line-height", "1.5"), n !== 1e400 && (c.style("max-width", n + "px"), c.style("text-align", "center")), c.attr("xmlns", "http://www.w3.org/1999/xhtml"), i && c.attr("class", "labelBkg");
	let f = await Hm.measure(() => c.node().getBoundingClientRect());
	return f.width === n ? (c.style("display", "table"), c.style("white-space", "break-spaces"), c.style("width", n + "px")) : f.width < o && (c.style("display", "table"), c.style("width", o + "px"), c.style("text-align", "center")), s.node();
}
r(Xm, "addHtmlSpan");
function Zm(e, t, n, r = !1) {
	let i = e.append("tspan").attr("class", "text-outer-tspan").attr("x", 0).attr("y", t * n - .1 + "em").attr("dy", n + "em");
	return r && i.attr("text-anchor", "middle"), i;
}
r(Zm, "createTspan");
function Qm(e, t, n) {
	let r = e.append("text"), i = Zm(r, 1, t);
	nh(i, n);
	let a = i.node().getComputedTextLength();
	return r.remove(), a;
}
r(Qm, "computeWidthOfText");
function $m(e, t, n) {
	let r = e.append("text"), i = Zm(r, 1, t);
	nh(i, [{
		content: n,
		type: "normal"
	}]);
	let a = i.node()?.getBoundingClientRect();
	return a && r.remove(), a;
}
r($m, "computeDimensionOfText");
function eh(e, t, n, i = !1, a = !1) {
	let o = 1.1, s = t.append("g"), c = s.insert("rect").attr("class", "background").attr("style", "stroke: none"), l = s.append("text").attr("y", "-10.1");
	a && l.attr("text-anchor", "middle");
	let u = 0;
	for (let t of n) {
		let n = /* @__PURE__ */ r((t) => Qm(s, o, t) <= e, "checkWidth"), i = n(t) ? [t] : Km(t, n);
		for (let e of i) nh(Zm(l, u, o, a), e), u++;
	}
	if (i) {
		let e = l.node().getBBox();
		return c.attr("x", e.x - 2).attr("y", e.y - 2).attr("width", e.width + 4).attr("height", e.height + 4), s.node();
	}
	return l.node();
}
r(eh, "createFormattedText");
function th(e) {
	return e.replace(/&(amp|lt|gt);/g, (e, t) => {
		switch (t) {
			case "amp": return "&";
			case "lt": return "<";
			case "gt": return ">";
			default: return e;
		}
	});
}
r(th, "decodeHTMLEntities");
function nh(e, t) {
	e.text(""), t.forEach((t, n) => {
		let r = e.append("tspan").attr("font-style", t.type === "em" ? "italic" : "normal").attr("class", "text-inner-tspan").attr("font-weight", t.type === "strong" ? "bold" : "normal");
		n === 0 ? r.text(th(t.content)) : r.text(" " + th(t.content));
	});
}
r(nh, "updateTextContentAndStyles");
async function rh(e, t = {}) {
	let n = [];
	e.replace(/(fa[bklrs]?):fa-([\w-]+)/g, (e, r, i) => (n.push((async () => {
		let n = `${r}:${i}`;
		return await ad(n) ? await od(n, void 0, { class: "label-icon" }) : `<i class='${sr(e, t).replace(":", " ")}'></i>`;
	})()), e));
	let r = await Promise.all(n);
	return e.replace(/(fa[bklrs]?):fa-([\w-]+)/g, () => r.shift() ?? "");
}
r(rh, "replaceIconSubstring");
var ih = /* @__PURE__ */ r(async (e, t = "", { style: n = "", isTitle: r = !1, classes: i = "", useHtmlLabels: a = !0, markdown: o = !0, isNode: s = !0, width: l = 200, minWidth: u = 0, addSvgBackground: d = !1 } = {}, f) => {
	if (c.debug("XYZ createText", t, n, r, i, a, s, "addSvgBackground: ", d), a) {
		let r = await rh(qf(o ? Nm(t, f) : Mm(t)), f), a = t.replace(/\\\\/g, "\\");
		return await Xm(e, {
			isNode: s,
			label: Sr(t) ? a : r,
			labelStyle: n.replace("fill:", "color:")
		}, l, i, d, f, u);
	}
	{
		let i = qf(t.replace(/<br\s*\/?>/g, "<br/>")), a = eh(l, e, o ? jm(i.replace("<br>", "<br/>"), f) : Am(i), t ? d : !1, !s);
		if (s) {
			/stroke:/.exec(n) && (n = n.replace("stroke:", "lineColor:"));
			let e = n.replace(/stroke:[^;]+;?/g, "").replace(/stroke-width:[^;]+;?/g, "").replace(/fill:[^;]+;?/g, "").replace(/color:/g, "fill:");
			H(a).attr("style", e);
		} else {
			let e = n.replace(/stroke:[^;]+;?/g, "").replace(/stroke-width:[^;]+;?/g, "").replace(/fill:[^;]+;?/g, "").replace(/background:/g, "fill:");
			H(a).select("rect").attr("style", e.replace(/background:/g, "fill:"));
			let t = n.replace(/stroke:[^;]+;?/g, "").replace(/stroke-width:[^;]+;?/g, "").replace(/fill:[^;]+;?/g, "").replace(/color:/g, "fill:");
			H(a).select("text").attr("style", t);
		}
		return r ? H(a).selectAll("tspan.text-outer-tspan").classed("title-row", !0) : H(a).selectAll("tspan.text-outer-tspan").classed("row", !0), a;
	}
}, "createText"), ah = /* @__PURE__ */ r((e, t) => {
	let { theme: n, themeVariables: i } = t, { useGradient: a, gradientStart: o, gradientStop: s } = i ?? {}, c = e.attr("id"), l = n?.includes("dark") ? "#FFFFFF" : "#000000", u = /* @__PURE__ */ r((t, n, r) => e.append("defs").append("filter").attr("id", t).attr("height", n).attr("width", n).append("feDropShadow").attr("dx", r).attr("dy", r).attr("stdDeviation", 0).attr("flood-opacity", "0.06").attr("flood-color", l), "dropShadow");
	if (u(`${c}-drop-shadow`, "130%", "4"), u(`${c}-drop-shadow-small`, "150%", "2"), !a) return;
	let d = e.append("linearGradient").attr("id", `${c}-gradient`).attr("gradientUnits", "objectBoundingBox").attr("x1", "0%").attr("y1", "0%").attr("x2", "100%").attr("y2", "0%");
	d.append("svg:stop").attr("offset", "0%").attr("stop-color", o).attr("stop-opacity", 1), d.append("svg:stop").attr("offset", "100%").attr("stop-color", s).attr("stop-opacity", 1);
}, "insertLookDefs"), oh = /* @__PURE__ */ r((e) => {
	let { handDrawnSeed: t } = V();
	return {
		fill: e,
		hachureAngle: 120,
		hachureGap: 1.5,
		fillWeight: 1.5,
		roughness: .7,
		stroke: e,
		seed: t
	};
}, "solidStateFill"), sh = /* @__PURE__ */ r((e) => Array.isArray(e) ? e : e ? e.split(";").map((e) => e.trim()).filter(Boolean) : [], "normalizeStyleList"), ch = /* @__PURE__ */ r((e) => {
	let t = lh([
		...e.cssCompiledStyles || [],
		...e.cssStyles || [],
		...sh(e.labelStyle)
	]);
	return {
		stylesMap: t,
		stylesArray: [...t]
	};
}, "compileStyles"), lh = /* @__PURE__ */ r((e) => {
	let t = /* @__PURE__ */ new Map();
	return e.forEach((e) => {
		let [n, r] = e.split(":");
		t.set(n.trim(), r?.trim());
	}), t;
}, "styles2Map"), uh = /* @__PURE__ */ r((e) => e === "color" || e === "font-size" || e === "font-family" || e === "font-weight" || e === "font-style" || e === "text-decoration" || e === "text-align" || e === "text-transform" || e === "line-height" || e === "letter-spacing" || e === "word-spacing" || e === "text-shadow" || e === "text-overflow" || e === "white-space" || e === "word-wrap" || e === "word-break" || e === "overflow-wrap" || e === "hyphens", "isLabelStyle"), G = /* @__PURE__ */ r((e) => {
	let { stylesArray: t } = ch(e), n = [], r = [], i = [], a = [];
	return t.forEach((e) => {
		let t = e[0];
		uh(t) ? n.push(e.join(":") + " !important") : (r.push(e.join(":") + " !important"), t.includes("stroke") && i.push(e.join(":") + " !important"), t === "fill" && a.push(e.join(":") + " !important"));
	}), {
		labelStyles: n.join(";"),
		nodeStyles: r.join(";"),
		stylesArray: t,
		borderStyles: i,
		backgroundStyles: a
	};
}, "styles2String"), K = /* @__PURE__ */ r((e, t) => {
	let { themeVariables: n, handDrawnSeed: r } = V(), { nodeBorder: i, mainBkg: a } = n, { stylesMap: o } = ch(e);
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
		strokeLineDash: dh(o.get("stroke-dasharray"))
	}, t);
}, "userNodeOverrides"), dh = /* @__PURE__ */ r((e) => {
	if (!e) return [0, 0];
	let t = e.trim().split(/\s+/).map(Number);
	if (t.length === 1) {
		let e = isNaN(t[0]) ? 0 : t[0];
		return [e, e];
	}
	return [isNaN(t[0]) ? 0 : t[0], isNaN(t[1]) ? 0 : t[1]];
}, "getStrokeDashArray"), fh = /* @__PURE__ */ new Set(["redux-color", "redux-dark-color"]), ph = 12, mh = 64, hh = /* @__PURE__ */ r((e) => Array.isArray(e) && e.length > 0, "hasPalette"), gh = /* @__PURE__ */ r((e, t) => e != null && fh.has(e) && hh(t), "isColorTheme"), _h = /^[\w-]+$/, vh = /* @__PURE__ */ r((e) => {
	let t = typeof e == "string" || typeof e == "number" ? String(e) : "";
	return _h.test(t) ? t : "classic";
}, "safeLook"), yh = /* @__PURE__ */ r((e) => hh(e) ? e.length : 0, "paletteSlotCount"), bh = /* @__PURE__ */ r((e, t) => hh(t) ? yh(t) : typeof e == "number" && Number.isInteger(e) && e > 0 && e <= mh ? e : ph, "colorSlotCount"), xh = /* @__PURE__ */ r((e, t, n, r) => {
	if (t === void 0 || !gh(n, r)) return;
	let i = t % yh(r);
	e.attr("data-color-id", `color-${i}`);
}, "stampColorSlot");
// node_modules/.pnpm/roughjs@4.6.6/node_modules/roughjs/bundled/rough.esm.js
function Sh(e, t, n) {
	if (e && e.length) {
		let [r, i] = t, a = Math.PI / 180 * n, o = Math.cos(a), s = Math.sin(a);
		for (let t of e) {
			let [e, n] = t;
			t[0] = (e - r) * o - (n - i) * s + r, t[1] = (e - r) * s + (n - i) * o + i;
		}
	}
}
function Ch(e, t) {
	return e[0] === t[0] && e[1] === t[1];
}
function wh(e, t, n, r = 1) {
	let i = n, a = Math.max(t, .1), o = e[0] && e[0][0] && typeof e[0][0] == "number" ? [e] : e, s = [0, 0];
	if (i) for (let e of o) Sh(e, s, i);
	let c = function(e, t, n) {
		let r = [];
		for (let t of e) {
			let e = [...t];
			Ch(e[0], e[e.length - 1]) || e.push([e[0][0], e[0][1]]), e.length > 2 && r.push(e);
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
		for (let e of o) Sh(e, s, -i);
		(function(e, t, n) {
			let r = [];
			e.forEach(((e) => r.push(...e))), Sh(r, t, n);
		})(c, s, -i);
	}
	return c;
}
function Th(e, t) {
	let n = t.hachureAngle + 90, r = t.hachureGap;
	r < 0 && (r = 4 * t.strokeWidth), r = Math.round(Math.max(r, .1));
	let i = 1;
	return t.roughness >= 1 && (t.randomizer?.next() || Math.random()) > .7 && (i = r), wh(e, r, n, i || 1);
}
var Eh = class {
	constructor(e) {
		this.helper = e;
	}
	fillPolygons(e, t) {
		return this._fillPolygons(e, t);
	}
	_fillPolygons(e, t) {
		let n = Th(e, t);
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
function Dh(e) {
	let t = e[0], n = e[1];
	return Math.sqrt((t[0] - n[0]) ** 2 + (t[1] - n[1]) ** 2);
}
var Oh = class extends Eh {
	fillPolygons(e, t) {
		let n = t.hachureGap;
		n < 0 && (n = 4 * t.strokeWidth), n = Math.max(n, .1);
		let r = Th(e, Object.assign({}, t, { hachureGap: n })), i = Math.PI / 180 * t.hachureAngle, a = [], o = .5 * n * Math.cos(i), s = .5 * n * Math.sin(i);
		for (let [e, t] of r) Dh([e, t]) && a.push([[e[0] - o, e[1] + s], [...t]], [[e[0] + o, e[1] - s], [...t]]);
		return {
			type: "fillSketch",
			ops: this.renderLines(a, t)
		};
	}
}, kh = class extends Eh {
	fillPolygons(e, t) {
		let n = this._fillPolygons(e, t), r = Object.assign({}, t, { hachureAngle: t.hachureAngle + 90 }), i = this._fillPolygons(e, r);
		return n.ops = n.ops.concat(i.ops), n;
	}
}, Ah = class {
	constructor(e) {
		this.helper = e;
	}
	fillPolygons(e, t) {
		let n = Th(e, t = Object.assign({}, t, { hachureAngle: 0 }));
		return this.dotsOnLines(n, t);
	}
	dotsOnLines(e, t) {
		let n = [], r = t.hachureGap;
		r < 0 && (r = 4 * t.strokeWidth), r = Math.max(r, .1);
		let i = t.fillWeight;
		i < 0 && (i = t.strokeWidth / 2);
		let a = r / 4;
		for (let o of e) {
			let e = Dh(o), s = e / r, c = Math.ceil(s) - 1, l = e - c * r, u = (o[0][0] + o[1][0]) / 2 - r / 4, d = Math.min(o[0][1], o[1][1]);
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
}, jh = class {
	constructor(e) {
		this.helper = e;
	}
	fillPolygons(e, t) {
		let n = Th(e, t);
		return {
			type: "fillSketch",
			ops: this.dashedLine(n, t)
		};
	}
	dashedLine(e, t) {
		let n = t.dashOffset < 0 ? t.hachureGap < 0 ? 4 * t.strokeWidth : t.hachureGap : t.dashOffset, r = t.dashGap < 0 ? t.hachureGap < 0 ? 4 * t.strokeWidth : t.hachureGap : t.dashGap, i = [];
		return e.forEach(((e) => {
			let a = Dh(e), o = Math.floor(a / (n + r)), s = (a + r - o * (n + r)) / 2, c = e[0], l = e[1];
			c[0] > l[0] && (c = e[1], l = e[0]);
			let u = Math.atan((l[1] - c[1]) / (l[0] - c[0]));
			for (let e = 0; e < o; e++) {
				let a = e * (n + r), o = a + n, l = [c[0] + a * Math.cos(u) + s * Math.cos(u), c[1] + a * Math.sin(u) + s * Math.sin(u)], d = [c[0] + o * Math.cos(u) + s * Math.cos(u), c[1] + o * Math.sin(u) + s * Math.sin(u)];
				i.push(...this.helper.doubleLineOps(l[0], l[1], d[0], d[1], t));
			}
		})), i;
	}
}, Mh = class {
	constructor(e) {
		this.helper = e;
	}
	fillPolygons(e, t) {
		let n = t.hachureGap < 0 ? 4 * t.strokeWidth : t.hachureGap, r = t.zigzagOffset < 0 ? n : t.zigzagOffset, i = Th(e, t = Object.assign({}, t, { hachureGap: n + r }));
		return {
			type: "fillSketch",
			ops: this.zigzagLines(i, r, t)
		};
	}
	zigzagLines(e, t, n) {
		let r = [];
		return e.forEach(((e) => {
			let i = Dh(e), a = Math.round(i / (2 * t)), o = e[0], s = e[1];
			o[0] > s[0] && (o = e[1], s = e[0]);
			let c = Math.atan((s[1] - o[1]) / (s[0] - o[0]));
			for (let e = 0; e < a; e++) {
				let i = 2 * e * t, a = 2 * (e + 1) * t, s = Math.sqrt(2 * t ** 2), l = [o[0] + i * Math.cos(c), o[1] + i * Math.sin(c)], u = [o[0] + a * Math.cos(c), o[1] + a * Math.sin(c)], d = [l[0] + s * Math.cos(c + Math.PI / 4), l[1] + s * Math.sin(c + Math.PI / 4)];
				r.push(...this.helper.doubleLineOps(l[0], l[1], d[0], d[1], n), ...this.helper.doubleLineOps(d[0], d[1], u[0], u[1], n));
			}
		})), r;
	}
}, Nh = {}, Ph = class {
	constructor(e) {
		this.seed = e;
	}
	next() {
		return this.seed ? (2 ** 31 - 1 & (this.seed = Math.imul(48271, this.seed))) / 2 ** 31 : Math.random();
	}
}, Fh = 0, Ih = 1, Lh = 2, Rh = {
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
function zh(e, t) {
	return e.type === t;
}
function Bh(e) {
	let t = [], n = function(e) {
		let t = [];
		for (; e !== "";) if (e.match(/^([ \t\r\n,]+)/)) e = e.substr(RegExp.$1.length);
		else if (e.match(/^([aAcChHlLmMqQsStTvVzZ])/)) t[t.length] = {
			type: Fh,
			text: RegExp.$1
		}, e = e.substr(RegExp.$1.length);
		else {
			if (!e.match(/^(([-+]?[0-9]+(\.[0-9]*)?|[-+]?\.[0-9]+)([eE][-+]?[0-9]+)?)/)) return [];
			t[t.length] = {
				type: Ih,
				text: `${parseFloat(RegExp.$1)}`
			}, e = e.substr(RegExp.$1.length);
		}
		return t[t.length] = {
			type: Lh,
			text: ""
		}, t;
	}(e), r = "BOD", i = 0, a = n[i];
	for (; !zh(a, Lh);) {
		let o = 0, s = [];
		if (r === "BOD") {
			if (a.text !== "M" && a.text !== "m") return Bh("M0,0" + e);
			i++, o = Rh[a.text], r = a.text;
		} else zh(a, Ih) ? o = Rh[r] : (i++, o = Rh[a.text], r = a.text);
		if (!(i + o < n.length)) throw Error("Path data ended short");
		for (let e = i; e < i + o; e++) {
			let t = n[e];
			if (!zh(t, Ih)) throw Error("Param not a number: " + r + "," + t.text);
			s[s.length] = +t.text;
		}
		if (typeof Rh[r] != "number") throw Error("Bad segment: " + r);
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
function Vh(e) {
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
function Hh(e) {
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
				}), r = c, i = l) : (r !== c || i !== l) && (Wh(r, i, c, l, e, n, a, o, s).forEach((function(e) {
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
function Uh(e, t, n) {
	return [e * Math.cos(n) - t * Math.sin(n), e * Math.sin(n) + t * Math.cos(n)];
}
function Wh(e, t, n, r, i, a, o, s, c, l) {
	let u = (d = o, Math.PI * d / 180);
	var d;
	let f = [], p = 0, m = 0, h = 0, g = 0;
	if (l) [p, m, h, g] = l;
	else {
		[e, t] = Uh(e, t, -u), [n, r] = Uh(n, r, -u);
		let o = (e - n) / 2, l = (t - r) / 2, d = o * o / (i * i) + l * l / (a * a);
		d > 1 && (d = Math.sqrt(d), i *= d, a *= d);
		let f = i * i, _ = a * a, v = f * _ - f * l * l - _ * o * o, y = f * l * l + _ * o * o, b = (s === c ? -1 : 1) * Math.sqrt(Math.abs(v / y));
		h = b * i * l / a + (e + n) / 2, g = b * -a * o / i + (t + r) / 2, p = Math.asin(parseFloat(((t - g) / a).toFixed(9))), m = Math.asin(parseFloat(((r - g) / a).toFixed(9))), e < h && (p = Math.PI - p), n < h && (m = Math.PI - m), p < 0 && (p = 2 * Math.PI + p), m < 0 && (m = 2 * Math.PI + m), c && p > m && (p -= 2 * Math.PI), !c && m > p && (m -= 2 * Math.PI);
	}
	let _ = m - p;
	if (Math.abs(_) > 120 * Math.PI / 180) {
		let e = m, t = n, s = r;
		m = c && m > p ? p + 120 * Math.PI / 180 : p + 120 * Math.PI / 180 * -1, f = Wh(n = h + i * Math.cos(m), r = g + a * Math.sin(m), t, s, i, a, o, 0, c, [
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
			let n = Uh(f[t][0], f[t][1], u), r = Uh(f[t + 1][0], f[t + 1][1], u), i = Uh(f[t + 2][0], f[t + 2][1], u);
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
var Gh = {
	randOffset: function(e, t) {
		return q(e, t);
	},
	randOffsetWithRange: function(e, t, n) {
		return ig(e, t, n);
	},
	ellipse: function(e, t, n, r, i) {
		return Zh(e, t, i, Xh(n, r, i)).opset;
	},
	doubleLineOps: function(e, t, n, r, i) {
		return ag(e, t, n, r, i, !0);
	}
};
function Kh(e, t, n, r, i) {
	return {
		type: "path",
		ops: ag(e, t, n, r, i)
	};
}
function qh(e, t, n) {
	let r = (e || []).length;
	if (r > 2) {
		let i = [];
		for (let t = 0; t < r - 1; t++) i.push(...ag(e[t][0], e[t][1], e[t + 1][0], e[t + 1][1], n));
		return t && i.push(...ag(e[r - 1][0], e[r - 1][1], e[0][0], e[0][1], n)), {
			type: "path",
			ops: i
		};
	}
	return r === 2 ? Kh(e[0][0], e[0][1], e[1][0], e[1][1], n) : {
		type: "path",
		ops: []
	};
}
function Jh(e, t, n, r, i) {
	return function(e, t) {
		return qh(e, !0, t);
	}([
		[e, t],
		[e + n, t],
		[e + n, t + r],
		[e, t + r]
	], i);
}
function Yh(e, t) {
	if (e.length) {
		let n = typeof e[0][0] == "number" ? [e] : e, r = sg(n[0], 1 + .2 * t.roughness, t), i = t.disableMultiStroke ? [] : sg(n[0], 1.5 * (1 + .22 * t.roughness), ng(t));
		for (let e = 1; e < n.length; e++) {
			let a = n[e];
			if (a.length) {
				let e = sg(a, 1 + .2 * t.roughness, t), n = t.disableMultiStroke ? [] : sg(a, 1.5 * (1 + .22 * t.roughness), ng(t));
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
function Xh(e, t, n) {
	let r = Math.sqrt(2 * Math.PI * Math.sqrt(((e / 2) ** 2 + (t / 2) ** 2) / 2)), i = Math.ceil(Math.max(n.curveStepCount, n.curveStepCount / Math.sqrt(200) * r)), a = 2 * Math.PI / i, o = Math.abs(e / 2), s = Math.abs(t / 2), c = 1 - n.curveFitting;
	return o += q(o * c, n), s += q(s * c, n), {
		increment: a,
		rx: o,
		ry: s
	};
}
function Zh(e, t, n, r) {
	let [i, a] = lg(r.increment, e, t, r.rx, r.ry, 1, r.increment * ig(.1, ig(.4, 1, n), n), n), o = cg(i, null, n);
	if (!n.disableMultiStroke && n.roughness !== 0) {
		let [i] = lg(r.increment, e, t, r.rx, r.ry, 1.5, 0, n), a = cg(i, null, n);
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
function Qh(e, t, n, r, i, a, o, s, c) {
	let l = e, u = t, d = Math.abs(n / 2), f = Math.abs(r / 2);
	d += q(.01 * d, c), f += q(.01 * f, c);
	let p = i, m = a;
	for (; p < 0;) p += 2 * Math.PI, m += 2 * Math.PI;
	m - p > 2 * Math.PI && (p = 0, m = 2 * Math.PI);
	let h = 2 * Math.PI / c.curveStepCount, g = Math.min(h / 2, (m - p) / 2), _ = ug(g, l, u, d, f, p, m, 1, c);
	if (!c.disableMultiStroke) {
		let e = ug(g, l, u, d, f, p, m, 1.5, c);
		_.push(...e);
	}
	return o && (s ? _.push(...ag(l, u, l + d * Math.cos(p), u + f * Math.sin(p), c), ...ag(l, u, l + d * Math.cos(m), u + f * Math.sin(m), c)) : _.push({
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
function $h(e, t) {
	let n = Hh(Vh(Bh(e))), r = [], i = [0, 0], a = [0, 0];
	for (let { key: e, data: o } of n) switch (e) {
		case "M":
			a = [o[0], o[1]], i = [o[0], o[1]];
			break;
		case "L":
			r.push(...ag(a[0], a[1], o[0], o[1], t)), a = [o[0], o[1]];
			break;
		case "C": {
			let [e, n, i, s, c, l] = o;
			r.push(...dg(e, n, i, s, c, l, a, t)), a = [c, l];
			break;
		}
		case "Z": r.push(...ag(a[0], a[1], i[0], i[1], t)), a = [i[0], i[1]];
	}
	return {
		type: "path",
		ops: r
	};
}
function eg(e, t) {
	let n = [];
	for (let r of e) if (r.length) {
		let e = t.maxRandomnessOffset || 0, i = r.length;
		if (i > 2) {
			n.push({
				op: "move",
				data: [r[0][0] + q(e, t), r[0][1] + q(e, t)]
			});
			for (let a = 1; a < i; a++) n.push({
				op: "lineTo",
				data: [r[a][0] + q(e, t), r[a][1] + q(e, t)]
			});
		}
	}
	return {
		type: "fillPath",
		ops: n
	};
}
function tg(e, t) {
	return function(e, t) {
		let n = e.fillStyle || "hachure";
		if (!Nh[n]) switch (n) {
			case "zigzag":
				Nh[n] || (Nh[n] = new Oh(t));
				break;
			case "cross-hatch":
				Nh[n] || (Nh[n] = new kh(t));
				break;
			case "dots":
				Nh[n] || (Nh[n] = new Ah(t));
				break;
			case "dashed":
				Nh[n] || (Nh[n] = new jh(t));
				break;
			case "zigzag-line":
				Nh[n] || (Nh[n] = new Mh(t));
				break;
			default: n = "hachure", Nh[n] || (Nh[n] = new Eh(t));
		}
		return Nh[n];
	}(t, Gh).fillPolygons(e, t);
}
function ng(e) {
	let t = Object.assign({}, e);
	return t.randomizer = void 0, e.seed && (t.seed = e.seed + 1), t;
}
function rg(e) {
	return e.randomizer ||= new Ph(e.seed || 0), e.randomizer.next();
}
function ig(e, t, n, r = 1) {
	return n.roughness * r * (rg(n) * (t - e) + e);
}
function q(e, t, n = 1) {
	return ig(-e, e, t, n);
}
function ag(e, t, n, r, i, a = !1) {
	let o = a ? i.disableMultiStrokeFill : i.disableMultiStroke, s = og(e, t, n, r, i, !0, !1);
	if (o) return s;
	let c = og(e, t, n, r, i, !0, !0);
	return s.concat(c);
}
function og(e, t, n, r, i, a, o) {
	let s = (e - n) ** 2 + (t - r) ** 2, c = Math.sqrt(s), l = 1;
	l = c < 200 ? 1 : c > 500 ? .4 : -.0016668 * c + 1.233334;
	let u = i.maxRandomnessOffset || 0;
	u * u * 100 > s && (u = c / 10);
	let d = u / 2, f = .2 + .2 * rg(i), p = i.bowing * i.maxRandomnessOffset * (r - t) / 200, m = i.bowing * i.maxRandomnessOffset * (e - n) / 200;
	p = q(p, i, l), m = q(m, i, l);
	let h = [], g = () => q(d, i, l), _ = () => q(u, i, l), v = i.preserveVertices;
	return a && (o ? h.push({
		op: "move",
		data: [e + (v ? 0 : g()), t + (v ? 0 : g())]
	}) : h.push({
		op: "move",
		data: [e + (v ? 0 : q(u, i, l)), t + (v ? 0 : q(u, i, l))]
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
function sg(e, t, n) {
	if (!e.length) return [];
	let r = [];
	r.push([e[0][0] + q(t, n), e[0][1] + q(t, n)]), r.push([e[0][0] + q(t, n), e[0][1] + q(t, n)]);
	for (let i = 1; i < e.length; i++) r.push([e[i][0] + q(t, n), e[i][1] + q(t, n)]), i === e.length - 1 && r.push([e[i][0] + q(t, n), e[i][1] + q(t, n)]);
	return cg(r, null, n);
}
function cg(e, t, n) {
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
				data: [t[0] + q(e, n), t[1] + q(e, n)]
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
	})) : r === 2 && i.push(...og(e[0][0], e[0][1], e[1][0], e[1][1], n, !0, !0));
	return i;
}
function lg(e, t, n, r, i, a, o, s) {
	let c = [], l = [];
	if (s.roughness === 0) {
		e /= 4, l.push([t + r * Math.cos(-e), n + i * Math.sin(-e)]);
		for (let a = 0; a <= 2 * Math.PI; a += e) {
			let e = [t + r * Math.cos(a), n + i * Math.sin(a)];
			c.push(e), l.push(e);
		}
		l.push([t + r * Math.cos(0), n + i * Math.sin(0)]), l.push([t + r * Math.cos(e), n + i * Math.sin(e)]);
	} else {
		let u = q(.5, s) - Math.PI / 2;
		l.push([q(a, s) + t + .9 * r * Math.cos(u - e), q(a, s) + n + .9 * i * Math.sin(u - e)]);
		let d = 2 * Math.PI + u - .01;
		for (let o = u; o < d; o += e) {
			let e = [q(a, s) + t + r * Math.cos(o), q(a, s) + n + i * Math.sin(o)];
			c.push(e), l.push(e);
		}
		l.push([q(a, s) + t + r * Math.cos(u + 2 * Math.PI + .5 * o), q(a, s) + n + i * Math.sin(u + 2 * Math.PI + .5 * o)]), l.push([q(a, s) + t + .98 * r * Math.cos(u + o), q(a, s) + n + .98 * i * Math.sin(u + o)]), l.push([q(a, s) + t + .9 * r * Math.cos(u + .5 * o), q(a, s) + n + .9 * i * Math.sin(u + .5 * o)]);
	}
	return [l, c];
}
function ug(e, t, n, r, i, a, o, s, c) {
	let l = a + q(.1, c), u = [];
	u.push([q(s, c) + t + .9 * r * Math.cos(l - e), q(s, c) + n + .9 * i * Math.sin(l - e)]);
	for (let a = l; a <= o; a += e) u.push([q(s, c) + t + r * Math.cos(a), q(s, c) + n + i * Math.sin(a)]);
	return u.push([t + r * Math.cos(o), n + i * Math.sin(o)]), u.push([t + r * Math.cos(o), n + i * Math.sin(o)]), cg(u, null, c);
}
function dg(e, t, n, r, i, a, o, s) {
	let c = [], l = [s.maxRandomnessOffset || 1, (s.maxRandomnessOffset || 1) + .3], u = [0, 0], d = s.disableMultiStroke ? 1 : 2, f = s.preserveVertices;
	for (let p = 0; p < d; p++) p === 0 ? c.push({
		op: "move",
		data: [o[0], o[1]]
	}) : c.push({
		op: "move",
		data: [o[0] + (f ? 0 : q(l[0], s)), o[1] + (f ? 0 : q(l[0], s))]
	}), u = f ? [i, a] : [i + q(l[p], s), a + q(l[p], s)], c.push({
		op: "bcurveTo",
		data: [
			e + q(l[p], s),
			t + q(l[p], s),
			n + q(l[p], s),
			r + q(l[p], s),
			u[0],
			u[1]
		]
	});
	return c;
}
function fg(e) {
	return [...e];
}
function pg(e, t = 0) {
	let n = e.length;
	if (n < 3) throw Error("A curve must have at least three points.");
	let r = [];
	if (n === 3) r.push(fg(e[0]), fg(e[1]), fg(e[2]), fg(e[2]));
	else {
		let n = [];
		n.push(e[0], e[0]);
		for (let t = 1; t < e.length; t++) n.push(e[t]), t === e.length - 1 && n.push(e[t]);
		let i = [], a = 1 - t;
		r.push(fg(n[0]));
		for (let e = 1; e + 2 < n.length; e++) {
			let t = n[e];
			i[0] = [t[0], t[1]], i[1] = [t[0] + (a * n[e + 1][0] - a * n[e - 1][0]) / 6, t[1] + (a * n[e + 1][1] - a * n[e - 1][1]) / 6], i[2] = [n[e + 1][0] + (a * n[e][0] - a * n[e + 2][0]) / 6, n[e + 1][1] + (a * n[e][1] - a * n[e + 2][1]) / 6], i[3] = [n[e + 1][0], n[e + 1][1]], r.push(i[1], i[2], i[3]);
		}
	}
	return r;
}
function mg(e, t) {
	return (e[0] - t[0]) ** 2 + (e[1] - t[1]) ** 2;
}
function hg(e, t, n) {
	let r = mg(t, n);
	if (r === 0) return mg(e, t);
	let i = ((e[0] - t[0]) * (n[0] - t[0]) + (e[1] - t[1]) * (n[1] - t[1])) / r;
	return i = Math.max(0, Math.min(1, i)), mg(e, gg(t, n, i));
}
function gg(e, t, n) {
	return [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n];
}
function _g(e, t, n, r) {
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
		i.length ? (a = i[i.length - 1], o = n, Math.sqrt(mg(a, o)) > 1 && i.push(n)) : i.push(n), i.push(e[t + 3]);
	} else {
		let r = .5, a = e[t + 0], o = e[t + 1], s = e[t + 2], c = e[t + 3], l = gg(a, o, r), u = gg(o, s, r), d = gg(s, c, r), f = gg(l, u, r), p = gg(u, d, r), m = gg(f, p, r);
		_g([
			a,
			l,
			f,
			m
		], 0, n, i), _g([
			m,
			p,
			d,
			c
		], 0, n, i);
	}
	var a, o;
	return i;
}
function vg(e, t) {
	return yg(e, 0, e.length, t);
}
function yg(e, t, n, r, i) {
	let a = i || [], o = e[t], s = e[n - 1], c = 0, l = 1;
	for (let r = t + 1; r < n - 1; ++r) {
		let t = hg(e[r], o, s);
		t > c && (c = t, l = r);
	}
	return Math.sqrt(c) > r ? (yg(e, t, l + 1, r, a), yg(e, l, n, r, a)) : (a.length || a.push(o), a.push(s)), a;
}
function bg(e, t = .15, n) {
	let r = [], i = (e.length - 1) / 3;
	for (let n = 0; n < i; n++) _g(e, 3 * n, t, r);
	return n && n > 0 ? yg(r, 0, r.length, n) : r;
}
var xg = "none", Sg = class {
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
		return this._d("line", [Kh(e, t, n, r, a)], a);
	}
	rectangle(e, t, n, r, i) {
		let a = this._o(i), o = [], s = Jh(e, t, n, r, a);
		if (a.fill) {
			let i = [
				[e, t],
				[e + n, t],
				[e + n, t + r],
				[e, t + r]
			];
			a.fillStyle === "solid" ? o.push(eg([i], a)) : o.push(tg([i], a));
		}
		return a.stroke !== xg && o.push(s), this._d("rectangle", o, a);
	}
	ellipse(e, t, n, r, i) {
		let a = this._o(i), o = [], s = Xh(n, r, a), c = Zh(e, t, a, s);
		if (a.fill) {
			if (a.fillStyle === "solid") {
				let n = Zh(e, t, a, s).opset;
				n.type = "fillPath", o.push(n);
			} else o.push(tg([c.estimatedPoints], a));
		}
		return a.stroke !== xg && o.push(c.opset), this._d("ellipse", o, a);
	}
	circle(e, t, n, r) {
		let i = this.ellipse(e, t, n, n, r);
		return i.shape = "circle", i;
	}
	linearPath(e, t) {
		let n = this._o(t);
		return this._d("linearPath", [qh(e, !1, n)], n);
	}
	arc(e, t, n, r, i, a, o = !1, s) {
		let c = this._o(s), l = [], u = Qh(e, t, n, r, i, a, o, !0, c);
		if (o && c.fill) {
			if (c.fillStyle === "solid") {
				let o = Object.assign({}, c);
				o.disableMultiStroke = !0;
				let s = Qh(e, t, n, r, i, a, !0, !1, o);
				s.type = "fillPath", l.push(s);
			} else l.push(function(e, t, n, r, i, a, o) {
				let s = e, c = t, l = Math.abs(n / 2), u = Math.abs(r / 2);
				l += q(.01 * l, o), u += q(.01 * u, o);
				let d = i, f = a;
				for (; d < 0;) d += 2 * Math.PI, f += 2 * Math.PI;
				f - d > 2 * Math.PI && (d = 0, f = 2 * Math.PI);
				let p = (f - d) / o.curveStepCount, m = [];
				for (let e = d; e <= f; e += p) m.push([s + l * Math.cos(e), c + u * Math.sin(e)]);
				return m.push([s + l * Math.cos(f), c + u * Math.sin(f)]), m.push([s, c]), tg([m], o);
			}(e, t, n, r, i, a, c));
		}
		return c.stroke !== xg && l.push(u), this._d("arc", l, c);
	}
	curve(e, t) {
		let n = this._o(t), r = [], i = Yh(e, n);
		if (n.fill && n.fill !== xg) {
			if (n.fillStyle === "solid") {
				let t = Yh(e, Object.assign(Object.assign({}, n), {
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
					for (let r of e) r.length < 3 ? t.push(...r) : r.length === 3 ? t.push(...bg(pg([
						r[0],
						r[0],
						r[1],
						r[2]
					]), 10, (1 + n.roughness) / 2)) : t.push(...bg(pg(r), 10, (1 + n.roughness) / 2));
				}
				t.length && r.push(tg([t], n));
			}
		}
		return n.stroke !== xg && r.push(i), this._d("curve", r, n);
	}
	polygon(e, t) {
		let n = this._o(t), r = [], i = qh(e, !0, n);
		return n.fill && (n.fillStyle === "solid" ? r.push(eg([e], n)) : r.push(tg([e], n))), n.stroke !== xg && r.push(i), this._d("polygon", r, n);
	}
	path(e, t) {
		let n = this._o(t), r = [];
		if (!e) return this._d("path", r, n);
		e = (e || "").replace(/\n/g, " ").replace(/(-\s)/g, "-").replace("/(ss)/g", " ");
		let i = n.fill && n.fill !== "transparent" && n.fill !== xg, a = n.stroke !== xg, o = !!(n.simplification && n.simplification < 1), s = function(e, t, n) {
			let r = Hh(Vh(Bh(e))), i = [], a = [], o = [0, 0], s = [], c = () => {
				s.length >= 4 && a.push(...bg(s, t)), s = [];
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
				let t = vg(e, n);
				t.length && u.push(t);
			}
			return u;
		}(e, 1, o ? 4 - 4 * (n.simplification || 1) : (1 + n.roughness) / 2), c = $h(e, n);
		if (i) {
			if (n.fillStyle === "solid") {
				if (s.length === 1) {
					let t = $h(e, Object.assign(Object.assign({}, n), {
						disableMultiStroke: !0,
						roughness: n.roughness ? n.roughness + n.fillShapeRoughnessGain : 0
					}));
					r.push({
						type: "fillPath",
						ops: this._mergedShape(t.ops)
					});
				} else r.push(eg(s, n));
			} else r.push(tg(s, n));
		}
		return a && (o ? s.forEach(((e) => {
			r.push(qh(e, !1, n));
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
						fill: xg
					};
					break;
				case "fillPath":
					t = {
						d: this.opsToPath(e),
						stroke: xg,
						strokeWidth: 0,
						fill: n.fill || xg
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
			stroke: t.fill || xg,
			strokeWidth: n,
			fill: xg
		};
	}
	_mergedShape(e) {
		return e.filter(((e, t) => t === 0 || e.op !== "move"));
	}
}, Cg = class {
	constructor(e, t) {
		this.canvas = e, this.ctx = this.canvas.getContext("2d"), this.gen = new Sg(t);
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
}, wg = "http://www.w3.org/2000/svg", Tg = class {
	constructor(e, t) {
		this.svg = e, this.gen = new Sg(t);
	}
	draw(e) {
		let t = e.sets || [], n = e.options || this.getDefaultOptions(), r = this.svg.ownerDocument || window.document, i = r.createElementNS(wg, "g"), a = e.options.fixedDecimalPlaceDigits;
		for (let o of t) {
			let t = null;
			switch (o.type) {
				case "path":
					t = r.createElementNS(wg, "path"), t.setAttribute("d", this.opsToPath(o, a)), t.setAttribute("stroke", n.stroke), t.setAttribute("stroke-width", n.strokeWidth + ""), t.setAttribute("fill", "none"), n.strokeLineDash && t.setAttribute("stroke-dasharray", n.strokeLineDash.join(" ").trim()), n.strokeLineDashOffset && t.setAttribute("stroke-dashoffset", `${n.strokeLineDashOffset}`);
					break;
				case "fillPath":
					t = r.createElementNS(wg, "path"), t.setAttribute("d", this.opsToPath(o, a)), t.setAttribute("stroke", "none"), t.setAttribute("stroke-width", "0"), t.setAttribute("fill", n.fill || ""), e.shape !== "curve" && e.shape !== "polygon" || t.setAttribute("fill-rule", "evenodd");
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
		let i = e.createElementNS(wg, "path");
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
}, J = {
	canvas: (e, t) => new Cg(e, t),
	svg: (e, t) => new Tg(e, t),
	generator: (e) => new Sg(e),
	newSeed: () => Sg.newSeed()
}, Eg = 1, Dg = 3;
async function Og(e) {
	let t = e.getElementsByTagName("img");
	if (!t || t.length === 0) return;
	let n = !kg(e);
	await Promise.all([...t].map((e) => new Promise((t) => {
		function i() {
			if (e.style.display = "flex", e.style.flexDirection = "column", n) {
				let [t = vn.fontSize] = Uf(V().fontSize ? V().fontSize : window.getComputedStyle(document.body).fontSize), n = t * 5 + "px";
				e.style.minWidth = n, e.style.maxWidth = n;
			} else e.style.width = "100%";
			t(e);
		}
		r(i, "setupImage"), setTimeout(() => {
			e.complete && i();
		}), e.addEventListener("error", i), e.addEventListener("load", i);
	})));
}
r(Og, "configureLabelImages");
function kg(e) {
	return e.nodeType === Dg ? e.textContent?.trim() !== "" : e.nodeType !== Eg || e.tagName.toLowerCase() === "img" ? !1 : [...e.childNodes].some(kg);
}
r(kg, "hasTextBesidesImages");
var Ag = 3, jg = 32, Mg = /* @__PURE__ */ r(async (e, t, n) => {
	let r = V(), i = e.insert("g").attr("class", n ?? "node default").attr("id", t.domId || t.id), a = i.insert("g").attr("class", "label").attr("style", Yf(t.labelStyle)), o = [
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
	].filter((e) => e.text), s = t.width ? Math.max(t.width - 2 * (t.padding ?? 0), jg) : V().flowchart?.wrappingWidth ?? 200, c = r.c4?.wrap ?? !0 ? s : 1e400, l = await Promise.all(o.map(async (e) => {
		let n = a.append("g").attr("class", e.cssClass), i = await ih(n, sr(qf(e.text ?? ""), r), {
			useHtmlLabels: !1,
			markdown: !1,
			isNode: !0,
			width: c,
			style: t.labelStyle
		}, r);
		return H(i).selectAll("tspan.text-outer-tspan").attr("text-anchor", "middle"), H(i).selectAll("tspan.text-inner-tspan").attr("font-weight", null).attr("font-style", null), {
			el: n,
			box: n.node().getBBox()
		};
	})), u = Math.max(...l.map(({ box: e }) => e.width), 0), d = 0;
	for (let { el: e, box: t } of l) e.attr("transform", `translate(${u / 2 - t.x - t.width / 2}, ${d - t.y})`), d += t.height + Ag;
	let f = l.length > 0 ? d - Ag : 0;
	return a.insert("rect", ":first-child"), a.attr("transform", `translate(${-u / 2}, ${-f / 2})`), {
		shapeSvg: i,
		bbox: a.node().getBBox(),
		halfPadding: (t.padding ?? 0) / 2,
		label: a
	};
}, "c4LabelHelper"), Ng = /* @__PURE__ */ r((e, t) => {
	let { x: n, y: i, width: a, height: o } = e;
	return a >= t ? e : "left" in e ? {
		x: n,
		y: i,
		width: t,
		height: o,
		top: i,
		left: n,
		bottom: i + o,
		right: n + t,
		toJSON: /* @__PURE__ */ r(() => ({}), "toJSON")
	} : {
		x: n - (t - a) / 2,
		y: i,
		width: t,
		height: o
	};
}, "withMinWidth"), Y = /* @__PURE__ */ r(async (e, t, n, { ignoreMinWidth: r = !1 } = {}) => {
	if (t.stereotype !== void 0) return Mg(e, t, n);
	let i, a = t.useHtmlLabels || An(V()?.htmlLabels);
	i = n || "node default";
	let o = e.insert("g").attr("class", i).attr("id", t.domId || t.id), s = o.insert("g").attr("class", "label").attr("style", Yf(t.labelStyle)), c;
	c = t.label === void 0 ? "" : typeof t.label == "string" ? t.label : t.label[0];
	let l = !!t.icon || !!t.img, u = t.labelType === "markdown", d = c && !t.width && !r ? t.minWidth ?? 0 : 0, f = await ih(s, sr(qf(c), V()), {
		useHtmlLabels: a,
		width: t.width || t.wrappingWidth || V().flowchart?.wrappingWidth,
		minWidth: d,
		classes: u ? "markdown-node-label" : "",
		style: t.labelStyle,
		addSvgBackground: l,
		markdown: u
	}, V()), p = (t?.padding ?? 0) / 2, m;
	if (a) {
		let e = f.children[0], t = H(f);
		await Og(e), m = await Hm.measure(() => e.getBoundingClientRect()), m = Ng(m, d), t.attr("width", m.width), t.attr("height", m.height);
	} else m = await Hm.measure(() => f.getBBox()), m = Ng(m, d);
	return a ? s.attr("transform", "translate(" + -m.width / 2 + ", " + -m.height / 2 + ")") : s.attr("transform", "translate(0, " + -m.height / 2 + ")"), t.centerLabel && s.attr("transform", "translate(" + -m.width / 2 + ", " + -m.height / 2 + ")"), s.insert("rect", ":first-child"), {
		shapeSvg: o,
		bbox: m,
		halfPadding: p,
		label: s
	};
}, "labelHelper"), Pg = /* @__PURE__ */ r(async (e, t, n) => {
	let r = n.useHtmlLabels ?? $n(V()), i = e.insert("g").attr("class", "label").attr("style", n.labelStyle || ""), a = await ih(i, sr(qf(t), V()), {
		useHtmlLabels: r,
		width: n.width || V()?.flowchart?.wrappingWidth,
		style: n.labelStyle,
		addSvgBackground: !!n.icon || !!n.img
	}), o = n.padding / 2, s;
	if ($n(V())) {
		let e = a.children[0], t = H(a);
		s = await Hm.measure(() => e.getBoundingClientRect()), t.attr("width", s.width), t.attr("height", s.height);
	} else s = await Hm.measure(() => a.getBBox());
	return r ? i.attr("transform", "translate(" + -s.width / 2 + ", " + -s.height / 2 + ")") : i.attr("transform", "translate(0, " + -s.height / 2 + ")"), n.centerLabel && i.attr("transform", "translate(" + -s.width / 2 + ", " + -s.height / 2 + ")"), i.insert("rect", ":first-child"), {
		shapeSvg: e,
		bbox: s,
		halfPadding: o,
		label: i
	};
}, "insertLabel"), X = /* @__PURE__ */ r((e, t, n) => {
	if (n) {
		e.width = n.width, e.height = n.height;
		return;
	}
	let r = t.node().getBBox();
	e.width = r.width, e.height = r.height;
}, "updateNodeBounds"), Z = /* @__PURE__ */ r((e, t) => (e.look === "handDrawn" ? "rough-node" : "node") + " " + e.cssClasses + " " + (t || ""), "getNodeClasses");
function Q(e) {
	let t = e.map((e, t) => `${t === 0 ? "M" : "L"}${e.x},${e.y}`);
	return t.push("Z"), t.join(" ");
}
r(Q, "createPathFromPoints");
function Fg(e, t, n, r, i, a) {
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
r(Fg, "generateFullSineWavePoints");
function Ig(e, t, n, r, i, a) {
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
r(Ig, "generateCirclePoints");
function Lg(e) {
	let t = Array.from(e.childNodes).filter((e) => e.tagName === "path"), n = document.createElementNS("http://www.w3.org/2000/svg", "path"), i = t.map((e) => e.getAttribute("d")).filter((e) => e !== null).join(" ");
	n.setAttribute("d", i);
	let a = t.find((e) => e.getAttribute("fill") !== "none"), o = t.find((e) => e.getAttribute("stroke") !== "none"), s = /* @__PURE__ */ r((e, t) => e?.getAttribute(t) ?? void 0, "getAttr");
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
r(Lg, "mergePaths");
var Rg = /* @__PURE__ */ r((e, t) => {
	var n = e.x, r = e.y, i = t.x - n, a = t.y - r, o = e.width / 2, s = e.height / 2, c, l;
	return Math.abs(a) * o > Math.abs(i) * s ? (a < 0 && (s = -s), c = a === 0 ? 0 : s * i / a, l = s) : (i < 0 && (o = -o), c = o, l = i === 0 ? 0 : o * a / i), {
		x: n + c,
		y: r + l
	};
}, "intersectRect");
function zg(e, t) {
	return e.intersect(t);
}
r(zg, "intersectNode");
var Bg = zg;
function Vg(e, t, n, r) {
	var i = e.x, a = e.y, o = i - r.x, s = a - r.y, c = Math.sqrt(t * t * s * s + n * n * o * o), l = Math.abs(t * n * o / c);
	r.x < i && (l = -l);
	var u = Math.abs(t * n * s / c);
	return r.y < a && (u = -u), {
		x: i + l,
		y: a + u
	};
}
r(Vg, "intersectEllipse");
var Hg = Vg;
function Ug(e, t, n) {
	return Hg(e, t, t, n);
}
r(Ug, "intersectCircle");
var Wg = Ug;
function Gg(e, t, n, r) {
	{
		let i = t.y - e.y, a = e.x - t.x, o = t.x * e.y - e.x * t.y, s = i * n.x + a * n.y + o, c = i * r.x + a * r.y + o, l = 1e-6;
		if (s !== 0 && c !== 0 && Kg(s, c)) return;
		let u = r.y - n.y, d = n.x - r.x, f = r.x * n.y - n.x * r.y, p = u * e.x + d * e.y + f, m = u * t.x + d * t.y + f;
		if (Math.abs(p) < l && Math.abs(m) < l && Kg(p, m)) return;
		let h = i * d - u * a;
		return h === 0 ? void 0 : {
			x: (a * f - d * o) / h,
			y: (u * o - i * f) / h
		};
	}
}
r(Gg, "intersectLine");
function Kg(e, t) {
	return e * t > 0;
}
r(Kg, "sameSign");
var qg = Gg;
function Jg(e, t, n) {
	let r = e.x, i = e.y, a = [], o = 1e400, s = 1e400;
	typeof t.forEach == "function" ? t.forEach(function(e) {
		o = Math.min(o, e.x), s = Math.min(s, e.y);
	}) : (o = Math.min(o, t.x), s = Math.min(s, t.y));
	let c = r - e.width / 2 - o, l = i - e.height / 2 - s;
	for (let r = 0; r < t.length; r++) {
		let i = t[r], o = t[r < t.length - 1 ? r + 1 : 0], s = qg(e, n, {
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
r(Jg, "intersectPolygon");
var $ = {
	node: Bg,
	circle: Wg,
	ellipse: Hg,
	polygon: Jg,
	rect: Rg
}, Yg = /* @__PURE__ */ r((e, t, n, r, i) => [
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
].join(" "), "createRoundedRectPathD"), Xg = /* @__PURE__ */ r(async (e, t, n, r = !1, i = !1) => {
	let a = t || "";
	typeof a == "object" && (a = a[0]);
	let o = V(), s = $n(o);
	return await ih(e, a, {
		style: n,
		isTitle: r,
		useHtmlLabels: s,
		markdown: !1,
		isNode: i,
		width: 1e400
	}, o);
}, "createLabel");
function Zg(e, t) {
	let { labelStyles: n } = G(t);
	t.labelStyle = n;
	let r = Z(t), i = r;
	r || (i = "anchor");
	let a = e.insert("g").attr("class", i).attr("id", t.domId || t.id), { cssStyles: o } = t, s = J.svg(a), l = K(t, {
		fill: "black",
		stroke: "none",
		fillStyle: "solid"
	});
	t.look !== "handDrawn" && (l.roughness = 0);
	let u = s.circle(0, 0, 2, l), d = a.insert(() => u, ":first-child");
	return d.attr("class", "anchor").attr("style", Yf(o)), X(t, d), t.intersect = function(e) {
		return c.info("Circle intersect", t, 1, e), $.circle(t, 1, e);
	}, a;
}
r(Zg, "anchor");
function Qg(e, t, n, r, i, a, o) {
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
r(Qg, "generateArcPoints");
function $g(e, t, n) {
	let [r, i] = [t, n].sort((e, t) => t - e);
	return i * (1 - Math.sqrt(1 - (e / r / 2) ** 2));
}
r($g, "calculateArcSagitta");
async function e_(e, t) {
	let { labelStyles: n, nodeStyles: i } = G(t);
	t.labelStyle = n;
	let a = t.padding ?? 0, o = t.look === "neo" ? 16 : a, s = t.look === "neo" ? 12 : a, c = /* @__PURE__ */ r((e) => e + s, "calcTotalHeight"), l = /* @__PURE__ */ r((e) => {
		let t = e / 2;
		return [t / (2.5 + e / 50), t];
	}, "calcEllipseRadius"), { shapeSvg: u, bbox: d } = await Y(e, t, Z(t)), f = c(t?.height ? t?.height : d.height), [p, m] = l(f), h = $g(f, p, m), g = (t?.width ? t?.width : d.width) + o * 2 + h - h, _ = f, { cssStyles: v } = t, y = [
		{
			x: g / 2,
			y: -_ / 2
		},
		{
			x: -g / 2,
			y: -_ / 2
		},
		...Qg(-g / 2, -_ / 2, -g / 2, _ / 2, p, m, !1),
		{
			x: g / 2,
			y: _ / 2
		},
		...Qg(g / 2, _ / 2, g / 2, -_ / 2, p, m, !0)
	], b = J.svg(u), x = K(t, {});
	t.look !== "handDrawn" && (x.roughness = 0, x.fillStyle = "solid");
	let S = Q(y), C = b.path(S, x), w = u.insert(() => C, ":first-child");
	return w.attr("class", "basic label-container outer-path"), v && t.look !== "handDrawn" && w.selectAll("path").attr("style", v), i && t.look !== "handDrawn" && w.selectAll("path").attr("style", i), w.attr("transform", `translate(${p / 2}, 0)`), X(t, w), t.intersect = function(e) {
		return $.polygon(t, y, e);
	}, u;
}
r(e_, "bowTieRect");
async function t_(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: i, nodeStyles: a } = G(t);
	t.labelStyle = i;
	let { shapeSvg: o, bbox: s, label: c } = await Y(e, t, Z(t)), l = n?.nodeBorder ?? n?.lineColor ?? "currentColor", u = t.padding ?? 12, d = Math.max(s.width + u * 2, t.width ?? 0, 80), f = Math.max(Math.min(d * .08, 12), 5), p = Math.max(s.height + u * 2 + f, t.height ?? 0), m = -p / 2 + f, h = p / 2, g = d * .72, _ = [
		`M${-d / 2},${m}`,
		`L${-g / 2},${h}`,
		`A${g / 2},${f} 0 0 0 ${g / 2},${h}`,
		`L${d / 2},${m}`,
		`A${d / 2},${f} 0 0 0 ${-d / 2},${m}`,
		"Z"
	].join(" "), { cssStyles: v } = t, y = o.insert("g", ":first-child").attr("class", "basic label-container");
	if (t.look === "handDrawn") {
		let e = J.svg(o).path(_, K(t, {}));
		y.node()?.appendChild(e), v && y.attr("style", v);
	} else y.append("path").attr("d", _).attr("style", a);
	y.append("ellipse").attr("cx", 0).attr("cy", m).attr("rx", d / 2).attr("ry", f).attr("style", `fill:none;stroke:${l};stroke-width:1px`), X(t, y);
	let b = m + (h - m) / 2;
	c.attr("transform", `translate(${-(s.width / 2) - (s.x - (s.left ?? 0))}, ${b - s.height / 2 - (s.y - (s.top ?? 0))})`);
	let x = /* @__PURE__ */ r((e, t, n) => Array.from({ length: 13 }, (r, i) => {
		let a = Math.PI - i * Math.PI / 12;
		return {
			x: e * Math.cos(a),
			y: t + n * f * Math.sin(a)
		};
	}), "arc"), S = [...x(d / 2, m, -1), ...x(g / 2, h, 1).reverse()];
	return t.intersect = function(e) {
		return $.polygon(t, S, e);
	}, o;
}
r(t_, "bucket");
var n_ = 20, r_ = 8, i_ = 80, a_ = 8;
function o_(e) {
	let { themeVariables: t } = V(), n = t.clusterBkg, r = t.clusterBorder;
	return e === "flow" ? {
		rx: 10,
		fill: "none",
		stroke: t.flowContainerStroke || t.secondaryBorderColor,
		strokeWidth: .75,
		cssClass: "flow-collapsed"
	} : {
		rx: a_,
		fill: n,
		stroke: r,
		cssClass: "collapsed-group"
	};
}
r(o_, "getCollapsedStyle");
async function s_(e, t) {
	let n = o_(t.metadata?.containerType), { fill: r, stroke: i } = n, { nodeStyles: a } = G(t), { shapeSvg: o, bbox: s } = await Y(e, t, Z(t)), { theme: c, themeVariables: l } = V();
	xh(o, t.colorIndex, c, l.borderColorArray);
	let u = t.padding ?? 8, d = s.height, f = Math.max(s.width + u * 2, i_, t?.width ?? 0), p = Math.max(d + r_ + n_ + u * 2, t?.height ?? 0), m = -f / 2, h = -p / 2, g = -(r_ + n_) / 2, _ = o.select(".label");
	_ && (t.useHtmlLabels ?? $n(V()) ? _.attr("transform", `translate(${-s.width / 2}, ${-s.height / 2 + g})`) : _.attr("transform", `translate(0, ${-s.height / 2 + g})`));
	let v;
	if (t.look === "handDrawn") {
		let e = J.svg(o), a = K(t, {
			fill: r,
			stroke: i,
			...n.strokeWidth === void 0 ? {} : { strokeWidth: n.strokeWidth },
			...r === "none" ? { fillWeight: 0 } : { fillStyle: "solid" }
		}), s = e.path(Yg(m, h, f, p, n.rx), a);
		v = o.insert(() => s, ":first-child"), v.attr("class", "basic label-container " + n.cssClass).attr("style", Yf(t.cssStyles));
	} else v = o.insert("rect", ":first-child"), v.attr("class", "basic label-container " + n.cssClass).attr("style", a).attr("rx", n.rx).attr("ry", n.rx).attr("x", m).attr("y", h).attr("width", f).attr("height", p).attr("fill", r).attr("stroke", i), n.strokeWidth !== void 0 && v.attr("stroke-width", n.strokeWidth + "px");
	let y = h + u + d + r_;
	o.append("line").attr("class", "collapsed-separator").attr("x1", m + 8).attr("y1", y).attr("x2", m + f - 8).attr("y2", y).attr("stroke", i).attr("stroke-dasharray", "3, 3");
	let b = y + n_ / 2;
	for (let e = -1; e <= 1; e++) o.append("circle").attr("class", "collapsed-indicator").attr("cx", e * 10).attr("cy", b).attr("r", 2.5).attr("fill", i);
	return X(t, v), t.calcIntersect = function(e, t) {
		return $.rect(e, t);
	}, t.intersect = function(e) {
		return $.rect(t, e);
	}, o;
}
r(s_, "collapsedGroup");
function c_(e, t, n, r) {
	return e.insert("polygon", ":first-child").attr("points", r.map(function(e) {
		return e.x + "," + e.y;
	}).join(" ")).attr("class", "label-container").attr("transform", "translate(" + -t / 2 + "," + n / 2 + ")");
}
r(c_, "insertPolygonShape");
var l_ = [
	"right",
	"left",
	"up",
	"down"
], u_ = "point", d_ = /* @__PURE__ */ r((e) => {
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
}, "expandAndDeduplicateDirections"), f_ = /* @__PURE__ */ r((e) => l_.filter((t) => e.has(t)).join("|") || u_, "getDirectionKey"), p_ = {
	"right|left|up|down": /* @__PURE__ */ r(({ height: e, midpoint: t, padding: n, width: r }) => [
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
	"right|left|up": /* @__PURE__ */ r(({ height: e, midpoint: t, width: n }) => [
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
	"right|left|down": /* @__PURE__ */ r(({ height: e, midpoint: t, width: n }) => [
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
	"right|up|down": /* @__PURE__ */ r(({ height: e, midpoint: t, width: n }) => [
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
	"left|up|down": /* @__PURE__ */ r(({ height: e, midpoint: t, width: n }) => [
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
	"right|left": /* @__PURE__ */ r(({ height: e, midpoint: t, padding: n, width: r }) => [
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
	"up|down": /* @__PURE__ */ r(({ height: e, midpoint: t, padding: n, width: r }) => [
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
	"right|up": /* @__PURE__ */ r(({ height: e, midpoint: t, width: n }) => [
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
	"right|down": /* @__PURE__ */ r(({ height: e, width: t }) => [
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
	"left|up": /* @__PURE__ */ r(({ height: e, midpoint: t, width: n }) => [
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
	"left|down": /* @__PURE__ */ r(({ height: e, width: t }) => [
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
	right: /* @__PURE__ */ r(({ height: e, midpoint: t, padding: n, width: r }) => [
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
	left: /* @__PURE__ */ r(({ height: e, midpoint: t, padding: n, width: r }) => [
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
	up: /* @__PURE__ */ r(({ height: e, midpoint: t, padding: n, width: r }) => [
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
	down: /* @__PURE__ */ r(({ height: e, midpoint: t, padding: n, width: r }) => [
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
	[u_]: () => [{
		x: 0,
		y: 0
	}]
}, m_ = /* @__PURE__ */ r((e, t, n, r) => {
	let i = d_(e), a = (n.padding ?? 0) / 2, o = t.height + 4 * a, s = o / 2, c = r ?? t.width + 2 * s + 2 * a;
	return (p_[f_(i)] ?? p_[u_])({
		height: o,
		midpoint: s,
		padding: a,
		width: c
	});
}, "getArrowPoints");
async function h_(e, t) {
	let n = t, { shapeSvg: r, bbox: i } = await Y(e, n, Z(n)), a = n.padding ?? 0, o = i.height + 2 * a, s = o / 2, c = i.width + 2 * s + a, l = n.width ?? 0, u = n.positioned && (n.widthInColumns ?? 1) > 1 && l > c ? l : c, d = m_(n.directions ?? [], i, n, u), f = c_(r, u, o, d);
	return f.attr("style", n.style ?? null), X(n, f), n.intersect = function(e) {
		return $.polygon(n, d, e);
	}, r;
}
r(h_, "block_arrow");
async function g_(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = G(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, label: s } = await Y(e, t, Z(t)), c = n?.nodeBorder ?? n?.lineColor ?? "currentColor", l = t.padding ?? 12, u = Math.max(o.width + l * 2, t.width ?? 0, 90), d = Math.max(o.height + l * 2 + 18, t.height ?? 0), f = -d / 2, { cssStyles: p } = t, m = a.insert("g", ":first-child").attr("class", "basic label-container");
	if (t.look === "handDrawn") {
		let e = J.svg(a).path(Yg(-u / 2, f, u, d, 12), K(t, {}));
		m.node()?.appendChild(e), p && m.attr("style", p);
	} else m.append("rect").attr("x", -u / 2).attr("y", f).attr("width", u).attr("height", d).attr("rx", 12).attr("ry", 12).attr("style", i);
	m.append("line").attr("x1", -u / 2).attr("y1", f + 18).attr("x2", u / 2).attr("y2", f + 18).attr("style", `stroke:${c};stroke-width:1px`);
	for (let e = 0; e < 3; e++) m.append("circle").attr("cx", -u / 2 + 12 + e * 9).attr("cy", f + 9).attr("r", 2.5).attr("style", `fill:${c};stroke:none`);
	m.append("rect").attr("class", "browser-address-bar").attr("x", -u / 2 + 44).attr("y", f + 4).attr("width", Math.max(u - 56, 10)).attr("height", 10).attr("rx", 3).attr("ry", 3).attr("style", `fill:none;stroke:${c};stroke-width:1px;opacity:0.6`), X(t, m);
	let h = f + 18 + (d - 18) / 2;
	return s.attr("transform", `translate(${-(o.width / 2) - (o.x - (o.left ?? 0))}, ${h - o.height / 2 - (o.y - (o.top ?? 0))})`), t.intersect = function(e) {
		return $.rect(t, e);
	}, a;
}
r(g_, "browser");
var __ = 12;
async function v_(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 28 : i, o = t.look === "neo" ? 24 : i, { shapeSvg: s, bbox: c } = await Y(e, t, Z(t)), l = (t?.width ?? c.width) + (t.look === "neo" ? a * 2 : a + __), u = (t?.height ?? c.height) + (t.look === "neo" ? o * 2 : o), d = l, f = -u, p = [
		{
			x: 0 + __,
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
			y: f + __
		},
		{
			x: 0 + __,
			y: f
		}
	], m, { cssStyles: h } = t;
	if (t.look === "handDrawn") {
		let e = J.svg(s), n = K(t, {}), r = Q(p), i = e.path(r, n);
		m = s.insert(() => i, ":first-child").attr("transform", `translate(${-l / 2}, ${u / 2})`), h && m.attr("style", h);
	} else m = c_(s, l, u, p);
	return r && m.attr("style", r), X(t, m), t.intersect = function(e) {
		return $.polygon(t, p, e);
	}, s;
}
r(v_, "card");
function y_(e, t) {
	let { nodeStyles: n } = G(t);
	t.label = "";
	let r = e.insert("g").attr("class", Z(t)).attr("id", t.domId ?? t.id), { cssStyles: i } = t, a = Math.max(28, t.width ?? 0), o = [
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
	], s = J.svg(r), c = K(t, {});
	t.look !== "handDrawn" && (c.roughness = 0, c.fillStyle = "solid");
	let l = Q(o), u = s.path(l, c), d = r.insert(() => u, ":first-child");
	return i && t.look !== "handDrawn" && d.selectAll("path").attr("style", i), n && t.look !== "handDrawn" && d.selectAll("path").attr("style", n), t.width = 28, t.height = 28, t.intersect = function(e) {
		return $.polygon(t, o, e);
	}, r;
}
r(y_, "choice");
async function b_(e, t, n) {
	let { labelStyles: r, nodeStyles: i } = G(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, halfPadding: s } = await Y(e, t, Z(t), { ignoreMinWidth: !0 }), l = n?.padding ?? s, u = Math.sqrt(o.width ** 2 + o.height ** 2) / 2, d = t.look === "neo" ? u + 16 : u + l, f, { cssStyles: p } = t;
	if (t.look === "handDrawn") {
		let e = J.svg(a), n = K(t, {}), r = e.circle(0, 0, d * 2, n);
		f = a.insert(() => r, ":first-child"), f.attr("class", "basic label-container").attr("style", Yf(p));
	} else f = a.insert("circle", ":first-child").attr("class", "basic label-container").attr("style", i).attr("r", d).attr("cx", 0).attr("cy", 0);
	return X(t, f), t.calcIntersect = function(e, t) {
		let n = e.width / 2;
		return $.circle(e, n, t);
	}, t.intersect = function(e) {
		return c.info("Circle intersect", t, d, e), $.circle(t, d, e);
	}, a;
}
r(b_, "circle");
async function x_(e, t) {
	let n = t, { shapeSvg: r, bbox: i, halfPadding: a } = await Y(e, n, [
		"node",
		n.cssClasses,
		n.class
	].filter(Boolean).join(" ")), o = r.insert("rect", ":first-child"), s = n.padding ?? 0, c = n.positioned ? n.width ?? 0 : i.width + s, l = n.positioned ? n.height ?? 0 : i.height + s, u = n.positioned ? -c / 2 : -i.width / 2 - a, d = n.positioned ? -l / 2 : -i.height / 2 - a;
	return o.attr("class", "basic cluster composite label-container").attr("style", n.style ?? null).attr("rx", n.rx ?? null).attr("ry", n.ry ?? null).attr("x", u).attr("y", d).attr("width", c).attr("height", l), X(n, o), n.intersect = function(e) {
		return $.rect(n, e);
	}, r;
}
r(x_, "composite");
async function S_(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = G(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, label: s } = await Y(e, t, Z(t)), c = n?.nodeBorder ?? n?.lineColor ?? "currentColor", l = t.padding ?? 12, u = Math.max(o.width + l * 2, t.width ?? 0, 90), d = Math.max(o.height + l * 2 + 20, t.height ?? 0), f = -d / 2, { cssStyles: p } = t, m = a.insert("g", ":first-child").attr("class", "basic label-container");
	if (t.look === "handDrawn") {
		let e = J.svg(a).path(Yg(-u / 2, f, u, d, 12), K(t, {}));
		m.node()?.appendChild(e), p && m.attr("style", p);
	} else m.append("rect").attr("x", -u / 2).attr("y", f).attr("width", u).attr("height", d).attr("rx", 12).attr("ry", 12).attr("style", i);
	m.append("text").attr("x", -u / 2 + 12).attr("y", f + 16).attr("class", "console-glyph").attr("style", `font-family:monospace;font-weight:bold;font-size:14px;fill:${c}`).text(">_"), X(t, m);
	let h = f + 20 + (d - 20) / 2;
	return s.attr("transform", `translate(${-(o.width / 2) - (o.x - (o.left ?? 0))}, ${h - o.height / 2 - (o.y - (o.top ?? 0))})`), t.intersect = function(e) {
		return $.rect(t, e);
	}, a;
}
r(S_, "consoleWindow");
function C_(e) {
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
r(C_, "createLine");
function w_(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n, t.label = "";
	let i = e.insert("g").attr("class", Z(t)).attr("id", t.domId ?? t.id), a = Math.max(30, t?.width ?? 0), { cssStyles: o } = t, s = J.svg(i), l = K(t, {});
	t.look !== "handDrawn" && (l.roughness = 0, l.fillStyle = "solid");
	let u = s.circle(0, 0, a * 2, l), d = C_(a), f = s.path(d, l), p = i.insert(() => u, ":first-child");
	return p.insert(() => f), p.attr("class", "outer-path"), o && t.look !== "handDrawn" && p.selectAll("path").attr("style", o), r && t.look !== "handDrawn" && p.selectAll("path").attr("style", r), X(t, p), t.intersect = function(e) {
		return c.info("crossedCircle intersect", t, {
			radius: a,
			point: e
		}), $.circle(t, a, e);
	}, i;
}
r(w_, "crossedCircle");
function T_(e, t, n, r = 100, i = 0, a = 180) {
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
r(T_, "generateCirclePoints");
async function E_(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await Y(e, t, Z(t)), s = t.look === "neo" ? 18 : t.padding ?? 0, c = t.look === "neo" ? 12 : t.padding ?? 0, l = a.width + s, u = a.height + c, d = Math.max(5, u * .1), { cssStyles: f } = t, p = [
		...T_(l / 2, -u / 2, d, 30, -90, 0),
		{
			x: -l / 2 - d,
			y: d
		},
		...T_(l / 2 + d * 2, -d, d, 20, -180, -270),
		...T_(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: -l / 2 - d,
			y: -u / 2
		},
		...T_(l / 2, u / 2, d, 20, 0, 90)
	], m = [
		{
			x: l / 2,
			y: -u / 2 - d
		},
		{
			x: -l / 2,
			y: -u / 2 - d
		},
		...T_(l / 2, -u / 2, d, 20, -90, 0),
		{
			x: -l / 2 - d,
			y: -d
		},
		...T_(l / 2 + l * .1, -d, d, 20, -180, -270),
		...T_(l / 2 + l * .1, d, d, 20, -90, -180),
		{
			x: -l / 2 - d,
			y: u / 2
		},
		...T_(l / 2, u / 2, d, 20, 0, 90),
		{
			x: -l / 2,
			y: u / 2 + d
		},
		{
			x: l / 2,
			y: u / 2 + d
		}
	], h = J.svg(i), g = K(t, { fill: "none" });
	t.look !== "handDrawn" && (g.roughness = 0, g.fillStyle = "solid");
	let _ = Q(p).replace("Z", ""), v = h.path(_, g), y = Q(m), b = h.path(y, { ...g }), x = i.insert("g", ":first-child");
	return x.insert(() => b, ":first-child").attr("stroke-opacity", 0), x.insert(() => v, ":first-child"), x.attr("class", "text"), f && t.look !== "handDrawn" && x.selectAll("path").attr("style", f), r && t.look !== "handDrawn" && x.selectAll("path").attr("style", r), x.attr("transform", `translate(${d}, 0)`), o.attr("transform", `translate(${-l / 2 + d - (a.x - (a.left ?? 0))},${-u / 2 + (t.padding ?? 0) / 2 - (a.y - (a.top ?? 0))})`), X(t, x), t.intersect = function(e) {
		return $.polygon(t, m, e);
	}, i;
}
r(E_, "curlyBraceLeft");
function D_(e, t, n, r = 100, i = 0, a = 180) {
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
r(D_, "generateCirclePoints");
async function O_(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await Y(e, t, Z(t)), s = t.look === "neo" ? 18 : t.padding ?? 0, c = t.look === "neo" ? 12 : t.padding ?? 0, l = a.width + (t.look === "neo" ? s * 2 : s), u = a.height + (t.look === "neo" ? c * 2 : c), d = Math.max(5, u * .1), { cssStyles: f } = t, p = [
		...D_(l / 2, -u / 2, d, 20, -90, 0),
		{
			x: l / 2 + d,
			y: -d
		},
		...D_(l / 2 + d * 2, -d, d, 20, -180, -270),
		...D_(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: l / 2 + d,
			y: u / 2
		},
		...D_(l / 2, u / 2, d, 20, 0, 90)
	], m = [
		{
			x: -l / 2,
			y: -u / 2 - d
		},
		{
			x: l / 2,
			y: -u / 2 - d
		},
		...D_(l / 2, -u / 2, d, 20, -90, 0),
		{
			x: l / 2 + d,
			y: -d
		},
		...D_(l / 2 + d * 2, -d, d, 20, -180, -270),
		...D_(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: l / 2 + d,
			y: u / 2
		},
		...D_(l / 2, u / 2, d, 20, 0, 90),
		{
			x: l / 2,
			y: u / 2 + d
		},
		{
			x: -l / 2,
			y: u / 2 + d
		}
	], h = J.svg(i), g = K(t, { fill: "none" });
	t.look !== "handDrawn" && (g.roughness = 0, g.fillStyle = "solid");
	let _ = Q(p).replace("Z", ""), v = h.path(_, g), y = Q(m), b = h.path(y, { ...g }), x = i.insert("g", ":first-child");
	return x.insert(() => b, ":first-child").attr("stroke-opacity", 0), x.insert(() => v, ":first-child"), x.attr("class", "text"), f && t.look !== "handDrawn" && x.selectAll("path").attr("style", f), r && t.look !== "handDrawn" && x.selectAll("path").attr("style", r), x.attr("transform", `translate(${-d}, 0)`), o.attr("transform", `translate(${-l / 2 + (t.padding ?? 0) / 2 - (a.x - (a.left ?? 0))},${-u / 2 + (t.padding ?? 0) / 2 - (a.y - (a.top ?? 0))})`), X(t, x), t.intersect = function(e) {
		return $.polygon(t, m, e);
	}, i;
}
r(O_, "curlyBraceRight");
function k_(e, t, n, r = 100, i = 0, a = 180) {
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
r(k_, "generateCirclePoints");
async function A_(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await Y(e, t, Z(t)), s = t.look === "neo" ? 18 : t.padding ?? 0, c = t.look === "neo" ? 12 : t.padding ?? 0, l = a.width + (t.look === "neo" ? s * 2 : s), u = a.height + (t.look === "neo" ? c * 2 : c), d = Math.max(5, u * .1), { cssStyles: f } = t, p = [
		...k_(l / 2, -u / 2, d, 30, -90, 0),
		{
			x: -l / 2 - d,
			y: d
		},
		...k_(l / 2 + d * 2, -d, d, 20, -180, -270),
		...k_(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: -l / 2 - d,
			y: -u / 2
		},
		...k_(l / 2, u / 2, d, 20, 0, 90)
	], m = [
		...k_(-l / 2 + d + d / 2, -u / 2, d, 20, -90, -180),
		{
			x: l / 2 - d / 2,
			y: d
		},
		...k_(-l / 2 - d / 2, -d, d, 20, 0, 90),
		...k_(-l / 2 - d / 2, d, d, 20, -90, 0),
		{
			x: l / 2 - d / 2,
			y: -d
		},
		...k_(-l / 2 + d + d / 2, u / 2, d, 30, -180, -270)
	], h = [
		{
			x: l / 2,
			y: -u / 2 - d
		},
		{
			x: -l / 2,
			y: -u / 2 - d
		},
		...k_(l / 2, -u / 2, d, 20, -90, 0),
		{
			x: -l / 2 - d,
			y: -d
		},
		...k_(l / 2 + d * 2, -d, d, 20, -180, -270),
		...k_(l / 2 + d * 2, d, d, 20, -90, -180),
		{
			x: -l / 2 - d,
			y: u / 2
		},
		...k_(l / 2, u / 2, d, 20, 0, 90),
		{
			x: -l / 2,
			y: u / 2 + d
		},
		{
			x: l / 2 - d - d / 2,
			y: u / 2 + d
		},
		...k_(-l / 2 + d + d / 2, -u / 2, d, 20, -90, -180),
		{
			x: l / 2 - d / 2,
			y: d
		},
		...k_(-l / 2 - d / 2, -d, d, 20, 0, 90),
		...k_(-l / 2 - d / 2, d, d, 20, -90, 0),
		{
			x: l / 2 - d / 2,
			y: -d
		},
		...k_(-l / 2 + d + d / 2, u / 2, d, 30, -180, -270)
	], g = J.svg(i), _ = K(t, { fill: "none" });
	t.look !== "handDrawn" && (_.roughness = 0, _.fillStyle = "solid");
	let v = Q(p).replace("Z", ""), y = g.path(v, _), b = Q(m).replace("Z", ""), x = g.path(b, _), S = Q(h), C = g.path(S, { ..._ }), w = i.insert("g", ":first-child");
	return w.insert(() => C, ":first-child").attr("stroke-opacity", 0), w.insert(() => y, ":first-child"), w.insert(() => x, ":first-child"), w.attr("class", "text"), f && t.look !== "handDrawn" && w.selectAll("path").attr("style", f), r && t.look !== "handDrawn" && w.selectAll("path").attr("style", r), w.attr("transform", `translate(${d - d / 4}, 0)`), o.attr("transform", `translate(${-l / 2 + (t.padding ?? 0) / 2 - (a.x - (a.left ?? 0))},${-u / 2 + (t.padding ?? 0) / 2 - (a.y - (a.top ?? 0))})`), X(t, w), t.intersect = function(e) {
		return $.polygon(t, h, e);
	}, i;
}
r(A_, "curlyBraces");
async function j_(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i, { shapeSvg: s, bbox: c } = await Y(e, t, Z(t)), l = Math.max(5, c.height + o * 2, t?.height ?? 0), u = l / 2, d = u - Math.sqrt(Math.max(0, u ** 2 - (c.height / 2) ** 2)), f = Math.max(l / 4, d), p = Math.max(20, c.width + a * 2 + f * 2, (c.width + a * 2) * 1.25, t?.width ?? 0), { cssStyles: m } = t, h = J.svg(s), g = K(t, {});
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
		...Ig(-y, -v / 2, u, 50, 270, 90)
	], S = Q(x), C = h.path(S, g), w = s.insert(() => C, ":first-child");
	return w.attr("class", "basic label-container outer-path"), m && t.look !== "handDrawn" && w.selectChildren("path").attr("style", m), r && t.look !== "handDrawn" && w.selectChildren("path").attr("style", r), w.attr("transform", `translate(${-p / 2}, ${-l / 2})`), X(t, w), t.intersect = function(e) {
		return $.polygon(t, x, e);
	}, s;
}
r(j_, "curvedTrapezoid");
async function M_(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await Y(e, t, Z(t)), s = t.padding ?? 20, c = Math.max(a.width + s * 2, t.width ?? 0, 100), l = Math.min(Math.max(c * .23, 16), 56), u = l * .27, d = Math.max(a.height + s * 2, t.height ? t.height - (2 * l - u) : 0), f = Math.min(c * .177, d * .45), p = d + 2 * l - u, m = -p / 2, h = m + 2 * l - u, g = i.insert("g", ":first-child").attr("class", "basic label-container"), { cssStyles: _ } = t;
	if (t.look === "handDrawn") {
		let e = J.svg(i), n = K(t, {}), r = e.path(Yg(-c / 2, h, c, d, f), n), a = e.circle(0, m + l, l * 2, n);
		g.insert(() => a, ":first-child"), g.insert(() => r, ":first-child"), _ && g.attr("style", _);
	} else g.append("rect").attr("x", -c / 2).attr("y", h).attr("width", c).attr("height", d).attr("rx", f).attr("ry", f).attr("style", r), g.append("circle").attr("cx", 0).attr("cy", m + l).attr("r", l).attr("style", r);
	X(t, g);
	let v = h + d / 2;
	o.attr("transform", `translate(${-(a.width / 2) - (a.x - (a.left ?? 0))}, ${v - a.height / 2 - (a.y - (a.top ?? 0))})`);
	let y = m + l, b = Math.asin(Math.min(1, (h - y) / l)) * 180 / Math.PI, x = [
		...Ig(0, -y, l, 24, 180 + b, -b),
		...Ig(-(-c / 2 + f), -(h + f), f, 12, 90, 0),
		...Ig(-(-c / 2 + f), -(p / 2 - f), f, 12, 360, 270),
		...Ig(-(c / 2 - f), -(p / 2 - f), f, 12, 270, 180),
		...Ig(-(c / 2 - f), -(h + f), f, 12, 180, 90)
	];
	return t.intersect = function(e) {
		return $.polygon(t, x, e);
	}, i;
}
r(M_, "person");
var N_ = /* @__PURE__ */ r((e, t, n, r, i, a) => [
	`M${e},${t + a}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`a${i},${a} 0,0,0 ${-n},0`,
	`l0,${r}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`l0,${-r}`
].join(" "), "createCylinderPathD"), P_ = /* @__PURE__ */ r((e, t, n, r, i, a) => [
	`M${e},${t + a}`,
	`M${e + n},${t + a}`,
	`a${i},${a} 0,0,0 ${-n},0`,
	`l0,${r}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`l0,${-r}`
].join(" "), "createOuterCylinderPathD"), F_ = /* @__PURE__ */ r((e, t, n, r, i, a) => [`M${e - n / 2},${-r / 2}`, `a${i},${a} 0,0,0 ${n},0`].join(" "), "createInnerCylinderPathD"), I_ = 8, L_ = 8;
async function R_(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 24 : i, o = t.look === "neo" ? 24 : i, s = t.width ?? 0;
	if (t.width && (t.width -= o, t.width < L_ && (t.width = L_)), t.height) {
		let e = s / 2 / (2.5 + s / 50);
		t.height = t.height - a - e * 3, t.height < I_ && (t.height = I_);
	}
	let { shapeSvg: c, bbox: l, label: u } = await Y(e, t, Z(t)), d = Math.max(t.width ?? 0, l.width) + o, f = d / 2, p = f / (2.5 + d / 50), m = Math.max(t.height ?? 0, l.height) + a + p, h, { cssStyles: g } = t;
	if (t.look === "handDrawn") {
		let e = J.svg(c), n = P_(0, 0, d, m, f, p), r = F_(0, p, d, m, f, p), i = K(t, {}), a = e.path(n, i), o = e.path(r, K(t, { fill: "none" }));
		h = c.insert(() => o, ":first-child"), h = c.insert(() => a, ":first-child"), h.attr("class", "basic label-container"), g && h.attr("style", g);
	} else {
		let e = N_(0, 0, d, m, f, p);
		h = c.insert("path", ":first-child").attr("d", e).attr("class", "basic label-container outer-path").attr("style", Yf(g)).attr("style", r);
	}
	return h.attr("label-offset-y", p), h.attr("transform", `translate(${-d / 2}, ${-(m / 2 + p)})`), X(t, h), u.attr("transform", `translate(${-(l.width / 2) - (l.x - (l.left ?? 0))}, ${-(l.height / 2) + (t.padding ?? 0) / 1.5 - (l.y - (l.top ?? 0))})`), t.intersect = function(e) {
		let n = $.rect(t, e), r = n.x - (t.x ?? 0);
		if (f != 0 && (Math.abs(r) < (t.width ?? 0) / 2 || Math.abs(r) == (t.width ?? 0) / 2 && Math.abs(n.y - (t.y ?? 0)) > (t.height ?? 0) / 2 - p)) {
			let i = p * p * (1 - r * r / (f * f));
			i > 0 && (i = Math.sqrt(i)), i = p - i, e.y - (t.y ?? 0) > 0 && (i = -i), n.y += i;
		}
		return n;
	}, c;
}
r(R_, "cylinder");
async function z_(e, t, n) {
	let { labelStyles: r, nodeStyles: i } = G(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o } = await Y(e, t, Z(t)), s = Math.max(o.width + n.labelPaddingX * 2, t?.width || 0), c = Math.max(o.height + n.labelPaddingY * 2, t?.height || 0), l = -s / 2, u = -c / 2, d, { rx: f, ry: p } = t, { cssStyles: m } = t;
	if (n?.rx && n.ry && (f = n.rx, p = n.ry), t.look === "handDrawn") {
		let e = J.svg(a), n = K(t, {}), r = f || p ? e.path(Yg(l, u, s, c, f || 0), n) : e.rectangle(l, u, s, c, n);
		d = a.insert(() => r, ":first-child"), d.attr("class", "basic label-container").attr("style", Yf(m));
	} else d = a.insert("rect", ":first-child"), d.attr("class", "basic label-container").attr("style", i).attr("rx", Yf(f)).attr("ry", Yf(p)).attr("x", l).attr("y", u).attr("width", s).attr("height", c);
	return X(t, d, t.look === "handDrawn" ? void 0 : {
		width: s,
		height: c
	}), t.calcIntersect = function(e, t) {
		return $.rect(e, t);
	}, t.intersect = function(e) {
		return $.rect(t, e);
	}, a;
}
r(z_, "drawRect");
async function B_(e, t) {
	let { cssClasses: n, labelPaddingX: r, labelPaddingY: i, padding: a, width: o, height: s } = t, c = await z_(e, t, {
		rx: 0,
		ry: 0,
		classes: n ?? "",
		labelPaddingX: r ?? (a ?? 0) * 2,
		labelPaddingY: i ?? a ?? 0
	});
	if (t.look === "handDrawn") {
		let e = J.svg(c), n = K(t, {}), r = c.select(".basic.label-container > path:nth-child(2)"), i = r.node();
		if (!i) return c;
		let a = null;
		if (i instanceof SVGGraphicsElement) a = i.getBBox();
		else return c;
		return c.insert(() => e.line(a.x, a.y, a.x + a.width, a.y, n), ".basic.label-container g.label"), c.insert(() => e.line(a.x, a.y + a.height, a.x + a.width, a.y + a.height, n), ".basic.label-container g.label"), r.remove(), c;
	}
	let l = c.select(".basic.label-container"), u = (Number(l.attr("width")) || o) ?? 0, d = (Number(l.attr("height")) || s) ?? 0;
	return u > 0 && d > 0 && l.attr("stroke-dasharray", `${u} ${d}`), c;
}
r(B_, "datastore");
async function V_(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.look === "neo" ? 16 : t.padding ?? 0, a = t.look === "neo" ? 16 : t.padding ?? 0, { shapeSvg: o, bbox: s, label: c } = await Y(e, t, Z(t)), l = s.width + i, u = s.height + a, d = u * .2, f = -l / 2, p = -u / 2 - d / 2, { cssStyles: m } = t, h = J.svg(o), g = K(t, {});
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
	return y.attr("class", "basic label-container outer-path"), m && t.look !== "handDrawn" && y.selectAll("path").attr("style", m), r && t.look !== "handDrawn" && y.selectAll("path").attr("style", r), c.attr("transform", `translate(${f + (t.padding ?? 0) / 2 - (s.x - (s.left ?? 0))}, ${p + d + (t.padding ?? 0) / 2 - (s.y - (s.top ?? 0))})`), X(t, y), t.intersect = function(e) {
		return $.rect(t, e);
	}, o;
}
r(V_, "dividedRectangle");
async function H_(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t), i = t.look === "neo" ? 12 : 5;
	t.labelStyle = n;
	let a = t.padding ?? 0, o = t.look === "neo" ? 16 : a, { shapeSvg: s, bbox: l } = await Y(e, t, Z(t), { ignoreMinWidth: !0 }), u = Math.sqrt(l.width ** 2 + l.height ** 2) / 2, d = (t?.width ? t?.width / 2 : u) + (o ?? 0), f = d + i, p, { cssStyles: m } = t;
	if (t.look === "handDrawn") {
		let e = J.svg(s), n = K(t, {
			roughness: .2,
			strokeWidth: 2.5
		}), r = K(t, {
			roughness: .2,
			strokeWidth: 1.5
		}), i = e.circle(0, 0, f * 2, n), a = e.circle(0, 0, d * 2, r);
		p = s.insert("g", ":first-child"), p.attr("class", Yf(t.cssClasses)).attr("style", Yf(m)), p.node()?.appendChild(i), p.node()?.appendChild(a);
	} else {
		p = s.insert("g", ":first-child");
		let e = p.insert("circle", ":first-child"), t = p.insert("circle");
		p.attr("class", "basic label-container").attr("style", r), e.attr("class", "outer-circle").attr("style", r).attr("r", f).attr("cx", 0).attr("cy", 0), t.attr("class", "inner-circle").attr("style", r).attr("r", d).attr("cx", 0).attr("cy", 0);
	}
	return X(t, p), t.intersect = function(e) {
		return c.info("DoubleCircle intersect", t, f, e), $.circle(t, f, e);
	}, s;
}
r(H_, "doublecircle");
async function U_(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, halfPadding: o } = await Y(e, t, Z(t)), { theme: s, themeVariables: c } = V();
	xh(i, t.colorIndex, s, c.borderColorArray);
	let l = o ?? 10, u = a.width / 2 + l * 2, d = a.height / 2 + l * 2, f, { cssStyles: p } = t;
	if (t.look === "handDrawn") {
		let e = J.svg(i), n = K(t, {}), r = e.ellipse(0, 0, u * 2, d * 2, n);
		f = i.insert(() => r, ":first-child"), f.attr("class", "basic label-container"), p && f.attr("style", p);
	} else f = i.insert("ellipse", ":first-child").attr("class", "basic label-container").attr("style", r).attr("rx", u).attr("ry", d).attr("cx", 0).attr("cy", 0);
	return t.width = u * 2, t.height = d * 2, X(t, f), t.calcIntersect = function(e, t) {
		let n = e.width / 2, r = e.height / 2;
		return $.ellipse(e, n, r, t);
	}, t.intersect = function(e) {
		return $.ellipse(t, u, d, e);
	}, i;
}
r(U_, "usecaseEllipse");
function W_(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = G(t);
	t.label = "", t.labelStyle = r;
	let a = e.insert("g").attr("class", Z(t)).attr("id", t.domId ?? t.id), { cssStyles: o } = t, s = J.svg(a), { nodeBorder: l } = n, u = K(t, { fillStyle: "solid" });
	t.look !== "handDrawn" && (u.roughness = 0);
	let d = s.circle(0, 0, 14, u), f = a.insert(() => d, ":first-child");
	return f.selectAll("path").attr("style", `fill: ${l} !important;`), o && o.length > 0 && t.look !== "handDrawn" && f.selectAll("path").attr("style", o), i && t.look !== "handDrawn" && f.selectAll("path").attr("style", i), X(t, f), t.intersect = function(e) {
		return c.info("filledCircle intersect", t, {
			radius: 7,
			point: e
		}), $.circle(t, 7, e);
	}, a;
}
r(W_, "filledCircle");
var G_ = 10, K_ = 10;
async function q_(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? i * 2 : i;
	(t.width || t.height) && (t.height = t?.height ?? 0, t.height < G_ && (t.height = G_), t.width = (t?.width ?? 0) - a - a / 2, t.width < K_ && (t.width = K_));
	let { shapeSvg: o, bbox: s, label: l } = await Y(e, t, Z(t)), u = (t?.width ? t?.width : s.width) + (a ?? 0), d = t?.height ? t?.height : u + s.height, f = d, p = [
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
	], { cssStyles: m } = t, h = J.svg(o), g = K(t, {});
	t.look !== "handDrawn" && (g.roughness = 0, g.fillStyle = "solid");
	let _ = Q(p), v = h.path(_, g), y = o.insert(() => v, ":first-child").attr("transform", `translate(${-d / 2}, ${d / 2})`).attr("class", "outer-path");
	return m && t.look !== "handDrawn" && y.selectChildren("path").attr("style", m), r && t.look !== "handDrawn" && y.selectChildren("path").attr("style", r), t.width = u, t.height = d, X(t, y), l.attr("transform", `translate(${-s.width / 2 - (s.x - (s.left ?? 0))}, ${-d / 2 + (t.padding ?? 0) / 2 + (s.y - (s.top ?? 0))})`), t.intersect = function(e) {
		return c.info("Triangle intersect", t, p, e), $.polygon(t, p, e);
	}, o;
}
r(q_, "flippedTriangle");
async function J_(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await Y(e, t, Z(t)), s = t.padding ?? 12, c = Math.max(a.width + s * 2, t.width ?? 0, 90), l = a.height + s * 2, u = Math.max(Math.min(l * .16, 14), 8), d = Math.max(l + u, t.height ?? 0), f = d - u, p = Math.max(c * .38, 28), m = -d / 2, h = [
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
		let e = J.svg(i).path(g, K(t, {}));
		v = i.insert(() => e, ":first-child").attr("class", "basic label-container"), _ && v.attr("style", _);
	} else v = i.insert("path", ":first-child").attr("d", g).attr("class", "basic label-container").attr("style", r);
	t.look === "handDrawn" ? X(t, v) : X(t, v, {
		width: c,
		height: d
	});
	let y = m + u + f / 2;
	return o.attr("transform", `translate(${-(a.width / 2) - (a.x - (a.left ?? 0))}, ${y - a.height / 2 - (a.y - (a.top ?? 0))})`), t.intersect = function(e) {
		return $.polygon(t, h, e);
	}, i;
}
r(J_, "folder");
function Y_(e, t, { dir: n, config: { state: r, themeVariables: i } }) {
	let { nodeStyles: a } = G(t);
	t.label = "";
	let o = e.insert("g").attr("class", Z(t)).attr("id", t.domId ?? t.id), { cssStyles: s } = t, c = Math.max(70, t?.width ?? 0), l = Math.max(10, t?.height ?? 0);
	(n === "LR" || n === "RL") && (c = Math.max(10, t?.width ?? 0), l = Math.max(70, t?.height ?? 0));
	let u = -1 * c / 2, d = -1 * l / 2, f = J.svg(o), p = K(t, {
		stroke: i.lineColor,
		fill: i.lineColor
	});
	t.look !== "handDrawn" && (p.roughness = 0, p.fillStyle = "solid");
	let m = f.rectangle(u, d, c, l, p), h = o.insert(() => m, ":first-child");
	s && t.look !== "handDrawn" && h.selectAll("path").attr("style", s), a && t.look !== "handDrawn" && h.selectAll("path").attr("style", a), X(t, h);
	let g = r?.padding ?? 0;
	return t.width && t.height && (t.width += g / 2 || 0, t.height += g / 2 || 0), t.intersect = function(e) {
		return $.rect(t, e);
	}, o;
}
r(Y_, "forkJoin");
async function X_(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.look === "neo" ? 16 : t.padding ?? 0, a = t.look === "neo" ? 12 : t.padding ?? 0;
	(t.width || t.height) && (t.height = (t?.height ?? 0) - a * 2, t.height < 10 && (t.height = 10), t.width = (t?.width ?? 0) - i * 2, t.width < 15 && (t.width = 15));
	let { shapeSvg: o, bbox: s } = await Y(e, t, Z(t)), l = (t?.height ? t?.height : Math.max(10, s.height)) + a * 2, u = l / 2, d = u - Math.sqrt(Math.max(0, u ** 2 - (s.height / 2) ** 2)), f = (t?.width ? t?.width : Math.max(15, s.width) + d * 2) + i * 2, { cssStyles: p } = t, m = J.svg(o), h = K(t, {});
	t.look !== "handDrawn" && (h.roughness = 0, h.fillStyle = "solid");
	let g = [
		{
			x: -f / 2,
			y: -l / 2
		},
		{
			x: f / 2 - u,
			y: -l / 2
		},
		...Ig(-f / 2 + u, 0, u, 50, 90, 270),
		{
			x: f / 2 - u,
			y: l / 2
		},
		{
			x: -f / 2,
			y: l / 2
		}
	], _ = Q(g), v = m.path(_, h), y = o.insert(() => v, ":first-child");
	return y.attr("class", "basic label-container outer-path"), p && t.look !== "handDrawn" && y.selectChildren("path").attr("style", p), r && t.look !== "handDrawn" && y.selectChildren("path").attr("style", r), X(t, y), t.intersect = function(e) {
		return c.info("Pill intersect", t, {
			radius: u,
			point: e
		}), $.polygon(t, g, e);
	}, o;
}
r(X_, "halfRoundedRectangle");
var Z_ = /* @__PURE__ */ r((e, t, n, r, i) => [
	`M${e + i},${t}`,
	`L${e + n - i},${t}`,
	`L${e + n},${t - r / 2}`,
	`L${e + n - i},${t - r}`,
	`L${e + i},${t - r}`,
	`L${e},${t - r / 2}`,
	"Z"
].join(" "), "createHexagonPathD");
async function Q_(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t), i = t.look === "neo" ? 3.5 : 4;
	t.labelStyle = n;
	let a = t.padding ?? 0, o = t.look === "neo" ? 70 : a, s = t.look === "neo" ? 32 : a;
	if (t.width || t.height) {
		let e = (t.height ?? 0) / i;
		t.width = (t?.width ?? 0) - 2 * e - s, t.height = (t.height ?? 0) - o;
	}
	let { shapeSvg: c, bbox: l } = await Y(e, t, Z(t)), u = (t?.height ? t?.height : l.height) + o, d = u / i, f = (t?.width ? t?.width : l.width) + 2 * d + s, p = [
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
		let e = J.svg(c), n = K(t, {}), r = Z_(0, 0, f, u, d), i = e.path(r, n);
		m = c.insert(() => i, ":first-child").attr("transform", `translate(${-f / 2}, ${u / 2})`), h && m.attr("style", h);
	} else m = c_(c, f, u, p);
	return r && m.attr("style", r), t.width = f, t.height = u, X(t, m), t.intersect = function(e) {
		return $.polygon(t, p, e);
	}, c;
}
r(Q_, "hexagon");
async function $_(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.label = "", t.labelStyle = n;
	let { shapeSvg: i } = await Y(e, t, Z(t)), a = Math.max(30, t?.width ?? 0), o = Math.max(30, t?.height ?? 0), { cssStyles: s } = t, l = J.svg(i), u = K(t, {});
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
	], f = Q(d), p = l.path(f, u), m = i.insert(() => p, ":first-child");
	return m.attr("class", "basic label-container outer-path"), s && t.look !== "handDrawn" && m.selectChildren("path").attr("style", s), r && t.look !== "handDrawn" && m.selectChildren("path").attr("style", r), m.attr("transform", `translate(${-a / 2}, ${-o / 2})`), X(t, m), t.intersect = function(e) {
		return c.info("Pill intersect", t, { points: d }), $.polygon(t, d, e);
	}, i;
}
r($_, "hourglass");
async function e1(e, t, { config: { themeVariables: n, flowchart: r } }) {
	let { labelStyles: i } = G(t);
	t.labelStyle = i;
	let a = t.assetHeight ?? 48, o = t.assetWidth ?? 48, s = Math.max(a, o), l = r?.wrappingWidth;
	t.width = Math.max(s, l ?? 0);
	let { shapeSvg: u, bbox: d, label: f } = await Y(e, t, "icon-shape default"), p = t.pos === "t", m = s, h = s, { nodeBorder: g } = n, { stylesMap: _ } = ch(t), v = -h / 2, y = -m / 2, b = t.label ? 8 : 0, x = J.svg(u), S = K(t, {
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
		e.html(`<g>${await od(t.icon, {
			height: s,
			width: s,
			fallbackPrefix: ""
		})}</g>`);
		let n = e.node().getBBox(), r = n.width, i = n.height, a = n.x, o = n.y;
		e.attr("transform", `translate(${-r / 2 - a},${p ? d.height / 2 + b / 2 - i / 2 - o : -d.height / 2 - b / 2 - i / 2 - o})`), e.attr("style", `color: ${_.get("stroke") ?? g};`);
	}
	return f.attr("transform", `translate(${-d.width / 2 - (d.x - (d.left ?? 0))},${p ? -T / 2 : T / 2 - d.height})`), D.attr("transform", `translate(0,${p ? d.height / 2 + b / 2 : -d.height / 2 - b / 2})`), X(t, O), t.intersect = function(e) {
		if (c.info("iconSquare intersect", t, e), !t.label) return $.rect(t, e);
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
		], $.polygon(t, a, e);
	}, u;
}
r(e1, "icon");
async function t1(e, t, { config: { themeVariables: n, flowchart: r } }) {
	let { labelStyles: i } = G(t);
	t.labelStyle = i;
	let a = t.assetHeight ?? 48, o = t.assetWidth ?? 48, s = Math.max(a, o), l = r?.wrappingWidth;
	t.width = Math.max(s, l ?? 0);
	let { shapeSvg: u, bbox: d, label: f } = await Y(e, t, "icon-shape default"), p = t.label ? 8 : 0, m = t.pos === "t", { nodeBorder: h, mainBkg: g } = n, { stylesMap: _ } = ch(t), v = J.svg(u), y = K(t, {});
	t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid"), y.stroke = _.get("fill") ?? g;
	let b = u.append("g");
	t.icon && b.html(`<g>${await od(t.icon, {
		height: s,
		width: s,
		fallbackPrefix: ""
	})}</g>`);
	let x = b.node().getBBox(), S = x.width, C = x.height, w = x.x, T = x.y, E = Math.max(S, C) * Math.SQRT2 + 40, D = v.circle(0, 0, E, y), O = Math.max(E, d.width), k = E + d.height + p, A = v.rectangle(-O / 2, -k / 2, O, k, {
		...y,
		fill: "transparent",
		stroke: "none"
	}), j = u.insert(() => D, ":first-child"), ee = u.insert(() => A);
	return b.attr("transform", `translate(${-S / 2 - w},${m ? d.height / 2 + p / 2 - C / 2 - T : -d.height / 2 - p / 2 - C / 2 - T})`), b.attr("style", `color: ${_.get("stroke") ?? h};`), f.attr("transform", `translate(${-d.width / 2 - (d.x - (d.left ?? 0))},${m ? -k / 2 : k / 2 - d.height})`), j.attr("transform", `translate(0,${m ? d.height / 2 + p / 2 : -d.height / 2 - p / 2})`), X(t, ee), t.intersect = function(e) {
		return c.info("iconSquare intersect", t, e), $.rect(t, e);
	}, u;
}
r(t1, "iconCircle");
async function n1(e, t, { config: { themeVariables: n, flowchart: r } }) {
	let { labelStyles: i } = G(t);
	t.labelStyle = i;
	let a = t.assetHeight ?? 48, o = t.assetWidth ?? 48, s = Math.max(a, o), l = r?.wrappingWidth;
	t.width = Math.max(s, l ?? 0);
	let { shapeSvg: u, bbox: d, halfPadding: f, label: p } = await Y(e, t, "icon-shape default"), m = t.pos === "t", h = s + f * 2, g = s + f * 2, { nodeBorder: _, mainBkg: v } = n, { stylesMap: y } = ch(t), b = -g / 2, x = -h / 2, S = t.label ? 8 : 0, C = J.svg(u), w = K(t, {});
	t.look !== "handDrawn" && (w.roughness = 0, w.fillStyle = "solid"), w.stroke = y.get("fill") ?? v;
	let T = C.path(Yg(b, x, g, h, 5), w), E = Math.max(g, d.width), D = h + d.height + S, O = C.rectangle(-E / 2, -D / 2, E, D, {
		...w,
		fill: "transparent",
		stroke: "none"
	}), k = u.insert(() => T, ":first-child").attr("class", "icon-shape2"), A = u.insert(() => O);
	if (t.icon) {
		let e = u.append("g");
		e.html(`<g>${await od(t.icon, {
			height: s,
			width: s,
			fallbackPrefix: ""
		})}</g>`);
		let n = e.node().getBBox(), r = n.width, i = n.height, a = n.x, o = n.y;
		e.attr("transform", `translate(${-r / 2 - a},${m ? d.height / 2 + S / 2 - i / 2 - o : -d.height / 2 - S / 2 - i / 2 - o})`), e.attr("style", `color: ${y.get("stroke") ?? _};`);
	}
	return p.attr("transform", `translate(${-d.width / 2 - (d.x - (d.left ?? 0))},${m ? -D / 2 : D / 2 - d.height})`), k.attr("transform", `translate(0,${m ? d.height / 2 + S / 2 : -d.height / 2 - S / 2})`), X(t, A), t.intersect = function(e) {
		if (c.info("iconSquare intersect", t, e), !t.label) return $.rect(t, e);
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
		], $.polygon(t, a, e);
	}, u;
}
r(n1, "iconRounded");
async function r1(e, t, { config: { themeVariables: n, flowchart: r } }) {
	let { labelStyles: i } = G(t);
	t.labelStyle = i;
	let a = t.assetHeight ?? 48, o = t.assetWidth ?? 48, s = Math.max(a, o), l = r?.wrappingWidth;
	t.width = Math.max(s, l ?? 0);
	let { shapeSvg: u, bbox: d, halfPadding: f, label: p } = await Y(e, t, "icon-shape default"), m = t.pos === "t", h = s + f * 2, g = s + f * 2, { nodeBorder: _, mainBkg: v } = n, { stylesMap: y } = ch(t), b = -g / 2, x = -h / 2, S = t.label ? 8 : 0, C = J.svg(u), w = K(t, {});
	t.look !== "handDrawn" && (w.roughness = 0, w.fillStyle = "solid"), w.stroke = y.get("fill") ?? v;
	let T = C.path(Yg(b, x, g, h, .1), w), E = Math.max(g, d.width), D = h + d.height + S, O = C.rectangle(-E / 2, -D / 2, E, D, {
		...w,
		fill: "transparent",
		stroke: "none"
	}), k = u.insert(() => T, ":first-child"), A = u.insert(() => O);
	if (t.icon) {
		let e = u.append("g");
		e.html(`<g>${await od(t.icon, {
			height: s,
			width: s,
			fallbackPrefix: ""
		})}</g>`);
		let n = e.node().getBBox(), r = n.width, i = n.height, a = n.x, o = n.y;
		e.attr("transform", `translate(${-r / 2 - a},${m ? d.height / 2 + S / 2 - i / 2 - o : -d.height / 2 - S / 2 - i / 2 - o})`), e.attr("style", `color: ${y.get("stroke") ?? _};`);
	}
	return p.attr("transform", `translate(${-d.width / 2 - (d.x - (d.left ?? 0))},${m ? -D / 2 : D / 2 - d.height})`), k.attr("transform", `translate(0,${m ? d.height / 2 + S / 2 : -d.height / 2 - S / 2})`), X(t, A), t.intersect = function(e) {
		if (c.info("iconSquare intersect", t, e), !t.label) return $.rect(t, e);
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
		], $.polygon(t, a, e);
	}, u;
}
r(r1, "iconSquare");
async function i1(e, t, { config: { flowchart: n } }) {
	let r = new Image();
	r.src = t?.img ?? "", await r.decode();
	let i = Number(r.naturalWidth.toString().replace("px", "")), a = Number(r.naturalHeight.toString().replace("px", ""));
	t.imageAspectRatio = i / a;
	let { labelStyles: o } = G(t);
	t.labelStyle = o;
	let s = n?.wrappingWidth;
	t.defaultWidth = n?.wrappingWidth;
	let l = Math.max(t.label ? s ?? 0 : 0, t?.assetWidth ?? i), u = t.constraint === "on" && t?.assetHeight ? t.assetHeight * t.imageAspectRatio : l, d = t.constraint === "on" ? u / t.imageAspectRatio : t?.assetHeight ?? a;
	t.width = Math.max(u, s ?? 0);
	let { shapeSvg: f, bbox: p, label: m } = await Y(e, t, "image-shape default"), h = t.pos === "t", g = -u / 2, _ = -d / 2, v = t.label ? 8 : 0, y = J.svg(f), b = K(t, {});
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
	return m.attr("transform", `translate(${-p.width / 2 - (p.x - (p.left ?? 0))},${h ? -d / 2 - p.height / 2 - v / 2 : d / 2 - p.height / 2 + v / 2})`), T.attr("transform", `translate(0,${h ? p.height / 2 + v / 2 : -p.height / 2 - v / 2})`), X(t, E), t.intersect = function(e) {
		if (c.info("iconSquare intersect", t, e), !t.label) return $.rect(t, e);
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
		], $.polygon(t, a, e);
	}, f;
}
r(i1, "imageSquare");
async function a1(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = i, o = t.look === "neo" ? i * 2 : i, { shapeSvg: s, bbox: c } = await Y(e, t, Z(t)), l = Math.max(c.height + a * 2, t.height ?? 0), u = Math.max(c.width + o * 2, (t.width ?? 0) - l), d = [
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
		let e = J.svg(s), n = K(t, {}), r = Q(d), i = e.path(r, n);
		f = s.insert(() => i, ":first-child").attr("transform", `translate(${-u / 2}, ${l / 2})`), p && f.attr("style", p);
	} else f = c_(s, u, l, d);
	return r && f.attr("style", r), t.width = u, t.height = l, X(t, f), t.intersect = function(e) {
		return $.polygon(t, d, e);
	}, s;
}
r(a1, "inv_trapezoid");
async function o1(e, t) {
	let { shapeSvg: n, bbox: r, label: i } = await Y(e, t, "label"), a = n.insert("rect", ":first-child");
	return a.attr("width", .1).attr("height", .1), n.attr("class", "label edgeLabel"), i.attr("transform", `translate(${-(r.width / 2) - (r.x - (r.left ?? 0))}, ${-(r.height / 2) - (r.y - (r.top ?? 0))})`), X(t, a), t.intersect = function(e) {
		return $.rect(t, e);
	}, n;
}
r(o1, "labelRect");
async function s1(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = i, o = t.look === "neo" ? i * 2 : i, { shapeSvg: s, bbox: c } = await Y(e, t, Z(t)), l = Math.max(c.height + a, t.height ?? 0), u = Math.max(c.width + o, (t.width ?? 0) - l), d = [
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
		let e = J.svg(s), n = K(t, {}), r = Q(d), i = e.path(r, n);
		f = s.insert(() => i, ":first-child").attr("transform", `translate(${-u / 2}, ${l / 2})`), p && f.attr("style", p);
	} else f = c_(s, u, l, d);
	return r && f.attr("style", r), t.width = u, t.height = l, X(t, f), t.intersect = function(e) {
		return $.polygon(t, d, e);
	}, s;
}
r(s1, "lean_left");
async function c1(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = i, o = t.look === "neo" ? i * 2 : i, { shapeSvg: s, bbox: c } = await Y(e, t, Z(t)), l = Math.max(c.height + a, t.height ?? 0), u = Math.max(c.width + o, (t.width ?? 0) - l), d = [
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
		let e = J.svg(s), n = K(t, {}), r = Q(d), i = e.path(r, n);
		f = s.insert(() => i, ":first-child").attr("transform", `translate(${-u / 2}, ${l / 2})`), p && f.attr("style", p);
	} else f = c_(s, u, l, d);
	return r && f.attr("style", r), t.width = u, t.height = l, X(t, f), t.intersect = function(e) {
		return $.polygon(t, d, e);
	}, s;
}
r(c1, "lean_right");
function l1(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.label = "", t.labelStyle = n;
	let i = e.insert("g").attr("class", Z(t)).attr("id", t.domId ?? t.id), { cssStyles: a } = t, o = Math.max(35, t?.width ?? 0), s = Math.max(35, t?.height ?? 0), l = [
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
	], u = J.svg(i), d = K(t, {});
	t.look !== "handDrawn" && (d.roughness = 0, d.fillStyle = "solid");
	let f = Q(l), p = u.path(f, d), m = i.insert(() => p, ":first-child");
	return m.attr("class", "outer-path"), a && t.look !== "handDrawn" && m.selectAll("path").attr("style", a), r && t.look !== "handDrawn" && m.selectAll("path").attr("style", r), m.attr("transform", `translate(-${o / 2},${-s})`), X(t, m), t.intersect = function(e) {
		return c.info("lightningBolt intersect", t, e), $.polygon(t, l, e);
	}, i;
}
r(l1, "lightningBolt");
var u1 = /* @__PURE__ */ r((e, t, n, r, i, a, o) => [
	`M${e},${t + a}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`a${i},${a} 0,0,0 ${-n},0`,
	`l0,${r}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`l0,${-r}`,
	`M${e},${t + a + o}`,
	`a${i},${a} 0,0,0 ${n},0`
].join(" "), "createCylinderPathD"), d1 = /* @__PURE__ */ r((e, t, n, r, i, a, o) => [
	`M${e},${t + a}`,
	`M${e + n},${t + a}`,
	`a${i},${a} 0,0,0 ${-n},0`,
	`l0,${r}`,
	`a${i},${a} 0,0,0 ${n},0`,
	`l0,${-r}`,
	`M${e},${t + a + o}`,
	`a${i},${a} 0,0,0 ${n},0`
].join(" "), "createOuterCylinderPathD"), f1 = /* @__PURE__ */ r((e, t, n, r, i, a) => [`M${e - n / 2},${-r / 2}`, `a${i},${a} 0,0,0 ${n},0`].join(" "), "createInnerCylinderPathD"), p1 = 10, m1 = 10;
async function h1(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 24 : i;
	if (t.width || t.height) {
		let e = t.width ?? 0;
		t.width = (t.width ?? 0) - a, t.width < m1 && (t.width = m1);
		let n = e / 2 / (2.5 + e / 50);
		t.height = (t.height ?? 0) - o - n * 3, t.height < p1 && (t.height = p1);
	}
	let { shapeSvg: s, bbox: c, label: l } = await Y(e, t, Z(t)), u = (t?.width ? t?.width : c.width) + a * 2, d = u / 2, f = d / (2.5 + u / 50), p = (t?.height ? t?.height : c.height) + f + o * 2, m = p * .1, h, { cssStyles: g } = t;
	if (t.look === "handDrawn") {
		let e = J.svg(s), n = d1(0, 0, u, p, d, f, m), r = f1(0, f, u, p, d, f), i = K(t, {}), a = e.path(n, i), o = e.path(r, i);
		s.insert(() => o, ":first-child").attr("class", "line"), h = s.insert(() => a, ":first-child"), h.attr("class", "basic label-container"), g && h.attr("style", g);
	} else {
		let e = u1(0, 0, u, p, d, f, m);
		h = s.insert("path", ":first-child").attr("d", e).attr("class", "basic label-container outer-path").attr("style", Yf(g)).attr("style", r);
	}
	return h.attr("label-offset-y", f), h.attr("transform", `translate(${-u / 2}, ${-(p / 2 + f)})`), X(t, h), l.attr("transform", `translate(${-(c.width / 2) - (c.x - (c.left ?? 0))}, ${-(c.height / 2) + f - (c.y - (c.top ?? 0))})`), t.intersect = function(e) {
		let n = $.rect(t, e), r = n.x - (t.x ?? 0);
		if (d != 0 && (Math.abs(r) < (t.width ?? 0) / 2 || Math.abs(r) == (t.width ?? 0) / 2 && Math.abs(n.y - (t.y ?? 0)) > (t.height ?? 0) / 2 - f)) {
			let i = f * f * (1 - r * r / (d * d));
			i > 0 && (i = Math.sqrt(i)), i = f - i, e.y - (t.y ?? 0) > 0 && (i = -i), n.y += i;
		}
		return n;
	}, s;
}
r(h1, "linedCylinder");
async function g1(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i;
	(t.width || t.height) && (t.width = (t.width ?? 0) * 10 / 11 - a * 2, t.width < 10 && (t.width = 10), t.height = (t?.height ?? 0) - o * 2, t.height < 10 && (t.height = 10));
	let { shapeSvg: s, bbox: c, label: l } = await Y(e, t, Z(t)), u = (t?.width ? t?.width : c.width) + (a ?? 0) * 2, d = (t?.height ? t?.height : c.height) + (o ?? 0) * 2, f = t.look === "neo" ? d / 4 : d / 8, p = d + f, { cssStyles: m } = t, h = J.svg(s), g = K(t, {});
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
		...Fg(-u / 2 - u / 2 * .1, p / 2, u / 2 + u / 2 * .1, p / 2, f, .8),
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
	return y.attr("class", "basic label-container outer-path"), m && t.look !== "handDrawn" && y.selectAll("path").attr("style", m), r && t.look !== "handDrawn" && y.selectAll("path").attr("style", r), y.attr("transform", `translate(0,${-f / 2})`), l.attr("transform", `translate(${-u / 2 + (t.padding ?? 0) + u / 2 * .1 / 2 - (c.x - (c.left ?? 0))},${-d / 2 + (t.padding ?? 0) - f - (c.y - (c.top ?? 0))})`), X(t, y), t.intersect = function(e) {
		return $.polygon(t, _, e);
	}, s;
}
r(g1, "linedWaveEdgedRect");
var _1 = 56, v1 = 72, y1 = 8, b1 = 2, x1 = 8, S1 = {
	normal: "usecase-actor-shape usecase-actor-normal",
	hollow: "usecase-actor-hollow",
	awesome: "usecase-actor-awesome",
	icon: "usecase-actor-icon"
}, C1 = Math.PI / 3, w1 = .6, T1 = /* @__PURE__ */ r((e, t) => {
	let n = t * w1, r = t * Math.sqrt(1 - w1 ** 2), i = Math.cos(C1), a = -Math.sin(C1), o = n * -a, s = e + n * i, c = r * i, l = r * a;
	return `M ${o - c} ${s - l} L ${o + c} ${s + l}`;
}, "businessMarkerPathForCircle"), E1 = {
	normal: T1(-24, 12),
	hollow: T1(-23, 9),
	awesome: T1(-21, 13),
	icon: "M 12 -8 L 26 -26"
}, D1 = /* @__PURE__ */ r((e, t, n) => {
	let r = (t.x ?? 0) - (t.left ?? 0), i = (t.y ?? 0) - (t.top ?? 0);
	e.attr("transform", `translate(${-t.width / 2 - r},${n - t.height / 2 - i})`);
}, "positionLabel"), O1 = /* @__PURE__ */ r((e, t, n, r, i = !1) => {
	if (t.look === "handDrawn") {
		let a = J.svg(e).path(n, K(t, i ? { fill: "none" } : {}));
		return e.insert(() => a, ":first-child").attr("class", r);
	}
	let a = e.append("path").attr("class", r).attr("d", n);
	return i && a.attr("fill", "none"), a;
}, "appendActorPath"), k1 = /* @__PURE__ */ r((e, t, n, r, i, a, o = !1) => {
	if (t.look === "handDrawn") {
		let s = J.svg(e).circle(n, r, i * 2, K(t, o ? { fill: "none" } : {}));
		return e.insert(() => s, ":first-child").attr("class", a);
	}
	let s = e.append("circle").attr("class", a).attr("cx", n).attr("cy", r).attr("r", i);
	return o && s.attr("fill", "none"), s;
}, "appendActorCircle"), A1 = /* @__PURE__ */ r((e, t, n) => {
	t.business && e.append("path").attr("class", "usecase-business-marker usecase-actor-business-marker").attr("d", E1[n]).attr("fill", "none").attr("style", "stroke: inherit !important; stroke-width: inherit !important");
}, "appendBusinessActorMarker");
async function j1(e, t, n, r) {
	let { labelStyles: i, nodeStyles: a } = G(t);
	t.labelStyle = i;
	let { shapeSvg: o, bbox: s, label: c } = await Y(e, n === "icon" || t.stereotype !== void 0 ? {
		...t,
		icon: n === "icon" ? void 0 : t.icon,
		stereotype: void 0
	} : t, Z(t, `usecase-actor-variant usecase-actor-${n}`)), l = t.accessibleName ?? t.label;
	l && o.attr("role", "img").attr("aria-label", l), c.attr("class", "label actor-label usecase-actor-label");
	let { theme: u, themeVariables: d } = V();
	xh(o, t.colorIndex, u, d.borderColorArray);
	let f, p;
	if (t.stereotype) {
		let e = await Pg(o, `\xAB${t.stereotype}\xBB`, {
			labelStyle: i,
			useHtmlLabels: t.useHtmlLabels,
			padding: 0,
			centerLabel: !0,
			width: t.wrappingWidth
		});
		f = e.label.attr("class", "label usecase-stereotype"), p = e.bbox;
	}
	let m = o.append("g").attr("class", `usecase-actor-glyph ${S1[n]}`).attr("style", a || null);
	await r(m, t), A1(m, t, n);
	let h = t.padding ?? x1, g = p?.height ?? 0, _ = v1 + y1 + s.height + (p ? g + b1 : 0), v = Math.max(_1, s.width, p?.width ?? 0) + h * 2, y = _ + h * 2, b = -_ / 2;
	m.attr("transform", `translate(0,${b + v1 / 2})`);
	let x = b + v1 + y1;
	return f && p && (x += g / 2, D1(f, p, x), x += g / 2 + b1), D1(c, s, x + s.height / 2), X(t, o.insert("rect", ":first-child").attr("class", "usecase-actor-outline").attr("x", -v / 2).attr("y", -y / 2).attr("width", v).attr("height", y).attr("opacity", 0).attr("aria-hidden", "true")), t.intersect = (e) => $.rect(t, e), o;
}
r(j1, "renderUsecaseActor");
var M1 = "M 0 -12 C 6.627 -12 12 -17.373 12 -24 C 12 -30.627 6.627 -36 0 -36 C -6.627 -36 -12 -30.627 -12 -24 C -12 -17.373 -6.627 -12 0 -12 Z M 0 -12 V 8 M -17 -5 H 17 M 0 8 L -15 28 M 0 8 L 15 28";
async function N1(e, t) {
	return j1(e, t, "normal", (e, t) => {
		O1(e, t, M1, "usecase-actor-stick");
	});
}
r(N1, "usecaseActor");
var P1 = "M 0 -34 C 7.18 -34 13 -28.18 13 -21 C 13 -13.82 7.18 -8 0 -8 C -7.18 -8 -13 -13.82 -13 -21 C -13 -28.18 -7.18 -34 0 -34 Z M -24 25 C -24 7 -14 -3 0 -3 C 14 -3 24 7 24 25 C 24 28 21 30 18 30 H -18 C -21 30 -24 28 -24 25 Z";
async function F1(e, t) {
	return j1(e, t, "awesome", (e, t) => {
		O1(e, t, P1, "usecase-actor-awesome-silhouette");
	});
}
r(F1, "usecaseActorAwesome");
var I1 = "M -22 -10 H 22 V 0 H 6 L 22 17 L 13 28 L 0 13 L -13 28 L -22 17 L -6 0 H -22 Z";
async function L1(e, t) {
	return j1(e, t, "hollow", (e, t) => {
		k1(e, t, 0, -23, 9, "usecase-actor-hollow-head", !0), O1(e, t, I1, "usecase-actor-hollow-body", !0);
	});
}
r(L1, "usecaseActorHollow");
var R1 = 52, z1 = 42, B1 = -2, V1 = /* @__PURE__ */ r(async (e, t) => {
	let n = -R1 / 2, r = B1 - R1 / 2;
	if (t.look === "handDrawn") {
		let i = J.svg(e).rectangle(n, r, R1, R1, K(t, {}));
		e.insert(() => i, ":first-child").attr("class", "usecase-actor-icon-frame");
	} else e.append("rect").attr("class", "usecase-actor-icon-frame").attr("x", n).attr("y", r).attr("width", R1).attr("height", R1).attr("rx", 4).attr("ry", 4);
	let i = t.icon ?? "", a = await ad(i.includes(":") ? i : `fa:${i}`), o = await od(i, {
		height: z1,
		width: z1,
		fallbackPrefix: "fa"
	}), s = e.append("g").attr("class", `usecase-actor-icon-symbol${a ? "" : " usecase-actor-icon-fallback"}`).attr("aria-hidden", "true").html(`<g>${o}</g>`), c = s.node()?.getBBox();
	c && s.attr("transform", `translate(${-c.width / 2 - c.x},${B1 - c.height / 2 - c.y})`);
}, "drawIconActor");
async function H1(e, t) {
	return j1(e, t, "icon", V1);
}
r(H1, "usecaseActorIcon");
var U1 = /* @__PURE__ */ r((e, t, n) => {
	let r = (t.x ?? 0) - (t.left ?? 0), i = (t.y ?? 0) - (t.top ?? 0);
	e.attr("transform", `translate(${-t.width / 2 - r},${n - t.height / 2 - i})`);
}, "positionLabel");
async function W1(e, t) {
	let n = t, { labelStyles: r, nodeStyles: i } = G(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, halfPadding: s, label: c } = await Y(e, n.stereotype ? {
		...t,
		stereotype: void 0
	} : t, Z(t, "usecase-business-shape"));
	c.attr("class", "label usecase-label");
	let { theme: l, themeVariables: u } = V();
	xh(a, t.colorIndex, l, u.borderColorArray);
	let d, f;
	if (n.stereotype) {
		let e = await Pg(a, `\xAB${n.stereotype}\xBB`, {
			labelStyle: r,
			useHtmlLabels: t.useHtmlLabels,
			padding: 0,
			centerLabel: !0,
			width: t.wrappingWidth
		});
		d = e.label.attr("class", "label usecase-stereotype"), f = e.bbox;
	}
	let p = f ? 2 : 0, m = o.height + (f?.height ?? 0) + p, h = Math.max(o.width, f?.width ?? 0), g = s ?? 10, _ = h / 2 + g * 2, v = m / 2 + g * 2, y = Math.min(Math.max(g / 5, 1), g / 2), b = h / 2 + y, x = _ - y, S = b / _, C = x / _, w = v * Math.sqrt(Math.max(0, 1 - S * S)), T = -v * Math.sqrt(Math.max(0, 1 - C * C));
	d && f && U1(d, f, -m / 2 + f.height / 2), U1(c, o, m / 2 - o.height / 2);
	let E;
	if (t.look === "handDrawn") {
		let e = J.svg(a).ellipse(0, 0, _ * 2, v * 2, K(t, {}));
		E = a.insert(() => e, ":first-child").attr("class", "basic label-container usecase-business-ellipse");
	} else E = a.insert("ellipse", ":first-child").attr("class", "basic label-container usecase-business-ellipse").attr("style", i).attr("rx", _).attr("ry", v).attr("cx", 0).attr("cy", 0);
	a.append("path").attr("class", "usecase-business-marker").attr("d", `M ${b} ${w} L ${x} ${T}`).attr("fill", "none").attr("style", i || null);
	let D = n.accessibleName ?? n.label;
	return D && a.attr("role", "img").attr("aria-label", D), X(t, E), t.calcIntersect = (e, t) => $.ellipse(e, e.width / 2, e.height / 2, t), t.intersect = (e) => $.ellipse(t, _, v, e), a;
}
r(W1, "usecaseBusiness");
var G1 = 8, K1 = 4, q1 = 1, J1 = /* @__PURE__ */ r((e, t, n, r) => {
	let i = (t.x ?? 0) - (t.left ?? 0), a = (t.y ?? 0) - (t.top ?? 0);
	e.attr("transform", `translate(${n - t.width / 2 - i},${r - t.height / 2 - a})`);
}, "positionLabel"), Y1 = /* @__PURE__ */ r((e) => {
	let t = Number.parseFloat(e ?? "");
	return Number.isFinite(t) && t >= 0 ? t : q1;
}, "numericStrokeWidth");
async function X1(e, t) {
	let n = t, { labelStyles: i, nodeStyles: a } = G(t), { stylesMap: o } = ch(t);
	t.labelStyle = i;
	let { shapeSvg: s, bbox: c, label: l } = await Y(e, t, Z(t, "usecase-json-table"));
	s.attr("role", "img"), n.accessibleName && s.attr("aria-label", n.accessibleName), l.attr("class", "label usecase-json-title");
	let u = s.append("g").attr("class", "usecase-json-table-grid"), d = [];
	for (let e of n.jsonRows ?? []) {
		let n = await Pg(u, e.key, {
			labelStyle: i,
			useHtmlLabels: t.useHtmlLabels,
			padding: 0,
			centerLabel: !0
		}), r = await Pg(u, e.value, {
			labelStyle: i,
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
				label: r.label.attr("class", "label usecase-json-value"),
				bbox: r.bbox
			}
		});
	}
	let f = Math.max(0, ...d.map(({ key: e }) => e.bbox.width)) + G1 * 2, p = Math.max(0, ...d.map(({ value: e }) => e.bbox.width)) + G1 * 2, m = c.width + G1 * 2, h = Math.max(m, f + p), g = p + Math.max(0, h - f - p), _ = c.height + K1 * 2, v = d.map(({ key: e, value: t }) => Math.max(e.bbox.height, t.bbox.height) + K1 * 2), y = _ + v.reduce((e, t) => e + t, 0), b = Y1(o.get("stroke-width")), x = h + b * 2, S = y + b * 2, C = -h / 2, w = -y / 2, T = t.look === "handDrawn" ? J.svg(s) : void 0, E = T ? K(t, {}) : void 0, D = /* @__PURE__ */ r((e, t, n, r, i, o) => {
		if (T && E) {
			let a = T.rectangle(n, r, i, o, E);
			return e.insert(() => a, ":first-child").attr("class", t);
		}
		return e.insert("rect", ":first-child").attr("class", t).attr("x", n).attr("y", r).attr("width", i).attr("height", o).attr("style", a);
	}, "insertCell"), O = D(s, "label-container usecase-json-border", -x / 2, -S / 2, x, S);
	D(u, "usecase-json-cell usecase-json-title-cell", C, w, h, _), u.node()?.append(l.node()), J1(l, c, 0, w + _ / 2);
	let k = w + _;
	return d.forEach(({ key: e, value: t }, n) => {
		let r = v[n], i = u.append("g").attr("class", "usecase-json-row").attr("data-row-index", n).attr("transform", `translate(0,${k})`);
		D(i, "usecase-json-cell usecase-json-key-cell", C, 0, f, r), D(i, "usecase-json-cell usecase-json-value-cell", C + f, 0, g, r), i.node()?.append(e.label.node(), t.label.node()), J1(e.label, e.bbox, C + f / 2, r / 2), J1(t.label, t.bbox, C + f + g / 2, r / 2), k += r;
	}), X(t, O), t.intersect = (e) => $.rect(t, e), s;
}
r(X1, "usecaseJsonTable");
async function Z1(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i, s = t.look === "neo" ? 10 : 5;
	(t.width || t.height) && (t.width = Math.max((t?.width ?? 0) - a * 2 - 2 * s, 10), t.height = Math.max((t?.height ?? 0) - o * 2 - 2 * s, 10));
	let { shapeSvg: c, bbox: l, label: u } = await Y(e, t, Z(t)), d = (t?.width ? t?.width : l.width) + a * 2 + 2 * s, f = (t?.height ? t?.height : l.height) + o * 2 + 2 * s, p = d - 2 * s, m = f - 2 * s, h = -p / 2, g = -m / 2, { cssStyles: _ } = t, v = J.svg(c), y = K(t, {}), b = [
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
	let S = Q(b), C = v.path(S, y), w = Q(x), T = v.path(w, y);
	t.look !== "handDrawn" && (C = Lg(C), T = Lg(T));
	let E = c.insert("g", ":first-child");
	return E.insert(() => C), E.insert(() => T), E.attr("class", "basic label-container outer-path"), _ && t.look !== "handDrawn" && E.selectAll("path").attr("style", _), r && t.look !== "handDrawn" && E.selectAll("path").attr("style", r), u.attr("transform", `translate(${-(l.width / 2) - s - (l.x - (l.left ?? 0))}, ${-(l.height / 2) + s - (l.y - (l.top ?? 0))})`), X(t, E), t.intersect = function(e) {
		return $.polygon(t, b, e);
	}, c;
}
r(Z1, "multiRect");
async function Q1(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await Y(e, t, Z(t)), s = t.padding ?? 0, c = t.look === "neo" ? 16 : s, l = t.look === "neo" ? 12 : s, u = !0;
	(t.width || t.height) && (u = !1, t.width = (t?.width ?? 0) - c * 2, t.height = (t?.height ?? 0) - l * 3);
	let d = Math.max(a.width, t?.width ?? 0) + c * 2, f = Math.max(a.height, t?.height ?? 0) + l * 3, p = t.look === "neo" ? f / 4 : f / 8, m = f + (u ? p / 2 : -p / 2), h = -d / 2, g = -m / 2, { cssStyles: _ } = t, v = Fg(h - 10, g + m + 10, h + d - 10, g + m + 10, p, .8), y = v?.[v.length - 1], b = [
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
	], S = J.svg(i), C = K(t, {});
	t.look !== "handDrawn" && (C.roughness = 0, C.fillStyle = "solid");
	let w = Q(b), T = S.path(w, C), E = Q(x), D = S.path(E, C), O = i.insert(() => T, ":first-child");
	return O.insert(() => D), O.attr("class", "basic label-container outer-path"), _ && t.look !== "handDrawn" && O.selectAll("path").attr("style", _), r && t.look !== "handDrawn" && O.selectAll("path").attr("style", r), O.attr("transform", `translate(0,${-p / 2})`), o.attr("transform", `translate(${-(a.width / 2) - 10 - (a.x - (a.left ?? 0))}, ${-(a.height / 2) + 10 - p - (a.y - (a.top ?? 0))})`), X(t, O), t.intersect = function(e) {
		return $.polygon(t, b, e);
	}, i;
}
r(Q1, "multiWaveEdgedRectangle");
async function $1(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = G(t);
	t.labelStyle = r, t.useHtmlLabels || $n(B()) || (t.centerLabel = !0);
	let { shapeSvg: a, bbox: o, label: s } = await Y(e, t, Z(t)), c = Math.max(o.width + (t.padding ?? 0) * 2, t?.width ?? 0), l = Math.max(o.height + (t.padding ?? 0) * 2, t?.height ?? 0), u = -c / 2, d = -l / 2, { cssStyles: f } = t, p = J.svg(a), m = K(t, {
		fill: n.noteBkgColor,
		stroke: n.noteBorderColor
	});
	t.look !== "handDrawn" && (m.roughness = 0, m.fillStyle = "solid");
	let h = p.rectangle(u, d, c, l, m), g = a.insert(() => h, ":first-child");
	return g.attr("class", "basic label-container outer-path"), s.attr("class", "label noteLabel"), f && t.look !== "handDrawn" && g.selectAll("path").attr("style", f), i && t.look !== "handDrawn" && g.selectAll("path").attr("style", i), s.attr("transform", `translate(${-o.width / 2 - (o.x - (o.left ?? 0))}, ${-(o.height / 2) - (o.y - (o.top ?? 0))})`), X(t, g), t.intersect = function(e) {
		return $.rect(t, e);
	}, a;
}
r($1, "note");
var e0 = /* @__PURE__ */ r((e, t, n) => [
	`M${e + n / 2},${t}`,
	`L${e + n},${t - n / 2}`,
	`L${e + n / 2},${t - n}`,
	`L${e},${t - n / 2}`,
	"Z"
].join(" "), "createDecisionBoxPathD");
async function t0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a } = await Y(e, t, Z(t)), o = a.width + (t.padding ?? 0) + (a.height + (t.padding ?? 0)), s = .5, c = [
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
		let e = J.svg(i), n = K(t, {}), r = e0(0, 0, o), a = e.path(r, n);
		l = i.insert(() => a, ":first-child").attr("transform", `translate(${-o / 2 + s}, ${o / 2})`), u && l.attr("style", u);
	} else l = c_(i, o, o, c), l.attr("transform", `translate(${-o / 2 + s}, ${o / 2})`);
	return r && l.attr("style", r), X(t, l), t.calcIntersect = function(e, t) {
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
		return $.polygon(e, r, t);
	}, t.intersect = function(e) {
		return this.calcIntersect(t, e);
	}, i;
}
r(t0, "question");
async function n0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 21 : i ?? 0, o = t.look === "neo" ? 12 : i ?? 0, { shapeSvg: s, bbox: c, label: l } = await Y(e, t, Z(t)), u = c.width + (t.look === "neo" ? a * 2 : a), d = Math.max(c.height + (t.look === "neo" ? o * 2 : o), t.height ?? 0), f = d / 4, p = -Math.max(u, (t.width ?? 0) - f) / 2, m = -d / 2, h = m / 2, g = [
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
	], { cssStyles: _ } = t, v = J.svg(s), y = K(t, {});
	t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
	let b = Q(g), x = v.path(b, y), S = s.insert(() => x, ":first-child");
	return S.attr("class", "basic label-container outer-path"), _ && t.look !== "handDrawn" && S.selectAll("path").attr("style", _), r && t.look !== "handDrawn" && S.selectAll("path").attr("style", r), S.attr("transform", `translate(${-h / 2},0)`), l.attr("transform", `translate(${-h / 2 - c.width / 2 - (c.x - (c.left ?? 0))}, ${-(c.height / 2) - (c.y - (c.top ?? 0))})`), X(t, S), t.intersect = function(e) {
		return $.polygon(t, g, e);
	}, s;
}
r(n0, "rect_left_inv_arrow");
async function r0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i;
	i = t.cssClasses ? "node " + t.cssClasses : "node default";
	let a = e.insert("g").attr("class", i).attr("id", t.domId || t.id), o = a.insert("g"), s = a.insert("g").attr("class", "label").attr("style", r), l = t.description, u = await Xg(s, t.label, t.labelStyle, !0, !0), d = {
		width: 0,
		height: 0
	};
	if ($n(V())) {
		let e = u.children[0], t = H(u);
		d = e.getBoundingClientRect(), t.attr("width", d.width), t.attr("height", d.height);
	}
	c.info("Text 2", l);
	let f = l || [], p = u.getBBox(), m = await Xg(s, Array.isArray(f) ? f.join("<br/>") : f, t.labelStyle, !0, !0), h = m.children[0], g = H(m);
	d = h.getBoundingClientRect(), g.attr("width", d.width), g.attr("height", d.height);
	let _ = (t.padding || 0) / 2;
	H(m).attr("transform", "translate( " + (d.width > p.width ? 0 : (p.width - d.width) / 2) + ", " + (p.height + _ + 5) + ")"), H(u).attr("transform", "translate( " + (d.width < p.width ? 0 : -(p.width - d.width) / 2) + ", 0)"), d = s.node().getBBox(), s.attr("transform", "translate(" + -d.width / 2 + ", " + (-d.height / 2 - _ + 3) + ")");
	let v = d.width + (t.padding || 0), y = d.height + (t.padding || 0), b = -d.width / 2 - _, x = -d.height / 2 - _, S, C;
	if (t.look === "handDrawn") {
		let e = J.svg(a), n = K(t, {}), r = e.path(Yg(b, x, v, y, t.rx || 0), n), i = e.line(-d.width / 2 - _, -d.height / 2 - _ + p.height + _, d.width / 2 + _, -d.height / 2 - _ + p.height + _, n);
		C = a.insert(() => (c.debug("Rough node insert CXC", r), i), ":first-child"), S = a.insert(() => (c.debug("Rough node insert CXC", r), r), ":first-child");
	} else S = o.insert("rect", ":first-child"), C = o.insert("line"), S.attr("class", "outer title-state").attr("style", r).attr("x", -d.width / 2 - _).attr("y", -d.height / 2 - _).attr("width", d.width + (t.padding || 0)).attr("height", d.height + (t.padding || 0)), C.attr("class", "divider").attr("x1", -d.width / 2 - _).attr("x2", d.width / 2 + _).attr("y1", -d.height / 2 - _ + p.height + _).attr("y2", -d.height / 2 - _ + p.height + _);
	return X(t, S), t.intersect = function(e) {
		return $.rect(t, e);
	}, a;
}
r(r0, "rectWithTitle");
async function i0(e, t, { config: { themeVariables: n } }) {
	let r = n?.radius ?? 5;
	return z_(e, t, {
		rx: r,
		ry: r,
		classes: "",
		labelPaddingX: (t?.padding ?? 0) * 1,
		labelPaddingY: (t?.padding ?? 0) * 1
	});
}
r(i0, "roundedRect");
var a0 = 8;
async function o0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.look === "neo" ? 16 : t.padding ?? 0, a = t.look === "neo" ? 12 : t.padding ?? 0, { shapeSvg: o, bbox: s, label: c } = await Y(e, t, Z(t)), l = (t?.width ?? s.width) + i * 2 + (t.look === "neo" ? a0 : a0 * 2), u = (t?.height ?? s.height) + a * 2, d = l - a0, f = u, p = a0 - l / 2, m = -u / 2, { cssStyles: h } = t, g = J.svg(o), _ = K(t, {});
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
			x: p - a0,
			y: m + f
		},
		{
			x: p - a0,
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
	return b.attr("class", "basic label-container outer-path").attr("style", Yf(h)), r && t.look !== "handDrawn" && b.selectAll("path").attr("style", r), h && t.look !== "handDrawn" && b.selectAll("path").attr("style", r), c.attr("transform", `translate(${a0 / 2 - s.width / 2 - (s.x - (s.left ?? 0))}, ${-(s.height / 2) - (s.y - (s.top ?? 0))})`), X(t, b), t.intersect = function(e) {
		return $.rect(t, e);
	}, o;
}
r(o0, "shadedProcess");
async function s0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i;
	(t.width || t.height) && (t.width = Math.max((t?.width ?? 0) - a * 2, 10), t.height = Math.max((t?.height ?? 0) / 1.5 - o * 2, 10));
	let { shapeSvg: s, bbox: c, label: l } = await Y(e, t, Z(t)), u = (t?.width ? t?.width : c.width) + a * 2, d = ((t?.height ? t?.height : c.height) + o * 2) * 1.5, f = u, p = d / 1.5, m = -f / 2, h = -p / 2, { cssStyles: g } = t, _ = J.svg(s), v = K(t, {});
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
	], b = Q(y), x = _.path(b, v), S = s.insert(() => x, ":first-child");
	return S.attr("class", "basic label-container  outer-path"), g && t.look !== "handDrawn" && S.selectChildren("path").attr("style", g), r && t.look !== "handDrawn" && S.selectChildren("path").attr("style", r), S.attr("transform", `translate(0, ${p / 4})`), l.attr("transform", `translate(${-f / 2 + (t.padding ?? 0) - (c.x - (c.left ?? 0))}, ${-p / 4 + (t.padding ?? 0) - (c.y - (c.top ?? 0))})`), X(t, S), t.intersect = function(e) {
		return $.polygon(t, y, e);
	}, s;
}
r(s0, "slopedRect");
async function c0(e, t) {
	let n = t.padding ?? 0, r = t.look === "neo" ? 16 : n * 2, i = t.look === "neo" ? 12 : n, a = await z_(e, t, {
		rx: 0,
		ry: 0,
		classes: "",
		labelPaddingX: t.labelPaddingX ?? r,
		labelPaddingY: i
	});
	if (t.colorIndex !== void 0) {
		let { theme: e, themeVariables: n } = V();
		xh(a, t.colorIndex, e, n.borderColorArray);
	}
	return a;
}
r(c0, "squareRect");
var l0 = 50, u0 = /* @__PURE__ */ r((e, t, n) => {
	let r = e.height + n, i = r * Math.cos(Math.PI / (2 * (l0 - 1))), a = Math.sqrt(Math.max(0, i ** 2 - e.height ** 2));
	return {
		w: Math.max(e.width + r / 4 + t, 1.5 * r + (r - i), e.width + t + r - a),
		h: r
	};
}, "stadiumDimensions");
async function d0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 40 : i, o = t.look === "neo" ? 24 : i, { shapeSvg: s, bbox: c } = await Y(e, t, Z(t)), { w: l, h: u } = u0(c, a, o), d = u / 2, { cssStyles: f } = t, p = J.svg(s), m = K(t, {});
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
		...Ig(-l / 2 + d, 0, d, l0, 90, 270),
		{
			x: l / 2 - d,
			y: u / 2
		},
		...Ig(l / 2 - d, 0, d, l0, 270, 450)
	], g = Q(h), _ = p.path(g, m), v = s.insert(() => _, ":first-child");
	return v.attr("class", "basic label-container outer-path"), f && t.look !== "handDrawn" && v.selectChildren("path").attr("style", f), r && t.look !== "handDrawn" && v.selectChildren("path").attr("style", r), X(t, v), t.intersect = function(e) {
		return $.polygon(t, h, e);
	}, s;
}
r(d0, "stadium");
async function f0(e, t) {
	return z_(e, t, {
		rx: t.look === "neo" ? 3 : 5,
		ry: t.look === "neo" ? 3 : 5,
		classes: "flowchart-node"
	});
}
r(f0, "state");
function p0(e, t, { config: { themeVariables: n } }) {
	let { labelStyles: r, nodeStyles: i } = G(t);
	t.labelStyle = r;
	let { cssStyles: a } = t, { lineColor: o, stateBorder: s, nodeBorder: c, nodeShadow: l } = n;
	(t.width || t.height) && ((t.width ?? 0) < 14 && (t.width = 14), (t.height ?? 0) < 14 && (t.height = 14)), t.width ||= 14, t.height ||= 14;
	let u = e.insert("g").attr("class", "node default").attr("id", t.domId ?? t.id), d = J.svg(u), f = K(t, {});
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
	return X(t, _), t.intersect = function(e) {
		return $.circle(t, (t.width ?? 0) / 2, e);
	}, u;
}
r(p0, "stateEnd");
function m0(e, t, { config: { themeVariables: n } }) {
	let { lineColor: r, nodeShadow: i } = n;
	(t.width || t.height) && ((t.width ?? 0) < 14 && (t.width = 14), (t.height ?? 0) < 14 && (t.height = 14)), t.width ||= 14, t.height ||= 14;
	let a = e.insert("g").attr("class", "node default").attr("id", t.domId || t.id), o;
	if (t.look === "handDrawn") {
		let e = J.svg(a).circle(0, 0, t.width, oh(r));
		o = a.insert(() => e), o.attr("class", "state-start").attr("r", (t.width ?? 7) / 2).attr("width", t.width ?? 14).attr("height", t.height ?? 14);
	} else o = a.insert("circle", ":first-child"), o.attr("class", "state-start").attr("r", (t.width ?? 7) / 2).attr("width", t.width ?? 14).attr("height", t.height ?? 14);
	if (t.width < 25 && i && t.look !== "handDrawn") {
		let t = e.node()?.ownerSVGElement?.id ?? "", n = t ? `${t}-drop-shadow-small` : "drop-shadow-small";
		o.attr("style", `filter:url(#${n})`);
	}
	return X(t, o), t.intersect = function(e) {
		return $.circle(t, (t.width ?? 7) / 2, e);
	}, a;
}
r(m0, "stateStart");
var h0 = 8;
async function g0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t?.padding ?? 8, a = t.look === "neo" ? 28 : i, o = t.look === "neo" ? 12 : i, { shapeSvg: s, bbox: c } = await Y(e, t, Z(t)), l = Math.max(c.width + 2 * h0 + a, t.width ?? 0), u = Math.max(c.height + o, t.height ?? 0), d = l - 2 * h0, f = u, p = -l / 2, m = -u / 2, h = [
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
		let e = J.svg(s), n = K(t, {}), r = e.rectangle(p, m, d + 16, f, n), i = e.line(p + h0, m, p + h0, m + f, n), a = e.line(p + h0 + d, m, p + h0 + d, m + f, n);
		s.insert(() => i, ":first-child"), s.insert(() => a, ":first-child");
		let o = s.insert(() => r, ":first-child"), { cssStyles: c } = t;
		o.attr("class", "basic label-container").attr("style", Yf(c)), X(t, o);
	} else {
		let e = c_(s, d, f, h);
		r && e.attr("style", r), X(t, e);
	}
	return t.intersect = function(e) {
		return $.polygon(t, h, e);
	}, s;
}
r(g0, "subroutine");
var _0 = .2;
async function v0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i;
	(t.width || t.height) && (t.height = Math.max((t?.height ?? 0) - o * 2, 10), t.width = Math.max((t?.width ?? 0) - a * 2 - _0 * (t.height + o * 2), 10));
	let { shapeSvg: s, bbox: c } = await Y(e, t, Z(t)), l = (t?.height ? t?.height : c.height) + o * 2, u = _0 * l, d = _0 * l, f = (t?.width ? t?.width : c.width) + a * 2 + u - u, p = l, m = -f / 2, h = -p / 2, { cssStyles: g } = t, _ = J.svg(s), v = K(t, {}), y = [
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
	let x = Q(y), S = _.path(x, v), C = Q(b), w = _.path(C, {
		...v,
		fillStyle: "solid"
	}), T = s.insert(() => w, ":first-child");
	return T.insert(() => S, ":first-child"), T.attr("class", "basic label-container outer-path"), g && t.look !== "handDrawn" && T.selectAll("path").attr("style", g), r && t.look !== "handDrawn" && T.selectAll("path").attr("style", r), X(t, T), t.intersect = function(e) {
		return $.polygon(t, y, e);
	}, s;
}
r(v0, "taggedRect");
async function y0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await Y(e, t, Z(t)), s = Math.max(a.width + (t.padding ?? 0) * 2, t?.width ?? 0), c = Math.max(a.height + (t.padding ?? 0) * 2, t?.height ?? 0), l = c / 8, u = .2 * s, d = .2 * c, f = c + l, { cssStyles: p } = t, m = J.svg(i), h = K(t, {});
	t.look !== "handDrawn" && (h.roughness = 0, h.fillStyle = "solid");
	let g = [
		{
			x: -s / 2 - s / 2 * .1,
			y: f / 2
		},
		...Fg(-s / 2 - s / 2 * .1, f / 2, s / 2 + s / 2 * .1, f / 2, l, .8),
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
		...Fg(_ + s, (v + c) * 1.25, _ + s - u, (v + c) * 1.3, -c * .02, .5)
	], b = Q(g), x = m.path(b, h), S = Q(y), C = m.path(S, {
		...h,
		fillStyle: "solid"
	}), w = i.insert(() => C, ":first-child");
	return w.insert(() => x, ":first-child"), w.attr("class", "basic label-container outer-path"), p && t.look !== "handDrawn" && w.selectAll("path").attr("style", p), r && t.look !== "handDrawn" && w.selectAll("path").attr("style", r), w.attr("transform", `translate(0,${-l / 2})`), o.attr("transform", `translate(${-s / 2 + (t.padding ?? 0) - (a.x - (a.left ?? 0))},${-c / 2 + (t.padding ?? 0) - l / 2 - (a.y - (a.top ?? 0))})`), X(t, w), t.intersect = function(e) {
		return $.polygon(t, g, e);
	}, i;
}
r(y0, "taggedWaveEdgedRectangle");
async function b0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a } = await Y(e, t, Z(t)), o = Math.max(a.width + (t.padding ?? 0), t?.width || 0), s = Math.max(a.height + (t.padding ?? 0), t?.height || 0), c = -o / 2, l = -s / 2, u = i.insert("rect", ":first-child");
	return u.attr("class", "text").attr("style", r).attr("rx", 0).attr("ry", 0).attr("x", c).attr("y", l).attr("width", o).attr("height", s), X(t, u), t.intersect = function(e) {
		return $.rect(t, e);
	}, i;
}
r(b0, "text");
var x0 = /* @__PURE__ */ r((e, t, n, r, i, a) => `M${e},${t}
    a${i},${a} 0,0,1 0,${-r}
    l${n},0
    a${i},${a} 0,0,1 0,${r}
    M${n},${-r}
    a${i},${a} 0,0,0 0,${r}
    l${-n},0`, "createCylinderPathD"), S0 = /* @__PURE__ */ r((e, t, n, r, i, a) => [
	`M${e},${t}`,
	`M${e + n},${t}`,
	`a${i},${a} 0,0,0 0,${-r}`,
	`l${-n},0`,
	`a${i},${a} 0,0,0 0,${r}`,
	`l${n},0`
].join(" "), "createOuterCylinderPathD"), C0 = /* @__PURE__ */ r((e, t, n, r, i, a) => [`M${e + n / 2},${-r / 2}`, `a${i},${a} 0,0,0 0,${r}`].join(" "), "createInnerCylinderPathD"), w0 = 5, T0 = 10;
async function E0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 12 : i / 2, o = t.height ?? 0;
	if (t.height && (t.height -= a, t.height < w0 && (t.height = w0)), t.width) {
		let e = o / 2 / (2.5 + o / 50);
		t.width = t.width - a - e * 3, t.width < T0 && (t.width = T0);
	}
	let { shapeSvg: s, bbox: c, label: l } = await Y(e, t, Z(t)), u = Math.max(t.height ?? 0, c.height) + a, d = u / 2, f = d / (2.5 + u / 50), p = Math.max(t.width ?? 0, c.width) + f + a, { cssStyles: m } = t, h;
	if (t.look === "handDrawn") {
		let e = J.svg(s), n = S0(0, 0, p, u, f, d), r = C0(0, 0, p, u, f, d), i = e.path(n, K(t, {})), a = e.path(r, K(t, { fill: "none" }));
		h = s.insert(() => a, ":first-child"), h = s.insert(() => i, ":first-child"), h.attr("class", "basic label-container"), m && h.attr("style", m);
	} else {
		let e = x0(0, 0, p, u, f, d);
		h = s.insert("path", ":first-child").attr("d", e).attr("class", "basic label-container").attr("style", Yf(m)).attr("style", r), h.attr("class", "basic label-container outer-path"), m && h.selectAll("path").attr("style", m), r && h.selectAll("path").attr("style", r);
	}
	return h.attr("label-offset-x", f), h.attr("transform", `translate(${-p / 2}, ${u / 2} )`), l.attr("transform", `translate(${-(c.width / 2) - f - (c.x - (c.left ?? 0))}, ${-(c.height / 2) - (c.y - (c.top ?? 0))})`), X(t, h), t.intersect = function(e) {
		let n = $.rect(t, e), r = n.y - (t.y ?? 0);
		if (d != 0 && (Math.abs(r) < (t.height ?? 0) / 2 || Math.abs(r) == (t.height ?? 0) / 2 && Math.abs(n.x - (t.x ?? 0)) > (t.width ?? 0) / 2 - f)) {
			let i = f * f * (1 - r * r / (d * d));
			i != 0 && (i = Math.sqrt(Math.abs(i))), i = f - i, e.x - (t.x ?? 0) > 0 && (i = -i), n.x += i;
		}
		return n;
	}, s;
}
r(E0, "tiltedCylinder");
async function D0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = (t.look, i), o = t.look === "neo" ? i * 2 : i, { shapeSvg: s, bbox: c } = await Y(e, t, Z(t)), l = Math.max(c.height + a, t.height ?? 0), u = Math.max(c.width + o, (t.width ?? 0) - l), d = [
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
		let e = J.svg(s), n = K(t, {}), r = Q(d), i = e.path(r, n);
		f = s.insert(() => i, ":first-child").attr("transform", `translate(${-u / 2}, ${l / 2})`), p && f.attr("style", p);
	} else f = c_(s, u, l, d);
	return r && f.attr("style", r), t.width = u, t.height = l, X(t, f), t.intersect = function(e) {
		return $.polygon(t, d, e);
	}, s;
}
r(D0, "trapezoid");
async function O0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i;
	(t.width || t.height) && (t.height = (t.height ?? 0) - o * 2, t.height < 5 && (t.height = 5), t.width = (t.width ?? 0) - a * 2, t.width < 15 && (t.width = 15));
	let { shapeSvg: s, bbox: c } = await Y(e, t, Z(t)), l = (t?.width ? t?.width : c.width) + a * 2, u = (t?.height ? t?.height : c.height) + o * 2, { cssStyles: d } = t, f = J.svg(s), p = K(t, {});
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
	], h = Q(m), g = f.path(h, p), _ = s.insert(() => g, ":first-child");
	return _.attr("class", "basic label-container outer-path"), d && t.look !== "handDrawn" && _.selectChildren("path").attr("style", d), r && t.look !== "handDrawn" && _.selectChildren("path").attr("style", r), X(t, _), t.intersect = function(e) {
		return $.polygon(t, m, e);
	}, s;
}
r(O0, "trapezoidalPentagon");
var k0 = 10, A0 = 10;
async function j0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? i * 2 : i;
	(t.width || t.height) && (t.width = ((t?.width ?? 0) - a) / 2, t.width < A0 && (t.width = A0), t.height = t?.height ?? 0, t.height < k0 && (t.height = k0));
	let { shapeSvg: o, bbox: s, label: l } = await Y(e, t, Z(t)), u = An(V().flowchart?.htmlLabels), d = (t?.width ? t?.width : s.width) + a, f = t?.height ? t?.height : d + s.height, p = f, m = [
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
	], { cssStyles: h } = t, g = J.svg(o), _ = K(t, {});
	t.look !== "handDrawn" && (_.roughness = 0, _.fillStyle = "solid");
	let v = Q(m), y = g.path(v, _), b = o.insert(() => y, ":first-child").attr("transform", `translate(${-f / 2}, ${f / 2})`).attr("class", "outer-path");
	return h && t.look !== "handDrawn" && b.selectChildren("path").attr("style", h), r && t.look !== "handDrawn" && b.selectChildren("path").attr("style", r), t.width = d, t.height = f, X(t, b), l.attr("transform", `translate(${-s.width / 2 - (s.x - (s.left ?? 0))}, ${f / 2 - (s.height + (t.padding ?? 0) / (u ? 2 : 1) - (s.y - (s.top ?? 0)))})`), t.intersect = function(e) {
		return c.info("Triangle intersect", t, m, e), $.polygon(t, m, e);
	}, o;
}
r(j0, "triangle");
async function M0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 12 : i, s = !0;
	(t.width || t.height) && (s = !1, t.width = (t?.width ?? 0) - a * 2, t.width < 10 && (t.width = 10), t.height = (t?.height ?? 0) - o * 2, t.height < 10 && (t.height = 10));
	let { shapeSvg: c, bbox: l, label: u } = await Y(e, t, Z(t)), d = (t?.width ? t?.width : l.width) + (a ?? 0) * 2, f = (t?.height ? t?.height : l.height) + (o ?? 0) * 2, p = t.look === "neo" ? f / 4 : f / 8, m = f + (s ? p : -p), { cssStyles: h } = t, g = 14 - d, _ = g > 0 ? g / 2 : 0, v = J.svg(c), y = K(t, {});
	t.look !== "handDrawn" && (y.roughness = 0, y.fillStyle = "solid");
	let b = [
		{
			x: -d / 2 - _,
			y: m / 2
		},
		...Fg(-d / 2 - _, m / 2, d / 2 + _, m / 2, p, .8),
		{
			x: d / 2 + _,
			y: -m / 2
		},
		{
			x: -d / 2 - _,
			y: -m / 2
		}
	], x = Q(b), S = v.path(x, y), C = c.insert(() => S, ":first-child");
	return C.attr("class", "basic label-container outer-path"), h && t.look !== "handDrawn" && C.selectAll("path").attr("style", h), r && t.look !== "handDrawn" && C.selectAll("path").attr("style", r), C.attr("transform", `translate(0,${-p / 2})`), u.attr("transform", `translate(${-d / 2 + (t.padding ?? 0) - (l.x - (l.left ?? 0))},${-f / 2 + (t.padding ?? 0) - p - (l.y - (l.top ?? 0))})`), X(t, C), t.intersect = function(e) {
		return $.polygon(t, b, e);
	}, c;
}
r(M0, "waveEdgedRectangle");
async function N0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.padding ?? 0, a = t.look === "neo" ? 16 : i, o = t.look === "neo" ? 20 : i;
	if (t.width || t.height) {
		t.width = t?.width ?? 0, t.width < 20 && (t.width = 20), t.height = t?.height ?? 0, t.height < 10 && (t.height = 10);
		let e = Math.min(t.height * .2, t.height / 4);
		t.height = Math.ceil(t.height - o - 20 / 9 * e), t.width -= a * 2;
	}
	let { shapeSvg: s, bbox: c } = await Y(e, t, Z(t)), l = (t?.width ? t?.width : c.width) + a * 2, u = (t?.height ? t?.height : c.height) + o, d = u / 8, f = u + d * 2, { cssStyles: p } = t, m = J.svg(s), h = K(t, {});
	t.look !== "handDrawn" && (h.roughness = 0, h.fillStyle = "solid");
	let g = [
		{
			x: -l / 2,
			y: f / 2
		},
		...Fg(-l / 2, f / 2, l / 2, f / 2, d, 1),
		{
			x: l / 2,
			y: -f / 2
		},
		...Fg(l / 2, -f / 2, -l / 2, -f / 2, d, -1)
	], _ = Q(g), v = m.path(_, h), y = s.insert(() => v, ":first-child");
	return y.attr("class", "basic label-container"), p && t.look !== "handDrawn" && y.selectAll("path").attr("style", p), r && t.look !== "handDrawn" && y.selectAll("path").attr("style", r), X(t, y), t.intersect = function(e) {
		return $.polygon(t, g, e);
	}, s;
}
r(N0, "waveRectangle");
var P0 = 10;
async function F0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t.look === "neo" ? 16 : t.padding ?? 0, a = t.look === "neo" ? 12 : t.padding ?? 0;
	(t.width || t.height) && (t.width = Math.max((t?.width ?? 0) - i * 2 - P0, 10), t.height = Math.max((t?.height ?? 0) - a * 2 - P0, 10));
	let { shapeSvg: o, bbox: s, label: c } = await Y(e, t, Z(t)), l = (t?.width ? t?.width : s.width) + i * 2 + P0, u = (t?.height ? t?.height : s.height) + a * 2 + P0, d = l - P0, f = u - P0, p = -d / 2, m = -f / 2, { cssStyles: h } = t, g = J.svg(o), _ = K(t, {}), v = [
		{
			x: p - P0,
			y: m - P0
		},
		{
			x: p - P0,
			y: m + f
		},
		{
			x: p + d,
			y: m + f
		},
		{
			x: p + d,
			y: m - P0
		}
	], y = `M${p - P0},${m - P0} L${p + d},${m - P0} L${p + d},${m + f} L${p - P0},${m + f} L${p - P0},${m - P0}
                M${p - P0},${m} L${p + d},${m}
                M${p},${m - P0} L${p},${m + f}`;
	t.look !== "handDrawn" && (_.roughness = 0, _.fillStyle = "solid");
	let b = g.path(y, _), x = o.insert(() => b, ":first-child");
	return x.attr("transform", `translate(${P0 / 2}, ${P0 / 2})`), x.attr("class", "basic label-container outer-path"), h && t.look !== "handDrawn" && x.selectAll("path").attr("style", h), r && t.look !== "handDrawn" && x.selectAll("path").attr("style", r), c.attr("transform", `translate(${-(s.width / 2) + P0 / 2 - (s.x - (s.left ?? 0))}, ${-(s.height / 2) + P0 / 2 - (s.y - (s.top ?? 0))})`), X(t, x), t.intersect = function(e) {
		return $.polygon(t, v, e);
	}, o;
}
r(F0, "windowPane");
var I0 = /* @__PURE__ */ new Set(["redux-color", "redux-dark-color"]), L0 = /* @__PURE__ */ new Set([
	"redux",
	"redux-dark",
	"redux-color",
	"redux-dark-color"
]);
async function R0(e, t) {
	let n = t;
	n.alias && (t.label = n.alias);
	let { theme: r, themeVariables: i } = B(), { rowEven: a, rowOdd: o, nodeBorder: s, borderColorArray: c } = i;
	if (t.look === "handDrawn") {
		let { themeVariables: n } = B(), { background: r } = n;
		await R0(e, {
			...t,
			id: t.id + "-background",
			domId: (t.domId || t.id) + "-background",
			look: "default",
			cssStyles: ["stroke: none", `fill: ${r}`]
		});
	}
	let l = B();
	t.useHtmlLabels = l.htmlLabels;
	let u = l.er?.diagramPadding ?? 10, d = l.er?.entityPadding ?? 6, { cssStyles: f } = t, { labelStyles: p, nodeStyles: m } = G(t);
	if (n.attributes.length === 0 && t.label) {
		let i = {
			rx: 0,
			ry: 0,
			labelPaddingX: u,
			labelPaddingY: u * 1.5,
			classes: ""
		};
		Ff(t.label, l) + i.labelPaddingX * 2 < l.er.minEntityWidth && (t.width = l.er.minEntityWidth);
		let a = await z_(e, t, i);
		if (r != null && I0.has(r)) {
			let e = n.colorIndex ?? 0;
			a.attr("data-color-id", `color-${e % c.length}`);
		}
		if (!An(l.htmlLabels)) {
			let e = a.select("text"), t = e.node()?.getBBox();
			e.attr("transform", `translate(${-t.width / 2}, 0)`);
		}
		return a;
	}
	l.htmlLabels || (u *= 1.25, d *= 1.25);
	let h = Z(t);
	h ||= "node default";
	let g = e.insert("g").attr("class", h).attr("id", t.domId || t.id), _ = await z0(g, t.label ?? "", l, 0, 0, ["name"], p);
	_.height += d;
	let v = 0, y = [], b = [], x = 0, S = 0, C = 0, w = 0, T = !0, E = !0;
	for (let e of n.attributes) {
		let t = await z0(g, e.type, l, 0, v, ["attribute-type"], p);
		x = Math.max(x, t.width + u);
		let n = await z0(g, e.name, l, 0, v, ["attribute-name"], p);
		S = Math.max(S, n.width + u);
		let r = await z0(g, e.keys.join(), l, 0, v, ["attribute-keys"], p);
		C = Math.max(C, r.width + u);
		let i = await z0(g, e.comment, l, 0, v, ["attribute-comment"], p);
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
	let k = x + S + C + w, A = J.svg(g), j = K(t, {});
	t.look !== "handDrawn" && (j.roughness = 0, j.fillStyle = "solid");
	let ee = 0;
	b.length > 0 && (ee = b.reduce((e, t) => e + (t?.rowHeight ?? 0), 0));
	let M = Math.max(O.width + u * 2, t?.width || 0, k), te = Math.max((ee ?? 0) + _.height, t?.height || 0), N = -M / 2, P = -te / 2;
	if (g.selectAll("g:not(:first-child)").each((e, t, n) => {
		let r = H(n[t]), i = r.attr("transform"), a = 0, o = 0;
		if (i) {
			let e = RegExp(/translate\(([^,]+),([^)]+)\)/).exec(i);
			e && (a = parseFloat(e[1]), o = parseFloat(e[2]), r.attr("class").includes("attribute-name") ? a += x : r.attr("class").includes("attribute-keys") ? a += x + S : r.attr("class").includes("attribute-comment") && (a += x + S + C));
		}
		r.attr("transform", `translate(${N + u / 2 + a}, ${o + P + _.height + d / 2})`);
	}), g.select(".name").attr("transform", "translate(" + -_.width / 2 + ", " + (P + d / 2) + ")"), r != null && I0.has(r)) {
		let e = n.colorIndex ?? 0;
		g.attr("data-color-id", `color-${e % c.length}`);
	}
	let ne = A.rectangle(N, P, M, te, j), re = g.insert(() => ne, ":first-child").attr("class", "outer-path").attr("style", f.join(""));
	y.push(0);
	for (let [e, t] of b.entries()) {
		let n = (e + 1) % 2 == 0 && t.yOffset !== 0, r = A.rectangle(N, _.height + P + t?.yOffset, M, t?.rowHeight, {
			...j,
			fill: n ? a : o,
			stroke: s
		});
		g.insert(() => r, "g.label").attr("style", f.join("")).attr("class", `row-rect-${n ? "even" : "odd"}`);
	}
	let ie = 1e-4, F = B0(N, _.height + P, M + N, _.height + P, ie), ae = A.polygon(F.map((e) => [e.x, e.y]), j);
	if (g.insert(() => ae).attr("class", "divider"), F = B0(x + N, _.height + P, x + N, te + P, ie), ae = A.polygon(F.map((e) => [e.x, e.y]), j), g.insert(() => ae).attr("class", "divider"), T) {
		let e = x + S + N;
		F = B0(e, _.height + P, e, te + P, ie), ae = A.polygon(F.map((e) => [e.x, e.y]), j), g.insert(() => ae).attr("class", "divider");
	}
	if (E) {
		let e = x + S + C + N;
		F = B0(e, _.height + P, e, te + P, ie), ae = A.polygon(F.map((e) => [e.x, e.y]), j), g.insert(() => ae).attr("class", "divider");
	}
	for (let e of y) {
		let t = _.height + P + e;
		F = B0(N, t, M + N, t, ie), ae = A.polygon(F.map((e) => [e.x, e.y]), j), g.insert(() => ae).attr("class", "divider");
	}
	if (X(t, re), m && t.look !== "handDrawn") {
		if (r != null && L0.has(r)) g.selectAll("path").attr("style", m);
		else {
			let e = m.split(";")?.filter((e) => e.includes("stroke"))?.map((e) => `${e}`).join("; ");
			g.selectAll("path").attr("style", e ?? ""), g.selectAll(".row-rect-even path").attr("style", m);
		}
	}
	return t.intersect = function(e) {
		return $.rect(t, e);
	}, g;
}
r(R0, "erBox");
async function z0(e, t, n, r = 0, i = 0, a = [], o = "") {
	let s = e.insert("g").attr("class", `label ${a.join(" ")}`).attr("transform", `translate(${r}, ${i})`).attr("style", o);
	t !== gr(t) && (t = gr(t), t = t.replaceAll("<", "&lt;").replaceAll(">", "&gt;"));
	let c = s.node().appendChild(await ih(s, t, {
		width: Ff(t, n) + 100,
		style: o,
		useHtmlLabels: n.htmlLabels
	}, n));
	if (t.includes("&lt;") || t.includes("&gt;")) {
		let e = c.children[0];
		for (e.textContent = e.textContent.replaceAll("&lt;", "<").replaceAll("&gt;", ">"); e.childNodes[0];) e = e.childNodes[0], e.textContent = e.textContent.replaceAll("&lt;", "<").replaceAll("&gt;", ">");
	}
	let l = c.getBBox();
	if (An(n.htmlLabels)) {
		let e = c.children[0];
		e.style.textAlign = "start";
		let t = H(c);
		l = e.getBoundingClientRect(), t.attr("width", l.width), t.attr("height", l.height);
	}
	return l;
}
r(z0, "addText");
function B0(e, t, n, r, i) {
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
r(B0, "lineToPolygon");
async function V0(e, t, n, r, i = n.class.padding ?? 12) {
	let a = r ? 0 : 3, o = e.insert("g").attr("class", Z(t)).attr("id", t.domId || t.id), s = null, c = null, l = null, u = null, d = 0, f = 0, p = 0;
	if (s = o.insert("g").attr("class", "annotation-group text"), t.annotations.length > 0) {
		let e = t.annotations[0];
		await H0(s, { text: `\xAB${e}\xBB` }, 0), d = s.node().getBBox().height;
	}
	c = o.insert("g").attr("class", "label-group text"), await H0(c, t, 0, ["font-weight: bolder"]);
	let m = c.node().getBBox();
	f = m.height, l = o.insert("g").attr("class", "members-group text");
	let h = 0;
	for (let e of t.members) {
		let t = await H0(l, e, h, [e.parseClassifier()]);
		h += t + a;
	}
	p = l.node().getBBox().height, p <= 0 && (p = i / 2), u = o.insert("g").attr("class", "methods-group text");
	let g = 0;
	for (let e of t.methods) {
		let t = await H0(u, e, g, [e.parseClassifier()]);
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
r(V0, "textHelper");
async function H0(e, t, n, r = []) {
	let i = e.insert("g").attr("class", "label").attr("style", r.join("; ")), a = B(), o = "useHtmlLabels" in t ? t.useHtmlLabels : An(a.htmlLabels) ?? !0, s = "";
	s = "text" in t ? t.text : t.label, !o && s.startsWith("\\") && (s = s.substring(1)), Sr(s) && (o = !0);
	let c = await ih(i, Qr(qf(s)), {
		width: Ff(s, a) + 50,
		classes: "markdown-node-label",
		useHtmlLabels: o
	}, a), l, u = 1;
	if (o) {
		let e = c.children[0], t = H(c);
		u = e.innerHTML.split("<br>").length, e.innerHTML.includes("</math>") && (u += e.innerHTML.split("<mrow>").length - 1), await Og(e), l = e.getBoundingClientRect(), t.attr("width", l.width), t.attr("height", l.height);
	} else {
		r.includes("font-weight: bolder") && H(c).selectAll("tspan").attr("font-weight", ""), u = c.children.length;
		let e = c.children[0];
		(c.textContent === "" || c.textContent.includes("&gt")) && (e.textContent = s[0] + s.substring(1).replaceAll("&gt;", ">").replaceAll("&lt;", "<").trim(), s[1] === " " && (e.textContent = e.textContent[0] + " " + e.textContent.substring(1))), e.textContent === "undefined" && (e.textContent = ""), l = c.getBBox();
	}
	return i.attr("transform", "translate(0," + (-l.height / (2 * u) + n) + ")"), l.height;
}
r(H0, "addText");
async function U0(e, t) {
	let n = V(), { theme: r, themeVariables: i } = n, { useGradient: a, borderColorArray: o } = i, s = n.class.padding ?? 12, c = s, l = t.useHtmlLabels ?? An(n.htmlLabels) ?? !0, u = t;
	u.annotations = u.annotations ?? [], u.members = u.members ?? [], u.methods = u.methods ?? [];
	let { shapeSvg: d, bbox: f } = await V0(e, t, n, l, c);
	xh(d, t.colorIndex, r, o);
	let { labelStyles: p, nodeStyles: m } = G(t);
	t.labelStyle = p, t.cssStyles = u.styles || "";
	let h = u.styles?.join(";") || m || "";
	t.cssStyles ||= h.replaceAll("!important", "").split(";");
	let g = u.members.length === 0 && u.methods.length === 0 && !n.class?.hideEmptyMembersBox, _ = J.svg(d), v = K(t, {});
	t.look !== "handDrawn" && (v.roughness = 0, v.fillStyle = "solid");
	let y = Math.max(t.width ?? 0, f.width), b = Math.max(t.height ?? 0, f.height), x = (t.height ?? 0) > f.height;
	u.members.length === 0 && u.methods.length === 0 ? b += c : u.members.length > 0 && u.methods.length === 0 && (b += c * 2);
	let S = -y / 2, C = -b / 2, w = g ? s * 2 : u.members.length === 0 && u.methods.length === 0 ? -s : 0;
	x && (w = s * 2);
	let T = _.rectangle(S - s, C - s - (g ? s : u.members.length === 0 && u.methods.length === 0 ? -s / 2 : 0), y + 2 * s, b + 2 * s + w, v), E = d.insert(() => T, ":first-child");
	E.attr("class", "basic label-container outer-path");
	let D = E.node().getBBox(), O = d.select(".annotation-group").node().getBBox().height - (g ? s / 2 : 0) || 0, k = d.select(".label-group").node().getBBox().height - (g ? s / 2 : 0) || 0, A = d.select(".members-group").node().getBBox().height - (g ? s / 2 : 0) || 0, j = (O + k + C + s - (C - s - (g ? s : u.members.length === 0 && u.methods.length === 0 ? -s / 2 : 0))) / 2;
	if (d.selectAll(".text").each((e, t, r) => {
		let i = H(r[t]), a = i.attr("transform"), o = 0;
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
	return X(t, E), t.intersect = function(e) {
		return $.rect(t, e);
	}, d;
}
r(U0, "classBox");
async function W0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let i = t, a = t, o = "verifyMethod" in t, s = Z(t), c = V(), { themeVariables: l } = c, { borderColorArray: u, requirementEdgeLabelBackground: d } = l, f = c.layout === "elk" ? "start" : "center", p = e.insert("g").attr("class", s).attr("id", t.domId ?? t.id), m;
	m = o ? await G0(p, `&lt;&lt;${i.type}&gt;&gt;`, 0, t.labelStyle) : await G0(p, "&lt;&lt;Element&gt;&gt;", 0, t.labelStyle);
	let h = m, g = await G0(p, i.name, h, t.labelStyle + "; font-weight: bold;");
	if (h += g + 20, o) {
		let e = await G0(p, `${i.requirementId ? `ID: ${i.requirementId}` : ""}`, h, t.labelStyle, f);
		h += e;
		let n = await G0(p, `${i.text ? `Text: ${i.text}` : ""}`, h, t.labelStyle, f);
		h += n;
		let r = await G0(p, `${i.risk ? `Risk: ${i.risk}` : ""}`, h, t.labelStyle, f);
		h += r, await G0(p, `${i.verifyMethod ? `Verification: ${i.verifyMethod}` : ""}`, h, t.labelStyle, f);
	} else {
		let e = await G0(p, `${a.type ? `Type: ${a.type}` : ""}`, h, t.labelStyle, f);
		h += e, await G0(p, `${a.docRef ? `Doc Ref: ${a.docRef}` : ""}`, h, t.labelStyle, f);
	}
	let _ = (p.node()?.getBBox().width ?? 200) + 20, v = (p.node()?.getBBox().height ?? 200) + 20, y = -_ / 2, b = -v / 2, x = J.svg(p), S = K(t, {});
	t.look !== "handDrawn" && (S.roughness = 0, S.fillStyle = "solid");
	let C = x.rectangle(y, b, _, v, S), w = p.insert(() => C, ":first-child");
	if (w.attr("class", "basic label-container outer-path").attr("style", r), u?.length) {
		let e = t.colorIndex ?? 0;
		p.attr("data-color-id", `color-${e % u.length}`);
	}
	if (p.selectAll(".label").each((e, t, n) => {
		let r = H(n[t]), i = r.attr("transform"), a = 0, o = 0;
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
	return X(t, w), t.intersect = function(e) {
		return $.rect(t, e);
	}, r && t.look !== "handDrawn" && (d || u?.length) && p.selectAll("path").attr("style", r), p;
}
r(W0, "requirementBox");
async function G0(e, t, n, r = "", i = "center") {
	if (t === "") return 0;
	let a = e.insert("g").attr("class", "label").attr("style", r), o = V(), s = o.htmlLabels ?? !0, c = await ih(a, Qr(qf(t)), {
		width: Ff(t, o) + 50,
		classes: "markdown-node-label",
		useHtmlLabels: s,
		style: r
	}, o), l;
	if (s) {
		let e = c.children[0], t = H(c);
		i === "start" && H(e).style("text-align", "left"), l = e.getBoundingClientRect(), t.attr("width", l.width), t.attr("height", l.height);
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
r(G0, "addText");
var K0 = /* @__PURE__ */ r((e) => {
	switch (e) {
		case "Very High": return "red";
		case "High": return "orange";
		case "Medium": return null;
		case "Low": return "blue";
		case "Very Low": return "lightblue";
	}
}, "colorFromPriority");
async function q0(e, t, { config: n }) {
	let { labelStyles: r, nodeStyles: i } = G(t);
	t.labelStyle = r || "";
	let a = t.width;
	t.width = (t.width ?? 200) - 10;
	let { shapeSvg: o, bbox: s, label: c } = await Y(e, t, Z(t)), l = t.padding || 10, u = "", d;
	"ticket" in t && t.ticket && n?.kanban?.ticketBaseUrl && (u = n?.kanban?.ticketBaseUrl.replace("#TICKET#", t.ticket), d = o.insert("svg:a", ":first-child").attr("class", "kanban-ticket-link").attr("xlink:href", u).attr("target", "_blank"));
	let f = {
		useHtmlLabels: t.useHtmlLabels,
		labelStyle: t.labelStyle || "",
		width: t.width,
		img: t.img,
		padding: t.padding || 8,
		centerLabel: !1
	}, p, m;
	d ? {label: p, bbox: m} = await Pg(d, "ticket" in t && t.ticket || "", f) : {label: p, bbox: m} = await Pg(o, "ticket" in t && t.ticket || "", f);
	let { label: h, bbox: g } = await Pg(o, "assigned" in t && t.assigned || "", f);
	t.width = a;
	let _ = t?.width || 0, v = Math.max(m.height, g.height) / 2, y = Math.max(s.height + 20, t?.height || 0) + v, b = -_ / 2, x = -y / 2;
	c.attr("transform", "translate(" + (l - _ / 2) + ", " + (-v - s.height / 2) + ")"), p.attr("transform", "translate(" + (l - _ / 2) + ", " + (-v + s.height / 2) + ")"), h.attr("transform", "translate(" + (l + _ / 2 - g.width - 20) + ", " + (-v + s.height / 2) + ")");
	let S, { rx: C, ry: w } = t, { cssStyles: T } = t;
	if (t.look === "handDrawn") {
		let e = J.svg(o), n = K(t, {}), r = C || w ? e.path(Yg(b, x, _, y, C || 0), n) : e.rectangle(b, x, _, y, n);
		S = o.insert(() => r, ":first-child"), S.attr("class", "basic label-container").attr("style", T || null);
	} else {
		S = o.insert("rect", ":first-child"), S.attr("class", "basic label-container __APA__").attr("style", i).attr("rx", C ?? 5).attr("ry", w ?? 5).attr("x", b).attr("y", x).attr("width", _).attr("height", y);
		let e = "priority" in t && t.priority;
		if (e) {
			let t = o.append("line"), n = b + 2, r = x + Math.floor((C ?? 0) / 2), i = x + y - Math.floor((C ?? 0) / 2);
			t.attr("x1", n).attr("y1", r).attr("x2", n).attr("y2", i).attr("stroke-width", "4").attr("stroke", K0(e));
		}
	}
	return X(t, S), t.height = y, t.intersect = function(e) {
		return $.rect(t, e);
	}, o;
}
r(q0, "kanbanItem");
async function J0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, halfPadding: o, label: s } = await Y(e, t, Z(t)), l = a.width + 10 * o, u = a.height + 8 * o, d = .15 * l, { cssStyles: f } = t, p = a.width + 20, m = a.height + 20, h = Math.max(l, p), g = Math.max(u, m);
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
		let e = J.svg(i), n = K(t, {}), r = e.path(v, n);
		_ = i.insert(() => r, ":first-child"), _.attr("class", "basic label-container").attr("style", Yf(f));
	} else _ = i.insert("path", ":first-child").attr("class", "basic label-container").attr("style", r).attr("d", v);
	return _.attr("transform", `translate(${-h / 2}, ${-g / 2})`), X(t, _), t.calcIntersect = function(e, t) {
		return $.rect(e, t);
	}, t.intersect = function(e) {
		return c.info("Bang intersect", t, e), $.rect(t, e);
	}, i;
}
r(J0, "bang");
async function Y0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, halfPadding: o, label: s } = await Y(e, t, Z(t)), l = a.width + 2 * o, u = a.height + 2 * o, d = .15 * l, f = .25 * l, p = .35 * l, m = .2 * l, { cssStyles: h } = t, g, _ = `M0 0 
    a${d},${d} 0 0,1 ${l * .25},${-1 * l * .1}
    a${p},${p} 1 0,1 ${l * .4},${-1 * l * .1}
    a${f},${f} 1 0,1 ${l * .35},${l * .2}

    a${d},${d} 1 0,1 ${l * .15},${u * .35}
    a${m},${m} 1 0,1 ${-1 * l * .15},${u * .65}

    a${f},${d} 1 0,1 ${-1 * l * .25},${l * .15}
    a${p},${p} 1 0,1 ${-1 * l * .5},0
    a${d},${d} 1 0,1 ${-1 * l * .25},${-1 * l * .15}

    a${d},${d} 1 0,1 ${-1 * l * .1},${-1 * u * .35}
    a${m},${m} 1 0,1 ${l * .1},${-1 * u * .65}
  H0 V0 Z`;
	if (t.look === "handDrawn") {
		let e = J.svg(i), n = K(t, {}), r = e.path(_, n);
		g = i.insert(() => r, ":first-child"), g.attr("class", "basic label-container").attr("style", Yf(h));
	} else g = i.insert("path", ":first-child").attr("class", "basic label-container").attr("style", r).attr("d", _);
	return s.attr("transform", `translate(${-a.width / 2}, ${-a.height / 2})`), g.attr("transform", `translate(${-l / 2}, ${-u / 2})`), X(t, g), t.calcIntersect = function(e, t) {
		return $.rect(e, t);
	}, t.intersect = function(e) {
		return c.info("Cloud intersect", t, e), $.rect(t, e);
	}, i;
}
r(Y0, "cloud");
async function X0(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, halfPadding: o, label: s } = await Y(e, t, Z(t)), c = a.width + 8 * o, l = a.height + 2 * o, u = t.look === "neo" ? `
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
	return i.append("line").attr("class", "node-line-").attr("x1", -c / 2).attr("y1", l / 2).attr("x2", c / 2).attr("y2", l / 2), s.attr("transform", `translate(${-a.width / 2}, ${-a.height / 2})`), i.append(() => s.node()), X(t, d), t.calcIntersect = function(e, t) {
		return $.rect(e, t);
	}, t.intersect = function(e) {
		return $.rect(t, e);
	}, i;
}
r(X0, "defaultMindmapNode");
async function Z0(e, t) {
	return b_(e, t, { padding: t.padding ?? 0 });
}
r(Z0, "mindmapCircle");
var Q0 = 36, $0 = 50, ev = 100, tv = 80, nv = 6, rv = 16, iv = "bpmn", av = {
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
}, ov;
async function sv() {
	return ov ??= import("./bpmnIcons-APHXDYXF-CcM-CLEH.js").then(({ bpmnIcons: e }) => {
		rd(e.prefix) || nd([{
			name: e.prefix,
			icons: e
		}]);
	}), ov;
}
r(sv, "ensureBpmnIcons");
function cv(e) {
	let t = e.metadata?.dataDirection;
	return t === "input" || t === "output" ? t : void 0;
}
r(cv, "dataDirectionOf");
function lv(e) {
	return e.metadata?.isCollection === !0;
}
r(lv, "isCollectionData");
async function uv(e, t) {
	return await sv(), od(e, {
		height: t,
		width: t,
		fallbackPrefix: iv
	});
}
r(uv, "glyphSvg");
var dv = /* @__PURE__ */ r((e, t, n) => {
	let r = (t.x ?? 0) - (t.left ?? 0), i = (t.y ?? 0) - (t.top ?? 0);
	e.attr("transform", `translate(${-t.width / 2 - r},${n - t.height / 2 - i})`);
}, "positionLabelBelow"), fv = /* @__PURE__ */ r(async (e, t, n) => {
	if (!t) return;
	let r = e.append("g").attr("class", "bpmn-glyph");
	r.html(`<g>${await uv(t, n)}</g>`), r.attr("transform", `translate(${-n / 2}, ${-n / 2})`);
}, "appendGlyph"), pv = /* @__PURE__ */ r((e, t, n, r, i) => {
	i && (t.metadata = {
		...t.metadata ?? {},
		drawnExtent: i
	});
	let a = e.insert("rect", ":first-child").attr("class", "bpmn-bounds").attr("x", -n / 2).attr("y", -r / 2).attr("width", n).attr("height", r).attr("opacity", 0).attr("aria-hidden", "true");
	return X(t, a), a;
}, "reserveBounds"), mv = 8, hv = /* @__PURE__ */ r((e, t, n) => Math.min(Math.max(e, t), n), "clamp"), gv = /* @__PURE__ */ r((e, t, n, i, a) => {
	let o = e.x ?? 0, s = e.y ?? 0, c = t / 2, l = n / 2, u = i.x - o, d = i.y - s, f = a ?? (Math.abs(u) * l > Math.abs(d) * c ? u >= 0 ? "right" : "left" : d >= 0 ? "bottom" : "top"), p = /* @__PURE__ */ r((e) => Math.max(0, e - Math.min(mv, e / 2)), "reach");
	return f === "left" || f === "right" ? {
		x: o + (f === "right" ? c : -c),
		y: hv(i.y, s - p(l), s + p(l))
	} : {
		x: hv(i.x, o - p(c), o + p(c)),
		y: s + (f === "bottom" ? l : -l)
	};
}, "faceProjectIntersect"), _v = /* @__PURE__ */ r((e, t, n) => {
	let r = e.x ?? 0, i = e.y ?? 0, a = t / 2, o = n.x - r, s = n.y - i, c = a * .85;
	if (Math.abs(s) >= Math.abs(o)) {
		let e = hv(o, -c, c);
		return {
			x: r + e,
			y: i + Math.sign(s || 1) * Math.sqrt(a * a - e * e)
		};
	}
	let l = hv(s, -c, c);
	return {
		x: r + Math.sign(o || 1) * Math.sqrt(a * a - l * l),
		y: i + l
	};
}, "ringIntersect"), vv = /* @__PURE__ */ r((e, t, n, r) => {
	let i = e.x ?? 0, a = e.y ?? 0, o = t / 2, s = n / 2, c = r.x - i, l = r.y - a;
	return Math.abs(c) * s > Math.abs(l) * o ? {
		x: i + Math.sign(c) * o,
		y: a
	} : {
		x: i,
		y: a + Math.sign(l || 1) * s
	};
}, "faceCentreIntersect");
async function yv(e, t, n) {
	let r = t, { labelStyles: i, nodeStyles: a } = G(t);
	t.labelStyle = i;
	let { rings: o, strokeWidth: s } = av[n], c = Q0 / 2, { shapeSvg: l, bbox: u, label: d } = await Y(e, t, Z(t, `bpmn-event bpmn-event-${n}`)), f = l.insert("g", ":first-child").attr("class", "bpmn-event-body");
	f.attr("style", a);
	for (let e = 0; e < o; e++) f.append("circle").attr("class", e === 0 ? "bpmn-event-ring" : "bpmn-event-ring bpmn-event-ring-inner").attr("r", c - e * 3).style("stroke-width", `${s}px`);
	await fv(f, r.icon, rv);
	let p = u.height > 0 && !!t.label, m = Q0 + 2 * (p ? nv + u.height : 0), h = Math.max(Q0, p ? u.width : 0);
	return p && dv(d, u, c + nv + u.height / 2), pv(l, t, h, m, {
		width: Q0,
		height: Q0
	}), t.intersect = function(e) {
		return _v(t, Q0, e);
	}, l;
}
r(yv, "renderBpmnEvent");
async function bv(e, t) {
	return yv(e, t, "start");
}
r(bv, "bpmnStart");
async function xv(e, t) {
	return yv(e, t, "intermediate");
}
r(xv, "bpmnIntermediate");
async function Sv(e, t) {
	return yv(e, t, "boundary");
}
r(Sv, "bpmnBoundary");
async function Cv(e, t) {
	return yv(e, t, "end");
}
r(Cv, "bpmnEnd");
async function wv(e, t) {
	let n = t, { labelStyles: r, nodeStyles: i } = G(t);
	t.labelStyle = r;
	let a = $0 / 2, { shapeSvg: o, bbox: s, label: c } = await Y(e, t, Z(t, "bpmn-gateway")), l = o.insert("g", ":first-child").attr("class", "bpmn-gateway-body");
	l.append("polygon").attr("class", "bpmn-gateway-diamond").attr("points", `0,${-a} ${a},0 0,${a} ${-a},0`).attr("style", i), await fv(l, n.icon, rv + 2);
	let u = s.height > 0 && !!t.label, d = $0 + 2 * (u ? nv + s.height : 0), f = Math.max($0, u ? s.width : 0);
	return u && dv(c, s, a + nv + s.height / 2), pv(o, t, f, d, {
		width: $0,
		height: $0
	}), t.intersect = function(e) {
		return vv(t, $0, $0, e);
	}, o;
}
r(wv, "bpmnGateway");
async function Tv(e, t) {
	let n = t, { labelStyles: r, nodeStyles: i } = G(t);
	t.labelStyle = r;
	let { shapeSvg: a, bbox: o, label: s } = await Y(e, t, Z(t, "bpmn-activity")), c = n.markers ?? [], l = n.icon, u = l ? rv + 6 : 10, d = c.length > 0 ? rv + 4 : 10, f = Math.max(ev, o.width + 16), p = Math.max(tv, o.height + u + d), m = a.insert("g", ":first-child").attr("class", "bpmn-activity-body");
	if (m.append("rect").attr("class", "bpmn-activity-rect").attr("x", -f / 2).attr("y", -p / 2).attr("width", f).attr("height", p).attr("rx", 10).attr("ry", 10).attr("style", i), l) {
		let e = m.append("g").attr("class", "bpmn-activity-icon");
		e.html(`<g>${await uv(l, rv)}</g>`), e.attr("transform", `translate(${-f / 2 + 6}, ${-p / 2 + 6})`);
	}
	if (c.length > 0) {
		let e = m.append("g").attr("class", "bpmn-activity-markers"), t = rv - 2, n = c.length * t;
		for (let [r, i] of c.entries()) {
			let a = e.append("g");
			a.html(`<g>${await uv(i, t)}</g>`), a.attr("transform", `translate(${-n / 2 + r * t}, 0)`);
		}
		e.attr("transform", `translate(0, ${p / 2 - t - 3})`);
	}
	return o.height > 0 && dv(s, o, (-p / 2 + u + (p / 2 - d)) / 2), X(t, m), t.intersect = function(e) {
		return gv(t, f, p, e);
	}, a;
}
r(Tv, "bpmnActivity");
var Ev = 36, Dv = 50, Ov = 10;
async function kv(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await Y(e, t, Z(t, "bpmn-data-object")), s = i.insert("g", ":first-child").attr("class", "bpmn-data-body"), c = -Ev / 2, l = -Dv / 2, u = Ev / 2, d = Dv / 2;
	s.append("path").attr("class", "bpmn-data-page").attr("d", `M${c},${l} H${u - Ov} L${u},${l + Ov} V${d} H${c} Z`).attr("style", r), s.append("path").attr("class", "bpmn-data-fold").attr("d", `M${u - Ov},${l} V${l + Ov} H${u}`);
	let f = cv(t);
	f && s.append("path").attr("class", `bpmn-data-arrow bpmn-data-arrow-${f}`).attr("d", `M${c + 4},${l + 9} h7 v-3 l5,4.5 -5,4.5 v-3 h-7 Z`), lv(t) && s.append("path").attr("class", "bpmn-data-collection").attr("d", `M-4,${d - 11} v9 M0,${d - 11} v9 M4,${d - 11} v9`);
	let p = a.height > 0 && !!t.label, m = Dv + 2 * (p ? nv + a.height : 0), h = Math.max(Ev, p ? a.width : 0);
	return p && dv(o, a, Dv / 2 + nv + a.height / 2), pv(i, t, h, m, {
		width: Ev,
		height: Dv
	}), t.intersect = function(e) {
		return gv(t, Ev, Dv, e);
	}, i;
}
r(kv, "bpmnDataObject");
var Av = 50;
async function jv(e, t) {
	let { labelStyles: n, nodeStyles: r } = G(t);
	t.labelStyle = n;
	let { shapeSvg: i, bbox: a, label: o } = await Y(e, t, Z(t, "bpmn-data-store")), s = i.insert("g", ":first-child").attr("class", "bpmn-data-body"), c = Av / 2;
	s.append("path").attr("class", "bpmn-store-body").attr("d", `M${-c},${-c + 6} a${c},6 0 0 1 ${Av},0 V${c - 6} a${c},6 0 0 1 ${-Av},0 Z`).attr("style", r);
	for (let e of [
		0,
		5,
		10
	]) s.append("path").attr("class", "bpmn-store-rings").attr("d", `M${-c},${-c + 6 + e} a${c},6 0 0 0 ${Av},0`);
	let l = a.height > 0 && !!t.label, u = Av + 2 * (l ? nv + a.height : 0), d = Math.max(Av, l ? a.width : 0);
	return l && dv(o, a, c + nv + a.height / 2), pv(i, t, d, u, {
		width: Av,
		height: Av
	}), t.intersect = function(e) {
		return gv(t, Av, Av, e);
	}, i;
}
r(jv, "bpmnDataStore");
async function Mv(e, t) {
	let { labelStyles: n } = G(t);
	t.labelStyle = n, t.wrappingWidth = 160;
	let { shapeSvg: r, bbox: i, label: a } = await Y(e, t, Z(t, "bpmn-annotation")), o = Math.max(28, i.height + 16), s = i.width + 16 + 6, c = t.metadata?.attachFace === "right" ? "right" : "left";
	r.insert("g", ":first-child").attr("class", "bpmn-annotation-body").append("path").attr("class", "bpmn-annotation-bracket").attr("d", c === "right" ? `M${s / 2 - 6},${-o / 2} h6 V${o / 2} h-6` : `M${-s / 2 + 6},${-o / 2} h-6 V${o / 2} h6`);
	let l = c === "right" ? -s / 2 + 8 : -s / 2 + 8 + 6;
	return a.attr("transform", `translate(${l - (i.x ?? 0) + (i.left ?? 0)},${-i.height / 2 - ((i.y ?? 0) - (i.top ?? 0))})`), pv(r, t, s, o), t.intersect = function(e) {
		return gv(t, s, o, e, c);
	}, r;
}
r(Mv, "bpmnAnnotation");
var Nv = [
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
		handler: c0
	},
	{
		semanticName: "Event",
		name: "Rounded Rectangle",
		shortName: "rounded",
		description: "Represents an event",
		aliases: ["event"],
		internalAliases: ["roundedRect"],
		handler: i0
	},
	{
		semanticName: "Terminal Point",
		name: "Stadium",
		shortName: "stadium",
		description: "Terminal point",
		aliases: ["terminal", "pill"],
		handler: d0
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
		handler: g0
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
		handler: R_
	},
	{
		semanticName: "Data Store",
		name: "Data Store",
		shortName: "datastore",
		description: "Data flow diagram data store",
		aliases: ["data-store"],
		handler: B_
	},
	{
		semanticName: "Folder",
		name: "Folder",
		shortName: "folder",
		description: "Folder or directory",
		aliases: ["directory"],
		handler: J_
	},
	{
		semanticName: "Bucket",
		name: "Bucket",
		shortName: "bucket",
		description: "Object storage bucket",
		handler: t_
	},
	{
		semanticName: "Console",
		name: "Console (terminal window)",
		shortName: "console",
		description: "Terminal or console window",
		handler: S_
	},
	{
		semanticName: "Browser",
		name: "Browser",
		shortName: "browser",
		description: "Browser window",
		handler: g_
	},
	{
		semanticName: "Person",
		name: "Person",
		shortName: "person",
		description: "Person (circular head above a rounded body)",
		handler: M_
	},
	{
		semanticName: "Start",
		name: "Circle",
		shortName: "circle",
		description: "Starting point",
		aliases: ["circ"],
		handler: b_
	},
	{
		semanticName: "Bang",
		name: "Bang",
		shortName: "bang",
		description: "Bang",
		aliases: ["bang"],
		handler: J0
	},
	{
		semanticName: "Cloud",
		name: "Cloud",
		shortName: "cloud",
		description: "cloud",
		aliases: ["cloud"],
		handler: Y0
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
		handler: t0
	},
	{
		semanticName: "Prepare Conditional",
		name: "Hexagon",
		shortName: "hex",
		description: "Preparation or condition step",
		aliases: ["hexagon", "prepare"],
		handler: Q_
	},
	{
		semanticName: "Data Input/Output",
		name: "Lean Right",
		shortName: "lean-r",
		description: "Represents input or output",
		aliases: ["lean-right", "in-out"],
		internalAliases: ["lean_right"],
		handler: c1
	},
	{
		semanticName: "Data Input/Output",
		name: "Lean Left",
		shortName: "lean-l",
		description: "Represents output or input",
		aliases: ["lean-left", "out-in"],
		internalAliases: ["lean_left"],
		handler: s1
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
		handler: D0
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
		handler: a1
	},
	{
		semanticName: "Stop",
		name: "Double Circle",
		shortName: "dbl-circ",
		description: "Represents a stop point",
		aliases: ["double-circle"],
		internalAliases: ["doublecircle"],
		handler: H_
	},
	{
		semanticName: "Text Block",
		name: "Text Block",
		shortName: "text",
		description: "Text block",
		handler: b0
	},
	{
		semanticName: "Card",
		name: "Notched Rectangle",
		shortName: "notch-rect",
		description: "Represents a card",
		aliases: ["card", "notched-rectangle"],
		handler: v_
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
		handler: o0
	},
	{
		semanticName: "Start",
		name: "Small Circle",
		shortName: "sm-circ",
		description: "Small starting point",
		aliases: ["start", "small-circle"],
		internalAliases: ["stateStart"],
		handler: m0
	},
	{
		semanticName: "Stop",
		name: "Framed Circle",
		shortName: "fr-circ",
		description: "Stop point",
		aliases: ["stop", "framed-circle"],
		internalAliases: ["stateEnd"],
		handler: p0
	},
	{
		semanticName: "Fork/Join",
		name: "Filled Rectangle",
		shortName: "fork",
		description: "Fork or join in process flow",
		aliases: ["join"],
		internalAliases: ["forkJoin"],
		handler: Y_
	},
	{
		semanticName: "Collate",
		name: "Hourglass",
		shortName: "hourglass",
		description: "Represents a collate operation",
		aliases: ["hourglass", "collate"],
		handler: $_
	},
	{
		semanticName: "Comment",
		name: "Curly Brace",
		shortName: "brace",
		description: "Adds a comment",
		aliases: ["comment", "brace-l"],
		handler: E_
	},
	{
		semanticName: "Comment Right",
		name: "Curly Brace",
		shortName: "brace-r",
		description: "Adds a comment",
		handler: O_
	},
	{
		semanticName: "Comment with braces on both sides",
		name: "Curly Braces",
		shortName: "braces",
		description: "Adds a comment",
		handler: A_
	},
	{
		semanticName: "Com Link",
		name: "Lightning Bolt",
		shortName: "bolt",
		description: "Communication link",
		aliases: ["com-link", "lightning-bolt"],
		handler: l1
	},
	{
		semanticName: "Document",
		name: "Document",
		shortName: "doc",
		description: "Represents a document",
		aliases: ["doc", "document"],
		handler: M0
	},
	{
		semanticName: "Delay",
		name: "Half-Rounded Rectangle",
		shortName: "delay",
		description: "Represents a delay",
		aliases: ["half-rounded-rectangle"],
		handler: X_
	},
	{
		semanticName: "Direct Access Storage",
		name: "Horizontal Cylinder",
		shortName: "h-cyl",
		description: "Direct access storage",
		aliases: ["das", "horizontal-cylinder"],
		handler: E0
	},
	{
		semanticName: "Disk Storage",
		name: "Lined Cylinder",
		shortName: "lin-cyl",
		description: "Disk storage",
		aliases: ["disk", "lined-cylinder"],
		handler: h1
	},
	{
		semanticName: "Display",
		name: "Curved Trapezoid",
		shortName: "curv-trap",
		description: "Represents a display",
		aliases: ["curved-trapezoid", "display"],
		handler: j_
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
		handler: V_
	},
	{
		semanticName: "Extract",
		name: "Triangle",
		shortName: "tri",
		description: "Extraction process",
		aliases: ["extract", "triangle"],
		handler: j0
	},
	{
		semanticName: "Internal Storage",
		name: "Window Pane",
		shortName: "win-pane",
		description: "Internal storage",
		aliases: ["internal-storage", "window-pane"],
		handler: F0
	},
	{
		semanticName: "Junction",
		name: "Filled Circle",
		shortName: "f-circ",
		description: "Junction point",
		aliases: ["junction", "filled-circle"],
		handler: W_
	},
	{
		semanticName: "Loop Limit",
		name: "Trapezoidal Pentagon",
		shortName: "notch-pent",
		description: "Loop limit step",
		aliases: ["loop-limit", "notched-pentagon"],
		handler: O0
	},
	{
		semanticName: "Manual File",
		name: "Flipped Triangle",
		shortName: "flip-tri",
		description: "Manual file operation",
		aliases: ["manual-file", "flipped-triangle"],
		handler: q_
	},
	{
		semanticName: "Manual Input",
		name: "Sloped Rectangle",
		shortName: "sl-rect",
		description: "Manual input step",
		aliases: ["manual-input", "sloped-rectangle"],
		handler: s0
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
		handler: Q1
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
		handler: Z1
	},
	{
		semanticName: "Stored Data",
		name: "Bow Tie Rectangle",
		shortName: "bow-rect",
		description: "Stored data",
		aliases: ["stored-data", "bow-tie-rectangle"],
		handler: e_
	},
	{
		semanticName: "Summary",
		name: "Crossed Circle",
		shortName: "cross-circ",
		description: "Summary",
		aliases: ["summary", "crossed-circle"],
		handler: w_
	},
	{
		semanticName: "Tagged Document",
		name: "Tagged Document",
		shortName: "tag-doc",
		description: "Tagged document",
		aliases: ["tag-doc", "tagged-document"],
		handler: y0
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
		handler: v0
	},
	{
		semanticName: "Paper Tape",
		name: "Flag",
		shortName: "flag",
		description: "Paper tape",
		aliases: ["paper-tape"],
		handler: N0
	},
	{
		semanticName: "Odd",
		name: "Odd",
		shortName: "odd",
		description: "Odd shape",
		internalAliases: ["rect_left_inv_arrow"],
		handler: n0
	},
	{
		semanticName: "Lined Document",
		name: "Lined Document",
		shortName: "lin-doc",
		description: "Lined document",
		aliases: ["lined-document"],
		handler: g1
	}
], Pv = (/* @__PURE__ */ r(() => {
	let e = [...Object.entries({
		state: f0,
		choice: y_,
		note: $1,
		composite: x_,
		rectWithTitle: r0,
		labelRect: o1,
		block_arrow: h_,
		collapsedGroup: s_,
		iconSquare: r1,
		iconCircle: t1,
		icon: e1,
		iconRounded: n1,
		imageSquare: i1,
		anchor: Zg,
		kanbanItem: q0,
		mindmapCircle: Z0,
		defaultMindmapNode: X0,
		classBox: U0,
		erBox: R0,
		requirementBox: W0,
		usecaseActor: N1,
		usecaseActorHollow: L1,
		usecaseActorAwesome: F1,
		usecaseActorIcon: H1,
		usecaseBusiness: W1,
		usecaseEllipse: U_,
		usecaseJsonTable: X1,
		"bpmn-start": bv,
		"bpmn-intermediate": xv,
		"bpmn-boundary": Sv,
		"bpmn-end": Cv,
		"bpmn-gateway": wv,
		"bpmn-activity": Tv,
		"bpmn-data": kv,
		"bpmn-data-store": jv,
		"bpmn-annotation": Mv
	}), ...Nv.flatMap((e) => [
		e.shortName,
		..."aliases" in e ? e.aliases : [],
		..."internalAliases" in e ? e.internalAliases : []
	].map((t) => [t, e.handler]))];
	return Object.fromEntries(e);
}, "generateShapeMap"))();
function Fv(e) {
	return e in Pv;
}
r(Fv, "isValidShape");
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-LEVMRMFU.mjs
var Iv = /* @__PURE__ */ r(({ flowchart: e }) => {
	let t = e?.subGraphTitleMargin?.top ?? 0, n = e?.subGraphTitleMargin?.bottom ?? 0;
	return {
		subGraphTitleTopMargin: t,
		subGraphTitleBottomMargin: n,
		subGraphTitleTotalMargin: t + n
	};
}, "getSubGraphTitleMargins"), Lv = /* @__PURE__ */ new Map();
async function Rv(e, t, n) {
	let r, i;
	t.shape === "rect" && (t.shape = t.rx && t.ry ? "roundedRect" : "squareRect");
	let a = t.shape ? Pv[t.shape] : void 0;
	if (!a) throw Error(`No such shape: ${t.shape}. Please check your syntax.`);
	if (t.link) {
		let o;
		n.config.securityLevel === "sandbox" ? o = "_top" : t.linkTarget && (o = t.linkTarget || "_blank"), r = e.insert("svg:a").attr("xlink:href", t.link).attr("target", o ?? null), i = await a(r, t, n);
	} else i = await a(e, t, n), r = i;
	return r.attr("data-look", Yf(t.look)), t.tooltip && i.attr("title", t.tooltip), Lv.set(t.id, r), t.haveCallback && r.attr("class", r.attr("class") + " clickable"), r;
}
r(Rv, "insertNode");
var zv = /* @__PURE__ */ r((e, t) => {
	Lv.set(t.id, e);
}, "setNodeElem"), Bv = /* @__PURE__ */ r(() => {
	Lv.clear();
}, "clear"), Vv = /* @__PURE__ */ r((e) => {
	let t = Lv.get(e.id);
	c.trace("Transforming node", e.diff, e, "translate(" + (e.x - e.width / 2 - 5) + ", " + e.width / 2 + ")");
	let n = e.diff || 0;
	return e.clusterNode ? t.attr("transform", "translate(" + (e.x + n - e.width / 2) + ", " + (e.y - e.height / 2 - 8) + ")") : t.attr("transform", "translate(" + e.x + ", " + e.y + ")"), n;
}, "positionNode"), Hv = /* @__PURE__ */ r((e, t) => {
	if (t) return "translate(" + -e.width / 2 + ", " + -e.height / 2 + ")";
	let n = e.x ?? 0, r = e.y ?? 0;
	return "translate(" + -(n + e.width / 2) + ", " + -(r + e.height / 2) + ")";
}, "computeLabelTransform"), Uv = {
	aggregation: 17.25,
	extension: 17.25,
	composition: 17.25,
	dependency: 6,
	lollipop: 13.5,
	arrow_point: 4,
	arrow_barb: 0,
	arrow_barb_neo: 5.5
}, Wv = {
	arrow_point: 4,
	arrow_cross: 12.5,
	arrow_circle: 12.5,
	arrow_open_head: 4,
	arrow_hollow_circle: 8
};
function Gv(e, t) {
	if (e === void 0 || t === void 0) return {
		angle: 0,
		deltaX: 0,
		deltaY: 0
	};
	e = Kv(e), t = Kv(t);
	let [n, r] = [e.x, e.y], [i, a] = [t.x, t.y], o = i - n, s = a - r;
	return {
		angle: Math.atan(s / o),
		deltaX: o,
		deltaY: s
	};
}
r(Gv, "calculateDeltaAndAngle");
var Kv = /* @__PURE__ */ r((e) => Array.isArray(e) ? {
	x: e[0],
	y: e[1]
} : e, "pointTransformer"), qv = /* @__PURE__ */ r((e) => ({
	x: /* @__PURE__ */ r(function(t, n, r) {
		let i = 0, a = Kv(r[0]).x < Kv(r[r.length - 1]).x ? "left" : "right";
		if (n === 0 && Object.hasOwn(Uv, e.arrowTypeStart)) {
			let { angle: t, deltaX: n } = Gv(r[0], r[1]);
			i = Uv[e.arrowTypeStart] * Math.cos(t) * (n >= 0 ? 1 : -1);
		} else if (n === r.length - 1 && Object.hasOwn(Uv, e.arrowTypeEnd)) {
			let { angle: t, deltaX: n } = Gv(r[r.length - 1], r[r.length - 2]);
			i = Uv[e.arrowTypeEnd] * Math.cos(t) * (n >= 0 ? 1 : -1);
		}
		let o = Math.abs(Kv(t).x - Kv(r[r.length - 1]).x), s = Math.abs(Kv(t).y - Kv(r[r.length - 1]).y), c = Math.abs(Kv(t).x - Kv(r[0]).x), l = Math.abs(Kv(t).y - Kv(r[0]).y), u = Uv[e.arrowTypeStart], d = Uv[e.arrowTypeEnd];
		if (o < d && o > 0 && s < d) {
			let e = d + 1 - o;
			e *= a === "right" ? -1 : 1, i -= e;
		}
		if (c < u && c > 0 && l < u) {
			let e = u + 1 - c;
			e *= a === "right" ? -1 : 1, i += e;
		}
		return Kv(t).x + i;
	}, "x"),
	y: /* @__PURE__ */ r(function(t, n, r) {
		let i = 0, a = Kv(r[0]).y < Kv(r[r.length - 1]).y ? "down" : "up";
		if (n === 0 && Object.hasOwn(Uv, e.arrowTypeStart)) {
			let { angle: t, deltaY: n } = Gv(r[0], r[1]);
			i = Uv[e.arrowTypeStart] * Math.abs(Math.sin(t)) * (n >= 0 ? 1 : -1);
		} else if (n === r.length - 1 && Object.hasOwn(Uv, e.arrowTypeEnd)) {
			let { angle: t, deltaY: n } = Gv(r[r.length - 1], r[r.length - 2]);
			i = Uv[e.arrowTypeEnd] * Math.abs(Math.sin(t)) * (n >= 0 ? 1 : -1);
		}
		let o = Math.abs(Kv(t).y - Kv(r[r.length - 1]).y), s = Math.abs(Kv(t).x - Kv(r[r.length - 1]).x), c = Math.abs(Kv(t).y - Kv(r[0]).y), l = Math.abs(Kv(t).x - Kv(r[0]).x), u = Uv[e.arrowTypeStart], d = Uv[e.arrowTypeEnd];
		if (o < d && o > 0 && s < d) {
			let e = d + 1 - o;
			e *= a === "up" ? -1 : 1, i -= e;
		}
		if (c < u && c > 0 && l < u) {
			let e = u + 1 - c;
			e *= a === "up" ? -1 : 1, i += e;
		}
		return Kv(t).y + i;
	}, "y")
}), "getLineFunctionsWithOffset"), Jv = 1, Yv = /* @__PURE__ */ r((e) => typeof e == "number" && Number.isFinite(e) && e > 0 ? e : Jv, "getStepDuration"), Xv = /* @__PURE__ */ r((e) => typeof e.step == "number" && Number.isInteger(e.step) && e.step > 0, "isStepEdge"), Zv = [
	.25,
	.35,
	.15,
	.65,
	.75,
	.5,
	.85,
	.1,
	.9
], Qv = 9, $v = 11, ey = 2, ty = "#333333", ny = 12, ry = 6, iy = 14, ay = .01, oy = 4.5, sy = /translate\(\s*(-?[\d.e]+)[\s,]+(-?[\d.e]+)/i, cy = 4, ly = .6, uy = 4, dy = /* @__PURE__ */ r((e, t, n = Jv) => {
	let r = Math.max(t, e);
	return {
		begin: (e - 1) * n,
		dur: n,
		gap: (r - 1) * n
	};
}, "getEdgeStepTiming"), fy = /* @__PURE__ */ r((e) => `step_${Array.from(e, (e) => /[\dA-Za-z]/.test(e) ? e : `_${(e.codePointAt(0) ?? 0).toString(16)}_`).join("")}`, "toAnimationId"), py = /* @__PURE__ */ r((e) => {
	let t = /^m\s*(-?[\d.e]+)[\s,]+(-?[\d.e]+)/i.exec(e.trim());
	return t ? `translate(${t[1]},${t[2]}) ` : "";
}, "pathStartTranslate"), my = /* @__PURE__ */ r((e) => Array.from(e, (t, n) => {
	let r = t.codePointAt(0) ?? 0;
	if (r === 0) return "�";
	let i = r <= 31 || r === 127, a = /\d/.test(t) && (n === 0 || n === 1 && e.startsWith("-"));
	return i || a ? `\\${r.toString(16)} ` : e === "-" ? "\\-" : r >= 128 || /[\w-]/.test(t) ? t : `\\${t}`;
}).join(""), "escapeCssIdentifierFallback"), hy = /* @__PURE__ */ r((e) => typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(e) : my(e), "escapeCssIdentifier"), gy = /* @__PURE__ */ r((e, t) => {
	let n = e.node(), r = n?.ownerSVGElement ?? n?.closest?.("svg") ?? n, i = t || r?.getAttribute("id");
	if (!r || !i || r.querySelector("style.edge-step-style")) return;
	let a = `#${hy(i)} `, o = r.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "style");
	o.setAttribute("class", "edge-step-style"), o.textContent = `@media (prefers-reduced-motion: reduce) { ${a}.edge-step-dot, ${a}.edge-step-highlight { display: none; } }`, r.appendChild(o);
}, "ensureReducedMotionStyle"), _y = /* @__PURE__ */ r((e, t) => {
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
}, "pointAlongPolyline"), vy = /* @__PURE__ */ r((e, t) => {
	let n = typeof t?.getTotalLength == "function" ? t.getTotalLength() : 0, r = t?.getPointAtLength?.bind(t);
	return n > 0 && r ? (e) => {
		let { x: t, y: i } = r(n * e);
		return {
			x: t,
			y: i
		};
	} : (t) => _y(e, t);
}, "createPathSampler"), yy = /* @__PURE__ */ r((e, t) => Math.min(1e400, ...t.map((t) => {
	let n = Math.max(Math.abs(e.x - t.x) - t.halfWidth, 0), r = Math.max(Math.abs(e.y - t.y) - t.halfHeight, 0);
	return Math.hypot(n, r) - Qv;
})), "roomAround"), by = /* @__PURE__ */ r((e, t) => {
	let n = e(t), r = e(Math.max(t - ay, 0)), i = e(Math.min(t + ay, 1));
	if (!n || !r || !i) return [];
	let a = Math.hypot(i.x - r.x, i.y - r.y);
	if (a === 0) return [];
	let o = {
		x: -(i.y - r.y) / a,
		y: (i.x - r.x) / a
	};
	return [1, -1].map((e) => ({
		x: n.x + o.x * iy * e,
		y: n.y + o.y * iy * e
	}));
}, "besideThePath"), xy = /* @__PURE__ */ r((e, t) => {
	let n = [...Zv.map(e), ...Zv.flatMap((t) => by(e, t))], r, i = -1e400;
	for (let e of n) {
		if (!e || !Number.isFinite(e.x) || !Number.isFinite(e.y)) continue;
		let n = yy(e, t);
		if (n >= ey) return e;
		n > i && (r = e, i = n);
	}
	return r;
}, "chooseBadgePosition"), Sy = /* @__PURE__ */ r((e, t) => ({
	...e,
	halfWidth: t,
	halfHeight: t
}), "square"), Cy = /* @__PURE__ */ r((e) => {
	let t = sy.exec(e.getAttribute("transform") ?? "");
	return t ? {
		x: Number(t[1]),
		y: Number(t[2])
	} : {
		x: 0,
		y: 0
	};
}, "translationOf"), wy = /* @__PURE__ */ r((e) => {
	let t = {
		x: 0,
		y: 0
	};
	for (let n = e; n && n.localName !== "svg"; n = n.parentElement) {
		let { x: e, y: r } = Cy(n);
		t.x += e, t.y += r;
	}
	return t;
}, "offsetInSvg"), Ty = /* @__PURE__ */ r((e, t) => {
	if (!sy.test(e.getAttribute("transform") ?? "")) return;
	let n = wy(e), r = n.x - t.x, i = n.y - t.y, a = e.getBBox?.();
	if (a) return {
		x: r + a.x + a.width / 2,
		y: i + a.y + a.height / 2,
		halfWidth: a.width / 2,
		halfHeight: a.height / 2
	};
}, "boxedObstacle"), Ey = /* @__PURE__ */ r((e) => {
	try {
		let t = JSON.parse(atob(e.getAttribute("data-points") ?? ""));
		return Array.isArray(t) ? t : [];
	} catch {
		return [];
	}
}, "readPoints"), Dy = /* @__PURE__ */ r((e, t) => {
	let n = Math.hypot(e.x - t.x, e.y - t.y);
	if (n === 0) return Sy(e, ny);
	let r = {
		x: (e.x - t.x) / n,
		y: (e.y - t.y) / n
	}, i = ny / 2;
	return {
		x: e.x - r.x * i,
		y: e.y - r.y * i,
		halfWidth: Math.abs(r.x) * i + Math.abs(r.y) * ry,
		halfHeight: Math.abs(r.y) * i + Math.abs(r.x) * ry
	};
}, "arrowheadObstacle"), Oy = /* @__PURE__ */ r((e, t) => {
	let n = e.getAttribute(t);
	return !!n && n !== "none";
}, "hasMarker"), ky = /* @__PURE__ */ r((e, t) => {
	let n = Ey(e).filter((e) => Number.isFinite(e?.x) && Number.isFinite(e?.y));
	if (n.length === 0) return [];
	let i = wy(e), a = /* @__PURE__ */ r((e) => ({
		x: e.x + i.x - t.x,
		y: e.y + i.y - t.y
	}), "toSvg"), o = n.length - 1, s = [];
	return Oy(e, "marker-start") && s.push(Dy(a(n[0]), a(n[Math.min(1, o)]))), Oy(e, "marker-end") && s.push(Dy(a(n[o]), a(n[Math.max(o - 1, 0)]))), s;
}, "arrowheadObstacles"), Ay = /* @__PURE__ */ r((e) => {
	let t = {
		x: 0,
		y: 0
	}, n = [...e?.querySelectorAll(".edgeLabel, .node") ?? []].map((e) => Ty(e, t)).filter((e) => e !== void 0), r = [...e?.querySelectorAll("path[data-edge=\"true\"]") ?? []].flatMap((e) => ky(e, t));
	return [...n, ...r];
}, "collectBadgeObstacles"), jy = /* @__PURE__ */ r((e, t) => {
	if (!e.label || t.length === 0) return [];
	let { x: n, y: r } = Gf.calcLabelPosition(t);
	return [{
		x: n,
		y: r,
		halfWidth: (e.width ?? 0) / 2,
		halfHeight: (e.height ?? 0) / 2
	}];
}, "edgeLabelObstacles"), My = /* @__PURE__ */ r((e) => {
	let t = e / 255;
	return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
}, "linearChannel"), Ny = /* @__PURE__ */ r((e) => {
	try {
		let [t, n, r] = [
			"r",
			"g",
			"b"
		].map((t) => My(w(e, t)));
		return .2126 * t + .7152 * n + .0722 * r;
	} catch {
		return;
	}
}, "relativeLuminance"), Py = /* @__PURE__ */ r((e, t) => {
	let n = Ny(e), r = Ny(t);
	return n === void 0 || r === void 0 ? 0 : (Math.max(n, r) + .05) / (Math.min(n, r) + .05);
}, "contrastRatio"), Fy = /* @__PURE__ */ r((e, t) => {
	let n = [
		...t.filter((e) => !!e),
		"#ffffff",
		"#000000"
	].map((t) => ({
		color: t,
		ratio: Py(e, t)
	}));
	return (n.find(({ ratio: e }) => e >= oy) ?? n.reduce((e, t) => t.ratio > e.ratio ? t : e)).color;
}, "pickBadgeTextColor"), Iy = /* @__PURE__ */ r((e) => {
	let t = e?.replace(/^stroke:\s*/, "").trim();
	return t === "" ? void 0 : t;
}, "bareColor"), Ly = /* @__PURE__ */ r((e, t, n, r = Ay(e.node()?.closest("svg"))) => {
	if (!Xv(t) || !t.showStepNumber) return;
	let i = wy(e.node()), a = r.map((e) => ({
		...e,
		x: e.x - i.x,
		y: e.y - i.y
	})), o = xy(vy(n.points, n.pathNode), [...a, ...jy(t, n.points)]);
	if (!o) return;
	let s = Iy(n.color) ?? ty, c = e.append("g").attr("class", "edge-step-badge").attr("transform", `translate(${o.x},${o.y})`).attr("pointer-events", "none").attr("data-step", t.step);
	return c.append("circle").attr("r", Qv).attr("fill", s), c.append("text").attr("text-anchor", "middle").attr("dominant-baseline", "central").attr("font-size", $v).attr("fill", Fy(s, n.textColors ?? [])).text(String(t.step)), Sy({
		x: o.x + i.x,
		y: o.y + i.y
	}, Qv);
}, "insertEdgeStepBadge"), Ry = /* @__PURE__ */ r((e, t, n) => {
	e.append("animateTransform").attr("attributeName", "transform").attr("type", "scale").attr("values", "1;1").attr("dur", `${n}s`).attr("begin", `${t}.begin`).attr("fill", "remove");
}, "showWhileStepPlays"), zy = /* @__PURE__ */ r((e, t, n, r, i) => {
	if (!Xv(t) || !n) return;
	let { begin: a, dur: o, gap: s } = dy(t.step, t.stepCount ?? t.step, Yv(t.stepDuration)), c = fy(`${r}-${t.id}-step`), l = `${py(n)}scale(0)`, u = i?.replace(/^stroke:\s*/, "");
	Ry(e.append("path").attr("class", "edge-step-highlight").attr("aria-hidden", "true").attr("d", n).attr("fill", "none").attr("stroke", u ?? "currentColor").attr("stroke-width", cy).attr("stroke-linecap", "round").attr("stroke-opacity", ly).attr("pointer-events", "none").attr("transform", l).attr("data-step", t.step), c, o);
	let d = e.append("circle").attr("class", "edge-step-dot").attr("r", uy).attr("aria-hidden", "true").attr("transform", l).attr("data-step", t.step);
	u && d.attr("fill", u).attr("stroke", "none"), d.append("animateMotion").attr("id", c).attr("path", n).attr("dur", `${o}s`).attr("begin", `${a}s;${c}.end+${s}s`).attr("fill", "remove"), Ry(d, c, o), gy(e, r);
}, "insertEdgeStepDot"), By = /* @__PURE__ */ new WeakMap(), Vy = /* @__PURE__ */ r((e) => {
	let t = e.querySelector(":scope > g.edge-step-badges");
	if (t) return t;
	let n = e.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "g");
	return n.setAttribute("class", "edge-step-badges"), e.appendChild(n);
}, "badgeLayer"), Hy = /* @__PURE__ */ r((e) => {
	let t = e ? By.get(e) : void 0;
	if (!e || !t) return;
	By.delete(e);
	let n = Ay(e);
	for (let { elem: e, edge: r, options: i } of t) {
		let t = e.node()?.parentElement;
		if (!t) continue;
		let a = Ly(H(Vy(t)), r, i, n);
		a && n.push(a);
	}
}, "placeQueuedStepBadges"), Uy = /* @__PURE__ */ r((e, t, n, r, i) => {
	zy(e, t, n, r, i.color);
	let a = e.node(), o = a?.ownerSVGElement ?? a;
	o && Xv(t) && t.showStepNumber && By.set(o, [...By.get(o) ?? [], {
		elem: e,
		edge: t,
		options: i
	}]);
}, "insertEdgeStepMarks"), Wy = /* @__PURE__ */ r((e, t, n, r, i, a = !1, o) => {
	t.arrowTypeStart && qy(e, "start", t.arrowTypeStart, n, r, i, a, o), t.arrowTypeEnd && qy(e, "end", t.arrowTypeEnd, n, r, i, a, o);
}, "addEdgeMarkers"), Gy = {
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
}, Ky = [
	"cross",
	"point",
	"circle",
	"lollipop",
	"aggregation",
	"extension",
	"composition",
	"dependency",
	"barb"
], qy = /* @__PURE__ */ r((e, t, n, r, i, a, o = !1, s) => {
	if (!n || n === "none") return;
	let l = Gy[n], u = l && Ky.includes(l.type);
	if (!l) {
		c.warn(`Unknown arrow type: ${n}`);
		return;
	}
	let d = `${i}_${a}-${l.type}${t === "start" ? "Start" : "End"}${o && u ? "-margin" : ""}`;
	if (s && s.trim() !== "") {
		let n = `${d}_${s.replace(/[^\dA-Za-z]/g, "_")}`;
		if (!document.getElementById(n)) {
			let e = document.getElementById(d);
			if (e) {
				let t = e.cloneNode(!0);
				t.id = n, t.querySelectorAll("path, circle, line").forEach((e) => {
					e.setAttribute("stroke", s), l.fill && e.setAttribute("fill", s);
				}), e.parentNode?.appendChild(t);
			}
		}
		e.attr(`marker-${t}`, `url(${r}#${n})`);
	} else e.attr(`marker-${t}`, `url(${r}#${d})`);
}, "addEdgeMarker"), Jy = /* @__PURE__ */ r((e) => typeof e == "string" ? e : V()?.flowchart?.curve, "resolveEdgeCurveType"), Yy = /* @__PURE__ */ new Map(), Xy = /* @__PURE__ */ new Map(), Zy = /* @__PURE__ */ r(() => {
	Yy.clear(), Xy.clear();
}, "clear"), Qy = /* @__PURE__ */ r((e) => !!(e.label || e.startLabelLeft || e.startLabelRight || e.endLabelLeft || e.endLabelRight), "hasEdgeLabel"), $y = /* @__PURE__ */ r((e) => e ? typeof e == "string" ? e : e.reduce((e, t) => e + ";" + t, "") : "", "getLabelStyles"), e2 = /* @__PURE__ */ r(async (e, t) => {
	let n = V(), r = $n(n), { labelStyles: i } = G(t);
	t.labelStyle = i;
	let a = e.insert("g").attr("class", "edgeLabel"), o = a.insert("g").attr("class", "label").attr("data-id", t.id), s = t.labelType === "markdown", l = await ih(e, t.label, {
		style: $y(t.labelStyle),
		useHtmlLabels: r,
		addSvgBackground: !0,
		isNode: !1,
		markdown: s,
		width: void 0
	}, n);
	o.node().appendChild(l), c.info("abc82", t, t.labelType);
	let u, d;
	if (r) {
		let e = l.children[0], t = H(l);
		u = await Hm.measure(() => e.getBoundingClientRect()), d = u, t.attr("width", u.width), t.attr("height", u.height);
	} else {
		let e = H(l).select("text").node();
		await Hm.measure(() => {
			u = l.getBBox(), d = e && typeof e.getBBox == "function" ? e.getBBox() : u;
		});
	}
	o.attr("transform", Hv(d, r)), Yy.set(t.id, a), t.width = u.width, t.height = u.height;
	let f;
	if (t.startLabelLeft) {
		let n = e.insert("g").attr("class", "edgeTerminals"), i = n.insert("g").attr("class", "inner"), a = await Xg(i, t.startLabelLeft, $y(t.labelStyle) || "", !1, !1);
		f = a;
		let o = a.getBBox();
		if (r) {
			let e = a.children[0], t = H(a);
			o = e.getBoundingClientRect(), t.attr("width", o.width), t.attr("height", o.height);
		}
		i.attr("transform", Hv(o, r)), Xy.get(t.id) || Xy.set(t.id, {}), Xy.get(t.id).startLeft = n, n2(f, t.startLabelLeft, o), t2(t, "startLeft", o);
	}
	if (t.startLabelRight) {
		let n = e.insert("g").attr("class", "edgeTerminals"), i = n.insert("g").attr("class", "inner"), a = await Xg(i, t.startLabelRight, $y(t.labelStyle) || "", !1, !1);
		f = a;
		let o = a.getBBox();
		if (r) {
			let e = a.children[0], t = H(a);
			o = e.getBoundingClientRect(), t.attr("width", o.width), t.attr("height", o.height);
		}
		i.attr("transform", Hv(o, r)), Xy.get(t.id) || Xy.set(t.id, {}), Xy.get(t.id).startRight = n, n2(f, t.startLabelRight, o), t2(t, "startRight", o);
	}
	if (t.endLabelLeft) {
		let n = e.insert("g").attr("class", "edgeTerminals"), i = n.insert("g").attr("class", "inner"), a = await Xg(i, t.endLabelLeft, $y(t.labelStyle) || "", !1, !1);
		f = a;
		let o = a.getBBox();
		if (r) {
			let e = a.children[0], t = H(a);
			o = e.getBoundingClientRect(), t.attr("width", o.width), t.attr("height", o.height);
		}
		i.attr("transform", Hv(o, r)), Xy.get(t.id) || Xy.set(t.id, {}), Xy.get(t.id).endLeft = n, n2(f, t.endLabelLeft, o), t2(t, "endLeft", o);
	}
	if (t.endLabelRight) {
		let n = e.insert("g").attr("class", "edgeTerminals"), i = n.insert("g").attr("class", "inner"), a = await Xg(i, t.endLabelRight, $y(t.labelStyle) || "", !1, !1);
		f = a;
		let o = a.getBBox();
		if (r) {
			let e = a.children[0], t = H(a);
			o = e.getBoundingClientRect(), t.attr("width", o.width), t.attr("height", o.height);
		}
		i.attr("transform", Hv(o, r)), Xy.get(t.id) || Xy.set(t.id, {}), Xy.get(t.id).endRight = n, n2(f, t.endLabelRight, o), t2(t, "endRight", o);
	}
	return l;
}, "insertEdgeLabel");
function t2(e, t, n) {
	e.terminalLabelSizes ??= {}, e.terminalLabelSizes[t] = {
		width: n.width,
		height: n.height
	};
}
r(t2, "recordTerminalLabelSize");
function n2(e, t, n) {
	$n(V()) && e && (e.style.width = Math.max(t.length * 9, n.width) + "px", e.style.height = n.height + "px");
}
r(n2, "setTerminalWidth");
var r2 = /* @__PURE__ */ r((e, t) => {
	let n = e.x, r = e.y;
	if (t?.updatedPath) {
		let i = Gf.calcLabelPosition(t.updatedPath);
		if (t.originalPath) {
			let a = Gf.calcLabelPosition(t.originalPath);
			n = e.x + (i.x - a.x), r = e.y + (i.y - a.y);
		} else n = i.x, r = i.y;
	}
	return {
		x: n,
		y: r
	};
}, "resolveEdgeLabelPosition"), i2 = /* @__PURE__ */ r((e, t) => {
	c.debug("Moving label abc88 ", e.id, e.label, Yy.get(e.id), t);
	let { subGraphTitleTotalMargin: n } = Iv(V());
	if (e.label) {
		let r = Yy.get(e.id), { x: i, y: a } = r2(e, t);
		c.debug("Moving label " + e.label + " from (", e.x, ",", e.y, ") to (", i, ",", a, ") abc88"), r.attr("transform", `translate(${i}, ${a + n / 2})`);
	}
	let r = t.updatedPath ? t.updatedPath : t.originalPath;
	if (e.startLabelLeft) {
		let t = Xy.get(e.id).startLeft, n = e.x, i = e.y;
		if (r) {
			let t = Gf.calcTerminalLabelPosition(e.arrowTypeStart ? 10 : 0, "start_left", r);
			n = t.x, i = t.y;
		}
		t.attr("transform", `translate(${n}, ${i})`);
	}
	if (e.startLabelRight) {
		let t = Xy.get(e.id).startRight, n = e.x, i = e.y;
		if (r) {
			let t = Gf.calcTerminalLabelPosition(e.arrowTypeStart ? 10 : 0, "start_right", r);
			n = t.x, i = t.y;
		}
		t.attr("transform", `translate(${n}, ${i})`);
	}
	if (e.endLabelLeft) {
		let t = Xy.get(e.id).endLeft, n = e.x, i = e.y;
		if (r) {
			let t = Gf.calcTerminalLabelPosition(e.arrowTypeEnd ? 10 : 0, "end_left", r);
			n = t.x, i = t.y;
		}
		t.attr("transform", `translate(${n}, ${i})`);
	}
	if (e.endLabelRight) {
		let t = Xy.get(e.id).endRight, n = e.x, i = e.y;
		if (r) {
			let t = Gf.calcTerminalLabelPosition(e.arrowTypeEnd ? 10 : 0, "end_right", r);
			n = t.x, i = t.y;
		}
		t.attr("transform", `translate(${n}, ${i})`);
	}
}, "positionEdgeLabel"), a2 = .5, o2 = /* @__PURE__ */ r((e, t) => Math.abs(e.x - t.x) < a2, "sharesColumn"), s2 = /* @__PURE__ */ r((e, t) => Math.abs(e.y - t.y) < a2, "sharesRow"), c2 = /* @__PURE__ */ r((e, t) => o2(e, t) && s2(e, t), "coincides");
function l2(e, t, n) {
	return o2(e, t) && !s2(e, t) ? o2(n, t) : s2(e, t) && !o2(e, t) ? s2(n, t) : o2(n, t) || s2(n, t);
}
r(l2, "keepsArrivalAxis");
function u2(e, t, n) {
	return c2(e, t) ? {
		heading: t,
		from: n
	} : {
		heading: e,
		from: t
	};
}
r(u2, "arrivalSegment");
function d2({ heading: e, from: t }, n, r) {
	return (e.x - t.x) * (r.x - n.x) + (e.y - t.y) * (r.y - n.y) < 0;
}
r(d2, "runsAgainstHeading");
function f2({ heading: e, from: t }, n, r) {
	return s2(e, t) && !o2(e, t) ? {
		x: r.x,
		y: n.y
	} : o2(e, t) && !s2(e, t) ? {
		x: n.x,
		y: r.y
	} : r;
}
r(f2, "snapToArrivalAxis");
function p2(e, t, n, r) {
	if ((o2(e, t) || s2(e, t)) && !l2(e, t, r)) return e;
	let i = u2(e, t, n);
	return d2(i, t, r) ? t : f2(i, t, r);
}
r(p2, "dockFinalPoint");
function m2(e) {
	let t = Object.hasOwn(Uv, e) ? Uv[e] : 0;
	return Number.isFinite(t) ? t : 0;
}
r(m2, "markerPullBack");
function h2({ originalLast: e, lastInner: t, newLast: n, minLength: r }) {
	let i = !c2(e, t), a = Math.hypot(n.x - t.x, n.y - t.y);
	return a >= Math.max(a2, r) ? n : i && a >= a2 ? e : void 0;
}
r(h2, "finalDockPoint");
var g2 = /* @__PURE__ */ r((e, t) => {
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
}, "orthogonalizeToLabelClippedPoints"), _2 = /* @__PURE__ */ r((e, t) => {
	let n = e.x, r = e.y, i = Math.abs(t.x - n), a = Math.abs(t.y - r), o = e.width / 2, s = e.height / 2;
	return i >= o || a >= s;
}, "outsideNode"), v2 = /* @__PURE__ */ r((e, t, n) => {
	c.debug(`intersection calc abc89:
  outsidePoint: ${JSON.stringify(t)}
  insidePoint : ${JSON.stringify(n)}
  node        : x:${e.x} y:${e.y} w:${e.width} h:${e.height}`);
	let r = e.x, i = e.y, a = Math.abs(r - n.x), o = e.width / 2, s = n.x < t.x ? o - a : o + a, l = e.height / 2, u = Math.abs(t.y - n.y), d = Math.abs(t.x - n.x);
	if (Math.abs(i - t.y) * o > Math.abs(r - t.x) * l) {
		let e = n.y < t.y ? t.y - l - i : i - l - t.y;
		s = d * e / u;
		let r = {
			x: n.x < t.x ? n.x + s : n.x - d + s,
			y: n.y < t.y ? n.y + u - e : n.y - u + e
		};
		return s === 0 && (r.x = t.x, r.y = t.y), d === 0 && (r.x = t.x), u === 0 && (r.y = t.y), c.debug(`abc89 top/bottom calc, Q ${u}, q ${e}, R ${d}, r ${s}`, r), r;
	}
	{
		s = n.x < t.x ? t.x - o - r : r - o - t.x;
		let e = u * s / d, i = n.x < t.x ? n.x + d - s : n.x - d + s, a = n.y < t.y ? n.y + e : n.y - e;
		return c.debug(`sides calc abc89, Q ${u}, q ${e}, R ${d}, r ${s}`, {
			_x: i,
			_y: a
		}), s === 0 && (i = t.x, a = t.y), d === 0 && (i = t.x), u === 0 && (a = t.y), {
			x: i,
			y: a
		};
	}
}, "intersection"), y2 = /* @__PURE__ */ r((e, t) => {
	c.warn("abc88 cutPathAtIntersect", e, t);
	let n = [], r = e[0], i = !1;
	return e.forEach((e) => {
		if (c.info("abc88 checking point", e, t), !_2(t, e) && !i) {
			let a = v2(t, r, e);
			c.debug("abc88 inside", e, r, a), c.debug("abc88 intersection", a, t);
			let o = !1;
			n.forEach((e) => {
				o ||= e.x === a.x && e.y === a.y;
			}), n.some((e) => e.x === a.x && e.y === a.y) ? c.warn("abc88 no intersect", a, n) : n.push(a), i = !0;
		} else c.warn("abc88 outside", e, r), r = e, i || n.push(e);
	}), c.debug("returning points", n), n;
}, "cutPathAtIntersect");
function b2(e) {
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
r(b2, "extractCornerPoints");
var x2 = /* @__PURE__ */ r(function(e, t, n) {
	let r = t.x - e.x, i = t.y - e.y, a = n / Math.sqrt(r * r + i * i);
	return {
		x: t.x - a * r,
		y: t.y - a * i
	};
}, "findAdjacentPoint"), S2 = /* @__PURE__ */ r(function(e) {
	let { cornerPointPositions: t } = b2(e), n = [];
	for (let r = 0; r < e.length; r++) if (t.includes(r)) {
		let t = e[r - 1], i = e[r + 1], a = e[r], o = x2(t, a, 5), s = x2(i, a, 5), l = s.x - o.x, u = s.y - o.y;
		n.push(o);
		let d = Math.sqrt(2) * 2, f = {
			x: a.x,
			y: a.y
		};
		Math.abs(i.x - t.x) > 10 && Math.abs(i.y - t.y) >= 10 ? (c.debug("Corner point fixing", Math.abs(i.x - t.x), Math.abs(i.y - t.y)), f = a.x === o.x ? {
			x: l < 0 ? o.x - 5 + d : o.x + 5 - d,
			y: u < 0 ? o.y - d : o.y + d
		} : {
			x: l < 0 ? o.x - d : o.x + d,
			y: u < 0 ? o.y - 5 + d : o.y + 5 - d
		}) : c.debug("Corner point skipping fixing", Math.abs(i.x - t.x), Math.abs(i.y - t.y)), n.push(f, s);
	} else n.push(e[r]);
	return n;
}, "fixCorners"), C2 = /* @__PURE__ */ r((e, t, n) => {
	let r = e - t - n, i = Math.floor(r / 4);
	return `0 ${t} ${Array(Number.isFinite(i) ? Math.max(0, i) : 0).fill("2 2").join(" ")} ${n}`;
}, "generateDashArray"), w2 = /* @__PURE__ */ r(function(e, t, n, r, i, a, o, s = !1, l = void 0) {
	if (!o) throw Error(`insertEdge: missing diagramId for edge "${t.id}" \u2014 edge IDs require a diagram prefix for uniqueness`);
	let { handDrawnSeed: u, layout: d } = V(), f = l ?? d, p = t.points, m = !1, h = i;
	var g = a;
	let _ = [];
	for (let e in t.cssCompiledStyles) uh(e) || _.push(t.cssCompiledStyles[e]);
	if (f === "swimlane") {
		if (!s && g.intersect && h.intersect && Array.isArray(p) && p.length >= 2) {
			if (p.length === 2) {
				let [e, t] = p;
				p = o2(e, t) || s2(e, t) ? [h.intersect(e), g.intersect(t)] : [h.intersect(t), g.intersect(e)];
			} else {
				let e = p.slice(1, -1), n = e[0], r = e[e.length - 1], i = h.intersect(n), a = p[p.length - 1], o = g.intersect(r), s = h2({
					originalLast: a,
					lastInner: r,
					newLast: p2(a, r, e.at(-2) ?? p[0], o),
					minLength: m2(t.arrowTypeEnd)
				}), c = Math.abs(i.x - n.x) < a2 && Math.abs(i.y - n.y) < a2 ? [] : [i], l = s ? [s] : [];
				p = [
					...c,
					...e,
					...l
				];
			}
		}
		p = g2(t, p);
	} else g.intersect && h.intersect && !s && (p = p.slice(1, t.points.length - 1), p.unshift(h.intersect(p[0])), p.push(g.intersect(p[p.length - 1])));
	let v = btoa(JSON.stringify(p));
	t.toCluster && (c.info("to cluster abc88", n.get(t.toCluster)), p = y2(t.points, n.get(t.toCluster).node), m = !0), t.fromCluster && (c.debug("from cluster abc88", n.get(t.fromCluster), JSON.stringify(p, null, 2)), p = y2(p.reverse(), n.get(t.fromCluster).node).reverse(), m = !0);
	let y = p.filter((e) => !Number.isNaN(e.y)), b = Jy(t.curve);
	b !== "rounded" && (y = S2(y));
	let x = Ol;
	switch (b) {
		case "linear":
			x = Ol;
			break;
		case "basis":
			x = Rl;
			break;
		case "cardinal":
			x = ql;
			break;
		case "bumpX":
			x = Nl;
			break;
		case "bumpY":
			x = Pl;
			break;
		case "catmullRom":
			x = eu;
			break;
		case "monotoneX":
			x = mu;
			break;
		case "monotoneY":
			x = hu;
			break;
		case "natural":
			x = vu;
			break;
		case "step":
			x = bu;
			break;
		case "stepAfter":
			x = Su;
			break;
		case "stepBefore":
			x = xu;
			break;
		case "rounded":
			x = Ol;
			break;
		default: x = Rl;
	}
	let { x: S, y: C } = qv(t), w = jl().x(S).y(C).curve(x), T;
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
	let E, D = b === "rounded" ? T2(D2(y, t), 5) : w(y), O = Array.isArray(t.style) ? t.style : [t.style], k = O.find((e) => e?.startsWith("stroke:")), A = "";
	t.animate && (A = "edge-animation-fast"), t.animation && (A = "edge-animation-" + t.animation);
	let j = !1;
	if (t.look === "handDrawn") {
		let n = J.svg(e);
		Object.assign([], y);
		let r = n.path(D, {
			roughness: .3,
			seed: u
		});
		T += " transition", E = H(r).select("path").attr("id", `${o}-${t.id}`).attr("class", " " + T + (t.classes ? " " + t.classes : "") + (A ? " " + A : "")).attr("style", O ? O.reduce((e, t) => e + ";" + t, "") : "");
		let i = E.attr("d");
		E.attr("d", i), e.node().appendChild(E.node());
	} else {
		let n = _.join(";"), r = O ? O.reduce((e, t) => e + t + ";", "") : "", i = (n ? n + ";" + r + ";" : r) + ";" + (O ? O.reduce((e, t) => e + ";" + t, "") : "");
		E = e.append("path").attr("d", D).attr("id", `${o}-${t.id}`).attr("class", " " + T + (t.classes ? " " + t.classes : "") + (A ? " " + A : "")).attr("style", i), k = i.match(/stroke:([^;]+)/)?.[1], j = t.animate === !0 || !!t.animation || n.includes("animation");
		let a = E.node(), s = typeof a.getTotalLength == "function" ? a.getTotalLength() : 0, c = Wv[t.arrowTypeStart] || 0, l = Wv[t.arrowTypeEnd] || 0;
		if (t.look === "neo" && !j) {
			let e = `stroke-dasharray: ${t.pattern === "dotted" || t.pattern === "dashed" ? C2(s, c, l) : `0 ${c} ${s - c - l} ${l}`}; stroke-dashoffset: 0;`;
			E.attr("style", e + E.attr("style"));
		}
	}
	if (E.attr("data-edge", !0), E.attr("data-et", "edge"), E.attr("data-id", t.id), E.attr("data-points", v), E.attr("data-look", Yf(t.look)), t.step !== void 0) {
		let { themeVariables: n } = V(), r = k ?? n?.lineColor;
		Uy(e, t, D, o, {
			points: y,
			pathNode: E.node(),
			color: r,
			textColors: [n?.background, n?.primaryTextColor]
		});
	}
	t.showPoints && y.forEach((t) => {
		e.append("circle").style("stroke", "red").style("fill", "red").attr("r", 1).attr("cx", t.x).attr("cy", t.y);
	});
	let ee = "";
	(V().flowchart.arrowMarkerAbsolute || V().state.arrowMarkerAbsolute) && (ee = window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.search, ee = ee.replace(/\(/g, "\\(").replace(/\)/g, "\\)")), c.info("arrowTypeStart", t.arrowTypeStart), c.info("arrowTypeEnd", t.arrowTypeEnd);
	let M = !j && t?.look === "neo";
	Wy(E, t, ee, o, r, M, k);
	let te = Math.floor(p.length / 2), N = p[te];
	Gf.isLabelCoordinateInPath(N, E.attr("d")) || (m = !0);
	let P = {};
	return m && (P.updatedPath = p), P.originalPath = t.points, P;
}, "insertEdge");
function T2(e, t) {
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
r(T2, "generateRoundedPath");
function E2(e, t) {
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
r(E2, "calculateDeltaAndAngle");
function D2(e, t) {
	let n = e.map((e) => ({ ...e }));
	if (e.length >= 2 && Uv[t.arrowTypeStart]) {
		let r = Uv[t.arrowTypeStart], i = e[0], { angle: a } = E2(i, e[1]), o = r * Math.cos(a), s = r * Math.sin(a);
		n[0].x = i.x + o, n[0].y = i.y + s;
	}
	let r = e.length;
	if (r >= 2 && Uv[t.arrowTypeEnd]) {
		let i = Uv[t.arrowTypeEnd], a = e[r - 1], { angle: o } = E2(e[r - 2], a), s = i * Math.cos(o), c = i * Math.sin(o);
		n[r - 1].x = a.x - s, n[r - 1].y = a.y - c;
	}
	return n;
}
r(D2, "applyMarkerOffsetsToPoints");
var O2 = /* @__PURE__ */ r((e, t, n, r) => {
	t.forEach((t) => {
		k2[t](e, n, r);
	});
}, "insertMarkers"), k2 = {
	extension: /* @__PURE__ */ r((e, t, n) => {
		c.trace("Making markers for ", n), e.append("defs").append("marker").attr("id", n + "_" + t + "-extensionStart").attr("class", "marker extension " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 1,7 L18,13 V 1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-extensionEnd").attr("class", "marker extension " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 1,1 V 13 L18,7 Z"), e.append("marker").attr("id", n + "_" + t + "-extensionStart-margin").attr("class", "marker extension " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").attr("viewBox", "0 0 20 14").append("polygon").attr("points", "10,7 18,13 18,1").style("stroke-width", 2).style("stroke-dasharray", "0"), e.append("defs").append("marker").attr("id", n + "_" + t + "-extensionEnd-margin").attr("class", "marker extension " + t).attr("refX", 9).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").attr("viewBox", "0 0 20 14").append("polygon").attr("points", "10,1 10,13 18,7").style("stroke-width", 2).style("stroke-dasharray", "0");
	}, "extension"),
	composition: /* @__PURE__ */ r((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-compositionStart").attr("class", "marker composition " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-compositionEnd").attr("class", "marker composition " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-compositionStart-margin").attr("class", "marker composition " + t).attr("refX", 15).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("viewBox", "0 0 15 15").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-compositionEnd-margin").attr("class", "marker composition " + t).attr("refX", 3.5).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("d", "M 18,7 L9,13 L1,7 L9,1 Z");
	}, "composition"),
	aggregation: /* @__PURE__ */ r((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-aggregationStart").attr("class", "marker aggregation " + t).attr("refX", 18).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-aggregationEnd").attr("class", "marker aggregation " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-aggregationStart-margin").attr("class", "marker aggregation " + t).attr("refX", 15).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 2).attr("d", "M 18,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-aggregationEnd-margin").attr("class", "marker aggregation " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 2).attr("d", "M 18,7 L9,13 L1,7 L9,1 Z");
	}, "aggregation"),
	dependency: /* @__PURE__ */ r((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-dependencyStart").attr("class", "marker dependency " + t).attr("refX", 6).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 5,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-dependencyEnd").attr("class", "marker dependency " + t).attr("refX", 13).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M 18,7 L9,13 L14,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-dependencyStart-margin").attr("class", "marker dependency " + t).attr("refX", 4).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("d", "M 5,7 L9,13 L1,7 L9,1 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-dependencyEnd-margin").attr("class", "marker dependency " + t).attr("refX", 16).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 28).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").style("stroke-width", 0).attr("d", "M 18,7 L9,13 L14,7 L9,1 Z");
	}, "dependency"),
	lollipop: /* @__PURE__ */ r((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-lollipopStart").attr("class", "marker lollipop " + t).attr("refX", 13).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6), e.append("defs").append("marker").attr("id", n + "_" + t + "-lollipopEnd").attr("class", "marker lollipop " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6), e.append("defs").append("marker").attr("id", n + "_" + t + "-lollipopStart-margin").attr("class", "marker lollipop " + t).attr("refX", 13).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6).attr("stroke-width", 2), e.append("defs").append("marker").attr("id", n + "_" + t + "-lollipopEnd-margin").attr("class", "marker lollipop " + t).attr("refX", 1).attr("refY", 7).attr("markerWidth", 190).attr("markerHeight", 240).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("circle").attr("fill", "transparent").attr("cx", 7).attr("cy", 7).attr("r", 6).attr("stroke-width", 2);
	}, "lollipop"),
	point: /* @__PURE__ */ r((e, t, n) => {
		e.append("marker").attr("id", n + "_" + t + "-pointEnd").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", 5).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 8).attr("markerHeight", 8).attr("orient", "auto").append("path").attr("d", "M 0 0 L 10 5 L 0 10 z").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-pointStart").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", 4.5).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 8).attr("markerHeight", 8).attr("orient", "auto").append("path").attr("d", "M 0 5 L 10 10 L 10 0 z").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-pointEnd-margin").attr("class", "marker " + t).attr("viewBox", "0 0 11.5 14").attr("refX", 11.5).attr("refY", 7).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 10.5).attr("markerHeight", 14).attr("orient", "auto").append("path").attr("d", "M 0 0 L 11.5 7 L 0 14 z").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-pointStart-margin").attr("class", "marker " + t).attr("viewBox", "0 0 11.5 14").attr("refX", 1).attr("refY", 7).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11.5).attr("markerHeight", 14).attr("orient", "auto").append("polygon").attr("points", "0,7 11.5,14 11.5,0").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0");
	}, "point"),
	circle: /* @__PURE__ */ r((e, t, n) => {
		e.append("marker").attr("id", n + "_" + t + "-circleEnd").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", 11).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-circleStart").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", -1).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-circleEnd-margin").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refY", 5).attr("refX", 12.25).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 14).attr("markerHeight", 14).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-circleStart-margin").attr("class", "marker " + t).attr("viewBox", "0 0 10 10").attr("refX", -2).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 14).attr("markerHeight", 14).attr("orient", "auto").append("circle").attr("cx", "5").attr("cy", "5").attr("r", "5").attr("class", "arrowMarkerPath").style("stroke-width", 0).style("stroke-dasharray", "1,0");
	}, "circle"),
	cross: /* @__PURE__ */ r((e, t, n) => {
		e.append("marker").attr("id", n + "_" + t + "-crossEnd").attr("class", "marker cross " + t).attr("viewBox", "0 0 11 11").attr("refX", 12).attr("refY", 5.2).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("path").attr("d", "M 1,1 l 9,9 M 10,1 l -9,9").attr("class", "arrowMarkerPath").style("stroke-width", 2).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-crossStart").attr("class", "marker cross " + t).attr("viewBox", "0 0 11 11").attr("refX", -1).attr("refY", 5.2).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 11).attr("markerHeight", 11).attr("orient", "auto").append("path").attr("d", "M 1,1 l 9,9 M 10,1 l -9,9").attr("class", "arrowMarkerPath").style("stroke-width", 2).style("stroke-dasharray", "1,0"), e.append("marker").attr("id", n + "_" + t + "-crossEnd-margin").attr("class", "marker cross " + t).attr("viewBox", "0 0 15 15").attr("refX", 17.7).attr("refY", 7.5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 12).attr("orient", "auto").append("path").attr("d", "M 1,1 L 14,14 M 1,14 L 14,1").attr("class", "arrowMarkerPath").style("stroke-width", 2.5), e.append("marker").attr("id", n + "_" + t + "-crossStart-margin").attr("class", "marker cross " + t).attr("viewBox", "0 0 15 15").attr("refX", -3.5).attr("refY", 7.5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 12).attr("orient", "auto").append("path").attr("d", "M 1,1 L 14,14 M 1,14 L 14,1").attr("class", "arrowMarkerPath").style("stroke-width", 2.5).style("stroke-dasharray", "1,0");
	}, "cross"),
	barb: /* @__PURE__ */ r((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-barbEnd").attr("refX", 19).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 14).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto").append("path").attr("d", "M 19,7 L9,13 L14,7 L9,1 Z");
	}, "barb"),
	barbNeo: /* @__PURE__ */ r((e, t, n) => {
		let { themeVariables: r } = B(), { transitionColor: i } = r;
		e.append("defs").append("marker").attr("id", n + "_" + t + "-barbEnd").attr("refX", 19).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 14).attr("markerUnits", "strokeWidth").attr("orient", "auto").append("path").attr("d", "M 19,7 L11,14 L13,7 L11,0 Z"), e.append("defs").append("marker").attr("id", n + "_" + t + "-barbEnd-margin").attr("refX", 17).attr("refY", 7).attr("markerWidth", 20).attr("markerHeight", 14).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto").append("path").attr("d", "M 19,7 L11,14 L13,7 L11,0 Z").attr("fill", `${i}`);
	}, "barbNeo"),
	hierarchy: /* @__PURE__ */ r((e, t, n) => {
		e.append("marker").attr("id", n + "_" + t + "-hierarchyEnd").attr("class", "marker hierarchy " + t).attr("viewBox", "0 0 12 10").attr("refX", 10).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 10).attr("orient", "auto").append("path").attr("d", "M 0 0 L 6 5 L 0 10 M 4 0 L 10 5 L 4 10").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0").style("fill", "none"), e.append("marker").attr("id", n + "_" + t + "-hierarchyStart").attr("class", "marker hierarchy " + t).attr("viewBox", "0 0 12 10").attr("refX", 2).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 10).attr("orient", "auto").append("path").attr("d", "M 12 0 L 6 5 L 12 10 M 8 0 L 2 5 L 8 10").attr("class", "arrowMarkerPath").style("stroke-width", 1).style("stroke-dasharray", "1,0").style("fill", "none");
	}, "hierarchy"),
	only_one: /* @__PURE__ */ r((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-onlyOneStart").attr("class", "marker onlyOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").append("path").attr("d", "M9,0 L9,18 M15,0 L15,18"), e.append("defs").append("marker").attr("id", n + "_" + t + "-onlyOneEnd").attr("class", "marker onlyOne " + t).attr("refX", 18).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").append("path").attr("d", "M3,0 L3,18 M9,0 L9,18");
	}, "only_one"),
	zero_or_one: /* @__PURE__ */ r((e, t, n) => {
		let r = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrOneStart").attr("class", "marker zeroOrOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("orient", "auto");
		r.append("circle").attr("fill", "white").attr("cx", 21).attr("cy", 9).attr("r", 6), r.append("path").attr("d", "M9,0 L9,18");
		let i = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrOneEnd").attr("class", "marker zeroOrOne " + t).attr("refX", 30).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("orient", "auto");
		i.append("circle").attr("fill", "white").attr("cx", 9).attr("cy", 9).attr("r", 6), i.append("path").attr("d", "M21,0 L21,18");
	}, "zero_or_one"),
	one_or_more: /* @__PURE__ */ r((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-oneOrMoreStart").attr("class", "marker oneOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("orient", "auto").append("path").attr("d", "M0,18 Q 18,0 36,18 Q 18,36 0,18 M42,9 L42,27"), e.append("defs").append("marker").attr("id", n + "_" + t + "-oneOrMoreEnd").attr("class", "marker oneOrMore " + t).attr("refX", 27).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("orient", "auto").append("path").attr("d", "M3,9 L3,27 M9,18 Q27,0 45,18 Q27,36 9,18");
	}, "one_or_more"),
	zero_or_more: /* @__PURE__ */ r((e, t, n) => {
		let r = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrMoreStart").attr("class", "marker zeroOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("orient", "auto");
		r.append("circle").attr("fill", "white").attr("cx", 48).attr("cy", 18).attr("r", 6), r.append("path").attr("d", "M0,18 Q18,0 36,18 Q18,36 0,18");
		let i = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrMoreEnd").attr("class", "marker zeroOrMore " + t).attr("refX", 39).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("orient", "auto");
		i.append("circle").attr("fill", "white").attr("cx", 9).attr("cy", 18).attr("r", 6), i.append("path").attr("d", "M21,18 Q39,0 57,18 Q39,36 21,18");
	}, "zero_or_more"),
	only_one_neo: /* @__PURE__ */ r((e, t, n) => {
		let { themeVariables: r } = B(), { strokeWidth: i } = r;
		e.append("defs").append("marker").attr("id", n + "_" + t + "-onlyOneStart").attr("class", "marker onlyOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M9,0 L9,18 M15,0 L15,18").attr("stroke-width", `${i}`), e.append("defs").append("marker").attr("id", n + "_" + t + "-onlyOneEnd").attr("class", "marker onlyOne " + t).attr("refX", 18).attr("refY", 9).attr("markerWidth", 18).attr("markerHeight", 18).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M3,0 L3,18 M9,0 L9,18").attr("stroke-width", `${i}`);
	}, "only_one_neo"),
	zero_or_one_neo: /* @__PURE__ */ r((e, t, n) => {
		let { themeVariables: r } = B(), { strokeWidth: i, mainBkg: a } = r, o = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrOneStart").attr("class", "marker zeroOrOne " + t).attr("refX", 0).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse");
		o.append("circle").attr("fill", a ?? "white").attr("cx", 21).attr("cy", 9).attr("stroke-width", `${i}`).attr("r", 6), o.append("path").attr("d", "M9,0 L9,18").attr("stroke-width", `${i}`);
		let s = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrOneEnd").attr("class", "marker zeroOrOne " + t).attr("refX", 30).attr("refY", 9).attr("markerWidth", 30).attr("markerHeight", 18).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto");
		s.append("circle").attr("fill", a ?? "white").attr("cx", 9).attr("cy", 9).attr("stroke-width", `${i}`).attr("r", 6), s.append("path").attr("d", "M21,0 L21,18").attr("stroke-width", `${i}`);
	}, "zero_or_one_neo"),
	one_or_more_neo: /* @__PURE__ */ r((e, t, n) => {
		let { themeVariables: r } = B(), { strokeWidth: i } = r;
		e.append("defs").append("marker").attr("id", n + "_" + t + "-oneOrMoreStart").attr("class", "marker oneOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("path").attr("d", "M0,18 Q 18,0 36,18 Q 18,36 0,18 M42,9 L42,27").attr("stroke-width", `${i}`), e.append("defs").append("marker").attr("id", n + "_" + t + "-oneOrMoreEnd").attr("class", "marker oneOrMore " + t).attr("refX", 27).attr("refY", 18).attr("markerWidth", 45).attr("markerHeight", 36).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto").append("path").attr("d", "M3,9 L3,27 M9,18 Q27,0 45,18 Q27,36 9,18").attr("stroke-width", `${i}`);
	}, "one_or_more_neo"),
	zero_or_more_neo: /* @__PURE__ */ r((e, t, n) => {
		let { themeVariables: r } = B(), { strokeWidth: i, mainBkg: a } = r, o = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrMoreStart").attr("class", "marker zeroOrMore " + t).attr("refX", 18).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("markerUnits", "userSpaceOnUse").attr("orient", "auto");
		o.append("circle").attr("fill", a ?? "white").attr("cx", 45.5).attr("cy", 18).attr("r", 6).attr("stroke-width", `${i}`), o.append("path").attr("d", "M0,18 Q18,0 36,18 Q18,36 0,18").attr("stroke-width", `${i}`);
		let s = e.append("defs").append("marker").attr("id", n + "_" + t + "-zeroOrMoreEnd").attr("class", "marker zeroOrMore " + t).attr("refX", 39).attr("refY", 18).attr("markerWidth", 57).attr("markerHeight", 36).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse");
		s.append("circle").attr("fill", a ?? "white").attr("cx", 11).attr("cy", 18).attr("r", 6).attr("stroke-width", `${i}`), s.append("path").attr("d", "M21,18 Q39,0 57,18 Q39,36 21,18").attr("stroke-width", `${i}`);
	}, "zero_or_more_neo"),
	requirement_arrow: /* @__PURE__ */ r((e, t, n) => {
		e.append("defs").append("marker").attr("id", n + "_" + t + "-requirement_arrowEnd").attr("refX", 20).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").append("path").attr("d", "M0,0\n      L20,10\n      M20,10\n      L0,20");
	}, "requirement_arrow"),
	requirement_contains: /* @__PURE__ */ r((e, t, n) => {
		let r = e.append("defs").append("marker").attr("id", n + "_" + t + "-requirement_containsStart").attr("refX", 0).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").append("g");
		r.append("circle").attr("cx", 10).attr("cy", 10).attr("r", 9).attr("fill", "none"), r.append("line").attr("x1", 1).attr("x2", 19).attr("y1", 10).attr("y2", 10), r.append("line").attr("y1", 1).attr("y2", 19).attr("x1", 10).attr("x2", 10);
	}, "requirement_contains"),
	requirement_arrow_neo: /* @__PURE__ */ r((e, t, n) => {
		let { themeVariables: r } = B(), { strokeWidth: i } = r;
		e.append("defs").append("marker").attr("id", n + "_" + t + "-requirement_arrowEnd").attr("refX", 20).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").attr("stroke-width", `${i}`).attr("viewBox", "0 0 25 20").append("path").attr("d", "M0,0\n      L20,10\n      M20,10\n      L0,20").attr("stroke-linejoin", "miter");
	}, "requirement_arrow_neo"),
	requirement_contains_neo: /* @__PURE__ */ r((e, t, n) => {
		let { themeVariables: r } = B(), { strokeWidth: i } = r, a = e.append("defs").append("marker").attr("id", n + "_" + t + "-requirement_containsStart").attr("refX", 0).attr("refY", 10).attr("markerWidth", 20).attr("markerHeight", 20).attr("orient", "auto").attr("markerUnits", "userSpaceOnUse").append("g");
		a.append("circle").attr("cx", 10).attr("cy", 10).attr("r", 9).attr("fill", "none"), a.append("line").attr("x1", 1).attr("x2", 19).attr("y1", 10).attr("y2", 10), a.append("line").attr("y1", 1).attr("y2", 19).attr("x1", 10).attr("x2", 10), a.selectAll("*").attr("stroke-width", `${i}`);
	}, "requirement_contains_neo"),
	openArrow: /* @__PURE__ */ r((e, t, n) => {
		e.append("marker").attr("id", n + "_" + t + "-openArrowEnd").attr("class", "marker openArrow " + t).attr("viewBox", "0 0 12 12").attr("refX", 11).attr("refY", 6).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 12).attr("orient", "auto").append("path").attr("d", "M 1 1 L 11 6 L 1 11").attr("class", "arrowMarkerPath").style("stroke-width", 1.4).style("stroke-linecap", "round").style("stroke-linejoin", "round").style("stroke-dasharray", "1,0").style("fill", "none"), e.append("marker").attr("id", n + "_" + t + "-openArrowStart").attr("class", "marker openArrow " + t).attr("viewBox", "0 0 12 12").attr("refX", 1).attr("refY", 6).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 12).attr("markerHeight", 12).attr("orient", "auto").append("path").attr("d", "M 11 1 L 1 6 L 11 11").attr("class", "arrowMarkerPath").style("stroke-width", 1.4).style("stroke-linecap", "round").style("stroke-linejoin", "round").style("stroke-dasharray", "1,0").style("fill", "none");
	}, "openArrow"),
	hollowCircle: /* @__PURE__ */ r((e, t, n) => {
		e.append("marker").attr("id", n + "_" + t + "-hollowCircleStart").attr("class", "marker hollowCircle " + t).attr("viewBox", "0 0 10 10").attr("refX", 0).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 10).attr("markerHeight", 10).attr("orient", "auto").append("circle").attr("cx", 5).attr("cy", 5).attr("r", 3.6).attr("class", "arrowMarkerPath").style("stroke-width", 1.4).style("stroke-dasharray", "1,0").style("fill", "none"), e.append("marker").attr("id", n + "_" + t + "-hollowCircleEnd").attr("class", "marker hollowCircle " + t).attr("viewBox", "0 0 10 10").attr("refX", 10).attr("refY", 5).attr("markerUnits", "userSpaceOnUse").attr("markerWidth", 10).attr("markerHeight", 10).attr("orient", "auto").append("circle").attr("cx", 5).attr("cy", 5).attr("r", 3.6).attr("class", "arrowMarkerPath").style("stroke-width", 1.4).style("stroke-dasharray", "1,0").style("fill", "none");
	}, "hollowCircle")
}, A2 = O2, j2 = /* @__PURE__ */ r(async (e, t, { variant: n = "swimlane" } = {}) => {
	let r = n === "pool", i = r ? "pool swimlane" : "swimlane", a = r ? "pool-label swimlane-label" : "swimlane-label", o = r ? "pool-title swimlane-title" : "swimlane-title", s = r ? "pool-body swimlane-body" : "swimlane-body", l = V(), { theme: u, themeVariables: d, handDrawnSeed: f } = l, { clusterBkg: p, clusterBorder: m, borderColorArray: h } = d, g = m, { labelStyles: _, nodeStyles: v, borderStyles: y, backgroundStyles: b } = G(t), x = e.insert("g").attr("class", "cluster " + i + " " + (t.cssClasses || "")).attr("id", t.domId ?? t.id).attr("data-id", t.id).attr("data-et", "cluster").attr("data-look", t.look);
	xh(x, t.colorIndex, u, h);
	let S = An(l.flowchart.htmlLabels), C = t.direction === "LR", w = x.insert("g").attr("class", "cluster-label " + a), T = await ih(w, t.label, {
		style: t.labelStyle,
		useHtmlLabels: S,
		isNode: !0,
		width: t.width
	}), E = T.getBBox();
	if (S) {
		let e = T.children[0], t = H(T);
		E = e.getBoundingClientRect(), t.attr("width", E.width), t.attr("height", E.height);
	}
	let D = t.padding ?? 0, O = t.width <= E.width + D ? E.width + D : t.width;
	t.diff = t.width <= E.width + D ? (O - t.width) / 2 - D : -D;
	let k = t.height, A = t.y - k / 2, j = t.y + k / 2, ee = t.x - O / 2, M = t.swimlaneContentTop === void 0 ? A + k / 3 : t.swimlaneContentTop, te = C ? 4 : 0, N = E.height + 2 * te, P, ne;
	if (C) {
		let e = Math.max(N, E.height + 2 * te), n = ee + e, r = Math.max(0, O - e);
		if (t.look === "handDrawn") {
			let i = J.svg(x), a = K(t, {
				roughness: .7,
				fill: p,
				stroke: g,
				seed: f
			}), c = K(t, {
				roughness: .7,
				fill: "none",
				stroke: g,
				seed: f
			}), l = i.rectangle(ee, A, e, k, a);
			P = x.insert(() => l, ":first-child").attr("class", o);
			let u = i.rectangle(n, A, r, k, c);
			ne = x.insert(() => u, ":first-child").attr("class", s), P.select("path:nth-child(2)").attr("style", y.join(";")), P.select("path").attr("style", b.join(";").replace("fill", "stroke"));
		} else P = x.insert("rect", ":first-child"), ne = x.insert("rect", ":first-child"), P.attr("class", o).attr("style", v).attr("x", ee).attr("y", A).attr("width", e).attr("height", k).attr("fill", p).attr("stroke", g), ne.attr("class", s).attr("style", v).attr("x", n).attr("y", A).attr("width", r).attr("height", k).attr("fill", "none").attr("stroke", g);
		let i = ee + e / 2, a = t.y;
		w.attr("transform", `translate(${i}, ${a}) rotate(-90) translate(${-E.width / 2}, ${-E.height / 2})`);
	} else {
		let e = Math.max(0, M - A), n = Math.min(N, e), r = A + n, i = Math.max(0, j - r), a = t.x - O / 2;
		if (t.look === "handDrawn") {
			let e = J.svg(x), c = K(t, {
				roughness: .7,
				fill: p,
				stroke: g,
				fillWeight: 3,
				seed: f
			}), l = K(t, {
				roughness: .7,
				fill: "none",
				stroke: g,
				seed: f
			}), u = e.rectangle(a, A, O, n, c);
			P = x.insert(() => u, ":first-child").attr("class", o);
			let d = e.rectangle(a, r, O, i, l);
			ne = x.insert(() => d, ":first-child").attr("class", s), P.select("path:nth-child(2)").attr("style", y.join(";")), P.select("path").attr("style", b.join(";").replace("fill", "stroke"));
		} else P = x.insert("rect", ":first-child"), ne = x.insert("rect", ":first-child"), P.attr("class", o).attr("style", v).attr("x", a).attr("y", A).attr("width", O).attr("height", n).attr("fill", p).attr("stroke", g), ne.attr("class", s).attr("style", v).attr("x", a).attr("y", r).attr("width", O).attr("height", i).attr("fill", "none").attr("stroke", g);
		let c = t.x - E.width / 2, l = A + (n - E.height) / 2;
		w.attr("transform", `translate(${c}, ${l})`);
	}
	if (c.trace("Swimlane data ", t, JSON.stringify(t)), _) {
		let e = w.select("span");
		e && e.attr("style", _);
	}
	return t.offsetX = 0, t.width = O, t.height = k, t.offsetY = E.height - D / 2, t.intersect = function(e) {
		return Rg(t, e);
	}, {
		cluster: x,
		labelBBox: E
	};
}, "swimlane"), M2 = /* @__PURE__ */ r(async (e, t) => {
	c.info("Creating subgraph rect for ", t.id, t);
	let n = V(), { theme: r, themeVariables: i, handDrawnSeed: a } = n, { clusterBkg: o, clusterBorder: s, borderColorArray: l } = i, { labelStyles: u, nodeStyles: d, borderStyles: f, backgroundStyles: p } = G(t), m = e.insert("g").attr("class", "cluster " + t.cssClasses).attr("id", t.domId).attr("data-look", t.look);
	xh(m, t.colorIndex, r, l);
	let h = $n(n), g = m.insert("g").attr("class", "cluster-label "), _;
	_ = t.labelType === "markdown" ? await ih(g, t.label, {
		style: t.labelStyle,
		useHtmlLabels: h,
		isNode: !0,
		width: t.width
	}) : await Xg(g, t.label, t.labelStyle || "", !1, !0);
	let v = _.getBBox();
	if ($n(n)) {
		let e = _.children[0], t = H(_);
		v = e.getBoundingClientRect(), t.attr("width", v.width), t.attr("height", v.height);
	}
	let y = t.width <= v.width + t.padding ? v.width + t.padding : t.width;
	t.diff = t.width <= v.width + t.padding ? (y - t.width) / 2 - t.padding : -t.padding;
	let b = t.height, x = t.x - y / 2, S = t.y - b / 2;
	c.trace("Data ", t, JSON.stringify(t));
	let C;
	if (t.look === "handDrawn") {
		let e = J.svg(m), n = K(t, {
			roughness: .7,
			fill: o,
			stroke: s,
			fillWeight: 3,
			seed: a
		}), r = e.path(Yg(x, S, y, b, 0), n);
		C = m.insert(() => (c.debug("Rough node insert CXC", r), r), ":first-child"), C.select("path:nth-child(2)").attr("style", f.join(";")), C.select("path").attr("style", p.join(";").replace("fill", "stroke"));
	} else C = m.insert("rect", ":first-child"), C.attr("style", d).attr("rx", t.rx).attr("ry", t.ry).attr("x", x).attr("y", S).attr("width", y).attr("height", b);
	let { subGraphTitleTopMargin: w } = Iv(n);
	if (g.attr("transform", `translate(${t.x - v.width / 2}, ${t.y - t.height / 2 + w})`), u) {
		let e = g.select("span");
		e && e.attr("style", u);
	}
	let T = C.node().getBBox();
	return t.offsetX = 0, t.width = T.width, t.height = T.height, t.offsetY = v.height - t.padding / 2, t.intersect = function(e) {
		return Rg(t, e);
	}, {
		cluster: m,
		labelBBox: v
	};
}, "rect"), N2 = /* @__PURE__ */ r((e, t) => {
	let n = e.insert("g").attr("class", "note-cluster").attr("id", t.domId), r = n.insert("rect", ":first-child"), i = 0 * t.padding, a = i / 2;
	r.attr("rx", t.rx).attr("ry", t.ry).attr("x", t.x - t.width / 2 - a).attr("y", t.y - t.height / 2 - a).attr("width", t.width + i).attr("height", t.height + i).attr("fill", "none");
	let o = r.node().getBBox();
	return t.width = o.width, t.height = o.height, t.intersect = function(e) {
		return Rg(t, e);
	}, {
		cluster: n,
		labelBBox: {
			width: 0,
			height: 0
		}
	};
}, "noteGroup"), P2 = /* @__PURE__ */ r(async (e, t) => {
	let n = V(), { theme: r, themeVariables: i, handDrawnSeed: a } = n, { altBackground: o, borderColorArray: s, compositeBackground: c, compositeTitleBackground: l, nodeBorder: u } = i, d = e.insert("g").attr("class", t.cssClasses).attr("id", t.domId).attr("data-id", t.id).attr("data-look", t.look);
	xh(d, t.colorIndex, r, s);
	let f = d.insert("g", ":first-child"), p = d.insert("g").attr("class", "cluster-label"), m = d.append("rect"), h = await Xg(p, t.label, t.labelStyle, void 0, !0), g = h.getBBox();
	if ($n(n)) {
		let e = h.children[0], t = H(h);
		g = e.getBoundingClientRect(), t.attr("width", g.width), t.attr("height", g.height);
	}
	let _ = 0 * t.padding, v = _ / 2, y = (t.width <= g.width + t.padding ? g.width + t.padding : t.width) + _;
	t.diff = t.width <= g.width + t.padding ? (y - t.width) / 2 - t.padding : -t.padding;
	let b = t.height + _, x = t.height + _ - g.height - 6, S = t.x - y / 2, C = t.y - b / 2;
	t.width = y;
	let w = t.y - t.height / 2 - v + g.height + 2, T;
	if (t.look === "handDrawn") {
		let e = t.cssClasses.includes("statediagram-cluster-alt"), n = J.svg(d), r = t.rx || t.ry ? n.path(Yg(S, C, y, b, 10), {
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
	return p.attr("transform", `translate(${t.x - g.width / 2}, ${C + 1 - ($n(n) ? 0 : 3)})`), t.height = T.node().getBBox().height, t.offsetX = 0, t.offsetY = g.height - t.padding / 2, t.labelBBox = g, t.intersect = function(e) {
		return Rg(t, e);
	}, {
		cluster: d,
		labelBBox: g
	};
}, "roundedWithTitle"), F2 = /* @__PURE__ */ r(async (e, t) => {
	c.info("Creating subgraph rect for ", t.id, t);
	let n = V(), { themeVariables: r, handDrawnSeed: i } = n, { clusterBkg: a, clusterBorder: o } = r, { labelStyles: s, nodeStyles: l, borderStyles: u, backgroundStyles: d } = G(t), f = e.insert("g").attr("class", "cluster " + t.cssClasses).attr("id", t.domId).attr("data-look", t.look), p = $n(n), m = f.insert("g").attr("class", "cluster-label "), h = await ih(m, t.label, {
		style: t.labelStyle,
		useHtmlLabels: p,
		isNode: !0,
		width: t.width
	}), g = h.getBBox();
	if ($n(n)) {
		let e = h.children[0], t = H(h);
		g = e.getBoundingClientRect(), t.attr("width", g.width), t.attr("height", g.height);
	}
	let _ = t.width <= g.width + t.padding ? g.width + t.padding : t.width;
	t.diff = t.width <= g.width + t.padding ? (_ - t.width) / 2 - t.padding : -t.padding;
	let v = t.height, y = t.x - _ / 2, b = t.y - v / 2;
	c.trace("Data ", t, JSON.stringify(t));
	let x;
	if (t.look === "handDrawn") {
		let e = J.svg(f), n = K(t, {
			roughness: .7,
			fill: a,
			stroke: o,
			fillWeight: 4,
			seed: i
		}), r = e.path(Yg(y, b, _, v, t.rx), n);
		x = f.insert(() => (c.debug("Rough node insert CXC", r), r), ":first-child"), x.select("path:nth-child(2)").attr("style", u.join(";")), x.select("path").attr("style", d.join(";").replace("fill", "stroke"));
	} else x = f.insert("rect", ":first-child"), x.attr("style", l).attr("rx", t.rx).attr("ry", t.ry).attr("x", y).attr("y", b).attr("width", _).attr("height", v);
	let { subGraphTitleTopMargin: S } = Iv(n);
	if (m.attr("transform", `translate(${t.x - g.width / 2}, ${t.y - t.height / 2 + S})`), s) {
		let e = m.select("span");
		e && e.attr("style", s);
	}
	let C = x.node().getBBox();
	return t.offsetX = 0, t.width = C.width, t.height = C.height, t.offsetY = g.height - t.padding / 2, t.intersect = function(e) {
		return Rg(t, e);
	}, {
		cluster: f,
		labelBBox: g
	};
}, "kanbanSection"), I2 = /* @__PURE__ */ r((e, t) => {
	let { theme: n, themeVariables: r, handDrawnSeed: i } = V(), { altBackground: a, nodeBorder: o, borderColorArray: s } = r, c = e.insert("g").attr("class", t.cssClasses).attr("id", t.domId).attr("data-look", t.look);
	xh(c, t.colorIndex, n, s);
	let l = c.insert("g", ":first-child"), u = 0 * t.padding, d = t.width + u;
	t.diff = -t.padding;
	let f = t.height + u, p = t.x - d / 2, m = t.y - f / 2;
	t.width = d;
	let h;
	if (t.look === "handDrawn") {
		let e = J.svg(c).rectangle(p, m, d, f, {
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
		return Rg(t, e);
	}, {
		cluster: c,
		labelBBox: {}
	};
}, "divider"), L2 = /* @__PURE__ */ r(async (e, t, n) => {
	c.info(`Creating ${n.cssClass} for `, t.id, t);
	let r = V(), { theme: i, themeVariables: a, handDrawnSeed: o } = r, { borderColorArray: s } = a, { labelStyles: l, borderStyles: u } = G(t), d = e.insert("g").attr("class", "cluster " + n.cssClass + " " + t.cssClasses).attr("id", t.domId ?? t.id).attr("data-look", t.look);
	xh(d, t.colorIndex, i, s);
	let f = $n(r), p = d.insert("g").attr("class", "cluster-label"), m = {
		width: 0,
		height: 0
	}, h = t.label?.trim();
	if (h) {
		let e;
		if (e = t.labelType === "markdown" ? await ih(p, t.label, {
			style: t.labelStyle,
			useHtmlLabels: f,
			isNode: !0,
			width: t.width
		}) : await Xg(p, t.label, t.labelStyle || "", !1, !0), m = e.getBBox(), f) {
			let t = e.children[0], n = H(e);
			m = t.getBoundingClientRect(), n.attr("width", m.width), n.attr("height", m.height);
		}
	}
	let g = t.width <= m.width + t.padding ? m.width + t.padding : t.width;
	t.diff = t.width <= m.width + t.padding ? (g - t.width) / 2 - t.padding : -t.padding;
	let _ = t.height, v = t.x - g / 2, y = t.y - _ / 2, b;
	if (t.look === "handDrawn") {
		let e = J.svg(d), r = K(t, {
			roughness: n.roughness,
			fill: n.fill,
			stroke: n.stroke,
			strokeWidth: n.strokeWidth,
			seed: o,
			...n.fill === "none" ? { fillWeight: 0 } : { fillStyle: "solid" },
			...n.strokeDash ? { strokeLineDash: n.strokeDash } : {}
		}), i = e.path(Yg(v, y, g, _, n.rx), r);
		b = d.insert(() => i, ":first-child"), b.select("path:nth-child(2)").attr("style", u.join(";"));
	} else b = d.insert("rect", ":first-child"), b.attr("rx", n.rx).attr("ry", n.rx).attr("x", v).attr("y", y).attr("width", g).attr("height", _).attr("fill", n.fill).attr("stroke", n.stroke).attr("stroke-width", n.strokeWidth + "px"), n.strokeDash && b.attr("stroke-dasharray", n.strokeDash.join(", "));
	if (h) {
		let { subGraphTitleTopMargin: e } = Iv(r);
		if (p.attr("transform", `translate(${t.x - m.width / 2}, ${t.y - t.height / 2 + e})`), l) {
			let e = p.select("span");
			e && e.attr("style", l);
		}
	}
	let x = b.node().getBBox();
	return t.offsetX = 0, t.width = x.width, t.height = x.height, t.offsetY = m.height - t.padding / 2, t.intersect = function(e) {
		return Rg(t, e);
	}, {
		cluster: d,
		labelBBox: m
	};
}, "createContainerGroup"), R2 = /* @__PURE__ */ r(async (e, t) => {
	let { themeVariables: n } = V();
	return L2(e, t, {
		cssClass: "flow-cluster",
		rx: 10,
		fill: "none",
		stroke: n.flowContainerStroke || n.secondaryBorderColor,
		strokeWidth: .75,
		roughness: .7
	});
}, "flowGroup"), z2 = /* @__PURE__ */ r((e, t) => {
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
}, "getUsecaseSystemBoundaryGeometry"), B2 = {
	rect: M2,
	squareRect: M2,
	roundedWithTitle: P2,
	noteGroup: N2,
	divider: I2,
	kanbanSection: F2,
	flowGroup: R2,
	usecaseSystemBoundary: /* @__PURE__ */ r(async (e, t) => {
		c.info("Creating usecase system boundary for ", t.id, t);
		let n = V(), { theme: r, themeVariables: i, handDrawnSeed: a } = n, { clusterBkg: o, clusterBorder: s, borderColorArray: l } = i, { labelStyles: u, nodeStyles: d } = G(t), { stylesMap: f } = ch(t), p = t.boundaryType || "rect", m = e.insert("g").attr("class", `cluster usecase-system-boundary usecase-system-boundary-${p} ${t.cssClasses}`).attr("id", typeof t.domId == "string" ? t.domId : t.id).attr("data-boundary-type", p).attr("data-look", t.look);
		xh(m, t.colorIndex, r, l);
		let h = $n(n), g = m.insert("g").attr("class", "cluster-label system-boundary-title"), _ = await ih(g, t.label, {
			style: u,
			useHtmlLabels: h,
			isNode: !0
		}), v = _.getBBox();
		if (h) {
			let e = _.children[0], t = H(_);
			v = e.getBoundingClientRect(), t.attr("width", v.width), t.attr("height", v.height);
		}
		let { width: y, height: b, x, y: S, bodyY: C, bodyHeight: w, tabHeight: T, tabWidth: E } = z2(t, v);
		t.diff = t.width <= v.width + t.padding ? (y - t.width) / 2 - t.padding : -t.padding;
		let D = K(t, {
			fill: f.get("fill") || o,
			stroke: f.get("stroke") || s,
			strokeWidth: f.get("stroke-width")?.replace("px", "") || 1,
			seed: a
		});
		if (t.look === "handDrawn") {
			let e = J.svg(m), t = e.rectangle(x, C, y, w, D);
			if (m.insert(() => t, ":first-child").attr("class", "boundary-body label-container"), p === "package") {
				let t = e.rectangle(x, S, E, T, D);
				m.insert(() => t, ":first-child").attr("class", "boundary-tab system-boundary-package-tab label-container");
			}
		} else m.insert("rect", ":first-child").attr("class", "boundary-body label-container").attr("style", d).attr("x", x).attr("y", C).attr("width", y).attr("height", w), p === "package" && m.insert("rect", ":first-child").attr("class", "boundary-tab system-boundary-package-tab label-container").attr("style", d).attr("x", x).attr("y", S).attr("width", E).attr("height", T);
		let { subGraphTitleTopMargin: O } = Iv(n);
		return p === "package" ? g.attr("transform", `translate(${x + (E - v.width) / 2}, ${S + (T - v.height) / 2})`) : g.attr("transform", `translate(${t.x - v.width / 2}, ${S + O})`), u && (g.attr("style", u), g.select("span").attr("style", u)), t.offsetX = 0, t.width = y, t.height = b, t.offsetY = v.height - t.padding / 2, t.labelBBox = v, t.intersect = function(e) {
			return Rg(t, e);
		}, {
			cluster: m,
			labelBBox: v
		};
	}, "usecaseSystemBoundary"),
	swimlane: j2,
	pool: /* @__PURE__ */ r((e, t) => j2(e, t, { variant: "pool" }), "pool")
}, V2 = /* @__PURE__ */ new Set(["noteGroup", "divider"]), H2 = /* @__PURE__ */ r((e) => !V2.has(e ?? "rect"), "clusterPaintsTitle"), U2 = /* @__PURE__ */ new Map(), W2 = /* @__PURE__ */ r(async (e, t) => {
	let n = await B2[t.shape || "rect"](e, t);
	return U2.set(t.id, n), n;
}, "insertCluster"), G2 = /* @__PURE__ */ r(() => {
	U2 = /* @__PURE__ */ new Map();
}, "clear"), K2 = {
	common: Er,
	getConfig: B,
	insertCluster: W2,
	insertEdge: w2,
	insertEdgeLabel: e2,
	insertMarkers: A2,
	insertNode: Rv,
	interpolateToCurve: hf,
	labelHelper: Y,
	log: c,
	positionEdgeLabel: i2
}, q2 = [
	"elk.stress",
	"elk.force",
	"elk.mrtree",
	"elk.sporeOverlap",
	"elk.box",
	"elk.rectpacking"
], J2 = /* @__PURE__ */ Object.create(null), Y2 = /* @__PURE__ */ r((e) => {
	for (let t of e) J2[t.name] = t;
}, "registerLayoutLoaders"), X2 = /* @__PURE__ */ r(() => {
	let e = /* @__PURE__ */ r(async () => await import("./elk-XV6XMXQE-cs9NIRkM.js"), "loader");
	return [{
		name: "elk",
		loader: e,
		algorithm: "elk.layered"
	}, ...q2.map((t) => ({
		name: t,
		loader: e,
		algorithm: t
	}))];
}, "elkLayoutLoaders");
(/* @__PURE__ */ r(() => {
	Y2([
		{
			name: "dagre",
			loader: /* @__PURE__ */ r(async () => await import("./dagre-SPEB5RXH-CYgxKTED.js"), "loader")
		},
		{
			name: "swimlane",
			loader: /* @__PURE__ */ r(async () => await import("./swimlanes-UMQ2AFYF-B88ToSsC.js"), "loader")
		},
		{
			name: "cose-bilkent",
			loader: /* @__PURE__ */ r(async () => await import("./cose-bilkent-JH36ORCC-DAZzYghc.js"), "loader")
		},
		...X2()
	]);
}, "registerDefaultLayoutLoaders"))();
var Z2 = /* @__PURE__ */ r(async (e, t) => {
	if (!Object.hasOwn(J2, e.layoutAlgorithm)) throw Error(`Unknown layout algorithm: ${e.layoutAlgorithm}`);
	if (e.diagramId) for (let t of e.nodes) {
		let n = t.domId || t.id;
		t.domId = `${e.diagramId}-${n}`;
	}
	let n = J2[e.layoutAlgorithm], r = await n.loader();
	ah(t, e.config);
	let i = await r.render(e, t, K2, { algorithm: n.algorithm });
	return Hy(t.node()), i;
}, "render"), Q2 = "dagre", $2 = /* @__PURE__ */ r((e = "", { fallback: t = Q2 } = {}) => {
	if (Object.hasOwn(J2, e)) return e;
	for (let n of [t, Q2]) if (Object.hasOwn(J2, n)) return c.warn(`Layout algorithm ${e} is not registered. Using ${n} as fallback.`), n;
	throw Error(`Neither layout algorithm ${e}, ${t}, nor ${Q2} is registered.`);
}, "getRegisteredLayoutAlgorithm");
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.core/chunk-HPSUCWAI.mjs
function e4(e) {
	return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
r(e4, "getDefaultExportFromCjs");
var t4 = {}, n4 = {}, r4 = {}, i4;
function a4() {
	if (i4) return r4;
	i4 = 1;
	function e(e) {
		return e == null;
	}
	r(e, "isNothing");
	function t(e) {
		return typeof e == "object" && !!e;
	}
	r(t, "isObject");
	function n(t) {
		return Array.isArray(t) ? t : e(t) ? [] : [t];
	}
	r(n, "toArray");
	function i(e, t) {
		if (t) {
			let n = Object.keys(t);
			for (let r = 0, i = n.length; r < i; r += 1) {
				let i = n[r];
				e[i] = t[i];
			}
		}
		return e;
	}
	r(i, "extend");
	function a(e, t) {
		let n = "";
		for (let r = 0; r < t; r += 1) n += e;
		return n;
	}
	r(a, "repeat");
	function o(e) {
		return e === 0 && 1 / e == -1e400;
	}
	return r(o, "isNegativeZero"), r4.isNothing = e, r4.isObject = t, r4.toArray = n, r4.repeat = a, r4.isNegativeZero = o, r4.extend = i, r4;
}
r(a4, "requireCommon");
var o4, s4;
function c4() {
	if (s4) return o4;
	s4 = 1;
	function e(e, t) {
		let n = "", r = e.reason || "(unknown reason)";
		return e.mark ? (e.mark.name && (n += "in \"" + e.mark.name + "\" "), n += "(" + (e.mark.line + 1) + ":" + (e.mark.column + 1) + ")", !t && e.mark.snippet && (n += "\n\n" + e.mark.snippet), r + " " + n) : r;
	}
	r(e, "formatError");
	function t(t, n) {
		Error.call(this), this.name = "YAMLException", this.reason = t, this.mark = n, this.message = e(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = (/* @__PURE__ */ Error()).stack || "";
	}
	return r(t, "YAMLException2"), t.prototype = Object.create(Error.prototype), t.prototype.constructor = t, t.prototype.toString = /* @__PURE__ */ r(function(t) {
		return this.name + ": " + e(this, t);
	}, "toString"), o4 = t, o4;
}
r(c4, "requireException");
var l4, u4;
function d4() {
	if (u4) return l4;
	u4 = 1;
	let e = a4();
	function t(e, t, n, r, i) {
		let a = "", o = "", s = Math.floor(i / 2) - 1;
		return r - t > s && (a = " ... ", t = r - s + a.length), n - r > s && (o = " ...", n = r + s - o.length), {
			str: a + e.slice(t, n).replace(/\t/g, "→") + o,
			pos: r - t + a.length
		};
	}
	r(t, "getLine");
	function n(t, n) {
		return e.repeat(" ", n - t.length) + t;
	}
	r(n, "padStart");
	function i(r, i) {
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
	return r(i, "makeSnippet"), l4 = i, l4;
}
r(d4, "requireSnippet");
var f4, p4;
function m4() {
	if (p4) return f4;
	p4 = 1;
	let e = c4(), t = [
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
	function i(e) {
		let t = {};
		return e !== null && Object.keys(e).forEach(function(n) {
			e[n].forEach(function(e) {
				t[String(e)] = n;
			});
		}), t;
	}
	r(i, "compileStyleAliases");
	function a(r, a) {
		if (a ||= {}, Object.keys(a).forEach(function(n) {
			if (t.indexOf(n) === -1) throw new e("Unknown option \"" + n + "\" is met in definition of \"" + r + "\" YAML type.");
		}), this.options = a, this.tag = r, this.kind = a.kind || null, this.resolve = a.resolve || function() {
			return !0;
		}, this.construct = a.construct || function(e) {
			return e;
		}, this.instanceOf = a.instanceOf || null, this.predicate = a.predicate || null, this.represent = a.represent || null, this.representName = a.representName || null, this.defaultStyle = a.defaultStyle || null, this.multi = a.multi || !1, this.styleAliases = i(a.styleAliases || null), n.indexOf(this.kind) === -1) throw new e("Unknown kind \"" + this.kind + "\" is specified for \"" + r + "\" YAML type.");
	}
	return r(a, "Type2"), f4 = a, f4;
}
r(m4, "requireType");
var h4, g4;
function _4() {
	if (g4) return h4;
	g4 = 1;
	let e = c4(), t = m4();
	function n(e, t) {
		let n = [];
		return e[t].forEach(function(e) {
			let t = n.length;
			n.forEach(function(n, r) {
				n.tag === e.tag && n.kind === e.kind && n.multi === e.multi && (t = r);
			}), n[t] = e;
		}), n;
	}
	r(n, "compileList");
	function i() {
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
		r(t, "collectType");
		for (let e = 0, n = arguments.length; e < n; e += 1) arguments[e].forEach(t);
		return e;
	}
	r(i, "compileMap");
	function a(e) {
		return this.extend(e);
	}
	return r(a, "Schema2"), a.prototype.extend = /* @__PURE__ */ r(function(r) {
		let o = [], s = [];
		if (r instanceof t) s.push(r);
		else if (Array.isArray(r)) s = s.concat(r);
		else if (r && (Array.isArray(r.implicit) || Array.isArray(r.explicit))) r.implicit && (o = o.concat(r.implicit)), r.explicit && (s = s.concat(r.explicit));
		else throw new e("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
		o.forEach(function(n) {
			if (!(n instanceof t)) throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
			if (n.loadKind && n.loadKind !== "scalar") throw new e("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
			if (n.multi) throw new e("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
		}), s.forEach(function(n) {
			if (!(n instanceof t)) throw new e("Specified list of YAML types (or a single Type object) contains a non-Type object.");
		});
		let c = Object.create(a.prototype);
		return c.implicit = (this.implicit || []).concat(o), c.explicit = (this.explicit || []).concat(s), c.compiledImplicit = n(c, "implicit"), c.compiledExplicit = n(c, "explicit"), c.compiledTypeMap = i(c.compiledImplicit, c.compiledExplicit), c;
	}, "extend"), h4 = a, h4;
}
r(_4, "requireSchema");
var v4, y4;
function b4() {
	return y4 || (y4 = 1, v4 = new (m4())("tag:yaml.org,2002:str", {
		kind: "scalar",
		construct: /* @__PURE__ */ r(function(e) {
			return e === null ? "" : e;
		}, "construct")
	})), v4;
}
r(b4, "requireStr");
var x4, S4;
function C4() {
	return S4 || (S4 = 1, x4 = new (m4())("tag:yaml.org,2002:seq", {
		kind: "sequence",
		construct: /* @__PURE__ */ r(function(e) {
			return e === null ? [] : e;
		}, "construct")
	})), x4;
}
r(C4, "requireSeq");
var w4, T4;
function E4() {
	return T4 || (T4 = 1, w4 = new (m4())("tag:yaml.org,2002:map", {
		kind: "mapping",
		construct: /* @__PURE__ */ r(function(e) {
			return e === null ? {} : e;
		}, "construct")
	})), w4;
}
r(E4, "requireMap");
var D4, O4;
function k4() {
	return O4 || (O4 = 1, D4 = new (_4())({ explicit: [
		b4(),
		C4(),
		E4()
	] })), D4;
}
r(k4, "requireFailsafe");
var A4, j4;
function M4() {
	if (j4) return A4;
	j4 = 1;
	let e = m4();
	function t(e) {
		if (e === null) return !0;
		let t = e.length;
		return t === 1 && e === "~" || t === 4 && (e === "null" || e === "Null" || e === "NULL");
	}
	r(t, "resolveYamlNull");
	function n() {
		return null;
	}
	r(n, "constructYamlNull");
	function i(e) {
		return e === null;
	}
	return r(i, "isNull"), A4 = new e("tag:yaml.org,2002:null", {
		kind: "scalar",
		resolve: t,
		construct: n,
		predicate: i,
		represent: {
			canonical: /* @__PURE__ */ r(function() {
				return "~";
			}, "canonical"),
			lowercase: /* @__PURE__ */ r(function() {
				return "null";
			}, "lowercase"),
			uppercase: /* @__PURE__ */ r(function() {
				return "NULL";
			}, "uppercase"),
			camelcase: /* @__PURE__ */ r(function() {
				return "Null";
			}, "camelcase"),
			empty: /* @__PURE__ */ r(function() {
				return "";
			}, "empty")
		},
		defaultStyle: "lowercase"
	}), A4;
}
r(M4, "require_null");
var N4, P4;
function F4() {
	if (P4) return N4;
	P4 = 1;
	let e = m4();
	function t(e) {
		if (e === null) return !1;
		let t = e.length;
		return t === 4 && (e === "true" || e === "True" || e === "TRUE") || t === 5 && (e === "false" || e === "False" || e === "FALSE");
	}
	r(t, "resolveYamlBoolean");
	function n(e) {
		return e === "true" || e === "True" || e === "TRUE";
	}
	r(n, "constructYamlBoolean");
	function i(e) {
		return Object.prototype.toString.call(e) === "[object Boolean]";
	}
	return r(i, "isBoolean"), N4 = new e("tag:yaml.org,2002:bool", {
		kind: "scalar",
		resolve: t,
		construct: n,
		predicate: i,
		represent: {
			lowercase: /* @__PURE__ */ r(function(e) {
				return e ? "true" : "false";
			}, "lowercase"),
			uppercase: /* @__PURE__ */ r(function(e) {
				return e ? "TRUE" : "FALSE";
			}, "uppercase"),
			camelcase: /* @__PURE__ */ r(function(e) {
				return e ? "True" : "False";
			}, "camelcase")
		},
		defaultStyle: "lowercase"
	}), N4;
}
r(F4, "requireBool");
var I4, L4;
function R4() {
	if (L4) return I4;
	L4 = 1;
	let e = a4(), t = m4();
	function n(e) {
		return e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102;
	}
	r(n, "isHexCode");
	function i(e) {
		return e >= 48 && e <= 55;
	}
	r(i, "isOctCode");
	function a(e) {
		return e >= 48 && e <= 57;
	}
	r(a, "isDecCode");
	function o(e) {
		if (e === null) return !1;
		let t = e.length, r = 0, o = !1;
		if (!t) return !1;
		let c = e[r];
		if ((c === "-" || c === "+") && (c = e[++r]), c === "0") {
			if (r + 1 === t) return !0;
			if (c = e[++r], c === "b") {
				for (r++; r < t; r++) {
					if (c = e[r], c !== "0" && c !== "1") return !1;
					o = !0;
				}
				return o && isFinite(s(e));
			}
			if (c === "x") {
				for (r++; r < t; r++) {
					if (!n(e.charCodeAt(r))) return !1;
					o = !0;
				}
				return o && isFinite(s(e));
			}
			if (c === "o") {
				for (r++; r < t; r++) {
					if (!i(e.charCodeAt(r))) return !1;
					o = !0;
				}
				return o && isFinite(s(e));
			}
		}
		for (; r < t; r++) {
			if (!a(e.charCodeAt(r))) return !1;
			o = !0;
		}
		return o ? isFinite(s(e)) : !1;
	}
	r(o, "resolveYamlInteger");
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
	r(s, "parseYamlInteger");
	function c(e) {
		return s(e);
	}
	r(c, "constructYamlInteger");
	function l(t) {
		return Object.prototype.toString.call(t) === "[object Number]" && t % 1 == 0 && !e.isNegativeZero(t);
	}
	return r(l, "isInteger"), I4 = new t("tag:yaml.org,2002:int", {
		kind: "scalar",
		resolve: o,
		construct: c,
		predicate: l,
		represent: {
			binary: /* @__PURE__ */ r(function(e) {
				return e >= 0 ? "0b" + e.toString(2) : "-0b" + e.toString(2).slice(1);
			}, "binary"),
			octal: /* @__PURE__ */ r(function(e) {
				return e >= 0 ? "0o" + e.toString(8) : "-0o" + e.toString(8).slice(1);
			}, "octal"),
			decimal: /* @__PURE__ */ r(function(e) {
				return e.toString(10);
			}, "decimal"),
			hexadecimal: /* @__PURE__ */ r(function(e) {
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
	}), I4;
}
r(R4, "requireInt");
var z4, B4;
function V4() {
	if (B4) return z4;
	B4 = 1;
	let e = a4(), t = m4(), n = /* @__PURE__ */ RegExp("^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), i = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
	function a(e) {
		return e === null || !n.test(e) ? !1 : isFinite(parseFloat(e, 10)) ? !0 : i.test(e);
	}
	r(a, "resolveYamlFloat");
	function o(e) {
		let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
		return "+-".indexOf(t[0]) >= 0 && (t = t.slice(1)), t === ".inf" ? n === 1 ? 1e400 : -1e400 : t === ".nan" ? NaN : n * parseFloat(t, 10);
	}
	r(o, "constructYamlFloat");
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
	r(c, "representYamlFloat");
	function l(t) {
		return Object.prototype.toString.call(t) === "[object Number]" && (t % 1 != 0 || e.isNegativeZero(t));
	}
	return r(l, "isFloat"), z4 = new t("tag:yaml.org,2002:float", {
		kind: "scalar",
		resolve: a,
		construct: o,
		predicate: l,
		represent: c,
		defaultStyle: "lowercase"
	}), z4;
}
r(V4, "requireFloat");
var H4, U4;
function W4() {
	return U4 || (U4 = 1, H4 = k4().extend({ implicit: [
		M4(),
		F4(),
		R4(),
		V4()
	] })), H4;
}
r(W4, "requireJson");
var G4, K4;
function q4() {
	return K4 || (K4 = 1, G4 = W4()), G4;
}
r(q4, "requireCore");
var J4, Y4;
function X4() {
	if (Y4) return J4;
	Y4 = 1;
	let e = m4(), t = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), n = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
	function i(e) {
		return e === null ? !1 : t.exec(e) !== null || n.exec(e) !== null;
	}
	r(i, "resolveYamlTimestamp");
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
	r(a, "constructYamlTimestamp");
	function o(e) {
		return e.toISOString();
	}
	return r(o, "representYamlTimestamp"), J4 = new e("tag:yaml.org,2002:timestamp", {
		kind: "scalar",
		resolve: i,
		construct: a,
		instanceOf: Date,
		represent: o
	}), J4;
}
r(X4, "requireTimestamp");
var Z4, Q4;
function $4() {
	if (Q4) return Z4;
	Q4 = 1;
	let e = m4();
	function t(e) {
		return e === "<<" || e === null;
	}
	return r(t, "resolveYamlMerge"), Z4 = new e("tag:yaml.org,2002:merge", {
		kind: "scalar",
		resolve: t
	}), Z4;
}
r($4, "requireMerge");
var e3, t3;
function n3() {
	if (t3) return e3;
	t3 = 1;
	let e = m4();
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
	r(t, "resolveYamlBinary");
	function n(e) {
		let t = e.replace(/[\r\n=]/g, ""), n = t.length, r = 0, i = [];
		for (let e = 0; e < n; e++) e % 4 == 0 && e && (i.push(r >> 16 & 255), i.push(r >> 8 & 255), i.push(r & 255)), r = r << 6 | "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r".indexOf(t.charAt(e));
		let a = n % 4 * 6;
		return a === 0 ? (i.push(r >> 16 & 255), i.push(r >> 8 & 255), i.push(r & 255)) : a === 18 ? (i.push(r >> 10 & 255), i.push(r >> 2 & 255)) : a === 12 && i.push(r >> 4 & 255), new Uint8Array(i);
	}
	r(n, "constructYamlBinary");
	function i(e) {
		let t = "", n = 0, r = e.length, i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r";
		for (let a = 0; a < r; a++) a % 3 == 0 && a && (t += i[n >> 18 & 63], t += i[n >> 12 & 63], t += i[n >> 6 & 63], t += i[n & 63]), n = (n << 8) + e[a];
		let a = r % 3;
		return a === 0 ? (t += i[n >> 18 & 63], t += i[n >> 12 & 63], t += i[n >> 6 & 63], t += i[n & 63]) : a === 2 ? (t += i[n >> 10 & 63], t += i[n >> 4 & 63], t += i[n << 2 & 63], t += i[64]) : a === 1 && (t += i[n >> 2 & 63], t += i[n << 4 & 63], t += i[64], t += i[64]), t;
	}
	r(i, "representYamlBinary");
	function a(e) {
		return Object.prototype.toString.call(e) === "[object Uint8Array]";
	}
	return r(a, "isBinary"), e3 = new e("tag:yaml.org,2002:binary", {
		kind: "scalar",
		resolve: t,
		construct: n,
		predicate: a,
		represent: i
	}), e3;
}
r(n3, "requireBinary");
var r3, i3;
function a3() {
	if (i3) return r3;
	i3 = 1;
	let e = m4(), t = Object.prototype.hasOwnProperty, n = Object.prototype.toString;
	function i(e) {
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
	r(i, "resolveYamlOmap");
	function a(e) {
		return e === null ? [] : e;
	}
	return r(a, "constructYamlOmap"), r3 = new e("tag:yaml.org,2002:omap", {
		kind: "sequence",
		resolve: i,
		construct: a
	}), r3;
}
r(a3, "requireOmap");
var o3, s3;
function c3() {
	if (s3) return o3;
	s3 = 1;
	let e = m4(), t = Object.prototype.toString;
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
	r(n, "resolveYamlPairs");
	function i(e) {
		if (e === null) return [];
		let t = e, n = Array(t.length);
		for (let e = 0, r = t.length; e < r; e += 1) {
			let r = t[e], i = Object.keys(r);
			n[e] = [i[0], r[i[0]]];
		}
		return n;
	}
	return r(i, "constructYamlPairs"), o3 = new e("tag:yaml.org,2002:pairs", {
		kind: "sequence",
		resolve: n,
		construct: i
	}), o3;
}
r(c3, "requirePairs");
var l3, u3;
function d3() {
	if (u3) return l3;
	u3 = 1;
	let e = m4(), t = Object.prototype.hasOwnProperty;
	function n(e) {
		if (e === null) return !0;
		let n = e;
		for (let e in n) if (t.call(n, e) && n[e] !== null) return !1;
		return !0;
	}
	r(n, "resolveYamlSet");
	function i(e) {
		return e === null ? {} : e;
	}
	return r(i, "constructYamlSet"), l3 = new e("tag:yaml.org,2002:set", {
		kind: "mapping",
		resolve: n,
		construct: i
	}), l3;
}
r(d3, "requireSet");
var f3, p3;
function m3() {
	return p3 || (p3 = 1, f3 = q4().extend({
		implicit: [X4(), $4()],
		explicit: [
			n3(),
			a3(),
			c3(),
			d3()
		]
	})), f3;
}
r(m3, "require_default");
var h3;
function g3() {
	if (h3) return n4;
	h3 = 1;
	let e = a4(), t = c4(), n = d4(), i = m3(), a = Object.prototype.hasOwnProperty, o = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, s = /[\x85\u2028\u2029]/, c = /[,\[\]{}]/, l = /^(?:!|!!|![0-9A-Za-z-]+!)$/, u = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
	function d(e) {
		return Object.prototype.toString.call(e);
	}
	r(d, "_class");
	function f(e) {
		return e === 10 || e === 13;
	}
	r(f, "isEol");
	function p(e) {
		return e === 9 || e === 32;
	}
	r(p, "isWhiteSpace");
	function m(e) {
		return e === 9 || e === 32 || e === 10 || e === 13;
	}
	r(m, "isWsOrEol");
	function h(e) {
		return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
	}
	r(h, "isFlowIndicator");
	function g(e) {
		if (e >= 48 && e <= 57) return e - 48;
		let t = e | 32;
		return t >= 97 && t <= 102 ? t - 97 + 10 : -1;
	}
	r(g, "fromHexCode");
	function _(e) {
		return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
	}
	r(_, "escapedHexLen");
	function v(e) {
		return e >= 48 && e <= 57 ? e - 48 : -1;
	}
	r(v, "fromDecimalCode");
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
	r(y, "simpleEscapeSequence");
	function b(e) {
		return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode((e - 65536 >> 10) + 55296, (e - 65536 & 1023) + 56320);
	}
	r(b, "charFromCodepoint");
	function x(e, t, n) {
		t === "__proto__" ? Object.defineProperty(e, t, {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			value: n
		}) : e[t] = n;
	}
	r(x, "setProperty");
	let S = Array(256), C = Array(256);
	for (let e = 0; e < 256; e++) S[e] = +!!y(e), C[e] = y(e);
	function w(e, t) {
		this.input = e, this.filename = t.filename || null, this.schema = t.schema || i, this.onWarning = t.onWarning || null, this.legacy = t.legacy || !1, this.json = t.json || !1, this.listener = t.listener || null, this.maxDepth = typeof t.maxDepth == "number" ? t.maxDepth : 100, this.maxTotalMergeKeys = typeof t.maxTotalMergeKeys == "number" ? t.maxTotalMergeKeys : 1e4, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = e.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.totalMergeKeys = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
	}
	r(w, "State");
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
	r(T, "generateError");
	function E(e, t) {
		throw T(e, t);
	}
	r(E, "throwError");
	function D(e, t) {
		e.onWarning && e.onWarning.call(null, T(e, t));
	}
	r(D, "throwWarning");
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
	r(O, "storeAnchor");
	function k(e) {
		e.anchorMapTransactions.push(/* @__PURE__ */ Object.create(null));
	}
	r(k, "beginAnchorTransaction");
	function A(e) {
		let t = e.anchorMapTransactions.pop(), n = e.anchorMapTransactions;
		if (n.length === 0) return;
		let r = n[n.length - 1], i = Object.keys(t);
		for (let e = 0, n = i.length; e < n; e += 1) {
			let n = i[e];
			a.call(r, n) || (r[n] = t[n]);
		}
	}
	r(A, "commitAnchorTransaction");
	function j(e) {
		let t = e.anchorMapTransactions.pop(), n = Object.keys(t);
		for (let r = n.length - 1; r >= 0; --r) {
			let i = t[n[r]];
			i.existed ? e.anchorMap[n[r]] = i.value : delete e.anchorMap[n[r]];
		}
	}
	r(j, "rollbackAnchorTransaction");
	function ee(e) {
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
	r(ee, "snapshotState");
	function M(e, t) {
		e.position = t.position, e.line = t.line, e.lineStart = t.lineStart, e.lineIndent = t.lineIndent, e.firstTabInLine = t.firstTabInLine, e.tag = t.tag, e.anchor = t.anchor, e.kind = t.kind, e.result = t.result;
	}
	r(M, "restoreState");
	let te = {
		YAML: /* @__PURE__ */ r(function(e, t, n) {
			e.version !== null && E(e, "duplication of %YAML directive"), n.length !== 1 && E(e, "YAML directive accepts exactly one argument");
			let r = /^([0-9]+)\.([0-9]+)$/.exec(n[0]);
			r === null && E(e, "ill-formed argument of the YAML directive");
			let i = parseInt(r[1], 10), a = parseInt(r[2], 10);
			i !== 1 && E(e, "unacceptable YAML version of the document"), e.version = n[0], e.checkLineBreaks = a < 2, a !== 1 && a !== 2 && D(e, "unsupported YAML version of the document");
		}, "handleYamlDirective"),
		TAG: /* @__PURE__ */ r(function(e, t, n) {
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
	function N(e, t, n, r) {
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
	r(N, "captureSegment");
	function P(e) {
		e.totalMergeKeys++, e.maxTotalMergeKeys !== -1 && e.totalMergeKeys > e.maxTotalMergeKeys && E(e, "merge keys exceeded maxTotalMergeKeys (" + e.maxTotalMergeKeys + ")");
	}
	r(P, "chargeMergeWork");
	function ne(t, n, r, i) {
		e.isObject(r) || E(t, "cannot merge mappings; the provided source object is unacceptable"), P(t);
		let o = Object.keys(r);
		for (let e = 0, s = o.length; e < s; e += 1) {
			let s = o[e];
			P(t), a.call(n, s) || (x(n, s, r[s]), i[s] = !0);
		}
	}
	r(ne, "mergeMappings");
	function re(e, t, n, r, i, o, s, c, l) {
		if (Array.isArray(i)) {
			i = Array.prototype.slice.call(i);
			for (let t = 0, n = i.length; t < n; t += 1) Array.isArray(i[t]) && E(e, "nested arrays are not supported inside keys"), typeof i == "object" && d(i[t]) === "[object Object]" && (i[t] = "[object Object]");
		}
		if (typeof i == "object" && d(i) === "[object Object]" && (i = "[object Object]"), i = String(i), t === null && (t = {}), r === "tag:yaml.org,2002:merge") {
			if (Array.isArray(o)) {
				o.length > 100 && E(e, "abnormal merge sequence size");
				for (let r = 0, i = o.length; r < i; r += 1) ne(e, t, o[r], n);
			} else ne(e, t, o, n);
		} else !e.json && !a.call(n, i) && a.call(t, i) && (e.line = s || e.line, e.lineStart = c || e.lineStart, e.position = l || e.position, E(e, "duplicated mapping key")), x(t, i, o), delete n[i];
		return t;
	}
	r(re, "storeMappingPair");
	function ie(e) {
		let t = e.input.charCodeAt(e.position);
		t === 10 ? e.position++ : t === 13 ? (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++) : E(e, "a line break is expected"), e.line += 1, e.lineStart = e.position, e.firstTabInLine = -1;
	}
	r(ie, "readLineBreak");
	function F(e, t, n) {
		let r = 0, i = e.input.charCodeAt(e.position);
		for (; i !== 0;) {
			for (; p(i);) i === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), i = e.input.charCodeAt(++e.position);
			if (t && i === 35) do
				i = e.input.charCodeAt(++e.position);
			while (i !== 10 && i !== 13 && i !== 0);
			if (f(i)) for (ie(e), i = e.input.charCodeAt(e.position), r++, e.lineIndent = 0; i === 32;) e.lineIndent++, i = e.input.charCodeAt(++e.position);
			else break;
		}
		return n !== -1 && r !== 0 && e.lineIndent < n && D(e, "deficient indentation"), r;
	}
	r(F, "skipSeparationSpace");
	function ae(e) {
		let t = e.position, n = e.input.charCodeAt(t);
		return !!((n === 45 || n === 46) && n === e.input.charCodeAt(t + 1) && n === e.input.charCodeAt(t + 2) && (t += 3, n = e.input.charCodeAt(t), n === 0 || m(n)));
	}
	r(ae, "testDocumentSeparator");
	function oe(t, n) {
		n === 1 ? t.result += " " : n > 1 && (t.result += e.repeat("\n", n - 1));
	}
	r(oe, "writeFoldedLines");
	function I(e, t, n) {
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
			} else if (e.position === e.lineStart && ae(e) || n && h(d)) break;
			else if (f(d)) {
				if (o = e.line, s = e.lineStart, c = e.lineIndent, F(e, !1, -1), e.lineIndent >= t) {
					a = !0, d = e.input.charCodeAt(e.position);
					continue;
				}
				e.position = i, e.line = o, e.lineStart = s, e.lineIndent = c;
				break;
			}
			a &&= (N(e, r, i, !1), oe(e, e.line - o), r = i = e.position, !1), p(d) || (i = e.position + 1), d = e.input.charCodeAt(++e.position);
		}
		return N(e, r, i, !1), e.result ? !0 : (e.kind = l, e.result = u, !1);
	}
	r(I, "readPlainScalar");
	function se(e, t) {
		let n, r, i = e.input.charCodeAt(e.position);
		if (i !== 39) return !1;
		for (e.kind = "scalar", e.result = "", e.position++, n = r = e.position; (i = e.input.charCodeAt(e.position)) !== 0;) if (i === 39) {
			if (N(e, n, e.position, !0), i = e.input.charCodeAt(++e.position), i === 39) n = e.position, e.position++, r = e.position;
			else return !0;
		} else f(i) ? (N(e, n, r, !0), oe(e, F(e, !1, t)), n = r = e.position) : e.position === e.lineStart && ae(e) ? E(e, "unexpected end of the document within a single quoted scalar") : (e.position++, p(i) || (r = e.position));
		E(e, "unexpected end of the stream within a single quoted scalar");
	}
	r(se, "readSingleQuotedScalar");
	function ce(e, t) {
		let n, r, i, a = e.input.charCodeAt(e.position);
		if (a !== 34) return !1;
		for (e.kind = "scalar", e.result = "", e.position++, n = r = e.position; (a = e.input.charCodeAt(e.position)) !== 0;) if (a === 34) return N(e, n, e.position, !0), e.position++, !0;
		else if (a === 92) {
			if (N(e, n, e.position, !0), a = e.input.charCodeAt(++e.position), f(a)) F(e, !1, t);
			else if (a < 256 && S[a]) e.result += C[a], e.position++;
			else if ((i = _(a)) > 0) {
				let t = i, n = 0;
				for (; t > 0; t--) a = e.input.charCodeAt(++e.position), (i = g(a)) >= 0 ? n = (n << 4) + i : E(e, "expected hexadecimal character");
				e.result += b(n), e.position++;
			} else E(e, "unknown escape sequence");
			n = r = e.position;
		} else f(a) ? (N(e, n, r, !0), oe(e, F(e, !1, t)), n = r = e.position) : e.position === e.lineStart && ae(e) ? E(e, "unexpected end of the document within a double quoted scalar") : (e.position++, p(a) || (r = e.position));
		E(e, "unexpected end of the stream within a double quoted scalar");
	}
	r(ce, "readDoubleQuotedScalar");
	function le(e, t) {
		let n = !0, r, i, a, o = e.tag, s, c = e.anchor, l, u, d, f, p = /* @__PURE__ */ Object.create(null), h, g, _, v = e.input.charCodeAt(e.position);
		if (v === 91) l = 93, f = !1, s = [];
		else if (v === 123) l = 125, f = !0, s = {};
		else return !1;
		for (e.anchor !== null && O(e, e.anchor, s), v = e.input.charCodeAt(++e.position); v !== 0;) {
			if (F(e, !0, t), v = e.input.charCodeAt(e.position), v === l) return e.position++, e.tag = o, e.anchor = c, e.kind = f ? "mapping" : "sequence", e.result = s, !0;
			n ? v === 44 && E(e, "expected the node content, but found ','") : E(e, "missed comma between flow collection entries"), g = h = _ = null, u = d = !1, v === 63 && m(e.input.charCodeAt(e.position + 1)) && (u = d = !0, e.position++, F(e, !0, t)), r = e.line, i = e.lineStart, a = e.position, _e(e, t, 1, !1, !0), g = e.tag, h = e.result, F(e, !0, t), v = e.input.charCodeAt(e.position), (d || e.line === r) && v === 58 && (u = !0, v = e.input.charCodeAt(++e.position), F(e, !0, t), _e(e, t, 1, !1, !0), _ = e.result), f ? re(e, s, p, g, h, _, r, i, a) : u ? s.push(re(e, null, p, g, h, _, r, i, a)) : s.push(h), F(e, !0, t), v = e.input.charCodeAt(e.position), v === 44 ? (n = !0, v = e.input.charCodeAt(++e.position)) : n = !1;
		}
		E(e, "unexpected end of the stream within a flow collection");
	}
	r(le, "readFlowCollection");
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
			for (ie(t), t.lineIndent = 0, d = t.input.charCodeAt(t.position); (!o || t.lineIndent < s) && d === 32;) t.lineIndent++, d = t.input.charCodeAt(++t.position);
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
			N(t, n, t.position, !1);
		}
		return !0;
	}
	r(ue, "readBlockScalar");
	function de(e, t) {
		let n = e.tag, r = e.anchor, i = [], a = !1;
		if (e.firstTabInLine !== -1) return !1;
		e.anchor !== null && O(e, e.anchor, i);
		let o = e.input.charCodeAt(e.position);
		for (; o !== 0 && (e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, E(e, "tab characters must not be used in indentation")), o === 45 && m(e.input.charCodeAt(e.position + 1)));) {
			if (a = !0, e.position++, F(e, !0, -1) && e.lineIndent <= t) {
				i.push(null), o = e.input.charCodeAt(e.position);
				continue;
			}
			let n = e.line;
			if (_e(e, t, 3, !1, !0), i.push(e.result), F(e, !0, -1), o = e.input.charCodeAt(e.position), (e.line === n || e.lineIndent > t) && o !== 0) E(e, "bad indentation of a sequence entry");
			else if (e.lineIndent < t) break;
		}
		return a ? (e.tag = n, e.anchor = r, e.kind = "sequence", e.result = i, !0) : !1;
	}
	r(de, "readBlockSequence");
	function fe(e, t, n) {
		let r, i, a, o, s = e.tag, c = e.anchor, l = {}, u = /* @__PURE__ */ Object.create(null), d = null, f = null, h = null, g = !1, _ = !1;
		if (e.firstTabInLine !== -1) return !1;
		e.anchor !== null && O(e, e.anchor, l);
		let v = e.input.charCodeAt(e.position);
		for (; v !== 0;) {
			!g && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, E(e, "tab characters must not be used in indentation"));
			let y = e.input.charCodeAt(e.position + 1), b = e.line;
			if ((v === 63 || v === 58) && m(y)) v === 63 ? (g && (re(e, l, u, d, f, null, i, a, o), d = f = h = null), _ = !0, g = !0, r = !0) : g ? (g = !1, r = !0) : E(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, v = y;
			else {
				if (i = e.line, a = e.lineStart, o = e.position, !_e(e, n, 2, !1, !0)) break;
				if (e.line === b) {
					for (v = e.input.charCodeAt(e.position); p(v);) v = e.input.charCodeAt(++e.position);
					if (v === 58) v = e.input.charCodeAt(++e.position), m(v) || E(e, "a whitespace character is expected after the key-value separator within a block mapping"), g && (re(e, l, u, d, f, null, i, a, o), d = f = h = null), _ = !0, g = !1, r = !1, d = e.tag, f = e.result;
					else if (_) E(e, "can not read an implicit mapping pair; a colon is missed");
					else return e.tag = s, e.anchor = c, !0;
				} else if (_) E(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
				else return e.tag = s, e.anchor = c, !0;
			}
			if ((e.line === b || e.lineIndent > t) && (g && (i = e.line, a = e.lineStart, o = e.position), _e(e, t, 4, !0, r) && (g ? f = e.result : h = e.result), g || (re(e, l, u, d, f, h, i, a, o), d = f = h = null), F(e, !0, -1), v = e.input.charCodeAt(e.position)), (e.line === b || e.lineIndent > t) && v !== 0) E(e, "bad indentation of a mapping entry");
			else if (e.lineIndent < t) break;
		}
		return g && re(e, l, u, d, f, null, i, a, o), _ && (e.tag = s, e.anchor = c, e.kind = "mapping", e.result = l), _;
	}
	r(fe, "readBlockMapping");
	function pe(e) {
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
	r(pe, "readTagProperty");
	function me(e) {
		let t = e.input.charCodeAt(e.position);
		if (t !== 38) return !1;
		e.anchor !== null && E(e, "duplication of an anchor property"), t = e.input.charCodeAt(++e.position);
		let n = e.position;
		for (; t !== 0 && !m(t) && !h(t);) t = e.input.charCodeAt(++e.position);
		return e.position === n && E(e, "name of an anchor node must contain at least one character"), e.anchor = e.input.slice(n, e.position), !0;
	}
	r(me, "readAnchorProperty");
	function he(e) {
		let t = e.input.charCodeAt(e.position);
		if (t !== 42) return !1;
		t = e.input.charCodeAt(++e.position);
		let n = e.position;
		for (; t !== 0 && !m(t) && !h(t);) t = e.input.charCodeAt(++e.position);
		e.position === n && E(e, "name of an alias node must contain at least one character");
		let r = e.input.slice(n, e.position);
		return a.call(e.anchorMap, r) || E(e, "unidentified alias \"" + r + "\""), e.result = e.anchorMap[r], F(e, !0, -1), !0;
	}
	r(he, "readAlias");
	function ge(e, t, n, r) {
		let i = ee(e);
		return k(e), M(e, t), e.tag = null, e.anchor = null, e.kind = null, e.result = null, fe(e, n, r) && e.kind === "mapping" ? (A(e), !0) : (j(e), M(e, i), !1);
	}
	r(ge, "tryReadBlockMappingFromProperty");
	function _e(e, t, n, r, i) {
		let o, s, c = 1, l = !1, u = !1, d = null, f, p, m;
		e.depth >= e.maxDepth && E(e, "nesting exceeded maxDepth (" + e.maxDepth + ")"), e.depth += 1, e.listener !== null && e.listener("open", e), e.tag = null, e.anchor = null, e.kind = null, e.result = null;
		let h = o = s = n === 4 || n === 3;
		if (r && F(e, !0, -1) && (l = !0, e.lineIndent > t ? c = 1 : e.lineIndent === t ? c = 0 : e.lineIndent < t && (c = -1)), c === 1) for (;;) {
			let n = e.input.charCodeAt(e.position), r = ee(e);
			if (l && (n === 33 && e.tag !== null || n === 38 && e.anchor !== null) || !pe(e) && !me(e)) break;
			d === null && (d = r), F(e, !0, -1) ? (l = !0, s = h, e.lineIndent > t ? c = 1 : e.lineIndent === t ? c = 0 : e.lineIndent < t && (c = -1)) : s = !1;
		}
		if (s &&= l || i, c === 1 || n === 4) {
			if (p = n === 1 || n === 2 ? t : t + 1, m = e.position - e.lineStart, c === 1) {
				if (s && (de(e, m) || fe(e, m, p)) || le(e, p)) u = !0;
				else {
					let t = e.input.charCodeAt(e.position);
					d !== null && h && !s && t !== 124 && t !== 62 && ge(e, d, d.position - d.lineStart, p) || o && ue(e, p) || se(e, p) || ce(e, p) ? u = !0 : he(e) ? (u = !0, (e.tag !== null || e.anchor !== null) && E(e, "alias node should not have any properties")) : I(e, p, n === 1) && (u = !0, e.tag === null && (e.tag = "?")), e.anchor !== null && O(e, e.anchor, e.result);
				}
			} else c === 0 && (u = s && de(e, m));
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
	r(_e, "composeNode");
	function ve(e) {
		let t = e.position, n = !1, r;
		for (e.version = null, e.checkLineBreaks = e.legacy, e.tagMap = /* @__PURE__ */ Object.create(null), e.anchorMap = /* @__PURE__ */ Object.create(null); (r = e.input.charCodeAt(e.position)) !== 0 && (F(e, !0, -1), r = e.input.charCodeAt(e.position), !(e.lineIndent > 0 || r !== 37));) {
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
			r !== 0 && ie(e), a.call(te, i) ? te[i](e, i, o) : D(e, "unknown document directive \"" + i + "\"");
		}
		F(e, !0, -1), e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 ? (e.position += 3, F(e, !0, -1)) : n && E(e, "directives end mark is expected"), _e(e, e.lineIndent - 1, 4, !1, !0), F(e, !0, -1), e.checkLineBreaks && s.test(e.input.slice(t, e.position)) && D(e, "non-ASCII line breaks are interpreted as content"), e.documents.push(e.result), e.position === e.lineStart && ae(e) ? e.input.charCodeAt(e.position) === 46 && (e.position += 3, F(e, !0, -1)) : e.position < e.length - 1 && E(e, "end of the stream or a document separator is expected");
	}
	r(ve, "readDocument");
	function ye(e, t) {
		e = String(e), t ||= {}, e.length !== 0 && (e.charCodeAt(e.length - 1) !== 10 && e.charCodeAt(e.length - 1) !== 13 && (e += "\n"), e.charCodeAt(0) === 65279 && (e = e.slice(1)));
		let n = new w(e, t), r = e.indexOf("\0");
		for (r !== -1 && (n.position = r, E(n, "null byte is not allowed in input")), n.input += "\0"; n.input.charCodeAt(n.position) === 32;) n.lineIndent += 1, n.position += 1;
		for (; n.position < n.length - 1;) ve(n);
		return n.documents;
	}
	r(ye, "loadDocuments");
	function be(e, t, n) {
		typeof t == "object" && t && n === void 0 && (n = t, t = null);
		let r = ye(e, n);
		if (typeof t != "function") return r;
		for (let e = 0, n = r.length; e < n; e += 1) t(r[e]);
	}
	r(be, "loadAll2");
	function xe(e, n) {
		let r = ye(e, n);
		if (r.length !== 0) {
			if (r.length === 1) return r[0];
			throw new t("expected a single document in the stream, but found more");
		}
	}
	return r(xe, "load2"), n4.loadAll = be, n4.load = xe, n4;
}
r(g3, "requireLoader");
var _3 = {}, v3;
function y3() {
	if (v3) return _3;
	v3 = 1;
	let e = a4(), t = c4(), n = m3(), i = Object.prototype.toString, a = Object.prototype.hasOwnProperty, o = 65279, s = {};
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
	r(u, "compileStyleMap");
	function d(n) {
		let r, i, a = n.toString(16).toUpperCase();
		if (n <= 255) r = "x", i = 2;
		else if (n <= 65535) r = "u", i = 4;
		else if (n <= 0xffffffff) r = "U", i = 8;
		else throw new t("code point within a string may not be greater than 0xFFFFFFFF");
		return "\\" + r + e.repeat("0", i - a.length) + a;
	}
	r(d, "encodeHex");
	function f(t) {
		this.schema = t.schema || n, this.indent = Math.max(1, t.indent || 2), this.noArrayIndent = t.noArrayIndent || !1, this.skipInvalid = t.skipInvalid || !1, this.flowLevel = e.isNothing(t.flowLevel) ? -1 : t.flowLevel, this.styleMap = u(this.schema, t.styles || null), this.sortKeys = t.sortKeys || !1, this.lineWidth = t.lineWidth || 80, this.noRefs = t.noRefs || !1, this.noCompatMode = t.noCompatMode || !1, this.condenseFlow = t.condenseFlow || !1, this.quotingType = t.quotingType === "\"" ? 2 : 1, this.forceQuotes = t.forceQuotes || !1, this.replacer = typeof t.replacer == "function" ? t.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
	}
	r(f, "State");
	function p(t, n) {
		let r = e.repeat(" ", n), i = 0, a = "", o = t.length;
		for (; i < o;) {
			let e, n = t.indexOf("\n", i);
			n === -1 ? (e = t.slice(i), i = o) : (e = t.slice(i, n + 1), i = n + 1), e.length && e !== "\n" && (a += r), a += e;
		}
		return a;
	}
	r(p, "indentString");
	function m(t, n) {
		return "\n" + e.repeat(" ", t.indent * n);
	}
	r(m, "generateNextLine");
	function h(e, t) {
		for (let n = 0, r = e.implicitTypes.length; n < r; n += 1) if (e.implicitTypes[n].resolve(t)) return !0;
		return !1;
	}
	r(h, "testImplicitResolving");
	function g(e) {
		return e === 32 || e === 9;
	}
	r(g, "isWhitespace");
	function _(e) {
		return e >= 32 && e <= 126 || e >= 161 && e <= 55295 && e !== 8232 && e !== 8233 || e >= 57344 && e <= 65533 && e !== o || e >= 65536 && e <= 1114111;
	}
	r(_, "isPrintable");
	function v(e) {
		return _(e) && e !== o && e !== 13 && e !== 10;
	}
	r(v, "isNsCharOrWhitespace");
	function y(e, t, n) {
		let r = v(e), i = r && !g(e);
		return (n ? r : r && e !== 44 && e !== 91 && e !== 93 && e !== 123 && e !== 125) && e !== 35 && !(t === 58 && !i) || v(t) && !g(t) && e === 35 || t === 58 && i;
	}
	r(y, "isPlainSafe");
	function b(e) {
		return _(e) && e !== o && !g(e) && e !== 45 && e !== 63 && e !== 58 && e !== 44 && e !== 91 && e !== 93 && e !== 123 && e !== 125 && e !== 35 && e !== 38 && e !== 42 && e !== 33 && e !== 124 && e !== 61 && e !== 62 && e !== 39 && e !== 34 && e !== 37 && e !== 64 && e !== 96;
	}
	r(b, "isPlainSafeFirst");
	function x(e) {
		return !g(e) && e !== 58;
	}
	r(x, "isPlainSafeLast");
	function S(e, t) {
		let n = e.charCodeAt(t), r;
		return n >= 55296 && n <= 56319 && t + 1 < e.length && (r = e.charCodeAt(t + 1), r >= 56320 && r <= 57343) ? (n - 55296) * 1024 + r - 56320 + 65536 : n;
	}
	r(S, "codePointAt");
	function C(e) {
		return /^\n* /.test(e);
	}
	r(C, "needIndentIndicator");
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
	r(w, "chooseScalarStyle");
	function T(e, n, i, a, o) {
		e.dump = (function() {
			if (n.length === 0) return e.quotingType === 2 ? "\"\"" : "''";
			if (!e.noCompatMode && (c.indexOf(n) !== -1 || l.test(n))) return e.quotingType === 2 ? "\"" + n + "\"" : "'" + n + "'";
			let s = e.indent * Math.max(1, i), u = e.lineWidth === -1 ? -1 : Math.max(Math.min(e.lineWidth, 40), e.lineWidth - s), d = a || e.flowLevel > -1 && i >= e.flowLevel;
			function f(t) {
				return h(e, t);
			}
			switch (r(f, "testAmbiguity"), w(n, d, e.indent, u, f, e.quotingType, e.forceQuotes && !a, o)) {
				case 1: return n;
				case 2: return "'" + n.replace(/'/g, "''") + "'";
				case 3: return "|" + E(n, e.indent) + D(p(n, s));
				case 4: return ">" + E(n, e.indent) + D(p(O(n, u), s));
				case 5: return "\"" + A(n) + "\"";
				default: throw new t("impossible error: invalid scalar style");
			}
		})();
	}
	r(T, "writeScalar");
	function E(e, t) {
		let n = C(e) ? String(t) : "", r = e[e.length - 1] === "\n";
		return n + (r && (e[e.length - 2] === "\n" || e === "\n") ? "+" : r ? "" : "-") + "\n";
	}
	r(E, "blockHeader");
	function D(e) {
		return e[e.length - 1] === "\n" ? e.slice(0, -1) : e;
	}
	r(D, "dropEndingNewline");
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
	r(O, "foldString");
	function k(e, t) {
		if (e === "" || e[0] === " ") return e;
		let n = / [^ ]/g, r, i = 0, a, o = 0, s = 0, c = "";
		for (; r = n.exec(e);) s = r.index, s - i > t && (a = o > i ? o : s, c += "\n" + e.slice(i, a), i = a + 1), o = s;
		return c += "\n", e.length - i > t && o > i ? c += e.slice(i, o) + "\n" + e.slice(o + 1) : c += e.slice(i), c.slice(1);
	}
	r(k, "foldLine");
	function A(e) {
		let t = "", n = 0;
		for (let r = 0; r < e.length; n >= 65536 ? r += 2 : r++) {
			n = S(e, r);
			let i = s[n];
			!i && _(n) ? (t += e[r], n >= 65536 && (t += e[r + 1])) : t += i || d(n);
		}
		return t;
	}
	r(A, "escapeString");
	function j(e, t, n) {
		let r = "", i = e.tag;
		for (let i = 0, a = n.length; i < a; i += 1) {
			let a = n[i];
			e.replacer && (a = e.replacer.call(n, String(i), a)), (P(e, t, a, !1, !1) || a === void 0 && P(e, t, null, !1, !1)) && (r !== "" && (r += "," + (e.condenseFlow ? "" : " ")), r += e.dump);
		}
		e.tag = i, e.dump = "[" + r + "]";
	}
	r(j, "writeFlowSequence");
	function ee(e, t, n, r) {
		let i = "", a = e.tag;
		for (let a = 0, o = n.length; a < o; a += 1) {
			let o = n[a];
			e.replacer && (o = e.replacer.call(n, String(a), o)), (P(e, t + 1, o, !0, !0, !1, !0) || o === void 0 && P(e, t + 1, null, !0, !0, !1, !0)) && (r && i === "" || (i += m(e, t)), e.dump && e.dump.charCodeAt(0) === 10 ? i += "-" : i += "- ", i += e.dump);
		}
		e.tag = a, e.dump = i || "[]";
	}
	r(ee, "writeBlockSequence");
	function M(e, t, n) {
		let r = "", i = e.tag, a = Object.keys(n);
		for (let i = 0, o = a.length; i < o; i += 1) {
			let o = "";
			r !== "" && (o += ", "), e.condenseFlow && (o += "\"");
			let s = a[i], c = n[s];
			e.replacer && (c = e.replacer.call(n, s, c)), P(e, t, s, !1, !1) && (e.dump.length > 1024 && (o += "? "), o += e.dump + (e.condenseFlow ? "\"" : "") + ":" + (e.condenseFlow ? "" : " "), P(e, t, c, !1, !1) && (o += e.dump, r += o));
		}
		e.tag = i, e.dump = "{" + r + "}";
	}
	r(M, "writeFlowMapping");
	function te(e, n, r, i) {
		let a = "", o = e.tag, s = Object.keys(r);
		if (e.sortKeys === !0) s.sort();
		else if (typeof e.sortKeys == "function") s.sort(e.sortKeys);
		else if (e.sortKeys) throw new t("sortKeys must be a boolean or a function");
		for (let t = 0, o = s.length; t < o; t += 1) {
			let o = "";
			i && a === "" || (o += m(e, n));
			let c = s[t], l = r[c];
			if (e.replacer && (l = e.replacer.call(r, c, l)), !P(e, n + 1, c, !0, !0, !0)) continue;
			let u = e.tag !== null && e.tag !== "?" || e.dump && e.dump.length > 1024;
			u && (e.dump && e.dump.charCodeAt(0) === 10 ? o += "?" : o += "? "), o += e.dump, u && (o += m(e, n)), P(e, n + 1, l, !0, u) && (e.dump && e.dump.charCodeAt(0) === 10 ? o += ":" : o += ": ", o += e.dump, a += o);
		}
		e.tag = o, e.dump = a || "{}";
	}
	r(te, "writeBlockMapping");
	function N(e, n, r) {
		let o = r ? e.explicitTypes : e.implicitTypes;
		for (let s = 0, c = o.length; s < c; s += 1) {
			let c = o[s];
			if ((c.instanceOf || c.predicate) && (!c.instanceOf || typeof n == "object" && n instanceof c.instanceOf) && (!c.predicate || c.predicate(n))) {
				if (e.tag = r ? c.multi && c.representName ? c.representName(n) : c.tag : "?", c.represent) {
					let r = e.styleMap[c.tag] || c.defaultStyle, o;
					if (i.call(c.represent) === "[object Function]") o = c.represent(n, r);
					else if (a.call(c.represent, r)) o = c.represent[r](n, r);
					else throw new t("!<" + c.tag + "> tag resolver accepts not \"" + r + "\" style");
					e.dump = o;
				}
				return !0;
			}
		}
		return !1;
	}
	r(N, "detectType");
	function P(e, n, r, a, o, s, c) {
		e.tag = null, e.dump = r, N(e, r, !1) || N(e, r, !0);
		let l = i.call(e.dump), u = a;
		a &&= e.flowLevel < 0 || e.flowLevel > n;
		let d = l === "[object Object]" || l === "[object Array]", f, p;
		if (d && (f = e.duplicates.indexOf(r), p = f !== -1), (e.tag !== null && e.tag !== "?" || p || e.indent !== 2 && n > 0) && (o = !1), p && e.usedDuplicates[f]) e.dump = "*ref_" + f;
		else {
			if (d && p && !e.usedDuplicates[f] && (e.usedDuplicates[f] = !0), l === "[object Object]") a && Object.keys(e.dump).length !== 0 ? (te(e, n, e.dump, o), p && (e.dump = "&ref_" + f + e.dump)) : (M(e, n, e.dump), p && (e.dump = "&ref_" + f + " " + e.dump));
			else if (l === "[object Array]") a && e.dump.length !== 0 ? (e.noArrayIndent && !c && n > 0 ? ee(e, n - 1, e.dump, o) : ee(e, n, e.dump, o), p && (e.dump = "&ref_" + f + e.dump)) : (j(e, n, e.dump), p && (e.dump = "&ref_" + f + " " + e.dump));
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
	r(P, "writeNode");
	function ne(e, t) {
		let n = [], r = [];
		re(e, n, r);
		let i = r.length;
		for (let e = 0; e < i; e += 1) t.duplicates.push(n[r[e]]);
		t.usedDuplicates = Array(i);
	}
	r(ne, "getDuplicateReferences");
	function re(e, t, n) {
		if (typeof e == "object" && e) {
			let r = t.indexOf(e);
			if (r !== -1) n.indexOf(r) === -1 && n.push(r);
			else if (t.push(e), Array.isArray(e)) for (let r = 0, i = e.length; r < i; r += 1) re(e[r], t, n);
			else {
				let r = Object.keys(e);
				for (let i = 0, a = r.length; i < a; i += 1) re(e[r[i]], t, n);
			}
		}
	}
	r(re, "inspectNode");
	function ie(e, t) {
		t ||= {};
		let n = new f(t);
		n.noRefs || ne(e, n);
		let r = e;
		return n.replacer && (r = n.replacer.call({ "": r }, "", r)), P(n, 0, r, !0, !0) ? n.dump + "\n" : "";
	}
	return r(ie, "dump2"), _3.dump = ie, _3;
}
r(y3, "requireDumper");
var b3;
function x3() {
	if (b3) return t4;
	b3 = 1;
	let e = g3(), t = y3();
	function n(e, t) {
		return function() {
			throw Error("Function yaml." + e + " is removed in js-yaml 4. Use yaml." + t + " instead, which is now safe by default.");
		};
	}
	return r(n, "renamed"), t4.Type = m4(), t4.Schema = _4(), t4.FAILSAFE_SCHEMA = k4(), t4.JSON_SCHEMA = W4(), t4.CORE_SCHEMA = q4(), t4.DEFAULT_SCHEMA = m3(), t4.load = e.load, t4.loadAll = e.loadAll, t4.dump = t.dump, t4.YAMLException = c4(), t4.types = {
		binary: n3(),
		float: V4(),
		map: E4(),
		null: M4(),
		pairs: c3(),
		set: d3(),
		timestamp: X4(),
		bool: F4(),
		int: R4(),
		merge: $4(),
		omap: a3(),
		seq: C4(),
		str: b4()
	}, t4.safeLoad = n("safeLoad", "load"), t4.safeLoadAll = n("safeLoadAll", "loadAll"), t4.safeDump = n("safeDump", "dump"), t4;
}
r(x3, "requireJsYaml");
var { Type: S3, Schema: C3, FAILSAFE_SCHEMA: w3, JSON_SCHEMA: T3, CORE_SCHEMA: E3, DEFAULT_SCHEMA: D3, load: O3, loadAll: k3, dump: A3, YAMLException: j3, types: M3, safeLoad: N3, safeLoadAll: P3, safeDump: F3 } = /* @__PURE__ */ e4(x3()), I3 = "comm", L3 = "rule", R3 = "decl", z3 = "@import", B3 = "@namespace", V3 = "@keyframes", H3 = "@layer", U3 = Math.abs, W3 = String.fromCharCode;
function G3(e) {
	return e.trim();
}
function K3(e, t, n) {
	return e.replace(t, n);
}
function q3(e, t) {
	return e.charCodeAt(t) | 0;
}
function J3(e, t, n) {
	return e.slice(t, n);
}
function Y3(e) {
	return e.length;
}
function X3(e) {
	return e.length;
}
function Z3(e, t) {
	return t.push(e), e;
}
// node_modules/.pnpm/stylis@4.4.0/node_modules/stylis/src/Tokenizer.js
var Q3 = 1, $3 = 1, e6 = 0, t6 = 0, n6 = 0, r6 = "";
function i6(e, t, n, r, i, a, o, s) {
	return {
		value: e,
		root: t,
		parent: n,
		type: r,
		props: i,
		children: a,
		line: Q3,
		column: $3,
		length: o,
		return: "",
		siblings: s
	};
}
function a6() {
	return n6;
}
function o6() {
	return n6 = t6 > 0 ? q3(r6, --t6) : 0, $3--, n6 === 10 && ($3 = 1, Q3--), n6;
}
function s6() {
	return n6 = t6 < e6 ? q3(r6, t6++) : 0, $3++, n6 === 10 && ($3 = 1, Q3++), n6;
}
function c6() {
	return q3(r6, t6);
}
function l6() {
	return t6;
}
function u6(e, t) {
	return J3(r6, e, t);
}
function d6(e) {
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
function f6(e) {
	return Q3 = $3 = 1, e6 = Y3(r6 = e), t6 = 0, [];
}
function p6(e) {
	return r6 = "", e;
}
function m6(e) {
	return G3(u6(t6 - 1, _6(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function h6(e) {
	for (; (n6 = c6()) && n6 < 33;) s6();
	return d6(e) > 2 || d6(n6) > 3 ? "" : " ";
}
function g6(e, t) {
	for (; --t && s6() && !(n6 < 48 || n6 > 102 || n6 > 57 && n6 < 65 || n6 > 70 && n6 < 97););
	return u6(e, l6() + (t < 6 && c6() == 32 && s6() == 32));
}
function _6(e) {
	for (; s6();) switch (n6) {
		case e: return t6;
		case 34:
		case 39:
			e !== 34 && e !== 39 && _6(n6);
			break;
		case 40:
			e === 41 && _6(e);
			break;
		case 92: s6();
	}
	return t6;
}
function v6(e, t) {
	for (; s6() && e + n6 !== 57 && (e + n6 !== 84 || c6() !== 47););
	return "/*" + u6(t, t6 - 1) + "*" + W3(e === 47 ? e : s6());
}
function y6(e) {
	for (; !d6(c6());) s6();
	return u6(e, t6);
}
// node_modules/.pnpm/stylis@4.4.0/node_modules/stylis/src/Parser.js
function b6(e) {
	return p6(x6("", null, null, null, [""], e = f6(e), 0, [0], e));
}
function x6(e, t, n, r, i, a, o, s, c) {
	for (var l = 0, u = 0, d = o, f = 0, p = 0, m = 0, h = 1, g = 1, _ = 1, v = 0, y = 0, b = "", x = i, S = a, C = r, w = b; g;) switch (m = y, y = s6()) {
		case 40:
			m != 108 && q3(w, d - 1) == 58 ? (v++, w += "(") : w += m6(y);
			break;
		case 41:
			v--, w += ")";
			break;
		case 34:
		case 39:
		case 91:
			w += m6(y);
			break;
		case 9:
		case 10:
		case 13:
		case 32:
			if (v > 0) {
				w += W3(y);
				break;
			}
			w += h6(m);
			break;
		case 92:
			w += g6(l6() - 1, 7);
			continue;
		case 47:
			switch (c6()) {
				case 42:
				case 47:
					Z3(C6(v6(s6(), l6()), t, n, c), c), (d6(m || 1) == 5 || d6(c6() || 1) == 5) && Y3(w) && J3(w, -1, void 0) !== " " && (w += " ");
					break;
				default: w += "/";
			}
			break;
		case 123 * h: s[l++] = Y3(w) * _;
		case 125 * h:
		case 59:
		case 0:
			if (v > 0 && y) {
				w += W3(y);
				break;
			}
			switch (y) {
				case 0:
				case 125: g = 0;
				case 59 + u:
					_ == -1 && (w = K3(w, /\f/g, "")), p > 0 && (Y3(w) - d || h === 0) && Z3(p > 32 ? w6(w + ";", r, n, d - 1, c) : w6(K3(w, " ", "") + ";", r, n, d - 2, c), c);
					break;
				case 59: w += ";";
				default: if (Z3(C = S6(w, t, n, l, u, i, s, b, x = [], S = [], d, a), a), y === 123) {
					if (u === 0) x6(w, t, C, C, x, a, d, s, S);
					else {
						switch (f) {
							case 99: if (q3(w, 3) === 110) break;
							case 108: if (q3(w, 2) === 97) break;
							default: u = 0;
							case 100:
							case 109:
							case 115:
						}
						u ? x6(e, C, C, r && Z3(S6(e, C, C, 0, 0, i, s, b, i, x = [], d, S), S), i, S, d, s, r ? x : S) : x6(w, C, C, C, [""], S, 0, s, S);
					}
				}
			}
			l = u = p = 0, h = _ = 1, b = w = "", d = o;
			break;
		case 58: d = 1 + Y3(w), p = m;
		default:
			if (h < 1) {
				if (y == 123) --h;
				else if (y == 125 && h++ == 0 && o6() == 125) continue;
			}
			switch (w += W3(y), y * h) {
				case 38:
					_ = u > 0 ? 1 : (w += "\f", -1);
					break;
				case 44:
					if (v > 0) break;
					s[l++] = (Y3(w) - 1) * _, _ = 1;
					break;
				case 64:
					c6() === 45 && (w += m6(s6())), f = c6(), u = d = Y3(b = w += y6(l6())), y++;
					break;
				case 45: m === 45 && Y3(w) == 2 && (h = 0);
			}
	}
	return a;
}
function S6(e, t, n, r, i, a, o, s, c, l, u, d) {
	for (var f = i - 1, p = i === 0 ? a : [""], m = X3(p), h = 0, g = 0, _ = 0; h < r; ++h) for (var v = 0, y = J3(e, f + 1, f = U3(g = o[h])), b = e; v < m; ++v) (b = G3(g > 0 ? p[v] + " " + y : K3(y, /&\f/g, p[v]))) && (c[_++] = b);
	return i6(e, t, n, i === 0 ? L3 : s, c, l, u, d);
}
function C6(e, t, n, r) {
	return i6(e, t, n, I3, W3(a6()), J3(e, 2, -2), 0, r);
}
function w6(e, t, n, r, i) {
	return i6(e, t, n, R3, J3(e, 0, r), J3(e, r + 1, -1), r, i);
}
// node_modules/.pnpm/stylis@4.4.0/node_modules/stylis/src/Serializer.js
function T6(e, t) {
	for (var n = "", r = 0; r < e.length; r++) n += t(e[r], r, e, t) || "";
	return n;
}
function E6(e, t, n, r) {
	switch (e.type) {
		case H3: if (e.children.length) break;
		case z3:
		case B3:
		case R3: return e.return = e.return || e.value;
		case I3: return "";
		case V3: return e.return = e.value + "{" + T6(e.children, r) + "}";
		case L3: if (!Y3(e.value = e.props.join(","))) return "";
	}
	return Y3(n = T6(e.children, r)) ? e.return = e.value + "{" + n + "}" : "";
}
// node_modules/.pnpm/stylis@4.4.0/node_modules/stylis/src/Middleware.js
function D6(e) {
	var t = X3(e);
	return function(n, r, i, a) {
		for (var o = "", s = 0; s < t; s++) o += e[s](n, r, i, a) || "";
		return o;
	};
}
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/mermaid.core.mjs
var O6 = "c4", k6 = {
	id: O6,
	detector: /* @__PURE__ */ r((e) => /^\s*C4Context|C4Container|C4Component|C4Dynamic|C4Deployment/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./c4Diagram-KJ2TOQU5-nlqBNAv0.js");
		return {
			id: O6,
			diagram: e
		};
	}, "loader")
}, A6 = "flowchart-v2", j6 = {
	id: A6,
	detector: /* @__PURE__ */ r((e) => /^\s*(graph|flowchart)/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./flowDiagram-MALGAFMO-8S32IvYV.js");
		return {
			id: A6,
			diagram: e
		};
	}, "loader")
}, M6 = "agentflow", N6 = {
	id: M6,
	detector: /* @__PURE__ */ r((e) => /^\s*agentflow-beta\b/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./diagram-3B7GL73J-juEDd9Wl.js");
		return {
			id: M6,
			diagram: e
		};
	}, "loader")
}, P6 = "swimlane", F6 = {
	id: P6,
	detector: /* @__PURE__ */ r((e) => /^\s*swimlane-beta\b/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./swimlanesDiagram-OMPLPG4O-BEFMuxaB.js");
		return {
			id: P6,
			diagram: e
		};
	}, "loader")
}, I6 = "er", L6 = {
	id: I6,
	detector: /* @__PURE__ */ r((e) => /^\s*erDiagram/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./erDiagram-EYBAPDEH-VRSLt5AD.js");
		return {
			id: I6,
			diagram: e
		};
	}, "loader")
}, R6 = "gitGraph", z6 = {
	id: R6,
	detector: /* @__PURE__ */ r((e) => /^\s*gitGraph/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./gitGraphDiagram-STJD7YCW-B0xVHNyE.js");
		return {
			id: R6,
			diagram: e
		};
	}, "loader")
}, B6 = "gantt", V6 = {
	id: B6,
	detector: /* @__PURE__ */ r((e) => /^\s*gantt/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./ganttDiagram-23REXITY-Bs1MKv8n.js");
		return {
			id: B6,
			diagram: e
		};
	}, "loader")
}, H6 = "info", U6 = {
	id: H6,
	detector: /* @__PURE__ */ r((e) => /^\s*info/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./infoDiagram-KBXO4MBG-DxDzMzvP.js");
		return {
			id: H6,
			diagram: e
		};
	}, "loader")
}, W6 = "pie", G6 = {
	id: W6,
	detector: /* @__PURE__ */ r((e) => /^\s*pie/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./pieDiagram-J4AKIIQI-BE0-Q1BU.js");
		return {
			id: W6,
			diagram: e
		};
	}, "loader")
}, K6 = "quadrantChart", q6 = {
	id: K6,
	detector: /* @__PURE__ */ r((e) => /^\s*quadrantChart/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./quadrantDiagram-XTYBLID2-B1dOdvTL.js");
		return {
			id: K6,
			diagram: e
		};
	}, "loader")
}, J6 = "xychart", Y6 = {
	id: J6,
	detector: /* @__PURE__ */ r((e) => /^\s*xychart(-beta)?/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./xychartDiagram-GGNKY7IX-3raxsOdV.js");
		return {
			id: J6,
			diagram: e
		};
	}, "loader")
}, X6 = "requirement", Z6 = {
	id: X6,
	detector: /* @__PURE__ */ r((e) => /^\s*requirement(Diagram)?/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./requirementDiagram-Y7LWUY3S-C9JL2Hap.js");
		return {
			id: X6,
			diagram: e
		};
	}, "loader")
}, Q6 = "sequence", $6 = {
	id: Q6,
	detector: /* @__PURE__ */ r((e) => /^\s*sequenceDiagram/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./sequenceDiagram-5NDRBG5M-B4UHgqGm.js");
		return {
			id: Q6,
			diagram: e
		};
	}, "loader")
}, eb = "classDiagram", tb = {
	id: eb,
	detector: /* @__PURE__ */ r((e) => /^\s*classDiagram/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./classDiagram-v2-L25IHNXF-TcB_b4YW.js");
		return {
			id: eb,
			diagram: e
		};
	}, "loader")
}, nb = "stateDiagram", rb = {
	id: nb,
	detector: /* @__PURE__ */ r((e) => /^\s*stateDiagram/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./stateDiagram-v2-FJ4FJNEA-BQvJdk3J.js");
		return {
			id: nb,
			diagram: e
		};
	}, "loader")
}, ib = "journey", ab = {
	id: ib,
	detector: /* @__PURE__ */ r((e) => /^\s*journey/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./journeyDiagram-OPLOXDXO-Bu5l1KHo.js");
		return {
			id: ib,
			diagram: e
		};
	}, "loader")
}, ob = 4, sb = 75, cb = /* @__PURE__ */ r((e) => {
	let t = [];
	for (let n of e.split(/\s+/)) {
		let e = [...n];
		for (; e.length > sb;) t.push(e.slice(0, sb).join("")), e = e.slice(sb);
		e.length > 0 && t.push(e.join(""));
	}
	let n = [], r = "";
	for (let e of t) {
		let t = r ? `${r} ${e}` : e;
		[...t].length > sb ? (n.push(r), r = e) : r = t;
	}
	if (r && n.push(r), n.length > ob) {
		n.length = ob;
		let e = n[ob - 1] ?? "";
		n[ob - 1] = `${[...e].slice(0, sb - 3).join("")}...`;
	}
	return n;
}, "wrapErrorMessage"), lb = { draw: /* @__PURE__ */ r((e, t, n, r) => {
	c.debug("rendering svg for syntax error\n");
	let i = Eu(t), a = i.append("g"), o = cb(r?.db.getErrorMessage?.() ?? ""), s = o.length > 0 ? 500 + o.length * 56 : 512;
	i.attr("viewBox", `0 0 2412 ${s}`), kr(i, 100, s, !0), a.append("path").attr("class", "error-icon").attr("d", "m411.313,123.313c6.25-6.25 6.25-16.375 0-22.625s-16.375-6.25-22.625,0l-32,32-9.375,9.375-20.688-20.688c-12.484-12.5-32.766-12.5-45.25,0l-16,16c-1.261,1.261-2.304,2.648-3.31,4.051-21.739-8.561-45.324-13.426-70.065-13.426-105.867,0-192,86.133-192,192s86.133,192 192,192 192-86.133 192-192c0-24.741-4.864-48.327-13.426-70.065 1.402-1.007 2.79-2.049 4.051-3.31l16-16c12.5-12.492 12.5-32.758 0-45.25l-20.688-20.688 9.375-9.375 32.001-31.999zm-219.313,100.687c-52.938,0-96,43.063-96,96 0,8.836-7.164,16-16,16s-16-7.164-16-16c0-70.578 57.422-128 128-128 8.836,0 16,7.164 16,16s-7.164,16-16,16z"), a.append("path").attr("class", "error-icon").attr("d", "m459.02,148.98c-6.25-6.25-16.375-6.25-22.625,0s-6.25,16.375 0,22.625l16,16c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688 6.25-6.25 6.25-16.375 0-22.625l-16.001-16z"), a.append("path").attr("class", "error-icon").attr("d", "m340.395,75.605c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688 6.25-6.25 6.25-16.375 0-22.625l-16-16c-6.25-6.25-16.375-6.25-22.625,0s-6.25,16.375 0,22.625l15.999,16z"), a.append("path").attr("class", "error-icon").attr("d", "m400,64c8.844,0 16-7.164 16-16v-32c0-8.836-7.156-16-16-16-8.844,0-16,7.164-16,16v32c0,8.836 7.156,16 16,16z"), a.append("path").attr("class", "error-icon").attr("d", "m496,96.586h-32c-8.844,0-16,7.164-16,16 0,8.836 7.156,16 16,16h32c8.844,0 16-7.164 16-16 0-8.836-7.156-16-16-16z"), a.append("path").attr("class", "error-icon").attr("d", "m436.98,75.605c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688l32-32c6.25-6.25 6.25-16.375 0-22.625s-16.375-6.25-22.625,0l-32,32c-6.251,6.25-6.251,16.375-0.001,22.625z"), a.append("text").attr("class", "error-text").attr("x", 1440).attr("y", 250).attr("font-size", "150px").style("text-anchor", "middle").text("Syntax error in text"), a.append("text").attr("class", "error-text").attr("x", 1250).attr("y", 400).attr("font-size", "100px").style("text-anchor", "middle").text(`mermaid version ${n}`), o.forEach((e, t) => {
		a.append("text").attr("class", "error-text").attr("x", 1440).attr("y", 510 + t * 56).attr("font-size", "42px").style("text-anchor", "middle").text(e);
	});
}, "draw") }, ub = lb, db, fb = {
	db: {
		clear() {
			db = void 0;
		},
		setErrorMessage(e) {
			db = e;
		},
		getErrorMessage() {
			return db;
		}
	},
	renderer: lb,
	parser: { parse: /* @__PURE__ */ r(() => {}, "parse") }
}, pb = "flowchart-elk", mb = {
	id: pb,
	detector: /* @__PURE__ */ r((e, t = {}) => /^\s*flowchart-elk/.test(e) ? (t.layout = "elk", !0) : !1, "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./flowDiagram-MALGAFMO-8S32IvYV.js");
		return {
			id: pb,
			diagram: e
		};
	}, "loader")
}, hb = "timeline", gb = {
	id: hb,
	detector: /* @__PURE__ */ r((e) => /^\s*timeline/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./timeline-definition-SEUHKTQE-C64xjZln.js");
		return {
			id: hb,
			diagram: e
		};
	}, "loader")
}, _b = "mindmap", vb = {
	id: _b,
	detector: /* @__PURE__ */ r((e) => /^\s*mindmap/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./mindmap-definition-I2QAS2VK-xpQi2wej.js");
		return {
			id: _b,
			diagram: e
		};
	}, "loader")
}, yb = "kanban", bb = {
	id: yb,
	detector: /* @__PURE__ */ r((e) => /^\s*kanban/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./kanban-definition-BZKZHSQY-4mGgXrnF.js");
		return {
			id: yb,
			diagram: e
		};
	}, "loader")
}, xb = "sankey", Sb = {
	id: xb,
	detector: /* @__PURE__ */ r((e) => /^\s*sankey(-beta)?/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./sankeyDiagram-WGJFYUXA-BhgnR58l.js");
		return {
			id: xb,
			diagram: e
		};
	}, "loader")
}, Cb = "packet", wb = {
	id: Cb,
	detector: /* @__PURE__ */ r((e) => /^\s*packet(-beta)?/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./diagram-DNEMPZML-CFs5TpAb.js");
		return {
			id: Cb,
			diagram: e
		};
	}, "loader")
}, Tb = "radar", Eb = {
	id: Tb,
	detector: /* @__PURE__ */ r((e) => /^\s*radar-beta/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./diagram-L3MUGCDN-BJVKNiEe.js");
		return {
			id: Tb,
			diagram: e
		};
	}, "loader")
}, Db = "block", Ob = {
	id: Db,
	detector: /* @__PURE__ */ r((e) => /^\s*block(-beta)?/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./blockDiagram-APKKGZFW-Cjoaa8px.js");
		return {
			id: Db,
			diagram: e
		};
	}, "loader")
}, kb = "treeView", Ab = {
	id: kb,
	detector: /* @__PURE__ */ r((e) => /^\s*treeView-beta/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./diagram-XPFHEONP-DFDJEoH_.js");
		return {
			id: kb,
			diagram: e
		};
	}, "loader")
}, jb = "architecture", Mb = {
	id: jb,
	detector: /* @__PURE__ */ r((e) => /^\s*architecture/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./architectureDiagram-YGSQEFNW-Cai3rjVW.js");
		return {
			id: jb,
			diagram: e
		};
	}, "loader")
}, Nb = "eventmodeling", Pb = {
	id: Nb,
	detector: /* @__PURE__ */ r((e) => /^\s*eventmodeling/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./diagram-MHCOC4E2-92dn4-J5.js");
		return {
			id: Nb,
			diagram: e
		};
	}, "loader")
}, Fb = "ishikawa", Ib = {
	id: Fb,
	detector: /* @__PURE__ */ r((e) => /^\s*ishikawa(-beta)?\b/i.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./ishikawaDiagram-M35NCXHK-Cr7hNxcs.js");
		return {
			id: Fb,
			diagram: e
		};
	}, "loader")
}, Lb = "venn", Rb = {
	id: Lb,
	detector: /* @__PURE__ */ r((e) => /^\s*venn-beta/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./vennDiagram-NNMJR3RB-BYYyNa4b.js");
		return {
			id: Lb,
			diagram: e
		};
	}, "loader")
}, zb = "treemap", Bb = {
	id: zb,
	detector: /* @__PURE__ */ r((e) => /^\s*treemap/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./diagram-LA4NIPWU-CE_T1Ae2.js");
		return {
			id: zb,
			diagram: e
		};
	}, "loader")
}, Vb = "usecase", Hb = {
	id: Vb,
	detector: /* @__PURE__ */ r((e) => /^\s*usecase-beta(?:\s|$)/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./usecaseDiagram-AFA6YXN4-CtLge6r3.js");
		return {
			id: Vb,
			diagram: e
		};
	}, "loader")
}, Ub = "wardley", Wb = {
	id: Ub,
	detector: /* @__PURE__ */ r((e) => /^\s*wardley-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./wardleyDiagram-S7YFUSEH-DeWhs3ik.js");
		return {
			id: Ub,
			diagram: e
		};
	}, "loader")
}, Gb = "cynefin", Kb = {
	id: Gb,
	detector: /* @__PURE__ */ r((e) => /^\s*cynefin-beta(?:[\s:]|$)/.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./cynefinDiagram-L36ESFBY-BKCgvCup.js");
		return {
			id: Gb,
			diagram: e
		};
	}, "loader")
}, qb = "railroad", Jb = {
	id: qb,
	detector: /* @__PURE__ */ r((e) => /^\s*railroad-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./railroadDiagram-MRQ6NCDL-nyLb4RBb.js");
		return {
			id: qb,
			diagram: e
		};
	}, "loader")
}, Yb = "railroadEbnf", Xb = {
	id: Yb,
	detector: /* @__PURE__ */ r((e) => /^\s*railroad-ebnf-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./ebnfDiagram-UZSYDL2S-Dpev8DBh.js");
		return {
			id: Yb,
			diagram: e
		};
	}, "loader")
}, Zb = "railroadAbnf", Qb = {
	id: Zb,
	detector: /* @__PURE__ */ r((e) => /^\s*railroad-abnf-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./abnfDiagram-S7VZAUFO-B3NPOIY5.js");
		return {
			id: Zb,
			diagram: e
		};
	}, "loader")
}, $b = "railroadPeg", e8 = {
	id: $b,
	detector: /* @__PURE__ */ r((e) => /^\s*railroad-peg-beta/i.test(e), "detector"),
	loader: /* @__PURE__ */ r(async () => {
		let { diagram: e } = await import("./pegDiagram-FD4XPPHP-GiOktW2H.js");
		return {
			id: $b,
			diagram: e
		};
	}, "loader")
}, t8 = !1, n8 = /* @__PURE__ */ r(() => {
	t8 || (t8 = !0, ni("error", fb, (e) => e.toLowerCase().trim() === "error"), ni("---", {
		db: { clear: /* @__PURE__ */ r(() => {}, "clear") },
		styles: {},
		renderer: { draw: /* @__PURE__ */ r(() => {}, "draw") },
		parser: { parse: /* @__PURE__ */ r(() => {
			throw Error("Diagrams beginning with --- are not valid. If you were trying to use a YAML front-matter, please ensure that you've correctly opened and closed the YAML front-matter with un-indented `---` blocks");
		}, "parse") },
		init: /* @__PURE__ */ r(() => null, "init")
	}, (e) => e.toLowerCase().trimStart().startsWith("---")), It(mb, vb, Mb), It(N6, k6, bb, tb, L6, V6, U6, G6, Z6, $6, F6, j6, gb, z6, rb, ab, q6, Sb, wb, Y6, Ob, Pb, Ab, Eb, Ib, Bb, Jb, Xb, Qb, e8, Rb, Wb, Kb, Hb));
}, "addDiagrams"), r8 = /* @__PURE__ */ r(async () => {
	c.debug("Loading registered diagrams");
	let e = (await Promise.allSettled(Object.entries(Pt).map(async ([e, { detector: t, loader: n }]) => {
		if (n) try {
			ri(e);
		} catch {
			try {
				let { diagram: e, id: r } = await n();
				ni(r, e, t);
			} catch (t) {
				throw c.error(`Failed to load external diagram with key ${e}. Removing from detectors.`), delete Pt[e], t;
			}
		}
	}))).filter((e) => e.status === "rejected");
	if (e.length > 0) {
		c.error(`Failed to load ${e.length} external diagrams`);
		for (let t of e) c.error(t);
		throw Error(`Failed to load ${e.length} external diagrams`);
	}
}, "loadRegisteredDiagrams"), i8 = "graphics-document document";
function a8(e, t) {
	e.attr("role", i8), t !== "" && e.attr("aria-roledescription", t);
}
r(a8, "setA11yDiagramInfo");
function o8(e, t, n, r) {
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
r(o8, "addSVGa11yTitleDescription");
var s8 = class e {
	constructor(e, t, n, r, i) {
		this.type = e, this.text = t, this.db = n, this.parser = r, this.renderer = i;
	}
	static {
		r(this, "Diagram");
	}
	static async fromText(t, n = {}) {
		let r = typeof t == "string" ? {
			raw: t,
			cleaned: t
		} : t, i = B(), a = Ft(r.cleaned, i);
		try {
			ri(a);
		} catch {
			let e = Rt(a);
			if (!e) throw new Nt(`Diagram ${a} not found.`);
			let { id: t, diagram: n } = await e();
			ni(t, n);
		}
		let { db: o, parser: s, renderer: l, init: u } = ri(a);
		s.parser && (s.parser.yy = o), o.clear?.(), u?.(i), n.title && o.setDiagramTitle?.(n.title);
		let d = r.cleaned;
		if (o.preserveCommentsWhenParsing && r.withComments) {
			let e = i.maxTextSize ?? vn.maxTextSize;
			r.withComments.length > e ? c.warn(`Comment-preserving source exceeds maxTextSize (${r.withComments.length} > ${e}); parsing the comment-stripped text instead. Reported source positions will not account for comment lines.`) : d = r.withComments;
		}
		let f = Kf(d) + "\n";
		return r.frontmatterLineOffset && o.setFrontmatterLineOffset?.(r.frontmatterLineOffset), await s.parse(f), new e(a, f, o, s, l);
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
}, c8 = [], l8 = /* @__PURE__ */ r(() => {
	c8.forEach((e) => {
		e();
	}), c8 = [];
}, "attachFunctions"), u8 = /* @__PURE__ */ r((e) => e.replace(/^\s*%%(?!{)[^\n]+\n?/gm, "").trimStart(), "cleanupComments");
function d8(e) {
	let t = Mt(e);
	if (!t) return {
		text: e,
		metadata: {}
	};
	let n = t.indent, r = O3(n ? t.body.split("\n").map((e) => e.startsWith(n) ? e.slice(n.length) : e).join("\n") : t.body, { schema: T3 }) ?? {};
	r = typeof r == "object" && !Array.isArray(r) ? r : {};
	let i = {};
	return r.displayMode && (i.displayMode = r.displayMode.toString()), r.title && (i.title = r.title.toString()), r.config && (i.config = r.config), {
		text: e.slice(t.length),
		metadata: i
	};
}
r(d8, "extractFrontMatter");
var f8 = /* @__PURE__ */ r((e) => e.replace(/\r\n?/g, "\n").replace(/<(\w+)([^>]*)>/g, (e, t, n) => "<" + t + n.replace(/="([^"]*)"/g, "='$1'") + ">"), "cleanupText"), p8 = /* @__PURE__ */ r((e) => {
	let { text: t, metadata: n } = d8(e), { displayMode: r, title: i, config: a = {} } = n;
	return r && (a.gantt ||= {}, a.gantt.displayMode = r), {
		title: i,
		config: a,
		text: t
	};
}, "processFrontmatter"), m8 = /* @__PURE__ */ r((e) => {
	let t = Gf.detectInit(e) ?? {}, n = Gf.detectDirective(e, "wrap");
	return Array.isArray(n) ? t.wrap = n.some(({ type: e }) => e === "wrap") : n?.type === "wrap" && (t.wrap = !0), {
		text: pf(e),
		directive: t
	};
}, "processDirectives");
function h8(e) {
	let t = e, n = f8(e), r = p8(n), i = m8(r.text), a = Wf(r.config, i.directive), o = i.text;
	return {
		code: {
			raw: t,
			cleaned: u8(o),
			withComments: o,
			frontmatterLineOffset: n.length > r.text.length ? (n.substring(0, n.length - r.text.length).match(/\n/g) ?? []).length : 0
		},
		title: r.title,
		config: a
	};
}
r(h8, "preprocessDiagram");
function g8(e) {
	let t = new TextEncoder().encode(e), n = Array.from(t, (e) => String.fromCodePoint(e)).join("");
	return btoa(n);
}
r(g8, "toBase64");
var _8 = 5e4, v8 = "graph TB;a[Maximum text size in diagram exceeded];style a fill:#faa", y8 = "sandbox", b8 = "loose", x8 = "http://www.w3.org/2000/svg", S8 = "http://www.w3.org/1999/xlink", C8 = "http://www.w3.org/1999/xhtml", w8 = "100%", T8 = "100%", E8 = "border:0;margin:0;", D8 = "margin:0", O8 = "allow-top-navigation-by-user-activation allow-popups", k8 = "The \"iframe\" tag is not supported by your browser.", A8 = ["foreignobject"], j8 = ["dominant-baseline"];
function M8(e) {
	let t = h8(e);
	qn();
	let n;
	try {
		n = Ft(t.code.cleaned, B());
	} catch {
		n = void 0;
	}
	return zn(n), Kn(t.config ?? {}), t;
}
r(M8, "processAndSetConfigs");
async function N8(e, t) {
	n8();
	try {
		let { code: t, config: n } = M8(e);
		return {
			diagramType: (await s8.fromText(t)).type,
			config: n
		};
	} catch (e) {
		if (t?.suppressErrors) return !1;
		throw e;
	} finally {
		zn(void 0);
	}
}
r(N8, "parse");
var P8 = /* @__PURE__ */ r((e, t, n = []) => `.${e} ${t} ${wn(`{ ${n.join(" !important; ")} !important; }`)}`, "cssImportantStyles"), F8 = /* @__PURE__ */ r((e, t = /* @__PURE__ */ new Map()) => {
	let n = new CSSStyleSheet();
	if (e.fontFamily !== void 0 && n.insertRule(`:root { --mermaid-font-family: ${e.fontFamily}}`, n.cssRules.length), e.altFontFamily !== void 0 && n.insertRule(`:root { --mermaid-alt-font-family: ${e.altFontFamily}}`, n.cssRules.length), t instanceof Map) {
		let r = $n(e) ? ["> *", "span"] : [
			"rect",
			"polygon",
			"ellipse",
			"circle",
			"path"
		];
		t.forEach((e) => {
			sf(e.styles) || r.forEach((t) => {
				n.insertRule(P8(e.id, t, e.styles), n.cssRules.length);
			}), sf(e.textStyles) || n.insertRule(P8(e.id, "tspan", (e?.textStyles || []).map((e) => e.replace("color", "fill"))), n.cssRules.length);
		});
	}
	let r = "";
	if (e.themeCSS !== void 0) {
		if (typeof n.replaceSync == "function") {
			let t = new CSSStyleSheet();
			t.replaceSync(e.themeCSS), r = Mr(t) + "\n";
		} else r += `${e.themeCSS}
`;
	}
	return r + Mr(n);
}, "createCssStyles"), I8 = /* @__PURE__ */ r((e, t) => T6(b6(`${e}{${t}}`), D6([/* @__PURE__ */ r(function(t, n, r, i) {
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
	].includes(t.type) || (c.warn(`Removing unsupported at-rule ${t.type} from CSS`), t.type = I3));
}, "addNamespace"), E6])), "compileCSS"), L8 = /* @__PURE__ */ r((e, t, n, r) => I8(r, Fr(t, F8(e, n), {
	...e.themeVariables,
	theme: e.theme,
	look: e.look
}, r)), "createUserStyles"), R8 = /* @__PURE__ */ r((e = "", t, n) => {
	let r = e;
	return !n && !t && (r = r.replace(/marker-end="url\([\d+./:=?A-Za-z-]*?#/g, "marker-end=\"url(#")), r = qf(r), r = r.replace(/<br>/g, "<br/>"), r;
}, "cleanUpSvgCode"), z8 = /* @__PURE__ */ r((e = "", t) => `<iframe style="width:${w8};height:${t?.viewBox?.baseVal?.height ? t.viewBox.baseVal.height + "px" : T8};${E8}" src="data:text/html;charset=UTF-8;base64,${g8(`<body style="${D8}">${e}</body>`)}" sandbox="${O8}">
  ${k8}
</iframe>`, "putIntoIFrame"), B8 = /* @__PURE__ */ r((e, t, n, r, i) => {
	let a = e.append("div");
	a.attr("id", n), r && a.attr("style", r);
	let o = a.append("svg").attr("id", t).attr("width", "100%").attr("xmlns", x8);
	return i && o.attr("xmlns:xlink", i), o.append("g"), e;
}, "appendDivSvgG");
function V8(e, t) {
	return e.append("iframe").attr("id", t).attr("style", "width: 100%; height: 100%;").attr("sandbox", "");
}
r(V8, "sandboxedIframe");
var H8 = /* @__PURE__ */ r((e, t, n, r) => {
	e.getElementById(t)?.remove(), e.getElementById(n)?.remove(), e.getElementById(r)?.remove();
}, "removeExistingElements"), U8 = /* @__PURE__ */ r(async function(e, t, n) {
	n8();
	let i = M8(t), a = i.code;
	t = a.cleaned;
	let o = B();
	c.debug(o), t.length > (o?.maxTextSize ?? _8) && (t = v8, a = {
		raw: t,
		cleaned: t
	});
	let s = `#${e}`, l = "i" + e, u = "#" + l, d = "d" + e, f = "#" + d, p = /* @__PURE__ */ r(() => {
		let e = H(h ? u : f).node();
		e && "remove" in e && e.remove();
	}, "removeTempElements"), m = H(document.body), h = o.securityLevel === y8, g = o.securityLevel === b8, _ = o.fontFamily;
	n === void 0 ? (H8(document, e, d, l), h ? (m = H(V8(H(document.body), l).nodes()[0].contentDocument.body), m.node().style.margin = "0") : m = H("body"), B8(m, e, d)) : (n && (n.innerHTML = ""), h ? (m = H(V8(H(n), l).nodes()[0].contentDocument.body), m.node().style.margin = "0") : m = H(n), B8(m, e, d, `font-family: ${_}`, S8));
	let v, y;
	try {
		v = await s8.fromText(a, { title: i.title });
	} catch (e) {
		if (o.suppressErrorRendering) throw p(), e;
		v = await s8.fromText("error"), y = e, v.db.setErrorMessage?.(Vf(e));
	}
	let b = m.select(f).node(), x = v.type, S = b.firstChild, C = S.firstChild, w = L8(o, x, v.renderer.getClasses?.(t, v), s), T = document.createElement("style");
	T.innerHTML = w, S.insertBefore(T, C);
	try {
		await v.renderer.draw(t, e, "12.3.0", v);
	} catch (n) {
		throw o.suppressErrorRendering ? p() : ub.draw(t, e, "12.3.0"), n;
	}
	q8(x, m.select(`${f} svg`), v.db.getAccTitle?.(), v.db.getAccDescription?.());
	let E = (/* @__PURE__ */ r(() => {
		m.select(`[id="${e}"]`).selectAll("foreignobject > *").attr("xmlns", C8);
		let t = m.select(f).node().innerHTML;
		if (c.debug("config.arrowMarkerAbsolute", o.arrowMarkerAbsolute), t = R8(t, h, An(o.arrowMarkerAbsolute)), h) {
			let e = m.select(f + " svg").node();
			t = z8(t, e);
		} else g || (t = Et.sanitize(t, {
			ADD_TAGS: A8,
			ADD_ATTR: j8,
			HTML_INTEGRATION_POINTS: { foreignobject: !0 }
		}));
		return l8(), t;
	}, "serializeSvg"))();
	if (y) throw y;
	return p(), {
		diagramType: x,
		svg: E,
		bindFunctions: v.db.bindFunctions
	};
}, "renderDiagram"), W8 = /* @__PURE__ */ r(async function(e, t, n) {
	try {
		return await U8(e, t, n);
	} finally {
		zn(void 0);
	}
}, "render");
function G8(e = {}) {
	let t = Bt({}, e);
	t?.fontFamily && !t.themeVariables?.fontFamily && (t.themeVariables ||= {}, t.themeVariables.fontFamily = t.fontFamily), Vn(t);
	let n = Tn.theme;
	t?.theme && Object.hasOwn(pn, t.theme) ? t.themeVariables = pn[t.theme].getThemeVariables(t.themeVariables) : t && (t.theme != null && t.theme !== "null" && (t.theme = n), t.themeVariables = pn[n].getThemeVariables(t.themeVariables)), l((typeof t == "object" ? Bn(t) : Un()).logLevel), n8();
}
r(G8, "initialize");
var K8 = /* @__PURE__ */ r((e, t = {}) => {
	let { code: n } = h8(e);
	return s8.fromText(n, t);
}, "getDiagramFromText");
function q8(e, t, n, r) {
	a8(t, e), o8(t, n, r, t.attr("id"));
}
r(q8, "addA11yInfo");
var J8 = Object.freeze({
	render: W8,
	parse: N8,
	getDiagramFromText: K8,
	initialize: G8,
	getConfig: B,
	setConfig: Wn,
	getSiteConfig: Un,
	updateSiteConfig: Hn,
	reset: /* @__PURE__ */ r(() => {
		qn();
	}, "reset"),
	globalReset: /* @__PURE__ */ r(() => {
		qn(Tn);
	}, "globalReset"),
	defaultConfig: Tn
});
l(B().logLevel), qn(B());
var Y8 = /* @__PURE__ */ r((e, t, n) => {
	c.warn(e), Bf(e) ? (n && n(e.str, e.hash), t.push({
		...e,
		message: e.str,
		error: e
	})) : (n && n(e), e instanceof Error && t.push({
		str: e.message,
		message: e.message,
		hash: e.name,
		error: e
	}));
}, "handleError"), X8 = /* @__PURE__ */ r(async function(e = { querySelector: ".mermaid" }) {
	try {
		await Z8(e);
	} catch (t) {
		if (Bf(t) && c.error(t.str), cx.parseError && cx.parseError(t), !e.suppressErrors) throw c.error("Use the suppressErrors option to suppress these errors"), t;
	}
}, "run"), Z8 = /* @__PURE__ */ r(async function({ postRenderCallback: e, querySelector: t, nodes: n } = { querySelector: ".mermaid" }) {
	let r = J8.getConfig();
	c.debug(`${e ? "" : "No "}Callback function found`);
	let i;
	if (n) i = n;
	else if (t) i = document.querySelectorAll(t);
	else throw Error("Nodes and querySelector are both undefined");
	c.debug(`Found ${i.length} diagrams`), r?.startOnLoad !== void 0 && (c.debug("Start On Load: " + r?.startOnLoad), J8.updateSiteConfig({ startOnLoad: r?.startOnLoad }));
	let a = new Gf.InitIDGenerator(r.deterministicIds, r.deterministicIDSeed), o, s = [];
	for (let t of Array.from(i)) {
		if (c.info("Rendering diagram: " + t.id), t.getAttribute("data-processed")) continue;
		t.setAttribute("data-processed", "true");
		let n = `mermaid-${a.next()}`;
		o = t.innerHTML, o = Sm(Gf.entityDecode(o)).trim().replace(/<br\s*\/?>/gi, "<br/>");
		let r = Gf.detectInit(o);
		r && c.debug("Detected early reinit: ", r);
		try {
			let { svg: r, bindFunctions: i } = await sx(n, o, t);
			t.innerHTML = r, e && await e(n), i && i(t);
		} catch (e) {
			Y8(e, s, cx.parseError);
		}
	}
	if (s.length > 0) throw s[0];
}, "runThrowsErrors"), Q8 = /* @__PURE__ */ r(function(e) {
	J8.initialize(e);
}, "initialize"), $8 = /* @__PURE__ */ r(async function(e, t, n) {
	c.warn("mermaid.init is deprecated. Please use run instead."), e && Q8(e);
	let r = {
		postRenderCallback: n,
		querySelector: ".mermaid"
	};
	typeof t == "string" ? r.querySelector = t : t && (r.nodes = t instanceof HTMLElement ? [t] : t), await X8(r);
}, "init"), ex = /* @__PURE__ */ r(async (e, { lazyLoad: t = !0 } = {}) => {
	n8(), It(...e), t === !1 && await r8();
}, "registerExternalDiagrams"), tx = /* @__PURE__ */ r(function() {
	if (cx.startOnLoad) {
		let { startOnLoad: e } = J8.getConfig();
		e && cx.run().catch((e) => c.error("Mermaid failed to initialize", e));
	}
}, "contentLoaded");
typeof document < "u" && window.addEventListener("load", tx, !1);
var nx = /* @__PURE__ */ r(function(e) {
	cx.parseError = e;
}, "setParseErrorHandler"), rx = [], ix = !1, ax = /* @__PURE__ */ r(async () => {
	if (!ix) {
		for (ix = !0; rx.length > 0;) {
			let e = rx.shift();
			if (e) try {
				await e();
			} catch (e) {
				c.error("Error executing queue", e);
			}
		}
		ix = !1;
	}
}, "executeQueue"), ox = /* @__PURE__ */ r(async (e, t) => new Promise((n, i) => {
	let a = /* @__PURE__ */ r(() => new Promise((r, a) => {
		J8.parse(e, t).then((e) => {
			r(e), n(e);
		}, (e) => {
			c.error("Error parsing", e), cx.parseError?.(e), a(e), i(e);
		});
	}), "performCall");
	rx.push(a), ax().catch(i);
}), "parse"), sx = /* @__PURE__ */ r((e, t, n) => new Promise((i, a) => {
	let o = /* @__PURE__ */ r(() => new Promise((r, o) => {
		J8.render(e, t, n).then((e) => {
			r(e), i(e);
		}, (e) => {
			c.error("Error parsing", e), cx.parseError?.(e), o(e), a(e);
		});
	}), "performCall");
	rx.push(o), ax().catch(a);
}), "render"), cx = {
	startOnLoad: !0,
	mermaidAPI: J8,
	parse: ox,
	render: sx,
	init: $8,
	run: X8,
	registerExternalDiagrams: ex,
	registerLayoutLoaders: Y2,
	initialize: Q8,
	parseError: void 0,
	contentLoaded: tx,
	setParseErrorHandler: nx,
	detectType: Ft,
	registerIconPacks: nd,
	getRegisteredDiagramsMetadata: /* @__PURE__ */ r(() => Object.keys(Pt).map((e) => ({ id: e })), "getRegisteredDiagramsMetadata")
}, lx = cx;
export { kf as $, ts as $t, X as A, sr as An, nd as At, G as B, O as Bn, pl as Bt, Rv as C, Xt as Cn, Ad as Ct, Fv as D, er as Dn, md as Dt, $ as E, Sr as En, hd as Et, gh as F, Ar as Fn, El as Ft, If as G, a as Gn, gl as Gt, $m as H, w as Hn, yl as Ht, yh as I, $r as In, Tl as It, Wf as J, vl as Jt, Pf as K, i as Kn, bl as Kt, vh as L, Et as Ln, fl as Lt, fh as M, Hr as Mn, Eu as Mt, bh as N, Xr as Nn, jl as Nt, Y as O, gr as On, cd as Ot, hh as P, Kr as Pn, Ol as Pt, Uf as Q, ns as Qt, xh as R, A as Rn, Cl as Rt, Iv as S, qr as Sn, Nd as St, zv as T, Qn as Tn, gd as Tt, ih as U, C as Un, xl as Ut, ah as V, D as Vn, ml as Vt, jm as W, c as Wn, hl as Wt, Jf as X, dl as Xt, Df as Y, Sl as Yt, Tf as Z, ss as Zt, A2 as _, vn as _n, _d as _t, G2 as a, Ao as an, Ed as at, Xy as b, B as bn, Sd as bt, Zy as c, uo as cn, Cd as ct, Qy as d, lx as default, Cr as dn, Fd as dt, Qo as en, Gf as et, w2 as f, Vr as fn, Id as ft, Wv as g, Zr as gn, Od as gt, Uv as h, kr as hn, yd as ht, Z2 as i, Fo as in, Dd as it, J as j, Wr as jn, $u as jt, Pv as k, Tr as kn, od as kt, Yy as l, H as ln, Ld as lt, Xv as m, Er as mn, wd as mt, O3 as n, Yo as nn, Ud as nt, H2 as o, No as on, bd as ot, e2 as p, Ir as pn, Pd as pt, Ff as q, r as qn, _l as qt, $2 as r, fo as rn, xd as rt, W2 as s, lo as sn, kd as st, T3 as t, es as tn, Mf as tt, Yv as u, Bt as un, Rd as ut, i2 as v, Gr as vn, Td as vt, Vv as w, pr as wn, jd as wt, Bv as x, V as xn, Md as xt, r2 as y, Ur as yn, vd as yt, uh as z, k as zn, wl as zt };
