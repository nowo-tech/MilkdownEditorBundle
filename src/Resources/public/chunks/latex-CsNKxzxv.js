import { n as e } from "./code-block-B9oP1rYd.js";
import t from "./katex-DYrbUC6w.js";
import { G as n, Gt as r, Ht as i, Qt as a, V as o, fn as s, it as c, j as l, mt as u, nn as d, pt as f, tt as p, yt as m, z as h, zt as g } from "./lib-LPSyW7Ii.js";
import { r as _ } from "./lib-DvW-SoJ_.js";
import { c as v, d as y, r as b, t as ee } from "./lib-VYXQzIIN.js";
import { n as x, r as S, t as te } from "./lib-xRxYqtaf.js";
import { n as C, r as w } from "./dist-VpJdeXgH.js";
import { d as T, s as E, u as D, v as O } from "./floating-ui.dom-0Gnx_Hgk.js";
// node_modules/.pnpm/mdast-util-math@3.0.0/node_modules/mdast-util-math/lib/index.js
function ne() {
	return {
		enter: {
			mathFlow: e,
			mathFlowFenceMeta: t,
			mathText: a
		},
		exit: {
			mathFlow: i,
			mathFlowFence: r,
			mathFlowFenceMeta: n,
			mathFlowValue: s,
			mathText: o,
			mathTextData: s
		}
	};
	function e(e) {
		this.enter({
			type: "math",
			meta: null,
			value: "",
			data: {
				hName: "pre",
				hChildren: [{
					type: "element",
					tagName: "code",
					properties: { className: ["language-math", "math-display"] },
					children: []
				}]
			}
		}, e);
	}
	function t() {
		this.buffer();
	}
	function n() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.type, t.meta = e;
	}
	function r() {
		this.data.mathFlowInside || (this.buffer(), this.data.mathFlowInside = !0);
	}
	function i(e) {
		let t = this.resume().replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), n = this.stack[this.stack.length - 1];
		n.type, this.exit(e), n.value = t;
		let r = n.data.hChildren[0];
		r.type, r.tagName, r.children.push({
			type: "text",
			value: t
		}), this.data.mathFlowInside = void 0;
	}
	function a(e) {
		this.enter({
			type: "inlineMath",
			value: "",
			data: {
				hName: "code",
				hProperties: { className: ["language-math", "math-inline"] },
				hChildren: []
			}
		}, e), this.buffer();
	}
	function o(e) {
		let t = this.resume(), n = this.stack[this.stack.length - 1];
		n.type, this.exit(e), n.value = t, n.data.hChildren.push({
			type: "text",
			value: t
		});
	}
	function s(e) {
		this.config.enter.data.call(this, e), this.config.exit.data.call(this, e);
	}
}
function re(e) {
	let t = (e || {}).singleDollarTextMath;
	return t ??= !0, i.peek = a, {
		unsafe: [
			{
				character: "\r",
				inConstruct: "mathFlowMeta"
			},
			{
				character: "\n",
				inConstruct: "mathFlowMeta"
			},
			{
				character: "$",
				after: t ? void 0 : "\\$",
				inConstruct: "phrasing"
			},
			{
				character: "$",
				inConstruct: "mathFlowMeta"
			},
			{
				atBreak: !0,
				character: "$",
				after: "\\$"
			}
		],
		handlers: {
			math: n,
			inlineMath: i
		}
	};
	function n(e, t, n, i) {
		let a = e.value || "", o = n.createTracker(i), s = "$".repeat(Math.max(r(a, "$") + 1, 2)), c = n.enter("mathFlow"), l = o.move(s);
		if (e.meta) {
			let t = n.enter("mathFlowMeta");
			l += o.move(n.safe(e.meta, {
				after: "\n",
				before: l,
				encode: ["$"],
				...o.current()
			})), t();
		}
		return l += o.move("\n"), a && (l += o.move(a + "\n")), l += o.move(s), c(), l;
	}
	function i(e, n, r) {
		let i = e.value || "", a = 1;
		for (t || a++; RegExp("(^|[^$])" + "\\$".repeat(a) + "([^$]|$)").test(i);) a++;
		let o = "$".repeat(a);
		/[^ \r\n]/.test(i) && (/^[ \r\n]/.test(i) && /[ \r\n]$/.test(i) || /^\$|\$$/.test(i)) && (i = " " + i + " ");
		let s = -1;
		for (; ++s < r.unsafe.length;) {
			let e = r.unsafe[s];
			if (!e.atBreak) continue;
			let t = r.compilePattern(e), n;
			for (; n = t.exec(i);) {
				let e = n.index;
				i.codePointAt(e) === 10 && i.codePointAt(e - 1) === 13 && e--, i = i.slice(0, e) + " " + i.slice(n.index + 1);
			}
		}
		return o + i + o;
	}
	function a() {
		return "$";
	}
}
// node_modules/.pnpm/micromark-extension-math@3.1.0/node_modules/micromark-extension-math/lib/math-flow.js
var ie = {
	tokenize: ae,
	concrete: !0,
	name: "mathFlow"
}, k = {
	tokenize: oe,
	partial: !0
};
function ae(e, t, n) {
	let r = this, i = r.events[r.events.length - 1], o = i && i[1].type === "linePrefix" ? i[2].sliceSerialize(i[1], !0).length : 0, s = 0;
	return c;
	function c(t) {
		return e.enter("mathFlow"), e.enter("mathFlowFence"), e.enter("mathFlowFenceSequence"), l(t);
	}
	function l(t) {
		return t === 36 ? (e.consume(t), s++, l) : s < 2 ? n(t) : (e.exit("mathFlowFenceSequence"), a(e, u, "whitespace")(t));
	}
	function u(t) {
		return t === null || d(t) ? p(t) : (e.enter("mathFlowFenceMeta"), e.enter("chunkString", { contentType: "string" }), f(t));
	}
	function f(t) {
		return t === null || d(t) ? (e.exit("chunkString"), e.exit("mathFlowFenceMeta"), p(t)) : t === 36 ? n(t) : (e.consume(t), f);
	}
	function p(n) {
		return e.exit("mathFlowFence"), r.interrupt ? t(n) : e.attempt(k, m, v)(n);
	}
	function m(t) {
		return e.attempt({
			tokenize: y,
			partial: !0
		}, v, h)(t);
	}
	function h(t) {
		return (o ? a(e, g, "linePrefix", o + 1) : g)(t);
	}
	function g(t) {
		return t === null ? v(t) : d(t) ? e.attempt(k, m, v)(t) : (e.enter("mathFlowValue"), _(t));
	}
	function _(t) {
		return t === null || d(t) ? (e.exit("mathFlowValue"), g(t)) : (e.consume(t), _);
	}
	function v(n) {
		return e.exit("mathFlow"), t(n);
	}
	function y(e, t, n) {
		let i = 0;
		return a(e, o, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
		function o(t) {
			return e.enter("mathFlowFence"), e.enter("mathFlowFenceSequence"), c(t);
		}
		function c(t) {
			return t === 36 ? (i++, e.consume(t), c) : i < s ? n(t) : (e.exit("mathFlowFenceSequence"), a(e, l, "whitespace")(t));
		}
		function l(r) {
			return r === null || d(r) ? (e.exit("mathFlowFence"), t(r)) : n(r);
		}
	}
}
function oe(e, t, n) {
	let r = this;
	return i;
	function i(n) {
		return n === null ? t(n) : (e.enter("lineEnding"), e.consume(n), e.exit("lineEnding"), a);
	}
	function a(e) {
		return r.parser.lazy[r.now().line] ? n(e) : t(e);
	}
}
// node_modules/.pnpm/micromark-extension-math@3.1.0/node_modules/micromark-extension-math/lib/math-text.js
function se(e) {
	let t = (e || {}).singleDollarTextMath;
	return t ??= !0, {
		tokenize: n,
		resolve: ce,
		previous: le,
		name: "mathText"
	};
	function n(e, n, r) {
		let i = 0, a, o;
		return s;
		function s(t) {
			return e.enter("mathText"), e.enter("mathTextSequence"), c(t);
		}
		function c(n) {
			return n === 36 ? (e.consume(n), i++, c) : i < 2 && !t ? r(n) : (e.exit("mathTextSequence"), l(n));
		}
		function l(t) {
			return t === null ? r(t) : t === 36 ? (o = e.enter("mathTextSequence"), a = 0, f(t)) : t === 32 ? (e.enter("space"), e.consume(t), e.exit("space"), l) : d(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), l) : (e.enter("mathTextData"), u(t));
		}
		function u(t) {
			return t === null || t === 32 || t === 36 || d(t) ? (e.exit("mathTextData"), l(t)) : (e.consume(t), u);
		}
		function f(t) {
			return t === 36 ? (e.consume(t), a++, f) : a === i ? (e.exit("mathTextSequence"), e.exit("mathText"), n(t)) : (o.type = "mathTextData", u(t));
		}
	}
}
function ce(e) {
	let t = e.length - 4, n = 3, r, i;
	if ((e[n][1].type === "lineEnding" || e[n][1].type === "space") && (e[t][1].type === "lineEnding" || e[t][1].type === "space")) {
		for (r = n; ++r < t;) if (e[r][1].type === "mathTextData") {
			e[t][1].type = "mathTextPadding", e[n][1].type = "mathTextPadding", n += 2, t -= 2;
			break;
		}
	}
	for (r = n - 1, t++; ++r <= t;) i === void 0 ? r !== t && e[r][1].type !== "lineEnding" && (i = r) : (r === t || e[r][1].type === "lineEnding") && (e[i][1].type = "mathTextData", r !== i + 2 && (e[i][1].end = e[r - 1][1].end, e.splice(i + 2, r - i - 2), t -= r - i - 2, r = i + 2), i = void 0);
	return e;
}
function le(e) {
	return e !== 36 || this.events[this.events.length - 1][1].type === "characterEscape";
}
// node_modules/.pnpm/micromark-extension-math@3.1.0/node_modules/micromark-extension-math/lib/syntax.js
function ue(e) {
	return {
		flow: { 36: ie },
		text: { 36: se(e) }
	};
}
// node_modules/.pnpm/remark-math@6.0.0/node_modules/remark-math/lib/index.js
var de = {};
function fe(e) {
	let t = this, n = e || de, r = t.data(), i = r.micromarkExtensions ||= [], a = r.fromMarkdownExtensions ||= [], o = r.toMarkdownExtensions ||= [];
	i.push(ue(n)), a.push(ne()), o.push(re(n));
}
s([], "FeaturesCtx"), s({}, "CrepeCtx");
function A(e) {
	return e.use("FeaturesCtx");
}
function pe(e) {
	return (t) => {
		A(t).update((t) => t.includes(e) ? t : [...t, e]);
	};
}
var j = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(j || {}), M = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n    fill=\"none\"\n  >\n    <path\n      d=\"M9.00012 16.1998L5.50012 12.6998C5.11012 12.3098 4.49012 12.3098 4.10012 12.6998C3.71012 13.0898 3.71012 13.7098 4.10012 14.0998L8.29012 18.2898C8.68012 18.6798 9.31012 18.6798 9.70012 18.2898L20.3001 7.69982C20.6901 7.30982 20.6901 6.68982 20.3001 6.29982C19.9101 5.90982 19.2901 5.90982 18.9001 6.29982L9.00012 16.1998Z\"\n      fill=\"#817567\"\n    />\n  </svg>\n", N = _.extendSchema((e) => (t) => {
	let n = e(t);
	return {
		...n,
		toMarkdown: {
			match: n.toMarkdown.match,
			runner: (e, t) => {
				if ((t.attrs.language ?? "").toLowerCase() === "latex") e.addNode("math", void 0, t.content.firstChild?.text || "");
				else return n.toMarkdown.runner(e, t);
			}
		}
	};
}), P = "math_inline";
function F(e) {
	let t = e.trimStart(), n = t.trimEnd(), r = 0;
	for (; n[n.length - 1 - r] === "\\";) r++;
	return r % 2 ? t.slice(0, n.length + 1) : n;
}
var I = v(P, () => ({
	group: "inline",
	inline: !0,
	draggable: !0,
	atom: !0,
	attrs: { value: { default: "" } },
	parseDOM: [{
		tag: `span[data-type="${P}"]`,
		getAttrs: (e) => ({ value: e.dataset.value ?? "" })
	}],
	toDOM: (e) => {
		let n = e.attrs.value, r = document.createElement("span");
		return r.dataset.type = P, r.dataset.value = n, t.render(n, r, { throwOnError: !1 }), r;
	},
	parseMarkdown: {
		match: (e) => e.type === "inlineMath",
		runner: (e, t, n) => {
			e.addNode(n, { value: t.value });
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === P,
		runner: (e, t) => {
			let n = F(String(t.attrs.value ?? ""));
			n && e.addNode("inlineMath", void 0, n);
		}
	}
})), L = ee("ToggleLatex", (e) => () => (t, r) => {
	let { hasNode: i, pos: a, target: o } = n(t, I.type(e)), { selection: s, doc: c, tr: l } = t;
	if (!i) {
		let t = c.textBetween(s.from, s.to), n = l.replaceSelectionWith(I.type(e).create({ value: t }));
		return r && r(n.setSelection(u.create(n.doc, s.from))), !0;
	}
	let { from: d, to: f } = s;
	if (!o || a < 0) return !1;
	let p = l.delete(a, a + 1), h = o.attrs.value;
	return p = p.insertText(h, a), r && r(p.setSelection(m.create(p.doc, d, f + h.length - 1))), !0;
}), R = S("INLINE_LATEX"), z = D({
	props: {
		config: {
			type: Object,
			required: !0
		},
		innerView: {
			type: Object,
			required: !0
		},
		updateValue: {
			type: Object,
			required: !0
		}
	},
	setup(e) {
		let t = (t) => {
			if (t && t instanceof HTMLElement) {
				for (; t.firstChild;) t.removeChild(t.firstChild);
				e.innerView.value && t.appendChild(e.innerView.value.dom);
			}
		}, n = (t) => {
			t.preventDefault(), e.updateValue.value();
		};
		return () => /* @__PURE__ */ T("div", { class: "container" }, e.innerView.value && /* @__PURE__ */ T("div", { ref: t }), /* @__PURE__ */ T("button", {
			type: "button",
			onPointerdown: n
		}, /* @__PURE__ */ T(te, { icon: e.config.inlineEditConfirm })));
	}
}), B = (e) => {
	throw TypeError(e);
}, V = (e, t, n) => t.has(e) || B("Cannot " + n), H = (e, t, n) => (V(e, t, "read from private field"), n ? n.call(e) : t.get(e)), U = (e, t, n) => t.has(e) ? B("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), W = (e, t, n, r) => (V(e, t, "write to private field"), t.set(e, n), n), G, K, q, J, Y, X, Z, Q, me = class {
	constructor(e, t, n) {
		this.ctx = e, U(this, G), U(this, K), U(this, q), U(this, J, O(null)), U(this, Y, O(() => {})), U(this, X), U(this, Z, () => {
			H(this, J).value && (H(this, J).value.destroy(), H(this, J).value = null);
		}), U(this, Q, (e) => {
			let t = (() => {
				if (!e.editable) return !1;
				let { selection: t, schema: n } = e.state;
				if (t.empty || !(t instanceof u)) return !1;
				let r = t.node;
				if (r.type.name !== P) return !1;
				let i = t.from, a = n.nodes.paragraph.create(null, n.text(r.attrs.value)), s = new h(H(this, q), { state: f.create({
					doc: a,
					schema: new g({ nodes: {
						doc: { content: "block+" },
						paragraph: {
							content: "inline*",
							group: "block",
							parseDOM: [{ tag: "p" }],
							toDOM() {
								return ["p", 0];
							}
						},
						text: { group: "inline" }
					} }),
					plugins: [o({
						"Mod-z": w,
						"Mod-Z": C,
						"Mod-y": C,
						Enter: () => (H(this, Y).value(), !0)
					})]
				}) });
				return H(this, J).value = s, H(this, Y).value = () => {
					let { tr: t } = e.state;
					t.setNodeAttribute(i, "value", s.state.doc.textContent), e.dispatch(t), requestAnimationFrame(() => {
						e.focus();
					});
				}, !0;
			})();
			return t || H(this, Z).call(this), t;
		}), this.update = (e, t) => {
			H(this, K).update(e, t);
		}, this.destroy = () => {
			H(this, X).unmount(), H(this, K).destroy(), H(this, G).remove();
		};
		let r = document.createElement("div");
		r.className = "milkdown-latex-inline-edit", W(this, G, r), W(this, X, E(z, {
			config: n,
			innerView: H(this, J),
			updateValue: H(this, Y)
		})), H(this, X).mount(r), W(this, K, new x({
			debounce: 0,
			content: H(this, G),
			shouldShow: H(this, Q),
			offset: 10,
			floatingUIOptions: { placement: "bottom" }
		})), H(this, K).update(t), W(this, q, document.createElement("div"));
	}
};
G = /* @__PURE__ */ new WeakMap(), K = /* @__PURE__ */ new WeakMap(), q = /* @__PURE__ */ new WeakMap(), J = /* @__PURE__ */ new WeakMap(), Y = /* @__PURE__ */ new WeakMap(), X = /* @__PURE__ */ new WeakMap(), Z = /* @__PURE__ */ new WeakMap(), Q = /* @__PURE__ */ new WeakMap();
var he = /\$([^\s$\uFFFC](?:[^$\uFFFC]*[^\s$\uFFFC])?)\$$/, ge = b((e) => p(he, I.type(e), { getAttr: (e) => ({ value: e[1] ?? "" }) })), $ = b((e) => c(/^\$\$[\s\n]$/, _.type(e), () => ({ language: "LaTeX" }))), _e = y("remarkMath", () => fe);
function ve(e) {
	return i(e, "math", (e, t, n) => {
		let { value: r } = e, i = {
			type: "code",
			lang: "LaTeX",
			value: r,
			position: e.position
		};
		n.children.splice(t, 1, i);
	});
}
var ye = y("remarkMathBlock", () => () => ve);
function be(e, t) {
	let n = typeof t.value == "string" ? t.value : void 0;
	n && i(e, "inlineMath", (e, t, r) => {
		let i = e.position?.start.offset, a = e.position?.end.offset;
		if (i == null || a == null || n[i + 1] === "$") return;
		let o = n.slice(i, a);
		(/^\$\s/.test(o) || /\s\$$/.test(o) || /\d/.test(n[a] ?? "")) && r.children.splice(t, 1, {
			type: "text",
			value: o
		});
	});
}
var xe = y("remarkInlineMathGuard", () => () => be);
function Se(e) {
	e.update(l, (e) => {
		let t = e.handlers?.text;
		return {
			...e,
			handlers: {
				...e.handlers,
				text: (e, n, r, i) => {
					let a = t ? t(e, n, r, i) : r.safe(e.value, i);
					if (!/^\d/.test(a)) return a;
					let o = n?.children ?? [];
					return o[o.indexOf(e) - 1]?.type === "inlineMath" ? `&#x${a.charCodeAt(0).toString(16)};` + a.slice(1) : a;
				}
			}
		};
	});
}
var Ce = (t, n) => {
	t.config(pe(j.Latex)).config(Se).config((t) => {
		if (!A(t).get().includes(j.CodeMirror)) throw Error("You need to enable CodeMirror to use LaTeX feature");
		t.update(e.key, (e) => ({
			...e,
			renderPreview: (t, r, i) => t.toLowerCase() === "latex" && r.length > 0 ? we(r, n?.katexOptions) : (0, e.renderPreview)(t, r, i)
		})), t.set(R.key, { view: (e) => new me(t, e, {
			inlineEditConfirm: n?.inlineEditConfirm ?? M,
			...n
		}) });
	}).use(_e).use(ye).use(xe).use(I).use(R).use(ge).use($).use(N).use(L);
};
function we(e, n) {
	return t.renderToString(e, {
		...n,
		throwOnError: !1,
		displayMode: !0
	});
}
export { Ce as latex };
