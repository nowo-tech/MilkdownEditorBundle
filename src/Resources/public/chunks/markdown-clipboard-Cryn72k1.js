import { At as e, E as t, Mt as n, P as r, Pt as i, Rt as a, V as o, jt as s } from "./lib-DjsgQUR_.js";
import { u as c } from "./lib-D8lPGthu.js";
import { r as l, t as u } from "./host-BC1hQcWv.js";
import { i as d } from "./runtime-CGRvsWQU.js";
// src/Resources/assets/src/commands/markdown-clipboard.ts
var f = /* @__PURE__ */ new Set([
	"HTML",
	"HEAD",
	"BODY",
	"META",
	"TITLE",
	"STYLE",
	"DIV",
	"P",
	"BR",
	"PRE",
	"CODE",
	"SPAN"
]), p = [
	/^ {0,3}#{1,6}[ \t]+\S/m,
	/^ {0,3}(?:[-*+]|\d{1,9}[.)])[ \t]+\S/m,
	/\*\*[^*\n]+\*\*|__[^_\n]+__/,
	/\[[^\]\n]+\]\([^)\s]+\)/,
	/^ {0,3}(?:`{3,}|~{3,})/m,
	/^ {0,3}\|?(?:[ \t]*:?-{3,}:?[ \t]*\|)+/m,
	/^ {0,3}>[ \t]?\S/m
];
function m(e) {
	return [...new DOMParser().parseFromString(e, "text/html").querySelectorAll("*")].every((e) => f.has(e.tagName));
}
function h(e) {
	return p.some((t) => t.test(e));
}
function g(e) {
	return {
		parse: (n) => {
			try {
				let r = e.get(t)(n);
				return r instanceof i ? r : null;
			} catch {
				return null;
			}
		},
		serialize: (t) => e.get(r)(t),
		get hostSchemes() {
			return e.get(d.key).hostSchemes;
		}
	};
}
function _(t) {
	let n = document.createElement("div");
	return n.append(s.fromSchema(t.type.schema).serializeFragment(t.content, { document })), e.fromSchema(t.type.schema).parse(n);
}
var v = /* @__PURE__ */ new Set([
	"http",
	"https",
	"mailto",
	"tel"
]);
function y(e) {
	if (typeof e != "string") return !0;
	let t = e.replace(/[\u0000-\u0020]+/g, ""), n = /^([a-z][a-z0-9+.-]*):/i.exec(t)?.[1];
	return n === void 0 || v.has(n.toLowerCase());
}
var b = (e) => (t) => {
	if (y(t)) return !0;
	let n = typeof t == "string" ? /^[ \t\n\v\f\r]*([a-z][a-z0-9+.-]*):/i.exec(t)?.[1]?.toLowerCase() : void 0;
	return n !== void 0 && !u.has(n) && l(t, e);
};
function x(e, t = y) {
	let r = [], i = (e) => t(e.attrs.href) ? e : e.type.create({
		...e.attrs,
		href: ""
	});
	return e.forEach((e) => {
		let n = e.marks.map(i);
		if (e.isText) {
			r.push(e.mark(n));
			return;
		}
		let a = t(e.attrs.src) ? e.attrs : {
			...e.attrs,
			src: ""
		};
		r.push(e.type.create(a, x(e.content, t), n));
	}), n.from(r);
}
var S = (e, t = {}) => new a(x(e.content, b(t)), e.openStart, e.openEnd), C = (e) => e.selection.$from.parent.type.spec.code === !0;
function w(e, t, n) {
	if (n === "") return !1;
	if (C(e.state)) return e.dispatch(e.state.tr.insertText(n).scrollIntoView()), !0;
	let r = t.parse(n);
	if (!r || r.content.size === 0) return !1;
	let i = r.type.create(r.attrs, x(_(r).content, b(t.hostSchemes ?? {}))), o = i.childCount === 1 && i.firstChild.type.name === "paragraph";
	return e.dispatch(e.state.tr.replaceSelection(o ? a.maxOpen(i.content) : new a(i.content, 0, 0)).scrollIntoView()), !0;
}
function T(e, t) {
	let { from: n, to: r, empty: i } = e.selection;
	return i ? "" : t.serialize(e.doc.cut(n, r));
}
function E(e) {
	return (t, n) => {
		let r = n.clipboardData;
		if (!r || !t.editable || C(t.state)) return !1;
		let i = r.getData("text/html"), a = r.getData("text/plain");
		return i === "" ? a !== "" && w(t, e, a) : !h(a) || !m(i) ? !1 : w(t, e, a);
	};
}
async function D(e, t, n) {
	let r = await n.readText?.() ?? "", i = e.editable && w(e, t, r);
	return e.focus(), i;
}
async function O(e, t, n) {
	let r = T(e, t);
	if (r === "" || !n.writeText) return !1;
	try {
		return await n.writeText(r), !0;
	} catch {
		return !1;
	}
}
var k = () => typeof navigator < "u" && navigator.clipboard ? navigator.clipboard : {};
function A(e, t = k) {
	return c((n) => {
		let r = g(n), i = (n) => !n.selection.empty && (O(n, r, t()).then((t) => e(t ? "clipboard.copied_markdown" : "clipboard.copy_failed", !t)), !0);
		return o({
			"Mod-Alt-v": (e, n, i) => i?.editable ? (D(i, r, t()), !0) : !1,
			"Mod-Alt-Shift-C": i,
			"Mod-Alt-Shift-c": i
		});
	});
}
export { k as browserClipboard, x as cleanFragment, S as cleanPasted, O as copyMarkdown, w as insertMarkdown, y as isSafePastedUrl, m as isTextWrapper, h as looksLikeMarkdown, A as markdownClipboardPlugin, g as markdownIo, b as pasteCheckFor, D as pasteMarkdown, T as selectionMarkdown, E as smartPaste, _ as throughSchema };
