import { C as e, _ as t, a as n, b as r, c as i, d as a, f as o, g as s, h as c, i as l, m as u, n as d, o as f, p, r as m, s as h, t as g, u as _, v, w as y, x as b, y as x } from "./chunks/link-tooltip-Fwa9etQl.js";
import { $ as S, At as C, B as w, E as T, H as E, K as D, L as O, M as ee, Mt as k, N as te, Nt as ne, O as re, P as A, Q as ie, Qt as ae, R as j, Rt as M, S as oe, W as se, Z as ce, Zt as N, _ as le, _n as ue, _t as de, a as fe, an as pe, c as me, d as he, dt as ge, f as _e, fn as ve, ft as ye, g as P, gt as F, ht as I, i as be, in as xe, jt as Se, k as Ce, l as L, ln as we, lt as Te, mt as Ee, n as De, nn as Oe, p as ke, pn as Ae, qt as je, r as Me, rn as Ne, tn as R, un as z, yt as B } from "./chunks/lib-DgVvzyJX.js";
import { _ as Pe, a as Fe, c as Ie, d as Le, f as Re, g as ze, h as Be, m as Ve, n as V, p as He, t as Ue, u as H } from "./chunks/lib-CUfkyT3b.js";
import { n as We, r as Ge, t as Ke } from "./chunks/dist-wZi1Fvs_.js";
import { a as qe, i as Je, n as Ye, r as Xe, t as Ze } from "./chunks/lib-BJB5sVCv.js";
import { E as Qe, S as $e, T as et, a as tt, c as nt, f as rt, h as it, i as at, k as ot, l as st, m as ct, p as lt, s as ut, x as dt } from "./chunks/lib-BIOlkfvf.js";
import { t as ft, u as pt } from "./chunks/dist-Dp9NmXjb.js";
import { _ as U, c as mt, d as W, f as ht, h as gt, i as _t, l as vt, m as yt, n as bt, o as xt, p as St, s as Ct, u as wt, v as Tt } from "./chunks/floating-ui.dom-ChjjZ5Xh.js";
import { t as Et } from "./chunks/purify.es-CZ6K1J3y.js";
import { t as Dt } from "./chunks/mermaid-DlHlMzRD.js";
import { a as G, c as Ot, d as kt, f as At, i as K, l as jt, n as Mt, r as Nt, s as Pt, t as Ft, u as It } from "./chunks/runtime-C7u0aJ3m.js";
import { n as Lt, t as Rt } from "./chunks/link-titles-Cs1oogn7.js";
import { a as zt, c as Bt, i as Vt, n as Ht } from "./chunks/host-B9OpQQLe.js";
import { n as Ut } from "./chunks/link-url-Cna7131J.js";
import { i as Wt, n as Gt, r as Kt } from "./chunks/context-menu-registry-pF4wQco5.js";
import { a as qt, c as Jt, d as Yt, f as Xt, i as Zt, m as Qt, n as $t, o as en, p as tn, s as nn, t as rn, u as q } from "./chunks/directives-CKruJ4Ac.js";
import { a as an, i as on } from "./chunks/layer-o2wpoTkp.js";
import { a as sn, c as cn, f as ln, i as un, l as dn, n as fn, o as pn, p as mn } from "./chunks/keyboard-CSsUcwJQ.js";
import { a as hn, n as gn, o as _n, s as vn, t as yn } from "./chunks/heading-slug-CsUJpfFL.js";
import { i as bn } from "./chunks/dist-D_u_yJRK.js";
import { n as xn, r as Sn, t as Cn } from "./chunks/search-BYXNAND9.js";
// node_modules/.pnpm/@milkdown+plugin-clipboard@7.25.0/node_modules/@milkdown/plugin-clipboard/lib/index.js
function wn(e) {
	if (!e) return !1;
	if (Array.isArray(e)) return e.length > 1 ? !1 : wn(e[0]);
	let t = e.content;
	return t ? wn(t) : e.type === "text";
}
function Tn(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/plugin-clipboard",
		...t
	} }), e;
}
function En(e) {
	return e === "markdown" || e === "plaintext";
}
function Dn(e) {
	let t = e.getData("vscode-editor-data");
	if (!t) return null;
	try {
		let e = JSON.parse(t)?.mode;
		return typeof e == "string" && e.length > 0 ? e : null;
	} catch {
		return null;
	}
}
function On(e, t) {
	let n = S(t);
	if (n) return e.dispatch(e.state.tr.replaceSelectionWith(n, !0)), !0;
	try {
		return e.dispatch(e.state.tr.replaceSelection(t)), !0;
	} catch {
		return !1;
	}
}
var kn = /* @__PURE__ */ (() => {
	let e = H((e) => {
		let t = e.get(te);
		e.update(le, (e) => ({
			...e,
			editable: e.editable ?? (() => !0),
			transformPastedHTML: (t, n) => {
				let r = e.transformPastedHTML;
				return r && (t = r(t, n)), t.includes("docs-internal-guid") && (t = t.replace(/<b[^>]*id="docs-internal-guid[^"]*"[^>]*>([\s\S]*)<\/b>/, "$1"), t = t.replace(/<div[^>]*>(<table[\s\S]*?<\/table>)<\/div>/g, "$1")), t;
			}
		}));
		let n = new F("MILKDOWN_CLIPBOARD");
		return new I({
			key: n,
			props: {
				handlePaste: (n, r, i) => {
					let a = e.get(T), o = n.props.editable?.(n.state), { clipboardData: s } = r;
					if (!o || !s || n.state.selection.$from.node().type.spec.code) return !1;
					let c = s.getData("text/plain"), l = Dn(s), u = En(l);
					if (c && l && !u) {
						let { tr: e } = n.state, r = ce("code_block", t);
						return e.replaceSelectionWith(r.create({ language: l })).setSelection(B.near(e.doc.resolve(Math.max(0, e.selection.from - 2)))).insertText(c.replace(/\r\n?/g, "\n")), n.dispatch(e), !0;
					}
					let d = u ? "" : s.getData("text/html");
					if (d.length === 0 && c.length === 0) return !1;
					if (d.length > 0 && i) return On(n, i);
					let f = C.fromSchema(t), p;
					if (d.length === 0) {
						let e = a(c);
						if (!e || typeof e == "string") return !1;
						p = Se.fromSchema(t).serializeFragment(e.content);
					} else {
						let e = document.createElement("template");
						e.innerHTML = d, p = e.content.cloneNode(!0), e.remove();
					}
					return On(n, f.parseSlice(p));
				},
				clipboardTextSerializer: (n) => {
					let r = e.get(A);
					if (wn(n.content.toJSON())) return n.content.textBetween(0, n.content.size, "\n\n");
					let i = t.topNodeType.createAndFill(void 0, n.content);
					return i ? r(i) : "";
				}
			}
		});
	});
	return Tn(e, { displayName: "Prose<clipboard>" }), e;
})();
// node_modules/.pnpm/@milkdown+plugin-history@7.25.0/node_modules/@milkdown/plugin-history/lib/index.js
function An(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/plugin-history",
		...t
	} }), e;
}
var jn = /* @__PURE__ */ (() => {
	let e = Ue("Undo", () => () => Ge);
	return An(e, { displayName: "Command<undo>" }), e;
})(), Mn = /* @__PURE__ */ (() => {
	let e = Ue("Redo", () => () => We);
	return An(e, { displayName: "Command<redo>" }), e;
})(), Nn = /* @__PURE__ */ (() => {
	let e = V({}, "historyProviderConfig");
	return An(e, { displayName: "Ctx<historyProviderConfig>" }), e;
})(), Pn = /* @__PURE__ */ [
	Nn,
	/* @__PURE__ */ (() => {
		let e = H((e) => Ke(e.get(Nn.key)));
		return An(e, { displayName: "Ctx<historyProviderPlugin>" }), e;
	})(),
	/* @__PURE__ */ (() => {
		let e = He("historyKeymap", {
			Undo: {
				shortcuts: "Mod-z",
				command: (e) => {
					let t = e.get(L);
					return () => t.call(jn.key);
				}
			},
			Redo: {
				shortcuts: ["Mod-y", "Shift-Mod-z"],
				command: (e) => {
					let t = e.get(L);
					return () => t.call(Mn.key);
				}
			}
		});
		return An(e.ctx, { displayName: "KeymapCtx<history>" }), An(e.shortcuts, { displayName: "Keymap<history>" }), e;
	})(),
	jn,
	Mn
].flat();
// node_modules/.pnpm/@milkdown+plugin-indent@7.25.0/node_modules/@milkdown/plugin-indent/lib/index.js
function Fn(e, t) {
	let { doc: n, selection: r } = e;
	if (!n || !r || !(r instanceof B || r instanceof ye)) return e;
	let { to: i } = r, a = t.type === "space" ? Array(t.size).fill(" ").join("") : "	";
	return e.insertText(a, i);
}
var In = /* @__PURE__ */ (() => {
	let e = V({
		type: "space",
		size: 2
	}, "indentConfig");
	return e.meta = {
		package: "@milkdown/plugin-indent",
		displayName: "Ctx<indentConfig>"
	}, e;
})(), Ln = [In, /* @__PURE__ */ (() => {
	let e = Re((e) => ({ Tab: (t, n) => {
		let r = e.get(In.key), { tr: i } = t, a = Fn(i, r);
		return a.docChanged ? (n?.(a), !0) : !1;
	} }));
	return e.meta = {
		package: "@milkdown/plugin-indent",
		displayName: "Shortcut<indent>"
	}, e;
})()], Rn = /* @__PURE__ */ z({ debounce: 200 }, "listenerConfig"), zn = class {
	constructor() {
		this.beforeMountedListeners = [], this.mountedListeners = [], this.updatedListeners = [], this.selectionUpdatedListeners = [], this.markdownUpdatedListeners = [], this.blurListeners = [], this.focusListeners = [], this.destroyListeners = [], this.stateUpdatedListeners = [], this.flusher = null, this.beforeMount = (e) => (this.beforeMountedListeners.push(e), this), this.mounted = (e) => (this.mountedListeners.push(e), this), this.updated = (e) => (this.updatedListeners.push(e), this);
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
			selectionUpdated: this.selectionUpdatedListeners,
			stateUpdated: this.stateUpdatedListeners
		};
	}
	markdownUpdated(e) {
		return this.markdownUpdatedListeners.push(e), this;
	}
	flush() {
		this.flusher?.();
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
	stateUpdated(e) {
		return this.stateUpdatedListeners.push(e), this;
	}
}, Bn = /* @__PURE__ */ z(new zn(), "listener"), Vn = new F("MILKDOWN_LISTENER"), Hn = /* @__PURE__ */ (() => {
	let e = (e) => (e.inject(Bn, new zn()), e.inject(Rn, { debounce: 200 }), async () => {
		await e.wait(fe);
		let t = e.get(Bn), { listeners: n } = t, { debounce: r } = e.get(Rn);
		n.beforeMount.forEach((t) => t(e)), await e.wait(me);
		let i = (e) => e ? oe.getState(e) : void 0, a = (t, n) => e.get(_e)(t, i(n)), o = null, s = null, c = null, l = null, u = null, d = null, f = [], p = () => {
			if (!u) return;
			let { doc: t } = u, r = o, l = !!r && !r.eq(t), p = null;
			if (l && n.markdownUpdated.length > 0) {
				let e = i(s);
				(c?.doc !== r || c.sources !== e) && (c = {
					doc: r,
					sources: e,
					markdown: a(r, s)
				});
				let n = i(d), o = a(t, d);
				p = {
					markdown: o,
					prevText: c.markdown
				}, c = {
					doc: t,
					sources: n,
					markdown: o
				};
			}
			let m = { origins: f };
			o = t, u = null, d = null, f = [];
			let h = [], g = (e) => {
				try {
					e();
				} catch (e) {
					h.push(e);
				}
			};
			if (l && n.updated.forEach((n) => {
				g(() => n(e, t, r, m));
			}), p) {
				let { markdown: t, prevText: r } = p;
				n.markdownUpdated.forEach((n) => {
					g(() => n(e, t, r, m));
				});
			}
			if (h.length > 0) throw h[0];
		}, m = !1, h = !1, g = () => {
			if (m) {
				h = !0;
				return;
			}
			m = !0;
			let e = [];
			try {
				do {
					h = !1;
					try {
						p();
					} catch (t) {
						e.push(t);
					}
				} while (h);
			} finally {
				m = !1;
			}
			if (e.length > 0) throw e[0];
		}, _ = r > 0 ? qe(g, r) : null, v = () => {
			_?.cancel(), g();
		};
		t.flusher = v;
		let y = null, b = !1, x = (t) => {
			if (b) return;
			b = !0;
			let r = [];
			try {
				for (; t.state !== y;) {
					let { state: i } = t, a = y;
					if (y = i, !a) break;
					for (let o of n.stateUpdated) {
						try {
							o(e, i, a);
						} catch (e) {
							r.push(e);
						}
						if (t.state !== i || y !== i) break;
					}
				}
			} finally {
				b = !1;
			}
			if (r.length > 0) throw r[0];
		}, S = new I({
			key: Vn,
			view: (r) => (t.flusher = v, y = r.state, {
				update: (e) => {
					let t = [];
					try {
						x(e);
					} catch (e) {
						t.push(e);
					}
					try {
						let t = !e.isDestroyed && Vn.get(e.state) === S;
						!_ && t && g();
					} catch (e) {
						t.push(e);
					}
					if (t.length > 0) throw t[0];
				},
				destroy: () => {
					_?.cancel(), y = null, t.flusher === v && (t.flusher = null), n.destroy.forEach((t) => t(e));
				}
			}),
			props: { handleDOMEvents: {
				focus: () => (n.focus.forEach((t) => t(e)), !1),
				blur: () => (n.blur.forEach((t) => t(e)), !1)
			} },
			state: {
				init: (e, t) => {
					o = t.doc, s = t, c = null, u = null, d = null, f = [];
				},
				apply: (t, r, i, a) => {
					u && (d = a);
					let o = t.selection;
					(!l && o || l && !o.eq(l)) && (n.selectionUpdated.forEach((t) => {
						t(e, o, l);
					}), l = o);
					let c = t.getMeta("appendedTransaction");
					if (!(t.docChanged || t.storedMarksSet) || t.getMeta("addToHistory") === !1 || c?.getMeta("addToHistory") === !1) return;
					u || (s = i), u = t, d = a;
					let p = t.getMeta("milkdown$origin") ?? c?.getMeta("milkdown$origin");
					f.includes(p) || f.push(p), _?.();
				}
			}
		});
		e.update(Ce, (e) => e.concat(S)), await e.wait(be), n.mounted.forEach((t) => t(e));
	});
	return e.meta = {
		package: "@milkdown/plugin-listener",
		displayName: "Listener"
	}, e;
})(), Un = /* @__PURE__ */ (() => {
	let e = V({
		shouldAppend: (e) => !(!e || ["heading", "paragraph"].includes(e.type.name)),
		getNode: (e) => e.schema.nodes.paragraph.create()
	}, "trailingConfig");
	return e.meta = {
		package: "@milkdown/plugin-trailing",
		displayName: "Ctx<trailingConfig>"
	}, e;
})(), Wn = [Un, /* @__PURE__ */ (() => {
	let e = H((e) => {
		let t = new F("MILKDOWN_TRAILING"), { shouldAppend: n, getNode: r } = e.get(Un.key), i = new I({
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
	return e.meta = {
		package: "@milkdown/plugin-trailing",
		displayName: "Prose<trailing>"
	}, e;
})()];
// node_modules/.pnpm/@milkdown+plugin-upload@7.25.0/node_modules/@milkdown/plugin-upload/lib/index.js
function Gn(e) {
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
var Kn = async (e, t) => {
	let n = [];
	for (let t = 0; t < e.length; t++) {
		let r = e.item(t);
		r && r.type.includes("image") && n.push(r);
	}
	let { image: r } = t.nodes;
	if (!r) throw ue("image");
	return (await Promise.all(n.map((e) => Gn(e)))).map(({ alt: e, src: t }) => r.createAndFill({
		src: t,
		alt: e
	}));
}, qn = /* @__PURE__ */ (() => {
	let e = V({
		uploader: Kn,
		enableHtmlFileUploader: !1,
		uploadWidgetFactory: (e, t) => {
			let n = document.createElement("span");
			return n.textContent = "Upload in progress...", O.widget(e, n, t);
		}
	}, "uploadConfig");
	return e.meta = {
		package: "@milkdown/plugin-upload",
		displayName: "Ctx<uploadConfig>"
	}, e;
})(), Jn = [qn, /* @__PURE__ */ (() => {
	let e = H((e) => {
		let t = new F("MILKDOWN_UPLOAD"), n = (e, n) => {
			let r = t.getState(e);
			if (!r) return -1;
			let i = r.find(void 0, void 0, (e) => e.id === n);
			return i.length ? i[0]?.from ?? -1 : -1;
		}, r = (r, i, a) => {
			if (!a || a.length <= 0) return !1;
			let o = Symbol("upload symbol"), s = e.get(te), { uploader: c, getInsertPos: l } = e.get(qn.key), { tr: u } = r.state, d = i instanceof DragEvent ? r.posAtCoords({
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
		return new I({
			key: t,
			state: {
				init() {
					return j.empty;
				},
				apply(t, n) {
					let r = n.map(t.mapping, t.doc), i = t.getMeta(this);
					if (!i) return r;
					if (i.add) {
						let { uploadWidgetFactory: n } = e.get(qn.key), a = n(i.add.pos, { id: i.add.id });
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
					let { enableHtmlFileUploader: i } = e.get(qn.key);
					return !(n instanceof ClipboardEvent) || !i && n.clipboardData?.getData("text/html") ? !1 : r(t, n, n.clipboardData?.files);
				},
				handleDrop: (e, t) => t instanceof DragEvent && r(e, t, t.dataTransfer?.files)
			}
		});
	});
	return e.meta = {
		package: "@milkdown/plugin-upload",
		displayName: "Prose<upload>"
	}, e;
})()], Yn = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(Yn || {}), Xn = z([], "FeaturesCtx"), Zn = z({}, "CrepeCtx");
function Qn(e) {
	return e.use("FeaturesCtx");
}
var $n = (e) => {
	throw TypeError(e);
}, er = (e, t, n) => t.has(e) || $n("Cannot " + n), J = (e, t, n) => (er(e, t, "read from private field"), n ? n.call(e) : t.get(e)), tr = (e, t, n) => t.has(e) ? $n("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Y = (e, t, n, r) => (er(e, t, "write to private field"), t.set(e, n), n), X, nr, rr, ir, ar, or, sr, cr, lr, ur, dr = class {
	constructor({ root: e, defaultValue: t = "", preserveSource: n = !1 } = {}) {
		tr(this, X), tr(this, nr), tr(this, rr, !0), tr(this, ir, null), tr(this, ar, !1), tr(this, or, !1), tr(this, sr, () => J(this, or) || J(this, X).status === Me.OnCreate), tr(this, cr, null), tr(this, lr, []), tr(this, ur, (e) => {
			let t = e.get(Bn);
			Y(this, cr, t);
			let n = J(this, lr);
			return Y(this, lr, []), n.forEach((e) => e(t)), async () => {
				await e.wait(be), Y(this, ar, !0);
				let n = J(this, ir);
				Y(this, ir, null);
				try {
					n?.();
				} catch (e) {
					console.error("[Crepe]: The markdown could not be set.", e);
				}
				return () => {
					Y(this, ar, !1), J(this, cr) === t && Y(this, cr, null);
				};
			};
		}), this.addFeature = (e, t) => (e(J(this, X), t), this), this.create = async () => {
			let e = !J(this, or);
			Y(this, or, !0);
			let t;
			try {
				t = await J(this, X).create();
			} catch (e) {
				throw Y(this, ir, null), Y(this, lr, []), e;
			} finally {
				e && Y(this, or, !1);
			}
			return t;
		}, this.destroy = () => J(this, X).destroy(), this.setReadonly = (e) => (Y(this, rr, !e), J(this, X).action((t) => {
			J(this, X).status === Me.Created && t.get(P).setProps({ editable: () => !e });
		}), this), this.getMarkdown = () => J(this, X).action(Be()), this.setMarkdown = (e, t) => {
			let n = () => {
				J(this, X).action(Pe(e, t));
			}, { status: r } = J(this, X);
			return r === Me.Created || r === Me.OnCreate && J(this, ar) ? (Y(this, ir, null), n()) : J(this, sr).call(this) ? Y(this, ir, n) : J(this, X).config((t) => {
				t.set(he, e);
			}), this;
		}, this.on = (e) => {
			let { status: t } = J(this, X);
			if (t === Me.Created) return J(this, X).action((t) => e(t.get(Bn))), this;
			if (J(this, sr).call(this)) {
				let n = t === Me.OnCreate ? J(this, cr) : null;
				return n ? e(n) : J(this, lr).push(e), this;
			}
			return J(this, X).config((t) => {
				e(t.get(Bn));
			}), this;
		}, Y(this, nr, (typeof e == "string" ? document.querySelector(e) : e) ?? document.body), Y(this, X, De.make().config((e) => {
			e.inject(Zn, this), e.inject(Xn, []);
		}).config((e) => {
			e.set(ee, J(this, nr)), e.set(he, t), e.set(re, n), e.set(le, { editable: () => J(this, rr) }), e.update(In.key, (e) => ({
				...e,
				size: 4
			})), e.update(qn.key, (e) => ({
				...e,
				uploader: async (e, t, n) => {
					let r = Qn(n).get().includes(Yn.ImageBlock), i = r ? t.nodes["image-block"] : t.nodes.image;
					if (!i) return [];
					let a = r ? n.get(y.key).onUpload : void 0, o = [];
					for (let t = 0; t < e.length; t++) {
						let n = e.item(t);
						n && n.type.includes("image") && o.push(n);
					}
					return await Promise.all(o.map(async (e) => {
						let t = a ? await a(e) : URL.createObjectURL(e);
						return i.createAndFill({ src: t });
					}));
				}
			}));
		}).use(at).use(Hn).use(J(this, ur)).use(Pn).use(Ln).use(Wn).use(kn).use(Jn).use(o));
	}
	get editor() {
		return J(this, X);
	}
	get readonly() {
		return !J(this, rr);
	}
};
X = /* @__PURE__ */ new WeakMap(), nr = /* @__PURE__ */ new WeakMap(), rr = /* @__PURE__ */ new WeakMap(), ir = /* @__PURE__ */ new WeakMap(), ar = /* @__PURE__ */ new WeakMap(), or = /* @__PURE__ */ new WeakMap(), sr = /* @__PURE__ */ new WeakMap(), cr = /* @__PURE__ */ new WeakMap(), lr = /* @__PURE__ */ new WeakMap(), ur = /* @__PURE__ */ new WeakMap();
// node_modules/.pnpm/@ocavue+utils@1.9.0/node_modules/@ocavue/utils/dist/index.js
function fr(e) {
	return e.nodeType === 1;
}
function pr(e) {
	return fr(e) && e.namespaceURI === "http://www.w3.org/1999/xhtml";
}
// node_modules/.pnpm/prosemirror-drop-indicator@0.1.4/node_modules/prosemirror-drop-indicator/dist/index.js
function mr(e) {
	let t = [[-1, e.state.doc]], n = [];
	for (; t.length > 0;) {
		let [r, i] = t.pop();
		if (r >= 0) {
			let t = e.nodeDOM(r);
			if (t && pr(t)) {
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
function hr(e, t) {
	let n = [], r, i, a = () => {
		let t = e.dom.getBoundingClientRect(), a = e.state.doc;
		return n && r && i && t.width === i.width && t.height === i.height && t.x === i.x && t.y === i.y && r.eq(a) || (i = t, r = a, n = mr(e)), n;
	}, o = (n, r) => {
		if (!e.editable || e.isDestroyed) return;
		let i = (e, t) => {
			let [r, i] = e, [a, o] = t;
			return vr(n, i) - vr(n, o) || r - a;
		}, o = a();
		o.sort(i), o = o.slice(0, 8);
		let s = o.find((n) => t?.({
			view: e,
			pos: n[0],
			event: r
		}) !== !1);
		if (!(s && yr(e, s[0]))) return s;
	}, s, c;
	return (e, t) => (s && gr(s, e) || (s = e, c = o(e, t)), c);
}
function gr(e, t) {
	return e[0] === t[0] && e[1] === t[1];
}
function _r(e, t) {
	return Math.abs(e[0] - t[0]) + Math.abs(e[1] - t[1]);
}
function vr(e, t) {
	return Math.min(_r(e, [t[0], t[1]]), _r(e, [t[2], t[3]]));
}
function yr(e, t) {
	let n = e.dragging;
	if (!n) return;
	let { move: r } = n;
	if (!r) return;
	let i = e.state.selection;
	if (!(i instanceof Ee)) return;
	let { from: a, to: o } = i;
	return a <= t && t <= o;
}
function br(e) {
	let t;
	return new I({
		key: new F("prosemirror-drop-indicator"),
		view: (n) => (t = hr(n, e.onDrag), Sr(n, t, e)),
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
			if (l && Ee.isSelectable(r.content.firstChild) && d.nodeAfter && d.nodeAfter.sameMarkup(r.content.firstChild)) s.setSelection(new Ee(d));
			else {
				let t = s.mapping.map(o);
				s.mapping.maps[s.mapping.maps.length - 1].forEach((e, n, r, i) => t = i), s.setSelection(xr(e, d, s.doc.resolve(t)));
			}
			return e.focus(), e.dispatch(s.setMeta("uiEvent", "drop")), !0;
		} }
	});
}
function xr(e, t, n, r) {
	return e.someProp("createSelectionBetween", (r) => r(e, t, n)) || B.between(t, n, r);
}
function Sr(e, t, n) {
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
var Z = class e extends de {
	constructor(e) {
		super(e, e);
	}
	map(t, n) {
		let r = t.resolve(n.map(this.head));
		return e.valid(r) ? new e(r) : de.near(r);
	}
	content() {
		return M.empty;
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
		return new Cr(this.anchor);
	}
	static valid(e) {
		let t = e.parent;
		if (t.inlineContent || !Tr(e) || !Er(e)) return !1;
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
					if (a.isAtom && !a.isText && !Ee.isSelectable(a)) {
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
Z.prototype.visible = !1, Z.findFrom = Z.findGapCursorFrom, de.jsonID("gapcursor", Z);
var Cr = class e {
	constructor(e) {
		this.pos = e;
	}
	map(t) {
		return new e(t.map(this.pos));
	}
	resolve(e) {
		let t = e.resolve(this.pos);
		return Z.valid(t) ? new Z(t) : de.near(t);
	}
};
function wr(e) {
	return e.isAtom || e.spec.isolating || e.spec.createGapCursor;
}
function Tr(e) {
	for (let t = e.depth; t >= 0; t--) {
		let n = e.index(t), r = e.node(t);
		if (n == 0) {
			if (r.type.spec.isolating) return !0;
		} else for (let e = r.child(n - 1);; e = e.lastChild) {
			if (e.childCount == 0 && !e.inlineContent || wr(e.type)) return !0;
			if (e.inlineContent) return !1;
		}
	}
	return !0;
}
function Er(e) {
	for (let t = e.depth; t >= 0; t--) {
		let n = e.indexAfter(t), r = e.node(t);
		if (n == r.childCount) {
			if (r.type.spec.isolating) return !0;
		} else for (let e = r.child(n);; e = e.firstChild) {
			if (e.childCount == 0 && !e.inlineContent || wr(e.type)) return !0;
			if (e.inlineContent) return !1;
		}
	}
	return !0;
}
function Dr() {
	return new I({ props: {
		decorations: Mr,
		createSelectionBetween(e, t, n) {
			return t.pos == n.pos && Z.valid(n) ? new Z(n) : null;
		},
		handleClick: Ar,
		handleKeyDown: Or,
		handleDOMEvents: { beforeinput: jr }
	} });
}
var Or = w({
	ArrowLeft: kr("horiz", -1),
	ArrowRight: kr("horiz", 1),
	ArrowUp: kr("vert", -1),
	ArrowDown: kr("vert", 1)
});
function kr(e, t) {
	let n = e == "vert" ? t > 0 ? "down" : "up" : t > 0 ? "right" : "left";
	return function(e, r, i) {
		let a = e.selection, o = t > 0 ? a.$to : a.$from, s = a.empty;
		if (a instanceof B) {
			if (!i.endOfTextblock(n) || o.depth == 0) return !1;
			s = !1, o = e.doc.resolve(t > 0 ? o.after() : o.before());
		}
		let c = Z.findGapCursorFrom(o, t, s);
		return c ? (r && r(e.tr.setSelection(new Z(c))), !0) : !1;
	};
}
function Ar(e, t, n) {
	if (!e || !e.editable) return !1;
	let r = e.state.doc.resolve(t);
	if (!Z.valid(r)) return !1;
	let i = e.posAtCoords({
		left: n.clientX,
		top: n.clientY
	});
	return i && i.inside > -1 && Ee.isSelectable(e.state.doc.nodeAt(i.inside)) ? !1 : (e.dispatch(e.state.tr.setSelection(new Z(r))), !0);
}
function jr(e, t) {
	if (t.inputType != "insertCompositionText" || !(e.state.selection instanceof Z)) return !1;
	let { $from: n } = e.state.selection, r = n.parent.contentMatchAt(n.index()).findWrapping(e.state.schema.nodes.text);
	if (!r) return !1;
	let i = k.empty;
	for (let e = r.length - 1; e >= 0; e--) i = k.from(r[e].createAndFill(null, i));
	let a = e.state.tr.replace(n.pos, n.pos, new M(i, 0, 0));
	return a.setSelection(B.near(a.doc.resolve(n.pos + 1))), e.dispatch(a), !1;
}
function Mr(e) {
	if (!(e.selection instanceof Z)) return null;
	let t = document.createElement("div");
	return t.className = "ProseMirror-gapcursor", j.create(e.doc, [O.widget(e.selection.head, t, { key: "gapcursor" })]);
}
// node_modules/.pnpm/@milkdown+plugin-cursor@7.25.0/node_modules/@milkdown/plugin-cursor/lib/index.js
function Nr(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/plugin-cursor",
		...t
	} }), e;
}
var Pr = /* @__PURE__ */ (() => {
	let e = V(null, "dropIndicatorState");
	return Nr(e, { displayName: "Ctx<dropIndicatorState>" }), e;
})(), Fr = /* @__PURE__ */ (() => {
	let e = V({
		width: 2,
		color: !1,
		class: "milkdown-drop-indicator"
	}, "dropIndicatorConfig");
	return Nr(e, { displayName: "Ctx<dropIndicatorConfig>" }), e;
})(), Ir = new F("MILKDOWN_DROP_INDICATOR_DOM"), Lr = /* @__PURE__ */ (() => {
	let e = H((e) => new I({
		key: Ir,
		view: (t) => {
			let n = e.get(Fr.key), r = document.createElement("div");
			Object.assign(r.style, {
				position: "fixed",
				pointerEvents: "none",
				display: "none",
				backgroundColor: n.color,
				top: "0",
				left: "0"
			}), r.classList.add(n.class), r.classList.add("milkdown-drop-indicator"), t.dom.parentNode?.appendChild(r);
			let i = e.use(Pr.key), a = (e) => {
				Rr(r, e, n);
			};
			return i.on(a), { destroy: () => {
				i.off(a), r.remove();
			} };
		}
	}));
	return Nr(e, { displayName: "Prose<dropIndicatorDOM>" }), e;
})();
function Rr(e, t, n) {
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
var zr = /* @__PURE__ */ [
	/* @__PURE__ */ (() => {
		let e = H(() => Dr());
		return Nr(e, { displayName: "Prose<gapCursor>" }), e;
	})(),
	Fr,
	Pr,
	Lr,
	/* @__PURE__ */ (() => {
		let e = H((e) => br({
			onShow: (t) => {
				e.set(Pr.key, t);
			},
			onHide: () => {
				e.set(Pr.key, null);
			},
			onDrag: () => !0
		}));
		return Nr(e, { displayName: "Prose<dropIndicator>" }), e;
	})()
].flat();
// node_modules/.pnpm/prosemirror-virtual-cursor@0.4.2_prosemirror-model@1.25.12_prosemirror-state@1.4.4_prosemirror-view@1.42.8/node_modules/prosemirror-virtual-cursor/dist/index.js
function Br(e) {
	let t = e?.skipWarning ?? !1, n = typeof document > "u" ? null : document.createElement("div");
	return new I({
		key: Vr,
		view: (e) => {
			t !== !0 && qr(e.state.schema, t || []);
			let r = e.dom.ownerDocument;
			n ||= document.createElement("div");
			let i = n, a = () => {
				Gr(e, i);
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
				if (t.altKey || t.ctrlKey || t.metaKey || t.shiftKey || t.isComposing || !["ArrowLeft", "ArrowRight"].includes(t.key) || !Wr(n) || !n.empty) return !1;
				let r = n.$head, [i, a] = Ur(r), o = e.state.storedMarks || r.marks();
				if (i && a && !ne.sameSet(i, a)) {
					if (t.key === "ArrowLeft" && !ne.sameSet(i, o)) return e.dispatch(e.state.tr.setStoredMarks(i)), !0;
					if (t.key === "ArrowRight" && !ne.sameSet(a, o)) return e.dispatch(e.state.tr.setStoredMarks(a)), !0;
				}
				return t.key === "ArrowLeft" && r.textOffset === 1 ? (e.dispatch(e.state.tr.setSelection(B.create(e.state.doc, r.pos - 1)).setStoredMarks(r.marks())), !0) : t.key === "ArrowRight" && r.textOffset + 1 === r.parent.maybeChild(r.index())?.nodeSize && (e.dispatch(e.state.tr.setSelection(B.create(e.state.doc, r.pos + 1)).setStoredMarks(r.marks())), !0);
			},
			decorations: (e) => {
				if (n && Wr(e.selection) && e.selection.empty) return j.create(e.doc, [O.widget(0, n, { key: "prosemirror-virtual-cursor" })]);
			},
			attributes: { class: "virtual-cursor-enabled" }
		}
	});
}
var Vr = new F("prosemirror-virtual-cursor");
function Hr(e, t) {
	let n = window.getSelection();
	if (!n || !n.rangeCount) return null;
	let r = (n?.getRangeAt(0))?.cloneRange();
	if (!r) return null;
	r.collapse(t);
	let i = r.getClientRects(), a = i?.length ? i[i.length - 1] : null;
	return a?.height ? a : e.coordsAtPos(e.state.selection.head);
}
function Ur(e) {
	let t = e.index(), n = e.parent.maybeChild(t), r = e.textOffset ? n : null;
	return !r && t > 0 && (r = e.parent.maybeChild(t - 1)), [r?.marks, n?.marks];
}
function Wr(e) {
	return e && typeof e == "object" && "$cursor" in e;
}
function Gr(e, t) {
	if (!e || !e.dom || e.isDestroyed || !t) return;
	let { state: n, dom: r } = e, { selection: i } = n;
	if (!Wr(i)) return;
	let a = Hr(e, i.$head === i.$from);
	if (!a) return t;
	let o = r.getBoundingClientRect(), s = "prosemirror-virtual-cursor", c = n.selection.$head, [l, u] = Ur(c), d = n.storedMarks || c.marks();
	i.$cursor && l && u && d && !ne.sameSet(l, u) && (ne.sameSet(l, d) ? s += " prosemirror-virtual-cursor-left" : ne.sameSet(u, d) && (s += " prosemirror-virtual-cursor-right")), t.className = s, Kr(t, "prosemirror-virtual-cursor-animation"), t.style.height = `${a.bottom - a.top}px`, t.style.left = `${a.left - o.left}px`, t.style.top = `${a.top - o.top}px`;
}
function Kr(e, t) {
	e.classList.remove(t), e.offsetWidth, e.classList.add(t);
}
function qr(e, t) {
	for (let [n, r] of Object.entries(e.marks)) r.spec.inclusive === !1 && !t.includes(n) && console.warn(`[prosemirror-virtual-cursor] Virtual cursor does not work well with marks that have inclusive set to false. Please consider removing the inclusive option from the "${n}" mark or adding it to the "skipWarning" option.`);
}
z([], "FeaturesCtx"), z({}, "CrepeCtx");
function Jr(e) {
	return e.use("FeaturesCtx");
}
function Yr(e) {
	return (t) => {
		Jr(t).update((t) => t.includes(e) ? t : [...t, e]);
	};
}
var Xr = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(Xr || {}), Zr = (e, t) => {
	if (e.config(Yr(Xr.Cursor)).config((e) => {
		e.update(Fr.key, () => ({
			class: "crepe-drop-cursor",
			width: t?.width ?? 4,
			color: t?.color ?? !1
		}));
	}).use(zr), t?.virtual === !1) return;
	let n = Br({ skipWarning: ["inlineCode", "link"] });
	e.use(H(() => n));
};
z([], "FeaturesCtx"), z({}, "CrepeCtx");
function Qr(e) {
	return e.use("FeaturesCtx");
}
function $r(e) {
	return (t) => {
		Qr(t).update((t) => t.includes(e) ? t : [...t, e]);
	};
}
var ei = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n    fill=\"none\"\n  >\n    <path\n      d=\"M9.00012 16.1998L5.50012 12.6998C5.11012 12.3098 4.49012 12.3098 4.10012 12.6998C3.71012 13.0898 3.71012 13.7098 4.10012 14.0998L8.29012 18.2898C8.68012 18.6798 9.31012 18.6798 9.70012 18.2898L20.3001 7.69982C20.6901 7.30982 20.6901 6.68982 20.3001 6.29982C19.9101 5.90982 19.2901 5.90982 18.9001 6.29982L9.00012 16.1998Z\"\n      fill=\"#817567\"\n    />\n  </svg>\n", ti = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    height=\"24px\"\n    viewBox=\"0 -960 960 960\"\n    width=\"24px\"\n    fill=\"none\"\n  >\n    <path\n      d=\"M360-240q-33 0-56.5-23.5T280-320v-480q0-33 23.5-56.5T360-880h360q33 0 56.5 23.5T800-800v480q0 33-23.5 56.5T720-240H360Zm0-80h360v-480H360v480ZM200-80q-33 0-56.5-23.5T120-160v-560h80v560h440v80H200Zm160-240v-480 480Z\"\n    />\n  </svg>\n", ni = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M14.06 9.02L14.98 9.94L5.92 19H5V18.08L14.06 9.02ZM17.66 3C17.41 3 17.15 3.1 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C18.17 3.09 17.92 3 17.66 3ZM14.06 6.19L3 17.25V21H6.75L17.81 9.94L14.06 6.19Z\"\n    />\n  </svg>\n", ri = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M7.30775 20.4997C6.81058 20.4997 6.385 20.3227 6.031 19.9687C5.677 19.6147 5.5 19.1892 5.5 18.692V5.99973H5.25C5.0375 5.99973 4.85942 5.92782 4.71575 5.78398C4.57192 5.64015 4.5 5.46198 4.5 5.24948C4.5 5.03682 4.57192 4.85873 4.71575 4.71523C4.85942 4.57157 5.0375 4.49973 5.25 4.49973H9C9 4.2549 9.08625 4.04624 9.25875 3.87374C9.43108 3.7014 9.63967 3.61523 9.8845 3.61523H14.1155C14.3603 3.61523 14.5689 3.7014 14.7413 3.87374C14.9138 4.04624 15 4.2549 15 4.49973H18.75C18.9625 4.49973 19.1406 4.57165 19.2843 4.71548C19.4281 4.85932 19.5 5.03748 19.5 5.24998C19.5 5.46265 19.4281 5.64073 19.2843 5.78423C19.1406 5.9279 18.9625 5.99973 18.75 5.99973H18.5V18.692C18.5 19.1892 18.323 19.6147 17.969 19.9687C17.615 20.3227 17.1894 20.4997 16.6923 20.4997H7.30775ZM17 5.99973H7V18.692C7 18.7818 7.02883 18.8556 7.0865 18.9132C7.14417 18.9709 7.21792 18.9997 7.30775 18.9997H16.6923C16.7821 18.9997 16.8558 18.9709 16.9135 18.9132C16.9712 18.8556 17 18.7818 17 18.692V5.99973ZM10.1543 16.9997C10.3668 16.9997 10.5448 16.9279 10.6885 16.7842C10.832 16.6404 10.9037 16.4622 10.9037 16.2497V8.74973C10.9037 8.53723 10.8318 8.35907 10.688 8.21523C10.5443 8.07157 10.3662 7.99973 10.1535 7.99973C9.941 7.99973 9.76292 8.07157 9.61925 8.21523C9.47575 8.35907 9.404 8.53723 9.404 8.74973V16.2497C9.404 16.4622 9.47583 16.6404 9.6195 16.7842C9.76333 16.9279 9.94158 16.9997 10.1543 16.9997ZM13.8465 16.9997C14.059 16.9997 14.2371 16.9279 14.3807 16.7842C14.5243 16.6404 14.596 16.4622 14.596 16.2497V8.74973C14.596 8.53723 14.5242 8.35907 14.3805 8.21523C14.2367 8.07157 14.0584 7.99973 13.8458 7.99973C13.6333 7.99973 13.4552 8.07157 13.3115 8.21523C13.168 8.35907 13.0962 8.53723 13.0962 8.74973V16.2497C13.0962 16.4622 13.1682 16.6404 13.312 16.7842C13.4557 16.9279 13.6338 16.9997 13.8465 16.9997Z\"\n    />\n  </svg>\n", ii = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(ii || {}), ai = (e, t) => {
	e.config($r(ii.LinkTooltip)).config(g).config((e) => {
		e.update(d.key, (e) => ({
			...e,
			linkIcon: t?.linkIcon ?? ti,
			editButton: t?.editButton ?? ni,
			removeButton: t?.removeButton ?? ri,
			confirmButton: t?.confirmButton ?? ei,
			inputPlaceholder: t?.inputPlaceholder ?? "Paste link...",
			onCopyLink: t?.onCopyLink ?? (() => {})
		}));
	}).use(m);
};
z([], "FeaturesCtx"), z({}, "CrepeCtx");
function oi(e) {
	return e.get("CrepeCtx");
}
function si(e) {
	return e.use("FeaturesCtx");
}
function ci(e) {
	return (t) => {
		si(t).update((t) => t.includes(e) ? t : [...t, e]);
	};
}
function li(e) {
	return e.$from.parent.type.name === "code_block";
}
function ui(e) {
	return e.$from.node(e.$from.depth - 1)?.type?.name === "list_item";
}
var di = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(di || {});
function fi(e) {
	return e.childCount <= 1 && !e.firstChild?.content.size;
}
function pi(e, t) {
	let { selection: n } = e;
	if (!n.empty) return null;
	let r = n.$anchor, i = r.parent;
	if (i.content.size > 0 || D((e) => e.type.name === "table")(r)) return null;
	let a = r.before();
	return O.node(a, a + i.nodeSize, {
		class: "crepe-placeholder",
		"data-placeholder": t
	});
}
var mi = V({
	text: "Please enter...",
	mode: "block"
}, "placeholderConfigCtx"), hi = H((e) => new I({
	key: new F("CREPE_PLACEHOLDER"),
	props: { decorations: (t) => {
		if (oi(e).readonly) return null;
		let n = e.get(mi.key);
		if (n.mode === "doc" && !fi(t.doc) || li(t.selection) || ui(t.selection)) return null;
		let r = pi(t, n.text ?? "Please enter...");
		return r ? j.create(t.doc, [r]) : null;
	} }
})), gi = (e, t) => {
	e.config(ci(di.Placeholder)).config((e) => {
		t && e.update(mi.key, (e) => ({
			...e,
			...t
		}));
	}).use(hi).use(mi);
}, _i = Object.defineProperty, vi = Object.getOwnPropertySymbols, yi = Object.prototype.hasOwnProperty, bi = Object.prototype.propertyIsEnumerable, xi = (e, t, n) => t in e ? _i(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Si = (e, t) => {
	for (var n in t ||= {}) yi.call(t, n) && xi(e, n, t[n]);
	if (vi) for (var n of vi(t)) bi.call(t, n) && xi(e, n, t[n]);
	return e;
};
function Ci(e, t) {
	return Object.assign(e, { meta: Si({ package: "@milkdown/components" }, t) }), e;
}
var wi = Object.defineProperty, Ti = Object.getOwnPropertySymbols, Ei = Object.prototype.hasOwnProperty, Di = Object.prototype.propertyIsEnumerable, Oi = (e, t, n) => t in e ? wi(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, ki = V(((e, t) => {
	for (var n in t ||= {}) Ei.call(t, n) && Oi(e, n, t[n]);
	if (Ti) for (var n of Ti(t)) Di.call(t, n) && Oi(e, n, t[n]);
	return e;
})({}, {
	selectCellOnClick: !0,
	renderButton: (e) => {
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
	}
}), "tableBlockConfigCtx");
Ci(ki, {
	displayName: "Config<table-block>",
	group: "TableBlock"
});
function Ai({ icon: e, class: t, onClick: n }) {
	return /* @__PURE__ */ W("span", {
		class: xt("milkdown-icon", t),
		onPointerdown: n,
		innerHTML: e ? Et.sanitize(e.trim()) : void 0
	});
}
Ai.props = {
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
function ji(e) {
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
function Mi(e) {
	for (; e.firstChild;) e.removeChild(e.firstChild);
}
function Ni(e, t, n, r, i) {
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
function Pi(e, t) {
	return (n) => {
		Li(e, n, t, (t) => {
			Ii("y", n, t, e);
			let { preview: r, content: i, previewRoot: a } = t;
			Mi(a);
			let { hoverIndex: o } = e, [s] = o.value;
			Ni("y", r, a, i, s);
		});
	};
}
function Fi(e, t) {
	return (n) => {
		Li(e, n, t, (t) => {
			Ii("x", n, t, e);
			let { preview: r, content: i, previewRoot: a } = t, { hoverIndex: o } = e, [s, c] = o.value;
			Mi(a), Ni("x", r, a, i, c);
		});
	};
}
function Ii(e, t, n, r) {
	let { xHandle: i, yHandle: a, colHandle: o, rowHandle: s, preview: c } = n;
	i.dataset.displayType = e === "y" ? "indicator" : "none", a.dataset.displayType = e === "x" ? "indicator" : "none", e === "y" ? (o.dataset.show = "false", Ri(s)) : (s.dataset.show = "false", Ri(o));
	let { hoverIndex: l, dragInfo: u } = r, [d, f] = l.value;
	u.value = {
		startCoords: [t.clientX, t.clientY],
		startIndex: e === "y" ? d : f,
		endIndex: e === "y" ? d : f,
		type: e === "y" ? "row" : "col"
	}, c.dataset.direction = e === "y" ? "vertical" : "horizontal";
}
function Li(e, t, n, r) {
	if (!n?.get(P)?.editable) return;
	t.stopPropagation(), t.dataTransfer && (t.dataTransfer.effectAllowed = "move");
	let i = ji(e);
	i && requestAnimationFrame(() => {
		r(i);
	});
}
function Ri(e) {
	var t;
	(t = e.querySelector(".button-group")) == null || t.setAttribute("data-show", "false");
}
function zi(e, t) {
	for (let n = 0; n < e.childCount; n++) if (e.child(n) === t) return n;
	return -1;
}
function Bi(e, t) {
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
		let o = ["table_cell", "table_header"], s = ["table_row", "table_header_row"], c = o.includes(a.type.name) ? a : D((e) => o.includes(e.type.name))(i)?.node, l = D((e) => s.includes(e.type.name))(i)?.node, u = D((e) => e.type.name === "table")(i)?.node;
		if (!c || !l || !u) return;
		let d = zi(l, c);
		return [zi(u, l), d];
	} catch {
		return;
	}
}
function Vi(e, [t, n]) {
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
function Hi(e, t, n) {
	if (!n || !t) return;
	let { selection: r } = t.state;
	if (!(r instanceof ft)) return;
	let { $from: i } = r, a = pt(i);
	if (a && a.node === n) {
		if (r.isColSelection()) {
			let { $head: t } = r;
			Ui({
				refs: e,
				index: [0, t.index(t.depth - 1)],
				before: (e) => {
					var t;
					(t = e.querySelector(".button-group")) == null || t.setAttribute("data-show", "true");
				}
			});
		} else if (r.isRowSelection()) {
			let { $head: t } = r, n = D((e) => e.type.name === "table_row" || e.type.name === "table_header_row")(t);
			if (!n) return;
			let i = zi(a.node, n.node);
			Wi({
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
function Ui({ refs: e, index: t, before: n, after: r }) {
	let { contentWrapperRef: i, colHandleRef: a, hoverIndex: o } = e, s = a.value;
	if (!s) return;
	o.value = t;
	let c = Vi(i, t);
	if (!c) return;
	let { headerCol: l } = c;
	s.dataset.show = "true", n && n(s), bt(l, s, { placement: "top" }).then(({ x: e, y: t }) => {
		Object.assign(s.style, {
			left: `${e}px`,
			top: `${t}px`
		}), r && r(s);
	}).catch(console.error);
}
function Wi({ refs: e, index: t, before: n, after: r }) {
	let { contentWrapperRef: i, rowHandleRef: a, hoverIndex: o } = e, s = a.value;
	if (!s) return;
	o.value = t;
	let c = Vi(i, t);
	if (!c) return;
	let { row: l } = c;
	s.dataset.show = "true", n && n(s), bt(l, s, { placement: "left" }).then(({ x: e, y: t }) => {
		Object.assign(s.style, {
			left: `${e}px`,
			top: `${t}px`
		}), r && r(s);
	}).catch(console.error);
}
function Gi(e, t, n) {
	let r = n === "x" ? "left" : "top", i = n === "x" ? "right" : "bottom", a = e.length - 1, o = e.findIndex((e, n) => {
		let o = e.getBoundingClientRect(), s = o[r], c = o[i];
		return s <= t && t <= c || n === a && t > c || n === 0 && t < s;
	}), s = e[o];
	return s ? [s, o] : void 0;
}
function Ki(e, t) {
	let n = e.querySelector("tr");
	if (n) return Gi(Array.from(n.children), t, "x");
}
function qi(e, t) {
	return Gi(Array.from(e.querySelectorAll("tr")), t, "y");
}
function Ji(e) {
	return Je((t) => {
		let n = ji(e);
		if (!n) return;
		let { preview: r, content: i, contentRoot: a, xHandle: o, yHandle: s } = n, { dragInfo: c, hoverIndex: l } = e;
		if (r.dataset.show === "false") return;
		let u = Vi(e.contentWrapperRef, l.value);
		if (!u || !a.querySelector("tr")) return;
		let d = c.value;
		if (!d || !a.offsetParent) return;
		let f = a.offsetParent.offsetTop, p = a.offsetParent.offsetLeft;
		if (d.type === "col") {
			let e = u.col.getBoundingClientRect().width, { left: n, width: o } = a.getBoundingClientRect(), c = p - n, l = t.clientX + c - e / 2, [m] = d.startCoords, h = m < t.clientX ? "right" : "left";
			r.style.top = `${f}px`;
			let g = l < n + c - 20 ? n + c - 20 : l > n + o + c - e + 20 ? n + o + c - e + 20 : l;
			r.style.left = `${g}px`;
			let _ = Ki(a, t.clientX);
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
			let v = qi(a, t.clientY);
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
function Yi(e, n, r) {
	let { dragPreviewRef: i, yLineHandleRef: a, xLineHandleRef: o, dragInfo: l } = e, d = Pi(e, n), f = Fi(e, n), p = () => {
		let e = i.value;
		if (!e || e.dataset.show === "false") return;
		let t = e?.querySelector("tbody");
		for (; t?.firstChild;) t?.removeChild(t.firstChild);
		e && (e.dataset.show = "false");
	}, m = () => {
		let d = i.value;
		if (!d) return;
		let f = a.value;
		if (!f) return;
		let p = o.value;
		if (!p) return;
		let m = l.value;
		if (!m || !n || d.dataset.show === "false" || !e.colHandleRef.value || !e.rowHandleRef.value || (f.dataset.show = "false", p.dataset.show = "false", m.startIndex === m.endIndex)) return;
		let h = n.get(L), g = {
			from: m.startIndex,
			to: m.endIndex,
			pos: (r?.() ?? 0) + 1
		};
		m.type === "col" ? (h.call(s.key, {
			pos: g.pos,
			index: m.startIndex
		}), h.call(u.key, g), Ui({
			refs: e,
			index: [0, m.endIndex]
		})) : (h.call(t.key, {
			pos: g.pos,
			index: m.startIndex
		}), h.call(c.key, g), Wi({
			refs: e,
			index: [m.endIndex, 0]
		})), requestAnimationFrame(() => {
			n.get(P).focus();
		});
	}, h = Ji(e);
	return St(() => {
		window.addEventListener("dragover", h), window.addEventListener("dragend", p), window.addEventListener("drop", m);
	}), yt(() => {
		window.removeEventListener("dragover", h), window.removeEventListener("dragend", p), window.removeEventListener("drop", m);
	}), {
		dragRow: d,
		dragCol: f
	};
}
function Xi(e, r, a) {
	let { xLineHandleRef: o, contentWrapperRef: c, colHandleRef: l, rowHandleRef: u, hoverIndex: d, lineHoverIndex: p } = e;
	return {
		onAddRow: () => {
			if (!r) return;
			let e = o.value;
			if (!e) return;
			let [n] = p.value;
			if (n < 0 || !r.get(P).editable) return;
			let s = Array.from(c.value?.querySelectorAll("tr") ?? []), l = r.get(L), u = (a?.() ?? 0) + 1;
			s.length === n ? (l.call(t.key, {
				pos: u,
				index: n - 1
			}), l.call(h.key)) : (l.call(t.key, {
				pos: u,
				index: n
			}), l.call(i.key)), l.call(t.key, {
				pos: u,
				index: n
			}), e.dataset.show = "false";
		},
		onAddCol: () => {
			if (!r || !o.value) return;
			let [e, t] = p.value;
			if (t < 0 || !r.get(P).editable) return;
			let i = Array.from(c.value?.querySelector("tr")?.children ?? []), l = r.get(L), u = (a?.() ?? 0) + 1;
			i.length === t ? (l.call(s.key, {
				pos: u,
				index: t - 1
			}), l.call(n.key)) : (l.call(s.key, {
				pos: u,
				index: t
			}), l.call(f.key)), l.call(s.key, {
				pos: u,
				index: t
			});
		},
		selectCol: () => {
			if (!r) return;
			let [e, t] = d.value, n = r.get(L), i = (a?.() ?? 0) + 1;
			n.call(s.key, {
				pos: i,
				index: t
			});
			let o = l.value?.querySelector(".button-group");
			o && (o.dataset.show = o.dataset.show === "true" ? "false" : "true");
		},
		selectRow: () => {
			if (!r) return;
			let [e, n] = d.value, i = r.get(L), o = (a?.() ?? 0) + 1;
			i.call(t.key, {
				pos: o,
				index: e
			});
			let s = u.value?.querySelector(".button-group");
			s && e > 0 && (s.dataset.show = s.dataset.show === "true" ? "false" : "true");
		},
		deleteSelected: (e) => {
			r && r.get(P).editable && (e.preventDefault(), e.stopPropagation(), r.get(L).call(_.key), requestAnimationFrame(() => {
				r.get(P).focus();
			}));
		},
		onAlign: (e) => (t) => {
			r && r.get(P).editable && (t.preventDefault(), t.stopPropagation(), r.get(L).call(v.key, e), requestAnimationFrame(() => {
				r.get(P).focus();
			}));
		}
	};
}
function Zi(e, t) {
	return Je((n) => {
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
		let h = Bi(n, t);
		if (!h) return;
		let g = Vi(r, h);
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
		} else l.value = [-1, -1], u.dataset.show = "false", d.dataset.show = "false", p.dataset.show = "true", m.dataset.show = "true", Wi({
			refs: e,
			index: h
		}), Ui({
			refs: e,
			index: h
		}), c.value = h;
	}, 20);
}
function Qi(e) {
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
function $i(e, t) {
	return {
		pointerMove: Zi(e, t),
		pointerLeave: Qi(e)
	};
}
var ea = wt({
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
		let o = U(), s = (e) => {
			e != null && (e instanceof HTMLElement ? (o.value = e, a(e)) : o.value = void 0);
		}, c = U(), l = U(), u = U(), d = U(), f = U(), p = U(), m = {
			dragPreviewRef: p,
			tableWrapperRef: f,
			contentWrapperRef: o,
			yLineHandleRef: d,
			xLineHandleRef: u,
			colHandleRef: c,
			rowHandleRef: l,
			hoverIndex: U([0, 0]),
			lineHoverIndex: U([-1, -1]),
			dragInfo: U()
		}, { pointerLeave: h, pointerMove: g } = $i(m, e), { dragRow: _, dragCol: v } = Yi(m, n, r), { onAddRow: y, onAddCol: b, selectCol: x, selectRow: S, deleteSelected: C, onAlign: w } = Xi(m, n, r);
		return St(() => {
			requestAnimationFrame(() => {
				e.editable && Hi(m, e, t.value);
			});
		}), () => /* @__PURE__ */ W("div", {
			onDragstart: (e) => e.preventDefault(),
			onDragover: (e) => e.preventDefault(),
			onDragleave: (e) => e.preventDefault(),
			onPointermove: g,
			onPointerleave: h
		}, /* @__PURE__ */ W("div", {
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
		}, /* @__PURE__ */ W(Ai, { icon: i.renderButton("col_drag_handle") }), /* @__PURE__ */ W("div", {
			"data-show": "false",
			class: "button-group",
			onPointermove: (e) => e.stopPropagation()
		}, /* @__PURE__ */ W("button", {
			type: "button",
			onPointerdown: w("left")
		}, /* @__PURE__ */ W(Ai, { icon: i.renderButton("align_col_left") })), /* @__PURE__ */ W("button", {
			type: "button",
			onPointerdown: w("center")
		}, /* @__PURE__ */ W(Ai, { icon: i.renderButton("align_col_center") })), /* @__PURE__ */ W("button", {
			type: "button",
			onPointerdown: w("right")
		}, /* @__PURE__ */ W(Ai, { icon: i.renderButton("align_col_right") })), /* @__PURE__ */ W("button", {
			type: "button",
			onPointerdown: C
		}, /* @__PURE__ */ W(Ai, { icon: i.renderButton("delete_col") })))), /* @__PURE__ */ W("div", {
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
		}, /* @__PURE__ */ W(Ai, { icon: i.renderButton("row_drag_handle") }), /* @__PURE__ */ W("div", {
			"data-show": "false",
			class: "button-group",
			onPointermove: (e) => e.stopPropagation()
		}, /* @__PURE__ */ W("button", {
			type: "button",
			onPointerdown: C
		}, /* @__PURE__ */ W(Ai, { icon: i.renderButton("delete_row") })))), /* @__PURE__ */ W("div", {
			class: "table-wrapper",
			ref: f
		}, /* @__PURE__ */ W("div", {
			"data-show": "false",
			class: "drag-preview",
			"data-direction": "vertical",
			ref: p
		}, /* @__PURE__ */ W("table", null, /* @__PURE__ */ W("tbody", null))), /* @__PURE__ */ W("div", {
			"data-show": "false",
			contenteditable: "false",
			"data-display-type": "tool",
			"data-role": "x-line-drag-handle",
			class: "handle line-handle",
			onPointermove: (e) => e.stopPropagation(),
			ref: u
		}, /* @__PURE__ */ W("button", {
			type: "button",
			onClick: y,
			class: "add-button"
		}, /* @__PURE__ */ W(Ai, { icon: i.renderButton("add_row") }))), /* @__PURE__ */ W("div", {
			"data-show": "false",
			contenteditable: "false",
			"data-display-type": "tool",
			"data-role": "y-line-drag-handle",
			class: "handle line-handle",
			onPointermove: (e) => e.stopPropagation(),
			ref: d
		}, /* @__PURE__ */ W("button", {
			type: "button",
			onClick: b,
			class: "add-button"
		}, /* @__PURE__ */ W(Ai, { icon: i.renderButton("add_col") }))), /* @__PURE__ */ W("table", {
			ref: s,
			class: "children"
		})));
	}
}), ta = (e) => {
	throw TypeError(e);
}, na = (e, t, n) => t.has(e) || ta("Cannot " + n), ra = (e, t, n) => t.has(e) ? ta("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), ia = (e, t, n) => (na(e, t, "access private method"), n), aa, oa, sa = class {
	constructor(e, t, n, r) {
		this.ctx = e, this.node = t, this.view = n, this.getPos = r, ra(this, aa);
		let i = document.createElement("div");
		i.className = "milkdown-table-block";
		let a = document.createElement("tbody");
		this.contentDOM = a, a.setAttribute("data-content-dom", "true"), a.classList.add("content-dom"), this.nodeRef = Tt(t);
		let o = Ct(ea, {
			view: n,
			ctx: e,
			getPos: r,
			config: e.get(ki.key),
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
		if (e.type !== "mousedown" && e.type !== "pointerdown") return !1;
		let t = e.target;
		if (!(t instanceof Element)) return !1;
		if (t.closest("button") || !this.contentDOM.contains(t)) return !0;
		let { selectCellOnClick: n = !0 } = this.ctx.get(ki.key);
		return n && t.closest("th, td") ? ia(this, aa, oa).call(this, e) : !1;
	}
	ignoreMutation(e) {
		return !this.dom || !this.contentDOM ? !0 : e.type === "selection" ? !1 : this.contentDOM === e.target && e.type === "attributes" || !this.contentDOM.contains(e.target);
	}
	destroy() {
		this.app.unmount(), this.dom.remove(), this.contentDOM.remove();
	}
};
aa = /* @__PURE__ */ new WeakSet(), oa = function(e) {
	let t = this.view;
	if (!t.editable) return !1;
	let { state: n } = t, r = t.posAtCoords({
		left: e.clientX,
		top: e.clientY
	});
	if (!r) return !1;
	let i = n.doc.resolve(r.inside), a = D((e) => e.type.name === "table_cell" || e.type.name === "table_header")(i);
	if (!a || n.selection instanceof B && D((e) => e.type.name === "table_cell" || e.type.name === "table_header")(n.selection.$from)?.node === a.node) return !1;
	let { from: o, to: s } = a, c = Ee.create(n.doc, o + 1);
	if (n.selection.eq(c)) return !1;
	let l = () => {
		let e = t.state;
		if (e.doc !== n.doc) return;
		let { selection: r } = e, i = r instanceof B && r.from > o && r.to < s;
		(r.eq(n.selection) || i) && t.dispatch(e.tr.setSelection(c).scrollIntoView());
	};
	return n.selection instanceof ft ? setTimeout(l, 20) : requestAnimationFrame(l), !0;
};
var ca = Ve(r.node, (e) => (t, n, r) => new sa(e, t, n, r));
Ci(ca, {
	displayName: "NodeView<table-block>",
	group: "TableBlock"
});
var la = [ki, ca];
z([], "FeaturesCtx"), z({}, "CrepeCtx");
function ua(e) {
	return e.use("FeaturesCtx");
}
function da(e) {
	return (t) => {
		ua(t).update((t) => t.includes(e) ? t : [...t, e]);
	};
}
var fa = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M4.25 20.5C4.0375 20.5 3.85942 20.4281 3.71575 20.2843C3.57192 20.1404 3.5 19.9622 3.5 19.7498C3.5 19.5371 3.57192 19.359 3.71575 19.2155C3.85942 19.0718 4.0375 19 4.25 19H19.75C19.9625 19 20.1406 19.0719 20.2843 19.2158C20.4281 19.3596 20.5 19.5378 20.5 19.7502C20.5 19.9629 20.4281 20.141 20.2843 20.2845C20.1406 20.4282 19.9625 20.5 19.75 20.5H4.25ZM8.25 16.625C8.0375 16.625 7.85942 16.5531 7.71575 16.4093C7.57192 16.2654 7.5 16.0872 7.5 15.8748C7.5 15.6621 7.57192 15.484 7.71575 15.3405C7.85942 15.1968 8.0375 15.125 8.25 15.125H15.75C15.9625 15.125 16.1406 15.1969 16.2843 15.3408C16.4281 15.4846 16.5 15.6628 16.5 15.8753C16.5 16.0879 16.4281 16.266 16.2843 16.4095C16.1406 16.5532 15.9625 16.625 15.75 16.625H8.25ZM4.25 12.75C4.0375 12.75 3.85942 12.6781 3.71575 12.5343C3.57192 12.3904 3.5 12.2122 3.5 11.9998C3.5 11.7871 3.57192 11.609 3.71575 11.4655C3.85942 11.3218 4.0375 11.25 4.25 11.25H19.75C19.9625 11.25 20.1406 11.3219 20.2843 11.4658C20.4281 11.6096 20.5 11.7878 20.5 12.0003C20.5 12.2129 20.4281 12.391 20.2843 12.5345C20.1406 12.6782 19.9625 12.75 19.75 12.75H4.25ZM8.25 8.875C8.0375 8.875 7.85942 8.80308 7.71575 8.65925C7.57192 8.51542 7.5 8.33725 7.5 8.12475C7.5 7.91208 7.57192 7.734 7.71575 7.5905C7.85942 7.44683 8.0375 7.375 8.25 7.375H15.75C15.9625 7.375 16.1406 7.44692 16.2843 7.59075C16.4281 7.73458 16.5 7.91275 16.5 8.12525C16.5 8.33792 16.4281 8.516 16.2843 8.6595C16.1406 8.80317 15.9625 8.875 15.75 8.875H8.25ZM4.25 5C4.0375 5 3.85942 4.92808 3.71575 4.78425C3.57192 4.64042 3.5 4.46225 3.5 4.24975C3.5 4.03708 3.57192 3.859 3.71575 3.7155C3.85942 3.57183 4.0375 3.5 4.25 3.5H19.75C19.9625 3.5 20.1406 3.57192 20.2843 3.71575C20.4281 3.85958 20.5 4.03775 20.5 4.25025C20.5 4.46292 20.4281 4.641 20.2843 4.7845C20.1406 4.92817 19.9625 5 19.75 5H4.25Z\"\n    />\n  </svg>\n", pa = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M4.25 20.5C4.0375 20.5 3.85942 20.4281 3.71575 20.2843C3.57192 20.1404 3.5 19.9622 3.5 19.7498C3.5 19.5371 3.57192 19.359 3.71575 19.2155C3.85942 19.0718 4.0375 19 4.25 19H19.75C19.9625 19 20.1406 19.0719 20.2843 19.2158C20.4281 19.3596 20.5 19.5378 20.5 19.7502C20.5 19.9629 20.4281 20.141 20.2843 20.2845C20.1406 20.4282 19.9625 20.5 19.75 20.5H4.25ZM4.25 16.625C4.0375 16.625 3.85942 16.5531 3.71575 16.4093C3.57192 16.2654 3.5 16.0872 3.5 15.8748C3.5 15.6621 3.57192 15.484 3.71575 15.3405C3.85942 15.1968 4.0375 15.125 4.25 15.125H13.75C13.9625 15.125 14.1406 15.1969 14.2843 15.3408C14.4281 15.4846 14.5 15.6628 14.5 15.8753C14.5 16.0879 14.4281 16.266 14.2843 16.4095C14.1406 16.5532 13.9625 16.625 13.75 16.625H4.25ZM4.25 12.75C4.0375 12.75 3.85942 12.6781 3.71575 12.5343C3.57192 12.3904 3.5 12.2122 3.5 11.9998C3.5 11.7871 3.57192 11.609 3.71575 11.4655C3.85942 11.3218 4.0375 11.25 4.25 11.25H19.75C19.9625 11.25 20.1406 11.3219 20.2843 11.4658C20.4281 11.6096 20.5 11.7878 20.5 12.0003C20.5 12.2129 20.4281 12.391 20.2843 12.5345C20.1406 12.6782 19.9625 12.75 19.75 12.75H4.25ZM4.25 8.875C4.0375 8.875 3.85942 8.80308 3.71575 8.65925C3.57192 8.51542 3.5 8.33725 3.5 8.12475C3.5 7.91208 3.57192 7.734 3.71575 7.5905C3.85942 7.44683 4.0375 7.375 4.25 7.375H13.75C13.9625 7.375 14.1406 7.44692 14.2843 7.59075C14.4281 7.73458 14.5 7.91275 14.5 8.12525C14.5 8.33792 14.4281 8.516 14.2843 8.6595C14.1406 8.80317 13.9625 8.875 13.75 8.875H4.25ZM4.25 5C4.0375 5 3.85942 4.92808 3.71575 4.78425C3.57192 4.64042 3.5 4.46225 3.5 4.24975C3.5 4.03708 3.57192 3.859 3.71575 3.7155C3.85942 3.57183 4.0375 3.5 4.25 3.5H19.75C19.9625 3.5 20.1406 3.57192 20.2843 3.71575C20.4281 3.85958 20.5 4.03775 20.5 4.25025C20.5 4.46292 20.4281 4.641 20.2843 4.7845C20.1406 4.92817 19.9625 5 19.75 5H4.25Z\"\n    />\n  </svg>\n", ma = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M4.25 5C4.0375 5 3.85942 4.92808 3.71575 4.78425C3.57192 4.64042 3.5 4.46225 3.5 4.24975C3.5 4.03708 3.57192 3.859 3.71575 3.7155C3.85942 3.57183 4.0375 3.5 4.25 3.5H19.75C19.9625 3.5 20.1406 3.57192 20.2843 3.71575C20.4281 3.85958 20.5 4.03775 20.5 4.25025C20.5 4.46292 20.4281 4.641 20.2843 4.7845C20.1406 4.92817 19.9625 5 19.75 5H4.25ZM10.25 8.875C10.0375 8.875 9.85942 8.80308 9.71575 8.65925C9.57192 8.51542 9.5 8.33725 9.5 8.12475C9.5 7.91208 9.57192 7.734 9.71575 7.5905C9.85942 7.44683 10.0375 7.375 10.25 7.375H19.75C19.9625 7.375 20.1406 7.44692 20.2843 7.59075C20.4281 7.73458 20.5 7.91275 20.5 8.12525C20.5 8.33792 20.4281 8.516 20.2843 8.6595C20.1406 8.80317 19.9625 8.875 19.75 8.875H10.25ZM4.25 12.75C4.0375 12.75 3.85942 12.6781 3.71575 12.5343C3.57192 12.3904 3.5 12.2122 3.5 11.9998C3.5 11.7871 3.57192 11.609 3.71575 11.4655C3.85942 11.3218 4.0375 11.25 4.25 11.25H19.75C19.9625 11.25 20.1406 11.3219 20.2843 11.4658C20.4281 11.6096 20.5 11.7878 20.5 12.0003C20.5 12.2129 20.4281 12.391 20.2843 12.5345C20.1406 12.6782 19.9625 12.75 19.75 12.75H4.25ZM10.25 16.625C10.0375 16.625 9.85942 16.5531 9.71575 16.4093C9.57192 16.2654 9.5 16.0872 9.5 15.8748C9.5 15.6621 9.57192 15.484 9.71575 15.3405C9.85942 15.1968 10.0375 15.125 10.25 15.125H19.75C19.9625 15.125 20.1406 15.1969 20.2843 15.3408C20.4281 15.4846 20.5 15.6628 20.5 15.8753C20.5 16.0879 20.4281 16.266 20.2843 16.4095C20.1406 16.5532 19.9625 16.625 19.75 16.625H10.25ZM4.25 20.5C4.0375 20.5 3.85942 20.4281 3.71575 20.2843C3.57192 20.1404 3.5 19.9622 3.5 19.7498C3.5 19.5371 3.57192 19.359 3.71575 19.2155C3.85942 19.0718 4.0375 19 4.25 19H19.75C19.9625 19 20.1406 19.0719 20.2843 19.2158C20.4281 19.3596 20.5 19.5378 20.5 19.7502C20.5 19.9629 20.4281 20.141 20.2843 20.2845C20.1406 20.4282 19.9625 20.5 19.75 20.5H4.25Z\"\n    />\n  </svg>\n", ha = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"16\"\n    height=\"16\"\n    viewBox=\"0 0 16 16\"\n  >\n    <path\n      d=\"M3.5 9.83366C3.35833 9.83366 3.23961 9.78571 3.14383 9.68983C3.04794 9.59394 3 9.47516 3 9.33349C3 9.19171 3.04794 9.07299 3.14383 8.97733C3.23961 8.88155 3.35833 8.83366 3.5 8.83366H12.5C12.6417 8.83366 12.7604 8.8816 12.8562 8.97749C12.9521 9.07338 13 9.19216 13 9.33383C13 9.4756 12.9521 9.59433 12.8562 9.68999C12.7604 9.78577 12.6417 9.83366 12.5 9.83366H3.5ZM3.5 7.16699C3.35833 7.16699 3.23961 7.11905 3.14383 7.02316C3.04794 6.92727 3 6.80849 3 6.66683C3 6.52505 3.04794 6.40633 3.14383 6.31066C3.23961 6.21488 3.35833 6.16699 3.5 6.16699H12.5C12.6417 6.16699 12.7604 6.21494 12.8562 6.31083C12.9521 6.40671 13 6.52549 13 6.66716C13 6.80894 12.9521 6.92766 12.8562 7.02333C12.7604 7.1191 12.6417 7.16699 12.5 7.16699H3.5Z\"\n    />\n  </svg>\n", ga = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M18 13H13V18C13 18.55 12.55 19 12 19C11.45 19 11 18.55 11 18V13H6C5.45 13 5 12.55 5 12C5 11.45 5.45 11 6 11H11V6C11 5.45 11.45 5 12 5C12.55 5 13 5.45 13 6V11H18C18.55 11 19 11.45 19 12C19 12.55 18.55 13 18 13Z\"\n    />\n  </svg>\n", _a = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M7.30775 20.4997C6.81058 20.4997 6.385 20.3227 6.031 19.9687C5.677 19.6147 5.5 19.1892 5.5 18.692V5.99973H5.25C5.0375 5.99973 4.85942 5.92782 4.71575 5.78398C4.57192 5.64015 4.5 5.46198 4.5 5.24948C4.5 5.03682 4.57192 4.85873 4.71575 4.71523C4.85942 4.57157 5.0375 4.49973 5.25 4.49973H9C9 4.2549 9.08625 4.04624 9.25875 3.87374C9.43108 3.7014 9.63967 3.61523 9.8845 3.61523H14.1155C14.3603 3.61523 14.5689 3.7014 14.7413 3.87374C14.9138 4.04624 15 4.2549 15 4.49973H18.75C18.9625 4.49973 19.1406 4.57165 19.2843 4.71548C19.4281 4.85932 19.5 5.03748 19.5 5.24998C19.5 5.46265 19.4281 5.64073 19.2843 5.78423C19.1406 5.9279 18.9625 5.99973 18.75 5.99973H18.5V18.692C18.5 19.1892 18.323 19.6147 17.969 19.9687C17.615 20.3227 17.1894 20.4997 16.6923 20.4997H7.30775ZM17 5.99973H7V18.692C7 18.7818 7.02883 18.8556 7.0865 18.9132C7.14417 18.9709 7.21792 18.9997 7.30775 18.9997H16.6923C16.7821 18.9997 16.8558 18.9709 16.9135 18.9132C16.9712 18.8556 17 18.7818 17 18.692V5.99973ZM10.1543 16.9997C10.3668 16.9997 10.5448 16.9279 10.6885 16.7842C10.832 16.6404 10.9037 16.4622 10.9037 16.2497V8.74973C10.9037 8.53723 10.8318 8.35907 10.688 8.21523C10.5443 8.07157 10.3662 7.99973 10.1535 7.99973C9.941 7.99973 9.76292 8.07157 9.61925 8.21523C9.47575 8.35907 9.404 8.53723 9.404 8.74973V16.2497C9.404 16.4622 9.47583 16.6404 9.6195 16.7842C9.76333 16.9279 9.94158 16.9997 10.1543 16.9997ZM13.8465 16.9997C14.059 16.9997 14.2371 16.9279 14.3807 16.7842C14.5243 16.6404 14.596 16.4622 14.596 16.2497V8.74973C14.596 8.53723 14.5242 8.35907 14.3805 8.21523C14.2367 8.07157 14.0584 7.99973 13.8458 7.99973C13.6333 7.99973 13.4552 8.07157 13.3115 8.21523C13.168 8.35907 13.0962 8.53723 13.0962 8.74973V16.2497C13.0962 16.4622 13.1682 16.6404 13.312 16.7842C13.4557 16.9279 13.6338 16.9997 13.8465 16.9997Z\"\n    />\n  </svg>\n", va = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(va || {}), ya = (e, t) => {
	e.config(da(va.Table)).config((e) => {
		e.update(ki.key, (e) => ({
			...e,
			selectCellOnClick: t?.selectCellOnClick ?? e.selectCellOnClick,
			renderButton: (e) => {
				switch (e) {
					case "add_row": return t?.addRowIcon ?? ga;
					case "add_col": return t?.addColIcon ?? ga;
					case "delete_row": return t?.deleteRowIcon ?? _a;
					case "delete_col": return t?.deleteColIcon ?? _a;
					case "align_col_left": return t?.alignLeftIcon ?? pa;
					case "align_col_center": return t?.alignCenterIcon ?? fa;
					case "align_col_right": return t?.alignRightIcon ?? ma;
					case "col_drag_handle": return t?.colDragHandleIcon ?? ha;
					case "row_drag_handle": return t?.rowDragHandleIcon ?? ha;
				}
			}
		}));
	}).use(la);
};
// node_modules/.pnpm/@milkdown+plugin-diff@7.25.0/node_modules/@milkdown/plugin-diff/lib/index.js
function ba(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/plugin-diff",
		...t
	} }), e;
}
var xa = new F("MILKDOWN_DIFF"), Sa = /* @__PURE__ */ (() => {
	let e = Ue("StartDiffReviewFromDoc", () => (e) => (t, n) => !e || e.type !== t.doc.type ? !1 : (n && n(t.tr.setMeta(xa, {
		type: "start",
		newDoc: e
	})), !0));
	return ba(e, {
		displayName: "Command<startDiffReviewFromDoc>",
		group: "Diff"
	}), e;
})();
// node_modules/.pnpm/@milkdown+plugin-streaming@7.25.0/node_modules/@milkdown/plugin-streaming/lib/index.js
function Ca(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/plugin-streaming",
		...t
	} }), e;
}
var wa = /* @__PURE__ */ (() => {
	let e = V({
		throttleMs: 100,
		scrollFollow: !0,
		diffReviewOnEnd: !1,
		ignoreAttrs: {
			heading: ["id"],
			bullet_list: ["marker"],
			ordered_list: ["delimiter"]
		}
	}, "streamingConfig");
	return Ca(e, {
		displayName: "Ctx<streamingConfig>",
		group: "Streaming"
	}), e;
})();
function Ta(e, t, n) {
	let r = Pa(e.get(T), n);
	if (!r) return {
		tr: t,
		newDoc: null
	};
	let i = e.get(wa.key).ignoreAttrs, a = se(t.doc, r, i ? { ignoreAttrs: i } : void 0);
	for (let e = a.length - 1; e >= 0; e--) {
		let n = a[e], i = r.slice(n.fromB, n.toB);
		t = t.replace(n.fromA, n.toA, i);
	}
	return {
		tr: t,
		newDoc: r
	};
}
function Ea(e) {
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
function Da(e) {
	if (e.childCount === 0) return e;
	let t = e.lastChild;
	return t.type.name === "paragraph" && t.content.size === 0 ? e.cut(0, e.size - t.nodeSize) : e;
}
function Oa(e, t, n) {
	let { insertPos: r, currentEndPos: i } = n, a = n.buffer.replace(/\r\n?/g, "\n");
	if (!a) return {
		tr: t,
		applied: !1,
		insertEndPos: i
	};
	let o = t.doc.content.size, s = Math.max(0, Math.min(r, o)), c = Math.max(s, Math.min(i, o)), l = t.doc.resolve(s), u = (e.get(wa.key).insertStrategy ?? Ea)(l), d = {
		ctx: e,
		tr: t,
		buffer: a,
		from: s,
		to: c,
		resolved: l
	};
	switch (u.type) {
		case "plain-text": return ka(d, u.preserveNewlines ?? !1);
		case "split-block": return Ia(d);
		case "block": return La(d);
	}
}
function ka({ tr: e, buffer: t, from: n, to: r }, i) {
	let a = i ? t : t.replace(/\n/g, " "), o = e.doc.type.schema.text(a);
	return e = e.replaceWith(n, r, o), {
		tr: e,
		applied: !0,
		insertEndPos: n + a.length
	};
}
var Aa = /[*_~`[\\<]|https?:\/\/|www\.|[\w.+-]@\w|&[a-zA-Z#]/, ja = /\$(?!\s)(?:[^$\n]*[^\s$])?\$(?!\d)/, Ma = /:[\w+-]+:/;
function Na(e, t) {
	return !!(Aa.test(t) || e.nodes.math_inline && ja.test(t) || e.nodes.emoji && Ma.test(t));
}
function Pa(e, t) {
	try {
		return e(t) ?? null;
	} catch {
		return null;
	}
}
function Fa(e, t, n) {
	if (!n) return k.empty;
	if (!Na(t, n)) return k.from(t.text(n));
	let r = Pa(e.get(T), n)?.firstChild;
	if (r?.type.name !== "paragraph" || r.content.size === 0) return k.from(t.text(n));
	let i = r.content, a = /^[ \t]+/.exec(n)?.[0];
	a && (i = k.from(t.text(a)).append(i));
	let o = /[ \t]+$/.exec(n)?.[0];
	return o && (i = i.append(k.from(t.text(o)))), i;
}
function Ia({ ctx: e, tr: t, buffer: n, from: r, to: i, resolved: a }) {
	let o = t.doc.type.schema, s = n.indexOf("\n");
	if (s < 0) {
		let a = Fa(e, o, n);
		return t = t.replaceWith(r, i, a), {
			tr: t,
			applied: !0,
			insertEndPos: r + a.size
		};
	}
	let c = n.substring(0, s), l = n.substring(s + 1), u = e.get(T), d = l.trim() ? Pa(u, l) : null, f = d ? Da(d.content) : k.empty;
	if (f.childCount === 0) {
		let a = Fa(e, o, n.replace(/\n/g, " "));
		return t = t.replaceWith(r, i, a), {
			tr: t,
			applied: !0,
			insertEndPos: r + a.size
		};
	}
	let p = a.depth, m = Fa(e, o, c);
	for (let e = p; e > 0; e--) m = k.from(a.node(e).copy(m));
	let h = m.append(f), g = new M(h, p, 0), _ = t.doc.content.size, v = t.doc.resolve(Math.min(i, _)), y = i;
	p > 0 && v.depth === p && v.parentOffset === v.parent.content.size && (y = v.after(p)), t = t.replace(r, y, g);
	let b = h.size - p;
	return {
		tr: t,
		applied: !0,
		insertEndPos: r + b
	};
}
function La({ ctx: e, tr: t, buffer: n, from: r, to: i }) {
	let a = Pa(e.get(T), n);
	if (!a) return {
		tr: t,
		applied: !1,
		insertEndPos: i
	};
	let o = Da(a.content);
	return o.size === 0 ? {
		tr: t,
		applied: !1,
		insertEndPos: i
	} : (t = t.replace(r, i, new M(o, 0, 0)), {
		tr: t,
		applied: !0,
		insertEndPos: r + o.size
	});
}
function Ra(e, t, n) {
	if (n.insertPos != null) {
		let r = n.insertPos, i = Oa(e, t, {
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
	return Ta(e, t, n.buffer);
}
var za = new F("MILKDOWN_STREAMING"), Ba = /* @__PURE__ */ (() => {
	let e = Ue("StartStreaming", () => (e) => (t, n) => {
		if (za.getState(t)?.active) return !1;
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
			n(t.tr.setMeta(za, {
				type: "start",
				originalDoc: t.doc,
				insertPos: r,
				insertEndPos: i,
				lastApplyTime: Date.now()
			}));
		}
		return !0;
	});
	return Ca(e, {
		displayName: "Command<startStreaming>",
		group: "Streaming"
	}), e;
})(), Va = /* @__PURE__ */ (() => {
	let e = Ue("PushChunk", () => (e) => (t, n) => e == null || !za.getState(t)?.active ? !1 : (n && n(t.tr.setMeta(za, {
		type: "push",
		token: e
	})), !0));
	return Ca(e, {
		displayName: "Command<pushChunk>",
		group: "Streaming"
	}), e;
})(), Ha = /* @__PURE__ */ (() => {
	let e = Ue("EndStreaming", (e) => (t) => (n, r) => {
		let i = za.getState(n);
		if (!i?.active) return !1;
		if (r) {
			let a = e.get(wa.key), o = t?.diffReview ?? a.diffReviewOnEnd, s = Ra(e, n.tr, i), c = s.tr;
			if (c = c.setMeta(za, { type: "end" }), o && s.newDoc) {
				let t = c.doc;
				c = c.replace(0, c.doc.content.size, new M(i.originalDoc.content, 0, 0)), r(c);
				try {
					e.get(L).call(Sa.key, t);
				} catch (e) {
					console.warn("[milkdown/streaming] diff review handoff skipped:", e);
				}
				return !0;
			}
			r(c);
		}
		return !0;
	});
	return Ca(e, {
		displayName: "Command<endStreaming>",
		group: "Streaming"
	}), e;
})(), Ua = /* @__PURE__ */ (() => {
	let e = Ue("AbortStreaming", (e) => (t) => (n, r) => {
		let i = za.getState(n);
		if (!i?.active) return !1;
		if (r) {
			let a = t?.keep ?? !1, o = n.tr;
			o = a ? Ra(e, o, i).tr : o.replace(0, n.doc.content.size, new M(i.originalDoc.content, 0, 0)), o = o.setMeta(za, { type: "abort" }), r(o);
		}
		return !0;
	});
	return Ca(e, {
		displayName: "Command<abortStreaming>",
		group: "Streaming"
	}), e;
})();
z([], "FeaturesCtx"), z({}, "CrepeCtx");
function Wa(e) {
	return e.use("FeaturesCtx");
}
function Ga(e) {
	return (t) => {
		Wa(t).update((t) => t.includes(e) ? t : [...t, e]);
	};
}
var Ka = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(Ka || {}), qa = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      fill=\"currentColor\"\n      d=\"M19 9l1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25zm0 14l1.25-2.75L23 19l-2.75-1.25L19 15l-1.25 2.75L15 19l2.75 1.25zM9 20l3-6.5L18 10l-6-3.5L9 0L6 6.5L0 10l6 3.5z\"\n      transform=\"translate(3 3) scale(0.75)\"\n    />\n  </svg>\n", Ja = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M8.85758 18.625C8.4358 18.625 8.07715 18.4772 7.78163 18.1817C7.48613 17.8862 7.33838 17.5275 7.33838 17.1058V6.8942C7.33838 6.47242 7.48613 6.11377 7.78163 5.81825C8.07715 5.52275 8.4358 5.375 8.85758 5.375H12.1999C13.2191 5.375 14.1406 5.69231 14.9643 6.32693C15.788 6.96154 16.1999 7.81603 16.1999 8.89038C16.1999 9.63779 16.0194 10.2471 15.6585 10.7183C15.2976 11.1894 14.9088 11.5314 14.4922 11.7442C15.005 11.9211 15.4947 12.2708 15.9614 12.7933C16.428 13.3157 16.6614 14.0192 16.6614 14.9038C16.6614 16.182 16.1902 17.1217 15.2479 17.723C14.3056 18.3243 13.3563 18.625 12.3999 18.625H8.85758ZM9.4883 16.6327H12.3191C13.1063 16.6327 13.6627 16.4141 13.9884 15.9769C14.314 15.5397 14.4768 15.1205 14.4768 14.7192C14.4768 14.3179 14.314 13.8987 13.9884 13.4615C13.6627 13.0243 13.0909 12.8057 12.273 12.8057H9.4883V16.6327ZM9.4883 10.875H12.0826C12.6903 10.875 13.172 10.7013 13.5278 10.3539C13.8836 10.0064 14.0615 9.59037 14.0615 9.10575C14.0615 8.59035 13.8733 8.16918 13.497 7.84225C13.1207 7.51533 12.6595 7.35188 12.1133 7.35188H9.4883V10.875Z\"\n    />\n  </svg>\n", Ya = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M9.4 16.6L4.8 12L9.4 7.4L8 6L2 12L8 18L9.4 16.6ZM14.6 16.6L19.2 12L14.6 7.4L16 6L22 12L16 18L14.6 16.6Z\"\n    />\n  </svg>\n", Xa = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M6.29811 18.625C6.04505 18.625 5.83115 18.5375 5.65641 18.3626C5.48166 18.1877 5.39429 17.9736 5.39429 17.7203C5.39429 17.467 5.48166 17.2532 5.65641 17.0788C5.83115 16.9045 6.04505 16.8173 6.29811 16.8173H9.21159L12.452 7.18265H9.53851C9.28545 7.18265 9.07155 7.0952 8.89681 6.9203C8.72206 6.7454 8.63469 6.5313 8.63469 6.278C8.63469 6.02472 8.72206 5.81089 8.89681 5.63652C9.07155 5.46217 9.28545 5.375 9.53851 5.375H16.8847C17.1377 5.375 17.3516 5.46245 17.5264 5.63735C17.7011 5.81225 17.7885 6.02634 17.7885 6.27962C17.7885 6.53293 17.7011 6.74676 17.5264 6.92113C17.3516 7.09548 17.1377 7.18265 16.8847 7.18265H14.2789L11.0385 16.8173H13.6443C13.8973 16.8173 14.1112 16.9048 14.286 17.0797C14.4607 17.2546 14.5481 17.4687 14.5481 17.722C14.5481 17.9752 14.4607 18.1891 14.286 18.3634C14.1112 18.5378 13.8973 18.625 13.6443 18.625H6.29811Z\"\n    />\n  </svg>\n", Za = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M17.0385 19.5003V16.5388H14.0769V15.0388H17.0385V12.0773H18.5384V15.0388H21.5V16.5388H18.5384V19.5003H17.0385ZM10.8077 16.5388H7.03845C5.78282 16.5388 4.7125 16.0963 3.8275 15.2114C2.9425 14.3266 2.5 13.2564 2.5 12.0009C2.5 10.7454 2.9425 9.67504 3.8275 8.78979C4.7125 7.90454 5.78282 7.46191 7.03845 7.46191H10.8077V8.96186H7.03845C6.1987 8.96186 5.48235 9.25834 4.8894 9.85129C4.29645 10.4442 3.99998 11.1606 3.99998 12.0003C3.99998 12.8401 4.29645 13.5564 4.8894 14.1494C5.48235 14.7423 6.1987 15.0388 7.03845 15.0388H10.8077V16.5388ZM8.25 12.7503V11.2504H15.75V12.7503H8.25ZM21.5 12.0003H20C20 11.1606 19.7035 10.4442 19.1106 9.85129C18.5176 9.25834 17.8013 8.96186 16.9615 8.96186H13.1923V7.46191H16.9615C18.2171 7.46191 19.2875 7.90441 20.1725 8.78939C21.0575 9.67439 21.5 10.7447 21.5 12.0003Z\"\n    />\n  </svg>\n", Qa = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M3.25 13.7404C3.0375 13.7404 2.85938 13.6684 2.71563 13.5246C2.57188 13.3808 2.5 13.2026 2.5 12.99C2.5 12.7774 2.57188 12.5993 2.71563 12.4558C2.85938 12.3122 3.0375 12.2404 3.25 12.2404H20.75C20.9625 12.2404 21.1406 12.3123 21.2843 12.4561C21.4281 12.5999 21.5 12.7781 21.5 12.9907C21.5 13.2033 21.4281 13.3814 21.2843 13.525C21.1406 13.6686 20.9625 13.7404 20.75 13.7404H3.25ZM10.9423 10.2596V6.62495H6.5673C6.2735 6.62495 6.02377 6.52201 5.8181 6.31613C5.61245 6.11026 5.50963 5.86027 5.50963 5.56615C5.50963 5.27205 5.61245 5.02083 5.8181 4.8125C6.02377 4.60417 6.2735 4.5 6.5673 4.5H17.4423C17.7361 4.5 17.9858 4.60294 18.1915 4.80883C18.3971 5.01471 18.5 5.2647 18.5 5.5588C18.5 5.85292 18.3971 6.10413 18.1915 6.31245C17.9858 6.52078 17.7361 6.62495 17.4423 6.62495H13.0673V10.2596H10.9423ZM10.9423 15.7211H13.0673V18.4423C13.0673 18.7361 12.9643 18.9858 12.7584 19.1915C12.5526 19.3971 12.3026 19.5 12.0085 19.5C11.7144 19.5 11.4631 19.3962 11.2548 19.1887C11.0465 18.9811 10.9423 18.7291 10.9423 18.4327V15.7211Z\"\n    />\n  </svg>\n", $a = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"32\"\n    height=\"32\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      fill=\"currentColor\"\n      d=\"M7 19v-.808L13.096 12L7 5.808V5h10v1.25H9.102L14.727 12l-5.625 5.77H17V19z\"\n    />\n  </svg>\n", eo = (e) => {
	throw TypeError(e);
}, to = (e, t, n) => t.has(e) || eo("Cannot " + n), no = (e, t, n) => (to(e, t, "read from private field"), n ? n.call(e) : t.get(e)), ro = (e, t, n) => t.has(e) ? eo("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), io = (e, t, n, r) => (to(e, t, "write to private field"), t.set(e, n), n), ao, oo, so = class {
	constructor() {
		ro(this, ao, []), this.clear = () => (io(this, ao, []), this), ro(this, oo, (e) => {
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
			return no(this, ao).push(n), no(this, oo).call(this, n);
		}, this.getGroup = (e) => {
			let t = no(this, ao).find((t) => t.key === e);
			if (!t) throw Error(`Group with key ${e} not found`);
			return no(this, oo).call(this, t);
		}, this.build = () => no(this, ao);
	}
};
ao = /* @__PURE__ */ new WeakMap(), oo = /* @__PURE__ */ new WeakMap();
function co(e, t) {
	return {
		slice: e,
		entry: t
	};
}
function lo(e) {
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
function uo(e, t) {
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
	let l = lo(r);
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
function fo(e, t) {
	if (!e.isInjected(t.slice)) return;
	let n = e.get(t.slice)[t.entry], r = n ? [n.shortcuts].flat()[0] : void 0;
	if (r) return uo(r, E.mac);
}
function po(e, t) {
	let n = e.get(P), r = e.get(A), { state: i } = n, a = r(i.doc), o = "";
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
var mo = V({
	provider: void 0,
	buildContext: void 0,
	diffReviewOnEnd: !0,
	onError: (e) => {
		console.error(`[milkdown/ai] [${e.code}]`, e);
	},
	aiIcon: void 0
}, "aiProviderConfig"), ho = V({
	abortController: null,
	label: "",
	lastInstruction: "",
	lastLabel: void 0,
	lastFrom: -1,
	lastTo: -1,
	diffOwnedByAI: !1
}, "aiSession");
function go(e, t) {
	let n = e.get(mo.key);
	try {
		n.onError(t);
	} catch (e) {
		console.error("[milkdown/ai] onError handler failed:", e);
	}
}
function _o(e) {
	let t = e.get(ho.key);
	e.set(ho.key, {
		...t,
		abortController: null,
		label: ""
	});
}
async function vo(e, t, n, r) {
	try {
		let i = t(n, r.signal), a = e.get(L);
		for await (let e of i) {
			if (r.signal.aborted) break;
			a.call(Va.key, e);
		}
		if (r.signal.aborted) return;
		let o = e.get(mo.key);
		if (o.diffReviewOnEnd) {
			let t = e.get(ho.key);
			e.set(ho.key, {
				...t,
				diffOwnedByAI: !0
			});
		}
		let s = a.call(Ha.key, { diffReview: o.diffReviewOnEnd });
		if (o.diffReviewOnEnd && !s) {
			let t = e.get(ho.key);
			e.set(ho.key, {
				...t,
				diffOwnedByAI: !1
			});
		}
	} catch (t) {
		if (r.signal.aborted) return;
		go(e, Ae(t)), e.get(L).call(Ua.key, { keep: !1 });
	} finally {
		e.get(ho.key).abortController === r && _o(e);
	}
}
Ue("RunAI", (e) => (t) => (n, r) => {
	if (!t?.instruction) return !1;
	let i = e.get(mo.key);
	if (!i.provider || e.get(ho.key).abortController || za.getState(n)?.active || xa.getState(n)?.active) return !1;
	if (!r) return !0;
	let a = new AbortController(), { from: o, to: s } = n.selection;
	e.set(ho.key, {
		abortController: a,
		label: t.label ?? "",
		lastInstruction: t.instruction,
		lastLabel: t.label,
		lastFrom: o,
		lastTo: s,
		diffOwnedByAI: !1
	});
	let c = e.get(L), l = n.selection.empty ? "cursor" : "selection";
	if (!c.call(Ba.key, { insertAt: l })) return _o(e), !1;
	let u;
	try {
		u = (i.buildContext ?? po)(e, t.instruction);
	} catch (t) {
		return go(e, ve(t)), c.call(Ua.key, { keep: !1 }), _o(e), !1;
	}
	return vo(e, i.provider, u, a), !0;
}), Ue("AbortAI", (e) => (t) => (n, r) => {
	let i = e.get(ho.key);
	return r ? i.abortController ? (i.abortController.abort(), _o(e), za.getState(n)?.active && e.get(L).call(Ua.key, t), !0) : !1 : !!i.abortController;
});
function yo(e, t) {
	let n = t.trim();
	if (!n) return [e];
	let r = e.toLowerCase(), i = n.toLowerCase(), a = r.indexOf(i);
	return a === -1 ? [e] : [
		e.slice(0, a),
		W("mark", null, e.slice(a, a + n.length)),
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
		let o = U(""), s = U({ kind: "main" }), c = U(0), l = U(null), u = U(null), d = `ai-instruction-list-${Math.random().toString(36).slice(2, 9)}`, f = (e) => `${d}-opt-${e}`, p = `ai-instruction-input-${Math.random().toString(36).slice(2, 9)}`;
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
			return /* @__PURE__ */ W("div", { class: "ai-instruction" }, /* @__PURE__ */ W("div", { class: "ai-instruction-input" }, /* @__PURE__ */ W("span", { class: "ai-instruction-input-prefix" }, /* @__PURE__ */ W(Ze, { icon: r.aiIcon })), /* @__PURE__ */ W("input", {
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
			}), /* @__PURE__ */ W("button", {
				type: "button",
				class: "ai-instruction-submit",
				"aria-label": r.submitButtonLabel,
				disabled: !n,
				onMousedown: D,
				onClick: C
			}, /* @__PURE__ */ W(Ze, { icon: r.sendIcon }))), /* @__PURE__ */ W("div", {
				class: "ai-instruction-list",
				ref: u,
				id: d,
				role: "listbox",
				"aria-label": r.listboxLabel
			}, i && /* @__PURE__ */ W("button", {
				type: "button",
				class: "ai-instruction-back",
				onMousedown: D,
				onClick: x
			}, /* @__PURE__ */ W("span", {
				class: "ai-instruction-back-icon",
				"aria-hidden": "true"
			}, /* @__PURE__ */ W(Ze, { icon: r.chevronLeftIcon })), /* @__PURE__ */ W("span", null, i.title)), t.length > 0 && /* @__PURE__ */ W("div", { class: "ai-instruction-section" }, /* @__PURE__ */ W("div", { class: "ai-instruction-section-header" }, r.suggestionsHeaderLabel), t.map((e, t) => /* @__PURE__ */ W("div", {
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
			}, /* @__PURE__ */ W("span", { class: "ai-instruction-item-icon" }, /* @__PURE__ */ W(Ze, { icon: e.icon })), /* @__PURE__ */ W("span", { class: "ai-instruction-item-label" }, yo(e.label, o.value)), e.hasSubmenu && /* @__PURE__ */ W("span", { class: "ai-instruction-item-arrow" }, /* @__PURE__ */ W(Ze, { icon: r.chevronRightIcon }))))), n && /* @__PURE__ */ W("div", { class: "ai-instruction-section" }, /* @__PURE__ */ W("div", { class: "ai-instruction-section-header" }, r.sendAsPromptHeaderLabel), /* @__PURE__ */ W("div", {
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
			}, /* @__PURE__ */ W("span", { class: "ai-instruction-item-icon" }, /* @__PURE__ */ W(Ze, { icon: r.sendPromptIcon })), /* @__PURE__ */ W("span", { class: "ai-instruction-item-label" }, r.sendAsPromptLabel, " ", /* @__PURE__ */ W("span", { class: "ai-instruction-item-quote" }, "\"", o.value, "\"")), /* @__PURE__ */ W("span", { class: "ai-instruction-item-shortcut" }, /* @__PURE__ */ W(Ze, { icon: r.enterKeyIcon }))))));
		};
	}
});
var bo = V({ show: () => {} }, "aiInstructionTooltipAPI");
Xe("CREPE_AI_INSTRUCTION");
var xo = "math_inline", So = "ToggleLatex";
function Co(e, t) {
	var n;
	let r = new so();
	r.addGroup("formatting", "Formatting").addItem("bold", {
		icon: e?.boldIcon ?? Ja,
		label: e?.boldLabel ?? "Bold",
		keymap: co(dt.key, "ToggleBold"),
		active: (e) => a(e).strong,
		onRun: (e) => {
			e.get(L).call(ot.key);
		}
	}).addItem("italic", {
		icon: e?.italicIcon ?? Xa,
		label: e?.italicLabel ?? "Italic",
		keymap: co(tt.key, "ToggleEmphasis"),
		active: (e) => a(e).emphasis,
		onRun: (e) => {
			e.get(L).call(et.key);
		}
	}).addItem("strikethrough", {
		icon: e?.strikethroughIcon ?? Qa,
		label: e?.strikethroughLabel ?? "Strikethrough",
		keymap: co(x.key, "ToggleStrikethrough"),
		active: (e) => a(e).strikethrough,
		onRun: (e) => {
			e.get(L).call(b.key);
		}
	});
	let i = r.addGroup("function", "Function");
	i.addItem("code", {
		icon: e?.codeIcon ?? Ya,
		label: e?.codeLabel ?? "Inline code",
		keymap: co(rt.key, "ToggleInlineCode"),
		active: (e) => a(e).inlineCode,
		onRun: (e) => {
			e.get(L).call(Qe.key);
		}
	});
	let o = t && Wa(t).get();
	if (o?.includes(Ka.Latex) && i.addItem("latex", {
		icon: e?.latexIcon ?? $a,
		label: e?.latexLabel ?? "Inline math",
		active: (e) => {
			let t = e.get(L), n = e.get(te).nodes[xo];
			return t.call(lt.key, n);
		},
		onRun: (e) => {
			e.get(L).call(So);
		}
	}), i.addItem("link", {
		icon: e?.linkIcon ?? Za,
		label: e?.linkLabel ?? "Link",
		active: (e) => ie(e.get(P).state, ct.type(e)),
		onRun: (e) => {
			e.get(L).call(l.key);
		}
	}), t && o?.includes(Ka.AI)) {
		let n = t.get(mo.key);
		n.provider && i.addItem("ai", {
			icon: e?.aiIcon ?? n.aiIcon ?? qa,
			label: e?.aiLabel ?? "Ask AI",
			active: () => !1,
			onRun: (e) => {
				let t = e.get(bo.key), { from: n, to: r } = e.get(P).state.selection;
				t.show(n, r);
			}
		});
	}
	(n = e?.buildToolbar) == null || n.call(e, r);
	let s = r.build();
	if (t) for (let e of s) for (let n of e.items) {
		if (!n.keymap) continue;
		let e = fo(t, n.keymap);
		e && (n.shortcut ??= e.display, n.ariaKeyshortcuts ??= e.aria);
	}
	return s;
}
var wo = wt({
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
			return e.selection.value, t.get(ke).status === Me.Created && n(t);
		}
		let a = vt(() => Co(n, t));
		function o(e) {
			if (e.label) return e.shortcut ? `${e.label} (${e.shortcut})` : e.label;
		}
		return () => /* @__PURE__ */ W(mt, null, a.value.map((e) => e.items.map((e) => /* @__PURE__ */ W("button", {
			type: "button",
			class: xt("toolbar-item", t && i(e.active) && "active"),
			"data-toolbar-item": e.key,
			title: o(e),
			"aria-label": e.label,
			"aria-keyshortcuts": e.ariaKeyshortcuts,
			onPointerdown: r(e.onRun)
		}, /* @__PURE__ */ W(Ze, { icon: e.icon })))).reduce((e, t, n) => (n === 0 ? e.push(...t) : e.push(/* @__PURE__ */ W("div", { class: "divider" }), ...t), e), []));
	}
}), To = (e) => {
	throw TypeError(e);
}, Eo = (e, t, n) => t.has(e) || To("Cannot " + n), Q = (e, t, n) => (Eo(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Do = (e, t, n) => t.has(e) ? To("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Oo = (e, t, n, r) => (Eo(e, t, "write to private field"), t.set(e, n), n), ko, Ao, jo, Mo, No, Po = Xe("CREPE_TOOLBAR"), Fo = class {
	constructor(e, t, n) {
		Do(this, ko), Do(this, Ao), Do(this, jo, null), Do(this, Mo), Do(this, No, U(!1)), this.update = (e, t) => {
			Q(this, ko).update(e, t), Q(this, Mo).value = e.state.selection;
		}, this.destroy = () => {
			var e;
			Q(this, ko).destroy(), (e = Q(this, jo)) == null || e.unmount(), Q(this, Ao).remove();
		}, this.hide = () => {
			Q(this, ko).hide();
		};
		let r = document.createElement("div");
		r.className = "milkdown-toolbar", Oo(this, Mo, Tt(t.state.selection)), Oo(this, Ao, r);
		let i = () => {
			if (Q(this, jo)) return;
			let t = Ct(wo, {
				ctx: e,
				hide: this.hide,
				config: n,
				selection: Q(this, Mo),
				show: Q(this, No)
			});
			t.mount(r), Oo(this, jo, t);
		};
		Oo(this, ko, new Ye({
			content: Q(this, Ao),
			debounce: 20,
			offset: 10,
			shouldShow(e) {
				let { doc: t, selection: n } = e.state, { empty: a, from: o, to: s } = n, c = !t.textBetween(o, s).length && n instanceof B, l = !(n instanceof B), u = e.dom.getRootNode().activeElement, d = r.contains(u), f = !e.hasFocus() && !d, p = !e.editable;
				return f || l || a || c || p ? !1 : (i(), !0);
			}
		})), Q(this, ko).onShow = () => {
			Q(this, No).value = !0;
		}, Q(this, ko).onHide = () => {
			Q(this, No).value = !1;
		}, this.update(t);
	}
};
ko = /* @__PURE__ */ new WeakMap(), Ao = /* @__PURE__ */ new WeakMap(), jo = /* @__PURE__ */ new WeakMap(), Mo = /* @__PURE__ */ new WeakMap(), No = /* @__PURE__ */ new WeakMap();
var Io = (e, t) => {
	e.config(Ga(Ka.Toolbar)).config((e) => {
		e.set(Po.key, { view: (n) => new Fo(e, n, t) });
	}).use(Po);
}, Lo = "", Ro = (e) => {
	Lo = e;
}, zo = (e) => new URL(e, Lo || document.baseURI).href;
function Bo(e, t = "") {
	let n = document.querySelector(`link[data-nowo-milkdown="${e}"]`);
	if (n) return n;
	let r = document.createElement("link");
	return r.rel = "stylesheet", r.href = new URL(e, Lo || document.baseURI).href, r.dataset.nowoMilkdown = e, t && (r.nonce = t), document.head.append(r), r;
}
var Vo = "katex/katex.min.css", Ho = { load: () => import("./chunks/katex-DYrbUC6w.js").then((e) => Jo(e.default ?? e)) }, Uo = /\\(?:def|gdef|edef|xdef|let|futurelet|newcommand|renewcommand|providecommand|global|long|csname|newenvironment|renewenvironment|DeclareMathOperator)(?![a-zA-Z])/, Wo = /\\(?:left|begin|bgroup|begingroup)(?![a-zA-Z])|\\(?:right|end|egroup|endgroup)(?![a-zA-Z])|\\[\s\S]|[{}^_]/g;
function Go(e) {
	if (e.length > 5e3 || Uo.test(e)) return !1;
	let t = 0, n = 0;
	for (let [r] of e.matchAll(Wo)) if (r === "^" || r === "_") {
		if (++n > 200) return !1;
	} else if (r === "{" || /^\\(?:left|begin|bgroup|begingroup)$/.test(r)) {
		if (++t > 50) return !1;
	} else (r === "}" || /^\\(?:right|end|egroup|endgroup)$/.test(r)) && (t = Math.max(0, t - 1));
	return !0;
}
function Ko(e = {}) {
	return {
		...e,
		trust: !1,
		macros: {},
		maxExpand: 500
	};
}
var qo = /* @__PURE__ */ new WeakSet();
function Jo(e) {
	if (qo.has(e)) return e;
	qo.add(e);
	let t = e.render.bind(e);
	e.render = (e, n, r) => {
		try {
			if (!Go(e)) throw RangeError("formula too large");
			t(e, n, Ko(r));
		} catch {
			n.textContent = e, n.setAttribute("data-math-error", "true");
		}
	};
	let n = e.renderToString?.bind(e);
	return n && (e.renderToString = (e, t) => {
		try {
			if (!Go(e)) throw RangeError("formula too large");
			return n(e, Ko(t));
		} catch {
			let t = document.createElement("span");
			return t.setAttribute("data-math-error", "true"), t.textContent = e, t.outerHTML;
		}
	}), e;
}
var Yo = {
	throwOnError: !1,
	trust: !1,
	strict: "ignore",
	maxExpand: 500,
	maxSize: 50,
	output: "htmlAndMathml"
};
async function Xo(e, t = {}) {
	let n = [...e.querySelectorAll("pre > code.language-mermaid")], r = [...e.querySelectorAll("[data-math]:not([data-math-rendered])")], i = n.map(async (e) => {
		let n = e.parentElement;
		try {
			let r = await Dt(e.textContent ?? "", t.nonce ?? "", t.dark === !0, t.diagramLabel ?? "Diagram", t.allowRemoteImages === !0), i = document.createElement("figure");
			i.className = "nowo-md-mermaid", i.append(r), n.replaceWith(i);
		} catch {
			n.classList.add("nowo-md-mermaid--error");
		}
	});
	r.length && (Bo(Vo, t.nonce ?? ""), i.push(Ho.load().then((e) => {
		for (let t of r) {
			let n = t.textContent ?? "";
			try {
				if (!Go(n)) throw RangeError("formula too large");
				e.render(n, t, {
					...Yo,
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
var Zo = {
	code: () => import("./chunks/code-eAR84EsU.js").then((e) => e.t),
	math: () => import("./chunks/latex-A6tZXb0A.js"),
	katex: () => import("./chunks/katex-DYrbUC6w.js"),
	topBar: () => import("./chunks/top-bar-BQdDAU-t.js"),
	colors: () => import("./chunks/colors-CRVVJbFc.js").then((e) => e.t)
}, Qo = "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 16l5-12 5 12\"/><path d=\"M9 11h6\"/><path d=\"M4 20h16\"/></svg>", $o = "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 5h16v11H9l-5 4z\"/></svg>";
async function es(e, t, n) {
	let r = new Set(t.features), [i, a, o] = await Promise.all([
		r.has("code_mirror") ? Zo.code() : null,
		r.has("math") ? Zo.math() : null,
		r.has("top_bar") ? Zo.topBar() : null
	]);
	if (r.has("cursor") && e.addFeature(Zr), r.has("placeholder") && e.addFeature(gi, {
		text: t.placeholder || G(n, "editor.placeholder"),
		mode: "doc"
	}), r.has("link_tooltip") && e.addFeature(ai), r.has("toolbar")) {
		let i = r.has("comments") && t.comments?.canCreate === !0;
		e.addFeature(Io, r.has("colors") || i || r.has("link_picker") ? { buildToolbar: (e) => {
			if (r.has("link_picker")) for (let t of e.build()) for (let e of t.items) {
				if (e.key !== "link" || !e.onRun) continue;
				let t = e.onRun;
				e.onRun = (e) => {
					n.openLinkPicker ? n.openLinkPicker(e.get(P)) : t(e);
				};
			}
			r.has("colors") && e.addGroup("nowo-color", G(n, "menu.color")).addItem("color", {
				icon: Qo,
				label: G(n, "menu.color"),
				active: () => !1,
				onRun: (e) => {
					let t = e.get(P);
					Zo.colors().then((e) => e.openColorMenu(t, n));
				}
			}), i && e.addGroup("nowo-comment", G(n, "comments.action")).addItem("comment", {
				icon: $o,
				label: G(n, "comments.action"),
				active: () => !1,
				onRun: () => n.comment?.()
			});
		} } : void 0);
	}
	if (r.has("table") && e.addFeature(ya), o && (n.topBar = o.addTopBar(e, n)), i && i.addCodeMirror(e, n, r.has("mermaid")), a) {
		let t = await Zo.katex();
		Jo(t.default ?? t), Bo(Vo, n.nonce), e.addFeature(a.latex, { katexOptions: {
			trust: !1,
			strict: "ignore",
			maxExpand: 500,
			maxSize: 50,
			macros: {}
		} });
	}
}
// src/Resources/assets/src/user-names.ts
var ts = 50;
function ns(e, t = (...e) => fetch(...e)) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = !1;
	async function a() {
		i = !1;
		let n = r;
		r = /* @__PURE__ */ new Map();
		let a = [...n.keys()];
		for (let r = 0; r < a.length; r += ts) {
			let i = a.slice(r, r + ts), o = [];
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
var rs = [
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
], is = [
	"toolbar",
	"link_tooltip",
	"table",
	"code_mirror",
	"placeholder",
	"cursor",
	"slash_menu"
], as = (e, t = "") => typeof e == "string" ? e : t, $ = (e) => typeof e == "string" && e !== "" ? e : null, os = (e) => Array.isArray(e) ? e.filter((e) => typeof e == "string") : [], ss = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function cs(e) {
	let t = Array.isArray(e) ? e.filter((e) => rs.includes(e)) : is, n = new Set(t);
	return n.has("code_mirror") || (n.delete("math"), n.delete("mermaid")), n.has("version_view") && n.delete("comments"), n.has("block_actions") || n.delete("block_drag"), n.has("context_menu") || n.delete("insert_menu"), rs.filter((e) => n.has(e));
}
function ls(e) {
	let t = ss(e), n = $(t.url), r = $(t.hubUrl), i = $(t.topic);
	if (!n || !r || !i) return null;
	let a = ss(t.user), o = {
		url: n,
		hubUrl: r,
		topic: i,
		user: {
			name: as(a.name, "Anonymous"),
			color: /^#[0-9a-f]{6}$/i.test(as(a.color)) ? as(a.color) : "#1f6f54"
		}
	};
	return typeof t.updateDelay == "number" && (o.updateDelay = t.updateDelay), typeof t.awarenessDelay == "number" && (o.awarenessDelay = t.awarenessDelay), typeof t.maxUpdateBytes == "number" && (o.maxUpdateBytes = t.maxUpdateBytes), typeof t.connectTimeout == "number" && (o.connectTimeout = t.connectTimeout), o;
}
function us(e) {
	let t = [
		"allow-scripts",
		"allow-same-origin",
		"allow-popups",
		"allow-popups-to-escape-sandbox",
		"allow-downloads"
	], n = [...new Set(String(typeof e == "string" ? e : "").toLowerCase().split(" "))].filter((e) => t.includes(e));
	return n.includes("allow-scripts") && (n = n.filter((e) => e !== "allow-same-origin" && e !== "allow-popups-to-escape-sandbox")), n.join(" ");
}
function ds(e) {
	let t = ["file", "icon"];
	return Array.isArray(e) ? t.filter((t) => e.includes(t)) : t;
}
function fs(e) {
	let t = ss(e), n = $(t.url);
	if (!n) return null;
	let r = {
		url: n,
		csrfToken: $(t.csrfToken),
		maxSize: typeof t.maxSize == "number" && t.maxSize > 0 ? t.maxSize : 0,
		accept: os(t.accept)
	};
	return Array.isArray(t.acceptImages) && (r.acceptImages = os(t.acceptImages)), Array.isArray(t.acceptFiles) && (r.acceptFiles = os(t.acceptFiles)), r;
}
function ps(e) {
	if (e.startsWith("//") || e.startsWith("\\")) return !1;
	try {
		let t = new URL(e, window.location.href);
		return t.origin === window.location.origin && (t.protocol === "http:" || t.protocol === "https:");
	} catch {
		return !1;
	}
}
function ms(e, t) {
	if (!t) return null;
	let n = ss(e), r = $(n.url), i = r !== null && ps(r) ? r : null, a = i !== null && (n.panel === "margin" || n.panel === "sidebar" || n.panel === "container") ? n.panel : "none", o = $(n.topic), s = a === "container" ? $(n.container) : null;
	return {
		url: i,
		csrfToken: $(n.csrfToken),
		canCreate: n.canCreate !== !1,
		panel: a,
		container: s !== null && s.length <= 200 ? s : null,
		topic: i === null ? null : o
	};
}
function hs(e) {
	let t = $(e);
	return t !== null && t.includes("{id}") && t.length <= 2048 && ps(t.replace("{id}", "x")) ? t : null;
}
function gs(e) {
	let t;
	try {
		t = ss(JSON.parse(e ?? "{}"));
	} catch {
		t = {};
	}
	let n = {};
	for (let [e, r] of Object.entries(ss(t.suggestions))) (e === "@" || e === "[[" || e === ":") && typeof r == "string" && r !== "" && (n[e] = r);
	let r = as(t.theme, "auto"), i = cs(t.features), a = i.includes("version_view"), o = ss(t.version), s = {};
	for (let [e, n] of Object.entries(ss(t.messages))) typeof n == "string" && (s[e] = n);
	return {
		features: i,
		theme: [
			"light",
			"dark",
			"auto"
		].includes(r) ? r : "auto",
		placeholder: as(t.placeholder),
		label: as(t.label),
		minHeight: /^\d+(\.\d+)?(px|rem|em|vh)$/.test(as(t.minHeight)) ? as(t.minHeight) : "12rem",
		readonly: t.readonly === !0 || a,
		suggestions: n,
		linkTitleUrl: $(t.linkTitleUrl),
		iconSpriteUrl: $(t.iconSpriteUrl),
		icons: Array.isArray(t.icons) ? t.icons.filter((e) => typeof e == "string" && Ot(e)) : [],
		iconCatalog: t.iconCatalog === !0,
		toolbarIcons: t.toolbarIcons !== !1,
		menuIcons: t.menuIcons !== !1,
		upload: a ? null : fs(t.upload),
		actionBarInsert: ds(t.actionBarInsert),
		hostSchemes: {},
		previewSandbox: "",
		maxPreviews: 500,
		previewWrittenUrls: !1,
		previewTypes: [],
		collaboration: a ? null : ls(t.collaboration),
		colors: Array.isArray(t.colors) ? t.colors.filter((e) => typeof e == "string") : [],
		mentionDisplay: t.mentionDisplay === "name" ? "name" : "handle",
		userTitleUrl: $(t.userTitleUrl),
		comments: ms(t.comments, i.includes("comments")),
		version: a ? {
			label: as(o.label).slice(0, 200),
			restore: o.restore !== !1,
			copy: o.copy !== !1
		} : null,
		linkSections: i.includes("link_picker") ? hs(t.linkSections) : null,
		linkSchemes: Ut(t.linkSchemes),
		nonce: as(t.nonce) || _s(),
		messages: s
	};
}
function _s(e = document) {
	let t = [...e.querySelectorAll("script[nonce]:not([data-nowo-milkdown-config])")], n = t.find((e) => e.src.includes("milkdown-editor")) ?? t[0];
	return n && (n.nonce || n.getAttribute("nonce")) || "";
}
function vs(e = document) {
	let t = _s(e);
	for (let n of e.querySelectorAll("script[type=\"application/json\"][data-nowo-milkdown-config]")) if ((n.nonce || n.getAttribute("nonce") || "") === t) try {
		let e = JSON.parse(n.textContent ?? ""), t = e.maxPreviews;
		return {
			hostSchemes: Vt(e.hostSchemes),
			hostUrlPatterns: Array.isArray(e.hostUrlPatterns) ? e.hostUrlPatterns : [],
			hostUrlHosts: Array.isArray(e.hostUrlHosts) ? e.hostUrlHosts : [],
			previewSandbox: us(e.previewSandbox),
			maxPreviews: typeof t == "number" && Number.isInteger(t) && t > 0 ? t : 500,
			previewWrittenUrls: e.previewWrittenUrls === !0,
			previewTypes: zt(e.previewTypes)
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
// src/Resources/assets/src/embed/providers.ts
var ys = "embed", bs = [
	"16/9",
	"4/3",
	"3/2",
	"1/1",
	"21/9",
	"9/16",
	"3/4"
], xs = "allow-scripts allow-same-origin allow-presentation", Ss = /^[a-z][a-z0-9-]{0,40}$/, Cs = /^https:\/\/[a-z0-9](?:[a-z0-9.-]{0,251}[a-z0-9])?(?::[1-9]\d{0,4})?\/[^\s"'<>\\^`{}|]*$/i, ws = /^[\x20-\x7e]{1,300}$/, Ts = "dDwW./-_~+?*()[]{}|^$\\=&%:";
function Es(e) {
	let t = !1, n = 0, r = !1, i = !1, a = 0, o = [], s = (e) => {
		e && o.length > 0 && (o[o.length - 1] = !0);
	};
	for (let c = 0; c < e.length; c++) {
		let l = e[c];
		if (t) t = l !== "]";
		else if (l === "[") t = !0;
		else if (l === "(") o.push(!1), (e[c + 1] !== "?" || e.startsWith("(?<id>", c)) && n++, e[c + 1] === "?" && c++;
		else if (l === ")") {
			let t = o.pop() ?? !1, n = e[c + 1] ?? "", r = n === "*" || n === "+" || n === "{";
			i ||= t && r, s(t || r || n === "?");
		} else l === "|" ? (r ||= o.length === 0, s(!0)) : (l === "*" || l === "+" || l === "?" || l === "{") && ((l === "*" || l === "+" || /^\{\d+,\}/.test(e.slice(c))) && a++, s(!0));
	}
	return {
		groups: n,
		alternation: r,
		nested: i,
		unbounded: a
	};
}
function Ds(e, t) {
	if (typeof e != "string" || !ws.test(e) || e.includes("#")) return null;
	for (let [, t] of e.matchAll(/\\([\s\S]?)/g)) if (!t || !Ts.includes(t)) return null;
	let n = e.replace(/\\[\s\S]/g, "");
	if (/\((?!\?:|\?<id>)\?/.test(n) || /\(\*|\[:|\[\]|\[\^\]|\{,/.test(n)) return null;
	let { groups: r, alternation: i, nested: a, unbounded: o } = Es(n);
	if (a || o > 2 || t === "match" && (!e.startsWith("^https://") || r !== 1 || i) || t === "id" && r !== 0) return null;
	try {
		return new RegExp(t === "id" ? `^(?:${e})$` : e);
	} catch {
		return null;
	}
}
function Os(e) {
	if (typeof e != "string" || e.length > 500 || !e.startsWith("https://")) return !1;
	let t = e.indexOf("/", 8), n = e.indexOf("{id}"), r = e.indexOf("#");
	return t !== -1 && n > t && (r === -1 || !e.includes("{id}", r)) && Cs.test(e.split("{id}").join("id"));
}
function ks(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return null;
	let t = e, n = t.name, r = t.template, i = t.aspect ?? "16/9", a = t.title ?? n;
	if (typeof n != "string" || !Ss.test(n)) return null;
	let o = Ds(t.match, "match"), s = Ds(t.id, "id");
	return !o || !s || !Os(r) || !bs.includes(i) || typeof a != "string" || a === "" || a.length > 120 || [...a].some((e) => e.charCodeAt(0) < 32 || e.charCodeAt(0) === 127) ? null : {
		name: n,
		match: o,
		id: s,
		template: r,
		aspect: i,
		title: a
	};
}
function As(e) {
	let t = Array.isArray(e) ? e : e && typeof e == "object" ? e.providers : null, n = [];
	for (let e of Array.isArray(t) ? t : []) {
		let t = ks(e);
		t && n.length < 20 && !n.some((e) => e.name === t.name) && n.push(t);
	}
	return n;
}
var js = (e, t) => t !== "" && t.length <= 128 && !/^\.+$/.test(t) && e.id.test(t);
function Ms(e, t) {
	if (!js(e, t)) return null;
	try {
		return e.template.split("{id}").join(encodeURIComponent(t));
	} catch {
		return null;
	}
}
function Ns(e) {
	try {
		return new URL(e).origin === globalThis.location?.origin;
	} catch {
		return !0;
	}
}
var Ps = (e, t) => e.find((e) => e.name === t);
function Fs(e, t) {
	if (t.length > 2048) return null;
	for (let n of e) {
		let e = n.match.exec(t), r = e ? e.groups?.id ?? e[1] ?? "" : "";
		if (e && js(n, r)) return {
			provider: n.name,
			id: r
		};
	}
	return null;
}
function Is(e, t, n = "") {
	if (n !== "" || !t || typeof t != "object") return null;
	let r = Object.entries(t).map(([e]) => e).sort(), { provider: i, id: a } = t;
	if (r.join(",") !== "id,provider" || typeof i != "string" || typeof a != "string") return null;
	let o = Ps(e, i);
	return o && Ms(o, a) !== null ? {
		provider: i,
		id: a
	} : null;
}
var Ls = (e) => /^[A-Za-z0-9_.~-]+$/.test(e) ? e : `"${e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/\n/g, "&#10;").replace(/\r/g, "&#13;")}"`, Rs = (e) => `::${ys}{provider=${Ls(e.provider)} id=${Ls(e.id)}}`;
function zs(e, t) {
	let n = Object.entries(t ?? {}).filter(([, e]) => e != null).map(([e, t]) => `${e}=${Ls(String(t))}`).join(" ");
	return `::${ys}${e ? `[${e}]` : ""}${n ? `{${n}}` : ""}`;
}
var Bs = (e) => e.aspect.replace("/", "-");
function Vs(e, t) {
	for (let n of e.querySelectorAll(":scope > script[type=\"application/json\"][data-nowo-milkdown-embeds]")) if ((n.nonce || n.getAttribute("nonce") || "") === t) try {
		return As(JSON.parse(String(n.textContent)));
	} catch {}
	return [];
}
// src/Resources/assets/src/ui/embed-dialog.ts
var Hs = 0;
function Us(e, t) {
	let n = `nowo-milkdown-embed-dialog-${++Hs}`, r = document.createElement("dialog");
	r.className = "nowo-milkdown-embed-dialog", r.setAttribute("aria-labelledby", `${n}-title`);
	let i = document.createElement("form");
	i.method = "dialog", i.className = "nowo-milkdown-embed-dialog__form";
	let a = document.createElement("h1");
	a.id = `${n}-title`, a.className = "nowo-milkdown-embed-dialog__title", a.textContent = t;
	let o = document.createElement("div");
	o.className = "nowo-milkdown-embed-dialog__body";
	let s = document.createElement("div");
	return s.className = "nowo-milkdown-embed-dialog__actions", i.append(a, o, s), r.append(i), e.append(r), {
		dialog: r,
		form: i,
		body: o,
		actions: s
	};
}
function Ws(e, t, n) {
	let r = document.createElement("button");
	return r.type = "submit", r.value = t, r.className = `nowo-milkdown-embed-dialog__button${n ? " nowo-milkdown-embed-dialog__button--primary" : ""}`, r.textContent = e, r;
}
function Gs(e, t) {
	let { dialog: n, form: r } = e;
	return new Promise((e) => {
		let i = (t) => {
			n.close?.(), n.remove(), e(t);
		};
		r.addEventListener("submit", (e) => {
			e.preventDefault();
			let n = e.submitter?.value ?? "";
			t(n) && i(n);
		}), n.addEventListener("close", () => i("")), n.querySelector("button[data-close]")?.addEventListener("click", (e) => {
			e.preventDefault(), i(e.currentTarget.value);
		}), n.addEventListener("keydown", (e) => {
			e.key === "Escape" && (e.preventDefault(), i(""));
		}), typeof n.showModal == "function" ? n.showModal() : n.setAttribute("open", ""), n.querySelector("[autofocus]").focus();
	});
}
async function Ks(e, t, n) {
	let r = Us(e, G(t, "embed.choose")), i = document.createElement("p");
	i.textContent = G(t, "embed.choose_text", { title: n.title }), r.body.append(i);
	let a = Ws(G(t, "embed.embed"), "embed", !0);
	return a.autofocus = !0, r.actions.append(a, Ws(G(t, "embed.keep_link"), "link", !1)), await Gs(r, () => !0) === "embed";
}
async function qs(e, t) {
	let n = Us(e, G(t, "embed.prompt")), r = n.dialog.getAttribute("aria-labelledby").replace(/-title$/, ""), i = document.createElement("label");
	i.className = "nowo-milkdown-embed-dialog__field", i.htmlFor = `${r}-url`, i.textContent = G(t, "embed.url");
	let a = document.createElement("input");
	a.type = "url", a.id = `${r}-url`, a.name = "url", a.required = !0, a.autocomplete = "off", a.spellcheck = !1, a.autofocus = !0, a.setAttribute("inputmode", "url");
	let o = document.createElement("p");
	o.id = `${r}-error`, o.className = "nowo-milkdown-embed-dialog__error", a.setAttribute("aria-describedby", o.id), n.body.append(i, a, o);
	let s = Ws(G(t, "embed.cancel"), "cancel", !1);
	s.type = "button", s.dataset.close = "", n.actions.append(Ws(G(t, "embed.insert"), "embed", !0), s);
	let c = null;
	return a.addEventListener("input", () => {
		o.textContent = "", a.removeAttribute("aria-invalid");
	}), await Gs(n, (e) => e !== "embed" || (c = Fs(t.embeds, a.value.trim()), c) ? !0 : (o.textContent = G(t, "embed.invalid", { providers: t.embeds.map((e) => e.title).join(", ") }), a.setAttribute("aria-invalid", "true"), a.focus(), !1)) === "embed" ? c : null;
}
// src/Resources/assets/src/embed/commands.ts
var Js = (e) => e.dom.closest(".nowo-milkdown") ?? document.body;
function Ys(e, t) {
	let n = e.state.schema.nodes.embed;
	if (!n) return !1;
	Wt(e);
	let { $from: r } = e.state.selection;
	return e.dispatch(e.state.tr.replaceWith(r.before(), r.after(), n.create(t)).scrollIntoView()), !0;
}
async function Xs(e, t) {
	await new Promise((e) => setTimeout(e));
	let n = await qs(Js(e), t);
	return !n || e.isDestroyed ? !1 : (Ys(e, n), e.focus(), !0);
}
function Zs(e, t, n, r, i) {
	let { doc: a, schema: o } = e.state, s = o.nodes.embed;
	if (!s || n > a.content.size || a.textBetween(t, n) !== r) return !1;
	let c = a.resolve(t), l = c.parent, u = c.node(-1), d = c.index(-1), f = e.state.tr;
	if (l.type.name === "paragraph" && l.textContent === r && u.canReplaceWith(d, d + 1, s)) f.replaceWith(c.before(), c.after(), s.create(i));
	else if (u.canReplaceWith(d + 1, d + 1, s)) {
		f.delete(t, n);
		let e = f.doc.resolve(t);
		f.insert(e.after(e.depth), s.create(i));
	} else return !1;
	return e.dispatch(f.scrollIntoView()), !0;
}
function Qs(e) {
	return (t, n) => {
		if (!t.editable || e.embeds.length === 0) return !1;
		let r = (n.clipboardData?.getData("text/plain") ?? "").trim();
		if (r === "" || r.length > 2048 || /\s/.test(r)) return !1;
		let i = Fs(e.embeds, r), a = t.state.schema.marks.link;
		if (!i || !a || !t.state.selection.$from.parent.isTextblock) return !1;
		n.preventDefault();
		let o = t.state.selection.from;
		t.dispatch(t.state.tr.replaceSelectionWith(t.state.schema.text(r, [a.create({ href: r })]), !1).scrollIntoView());
		let s = Ps(e.embeds, i.provider);
		return Ks(Js(t), e, s).then((e) => {
			t.isDestroyed || (e && Zs(t, o, o + r.length, r, i), t.focus());
		}), !0;
	};
}
// src/Resources/assets/src/icons/open.ts
var $s = {
	picker: () => import("./chunks/icon-picker-D_B4h1uE.js"),
	catalog: () => import("./chunks/catalog-DpB_Czb9.js")
};
async function ec(e) {
	return e.catalogUrl ? (await $s.catalog()).catalog() : [];
}
function tc(e, t) {
	let n = e.state.schema.nodes.tablerIcon;
	if (!n) return;
	let { $from: r } = e.state.selection;
	r.parent.inlineContent && !r.parent.type.spec.code && r.parent.type.contentMatch.matchType(n) || Wt(e), e.dispatch(e.state.tr.replaceSelectionWith(n.create({ name: t }), !1).insertText(" ").scrollIntoView());
}
async function nc(e, t, n = "") {
	let { open: r } = await $s.picker();
	if (e.isDestroyed) return;
	let i = e.dom.closest(".nowo-milkdown") ?? document.body, a = e.state.selection.from, o = e.coordsAtPos(a);
	r({
		host: i,
		runtime: t,
		x: o.left,
		y: o.bottom + 4,
		query: n,
		entries: () => ec(t),
		onPick: (t) => {
			e.focus(), a <= e.state.doc.content.size && e.state.selection.from !== a && e.dispatch(e.state.tr.setSelection(B.near(e.state.doc.resolve(a)))), t && tc(e, t);
		},
		onClose: (t) => {
			t && e.focus();
		}
	});
}
// src/Resources/assets/src/plugins/editable.ts
var rc = /* @__PURE__ */ new WeakMap();
function ic(e, t) {
	let n = rc.get(e);
	return n || (n = /* @__PURE__ */ new Set(), rc.set(e, n)), n.add(t), () => n.delete(t);
}
var ac = H(() => new I({
	key: new F("nowo-editable-watch"),
	view: (e) => {
		let t = e.editable;
		return { update: (e) => {
			if (e.editable !== t) {
				t = e.editable;
				for (let t of [...rc.get(e) ?? []]) t();
			}
		} };
	}
}));
// src/Resources/assets/src/nodes/embed.ts
function oc(e) {
	try {
		return e.get(K.key).embeds;
	} catch {
		return [];
	}
}
function sc(e, t, n, r) {
	let i = oc(e);
	if (i.length === 0) return !1;
	let a = Is(i, r, n);
	return a ? (t.addNode(t.schema.nodes.embed, a), !0) : (t.openNode(t.schema.nodes.paragraph), t.addText(zs(n, r)), t.closeNode(), !0);
}
var cc = Ie("embed", (e) => ({
	group: "block",
	atom: !0,
	selectable: !0,
	draggable: !0,
	attrs: {
		provider: { default: "" },
		id: { default: "" }
	},
	parseDOM: [{
		tag: "div[data-embed-provider]",
		getAttrs: (t) => {
			let n = t;
			return Is(oc(e), {
				provider: String(n.dataset.embedProvider),
				id: n.dataset.embedId ?? ""
			}) ?? !1;
		}
	}],
	toDOM: (e) => ["div", {
		"data-embed-provider": e.attrs.provider,
		"data-embed-id": e.attrs.id
	}],
	parseMarkdown: {
		match: () => !1,
		runner: () => void 0
	},
	toMarkdown: {
		match: (e) => e.type.name === "embed",
		runner: (e, t) => {
			e.addNode("nowoEmbed", void 0, void 0, {
				provider: t.attrs.provider,
				id: t.attrs.id
			});
		}
	}
}));
function lc(e, t, n) {
	let r = Ps(e.embeds, t), i = r ? Ms(r, n) : null, a = document.createElement("div");
	a.className = `nowo-milkdown-embed${r ? ` nowo-milkdown-embed--${Bs(r)}` : ""}`, a.contentEditable = "false", a.dataset.embedProvider = t, a.dataset.embedId = n, a.setAttribute("role", "group");
	let o = r?.title ?? t;
	a.setAttribute("aria-label", G(e, "embed.region", { title: o }));
	let s = document.createElement("div");
	s.className = "nowo-milkdown-embed__box";
	let c = document.createElement("div");
	c.className = "nowo-milkdown-embed__placeholder";
	let l = document.createElement("strong");
	l.textContent = o;
	let u = i !== null && Ns(i), d;
	if (i && u) {
		let e = document.createElement("a");
		e.href = i, e.rel = "noopener noreferrer", e.target = "_blank", e.textContent = i, d = e;
	} else d = document.createElement("span"), d.textContent = i ? G(e, "embed.loading", { title: o }) : `${t} · ${n}`;
	if (c.append(l, d), s.append(c), r && i && !u) {
		let e = document.createElement("iframe");
		e.className = "nowo-milkdown-embed__frame", e.setAttribute("sandbox", xs), e.setAttribute("referrerpolicy", "no-referrer"), e.setAttribute("loading", "lazy"), e.setAttribute("allow", "fullscreen"), e.title = r.title, e.addEventListener("load", () => a.classList.add("nowo-milkdown-embed--loaded"), { once: !0 }), e.src = i, s.append(e);
	}
	return a.append(s), a;
}
var uc = [cc, Ve(cc.node, (e) => (t) => ({
	dom: lc(e.get(K.key), t.attrs.provider, t.attrs.id),
	ignoreMutation: () => !0
}))].flat(), dc = (e) => typeof e.name == "string" && Xt(e.name) ? e.name : "div", fc = (e) => e?.type === "paragraph" && e.data?.directiveLabel === !0, pc = (e) => typeof e.value == "string" ? e.value : (e.children ?? []).map(pc).join(""), mc = Ie("containerDirective", () => ({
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
			return Xt(n) ? {
				name: n,
				label: "",
				attributes: Yt(q(t.dataset.attributes))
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
			let r = [...t.children ?? []], i = fc(r[0]) ? pc(r.shift()) : "";
			r.length === 0 && r.push({
				type: "paragraph",
				children: []
			}), e.openNode(n, {
				name: dc(t),
				label: i,
				attributes: Yt(Jt(t.attributes))
			}).next(r).closeNode();
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === "containerDirective",
		runner: (e, t) => {
			e.openNode("containerDirective", void 0, {
				name: t.attrs.name,
				attributes: q(t.attrs.attributes)
			}), t.attrs.label && e.addNode("paragraph", [{
				type: "text",
				value: t.attrs.label
			}], void 0, { data: { directiveLabel: !0 } }), e.next(t.content).closeNode();
		}
	}
})), hc = Ie("leafDirective", (e) => ({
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
			return Xt(n) ? {
				name: n,
				label: "",
				attributes: Yt(q(t.dataset.attributes))
			} : !1;
		}
	}],
	toDOM: (e) => ["div", {
		"data-leaf-directive": e.attrs.name,
		"data-attributes": e.attrs.attributes
	}],
	parseMarkdown: {
		match: ({ type: e }) => e === "leafDirective",
		runner: (t, n, r) => {
			let i = n;
			i.name === "embed" && sc(e, t, pc(i), i.attributes) || t.addNode(r, {
				name: dc(n),
				label: pc(n),
				attributes: Yt(Jt(n.attributes))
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
				attributes: q(t.attrs.attributes)
			});
		}
	}
})), gc = Fe("textDirective", () => ({
	attrs: {
		name: { default: "mark" },
		attributes: { default: "{}" }
	},
	inclusive: !1,
	parseDOM: [{
		tag: "mark[data-directive]",
		getAttrs: (e) => {
			let t = e, n = t.dataset.directive ?? "";
			return Xt(n) ? {
				name: n,
				attributes: Yt(q(t.dataset.attributes))
			} : !1;
		}
	}],
	toDOM: (e) => {
		let t = q(e.attrs.attributes), n = e.attrs.name === "mark" ? tn(t) : "none", r = e.attrs.name === "mark" ? Qt(t) : null;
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
				name: dc(t),
				attributes: Yt(Jt(t.attributes))
			}), e.next(t.children), e.closeMark(n);
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === "textDirective",
		runner: (e, t) => {
			e.withMark(t, "textDirective", void 0, {
				name: t.attrs.name,
				attributes: q(t.attrs.attributes)
			});
		}
	}
}));
function _c(e, t, n, r, i) {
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
function vc(e, t, n, r) {
	let i = t();
	if (i === void 0 || i >= e.state.doc.content.size) return;
	let a = e.state.doc.nodeAt(i);
	if (!a) return;
	let o = {
		...q(a.attrs.attributes),
		[n]: r ?? ""
	};
	r === null && delete o[n], e.dispatch(e.state.tr.setNodeMarkup(i, void 0, {
		...a.attrs,
		attributes: Yt(o)
	}));
}
function yc(e, t, n, r) {
	let i = en(t), a = document.createElement("button");
	a.type = "button", a.className = "nowo-milkdown-directive__icon", a.setAttribute("aria-haspopup", "dialog"), a.setAttribute("aria-label", i ? G(e, "directive.callout_icon", { name: i.kind === "tabler" ? i.name : i.value }) : G(e, "directive.callout_icon_none")), a.disabled = !n.editable;
	let o;
	if (i?.kind === "emoji") o = document.createElement("span"), o.className = "nowo-milkdown-directive__emoji", o.textContent = i.value;
	else if (i) {
		let t = i.name, n = () => {
			let e = document.createElement("span");
			return e.className = "nowo-milkdown-directive__icon-name", e.setAttribute("aria-hidden", "true"), e.textContent = t, e;
		};
		if (o = Mt(e, t) ?? n(), o instanceof SVGElement && (!e.icons.has(t) || !e.spriteUrl)) {
			let e = o, r = () => e.replaceWith(n());
			$s.catalog().then((e) => {
				e.hasIcon(t) || r();
			}).catch(r);
		}
	} else o = on("mood-plus");
	return o?.setAttribute("aria-hidden", "true"), o && a.append(o), a.addEventListener("click", () => {
		if (!n.editable) return;
		let i = a.getBoundingClientRect(), o = n.dom.closest(".nowo-milkdown") ?? document.body, s = () => {
			let e = r();
			((e === void 0 ? null : n.nodeDOM(e))?.querySelector(".nowo-milkdown-directive__icon") ?? a).focus();
		};
		$s.picker().then(({ open: a }) => a({
			host: o,
			runtime: e,
			x: i.left,
			y: i.bottom + 4,
			current: t.icon ?? null,
			emoji: !0,
			icons: Nt(e),
			allowNone: !0,
			entries: () => ec(e),
			onPick: (e) => {
				vc(n, r, "icon", e), s();
			},
			onClose: (e) => {
				e && s();
			}
		}));
	}), a;
}
function bc(e, t, n, r) {
	let i = document.createElement("div");
	i.className = "nowo-milkdown-directive__header", i.contentEditable = "false";
	let a = q(t.attrs.attributes), o = t.attrs.name;
	if (o === "callout") i.append(yc(e, a, n, r), _c(G(e, "directive.callout_type"), $t, nn(a), (t) => G(e, `directive.callout.${t}`), (e) => vc(n, r, "type", e)));
	else if (o === "details") {
		let t = document.createElement("label");
		t.className = "nowo-milkdown-directive__field";
		let o = document.createElement("span");
		o.textContent = G(e, "directive.summary");
		let s = document.createElement("input");
		s.type = "text", s.value = a.summary ?? "", s.addEventListener("change", () => vc(n, r, "summary", s.value)), t.append(o, s), i.append(t);
	} else o === "align" ? i.append(_c(G(e, "directive.align"), rn, Zt(a), (t) => G(e, `directive.align.${t}`), (e) => vc(n, r, "align", e))) : i.textContent = o;
	return i;
}
function xc(e, t, n, r) {
	let i = q(t.attrs.attributes), a = t.attrs.name;
	if (a === "details") {
		n.classList.add("nowo-md-details");
		let e = document.createElement("div");
		return e.className = "nowo-milkdown-directive__summary", e.contentEditable = "false", e.textContent = i.summary ?? (t.attrs.label || "…"), e;
	}
	if (a !== "callout") return null;
	n.classList.add("nowo-md-callout", `nowo-md-callout--${nn(i)}`);
	let o = en(i), s = null;
	if (o?.kind === "emoji") s = document.createElement("span"), s.className = "nowo-md-callout__icon nowo-md-callout__emoji", s.setAttribute("data-emoji", o.value);
	else if (o) {
		let t = Mt(e, o.name);
		if (t && (t.setAttribute("class", "nowo-md-icon nowo-md-callout__icon"), s = t, !e.icons.has(o.name) || !e.spriteUrl)) {
			let e = () => {
				t.remove(), n.classList.remove("nowo-md-callout--icon"), r.classList.remove("nowo-md-callout__body");
			};
			$s.catalog().then((t) => {
				t.hasIcon(o.name) || e();
			}).catch(e);
		}
	}
	return s ? (s.setAttribute("aria-hidden", "true"), s.setAttribute("contenteditable", "false"), n.classList.add("nowo-md-callout--icon"), r.classList.add("nowo-md-callout__body"), s) : null;
}
var Sc = [
	mc,
	Ve(mc.node, (e) => (t, n, r) => {
		let i = e.get(K.key), a = document.createElement("div"), o = document.createElement("div"), s = t, c = null, l = (e) => {
			let t = q(e.attrs.attributes), s = e.attrs.name, l = s === "align" ? Qt(t) : null, u = s === "align" ? qt(t) : null;
			a.className = `nowo-milkdown-directive nowo-milkdown-directive--${s}${l ? ` nowo-milkdown-color--${l}` : ""}${u ? ` nowo-milkdown-bg--${u}` : ""}`, o.className = "nowo-milkdown-directive__content", a.dataset.directive = s, s === "callout" ? (a.dataset.type = nn(t), a.setAttribute("role", "note"), a.setAttribute("aria-label", G(i, `directive.callout.${nn(t)}`))) : s === "align" && (a.dataset.align = Zt(t));
			let d = n.editable ? bc(i, e, n, r) : xc(i, e, a, o);
			c && c.remove(), c = d, c && a.insertBefore(c, o);
		};
		return a.append(o), l(t), {
			dom: a,
			contentDOM: o,
			update: (e) => e.type.name !== "containerDirective" || e.attrs.name !== t.attrs.name ? !1 : (s = e, l(e), !0),
			stopEvent: (e) => c?.contains(e.target) ?? !1,
			ignoreMutation: (e) => !o.contains(e.target),
			destroy: ic(n, () => l(s))
		};
	}),
	hc,
	Ve(hc.node, (e) => (t) => {
		let n = e.get(K.key);
		if (t.attrs.name === "file") {
			let e = ln(t.attrs.label, q(t.attrs.attributes), {
				hostSchemes: n.hostSchemes,
				previewSandbox: n.previewSandbox,
				previewWrittenUrls: n.previewWrittenUrls,
				previewTypes: n.previewTypes,
				label: (e) => G(n, `file.${e}`),
				allowPreview: (e) => !n.previewFiles.has(e) && n.previewFiles.size >= n.maxPreviews ? !1 : (n.previewFiles.add(e), !0)
			});
			return e.contentEditable = "false", e.dataset.leafDirective = "file", {
				dom: e,
				ignoreMutation: () => !0,
				stopEvent: (e) => e.type === "click" && e.target.closest?.("a") !== null
			};
		}
		let r = document.createElement("div");
		r.className = "nowo-milkdown-leaf", r.contentEditable = "false", r.dataset.leafDirective = t.attrs.name, r.setAttribute("role", "group"), r.setAttribute("aria-label", G(n, "directive.block"));
		let i = q(t.attrs.attributes), a = document.createElement("strong");
		a.textContent = t.attrs.name;
		let o = document.createElement("span");
		return o.textContent = [t.attrs.label, ...Object.entries(i).map(([e, t]) => `${e}=${t}`)].filter(Boolean).join(" · "), r.append(a, o), {
			dom: r,
			ignoreMutation: () => !0
		};
	}),
	gc,
	uc
].flat();
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/factory-attributes.js
function Cc(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m) {
	let h, g;
	return _;
	function _(t) {
		return e.enter(r), e.enter(i), e.consume(t), e.exit(i), v;
	}
	function v(t) {
		return t === 35 ? (h = o, y(t)) : t === 46 ? (h = s, y(t)) : m && Ne(t) ? N(e, v, "whitespace")(t) : !m && Oe(t) ? je(e, v)(t) : t === null || R(t) || pe(t) || xe(t) && t !== 45 && t !== 95 ? k(t) : (e.enter(a), e.enter(c), e.consume(t), S);
	}
	function y(t) {
		let n = h + "Marker";
		return e.enter(a), e.enter(h), e.enter(n), e.consume(t), e.exit(n), b;
	}
	function b(t) {
		if (t === null || t === 34 || t === 35 || t === 39 || t === 46 || t === 60 || t === 61 || t === 62 || t === 96 || t === 125 || Oe(t)) return n(t);
		let r = h + "Value";
		return e.enter(r), e.consume(t), x;
	}
	function x(t) {
		if (t === null || t === 34 || t === 39 || t === 60 || t === 61 || t === 62 || t === 96) return n(t);
		if (t === 35 || t === 46 || t === 125 || Oe(t)) {
			let n = h + "Value";
			return e.exit(n), e.exit(h), e.exit(a), v(t);
		}
		return e.consume(t), x;
	}
	function S(t) {
		return t === null || R(t) || pe(t) || xe(t) && t !== 45 && t !== 46 && t !== 58 && t !== 95 ? (e.exit(c), m && Ne(t) ? N(e, C, "whitespace")(t) : !m && Oe(t) ? je(e, C)(t) : C(t)) : (e.consume(t), S);
	}
	function C(t) {
		return t === 61 ? (e.enter(l), e.consume(t), e.exit(l), w) : (e.exit(a), v(t));
	}
	function w(t) {
		return t === null || t === 60 || t === 61 || t === 62 || t === 96 || t === 125 || m && R(t) ? n(t) : t === 34 || t === 39 ? (e.enter(u), e.enter(f), e.consume(t), e.exit(f), g = t, E) : m && Ne(t) ? N(e, w, "whitespace")(t) : !m && Oe(t) ? je(e, w)(t) : (e.enter(d), e.enter(p), e.consume(t), g = void 0, T);
	}
	function T(t) {
		return t === null || t === 34 || t === 39 || t === 60 || t === 61 || t === 62 || t === 96 ? n(t) : t === 125 || Oe(t) ? (e.exit(p), e.exit(d), e.exit(a), v(t)) : (e.consume(t), T);
	}
	function E(t) {
		return t === g ? (e.enter(f), e.consume(t), e.exit(f), e.exit(u), e.exit(a), ee) : (e.enter(d), D(t));
	}
	function D(t) {
		return t === g ? (e.exit(d), E(t)) : t === null ? n(t) : R(t) ? m ? n(t) : je(e, D)(t) : (e.enter(p), e.consume(t), O);
	}
	function O(t) {
		return t === g || t === null || R(t) ? (e.exit(p), D(t)) : (e.consume(t), O);
	}
	function ee(e) {
		return e === 125 || Oe(e) ? v(e) : k(e);
	}
	function k(a) {
		return a === 125 ? (e.enter(i), e.consume(a), e.exit(i), e.exit(r), t) : n(a);
	}
}
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/factory-label.js
function wc(e, t, n, r, i, a, o) {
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
		return t === null || s > 999 || t === 91 && ++c > 32 ? n(t) : t === 93 && !c-- ? (e.exit("chunkText"), h(t)) : R(t) ? o ? n(t) : (e.consume(t), e.exit("chunkText"), f) : (e.consume(t), t === 92 ? m : p);
	}
	function m(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), s++, p) : p(t);
	}
	function h(n) {
		return e.exit(a), e.enter(i), e.consume(n), e.exit(i), e.exit(r), t;
	}
}
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/factory-name.js
function Tc(e, t, n, r) {
	let i = this;
	return a;
	function a(t) {
		return t === null || R(t) || xe(t) || pe(t) ? n(t) : (e.enter(r), e.consume(t), o);
	}
	function o(a) {
		return a === null || R(a) || pe(a) || xe(a) && a !== 45 && a !== 95 ? (e.exit(r), i.previous === 45 || i.previous === 95 ? n(a) : t(a)) : (e.consume(a), o);
	}
}
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/directive-container.js
var Ec = {
	tokenize: Ac,
	concrete: !0
}, Dc = {
	tokenize: jc,
	partial: !0
}, Oc = {
	tokenize: Mc,
	partial: !0
}, kc = {
	tokenize: Nc,
	partial: !0
};
function Ac(e, t, n) {
	let r = this, i = r.events[r.events.length - 1], a = i && i[1].type === "linePrefix" ? i[2].sliceSerialize(i[1], !0).length : 0, o = 0, s;
	return c;
	function c(t) {
		return e.enter("directiveContainer"), e.enter("directiveContainerFence"), e.enter("directiveContainerSequence"), l(t);
	}
	function l(t) {
		return t === 58 ? (e.consume(t), o++, l) : o < 3 ? n(t) : (e.exit("directiveContainerSequence"), Tc.call(r, e, u, n, "directiveContainerName")(t));
	}
	function u(t) {
		return t === 91 ? e.attempt(Dc, d, d)(t) : d(t);
	}
	function d(t) {
		return t === 123 ? e.attempt(Oc, f, f)(t) : f(t);
	}
	function f(t) {
		return N(e, p, "whitespace")(t);
	}
	function p(i) {
		return e.exit("directiveContainerFence"), i === null ? C(i) : R(i) ? r.interrupt ? t(i) : e.attempt(kc, m, C)(i) : n(i);
	}
	function m(t) {
		return t === null ? C(t) : R(t) ? e.check(kc, y, C)(t) : (e.enter("directiveContainerContent"), h(t));
	}
	function h(t) {
		return e.attempt({
			tokenize: w,
			partial: !0
		}, S, a ? N(e, g, "linePrefix", a + 1) : g)(t);
	}
	function g(t) {
		return t === null ? S(t) : R(t) ? e.check(kc, v, S)(t) : v(t);
	}
	function _(t) {
		if (t === null) {
			let n = e.exit("chunkDocument");
			return r.parser.lazy[n.start.line] = !1, S(t);
		}
		return R(t) ? e.check(kc, b, x)(t) : (e.consume(t), _);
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
		return N(e, a, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
		function a(t) {
			return e.enter("directiveContainerFence"), e.enter("directiveContainerSequence"), s(t);
		}
		function s(t) {
			return t === 58 ? (e.consume(t), i++, s) : i < o ? n(t) : (e.exit("directiveContainerSequence"), N(e, c, "whitespace")(t));
		}
		function c(r) {
			return r === null || R(r) ? (e.exit("directiveContainerFence"), t(r)) : n(r);
		}
	}
}
function jc(e, t, n) {
	return wc(e, t, n, "directiveContainerLabel", "directiveContainerLabelMarker", "directiveContainerLabelString", !0);
}
function Mc(e, t, n) {
	return Cc(e, t, n, "directiveContainerAttributes", "directiveContainerAttributesMarker", "directiveContainerAttribute", "directiveContainerAttributeId", "directiveContainerAttributeClass", "directiveContainerAttributeName", "directiveContainerAttributeInitializerMarker", "directiveContainerAttributeValueLiteral", "directiveContainerAttributeValue", "directiveContainerAttributeValueMarker", "directiveContainerAttributeValueData", !0);
}
function Nc(e, t, n) {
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
var Pc = { tokenize: Lc }, Fc = {
	tokenize: Rc,
	partial: !0
}, Ic = {
	tokenize: zc,
	partial: !0
};
function Lc(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return e.enter("directiveLeaf"), e.enter("directiveLeafSequence"), e.consume(t), a;
	}
	function a(t) {
		return t === 58 ? (e.consume(t), e.exit("directiveLeafSequence"), Tc.call(r, e, o, n, "directiveLeafName")) : n(t);
	}
	function o(t) {
		return t === 91 ? e.attempt(Fc, s, s)(t) : s(t);
	}
	function s(t) {
		return t === 123 ? e.attempt(Ic, c, c)(t) : c(t);
	}
	function c(t) {
		return N(e, l, "whitespace")(t);
	}
	function l(r) {
		return r === null || R(r) ? (e.exit("directiveLeaf"), t(r)) : n(r);
	}
}
function Rc(e, t, n) {
	return wc(e, t, n, "directiveLeafLabel", "directiveLeafLabelMarker", "directiveLeafLabelString", !0);
}
function zc(e, t, n) {
	return Cc(e, t, n, "directiveLeafAttributes", "directiveLeafAttributesMarker", "directiveLeafAttribute", "directiveLeafAttributeId", "directiveLeafAttributeClass", "directiveLeafAttributeName", "directiveLeafAttributeInitializerMarker", "directiveLeafAttributeValueLiteral", "directiveLeafAttributeValue", "directiveLeafAttributeValueMarker", "directiveLeafAttributeValueData", !0);
}
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/directive-text.js
var Bc = {
	tokenize: Wc,
	previous: Uc
}, Vc = {
	tokenize: Gc,
	partial: !0
}, Hc = {
	tokenize: Kc,
	partial: !0
};
function Uc(e) {
	return e !== 58 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function Wc(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return e.enter("directiveText"), e.enter("directiveTextMarker"), e.consume(t), e.exit("directiveTextMarker"), Tc.call(r, e, a, n, "directiveTextName");
	}
	function a(t) {
		return t === 58 ? n(t) : t === 91 ? e.attempt(Vc, o, o)(t) : o(t);
	}
	function o(t) {
		return t === 123 ? e.attempt(Hc, s, s)(t) : s(t);
	}
	function s(n) {
		return e.exit("directiveText"), t(n);
	}
}
function Gc(e, t, n) {
	return wc(e, t, n, "directiveTextLabel", "directiveTextLabelMarker", "directiveTextLabelString");
}
function Kc(e, t, n) {
	return Cc(e, t, n, "directiveTextAttributes", "directiveTextAttributesMarker", "directiveTextAttribute", "directiveTextAttributeId", "directiveTextAttributeClass", "directiveTextAttributeName", "directiveTextAttributeInitializerMarker", "directiveTextAttributeValueLiteral", "directiveTextAttributeValue", "directiveTextAttributeValueMarker", "directiveTextAttributeValueData");
}
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/syntax.js
function qc() {
	return {
		text: { 58: Bc },
		flow: { 58: [Ec, Pc] }
	};
}
// node_modules/.pnpm/character-entities-legacy@3.0.0/node_modules/character-entities-legacy/index.js
var Jc = /* @__PURE__ */ "AElig.AMP.Aacute.Acirc.Agrave.Aring.Atilde.Auml.COPY.Ccedil.ETH.Eacute.Ecirc.Egrave.Euml.GT.Iacute.Icirc.Igrave.Iuml.LT.Ntilde.Oacute.Ocirc.Ograve.Oslash.Otilde.Ouml.QUOT.REG.THORN.Uacute.Ucirc.Ugrave.Uuml.Yacute.aacute.acirc.acute.aelig.agrave.amp.aring.atilde.auml.brvbar.ccedil.cedil.cent.copy.curren.deg.divide.eacute.ecirc.egrave.eth.euml.frac12.frac14.frac34.gt.iacute.icirc.iexcl.igrave.iquest.iuml.laquo.lt.macr.micro.middot.nbsp.not.ntilde.oacute.ocirc.ograve.ordf.ordm.oslash.otilde.ouml.para.plusmn.pound.quot.raquo.reg.sect.shy.sup1.sup2.sup3.szlig.thorn.times.uacute.ucirc.ugrave.uml.uuml.yacute.yen.yuml".split("."), Yc = {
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
function Xc(e) {
	let t = typeof e == "string" ? e.charCodeAt(0) : e;
	return t >= 48 && t <= 57;
}
// node_modules/.pnpm/is-hexadecimal@2.0.1/node_modules/is-hexadecimal/index.js
function Zc(e) {
	let t = typeof e == "string" ? e.charCodeAt(0) : e;
	return t >= 97 && t <= 102 || t >= 65 && t <= 70 || t >= 48 && t <= 57;
}
// node_modules/.pnpm/is-alphabetical@2.0.1/node_modules/is-alphabetical/index.js
function Qc(e) {
	let t = typeof e == "string" ? e.charCodeAt(0) : e;
	return t >= 97 && t <= 122 || t >= 65 && t <= 90;
}
// node_modules/.pnpm/is-alphanumerical@2.0.1/node_modules/is-alphanumerical/index.js
function $c(e) {
	return Qc(e) || Xc(e);
}
// node_modules/.pnpm/parse-entities@4.0.2/node_modules/parse-entities/lib/index.js
var el = [
	"",
	"Named character references must be terminated by a semicolon",
	"Numeric character references must be terminated by a semicolon",
	"Named character references cannot be empty",
	"Numeric character references cannot be empty",
	"Named character references must be known",
	"Numeric character references cannot be disallowed",
	"Numeric character references cannot be outside the permissible Unicode range"
];
function tl(e, t) {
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
		let _ = "", v = "", y = "", b = u === "named" ? $c : u === "decimal" ? Xc : Zc;
		for (l--; ++l <= e.length;) {
			let t = e.charCodeAt(l);
			if (!b(t)) break;
			y += String.fromCharCode(t), u === "named" && Jc.includes(y) && (_ = y, v = we(y));
		}
		let x = e.charCodeAt(l) === 59;
		if (x) {
			l++;
			let e = u === "named" && we(y);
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
						n === 61 ? (h(t, S), v = "") : $c(n) ? v = "" : h(t, S);
					} else h(t, S);
				}
				C = v;
			} else {
				x || h(2, S);
				let e = Number.parseInt(y, u === "hexadecimal" ? 16 : 10);
				if (nl(e)) h(7, S), C = "�";
				else if (e in Yc) h(6, S), C = Yc[e];
				else {
					let t = "";
					rl(e) && h(6, S), e > 65535 && (e -= 65536, t += String.fromCharCode(e >>> 10 | 55296), e = 56320 | e & 1023), C = t + String.fromCharCode(e);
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
		n.warning && (r = m(), r.column += t, r.offset += t, n.warning.call(n.warningContext || void 0, el[e], r, e));
	}
	function g() {
		s &&= (i.push(s), n.text && n.text.call(n.textContext || void 0, s, {
			start: f,
			end: m()
		}), "");
	}
}
function nl(e) {
	return e >= 55296 && e <= 57343 || e > 1114111;
}
function rl(e) {
	return e >= 1 && e <= 8 || e === 11 || e >= 13 && e <= 31 || e >= 127 && e <= 159 || e >= 64976 && e <= 65007 || (e & 65535) == 65535 || (e & 65535) == 65534;
}
// node_modules/.pnpm/stringify-entities@4.0.4/node_modules/stringify-entities/lib/core.js
var il = /["&'<>`]/g, al = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g, ol = /[\x01-\t\v\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g, sl = /[|\\{}()[\]^$+*?.]/g, cl = /* @__PURE__ */ new WeakMap();
function ll(e, t) {
	return e = e.replace(t.subset ? ul(t.subset) : il, r), t.subset || t.escapeOnly ? e : e.replace(al, n).replace(ol, r);
	function n(e, n, r) {
		return t.format((e.charCodeAt(0) - 55296) * 1024 + e.charCodeAt(1) - 56320 + 65536, r.charCodeAt(n + 2), t);
	}
	function r(e, n, r) {
		return t.format(e.charCodeAt(0), r.charCodeAt(n + 1), t);
	}
}
function ul(e) {
	let t = cl.get(e);
	return t || (t = dl(e), cl.set(e, t)), t;
}
function dl(e) {
	let t = [], n = -1;
	for (; ++n < e.length;) t.push(e[n].replace(sl, "\\$&"));
	return RegExp("(?:" + t.join("|") + ")", "g");
}
// node_modules/.pnpm/stringify-entities@4.0.4/node_modules/stringify-entities/lib/util/format-basic.js
function fl(e) {
	return "&#x" + e.toString(16).toUpperCase() + ";";
}
// node_modules/.pnpm/stringify-entities@4.0.4/node_modules/stringify-entities/lib/index.js
function pl(e, t) {
	return ll(e, Object.assign({ format: fl }, t));
}
// node_modules/.pnpm/mdast-util-directive@3.2.1/node_modules/mdast-util-directive/lib/index.js
var ml = {}.hasOwnProperty, hl = {}, gl = {}, _l = /^[^\t\n\r "#'.<=>`}]+$/, vl = /^[^\t\n\r "'<=>`}]+$/;
function yl(e) {
	let t = e || hl;
	return {
		canContainEols: ["textDirective"],
		enter: {
			directiveContainer: xl,
			directiveContainerAttributes: kl,
			directiveContainerLabel: El,
			directiveLeaf: Sl,
			directiveLeafAttributes: kl,
			directiveText: Cl,
			directiveTextAttributes: kl
		},
		exit: {
			directiveContainer: Bl,
			directiveContainerAttributeClass: Al,
			directiveContainerAttributeClassValue: Nl,
			directiveContainerAttributeId: Al,
			directiveContainerAttributeIdValue: Ml,
			directiveContainerAttributeName: Fl,
			directiveContainerAttributeValue: Pl,
			directiveContainerAttributeValueLiteral: jl,
			directiveContainerAttributes: Il,
			directiveContainerLabel: Dl,
			directiveContainerName: Tl,
			directiveContainerSequence: n,
			directiveLeaf: Bl,
			directiveLeafAttributeClass: Al,
			directiveLeafAttributeClassValue: Nl,
			directiveLeafAttributeId: Al,
			directiveLeafAttributeIdValue: Ml,
			directiveLeafAttributeName: Fl,
			directiveLeafAttributeValue: Pl,
			directiveLeafAttributeValueLiteral: jl,
			directiveLeafAttributes: Il,
			directiveLeafLabel: Ol,
			directiveLeafName: Tl,
			directiveLeafSequence: n,
			directiveText: Bl,
			directiveTextAttributeClass: Al,
			directiveTextAttributeClassValue: Nl,
			directiveTextAttributeId: Al,
			directiveTextAttributeIdValue: Ml,
			directiveTextAttributeName: Fl,
			directiveTextAttributeValue: Pl,
			directiveTextAttributeValueLiteral: jl,
			directiveTextAttributes: Il,
			directiveTextLabel: Ol,
			directiveTextMarker: n,
			directiveTextName: Tl
		}
	};
	function n(e) {
		if (!t.verbose) return;
		let n = this.stack[this.stack.length - 1];
		n.type === "containerDirective" || n.type === "leafDirective" || n.type;
		let r = {
			start: zl(e.start),
			end: zl(e.end)
		};
		n.data && n.data.position ? (n.type, n.data.position.closing = r) : n.data = { position: { opening: r } };
	}
}
function bl(t) {
	let n = t || gl;
	if (n.quote !== "\"" && n.quote !== "'" && n.quote !== null && n.quote !== void 0) throw Error("Invalid quote `" + n.quote + "`, expected `'` or `\"`");
	return r.peek = Vl, {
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
			let t = Ul((e.children || [])[0]) ? e.children.slice(1) : e.children;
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
		let c = Wl(e, s ? Gl(s) : 0), l = a.move(c + (e.name || "")), u = i(e, n), d = r.after.charCodeAt(0), f;
		if (e.type === "containerDirective") {
			let t = (e.children || [])[0];
			f = Ul(t) ? t : void 0;
		} else f = e;
		if (f && f.children && f.children.length > 0) {
			let t = n.enter("label"), r = `${e.type}Label`, i = n.enter(r);
			l += a.move("["), l += a.move(n.containerPhrasing(f, {
				...a.current(),
				before: l,
				after: "]"
			})), l += a.move("]"), i(), t();
		} else u || d !== 45 && d !== 58 && d !== 95 && (xe(d) || pe(d)) || (l += a.move("[]"));
		return l += a.move(u || (d === 123 ? "{}" : "")), e.type === "containerDirective" && (s && (l += a.move("\n" + s)), l += a.move("\n" + c)), o(), l;
	}
	function i(e, t) {
		let r = e.attributes || {}, i = [], o, s, c, l;
		for (l in r) if (ml.call(r, l) && r[l] !== void 0 && r[l] !== null) {
			let u = Hl(String(r[l]));
			if (l === "id") c = n.preferShortcut !== !1 && _l.test(u) ? "#" + u : a("id", u, e, t);
			else if (l === "class") {
				let r = u.split(/[\t\n\r ]+/), i = [], c = [];
				for (let e of r) (n.preferShortcut !== !1 && _l.test(e) ? c : i).push(e);
				o = i.length > 0 ? a("class", i.join(" "), e, t) : "", s = c.length > 0 ? "." + c.join(".") : "";
			} else i.push(a(l, u, e, t));
		}
		return o && i.unshift(o), s && i.unshift(s), c && i.unshift(c), i.length > 0 ? "{" + i.join(" ") + "}" : "";
	}
	function a(t, r, i, a) {
		if (n.collapseEmptyAttributes !== !1 && !r) return t;
		if (n.preferUnquoted && vl.test(r)) return t + "=" + r;
		let o = n.quote || a.options.quote || "\"", s = o === "\"" ? "'" : "\"", c = n.quoteSmart && e(r, o) > e(r, s) ? s : o, l = i.type === "textDirective" ? [c] : [
			c,
			"\n",
			"\r"
		];
		return t + "=" + c + pl(r, { subset: l }) + c;
	}
}
function xl(e) {
	wl.call(this, "containerDirective", e);
}
function Sl(e) {
	wl.call(this, "leafDirective", e);
}
function Cl(e) {
	wl.call(this, "textDirective", e);
}
function wl(e, t) {
	this.enter({
		type: e,
		name: "",
		attributes: {},
		children: []
	}, t);
}
function Tl(e) {
	let t = this.stack[this.stack.length - 1];
	t.type === "containerDirective" || t.type === "leafDirective" || t.type, t.name = this.sliceSerialize(e), Ll(t, e);
}
function El(e) {
	this.enter({
		type: "paragraph",
		data: { directiveLabel: !0 },
		children: []
	}, e);
}
function Dl(e) {
	this.exit(e);
	let t = this.stack[this.stack.length - 1];
	t.type, Ll(t, e);
}
function Ol(e) {
	let t = this.stack[this.stack.length - 1];
	t.type === "leafDirective" || t.type, Ll(t, e);
}
function kl() {
	let e = this.stack[this.stack.length - 1];
	e.type === "containerDirective" || e.type === "leafDirective" || e.type, e.data && e.data.position && (this.data.directiveAttributePositions = {}), this.data.directiveAttributes = [], this.buffer();
}
function Al(e) {
	let t = this.data.directiveAttributePositions;
	if (t) {
		let n = this.data.directiveAttributes, r = n[n.length - 1];
		t[r[0]] = {
			start: zl(e.start),
			end: zl(e.end)
		};
	}
}
function jl(e) {
	Rl(this, e);
}
function Ml(e) {
	this.data.directiveAttributes.push(["id", tl(this.sliceSerialize(e), { attribute: !0 })]);
}
function Nl(e) {
	this.data.directiveAttributes.push(["class", tl(this.sliceSerialize(e), { attribute: !0 })]);
}
function Pl(e) {
	let t = this.data.directiveAttributes, n = t[t.length - 1];
	n[1] = tl(this.sliceSerialize(e), { attribute: !0 }), Rl(this, e);
}
function Fl(e) {
	let t = this.data.directiveAttributes, n = this.sliceSerialize(e);
	t.push([n, ""]);
	let r = this.data.directiveAttributePositions;
	r && (r[n] = {
		start: zl(e.start),
		end: zl(e.end)
	});
}
function Il(e) {
	let t = this.data.directiveAttributes, n = {};
	for (let e of t) e[0] === "class" && n.class ? n.class += " " + e[1] : n[e[0]] = e[1];
	let r = this.data.directiveAttributePositions;
	this.data.directiveAttributePositions = void 0, this.data.directiveAttributes = void 0, this.resume();
	let i = this.stack[this.stack.length - 1];
	i.type === "containerDirective" || i.type === "leafDirective" || i.type, i.attributes = n, r && (i.data && i.data.position, i.data.position.attributes = r), Ll(i, e);
}
function Ll(e, t) {
	if (e.data && e.data.position) {
		let { opening: n } = e.data.position;
		n.end = zl(t.end);
	}
}
function Rl(e, t) {
	let n = e.data.directiveAttributePositions;
	if (n) {
		let r = e.data.directiveAttributes, i = n[r[r.length - 1][0]];
		i.end = zl(t.end);
	}
}
function zl(e) {
	return {
		line: e.line,
		column: e.column,
		offset: e.offset
	};
}
function Bl(e) {
	this.exit(e);
}
function Vl() {
	return ":";
}
function Hl(e) {
	let t = [], n = 0, r = e.indexOf("&");
	for (; r !== -1;) {
		let i = e.charCodeAt(r + 1);
		(i === 35 || ae(i)) && (t.push(e.slice(n, r), "&#x26;"), n = r + 1), r = e.indexOf("&", r + 1);
	}
	return t.push(e.slice(n)), t.join("");
}
function Ul(e) {
	return !!(e && e.type === "paragraph" && e.data && e.data.directiveLabel);
}
function Wl(e, t) {
	let n = 0;
	return n = e.type === "containerDirective" ? Math.max(3, t + 1) : e.type === "leafDirective" ? 2 : 1, ":".repeat(n);
}
function Gl(e) {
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
var Kl = "nowoHeadingId", ql = "nowoHeadingIdLiteral", Jl = RegExp(`(?<![ \\t])[ \\t]+\\{#(${gn})\\}$`, "u");
function Yl(e, t) {
	let n = e.children ?? [], r = n[n.length - 1];
	if (!r || r.type !== "text" || typeof r.value != "string") return;
	let i = Jl.exec(r.value);
	if (!i) return;
	let a = r.position, o = a?.start?.offset, s = a?.end?.offset;
	if (t !== null && typeof o == "number" && typeof s == "number") {
		let e = t.slice(o, s), n = Jl.exec(e);
		if (!n || n[1] !== i[1]) return;
	}
	let c = hn(i[1]);
	c !== "" && (r.value = r.value.slice(0, i.index), r.value === "" && n.pop(), e.data = {
		...e.data ?? {},
		nowoHeadingId: c
	});
}
function Xl(e, t) {
	let n = (e) => {
		e.type === "heading" ? Yl(e, t) : e.type !== "code" && e.type !== "html" && e.children?.forEach(n);
	};
	n(e);
}
function Zl(e) {
	return e.type === "text" || e.type === "inlineCode" ? typeof e.value == "string" ? e.value : "" : (e.children ?? []).map(Zl).join("");
}
function Ql(e) {
	let t = [], n = (e) => {
		t.length >= 1e3 || (e.type === "heading" ? t.push(e) : e.type !== "code" && e.type !== "html" && e.children?.forEach(n));
	};
	n(e);
	let r = _n(t.map((e) => ({
		text: Zl(e),
		explicit: String(e.data?.nowoHeadingId ?? "")
	})));
	t.forEach((e, t) => {
		e.data = {
			...e.data ?? {},
			nowoResolvedId: r[t]
		};
	});
}
var $l = {
	[Kl]: Object.assign((e) => {
		let t = hn(e.id);
		return t ? ` {#${t}}` : "";
	}, { peek: () => " " }),
	[ql]: Object.assign((e) => typeof e.value == "string" ? e.value : "", { peek: () => " " })
};
function eu(e) {
	let t = Jl.exec(e);
	if (!t) return null;
	let n = e.slice(t.index);
	return [e.slice(0, t.index), n.replace("{#", "\\{#")];
}
// src/Resources/assets/src/dialect/remark-dialect.ts
var tu = /* @__PURE__ */ new Set([
	"code",
	"inlineCode",
	"link",
	"linkReference",
	"html",
	"math",
	"inlineMath",
	"definition"
]), nu = "[A-Za-z][\\w-]*[\\[{]", ru = [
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
		after: nu,
		inConstruct: ["phrasing"]
	},
	{
		atBreak: !0,
		character: ":",
		after: nu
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
], iu = (e) => e.type === "textDirective" && (e.children?.length ?? 0) === 0 && Object.keys(e.attributes ?? {}).length === 0;
function au(e) {
	if (!e.children || tu.has(e.type)) return;
	let t = [];
	for (let n of e.children) {
		let e = iu(n) ? {
			type: "text",
			value: `:${n.name ?? ""}`
		} : n, r = t[t.length - 1];
		e.type === "text" && r?.type === "text" ? r.value = `${r.value ?? ""}${e.value ?? ""}` : t.push(e.type === "text" ? { ...e } : e);
	}
	let n = [];
	for (let e of t) e.type === "text" && typeof e.value == "string" ? n.push(...At(e.value)) : (au(e), n.push(e));
	e.children = n;
}
var ou = /^ {0,3}(`{3,}|~{3,})/;
function su(e, t) {
	let n = null;
	return e.split("\n").map((e) => {
		let r = ou.exec(e);
		return n === null ? r ? (n = r[1], e) : t(e) : (r && r[1][0] === n[0] && r[1].length >= n.length && e.trim() === r[1] && (n = null), e);
	}).join("\n");
}
var cu = (e) => su(e, (e) => e.replace(/^( {0,3}:{3,}) *(\{)/, "$1align$2")), lu = (e) => su(e, (e) => e.replace(/^( {0,3}:{3,})align\{/, "$1 {")), uu = (e) => su(e, (e) => e.replace(/^((?:[ \t]*>)*[ \t]*(?:(?:[*+-]|\d+[.)])[ \t]+(?:\[[ xX]\][ \t]+)?)?)<br \/>[ \t]*$/, (e, t) => t.trimEnd())).replace(/\n{3,}/g, "\n\n");
function du() {
	let e = this.data(), t = this.parser, n = null;
	t && (this.parser = (e, r) => (n = cu(e), t(n, r)));
	let r = this.compiler;
	r && (this.compiler = (e, t) => {
		let n = r(e, t);
		return typeof n == "string" ? uu(lu(n)) : n;
	});
	let i = (t, n) => {
		(e[t] ??= []).push(n);
	}, a = bl();
	return i("micromarkExtensions", qc()), i("fromMarkdownExtensions", yl()), i("toMarkdownExtensions", {
		...a,
		unsafe: ru,
		handlers: {
			...a.handlers,
			wikiRef: (e) => kt.wikiRef(e),
			mention: (e) => kt.mention(e),
			tablerIcon: (e) => kt.tablerIcon(e),
			nowoEmbed: (e) => Rs(e),
			...$l
		}
	}), (e, t) => {
		let r = n ?? (typeof t?.value == "string" ? cu(t.value) : null);
		n = null, Xl(e, r), au(e), Ql(e);
	};
}
// src/Resources/assets/src/nodes/inline-refs.ts
function fu(e, t) {
	let n = It(t);
	if (!n) return e;
	let r = e.indexOf("#");
	return `${r === -1 ? e : e.slice(0, r)}#${yn}${n}`;
}
var pu = Le("nowoDialect", () => du), mu = Ie("wikiRef", () => ({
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
			let t = e, n = t.dataset.wikiRef ?? "", r = t.dataset.anchor ?? "", i = It(r);
			return jt(n) && (r === "" || i !== "") ? {
				pageId: n,
				anchor: i
			} : !1;
		}
	}],
	toDOM: (e) => [
		"a",
		{
			"data-wiki-ref": e.attrs.pageId,
			"data-anchor": It(e.attrs.anchor)
		},
		`[[wiki:${e.attrs.pageId}]]`
	],
	parseMarkdown: {
		match: ({ type: e }) => e === "wikiRef",
		runner: (e, t, n) => {
			e.addNode(n, {
				pageId: t.pageId,
				anchor: It(t.anchor)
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
})), hu = Ve(mu.node, (e) => (t) => {
	let n = e.get(K.key), r = document.createElement("a");
	r.className = "nowo-milkdown-ref", r.contentEditable = "false", r.dataset.wikiRef = t.attrs.pageId;
	let i = It(t.attrs.anchor);
	i && (r.dataset.anchor = i);
	let a = Mt(n, "file-text");
	a && r.append(a);
	let o = document.createElement("span");
	return o.className = "nowo-milkdown-ref__label", o.textContent = G(n, "ref.loading"), r.append(o), n.resolvePage(t.attrs.pageId).then((e) => {
		if (e.visible) {
			let a = i ? n.sectionText?.(t.attrs.pageId, i) : void 0;
			o.textContent = e.title + (i ? ` › ${a || `#${i}`}` : ""), e.url && (r.href = fu(e.url, i));
		} else r.classList.add("nowo-milkdown-ref--hidden"), o.textContent = G(n, "ref.hidden"), r.removeAttribute("href");
	}), {
		dom: r,
		ignoreMutation: () => !0
	};
}), gu = Ie("mention", () => ({
	group: "inline",
	inline: !0,
	atom: !0,
	selectable: !0,
	attrs: { handle: { default: "" } },
	parseDOM: [{
		tag: "span[data-mention]",
		getAttrs: (e) => {
			let t = e.dataset.mention ?? "";
			return Pt(t) ? { handle: t } : !1;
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
})), _u = Ve(gu.node, (e) => (t) => {
	let n = e.get(K.key), r = String(t.attrs.handle), i = document.createElement("span");
	return i.className = "nowo-milkdown-mention", i.dataset.mention = r, i.title = `@${r}`, i.textContent = `@${r}`, n.resolveUser(r).then((e) => {
		e && (i.textContent = e);
	}), {
		dom: i,
		ignoreMutation: () => !0
	};
}), vu = Ie("tablerIcon", () => ({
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
})), yu = [
	pu,
	mu,
	hu,
	gu,
	vu,
	Ve(vu.node, (e) => (t) => {
		let n = e.get(K.key), r = document.createElement("span");
		r.className = "nowo-milkdown-tabler", r.dataset.tabler = t.attrs.name;
		let i = String(t.attrs.name), a = () => {
			r.replaceChildren(), r.removeAttribute("role"), r.removeAttribute("aria-label"), r.classList.add("nowo-milkdown-tabler--unknown"), r.title = G(n, "icon.unknown"), r.textContent = `:tabler-${i}:`;
		}, o = Mt(n, i);
		return o ? (r.setAttribute("role", "img"), r.setAttribute("aria-label", i), r.append(o), n.icons.has(i) && n.spriteUrl || $s.catalog().then((e) => {
			e.hasIcon(i) || a();
		}).catch(a)) : a(), {
			dom: r,
			ignoreMutation: () => !0
		};
	})
].flat(), bu = Ve(it.node, (e) => (t, n, r) => {
	let i = e.get(K.key), a = document.createElement("li"), o = (e) => e.attrs.checked !== null && e.attrs.checked !== void 0;
	if (!o(t)) return {
		dom: a,
		contentDOM: a,
		update: (e) => e.type === t.type && !o(e)
	};
	a.className = "nowo-milkdown-task", a.dataset.itemType = "task";
	let s = document.createElement("input");
	s.type = "checkbox", s.className = "nowo-milkdown-task__box", s.setAttribute("aria-label", G(i, "task.toggle")), s.contentEditable = "false";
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
	let d = ic(n, u);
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
}), xu = [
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
], Su = (e) => !!(e.getAttribute("aria-label") || e.getAttribute("aria-labelledby") || e.getAttribute("title") || e.textContent?.trim());
function Cu(e, t) {
	let n = 0;
	for (let [r, i] of xu) e.querySelectorAll(r).forEach((e) => {
		e.getAttribute("aria-label") || e.textContent?.trim() || (e.setAttribute("aria-label", G(t, i)), e.tagName !== "BUTTON" && e.tagName !== "INPUT" && !e.getAttribute("role") && e.setAttribute("role", "button"), n++);
	});
	return e.querySelectorAll("button, [role=\"button\"]").forEach((e) => {
		Su(e) || (e.setAttribute("aria-label", G(t, "editor.button")), n++);
	}), n;
}
function wu(e, t) {
	Cu(e, t);
	let n = !1, r = new MutationObserver(() => {
		n || (n = !0, queueMicrotask(() => {
			n = !1, Cu(e, t);
		}));
	});
	return r.observe(e, {
		childList: !0,
		subtree: !0
	}), () => r.disconnect();
}
function Tu(e, t, n) {
	let r = {
		role: "textbox",
		"aria-multiline": "true"
	};
	return t ? r["aria-labelledby"] = t : r["aria-label"] = e, n && (r["aria-readonly"] = "true"), r;
}
// src/Resources/assets/src/triggers.ts
var Eu = async (e, t) => {
	let n = await fetch(e, {
		signal: t,
		credentials: "same-origin",
		headers: { Accept: "application/json" }
	});
	if (!n.ok) throw Error(`${n.status}`);
	return n.json();
}, Du = (e, t) => `${e}${e.includes("?") ? "&" : "?"}q=${encodeURIComponent(t)}`;
async function Ou(e, t, n, r) {
	let i = await e(Du(t, n), r);
	return Array.isArray(i) ? i.filter((e) => !!e && typeof e == "object" && typeof e.id == "string" && typeof e.label == "string").slice(0, 10) : [];
}
function ku(e, t, n, r) {
	n && e.dispatch(e.state.tr.replaceWith(t.from, t.to, n.create(r)).insertText(" ").scrollIntoView());
}
var Au = "__browse_icons", ju = (e) => e !== "" && !/^[\x20-\x7e]*$/.test(e) && [...e].length <= 8;
function Mu(e, t) {
	let { options: n, runtime: r, remember: i } = t, a = t.fetcher ?? Eu, o = [], s = n.suggestions["[["], c = n.suggestions["@"], l = n.suggestions[":"];
	if (s && !n.features.includes("link_picker") && o.push({
		name: "page",
		match: /\[\[([^\]\n]{0,60})$/,
		source: async (e, t) => (await Ou(a, s, e, t)).filter((e) => jt(e.id)).map((e) => (i({
			id: e.id,
			title: e.label,
			url: Lt(e.url),
			visible: !0
		}), {
			id: e.id,
			label: e.label,
			hint: e.hint,
			icon: "file-text"
		})),
		apply: (e, t, n) => ku(e, t, e.state.schema.nodes.wikiRef, {
			pageId: n.id,
			anchor: ""
		})
	}), c && o.push({
		name: "mention",
		match: /(?:^|[\s(])@([\w.-]{0,30})$/,
		lead: (e) => +!e[0].startsWith("@"),
		source: async (e, n) => (await Ou(a, c, e, n)).filter((e) => Pt(e.id)).map((e) => (t.rememberUser?.(e.id, e.label), {
			id: e.id,
			label: e.label,
			hint: e.hint ?? `@${e.id}`
		})),
		apply: (e, t, n) => ku(e, t, e.state.schema.nodes.mention, { handle: n.id })
	}), l || n.icons.length > 0 || r.catalogUrl) {
		let e = Nt(r) ? [{
			id: Au,
			label: G(r, "icon.browse"),
			glyph: "search"
		}] : [];
		o.push({
			name: "icon",
			match: /(?:^|[\s(]):([a-z0-9_+-]{0,30})$/,
			lead: (e) => +!e[0].startsWith(":"),
			source: async (t, i) => {
				let o = t.toLowerCase();
				if (l) return [...(await Ou(a, l, t, i)).map((e) => e.id.startsWith("tabler-") && r.icons.has(e.id.slice(7)) ? {
					id: e.id,
					label: e.label,
					hint: e.hint,
					icon: e.id.slice(7)
				} : ju(e.id) ? {
					id: e.id,
					label: e.label,
					hint: e.hint,
					emoji: e.id
				} : null).filter((e) => e !== null).slice(0, 10 - e.length), ...e];
				let s = Sn.filter(([e]) => e.includes(o)).slice(0, 4).map(([e, t]) => ({
					id: t,
					label: e,
					emoji: t
				})), c = Cn(n.icons, await ec(r));
				return [
					...xn(c, o, 10 - s.length - e.length).names.map((e) => ({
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
					e.dispatch(e.state.tr.delete(t.from, t.to)), nc(e, r, n);
				} else n.id.startsWith("tabler-") && Ot(n.id.slice(7)) ? ku(e, t, e.state.schema.nodes.tablerIcon, { name: n.id.slice(7) }) : e.dispatch(e.state.tr.insertText(n.id, t.from, t.to).scrollIntoView());
			}
		});
	}
	if (n.features.includes("slash_menu")) {
		let t = Nu(e, n, r);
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
function Nu(e, t, n) {
	let r = (e) => e.state.schema.nodes, i = (e) => (t) => {
		e(t);
	}, a = (e, t) => ({
		item: {
			id: e,
			label: G(n, `slash.${e}`),
			...n.menuIcons ? { glyph: an(e) } : {}
		},
		run: t
	}), o = (e, t) => i((n) => Te(r(n)[e], t)(n.state, n.dispatch)), s = (e) => (t) => t.dispatch(t.state.tr.insertText(e)), c = (e, t) => i((n) => ge(r(n).containerDirective, {
		name: e,
		label: "",
		attributes: Yt(t)
	})(n.state, n.dispatch)), l = [
		a("text", o("paragraph")),
		a("h1", o("heading", { level: 1 })),
		a("h2", o("heading", { level: 2 })),
		a("h3", o("heading", { level: 3 })),
		a("bullet_list", i((e) => bn(r(e).bullet_list)(e.state, e.dispatch))),
		a("ordered_list", i((e) => bn(r(e).ordered_list)(e.state, e.dispatch))),
		a("task_list", (e) => {
			if (!bn(r(e).bullet_list)(e.state, e.dispatch)) return;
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
		a("quote", i((e) => ge(r(e).blockquote)(e.state, e.dispatch))),
		a("code", o("code_block", { language: "" })),
		a("table", () => e.get(L).call(p.key, {
			row: 3,
			col: 3
		})),
		a("divider", (e) => e.dispatch(e.state.tr.replaceSelectionWith(r(e).hr.create()).scrollIntoView())),
		a("callout", c("callout", { type: "info" })),
		a("details", c("details", { summary: G(n, "directive.summary") }))
	];
	t.features.includes("mermaid") && l.push(a("mermaid", o("code_block", { language: "mermaid" }))), t.features.includes("math") && l.push(a("math", o("code_block", { language: "LaTeX" }))), t.suggestions["[["] && l.push(a("page_link", t.features.includes("link_picker") ? (e) => n.openLinkPicker ? n.openLinkPicker(e, { tab: "page" }) : s("[[")(e) : s("[["))), t.suggestions["@"] && l.push(a("mention", s("@")));
	let u = n.pickFiles;
	if (u && l.push(a("file", (e) => u(e))), Nt(n) ? l.push(a("icon", (e) => void nc(e, n))) : t.suggestions[":"] && l.push(a("icon", s(":"))), n.embeds.length > 0 && !t.readonly && l.push(a("embed", (e) => void Xs(e, n))), u && t.features.includes("file_cards")) for (let e of [
		"link",
		"icon",
		"preview"
	]) l.push(a(`file_${e}`, (t) => u(t, e)));
	return l;
}
// src/Resources/assets/src/upload.ts
var Pu = /^[a-z0-9][a-z0-9!#$&^_.+-]{0,63}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/i, Fu = class extends Error {
	key;
	constructor(e) {
		super(e), this.key = e;
	}
};
function Iu(e, t) {
	let n = e.name.toLowerCase();
	return t.some((t) => {
		let r = t.toLowerCase();
		return r.startsWith(".") ? n.endsWith(r) : r.endsWith("/*") ? e.type.startsWith(r.slice(0, -1)) : e.type === r;
	});
}
function Lu(e, t) {
	if (t.maxSize > 0 && e.size > t.maxSize) throw new Fu("upload.too_large");
	if (t.accept.length !== 0 && !Iu(e, t.accept)) throw new Fu("upload.type");
}
function Ru(e, t = {}) {
	return Ht(e, t) || Lt(e).replace(/["'<>`{}\s\\]/g, (e) => e === "'" ? "%27" : encodeURIComponent(e));
}
function zu(e, t, n) {
	return e.kind === "image" || e.kind === "file" ? e.kind : e.image === !0 ? "image" : e.image === !1 || n.acceptImages?.length && !Iu(t, n.acceptImages) ? "file" : t.type.startsWith("image/") ? "image" : "file";
}
function Bu(e, t, n) {
	let r = e && typeof e == "object" && !Array.isArray(e) ? e : {}, i = Lt(r.url) || Ht(r.url, n.hostSchemes ?? {}) || "";
	if (!i) return null;
	let a = mn(typeof r.name == "string" && r.name.trim() !== "" ? r.name : t.name);
	return {
		url: i,
		name: a,
		size: typeof r.size == "number" && Number.isSafeInteger(r.size) && r.size >= 0 ? r.size : t.size,
		type: typeof r.type == "string" && Pu.test(r.type) ? r.type.toLowerCase() : Pu.test(t.type) ? t.type.toLowerCase() : "",
		kind: zu(r, t, n),
		alt: typeof r.alt == "string" ? r.alt.trim() === "" ? "" : mn(r.alt) : a.replace(/\.[^.]+$/, "")
	};
}
function Vu(e, t, n, r = () => new XMLHttpRequest()) {
	return new Promise((i, a) => {
		let o = r();
		o.open("POST", t.url), o.withCredentials = !0, o.setRequestHeader("Accept", "application/json"), t.csrfToken && o.setRequestHeader("X-CSRF-Token", t.csrfToken), o.upload.addEventListener("progress", (e) => {
			e.lengthComputable && e.total > 0 && n(Math.round(e.loaded / e.total * 100));
		}), o.addEventListener("error", () => a(new Fu("upload.failed"))), o.addEventListener("load", () => {
			if (o.status < 200 || o.status >= 300) {
				a(new Fu(o.status === 413 ? "upload.too_large" : o.status === 415 ? "upload.type" : "upload.failed"));
				return;
			}
			let n;
			try {
				n = JSON.parse(o.responseText);
			} catch {
				n = {};
			}
			let r = Bu(n, e, t);
			r ? i(r) : a(new Fu("upload.failed"));
		});
		let s = new FormData();
		s.append("file", e, e.name), o.send(s);
	});
}
function Hu(e, t, n = !1, r = "card", i = {}) {
	if (t.kind === "image" && e.nodes.image) return e.nodes.image.create({
		src: t.url,
		alt: t.alt,
		title: ""
	});
	let a = Ru(t.url, i);
	if (n && a && e.nodes.leafDirective) {
		let n = {
			href: a,
			size: String(t.size)
		};
		return t.type && (n.type = t.type), (r === "link" || r === "icon" || r === "preview") && (n.view = r), e.nodes.leafDirective.create({
			name: "file",
			label: t.name,
			attributes: Yt(n)
		});
	}
	let o = e.marks.link;
	return o ? e.text(t.name, [o.create({
		href: t.url,
		title: null
	})]) : e.text(t.name);
}
async function Uu(e, t, n, r, i, a = Vu, o = () => void 0, s = "card") {
	try {
		Lu(e, t), n("upload.uploading", {
			name: e.name,
			percent: 0
		}), o(0);
		let c = Hu(r, await a(e, t, (t) => {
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
		let r = t instanceof Fu ? t.key : "upload.failed";
		return n(r, { name: e.name }, !0), {
			node: null,
			error: r
		};
	}
}
// src/Resources/assets/src/plugins/file-drop.ts
var Wu = new F("nowo-milkdown-file-drop"), Gu = 0, Ku = (e) => !!e && ((e.files?.length ?? 0) > 0 || Array.from(e.types ?? []).includes("Files"));
function qu(e, t) {
	let n = document.createElement("span");
	n.className = "nowo-milkdown-upload", n.contentEditable = "false", n.dataset.state = "waiting", n.setAttribute("aria-hidden", "true");
	let r = document.createElement("span");
	r.className = "nowo-milkdown-upload__name", r.textContent = t;
	let i = document.createElement("span");
	return i.className = "nowo-milkdown-upload__progress", i.textContent = G(e, "upload.waiting"), n.append(r, i), n;
}
function Ju(e) {
	let { runtime: t, announce: n } = e, r = /* @__PURE__ */ new Map(), i = new I({
		key: Wu,
		state: {
			init: () => j.empty,
			apply(e, n) {
				let i = n.map(e.mapping, e.doc), a = e.getMeta(Wu);
				if (!a) return i;
				a.add && (i = i.add(e.doc, a.add.map((e) => {
					let n = qu(t, e.name);
					return r.set(e.id, n), O.widget(e.pos, n, {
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
					i = i.add(e.doc, [O.widget(n, u, {
						id: t,
						side: -1e3 + l,
						ignoreSelection: !0,
						stopEvent: () => !0
					})]);
				}
				return i;
			}
		},
		props: { decorations: (e) => Wu.getState(e) }
	}), a = null, o = (e) => {
		a && !a.isDestroyed && a.dispatch(a.state.tr.setMeta(Wu, { dismiss: e }));
	}, s = (e, n) => {
		let r = document.createElement("span");
		r.className = "nowo-milkdown-upload nowo-milkdown-upload--error", r.contentEditable = "false", r.dataset.state = "error";
		let i = document.createElement("span");
		i.className = "nowo-milkdown-upload__message", i.textContent = e;
		let o = document.createElement("button");
		return o.type = "button", o.className = "nowo-milkdown-upload__dismiss", o.setAttribute("aria-label", G(t, "upload.dismiss")), o.textContent = "×", o.addEventListener("click", (e) => {
			e.preventDefault(), n(), a?.focus();
		}), r.append(i, o), r;
	}, c = (e, t) => {
		let n = Wu.getState(e)?.find(void 0, void 0, (e) => e.id === t) ?? [];
		return n.length ? n[0].from : null;
	};
	async function l(i, o, s, l = "card") {
		a = i;
		let u = e.upload;
		if (!u || !o.length) return;
		let d = o.map((e, t) => ({
			file: e,
			index: t,
			id: ++Gu
		}));
		i.dispatch(i.state.tr.setMeta(Wu, { add: d.map((e) => ({
			id: e.id,
			pos: s,
			name: e.file.name,
			index: e.index
		})) }));
		for (let a of d) {
			let o = r.get(a.id), { node: s, error: d } = await Uu(a.file, u, n, i.state.schema, e.cards, e.send, (e) => {
				o && (o.dataset.state = "uploading", o.lastElementChild.textContent = `${e}%`);
			}, l);
			if (i.isDestroyed) return;
			let f = c(i.state, a.id);
			if (f === null) continue;
			let p = i.state.tr;
			d === null ? (p.setMeta(Wu, { remove: a.id }), s && p.replaceRangeWith(f, f, s)) : p.setMeta(Wu, { error: {
				id: a.id,
				pos: f,
				index: a.index,
				message: G(t, d, { name: a.file.name })
			} }), i.dispatch(p);
		}
	}
	let u = () => (n("upload.off", {}), !0);
	return {
		plugin: i,
		props: {
			handleDOMEvents: {
				dragover: (t, n) => (!t.editable || !e.upload) && Ku(n.dataTransfer) ? (n.preventDefault(), !0) : !1,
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
var Yu = new F("nowo-milkdown-insert-button");
function Xu(e) {
	let { selection: t } = e.state;
	if (!t.empty || !(t instanceof B)) return null;
	let n = t.$from;
	return n.depth !== 1 || n.parent.type.name !== "paragraph" || n.parent.content.size !== 0 ? null : n.before(1);
}
var Zu = class {
	view;
	button;
	host;
	target = null;
	constructor(e, t) {
		this.view = e, this.host = e.dom.closest(".nowo-milkdown") ?? document.body, this.button = document.createElement("button"), this.button.type = "button", this.button.tabIndex = -1, this.button.className = "nowo-milkdown-insert-button", this.button.setAttribute("aria-label", G(t, "insert.button")), this.button.textContent = "+", this.button.hidden = !0, this.button.addEventListener("mousedown", (e) => e.preventDefault()), this.button.addEventListener("click", () => this.insert()), this.host.append(this.button), e.dom.addEventListener("focus", this.refresh), e.dom.addEventListener("blur", this.refresh), this.update(e);
	}
	update(e) {
		this.target = e.editable && e.hasFocus() ? Xu(e) : null;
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
		e.dispatch(e.state.tr.setSelection(B.create(e.state.doc, t)).insertText("/", t).scrollIntoView());
	}
	refresh = () => this.update(this.view);
	destroy() {
		this.view.dom.removeEventListener("focus", this.refresh), this.view.dom.removeEventListener("blur", this.refresh), this.button.remove();
	}
}, Qu = H((e) => new I({
	key: Yu,
	view: (t) => new Zu(t, e.get(K.key))
})), $u = "stable_heading_ids", ed = [
	1,
	2,
	3,
	4,
	5,
	6
];
function td(e, t) {
	let n = e.attrs.id;
	if (!t && typeof n == "string" && n.startsWith("nowo-h-")) return "";
	let r = hn(n);
	return e.textContent.trim() === "" ? "" : r !== "" && r !== vn(e.textContent) ? r : "";
}
var nd = (e) => yn + (hn(e.attrs.id) || vn(e.textContent));
function rd(e) {
	return (t) => {
		let n = e(t), r = () => t.get(K.key).features.has($u);
		return {
			...n,
			parseDOM: ed.map((e) => ({
				tag: `h${e}`,
				getAttrs: (t) => ({
					level: e,
					id: r() && typeof t != "string" ? hn(t.id) : ""
				})
			})),
			toDOM: (e) => [
				`h${e.attrs.level}`,
				{
					...t.get(ut.key)(e),
					id: nd(e)
				},
				0
			],
			parseMarkdown: {
				match: ({ type: e }) => e === "heading",
				runner: (e, t, n) => {
					let i = t.data ?? {};
					e.openNode(n, {
						level: t.depth,
						id: hn(r() ? i.nowoResolvedId : i.nowoHeadingId)
					}), e.next(t.children), e.closeNode();
				}
			},
			toMarkdown: {
				match: (e) => e.type.name === "heading",
				runner: (e, t) => {
					e.openNode("heading", void 0, { depth: t.attrs.level });
					let n = t.content;
					n.lastChild?.type.name === "hardbreak" && (n = n.cut(0, n.size - n.lastChild.nodeSize));
					let i = n.lastChild, a = i && i.isText && i.marks.length === 0 ? eu(i.text ?? "") : null;
					i && a ? (e.next(n.cut(0, n.size - i.nodeSize)), a[0] !== "" && e.addNode("text", void 0, a[0]), e.addNode(ql, void 0, a[1])) : e.next(n);
					let o = td(t, r());
					o !== "" && e.addNode(Kl, void 0, void 0, { id: o }), e.closeNode();
				}
			}
		};
	};
}
// src/Resources/assets/src/editor.ts
var id = "_nowo_milkdown_collab", ad = "_nowo_milkdown_collab_seq", od = "_nowo_milkdown_collab_epoch", sd = 0, cd = 4e3, ld = (e) => e.replace(/\r\n?/g, "\n");
function ud(e) {
	let t = e.dataset.theme;
	if (t === "dark") return !0;
	if (t === "light") return !1;
	let n = e.parentElement?.closest("[data-theme]");
	return n ? n.dataset.theme === "dark" : typeof matchMedia == "function" && matchMedia("(prefers-color-scheme: dark)").matches;
}
function dd(e) {
	let t = e.ownerDocument, n = [...t.querySelectorAll("a[href], area[href], button, input:not([type=\"hidden\"]), select, textarea, summary, iframe, audio[controls], video[controls], [contenteditable]:not([contenteditable=\"false\"]), [tabindex]")].filter((n) => !(e.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) || Number(n.getAttribute("tabindex") ?? 0) < 0 || n.disabled ? !1 : n.getClientRects().length > 0 && t.defaultView?.getComputedStyle(n).visibility === "visible");
	for (let e of n.reverse()) if (e.focus(), t.activeElement === e) return !0;
	return !1;
}
function fd(e) {
	if (!e.id) return null;
	let t = document.querySelector(`label[for="${CSS.escape(e.id)}"]`);
	return t && !t.id && (t.id = `${e.id}_label`), t;
}
function pd(e, t) {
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
			let u = G(t, e, n);
			(r ? a : i).textContent = u, r || (a.textContent = ""), l && !r && (s = u, o = setTimeout(c, cd));
		}
	};
}
function md(e, t, n, r = null) {
	let i = document.createElement("button");
	i.type = "button", i.className = "nowo-milkdown__action";
	let a = r ? on(r, "nowo-milkdown__action-icon") : null;
	return a && i.append(a), i.append(t), i.addEventListener("click", n), e.append(i), i;
}
async function hd(e, t = {}) {
	let n = e.querySelector("textarea");
	if (!n) throw Error("nowo-milkdown: the widget has no textarea");
	let r = {
		...gs(e.dataset.nowoMilkdownOptions),
		...vs(e.ownerDocument),
		...t
	};
	r.hostSchemes = Bt(r.hostSchemes, r.hostUrlPatterns, r.hostUrlHosts);
	let i = Rt(r.linkTitleUrl), a = ns(r.mentionDisplay === "name" ? r.userTitleUrl : null), o = {
		...Ft(),
		messages: r.messages,
		spriteUrl: r.iconSpriteUrl,
		icons: new Set(r.icons),
		catalogUrl: r.iconCatalog ? zo("icons/") : null,
		menuIcons: r.menuIcons,
		resolvePage: i.resolve,
		resolveUser: a.resolve,
		features: new Set(r.features),
		colors: r.colors,
		nonce: r.nonce,
		dark: () => ud(e),
		hostSchemes: r.hostSchemes,
		previewSandbox: r.previewSandbox,
		previewWrittenUrls: r.previewWrittenUrls === !0,
		previewTypes: zt(r.previewTypes),
		maxPreviews: r.maxPreviews,
		embeds: r.embeds === void 0 ? Vs(e, _s(e.ownerDocument)) : As(r.embeds)
	};
	if (r.features.includes("link_picker") && !r.readonly) {
		let t = r.suggestions["[["], n = t && ps(t) ? t : null;
		o.linkPickerPages = n !== null, o.openLinkPicker = (t, i, a) => void import("./chunks/link-DueHYsE4.js").then((s) => s.openLinkPicker(t, o, {
			root: e,
			candidatesUrl: n,
			sectionsUrl: r.linkSections,
			schemes: r.linkSchemes,
			fetcher: Eu
		}, i, a));
	}
	e.classList.add("nowo-milkdown"), e.dataset.theme = r.theme, e.style.setProperty("--nowo-milkdown-min-height", r.minHeight), n.hidden = !0, n.value = ld(n.value);
	let { bar: s, surface: c, status: l, announce: u } = pd(e, o);
	r.version && e.insertBefore((await import("./chunks/version-CUtzgTN6.js")).versionBanner(e, r.version, o), s);
	let d = fd(n), f = n.value;
	r.upload && (r.upload.hostSchemes = r.hostSchemes);
	let p = Ju({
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
	let g = new dr({
		root: c,
		defaultValue: f
	}), _ = g.editor;
	await _.remove($e);
	let v = r.collaboration ? await import("./chunks/collab-SFA4I_VG.js") : null, y = r.features.includes("context_menu") ? await import("./chunks/context-menu-BA2rB8uW.js") : null, b = r.features.includes("block_actions") ? await import("./chunks/block-actions-DIYQbYCa.js") : null, x = r.features.includes("colors") ? await import("./chunks/colors-CRVVJbFc.js").then((e) => e.t) : null, S = r.features.includes("markdown_clipboard") ? await import("./chunks/markdown-clipboard--5HmGAuI.js") : null, C = r.comments ? await import("./chunks/comments-yQeffA_6.js") : null, w = null, T = null, E = r.comments ? {
		root: e,
		announce: (e, t) => u(e, t),
		yjs: () => w,
		canCreate: r.comments.canCreate
	} : null;
	_.config((e) => {
		if (e.set(K.key, o), e.set(nt.key, (e) => yn + vn(e.textContent)), e.update(st.key, rd), e.update(le, (e) => ({
			...e,
			attributes: {
				...Tu(r.label || G(o, "editor.label"), d?.id ?? null, r.readonly),
				id: `nowo-milkdown-${++sd}`
			}
		})), e.update(qn.key, (e) => ({
			...e,
			uploader: async () => []
		})), e.update(le, (e) => ({
			...e,
			handleDOMEvents: {
				...e.handleDOMEvents,
				...p.props.handleDOMEvents
			},
			handlePaste: (t, n, r) => p.props.handlePaste(t, n) || (e.handlePaste?.(t, n, r) ?? !1)
		})), S) {
			let t = S.smartPaste(S.markdownIo(e));
			e.update(le, (e) => ({
				...e,
				handlePaste: (n, r, i) => t(n, r) || (e.handlePaste?.(n, r, i) ?? !1),
				transformPasted: (t, n, i) => S.cleanPasted(e.transformPasted ? e.transformPasted(t, n, i) : t, r.hostSchemes)
			}));
		}
		if (o.embeds.length > 0 && !r.readonly) {
			let t = Qs(o);
			e.update(le, (e) => ({
				...e,
				handlePaste: (n, r, i) => t(n, r) || (e.handlePaste?.(n, r, i) ?? !1)
			}));
		}
	}).use(K).use(yu).use(Sc).use(pn).use(bu).use(ac).use(un((e) => Mu(e, {
		options: r,
		runtime: o,
		remember: i.remember,
		rememberUser: a.remember
	}))).use(fn).use(H(() => p.plugin)), r.mentionDisplay === "name" && _.use(_u);
	let D = Object.keys(r.hostSchemes).length > 0;
	(D || r.features.includes("image_block")) && _.use(dn), D && _.use(sn), r.features.includes("image_block") && _.use(cn), r.features.includes("insert_button") && !r.readonly && _.use(Qu);
	let O = !1, ee = !1, k = () => void 0;
	v && _.use(v.collab).use(H(() => v.waitPlugin(() => O, () => k()))), y && _.use(y.contextMenuPlugin), b && _.use(b.blockActionsPlugin(r.features.includes("block_drag"))), x && _.use(x.colorMenuPlugin), S && _.use(S.markdownClipboardPlugin((e, t) => u(e, {}, t, !0))), _.use((await import("./chunks/heading-ids-D0YTTOwQ.js")).headingIdsPlugin), r.features.includes("stable_heading_ids") && _.use((await import("./chunks/heading-stable-ids-BTyqJcaE.js")).stableIdsPlugin), o.openLinkPicker && _.use((await import("./chunks/link-trigger-CN5ZsM4F.js")).linkTriggerPlugin), C && E && C.useComments(_, E, () => T), await es(g, r, o);
	let te = (e) => e;
	g.on((e) => e.markdownUpdated((e, t) => {
		let r = te(t);
		r !== null && n.value !== r && (n.value = r, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
	})), (r.readonly || v) && g.setReadonly(!0), await g.create(), O = v !== null;
	let ne = () => g.getMarkdown(), re = () => {
		let e = te(ne());
		e !== null && (n.value = e);
	}, A = n.form;
	A?.addEventListener("submit", re, !0), A?.addEventListener("formdata", re, !0);
	let ie = () => {
		O ? (ee = !0, c.focus({ preventScroll: !0 })) : _.action((e) => e.get(P).focus());
	};
	d?.addEventListener("click", ie);
	let ae = wu(c, o), j = o.topBar ? (await import("./chunks/top-bar-BQdDAU-t.js")).watchTopBar(c, e, o.topBar, o, {
		run: (e) => _.action(e),
		focusEditor: () => _.action((e) => e.get(P).focus())
	}) : () => void 0, M = (e) => {
		if (Nt(o)) {
			nc(e, o);
			return;
		}
		let { $from: t } = e.state.selection, n = t.parent.textBetween(0, t.parentOffset, void 0, "￼");
		e.dispatch(e.state.tr.insertText(n === "" || /\s$/.test(n) ? ":" : " :")), e.focus();
	}, oe = !!(r.suggestions[":"] || Nt(o));
	if (m && r.actionBarInsert.includes("file") && md(s, G(o, "upload.button"), () => _.action((e) => h(e.get(P))), r.toolbarIcons ? "file-upload" : null), oe && !r.readonly && r.actionBarInsert.includes("icon") && md(s, G(o, "icon.button"), () => _.action((e) => M(e.get(P))), r.toolbarIcons ? "icons" : null), r.features.includes("insert_menu") && !r.readonly) {
		let e = [];
		m && e.push({
			id: "file",
			label: G(o, "menu.insert_file"),
			run: (e) => h(e)
		}), oe && e.push({
			id: "icon",
			label: G(o, "slash.icon"),
			run: M,
			inline: !0
		}), _.action((t) => o.insert.push(...Kt(Nu(t, r, o), e)));
	}
	s.childElementCount || s.remove();
	let se = null, ce = () => void 0, N = null;
	if (v && r.collaboration) {
		e.dataset.collab = "connecting", e.setAttribute("aria-busy", "true");
		let t = r.collaboration.topic, i = v, a = [...s.querySelectorAll("button")];
		a.forEach((e) => e.disabled = !0);
		let d = ne(), p = !1;
		te = (e) => O ? null : p && e === d ? f : e;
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
			e.key === "Tab" && e.shiftKey && e.type === "keydown" ? dd(c) ? e.preventDefault() : c.blur() : e.key !== "Tab" && e.key !== "Escape" && (e.stopPropagation(), e.ctrlKey || e.metaKey || e.altKey || /^F\d+$/.test(e.key) || e.preventDefault());
		}, S = [
			"keydown",
			"keypress",
			"keyup"
		];
		S.forEach((e) => c.addEventListener(e, x, !0));
		let T = () => {
			c.removeEventListener("pointerdown", b), S.forEach((e) => c.removeEventListener(e, x, !0));
		}, E = null, D = (e) => {
			E || (E = document.createElement("div"), E.className = "nowo-milkdown__notice", E.setAttribute("role", "alert"), l.before(E)), E.textContent = G(o, e);
		}, re = () => {
			if (e.querySelector(".nowo-milkdown__reload")) return;
			let t = document.createElement("button");
			t.type = "button", t.className = "nowo-milkdown__reload", t.textContent = G(o, "collab.reload"), t.addEventListener("click", () => i.page.reload()), l.after(t);
		}, ae = n.defaultValue === "" ? f : ld(n.defaultValue), j = v.startCollaboration(_, r.collaboration, ae, {
			onStatus: (t) => {
				e.dataset.collab = t, t === "online" && (p = !1, E?.remove(), E = null), t === "standalone" ? (p = !0, l.textContent = "", D("collab.standalone")) : u(`collab.${t}`, {});
			},
			onReloadPaused: () => {
				u("collab.reset_paused", {}), re();
			},
			onReplaced: () => {
				e.dataset.collab = "standalone", p = !0, l.textContent = "", D("collab.replaced"), re();
			},
			onReady: () => {
				O = !1, g.setReadonly(r.readonly), e.removeAttribute("aria-busy"), a.forEach((e) => e.disabled = !1), T();
				let t = (e) => !e || e === document.body || e === c, n = ee && (t(document.activeElement) || c.contains(document.activeElement));
				ee = !1, window.setTimeout(() => {
					c.removeAttribute("tabindex"), n && t(document.activeElement) && ie(), y();
				}, 0);
			},
			isUntouched: () => ne() === d
		});
		k = j.edited, se = j.provider, N = j.ready, C && (w = v.yjsAnchors(() => _.action((e) => e.get(P).state)));
		let M = se, oe = (e, t) => {
			let n = A?.querySelector(`input[name="${e}"]`) ?? null;
			t === null ? n?.remove() : (n || (n = document.createElement("input"), n.type = "hidden", n.name = e, A?.append(n)), n.value = t);
		}, le = () => {
			M.flush(!0);
			let e = M.status === "online" && j.bound();
			oe(id, e ? t : null);
			let n = e ? M.includedSeq : null;
			oe(ad, n === null ? null : String(n)), oe(od, j.bound() ? M.epoch : null);
		};
		A?.addEventListener("submit", le, !0);
		let ue = () => M.flush();
		c.addEventListener("focusout", ue), ce = () => {
			A?.removeEventListener("submit", h, !0), c.removeEventListener("pointerdown", b), A?.removeEventListener("submit", le, !0), c.removeEventListener("focusout", ue), j.stop();
		};
	}
	N && await N;
	let ue = !1, de = C && E ? C.commentsApi(_, E, () => T, () => !ue) : void 0;
	de && E?.canCreate && (o.comment = de.start);
	let fe = () => void 0, pe = r.comments;
	if (de && C && pe?.url && pe.panel !== "none") {
		let t = pe.url, { mountThreadPanel: n } = await import("./chunks/thread-ui-D9pQN2LE.js"), i = n({
			root: e,
			surface: c,
			options: {
				...pe,
				url: t
			},
			runtime: o,
			api: () => de,
			announce: u,
			tops: () => C.threadTops(_, c),
			hubUrl: r.collaboration?.hubUrl ?? null
		});
		T = {
			create: (e) => i.create(e.anchor),
			open: (e) => i.open(e),
			refresh: (e) => i.refresh(e),
			mount: (e) => i.mount(e)
		}, fe = () => i.destroy();
	}
	return {
		root: e,
		textarea: n,
		options: r,
		builder: g,
		provider: se,
		...de ? { comments: de } : {},
		getMarkdown: ne,
		setMarkdown: (e) => _.action(ze(ld(e))),
		focus: ie,
		destroy: async () => {
			ue = !0, fe(), ae(), j(), ce(), A?.removeEventListener("submit", re, !0), A?.removeEventListener("formdata", re, !0), d?.removeEventListener("click", ie), await g.destroy(), e.querySelectorAll(".nowo-milkdown__version, .nowo-milkdown__actions, .nowo-milkdown__surface, .nowo-milkdown__status, .nowo-milkdown__alert, .nowo-milkdown__notice, .nowo-milkdown__reload").forEach((e) => e.remove()), n.hidden = !1;
		}
	};
}
// src/Resources/assets/src/logger.ts
function gd() {
	try {
		return globalThis.NOWO_CONSOLE === "quiet" || typeof document < "u" && document.documentElement.dataset.nowoConsole === "quiet";
	} catch {
		return !1;
	}
}
var _d = {
	script: "color:#0ea5e9;font-weight:bold",
	debug: "color:#6b7280",
	info: "color:#2563eb",
	warn: "color:#d97706",
	error: "color:#dc2626;font-weight:bold"
}, vd = {
	script: "📦",
	debug: "🔍",
	info: "ℹ️",
	warn: "⚠️",
	error: "❌"
};
function yd(e) {
	return e.map((e) => typeof e == "object" && e && !(e instanceof Error) ? JSON.stringify(e) : e);
}
function bd(e, t = {}) {
	let n = `[${e}]`, { buildTime: r } = t, i = !1;
	return {
		scriptLoaded() {
			gd() || xd(e) || (r !== void 0 && r !== "" ? console.log(`%c${vd.script} ${n} script loaded, build: %c${r}`, _d.script, "color:#059669") : console.log(`%c${vd.script} ${n} script loaded`, _d.script));
		},
		setDebug(e) {
			i = e;
		},
		debug(...e) {
			i && (e.length > 0 ? console.debug(`%c${vd.debug} ${n}`, _d.debug, ...yd(e)) : console.debug(`%c${vd.debug} ${n}`, _d.debug));
		},
		info(...e) {
			i && (e.length > 0 ? console.info(`%c${vd.info} ${n}`, _d.info, ...yd(e)) : console.info(`%c${vd.info} ${n}`, _d.info));
		},
		warn(...e) {
			i && (e.length > 0 ? console.warn(`%c${vd.warn} ${n}`, _d.warn, ...yd(e)) : console.warn(`%c${vd.warn} ${n}`, _d.warn));
		},
		error(...e) {
			i && (e.length > 0 ? console.error(`%c${vd.error} ${n}`, _d.error, ...yd(e)) : console.error(`%c${vd.error} ${n}`, _d.error));
		}
	};
}
function xd(e) {
	let t = globalThis;
	t.__nowoScriptBannerNames instanceof Set || (t.__nowoScriptBannerNames = /* @__PURE__ */ new Set());
	let n = t.__nowoScriptBannerNames;
	return n.has(e) ? !0 : (n.add(e), !1);
}
bd("milkdown-editor", { buildTime: "2026-12-16 19:06 UTC" }).scriptLoaded(), Ro(import.meta.url.replace(/[^/]*$/, ""));
var Sd = "[data-nowo-milkdown-options]", Cd = /* @__PURE__ */ new WeakMap();
function wd(e) {
	let t = Cd.get(e);
	return t || (t = hd(e), Cd.set(e, t), t.then(() => e.dispatchEvent(new CustomEvent("nowo-milkdown:ready", { bubbles: !0 })), (t) => {
		Cd.delete(e), console.error("nowo-milkdown", t instanceof Error ? t.stack ?? t.message : t);
	})), t;
}
async function Td(e) {
	let t = Cd.get(e);
	t && (Cd.delete(e), await (await t).destroy());
}
var Ed = (e) => Cd.get(e);
function Dd(e = document) {
	return [...e.querySelectorAll(Sd)].map(wd);
}
function Od(e) {
	return class extends e {
		connect() {
			wd(this.element);
		}
		disconnect() {
			Td(this.element);
		}
	};
}
var kd = null, Ad = /* @__PURE__ */ new WeakSet(), jd = 4e3, Md = /* @__PURE__ */ new WeakMap();
async function Nd(e) {
	let t = e.closest("[data-nowo-milkdown-copy]"), n = t?.querySelector("[role=\"status\"]") ?? null;
	n && (clearTimeout(Md.get(n)), n.textContent = "");
	let r = t?.querySelector("template")?.content.textContent ?? "", i;
	try {
		await navigator.clipboard.writeText(r), i = !0;
	} catch {
		i = !1;
	}
	return n && (n.textContent = (i ? e.dataset.copied : e.dataset.failed) ?? "", Md.set(n, setTimeout(() => n.textContent = "", jd))), i;
}
function Pd(e = document) {
	Ad.has(e) || (Ad.add(e), e.addEventListener("click", (e) => {
		let t = e.target?.closest?.("[data-nowo-milkdown-copy-markdown]");
		t && Nd(t);
	}));
}
function Fd(e = document) {
	return e.querySelector("[data-nowo-milkdown-diff]") ? import("./chunks/diff-nav-H3DoJKtV.js").then((t) => t.bindDiffs(e)) : Promise.resolve(0);
}
function Id(e = document) {
	let t = () => {
		Dd(e), Fd(e);
	};
	Pd(e), e.readyState === "loading" ? e.addEventListener("DOMContentLoaded", t, { once: !0 }) : t(), e.addEventListener("turbo:load", t), kd?.disconnect(), kd = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof HTMLElement && (e.matches(Sd) && wd(e), Dd(e), Fd(e.parentNode ?? e));
		});
	}), kd.observe(e.documentElement, {
		childList: !0,
		subtree: !0
	});
}
var Ld = {
	mount: wd,
	unmount: Td,
	mountAll: Dd,
	instance: Ed,
	renderRichContent: Xo,
	createStimulusController: Od,
	start: Id,
	contextMenu: { register: Gt }
};
typeof window < "u" && !window.NowoMilkdownEditor && (window.NowoMilkdownEditor = Ld, document.documentElement.hasAttribute("data-nowo-milkdown-manual") || Id());
export { jd as COPY_STATUS_MS, Pd as bindCopyButtons, Fd as bindDiffNavigation, Nd as copySource, hd as createEditor, Od as createStimulusController, Ed as instance, wd as mount, Dd as mountAll, Gt as registerContextMenuItem, Xo as renderRichContent, Id as start, Td as unmount };
