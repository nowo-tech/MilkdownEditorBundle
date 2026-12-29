import { _t as e, rt as t, vt as n, xt as r } from "./lib-DngqToqI.js";
import { n as i, u as a } from "./lib-A6rTC8Zi.js";
import { a as o, b as s, d as c, i as l, n as u, o as d, r as f, t as p } from "./floating-ui.dom-LR9qAojy.js";
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_freeGlobal.js
var m = typeof global == "object" && global && global.Object === Object && global, h = typeof self == "object" && self && self.Object === Object && self, g = m || h || Function("return this")(), _ = g.Symbol, v = Object.prototype, y = v.hasOwnProperty, b = v.toString, x = _ ? _.toStringTag : void 0;
function S(e) {
	var t = y.call(e, x), n = e[x];
	try {
		e[x] = void 0;
		var r = !0;
	} catch {}
	var i = b.call(e);
	return r && (t ? e[x] = n : delete e[x]), i;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_objectToString.js
var C = Object.prototype.toString, w = "[object Null]", T = "[object Undefined]", E = _ ? _.toStringTag : void 0, D = "[object Symbol]";
function O(e) {
	return typeof e == "symbol" || typeof e == "object" && !!e && (e == null ? e === void 0 ? T : w : E && E in Object(e) ? S(e) : function(e) {
		return C.call(e);
	}(e)) == D;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_trimmedEndIndex.js
var k = /\s/, A = /^\s+/;
function j(e) {
	return e && e.slice(0, function(e) {
		for (var t = e.length; t-- && k.test(e.charAt(t)););
		return t;
	}(e) + 1).replace(A, "");
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isObject.js
function M(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/toNumber.js
var N = NaN, P = /^[-+]0x[0-9a-f]+$/i, F = /^0b[01]+$/i, I = /^0o[0-7]+$/i, L = parseInt;
function R(e) {
	if (typeof e == "number") return e;
	if (O(e)) return N;
	if (M(e)) {
		var t = typeof e.valueOf == "function" ? e.valueOf() : e;
		e = M(t) ? t + "" : t;
	}
	if (typeof e != "string") return e === 0 ? e : +e;
	e = j(e);
	var n = F.test(e);
	return n || I.test(e) ? L(e.slice(2), n ? 2 : 8) : P.test(e) ? N : +e;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/now.js
var z = function() {
	return g.Date.now();
}, B = "Expected a function", V = Math.max, H = Math.min;
function U(e, t, n) {
	var r, i, a, o, s, c, l = 0, u = !1, d = !1, f = !0;
	if (typeof e != "function") throw TypeError(B);
	t = R(t) || 0, M(n) && (u = !!n.leading, d = "maxWait" in n, a = d ? V(R(n.maxWait) || 0, t) : a, f = "trailing" in n ? !!n.trailing : f);
	function p(t) {
		var n = r, a = i;
		return r = i = void 0, l = t, o = e.apply(a, n);
	}
	function m(e) {
		var n = e - c, r = e - l;
		return c === void 0 || n >= t || n < 0 || d && r >= a;
	}
	function h() {
		var e = z();
		if (m(e)) return g(e);
		s = setTimeout(h, function(e) {
			var n = e - c, r = e - l, i = t - n;
			return d ? H(i, a - r) : i;
		}(e));
	}
	function g(e) {
		return s = void 0, f && r ? p(e) : (r = i = void 0, o);
	}
	function _() {
		var e = z(), n = m(e);
		if (r = arguments, i = this, c = e, n) {
			if (s === void 0) return function(e) {
				return l = e, s = setTimeout(h, t), u ? p(e) : o;
			}(c);
			if (d) return clearTimeout(s), s = setTimeout(h, t), p(c);
		}
		return s === void 0 && (s = setTimeout(h, t)), o;
	}
	return _.cancel = function() {
		s !== void 0 && clearTimeout(s), l = 0, r = c = i = s = void 0;
	}, _.flush = function() {
		return s === void 0 ? o : g(z());
	}, _;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/throttle.js
var W = "Expected a function";
function G(e, t, n) {
	var r = !0, i = !0;
	if (typeof e != "function") throw TypeError(W);
	return M(n) && (r = "leading" in n ? !!n.leading : r, i = "trailing" in n ? !!n.trailing : i), U(e, t, {
		leading: r,
		maxWait: t,
		trailing: i
	});
}
// node_modules/.pnpm/@milkdown+plugin-tooltip@7.27.0/node_modules/@milkdown/plugin-tooltip/lib/index.js
var K = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	#c;
	#l;
	#u;
	constructor(e) {
		this.#a = !1, this.onShow = () => {}, this.onHide = () => {}, this.#d = (e) => {
			u(e, this.element, {
				placement: this.#r.placement ?? "top",
				middleware: [
					f(),
					l(this.#c),
					o(this.#l),
					...this.#n
				],
				...this.#r
			}).then(({ x: e, y: t }) => {
				Object.assign(this.element.style, {
					left: `${e}px`,
					top: `${t}px`
				});
			}).catch(console.error);
		}, this.#f = (e) => this.#i !== e.dom.parentElement, this.#p = (e, n) => {
			let { state: r, composing: i } = e, { selection: a, doc: o } = r, { ranges: s } = a, c = Math.min(...s.map((e) => e.$from.pos)), l = Math.max(...s.map((e) => e.$to.pos)), u = (e) => !!e && e.doc.eq(o) && e.selection.eq(a), d = u(n) && u(this.#s);
			if (this.#a ||= ((this.#i ?? e.dom.parentElement ?? document.body).appendChild(this.element), !0), i || d) return;
			if (this.#s = r, this.#o?.(), this.#o = void 0, !this.#t(e, n)) {
				this.#h();
				return;
			}
			let f = {
				getBoundingClientRect: () => t(e, c, l),
				contextElement: e.dom
			};
			this.#f(e) ? this.#o = p(f, this.element, () => this.#d(f)) : this.#d(f), this.show();
		}, this.update = (e, t) => {
			this.#u(e, t);
		}, this.#m = (e) => {
			let { doc: t, selection: n } = e.state, { empty: i, from: a, to: o } = n, s = !t.textBetween(a, o).length && e.state.selection instanceof r, c = this.element.contains(document.activeElement), l = !e.hasFocus() && !c, u = !e.editable;
			return !(l || i || s || u);
		}, this.destroy = () => {
			this.#o?.(), this.#u.cancel();
		}, this.show = (e, t) => {
			if (this.element.dataset.show = "true", e) {
				this.#o?.(), this.#o = void 0;
				let n = {
					...e,
					contextElement: t?.dom
				};
				t && this.#f(t) ? this.#o = p(n, this.element, () => this.#d(n)) : this.#d(n);
			}
			this.onShow();
		}, this.#h = () => {
			this.element.dataset.show !== "false" && (this.element.dataset.show = "false", this.onHide());
		}, this.hide = () => {
			this.#u.cancel(), this.#h();
		}, this.element = e.content, this.#e = e.debounce ?? 200, this.#t = e.shouldShow ?? this.#m, this.#c = e.offset, this.#l = e.shift, this.#n = e.middleware ?? [], this.#r = e.floatingUIOptions ?? {}, this.#i = e.root, this.element.dataset.show = "false", this.#u = G(this.#p, this.#e);
	}
	#d;
	#f;
	#p;
	#m;
	#h;
};
function q(t) {
	let r = i({}, `${t}_TOOLTIP_SPEC`), o = a((i) => {
		let a = i.get(r.key);
		return new e({
			key: new n(`${t}_TOOLTIP`),
			...a
		});
	}), s = [r, o];
	return s.key = r.key, s.pluginKey = o.key, r.meta = {
		package: "@milkdown/plugin-tooltip",
		displayName: `Ctx<tooltipSpec>|${t}`
	}, o.meta = {
		package: "@milkdown/plugin-tooltip",
		displayName: `Prose<tooltip>|${t}`
	}, s;
}
// node_modules/.pnpm/@milkdown+components@7.27.0_@codemirror+language@6.13.1_@codemirror+state@6.7.6_@codemi_cba9250dcfc58adaf247830fa739310d/node_modules/@milkdown/components/lib/index.js
function J({ icon: e, class: t, onClick: n }) {
	return /* @__PURE__ */ c("span", {
		class: d("milkdown-icon", t),
		onPointerdown: n,
		onClick: (e) => {
			e.detail === 0 && n?.(e);
		},
		innerHTML: e ? s.sanitize(e.trim()) : void 0
	});
}
J.props = {
	icon: {
		type: String,
		required: !1
	},
	class: {
		type: String,
		required: !1
	},
	onClick: {
		type: Function,
		required: !1
	}
};
export { U as a, G as i, K as n, q as r, J as t };
