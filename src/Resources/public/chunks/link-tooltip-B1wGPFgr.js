import { $t as e, Bt as t, Ht as n, J as r, K as i, Kt as a, L as o, Pt as s, Q as c, Qt as l, R as u, U as d, Ut as f, Wt as p, Xt as m, Yt as h, Zt as g, _n as _, _t as v, an as y, cn as ee, dn as te, en as b, et as ne, g as x, gt as S, ht as re, in as C, jt as ie, l as w, ln as ae, nn as oe, nt as se, on as T, q as ce, rn as E, rt as le, sn as ue, tn as de, ut as fe, yt as pe } from "./lib-LPSyW7Ii.js";
import { a as me, c as D, d as he, i as ge, l as _e, m as ve, n as ye, p as be, r as xe, t as O, u as Se, v as Ce } from "./lib-VYXQzIIN.js";
import { _ as k, c as we, d as A, g as Te, h as Ee, l as De, o as Oe, s as ke, u as Ae, y as je } from "./floating-ui.dom-0Gnx_Hgk.js";
import { a as Me, n as Ne, r as Pe } from "./lib-xRxYqtaf.js";
import { D as Fe, _ as Ie, b as Le, g as Re, h as ze, m as Be, n as Ve, o as He } from "./lib-DvW-SoJ_.js";
import { _ as Ue, c as We, d as Ge, f as Ke, g as qe, h as Je, i as Ye, l as Xe, m as Ze, n as Qe, p as $e, r as et, s as tt, t as nt, u as rt, v as it } from "./dist-DBQUpvo3.js";
// node_modules/.pnpm/@milkdown+components@7.25.0_@codemirror+language@6.13.1_@codemirror+state@6.7.6_@codemi_51917610027e2cbc8aeb8245361f259c/node_modules/@milkdown/components/lib/image-block/index.js
var at = Object.defineProperty, ot = Object.getOwnPropertySymbols, st = Object.prototype.hasOwnProperty, ct = Object.prototype.propertyIsEnumerable, lt = (e, t, n) => t in e ? at(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, ut = (e, t) => {
	for (var n in t ||= {}) st.call(t, n) && lt(e, n, t[n]);
	if (ot) for (var n of ot(t)) ct.call(t, n) && lt(e, n, t[n]);
	return e;
};
function dt(e, t) {
	return Object.assign(e, { meta: ut({ package: "@milkdown/components" }, t) }), e;
}
var ft = ye({
	imageIcon: "🌌",
	captionIcon: "💬",
	uploadButton: "Upload file",
	confirmButton: "Confirm ⏎",
	uploadPlaceholderText: "or paste the image link ...",
	captionPlaceholderText: "Image caption",
	onUpload: (e) => Promise.resolve(URL.createObjectURL(e))
}, "imageBlockConfigCtx");
dt(ft, {
	displayName: "Config<image-block>",
	group: "ImageBlock"
});
function pt(e) {
	return n(e, "paragraph", (e, t, n) => {
		if (e.children?.length !== 1) return;
		let r = e.children?.[0];
		if (!r || r.type !== "image") return;
		let { url: i, alt: a, title: o } = r, s = {
			type: "image-block",
			url: i,
			alt: a,
			title: o,
			position: e.position
		};
		n.children.splice(t, 1, s);
	});
}
var mt = he("remark-image-block", () => () => pt);
dt(mt.plugin, {
	displayName: "Remark<remarkImageBlock>",
	group: "ImageBlock"
}), dt(mt.options, {
	displayName: "RemarkConfig<remarkImageBlock>",
	group: "ImageBlock"
});
var ht = 1, gt = ht.toFixed(2), _t = /^\d+\.\d+$/, vt = /^\d+\.\d{2}$/;
function yt(e) {
	let t = e.toFixed(2);
	return vt.test(t) && Number(t) > 0 ? t : null;
}
function bt(e) {
	let t = yt(e);
	return t === null || t === gt;
}
function xt(e) {
	if (_t.test(e)) {
		let t = yt(Number(e));
		return {
			alt: null,
			ratio: t === null ? ht : Number(t)
		};
	}
	let t = e.lastIndexOf("|");
	if (t !== -1) {
		let n = e.slice(t + 1);
		if (vt.test(n) && yt(Number(n)) !== null) return {
			alt: e.slice(0, t),
			ratio: Number(n)
		};
	}
	return {
		alt: e,
		ratio: ht
	};
}
function St({ alt: e, ratio: t }) {
	let n = yt(t) ?? gt;
	return e === null ? n : n === gt ? xt(e).alt === e ? e : `${e}|${gt}` : `${e}|${n}`;
}
var Ct = Object.defineProperty, wt = Object.getOwnPropertySymbols, Tt = Object.prototype.hasOwnProperty, Et = Object.prototype.propertyIsEnumerable, Dt = (e, t, n) => t in e ? Ct(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Ot = (e, t) => {
	for (var n in t ||= {}) Tt.call(t, n) && Dt(e, n, t[n]);
	if (wt) for (var n of wt(t)) Et.call(t, n) && Dt(e, n, t[n]);
	return e;
}, kt = "image-block", At = D("image-block", () => ({
	inline: !1,
	group: "block",
	selectable: !0,
	draggable: !0,
	isolating: !0,
	marks: "",
	atom: !0,
	priority: 100,
	attrs: {
		src: {
			default: "",
			validate: "string"
		},
		alt: {
			default: null,
			validate: "string|null"
		},
		caption: {
			default: "",
			validate: "string"
		},
		ratio: {
			default: 1,
			validate: "number"
		}
	},
	parseDOM: [{
		tag: `img[data-type="${kt}"]`,
		getAttrs: (e) => {
			if (!(e instanceof HTMLElement)) throw _(e);
			return {
				src: e.getAttribute("src") || "",
				alt: e.getAttribute("alt"),
				caption: e.getAttribute("caption") || "",
				ratio: Number(e.getAttribute("ratio") ?? 1)
			};
		}
	}],
	toDOM: (e) => ["img", Ot({ "data-type": kt }, e.attrs)],
	parseMarkdown: {
		match: ({ type: e }) => e === "image-block",
		runner: (e, t, n) => {
			let r = t.url, i = t.title ?? "", { alt: a, ratio: o } = xt(t.alt ?? "");
			e.addNode(n, {
				src: r,
				alt: a,
				caption: i,
				ratio: o
			});
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === "image-block",
		runner: (e, t) => {
			e.openNode("paragraph"), e.addNode("image", void 0, void 0, {
				title: t.attrs.caption,
				url: t.attrs.src,
				alt: St({
					alt: t.attrs.alt,
					ratio: Number.parseFloat(t.attrs.ratio)
				})
			}), e.closeNode();
		}
	}
}));
dt(At.node, {
	displayName: "NodeSchema<image-block>",
	group: "ImageBlock"
});
function jt(e, t) {
	let n;
	return (r) => {
		if (r === n) return !0;
		if (n) return !1;
		if (n = r, !t || !r) return e.value = r, !0;
		let i = t(r);
		return typeof i == "string" ? (e.value = i, !0) : (i.then((t) => {
			e.value = t;
		}).catch((t) => {
			console.error(t), e.value = r;
		}), !0);
	};
}
var Mt = Ce("abcdefghijklmnopqrstuvwxyz0123456789", 8);
function Nt(e) {
	return `${e}-${Mt()}`;
}
function Pt({ icon: e, class: t, onClick: n }) {
	return /* @__PURE__ */ A("span", {
		class: Oe("milkdown-icon", t),
		onPointerdown: n,
		innerHTML: e ? je.sanitize(e.trim()) : void 0
	});
}
Pt.props = {
	icon: {
		type: String,
		required: !1
	},
	class: {
		type: String,
		required: !1
	},
	onClick: {
		type: Function,
		required: !1
	}
};
var Ft = Ae({
	props: {
		src: {
			type: Object,
			required: !0
		},
		selected: {
			type: Object,
			required: !0
		},
		readonly: {
			type: Object,
			required: !0
		},
		setLink: {
			type: Function,
			required: !0
		},
		imageIcon: {
			type: String,
			required: !1
		},
		uploadButton: {
			type: String,
			required: !1
		},
		confirmButton: {
			type: String,
			required: !1
		},
		uploadPlaceholderText: {
			type: String,
			required: !1
		},
		onUpload: {
			type: Function,
			required: !0
		},
		onImageLoadError: {
			type: Function,
			required: !1
		}
	},
	setup({ readonly: e, src: t, setLink: n, onUpload: r, imageIcon: i, uploadButton: a, confirmButton: o, uploadPlaceholderText: s, className: c, onImageLoadError: l }) {
		let u = k(!1), d = k(), f = k(t.value ?? ""), p = Nt("milkdown-image-link"), m = Nt("milkdown-image-upload"), h = k(t.value?.length !== 0), g = (e) => {
			let t = e.target.value;
			h.value = t.length !== 0, f.value = t;
		}, _ = (e) => {
			e.key === "Enter" && n(d.value?.value ?? "");
		}, v = () => {
			n(d.value?.value ?? "");
		}, y = (e) => {
			let t = e.target.files?.[0];
			t && r(t).then((e) => {
				e && (n(e), h.value = !0);
			}).catch((e) => {
				console.error("An error occurred while uploading image"), console.error(e);
			});
		};
		return () => /* @__PURE__ */ A("div", { class: Oe("image-edit", c) }, /* @__PURE__ */ A(Pt, {
			icon: i,
			class: "image-icon"
		}), /* @__PURE__ */ A("div", { class: Oe("link-importer", u.value && "focus") }, /* @__PURE__ */ A("input", {
			id: p,
			ref: d,
			draggable: "true",
			onDragstart: (e) => {
				e.preventDefault(), e.stopPropagation();
			},
			disabled: e.value,
			class: "link-input-area",
			value: f.value,
			onInput: g,
			onKeydown: _,
			onFocus: () => u.value = !0,
			onBlur: () => u.value = !1
		}), !h.value && /* @__PURE__ */ A("div", { class: "placeholder" }, /* @__PURE__ */ A("input", {
			disabled: e.value,
			class: "hidden",
			id: m,
			type: "file",
			accept: "image/*",
			onChange: y
		}), /* @__PURE__ */ A("label", {
			class: "uploader",
			for: m
		}, /* @__PURE__ */ A(Pt, { icon: a })), /* @__PURE__ */ A("span", {
			class: "text",
			onClick: () => d.value?.focus()
		}, s))), f.value && /* @__PURE__ */ A(we, null, /* @__PURE__ */ A("div", { class: "image-preview" }, /* @__PURE__ */ A("img", {
			src: f.value,
			alt: "",
			onError: (e) => Promise.resolve(l?.(e)).catch(() => {})
		})), /* @__PURE__ */ A("div", {
			class: "confirm",
			onClick: () => v()
		}, /* @__PURE__ */ A(Pt, { icon: o }))));
	}
}), It = Ae({
	props: {
		src: {
			type: Object,
			required: !0
		},
		alt: {
			type: Object,
			required: !0
		},
		caption: {
			type: Object,
			required: !0
		},
		ratio: {
			type: Object,
			required: !0
		},
		selected: {
			type: Object,
			required: !0
		},
		readonly: {
			type: Object,
			required: !0
		},
		setAttr: {
			type: Function,
			required: !0
		},
		config: {
			type: Object,
			required: !0
		}
	},
	setup({ src: e, alt: t, caption: n, ratio: r, readonly: i, setAttr: a, config: o }) {
		let s = k(), c = k(), l = k(!!n.value?.length), u = Nt("milkdown-image-caption"), d = k(0), f = () => {
			let e = s.value;
			if (!e) return;
			let t = e.closest(".milkdown-image-block");
			if (!t) return;
			let n = t.getBoundingClientRect().width;
			if (!n) return;
			o.maxWidth && o.maxWidth < n && (n = o.maxWidth);
			let i = e.naturalHeight, a = e.naturalWidth, c = a < n ? i : i / a * n;
			o.maxHeight && c > o.maxHeight && (c = o.maxHeight);
			let l = (c * (r.value ?? 1)).toFixed(2);
			e.dataset.origin = c.toFixed(2), e.dataset.height = l, e.style.height = `${l}px`, o.maxWidth && (e.style.maxWidth = `${o.maxWidth}px`);
		}, p = (e) => {
			e.preventDefault(), e.stopPropagation(), i.value || (l.value = !l.value);
		}, m = (e) => {
			let t = e.target.value;
			d.value && window.clearTimeout(d.value), d.value = window.setTimeout(() => {
				a("caption", t);
			}, 1e3);
		}, h = (e) => {
			let t = e.target.value;
			d.value &&= (window.clearTimeout(d.value), 0), a("caption", t);
		}, g = (e) => {
			e.preventDefault();
			let t = s.value;
			if (!t) return;
			let n = t.getBoundingClientRect().top, r = e.clientY - n;
			r < 100 && (r = 100), o.maxHeight && r > o.maxHeight && (r = o.maxHeight);
			let i = Number(r).toFixed(2);
			t.dataset.height = i, t.style.height = `${i}px`;
		}, _ = () => {
			window.removeEventListener("pointermove", g), window.removeEventListener("pointerup", _);
			let e = s.value;
			if (!e) return;
			let t = Number(e.dataset.origin), n = Number(e.dataset.height), r = Number.parseFloat(Number(n / t).toFixed(2));
			Number.isNaN(r) || a("ratio", r);
		}, v = (e) => {
			i.value || (e.preventDefault(), e.stopPropagation(), window.addEventListener("pointermove", g), window.addEventListener("pointerup", _));
		};
		return () => /* @__PURE__ */ A(we, null, /* @__PURE__ */ A("div", { class: "image-wrapper" }, /* @__PURE__ */ A("div", { class: "operation" }, /* @__PURE__ */ A("div", {
			class: "operation-item",
			onPointerdown: p
		}, /* @__PURE__ */ A(Pt, { icon: o.captionIcon }))), /* @__PURE__ */ A("img", {
			ref: s,
			"data-type": kt,
			onLoad: f,
			src: e.value,
			alt: t.value || n.value,
			onError: (e) => Promise.resolve(o.onImageLoadError?.call(o, e)).catch(() => {})
		}), /* @__PURE__ */ A("div", {
			ref: c,
			class: "image-resize-handle",
			onPointerdown: v
		})), l.value && /* @__PURE__ */ A("input", {
			id: u,
			draggable: "true",
			onDragstart: (e) => {
				e.preventDefault(), e.stopPropagation();
			},
			class: "caption-input",
			placeholder: o?.captionPlaceholderText,
			onInput: m,
			onBlur: h,
			value: n.value
		}));
	}
}), Lt = Object.defineProperty, Rt = Object.getOwnPropertySymbols, zt = Object.prototype.hasOwnProperty, Bt = Object.prototype.propertyIsEnumerable, Vt = (e, t, n) => t in e ? Lt(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Ht = (e, t) => {
	for (var n in t ||= {}) zt.call(t, n) && Vt(e, n, t[n]);
	if (Rt) for (var n of Rt(t)) Bt.call(t, n) && Vt(e, n, t[n]);
	return e;
}, Ut = Ae({
	props: {
		src: {
			type: Object,
			required: !0
		},
		alt: {
			type: Object,
			required: !0
		},
		caption: {
			type: Object,
			required: !0
		},
		ratio: {
			type: Object,
			required: !0
		},
		selected: {
			type: Object,
			required: !0
		},
		readonly: {
			type: Object,
			required: !0
		},
		setAttr: {
			type: Function,
			required: !0
		},
		config: {
			type: Object,
			required: !0
		}
	},
	setup(e) {
		let { src: t } = e;
		return () => t.value?.length ? /* @__PURE__ */ A(It, Ht({}, e)) : /* @__PURE__ */ A(Ft, {
			src: e.src,
			selected: e.selected,
			readonly: e.readonly,
			setLink: (t) => e.setAttr("src", t),
			imageIcon: e.config.imageIcon,
			uploadButton: e.config.uploadButton,
			confirmButton: e.config.confirmButton,
			uploadPlaceholderText: e.config.uploadPlaceholderText,
			onUpload: e.config.onUpload,
			onImageLoadError: e.config.onImageLoadError
		});
	}
}), Wt = ve(At.node, (e) => (t, n, r) => {
	let i = k(t.attrs.src), a = k(t.attrs.alt), o = k(t.attrs.caption), s = k(t.attrs.ratio), c = k(!1), l = k(!n.editable), u = (e, t) => {
		if (!n.editable) return;
		let i = r();
		if (i == null) return;
		let a = n.state.doc.nodeAt(i);
		if (e === "ratio" && a?.attrs.ratio === t) return;
		let o = n.state.tr.setNodeAttribute(i, e, e === "src" ? je.sanitize(t) : t);
		e === "ratio" && a?.attrs.alt === "" && !bt(t) && o.setNodeAttribute(i, "alt", null), n.dispatch(o);
	}, d = e.get(ft.key), f = ke(Ut, {
		src: i,
		alt: a,
		caption: o,
		ratio: s,
		selected: c,
		readonly: l,
		setAttr: u,
		config: d
	}), p = document.createElement("div");
	p.className = "milkdown-image-block";
	let m = Te(() => {
		c.value ? p.classList.add("selected") : p.classList.remove("selected");
	}), h = jt(i, d.proxyDomURL), g = (e) => {
		s.value = e.attrs.ratio, a.value = e.attrs.alt, o.value = e.attrs.caption, l.value = !n.editable;
	};
	return h(t.attrs.src), g(t), f.mount(p), {
		dom: p,
		update: (e) => e.type !== t.type || !h(e.attrs.src) ? !1 : (g(e), !0),
		stopEvent: (e) => e.target instanceof HTMLInputElement,
		selectNode: () => {
			c.value = !0;
		},
		deselectNode: () => {
			c.value = !1;
		},
		destroy: () => {
			m(), f.unmount(), p.remove();
		}
	};
});
dt(Wt, {
	displayName: "NodeView<image-block>",
	group: "ImageBlock"
}), [
	mt,
	At,
	Wt,
	ft
].flat();
// node_modules/.pnpm/prosemirror-safari-ime-span@1.0.4/node_modules/prosemirror-safari-ime-span/dist/index.js
var Gt = typeof navigator < "u" ? navigator : null, Kt = Gt && Gt.userAgent || "", qt = /Edge\/(\d+)/.exec(Kt), Jt = /MSIE \d/.exec(Kt), Yt = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Kt), Xt = !(Jt || Yt || qt) && !!Gt && /Apple Computer/.test(Gt.vendor), Zt = new S("safari-ime-span"), Qt = !1, $t = {
	key: Zt,
	props: {
		decorations: tn,
		handleDOMEvents: {
			compositionstart: () => {
				Qt = !0;
			},
			compositionend: () => {
				Qt = !1;
			}
		}
	},
	view: () => ({ update: en })
};
function en(e) {
	Qt && e.dom.offsetHeight;
}
function tn(e) {
	let { $from: t, $to: n, to: r } = e.selection;
	if (Qt && t.sameParent(n)) {
		let t = o.widget(r, nn, {
			ignoreSelection: !0,
			key: "safari-ime-span"
		});
		return u.create(e.doc, [t]);
	}
}
function nn(e) {
	let t = e.dom.ownerDocument.createElement("span");
	return t.className = "ProseMirror-safari-ime-span", t;
}
var rn = new re(Xt ? $t : { key: Zt });
// node_modules/.pnpm/ccount@2.0.1/node_modules/ccount/index.js
function an(e, t) {
	let n = String(e);
	if (typeof t != "string") throw TypeError("Expected character");
	let r = 0, i = n.indexOf(t);
	for (; i !== -1;) r++, i = n.indexOf(t, i + t.length);
	return r;
}
// node_modules/.pnpm/escape-string-regexp@5.0.0/node_modules/escape-string-regexp/index.js
function on(e) {
	if (typeof e != "string") throw TypeError("Expected a string");
	return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}
// node_modules/.pnpm/mdast-util-find-and-replace@3.0.5/node_modules/mdast-util-find-and-replace/lib/index.js
function sn(e, t, n) {
	let r = a((n || {}).ignore || []), i = cn(t), o = -1;
	for (; ++o < i.length;) p(e, s);
	function s(e, t, n) {
		if (e.type === "text" && typeof n == "number") return c(e, t, n);
		if (r(e, n, t[t.length - 1])) return f;
	}
	function c(e, t, n) {
		let r = t[t.length - 1], a = i[o][0], s = i[o][1], c = 0, l = !1, u = [];
		a.lastIndex = 0;
		let d = a.exec(e.value);
		for (; d;) {
			let n = d.index, r = {
				index: d.index,
				input: d.input,
				stack: [...t, e]
			}, i = s(...d, r);
			if (typeof i == "string" && (i = i.length > 0 ? {
				type: "text",
				value: i
			} : void 0), i !== !1) {
				if (c !== n && f({
					type: "text",
					value: e.value.slice(c, n)
				}), Array.isArray(i)) for (let e of i) f(e);
				else i && f(i);
				c = n + d[0].length, l = !0;
			}
			if (i === !1 || d[0].length === 0) {
				let t = e.value.codePointAt(n) || 0;
				a.lastIndex = n + (/[uv]/.test(a.flags) && t > 65535 ? 2 : 1);
			}
			if (!a.global) break;
			d = a.exec(e.value);
		}
		return l ? (c < e.value.length && f({
			type: "text",
			value: e.value.slice(c)
		}), r.children.splice(n, 1, ...u)) : u = [e], n + u.length;
		function f(e) {
			let t = u[u.length - 1];
			t && t.type === "text" && e.type === "text" ? t.value += e.value : u.push(e);
		}
	}
}
function cn(e) {
	if (!Array.isArray(e)) throw TypeError("Expected find and replace tuple or list of tuples");
	let t = [], n = !e[0] || Array.isArray(e[0]) ? e : [e], r = -1;
	for (; ++r < n.length;) {
		let e = n[r];
		t.push([ln(e[0]), un(e[1])]);
	}
	return t;
}
function ln(e) {
	return typeof e == "string" ? new RegExp(on(e), "g") : e;
}
function un(e) {
	return typeof e == "function" ? e : function() {
		return e;
	};
}
// node_modules/.pnpm/mdast-util-gfm-autolink-literal@2.1.2/node_modules/mdast-util-gfm-autolink-literal/lib/index.js
var dn = "phrasing", fn = [
	"autolink",
	"link",
	"image",
	"label"
];
function pn() {
	return {
		transforms: [xn],
		enter: {
			literalAutolink: hn,
			literalAutolinkEmail: gn,
			literalAutolinkHttp: gn,
			literalAutolinkWww: gn
		},
		exit: {
			literalAutolink: bn,
			literalAutolinkEmail: yn,
			literalAutolinkHttp: _n,
			literalAutolinkWww: vn
		}
	};
}
function mn() {
	return { unsafe: [
		{
			character: "@",
			before: "[+\\-.\\w]",
			after: "[\\-.\\w]",
			inConstruct: dn,
			notInConstruct: fn
		},
		{
			character: ".",
			before: "[Ww]{3}",
			inConstruct: dn,
			notInConstruct: fn
		},
		{
			character: ":",
			before: "[PSps]",
			after: "\\/",
			inConstruct: dn,
			notInConstruct: fn
		}
	] };
}
function hn(e) {
	this.enter({
		type: "link",
		title: null,
		url: "",
		children: [],
		position: void 0
	}, e);
}
function gn(e) {
	this.config.enter.autolinkProtocol.call(this, e);
}
function _n(e) {
	this.config.exit.autolinkProtocol.call(this, e);
}
function vn(e) {
	this.config.exit.data.call(this, e);
	let t = this.stack[this.stack.length - 1];
	t.type, t.url = "http://" + this.sliceSerialize(e);
}
function yn(e) {
	this.config.exit.autolinkEmail.call(this, e);
}
function bn(e) {
	this.exit(e);
}
function xn(e) {
	sn(e, [
		[/(?<![\da-z])(https?:\/\/|www(?=\.))([\w-]*\.[\w\-.]*)([^\t\n\r ]*)/gi, Sn],
		[/(?<![\w+\-.@])xmpp:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)(\/(?:[\w\-/]|\.(?=[\dA-Za-z]))*)?/g, Tn],
		[/(?<![\w+\-.@])mailto:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g, wn],
		[/(?<![\w+\-.]|(?:^|[^\d@A-Za-z])(?:mailto|xmpp):)([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g, Cn]
	], { ignore: ["link", "linkReference"] });
}
function Sn(e, t, n, r, i) {
	if (!On(i)) return !1;
	let a = "";
	if (/^w/i.test(t) && (n = t + n, t = "", a = "http://"), y(n.charCodeAt(0)) || !En(n)) return !1;
	let o = Dn(n + r), s = {
		type: "link",
		title: null,
		url: a + t + o[0],
		children: [{
			type: "text",
			value: t + o[0],
			position: void 0
		}],
		position: void 0
	};
	return o[1] ? [s, {
		type: "text",
		value: o[1],
		position: void 0
	}] : s;
}
function Cn(e, t, n) {
	return !/[\d\-_]$/.test(n) && {
		type: "link",
		title: null,
		url: "mailto:" + t + "@" + n,
		children: [{
			type: "text",
			value: t + "@" + n,
			position: void 0
		}],
		position: void 0
	};
}
function wn(e, t, n) {
	if (/[\d\-_]$/.test(n)) return !1;
	let r = "mailto:" + t + "@" + n;
	return {
		type: "link",
		title: null,
		url: r,
		children: [{
			type: "text",
			value: r,
			position: void 0
		}],
		position: void 0
	};
}
function Tn(e, t, n, r, i) {
	if (/[\d\-_]$/.test(n) || r && (!/[A-Za-z]$/.test(r) || i.input.charAt(i.index + e.length) === "@")) return !1;
	let a = "xmpp:" + t + "@" + n + (r || "");
	return {
		type: "link",
		title: null,
		url: a,
		children: [{
			type: "text",
			value: a,
			position: void 0
		}],
		position: void 0
	};
}
function En(e) {
	let t = e.split(".");
	return !(t.length < 2 || t[t.length - 1] && (/_/.test(t[t.length - 1]) || !/[\dA-Za-z]/.test(t[t.length - 1])) || t[t.length - 2] && (/_/.test(t[t.length - 2]) || !/[\dA-Za-z]/.test(t[t.length - 2])));
}
function Dn(e) {
	let t = e.length;
	for (; t > 0;) {
		let n = e.charCodeAt(t - 1);
		if (n === 33 || n === 34 || n === 38 || n === 39 || n === 41 || n === 44 || n === 46 || n === 58 || n === 59 || n === 60 || n === 62 || n === 63 || n === 93 || n === 125) t--;
		else break;
	}
	if (t === e.length) return [e, void 0];
	let n = e.slice(t);
	e = e.slice(0, t);
	let r = n.indexOf(")"), i = an(e, "("), a = an(e, ")");
	for (; r !== -1 && i > a;) e += n.slice(0, r + 1), n = n.slice(r + 1), r = n.indexOf(")"), a++;
	return [e, n];
}
function On(e) {
	let t = e.input.charCodeAt(e.index - 1);
	return e.index === 0 || T(t) || y(t);
}
// node_modules/.pnpm/mdast-util-gfm-footnote@2.1.0/node_modules/mdast-util-gfm-footnote/lib/index.js
Rn.peek = Ln;
function kn() {
	this.buffer();
}
function An(e) {
	this.enter({
		type: "footnoteReference",
		identifier: "",
		label: ""
	}, e);
}
function jn() {
	this.buffer();
}
function Mn(e) {
	this.enter({
		type: "footnoteDefinition",
		identifier: "",
		label: "",
		children: []
	}, e);
}
function Nn(e) {
	let t = this.resume(), n = this.stack[this.stack.length - 1];
	n.type, n.identifier = ue(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function Pn(e) {
	this.exit(e);
}
function Fn(e) {
	let t = this.resume(), n = this.stack[this.stack.length - 1];
	n.type, n.identifier = ue(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function In(e) {
	this.exit(e);
}
function Ln() {
	return "[";
}
function Rn(e, t, n, r) {
	let i = n.createTracker(r), a = i.move("[^"), o = n.enter("footnoteReference"), s = n.enter("reference");
	return a += i.move(n.safe(n.associationId(e), {
		after: "]",
		before: a
	})), s(), o(), a += i.move("]"), a;
}
function zn() {
	return {
		enter: {
			gfmFootnoteCallString: kn,
			gfmFootnoteCall: An,
			gfmFootnoteDefinitionLabelString: jn,
			gfmFootnoteDefinition: Mn
		},
		exit: {
			gfmFootnoteCallString: Nn,
			gfmFootnoteCall: Pn,
			gfmFootnoteDefinitionLabelString: Fn,
			gfmFootnoteDefinition: In
		}
	};
}
function Bn(e) {
	let t = !1;
	return e && e.firstLineBlank && (t = !0), {
		handlers: {
			footnoteDefinition: n,
			footnoteReference: Rn
		},
		unsafe: [{
			character: "[",
			inConstruct: [
				"label",
				"phrasing",
				"reference"
			]
		}]
	};
	function n(e, n, r, i) {
		let a = r.createTracker(i), o = a.move("[^"), s = r.enter("footnoteDefinition"), c = r.enter("label");
		return o += a.move(r.safe(r.associationId(e), {
			before: o,
			after: "]"
		})), c(), o += a.move("]:"), e.children && e.children.length > 0 && (a.shift(4), o += a.move((t ? "\n" : " ") + r.indentLines(r.containerFlow(e, a.current()), t ? Hn : Vn))), s(), o;
	}
}
function Vn(e, t, n) {
	return t === 0 ? e : Hn(e, t, n);
}
function Hn(e, t, n) {
	return (n ? "" : "    ") + e;
}
// node_modules/.pnpm/mdast-util-gfm-strikethrough@2.0.1/node_modules/mdast-util-gfm-strikethrough/lib/index.js
var Un = [
	"autolink",
	"destinationLiteral",
	"destinationRaw",
	"reference",
	"titleQuote",
	"titleApostrophe"
];
Jn.attention = Yn, Jn.peek = Xn;
function Wn() {
	return {
		canContainEols: ["delete"],
		enter: { strikethrough: Kn },
		exit: { strikethrough: qn }
	};
}
function Gn() {
	return {
		handlers: { delete: Jn },
		unsafe: [{
			character: "~",
			inConstruct: "phrasing",
			notInConstruct: Un
		}]
	};
}
function Kn(e) {
	this.enter({
		type: "delete",
		children: [],
		position: void 0
	}, e);
}
function qn(e) {
	this.exit(e);
}
function Jn(e, t, n, r) {
	let i = n.createTracker(r), a = n.stack.includes("strikethrough") ? "~" : "~~", o = n.enter("strikethrough"), s = i.move(a);
	return s += n.containerPhrasing(e, {
		...i.current(),
		before: s,
		after: "~"
	}), s += i.move(a), o(), s;
}
function Yn() {
	return {
		construct: "strikethrough",
		markers: ["~"],
		sizes: [2, 1]
	};
}
function Xn() {
	return "~";
}
// node_modules/.pnpm/markdown-table@3.1.0/node_modules/markdown-table/index.js
function Zn(e) {
	return e.length;
}
function Qn(e, t) {
	let n = t || {}, r = (n.align || []).concat(), i = n.stringLength || Zn, a = [], o = [], s = [], c = [], l = 0, u = -1;
	for (; ++u < e.length;) {
		let t = [], r = [], a = -1;
		for (e[u].length > l && (l = e[u].length); ++a < e[u].length;) {
			let o = $n(e[u][a]);
			if (n.alignDelimiters !== !1) {
				let e = i(o);
				r[a] = e, (c[a] === void 0 || e > c[a]) && (c[a] = e);
			}
			t.push(o);
		}
		o[u] = t, s[u] = r;
	}
	let d = -1;
	if (typeof r == "object" && "length" in r) for (; ++d < l;) a[d] = er(r[d]);
	else {
		let e = er(r);
		for (; ++d < l;) a[d] = e;
	}
	d = -1;
	let f = [], p = [];
	for (; ++d < l;) {
		let e = a[d], t = "", r = "";
		e === 99 ? (t = ":", r = ":") : e === 108 ? t = ":" : e === 114 && (r = ":");
		let i = n.alignDelimiters === !1 ? 1 : Math.max(1, c[d] - t.length - r.length), o = t + "-".repeat(i) + r;
		n.alignDelimiters !== !1 && (i = t.length + i + r.length, i > c[d] && (c[d] = i), p[d] = i), f[d] = o;
	}
	o.splice(1, 0, f), s.splice(1, 0, p), u = -1;
	let m = [];
	for (; ++u < o.length;) {
		let e = o[u], t = s[u], r = n.fillRows === !1 ? Math.max(1, o[u === 1 ? 0 : u].length) : l;
		d = -1;
		let i = [];
		for (; ++d < r;) {
			let o = e[d] || "", s = "", l = "";
			if (n.alignDelimiters !== !1) {
				let e = c[d] - (t[d] || 0), n = a[d];
				if (n === 114) s = " ".repeat(e);
				else if (n === 99) {
					let t = e / 2;
					e % 2 ? (s = " ".repeat(t + .5), l = " ".repeat(t - .5)) : (s = " ".repeat(t), l = s);
				} else l = " ".repeat(e);
			}
			n.delimiterStart !== !1 && !d && i.push("|"), n.padding === !1 || n.alignDelimiters === !1 && o === "" || n.delimiterStart === !1 && !d || i.push(" "), n.alignDelimiters !== !1 && i.push(s), i.push(o), n.alignDelimiters !== !1 && i.push(l), n.padding !== !1 && i.push(" "), (n.delimiterEnd !== !1 || d !== r - 1) && i.push("|");
		}
		m.push(n.delimiterEnd === !1 ? i.join("").replace(/ +$/, "") : i.join(""));
	}
	return m.join("\n");
}
function $n(e) {
	return e == null ? "" : String(e);
}
function er(e) {
	let t = typeof e == "string" ? e.codePointAt(0) : 0;
	return t === 67 || t === 99 ? 99 : t === 76 || t === 108 ? 108 : t === 82 || t === 114 ? 114 : 0;
}
// node_modules/.pnpm/mdast-util-gfm-table@2.0.1/node_modules/mdast-util-gfm-table/lib/index.js
function tr() {
	return {
		enter: {
			table: nr,
			tableData: or,
			tableHeader: or,
			tableRow: ir
		},
		exit: {
			codeText: sr,
			table: rr,
			tableData: ar,
			tableHeader: ar,
			tableRow: ar
		}
	};
}
function nr(e) {
	let t = e._align;
	this.enter({
		type: "table",
		align: t.map(function(e) {
			return e === "none" ? null : e;
		}),
		children: [],
		position: void 0
	}, e), this.data.inTable = !0;
}
function rr(e) {
	this.exit(e), this.data.inTable = void 0;
}
function ir(e) {
	this.enter({
		type: "tableRow",
		children: [],
		position: void 0
	}, e);
}
function ar(e) {
	this.exit(e);
}
function or(e) {
	this.enter({
		type: "tableCell",
		children: [],
		position: void 0
	}, e);
}
function sr(e) {
	let t = this.resume();
	this.data.inTable && (t = t.replace(/\\([\\|])/g, cr));
	let n = this.stack[this.stack.length - 1];
	n.type, n.value = t, this.exit(e);
}
function cr(e, t) {
	return t === "|" ? t : e;
}
function lr(e) {
	let { tableCellPadding: t, tablePipeAlign: n, stringLength: r } = e || {}, i = t ? " " : "|";
	return {
		handlers: {
			inlineCode: d,
			table: a,
			tableCell: s,
			tableRow: o
		},
		join: [ur],
		unsafe: [
			{
				character: "\r",
				inConstruct: "tableCell"
			},
			{
				character: "\n",
				inConstruct: "tableCell"
			},
			{
				atBreak: !0,
				character: "|",
				after: "[	 :-]"
			},
			{
				character: "|",
				inConstruct: "tableCell"
			},
			{
				atBreak: !0,
				character: ":",
				after: "-"
			},
			{
				atBreak: !0,
				character: "-",
				after: "[:|-]"
			}
		]
	};
	function a(e, t, n, r) {
		let i = l(e, n, r), a = i[0];
		if (a) {
			let t = e.align ? e.align.length : 0, n = -1;
			if (!t) for (; ++n < i.length;) i[n].length > t && (t = i[n].length);
			for (; a.length < t;) a.push("");
		}
		return c(i, e.align);
	}
	function o(e, t, n, r) {
		let i = c([u(e, n, r)]);
		return i.slice(0, i.indexOf("\n"));
	}
	function s(e, t, n, r) {
		let a = n.enter("tableCell"), o = n.enter("phrasing"), s = n.containerPhrasing(e, {
			...r,
			before: i,
			after: i
		});
		return o(), a(), s;
	}
	function c(e, i) {
		return Qn(e, {
			align: i,
			alignDelimiters: n,
			fillRows: !1,
			padding: t,
			stringLength: r
		});
	}
	function l(e, t, n) {
		let { children: r } = e, i = -1, a = [], o = t.enter("table");
		for (; ++i < r.length;) a[i] = u(r[i], t, n);
		return o(), a;
	}
	function u(e, t, n) {
		let { children: r } = e, i = -1, a = [], o = t.enter("tableRow");
		for (; ++i < r.length;) a[i] = s(r[i], e, t, n);
		return o(), a;
	}
	function d(e, t, n) {
		let r = ie.inlineCode(e, t, n);
		if (!n.stack.includes("tableCell")) return r;
		let i = [], a = 0, o = r.indexOf("|");
		for (; o !== -1;) {
			let e = o;
			for (; e > a && r.charCodeAt(e - 1) === 92;) e--;
			i.push(r.slice(a, o)), (o - e) % 2 == 0 && i.push("\\"), a = o, o = r.indexOf("|", o + 1);
		}
		return i.push(r.slice(a)), i.join("");
	}
}
function ur(e, t, n, r) {
	if (e.type === "table" && n.type === "listItem" && n.spread === !1 && (t.type === "definition" || t.type === "heading" && dr(t, r) || t.type === "paragraph" || t.type === "table")) return 1;
}
function dr(e, t) {
	let r = !1;
	return n(e, function(e) {
		if (e.type === "break" || "value" in e && /\r?\n|\r/.test(e.value)) return r = !0, !1;
	}), !!((!e.depth || e.depth < 3) && te(e) && (t.options.setext || r));
}
// node_modules/.pnpm/mdast-util-gfm-task-list-item@2.0.1/node_modules/mdast-util-gfm-task-list-item/lib/index.js
function fr() {
	return { exit: {
		taskListCheckValueChecked: mr,
		taskListCheckValueUnchecked: mr,
		paragraph: hr
	} };
}
function pr() {
	return {
		handlers: { paragraph: gr },
		join: [_r]
	};
}
function mr(e) {
	let t = this.stack[this.stack.length - 2];
	t.type, t.checked = e.type === "taskListCheckValueChecked";
}
function hr(e) {
	let t = this.stack[this.stack.length - 2];
	if (t && t.type === "listItem" && typeof t.checked == "boolean") {
		let e = this.stack[this.stack.length - 1];
		e.type;
		let n = e.children[0];
		if (n && n.type === "text") {
			let r = t.children, i = -1, a;
			for (; ++i < r.length;) {
				let e = r[i];
				if (e.type === "paragraph") {
					a = e;
					break;
				}
			}
			a === e && (n.value = n.value.slice(1), n.value.length === 0 ? e.children.shift() : e.position && n.position && typeof n.position.start.offset == "number" && (n.position.start.column++, n.position.start.offset++, e.position.start = { ...n.position.start }));
		}
	}
	this.exit(e);
}
function gr(e, t, n, r) {
	if (!t || t.type !== "listItem" || vr(t) !== e) return ie.paragraph(e, t, n, r);
	let i = "[" + (t.checked ? "x" : " ") + "] ", a = n.createTracker(r);
	return a.move(i), i + ie.paragraph(e.children.length > 0 ? e : {
		type: "paragraph",
		children: [{
			type: "text",
			value: " "
		}]
	}, t, n, {
		...r,
		...a.current()
	});
}
function _r(e, t, n) {
	if (e.type !== "definition" || n.type !== "listItem") return;
	let r = vr(n);
	if (r && n.children.indexOf(e) < n.children.indexOf(r)) return 0;
}
function vr(e) {
	if (typeof e.checked == "boolean") for (let t of e.children) {
		if (t.type === "paragraph") return t;
		if (t.type !== "definition") return;
	}
}
// node_modules/.pnpm/mdast-util-gfm@3.1.0/node_modules/mdast-util-gfm/lib/index.js
function yr() {
	return [
		pn(),
		zn(),
		Wn(),
		tr(),
		fr()
	];
}
function br(e) {
	return { extensions: [
		mn(),
		Bn(e),
		Gn(),
		lr(e),
		pr()
	] };
}
// node_modules/.pnpm/micromark-extension-gfm-autolink-literal@2.1.0/node_modules/micromark-extension-gfm-autolink-literal/lib/syntax.js
var xr = {
	tokenize: Mr,
	partial: !0
}, Sr = {
	tokenize: Nr,
	partial: !0
}, Cr = {
	tokenize: Pr,
	partial: !0
}, wr = {
	tokenize: Fr,
	partial: !0
}, Tr = {
	tokenize: Ir,
	partial: !0
}, Er = {
	name: "wwwAutolink",
	tokenize: Ar,
	previous: Lr
}, Dr = {
	name: "protocolAutolink",
	tokenize: jr,
	previous: Rr
}, j = {
	name: "emailAutolink",
	tokenize: kr,
	previous: zr
}, M = {};
function Or() {
	return { text: M };
}
for (var N = 48; N < 123;) M[N] = j, N++, N === 58 ? N = 65 : N === 91 && (N = 97);
M[43] = j, M[45] = j, M[46] = j, M[95] = j, M[72] = [j, Dr], M[104] = [j, Dr], M[87] = [j, Er], M[119] = [j, Er];
function kr(t, n, r) {
	let i = this, a, o;
	return s;
	function s(e) {
		return !Br(e) || !zr.call(i, i.previous) || Vr(i.events) ? r(e) : (t.enter("literalAutolink"), t.enter("literalAutolinkEmail"), c(e));
	}
	function c(e) {
		return Br(e) ? (t.consume(e), c) : e === 64 ? (t.consume(e), l) : r(e);
	}
	function l(e) {
		return e === 46 ? t.check(Tr, d, u)(e) : e === 45 || e === 95 || b(e) ? (o = !0, t.consume(e), l) : d(e);
	}
	function u(e) {
		return t.consume(e), a = !0, l;
	}
	function d(s) {
		return o && a && e(i.previous) ? (t.exit("literalAutolinkEmail"), t.exit("literalAutolink"), n(s)) : r(s);
	}
}
function Ar(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return t !== 87 && t !== 119 || !Lr.call(r, r.previous) || Vr(r.events) ? n(t) : (e.enter("literalAutolink"), e.enter("literalAutolinkWww"), e.check(xr, e.attempt(Sr, e.attempt(Cr, a), n), n)(t));
	}
	function a(n) {
		return e.exit("literalAutolinkWww"), e.exit("literalAutolink"), t(n);
	}
}
function jr(t, n, r) {
	let i = this, a = "", o = !1;
	return s;
	function s(e) {
		return (e === 72 || e === 104) && Rr.call(i, i.previous) && !Vr(i.events) ? (t.enter("literalAutolink"), t.enter("literalAutolinkHttp"), a += String.fromCodePoint(e), t.consume(e), c) : r(e);
	}
	function c(n) {
		if (e(n) && a.length < 5) return a += String.fromCodePoint(n), t.consume(n), c;
		if (n === 58) {
			let e = a.toLowerCase();
			if (e === "http" || e === "https") return t.consume(n), l;
		}
		return r(n);
	}
	function l(e) {
		return e === 47 ? (t.consume(e), o ? u : (o = !0, l)) : r(e);
	}
	function u(e) {
		return e === null || de(e) || E(e) || T(e) || y(e) ? r(e) : t.attempt(Sr, t.attempt(Cr, d), r)(e);
	}
	function d(e) {
		return t.exit("literalAutolinkHttp"), t.exit("literalAutolink"), n(e);
	}
}
function Mr(e, t, n) {
	let r = 0;
	return i;
	function i(t) {
		return (t === 87 || t === 119) && r < 3 ? (r++, e.consume(t), i) : t === 46 && r === 3 ? (e.consume(t), a) : n(t);
	}
	function a(e) {
		return e === null ? n(e) : t(e);
	}
}
function Nr(e, t, n) {
	let r, i, a;
	return o;
	function o(t) {
		return t === 46 || t === 95 ? e.check(wr, c, s)(t) : t === null || E(t) || T(t) || t !== 45 && y(t) ? c(t) : (a = !0, e.consume(t), o);
	}
	function s(t) {
		return t === 95 ? r = !0 : (i = r, r = void 0), e.consume(t), o;
	}
	function c(e) {
		return i || r || !a ? n(e) : t(e);
	}
}
function Pr(e, t) {
	let n = 0, r = 0;
	return i;
	function i(o) {
		return o === 40 ? (n++, e.consume(o), i) : o === 41 && r < n ? a(o) : o === 33 || o === 34 || o === 38 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 60 || o === 63 || o === 93 || o === 95 || o === 126 ? e.check(wr, t, a)(o) : o === null || E(o) || T(o) ? t(o) : (e.consume(o), i);
	}
	function a(t) {
		return t === 41 && r++, e.consume(t), i;
	}
}
function Fr(t, n, r) {
	return i;
	function i(e) {
		return e === 33 || e === 34 || e === 39 || e === 41 || e === 42 || e === 44 || e === 46 || e === 58 || e === 59 || e === 63 || e === 95 || e === 126 ? (t.consume(e), i) : e === 38 ? (t.consume(e), o) : e === 93 ? (t.consume(e), a) : e === 60 || e === null || E(e) || T(e) ? n(e) : r(e);
	}
	function a(e) {
		return e === null || e === 40 || e === 91 || E(e) || T(e) ? n(e) : i(e);
	}
	function o(t) {
		return e(t) ? s(t) : r(t);
	}
	function s(n) {
		return n === 59 ? (t.consume(n), i) : e(n) ? (t.consume(n), s) : r(n);
	}
}
function Ir(e, t, n) {
	return r;
	function r(t) {
		return e.consume(t), i;
	}
	function i(e) {
		return b(e) ? n(e) : t(e);
	}
}
function Lr(e) {
	return e === null || e === 40 || e === 42 || e === 95 || e === 91 || e === 93 || e === 126 || E(e);
}
function Rr(t) {
	return !e(t);
}
function zr(e) {
	return !(e === 47 || Br(e));
}
function Br(e) {
	return e === 43 || e === 45 || e === 46 || e === 95 || b(e);
}
function Vr(e) {
	let t = e.length, n = !1;
	for (; t--;) {
		let r = e[t][1];
		if ((r.type === "labelLink" || r.type === "labelImage") && !r._balanced) {
			n = !0;
			break;
		}
		if (r._gfmAutolinkLiteralWalkedInto) {
			n = !1;
			break;
		}
	}
	return e.length > 0 && !n && (e[e.length - 1][1]._gfmAutolinkLiteralWalkedInto = !0), n;
}
// node_modules/.pnpm/micromark-extension-gfm-footnote@2.1.0/node_modules/micromark-extension-gfm-footnote/lib/syntax.js
var Hr = {
	tokenize: Xr,
	partial: !0
};
function Ur() {
	return {
		document: { 91: {
			name: "gfmFootnoteDefinition",
			tokenize: qr,
			continuation: { tokenize: Jr },
			exit: Yr
		} },
		text: {
			91: {
				name: "gfmFootnoteCall",
				tokenize: Kr
			},
			93: {
				name: "gfmPotentialFootnoteCall",
				add: "after",
				tokenize: Wr,
				resolveTo: Gr
			}
		}
	};
}
function Wr(e, t, n) {
	let r = this, i = r.events.length, a = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), o;
	for (; i--;) {
		let e = r.events[i][1];
		if (e.type === "labelImage") {
			o = e;
			break;
		}
		if (e.type === "gfmFootnoteCall" || e.type === "labelLink" || e.type === "label" || e.type === "image" || e.type === "link") break;
	}
	return s;
	function s(i) {
		if (!o || !o._balanced) return n(i);
		let s = ue(r.sliceSerialize({
			start: o.end,
			end: r.now()
		}));
		return s.codePointAt(0) !== 94 || !a.includes(s.slice(1)) ? n(i) : (e.enter("gfmFootnoteCallLabelMarker"), e.consume(i), e.exit("gfmFootnoteCallLabelMarker"), t(i));
	}
}
function Gr(e, t) {
	let n = e.length;
	for (; n--;) if (e[n][1].type === "labelImage" && e[n][0] === "enter") {
		e[n][1];
		break;
	}
	e[n + 1][1].type = "data", e[n + 3][1].type = "gfmFootnoteCallLabelMarker";
	let r = {
		type: "gfmFootnoteCall",
		start: Object.assign({}, e[n + 3][1].start),
		end: Object.assign({}, e[e.length - 1][1].end)
	}, i = {
		type: "gfmFootnoteCallMarker",
		start: Object.assign({}, e[n + 3][1].end),
		end: Object.assign({}, e[n + 3][1].end)
	};
	i.end.column++, i.end.offset++, i.end._bufferIndex++;
	let a = {
		type: "gfmFootnoteCallString",
		start: Object.assign({}, i.end),
		end: Object.assign({}, e[e.length - 1][1].start)
	}, o = {
		type: "chunkString",
		contentType: "string",
		start: Object.assign({}, a.start),
		end: Object.assign({}, a.end)
	}, s = [
		e[n + 1],
		e[n + 2],
		[
			"enter",
			r,
			t
		],
		e[n + 3],
		e[n + 4],
		[
			"enter",
			i,
			t
		],
		[
			"exit",
			i,
			t
		],
		[
			"enter",
			a,
			t
		],
		[
			"enter",
			o,
			t
		],
		[
			"exit",
			o,
			t
		],
		[
			"exit",
			a,
			t
		],
		e[e.length - 2],
		e[e.length - 1],
		[
			"exit",
			r,
			t
		]
	];
	return e.splice(n, e.length - n + 1, ...s), e;
}
function Kr(e, t, n) {
	let r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), a = 0, o;
	return s;
	function s(t) {
		return e.enter("gfmFootnoteCall"), e.enter("gfmFootnoteCallLabelMarker"), e.consume(t), e.exit("gfmFootnoteCallLabelMarker"), c;
	}
	function c(t) {
		return t === 94 ? (e.enter("gfmFootnoteCallMarker"), e.consume(t), e.exit("gfmFootnoteCallMarker"), e.enter("gfmFootnoteCallString"), e.enter("chunkString").contentType = "string", l) : n(t);
	}
	function l(s) {
		if (a > 999 || s === 93 && !o || s === null || s === 91 || E(s)) return n(s);
		if (s === 93) {
			e.exit("chunkString");
			let a = e.exit("gfmFootnoteCallString");
			return i.includes(ue(r.sliceSerialize(a))) ? (e.enter("gfmFootnoteCallLabelMarker"), e.consume(s), e.exit("gfmFootnoteCallLabelMarker"), e.exit("gfmFootnoteCall"), t) : n(s);
		}
		return E(s) || (o = !0), a++, e.consume(s), s === 92 ? u : l;
	}
	function u(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), a++, l) : l(t);
	}
}
function qr(e, t, n) {
	let r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), a, o = 0, s;
	return c;
	function c(t) {
		return e.enter("gfmFootnoteDefinition")._container = !0, e.enter("gfmFootnoteDefinitionLabel"), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionLabelMarker"), u;
	}
	function u(t) {
		return t === 94 ? (e.enter("gfmFootnoteDefinitionMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionMarker"), e.enter("gfmFootnoteDefinitionLabelString"), e.enter("chunkString").contentType = "string", d) : n(t);
	}
	function d(t) {
		if (o > 999 || t === 93 && !s || t === null || t === 91 || E(t)) return n(t);
		if (t === 93) {
			e.exit("chunkString");
			let n = e.exit("gfmFootnoteDefinitionLabelString");
			return a = ue(r.sliceSerialize(n)), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionLabelMarker"), e.exit("gfmFootnoteDefinitionLabel"), p;
		}
		return E(t) || (s = !0), o++, e.consume(t), t === 92 ? f : d;
	}
	function f(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), o++, d) : d(t);
	}
	function p(t) {
		return t === 58 ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), i.includes(a) || i.push(a), l(e, m, "gfmFootnoteDefinitionWhitespace")) : n(t);
	}
	function m(e) {
		return t(e);
	}
}
function Jr(e, t, n) {
	return e.check(h, t, e.attempt(Hr, t, n));
}
function Yr(e) {
	e.exit("gfmFootnoteDefinition");
}
function Xr(e, t, n) {
	let r = this;
	return l(e, i, "gfmFootnoteDefinitionIndent", 5);
	function i(e) {
		let i = r.events[r.events.length - 1];
		return i && i[1].type === "gfmFootnoteDefinitionIndent" && i[2].sliceSerialize(i[1], !0).length === 4 ? t(e) : n(e);
	}
}
// node_modules/.pnpm/micromark-extension-gfm-strikethrough@2.1.0/node_modules/micromark-extension-gfm-strikethrough/lib/syntax.js
function Zr(e) {
	let t = (e || {}).singleTilde, n = {
		name: "strikethrough",
		tokenize: i,
		resolveAll: r
	};
	return t ??= !0, {
		text: { 126: n },
		insideSpan: { null: [n] },
		attentionMarkers: { null: [126] }
	};
	function r(e, t) {
		let n = -1;
		for (; ++n < e.length;) if (e[n][0] === "enter" && e[n][1].type === "strikethroughSequenceTemporary" && e[n][1]._close) {
			let r = n;
			for (; r--;) if (e[r][0] === "exit" && e[r][1].type === "strikethroughSequenceTemporary" && e[r][1]._open && e[n][1].end.offset - e[n][1].start.offset === e[r][1].end.offset - e[r][1].start.offset) {
				e[n][1].type = "strikethroughSequence", e[r][1].type = "strikethroughSequence";
				let i = {
					type: "strikethrough",
					start: Object.assign({}, e[r][1].start),
					end: Object.assign({}, e[n][1].end)
				}, a = {
					type: "strikethroughText",
					start: Object.assign({}, e[r][1].end),
					end: Object.assign({}, e[n][1].start)
				}, o = [
					[
						"enter",
						i,
						t
					],
					[
						"enter",
						e[r][1],
						t
					],
					[
						"exit",
						e[r][1],
						t
					],
					[
						"enter",
						a,
						t
					]
				], s = t.parser.constructs.insideSpan.null;
				s && ae(o, o.length, 0, m(s, e.slice(r + 1, n), t)), ae(o, o.length, 0, [
					[
						"exit",
						a,
						t
					],
					[
						"enter",
						e[n][1],
						t
					],
					[
						"exit",
						e[n][1],
						t
					],
					[
						"exit",
						i,
						t
					]
				]), ae(e, r - 1, n - r + 3, o), n = r + o.length - 2;
				break;
			}
		}
		for (n = -1; ++n < e.length;) e[n][1].type === "strikethroughSequenceTemporary" && (e[n][1].type = "data");
		return e;
	}
	function i(e, n, r) {
		let i = this.previous, a = this.events, o = 0;
		return s;
		function s(t) {
			return i === 126 && a[a.length - 1][1].type !== "characterEscape" ? r(t) : (e.enter("strikethroughSequenceTemporary"), c(t));
		}
		function c(a) {
			let s = g(i);
			if (a === 126) return o > 1 ? r(a) : (e.consume(a), o++, c);
			if (o < 2 && !t) return r(a);
			let l = e.exit("strikethroughSequenceTemporary"), u = g(a);
			return l._open = !u || u === 2 && !!s, l._close = !s || s === 2 && !!u, n(a);
		}
	}
}
// node_modules/.pnpm/micromark-extension-gfm-table@2.1.2/node_modules/micromark-extension-gfm-table/lib/edit-map.js
var Qr = class {
	constructor() {
		this.map = [], this.index = /* @__PURE__ */ new Map();
	}
	add(e, t, n) {
		$r(this, e, t, n);
	}
	consume(e) {
		/* c8 ignore next 3 -- `resolve` is never called without tables, so without edits. */
		if (this.map.sort(function(e, t) {
			return e[0] - t[0];
		}), this.map.length === 0) return;
		let t = this.map.length, n = [];
		for (; t > 0;) --t, n.push(e.slice(this.map[t][0] + this.map[t][1]), this.map[t][2]), e.length = this.map[t][0];
		n.push(e.slice()), e.length = 0;
		let r = n.pop();
		for (; r;) {
			for (let t of r) e.push(t);
			r = n.pop();
		}
		this.map.length = 0, this.index.clear();
	}
};
function $r(e, t, n, r) {
	/* c8 ignore next 3 -- `resolve` is never called without tables, so without edits. */
	if (n === 0 && r.length === 0) return;
	let i = e.index.get(t);
	if (i) {
		i[1] += n, i[2].push(...r);
		return;
	}
	let a = [
		t,
		n,
		r
	];
	e.map.push(a), e.index.set(t, a);
}
// node_modules/.pnpm/micromark-extension-gfm-table@2.1.2/node_modules/micromark-extension-gfm-table/lib/infer.js
function ei(e, t) {
	let n = !1, r = [];
	for (; t < e.length;) {
		let i = e[t];
		if (n) {
			if (i[0] === "enter") i[1].type === "tableContent" && r.push(e[t + 1][1].type === "tableDelimiterMarker" ? "left" : "none");
			else if (i[1].type === "tableContent") {
				if (e[t - 1][1].type === "tableDelimiterMarker") {
					let e = r.length - 1;
					r[e] = r[e] === "left" ? "center" : "right";
				}
			} else if (i[1].type === "tableDelimiterRow") break;
		} else i[0] === "enter" && i[1].type === "tableDelimiterRow" && (n = !0);
		t += 1;
	}
	return r;
}
// node_modules/.pnpm/micromark-extension-gfm-table@2.1.2/node_modules/micromark-extension-gfm-table/lib/syntax.js
function ti() {
	return { flow: { null: {
		name: "table",
		tokenize: ni,
		resolveAll: ri
	} } };
}
function ni(e, t, n) {
	let r = this, i = 0, a = 0, o;
	return s;
	function s(e) {
		let t = r.events.length - 1;
		for (; t > -1;) {
			let { type: e } = r.events[t][1];
			if (e === "lineEnding" || e === "linePrefix") t--;
			else break;
		}
		let i = t > -1 ? r.events[t][1].type : null, a = i === "tableHead" || i === "tableRow" ? ne : c;
		return a === ne && r.parser.lazy[r.now().line] ? n(e) : a(e);
	}
	function c(t) {
		return e.enter("tableHead"), e.enter("tableRow"), u(t);
	}
	function u(e) {
		return e === 124 || (o = !0, a += 1), d(e);
	}
	function d(t) {
		return t === null ? n(t) : oe(t) ? a > 1 ? (a = 0, r.interrupt = !0, e.exit("tableRow"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), m) : n(t) : C(t) ? l(e, d, "whitespace")(t) : (a += 1, o && (o = !1, i += 1), t === 124 ? (e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), o = !0, d) : (e.enter("data"), f(t)));
	}
	function f(t) {
		return t === null || t === 124 || E(t) ? (e.exit("data"), d(t)) : (e.consume(t), t === 92 ? p : f);
	}
	function p(t) {
		return t === 92 || t === 124 ? (e.consume(t), f) : f(t);
	}
	function m(t) {
		return r.interrupt = !1, r.parser.lazy[r.now().line] ? n(t) : (e.enter("tableDelimiterRow"), o = !1, C(t) ? l(e, h, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : h(t));
	}
	function h(t) {
		return t === 45 || t === 58 ? _(t) : t === 124 ? (o = !0, e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), g) : b(t);
	}
	function g(t) {
		return C(t) ? l(e, _, "whitespace")(t) : _(t);
	}
	function _(t) {
		return t === 58 ? (a += 1, o = !0, e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), v) : t === 45 ? (a += 1, v(t)) : t === null || oe(t) ? te(t) : b(t);
	}
	function v(t) {
		return t === 45 ? (e.enter("tableDelimiterFiller"), y(t)) : b(t);
	}
	function y(t) {
		return t === 45 ? (e.consume(t), y) : t === 58 ? (o = !0, e.exit("tableDelimiterFiller"), e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), ee) : (e.exit("tableDelimiterFiller"), ee(t));
	}
	function ee(t) {
		return C(t) ? l(e, te, "whitespace")(t) : te(t);
	}
	function te(n) {
		return n === 124 ? h(n) : n === null || oe(n) ? !o || i !== a ? b(n) : (e.exit("tableDelimiterRow"), e.exit("tableHead"), t(n)) : b(n);
	}
	function b(e) {
		return n(e);
	}
	function ne(t) {
		return e.enter("tableRow"), x(t);
	}
	function x(n) {
		return n === 124 ? (e.enter("tableCellDivider"), e.consume(n), e.exit("tableCellDivider"), x) : n === null || oe(n) ? (e.exit("tableRow"), t(n)) : C(n) ? l(e, x, "whitespace")(n) : (e.enter("data"), S(n));
	}
	function S(t) {
		return t === null || t === 124 || E(t) ? (e.exit("data"), x(t)) : (e.consume(t), t === 92 ? re : S);
	}
	function re(t) {
		return t === 92 || t === 124 ? (e.consume(t), S) : S(t);
	}
}
function ri(e, t) {
	let n = -1, r = !0, i = 0, a = [
		0,
		0,
		0,
		0
	], o = [
		0,
		0,
		0,
		0
	], s = !1, c = 0, l, u, d, f = new Qr();
	for (; ++n < e.length;) {
		let p = e[n], m = p[1];
		p[0] === "enter" ? m.type === "tableHead" ? (s = !1, c !== 0 && (ai(f, t, c, l, u), u = void 0, c = 0), l = {
			type: "table",
			start: Object.assign({}, m.start),
			end: Object.assign({}, m.end)
		}, f.add(n, 0, [[
			"enter",
			l,
			t
		]])) : m.type === "tableRow" || m.type === "tableDelimiterRow" ? (r = !0, d = void 0, a = [
			0,
			0,
			0,
			0
		], o = [
			0,
			n + 1,
			0,
			0
		], s && (s = !1, u = {
			type: "tableBody",
			start: Object.assign({}, m.start),
			end: Object.assign({}, m.end)
		}, f.add(n, 0, [[
			"enter",
			u,
			t
		]])), i = m.type === "tableDelimiterRow" ? 2 : u ? 3 : 1) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") ? (r = !1, o[2] === 0 && (a[1] !== 0 && (o[0] = o[1], d = ii(f, t, a, i, void 0, d), a = [
			0,
			0,
			0,
			0
		]), o[2] = n)) : m.type === "tableCellDivider" && (r ? r = !1 : (a[1] !== 0 && (o[0] = o[1], d = ii(f, t, a, i, void 0, d)), a = o, o = [
			a[1],
			n,
			0,
			0
		])) : m.type === "tableHead" ? (s = !0, c = n) : m.type === "tableRow" || m.type === "tableDelimiterRow" ? (c = n, a[1] === 0 ? o[1] !== 0 && (d = ii(f, t, o, i, n, d)) : (o[0] = o[1], d = ii(f, t, a, i, n, d)), i = 0) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") && (o[3] = n);
	}
	for (c !== 0 && ai(f, t, c, l, u), f.consume(t.events), n = -1; ++n < t.events.length;) {
		let e = t.events[n];
		e[0] === "enter" && e[1].type === "table" && (e[1]._align = ei(t.events, n));
	}
	return e;
}
function ii(e, t, n, r, i, a) {
	let o = r === 1 ? "tableHeader" : r === 2 ? "tableDelimiter" : "tableData";
	n[0] !== 0 && (a.end = Object.assign({}, P(t.events, n[0])), e.add(n[0], 0, [[
		"exit",
		a,
		t
	]]));
	let s = P(t.events, n[1]);
	if (a = {
		type: o,
		start: Object.assign({}, s),
		end: Object.assign({}, s)
	}, e.add(n[1], 0, [[
		"enter",
		a,
		t
	]]), n[2] !== 0) {
		let i = P(t.events, n[2]), a = P(t.events, n[3]), o = {
			type: "tableContent",
			start: Object.assign({}, i),
			end: Object.assign({}, a)
		};
		if (e.add(n[2], 0, [[
			"enter",
			o,
			t
		]]), r !== 2) {
			let r = t.events[n[2]], i = t.events[n[3]];
			if (r[1].end = Object.assign({}, i[1].end), r[1].type = "chunkText", r[1].contentType = "text", n[3] > n[2] + 1) {
				let t = n[2] + 1, r = n[3] - n[2] - 1;
				e.add(t, r, []);
			}
		}
		e.add(n[3] + 1, 0, [[
			"exit",
			o,
			t
		]]);
	}
	return i !== void 0 && (a.end = Object.assign({}, P(t.events, i)), e.add(i, 0, [[
		"exit",
		a,
		t
	]]), a = void 0), a;
}
function ai(e, t, n, r, i) {
	let a = [], o = P(t.events, n);
	i && (i.end = Object.assign({}, o), a.push([
		"exit",
		i,
		t
	])), r.end = Object.assign({}, o), a.push([
		"exit",
		r,
		t
	]), e.add(n + 1, 0, a);
}
function P(e, t) {
	let n = e[t], r = n[0] === "enter" ? "start" : "end";
	return n[1][r];
}
// node_modules/.pnpm/micromark-extension-gfm-task-list-item@2.1.0/node_modules/micromark-extension-gfm-task-list-item/lib/syntax.js
var oi = {
	name: "tasklistCheck",
	tokenize: ci
};
function si() {
	return { text: { 91: oi } };
}
function ci(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return r.previous !== null || !r._gfmTasklistFirstContentOfListItem ? n(t) : (e.enter("taskListCheck"), e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), a);
	}
	function a(t) {
		return E(t) ? (e.enter("taskListCheckValueUnchecked"), e.consume(t), e.exit("taskListCheckValueUnchecked"), o) : t === 88 || t === 120 ? (e.enter("taskListCheckValueChecked"), e.consume(t), e.exit("taskListCheckValueChecked"), o) : n(t);
	}
	function o(t) {
		return t === 93 ? (e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), e.exit("taskListCheck"), s) : n(t);
	}
	function s(r) {
		return oe(r) ? t(r) : C(r) ? e.check({ tokenize: li }, t, n)(r) : n(r);
	}
}
function li(e, t, n) {
	return l(e, r, "whitespace");
	function r(e) {
		return e === null ? n(e) : t(e);
	}
}
// node_modules/.pnpm/micromark-extension-gfm@3.0.0/node_modules/micromark-extension-gfm/index.js
function ui(e) {
	return ee([
		Or(),
		Ur(),
		Zr(e),
		ti(),
		si()
	]);
}
// node_modules/.pnpm/remark-gfm@4.0.1/node_modules/remark-gfm/lib/index.js
var di = {};
function fi(e) {
	let t = this, n = e || di, r = t.data(), i = r.micromarkExtensions ||= [], a = r.fromMarkdownExtensions ||= [], o = r.toMarkdownExtensions ||= [];
	i.push(ui(n)), a.push(yr()), o.push(br(n));
}
// node_modules/.pnpm/@milkdown+preset-gfm@7.25.0_@types+mdast@4.0.4_micromark-util-types@2.0.3_micromark@4.0.3/node_modules/@milkdown/preset-gfm/lib/index.js
function F(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/preset-gfm",
		...t
	} }), e;
}
var pi = /* @__PURE__ */ (() => {
	let e = ge("strike_through");
	return F(e, {
		displayName: "Attr<strikethrough>",
		group: "Strikethrough"
	}), e;
})(), mi = /* @__PURE__ */ (() => {
	let e = me("strike_through", (e) => ({
		parseDOM: [{ tag: "del" }, {
			style: "text-decoration",
			getAttrs: (e) => e === "line-through"
		}],
		toDOM: (t) => ["del", e.get(pi.key)(t)],
		parseMarkdown: {
			match: (e) => e.type === "delete",
			runner: (e, t, n) => {
				e.hasMark(n) ? e.next(t.children) : (e.openMark(n), e.next(t.children), e.closeMark(n));
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "strike_through",
			runner: (e, t) => {
				e.withMark(t, "delete");
			}
		}
	}));
	return F(e.mark, {
		displayName: "MarkSchema<strikethrough>",
		group: "Strikethrough"
	}), F(e.ctx, {
		displayName: "MarkSchemaCtx<strikethrough>",
		group: "Strikethrough"
	}), e;
})(), hi = /* @__PURE__ */ (() => {
	let e = O("ToggleStrikeThrough", (e) => () => fe(mi.type(e)));
	return F(e, {
		displayName: "Command<ToggleStrikethrough>",
		group: "Strikethrough"
	}), e;
})(), gi = /* @__PURE__ */ (() => {
	let e = xe((e) => ne(/(?<![\w:/])(~{1,2})(.+?)\1(?!\w|\/)$/, mi.type(e)));
	return F(e, {
		displayName: "InputRule<strikethrough>",
		group: "Strikethrough"
	}), e;
})(), _i = /* @__PURE__ */ (() => {
	let e = be("strikeThroughKeymap", { ToggleStrikethrough: {
		shortcuts: "Mod-Alt-x",
		command: (e) => {
			let t = e.get(w);
			return () => t.call(hi.key);
		}
	} });
	return F(e.ctx, {
		displayName: "KeymapCtx<strikethrough>",
		group: "Strikethrough"
	}), F(e.shortcuts, {
		displayName: "Keymap<strikethrough>",
		group: "Strikethrough"
	}), e;
})();
function vi(e, t) {
	let n = t.content.firstChild;
	if (t.childCount !== 1 || n?.type.name !== "paragraph") {
		e.next(t.content);
		return;
	}
	let r = n.lastChild, i = r?.type.name === "hardbreak" ? n.content.cut(0, n.content.size - r.nodeSize) : n.content;
	e.next(i);
}
var yi = it({
	tableGroup: "block",
	cellContent: "paragraph",
	cellAttributes: { alignment: {
		default: "left",
		getFromDOM: (e) => e.style.textAlign || "left",
		setDOMAttr: (e, t) => {
			e && (t.style = `text-align: ${e}`);
		}
	} }
}), I = /* @__PURE__ */ (() => {
	let e = D("table", () => ({
		...yi.table,
		content: "table_header_row table_row+",
		disableDropCursor: !0,
		parseMarkdown: {
			match: (e) => e.type === "table",
			runner: (e, t, n) => {
				let r = t.align, i = t.children.map((e, t) => ({
					...e,
					align: r,
					isHeader: t === 0
				}));
				e.openNode(n), e.next(i), e.closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "table",
			runner: (e, t) => {
				let n = t.content.firstChild?.content;
				if (!n) return;
				let r = [];
				n.forEach((e) => {
					r.push(e.attrs.alignment);
				}), e.openNode("table", void 0, { align: r }), e.next(t.content), e.closeNode();
			}
		}
	}));
	return F(e.node, {
		displayName: "NodeSchema<table>",
		group: "Table"
	}), F(e.ctx, {
		displayName: "NodeSchemaCtx<table>",
		group: "Table"
	}), e;
})(), bi = /* @__PURE__ */ (() => {
	let e = D("table_header_row", () => ({
		...yi.table_row,
		disableDropCursor: !0,
		content: "(table_header)*",
		parseDOM: [{ tag: "tr[data-is-header]" }, {
			tag: "tr",
			getAttrs: (e) => e instanceof HTMLElement && e.querySelector("th") ? {} : !1
		}],
		toDOM() {
			return [
				"tr",
				{ "data-is-header": !0 },
				0
			];
		},
		parseMarkdown: {
			match: (e) => !!(e.type === "tableRow" && e.isHeader),
			runner: (e, t, n) => {
				let r = t.align, i = t.children.map((e, n) => ({
					...e,
					align: r[n],
					isHeader: t.isHeader
				}));
				e.openNode(n), e.next(i), e.closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "table_header_row",
			runner: (e, t) => {
				t.content.size !== 0 && (e.openNode("tableRow", void 0, { isHeader: !0 }), e.next(t.content), e.closeNode());
			}
		}
	}));
	return F(e.node, {
		displayName: "NodeSchema<tableHeaderRow>",
		group: "Table"
	}), F(e.ctx, {
		displayName: "NodeSchemaCtx<tableHeaderRow>",
		group: "Table"
	}), e;
})(), xi = /* @__PURE__ */ (() => {
	let e = D("table_row", () => ({
		...yi.table_row,
		disableDropCursor: !0,
		content: "(table_cell)*",
		parseMarkdown: {
			match: (e) => e.type === "tableRow",
			runner: (e, t, n) => {
				let r = t.align, i = t.children.map((e, t) => ({
					...e,
					align: r[t]
				}));
				e.openNode(n), e.next(i), e.closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "table_row",
			runner: (e, t) => {
				t.content.size !== 0 && (e.openNode("tableRow"), e.next(t.content), e.closeNode());
			}
		}
	}));
	return F(e.node, {
		displayName: "NodeSchema<tableRow>",
		group: "Table"
	}), F(e.ctx, {
		displayName: "NodeSchemaCtx<tableRow>",
		group: "Table"
	}), e;
})(), Si = /* @__PURE__ */ (() => {
	let e = D("table_cell", () => ({
		...yi.table_cell,
		disableDropCursor: !0,
		parseMarkdown: {
			match: (e) => e.type === "tableCell" && !e.isHeader,
			runner: (e, t, n) => {
				let r = t.align;
				e.openNode(n, { alignment: r }).openNode(e.schema.nodes.paragraph).next(t.children).closeNode().closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "table_cell",
			runner: (e, t) => {
				e.openNode("tableCell"), vi(e, t), e.closeNode();
			}
		}
	}));
	return F(e.node, {
		displayName: "NodeSchema<tableCell>",
		group: "Table"
	}), F(e.ctx, {
		displayName: "NodeSchemaCtx<tableCell>",
		group: "Table"
	}), e;
})(), Ci = /* @__PURE__ */ (() => {
	let e = D("table_header", () => ({
		...yi.table_header,
		disableDropCursor: !0,
		parseMarkdown: {
			match: (e) => e.type === "tableCell" && !!e.isHeader,
			runner: (e, t, n) => {
				let r = t.align;
				e.openNode(n, { alignment: r }), e.openNode(e.schema.nodes.paragraph), e.next(t.children), e.closeNode(), e.closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "table_header",
			runner: (e, t) => {
				e.openNode("tableCell"), vi(e, t), e.closeNode();
			}
		}
	}));
	return F(e.node, {
		displayName: "NodeSchema<tableHeader>",
		group: "Table"
	}), F(e.ctx, {
		displayName: "NodeSchemaCtx<tableHeader>",
		group: "Table"
	}), e;
})();
function wi(e, t = 3, n = 3) {
	let r = Array(n).fill(0).map(() => Si.type(e).createAndFill()), i = Array(n).fill(0).map(() => Ci.type(e).createAndFill()), a = Array(t).fill(0).map((t, n) => n === 0 ? bi.type(e).create(null, i) : xi.type(e).create(null, r));
	return I.type(e).create(null, a);
}
function Ti(e) {
	return (t, n) => (r) => {
		n ??= r.selection.from;
		let i = r.doc.resolve(n), a = ce((e) => e.type.name === "table")(i), o = a ? {
			node: a.node,
			from: a.start
		} : void 0, s = e === "row";
		if (o) {
			let e = Qe.get(o.node);
			if (t >= 0 && t < (s ? e.height : e.width)) {
				let n = e.positionAt(s ? t : e.height - 1, s ? e.width - 1 : t, o.node), i = r.doc.resolve(o.from + n), a = s ? nt.rowSelection : nt.colSelection, c = e.positionAt(s ? t : 0, s ? 0 : t, o.node), l = r.doc.resolve(o.from + c);
				return d(r.setSelection(a(i, l)));
			}
		}
		return r;
	};
}
var Ei = Ti("row"), Di = Ti("col");
function Oi(e, t, { map: n, tableStart: r, table: i }, a) {
	let o = Array(a).fill(0).reduce((e, t, n) => e + i.child(n).nodeSize, r), s = Array(n.width).fill(0).map((t, r) => {
		let a = i.nodeAt(n.map[r]);
		return Si.type(e).createAndFill({ alignment: a?.attrs.alignment });
	});
	return t.insert(o, xi.type(e).create(null, s)), t;
}
function ki(e) {
	let t = rt(e.$from);
	if (!t) return;
	let n = Qe.get(t.node);
	return n.cellsInRect({
		left: 0,
		right: n.width,
		top: 0,
		bottom: n.height
	}).map((e) => {
		let n = t.node.nodeAt(e), r = e + t.start;
		return {
			pos: r,
			start: r + 1,
			node: n
		};
	});
}
function Ai(e) {
	let t = ki(e.selection);
	if (t && t[0]) {
		let n = e.doc.resolve(t[0].pos), r = t[t.length - 1];
		if (r) {
			let t = e.doc.resolve(r.pos);
			return d(e.setSelection(new nt(t, n)));
		}
	}
	return e;
}
var ji = /* @__PURE__ */ (() => {
	let e = O("GoToPrevTableCell", () => () => Ge(-1));
	return F(e, {
		displayName: "Command<goToPrevTableCellCommand>",
		group: "Table"
	}), e;
})(), Mi = /* @__PURE__ */ (() => {
	let e = O("GoToNextTableCell", () => () => Ge(1));
	return F(e, {
		displayName: "Command<goToNextTableCellCommand>",
		group: "Table"
	}), e;
})(), Ni = /* @__PURE__ */ (() => {
	let e = O("ExitTable", (e) => () => (t, n) => {
		if (!Ke(t)) return !1;
		let { $head: i } = t.selection, a = r(i, I.type(e));
		if (!a) return !1;
		let { to: o } = a, s = t.tr.replaceWith(o, o, Re.type(e).createAndFill());
		return s.setSelection(v.near(s.doc.resolve(o), 1)).scrollIntoView(), n?.(s), !0;
	});
	return F(e, {
		displayName: "Command<breakTableCommand>",
		group: "Table"
	}), e;
})(), Pi = /* @__PURE__ */ (() => {
	let e = O("InsertTable", (e) => ({ row: t, col: n } = {}) => (r, i) => {
		let { selection: a, tr: o } = r, { from: s } = a, c = wi(e, t, n), l = o.replaceSelectionWith(c), u = v.findFrom(l.doc.resolve(s), 1, !0);
		return u && l.setSelection(u), i?.(l), !0;
	});
	return F(e, {
		displayName: "Command<insertTableCommand>",
		group: "Table"
	}), e;
})(), Fi = /* @__PURE__ */ (() => {
	let e = O("MoveRow", () => ({ from: e, to: t, pos: n } = {}) => Ze({
		from: e ?? 0,
		to: t ?? 0,
		pos: n
	}));
	return F(e, {
		displayName: "Command<moveRowCommand>",
		group: "Table"
	}), e;
})(), Ii = /* @__PURE__ */ (() => {
	let e = O("MoveCol", () => ({ from: e, to: t, pos: n } = {}) => $e({
		from: e ?? 0,
		to: t ?? 0,
		pos: n
	}));
	return F(e, {
		displayName: "Command<moveColCommand>",
		group: "Table"
	}), e;
})(), Li = /* @__PURE__ */ (() => {
	let e = O("SelectRow", () => (e = { index: 0 }) => (t, n) => {
		let { tr: r } = t;
		return !!n?.(Ei(e.index, e.pos)(r));
	});
	return F(e, {
		displayName: "Command<selectRowCommand>",
		group: "Table"
	}), e;
})(), Ri = /* @__PURE__ */ (() => {
	let e = O("SelectCol", () => (e = { index: 0 }) => (t, n) => {
		let { tr: r } = t;
		return !!n?.(Di(e.index, e.pos)(r));
	});
	return F(e, {
		displayName: "Command<selectColCommand>",
		group: "Table"
	}), e;
})(), zi = /* @__PURE__ */ (() => {
	let e = O("SelectTable", () => () => (e, t) => {
		let { tr: n } = e;
		return !!t?.(Ai(n));
	});
	return F(e, {
		displayName: "Command<selectTableCommand>",
		group: "Table"
	}), e;
})(), Bi = /* @__PURE__ */ (() => {
	let e = O("DeleteSelectedCells", () => () => (e, t) => {
		let { selection: n } = e;
		if (!(n instanceof nt)) return !1;
		let r = n.isRowSelection(), i = n.isColSelection();
		return r && i ? Xe(e, t) : i ? tt(e, t) : We(e, t);
	});
	return F(e, {
		displayName: "Command<deleteSelectedCellsCommand>",
		group: "Table"
	}), e;
})(), Vi = /* @__PURE__ */ (() => {
	let e = O("AddColBefore", () => () => Ye);
	return F(e, {
		displayName: "Command<addColBeforeCommand>",
		group: "Table"
	}), e;
})(), Hi = /* @__PURE__ */ (() => {
	let e = O("AddColAfter", () => () => et);
	return F(e, {
		displayName: "Command<addColAfterCommand>",
		group: "Table"
	}), e;
})(), Ui = /* @__PURE__ */ (() => {
	let e = O("AddRowBefore", (e) => () => (t, n) => {
		if (!Ke(t)) return !1;
		if (n) {
			let r = Je(t);
			n(Oi(e, t.tr, r, r.top));
		}
		return !0;
	});
	return F(e, {
		displayName: "Command<addRowBeforeCommand>",
		group: "Table"
	}), e;
})(), Wi = /* @__PURE__ */ (() => {
	let e = O("AddRowAfter", (e) => () => (t, n) => {
		if (!Ke(t)) return !1;
		if (n) {
			let r = Je(t);
			n(Oi(e, t.tr, r, r.bottom));
		}
		return !0;
	});
	return F(e, {
		displayName: "Command<addRowAfterCommand>",
		group: "Table"
	}), e;
})(), Gi = /* @__PURE__ */ (() => {
	let e = O("SetAlign", () => (e = "left") => qe("alignment", e));
	return F(e, {
		displayName: "Command<setAlignCommand>",
		group: "Table"
	}), e;
})(), Ki = /* @__PURE__ */ (() => {
	let e = xe((e) => new le(/^\|(?<col>\d+)[xX](?<row>\d+)\|\s$/, (t, n, r, i) => {
		let a = t.doc.resolve(r);
		if (!a.node(-1).canReplaceWith(a.index(-1), a.indexAfter(-1), I.type(e))) return null;
		let o = wi(e, Math.max(Number(n.groups?.row ?? 0), 2), Number(n.groups?.col)), s = t.tr.replaceRangeWith(r, i, o);
		return s.setSelection(pe.create(s.doc, r + 3)).scrollIntoView();
	}));
	return F(e, {
		displayName: "InputRule<insertTableInputRule>",
		group: "Table"
	}), e;
})(), qi = /* @__PURE__ */ (() => {
	let e = _e((e) => ({ run: (n, r, i) => {
		if (i) return n;
		function a(n) {
			let r = n.childCount, i = n.lastChild?.childCount ?? 0;
			if (r === 0 || i === 0) return Re.type(e).create();
			let a = n.firstChild;
			if (!(i > 0 && a && a.childCount === 0)) return n;
			if (r >= 3) {
				let t = n.child(1), i = [];
				for (let n = 0; n < t.childCount; n++) {
					let r = t.child(n);
					i.push(Ci.type(e).create(r.attrs, r.content, r.marks));
				}
				let o = a.type.create(a.attrs, i), s = [];
				for (let e = 2; e < r; e++) s.push(n.child(e));
				return n.type.create(n.attrs, [o, ...s]);
			}
			let o = Array(i).fill(0).map(() => Ci.type(e).createAndFill()), c = new t(s.from(o), 0, 0), l = a.replace(0, 0, c);
			return n.replace(0, a.nodeSize, new t(s.from(l), 0, 0));
		}
		function o(t) {
			let n = xi.type(e), r = [], i = [], o = !1;
			function c() {
				if (i.length === 0) return;
				let t = bi.type(e).createAndFill(), n = I.type(e).create(null, [t, ...i]);
				r.push(a(n)), i = [];
			}
			return t.forEach((e) => {
				e.type === n ? (o = !0, i.push(e)) : (c(), r.push(e));
			}), c(), o ? s.from(r) : t;
		}
		function c(t) {
			let n = o(t), r = n !== t, i = [];
			return n.forEach((t) => {
				if (t.type === I.type(e)) {
					let e = a(t);
					e !== t && (r = !0), i.push(e);
				} else if (t.childCount > 0) {
					let e = c(t.content);
					e === t.content ? i.push(t) : (r = !0, i.push(t.copy(e)));
				} else i.push(t);
			}), r ? s.from(i) : t;
		}
		function l(t) {
			let n = [], r = [];
			t.forEach((e) => r.push(e));
			for (let t = 0; t < r.length; t++) {
				let i = r[t], a = r[t + 1];
				i.type === Re.type(e) && i.content.size === 0 && a && a.type === I.type(e) || n.push(i);
			}
			return n.length < r.length ? s.from(n) : t;
		}
		let u = c(n.content);
		return u = l(u), new t(s.from(u), n.openStart, n.openEnd);
	} }));
	return F(e, {
		displayName: "PasteRule<table>",
		group: "Table"
	}), e;
})(), Ji = /* @__PURE__ */ (() => {
	let e = be("tableKeymap", {
		NextCell: {
			priority: 100,
			shortcuts: ["Mod-]", "Tab"],
			command: (e) => {
				let t = e.get(w);
				return () => t.call(Mi.key);
			}
		},
		PrevCell: {
			shortcuts: ["Mod-[", "Shift-Tab"],
			command: (e) => {
				let t = e.get(w);
				return () => t.call(ji.key);
			}
		},
		ExitTable: {
			shortcuts: ["Mod-Enter", "Enter"],
			command: (e) => {
				let t = e.get(w);
				return () => t.call(Ni.key);
			}
		}
	});
	return F(e.ctx, {
		displayName: "KeymapCtx<table>",
		group: "Table"
	}), F(e.shortcuts, {
		displayName: "Keymap<table>",
		group: "Table"
	}), e;
})(), Yi = "footnote_definition", Xi = "footnoteDefinition", Zi = /* @__PURE__ */ (() => {
	let e = D("footnote_definition", () => ({
		group: "block",
		content: "block+",
		defining: !0,
		attrs: { label: {
			default: "",
			validate: "string"
		} },
		parseDOM: [{
			tag: `dl[data-type="${Yi}"]`,
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw _(e);
				return { label: e.dataset.label };
			},
			contentElement: "dd"
		}],
		toDOM: (e) => {
			let t = e.attrs.label;
			return [
				"dl",
				{
					"data-label": t,
					"data-type": Yi
				},
				["dt", t],
				["dd", 0]
			];
		},
		parseMarkdown: {
			match: ({ type: e }) => e === Xi,
			runner: (e, t, n) => {
				e.openNode(n, { label: t.label }).next(t.children).closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === Yi,
			runner: (e, t) => {
				e.openNode(Xi, void 0, {
					label: t.attrs.label,
					identifier: t.attrs.label
				}).next(t.content).closeNode();
			}
		}
	}));
	return F(e.ctx, {
		displayName: "NodeSchemaCtx<footnodeDef>",
		group: "Footnote"
	}), F(e.node, {
		displayName: "NodeSchema<footnodeDef>",
		group: "Footnote"
	}), e;
})(), Qi = "footnote_reference", $i = /* @__PURE__ */ (() => {
	let e = D("footnote_reference", () => ({
		group: "inline",
		inline: !0,
		atom: !0,
		attrs: { label: {
			default: "",
			validate: "string"
		} },
		parseDOM: [{
			tag: `sup[data-type="${Qi}"]`,
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw _(e);
				return { label: e.dataset.label };
			}
		}],
		toDOM: (e) => {
			let t = e.attrs.label;
			return [
				"sup",
				{
					"data-label": t,
					"data-type": Qi
				},
				t
			];
		},
		parseMarkdown: {
			match: ({ type: e }) => e === "footnoteReference",
			runner: (e, t, n) => {
				e.addNode(n, { label: t.label });
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === Qi,
			runner: (e, t) => {
				e.addNode("footnoteReference", void 0, void 0, {
					label: t.attrs.label,
					identifier: t.attrs.label
				});
			}
		}
	}));
	return F(e.ctx, {
		displayName: "NodeSchemaCtx<footnodeRef>",
		group: "Footnote"
	}), F(e.node, {
		displayName: "NodeSchema<footnodeRef>",
		group: "Footnote"
	}), e;
})(), ea = ze.extendSchema((e) => (t) => {
	let n = e(t);
	return {
		...n,
		attrs: {
			...n.attrs,
			checked: {
				default: null,
				validate: "boolean|null"
			}
		},
		parseDOM: [{
			tag: "li[data-item-type=\"task\"]",
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw _(e);
				return {
					label: e.dataset.label,
					listType: e.dataset.listType,
					spread: e.dataset.spread === "true",
					checked: e.dataset.checked ? e.dataset.checked === "true" : null
				};
			}
		}, ...n?.parseDOM || []],
		toDOM: (e) => n.toDOM && e.attrs.checked == null ? n.toDOM(e) : [
			"li",
			{
				"data-item-type": "task",
				"data-label": e.attrs.label,
				"data-list-type": e.attrs.listType,
				"data-spread": e.attrs.spread,
				"data-checked": e.attrs.checked
			},
			0
		],
		parseMarkdown: {
			match: ({ type: e }) => e === "listItem",
			runner: (e, t, r) => {
				if (t.checked == null) {
					n.parseMarkdown.runner(e, t, r);
					return;
				}
				let i = t.label == null ? "•" : `${t.label}.`, a = t.checked == null ? null : !!t.checked, o = t.label == null ? "bullet" : "ordered", s = t.spread ?? !0;
				e.openNode(r, {
					label: i,
					listType: o,
					spread: s,
					checked: a
				}), e.next(t.children), e.closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "list_item",
			runner: (e, t) => {
				if (t.attrs.checked == null) {
					n.toMarkdown.runner(e, t);
					return;
				}
				let r = t.attrs.label, i = t.attrs.listType, a = t.attrs.spread, o = t.attrs.checked;
				e.openNode("listItem", void 0, {
					label: r,
					listType: i,
					spread: a,
					checked: o
				}), e.next(t.content), e.closeNode();
			}
		}
	};
});
F(ea.node, {
	displayName: "NodeSchema<taskListItem>",
	group: "ListItem"
}), F(ea.ctx, {
	displayName: "NodeSchemaCtx<taskListItem>",
	group: "ListItem"
});
var ta = /* @__PURE__ */ (() => {
	let e = xe(() => new le(/^\[(?<checked>\s|x)\]\s$/, (e, t, n, r) => {
		let i = e.doc.resolve(n), a = 0, o = i.node(a);
		for (; o && o.type.name !== "list_item";) a--, o = i.node(a);
		if (!o || o.attrs.checked != null) return null;
		let s = t.groups?.checked === "x", c = i.before(a), l = e.tr;
		return l.deleteRange(n, r).setNodeMarkup(c, void 0, {
			...o.attrs,
			checked: s
		}), l;
	}));
	return F(e, {
		displayName: "InputRule<wrapInTaskListInputRule>",
		group: "ListItem"
	}), e;
})(), na = /* @__PURE__ */ [_i, Ji].flat(), ra = [Ki, ta], ia = [gi], aa = [qi], oa = /* @__PURE__ */ (() => {
	let e = Se(() => rn);
	return F(e, {
		displayName: "Prose<autoInsertSpanPlugin>",
		group: "Prose"
	}), e;
})(), sa = /* @__PURE__ */ (() => {
	let e = Se(() => Ue({ allowTableNodeSelection: !0 }));
	return F(e, {
		displayName: "Prose<tableEditingPlugin>",
		group: "Prose"
	}), e;
})();
function ca(e, t, n) {
	if (t.type !== "table" || n.spread !== !1) return;
	let r = e;
	for (; (r.type === "blockquote" || r.type === "list" || r.type === "listItem") && r.children?.length;) r = r.children[r.children.length - 1];
	if (r !== e) return r.type === "paragraph" || r.type === "definition" ? 1 : void 0;
}
var la = /* @__PURE__ */ (() => {
	let e = he("remarkGFM", () => function(e) {
		fi.call(this, e);
		let t = this.data();
		t.toMarkdownExtensions ??= [], t.toMarkdownExtensions.push({ join: [ca] });
	});
	return F(e.plugin, {
		displayName: "Remark<remarkGFMPlugin>",
		group: "Remark"
	}), F(e.options, {
		displayName: "RemarkConfig<remarkGFMPlugin>",
		group: "Remark"
	}), e;
})(), ua = new S("MILKDOWN_KEEP_TABLE_ALIGN_PLUGIN");
function da(e, t) {
	let n = 0;
	return t.forEach((t, r, i) => {
		t === e && (n = i);
	}), n;
}
function fa(e, t) {
	let n = e.content.findDiffStart(t.content);
	if (n == null) return null;
	let r = e.content.findDiffEnd(t.content);
	return r ? {
		from: n,
		to: Math.max(r.b, n)
	} : null;
}
var pa = /* @__PURE__ */ (() => {
	let e = Se(() => new re({
		key: ua,
		appendTransaction: (e, t, n) => {
			if (t.doc === n.doc) return;
			let r = fa(t.doc, n.doc);
			if (!r) return;
			let i, a = (e, t) => {
				if (e.type.name !== "table_cell") return;
				let r = n.doc.resolve(t), a = r.node(r.depth), o = r.node(r.depth - 1).firstChild;
				if (!o) return;
				let s = da(e, a), c = o.maybeChild(s);
				if (!c) return;
				let l = c.attrs.alignment;
				l !== e.attrs.alignment && (i ||= n.tr, i.setNodeMarkup(t, void 0, {
					...e.attrs,
					alignment: l
				}));
			};
			return n.doc.nodesBetween(r.from, r.to, (e, t) => e.type.name !== "table" || (n.doc.nodesBetween(t, t + e.nodeSize, a), !1)), i;
		}
	}));
	return F(e, {
		displayName: "Prose<keepTableAlignPlugin>",
		group: "Prose"
	}), e;
})(), ma = (e) => e.attrs.checked != null, ha = /* @__PURE__ */ (() => {
	let e = O("ToggleTaskChecked", (e) => (t) => (n, r) => {
		let a = ze.type(e), o = (e) => e.type === a && ma(e), s = t;
		if (s ??= i(o)(n.selection.$from)?.from, s == null || s < 0 || s > n.doc.content.size) return !1;
		let c = n.doc.nodeAt(s);
		return !c || !o(c) ? !1 : (r?.(n.tr.setNodeAttribute(s, "checked", !c.attrs.checked)), !0);
	});
	return F(e, {
		displayName: "Command<toggleTaskCheckedCommand>",
		group: "ListItem"
	}), e;
})();
new S("MILKDOWN_TASK_CHECKBOX");
var ga = /* @__PURE__ */ [la].flat(), _a = /* @__PURE__ */ [/* @__PURE__ */ [
	pa,
	oa,
	sa
].flat(), ga].flat(), va = /* @__PURE__ */ [
	ea,
	I,
	bi,
	xi,
	Ci,
	Si,
	Zi,
	$i,
	pi,
	mi
].flat(), ya = /* @__PURE__ */ (() => {
	let e = O("ToggleTaskList", (e) => () => Fe(ze.type(e), {
		listType: Ve.type(e),
		convertList: !1,
		isKind: (e) => e.attrs.checked != null,
		itemAttrs: (e) => ({
			...e.attrs,
			checked: e.attrs.checked ?? !1
		})
	}));
	return F(e, {
		displayName: "Command<toggleTaskListCommand>",
		group: "ListItem"
	}), e;
})();
function ba(e, t = e.get(x).state) {
	let n = He(e, t), i = r(t.selection.$from, ze.type(e));
	return {
		...n,
		strikethrough: c(t, mi.type(e)),
		list: i && i.node.attrs.checked != null ? "task" : n.list
	};
}
var xa = /* @__PURE__ */ [
	va,
	ra,
	aa,
	ia,
	na,
	[
		Mi,
		ji,
		Ni,
		Pi,
		Fi,
		Ii,
		Li,
		Ri,
		zi,
		Bi,
		Ui,
		Wi,
		Vi,
		Hi,
		Gi,
		hi,
		ya,
		ha
	],
	_a
].flat(), Sa = Object.defineProperty, Ca = Object.getOwnPropertySymbols, wa = Object.prototype.hasOwnProperty, Ta = Object.prototype.propertyIsEnumerable, Ea = (e, t, n) => t in e ? Sa(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Da = (e, t) => {
	for (var n in t ||= {}) wa.call(t, n) && Ea(e, n, t[n]);
	if (Ca) for (var n of Ca(t)) Ta.call(t, n) && Ea(e, n, t[n]);
	return e;
};
function L(e, t) {
	return Object.assign(e, { meta: Da({ package: "@milkdown/components" }, t) }), e;
}
var Oa = Object.defineProperty, ka = Object.getOwnPropertySymbols, Aa = Object.prototype.hasOwnProperty, ja = Object.prototype.propertyIsEnumerable, Ma = (e, t, n) => t in e ? Oa(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Na = (e, t) => {
	for (var n in t ||= {}) Aa.call(t, n) && Ma(e, n, t[n]);
	if (ka) for (var n of ka(t)) ja.call(t, n) && Ma(e, n, t[n]);
	return e;
}, R = ye(Na({}, { mode: "preview" }), "linkTooltipStateCtx");
L(R, {
	displayName: "State<link-tooltip>",
	group: "LinkTooltip"
});
var z = ye(Na({}, {
	addLink: () => {},
	editLink: () => {},
	removeLink: () => {}
}), "linkTooltipAPICtx");
L(R, {
	displayName: "API<link-tooltip>",
	group: "LinkTooltip"
});
var B = ye(Na({}, {
	linkIcon: "🔗",
	editButton: "✎",
	removeButton: "⌫",
	confirmButton: "Confirm ⏎",
	onCopyLink: () => {},
	inputPlaceholder: "Paste link..."
}), "linkTooltipConfigCtx");
L(R, {
	displayName: "Config<link-tooltip>",
	group: "LinkTooltip"
});
var Pa = O("ToggleLink", (e) => () => (t) => {
	let { doc: n, selection: r } = t, i = Be.type(e);
	return n.rangeHasMark(r.from, r.to, i) ? (e.get(z.key).removeLink(r.from, r.to), !0) : (e.get(z.key).addLink(r.from, r.to), !0);
}), Fa = Pe("LINK_PREVIEW");
L(Fa[0], {
	displayName: "PreviewTooltipSpec<link-tooltip>",
	group: "LinkTooltip"
}), L(Fa[1], {
	displayName: "PreviewTooltipPlugin<link-tooltip>",
	group: "LinkTooltip"
});
var Ia = Pe("LINK_EDIT");
L(Ia[0], {
	displayName: "EditTooltipSpec<link-tooltip>",
	group: "LinkTooltip"
}), L(Ia[1], {
	displayName: "EditTooltipPlugin<link-tooltip>",
	group: "LinkTooltip"
});
function La({ icon: e, class: t, onClick: n }) {
	return /* @__PURE__ */ A("span", {
		class: Oe("milkdown-icon", t),
		onPointerdown: n,
		innerHTML: e ? je.sanitize(e.trim()) : void 0
	});
}
La.props = {
	icon: {
		type: String,
		required: !1
	},
	class: {
		type: String,
		required: !1
	},
	onClick: {
		type: Function,
		required: !1
	}
};
var Ra = Ce("abcdefghijklmnopqrstuvwxyz0123456789", 8);
function za(e) {
	return `${e}-${Ra()}`;
}
var Ba = Ae({
	props: {
		config: {
			type: Object,
			required: !0
		},
		src: {
			type: Object,
			required: !0
		},
		onConfirm: {
			type: Function,
			required: !0
		},
		onCancel: {
			type: Function,
			required: !0
		}
	},
	setup({ config: e, src: t, onConfirm: n, onCancel: r }) {
		let i = k(t), a = za("milkdown-link-edit");
		Ee(t, (e) => {
			i.value = e;
		});
		let o = () => {
			n(i.value);
		}, s = (e) => {
			e.stopPropagation(), e.key === "Enter" && (e.preventDefault(), o()), e.key === "Escape" && (e.preventDefault(), r());
		};
		return () => /* @__PURE__ */ A("div", { class: "link-edit" }, /* @__PURE__ */ A("input", {
			id: a,
			class: "input-area",
			placeholder: e.value.inputPlaceholder,
			onKeydown: s,
			onInput: (e) => {
				i.value = e.target.value;
			},
			value: i.value
		}), i.value ? /* @__PURE__ */ A(La, {
			class: "button confirm",
			icon: e.value.confirmButton,
			onClick: o
		}) : null);
	}
}), Va = Object.defineProperty, Ha = Object.defineProperties, Ua = Object.getOwnPropertyDescriptors, Wa = Object.getOwnPropertySymbols, Ga = Object.prototype.hasOwnProperty, Ka = Object.prototype.propertyIsEnumerable, qa = (e) => {
	throw TypeError(e);
}, Ja = (e, t, n) => t in e ? Va(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Ya = (e, t) => {
	for (var n in t ||= {}) Ga.call(t, n) && Ja(e, n, t[n]);
	if (Wa) for (var n of Wa(t)) Ka.call(t, n) && Ja(e, n, t[n]);
	return e;
}, Xa = (e, t) => Ha(e, Ua(t)), Za = (e, t, n) => t.has(e) || qa("Cannot " + n), V = (e, t, n) => (Za(e, t, "read from private field"), n ? n.call(e) : t.get(e)), H = (e, t, n) => t.has(e) ? qa("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), U = (e, t, n, r) => (Za(e, t, "write to private field"), t.set(e, n), n), W, G, K, Qa, $a, eo, q, to, no, ro, io, ao, oo, so = {
	from: -1,
	to: -1,
	mark: null
}, co = class {
	constructor(e, t) {
		this.ctx = e, H(this, W), H(this, G), H(this, K, Ya({}, so)), H(this, Qa), H(this, $a), H(this, eo, k("")), H(this, q, () => {
			V(this, ro).call(this), V(this, G).hide(), this.ctx.update(R.key, (e) => Xa(Ya({}, e), { mode: "preview" })), U(this, K, Ya({}, so));
		}), H(this, to, (e) => {
			let t = e.target;
			t && (V(this, W).contains(t) || V(this, q).call(this));
		}), H(this, no, () => {
			document.addEventListener("pointerdown", V(this, to), !0);
		}), H(this, ro, () => {
			document.removeEventListener("pointerdown", V(this, to), !0);
		}), H(this, io, (e) => {
			let t = Ie(e), { from: n, to: r, mark: i } = V(this, K);
			if (t && i?.attrs.href !== t && V(this, ao).call(this)) {
				let e = this.ctx.get(w);
				if (i) e.call(Le.key, { href: t });
				else if (n !== r) e.call(Le.key, {
					href: t,
					title: null
				});
				else {
					let e = this.ctx.get(x), r = Be.type(this.ctx);
					e.dispatch(e.state.tr.insertText(t, n).addMark(n, n + t.length, r.create({ href: t })).scrollIntoView());
				}
			}
			V(this, q).call(this);
		}), H(this, ao, () => {
			let e = this.ctx.get(x), { from: t, to: n } = V(this, K);
			if (t < 0 || n > e.state.doc.content.size) return !1;
			let r = () => {
				let { selection: r } = e.state;
				return r instanceof pe && r.from === t && r.to === n;
			};
			return r() ? !0 : (e.dispatch(e.state.tr.setSelection(pe.create(e.state.doc, t, n))), r());
		}), H(this, oo, (e, t, n) => {
			let r = this.ctx.get(B.key);
			V(this, $a).value = r, V(this, eo).value = e, this.ctx.update(R.key, (e) => Xa(Ya({}, e), { mode: "edit" }));
			let i = this.ctx.get(x);
			i.dispatch(i.state.tr.setSelection(pe.create(i.state.doc, t, n))), V(this, G).show({ getBoundingClientRect: () => se(i, t, n) }, i), V(this, no).call(this), requestAnimationFrame(() => {
				var e;
				(e = V(this, W).querySelector("input")) == null || e.focus();
			});
		}), this.update = (e) => {
			let { state: t } = e, { selection: n } = t;
			if (!(n instanceof pe)) return;
			let { from: r, to: i } = n;
			(r !== V(this, K).from || i !== V(this, K).to) && V(this, q).call(this);
		}, this.destroy = () => {
			V(this, ro).call(this), V(this, Qa).unmount(), V(this, G).destroy(), V(this, W).remove();
		}, this.addLink = (e, t) => {
			U(this, K, {
				from: e,
				to: t,
				mark: null
			}), V(this, oo).call(this, "", e, t);
		}, this.editLink = (e, t, n) => {
			U(this, K, {
				from: t,
				to: n,
				mark: e
			}), V(this, oo).call(this, e.attrs.href, t, n);
		}, this.removeLink = (e, t) => {
			let n = this.ctx.get(x), r = n.state.tr;
			r.removeMark(e, t, Be.type(this.ctx)), n.dispatch(r), V(this, q).call(this);
		}, U(this, $a, k(this.ctx.get(B.key)));
		let n = document.createElement("div");
		n.className = "milkdown-link-edit";
		let r = ke(Ba, {
			config: V(this, $a),
			src: V(this, eo),
			onConfirm: V(this, io),
			onCancel: V(this, q)
		});
		r.mount(n), U(this, Qa, r), U(this, W, n), U(this, G, new Ne({
			content: n,
			debounce: 0,
			shouldShow: () => !1
		})), V(this, G).onHide = () => {
			requestAnimationFrame(() => {
				t.dom.focus({ preventScroll: !0 });
			});
		}, V(this, G).update(t);
	}
};
W = /* @__PURE__ */ new WeakMap(), G = /* @__PURE__ */ new WeakMap(), K = /* @__PURE__ */ new WeakMap(), Qa = /* @__PURE__ */ new WeakMap(), $a = /* @__PURE__ */ new WeakMap(), eo = /* @__PURE__ */ new WeakMap(), q = /* @__PURE__ */ new WeakMap(), to = /* @__PURE__ */ new WeakMap(), no = /* @__PURE__ */ new WeakMap(), ro = /* @__PURE__ */ new WeakMap(), io = /* @__PURE__ */ new WeakMap(), ao = /* @__PURE__ */ new WeakMap(), oo = /* @__PURE__ */ new WeakMap();
var lo = Object.defineProperty, uo = Object.defineProperties, fo = Object.getOwnPropertyDescriptors, po = Object.getOwnPropertySymbols, mo = Object.prototype.hasOwnProperty, ho = Object.prototype.propertyIsEnumerable, go = (e, t, n) => t in e ? lo(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, _o = (e, t) => {
	for (var n in t ||= {}) mo.call(t, n) && go(e, n, t[n]);
	if (po) for (var n of po(t)) ho.call(t, n) && go(e, n, t[n]);
	return e;
}, vo = (e, t) => uo(e, fo(t));
function yo(e) {
	let t;
	e.update(z.key, (e) => vo(_o({}, e), {
		addLink: (e, n) => {
			t?.addLink(e, n);
		},
		editLink: (e, n, r) => {
			t?.editLink(e, n, r);
		},
		removeLink: (e, n) => {
			t?.removeLink(e, n);
		}
	})), e.set(Ia.key, { view: (n) => (t = new co(e, n), t) });
}
function bo(e, t, n, r, i) {
	let a = {
		start: -1,
		end: -1
	};
	return n.nodesBetween(r, i, (n, r) => {
		if (a.start > -1) return !1;
		a.start === -1 && e.isInSet(n.marks) && t === n && (a = {
			start: r,
			end: r + Math.max(n.textContent.length, 1)
		});
	}), a;
}
function xo(e, t, n) {
	let r = t.posAtCoords({
		left: n.clientX,
		top: n.clientY
	});
	if (!r) return;
	let { pos: i } = r, a = t.state.doc.nodeAt(i);
	if (!a) return;
	let o = a.marks.find((t) => t.type === Be.mark.type(e));
	if (o && Fa.pluginKey()) return {
		show: !0,
		pos: i,
		node: a,
		mark: o
	};
}
var So = Ae({
	props: {
		config: {
			type: Object,
			required: !0
		},
		src: {
			type: Object,
			required: !0
		},
		onEdit: {
			type: Object,
			required: !0
		},
		onRemove: {
			type: Object,
			required: !0
		}
	},
	setup({ config: e, src: t, onEdit: n, onRemove: r }) {
		let i = De(() => Ie(t.value)), a = (e) => {
			e.preventDefault(), e.stopPropagation(), n.value();
		}, o = (e) => {
			e.preventDefault(), e.stopPropagation(), r.value();
		}, s = (n) => {
			n.preventDefault();
			let r = t.value;
			navigator.clipboard && r && navigator.clipboard.writeText(r).then(() => {
				e.value.onCopyLink(r);
			}).catch((e) => console.error(e));
		};
		return () => /* @__PURE__ */ A("div", { class: "link-preview" }, /* @__PURE__ */ A(La, {
			class: "button link-icon",
			icon: e.value.linkIcon,
			onClick: s
		}), /* @__PURE__ */ A("a", {
			href: i.value,
			target: "_blank",
			rel: "noopener noreferrer",
			class: "link-display"
		}, t.value), /* @__PURE__ */ A(La, {
			class: "button link-edit-button",
			icon: e.value.editButton,
			onClick: a
		}), /* @__PURE__ */ A(La, {
			class: "button link-remove-button",
			icon: e.value.removeButton,
			onClick: o
		}));
	}
}), Co = (e) => {
	throw TypeError(e);
}, wo = (e, t, n) => t.has(e) || Co("Cannot " + n), J = (e, t, n) => (wo(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Y = (e, t, n) => t.has(e) ? Co("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), X = (e, t, n, r) => (wo(e, t, "write to private field"), t.set(e, n), n), Z, Q, To, Eo, Do, Oo, ko, Ao, $, jo, Mo, No, Po, Fo, Io, Lo = class {
	constructor(e, t) {
		this.ctx = e, Y(this, Z), Y(this, Q), Y(this, To), Y(this, Eo), Y(this, Do, k("")), Y(this, Oo, k(() => {})), Y(this, ko, k(() => {})), Y(this, Ao), Y(this, $, !1), Y(this, jo), Y(this, Mo, !1), Y(this, No, ({ mode: e }) => {
			e === "edit" && J(this, Io).call(this);
		}), Y(this, Po, () => {
			X(this, Mo, !0);
		}), Y(this, Fo, () => {
			X(this, Mo, !1);
		}), Y(this, Io, () => {
			J(this, Q).hide(), J(this, Q).element.removeEventListener("mouseenter", J(this, Po)), J(this, Q).element.removeEventListener("mouseleave", J(this, Fo));
		}), this.show = (e, t, n, r) => {
			J(this, Eo).value = this.ctx.get(B.key), J(this, Do).value = e.attrs.href, J(this, Oo).value = () => {
				this.ctx.get(z.key).editLink(e, t, n);
			}, J(this, ko).value = () => {
				this.ctx.get(z.key).removeLink(t, n), J(this, Io).call(this);
			}, J(this, $) || (J(this, Ao).mount(J(this, Z)), X(this, $, !0)), J(this, Q).show({ getBoundingClientRect: () => r }, J(this, jo)), J(this, Q).element.addEventListener("mouseenter", J(this, Po)), J(this, Q).element.addEventListener("mouseleave", J(this, Fo));
		}, this.hide = () => {
			J(this, Mo) || J(this, Io).call(this);
		}, this.update = () => {}, this.destroy = () => {
			J(this, $) && J(this, Ao).unmount(), J(this, To).off(J(this, No)), J(this, Q).destroy(), J(this, Z).remove();
		}, X(this, jo, t), X(this, Eo, k(this.ctx.get(B.key))), X(this, Ao, ke(So, {
			config: J(this, Eo),
			src: J(this, Do),
			onEdit: J(this, Oo),
			onRemove: J(this, ko)
		})), X(this, Z, document.createElement("div")), J(this, Z).className = "milkdown-link-preview", X(this, Q, new Ne({
			debounce: 0,
			content: J(this, Z),
			shouldShow: () => !1
		})), J(this, Q).update(t), X(this, To, e.use(R.key)), J(this, To).on(J(this, No));
	}
};
Z = /* @__PURE__ */ new WeakMap(), Q = /* @__PURE__ */ new WeakMap(), To = /* @__PURE__ */ new WeakMap(), Eo = /* @__PURE__ */ new WeakMap(), Do = /* @__PURE__ */ new WeakMap(), Oo = /* @__PURE__ */ new WeakMap(), ko = /* @__PURE__ */ new WeakMap(), Ao = /* @__PURE__ */ new WeakMap(), $ = /* @__PURE__ */ new WeakMap(), jo = /* @__PURE__ */ new WeakMap(), Mo = /* @__PURE__ */ new WeakMap(), No = /* @__PURE__ */ new WeakMap(), Po = /* @__PURE__ */ new WeakMap(), Fo = /* @__PURE__ */ new WeakMap(), Io = /* @__PURE__ */ new WeakMap();
function Ro(e) {
	let t, n = Me((n, r) => {
		if (!t || !n.hasFocus() || e.get(R.key).mode === "edit") return;
		let i = xo(e, n, r);
		if (i) {
			let e = n.state.doc.resolve(i.pos), r = bo(i.mark, i.node, n.state.doc, e.before(), e.after()), a = r.start, o = r.end;
			t.show(i.mark, a, o, se(n, a, o));
		} else t.hide();
	}, 50);
	e.set(Fa.key, {
		props: { handleDOMEvents: {
			mousemove: n,
			mouseleave: () => {
				setTimeout(() => {
					t?.hide();
				}, 50);
			}
		} },
		view: (n) => (t = new Lo(e, n), t)
	});
}
function zo(e) {
	Ro(e), yo(e);
}
var Bo = [
	R,
	z,
	B,
	Fa,
	Ia,
	Pa
].flat();
export { an as C, ya as S, At as T, Li as _, Hi as a, I as b, Ui as c, ba as d, xa as f, Ri as g, Fi as h, Pa as i, wi as l, Ii as m, B as n, Vi as o, Pi as p, Bo as r, Wi as s, zo as t, Bi as u, Gi as v, ft as w, hi as x, _i as y };
