import { E as e, Xt as t, Yt as n, Zt as r, gn as i, m as a } from "./dist-DOnphVI9.js";
function o(e, t) {
	let n = e.lastIndexOf("{", t - 1), r = e.lastIndexOf("\n", n) + 1;
	for (; e[r] === " " || e[r] === "	";) r++;
	return {
		start: r,
		end: n + 1
	};
}
// node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/parser-kit/embed-body.js
var s = (e) => e;
function c(e) {
	let t = 0;
	for (; e[t] === " " || e[t] === "	";) t++;
	return t;
}
function l(e) {
	let t = e.split("\n"), n = 1e400;
	for (let e of t) e.trim() !== "" && (n = Math.min(n, c(e)));
	if (n === 0 || n === 1e400) return {
		text: e,
		outer: s
	};
	let r = [], i = [], a = [], o = 0, l = 0;
	for (let e of t) {
		let t = Math.min(n, c(e));
		l += t, r.push(o), i.push(l), a.push(e.slice(t)), o += e.length - t + 1;
	}
	return {
		text: a.join("\n"),
		outer: (e) => {
			let t = 0, n = r.length - 1;
			for (; t < n;) {
				let i = t + n + 1 >> 1;
				r[i] <= e ? t = i : n = i - 1;
			}
			return e + i[t];
		}
	};
}
// node_modules/.pnpm/@mermaid-js+mermaid-base@13.0.0/node_modules/@mermaid-js/mermaid-base/dist/block-pass.js
var u = (e) => e.embeds ?? [];
function d(e) {
	return e.edgeCount ?? 0;
}
function f(e, t) {
	return `${e}-${t.replace(/[^A-Za-z0-9]/gu, (e) => e === "_" ? "__" : `_${e.codePointAt(0).toString(16)}_`)}`;
}
var p = /* @__PURE__ */ new WeakMap();
function m(e) {
	let t = p.get(e);
	return t || p.set(e, t = l(e.text)), t;
}
var h = (e, t) => ({
	start: t(e.start),
	end: t(e.end)
}), g = (e, t) => e.map((e) => ({
	...e,
	range: h(e.range, t)
}));
function _(e, t) {
	return e.range === void 0 && e.related === void 0 ? e : {
		...e,
		...e.range === void 0 ? {} : { range: h(e.range, t) },
		...e.related === void 0 ? {} : { related: g(e.related, t) }
	};
}
function v(e, i, a) {
	if (!(e instanceof n) || e instanceof t) return e;
	if (e.diagnostics.length > 0) {
		let t = e.diagnostics.map((e) => ({
			...e,
			range: h(e.range, a),
			...e.related ? { related: g(e.related, a) } : {}
		}));
		return r(i, t) ?? e;
	}
	if (e.offset === 0 && e.length === 0) return e;
	let o = a(e.offset);
	return new n(e.code, e.message, {
		source: i,
		offset: o,
		length: a(e.offset + e.length) - o,
		cause: e
	});
}
function y(e, t = (e) => e) {
	let { text: n } = m(e), r = a(n).bodyStart, i = r;
	for (let e of n.slice(r).split("\n")) {
		let n = e.trim();
		if (n !== "" && !n.startsWith("%%")) return i += e.length - e.trimStart().length, {
			start: t(i),
			end: t(i + n.length)
		};
		i += e.length + 1;
	}
	return {
		start: t(n.length),
		end: t(n.length)
	};
}
function b(e, t, n) {
	let i = y(t, n), a = e.slice(i.start, i.end);
	return r(e, [function(e, t, n) {
		let r = /^[^\s{[(;:]*/.exec(t)[0];
		return {
			severity: "error",
			code: "EMBED_NO_TYPE",
			message: `The \`mermaid ${e}\` block must start with a diagram type, such as \`sequenceDiagram\` or \`classDiagram\`, after any blank lines, comments and front matter${r ? `; \`${r}\` is not a diagram type` : ""}.`,
			range: n
		};
	}(t.id, a, i)]);
}
function x(e, { tree: t, sections: n }) {
	let r = t[e];
	return n.includes(e) || typeof r == "object" && "useMaxWidth" in r;
}
function S(e, t, n) {
	let r = {};
	for (let [i, a] of Object.entries(e)) x(i, t) ? r[i] = a : n.add(i);
	return r;
}
function C(e, t, n, r) {
	let i = /* @__PURE__ */ new Set(), a = {
		front: e && S(e, n, i),
		directives: t.map((e) => S(e, n, i))
	};
	return i.size > 0 && r({
		code: "EMBED_CONFIG_IGNORED",
		message: `An embedded diagram can set only diagram sections (such as \`sequence\`), not ${[...i].map((e) => `\`${e}\``).join(", ")}; ignored: the rest, theme and font included, comes from the host.`
	}), a;
}
function w(e, t, n) {
	let r = {
		...e,
		theme: t.theme
	};
	for (let t of n) {
		let n = e[t];
		r[t] = Object.freeze({
			...n,
			useMaxWidth: !1
		});
	}
	return Object.freeze(r);
}
function T(e) {
	return {
		config: e,
		layers: C,
		resolve: (t, n) => w(t, e, n)
	};
}
function E(e, t, n) {
	let r;
	return {
		embed: e && ((i) => (r ??= e({
			prefix: t(),
			warn: n
		})).get(i)?.diagram),
		mounter: (e) => function(e, t) {
			return (n, r) => A(e?.mounts ? (t, r) => e.afterMount(t, n, r) : void 0, t(), r ? n.svg : void 0);
		}(e, () => {
			let e = /* @__PURE__ */ new Map();
			for (let [t, n] of r ?? []) n.bind && e.set(t, n.bind);
			return e;
		})
	};
}
var D = (e) => e.tagName.toLowerCase() === "svg";
function O(e) {
	let t = e.parentElement;
	for (; t && !D(t);) t = t.parentElement;
	return t;
}
function k(e) {
	let t = D(e) ? e : O(e);
	return [...e.querySelectorAll("svg")].filter((e) => O(e) === t);
}
function A(e, t, n) {
	if (e || t.size !== 0) return (r, i) => {
		if (e?.(r, i), t.size === 0) return;
		let a = n === void 0 || D(r) ? [r] : k(r);
		if (a.length > 1) {
			let e = n.split(" data-id=\"").length - 1;
			a = a.filter((t) => t.querySelectorAll("[data-id]").length === e);
		}
		for (let e of a.flatMap(k)) {
			let n = e.parentElement;
			for (; n && n.getAttribute("data-id") === null;) n = n.parentElement;
			t.get(n?.getAttribute("data-id") ?? "")?.(e);
		}
	};
}
var j = (e) => e.pos ?? ((t) => e.at + t);
function M(e, t) {
	let n = j(e), r = m(t);
	return {
		root: e.root,
		at: n(t.offset),
		pos: (e) => n(t.offset + r.outer(e))
	};
}
var N = (e) => (t, n) => {
	let r = u(t.prepared.parse).filter((e) => e.folded);
	if (r.length === 0) return;
	let i = (t) => {
		let { start: r, end: i } = y(t), a = m(t).text.slice(r, i);
		try {
			let { detected: t } = e.detect(a, n);
			return t.id ?? t.type;
		} catch {
			return /^[^\s{[(;:]*/.exec(a)[0];
		}
	}, a;
	return (e) => (a ??= new Map(r.map((e) => [e.id, i(e)]))).get(e);
}, P = (e) => u(e.prepared.parse).filter((e) => !e.folded), F = "not in this build or not registered (register diagrams with `registerPlugins`)";
function I(e, t) {
	let i = ({ b: e, type: t }) => `\`mermaid ${e.id}\` block is a "${t}" diagram`, a = t.map((e) => ({
		severity: "error",
		code: "EMBED_UNAVAILABLE",
		message: `The ${i(e)}, which this mermaid cannot draw: it is ${F}.`,
		range: y(e.b, e.pos)
	}));
	t.length > 1 && (a[0] = {
		...a[0],
		message: `The ${t.map(i).join(", the ")}; this mermaid cannot draw them: each is ${F}.`
	});
	let { message: o, offset: s, length: c, diagnostics: l } = r(e, a);
	return new n("UNSUPPORTED_DIAGRAM", o, {
		source: e,
		offset: s,
		length: c,
		diagnostics: l
	});
}
function L(e, t) {
	if (t.length > 0) throw I(e, t);
}
function R({ root: e, at: t }, n, i) {
	if (i > 4) throw r(e, [function(e, t, n) {
		return {
			severity: "error",
			code: "EMBED_DEPTH",
			message: `The \`mermaid ${t}\` block is nested more than 4 deep.`,
			range: o(e, n)
		};
	}(e, n.id, t)]);
}
function z({ root: e, at: t }, n, a, s) {
	if (s.used += d(a.prepared.parse), !(s.used <= s.max)) throw function(e, t, n, i) {
		return r(e, [{
			severity: "error",
			code: t,
			message: n,
			range: i
		}]);
	}(e, i.maxEdges, `Edge limit exceeded: with the \`mermaid ${n.id}\` block, the text asks for ${s.used} edges, but the limit is ${s.max}.`, o(e, t));
}
var B = ({ a: e, s: t }) => ({
	used: d(e.prepared.parse),
	max: t.limits.maxEdges
});
function V(e, t) {
	let { analyser: n } = e, r = {
		detect: (e, t) => n.detect(e, t),
		analyse: (e, t, r, i, a) => n.analyse(e, t, i, r, a).analysis,
		load: (t) => e.registry.load(t),
		loaded: (t) => e.registry.plugin(t),
		resources: async (r, i, a, o) => {
			i === "svg" ? (await t.loadFor(e, r, !1, a), o && await import("./web-fonts-DL89LTm1.js").then((e) => e.default(r, o), () => void 0)) : n.textOf(r) && await Promise.all([t.loadText(e, r), t.loadFor(e, r, !0, a)]);
		},
		draw: (n, r, i, a, o, s) => {
			let { now: c, placeholders: l } = i ?? {}, { drawn: u, ctx: d, warnings: f, mount: p } = t.drawSvg(e, n, r, {
				id: o,
				now: c,
				placeholders: l
			}, { analysis: a }, { blocks: s }), m = f.slice(e.skipped.length);
			return {
				...u,
				securityLevel: d.securityLevel,
				linkSchemes: d.linkSchemes,
				warnings: m,
				bind: p({
					...u,
					diagramType: a.prepared.diagramType,
					warnings: m
				})
			};
		},
		drawText: (r, i, a, o, s, c) => {
			let { now: l, ascii: u, styled: d } = a ?? {};
			if (!n.textOf(o)) return e.textBackend.blockStandIn(o.detected.type, r.id, d);
			let f = {
				format: "ascii",
				id: s,
				now: l,
				ascii: u,
				styled: d
			}, { warnings: p, ...m } = t.drawAscii(e, r.text, i, f, { analysis: o }, () => c);
			return {
				...m,
				warnings: p.slice(e.skipped.length)
			};
		}
	};
	return {
		...W(r),
		foldedType: N(r),
		lazy: E
	};
}
function H(e) {
	let r = /* @__PURE__ */ new WeakMap();
	function i(t, n, i, a) {
		let o = M(t, n), s = j(o), c;
		try {
			c = e.analyse(m(n).text, t.s, i, a, T(t.a.prepared.config));
		} catch (e) {
			throw v(e, o.root, s);
		}
		c.prepared.warnings.length > 0 && (c = {
			...c,
			prepared: {
				...c.prepared,
				warnings: c.prepared.warnings.map((e) => _(e, s))
			}
		});
		let l = r.get(t.a);
		return l || r.set(t.a, l = /* @__PURE__ */ new Map()), l.set(n.id, c), c;
	}
	function a(t, i) {
		return r.get(t.a)?.get(i.id) ?? function(e, t, r, i) {
			try {
				return e.detect(m(r).text, i);
			} catch (e) {
				throw e instanceof n && e.code === "UNSUPPORTED_DIAGRAM" ? b(t.root, r, j(t)) : v(e, t.root, j(t));
			}
		}(e, M(t, i), i, t.s);
	}
	let o = (e, t, n, r) => void r.push({
		b: t,
		pos: j(M(e, t)),
		type: n.detected.type
	});
	return {
		prepared: async function(t, n, r) {
			let s = a(t, n);
			if ("prepared" in s) return s;
			let { id: c } = s.detected, l = c === void 0 ? void 0 : await e.load(c);
			return l ? i(t, n, s, l) : o(t, n, s, r);
		},
		loaded: function(n, r, s = []) {
			let c = a(n, r);
			if ("prepared" in c) return c;
			let { id: l } = c.detected;
			if (l === void 0) return o(n, r, c, s);
			let u = e.loaded(l);
			if (!u) throw new t([{
				kind: "diagram",
				name: l
			}]);
			return i(n, r, c, u);
		}
	};
}
var U = (e) => ({
	count: B(e),
	missing: []
});
function W(t) {
	let { prepared: n, loaded: r } = H(t);
	function i(e, t, n, r) {
		if (!r) return;
		let i = M(e, t);
		return z(i, t, r, n.count), {
			...i,
			a: r,
			s: e.s
		};
	}
	async function a(e, r, o) {
		for (let s of P(e.a)) {
			R(M(e, s), s, o);
			let c = i(e, s, r, await n(e, s, r.missing));
			c && (r.resources && await t.resources(c.a, r.resources, c.s, r.fontBudget), await a(c, r, o + 1));
		}
	}
	function o(e, t, n) {
		for (let a of P(e.a)) {
			R(M(e, a), a, n);
			let s = i(e, a, t, r(e, a, t.missing));
			s && o(s, t, n + 1);
		}
	}
	function s(e, t) {
		if (u(e.a.prepared.parse).length !== 0) return ({ prefix: n, warn: i }) => {
			let a = /* @__PURE__ */ new Map();
			for (let o of P(e.a)) {
				let { warnings: s, ...c } = t(o, {
					...M(e, o),
					a: r(e, o),
					s: e.s
				}, f(n, o.id));
				for (let e of s) i(e);
				a.set(o.id, c);
			}
			return a;
		};
	}
	function c(n, r) {
		return s(n, (i, a, o) => {
			let s = c(a, r), l = t.draw(m(i).text, n.s, r, a.a, o, s), { securityLevel: u, linkSchemes: d } = l;
			return {
				diagram: {
					width: l.width,
					height: l.height,
					svg: e(l.svg, {
						securityLevel: u,
						linkSchemes: d
					})
				},
				bind: l.bind,
				warnings: l.warnings
			};
		});
	}
	function l(e, n, r = e.a.sources) {
		return s(e, (i, a, o) => {
			let s = [...r, ...a.a.sources.slice(1)], c = l(a, n, s), u = {
				...i,
				text: m(i).text
			}, { warnings: d, ...f } = t.drawText(u, e.s, n, {
				...a.a,
				sources: s
			}, o, c);
			return {
				diagram: f,
				warnings: d
			};
		});
	}
	function d(e) {
		return (t, n) => {
			if (u(t.a.prepared.parse).length === 0) return;
			let r = U(t);
			return o(t, r, 1), L(t.root, r.missing), e(t, n);
		};
	}
	return {
		prepare: async function(e, t, n) {
			let r = {
				...U(e),
				resources: t,
				fontBudget: n
			};
			await a(e, r, 1), L(e.root, r.missing);
		},
		draw: d(c),
		drawText: d(l)
	};
}
export { V as blockPass };
