import { C as e, D as t, F as n, G as r, I as i, Kt as a, L as o, P as s, S as c, T as l, Tn as u, Wt as d, a as f, b as p, f as m, g as h, h as g, ht as _, j as v, k as y, l as b, m as x, o as S, s as C, t as w, u as ee, vn as te, w as T, wn as E, x as D, y as O } from "./lib-DngqToqI.js";
// node_modules/.pnpm/nanoid@6.0.2/node_modules/nanoid/index.browser.js
var k = (e) => crypto.getRandomValues(new Uint8Array(e)), A = (e, t, n) => {
	let r = 256 - 256 % e.length;
	if (r === 256) {
		let r = e.length - 1;
		return (i = t) => {
			if (!i) return "";
			let a = "";
			for (;;) {
				let t = n(i), o = i |= 0;
				for (; o--;) if ((a += e[t[o] & r]).length >= i) return a;
			}
		};
	}
	return (i = t) => {
		if (!i) return "";
		let a = "", o = Math.ceil(409.6 * i / r);
		for (;;) {
			let t = n(o), s = o;
			for (; s--;) if (t[s] < r && (a += e[t[s] % e.length]).length >= i) return a;
		}
	};
}, j = (e, t = 21) => A(e, t | 0, k);
j("abcedfghicklmn", 10);
function M(e, t, n) {
	let r = e.findIndex(([e]) => e === t);
	if (r === -1) return [...e, n];
	let i = e.slice();
	return i[r] = n, i;
}
function ne(e, t) {
	let n = ee(e), r = (i) => async () => {
		await i.wait(w);
		let a = t(i);
		return i.get(b).create(n, a), r.run = (t) => i.get(b).call(e, t), () => {
			i.get(b).remove(n);
		};
	};
	return r.key = n, r;
}
function N(e) {
	let t = (n) => async () => {
		await n.wait(C);
		let r = e(n);
		return n.update(O, (e) => [...e, r]), t.inputRule = r, () => {
			n.update(O, (e) => e.filter((e) => e !== r));
		};
	};
	return t;
}
function P(e) {
	let n = (r) => async () => {
		await r.wait(C);
		let i = e(r);
		return r.update(t, (e) => [...e, i]), n.pasteRule = i, () => {
			r.update(t, (e) => e.filter((e) => e !== i));
		};
	};
	return n;
}
function F(t, n) {
	let r = (i) => async () => {
		let a = n(i);
		return i.update(e, (e) => M(e, t, [t, a])), r.schema = a, () => {
			i.update(e, (e) => e.filter(([e]) => e !== t));
		};
	};
	return r.id = t, r.type = (e) => {
		let n = e.get(s).marks[t];
		if (!n) throw E(t);
		return n;
	}, r;
}
function I(e, t) {
	let n = (r) => async () => {
		let i = t(r);
		return r.update(l, (t) => M(t, e, [e, i])), n.schema = i, () => {
			r.update(l, (t) => t.filter(([t]) => t !== e));
		};
	};
	return n.id = e, n.type = (t) => {
		let n = t.get(s).nodes[e];
		if (!n) throw u(e);
		return n;
	}, n;
}
function L(e) {
	let t, n = (n) => async () => (await n.wait(C), t = e(n), n.update(y, (e) => [...e, t]), () => {
		n.update(y, (e) => e.filter((e) => e !== t));
	});
	return n.plugin = () => t, n.key = () => t.spec.key, n;
}
function R(e) {
	let t = (n) => async () => {
		await n.wait(S);
		let r = n.get(p), i = e(n), a = r.addObjectKeymap(i);
		return t.keymap = i, () => {
			a();
		};
	};
	return t;
}
function z(e, t) {
	let n = (r) => async () => {
		await r.wait(C);
		let i = t(r);
		return e.type(r) instanceof d ? r.update(T, (t) => [...t, [e.id, i]]) : r.update(D, (t) => [...t, [e.id, i]]), n.view = i, n.type = e, () => {
			e.type(r) instanceof d ? r.update(T, (t) => t.filter((t) => t[0] !== e.id)) : r.update(D, (t) => t.filter((t) => t[0] !== e.id));
		};
	};
	return n;
}
function B(e, t) {
	let n = te(e, t), r = (e) => (e.inject(n), () => () => {
		e.remove(n);
	});
	return r.key = n, r;
}
function V(e, t) {
	let n = B(t, e), r = I(e, (e) => e.get(n.key)(e)), i = [n, r];
	return i.id = r.id, i.node = r, i.type = (e) => r.type(e), i.ctx = n, i.key = n.key, i.extendSchema = (n) => V(e, n(t)), i;
}
function H(e, t) {
	let n = B(t, e), r = F(e, (e) => e.get(n.key)(e)), i = [n, r];
	return i.id = r.id, i.mark = r, i.type = (e) => r.type(e), i.ctx = n, i.key = n.key, i.extendSchema = (n) => H(e, n(t)), i;
}
function U(e, t) {
	let n = B(Object.fromEntries(Object.entries(t).map(([e, { shortcuts: t, priority: n }]) => [e, {
		shortcuts: t,
		priority: n
	}])), `${e}Keymap`), r = R((e) => {
		let r = e.get(n.key), i = Object.entries(t).flatMap(([e, { command: t }]) => {
			let n = r[e], i = [n.shortcuts].flat(), a = n.priority;
			return i.map((e) => [e, {
				key: e,
				onRun: t,
				priority: a
			}]);
		});
		return Object.fromEntries(i);
	}), i = [n, r];
	return i.ctx = n, i.shortcuts = r, i.key = n.key, i.keymap = r.keymap, i;
}
var W = (e, t = () => ({})) => B(t, `${e}Attr`), G = (e, t = () => ({})) => B(t, `${e}Attr`);
function K(e, t, n) {
	let r = B(n ?? {}, e), i = (e) => async () => {
		await e.wait(f);
		let n = {
			plugin: t(e),
			options: e.get(r.key)
		};
		return e.update(v, (e) => [...e, n]), () => {
			e.update(v, (e) => e.filter((e) => e !== n));
		};
	}, a = [r, i];
	return a.id = e, a.plugin = i, a.options = r, a;
}
function q(e) {
	return (t) => {
		let r = t.isInjected(h) ? t.get(h).state : t.get(x);
		if (!e) return t.get(m)(r.doc, c.getState(r));
		let i = t.get(s), a = t.get(n), o = r.doc.slice(e.from, e.to, !0), l = i.topNodeType.createAndFill(null, o.content);
		return l ? a(l) : (console.error("No document found"), "");
	};
}
function J(e, t = !1) {
	return (n) => {
		let r = n.get(h), { doc: o, source: l } = n.get(i)(e);
		if (!o) return;
		if (!t) {
			let { state: e } = r, t = e.tr.replace(0, e.doc.content.size, new a(o.content, 0, 0));
			if (c.getState(e)) {
				let e = { source: l };
				t.setMeta(c, e);
			}
			return r.dispatch(t);
		}
		let u = n.get(s), d = n.get(g)({
			schema: u,
			doc: o,
			plugins: n.get(y)
		}), f = _.create(d);
		r.updateState(f);
	};
}
var Y = 50, X = 500, Z = [
	"compositionend",
	"keydown",
	"beforeinput",
	"mousedown",
	"touchstart",
	"contextmenu"
], Q = "milkdown-set-markdown-superseded";
function re(e, t = {}) {
	return (n) => {
		let r = n.get(h);
		return r.dom.dispatchEvent(new Event(Q)), t.deferWhileComposing !== !1 && r.composing ? (ie(r, () => $(n, r, e, t)), !1) : $(n, r, e, t);
	};
}
function ie(e, t) {
	let n = e.dom, r, i, a = () => {
		clearTimeout(r), clearTimeout(i), Z.forEach((e) => n.removeEventListener(e, s)), n.removeEventListener(Q, a);
	}, o = () => {
		if (r = void 0, e.isDestroyed) return a();
		e.composing || (a(), t());
	};
	function s() {
		if (e.isDestroyed) return a();
		clearTimeout(r), r = setTimeout(o, Y);
	}
	let c = () => {
		i = setTimeout(() => {
			if (e.isDestroyed) return a();
			!e.composing && r === void 0 && s(), c();
		}, X);
	};
	Z.forEach((e) => n.addEventListener(e, s)), n.addEventListener(Q, a), c();
}
function $(e, t, n, s) {
	let l;
	try {
		l = e.get(i)(n);
	} catch {
		return !1;
	}
	let { doc: u, source: d } = l;
	if (!u) return !1;
	let { state: f } = t, { ignoreAttrs: p } = s, m = c.getState(f) != null, h = (e) => {
		if (m) {
			let t = { source: d };
			e.setMeta(c, t);
		}
		return s.addToHistory === !1 && e.setMeta("addToHistory", !1), s.origin != null && e.setMeta(o, s.origin), e;
	}, g = r(f.doc, u, p ? { ignoreAttrs: p } : void 0);
	if (g.length === 0) return m && t.dispatch(f.tr.setMeta(c, { source: d }).setMeta("addToHistory", !1)), !0;
	let _ = ae(f, u, g, p) ?? function(e, t) {
		return e.tr.replace(0, e.doc.content.size, new a(t.content, 0, 0));
	}(f, u);
	return t.dispatch(h(_)), !0;
}
function ae(e, t, n, i) {
	try {
		let a = e.tr;
		for (let e = n.length - 1; e >= 0; e--) {
			let r = n[e];
			a.replace(r.fromA, r.toA, t.slice(r.fromB, r.toB));
		}
		return (i ? r(a.doc, t, { ignoreAttrs: i }).length === 0 : a.doc.eq(t)) ? a : null;
	} catch {
		return null;
	}
}
function oe(e, ...t) {
	let n = new Set(e.map((e) => e.meta?.group)), r = t.filter((e) => !n.has(e));
	if (r.length) throw Error(`No plugin has the group ${r.map((e) => `"${e}"`).join(", ")}.`);
	let i = new Set(t);
	return e.filter((e) => !i.has(e.meta?.group));
}
export { re as _, H as a, V as c, K as d, R as f, J as g, q as h, G as i, P as l, z as m, B as n, I as o, U as p, N as r, W as s, ne as t, L as u, oe as v, j as y };
