import { Bt as e, Cn as t, J as n, Jt as r, Kt as i, Lt as a, Pt as o, Q as s, Qt as c, R as l, W as u, Xt as d, Y as f, Yt as p, _n as m, _t as h, an as g, cn as _, dn as v, fn as y, ft as ee, g as b, gt as te, hn as x, in as S, it as ne, l as C, ln as w, mn as re, nn as ie, on as ae, pn as oe, q as se, rn as ce, rt as le, sn as ue, tn as de, tt as fe, un as pe, vt as me, xt as T, yt as he, z as ge } from "./lib-DngqToqI.js";
import { a as _e, c as E, d as et, i as tt, l as nt, m as rt, n as it, p as at, r as ot, t as D, u as st, y as ct } from "./lib-A6rTC8Zi.js";
import { _ as lt, b as ut, c as dt, d as O, g as ft, l as pt, o as mt, s as ht, u as gt, v as k } from "./floating-ui.dom-LR9qAojy.js";
import { I as _t, N as en, S as tn, T as nn, _ as rn, b as an, c as on, r as sn, y as cn } from "./lib-Dp5axpaV.js";
import { a as ln, n as un, r as dn } from "./lib-_pXj7wzO.js";
import { _ as fn, c as pn, d as mn, f as hn, g as gn, h as _n, i as er, l as tr, m as nr, n as rr, p as ir, r as ar, t as or, u as sr, v as cr, y as lr } from "./dist-DE2m1k_G.js";
// node_modules/.pnpm/@milkdown+components@7.27.0_@codemirror+language@6.13.1_@codemirror+state@6.7.6_@codemi_cba9250dcfc58adaf247830fa739310d/node_modules/@milkdown/components/lib/image-block/index.js
var ur = Object.defineProperty, dr = Object.getOwnPropertySymbols, fr = Object.prototype.hasOwnProperty, pr = Object.prototype.propertyIsEnumerable, mr = (e, t, n) => t in e ? ur(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, hr = (e, t) => {
	for (var n in t ||= {}) fr.call(t, n) && mr(e, n, t[n]);
	if (dr) for (var n of dr(t)) pr.call(t, n) && mr(e, n, t[n]);
	return e;
};
function A(e, t) {
	return Object.assign(e, { meta: hr({ package: "@milkdown/components" }, t) }), e;
}
var j = it({
	imageIcon: "🌌",
	captionIcon: "💬",
	uploadButton: "Upload file",
	confirmButton: "Confirm ⏎",
	uploadPlaceholderText: "or paste the image link ...",
	captionPlaceholderText: "Image caption",
	onUpload: (e) => Promise.resolve(URL.createObjectURL(e)),
	resizable: !0
}, "imageBlockConfigCtx");
A(j, {
	displayName: "Config<image-block>",
	group: "ImageBlock"
});
function gr(e) {
	return r(e, "paragraph", (e, t, n) => {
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
var _r = et("remark-image-block", () => () => gr);
A(_r.plugin, {
	displayName: "Remark<remarkImageBlock>",
	group: "ImageBlock"
}), A(_r.options, {
	displayName: "RemarkConfig<remarkImageBlock>",
	group: "ImageBlock"
});
var ei = 1, ti = ei.toFixed(2), ni = /^\d+\.\d+$/, ri = /^\d+\.\d{2}$/;
function ii(e) {
	let t = e.toFixed(2);
	return ri.test(t) && Number(t) > 0 ? t : null;
}
function ai(e) {
	if (ni.test(e)) {
		let t = ii(Number(e));
		return {
			alt: null,
			ratio: t === null ? ei : Number(t)
		};
	}
	let t = e.lastIndexOf("|");
	if (t !== -1) {
		let n = e.slice(t + 1);
		if (ri.test(n) && ii(Number(n)) !== null) return {
			alt: e.slice(0, t),
			ratio: Number(n)
		};
	}
	return {
		alt: e,
		ratio: ei
	};
}
function oi({ alt: e, ratio: t }) {
	let n = ii(t) ?? ti;
	return e === null ? n : n === ti ? ai(e).alt === e ? e : `${e}|${ti}` : `${e}|${n}`;
}
var si = Object.defineProperty, ci = Object.getOwnPropertySymbols, li = Object.prototype.hasOwnProperty, ui = Object.prototype.propertyIsEnumerable, di = (e, t, n) => t in e ? si(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, fi = (e, t) => {
	for (var n in t ||= {}) li.call(t, n) && di(e, n, t[n]);
	if (ci) for (var n of ci(t)) ui.call(t, n) && di(e, n, t[n]);
	return e;
}, pi = "image-block", mi = E("image-block", (e) => {
	let n = () => !e.isInjected(j.key) || e.get(j.key).resizable !== !1;
	return {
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
			tag: `img[data-type="${pi}"]`,
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw t(e);
				return {
					src: e.getAttribute("src") || "",
					alt: e.getAttribute("alt"),
					caption: e.getAttribute("caption") || "",
					ratio: Number(e.getAttribute("ratio") ?? 1)
				};
			}
		}],
		toDOM: (e) => ["img", fi({ "data-type": pi }, e.attrs)],
		parseMarkdown: {
			match: ({ type: e }) => e === "image-block",
			runner: (e, t, r) => {
				let i = t.url, a = t.title ?? "", o = t.alt ?? "", { alt: s, ratio: c } = n() ? ai(o) : {
					alt: o,
					ratio: 1
				};
				e.addNode(r, {
					src: i,
					alt: s,
					caption: a,
					ratio: c
				});
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "image-block",
			runner: (e, t) => {
				e.openNode("paragraph"), e.addNode("image", void 0, void 0, {
					title: t.attrs.caption,
					url: t.attrs.src,
					alt: n() ? oi({
						alt: t.attrs.alt,
						ratio: Number.parseFloat(t.attrs.ratio)
					}) : t.attrs.alt ?? ""
				}), e.closeNode();
			}
		}
	};
});
A(mi.node, {
	displayName: "NodeSchema<image-block>",
	group: "ImageBlock"
}), A(mi.ctx, {
	displayName: "NodeSchemaCtx<image-block>",
	group: "ImageBlock"
});
function hi(e, t) {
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
var gi = ct("abcdefghijklmnopqrstuvwxyz0123456789", 8);
function _i(e) {
	return `${e}-${gi()}`;
}
function ea({ icon: e, class: t, onClick: n }) {
	return /* @__PURE__ */ O("span", {
		class: mt("milkdown-icon", t),
		onPointerdown: n,
		onClick: (e) => {
			e.detail === 0 && n?.(e);
		},
		innerHTML: e ? ut.sanitize(e.trim()) : void 0
	});
}
ea.props = {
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
var ta = gt({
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
		let u = k(!1), d = k(), f = k(t.value ?? ""), p = _i("milkdown-image-link"), m = _i("milkdown-image-upload"), h = k(t.value?.length !== 0), g = (e) => {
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
		return () => /* @__PURE__ */ O("div", { class: mt("image-edit", c) }, /* @__PURE__ */ O(ea, {
			icon: i,
			class: "image-icon"
		}), /* @__PURE__ */ O("div", { class: mt("link-importer", u.value && "focus") }, /* @__PURE__ */ O("input", {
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
			onChange: y
		}), /* @__PURE__ */ O("label", {
			class: "uploader",
			for: m
		}, /* @__PURE__ */ O(ea, { icon: a })), /* @__PURE__ */ O("span", {
			class: "text",
			onClick: () => d.value?.focus()
		}, s))), f.value && /* @__PURE__ */ O(dt, null, /* @__PURE__ */ O("div", { class: "image-preview" }, /* @__PURE__ */ O("img", {
			src: f.value,
			alt: "",
			onError: (e) => Promise.resolve(l?.(e)).catch(() => {})
		})), /* @__PURE__ */ O("div", {
			class: "confirm",
			onClick: () => v()
		}, /* @__PURE__ */ O(ea, { icon: o }))));
	}
}), na = gt({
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
		let s = k(), c = k(), l = k(!!n.value?.length), u = _i("milkdown-image-caption"), d = k(0), f = () => {
			let e = s.value;
			if (!e) return;
			let t = e.closest(".milkdown-image-block");
			if (!t) return;
			let n = t.getBoundingClientRect().width;
			if (!n) return;
			o.maxWidth && o.maxWidth < n && (n = o.maxWidth);
			let i = e.naturalHeight, a = e.naturalWidth, c = a < n ? i : i / a * n;
			o.maxHeight && c > o.maxHeight && (c = o.maxHeight);
			let l = o.resizable === !1 ? 1 : r.value ?? 1, u = (c * l).toFixed(2);
			e.dataset.origin = c.toFixed(2), e.dataset.height = u, e.style.height = `${u}px`, o.maxWidth && (e.style.maxWidth = `${o.maxWidth}px`);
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
			i.value || o.resizable === !1 || (e.preventDefault(), e.stopPropagation(), window.addEventListener("pointermove", g), window.addEventListener("pointerup", _));
		};
		return () => /* @__PURE__ */ O(dt, null, /* @__PURE__ */ O("div", { class: "image-wrapper" }, /* @__PURE__ */ O("div", { class: "operation" }, /* @__PURE__ */ O("div", {
			class: "operation-item",
			onPointerdown: p
		}, /* @__PURE__ */ O(ea, { icon: o.captionIcon }))), /* @__PURE__ */ O("img", {
			ref: s,
			"data-type": pi,
			onLoad: f,
			src: e.value,
			alt: t.value || n.value,
			onError: (e) => Promise.resolve(o.onImageLoadError?.call(o, e)).catch(() => {})
		}), o.resizable !== !1 && /* @__PURE__ */ O("div", {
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
}), ra = Object.defineProperty, ia = Object.getOwnPropertySymbols, aa = Object.prototype.hasOwnProperty, oa = Object.prototype.propertyIsEnumerable, sa = (e, t, n) => t in e ? ra(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, ca = (e, t) => {
	for (var n in t ||= {}) aa.call(t, n) && sa(e, n, t[n]);
	if (ia) for (var n of ia(t)) oa.call(t, n) && sa(e, n, t[n]);
	return e;
}, la = gt({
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
		return () => t.value?.length ? /* @__PURE__ */ O(na, ca({}, e)) : /* @__PURE__ */ O(ta, {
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
}), ua = rt(mi.node, (e) => (t, n, r) => {
	let i = k(t.attrs.src), a = k(t.attrs.alt), o = k(t.attrs.caption), s = k(t.attrs.ratio), c = k(!1), l = k(!n.editable), u = (e, t) => {
		if (!n.editable) return;
		let i = r();
		if (i == null) return;
		let a = n.state.doc.nodeAt(i);
		if (e === "ratio" && a?.attrs.ratio === t) return;
		let o = n.state.tr.setNodeAttribute(i, e, e === "src" ? ut.sanitize(t) : t);
		e === "ratio" && a?.attrs.alt === "" && !function(e) {
			let t = ii(e);
			return t === null || t === ti;
		}(t) && o.setNodeAttribute(i, "alt", null), n.dispatch(o);
	}, d = e.get(j.key), f = ht(la, {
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
	let m = lt(() => {
		c.value ? p.classList.add("selected") : p.classList.remove("selected");
	}), h = hi(i, d.proxyDomURL), g = (e) => {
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
A(ua, {
	displayName: "NodeView<image-block>",
	group: "ImageBlock"
}), [
	_r,
	mi,
	ua,
	j
].flat();
// node_modules/.pnpm/prosemirror-safari-ime-span@1.0.4/node_modules/prosemirror-safari-ime-span/dist/index.js
var da = typeof navigator < "u" ? navigator : null, fa = da && da.userAgent || "", pa = /Edge\/(\d+)/.exec(fa), ma = /MSIE \d/.exec(fa), ha = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(fa), ga = !(ma || ha || pa) && !!da && /Apple Computer/.test(da.vendor), _a = new me("safari-ime-span"), eo = !1;
function to(e) {
	eo && e.dom.offsetHeight;
}
function no(e) {
	let t = e.dom.ownerDocument.createElement("span");
	return t.className = "ProseMirror-safari-ime-span", t;
}
var ro = new h(ga ? {
	key: _a,
	props: {
		decorations: function(e) {
			let { $from: t, $to: n, to: r } = e.selection;
			if (eo && t.sameParent(n)) {
				let t = l.widget(r, no, {
					ignoreSelection: !0,
					key: "safari-ime-span"
				});
				return ge.create(e.doc, [t]);
			}
		},
		handleDOMEvents: {
			compositionstart: () => {
				eo = !0;
			},
			compositionend: () => {
				eo = !1;
			}
		}
	},
	view: () => ({ update: to })
} : { key: _a });
// node_modules/.pnpm/ccount@2.0.1/node_modules/ccount/index.js
function io(e, t) {
	let n = String(e);
	if (typeof t != "string") throw TypeError("Expected character");
	let r = 0, i = n.indexOf(t);
	for (; i !== -1;) r++, i = n.indexOf(t, i + t.length);
	return r;
}
// node_modules/.pnpm/mdast-util-find-and-replace@3.0.5/node_modules/mdast-util-find-and-replace/lib/index.js
function ao(e, t, n) {
	let r = c((n || {}).ignore || []), i = oo(t), a = -1;
	for (; ++a < i.length;) d(e, o);
	function o(e, t, n) {
		if (e.type === "text" && typeof n == "number") return s(e, t, n);
		if (r(e, n, t[t.length - 1])) return p;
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
function oo(e) {
	if (!Array.isArray(e)) throw TypeError("Expected find and replace tuple or list of tuples");
	let t = [], n = !e[0] || Array.isArray(e[0]) ? e : [e], r = -1;
	for (; ++r < n.length;) {
		let e = n[r];
		t.push([so(e[0]), co(e[1])]);
	}
	return t;
}
function so(e) {
	return typeof e == "string" ? new RegExp(function(e) {
		if (typeof e != "string") throw TypeError("Expected a string");
		return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
	}(e), "g") : e;
}
function co(e) {
	return typeof e == "function" ? e : function() {
		return e;
	};
}
// node_modules/.pnpm/mdast-util-gfm-autolink-literal@2.1.2/node_modules/mdast-util-gfm-autolink-literal/lib/index.js
var lo = "phrasing", uo = [
	"autolink",
	"link",
	"image",
	"label"
];
function fo(e) {
	this.enter({
		type: "link",
		title: null,
		url: "",
		children: [],
		position: void 0
	}, e);
}
function po(e) {
	this.config.enter.autolinkProtocol.call(this, e);
}
function mo(e) {
	this.config.exit.autolinkProtocol.call(this, e);
}
function ho(e) {
	this.config.exit.data.call(this, e);
	let t = this.stack[this.stack.length - 1];
	t.type, t.url = "http://" + this.sliceSerialize(e);
}
function go(e) {
	this.config.exit.autolinkEmail.call(this, e);
}
function _o(e) {
	this.exit(e);
}
function es(e) {
	ao(e, [
		[/(?<![\da-z])(https?:\/\/|www(?=\.))([\w-]*\.[\w\-.]*)([^\t\n\r ]*)/gi, ts],
		[/(?<![\w+\-.@])xmpp:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)(\/(?:[\w\-/]|\.(?=[\dA-Za-z]))*)?/g, is],
		[/(?<![\w+\-.@])mailto:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g, rs],
		[/(?<![\w+\-.]|(?:^|[^\d@A-Za-z])(?:mailto|xmpp):)([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g, ns]
	], { ignore: ["link", "linkReference"] });
}
function ts(e, t, n, r, i) {
	if (!function(e) {
		let t = e.input.charCodeAt(e.index - 1);
		return e.index === 0 || y(t) || v(t);
	}(i)) return !1;
	let a = "";
	if (/^w/i.test(t) && (n = t + n, t = "", a = "http://"), v(n.charCodeAt(0)) || !as(n)) return !1;
	let o = os(n + r), s = {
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
function ns(e, t, n) {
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
function rs(e, t, n) {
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
function is(e, t, n, r, i) {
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
function as(e) {
	let t = e.split(".");
	return !(t.length < 2 || t[t.length - 1] && (/_/.test(t[t.length - 1]) || !/[\dA-Za-z]/.test(t[t.length - 1])) || t[t.length - 2] && (/_/.test(t[t.length - 2]) || !/[\dA-Za-z]/.test(t[t.length - 2])));
}
function os(e) {
	let t = e.length;
	for (; t > 0;) {
		let n = e.charCodeAt(t - 1);
		if (n === 33 || n === 34 || n === 38 || n === 39 || n === 41 || n === 44 || n === 46 || n === 58 || n === 59 || n === 60 || n === 62 || n === 63 || n === 93 || n === 125) t--;
		else break;
	}
	if (t === e.length) return [e, void 0];
	let n = e.slice(t);
	e = e.slice(0, t);
	let r = n.indexOf(")"), i = io(e, "("), a = io(e, ")");
	for (; r !== -1 && i > a;) e += n.slice(0, r + 1), n = n.slice(r + 1), r = n.indexOf(")"), a++;
	return [e, n];
}
// node_modules/.pnpm/mdast-util-gfm-footnote@2.1.0/node_modules/mdast-util-gfm-footnote/lib/index.js
hs.peek = function() {
	return "[";
};
function ss() {
	this.buffer();
}
function cs(e) {
	this.enter({
		type: "footnoteReference",
		identifier: "",
		label: ""
	}, e);
}
function ls() {
	this.buffer();
}
function us(e) {
	this.enter({
		type: "footnoteDefinition",
		identifier: "",
		label: "",
		children: []
	}, e);
}
function ds(e) {
	let t = this.resume(), n = this.stack[this.stack.length - 1];
	n.type, n.identifier = oe(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function fs(e) {
	this.exit(e);
}
function ps(e) {
	let t = this.resume(), n = this.stack[this.stack.length - 1];
	n.type, n.identifier = oe(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function ms(e) {
	this.exit(e);
}
function hs(e, t, n, r) {
	let i = n.createTracker(r), a = i.move("[^"), o = n.enter("footnoteReference"), s = n.enter("reference");
	return a += i.move(n.safe(n.associationId(e), {
		after: "]",
		before: a
	})), s(), o(), a += i.move("]");
}
function gs(e) {
	let t = !1;
	return e && e.firstLineBlank && (t = !0), {
		handlers: {
			footnoteDefinition: function(e, n, r, i) {
				let a = r.createTracker(i), o = a.move("[^"), s = r.enter("footnoteDefinition"), c = r.enter("label");
				return o += a.move(r.safe(r.associationId(e), {
					before: o,
					after: "]"
				})), c(), o += a.move("]:"), e.children && e.children.length > 0 && (a.shift(4), o += a.move((t ? "\n" : " ") + r.indentLines(r.containerFlow(e, a.current()), t ? ec : _s))), s(), o;
			},
			footnoteReference: hs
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
}
function _s(e, t, n) {
	return t === 0 ? e : ec(e, t, n);
}
function ec(e, t, n) {
	return (n ? "" : "    ") + e;
}
// node_modules/.pnpm/mdast-util-gfm-strikethrough@2.0.1/node_modules/mdast-util-gfm-strikethrough/lib/index.js
var tc = [
	"autolink",
	"destinationLiteral",
	"destinationRaw",
	"reference",
	"titleQuote",
	"titleApostrophe"
];
ic.attention = function() {
	return {
		construct: "strikethrough",
		markers: ["~"],
		sizes: [2, 1]
	};
}, ic.peek = function() {
	return "~";
};
function nc(e) {
	this.enter({
		type: "delete",
		children: [],
		position: void 0
	}, e);
}
function rc(e) {
	this.exit(e);
}
function ic(e, t, n, r) {
	let i = n.createTracker(r), a = n.stack.includes("strikethrough") ? "~" : "~~", o = n.enter("strikethrough"), s = i.move(a);
	return s += n.containerPhrasing(e, {
		...i.current(),
		before: s,
		after: "~"
	}), s += i.move(a), o(), s;
}
// node_modules/.pnpm/markdown-table@3.1.0/node_modules/markdown-table/index.js
function ac(e) {
	return e.length;
}
function oc(e, t) {
	let n = t || {}, r = (n.align || []).concat(), i = n.stringLength || ac, a = [], o = [], s = [], c = [], l = 0, u = -1;
	for (; ++u < e.length;) {
		let t = [], r = [], a = -1;
		for (e[u].length > l && (l = e[u].length); ++a < e[u].length;) {
			let o = sc(e[u][a]);
			if (n.alignDelimiters !== !1) {
				let e = i(o);
				r[a] = e, (c[a] === void 0 || e > c[a]) && (c[a] = e);
			}
			t.push(o);
		}
		o[u] = t, s[u] = r;
	}
	let d = -1;
	if (typeof r == "object" && "length" in r) for (; ++d < l;) a[d] = cc(r[d]);
	else {
		let e = cc(r);
		for (; ++d < l;) a[d] = e;
	}
	d = -1;
	let f = [], p = [];
	for (; ++d < l;) {
		let e = a[d], t = "", r = "";
		e === 99 ? (t = ":", r = ":") : e === 108 ? t = ":" : e === 114 && (r = ":");
		let i = n.alignDelimiters === !1 ? 1 : Math.max(1, c[d] - t.length - r.length), o = t + "-".repeat(i) + r;
		n.alignDelimiters !== !1 && ((i = t.length + i + r.length) > c[d] && (c[d] = i), p[d] = i), f[d] = o;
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
function sc(e) {
	return e == null ? "" : String(e);
}
function cc(e) {
	let t = typeof e == "string" ? e.codePointAt(0) : 0;
	return t === 67 || t === 99 ? 99 : t === 76 || t === 108 ? 108 : t === 82 || t === 114 ? 114 : 0;
}
function lc(e) {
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
function uc(e) {
	this.exit(e), this.data.inTable = void 0;
}
function dc(e) {
	this.enter({
		type: "tableRow",
		children: [],
		position: void 0
	}, e);
}
function fc(e) {
	this.exit(e);
}
function pc(e) {
	this.enter({
		type: "tableCell",
		children: [],
		position: void 0
	}, e);
}
function mc(e) {
	let t = this.resume();
	this.data.inTable && (t = t.replace(/\\([\\|])/g, hc));
	let n = this.stack[this.stack.length - 1];
	n.type, n.value = t, this.exit(e);
}
function hc(e, t) {
	return t === "|" ? t : e;
}
function gc(e) {
	let { tableCellPadding: t, tablePipeAlign: n, stringLength: r } = e || {}, i = t ? " " : "|";
	return {
		handlers: {
			inlineCode: function(e, t, n) {
				let r = a.inlineCode(e, t, n);
				if (!n.stack.includes("tableCell")) return r;
				let i = [], o = 0, s = r.indexOf("|");
				for (; s !== -1;) {
					let e = s;
					for (; e > o && r.charCodeAt(e - 1) === 92;) e--;
					i.push(r.slice(o, s)), (s - e) % 2 == 0 && i.push("\\"), o = s, s = r.indexOf("|", s + 1);
				}
				return i.push(r.slice(o)), i.join("");
			},
			table: function(e, t, n, r) {
				let i = c(e, n, r), a = i[0];
				if (a) {
					let t = e.align ? e.align.length : 0, n = -1;
					if (!t) for (; ++n < i.length;) i[n].length > t && (t = i[n].length);
					for (; a.length < t;) a.push("");
				}
				return s(i, e.align);
			},
			tableCell: o,
			tableRow: function(e, t, n, r) {
				let i = s([l(e, n, r)]);
				return i.slice(0, i.indexOf("\n"));
			}
		},
		join: [_c],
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
	function o(e, t, n, r) {
		let a = n.enter("tableCell"), o = n.enter("phrasing"), s = n.containerPhrasing(e, {
			...r,
			before: i,
			after: i
		});
		return o(), a(), s;
	}
	function s(e, i) {
		return oc(e, {
			align: i,
			alignDelimiters: n,
			fillRows: !1,
			padding: t,
			stringLength: r
		});
	}
	function c(e, t, n) {
		let { children: r } = e, i = -1, a = [], o = t.enter("table");
		for (; ++i < r.length;) a[i] = l(r[i], t, n);
		return o(), a;
	}
	function l(e, t, n) {
		let { children: r } = e, i = -1, a = [], s = t.enter("tableRow");
		for (; ++i < r.length;) a[i] = o(r[i], e, t, n);
		return s(), a;
	}
}
function _c(e, t, n, r) {
	if (e.type === "table" && n.type === "listItem" && n.spread === !1 && (t.type === "definition" || t.type === "heading" && el(t, r) || t.type === "paragraph" || t.type === "table")) return 1;
}
function el(e, t) {
	let n = !1;
	return r(e, function(e) {
		if (e.type === "break" || "value" in e && /\r?\n|\r/.test(e.value)) return n = !0, !1;
	}), !!((!e.depth || e.depth < 3) && m(e) && (t.options.setext || n));
}
function tl(e) {
	let t = this.stack[this.stack.length - 2];
	t.type, t.checked = e.type === "taskListCheckValueChecked";
}
function nl(e) {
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
function rl(e, t, n, r) {
	if (!t || t.type !== "listItem" || al(t) !== e) return a.paragraph(e, t, n, r);
	let i = "[" + (t.checked ? "x" : " ") + "] ", o = n.createTracker(r);
	return o.move(i), i + a.paragraph(e.children.length > 0 ? e : {
		type: "paragraph",
		children: [{
			type: "text",
			value: " "
		}]
	}, t, n, {
		...r,
		...o.current()
	});
}
function il(e, t, n) {
	if (e.type !== "definition" || n.type !== "listItem") return;
	let r = al(n);
	if (r && n.children.indexOf(e) < n.children.indexOf(r)) return 0;
}
function al(e) {
	if (typeof e.checked == "boolean") for (let t of e.children) {
		if (t.type === "paragraph") return t;
		if (t.type !== "definition") return;
	}
}
// node_modules/.pnpm/mdast-util-gfm@3.1.0/node_modules/mdast-util-gfm/lib/index.js
function ol() {
	return [
		{
			transforms: [es],
			enter: {
				literalAutolink: fo,
				literalAutolinkEmail: po,
				literalAutolinkHttp: po,
				literalAutolinkWww: po
			},
			exit: {
				literalAutolink: _o,
				literalAutolinkEmail: go,
				literalAutolinkHttp: mo,
				literalAutolinkWww: ho
			}
		},
		{
			enter: {
				gfmFootnoteCallString: ss,
				gfmFootnoteCall: cs,
				gfmFootnoteDefinitionLabelString: ls,
				gfmFootnoteDefinition: us
			},
			exit: {
				gfmFootnoteCallString: ds,
				gfmFootnoteCall: fs,
				gfmFootnoteDefinitionLabelString: ps,
				gfmFootnoteDefinition: ms
			}
		},
		{
			canContainEols: ["delete"],
			enter: { strikethrough: nc },
			exit: { strikethrough: rc }
		},
		{
			enter: {
				table: lc,
				tableData: pc,
				tableHeader: pc,
				tableRow: dc
			},
			exit: {
				codeText: mc,
				table: uc,
				tableData: fc,
				tableHeader: fc,
				tableRow: fc
			}
		},
		{ exit: {
			taskListCheckValueChecked: tl,
			taskListCheckValueUnchecked: tl,
			paragraph: nl
		} }
	];
}
function sl(e) {
	return { extensions: [
		{ unsafe: [
			{
				character: "@",
				before: "[+\\-.\\w]",
				after: "[\\-.\\w]",
				inConstruct: lo,
				notInConstruct: uo
			},
			{
				character: ".",
				before: "[Ww]{3}",
				inConstruct: lo,
				notInConstruct: uo
			},
			{
				character: ":",
				before: "[PSps]",
				after: "\\/",
				inConstruct: lo,
				notInConstruct: uo
			}
		] },
		gs(e),
		{
			handlers: { delete: ic },
			unsafe: [{
				character: "~",
				inConstruct: "phrasing",
				notInConstruct: tc
			}]
		},
		gc(e),
		{
			handlers: { paragraph: rl },
			join: [il]
		}
	] };
}
for (var cl = {
	tokenize: function(e, t, n) {
		let r = 0;
		return i;
		function i(t) {
			return (t === 87 || t === 119) && r < 3 ? (r++, e.consume(t), i) : t === 46 && r === 3 ? (e.consume(t), a) : n(t);
		}
		function a(e) {
			return e === null ? n(e) : t(e);
		}
	},
	partial: !0
}, ll = {
	tokenize: function(e, t, n) {
		let r, i, a;
		return o;
		function o(t) {
			return t === 46 || t === 95 ? e.check(dl, c, s)(t) : t === null || w(t) || y(t) || t !== 45 && v(t) ? c(t) : (a = !0, e.consume(t), o);
		}
		function s(t) {
			return t === 95 ? r = !0 : (i = r, r = void 0), e.consume(t), o;
		}
		function c(e) {
			return i || r || !a ? n(e) : t(e);
		}
	},
	partial: !0
}, ul = {
	tokenize: function(e, t) {
		let n = 0, r = 0;
		return i;
		function i(o) {
			return o === 40 ? (n++, e.consume(o), i) : o === 41 && r < n ? a(o) : o === 33 || o === 34 || o === 38 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 60 || o === 63 || o === 93 || o === 95 || o === 126 ? e.check(dl, t, a)(o) : o === null || w(o) || y(o) ? t(o) : (e.consume(o), i);
		}
		function a(t) {
			return t === 41 && r++, e.consume(t), i;
		}
	},
	partial: !0
}, dl = {
	tokenize: function(e, t, n) {
		return r;
		function r(o) {
			return o === 33 || o === 34 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 63 || o === 95 || o === 126 ? (e.consume(o), r) : o === 38 ? (e.consume(o), a) : o === 93 ? (e.consume(o), i) : o === 60 || o === null || w(o) || y(o) ? t(o) : n(o);
		}
		function i(e) {
			return e === null || e === 40 || e === 91 || w(e) || y(e) ? t(e) : r(e);
		}
		function a(e) {
			return g(e) ? o(e) : n(e);
		}
		function o(t) {
			return t === 59 ? (e.consume(t), r) : g(t) ? (e.consume(t), o) : n(t);
		}
	},
	partial: !0
}, fl = {
	tokenize: function(e, t, n) {
		return function(t) {
			return e.consume(t), r;
		};
		function r(e) {
			return ae(e) ? n(e) : t(e);
		}
	},
	partial: !0
}, pl = {
	name: "wwwAutolink",
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return t !== 87 && t !== 119 || !gl.call(r, r.previous) || nu(r.events) ? n(t) : (e.enter("literalAutolink"), e.enter("literalAutolinkWww"), e.check(cl, e.attempt(ll, e.attempt(ul, i), n), n)(t));
		};
		function i(n) {
			return e.exit("literalAutolinkWww"), e.exit("literalAutolink"), t(n);
		}
	},
	previous: gl
}, ml = {
	name: "protocolAutolink",
	tokenize: function(e, t, n) {
		let r = this, i = "", a = !1;
		return function(t) {
			return (t === 72 || t === 104) && _l.call(r, r.previous) && !nu(r.events) ? (e.enter("literalAutolink"), e.enter("literalAutolinkHttp"), i += String.fromCodePoint(t), e.consume(t), o) : n(t);
		};
		function o(t) {
			if (g(t) && i.length < 5) return i += String.fromCodePoint(t), e.consume(t), o;
			if (t === 58) {
				let n = i.toLowerCase();
				if (n === "http" || n === "https") return e.consume(t), s;
			}
			return n(t);
		}
		function s(t) {
			return t === 47 ? (e.consume(t), a ? c : (a = !0, s)) : n(t);
		}
		function c(t) {
			return t === null || ue(t) || w(t) || y(t) || v(t) ? n(t) : e.attempt(ll, e.attempt(ul, l), n)(t);
		}
		function l(n) {
			return e.exit("literalAutolinkHttp"), e.exit("literalAutolink"), t(n);
		}
	},
	previous: _l
}, M = {
	name: "emailAutolink",
	tokenize: function(e, t, n) {
		let r = this, i, a;
		return function(t) {
			return !tu(t) || !eu.call(r, r.previous) || nu(r.events) ? n(t) : (e.enter("literalAutolink"), e.enter("literalAutolinkEmail"), o(t));
		};
		function o(t) {
			return tu(t) ? (e.consume(t), o) : t === 64 ? (e.consume(t), s) : n(t);
		}
		function s(t) {
			return t === 46 ? e.check(fl, l, c)(t) : t === 45 || t === 95 || ae(t) ? (a = !0, e.consume(t), s) : l(t);
		}
		function c(t) {
			return e.consume(t), i = !0, s;
		}
		function l(o) {
			return a && i && g(r.previous) ? (e.exit("literalAutolinkEmail"), e.exit("literalAutolink"), t(o)) : n(o);
		}
	},
	previous: eu
}, N = {}, hl = 48; hl < 123;) N[hl] = M, ++hl === 58 ? hl = 65 : hl === 91 && (hl = 97);
N[43] = M, N[45] = M, N[46] = M, N[95] = M, N[72] = [M, ml], N[104] = [M, ml], N[87] = [M, pl], N[119] = [M, pl];
function gl(e) {
	return e === null || e === 40 || e === 42 || e === 95 || e === 91 || e === 93 || e === 126 || w(e);
}
function _l(e) {
	return !g(e);
}
function eu(e) {
	return !(e === 47 || tu(e));
}
function tu(e) {
	return e === 43 || e === 45 || e === 46 || e === 95 || ae(e);
}
function nu(e) {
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
var ru = {
	tokenize: function(e, t, n) {
		let r = this;
		return S(e, function(e) {
			let i = r.events[r.events.length - 1];
			return i && i[1].type === "gfmFootnoteDefinitionIndent" && i[2].sliceSerialize(i[1], !0).length === 4 ? t(e) : n(e);
		}, "gfmFootnoteDefinitionIndent", 5);
	},
	partial: !0
};
function iu(e, t, n) {
	let r = this, i = r.events.length, a = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), o;
	for (; i--;) {
		let e = r.events[i][1];
		if (e.type === "labelImage") {
			o = e;
			break;
		}
		if (e.type === "gfmFootnoteCall" || e.type === "labelLink" || e.type === "label" || e.type === "image" || e.type === "link") break;
	}
	return function(i) {
		if (!o || !o._balanced) return n(i);
		let s = oe(r.sliceSerialize({
			start: o.end,
			end: r.now()
		}));
		return s.codePointAt(0) !== 94 || !a.includes(s.slice(1)) ? n(i) : (e.enter("gfmFootnoteCallLabelMarker"), e.consume(i), e.exit("gfmFootnoteCallLabelMarker"), t(i));
	};
}
function au(e, t) {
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
function ou(e, t, n) {
	let r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), a = 0, o;
	return function(t) {
		return e.enter("gfmFootnoteCall"), e.enter("gfmFootnoteCallLabelMarker"), e.consume(t), e.exit("gfmFootnoteCallLabelMarker"), s;
	};
	function s(t) {
		return t === 94 ? (e.enter("gfmFootnoteCallMarker"), e.consume(t), e.exit("gfmFootnoteCallMarker"), e.enter("gfmFootnoteCallString"), e.enter("chunkString").contentType = "string", c) : n(t);
	}
	function c(s) {
		if (a > 999 || s === 93 && !o || s === null || s === 91 || w(s)) return n(s);
		if (s === 93) {
			e.exit("chunkString");
			let a = e.exit("gfmFootnoteCallString");
			return i.includes(oe(r.sliceSerialize(a))) ? (e.enter("gfmFootnoteCallLabelMarker"), e.consume(s), e.exit("gfmFootnoteCallLabelMarker"), e.exit("gfmFootnoteCall"), t) : n(s);
		}
		return w(s) || (o = !0), a++, e.consume(s), s === 92 ? l : c;
	}
	function l(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), a++, c) : c(t);
	}
}
function su(e, t, n) {
	let r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), a, o = 0, s;
	return function(t) {
		return e.enter("gfmFootnoteDefinition")._container = !0, e.enter("gfmFootnoteDefinitionLabel"), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionLabelMarker"), c;
	};
	function c(t) {
		return t === 94 ? (e.enter("gfmFootnoteDefinitionMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionMarker"), e.enter("gfmFootnoteDefinitionLabelString"), e.enter("chunkString").contentType = "string", l) : n(t);
	}
	function l(t) {
		if (o > 999 || t === 93 && !s || t === null || t === 91 || w(t)) return n(t);
		if (t === 93) {
			e.exit("chunkString");
			let n = e.exit("gfmFootnoteDefinitionLabelString");
			return a = oe(r.sliceSerialize(n)), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionLabelMarker"), e.exit("gfmFootnoteDefinitionLabel"), d;
		}
		return w(t) || (s = !0), o++, e.consume(t), t === 92 ? u : l;
	}
	function u(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), o++, l) : l(t);
	}
	function d(t) {
		return t === 58 ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), i.includes(a) || i.push(a), S(e, f, "gfmFootnoteDefinitionWhitespace")) : n(t);
	}
	function f(e) {
		return t(e);
	}
}
function cu(e, t, n) {
	return e.check(de, t, e.attempt(ru, t, n));
}
function lu(e) {
	e.exit("gfmFootnoteDefinition");
}
// node_modules/.pnpm/micromark-extension-gfm-strikethrough@2.1.0/node_modules/micromark-extension-gfm-strikethrough/lib/syntax.js
function uu(e) {
	let t = (e || {}).singleTilde, n = {
		name: "strikethrough",
		tokenize: function(e, n, r) {
			let i = this.previous, a = this.events, o = 0;
			return function(t) {
				return i === 126 && a[a.length - 1][1].type !== "characterEscape" ? r(t) : (e.enter("strikethroughSequenceTemporary"), s(t));
			};
			function s(a) {
				let c = ce(i);
				if (a === 126) return o > 1 ? r(a) : (e.consume(a), o++, s);
				if (o < 2 && !t) return r(a);
				let l = e.exit("strikethroughSequenceTemporary"), u = ce(a);
				return l._open = !u || u === 2 && !!c, l._close = !c || c === 2 && !!u, n(a);
			}
		},
		resolveAll: function(e, t) {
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
					s && x(o, o.length, 0, ie(s, e.slice(r + 1, n), t)), x(o, o.length, 0, [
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
	};
	return t ??= !0, {
		text: { 126: n },
		insideSpan: { null: [n] },
		attentionMarkers: { null: [126] }
	};
}
// node_modules/.pnpm/micromark-extension-gfm-table@2.1.2/node_modules/micromark-extension-gfm-table/lib/edit-map.js
var du = class {
	constructor() {
		this.map = [], this.index = /* @__PURE__ */ new Map();
	}
	add(e, t, n) {
		fu(this, e, t, n);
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
function fu(e, t, n, r) {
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
function pu(e, t) {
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
function mu(e, t, n) {
	let r = this, i = 0, a = 0, o;
	return function(e) {
		let t = r.events.length - 1;
		for (; t > -1;) {
			let { type: e } = r.events[t][1];
			if (e === "lineEnding" || e === "linePrefix") t--;
			else break;
		}
		let i = t > -1 ? r.events[t][1].type : null, a = i === "tableHead" || i === "tableRow" ? b : s;
		return a === b && r.parser.lazy[r.now().line] ? n(e) : a(e);
	};
	function s(t) {
		return e.enter("tableHead"), e.enter("tableRow"), t === 124 || (o = !0, a += 1), c(t);
	}
	function c(t) {
		return t === null ? n(t) : _(t) ? a > 1 ? (a = 0, r.interrupt = !0, e.exit("tableRow"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), d) : n(t) : pe(t) ? S(e, c, "whitespace")(t) : (a += 1, o && (o = !1, i += 1), t === 124 ? (e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), o = !0, c) : (e.enter("data"), l(t)));
	}
	function l(t) {
		return t === null || t === 124 || w(t) ? (e.exit("data"), c(t)) : (e.consume(t), t === 92 ? u : l);
	}
	function u(t) {
		return t === 92 || t === 124 ? (e.consume(t), l) : l(t);
	}
	function d(t) {
		return r.interrupt = !1, r.parser.lazy[r.now().line] ? n(t) : (e.enter("tableDelimiterRow"), o = !1, pe(t) ? S(e, f, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : f(t));
	}
	function f(t) {
		return t === 45 || t === 58 ? m(t) : t === 124 ? (o = !0, e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), p) : ee(t);
	}
	function p(t) {
		return pe(t) ? S(e, m, "whitespace")(t) : m(t);
	}
	function m(t) {
		return t === 58 ? (a += 1, o = !0, e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), h) : t === 45 ? (a += 1, h(t)) : t === null || _(t) ? y(t) : ee(t);
	}
	function h(t) {
		return t === 45 ? (e.enter("tableDelimiterFiller"), g(t)) : ee(t);
	}
	function g(t) {
		return t === 45 ? (e.consume(t), g) : t === 58 ? (o = !0, e.exit("tableDelimiterFiller"), e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), v) : (e.exit("tableDelimiterFiller"), v(t));
	}
	function v(t) {
		return pe(t) ? S(e, y, "whitespace")(t) : y(t);
	}
	function y(n) {
		return n === 124 ? f(n) : n === null || _(n) ? !o || i !== a ? ee(n) : (e.exit("tableDelimiterRow"), e.exit("tableHead"), t(n)) : ee(n);
	}
	function ee(e) {
		return n(e);
	}
	function b(t) {
		return e.enter("tableRow"), te(t);
	}
	function te(n) {
		return n === 124 ? (e.enter("tableCellDivider"), e.consume(n), e.exit("tableCellDivider"), te) : n === null || _(n) ? (e.exit("tableRow"), t(n)) : pe(n) ? S(e, te, "whitespace")(n) : (e.enter("data"), x(n));
	}
	function x(t) {
		return t === null || t === 124 || w(t) ? (e.exit("data"), te(t)) : (e.consume(t), t === 92 ? ne : x);
	}
	function ne(t) {
		return t === 92 || t === 124 ? (e.consume(t), x) : x(t);
	}
}
function hu(e, t) {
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
	], s = !1, c = 0, l, u, d, f = new du();
	for (; ++n < e.length;) {
		let p = e[n], m = p[1];
		p[0] === "enter" ? m.type === "tableHead" ? (s = !1, c !== 0 && (_u(f, t, c, l, u), u = void 0, c = 0), l = {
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
		]])), i = m.type === "tableDelimiterRow" ? 2 : u ? 3 : 1) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") ? (r = !1, o[2] === 0 && (a[1] !== 0 && (o[0] = o[1], d = gu(f, t, a, i, void 0, d), a = [
			0,
			0,
			0,
			0
		]), o[2] = n)) : m.type === "tableCellDivider" && (r ? r = !1 : (a[1] !== 0 && (o[0] = o[1], d = gu(f, t, a, i, void 0, d)), a = o, o = [
			a[1],
			n,
			0,
			0
		])) : m.type === "tableHead" ? (s = !0, c = n) : m.type === "tableRow" || m.type === "tableDelimiterRow" ? (c = n, a[1] === 0 ? o[1] !== 0 && (d = gu(f, t, o, i, n, d)) : (o[0] = o[1], d = gu(f, t, a, i, n, d)), i = 0) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") && (o[3] = n);
	}
	for (c !== 0 && _u(f, t, c, l, u), f.consume(t.events), n = -1; ++n < t.events.length;) {
		let e = t.events[n];
		e[0] === "enter" && e[1].type === "table" && (e[1]._align = pu(t.events, n));
	}
	return e;
}
function gu(e, t, n, r, i, a) {
	let o = r === 1 ? "tableHeader" : r === 2 ? "tableDelimiter" : "tableData";
	n[0] !== 0 && (a.end = Object.assign({}, ed(t.events, n[0])), e.add(n[0], 0, [[
		"exit",
		a,
		t
	]]));
	let s = ed(t.events, n[1]);
	if (a = {
		type: o,
		start: Object.assign({}, s),
		end: Object.assign({}, s)
	}, e.add(n[1], 0, [[
		"enter",
		a,
		t
	]]), n[2] !== 0) {
		let i = ed(t.events, n[2]), a = ed(t.events, n[3]), o = {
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
	return i !== void 0 && (a.end = Object.assign({}, ed(t.events, i)), e.add(i, 0, [[
		"exit",
		a,
		t
	]]), a = void 0), a;
}
function _u(e, t, n, r, i) {
	let a = [], o = ed(t.events, n);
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
function ed(e, t) {
	let n = e[t], r = n[0] === "enter" ? "start" : "end";
	return n[1][r];
}
// node_modules/.pnpm/micromark-extension-gfm-task-list-item@2.1.0/node_modules/micromark-extension-gfm-task-list-item/lib/syntax.js
var td = {
	name: "tasklistCheck",
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return r.previous !== null || !r._gfmTasklistFirstContentOfListItem ? n(t) : (e.enter("taskListCheck"), e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), i);
		};
		function i(t) {
			return w(t) ? (e.enter("taskListCheckValueUnchecked"), e.consume(t), e.exit("taskListCheckValueUnchecked"), a) : t === 88 || t === 120 ? (e.enter("taskListCheckValueChecked"), e.consume(t), e.exit("taskListCheckValueChecked"), a) : n(t);
		}
		function a(t) {
			return t === 93 ? (e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), e.exit("taskListCheck"), o) : n(t);
		}
		function o(r) {
			return _(r) ? t(r) : pe(r) ? e.check({ tokenize: nd }, t, n)(r) : n(r);
		}
	}
};
function nd(e, t, n) {
	return S(e, function(e) {
		return e === null ? n(e) : t(e);
	}, "whitespace");
}
// node_modules/.pnpm/micromark-extension-gfm@3.0.0/node_modules/micromark-extension-gfm/index.js
function rd(e) {
	return re([
		{ text: N },
		{
			document: { 91: {
				name: "gfmFootnoteDefinition",
				tokenize: su,
				continuation: { tokenize: cu },
				exit: lu
			} },
			text: {
				91: {
					name: "gfmFootnoteCall",
					tokenize: ou
				},
				93: {
					name: "gfmPotentialFootnoteCall",
					add: "after",
					tokenize: iu,
					resolveTo: au
				}
			}
		},
		uu(e),
		{ flow: { null: {
			name: "table",
			tokenize: mu,
			resolveAll: hu
		} } },
		{ text: { 91: td } }
	]);
}
// node_modules/.pnpm/remark-gfm@4.0.1/node_modules/remark-gfm/lib/index.js
var id = {};
function ad(e) {
	let t = this, n = e || id, r = t.data(), i = r.micromarkExtensions ||= [], a = r.fromMarkdownExtensions ||= [], o = r.toMarkdownExtensions ||= [];
	i.push(rd(n)), a.push(ol()), o.push(sl(n));
}
// node_modules/.pnpm/@milkdown+preset-gfm@7.27.0_@types+mdast@4.0.4_micromark-util-types@2.0.3_micromark@4.0.3/node_modules/@milkdown/preset-gfm/lib/index.js
function P(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/preset-gfm",
		...t
	} }), e;
}
var od = /* @__PURE__ */ (() => {
	let e = tt("strike_through");
	return P(e, {
		displayName: "Attr<strikethrough>",
		group: "Strikethrough"
	}), e;
})(), sd = /* @__PURE__ */ (() => {
	let e = _e("strike_through", (e) => ({
		parseDOM: [{ tag: "del" }, {
			style: "text-decoration",
			getAttrs: (e) => e === "line-through"
		}],
		toDOM: (t) => ["del", e.get(od.key)(t)],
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
	return P(e.mark, {
		displayName: "MarkSchema<strikethrough>",
		group: "Strikethrough"
	}), P(e.ctx, {
		displayName: "MarkSchemaCtx<strikethrough>",
		group: "Strikethrough"
	}), e;
})(), cd = /* @__PURE__ */ (() => {
	let e = D("ToggleStrikeThrough", (e) => () => ee(sd.type(e)));
	return P(e, {
		displayName: "Command<ToggleStrikethrough>",
		group: "Strikethrough"
	}), e;
})(), ld = /* @__PURE__ */ (() => {
	let e = ot((e) => fe(/(?<![\w:/])(~{1,2})(.+?)\1(?!\w|\/)$/, sd.type(e)));
	return P(e, {
		displayName: "InputRule<strikethrough>",
		group: "Strikethrough"
	}), e;
})(), ud = /* @__PURE__ */ (() => {
	let e = at("strikeThroughKeymap", { ToggleStrikethrough: {
		shortcuts: "Mod-Alt-x",
		command: (e) => {
			let t = e.get(C);
			return () => t.call(cd.key);
		}
	} });
	return P(e.ctx, {
		displayName: "KeymapCtx<strikethrough>",
		group: "Strikethrough"
	}), P(e.shortcuts, {
		displayName: "Keymap<strikethrough>",
		group: "Strikethrough"
	}), e;
})();
function dd(e, t) {
	let n = t.content.firstChild;
	t.childCount !== 1 || n?.type.name !== "paragraph" ? e.next(t.content) : e.next(_t(n.content));
}
var F = lr({
	tableGroup: "block",
	cellContent: "paragraph",
	cellAttributes: { alignment: {
		default: "left",
		getFromDOM: (e) => e.style.textAlign || "left",
		setDOMAttr: (e, t) => {
			e && (t.style = `text-align: ${e}`);
		}
	} }
});
function fd(e) {
	return e?.map((e) => ({
		...e,
		getAttrs: (t) => {
			let n = e.getAttrs?.(t);
			return n ? {
				...n,
				colspan: 1,
				rowspan: 1,
				colwidth: n.colwidth?.length === 1 ? n.colwidth : null
			} : n ?? null;
		}
	}));
}
var I = /* @__PURE__ */ (() => {
	let e = E("table", () => ({
		...F.table,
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
	return P(e.node, {
		displayName: "NodeSchema<table>",
		group: "Table"
	}), P(e.ctx, {
		displayName: "NodeSchemaCtx<table>",
		group: "Table"
	}), e;
})(), pd = /* @__PURE__ */ (() => {
	let e = E("table_header_row", () => ({
		...F.table_row,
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
	return P(e.node, {
		displayName: "NodeSchema<tableHeaderRow>",
		group: "Table"
	}), P(e.ctx, {
		displayName: "NodeSchemaCtx<tableHeaderRow>",
		group: "Table"
	}), e;
})(), md = /* @__PURE__ */ (() => {
	let e = E("table_row", () => ({
		...F.table_row,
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
	return P(e.node, {
		displayName: "NodeSchema<tableRow>",
		group: "Table"
	}), P(e.ctx, {
		displayName: "NodeSchemaCtx<tableRow>",
		group: "Table"
	}), e;
})(), hd = /* @__PURE__ */ (() => {
	let e = E("table_cell", () => ({
		...F.table_cell,
		disableDropCursor: !0,
		parseDOM: fd(F.table_cell.parseDOM),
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
				e.openNode("tableCell"), dd(e, t), e.closeNode();
			}
		}
	}));
	return P(e.node, {
		displayName: "NodeSchema<tableCell>",
		group: "Table"
	}), P(e.ctx, {
		displayName: "NodeSchemaCtx<tableCell>",
		group: "Table"
	}), e;
})(), gd = /* @__PURE__ */ (() => {
	let e = E("table_header", () => ({
		...F.table_header,
		disableDropCursor: !0,
		parseDOM: fd(F.table_header.parseDOM),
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
				e.openNode("tableCell"), dd(e, t), e.closeNode();
			}
		}
	}));
	return P(e.node, {
		displayName: "NodeSchema<tableHeader>",
		group: "Table"
	}), P(e.ctx, {
		displayName: "NodeSchemaCtx<tableHeader>",
		group: "Table"
	}), e;
})();
function _d(e, t = 3, n = 3) {
	let r = Array(n).fill(0).map(() => hd.type(e).createAndFill()), i = Array(n).fill(0).map(() => gd.type(e).createAndFill()), a = Array(t).fill(0).map((t, n) => n === 0 ? pd.type(e).create(null, i) : md.type(e).create(null, r));
	return I.type(e).create(null, a);
}
function ef(e) {
	return (t, r) => (i) => {
		r ??= i.selection.from;
		let a = i.doc.resolve(r), o = n((e) => e.type.name === "table")(a), s = o ? {
			node: o.node,
			from: o.start
		} : void 0, c = e === "row";
		if (s) {
			let e = rr.get(s.node);
			if (t >= 0 && t < (c ? e.height : e.width)) {
				let n = e.positionAt(c ? t : e.height - 1, c ? e.width - 1 : t, s.node), r = i.doc.resolve(s.from + n), a = c ? or.rowSelection : or.colSelection, o = e.positionAt(c ? t : 0, c ? 0 : t, s.node), l = i.doc.resolve(s.from + o);
				return u(i.setSelection(a(r, l)));
			}
		}
		return i;
	};
}
var tf = ef("row"), nf = ef("col");
function rf(e, t, { map: n, tableStart: r, table: i }, a) {
	let o = Array(a).fill(0).reduce((e, t, n) => e + i.child(n).nodeSize, r), s = Array(n.width).fill(0).map((t, r) => {
		let a = i.nodeAt(n.map[r]);
		return hd.type(e).createAndFill({ alignment: a?.attrs.alignment });
	});
	return t.insert(o, md.type(e).create(null, s)), t;
}
function af(e) {
	let t = mn(e.$from);
	if (!t) return;
	let n = rr.get(t.node);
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
function of(e) {
	let t = af(e.selection);
	if (t && t[0]) {
		let n = e.doc.resolve(t[0].pos), r = t[t.length - 1];
		if (r) {
			let t = e.doc.resolve(r.pos);
			return u(e.setSelection(new or(t, n)));
		}
	}
	return e;
}
var sf = /* @__PURE__ */ (() => {
	let e = D("GoToPrevTableCell", () => () => hn(-1));
	return P(e, {
		displayName: "Command<goToPrevTableCellCommand>",
		group: "Table"
	}), e;
})(), cf = /* @__PURE__ */ (() => {
	let e = D("GoToNextTableCell", () => () => hn(1));
	return P(e, {
		displayName: "Command<goToNextTableCellCommand>",
		group: "Table"
	}), e;
})(), lf = /* @__PURE__ */ (() => {
	let e = D("ExitTable", (e) => () => (t, n) => {
		if (!ir(t)) return !1;
		let { $head: r } = t.selection, i = f(r, I.type(e));
		if (!i) return !1;
		let { to: a } = i, o = t.tr.replaceWith(a, a, an.type(e).createAndFill());
		return o.setSelection(he.near(o.doc.resolve(a), 1)).scrollIntoView(), n?.(o), !0;
	});
	return P(e, {
		displayName: "Command<breakTableCommand>",
		group: "Table"
	}), e;
})(), uf = /* @__PURE__ */ (() => {
	let e = D("InsertTable", (e) => ({ row: t, col: n } = {}) => (r, i) => {
		let { selection: a, tr: o } = r, { from: s } = a, c = _d(e, t, n), l = o.replaceSelectionWith(c), u = he.findFrom(l.doc.resolve(s), 1, !0);
		return u && l.setSelection(u), i?.(l), !0;
	});
	return P(e, {
		displayName: "Command<insertTableCommand>",
		group: "Table"
	}), e;
})(), df = /* @__PURE__ */ (() => {
	let e = D("MoveRow", () => ({ from: e, to: t, pos: n } = {}) => _n({
		from: e ?? 0,
		to: t ?? 0,
		pos: n
	}));
	return P(e, {
		displayName: "Command<moveRowCommand>",
		group: "Table"
	}), e;
})(), ff = /* @__PURE__ */ (() => {
	let e = D("MoveCol", () => ({ from: e, to: t, pos: n } = {}) => nr({
		from: e ?? 0,
		to: t ?? 0,
		pos: n
	}));
	return P(e, {
		displayName: "Command<moveColCommand>",
		group: "Table"
	}), e;
})(), pf = /* @__PURE__ */ (() => {
	let e = D("SelectRow", () => (e = { index: 0 }) => (t, n) => {
		let { tr: r } = t;
		return !!n?.(tf(e.index, e.pos)(r));
	});
	return P(e, {
		displayName: "Command<selectRowCommand>",
		group: "Table"
	}), e;
})(), mf = /* @__PURE__ */ (() => {
	let e = D("SelectCol", () => (e = { index: 0 }) => (t, n) => {
		let { tr: r } = t;
		return !!n?.(nf(e.index, e.pos)(r));
	});
	return P(e, {
		displayName: "Command<selectColCommand>",
		group: "Table"
	}), e;
})(), hf = /* @__PURE__ */ (() => {
	let e = D("SelectTable", () => () => (e, t) => {
		let { tr: n } = e;
		return !!t?.(of(n));
	});
	return P(e, {
		displayName: "Command<selectTableCommand>",
		group: "Table"
	}), e;
})(), gf = /* @__PURE__ */ (() => {
	let e = D("DeleteSelectedCells", () => () => (e, t) => {
		let { selection: n } = e;
		if (!(n instanceof or)) return !1;
		let r = n.isRowSelection(), i = n.isColSelection();
		return r && i ? sr(e, t) : i ? pn(e, t) : tr(e, t);
	});
	return P(e, {
		displayName: "Command<deleteSelectedCellsCommand>",
		group: "Table"
	}), e;
})(), _f = /* @__PURE__ */ (() => {
	let e = D("AddColBefore", () => () => er);
	return P(e, {
		displayName: "Command<addColBeforeCommand>",
		group: "Table"
	}), e;
})(), ep = /* @__PURE__ */ (() => {
	let e = D("AddColAfter", () => () => ar);
	return P(e, {
		displayName: "Command<addColAfterCommand>",
		group: "Table"
	}), e;
})(), tp = /* @__PURE__ */ (() => {
	let e = D("AddRowBefore", (e) => () => (t, n) => {
		if (!ir(t)) return !1;
		if (n) {
			let r = gn(t);
			n(rf(e, t.tr, r, r.top));
		}
		return !0;
	});
	return P(e, {
		displayName: "Command<addRowBeforeCommand>",
		group: "Table"
	}), e;
})(), np = /* @__PURE__ */ (() => {
	let e = D("AddRowAfter", (e) => () => (t, n) => {
		if (!ir(t)) return !1;
		if (n) {
			let r = gn(t);
			n(rf(e, t.tr, r, r.bottom));
		}
		return !0;
	});
	return P(e, {
		displayName: "Command<addRowAfterCommand>",
		group: "Table"
	}), e;
})(), rp = /* @__PURE__ */ (() => {
	let e = D("SetAlign", () => (e = "left") => fn("alignment", e));
	return P(e, {
		displayName: "Command<setAlignCommand>",
		group: "Table"
	}), e;
})(), ip = 100, ap = /* @__PURE__ */ (() => {
	let e = ot((e) => new ne(/^\|(?<col>\d+)[xX](?<row>\d+)\|\s$/, (t, n, r, i) => {
		let a = t.doc.resolve(r);
		if (!a.node(-1).canReplaceWith(a.index(-1), a.indexAfter(-1), I.type(e))) return null;
		let o = Number(n.groups?.col ?? 0), s = Math.max(Number(n.groups?.row ?? 0), 2);
		if (o < 1 || o > ip || s > ip) return null;
		let c = _d(e, s, o), l = t.tr.replaceRangeWith(r, i, c);
		return l.setSelection(T.create(l.doc, r + 3)).scrollIntoView();
	}));
	return P(e, {
		displayName: "InputRule<insertTableInputRule>",
		group: "Table"
	}), e;
})(), op = /* @__PURE__ */ (() => {
	let t = nt((t) => ({ run: (n, r, a) => {
		if (a) return n;
		function o(n) {
			let r = n.childCount, a = n.lastChild?.childCount ?? 0;
			if (r === 0 || a === 0) return an.type(t).create();
			let o = n.firstChild;
			if (!(a > 0 && o && o.childCount === 0)) return n;
			if (r >= 3) {
				let e = n.child(1), i = [];
				for (let n = 0; n < e.childCount; n++) {
					let r = e.child(n);
					i.push(gd.type(t).create(r.attrs, r.content, r.marks));
				}
				let a = o.type.create(o.attrs, i), s = [];
				for (let e = 2; e < r; e++) s.push(n.child(e));
				return n.type.create(n.attrs, [a, ...s]);
			}
			let s = Array(a).fill(0).map(() => gd.type(t).createAndFill()), c = new i(e.from(s), 0, 0), l = o.replace(0, 0, c);
			return n.replace(0, o.nodeSize, new i(e.from(l), 0, 0));
		}
		function s(n) {
			let r = md.type(t), i = [], a = [], s = !1;
			function c() {
				if (a.length === 0) return;
				let e = pd.type(t).createAndFill(), n = I.type(t).create(null, [e, ...a]);
				i.push(o(n)), a = [];
			}
			return n.forEach((e) => {
				e.type === r ? (s = !0, a.push(e)) : (c(), i.push(e));
			}), c(), s ? e.from(i) : n;
		}
		function c(n) {
			let r = s(n), i = r !== n, a = [];
			return r.forEach((e) => {
				if (e.type === I.type(t)) {
					let t = o(e);
					t !== e && (i = !0), a.push(t);
				} else if (e.childCount > 0) {
					let t = c(e.content);
					t === e.content ? a.push(e) : (i = !0, a.push(e.copy(t)));
				} else a.push(e);
			}), i ? e.from(a) : n;
		}
		let l = c(n.content);
		return l = function(n) {
			let r = [], i = [];
			n.forEach((e) => i.push(e));
			for (let e = 0; e < i.length; e++) {
				let n = i[e], a = i[e + 1];
				n.type === an.type(t) && n.content.size === 0 && a && a.type === I.type(t) || r.push(n);
			}
			return r.length < i.length ? e.from(r) : n;
		}(l), new i(e.from(l), n.openStart, n.openEnd);
	} }));
	return P(t, {
		displayName: "PasteRule<table>",
		group: "Table"
	}), t;
})(), sp = /* @__PURE__ */ (() => {
	let e = at("tableKeymap", {
		NextCell: {
			priority: 100,
			shortcuts: ["Mod-]", "Tab"],
			command: (e) => {
				let t = e.get(C);
				return () => t.call(cf.key);
			}
		},
		PrevCell: {
			shortcuts: ["Mod-[", "Shift-Tab"],
			command: (e) => {
				let t = e.get(C);
				return () => t.call(sf.key);
			}
		},
		ExitTable: {
			shortcuts: ["Mod-Enter", "Enter"],
			command: (e) => {
				let t = e.get(C);
				return () => t.call(lf.key);
			}
		}
	});
	return P(e.ctx, {
		displayName: "KeymapCtx<table>",
		group: "Table"
	}), P(e.shortcuts, {
		displayName: "Keymap<table>",
		group: "Table"
	}), e;
})(), cp = "footnote_definition", lp = "footnoteDefinition", L = /* @__PURE__ */ (() => {
	let e = E("footnote_definition", () => ({
		group: "block",
		content: "block+",
		defining: !0,
		attrs: { label: {
			default: "",
			validate: "string"
		} },
		parseDOM: [{
			tag: `dl[data-type="${cp}"]`,
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw t(e);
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
					"data-type": cp
				},
				["dt", t],
				["dd", 0]
			];
		},
		parseMarkdown: {
			match: ({ type: e }) => e === lp,
			runner: (e, t, n) => {
				e.openNode(n, { label: t.label }).next(t.children).closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === cp,
			runner: (e, t) => {
				e.openNode(lp, void 0, {
					label: t.attrs.label,
					identifier: t.attrs.label
				}).next(t.content).closeNode();
			}
		}
	}));
	return P(e.ctx, {
		displayName: "NodeSchemaCtx<footnodeDef>",
		group: "Footnote"
	}), P(e.node, {
		displayName: "NodeSchema<footnodeDef>",
		group: "Footnote"
	}), e;
})(), up = "footnote_reference", R = /* @__PURE__ */ (() => {
	let e = E("footnote_reference", () => ({
		group: "inline",
		inline: !0,
		atom: !0,
		attrs: { label: {
			default: "",
			validate: "string"
		} },
		parseDOM: [{
			tag: `sup[data-type="${up}"]`,
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw t(e);
				return { label: e.dataset.label };
			}
		}],
		toDOM: (e) => {
			let t = e.attrs.label;
			return [
				"sup",
				{
					"data-label": t,
					"data-type": up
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
			match: (e) => e.type.name === up,
			runner: (e, t) => {
				e.addNode("footnoteReference", void 0, void 0, {
					label: t.attrs.label,
					identifier: t.attrs.label
				});
			}
		}
	}));
	return P(e.ctx, {
		displayName: "NodeSchemaCtx<footnodeRef>",
		group: "Footnote"
	}), P(e.node, {
		displayName: "NodeSchema<footnodeRef>",
		group: "Footnote"
	}), e;
})(), dp = 999, fp = "footnote_reference", pp = `[^\\s[\\]\\uFFFC]{1,${dp}}`, mp = RegExp(`^${pp}$`);
function hp(e) {
	return typeof e == "string" && mp.test(e);
}
function z(e) {
	return String(e ?? "").toLowerCase().toUpperCase().toLowerCase();
}
function gp(e, t, n) {
	let r = z(n), i = [];
	return e.descendants((e, n) => (e.type === t && z(e.attrs.label) === r && i.push({
		node: e,
		pos: n
	}), !e.isTextblock)), i;
}
function _p(e) {
	let t = /* @__PURE__ */ new Set(), n = "0";
	for (let r of e) {
		if (!/^\d+$/.test(r)) continue;
		let e = r.replace(/^0+(?=\d)/, "");
		t.add(e), (e.length > n.length || e.length === n.length && e > n) && (n = e);
	}
	let r = 0;
	for (; r < n.length && n[n.length - 1 - r] === "9";) r += 1;
	let i = n.slice(0, n.length - r), a = i.length > 0 ? Number(i[i.length - 1]) + 1 : 1, o = i.slice(0, -1) + String(a) + "0".repeat(r);
	if (o.length <= dp) return o;
	let s = 1;
	for (; t.has(String(s));) s += 1;
	return String(s);
}
function em(e, t, n) {
	let { doc: r } = e, i = r.content.size, a = [], o = t.schema.nodes[fp];
	r.descendants((e) => {
		if (e.type !== o) return;
		let t = z(e.attrs.label);
		a.includes(t) || a.push(t);
	});
	let s = a.indexOf(z(n)), c, l;
	if (r.forEach((e, n) => {
		e.type === t && (l = n + e.nodeSize, c == null && s >= 0 && a.indexOf(z(e.attrs.label)) > s && (c = n));
	}), c != null) i = c;
	else if (l != null) i = l;
	else {
		let e = r.lastChild;
		e && r.childCount > 1 && e.type.name === "paragraph" && e.content.size === 0 && (i -= e.nodeSize);
	}
	return e.insert(i, t.createAndFill({ label: n })), i;
}
function tm(e, t, n) {
	let r = z(n), i = [];
	return e.descendants((e, n) => {
		e.type === t && z(e.attrs.label) === r && i.push({
			node: e,
			pos: n
		});
	}), i;
}
var nm = /* @__PURE__ */ (() => {
	let e = D("InsertFootnote", (e) => (t) => (n, r) => {
		let i = R.type(e), a = L.type(e), { $to: o } = n.selection, s = o.index();
		if (!o.parent.inlineContent || !o.parent.canReplaceWith(s, s, i) || t != null && !hp(t)) return !1;
		if (!r) return !0;
		let c = t ?? function(e, t, n) {
			let r = [];
			return e.descendants((e) => {
				(e.type === t || e.type === n) && r.push(String(e.attrs.label));
			}), _p(r);
		}(n.doc, i, a), l = n.tr.insert(o.pos, i.create({ label: c }));
		if (gp(l.doc, a, c).length > 0) l.setSelection(T.create(l.doc, o.pos + 1));
		else {
			let e = em(l, a, c);
			l.setSelection(he.near(l.doc.resolve(e + 1), 1));
		}
		return r(l.scrollIntoView()), !0;
	});
	return P(e, {
		displayName: "Command<insertFootnoteCommand>",
		group: "Footnote"
	}), e;
})();
function rm(e, t) {
	let { selection: n } = e, r = n instanceof te ? n.node : n.empty ? n.$from.nodeBefore : null;
	return r?.type === t ? String(r.attrs.label) : void 0;
}
var im = /* @__PURE__ */ (() => {
	let e = D("GoToFootnoteDefinition", (e) => (t) => (n, r) => {
		let i = t ?? rm(n, R.type(e));
		if (i == null) return !1;
		let a = L.type(e), [o] = gp(n.doc, a, i);
		if (!o) return !1;
		let s;
		return o.node.descendants((e, t) => e.type === a ? !1 : !e.isTextblock && !e.isLeaf || (s = o.pos + 1 + t + e.nodeSize, !1)), s != null && (r?.(n.tr.setSelection(he.near(n.doc.resolve(s), -1)).scrollIntoView()), !0);
	});
	return P(e, {
		displayName: "Command<goToFootnoteDefinitionCommand>",
		group: "Footnote"
	}), e;
})(), am = /* @__PURE__ */ (() => {
	let e = D("GoToFootnoteReference", (e) => (t) => (n, r) => {
		let i = t ?? f(n.selection.$from, L.type(e))?.node.attrs.label;
		if (i == null) return !1;
		let [a] = tm(n.doc, R.type(e), String(i));
		if (!a) return !1;
		let o = a.pos + a.node.nodeSize;
		return r?.(n.tr.setSelection(T.create(n.doc, o)).scrollIntoView()), !0;
	});
	return P(e, {
		displayName: "Command<goToFootnoteReferenceCommand>",
		group: "Footnote"
	}), e;
})(), om = /* @__PURE__ */ (() => {
	let e = D("AddFootnoteDefinition", (e) => (t) => (n, r) => {
		let i = R.type(e), a = L.type(e), o = t ?? rm(n, i);
		if (!o || !hp(o) || tm(n.doc, i, o).length === 0 || gp(n.doc, a, o).length > 0) return !1;
		if (r) {
			let e = n.tr, t = em(e, a, o);
			e.setSelection(he.near(e.doc.resolve(t + 1), 1)), r(e.scrollIntoView());
		}
		return !0;
	});
	return P(e, {
		displayName: "Command<addFootnoteDefinitionCommand>",
		group: "Footnote"
	}), e;
})(), sm = /* @__PURE__ */ (() => {
	let e = D("RemoveUnreferencedFootnotes", (e) => (t) => (n, r) => {
		let i = R.type(e), a = L.type(e), o = [], s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = [];
		n.doc.descendants((e, t) => {
			if (e.type !== i && e.type !== a) return;
			for (; l.length > 0 && l[l.length - 1].end <= t;) l.pop();
			let n = z(e.attrs.label);
			if (e.type === a) {
				o.push({
					pos: t,
					size: e.nodeSize,
					key: n
				}), l.push({
					end: t + e.nodeSize,
					key: n
				});
				return;
			}
			s.set(n, (s.get(n) ?? 0) + 1);
			let r = l[l.length - 1]?.key;
			if (r == null) return;
			let u = c.get(r);
			u ? u.push(n) : c.set(r, [n]);
		});
		let u = t == null ? null : z(t), d = /* @__PURE__ */ new Set(), f = [...new Set(o.map(({ key: e }) => e))].filter((e) => !s.get(e) && (u == null || e === u));
		for (let e = f.pop(); e != null; e = f.pop()) if (!d.has(e) && (d.add(e), u == null)) for (let t of c.get(e) ?? []) {
			let e = (s.get(t) ?? 0) - 1;
			s.set(t, e), e === 0 && f.push(t);
		}
		let p = (e) => d.has(e), m = o.filter(({ key: e }) => p(e));
		if (m.length === 0) return !1;
		if (r) {
			let e = n.tr;
			for (let { pos: t, size: n } of m.reverse()) {
				let r = e.mapping.map(t, 1), i = e.mapping.map(t + n, -1);
				if (i <= r) continue;
				let o = [];
				if (e.doc.nodeAt(r)?.descendants((e) => e.type !== a || p(z(e.attrs.label)) ? !0 : (o.push(e), !1)), o.length > 0) {
					e.replaceWith(r, i, o);
					continue;
				}
				let { parent: s } = e.doc.resolve(r), c = s.childCount === 1 ? s.type.contentMatch.defaultType?.createAndFill() : null;
				c ? e.replaceWith(r, i, c) : e.delete(r, i);
			}
			r(e);
		}
		return !0;
	});
	return P(e, {
		displayName: "Command<removeUnreferencedFootnotesCommand>",
		group: "Footnote"
	}), e;
})(), cm = /* @__PURE__ */ (() => {
	let e = D("RenumberFootnotes", (e) => () => (t, n) => {
		let r = R.type(e), i = L.type(e), a = [], o = [];
		t.doc.descendants((e, t) => {
			let n = e.type === r ? a : e.type === i ? o : null, s = String(e.attrs.label);
			n?.push({
				pos: t,
				key: z(s),
				label: s
			});
		});
		let s = new Set(o.map(({ key: e }) => e)), c = /* @__PURE__ */ new Map(), l = (e) => {
			c.has(e) || c.set(e, String(c.size + 1));
		};
		for (let { key: e } of a) s.has(e) && l(e);
		for (let { key: e } of o) l(e);
		for (let { key: e } of a) l(e);
		let u = [...a, ...o].filter(({ key: e, label: t }) => c.get(e) !== t);
		if (u.length === 0) return !1;
		if (n) {
			let e = t.tr;
			for (let { pos: t, key: n } of u) e.setNodeAttribute(t, "label", c.get(n));
			n(e);
		}
		return !0;
	});
	return P(e, {
		displayName: "Command<renumberFootnotesCommand>",
		group: "Footnote"
	}), e;
})(), lm = /* @__PURE__ */ (() => {
	let e = ot((e) => new ne(RegExp(`\\[\\^(${pp})\\]$`), (t, n, r, i) => {
		let a = n[1];
		if (!a) return null;
		let o = t.doc.resolve(r);
		if (o.parentOffset === 0) return null;
		let s = R.type(e), c = L.type(e), l = o.index();
		if (!o.parent.canReplaceWith(l, l, s)) return null;
		let u = t.tr.replaceWith(r, i, s.create({ label: a }));
		return gp(u.doc, c, a).length === 0 && em(u, c, a), u;
	}, { inCodeMark: !1 }));
	return P(e, {
		displayName: "InputRule<footnoteReferenceInputRule>",
		group: "Footnote"
	}), e;
})(), um = /* @__PURE__ */ (() => {
	let e = ot((e) => new ne(RegExp(`^\\[\\^(${pp})\\]:\\s$`), (t, n, r, i) => {
		let a = n[1];
		if (!a || t.doc.resolve(r).parentOffset !== 0) return null;
		let s = L.type(e), c = t.tr.delete(r, i), l = c.doc.resolve(r).blockRange(), u = l && o(l, s, { label: a });
		return !l || !u ? null : (c.wrap(l, u), gp(c.doc, s, a).filter(({ node: e, pos: t }) => t !== l.start && e.childCount === 1 && e.firstChild.isTextblock && e.firstChild.content.size === 0).reverse().forEach(({ node: e, pos: t }) => c.delete(t, t + e.nodeSize)), c);
	}, { inCodeMark: !1 }));
	return P(e, {
		displayName: "InputRule<footnoteDefinitionInputRule>",
		group: "Footnote"
	}), e;
})(), dm = /* @__PURE__ */ (() => {
	let e = at("footnoteKeymap", {
		InsertFootnote: {
			shortcuts: "Mod-Alt-f",
			command: (e) => {
				let t = e.get(C);
				return () => t.call(nm.key);
			}
		},
		GoToFootnoteDefinition: {
			shortcuts: "Mod-Alt-ArrowDown",
			command: (e) => {
				let t = e.get(C);
				return () => t.call(im.key);
			}
		},
		GoToFootnoteReference: {
			shortcuts: "Mod-Alt-ArrowUp",
			command: (e) => {
				let t = e.get(C);
				return () => t.call(am.key);
			}
		}
	});
	return P(e.ctx, {
		displayName: "KeymapCtx<footnote>",
		group: "Footnote"
	}), P(e.shortcuts, {
		displayName: "Keymap<footnote>",
		group: "Footnote"
	}), e;
})();
function fm(e, t) {
	let n = 0, r = t ? e.firstChild : e.lastChild;
	for (; r && !r.isLeaf && (n += 1, !r.isTextblock);) r = t ? r.firstChild : r.lastChild;
	return n;
}
function pm(e, t) {
	if (/^\d+$/.test(e)) return _p(t);
	let n = 2;
	for (; t.has(z(`${e}-${n}`));) n += 1;
	let r = `${e}-${n}`;
	return hp(r) ? r : _p(t);
}
function mm(e) {
	let t = /* @__PURE__ */ new Set(), n = e.content.firstChild;
	for (let r = 0; n && r < e.openStart; r++) t.add(n), n = n.firstChild;
	n = e.content.lastChild;
	for (let r = 0; n && r < e.openEnd; r++) t.add(n), n = n.lastChild;
	return t;
}
function hm(t, n, r) {
	let i = [];
	return t.forEach((e) => {
		let t = n(e);
		if (!t) return;
		if (t.isLeaf || t.isText) {
			i.push(t);
			return;
		}
		let a = hm(t.content, n, r);
		if (a.size > 0 || t.content.size === 0) {
			i.push(t.copy(a));
			return;
		}
		let o = t.type === r ? t.type.createAndFill(t.attrs) : null;
		o && i.push(o);
	}), e.fromArray(i);
}
function gm(e, t) {
	return t.includes(e.type);
}
var _m = /* @__PURE__ */ (() => {
	let e = nt((e) => ({ run: (t, n) => {
		let r = R.type(e), a = L.type(e), o = [r, a], s = mm(t), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set(), u = !1;
		if (t.content.descendants((e) => {
			let t = z(e.attrs.label);
			e.type === r ? l.add(t) : e.type === a && !s.has(e) && (c.has(t) ? u = !0 : c.set(t, e));
		}), c.size === 0) return t;
		let d = function(e) {
			let t = e.dragging;
			return t ? t.move ? t.node ?? e.state.selection : null : e.state.selection;
		}(n), f = /* @__PURE__ */ new Set([...c.keys(), ...l]), p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set();
		n.state.doc.descendants((e, t) => {
			if (!gm(e, o) || d && t >= d.from && t + e.nodeSize <= d.to) return;
			let n = z(e.attrs.label);
			f.add(n), e.type !== a || p.has(n) || (p.set(n, e), d && t < d.to && t + e.nodeSize > d.from && m.add(n));
		});
		let h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set();
		for (let [e, t] of c) {
			let n = p.get(e);
			n && (!m.has(e) && n.content.eq(t.content) ? g.add(e) : h.add(e));
		}
		for (let e = !0; e;) {
			e = !1;
			for (let t of g) {
				let n = !1;
				c.get(t).descendants((e) => {
					gm(e, o) && (n ||= h.has(z(e.attrs.label)));
				}), n && (g.delete(t), h.add(t), e = !0);
			}
		}
		let _ = g, v = /* @__PURE__ */ new Map();
		for (let e of c.keys()) {
			if (!h.has(e)) continue;
			let t = pm(String(c.get(e).attrs.label), f);
			f.add(z(t)), v.set(e, t);
		}
		if (_.size === 0 && v.size === 0 && !u) return t;
		let y = hm(t.content, (e) => {
			if (!gm(e, o) || s.has(e)) return e;
			let t = z(e.attrs.label);
			if (e.type === a && (_.has(t) || c.get(t) !== e)) return null;
			let n = v.get(t);
			return n == null ? e : e.type.create({
				...e.attrs,
				label: n
			}, e.content, e.marks);
		}, a);
		return new i(y, Math.min(t.openStart, fm(y, !0)), Math.min(t.openEnd, fm(y, !1)));
	} }));
	return P(e, {
		displayName: "PasteRule<footnote>",
		group: "Footnote"
	}), e;
})(), eh = cn.extendSchema((e) => (n) => {
	let r = e(n);
	return {
		...r,
		attrs: {
			...r.attrs,
			checked: {
				default: null,
				validate: "boolean|null"
			}
		},
		parseDOM: [{
			tag: "li[data-item-type=\"task\"]",
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw t(e);
				return {
					label: e.dataset.label,
					listType: e.dataset.listType,
					spread: e.dataset.spread === "true",
					checked: e.dataset.checked ? e.dataset.checked === "true" : null
				};
			}
		}, ...r?.parseDOM || []],
		toDOM: (e) => r.toDOM && e.attrs.checked == null ? r.toDOM(e) : [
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
			runner: (e, t, n) => {
				if (t.checked == null) {
					r.parseMarkdown.runner(e, t, n);
					return;
				}
				let i = t.label == null ? "•" : `${t.label}.`, a = t.checked == null ? null : !!t.checked, o = t.label == null ? "bullet" : "ordered", s = t.spread ?? !0;
				e.openNode(n, {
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
					r.toMarkdown.runner(e, t);
					return;
				}
				let n = t.attrs.label, i = t.attrs.listType, a = t.attrs.spread, o = t.attrs.checked;
				e.openNode("listItem", void 0, {
					label: n,
					listType: i,
					spread: a,
					checked: o
				}), e.next(t.content), e.closeNode();
			}
		}
	};
});
P(eh.node, {
	displayName: "NodeSchema<taskListItem>",
	group: "ListItem"
}), P(eh.ctx, {
	displayName: "NodeSchemaCtx<taskListItem>",
	group: "ListItem"
});
var th = /* @__PURE__ */ (() => {
	let e = ot(() => new ne(/^\[(?<checked>\s|[xX])\]\s$/, (e, t, n, r) => {
		let i = e.doc.resolve(n), a = 0, o = i.node(a);
		for (; o && o.type.name !== "list_item";) a--, o = i.node(a);
		if (!o || o.attrs.checked != null) return null;
		let s = t.groups?.checked?.toLowerCase() === "x", c = i.before(a), l = e.tr;
		return l.deleteRange(n, r).setNodeMarkup(c, void 0, {
			...o.attrs,
			checked: s
		}), l;
	}));
	return P(e, {
		displayName: "InputRule<wrapInTaskListInputRule>",
		group: "ListItem"
	}), e;
})(), nh = /* @__PURE__ */ [
	ud,
	sp,
	dm
].flat(), rh = [
	ap,
	th,
	um,
	lm
], ih = [ld], ah = [op, _m], oh = /* @__PURE__ */ (() => {
	let e = st(() => ro);
	return P(e, {
		displayName: "Prose<autoInsertSpanPlugin>",
		group: "Prose"
	}), e;
})(), sh = new me("MILKDOWN_FOOTNOTE");
function ch(e, t, n) {
	let r = [], i = [];
	e.descendants((e, a) => {
		(e.type === t ? r : e.type === n ? i : null)?.push({
			key: z(e.attrs.label),
			pos: a,
			size: e.nodeSize
		});
	});
	let a = new Set(i.map(({ key: e }) => e)), o = new Set(r.map(({ key: e }) => e)), s = new Set([...o].filter((e) => !a.has(e))), c = new Set([...a].filter((e) => !o.has(e))), u = [...r.filter(({ key: e }) => s.has(e)).map(({ pos: e, size: t }) => l.node(e, e + t, { "data-footnote-orphan": "true" })), ...i.filter(({ key: e }) => c.has(e)).map(({ pos: e, size: t }) => l.node(e, e + t, { "data-footnote-unreferenced": "true" }))];
	return {
		footnotes: {
			orphans: s,
			unreferenced: c
		},
		decorations: ge.create(e, u)
	};
}
function lh(e) {
	return sh.getState(e)?.footnotes;
}
var uh = /* @__PURE__ */ (() => {
	let e = st(() => {
		let e = (e, t) => ch(e, t.nodes[R.id], t.nodes[L.id]);
		return new h({
			key: sh,
			state: {
				init: (t, n) => e(n.doc, n.schema),
				apply: (t, n, r, i) => t.docChanged ? e(t.doc, i.schema) : n
			},
			props: { decorations: (e) => sh.getState(e)?.decorations }
		});
	});
	return P(e, {
		displayName: "Prose<footnotePlugin>",
		group: "Footnote"
	}), e;
})(), dh = /* @__PURE__ */ (() => {
	let e = st(() => cr({ allowTableNodeSelection: !0 }));
	return P(e, {
		displayName: "Prose<tableEditingPlugin>",
		group: "Prose"
	}), e;
})();
function fh(e, t, n) {
	if (t.type !== "table" || n.spread !== !1) return;
	let r = e;
	for (; (r.type === "blockquote" || r.type === "list" || r.type === "listItem") && r.children?.length;) r = r.children[r.children.length - 1];
	if (r !== e) return r.type === "paragraph" || r.type === "definition" ? 1 : void 0;
}
var ph = /* @__PURE__ */ (() => {
	let e = et("remarkGFM", () => function(e) {
		ad.call(this, e);
		let t = this.data();
		t.toMarkdownExtensions ??= [], t.toMarkdownExtensions.push({ join: [fh] });
	});
	return P(e.plugin, {
		displayName: "Remark<remarkGFMPlugin>",
		group: "Remark"
	}), P(e.options, {
		displayName: "RemarkConfig<remarkGFMPlugin>",
		group: "Remark"
	}), e;
})(), mh = new me("MILKDOWN_KEEP_TABLE_ALIGN_PLUGIN");
function hh(e, t) {
	let n = e.content.findDiffStart(t.content);
	if (n == null) return null;
	let r = e.content.findDiffEnd(t.content);
	return r ? {
		from: n,
		to: Math.max(r.b, n)
	} : null;
}
var gh = /* @__PURE__ */ (() => {
	let e = st(() => new h({
		key: mh,
		appendTransaction: (e, t, n) => {
			if (t.doc === n.doc) return;
			let r = hh(t.doc, n.doc);
			if (!r) return;
			let i, a = (e, t) => {
				if (e.type.name !== "table_cell") return;
				let r = n.doc.resolve(t), a = r.node(r.depth), o = r.node(r.depth - 1).firstChild;
				if (!o) return;
				let s = function(e, t) {
					let n = 0;
					return t.forEach((t, r, i) => {
						t === e && (n = i);
					}), n;
				}(e, a), c = o.maybeChild(s);
				if (!c) return;
				let l = c.attrs.alignment;
				l !== e.attrs.alignment && (i ||= n.tr).setNodeMarkup(t, void 0, {
					...e.attrs,
					alignment: l
				});
			};
			return n.doc.nodesBetween(r.from, r.to, (e, t) => e.type.name !== "table" || (n.doc.nodesBetween(t, t + e.nodeSize, a), !1)), i;
		}
	}));
	return P(e, {
		displayName: "Prose<keepTableAlignPlugin>",
		group: "Prose"
	}), e;
})(), _h = (e) => e.attrs.checked != null, eg = /* @__PURE__ */ (() => {
	let e = D("ToggleTaskChecked", (e) => (t) => (n, r) => {
		let i = cn.type(e), a = (e) => e.type === i && _h(e), o = t;
		if ((o ??= se(a)(n.selection.$from)?.from) == null || o < 0 || o > n.doc.content.size) return !1;
		let s = n.doc.nodeAt(o);
		return !s || !a(s) ? !1 : (r?.(n.tr.setNodeAttribute(o, "checked", !s.attrs.checked)), !0);
	});
	return P(e, {
		displayName: "Command<toggleTaskCheckedCommand>",
		group: "ListItem"
	}), e;
})();
new me("MILKDOWN_TASK_CHECKBOX");
var tg = /* @__PURE__ */ [ph].flat(), ng = /* @__PURE__ */ [/* @__PURE__ */ [
	gh,
	oh,
	dh,
	uh
].flat(), tg].flat(), rg = /* @__PURE__ */ [
	eh,
	I,
	pd,
	md,
	gd,
	hd,
	L,
	R,
	od,
	sd
].flat(), ig = /* @__PURE__ */ (() => {
	let e = D("ToggleTaskList", (e) => () => en(cn.type(e), {
		listType: sn.type(e),
		convertList: !1,
		isKind: (e) => e.attrs.checked != null,
		itemAttrs: (e) => ({
			...e.attrs,
			checked: e.attrs.checked ?? !1
		})
	}));
	return P(e, {
		displayName: "Command<toggleTaskListCommand>",
		group: "ListItem"
	}), e;
})();
function ag(e, t = e.get(b).state) {
	let n = on(e, t), { nodes: r, marks: i } = t.schema, a = f(t.selection.$from, r[cn.id]), o = i[sd.id];
	return {
		...n,
		strikethrough: !!o && s(t, o),
		list: a && a.node.attrs.checked != null ? "task" : n.list
	};
}
var og = /* @__PURE__ */ [
	rg,
	rh,
	ah,
	ih,
	nh,
	[
		cf,
		sf,
		lf,
		uf,
		df,
		ff,
		pf,
		mf,
		hf,
		gf,
		tp,
		np,
		_f,
		ep,
		rp,
		cd,
		ig,
		eg,
		nm,
		im,
		am,
		om,
		sm,
		cm
	],
	ng
].flat(), sg = Object.defineProperty, cg = Object.getOwnPropertySymbols, lg = Object.prototype.hasOwnProperty, ug = Object.prototype.propertyIsEnumerable, dg = (e, t, n) => t in e ? sg(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, fg = (e, t) => {
	for (var n in t ||= {}) lg.call(t, n) && dg(e, n, t[n]);
	if (cg) for (var n of cg(t)) ug.call(t, n) && dg(e, n, t[n]);
	return e;
};
function B(e, t) {
	return Object.assign(e, { meta: fg({ package: "@milkdown/components" }, t) }), e;
}
var pg = Object.defineProperty, mg = Object.getOwnPropertySymbols, hg = Object.prototype.hasOwnProperty, gg = Object.prototype.propertyIsEnumerable, _g = (e, t, n) => t in e ? pg(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, e_ = (e, t) => {
	for (var n in t ||= {}) hg.call(t, n) && _g(e, n, t[n]);
	if (mg) for (var n of mg(t)) gg.call(t, n) && _g(e, n, t[n]);
	return e;
}, t_ = it(e_({}, { mode: "preview" }), "linkTooltipStateCtx");
B(t_, {
	displayName: "State<link-tooltip>",
	group: "LinkTooltip"
});
var V = it(e_({}, {
	addLink: () => {},
	editLink: () => {},
	removeLink: () => {}
}), "linkTooltipAPICtx");
B(V, {
	displayName: "API<link-tooltip>",
	group: "LinkTooltip"
});
var n_ = {
	linkIcon: "🔗",
	editButton: "✎",
	removeButton: "⌫",
	confirmButton: "Confirm ⏎",
	onCopyLink: () => {},
	inputPlaceholder: "Paste link...",
	copyLabel: "Copy link",
	editLabel: "Edit link",
	removeLabel: "Remove link",
	confirmLabel: "Confirm"
};
function r_(e, t) {
	let n = e[t] ?? n_[t];
	return {
		role: "button",
		title: n,
		"aria-label": n
	};
}
var H = it(e_({}, n_), "linkTooltipConfigCtx");
B(H, {
	displayName: "Config<link-tooltip>",
	group: "LinkTooltip"
});
var i_ = D("ToggleLink", (e) => () => (t) => {
	let { doc: n, selection: r } = t, i = rn.type(e);
	return n.rangeHasMark(r.from, r.to, i) ? (e.get(V.key).removeLink(r.from, r.to), !0) : (e.get(V.key).addLink(r.from, r.to), !0);
});
B(i_, {
	displayName: "Command<toggleLinkCommand>",
	group: "LinkTooltip"
});
var a_ = dn("LINK_PREVIEW");
B(a_[0], {
	displayName: "PreviewTooltipSpec<link-tooltip>",
	group: "LinkTooltip"
}), B(a_[1], {
	displayName: "PreviewTooltipPlugin<link-tooltip>",
	group: "LinkTooltip"
});
var o_ = dn("LINK_EDIT");
B(o_[0], {
	displayName: "EditTooltipSpec<link-tooltip>",
	group: "LinkTooltip"
}), B(o_[1], {
	displayName: "EditTooltipPlugin<link-tooltip>",
	group: "LinkTooltip"
});
function s_({ icon: e, class: t, onClick: n }) {
	return /* @__PURE__ */ O("span", {
		class: mt("milkdown-icon", t),
		onPointerdown: n,
		onClick: (e) => {
			e.detail === 0 && n?.(e);
		},
		innerHTML: e ? ut.sanitize(e.trim()) : void 0
	});
}
s_.props = {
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
var c_ = ct("abcdefghijklmnopqrstuvwxyz0123456789", 8), l_ = Object.defineProperty, u_ = Object.getOwnPropertySymbols, d_ = Object.prototype.hasOwnProperty, f_ = Object.prototype.propertyIsEnumerable, p_ = (e, t, n) => t in e ? l_(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, m_ = (e, t) => {
	for (var n in t ||= {}) d_.call(t, n) && p_(e, n, t[n]);
	if (u_) for (var n of u_(t)) f_.call(t, n) && p_(e, n, t[n]);
	return e;
}, h_ = gt({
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
		let i = k(t), a = `milkdown-link-edit-${c_()}`;
		ft(t, (e) => {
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
		}), i.value ? /* @__PURE__ */ O(s_, m_({
			class: "button confirm",
			icon: e.value.confirmButton,
			onClick: o
		}, r_(e.value, "confirmLabel"))) : null);
	}
}), g_ = Object.defineProperty, __ = Object.defineProperties, e1 = Object.getOwnPropertyDescriptors, t1 = Object.getOwnPropertySymbols, n1 = Object.prototype.hasOwnProperty, r1 = Object.prototype.propertyIsEnumerable, i1 = (e) => {
	throw TypeError(e);
}, a1 = (e, t, n) => t in e ? g_(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, o1 = (e, t) => {
	for (var n in t ||= {}) n1.call(t, n) && a1(e, n, t[n]);
	if (t1) for (var n of t1(t)) r1.call(t, n) && a1(e, n, t[n]);
	return e;
}, s1 = (e, t) => __(e, e1(t)), c1 = (e, t, n) => t.has(e) || i1("Cannot " + n), U = (e, t, n) => (c1(e, t, "read from private field"), n ? n.call(e) : t.get(e)), W = (e, t, n) => t.has(e) ? i1("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), G = (e, t, n, r) => (c1(e, t, "write to private field"), t.set(e, n), n), l1, K, q, u1, d1, f1, p1, m1, J, h1, g1, _1, e0, t0, n0, r0 = {
	from: -1,
	to: -1,
	mark: null
}, i0 = class {
	constructor(e, t) {
		this.ctx = e, W(this, l1), W(this, K), W(this, q, o1({}, r0)), W(this, u1), W(this, d1), W(this, f1), W(this, p1, k("")), W(this, m1, (e) => {
			U(this, d1).value = e;
		}), W(this, J, () => {
			U(this, _1).call(this), U(this, K).hide(), this.ctx.update(t_.key, (e) => s1(o1({}, e), { mode: "preview" })), G(this, q, o1({}, r0));
		}), W(this, h1, (e) => {
			let t = e.target;
			t && (U(this, l1).contains(t) || U(this, J).call(this));
		}), W(this, g1, () => {
			document.addEventListener("pointerdown", U(this, h1), !0);
		}), W(this, _1, () => {
			document.removeEventListener("pointerdown", U(this, h1), !0);
		}), W(this, e0, (e) => {
			let t = tn(e), { from: n, to: r, mark: i } = U(this, q);
			if (t && i?.attrs.href !== t && U(this, t0).call(this)) {
				let e = this.ctx.get(C);
				if (i) e.call(nn.key, { href: t });
				else if (n !== r) e.call(nn.key, {
					href: t,
					title: null
				});
				else {
					let e = this.ctx.get(b), r = rn.type(this.ctx);
					e.dispatch(e.state.tr.insertText(t, n).addMark(n, n + t.length, r.create({ href: t })).scrollIntoView());
				}
			}
			U(this, J).call(this);
		}), W(this, t0, () => {
			let e = this.ctx.get(b), { from: t, to: n } = U(this, q);
			if (t < 0 || n > e.state.doc.content.size) return !1;
			let r = () => {
				let { selection: r } = e.state;
				return r instanceof T && r.from === t && r.to === n;
			};
			return r() ? !0 : (e.dispatch(e.state.tr.setSelection(T.create(e.state.doc, t, n))), r());
		}), W(this, n0, (e, t, n) => {
			let r = this.ctx.get(H.key);
			U(this, d1).value = r, U(this, p1).value = e, this.ctx.update(t_.key, (e) => s1(o1({}, e), { mode: "edit" }));
			let i = this.ctx.get(b);
			i.dispatch(i.state.tr.setSelection(T.create(i.state.doc, t, n))), U(this, K).show({ getBoundingClientRect: () => le(i, t, n) }, i), U(this, g1).call(this), requestAnimationFrame(() => {
				var e;
				(e = U(this, l1).querySelector("input")) == null || e.focus();
			});
		}), this.update = (e) => {
			let { state: t } = e, { selection: n } = t;
			if (!(n instanceof T)) return;
			let { from: r, to: i } = n;
			(r !== U(this, q).from || i !== U(this, q).to) && U(this, J).call(this);
		}, this.destroy = () => {
			U(this, f1).off(U(this, m1)), U(this, _1).call(this), U(this, u1).unmount(), U(this, K).destroy(), U(this, l1).remove();
		}, this.addLink = (e, t) => {
			G(this, q, {
				from: e,
				to: t,
				mark: null
			}), U(this, n0).call(this, "", e, t);
		}, this.editLink = (e, t, n) => {
			G(this, q, {
				from: t,
				to: n,
				mark: e
			}), U(this, n0).call(this, e.attrs.href, t, n);
		}, this.removeLink = (e, t) => {
			let n = this.ctx.get(b), r = n.state.tr;
			r.removeMark(e, t, rn.type(this.ctx)), n.dispatch(r), U(this, J).call(this);
		}, G(this, d1, k(this.ctx.get(H.key)));
		let n = document.createElement("div");
		n.className = "milkdown-link-edit";
		let r = ht(h_, {
			config: U(this, d1),
			src: U(this, p1),
			onConfirm: U(this, e0),
			onCancel: U(this, J)
		});
		r.mount(n), G(this, u1, r), G(this, l1, n), G(this, K, new un({
			content: n,
			debounce: 0,
			shouldShow: () => !1
		})), U(this, K).onHide = () => {
			requestAnimationFrame(() => {
				t.dom.focus({ preventScroll: !0 });
			});
		}, U(this, K).update(t), G(this, f1, e.use(H.key)), U(this, f1).on(U(this, m1));
	}
};
l1 = /* @__PURE__ */ new WeakMap(), K = /* @__PURE__ */ new WeakMap(), q = /* @__PURE__ */ new WeakMap(), u1 = /* @__PURE__ */ new WeakMap(), d1 = /* @__PURE__ */ new WeakMap(), f1 = /* @__PURE__ */ new WeakMap(), p1 = /* @__PURE__ */ new WeakMap(), m1 = /* @__PURE__ */ new WeakMap(), J = /* @__PURE__ */ new WeakMap(), h1 = /* @__PURE__ */ new WeakMap(), g1 = /* @__PURE__ */ new WeakMap(), _1 = /* @__PURE__ */ new WeakMap(), e0 = /* @__PURE__ */ new WeakMap(), t0 = /* @__PURE__ */ new WeakMap(), n0 = /* @__PURE__ */ new WeakMap();
var a0 = Object.defineProperty, o0 = Object.defineProperties, s0 = Object.getOwnPropertyDescriptors, c0 = Object.getOwnPropertySymbols, l0 = Object.prototype.hasOwnProperty, u0 = Object.prototype.propertyIsEnumerable, d0 = (e, t, n) => t in e ? a0(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, f0 = (e, t) => {
	for (var n in t ||= {}) l0.call(t, n) && d0(e, n, t[n]);
	if (c0) for (var n of c0(t)) u0.call(t, n) && d0(e, n, t[n]);
	return e;
}, p0 = (e, t) => o0(e, s0(t));
function m0(e) {
	let t;
	e.update(V.key, (e) => p0(f0({}, e), {
		addLink: (e, n) => {
			t?.addLink(e, n);
		},
		editLink: (e, n, r) => {
			t?.editLink(e, n, r);
		},
		removeLink: (e, n) => {
			t?.removeLink(e, n);
		}
	})), e.set(o_.key, { view: (n) => t = new i0(e, n) });
}
function h0(e, t, n, r, i) {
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
function g0(e, t, n) {
	let r = t.posAtCoords({
		left: n.clientX,
		top: n.clientY
	});
	if (!r) return;
	let { pos: i } = r, a = t.state.doc.nodeAt(i);
	if (!a) return;
	let o = a.marks.find((t) => t.type === rn.mark.type(e));
	if (o && a_.pluginKey()) return {
		show: !0,
		pos: i,
		node: a,
		mark: o
	};
}
var _0 = Object.defineProperty, ev = Object.getOwnPropertySymbols, tv = Object.prototype.hasOwnProperty, nv = Object.prototype.propertyIsEnumerable, rv = (e, t, n) => t in e ? _0(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, iv = (e, t) => {
	for (var n in t ||= {}) tv.call(t, n) && rv(e, n, t[n]);
	if (ev) for (var n of ev(t)) nv.call(t, n) && rv(e, n, t[n]);
	return e;
}, av = gt({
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
		let i = pt(() => tn(t.value)), a = (e) => {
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
		return () => /* @__PURE__ */ O("div", { class: "link-preview" }, /* @__PURE__ */ O(s_, iv({
			class: "button link-icon",
			icon: e.value.linkIcon,
			onClick: s
		}, r_(e.value, "copyLabel"))), /* @__PURE__ */ O("a", {
			href: i.value,
			target: "_blank",
			rel: "noopener noreferrer",
			class: "link-display"
		}, t.value), /* @__PURE__ */ O(s_, iv({
			class: "button link-edit-button",
			icon: e.value.editButton,
			onClick: a
		}, r_(e.value, "editLabel"))), /* @__PURE__ */ O(s_, iv({
			class: "button link-remove-button",
			icon: e.value.removeButton,
			onClick: o
		}, r_(e.value, "removeLabel"))));
	}
}), ov = (e) => {
	throw TypeError(e);
}, sv = (e, t, n) => t.has(e) || ov("Cannot " + n), Y = (e, t, n) => (sv(e, t, "read from private field"), n ? n.call(e) : t.get(e)), X = (e, t, n) => t.has(e) ? ov("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Z = (e, t, n, r) => (sv(e, t, "write to private field"), t.set(e, n), n), Q, $, cv, lv, uv, dv, fv, pv, mv, hv, gv, _v, ey, ty, ny, ry, iy, ay = class {
	constructor(e, t) {
		this.ctx = e, X(this, Q), X(this, $), X(this, cv), X(this, lv), X(this, uv), X(this, dv, k("")), X(this, fv, k(() => {})), X(this, pv, k(() => {})), X(this, mv), X(this, hv, !1), X(this, gv), X(this, _v, !1), X(this, ey, (e) => {
			Y(this, uv).value = e;
		}), X(this, ty, ({ mode: e }) => {
			e === "edit" && Y(this, iy).call(this);
		}), X(this, ny, () => {
			Z(this, _v, !0);
		}), X(this, ry, () => {
			Z(this, _v, !1);
		}), X(this, iy, () => {
			Z(this, _v, !1), Y(this, $).hide(), Y(this, $).element.removeEventListener("mouseenter", Y(this, ny)), Y(this, $).element.removeEventListener("mouseleave", Y(this, ry));
		}), this.show = (e, t, n, r) => {
			Y(this, uv).value = this.ctx.get(H.key), Y(this, dv).value = e.attrs.href, Y(this, fv).value = () => {
				this.ctx.get(V.key).editLink(e, t, n);
			}, Y(this, pv).value = () => {
				this.ctx.get(V.key).removeLink(t, n), Y(this, iy).call(this);
			}, Y(this, hv) || (Y(this, mv).mount(Y(this, Q)), Z(this, hv, !0)), Y(this, $).show({ getBoundingClientRect: () => r }, Y(this, gv)), Y(this, $).element.addEventListener("mouseenter", Y(this, ny)), Y(this, $).element.addEventListener("mouseleave", Y(this, ry));
		}, this.hide = () => {
			Y(this, _v) || Y(this, iy).call(this);
		}, this.update = (e, t) => {
			t && !t.doc.eq(e.state.doc) && Y(this, iy).call(this);
		}, this.destroy = () => {
			Y(this, hv) && Y(this, mv).unmount(), Y(this, cv).off(Y(this, ty)), Y(this, lv).off(Y(this, ey)), Y(this, $).destroy(), Y(this, Q).remove();
		}, Z(this, gv, t), Z(this, uv, k(this.ctx.get(H.key))), Z(this, mv, ht(av, {
			config: Y(this, uv),
			src: Y(this, dv),
			onEdit: Y(this, fv),
			onRemove: Y(this, pv)
		})), Z(this, Q, document.createElement("div")), Y(this, Q).className = "milkdown-link-preview", Z(this, $, new un({
			debounce: 0,
			content: Y(this, Q),
			shouldShow: () => !1
		})), Y(this, $).update(t), Z(this, cv, e.use(t_.key)), Y(this, cv).on(Y(this, ty)), Z(this, lv, e.use(H.key)), Y(this, lv).on(Y(this, ey));
	}
};
Q = /* @__PURE__ */ new WeakMap(), $ = /* @__PURE__ */ new WeakMap(), cv = /* @__PURE__ */ new WeakMap(), lv = /* @__PURE__ */ new WeakMap(), uv = /* @__PURE__ */ new WeakMap(), dv = /* @__PURE__ */ new WeakMap(), fv = /* @__PURE__ */ new WeakMap(), pv = /* @__PURE__ */ new WeakMap(), mv = /* @__PURE__ */ new WeakMap(), hv = /* @__PURE__ */ new WeakMap(), gv = /* @__PURE__ */ new WeakMap(), _v = /* @__PURE__ */ new WeakMap(), ey = /* @__PURE__ */ new WeakMap(), ty = /* @__PURE__ */ new WeakMap(), ny = /* @__PURE__ */ new WeakMap(), ry = /* @__PURE__ */ new WeakMap(), iy = /* @__PURE__ */ new WeakMap();
function oy(e) {
	let t, n = ln((n, r) => {
		if (!t || !n.hasFocus() || e.get(t_.key).mode === "edit") return;
		let i = g0(e, n, r);
		if (i) {
			let e = n.state.doc.resolve(i.pos), r = h0(i.mark, i.node, n.state.doc, e.before(), e.after()), a = r.start, o = r.end;
			t.show(i.mark, a, o, le(n, a, o));
		} else t.hide();
	}, 50);
	e.set(a_.key, {
		props: { handleDOMEvents: {
			mousemove: n,
			mouseleave: () => {
				setTimeout(() => {
					t?.hide();
				}, 50);
			}
		} },
		view: (n) => t = new ay(e, n)
	});
}
function sy(e) {
	oy(e), m0(e);
}
var cy = [
	t_,
	V,
	H,
	a_,
	o_,
	i_
].flat();
export { sd as A, sm as C, pf as D, tf as E, j as F, mi as I, cd as M, ig as N, rp as O, io as P, df as S, mf as T, im as _, ep as a, uf as b, np as c, gf as d, z as f, og as g, ag as h, i_ as i, I as j, ud as k, tp as l, lh as m, H as n, _f as o, R as p, cy as r, om as s, sy as t, _d as u, am as v, nf as w, ff as x, nm as y };
