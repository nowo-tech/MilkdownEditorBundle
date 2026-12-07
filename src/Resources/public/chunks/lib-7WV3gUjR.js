import { A as e, C as t, Dt as n, E as r, S as i, T as a, _ as o, a as s, b as c, dn as l, in as u, it as d, k as f, kt as p, l as m, m as h, o as g, p as _, s as v, t as y, u as b, un as x, v as S, w as C, x as w, y as T } from "./lib-mHHIwPIm.js";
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
		return i.get(m).create(n, a), r.run = (t) => i.get(m).call(e, t), () => {
			i.get(m).remove(n);
		};
	};
	return r;
}
function j(e) {
	let t = (n) => async () => {
		await n.wait(v);
		let r = e(n);
		return n.update(o, (e) => [...e, r]), t.inputRule = r, () => {
			n.update(o, (e) => e.filter((e) => e !== r));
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
		return r.update(c, (t) => k(t, e, [e, i])), n.id = e, n.schema = i, () => {
			r.update(c, (t) => t.filter(([t]) => t !== e));
		};
	};
	return n.type = (t) => {
		let n = t.get(f).marks[e];
		if (!n) throw x(e);
		return n;
	}, n;
}
function P(e, t) {
	let n = (r) => async () => {
		let a = t(r);
		return r.update(i, (t) => k(t, e, [e, a])), n.id = e, n.schema = a, () => {
			r.update(i, (t) => t.filter(([t]) => t !== e));
		};
	};
	return n.type = (t) => {
		let n = t.get(f).nodes[e];
		if (!n) throw l(e);
		return n;
	}, n;
}
function F(e) {
	let t, n = (n) => async () => (await n.wait(v), t = e(n), n.update(a, (e) => [...e, t]), () => {
		n.update(a, (e) => e.filter((e) => e !== t));
	});
	return n.plugin = () => t, n.key = () => t.spec.key, n;
}
function I(e) {
	let t = (n) => async () => {
		await n.wait(g);
		let r = n.get(S), i = e(n), a = r.addObjectKeymap(i);
		return t.keymap = i, () => {
			a();
		};
	};
	return t;
}
function L(e, t) {
	let r = (i) => async () => {
		await i.wait(v);
		let a = t(i);
		return e.type(i) instanceof n ? i.update(w, (t) => [...t, [e.id, a]]) : i.update(T, (t) => [...t, [e.id, a]]), r.view = a, r.type = e, () => {
			e.type(i) instanceof n ? i.update(w, (t) => t.filter((t) => t[0] !== e.id)) : i.update(T, (t) => t.filter((t) => t[0] !== e.id));
		};
	};
	return r;
}
function R(e, t) {
	let n = u(e, t), r = (e) => (e.inject(n), () => () => {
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
function W(e, t, n) {
	let i = R(n ?? {}, e), a = (e) => async () => {
		await e.wait(s);
		let n = {
			plugin: t(e),
			options: e.get(i.key)
		};
		return e.update(r, (e) => [...e, n]), () => {
			e.update(r, (e) => e.filter((e) => e !== n));
		};
	}, o = [i, a];
	return o.id = e, o.plugin = a, o.options = i, o;
}
function G(t) {
	return (n) => {
		let r = n.get(h), i = n.get(f), a = n.get(e);
		if (!t) return a(r.state.doc);
		let o = r.state.doc.slice(t.from, t.to, !0), s = i.topNodeType.createAndFill(null, o.content);
		return s ? a(s) : (console.error("No document found"), "");
	};
}
function K(e, n = !1) {
	return (r) => {
		let i = r.get(h), o = r.get(t)(e);
		if (!o) return;
		if (!n) {
			let { state: e } = i;
			return i.dispatch(e.tr.replace(0, e.doc.content.size, new p(o.content, 0, 0)));
		}
		let s = r.get(f), c = r.get(_)({
			schema: s,
			doc: o,
			plugins: r.get(a)
		}), l = d.create(c);
		i.updateState(l);
	};
}
export { O as _, B as a, z as c, W as d, I as f, K as g, G as h, U as i, M as l, L as m, R as n, P as o, V as p, j as r, H as s, A as t, F as u };
