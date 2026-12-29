import { n as e } from "./code-block-BfUmspxu.js";
import t from "./katex-CE72JL_U.js";
import { n, r, t as i } from "./lib-B2YFMmF1.js";
import { B as a, Gt as o, H as s, Jt as c, K as l, M as u, Zt as d, _t as f, at as p, cn as m, gt as h, ht as g, in as _, nt as v, rt as ee, vn as y, xt as te } from "./lib-DngqToqI.js";
import { R as ne, i as re, z as ie } from "./lib-Dp5axpaV.js";
import { d as b, s as ae, u as oe, y as x } from "./floating-ui.dom-LR9qAojy.js";
import { c as se, d as S, r as ce, t as le } from "./lib-A6rTC8Zi.js";
// node_modules/.pnpm/mdast-util-math@3.0.0/node_modules/mdast-util-math/lib/index.js
function ue() {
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
function de(e) {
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
				let i = e.value || "", a = n.createTracker(r), o = "$".repeat(Math.max(d(i, "$") + 1, 2)), s = n.enter("mathFlow"), c = a.move(o);
				if (e.meta) {
					let t = n.enter("mathFlowMeta");
					c += a.move(n.safe(e.meta, {
						after: "\n",
						before: c,
						encode: ["$"],
						...a.current()
					})), t();
				}
				return c += a.move("\n"), i && (c += a.move(i + "\n")), c += a.move(o), s(), c;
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
var et = {
	tokenize: function(e, t, n) {
		let r = this, i = r.events[r.events.length - 1], a = i && i[1].type === "linePrefix" ? i[2].sliceSerialize(i[1], !0).length : 0, o = 0;
		return function(t) {
			return e.enter("mathFlow"), e.enter("mathFlowFence"), e.enter("mathFlowFenceSequence"), s(t);
		};
		function s(t) {
			return t === 36 ? (e.consume(t), o++, s) : o < 2 ? n(t) : (e.exit("mathFlowFenceSequence"), _(e, c, "whitespace")(t));
		}
		function c(t) {
			return t === null || m(t) ? u(t) : (e.enter("mathFlowFenceMeta"), e.enter("chunkString", { contentType: "string" }), l(t));
		}
		function l(t) {
			return t === null || m(t) ? (e.exit("chunkString"), e.exit("mathFlowFenceMeta"), u(t)) : t === 36 ? n(t) : (e.consume(t), l);
		}
		function u(n) {
			return e.exit("mathFlowFence"), r.interrupt ? t(n) : e.attempt(tt, d, g)(n);
		}
		function d(t) {
			return e.attempt({
				tokenize: v,
				partial: !0
			}, g, f)(t);
		}
		function f(t) {
			return (a ? _(e, p, "linePrefix", a + 1) : p)(t);
		}
		function p(t) {
			return t === null ? g(t) : m(t) ? e.attempt(tt, d, g)(t) : (e.enter("mathFlowValue"), h(t));
		}
		function h(t) {
			return t === null || m(t) ? (e.exit("mathFlowValue"), p(t)) : (e.consume(t), h);
		}
		function g(n) {
			return e.exit("mathFlow"), t(n);
		}
		function v(e, t, n) {
			let i = 0;
			return _(e, function(t) {
				return e.enter("mathFlowFence"), e.enter("mathFlowFenceSequence"), a(t);
			}, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
			function a(t) {
				return t === 36 ? (i++, e.consume(t), a) : i < o ? n(t) : (e.exit("mathFlowFenceSequence"), _(e, s, "whitespace")(t));
			}
			function s(r) {
				return r === null || m(r) ? (e.exit("mathFlowFence"), t(r)) : n(r);
			}
		}
	},
	concrete: !0,
	name: "mathFlow"
}, tt = {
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
function nt(e) {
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
				return t === null ? r(t) : t === 36 ? (o = e.enter("mathTextSequence"), a = 0, u(t)) : t === 32 ? (e.enter("space"), e.consume(t), e.exit("space"), c) : m(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), c) : (e.enter("mathTextData"), l(t));
			}
			function l(t) {
				return t === null || t === 32 || t === 36 || m(t) ? (e.exit("mathTextData"), c(t)) : (e.consume(t), l);
			}
			function u(t) {
				return t === 36 ? (e.consume(t), a++, u) : a === i ? (e.exit("mathTextSequence"), e.exit("mathText"), n(t)) : (o.type = "mathTextData", l(t));
			}
		},
		resolve: rt,
		previous: it,
		name: "mathText"
	};
}
function rt(e) {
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
function it(e) {
	return e !== 36 || this.events[this.events.length - 1][1].type === "characterEscape";
}
// node_modules/.pnpm/remark-math@6.0.0/node_modules/remark-math/lib/index.js
var at = {};
function ot(e) {
	let t = this, n = e || at, r = t.data(), i = r.micromarkExtensions ||= [], a = r.fromMarkdownExtensions ||= [], o = r.toMarkdownExtensions ||= [];
	i.push(function(e) {
		return {
			flow: { 36: et },
			text: { 36: nt(e) }
		};
	}(n)), a.push(ue()), o.push(de(n));
}
// node_modules/.pnpm/@milkdown+crepe@7.27.0_@types+mdast@4.0.4_micromark-util-types@2.0.3_micromark@4.0.3_pr_72e05fcc71bd39a1c6070a3d0ff17e0c/node_modules/@milkdown/crepe/lib/esm/feature/latex/index.js
var st = oe({
	props: {
		confirmIcon: {
			type: String,
			required: !0
		},
		confirmLabel: {
			type: String,
			required: !1
		},
		invalidText: {
			type: String,
			required: !1
		},
		innerView: {
			type: Object,
			required: !0
		},
		updateValue: {
			type: Object,
			required: !0
		},
		invalid: {
			type: Object,
			required: !0
		}
	},
	setup(e) {
		let t = (t) => {
			if (!t || !(t instanceof HTMLElement)) return;
			let n = e.innerView.value?.dom;
			if (!(n && t.childNodes.length === 1 && t.firstChild === n)) {
				for (; t.firstChild;) t.removeChild(t.firstChild);
				e.innerView.value && t.appendChild(e.innerView.value.dom);
			}
		}, n = (t) => {
			t.preventDefault(), e.updateValue.value();
		};
		return () => {
			let r = e.innerView.value && /* @__PURE__ */ b("div", { ref: t }), a = /* @__PURE__ */ b("button", {
				type: "button",
				"aria-label": e.confirmLabel,
				title: e.confirmLabel,
				onPointerdown: n
			}, /* @__PURE__ */ b(i, { icon: e.confirmIcon }));
			return e.invalidText == null ? /* @__PURE__ */ b("div", { class: "container" }, r, a) : /* @__PURE__ */ b("div", { class: "container" }, r, a, /* @__PURE__ */ b("div", {
				class: "invalid-message",
				role: "alert"
			}, e.invalid.value ? e.invalidText : ""));
		};
	}
}), ct = (e) => {
	throw TypeError(e);
}, lt = (e, t, n) => t.has(e) || ct("Cannot " + n), C = (e, t, n) => (lt(e, t, "read from private field"), n ? n.call(e) : t.get(e)), w = (e, t, n) => t.has(e) ? ct("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), T = (e, t, n, r) => (lt(e, t, "write to private field"), t.set(e, n), n), E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, ut = new o({ nodes: {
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
} }), dt = class {
	constructor(e, t) {
		w(this, E), w(this, D), w(this, O), w(this, k, x(null)), w(this, A, x(() => {})), w(this, j, x(!1)), w(this, M), w(this, N), w(this, P), w(this, F, null), w(this, I, null), w(this, L), w(this, R, () => {
			let e = C(this, N), t = ae(st, {
				confirmIcon: e.confirmIcon,
				confirmLabel: C(this, P).confirmLabel,
				invalidText: e.validate ? C(this, P).invalidText ?? "" : void 0,
				innerView: C(this, k),
				updateValue: C(this, A),
				invalid: C(this, j)
			});
			return t.mount(C(this, E)), t;
		}), this.setTexts = (e) => {
			var t;
			T(this, P, {
				...C(this, P),
				...e
			});
			let n = C(this, k).value?.hasFocus() ?? !1;
			C(this, M).unmount(), T(this, M, C(this, R).call(this)), n && ((t = C(this, k).value) == null || t.focus());
		}, w(this, z, () => {
			C(this, B).call(this, !1), T(this, F, null), C(this, k).value && (C(this, k).value.destroy(), C(this, k).value = null);
		}), w(this, B, (e) => {
			if (C(this, j).value === e) return;
			C(this, j).value = e, e ? C(this, E).dataset.invalid = "true" : delete C(this, E).dataset.invalid;
			let t = C(this, k).value;
			t && !t.isDestroyed && t.updateState(t.state);
		}), w(this, V, (e) => {
			let { selection: t } = e.state;
			if (!(t instanceof h)) return null;
			let { node: n, from: r } = t;
			return n.type.name === C(this, N).nodeType ? {
				node: n,
				pos: r
			} : null;
		}), w(this, H, (e, t, n) => t != null && (e === t || n && e.attrs.value === t.attrs.value)), w(this, U, (e, t, n = !1) => {
			var r;
			if (!e.editable) return !1;
			let i = C(this, V).call(this, e);
			if (!i) return T(this, I, null), !1;
			let { node: o } = i, c = !!t && !t.doc.eq(e.state.doc);
			if (!n && C(this, H).call(this, o, C(this, I), c)) return T(this, I, o), !1;
			if (T(this, I, null), C(this, k).value && C(this, H).call(this, o, C(this, F), c)) return T(this, F, o), !0;
			let { validate: l, skipUnchanged: u, closeOnEscape: d } = C(this, N), p = o.attrs.value, m = ut.node("paragraph", null, p ? ut.text(p) : []), h = new f({ view: () => ({ update: (e, t) => {
				e.state.doc.eq(t.doc) || C(this, B).call(this, !1);
			} }) });
			C(this, B).call(this, !1), (r = C(this, k).value) == null || r.destroy();
			let _ = new a(C(this, O), {
				state: g.create({
					doc: m,
					plugins: [s({
						"Mod-z": ie,
						"Mod-Z": ne,
						"Mod-y": ne,
						Enter: () => (C(this, A).value(), !0),
						...d ? { Escape: () => (this.close(e), !0) } : null
					}), ...l ? [h] : []]
				}),
				...l ? { attributes: () => C(this, j).value ? { "aria-invalid": "true" } : {} } : null
			});
			return C(this, k).value = _, T(this, F, o), C(this, A).value = () => {
				if (!e.editable) return;
				let t = C(this, V).call(this, e);
				if (!t || !C(this, H).call(this, t.node, C(this, F), !0)) return;
				let n = _.state.doc.textContent;
				if (l && !l(n)) C(this, B).call(this, !0);
				else {
					if (!(u && t.node.attrs.value === n)) {
						let { tr: r } = e.state;
						r.setNodeAttribute(t.pos, "value", n), e.dispatch(r);
					}
					requestAnimationFrame(() => {
						e.focus();
					});
				}
			}, !0;
		}), w(this, W, (e, t) => {
			let n = C(this, U).call(this, e, t);
			return n || C(this, z).call(this), n;
		}), this.reopen = (e) => {
			if (!C(this, U).call(this, e, void 0, !0)) return !1;
			let { from: t, to: n } = e.state.selection;
			return C(this, D).show({ getBoundingClientRect: () => ee(e, t, n) }, e), !0;
		}, this.close = (e) => {
			T(this, I, C(this, V).call(this, e)?.node ?? null), C(this, D).hide(), C(this, z).call(this), e.focus();
		}, this.update = (e, t) => {
			let { editable: n } = e;
			if (n !== C(this, L)) {
				if (T(this, L, n), !n) {
					C(this, D).hide(), C(this, z).call(this);
					return;
				}
				if (!this.isOpen && C(this, U).call(this, e)) {
					let { from: t, to: n } = e.state.selection;
					C(this, D).show({ getBoundingClientRect: () => ee(e, t, n) }, e);
					return;
				}
			}
			C(this, D).update(e, t);
		}, this.destroy = () => {
			C(this, z).call(this), C(this, M).unmount(), C(this, D).destroy(), C(this, E).remove();
		}, T(this, N, t), T(this, L, e.editable);
		let r = document.createElement("div");
		r.className = t.className, T(this, E, r), T(this, P, {
			confirmLabel: t.confirmLabel,
			invalidText: t.invalidText
		}), T(this, M, C(this, R).call(this)), T(this, D, new n({
			debounce: 0,
			content: C(this, E),
			shouldShow: C(this, W),
			offset: 10,
			floatingUIOptions: { placement: "bottom" }
		})), C(this, D).update(e), T(this, O, document.createElement("div"));
	}
	get isOpen() {
		return C(this, E).dataset.show === "true";
	}
};
E = /* @__PURE__ */ new WeakMap(), D = /* @__PURE__ */ new WeakMap(), O = /* @__PURE__ */ new WeakMap(), k = /* @__PURE__ */ new WeakMap(), A = /* @__PURE__ */ new WeakMap(), j = /* @__PURE__ */ new WeakMap(), M = /* @__PURE__ */ new WeakMap(), N = /* @__PURE__ */ new WeakMap(), P = /* @__PURE__ */ new WeakMap(), F = /* @__PURE__ */ new WeakMap(), I = /* @__PURE__ */ new WeakMap(), L = /* @__PURE__ */ new WeakMap(), R = /* @__PURE__ */ new WeakMap(), z = /* @__PURE__ */ new WeakMap(), B = /* @__PURE__ */ new WeakMap(), V = /* @__PURE__ */ new WeakMap(), H = /* @__PURE__ */ new WeakMap(), U = /* @__PURE__ */ new WeakMap(), W = /* @__PURE__ */ new WeakMap(), y([], "FeaturesCtx"), y(!0, "CrepeTabIndentCtx"), y({}, "CrepeCtx");
function en(e) {
	return e.use("FeaturesCtx");
}
function tn(e) {
	return e.get("CrepeLocaleCtx");
}
function nn(e, t) {
	return e.use("CrepeLocaleCtx").on((n) => {
		if (tn(e) === n) try {
			t(n);
		} catch (e) {
			console.error(e);
		}
	});
}
var G = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e.Mdx = "mdx", e.Frontmatter = "frontmatter", e))(G || {}), rn = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n    fill=\"none\"\n  >\n    <path\n      d=\"M9.00012 16.1998L5.50012 12.6998C5.11012 12.3098 4.49012 12.3098 4.10012 12.6998C3.71012 13.0898 3.71012 13.7098 4.10012 14.0998L8.29012 18.2898C8.68012 18.6798 9.31012 18.6798 9.70012 18.2898L20.3001 7.69982C20.6901 7.30982 20.6901 6.68982 20.3001 6.29982C19.9101 5.90982 19.2901 5.90982 18.9001 6.29982L9.00012 16.1998Z\"\n      fill=\"#817567\"\n    />\n  </svg>\n";
function K(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/crepe",
		...t
	} }), e;
}
var q = re.extendSchema((e) => (t) => {
	let n = e(t);
	return {
		...n,
		toMarkdown: {
			match: n.toMarkdown.match,
			runner: (e, t) => {
				if ((t.attrs.language ?? "").toLowerCase() === "latex" && !t.attrs.meta) e.addNode("math", void 0, t.content.firstChild?.text || "");
				else return n.toMarkdown.runner(e, t);
			}
		}
	};
});
K(q.node, {
	displayName: "NodeSchema<blockLatex>",
	group: "Latex"
}), K(q.ctx, {
	displayName: "NodeSchemaCtx<blockLatex>",
	group: "Latex"
});
var J = "math_inline";
function an(e) {
	let t = e.trimStart(), n = t.trimEnd(), r = 0;
	for (; n[n.length - 1 - r] === "\\";) r++;
	return r % 2 ? t.slice(0, n.length + 1) : n;
}
var Y = se(J, () => ({
	group: "inline",
	inline: !0,
	draggable: !0,
	atom: !0,
	attrs: { value: { default: "" } },
	parseDOM: [{
		tag: `span[data-type="${J}"]`,
		getAttrs: (e) => ({ value: e.dataset.value ?? "" })
	}],
	toDOM: (e) => {
		let n = e.attrs.value, r = document.createElement("span");
		return r.dataset.type = J, r.dataset.value = n, t.render(n, r, { throwOnError: !1 }), r;
	},
	parseMarkdown: {
		match: (e) => e.type === "inlineMath",
		runner: (e, t, n) => {
			e.addNode(n, { value: t.value });
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === J,
		runner: (e, t) => {
			let n = an(String(t.attrs.value ?? ""));
			n && e.addNode("inlineMath", void 0, n);
		}
	}
}));
K(Y.node, {
	displayName: "NodeSchema<mathInline>",
	group: "Latex"
}), K(Y.ctx, {
	displayName: "NodeSchemaCtx<mathInline>",
	group: "Latex"
});
var on = le("ToggleLatex", (e) => () => (t, n) => {
	let { hasNode: r, pos: i, target: a } = l(t, Y.type(e)), { selection: o, doc: s, tr: c } = t;
	if (!r) {
		let t = s.textBetween(o.from, o.to), r = c.replaceSelectionWith(Y.type(e).create({ value: t }));
		return n && n(r.setSelection(h.create(r.doc, o.from))), !0;
	}
	let { from: u, to: d } = o;
	if (!a || i < 0) return !1;
	let f = c.delete(i, i + 1), p = a.attrs.value;
	return f = f.insertText(p, i), n && n(f.setSelection(te.create(f.doc, u, d + p.length - 1))), !0;
});
K(on, {
	displayName: "Command<toggleLatexCommand>",
	group: "Latex"
});
var X = r("INLINE_LATEX");
K(X[0], {
	displayName: "Ctx<inlineLatexTooltipSpec>",
	group: "Latex"
}), K(X[1], {
	displayName: "Prose<inlineLatexTooltip>",
	group: "Latex"
});
var sn = /\$([^\s$\uFFFC](?:[^$\uFFFC]*[^\s$\uFFFC])?)\$$/, cn = ce((e) => v(sn, Y.type(e), { getAttr: (e) => ({ value: e[1] ?? "" }) })), ln = ce((e) => p(/^\$\$[\s\n]$/, re.type(e), () => ({ language: "LaTeX" })));
K(cn, {
	displayName: "InputRule<mathInlineInputRule>",
	group: "Latex"
}), K(ln, {
	displayName: "InputRule<mathBlockInputRule>",
	group: "Latex"
});
var Z = S("remarkMath", () => ot);
K(Z.plugin, {
	displayName: "Remark<remarkMath>",
	group: "Latex"
}), K(Z.options, {
	displayName: "RemarkConfig<remarkMath>",
	group: "Latex"
});
function un(e) {
	return c(e, "math", (e, t, n) => {
		let { value: r } = e, i = {
			type: "code",
			lang: "LaTeX",
			value: r,
			position: e.position
		};
		n.children.splice(t, 1, i);
	});
}
var Q = S("remarkMathBlock", () => () => un);
K(Q.plugin, {
	displayName: "Remark<remarkMathBlock>",
	group: "Latex"
}), K(Q.options, {
	displayName: "RemarkConfig<remarkMathBlock>",
	group: "Latex"
});
function dn(e, t) {
	let n = typeof t.value == "string" ? t.value : void 0;
	n && c(e, "inlineMath", (e, t, r) => {
		let i = e.position?.start.offset, a = e.position?.end.offset;
		if (i == null || a == null || n[i + 1] === "$") return;
		let o = n.slice(i, a);
		(/^\$\s/.test(o) || /\s\$$/.test(o) || /\d/.test(n[a] ?? "")) && r.children.splice(t, 1, {
			type: "text",
			value: o
		});
	});
}
var $ = S("remarkInlineMathGuard", () => () => dn);
K($.plugin, {
	displayName: "Remark<remarkInlineMathGuard>",
	group: "Latex"
}), K($.options, {
	displayName: "RemarkConfig<remarkInlineMathGuard>",
	group: "Latex"
});
function er(e) {
	e.update(u, (e) => {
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
var tr = (n, r) => {
	n.config(function(e) {
		return (t) => {
			en(t).update((t) => t.includes(e) ? t : [...t, e]);
		};
	}(G.Latex)).config(er).config((n) => {
		if (!en(n).get().includes(G.CodeMirror)) throw Error("You need to enable CodeMirror to use LaTeX feature");
		n.update(e.key, (e) => ({
			...e,
			renderPreview: (n, i, a) => n.toLowerCase() === "latex" && i.length > 0 ? function(e, n) {
				return t.renderToString(e, {
					...n,
					throwOnError: !1,
					displayMode: !0
				});
			}(i, r?.katexOptions) : (0, e.renderPreview)(n, i, a)
		})), n.set(X.key, { view: (e) => {
			let t = (e) => r?.inlineEditConfirmLabel ?? e["common.confirm"], i = new dt(e, {
				nodeType: J,
				className: "milkdown-latex-inline-edit",
				confirmIcon: r?.inlineEditConfirm ?? rn,
				confirmLabel: t(tn(n))
			}), a = nn(n, (e) => {
				i.setTexts({ confirmLabel: t(e) });
			});
			return {
				update: i.update,
				destroy: () => {
					a(), i.destroy();
				}
			};
		} });
	}).use(Z).use(Q).use($).use(Y).use(X).use(cn).use(ln).use(q).use(on);
};
tr.requires = ["CodeBlock"];
export { tr as latex };
