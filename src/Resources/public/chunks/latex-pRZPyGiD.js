import { n as e } from "./code-block-CZ3Ae5bk.js";
import t from "./katex-CE72JL_U.js";
import { G as n, Lt as r, V as i, Vt as a, Wt as o, Zt as s, it as c, j as l, mt as u, pt as d, tn as f, tt as p, un as m, yt as h, z as g } from "./lib-DjsgQUR_.js";
import { r as _ } from "./lib-Ru0j9zTH.js";
import { c as v, d as y, r as b, t as ee } from "./lib-D8lPGthu.js";
import { n as x, r as S, t as te } from "./lib-CEI1rq6-.js";
import { n as C, r as ne } from "./dist-Dz4Mfl4v.js";
import { d as w, s as T, u as E, v as D } from "./floating-ui.dom-wV092M-8.js";
// node_modules/.pnpm/mdast-util-math@3.0.0/node_modules/mdast-util-math/lib/index.js
function O() {
	return {
		enter: {
			mathFlow: function(e) {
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
			},
			mathFlowFenceMeta: function() {
				this.buffer();
			},
			mathText: function(e) {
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
		},
		exit: {
			mathFlow: function(e) {
				let t = this.resume().replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), n = this.stack[this.stack.length - 1];
				n.type, this.exit(e), n.value = t;
				let r = n.data.hChildren[0];
				r.type, r.tagName, r.children.push({
					type: "text",
					value: t
				}), this.data.mathFlowInside = void 0;
			},
			mathFlowFence: function() {
				this.data.mathFlowInside || (this.buffer(), this.data.mathFlowInside = !0);
			},
			mathFlowFenceMeta: function() {
				let e = this.resume(), t = this.stack[this.stack.length - 1];
				t.type, t.meta = e;
			},
			mathFlowValue: e,
			mathText: function(e) {
				let t = this.resume(), n = this.stack[this.stack.length - 1];
				n.type, this.exit(e), n.value = t, n.data.hChildren.push({
					type: "text",
					value: t
				});
			},
			mathTextData: e
		}
	};
	function e(e) {
		this.config.enter.data.call(this, e), this.config.exit.data.call(this, e);
	}
}
function k(e) {
	let t = (e || {}).singleDollarTextMath;
	return t ??= !0, n.peek = function() {
		return "$";
	}, {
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
			math: function(e, t, n, r) {
				let i = e.value || "", a = n.createTracker(r), s = "$".repeat(Math.max(o(i, "$") + 1, 2)), c = n.enter("mathFlow"), l = a.move(s);
				if (e.meta) {
					let t = n.enter("mathFlowMeta");
					l += a.move(n.safe(e.meta, {
						after: "\n",
						before: l,
						encode: ["$"],
						...a.current()
					})), t();
				}
				return l += a.move("\n"), i && (l += a.move(i + "\n")), l += a.move(s), c(), l;
			},
			inlineMath: n
		}
	};
	function n(e, n, r) {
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
}
// node_modules/.pnpm/micromark-extension-math@3.1.0/node_modules/micromark-extension-math/lib/math-flow.js
var A = {
	tokenize: function(e, t, n) {
		let r = this, i = r.events[r.events.length - 1], a = i && i[1].type === "linePrefix" ? i[2].sliceSerialize(i[1], !0).length : 0, o = 0;
		return function(t) {
			return e.enter("mathFlow"), e.enter("mathFlowFence"), e.enter("mathFlowFenceSequence"), c(t);
		};
		function c(t) {
			return t === 36 ? (e.consume(t), o++, c) : o < 2 ? n(t) : (e.exit("mathFlowFenceSequence"), s(e, l, "whitespace")(t));
		}
		function l(t) {
			return t === null || f(t) ? d(t) : (e.enter("mathFlowFenceMeta"), e.enter("chunkString", { contentType: "string" }), u(t));
		}
		function u(t) {
			return t === null || f(t) ? (e.exit("chunkString"), e.exit("mathFlowFenceMeta"), d(t)) : t === 36 ? n(t) : (e.consume(t), u);
		}
		function d(n) {
			return e.exit("mathFlowFence"), r.interrupt ? t(n) : e.attempt(j, p, _)(n);
		}
		function p(t) {
			return e.attempt({
				tokenize: v,
				partial: !0
			}, _, m)(t);
		}
		function m(t) {
			return (a ? s(e, h, "linePrefix", a + 1) : h)(t);
		}
		function h(t) {
			return t === null ? _(t) : f(t) ? e.attempt(j, p, _)(t) : (e.enter("mathFlowValue"), g(t));
		}
		function g(t) {
			return t === null || f(t) ? (e.exit("mathFlowValue"), h(t)) : (e.consume(t), g);
		}
		function _(n) {
			return e.exit("mathFlow"), t(n);
		}
		function v(e, t, n) {
			let i = 0;
			return s(e, function(t) {
				return e.enter("mathFlowFence"), e.enter("mathFlowFenceSequence"), a(t);
			}, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
			function a(t) {
				return t === 36 ? (i++, e.consume(t), a) : i < o ? n(t) : (e.exit("mathFlowFenceSequence"), s(e, c, "whitespace")(t));
			}
			function c(r) {
				return r === null || f(r) ? (e.exit("mathFlowFence"), t(r)) : n(r);
			}
		}
	},
	concrete: !0,
	name: "mathFlow"
}, j = {
	tokenize: function(e, t, n) {
		let r = this;
		return function(n) {
			return n === null ? t(n) : (e.enter("lineEnding"), e.consume(n), e.exit("lineEnding"), i);
		};
		function i(e) {
			return r.parser.lazy[r.now().line] ? n(e) : t(e);
		}
	},
	partial: !0
};
// node_modules/.pnpm/micromark-extension-math@3.1.0/node_modules/micromark-extension-math/lib/math-text.js
function re(e) {
	let t = (e || {}).singleDollarTextMath;
	return t ??= !0, {
		tokenize: function(e, n, r) {
			let i = 0, a, o;
			return function(t) {
				return e.enter("mathText"), e.enter("mathTextSequence"), s(t);
			};
			function s(n) {
				return n === 36 ? (e.consume(n), i++, s) : i < 2 && !t ? r(n) : (e.exit("mathTextSequence"), c(n));
			}
			function c(t) {
				return t === null ? r(t) : t === 36 ? (o = e.enter("mathTextSequence"), a = 0, u(t)) : t === 32 ? (e.enter("space"), e.consume(t), e.exit("space"), c) : f(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), c) : (e.enter("mathTextData"), l(t));
			}
			function l(t) {
				return t === null || t === 32 || t === 36 || f(t) ? (e.exit("mathTextData"), c(t)) : (e.consume(t), l);
			}
			function u(t) {
				return t === 36 ? (e.consume(t), a++, u) : a === i ? (e.exit("mathTextSequence"), e.exit("mathText"), n(t)) : (o.type = "mathTextData", l(t));
			}
		},
		resolve: ie,
		previous: ae,
		name: "mathText"
	};
}
function ie(e) {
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
function ae(e) {
	return e !== 36 || this.events[this.events.length - 1][1].type === "characterEscape";
}
// node_modules/.pnpm/remark-math@6.0.0/node_modules/remark-math/lib/index.js
var oe = {};
function se(e) {
	let t = this, n = e || oe, r = t.data(), i = r.micromarkExtensions ||= [], a = r.fromMarkdownExtensions ||= [], o = r.toMarkdownExtensions ||= [];
	i.push(function(e) {
		return {
			flow: { 36: A },
			text: { 36: re(e) }
		};
	}(n)), a.push(O()), o.push(k(n));
}
m([], "FeaturesCtx"), m({}, "CrepeCtx");
function M(e) {
	return e.use("FeaturesCtx");
}
var N = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(N || {}), ce = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n    fill=\"none\"\n  >\n    <path\n      d=\"M9.00012 16.1998L5.50012 12.6998C5.11012 12.3098 4.49012 12.3098 4.10012 12.6998C3.71012 13.0898 3.71012 13.7098 4.10012 14.0998L8.29012 18.2898C8.68012 18.6798 9.31012 18.6798 9.70012 18.2898L20.3001 7.69982C20.6901 7.30982 20.6901 6.68982 20.3001 6.29982C19.9101 5.90982 19.2901 5.90982 18.9001 6.29982L9.00012 16.1998Z\"\n      fill=\"#817567\"\n    />\n  </svg>\n", le = _.extendSchema((e) => (t) => {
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
	let p = l.delete(a, a + 1), m = o.attrs.value;
	return p = p.insertText(m, a), r && r(p.setSelection(h.create(p.doc, d, f + m.length - 1))), !0;
}), R = S("INLINE_LATEX"), z = E({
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
		return () => /* @__PURE__ */ w("div", { class: "container" }, e.innerView.value && /* @__PURE__ */ w("div", { ref: t }), /* @__PURE__ */ w("button", {
			type: "button",
			onPointerdown: n
		}, /* @__PURE__ */ w(te, { icon: e.config.inlineEditConfirm })));
	}
}), B = (e) => {
	throw TypeError(e);
}, V = (e, t, n) => t.has(e) || B("Cannot " + n), H = (e, t, n) => (V(e, t, "read from private field"), n ? n.call(e) : t.get(e)), U = (e, t, n) => t.has(e) ? B("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), W = (e, t, n, r) => (V(e, t, "write to private field"), t.set(e, n), n), G, K, q, J, Y, X, Z, Q, ue = class {
	constructor(e, t, n) {
		this.ctx = e, U(this, G), U(this, K), U(this, q), U(this, J, D(null)), U(this, Y, D(() => {})), U(this, X), U(this, Z, () => {
			H(this, J).value && (H(this, J).value.destroy(), H(this, J).value = null);
		}), U(this, Q, (e) => {
			let t = (() => {
				if (!e.editable) return !1;
				let { selection: t, schema: n } = e.state;
				if (t.empty || !(t instanceof u)) return !1;
				let a = t.node;
				if (a.type.name !== P) return !1;
				let o = t.from, s = n.nodes.paragraph.create(null, n.text(a.attrs.value)), c = new g(H(this, q), { state: d.create({
					doc: s,
					schema: new r({ nodes: {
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
					plugins: [i({
						"Mod-z": ne,
						"Mod-Z": C,
						"Mod-y": C,
						Enter: () => (H(this, Y).value(), !0)
					})]
				}) });
				return H(this, J).value = c, H(this, Y).value = () => {
					let { tr: t } = e.state;
					t.setNodeAttribute(o, "value", c.state.doc.textContent), e.dispatch(t), requestAnimationFrame(() => {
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
		let a = document.createElement("div");
		a.className = "milkdown-latex-inline-edit", W(this, G, a), W(this, X, T(z, {
			config: n,
			innerView: H(this, J),
			updateValue: H(this, Y)
		})), H(this, X).mount(a), W(this, K, new x({
			debounce: 0,
			content: H(this, G),
			shouldShow: H(this, Q),
			offset: 10,
			floatingUIOptions: { placement: "bottom" }
		})), H(this, K).update(t), W(this, q, document.createElement("div"));
	}
};
G = /* @__PURE__ */ new WeakMap(), K = /* @__PURE__ */ new WeakMap(), q = /* @__PURE__ */ new WeakMap(), J = /* @__PURE__ */ new WeakMap(), Y = /* @__PURE__ */ new WeakMap(), X = /* @__PURE__ */ new WeakMap(), Z = /* @__PURE__ */ new WeakMap(), Q = /* @__PURE__ */ new WeakMap();
var de = /\$([^\s$\uFFFC](?:[^$\uFFFC]*[^\s$\uFFFC])?)\$$/, et = b((e) => p(de, I.type(e), { getAttr: (e) => ({ value: e[1] ?? "" }) })), tt = b((e) => c(/^\$\$[\s\n]$/, _.type(e), () => ({ language: "LaTeX" }))), $ = y("remarkMath", () => se);
function nt(e) {
	return a(e, "math", (e, t, n) => {
		let { value: r } = e, i = {
			type: "code",
			lang: "LaTeX",
			value: r,
			position: e.position
		};
		n.children.splice(t, 1, i);
	});
}
var rt = y("remarkMathBlock", () => () => nt);
function it(e, t) {
	let n = typeof t.value == "string" ? t.value : void 0;
	n && a(e, "inlineMath", (e, t, r) => {
		let i = e.position?.start.offset, a = e.position?.end.offset;
		if (i == null || a == null || n[i + 1] === "$") return;
		let o = n.slice(i, a);
		(/^\$\s/.test(o) || /\s\$$/.test(o) || /\d/.test(n[a] ?? "")) && r.children.splice(t, 1, {
			type: "text",
			value: o
		});
	});
}
var at = y("remarkInlineMathGuard", () => () => it);
function ot(e) {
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
var st = (n, r) => {
	n.config(function(e) {
		return (t) => {
			M(t).update((t) => t.includes(e) ? t : [...t, e]);
		};
	}(N.Latex)).config(ot).config((n) => {
		if (!M(n).get().includes(N.CodeMirror)) throw Error("You need to enable CodeMirror to use LaTeX feature");
		n.update(e.key, (e) => ({
			...e,
			renderPreview: (n, i, a) => n.toLowerCase() === "latex" && i.length > 0 ? function(e, n) {
				return t.renderToString(e, {
					...n,
					throwOnError: !1,
					displayMode: !0
				});
			}(i, r?.katexOptions) : (0, e.renderPreview)(n, i, a)
		})), n.set(R.key, { view: (e) => new ue(n, e, {
			inlineEditConfirm: r?.inlineEditConfirm ?? ce,
			...r
		}) });
	}).use($).use(rt).use(at).use(I).use(R).use(et).use(tt).use(le).use(L);
};
export { st as latex };
