import { $t as e, Bt as t, Gt as n, Ht as r, J as i, Jt as a, K as o, L as s, Mt as c, Q as l, Qt as u, R as d, Rt as f, U as p, Ut as m, Vt as h, Xt as g, Yt as _, Zt as v, _t as y, an as b, cn as ee, en as x, et as te, g as S, gt as ne, hn as re, ht as ie, in as ae, l as oe, nn as C, nt as se, on as ce, q as le, rn as w, rt as ue, sn as de, tn as fe, ut as pe, yt as T } from "./lib-DjsgQUR_.js";
import { a as me, c as E, d as he, i as ge, l as _e, m as et, n as tt, p as nt, r as rt, t as D, u as it, v as at } from "./lib-D8lPGthu.js";
import { t as ot } from "./purify.es-ijrkfYT4.js";
import { _ as O, c as st, d as k, g as ct, h as lt, l as ut, o as dt, s as ft, u as pt } from "./floating-ui.dom-wV092M-8.js";
import { a as mt, n as ht, r as gt } from "./lib-CEI1rq6-.js";
import { D as _t, _ as en, b as tn, g as nn, h as rn, m as an, n as on, o as sn } from "./lib-Ru0j9zTH.js";
import { _ as cn, c as ln, d as un, f as dn, g as fn, h as pn, i as mn, l as hn, m as gn, n as _n, p as er, r as tr, s as nr, t as rr, u as ir, v as ar } from "./dist-DYqGF_rx.js";
// node_modules/.pnpm/@milkdown+components@7.25.0_@codemirror+language@6.13.1_@codemirror+state@6.7.6_@codemi_32d7a19174ac38809869d1c0b784cb94/node_modules/@milkdown/components/lib/image-block/index.js
var or = Object.defineProperty, sr = Object.getOwnPropertySymbols, cr = Object.prototype.hasOwnProperty, lr = Object.prototype.propertyIsEnumerable, ur = (e, t, n) => t in e ? or(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, dr = (e, t) => {
	for (var n in t ||= {}) cr.call(t, n) && ur(e, n, t[n]);
	if (sr) for (var n of sr(t)) lr.call(t, n) && ur(e, n, t[n]);
	return e;
};
function A(e, t) {
	return Object.assign(e, { meta: dr({ package: "@milkdown/components" }, t) }), e;
}
var fr = tt({
	imageIcon: "🌌",
	captionIcon: "💬",
	uploadButton: "Upload file",
	confirmButton: "Confirm ⏎",
	uploadPlaceholderText: "or paste the image link ...",
	captionPlaceholderText: "Image caption",
	onUpload: (e) => Promise.resolve(URL.createObjectURL(e))
}, "imageBlockConfigCtx");
A(fr, {
	displayName: "Config<image-block>",
	group: "ImageBlock"
});
function pr(e) {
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
var mr = he("remark-image-block", () => () => pr);
A(mr.plugin, {
	displayName: "Remark<remarkImageBlock>",
	group: "ImageBlock"
}), A(mr.options, {
	displayName: "RemarkConfig<remarkImageBlock>",
	group: "ImageBlock"
});
var hr = 1, gr = hr.toFixed(2), _r = /^\d+\.\d+$/, ei = /^\d+\.\d{2}$/;
function ti(e) {
	let t = e.toFixed(2);
	return ei.test(t) && Number(t) > 0 ? t : null;
}
function ni(e) {
	if (_r.test(e)) {
		let t = ti(Number(e));
		return {
			alt: null,
			ratio: t === null ? hr : Number(t)
		};
	}
	let t = e.lastIndexOf("|");
	if (t !== -1) {
		let n = e.slice(t + 1);
		if (ei.test(n) && ti(Number(n)) !== null) return {
			alt: e.slice(0, t),
			ratio: Number(n)
		};
	}
	return {
		alt: e,
		ratio: hr
	};
}
function ri({ alt: e, ratio: t }) {
	let n = ti(t) ?? gr;
	return e === null ? n : n === gr ? ni(e).alt === e ? e : `${e}|${gr}` : `${e}|${n}`;
}
var ii = Object.defineProperty, ai = Object.getOwnPropertySymbols, oi = Object.prototype.hasOwnProperty, si = Object.prototype.propertyIsEnumerable, ci = (e, t, n) => t in e ? ii(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, li = (e, t) => {
	for (var n in t ||= {}) oi.call(t, n) && ci(e, n, t[n]);
	if (ai) for (var n of ai(t)) si.call(t, n) && ci(e, n, t[n]);
	return e;
}, ui = "image-block", di = E("image-block", () => ({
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
		tag: `img[data-type="${ui}"]`,
		getAttrs: (e) => {
			if (!(e instanceof HTMLElement)) throw re(e);
			return {
				src: e.getAttribute("src") || "",
				alt: e.getAttribute("alt"),
				caption: e.getAttribute("caption") || "",
				ratio: Number(e.getAttribute("ratio") ?? 1)
			};
		}
	}],
	toDOM: (e) => ["img", li({ "data-type": ui }, e.attrs)],
	parseMarkdown: {
		match: ({ type: e }) => e === "image-block",
		runner: (e, t, n) => {
			let r = t.url, i = t.title ?? "", { alt: a, ratio: o } = ni(t.alt ?? "");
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
				alt: ri({
					alt: t.attrs.alt,
					ratio: Number.parseFloat(t.attrs.ratio)
				})
			}), e.closeNode();
		}
	}
}));
A(di.node, {
	displayName: "NodeSchema<image-block>",
	group: "ImageBlock"
});
function fi(e, t) {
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
var pi = at("abcdefghijklmnopqrstuvwxyz0123456789", 8);
function mi(e) {
	return `${e}-${pi()}`;
}
function hi({ icon: e, class: t, onClick: n }) {
	return /* @__PURE__ */ k("span", {
		class: dt("milkdown-icon", t),
		onPointerdown: n,
		innerHTML: e ? ot.sanitize(e.trim()) : void 0
	});
}
hi.props = {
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
var gi = pt({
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
		let u = O(!1), d = O(), f = O(t.value ?? ""), p = mi("milkdown-image-link"), m = mi("milkdown-image-upload"), h = O(t.value?.length !== 0), g = (e) => {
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
		return () => /* @__PURE__ */ k("div", { class: dt("image-edit", c) }, /* @__PURE__ */ k(hi, {
			icon: i,
			class: "image-icon"
		}), /* @__PURE__ */ k("div", { class: dt("link-importer", u.value && "focus") }, /* @__PURE__ */ k("input", {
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
			onChange: y
		}), /* @__PURE__ */ k("label", {
			class: "uploader",
			for: m
		}, /* @__PURE__ */ k(hi, { icon: a })), /* @__PURE__ */ k("span", {
			class: "text",
			onClick: () => d.value?.focus()
		}, s))), f.value && /* @__PURE__ */ k(st, null, /* @__PURE__ */ k("div", { class: "image-preview" }, /* @__PURE__ */ k("img", {
			src: f.value,
			alt: "",
			onError: (e) => Promise.resolve(l?.(e)).catch(() => {})
		})), /* @__PURE__ */ k("div", {
			class: "confirm",
			onClick: () => v()
		}, /* @__PURE__ */ k(hi, { icon: o }))));
	}
}), _i = pt({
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
		let s = O(), c = O(), l = O(!!n.value?.length), u = mi("milkdown-image-caption"), d = O(0), f = () => {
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
		return () => /* @__PURE__ */ k(st, null, /* @__PURE__ */ k("div", { class: "image-wrapper" }, /* @__PURE__ */ k("div", { class: "operation" }, /* @__PURE__ */ k("div", {
			class: "operation-item",
			onPointerdown: p
		}, /* @__PURE__ */ k(hi, { icon: o.captionIcon }))), /* @__PURE__ */ k("img", {
			ref: s,
			"data-type": ui,
			onLoad: f,
			src: e.value,
			alt: t.value || n.value,
			onError: (e) => Promise.resolve(o.onImageLoadError?.call(o, e)).catch(() => {})
		}), /* @__PURE__ */ k("div", {
			ref: c,
			class: "image-resize-handle",
			onPointerdown: v
		})), l.value && /* @__PURE__ */ k("input", {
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
}), ea = Object.defineProperty, ta = Object.getOwnPropertySymbols, na = Object.prototype.hasOwnProperty, ra = Object.prototype.propertyIsEnumerable, ia = (e, t, n) => t in e ? ea(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, aa = (e, t) => {
	for (var n in t ||= {}) na.call(t, n) && ia(e, n, t[n]);
	if (ta) for (var n of ta(t)) ra.call(t, n) && ia(e, n, t[n]);
	return e;
}, oa = pt({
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
		return () => t.value?.length ? /* @__PURE__ */ k(_i, aa({}, e)) : /* @__PURE__ */ k(gi, {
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
}), sa = et(di.node, (e) => (t, n, r) => {
	let i = O(t.attrs.src), a = O(t.attrs.alt), o = O(t.attrs.caption), s = O(t.attrs.ratio), c = O(!1), l = O(!n.editable), u = (e, t) => {
		if (!n.editable) return;
		let i = r();
		if (i == null) return;
		let a = n.state.doc.nodeAt(i);
		if (e === "ratio" && a?.attrs.ratio === t) return;
		let o = n.state.tr.setNodeAttribute(i, e, e === "src" ? ot.sanitize(t) : t);
		e === "ratio" && a?.attrs.alt === "" && !function(e) {
			let t = ti(e);
			return t === null || t === gr;
		}(t) && o.setNodeAttribute(i, "alt", null), n.dispatch(o);
	}, d = e.get(fr.key), f = ft(oa, {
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
	let m = ct(() => {
		c.value ? p.classList.add("selected") : p.classList.remove("selected");
	}), h = fi(i, d.proxyDomURL), g = (e) => {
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
A(sa, {
	displayName: "NodeView<image-block>",
	group: "ImageBlock"
}), [
	mr,
	di,
	sa,
	fr
].flat();
// node_modules/.pnpm/prosemirror-safari-ime-span@1.0.2/node_modules/prosemirror-safari-ime-span/dist/index.js
var ca = typeof navigator < "u" ? navigator : null, la = ca && ca.userAgent || "", ua = /Edge\/(\d+)/.exec(la), da = /MSIE \d/.exec(la), fa = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(la), pa = !(da || fa || ua) && !!ca && /Apple Computer/.test(ca.vendor), ma = new ne("safari-ime-span"), ha = !1;
function ga(e) {
	let t = e.dom.ownerDocument.createElement("span");
	return t.className = "ProseMirror-safari-ime-span", t;
}
var _a = new ie(pa ? {
	key: ma,
	props: {
		decorations: function(e) {
			let { $from: t, $to: n, to: r } = e.selection;
			if (ha && t.sameParent(n)) {
				let t = s.widget(r, ga, {
					ignoreSelection: !0,
					key: "safari-ime-span"
				});
				return d.create(e.doc, [t]);
			}
		},
		handleDOMEvents: {
			compositionstart: () => {
				ha = !0;
			},
			compositionend: () => {
				ha = !1;
			}
		}
	}
} : { key: ma });
// node_modules/.pnpm/ccount@2.0.1/node_modules/ccount/index.js
function eo(e, t) {
	let n = String(e);
	if (typeof t != "string") throw TypeError("Expected character");
	let r = 0, i = n.indexOf(t);
	for (; i !== -1;) r++, i = n.indexOf(t, i + t.length);
	return r;
}
// node_modules/.pnpm/mdast-util-find-and-replace@3.0.4/node_modules/mdast-util-find-and-replace/lib/index.js
function to(e, t, i) {
	let a = n((i || {}).ignore || []), o = no(t), s = -1;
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
function no(e) {
	if (!Array.isArray(e)) throw TypeError("Expected find and replace tuple or list of tuples");
	let t = [], n = !e[0] || Array.isArray(e[0]) ? e : [e], r = -1;
	for (; ++r < n.length;) {
		let e = n[r];
		t.push([ro(e[0]), io(e[1])]);
	}
	return t;
}
function ro(e) {
	return typeof e == "string" ? new RegExp(function(e) {
		if (typeof e != "string") throw TypeError("Expected a string");
		return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
	}(e), "g") : e;
}
function io(e) {
	return typeof e == "function" ? e : function() {
		return e;
	};
}
// node_modules/.pnpm/mdast-util-gfm-autolink-literal@2.0.1/node_modules/mdast-util-gfm-autolink-literal/lib/index.js
var ao = "phrasing", oo = [
	"autolink",
	"link",
	"image",
	"label"
];
function so(e) {
	this.enter({
		type: "link",
		title: null,
		url: "",
		children: []
	}, e);
}
function co(e) {
	this.config.enter.autolinkProtocol.call(this, e);
}
function lo(e) {
	this.config.exit.autolinkProtocol.call(this, e);
}
function uo(e) {
	this.config.exit.data.call(this, e);
	let t = this.stack[this.stack.length - 1];
	t.type, t.url = "http://" + this.sliceSerialize(e);
}
function fo(e) {
	this.config.exit.autolinkEmail.call(this, e);
}
function po(e) {
	this.exit(e);
}
function mo(e) {
	to(e, [[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, ho], [/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu, go]], { ignore: ["link", "linkReference"] });
}
function ho(e, t, n, r, i) {
	let a = "";
	if (!ts(i) || (/^w/i.test(t) && (n = t + n, t = "", a = "http://"), !_o(n))) return !1;
	let o = es(n + r);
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
function go(e, t, n, r) {
	return !ts(r, !0) || /[-\d_]$/.test(n) ? !1 : {
		type: "link",
		title: null,
		url: "mailto:" + t + "@" + n,
		children: [{
			type: "text",
			value: t + "@" + n
		}]
	};
}
function _o(e) {
	let t = e.split(".");
	return !(t.length < 2 || t[t.length - 1] && (/_/.test(t[t.length - 1]) || !/[a-zA-Z\d]/.test(t[t.length - 1])) || t[t.length - 2] && (/_/.test(t[t.length - 2]) || !/[a-zA-Z\d]/.test(t[t.length - 2])));
}
function es(e) {
	let t = /[!"&'),.:;<>?\]}]+$/.exec(e);
	if (!t) return [e, void 0];
	e = e.slice(0, t.index);
	let n = t[0], r = n.indexOf(")"), i = eo(e, "("), a = eo(e, ")");
	for (; r !== -1 && i > a;) e += n.slice(0, r + 1), n = n.slice(r + 1), r = n.indexOf(")"), a++;
	return [e, n];
}
function ts(e, t) {
	let n = e.input.charCodeAt(e.index - 1);
	return (e.index === 0 || b(n) || ae(n)) && (!t || n !== 47);
}
// node_modules/.pnpm/mdast-util-gfm-footnote@2.1.0/node_modules/mdast-util-gfm-footnote/lib/index.js
us.peek = function() {
	return "[";
};
function ns() {
	this.buffer();
}
function rs(e) {
	this.enter({
		type: "footnoteReference",
		identifier: "",
		label: ""
	}, e);
}
function is() {
	this.buffer();
}
function as(e) {
	this.enter({
		type: "footnoteDefinition",
		identifier: "",
		label: "",
		children: []
	}, e);
}
function os(e) {
	let t = this.resume(), n = this.stack[this.stack.length - 1];
	n.type, n.identifier = ce(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function ss(e) {
	this.exit(e);
}
function cs(e) {
	let t = this.resume(), n = this.stack[this.stack.length - 1];
	n.type, n.identifier = ce(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function ls(e) {
	this.exit(e);
}
function us(e, t, n, r) {
	let i = n.createTracker(r), a = i.move("[^"), o = n.enter("footnoteReference"), s = n.enter("reference");
	return a += i.move(n.safe(n.associationId(e), {
		after: "]",
		before: a
	})), s(), o(), a += i.move("]");
}
function ds(e) {
	let t = !1;
	return e && e.firstLineBlank && (t = !0), {
		handlers: {
			footnoteDefinition: function(e, n, r, i) {
				let a = r.createTracker(i), o = a.move("[^"), s = r.enter("footnoteDefinition"), c = r.enter("label");
				return o += a.move(r.safe(r.associationId(e), {
					before: o,
					after: "]"
				})), c(), o += a.move("]:"), e.children && e.children.length > 0 && (a.shift(4), o += a.move((t ? "\n" : " ") + r.indentLines(r.containerFlow(e, a.current()), t ? ps : fs))), s(), o;
			},
			footnoteReference: us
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
function fs(e, t, n) {
	return t === 0 ? e : ps(e, t, n);
}
function ps(e, t, n) {
	return (n ? "" : "    ") + e;
}
// node_modules/.pnpm/mdast-util-gfm-strikethrough@2.0.1/node_modules/mdast-util-gfm-strikethrough/lib/index.js
var ms = [
	"autolink",
	"destinationLiteral",
	"destinationRaw",
	"reference",
	"titleQuote",
	"titleApostrophe"
];
_s.attention = function() {
	return {
		construct: "strikethrough",
		markers: ["~"],
		sizes: [2, 1]
	};
}, _s.peek = function() {
	return "~";
};
function hs(e) {
	this.enter({
		type: "delete",
		children: [],
		position: void 0
	}, e);
}
function gs(e) {
	this.exit(e);
}
function _s(e, t, n, r) {
	let i = n.createTracker(r), a = n.stack.includes("strikethrough") ? "~" : "~~", o = n.enter("strikethrough"), s = i.move(a);
	return s += n.containerPhrasing(e, {
		...i.current(),
		before: s,
		after: "~"
	}), s += i.move(a), o(), s;
}
// node_modules/.pnpm/markdown-table@3.0.4/node_modules/markdown-table/index.js
function ec(e) {
	return e.length;
}
function tc(e, t) {
	let n = t || {}, r = (n.align || []).concat(), i = n.stringLength || ec, a = [], o = [], s = [], c = [], l = 0, u = -1;
	for (; ++u < e.length;) {
		let t = [], r = [], a = -1;
		for (e[u].length > l && (l = e[u].length); ++a < e[u].length;) {
			let o = nc(e[u][a]);
			if (n.alignDelimiters !== !1) {
				let e = i(o);
				r[a] = e, (c[a] === void 0 || e > c[a]) && (c[a] = e);
			}
			t.push(o);
		}
		o[u] = t, s[u] = r;
	}
	let d = -1;
	if (typeof r == "object" && "length" in r) for (; ++d < l;) a[d] = rc(r[d]);
	else {
		let e = rc(r);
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
function nc(e) {
	return e == null ? "" : String(e);
}
function rc(e) {
	let t = typeof e == "string" ? e.codePointAt(0) : 0;
	return t === 67 || t === 99 ? 99 : t === 76 || t === 108 ? 108 : t === 82 || t === 114 ? 114 : 0;
}
function ic(e) {
	let t = e._align;
	this.enter({
		type: "table",
		align: t.map(function(e) {
			return e === "none" ? null : e;
		}),
		children: []
	}, e), this.data.inTable = !0;
}
function ac(e) {
	this.exit(e), this.data.inTable = void 0;
}
function oc(e) {
	this.enter({
		type: "tableRow",
		children: []
	}, e);
}
function sc(e) {
	this.exit(e);
}
function cc(e) {
	this.enter({
		type: "tableCell",
		children: []
	}, e);
}
function lc(e) {
	let t = this.resume();
	this.data.inTable && (t = t.replace(/\\([\\|])/g, uc));
	let n = this.stack[this.stack.length - 1];
	n.type, n.value = t, this.exit(e);
}
function uc(e, t) {
	return t === "|" ? t : e;
}
function dc(e) {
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
			inlineCode: function(e, n, r) {
				let i = t.inlineCode(e, n, r);
				return r.stack.includes("tableCell") && (i = i.replace(/\|/g, "\\$&")), i;
			},
			table: function(e, t, n, r) {
				return c(l(e, n, r), e.align);
			},
			tableCell: s,
			tableRow: function(e, t, n, r) {
				let i = c([u(e, n, r)]);
				return i.slice(0, i.indexOf("\n"));
			}
		}
	};
	function s(e, t, n, r) {
		let i = n.enter("tableCell"), a = n.enter("phrasing"), s = n.containerPhrasing(e, {
			...r,
			before: o,
			after: o
		});
		return a(), i(), s;
	}
	function c(e, t) {
		return tc(e, {
			align: t,
			alignDelimiters: i,
			padding: r,
			stringLength: a
		});
	}
	function l(e, t, n) {
		let r = e.children, i = -1, a = [], o = t.enter("table");
		for (; ++i < r.length;) a[i] = u(r[i], t, n);
		return o(), a;
	}
	function u(e, t, n) {
		let r = e.children, i = -1, a = [], o = t.enter("tableRow");
		for (; ++i < r.length;) a[i] = s(r[i], e, t, n);
		return o(), a;
	}
}
function fc(e) {
	let t = this.stack[this.stack.length - 2];
	t.type, t.checked = e.type === "taskListCheckValueChecked";
}
function pc(e) {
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
function mc(e, n, r, i) {
	let a = e.children[0], o = typeof e.checked == "boolean" && a && a.type === "paragraph", s = "[" + (e.checked ? "x" : " ") + "] ", c = r.createTracker(i);
	o && c.move(s);
	let l = t.listItem(e, n, r, {
		...i,
		...c.current()
	});
	return o && (l = l.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/, function(e) {
		return e + s;
	})), l;
}
// node_modules/.pnpm/mdast-util-gfm@3.1.0/node_modules/mdast-util-gfm/lib/index.js
function hc() {
	return [
		{
			transforms: [mo],
			enter: {
				literalAutolink: so,
				literalAutolinkEmail: co,
				literalAutolinkHttp: co,
				literalAutolinkWww: co
			},
			exit: {
				literalAutolink: po,
				literalAutolinkEmail: fo,
				literalAutolinkHttp: lo,
				literalAutolinkWww: uo
			}
		},
		{
			enter: {
				gfmFootnoteCallString: ns,
				gfmFootnoteCall: rs,
				gfmFootnoteDefinitionLabelString: is,
				gfmFootnoteDefinition: as
			},
			exit: {
				gfmFootnoteCallString: os,
				gfmFootnoteCall: ss,
				gfmFootnoteDefinitionLabelString: cs,
				gfmFootnoteDefinition: ls
			}
		},
		{
			canContainEols: ["delete"],
			enter: { strikethrough: hs },
			exit: { strikethrough: gs }
		},
		{
			enter: {
				table: ic,
				tableData: cc,
				tableHeader: cc,
				tableRow: oc
			},
			exit: {
				codeText: lc,
				table: ac,
				tableData: sc,
				tableHeader: sc,
				tableRow: sc
			}
		},
		{ exit: {
			taskListCheckValueChecked: fc,
			taskListCheckValueUnchecked: fc,
			paragraph: pc
		} }
	];
}
function gc(e) {
	return { extensions: [
		{ unsafe: [
			{
				character: "@",
				before: "[+\\-.\\w]",
				after: "[\\-.\\w]",
				inConstruct: ao,
				notInConstruct: oo
			},
			{
				character: ".",
				before: "[Ww]",
				after: "[\\-.\\w]",
				inConstruct: ao,
				notInConstruct: oo
			},
			{
				character: ":",
				before: "[ps]",
				after: "\\/",
				inConstruct: ao,
				notInConstruct: oo
			}
		] },
		ds(e),
		{
			handlers: { delete: _s },
			unsafe: [{
				character: "~",
				inConstruct: "phrasing",
				notInConstruct: ms
			}]
		},
		dc(e),
		{
			unsafe: [{
				atBreak: !0,
				character: "-",
				after: "[:|-]"
			}],
			handlers: { listItem: mc }
		}
	] };
}
for (var _c = {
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
}, el = {
	tokenize: function(e, t, n) {
		let r, i, a;
		return o;
		function o(t) {
			return t === 46 || t === 95 ? e.check(nl, c, s)(t) : t === null || C(t) || b(t) || t !== 45 && ae(t) ? c(t) : (a = !0, e.consume(t), o);
		}
		function s(t) {
			return t === 95 ? r = !0 : (i = r, r = void 0), e.consume(t), o;
		}
		function c(e) {
			return i || r || !a ? n(e) : t(e);
		}
	},
	partial: !0
}, tl = {
	tokenize: function(e, t) {
		let n = 0, r = 0;
		return i;
		function i(o) {
			return o === 40 ? (n++, e.consume(o), i) : o === 41 && r < n ? a(o) : o === 33 || o === 34 || o === 38 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 60 || o === 63 || o === 93 || o === 95 || o === 126 ? e.check(nl, t, a)(o) : o === null || C(o) || b(o) ? t(o) : (e.consume(o), i);
		}
		function a(t) {
			return t === 41 && r++, e.consume(t), i;
		}
	},
	partial: !0
}, nl = {
	tokenize: function(e, t, n) {
		return r;
		function r(o) {
			return o === 33 || o === 34 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 63 || o === 95 || o === 126 ? (e.consume(o), r) : o === 38 ? (e.consume(o), a) : o === 93 ? (e.consume(o), i) : o === 60 || o === null || C(o) || b(o) ? t(o) : n(o);
		}
		function i(e) {
			return e === null || e === 40 || e === 91 || C(e) || b(e) ? t(e) : r(e);
		}
		function a(e) {
			return u(e) ? o(e) : n(e);
		}
		function o(t) {
			return t === 59 ? (e.consume(t), r) : u(t) ? (e.consume(t), o) : n(t);
		}
	},
	partial: !0
}, rl = {
	tokenize: function(t, n, r) {
		return function(e) {
			return t.consume(e), i;
		};
		function i(t) {
			return e(t) ? r(t) : n(t);
		}
	},
	partial: !0
}, il = {
	name: "wwwAutolink",
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return t !== 87 && t !== 119 || !ol.call(r, r.previous) || ul(r.events) ? n(t) : (e.enter("literalAutolink"), e.enter("literalAutolinkWww"), e.check(_c, e.attempt(el, e.attempt(tl, i), n), n)(t));
		};
		function i(n) {
			return e.exit("literalAutolinkWww"), e.exit("literalAutolink"), t(n);
		}
	},
	previous: ol
}, al = {
	name: "protocolAutolink",
	tokenize: function(e, t, n) {
		let r = this, i = "", a = !1;
		return function(t) {
			return (t === 72 || t === 104) && sl.call(r, r.previous) && !ul(r.events) ? (e.enter("literalAutolink"), e.enter("literalAutolinkHttp"), i += String.fromCodePoint(t), e.consume(t), o) : n(t);
		};
		function o(t) {
			if (u(t) && i.length < 5) return i += String.fromCodePoint(t), e.consume(t), o;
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
			return t === null || x(t) || C(t) || b(t) || ae(t) ? n(t) : e.attempt(el, e.attempt(tl, l), n)(t);
		}
		function l(n) {
			return e.exit("literalAutolinkHttp"), e.exit("literalAutolink"), t(n);
		}
	},
	previous: sl
}, j = {
	name: "emailAutolink",
	tokenize: function(t, n, r) {
		let i = this, a, o;
		return function(e) {
			return !ll(e) || !cl.call(i, i.previous) || ul(i.events) ? r(e) : (t.enter("literalAutolink"), t.enter("literalAutolinkEmail"), s(e));
		};
		function s(e) {
			return ll(e) ? (t.consume(e), s) : e === 64 ? (t.consume(e), c) : r(e);
		}
		function c(n) {
			return n === 46 ? t.check(rl, d, l)(n) : n === 45 || n === 95 || e(n) ? (o = !0, t.consume(n), c) : d(n);
		}
		function l(e) {
			return t.consume(e), a = !0, c;
		}
		function d(e) {
			return o && a && u(i.previous) ? (t.exit("literalAutolinkEmail"), t.exit("literalAutolink"), n(e)) : r(e);
		}
	},
	previous: cl
}, M = {}, N = 48; N < 123;) M[N] = j, ++N === 58 ? N = 65 : N === 91 && (N = 97);
M[43] = j, M[45] = j, M[46] = j, M[95] = j, M[72] = [j, al], M[104] = [j, al], M[87] = [j, il], M[119] = [j, il];
function ol(e) {
	return e === null || e === 40 || e === 42 || e === 95 || e === 91 || e === 93 || e === 126 || C(e);
}
function sl(e) {
	return !u(e);
}
function cl(e) {
	return !(e === 47 || ll(e));
}
function ll(t) {
	return t === 43 || t === 45 || t === 46 || t === 95 || e(t);
}
function ul(e) {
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
var dl = {
	tokenize: function(e, t, n) {
		let r = this;
		return v(e, function(e) {
			let i = r.events[r.events.length - 1];
			return i && i[1].type === "gfmFootnoteDefinitionIndent" && i[2].sliceSerialize(i[1], !0).length === 4 ? t(e) : n(e);
		}, "gfmFootnoteDefinitionIndent", 5);
	},
	partial: !0
};
function fl(e, t, n) {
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
		let s = ce(r.sliceSerialize({
			start: o.end,
			end: r.now()
		}));
		return s.codePointAt(0) !== 94 || !a.includes(s.slice(1)) ? n(i) : (e.enter("gfmFootnoteCallLabelMarker"), e.consume(i), e.exit("gfmFootnoteCallLabelMarker"), t(i));
	};
}
function pl(e, t) {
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
function ml(e, t, n) {
	let r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), a = 0, o;
	return function(t) {
		return e.enter("gfmFootnoteCall"), e.enter("gfmFootnoteCallLabelMarker"), e.consume(t), e.exit("gfmFootnoteCallLabelMarker"), s;
	};
	function s(t) {
		return t === 94 ? (e.enter("gfmFootnoteCallMarker"), e.consume(t), e.exit("gfmFootnoteCallMarker"), e.enter("gfmFootnoteCallString"), e.enter("chunkString").contentType = "string", c) : n(t);
	}
	function c(s) {
		if (a > 999 || s === 93 && !o || s === null || s === 91 || C(s)) return n(s);
		if (s === 93) {
			e.exit("chunkString");
			let a = e.exit("gfmFootnoteCallString");
			return i.includes(ce(r.sliceSerialize(a))) ? (e.enter("gfmFootnoteCallLabelMarker"), e.consume(s), e.exit("gfmFootnoteCallLabelMarker"), e.exit("gfmFootnoteCall"), t) : n(s);
		}
		return C(s) || (o = !0), a++, e.consume(s), s === 92 ? l : c;
	}
	function l(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), a++, c) : c(t);
	}
}
function hl(e, t, n) {
	let r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), a, o = 0, s;
	return function(t) {
		return e.enter("gfmFootnoteDefinition")._container = !0, e.enter("gfmFootnoteDefinitionLabel"), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionLabelMarker"), c;
	};
	function c(t) {
		return t === 94 ? (e.enter("gfmFootnoteDefinitionMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionMarker"), e.enter("gfmFootnoteDefinitionLabelString"), e.enter("chunkString").contentType = "string", l) : n(t);
	}
	function l(t) {
		if (o > 999 || t === 93 && !s || t === null || t === 91 || C(t)) return n(t);
		if (t === 93) {
			e.exit("chunkString");
			let n = e.exit("gfmFootnoteDefinitionLabelString");
			return a = ce(r.sliceSerialize(n)), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionLabelMarker"), e.exit("gfmFootnoteDefinitionLabel"), d;
		}
		return C(t) || (s = !0), o++, e.consume(t), t === 92 ? u : l;
	}
	function u(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), o++, l) : l(t);
	}
	function d(t) {
		return t === 58 ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), i.includes(a) || i.push(a), v(e, f, "gfmFootnoteDefinitionWhitespace")) : n(t);
	}
	function f(e) {
		return t(e);
	}
}
function gl(e, t, n) {
	return e.check(a, t, e.attempt(dl, t, n));
}
function _l(e) {
	e.exit("gfmFootnoteDefinition");
}
// node_modules/.pnpm/micromark-extension-gfm-strikethrough@2.1.0/node_modules/micromark-extension-gfm-strikethrough/lib/syntax.js
function eu(e) {
	let t = (e || {}).singleTilde, n = {
		name: "strikethrough",
		tokenize: function(e, n, r) {
			let i = this.previous, a = this.events, o = 0;
			return function(t) {
				return i === 126 && a[a.length - 1][1].type !== "characterEscape" ? r(t) : (e.enter("strikethroughSequenceTemporary"), s(t));
			};
			function s(a) {
				let c = g(i);
				if (a === 126) return o > 1 ? r(a) : (e.consume(a), o++, s);
				if (o < 2 && !t) return r(a);
				let l = e.exit("strikethroughSequenceTemporary"), u = g(a);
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
					s && ee(o, o.length, 0, _(s, e.slice(r + 1, n), t)), ee(o, o.length, 0, [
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
					]), ee(e, r - 1, n - r + 3, o), n = r + o.length - 2;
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
var tu = class {
	constructor() {
		this.map = [], this.index = /* @__PURE__ */ new Map();
	}
	add(e, t, n) {
		nu(this, e, t, n);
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
function nu(e, t, n, r) {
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
function ru(e, t) {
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
function iu(e, t, n) {
	let r = this, i = 0, a = 0, o;
	return function(e) {
		let t = r.events.length - 1;
		for (; t > -1;) {
			let { type: e } = r.events[t][1];
			if (e === "lineEnding" || e === "linePrefix") t--;
			else break;
		}
		let i = t > -1 ? r.events[t][1].type : null, a = i === "tableHead" || i === "tableRow" ? ee : s;
		return a === ee && r.parser.lazy[r.now().line] ? n(e) : a(e);
	};
	function s(t) {
		return e.enter("tableHead"), e.enter("tableRow"), t === 124 || (o = !0, a += 1), c(t);
	}
	function c(t) {
		return t === null ? n(t) : fe(t) ? a > 1 ? (a = 0, r.interrupt = !0, e.exit("tableRow"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), d) : n(t) : w(t) ? v(e, c, "whitespace")(t) : (a += 1, o && (o = !1, i += 1), t === 124 ? (e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), o = !0, c) : (e.enter("data"), l(t)));
	}
	function l(t) {
		return t === null || t === 124 || C(t) ? (e.exit("data"), c(t)) : (e.consume(t), t === 92 ? u : l);
	}
	function u(t) {
		return t === 92 || t === 124 ? (e.consume(t), l) : l(t);
	}
	function d(t) {
		return r.interrupt = !1, r.parser.lazy[r.now().line] ? n(t) : (e.enter("tableDelimiterRow"), o = !1, w(t) ? v(e, f, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : f(t));
	}
	function f(t) {
		return t === 45 || t === 58 ? m(t) : t === 124 ? (o = !0, e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), p) : b(t);
	}
	function p(t) {
		return w(t) ? v(e, m, "whitespace")(t) : m(t);
	}
	function m(t) {
		return t === 58 ? (a += 1, o = !0, e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), h) : t === 45 ? (a += 1, h(t)) : t === null || fe(t) ? y(t) : b(t);
	}
	function h(t) {
		return t === 45 ? (e.enter("tableDelimiterFiller"), g(t)) : b(t);
	}
	function g(t) {
		return t === 45 ? (e.consume(t), g) : t === 58 ? (o = !0, e.exit("tableDelimiterFiller"), e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), _) : (e.exit("tableDelimiterFiller"), _(t));
	}
	function _(t) {
		return w(t) ? v(e, y, "whitespace")(t) : y(t);
	}
	function y(n) {
		return n === 124 ? f(n) : n === null || fe(n) ? !o || i !== a ? b(n) : (e.exit("tableDelimiterRow"), e.exit("tableHead"), t(n)) : b(n);
	}
	function b(e) {
		return n(e);
	}
	function ee(t) {
		return e.enter("tableRow"), x(t);
	}
	function x(n) {
		return n === 124 ? (e.enter("tableCellDivider"), e.consume(n), e.exit("tableCellDivider"), x) : n === null || fe(n) ? (e.exit("tableRow"), t(n)) : w(n) ? v(e, x, "whitespace")(n) : (e.enter("data"), te(n));
	}
	function te(t) {
		return t === null || t === 124 || C(t) ? (e.exit("data"), x(t)) : (e.consume(t), t === 92 ? S : te);
	}
	function S(t) {
		return t === 92 || t === 124 ? (e.consume(t), te) : te(t);
	}
}
function au(e, t) {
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
	], s = !1, c = 0, l, u, d, f = new tu();
	for (; ++n < e.length;) {
		let p = e[n], m = p[1];
		p[0] === "enter" ? m.type === "tableHead" ? (s = !1, c !== 0 && (su(f, t, c, l, u), u = void 0, c = 0), l = {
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
		]])), i = m.type === "tableDelimiterRow" ? 2 : u ? 3 : 1) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") ? (r = !1, o[2] === 0 && (a[1] !== 0 && (o[0] = o[1], d = ou(f, t, a, i, void 0, d), a = [
			0,
			0,
			0,
			0
		]), o[2] = n)) : m.type === "tableCellDivider" && (r ? r = !1 : (a[1] !== 0 && (o[0] = o[1], d = ou(f, t, a, i, void 0, d)), a = o, o = [
			a[1],
			n,
			0,
			0
		])) : m.type === "tableHead" ? (s = !0, c = n) : m.type === "tableRow" || m.type === "tableDelimiterRow" ? (c = n, a[1] === 0 ? o[1] !== 0 && (d = ou(f, t, o, i, n, d)) : (o[0] = o[1], d = ou(f, t, a, i, n, d)), i = 0) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") && (o[3] = n);
	}
	for (c !== 0 && su(f, t, c, l, u), f.consume(t.events), n = -1; ++n < t.events.length;) {
		let e = t.events[n];
		e[0] === "enter" && e[1].type === "table" && (e[1]._align = ru(t.events, n));
	}
	return e;
}
function ou(e, t, n, r, i, a) {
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
function su(e, t, n, r, i) {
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
var cu = {
	name: "tasklistCheck",
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return r.previous !== null || !r._gfmTasklistFirstContentOfListItem ? n(t) : (e.enter("taskListCheck"), e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), i);
		};
		function i(t) {
			return C(t) ? (e.enter("taskListCheckValueUnchecked"), e.consume(t), e.exit("taskListCheckValueUnchecked"), a) : t === 88 || t === 120 ? (e.enter("taskListCheckValueChecked"), e.consume(t), e.exit("taskListCheckValueChecked"), a) : n(t);
		}
		function a(t) {
			return t === 93 ? (e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), e.exit("taskListCheck"), o) : n(t);
		}
		function o(r) {
			return fe(r) ? t(r) : w(r) ? e.check({ tokenize: lu }, t, n)(r) : n(r);
		}
	}
};
function lu(e, t, n) {
	return v(e, function(e) {
		return e === null ? n(e) : t(e);
	}, "whitespace");
}
// node_modules/.pnpm/micromark-extension-gfm@3.0.0/node_modules/micromark-extension-gfm/index.js
function uu(e) {
	return de([
		{ text: M },
		{
			document: { 91: {
				name: "gfmFootnoteDefinition",
				tokenize: hl,
				continuation: { tokenize: gl },
				exit: _l
			} },
			text: {
				91: {
					name: "gfmFootnoteCall",
					tokenize: ml
				},
				93: {
					name: "gfmPotentialFootnoteCall",
					add: "after",
					tokenize: fl,
					resolveTo: pl
				}
			}
		},
		eu(e),
		{ flow: { null: {
			name: "table",
			tokenize: iu,
			resolveAll: au
		} } },
		{ text: { 91: cu } }
	]);
}
// node_modules/.pnpm/remark-gfm@4.0.1/node_modules/remark-gfm/lib/index.js
var du = {};
function fu(e) {
	let t = this, n = e || du, r = t.data(), i = r.micromarkExtensions ||= [], a = r.fromMarkdownExtensions ||= [], o = r.toMarkdownExtensions ||= [];
	i.push(uu(n)), a.push(hc()), o.push(gc(n));
}
// node_modules/.pnpm/@milkdown+preset-gfm@7.25.0_@types+mdast@4.0.4_micromark-util-types@2.0.3_micromark@4.0.3/node_modules/@milkdown/preset-gfm/lib/index.js
function F(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/preset-gfm",
		...t
	} }), e;
}
var pu = /* @__PURE__ */ (() => {
	let e = ge("strike_through");
	return F(e, {
		displayName: "Attr<strikethrough>",
		group: "Strikethrough"
	}), e;
})(), mu = /* @__PURE__ */ (() => {
	let e = me("strike_through", (e) => ({
		parseDOM: [{ tag: "del" }, {
			style: "text-decoration",
			getAttrs: (e) => e === "line-through"
		}],
		toDOM: (t) => ["del", e.get(pu.key)(t)],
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
})(), hu = /* @__PURE__ */ (() => {
	let e = D("ToggleStrikeThrough", (e) => () => pe(mu.type(e)));
	return F(e, {
		displayName: "Command<ToggleStrikethrough>",
		group: "Strikethrough"
	}), e;
})(), gu = /* @__PURE__ */ (() => {
	let e = rt((e) => te(/(?<![\w:/])(~{1,2})(.+?)\1(?!\w|\/)$/, mu.type(e)));
	return F(e, {
		displayName: "InputRule<strikethrough>",
		group: "Strikethrough"
	}), e;
})(), _u = /* @__PURE__ */ (() => {
	let e = nt("strikeThroughKeymap", { ToggleStrikethrough: {
		shortcuts: "Mod-Alt-x",
		command: (e) => {
			let t = e.get(oe);
			return () => t.call(hu.key);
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
function ed(e, t) {
	let n = t.content.firstChild;
	if (t.childCount !== 1 || n?.type.name !== "paragraph") {
		e.next(t.content);
		return;
	}
	let r = n.lastChild, i = r?.type.name === "hardbreak" ? n.content.cut(0, n.content.size - r.nodeSize) : n.content;
	e.next(i);
}
var I = ar({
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
	let e = E("table", () => ({
		...I.table,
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
})(), td = /* @__PURE__ */ (() => {
	let e = E("table_header_row", () => ({
		...I.table_row,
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
})(), nd = /* @__PURE__ */ (() => {
	let e = E("table_row", () => ({
		...I.table_row,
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
})(), rd = /* @__PURE__ */ (() => {
	let e = E("table_cell", () => ({
		...I.table_cell,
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
				e.openNode("tableCell"), ed(e, t), e.closeNode();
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
})(), id = /* @__PURE__ */ (() => {
	let e = E("table_header", () => ({
		...I.table_header,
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
				e.openNode("tableCell"), ed(e, t), e.closeNode();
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
function ad(e, t = 3, n = 3) {
	let r = Array(n).fill(0).map(() => rd.type(e).createAndFill()), i = Array(n).fill(0).map(() => id.type(e).createAndFill()), a = Array(t).fill(0).map((t, n) => n === 0 ? td.type(e).create(null, i) : nd.type(e).create(null, r));
	return L.type(e).create(null, a);
}
function od(e) {
	return (t, n) => (r) => {
		n ??= r.selection.from;
		let i = r.doc.resolve(n), a = le((e) => e.type.name === "table")(i), o = a ? {
			node: a.node,
			from: a.start
		} : void 0, s = e === "row";
		if (o) {
			let e = _n.get(o.node);
			if (t >= 0 && t < (s ? e.height : e.width)) {
				let n = e.positionAt(s ? t : e.height - 1, s ? e.width - 1 : t, o.node), i = r.doc.resolve(o.from + n), a = s ? rr.rowSelection : rr.colSelection, c = e.positionAt(s ? t : 0, s ? 0 : t, o.node), l = r.doc.resolve(o.from + c);
				return p(r.setSelection(a(i, l)));
			}
		}
		return r;
	};
}
var sd = od("row"), cd = od("col");
function ld(e, t, { map: n, tableStart: r, table: i }, a) {
	let o = Array(a).fill(0).reduce((e, t, n) => e + i.child(n).nodeSize, r), s = Array(n.width).fill(0).map((t, r) => {
		let a = i.nodeAt(n.map[r]);
		return rd.type(e).createAndFill({ alignment: a?.attrs.alignment });
	});
	return t.insert(o, nd.type(e).create(null, s)), t;
}
function ud(e) {
	let t = ir(e.$from);
	if (!t) return;
	let n = _n.get(t.node);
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
function dd(e) {
	let t = ud(e.selection);
	if (t && t[0]) {
		let n = e.doc.resolve(t[0].pos), r = t[t.length - 1];
		if (r) {
			let t = e.doc.resolve(r.pos);
			return p(e.setSelection(new rr(t, n)));
		}
	}
	return e;
}
var fd = /* @__PURE__ */ (() => {
	let e = D("GoToPrevTableCell", () => () => un(-1));
	return F(e, {
		displayName: "Command<goToPrevTableCellCommand>",
		group: "Table"
	}), e;
})(), pd = /* @__PURE__ */ (() => {
	let e = D("GoToNextTableCell", () => () => un(1));
	return F(e, {
		displayName: "Command<goToNextTableCellCommand>",
		group: "Table"
	}), e;
})(), md = /* @__PURE__ */ (() => {
	let e = D("ExitTable", (e) => () => (t, n) => {
		if (!dn(t)) return !1;
		let { $head: r } = t.selection, a = i(r, L.type(e));
		if (!a) return !1;
		let { to: o } = a, s = t.tr.replaceWith(o, o, nn.type(e).createAndFill());
		return s.setSelection(y.near(s.doc.resolve(o), 1)).scrollIntoView(), n?.(s), !0;
	});
	return F(e, {
		displayName: "Command<breakTableCommand>",
		group: "Table"
	}), e;
})(), hd = /* @__PURE__ */ (() => {
	let e = D("InsertTable", (e) => ({ row: t, col: n } = {}) => (r, i) => {
		let { selection: a, tr: o } = r, { from: s } = a, c = ad(e, t, n), l = o.replaceSelectionWith(c), u = y.findFrom(l.doc.resolve(s), 1, !0);
		return u && l.setSelection(u), i?.(l), !0;
	});
	return F(e, {
		displayName: "Command<insertTableCommand>",
		group: "Table"
	}), e;
})(), gd = /* @__PURE__ */ (() => {
	let e = D("MoveRow", () => ({ from: e, to: t, pos: n } = {}) => gn({
		from: e ?? 0,
		to: t ?? 0,
		pos: n
	}));
	return F(e, {
		displayName: "Command<moveRowCommand>",
		group: "Table"
	}), e;
})(), _d = /* @__PURE__ */ (() => {
	let e = D("MoveCol", () => ({ from: e, to: t, pos: n } = {}) => er({
		from: e ?? 0,
		to: t ?? 0,
		pos: n
	}));
	return F(e, {
		displayName: "Command<moveColCommand>",
		group: "Table"
	}), e;
})(), ef = /* @__PURE__ */ (() => {
	let e = D("SelectRow", () => (e = { index: 0 }) => (t, n) => {
		let { tr: r } = t;
		return !!n?.(sd(e.index, e.pos)(r));
	});
	return F(e, {
		displayName: "Command<selectRowCommand>",
		group: "Table"
	}), e;
})(), tf = /* @__PURE__ */ (() => {
	let e = D("SelectCol", () => (e = { index: 0 }) => (t, n) => {
		let { tr: r } = t;
		return !!n?.(cd(e.index, e.pos)(r));
	});
	return F(e, {
		displayName: "Command<selectColCommand>",
		group: "Table"
	}), e;
})(), nf = /* @__PURE__ */ (() => {
	let e = D("SelectTable", () => () => (e, t) => {
		let { tr: n } = e;
		return !!t?.(dd(n));
	});
	return F(e, {
		displayName: "Command<selectTableCommand>",
		group: "Table"
	}), e;
})(), rf = /* @__PURE__ */ (() => {
	let e = D("DeleteSelectedCells", () => () => (e, t) => {
		let { selection: n } = e;
		if (!(n instanceof rr)) return !1;
		let r = n.isRowSelection(), i = n.isColSelection();
		return r && i ? hn(e, t) : i ? nr(e, t) : ln(e, t);
	});
	return F(e, {
		displayName: "Command<deleteSelectedCellsCommand>",
		group: "Table"
	}), e;
})(), af = /* @__PURE__ */ (() => {
	let e = D("AddColBefore", () => () => mn);
	return F(e, {
		displayName: "Command<addColBeforeCommand>",
		group: "Table"
	}), e;
})(), of = /* @__PURE__ */ (() => {
	let e = D("AddColAfter", () => () => tr);
	return F(e, {
		displayName: "Command<addColAfterCommand>",
		group: "Table"
	}), e;
})(), sf = /* @__PURE__ */ (() => {
	let e = D("AddRowBefore", (e) => () => (t, n) => {
		if (!dn(t)) return !1;
		if (n) {
			let r = pn(t);
			n(ld(e, t.tr, r, r.top));
		}
		return !0;
	});
	return F(e, {
		displayName: "Command<addRowBeforeCommand>",
		group: "Table"
	}), e;
})(), cf = /* @__PURE__ */ (() => {
	let e = D("AddRowAfter", (e) => () => (t, n) => {
		if (!dn(t)) return !1;
		if (n) {
			let r = pn(t);
			n(ld(e, t.tr, r, r.bottom));
		}
		return !0;
	});
	return F(e, {
		displayName: "Command<addRowAfterCommand>",
		group: "Table"
	}), e;
})(), lf = /* @__PURE__ */ (() => {
	let e = D("SetAlign", () => (e = "left") => fn("alignment", e));
	return F(e, {
		displayName: "Command<setAlignCommand>",
		group: "Table"
	}), e;
})(), uf = /* @__PURE__ */ (() => {
	let e = rt((e) => new ue(/^\|(?<col>\d+)[xX](?<row>\d+)\|\s$/, (t, n, r, i) => {
		let a = t.doc.resolve(r);
		if (!a.node(-1).canReplaceWith(a.index(-1), a.indexAfter(-1), L.type(e))) return null;
		let o = ad(e, Math.max(Number(n.groups?.row ?? 0), 2), Number(n.groups?.col)), s = t.tr.replaceRangeWith(r, i, o);
		return s.setSelection(T.create(s.doc, r + 3)).scrollIntoView();
	}));
	return F(e, {
		displayName: "InputRule<insertTableInputRule>",
		group: "Table"
	}), e;
})(), df = /* @__PURE__ */ (() => {
	let e = _e((e) => ({ run: (t, n, r) => {
		if (r) return t;
		function i(t) {
			let n = t.childCount, r = t.lastChild?.childCount ?? 0;
			if (n === 0 || r === 0) return nn.type(e).create();
			let i = t.firstChild;
			if (!(r > 0 && i && i.childCount === 0)) return t;
			if (n >= 3) {
				let r = t.child(1), a = [];
				for (let t = 0; t < r.childCount; t++) {
					let n = r.child(t);
					a.push(id.type(e).create(n.attrs, n.content, n.marks));
				}
				let o = i.type.create(i.attrs, a), s = [];
				for (let e = 2; e < n; e++) s.push(t.child(e));
				return t.type.create(t.attrs, [o, ...s]);
			}
			let a = Array(r).fill(0).map(() => id.type(e).createAndFill()), o = new f(c.from(a), 0, 0), s = i.replace(0, 0, o);
			return t.replace(0, i.nodeSize, new f(c.from(s), 0, 0));
		}
		function a(t) {
			let n = nd.type(e), r = [], a = [], o = !1;
			function s() {
				if (a.length === 0) return;
				let t = td.type(e).createAndFill(), n = L.type(e).create(null, [t, ...a]);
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
		let s = o(t.content);
		return s = function(t) {
			let n = [], r = [];
			t.forEach((e) => r.push(e));
			for (let t = 0; t < r.length; t++) {
				let i = r[t], a = r[t + 1];
				i.type === nn.type(e) && i.content.size === 0 && a && a.type === L.type(e) || n.push(i);
			}
			return n.length < r.length ? c.from(n) : t;
		}(s), new f(c.from(s), t.openStart, t.openEnd);
	} }));
	return F(e, {
		displayName: "PasteRule<table>",
		group: "Table"
	}), e;
})(), ff = /* @__PURE__ */ (() => {
	let e = nt("tableKeymap", {
		NextCell: {
			priority: 100,
			shortcuts: ["Mod-]", "Tab"],
			command: (e) => {
				let t = e.get(oe);
				return () => t.call(pd.key);
			}
		},
		PrevCell: {
			shortcuts: ["Mod-[", "Shift-Tab"],
			command: (e) => {
				let t = e.get(oe);
				return () => t.call(fd.key);
			}
		},
		ExitTable: {
			shortcuts: ["Mod-Enter", "Enter"],
			command: (e) => {
				let t = e.get(oe);
				return () => t.call(md.key);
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
})(), pf = "footnote_definition", mf = "footnoteDefinition", hf = /* @__PURE__ */ (() => {
	let e = E("footnote_definition", () => ({
		group: "block",
		content: "block+",
		defining: !0,
		attrs: { label: {
			default: "",
			validate: "string"
		} },
		parseDOM: [{
			tag: `dl[data-type="${pf}"]`,
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw re(e);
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
					"data-type": pf
				},
				["dt", t],
				["dd", 0]
			];
		},
		parseMarkdown: {
			match: ({ type: e }) => e === mf,
			runner: (e, t, n) => {
				e.openNode(n, { label: t.label }).next(t.children).closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === pf,
			runner: (e, t) => {
				e.openNode(mf, void 0, {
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
})(), gf = "footnote_reference", _f = /* @__PURE__ */ (() => {
	let e = E("footnote_reference", () => ({
		group: "inline",
		inline: !0,
		atom: !0,
		attrs: { label: {
			default: "",
			validate: "string"
		} },
		parseDOM: [{
			tag: `sup[data-type="${gf}"]`,
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw re(e);
				return { label: e.dataset.label };
			}
		}],
		toDOM: (e) => {
			let t = e.attrs.label;
			return [
				"sup",
				{
					"data-label": t,
					"data-type": gf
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
			match: (e) => e.type.name === gf,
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
})(), ep = rn.extendSchema((e) => (t) => {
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
				if (!(e instanceof HTMLElement)) throw re(e);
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
F(ep.node, {
	displayName: "NodeSchema<taskListItem>",
	group: "ListItem"
}), F(ep.ctx, {
	displayName: "NodeSchemaCtx<taskListItem>",
	group: "ListItem"
});
var tp = /* @__PURE__ */ (() => {
	let e = rt(() => new ue(/^\[(?<checked>\s|x)\]\s$/, (e, t, n, r) => {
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
})(), np = /* @__PURE__ */ [_u, ff].flat(), rp = [uf, tp], ip = [gu], ap = [df], op = /* @__PURE__ */ (() => {
	let e = it(() => _a);
	return F(e, {
		displayName: "Prose<autoInsertSpanPlugin>",
		group: "Prose"
	}), e;
})(), sp = /* @__PURE__ */ (() => {
	let e = it(() => cn({ allowTableNodeSelection: !0 }));
	return F(e, {
		displayName: "Prose<tableEditingPlugin>",
		group: "Prose"
	}), e;
})();
function cp(e, t, n) {
	if (t.type !== "table" || n.spread !== !1) return;
	let r = e;
	for (; (r.type === "blockquote" || r.type === "list" || r.type === "listItem") && r.children?.length;) r = r.children[r.children.length - 1];
	if (r !== e) return r.type === "paragraph" || r.type === "definition" ? 1 : void 0;
}
var lp = /* @__PURE__ */ (() => {
	let e = he("remarkGFM", () => function(e) {
		fu.call(this, e);
		let t = this.data();
		t.toMarkdownExtensions ??= [], t.toMarkdownExtensions.push({ join: [cp] });
	});
	return F(e.plugin, {
		displayName: "Remark<remarkGFMPlugin>",
		group: "Remark"
	}), F(e.options, {
		displayName: "RemarkConfig<remarkGFMPlugin>",
		group: "Remark"
	}), e;
})(), up = new ne("MILKDOWN_KEEP_TABLE_ALIGN_PLUGIN");
function dp(e, t) {
	let n = e.content.findDiffStart(t.content);
	if (n == null) return null;
	let r = e.content.findDiffEnd(t.content);
	return r ? {
		from: n,
		to: Math.max(r.b, n)
	} : null;
}
var fp = /* @__PURE__ */ (() => {
	let e = it(() => new ie({
		key: up,
		appendTransaction: (e, t, n) => {
			if (t.doc === n.doc) return;
			let r = dp(t.doc, n.doc);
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
	return F(e, {
		displayName: "Prose<keepTableAlignPlugin>",
		group: "Prose"
	}), e;
})(), pp = (e) => e.attrs.checked != null, mp = /* @__PURE__ */ (() => {
	let e = D("ToggleTaskChecked", (e) => (t) => (n, r) => {
		let i = rn.type(e), a = (e) => e.type === i && pp(e), s = t;
		if ((s ??= o(a)(n.selection.$from)?.from) == null || s < 0 || s > n.doc.content.size) return !1;
		let c = n.doc.nodeAt(s);
		return !c || !a(c) ? !1 : (r?.(n.tr.setNodeAttribute(s, "checked", !c.attrs.checked)), !0);
	});
	return F(e, {
		displayName: "Command<toggleTaskCheckedCommand>",
		group: "ListItem"
	}), e;
})();
new ne("MILKDOWN_TASK_CHECKBOX");
var hp = /* @__PURE__ */ [lp].flat(), gp = /* @__PURE__ */ [/* @__PURE__ */ [
	fp,
	op,
	sp
].flat(), hp].flat(), _p = /* @__PURE__ */ [
	ep,
	L,
	td,
	nd,
	id,
	rd,
	hf,
	_f,
	pu,
	mu
].flat(), em = /* @__PURE__ */ (() => {
	let e = D("ToggleTaskList", (e) => () => _t(rn.type(e), {
		listType: on.type(e),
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
function tm(e, t = e.get(S).state) {
	let n = sn(e, t), r = i(t.selection.$from, rn.type(e));
	return {
		...n,
		strikethrough: l(t, mu.type(e)),
		list: r && r.node.attrs.checked != null ? "task" : n.list
	};
}
var nm = /* @__PURE__ */ [
	_p,
	rp,
	ap,
	ip,
	np,
	[
		pd,
		fd,
		md,
		hd,
		gd,
		_d,
		ef,
		tf,
		nf,
		rf,
		sf,
		cf,
		af,
		of,
		lf,
		hu,
		em,
		mp
	],
	gp
].flat(), rm = Object.defineProperty, im = Object.getOwnPropertySymbols, am = Object.prototype.hasOwnProperty, om = Object.prototype.propertyIsEnumerable, sm = (e, t, n) => t in e ? rm(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, cm = (e, t) => {
	for (var n in t ||= {}) am.call(t, n) && sm(e, n, t[n]);
	if (im) for (var n of im(t)) om.call(t, n) && sm(e, n, t[n]);
	return e;
};
function R(e, t) {
	return Object.assign(e, { meta: cm({ package: "@milkdown/components" }, t) }), e;
}
var lm = Object.defineProperty, um = Object.getOwnPropertySymbols, dm = Object.prototype.hasOwnProperty, fm = Object.prototype.propertyIsEnumerable, pm = (e, t, n) => t in e ? lm(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, mm = (e, t) => {
	for (var n in t ||= {}) dm.call(t, n) && pm(e, n, t[n]);
	if (um) for (var n of um(t)) fm.call(t, n) && pm(e, n, t[n]);
	return e;
}, z = tt(mm({}, { mode: "preview" }), "linkTooltipStateCtx");
R(z, {
	displayName: "State<link-tooltip>",
	group: "LinkTooltip"
});
var B = tt(mm({}, {
	addLink: () => {},
	editLink: () => {},
	removeLink: () => {}
}), "linkTooltipAPICtx");
R(z, {
	displayName: "API<link-tooltip>",
	group: "LinkTooltip"
});
var V = tt(mm({}, {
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
var hm = D("ToggleLink", (e) => () => (t) => {
	let { doc: n, selection: r } = t, i = an.type(e);
	return n.rangeHasMark(r.from, r.to, i) ? (e.get(B.key).removeLink(r.from, r.to), !0) : (e.get(B.key).addLink(r.from, r.to), !0);
}), gm = gt("LINK_PREVIEW");
R(gm[0], {
	displayName: "PreviewTooltipSpec<link-tooltip>",
	group: "LinkTooltip"
}), R(gm[1], {
	displayName: "PreviewTooltipPlugin<link-tooltip>",
	group: "LinkTooltip"
});
var _m = gt("LINK_EDIT");
R(_m[0], {
	displayName: "EditTooltipSpec<link-tooltip>",
	group: "LinkTooltip"
}), R(_m[1], {
	displayName: "EditTooltipPlugin<link-tooltip>",
	group: "LinkTooltip"
});
function eh({ icon: e, class: t, onClick: n }) {
	return /* @__PURE__ */ k("span", {
		class: dt("milkdown-icon", t),
		onPointerdown: n,
		innerHTML: e ? ot.sanitize(e.trim()) : void 0
	});
}
eh.props = {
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
var th = at("abcdefghijklmnopqrstuvwxyz0123456789", 8), nh = pt({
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
		let i = O(t), a = `milkdown-link-edit-${th()}`;
		lt(t, (e) => {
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
		}), i.value ? /* @__PURE__ */ k(eh, {
			class: "button confirm",
			icon: e.value.confirmButton,
			onClick: o
		}) : null);
	}
}), rh = Object.defineProperty, ih = Object.defineProperties, ah = Object.getOwnPropertyDescriptors, oh = Object.getOwnPropertySymbols, sh = Object.prototype.hasOwnProperty, ch = Object.prototype.propertyIsEnumerable, lh = (e) => {
	throw TypeError(e);
}, uh = (e, t, n) => t in e ? rh(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, dh = (e, t) => {
	for (var n in t ||= {}) sh.call(t, n) && uh(e, n, t[n]);
	if (oh) for (var n of oh(t)) ch.call(t, n) && uh(e, n, t[n]);
	return e;
}, fh = (e, t) => ih(e, ah(t)), ph = (e, t, n) => t.has(e) || lh("Cannot " + n), H = (e, t, n) => (ph(e, t, "read from private field"), n ? n.call(e) : t.get(e)), U = (e, t, n) => t.has(e) ? lh("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), W = (e, t, n, r) => (ph(e, t, "write to private field"), t.set(e, n), n), G, K, q, mh, hh, gh, J, _h, eg, tg, ng, rg, ig, ag = {
	from: -1,
	to: -1,
	mark: null
}, og = class {
	constructor(e, t) {
		this.ctx = e, U(this, G), U(this, K), U(this, q, dh({}, ag)), U(this, mh), U(this, hh), U(this, gh, O("")), U(this, J, () => {
			H(this, tg).call(this), H(this, K).hide(), this.ctx.update(z.key, (e) => fh(dh({}, e), { mode: "preview" })), W(this, q, dh({}, ag));
		}), U(this, _h, (e) => {
			let t = e.target;
			t && (H(this, G).contains(t) || H(this, J).call(this));
		}), U(this, eg, () => {
			document.addEventListener("pointerdown", H(this, _h), !0);
		}), U(this, tg, () => {
			document.removeEventListener("pointerdown", H(this, _h), !0);
		}), U(this, ng, (e) => {
			let t = en(e), { from: n, to: r, mark: i } = H(this, q);
			if (t && i?.attrs.href !== t && H(this, rg).call(this)) {
				let e = this.ctx.get(oe);
				if (i) e.call(tn.key, { href: t });
				else if (n !== r) e.call(tn.key, {
					href: t,
					title: null
				});
				else {
					let e = this.ctx.get(S), r = an.type(this.ctx);
					e.dispatch(e.state.tr.insertText(t, n).addMark(n, n + t.length, r.create({ href: t })).scrollIntoView());
				}
			}
			H(this, J).call(this);
		}), U(this, rg, () => {
			let e = this.ctx.get(S), { from: t, to: n } = H(this, q);
			if (t < 0 || n > e.state.doc.content.size) return !1;
			let r = () => {
				let { selection: r } = e.state;
				return r instanceof T && r.from === t && r.to === n;
			};
			return r() ? !0 : (e.dispatch(e.state.tr.setSelection(T.create(e.state.doc, t, n))), r());
		}), U(this, ig, (e, t, n) => {
			let r = this.ctx.get(V.key);
			H(this, hh).value = r, H(this, gh).value = e, this.ctx.update(z.key, (e) => fh(dh({}, e), { mode: "edit" }));
			let i = this.ctx.get(S);
			i.dispatch(i.state.tr.setSelection(T.create(i.state.doc, t, n))), H(this, K).show({ getBoundingClientRect: () => se(i, t, n) }, i), H(this, eg).call(this), requestAnimationFrame(() => {
				var e;
				(e = H(this, G).querySelector("input")) == null || e.focus();
			});
		}), this.update = (e) => {
			let { state: t } = e, { selection: n } = t;
			if (!(n instanceof T)) return;
			let { from: r, to: i } = n;
			(r !== H(this, q).from || i !== H(this, q).to) && H(this, J).call(this);
		}, this.destroy = () => {
			H(this, tg).call(this), H(this, mh).unmount(), H(this, K).destroy(), H(this, G).remove();
		}, this.addLink = (e, t) => {
			W(this, q, {
				from: e,
				to: t,
				mark: null
			}), H(this, ig).call(this, "", e, t);
		}, this.editLink = (e, t, n) => {
			W(this, q, {
				from: t,
				to: n,
				mark: e
			}), H(this, ig).call(this, e.attrs.href, t, n);
		}, this.removeLink = (e, t) => {
			let n = this.ctx.get(S), r = n.state.tr;
			r.removeMark(e, t, an.type(this.ctx)), n.dispatch(r), H(this, J).call(this);
		}, W(this, hh, O(this.ctx.get(V.key)));
		let n = document.createElement("div");
		n.className = "milkdown-link-edit";
		let r = ft(nh, {
			config: H(this, hh),
			src: H(this, gh),
			onConfirm: H(this, ng),
			onCancel: H(this, J)
		});
		r.mount(n), W(this, mh, r), W(this, G, n), W(this, K, new ht({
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
G = /* @__PURE__ */ new WeakMap(), K = /* @__PURE__ */ new WeakMap(), q = /* @__PURE__ */ new WeakMap(), mh = /* @__PURE__ */ new WeakMap(), hh = /* @__PURE__ */ new WeakMap(), gh = /* @__PURE__ */ new WeakMap(), J = /* @__PURE__ */ new WeakMap(), _h = /* @__PURE__ */ new WeakMap(), eg = /* @__PURE__ */ new WeakMap(), tg = /* @__PURE__ */ new WeakMap(), ng = /* @__PURE__ */ new WeakMap(), rg = /* @__PURE__ */ new WeakMap(), ig = /* @__PURE__ */ new WeakMap();
var sg = Object.defineProperty, cg = Object.defineProperties, lg = Object.getOwnPropertyDescriptors, ug = Object.getOwnPropertySymbols, dg = Object.prototype.hasOwnProperty, fg = Object.prototype.propertyIsEnumerable, pg = (e, t, n) => t in e ? sg(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, mg = (e, t) => {
	for (var n in t ||= {}) dg.call(t, n) && pg(e, n, t[n]);
	if (ug) for (var n of ug(t)) fg.call(t, n) && pg(e, n, t[n]);
	return e;
}, hg = (e, t) => cg(e, lg(t));
function gg(e) {
	let t;
	e.update(B.key, (e) => hg(mg({}, e), {
		addLink: (e, n) => {
			t?.addLink(e, n);
		},
		editLink: (e, n, r) => {
			t?.editLink(e, n, r);
		},
		removeLink: (e, n) => {
			t?.removeLink(e, n);
		}
	})), e.set(_m.key, { view: (n) => t = new og(e, n) });
}
function _g(e, t, n, r, i) {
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
function e_(e, t, n) {
	let r = t.posAtCoords({
		left: n.clientX,
		top: n.clientY
	});
	if (!r) return;
	let { pos: i } = r, a = t.state.doc.nodeAt(i);
	if (!a) return;
	let o = a.marks.find((t) => t.type === an.mark.type(e));
	if (o && gm.pluginKey()) return {
		show: !0,
		pos: i,
		node: a,
		mark: o
	};
}
var t_ = pt({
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
		let i = ut(() => en(t.value)), a = (e) => {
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
		return () => /* @__PURE__ */ k("div", { class: "link-preview" }, /* @__PURE__ */ k(eh, {
			class: "button link-icon",
			icon: e.value.linkIcon,
			onClick: s
		}), /* @__PURE__ */ k("a", {
			href: i.value,
			target: "_blank",
			rel: "noopener noreferrer",
			class: "link-display"
		}, t.value), /* @__PURE__ */ k(eh, {
			class: "button link-edit-button",
			icon: e.value.editButton,
			onClick: a
		}), /* @__PURE__ */ k(eh, {
			class: "button link-remove-button",
			icon: e.value.removeButton,
			onClick: o
		}));
	}
}), n_ = (e) => {
	throw TypeError(e);
}, r_ = (e, t, n) => t.has(e) || n_("Cannot " + n), Y = (e, t, n) => (r_(e, t, "read from private field"), n ? n.call(e) : t.get(e)), X = (e, t, n) => t.has(e) ? n_("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Z = (e, t, n, r) => (r_(e, t, "write to private field"), t.set(e, n), n), Q, $, i_, a_, o_, s_, c_, l_, u_, d_, f_, p_, m_, h_, g_, __ = class {
	constructor(e, t) {
		this.ctx = e, X(this, Q), X(this, $), X(this, i_), X(this, a_), X(this, o_, O("")), X(this, s_, O(() => {})), X(this, c_, O(() => {})), X(this, l_), X(this, u_, !1), X(this, d_), X(this, f_, !1), X(this, p_, ({ mode: e }) => {
			e === "edit" && Y(this, g_).call(this);
		}), X(this, m_, () => {
			Z(this, f_, !0);
		}), X(this, h_, () => {
			Z(this, f_, !1);
		}), X(this, g_, () => {
			Y(this, $).hide(), Y(this, $).element.removeEventListener("mouseenter", Y(this, m_)), Y(this, $).element.removeEventListener("mouseleave", Y(this, h_));
		}), this.show = (e, t, n, r) => {
			Y(this, a_).value = this.ctx.get(V.key), Y(this, o_).value = e.attrs.href, Y(this, s_).value = () => {
				this.ctx.get(B.key).editLink(e, t, n);
			}, Y(this, c_).value = () => {
				this.ctx.get(B.key).removeLink(t, n), Y(this, g_).call(this);
			}, Y(this, u_) || (Y(this, l_).mount(Y(this, Q)), Z(this, u_, !0)), Y(this, $).show({ getBoundingClientRect: () => r }, Y(this, d_)), Y(this, $).element.addEventListener("mouseenter", Y(this, m_)), Y(this, $).element.addEventListener("mouseleave", Y(this, h_));
		}, this.hide = () => {
			Y(this, f_) || Y(this, g_).call(this);
		}, this.update = () => {}, this.destroy = () => {
			Y(this, u_) && Y(this, l_).unmount(), Y(this, i_).off(Y(this, p_)), Y(this, $).destroy(), Y(this, Q).remove();
		}, Z(this, d_, t), Z(this, a_, O(this.ctx.get(V.key))), Z(this, l_, ft(t_, {
			config: Y(this, a_),
			src: Y(this, o_),
			onEdit: Y(this, s_),
			onRemove: Y(this, c_)
		})), Z(this, Q, document.createElement("div")), Y(this, Q).className = "milkdown-link-preview", Z(this, $, new ht({
			debounce: 0,
			content: Y(this, Q),
			shouldShow: () => !1
		})), Y(this, $).update(t), Z(this, i_, e.use(z.key)), Y(this, i_).on(Y(this, p_));
	}
};
Q = /* @__PURE__ */ new WeakMap(), $ = /* @__PURE__ */ new WeakMap(), i_ = /* @__PURE__ */ new WeakMap(), a_ = /* @__PURE__ */ new WeakMap(), o_ = /* @__PURE__ */ new WeakMap(), s_ = /* @__PURE__ */ new WeakMap(), c_ = /* @__PURE__ */ new WeakMap(), l_ = /* @__PURE__ */ new WeakMap(), u_ = /* @__PURE__ */ new WeakMap(), d_ = /* @__PURE__ */ new WeakMap(), f_ = /* @__PURE__ */ new WeakMap(), p_ = /* @__PURE__ */ new WeakMap(), m_ = /* @__PURE__ */ new WeakMap(), h_ = /* @__PURE__ */ new WeakMap(), g_ = /* @__PURE__ */ new WeakMap();
function e1(e) {
	let t, n = mt((n, r) => {
		if (!t || !n.hasFocus() || e.get(z.key).mode === "edit") return;
		let i = e_(e, n, r);
		if (i) {
			let e = n.state.doc.resolve(i.pos), r = _g(i.mark, i.node, n.state.doc, e.before(), e.after()), a = r.start, o = r.end;
			t.show(i.mark, a, o, se(n, a, o));
		} else t.hide();
	}, 50);
	e.set(gm.key, {
		props: { handleDOMEvents: {
			mousemove: n,
			mouseleave: () => {
				setTimeout(() => {
					t?.hide();
				}, 50);
			}
		} },
		view: (n) => t = new __(e, n)
	});
}
function t1(e) {
	e1(e), gg(e);
}
var n1 = [
	z,
	B,
	V,
	gm,
	_m,
	hm
].flat();
export { eo as C, em as S, di as T, ef as _, of as a, L as b, sf as c, tm as d, nm as f, tf as g, gd as h, hm as i, ad as l, _d as m, V as n, af as o, hd as p, n1 as r, cf as s, t1 as t, rf as u, lf as v, fr as w, hu as x, _u as y };
