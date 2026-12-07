import { $t as e, B as t, Bt as n, Ct as r, Ft as i, G as a, Gt as o, Ht as s, It as c, J as l, Jt as u, Kt as d, L as f, Lt as p, M as m, Mt as h, Nt as g, Pt as _, Qt as v, Rt as ee, Ut as y, V as te, Vt as ne, Wt as b, Xt as x, Yt as S, Zt as C, ct as w, en as re, j as ie, jt as ae, kt as oe, l as se, ln as ce, m as le, ot as ue, q as de, qt as fe, rn as pe, st as me, tn as he, tt as ge, ut as _e } from "./lib-mHHIwPIm.js";
import { _ as ve, a as ye, c as T, d as be, i as xe, l as Se, m as Ce, n as we, p as Te, r as Ee, t as E, u as De } from "./lib-7WV3gUjR.js";
import { _ as D, c as Oe, d as O, g as ke, h as Ae, l as je, o as Me, s as Ne, u as Pe, y as Fe } from "./floating-ui.dom-0Gnx_Hgk.js";
import { a as Ie, n as Le, r as Re } from "./lib-JwuuTLGu.js";
import { _ as ze, b as Be, v as Ve, x as He } from "./lib-DDmJpY3K.js";
import { _ as Ue, c as We, d as Ge, f as Ke, g as qe, h as Je, i as Ye, l as Xe, m as Ze, n as Qe, p as $e, r as et, s as tt, t as nt, u as rt, v as it, y as at } from "./dist-BhyHyAIb.js";
// node_modules/.pnpm/@milkdown+components@7.23.1_@codemirror+language@6.13.1_@codemirror+state@6.7.6_@codemirror+view@6.44.2_typescript@6.0.3/node_modules/@milkdown/components/lib/image-block/index.js
var ot = Object.defineProperty, st = Object.getOwnPropertySymbols, ct = Object.prototype.hasOwnProperty, lt = Object.prototype.propertyIsEnumerable, ut = (e, t, n) => t in e ? ot(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, dt = (e, t) => {
	for (var n in t ||= {}) ct.call(t, n) && ut(e, n, t[n]);
	if (st) for (var n of st(t)) lt.call(t, n) && ut(e, n, t[n]);
	return e;
};
function ft(e, t) {
	return Object.assign(e, { meta: dt({ package: "@milkdown/components" }, t) }), e;
}
var pt = we({
	imageIcon: "🌌",
	captionIcon: "💬",
	uploadButton: "Upload file",
	confirmButton: "Confirm ⏎",
	uploadPlaceholderText: "or paste the image link ...",
	captionPlaceholderText: "Image caption",
	onUpload: (e) => Promise.resolve(URL.createObjectURL(e))
}, "imageBlockConfigCtx");
ft(pt, {
	displayName: "Config<image-block>",
	group: "ImageBlock"
});
function mt(e) {
	return ae(e, "paragraph", (e, t, n) => {
		if (e.children?.length !== 1) return;
		let r = e.children?.[0];
		if (!r || r.type !== "image") return;
		let { url: i, alt: a, title: o } = r, s = {
			type: "image-block",
			url: i,
			alt: a,
			title: o
		};
		n.children.splice(t, 1, s);
	});
}
var ht = be("remark-image-block", () => () => mt);
ft(ht.plugin, {
	displayName: "Remark<remarkImageBlock>",
	group: "ImageBlock"
}), ft(ht.options, {
	displayName: "RemarkConfig<remarkImageBlock>",
	group: "ImageBlock"
});
var gt = 1, _t = gt.toFixed(2), vt = /^\d+\.\d+$/, yt = /^\d+\.\d{2}$/;
function bt(e) {
	let t = e.toFixed(2);
	return yt.test(t) && Number(t) > 0 ? t : null;
}
function xt(e) {
	let t = bt(e);
	return t === null || t === _t;
}
function St(e) {
	if (vt.test(e)) {
		let t = bt(Number(e));
		return {
			alt: null,
			ratio: t === null ? gt : Number(t)
		};
	}
	let t = e.lastIndexOf("|");
	if (t !== -1) {
		let n = e.slice(t + 1);
		if (yt.test(n) && bt(Number(n)) !== null) return {
			alt: e.slice(0, t),
			ratio: Number(n)
		};
	}
	return {
		alt: e,
		ratio: gt
	};
}
function Ct({ alt: e, ratio: t }) {
	let n = bt(t) ?? _t;
	return e === null ? n : n === _t ? St(e).alt === e ? e : `${e}|${_t}` : `${e}|${n}`;
}
var wt = Object.defineProperty, Tt = Object.getOwnPropertySymbols, Et = Object.prototype.hasOwnProperty, Dt = Object.prototype.propertyIsEnumerable, Ot = (e, t, n) => t in e ? wt(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, kt = (e, t) => {
	for (var n in t ||= {}) Et.call(t, n) && Ot(e, n, t[n]);
	if (Tt) for (var n of Tt(t)) Dt.call(t, n) && Ot(e, n, t[n]);
	return e;
}, At = "image-block", jt = T("image-block", () => ({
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
		tag: `img[data-type="${At}"]`,
		getAttrs: (e) => {
			if (!(e instanceof HTMLElement)) throw ce(e);
			return {
				src: e.getAttribute("src") || "",
				alt: e.getAttribute("alt"),
				caption: e.getAttribute("caption") || "",
				ratio: Number(e.getAttribute("ratio") ?? 1)
			};
		}
	}],
	toDOM: (e) => ["img", kt({ "data-type": At }, e.attrs)],
	parseMarkdown: {
		match: ({ type: e }) => e === "image-block",
		runner: (e, t, n) => {
			let r = t.url, i = t.title ?? "", { alt: a, ratio: o } = St(t.alt ?? "");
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
				alt: Ct({
					alt: t.attrs.alt,
					ratio: Number.parseFloat(t.attrs.ratio)
				})
			}), e.closeNode();
		}
	}
}));
ft(jt.node, {
	displayName: "NodeSchema<image-block>",
	group: "ImageBlock"
});
function Mt(e, t) {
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
var Nt = ve("abcdefghijklmnopqrstuvwxyz0123456789", 8);
function Pt(e) {
	return `${e}-${Nt()}`;
}
function Ft({ icon: e, class: t, onClick: n }) {
	return /* @__PURE__ */ O("span", {
		class: Me("milkdown-icon", t),
		onPointerdown: n,
		innerHTML: e ? Fe.sanitize(e.trim()) : void 0
	});
}
Ft.props = {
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
var It = Pe({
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
		let u = D(!1), d = D(), f = D(t.value ?? ""), p = Pt("milkdown-image-link"), m = Pt("milkdown-image-upload"), h = D(t.value?.length !== 0), g = (e) => {
			let t = e.target.value;
			h.value = t.length !== 0, f.value = t;
		}, _ = (e) => {
			e.key === "Enter" && n(d.value?.value ?? "");
		}, v = () => {
			n(d.value?.value ?? "");
		}, ee = (e) => {
			let t = e.target.files?.[0];
			t && r(t).then((e) => {
				e && (n(e), h.value = !0);
			}).catch((e) => {
				console.error("An error occurred while uploading image"), console.error(e);
			});
		};
		return () => /* @__PURE__ */ O("div", { class: Me("image-edit", c) }, /* @__PURE__ */ O(Ft, {
			icon: i,
			class: "image-icon"
		}), /* @__PURE__ */ O("div", { class: Me("link-importer", u.value && "focus") }, /* @__PURE__ */ O("input", {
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
		}), !h.value && /* @__PURE__ */ O("div", { class: "placeholder" }, /* @__PURE__ */ O("input", {
			disabled: e.value,
			class: "hidden",
			id: m,
			type: "file",
			accept: "image/*",
			onChange: ee
		}), /* @__PURE__ */ O("label", {
			class: "uploader",
			for: m
		}, /* @__PURE__ */ O(Ft, { icon: a })), /* @__PURE__ */ O("span", {
			class: "text",
			onClick: () => d.value?.focus()
		}, s))), f.value && /* @__PURE__ */ O(Oe, null, /* @__PURE__ */ O("div", { class: "image-preview" }, /* @__PURE__ */ O("img", {
			src: f.value,
			alt: "",
			onError: (e) => Promise.resolve(l?.(e)).catch(() => {})
		})), /* @__PURE__ */ O("div", {
			class: "confirm",
			onClick: () => v()
		}, /* @__PURE__ */ O(Ft, { icon: o }))));
	}
}), Lt = Pe({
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
		let s = D(), c = D(), l = D(!!n.value?.length), u = Pt("milkdown-image-caption"), d = D(0), f = () => {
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
		return () => /* @__PURE__ */ O(Oe, null, /* @__PURE__ */ O("div", { class: "image-wrapper" }, /* @__PURE__ */ O("div", { class: "operation" }, /* @__PURE__ */ O("div", {
			class: "operation-item",
			onPointerdown: p
		}, /* @__PURE__ */ O(Ft, { icon: o.captionIcon }))), /* @__PURE__ */ O("img", {
			ref: s,
			"data-type": At,
			onLoad: f,
			src: e.value,
			alt: t.value || n.value,
			onError: (e) => Promise.resolve(o.onImageLoadError?.call(o, e)).catch(() => {})
		}), /* @__PURE__ */ O("div", {
			ref: c,
			class: "image-resize-handle",
			onPointerdown: v
		})), l.value && /* @__PURE__ */ O("input", {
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
}), Rt = Object.defineProperty, zt = Object.getOwnPropertySymbols, Bt = Object.prototype.hasOwnProperty, Vt = Object.prototype.propertyIsEnumerable, Ht = (e, t, n) => t in e ? Rt(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Ut = (e, t) => {
	for (var n in t ||= {}) Bt.call(t, n) && Ht(e, n, t[n]);
	if (zt) for (var n of zt(t)) Vt.call(t, n) && Ht(e, n, t[n]);
	return e;
}, Wt = Pe({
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
		return () => t.value?.length ? /* @__PURE__ */ O(Lt, Ut({}, e)) : /* @__PURE__ */ O(It, {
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
}), Gt = Ce(jt.node, (e) => (t, n, r) => {
	let i = D(t.attrs.src), a = D(t.attrs.alt), o = D(t.attrs.caption), s = D(t.attrs.ratio), c = D(!1), l = D(!n.editable), u = (e, t) => {
		if (!n.editable) return;
		let i = r();
		if (i == null) return;
		let a = n.state.doc.nodeAt(i);
		if (e === "ratio" && a?.attrs.ratio === t) return;
		let o = n.state.tr.setNodeAttribute(i, e, e === "src" ? Fe.sanitize(t) : t);
		e === "ratio" && a?.attrs.alt === "" && !xt(t) && o.setNodeAttribute(i, "alt", null), n.dispatch(o);
	}, d = e.get(pt.key), f = Ne(Wt, {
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
	let m = ke(() => {
		c.value ? p.classList.add("selected") : p.classList.remove("selected");
	}), h = Mt(i, d.proxyDomURL), g = (e) => {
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
ft(Gt, {
	displayName: "NodeView<image-block>",
	group: "ImageBlock"
}), [
	ht,
	jt,
	Gt,
	pt
].flat();
// node_modules/.pnpm/prosemirror-safari-ime-span@1.0.4/node_modules/prosemirror-safari-ime-span/dist/index.js
var Kt = typeof navigator < "u" ? navigator : null, qt = Kt && Kt.userAgent || "", Jt = /Edge\/(\d+)/.exec(qt), Yt = /MSIE \d/.exec(qt), Xt = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(qt), Zt = !(Yt || Xt || Jt) && !!Kt && /Apple Computer/.test(Kt.vendor), Qt = new me("safari-ime-span"), $t = !1, en = {
	key: Qt,
	props: {
		decorations: nn,
		handleDOMEvents: {
			compositionstart: () => {
				$t = !0;
			},
			compositionend: () => {
				$t = !1;
			}
		}
	},
	view: () => ({ update: tn })
};
function tn(e) {
	$t && e.dom.offsetHeight;
}
function nn(e) {
	let { $from: t, $to: n, to: r } = e.selection;
	if ($t && t.sameParent(n)) {
		let t = ie.widget(r, rn, {
			ignoreSelection: !0,
			key: "safari-ime-span"
		});
		return m.create(e.doc, [t]);
	}
}
function rn(e) {
	let t = e.dom.ownerDocument.createElement("span");
	return t.className = "ProseMirror-safari-ime-span", t;
}
var an = new ue(Zt ? en : { key: Qt });
// node_modules/.pnpm/ccount@2.0.1/node_modules/ccount/index.js
function on(e, t) {
	let n = String(e);
	if (typeof t != "string") throw TypeError("Expected character");
	let r = 0, i = n.indexOf(t);
	for (; i !== -1;) r++, i = n.indexOf(t, i + t.length);
	return r;
}
// node_modules/.pnpm/escape-string-regexp@5.0.0/node_modules/escape-string-regexp/index.js
function sn(e) {
	if (typeof e != "string") throw TypeError("Expected a string");
	return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}
// node_modules/.pnpm/mdast-util-find-and-replace@3.0.5/node_modules/mdast-util-find-and-replace/lib/index.js
function cn(e, t, n) {
	let r = c((n || {}).ignore || []), i = ln(t), a = -1;
	for (; ++a < i.length;) g(e, o);
	function o(e, t, n) {
		if (e.type === "text" && typeof n == "number") return s(e, t, n);
		if (r(e, n, t[t.length - 1])) return h;
	}
	function s(e, t, n) {
		let r = t[t.length - 1], o = i[a][0], s = i[a][1], c = 0, l = !1, u = [];
		o.lastIndex = 0;
		let d = o.exec(e.value);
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
				o.lastIndex = n + (/[uv]/.test(o.flags) && t > 65535 ? 2 : 1);
			}
			if (!o.global) break;
			d = o.exec(e.value);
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
function ln(e) {
	if (!Array.isArray(e)) throw TypeError("Expected find and replace tuple or list of tuples");
	let t = [], n = !e[0] || Array.isArray(e[0]) ? e : [e], r = -1;
	for (; ++r < n.length;) {
		let e = n[r];
		t.push([un(e[0]), dn(e[1])]);
	}
	return t;
}
function un(e) {
	return typeof e == "string" ? new RegExp(sn(e), "g") : e;
}
function dn(e) {
	return typeof e == "function" ? e : function() {
		return e;
	};
}
// node_modules/.pnpm/mdast-util-gfm-autolink-literal@2.1.2/node_modules/mdast-util-gfm-autolink-literal/lib/index.js
var fn = "phrasing", pn = [
	"autolink",
	"link",
	"image",
	"label"
];
function mn() {
	return {
		transforms: [Sn],
		enter: {
			literalAutolink: gn,
			literalAutolinkEmail: _n,
			literalAutolinkHttp: _n,
			literalAutolinkWww: _n
		},
		exit: {
			literalAutolink: xn,
			literalAutolinkEmail: bn,
			literalAutolinkHttp: vn,
			literalAutolinkWww: yn
		}
	};
}
function hn() {
	return { unsafe: [
		{
			character: "@",
			before: "[+\\-.\\w]",
			after: "[\\-.\\w]",
			inConstruct: fn,
			notInConstruct: pn
		},
		{
			character: ".",
			before: "[Ww]{3}",
			inConstruct: fn,
			notInConstruct: pn
		},
		{
			character: ":",
			before: "[PSps]",
			after: "\\/",
			inConstruct: fn,
			notInConstruct: pn
		}
	] };
}
function gn(e) {
	this.enter({
		type: "link",
		title: null,
		url: "",
		children: [],
		position: void 0
	}, e);
}
function _n(e) {
	this.config.enter.autolinkProtocol.call(this, e);
}
function vn(e) {
	this.config.exit.autolinkProtocol.call(this, e);
}
function yn(e) {
	this.config.exit.data.call(this, e);
	let t = this.stack[this.stack.length - 1];
	t.type, t.url = "http://" + this.sliceSerialize(e);
}
function bn(e) {
	this.config.exit.autolinkEmail.call(this, e);
}
function xn(e) {
	this.exit(e);
}
function Sn(e) {
	cn(e, [
		[/(?<![\da-z])(https?:\/\/|www(?=\.))([\w-]*\.[\w\-.]*)([^\t\n\r ]*)/gi, Cn],
		[/(?<![\w+\-.@])xmpp:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)(\/(?:[\w\-/]|\.(?=[\dA-Za-z]))*)?/g, En],
		[/(?<![\w+\-.@])mailto:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g, Tn],
		[/(?<![\w+\-.]|(?:^|[^\d@A-Za-z])(?:mailto|xmpp):)([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g, wn]
	], { ignore: ["link", "linkReference"] });
}
function Cn(e, t, n, r, i) {
	if (!kn(i)) return !1;
	let a = "";
	if (/^w/i.test(t) && (n = t + n, t = "", a = "http://"), C(n.charCodeAt(0)) || !Dn(n)) return !1;
	let o = On(n + r), s = {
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
function wn(e, t, n) {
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
function Tn(e, t, n) {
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
function En(e, t, n, r, i) {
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
function Dn(e) {
	let t = e.split(".");
	return !(t.length < 2 || t[t.length - 1] && (/_/.test(t[t.length - 1]) || !/[\dA-Za-z]/.test(t[t.length - 1])) || t[t.length - 2] && (/_/.test(t[t.length - 2]) || !/[\dA-Za-z]/.test(t[t.length - 2])));
}
function On(e) {
	let t = e.length;
	for (; t > 0;) {
		let n = e.charCodeAt(t - 1);
		if (n === 33 || n === 34 || n === 38 || n === 39 || n === 41 || n === 44 || n === 46 || n === 58 || n === 59 || n === 60 || n === 62 || n === 63 || n === 93 || n === 125) t--;
		else break;
	}
	if (t === e.length) return [e, void 0];
	let n = e.slice(t);
	e = e.slice(0, t);
	let r = n.indexOf(")"), i = on(e, "("), a = on(e, ")");
	for (; r !== -1 && i > a;) e += n.slice(0, r + 1), n = n.slice(r + 1), r = n.indexOf(")"), a++;
	return [e, n];
}
function kn(e) {
	let t = e.input.charCodeAt(e.index - 1);
	return e.index === 0 || v(t) || C(t);
}
// node_modules/.pnpm/mdast-util-gfm-footnote@2.1.0/node_modules/mdast-util-gfm-footnote/lib/index.js
zn.peek = Rn;
function An() {
	this.buffer();
}
function jn(e) {
	this.enter({
		type: "footnoteReference",
		identifier: "",
		label: ""
	}, e);
}
function Mn() {
	this.buffer();
}
function Nn(e) {
	this.enter({
		type: "footnoteDefinition",
		identifier: "",
		label: "",
		children: []
	}, e);
}
function Pn(t) {
	let n = this.resume(), r = this.stack[this.stack.length - 1];
	r.type, r.identifier = e(this.sliceSerialize(t)).toLowerCase(), r.label = n;
}
function Fn(e) {
	this.exit(e);
}
function In(t) {
	let n = this.resume(), r = this.stack[this.stack.length - 1];
	r.type, r.identifier = e(this.sliceSerialize(t)).toLowerCase(), r.label = n;
}
function Ln(e) {
	this.exit(e);
}
function Rn() {
	return "[";
}
function zn(e, t, n, r) {
	let i = n.createTracker(r), a = i.move("[^"), o = n.enter("footnoteReference"), s = n.enter("reference");
	return a += i.move(n.safe(n.associationId(e), {
		after: "]",
		before: a
	})), s(), o(), a += i.move("]"), a;
}
function Bn() {
	return {
		enter: {
			gfmFootnoteCallString: An,
			gfmFootnoteCall: jn,
			gfmFootnoteDefinitionLabelString: Mn,
			gfmFootnoteDefinition: Nn
		},
		exit: {
			gfmFootnoteCallString: Pn,
			gfmFootnoteCall: Fn,
			gfmFootnoteDefinitionLabelString: In,
			gfmFootnoteDefinition: Ln
		}
	};
}
function Vn(e) {
	let t = !1;
	return e && e.firstLineBlank && (t = !0), {
		handlers: {
			footnoteDefinition: n,
			footnoteReference: zn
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
		})), c(), o += a.move("]:"), e.children && e.children.length > 0 && (a.shift(4), o += a.move((t ? "\n" : " ") + r.indentLines(r.containerFlow(e, a.current()), t ? Un : Hn))), s(), o;
	}
}
function Hn(e, t, n) {
	return t === 0 ? e : Un(e, t, n);
}
function Un(e, t, n) {
	return (n ? "" : "    ") + e;
}
// node_modules/.pnpm/mdast-util-gfm-strikethrough@2.0.1/node_modules/mdast-util-gfm-strikethrough/lib/index.js
var Wn = [
	"autolink",
	"destinationLiteral",
	"destinationRaw",
	"reference",
	"titleQuote",
	"titleApostrophe"
];
Yn.attention = Xn, Yn.peek = Zn;
function Gn() {
	return {
		canContainEols: ["delete"],
		enter: { strikethrough: qn },
		exit: { strikethrough: Jn }
	};
}
function Kn() {
	return {
		handlers: { delete: Yn },
		unsafe: [{
			character: "~",
			inConstruct: "phrasing",
			notInConstruct: Wn
		}]
	};
}
function qn(e) {
	this.enter({
		type: "delete",
		children: [],
		position: void 0
	}, e);
}
function Jn(e) {
	this.exit(e);
}
function Yn(e, t, n, r) {
	let i = n.createTracker(r), a = n.stack.includes("strikethrough") ? "~" : "~~", o = n.enter("strikethrough"), s = i.move(a);
	return s += n.containerPhrasing(e, {
		...i.current(),
		before: s,
		after: "~"
	}), s += i.move(a), o(), s;
}
function Xn() {
	return {
		construct: "strikethrough",
		markers: ["~"],
		sizes: [2, 1]
	};
}
function Zn() {
	return "~";
}
// node_modules/.pnpm/markdown-table@3.1.0/node_modules/markdown-table/index.js
function Qn(e) {
	return e.length;
}
function $n(e, t) {
	let n = t || {}, r = (n.align || []).concat(), i = n.stringLength || Qn, a = [], o = [], s = [], c = [], l = 0, u = -1;
	for (; ++u < e.length;) {
		let t = [], r = [], a = -1;
		for (e[u].length > l && (l = e[u].length); ++a < e[u].length;) {
			let o = er(e[u][a]);
			if (n.alignDelimiters !== !1) {
				let e = i(o);
				r[a] = e, (c[a] === void 0 || e > c[a]) && (c[a] = e);
			}
			t.push(o);
		}
		o[u] = t, s[u] = r;
	}
	let d = -1;
	if (typeof r == "object" && "length" in r) for (; ++d < l;) a[d] = tr(r[d]);
	else {
		let e = tr(r);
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
function er(e) {
	return e == null ? "" : String(e);
}
function tr(e) {
	let t = typeof e == "string" ? e.codePointAt(0) : 0;
	return t === 67 || t === 99 ? 99 : t === 76 || t === 108 ? 108 : t === 82 || t === 114 ? 114 : 0;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/blockquote.js
function nr(e, t, n, r) {
	let i = n.enter("blockquote"), a = n.createTracker(r);
	a.move("> "), a.shift(2);
	let o = n.indentLines(n.containerFlow(e, a.current()), rr);
	return i(), o;
}
function rr(e, t, n) {
	return ">" + (n ? "" : " ") + e;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/pattern-in-scope.js
function ir(e, t) {
	return ar(e, t.inConstruct, !0) && !ar(e, t.notInConstruct, !1);
}
function ar(e, t, n) {
	if (typeof t == "string" && (t = [t]), !t || t.length === 0) return n;
	let r = -1;
	for (; ++r < t.length;) if (e.includes(t[r])) return !0;
	return !1;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/break.js
function or(e, t, n, r) {
	let i = -1;
	for (; ++i < n.unsafe.length;) {
		let e = n.unsafe[i];
		if (e.character === "\n" && !e.before && !e.after && ir(n.stack, e)) return /[\t ]/.test(r.before) ? "" : " ";
	}
	return "\\\n";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/format-code-as-indented.js
function sr(e, t) {
	return !(t.options.fences !== !1 || !e.value || e.lang || !/[^\n\r ]/.test(e.value) || /^[\t ]*(?:[\n\r]|$)|(?:^|[\n\r])[\t ]*$/.test(e.value));
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-fence.js
function cr(e) {
	let t = e.options.fence || "`";
	if (t !== "`" && t !== "~") throw Error("Cannot serialize code with `" + t + "` for `options.fence`, expected `` ` `` or `~`");
	return t;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/code.js
function lr(e, t, n, r) {
	let i = cr(n), a = e.value || "";
	if (sr(e, n)) {
		let e = n.enter("codeIndented"), t = n.indentLines(a, ur);
		return e(), t;
	}
	let o = n.createTracker(r), s = i.repeat(Math.max(_(a, i) + 1, 3)), c = n.enter("codeFenced"), l = i === "`" ? "GraveAccent" : "Tilde", u = o.move(s);
	if (e.lang) {
		let t = n.enter(`codeFencedLang${l}`);
		u += o.move(n.safe(e.lang, {
			before: u,
			after: " ",
			encode: ["`"],
			...o.current()
		})), t();
	}
	if (e.lang && e.meta) {
		let t = n.enter(`codeFencedMeta${l}`);
		u += o.move(" "), u += o.move(n.safe(e.meta, {
			before: u,
			after: "\n",
			encode: ["`"],
			...o.current()
		})), t();
	}
	return u += o.move("\n"), a && (u += o.move(a + "\n")), u += o.move(s), c(), u;
}
function ur(e, t, n) {
	return (n ? "" : "    ") + e;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-quote.js
function dr(e) {
	let t = e.options.quote || "\"";
	if (t !== "\"" && t !== "'") throw Error("Cannot serialize title with `" + t + "` for `options.quote`, expected `\"`, or `'`");
	return t;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/definition.js
function fr(e, t, n, r) {
	let i = dr(n), a = i === "\"" ? "Quote" : "Apostrophe", o = n.enter("definition"), s = n.enter("label"), c = n.createTracker(r), l = c.move("[");
	return l += c.move(n.safe(n.associationId(e), {
		before: l,
		after: "]",
		...c.current()
	})), l += c.move("]: "), s(), !e.url || /^<|[\0- \u007F]/.test(e.url) ? (s = n.enter("destinationLiteral"), l += c.move("<"), l += c.move(n.safe(e.url, {
		before: l,
		after: ">",
		...c.current()
	})), l += c.move(">")) : (s = n.enter("destinationRaw"), l += c.move(n.safe(e.url, {
		before: l,
		after: e.title ? " " : "\n",
		...c.current()
	}))), s(), e.title && (s = n.enter(`title${a}`), l += c.move(" " + i), l += c.move(n.safe(e.title, {
		before: l,
		after: i,
		...c.current()
	})), l += c.move(i), s()), o(), l;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-emphasis.js
function pr(e) {
	let t = e.options.emphasis || "*";
	if (t !== "*" && t !== "_") throw Error("Cannot serialize emphasis with `" + t + "` for `options.emphasis`, expected `*`, or `_`");
	return t;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/character.js
function mr(e) {
	let t = e.codePointAt(0);
	return t === void 0 ? "" : String.fromCodePoint(t);
}
function k(e) {
	let t = e.codePointAt(e.length - 2);
	return t !== void 0 && t > 65535 ? e.slice(-2) : e.slice(-1);
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/encode-character-reference.js
function hr(e) {
	return "&#x" + e.toString(16).toUpperCase() + ";";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/encode-info.js
function gr(e, t, n) {
	let r = s(e), i = s(t);
	return r === void 0 ? i === void 0 ? n === "_" ? {
		inside: !0,
		outside: !0
	} : {
		inside: !1,
		outside: !1
	} : i === 1 ? {
		inside: !0,
		outside: !0
	} : {
		inside: !1,
		outside: !0
	} : r === 1 ? i === void 0 ? {
		inside: !1,
		outside: !1
	} : i === 1 ? {
		inside: !0,
		outside: !0
	} : {
		inside: !1,
		outside: !1
	} : i === void 0 ? {
		inside: !1,
		outside: !1
	} : i === 1 ? {
		inside: !0,
		outside: !1
	} : {
		inside: !1,
		outside: !1
	};
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/html-kind.js
function _r(e) {
	if (e.charCodeAt(0) !== 60) return;
	let t = e.charCodeAt(1);
	if (t === 33) {
		let t = e.charCodeAt(2);
		return t === 45 ? 2 : t === 91 ? 5 : b(t) ? 4 : void 0;
	}
	if (t === 63) return 3;
	let n = t === 47, r = n ? 2 : 1, i = r, a = e.charCodeAt(i);
	if (!b(a)) return;
	for (; a === 45 || o(a);) a = e.charCodeAt(++i);
	let s = e.slice(r, i).toLowerCase();
	return !n && a !== 47 && ee.includes(s) ? 1 : p.includes(s) ? 6 : 7;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/container-phrasing.js
var vr = /* @__PURE__ */ new Map([["*", !1], ["_", !0]]);
function yr(e, t, n) {
	let r = /* @__PURE__ */ new Set();
	for (let i of e) {
		let e = n.get(i);
		if (e && i.attention && t.some((e) => e.attention === i.attention)) for (let t of e.tokens) r.add(t.attention);
	}
	let i = [];
	for (let t of e) t.attention && r.delete(t.attention) && i.push(t.attention);
	return i.reverse(), i;
}
function br(e, t, n) {
	let r = [], i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = 0;
	for (; o < e.length;) {
		if (!e[o].attention) {
			o++;
			continue;
		}
		let c = e[o].value.charAt(0), l = vr.get(c), u = o + 1;
		for (; u < e.length && e[u].attention && e[u].value.charAt(0) === c;) u++;
		let d = o ? e[o - 1].value : t, f = s(d.charCodeAt(d.length - 1)), p = s((u < e.length ? e[u].value : n).charCodeAt(0)), m = !p || p === 2 && !!f, h = !f || f === 2 && !!p, g = {
			tokens: e.slice(o, u),
			markers: [],
			start: 0,
			end: 0,
			open: l ? m && (!!f || !h) : m,
			close: l ? h && (!!p || !m) : h,
			split: l !== void 0
		};
		for (let e of g.tokens) {
			i.set(e, [...g.tokens]), a.set(e, g);
			let t = e.value.length;
			for (; t--;) g.markers.push(e);
		}
		g.end = g.markers.length, r.push(g), o = u;
	}
	for (Cr(r, i), o = -1; ++o < e.length;) {
		let t = i.get(e[o]);
		if (t) return {
			attention: yr(e, t, a),
			index: o
		};
	}
}
function xr(e, t) {
	let n = e[t ? 0 : e.length - 1];
	if (!n || n.attention) return;
	let r = t ? mr(n.value) : k(n.value), i = hr(r.codePointAt(0));
	if (t) n.value = i + n.value.slice(r.length);
	else {
		let e = n.value.slice(0, n.value.length - r.length), t = 0;
		for (; e.charCodeAt(e.length - 1 - t) === 92;) t++;
		t % 2 && (e += "\\"), n.value = e + i;
	}
}
function Sr(e, t, n, r, i) {
	for (let a of n.attention) {
		let o = t.get(a) || a.sequences[0];
		for (let s of a.sequences) {
			if (s === o) continue;
			let c = new Map(t);
			c.set(a, s);
			let l = kr(e, c, r, i), u = br(l, r, i);
			if (!u || u.index > n.index) return {
				chosen: c,
				mistake: u,
				tokens: l
			};
		}
	}
}
function Cr(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = r.tokens[0].value.charAt(0), i = n.get(e);
		i || (i = [], n.set(e, i));
		let a = r.close ? i.length : 0;
		for (; a-- && r.start < r.end;) {
			let e = i[a], n = e.end - e.start, o = r.end - r.start;
			if (r.split ? (e.close || r.open) && o % 3 && !((n + o) % 3) : n !== e.markers.length || n !== o) continue;
			let s = r.split ? n > 1 && o > 1 ? 2 : 1 : o, c = e.markers.slice(e.end - s, e.end), l = r.markers.slice(r.start, r.start + s), u = c[0], d = l[0];
			if (u === c[s - 1] && u.value.length === s && d === l[s - 1] && d.value.length === s && u.attention === d.attention) t.delete(u), t.delete(d);
			else {
				let e = [.../* @__PURE__ */ new Set([...c, ...l])];
				for (let n of e) {
					let r = t.get(n);
					r && r.push(...e);
				}
			}
			e.end -= s, r.start += s, e.start === e.end && i.splice(a, 1), a = i.length;
		}
		r.open && r.start < r.end && i.push(r);
	}
}
function wr(e, t, n) {
	if (t.length === 0) throw Error("Cannot serialize `" + e + "` as attention without markers, expected one or more markers");
	if (n.length === 0) throw Error("Cannot serialize `" + e + "` as attention without sizes, expected one or more sizes");
	for (let t of n) if (!Number.isSafeInteger(t) || t < 1) throw Error("Cannot serialize `" + e + "` as attention with `" + t + "` as size, expected positive integer");
	let r = [];
	for (let i of t) {
		if (i.length !== 1) throw Error("Cannot serialize `" + e + "` as attention with `" + i + "` as marker, expected a single ascii character");
		if (!fe(i.charCodeAt(0))) throw Error("Cannot serialize `" + e + "` as attention with `" + i + "` as marker, expected ascii punctuation");
		for (let e of n) r.push(i.repeat(e));
	}
	return r;
}
function Tr(e, t, n) {
	let r = t.indexStack, i = e.children || [], a = [], o = -1, s = n.before;
	r.push(-1);
	let c = t.createTracker(n);
	for (; ++o < i.length;) {
		let l = i[o], u;
		if (r[r.length - 1] = o, o + 1 < i.length) {
			let n = t.handle.handlers[i[o + 1].type];
			n && n.peek && (n = n.peek), u = n ? mr(n(i[o + 1], e, t, {
				before: "",
				after: "",
				...c.current()
			})) : "";
		} else u = n.after;
		let d = a[a.length - 1];
		typeof d == "string" && (s === "\r" || s === "\n") && l.type === "html" && _r(l.value) !== 7 && (a[a.length - 1] = d.replace(/(\r?\n|\r)$/, " "), s = " ", c = t.createTracker(n), c.move(Ar(a, n.before, n.after)));
		let f = t.handle.handlers[l.type];
		if (f && f.attention) {
			let e = Er(l, f.attention, t, c);
			if (!e) continue;
			a.push(e), s = k(e.sequences[0]);
		} else {
			let n = t.handle(l, e, t, {
				...c.current(),
				after: u,
				before: s
			});
			if (!n) continue;
			c.move(n), a.push(n), s = k(n);
		}
	}
	return r.pop(), a;
}
function Er(e, t, n, r) {
	let { construct: i, markers: a, sizes: o } = t(e, n), s = wr(e.type, a, o), c = s[0], l = n.enter(i), u = n.createTracker(r.current());
	u.move(c);
	let d = Tr(e, n, {
		...u.current(),
		before: c,
		after: c
	});
	if (l(), d.length !== 0) return r.move(c), r.move(Ar(d, c, c)), r.move(c), {
		children: d,
		sequences: s
	};
}
function Dr(e, t, n, r) {
	let i = kr(e, t, n, r), a = br(i, n, r);
	for (; a;) {
		let o = Sr(e, t, a, n, r);
		if (!o) return;
		t = o.chosen, i = o.tokens, a = o.mistake;
	}
	return i;
}
function Or(e, t, n, r) {
	let i = n, a = -1;
	for (; ++a < e.length;) {
		let o = e[a];
		if (typeof o == "string") {
			i = "";
			continue;
		}
		let s = a === e.length - 1 ? r : "", c = o.sequences.find(function(t) {
			let r = t.charAt(0);
			return r !== i.charAt(0) && r !== s.charAt(0) || e.length === 1 && vr.has(r) && t.length > n.length;
		}) || o.sequences[0];
		c !== o.sequences[0] && t.set(o, c), Or(o.children, t, c, c), i = c;
	}
}
function kr(e, t, n, r) {
	let i = [], a, o = k(n), s = -1;
	for (; ++s < e.length;) {
		let n = e[s];
		if (typeof n == "string") {
			let e = {
				value: n,
				attention: void 0
			};
			a && a === mr(n) && xr([e], !0), a = void 0, i.push(e), e.value && (o = k(e.value));
			continue;
		}
		let c = t.get(n) || n.sequences[0], l = c.charAt(0), u = e[s + 1], d = o, f = mr(u === void 0 ? r : typeof u == "string" ? u : t.get(u) || u.sequences[0]), p = kr(n.children, t, c, c), m = p[0].value, h = gr(d.charCodeAt(d.length - 1), m.charCodeAt(0), l);
		h.inside && xr(p, !0);
		let g = k(p[p.length - 1].value), _ = gr(f.charCodeAt(0), g.charCodeAt(g.length - 1), l);
		_.inside && xr(p, !1), h.outside && d !== "\n" && d !== "\r" && xr(i, !1), _.outside && (a = f), i.push({
			value: c,
			attention: n
		}, ...p, {
			value: c,
			attention: n
		}), o = c.charAt(c.length - 1);
	}
	return i;
}
function Ar(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	Or(e, r, t, n);
	let i = (r.size > 0 ? Dr(e, r, t, n) : void 0) || Dr(e, /* @__PURE__ */ new Map(), t, n) || kr(e, /* @__PURE__ */ new Map(), t, n), a = "";
	for (let e of i) a += e.value;
	return a;
}
jr.attention = Mr, jr.peek = Nr;
function jr(e, t, n, r) {
	let i = n.enter("phrasing"), a = Er(e, Mr, n, n.createTracker(r)), o = a ? Ar([a], r.before, r.after) : "";
	return i(), o;
}
function Mr(e, t) {
	return {
		construct: "emphasis",
		markers: pr(t) === "*" ? ["*", "_"] : ["_", "*"],
		sizes: [1]
	};
}
function Nr(e, t, n) {
	return n.options.emphasis || "*";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/format-heading-as-setext.js
function Pr(e, t) {
	let n = !1;
	return ae(e, function(e) {
		if ("value" in e && /\r?\n|\r/.test(e.value) || e.type === "break") return n = !0, !1;
	}), !!((!e.depth || e.depth < 3) && pe(e) && (t.options.setext || n));
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/heading.js
function Fr(e, t, n, r) {
	let i = Math.max(Math.min(6, e.depth || 1), 1), a = n.createTracker(r);
	if (Pr(e, n)) {
		let t = n.enter("headingSetext"), r = n.enter("phrasing"), o = n.containerPhrasing(e, {
			...a.current(),
			before: "\n",
			after: "\n"
		});
		return r(), t(), o + "\n" + (i === 1 ? "=" : "-").repeat(o.length - (Math.max(o.lastIndexOf("\r"), o.lastIndexOf("\n")) + 1));
	}
	let o = "#".repeat(i), s = n.enter("headingAtx"), c = n.enter("phrasing");
	a.move(o + " ");
	let l = n.containerPhrasing(e, {
		before: "# ",
		after: "\n",
		...a.current()
	}), u = l.charCodeAt(0);
	return (u === 9 || u === 32) && (l = hr(u) + l.slice(1)), l = l ? o + " " + l : o, n.options.closeAtx && (l += " " + o), c(), s(), l;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/html.js
Ir.peek = Lr;
function Ir(e) {
	return e.value || "";
}
function Lr() {
	return "<";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/image.js
Rr.peek = zr;
function Rr(e, t, n, r) {
	let i = dr(n), a = i === "\"" ? "Quote" : "Apostrophe", o = n.enter("image"), s = n.enter("label"), c = n.createTracker(r), l = c.move("![");
	return l += c.move(n.safe(e.alt, {
		before: l,
		after: "]",
		...c.current()
	})), l += c.move("]("), s(), !e.url && e.title || /^<|[\0- \u007F]/.test(e.url) ? (s = n.enter("destinationLiteral"), l += c.move("<"), l += c.move(n.safe(e.url, {
		before: l,
		after: ">",
		...c.current()
	})), l += c.move(">")) : (s = n.enter("destinationRaw"), l += c.move(n.safe(e.url, {
		before: l,
		after: e.title ? " " : ")",
		...c.current()
	}))), s(), e.title && (s = n.enter(`title${a}`), l += c.move(" " + i), l += c.move(n.safe(e.title, {
		before: l,
		after: i,
		...c.current()
	})), l += c.move(i), s()), l += c.move(")"), o(), l;
}
function zr() {
	return "!";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/image-reference.js
Br.peek = Vr;
function Br(e, t, n, r) {
	let i = e.referenceType, a = n.enter("imageReference"), o = n.enter("label"), s = n.createTracker(r), c = s.move("!["), l = n.safe(e.alt, {
		before: c,
		after: "]",
		...s.current()
	});
	c += s.move(l + "]["), o();
	let u = n.stack;
	n.stack = u.filter(function(e) {
		return e !== "phrasing";
	}), o = n.enter("reference");
	let d = n.safe(n.associationId(e), {
		before: c,
		after: "]",
		...s.current()
	});
	return o(), n.stack = u, a(), i === "full" || !l || l !== d ? c += s.move(d + "]") : i === "shortcut" ? c = c.slice(0, -1) : c += s.move("]"), c;
}
function Vr() {
	return "!";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/inline-code.js
Hr.peek = Ur;
function Hr(e, t, n) {
	let r = e.value || "", i = "`", a = -1;
	for (; RegExp("(^|[^`])" + i + "([^`]|$)").test(r);) i += "`";
	for (/[^\n\r ]/.test(r) && (/^[\n\r ]/.test(r) && /[\n\r ]$/.test(r) || /^`|`$/.test(r)) && (r = " " + r + " "); ++a < n.unsafe.length;) {
		let e = n.unsafe[a], t = n.compilePattern(e);
		if (!e.atBreak) continue;
		let i;
		for (; i = t.exec(r);) {
			let e = i.index;
			r.charCodeAt(e) === 10 && r.charCodeAt(e - 1) === 13 && e--, r = r.slice(0, e) + " " + r.slice(i.index + 1);
		}
	}
	return i + r + i;
}
function Ur() {
	return "`";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/format-link-as-autolink.js
function Wr(e, t) {
	let n = pe(e);
	return !(t.options.resourceLink || !e.url || e.title || !e.children || e.children.length !== 1 || e.children[0].type !== "text" || n !== e.url && "mailto:" + n !== e.url || !/^[a-z][+\-.a-z]+:/i.test(e.url) || /[\0- <>\u007F]/.test(e.url));
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/link.js
Gr.peek = Kr;
function Gr(e, t, n, r) {
	let i = dr(n), a = i === "\"" ? "Quote" : "Apostrophe", o = n.createTracker(r);
	if (Wr(e, n)) {
		let t = n.stack;
		n.stack = t.filter(function(e) {
			return e !== "phrasing";
		});
		let r = n.enter("autolink"), i = o.move("<");
		return i += o.move(n.containerPhrasing(e, {
			before: i,
			after: ">",
			...o.current()
		})), i += o.move(">"), r(), n.stack = t, i;
	}
	let s = n.enter("link"), c = n.enter("label"), l = o.move("["), u = n.containerPhrasing(e, {
		before: l,
		after: "](",
		...o.current()
	});
	l += o.move(u), c(), l += o.move("](");
	let d = /^<|[\0- \u007F]/.test(e.url), f = r.before.charAt(r.before.length - 1), p = e.title || void 0;
	if (!p && !d && (f === "\n" || f === "\r")) {
		let e = 0;
		for (; e < u.length && u.charCodeAt(e) !== 93;) e += u.charCodeAt(e) === 92 ? 2 : 1;
		u.charCodeAt(e + 1) === 58 && (p = "");
	}
	return !e.url && typeof p == "string" || d ? (c = n.enter("destinationLiteral"), l += o.move("<"), l += o.move(n.safe(e.url, {
		before: l,
		after: ">",
		...o.current()
	})), l += o.move(">")) : (c = n.enter("destinationRaw"), l += o.move(n.safe(e.url, {
		before: l,
		after: typeof p == "string" ? " " : ")",
		...o.current()
	}))), c(), typeof p == "string" && (c = n.enter(`title${a}`), l += o.move(" " + i), l += o.move(n.safe(p, {
		before: l,
		after: i,
		...o.current()
	})), l += o.move(i), c()), l += o.move(")"), s(), l;
}
function Kr(e, t, n) {
	return Wr(e, n) ? "<" : "[";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/link-reference.js
qr.peek = Jr;
function qr(e, t, n, r) {
	let i = e.referenceType, a = n.enter("linkReference"), o = n.enter("label"), s = n.createTracker(r), c = s.move("["), l = n.containerPhrasing(e, {
		before: c,
		after: "]",
		...s.current()
	});
	c += s.move(l + "]["), o();
	let u = n.stack;
	n.stack = u.filter(function(e) {
		return e !== "phrasing";
	}), o = n.enter("reference");
	let d = n.safe(n.associationId(e), {
		before: c,
		after: "]",
		...s.current()
	});
	return o(), n.stack = u, a(), i === "full" || !l || l !== d ? c += s.move(d + "]") : i === "shortcut" ? c = c.slice(0, -1) : c += s.move("]"), c;
}
function Jr() {
	return "[";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-bullet.js
function Yr(e) {
	let t = e.options.bullet || "*";
	if (t !== "*" && t !== "+" && t !== "-") throw Error("Cannot serialize items with `" + t + "` for `options.bullet`, expected `*`, `+`, or `-`");
	return t;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-bullet-other.js
function Xr(e) {
	let t = Yr(e), n = e.options.bulletOther;
	if (!n) return t === "*" ? "-" : "*";
	if (n !== "*" && n !== "+" && n !== "-") throw Error("Cannot serialize items with `" + n + "` for `options.bulletOther`, expected `*`, `+`, or `-`");
	if (n === t) throw Error("Expected `bullet` (`" + t + "`) and `bulletOther` (`" + n + "`) to be different");
	return n;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-bullet-ordered.js
function Zr(e) {
	let t = e.options.bulletOrdered || ".";
	if (t !== "." && t !== ")") throw Error("Cannot serialize items with `" + t + "` for `options.bulletOrdered`, expected `.` or `)`");
	return t;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-rule.js
function Qr(e) {
	let t = e.options.rule || "*";
	if (t !== "*" && t !== "-" && t !== "_") throw Error("Cannot serialize rules with `" + t + "` for `options.rule`, expected `*`, `-`, or `_`");
	return t;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/list.js
function $r(e, t, n, r) {
	let i = n.enter("list"), a = n.bulletCurrent, o = e.ordered ? Zr(n) : Yr(n), s = e.ordered ? o === "." ? ")" : "." : Xr(n), c = t && n.bulletLastUsed ? o === n.bulletLastUsed : !1;
	if (!e.ordered) {
		let t = e.children ? e.children[0] : void 0;
		if (o !== "*" && o !== "-" || !t || t.children && t.children[0] || n.stack[n.stack.length - 1] !== "list" || n.stack[n.stack.length - 2] !== "listItem" || n.stack[n.stack.length - 3] !== "list" || n.stack[n.stack.length - 4] !== "listItem" || n.indexStack[n.indexStack.length - 1] !== 0 || n.indexStack[n.indexStack.length - 2] !== 0 || n.indexStack[n.indexStack.length - 3] !== 0 || (c = !0), Qr(n) === o && t) {
			let t = -1;
			for (; ++t < e.children.length;) {
				let n = e.children[t];
				if (n && n.type === "listItem" && n.children && n.children[0] && n.children[0].type === "thematicBreak") {
					c = !0;
					break;
				}
			}
		}
	}
	c && (o = s), n.bulletCurrent = o;
	let l = n.containerFlow(e, r);
	return n.bulletLastUsed = o, n.bulletCurrent = a, i(), l;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-list-item-indent.js
function ei(e) {
	let t = e.options.listItemIndent || "one";
	if (t !== "tab" && t !== "one" && t !== "mixed") throw Error("Cannot serialize items with `" + t + "` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");
	return t;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/list-item.js
function ti(e, t, n, r) {
	let i = ei(n), a = n.bulletCurrent || Yr(n);
	t && t.type === "list" && t.ordered && (a = (typeof t.start == "number" && t.start > -1 ? t.start : 1) + (n.options.incrementListMarker === !1 ? 0 : t.children.indexOf(e)) + a);
	let o = a.length + 1;
	(i === "tab" || i === "mixed" && (t && t.type === "list" && t.spread || e.spread)) && (o = Math.ceil(o / 4) * 4);
	let s = n.createTracker(r);
	s.move(a + " ".repeat(o - a.length)), s.shift(o);
	let c = n.enter("listItem"), l = n.indentLines(n.containerFlow(e, s.current()), u);
	return c(), l;
	function u(e, t, n) {
		return t ? (n ? "" : " ".repeat(o)) + e : (n ? a : a + " ".repeat(o - a.length)) + e;
	}
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/paragraph.js
function ni(e, t, n, r) {
	let i = n.enter("paragraph"), a = n.enter("phrasing"), o = n.containerPhrasing(e, r);
	return a(), i(), o;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/root.js
function ri(e, t, n, r) {
	if (!e.children.some(function(e) {
		return i(e);
	})) return n.containerFlow(e, r);
	let a = n.enter("phrasing"), o = n.containerPhrasing(e, r);
	return a(), o;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-strong.js
function ii(e) {
	let t = e.options.strong || "*";
	if (t !== "*" && t !== "_") throw Error("Cannot serialize strong with `" + t + "` for `options.strong`, expected `*`, or `_`");
	return t;
}
ai.attention = oi, ai.peek = si;
function ai(e, t, n, r) {
	let i = n.enter("phrasing"), a = Er(e, oi, n, n.createTracker(r)), o = a ? Ar([a], r.before, r.after) : "";
	return i(), o;
}
function oi(e, t) {
	return {
		construct: "strong",
		markers: ii(t) === "*" ? ["*", "_"] : ["_", "*"],
		sizes: [2]
	};
}
function si(e, t, n) {
	return n.options.strong || "*";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/text.js
function ci(e, t, n, r) {
	/* c8 ignore next -- parent always passed */
	let i = t ? t.children : [], a = n.indexStack[n.indexStack.length - 1];
	return n.safe(e.value, {
		...r,
		afterNode: i[a + 1],
		beforeNode: i[a - 1]
	});
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-rule-repetition.js
function li(e) {
	let t = e.options.ruleRepetition || 3;
	if (t < 3) throw Error("Cannot serialize rules with repetition `" + t + "` for `options.ruleRepetition`, expected `3` or more");
	return t;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/thematic-break.js
function ui(e, t, n) {
	let r = (Qr(n) + (n.options.ruleSpaces ? " " : "")).repeat(li(n));
	return n.options.ruleSpaces ? r.slice(0, -1) : r;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/index.js
var di = {
	blockquote: nr,
	break: or,
	code: lr,
	definition: fr,
	emphasis: jr,
	hardBreak: or,
	heading: Fr,
	html: Ir,
	image: Rr,
	imageReference: Br,
	inlineCode: Hr,
	link: Gr,
	linkReference: qr,
	list: $r,
	listItem: ti,
	paragraph: ni,
	root: ri,
	strong: ai,
	text: ci,
	thematicBreak: ui
};
// node_modules/.pnpm/mdast-util-gfm-table@2.0.1/node_modules/mdast-util-gfm-table/lib/index.js
function fi() {
	return {
		enter: {
			table: pi,
			tableData: _i,
			tableHeader: _i,
			tableRow: hi
		},
		exit: {
			codeText: vi,
			table: mi,
			tableData: gi,
			tableHeader: gi,
			tableRow: gi
		}
	};
}
function pi(e) {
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
function mi(e) {
	this.exit(e), this.data.inTable = void 0;
}
function hi(e) {
	this.enter({
		type: "tableRow",
		children: [],
		position: void 0
	}, e);
}
function gi(e) {
	this.exit(e);
}
function _i(e) {
	this.enter({
		type: "tableCell",
		children: [],
		position: void 0
	}, e);
}
function vi(e) {
	let t = this.resume();
	this.data.inTable && (t = t.replace(/\\([\\|])/g, yi));
	let n = this.stack[this.stack.length - 1];
	n.type, n.value = t, this.exit(e);
}
function yi(e, t) {
	return t === "|" ? t : e;
}
function bi(e) {
	let { tableCellPadding: t, tablePipeAlign: n, stringLength: r } = e || {}, i = t ? " " : "|";
	return {
		handlers: {
			inlineCode: d,
			table: a,
			tableCell: s,
			tableRow: o
		},
		join: [xi],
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
		return $n(e, {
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
		let r = di.inlineCode(e, t, n);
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
function xi(e, t, n, r) {
	if (e.type === "table" && n.type === "listItem" && n.spread === !1 && (t.type === "definition" || t.type === "heading" && Si(t, r) || t.type === "paragraph" || t.type === "table")) return 1;
}
function Si(e, t) {
	let n = !1;
	return ae(e, function(e) {
		if (e.type === "break" || "value" in e && /\r?\n|\r/.test(e.value)) return n = !0, !1;
	}), !!((!e.depth || e.depth < 3) && pe(e) && (t.options.setext || n));
}
// node_modules/.pnpm/mdast-util-gfm-task-list-item@2.0.1/node_modules/mdast-util-gfm-task-list-item/lib/index.js
function Ci() {
	return { exit: {
		taskListCheckValueChecked: Ti,
		taskListCheckValueUnchecked: Ti,
		paragraph: Ei
	} };
}
function wi() {
	return {
		handlers: { paragraph: Di },
		join: [Oi]
	};
}
function Ti(e) {
	let t = this.stack[this.stack.length - 2];
	t.type, t.checked = e.type === "taskListCheckValueChecked";
}
function Ei(e) {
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
function Di(e, t, n, r) {
	if (!t || t.type !== "listItem" || ki(t) !== e) return di.paragraph(e, t, n, r);
	let i = "[" + (t.checked ? "x" : " ") + "] ", a = n.createTracker(r);
	return a.move(i), i + di.paragraph(e.children.length > 0 ? e : {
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
function Oi(e, t, n) {
	if (e.type !== "definition" || n.type !== "listItem") return;
	let r = ki(n);
	if (r && n.children.indexOf(e) < n.children.indexOf(r)) return 0;
}
function ki(e) {
	if (typeof e.checked == "boolean") for (let t of e.children) {
		if (t.type === "paragraph") return t;
		if (t.type !== "definition") return;
	}
}
// node_modules/.pnpm/mdast-util-gfm@3.1.0/node_modules/mdast-util-gfm/lib/index.js
function Ai() {
	return [
		mn(),
		Bn(),
		Gn(),
		fi(),
		Ci()
	];
}
function ji(e) {
	return { extensions: [
		hn(),
		Vn(e),
		Kn(),
		bi(e),
		wi()
	] };
}
// node_modules/.pnpm/micromark-extension-gfm-autolink-literal@2.1.0/node_modules/micromark-extension-gfm-autolink-literal/lib/syntax.js
var Mi = {
	tokenize: Ui,
	partial: !0
}, Ni = {
	tokenize: Wi,
	partial: !0
}, Pi = {
	tokenize: Gi,
	partial: !0
}, Fi = {
	tokenize: Ki,
	partial: !0
}, Ii = {
	tokenize: qi,
	partial: !0
}, Li = {
	name: "wwwAutolink",
	tokenize: Vi,
	previous: Ji
}, Ri = {
	name: "protocolAutolink",
	tokenize: Hi,
	previous: Yi
}, A = {
	name: "emailAutolink",
	tokenize: Bi,
	previous: Xi
}, j = {};
function zi() {
	return { text: j };
}
for (var M = 48; M < 123;) j[M] = A, M++, M === 58 ? M = 65 : M === 91 && (M = 97);
j[43] = A, j[45] = A, j[46] = A, j[95] = A, j[72] = [A, Ri], j[104] = [A, Ri], j[87] = [A, Li], j[119] = [A, Li];
function Bi(e, t, n) {
	let r = this, i, a;
	return s;
	function s(t) {
		return !Zi(t) || !Xi.call(r, r.previous) || Qi(r.events) ? n(t) : (e.enter("literalAutolink"), e.enter("literalAutolinkEmail"), c(t));
	}
	function c(t) {
		return Zi(t) ? (e.consume(t), c) : t === 64 ? (e.consume(t), l) : n(t);
	}
	function l(t) {
		return t === 46 ? e.check(Ii, d, u)(t) : t === 45 || t === 95 || o(t) ? (a = !0, e.consume(t), l) : d(t);
	}
	function u(t) {
		return e.consume(t), i = !0, l;
	}
	function d(o) {
		return a && i && b(r.previous) ? (e.exit("literalAutolinkEmail"), e.exit("literalAutolink"), t(o)) : n(o);
	}
}
function Vi(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return t !== 87 && t !== 119 || !Ji.call(r, r.previous) || Qi(r.events) ? n(t) : (e.enter("literalAutolink"), e.enter("literalAutolinkWww"), e.check(Mi, e.attempt(Ni, e.attempt(Pi, a), n), n)(t));
	}
	function a(n) {
		return e.exit("literalAutolinkWww"), e.exit("literalAutolink"), t(n);
	}
}
function Hi(e, t, n) {
	let r = this, i = "", a = !1;
	return o;
	function o(t) {
		return (t === 72 || t === 104) && Yi.call(r, r.previous) && !Qi(r.events) ? (e.enter("literalAutolink"), e.enter("literalAutolinkHttp"), i += String.fromCodePoint(t), e.consume(t), s) : n(t);
	}
	function s(t) {
		if (b(t) && i.length < 5) return i += String.fromCodePoint(t), e.consume(t), s;
		if (t === 58) {
			let n = i.toLowerCase();
			if (n === "http" || n === "https") return e.consume(t), c;
		}
		return n(t);
	}
	function c(t) {
		return t === 47 ? (e.consume(t), a ? l : (a = !0, c)) : n(t);
	}
	function l(t) {
		return t === null || d(t) || S(t) || v(t) || C(t) ? n(t) : e.attempt(Ni, e.attempt(Pi, u), n)(t);
	}
	function u(n) {
		return e.exit("literalAutolinkHttp"), e.exit("literalAutolink"), t(n);
	}
}
function Ui(e, t, n) {
	let r = 0;
	return i;
	function i(t) {
		return (t === 87 || t === 119) && r < 3 ? (r++, e.consume(t), i) : t === 46 && r === 3 ? (e.consume(t), a) : n(t);
	}
	function a(e) {
		return e === null ? n(e) : t(e);
	}
}
function Wi(e, t, n) {
	let r, i, a;
	return o;
	function o(t) {
		return t === 46 || t === 95 ? e.check(Fi, c, s)(t) : t === null || S(t) || v(t) || t !== 45 && C(t) ? c(t) : (a = !0, e.consume(t), o);
	}
	function s(t) {
		return t === 95 ? r = !0 : (i = r, r = void 0), e.consume(t), o;
	}
	function c(e) {
		return i || r || !a ? n(e) : t(e);
	}
}
function Gi(e, t) {
	let n = 0, r = 0;
	return i;
	function i(o) {
		return o === 40 ? (n++, e.consume(o), i) : o === 41 && r < n ? a(o) : o === 33 || o === 34 || o === 38 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 60 || o === 63 || o === 93 || o === 95 || o === 126 ? e.check(Fi, t, a)(o) : o === null || S(o) || v(o) ? t(o) : (e.consume(o), i);
	}
	function a(t) {
		return t === 41 && r++, e.consume(t), i;
	}
}
function Ki(e, t, n) {
	return r;
	function r(o) {
		return o === 33 || o === 34 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 63 || o === 95 || o === 126 ? (e.consume(o), r) : o === 38 ? (e.consume(o), a) : o === 93 ? (e.consume(o), i) : o === 60 || o === null || S(o) || v(o) ? t(o) : n(o);
	}
	function i(e) {
		return e === null || e === 40 || e === 91 || S(e) || v(e) ? t(e) : r(e);
	}
	function a(e) {
		return b(e) ? o(e) : n(e);
	}
	function o(t) {
		return t === 59 ? (e.consume(t), r) : b(t) ? (e.consume(t), o) : n(t);
	}
}
function qi(e, t, n) {
	return r;
	function r(t) {
		return e.consume(t), i;
	}
	function i(e) {
		return o(e) ? n(e) : t(e);
	}
}
function Ji(e) {
	return e === null || e === 40 || e === 42 || e === 95 || e === 91 || e === 93 || e === 126 || S(e);
}
function Yi(e) {
	return !b(e);
}
function Xi(e) {
	return !(e === 47 || Zi(e));
}
function Zi(e) {
	return e === 43 || e === 45 || e === 46 || e === 95 || o(e);
}
function Qi(e) {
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
var $i = {
	tokenize: sa,
	partial: !0
};
function ea() {
	return {
		document: { 91: {
			name: "gfmFootnoteDefinition",
			tokenize: ia,
			continuation: { tokenize: aa },
			exit: oa
		} },
		text: {
			91: {
				name: "gfmFootnoteCall",
				tokenize: ra
			},
			93: {
				name: "gfmPotentialFootnoteCall",
				add: "after",
				tokenize: ta,
				resolveTo: na
			}
		}
	};
}
function ta(t, n, r) {
	let i = this, a = i.events.length, o = i.parser.gfmFootnotes || (i.parser.gfmFootnotes = []), s;
	for (; a--;) {
		let e = i.events[a][1];
		if (e.type === "labelImage") {
			s = e;
			break;
		}
		if (e.type === "gfmFootnoteCall" || e.type === "labelLink" || e.type === "label" || e.type === "image" || e.type === "link") break;
	}
	return c;
	function c(a) {
		if (!s || !s._balanced) return r(a);
		let c = e(i.sliceSerialize({
			start: s.end,
			end: i.now()
		}));
		return c.codePointAt(0) !== 94 || !o.includes(c.slice(1)) ? r(a) : (t.enter("gfmFootnoteCallLabelMarker"), t.consume(a), t.exit("gfmFootnoteCallLabelMarker"), n(a));
	}
}
function na(e, t) {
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
function ra(t, n, r) {
	let i = this, a = i.parser.gfmFootnotes || (i.parser.gfmFootnotes = []), o = 0, s;
	return c;
	function c(e) {
		return t.enter("gfmFootnoteCall"), t.enter("gfmFootnoteCallLabelMarker"), t.consume(e), t.exit("gfmFootnoteCallLabelMarker"), l;
	}
	function l(e) {
		return e === 94 ? (t.enter("gfmFootnoteCallMarker"), t.consume(e), t.exit("gfmFootnoteCallMarker"), t.enter("gfmFootnoteCallString"), t.enter("chunkString").contentType = "string", u) : r(e);
	}
	function u(c) {
		if (o > 999 || c === 93 && !s || c === null || c === 91 || S(c)) return r(c);
		if (c === 93) {
			t.exit("chunkString");
			let o = t.exit("gfmFootnoteCallString");
			return a.includes(e(i.sliceSerialize(o))) ? (t.enter("gfmFootnoteCallLabelMarker"), t.consume(c), t.exit("gfmFootnoteCallLabelMarker"), t.exit("gfmFootnoteCall"), n) : r(c);
		}
		return S(c) || (s = !0), o++, t.consume(c), c === 92 ? d : u;
	}
	function d(e) {
		return e === 91 || e === 92 || e === 93 ? (t.consume(e), o++, u) : u(e);
	}
}
function ia(t, n, r) {
	let i = this, a = i.parser.gfmFootnotes || (i.parser.gfmFootnotes = []), o, s = 0, c;
	return l;
	function l(e) {
		return t.enter("gfmFootnoteDefinition")._container = !0, t.enter("gfmFootnoteDefinitionLabel"), t.enter("gfmFootnoteDefinitionLabelMarker"), t.consume(e), t.exit("gfmFootnoteDefinitionLabelMarker"), u;
	}
	function u(e) {
		return e === 94 ? (t.enter("gfmFootnoteDefinitionMarker"), t.consume(e), t.exit("gfmFootnoteDefinitionMarker"), t.enter("gfmFootnoteDefinitionLabelString"), t.enter("chunkString").contentType = "string", d) : r(e);
	}
	function d(n) {
		if (s > 999 || n === 93 && !c || n === null || n === 91 || S(n)) return r(n);
		if (n === 93) {
			t.exit("chunkString");
			let r = t.exit("gfmFootnoteDefinitionLabelString");
			return o = e(i.sliceSerialize(r)), t.enter("gfmFootnoteDefinitionLabelMarker"), t.consume(n), t.exit("gfmFootnoteDefinitionLabelMarker"), t.exit("gfmFootnoteDefinitionLabel"), p;
		}
		return S(n) || (c = !0), s++, t.consume(n), n === 92 ? f : d;
	}
	function f(e) {
		return e === 91 || e === 92 || e === 93 ? (t.consume(e), s++, d) : d(e);
	}
	function p(e) {
		return e === 58 ? (t.enter("definitionMarker"), t.consume(e), t.exit("definitionMarker"), a.includes(o) || a.push(o), y(t, m, "gfmFootnoteDefinitionWhitespace")) : r(e);
	}
	function m(e) {
		return n(e);
	}
}
function aa(e, t, r) {
	return e.check(n, t, e.attempt($i, t, r));
}
function oa(e) {
	e.exit("gfmFootnoteDefinition");
}
function sa(e, t, n) {
	let r = this;
	return y(e, i, "gfmFootnoteDefinitionIndent", 5);
	function i(e) {
		let i = r.events[r.events.length - 1];
		return i && i[1].type === "gfmFootnoteDefinitionIndent" && i[2].sliceSerialize(i[1], !0).length === 4 ? t(e) : n(e);
	}
}
// node_modules/.pnpm/micromark-extension-gfm-strikethrough@2.1.0/node_modules/micromark-extension-gfm-strikethrough/lib/syntax.js
function ca(e) {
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
				s && he(o, o.length, 0, ne(s, e.slice(r + 1, n), t)), he(o, o.length, 0, [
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
				]), he(e, r - 1, n - r + 3, o), n = r + o.length - 2;
				break;
			}
		}
		for (n = -1; ++n < e.length;) e[n][1].type === "strikethroughSequenceTemporary" && (e[n][1].type = "data");
		return e;
	}
	function i(e, n, r) {
		let i = this.previous, a = this.events, o = 0;
		return c;
		function c(t) {
			return i === 126 && a[a.length - 1][1].type !== "characterEscape" ? r(t) : (e.enter("strikethroughSequenceTemporary"), l(t));
		}
		function l(a) {
			let c = s(i);
			if (a === 126) return o > 1 ? r(a) : (e.consume(a), o++, l);
			if (o < 2 && !t) return r(a);
			let u = e.exit("strikethroughSequenceTemporary"), d = s(a);
			return u._open = !d || d === 2 && !!c, u._close = !c || c === 2 && !!d, n(a);
		}
	}
}
// node_modules/.pnpm/micromark-extension-gfm-table@2.1.2/node_modules/micromark-extension-gfm-table/lib/edit-map.js
var la = class {
	constructor() {
		this.map = [], this.index = /* @__PURE__ */ new Map();
	}
	add(e, t, n) {
		ua(this, e, t, n);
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
function ua(e, t, n, r) {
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
function da(e, t) {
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
function fa() {
	return { flow: { null: {
		name: "table",
		tokenize: pa,
		resolveAll: ma
	} } };
}
function pa(e, t, n) {
	let r = this, i = 0, a = 0, o;
	return s;
	function s(e) {
		let t = r.events.length - 1;
		for (; t > -1;) {
			let { type: e } = r.events[t][1];
			if (e === "lineEnding" || e === "linePrefix") t--;
			else break;
		}
		let i = t > -1 ? r.events[t][1].type : null, a = i === "tableHead" || i === "tableRow" ? C : c;
		return a === C && r.parser.lazy[r.now().line] ? n(e) : a(e);
	}
	function c(t) {
		return e.enter("tableHead"), e.enter("tableRow"), l(t);
	}
	function l(e) {
		return e === 124 || (o = !0, a += 1), d(e);
	}
	function d(t) {
		return t === null ? n(t) : u(t) ? a > 1 ? (a = 0, r.interrupt = !0, e.exit("tableRow"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), m) : n(t) : x(t) ? y(e, d, "whitespace")(t) : (a += 1, o && (o = !1, i += 1), t === 124 ? (e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), o = !0, d) : (e.enter("data"), f(t)));
	}
	function f(t) {
		return t === null || t === 124 || S(t) ? (e.exit("data"), d(t)) : (e.consume(t), t === 92 ? p : f);
	}
	function p(t) {
		return t === 92 || t === 124 ? (e.consume(t), f) : f(t);
	}
	function m(t) {
		return r.interrupt = !1, r.parser.lazy[r.now().line] ? n(t) : (e.enter("tableDelimiterRow"), o = !1, x(t) ? y(e, h, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : h(t));
	}
	function h(t) {
		return t === 45 || t === 58 ? _(t) : t === 124 ? (o = !0, e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), g) : b(t);
	}
	function g(t) {
		return x(t) ? y(e, _, "whitespace")(t) : _(t);
	}
	function _(t) {
		return t === 58 ? (a += 1, o = !0, e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), v) : t === 45 ? (a += 1, v(t)) : t === null || u(t) ? ne(t) : b(t);
	}
	function v(t) {
		return t === 45 ? (e.enter("tableDelimiterFiller"), ee(t)) : b(t);
	}
	function ee(t) {
		return t === 45 ? (e.consume(t), ee) : t === 58 ? (o = !0, e.exit("tableDelimiterFiller"), e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), te) : (e.exit("tableDelimiterFiller"), te(t));
	}
	function te(t) {
		return x(t) ? y(e, ne, "whitespace")(t) : ne(t);
	}
	function ne(n) {
		return n === 124 ? h(n) : n === null || u(n) ? !o || i !== a ? b(n) : (e.exit("tableDelimiterRow"), e.exit("tableHead"), t(n)) : b(n);
	}
	function b(e) {
		return n(e);
	}
	function C(t) {
		return e.enter("tableRow"), w(t);
	}
	function w(n) {
		return n === 124 ? (e.enter("tableCellDivider"), e.consume(n), e.exit("tableCellDivider"), w) : n === null || u(n) ? (e.exit("tableRow"), t(n)) : x(n) ? y(e, w, "whitespace")(n) : (e.enter("data"), re(n));
	}
	function re(t) {
		return t === null || t === 124 || S(t) ? (e.exit("data"), w(t)) : (e.consume(t), t === 92 ? ie : re);
	}
	function ie(t) {
		return t === 92 || t === 124 ? (e.consume(t), re) : re(t);
	}
}
function ma(e, t) {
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
	], s = !1, c = 0, l, u, d, f = new la();
	for (; ++n < e.length;) {
		let p = e[n], m = p[1];
		p[0] === "enter" ? m.type === "tableHead" ? (s = !1, c !== 0 && (ga(f, t, c, l, u), u = void 0, c = 0), l = {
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
		]])), i = m.type === "tableDelimiterRow" ? 2 : u ? 3 : 1) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") ? (r = !1, o[2] === 0 && (a[1] !== 0 && (o[0] = o[1], d = ha(f, t, a, i, void 0, d), a = [
			0,
			0,
			0,
			0
		]), o[2] = n)) : m.type === "tableCellDivider" && (r ? r = !1 : (a[1] !== 0 && (o[0] = o[1], d = ha(f, t, a, i, void 0, d)), a = o, o = [
			a[1],
			n,
			0,
			0
		])) : m.type === "tableHead" ? (s = !0, c = n) : m.type === "tableRow" || m.type === "tableDelimiterRow" ? (c = n, a[1] === 0 ? o[1] !== 0 && (d = ha(f, t, o, i, n, d)) : (o[0] = o[1], d = ha(f, t, a, i, n, d)), i = 0) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") && (o[3] = n);
	}
	for (c !== 0 && ga(f, t, c, l, u), f.consume(t.events), n = -1; ++n < t.events.length;) {
		let e = t.events[n];
		e[0] === "enter" && e[1].type === "table" && (e[1]._align = da(t.events, n));
	}
	return e;
}
function ha(e, t, n, r, i, a) {
	let o = r === 1 ? "tableHeader" : r === 2 ? "tableDelimiter" : "tableData";
	n[0] !== 0 && (a.end = Object.assign({}, N(t.events, n[0])), e.add(n[0], 0, [[
		"exit",
		a,
		t
	]]));
	let s = N(t.events, n[1]);
	if (a = {
		type: o,
		start: Object.assign({}, s),
		end: Object.assign({}, s)
	}, e.add(n[1], 0, [[
		"enter",
		a,
		t
	]]), n[2] !== 0) {
		let i = N(t.events, n[2]), a = N(t.events, n[3]), o = {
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
	return i !== void 0 && (a.end = Object.assign({}, N(t.events, i)), e.add(i, 0, [[
		"exit",
		a,
		t
	]]), a = void 0), a;
}
function ga(e, t, n, r, i) {
	let a = [], o = N(t.events, n);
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
function N(e, t) {
	let n = e[t], r = n[0] === "enter" ? "start" : "end";
	return n[1][r];
}
// node_modules/.pnpm/micromark-extension-gfm-task-list-item@2.1.0/node_modules/micromark-extension-gfm-task-list-item/lib/syntax.js
var _a = {
	name: "tasklistCheck",
	tokenize: ya
};
function va() {
	return { text: { 91: _a } };
}
function ya(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return r.previous !== null || !r._gfmTasklistFirstContentOfListItem ? n(t) : (e.enter("taskListCheck"), e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), a);
	}
	function a(t) {
		return S(t) ? (e.enter("taskListCheckValueUnchecked"), e.consume(t), e.exit("taskListCheckValueUnchecked"), o) : t === 88 || t === 120 ? (e.enter("taskListCheckValueChecked"), e.consume(t), e.exit("taskListCheckValueChecked"), o) : n(t);
	}
	function o(t) {
		return t === 93 ? (e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), e.exit("taskListCheck"), s) : n(t);
	}
	function s(r) {
		return u(r) ? t(r) : x(r) ? e.check({ tokenize: ba }, t, n)(r) : n(r);
	}
}
function ba(e, t, n) {
	return y(e, r, "whitespace");
	function r(e) {
		return e === null ? n(e) : t(e);
	}
}
// node_modules/.pnpm/micromark-extension-gfm@3.0.0/node_modules/micromark-extension-gfm/index.js
function xa(e) {
	return re([
		zi(),
		ea(),
		ca(e),
		fa(),
		va()
	]);
}
// node_modules/.pnpm/remark-gfm@4.0.1/node_modules/remark-gfm/lib/index.js
var Sa = {};
function Ca(e) {
	let t = this, n = e || Sa, r = t.data(), i = r.micromarkExtensions ||= [], a = r.fromMarkdownExtensions ||= [], o = r.toMarkdownExtensions ||= [];
	i.push(xa(n)), a.push(Ai()), o.push(ji(n));
}
// node_modules/.pnpm/@milkdown+preset-gfm@7.23.1/node_modules/@milkdown/preset-gfm/lib/index.js
function P(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/preset-gfm",
		...t
	} }), e;
}
var wa = xe("strike_through");
P(wa, {
	displayName: "Attr<strikethrough>",
	group: "Strikethrough"
});
var F = ye("strike_through", (e) => ({
	parseDOM: [{ tag: "del" }, {
		style: "text-decoration",
		getAttrs: (e) => e === "line-through"
	}],
	toDOM: (t) => ["del", e.get(wa.key)(t)],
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
P(F.mark, {
	displayName: "MarkSchema<strikethrough>",
	group: "Strikethrough"
}), P(F.ctx, {
	displayName: "MarkSchemaCtx<strikethrough>",
	group: "Strikethrough"
});
var Ta = E("ToggleStrikeThrough", (e) => () => ge(F.type(e)));
P(Ta, {
	displayName: "Command<ToggleStrikethrough>",
	group: "Strikethrough"
});
var Ea = Ee((e) => a(/(?<![\w:/])(~{1,2})(.+?)\1(?!\w|\/)$/, F.type(e)));
P(Ea, {
	displayName: "InputRule<strikethrough>",
	group: "Strikethrough"
});
var Da = Te("strikeThroughKeymap", { ToggleStrikethrough: {
	shortcuts: "Mod-Alt-x",
	command: (e) => {
		let t = e.get(se);
		return () => t.call(Ta.key);
	}
} });
P(Da.ctx, {
	displayName: "KeymapCtx<strikethrough>",
	group: "Strikethrough"
}), P(Da.shortcuts, {
	displayName: "Keymap<strikethrough>",
	group: "Strikethrough"
});
function Oa(e, t) {
	let n = t.content.firstChild;
	if (t.childCount !== 1 || n?.type.name !== "paragraph") {
		e.next(t.content);
		return;
	}
	let r = n.lastChild, i = r?.type.name === "hardbreak" ? n.content.cut(0, n.content.size - r.nodeSize) : n.content;
	e.next(i);
}
var ka = at({
	tableGroup: "block",
	cellContent: "paragraph",
	cellAttributes: { alignment: {
		default: "left",
		getFromDOM: (e) => e.style.textAlign || "left",
		setDOMAttr: (e, t) => {
			t.style = `text-align: ${e || "left"}`;
		}
	} }
}), I = T("table", () => ({
	...ka.table,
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
P(I.node, {
	displayName: "NodeSchema<table>",
	group: "Table"
}), P(I.ctx, {
	displayName: "NodeSchemaCtx<table>",
	group: "Table"
});
var Aa = T("table_header_row", () => ({
	...ka.table_row,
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
P(Aa.node, {
	displayName: "NodeSchema<tableHeaderRow>",
	group: "Table"
}), P(Aa.ctx, {
	displayName: "NodeSchemaCtx<tableHeaderRow>",
	group: "Table"
});
var L = T("table_row", () => ({
	...ka.table_row,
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
P(L.node, {
	displayName: "NodeSchema<tableRow>",
	group: "Table"
}), P(L.ctx, {
	displayName: "NodeSchemaCtx<tableRow>",
	group: "Table"
});
var ja = T("table_cell", () => ({
	...ka.table_cell,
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
			e.openNode("tableCell"), Oa(e, t), e.closeNode();
		}
	}
}));
P(ja.node, {
	displayName: "NodeSchema<tableCell>",
	group: "Table"
}), P(ja.ctx, {
	displayName: "NodeSchemaCtx<tableCell>",
	group: "Table"
});
var R = T("table_header", () => ({
	...ka.table_header,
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
			e.openNode("tableCell"), Oa(e, t), e.closeNode();
		}
	}
}));
P(R.node, {
	displayName: "NodeSchema<tableHeader>",
	group: "Table"
}), P(R.ctx, {
	displayName: "NodeSchemaCtx<tableHeader>",
	group: "Table"
});
function Ma(e, t = 3, n = 3) {
	let r = Array(n).fill(0).map(() => ja.type(e).createAndFill()), i = Array(n).fill(0).map(() => R.type(e).createAndFill()), a = Array(t).fill(0).map((t, n) => n === 0 ? Aa.type(e).create(null, i) : L.type(e).create(null, r));
	return I.type(e).create(null, a);
}
function Na(e) {
	return (n, r) => (i) => {
		r ??= i.selection.from;
		let a = i.doc.resolve(r), o = t((e) => e.type.name === "table")(a), s = o ? {
			node: o.node,
			from: o.start
		} : void 0, c = e === "row";
		if (s) {
			let e = Qe.get(s.node);
			if (n >= 0 && n < (c ? e.height : e.width)) {
				let t = e.positionAt(c ? n : e.height - 1, c ? e.width - 1 : n, s.node), r = i.doc.resolve(s.from + t), a = c ? nt.rowSelection : nt.colSelection, o = e.positionAt(c ? n : 0, c ? 0 : n, s.node), l = i.doc.resolve(s.from + o);
				return f(i.setSelection(a(r, l)));
			}
		}
		return i;
	};
}
var Pa = Na("row"), Fa = Na("col");
function Ia(e, t, { map: n, tableStart: r, table: i }, a) {
	let o = Array(a).fill(0).reduce((e, t, n) => e + i.child(n).nodeSize, r), s = Array(n.width).fill(0).map((t, r) => {
		let a = i.nodeAt(n.map[r]);
		return ja.type(e).createAndFill({ alignment: a?.attrs.alignment });
	});
	return t.insert(o, L.type(e).create(null, s)), t;
}
function La(e) {
	let t = Ge(e.$from);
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
function Ra(e) {
	let t = La(e.selection);
	if (t && t[0]) {
		let n = e.doc.resolve(t[0].pos), r = t[t.length - 1];
		if (r) {
			let t = e.doc.resolve(r.pos);
			return f(e.setSelection(new nt(t, n)));
		}
	}
	return e;
}
var za = E("GoToPrevTableCell", () => () => Ke(-1));
P(za, {
	displayName: "Command<goToPrevTableCellCommand>",
	group: "Table"
});
var Ba = E("GoToNextTableCell", () => () => Ke(1));
P(Ba, {
	displayName: "Command<goToNextTableCellCommand>",
	group: "Table"
});
var Va = E("ExitTable", (e) => () => (t, n) => {
	if (!$e(t)) return !1;
	let { $head: r } = t.selection, i = te(r, I.type(e));
	if (!i) return !1;
	let { to: a } = i, o = t.tr.replaceWith(a, a, Be.type(e).createAndFill());
	return o.setSelection(w.near(o.doc.resolve(a), 1)).scrollIntoView(), n?.(o), !0;
});
P(Va, {
	displayName: "Command<breakTableCommand>",
	group: "Table"
});
var Ha = E("InsertTable", (e) => ({ row: t, col: n } = {}) => (r, i) => {
	let { selection: a, tr: o } = r, { from: s } = a, c = Ma(e, t, n), l = o.replaceSelectionWith(c), u = w.findFrom(l.doc.resolve(s), 1, !0);
	return u && l.setSelection(u), i?.(l), !0;
});
P(Ha, {
	displayName: "Command<insertTableCommand>",
	group: "Table"
});
var Ua = E("MoveRow", () => ({ from: e, to: t, pos: n } = {}) => Je({
	from: e ?? 0,
	to: t ?? 0,
	pos: n
}));
P(Ua, {
	displayName: "Command<moveRowCommand>",
	group: "Table"
});
var Wa = E("MoveCol", () => ({ from: e, to: t, pos: n } = {}) => Ze({
	from: e ?? 0,
	to: t ?? 0,
	pos: n
}));
P(Wa, {
	displayName: "Command<moveColCommand>",
	group: "Table"
});
var Ga = E("SelectRow", () => (e = { index: 0 }) => (t, n) => {
	let { tr: r } = t;
	return !!n?.(Pa(e.index, e.pos)(r));
});
P(Ga, {
	displayName: "Command<selectRowCommand>",
	group: "Table"
});
var Ka = E("SelectCol", () => (e = { index: 0 }) => (t, n) => {
	let { tr: r } = t;
	return !!n?.(Fa(e.index, e.pos)(r));
});
P(Ka, {
	displayName: "Command<selectColCommand>",
	group: "Table"
});
var qa = E("SelectTable", () => () => (e, t) => {
	let { tr: n } = e;
	return !!t?.(Ra(n));
});
P(qa, {
	displayName: "Command<selectTableCommand>",
	group: "Table"
});
var Ja = E("DeleteSelectedCells", () => () => (e, t) => {
	let { selection: n } = e;
	if (!(n instanceof nt)) return !1;
	let r = n.isRowSelection(), i = n.isColSelection();
	return r && i ? rt(e, t) : i ? We(e, t) : Xe(e, t);
});
P(Ja, {
	displayName: "Command<deleteSelectedCellsCommand>",
	group: "Table"
});
var Ya = E("AddColBefore", () => () => Ye);
P(Ya, {
	displayName: "Command<addColBeforeCommand>",
	group: "Table"
});
var Xa = E("AddColAfter", () => () => et);
P(Xa, {
	displayName: "Command<addColAfterCommand>",
	group: "Table"
});
var Za = E("AddRowBefore", (e) => () => (t, n) => {
	if (!$e(t)) return !1;
	if (n) {
		let r = qe(t);
		n(Ia(e, t.tr, r, r.top));
	}
	return !0;
});
P(Za, {
	displayName: "Command<addRowBeforeCommand>",
	group: "Table"
});
var Qa = E("AddRowAfter", (e) => () => (t, n) => {
	if (!$e(t)) return !1;
	if (n) {
		let r = qe(t);
		n(Ia(e, t.tr, r, r.bottom));
	}
	return !0;
});
P(Qa, {
	displayName: "Command<addRowAfterCommand>",
	group: "Table"
});
var $a = E("SetAlign", () => (e = "left") => Ue("alignment", e));
P($a, {
	displayName: "Command<setAlignCommand>",
	group: "Table"
});
var eo = Ee((e) => new l(/^\|(?<col>\d+)[xX](?<row>\d+)\|\s$/, (t, n, r, i) => {
	let a = t.doc.resolve(r);
	if (!a.node(-1).canReplaceWith(a.index(-1), a.indexAfter(-1), I.type(e))) return null;
	let o = Ma(e, Math.max(Number(n.groups?.row ?? 0), 2), Number(n.groups?.col)), s = t.tr.replaceRangeWith(r, i, o);
	return s.setSelection(_e.create(s.doc, r + 3)).scrollIntoView();
}));
P(eo, {
	displayName: "InputRule<insertTableInputRule>",
	group: "Table"
});
var to = Se((e) => ({ run: (t, n, i) => {
	if (i) return t;
	function a(t) {
		let n = t.childCount, i = t.lastChild?.childCount ?? 0;
		if (n === 0 || i === 0) return Be.type(e).create();
		let a = t.firstChild;
		if (!(i > 0 && a && a.childCount === 0)) return t;
		if (n >= 3) {
			let r = t.child(1), i = [];
			for (let t = 0; t < r.childCount; t++) {
				let n = r.child(t);
				i.push(R.type(e).create(n.attrs, n.content, n.marks));
			}
			let o = a.type.create(a.attrs, i), s = [];
			for (let e = 2; e < n; e++) s.push(t.child(e));
			return t.type.create(t.attrs, [o, ...s]);
		}
		let o = Array(i).fill(0).map(() => R.type(e).createAndFill()), s = new oe(r.from(o), 0, 0), c = a.replace(0, 0, s);
		return t.replace(0, a.nodeSize, new oe(r.from(c), 0, 0));
	}
	function o(t) {
		let n = L.type(e), i = [], o = [], s = !1;
		function c() {
			if (o.length === 0) return;
			let t = Aa.type(e).createAndFill(), n = I.type(e).create(null, [t, ...o]);
			i.push(a(n)), o = [];
		}
		return t.forEach((e) => {
			e.type === n ? (s = !0, o.push(e)) : (c(), i.push(e));
		}), c(), s ? r.from(i) : t;
	}
	function s(t) {
		let n = o(t), i = n !== t, c = [];
		return n.forEach((t) => {
			if (t.type === I.type(e)) {
				let e = a(t);
				e !== t && (i = !0), c.push(e);
			} else if (t.childCount > 0) {
				let e = s(t.content);
				e === t.content ? c.push(t) : (i = !0, c.push(t.copy(e)));
			} else c.push(t);
		}), i ? r.from(c) : t;
	}
	function c(t) {
		let n = [], i = [];
		t.forEach((e) => i.push(e));
		for (let t = 0; t < i.length; t++) {
			let r = i[t], a = i[t + 1];
			r.type === Be.type(e) && r.content.size === 0 && a && a.type === I.type(e) || n.push(r);
		}
		return n.length < i.length ? r.from(n) : t;
	}
	let l = s(t.content);
	return l = c(l), new oe(r.from(l), t.openStart, t.openEnd);
} }));
P(to, {
	displayName: "PasteRule<table>",
	group: "Table"
});
var no = Te("tableKeymap", {
	NextCell: {
		priority: 100,
		shortcuts: ["Mod-]", "Tab"],
		command: (e) => {
			let t = e.get(se);
			return () => t.call(Ba.key);
		}
	},
	PrevCell: {
		shortcuts: ["Mod-[", "Shift-Tab"],
		command: (e) => {
			let t = e.get(se);
			return () => t.call(za.key);
		}
	},
	ExitTable: {
		shortcuts: ["Mod-Enter", "Enter"],
		command: (e) => {
			let t = e.get(se);
			return () => t.call(Va.key);
		}
	}
});
P(no.ctx, {
	displayName: "KeymapCtx<table>",
	group: "Table"
}), P(no.shortcuts, {
	displayName: "Keymap<table>",
	group: "Table"
});
var ro = "footnote_definition", io = "footnoteDefinition", ao = T("footnote_definition", () => ({
	group: "block",
	content: "block+",
	defining: !0,
	attrs: { label: {
		default: "",
		validate: "string"
	} },
	parseDOM: [{
		tag: `dl[data-type="${ro}"]`,
		getAttrs: (e) => {
			if (!(e instanceof HTMLElement)) throw ce(e);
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
				"data-type": ro
			},
			["dt", t],
			["dd", 0]
		];
	},
	parseMarkdown: {
		match: ({ type: e }) => e === io,
		runner: (e, t, n) => {
			e.openNode(n, { label: t.label }).next(t.children).closeNode();
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === ro,
		runner: (e, t) => {
			e.openNode(io, void 0, {
				label: t.attrs.label,
				identifier: t.attrs.label
			}).next(t.content).closeNode();
		}
	}
}));
P(ao.ctx, {
	displayName: "NodeSchemaCtx<footnodeDef>",
	group: "footnote"
}), P(ao.node, {
	displayName: "NodeSchema<footnodeDef>",
	group: "footnote"
});
var oo = "footnote_reference", so = T("footnote_reference", () => ({
	group: "inline",
	inline: !0,
	atom: !0,
	attrs: { label: {
		default: "",
		validate: "string"
	} },
	parseDOM: [{
		tag: `sup[data-type="${oo}"]`,
		getAttrs: (e) => {
			if (!(e instanceof HTMLElement)) throw ce(e);
			return { label: e.dataset.label };
		}
	}],
	toDOM: (e) => {
		let t = e.attrs.label;
		return [
			"sup",
			{
				"data-label": t,
				"data-type": oo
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
		match: (e) => e.type.name === oo,
		runner: (e, t) => {
			e.addNode("footnoteReference", void 0, void 0, {
				label: t.attrs.label,
				identifier: t.attrs.label
			});
		}
	}
}));
P(so.ctx, {
	displayName: "NodeSchemaCtx<footnodeRef>",
	group: "footnote"
}), P(so.node, {
	displayName: "NodeSchema<footnodeRef>",
	group: "footnote"
});
var co = Ve.extendSchema((e) => (t) => {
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
				if (!(e instanceof HTMLElement)) throw ce(e);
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
P(co.node, {
	displayName: "NodeSchema<taskListItem>",
	group: "ListItem"
}), P(co.ctx, {
	displayName: "NodeSchemaCtx<taskListItem>",
	group: "ListItem"
});
var lo = Ee(() => new l(/^\[(?<checked>\s|x)\]\s$/, (e, t, n, r) => {
	let i = e.doc.resolve(n), a = 0, o = i.node(a);
	for (; o && o.type.name !== "list_item";) a--, o = i.node(a);
	if (!o || o.attrs.checked != null) return null;
	let s = t.groups?.checked === "x", c = i.before(a), l = e.tr;
	return l.deleteRange(n, r).setNodeMarkup(c, void 0, {
		...o.attrs,
		checked: s
	}), l;
}));
P(lo, {
	displayName: "InputRule<wrapInTaskListInputRule>",
	group: "ListItem"
});
var uo = [Da, no].flat(), fo = [eo, lo], po = [Ea], mo = [to], ho = De(() => an);
P(ho, {
	displayName: "Prose<autoInsertSpanPlugin>",
	group: "Prose"
}), P(De(() => tt({})), {
	displayName: "Prose<columnResizingPlugin>",
	group: "Prose"
});
var go = De(() => it({ allowTableNodeSelection: !0 }));
P(go, {
	displayName: "Prose<tableEditingPlugin>",
	group: "Prose"
});
var _o = be("remarkGFM", () => Ca);
P(_o.plugin, {
	displayName: "Remark<remarkGFMPlugin>",
	group: "Remark"
}), P(_o.options, {
	displayName: "RemarkConfig<remarkGFMPlugin>",
	group: "Remark"
});
var vo = new me("MILKDOWN_KEEP_TABLE_ALIGN_PLUGIN");
function yo(e, t) {
	let n = 0;
	return t.forEach((t, r, i) => {
		t === e && (n = i);
	}), n;
}
function bo(e, t) {
	let n = e.content.findDiffStart(t.content);
	if (n == null) return null;
	let r = e.content.findDiffEnd(t.content);
	return r ? {
		from: n,
		to: Math.max(r.b, n)
	} : null;
}
var xo = De(() => new ue({
	key: vo,
	appendTransaction: (e, t, n) => {
		if (t.doc === n.doc) return;
		let r = bo(t.doc, n.doc);
		if (!r) return;
		let i, a = (e, t) => {
			if (e.type.name !== "table_cell") return;
			let r = n.doc.resolve(t), a = r.node(r.depth), o = r.node(r.depth - 1).firstChild;
			if (!o) return;
			let s = yo(e, a), c = o.maybeChild(s);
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
P(xo, {
	displayName: "Prose<keepTableAlignPlugin>",
	group: "Prose"
});
var So = [
	xo,
	ho,
	_o,
	go
].flat(), Co = [
	[
		co,
		I,
		Aa,
		L,
		R,
		ja,
		ao,
		so,
		wa,
		F
	].flat(),
	fo,
	mo,
	po,
	uo,
	[
		Ba,
		za,
		Va,
		Ha,
		Ua,
		Wa,
		Ga,
		Ka,
		qa,
		Ja,
		Za,
		Qa,
		Ya,
		Xa,
		$a,
		Ta
	],
	So
].flat(), wo = Object.defineProperty, To = Object.getOwnPropertySymbols, Eo = Object.prototype.hasOwnProperty, Do = Object.prototype.propertyIsEnumerable, Oo = (e, t, n) => t in e ? wo(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, ko = (e, t) => {
	for (var n in t ||= {}) Eo.call(t, n) && Oo(e, n, t[n]);
	if (To) for (var n of To(t)) Do.call(t, n) && Oo(e, n, t[n]);
	return e;
};
function z(e, t) {
	return Object.assign(e, { meta: ko({ package: "@milkdown/components" }, t) }), e;
}
var Ao = Object.defineProperty, jo = Object.getOwnPropertySymbols, Mo = Object.prototype.hasOwnProperty, No = Object.prototype.propertyIsEnumerable, Po = (e, t, n) => t in e ? Ao(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Fo = (e, t) => {
	for (var n in t ||= {}) Mo.call(t, n) && Po(e, n, t[n]);
	if (jo) for (var n of jo(t)) No.call(t, n) && Po(e, n, t[n]);
	return e;
}, B = we(Fo({}, { mode: "preview" }), "linkTooltipStateCtx");
z(B, {
	displayName: "State<link-tooltip>",
	group: "LinkTooltip"
});
var V = we(Fo({}, {
	addLink: () => {},
	editLink: () => {},
	removeLink: () => {}
}), "linkTooltipAPICtx");
z(B, {
	displayName: "API<link-tooltip>",
	group: "LinkTooltip"
});
var H = we(Fo({}, {
	linkIcon: "🔗",
	editButton: "✎",
	removeButton: "⌫",
	confirmButton: "Confirm ⏎",
	onCopyLink: () => {},
	inputPlaceholder: "Paste link..."
}), "linkTooltipConfigCtx");
z(B, {
	displayName: "Config<link-tooltip>",
	group: "LinkTooltip"
});
var Io = E("ToggleLink", (e) => () => (t) => {
	let { doc: n, selection: r } = t, i = ze.type(e);
	return n.rangeHasMark(r.from, r.to, i) ? (e.get(V.key).removeLink(r.from, r.to), !0) : (e.get(V.key).addLink(r.from, r.to), !0);
}), Lo = Re("LINK_PREVIEW");
z(Lo[0], {
	displayName: "PreviewTooltipSpec<link-tooltip>",
	group: "LinkTooltip"
}), z(Lo[1], {
	displayName: "PreviewTooltipPlugin<link-tooltip>",
	group: "LinkTooltip"
});
var Ro = Re("LINK_EDIT");
z(Ro[0], {
	displayName: "EditTooltipSpec<link-tooltip>",
	group: "LinkTooltip"
}), z(Ro[1], {
	displayName: "EditTooltipPlugin<link-tooltip>",
	group: "LinkTooltip"
});
function zo({ icon: e, class: t, onClick: n }) {
	return /* @__PURE__ */ O("span", {
		class: Me("milkdown-icon", t),
		onPointerdown: n,
		innerHTML: e ? Fe.sanitize(e.trim()) : void 0
	});
}
zo.props = {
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
var Bo = ve("abcdefghijklmnopqrstuvwxyz0123456789", 8);
function Vo(e) {
	return `${e}-${Bo()}`;
}
var Ho = Pe({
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
		let i = D(t), a = Vo("milkdown-link-edit");
		Ae(t, (e) => {
			i.value = e;
		});
		let o = () => {
			n(i.value);
		}, s = (e) => {
			e.stopPropagation(), e.key === "Enter" && (e.preventDefault(), o()), e.key === "Escape" && (e.preventDefault(), r());
		};
		return () => /* @__PURE__ */ O("div", { class: "link-edit" }, /* @__PURE__ */ O("input", {
			id: a,
			class: "input-area",
			placeholder: e.value.inputPlaceholder,
			onKeydown: s,
			onInput: (e) => {
				i.value = e.target.value;
			},
			value: i.value
		}), i.value ? /* @__PURE__ */ O(zo, {
			class: "button confirm",
			icon: e.value.confirmButton,
			onClick: o
		}) : null);
	}
}), Uo = Object.defineProperty, Wo = Object.defineProperties, Go = Object.getOwnPropertyDescriptors, Ko = Object.getOwnPropertySymbols, qo = Object.prototype.hasOwnProperty, Jo = Object.prototype.propertyIsEnumerable, Yo = (e) => {
	throw TypeError(e);
}, Xo = (e, t, n) => t in e ? Uo(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Zo = (e, t) => {
	for (var n in t ||= {}) qo.call(t, n) && Xo(e, n, t[n]);
	if (Ko) for (var n of Ko(t)) Jo.call(t, n) && Xo(e, n, t[n]);
	return e;
}, Qo = (e, t) => Wo(e, Go(t)), $o = (e, t, n) => t.has(e) || Yo("Cannot " + n), U = (e, t, n) => ($o(e, t, "read from private field"), n ? n.call(e) : t.get(e)), W = (e, t, n) => t.has(e) ? Yo("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), G = (e, t, n, r) => ($o(e, t, "write to private field"), t.set(e, n), n), es, K, q, ts, ns, rs, J, is, as, os, ss, cs, ls = {
	from: -1,
	to: -1,
	mark: null
}, us = class {
	constructor(e, t) {
		this.ctx = e, W(this, es), W(this, K), W(this, q, Zo({}, ls)), W(this, ts), W(this, ns), W(this, rs, D("")), W(this, J, () => {
			U(this, os).call(this), U(this, K).hide(), this.ctx.update(B.key, (e) => Qo(Zo({}, e), { mode: "preview" })), G(this, q, Zo({}, ls));
		}), W(this, is, (e) => {
			let t = e.target;
			t && (U(this, es).contains(t) || U(this, J).call(this));
		}), W(this, as, () => {
			document.addEventListener("pointerdown", U(this, is), !0);
		}), W(this, os, () => {
			document.removeEventListener("pointerdown", U(this, is), !0);
		}), W(this, ss, (e) => {
			let t = this.ctx.get(le), { from: n, to: r, mark: i } = U(this, q), a = ze.type(this.ctx), o = He(e);
			if (i && i.attrs.href === o) {
				U(this, J).call(this);
				return;
			}
			let s = t.state.tr;
			if (i && s.removeMark(n, r, i), n === r) {
				if (!o) {
					U(this, J).call(this);
					return;
				}
				let e = a.create({ href: o });
				s.insertText(o, n), s.addMark(n, n + o.length, e);
			} else s.addMark(n, r, a.create({ href: o }));
			t.dispatch(s), U(this, J).call(this);
		}), W(this, cs, (e, t, n) => {
			let r = this.ctx.get(H.key);
			U(this, ns).value = r, U(this, rs).value = e, this.ctx.update(B.key, (e) => Qo(Zo({}, e), { mode: "edit" }));
			let i = this.ctx.get(le);
			i.dispatch(i.state.tr.setSelection(_e.create(i.state.doc, t, n))), U(this, K).show({ getBoundingClientRect: () => de(i, t, n) }, i), U(this, as).call(this), requestAnimationFrame(() => {
				var e;
				(e = U(this, es).querySelector("input")) == null || e.focus();
			});
		}), this.update = (e) => {
			let { state: t } = e, { selection: n } = t;
			if (!(n instanceof _e)) return;
			let { from: r, to: i } = n;
			(r !== U(this, q).from || i !== U(this, q).to) && U(this, J).call(this);
		}, this.destroy = () => {
			U(this, os).call(this), U(this, ts).unmount(), U(this, K).destroy(), U(this, es).remove();
		}, this.addLink = (e, t) => {
			G(this, q, {
				from: e,
				to: t,
				mark: null
			}), U(this, cs).call(this, "", e, t);
		}, this.editLink = (e, t, n) => {
			G(this, q, {
				from: t,
				to: n,
				mark: e
			}), U(this, cs).call(this, e.attrs.href, t, n);
		}, this.removeLink = (e, t) => {
			let n = this.ctx.get(le), r = n.state.tr;
			r.removeMark(e, t, ze.type(this.ctx)), n.dispatch(r), U(this, J).call(this);
		}, G(this, ns, D(this.ctx.get(H.key)));
		let n = document.createElement("div");
		n.className = "milkdown-link-edit";
		let r = Ne(Ho, {
			config: U(this, ns),
			src: U(this, rs),
			onConfirm: U(this, ss),
			onCancel: U(this, J)
		});
		r.mount(n), G(this, ts, r), G(this, es, n), G(this, K, new Le({
			content: n,
			debounce: 0,
			shouldShow: () => !1
		})), U(this, K).onHide = () => {
			requestAnimationFrame(() => {
				t.dom.focus({ preventScroll: !0 });
			});
		}, U(this, K).update(t);
	}
};
es = /* @__PURE__ */ new WeakMap(), K = /* @__PURE__ */ new WeakMap(), q = /* @__PURE__ */ new WeakMap(), ts = /* @__PURE__ */ new WeakMap(), ns = /* @__PURE__ */ new WeakMap(), rs = /* @__PURE__ */ new WeakMap(), J = /* @__PURE__ */ new WeakMap(), is = /* @__PURE__ */ new WeakMap(), as = /* @__PURE__ */ new WeakMap(), os = /* @__PURE__ */ new WeakMap(), ss = /* @__PURE__ */ new WeakMap(), cs = /* @__PURE__ */ new WeakMap();
var ds = Object.defineProperty, fs = Object.defineProperties, ps = Object.getOwnPropertyDescriptors, ms = Object.getOwnPropertySymbols, hs = Object.prototype.hasOwnProperty, gs = Object.prototype.propertyIsEnumerable, _s = (e, t, n) => t in e ? ds(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, vs = (e, t) => {
	for (var n in t ||= {}) hs.call(t, n) && _s(e, n, t[n]);
	if (ms) for (var n of ms(t)) gs.call(t, n) && _s(e, n, t[n]);
	return e;
}, ys = (e, t) => fs(e, ps(t));
function bs(e) {
	let t;
	e.update(V.key, (e) => ys(vs({}, e), {
		addLink: (e, n) => {
			t?.addLink(e, n);
		},
		editLink: (e, n, r) => {
			t?.editLink(e, n, r);
		},
		removeLink: (e, n) => {
			t?.removeLink(e, n);
		}
	})), e.set(Ro.key, { view: (n) => (t = new us(e, n), t) });
}
function xs(e, t, n, r, i) {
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
function Ss(e, t, n) {
	let r = t.posAtCoords({
		left: n.clientX,
		top: n.clientY
	});
	if (!r) return;
	let { pos: i } = r, a = t.state.doc.nodeAt(i);
	if (!a) return;
	let o = a.marks.find((t) => t.type === ze.mark.type(e));
	if (o && Lo.pluginKey()) return {
		show: !0,
		pos: i,
		node: a,
		mark: o
	};
}
var Cs = Pe({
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
		let i = je(() => He(t.value)), a = (e) => {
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
		return () => /* @__PURE__ */ O("div", { class: "link-preview" }, /* @__PURE__ */ O(zo, {
			class: "button link-icon",
			icon: e.value.linkIcon,
			onClick: s
		}), /* @__PURE__ */ O("a", {
			href: i.value,
			target: "_blank",
			rel: "noopener noreferrer",
			class: "link-display"
		}, t.value), /* @__PURE__ */ O(zo, {
			class: "button link-edit-button",
			icon: e.value.editButton,
			onClick: a
		}), /* @__PURE__ */ O(zo, {
			class: "button link-remove-button",
			icon: e.value.removeButton,
			onClick: o
		}));
	}
}), ws = (e) => {
	throw TypeError(e);
}, Ts = (e, t, n) => t.has(e) || ws("Cannot " + n), Y = (e, t, n) => (Ts(e, t, "read from private field"), n ? n.call(e) : t.get(e)), X = (e, t, n) => t.has(e) ? ws("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Z = (e, t, n, r) => (Ts(e, t, "write to private field"), t.set(e, n), n), Q, $, Es, Ds, Os, ks, As, js, Ms, Ns, Ps, Fs, Is, Ls, Rs = class {
	constructor(e, t) {
		this.ctx = e, X(this, Q), X(this, $), X(this, Es), X(this, Ds), X(this, Os, D("")), X(this, ks, D(() => {})), X(this, As, D(() => {})), X(this, js), X(this, Ms), X(this, Ns, !1), X(this, Ps, ({ mode: e }) => {
			e === "edit" && Y(this, Ls).call(this);
		}), X(this, Fs, () => {
			Z(this, Ns, !0);
		}), X(this, Is, () => {
			Z(this, Ns, !1);
		}), X(this, Ls, () => {
			Y(this, $).hide(), Y(this, $).element.removeEventListener("mouseenter", Y(this, Fs)), Y(this, $).element.removeEventListener("mouseleave", Y(this, Is));
		}), this.show = (e, t, n, r) => {
			Y(this, Ds).value = this.ctx.get(H.key), Y(this, Os).value = e.attrs.href, Y(this, ks).value = () => {
				this.ctx.get(V.key).editLink(e, t, n);
			}, Y(this, As).value = () => {
				this.ctx.get(V.key).removeLink(t, n), Y(this, Ls).call(this);
			}, Y(this, $).show({ getBoundingClientRect: () => r }, Y(this, Ms)), Y(this, $).element.addEventListener("mouseenter", Y(this, Fs)), Y(this, $).element.addEventListener("mouseleave", Y(this, Is));
		}, this.hide = () => {
			Y(this, Ns) || Y(this, Ls).call(this);
		}, this.update = () => {}, this.destroy = () => {
			Y(this, js).unmount(), Y(this, Es).off(Y(this, Ps)), Y(this, $).destroy(), Y(this, Q).remove();
		}, Z(this, Ms, t), Z(this, Ds, D(this.ctx.get(H.key))), Z(this, js, Ne(Cs, {
			config: Y(this, Ds),
			src: Y(this, Os),
			onEdit: Y(this, ks),
			onRemove: Y(this, As)
		})), Z(this, Q, document.createElement("div")), Y(this, Q).className = "milkdown-link-preview", Y(this, js).mount(Y(this, Q)), Z(this, $, new Le({
			debounce: 0,
			content: Y(this, Q),
			shouldShow: () => !1
		})), Y(this, $).update(t), Z(this, Es, e.use(B.key)), Y(this, Es).on(Y(this, Ps));
	}
};
Q = /* @__PURE__ */ new WeakMap(), $ = /* @__PURE__ */ new WeakMap(), Es = /* @__PURE__ */ new WeakMap(), Ds = /* @__PURE__ */ new WeakMap(), Os = /* @__PURE__ */ new WeakMap(), ks = /* @__PURE__ */ new WeakMap(), As = /* @__PURE__ */ new WeakMap(), js = /* @__PURE__ */ new WeakMap(), Ms = /* @__PURE__ */ new WeakMap(), Ns = /* @__PURE__ */ new WeakMap(), Ps = /* @__PURE__ */ new WeakMap(), Fs = /* @__PURE__ */ new WeakMap(), Is = /* @__PURE__ */ new WeakMap(), Ls = /* @__PURE__ */ new WeakMap();
function zs(e) {
	let t, n = Ie((n, r) => {
		if (!t || !n.hasFocus() || e.get(B.key).mode === "edit") return;
		let i = Ss(e, n, r);
		if (i) {
			let e = n.state.doc.resolve(i.pos), r = xs(i.mark, i.node, n.state.doc, e.before(), e.after()), a = r.start, o = r.end;
			t.show(i.mark, a, o, de(n, a, o));
		} else t.hide();
	}, 50);
	e.set(Lo.key, {
		props: { handleDOMEvents: {
			mousemove: n,
			mouseleave: () => {
				setTimeout(() => {
					t?.hide();
				}, 50);
			}
		} },
		view: (n) => (t = new Rs(e, n), t)
	});
}
function Bs(e) {
	zs(e), bs(e);
}
var Vs = [
	B,
	V,
	H,
	Lo,
	Ro,
	Io
].flat();
export { pt as C, on as S, $a as _, Xa as a, I as b, Za as c, Co as d, Ha as f, Ga as g, Ka as h, Io as i, Ma as l, Ua as m, H as n, Ya as o, Wa as p, Vs as r, Qa as s, Bs as t, Ja as u, Da as v, jt as w, Ta as x, F as y };
