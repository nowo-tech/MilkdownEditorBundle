import { A as e, C as t, E as n, Et as r, Ot as i, S as a, T as o, _ as s, a as c, b as l, it as u, k as d, l as f, ln as p, m, o as h, p as g, rn as _, s as v, t as y, u as b, un as x, v as S, w as C, x as w, y as T } from "./lib-DdHql8pf.js";
// node_modules/.pnpm/nanoid@6.0.2/node_modules/nanoid/index.browser.js
var E = (e) => crypto.getRandomValues(new Uint8Array(e)), D = (e, t, n) => {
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
}, O = (e, t = 21) => D(e, t | 0, E);
O("abcedfghicklmn", 10);
function k(e, t, n) {
	let r = e.findIndex(([e]) => e === t);
	if (r === -1) return [...e, n];
	let i = e.slice();
	return i[r] = n, i;
}
function A(e, t) {
	let n = b(e), r = (i) => async () => {
		r.key = n, await i.wait(y);
		let a = t(i);
		return i.get(f).create(n, a), r.run = (t) => i.get(f).call(e, t), () => {
			i.get(f).remove(n);
		};
	};
	return r;
}
function j(e) {
	let t = (n) => async () => {
		await n.wait(v);
		let r = e(n);
		return n.update(s, (e) => [...e, r]), t.inputRule = r, () => {
			n.update(s, (e) => e.filter((e) => e !== r));
		};
	};
	return t;
}
function M(e) {
	let t = (n) => async () => {
		await n.wait(v);
		let r = e(n);
		return n.update(C, (e) => [...e, r]), t.pasteRule = r, () => {
			n.update(C, (e) => e.filter((e) => e !== r));
		};
	};
	return t;
}
function N(e, t) {
	let n = (r) => async () => {
		let i = t(r);
		return r.update(l, (t) => k(t, e, [e, i])), n.id = e, n.schema = i, () => {
			r.update(l, (t) => t.filter(([t]) => t !== e));
		};
	};
	return n.type = (t) => {
		let n = t.get(d).marks[e];
		if (!n) throw p(e);
		return n;
	}, n;
}
function P(e, t) {
	let n = (r) => async () => {
		let i = t(r);
		return r.update(a, (t) => k(t, e, [e, i])), n.id = e, n.schema = i, () => {
			r.update(a, (t) => t.filter(([t]) => t !== e));
		};
	};
	return n.type = (t) => {
		let n = t.get(d).nodes[e];
		if (!n) throw x(e);
		return n;
	}, n;
}
function F(e) {
	let t, n = (n) => async () => (await n.wait(v), t = e(n), n.update(o, (e) => [...e, t]), () => {
		n.update(o, (e) => e.filter((e) => e !== t));
	});
	return n.plugin = () => t, n.key = () => t.spec.key, n;
}
function I(e) {
	let t = (n) => async () => {
		await n.wait(h);
		let r = n.get(S), i = e(n), a = r.addObjectKeymap(i);
		return t.keymap = i, () => {
			a();
		};
	};
	return t;
}
function L(e, t) {
	let n = (i) => async () => {
		await i.wait(v);
		let a = t(i);
		return e.type(i) instanceof r ? i.update(w, (t) => [...t, [e.id, a]]) : i.update(T, (t) => [...t, [e.id, a]]), n.view = a, n.type = e, () => {
			e.type(i) instanceof r ? i.update(w, (t) => t.filter((t) => t[0] !== e.id)) : i.update(T, (t) => t.filter((t) => t[0] !== e.id));
		};
	};
	return n;
}
function R(e, t) {
	let n = _(e, t), r = (e) => (e.inject(n), () => () => {
		e.remove(n);
	});
	return r.key = n, r;
}
function z(e, t) {
	let n = R(t, e), r = P(e, (e) => e.get(n.key)(e)), i = [n, r];
	return i.id = r.id, i.node = r, i.type = (e) => r.type(e), i.ctx = n, i.key = n.key, i.extendSchema = (n) => z(e, n(t)), i;
}
function B(e, t) {
	let n = R(t, e), r = N(e, (e) => e.get(n.key)(e)), i = [n, r];
	return i.id = r.id, i.mark = r, i.type = (e) => r.type(e), i.ctx = n, i.key = n.key, i.extendSchema = (n) => B(e, n(t)), i;
}
function V(e, t) {
	let n = R(Object.fromEntries(Object.entries(t).map(([e, { shortcuts: t, priority: n }]) => [e, {
		shortcuts: t,
		priority: n
	}])), `${e}Keymap`), r = I((e) => {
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
var H = (e, t = () => ({})) => R(t, `${e}Attr`), U = (e, t = () => ({})) => R(t, `${e}Attr`);
function W(e, t, r) {
	let i = R(r ?? {}, e), a = (e) => async () => {
		await e.wait(c);
		let r = {
			plugin: t(e),
			options: e.get(i.key)
		};
		return e.update(n, (e) => [...e, r]), () => {
			e.update(n, (e) => e.filter((e) => e !== r));
		};
	}, o = [i, a];
	return o.id = e, o.plugin = a, o.options = i, o;
}
function G(t) {
	return (n) => {
		let r = n.get(m), i = n.get(d), a = n.get(e);
		if (!t) return a(r.state.doc);
		let o = r.state.doc.slice(t.from, t.to, !0), s = i.topNodeType.createAndFill(null, o.content);
		return s ? a(s) : (console.error("No document found"), "");
	};
}
function K(e, n = !1) {
	return (r) => {
		let a = r.get(m), s = r.get(t)(e);
		if (!s) return;
		if (!n) {
			let { state: e } = a;
			return a.dispatch(e.tr.replace(0, e.doc.content.size, new i(s.content, 0, 0)));
		}
		let c = r.get(d), l = r.get(g)({
			schema: c,
			doc: s,
			plugins: r.get(o)
		}), f = u.create(l);
		a.updateState(f);
	};
}
export { O as _, B as a, z as c, W as d, I as f, K as g, G as h, U as i, M as l, L as m, R as n, P as o, V as p, j as r, H as s, A as t, F as u };
