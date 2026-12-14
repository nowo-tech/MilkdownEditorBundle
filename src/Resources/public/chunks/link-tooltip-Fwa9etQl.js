import { $t as e, Bt as t, Gt as n, Ht as r, J as i, Jt as a, K as o, L as s, Mt as c, Q as l, Qt as u, R as d, Rt as f, U as p, Ut as m, Vt as h, Xt as g, Yt as _, Zt as v, _t as y, an as b, cn as x, en as S, et as ee, g as C, gt as w, hn as te, ht as ne, in as re, l as ie, nn as T, nt as ae, on as E, q as oe, rn as D, rt as se, sn as ce, tn as le, ut as ue, yt as de } from "./lib-DgVvzyJX.js";
import { a as fe, c as O, d as pe, i as me, l as he, m as ge, n as _e, p as ve, r as ye, t as k, u as be, v as xe } from "./lib-CUfkyT3b.js";
import { t as Se } from "./purify.es-CZ6K1J3y.js";
import { _ as A, c as Ce, d as j, g as we, h as Te, l as Ee, o as De, s as Oe, u as ke } from "./floating-ui.dom-ChjjZ5Xh.js";
import { a as Ae, n as je, r as Me } from "./lib-BJB5sVCv.js";
import { D as Ne, _ as Pe, b as Fe, g as Ie, h as Le, m as Re, n as ze, o as Be } from "./lib-BIOlkfvf.js";
import { _ as Ve, c as He, d as Ue, f as We, g as Ge, h as Ke, i as qe, l as Je, m as Ye, n as Xe, p as Ze, r as Qe, s as $e, t as et, u as tt, v as nt } from "./dist-Dp9NmXjb.js";
// node_modules/.pnpm/@milkdown+components@7.25.0_@codemirror+language@6.13.1_@codemirror+state@6.7.6_@codemi_51917610027e2cbc8aeb8245361f259c/node_modules/@milkdown/components/lib/image-block/index.js
var rt = Object.defineProperty, it = Object.getOwnPropertySymbols, at = Object.prototype.hasOwnProperty, ot = Object.prototype.propertyIsEnumerable, st = (e, t, n) => t in e ? rt(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, ct = (e, t) => {
	for (var n in t ||= {}) at.call(t, n) && st(e, n, t[n]);
	if (it) for (var n of it(t)) ot.call(t, n) && st(e, n, t[n]);
	return e;
};
function lt(e, t) {
	return Object.assign(e, { meta: ct({ package: "@milkdown/components" }, t) }), e;
}
var ut = _e({
	imageIcon: "🌌",
	captionIcon: "💬",
	uploadButton: "Upload file",
	confirmButton: "Confirm ⏎",
	uploadPlaceholderText: "or paste the image link ...",
	captionPlaceholderText: "Image caption",
	onUpload: (e) => Promise.resolve(URL.createObjectURL(e))
}, "imageBlockConfigCtx");
lt(ut, {
	displayName: "Config<image-block>",
	group: "ImageBlock"
});
function dt(e) {
	return h(e, "paragraph", (e, t, n) => {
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
var ft = pe("remark-image-block", () => () => dt);
lt(ft.plugin, {
	displayName: "Remark<remarkImageBlock>",
	group: "ImageBlock"
}), lt(ft.options, {
	displayName: "RemarkConfig<remarkImageBlock>",
	group: "ImageBlock"
});
var pt = 1, mt = pt.toFixed(2), ht = /^\d+\.\d+$/, gt = /^\d+\.\d{2}$/;
function _t(e) {
	let t = e.toFixed(2);
	return gt.test(t) && Number(t) > 0 ? t : null;
}
function vt(e) {
	let t = _t(e);
	return t === null || t === mt;
}
function yt(e) {
	if (ht.test(e)) {
		let t = _t(Number(e));
		return {
			alt: null,
			ratio: t === null ? pt : Number(t)
		};
	}
	let t = e.lastIndexOf("|");
	if (t !== -1) {
		let n = e.slice(t + 1);
		if (gt.test(n) && _t(Number(n)) !== null) return {
			alt: e.slice(0, t),
			ratio: Number(n)
		};
	}
	return {
		alt: e,
		ratio: pt
	};
}
function bt({ alt: e, ratio: t }) {
	let n = _t(t) ?? mt;
	return e === null ? n : n === mt ? yt(e).alt === e ? e : `${e}|${mt}` : `${e}|${n}`;
}
var xt = Object.defineProperty, St = Object.getOwnPropertySymbols, Ct = Object.prototype.hasOwnProperty, wt = Object.prototype.propertyIsEnumerable, Tt = (e, t, n) => t in e ? xt(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Et = (e, t) => {
	for (var n in t ||= {}) Ct.call(t, n) && Tt(e, n, t[n]);
	if (St) for (var n of St(t)) wt.call(t, n) && Tt(e, n, t[n]);
	return e;
}, Dt = "image-block", Ot = O("image-block", () => ({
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
		tag: `img[data-type="${Dt}"]`,
		getAttrs: (e) => {
			if (!(e instanceof HTMLElement)) throw te(e);
			return {
				src: e.getAttribute("src") || "",
				alt: e.getAttribute("alt"),
				caption: e.getAttribute("caption") || "",
				ratio: Number(e.getAttribute("ratio") ?? 1)
			};
		}
	}],
	toDOM: (e) => ["img", Et({ "data-type": Dt }, e.attrs)],
	parseMarkdown: {
		match: ({ type: e }) => e === "image-block",
		runner: (e, t, n) => {
			let r = t.url, i = t.title ?? "", { alt: a, ratio: o } = yt(t.alt ?? "");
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
				alt: bt({
					alt: t.attrs.alt,
					ratio: Number.parseFloat(t.attrs.ratio)
				})
			}), e.closeNode();
		}
	}
}));
lt(Ot.node, {
	displayName: "NodeSchema<image-block>",
	group: "ImageBlock"
});
function kt(e, t) {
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
var At = xe("abcdefghijklmnopqrstuvwxyz0123456789", 8);
function jt(e) {
	return `${e}-${At()}`;
}
function Mt({ icon: e, class: t, onClick: n }) {
	return /* @__PURE__ */ j("span", {
		class: De("milkdown-icon", t),
		onPointerdown: n,
		innerHTML: e ? Se.sanitize(e.trim()) : void 0
	});
}
Mt.props = {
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
var Nt = ke({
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
		let u = A(!1), d = A(), f = A(t.value ?? ""), p = jt("milkdown-image-link"), m = jt("milkdown-image-upload"), h = A(t.value?.length !== 0), g = (e) => {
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
		return () => /* @__PURE__ */ j("div", { class: De("image-edit", c) }, /* @__PURE__ */ j(Mt, {
			icon: i,
			class: "image-icon"
		}), /* @__PURE__ */ j("div", { class: De("link-importer", u.value && "focus") }, /* @__PURE__ */ j("input", {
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
		}), !h.value && /* @__PURE__ */ j("div", { class: "placeholder" }, /* @__PURE__ */ j("input", {
			disabled: e.value,
			class: "hidden",
			id: m,
			type: "file",
			accept: "image/*",
			onChange: y
		}), /* @__PURE__ */ j("label", {
			class: "uploader",
			for: m
		}, /* @__PURE__ */ j(Mt, { icon: a })), /* @__PURE__ */ j("span", {
			class: "text",
			onClick: () => d.value?.focus()
		}, s))), f.value && /* @__PURE__ */ j(Ce, null, /* @__PURE__ */ j("div", { class: "image-preview" }, /* @__PURE__ */ j("img", {
			src: f.value,
			alt: "",
			onError: (e) => Promise.resolve(l?.(e)).catch(() => {})
		})), /* @__PURE__ */ j("div", {
			class: "confirm",
			onClick: () => v()
		}, /* @__PURE__ */ j(Mt, { icon: o }))));
	}
}), Pt = ke({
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
		let s = A(), c = A(), l = A(!!n.value?.length), u = jt("milkdown-image-caption"), d = A(0), f = () => {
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
		return () => /* @__PURE__ */ j(Ce, null, /* @__PURE__ */ j("div", { class: "image-wrapper" }, /* @__PURE__ */ j("div", { class: "operation" }, /* @__PURE__ */ j("div", {
			class: "operation-item",
			onPointerdown: p
		}, /* @__PURE__ */ j(Mt, { icon: o.captionIcon }))), /* @__PURE__ */ j("img", {
			ref: s,
			"data-type": Dt,
			onLoad: f,
			src: e.value,
			alt: t.value || n.value,
			onError: (e) => Promise.resolve(o.onImageLoadError?.call(o, e)).catch(() => {})
		}), /* @__PURE__ */ j("div", {
			ref: c,
			class: "image-resize-handle",
			onPointerdown: v
		})), l.value && /* @__PURE__ */ j("input", {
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
}), Ft = Object.defineProperty, It = Object.getOwnPropertySymbols, Lt = Object.prototype.hasOwnProperty, Rt = Object.prototype.propertyIsEnumerable, zt = (e, t, n) => t in e ? Ft(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Bt = (e, t) => {
	for (var n in t ||= {}) Lt.call(t, n) && zt(e, n, t[n]);
	if (It) for (var n of It(t)) Rt.call(t, n) && zt(e, n, t[n]);
	return e;
}, Vt = ke({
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
		return () => t.value?.length ? /* @__PURE__ */ j(Pt, Bt({}, e)) : /* @__PURE__ */ j(Nt, {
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
}), Ht = ge(Ot.node, (e) => (t, n, r) => {
	let i = A(t.attrs.src), a = A(t.attrs.alt), o = A(t.attrs.caption), s = A(t.attrs.ratio), c = A(!1), l = A(!n.editable), u = (e, t) => {
		if (!n.editable) return;
		let i = r();
		if (i == null) return;
		let a = n.state.doc.nodeAt(i);
		if (e === "ratio" && a?.attrs.ratio === t) return;
		let o = n.state.tr.setNodeAttribute(i, e, e === "src" ? Se.sanitize(t) : t);
		e === "ratio" && a?.attrs.alt === "" && !vt(t) && o.setNodeAttribute(i, "alt", null), n.dispatch(o);
	}, d = e.get(ut.key), f = Oe(Vt, {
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
	let m = we(() => {
		c.value ? p.classList.add("selected") : p.classList.remove("selected");
	}), h = kt(i, d.proxyDomURL), g = (e) => {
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
lt(Ht, {
	displayName: "NodeView<image-block>",
	group: "ImageBlock"
}), [
	ft,
	Ot,
	Ht,
	ut
].flat();
// node_modules/.pnpm/prosemirror-safari-ime-span@1.0.2/node_modules/prosemirror-safari-ime-span/dist/index.js
var Ut = typeof navigator < "u" ? navigator : null, Wt = Ut && Ut.userAgent || "", Gt = /Edge\/(\d+)/.exec(Wt), Kt = /MSIE \d/.exec(Wt), qt = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Wt), Jt = !(Kt || qt || Gt) && !!Ut && /Apple Computer/.test(Ut.vendor), Yt = new w("safari-ime-span"), Xt = !1, Zt = {
	key: Yt,
	props: {
		decorations: Qt,
		handleDOMEvents: {
			compositionstart: () => {
				Xt = !0;
			},
			compositionend: () => {
				Xt = !1;
			}
		}
	}
};
function Qt(e) {
	let { $from: t, $to: n, to: r } = e.selection;
	if (Xt && t.sameParent(n)) {
		let t = s.widget(r, $t, {
			ignoreSelection: !0,
			key: "safari-ime-span"
		});
		return d.create(e.doc, [t]);
	}
}
function $t(e) {
	let t = e.dom.ownerDocument.createElement("span");
	return t.className = "ProseMirror-safari-ime-span", t;
}
var en = new ne(Jt ? Zt : { key: Yt });
// node_modules/.pnpm/ccount@2.0.1/node_modules/ccount/index.js
function tn(e, t) {
	let n = String(e);
	if (typeof t != "string") throw TypeError("Expected character");
	let r = 0, i = n.indexOf(t);
	for (; i !== -1;) r++, i = n.indexOf(t, i + t.length);
	return r;
}
// node_modules/.pnpm/escape-string-regexp@5.0.0/node_modules/escape-string-regexp/index.js
function nn(e) {
	if (typeof e != "string") throw TypeError("Expected a string");
	return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}
// node_modules/.pnpm/mdast-util-find-and-replace@3.0.4/node_modules/mdast-util-find-and-replace/lib/index.js
function rn(e, t, i) {
	let a = n((i || {}).ignore || []), o = an(t), s = -1;
	for (; ++s < o.length;) m(e, c);
	function c(e, t, n) {
		if (e.type === "text" && typeof n == "number") return l(e, t, n);
		if (a(e, n, t[t.length - 1])) return r;
	}
	function l(e, t, n) {
		let r = t[t.length - 1], i = o[s][0], a = o[s][1], c = 0, l = !1, u = [];
		i.lastIndex = 0;
		let d = i.exec(e.value);
		for (; d;) {
			let n = d.index, r = {
				index: d.index,
				input: d.input,
				stack: [...t, e]
			}, o = a(...d, r);
			if (typeof o == "string" && (o = o.length > 0 ? {
				type: "text",
				value: o
			} : void 0), o === !1) i.lastIndex = n + 1;
			else {
				if (c !== n && f({
					type: "text",
					value: e.value.slice(c, n)
				}), Array.isArray(o)) for (let e of o) f(e);
				else o && f(o);
				c = n + d[0].length, l = !0;
			}
			if (!i.global) break;
			d = i.exec(e.value);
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
function an(e) {
	if (!Array.isArray(e)) throw TypeError("Expected find and replace tuple or list of tuples");
	let t = [], n = !e[0] || Array.isArray(e[0]) ? e : [e], r = -1;
	for (; ++r < n.length;) {
		let e = n[r];
		t.push([on(e[0]), sn(e[1])]);
	}
	return t;
}
function on(e) {
	return typeof e == "string" ? new RegExp(nn(e), "g") : e;
}
function sn(e) {
	return typeof e == "function" ? e : function() {
		return e;
	};
}
// node_modules/.pnpm/mdast-util-gfm-autolink-literal@2.0.1/node_modules/mdast-util-gfm-autolink-literal/lib/index.js
var cn = "phrasing", ln = [
	"autolink",
	"link",
	"image",
	"label"
];
function un() {
	return {
		transforms: [vn],
		enter: {
			literalAutolink: fn,
			literalAutolinkEmail: pn,
			literalAutolinkHttp: pn,
			literalAutolinkWww: pn
		},
		exit: {
			literalAutolink: _n,
			literalAutolinkEmail: gn,
			literalAutolinkHttp: mn,
			literalAutolinkWww: hn
		}
	};
}
function dn() {
	return { unsafe: [
		{
			character: "@",
			before: "[+\\-.\\w]",
			after: "[\\-.\\w]",
			inConstruct: cn,
			notInConstruct: ln
		},
		{
			character: ".",
			before: "[Ww]",
			after: "[\\-.\\w]",
			inConstruct: cn,
			notInConstruct: ln
		},
		{
			character: ":",
			before: "[ps]",
			after: "\\/",
			inConstruct: cn,
			notInConstruct: ln
		}
	] };
}
function fn(e) {
	this.enter({
		type: "link",
		title: null,
		url: "",
		children: []
	}, e);
}
function pn(e) {
	this.config.enter.autolinkProtocol.call(this, e);
}
function mn(e) {
	this.config.exit.autolinkProtocol.call(this, e);
}
function hn(e) {
	this.config.exit.data.call(this, e);
	let t = this.stack[this.stack.length - 1];
	t.type, t.url = "http://" + this.sliceSerialize(e);
}
function gn(e) {
	this.config.exit.autolinkEmail.call(this, e);
}
function _n(e) {
	this.exit(e);
}
function vn(e) {
	rn(e, [[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, yn], [/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu, bn]], { ignore: ["link", "linkReference"] });
}
function yn(e, t, n, r, i) {
	let a = "";
	if (!Cn(i) || (/^w/i.test(t) && (n = t + n, t = "", a = "http://"), !xn(n))) return !1;
	let o = Sn(n + r);
	if (!o[0]) return !1;
	let s = {
		type: "link",
		title: null,
		url: a + t + o[0],
		children: [{
			type: "text",
			value: t + o[0]
		}]
	};
	return o[1] ? [s, {
		type: "text",
		value: o[1]
	}] : s;
}
function bn(e, t, n, r) {
	return !Cn(r, !0) || /[-\d_]$/.test(n) ? !1 : {
		type: "link",
		title: null,
		url: "mailto:" + t + "@" + n,
		children: [{
			type: "text",
			value: t + "@" + n
		}]
	};
}
function xn(e) {
	let t = e.split(".");
	return !(t.length < 2 || t[t.length - 1] && (/_/.test(t[t.length - 1]) || !/[a-zA-Z\d]/.test(t[t.length - 1])) || t[t.length - 2] && (/_/.test(t[t.length - 2]) || !/[a-zA-Z\d]/.test(t[t.length - 2])));
}
function Sn(e) {
	let t = /[!"&'),.:;<>?\]}]+$/.exec(e);
	if (!t) return [e, void 0];
	e = e.slice(0, t.index);
	let n = t[0], r = n.indexOf(")"), i = tn(e, "("), a = tn(e, ")");
	for (; r !== -1 && i > a;) e += n.slice(0, r + 1), n = n.slice(r + 1), r = n.indexOf(")"), a++;
	return [e, n];
}
function Cn(e, t) {
	let n = e.input.charCodeAt(e.index - 1);
	return (e.index === 0 || b(n) || re(n)) && (!t || n !== 47);
}
// node_modules/.pnpm/mdast-util-gfm-footnote@2.1.0/node_modules/mdast-util-gfm-footnote/lib/index.js
Nn.peek = Mn;
function wn() {
	this.buffer();
}
function Tn(e) {
	this.enter({
		type: "footnoteReference",
		identifier: "",
		label: ""
	}, e);
}
function En() {
	this.buffer();
}
function Dn(e) {
	this.enter({
		type: "footnoteDefinition",
		identifier: "",
		label: "",
		children: []
	}, e);
}
function On(e) {
	let t = this.resume(), n = this.stack[this.stack.length - 1];
	n.type, n.identifier = E(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function kn(e) {
	this.exit(e);
}
function An(e) {
	let t = this.resume(), n = this.stack[this.stack.length - 1];
	n.type, n.identifier = E(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function jn(e) {
	this.exit(e);
}
function Mn() {
	return "[";
}
function Nn(e, t, n, r) {
	let i = n.createTracker(r), a = i.move("[^"), o = n.enter("footnoteReference"), s = n.enter("reference");
	return a += i.move(n.safe(n.associationId(e), {
		after: "]",
		before: a
	})), s(), o(), a += i.move("]"), a;
}
function Pn() {
	return {
		enter: {
			gfmFootnoteCallString: wn,
			gfmFootnoteCall: Tn,
			gfmFootnoteDefinitionLabelString: En,
			gfmFootnoteDefinition: Dn
		},
		exit: {
			gfmFootnoteCallString: On,
			gfmFootnoteCall: kn,
			gfmFootnoteDefinitionLabelString: An,
			gfmFootnoteDefinition: jn
		}
	};
}
function Fn(e) {
	let t = !1;
	return e && e.firstLineBlank && (t = !0), {
		handlers: {
			footnoteDefinition: n,
			footnoteReference: Nn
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
		})), c(), o += a.move("]:"), e.children && e.children.length > 0 && (a.shift(4), o += a.move((t ? "\n" : " ") + r.indentLines(r.containerFlow(e, a.current()), t ? Ln : In))), s(), o;
	}
}
function In(e, t, n) {
	return t === 0 ? e : Ln(e, t, n);
}
function Ln(e, t, n) {
	return (n ? "" : "    ") + e;
}
// node_modules/.pnpm/mdast-util-gfm-strikethrough@2.0.1/node_modules/mdast-util-gfm-strikethrough/lib/index.js
var Rn = [
	"autolink",
	"destinationLiteral",
	"destinationRaw",
	"reference",
	"titleQuote",
	"titleApostrophe"
];
Un.attention = Wn, Un.peek = Gn;
function zn() {
	return {
		canContainEols: ["delete"],
		enter: { strikethrough: Vn },
		exit: { strikethrough: Hn }
	};
}
function Bn() {
	return {
		handlers: { delete: Un },
		unsafe: [{
			character: "~",
			inConstruct: "phrasing",
			notInConstruct: Rn
		}]
	};
}
function Vn(e) {
	this.enter({
		type: "delete",
		children: [],
		position: void 0
	}, e);
}
function Hn(e) {
	this.exit(e);
}
function Un(e, t, n, r) {
	let i = n.createTracker(r), a = n.stack.includes("strikethrough") ? "~" : "~~", o = n.enter("strikethrough"), s = i.move(a);
	return s += n.containerPhrasing(e, {
		...i.current(),
		before: s,
		after: "~"
	}), s += i.move(a), o(), s;
}
function Wn() {
	return {
		construct: "strikethrough",
		markers: ["~"],
		sizes: [2, 1]
	};
}
function Gn() {
	return "~";
}
// node_modules/.pnpm/markdown-table@3.0.4/node_modules/markdown-table/index.js
function Kn(e) {
	return e.length;
}
function qn(e, t) {
	let n = t || {}, r = (n.align || []).concat(), i = n.stringLength || Kn, a = [], o = [], s = [], c = [], l = 0, u = -1;
	for (; ++u < e.length;) {
		let t = [], r = [], a = -1;
		for (e[u].length > l && (l = e[u].length); ++a < e[u].length;) {
			let o = Jn(e[u][a]);
			if (n.alignDelimiters !== !1) {
				let e = i(o);
				r[a] = e, (c[a] === void 0 || e > c[a]) && (c[a] = e);
			}
			t.push(o);
		}
		o[u] = t, s[u] = r;
	}
	let d = -1;
	if (typeof r == "object" && "length" in r) for (; ++d < l;) a[d] = Yn(r[d]);
	else {
		let e = Yn(r);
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
		let e = o[u], t = s[u];
		d = -1;
		let r = [];
		for (; ++d < l;) {
			let i = e[d] || "", o = "", s = "";
			if (n.alignDelimiters !== !1) {
				let e = c[d] - (t[d] || 0), n = a[d];
				n === 114 ? o = " ".repeat(e) : n === 99 ? e % 2 ? (o = " ".repeat(e / 2 + .5), s = " ".repeat(e / 2 - .5)) : (o = " ".repeat(e / 2), s = o) : s = " ".repeat(e);
			}
			n.delimiterStart !== !1 && !d && r.push("|"), n.padding === !1 || n.alignDelimiters === !1 && i === "" || n.delimiterStart === !1 && !d || r.push(" "), n.alignDelimiters !== !1 && r.push(o), r.push(i), n.alignDelimiters !== !1 && r.push(s), n.padding !== !1 && r.push(" "), (n.delimiterEnd !== !1 || d !== l - 1) && r.push("|");
		}
		m.push(n.delimiterEnd === !1 ? r.join("").replace(/ +$/, "") : r.join(""));
	}
	return m.join("\n");
}
function Jn(e) {
	return e == null ? "" : String(e);
}
function Yn(e) {
	let t = typeof e == "string" ? e.codePointAt(0) : 0;
	return t === 67 || t === 99 ? 99 : t === 76 || t === 108 ? 108 : t === 82 || t === 114 ? 114 : 0;
}
// node_modules/.pnpm/mdast-util-gfm-table@2.0.0/node_modules/mdast-util-gfm-table/lib/index.js
function Xn() {
	return {
		enter: {
			table: Zn,
			tableData: tr,
			tableHeader: tr,
			tableRow: $n
		},
		exit: {
			codeText: nr,
			table: Qn,
			tableData: er,
			tableHeader: er,
			tableRow: er
		}
	};
}
function Zn(e) {
	let t = e._align;
	this.enter({
		type: "table",
		align: t.map(function(e) {
			return e === "none" ? null : e;
		}),
		children: []
	}, e), this.data.inTable = !0;
}
function Qn(e) {
	this.exit(e), this.data.inTable = void 0;
}
function $n(e) {
	this.enter({
		type: "tableRow",
		children: []
	}, e);
}
function er(e) {
	this.exit(e);
}
function tr(e) {
	this.enter({
		type: "tableCell",
		children: []
	}, e);
}
function nr(e) {
	let t = this.resume();
	this.data.inTable && (t = t.replace(/\\([\\|])/g, rr));
	let n = this.stack[this.stack.length - 1];
	n.type, n.value = t, this.exit(e);
}
function rr(e, t) {
	return t === "|" ? t : e;
}
function ir(e) {
	let n = e || {}, r = n.tableCellPadding, i = n.tablePipeAlign, a = n.stringLength, o = r ? " " : "|";
	return {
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
		],
		handlers: {
			inlineCode: p,
			table: s,
			tableCell: l,
			tableRow: c
		}
	};
	function s(e, t, n, r) {
		return u(d(e, n, r), e.align);
	}
	function c(e, t, n, r) {
		let i = u([f(e, n, r)]);
		return i.slice(0, i.indexOf("\n"));
	}
	function l(e, t, n, r) {
		let i = n.enter("tableCell"), a = n.enter("phrasing"), s = n.containerPhrasing(e, {
			...r,
			before: o,
			after: o
		});
		return a(), i(), s;
	}
	function u(e, t) {
		return qn(e, {
			align: t,
			alignDelimiters: i,
			padding: r,
			stringLength: a
		});
	}
	function d(e, t, n) {
		let r = e.children, i = -1, a = [], o = t.enter("table");
		for (; ++i < r.length;) a[i] = f(r[i], t, n);
		return o(), a;
	}
	function f(e, t, n) {
		let r = e.children, i = -1, a = [], o = t.enter("tableRow");
		for (; ++i < r.length;) a[i] = l(r[i], e, t, n);
		return o(), a;
	}
	function p(e, n, r) {
		let i = t.inlineCode(e, n, r);
		return r.stack.includes("tableCell") && (i = i.replace(/\|/g, "\\$&")), i;
	}
}
// node_modules/.pnpm/mdast-util-gfm-task-list-item@2.0.0/node_modules/mdast-util-gfm-task-list-item/lib/index.js
function ar() {
	return { exit: {
		taskListCheckValueChecked: sr,
		taskListCheckValueUnchecked: sr,
		paragraph: cr
	} };
}
function or() {
	return {
		unsafe: [{
			atBreak: !0,
			character: "-",
			after: "[:|-]"
		}],
		handlers: { listItem: lr }
	};
}
function sr(e) {
	let t = this.stack[this.stack.length - 2];
	t.type, t.checked = e.type === "taskListCheckValueChecked";
}
function cr(e) {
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
			a === e && (n.value = n.value.slice(1), n.value.length === 0 ? e.children.shift() : e.position && n.position && typeof n.position.start.offset == "number" && (n.position.start.column++, n.position.start.offset++, e.position.start = Object.assign({}, n.position.start)));
		}
	}
	this.exit(e);
}
function lr(e, n, r, i) {
	let a = e.children[0], o = typeof e.checked == "boolean" && a && a.type === "paragraph", s = "[" + (e.checked ? "x" : " ") + "] ", c = r.createTracker(i);
	o && c.move(s);
	let l = t.listItem(e, n, r, {
		...i,
		...c.current()
	});
	return o && (l = l.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/, u)), l;
	function u(e) {
		return e + s;
	}
}
// node_modules/.pnpm/mdast-util-gfm@3.1.0/node_modules/mdast-util-gfm/lib/index.js
function ur() {
	return [
		un(),
		Pn(),
		zn(),
		Xn(),
		ar()
	];
}
function dr(e) {
	return { extensions: [
		dn(),
		Fn(e),
		Bn(),
		ir(e),
		or()
	] };
}
// node_modules/.pnpm/micromark-extension-gfm-autolink-literal@2.1.0/node_modules/micromark-extension-gfm-autolink-literal/lib/syntax.js
var fr = {
	tokenize: Cr,
	partial: !0
}, pr = {
	tokenize: wr,
	partial: !0
}, mr = {
	tokenize: Tr,
	partial: !0
}, hr = {
	tokenize: Er,
	partial: !0
}, gr = {
	tokenize: Dr,
	partial: !0
}, _r = {
	name: "wwwAutolink",
	tokenize: xr,
	previous: Or
}, vr = {
	name: "protocolAutolink",
	tokenize: Sr,
	previous: kr
}, M = {
	name: "emailAutolink",
	tokenize: br,
	previous: Ar
}, N = {};
function yr() {
	return { text: N };
}
for (var P = 48; P < 123;) N[P] = M, P++, P === 58 ? P = 65 : P === 91 && (P = 97);
N[43] = M, N[45] = M, N[46] = M, N[95] = M, N[72] = [M, vr], N[104] = [M, vr], N[87] = [M, _r], N[119] = [M, _r];
function br(t, n, r) {
	let i = this, a, o;
	return s;
	function s(e) {
		return !jr(e) || !Ar.call(i, i.previous) || Mr(i.events) ? r(e) : (t.enter("literalAutolink"), t.enter("literalAutolinkEmail"), c(e));
	}
	function c(e) {
		return jr(e) ? (t.consume(e), c) : e === 64 ? (t.consume(e), l) : r(e);
	}
	function l(n) {
		return n === 46 ? t.check(gr, f, d)(n) : n === 45 || n === 95 || e(n) ? (o = !0, t.consume(n), l) : f(n);
	}
	function d(e) {
		return t.consume(e), a = !0, l;
	}
	function f(e) {
		return o && a && u(i.previous) ? (t.exit("literalAutolinkEmail"), t.exit("literalAutolink"), n(e)) : r(e);
	}
}
function xr(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return t !== 87 && t !== 119 || !Or.call(r, r.previous) || Mr(r.events) ? n(t) : (e.enter("literalAutolink"), e.enter("literalAutolinkWww"), e.check(fr, e.attempt(pr, e.attempt(mr, a), n), n)(t));
	}
	function a(n) {
		return e.exit("literalAutolinkWww"), e.exit("literalAutolink"), t(n);
	}
}
function Sr(e, t, n) {
	let r = this, i = "", a = !1;
	return o;
	function o(t) {
		return (t === 72 || t === 104) && kr.call(r, r.previous) && !Mr(r.events) ? (e.enter("literalAutolink"), e.enter("literalAutolinkHttp"), i += String.fromCodePoint(t), e.consume(t), s) : n(t);
	}
	function s(t) {
		if (u(t) && i.length < 5) return i += String.fromCodePoint(t), e.consume(t), s;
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
		return t === null || S(t) || T(t) || b(t) || re(t) ? n(t) : e.attempt(pr, e.attempt(mr, d), n)(t);
	}
	function d(n) {
		return e.exit("literalAutolinkHttp"), e.exit("literalAutolink"), t(n);
	}
}
function Cr(e, t, n) {
	let r = 0;
	return i;
	function i(t) {
		return (t === 87 || t === 119) && r < 3 ? (r++, e.consume(t), i) : t === 46 && r === 3 ? (e.consume(t), a) : n(t);
	}
	function a(e) {
		return e === null ? n(e) : t(e);
	}
}
function wr(e, t, n) {
	let r, i, a;
	return o;
	function o(t) {
		return t === 46 || t === 95 ? e.check(hr, c, s)(t) : t === null || T(t) || b(t) || t !== 45 && re(t) ? c(t) : (a = !0, e.consume(t), o);
	}
	function s(t) {
		return t === 95 ? r = !0 : (i = r, r = void 0), e.consume(t), o;
	}
	function c(e) {
		return i || r || !a ? n(e) : t(e);
	}
}
function Tr(e, t) {
	let n = 0, r = 0;
	return i;
	function i(o) {
		return o === 40 ? (n++, e.consume(o), i) : o === 41 && r < n ? a(o) : o === 33 || o === 34 || o === 38 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 60 || o === 63 || o === 93 || o === 95 || o === 126 ? e.check(hr, t, a)(o) : o === null || T(o) || b(o) ? t(o) : (e.consume(o), i);
	}
	function a(t) {
		return t === 41 && r++, e.consume(t), i;
	}
}
function Er(e, t, n) {
	return r;
	function r(o) {
		return o === 33 || o === 34 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 63 || o === 95 || o === 126 ? (e.consume(o), r) : o === 38 ? (e.consume(o), a) : o === 93 ? (e.consume(o), i) : o === 60 || o === null || T(o) || b(o) ? t(o) : n(o);
	}
	function i(e) {
		return e === null || e === 40 || e === 91 || T(e) || b(e) ? t(e) : r(e);
	}
	function a(e) {
		return u(e) ? o(e) : n(e);
	}
	function o(t) {
		return t === 59 ? (e.consume(t), r) : u(t) ? (e.consume(t), o) : n(t);
	}
}
function Dr(t, n, r) {
	return i;
	function i(e) {
		return t.consume(e), a;
	}
	function a(t) {
		return e(t) ? r(t) : n(t);
	}
}
function Or(e) {
	return e === null || e === 40 || e === 42 || e === 95 || e === 91 || e === 93 || e === 126 || T(e);
}
function kr(e) {
	return !u(e);
}
function Ar(e) {
	return !(e === 47 || jr(e));
}
function jr(t) {
	return t === 43 || t === 45 || t === 46 || t === 95 || e(t);
}
function Mr(e) {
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
var Nr = {
	tokenize: Vr,
	partial: !0
};
function Pr() {
	return {
		document: { 91: {
			name: "gfmFootnoteDefinition",
			tokenize: Rr,
			continuation: { tokenize: zr },
			exit: Br
		} },
		text: {
			91: {
				name: "gfmFootnoteCall",
				tokenize: Lr
			},
			93: {
				name: "gfmPotentialFootnoteCall",
				add: "after",
				tokenize: Fr,
				resolveTo: Ir
			}
		}
	};
}
function Fr(e, t, n) {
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
		let s = E(r.sliceSerialize({
			start: o.end,
			end: r.now()
		}));
		return s.codePointAt(0) !== 94 || !a.includes(s.slice(1)) ? n(i) : (e.enter("gfmFootnoteCallLabelMarker"), e.consume(i), e.exit("gfmFootnoteCallLabelMarker"), t(i));
	}
}
function Ir(e, t) {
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
function Lr(e, t, n) {
	let r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), a = 0, o;
	return s;
	function s(t) {
		return e.enter("gfmFootnoteCall"), e.enter("gfmFootnoteCallLabelMarker"), e.consume(t), e.exit("gfmFootnoteCallLabelMarker"), c;
	}
	function c(t) {
		return t === 94 ? (e.enter("gfmFootnoteCallMarker"), e.consume(t), e.exit("gfmFootnoteCallMarker"), e.enter("gfmFootnoteCallString"), e.enter("chunkString").contentType = "string", l) : n(t);
	}
	function l(s) {
		if (a > 999 || s === 93 && !o || s === null || s === 91 || T(s)) return n(s);
		if (s === 93) {
			e.exit("chunkString");
			let a = e.exit("gfmFootnoteCallString");
			return i.includes(E(r.sliceSerialize(a))) ? (e.enter("gfmFootnoteCallLabelMarker"), e.consume(s), e.exit("gfmFootnoteCallLabelMarker"), e.exit("gfmFootnoteCall"), t) : n(s);
		}
		return T(s) || (o = !0), a++, e.consume(s), s === 92 ? u : l;
	}
	function u(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), a++, l) : l(t);
	}
}
function Rr(e, t, n) {
	let r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), a, o = 0, s;
	return c;
	function c(t) {
		return e.enter("gfmFootnoteDefinition")._container = !0, e.enter("gfmFootnoteDefinitionLabel"), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionLabelMarker"), l;
	}
	function l(t) {
		return t === 94 ? (e.enter("gfmFootnoteDefinitionMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionMarker"), e.enter("gfmFootnoteDefinitionLabelString"), e.enter("chunkString").contentType = "string", u) : n(t);
	}
	function u(t) {
		if (o > 999 || t === 93 && !s || t === null || t === 91 || T(t)) return n(t);
		if (t === 93) {
			e.exit("chunkString");
			let n = e.exit("gfmFootnoteDefinitionLabelString");
			return a = E(r.sliceSerialize(n)), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionLabelMarker"), e.exit("gfmFootnoteDefinitionLabel"), f;
		}
		return T(t) || (s = !0), o++, e.consume(t), t === 92 ? d : u;
	}
	function d(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), o++, u) : u(t);
	}
	function f(t) {
		return t === 58 ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), i.includes(a) || i.push(a), v(e, p, "gfmFootnoteDefinitionWhitespace")) : n(t);
	}
	function p(e) {
		return t(e);
	}
}
function zr(e, t, n) {
	return e.check(a, t, e.attempt(Nr, t, n));
}
function Br(e) {
	e.exit("gfmFootnoteDefinition");
}
function Vr(e, t, n) {
	let r = this;
	return v(e, i, "gfmFootnoteDefinitionIndent", 5);
	function i(e) {
		let i = r.events[r.events.length - 1];
		return i && i[1].type === "gfmFootnoteDefinitionIndent" && i[2].sliceSerialize(i[1], !0).length === 4 ? t(e) : n(e);
	}
}
// node_modules/.pnpm/micromark-extension-gfm-strikethrough@2.1.0/node_modules/micromark-extension-gfm-strikethrough/lib/syntax.js
function Hr(e) {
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
				s && x(o, o.length, 0, _(s, e.slice(r + 1, n), t)), x(o, o.length, 0, [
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
				]), x(e, r - 1, n - r + 3, o), n = r + o.length - 2;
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
var Ur = class {
	constructor() {
		this.map = [], this.index = /* @__PURE__ */ new Map();
	}
	add(e, t, n) {
		Wr(this, e, t, n);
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
function Wr(e, t, n, r) {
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
function Gr(e, t) {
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
function Kr() {
	return { flow: { null: {
		name: "table",
		tokenize: qr,
		resolveAll: Jr
	} } };
}
function qr(e, t, n) {
	let r = this, i = 0, a = 0, o;
	return s;
	function s(e) {
		let t = r.events.length - 1;
		for (; t > -1;) {
			let { type: e } = r.events[t][1];
			if (e === "lineEnding" || e === "linePrefix") t--;
			else break;
		}
		let i = t > -1 ? r.events[t][1].type : null, a = i === "tableHead" || i === "tableRow" ? ee : c;
		return a === ee && r.parser.lazy[r.now().line] ? n(e) : a(e);
	}
	function c(t) {
		return e.enter("tableHead"), e.enter("tableRow"), l(t);
	}
	function l(e) {
		return e === 124 || (o = !0, a += 1), u(e);
	}
	function u(t) {
		return t === null ? n(t) : le(t) ? a > 1 ? (a = 0, r.interrupt = !0, e.exit("tableRow"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), p) : n(t) : D(t) ? v(e, u, "whitespace")(t) : (a += 1, o && (o = !1, i += 1), t === 124 ? (e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), o = !0, u) : (e.enter("data"), d(t)));
	}
	function d(t) {
		return t === null || t === 124 || T(t) ? (e.exit("data"), u(t)) : (e.consume(t), t === 92 ? f : d);
	}
	function f(t) {
		return t === 92 || t === 124 ? (e.consume(t), d) : d(t);
	}
	function p(t) {
		return r.interrupt = !1, r.parser.lazy[r.now().line] ? n(t) : (e.enter("tableDelimiterRow"), o = !1, D(t) ? v(e, m, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : m(t));
	}
	function m(t) {
		return t === 45 || t === 58 ? g(t) : t === 124 ? (o = !0, e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), h) : S(t);
	}
	function h(t) {
		return D(t) ? v(e, g, "whitespace")(t) : g(t);
	}
	function g(t) {
		return t === 58 ? (a += 1, o = !0, e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), _) : t === 45 ? (a += 1, _(t)) : t === null || le(t) ? x(t) : S(t);
	}
	function _(t) {
		return t === 45 ? (e.enter("tableDelimiterFiller"), y(t)) : S(t);
	}
	function y(t) {
		return t === 45 ? (e.consume(t), y) : t === 58 ? (o = !0, e.exit("tableDelimiterFiller"), e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), b) : (e.exit("tableDelimiterFiller"), b(t));
	}
	function b(t) {
		return D(t) ? v(e, x, "whitespace")(t) : x(t);
	}
	function x(n) {
		return n === 124 ? m(n) : n === null || le(n) ? !o || i !== a ? S(n) : (e.exit("tableDelimiterRow"), e.exit("tableHead"), t(n)) : S(n);
	}
	function S(e) {
		return n(e);
	}
	function ee(t) {
		return e.enter("tableRow"), C(t);
	}
	function C(n) {
		return n === 124 ? (e.enter("tableCellDivider"), e.consume(n), e.exit("tableCellDivider"), C) : n === null || le(n) ? (e.exit("tableRow"), t(n)) : D(n) ? v(e, C, "whitespace")(n) : (e.enter("data"), w(n));
	}
	function w(t) {
		return t === null || t === 124 || T(t) ? (e.exit("data"), C(t)) : (e.consume(t), t === 92 ? te : w);
	}
	function te(t) {
		return t === 92 || t === 124 ? (e.consume(t), w) : w(t);
	}
}
function Jr(e, t) {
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
	], s = !1, c = 0, l, u, d, f = new Ur();
	for (; ++n < e.length;) {
		let p = e[n], m = p[1];
		p[0] === "enter" ? m.type === "tableHead" ? (s = !1, c !== 0 && (Xr(f, t, c, l, u), u = void 0, c = 0), l = {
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
		]])), i = m.type === "tableDelimiterRow" ? 2 : u ? 3 : 1) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") ? (r = !1, o[2] === 0 && (a[1] !== 0 && (o[0] = o[1], d = Yr(f, t, a, i, void 0, d), a = [
			0,
			0,
			0,
			0
		]), o[2] = n)) : m.type === "tableCellDivider" && (r ? r = !1 : (a[1] !== 0 && (o[0] = o[1], d = Yr(f, t, a, i, void 0, d)), a = o, o = [
			a[1],
			n,
			0,
			0
		])) : m.type === "tableHead" ? (s = !0, c = n) : m.type === "tableRow" || m.type === "tableDelimiterRow" ? (c = n, a[1] === 0 ? o[1] !== 0 && (d = Yr(f, t, o, i, n, d)) : (o[0] = o[1], d = Yr(f, t, a, i, n, d)), i = 0) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") && (o[3] = n);
	}
	for (c !== 0 && Xr(f, t, c, l, u), f.consume(t.events), n = -1; ++n < t.events.length;) {
		let e = t.events[n];
		e[0] === "enter" && e[1].type === "table" && (e[1]._align = Gr(t.events, n));
	}
	return e;
}
function Yr(e, t, n, r, i, a) {
	let o = r === 1 ? "tableHeader" : r === 2 ? "tableDelimiter" : "tableData";
	n[0] !== 0 && (a.end = Object.assign({}, F(t.events, n[0])), e.add(n[0], 0, [[
		"exit",
		a,
		t
	]]));
	let s = F(t.events, n[1]);
	if (a = {
		type: o,
		start: Object.assign({}, s),
		end: Object.assign({}, s)
	}, e.add(n[1], 0, [[
		"enter",
		a,
		t
	]]), n[2] !== 0) {
		let i = F(t.events, n[2]), a = F(t.events, n[3]), o = {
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
	return i !== void 0 && (a.end = Object.assign({}, F(t.events, i)), e.add(i, 0, [[
		"exit",
		a,
		t
	]]), a = void 0), a;
}
function Xr(e, t, n, r, i) {
	let a = [], o = F(t.events, n);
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
function F(e, t) {
	let n = e[t], r = n[0] === "enter" ? "start" : "end";
	return n[1][r];
}
// node_modules/.pnpm/micromark-extension-gfm-task-list-item@2.1.0/node_modules/micromark-extension-gfm-task-list-item/lib/syntax.js
var Zr = {
	name: "tasklistCheck",
	tokenize: $r
};
function Qr() {
	return { text: { 91: Zr } };
}
function $r(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return r.previous !== null || !r._gfmTasklistFirstContentOfListItem ? n(t) : (e.enter("taskListCheck"), e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), a);
	}
	function a(t) {
		return T(t) ? (e.enter("taskListCheckValueUnchecked"), e.consume(t), e.exit("taskListCheckValueUnchecked"), o) : t === 88 || t === 120 ? (e.enter("taskListCheckValueChecked"), e.consume(t), e.exit("taskListCheckValueChecked"), o) : n(t);
	}
	function o(t) {
		return t === 93 ? (e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), e.exit("taskListCheck"), s) : n(t);
	}
	function s(r) {
		return le(r) ? t(r) : D(r) ? e.check({ tokenize: ei }, t, n)(r) : n(r);
	}
}
function ei(e, t, n) {
	return v(e, r, "whitespace");
	function r(e) {
		return e === null ? n(e) : t(e);
	}
}
// node_modules/.pnpm/micromark-extension-gfm@3.0.0/node_modules/micromark-extension-gfm/index.js
function ti(e) {
	return ce([
		yr(),
		Pr(),
		Hr(e),
		Kr(),
		Qr()
	]);
}
// node_modules/.pnpm/remark-gfm@4.0.1/node_modules/remark-gfm/lib/index.js
var ni = {};
function ri(e) {
	let t = this, n = e || ni, r = t.data(), i = r.micromarkExtensions ||= [], a = r.fromMarkdownExtensions ||= [], o = r.toMarkdownExtensions ||= [];
	i.push(ti(n)), a.push(ur()), o.push(dr(n));
}
// node_modules/.pnpm/@milkdown+preset-gfm@7.25.0_@types+mdast@4.0.4_micromark-util-types@2.0.3_micromark@4.0.3/node_modules/@milkdown/preset-gfm/lib/index.js
function I(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/preset-gfm",
		...t
	} }), e;
}
var ii = /* @__PURE__ */ (() => {
	let e = me("strike_through");
	return I(e, {
		displayName: "Attr<strikethrough>",
		group: "Strikethrough"
	}), e;
})(), ai = /* @__PURE__ */ (() => {
	let e = fe("strike_through", (e) => ({
		parseDOM: [{ tag: "del" }, {
			style: "text-decoration",
			getAttrs: (e) => e === "line-through"
		}],
		toDOM: (t) => ["del", e.get(ii.key)(t)],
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
	return I(e.mark, {
		displayName: "MarkSchema<strikethrough>",
		group: "Strikethrough"
	}), I(e.ctx, {
		displayName: "MarkSchemaCtx<strikethrough>",
		group: "Strikethrough"
	}), e;
})(), oi = /* @__PURE__ */ (() => {
	let e = k("ToggleStrikeThrough", (e) => () => ue(ai.type(e)));
	return I(e, {
		displayName: "Command<ToggleStrikethrough>",
		group: "Strikethrough"
	}), e;
})(), si = /* @__PURE__ */ (() => {
	let e = ye((e) => ee(/(?<![\w:/])(~{1,2})(.+?)\1(?!\w|\/)$/, ai.type(e)));
	return I(e, {
		displayName: "InputRule<strikethrough>",
		group: "Strikethrough"
	}), e;
})(), ci = /* @__PURE__ */ (() => {
	let e = ve("strikeThroughKeymap", { ToggleStrikethrough: {
		shortcuts: "Mod-Alt-x",
		command: (e) => {
			let t = e.get(ie);
			return () => t.call(oi.key);
		}
	} });
	return I(e.ctx, {
		displayName: "KeymapCtx<strikethrough>",
		group: "Strikethrough"
	}), I(e.shortcuts, {
		displayName: "Keymap<strikethrough>",
		group: "Strikethrough"
	}), e;
})();
function li(e, t) {
	let n = t.content.firstChild;
	if (t.childCount !== 1 || n?.type.name !== "paragraph") {
		e.next(t.content);
		return;
	}
	let r = n.lastChild, i = r?.type.name === "hardbreak" ? n.content.cut(0, n.content.size - r.nodeSize) : n.content;
	e.next(i);
}
var ui = nt({
	tableGroup: "block",
	cellContent: "paragraph",
	cellAttributes: { alignment: {
		default: "left",
		getFromDOM: (e) => e.style.textAlign || "left",
		setDOMAttr: (e, t) => {
			e && (t.style = `text-align: ${e}`);
		}
	} }
}), L = /* @__PURE__ */ (() => {
	let e = O("table", () => ({
		...ui.table,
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
	return I(e.node, {
		displayName: "NodeSchema<table>",
		group: "Table"
	}), I(e.ctx, {
		displayName: "NodeSchemaCtx<table>",
		group: "Table"
	}), e;
})(), di = /* @__PURE__ */ (() => {
	let e = O("table_header_row", () => ({
		...ui.table_row,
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
	return I(e.node, {
		displayName: "NodeSchema<tableHeaderRow>",
		group: "Table"
	}), I(e.ctx, {
		displayName: "NodeSchemaCtx<tableHeaderRow>",
		group: "Table"
	}), e;
})(), fi = /* @__PURE__ */ (() => {
	let e = O("table_row", () => ({
		...ui.table_row,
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
	return I(e.node, {
		displayName: "NodeSchema<tableRow>",
		group: "Table"
	}), I(e.ctx, {
		displayName: "NodeSchemaCtx<tableRow>",
		group: "Table"
	}), e;
})(), pi = /* @__PURE__ */ (() => {
	let e = O("table_cell", () => ({
		...ui.table_cell,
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
				e.openNode("tableCell"), li(e, t), e.closeNode();
			}
		}
	}));
	return I(e.node, {
		displayName: "NodeSchema<tableCell>",
		group: "Table"
	}), I(e.ctx, {
		displayName: "NodeSchemaCtx<tableCell>",
		group: "Table"
	}), e;
})(), mi = /* @__PURE__ */ (() => {
	let e = O("table_header", () => ({
		...ui.table_header,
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
				e.openNode("tableCell"), li(e, t), e.closeNode();
			}
		}
	}));
	return I(e.node, {
		displayName: "NodeSchema<tableHeader>",
		group: "Table"
	}), I(e.ctx, {
		displayName: "NodeSchemaCtx<tableHeader>",
		group: "Table"
	}), e;
})();
function hi(e, t = 3, n = 3) {
	let r = Array(n).fill(0).map(() => pi.type(e).createAndFill()), i = Array(n).fill(0).map(() => mi.type(e).createAndFill()), a = Array(t).fill(0).map((t, n) => n === 0 ? di.type(e).create(null, i) : fi.type(e).create(null, r));
	return L.type(e).create(null, a);
}
function gi(e) {
	return (t, n) => (r) => {
		n ??= r.selection.from;
		let i = r.doc.resolve(n), a = oe((e) => e.type.name === "table")(i), o = a ? {
			node: a.node,
			from: a.start
		} : void 0, s = e === "row";
		if (o) {
			let e = Xe.get(o.node);
			if (t >= 0 && t < (s ? e.height : e.width)) {
				let n = e.positionAt(s ? t : e.height - 1, s ? e.width - 1 : t, o.node), i = r.doc.resolve(o.from + n), a = s ? et.rowSelection : et.colSelection, c = e.positionAt(s ? t : 0, s ? 0 : t, o.node), l = r.doc.resolve(o.from + c);
				return p(r.setSelection(a(i, l)));
			}
		}
		return r;
	};
}
var _i = gi("row"), vi = gi("col");
function yi(e, t, { map: n, tableStart: r, table: i }, a) {
	let o = Array(a).fill(0).reduce((e, t, n) => e + i.child(n).nodeSize, r), s = Array(n.width).fill(0).map((t, r) => {
		let a = i.nodeAt(n.map[r]);
		return pi.type(e).createAndFill({ alignment: a?.attrs.alignment });
	});
	return t.insert(o, fi.type(e).create(null, s)), t;
}
function bi(e) {
	let t = tt(e.$from);
	if (!t) return;
	let n = Xe.get(t.node);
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
function xi(e) {
	let t = bi(e.selection);
	if (t && t[0]) {
		let n = e.doc.resolve(t[0].pos), r = t[t.length - 1];
		if (r) {
			let t = e.doc.resolve(r.pos);
			return p(e.setSelection(new et(t, n)));
		}
	}
	return e;
}
var Si = /* @__PURE__ */ (() => {
	let e = k("GoToPrevTableCell", () => () => Ue(-1));
	return I(e, {
		displayName: "Command<goToPrevTableCellCommand>",
		group: "Table"
	}), e;
})(), Ci = /* @__PURE__ */ (() => {
	let e = k("GoToNextTableCell", () => () => Ue(1));
	return I(e, {
		displayName: "Command<goToNextTableCellCommand>",
		group: "Table"
	}), e;
})(), wi = /* @__PURE__ */ (() => {
	let e = k("ExitTable", (e) => () => (t, n) => {
		if (!We(t)) return !1;
		let { $head: r } = t.selection, a = i(r, L.type(e));
		if (!a) return !1;
		let { to: o } = a, s = t.tr.replaceWith(o, o, Ie.type(e).createAndFill());
		return s.setSelection(y.near(s.doc.resolve(o), 1)).scrollIntoView(), n?.(s), !0;
	});
	return I(e, {
		displayName: "Command<breakTableCommand>",
		group: "Table"
	}), e;
})(), Ti = /* @__PURE__ */ (() => {
	let e = k("InsertTable", (e) => ({ row: t, col: n } = {}) => (r, i) => {
		let { selection: a, tr: o } = r, { from: s } = a, c = hi(e, t, n), l = o.replaceSelectionWith(c), u = y.findFrom(l.doc.resolve(s), 1, !0);
		return u && l.setSelection(u), i?.(l), !0;
	});
	return I(e, {
		displayName: "Command<insertTableCommand>",
		group: "Table"
	}), e;
})(), Ei = /* @__PURE__ */ (() => {
	let e = k("MoveRow", () => ({ from: e, to: t, pos: n } = {}) => Ye({
		from: e ?? 0,
		to: t ?? 0,
		pos: n
	}));
	return I(e, {
		displayName: "Command<moveRowCommand>",
		group: "Table"
	}), e;
})(), Di = /* @__PURE__ */ (() => {
	let e = k("MoveCol", () => ({ from: e, to: t, pos: n } = {}) => Ze({
		from: e ?? 0,
		to: t ?? 0,
		pos: n
	}));
	return I(e, {
		displayName: "Command<moveColCommand>",
		group: "Table"
	}), e;
})(), Oi = /* @__PURE__ */ (() => {
	let e = k("SelectRow", () => (e = { index: 0 }) => (t, n) => {
		let { tr: r } = t;
		return !!n?.(_i(e.index, e.pos)(r));
	});
	return I(e, {
		displayName: "Command<selectRowCommand>",
		group: "Table"
	}), e;
})(), ki = /* @__PURE__ */ (() => {
	let e = k("SelectCol", () => (e = { index: 0 }) => (t, n) => {
		let { tr: r } = t;
		return !!n?.(vi(e.index, e.pos)(r));
	});
	return I(e, {
		displayName: "Command<selectColCommand>",
		group: "Table"
	}), e;
})(), Ai = /* @__PURE__ */ (() => {
	let e = k("SelectTable", () => () => (e, t) => {
		let { tr: n } = e;
		return !!t?.(xi(n));
	});
	return I(e, {
		displayName: "Command<selectTableCommand>",
		group: "Table"
	}), e;
})(), ji = /* @__PURE__ */ (() => {
	let e = k("DeleteSelectedCells", () => () => (e, t) => {
		let { selection: n } = e;
		if (!(n instanceof et)) return !1;
		let r = n.isRowSelection(), i = n.isColSelection();
		return r && i ? Je(e, t) : i ? $e(e, t) : He(e, t);
	});
	return I(e, {
		displayName: "Command<deleteSelectedCellsCommand>",
		group: "Table"
	}), e;
})(), Mi = /* @__PURE__ */ (() => {
	let e = k("AddColBefore", () => () => qe);
	return I(e, {
		displayName: "Command<addColBeforeCommand>",
		group: "Table"
	}), e;
})(), Ni = /* @__PURE__ */ (() => {
	let e = k("AddColAfter", () => () => Qe);
	return I(e, {
		displayName: "Command<addColAfterCommand>",
		group: "Table"
	}), e;
})(), Pi = /* @__PURE__ */ (() => {
	let e = k("AddRowBefore", (e) => () => (t, n) => {
		if (!We(t)) return !1;
		if (n) {
			let r = Ke(t);
			n(yi(e, t.tr, r, r.top));
		}
		return !0;
	});
	return I(e, {
		displayName: "Command<addRowBeforeCommand>",
		group: "Table"
	}), e;
})(), Fi = /* @__PURE__ */ (() => {
	let e = k("AddRowAfter", (e) => () => (t, n) => {
		if (!We(t)) return !1;
		if (n) {
			let r = Ke(t);
			n(yi(e, t.tr, r, r.bottom));
		}
		return !0;
	});
	return I(e, {
		displayName: "Command<addRowAfterCommand>",
		group: "Table"
	}), e;
})(), Ii = /* @__PURE__ */ (() => {
	let e = k("SetAlign", () => (e = "left") => Ge("alignment", e));
	return I(e, {
		displayName: "Command<setAlignCommand>",
		group: "Table"
	}), e;
})(), Li = /* @__PURE__ */ (() => {
	let e = ye((e) => new se(/^\|(?<col>\d+)[xX](?<row>\d+)\|\s$/, (t, n, r, i) => {
		let a = t.doc.resolve(r);
		if (!a.node(-1).canReplaceWith(a.index(-1), a.indexAfter(-1), L.type(e))) return null;
		let o = hi(e, Math.max(Number(n.groups?.row ?? 0), 2), Number(n.groups?.col)), s = t.tr.replaceRangeWith(r, i, o);
		return s.setSelection(de.create(s.doc, r + 3)).scrollIntoView();
	}));
	return I(e, {
		displayName: "InputRule<insertTableInputRule>",
		group: "Table"
	}), e;
})(), Ri = /* @__PURE__ */ (() => {
	let e = he((e) => ({ run: (t, n, r) => {
		if (r) return t;
		function i(t) {
			let n = t.childCount, r = t.lastChild?.childCount ?? 0;
			if (n === 0 || r === 0) return Ie.type(e).create();
			let i = t.firstChild;
			if (!(r > 0 && i && i.childCount === 0)) return t;
			if (n >= 3) {
				let r = t.child(1), a = [];
				for (let t = 0; t < r.childCount; t++) {
					let n = r.child(t);
					a.push(mi.type(e).create(n.attrs, n.content, n.marks));
				}
				let o = i.type.create(i.attrs, a), s = [];
				for (let e = 2; e < n; e++) s.push(t.child(e));
				return t.type.create(t.attrs, [o, ...s]);
			}
			let a = Array(r).fill(0).map(() => mi.type(e).createAndFill()), o = new f(c.from(a), 0, 0), s = i.replace(0, 0, o);
			return t.replace(0, i.nodeSize, new f(c.from(s), 0, 0));
		}
		function a(t) {
			let n = fi.type(e), r = [], a = [], o = !1;
			function s() {
				if (a.length === 0) return;
				let t = di.type(e).createAndFill(), n = L.type(e).create(null, [t, ...a]);
				r.push(i(n)), a = [];
			}
			return t.forEach((e) => {
				e.type === n ? (o = !0, a.push(e)) : (s(), r.push(e));
			}), s(), o ? c.from(r) : t;
		}
		function o(t) {
			let n = a(t), r = n !== t, s = [];
			return n.forEach((t) => {
				if (t.type === L.type(e)) {
					let e = i(t);
					e !== t && (r = !0), s.push(e);
				} else if (t.childCount > 0) {
					let e = o(t.content);
					e === t.content ? s.push(t) : (r = !0, s.push(t.copy(e)));
				} else s.push(t);
			}), r ? c.from(s) : t;
		}
		function s(t) {
			let n = [], r = [];
			t.forEach((e) => r.push(e));
			for (let t = 0; t < r.length; t++) {
				let i = r[t], a = r[t + 1];
				i.type === Ie.type(e) && i.content.size === 0 && a && a.type === L.type(e) || n.push(i);
			}
			return n.length < r.length ? c.from(n) : t;
		}
		let l = o(t.content);
		return l = s(l), new f(c.from(l), t.openStart, t.openEnd);
	} }));
	return I(e, {
		displayName: "PasteRule<table>",
		group: "Table"
	}), e;
})(), zi = /* @__PURE__ */ (() => {
	let e = ve("tableKeymap", {
		NextCell: {
			priority: 100,
			shortcuts: ["Mod-]", "Tab"],
			command: (e) => {
				let t = e.get(ie);
				return () => t.call(Ci.key);
			}
		},
		PrevCell: {
			shortcuts: ["Mod-[", "Shift-Tab"],
			command: (e) => {
				let t = e.get(ie);
				return () => t.call(Si.key);
			}
		},
		ExitTable: {
			shortcuts: ["Mod-Enter", "Enter"],
			command: (e) => {
				let t = e.get(ie);
				return () => t.call(wi.key);
			}
		}
	});
	return I(e.ctx, {
		displayName: "KeymapCtx<table>",
		group: "Table"
	}), I(e.shortcuts, {
		displayName: "Keymap<table>",
		group: "Table"
	}), e;
})(), Bi = "footnote_definition", Vi = "footnoteDefinition", Hi = /* @__PURE__ */ (() => {
	let e = O("footnote_definition", () => ({
		group: "block",
		content: "block+",
		defining: !0,
		attrs: { label: {
			default: "",
			validate: "string"
		} },
		parseDOM: [{
			tag: `dl[data-type="${Bi}"]`,
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw te(e);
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
					"data-type": Bi
				},
				["dt", t],
				["dd", 0]
			];
		},
		parseMarkdown: {
			match: ({ type: e }) => e === Vi,
			runner: (e, t, n) => {
				e.openNode(n, { label: t.label }).next(t.children).closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === Bi,
			runner: (e, t) => {
				e.openNode(Vi, void 0, {
					label: t.attrs.label,
					identifier: t.attrs.label
				}).next(t.content).closeNode();
			}
		}
	}));
	return I(e.ctx, {
		displayName: "NodeSchemaCtx<footnodeDef>",
		group: "Footnote"
	}), I(e.node, {
		displayName: "NodeSchema<footnodeDef>",
		group: "Footnote"
	}), e;
})(), Ui = "footnote_reference", Wi = /* @__PURE__ */ (() => {
	let e = O("footnote_reference", () => ({
		group: "inline",
		inline: !0,
		atom: !0,
		attrs: { label: {
			default: "",
			validate: "string"
		} },
		parseDOM: [{
			tag: `sup[data-type="${Ui}"]`,
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw te(e);
				return { label: e.dataset.label };
			}
		}],
		toDOM: (e) => {
			let t = e.attrs.label;
			return [
				"sup",
				{
					"data-label": t,
					"data-type": Ui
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
			match: (e) => e.type.name === Ui,
			runner: (e, t) => {
				e.addNode("footnoteReference", void 0, void 0, {
					label: t.attrs.label,
					identifier: t.attrs.label
				});
			}
		}
	}));
	return I(e.ctx, {
		displayName: "NodeSchemaCtx<footnodeRef>",
		group: "Footnote"
	}), I(e.node, {
		displayName: "NodeSchema<footnodeRef>",
		group: "Footnote"
	}), e;
})(), Gi = Le.extendSchema((e) => (t) => {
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
				if (!(e instanceof HTMLElement)) throw te(e);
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
I(Gi.node, {
	displayName: "NodeSchema<taskListItem>",
	group: "ListItem"
}), I(Gi.ctx, {
	displayName: "NodeSchemaCtx<taskListItem>",
	group: "ListItem"
});
var Ki = /* @__PURE__ */ (() => {
	let e = ye(() => new se(/^\[(?<checked>\s|x)\]\s$/, (e, t, n, r) => {
		let i = e.doc.resolve(n), a = 0, o = i.node(a);
		for (; o && o.type.name !== "list_item";) a--, o = i.node(a);
		if (!o || o.attrs.checked != null) return null;
		let s = t.groups?.checked === "x", c = i.before(a), l = e.tr;
		return l.deleteRange(n, r).setNodeMarkup(c, void 0, {
			...o.attrs,
			checked: s
		}), l;
	}));
	return I(e, {
		displayName: "InputRule<wrapInTaskListInputRule>",
		group: "ListItem"
	}), e;
})(), qi = /* @__PURE__ */ [ci, zi].flat(), Ji = [Li, Ki], Yi = [si], Xi = [Ri], Zi = /* @__PURE__ */ (() => {
	let e = be(() => en);
	return I(e, {
		displayName: "Prose<autoInsertSpanPlugin>",
		group: "Prose"
	}), e;
})(), Qi = /* @__PURE__ */ (() => {
	let e = be(() => Ve({ allowTableNodeSelection: !0 }));
	return I(e, {
		displayName: "Prose<tableEditingPlugin>",
		group: "Prose"
	}), e;
})();
function $i(e, t, n) {
	if (t.type !== "table" || n.spread !== !1) return;
	let r = e;
	for (; (r.type === "blockquote" || r.type === "list" || r.type === "listItem") && r.children?.length;) r = r.children[r.children.length - 1];
	if (r !== e) return r.type === "paragraph" || r.type === "definition" ? 1 : void 0;
}
var ea = /* @__PURE__ */ (() => {
	let e = pe("remarkGFM", () => function(e) {
		ri.call(this, e);
		let t = this.data();
		t.toMarkdownExtensions ??= [], t.toMarkdownExtensions.push({ join: [$i] });
	});
	return I(e.plugin, {
		displayName: "Remark<remarkGFMPlugin>",
		group: "Remark"
	}), I(e.options, {
		displayName: "RemarkConfig<remarkGFMPlugin>",
		group: "Remark"
	}), e;
})(), ta = new w("MILKDOWN_KEEP_TABLE_ALIGN_PLUGIN");
function na(e, t) {
	let n = 0;
	return t.forEach((t, r, i) => {
		t === e && (n = i);
	}), n;
}
function ra(e, t) {
	let n = e.content.findDiffStart(t.content);
	if (n == null) return null;
	let r = e.content.findDiffEnd(t.content);
	return r ? {
		from: n,
		to: Math.max(r.b, n)
	} : null;
}
var ia = /* @__PURE__ */ (() => {
	let e = be(() => new ne({
		key: ta,
		appendTransaction: (e, t, n) => {
			if (t.doc === n.doc) return;
			let r = ra(t.doc, n.doc);
			if (!r) return;
			let i, a = (e, t) => {
				if (e.type.name !== "table_cell") return;
				let r = n.doc.resolve(t), a = r.node(r.depth), o = r.node(r.depth - 1).firstChild;
				if (!o) return;
				let s = na(e, a), c = o.maybeChild(s);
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
	return I(e, {
		displayName: "Prose<keepTableAlignPlugin>",
		group: "Prose"
	}), e;
})(), aa = (e) => e.attrs.checked != null, oa = /* @__PURE__ */ (() => {
	let e = k("ToggleTaskChecked", (e) => (t) => (n, r) => {
		let i = Le.type(e), a = (e) => e.type === i && aa(e), s = t;
		if (s ??= o(a)(n.selection.$from)?.from, s == null || s < 0 || s > n.doc.content.size) return !1;
		let c = n.doc.nodeAt(s);
		return !c || !a(c) ? !1 : (r?.(n.tr.setNodeAttribute(s, "checked", !c.attrs.checked)), !0);
	});
	return I(e, {
		displayName: "Command<toggleTaskCheckedCommand>",
		group: "ListItem"
	}), e;
})();
new w("MILKDOWN_TASK_CHECKBOX");
var sa = /* @__PURE__ */ [ea].flat(), ca = /* @__PURE__ */ [/* @__PURE__ */ [
	ia,
	Zi,
	Qi
].flat(), sa].flat(), la = /* @__PURE__ */ [
	Gi,
	L,
	di,
	fi,
	mi,
	pi,
	Hi,
	Wi,
	ii,
	ai
].flat(), ua = /* @__PURE__ */ (() => {
	let e = k("ToggleTaskList", (e) => () => Ne(Le.type(e), {
		listType: ze.type(e),
		convertList: !1,
		isKind: (e) => e.attrs.checked != null,
		itemAttrs: (e) => ({
			...e.attrs,
			checked: e.attrs.checked ?? !1
		})
	}));
	return I(e, {
		displayName: "Command<toggleTaskListCommand>",
		group: "ListItem"
	}), e;
})();
function da(e, t = e.get(C).state) {
	let n = Be(e, t), r = i(t.selection.$from, Le.type(e));
	return {
		...n,
		strikethrough: l(t, ai.type(e)),
		list: r && r.node.attrs.checked != null ? "task" : n.list
	};
}
var fa = /* @__PURE__ */ [
	la,
	Ji,
	Xi,
	Yi,
	qi,
	[
		Ci,
		Si,
		wi,
		Ti,
		Ei,
		Di,
		Oi,
		ki,
		Ai,
		ji,
		Pi,
		Fi,
		Mi,
		Ni,
		Ii,
		oi,
		ua,
		oa
	],
	ca
].flat(), pa = Object.defineProperty, ma = Object.getOwnPropertySymbols, ha = Object.prototype.hasOwnProperty, ga = Object.prototype.propertyIsEnumerable, _a = (e, t, n) => t in e ? pa(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, va = (e, t) => {
	for (var n in t ||= {}) ha.call(t, n) && _a(e, n, t[n]);
	if (ma) for (var n of ma(t)) ga.call(t, n) && _a(e, n, t[n]);
	return e;
};
function R(e, t) {
	return Object.assign(e, { meta: va({ package: "@milkdown/components" }, t) }), e;
}
var ya = Object.defineProperty, ba = Object.getOwnPropertySymbols, xa = Object.prototype.hasOwnProperty, Sa = Object.prototype.propertyIsEnumerable, Ca = (e, t, n) => t in e ? ya(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, wa = (e, t) => {
	for (var n in t ||= {}) xa.call(t, n) && Ca(e, n, t[n]);
	if (ba) for (var n of ba(t)) Sa.call(t, n) && Ca(e, n, t[n]);
	return e;
}, z = _e(wa({}, { mode: "preview" }), "linkTooltipStateCtx");
R(z, {
	displayName: "State<link-tooltip>",
	group: "LinkTooltip"
});
var B = _e(wa({}, {
	addLink: () => {},
	editLink: () => {},
	removeLink: () => {}
}), "linkTooltipAPICtx");
R(z, {
	displayName: "API<link-tooltip>",
	group: "LinkTooltip"
});
var V = _e(wa({}, {
	linkIcon: "🔗",
	editButton: "✎",
	removeButton: "⌫",
	confirmButton: "Confirm ⏎",
	onCopyLink: () => {},
	inputPlaceholder: "Paste link..."
}), "linkTooltipConfigCtx");
R(z, {
	displayName: "Config<link-tooltip>",
	group: "LinkTooltip"
});
var Ta = k("ToggleLink", (e) => () => (t) => {
	let { doc: n, selection: r } = t, i = Re.type(e);
	return n.rangeHasMark(r.from, r.to, i) ? (e.get(B.key).removeLink(r.from, r.to), !0) : (e.get(B.key).addLink(r.from, r.to), !0);
}), Ea = Me("LINK_PREVIEW");
R(Ea[0], {
	displayName: "PreviewTooltipSpec<link-tooltip>",
	group: "LinkTooltip"
}), R(Ea[1], {
	displayName: "PreviewTooltipPlugin<link-tooltip>",
	group: "LinkTooltip"
});
var Da = Me("LINK_EDIT");
R(Da[0], {
	displayName: "EditTooltipSpec<link-tooltip>",
	group: "LinkTooltip"
}), R(Da[1], {
	displayName: "EditTooltipPlugin<link-tooltip>",
	group: "LinkTooltip"
});
function Oa({ icon: e, class: t, onClick: n }) {
	return /* @__PURE__ */ j("span", {
		class: De("milkdown-icon", t),
		onPointerdown: n,
		innerHTML: e ? Se.sanitize(e.trim()) : void 0
	});
}
Oa.props = {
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
var ka = xe("abcdefghijklmnopqrstuvwxyz0123456789", 8);
function Aa(e) {
	return `${e}-${ka()}`;
}
var ja = ke({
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
		let i = A(t), a = Aa("milkdown-link-edit");
		Te(t, (e) => {
			i.value = e;
		});
		let o = () => {
			n(i.value);
		}, s = (e) => {
			e.stopPropagation(), e.key === "Enter" && (e.preventDefault(), o()), e.key === "Escape" && (e.preventDefault(), r());
		};
		return () => /* @__PURE__ */ j("div", { class: "link-edit" }, /* @__PURE__ */ j("input", {
			id: a,
			class: "input-area",
			placeholder: e.value.inputPlaceholder,
			onKeydown: s,
			onInput: (e) => {
				i.value = e.target.value;
			},
			value: i.value
		}), i.value ? /* @__PURE__ */ j(Oa, {
			class: "button confirm",
			icon: e.value.confirmButton,
			onClick: o
		}) : null);
	}
}), Ma = Object.defineProperty, Na = Object.defineProperties, Pa = Object.getOwnPropertyDescriptors, Fa = Object.getOwnPropertySymbols, Ia = Object.prototype.hasOwnProperty, La = Object.prototype.propertyIsEnumerable, Ra = (e) => {
	throw TypeError(e);
}, za = (e, t, n) => t in e ? Ma(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Ba = (e, t) => {
	for (var n in t ||= {}) Ia.call(t, n) && za(e, n, t[n]);
	if (Fa) for (var n of Fa(t)) La.call(t, n) && za(e, n, t[n]);
	return e;
}, Va = (e, t) => Na(e, Pa(t)), Ha = (e, t, n) => t.has(e) || Ra("Cannot " + n), H = (e, t, n) => (Ha(e, t, "read from private field"), n ? n.call(e) : t.get(e)), U = (e, t, n) => t.has(e) ? Ra("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), W = (e, t, n, r) => (Ha(e, t, "write to private field"), t.set(e, n), n), G, K, q, Ua, Wa, Ga, J, Ka, qa, Ja, Ya, Xa, Za, Qa = {
	from: -1,
	to: -1,
	mark: null
}, $a = class {
	constructor(e, t) {
		this.ctx = e, U(this, G), U(this, K), U(this, q, Ba({}, Qa)), U(this, Ua), U(this, Wa), U(this, Ga, A("")), U(this, J, () => {
			H(this, Ja).call(this), H(this, K).hide(), this.ctx.update(z.key, (e) => Va(Ba({}, e), { mode: "preview" })), W(this, q, Ba({}, Qa));
		}), U(this, Ka, (e) => {
			let t = e.target;
			t && (H(this, G).contains(t) || H(this, J).call(this));
		}), U(this, qa, () => {
			document.addEventListener("pointerdown", H(this, Ka), !0);
		}), U(this, Ja, () => {
			document.removeEventListener("pointerdown", H(this, Ka), !0);
		}), U(this, Ya, (e) => {
			let t = Pe(e), { from: n, to: r, mark: i } = H(this, q);
			if (t && i?.attrs.href !== t && H(this, Xa).call(this)) {
				let e = this.ctx.get(ie);
				if (i) e.call(Fe.key, { href: t });
				else if (n !== r) e.call(Fe.key, {
					href: t,
					title: null
				});
				else {
					let e = this.ctx.get(C), r = Re.type(this.ctx);
					e.dispatch(e.state.tr.insertText(t, n).addMark(n, n + t.length, r.create({ href: t })).scrollIntoView());
				}
			}
			H(this, J).call(this);
		}), U(this, Xa, () => {
			let e = this.ctx.get(C), { from: t, to: n } = H(this, q);
			if (t < 0 || n > e.state.doc.content.size) return !1;
			let r = () => {
				let { selection: r } = e.state;
				return r instanceof de && r.from === t && r.to === n;
			};
			return r() ? !0 : (e.dispatch(e.state.tr.setSelection(de.create(e.state.doc, t, n))), r());
		}), U(this, Za, (e, t, n) => {
			let r = this.ctx.get(V.key);
			H(this, Wa).value = r, H(this, Ga).value = e, this.ctx.update(z.key, (e) => Va(Ba({}, e), { mode: "edit" }));
			let i = this.ctx.get(C);
			i.dispatch(i.state.tr.setSelection(de.create(i.state.doc, t, n))), H(this, K).show({ getBoundingClientRect: () => ae(i, t, n) }, i), H(this, qa).call(this), requestAnimationFrame(() => {
				var e;
				(e = H(this, G).querySelector("input")) == null || e.focus();
			});
		}), this.update = (e) => {
			let { state: t } = e, { selection: n } = t;
			if (!(n instanceof de)) return;
			let { from: r, to: i } = n;
			(r !== H(this, q).from || i !== H(this, q).to) && H(this, J).call(this);
		}, this.destroy = () => {
			H(this, Ja).call(this), H(this, Ua).unmount(), H(this, K).destroy(), H(this, G).remove();
		}, this.addLink = (e, t) => {
			W(this, q, {
				from: e,
				to: t,
				mark: null
			}), H(this, Za).call(this, "", e, t);
		}, this.editLink = (e, t, n) => {
			W(this, q, {
				from: t,
				to: n,
				mark: e
			}), H(this, Za).call(this, e.attrs.href, t, n);
		}, this.removeLink = (e, t) => {
			let n = this.ctx.get(C), r = n.state.tr;
			r.removeMark(e, t, Re.type(this.ctx)), n.dispatch(r), H(this, J).call(this);
		}, W(this, Wa, A(this.ctx.get(V.key)));
		let n = document.createElement("div");
		n.className = "milkdown-link-edit";
		let r = Oe(ja, {
			config: H(this, Wa),
			src: H(this, Ga),
			onConfirm: H(this, Ya),
			onCancel: H(this, J)
		});
		r.mount(n), W(this, Ua, r), W(this, G, n), W(this, K, new je({
			content: n,
			debounce: 0,
			shouldShow: () => !1
		})), H(this, K).onHide = () => {
			requestAnimationFrame(() => {
				t.dom.focus({ preventScroll: !0 });
			});
		}, H(this, K).update(t);
	}
};
G = /* @__PURE__ */ new WeakMap(), K = /* @__PURE__ */ new WeakMap(), q = /* @__PURE__ */ new WeakMap(), Ua = /* @__PURE__ */ new WeakMap(), Wa = /* @__PURE__ */ new WeakMap(), Ga = /* @__PURE__ */ new WeakMap(), J = /* @__PURE__ */ new WeakMap(), Ka = /* @__PURE__ */ new WeakMap(), qa = /* @__PURE__ */ new WeakMap(), Ja = /* @__PURE__ */ new WeakMap(), Ya = /* @__PURE__ */ new WeakMap(), Xa = /* @__PURE__ */ new WeakMap(), Za = /* @__PURE__ */ new WeakMap();
var eo = Object.defineProperty, to = Object.defineProperties, no = Object.getOwnPropertyDescriptors, ro = Object.getOwnPropertySymbols, io = Object.prototype.hasOwnProperty, ao = Object.prototype.propertyIsEnumerable, oo = (e, t, n) => t in e ? eo(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, so = (e, t) => {
	for (var n in t ||= {}) io.call(t, n) && oo(e, n, t[n]);
	if (ro) for (var n of ro(t)) ao.call(t, n) && oo(e, n, t[n]);
	return e;
}, co = (e, t) => to(e, no(t));
function lo(e) {
	let t;
	e.update(B.key, (e) => co(so({}, e), {
		addLink: (e, n) => {
			t?.addLink(e, n);
		},
		editLink: (e, n, r) => {
			t?.editLink(e, n, r);
		},
		removeLink: (e, n) => {
			t?.removeLink(e, n);
		}
	})), e.set(Da.key, { view: (n) => (t = new $a(e, n), t) });
}
function uo(e, t, n, r, i) {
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
function fo(e, t, n) {
	let r = t.posAtCoords({
		left: n.clientX,
		top: n.clientY
	});
	if (!r) return;
	let { pos: i } = r, a = t.state.doc.nodeAt(i);
	if (!a) return;
	let o = a.marks.find((t) => t.type === Re.mark.type(e));
	if (o && Ea.pluginKey()) return {
		show: !0,
		pos: i,
		node: a,
		mark: o
	};
}
var po = ke({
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
		let i = Ee(() => Pe(t.value)), a = (e) => {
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
		return () => /* @__PURE__ */ j("div", { class: "link-preview" }, /* @__PURE__ */ j(Oa, {
			class: "button link-icon",
			icon: e.value.linkIcon,
			onClick: s
		}), /* @__PURE__ */ j("a", {
			href: i.value,
			target: "_blank",
			rel: "noopener noreferrer",
			class: "link-display"
		}, t.value), /* @__PURE__ */ j(Oa, {
			class: "button link-edit-button",
			icon: e.value.editButton,
			onClick: a
		}), /* @__PURE__ */ j(Oa, {
			class: "button link-remove-button",
			icon: e.value.removeButton,
			onClick: o
		}));
	}
}), mo = (e) => {
	throw TypeError(e);
}, ho = (e, t, n) => t.has(e) || mo("Cannot " + n), Y = (e, t, n) => (ho(e, t, "read from private field"), n ? n.call(e) : t.get(e)), X = (e, t, n) => t.has(e) ? mo("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Z = (e, t, n, r) => (ho(e, t, "write to private field"), t.set(e, n), n), Q, $, go, _o, vo, yo, bo, xo, So, Co, wo, To, Eo, Do, Oo, ko = class {
	constructor(e, t) {
		this.ctx = e, X(this, Q), X(this, $), X(this, go), X(this, _o), X(this, vo, A("")), X(this, yo, A(() => {})), X(this, bo, A(() => {})), X(this, xo), X(this, So, !1), X(this, Co), X(this, wo, !1), X(this, To, ({ mode: e }) => {
			e === "edit" && Y(this, Oo).call(this);
		}), X(this, Eo, () => {
			Z(this, wo, !0);
		}), X(this, Do, () => {
			Z(this, wo, !1);
		}), X(this, Oo, () => {
			Y(this, $).hide(), Y(this, $).element.removeEventListener("mouseenter", Y(this, Eo)), Y(this, $).element.removeEventListener("mouseleave", Y(this, Do));
		}), this.show = (e, t, n, r) => {
			Y(this, _o).value = this.ctx.get(V.key), Y(this, vo).value = e.attrs.href, Y(this, yo).value = () => {
				this.ctx.get(B.key).editLink(e, t, n);
			}, Y(this, bo).value = () => {
				this.ctx.get(B.key).removeLink(t, n), Y(this, Oo).call(this);
			}, Y(this, So) || (Y(this, xo).mount(Y(this, Q)), Z(this, So, !0)), Y(this, $).show({ getBoundingClientRect: () => r }, Y(this, Co)), Y(this, $).element.addEventListener("mouseenter", Y(this, Eo)), Y(this, $).element.addEventListener("mouseleave", Y(this, Do));
		}, this.hide = () => {
			Y(this, wo) || Y(this, Oo).call(this);
		}, this.update = () => {}, this.destroy = () => {
			Y(this, So) && Y(this, xo).unmount(), Y(this, go).off(Y(this, To)), Y(this, $).destroy(), Y(this, Q).remove();
		}, Z(this, Co, t), Z(this, _o, A(this.ctx.get(V.key))), Z(this, xo, Oe(po, {
			config: Y(this, _o),
			src: Y(this, vo),
			onEdit: Y(this, yo),
			onRemove: Y(this, bo)
		})), Z(this, Q, document.createElement("div")), Y(this, Q).className = "milkdown-link-preview", Z(this, $, new je({
			debounce: 0,
			content: Y(this, Q),
			shouldShow: () => !1
		})), Y(this, $).update(t), Z(this, go, e.use(z.key)), Y(this, go).on(Y(this, To));
	}
};
Q = /* @__PURE__ */ new WeakMap(), $ = /* @__PURE__ */ new WeakMap(), go = /* @__PURE__ */ new WeakMap(), _o = /* @__PURE__ */ new WeakMap(), vo = /* @__PURE__ */ new WeakMap(), yo = /* @__PURE__ */ new WeakMap(), bo = /* @__PURE__ */ new WeakMap(), xo = /* @__PURE__ */ new WeakMap(), So = /* @__PURE__ */ new WeakMap(), Co = /* @__PURE__ */ new WeakMap(), wo = /* @__PURE__ */ new WeakMap(), To = /* @__PURE__ */ new WeakMap(), Eo = /* @__PURE__ */ new WeakMap(), Do = /* @__PURE__ */ new WeakMap(), Oo = /* @__PURE__ */ new WeakMap();
function Ao(e) {
	let t, n = Ae((n, r) => {
		if (!t || !n.hasFocus() || e.get(z.key).mode === "edit") return;
		let i = fo(e, n, r);
		if (i) {
			let e = n.state.doc.resolve(i.pos), r = uo(i.mark, i.node, n.state.doc, e.before(), e.after()), a = r.start, o = r.end;
			t.show(i.mark, a, o, ae(n, a, o));
		} else t.hide();
	}, 50);
	e.set(Ea.key, {
		props: { handleDOMEvents: {
			mousemove: n,
			mouseleave: () => {
				setTimeout(() => {
					t?.hide();
				}, 50);
			}
		} },
		view: (n) => (t = new ko(e, n), t)
	});
}
function jo(e) {
	Ao(e), lo(e);
}
var Mo = [
	z,
	B,
	V,
	Ea,
	Da,
	Ta
].flat();
export { tn as C, ua as S, Ot as T, Oi as _, Ni as a, L as b, Pi as c, da as d, fa as f, ki as g, Ei as h, Ta as i, hi as l, Di as m, V as n, Mi as o, Ti as p, Mo as r, Fi as s, jo as t, ji as u, Ii as v, ut as w, oi as x, ci as y };
