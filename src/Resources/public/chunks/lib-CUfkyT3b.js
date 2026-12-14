import { A as e, C as t, D as n, F as r, I as i, It as a, N as o, P as s, Rt as c, S as l, T as u, W as d, _n as f, a as p, b as m, f as h, g, gn as _, h as ee, k as v, l as y, m as te, o as b, pt as x, s as S, t as C, u as w, un as ne, w as T, x as E, y as D } from "./lib-DgVvzyJX.js";
// node_modules/.pnpm/nanoid@6.0.2/node_modules/nanoid/index.browser.js
var O = (e) => crypto.getRandomValues(new Uint8Array(e)), k = (e, t, n) => {
	let r = 256 - 256 % e.length;
	if (r === 256) {
		let r = e.length - 1;
		return (i = t) => {
			if (!i) return "";
			let a = "";
			for (;;) {
				let t = n(i), o = i |= 0;
				for (; o--;) if (a += e[t[o] & r], a.length >= i) return a;
			}
		};
	}
	return (i = t) => {
		if (!i) return "";
		let a = "", o = Math.ceil(409.6 * i / r);
		for (;;) {
			let t = n(o), s = o;
			for (; s--;) if (t[s] < r && (a += e[t[s] % e.length], a.length >= i)) return a;
		}
	};
}, A = (e, t = 21) => k(e, t | 0, O);
A("abcedfghicklmn", 10);
function j(e, t, n) {
	let r = e.findIndex(([e]) => e === t);
	if (r === -1) return [...e, n];
	let i = e.slice();
	return i[r] = n, i;
}
function M(e, t) {
	let n = w(e), r = (i) => async () => {
		r.key = n, await i.wait(C);
		let a = t(i);
		return i.get(y).create(n, a), r.run = (t) => i.get(y).call(e, t), () => {
			i.get(y).remove(n);
		};
	};
	return r;
}
function N(e) {
	let t = (n) => async () => {
		await n.wait(S);
		let r = e(n);
		return n.update(D, (e) => [...e, r]), t.inputRule = r, () => {
			n.update(D, (e) => e.filter((e) => e !== r));
		};
	};
	return t;
}
function P(e) {
	let t = (r) => async () => {
		await r.wait(S);
		let i = e(r);
		return r.update(n, (e) => [...e, i]), t.pasteRule = i, () => {
			r.update(n, (e) => e.filter((e) => e !== i));
		};
	};
	return t;
}
function F(e, n) {
	let r = (i) => async () => {
		let a = n(i);
		return i.update(t, (t) => j(t, e, [e, a])), r.id = e, r.schema = a, () => {
			i.update(t, (t) => t.filter(([t]) => t !== e));
		};
	};
	return r.type = (t) => {
		let n = t.get(o).marks[e];
		if (!n) throw _(e);
		return n;
	}, r;
}
function I(e, t) {
	let n = (r) => async () => {
		let i = t(r);
		return r.update(u, (t) => j(t, e, [e, i])), n.id = e, n.schema = i, () => {
			r.update(u, (t) => t.filter(([t]) => t !== e));
		};
	};
	return n.type = (t) => {
		let n = t.get(o).nodes[e];
		if (!n) throw f(e);
		return n;
	}, n;
}
function L(e) {
	let t, n = (n) => async () => (await n.wait(S), t = e(n), n.update(v, (e) => [...e, t]), () => {
		n.update(v, (e) => e.filter((e) => e !== t));
	});
	return n.plugin = () => t, n.key = () => t.spec.key, n;
}
function R(e) {
	let t = (n) => async () => {
		await n.wait(b);
		let r = n.get(m), i = e(n), a = r.addObjectKeymap(i);
		return t.keymap = i, () => {
			a();
		};
	};
	return t;
}
function z(e, t) {
	let n = (r) => async () => {
		await r.wait(S);
		let i = t(r);
		return e.type(r) instanceof a ? r.update(T, (t) => [...t, [e.id, i]]) : r.update(E, (t) => [...t, [e.id, i]]), n.view = i, n.type = e, () => {
			e.type(r) instanceof a ? r.update(T, (t) => t.filter((t) => t[0] !== e.id)) : r.update(E, (t) => t.filter((t) => t[0] !== e.id));
		};
	};
	return n;
}
function B(e, t) {
	let n = ne(e, t), r = (e) => (e.inject(n), () => () => {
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
function K(t, n, r) {
	let i = B(r ?? {}, t), a = (t) => async () => {
		await t.wait(p);
		let r = {
			plugin: n(t),
			options: t.get(i.key)
		};
		return t.update(e, (e) => [...e, r]), () => {
			t.update(e, (e) => e.filter((e) => e !== r));
		};
	}, o = [i, a];
	return o.id = t, o.plugin = a, o.options = i, o;
}
function q(e) {
	return e.isInjected(g) ? e.get(g).state : e.get(te);
}
function J(e) {
	return (t) => {
		let n = q(t);
		if (!e) return t.get(h)(n.doc, l.getState(n));
		let r = t.get(o), i = t.get(s), a = n.doc.slice(e.from, e.to, !0), c = r.topNodeType.createAndFill(null, a.content);
		return c ? i(c) : (console.error("No document found"), "");
	};
}
function Y(e, t = !1) {
	return (n) => {
		let i = n.get(g), { doc: a, source: s } = n.get(r)(e);
		if (!a) return;
		if (!t) {
			let { state: e } = i, t = e.tr.replace(0, e.doc.content.size, new c(a.content, 0, 0));
			if (l.getState(e)) {
				let e = { source: s };
				t.setMeta(l, e);
			}
			return i.dispatch(t);
		}
		let u = n.get(o), d = n.get(ee)({
			schema: u,
			doc: a,
			plugins: n.get(v)
		}), f = x.create(d);
		i.updateState(f);
	};
}
var X = 50, re = 500, Z = [
	"compositionend",
	"keydown",
	"beforeinput",
	"mousedown",
	"touchstart",
	"contextmenu"
], Q = "milkdown-set-markdown-superseded";
function ie(e, t = {}) {
	return (n) => {
		let r = n.get(g);
		return r.dom.dispatchEvent(new Event(Q)), t.deferWhileComposing !== !1 && r.composing ? (ae(r, () => $(n, r, e, t)), !1) : $(n, r, e, t);
	};
}
function ae(e, t) {
	let n = e.dom, r, i, a = () => {
		clearTimeout(r), clearTimeout(i), Z.forEach((e) => n.removeEventListener(e, s)), n.removeEventListener(Q, a);
	}, o = () => {
		if (r = void 0, e.isDestroyed) return a();
		e.composing || (a(), t());
	};
	function s() {
		if (e.isDestroyed) return a();
		clearTimeout(r), r = setTimeout(o, X);
	}
	let c = () => {
		i = setTimeout(() => {
			if (e.isDestroyed) return a();
			!e.composing && r === void 0 && s(), c();
		}, re);
	};
	Z.forEach((e) => n.addEventListener(e, s)), n.addEventListener(Q, a), c();
}
function $(e, t, n, a) {
	let o;
	try {
		o = e.get(r)(n);
	} catch {
		return !1;
	}
	let { doc: s, source: c } = o;
	if (!s) return !1;
	let { state: u } = t, { ignoreAttrs: f } = a, p = l.getState(u) != null, m = (e) => {
		if (p) {
			let t = { source: c };
			e.setMeta(l, t);
		}
		return a.addToHistory === !1 && e.setMeta("addToHistory", !1), a.origin != null && e.setMeta(i, a.origin), e;
	}, h = d(u.doc, s, f ? { ignoreAttrs: f } : void 0);
	if (h.length === 0) return p && t.dispatch(u.tr.setMeta(l, { source: c }).setMeta("addToHistory", !1)), !0;
	let g = oe(u, s, h, f) ?? se(u, s);
	return t.dispatch(m(g)), !0;
}
function oe(e, t, n, r) {
	try {
		let i = e.tr;
		for (let e = n.length - 1; e >= 0; e--) {
			let r = n[e];
			i.replace(r.fromA, r.toA, t.slice(r.fromB, r.toB));
		}
		return (r ? d(i.doc, t, { ignoreAttrs: r }).length === 0 : i.doc.eq(t)) ? i : null;
	} catch {
		return null;
	}
}
function se(e, t) {
	return e.tr.replace(0, e.doc.content.size, new c(t.content, 0, 0));
}
export { ie as _, H as a, V as c, K as d, R as f, Y as g, J as h, G as i, P as l, z as m, B as n, I as o, U as p, N as r, W as s, M as t, L as u, A as v };
