import { $t as e, At as t, B as n, Bt as r, Ft as i, G as a, Gt as o, Ht as s, It as c, J as l, Jt as u, Kt as d, L as f, Lt as p, M as m, Mt as h, Nt as g, Ot as _, Pt as ee, Qt as v, St as y, Ut as b, V as te, Vt as x, Wt as S, Xt as C, Yt as w, Zt as T, cn as ne, ct as re, en as ie, j as ae, jt as oe, l as se, m as ce, nn as le, ot as ue, q as de, qt as fe, st as pe, tt as me, ut as he, zt as ge } from "./lib-DdHql8pf.js";
import { _ as _e, a as ve, c as E, d as ye, i as be, l as xe, m as Se, n as Ce, p as we, r as Te, t as D, u as Ee } from "./lib-DrsPtDZQ.js";
import { t as De } from "./purify.es-CZ6K1J3y.js";
import { _ as O, c as Oe, d as k, g as ke, h as Ae, l as je, o as Me, s as Ne, u as Pe } from "./floating-ui.dom-ChjjZ5Xh.js";
import { a as Fe, n as Ie, r as Le } from "./lib-CXP1Db0K.js";
import { _ as Re, b as ze, v as Be, x as Ve } from "./lib-CoxI5RRp.js";
import { _ as He, c as Ue, d as We, f as Ge, g as Ke, h as qe, i as Je, l as Ye, m as Xe, n as Ze, p as Qe, r as $e, s as et, t as tt, u as nt, v as rt, y as it } from "./dist-B5W-vPoK.js";
// node_modules/.pnpm/@milkdown+components@7.23.0_@codemirror+language@6.13.1_@codemirror+state@6.7.6_@codemirror+view@6.44.2_typescript@6.0.3/node_modules/@milkdown/components/lib/image-block/index.js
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
var ft = Ce({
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
	return t(e, "paragraph", (e, t, n) => {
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
var mt = ye("remark-image-block", () => () => pt);
dt(mt.plugin, {
	displayName: "Remark<remarkImageBlock>",
	group: "ImageBlock"
}), dt(mt.options, {
	displayName: "RemarkConfig<remarkImageBlock>",
	group: "ImageBlock"
});
var ht = Object.defineProperty, gt = Object.getOwnPropertySymbols, _t = Object.prototype.hasOwnProperty, vt = Object.prototype.propertyIsEnumerable, yt = (e, t, n) => t in e ? ht(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, bt = (e, t) => {
	for (var n in t ||= {}) _t.call(t, n) && yt(e, n, t[n]);
	if (gt) for (var n of gt(t)) vt.call(t, n) && yt(e, n, t[n]);
	return e;
}, xt = "image-block", St = E("image-block", () => ({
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
		tag: `img[data-type="${xt}"]`,
		getAttrs: (e) => {
			if (!(e instanceof HTMLElement)) throw ne(e);
			return {
				src: e.getAttribute("src") || "",
				caption: e.getAttribute("caption") || "",
				ratio: Number(e.getAttribute("ratio") ?? 1)
			};
		}
	}],
	toDOM: (e) => ["img", bt({ "data-type": xt }, e.attrs)],
	parseMarkdown: {
		match: ({ type: e }) => e === "image-block",
		runner: (e, t, n) => {
			let r = t.url, i = t.title ?? "", a = Number(t.alt || 1);
			(Number.isNaN(a) || a === 0) && (a = 1), e.addNode(n, {
				src: r,
				caption: i,
				ratio: a
			});
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === "image-block",
		runner: (e, t) => {
			e.openNode("paragraph"), e.addNode("image", void 0, void 0, {
				title: t.attrs.caption,
				url: t.attrs.src,
				alt: `${Number.parseFloat(t.attrs.ratio).toFixed(2)}`
			}), e.closeNode();
		}
	}
}));
dt(St.node, {
	displayName: "NodeSchema<image-block>",
	group: "ImageBlock"
});
var Ct = _e("abcdefghijklmnopqrstuvwxyz0123456789", 8);
function wt(e) {
	return `${e}-${Ct()}`;
}
function Tt({ icon: e, class: t, onClick: n }) {
	return /* @__PURE__ */ k("span", {
		class: Me("milkdown-icon", t),
		onPointerdown: n,
		innerHTML: e ? De.sanitize(e.trim()) : void 0
	});
}
Tt.props = {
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
var Et = Pe({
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
		let u = O(!1), d = O(), f = O(t.value ?? ""), p = wt("milkdown-image-link"), m = wt("milkdown-image-upload"), h = O(t.value?.length !== 0), g = (e) => {
			let t = e.target.value;
			h.value = t.length !== 0, f.value = t;
		}, _ = (e) => {
			e.key === "Enter" && n(d.value?.value ?? "");
		}, ee = () => {
			n(d.value?.value ?? "");
		}, v = (e) => {
			let t = e.target.files?.[0];
			t && r(t).then((e) => {
				e && (n(e), h.value = !0);
			}).catch((e) => {
				console.error("An error occurred while uploading image"), console.error(e);
			});
		};
		return () => /* @__PURE__ */ k("div", { class: Me("image-edit", c) }, /* @__PURE__ */ k(Tt, {
			icon: i,
			class: "image-icon"
		}), /* @__PURE__ */ k("div", { class: Me("link-importer", u.value && "focus") }, /* @__PURE__ */ k("input", {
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
		}), !h.value && /* @__PURE__ */ k("div", { class: "placeholder" }, /* @__PURE__ */ k("input", {
			disabled: e.value,
			class: "hidden",
			id: m,
			type: "file",
			accept: "image/*",
			onChange: v
		}), /* @__PURE__ */ k("label", {
			class: "uploader",
			for: m
		}, /* @__PURE__ */ k(Tt, { icon: a })), /* @__PURE__ */ k("span", {
			class: "text",
			onClick: () => d.value?.focus()
		}, s))), f.value && /* @__PURE__ */ k(Oe, null, /* @__PURE__ */ k("div", { class: "image-preview" }, /* @__PURE__ */ k("img", {
			src: f.value,
			alt: "",
			onError: (e) => Promise.resolve(l?.(e)).catch(() => {})
		})), /* @__PURE__ */ k("div", {
			class: "confirm",
			onClick: () => ee()
		}, /* @__PURE__ */ k(Tt, { icon: o }))));
	}
}), Dt = Pe({
	props: {
		src: {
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
	setup({ src: e, caption: t, ratio: n, readonly: r, setAttr: i, config: a }) {
		let o = O(), s = O(), c = O(!!t.value?.length), l = wt("milkdown-image-caption"), u = O(0), d = () => {
			let e = o.value;
			if (!e) return;
			let t = e.closest(".milkdown-image-block");
			if (!t) return;
			let r = t.getBoundingClientRect().width;
			if (!r) return;
			a.maxWidth && a.maxWidth < r && (r = a.maxWidth);
			let i = e.naturalHeight, s = e.naturalWidth, c = s < r ? i : i / s * r;
			a.maxHeight && c > a.maxHeight && (c = a.maxHeight);
			let l = (c * (n.value ?? 1)).toFixed(2);
			e.dataset.origin = c.toFixed(2), e.dataset.height = l, e.style.height = `${l}px`, a.maxWidth && (e.style.maxWidth = `${a.maxWidth}px`);
		}, f = (e) => {
			e.preventDefault(), e.stopPropagation(), r.value || (c.value = !c.value);
		}, p = (e) => {
			let t = e.target.value;
			u.value && window.clearTimeout(u.value), u.value = window.setTimeout(() => {
				i("caption", t);
			}, 1e3);
		}, m = (e) => {
			let t = e.target.value;
			u.value &&= (window.clearTimeout(u.value), 0), i("caption", t);
		}, h = (e) => {
			e.preventDefault();
			let t = o.value;
			if (!t) return;
			let n = t.getBoundingClientRect().top, r = e.clientY - n;
			r < 100 && (r = 100), a.maxHeight && r > a.maxHeight && (r = a.maxHeight);
			let i = Number(r).toFixed(2);
			t.dataset.height = i, t.style.height = `${i}px`;
		}, g = () => {
			window.removeEventListener("pointermove", h), window.removeEventListener("pointerup", g);
			let e = o.value;
			if (!e) return;
			let t = Number(e.dataset.origin), n = Number(e.dataset.height), r = Number.parseFloat(Number(n / t).toFixed(2));
			Number.isNaN(r) || i("ratio", r);
		}, _ = (e) => {
			r.value || (e.preventDefault(), e.stopPropagation(), window.addEventListener("pointermove", h), window.addEventListener("pointerup", g));
		};
		return () => /* @__PURE__ */ k(Oe, null, /* @__PURE__ */ k("div", { class: "image-wrapper" }, /* @__PURE__ */ k("div", { class: "operation" }, /* @__PURE__ */ k("div", {
			class: "operation-item",
			onPointerdown: f
		}, /* @__PURE__ */ k(Tt, { icon: a.captionIcon }))), /* @__PURE__ */ k("img", {
			ref: o,
			"data-type": xt,
			onLoad: d,
			src: e.value,
			alt: t.value,
			onError: (e) => Promise.resolve(a.onImageLoadError?.call(a, e)).catch(() => {})
		}), /* @__PURE__ */ k("div", {
			ref: s,
			class: "image-resize-handle",
			onPointerdown: _
		})), c.value && /* @__PURE__ */ k("input", {
			id: l,
			draggable: "true",
			onDragstart: (e) => {
				e.preventDefault(), e.stopPropagation();
			},
			class: "caption-input",
			placeholder: a?.captionPlaceholderText,
			onInput: p,
			onBlur: m,
			value: t.value
		}));
	}
}), Ot = Object.defineProperty, kt = Object.getOwnPropertySymbols, At = Object.prototype.hasOwnProperty, jt = Object.prototype.propertyIsEnumerable, Mt = (e, t, n) => t in e ? Ot(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Nt = (e, t) => {
	for (var n in t ||= {}) At.call(t, n) && Mt(e, n, t[n]);
	if (kt) for (var n of kt(t)) jt.call(t, n) && Mt(e, n, t[n]);
	return e;
}, Pt = Pe({
	props: {
		src: {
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
		return () => t.value?.length ? /* @__PURE__ */ k(Dt, Nt({}, e)) : /* @__PURE__ */ k(Et, {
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
}), Ft = Se(St.node, (e) => (t, n, r) => {
	let i = O(t.attrs.src), a = O(t.attrs.caption), o = O(t.attrs.ratio), s = O(!1), c = O(!n.editable), l = (e, t) => {
		if (!n.editable) return;
		let i = r();
		i != null && n.dispatch(n.state.tr.setNodeAttribute(i, e, e === "src" ? De.sanitize(t) : t));
	}, u = e.get(ft.key), d = Ne(Pt, {
		src: i,
		caption: a,
		ratio: o,
		selected: s,
		readonly: c,
		setAttr: l,
		config: u
	}), f = document.createElement("div");
	f.className = "milkdown-image-block";
	let p = ke(() => {
		s.value ? f.classList.add("selected") : f.classList.remove("selected");
	}), m = u.proxyDomURL, h = (e) => {
		if (!m) i.value = e.attrs.src;
		else {
			let t = m(e.attrs.src);
			typeof t == "string" ? i.value = t : t.then((e) => {
				i.value = e;
			}).catch(console.error);
		}
		o.value = e.attrs.ratio, a.value = e.attrs.caption, c.value = !n.editable;
	};
	return h(t), d.mount(f), {
		dom: f,
		update: (e) => e.type === t.type && (h(e), !0),
		stopEvent: (e) => e.target instanceof HTMLInputElement,
		selectNode: () => {
			s.value = !0;
		},
		deselectNode: () => {
			s.value = !1;
		},
		destroy: () => {
			p(), d.unmount(), f.remove();
		}
	};
});
dt(Ft, {
	displayName: "NodeView<image-block>",
	group: "ImageBlock"
}), [
	mt,
	St,
	Ft,
	ft
].flat();
// node_modules/.pnpm/prosemirror-safari-ime-span@1.0.2/node_modules/prosemirror-safari-ime-span/dist/index.js
var It = typeof navigator < "u" ? navigator : null, Lt = It && It.userAgent || "", Rt = /Edge\/(\d+)/.exec(Lt), zt = /MSIE \d/.exec(Lt), Bt = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Lt), Vt = !(zt || Bt || Rt) && !!It && /Apple Computer/.test(It.vendor), Ht = new pe("safari-ime-span"), Ut = !1, Wt = {
	key: Ht,
	props: {
		decorations: Gt,
		handleDOMEvents: {
			compositionstart: () => {
				Ut = !0;
			},
			compositionend: () => {
				Ut = !1;
			}
		}
	}
};
function Gt(e) {
	let { $from: t, $to: n, to: r } = e.selection;
	if (Ut && t.sameParent(n)) {
		let t = ae.widget(r, Kt, {
			ignoreSelection: !0,
			key: "safari-ime-span"
		});
		return m.create(e.doc, [t]);
	}
}
function Kt(e) {
	let t = e.dom.ownerDocument.createElement("span");
	return t.className = "ProseMirror-safari-ime-span", t;
}
var qt = new ue(Vt ? Wt : { key: Ht });
// node_modules/.pnpm/ccount@2.0.1/node_modules/ccount/index.js
function Jt(e, t) {
	let n = String(e);
	if (typeof t != "string") throw TypeError("Expected character");
	let r = 0, i = n.indexOf(t);
	for (; i !== -1;) r++, i = n.indexOf(t, i + t.length);
	return r;
}
// node_modules/.pnpm/escape-string-regexp@5.0.0/node_modules/escape-string-regexp/index.js
function Yt(e) {
	if (typeof e != "string") throw TypeError("Expected a string");
	return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}
// node_modules/.pnpm/mdast-util-find-and-replace@3.0.4/node_modules/mdast-util-find-and-replace/lib/index.js
function Xt(e, t, n) {
	let r = i((n || {}).ignore || []), a = Zt(t), o = -1;
	for (; ++o < a.length;) h(e, s);
	function s(e, t, n) {
		if (e.type === "text" && typeof n == "number") return c(e, t, n);
		if (r(e, n, t[t.length - 1])) return oe;
	}
	function c(e, t, n) {
		let r = t[t.length - 1], i = a[o][0], s = a[o][1], c = 0, l = !1, u = [];
		i.lastIndex = 0;
		let d = i.exec(e.value);
		for (; d;) {
			let n = d.index, r = {
				index: d.index,
				input: d.input,
				stack: [...t, e]
			}, a = s(...d, r);
			if (typeof a == "string" && (a = a.length > 0 ? {
				type: "text",
				value: a
			} : void 0), a === !1) i.lastIndex = n + 1;
			else {
				if (c !== n && f({
					type: "text",
					value: e.value.slice(c, n)
				}), Array.isArray(a)) for (let e of a) f(e);
				else a && f(a);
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
function Zt(e) {
	if (!Array.isArray(e)) throw TypeError("Expected find and replace tuple or list of tuples");
	let t = [], n = !e[0] || Array.isArray(e[0]) ? e : [e], r = -1;
	for (; ++r < n.length;) {
		let e = n[r];
		t.push([Qt(e[0]), $t(e[1])]);
	}
	return t;
}
function Qt(e) {
	return typeof e == "string" ? new RegExp(Yt(e), "g") : e;
}
function $t(e) {
	return typeof e == "function" ? e : function() {
		return e;
	};
}
// node_modules/.pnpm/mdast-util-gfm-autolink-literal@2.0.1/node_modules/mdast-util-gfm-autolink-literal/lib/index.js
var en = "phrasing", tn = [
	"autolink",
	"link",
	"image",
	"label"
];
function nn() {
	return {
		transforms: [dn],
		enter: {
			literalAutolink: an,
			literalAutolinkEmail: on,
			literalAutolinkHttp: on,
			literalAutolinkWww: on
		},
		exit: {
			literalAutolink: un,
			literalAutolinkEmail: ln,
			literalAutolinkHttp: sn,
			literalAutolinkWww: cn
		}
	};
}
function rn() {
	return { unsafe: [
		{
			character: "@",
			before: "[+\\-.\\w]",
			after: "[\\-.\\w]",
			inConstruct: en,
			notInConstruct: tn
		},
		{
			character: ".",
			before: "[Ww]",
			after: "[\\-.\\w]",
			inConstruct: en,
			notInConstruct: tn
		},
		{
			character: ":",
			before: "[ps]",
			after: "\\/",
			inConstruct: en,
			notInConstruct: tn
		}
	] };
}
function an(e) {
	this.enter({
		type: "link",
		title: null,
		url: "",
		children: []
	}, e);
}
function on(e) {
	this.config.enter.autolinkProtocol.call(this, e);
}
function sn(e) {
	this.config.exit.autolinkProtocol.call(this, e);
}
function cn(e) {
	this.config.exit.data.call(this, e);
	let t = this.stack[this.stack.length - 1];
	t.type, t.url = "http://" + this.sliceSerialize(e);
}
function ln(e) {
	this.config.exit.autolinkEmail.call(this, e);
}
function un(e) {
	this.exit(e);
}
function dn(e) {
	Xt(e, [[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, fn], [/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu, pn]], { ignore: ["link", "linkReference"] });
}
function fn(e, t, n, r, i) {
	let a = "";
	if (!gn(i) || (/^w/i.test(t) && (n = t + n, t = "", a = "http://"), !mn(n))) return !1;
	let o = hn(n + r);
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
function pn(e, t, n, r) {
	return !gn(r, !0) || /[-\d_]$/.test(n) ? !1 : {
		type: "link",
		title: null,
		url: "mailto:" + t + "@" + n,
		children: [{
			type: "text",
			value: t + "@" + n
		}]
	};
}
function mn(e) {
	let t = e.split(".");
	return !(t.length < 2 || t[t.length - 1] && (/_/.test(t[t.length - 1]) || !/[a-zA-Z\d]/.test(t[t.length - 1])) || t[t.length - 2] && (/_/.test(t[t.length - 2]) || !/[a-zA-Z\d]/.test(t[t.length - 2])));
}
function hn(e) {
	let t = /[!"&'),.:;<>?\]}]+$/.exec(e);
	if (!t) return [e, void 0];
	e = e.slice(0, t.index);
	let n = t[0], r = n.indexOf(")"), i = Jt(e, "("), a = Jt(e, ")");
	for (; r !== -1 && i > a;) e += n.slice(0, r + 1), n = n.slice(r + 1), r = n.indexOf(")"), a++;
	return [e, n];
}
function gn(e, t) {
	let n = e.input.charCodeAt(e.index - 1);
	return (e.index === 0 || T(n) || C(n)) && (!t || n !== 47);
}
// node_modules/.pnpm/mdast-util-gfm-footnote@2.1.0/node_modules/mdast-util-gfm-footnote/lib/index.js
En.peek = Tn;
function _n() {
	this.buffer();
}
function vn(e) {
	this.enter({
		type: "footnoteReference",
		identifier: "",
		label: ""
	}, e);
}
function yn() {
	this.buffer();
}
function bn(e) {
	this.enter({
		type: "footnoteDefinition",
		identifier: "",
		label: "",
		children: []
	}, e);
}
function xn(e) {
	let t = this.resume(), n = this.stack[this.stack.length - 1];
	n.type, n.identifier = v(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function Sn(e) {
	this.exit(e);
}
function Cn(e) {
	let t = this.resume(), n = this.stack[this.stack.length - 1];
	n.type, n.identifier = v(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function wn(e) {
	this.exit(e);
}
function Tn() {
	return "[";
}
function En(e, t, n, r) {
	let i = n.createTracker(r), a = i.move("[^"), o = n.enter("footnoteReference"), s = n.enter("reference");
	return a += i.move(n.safe(n.associationId(e), {
		after: "]",
		before: a
	})), s(), o(), a += i.move("]"), a;
}
function Dn() {
	return {
		enter: {
			gfmFootnoteCallString: _n,
			gfmFootnoteCall: vn,
			gfmFootnoteDefinitionLabelString: yn,
			gfmFootnoteDefinition: bn
		},
		exit: {
			gfmFootnoteCallString: xn,
			gfmFootnoteCall: Sn,
			gfmFootnoteDefinitionLabelString: Cn,
			gfmFootnoteDefinition: wn
		}
	};
}
function On(e) {
	let t = !1;
	return e && e.firstLineBlank && (t = !0), {
		handlers: {
			footnoteDefinition: n,
			footnoteReference: En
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
		})), c(), o += a.move("]:"), e.children && e.children.length > 0 && (a.shift(4), o += a.move((t ? "\n" : " ") + r.indentLines(r.containerFlow(e, a.current()), t ? An : kn))), s(), o;
	}
}
function kn(e, t, n) {
	return t === 0 ? e : An(e, t, n);
}
function An(e, t, n) {
	return (n ? "" : "    ") + e;
}
// node_modules/.pnpm/mdast-util-gfm-strikethrough@2.0.1/node_modules/mdast-util-gfm-strikethrough/lib/index.js
var jn = [
	"autolink",
	"destinationLiteral",
	"destinationRaw",
	"reference",
	"titleQuote",
	"titleApostrophe"
];
In.attention = Ln, In.peek = Rn;
function Mn() {
	return {
		canContainEols: ["delete"],
		enter: { strikethrough: Pn },
		exit: { strikethrough: Fn }
	};
}
function Nn() {
	return {
		handlers: { delete: In },
		unsafe: [{
			character: "~",
			inConstruct: "phrasing",
			notInConstruct: jn
		}]
	};
}
function Pn(e) {
	this.enter({
		type: "delete",
		children: [],
		position: void 0
	}, e);
}
function Fn(e) {
	this.exit(e);
}
function In(e, t, n, r) {
	let i = n.createTracker(r), a = n.stack.includes("strikethrough") ? "~" : "~~", o = n.enter("strikethrough"), s = i.move(a);
	return s += n.containerPhrasing(e, {
		...i.current(),
		before: s,
		after: "~"
	}), s += i.move(a), o(), s;
}
function Ln() {
	return {
		construct: "strikethrough",
		markers: ["~"],
		sizes: [2, 1]
	};
}
function Rn() {
	return "~";
}
// node_modules/.pnpm/markdown-table@3.0.4/node_modules/markdown-table/index.js
function zn(e) {
	return e.length;
}
function Bn(e, t) {
	let n = t || {}, r = (n.align || []).concat(), i = n.stringLength || zn, a = [], o = [], s = [], c = [], l = 0, u = -1;
	for (; ++u < e.length;) {
		let t = [], r = [], a = -1;
		for (e[u].length > l && (l = e[u].length); ++a < e[u].length;) {
			let o = Vn(e[u][a]);
			if (n.alignDelimiters !== !1) {
				let e = i(o);
				r[a] = e, (c[a] === void 0 || e > c[a]) && (c[a] = e);
			}
			t.push(o);
		}
		o[u] = t, s[u] = r;
	}
	let d = -1;
	if (typeof r == "object" && "length" in r) for (; ++d < l;) a[d] = Hn(r[d]);
	else {
		let e = Hn(r);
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
function Vn(e) {
	return e == null ? "" : String(e);
}
function Hn(e) {
	let t = typeof e == "string" ? e.codePointAt(0) : 0;
	return t === 67 || t === 99 ? 99 : t === 76 || t === 108 ? 108 : t === 82 || t === 114 ? 114 : 0;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/blockquote.js
function Un(e, t, n, r) {
	let i = n.enter("blockquote"), a = n.createTracker(r);
	a.move("> "), a.shift(2);
	let o = n.indentLines(n.containerFlow(e, a.current()), Wn);
	return i(), o;
}
function Wn(e, t, n) {
	return ">" + (n ? "" : " ") + e;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/pattern-in-scope.js
function Gn(e, t) {
	return Kn(e, t.inConstruct, !0) && !Kn(e, t.notInConstruct, !1);
}
function Kn(e, t, n) {
	if (typeof t == "string" && (t = [t]), !t || t.length === 0) return n;
	let r = -1;
	for (; ++r < t.length;) if (e.includes(t[r])) return !0;
	return !1;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/break.js
function qn(e, t, n, r) {
	let i = -1;
	for (; ++i < n.unsafe.length;) {
		let e = n.unsafe[i];
		if (e.character === "\n" && !e.before && !e.after && Gn(n.stack, e)) return /[\t ]/.test(r.before) ? "" : " ";
	}
	return "\\\n";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/format-code-as-indented.js
function Jn(e, t) {
	return !(t.options.fences !== !1 || !e.value || e.lang || !/[^\n\r ]/.test(e.value) || /^[\t ]*(?:[\n\r]|$)|(?:^|[\n\r])[\t ]*$/.test(e.value));
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-fence.js
function Yn(e) {
	let t = e.options.fence || "`";
	if (t !== "`" && t !== "~") throw Error("Cannot serialize code with `" + t + "` for `options.fence`, expected `` ` `` or `~`");
	return t;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/code.js
function Xn(e, t, n, r) {
	let i = Yn(n), a = e.value || "";
	if (Jn(e, n)) {
		let e = n.enter("codeIndented"), t = n.indentLines(a, Zn);
		return e(), t;
	}
	let o = n.createTracker(r), s = i.repeat(Math.max(g(a, i) + 1, 3)), c = n.enter("codeFenced"), l = i === "`" ? "GraveAccent" : "Tilde", u = o.move(s);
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
function Zn(e, t, n) {
	return (n ? "" : "    ") + e;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-quote.js
function Qn(e) {
	let t = e.options.quote || "\"";
	if (t !== "\"" && t !== "'") throw Error("Cannot serialize title with `" + t + "` for `options.quote`, expected `\"`, or `'`");
	return t;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/definition.js
function $n(e, t, n, r) {
	let i = Qn(n), a = i === "\"" ? "Quote" : "Apostrophe", o = n.enter("definition"), s = n.enter("label"), c = n.createTracker(r), l = c.move("[");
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
function er(e) {
	let t = e.options.emphasis || "*";
	if (t !== "*" && t !== "_") throw Error("Cannot serialize emphasis with `" + t + "` for `options.emphasis`, expected `*`, or `_`");
	return t;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/character.js
function tr(e) {
	let t = e.codePointAt(0);
	return t === void 0 ? "" : String.fromCodePoint(t);
}
function A(e) {
	let t = e.codePointAt(e.length - 2);
	return t !== void 0 && t > 65535 ? e.slice(-2) : e.slice(-1);
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/encode-character-reference.js
function nr(e) {
	return "&#x" + e.toString(16).toUpperCase() + ";";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/encode-info.js
function rr(e, t, n) {
	let r = x(e), i = x(t);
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
function ir(e) {
	if (e.charCodeAt(0) !== 60) return;
	let t = e.charCodeAt(1);
	if (t === 33) {
		let t = e.charCodeAt(2);
		return t === 45 ? 2 : t === 91 ? 5 : b(t) ? 4 : void 0;
	}
	if (t === 63) return 3;
	let n = t === 47, r = n ? 2 : 1, i = r, a = e.charCodeAt(i);
	if (!b(a)) return;
	for (; a === 45 || S(a);) a = e.charCodeAt(++i);
	let o = e.slice(r, i).toLowerCase();
	return !n && a !== 47 && p.includes(o) ? 1 : c.includes(o) ? 6 : 7;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/container-phrasing.js
var ar = /* @__PURE__ */ new Map([["*", !1], ["_", !0]]);
function or(e, t, n) {
	let r = /* @__PURE__ */ new Set();
	for (let i of e) {
		let e = n.get(i);
		if (e && i.attention && t.some((e) => e.attention === i.attention)) for (let t of e.tokens) r.add(t.attention);
	}
	let i = [];
	for (let t of e) t.attention && r.delete(t.attention) && i.push(t.attention);
	return i.reverse(), i;
}
function sr(e, t, n) {
	let r = [], i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = 0;
	for (; o < e.length;) {
		if (!e[o].attention) {
			o++;
			continue;
		}
		let s = e[o].value.charAt(0), c = ar.get(s), l = o + 1;
		for (; l < e.length && e[l].attention && e[l].value.charAt(0) === s;) l++;
		let u = o ? e[o - 1].value : t, d = x(u.charCodeAt(u.length - 1)), f = x((l < e.length ? e[l].value : n).charCodeAt(0)), p = !f || f === 2 && !!d, m = !d || d === 2 && !!f, h = {
			tokens: e.slice(o, l),
			markers: [],
			start: 0,
			end: 0,
			open: c ? p && (!!d || !m) : p,
			close: c ? m && (!!f || !p) : m,
			split: c !== void 0
		};
		for (let e of h.tokens) {
			i.set(e, [...h.tokens]), a.set(e, h);
			let t = e.value.length;
			for (; t--;) h.markers.push(e);
		}
		h.end = h.markers.length, r.push(h), o = l;
	}
	for (ur(r, i), o = -1; ++o < e.length;) {
		let t = i.get(e[o]);
		if (t) return {
			attention: or(e, t, a),
			index: o
		};
	}
}
function cr(e, t) {
	let n = e[t ? 0 : e.length - 1];
	if (!n || n.attention) return;
	let r = t ? tr(n.value) : A(n.value), i = nr(r.codePointAt(0));
	if (t) n.value = i + n.value.slice(r.length);
	else {
		let e = n.value.slice(0, n.value.length - r.length), t = 0;
		for (; e.charCodeAt(e.length - 1 - t) === 92;) t++;
		t % 2 && (e += "\\"), n.value = e + i;
	}
}
function lr(e, t, n, r, i) {
	for (let a of n.attention) {
		let o = t.get(a) || a.sequences[0];
		for (let s of a.sequences) {
			if (s === o) continue;
			let c = new Map(t);
			c.set(a, s);
			let l = gr(e, c, r, i), u = sr(l, r, i);
			if (!u || u.index > n.index) return {
				chosen: c,
				mistake: u,
				tokens: l
			};
		}
	}
}
function ur(e, t) {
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
function dr(e, t, n) {
	if (t.length === 0) throw Error("Cannot serialize `" + e + "` as attention without markers, expected one or more markers");
	if (n.length === 0) throw Error("Cannot serialize `" + e + "` as attention without sizes, expected one or more sizes");
	for (let t of n) if (!Number.isSafeInteger(t) || t < 1) throw Error("Cannot serialize `" + e + "` as attention with `" + t + "` as size, expected positive integer");
	let r = [];
	for (let i of t) {
		if (i.length !== 1) throw Error("Cannot serialize `" + e + "` as attention with `" + i + "` as marker, expected a single ascii character");
		if (!d(i.charCodeAt(0))) throw Error("Cannot serialize `" + e + "` as attention with `" + i + "` as marker, expected ascii punctuation");
		for (let e of n) r.push(i.repeat(e));
	}
	return r;
}
function fr(e, t, n) {
	let r = t.indexStack, i = e.children || [], a = [], o = -1, s = n.before;
	r.push(-1);
	let c = t.createTracker(n);
	for (; ++o < i.length;) {
		let l = i[o], u;
		if (r[r.length - 1] = o, o + 1 < i.length) {
			let n = t.handle.handlers[i[o + 1].type];
			n && n.peek && (n = n.peek), u = n ? tr(n(i[o + 1], e, t, {
				before: "",
				after: "",
				...c.current()
			})) : "";
		} else u = n.after;
		let d = a[a.length - 1];
		typeof d == "string" && (s === "\r" || s === "\n") && l.type === "html" && ir(l.value) !== 7 && (a[a.length - 1] = d.replace(/(\r?\n|\r)$/, " "), s = " ", c = t.createTracker(n), c.move(_r(a, n.before, n.after)));
		let f = t.handle.handlers[l.type];
		if (f && f.attention) {
			let e = pr(l, f.attention, t, c);
			if (!e) continue;
			a.push(e), s = A(e.sequences[0]);
		} else {
			let n = t.handle(l, e, t, {
				...c.current(),
				after: u,
				before: s
			});
			if (!n) continue;
			c.move(n), a.push(n), s = A(n);
		}
	}
	return r.pop(), a;
}
function pr(e, t, n, r) {
	let { construct: i, markers: a, sizes: o } = t(e, n), s = dr(e.type, a, o), c = s[0], l = n.enter(i), u = n.createTracker(r.current());
	u.move(c);
	let d = fr(e, n, {
		...u.current(),
		before: c,
		after: c
	});
	if (l(), d.length !== 0) return r.move(c), r.move(_r(d, c, c)), r.move(c), {
		children: d,
		sequences: s
	};
}
function mr(e, t, n, r) {
	let i = gr(e, t, n, r), a = sr(i, n, r);
	for (; a;) {
		let o = lr(e, t, a, n, r);
		if (!o) return;
		t = o.chosen, i = o.tokens, a = o.mistake;
	}
	return i;
}
function hr(e, t, n, r) {
	let i = n, a = -1;
	for (; ++a < e.length;) {
		let o = e[a];
		if (typeof o == "string") {
			i = "";
			continue;
		}
		let s = a === e.length - 1 ? r : "", c = o.sequences.find(function(t) {
			let r = t.charAt(0);
			return r !== i.charAt(0) && r !== s.charAt(0) || e.length === 1 && ar.has(r) && t.length > n.length;
		}) || o.sequences[0];
		c !== o.sequences[0] && t.set(o, c), hr(o.children, t, c, c), i = c;
	}
}
function gr(e, t, n, r) {
	let i = [], a, o = A(n), s = -1;
	for (; ++s < e.length;) {
		let n = e[s];
		if (typeof n == "string") {
			let e = {
				value: n,
				attention: void 0
			};
			a && a === tr(n) && cr([e], !0), a = void 0, i.push(e), e.value && (o = A(e.value));
			continue;
		}
		let c = t.get(n) || n.sequences[0], l = c.charAt(0), u = e[s + 1], d = o, f = tr(u === void 0 ? r : typeof u == "string" ? u : t.get(u) || u.sequences[0]), p = gr(n.children, t, c, c), m = p[0].value, h = rr(d.charCodeAt(d.length - 1), m.charCodeAt(0), l);
		h.inside && cr(p, !0);
		let g = A(p[p.length - 1].value), _ = rr(f.charCodeAt(0), g.charCodeAt(g.length - 1), l);
		_.inside && cr(p, !1), h.outside && d !== "\n" && d !== "\r" && cr(i, !1), _.outside && (a = f), i.push({
			value: c,
			attention: n
		}, ...p, {
			value: c,
			attention: n
		}), o = c.charAt(c.length - 1);
	}
	return i;
}
function _r(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	hr(e, r, t, n);
	let i = (r.size > 0 ? mr(e, r, t, n) : void 0) || mr(e, /* @__PURE__ */ new Map(), t, n) || gr(e, /* @__PURE__ */ new Map(), t, n), a = "";
	for (let e of i) a += e.value;
	return a;
}
vr.attention = yr, vr.peek = br;
function vr(e, t, n, r) {
	let i = n.enter("phrasing"), a = pr(e, yr, n, n.createTracker(r)), o = a ? _r([a], r.before, r.after) : "";
	return i(), o;
}
function yr(e, t) {
	return {
		construct: "emphasis",
		markers: er(t) === "*" ? ["*", "_"] : ["_", "*"],
		sizes: [1]
	};
}
function br(e, t, n) {
	return n.options.emphasis || "*";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/format-heading-as-setext.js
function xr(e, n) {
	let r = !1;
	return t(e, function(e) {
		if ("value" in e && /\r?\n|\r/.test(e.value) || e.type === "break") return r = !0, !1;
	}), !!((!e.depth || e.depth < 3) && le(e) && (n.options.setext || r));
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/heading.js
function Sr(e, t, n, r) {
	let i = Math.max(Math.min(6, e.depth || 1), 1), a = n.createTracker(r);
	if (xr(e, n)) {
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
	return (u === 9 || u === 32) && (l = nr(u) + l.slice(1)), l = l ? o + " " + l : o, n.options.closeAtx && (l += " " + o), c(), s(), l;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/html.js
Cr.peek = wr;
function Cr(e) {
	return e.value || "";
}
function wr() {
	return "<";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/image.js
Tr.peek = Er;
function Tr(e, t, n, r) {
	let i = Qn(n), a = i === "\"" ? "Quote" : "Apostrophe", o = n.enter("image"), s = n.enter("label"), c = n.createTracker(r), l = c.move("![");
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
function Er() {
	return "!";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/image-reference.js
Dr.peek = Or;
function Dr(e, t, n, r) {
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
function Or() {
	return "!";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/inline-code.js
kr.peek = Ar;
function kr(e, t, n) {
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
function Ar() {
	return "`";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/format-link-as-autolink.js
function jr(e, t) {
	let n = le(e);
	return !(t.options.resourceLink || !e.url || e.title || !e.children || e.children.length !== 1 || e.children[0].type !== "text" || n !== e.url && "mailto:" + n !== e.url || !/^[a-z][+\-.a-z]+:/i.test(e.url) || /[\0- <>\u007F]/.test(e.url));
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/link.js
Mr.peek = Nr;
function Mr(e, t, n, r) {
	let i = Qn(n), a = i === "\"" ? "Quote" : "Apostrophe", o = n.createTracker(r);
	if (jr(e, n)) {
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
function Nr(e, t, n) {
	return jr(e, n) ? "<" : "[";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/link-reference.js
Pr.peek = Fr;
function Pr(e, t, n, r) {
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
function Fr() {
	return "[";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-bullet.js
function Ir(e) {
	let t = e.options.bullet || "*";
	if (t !== "*" && t !== "+" && t !== "-") throw Error("Cannot serialize items with `" + t + "` for `options.bullet`, expected `*`, `+`, or `-`");
	return t;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-bullet-other.js
function Lr(e) {
	let t = Ir(e), n = e.options.bulletOther;
	if (!n) return t === "*" ? "-" : "*";
	if (n !== "*" && n !== "+" && n !== "-") throw Error("Cannot serialize items with `" + n + "` for `options.bulletOther`, expected `*`, `+`, or `-`");
	if (n === t) throw Error("Expected `bullet` (`" + t + "`) and `bulletOther` (`" + n + "`) to be different");
	return n;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-bullet-ordered.js
function Rr(e) {
	let t = e.options.bulletOrdered || ".";
	if (t !== "." && t !== ")") throw Error("Cannot serialize items with `" + t + "` for `options.bulletOrdered`, expected `.` or `)`");
	return t;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-rule.js
function zr(e) {
	let t = e.options.rule || "*";
	if (t !== "*" && t !== "-" && t !== "_") throw Error("Cannot serialize rules with `" + t + "` for `options.rule`, expected `*`, `-`, or `_`");
	return t;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/list.js
function Br(e, t, n, r) {
	let i = n.enter("list"), a = n.bulletCurrent, o = e.ordered ? Rr(n) : Ir(n), s = e.ordered ? o === "." ? ")" : "." : Lr(n), c = t && n.bulletLastUsed ? o === n.bulletLastUsed : !1;
	if (!e.ordered) {
		let t = e.children ? e.children[0] : void 0;
		if (o !== "*" && o !== "-" || !t || t.children && t.children[0] || n.stack[n.stack.length - 1] !== "list" || n.stack[n.stack.length - 2] !== "listItem" || n.stack[n.stack.length - 3] !== "list" || n.stack[n.stack.length - 4] !== "listItem" || n.indexStack[n.indexStack.length - 1] !== 0 || n.indexStack[n.indexStack.length - 2] !== 0 || n.indexStack[n.indexStack.length - 3] !== 0 || (c = !0), zr(n) === o && t) {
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
function Vr(e) {
	let t = e.options.listItemIndent || "one";
	if (t !== "tab" && t !== "one" && t !== "mixed") throw Error("Cannot serialize items with `" + t + "` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");
	return t;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/list-item.js
function Hr(e, t, n, r) {
	let i = Vr(n), a = n.bulletCurrent || Ir(n);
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
function Ur(e, t, n, r) {
	let i = n.enter("paragraph"), a = n.enter("phrasing"), o = n.containerPhrasing(e, r);
	return a(), i(), o;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/root.js
function Wr(e, t, n, r) {
	if (!e.children.some(function(e) {
		return ee(e);
	})) return n.containerFlow(e, r);
	let i = n.enter("phrasing"), a = n.containerPhrasing(e, r);
	return i(), a;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-strong.js
function Gr(e) {
	let t = e.options.strong || "*";
	if (t !== "*" && t !== "_") throw Error("Cannot serialize strong with `" + t + "` for `options.strong`, expected `*`, or `_`");
	return t;
}
Kr.attention = qr, Kr.peek = Jr;
function Kr(e, t, n, r) {
	let i = n.enter("phrasing"), a = pr(e, qr, n, n.createTracker(r)), o = a ? _r([a], r.before, r.after) : "";
	return i(), o;
}
function qr(e, t) {
	return {
		construct: "strong",
		markers: Gr(t) === "*" ? ["*", "_"] : ["_", "*"],
		sizes: [2]
	};
}
function Jr(e, t, n) {
	return n.options.strong || "*";
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/text.js
function Yr(e, t, n, r) {
	/* c8 ignore next -- parent always passed */
	let i = t ? t.children : [], a = n.indexStack[n.indexStack.length - 1];
	return n.safe(e.value, {
		...r,
		afterNode: i[a + 1],
		beforeNode: i[a - 1]
	});
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/util/check-rule-repetition.js
function Xr(e) {
	let t = e.options.ruleRepetition || 3;
	if (t < 3) throw Error("Cannot serialize rules with repetition `" + t + "` for `options.ruleRepetition`, expected `3` or more");
	return t;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/thematic-break.js
function Zr(e, t, n) {
	let r = (zr(n) + (n.options.ruleSpaces ? " " : "")).repeat(Xr(n));
	return n.options.ruleSpaces ? r.slice(0, -1) : r;
}
// node_modules/.pnpm/mdast-util-to-markdown@2.2.5/node_modules/mdast-util-to-markdown/lib/handle/index.js
var Qr = {
	blockquote: Un,
	break: qn,
	code: Xn,
	definition: $n,
	emphasis: vr,
	hardBreak: qn,
	heading: Sr,
	html: Cr,
	image: Tr,
	imageReference: Dr,
	inlineCode: kr,
	link: Mr,
	linkReference: Pr,
	list: Br,
	listItem: Hr,
	paragraph: Ur,
	root: Wr,
	strong: Kr,
	text: Yr,
	thematicBreak: Zr
};
// node_modules/.pnpm/mdast-util-gfm-table@2.0.0/node_modules/mdast-util-gfm-table/lib/index.js
function $r() {
	return {
		enter: {
			table: ei,
			tableData: ii,
			tableHeader: ii,
			tableRow: ni
		},
		exit: {
			codeText: ai,
			table: ti,
			tableData: ri,
			tableHeader: ri,
			tableRow: ri
		}
	};
}
function ei(e) {
	let t = e._align;
	this.enter({
		type: "table",
		align: t.map(function(e) {
			return e === "none" ? null : e;
		}),
		children: []
	}, e), this.data.inTable = !0;
}
function ti(e) {
	this.exit(e), this.data.inTable = void 0;
}
function ni(e) {
	this.enter({
		type: "tableRow",
		children: []
	}, e);
}
function ri(e) {
	this.exit(e);
}
function ii(e) {
	this.enter({
		type: "tableCell",
		children: []
	}, e);
}
function ai(e) {
	let t = this.resume();
	this.data.inTable && (t = t.replace(/\\([\\|])/g, oi));
	let n = this.stack[this.stack.length - 1];
	n.type, n.value = t, this.exit(e);
}
function oi(e, t) {
	return t === "|" ? t : e;
}
function si(e) {
	let t = e || {}, n = t.tableCellPadding, r = t.tablePipeAlign, i = t.stringLength, a = n ? " " : "|";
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
			inlineCode: f,
			table: o,
			tableCell: c,
			tableRow: s
		}
	};
	function o(e, t, n, r) {
		return l(u(e, n, r), e.align);
	}
	function s(e, t, n, r) {
		let i = l([d(e, n, r)]);
		return i.slice(0, i.indexOf("\n"));
	}
	function c(e, t, n, r) {
		let i = n.enter("tableCell"), o = n.enter("phrasing"), s = n.containerPhrasing(e, {
			...r,
			before: a,
			after: a
		});
		return o(), i(), s;
	}
	function l(e, t) {
		return Bn(e, {
			align: t,
			alignDelimiters: r,
			padding: n,
			stringLength: i
		});
	}
	function u(e, t, n) {
		let r = e.children, i = -1, a = [], o = t.enter("table");
		for (; ++i < r.length;) a[i] = d(r[i], t, n);
		return o(), a;
	}
	function d(e, t, n) {
		let r = e.children, i = -1, a = [], o = t.enter("tableRow");
		for (; ++i < r.length;) a[i] = c(r[i], e, t, n);
		return o(), a;
	}
	function f(e, t, n) {
		let r = Qr.inlineCode(e, t, n);
		return n.stack.includes("tableCell") && (r = r.replace(/\|/g, "\\$&")), r;
	}
}
// node_modules/.pnpm/mdast-util-gfm-task-list-item@2.0.0/node_modules/mdast-util-gfm-task-list-item/lib/index.js
function ci() {
	return { exit: {
		taskListCheckValueChecked: ui,
		taskListCheckValueUnchecked: ui,
		paragraph: di
	} };
}
function li() {
	return {
		unsafe: [{
			atBreak: !0,
			character: "-",
			after: "[:|-]"
		}],
		handlers: { listItem: fi }
	};
}
function ui(e) {
	let t = this.stack[this.stack.length - 2];
	t.type, t.checked = e.type === "taskListCheckValueChecked";
}
function di(e) {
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
function fi(e, t, n, r) {
	let i = e.children[0], a = typeof e.checked == "boolean" && i && i.type === "paragraph", o = "[" + (e.checked ? "x" : " ") + "] ", s = n.createTracker(r);
	a && s.move(o);
	let c = Qr.listItem(e, t, n, {
		...r,
		...s.current()
	});
	return a && (c = c.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/, l)), c;
	function l(e) {
		return e + o;
	}
}
// node_modules/.pnpm/mdast-util-gfm@3.1.0/node_modules/mdast-util-gfm/lib/index.js
function pi() {
	return [
		nn(),
		Dn(),
		Mn(),
		$r(),
		ci()
	];
}
function mi(e) {
	return { extensions: [
		rn(),
		On(e),
		Nn(),
		si(e),
		li()
	] };
}
// node_modules/.pnpm/micromark-extension-gfm-autolink-literal@2.1.0/node_modules/micromark-extension-gfm-autolink-literal/lib/syntax.js
var hi = {
	tokenize: Ei,
	partial: !0
}, gi = {
	tokenize: Di,
	partial: !0
}, _i = {
	tokenize: Oi,
	partial: !0
}, vi = {
	tokenize: ki,
	partial: !0
}, yi = {
	tokenize: Ai,
	partial: !0
}, bi = {
	name: "wwwAutolink",
	tokenize: wi,
	previous: ji
}, xi = {
	name: "protocolAutolink",
	tokenize: Ti,
	previous: Mi
}, j = {
	name: "emailAutolink",
	tokenize: Ci,
	previous: Ni
}, M = {};
function Si() {
	return { text: M };
}
for (var N = 48; N < 123;) M[N] = j, N++, N === 58 ? N = 65 : N === 91 && (N = 97);
M[43] = j, M[45] = j, M[46] = j, M[95] = j, M[72] = [j, xi], M[104] = [j, xi], M[87] = [j, bi], M[119] = [j, bi];
function Ci(e, t, n) {
	let r = this, i, a;
	return o;
	function o(t) {
		return !Pi(t) || !Ni.call(r, r.previous) || Fi(r.events) ? n(t) : (e.enter("literalAutolink"), e.enter("literalAutolinkEmail"), s(t));
	}
	function s(t) {
		return Pi(t) ? (e.consume(t), s) : t === 64 ? (e.consume(t), c) : n(t);
	}
	function c(t) {
		return t === 46 ? e.check(yi, u, l)(t) : t === 45 || t === 95 || S(t) ? (a = !0, e.consume(t), c) : u(t);
	}
	function l(t) {
		return e.consume(t), i = !0, c;
	}
	function u(o) {
		return a && i && b(r.previous) ? (e.exit("literalAutolinkEmail"), e.exit("literalAutolink"), t(o)) : n(o);
	}
}
function wi(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return t !== 87 && t !== 119 || !ji.call(r, r.previous) || Fi(r.events) ? n(t) : (e.enter("literalAutolink"), e.enter("literalAutolinkWww"), e.check(hi, e.attempt(gi, e.attempt(_i, a), n), n)(t));
	}
	function a(n) {
		return e.exit("literalAutolinkWww"), e.exit("literalAutolink"), t(n);
	}
}
function Ti(e, t, n) {
	let r = this, i = "", a = !1;
	return s;
	function s(t) {
		return (t === 72 || t === 104) && Mi.call(r, r.previous) && !Fi(r.events) ? (e.enter("literalAutolink"), e.enter("literalAutolinkHttp"), i += String.fromCodePoint(t), e.consume(t), c) : n(t);
	}
	function c(t) {
		if (b(t) && i.length < 5) return i += String.fromCodePoint(t), e.consume(t), c;
		if (t === 58) {
			let n = i.toLowerCase();
			if (n === "http" || n === "https") return e.consume(t), l;
		}
		return n(t);
	}
	function l(t) {
		return t === 47 ? (e.consume(t), a ? d : (a = !0, l)) : n(t);
	}
	function d(t) {
		return t === null || o(t) || u(t) || T(t) || C(t) ? n(t) : e.attempt(gi, e.attempt(_i, f), n)(t);
	}
	function f(n) {
		return e.exit("literalAutolinkHttp"), e.exit("literalAutolink"), t(n);
	}
}
function Ei(e, t, n) {
	let r = 0;
	return i;
	function i(t) {
		return (t === 87 || t === 119) && r < 3 ? (r++, e.consume(t), i) : t === 46 && r === 3 ? (e.consume(t), a) : n(t);
	}
	function a(e) {
		return e === null ? n(e) : t(e);
	}
}
function Di(e, t, n) {
	let r, i, a;
	return o;
	function o(t) {
		return t === 46 || t === 95 ? e.check(vi, c, s)(t) : t === null || u(t) || T(t) || t !== 45 && C(t) ? c(t) : (a = !0, e.consume(t), o);
	}
	function s(t) {
		return t === 95 ? r = !0 : (i = r, r = void 0), e.consume(t), o;
	}
	function c(e) {
		return i || r || !a ? n(e) : t(e);
	}
}
function Oi(e, t) {
	let n = 0, r = 0;
	return i;
	function i(o) {
		return o === 40 ? (n++, e.consume(o), i) : o === 41 && r < n ? a(o) : o === 33 || o === 34 || o === 38 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 60 || o === 63 || o === 93 || o === 95 || o === 126 ? e.check(vi, t, a)(o) : o === null || u(o) || T(o) ? t(o) : (e.consume(o), i);
	}
	function a(t) {
		return t === 41 && r++, e.consume(t), i;
	}
}
function ki(e, t, n) {
	return r;
	function r(o) {
		return o === 33 || o === 34 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 63 || o === 95 || o === 126 ? (e.consume(o), r) : o === 38 ? (e.consume(o), a) : o === 93 ? (e.consume(o), i) : o === 60 || o === null || u(o) || T(o) ? t(o) : n(o);
	}
	function i(e) {
		return e === null || e === 40 || e === 91 || u(e) || T(e) ? t(e) : r(e);
	}
	function a(e) {
		return b(e) ? o(e) : n(e);
	}
	function o(t) {
		return t === 59 ? (e.consume(t), r) : b(t) ? (e.consume(t), o) : n(t);
	}
}
function Ai(e, t, n) {
	return r;
	function r(t) {
		return e.consume(t), i;
	}
	function i(e) {
		return S(e) ? n(e) : t(e);
	}
}
function ji(e) {
	return e === null || e === 40 || e === 42 || e === 95 || e === 91 || e === 93 || e === 126 || u(e);
}
function Mi(e) {
	return !b(e);
}
function Ni(e) {
	return !(e === 47 || Pi(e));
}
function Pi(e) {
	return e === 43 || e === 45 || e === 46 || e === 95 || S(e);
}
function Fi(e) {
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
var Ii = {
	tokenize: Wi,
	partial: !0
};
function Li() {
	return {
		document: { 91: {
			name: "gfmFootnoteDefinition",
			tokenize: Vi,
			continuation: { tokenize: Hi },
			exit: Ui
		} },
		text: {
			91: {
				name: "gfmFootnoteCall",
				tokenize: Bi
			},
			93: {
				name: "gfmPotentialFootnoteCall",
				add: "after",
				tokenize: Ri,
				resolveTo: zi
			}
		}
	};
}
function Ri(e, t, n) {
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
		let s = v(r.sliceSerialize({
			start: o.end,
			end: r.now()
		}));
		return s.codePointAt(0) !== 94 || !a.includes(s.slice(1)) ? n(i) : (e.enter("gfmFootnoteCallLabelMarker"), e.consume(i), e.exit("gfmFootnoteCallLabelMarker"), t(i));
	}
}
function zi(e, t) {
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
function Bi(e, t, n) {
	let r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), a = 0, o;
	return s;
	function s(t) {
		return e.enter("gfmFootnoteCall"), e.enter("gfmFootnoteCallLabelMarker"), e.consume(t), e.exit("gfmFootnoteCallLabelMarker"), c;
	}
	function c(t) {
		return t === 94 ? (e.enter("gfmFootnoteCallMarker"), e.consume(t), e.exit("gfmFootnoteCallMarker"), e.enter("gfmFootnoteCallString"), e.enter("chunkString").contentType = "string", l) : n(t);
	}
	function l(s) {
		if (a > 999 || s === 93 && !o || s === null || s === 91 || u(s)) return n(s);
		if (s === 93) {
			e.exit("chunkString");
			let a = e.exit("gfmFootnoteCallString");
			return i.includes(v(r.sliceSerialize(a))) ? (e.enter("gfmFootnoteCallLabelMarker"), e.consume(s), e.exit("gfmFootnoteCallLabelMarker"), e.exit("gfmFootnoteCall"), t) : n(s);
		}
		return u(s) || (o = !0), a++, e.consume(s), s === 92 ? d : l;
	}
	function d(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), a++, l) : l(t);
	}
}
function Vi(e, t, n) {
	let r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), a, o = 0, c;
	return l;
	function l(t) {
		return e.enter("gfmFootnoteDefinition")._container = !0, e.enter("gfmFootnoteDefinitionLabel"), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionLabelMarker"), d;
	}
	function d(t) {
		return t === 94 ? (e.enter("gfmFootnoteDefinitionMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionMarker"), e.enter("gfmFootnoteDefinitionLabelString"), e.enter("chunkString").contentType = "string", f) : n(t);
	}
	function f(t) {
		if (o > 999 || t === 93 && !c || t === null || t === 91 || u(t)) return n(t);
		if (t === 93) {
			e.exit("chunkString");
			let n = e.exit("gfmFootnoteDefinitionLabelString");
			return a = v(r.sliceSerialize(n)), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionLabelMarker"), e.exit("gfmFootnoteDefinitionLabel"), m;
		}
		return u(t) || (c = !0), o++, e.consume(t), t === 92 ? p : f;
	}
	function p(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), o++, f) : f(t);
	}
	function m(t) {
		return t === 58 ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), i.includes(a) || i.push(a), s(e, h, "gfmFootnoteDefinitionWhitespace")) : n(t);
	}
	function h(e) {
		return t(e);
	}
}
function Hi(e, t, n) {
	return e.check(ge, t, e.attempt(Ii, t, n));
}
function Ui(e) {
	e.exit("gfmFootnoteDefinition");
}
function Wi(e, t, n) {
	let r = this;
	return s(e, i, "gfmFootnoteDefinitionIndent", 5);
	function i(e) {
		let i = r.events[r.events.length - 1];
		return i && i[1].type === "gfmFootnoteDefinitionIndent" && i[2].sliceSerialize(i[1], !0).length === 4 ? t(e) : n(e);
	}
}
// node_modules/.pnpm/micromark-extension-gfm-strikethrough@2.1.0/node_modules/micromark-extension-gfm-strikethrough/lib/syntax.js
function Gi(e) {
	let t = (e || {}).singleTilde, n = {
		name: "strikethrough",
		tokenize: a,
		resolveAll: i
	};
	return t ??= !0, {
		text: { 126: n },
		insideSpan: { null: [n] },
		attentionMarkers: { null: [126] }
	};
	function i(e, t) {
		let n = -1;
		for (; ++n < e.length;) if (e[n][0] === "enter" && e[n][1].type === "strikethroughSequenceTemporary" && e[n][1]._close) {
			let i = n;
			for (; i--;) if (e[i][0] === "exit" && e[i][1].type === "strikethroughSequenceTemporary" && e[i][1]._open && e[n][1].end.offset - e[n][1].start.offset === e[i][1].end.offset - e[i][1].start.offset) {
				e[n][1].type = "strikethroughSequence", e[i][1].type = "strikethroughSequence";
				let a = {
					type: "strikethrough",
					start: Object.assign({}, e[i][1].start),
					end: Object.assign({}, e[n][1].end)
				}, o = {
					type: "strikethroughText",
					start: Object.assign({}, e[i][1].end),
					end: Object.assign({}, e[n][1].start)
				}, s = [
					[
						"enter",
						a,
						t
					],
					[
						"enter",
						e[i][1],
						t
					],
					[
						"exit",
						e[i][1],
						t
					],
					[
						"enter",
						o,
						t
					]
				], c = t.parser.constructs.insideSpan.null;
				c && ie(s, s.length, 0, r(c, e.slice(i + 1, n), t)), ie(s, s.length, 0, [
					[
						"exit",
						o,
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
						a,
						t
					]
				]), ie(e, i - 1, n - i + 3, s), n = i + s.length - 2;
				break;
			}
		}
		for (n = -1; ++n < e.length;) e[n][1].type === "strikethroughSequenceTemporary" && (e[n][1].type = "data");
		return e;
	}
	function a(e, n, r) {
		let i = this.previous, a = this.events, o = 0;
		return s;
		function s(t) {
			return i === 126 && a[a.length - 1][1].type !== "characterEscape" ? r(t) : (e.enter("strikethroughSequenceTemporary"), c(t));
		}
		function c(a) {
			let s = x(i);
			if (a === 126) return o > 1 ? r(a) : (e.consume(a), o++, c);
			if (o < 2 && !t) return r(a);
			let l = e.exit("strikethroughSequenceTemporary"), u = x(a);
			return l._open = !u || u === 2 && !!s, l._close = !s || s === 2 && !!u, n(a);
		}
	}
}
// node_modules/.pnpm/micromark-extension-gfm-table@2.1.2/node_modules/micromark-extension-gfm-table/lib/edit-map.js
var Ki = class {
	constructor() {
		this.map = [], this.index = /* @__PURE__ */ new Map();
	}
	add(e, t, n) {
		qi(this, e, t, n);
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
function qi(e, t, n, r) {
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
function Ji(e, t) {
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
function Yi() {
	return { flow: { null: {
		name: "table",
		tokenize: Xi,
		resolveAll: Zi
	} } };
}
function Xi(e, t, n) {
	let r = this, i = 0, a = 0, o;
	return c;
	function c(e) {
		let t = r.events.length - 1;
		for (; t > -1;) {
			let { type: e } = r.events[t][1];
			if (e === "lineEnding" || e === "linePrefix") t--;
			else break;
		}
		let i = t > -1 ? r.events[t][1].type : null, a = i === "tableHead" || i === "tableRow" ? S : l;
		return a === S && r.parser.lazy[r.now().line] ? n(e) : a(e);
	}
	function l(t) {
		return e.enter("tableHead"), e.enter("tableRow"), d(t);
	}
	function d(e) {
		return e === 124 || (o = !0, a += 1), f(e);
	}
	function f(t) {
		return t === null ? n(t) : fe(t) ? a > 1 ? (a = 0, r.interrupt = !0, e.exit("tableRow"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), h) : n(t) : w(t) ? s(e, f, "whitespace")(t) : (a += 1, o && (o = !1, i += 1), t === 124 ? (e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), o = !0, f) : (e.enter("data"), p(t)));
	}
	function p(t) {
		return t === null || t === 124 || u(t) ? (e.exit("data"), f(t)) : (e.consume(t), t === 92 ? m : p);
	}
	function m(t) {
		return t === 92 || t === 124 ? (e.consume(t), p) : p(t);
	}
	function h(t) {
		return r.interrupt = !1, r.parser.lazy[r.now().line] ? n(t) : (e.enter("tableDelimiterRow"), o = !1, w(t) ? s(e, g, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : g(t));
	}
	function g(t) {
		return t === 45 || t === 58 ? ee(t) : t === 124 ? (o = !0, e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), _) : x(t);
	}
	function _(t) {
		return w(t) ? s(e, ee, "whitespace")(t) : ee(t);
	}
	function ee(t) {
		return t === 58 ? (a += 1, o = !0, e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), v) : t === 45 ? (a += 1, v(t)) : t === null || fe(t) ? te(t) : x(t);
	}
	function v(t) {
		return t === 45 ? (e.enter("tableDelimiterFiller"), y(t)) : x(t);
	}
	function y(t) {
		return t === 45 ? (e.consume(t), y) : t === 58 ? (o = !0, e.exit("tableDelimiterFiller"), e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), b) : (e.exit("tableDelimiterFiller"), b(t));
	}
	function b(t) {
		return w(t) ? s(e, te, "whitespace")(t) : te(t);
	}
	function te(n) {
		return n === 124 ? g(n) : n === null || fe(n) ? !o || i !== a ? x(n) : (e.exit("tableDelimiterRow"), e.exit("tableHead"), t(n)) : x(n);
	}
	function x(e) {
		return n(e);
	}
	function S(t) {
		return e.enter("tableRow"), C(t);
	}
	function C(n) {
		return n === 124 ? (e.enter("tableCellDivider"), e.consume(n), e.exit("tableCellDivider"), C) : n === null || fe(n) ? (e.exit("tableRow"), t(n)) : w(n) ? s(e, C, "whitespace")(n) : (e.enter("data"), T(n));
	}
	function T(t) {
		return t === null || t === 124 || u(t) ? (e.exit("data"), C(t)) : (e.consume(t), t === 92 ? ne : T);
	}
	function ne(t) {
		return t === 92 || t === 124 ? (e.consume(t), T) : T(t);
	}
}
function Zi(e, t) {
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
	], s = !1, c = 0, l, u, d, f = new Ki();
	for (; ++n < e.length;) {
		let p = e[n], m = p[1];
		p[0] === "enter" ? m.type === "tableHead" ? (s = !1, c !== 0 && ($i(f, t, c, l, u), u = void 0, c = 0), l = {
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
		]])), i = m.type === "tableDelimiterRow" ? 2 : u ? 3 : 1) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") ? (r = !1, o[2] === 0 && (a[1] !== 0 && (o[0] = o[1], d = Qi(f, t, a, i, void 0, d), a = [
			0,
			0,
			0,
			0
		]), o[2] = n)) : m.type === "tableCellDivider" && (r ? r = !1 : (a[1] !== 0 && (o[0] = o[1], d = Qi(f, t, a, i, void 0, d)), a = o, o = [
			a[1],
			n,
			0,
			0
		])) : m.type === "tableHead" ? (s = !0, c = n) : m.type === "tableRow" || m.type === "tableDelimiterRow" ? (c = n, a[1] === 0 ? o[1] !== 0 && (d = Qi(f, t, o, i, n, d)) : (o[0] = o[1], d = Qi(f, t, a, i, n, d)), i = 0) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") && (o[3] = n);
	}
	for (c !== 0 && $i(f, t, c, l, u), f.consume(t.events), n = -1; ++n < t.events.length;) {
		let e = t.events[n];
		e[0] === "enter" && e[1].type === "table" && (e[1]._align = Ji(t.events, n));
	}
	return e;
}
function Qi(e, t, n, r, i, a) {
	let o = r === 1 ? "tableHeader" : r === 2 ? "tableDelimiter" : "tableData";
	n[0] !== 0 && (a.end = Object.assign({}, ea(t.events, n[0])), e.add(n[0], 0, [[
		"exit",
		a,
		t
	]]));
	let s = ea(t.events, n[1]);
	if (a = {
		type: o,
		start: Object.assign({}, s),
		end: Object.assign({}, s)
	}, e.add(n[1], 0, [[
		"enter",
		a,
		t
	]]), n[2] !== 0) {
		let i = ea(t.events, n[2]), a = ea(t.events, n[3]), o = {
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
	return i !== void 0 && (a.end = Object.assign({}, ea(t.events, i)), e.add(i, 0, [[
		"exit",
		a,
		t
	]]), a = void 0), a;
}
function $i(e, t, n, r, i) {
	let a = [], o = ea(t.events, n);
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
function ea(e, t) {
	let n = e[t], r = n[0] === "enter" ? "start" : "end";
	return n[1][r];
}
// node_modules/.pnpm/micromark-extension-gfm-task-list-item@2.1.0/node_modules/micromark-extension-gfm-task-list-item/lib/syntax.js
var ta = {
	name: "tasklistCheck",
	tokenize: ra
};
function na() {
	return { text: { 91: ta } };
}
function ra(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return r.previous !== null || !r._gfmTasklistFirstContentOfListItem ? n(t) : (e.enter("taskListCheck"), e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), a);
	}
	function a(t) {
		return u(t) ? (e.enter("taskListCheckValueUnchecked"), e.consume(t), e.exit("taskListCheckValueUnchecked"), o) : t === 88 || t === 120 ? (e.enter("taskListCheckValueChecked"), e.consume(t), e.exit("taskListCheckValueChecked"), o) : n(t);
	}
	function o(t) {
		return t === 93 ? (e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), e.exit("taskListCheck"), s) : n(t);
	}
	function s(r) {
		return fe(r) ? t(r) : w(r) ? e.check({ tokenize: ia }, t, n)(r) : n(r);
	}
}
function ia(e, t, n) {
	return s(e, r, "whitespace");
	function r(e) {
		return e === null ? n(e) : t(e);
	}
}
// node_modules/.pnpm/micromark-extension-gfm@3.0.0/node_modules/micromark-extension-gfm/index.js
function aa(t) {
	return e([
		Si(),
		Li(),
		Gi(t),
		Yi(),
		na()
	]);
}
// node_modules/.pnpm/remark-gfm@4.0.1/node_modules/remark-gfm/lib/index.js
var oa = {};
function sa(e) {
	let t = this, n = e || oa, r = t.data(), i = r.micromarkExtensions ||= [], a = r.fromMarkdownExtensions ||= [], o = r.toMarkdownExtensions ||= [];
	i.push(aa(n)), a.push(pi()), o.push(mi(n));
}
// node_modules/.pnpm/@milkdown+preset-gfm@7.23.0/node_modules/@milkdown/preset-gfm/lib/index.js
function P(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/preset-gfm",
		...t
	} }), e;
}
var ca = be("strike_through");
P(ca, {
	displayName: "Attr<strikethrough>",
	group: "Strikethrough"
});
var la = ve("strike_through", (e) => ({
	parseDOM: [{ tag: "del" }, {
		style: "text-decoration",
		getAttrs: (e) => e === "line-through"
	}],
	toDOM: (t) => ["del", e.get(ca.key)(t)],
	parseMarkdown: {
		match: (e) => e.type === "delete",
		runner: (e, t, n) => {
			e.openMark(n), e.next(t.children), e.closeMark(n);
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === "strike_through",
		runner: (e, t) => {
			e.withMark(t, "delete");
		}
	}
}));
P(la.mark, {
	displayName: "MarkSchema<strikethrough>",
	group: "Strikethrough"
}), P(la.ctx, {
	displayName: "MarkSchemaCtx<strikethrough>",
	group: "Strikethrough"
});
var ua = D("ToggleStrikeThrough", (e) => () => me(la.type(e)));
P(ua, {
	displayName: "Command<ToggleStrikethrough>",
	group: "Strikethrough"
});
var da = Te((e) => a(/(?<![\w:/])(~{1,2})(.+?)\1(?!\w|\/)$/, la.type(e)));
P(da, {
	displayName: "InputRule<strikethrough>",
	group: "Strikethrough"
});
var fa = we("strikeThroughKeymap", { ToggleStrikethrough: {
	shortcuts: "Mod-Alt-x",
	command: (e) => {
		let t = e.get(se);
		return () => t.call(ua.key);
	}
} });
P(fa.ctx, {
	displayName: "KeymapCtx<strikethrough>",
	group: "Strikethrough"
}), P(fa.shortcuts, {
	displayName: "Keymap<strikethrough>",
	group: "Strikethrough"
});
function pa(e, t) {
	let n = t.content.firstChild;
	if (t.childCount !== 1 || n?.type.name !== "paragraph") {
		e.next(t.content);
		return;
	}
	let r = n.lastChild, i = r?.type.name === "hardbreak" ? n.content.cut(0, n.content.size - r.nodeSize) : n.content;
	e.next(i);
}
var ma = it({
	tableGroup: "block",
	cellContent: "paragraph",
	cellAttributes: { alignment: {
		default: "left",
		getFromDOM: (e) => e.style.textAlign || "left",
		setDOMAttr: (e, t) => {
			t.style = `text-align: ${e || "left"}`;
		}
	} }
}), F = E("table", () => ({
	...ma.table,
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
P(F.node, {
	displayName: "NodeSchema<table>",
	group: "Table"
}), P(F.ctx, {
	displayName: "NodeSchemaCtx<table>",
	group: "Table"
});
var ha = E("table_header_row", () => ({
	...ma.table_row,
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
P(ha.node, {
	displayName: "NodeSchema<tableHeaderRow>",
	group: "Table"
}), P(ha.ctx, {
	displayName: "NodeSchemaCtx<tableHeaderRow>",
	group: "Table"
});
var I = E("table_row", () => ({
	...ma.table_row,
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
P(I.node, {
	displayName: "NodeSchema<tableRow>",
	group: "Table"
}), P(I.ctx, {
	displayName: "NodeSchemaCtx<tableRow>",
	group: "Table"
});
var ga = E("table_cell", () => ({
	...ma.table_cell,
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
			e.openNode("tableCell"), pa(e, t), e.closeNode();
		}
	}
}));
P(ga.node, {
	displayName: "NodeSchema<tableCell>",
	group: "Table"
}), P(ga.ctx, {
	displayName: "NodeSchemaCtx<tableCell>",
	group: "Table"
});
var L = E("table_header", () => ({
	...ma.table_header,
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
			e.openNode("tableCell"), pa(e, t), e.closeNode();
		}
	}
}));
P(L.node, {
	displayName: "NodeSchema<tableHeader>",
	group: "Table"
}), P(L.ctx, {
	displayName: "NodeSchemaCtx<tableHeader>",
	group: "Table"
});
function _a(e, t = 3, n = 3) {
	let r = Array(n).fill(0).map(() => ga.type(e).createAndFill()), i = Array(n).fill(0).map(() => L.type(e).createAndFill()), a = Array(t).fill(0).map((t, n) => n === 0 ? ha.type(e).create(null, i) : I.type(e).create(null, r));
	return F.type(e).create(null, a);
}
function va(e) {
	return (t, r) => (i) => {
		r ??= i.selection.from;
		let a = i.doc.resolve(r), o = n((e) => e.type.name === "table")(a), s = o ? {
			node: o.node,
			from: o.start
		} : void 0, c = e === "row";
		if (s) {
			let e = Ze.get(s.node);
			if (t >= 0 && t < (c ? e.height : e.width)) {
				let n = e.positionAt(c ? t : e.height - 1, c ? e.width - 1 : t, s.node), r = i.doc.resolve(s.from + n), a = c ? tt.rowSelection : tt.colSelection, o = e.positionAt(c ? t : 0, c ? 0 : t, s.node), l = i.doc.resolve(s.from + o);
				return f(i.setSelection(a(r, l)));
			}
		}
		return i;
	};
}
var ya = va("row"), ba = va("col");
function xa(e, t, { map: n, tableStart: r, table: i }, a) {
	let o = Array(a).fill(0).reduce((e, t, n) => e + i.child(n).nodeSize, r), s = Array(n.width).fill(0).map((t, r) => {
		let a = i.nodeAt(n.map[r]);
		return ga.type(e).createAndFill({ alignment: a?.attrs.alignment });
	});
	return t.insert(o, I.type(e).create(null, s)), t;
}
function Sa(e) {
	let t = We(e.$from);
	if (!t) return;
	let n = Ze.get(t.node);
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
function Ca(e) {
	let t = Sa(e.selection);
	if (t && t[0]) {
		let n = e.doc.resolve(t[0].pos), r = t[t.length - 1];
		if (r) {
			let t = e.doc.resolve(r.pos);
			return f(e.setSelection(new tt(t, n)));
		}
	}
	return e;
}
var wa = D("GoToPrevTableCell", () => () => Ge(-1));
P(wa, {
	displayName: "Command<goToPrevTableCellCommand>",
	group: "Table"
});
var Ta = D("GoToNextTableCell", () => () => Ge(1));
P(Ta, {
	displayName: "Command<goToNextTableCellCommand>",
	group: "Table"
});
var Ea = D("ExitTable", (e) => () => (t, n) => {
	if (!Qe(t)) return !1;
	let { $head: r } = t.selection, i = te(r, F.type(e));
	if (!i) return !1;
	let { to: a } = i, o = t.tr.replaceWith(a, a, ze.type(e).createAndFill());
	return o.setSelection(re.near(o.doc.resolve(a), 1)).scrollIntoView(), n?.(o), !0;
});
P(Ea, {
	displayName: "Command<breakTableCommand>",
	group: "Table"
});
var Da = D("InsertTable", (e) => ({ row: t, col: n } = {}) => (r, i) => {
	let { selection: a, tr: o } = r, { from: s } = a, c = _a(e, t, n), l = o.replaceSelectionWith(c), u = re.findFrom(l.doc.resolve(s), 1, !0);
	return u && l.setSelection(u), i?.(l), !0;
});
P(Da, {
	displayName: "Command<insertTableCommand>",
	group: "Table"
});
var Oa = D("MoveRow", () => ({ from: e, to: t, pos: n } = {}) => qe({
	from: e ?? 0,
	to: t ?? 0,
	pos: n
}));
P(Oa, {
	displayName: "Command<moveRowCommand>",
	group: "Table"
});
var ka = D("MoveCol", () => ({ from: e, to: t, pos: n } = {}) => Xe({
	from: e ?? 0,
	to: t ?? 0,
	pos: n
}));
P(ka, {
	displayName: "Command<moveColCommand>",
	group: "Table"
});
var Aa = D("SelectRow", () => (e = { index: 0 }) => (t, n) => {
	let { tr: r } = t;
	return !!n?.(ya(e.index, e.pos)(r));
});
P(Aa, {
	displayName: "Command<selectRowCommand>",
	group: "Table"
});
var ja = D("SelectCol", () => (e = { index: 0 }) => (t, n) => {
	let { tr: r } = t;
	return !!n?.(ba(e.index, e.pos)(r));
});
P(ja, {
	displayName: "Command<selectColCommand>",
	group: "Table"
});
var Ma = D("SelectTable", () => () => (e, t) => {
	let { tr: n } = e;
	return !!t?.(Ca(n));
});
P(Ma, {
	displayName: "Command<selectTableCommand>",
	group: "Table"
});
var Na = D("DeleteSelectedCells", () => () => (e, t) => {
	let { selection: n } = e;
	if (!(n instanceof tt)) return !1;
	let r = n.isRowSelection(), i = n.isColSelection();
	return r && i ? nt(e, t) : i ? Ue(e, t) : Ye(e, t);
});
P(Na, {
	displayName: "Command<deleteSelectedCellsCommand>",
	group: "Table"
});
var Pa = D("AddColBefore", () => () => Je);
P(Pa, {
	displayName: "Command<addColBeforeCommand>",
	group: "Table"
});
var Fa = D("AddColAfter", () => () => $e);
P(Fa, {
	displayName: "Command<addColAfterCommand>",
	group: "Table"
});
var Ia = D("AddRowBefore", (e) => () => (t, n) => {
	if (!Qe(t)) return !1;
	if (n) {
		let r = Ke(t);
		n(xa(e, t.tr, r, r.top));
	}
	return !0;
});
P(Ia, {
	displayName: "Command<addRowBeforeCommand>",
	group: "Table"
});
var La = D("AddRowAfter", (e) => () => (t, n) => {
	if (!Qe(t)) return !1;
	if (n) {
		let r = Ke(t);
		n(xa(e, t.tr, r, r.bottom));
	}
	return !0;
});
P(La, {
	displayName: "Command<addRowAfterCommand>",
	group: "Table"
});
var Ra = D("SetAlign", () => (e = "left") => He("alignment", e));
P(Ra, {
	displayName: "Command<setAlignCommand>",
	group: "Table"
});
var za = Te((e) => new l(/^\|(?<col>\d+)[xX](?<row>\d+)\|\s$/, (t, n, r, i) => {
	let a = t.doc.resolve(r);
	if (!a.node(-1).canReplaceWith(a.index(-1), a.indexAfter(-1), F.type(e))) return null;
	let o = _a(e, Math.max(Number(n.groups?.row ?? 0), 2), Number(n.groups?.col)), s = t.tr.replaceRangeWith(r, i, o);
	return s.setSelection(he.create(s.doc, r + 3)).scrollIntoView();
}));
P(za, {
	displayName: "InputRule<insertTableInputRule>",
	group: "Table"
});
var Ba = xe((e) => ({ run: (t, n, r) => {
	if (r) return t;
	function i(t) {
		let n = t.childCount, r = t.lastChild?.childCount ?? 0;
		if (n === 0 || r === 0) return ze.type(e).create();
		let i = t.firstChild;
		if (!(r > 0 && i && i.childCount === 0)) return t;
		if (n >= 3) {
			let r = t.child(1), a = [];
			for (let t = 0; t < r.childCount; t++) {
				let n = r.child(t);
				a.push(L.type(e).create(n.attrs, n.content, n.marks));
			}
			let o = i.type.create(i.attrs, a), s = [];
			for (let e = 2; e < n; e++) s.push(t.child(e));
			return t.type.create(t.attrs, [o, ...s]);
		}
		let a = Array(r).fill(0).map(() => L.type(e).createAndFill()), o = new _(y.from(a), 0, 0), s = i.replace(0, 0, o);
		return t.replace(0, i.nodeSize, new _(y.from(s), 0, 0));
	}
	function a(t) {
		let n = I.type(e), r = [], a = [], o = !1;
		function s() {
			if (a.length === 0) return;
			let t = ha.type(e).createAndFill(), n = F.type(e).create(null, [t, ...a]);
			r.push(i(n)), a = [];
		}
		return t.forEach((e) => {
			e.type === n ? (o = !0, a.push(e)) : (s(), r.push(e));
		}), s(), o ? y.from(r) : t;
	}
	function o(t) {
		let n = a(t), r = n !== t, s = [];
		return n.forEach((t) => {
			if (t.type === F.type(e)) {
				let e = i(t);
				e !== t && (r = !0), s.push(e);
			} else if (t.childCount > 0) {
				let e = o(t.content);
				e === t.content ? s.push(t) : (r = !0, s.push(t.copy(e)));
			} else s.push(t);
		}), r ? y.from(s) : t;
	}
	function s(t) {
		let n = [], r = [];
		t.forEach((e) => r.push(e));
		for (let t = 0; t < r.length; t++) {
			let i = r[t], a = r[t + 1];
			i.type === ze.type(e) && i.content.size === 0 && a && a.type === F.type(e) || n.push(i);
		}
		return n.length < r.length ? y.from(n) : t;
	}
	let c = o(t.content);
	return c = s(c), new _(y.from(c), t.openStart, t.openEnd);
} }));
P(Ba, {
	displayName: "PasteRule<table>",
	group: "Table"
});
var Va = we("tableKeymap", {
	NextCell: {
		priority: 100,
		shortcuts: ["Mod-]", "Tab"],
		command: (e) => {
			let t = e.get(se);
			return () => t.call(Ta.key);
		}
	},
	PrevCell: {
		shortcuts: ["Mod-[", "Shift-Tab"],
		command: (e) => {
			let t = e.get(se);
			return () => t.call(wa.key);
		}
	},
	ExitTable: {
		shortcuts: ["Mod-Enter", "Enter"],
		command: (e) => {
			let t = e.get(se);
			return () => t.call(Ea.key);
		}
	}
});
P(Va.ctx, {
	displayName: "KeymapCtx<table>",
	group: "Table"
}), P(Va.shortcuts, {
	displayName: "Keymap<table>",
	group: "Table"
});
var Ha = "footnote_definition", Ua = "footnoteDefinition", Wa = E("footnote_definition", () => ({
	group: "block",
	content: "block+",
	defining: !0,
	attrs: { label: {
		default: "",
		validate: "string"
	} },
	parseDOM: [{
		tag: `dl[data-type="${Ha}"]`,
		getAttrs: (e) => {
			if (!(e instanceof HTMLElement)) throw ne(e);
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
				"data-type": Ha
			},
			["dt", t],
			["dd", 0]
		];
	},
	parseMarkdown: {
		match: ({ type: e }) => e === Ua,
		runner: (e, t, n) => {
			e.openNode(n, { label: t.label }).next(t.children).closeNode();
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === Ha,
		runner: (e, t) => {
			e.openNode(Ua, void 0, {
				label: t.attrs.label,
				identifier: t.attrs.label
			}).next(t.content).closeNode();
		}
	}
}));
P(Wa.ctx, {
	displayName: "NodeSchemaCtx<footnodeDef>",
	group: "footnote"
}), P(Wa.node, {
	displayName: "NodeSchema<footnodeDef>",
	group: "footnote"
});
var Ga = "footnote_reference", Ka = E("footnote_reference", () => ({
	group: "inline",
	inline: !0,
	atom: !0,
	attrs: { label: {
		default: "",
		validate: "string"
	} },
	parseDOM: [{
		tag: `sup[data-type="${Ga}"]`,
		getAttrs: (e) => {
			if (!(e instanceof HTMLElement)) throw ne(e);
			return { label: e.dataset.label };
		}
	}],
	toDOM: (e) => {
		let t = e.attrs.label;
		return [
			"sup",
			{
				"data-label": t,
				"data-type": Ga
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
		match: (e) => e.type.name === Ga,
		runner: (e, t) => {
			e.addNode("footnoteReference", void 0, void 0, {
				label: t.attrs.label,
				identifier: t.attrs.label
			});
		}
	}
}));
P(Ka.ctx, {
	displayName: "NodeSchemaCtx<footnodeRef>",
	group: "footnote"
}), P(Ka.node, {
	displayName: "NodeSchema<footnodeRef>",
	group: "footnote"
});
var qa = Be.extendSchema((e) => (t) => {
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
				if (!(e instanceof HTMLElement)) throw ne(e);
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
P(qa.node, {
	displayName: "NodeSchema<taskListItem>",
	group: "ListItem"
}), P(qa.ctx, {
	displayName: "NodeSchemaCtx<taskListItem>",
	group: "ListItem"
});
var Ja = Te(() => new l(/^\[(?<checked>\s|x)\]\s$/, (e, t, n, r) => {
	let i = e.doc.resolve(n), a = 0, o = i.node(a);
	for (; o && o.type.name !== "list_item";) a--, o = i.node(a);
	if (!o || o.attrs.checked != null) return null;
	let s = t.groups?.checked === "x", c = i.before(a), l = e.tr;
	return l.deleteRange(n, r).setNodeMarkup(c, void 0, {
		...o.attrs,
		checked: s
	}), l;
}));
P(Ja, {
	displayName: "InputRule<wrapInTaskListInputRule>",
	group: "ListItem"
});
var Ya = [fa, Va].flat(), Xa = [za, Ja], Za = [da], Qa = [Ba], $a = Ee(() => qt);
P($a, {
	displayName: "Prose<autoInsertSpanPlugin>",
	group: "Prose"
}), P(Ee(() => et({})), {
	displayName: "Prose<columnResizingPlugin>",
	group: "Prose"
});
var eo = Ee(() => rt({ allowTableNodeSelection: !0 }));
P(eo, {
	displayName: "Prose<tableEditingPlugin>",
	group: "Prose"
});
var to = ye("remarkGFM", () => sa);
P(to.plugin, {
	displayName: "Remark<remarkGFMPlugin>",
	group: "Remark"
}), P(to.options, {
	displayName: "RemarkConfig<remarkGFMPlugin>",
	group: "Remark"
});
var no = new pe("MILKDOWN_KEEP_TABLE_ALIGN_PLUGIN");
function ro(e, t) {
	let n = 0;
	return t.forEach((t, r, i) => {
		t === e && (n = i);
	}), n;
}
function io(e, t) {
	let n = e.content.findDiffStart(t.content);
	if (n == null) return null;
	let r = e.content.findDiffEnd(t.content);
	return r ? {
		from: n,
		to: Math.max(r.b, n)
	} : null;
}
var ao = Ee(() => new ue({
	key: no,
	appendTransaction: (e, t, n) => {
		if (t.doc === n.doc) return;
		let r = io(t.doc, n.doc);
		if (!r) return;
		let i, a = (e, t) => {
			if (e.type.name !== "table_cell") return;
			let r = n.doc.resolve(t), a = r.node(r.depth), o = r.node(r.depth - 1).firstChild;
			if (!o) return;
			let s = ro(e, a), c = o.maybeChild(s);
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
P(ao, {
	displayName: "Prose<keepTableAlignPlugin>",
	group: "Prose"
});
var oo = [
	ao,
	$a,
	to,
	eo
].flat(), so = [
	[
		qa,
		F,
		ha,
		I,
		L,
		ga,
		Wa,
		Ka,
		ca,
		la
	].flat(),
	Xa,
	Qa,
	Za,
	Ya,
	[
		Ta,
		wa,
		Ea,
		Da,
		Oa,
		ka,
		Aa,
		ja,
		Ma,
		Na,
		Ia,
		La,
		Pa,
		Fa,
		Ra,
		ua
	],
	oo
].flat(), co = Object.defineProperty, lo = Object.getOwnPropertySymbols, uo = Object.prototype.hasOwnProperty, fo = Object.prototype.propertyIsEnumerable, po = (e, t, n) => t in e ? co(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, mo = (e, t) => {
	for (var n in t ||= {}) uo.call(t, n) && po(e, n, t[n]);
	if (lo) for (var n of lo(t)) fo.call(t, n) && po(e, n, t[n]);
	return e;
};
function R(e, t) {
	return Object.assign(e, { meta: mo({ package: "@milkdown/components" }, t) }), e;
}
var ho = Object.defineProperty, go = Object.getOwnPropertySymbols, _o = Object.prototype.hasOwnProperty, vo = Object.prototype.propertyIsEnumerable, yo = (e, t, n) => t in e ? ho(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, bo = (e, t) => {
	for (var n in t ||= {}) _o.call(t, n) && yo(e, n, t[n]);
	if (go) for (var n of go(t)) vo.call(t, n) && yo(e, n, t[n]);
	return e;
}, z = Ce(bo({}, { mode: "preview" }), "linkTooltipStateCtx");
R(z, {
	displayName: "State<link-tooltip>",
	group: "LinkTooltip"
});
var B = Ce(bo({}, {
	addLink: () => {},
	editLink: () => {},
	removeLink: () => {}
}), "linkTooltipAPICtx");
R(z, {
	displayName: "API<link-tooltip>",
	group: "LinkTooltip"
});
var V = Ce(bo({}, {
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
var xo = D("ToggleLink", (e) => () => (t) => {
	let { doc: n, selection: r } = t, i = Re.type(e);
	return n.rangeHasMark(r.from, r.to, i) ? (e.get(B.key).removeLink(r.from, r.to), !0) : (e.get(B.key).addLink(r.from, r.to), !0);
}), So = Le("LINK_PREVIEW");
R(So[0], {
	displayName: "PreviewTooltipSpec<link-tooltip>",
	group: "LinkTooltip"
}), R(So[1], {
	displayName: "PreviewTooltipPlugin<link-tooltip>",
	group: "LinkTooltip"
});
var Co = Le("LINK_EDIT");
R(Co[0], {
	displayName: "EditTooltipSpec<link-tooltip>",
	group: "LinkTooltip"
}), R(Co[1], {
	displayName: "EditTooltipPlugin<link-tooltip>",
	group: "LinkTooltip"
});
function wo({ icon: e, class: t, onClick: n }) {
	return /* @__PURE__ */ k("span", {
		class: Me("milkdown-icon", t),
		onPointerdown: n,
		innerHTML: e ? De.sanitize(e.trim()) : void 0
	});
}
wo.props = {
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
var To = _e("abcdefghijklmnopqrstuvwxyz0123456789", 8);
function Eo(e) {
	return `${e}-${To()}`;
}
var Do = Pe({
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
		let i = O(t), a = Eo("milkdown-link-edit");
		Ae(t, (e) => {
			i.value = e;
		});
		let o = () => {
			n(i.value);
		}, s = (e) => {
			e.stopPropagation(), e.key === "Enter" && (e.preventDefault(), o()), e.key === "Escape" && (e.preventDefault(), r());
		};
		return () => /* @__PURE__ */ k("div", { class: "link-edit" }, /* @__PURE__ */ k("input", {
			id: a,
			class: "input-area",
			placeholder: e.value.inputPlaceholder,
			onKeydown: s,
			onInput: (e) => {
				i.value = e.target.value;
			},
			value: i.value
		}), i.value ? /* @__PURE__ */ k(wo, {
			class: "button confirm",
			icon: e.value.confirmButton,
			onClick: o
		}) : null);
	}
}), Oo = Object.defineProperty, ko = Object.defineProperties, Ao = Object.getOwnPropertyDescriptors, jo = Object.getOwnPropertySymbols, Mo = Object.prototype.hasOwnProperty, No = Object.prototype.propertyIsEnumerable, Po = (e) => {
	throw TypeError(e);
}, Fo = (e, t, n) => t in e ? Oo(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Io = (e, t) => {
	for (var n in t ||= {}) Mo.call(t, n) && Fo(e, n, t[n]);
	if (jo) for (var n of jo(t)) No.call(t, n) && Fo(e, n, t[n]);
	return e;
}, Lo = (e, t) => ko(e, Ao(t)), Ro = (e, t, n) => t.has(e) || Po("Cannot " + n), H = (e, t, n) => (Ro(e, t, "read from private field"), n ? n.call(e) : t.get(e)), U = (e, t, n) => t.has(e) ? Po("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), W = (e, t, n, r) => (Ro(e, t, "write to private field"), t.set(e, n), n), G, K, q, zo, Bo, Vo, J, Ho, Uo, Wo, Go, Ko, qo = {
	from: -1,
	to: -1,
	mark: null
}, Jo = class {
	constructor(e, t) {
		this.ctx = e, U(this, G), U(this, K), U(this, q, Io({}, qo)), U(this, zo), U(this, Bo), U(this, Vo, O("")), U(this, J, () => {
			H(this, Wo).call(this), H(this, K).hide(), this.ctx.update(z.key, (e) => Lo(Io({}, e), { mode: "preview" })), W(this, q, Io({}, qo));
		}), U(this, Ho, (e) => {
			let t = e.target;
			t && (H(this, G).contains(t) || H(this, J).call(this));
		}), U(this, Uo, () => {
			document.addEventListener("pointerdown", H(this, Ho), !0);
		}), U(this, Wo, () => {
			document.removeEventListener("pointerdown", H(this, Ho), !0);
		}), U(this, Go, (e) => {
			let t = this.ctx.get(ce), { from: n, to: r, mark: i } = H(this, q), a = Re.type(this.ctx), o = Ve(e);
			if (i && i.attrs.href === o) {
				H(this, J).call(this);
				return;
			}
			let s = t.state.tr;
			if (i && s.removeMark(n, r, i), n === r) {
				if (!o) {
					H(this, J).call(this);
					return;
				}
				let e = a.create({ href: o });
				s.insertText(o, n), s.addMark(n, n + o.length, e);
			} else s.addMark(n, r, a.create({ href: o }));
			t.dispatch(s), H(this, J).call(this);
		}), U(this, Ko, (e, t, n) => {
			let r = this.ctx.get(V.key);
			H(this, Bo).value = r, H(this, Vo).value = e, this.ctx.update(z.key, (e) => Lo(Io({}, e), { mode: "edit" }));
			let i = this.ctx.get(ce);
			i.dispatch(i.state.tr.setSelection(he.create(i.state.doc, t, n))), H(this, K).show({ getBoundingClientRect: () => de(i, t, n) }, i), H(this, Uo).call(this), requestAnimationFrame(() => {
				var e;
				(e = H(this, G).querySelector("input")) == null || e.focus();
			});
		}), this.update = (e) => {
			let { state: t } = e, { selection: n } = t;
			if (!(n instanceof he)) return;
			let { from: r, to: i } = n;
			(r !== H(this, q).from || i !== H(this, q).to) && H(this, J).call(this);
		}, this.destroy = () => {
			H(this, Wo).call(this), H(this, zo).unmount(), H(this, K).destroy(), H(this, G).remove();
		}, this.addLink = (e, t) => {
			W(this, q, {
				from: e,
				to: t,
				mark: null
			}), H(this, Ko).call(this, "", e, t);
		}, this.editLink = (e, t, n) => {
			W(this, q, {
				from: t,
				to: n,
				mark: e
			}), H(this, Ko).call(this, e.attrs.href, t, n);
		}, this.removeLink = (e, t) => {
			let n = this.ctx.get(ce), r = n.state.tr;
			r.removeMark(e, t, Re.type(this.ctx)), n.dispatch(r), H(this, J).call(this);
		}, W(this, Bo, O(this.ctx.get(V.key)));
		let n = document.createElement("div");
		n.className = "milkdown-link-edit";
		let r = Ne(Do, {
			config: H(this, Bo),
			src: H(this, Vo),
			onConfirm: H(this, Go),
			onCancel: H(this, J)
		});
		r.mount(n), W(this, zo, r), W(this, G, n), W(this, K, new Ie({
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
G = /* @__PURE__ */ new WeakMap(), K = /* @__PURE__ */ new WeakMap(), q = /* @__PURE__ */ new WeakMap(), zo = /* @__PURE__ */ new WeakMap(), Bo = /* @__PURE__ */ new WeakMap(), Vo = /* @__PURE__ */ new WeakMap(), J = /* @__PURE__ */ new WeakMap(), Ho = /* @__PURE__ */ new WeakMap(), Uo = /* @__PURE__ */ new WeakMap(), Wo = /* @__PURE__ */ new WeakMap(), Go = /* @__PURE__ */ new WeakMap(), Ko = /* @__PURE__ */ new WeakMap();
var Yo = Object.defineProperty, Xo = Object.defineProperties, Zo = Object.getOwnPropertyDescriptors, Qo = Object.getOwnPropertySymbols, $o = Object.prototype.hasOwnProperty, es = Object.prototype.propertyIsEnumerable, ts = (e, t, n) => t in e ? Yo(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, ns = (e, t) => {
	for (var n in t ||= {}) $o.call(t, n) && ts(e, n, t[n]);
	if (Qo) for (var n of Qo(t)) es.call(t, n) && ts(e, n, t[n]);
	return e;
}, rs = (e, t) => Xo(e, Zo(t));
function is(e) {
	let t;
	e.update(B.key, (e) => rs(ns({}, e), {
		addLink: (e, n) => {
			t?.addLink(e, n);
		},
		editLink: (e, n, r) => {
			t?.editLink(e, n, r);
		},
		removeLink: (e, n) => {
			t?.removeLink(e, n);
		}
	})), e.set(Co.key, { view: (n) => (t = new Jo(e, n), t) });
}
function as(e, t, n, r, i) {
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
function os(e, t, n) {
	let r = t.posAtCoords({
		left: n.clientX,
		top: n.clientY
	});
	if (!r) return;
	let { pos: i } = r, a = t.state.doc.nodeAt(i);
	if (!a) return;
	let o = a.marks.find((t) => t.type === Re.mark.type(e));
	if (o && So.pluginKey()) return {
		show: !0,
		pos: i,
		node: a,
		mark: o
	};
}
var ss = Pe({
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
		let i = je(() => Ve(t.value)), a = (e) => {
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
		return () => /* @__PURE__ */ k("div", { class: "link-preview" }, /* @__PURE__ */ k(wo, {
			class: "button link-icon",
			icon: e.value.linkIcon,
			onClick: s
		}), /* @__PURE__ */ k("a", {
			href: i.value,
			target: "_blank",
			rel: "noopener noreferrer",
			class: "link-display"
		}, t.value), /* @__PURE__ */ k(wo, {
			class: "button link-edit-button",
			icon: e.value.editButton,
			onClick: a
		}), /* @__PURE__ */ k(wo, {
			class: "button link-remove-button",
			icon: e.value.removeButton,
			onClick: o
		}));
	}
}), cs = (e) => {
	throw TypeError(e);
}, ls = (e, t, n) => t.has(e) || cs("Cannot " + n), Y = (e, t, n) => (ls(e, t, "read from private field"), n ? n.call(e) : t.get(e)), X = (e, t, n) => t.has(e) ? cs("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Z = (e, t, n, r) => (ls(e, t, "write to private field"), t.set(e, n), n), Q, $, us, ds, fs, ps, ms, hs, gs, _s, vs, ys, bs, xs, Ss = class {
	constructor(e, t) {
		this.ctx = e, X(this, Q), X(this, $), X(this, us), X(this, ds), X(this, fs, O("")), X(this, ps, O(() => {})), X(this, ms, O(() => {})), X(this, hs), X(this, gs), X(this, _s, !1), X(this, vs, ({ mode: e }) => {
			e === "edit" && Y(this, xs).call(this);
		}), X(this, ys, () => {
			Z(this, _s, !0);
		}), X(this, bs, () => {
			Z(this, _s, !1);
		}), X(this, xs, () => {
			Y(this, $).hide(), Y(this, $).element.removeEventListener("mouseenter", Y(this, ys)), Y(this, $).element.removeEventListener("mouseleave", Y(this, bs));
		}), this.show = (e, t, n, r) => {
			Y(this, ds).value = this.ctx.get(V.key), Y(this, fs).value = e.attrs.href, Y(this, ps).value = () => {
				this.ctx.get(B.key).editLink(e, t, n);
			}, Y(this, ms).value = () => {
				this.ctx.get(B.key).removeLink(t, n), Y(this, xs).call(this);
			}, Y(this, $).show({ getBoundingClientRect: () => r }, Y(this, gs)), Y(this, $).element.addEventListener("mouseenter", Y(this, ys)), Y(this, $).element.addEventListener("mouseleave", Y(this, bs));
		}, this.hide = () => {
			Y(this, _s) || Y(this, xs).call(this);
		}, this.update = () => {}, this.destroy = () => {
			Y(this, hs).unmount(), Y(this, us).off(Y(this, vs)), Y(this, $).destroy(), Y(this, Q).remove();
		}, Z(this, gs, t), Z(this, ds, O(this.ctx.get(V.key))), Z(this, hs, Ne(ss, {
			config: Y(this, ds),
			src: Y(this, fs),
			onEdit: Y(this, ps),
			onRemove: Y(this, ms)
		})), Z(this, Q, document.createElement("div")), Y(this, Q).className = "milkdown-link-preview", Y(this, hs).mount(Y(this, Q)), Z(this, $, new Ie({
			debounce: 0,
			content: Y(this, Q),
			shouldShow: () => !1
		})), Y(this, $).update(t), Z(this, us, e.use(z.key)), Y(this, us).on(Y(this, vs));
	}
};
Q = /* @__PURE__ */ new WeakMap(), $ = /* @__PURE__ */ new WeakMap(), us = /* @__PURE__ */ new WeakMap(), ds = /* @__PURE__ */ new WeakMap(), fs = /* @__PURE__ */ new WeakMap(), ps = /* @__PURE__ */ new WeakMap(), ms = /* @__PURE__ */ new WeakMap(), hs = /* @__PURE__ */ new WeakMap(), gs = /* @__PURE__ */ new WeakMap(), _s = /* @__PURE__ */ new WeakMap(), vs = /* @__PURE__ */ new WeakMap(), ys = /* @__PURE__ */ new WeakMap(), bs = /* @__PURE__ */ new WeakMap(), xs = /* @__PURE__ */ new WeakMap();
function Cs(e) {
	let t, n = Fe((n, r) => {
		if (!t || !n.hasFocus() || e.get(z.key).mode === "edit") return;
		let i = os(e, n, r);
		if (i) {
			let e = n.state.doc.resolve(i.pos), r = as(i.mark, i.node, n.state.doc, e.before(), e.after()), a = r.start, o = r.end;
			t.show(i.mark, a, o, de(n, a, o));
		} else t.hide();
	}, 50);
	e.set(So.key, {
		props: { handleDOMEvents: {
			mousemove: n,
			mouseleave: () => {
				setTimeout(() => {
					t?.hide();
				}, 50);
			}
		} },
		view: (n) => (t = new Ss(e, n), t)
	});
}
function ws(e) {
	Cs(e), is(e);
}
var Ts = [
	z,
	B,
	V,
	So,
	Co,
	xo
].flat();
export { ft as C, Jt as S, Ra as _, Fa as a, F as b, Ia as c, so as d, Da as f, Aa as g, ja as h, xo as i, _a as l, Oa as m, V as n, Pa as o, ka as p, Ts as r, La as s, ws as t, Na as u, fa as v, St as w, ua as x, la as y };
