import { Bt as e, Ct as t, Dt as n, G as r, Ht as i, Kt as a, L as o, Mt as s, Ot as c, Pt as l, Q as u, R as d, Ut as f, Vt as p, X as ee, Y as te, _t as ne, at as re, bt as ie, dt as m, et as h, g as ae, gt as g, hn as _, ht as v, it as oe, j as se, kt as ce, l as y, lt as b, mt as le, rt as ue, st as de, ut as fe, yt as x } from "./lib-DgVvzyJX.js";
import { a as S, c as C, d as w, i as T, n as pe, o as me, p as E, r as D, s as O, t as k, u as A } from "./lib-CUfkyT3b.js";
import { a as he, n as ge, r as _e, t as j } from "./dist-D_u_yJRK.js";
// node_modules/.pnpm/mdast-util-definitions@6.0.0/node_modules/mdast-util-definitions/lib/index.js
function ve(e) {
	let t = /* @__PURE__ */ new Map();
	if (!e || !e.type) throw Error("mdast-util-definitions expected node");
	return p(e, "definition", function(e) {
		let n = ye(e.identifier);
		n && !t.get(n) && t.set(n, e);
	}), n;
	function n(e) {
		let n = ye(e);
		return t.get(n);
	}
}
function ye(e) {
	return String(e || "").toUpperCase();
}
// node_modules/.pnpm/remark-inline-links@7.0.0/node_modules/remark-inline-links/lib/index.js
function be() {
	return function(e) {
		let t = ve(e);
		p(e, function(e, n, r) {
			if (e.type === "definition" && r !== void 0 && typeof n == "number") return r.children.splice(n, 1), [i, n];
			if (e.type === "imageReference" || e.type === "linkReference") {
				let a = t(e.identifier);
				if (a && r && typeof n == "number") return r.children[n] = e.type === "imageReference" ? {
					type: "image",
					url: a.url,
					title: a.title,
					alt: e.alt
				} : {
					type: "link",
					url: a.url,
					title: a.title,
					children: e.children
				}, [i, n];
			}
		});
	};
}
// node_modules/.pnpm/@milkdown+preset-commonmark@7.25.0_@types+mdast@4.0.4_micromark-util-types@2.0.3_micromark@4.0.3/node_modules/@milkdown/preset-commonmark/lib/index.js
var M = (e, t) => (e.marker || t.options[e.type]) === "_" ? "_" : "*", xe = (e) => e.markerContext ??= { ownMarkerOnly: /* @__PURE__ */ new WeakSet() };
function Se(e, t, n) {
	return Object.assign((n, r, i, a) => {
		let o = M(n, i).repeat(t), s = i.enter(e), c = i.createTracker(a), l = c.move(o);
		return l += c.move(i.containerPhrasing(n, {
			before: l,
			after: o.charAt(0),
			...c.current()
		})), l += c.move(o), s(), l;
	}, {
		attention: (r, i) => {
			let a = M(r, i), o = a === "*" ? "_" : "*";
			return {
				construct: e,
				markers: n.ownMarkerOnly.has(i) ? [a] : [a, o],
				sizes: [t]
			};
		},
		peek: (e, t, n) => M(e, n)
	});
}
var Ce = (e) => e.type === "strong" || e.type === "emphasis" || !!e.children?.some(Ce), N = (e) => {
	if (e.type === "text") return String(e.value).replace(/\s+/g, "");
	let t = typeof e.value == "string" ? e.value : e.alt, n = typeof t == "string" ? t.replace(/\s+/g, "") : "";
	return `<${e.type}>${n}${(e.children ?? []).map(N).join("")}</>`;
};
function we(e, t, n) {
	let { ownMarkerOnly: r } = n;
	return (n, i, a, o) => {
		if (r.has(a) || !Ce(n)) return e(n, i, a, o);
		r.add(a);
		let s;
		try {
			s = e(n, i, a, o);
		} finally {
			r.delete(a);
		}
		let c;
		try {
			c = t(s).children;
		} catch {
			c = void 0;
		}
		return c?.length === 1 && N(c[0]) === N(n) ? s : e(n, i, a, o);
	};
}
function Te(e) {
	let t = { ...e };
	return t.position &&= {
		start: { ...t.position.start },
		end: { ...t.position.end }
	}, delete t.children, t;
}
var Ee = "<br />", De = /^<br\s*\/?\s*>$/i, Oe = (e) => typeof e == "string" && De.test(e.trim()), P = (e) => e === "-" || e === "*" || e === "+", F = (e) => e === "." || e === ")";
function ke(e, t) {
	if (!(t.childCount >= 1 && t.lastChild?.type.name === "hardbreak")) {
		e.next(t.content);
		return;
	}
	let n = [];
	t.content.forEach((e, r, i) => {
		i !== t.childCount - 1 && n.push(e);
	}), e.next(s.fromArray(n));
}
function I(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/preset-commonmark",
		...t
	} }), e;
}
var Ae = /* @__PURE__ */ (() => {
	let e = T("emphasis");
	return I(e, {
		displayName: "Attr<emphasis>",
		group: "Emphasis"
	}), e;
})(), L = /* @__PURE__ */ (() => {
	let e = S("emphasis", (e) => ({
		attrs: { marker: {
			default: e.get(se).emphasis || "*",
			validate: "string"
		} },
		parseDOM: [
			{ tag: "i" },
			{ tag: "em" },
			{
				style: "font-style",
				getAttrs: (e) => e === "italic"
			}
		],
		toDOM: (t) => ["em", e.get(Ae.key)(t)],
		parseMarkdown: {
			match: (e) => e.type === "emphasis",
			runner: (e, t, n) => {
				e.hasMark(n) ? e.next(t.children) : (e.openMark(n, { marker: t.marker }), e.next(t.children), e.closeMark(n));
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "emphasis",
			runner: (e, t) => {
				e.withMark(t, "emphasis", void 0, { marker: t.attrs.marker });
			}
		}
	}));
	return I(e.mark, {
		displayName: "MarkSchema<emphasis>",
		group: "Emphasis"
	}), I(e.ctx, {
		displayName: "MarkSchemaCtx<emphasis>",
		group: "Emphasis"
	}), e;
})(), R = /* @__PURE__ */ (() => {
	let e = k("ToggleEmphasis", (e) => () => fe(L.type(e)));
	return I(e, {
		displayName: "Command<toggleEmphasisCommand>",
		group: "Emphasis"
	}), e;
})(), je = /* @__PURE__ */ (() => {
	let e = D((e) => h(/(?:^|[^*])\*([^*]+)\*$/, L.type(e), {
		getAttr: () => ({ marker: "*" }),
		updateCaptured: ({ fullMatch: e, start: t }) => e.startsWith("*") ? {} : {
			fullMatch: e.slice(1),
			start: t + 1
		}
	}));
	return I(e, {
		displayName: "InputRule<emphasis>|Star",
		group: "Emphasis"
	}), e;
})(), Me = /* @__PURE__ */ (() => {
	let e = D((e) => h(/\b_(?![_\s])(.*?[^_\s])_$/, L.type(e), {
		getAttr: () => ({ marker: "_" }),
		updateCaptured: ({ fullMatch: e, start: t }) => e.startsWith("_") ? {} : {
			fullMatch: e.slice(1),
			start: t + 1
		}
	}));
	return I(e, {
		displayName: "InputRule<emphasis>|Underscore",
		group: "Emphasis"
	}), e;
})(), Ne = /* @__PURE__ */ (() => {
	let e = E("emphasisKeymap", { ToggleEmphasis: {
		shortcuts: "Mod-i",
		command: (e) => {
			let t = e.get(y);
			return () => t.call(R.key);
		}
	} });
	return I(e.ctx, {
		displayName: "KeymapCtx<emphasis>",
		group: "Emphasis"
	}), I(e.shortcuts, {
		displayName: "Keymap<emphasis>",
		group: "Emphasis"
	}), e;
})(), Pe = /* @__PURE__ */ (() => {
	let e = T("strong");
	return I(e, {
		displayName: "Attr<strong>",
		group: "Strong"
	}), e;
})(), z = /* @__PURE__ */ (() => {
	let e = S("strong", (e) => ({
		attrs: { marker: {
			default: e.get(se).strong || "*",
			validate: "string"
		} },
		parseDOM: [
			{
				tag: "b",
				getAttrs: (e) => e.style.fontWeight != "normal" && null
			},
			{ tag: "strong" },
			{
				style: "font-style",
				getAttrs: (e) => e === "bold"
			},
			{
				style: "font-weight=400",
				clearMark: (e) => e.type.name == "strong"
			},
			{
				style: "font-weight",
				getAttrs: (e) => /^(bold(er)?|[5-9]\d{2,})$/.test(e) && null
			}
		],
		toDOM: (t) => ["strong", e.get(Pe.key)(t)],
		parseMarkdown: {
			match: (e) => e.type === "strong",
			runner: (e, t, n) => {
				e.hasMark(n) ? e.next(t.children) : (e.openMark(n, { marker: t.marker }), e.next(t.children), e.closeMark(n));
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "strong",
			runner: (e, t) => {
				e.withMark(t, "strong", void 0, { marker: t.attrs.marker });
			}
		}
	}));
	return I(e.mark, {
		displayName: "MarkSchema<strong>",
		group: "Strong"
	}), I(e.ctx, {
		displayName: "MarkSchemaCtx<strong>",
		group: "Strong"
	}), e;
})(), B = /* @__PURE__ */ (() => {
	let e = k("ToggleStrong", (e) => () => fe(z.type(e)));
	return I(e, {
		displayName: "Command<toggleStrongCommand>",
		group: "Strong"
	}), e;
})(), Fe = /* @__PURE__ */ (() => {
	let e = D((e) => h(/(?<![\w:/])(?:\*\*|__)([^*_]+?)(?:\*\*|__)(?![\w/])$/, z.type(e), { getAttr: (e) => ({ marker: e[0].startsWith("*") ? "*" : "_" }) }));
	return I(e, {
		displayName: "InputRule<strong>",
		group: "Strong"
	}), e;
})(), Ie = /* @__PURE__ */ (() => {
	let e = E("strongKeymap", { ToggleBold: {
		shortcuts: ["Mod-b"],
		command: (e) => {
			let t = e.get(y);
			return () => t.call(B.key);
		}
	} });
	return I(e.ctx, {
		displayName: "KeymapCtx<strong>",
		group: "Strong"
	}), I(e.shortcuts, {
		displayName: "Keymap<strong>",
		group: "Strong"
	}), e;
})(), Le = /* @__PURE__ */ (() => {
	let e = T("inlineCode");
	return I(e, {
		displayName: "Attr<inlineCode>",
		group: "InlineCode"
	}), e;
})(), V = /* @__PURE__ */ (() => {
	let e = S("inlineCode", (e) => ({
		priority: 100,
		code: !0,
		inclusive: !1,
		parseDOM: [{ tag: "code" }],
		toDOM: (t) => ["code", e.get(Le.key)(t)],
		parseMarkdown: {
			match: (e) => e.type === "inlineCode",
			runner: (e, t, n) => {
				e.openMark(n), e.addText(t.value), e.closeMark(n);
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "inlineCode",
			runner: (e, t, n) => (e.withMark(t, "inlineCode", n.text || ""), !0)
		}
	}));
	return I(e.mark, {
		displayName: "MarkSchema<inlineCode>",
		group: "InlineCode"
	}), I(e.ctx, {
		displayName: "MarkSchemaCtx<inlineCode>",
		group: "InlineCode"
	}), e;
})(), Re = /* @__PURE__ */ (() => {
	let e = k("ToggleInlineCode", (e) => () => (t, n) => {
		let { selection: r, tr: i } = t, { from: a, to: o, $from: s } = r;
		if (r.empty) {
			let r = V.type(e);
			return s.parent.type.allowsMarkType(r) ? (n?.(u(t, r) ? i.removeStoredMark(r) : i.setStoredMarks([r.create()])), !0) : !1;
		}
		return t.doc.rangeHasMark(a, o, V.type(e)) ? (n?.(i.removeMark(a, o, V.type(e))), !0) : (Object.keys(t.schema.marks).filter((e) => e !== V.type.name).map((e) => t.schema.marks[e]).forEach((e) => {
			i.removeMark(a, o, e);
		}), n?.(i.addMark(a, o, V.type(e).create())), !0);
	});
	return I(e, {
		displayName: "Command<toggleInlineCodeCommand>",
		group: "InlineCode"
	}), e;
})(), ze = /* @__PURE__ */ (() => {
	let e = D((e) => h(/(?:`)([^`]+)(?:`)$/, V.type(e)));
	return I(e, {
		displayName: "InputRule<inlineCodeInputRule>",
		group: "InlineCode"
	}), e;
})(), Be = /* @__PURE__ */ (() => {
	let e = E("inlineCodeKeymap", { ToggleInlineCode: {
		shortcuts: "Mod-e",
		command: (e) => {
			let t = e.get(y);
			return () => t.call(Re.key);
		}
	} });
	return I(e.ctx, {
		displayName: "KeymapCtx<inlineCode>",
		group: "InlineCode"
	}), I(e.shortcuts, {
		displayName: "Keymap<inlineCode>",
		group: "InlineCode"
	}), e;
})(), Ve = /* @__PURE__ */ new Set([
	"http:",
	"https:",
	"mailto:",
	"tel:",
	"ftp:"
]);
function He(e) {
	return e <= 32 || e >= 127 && e <= 160 || e >= 8203 && e <= 8205 || e === 8232 || e === 8233 || e === 65279;
}
function Ue(e) {
	let t = "";
	for (let n of e) He(n.codePointAt(0) ?? 0) || (t += n);
	return t;
}
function We(e) {
	if (typeof e != "string") return "";
	let t = e.trim();
	if (!t) return "";
	let n = Ue(t), r = /^([a-z][a-z0-9+.-]*):/i.exec(n)?.[1];
	return !r || Ve.has(`${r.toLowerCase()}:`) ? t : "";
}
var Ge = /* @__PURE__ */ (() => {
	let e = T("link");
	return I(e, {
		displayName: "Attr<link>",
		group: "Link"
	}), e;
})(), H = /* @__PURE__ */ (() => {
	let e = S("link", (e) => ({
		attrs: {
			href: { validate: "string" },
			title: {
				default: null,
				validate: "string|null"
			}
		},
		inclusive: !1,
		parseDOM: [{
			tag: "a[href]",
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw _(e);
				return {
					href: e.getAttribute("href"),
					title: e.getAttribute("title")
				};
			}
		}],
		toDOM: (t) => ["a", {
			...e.get(Ge.key)(t),
			...t.attrs,
			href: We(t.attrs.href)
		}],
		parseMarkdown: {
			match: (e) => e.type === "link",
			runner: (e, t, n) => {
				let r = t.url, i = t.title;
				e.openMark(n, {
					href: r,
					title: i
				}), e.next(t.children), e.closeMark(n);
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "link",
			runner: (e, t) => {
				e.withMark(t, "link", void 0, {
					title: t.attrs.title,
					url: t.attrs.href
				});
			}
		}
	}));
	return I(e.ctx, {
		displayName: "MarkSchemaCtx<link>",
		group: "Link"
	}), I(e.mark, {
		displayName: "MarkSchema<link>",
		group: "Link"
	}), e;
})(), Ke = /* @__PURE__ */ (() => {
	let e = k("ToggleLink", (e) => (t = {}) => fe(H.type(e), t));
	return I(e, {
		displayName: "Command<toggleLinkCommand>",
		group: "Link"
	}), e;
})(), qe = /* @__PURE__ */ (() => {
	let e = k("UpdateLink", (e) => (t = {}) => (n, r) => {
		if (!r) return !1;
		let i, a = -1, { selection: o } = n, { from: s, to: c } = o;
		if (n.doc.nodesBetween(s, s === c ? c + 1 : c, (t, n) => {
			if (H.type(e).isInSet(t.marks)) return i = t, a = n, !1;
		}), !i) return !1;
		let l = i.marks.find(({ type: t }) => t === H.type(e));
		if (!l) return !1;
		let u = a, d = a + i.nodeSize, { tr: f } = n, p = H.type(e).create({
			...l.attrs,
			...t
		});
		return p ? (r(f.removeMark(u, d, l).addMark(u, d, p).setSelection(new x(f.selection.$anchor)).scrollIntoView()), !0) : !1;
	});
	return I(e, {
		displayName: "Command<updateLinkCommand>",
		group: "Link"
	}), e;
})(), Je = /* @__PURE__ */ (() => {
	let e = me("doc", () => ({
		content: "block+",
		parseMarkdown: {
			match: ({ type: e }) => e === "root",
			runner: (e, t, n) => {
				e.injectRoot(t, n);
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "doc",
			runner: (e, t) => {
				let n = t.childCount > 0 ? t.child(t.childCount - 1) : null, r = n?.type.name === "paragraph" && n.content.size === 0 ? t.content.cut(0, t.content.size - n.nodeSize) : t.content;
				e.injectRoot("root", r);
			}
		}
	}));
	return I(e, {
		displayName: "NodeSchema<doc>",
		group: "Doc"
	}), e;
})(), Ye = Object.freeze([
	"root",
	"blockquote",
	"listItem",
	"footnoteDefinition"
]), Xe = /* @__PURE__ */ new Set([
	"paragraph",
	"heading",
	"tableCell",
	"link",
	"linkReference",
	"emphasis",
	"strong",
	"delete",
	"footnote"
]), Ze = /* @__PURE__ */ (() => {
	let e = pe(Ye, "blockContainerTypes");
	return I(e, {
		displayName: "Ctx<blockContainerTypes>",
		group: "Remark"
	}), e;
})(), Qe = /* @__PURE__ */ new Set();
function $e(e) {
	let t = e.isInjected(Ze.key) ? e.get(Ze.key) : Ye, n = /* @__PURE__ */ new Set();
	for (let e of t) Xe.has(e) ? Qe.has(e) || (Qe.add(e), console.warn(`[milkdown/preset-commonmark] "${e}" holds phrasing content and cannot be a block container; it is ignored in blockContainerTypes.`)) : n.add(e);
	return n;
}
var et = /* @__PURE__ */ new Set(["paragraph", "tableCell"]);
function tt(e, t) {
	return f(e, (e) => e.type === "html" && Oe(e.value), (e, n) => {
		let r = n[n.length - 1];
		if (r) {
			if (et.has(r.type)) r.children.length === 1 && (r.children = []);
			else if (t.has(r.type)) {
				let t = e;
				return t.children = [], delete t.value, t.type = "paragraph", i;
			}
		}
	});
}
var nt = (e, t, n) => {
	if (e.type !== "paragraph" || e.children?.length !== 1) return;
	let r = e.children[0];
	if (r.type === "html" && Oe(r.value) && "spread" in n && n.spread === !1 && (n.type !== "listItem" || typeof n.checked != "boolean" || n.children[0] !== e)) return 1;
}, rt = (e) => e.isInjected(it.options.key), it = /* @__PURE__ */ (() => {
	let e = w("remark-preserve-empty-line", (e) => function() {
		let t = this.data();
		return t.toMarkdownExtensions ??= [], t.toMarkdownExtensions.push({ join: [nt] }), (t) => tt(t, $e(e));
	});
	return I(e.plugin, {
		displayName: "Remark<remarkPreserveEmptyLine>",
		group: "Remark"
	}), I(e.options, {
		displayName: "RemarkConfig<remarkPreserveEmptyLine>",
		group: "Remark"
	}), e;
})(), at = /* @__PURE__ */ (() => {
	let e = O("paragraph");
	return I(e, {
		displayName: "Attr<paragraph>",
		group: "Paragraph"
	}), e;
})(), U = /* @__PURE__ */ (() => {
	let e = C("paragraph", (e) => ({
		content: "inline*",
		group: "block",
		parseDOM: [{ tag: "p" }],
		toDOM: (t) => [
			"p",
			e.get(at.key)(t),
			0
		],
		parseMarkdown: {
			match: (e) => e.type === "paragraph",
			runner: (e, t, n) => {
				e.openNode(n), t.children ? e.next(t.children) : e.addText(t.value || ""), e.closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "paragraph",
			runner: (t, n) => {
				t.openNode("paragraph"), (!n.content || n.content.size === 0) && rt(e) ? t.addNode("html", void 0, Ee) : ke(t, n), t.closeNode();
			}
		}
	}));
	return I(e.node, {
		displayName: "NodeSchema<paragraph>",
		group: "Paragraph"
	}), I(e.ctx, {
		displayName: "NodeSchemaCtx<paragraph>",
		group: "Paragraph"
	}), e;
})(), ot = /* @__PURE__ */ (() => {
	let e = k("TurnIntoText", (e) => () => b(U.type(e)));
	return I(e, {
		displayName: "Command<turnIntoTextCommand>",
		group: "Paragraph"
	}), e;
})(), st = /* @__PURE__ */ (() => {
	let e = E("paragraphKeymap", { TurnIntoText: {
		shortcuts: "Mod-Alt-0",
		command: (e) => {
			let t = e.get(y);
			return () => t.call(ot.key);
		}
	} });
	return I(e.ctx, {
		displayName: "KeymapCtx<paragraph>",
		group: "Paragraph"
	}), I(e.shortcuts, {
		displayName: "Keymap<paragraph>",
		group: "Paragraph"
	}), e;
})(), ct = [
	,
	,
	,
	,
	,
	,
].fill(0).map((e, t) => t + 1);
function lt(e) {
	return e.textContent.toLowerCase().trim().replace(/\s+/g, "-");
}
var W = /* @__PURE__ */ (() => {
	let e = pe(lt, "headingIdGenerator");
	return I(e, {
		displayName: "Ctx<HeadingIdGenerator>",
		group: "Heading"
	}), e;
})(), ut = /* @__PURE__ */ (() => {
	let e = O("heading");
	return I(e, {
		displayName: "Attr<heading>",
		group: "Heading"
	}), e;
})(), G = /* @__PURE__ */ (() => {
	let e = C("heading", (e) => {
		let t = e.get(W.key);
		return {
			content: "inline*",
			group: "block",
			defining: !0,
			attrs: {
				id: {
					default: "",
					validate: "string"
				},
				level: {
					default: 1,
					validate: "number"
				}
			},
			parseDOM: ct.map((e) => ({
				tag: `h${e}`,
				getAttrs: (t) => {
					if (!(t instanceof HTMLElement)) throw _(t);
					return {
						level: e,
						id: t.id
					};
				}
			})),
			toDOM: (n) => [
				`h${n.attrs.level}`,
				{
					...e.get(ut.key)(n),
					id: n.attrs.id || t(n)
				},
				0
			],
			parseMarkdown: {
				match: ({ type: e }) => e === "heading",
				runner: (e, t, n) => {
					let r = t.depth;
					e.openNode(n, { level: r }), e.next(t.children), e.closeNode();
				}
			},
			toMarkdown: {
				match: (e) => e.type.name === "heading",
				runner: (e, t) => {
					e.openNode("heading", void 0, { depth: t.attrs.level }), ke(e, t), e.closeNode();
				}
			}
		};
	});
	return I(e.node, {
		displayName: "NodeSchema<heading>",
		group: "Heading"
	}), I(e.ctx, {
		displayName: "NodeSchemaCtx<heading>",
		group: "Heading"
	}), e;
})(), dt = /* @__PURE__ */ (() => {
	let e = D((e) => oe(/^(?<hashes>#+)\s$/, G.type(e), (t) => {
		let n = t.groups?.hashes?.length || 0, { $from: r } = e.get(ae).state.selection, i = r.node();
		if (i.type.name === "heading") {
			let e = Number(i.attrs.level) + Number(n);
			return e > 6 && (e = 6), { level: e };
		}
		return { level: n };
	}));
	return I(e, {
		displayName: "InputRule<wrapInHeadingInputRule>",
		group: "Heading"
	}), e;
})(), K = /* @__PURE__ */ (() => {
	let e = k("WrapInHeading", (e) => (t) => (t ??= 1, t < 1 ? b(U.type(e)) : b(G.type(e), { level: t })));
	return I(e, {
		displayName: "Command<wrapInHeadingCommand>",
		group: "Heading"
	}), e;
})(), ft = /* @__PURE__ */ (() => {
	let e = k("DowngradeHeading", (e) => () => (t, n, r) => {
		let { $from: i } = t.selection, a = i.node();
		if (a.type !== G.type(e) || !t.selection.empty || i.parentOffset !== 0) return !1;
		let o = a.attrs.level - 1;
		return o ? (n?.(t.tr.setNodeMarkup(t.selection.$from.before(), void 0, {
			...a.attrs,
			level: o
		})), !0) : b(U.type(e))(t, n, r);
	});
	return I(e, {
		displayName: "Command<downgradeHeadingCommand>",
		group: "Heading"
	}), e;
})(), pt = /* @__PURE__ */ (() => {
	let e = E("headingKeymap", {
		TurnIntoH1: {
			shortcuts: "Mod-Alt-1",
			command: (e) => {
				let t = e.get(y);
				return () => t.call(K.key, 1);
			}
		},
		TurnIntoH2: {
			shortcuts: "Mod-Alt-2",
			command: (e) => {
				let t = e.get(y);
				return () => t.call(K.key, 2);
			}
		},
		TurnIntoH3: {
			shortcuts: "Mod-Alt-3",
			command: (e) => {
				let t = e.get(y);
				return () => t.call(K.key, 3);
			}
		},
		TurnIntoH4: {
			shortcuts: "Mod-Alt-4",
			command: (e) => {
				let t = e.get(y);
				return () => t.call(K.key, 4);
			}
		},
		TurnIntoH5: {
			shortcuts: "Mod-Alt-5",
			command: (e) => {
				let t = e.get(y);
				return () => t.call(K.key, 5);
			}
		},
		TurnIntoH6: {
			shortcuts: "Mod-Alt-6",
			command: (e) => {
				let t = e.get(y);
				return () => t.call(K.key, 6);
			}
		},
		DowngradeHeading: {
			shortcuts: ["Delete", "Backspace"],
			command: (e) => {
				let t = e.get(y);
				return () => t.call(ft.key);
			}
		}
	});
	return I(e.ctx, {
		displayName: "KeymapCtx<heading>",
		group: "Heading"
	}), I(e.shortcuts, {
		displayName: "Keymap<heading>",
		group: "Heading"
	}), e;
})(), mt = /* @__PURE__ */ (() => {
	let e = O("blockquote");
	return I(e, {
		displayName: "Attr<blockquote>",
		group: "Blockquote"
	}), e;
})(), q = /* @__PURE__ */ (() => {
	let e = C("blockquote", (e) => ({
		content: "block+",
		group: "block",
		defining: !0,
		parseDOM: [{ tag: "blockquote" }],
		toDOM: (t) => [
			"blockquote",
			e.get(mt.key)(t),
			0
		],
		parseMarkdown: {
			match: ({ type: e }) => e === "blockquote",
			runner: (e, t, n) => {
				e.openNode(n).next(t.children).closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "blockquote",
			runner: (e, t) => {
				e.openNode("blockquote").next(t.content).closeNode();
			}
		}
	}));
	return I(e.node, {
		displayName: "NodeSchema<blockquote>",
		group: "Blockquote"
	}), I(e.ctx, {
		displayName: "NodeSchemaCtx<blockquote>",
		group: "Blockquote"
	}), e;
})(), ht = /* @__PURE__ */ (() => {
	let e = D((e) => re(/^\s*>\s$/, q.type(e)));
	return I(e, {
		displayName: "InputRule<wrapInBlockquoteInputRule>",
		group: "Blockquote"
	}), e;
})(), gt = /* @__PURE__ */ (() => {
	let e = k("WrapInBlockquote", (e) => () => m(q.type(e)));
	return I(e, {
		displayName: "Command<wrapInBlockquoteCommand>",
		group: "Blockquote"
	}), e;
})(), _t = /* @__PURE__ */ (() => {
	let e = E("blockquoteKeymap", { WrapInBlockquote: {
		shortcuts: "Mod-Shift-b",
		command: (e) => {
			let t = e.get(y);
			return () => t.call(gt.key);
		}
	} });
	return I(e.ctx, {
		displayName: "KeymapCtx<blockquote>",
		group: "Blockquote"
	}), I(e.shortcuts, {
		displayName: "Keymap<blockquote>",
		group: "Blockquote"
	}), e;
})(), vt = /* @__PURE__ */ (() => {
	let e = O("codeBlock", () => ({
		pre: {},
		code: {}
	}));
	return I(e, {
		displayName: "Attr<codeBlock>",
		group: "CodeBlock"
	}), e;
})(), J = /* @__PURE__ */ (() => {
	let e = C("code_block", (e) => ({
		content: "text*",
		group: "block",
		marks: "",
		defining: !0,
		code: !0,
		attrs: { language: {
			default: "",
			validate: "string"
		} },
		parseDOM: [{
			tag: "pre",
			preserveWhitespace: "full",
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw _(e);
				return { language: e.dataset.language };
			}
		}],
		toDOM: (t) => {
			let n = e.get(vt.key)(t), r = t.attrs.language, i = r && r.length > 0 ? { "data-language": r } : void 0;
			return [
				"pre",
				{
					...n.pre,
					...i
				},
				[
					"code",
					n.code,
					0
				]
			];
		},
		parseMarkdown: {
			match: ({ type: e }) => e === "code",
			runner: (e, t, n) => {
				let r = t.lang ?? "", i = t.value;
				e.openNode(n, { language: r }), i && e.addText(i), e.closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "code_block",
			runner: (e, t) => {
				e.addNode("code", void 0, t.content.firstChild?.text || "", { lang: t.attrs.language });
			}
		}
	}));
	return I(e.node, {
		displayName: "NodeSchema<codeBlock>",
		group: "CodeBlock"
	}), I(e.ctx, {
		displayName: "NodeSchemaCtx<codeBlock>",
		group: "CodeBlock"
	}), e;
})(), yt = /* @__PURE__ */ (() => {
	let e = D((e) => oe(/^```(?<language>[a-z]*)?[\s\n]$/, J.type(e), (e) => ({ language: e.groups?.language ?? "" })));
	return I(e, {
		displayName: "InputRule<createCodeBlockInputRule>",
		group: "CodeBlock"
	}), e;
})(), bt = /* @__PURE__ */ (() => {
	let e = k("CreateCodeBlock", (e) => (t = "") => b(J.type(e), { language: t }));
	return I(e, {
		displayName: "Command<createCodeBlockCommand>",
		group: "CodeBlock"
	}), e;
})(), xt = /* @__PURE__ */ (() => {
	let e = E("codeBlockKeymap", { CreateCodeBlock: {
		shortcuts: "Mod-Alt-c",
		command: (e) => {
			let t = e.get(y);
			return () => t.call(bt.key);
		}
	} });
	return I(e.ctx, {
		displayName: "KeymapCtx<codeBlock>",
		group: "CodeBlock"
	}), I(e.shortcuts, {
		displayName: "Keymap<codeBlock>",
		group: "CodeBlock"
	}), e;
})(), St = /* @__PURE__ */ (() => {
	let e = O("image");
	return I(e, {
		displayName: "Attr<image>",
		group: "Image"
	}), e;
})(), Y = /* @__PURE__ */ (() => {
	let e = C("image", (e) => ({
		inline: !0,
		group: "inline",
		selectable: !0,
		draggable: !0,
		marks: "",
		atom: !0,
		defining: !0,
		isolating: !0,
		attrs: {
			src: {
				default: "",
				validate: "string"
			},
			alt: {
				default: "",
				validate: "string"
			},
			title: {
				default: "",
				validate: "string"
			}
		},
		parseDOM: [{
			tag: "img[src]",
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw _(e);
				return {
					src: e.getAttribute("src") || "",
					alt: e.getAttribute("alt") || "",
					title: e.getAttribute("title") || e.getAttribute("alt") || ""
				};
			}
		}],
		toDOM: (t) => ["img", {
			...e.get(St.key)(t),
			...t.attrs
		}],
		parseMarkdown: {
			match: ({ type: e }) => e === "image",
			runner: (e, t, n) => {
				let r = t.url, i = t.alt ?? "", a = t.title ?? "";
				e.addNode(n, {
					src: r,
					alt: i,
					title: a
				});
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "image",
			runner: (e, t) => {
				e.addNode("image", void 0, void 0, {
					title: t.attrs.title,
					url: t.attrs.src,
					alt: t.attrs.alt
				});
			}
		}
	}));
	return I(e.node, {
		displayName: "NodeSchema<image>",
		group: "Image"
	}), I(e.ctx, {
		displayName: "NodeSchemaCtx<image>",
		group: "Image"
	}), e;
})(), Ct = /* @__PURE__ */ (() => {
	let e = k("InsertImage", (e) => (t = {}) => (n, r) => {
		if (!r) return !0;
		let { src: i = "", alt: a = "", title: o = "" } = t, s = Y.type(e).create({
			src: i,
			alt: a,
			title: o
		});
		return s && r(n.tr.replaceSelectionWith(s).scrollIntoView()), !0;
	});
	return I(e, {
		displayName: "Command<insertImageCommand>",
		group: "Image"
	}), e;
})(), wt = /* @__PURE__ */ (() => {
	let e = k("UpdateImage", (e) => (t = {}) => (n, r) => {
		let i = te(n.selection, Y.type(e));
		if (!i) return !1;
		let { node: a, pos: o } = i, s = { ...a.attrs }, { src: c, alt: l, title: u } = t;
		return c !== void 0 && (s.src = c), l !== void 0 && (s.alt = l), u !== void 0 && (s.title = u), r?.(n.tr.setNodeMarkup(o, void 0, s).scrollIntoView()), !0;
	});
	return I(e, {
		displayName: "Command<updateImageCommand>",
		group: "Image"
	}), e;
})(), Tt = /* @__PURE__ */ (() => {
	let e = O("hardbreak", (e) => ({
		"data-type": "hardbreak",
		"data-is-inline": e.attrs.isInline
	}));
	return I(e, {
		displayName: "Attr<hardbreak>",
		group: "Hardbreak"
	}), e;
})(), Et = /* @__PURE__ */ (() => {
	let e = C("hardbreak", (e) => ({
		inline: !0,
		group: "inline",
		attrs: { isInline: {
			default: !1,
			validate: "boolean"
		} },
		selectable: !1,
		parseDOM: [{ tag: "br" }, {
			tag: "span[data-type=\"hardbreak\"]",
			getAttrs: () => ({ isInline: !0 })
		}],
		toDOM: (t) => t.attrs.isInline ? [
			"span",
			e.get(Tt.key)(t),
			" "
		] : ["br", e.get(Tt.key)(t)],
		parseMarkdown: {
			match: ({ type: e }) => e === "break",
			runner: (e, t, n) => {
				e.addNode(n, { isInline: !!t.data?.isInline });
			}
		},
		leafText: () => "\n",
		toMarkdown: {
			match: (e) => e.type.name === "hardbreak",
			runner: (e, t) => {
				t.attrs.isInline ? e.addNode("text", void 0, "\n") : e.addNode("break");
			}
		}
	}));
	return I(e.node, {
		displayName: "NodeSchema<hardbreak>",
		group: "Hardbreak"
	}), I(e.ctx, {
		displayName: "NodeSchemaCtx<hardbreak>",
		group: "Hardbreak"
	}), e;
})(), Dt = /* @__PURE__ */ (() => {
	let e = k("InsertHardbreak", (e) => () => (t, n) => {
		let { selection: r, tr: i } = t;
		if (!(r instanceof x)) return !1;
		if (r.empty) {
			let e = r.$from.node();
			if (e.childCount > 0 && e.lastChild?.type.name === "hardbreak") return n?.(i.replaceRangeWith(r.to - 1, r.to, t.schema.node("paragraph")).setSelection(ne.near(i.doc.resolve(r.to))).scrollIntoView()), !0;
		}
		return n?.(i.setMeta("hardbreak", !0).replaceSelectionWith(Et.type(e).create(), !1).scrollIntoView()), !0;
	});
	return I(e, {
		displayName: "Command<insertHardbreakCommand>",
		group: "Hardbreak"
	}), e;
})(), Ot = /* @__PURE__ */ (() => {
	let e = E("hardbreakKeymap", { InsertHardbreak: {
		shortcuts: "Shift-Enter",
		command: (e) => {
			let t = e.get(y);
			return () => t.call(Dt.key);
		}
	} });
	return I(e.ctx, {
		displayName: "KeymapCtx<hardbreak>",
		group: "Hardbreak"
	}), I(e.shortcuts, {
		displayName: "Keymap<hardbreak>",
		group: "Hardbreak"
	}), e;
})(), kt = /* @__PURE__ */ (() => {
	let e = O("hr");
	return I(e, {
		displayName: "Attr<hr>",
		group: "Hr"
	}), e;
})(), X = /* @__PURE__ */ (() => {
	let e = C("hr", (e) => ({
		group: "block",
		parseDOM: [{ tag: "hr" }],
		toDOM: (t) => ["hr", e.get(kt.key)(t)],
		parseMarkdown: {
			match: ({ type: e }) => e === "thematicBreak",
			runner: (e, t, n) => {
				e.addNode(n);
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "hr",
			runner: (e) => {
				e.addNode("thematicBreak");
			}
		}
	}));
	return I(e.node, {
		displayName: "NodeSchema<hr>",
		group: "Hr"
	}), I(e.ctx, {
		displayName: "NodeSchemaCtx<hr>",
		group: "Hr"
	}), e;
})(), At = /* @__PURE__ */ (() => {
	let e = D((e) => new ue(/^(?:---|___\s|\*\*\*\s)$/, (t, n, r, i) => {
		let { tr: a } = t;
		return n[0] && a.replaceWith(r - 1, i, X.type(e).create()), a;
	}));
	return I(e, {
		displayName: "InputRule<insertHrInputRule>",
		group: "Hr"
	}), e;
})(), jt = /* @__PURE__ */ (() => {
	let e = k("InsertHr", (e) => () => (t, n) => {
		if (!n) return !0;
		let r = U.node.type(e).create(), { tr: i, selection: a } = t, { from: o } = a, s = X.type(e).create();
		if (!s) return !0;
		let c = i.replaceSelectionWith(s).insert(o, r), l = ne.findFrom(c.doc.resolve(o), 1, !0);
		return l && n(c.setSelection(l).scrollIntoView()), !0;
	});
	return I(e, {
		displayName: "Command<insertHrCommand>",
		group: "Hr"
	}), e;
})(), Mt = /^\d{1,9}(.)/, Nt = (t, n, r, i) => {
	let { bullet: a, bulletOther: o, bulletOrdered: s } = r.options, { marker: c, delimiter: l } = t;
	!t.ordered && P(c) && (r.options.bullet = c, o === c && (r.options.bulletOther = void 0)), t.ordered && F(l) && (r.options.bulletOrdered = l);
	try {
		return e.list(t, n, r, i);
	} finally {
		r.options.bullet = a, r.options.bulletOther = o, r.options.bulletOrdered = s;
	}
}, Pt = (e) => e.isInjected(Ft.options.key) && e.get(Ft.options.key).list !== !1, Ft = /* @__PURE__ */ (() => {
	let t = w("remarkMarker", () => function(t) {
		let n = t?.list !== !1, r = this.data();
		r.toMarkdownExtensions ??= [];
		let i = xe(r), o = (e) => a(e, {
			extensions: r.micromarkExtensions,
			mdastExtensions: r.fromMarkdownExtensions
		});
		return r.toMarkdownExtensions.unshift({ handlers: {
			strong: Se("strong", 2, i),
			emphasis: Se("emphasis", 1, i),
			paragraph: we(e.paragraph, o, i),
			heading: we(e.heading, o, i),
			...n ? { list: Nt } : {}
		} }), (e, t) => {
			let r = t.value;
			p(e, (e) => {
				if (e.type === "strong" || e.type === "emphasis") {
					e.marker = r.charAt(e.position.start.offset);
					return;
				}
				if (!n || e.type !== "list") return;
				let t = e, i = t.children[0]?.position?.start.offset;
				if (i != null) {
					if (t.ordered) {
						let e = r.slice(i, i + 10), n = Mt.exec(e)?.[1];
						F(n) && (t.delimiter = n);
					} else {
						let e = r.charAt(i);
						P(e) && (t.marker = e);
					}
				}
			});
		};
	}, {});
	return I(t.plugin, {
		displayName: "Remark<remarkMarker>",
		group: "Remark"
	}), I(t.options, {
		displayName: "RemarkConfig<remarkMarker>",
		group: "Remark"
	}), t;
})(), It = /* @__PURE__ */ (() => {
	let e = O("bulletList");
	return I(e, {
		displayName: "Attr<bulletList>",
		group: "BulletList"
	}), e;
})(), Z = /* @__PURE__ */ (() => {
	let e = C("bullet_list", (e) => ({
		content: "listItem+",
		group: "block",
		attrs: {
			spread: {
				default: !1,
				validate: "boolean"
			},
			marker: {
				default: null,
				validate: "string|null"
			}
		},
		parseDOM: [{
			tag: "ul",
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw _(e);
				let { marker: t } = e.dataset;
				return {
					spread: e.dataset.spread === "true",
					marker: P(t) ? t : null
				};
			}
		}],
		toDOM: (t) => [
			"ul",
			{
				...e.get(It.key)(t),
				"data-spread": t.attrs.spread,
				...t.attrs.marker ? { "data-marker": t.attrs.marker } : {}
			},
			0
		],
		parseMarkdown: {
			match: ({ type: e, ordered: t }) => e === "list" && !t,
			runner: (e, t, n) => {
				let r = t.spread ?? !1, i = P(t.marker) ? t.marker : null;
				e.openNode(n, {
					spread: r,
					marker: i
				}).next(t.children).closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "bullet_list",
			runner: (e, t) => {
				e.openNode("list", void 0, {
					ordered: !1,
					spread: t.attrs.spread,
					marker: t.attrs.marker
				}).next(t.content).closeNode();
			}
		}
	}));
	return I(e.node, {
		displayName: "NodeSchema<bulletList>",
		group: "BulletList"
	}), I(e.ctx, {
		displayName: "NodeSchemaCtx<bulletList>",
		group: "BulletList"
	}), e;
})(), Lt = /* @__PURE__ */ (() => {
	let e = D((e) => re(/^\s*([-+*])\s$/, Z.type(e), (t) => ({ marker: Pt(e) ? t[1] : null })));
	return I(e, {
		displayName: "InputRule<wrapInBulletListInputRule>",
		group: "BulletList"
	}), e;
})(), Rt = /* @__PURE__ */ (() => {
	let e = k("WrapInBulletList", (e) => () => m(Z.type(e)));
	return I(e, {
		displayName: "Command<wrapInBulletListCommand>",
		group: "BulletList"
	}), e;
})(), zt = /* @__PURE__ */ (() => {
	let e = E("bulletListKeymap", { WrapInBulletList: {
		shortcuts: "Mod-Alt-8",
		command: (e) => {
			let t = e.get(y);
			return () => t.call(Rt.key);
		}
	} });
	return I(e.ctx, {
		displayName: "KeymapCtx<bulletListKeymap>",
		group: "BulletList"
	}), I(e.shortcuts, {
		displayName: "Keymap<bulletListKeymap>",
		group: "BulletList"
	}), e;
})(), Bt = /* @__PURE__ */ (() => {
	let e = O("orderedList");
	return I(e, {
		displayName: "Attr<orderedList>",
		group: "OrderedList"
	}), e;
})(), Q = /* @__PURE__ */ (() => {
	let e = C("ordered_list", (e) => ({
		content: "listItem+",
		group: "block",
		attrs: {
			order: {
				default: 1,
				validate: "number"
			},
			spread: {
				default: !1,
				validate: "boolean"
			},
			delimiter: {
				default: null,
				validate: "string|null"
			}
		},
		parseDOM: [{
			tag: "ol",
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw _(e);
				let { delimiter: t } = e.dataset;
				return {
					spread: e.dataset.spread === "true",
					order: e.hasAttribute("start") ? Number(e.getAttribute("start")) : 1,
					delimiter: F(t) ? t : null
				};
			}
		}],
		toDOM: (t) => [
			"ol",
			{
				...e.get(Bt.key)(t),
				...t.attrs.order === 1 ? {} : { start: t.attrs.order },
				"data-spread": t.attrs.spread,
				...t.attrs.delimiter ? { "data-delimiter": t.attrs.delimiter } : {}
			},
			0
		],
		parseMarkdown: {
			match: ({ type: e, ordered: t }) => e === "list" && !!t,
			runner: (e, t, n) => {
				let r = t.spread ?? !0, i = F(t.delimiter) ? t.delimiter : null;
				e.openNode(n, {
					spread: r,
					order: t.start ?? 1,
					delimiter: i
				}).next(t.children).closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "ordered_list",
			runner: (e, t) => {
				e.openNode("list", void 0, {
					ordered: !0,
					start: t.attrs.order ?? 1,
					spread: t.attrs.spread,
					delimiter: t.attrs.delimiter
				}), e.next(t.content), e.closeNode();
			}
		}
	}));
	return I(e.node, {
		displayName: "NodeSchema<orderedList>",
		group: "OrderedList"
	}), I(e.ctx, {
		displayName: "NodeSchemaCtx<orderedList>",
		group: "OrderedList"
	}), e;
})(), Vt = /* @__PURE__ */ (() => {
	let e = D((e) => re(/^\s*(\d+)\.\s$/, Q.type(e), (e) => ({ order: Number(e[1]) }), (e, t) => t.childCount + t.attrs.order === Number(e[1])));
	return I(e, {
		displayName: "InputRule<wrapInOrderedListInputRule>",
		group: "OrderedList"
	}), e;
})(), Ht = /* @__PURE__ */ (() => {
	let e = k("WrapInOrderedList", (e) => () => m(Q.type(e)));
	return I(e, {
		displayName: "Command<wrapInOrderedListCommand>",
		group: "OrderedList"
	}), e;
})(), Ut = /* @__PURE__ */ (() => {
	let e = E("orderedListKeymap", { WrapInOrderedList: {
		shortcuts: "Mod-Alt-7",
		command: (e) => {
			let t = e.get(y);
			return () => t.call(Ht.key);
		}
	} });
	return I(e.ctx, {
		displayName: "KeymapCtx<orderedList>",
		group: "OrderedList"
	}), I(e.shortcuts, {
		displayName: "Keymap<orderedList>",
		group: "OrderedList"
	}), e;
})(), Wt = /* @__PURE__ */ (() => {
	let e = O("listItem");
	return I(e, {
		displayName: "Attr<listItem>",
		group: "ListItem"
	}), e;
})(), $ = /* @__PURE__ */ (() => {
	let e = C("list_item", (e) => ({
		group: "listItem",
		content: "paragraph block*",
		attrs: {
			label: {
				default: "•",
				validate: "string"
			},
			listType: {
				default: "bullet",
				validate: "string"
			},
			spread: {
				default: !0,
				validate: "boolean"
			}
		},
		defining: !0,
		parseDOM: [{
			tag: "li",
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw _(e);
				return {
					label: e.dataset.label,
					listType: e.dataset.listType,
					spread: e.dataset.spread === "true"
				};
			}
		}],
		toDOM: (t) => [
			"li",
			{
				...e.get(Wt.key)(t),
				"data-label": t.attrs.label,
				"data-list-type": t.attrs.listType,
				"data-spread": t.attrs.spread
			},
			0
		],
		parseMarkdown: {
			match: ({ type: e }) => e === "listItem",
			runner: (e, t, n) => {
				let r = t.label == null ? "•" : `${t.label}.`, i = t.label == null ? "bullet" : "ordered", a = t.spread ?? !0;
				e.openNode(n, {
					label: r,
					listType: i,
					spread: a
				}), e.next(t.children), e.closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "list_item",
			runner: (t, n) => {
				t.openNode("listItem", void 0, { spread: n.attrs.spread });
				let r = n.firstChild, i = n.maybeChild(1), a = !n.attrs.spread && r?.type.name === "paragraph" && r.content.size === 0 && i != null && i.type.name !== "paragraph" && rt(e);
				t.next(a ? n.content.cut(r.nodeSize) : n.content), t.closeNode();
			}
		}
	}));
	return I(e.node, {
		displayName: "NodeSchema<listItem>",
		group: "ListItem"
	}), I(e.ctx, {
		displayName: "NodeSchemaCtx<listItem>",
		group: "ListItem"
	}), e;
})(), Gt = /* @__PURE__ */ (() => {
	let e = k("SinkListItem", (e) => () => ge($.type(e)));
	return I(e, {
		displayName: "Command<sinkListItemCommand>",
		group: "ListItem"
	}), e;
})(), Kt = /* @__PURE__ */ (() => {
	let e = k("LiftListItem", (e) => () => j($.type(e)));
	return I(e, {
		displayName: "Command<liftListItemCommand>",
		group: "ListItem"
	}), e;
})(), qt = /* @__PURE__ */ (() => {
	let e = k("SplitListItem", (e) => () => (t, n, r) => _e($.type(e))(t, n && ((e) => {
		let { $from: r } = t.selection;
		if (r.parent.content.size === 0 && r.node(-1).childCount === r.indexAfter(-1)) {
			let { $from: t } = e.selection;
			e.setNodeMarkup(t.before(-1), void 0, r.node(-3).attrs);
		}
		n(e);
	}), r));
	return I(e, {
		displayName: "Command<splitListItemCommand>",
		group: "ListItem"
	}), e;
})();
function Jt(e) {
	return (t, n, r) => {
		let { selection: i } = t;
		if (!(i instanceof x)) return !1;
		let { empty: a, $from: o } = i;
		if (!a || o.parentOffset !== 0) return !1;
		let s = $.type(e);
		return o.node(-1).type === s ? de(t, n, r) ? !0 : j(s)(t, n) : !1;
	};
}
var Yt = /* @__PURE__ */ (() => {
	let e = k("LiftFirstListItem", (e) => () => Jt(e));
	return I(e, {
		displayName: "Command<liftFirstListItemCommand>",
		group: "ListItem"
	}), e;
})(), Xt = /* @__PURE__ */ (() => {
	let e = E("listItemKeymap", {
		NextListItem: {
			shortcuts: "Enter",
			command: (e) => {
				let t = e.get(y);
				return () => t.call(qt.key);
			}
		},
		SinkListItem: {
			shortcuts: ["Tab", "Mod-]"],
			command: (e) => {
				let t = e.get(y);
				return () => t.call(Gt.key);
			}
		},
		LiftListItem: {
			shortcuts: ["Shift-Tab", "Mod-["],
			command: (e) => {
				let t = e.get(y);
				return () => t.call(Kt.key);
			}
		},
		LiftFirstListItem: {
			shortcuts: ["Backspace", "Delete"],
			command: (e) => {
				let t = e.get(y);
				return () => t.call(Yt.key);
			}
		}
	});
	return I(e.ctx, {
		displayName: "KeymapCtx<listItem>",
		group: "ListItem"
	}), I(e.shortcuts, {
		displayName: "Keymap<listItem>",
		group: "ListItem"
	}), e;
})(), Zt = /* @__PURE__ */ (() => {
	let e = me("text", () => ({
		group: "inline",
		parseMarkdown: {
			match: ({ type: e }) => e === "text",
			runner: (e, t) => {
				e.addText(t.value);
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "text",
			runner: (e, t) => {
				e.addNode("text", void 0, t.text);
			}
		}
	}));
	return I(e, {
		displayName: "NodeSchema<text>",
		group: "Text"
	}), e;
})(), Qt = /* @__PURE__ */ (() => {
	let e = O("html");
	return I(e, {
		displayName: "Attr<html>",
		group: "Html"
	}), e;
})(), $t = /* @__PURE__ */ [
	Je,
	at,
	U,
	W,
	ut,
	G,
	Tt,
	Et,
	mt,
	q,
	vt,
	J,
	kt,
	X,
	St,
	Y,
	It,
	Z,
	Bt,
	Q,
	Wt,
	$,
	Ae,
	L,
	Pe,
	z,
	Le,
	V,
	Ge,
	H,
	Qt,
	/* @__PURE__ */ (() => {
		let e = C("html", (e) => ({
			atom: !0,
			group: "inline",
			inline: !0,
			attrs: { value: {
				default: "",
				validate: "string"
			} },
			toDOM: (t) => {
				let n = document.createElement("span"), r = {
					...e.get(Qt.key)(t),
					"data-value": t.attrs.value,
					"data-type": "html"
				};
				return n.textContent = t.attrs.value, [
					"span",
					r,
					t.attrs.value
				];
			},
			parseDOM: [{
				tag: "span[data-type=\"html\"]",
				getAttrs: (e) => ({ value: e.dataset.value ?? "" })
			}],
			parseMarkdown: {
				match: ({ type: e }) => e === "html",
				runner: (e, t, n) => {
					e.addNode(n, { value: t.value });
				}
			},
			toMarkdown: {
				match: (e) => e.type.name === "html",
				runner: (e, t) => {
					e.addNode("html", void 0, t.attrs.value);
				}
			}
		}));
		return I(e.node, {
			displayName: "NodeSchema<html>",
			group: "Html"
		}), I(e.ctx, {
			displayName: "NodeSchemaCtx<html>",
			group: "Html"
		}), e;
	})(),
	Zt
].flat(), en = /* @__PURE__ */ [
	ht,
	Lt,
	Vt,
	yt,
	At,
	dt
].flat(), tn = [
	je,
	Me,
	ze,
	Fe
], nn = /* @__PURE__ */ (() => {
	let e = k("IsMarkSelected", () => (e) => (t) => {
		if (!e) return !1;
		let { doc: n, selection: r } = t;
		return n.rangeHasMark(r.from, r.to, e);
	});
	return I(e, {
		displayName: "Command<isMarkSelectedCommand>",
		group: "Command"
	}), e;
})(), rn = /* @__PURE__ */ (() => {
	let e = k("IsNoteSelected", () => (e) => (t) => e ? r(t, e).hasNode : !1);
	return I(e, {
		displayName: "Command<isNodeSelectedCommand>",
		group: "Command"
	}), e;
})(), an = /* @__PURE__ */ (() => {
	let e = k("ClearTextInCurrentBlock", () => () => (e, t) => {
		let n = e.tr, { $from: r, $to: i } = n.selection, { pos: a } = r, { pos: o } = i, s = a - r.node().content.size;
		return s < 0 ? !1 : (n = n.deleteRange(s, o), t?.(n), !0);
	});
	return I(e, {
		displayName: "Command<clearTextInCurrentBlockCommand>",
		group: "Command"
	}), e;
})(), on = /* @__PURE__ */ (() => {
	let e = k("SetBlockType", () => (e) => (t, n) => {
		let { nodeType: r, attrs: i = null } = e ?? {};
		if (!r) return !1;
		let a = t.tr, { from: o, to: s } = a.selection;
		try {
			a.setBlockType(o, s, r, i);
		} catch {
			return !1;
		}
		return n?.(a), !0;
	});
	return I(e, {
		displayName: "Command<setBlockTypeCommand>",
		group: "Command"
	}), e;
})(), sn = /* @__PURE__ */ (() => {
	let e = k("WrapInBlockType", () => (e) => (t, r) => {
		let { nodeType: i, attrs: a = null } = e ?? {};
		if (!i) return !1;
		let o = t.tr;
		try {
			let { $from: e, $to: t } = o.selection, r = e.blockRange(t), s = r && n(r, i, a);
			if (!s) return !1;
			o = o.wrap(r, s);
		} catch {
			return !1;
		}
		return r?.(o), !0;
	});
	return I(e, {
		displayName: "Command<wrapInBlockTypeCommand>",
		group: "Command"
	}), e;
})(), cn = /* @__PURE__ */ (() => {
	let e = k("AddBlockType", () => (e) => (t, n) => {
		let { nodeType: r, attrs: i = null } = e ?? {};
		if (!r) return !1;
		let a = t.tr;
		try {
			let e = r instanceof l ? r : r.createAndFill(i);
			if (!e) return !1;
			a.replaceSelectionWith(e);
		} catch {
			return !1;
		}
		return n?.(a), !0;
	});
	return I(e, {
		displayName: "Command<addBlockTypeCommand>",
		group: "Command"
	}), e;
})(), ln = /* @__PURE__ */ (() => {
	let e = k("SelectTextNearPos", () => (e) => (t, n) => {
		let { pos: r } = e ?? {};
		if (r == null) return !1;
		let i = (e, t, n) => Math.min(Math.max(e, t), n), a = t.tr;
		try {
			let e = t.doc.resolve(i(r, 0, t.doc.content.size));
			a.setSelection(x.near(e));
		} catch {
			return !1;
		}
		return n?.(a.scrollIntoView()), !0;
	});
	return I(e, {
		displayName: "Command<selectTextNearPosCommand>",
		group: "Command"
	}), e;
})(), un = /* @__PURE__ */ (() => {
	let e = k("ToggleBlockquote", (e) => () => (t, n) => {
		let r = q.type(e), { $from: i, $to: a } = t.selection, o = i.blockRange(a, (e) => e.type === r);
		if (!o) return m(r)(t, n);
		let s = c(o);
		return s != null && (n?.(t.tr.lift(o, s).scrollIntoView()), !0);
	});
	return I(e, {
		displayName: "Command<toggleBlockquoteCommand>",
		group: "Blockquote"
	}), e;
})();
function dn(e, t) {
	let { doc: n, selection: r } = e, i;
	if (r.empty) i = ee(r.$from, t);
	else for (let { $from: e, $to: a } of r.ranges) n.nodesBetween(e.pos, a.pos, (e, r) => {
		if (i && r >= i.from) return !1;
		e.isInline && t.isInSet(e.marks) && (i = ee(n.resolve(r), t));
	});
	if (i) return {
		href: String(i.mark.attrs.href ?? ""),
		title: i.mark.attrs.title ?? null,
		from: i.from,
		to: i.to
	};
}
function fn(e, t) {
	let { empty: n, $from: r, ranges: i } = e.selection;
	return n ? r.parent.type.allowsMarkType(t) : i.some((n) => {
		let r = !1;
		return e.doc.nodesBetween(n.$from.pos, n.$to.pos, (e) => {
			if (r) return !1;
			r = e.inlineContent && e.type.allowsMarkType(t);
		}), r;
	});
}
var pn = /* @__PURE__ */ (() => {
	let e = k("SetLink", (e) => (t) => (n, r) => {
		let i = We(t?.href);
		if (!i) return !1;
		let a = H.type(e), { from: o, empty: s, ranges: c } = n.selection;
		if (!fn(n, a)) return !1;
		if (!r) return !0;
		let l = dn(n, a), u = t?.title === void 0 ? l?.title ?? null : t.title, d = a.create({
			href: i,
			title: u
		}), f = n.tr;
		if (!s) for (let { $from: e, $to: t } of c) f.removeMark(e.pos, t.pos, a).addMark(e.pos, t.pos, d);
		else if (l) f.removeMark(l.from, l.to, a).addMark(l.from, l.to, d);
		else {
			let e = t?.text || i;
			f.insertText(e, o).addMark(o, o + e.length, d);
		}
		return r(f.scrollIntoView()), !0;
	});
	return I(e, {
		displayName: "Command<setLinkCommand>",
		group: "Link"
	}), e;
})(), mn = /* @__PURE__ */ (() => {
	let e = k("RemoveLink", (e) => () => (t, n) => {
		let r = H.type(e), i = dn(t, r);
		if (!i) return !1;
		if (!n) return !0;
		let { empty: a, ranges: o } = t.selection, s = t.tr;
		if (a) s.removeMark(i.from, i.to, r);
		else for (let { $from: e, $to: t } of o) s.removeMark(e.pos, t.pos, r);
		return n(s), !0;
	});
	return I(e, {
		displayName: "Command<removeLinkCommand>",
		group: "Link"
	}), e;
})();
function hn(e, t, n, r, i) {
	let a = e.doc.nodeAt(t);
	a && a.forEach((o, s, c) => {
		c < r || c >= i || e.setNodeMarkup(t + 1 + s, void 0, n.itemAttrs(o, c, a));
	});
}
function gn(e, t) {
	return (n, r) => {
		let { $from: i, $to: a } = n.selection, o = i.blockRange(a, (t) => t.firstChild?.type === e);
		if (!o) {
			let o = i.blockRange(a);
			if (!o) return !1;
			let s = n.tr;
			if (!he(r ? s : null, o, t.listType)) return !1;
			if (!r) return !0;
			let { $from: c, $to: l } = s.selection, u = c.blockRange(l, (t) => t.firstChild?.type === e);
			return u && hn(s, c.before(u.depth), t, u.startIndex, u.endIndex), r(s.scrollIntoView()), !0;
		}
		let s = o.parent, c = t.convertList && s.type !== t.listType, l = !c;
		for (let e = o.startIndex; l && e < o.endIndex; e++) l = t.isKind(s.child(e));
		if (l) return j(e)(n, r);
		if (!r) return !0;
		let u = n.tr, d = i.before(o.depth);
		if (c) {
			let e = {};
			for (let n of Object.keys(t.listType.spec.attrs ?? {})) n in s.attrs && (e[n] = s.attrs[n]);
			u.setNodeMarkup(d, t.listType, e), hn(u, d, t, 0, s.childCount);
		} else hn(u, d, t, o.startIndex, o.endIndex);
		return r(u.scrollIntoView()), !0;
	};
}
var _n = [
	"label",
	"listType",
	"spread"
];
function vn(e) {
	let t = e.type.create().attrs;
	return Object.keys(t).every((n) => _n.includes(n) || e.attrs[n] === t[n]);
}
function yn(e, t, n) {
	return {
		...e.type.create().attrs,
		spread: e.attrs.spread,
		listType: t,
		label: n
	};
}
var bn = /* @__PURE__ */ (() => {
	let e = k("ToggleBulletList", (e) => () => gn($.type(e), {
		listType: Z.type(e),
		convertList: !0,
		isKind: vn,
		itemAttrs: (e) => yn(e, "bullet", "•")
	}));
	return I(e, {
		displayName: "Command<toggleBulletListCommand>",
		group: "BulletList"
	}), e;
})(), xn = /* @__PURE__ */ (() => {
	let e = k("ToggleOrderedList", (e) => () => gn($.type(e), {
		listType: Q.type(e),
		convertList: !0,
		isKind: vn,
		itemAttrs: (e, t, n) => yn(e, "ordered", `${Number(n.attrs.order ?? 1) + t}.`)
	}));
	return I(e, {
		displayName: "Command<toggleOrderedListCommand>",
		group: "OrderedList"
	}), e;
})();
function Sn(e, t = e.get(ae).state) {
	let { selection: n } = t, { $from: r } = n, i = n instanceof le ? n.node : r.parent, a = Z.type(e), o = Q.type(e), s = q.type(e), c = null, l = !1;
	for (let e = r.depth; e > 0; e--) {
		let { type: t } = r.node(e);
		if (t === s) l = !0;
		else if (c) continue;
		else t === a ? c = "bullet" : t === o && (c = "ordered");
	}
	return {
		strong: u(t, z.type(e)),
		emphasis: u(t, L.type(e)),
		inlineCode: u(t, V.type(e)),
		link: dn(t, H.type(e)) ?? null,
		block: i.type.name,
		headingLevel: i.type === G.type(e) ? Number(i.attrs.level) : null,
		list: c,
		blockquote: l
	};
}
var Cn = [
	ot,
	gt,
	K,
	ft,
	bt,
	Dt,
	jt,
	Ct,
	wt,
	Ht,
	Rt,
	Gt,
	qt,
	Kt,
	Yt,
	R,
	Re,
	B,
	Ke,
	qe,
	pn,
	mn,
	un,
	bn,
	xn,
	nn,
	rn,
	an,
	on,
	sn,
	cn,
	ln
], wn = /* @__PURE__ */ [
	_t,
	xt,
	Ot,
	pt,
	Xt,
	Ut,
	zt,
	st,
	Ne,
	Be,
	Ie
].flat(), Tn = /* @__PURE__ */ (() => {
	let e = w("remarkAddOrderInList", () => () => (e) => {
		p(e, "list", (e) => {
			if (e.ordered) {
				let t = e.start ?? 1;
				e.children.forEach((e, n) => {
					e.label = n + t;
				});
			}
		});
	});
	return I(e.plugin, {
		displayName: "Remark<remarkAddOrderInListPlugin>",
		group: "Remark"
	}), I(e.options, {
		displayName: "RemarkConfig<remarkAddOrderInListPlugin>",
		group: "Remark"
	}), e;
})(), En = /* @__PURE__ */ (() => {
	let e = w("remarkLineBreak", () => () => (e) => {
		let t = /(?<![\t ])[\t ]*(?:\r?\n|\r)/g;
		p(e, "text", (e, n, r) => {
			if (!e.value || typeof e.value != "string") return;
			let i = [], a = 0;
			t.lastIndex = 0;
			let o = t.exec(e.value);
			for (; o;) {
				let n = o.index;
				a !== n && i.push({
					type: "text",
					value: e.value.slice(a, n)
				}), i.push({
					type: "break",
					data: { isInline: !0 }
				}), a = n + o[0].length, o = t.exec(e.value);
			}
			if (i.length > 0 && r && typeof n == "number") return a < e.value.length && i.push({
				type: "text",
				value: e.value.slice(a)
			}), r.children.splice(n, 1, ...i), n + i.length;
		});
	});
	return I(e.plugin, {
		displayName: "Remark<remarkLineBreak>",
		group: "Remark"
	}), I(e.options, {
		displayName: "RemarkConfig<remarkLineBreak>",
		group: "Remark"
	}), e;
})(), Dn = (e) => e.type === "definition", On = (e) => e.type === "linkReference" || e.type === "imageReference";
function kn(e) {
	if (!e.children?.some(Dn)) return;
	let t = [], n = [];
	p(e, (e) => {
		let r = e.position?.start.offset, i = e.position?.end.offset;
		r != null && i != null && (Dn(e) ? t.push({
			from: r,
			to: i,
			id: e.identifier
		}) : On(e) && n.push({
			offset: r,
			id: e.identifier
		}));
	}), ce(e, {
		detached: t,
		uses: n
	});
}
var An = /* @__PURE__ */ (() => {
	let e = w("remarkInlineLink", () => () => {
		let e = be();
		return (t) => {
			kn(t), e(t);
		};
	});
	return I(e.plugin, {
		displayName: "Remark<remarkInlineLinkPlugin>",
		group: "Remark"
	}), I(e.options, {
		displayName: "RemarkConfig<remarkInlineLinkPlugin>",
		group: "Remark"
	}), e;
})(), jn = (e) => !!e.children, Mn = (e) => e.type === "html";
function Nn(e, t) {
	return n(e, 0, null)[0];
	function n(e, r, i) {
		if (jn(e)) {
			let t = [];
			for (let r = 0, i = e.children.length; r < i; r++) {
				let i = e.children[r];
				if (i) {
					let a = n(i, r, e);
					if (a) for (let e = 0, n = a.length; e < n; e++) {
						let n = a[e];
						n && t.push(n);
					}
				}
			}
			e.children = t;
		}
		return t(e, r, i);
	}
}
var Pn = /* @__PURE__ */ (() => {
	let e = w("remarkHTMLTransformer", (e) => () => (t) => {
		let n = $e(e);
		Nn(t, (e, t, r) => (Mn(e) && r && n.has(r.type) && (e.children = [Te(e)], delete e.value, e.type = "paragraph"), [e]));
	});
	return I(e.plugin, {
		displayName: "Remark<remarkHtmlTransformer>",
		group: "Remark"
	}), I(e.options, {
		displayName: "RemarkConfig<remarkHtmlTransformer>",
		group: "Remark"
	}), e;
})(), Fn = /* @__PURE__ */ (() => {
	let e = A(() => {
		let e = !1, t = new g("MILKDOWN_INLINE_NODES_CURSOR"), n = new v({
			key: t,
			state: {
				init() {
					return !1;
				},
				apply(e) {
					if (!e.selection.empty) return !1;
					let t = e.selection.$from, n = t.nodeBefore, r = t.nodeAfter;
					return !!(n && r && n.isInline && !n.isText && r.isInline && !r.isText);
				}
			},
			props: {
				handleDOMEvents: {
					compositionend: (t, r) => e ? (e = !1, requestAnimationFrame(() => {
						if (n.getState(t.state)) {
							let e = t.state.selection.from;
							r.preventDefault(), t.dispatch(t.state.tr.insertText(r.data || "", e));
						}
					}), !0) : !1,
					compositionstart: (t) => (n.getState(t.state) && (e = !0), !1),
					beforeinput: (t, r) => {
						if (n.getState(t.state) && r instanceof InputEvent && r.data && !e) {
							let e = t.state.selection.from;
							return r.preventDefault(), t.dispatch(t.state.tr.insertText(r.data || "", e)), !0;
						}
						return !1;
					}
				},
				decorations(e) {
					if (n.getState(e)) {
						let t = e.selection.$from.pos, n = document.createElement("span"), r = o.widget(t, n, { side: -1 }), i = document.createElement("span"), a = o.widget(t, i);
						return setTimeout(() => {
							n.contentEditable = "true", i.contentEditable = "true";
						}), d.create(e.doc, [r, a]);
					}
					return d.empty;
				}
			}
		});
		return n;
	});
	return I(e, {
		displayName: "Prose<inlineNodesCursorPlugin>",
		group: "Prose"
	}), e;
})(), In = /* @__PURE__ */ (() => {
	let e = A((e) => new v({
		key: new g("MILKDOWN_HARDBREAK_MARKS"),
		appendTransaction: (t, n, r) => {
			if (!t.length) return;
			let i = Et.type(e), a;
			return t.forEach((e, n) => {
				e.steps.forEach((e, o) => {
					if (!(e instanceof ie)) return;
					let s = (e, r) => t.slice(n).reduce((e, t, n) => (n === 0 ? t.mapping.slice(o + 1) : t.mapping).map(e, r), e), c = s(e.from, -1), l = s(e.to, 1);
					r.doc.nodesBetween(c, l, (e, t) => {
						e.type !== i || e.attrs.isInline || e.marks.length && (a ??= r.tr, a.setNodeMarkup(t, i, e.attrs, []));
					});
				});
			}), a;
		}
	}));
	return I(e, {
		displayName: "Prose<hardbreakClearMarkPlugin>",
		group: "Hardbreak"
	}), e;
})(), Ln = /* @__PURE__ */ (() => {
	let e = pe(["table", "code_block"], "hardbreakFilterNodes");
	return I(e, {
		displayName: "Ctx<hardbreakFilterNodes>",
		group: "Hardbreak"
	}), e;
})(), Rn = /* @__PURE__ */ (() => {
	let e = A((e) => {
		let n = e.get(Ln.key);
		return new v({
			key: new g("MILKDOWN_HARDBREAK_FILTER"),
			filterTransaction: (e, r) => {
				let i = e.getMeta("hardbreak"), [a] = e.steps;
				if (i && a instanceof t) {
					let e = r.doc.resolve(a.from), t = e.depth, i = !0;
					for (; t > 0;) n.includes(e.node(t).type.name) && (i = !1), t--;
					return i;
				}
				return !0;
			}
		});
	});
	return I(e, {
		displayName: "Prose<hardbreakFilterPlugin>",
		group: "Hardbreak"
	}), e;
})(), zn = /* @__PURE__ */ (() => {
	let e = A((e) => {
		let t = new g("MILKDOWN_HEADING_ID"), n = (n) => {
			if (n.composing) return;
			let r = e.get(W.key), i = n.state.tr.setMeta("addToHistory", !1), a = !1, o = {};
			n.state.doc.descendants((n, s) => {
				if (n.type === G.type(e)) {
					if (n.textContent.trim().length === 0) return;
					let e = n.attrs, c = r(n);
					o[c] ? (o[c] += 1, c += `-#${o[c]}`) : o[c] = 1, e.id !== c && (a = !0, i.setMeta(t, !0).setNodeMarkup(s, void 0, {
						...e,
						id: c
					}));
				}
			}), a && n.dispatch(i);
		};
		return new v({
			key: t,
			view: (e) => (n(e), { update: (e, t) => {
				e.state.doc.eq(t.doc) || n(e);
			} })
		});
	});
	return I(e, {
		displayName: "Prose<syncHeadingIdPlugin>",
		group: "Heading"
	}), e;
})(), Bn = /* @__PURE__ */ (() => {
	let e = A((e) => new v({
		key: new g("MILKDOWN_KEEP_LIST_ORDER"),
		appendTransaction: (t, n, r) => {
			if (!r.selection || t.some((e) => e.getMeta("addToHistory") === !1 || !e.isGeneric)) return null;
			let i = Q.type(e), a = Z.type(e), o = $.type(e), s = (e, t, n = 1) => {
				let r = !1, i = `${t + n}.`;
				return e.label !== i && (e.label = i, r = !0), r;
			}, c = r.tr, l = !1;
			return r.doc.descendants((e, t, n, r) => {
				if (e.type === a) {
					let n = e.maybeChild(0);
					n?.type === o && n.attrs.listType === "ordered" && (l = !0, c.setNodeMarkup(t, i, { spread: !0 }), e.descendants((e, n, r, i) => {
						if (e.type === o) {
							let r = { ...e.attrs };
							(s(r, i) || r.listType !== "ordered") && (r.listType = "ordered", c = c.setNodeMarkup(t + 1 + n, void 0, r));
						}
						return !1;
					}));
				} else if (e.type === o && n?.type === i) {
					let i = { ...e.attrs }, a = !1;
					i.listType !== "ordered" && (i.listType = "ordered", a = !0), n?.maybeChild(0) && (a = s(i, r, n?.attrs.order ?? 1)), a && (c = c.setNodeMarkup(t, void 0, i), l = !0);
				}
			}), l ? c.setMeta("addToHistory", !1) : null;
		}
	}));
	return I(e, {
		displayName: "Prose<syncListOrderPlugin>",
		group: "Prose"
	}), e;
})(), Vn = /* @__PURE__ */ [
	Ze,
	Tn,
	An,
	En,
	Pn,
	Ft,
	it
].flat(), Hn = /* @__PURE__ */ [
	$t,
	en,
	tn,
	Cn,
	wn,
	/* @__PURE__ */ [/* @__PURE__ */ [
		In,
		Ln,
		Rn,
		Fn,
		zn,
		Bn
	].flat(), Vn].flat()
].flat();
export { un as C, gn as D, Re as E, xn as O, zn as S, R as T, We as _, Ne as a, pn as b, W as c, Y as d, Be as f, U as g, $ as h, Hn as i, B as k, G as l, H as m, Z as n, Sn as o, rn as p, J as r, ut as s, cn as t, X as u, ln as v, bn as w, Ie as x, on as y };
