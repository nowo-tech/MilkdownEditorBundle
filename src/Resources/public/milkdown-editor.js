import { C as e, S as t, _ as n, a as r, b as i, c as a, d as o, f as s, g as c, h as l, i as u, m as d, n as f, o as p, p as m, r as h, s as g, t as _, u as v, v as y, x as b, y as x } from "./chunks/link-tooltip-BkZdhu8K.js";
import { A as S, C, Ct as w, Ht as T, I as E, Jt as D, M as O, O as ee, Ot as te, P as ne, Rt as re, St as k, T as A, U as ie, Ut as ae, W as oe, Xt as j, Yt as se, Zt as ce, a as le, an as ue, at as de, bt as fe, c as pe, ct as me, d as he, et as ge, f as _e, h as ve, i as ye, j as be, k as xe, l as M, m as N, mt as Se, n as Ce, nt as we, on as Te, ot as P, qt as F, r as Ee, rn as I, rt as De, st as L, tn as Oe, un as ke, ut as R, xt as Ae, z as je } from "./chunks/lib-DdHql8pf.js";
import { a as Me, c as Ne, d as Pe, f as Fe, g as Ie, h as Le, m as Re, n as z, p as ze, t as B, u as V } from "./chunks/lib-DrsPtDZQ.js";
import { n as Be, r as Ve, t as He } from "./chunks/dist-Eil0P5KP.js";
import { a as Ue, i as We, n as Ge, r as Ke, t as qe } from "./chunks/lib-CXP1Db0K.js";
import { D as Je, E as Ye, O as Xe, T as Ze, _ as Qe, a as $e, c as et, g as tt, h as nt, k as rt, l as it, m as at, o as ot, p as st, s as ct, u as lt, v as ut, w as dt } from "./chunks/lib-CoxI5RRp.js";
import { d as ft, t as pt } from "./chunks/dist-B5W-vPoK.js";
import { _ as H, c as mt, d as U, f as ht, h as gt, i as _t, l as vt, m as yt, n as bt, o as xt, p as St, s as Ct, u as wt, v as Tt } from "./chunks/floating-ui.dom-ChjjZ5Xh.js";
import { t as Et } from "./chunks/purify.es-CZ6K1J3y.js";
import { t as Dt } from "./chunks/mermaid-DlHlMzRD.js";
import { a as W, c as Ot, d as kt, f as At, i as jt, l as Mt, n as Nt, r as Pt, s as Ft, t as It, u as Lt } from "./chunks/runtime-0ou-mZit.js";
import { n as Rt, t as zt } from "./chunks/link-titles-Cs1oogn7.js";
import { a as Bt, c as Vt, i as Ht, n as Ut } from "./chunks/host-B9OpQQLe.js";
import { n as Wt } from "./chunks/link-url-Cna7131J.js";
import { a as Gt, c as Kt, d as qt, f as Jt, i as Yt, m as Xt, n as Zt, o as Qt, p as $t, s as en, t as tn, u as G } from "./chunks/directives-CBUlvJ0m.js";
import { a as nn, i as rn } from "./chunks/layer-ChVHXxrT.js";
import { i as an, n as on, r as sn } from "./chunks/context-menu-registry-BdsMM1Gl.js";
import { a as cn, c as ln, f as un, i as dn, l as fn, n as pn, o as mn, p as hn } from "./chunks/keyboard-BKogvZW_.js";
import { a as gn, n as _n, o as vn, s as yn, t as bn } from "./chunks/heading-slug-CsUJpfFL.js";
import { i as xn } from "./chunks/dist-B6804YUc.js";
import { n as Sn, r as Cn, t as wn } from "./chunks/search-BYXNAND9.js";
// node_modules/.pnpm/@milkdown+plugin-clipboard@7.23.0/node_modules/@milkdown/plugin-clipboard/lib/index.js
function Tn(e) {
	if (!e) return !1;
	if (Array.isArray(e)) return e.length > 1 ? !1 : Tn(e[0]);
	let t = e.content;
	return t ? Tn(t) : e.type === "text";
}
function En(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/plugin-clipboard",
		...t
	} }), e;
}
function Dn(e, t) {
	let n = oe(t);
	if (n) return e.dispatch(e.state.tr.replaceSelectionWith(n, !0)), !0;
	try {
		return e.dispatch(e.state.tr.replaceSelection(t)), !0;
	} catch {
		return !1;
	}
}
var On = V((e) => {
	let t = e.get(xe);
	e.update(ve, (e) => ({
		...e,
		editable: e.editable ?? (() => !0),
		transformPastedHTML: (t, n) => {
			let r = e.transformPastedHTML;
			return r && (t = r(t, n)), t.includes("docs-internal-guid") && (t = t.replace(/<b[^>]*id="docs-internal-guid[^"]*"[^>]*>([\s\S]*)<\/b>/, "$1"), t = t.replace(/<div[^>]*>(<table[\s\S]*?<\/table>)<\/div>/g, "$1")), t;
		}
	}));
	let n = new L("MILKDOWN_CLIPBOARD");
	return new P({
		key: n,
		props: {
			handlePaste: (n, r, i) => {
				let a = e.get(C), o = n.props.editable?.(n.state), { clipboardData: s } = r;
				if (!o || !s || n.state.selection.$from.node().type.spec.code) return !1;
				let c = s.getData("text/plain"), l = s.getData("vscode-editor-data");
				if (l) {
					let e = JSON.parse(l)?.mode;
					if (c && e) {
						let { tr: r } = n.state, i = ie("code_block", t);
						return r.replaceSelectionWith(i.create({ language: e })).setSelection(R.near(r.doc.resolve(Math.max(0, r.selection.from - 2)))).insertText(c.replace(/\r\n?/g, "\n")), n.dispatch(r), !0;
					}
				}
				let u = s.getData("text/html");
				if (u.length === 0 && c.length === 0) return !1;
				if (u.length > 0 && i) return Dn(n, i);
				let d = fe.fromSchema(t), f;
				if (u.length === 0) {
					let e = a(c);
					if (!e || typeof e == "string") return !1;
					f = Ae.fromSchema(t).serializeFragment(e.content);
				} else {
					let e = document.createElement("template");
					e.innerHTML = u, f = e.content.cloneNode(!0), e.remove();
				}
				return Dn(n, d.parseSlice(f));
			},
			clipboardTextSerializer: (n) => {
				let r = e.get(S);
				if (Tn(n.content.toJSON())) return n.content.textBetween(0, n.content.size, "\n\n");
				let i = t.topNodeType.createAndFill(void 0, n.content);
				return i ? r(i) : "";
			}
		}
	});
});
En(On, { displayName: "Prose<clipboard>" });
// node_modules/.pnpm/@milkdown+plugin-history@7.23.0/node_modules/@milkdown/plugin-history/lib/index.js
function kn(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/plugin-history",
		...t
	} }), e;
}
var An = B("Undo", () => () => Ve);
kn(An, { displayName: "Command<undo>" });
var jn = B("Redo", () => () => Be);
kn(jn, { displayName: "Command<redo>" });
var Mn = z({}, "historyProviderConfig");
kn(Mn, { displayName: "Ctx<historyProviderConfig>" });
var Nn = V((e) => He(e.get(Mn.key)));
kn(Nn, { displayName: "Ctx<historyProviderPlugin>" });
var Pn = ze("historyKeymap", {
	Undo: {
		shortcuts: "Mod-z",
		command: (e) => {
			let t = e.get(M);
			return () => t.call(An.key);
		}
	},
	Redo: {
		shortcuts: ["Mod-y", "Shift-Mod-z"],
		command: (e) => {
			let t = e.get(M);
			return () => t.call(jn.key);
		}
	}
});
kn(Pn.ctx, { displayName: "KeymapCtx<history>" }), kn(Pn.shortcuts, { displayName: "Keymap<history>" });
var Fn = [
	Mn,
	Nn,
	Pn,
	An,
	jn
].flat();
// node_modules/.pnpm/@milkdown+plugin-indent@7.23.0/node_modules/@milkdown/plugin-indent/lib/index.js
function In(e, t) {
	let { doc: n, selection: r } = e;
	if (!n || !r || !(r instanceof R || r instanceof De)) return e;
	let { to: i } = r, a = t.type === "space" ? Array(t.size).fill(" ").join("") : "	";
	return e.insertText(a, i);
}
var Ln = z({
	type: "space",
	size: 2
}, "indentConfig");
Ln.meta = {
	package: "@milkdown/plugin-indent",
	displayName: "Ctx<indentConfig>"
};
var Rn = Fe((e) => ({ Tab: (t, n) => {
	let r = e.get(Ln.key), { tr: i } = t, a = In(i, r);
	return a.docChanged ? (n?.(a), !0) : !1;
} }));
Rn.meta = {
	package: "@milkdown/plugin-indent",
	displayName: "Shortcut<indent>"
};
var zn = [Ln, Rn], Bn = class {
	constructor() {
		this.beforeMountedListeners = [], this.mountedListeners = [], this.updatedListeners = [], this.selectionUpdatedListeners = [], this.markdownUpdatedListeners = [], this.blurListeners = [], this.focusListeners = [], this.destroyListeners = [], this.beforeMount = (e) => (this.beforeMountedListeners.push(e), this), this.mounted = (e) => (this.mountedListeners.push(e), this), this.updated = (e) => (this.updatedListeners.push(e), this);
	}
	get listeners() {
		return {
			beforeMount: this.beforeMountedListeners,
			mounted: this.mountedListeners,
			updated: this.updatedListeners,
			markdownUpdated: this.markdownUpdatedListeners,
			blur: this.blurListeners,
			focus: this.focusListeners,
			destroy: this.destroyListeners,
			selectionUpdated: this.selectionUpdatedListeners
		};
	}
	markdownUpdated(e) {
		return this.markdownUpdatedListeners.push(e), this;
	}
	blur(e) {
		return this.blurListeners.push(e), this;
	}
	focus(e) {
		return this.focusListeners.push(e), this;
	}
	destroy(e) {
		return this.destroyListeners.push(e), this;
	}
	selectionUpdated(e) {
		return this.selectionUpdatedListeners.push(e), this;
	}
}, Vn = I(new Bn(), "listener"), Hn = new L("MILKDOWN_LISTENER"), Un = (e) => (e.inject(Vn, new Bn()), async () => {
	await e.wait(le);
	let { listeners: t } = e.get(Vn);
	t.beforeMount.forEach((t) => t(e)), await e.wait(pe);
	let n = e.get(S), r = null, i = null, a = null, o = null, s = Ue(() => {
		if (!o) return;
		let { doc: a } = o;
		if (t.updated.length > 0 && r && !r.eq(a) && t.updated.forEach((t) => {
			t(e, a, r);
		}), t.markdownUpdated.length > 0 && r && !r.eq(a)) {
			let r = n(a);
			t.markdownUpdated.forEach((t) => {
				t(e, r, i);
			}), i = r;
		}
		r = a, o = null;
	}, 200), c = new P({
		key: Hn,
		view: () => ({ destroy: () => {
			s.cancel(), t.destroy.forEach((t) => t(e));
		} }),
		props: { handleDOMEvents: {
			focus: () => (t.focus.forEach((t) => t(e)), !1),
			blur: () => (t.blur.forEach((t) => t(e)), !1)
		} },
		state: {
			init: (e, t) => {
				r = t.doc, i = n(t.doc);
			},
			apply: (n) => {
				let r = n.selection;
				(!a && r || a && !r.eq(a)) && (t.selectionUpdated.forEach((t) => {
					t(e, r, a);
				}), a = r), (n.docChanged || n.storedMarksSet) && n.getMeta("addToHistory") !== !1 && (o = n, s());
			}
		}
	});
	e.update(A, (e) => e.concat(c)), await e.wait(ye), t.mounted.forEach((t) => t(e));
});
Un.meta = {
	package: "@milkdown/plugin-listener",
	displayName: "Listener"
};
// node_modules/.pnpm/@milkdown+plugin-trailing@7.23.0/node_modules/@milkdown/plugin-trailing/lib/index.js
var Wn = z({
	shouldAppend: (e) => !(!e || ["heading", "paragraph"].includes(e.type.name)),
	getNode: (e) => e.schema.nodes.paragraph.create()
}, "trailingConfig");
Wn.meta = {
	package: "@milkdown/plugin-trailing",
	displayName: "Ctx<trailingConfig>"
};
var Gn = V((e) => {
	let t = new L("MILKDOWN_TRAILING"), { shouldAppend: n, getNode: r } = e.get(Wn.key), i = new P({
		key: t,
		state: {
			init: (e, t) => {
				let r = t.tr.doc.lastChild;
				return n(r, t);
			},
			apply: (e, t, r, i) => {
				if (!e.docChanged) return t;
				let a = e.doc.lastChild;
				return n(a, i);
			}
		},
		appendTransaction: (e, t, n) => {
			let { doc: a, tr: o } = n, s = r?.(n), c = i.getState(n), l = a.content.size;
			if (c && s) return o.insert(l, s);
		}
	});
	return i;
});
Gn.meta = {
	package: "@milkdown/plugin-trailing",
	displayName: "Prose<trailing>"
};
var Kn = [Wn, Gn];
// node_modules/.pnpm/@milkdown+plugin-upload@7.23.0/node_modules/@milkdown/plugin-upload/lib/index.js
function qn(e) {
	return new Promise((t) => {
		let n = new FileReader();
		n.addEventListener("load", () => {
			t({
				alt: e.name,
				src: n.result
			});
		}, !1), n.readAsDataURL(e);
	});
}
var Jn = z({
	uploader: async (e, t) => {
		let n = [];
		for (let t = 0; t < e.length; t++) {
			let r = e.item(t);
			r && r.type.includes("image") && n.push(r);
		}
		let { image: r } = t.nodes;
		if (!r) throw ke("image");
		return (await Promise.all(n.map((e) => qn(e)))).map(({ alt: e, src: t }) => r.createAndFill({
			src: t,
			alt: e
		}));
	},
	enableHtmlFileUploader: !1,
	uploadWidgetFactory: (e, t) => {
		let n = document.createElement("span");
		return n.textContent = "Upload in progress...", be.widget(e, n, t);
	}
}, "uploadConfig");
Jn.meta = {
	package: "@milkdown/plugin-upload",
	displayName: "Ctx<uploadConfig>"
};
var Yn = V((e) => {
	let t = new L("MILKDOWN_UPLOAD"), n = (e, n) => {
		let r = t.getState(e);
		if (!r) return -1;
		let i = r.find(void 0, void 0, (e) => e.id === n);
		return i.length ? i[0]?.from ?? -1 : -1;
	}, r = (r, i, a) => {
		if (!a || a.length <= 0) return !1;
		let o = Symbol("upload symbol"), s = e.get(xe), { uploader: c, getInsertPos: l } = e.get(Jn.key), { tr: u } = r.state, d = i instanceof DragEvent ? r.posAtCoords({
			left: i.clientX,
			top: i.clientY
		})?.pos ?? u.selection.from : u.selection.from, f = typeof l == "function" ? l(i, e, d) : d;
		return r.dispatch(u.setMeta(t, { add: {
			id: o,
			pos: f
		} })), c(a, s, e, f).then((e) => {
			let i = n(r.state, o);
			i < 0 || r.dispatch(r.state.tr.replaceWith(i, i, e).setMeta(t, { remove: { id: o } }));
		}).catch((e) => {
			console.error(e);
		}), !0;
	};
	return new P({
		key: t,
		state: {
			init() {
				return O.empty;
			},
			apply(t, n) {
				let r = n.map(t.mapping, t.doc), i = t.getMeta(this);
				if (!i) return r;
				if (i.add) {
					let { uploadWidgetFactory: n } = e.get(Jn.key), a = n(i.add.pos, { id: i.add.id });
					return r.add(t.doc, [a]);
				}
				if (i.remove) {
					let e = r.find(void 0, void 0, (e) => e.id === i.remove.id);
					return r.remove(e);
				}
				return r;
			}
		},
		props: {
			decorations(e) {
				return this.getState(e);
			},
			handlePaste: (t, n) => {
				let { enableHtmlFileUploader: i } = e.get(Jn.key);
				return !(n instanceof ClipboardEvent) || !i && n.clipboardData?.getData("text/html") ? !1 : r(t, n, n.clipboardData?.files);
			},
			handleDrop: (e, t) => t instanceof DragEvent && r(e, t, t.dataTransfer?.files)
		}
	});
});
Yn.meta = {
	package: "@milkdown/plugin-upload",
	displayName: "Prose<upload>"
};
var Xn = [Jn, Yn], Zn = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(Zn || {}), Qn = I([], "FeaturesCtx"), $n = I({}, "CrepeCtx");
function er(e) {
	return e.use("FeaturesCtx");
}
var tr = (e) => {
	throw TypeError(e);
}, nr = (e, t, n) => t.has(e) || tr("Cannot " + n), K = (e, t, n) => (nr(e, t, "read from private field"), n ? n.call(e) : t.get(e)), rr = (e, t, n) => t.has(e) ? tr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), ir = (e, t, n, r) => (nr(e, t, "write to private field"), t.set(e, n), n), q, ar, or, sr = class {
	constructor({ root: t, defaultValue: n = "" } = {}) {
		rr(this, q), rr(this, ar), rr(this, or, !0), this.addFeature = (e, t) => (e(K(this, q), t), this), this.create = () => K(this, q).create(), this.destroy = () => K(this, q).destroy(), this.setReadonly = (e) => (ir(this, or, !e), K(this, q).action((t) => {
			K(this, q).status === Ee.Created && t.get(N).setProps({ editable: () => !e });
		}), this), this.getMarkdown = () => K(this, q).action(Le()), this.on = (e) => K(this, q).status === Ee.Created ? (K(this, q).action((t) => {
			e(t.get(Vn));
		}), this) : (K(this, q).config((t) => {
			e(t.get(Vn));
		}), this), ir(this, ar, (typeof t == "string" ? document.querySelector(t) : t) ?? document.body), ir(this, q, Ce.make().config((e) => {
			e.inject($n, this), e.inject(Qn, []);
		}).config((t) => {
			t.set(ee, K(this, ar)), t.set(he, n), t.set(ve, { editable: () => K(this, or) }), t.update(Ln.key, (e) => ({
				...e,
				size: 4
			})), t.update(Jn.key, (t) => ({
				...t,
				uploader: async (t, n, r) => {
					let i = er(r).get().includes(Zn.ImageBlock), a = i ? n.nodes["image-block"] : n.nodes.image;
					if (!a) return [];
					let o = i ? r.get(e.key).onUpload : void 0, s = [];
					for (let e = 0; e < t.length; e++) {
						let n = t.item(e);
						n && n.type.includes("image") && s.push(n);
					}
					return await Promise.all(s.map(async (e) => {
						let t = o ? await o(e) : URL.createObjectURL(e);
						return a.createAndFill({ src: t });
					}));
				}
			}));
		}).use($e).use(Un).use(Fn).use(zn).use(Kn).use(On).use(Xn).use(o));
	}
	get editor() {
		return K(this, q);
	}
	get readonly() {
		return !K(this, or);
	}
};
q = /* @__PURE__ */ new WeakMap(), ar = /* @__PURE__ */ new WeakMap(), or = /* @__PURE__ */ new WeakMap();
// node_modules/.pnpm/@ocavue+utils@1.9.0/node_modules/@ocavue/utils/dist/index.js
function cr(e) {
	return e.nodeType === 1;
}
function lr(e) {
	return cr(e) && e.namespaceURI === "http://www.w3.org/1999/xhtml";
}
// node_modules/.pnpm/prosemirror-drop-indicator@0.1.4/node_modules/prosemirror-drop-indicator/dist/index.js
function ur(e) {
	let t = [[-1, e.state.doc]], n = [];
	for (; t.length > 0;) {
		let [r, i] = t.pop();
		if (r >= 0) {
			let t = e.nodeDOM(r);
			if (t && lr(t)) {
				let { top: e, bottom: a, left: o, right: s } = t.getBoundingClientRect();
				n.push([r, [
					o,
					e,
					s,
					e
				]], [r + i.nodeSize, [
					o,
					a,
					s,
					a
				]]);
			}
		}
		if (i.isBlock && !i.isTextblock) {
			let e = r + 1;
			for (let n of i.children) t.push([e, n]), e += n.nodeSize;
		}
	}
	return n;
}
function dr(e, t) {
	let n = [], r, i, a = () => {
		let t = e.dom.getBoundingClientRect(), a = e.state.doc;
		return n && r && i && t.width === i.width && t.height === i.height && t.x === i.x && t.y === i.y && r.eq(a) || (i = t, r = a, n = ur(e)), n;
	}, o = (n, r) => {
		if (!e.editable || e.isDestroyed) return;
		let i = (e, t) => {
			let [r, i] = e, [a, o] = t;
			return mr(n, i) - mr(n, o) || r - a;
		}, o = a();
		o.sort(i), o = o.slice(0, 8);
		let s = o.find((n) => t?.({
			view: e,
			pos: n[0],
			event: r
		}) !== !1);
		if (!(s && hr(e, s[0]))) return s;
	}, s, c;
	return (e, t) => (s && fr(s, e) || (s = e, c = o(e, t)), c);
}
function fr(e, t) {
	return e[0] === t[0] && e[1] === t[1];
}
function pr(e, t) {
	return Math.abs(e[0] - t[0]) + Math.abs(e[1] - t[1]);
}
function mr(e, t) {
	return Math.min(pr(e, [t[0], t[1]]), pr(e, [t[2], t[3]]));
}
function hr(e, t) {
	let n = e.dragging;
	if (!n) return;
	let { move: r } = n;
	if (!r) return;
	let i = e.state.selection;
	if (!(i instanceof de)) return;
	let { from: a, to: o } = i;
	return a <= t && t <= o;
}
function gr(e) {
	let t;
	return new P({
		key: new L("prosemirror-drop-indicator"),
		view: (n) => (t = dr(n, e.onDrag), vr(n, t, e)),
		props: { handleDrop(e, n, r, i) {
			if (!t) return !1;
			let a = t([n.clientX, n.clientY], n);
			if (!a) return !1;
			n.preventDefault();
			let o = a[0], s = e.state.tr;
			if (i) {
				let { node: t } = e.dragging || {};
				t ? t.replace(s) : s.deleteSelection();
			}
			let c = s.mapping.map(o), l = r.openStart == 0 && r.openEnd == 0 && r.content.childCount == 1, u = s.doc;
			if (l ? s.replaceRangeWith(c, c, r.content.firstChild) : s.replaceRange(c, c, r), s.doc.eq(u)) return !0;
			let d = s.doc.resolve(c);
			if (l && de.isSelectable(r.content.firstChild) && d.nodeAfter && d.nodeAfter.sameMarkup(r.content.firstChild)) s.setSelection(new de(d));
			else {
				let t = s.mapping.map(o);
				s.mapping.maps[s.mapping.maps.length - 1].forEach((e, n, r, i) => t = i), s.setSelection(_r(e, d, s.doc.resolve(t)));
			}
			return e.focus(), e.dispatch(s.setMeta("uiEvent", "drop")), !0;
		} }
	});
}
function _r(e, t, n, r) {
	return e.someProp("createSelectionBetween", (r) => r(e, t, n)) || R.between(t, n, r);
}
function vr(e, t, n) {
	let r = e.dom, i, a, o, s = !1, c = () => {
		i && clearTimeout(i), s = !1, i = setTimeout(() => {
			s || n.onHide?.();
		}, 30);
	}, l = (r) => {
		s = !0;
		let { clientX: i, clientY: l } = r;
		if (a === i && o === l) return;
		a = i, o = l;
		let u = t([i, l], r);
		if (u) {
			let [t, [r, i, a, o]] = u, s = {
				p1: {
					x: r,
					y: i
				},
				p2: {
					x: a,
					y: o
				}
			};
			n.onShow?.({
				view: e,
				pos: t,
				line: s
			});
		} else {
			c();
			return;
		}
	};
	return r.addEventListener("dragover", l), r.addEventListener("dragend", c), r.addEventListener("drop", c), r.addEventListener("dragleave", c), { destroy: () => {
		r.removeEventListener("dragover", l), r.removeEventListener("dragend", c), r.removeEventListener("drop", c), r.removeEventListener("dragleave", c);
	} };
}
// node_modules/.pnpm/prosemirror-gapcursor@1.4.1/node_modules/prosemirror-gapcursor/dist/index.js
var J = class e extends me {
	constructor(e) {
		super(e, e);
	}
	map(t, n) {
		let r = t.resolve(n.map(this.head));
		return e.valid(r) ? new e(r) : me.near(r);
	}
	content() {
		return te.empty;
	}
	eq(t) {
		return t instanceof e && t.head == this.head;
	}
	toJSON() {
		return {
			type: "gapcursor",
			pos: this.head
		};
	}
	static fromJSON(t, n) {
		if (typeof n.pos != "number") throw RangeError("Invalid input for GapCursor.fromJSON");
		return new e(t.resolve(n.pos));
	}
	getBookmark() {
		return new yr(this.anchor);
	}
	static valid(e) {
		let t = e.parent;
		if (t.inlineContent || !xr(e) || !Sr(e)) return !1;
		let n = t.type.spec.allowGapCursor;
		if (n != null) return n;
		let r = t.contentMatchAt(e.index()).defaultType;
		return r && r.isTextblock;
	}
	static findGapCursorFrom(t, n, r = !1) {
		e: for (;;) {
			if (!r && e.valid(t)) return t;
			let i = t.pos, a = null;
			for (let r = t.depth;; r--) {
				let o = t.node(r);
				if (n > 0 ? t.indexAfter(r) < o.childCount : t.index(r) > 0) {
					a = o.child(n > 0 ? t.indexAfter(r) : t.index(r) - 1);
					break;
				}
				if (r == 0) return null;
				i += n;
				let s = t.doc.resolve(i);
				if (e.valid(s)) return s;
			}
			for (;;) {
				let o = n > 0 ? a.firstChild : a.lastChild;
				if (!o) {
					if (a.isAtom && !a.isText && !de.isSelectable(a)) {
						t = t.doc.resolve(i + a.nodeSize * n), r = !1;
						continue e;
					}
					break;
				}
				a = o, i += n;
				let s = t.doc.resolve(i);
				if (e.valid(s)) return s;
			}
			return null;
		}
	}
};
J.prototype.visible = !1, J.findFrom = J.findGapCursorFrom, me.jsonID("gapcursor", J);
var yr = class e {
	constructor(e) {
		this.pos = e;
	}
	map(t) {
		return new e(t.map(this.pos));
	}
	resolve(e) {
		let t = e.resolve(this.pos);
		return J.valid(t) ? new J(t) : me.near(t);
	}
};
function br(e) {
	return e.isAtom || e.spec.isolating || e.spec.createGapCursor;
}
function xr(e) {
	for (let t = e.depth; t >= 0; t--) {
		let n = e.index(t), r = e.node(t);
		if (n == 0) {
			if (r.type.spec.isolating) return !0;
		} else for (let e = r.child(n - 1);; e = e.lastChild) {
			if (e.childCount == 0 && !e.inlineContent || br(e.type)) return !0;
			if (e.inlineContent) return !1;
		}
	}
	return !0;
}
function Sr(e) {
	for (let t = e.depth; t >= 0; t--) {
		let n = e.indexAfter(t), r = e.node(t);
		if (n == r.childCount) {
			if (r.type.spec.isolating) return !0;
		} else for (let e = r.child(n);; e = e.firstChild) {
			if (e.childCount == 0 && !e.inlineContent || br(e.type)) return !0;
			if (e.inlineContent) return !1;
		}
	}
	return !0;
}
function Cr() {
	return new P({ props: {
		decorations: Or,
		createSelectionBetween(e, t, n) {
			return t.pos == n.pos && J.valid(n) ? new J(n) : null;
		},
		handleClick: Er,
		handleKeyDown: wr,
		handleDOMEvents: { beforeinput: Dr }
	} });
}
var wr = ne({
	ArrowLeft: Tr("horiz", -1),
	ArrowRight: Tr("horiz", 1),
	ArrowUp: Tr("vert", -1),
	ArrowDown: Tr("vert", 1)
});
function Tr(e, t) {
	let n = e == "vert" ? t > 0 ? "down" : "up" : t > 0 ? "right" : "left";
	return function(e, r, i) {
		let a = e.selection, o = t > 0 ? a.$to : a.$from, s = a.empty;
		if (a instanceof R) {
			if (!i.endOfTextblock(n) || o.depth == 0) return !1;
			s = !1, o = e.doc.resolve(t > 0 ? o.after() : o.before());
		}
		let c = J.findGapCursorFrom(o, t, s);
		return c ? (r && r(e.tr.setSelection(new J(c))), !0) : !1;
	};
}
function Er(e, t, n) {
	if (!e || !e.editable) return !1;
	let r = e.state.doc.resolve(t);
	if (!J.valid(r)) return !1;
	let i = e.posAtCoords({
		left: n.clientX,
		top: n.clientY
	});
	return i && i.inside > -1 && de.isSelectable(e.state.doc.nodeAt(i.inside)) ? !1 : (e.dispatch(e.state.tr.setSelection(new J(r))), !0);
}
function Dr(e, t) {
	if (t.inputType != "insertCompositionText" || !(e.state.selection instanceof J)) return !1;
	let { $from: n } = e.state.selection, r = n.parent.contentMatchAt(n.index()).findWrapping(e.state.schema.nodes.text);
	if (!r) return !1;
	let i = k.empty;
	for (let e = r.length - 1; e >= 0; e--) i = k.from(r[e].createAndFill(null, i));
	let a = e.state.tr.replace(n.pos, n.pos, new te(i, 0, 0));
	return a.setSelection(R.near(a.doc.resolve(n.pos + 1))), e.dispatch(a), !1;
}
function Or(e) {
	if (!(e.selection instanceof J)) return null;
	let t = document.createElement("div");
	return t.className = "ProseMirror-gapcursor", O.create(e.doc, [be.widget(e.selection.head, t, { key: "gapcursor" })]);
}
// node_modules/.pnpm/@milkdown+plugin-cursor@7.23.0/node_modules/@milkdown/plugin-cursor/lib/index.js
function kr(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/plugin-cursor",
		...t
	} }), e;
}
var Ar = z(null, "dropIndicatorState");
kr(Ar, { displayName: "Ctx<dropIndicatorState>" });
var jr = z({
	width: 2,
	color: !1,
	class: "milkdown-drop-indicator"
}, "dropIndicatorConfig");
kr(jr, { displayName: "Ctx<dropIndicatorConfig>" });
var Mr = new L("MILKDOWN_DROP_INDICATOR_DOM"), Nr = V((e) => new P({
	key: Mr,
	view: (t) => {
		let n = e.get(jr.key), r = document.createElement("div");
		Object.assign(r.style, {
			position: "fixed",
			pointerEvents: "none",
			display: "none",
			backgroundColor: n.color,
			top: "0",
			left: "0"
		}), r.classList.add(n.class), r.classList.add("milkdown-drop-indicator"), t.dom.parentNode?.appendChild(r);
		let i = e.use(Ar.key), a = (e) => {
			Pr(r, e, n);
		};
		return i.on(a), { destroy: () => {
			i.off(a), r.remove();
		} };
	}
}));
kr(Nr, { displayName: "Prose<dropIndicatorDOM>" });
function Pr(e, t, n) {
	if (!t) {
		Object.assign(e.style, { display: "none" });
		return;
	}
	let { line: r } = t, { width: i } = n, { p1: { x: a, y: o }, p2: { x: s, y: c } } = r, l = o === c, u, d, f = o, p = a;
	l ? (u = s - a, d = i, f -= i / 2) : (u = i, d = c - o, p -= i / 2), f = Math.round(f), p = Math.round(p), Object.assign(e.style, {
		display: "block",
		width: `${u}px`,
		height: `${d}px`,
		transform: `translate(${p}px, ${f}px)`
	});
}
var Fr = V((e) => gr({
	onShow: (t) => {
		e.set(Ar.key, t);
	},
	onHide: () => {
		e.set(Ar.key, null);
	},
	onDrag: () => !0
}));
kr(Fr, { displayName: "Prose<dropIndicator>" });
var Ir = V(() => Cr());
kr(Ir, { displayName: "Prose<gapCursor>" });
var Lr = [
	Ir,
	jr,
	Ar,
	Nr,
	Fr
].flat();
// node_modules/.pnpm/prosemirror-virtual-cursor@0.4.2_prosemirror-model@1.25.12_prosemirror-state@1.4.4_prosemirror-view@1.42.8/node_modules/prosemirror-virtual-cursor/dist/index.js
function Rr(e) {
	let t = e?.skipWarning ?? !1, n = typeof document > "u" ? null : document.createElement("div");
	return new P({
		key: zr,
		view: (e) => {
			t !== !0 && Gr(e.state.schema, t || []);
			let r = e.dom.ownerDocument;
			n ||= document.createElement("div");
			let i = n, a = () => {
				Ur(e, i);
			}, o;
			return window.ResizeObserver && (o = new window.ResizeObserver(() => a()), o.observe(e.dom)), r.addEventListener("selectionchange", a), {
				update: () => {
					a();
				},
				destroy: () => {
					r.removeEventListener("selectionchange", a), o && o.unobserve(e.dom);
				}
			};
		},
		props: {
			handleKeyDown: (e, t) => {
				let { selection: n } = e.state;
				if (t.altKey || t.ctrlKey || t.metaKey || t.shiftKey || t.isComposing || !["ArrowLeft", "ArrowRight"].includes(t.key) || !Hr(n) || !n.empty) return !1;
				let r = n.$head, [i, a] = Vr(r), o = e.state.storedMarks || r.marks();
				if (i && a && !w.sameSet(i, a)) {
					if (t.key === "ArrowLeft" && !w.sameSet(i, o)) return e.dispatch(e.state.tr.setStoredMarks(i)), !0;
					if (t.key === "ArrowRight" && !w.sameSet(a, o)) return e.dispatch(e.state.tr.setStoredMarks(a)), !0;
				}
				return t.key === "ArrowLeft" && r.textOffset === 1 ? (e.dispatch(e.state.tr.setSelection(R.create(e.state.doc, r.pos - 1)).setStoredMarks(r.marks())), !0) : t.key === "ArrowRight" && r.textOffset + 1 === r.parent.maybeChild(r.index())?.nodeSize && (e.dispatch(e.state.tr.setSelection(R.create(e.state.doc, r.pos + 1)).setStoredMarks(r.marks())), !0);
			},
			decorations: (e) => {
				if (n && Hr(e.selection) && e.selection.empty) return O.create(e.doc, [be.widget(0, n, { key: "prosemirror-virtual-cursor" })]);
			},
			attributes: { class: "virtual-cursor-enabled" }
		}
	});
}
var zr = new L("prosemirror-virtual-cursor");
function Br(e, t) {
	let n = window.getSelection();
	if (!n || !n.rangeCount) return null;
	let r = (n?.getRangeAt(0))?.cloneRange();
	if (!r) return null;
	r.collapse(t);
	let i = r.getClientRects(), a = i?.length ? i[i.length - 1] : null;
	return a?.height ? a : e.coordsAtPos(e.state.selection.head);
}
function Vr(e) {
	let t = e.index(), n = e.parent.maybeChild(t), r = e.textOffset ? n : null;
	return !r && t > 0 && (r = e.parent.maybeChild(t - 1)), [r?.marks, n?.marks];
}
function Hr(e) {
	return e && typeof e == "object" && "$cursor" in e;
}
function Ur(e, t) {
	if (!e || !e.dom || e.isDestroyed || !t) return;
	let { state: n, dom: r } = e, { selection: i } = n;
	if (!Hr(i)) return;
	let a = Br(e, i.$head === i.$from);
	if (!a) return t;
	let o = r.getBoundingClientRect(), s = "prosemirror-virtual-cursor", c = n.selection.$head, [l, u] = Vr(c), d = n.storedMarks || c.marks();
	i.$cursor && l && u && d && !w.sameSet(l, u) && (w.sameSet(l, d) ? s += " prosemirror-virtual-cursor-left" : w.sameSet(u, d) && (s += " prosemirror-virtual-cursor-right")), t.className = s, Wr(t, "prosemirror-virtual-cursor-animation"), t.style.height = `${a.bottom - a.top}px`, t.style.left = `${a.left - o.left}px`, t.style.top = `${a.top - o.top}px`;
}
function Wr(e, t) {
	e.classList.remove(t), e.offsetWidth, e.classList.add(t);
}
function Gr(e, t) {
	for (let [n, r] of Object.entries(e.marks)) r.spec.inclusive === !1 && !t.includes(n) && console.warn(`[prosemirror-virtual-cursor] Virtual cursor does not work well with marks that have inclusive set to false. Please consider removing the inclusive option from the "${n}" mark or adding it to the "skipWarning" option.`);
}
I([], "FeaturesCtx"), I({}, "CrepeCtx");
function Kr(e) {
	return e.use("FeaturesCtx");
}
function qr(e) {
	return (t) => {
		Kr(t).update((t) => t.includes(e) ? t : [...t, e]);
	};
}
var Jr = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(Jr || {}), Yr = (e, t) => {
	if (e.config(qr(Jr.Cursor)).config((e) => {
		e.update(jr.key, () => ({
			class: "crepe-drop-cursor",
			width: t?.width ?? 4,
			color: t?.color ?? !1
		}));
	}).use(Lr), t?.virtual === !1) return;
	let n = Rr({ skipWarning: ["inlineCode"] });
	e.use(V(() => n));
};
I([], "FeaturesCtx"), I({}, "CrepeCtx");
function Xr(e) {
	return e.use("FeaturesCtx");
}
function Zr(e) {
	return (t) => {
		Xr(t).update((t) => t.includes(e) ? t : [...t, e]);
	};
}
var Qr = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n    fill=\"none\"\n  >\n    <g clip-path=\"url(#clip0_1013_1606)\">\n      <path\n        d=\"M9.00012 16.1998L5.50012 12.6998C5.11012 12.3098 4.49012 12.3098 4.10012 12.6998C3.71012 13.0898 3.71012 13.7098 4.10012 14.0998L8.29012 18.2898C8.68012 18.6798 9.31012 18.6798 9.70012 18.2898L20.3001 7.69982C20.6901 7.30982 20.6901 6.68982 20.3001 6.29982C19.9101 5.90982 19.2901 5.90982 18.9001 6.29982L9.00012 16.1998Z\"\n        fill=\"#817567\"\n      />\n    </g>\n    <defs>\n      <clipPath id=\"clip0_1013_1606\">\n        <rect width=\"24\" height=\"24\" />\n      </clipPath>\n    </defs>\n  </svg>\n", $r = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    height=\"24px\"\n    viewBox=\"0 -960 960 960\"\n    width=\"24px\"\n    fill=\"none\"\n  >\n    <path\n      d=\"M360-240q-33 0-56.5-23.5T280-320v-480q0-33 23.5-56.5T360-880h360q33 0 56.5 23.5T800-800v480q0 33-23.5 56.5T720-240H360Zm0-80h360v-480H360v480ZM200-80q-33 0-56.5-23.5T120-160v-560h80v560h440v80H200Zm160-240v-480 480Z\"\n    />\n  </svg>\n", ei = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <g clip-path=\"url(#clip0_1013_1585)\">\n      <path\n        d=\"M14.06 9.02L14.98 9.94L5.92 19H5V18.08L14.06 9.02ZM17.66 3C17.41 3 17.15 3.1 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C18.17 3.09 17.92 3 17.66 3ZM14.06 6.19L3 17.25V21H6.75L17.81 9.94L14.06 6.19Z\"\n      />\n    </g>\n    <defs>\n      <clipPath id=\"clip0_1013_1585\">\n        <rect width=\"24\" height=\"24\" />\n      </clipPath>\n    </defs>\n  </svg>\n", ti = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M7.30775 20.4997C6.81058 20.4997 6.385 20.3227 6.031 19.9687C5.677 19.6147 5.5 19.1892 5.5 18.692V5.99973H5.25C5.0375 5.99973 4.85942 5.92782 4.71575 5.78398C4.57192 5.64015 4.5 5.46198 4.5 5.24948C4.5 5.03682 4.57192 4.85873 4.71575 4.71523C4.85942 4.57157 5.0375 4.49973 5.25 4.49973H9C9 4.2549 9.08625 4.04624 9.25875 3.87374C9.43108 3.7014 9.63967 3.61523 9.8845 3.61523H14.1155C14.3603 3.61523 14.5689 3.7014 14.7413 3.87374C14.9138 4.04624 15 4.2549 15 4.49973H18.75C18.9625 4.49973 19.1406 4.57165 19.2843 4.71548C19.4281 4.85932 19.5 5.03748 19.5 5.24998C19.5 5.46265 19.4281 5.64073 19.2843 5.78423C19.1406 5.9279 18.9625 5.99973 18.75 5.99973H18.5V18.692C18.5 19.1892 18.323 19.6147 17.969 19.9687C17.615 20.3227 17.1894 20.4997 16.6923 20.4997H7.30775ZM17 5.99973H7V18.692C7 18.7818 7.02883 18.8556 7.0865 18.9132C7.14417 18.9709 7.21792 18.9997 7.30775 18.9997H16.6923C16.7821 18.9997 16.8558 18.9709 16.9135 18.9132C16.9712 18.8556 17 18.7818 17 18.692V5.99973ZM10.1543 16.9997C10.3668 16.9997 10.5448 16.9279 10.6885 16.7842C10.832 16.6404 10.9037 16.4622 10.9037 16.2497V8.74973C10.9037 8.53723 10.8318 8.35907 10.688 8.21523C10.5443 8.07157 10.3662 7.99973 10.1535 7.99973C9.941 7.99973 9.76292 8.07157 9.61925 8.21523C9.47575 8.35907 9.404 8.53723 9.404 8.74973V16.2497C9.404 16.4622 9.47583 16.6404 9.6195 16.7842C9.76333 16.9279 9.94158 16.9997 10.1543 16.9997ZM13.8465 16.9997C14.059 16.9997 14.2371 16.9279 14.3807 16.7842C14.5243 16.6404 14.596 16.4622 14.596 16.2497V8.74973C14.596 8.53723 14.5242 8.35907 14.3805 8.21523C14.2367 8.07157 14.0584 7.99973 13.8458 7.99973C13.6333 7.99973 13.4552 8.07157 13.3115 8.21523C13.168 8.35907 13.0962 8.53723 13.0962 8.74973V16.2497C13.0962 16.4622 13.1682 16.6404 13.312 16.7842C13.4557 16.9279 13.6338 16.9997 13.8465 16.9997Z\"\n    />\n  </svg>\n", ni = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(ni || {}), ri = (e, t) => {
	e.config(Zr(ni.LinkTooltip)).config(_).config((e) => {
		e.update(f.key, (e) => ({
			...e,
			linkIcon: t?.linkIcon ?? $r,
			editButton: t?.editButton ?? ei,
			removeButton: t?.removeButton ?? ti,
			confirmButton: t?.confirmButton ?? Qr,
			inputPlaceholder: t?.inputPlaceholder ?? "Paste link...",
			onCopyLink: t?.onCopyLink ?? (() => {})
		}));
	}).use(h);
};
I([], "FeaturesCtx"), I({}, "CrepeCtx");
function ii(e) {
	return e.get("CrepeCtx");
}
function ai(e) {
	return e.use("FeaturesCtx");
}
function oi(e) {
	return (t) => {
		ai(t).update((t) => t.includes(e) ? t : [...t, e]);
	};
}
function si(e) {
	return e.$from.parent.type.name === "code_block";
}
function ci(e) {
	return e.$from.node(e.$from.depth - 1)?.type?.name === "list_item";
}
var li = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(li || {});
function ui(e) {
	return e.childCount <= 1 && !e.firstChild?.content.size;
}
function di(e, t) {
	let { selection: n } = e;
	if (!n.empty) return null;
	let r = n.$anchor, i = r.parent;
	if (i.content.size > 0 || je((e) => e.type.name === "table")(r)) return null;
	let a = r.before();
	return be.node(a, a + i.nodeSize, {
		class: "crepe-placeholder",
		"data-placeholder": t
	});
}
var fi = z({
	text: "Please enter...",
	mode: "block"
}, "placeholderConfigCtx"), pi = V((e) => new P({
	key: new L("CREPE_PLACEHOLDER"),
	props: { decorations: (t) => {
		if (ii(e).readonly) return null;
		let n = e.get(fi.key);
		if (n.mode === "doc" && !ui(t.doc) || si(t.selection) || ci(t.selection)) return null;
		let r = di(t, n.text ?? "Please enter...");
		return r ? O.create(t.doc, [r]) : null;
	} }
})), mi = (e, t) => {
	e.config(oi(li.Placeholder)).config((e) => {
		t && e.update(fi.key, (e) => ({
			...e,
			...t
		}));
	}).use(pi).use(fi);
}, hi = Object.defineProperty, gi = Object.getOwnPropertySymbols, _i = Object.prototype.hasOwnProperty, vi = Object.prototype.propertyIsEnumerable, yi = (e, t, n) => t in e ? hi(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, bi = (e, t) => {
	for (var n in t ||= {}) _i.call(t, n) && yi(e, n, t[n]);
	if (gi) for (var n of gi(t)) vi.call(t, n) && yi(e, n, t[n]);
	return e;
};
function xi(e, t) {
	return Object.assign(e, { meta: bi({ package: "@milkdown/components" }, t) }), e;
}
var Si = Object.defineProperty, Ci = Object.getOwnPropertySymbols, wi = Object.prototype.hasOwnProperty, Ti = Object.prototype.propertyIsEnumerable, Ei = (e, t, n) => t in e ? Si(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Di = z(((e, t) => {
	for (var n in t ||= {}) wi.call(t, n) && Ei(e, n, t[n]);
	if (Ci) for (var n of Ci(t)) Ti.call(t, n) && Ei(e, n, t[n]);
	return e;
})({}, { renderButton: (e) => {
	switch (e) {
		case "add_row":
		case "add_col": return "+";
		case "delete_row":
		case "delete_col": return "-";
		case "align_col_left": return "left";
		case "align_col_center": return "center";
		case "align_col_right": return "right";
		case "col_drag_handle":
		case "row_drag_handle": return "=";
	}
} }), "tableBlockConfigCtx");
xi(Di, {
	displayName: "Config<table-block>",
	group: "TableBlock"
});
function Oi({ icon: e, class: t, onClick: n }) {
	return /* @__PURE__ */ U("span", {
		class: xt("milkdown-icon", t),
		onPointerdown: n,
		innerHTML: e ? Et.sanitize(e.trim()) : void 0
	});
}
Oi.props = {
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
function ki(e) {
	let { dragPreviewRef: t, tableWrapperRef: n, contentWrapperRef: r, yLineHandleRef: i, xLineHandleRef: a, colHandleRef: o, rowHandleRef: s } = e, c = t.value;
	if (!c) return;
	let l = n.value;
	if (!l) return;
	let u = r.value;
	if (!u) return;
	let d = u.querySelector("tbody");
	if (!d) return;
	let f = c.querySelector("tbody");
	if (!f) return;
	let p = i.value;
	if (!p) return;
	let m = a.value;
	if (!m) return;
	let h = o.value;
	if (!h) return;
	let g = s.value;
	if (g) return {
		preview: c,
		wrapper: l,
		content: u,
		contentRoot: d,
		previewRoot: f,
		yHandle: p,
		xHandle: m,
		colHandle: h,
		rowHandle: g
	};
}
function Ai(e) {
	for (; e.firstChild;) e.removeChild(e.firstChild);
}
function ji(e, t, n, r, i) {
	let { width: a, height: o } = r.querySelector("tbody").getBoundingClientRect();
	if (e === "y") {
		let e = r.querySelectorAll("tr")[i];
		if (!e) return;
		n.appendChild(e.cloneNode(!0));
		let o = e.getBoundingClientRect().height;
		Object.assign(t.style, {
			width: `${a}px`,
			height: `${o}px`
		}), t.dataset.show = "true";
	} else if (e === "x") {
		let e = r.querySelectorAll("tr"), a;
		Array.from(e).forEach((e) => {
			let t = e.children[i];
			if (!t) return;
			a === void 0 && (a = t.getBoundingClientRect().width);
			let r = t.parentElement.cloneNode(!1), o = t.cloneNode(!0);
			r.appendChild(o), n.appendChild(r);
		}), Object.assign(t.style, {
			width: `${a}px`,
			height: `${o}px`
		}), t.dataset.show = "true";
	}
}
function Mi(e, t) {
	return (n) => {
		Fi(e, n, t, (t) => {
			Pi("y", n, t, e);
			let { preview: r, content: i, previewRoot: a } = t;
			Ai(a);
			let { hoverIndex: o } = e, [s] = o.value;
			ji("y", r, a, i, s);
		});
	};
}
function Ni(e, t) {
	return (n) => {
		Fi(e, n, t, (t) => {
			Pi("x", n, t, e);
			let { preview: r, content: i, previewRoot: a } = t, { hoverIndex: o } = e, [s, c] = o.value;
			Ai(a), ji("x", r, a, i, c);
		});
	};
}
function Pi(e, t, n, r) {
	let { xHandle: i, yHandle: a, colHandle: o, rowHandle: s, preview: c } = n;
	i.dataset.displayType = e === "y" ? "indicator" : "none", a.dataset.displayType = e === "x" ? "indicator" : "none", e === "y" ? (o.dataset.show = "false", Ii(s)) : (s.dataset.show = "false", Ii(o));
	let { hoverIndex: l, dragInfo: u } = r, [d, f] = l.value;
	u.value = {
		startCoords: [t.clientX, t.clientY],
		startIndex: e === "y" ? d : f,
		endIndex: e === "y" ? d : f,
		type: e === "y" ? "row" : "col"
	}, c.dataset.direction = e === "y" ? "vertical" : "horizontal";
}
function Fi(e, t, n, r) {
	if (!n?.get(N)?.editable) return;
	t.stopPropagation(), t.dataTransfer && (t.dataTransfer.effectAllowed = "move");
	let i = ki(e);
	i && requestAnimationFrame(() => {
		r(i);
	});
}
function Ii(e) {
	var t;
	(t = e.querySelector(".button-group")) == null || t.setAttribute("data-show", "false");
}
function Li(e, t) {
	for (let n = 0; n < e.childCount; n++) if (e.child(n) === t) return n;
	return -1;
}
function Ri(e, t) {
	if (t) try {
		let n = t.posAtCoords({
			left: e.clientX,
			top: e.clientY
		});
		if (!n) return;
		let r = n?.inside;
		if (r == null || r < 0) return;
		let i = t.state.doc.resolve(r), a = t.state.doc.nodeAt(r);
		if (!a) return;
		let o = ["table_cell", "table_header"], s = ["table_row", "table_header_row"], c = o.includes(a.type.name) ? a : je((e) => o.includes(e.type.name))(i)?.node, l = je((e) => s.includes(e.type.name))(i)?.node, u = je((e) => e.type.name === "table")(i)?.node;
		if (!c || !l || !u) return;
		let d = Li(l, c);
		return [Li(u, l), d];
	} catch {
		return;
	}
}
function zi(e, [t, n]) {
	let r = e.value;
	if (!r) return;
	let i = r.querySelectorAll("tr"), a = i[t];
	if (!a) return;
	let o = i[0];
	if (!o) return;
	let s = o.children[n];
	if (!s) return;
	let c = a.children[n];
	if (c) return {
		row: a,
		col: c,
		headerCol: s
	};
}
function Bi(e, t, n) {
	if (!n || !t) return;
	let { selection: r } = t.state;
	if (!(r instanceof pt)) return;
	let { $from: i } = r, a = ft(i);
	if (a && a.node === n) {
		if (r.isColSelection()) {
			let { $head: t } = r;
			Vi({
				refs: e,
				index: [0, t.index(t.depth - 1)],
				before: (e) => {
					var t;
					(t = e.querySelector(".button-group")) == null || t.setAttribute("data-show", "true");
				}
			});
		} else if (r.isRowSelection()) {
			let { $head: t } = r, n = je((e) => e.type.name === "table_row" || e.type.name === "table_header_row")(t);
			if (!n) return;
			let i = Li(a.node, n.node);
			Hi({
				refs: e,
				index: [i, 0],
				before: (e) => {
					var t;
					i > 0 && ((t = e.querySelector(".button-group")) == null || t.setAttribute("data-show", "true"));
				}
			});
		}
	}
}
function Vi({ refs: e, index: t, before: n, after: r }) {
	let { contentWrapperRef: i, colHandleRef: a, hoverIndex: o } = e, s = a.value;
	if (!s) return;
	o.value = t;
	let c = zi(i, t);
	if (!c) return;
	let { headerCol: l } = c;
	s.dataset.show = "true", n && n(s), bt(l, s, { placement: "top" }).then(({ x: e, y: t }) => {
		Object.assign(s.style, {
			left: `${e}px`,
			top: `${t}px`
		}), r && r(s);
	}).catch(console.error);
}
function Hi({ refs: e, index: t, before: n, after: r }) {
	let { contentWrapperRef: i, rowHandleRef: a, hoverIndex: o } = e, s = a.value;
	if (!s) return;
	o.value = t;
	let c = zi(i, t);
	if (!c) return;
	let { row: l } = c;
	s.dataset.show = "true", n && n(s), bt(l, s, { placement: "left" }).then(({ x: e, y: t }) => {
		Object.assign(s.style, {
			left: `${e}px`,
			top: `${t}px`
		}), r && r(s);
	}).catch(console.error);
}
function Ui(e, t, n) {
	let r = n === "x" ? "left" : "top", i = n === "x" ? "right" : "bottom", a = e.length - 1, o = e.findIndex((e, n) => {
		let o = e.getBoundingClientRect(), s = o[r], c = o[i];
		return s <= t && t <= c || n === a && t > c || n === 0 && t < s;
	}), s = e[o];
	return s ? [s, o] : void 0;
}
function Wi(e, t) {
	let n = e.querySelector("tr");
	if (n) return Ui(Array.from(n.children), t, "x");
}
function Gi(e, t) {
	return Ui(Array.from(e.querySelectorAll("tr")), t, "y");
}
function Ki(e) {
	return We((t) => {
		let n = ki(e);
		if (!n) return;
		let { preview: r, content: i, contentRoot: a, xHandle: o, yHandle: s } = n, { dragInfo: c, hoverIndex: l } = e;
		if (r.dataset.show === "false") return;
		let u = zi(e.contentWrapperRef, l.value);
		if (!u || !a.querySelector("tr")) return;
		let d = c.value;
		if (!d || !a.offsetParent) return;
		let f = a.offsetParent.offsetTop, p = a.offsetParent.offsetLeft;
		if (d.type === "col") {
			let e = u.col.getBoundingClientRect().width, { left: n, width: o } = a.getBoundingClientRect(), c = p - n, l = t.clientX + c - e / 2, [m] = d.startCoords, h = m < t.clientX ? "right" : "left";
			r.style.top = `${f}px`;
			let g = l < n + c - 20 ? n + c - 20 : l > n + o + c - e + 20 ? n + o + c - e + 20 : l;
			r.style.left = `${g}px`;
			let _ = Wi(a, t.clientX);
			if (_) {
				let [e, t] = _, n = s.getBoundingClientRect().width, r = i.getBoundingClientRect();
				d.endIndex = t, bt(e, s, {
					placement: h === "left" ? "left" : "right",
					middleware: [_t(h === "left" ? -1 * n : 0)]
				}).then(({ x: e }) => {
					s.dataset.show = "true", Object.assign(s.style, {
						height: `${r.height}px`,
						left: `${e}px`,
						top: `${f}px`
					});
				}).catch(console.error);
			}
		} else if (d.type === "row") {
			let e = u.row.getBoundingClientRect().height, { top: n, height: s } = a.getBoundingClientRect(), c = f - n, l = t.clientY + c - e / 2, [m, h] = d.startCoords, g = h < t.clientY ? "down" : "up", _ = l < n + c - 20 ? n + c - 20 : l > n + s + c - e + 20 ? n + s + c - e + 20 : l;
			r.style.top = `${_}px`, r.style.left = `${p}px`;
			let v = Gi(a, t.clientY);
			if (v) {
				let [e, t] = v, n = o.getBoundingClientRect().height, r = i.getBoundingClientRect();
				d.endIndex = t, bt(e, o, {
					placement: g === "up" ? "top" : "bottom",
					middleware: [_t(g === "up" ? -1 * n : 0)]
				}).then(({ y: e }) => {
					o.dataset.show = "true", Object.assign(o.style, {
						width: `${r.width}px`,
						top: `${e}px`
					});
				}).catch(console.error);
			}
		}
	}, 20);
}
function qi(e, t, n) {
	let { dragPreviewRef: r, yLineHandleRef: i, xLineHandleRef: a, dragInfo: o } = e, s = Mi(e, t), u = Ni(e, t), f = () => {
		let e = r.value;
		if (!e || e.dataset.show === "false") return;
		let t = e?.querySelector("tbody");
		for (; t?.firstChild;) t?.removeChild(t.firstChild);
		e && (e.dataset.show = "false");
	}, p = () => {
		let s = r.value;
		if (!s) return;
		let u = i.value;
		if (!u) return;
		let f = a.value;
		if (!f) return;
		let p = o.value;
		if (!p || !t || s.dataset.show === "false" || !e.colHandleRef.value || !e.rowHandleRef.value || (u.dataset.show = "false", f.dataset.show = "false", p.startIndex === p.endIndex)) return;
		let h = t.get(M), g = {
			from: p.startIndex,
			to: p.endIndex,
			pos: (n?.() ?? 0) + 1
		};
		p.type === "col" ? (h.call(l.key, {
			pos: g.pos,
			index: p.startIndex
		}), h.call(m.key, g), Vi({
			refs: e,
			index: [0, p.endIndex]
		})) : (h.call(c.key, {
			pos: g.pos,
			index: p.startIndex
		}), h.call(d.key, g), Hi({
			refs: e,
			index: [p.endIndex, 0]
		})), requestAnimationFrame(() => {
			t.get(N).focus();
		});
	}, h = Ki(e);
	return St(() => {
		window.addEventListener("dragover", h), window.addEventListener("dragend", f), window.addEventListener("drop", p);
	}), yt(() => {
		window.removeEventListener("dragover", h), window.removeEventListener("dragend", f), window.removeEventListener("drop", p);
	}), {
		dragRow: s,
		dragCol: u
	};
}
function Ji(e, t, i) {
	let { xLineHandleRef: o, contentWrapperRef: s, colHandleRef: u, rowHandleRef: d, hoverIndex: f, lineHoverIndex: m } = e;
	return {
		onAddRow: () => {
			if (!t) return;
			let e = o.value;
			if (!e) return;
			let [n] = m.value;
			if (n < 0 || !t.get(N).editable) return;
			let r = Array.from(s.value?.querySelectorAll("tr") ?? []), l = t.get(M), u = (i?.() ?? 0) + 1;
			r.length === n ? (l.call(c.key, {
				pos: u,
				index: n - 1
			}), l.call(g.key)) : (l.call(c.key, {
				pos: u,
				index: n
			}), l.call(a.key)), l.call(c.key, {
				pos: u,
				index: n
			}), e.dataset.show = "false";
		},
		onAddCol: () => {
			if (!t || !o.value) return;
			let [e, n] = m.value;
			if (n < 0 || !t.get(N).editable) return;
			let a = Array.from(s.value?.querySelector("tr")?.children ?? []), c = t.get(M), u = (i?.() ?? 0) + 1;
			a.length === n ? (c.call(l.key, {
				pos: u,
				index: n - 1
			}), c.call(r.key)) : (c.call(l.key, {
				pos: u,
				index: n
			}), c.call(p.key)), c.call(l.key, {
				pos: u,
				index: n
			});
		},
		selectCol: () => {
			if (!t) return;
			let [e, n] = f.value, r = t.get(M), a = (i?.() ?? 0) + 1;
			r.call(l.key, {
				pos: a,
				index: n
			});
			let o = u.value?.querySelector(".button-group");
			o && (o.dataset.show = o.dataset.show === "true" ? "false" : "true");
		},
		selectRow: () => {
			if (!t) return;
			let [e, n] = f.value, r = t.get(M), a = (i?.() ?? 0) + 1;
			r.call(c.key, {
				pos: a,
				index: e
			});
			let o = d.value?.querySelector(".button-group");
			o && e > 0 && (o.dataset.show = o.dataset.show === "true" ? "false" : "true");
		},
		deleteSelected: (e) => {
			t && t.get(N).editable && (e.preventDefault(), e.stopPropagation(), t.get(M).call(v.key), requestAnimationFrame(() => {
				t.get(N).focus();
			}));
		},
		onAlign: (e) => (r) => {
			t && t.get(N).editable && (r.preventDefault(), r.stopPropagation(), t.get(M).call(n.key, e), requestAnimationFrame(() => {
				t.get(N).focus();
			}));
		}
	};
}
function Yi(e, t) {
	return We((n) => {
		if (!t?.editable) return;
		let { contentWrapperRef: r, yLineHandleRef: i, xLineHandleRef: a, colHandleRef: o, rowHandleRef: s, hoverIndex: c, lineHoverIndex: l } = e, u = i.value;
		if (!u) return;
		let d = a.value;
		if (!d) return;
		let f = r.value;
		if (!f) return;
		let p = s.value;
		if (!p) return;
		let m = o.value;
		if (!m) return;
		let h = Ri(n, t);
		if (!h) return;
		let g = zi(r, h);
		if (!g) return;
		let [_, v] = h, y = g.col.getBoundingClientRect(), b = Math.abs(n.clientX - y.left) < 8, x = Math.abs(y.right - n.clientX) < 8, S = Math.abs(n.clientY - y.top) < 8, C = Math.abs(y.bottom - n.clientY) < 8, w = b || x || S || C, T = p.querySelector(".button-group"), E = m.querySelector(".button-group");
		if (T && (T.dataset.show = "false"), E && (E.dataset.show = "false"), w) {
			let e = f.getBoundingClientRect();
			p.dataset.show = "false", m.dataset.show = "false", d.dataset.displayType = "tool", u.dataset.displayType = "tool";
			let t = u.getBoundingClientRect().width, n = d.getBoundingClientRect().height;
			b || x ? (l.value[1] = b ? v : v + 1, bt(g.col, u, {
				placement: b ? "left" : "right",
				middleware: [_t(b ? -1 * t : 0)]
			}).then(({ x: t }) => {
				u.dataset.show = "true", Object.assign(u.style, {
					height: `${e.height}px`,
					left: `${t}px`
				});
			}).catch(console.error)) : u.dataset.show = "false", h[0] !== 0 && (S || C) ? (l.value[0] = S ? _ : _ + 1, bt(g.row, d, {
				placement: S ? "top" : "bottom",
				middleware: [_t(S ? -1 * n : 0)]
			}).then(({ y: t }) => {
				d.dataset.show = "true", Object.assign(d.style, {
					width: `${e.width}px`,
					top: `${t}px`
				});
			}).catch(console.error)) : d.dataset.show = "false";
		} else l.value = [-1, -1], u.dataset.show = "false", d.dataset.show = "false", p.dataset.show = "true", m.dataset.show = "true", Hi({
			refs: e,
			index: h
		}), Vi({
			refs: e,
			index: h
		}), c.value = h;
	}, 20);
}
function Xi(e) {
	return () => {
		let { rowHandleRef: t, colHandleRef: n, yLineHandleRef: r, xLineHandleRef: i } = e;
		setTimeout(() => {
			let e = t.value;
			if (!e) return;
			let a = n.value;
			if (!a) return;
			let o = r.value;
			if (!o) return;
			let s = i.value;
			s && (e.dataset.show = "false", a.dataset.show = "false", o.dataset.show = "false", s.dataset.show = "false");
		}, 200);
	};
}
function Zi(e, t) {
	return {
		pointerMove: Yi(e, t),
		pointerLeave: Xi(e)
	};
}
var Qi = wt({
	props: {
		view: {
			type: Object,
			required: !0
		},
		ctx: {
			type: Object,
			required: !0
		},
		getPos: {
			type: Function,
			required: !0
		},
		config: {
			type: Object,
			required: !0
		},
		onMount: {
			type: Function,
			required: !0
		},
		node: {
			type: Object,
			required: !0
		}
	},
	setup({ view: e, node: t, ctx: n, getPos: r, config: i, onMount: a }) {
		let o = H(), s = (e) => {
			e != null && (e instanceof HTMLElement ? (o.value = e, a(e)) : o.value = void 0);
		}, c = H(), l = H(), u = H(), d = H(), f = H(), p = H(), m = {
			dragPreviewRef: p,
			tableWrapperRef: f,
			contentWrapperRef: o,
			yLineHandleRef: d,
			xLineHandleRef: u,
			colHandleRef: c,
			rowHandleRef: l,
			hoverIndex: H([0, 0]),
			lineHoverIndex: H([-1, -1]),
			dragInfo: H()
		}, { pointerLeave: h, pointerMove: g } = Zi(m, e), { dragRow: _, dragCol: v } = qi(m, n, r), { onAddRow: y, onAddCol: b, selectCol: x, selectRow: S, deleteSelected: C, onAlign: w } = Ji(m, n, r);
		return St(() => {
			requestAnimationFrame(() => {
				e.editable && Bi(m, e, t.value);
			});
		}), () => /* @__PURE__ */ U("div", {
			onDragstart: (e) => e.preventDefault(),
			onDragover: (e) => e.preventDefault(),
			onDragleave: (e) => e.preventDefault(),
			onPointermove: g,
			onPointerleave: h
		}, /* @__PURE__ */ U("div", {
			"data-show": "false",
			contenteditable: "false",
			draggable: "true",
			"data-role": "col-drag-handle",
			class: "handle cell-handle",
			onDragstart: v,
			onClick: x,
			onPointerdown: (e) => e.stopPropagation(),
			onPointermove: (e) => e.stopPropagation(),
			ref: c
		}, /* @__PURE__ */ U(Oi, { icon: i.renderButton("col_drag_handle") }), /* @__PURE__ */ U("div", {
			"data-show": "false",
			class: "button-group",
			onPointermove: (e) => e.stopPropagation()
		}, /* @__PURE__ */ U("button", {
			type: "button",
			onPointerdown: w("left")
		}, /* @__PURE__ */ U(Oi, { icon: i.renderButton("align_col_left") })), /* @__PURE__ */ U("button", {
			type: "button",
			onPointerdown: w("center")
		}, /* @__PURE__ */ U(Oi, { icon: i.renderButton("align_col_center") })), /* @__PURE__ */ U("button", {
			type: "button",
			onPointerdown: w("right")
		}, /* @__PURE__ */ U(Oi, { icon: i.renderButton("align_col_right") })), /* @__PURE__ */ U("button", {
			type: "button",
			onPointerdown: C
		}, /* @__PURE__ */ U(Oi, { icon: i.renderButton("delete_col") })))), /* @__PURE__ */ U("div", {
			"data-show": "false",
			contenteditable: "false",
			draggable: "true",
			"data-role": "row-drag-handle",
			class: "handle cell-handle",
			onDragstart: _,
			onClick: S,
			onPointerdown: (e) => e.stopPropagation(),
			onPointermove: (e) => e.stopPropagation(),
			ref: l
		}, /* @__PURE__ */ U(Oi, { icon: i.renderButton("row_drag_handle") }), /* @__PURE__ */ U("div", {
			"data-show": "false",
			class: "button-group",
			onPointermove: (e) => e.stopPropagation()
		}, /* @__PURE__ */ U("button", {
			type: "button",
			onPointerdown: C
		}, /* @__PURE__ */ U(Oi, { icon: i.renderButton("delete_row") })))), /* @__PURE__ */ U("div", {
			class: "table-wrapper",
			ref: f
		}, /* @__PURE__ */ U("div", {
			"data-show": "false",
			class: "drag-preview",
			"data-direction": "vertical",
			ref: p
		}, /* @__PURE__ */ U("table", null, /* @__PURE__ */ U("tbody", null))), /* @__PURE__ */ U("div", {
			"data-show": "false",
			contenteditable: "false",
			"data-display-type": "tool",
			"data-role": "x-line-drag-handle",
			class: "handle line-handle",
			onPointermove: (e) => e.stopPropagation(),
			ref: u
		}, /* @__PURE__ */ U("button", {
			type: "button",
			onClick: y,
			class: "add-button"
		}, /* @__PURE__ */ U(Oi, { icon: i.renderButton("add_row") }))), /* @__PURE__ */ U("div", {
			"data-show": "false",
			contenteditable: "false",
			"data-display-type": "tool",
			"data-role": "y-line-drag-handle",
			class: "handle line-handle",
			onPointermove: (e) => e.stopPropagation(),
			ref: d
		}, /* @__PURE__ */ U("button", {
			type: "button",
			onClick: b,
			class: "add-button"
		}, /* @__PURE__ */ U(Oi, { icon: i.renderButton("add_col") }))), /* @__PURE__ */ U("table", {
			ref: s,
			class: "children"
		})));
	}
}), $i = (e) => {
	throw TypeError(e);
}, ea = (e, t, n) => t.has(e) || $i("Cannot " + n), ta = (e, t, n) => t.has(e) ? $i("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), na = (e, t, n) => (ea(e, t, "access private method"), n), ra, ia, aa = class {
	constructor(e, t, n, r) {
		this.ctx = e, this.node = t, this.view = n, this.getPos = r, ta(this, ra);
		let i = document.createElement("div");
		i.className = "milkdown-table-block";
		let a = document.createElement("tbody");
		this.contentDOM = a, a.setAttribute("data-content-dom", "true"), a.classList.add("content-dom"), this.nodeRef = Tt(t);
		let o = Ct(Qi, {
			view: n,
			ctx: e,
			getPos: r,
			config: e.get(Di.key),
			onMount: (e) => {
				e.appendChild(a);
			},
			node: this.nodeRef
		});
		o.mount(i), this.app = o, this.dom = i;
	}
	update(e) {
		return e.type !== this.node.type || e.sameMarkup(this.node) && e.content.eq(this.node.content) ? !1 : (this.node = e, this.nodeRef.value = e, !0);
	}
	stopEvent(e) {
		if (e.type === "drop" || e.type.startsWith("drag")) return !0;
		if (e.type === "mousedown" || e.type === "pointerdown") {
			if (e.target instanceof Element && e.target.closest("button")) return !0;
			let t = e.target;
			if (t instanceof HTMLElement && (t.closest("th") || t.closest("td"))) {
				let t = e;
				return na(this, ra, ia).call(this, t);
			}
		}
		return !1;
	}
	ignoreMutation(e) {
		return !this.dom || !this.contentDOM ? !0 : e.type === "selection" ? !1 : this.contentDOM === e.target && e.type === "attributes" || !this.contentDOM.contains(e.target);
	}
	destroy() {
		this.app.unmount(), this.dom.remove(), this.contentDOM.remove();
	}
};
ra = /* @__PURE__ */ new WeakSet(), ia = function(e) {
	let t = this.view;
	if (!t.editable) return !1;
	let { state: n, dispatch: r } = t, i = t.posAtCoords({
		left: e.clientX,
		top: e.clientY
	});
	if (!i) return !1;
	let a = n.doc.resolve(i.inside), o = je((e) => e.type.name === "table_cell" || e.type.name === "table_header")(a);
	if (!o || n.selection instanceof R && je((e) => e.type.name === "table_cell" || e.type.name === "table_header")(n.selection.$from)?.node === o.node) return !1;
	let { from: s } = o, c = de.create(n.doc, s + 1);
	return !n.selection.eq(c) && (n.selection instanceof pt ? setTimeout(() => {
		r(n.tr.setSelection(c).scrollIntoView());
	}, 20) : requestAnimationFrame(() => {
		r(n.tr.setSelection(c).scrollIntoView());
	}), !0);
};
var oa = Re(i.node, (e) => (t, n, r) => new aa(e, t, n, r));
xi(oa, {
	displayName: "NodeView<table-block>",
	group: "TableBlock"
});
var sa = [Di, oa];
I([], "FeaturesCtx"), I({}, "CrepeCtx");
function ca(e) {
	return e.use("FeaturesCtx");
}
function la(e) {
	return (t) => {
		ca(t).update((t) => t.includes(e) ? t : [...t, e]);
	};
}
var ua = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M4.25 20.5C4.0375 20.5 3.85942 20.4281 3.71575 20.2843C3.57192 20.1404 3.5 19.9622 3.5 19.7498C3.5 19.5371 3.57192 19.359 3.71575 19.2155C3.85942 19.0718 4.0375 19 4.25 19H19.75C19.9625 19 20.1406 19.0719 20.2843 19.2158C20.4281 19.3596 20.5 19.5378 20.5 19.7502C20.5 19.9629 20.4281 20.141 20.2843 20.2845C20.1406 20.4282 19.9625 20.5 19.75 20.5H4.25ZM8.25 16.625C8.0375 16.625 7.85942 16.5531 7.71575 16.4093C7.57192 16.2654 7.5 16.0872 7.5 15.8748C7.5 15.6621 7.57192 15.484 7.71575 15.3405C7.85942 15.1968 8.0375 15.125 8.25 15.125H15.75C15.9625 15.125 16.1406 15.1969 16.2843 15.3408C16.4281 15.4846 16.5 15.6628 16.5 15.8753C16.5 16.0879 16.4281 16.266 16.2843 16.4095C16.1406 16.5532 15.9625 16.625 15.75 16.625H8.25ZM4.25 12.75C4.0375 12.75 3.85942 12.6781 3.71575 12.5343C3.57192 12.3904 3.5 12.2122 3.5 11.9998C3.5 11.7871 3.57192 11.609 3.71575 11.4655C3.85942 11.3218 4.0375 11.25 4.25 11.25H19.75C19.9625 11.25 20.1406 11.3219 20.2843 11.4658C20.4281 11.6096 20.5 11.7878 20.5 12.0003C20.5 12.2129 20.4281 12.391 20.2843 12.5345C20.1406 12.6782 19.9625 12.75 19.75 12.75H4.25ZM8.25 8.875C8.0375 8.875 7.85942 8.80308 7.71575 8.65925C7.57192 8.51542 7.5 8.33725 7.5 8.12475C7.5 7.91208 7.57192 7.734 7.71575 7.5905C7.85942 7.44683 8.0375 7.375 8.25 7.375H15.75C15.9625 7.375 16.1406 7.44692 16.2843 7.59075C16.4281 7.73458 16.5 7.91275 16.5 8.12525C16.5 8.33792 16.4281 8.516 16.2843 8.6595C16.1406 8.80317 15.9625 8.875 15.75 8.875H8.25ZM4.25 5C4.0375 5 3.85942 4.92808 3.71575 4.78425C3.57192 4.64042 3.5 4.46225 3.5 4.24975C3.5 4.03708 3.57192 3.859 3.71575 3.7155C3.85942 3.57183 4.0375 3.5 4.25 3.5H19.75C19.9625 3.5 20.1406 3.57192 20.2843 3.71575C20.4281 3.85958 20.5 4.03775 20.5 4.25025C20.5 4.46292 20.4281 4.641 20.2843 4.7845C20.1406 4.92817 19.9625 5 19.75 5H4.25Z\"\n    />\n  </svg>\n", da = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M4.25 20.5C4.0375 20.5 3.85942 20.4281 3.71575 20.2843C3.57192 20.1404 3.5 19.9622 3.5 19.7498C3.5 19.5371 3.57192 19.359 3.71575 19.2155C3.85942 19.0718 4.0375 19 4.25 19H19.75C19.9625 19 20.1406 19.0719 20.2843 19.2158C20.4281 19.3596 20.5 19.5378 20.5 19.7502C20.5 19.9629 20.4281 20.141 20.2843 20.2845C20.1406 20.4282 19.9625 20.5 19.75 20.5H4.25ZM4.25 16.625C4.0375 16.625 3.85942 16.5531 3.71575 16.4093C3.57192 16.2654 3.5 16.0872 3.5 15.8748C3.5 15.6621 3.57192 15.484 3.71575 15.3405C3.85942 15.1968 4.0375 15.125 4.25 15.125H13.75C13.9625 15.125 14.1406 15.1969 14.2843 15.3408C14.4281 15.4846 14.5 15.6628 14.5 15.8753C14.5 16.0879 14.4281 16.266 14.2843 16.4095C14.1406 16.5532 13.9625 16.625 13.75 16.625H4.25ZM4.25 12.75C4.0375 12.75 3.85942 12.6781 3.71575 12.5343C3.57192 12.3904 3.5 12.2122 3.5 11.9998C3.5 11.7871 3.57192 11.609 3.71575 11.4655C3.85942 11.3218 4.0375 11.25 4.25 11.25H19.75C19.9625 11.25 20.1406 11.3219 20.2843 11.4658C20.4281 11.6096 20.5 11.7878 20.5 12.0003C20.5 12.2129 20.4281 12.391 20.2843 12.5345C20.1406 12.6782 19.9625 12.75 19.75 12.75H4.25ZM4.25 8.875C4.0375 8.875 3.85942 8.80308 3.71575 8.65925C3.57192 8.51542 3.5 8.33725 3.5 8.12475C3.5 7.91208 3.57192 7.734 3.71575 7.5905C3.85942 7.44683 4.0375 7.375 4.25 7.375H13.75C13.9625 7.375 14.1406 7.44692 14.2843 7.59075C14.4281 7.73458 14.5 7.91275 14.5 8.12525C14.5 8.33792 14.4281 8.516 14.2843 8.6595C14.1406 8.80317 13.9625 8.875 13.75 8.875H4.25ZM4.25 5C4.0375 5 3.85942 4.92808 3.71575 4.78425C3.57192 4.64042 3.5 4.46225 3.5 4.24975C3.5 4.03708 3.57192 3.859 3.71575 3.7155C3.85942 3.57183 4.0375 3.5 4.25 3.5H19.75C19.9625 3.5 20.1406 3.57192 20.2843 3.71575C20.4281 3.85958 20.5 4.03775 20.5 4.25025C20.5 4.46292 20.4281 4.641 20.2843 4.7845C20.1406 4.92817 19.9625 5 19.75 5H4.25Z\"\n    />\n  </svg>\n", fa = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M4.25 5C4.0375 5 3.85942 4.92808 3.71575 4.78425C3.57192 4.64042 3.5 4.46225 3.5 4.24975C3.5 4.03708 3.57192 3.859 3.71575 3.7155C3.85942 3.57183 4.0375 3.5 4.25 3.5H19.75C19.9625 3.5 20.1406 3.57192 20.2843 3.71575C20.4281 3.85958 20.5 4.03775 20.5 4.25025C20.5 4.46292 20.4281 4.641 20.2843 4.7845C20.1406 4.92817 19.9625 5 19.75 5H4.25ZM10.25 8.875C10.0375 8.875 9.85942 8.80308 9.71575 8.65925C9.57192 8.51542 9.5 8.33725 9.5 8.12475C9.5 7.91208 9.57192 7.734 9.71575 7.5905C9.85942 7.44683 10.0375 7.375 10.25 7.375H19.75C19.9625 7.375 20.1406 7.44692 20.2843 7.59075C20.4281 7.73458 20.5 7.91275 20.5 8.12525C20.5 8.33792 20.4281 8.516 20.2843 8.6595C20.1406 8.80317 19.9625 8.875 19.75 8.875H10.25ZM4.25 12.75C4.0375 12.75 3.85942 12.6781 3.71575 12.5343C3.57192 12.3904 3.5 12.2122 3.5 11.9998C3.5 11.7871 3.57192 11.609 3.71575 11.4655C3.85942 11.3218 4.0375 11.25 4.25 11.25H19.75C19.9625 11.25 20.1406 11.3219 20.2843 11.4658C20.4281 11.6096 20.5 11.7878 20.5 12.0003C20.5 12.2129 20.4281 12.391 20.2843 12.5345C20.1406 12.6782 19.9625 12.75 19.75 12.75H4.25ZM10.25 16.625C10.0375 16.625 9.85942 16.5531 9.71575 16.4093C9.57192 16.2654 9.5 16.0872 9.5 15.8748C9.5 15.6621 9.57192 15.484 9.71575 15.3405C9.85942 15.1968 10.0375 15.125 10.25 15.125H19.75C19.9625 15.125 20.1406 15.1969 20.2843 15.3408C20.4281 15.4846 20.5 15.6628 20.5 15.8753C20.5 16.0879 20.4281 16.266 20.2843 16.4095C20.1406 16.5532 19.9625 16.625 19.75 16.625H10.25ZM4.25 20.5C4.0375 20.5 3.85942 20.4281 3.71575 20.2843C3.57192 20.1404 3.5 19.9622 3.5 19.7498C3.5 19.5371 3.57192 19.359 3.71575 19.2155C3.85942 19.0718 4.0375 19 4.25 19H19.75C19.9625 19 20.1406 19.0719 20.2843 19.2158C20.4281 19.3596 20.5 19.5378 20.5 19.7502C20.5 19.9629 20.4281 20.141 20.2843 20.2845C20.1406 20.4282 19.9625 20.5 19.75 20.5H4.25Z\"\n    />\n  </svg>\n", pa = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"16\"\n    height=\"16\"\n    viewBox=\"0 0 16 16\"\n  >\n    <path\n      d=\"M3.5 9.83366C3.35833 9.83366 3.23961 9.78571 3.14383 9.68983C3.04794 9.59394 3 9.47516 3 9.33349C3 9.19171 3.04794 9.07299 3.14383 8.97733C3.23961 8.88155 3.35833 8.83366 3.5 8.83366H12.5C12.6417 8.83366 12.7604 8.8816 12.8562 8.97749C12.9521 9.07338 13 9.19216 13 9.33383C13 9.4756 12.9521 9.59433 12.8562 9.68999C12.7604 9.78577 12.6417 9.83366 12.5 9.83366H3.5ZM3.5 7.16699C3.35833 7.16699 3.23961 7.11905 3.14383 7.02316C3.04794 6.92727 3 6.80849 3 6.66683C3 6.52505 3.04794 6.40633 3.14383 6.31066C3.23961 6.21488 3.35833 6.16699 3.5 6.16699H12.5C12.6417 6.16699 12.7604 6.21494 12.8562 6.31083C12.9521 6.40671 13 6.52549 13 6.66716C13 6.80894 12.9521 6.92766 12.8562 7.02333C12.7604 7.1191 12.6417 7.16699 12.5 7.16699H3.5Z\"\n    />\n  </svg>\n", ma = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <g clip-path=\"url(#clip0_971_7676)\">\n      <path\n        d=\"M18 13H13V18C13 18.55 12.55 19 12 19C11.45 19 11 18.55 11 18V13H6C5.45 13 5 12.55 5 12C5 11.45 5.45 11 6 11H11V6C11 5.45 11.45 5 12 5C12.55 5 13 5.45 13 6V11H18C18.55 11 19 11.45 19 12C19 12.55 18.55 13 18 13Z\"\n      />\n    </g>\n    <defs>\n      <clipPath id=\"clip0_971_7676\">\n        <rect width=\"24\" height=\"24\" />\n      </clipPath>\n    </defs>\n  </svg>\n", ha = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M7.30775 20.4997C6.81058 20.4997 6.385 20.3227 6.031 19.9687C5.677 19.6147 5.5 19.1892 5.5 18.692V5.99973H5.25C5.0375 5.99973 4.85942 5.92782 4.71575 5.78398C4.57192 5.64015 4.5 5.46198 4.5 5.24948C4.5 5.03682 4.57192 4.85873 4.71575 4.71523C4.85942 4.57157 5.0375 4.49973 5.25 4.49973H9C9 4.2549 9.08625 4.04624 9.25875 3.87374C9.43108 3.7014 9.63967 3.61523 9.8845 3.61523H14.1155C14.3603 3.61523 14.5689 3.7014 14.7413 3.87374C14.9138 4.04624 15 4.2549 15 4.49973H18.75C18.9625 4.49973 19.1406 4.57165 19.2843 4.71548C19.4281 4.85932 19.5 5.03748 19.5 5.24998C19.5 5.46265 19.4281 5.64073 19.2843 5.78423C19.1406 5.9279 18.9625 5.99973 18.75 5.99973H18.5V18.692C18.5 19.1892 18.323 19.6147 17.969 19.9687C17.615 20.3227 17.1894 20.4997 16.6923 20.4997H7.30775ZM17 5.99973H7V18.692C7 18.7818 7.02883 18.8556 7.0865 18.9132C7.14417 18.9709 7.21792 18.9997 7.30775 18.9997H16.6923C16.7821 18.9997 16.8558 18.9709 16.9135 18.9132C16.9712 18.8556 17 18.7818 17 18.692V5.99973ZM10.1543 16.9997C10.3668 16.9997 10.5448 16.9279 10.6885 16.7842C10.832 16.6404 10.9037 16.4622 10.9037 16.2497V8.74973C10.9037 8.53723 10.8318 8.35907 10.688 8.21523C10.5443 8.07157 10.3662 7.99973 10.1535 7.99973C9.941 7.99973 9.76292 8.07157 9.61925 8.21523C9.47575 8.35907 9.404 8.53723 9.404 8.74973V16.2497C9.404 16.4622 9.47583 16.6404 9.6195 16.7842C9.76333 16.9279 9.94158 16.9997 10.1543 16.9997ZM13.8465 16.9997C14.059 16.9997 14.2371 16.9279 14.3807 16.7842C14.5243 16.6404 14.596 16.4622 14.596 16.2497V8.74973C14.596 8.53723 14.5242 8.35907 14.3805 8.21523C14.2367 8.07157 14.0584 7.99973 13.8458 7.99973C13.6333 7.99973 13.4552 8.07157 13.3115 8.21523C13.168 8.35907 13.0962 8.53723 13.0962 8.74973V16.2497C13.0962 16.4622 13.1682 16.6404 13.312 16.7842C13.4557 16.9279 13.6338 16.9997 13.8465 16.9997Z\"\n    />\n  </svg>\n", ga = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(ga || {}), _a = (e, t) => {
	e.config(la(ga.Table)).config((e) => {
		e.update(Di.key, (e) => ({
			...e,
			renderButton: (e) => {
				switch (e) {
					case "add_row": return t?.addRowIcon ?? ma;
					case "add_col": return t?.addColIcon ?? ma;
					case "delete_row": return t?.deleteRowIcon ?? ha;
					case "delete_col": return t?.deleteColIcon ?? ha;
					case "align_col_left": return t?.alignLeftIcon ?? da;
					case "align_col_center": return t?.alignCenterIcon ?? ua;
					case "align_col_right": return t?.alignRightIcon ?? fa;
					case "col_drag_handle": return t?.colDragHandleIcon ?? pa;
					case "row_drag_handle": return t?.rowDragHandleIcon ?? pa;
				}
			}
		}));
	}).use(sa);
};
// node_modules/.pnpm/prosemirror-changeset@2.4.5/node_modules/prosemirror-changeset/dist/index.js
function va(e) {
	let t = e.schema.cached.changeSetIDs || (e.schema.cached.changeSetIDs = Object.create(null)), n = t[e.name];
	return n ?? (t[e.name] = n = Object.keys(e.schema.nodes).indexOf(e.name) + 1), n;
}
var ya = {
	encodeCharacter: (e) => e,
	encodeNodeStart: (e) => e.type.name,
	encodeNodeEnd: (e) => -va(e.type),
	compareTokens: (e, t) => e === t
};
function ba(e, t, n, r, i) {
	for (let a = 0, o = 0; a < e.childCount; a++) {
		let s = e.child(a), c = o + s.nodeSize, l = Math.max(o, n), u = Math.min(c, r);
		if (l < u) {
			if (s.isText) for (let e = l; e < u; e++) i.push(t.encodeCharacter(s.text.charCodeAt(e - o), s.marks));
			else s.isLeaf ? i.push(t.encodeNodeStart(s)) : (l == o && i.push(t.encodeNodeStart(s)), ba(s.content, t, Math.max(o + 1, l) - o - 1, Math.min(c - 1, u) - o - 1, i), u == c && i.push(t.encodeNodeEnd(s)));
		}
		o = c;
	}
	return i;
}
var xa = 2500, Sa = 1e4;
function Ca(e, t) {
	return Math.min(15, Math.max(2, Math.floor(Math.max(e, t) / 10)));
}
function wa(e, t, n, r = ya) {
	if (Math.max(n.toA - n.fromA, n.toB - n.fromB) > Sa) {
		let r = e.cut(n.fromA, n.toA), i = t.cut(n.fromB, n.toB), a = r.findDiffStart(i);
		if (a == null) return [];
		let o = r.findDiffEnd(r);
		if (n = n.slice(a, o.a, a, o.b), Math.max(n.toA - n.fromA, n.toB - n.fromB) > Sa) return [n];
	}
	return Ta(ba(e, r, n.fromA, n.toA, []), ba(t, r, n.fromB, n.toB, []), n, r.compareTokens);
}
function Ta(e, t, n, r) {
	let i = 0, a = e.length, o = t.length;
	for (; i < e.length && i < t.length && r(e[i], t[i]);) i++;
	if (i == e.length && i == t.length) return [];
	for (; a > i && o > i && r(e[a - 1], t[o - 1]);) a--, o--;
	if (a == i && o == i) return [];
	if (a == i || o == i || a == o && a == i + 1 || Math.max(a, o) - i > xa) return [n.slice(i, a, i, o)];
	let s = a - i, c = o - i, l = Math.min(xa, s + c), u = [], d = new Int16Array((l + 1) * 2).fill(-1);
	for (let f = 0; f <= l; f++) {
		for (let p = -f; p <= f; p += 2) {
			let m = d[p + 1 + l], h = d[p - 1 + l], g = m < h ? h : m + 1, _ = g + p;
			for (; g < s && _ < c && r(e[i + g], t[i + _]);) g++, _++;
			if (d[p + l] = g, g >= s && _ >= c) {
				let e = [], t = Ca(a - i, o - i), r = -1, s = -1, c = -1, m = -1, h = (i, a, o, l) => {
					r > -1 && r < a + t ? (r = i, c = o) : (r > -1 && e.push(n.slice(r, s, c, m)), r = i, s = a, c = o, m = l);
				};
				for (let e = f - 1; e >= 0; e--) {
					let t = d[p + 1 + l], n = d[p - 1 + l];
					t < n ? (p--, g = n + i, _ = g + p, h(g, g, _, _ + 1)) : (p++, g = t + i, _ = g + p, h(g, g + 1, _, _)), d = u[e >> 1];
				}
				return r > -1 && e.push(n.slice(r, s, c, m)), e.reverse();
			}
		}
		f % 2 == 0 && u.push(d.slice());
	}
	return [n.slice(i, a, i, o)];
}
var Y = class e {
	constructor(e, t) {
		this.length = e, this.data = t;
	}
	cut(t) {
		return t == this.length ? this : new e(t, this.data);
	}
	static slice(t, n, r) {
		if (n == r) return e.none;
		if (n == 0 && r == e.len(t)) return t;
		let i = [];
		for (let e = 0, a = 0; a < r; e++) {
			let o = t[e], s = a + o.length, c = Math.min(r, s) - Math.max(n, a);
			c > 0 && i.push(o.cut(c)), a = s;
		}
		return i;
	}
	static join(t, n, r) {
		if (t.length == 0) return n;
		if (n.length == 0) return t;
		let i = r(t[t.length - 1].data, n[0].data);
		if (i == null) return t.concat(n);
		let a = t.slice(0, t.length - 1);
		a.push(new e(t[t.length - 1].length + n[0].length, i));
		for (let e = 1; e < n.length; e++) a.push(n[e]);
		return a;
	}
	static len(e) {
		let t = 0;
		for (let n = 0; n < e.length; n++) t += e[n].length;
		return t;
	}
};
Y.none = [];
var Ea = class e {
	constructor(e, t, n, r, i, a) {
		this.fromA = e, this.toA = t, this.fromB = n, this.toB = r, this.deleted = i, this.inserted = a;
	}
	get lenA() {
		return this.toA - this.fromA;
	}
	get lenB() {
		return this.toB - this.fromB;
	}
	slice(t, n, r, i) {
		return t == 0 && r == 0 && n == this.toA - this.fromA && i == this.toB - this.fromB ? this : new e(this.fromA + t, this.fromA + n, this.fromB + r, this.fromB + i, Y.slice(this.deleted, t, n), Y.slice(this.inserted, r, i));
	}
	static merge(t, n, r) {
		if (t.length == 0) return n;
		if (n.length == 0) return t;
		let i = [];
		for (let a = 0, o = 0, s = t[0], c = n[0];;) if (!s && !c) return i;
		else if (s && (!c || s.toB < c.fromA)) {
			let r = o ? n[o - 1].toB - n[o - 1].toA : 0;
			i.push(r == 0 ? s : new e(s.fromA, s.toA, s.fromB + r, s.toB + r, s.deleted, s.inserted)), s = a++ == t.length ? null : t[a];
		} else if (c && (!s || c.toA < s.fromB)) {
			let r = a ? t[a - 1].toB - t[a - 1].toA : 0;
			i.push(r == 0 ? c : new e(c.fromA - r, c.toA - r, c.fromB, c.toB, c.deleted, c.inserted)), c = o++ == n.length ? null : n[o];
		} else {
			let l = Math.min(s.fromB, c.fromA), u = Math.min(s.fromA, c.fromA - (a ? t[a - 1].toB - t[a - 1].toA : 0)), d = u, f = Math.min(c.fromB, s.fromB + (o ? n[o - 1].toB - n[o - 1].toA : 0)), p = f, m = Y.none, h = Y.none, g = !1, _ = !1;
			for (;;) {
				let e = s ? l >= s.fromB ? s.toB : s.fromB : 2e8, i = c ? l >= c.fromA ? c.toA : c.fromA : 2e8, u = Math.min(e, i), f = s && l >= s.fromB, v = c && l >= c.fromA;
				if (!f && !v) break;
				f && l == s.fromB && !g && (m = Y.join(m, s.deleted, r), d += s.lenA, g = !0), f && !v && (h = Y.join(h, Y.slice(s.inserted, l - s.fromB, u - s.fromB), r), p += u - l), v && l == c.fromA && !_ && (h = Y.join(h, c.inserted, r), p += c.lenB, _ = !0), v && !f && (m = Y.join(m, Y.slice(c.deleted, l - c.fromA, u - c.fromA), r), d += u - l), f && u == s.toB && (s = a++ == t.length ? null : t[a], g = !1), v && u == c.toA && (c = o++ == n.length ? null : n[o], _ = !1), l = u;
			}
			(u < d || f < p) && i.push(new e(u, d, f, p, m, h));
		}
	}
	static fromJSON(t) {
		return new e(t.fromA, t.toA, t.fromB, t.toB, t.deleted.map((e) => new Y(e.length, e.data)), t.inserted.map((e) => new Y(e.length, e.data)));
	}
	toJSON() {
		return this;
	}
}, Da = class e {
	constructor(e, t) {
		this.config = e, this.changes = t;
	}
	addSteps(t, n, r) {
		let i = [];
		for (let e = 0; e < n.length; e++) {
			let t = Array.isArray(r) ? r[e] : r, a = 0;
			n[e].forEach((e, n, r, o) => {
				i.push(new Ea(e + a, n + a, r, o, e == n ? Y.none : [new Y(n - e, t)], r == o ? Y.none : [new Y(o - r, t)])), a = o - r - (n - e);
			});
		}
		if (i.length == 0) return this;
		let a = Oa(i, this.config.combine), o = Ea.merge(this.changes, a, this.config.combine), s = o;
		for (let e = 0; e < s.length; e++) {
			let n = s[e];
			if (n.fromA == n.toA || n.fromB == n.toB || !a.some((e) => e.toB > n.fromB && e.fromB < n.toB)) continue;
			let r = wa(this.config.doc.content, t.content, n, this.config.encoder);
			(r.length != 1 || r[0].fromB != 0 || r[0].toB != n.toB - n.fromB) && (s == o && (s = o.slice()), r.length == 1 ? s[e] = r[0] : (s.splice(e, 1, ...r), e += r.length - 1));
		}
		return new e(this.config, s);
	}
	get startDoc() {
		return this.config.doc;
	}
	map(t) {
		let n = (e) => {
			let n = t(e);
			return n === e.data ? e : new Y(e.length, n);
		};
		return new e(this.config, this.changes.map((e) => new Ea(e.fromA, e.toA, e.fromB, e.toB, e.deleted.map(n), e.inserted.map(n))));
	}
	changedRange(e, t) {
		if (e == this) return null;
		let n = t && Aa(t), r = n ? n.toB - n.fromB - (n.toA - n.fromA) : 0;
		function i(e) {
			return !n || e <= n.fromA ? e : e + r;
		}
		let a = n ? n.fromB : 2e8, o = n ? n.toB : -2e8;
		function s(e, t = e) {
			a = Math.min(e, a), o = Math.max(t, o);
		}
		let c = this.changes, l = e.changes;
		for (let e = 0, t = 0; e < c.length && t < l.length;) {
			let n = c[e], r = l[t];
			n && r && ja(n, r, i) ? (e++, t++) : r && (!n || i(n.fromB) >= r.fromB) ? (s(r.fromB, r.toB), t++) : (s(i(n.fromB), i(n.toB)), e++);
		}
		return a <= o ? {
			from: a,
			to: o
		} : null;
	}
	static create(t, n = (e, t) => e === t ? e : null, r = ya, i = []) {
		return new e({
			combine: n,
			doc: t,
			encoder: r
		}, i);
	}
};
Da.computeDiff = wa;
function Oa(e, t, n = 0, r = e.length) {
	if (r == n + 1) return [e[n]];
	let i = n + r >> 1;
	return Ea.merge(Oa(e, t, n, i), Oa(e, t, i, r), t);
}
function ka(e) {
	let t = 2e8, n = -2e8;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		t != 2e8 && (t = i.map(t, -1), n = i.map(n, 1)), i.forEach((e, r, i, a) => {
			t = Math.min(t, i), n = Math.max(n, a);
		});
	}
	return t == 2e8 ? null : {
		from: t,
		to: n
	};
}
function Aa(e) {
	let t = ka(e);
	if (!t) return null;
	let n = ka(e.map((e) => e.invert()).reverse());
	return {
		fromA: n.from,
		toA: n.to,
		fromB: t.from,
		toB: t.to
	};
}
function ja(e, t, n) {
	return n(e.fromB) == t.fromB && n(e.toB) == t.toB && Ma(e.deleted, t.deleted) && Ma(e.inserted, t.inserted);
}
function Ma(e, t) {
	if (e.length != t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n].length != t[n].length || e[n].data !== t[n].data) return !1;
	return !0;
}
// node_modules/.pnpm/@milkdown+plugin-diff@7.23.0/node_modules/@milkdown/plugin-diff/lib/index.js
function Na(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/plugin-diff",
		...t
	} }), e;
}
var Pa = 500;
function Fa(e = {}) {
	let t = /* @__PURE__ */ new WeakMap(), n = /* @__PURE__ */ new WeakMap();
	function r(e) {
		let n = t.get(e);
		if (n != null) return n;
		let r = e.attrs, i = r ? Object.keys(r).filter((e) => r[e] != null).sort() : [];
		if (i.length === 0) n = e.type.name;
		else {
			let t = {};
			for (let e of i) t[e] = r[e];
			n = `${e.type.name}:${JSON.stringify(t)}`;
		}
		return t.set(e, n), n;
	}
	return {
		encodeCharacter: (e, t) => {
			if (t.length === 0) return e;
			let i = n.get(t);
			return i ?? (i = t.map(r).join(","), n.set(t, i)), `${e}:${i}`;
		},
		encodeNodeStart: (t) => {
			let n = t.attrs;
			if (n && Object.keys(n).length > 0) {
				let r = e[t.type.name] ?? [], i = Object.keys(n).filter((e) => {
					if (r.includes(e)) return !1;
					let i = t.type.spec.attrs?.[e]?.default;
					return n[e] !== i;
				});
				if (i.length > 0) {
					let e = {};
					for (let t of i.sort()) e[t] = n[t];
					return `${t.type.name}:${JSON.stringify(e)}`;
				}
			}
			return t.type.name;
		},
		encodeNodeEnd: (e) => {
			let t = e.type.schema, n = t.cached.changeSetIDs || (t.cached.changeSetIDs = Object.create(null)), r = n[e.type.name];
			return r ?? (n[e.type.name] = r = Object.keys(t.nodes).indexOf(e.type.name) + 1), -r;
		},
		compareTokens: (e, t) => e === t
	};
}
function Ia(e, t, n) {
	let r = n.get(e);
	if (r != null) return r;
	let i = [String(t.encodeNodeStart(e))];
	if (e.isText) {
		let n = e.text;
		for (let r = 0; r < n.length; r++) i.push(":" + String(t.encodeCharacter(n.charCodeAt(r), e.marks)));
	} else e.content.forEach((e) => {
		i.push("/" + Ia(e, t, n));
	});
	i.push("\\" + String(t.encodeNodeEnd(e)));
	let a = i.join("");
	return n.set(e, a), a;
}
function La(e, t, n) {
	let r = [], i = 0;
	return e.content.forEach((e) => {
		r.push({
			node: e,
			offset: i,
			size: e.nodeSize,
			signature: Ia(e, n.encoder, n.sigCache)
		}), i += e.nodeSize;
	}), {
		node: e,
		contentStart: t,
		content: r
	};
}
function Ra(e, t) {
	let n = e.length, r = t.length, i = Array.from({ length: n + 1 }, () => Array.from({ length: r + 1 }, () => 0));
	for (let a = n - 1; a >= 0; a--) for (let n = r - 1; n >= 0; n--) e[a].signature === t[n].signature ? i[a][n] = i[a + 1][n + 1] + 1 : i[a][n] = Math.max(i[a + 1][n], i[a][n + 1]);
	let a = [], o = 0, s = 0;
	for (; o < n && s < r;) e[o].signature === t[s].signature ? (a.push([o, s]), o++, s++) : i[o + 1][s] >= i[o][s + 1] ? o++ : s++;
	return a;
}
function za(e, t) {
	if (e.type !== t.type) return !1;
	let n = e.type;
	return !(n.isTextblock || n.isAtom || n.spec.code === !0 || !n.isBlock);
}
function Ba(e, t, n) {
	return Ea.fromJSON({
		fromA: e.fromA + t,
		toA: e.toA + t,
		fromB: e.fromB + n,
		toB: e.toB + n,
		deleted: e.deleted.map((e) => ({
			length: e.length,
			data: e.data
		})),
		inserted: e.inserted.map((e) => ({
			length: e.length,
			data: e.data
		}))
	});
}
function Va(e, t, n) {
	let r = e.parent.copy(k.from(e.node)), i = t.parent.copy(k.from(t.node)), a = new Se(0, r.content.size, new te(i.content, 0, 0));
	return Da.create(r, void 0, n.encoder).addSteps(i, [a.getMap()], null).changes.map((n) => Ba(n, e.abs, t.abs));
}
function Ha(e, t) {
	let n = e.content;
	if (t < n.length) return e.contentStart + n[t].offset;
	if (t > 0) {
		let r = n[t - 1];
		return e.contentStart + r.offset + r.size;
	}
	return e.contentStart + e.node.content.size;
}
function Ua(e, t, n) {
	return Ea.fromJSON({
		fromA: t,
		toA: t + e.size,
		fromB: n,
		toB: n,
		deleted: [{
			length: e.size,
			data: null
		}],
		inserted: []
	});
}
function Wa(e, t, n) {
	return Ea.fromJSON({
		fromA: t,
		toA: t,
		fromB: n,
		toB: n + e.size,
		deleted: [],
		inserted: [{
			length: e.size,
			data: null
		}]
	});
}
function Ga(e, t, n, r, i) {
	let a = new Se(0, e.content.size, new te(t.content, 0, 0));
	return Da.create(e, void 0, i.encoder).addSteps(t, [a.getMap()], null).changes.map((e) => Ba(e, n, r));
}
function Ka(e, t, n, r, i) {
	if (e.childCount > Pa || t.childCount > Pa) return Ga(e, t, n, r, i);
	let a = La(e, n, i), o = La(t, r, i), s = Ra(a.content, o.content), c = [], l = 0, u = 0;
	for (let [e, t] of s) qa(a, o, {
		oldStart: l,
		oldEnd: e,
		newStart: u,
		newEnd: t
	}, i, c), l = e + 1, u = t + 1;
	return qa(a, o, {
		oldStart: l,
		oldEnd: a.content.length,
		newStart: u,
		newEnd: o.content.length
	}, i, c), c;
}
function qa(e, t, n, r, i) {
	let a = e.content, o = t.content, s = n.oldStart, c = n.newStart;
	for (; s < n.oldEnd || c < n.newEnd;) {
		let l = s < n.oldEnd ? a[s] : null, u = c < n.newEnd ? o[c] : null, d = l && u && l.node.type === u.node.type;
		if (l && u && d) i.push(...Ja(e, t, l, u, r)), s++, c++;
		else if (l && (!u || !d)) {
			let n = e.contentStart + l.offset;
			i.push(Ua(l, n, Ha(t, c))), s++;
		} else if (u) {
			let n = t.contentStart + u.offset;
			i.push(Wa(u, Ha(e, s), n)), c++;
		}
	}
}
function Ja(e, t, n, r, i) {
	let a = e.contentStart + n.offset, o = t.contentStart + r.offset;
	return za(n.node, r.node) && Ya(n.node, r.node, i.encoder) ? Ka(n.node, r.node, a + 1, o + 1, i) : Va({
		node: n.node,
		parent: e.node,
		abs: a
	}, {
		node: r.node,
		parent: t.node,
		abs: o
	}, i);
}
function Ya(e, t, n) {
	return n.encodeNodeStart(e) === n.encodeNodeStart(t);
}
function Xa(e, t, n, r, i) {
	let a = e.resolve(n), o = e.resolve(r), s = t.resolve(n), c = t.resolve(r), l = a.sharedDepth(r);
	if (s.sharedDepth(r) !== l) throw RangeError(`computeDocDiff: range [${n}, ${r}) resolves to different sharedDepth in old and new docs`);
	for (let e = 0; e <= l; e++) {
		if (i.encodeNodeStart(a.node(e)) !== i.encodeNodeStart(s.node(e))) throw RangeError(`computeDocDiff: ancestor at depth ${e} differs in type or non-ignored attrs along the path to the shared ancestor`);
		if (a.start(e) !== s.start(e)) throw RangeError(`computeDocDiff: ancestor at depth ${e} starts at different absolute positions in old and new docs (content before the range differs in size)`);
	}
	let u = a.node(l);
	if (u.isTextblock) throw RangeError(`computeDocDiff: range [${n}, ${r}) lands inside a textblock; widen the range to a block boundary`);
	if (a.depth !== l || o.depth !== l || s.depth !== l || c.depth !== l) throw RangeError(`computeDocDiff: range [${n}, ${r}) endpoints must be aligned to child boundaries of the shared ancestor`);
	let d = s.node(l), f = a.start(l), p = n - f, m = r - f;
	return {
		oldCut: u.copy(u.content.cut(p, m)),
		newCut: d.copy(d.content.cut(p, m)),
		cutAbsStart: n
	};
}
function Za(e, t, n) {
	let r = Fa(n?.ignoreAttrs), i = {
		encoder: r,
		sigCache: /* @__PURE__ */ new WeakMap()
	}, a = e.content.size, o = t.content.size, s = n?.range;
	if (s == null) return Ka(e, t, 0, 0, i);
	let c = Math.min(a, o), l = Math.max(0, Math.min(s.from ?? 0, c)), u = Math.max(l, Math.min(s.to ?? c, c));
	if (l === u) return [];
	if (l === 0 && u === c && a === o) return Ka(e, t, 0, 0, i);
	let d = Xa(e, t, l, u, r);
	return Ka(d.oldCut, d.newCut, d.cutAbsStart, d.cutAbsStart, i);
}
var Qa = z({ ignoreAttrs: { heading: ["id"] } }, "diffConfig");
Na(Qa, {
	displayName: "Ctx<diffConfig>",
	group: "Diff"
});
var X = new L("MILKDOWN_DIFF");
function $a(e, t, n) {
	let r = Za(e, t.newDoc, n);
	return {
		...t,
		changes: r
	};
}
function eo(e, t) {
	return t.some((t) => e.fromB < t.toB && e.toB > t.fromB);
}
function to(e) {
	return e.changes.filter((t) => !eo(t, e.rejectedRanges));
}
Na(V((e) => {
	let t = e.get(Qa.key);
	return new P({
		key: X,
		state: {
			init: () => null,
			apply(e, n, r, i) {
				let a = e.getMeta(X);
				if (!n) {
					if (a?.type === "start") {
						let e = Za(i.doc, a.newDoc, { ignoreAttrs: t.ignoreAttrs });
						return {
							newDoc: a.newDoc,
							changes: e,
							rejectedRanges: [],
							active: !0
						};
					}
					return null;
				}
				let o = n;
				if (e.docChanged && o.active && (o = $a(i.doc, o, { ignoreAttrs: t.ignoreAttrs })), !a) return o;
				let s;
				switch (a.type) {
					case "start": {
						let e = Za(i.doc, a.newDoc, { ignoreAttrs: t.ignoreAttrs });
						return {
							newDoc: a.newDoc,
							changes: e,
							rejectedRanges: [],
							active: !0
						};
					}
					case "accept":
					case "acceptRange":
						s = o;
						break;
					case "reject":
						s = {
							...o,
							rejectedRanges: [...o.rejectedRanges, {
								fromB: a.fromB,
								toB: a.toB
							}]
						};
						break;
					case "rejectRange":
						s = {
							...o,
							rejectedRanges: [...o.rejectedRanges, {
								fromB: a.range.fromB,
								toB: a.range.toB
							}]
						};
						break;
					case "acceptAll":
					case "clear": return null;
					default: return o;
				}
				return s.active && to(s).length === 0 ? null : s;
			}
		},
		filterTransaction(e, t) {
			return !X.getState(t)?.active || e.getMeta(X) ? !0 : !e.docChanged;
		}
	});
}), {
	displayName: "Prose<diff>",
	group: "Diff"
});
function no(e, t) {
	let n = to(t);
	for (let r = n.length - 1; r >= 0; r--) {
		let i = n[r], a = t.newDoc.slice(i.fromB, i.toB);
		e = e.replace(i.fromA, i.toA, a);
	}
	return e;
}
Na(B("StartDiffReview", (e) => (t) => (n, r) => {
	if (t == null) return !1;
	let i = e.get(C)(t);
	return i ? (r && r(n.tr.setMeta(X, {
		type: "start",
		newDoc: i
	})), !0) : !1;
}), {
	displayName: "Command<startDiffReview>",
	group: "Diff"
});
var ro = B("StartDiffReviewFromDoc", () => (e) => (t, n) => !e || e.type !== t.doc.type ? !1 : (n && n(t.tr.setMeta(X, {
	type: "start",
	newDoc: e
})), !0));
Na(ro, {
	displayName: "Command<startDiffReviewFromDoc>",
	group: "Diff"
}), Na(B("AcceptDiffChunk", () => (e) => (t, n) => {
	if (e == null) return !1;
	let r = X.getState(t);
	if (!r) return !1;
	let i = to(r)[e];
	if (!i) return !1;
	if (n) {
		let a = r.newDoc.slice(i.fromB, i.toB), o = t.tr.replace(i.fromA, i.toA, a);
		o = o.setMeta(X, {
			type: "accept",
			changeIndex: e
		}), n(o);
	}
	return !0;
}), {
	displayName: "Command<acceptDiffChunk>",
	group: "Diff"
}), Na(B("RejectDiffChunk", () => (e) => (t, n) => {
	if (e == null) return !1;
	let r = X.getState(t);
	if (!r) return !1;
	let i = to(r)[e];
	return i ? (n && n(t.tr.setMeta(X, {
		type: "reject",
		fromB: i.fromB,
		toB: i.toB
	})), !0) : !1;
}), {
	displayName: "Command<rejectDiffChunk>",
	group: "Diff"
}), Na(B("AcceptDiffRange", () => (e) => (t, n) => {
	if (!e) return !1;
	let r = X.getState(t);
	if (!r) return !1;
	if (n) {
		let i = r.newDoc.slice(e.fromB, e.toB), a = t.tr.replace(e.fromA, e.toA, i);
		a = a.setMeta(X, {
			type: "acceptRange",
			range: e
		}), n(a);
	}
	return !0;
}), {
	displayName: "Command<acceptDiffRange>",
	group: "Diff"
}), Na(B("RejectDiffRange", () => (e) => (t, n) => !e || !X.getState(t) ? !1 : (n && n(t.tr.setMeta(X, {
	type: "rejectRange",
	range: e
})), !0)), {
	displayName: "Command<rejectDiffRange>",
	group: "Diff"
}), Na(B("AcceptAllDiffs", () => () => (e, t) => {
	let n = X.getState(e);
	return n ? (t && t((n.rejectedRanges.length === 0 ? e.tr.replaceWith(0, e.doc.content.size, n.newDoc.content) : no(e.tr, n)).setMeta(X, { type: "acceptAll" })), !0) : !1;
}), {
	displayName: "Command<acceptAllDiffs>",
	group: "Diff"
}), Na(B("ClearDiffReview", () => () => (e, t) => X.getState(e) ? (t && t(e.tr.setMeta(X, { type: "clear" })), !0) : !1), {
	displayName: "Command<clearDiffReview>",
	group: "Diff"
});
// node_modules/.pnpm/@milkdown+plugin-streaming@7.23.0/node_modules/@milkdown/plugin-streaming/lib/index.js
function io(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/plugin-streaming",
		...t
	} }), e;
}
var ao = z({
	throttleMs: 100,
	scrollFollow: !0,
	diffReviewOnEnd: !1,
	ignoreAttrs: { heading: ["id"] }
}, "streamingConfig");
io(ao, {
	displayName: "Ctx<streamingConfig>",
	group: "Streaming"
});
function oo(e, t, n) {
	let r = go(e.get(C), n);
	if (!r) return {
		tr: t,
		newDoc: null
	};
	let i = e.get(ao.key).ignoreAttrs, a = Za(t.doc, r, i ? { ignoreAttrs: i } : void 0);
	for (let e = a.length - 1; e >= 0; e--) {
		let n = a[e], i = r.slice(n.fromB, n.toB);
		t = t.replace(n.fromA, n.toA, i);
	}
	return {
		tr: t,
		newDoc: r
	};
}
function so(e) {
	if (e.parent.type.spec.code) return {
		type: "plain-text",
		preserveNewlines: !0
	};
	for (let t = e.depth; t > 0; t--) if (e.node(t).type.name === "table") return {
		type: "plain-text",
		preserveNewlines: !1
	};
	return e.depth >= 1 ? { type: "split-block" } : { type: "block" };
}
function co(e) {
	if (e.childCount === 0) return e;
	let t = e.lastChild;
	return t.type.name === "paragraph" && t.content.size === 0 ? e.cut(0, e.size - t.nodeSize) : e;
}
function lo(e, t, n) {
	let { insertPos: r, currentEndPos: i } = n, a = n.buffer.replace(/\r\n?/g, "\n");
	if (!a) return {
		tr: t,
		applied: !1,
		insertEndPos: i
	};
	let o = t.doc.content.size, s = Math.max(0, Math.min(r, o)), c = Math.max(s, Math.min(i, o)), l = t.doc.resolve(s), u = (e.get(ao.key).insertStrategy ?? so)(l), d = {
		ctx: e,
		tr: t,
		buffer: a,
		from: s,
		to: c,
		resolved: l
	};
	switch (u.type) {
		case "plain-text": return uo(d, u.preserveNewlines ?? !1);
		case "split-block": return vo(d);
		case "block": return yo(d);
	}
}
function uo({ tr: e, buffer: t, from: n, to: r }, i) {
	let a = i ? t : t.replace(/\n/g, " "), o = e.doc.type.schema.text(a);
	return e = e.replaceWith(n, r, o), {
		tr: e,
		applied: !0,
		insertEndPos: n + a.length
	};
}
var fo = /[*_~`[\\<]|https?:\/\/|www\.|[\w.+-]@\w|&[a-zA-Z#]/, po = /\$(?!\s)(?:[^$\n]*[^\s$])?\$(?!\d)/, mo = /:[\w+-]+:/;
function ho(e, t) {
	return !!(fo.test(t) || e.nodes.math_inline && po.test(t) || e.nodes.emoji && mo.test(t));
}
function go(e, t) {
	try {
		return e(t) ?? null;
	} catch {
		return null;
	}
}
function _o(e, t, n) {
	if (!n) return k.empty;
	if (!ho(t, n)) return k.from(t.text(n));
	let r = go(e.get(C), n)?.firstChild;
	if (r?.type.name !== "paragraph" || r.content.size === 0) return k.from(t.text(n));
	let i = r.content, a = /^[ \t]+/.exec(n)?.[0];
	a && (i = k.from(t.text(a)).append(i));
	let o = /[ \t]+$/.exec(n)?.[0];
	return o && (i = i.append(k.from(t.text(o)))), i;
}
function vo({ ctx: e, tr: t, buffer: n, from: r, to: i, resolved: a }) {
	let o = t.doc.type.schema, s = n.indexOf("\n");
	if (s < 0) {
		let a = _o(e, o, n);
		return t = t.replaceWith(r, i, a), {
			tr: t,
			applied: !0,
			insertEndPos: r + a.size
		};
	}
	let c = n.substring(0, s), l = n.substring(s + 1), u = e.get(C), d = l.trim() ? go(u, l) : null, f = d ? co(d.content) : k.empty;
	if (f.childCount === 0) {
		let a = _o(e, o, n.replace(/\n/g, " "));
		return t = t.replaceWith(r, i, a), {
			tr: t,
			applied: !0,
			insertEndPos: r + a.size
		};
	}
	let p = a.depth, m = _o(e, o, c);
	for (let e = p; e > 0; e--) m = k.from(a.node(e).copy(m));
	let h = m.append(f), g = new te(h, p, 0), _ = t.doc.content.size, v = t.doc.resolve(Math.min(i, _)), y = i;
	p > 0 && v.depth === p && v.parentOffset === v.parent.content.size && (y = v.after(p)), t = t.replace(r, y, g);
	let b = h.size - p;
	return {
		tr: t,
		applied: !0,
		insertEndPos: r + b
	};
}
function yo({ ctx: e, tr: t, buffer: n, from: r, to: i }) {
	let a = go(e.get(C), n);
	if (!a) return {
		tr: t,
		applied: !1,
		insertEndPos: i
	};
	let o = co(a.content);
	return o.size === 0 ? {
		tr: t,
		applied: !1,
		insertEndPos: i
	} : (t = t.replace(r, i, new te(o, 0, 0)), {
		tr: t,
		applied: !0,
		insertEndPos: r + o.size
	});
}
function bo(e, t, n) {
	if (n.insertPos != null) {
		let r = n.insertPos, i = lo(e, t, {
			buffer: n.buffer,
			insertPos: r,
			currentEndPos: n.insertEndPos ?? r
		});
		return {
			tr: i.tr,
			newDoc: i.applied ? i.tr.doc : null,
			insertEndPos: i.insertEndPos
		};
	}
	return oo(e, t, n.buffer);
}
var Z = new L("MILKDOWN_STREAMING");
function xo(e, t) {
	if (!e && t?.type !== "start") return null;
	if (!t) return e;
	switch (t.type) {
		case "start": return {
			buffer: "",
			originalDoc: t.originalDoc,
			active: !0,
			lastApplyTime: t.lastApplyTime,
			insertPos: t.insertPos ?? null,
			insertEndPos: t.insertEndPos ?? t.insertPos ?? null
		};
		case "push": return e ? {
			...e,
			buffer: e.buffer + t.token
		} : null;
		case "apply": return e ? {
			...e,
			lastApplyTime: t.lastApplyTime,
			insertEndPos: t.insertEndPos ?? e.insertEndPos
		} : null;
		case "end":
		case "abort": return null;
		default: return e;
	}
}
io(V((e) => {
	let t = e.get(ao.key);
	return new P({
		key: Z,
		state: {
			init: () => null,
			apply(e, t) {
				return xo(t, e.getMeta(Z));
			}
		},
		filterTransaction(e, t) {
			return !Z.getState(t)?.active || e.getMeta(Z) ? !0 : !e.docChanged;
		},
		view() {
			return So(e, t);
		}
	});
}), {
	displayName: "Prose<streaming>",
	group: "Streaming"
});
function So(e, t) {
	let n = null, r = -1, i = null;
	function a() {
		if (!i) return;
		let n = Z.getState(i.state);
		if (!n?.active || n.buffer.length === r) return;
		r = n.buffer.length;
		let a = bo(e, i.state.tr, n);
		if (!a.newDoc) return;
		let o = a.tr;
		(o.docChanged || a.insertEndPos != null) && (o = o.setMeta(Z, {
			type: "apply",
			lastApplyTime: Date.now(),
			insertEndPos: a.insertEndPos
		}), t.scrollFollow && (o = o.scrollIntoView()), i.dispatch(o));
	}
	function o() {
		n != null && clearTimeout(n), n = setTimeout(a, t.throttleMs);
	}
	return {
		update(e) {
			i = e;
			let s = Z.getState(e.state);
			s?.active ? s.buffer.length !== r && (Date.now() - s.lastApplyTime >= t.throttleMs ? a() : o()) : (n != null && (clearTimeout(n), n = null), r = -1);
		},
		destroy() {
			n != null && (clearTimeout(n), n = null), i = null;
		}
	};
}
var Co = B("StartStreaming", () => (e) => (t, n) => {
	if (Z.getState(t)?.active) return !1;
	if (n) {
		let r, i;
		if (e?.insertAt != null) {
			if (e.insertAt === "selection") {
				if (r = t.selection.from, i = t.selection.to, t.selection.empty) {
					let e = t.doc.resolve(r);
					e.parent.isTextblock && !e.parent.type.spec.code && e.parent.content.size === 0 && e.depth === 1 && (r = e.before(e.depth), i = e.after(e.depth));
				}
			} else {
				let n = e.insertAt === "cursor" ? t.selection.head : e.insertAt;
				if (!Number.isFinite(n)) return !1;
				r = Math.max(0, Math.min(Math.round(n), t.doc.content.size));
				let a = t.doc.resolve(r);
				a.parent.isTextblock && !a.parent.type.spec.code && a.parent.content.size === 0 && a.depth === 1 && (r = a.before(a.depth), i = a.after(a.depth));
			}
		}
		n(t.tr.setMeta(Z, {
			type: "start",
			originalDoc: t.doc,
			insertPos: r,
			insertEndPos: i,
			lastApplyTime: Date.now()
		}));
	}
	return !0;
});
io(Co, {
	displayName: "Command<startStreaming>",
	group: "Streaming"
});
var wo = B("PushChunk", () => (e) => (t, n) => e == null || !Z.getState(t)?.active ? !1 : (n && n(t.tr.setMeta(Z, {
	type: "push",
	token: e
})), !0));
io(wo, {
	displayName: "Command<pushChunk>",
	group: "Streaming"
});
var To = B("EndStreaming", (e) => (t) => (n, r) => {
	let i = Z.getState(n);
	if (!i?.active) return !1;
	if (r) {
		let a = e.get(ao.key), o = t?.diffReview ?? a.diffReviewOnEnd, s = bo(e, n.tr, i), c = s.tr;
		if (c = c.setMeta(Z, { type: "end" }), o && s.newDoc) {
			let t = c.doc;
			c = c.replace(0, c.doc.content.size, new te(i.originalDoc.content, 0, 0)), r(c);
			try {
				e.get(M).call(ro.key, t);
			} catch (e) {
				console.warn("[milkdown/streaming] diff review handoff skipped:", e);
			}
			return !0;
		}
		r(c);
	}
	return !0;
});
io(To, {
	displayName: "Command<endStreaming>",
	group: "Streaming"
});
var Eo = B("AbortStreaming", (e) => (t) => (n, r) => {
	let i = Z.getState(n);
	if (!i?.active) return !1;
	if (r) {
		let a = t?.keep ?? !1, o = n.tr;
		o = a ? bo(e, o, i).tr : o.replace(0, n.doc.content.size, new te(i.originalDoc.content, 0, 0)), o = o.setMeta(Z, { type: "abort" }), r(o);
	}
	return !0;
});
io(Eo, {
	displayName: "Command<abortStreaming>",
	group: "Streaming"
}), I([], "FeaturesCtx"), I({}, "CrepeCtx");
function Do(e) {
	return e.use("FeaturesCtx");
}
function Oo(e) {
	return (t) => {
		Do(t).update((t) => t.includes(e) ? t : [...t, e]);
	};
}
var ko = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(ko || {}), Ao = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      fill=\"currentColor\"\n      d=\"M19 9l1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25zm0 14l1.25-2.75L23 19l-2.75-1.25L19 15l-1.25 2.75L15 19l2.75 1.25zM9 20l3-6.5L18 10l-6-3.5L9 0L6 6.5L0 10l6 3.5z\"\n      transform=\"translate(3 3) scale(0.75)\"\n    />\n  </svg>\n", jo = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M8.85758 18.625C8.4358 18.625 8.07715 18.4772 7.78163 18.1817C7.48613 17.8862 7.33838 17.5275 7.33838 17.1058V6.8942C7.33838 6.47242 7.48613 6.11377 7.78163 5.81825C8.07715 5.52275 8.4358 5.375 8.85758 5.375H12.1999C13.2191 5.375 14.1406 5.69231 14.9643 6.32693C15.788 6.96154 16.1999 7.81603 16.1999 8.89038C16.1999 9.63779 16.0194 10.2471 15.6585 10.7183C15.2976 11.1894 14.9088 11.5314 14.4922 11.7442C15.005 11.9211 15.4947 12.2708 15.9614 12.7933C16.428 13.3157 16.6614 14.0192 16.6614 14.9038C16.6614 16.182 16.1902 17.1217 15.2479 17.723C14.3056 18.3243 13.3563 18.625 12.3999 18.625H8.85758ZM9.4883 16.6327H12.3191C13.1063 16.6327 13.6627 16.4141 13.9884 15.9769C14.314 15.5397 14.4768 15.1205 14.4768 14.7192C14.4768 14.3179 14.314 13.8987 13.9884 13.4615C13.6627 13.0243 13.0909 12.8057 12.273 12.8057H9.4883V16.6327ZM9.4883 10.875H12.0826C12.6903 10.875 13.172 10.7013 13.5278 10.3539C13.8836 10.0064 14.0615 9.59037 14.0615 9.10575C14.0615 8.59035 13.8733 8.16918 13.497 7.84225C13.1207 7.51533 12.6595 7.35188 12.1133 7.35188H9.4883V10.875Z\"\n    />\n  </svg>\n", Mo = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <g clip-path=\"url(#clip0_977_8081)\">\n      <path\n        d=\"M9.4 16.6L4.8 12L9.4 7.4L8 6L2 12L8 18L9.4 16.6ZM14.6 16.6L19.2 12L14.6 7.4L16 6L22 12L16 18L14.6 16.6Z\"\n      />\n    </g>\n    <defs>\n      <clipPath id=\"clip0_977_8081\">\n        <rect width=\"24\" height=\"24\" />\n      </clipPath>\n    </defs>\n  </svg>\n", No = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M6.29811 18.625C6.04505 18.625 5.83115 18.5375 5.65641 18.3626C5.48166 18.1877 5.39429 17.9736 5.39429 17.7203C5.39429 17.467 5.48166 17.2532 5.65641 17.0788C5.83115 16.9045 6.04505 16.8173 6.29811 16.8173H9.21159L12.452 7.18265H9.53851C9.28545 7.18265 9.07155 7.0952 8.89681 6.9203C8.72206 6.7454 8.63469 6.5313 8.63469 6.278C8.63469 6.02472 8.72206 5.81089 8.89681 5.63652C9.07155 5.46217 9.28545 5.375 9.53851 5.375H16.8847C17.1377 5.375 17.3516 5.46245 17.5264 5.63735C17.7011 5.81225 17.7885 6.02634 17.7885 6.27962C17.7885 6.53293 17.7011 6.74676 17.5264 6.92113C17.3516 7.09548 17.1377 7.18265 16.8847 7.18265H14.2789L11.0385 16.8173H13.6443C13.8973 16.8173 14.1112 16.9048 14.286 17.0797C14.4607 17.2546 14.5481 17.4687 14.5481 17.722C14.5481 17.9752 14.4607 18.1891 14.286 18.3634C14.1112 18.5378 13.8973 18.625 13.6443 18.625H6.29811Z\"\n    />\n  </svg>\n", Po = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M17.0385 19.5003V16.5388H14.0769V15.0388H17.0385V12.0773H18.5384V15.0388H21.5V16.5388H18.5384V19.5003H17.0385ZM10.8077 16.5388H7.03845C5.78282 16.5388 4.7125 16.0963 3.8275 15.2114C2.9425 14.3266 2.5 13.2564 2.5 12.0009C2.5 10.7454 2.9425 9.67504 3.8275 8.78979C4.7125 7.90454 5.78282 7.46191 7.03845 7.46191H10.8077V8.96186H7.03845C6.1987 8.96186 5.48235 9.25834 4.8894 9.85129C4.29645 10.4442 3.99998 11.1606 3.99998 12.0003C3.99998 12.8401 4.29645 13.5564 4.8894 14.1494C5.48235 14.7423 6.1987 15.0388 7.03845 15.0388H10.8077V16.5388ZM8.25 12.7503V11.2504H15.75V12.7503H8.25ZM21.5 12.0003H20C20 11.1606 19.7035 10.4442 19.1106 9.85129C18.5176 9.25834 17.8013 8.96186 16.9615 8.96186H13.1923V7.46191H16.9615C18.2171 7.46191 19.2875 7.90441 20.1725 8.78939C21.0575 9.67439 21.5 10.7447 21.5 12.0003Z\"\n    />\n  </svg>\n", Fo = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M3.25 13.7404C3.0375 13.7404 2.85938 13.6684 2.71563 13.5246C2.57188 13.3808 2.5 13.2026 2.5 12.99C2.5 12.7774 2.57188 12.5993 2.71563 12.4558C2.85938 12.3122 3.0375 12.2404 3.25 12.2404H20.75C20.9625 12.2404 21.1406 12.3123 21.2843 12.4561C21.4281 12.5999 21.5 12.7781 21.5 12.9907C21.5 13.2033 21.4281 13.3814 21.2843 13.525C21.1406 13.6686 20.9625 13.7404 20.75 13.7404H3.25ZM10.9423 10.2596V6.62495H6.5673C6.2735 6.62495 6.02377 6.52201 5.8181 6.31613C5.61245 6.11026 5.50963 5.86027 5.50963 5.56615C5.50963 5.27205 5.61245 5.02083 5.8181 4.8125C6.02377 4.60417 6.2735 4.5 6.5673 4.5H17.4423C17.7361 4.5 17.9858 4.60294 18.1915 4.80883C18.3971 5.01471 18.5 5.2647 18.5 5.5588C18.5 5.85292 18.3971 6.10413 18.1915 6.31245C17.9858 6.52078 17.7361 6.62495 17.4423 6.62495H13.0673V10.2596H10.9423ZM10.9423 15.7211H13.0673V18.4423C13.0673 18.7361 12.9643 18.9858 12.7584 19.1915C12.5526 19.3971 12.3026 19.5 12.0085 19.5C11.7144 19.5 11.4631 19.3962 11.2548 19.1887C11.0465 18.9811 10.9423 18.7291 10.9423 18.4327V15.7211Z\"\n    />\n  </svg>\n", Io = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"32\"\n    height=\"32\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      fill=\"currentColor\"\n      d=\"M7 19v-.808L13.096 12L7 5.808V5h10v1.25H9.102L14.727 12l-5.625 5.77H17V19z\"\n    />\n  </svg>\n", Lo = (e) => {
	throw TypeError(e);
}, Ro = (e, t, n) => t.has(e) || Lo("Cannot " + n), zo = (e, t, n) => (Ro(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Bo = (e, t, n) => t.has(e) ? Lo("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Vo = (e, t, n, r) => (Ro(e, t, "write to private field"), t.set(e, n), n), Ho, Uo, Wo = class {
	constructor() {
		Bo(this, Ho, []), this.clear = () => (Vo(this, Ho, []), this), Bo(this, Uo, (e) => {
			let t = {
				group: e,
				addItem: (n, r) => {
					let i = {
						...r,
						key: n
					};
					return e.items.push(i), t;
				},
				clear: () => (e.items = [], t)
			};
			return t;
		}), this.addGroup = (e, t) => {
			let n = {
				key: e,
				label: t,
				items: []
			};
			return zo(this, Ho).push(n), zo(this, Uo).call(this, n);
		}, this.getGroup = (e) => {
			let t = zo(this, Ho).find((t) => t.key === e);
			if (!t) throw Error(`Group with key ${e} not found`);
			return zo(this, Uo).call(this, t);
		}, this.build = () => zo(this, Ho);
	}
};
Ho = /* @__PURE__ */ new WeakMap(), Uo = /* @__PURE__ */ new WeakMap();
function Go(e, t) {
	return {
		slice: e,
		entry: t
	};
}
function Ko(e) {
	if (e === " " || e.toLowerCase() === "space") return {
		display: "Space",
		aria: " "
	};
	if (e.length === 1) {
		let t = e.toUpperCase();
		return {
			display: t,
			aria: t
		};
	}
	return {
		display: e,
		aria: e
	};
}
function qo(e, t) {
	let n = e.split(/-(?!$)/), r = n[n.length - 1] ?? "", i = n.slice(0, -1), a = !1, o = !1, s = !1, c = !1;
	for (let e of i) switch (e.toLowerCase()) {
		case "mod":
			t ? a = !0 : o = !0;
			break;
		case "meta":
		case "cmd":
		case "m":
			a = !0;
			break;
		case "ctrl":
		case "control":
		case "c":
			o = !0;
			break;
		case "alt":
		case "option":
		case "a":
			s = !0;
			break;
		case "shift":
		case "s": c = !0;
	}
	let l = Ko(r);
	return {
		display: t ? [
			o && "⌃",
			s && "⌥",
			c && "⇧",
			a && "⌘",
			l.display
		].filter(Boolean).join("") : [
			o && "Ctrl",
			s && "Alt",
			c && "Shift",
			a && "Meta",
			l.display
		].filter(Boolean).join("+"),
		aria: [
			a && "Meta",
			o && "Control",
			s && "Alt",
			c && "Shift",
			l.aria
		].filter(Boolean).join("+")
	};
}
function Jo(e, t) {
	if (!e.isInjected(t.slice)) return;
	let n = e.get(t.slice)[t.entry], r = n ? [n.shortcuts].flat()[0] : void 0;
	if (r) return qo(r, E.mac);
}
function Yo(e, t) {
	let n = e.get(N), r = e.get(S), { state: i } = n, a = r(i.doc), o = "";
	if (!i.selection.empty) {
		let { from: e, to: t } = i.selection, n = i.doc.slice(e, t), { schema: a } = i.doc.type, s = a.topNodeType.createAndFill(null, n.content);
		if (!s) {
			let e = a.nodes.paragraph?.createAndFill(null, n.content);
			e && (s = a.topNodeType.createAndFill(null, e));
		}
		o = s ? r(s) : i.doc.textBetween(e, t);
	}
	return {
		document: a,
		selection: o,
		instruction: t
	};
}
var Xo = z({
	provider: void 0,
	buildContext: void 0,
	diffReviewOnEnd: !0,
	onError: (e) => {
		console.error(`[milkdown/ai] [${e.code}]`, e);
	},
	aiIcon: void 0
}, "aiProviderConfig"), Zo = z({
	abortController: null,
	label: "",
	lastInstruction: "",
	lastLabel: void 0,
	lastFrom: -1,
	lastTo: -1,
	diffOwnedByAI: !1
}, "aiSession");
function Qo(e, t) {
	let n = e.get(Xo.key);
	try {
		n.onError(t);
	} catch (e) {
		console.error("[milkdown/ai] onError handler failed:", e);
	}
}
function $o(e) {
	let t = e.get(Zo.key);
	e.set(Zo.key, {
		...t,
		abortController: null,
		label: ""
	});
}
async function es(e, t, n, r) {
	try {
		let i = t(n, r.signal), a = e.get(M);
		for await (let e of i) {
			if (r.signal.aborted) break;
			a.call(wo.key, e);
		}
		if (r.signal.aborted) return;
		let o = e.get(Xo.key);
		if (o.diffReviewOnEnd) {
			let t = e.get(Zo.key);
			e.set(Zo.key, {
				...t,
				diffOwnedByAI: !0
			});
		}
		let s = a.call(To.key, { diffReview: o.diffReviewOnEnd });
		if (o.diffReviewOnEnd && !s) {
			let t = e.get(Zo.key);
			e.set(Zo.key, {
				...t,
				diffOwnedByAI: !1
			});
		}
	} catch (t) {
		if (r.signal.aborted) return;
		Qo(e, Te(t)), e.get(M).call(Eo.key, { keep: !1 });
	} finally {
		e.get(Zo.key).abortController === r && $o(e);
	}
}
B("RunAI", (e) => (t) => (n, r) => {
	if (!t?.instruction) return !1;
	let i = e.get(Xo.key);
	if (!i.provider || e.get(Zo.key).abortController || Z.getState(n)?.active || X.getState(n)?.active) return !1;
	if (!r) return !0;
	let a = new AbortController(), { from: o, to: s } = n.selection;
	e.set(Zo.key, {
		abortController: a,
		label: t.label ?? "",
		lastInstruction: t.instruction,
		lastLabel: t.label,
		lastFrom: o,
		lastTo: s,
		diffOwnedByAI: !1
	});
	let c = e.get(M), l = n.selection.empty ? "cursor" : "selection";
	if (!c.call(Co.key, { insertAt: l })) return $o(e), !1;
	let u;
	try {
		u = (i.buildContext ?? Yo)(e, t.instruction);
	} catch (t) {
		return Qo(e, ue(t)), c.call(Eo.key, { keep: !1 }), $o(e), !1;
	}
	return es(e, i.provider, u, a), !0;
}), B("AbortAI", (e) => (t) => (n, r) => {
	let i = e.get(Zo.key);
	return r ? i.abortController ? (i.abortController.abort(), $o(e), Z.getState(n)?.active && e.get(M).call(Eo.key, t), !0) : !1 : !!i.abortController;
});
function ts(e, t) {
	let n = t.trim();
	if (!n) return [e];
	let r = e.toLowerCase(), i = n.toLowerCase(), a = r.indexOf(i);
	return a === -1 ? [e] : [
		e.slice(0, a),
		U("mark", null, e.slice(a, a + n.length)),
		e.slice(a + n.length)
	];
}
wt({
	props: {
		placeholder: {
			type: Object,
			required: !0
		},
		resetSignal: {
			type: Object,
			required: !0
		},
		suggestions: {
			type: Object,
			required: !0
		},
		chrome: {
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
	setup({ placeholder: e, resetSignal: t, suggestions: n, chrome: r, onConfirm: i, onCancel: a }) {
		let o = H(""), s = H({ kind: "main" }), c = H(0), l = H(null), u = H(null), d = `ai-instruction-list-${Math.random().toString(36).slice(2, 9)}`, f = (e) => `${d}-opt-${e}`, p = `ai-instruction-input-${Math.random().toString(36).slice(2, 9)}`;
		gt(t, () => {
			o.value = "", s.value = { kind: "main" }, c.value = 0;
		});
		let m = vt(() => {
			if (s.value.kind === "submenu") {
				let e = n.submenus[s.value.id];
				return e ? e.items.map(({ id: e, item: t }) => ({
					id: e,
					icon: t.icon,
					label: t.label,
					hasSubmenu: !1,
					prompt: {
						text: t.prompt,
						streamingLabel: t.streamingLabel
					}
				})) : [];
			}
			return n.main.map((e) => e.kind === "item" ? {
				id: e.id,
				icon: e.item.icon,
				label: e.item.label,
				hasSubmenu: !1,
				prompt: {
					text: e.item.prompt,
					streamingLabel: e.item.streamingLabel
				}
			} : {
				id: e.id,
				icon: e.def.icon,
				label: e.def.label,
				hasSubmenu: !0
			});
		}), h = vt(() => s.value.kind === "submenu" ? n.submenus[s.value.id]?.def ?? null : null), g = vt(() => {
			let e = o.value.trim().toLowerCase();
			return e ? m.value.filter((t) => t.label.toLowerCase().includes(e)) : m.value;
		}), _ = vt(() => o.value.trim().length > 0), v = vt(() => g.value.length + +!!_.value);
		gt([
			g,
			s,
			_
		], () => {
			c.value = _.value ? g.value.length : 0;
		});
		let y = () => {
			ht(() => l.value?.focus());
		}, b = (e) => {
			s.value = {
				kind: "submenu",
				id: e
			}, o.value = "", c.value = 0, y();
		}, x = () => {
			s.value = { kind: "main" }, o.value = "", c.value = 0, y();
		}, S = (e) => {
			e.hasSubmenu ? b(e.id) : e.prompt && (i(e.prompt.text, e.prompt.streamingLabel), o.value = "");
		}, C = () => {
			let e = o.value.trim();
			e && (i(e), o.value = "");
		}, w = () => {
			let e = c.value, t = g.value;
			e < t.length ? S(t[e]) : _.value && C();
		}, T = () => {
			ht(() => {
				let e = u.value;
				e && e.querySelector(`[data-index="${c.value}"]`)?.scrollIntoView({ block: "nearest" });
			});
		}, E = (e) => {
			if (e.stopPropagation(), e.key === "ArrowDown") {
				if (e.preventDefault(), v.value === 0) return;
				c.value = (c.value + 1) % v.value, T();
			} else if (e.key === "ArrowUp") {
				if (e.preventDefault(), v.value === 0) return;
				c.value = (c.value - 1 + v.value) % v.value, T();
			} else e.key === "Enter" ? (e.preventDefault(), w()) : e.key === "Escape" ? (e.preventDefault(), s.value.kind === "submenu" ? x() : a()) : e.key === "Backspace" && o.value === "" && s.value.kind === "submenu" && (e.preventDefault(), x());
		}, D = (e) => {
			e.preventDefault();
		};
		return () => {
			let t = g.value, n = _.value, i = h.value;
			return /* @__PURE__ */ U("div", { class: "ai-instruction" }, /* @__PURE__ */ U("div", { class: "ai-instruction-input" }, /* @__PURE__ */ U("span", { class: "ai-instruction-input-prefix" }, /* @__PURE__ */ U(qe, { icon: r.aiIcon })), /* @__PURE__ */ U("input", {
				ref: l,
				id: p,
				class: "ai-instruction-input-field",
				role: "combobox",
				"aria-expanded": "true",
				"aria-autocomplete": "list",
				"aria-controls": d,
				"aria-activedescendant": v.value > 0 ? f(c.value) : void 0,
				placeholder: i ? i.searchPlaceholder : e.value,
				value: o.value,
				onInput: (e) => {
					o.value = e.target.value;
				},
				onKeydown: E
			}), /* @__PURE__ */ U("button", {
				type: "button",
				class: "ai-instruction-submit",
				"aria-label": r.submitButtonLabel,
				disabled: !n,
				onMousedown: D,
				onClick: C
			}, /* @__PURE__ */ U(qe, { icon: r.sendIcon }))), /* @__PURE__ */ U("div", {
				class: "ai-instruction-list",
				ref: u,
				id: d,
				role: "listbox",
				"aria-label": r.listboxLabel
			}, i && /* @__PURE__ */ U("button", {
				type: "button",
				class: "ai-instruction-back",
				onMousedown: D,
				onClick: x
			}, /* @__PURE__ */ U("span", {
				class: "ai-instruction-back-icon",
				"aria-hidden": "true"
			}, /* @__PURE__ */ U(qe, { icon: r.chevronLeftIcon })), /* @__PURE__ */ U("span", null, i.title)), t.length > 0 && /* @__PURE__ */ U("div", { class: "ai-instruction-section" }, /* @__PURE__ */ U("div", { class: "ai-instruction-section-header" }, r.suggestionsHeaderLabel), t.map((e, t) => /* @__PURE__ */ U("div", {
				key: e.id,
				id: f(t),
				"data-index": t,
				role: "option",
				"aria-selected": t === c.value,
				class: ["ai-instruction-item", t === c.value ? "active" : ""],
				onMousedown: D,
				onClick: () => S(e),
				onPointerenter: () => {
					c.value = t;
				}
			}, /* @__PURE__ */ U("span", { class: "ai-instruction-item-icon" }, /* @__PURE__ */ U(qe, { icon: e.icon })), /* @__PURE__ */ U("span", { class: "ai-instruction-item-label" }, ts(e.label, o.value)), e.hasSubmenu && /* @__PURE__ */ U("span", { class: "ai-instruction-item-arrow" }, /* @__PURE__ */ U(qe, { icon: r.chevronRightIcon }))))), n && /* @__PURE__ */ U("div", { class: "ai-instruction-section" }, /* @__PURE__ */ U("div", { class: "ai-instruction-section-header" }, r.sendAsPromptHeaderLabel), /* @__PURE__ */ U("div", {
				id: f(t.length),
				"data-index": t.length,
				role: "option",
				"aria-selected": c.value === t.length,
				class: [
					"ai-instruction-item",
					"ai-instruction-item-prompt",
					c.value === t.length ? "active" : ""
				],
				onMousedown: D,
				onClick: C,
				onPointerenter: () => {
					c.value = t.length;
				}
			}, /* @__PURE__ */ U("span", { class: "ai-instruction-item-icon" }, /* @__PURE__ */ U(qe, { icon: r.sendPromptIcon })), /* @__PURE__ */ U("span", { class: "ai-instruction-item-label" }, r.sendAsPromptLabel, " ", /* @__PURE__ */ U("span", { class: "ai-instruction-item-quote" }, "\"", o.value, "\"")), /* @__PURE__ */ U("span", { class: "ai-instruction-item-shortcut" }, /* @__PURE__ */ U(qe, { icon: r.enterKeyIcon }))))));
		};
	}
});
var ns = z({ show: () => {} }, "aiInstructionTooltipAPI");
Ke("CREPE_AI_INSTRUCTION");
var rs = "math_inline", is = "ToggleLatex";
function as(e, t) {
	var n;
	let r = new Wo();
	r.addGroup("formatting", "Formatting").addItem("bold", {
		icon: e?.boldIcon ?? jo,
		label: e?.boldLabel ?? "Bold",
		keymap: Go(dt.key, "ToggleBold"),
		active: (e) => e.get(M).call(nt.key, Ze.type(e)),
		onRun: (e) => {
			e.get(M).call(rt.key);
		}
	}).addItem("italic", {
		icon: e?.italicIcon ?? No,
		label: e?.italicLabel ?? "Italic",
		keymap: Go(ot.key, "ToggleEmphasis"),
		active: (e) => e.get(M).call(nt.key, ct.type(e)),
		onRun: (e) => {
			e.get(M).call(Je.key);
		}
	}).addItem("strikethrough", {
		icon: e?.strikethroughIcon ?? Fo,
		label: e?.strikethroughLabel ?? "Strikethrough",
		keymap: Go(y.key, "ToggleStrikethrough"),
		active: (e) => e.get(M).call(nt.key, x.type(e)),
		onRun: (e) => {
			e.get(M).call(b.key);
		}
	});
	let i = r.addGroup("function", "Function");
	i.addItem("code", {
		icon: e?.codeIcon ?? Mo,
		label: e?.codeLabel ?? "Inline code",
		keymap: Go(st.key, "ToggleInlineCode"),
		active: (e) => e.get(M).call(nt.key, at.type(e)),
		onRun: (e) => {
			e.get(M).call(Xe.key);
		}
	});
	let a = t && Do(t).get();
	if (a?.includes(ko.Latex) && i.addItem("latex", {
		icon: e?.latexIcon ?? Io,
		label: e?.latexLabel ?? "Inline math",
		active: (e) => {
			let t = e.get(M), n = e.get(xe).nodes[rs];
			return t.call(tt.key, n);
		},
		onRun: (e) => {
			e.get(M).call(is);
		}
	}), i.addItem("link", {
		icon: e?.linkIcon ?? Po,
		label: e?.linkLabel ?? "Link",
		active: (e) => e.get(M).call(nt.key, Qe.type(e)),
		onRun: (e) => {
			e.get(M).call(u.key);
		}
	}), t && a?.includes(ko.AI)) {
		let n = t.get(Xo.key);
		n.provider && i.addItem("ai", {
			icon: e?.aiIcon ?? n.aiIcon ?? Ao,
			label: e?.aiLabel ?? "Ask AI",
			active: () => !1,
			onRun: (e) => {
				let t = e.get(ns.key), { from: n, to: r } = e.get(N).state.selection;
				t.show(n, r);
			}
		});
	}
	(n = e?.buildToolbar) == null || n.call(e, r);
	let o = r.build();
	if (t) for (let e of o) for (let n of e.items) {
		if (!n.keymap) continue;
		let e = Jo(t, n.keymap);
		e && (n.shortcut ??= e.display, n.ariaKeyshortcuts ??= e.aria);
	}
	return o;
}
var os = wt({
	props: {
		ctx: {
			type: Object,
			required: !0
		},
		hide: {
			type: Function,
			required: !0
		},
		show: {
			type: Object,
			required: !0
		},
		selection: {
			type: Object,
			required: !0
		},
		config: {
			type: Object,
			required: !1
		}
	},
	setup(e) {
		let { ctx: t, config: n } = e, r = (e) => (n) => {
			n.preventDefault(), t && e?.(t);
		};
		function i(n) {
			return e.selection.value, t.get(_e).status === Ee.Created && n(t);
		}
		let a = vt(() => as(n, t));
		function o(e) {
			if (e.label) return e.shortcut ? `${e.label} (${e.shortcut})` : e.label;
		}
		return () => /* @__PURE__ */ U(mt, null, a.value.map((e) => e.items.map((e) => /* @__PURE__ */ U("button", {
			type: "button",
			class: xt("toolbar-item", t && i(e.active) && "active"),
			"data-toolbar-item": e.key,
			title: o(e),
			"aria-label": e.label,
			"aria-keyshortcuts": e.ariaKeyshortcuts,
			onPointerdown: r(e.onRun)
		}, /* @__PURE__ */ U(qe, { icon: e.icon })))).reduce((e, t, n) => (n === 0 ? e.push(...t) : e.push(/* @__PURE__ */ U("div", { class: "divider" }), ...t), e), []));
	}
}), ss = (e) => {
	throw TypeError(e);
}, cs = (e, t, n) => t.has(e) || ss("Cannot " + n), Q = (e, t, n) => (cs(e, t, "read from private field"), n ? n.call(e) : t.get(e)), ls = (e, t, n) => t.has(e) ? ss("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), us = (e, t, n, r) => (cs(e, t, "write to private field"), t.set(e, n), n), ds, fs, ps, ms, hs, gs = Ke("CREPE_TOOLBAR"), _s = class {
	constructor(e, t, n) {
		ls(this, ds), ls(this, fs), ls(this, ps), ls(this, ms), ls(this, hs, H(!1)), this.update = (e, t) => {
			Q(this, ds).update(e, t), Q(this, ms).value = e.state.selection;
		}, this.destroy = () => {
			Q(this, ds).destroy(), Q(this, ps).unmount(), Q(this, fs).remove();
		}, this.hide = () => {
			Q(this, ds).hide();
		};
		let r = document.createElement("div");
		r.className = "milkdown-toolbar", us(this, ms, Tt(t.state.selection));
		let i = Ct(os, {
			ctx: e,
			hide: this.hide,
			config: n,
			selection: Q(this, ms),
			show: Q(this, hs)
		});
		i.mount(r), us(this, fs, r), us(this, ps, i), us(this, ds, new Ge({
			content: Q(this, fs),
			debounce: 20,
			offset: 10,
			shouldShow(e) {
				let { doc: t, selection: n } = e.state, { empty: i, from: a, to: o } = n, s = !t.textBetween(a, o).length && n instanceof R, c = !(n instanceof R), l = e.dom.getRootNode().activeElement, u = r.contains(l), d = !e.hasFocus() && !u, f = !e.editable;
				return !(d || c || i || s || f);
			}
		})), Q(this, ds).onShow = () => {
			Q(this, hs).value = !0;
		}, Q(this, ds).onHide = () => {
			Q(this, hs).value = !1;
		}, this.update(t);
	}
};
ds = /* @__PURE__ */ new WeakMap(), fs = /* @__PURE__ */ new WeakMap(), ps = /* @__PURE__ */ new WeakMap(), ms = /* @__PURE__ */ new WeakMap(), hs = /* @__PURE__ */ new WeakMap();
var vs = (e, t) => {
	e.config(Oo(ko.Toolbar)).config((e) => {
		e.set(gs.key, { view: (n) => new _s(e, n, t) });
	}).use(gs);
}, ys = "", bs = (e) => {
	ys = e;
}, xs = (e) => new URL(e, ys || document.baseURI).href;
function Ss(e, t = "") {
	let n = document.querySelector(`link[data-nowo-milkdown="${e}"]`);
	if (n) return n;
	let r = document.createElement("link");
	return r.rel = "stylesheet", r.href = new URL(e, ys || document.baseURI).href, r.dataset.nowoMilkdown = e, t && (r.nonce = t), document.head.append(r), r;
}
var Cs = "katex/katex.min.css", ws = { load: () => import("./chunks/katex-DYrbUC6w.js").then((e) => As(e.default ?? e)) }, Ts = /\\(?:def|gdef|edef|xdef|let|futurelet|newcommand|renewcommand|providecommand|global|long|csname|newenvironment|renewenvironment|DeclareMathOperator)(?![a-zA-Z])/, Es = /\\(?:left|begin|bgroup|begingroup)(?![a-zA-Z])|\\(?:right|end|egroup|endgroup)(?![a-zA-Z])|\\[\s\S]|[{}^_]/g;
function Ds(e) {
	if (e.length > 5e3 || Ts.test(e)) return !1;
	let t = 0, n = 0;
	for (let [r] of e.matchAll(Es)) if (r === "^" || r === "_") {
		if (++n > 200) return !1;
	} else if (r === "{" || /^\\(?:left|begin|bgroup|begingroup)$/.test(r)) {
		if (++t > 50) return !1;
	} else (r === "}" || /^\\(?:right|end|egroup|endgroup)$/.test(r)) && (t = Math.max(0, t - 1));
	return !0;
}
function Os(e = {}) {
	return {
		...e,
		trust: !1,
		macros: {},
		maxExpand: 500
	};
}
var ks = /* @__PURE__ */ new WeakSet();
function As(e) {
	if (ks.has(e)) return e;
	ks.add(e);
	let t = e.render.bind(e);
	e.render = (e, n, r) => {
		try {
			if (!Ds(e)) throw RangeError("formula too large");
			t(e, n, Os(r));
		} catch {
			n.textContent = e, n.setAttribute("data-math-error", "true");
		}
	};
	let n = e.renderToString?.bind(e);
	return n && (e.renderToString = (e, t) => {
		try {
			if (!Ds(e)) throw RangeError("formula too large");
			return n(e, Os(t));
		} catch {
			let t = document.createElement("span");
			return t.setAttribute("data-math-error", "true"), t.textContent = e, t.outerHTML;
		}
	}), e;
}
var js = {
	throwOnError: !1,
	trust: !1,
	strict: "ignore",
	maxExpand: 500,
	maxSize: 50,
	output: "htmlAndMathml"
};
async function Ms(e, t = {}) {
	let n = [...e.querySelectorAll("pre > code.language-mermaid")], r = [...e.querySelectorAll("[data-math]:not([data-math-rendered])")], i = n.map(async (e) => {
		let n = e.parentElement;
		try {
			let r = await Dt(e.textContent ?? "", t.nonce ?? "", t.dark === !0, t.diagramLabel ?? "Diagram", t.allowRemoteImages === !0), i = document.createElement("figure");
			i.className = "nowo-md-mermaid", i.append(r), n.replaceWith(i);
		} catch {
			n.classList.add("nowo-md-mermaid--error");
		}
	});
	r.length && (Ss(Cs, t.nonce ?? ""), i.push(ws.load().then((e) => {
		for (let t of r) {
			let n = t.textContent ?? "";
			try {
				if (!Ds(n)) throw RangeError("formula too large");
				e.render(n, t, {
					...js,
					macros: {},
					displayMode: t.dataset.math === "block"
				});
			} catch {
				t.textContent = n, t.dataset.mathError = "true";
			}
			t.dataset.mathRendered = "true";
		}
	}))), await Promise.all(i);
}
// src/Resources/assets/src/features.ts
var Ns = {
	code: () => import("./chunks/code-DX72NPlr.js").then((e) => e.t),
	math: () => import("./chunks/latex-BCzwdYzj.js"),
	katex: () => import("./chunks/katex-DYrbUC6w.js"),
	topBar: () => import("./chunks/top-bar-DkNzJlXi.js"),
	colors: () => import("./chunks/colors-CUbAeFQg.js").then((e) => e.t)
}, Ps = "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 16l5-12 5 12\"/><path d=\"M9 11h6\"/><path d=\"M4 20h16\"/></svg>", Fs = "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 5h16v11H9l-5 4z\"/></svg>";
async function Is(e, t, n) {
	let r = new Set(t.features), [i, a, o] = await Promise.all([
		r.has("code_mirror") ? Ns.code() : null,
		r.has("math") ? Ns.math() : null,
		r.has("top_bar") ? Ns.topBar() : null
	]);
	if (r.has("cursor") && e.addFeature(Yr), r.has("placeholder") && e.addFeature(mi, {
		text: t.placeholder || W(n, "editor.placeholder"),
		mode: "doc"
	}), r.has("link_tooltip") && e.addFeature(ri), r.has("toolbar")) {
		let i = r.has("comments") && t.comments?.canCreate === !0;
		e.addFeature(vs, r.has("colors") || i || r.has("link_picker") ? { buildToolbar: (e) => {
			if (r.has("link_picker")) for (let t of e.build()) for (let e of t.items) {
				if (e.key !== "link" || !e.onRun) continue;
				let t = e.onRun;
				e.onRun = (e) => {
					n.openLinkPicker ? n.openLinkPicker(e.get(N)) : t(e);
				};
			}
			r.has("colors") && e.addGroup("nowo-color", W(n, "menu.color")).addItem("color", {
				icon: Ps,
				label: W(n, "menu.color"),
				active: () => !1,
				onRun: (e) => {
					let t = e.get(N);
					Ns.colors().then((e) => e.openColorMenu(t, n));
				}
			}), i && e.addGroup("nowo-comment", W(n, "comments.action")).addItem("comment", {
				icon: Fs,
				label: W(n, "comments.action"),
				active: () => !1,
				onRun: () => n.comment?.()
			});
		} } : void 0);
	}
	if (r.has("table") && e.addFeature(_a), o && (n.topBar = o.addTopBar(e, n)), i && i.addCodeMirror(e, n, r.has("mermaid")), a) {
		let t = await Ns.katex();
		As(t.default ?? t), Ss(Cs, n.nonce), e.addFeature(a.latex, { katexOptions: {
			trust: !1,
			strict: "ignore",
			maxExpand: 500,
			maxSize: 50,
			macros: {}
		} });
	}
}
// src/Resources/assets/src/user-names.ts
var Ls = 50;
function Rs(e, t = (...e) => fetch(...e)) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = !1;
	async function a() {
		i = !1;
		let n = r;
		r = /* @__PURE__ */ new Map();
		let a = [...n.keys()];
		for (let r = 0; r < a.length; r += Ls) {
			let i = a.slice(r, r + Ls), o = [];
			try {
				let n = await t(`${e}${e.includes("?") ? "&" : "?"}handles=${encodeURIComponent(i.join(","))}`, {
					credentials: "same-origin",
					headers: { Accept: "application/json" }
				});
				n.ok && (o = await n.json());
			} catch {
				o = [];
			}
			let s = Array.isArray(o) ? o : [];
			for (let e of i) {
				let t = s.find((t) => t && t.handle === e), r = t && typeof t.name == "string" && t.name.trim() !== "" ? t.name : null;
				n.get(e)(r);
			}
		}
	}
	return {
		resolve(t) {
			let o = n.get(t);
			return !o && !e ? Promise.resolve(null) : (o || (o = new Promise((e) => r.set(t, e)), n.set(t, o), i || (i = !0, queueMicrotask(() => void a()))), o);
		},
		remember(e, t) {
			t.trim() !== "" && n.set(e, Promise.resolve(t));
		}
	};
}
// src/Resources/assets/src/types.ts
var zs = [
	"toolbar",
	"top_bar",
	"link_tooltip",
	"table",
	"code_mirror",
	"math",
	"mermaid",
	"placeholder",
	"cursor",
	"slash_menu",
	"context_menu",
	"block_actions",
	"block_drag",
	"colors",
	"markdown_clipboard",
	"insert_menu",
	"comments",
	"version_view",
	"heading_ids",
	"file_cards",
	"image_block",
	"insert_button",
	"stable_heading_ids",
	"link_picker"
], Bs = [
	"toolbar",
	"link_tooltip",
	"table",
	"code_mirror",
	"placeholder",
	"cursor",
	"slash_menu"
], Vs = (e, t = "") => typeof e == "string" ? e : t, $ = (e) => typeof e == "string" && e !== "" ? e : null, Hs = (e) => Array.isArray(e) ? e.filter((e) => typeof e == "string") : [], Us = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function Ws(e) {
	let t = Array.isArray(e) ? e.filter((e) => zs.includes(e)) : Bs, n = new Set(t);
	return n.has("code_mirror") || (n.delete("math"), n.delete("mermaid")), n.has("version_view") && n.delete("comments"), n.has("block_actions") || n.delete("block_drag"), n.has("context_menu") || n.delete("insert_menu"), zs.filter((e) => n.has(e));
}
function Gs(e) {
	let t = Us(e), n = $(t.url), r = $(t.hubUrl), i = $(t.topic);
	if (!n || !r || !i) return null;
	let a = Us(t.user), o = {
		url: n,
		hubUrl: r,
		topic: i,
		user: {
			name: Vs(a.name, "Anonymous"),
			color: /^#[0-9a-f]{6}$/i.test(Vs(a.color)) ? Vs(a.color) : "#1f6f54"
		}
	};
	return typeof t.updateDelay == "number" && (o.updateDelay = t.updateDelay), typeof t.awarenessDelay == "number" && (o.awarenessDelay = t.awarenessDelay), typeof t.maxUpdateBytes == "number" && (o.maxUpdateBytes = t.maxUpdateBytes), typeof t.connectTimeout == "number" && (o.connectTimeout = t.connectTimeout), o;
}
function Ks(e) {
	let t = [
		"allow-scripts",
		"allow-same-origin",
		"allow-popups",
		"allow-popups-to-escape-sandbox",
		"allow-downloads"
	], n = [...new Set(String(typeof e == "string" ? e : "").toLowerCase().split(" "))].filter((e) => t.includes(e));
	return n.includes("allow-scripts") && (n = n.filter((e) => e !== "allow-same-origin" && e !== "allow-popups-to-escape-sandbox")), n.join(" ");
}
function qs(e) {
	let t = ["file", "icon"];
	return Array.isArray(e) ? t.filter((t) => e.includes(t)) : t;
}
function Js(e) {
	let t = Us(e), n = $(t.url);
	if (!n) return null;
	let r = {
		url: n,
		csrfToken: $(t.csrfToken),
		maxSize: typeof t.maxSize == "number" && t.maxSize > 0 ? t.maxSize : 0,
		accept: Hs(t.accept)
	};
	return Array.isArray(t.acceptImages) && (r.acceptImages = Hs(t.acceptImages)), Array.isArray(t.acceptFiles) && (r.acceptFiles = Hs(t.acceptFiles)), r;
}
function Ys(e) {
	if (e.startsWith("//") || e.startsWith("\\")) return !1;
	try {
		let t = new URL(e, window.location.href);
		return t.origin === window.location.origin && (t.protocol === "http:" || t.protocol === "https:");
	} catch {
		return !1;
	}
}
function Xs(e, t) {
	if (!t) return null;
	let n = Us(e), r = $(n.url), i = r !== null && Ys(r) ? r : null, a = i !== null && (n.panel === "margin" || n.panel === "sidebar" || n.panel === "container") ? n.panel : "none", o = $(n.topic), s = a === "container" ? $(n.container) : null;
	return {
		url: i,
		csrfToken: $(n.csrfToken),
		canCreate: n.canCreate !== !1,
		panel: a,
		container: s !== null && s.length <= 200 ? s : null,
		topic: i === null ? null : o
	};
}
function Zs(e) {
	let t = $(e);
	return t !== null && t.includes("{id}") && t.length <= 2048 && Ys(t.replace("{id}", "x")) ? t : null;
}
function Qs(e) {
	let t;
	try {
		t = Us(JSON.parse(e ?? "{}"));
	} catch {
		t = {};
	}
	let n = {};
	for (let [e, r] of Object.entries(Us(t.suggestions))) (e === "@" || e === "[[" || e === ":") && typeof r == "string" && r !== "" && (n[e] = r);
	let r = Vs(t.theme, "auto"), i = Ws(t.features), a = i.includes("version_view"), o = Us(t.version), s = {};
	for (let [e, n] of Object.entries(Us(t.messages))) typeof n == "string" && (s[e] = n);
	return {
		features: i,
		theme: [
			"light",
			"dark",
			"auto"
		].includes(r) ? r : "auto",
		placeholder: Vs(t.placeholder),
		label: Vs(t.label),
		minHeight: /^\d+(\.\d+)?(px|rem|em|vh)$/.test(Vs(t.minHeight)) ? Vs(t.minHeight) : "12rem",
		readonly: t.readonly === !0 || a,
		suggestions: n,
		linkTitleUrl: $(t.linkTitleUrl),
		iconSpriteUrl: $(t.iconSpriteUrl),
		icons: Array.isArray(t.icons) ? t.icons.filter((e) => typeof e == "string" && Ot(e)) : [],
		iconCatalog: t.iconCatalog === !0,
		toolbarIcons: t.toolbarIcons !== !1,
		menuIcons: t.menuIcons !== !1,
		upload: a ? null : Js(t.upload),
		actionBarInsert: qs(t.actionBarInsert),
		hostSchemes: {},
		previewSandbox: "",
		maxPreviews: 500,
		previewWrittenUrls: !1,
		previewTypes: [],
		collaboration: a ? null : Gs(t.collaboration),
		colors: Array.isArray(t.colors) ? t.colors.filter((e) => typeof e == "string") : [],
		mentionDisplay: t.mentionDisplay === "name" ? "name" : "handle",
		userTitleUrl: $(t.userTitleUrl),
		comments: Xs(t.comments, i.includes("comments")),
		version: a ? {
			label: Vs(o.label).slice(0, 200),
			restore: o.restore !== !1,
			copy: o.copy !== !1
		} : null,
		linkSections: i.includes("link_picker") ? Zs(t.linkSections) : null,
		linkSchemes: Wt(t.linkSchemes),
		nonce: Vs(t.nonce) || $s(),
		messages: s
	};
}
function $s(e = document) {
	let t = [...e.querySelectorAll("script[nonce]:not([data-nowo-milkdown-config])")], n = t.find((e) => e.src.includes("milkdown-editor")) ?? t[0];
	return n && (n.nonce || n.getAttribute("nonce")) || "";
}
function ec(e = document) {
	let t = $s(e);
	for (let n of e.querySelectorAll("script[type=\"application/json\"][data-nowo-milkdown-config]")) if ((n.nonce || n.getAttribute("nonce") || "") === t) try {
		let e = JSON.parse(n.textContent ?? ""), t = e.maxPreviews;
		return {
			hostSchemes: Ht(e.hostSchemes),
			hostUrlPatterns: Array.isArray(e.hostUrlPatterns) ? e.hostUrlPatterns : [],
			hostUrlHosts: Array.isArray(e.hostUrlHosts) ? e.hostUrlHosts : [],
			previewSandbox: Ks(e.previewSandbox),
			maxPreviews: typeof t == "number" && Number.isInteger(t) && t > 0 ? t : 500,
			previewWrittenUrls: e.previewWrittenUrls === !0,
			previewTypes: Bt(e.previewTypes)
		};
	} catch {}
	return {
		hostSchemes: {},
		hostUrlPatterns: [],
		hostUrlHosts: [],
		previewSandbox: "",
		maxPreviews: 500,
		previewWrittenUrls: !1,
		previewTypes: []
	};
}
// src/Resources/assets/src/icons/open.ts
var tc = {
	picker: () => import("./chunks/icon-picker-DWOE2FUc.js"),
	catalog: () => import("./chunks/catalog-DpB_Czb9.js")
};
async function nc(e) {
	return e.catalogUrl ? (await tc.catalog()).catalog() : [];
}
function rc(e, t) {
	let n = e.state.schema.nodes.tablerIcon;
	if (!n) return;
	let { $from: r } = e.state.selection;
	r.parent.inlineContent && !r.parent.type.spec.code && r.parent.type.contentMatch.matchType(n) || an(e), e.dispatch(e.state.tr.replaceSelectionWith(n.create({ name: t }), !1).insertText(" ").scrollIntoView());
}
async function ic(e, t, n = "") {
	let { open: r } = await tc.picker();
	if (e.isDestroyed) return;
	let i = e.dom.closest(".nowo-milkdown") ?? document.body, a = e.state.selection.from, o = e.coordsAtPos(a);
	r({
		host: i,
		runtime: t,
		x: o.left,
		y: o.bottom + 4,
		query: n,
		entries: () => nc(t),
		onPick: (t) => {
			e.focus(), a <= e.state.doc.content.size && e.state.selection.from !== a && e.dispatch(e.state.tr.setSelection(R.near(e.state.doc.resolve(a)))), t && rc(e, t);
		},
		onClose: (t) => {
			t && e.focus();
		}
	});
}
// src/Resources/assets/src/plugins/editable.ts
var ac = /* @__PURE__ */ new WeakMap();
function oc(e, t) {
	let n = ac.get(e);
	return n || (n = /* @__PURE__ */ new Set(), ac.set(e, n)), n.add(t), () => n.delete(t);
}
var sc = V(() => new P({
	key: new L("nowo-editable-watch"),
	view: (e) => {
		let t = e.editable;
		return { update: (e) => {
			if (e.editable !== t) {
				t = e.editable;
				for (let t of [...ac.get(e) ?? []]) t();
			}
		} };
	}
})), cc = (e) => typeof e.name == "string" && Jt(e.name) ? e.name : "div", lc = (e) => e?.type === "paragraph" && e.data?.directiveLabel === !0, uc = (e) => typeof e.value == "string" ? e.value : (e.children ?? []).map(uc).join(""), dc = Ne("containerDirective", () => ({
	group: "block",
	content: "block+",
	defining: !0,
	attrs: {
		name: { default: "callout" },
		label: { default: "" },
		attributes: { default: "{}" }
	},
	parseDOM: [{
		tag: "div[data-directive]",
		getAttrs: (e) => {
			let t = e, n = t.dataset.directive ?? "";
			return Jt(n) ? {
				name: n,
				label: "",
				attributes: qt(G(t.dataset.attributes))
			} : !1;
		}
	}],
	toDOM: (e) => [
		"div",
		{
			"data-directive": e.attrs.name,
			"data-attributes": e.attrs.attributes
		},
		0
	],
	parseMarkdown: {
		match: ({ type: e }) => e === "containerDirective",
		runner: (e, t, n) => {
			let r = [...t.children ?? []], i = lc(r[0]) ? uc(r.shift()) : "";
			r.length === 0 && r.push({
				type: "paragraph",
				children: []
			}), e.openNode(n, {
				name: cc(t),
				label: i,
				attributes: qt(Kt(t.attributes))
			}).next(r).closeNode();
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === "containerDirective",
		runner: (e, t) => {
			e.openNode("containerDirective", void 0, {
				name: t.attrs.name,
				attributes: G(t.attrs.attributes)
			}), t.attrs.label && e.addNode("paragraph", [{
				type: "text",
				value: t.attrs.label
			}], void 0, { data: { directiveLabel: !0 } }), e.next(t.content).closeNode();
		}
	}
})), fc = Ne("leafDirective", () => ({
	group: "block",
	atom: !0,
	selectable: !0,
	attrs: {
		name: { default: "block" },
		label: { default: "" },
		attributes: { default: "{}" }
	},
	parseDOM: [{
		tag: "div[data-leaf-directive]",
		getAttrs: (e) => {
			let t = e, n = t.dataset.leafDirective ?? "";
			return Jt(n) ? {
				name: n,
				label: "",
				attributes: qt(G(t.dataset.attributes))
			} : !1;
		}
	}],
	toDOM: (e) => ["div", {
		"data-leaf-directive": e.attrs.name,
		"data-attributes": e.attrs.attributes
	}],
	parseMarkdown: {
		match: ({ type: e }) => e === "leafDirective",
		runner: (e, t, n) => {
			e.addNode(n, {
				name: cc(t),
				label: uc(t),
				attributes: qt(Kt(t.attributes))
			});
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === "leafDirective",
		runner: (e, t) => {
			e.addNode("leafDirective", t.attrs.label ? [{
				type: "text",
				value: t.attrs.label
			}] : [], void 0, {
				name: t.attrs.name,
				attributes: G(t.attrs.attributes)
			});
		}
	}
})), pc = Me("textDirective", () => ({
	attrs: {
		name: { default: "mark" },
		attributes: { default: "{}" }
	},
	inclusive: !1,
	parseDOM: [{
		tag: "mark[data-directive]",
		getAttrs: (e) => {
			let t = e, n = t.dataset.directive ?? "";
			return Jt(n) ? {
				name: n,
				attributes: qt(G(t.dataset.attributes))
			} : !1;
		}
	}],
	toDOM: (e) => {
		let t = G(e.attrs.attributes), n = e.attrs.name === "mark" ? $t(t) : "none", r = e.attrs.name === "mark" ? Xt(t) : null;
		return ["mark", {
			"data-directive": e.attrs.name,
			"data-attributes": e.attrs.attributes,
			class: `nowo-milkdown-mark nowo-milkdown-mark--${n}${r ? ` nowo-milkdown-color--${r}` : ""}`
		}];
	},
	parseMarkdown: {
		match: (e) => e.type === "textDirective",
		runner: (e, t, n) => {
			e.openMark(n, {
				name: cc(t),
				attributes: qt(Kt(t.attributes))
			}), e.next(t.children), e.closeMark(n);
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === "textDirective",
		runner: (e, t) => {
			e.withMark(t, "textDirective", void 0, {
				name: t.attrs.name,
				attributes: G(t.attrs.attributes)
			});
		}
	}
}));
function mc(e, t, n, r, i) {
	let a = document.createElement("label");
	a.className = "nowo-milkdown-directive__field";
	let o = document.createElement("span");
	o.textContent = e;
	let s = document.createElement("select");
	for (let e of t) {
		let t = document.createElement("option");
		t.value = e, t.textContent = r(e), t.selected = e === n, s.append(t);
	}
	return s.addEventListener("change", () => i(s.value)), a.append(o, s), a;
}
function hc(e, t, n, r) {
	let i = t();
	if (i === void 0 || i >= e.state.doc.content.size) return;
	let a = e.state.doc.nodeAt(i);
	if (!a) return;
	let o = {
		...G(a.attrs.attributes),
		[n]: r ?? ""
	};
	r === null && delete o[n], e.dispatch(e.state.tr.setNodeMarkup(i, void 0, {
		...a.attrs,
		attributes: qt(o)
	}));
}
function gc(e, t, n, r) {
	let i = Qt(t), a = document.createElement("button");
	a.type = "button", a.className = "nowo-milkdown-directive__icon", a.setAttribute("aria-haspopup", "dialog"), a.setAttribute("aria-label", i ? W(e, "directive.callout_icon", { name: i.kind === "tabler" ? i.name : i.value }) : W(e, "directive.callout_icon_none")), a.disabled = !n.editable;
	let o;
	if (i?.kind === "emoji") o = document.createElement("span"), o.className = "nowo-milkdown-directive__emoji", o.textContent = i.value;
	else if (i) {
		let t = i.name, n = () => {
			let e = document.createElement("span");
			return e.className = "nowo-milkdown-directive__icon-name", e.setAttribute("aria-hidden", "true"), e.textContent = t, e;
		};
		if (o = Nt(e, t) ?? n(), o instanceof SVGElement && (!e.icons.has(t) || !e.spriteUrl)) {
			let e = o, r = () => e.replaceWith(n());
			tc.catalog().then((e) => {
				e.hasIcon(t) || r();
			}).catch(r);
		}
	} else o = rn("mood-plus");
	return o?.setAttribute("aria-hidden", "true"), o && a.append(o), a.addEventListener("click", () => {
		if (!n.editable) return;
		let i = a.getBoundingClientRect(), o = n.dom.closest(".nowo-milkdown") ?? document.body, s = () => {
			let e = r();
			((e === void 0 ? null : n.nodeDOM(e))?.querySelector(".nowo-milkdown-directive__icon") ?? a).focus();
		};
		tc.picker().then(({ open: a }) => a({
			host: o,
			runtime: e,
			x: i.left,
			y: i.bottom + 4,
			current: t.icon ?? null,
			emoji: !0,
			icons: Pt(e),
			allowNone: !0,
			entries: () => nc(e),
			onPick: (e) => {
				hc(n, r, "icon", e), s();
			},
			onClose: (e) => {
				e && s();
			}
		}));
	}), a;
}
function _c(e, t, n, r) {
	let i = document.createElement("div");
	i.className = "nowo-milkdown-directive__header", i.contentEditable = "false";
	let a = G(t.attrs.attributes), o = t.attrs.name;
	if (o === "callout") i.append(gc(e, a, n, r), mc(W(e, "directive.callout_type"), Zt, en(a), (t) => W(e, `directive.callout.${t}`), (e) => hc(n, r, "type", e)));
	else if (o === "details") {
		let t = document.createElement("label");
		t.className = "nowo-milkdown-directive__field";
		let o = document.createElement("span");
		o.textContent = W(e, "directive.summary");
		let s = document.createElement("input");
		s.type = "text", s.value = a.summary ?? "", s.addEventListener("change", () => hc(n, r, "summary", s.value)), t.append(o, s), i.append(t);
	} else o === "align" ? i.append(mc(W(e, "directive.align"), tn, Yt(a), (t) => W(e, `directive.align.${t}`), (e) => hc(n, r, "align", e))) : i.textContent = o;
	return i;
}
function vc(e, t, n, r) {
	let i = G(t.attrs.attributes), a = t.attrs.name;
	if (a === "details") {
		n.classList.add("nowo-md-details");
		let e = document.createElement("div");
		return e.className = "nowo-milkdown-directive__summary", e.contentEditable = "false", e.textContent = i.summary ?? (t.attrs.label || "…"), e;
	}
	if (a !== "callout") return null;
	n.classList.add("nowo-md-callout", `nowo-md-callout--${en(i)}`);
	let o = Qt(i), s = null;
	if (o?.kind === "emoji") s = document.createElement("span"), s.className = "nowo-md-callout__icon nowo-md-callout__emoji", s.setAttribute("data-emoji", o.value);
	else if (o) {
		let t = Nt(e, o.name);
		if (t && (t.setAttribute("class", "nowo-md-icon nowo-md-callout__icon"), s = t, !e.icons.has(o.name) || !e.spriteUrl)) {
			let e = () => {
				t.remove(), n.classList.remove("nowo-md-callout--icon"), r.classList.remove("nowo-md-callout__body");
			};
			tc.catalog().then((t) => {
				t.hasIcon(o.name) || e();
			}).catch(e);
		}
	}
	return s ? (s.setAttribute("aria-hidden", "true"), s.setAttribute("contenteditable", "false"), n.classList.add("nowo-md-callout--icon"), r.classList.add("nowo-md-callout__body"), s) : null;
}
var yc = [
	dc,
	Re(dc.node, (e) => (t, n, r) => {
		let i = e.get(jt.key), a = document.createElement("div"), o = document.createElement("div"), s = t, c = null, l = (e) => {
			let t = G(e.attrs.attributes), s = e.attrs.name, l = s === "align" ? Xt(t) : null, u = s === "align" ? Gt(t) : null;
			a.className = `nowo-milkdown-directive nowo-milkdown-directive--${s}${l ? ` nowo-milkdown-color--${l}` : ""}${u ? ` nowo-milkdown-bg--${u}` : ""}`, o.className = "nowo-milkdown-directive__content", a.dataset.directive = s, s === "callout" ? (a.dataset.type = en(t), a.setAttribute("role", "note"), a.setAttribute("aria-label", W(i, `directive.callout.${en(t)}`))) : s === "align" && (a.dataset.align = Yt(t));
			let d = n.editable ? _c(i, e, n, r) : vc(i, e, a, o);
			c && c.remove(), c = d, c && a.insertBefore(c, o);
		};
		return a.append(o), l(t), {
			dom: a,
			contentDOM: o,
			update: (e) => e.type.name !== "containerDirective" || e.attrs.name !== t.attrs.name ? !1 : (s = e, l(e), !0),
			stopEvent: (e) => c?.contains(e.target) ?? !1,
			ignoreMutation: (e) => !o.contains(e.target),
			destroy: oc(n, () => l(s))
		};
	}),
	fc,
	Re(fc.node, (e) => (t) => {
		let n = e.get(jt.key);
		if (t.attrs.name === "file") {
			let e = un(t.attrs.label, G(t.attrs.attributes), {
				hostSchemes: n.hostSchemes,
				previewSandbox: n.previewSandbox,
				previewWrittenUrls: n.previewWrittenUrls,
				previewTypes: n.previewTypes,
				label: (e) => W(n, `file.${e}`),
				allowPreview: (e) => !n.previewFiles.has(e) && n.previewFiles.size >= n.maxPreviews ? !1 : (n.previewFiles.add(e), !0)
			});
			return e.contentEditable = "false", e.dataset.leafDirective = "file", {
				dom: e,
				ignoreMutation: () => !0,
				stopEvent: (e) => e.type === "click" && e.target.closest?.("a") !== null
			};
		}
		let r = document.createElement("div");
		r.className = "nowo-milkdown-leaf", r.contentEditable = "false", r.dataset.leafDirective = t.attrs.name, r.setAttribute("role", "group"), r.setAttribute("aria-label", W(n, "directive.block"));
		let i = G(t.attrs.attributes), a = document.createElement("strong");
		a.textContent = t.attrs.name;
		let o = document.createElement("span");
		return o.textContent = [t.attrs.label, ...Object.entries(i).map(([e, t]) => `${e}=${t}`)].filter(Boolean).join(" · "), r.append(a, o), {
			dom: r,
			ignoreMutation: () => !0
		};
	}),
	pc
].flat();
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/factory-attributes.js
function bc(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m) {
	let h, g;
	return _;
	function _(t) {
		return e.enter(r), e.enter(i), e.consume(t), e.exit(i), v;
	}
	function v(t) {
		return t === 35 ? (h = o, y(t)) : t === 46 ? (h = s, y(t)) : m && se(t) ? T(e, v, "whitespace")(t) : !m && D(t) ? re(e, v)(t) : t === null || F(t) || ce(t) || j(t) && t !== 45 && t !== 95 ? k(t) : (e.enter(a), e.enter(c), e.consume(t), S);
	}
	function y(t) {
		let n = h + "Marker";
		return e.enter(a), e.enter(h), e.enter(n), e.consume(t), e.exit(n), b;
	}
	function b(t) {
		if (t === null || t === 34 || t === 35 || t === 39 || t === 46 || t === 60 || t === 61 || t === 62 || t === 96 || t === 125 || D(t)) return n(t);
		let r = h + "Value";
		return e.enter(r), e.consume(t), x;
	}
	function x(t) {
		if (t === null || t === 34 || t === 39 || t === 60 || t === 61 || t === 62 || t === 96) return n(t);
		if (t === 35 || t === 46 || t === 125 || D(t)) {
			let n = h + "Value";
			return e.exit(n), e.exit(h), e.exit(a), v(t);
		}
		return e.consume(t), x;
	}
	function S(t) {
		return t === null || F(t) || ce(t) || j(t) && t !== 45 && t !== 46 && t !== 58 && t !== 95 ? (e.exit(c), m && se(t) ? T(e, C, "whitespace")(t) : !m && D(t) ? re(e, C)(t) : C(t)) : (e.consume(t), S);
	}
	function C(t) {
		return t === 61 ? (e.enter(l), e.consume(t), e.exit(l), w) : (e.exit(a), v(t));
	}
	function w(t) {
		return t === null || t === 60 || t === 61 || t === 62 || t === 96 || t === 125 || m && F(t) ? n(t) : t === 34 || t === 39 ? (e.enter(u), e.enter(f), e.consume(t), e.exit(f), g = t, O) : m && se(t) ? T(e, w, "whitespace")(t) : !m && D(t) ? re(e, w)(t) : (e.enter(d), e.enter(p), e.consume(t), g = void 0, E);
	}
	function E(t) {
		return t === null || t === 34 || t === 39 || t === 60 || t === 61 || t === 62 || t === 96 ? n(t) : t === 125 || D(t) ? (e.exit(p), e.exit(d), e.exit(a), v(t)) : (e.consume(t), E);
	}
	function O(t) {
		return t === g ? (e.enter(f), e.consume(t), e.exit(f), e.exit(u), e.exit(a), ne) : (e.enter(d), ee(t));
	}
	function ee(t) {
		return t === g ? (e.exit(d), O(t)) : t === null ? n(t) : F(t) ? m ? n(t) : re(e, ee)(t) : (e.enter(p), e.consume(t), te);
	}
	function te(t) {
		return t === g || t === null || F(t) ? (e.exit(p), ee(t)) : (e.consume(t), te);
	}
	function ne(e) {
		return e === 125 || D(e) ? v(e) : k(e);
	}
	function k(a) {
		return a === 125 ? (e.enter(i), e.consume(a), e.exit(i), e.exit(r), t) : n(a);
	}
}
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/factory-label.js
function xc(e, t, n, r, i, a, o) {
	let s = 0, c = 0, l;
	return u;
	function u(t) {
		return e.enter(r), e.enter(i), e.consume(t), e.exit(i), d;
	}
	function d(n) {
		return n === 93 ? (e.enter(i), e.consume(n), e.exit(i), e.exit(r), t) : (e.enter(a), f(n));
	}
	function f(t) {
		if (t === 93 && !c) return h(t);
		let n = e.enter("chunkText", {
			_contentTypeTextTrailing: !0,
			contentType: "text",
			previous: l
		});
		return l && (l.next = n), l = n, p(t);
	}
	function p(t) {
		return t === null || s > 999 || t === 91 && ++c > 32 ? n(t) : t === 93 && !c-- ? (e.exit("chunkText"), h(t)) : F(t) ? o ? n(t) : (e.consume(t), e.exit("chunkText"), f) : (e.consume(t), t === 92 ? m : p);
	}
	function m(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), s++, p) : p(t);
	}
	function h(n) {
		return e.exit(a), e.enter(i), e.consume(n), e.exit(i), e.exit(r), t;
	}
}
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/factory-name.js
function Sc(e, t, n, r) {
	let i = this;
	return a;
	function a(t) {
		return t === null || F(t) || j(t) || ce(t) ? n(t) : (e.enter(r), e.consume(t), o);
	}
	function o(a) {
		return a === null || F(a) || ce(a) || j(a) && a !== 45 && a !== 95 ? (e.exit(r), i.previous === 45 || i.previous === 95 ? n(a) : t(a)) : (e.consume(a), o);
	}
}
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/directive-container.js
var Cc = {
	tokenize: Dc,
	concrete: !0
}, wc = {
	tokenize: Oc,
	partial: !0
}, Tc = {
	tokenize: kc,
	partial: !0
}, Ec = {
	tokenize: Ac,
	partial: !0
};
function Dc(e, t, n) {
	let r = this, i = r.events[r.events.length - 1], a = i && i[1].type === "linePrefix" ? i[2].sliceSerialize(i[1], !0).length : 0, o = 0, s;
	return c;
	function c(t) {
		return e.enter("directiveContainer"), e.enter("directiveContainerFence"), e.enter("directiveContainerSequence"), l(t);
	}
	function l(t) {
		return t === 58 ? (e.consume(t), o++, l) : o < 3 ? n(t) : (e.exit("directiveContainerSequence"), Sc.call(r, e, u, n, "directiveContainerName")(t));
	}
	function u(t) {
		return t === 91 ? e.attempt(wc, d, d)(t) : d(t);
	}
	function d(t) {
		return t === 123 ? e.attempt(Tc, f, f)(t) : f(t);
	}
	function f(t) {
		return T(e, p, "whitespace")(t);
	}
	function p(i) {
		return e.exit("directiveContainerFence"), i === null ? C(i) : F(i) ? r.interrupt ? t(i) : e.attempt(Ec, m, C)(i) : n(i);
	}
	function m(t) {
		return t === null ? C(t) : F(t) ? e.check(Ec, y, C)(t) : (e.enter("directiveContainerContent"), h(t));
	}
	function h(t) {
		return e.attempt({
			tokenize: w,
			partial: !0
		}, S, a ? T(e, g, "linePrefix", a + 1) : g)(t);
	}
	function g(t) {
		return t === null ? S(t) : F(t) ? e.check(Ec, v, S)(t) : v(t);
	}
	function _(t) {
		if (t === null) {
			let n = e.exit("chunkDocument");
			return r.parser.lazy[n.start.line] = !1, S(t);
		}
		return F(t) ? e.check(Ec, b, x)(t) : (e.consume(t), _);
	}
	function v(t) {
		let n = e.enter("chunkDocument", {
			contentType: "document",
			previous: s
		});
		return s && (s.next = n), s = n, _(t);
	}
	function y(t) {
		return e.enter("directiveContainerContent"), h(t);
	}
	function b(t) {
		e.consume(t);
		let n = e.exit("chunkDocument");
		return r.parser.lazy[n.start.line] = !1, h;
	}
	function x(t) {
		let n = e.exit("chunkDocument");
		return r.parser.lazy[n.start.line] = !1, S(t);
	}
	function S(t) {
		return e.exit("directiveContainerContent"), C(t);
	}
	function C(n) {
		return e.exit("directiveContainer"), t(n);
	}
	function w(e, t, n) {
		let i = 0;
		return T(e, a, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
		function a(t) {
			return e.enter("directiveContainerFence"), e.enter("directiveContainerSequence"), s(t);
		}
		function s(t) {
			return t === 58 ? (e.consume(t), i++, s) : i < o ? n(t) : (e.exit("directiveContainerSequence"), T(e, c, "whitespace")(t));
		}
		function c(r) {
			return r === null || F(r) ? (e.exit("directiveContainerFence"), t(r)) : n(r);
		}
	}
}
function Oc(e, t, n) {
	return xc(e, t, n, "directiveContainerLabel", "directiveContainerLabelMarker", "directiveContainerLabelString", !0);
}
function kc(e, t, n) {
	return bc(e, t, n, "directiveContainerAttributes", "directiveContainerAttributesMarker", "directiveContainerAttribute", "directiveContainerAttributeId", "directiveContainerAttributeClass", "directiveContainerAttributeName", "directiveContainerAttributeInitializerMarker", "directiveContainerAttributeValueLiteral", "directiveContainerAttributeValue", "directiveContainerAttributeValueMarker", "directiveContainerAttributeValueData", !0);
}
function Ac(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), a;
	}
	function a(e) {
		return r.parser.lazy[r.now().line] ? n(e) : t(e);
	}
}
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/directive-leaf.js
var jc = { tokenize: Pc }, Mc = {
	tokenize: Fc,
	partial: !0
}, Nc = {
	tokenize: Ic,
	partial: !0
};
function Pc(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return e.enter("directiveLeaf"), e.enter("directiveLeafSequence"), e.consume(t), a;
	}
	function a(t) {
		return t === 58 ? (e.consume(t), e.exit("directiveLeafSequence"), Sc.call(r, e, o, n, "directiveLeafName")) : n(t);
	}
	function o(t) {
		return t === 91 ? e.attempt(Mc, s, s)(t) : s(t);
	}
	function s(t) {
		return t === 123 ? e.attempt(Nc, c, c)(t) : c(t);
	}
	function c(t) {
		return T(e, l, "whitespace")(t);
	}
	function l(r) {
		return r === null || F(r) ? (e.exit("directiveLeaf"), t(r)) : n(r);
	}
}
function Fc(e, t, n) {
	return xc(e, t, n, "directiveLeafLabel", "directiveLeafLabelMarker", "directiveLeafLabelString", !0);
}
function Ic(e, t, n) {
	return bc(e, t, n, "directiveLeafAttributes", "directiveLeafAttributesMarker", "directiveLeafAttribute", "directiveLeafAttributeId", "directiveLeafAttributeClass", "directiveLeafAttributeName", "directiveLeafAttributeInitializerMarker", "directiveLeafAttributeValueLiteral", "directiveLeafAttributeValue", "directiveLeafAttributeValueMarker", "directiveLeafAttributeValueData", !0);
}
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/directive-text.js
var Lc = {
	tokenize: Vc,
	previous: Bc
}, Rc = {
	tokenize: Hc,
	partial: !0
}, zc = {
	tokenize: Uc,
	partial: !0
};
function Bc(e) {
	return e !== 58 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function Vc(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return e.enter("directiveText"), e.enter("directiveTextMarker"), e.consume(t), e.exit("directiveTextMarker"), Sc.call(r, e, a, n, "directiveTextName");
	}
	function a(t) {
		return t === 58 ? n(t) : t === 91 ? e.attempt(Rc, o, o)(t) : o(t);
	}
	function o(t) {
		return t === 123 ? e.attempt(zc, s, s)(t) : s(t);
	}
	function s(n) {
		return e.exit("directiveText"), t(n);
	}
}
function Hc(e, t, n) {
	return xc(e, t, n, "directiveTextLabel", "directiveTextLabelMarker", "directiveTextLabelString");
}
function Uc(e, t, n) {
	return bc(e, t, n, "directiveTextAttributes", "directiveTextAttributesMarker", "directiveTextAttribute", "directiveTextAttributeId", "directiveTextAttributeClass", "directiveTextAttributeName", "directiveTextAttributeInitializerMarker", "directiveTextAttributeValueLiteral", "directiveTextAttributeValue", "directiveTextAttributeValueMarker", "directiveTextAttributeValueData");
}
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/syntax.js
function Wc() {
	return {
		text: { 58: Lc },
		flow: { 58: [Cc, jc] }
	};
}
// node_modules/.pnpm/character-entities-legacy@3.0.0/node_modules/character-entities-legacy/index.js
var Gc = /* @__PURE__ */ "AElig.AMP.Aacute.Acirc.Agrave.Aring.Atilde.Auml.COPY.Ccedil.ETH.Eacute.Ecirc.Egrave.Euml.GT.Iacute.Icirc.Igrave.Iuml.LT.Ntilde.Oacute.Ocirc.Ograve.Oslash.Otilde.Ouml.QUOT.REG.THORN.Uacute.Ucirc.Ugrave.Uuml.Yacute.aacute.acirc.acute.aelig.agrave.amp.aring.atilde.auml.brvbar.ccedil.cedil.cent.copy.curren.deg.divide.eacute.ecirc.egrave.eth.euml.frac12.frac14.frac34.gt.iacute.icirc.iexcl.igrave.iquest.iuml.laquo.lt.macr.micro.middot.nbsp.not.ntilde.oacute.ocirc.ograve.ordf.ordm.oslash.otilde.ouml.para.plusmn.pound.quot.raquo.reg.sect.shy.sup1.sup2.sup3.szlig.thorn.times.uacute.ucirc.ugrave.uml.uuml.yacute.yen.yuml".split("."), Kc = {
	0: "�",
	128: "€",
	130: "‚",
	131: "ƒ",
	132: "„",
	133: "…",
	134: "†",
	135: "‡",
	136: "ˆ",
	137: "‰",
	138: "Š",
	139: "‹",
	140: "Œ",
	142: "Ž",
	145: "‘",
	146: "’",
	147: "“",
	148: "”",
	149: "•",
	150: "–",
	151: "—",
	152: "˜",
	153: "™",
	154: "š",
	155: "›",
	156: "œ",
	158: "ž",
	159: "Ÿ"
};
// node_modules/.pnpm/is-decimal@2.0.1/node_modules/is-decimal/index.js
function qc(e) {
	let t = typeof e == "string" ? e.charCodeAt(0) : e;
	return t >= 48 && t <= 57;
}
// node_modules/.pnpm/is-hexadecimal@2.0.1/node_modules/is-hexadecimal/index.js
function Jc(e) {
	let t = typeof e == "string" ? e.charCodeAt(0) : e;
	return t >= 97 && t <= 102 || t >= 65 && t <= 70 || t >= 48 && t <= 57;
}
// node_modules/.pnpm/is-alphabetical@2.0.1/node_modules/is-alphabetical/index.js
function Yc(e) {
	let t = typeof e == "string" ? e.charCodeAt(0) : e;
	return t >= 97 && t <= 122 || t >= 65 && t <= 90;
}
// node_modules/.pnpm/is-alphanumerical@2.0.1/node_modules/is-alphanumerical/index.js
function Xc(e) {
	return Yc(e) || qc(e);
}
// node_modules/.pnpm/parse-entities@4.0.2/node_modules/parse-entities/lib/index.js
var Zc = [
	"",
	"Named character references must be terminated by a semicolon",
	"Numeric character references must be terminated by a semicolon",
	"Named character references cannot be empty",
	"Numeric character references cannot be empty",
	"Named character references must be known",
	"Numeric character references cannot be disallowed",
	"Numeric character references cannot be outside the permissible Unicode range"
];
function Qc(e, t) {
	let n = t || {}, r = typeof n.additional == "string" ? n.additional.charCodeAt(0) : n.additional, i = [], a = 0, o = -1, s = "", c, l;
	n.position && ("start" in n.position || "indent" in n.position ? (l = n.position.indent, c = n.position.start) : c = n.position);
	let u = (c ? c.line : 0) || 1, d = (c ? c.column : 0) || 1, f = m(), p;
	for (a--; ++a <= e.length;) if (p === 10 && (d = (l ? l[o] : 0) || 1), p = e.charCodeAt(a), p === 38) {
		let t = e.charCodeAt(a + 1);
		if (t === 9 || t === 10 || t === 12 || t === 32 || t === 38 || t === 60 || Number.isNaN(t) || r && t === r) {
			s += String.fromCharCode(p), d++;
			continue;
		}
		let o = a + 1, c = o, l = o, u;
		if (t === 35) {
			l = ++c;
			let t = e.charCodeAt(l);
			t === 88 || t === 120 ? (u = "hexadecimal", l = ++c) : u = "decimal";
		} else u = "named";
		let _ = "", v = "", y = "", b = u === "named" ? Xc : u === "decimal" ? qc : Jc;
		for (l--; ++l <= e.length;) {
			let t = e.charCodeAt(l);
			if (!b(t)) break;
			y += String.fromCharCode(t), u === "named" && Gc.includes(y) && (_ = y, v = Oe(y));
		}
		let x = e.charCodeAt(l) === 59;
		if (x) {
			l++;
			let e = u === "named" && Oe(y);
			e && (_ = y, v = e);
		}
		let S = 1 + l - o, C = "";
		if (x || n.nonTerminated !== !1) {
			if (!y) u !== "named" && h(4, S);
			else if (u === "named") {
				if (x && !v) h(5, 1);
				else if (_ !== y && (l = c + _.length, S = 1 + l - c, x = !1), !x) {
					let t = _ ? 1 : 3;
					if (n.attribute) {
						let n = e.charCodeAt(l);
						n === 61 ? (h(t, S), v = "") : Xc(n) ? v = "" : h(t, S);
					} else h(t, S);
				}
				C = v;
			} else {
				x || h(2, S);
				let e = Number.parseInt(y, u === "hexadecimal" ? 16 : 10);
				if ($c(e)) h(7, S), C = "�";
				else if (e in Kc) h(6, S), C = Kc[e];
				else {
					let t = "";
					el(e) && h(6, S), e > 65535 && (e -= 65536, t += String.fromCharCode(e >>> 10 | 55296), e = 56320 | e & 1023), C = t + String.fromCharCode(e);
				}
			}
		}
		if (C) {
			g(), f = m(), a = l - 1, d += l - o + 1, i.push(C);
			let t = m();
			t.offset++, n.reference && n.reference.call(n.referenceContext || void 0, C, {
				start: f,
				end: t
			}, e.slice(o - 1, l)), f = t;
		} else y = e.slice(o - 1, l), s += y, d += y.length, a = l - 1;
	} else p === 10 && (u++, o++, d = 0), Number.isNaN(p) ? g() : (s += String.fromCharCode(p), d++);
	return i.join("");
	function m() {
		return {
			line: u,
			column: d,
			offset: a + ((c ? c.offset : 0) || 0)
		};
	}
	function h(e, t) {
		let r;
		n.warning && (r = m(), r.column += t, r.offset += t, n.warning.call(n.warningContext || void 0, Zc[e], r, e));
	}
	function g() {
		s &&= (i.push(s), n.text && n.text.call(n.textContext || void 0, s, {
			start: f,
			end: m()
		}), "");
	}
}
function $c(e) {
	return e >= 55296 && e <= 57343 || e > 1114111;
}
function el(e) {
	return e >= 1 && e <= 8 || e === 11 || e >= 13 && e <= 31 || e >= 127 && e <= 159 || e >= 64976 && e <= 65007 || (e & 65535) == 65535 || (e & 65535) == 65534;
}
// node_modules/.pnpm/stringify-entities@4.0.5/node_modules/stringify-entities/lib/core.js
var tl = /["&'<>`]/g, nl = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g, rl = /[\x01-\t\v\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g, il = /[|\\{}()[\]^$+*?.]/g, al = /* @__PURE__ */ new WeakMap();
function ol(e, t) {
	return e = e.replace(t.subset ? sl(t.subset) : tl, r), t.subset || t.escapeOnly ? e : e.replace(nl, n).replace(rl, r);
	function n(e, n, r) {
		return t.format((e.charCodeAt(0) - 55296) * 1024 + e.charCodeAt(1) - 56320 + 65536, r.charCodeAt(n + 2), t);
	}
	function r(e, n, r) {
		return t.format(e.charCodeAt(0), r.charCodeAt(n + 1), t);
	}
}
function sl(e) {
	let t = al.get(e);
	return t || (t = cl(e), al.set(e, t)), t;
}
function cl(e) {
	let t = [], n = -1;
	for (; ++n < e.length;) t.push(e[n].replace(il, "\\$&"));
	return RegExp("(?:" + t.join("|") + ")", "g");
}
// node_modules/.pnpm/stringify-entities@4.0.5/node_modules/stringify-entities/lib/util/format-basic.js
function ll(e) {
	return "&#x" + e.toString(16).toUpperCase() + ";";
}
// node_modules/.pnpm/stringify-entities@4.0.5/node_modules/stringify-entities/lib/index.js
function ul(e, t) {
	return ol(e, Object.assign({ format: ll }, t));
}
// node_modules/.pnpm/mdast-util-directive@3.2.1/node_modules/mdast-util-directive/lib/index.js
var dl = {}.hasOwnProperty, fl = {}, pl = {}, ml = /^[^\t\n\r "#'.<=>`}]+$/, hl = /^[^\t\n\r "'<=>`}]+$/;
function gl(e) {
	let t = e || fl;
	return {
		canContainEols: ["textDirective"],
		enter: {
			directiveContainer: vl,
			directiveContainerAttributes: El,
			directiveContainerLabel: Cl,
			directiveLeaf: yl,
			directiveLeafAttributes: El,
			directiveText: bl,
			directiveTextAttributes: El
		},
		exit: {
			directiveContainer: Ll,
			directiveContainerAttributeClass: Dl,
			directiveContainerAttributeClassValue: Al,
			directiveContainerAttributeId: Dl,
			directiveContainerAttributeIdValue: kl,
			directiveContainerAttributeName: Ml,
			directiveContainerAttributeValue: jl,
			directiveContainerAttributeValueLiteral: Ol,
			directiveContainerAttributes: Nl,
			directiveContainerLabel: wl,
			directiveContainerName: Sl,
			directiveContainerSequence: n,
			directiveLeaf: Ll,
			directiveLeafAttributeClass: Dl,
			directiveLeafAttributeClassValue: Al,
			directiveLeafAttributeId: Dl,
			directiveLeafAttributeIdValue: kl,
			directiveLeafAttributeName: Ml,
			directiveLeafAttributeValue: jl,
			directiveLeafAttributeValueLiteral: Ol,
			directiveLeafAttributes: Nl,
			directiveLeafLabel: Tl,
			directiveLeafName: Sl,
			directiveLeafSequence: n,
			directiveText: Ll,
			directiveTextAttributeClass: Dl,
			directiveTextAttributeClassValue: Al,
			directiveTextAttributeId: Dl,
			directiveTextAttributeIdValue: kl,
			directiveTextAttributeName: Ml,
			directiveTextAttributeValue: jl,
			directiveTextAttributeValueLiteral: Ol,
			directiveTextAttributes: Nl,
			directiveTextLabel: Tl,
			directiveTextMarker: n,
			directiveTextName: Sl
		}
	};
	function n(e) {
		if (!t.verbose) return;
		let n = this.stack[this.stack.length - 1];
		n.type === "containerDirective" || n.type === "leafDirective" || n.type;
		let r = {
			start: Il(e.start),
			end: Il(e.end)
		};
		n.data && n.data.position ? (n.type, n.data.position.closing = r) : n.data = { position: { opening: r } };
	}
}
function _l(e) {
	let n = e || pl;
	if (n.quote !== "\"" && n.quote !== "'" && n.quote !== null && n.quote !== void 0) throw Error("Invalid quote `" + n.quote + "`, expected `'` or `\"`");
	return r.peek = Rl, {
		handlers: {
			containerDirective: r,
			leafDirective: r,
			textDirective: r
		},
		unsafe: [
			{
				character: "\r",
				inConstruct: ["leafDirectiveLabel", "containerDirectiveLabel"]
			},
			{
				character: "\n",
				inConstruct: ["leafDirectiveLabel", "containerDirectiveLabel"]
			},
			{
				after: "[^\\s\\p{P}\\p{S}]",
				before: "[^:]",
				character: ":",
				inConstruct: ["phrasing"],
				unicode: !0
			},
			{
				afterNode: "textDirective",
				character: ":",
				inConstruct: ["phrasing"]
			},
			{
				atBreak: !0,
				before: ":+",
				character: ":"
			}
		]
	};
	function r(e, t, n, r) {
		let a = n.createTracker(r), o = n.enter(e.type), s;
		if (e.type === "containerDirective") {
			let t = Bl((e.children || [])[0]) ? e.children.slice(1) : e.children;
			if (t && t.length > 0) {
				let r = a.current();
				s = n.containerFlow({
					...e,
					children: t
				}, {
					now: {
						line: r.now.line + 1,
						column: 1 + r.lineShift
					},
					lineShift: r.lineShift
				});
			}
		}
		let c = Vl(e, s ? Hl(s) : 0), l = a.move(c + (e.name || "")), u = i(e, n), d = r.after.charCodeAt(0), f;
		if (e.type === "containerDirective") {
			let t = (e.children || [])[0];
			f = Bl(t) ? t : void 0;
		} else f = e;
		if (f && f.children && f.children.length > 0) {
			let t = n.enter("label"), r = `${e.type}Label`, i = n.enter(r);
			l += a.move("["), l += a.move(n.containerPhrasing(f, {
				...a.current(),
				before: l,
				after: "]"
			})), l += a.move("]"), i(), t();
		} else u || d !== 45 && d !== 58 && d !== 95 && (j(d) || ce(d)) || (l += a.move("[]"));
		return l += a.move(u || (d === 123 ? "{}" : "")), e.type === "containerDirective" && (s && (l += a.move("\n" + s)), l += a.move("\n" + c)), o(), l;
	}
	function i(e, t) {
		let r = e.attributes || {}, i = [], o, s, c, l;
		for (l in r) if (dl.call(r, l) && r[l] !== void 0 && r[l] !== null) {
			let u = zl(String(r[l]));
			if (l === "id") c = n.preferShortcut !== !1 && ml.test(u) ? "#" + u : a("id", u, e, t);
			else if (l === "class") {
				let r = u.split(/[\t\n\r ]+/), i = [], c = [];
				for (let e of r) (n.preferShortcut !== !1 && ml.test(e) ? c : i).push(e);
				o = i.length > 0 ? a("class", i.join(" "), e, t) : "", s = c.length > 0 ? "." + c.join(".") : "";
			} else i.push(a(l, u, e, t));
		}
		return o && i.unshift(o), s && i.unshift(s), c && i.unshift(c), i.length > 0 ? "{" + i.join(" ") + "}" : "";
	}
	function a(e, r, i, a) {
		if (n.collapseEmptyAttributes !== !1 && !r) return e;
		if (n.preferUnquoted && hl.test(r)) return e + "=" + r;
		let o = n.quote || a.options.quote || "\"", s = o === "\"" ? "'" : "\"", c = n.quoteSmart && t(r, o) > t(r, s) ? s : o, l = i.type === "textDirective" ? [c] : [
			c,
			"\n",
			"\r"
		];
		return e + "=" + c + ul(r, { subset: l }) + c;
	}
}
function vl(e) {
	xl.call(this, "containerDirective", e);
}
function yl(e) {
	xl.call(this, "leafDirective", e);
}
function bl(e) {
	xl.call(this, "textDirective", e);
}
function xl(e, t) {
	this.enter({
		type: e,
		name: "",
		attributes: {},
		children: []
	}, t);
}
function Sl(e) {
	let t = this.stack[this.stack.length - 1];
	t.type === "containerDirective" || t.type === "leafDirective" || t.type, t.name = this.sliceSerialize(e), Pl(t, e);
}
function Cl(e) {
	this.enter({
		type: "paragraph",
		data: { directiveLabel: !0 },
		children: []
	}, e);
}
function wl(e) {
	this.exit(e);
	let t = this.stack[this.stack.length - 1];
	t.type, Pl(t, e);
}
function Tl(e) {
	let t = this.stack[this.stack.length - 1];
	t.type === "leafDirective" || t.type, Pl(t, e);
}
function El() {
	let e = this.stack[this.stack.length - 1];
	e.type === "containerDirective" || e.type === "leafDirective" || e.type, e.data && e.data.position && (this.data.directiveAttributePositions = {}), this.data.directiveAttributes = [], this.buffer();
}
function Dl(e) {
	let t = this.data.directiveAttributePositions;
	if (t) {
		let n = this.data.directiveAttributes, r = n[n.length - 1];
		t[r[0]] = {
			start: Il(e.start),
			end: Il(e.end)
		};
	}
}
function Ol(e) {
	Fl(this, e);
}
function kl(e) {
	this.data.directiveAttributes.push(["id", Qc(this.sliceSerialize(e), { attribute: !0 })]);
}
function Al(e) {
	this.data.directiveAttributes.push(["class", Qc(this.sliceSerialize(e), { attribute: !0 })]);
}
function jl(e) {
	let t = this.data.directiveAttributes, n = t[t.length - 1];
	n[1] = Qc(this.sliceSerialize(e), { attribute: !0 }), Fl(this, e);
}
function Ml(e) {
	let t = this.data.directiveAttributes, n = this.sliceSerialize(e);
	t.push([n, ""]);
	let r = this.data.directiveAttributePositions;
	r && (r[n] = {
		start: Il(e.start),
		end: Il(e.end)
	});
}
function Nl(e) {
	let t = this.data.directiveAttributes, n = {};
	for (let e of t) e[0] === "class" && n.class ? n.class += " " + e[1] : n[e[0]] = e[1];
	let r = this.data.directiveAttributePositions;
	this.data.directiveAttributePositions = void 0, this.data.directiveAttributes = void 0, this.resume();
	let i = this.stack[this.stack.length - 1];
	i.type === "containerDirective" || i.type === "leafDirective" || i.type, i.attributes = n, r && (i.data && i.data.position, i.data.position.attributes = r), Pl(i, e);
}
function Pl(e, t) {
	if (e.data && e.data.position) {
		let { opening: n } = e.data.position;
		n.end = Il(t.end);
	}
}
function Fl(e, t) {
	let n = e.data.directiveAttributePositions;
	if (n) {
		let r = e.data.directiveAttributes, i = n[r[r.length - 1][0]];
		i.end = Il(t.end);
	}
}
function Il(e) {
	return {
		line: e.line,
		column: e.column,
		offset: e.offset
	};
}
function Ll(e) {
	this.exit(e);
}
function Rl() {
	return ":";
}
function zl(e) {
	let t = [], n = 0, r = e.indexOf("&");
	for (; r !== -1;) {
		let i = e.charCodeAt(r + 1);
		(i === 35 || ae(i)) && (t.push(e.slice(n, r), "&#x26;"), n = r + 1), r = e.indexOf("&", r + 1);
	}
	return t.push(e.slice(n)), t.join("");
}
function Bl(e) {
	return !!(e && e.type === "paragraph" && e.data && e.data.directiveLabel);
}
function Vl(e, t) {
	let n = 0;
	return n = e.type === "containerDirective" ? Math.max(3, t + 1) : e.type === "leafDirective" ? 2 : 1, ":".repeat(n);
}
function Hl(e) {
	let t = 0, n = 0;
	for (; n < e.length;) {
		let r = 0, i = e.charCodeAt(n);
		for (; i === 9 || i === 32;) i = e.charCodeAt(++n);
		for (; i === 58;) r++, i = e.charCodeAt(++n);
		for (; i === 9 || i === 32;) i = e.charCodeAt(++n);
		for (; !(i === 10 || i === 13 || Number.isNaN(i));) r = 0, i = e.charCodeAt(++n);
		r > t && (t = r), n++;
	}
	return t;
}
// src/Resources/assets/src/dialect/heading-id.ts
var Ul = "nowoHeadingId", Wl = "nowoHeadingIdLiteral", Gl = RegExp(`(?<![ \\t])[ \\t]+\\{#(${_n})\\}$`, "u");
function Kl(e, t) {
	let n = e.children ?? [], r = n[n.length - 1];
	if (!r || r.type !== "text" || typeof r.value != "string") return;
	let i = Gl.exec(r.value);
	if (!i) return;
	let a = r.position, o = a?.start?.offset, s = a?.end?.offset;
	if (t !== null && typeof o == "number" && typeof s == "number") {
		let e = t.slice(o, s), n = Gl.exec(e);
		if (!n || n[1] !== i[1]) return;
	}
	let c = gn(i[1]);
	c !== "" && (r.value = r.value.slice(0, i.index), r.value === "" && n.pop(), e.data = {
		...e.data ?? {},
		nowoHeadingId: c
	});
}
function ql(e, t) {
	let n = (e) => {
		e.type === "heading" ? Kl(e, t) : e.type !== "code" && e.type !== "html" && e.children?.forEach(n);
	};
	n(e);
}
function Jl(e) {
	return e.type === "text" || e.type === "inlineCode" ? typeof e.value == "string" ? e.value : "" : (e.children ?? []).map(Jl).join("");
}
function Yl(e) {
	let t = [], n = (e) => {
		t.length >= 1e3 || (e.type === "heading" ? t.push(e) : e.type !== "code" && e.type !== "html" && e.children?.forEach(n));
	};
	n(e);
	let r = vn(t.map((e) => ({
		text: Jl(e),
		explicit: String(e.data?.nowoHeadingId ?? "")
	})));
	t.forEach((e, t) => {
		e.data = {
			...e.data ?? {},
			nowoResolvedId: r[t]
		};
	});
}
var Xl = {
	[Ul]: Object.assign((e) => {
		let t = gn(e.id);
		return t ? ` {#${t}}` : "";
	}, { peek: () => " " }),
	[Wl]: Object.assign((e) => typeof e.value == "string" ? e.value : "", { peek: () => " " })
};
function Zl(e) {
	let t = Gl.exec(e);
	if (!t) return null;
	let n = e.slice(t.index);
	return [e.slice(0, t.index), n.replace("{#", "\\{#")];
}
// src/Resources/assets/src/dialect/remark-dialect.ts
var Ql = /* @__PURE__ */ new Set([
	"code",
	"inlineCode",
	"link",
	"linkReference",
	"html",
	"math",
	"inlineMath",
	"definition"
]), $l = "[A-Za-z][\\w-]*[\\[{]", eu = [
	{
		character: "\r",
		inConstruct: ["leafDirectiveLabel", "containerDirectiveLabel"]
	},
	{
		character: "\n",
		inConstruct: ["leafDirectiveLabel", "containerDirectiveLabel"]
	},
	{
		character: ":",
		before: "[^:]",
		after: $l,
		inConstruct: ["phrasing"]
	},
	{
		atBreak: !0,
		character: ":",
		after: $l
	},
	{
		afterNode: "textDirective",
		character: ":",
		inConstruct: ["phrasing"]
	},
	{
		atBreak: !0,
		before: ":+",
		character: ":"
	}
], tu = (e) => e.type === "textDirective" && (e.children?.length ?? 0) === 0 && Object.keys(e.attributes ?? {}).length === 0;
function nu(e) {
	if (!e.children || Ql.has(e.type)) return;
	let t = [];
	for (let n of e.children) {
		let e = tu(n) ? {
			type: "text",
			value: `:${n.name ?? ""}`
		} : n, r = t[t.length - 1];
		e.type === "text" && r?.type === "text" ? r.value = `${r.value ?? ""}${e.value ?? ""}` : t.push(e.type === "text" ? { ...e } : e);
	}
	let n = [];
	for (let e of t) e.type === "text" && typeof e.value == "string" ? n.push(...At(e.value)) : (nu(e), n.push(e));
	e.children = n;
}
var ru = /^ {0,3}(`{3,}|~{3,})/;
function iu(e, t) {
	let n = null;
	return e.split("\n").map((e) => {
		let r = ru.exec(e);
		return n === null ? r ? (n = r[1], e) : t(e) : (r && r[1][0] === n[0] && r[1].length >= n.length && e.trim() === r[1] && (n = null), e);
	}).join("\n");
}
var au = (e) => iu(e, (e) => e.replace(/^( {0,3}:{3,}) *(\{)/, "$1align$2")), ou = (e) => iu(e, (e) => e.replace(/^( {0,3}:{3,})align\{/, "$1 {")), su = (e) => iu(e, (e) => e.replace(/^((?:[ \t]*>)*[ \t]*(?:(?:[*+-]|\d+[.)])[ \t]+(?:\[[ xX]\][ \t]+)?)?)<br \/>[ \t]*$/, (e, t) => t.trimEnd())).replace(/\n{3,}/g, "\n\n");
function cu() {
	let e = this.data(), t = this.parser, n = null;
	t && (this.parser = (e, r) => (n = au(e), t(n, r)));
	let r = this.compiler;
	r && (this.compiler = (e, t) => {
		let n = r(e, t);
		return typeof n == "string" ? su(ou(n)) : n;
	});
	let i = (t, n) => {
		(e[t] ??= []).push(n);
	}, a = _l();
	return i("micromarkExtensions", Wc()), i("fromMarkdownExtensions", gl()), i("toMarkdownExtensions", {
		...a,
		unsafe: eu,
		handlers: {
			...a.handlers,
			wikiRef: (e) => kt.wikiRef(e),
			mention: (e) => kt.mention(e),
			tablerIcon: (e) => kt.tablerIcon(e),
			...Xl
		}
	}), (e, t) => {
		let r = n ?? (typeof t?.value == "string" ? au(t.value) : null);
		n = null, ql(e, r), nu(e), Yl(e);
	};
}
// src/Resources/assets/src/nodes/inline-refs.ts
function lu(e, t) {
	let n = Lt(t);
	if (!n) return e;
	let r = e.indexOf("#");
	return `${r === -1 ? e : e.slice(0, r)}#${bn}${n}`;
}
var uu = Pe("nowoDialect", () => cu), du = Ne("wikiRef", () => ({
	group: "inline",
	inline: !0,
	atom: !0,
	selectable: !0,
	attrs: {
		pageId: { default: "" },
		anchor: { default: "" }
	},
	parseDOM: [{
		tag: "a[data-wiki-ref]",
		getAttrs: (e) => {
			let t = e, n = t.dataset.wikiRef ?? "", r = t.dataset.anchor ?? "", i = Lt(r);
			return Mt(n) && (r === "" || i !== "") ? {
				pageId: n,
				anchor: i
			} : !1;
		}
	}],
	toDOM: (e) => [
		"a",
		{
			"data-wiki-ref": e.attrs.pageId,
			"data-anchor": Lt(e.attrs.anchor)
		},
		`[[wiki:${e.attrs.pageId}]]`
	],
	parseMarkdown: {
		match: ({ type: e }) => e === "wikiRef",
		runner: (e, t, n) => {
			e.addNode(n, {
				pageId: t.pageId,
				anchor: Lt(t.anchor)
			});
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === "wikiRef",
		runner: (e, t) => {
			e.addNode("wikiRef", void 0, void 0, {
				pageId: t.attrs.pageId,
				anchor: t.attrs.anchor
			});
		}
	}
})), fu = Re(du.node, (e) => (t) => {
	let n = e.get(jt.key), r = document.createElement("a");
	r.className = "nowo-milkdown-ref", r.contentEditable = "false", r.dataset.wikiRef = t.attrs.pageId;
	let i = Lt(t.attrs.anchor);
	i && (r.dataset.anchor = i);
	let a = Nt(n, "file-text");
	a && r.append(a);
	let o = document.createElement("span");
	return o.className = "nowo-milkdown-ref__label", o.textContent = W(n, "ref.loading"), r.append(o), n.resolvePage(t.attrs.pageId).then((e) => {
		if (e.visible) {
			let a = i ? n.sectionText?.(t.attrs.pageId, i) : void 0;
			o.textContent = e.title + (i ? ` › ${a || `#${i}`}` : ""), e.url && (r.href = lu(e.url, i));
		} else r.classList.add("nowo-milkdown-ref--hidden"), o.textContent = W(n, "ref.hidden"), r.removeAttribute("href");
	}), {
		dom: r,
		ignoreMutation: () => !0
	};
}), pu = Ne("mention", () => ({
	group: "inline",
	inline: !0,
	atom: !0,
	selectable: !0,
	attrs: { handle: { default: "" } },
	parseDOM: [{
		tag: "span[data-mention]",
		getAttrs: (e) => {
			let t = e.dataset.mention ?? "";
			return Ft(t) ? { handle: t } : !1;
		}
	}],
	toDOM: (e) => [
		"span",
		{
			"data-mention": e.attrs.handle,
			class: "nowo-milkdown-mention"
		},
		`@${e.attrs.handle}`
	],
	parseMarkdown: {
		match: ({ type: e }) => e === "mention",
		runner: (e, t, n) => {
			e.addNode(n, { handle: t.handle });
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === "mention",
		runner: (e, t) => {
			e.addNode("mention", void 0, void 0, { handle: t.attrs.handle });
		}
	}
})), mu = Re(pu.node, (e) => (t) => {
	let n = e.get(jt.key), r = String(t.attrs.handle), i = document.createElement("span");
	return i.className = "nowo-milkdown-mention", i.dataset.mention = r, i.title = `@${r}`, i.textContent = `@${r}`, n.resolveUser(r).then((e) => {
		e && (i.textContent = e);
	}), {
		dom: i,
		ignoreMutation: () => !0
	};
}), hu = Ne("tablerIcon", () => ({
	group: "inline",
	inline: !0,
	atom: !0,
	selectable: !0,
	attrs: { name: { default: "" } },
	parseDOM: [{
		tag: "span[data-tabler]",
		getAttrs: (e) => {
			let t = e.dataset.tabler ?? "";
			return Ot(t) ? { name: t } : !1;
		}
	}],
	toDOM: (e) => [
		"span",
		{
			"data-tabler": e.attrs.name,
			class: "nowo-milkdown-tabler"
		},
		`:tabler-${e.attrs.name}:`
	],
	parseMarkdown: {
		match: ({ type: e }) => e === "tablerIcon",
		runner: (e, t, n) => {
			e.addNode(n, { name: t.name });
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === "tablerIcon",
		runner: (e, t) => {
			e.addNode("tablerIcon", void 0, void 0, { name: t.attrs.name });
		}
	}
})), gu = [
	uu,
	du,
	fu,
	pu,
	hu,
	Re(hu.node, (e) => (t) => {
		let n = e.get(jt.key), r = document.createElement("span");
		r.className = "nowo-milkdown-tabler", r.dataset.tabler = t.attrs.name;
		let i = String(t.attrs.name), a = () => {
			r.replaceChildren(), r.removeAttribute("role"), r.removeAttribute("aria-label"), r.classList.add("nowo-milkdown-tabler--unknown"), r.title = W(n, "icon.unknown"), r.textContent = `:tabler-${i}:`;
		}, o = Nt(n, i);
		return o ? (r.setAttribute("role", "img"), r.setAttribute("aria-label", i), r.append(o), n.icons.has(i) && n.spriteUrl || tc.catalog().then((e) => {
			e.hasIcon(i) || a();
		}).catch(a)) : a(), {
			dom: r,
			ignoreMutation: () => !0
		};
	})
].flat(), _u = Re(ut.node, (e) => (t, n, r) => {
	let i = e.get(jt.key), a = document.createElement("li"), o = (e) => e.attrs.checked !== null && e.attrs.checked !== void 0;
	if (!o(t)) return {
		dom: a,
		contentDOM: a,
		update: (e) => e.type === t.type && !o(e)
	};
	a.className = "nowo-milkdown-task", a.dataset.itemType = "task";
	let s = document.createElement("input");
	s.type = "checkbox", s.className = "nowo-milkdown-task__box", s.setAttribute("aria-label", W(i, "task.toggle")), s.contentEditable = "false";
	let c = document.createElement("div");
	c.className = "nowo-milkdown-task__content";
	let l = (e) => {
		s.checked = e.attrs.checked === !0, a.dataset.checked = String(e.attrs.checked === !0);
	};
	l(t);
	let u = () => {
		s.disabled = !n.editable;
	};
	u();
	let d = oc(n, u);
	return s.addEventListener("change", () => {
		if (!n.editable) return;
		let e = r();
		if (e === void 0 || e >= n.state.doc.content.size) return;
		let t = n.state.doc.nodeAt(e);
		t && n.dispatch(n.state.tr.setNodeMarkup(e, void 0, {
			...t.attrs,
			checked: s.checked
		}));
	}), a.append(s, c), {
		dom: a,
		contentDOM: c,
		update: (e) => e.type !== t.type || !o(e) ? !1 : (l(e), !0),
		stopEvent: (e) => e.target === s,
		destroy: d,
		ignoreMutation: (e) => e.type !== "selection" && (e.target === s || e.target === a && e.type === "attributes")
	};
}), vu = [
	["[data-role=\"x-line-drag-handle\"] .add-button", "table.add_column"],
	["[data-role=\"y-line-drag-handle\"] .add-button", "table.add_row"],
	["[data-role=\"col-drag-handle\"]", "table.drag_column"],
	["[data-role=\"row-drag-handle\"]", "table.drag_row"],
	["[data-role=\"col-drag-handle\"] [data-type=\"delete_col\"]", "table.delete_column"],
	["[data-role=\"row-drag-handle\"] [data-type=\"delete_row\"]", "table.delete_row"],
	["[data-type=\"align_col_left\"]", "table.align_left"],
	["[data-type=\"align_col_center\"]", "table.align_center"],
	["[data-type=\"align_col_right\"]", "table.align_right"],
	[".language-button", "code.language"],
	[".copy-button", "code.copy"],
	[".preview-toggle-button", "code.preview"],
	[".search-box input", "code.language"]
], yu = (e) => !!(e.getAttribute("aria-label") || e.getAttribute("aria-labelledby") || e.getAttribute("title") || e.textContent?.trim());
function bu(e, t) {
	let n = 0;
	for (let [r, i] of vu) e.querySelectorAll(r).forEach((e) => {
		e.getAttribute("aria-label") || e.textContent?.trim() || (e.setAttribute("aria-label", W(t, i)), e.tagName !== "BUTTON" && e.tagName !== "INPUT" && !e.getAttribute("role") && e.setAttribute("role", "button"), n++);
	});
	return e.querySelectorAll("button, [role=\"button\"]").forEach((e) => {
		yu(e) || (e.setAttribute("aria-label", W(t, "editor.button")), n++);
	}), n;
}
function xu(e, t) {
	bu(e, t);
	let n = !1, r = new MutationObserver(() => {
		n || (n = !0, queueMicrotask(() => {
			n = !1, bu(e, t);
		}));
	});
	return r.observe(e, {
		childList: !0,
		subtree: !0
	}), () => r.disconnect();
}
function Su(e, t, n) {
	let r = {
		role: "textbox",
		"aria-multiline": "true"
	};
	return t ? r["aria-labelledby"] = t : r["aria-label"] = e, n && (r["aria-readonly"] = "true"), r;
}
// src/Resources/assets/src/triggers.ts
var Cu = async (e, t) => {
	let n = await fetch(e, {
		signal: t,
		credentials: "same-origin",
		headers: { Accept: "application/json" }
	});
	if (!n.ok) throw Error(`${n.status}`);
	return n.json();
}, wu = (e, t) => `${e}${e.includes("?") ? "&" : "?"}q=${encodeURIComponent(t)}`;
async function Tu(e, t, n, r) {
	let i = await e(wu(t, n), r);
	return Array.isArray(i) ? i.filter((e) => !!e && typeof e == "object" && typeof e.id == "string" && typeof e.label == "string").slice(0, 10) : [];
}
function Eu(e, t, n, r) {
	n && e.dispatch(e.state.tr.replaceWith(t.from, t.to, n.create(r)).insertText(" ").scrollIntoView());
}
var Du = "__browse_icons", Ou = (e) => e !== "" && !/^[\x20-\x7e]*$/.test(e) && [...e].length <= 8;
function ku(e, t) {
	let { options: n, runtime: r, remember: i } = t, a = t.fetcher ?? Cu, o = [], s = n.suggestions["[["], c = n.suggestions["@"], l = n.suggestions[":"];
	if (s && !n.features.includes("link_picker") && o.push({
		name: "page",
		match: /\[\[([^\]\n]{0,60})$/,
		source: async (e, t) => (await Tu(a, s, e, t)).filter((e) => Mt(e.id)).map((e) => (i({
			id: e.id,
			title: e.label,
			url: Rt(e.url),
			visible: !0
		}), {
			id: e.id,
			label: e.label,
			hint: e.hint,
			icon: "file-text"
		})),
		apply: (e, t, n) => Eu(e, t, e.state.schema.nodes.wikiRef, {
			pageId: n.id,
			anchor: ""
		})
	}), c && o.push({
		name: "mention",
		match: /(?:^|[\s(])@([\w.-]{0,30})$/,
		lead: (e) => +!e[0].startsWith("@"),
		source: async (e, n) => (await Tu(a, c, e, n)).filter((e) => Ft(e.id)).map((e) => (t.rememberUser?.(e.id, e.label), {
			id: e.id,
			label: e.label,
			hint: e.hint ?? `@${e.id}`
		})),
		apply: (e, t, n) => Eu(e, t, e.state.schema.nodes.mention, { handle: n.id })
	}), l || n.icons.length > 0 || r.catalogUrl) {
		let e = Pt(r) ? [{
			id: Du,
			label: W(r, "icon.browse"),
			glyph: "search"
		}] : [];
		o.push({
			name: "icon",
			match: /(?:^|[\s(]):([a-z0-9_+-]{0,30})$/,
			lead: (e) => +!e[0].startsWith(":"),
			source: async (t, i) => {
				let o = t.toLowerCase();
				if (l) return [...(await Tu(a, l, t, i)).map((e) => e.id.startsWith("tabler-") && r.icons.has(e.id.slice(7)) ? {
					id: e.id,
					label: e.label,
					hint: e.hint,
					icon: e.id.slice(7)
				} : Ou(e.id) ? {
					id: e.id,
					label: e.label,
					hint: e.hint,
					emoji: e.id
				} : null).filter((e) => e !== null).slice(0, 10 - e.length), ...e];
				let s = Cn.filter(([e]) => e.includes(o)).slice(0, 4).map(([e, t]) => ({
					id: t,
					label: e,
					emoji: t
				})), c = wn(n.icons, await nc(r));
				return [
					...Sn(c, o, 10 - s.length - e.length).names.map((e) => ({
						id: `tabler-${e}`,
						label: e,
						icon: e
					})),
					...s,
					...e
				];
			},
			apply: (e, t, n) => {
				if (n.id === "__browse_icons") {
					let n = e.state.doc.textBetween(t.from, t.to).replace(/^:/, "");
					e.dispatch(e.state.tr.delete(t.from, t.to)), ic(e, r, n);
				} else n.id.startsWith("tabler-") && Ot(n.id.slice(7)) ? Eu(e, t, e.state.schema.nodes.tablerIcon, { name: n.id.slice(7) }) : e.dispatch(e.state.tr.insertText(n.id, t.from, t.to).scrollIntoView());
			}
		});
	}
	if (n.features.includes("slash_menu")) {
		let t = Au(e, n, r);
		o.push({
			name: "slash",
			match: /^\/([\w-]{0,20})$/,
			source: async (e) => {
				let n = e.toLowerCase();
				return t.filter((e) => e.item.id.includes(n) || e.item.label.toLowerCase().includes(n)).map((e) => e.item);
			},
			apply: (e, n, r) => {
				e.dispatch(e.state.tr.delete(n.from, n.to)), t.find((e) => e.item.id === r.id)?.run(e);
			}
		});
	}
	return o;
}
function Au(e, t, n) {
	let r = (e) => e.state.schema.nodes, i = (e) => (t) => {
		e(t);
	}, a = (e, t) => ({
		item: {
			id: e,
			label: W(n, `slash.${e}`),
			...n.menuIcons ? { glyph: nn(e) } : {}
		},
		run: t
	}), o = (e, t) => i((n) => ge(r(n)[e], t)(n.state, n.dispatch)), c = (e) => (t) => t.dispatch(t.state.tr.insertText(e)), l = (e, t) => i((n) => we(r(n).containerDirective, {
		name: e,
		label: "",
		attributes: qt(t)
	})(n.state, n.dispatch)), u = [
		a("text", o("paragraph")),
		a("h1", o("heading", { level: 1 })),
		a("h2", o("heading", { level: 2 })),
		a("h3", o("heading", { level: 3 })),
		a("bullet_list", i((e) => xn(r(e).bullet_list)(e.state, e.dispatch))),
		a("ordered_list", i((e) => xn(r(e).ordered_list)(e.state, e.dispatch))),
		a("task_list", (e) => {
			if (!xn(r(e).bullet_list)(e.state, e.dispatch)) return;
			let { $from: t } = e.state.selection;
			for (let n = t.depth; n > 0; n--) {
				let r = t.node(n);
				if (r.type.name === "list_item") {
					e.dispatch(e.state.tr.setNodeMarkup(t.before(n), void 0, {
						...r.attrs,
						checked: !1
					}));
					return;
				}
			}
		}),
		a("quote", i((e) => we(r(e).blockquote)(e.state, e.dispatch))),
		a("code", o("code_block", { language: "" })),
		a("table", () => e.get(M).call(s.key, {
			row: 3,
			col: 3
		})),
		a("divider", (e) => e.dispatch(e.state.tr.replaceSelectionWith(r(e).hr.create()).scrollIntoView())),
		a("callout", l("callout", { type: "info" })),
		a("details", l("details", { summary: W(n, "directive.summary") }))
	];
	t.features.includes("mermaid") && u.push(a("mermaid", o("code_block", { language: "mermaid" }))), t.features.includes("math") && u.push(a("math", o("code_block", { language: "LaTeX" }))), t.suggestions["[["] && u.push(a("page_link", t.features.includes("link_picker") ? (e) => n.openLinkPicker ? n.openLinkPicker(e, { tab: "page" }) : c("[[")(e) : c("[["))), t.suggestions["@"] && u.push(a("mention", c("@")));
	let d = n.pickFiles;
	if (d && u.push(a("file", (e) => d(e))), Pt(n) ? u.push(a("icon", (e) => void ic(e, n))) : t.suggestions[":"] && u.push(a("icon", c(":"))), d && t.features.includes("file_cards")) for (let e of [
		"link",
		"icon",
		"preview"
	]) u.push(a(`file_${e}`, (t) => d(t, e)));
	return u;
}
// src/Resources/assets/src/upload.ts
var ju = /^[a-z0-9][a-z0-9!#$&^_.+-]{0,63}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/i, Mu = class extends Error {
	key;
	constructor(e) {
		super(e), this.key = e;
	}
};
function Nu(e, t) {
	let n = e.name.toLowerCase();
	return t.some((t) => {
		let r = t.toLowerCase();
		return r.startsWith(".") ? n.endsWith(r) : r.endsWith("/*") ? e.type.startsWith(r.slice(0, -1)) : e.type === r;
	});
}
function Pu(e, t) {
	if (t.maxSize > 0 && e.size > t.maxSize) throw new Mu("upload.too_large");
	if (t.accept.length !== 0 && !Nu(e, t.accept)) throw new Mu("upload.type");
}
function Fu(e, t = {}) {
	return Ut(e, t) || Rt(e).replace(/["'<>`{}\s\\]/g, (e) => e === "'" ? "%27" : encodeURIComponent(e));
}
function Iu(e, t, n) {
	return e.kind === "image" || e.kind === "file" ? e.kind : e.image === !0 ? "image" : e.image === !1 || n.acceptImages?.length && !Nu(t, n.acceptImages) ? "file" : t.type.startsWith("image/") ? "image" : "file";
}
function Lu(e, t, n) {
	let r = e && typeof e == "object" && !Array.isArray(e) ? e : {}, i = Rt(r.url) || Ut(r.url, n.hostSchemes ?? {}) || "";
	if (!i) return null;
	let a = hn(typeof r.name == "string" && r.name.trim() !== "" ? r.name : t.name);
	return {
		url: i,
		name: a,
		size: typeof r.size == "number" && Number.isSafeInteger(r.size) && r.size >= 0 ? r.size : t.size,
		type: typeof r.type == "string" && ju.test(r.type) ? r.type.toLowerCase() : ju.test(t.type) ? t.type.toLowerCase() : "",
		kind: Iu(r, t, n),
		alt: typeof r.alt == "string" ? r.alt.trim() === "" ? "" : hn(r.alt) : a.replace(/\.[^.]+$/, "")
	};
}
function Ru(e, t, n, r = () => new XMLHttpRequest()) {
	return new Promise((i, a) => {
		let o = r();
		o.open("POST", t.url), o.withCredentials = !0, o.setRequestHeader("Accept", "application/json"), t.csrfToken && o.setRequestHeader("X-CSRF-Token", t.csrfToken), o.upload.addEventListener("progress", (e) => {
			e.lengthComputable && e.total > 0 && n(Math.round(e.loaded / e.total * 100));
		}), o.addEventListener("error", () => a(new Mu("upload.failed"))), o.addEventListener("load", () => {
			if (o.status < 200 || o.status >= 300) {
				a(new Mu(o.status === 413 ? "upload.too_large" : o.status === 415 ? "upload.type" : "upload.failed"));
				return;
			}
			let n;
			try {
				n = JSON.parse(o.responseText);
			} catch {
				n = {};
			}
			let r = Lu(n, e, t);
			r ? i(r) : a(new Mu("upload.failed"));
		});
		let s = new FormData();
		s.append("file", e, e.name), o.send(s);
	});
}
function zu(e, t, n = !1, r = "card", i = {}) {
	if (t.kind === "image" && e.nodes.image) return e.nodes.image.create({
		src: t.url,
		alt: t.alt,
		title: ""
	});
	let a = Fu(t.url, i);
	if (n && a && e.nodes.leafDirective) {
		let n = {
			href: a,
			size: String(t.size)
		};
		return t.type && (n.type = t.type), (r === "link" || r === "icon" || r === "preview") && (n.view = r), e.nodes.leafDirective.create({
			name: "file",
			label: t.name,
			attributes: qt(n)
		});
	}
	let o = e.marks.link;
	return o ? e.text(t.name, [o.create({
		href: t.url,
		title: null
	})]) : e.text(t.name);
}
async function Bu(e, t, n, r, i, a = Ru, o = () => void 0, s = "card") {
	try {
		Pu(e, t), n("upload.uploading", {
			name: e.name,
			percent: 0
		}), o(0);
		let c = zu(r, await a(e, t, (t) => {
			n("upload.uploading", {
				name: e.name,
				percent: t
			}), o(t);
		}), i, s, t.hostSchemes);
		return n("upload.done", { name: e.name }), {
			node: c,
			error: null
		};
	} catch (t) {
		let r = t instanceof Mu ? t.key : "upload.failed";
		return n(r, { name: e.name }, !0), {
			node: null,
			error: r
		};
	}
}
// src/Resources/assets/src/plugins/file-drop.ts
var Vu = new L("nowo-milkdown-file-drop"), Hu = 0, Uu = (e) => !!e && ((e.files?.length ?? 0) > 0 || Array.from(e.types ?? []).includes("Files"));
function Wu(e, t) {
	let n = document.createElement("span");
	n.className = "nowo-milkdown-upload", n.contentEditable = "false", n.dataset.state = "waiting", n.setAttribute("aria-hidden", "true");
	let r = document.createElement("span");
	r.className = "nowo-milkdown-upload__name", r.textContent = t;
	let i = document.createElement("span");
	return i.className = "nowo-milkdown-upload__progress", i.textContent = W(e, "upload.waiting"), n.append(r, i), n;
}
function Gu(e) {
	let { runtime: t, announce: n } = e, r = /* @__PURE__ */ new Map(), i = new P({
		key: Vu,
		state: {
			init: () => O.empty,
			apply(e, n) {
				let i = n.map(e.mapping, e.doc), a = e.getMeta(Vu);
				if (!a) return i;
				a.add && (i = i.add(e.doc, a.add.map((e) => {
					let n = Wu(t, e.name);
					return r.set(e.id, n), be.widget(e.pos, n, {
						id: e.id,
						side: e.index + 1,
						ignoreSelection: !0
					});
				})));
				let c = (e) => {
					e !== void 0 && (i = i.remove(i.find(void 0, void 0, (t) => t.id === e)), r.delete(e));
				};
				if (c(a.remove), c(a.dismiss), a.error) {
					let { id: t, pos: n, message: r, index: l } = a.error;
					c(t);
					let u = s(r, () => o(t));
					i = i.add(e.doc, [be.widget(n, u, {
						id: t,
						side: -1e3 + l,
						ignoreSelection: !0,
						stopEvent: () => !0
					})]);
				}
				return i;
			}
		},
		props: { decorations: (e) => Vu.getState(e) }
	}), a = null, o = (e) => {
		a && !a.isDestroyed && a.dispatch(a.state.tr.setMeta(Vu, { dismiss: e }));
	}, s = (e, n) => {
		let r = document.createElement("span");
		r.className = "nowo-milkdown-upload nowo-milkdown-upload--error", r.contentEditable = "false", r.dataset.state = "error";
		let i = document.createElement("span");
		i.className = "nowo-milkdown-upload__message", i.textContent = e;
		let o = document.createElement("button");
		return o.type = "button", o.className = "nowo-milkdown-upload__dismiss", o.setAttribute("aria-label", W(t, "upload.dismiss")), o.textContent = "×", o.addEventListener("click", (e) => {
			e.preventDefault(), n(), a?.focus();
		}), r.append(i, o), r;
	}, c = (e, t) => {
		let n = Vu.getState(e)?.find(void 0, void 0, (e) => e.id === t) ?? [];
		return n.length ? n[0].from : null;
	};
	async function l(i, o, s, l = "card") {
		a = i;
		let u = e.upload;
		if (!u || !o.length) return;
		let d = o.map((e, t) => ({
			file: e,
			index: t,
			id: ++Hu
		}));
		i.dispatch(i.state.tr.setMeta(Vu, { add: d.map((e) => ({
			id: e.id,
			pos: s,
			name: e.file.name,
			index: e.index
		})) }));
		for (let a of d) {
			let o = r.get(a.id), { node: s, error: d } = await Bu(a.file, u, n, i.state.schema, e.cards, e.send, (e) => {
				o && (o.dataset.state = "uploading", o.lastElementChild.textContent = `${e}%`);
			}, l);
			if (i.isDestroyed) return;
			let f = c(i.state, a.id);
			if (f === null) continue;
			let p = i.state.tr;
			d === null ? (p.setMeta(Vu, { remove: a.id }), s && p.replaceRangeWith(f, f, s)) : p.setMeta(Vu, { error: {
				id: a.id,
				pos: f,
				index: a.index,
				message: W(t, d, { name: a.file.name })
			} }), i.dispatch(p);
		}
	}
	let u = () => (n("upload.off", {}), !0);
	return {
		plugin: i,
		props: {
			handleDOMEvents: {
				dragover: (t, n) => (!t.editable || !e.upload) && Uu(n.dataTransfer) ? (n.preventDefault(), !0) : !1,
				drop: (t, n) => {
					let r = Array.from(n.dataTransfer?.files ?? []);
					if (!r.length || t.dragging) return !1;
					if (n.preventDefault(), !t.editable || !e.upload) return u();
					let i;
					try {
						i = t.posAtCoords({
							left: n.clientX,
							top: n.clientY
						})?.pos;
					} catch {
						i = void 0;
					}
					return l(t, r, i ?? t.state.selection.from), !0;
				}
			},
			handlePaste: (t, n) => {
				let r = n.clipboardData, i = Array.from(r?.files ?? []);
				if (!i.length || r?.getData("text/html")) return !1;
				if (n.preventDefault(), !e.upload) return u();
				let a = t.state.tr.deleteSelection();
				return t.dispatch(a), l(t, i, t.state.selection.from), !0;
			}
		},
		uploadFiles: l
	};
}
// src/Resources/assets/src/plugins/insert-button.ts
var Ku = new L("nowo-milkdown-insert-button");
function qu(e) {
	let { selection: t } = e.state;
	if (!t.empty || !(t instanceof R)) return null;
	let n = t.$from;
	return n.depth !== 1 || n.parent.type.name !== "paragraph" || n.parent.content.size !== 0 ? null : n.before(1);
}
var Ju = class {
	view;
	button;
	host;
	target = null;
	constructor(e, t) {
		this.view = e, this.host = e.dom.closest(".nowo-milkdown") ?? document.body, this.button = document.createElement("button"), this.button.type = "button", this.button.tabIndex = -1, this.button.className = "nowo-milkdown-insert-button", this.button.setAttribute("aria-label", W(t, "insert.button")), this.button.textContent = "+", this.button.hidden = !0, this.button.addEventListener("mousedown", (e) => e.preventDefault()), this.button.addEventListener("click", () => this.insert()), this.host.append(this.button), e.dom.addEventListener("focus", this.refresh), e.dom.addEventListener("blur", this.refresh), this.update(e);
	}
	update(e) {
		this.target = e.editable && e.hasFocus() ? qu(e) : null;
		let t = this.target === null ? null : e.nodeDOM(this.target);
		if (!t || typeof t.getBoundingClientRect != "function") {
			this.button.hidden = !0;
			return;
		}
		let n = t.getBoundingClientRect(), r = this.host.getBoundingClientRect();
		this.button.hidden = !1, this.button.style.top = `${Math.round(n.top - r.top)}px`, this.button.style.left = `${Math.round(Math.max(n.left - r.left - 60, 0))}px`;
	}
	insert() {
		let { view: e } = this;
		if (this.target === null || !e.editable) return;
		e.focus();
		let t = this.target + 1;
		e.dispatch(e.state.tr.setSelection(R.create(e.state.doc, t)).insertText("/", t).scrollIntoView());
	}
	refresh = () => this.update(this.view);
	destroy() {
		this.view.dom.removeEventListener("focus", this.refresh), this.view.dom.removeEventListener("blur", this.refresh), this.button.remove();
	}
}, Yu = V((e) => new P({
	key: Ku,
	view: (t) => new Ju(t, e.get(jt.key))
})), Xu = "stable_heading_ids", Zu = [
	1,
	2,
	3,
	4,
	5,
	6
];
function Qu(e, t) {
	let n = e.attrs.id;
	if (!t && typeof n == "string" && n.startsWith("nowo-h-")) return "";
	let r = gn(n);
	return e.textContent.trim() === "" ? "" : r !== "" && r !== yn(e.textContent) ? r : "";
}
var $u = (e) => bn + (gn(e.attrs.id) || yn(e.textContent));
function ed(e) {
	return (t) => {
		let n = e(t), r = () => t.get(jt.key).features.has(Xu);
		return {
			...n,
			parseDOM: Zu.map((e) => ({
				tag: `h${e}`,
				getAttrs: (t) => ({
					level: e,
					id: r() && typeof t != "string" ? gn(t.id) : ""
				})
			})),
			toDOM: (e) => [
				`h${e.attrs.level}`,
				{
					...t.get(et.key)(e),
					id: $u(e)
				},
				0
			],
			parseMarkdown: {
				match: ({ type: e }) => e === "heading",
				runner: (e, t, n) => {
					let i = t.data ?? {};
					e.openNode(n, {
						level: t.depth,
						id: gn(r() ? i.nowoResolvedId : i.nowoHeadingId)
					}), e.next(t.children), e.closeNode();
				}
			},
			toMarkdown: {
				match: (e) => e.type.name === "heading",
				runner: (e, t) => {
					e.openNode("heading", void 0, { depth: t.attrs.level });
					let n = t.content;
					n.lastChild?.type.name === "hardbreak" && (n = n.cut(0, n.size - n.lastChild.nodeSize));
					let i = n.lastChild, a = i && i.isText && i.marks.length === 0 ? Zl(i.text ?? "") : null;
					i && a ? (e.next(n.cut(0, n.size - i.nodeSize)), a[0] !== "" && e.addNode("text", void 0, a[0]), e.addNode(Wl, void 0, a[1])) : e.next(n);
					let o = Qu(t, r());
					o !== "" && e.addNode(Ul, void 0, void 0, { id: o }), e.closeNode();
				}
			}
		};
	};
}
// src/Resources/assets/src/editor.ts
var td = "_nowo_milkdown_collab", nd = "_nowo_milkdown_collab_seq", rd = "_nowo_milkdown_collab_epoch", id = 0, ad = 4e3, od = (e) => e.replace(/\r\n?/g, "\n");
function sd(e) {
	let t = e.dataset.theme;
	if (t === "dark") return !0;
	if (t === "light") return !1;
	let n = e.parentElement?.closest("[data-theme]");
	return n ? n.dataset.theme === "dark" : typeof matchMedia == "function" && matchMedia("(prefers-color-scheme: dark)").matches;
}
function cd(e) {
	let t = e.ownerDocument, n = [...t.querySelectorAll("a[href], area[href], button, input:not([type=\"hidden\"]), select, textarea, summary, iframe, audio[controls], video[controls], [contenteditable]:not([contenteditable=\"false\"]), [tabindex]")].filter((n) => !(e.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) || Number(n.getAttribute("tabindex") ?? 0) < 0 || n.disabled ? !1 : n.getClientRects().length > 0 && t.defaultView?.getComputedStyle(n).visibility === "visible");
	for (let e of n.reverse()) if (e.focus(), t.activeElement === e) return !0;
	return !1;
}
function ld(e) {
	if (!e.id) return null;
	let t = document.querySelector(`label[for="${CSS.escape(e.id)}"]`);
	return t && !t.id && (t.id = `${e.id}_label`), t;
}
function ud(e, t) {
	let n = document.createElement("div");
	n.className = "nowo-milkdown__actions";
	let r = document.createElement("div");
	r.className = "nowo-milkdown__surface";
	let i = document.createElement("div");
	i.className = "nowo-milkdown__status", i.setAttribute("role", "status"), i.setAttribute("aria-live", "polite");
	let a = document.createElement("div");
	a.className = "nowo-milkdown__alert", a.setAttribute("role", "alert"), e.append(n, r, i, a);
	let o = null, s = null, c = () => {
		o && clearTimeout(o), o = null, s !== null && i.textContent === s && (i.textContent = ""), s = null;
	};
	return r.addEventListener("keydown", c), r.addEventListener("pointerdown", c), {
		bar: n,
		surface: r,
		status: i,
		announce: (e, n, r = !1, l = !1) => {
			c();
			let u = W(t, e, n);
			(r ? a : i).textContent = u, r || (a.textContent = ""), l && !r && (s = u, o = setTimeout(c, ad));
		}
	};
}
function dd(e, t, n, r = null) {
	let i = document.createElement("button");
	i.type = "button", i.className = "nowo-milkdown__action";
	let a = r ? rn(r, "nowo-milkdown__action-icon") : null;
	return a && i.append(a), i.append(t), i.addEventListener("click", n), e.append(i), i;
}
async function fd(e, t = {}) {
	let n = e.querySelector("textarea");
	if (!n) throw Error("nowo-milkdown: the widget has no textarea");
	let r = {
		...Qs(e.dataset.nowoMilkdownOptions),
		...ec(e.ownerDocument),
		...t
	};
	r.hostSchemes = Vt(r.hostSchemes, r.hostUrlPatterns, r.hostUrlHosts);
	let i = zt(r.linkTitleUrl), a = Rs(r.mentionDisplay === "name" ? r.userTitleUrl : null), o = {
		...It(),
		messages: r.messages,
		spriteUrl: r.iconSpriteUrl,
		icons: new Set(r.icons),
		catalogUrl: r.iconCatalog ? xs("icons/") : null,
		menuIcons: r.menuIcons,
		resolvePage: i.resolve,
		resolveUser: a.resolve,
		features: new Set(r.features),
		colors: r.colors,
		nonce: r.nonce,
		dark: () => sd(e),
		hostSchemes: r.hostSchemes,
		previewSandbox: r.previewSandbox,
		previewWrittenUrls: r.previewWrittenUrls === !0,
		previewTypes: Bt(r.previewTypes),
		maxPreviews: r.maxPreviews
	};
	if (r.features.includes("link_picker") && !r.readonly) {
		let t = r.suggestions["[["], n = t && Ys(t) ? t : null;
		o.linkPickerPages = n !== null, o.openLinkPicker = (t, i, a) => void import("./chunks/link-CkKQL05F.js").then((s) => s.openLinkPicker(t, o, {
			root: e,
			candidatesUrl: n,
			sectionsUrl: r.linkSections,
			schemes: r.linkSchemes,
			fetcher: Cu
		}, i, a));
	}
	e.classList.add("nowo-milkdown"), e.dataset.theme = r.theme, e.style.setProperty("--nowo-milkdown-min-height", r.minHeight), n.hidden = !0, n.value = od(n.value);
	let { bar: s, surface: c, status: l, announce: u } = ud(e, o);
	r.version && e.insertBefore((await import("./chunks/version-vTwRPReb.js")).versionBanner(e, r.version, o), s);
	let d = ld(n), f = n.value;
	r.upload && (r.upload.hostSchemes = r.hostSchemes);
	let p = Gu({
		upload: r.upload,
		cards: r.features.includes("file_cards"),
		runtime: o,
		announce: u
	}), m = r.readonly ? null : r.upload, h = (e, t) => {
		if (!m) return;
		let n = document.createElement("input");
		n.type = "file", n.multiple = !0, m.accept.length && (n.accept = m.accept.join(",")), n.addEventListener("change", () => {
			let r = Array.from(n.files ?? []);
			r.length && !e.isDestroyed && p.uploadFiles(e, r, e.state.selection.from, t).then(() => {
				e.isDestroyed || e.focus();
			});
		}), n.click();
	};
	m && (o.pickFiles = h);
	let g = new sr({
		root: c,
		defaultValue: f
	}), _ = g.editor;
	await _.remove(Ye);
	let v = r.collaboration ? await import("./chunks/collab-8-64aq0B.js") : null, y = r.features.includes("context_menu") ? await import("./chunks/context-menu-D--YkXCY.js") : null, b = r.features.includes("block_actions") ? await import("./chunks/block-actions-DGS4EPcT.js") : null, x = r.features.includes("colors") ? await import("./chunks/colors-CUbAeFQg.js").then((e) => e.t) : null, S = r.features.includes("markdown_clipboard") ? await import("./chunks/markdown-clipboard-puSFYZMr.js") : null, C = r.comments ? await import("./chunks/comments-BkE96oZt.js") : null, w = null, T = null, E = r.comments ? {
		root: e,
		announce: (e, t) => u(e, t),
		yjs: () => w,
		canCreate: r.comments.canCreate
	} : null;
	_.config((e) => {
		if (e.set(jt.key, o), e.set(it.key, (e) => bn + yn(e.textContent)), e.update(lt.key, ed), e.update(ve, (e) => ({
			...e,
			attributes: {
				...Su(r.label || W(o, "editor.label"), d?.id ?? null, r.readonly),
				id: `nowo-milkdown-${++id}`
			}
		})), e.update(Jn.key, (e) => ({
			...e,
			uploader: async () => []
		})), e.update(ve, (e) => ({
			...e,
			handleDOMEvents: {
				...e.handleDOMEvents,
				...p.props.handleDOMEvents
			},
			handlePaste: (t, n, r) => p.props.handlePaste(t, n) || (e.handlePaste?.(t, n, r) ?? !1)
		})), S) {
			let t = S.smartPaste(S.markdownIo(e));
			e.update(ve, (e) => ({
				...e,
				handlePaste: (n, r, i) => t(n, r) || (e.handlePaste?.(n, r, i) ?? !1),
				transformPasted: (t, n, i) => S.cleanPasted(e.transformPasted ? e.transformPasted(t, n, i) : t, r.hostSchemes)
			}));
		}
	}).use(jt).use(gu).use(yc).use(mn).use(_u).use(sc).use(dn((e) => ku(e, {
		options: r,
		runtime: o,
		remember: i.remember,
		rememberUser: a.remember
	}))).use(pn).use(V(() => p.plugin)), r.mentionDisplay === "name" && _.use(mu);
	let D = Object.keys(r.hostSchemes).length > 0;
	(D || r.features.includes("image_block")) && _.use(fn), D && _.use(cn), r.features.includes("image_block") && _.use(ln), r.features.includes("insert_button") && !r.readonly && _.use(Yu);
	let O = !1, ee = !1, te = () => void 0;
	v && _.use(v.collab).use(V(() => v.waitPlugin(() => O, () => te()))), y && _.use(y.contextMenuPlugin), b && _.use(b.blockActionsPlugin(r.features.includes("block_drag"))), x && _.use(x.colorMenuPlugin), S && _.use(S.markdownClipboardPlugin((e, t) => u(e, {}, t, !0))), _.use((await import("./chunks/heading-ids-kD5Ox_mg.js")).headingIdsPlugin), r.features.includes("stable_heading_ids") && _.use((await import("./chunks/heading-stable-ids-CQmUVnb9.js")).stableIdsPlugin), o.openLinkPicker && _.use((await import("./chunks/link-trigger-BU-HVRq8.js")).linkTriggerPlugin), C && E && C.useComments(_, E, () => T), await Is(g, r, o);
	let ne = (e) => e;
	g.on((e) => e.markdownUpdated((e, t) => {
		let r = ne(t);
		r !== null && n.value !== r && (n.value = r, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
	})), (r.readonly || v) && g.setReadonly(!0), await g.create(), O = v !== null;
	let re = () => g.getMarkdown(), k = () => {
		let e = ne(re());
		e !== null && (n.value = e);
	}, A = n.form;
	A?.addEventListener("submit", k, !0), A?.addEventListener("formdata", k, !0);
	let ie = () => {
		O ? (ee = !0, c.focus({ preventScroll: !0 })) : _.action((e) => e.get(N).focus());
	};
	d?.addEventListener("click", ie);
	let ae = xu(c, o), oe = o.topBar ? (await import("./chunks/top-bar-DkNzJlXi.js")).watchTopBar(c, e, o.topBar, o, {
		run: (e) => _.action(e),
		focusEditor: () => _.action((e) => e.get(N).focus())
	}) : () => void 0, j = (e) => {
		if (Pt(o)) {
			ic(e, o);
			return;
		}
		let { $from: t } = e.state.selection, n = t.parent.textBetween(0, t.parentOffset, void 0, "￼");
		e.dispatch(e.state.tr.insertText(n === "" || /\s$/.test(n) ? ":" : " :")), e.focus();
	}, se = !!(r.suggestions[":"] || Pt(o));
	if (m && r.actionBarInsert.includes("file") && dd(s, W(o, "upload.button"), () => _.action((e) => h(e.get(N))), r.toolbarIcons ? "file-upload" : null), se && !r.readonly && r.actionBarInsert.includes("icon") && dd(s, W(o, "icon.button"), () => _.action((e) => j(e.get(N))), r.toolbarIcons ? "icons" : null), r.features.includes("insert_menu") && !r.readonly) {
		let e = [];
		m && e.push({
			id: "file",
			label: W(o, "menu.insert_file"),
			run: (e) => h(e)
		}), se && e.push({
			id: "icon",
			label: W(o, "slash.icon"),
			run: j,
			inline: !0
		}), _.action((t) => o.insert.push(...sn(Au(t, r, o), e)));
	}
	s.childElementCount || s.remove();
	let ce = null, le = () => void 0, ue = null;
	if (v && r.collaboration) {
		e.dataset.collab = "connecting", e.setAttribute("aria-busy", "true");
		let t = r.collaboration.topic, i = v, a = [...s.querySelectorAll("button")];
		a.forEach((e) => e.disabled = !0);
		let d = re(), p = !1;
		ne = (e) => O ? null : p && e === d ? f : e;
		let m = null, h = (e) => {
			if (!O) return;
			e.preventDefault(), e.stopImmediatePropagation();
			let t = e.submitter ?? null;
			m = {
				submitter: t,
				name: t?.name ?? "",
				value: t?.value ?? ""
			}, u("collab.save_waiting", {});
		}, y = () => {
			let e = m;
			if (m = null, !e || !A?.isConnected) return;
			let { submitter: t, name: n, value: r } = e;
			if (t?.isConnected && !t.disabled && t.form === A) {
				A.requestSubmit(t);
				return;
			}
			let i = null;
			n && (i = document.createElement("input"), i.type = "hidden", i.name = n, i.value = r, A.append(i)), A.requestSubmit(), i?.remove();
		};
		A?.addEventListener("submit", h, !0), c.setAttribute("tabindex", "-1");
		let b = () => {
			ee = !0, c.focus({ preventScroll: !0 });
		};
		c.addEventListener("pointerdown", b);
		let x = (e) => {
			e.key === "Tab" && e.shiftKey && e.type === "keydown" ? cd(c) ? e.preventDefault() : c.blur() : e.key !== "Tab" && e.key !== "Escape" && (e.stopPropagation(), e.ctrlKey || e.metaKey || e.altKey || /^F\d+$/.test(e.key) || e.preventDefault());
		}, S = [
			"keydown",
			"keypress",
			"keyup"
		];
		S.forEach((e) => c.addEventListener(e, x, !0));
		let T = () => {
			c.removeEventListener("pointerdown", b), S.forEach((e) => c.removeEventListener(e, x, !0));
		}, E = null, D = (e) => {
			E || (E = document.createElement("div"), E.className = "nowo-milkdown__notice", E.setAttribute("role", "alert"), l.before(E)), E.textContent = W(o, e);
		}, k = () => {
			if (e.querySelector(".nowo-milkdown__reload")) return;
			let t = document.createElement("button");
			t.type = "button", t.className = "nowo-milkdown__reload", t.textContent = W(o, "collab.reload"), t.addEventListener("click", () => i.page.reload()), l.after(t);
		}, ae = n.defaultValue === "" ? f : od(n.defaultValue), oe = v.startCollaboration(_, r.collaboration, ae, {
			onStatus: (t) => {
				e.dataset.collab = t, t === "online" && (p = !1, E?.remove(), E = null), t === "standalone" ? (p = !0, l.textContent = "", D("collab.standalone")) : u(`collab.${t}`, {});
			},
			onReloadPaused: () => {
				u("collab.reset_paused", {}), k();
			},
			onReplaced: () => {
				e.dataset.collab = "standalone", p = !0, l.textContent = "", D("collab.replaced"), k();
			},
			onReady: () => {
				O = !1, g.setReadonly(r.readonly), e.removeAttribute("aria-busy"), a.forEach((e) => e.disabled = !1), T();
				let t = (e) => !e || e === document.body || e === c, n = ee && (t(document.activeElement) || c.contains(document.activeElement));
				ee = !1, window.setTimeout(() => {
					c.removeAttribute("tabindex"), n && t(document.activeElement) && ie(), y();
				}, 0);
			},
			isUntouched: () => re() === d
		});
		te = oe.edited, ce = oe.provider, ue = oe.ready, C && (w = v.yjsAnchors(() => _.action((e) => e.get(N).state)));
		let j = ce, se = (e, t) => {
			let n = A?.querySelector(`input[name="${e}"]`) ?? null;
			t === null ? n?.remove() : (n || (n = document.createElement("input"), n.type = "hidden", n.name = e, A?.append(n)), n.value = t);
		}, de = () => {
			j.flush(!0);
			let e = j.status === "online" && oe.bound();
			se(td, e ? t : null);
			let n = e ? j.includedSeq : null;
			se(nd, n === null ? null : String(n)), se(rd, oe.bound() ? j.epoch : null);
		};
		A?.addEventListener("submit", de, !0);
		let fe = () => j.flush();
		c.addEventListener("focusout", fe), le = () => {
			A?.removeEventListener("submit", h, !0), c.removeEventListener("pointerdown", b), A?.removeEventListener("submit", de, !0), c.removeEventListener("focusout", fe), oe.stop();
		};
	}
	ue && await ue;
	let de = !1, fe = C && E ? C.commentsApi(_, E, () => T, () => !de) : void 0;
	fe && E?.canCreate && (o.comment = fe.start);
	let pe = () => void 0, me = r.comments;
	if (fe && C && me?.url && me.panel !== "none") {
		let t = me.url, { mountThreadPanel: n } = await import("./chunks/thread-ui-CXdn-hd3.js"), i = n({
			root: e,
			surface: c,
			options: {
				...me,
				url: t
			},
			runtime: o,
			api: () => fe,
			announce: u,
			tops: () => C.threadTops(_, c),
			hubUrl: r.collaboration?.hubUrl ?? null
		});
		T = {
			create: (e) => i.create(e.anchor),
			open: (e) => i.open(e),
			refresh: (e) => i.refresh(e),
			mount: (e) => i.mount(e)
		}, pe = () => i.destroy();
	}
	return {
		root: e,
		textarea: n,
		options: r,
		builder: g,
		provider: ce,
		...fe ? { comments: fe } : {},
		getMarkdown: re,
		setMarkdown: (e) => _.action(Ie(od(e))),
		focus: ie,
		destroy: async () => {
			de = !0, pe(), ae(), oe(), le(), A?.removeEventListener("submit", k, !0), A?.removeEventListener("formdata", k, !0), d?.removeEventListener("click", ie), await g.destroy(), e.querySelectorAll(".nowo-milkdown__version, .nowo-milkdown__actions, .nowo-milkdown__surface, .nowo-milkdown__status, .nowo-milkdown__alert, .nowo-milkdown__notice, .nowo-milkdown__reload").forEach((e) => e.remove()), n.hidden = !1;
		}
	};
}
// src/Resources/assets/src/logger.ts
function pd() {
	try {
		return globalThis.NOWO_CONSOLE === "quiet" || typeof document < "u" && document.documentElement.dataset.nowoConsole === "quiet";
	} catch {
		return !1;
	}
}
var md = {
	script: "color:#0ea5e9;font-weight:bold",
	debug: "color:#6b7280",
	info: "color:#2563eb",
	warn: "color:#d97706",
	error: "color:#dc2626;font-weight:bold"
}, hd = {
	script: "📦",
	debug: "🔍",
	info: "ℹ️",
	warn: "⚠️",
	error: "❌"
};
function gd(e) {
	return e.map((e) => typeof e == "object" && e && !(e instanceof Error) ? JSON.stringify(e) : e);
}
function _d(e, t = {}) {
	let n = `[${e}]`, { buildTime: r } = t, i = !1;
	return {
		scriptLoaded() {
			pd() || vd(e) || (r !== void 0 && r !== "" ? console.log(`%c${hd.script} ${n} script loaded, build: %c${r}`, md.script, "color:#059669") : console.log(`%c${hd.script} ${n} script loaded`, md.script));
		},
		setDebug(e) {
			i = e;
		},
		debug(...e) {
			i && (e.length > 0 ? console.debug(`%c${hd.debug} ${n}`, md.debug, ...gd(e)) : console.debug(`%c${hd.debug} ${n}`, md.debug));
		},
		info(...e) {
			i && (e.length > 0 ? console.info(`%c${hd.info} ${n}`, md.info, ...gd(e)) : console.info(`%c${hd.info} ${n}`, md.info));
		},
		warn(...e) {
			i && (e.length > 0 ? console.warn(`%c${hd.warn} ${n}`, md.warn, ...gd(e)) : console.warn(`%c${hd.warn} ${n}`, md.warn));
		},
		error(...e) {
			i && (e.length > 0 ? console.error(`%c${hd.error} ${n}`, md.error, ...gd(e)) : console.error(`%c${hd.error} ${n}`, md.error));
		}
	};
}
function vd(e) {
	let t = globalThis;
	t.__nowoScriptBannerNames instanceof Set || (t.__nowoScriptBannerNames = /* @__PURE__ */ new Set());
	let n = t.__nowoScriptBannerNames;
	return n.has(e) ? !0 : (n.add(e), !1);
}
_d("milkdown-editor", { buildTime: "2026-12-07 08:20 UTC" }).scriptLoaded(), bs(import.meta.url.replace(/[^/]*$/, ""));
var yd = "[data-nowo-milkdown-options]", bd = /* @__PURE__ */ new WeakMap();
function xd(e) {
	let t = bd.get(e);
	return t || (t = fd(e), bd.set(e, t), t.then(() => e.dispatchEvent(new CustomEvent("nowo-milkdown:ready", { bubbles: !0 })), (t) => {
		bd.delete(e), console.error("nowo-milkdown", t instanceof Error ? t.stack ?? t.message : t);
	})), t;
}
async function Sd(e) {
	let t = bd.get(e);
	t && (bd.delete(e), await (await t).destroy());
}
var Cd = (e) => bd.get(e);
function wd(e = document) {
	return [...e.querySelectorAll(yd)].map(xd);
}
function Td(e) {
	return class extends e {
		connect() {
			xd(this.element);
		}
		disconnect() {
			Sd(this.element);
		}
	};
}
var Ed = null, Dd = /* @__PURE__ */ new WeakSet(), Od = 4e3, kd = /* @__PURE__ */ new WeakMap();
async function Ad(e) {
	let t = e.closest("[data-nowo-milkdown-copy]"), n = t?.querySelector("[role=\"status\"]") ?? null;
	n && (clearTimeout(kd.get(n)), n.textContent = "");
	let r = t?.querySelector("template")?.content.textContent ?? "", i;
	try {
		await navigator.clipboard.writeText(r), i = !0;
	} catch {
		i = !1;
	}
	return n && (n.textContent = (i ? e.dataset.copied : e.dataset.failed) ?? "", kd.set(n, setTimeout(() => n.textContent = "", Od))), i;
}
function jd(e = document) {
	Dd.has(e) || (Dd.add(e), e.addEventListener("click", (e) => {
		let t = e.target?.closest?.("[data-nowo-milkdown-copy-markdown]");
		t && Ad(t);
	}));
}
function Md(e = document) {
	return e.querySelector("[data-nowo-milkdown-diff]") ? import("./chunks/diff-nav-H3DoJKtV.js").then((t) => t.bindDiffs(e)) : Promise.resolve(0);
}
function Nd(e = document) {
	let t = () => {
		wd(e), Md(e);
	};
	jd(e), e.readyState === "loading" ? e.addEventListener("DOMContentLoaded", t, { once: !0 }) : t(), e.addEventListener("turbo:load", t), Ed?.disconnect(), Ed = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof HTMLElement && (e.matches(yd) && xd(e), wd(e), Md(e.parentNode ?? e));
		});
	}), Ed.observe(e.documentElement, {
		childList: !0,
		subtree: !0
	});
}
var Pd = {
	mount: xd,
	unmount: Sd,
	mountAll: wd,
	instance: Cd,
	renderRichContent: Ms,
	createStimulusController: Td,
	start: Nd,
	contextMenu: { register: on }
};
typeof window < "u" && !window.NowoMilkdownEditor && (window.NowoMilkdownEditor = Pd, document.documentElement.hasAttribute("data-nowo-milkdown-manual") || Nd());
export { Od as COPY_STATUS_MS, jd as bindCopyButtons, Md as bindDiffNavigation, Ad as copySource, fd as createEditor, Td as createStimulusController, Cd as instance, xd as mount, wd as mountAll, on as registerContextMenuItem, Ms as renderRichContent, Nd as start, Sd as unmount };
