import { C as e, _ as t, a as n, b as r, c as i, d as a, f as o, g as s, h as c, i as l, m as u, n as d, o as f, p, r as m, s as h, t as g, u as _, v, w as y, x as b, y as x } from "./chunks/link-tooltip-63bxRGRn.js";
import { $ as S, At as C, B as ee, E as w, H as T, K as E, L as D, M as te, Mt as O, N as ne, Nt as re, O as ie, P as k, Q as ae, Qt as oe, R as A, Rt as j, S as se, W as ce, Z as le, Zt as M, _ as ue, _n as de, _t as fe, a as pe, an as me, c as he, d as ge, dt as _e, f as et, fn as tt, ft as nt, g as N, gt as P, ht as F, i as rt, in as it, jt as at, k as ot, l as I, ln as st, lt as ct, mt as lt, n as ut, nn as dt, p as ft, pn as pt, qt as mt, r as ht, rn as gt, tn as L, un as R, yt as z } from "./chunks/lib-DjsgQUR_.js";
import { _ as _t, a as en, c as tn, d as nn, f as rn, g as an, h as on, m as sn, n as B, p as cn, t as ln, u as V } from "./chunks/lib-D8lPGthu.js";
import { n as un, r as dn, t as fn } from "./chunks/dist-Dz4Mfl4v.js";
import { a as pn, i as mn, n as hn, r as gn, t as _n } from "./chunks/lib-CEI1rq6-.js";
import { E as er, S as tr, T as nr, a as rr, c as ir, f as ar, h as or, i as sr, k as cr, l as lr, m as ur, p as dr, s as fr, x as pr } from "./chunks/lib-Ru0j9zTH.js";
import { t as mr, u as hr } from "./chunks/dist-DYqGF_rx.js";
import { _ as H, c as gr, d as U, f as _r, h as ei, i as ti, l as ni, m as ri, n as ii, o as ai, p as oi, s as si, u as ci, v as li } from "./chunks/floating-ui.dom-wV092M-8.js";
import { t as ui } from "./chunks/purify.es-ijrkfYT4.js";
import { t as di } from "./chunks/mermaid-BpVJ1fD5.js";
import { a as W, c as fi, d as pi, f as mi, i as G, l as hi, n as gi, r as _i, s as ea, t as ta, u as na } from "./chunks/runtime-CGRvsWQU.js";
import { n as ra, t as ia } from "./chunks/link-titles-Cs1oogn7.js";
import { a as aa, c as oa, i as sa, n as ca } from "./chunks/host-BC1hQcWv.js";
import { n as la } from "./chunks/link-url-Cna7131J.js";
import { i as ua, n as da, r as fa } from "./chunks/context-menu-registry-yvgRliD6.js";
import { a as pa, c as ma, d as ha, f as ga, i as _a, m as eo, n as to, o as no, p as ro, s as io, t as ao, u as K } from "./chunks/directives-Bx3rPI4F.js";
import { a as oo, i as so } from "./chunks/layer-o2wpoTkp.js";
import { a as co, c as lo, f as uo, i as fo, l as po, n as mo, o as ho, p as go } from "./chunks/keyboard-DeJR3En1.js";
import { a as _o, n as es, o as ts, s as ns, t as rs } from "./chunks/heading-slug-DU8HfFXp.js";
import { i as is } from "./chunks/dist-DaCuNWuY.js";
import { n as as, r as os, t as ss } from "./chunks/search-BYXNAND9.js";
// node_modules/.pnpm/@milkdown+plugin-clipboard@7.25.0/node_modules/@milkdown/plugin-clipboard/lib/index.js
function cs(e) {
	if (!e) return !1;
	if (Array.isArray(e)) return e.length > 1 ? !1 : cs(e[0]);
	let t = e.content;
	return t ? cs(t) : e.type === "text";
}
function ls(e) {
	let t = e.getData("vscode-editor-data");
	if (!t) return null;
	try {
		let e = JSON.parse(t)?.mode;
		return typeof e == "string" && e.length > 0 ? e : null;
	} catch {
		return null;
	}
}
function us(e, t) {
	let n = S(t);
	if (n) return e.dispatch(e.state.tr.replaceSelectionWith(n, !0)), !0;
	try {
		return e.dispatch(e.state.tr.replaceSelection(t)), !0;
	} catch {
		return !1;
	}
}
var ds = /* @__PURE__ */ (() => {
	let e = V((e) => {
		let t = e.get(ne);
		e.update(ue, (e) => ({
			...e,
			editable: e.editable ?? (() => !0),
			transformPastedHTML: (t, n) => {
				let r = e.transformPastedHTML;
				return r && (t = r(t, n)), t.includes("docs-internal-guid") && (t = t.replace(/<b[^>]*id="docs-internal-guid[^"]*"[^>]*>([\s\S]*)<\/b>/, "$1"), t = t.replace(/<div[^>]*>(<table[\s\S]*?<\/table>)<\/div>/g, "$1")), t;
			}
		}));
		let n = new P("MILKDOWN_CLIPBOARD");
		return new F({
			key: n,
			props: {
				handlePaste: (n, r, i) => {
					let a = e.get(w), o = n.props.editable?.(n.state), { clipboardData: s } = r;
					if (!o || !s || n.state.selection.$from.node().type.spec.code) return !1;
					let c = s.getData("text/plain"), l = ls(s), u = l === "markdown" || l === "plaintext";
					if (c && l && !u) {
						let { tr: e } = n.state, r = le("code_block", t);
						return e.replaceSelectionWith(r.create({ language: l })).setSelection(z.near(e.doc.resolve(Math.max(0, e.selection.from - 2)))).insertText(c.replace(/\r\n?/g, "\n")), n.dispatch(e), !0;
					}
					let d = u ? "" : s.getData("text/html");
					if (d.length === 0 && c.length === 0) return !1;
					if (d.length > 0 && i) return us(n, i);
					let f = C.fromSchema(t), p;
					if (d.length === 0) {
						let e = a(c);
						if (!e || typeof e == "string") return !1;
						p = at.fromSchema(t).serializeFragment(e.content);
					} else {
						let e = document.createElement("template");
						e.innerHTML = d, p = e.content.cloneNode(!0), e.remove();
					}
					return us(n, f.parseSlice(p));
				},
				clipboardTextSerializer: (n) => {
					let r = e.get(k);
					if (cs(n.content.toJSON())) return n.content.textBetween(0, n.content.size, "\n\n");
					let i = t.topNodeType.createAndFill(void 0, n.content);
					return i ? r(i) : "";
				}
			}
		});
	});
	return function(e, t) {
		return Object.assign(e, { meta: {
			package: "@milkdown/plugin-clipboard",
			...t
		} }), e;
	}(e, { displayName: "Prose<clipboard>" }), e;
})();
// node_modules/.pnpm/@milkdown+plugin-history@7.25.0/node_modules/@milkdown/plugin-history/lib/index.js
function fs(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/plugin-history",
		...t
	} }), e;
}
var ps = /* @__PURE__ */ (() => {
	let e = ln("Undo", () => () => dn);
	return fs(e, { displayName: "Command<undo>" }), e;
})(), ms = /* @__PURE__ */ (() => {
	let e = ln("Redo", () => () => un);
	return fs(e, { displayName: "Command<redo>" }), e;
})(), hs = /* @__PURE__ */ (() => {
	let e = B({}, "historyProviderConfig");
	return fs(e, { displayName: "Ctx<historyProviderConfig>" }), e;
})(), gs = /* @__PURE__ */ [
	hs,
	/* @__PURE__ */ (() => {
		let e = V((e) => fn(e.get(hs.key)));
		return fs(e, { displayName: "Ctx<historyProviderPlugin>" }), e;
	})(),
	/* @__PURE__ */ (() => {
		let e = cn("historyKeymap", {
			Undo: {
				shortcuts: "Mod-z",
				command: (e) => {
					let t = e.get(I);
					return () => t.call(ps.key);
				}
			},
			Redo: {
				shortcuts: ["Mod-y", "Shift-Mod-z"],
				command: (e) => {
					let t = e.get(I);
					return () => t.call(ms.key);
				}
			}
		});
		return fs(e.ctx, { displayName: "KeymapCtx<history>" }), fs(e.shortcuts, { displayName: "Keymap<history>" }), e;
	})(),
	ps,
	ms
].flat();
// node_modules/.pnpm/@milkdown+plugin-indent@7.25.0/node_modules/@milkdown/plugin-indent/lib/index.js
function _s(e, t) {
	let { doc: n, selection: r } = e;
	if (!n || !r || !(r instanceof z || r instanceof nt)) return e;
	let { to: i } = r, a = t.type === "space" ? Array(t.size).fill(" ").join("") : "	";
	return e.insertText(a, i);
}
var ec = /* @__PURE__ */ (() => {
	let e = B({
		type: "space",
		size: 2
	}, "indentConfig");
	return e.meta = {
		package: "@milkdown/plugin-indent",
		displayName: "Ctx<indentConfig>"
	}, e;
})(), tc = [ec, /* @__PURE__ */ (() => {
	let e = rn((e) => ({ Tab: (t, n) => {
		let r = e.get(ec.key), { tr: i } = t, a = _s(i, r);
		return a.docChanged ? (n?.(a), !0) : !1;
	} }));
	return e.meta = {
		package: "@milkdown/plugin-indent",
		displayName: "Shortcut<indent>"
	}, e;
})()], nc = /* @__PURE__ */ R({ debounce: 200 }, "listenerConfig"), rc = class {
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
}, ic = /* @__PURE__ */ R(new rc(), "listener"), ac = new P("MILKDOWN_LISTENER"), oc = /* @__PURE__ */ (() => {
	let e = (e) => (e.inject(ic, new rc()), e.inject(nc, { debounce: 200 }), async () => {
		await e.wait(pe);
		let t = e.get(ic), { listeners: n } = t, { debounce: r } = e.get(nc);
		n.beforeMount.forEach((t) => t(e)), await e.wait(he);
		let i = (e) => e ? se.getState(e) : void 0, a = (t, n) => e.get(et)(t, i(n)), o = null, s = null, c = null, l = null, u = null, d = null, f = [], p = () => {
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
		}, _ = r > 0 ? pn(g, r) : null, v = () => {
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
		}, S = new F({
			key: ac,
			view: (r) => (t.flusher = v, y = r.state, {
				update: (e) => {
					let t = [];
					try {
						x(e);
					} catch (e) {
						t.push(e);
					}
					try {
						let t = !e.isDestroyed && ac.get(e.state) === S;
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
		e.update(ot, (e) => e.concat(S)), await e.wait(rt), n.mounted.forEach((t) => t(e));
	});
	return e.meta = {
		package: "@milkdown/plugin-listener",
		displayName: "Listener"
	}, e;
})(), sc = /* @__PURE__ */ (() => {
	let e = B({
		shouldAppend: (e) => !(!e || ["heading", "paragraph"].includes(e.type.name)),
		getNode: (e) => e.schema.nodes.paragraph.create()
	}, "trailingConfig");
	return e.meta = {
		package: "@milkdown/plugin-trailing",
		displayName: "Ctx<trailingConfig>"
	}, e;
})(), cc = [sc, /* @__PURE__ */ (() => {
	let e = V((e) => {
		let t = new P("MILKDOWN_TRAILING"), { shouldAppend: n, getNode: r } = e.get(sc.key), i = new F({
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
function lc(e) {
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
var uc = async (e, t) => {
	let n = [];
	for (let t = 0; t < e.length; t++) {
		let r = e.item(t);
		r && r.type.includes("image") && n.push(r);
	}
	let { image: r } = t.nodes;
	if (!r) throw de("image");
	return (await Promise.all(n.map((e) => lc(e)))).map(({ alt: e, src: t }) => r.createAndFill({
		src: t,
		alt: e
	}));
}, dc = /* @__PURE__ */ (() => {
	let e = B({
		uploader: uc,
		enableHtmlFileUploader: !1,
		uploadWidgetFactory: (e, t) => {
			let n = document.createElement("span");
			return n.textContent = "Upload in progress...", D.widget(e, n, t);
		}
	}, "uploadConfig");
	return e.meta = {
		package: "@milkdown/plugin-upload",
		displayName: "Ctx<uploadConfig>"
	}, e;
})(), fc = [dc, /* @__PURE__ */ (() => {
	let e = V((e) => {
		let t = new P("MILKDOWN_UPLOAD"), n = (e, n) => {
			let r = t.getState(e);
			if (!r) return -1;
			let i = r.find(void 0, void 0, (e) => e.id === n);
			return i.length ? i[0]?.from ?? -1 : -1;
		}, r = (r, i, a) => {
			if (!a || a.length <= 0) return !1;
			let o = Symbol("upload symbol"), s = e.get(ne), { uploader: c, getInsertPos: l } = e.get(dc.key), { tr: u } = r.state, d = i instanceof DragEvent ? r.posAtCoords({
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
		return new F({
			key: t,
			state: {
				init() {
					return A.empty;
				},
				apply(t, n) {
					let r = n.map(t.mapping, t.doc), i = t.getMeta(this);
					if (!i) return r;
					if (i.add) {
						let { uploadWidgetFactory: n } = e.get(dc.key), a = n(i.add.pos, { id: i.add.id });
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
					let { enableHtmlFileUploader: i } = e.get(dc.key);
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
})()], pc = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(pc || {}), mc = R([], "FeaturesCtx"), hc = R({}, "CrepeCtx");
function gc(e) {
	return e.use("FeaturesCtx");
}
var _c = (e) => {
	throw TypeError(e);
}, el = (e, t, n) => t.has(e) || _c("Cannot " + n), q = (e, t, n) => (el(e, t, "read from private field"), n ? n.call(e) : t.get(e)), tl = (e, t, n) => t.has(e) ? _c("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), J = (e, t, n, r) => (el(e, t, "write to private field"), t.set(e, n), n), Y, nl, rl, il, al, ol, sl, cl, ll, ul, dl = class {
	constructor({ root: e, defaultValue: t = "", preserveSource: n = !1 } = {}) {
		tl(this, Y), tl(this, nl), tl(this, rl, !0), tl(this, il, null), tl(this, al, !1), tl(this, ol, !1), tl(this, sl, () => q(this, ol) || q(this, Y).status === ht.OnCreate), tl(this, cl, null), tl(this, ll, []), tl(this, ul, (e) => {
			let t = e.get(ic);
			J(this, cl, t);
			let n = q(this, ll);
			return J(this, ll, []), n.forEach((e) => e(t)), async () => {
				await e.wait(rt), J(this, al, !0);
				let n = q(this, il);
				J(this, il, null);
				try {
					n?.();
				} catch (e) {
					console.error("[Crepe]: The markdown could not be set.", e);
				}
				return () => {
					J(this, al, !1), q(this, cl) === t && J(this, cl, null);
				};
			};
		}), this.addFeature = (e, t) => (e(q(this, Y), t), this), this.create = async () => {
			let e = !q(this, ol), t;
			J(this, ol, !0);
			try {
				t = await q(this, Y).create();
			} catch (e) {
				throw J(this, il, null), J(this, ll, []), e;
			} finally {
				e && J(this, ol, !1);
			}
			return t;
		}, this.destroy = () => q(this, Y).destroy(), this.setReadonly = (e) => (J(this, rl, !e), q(this, Y).action((t) => {
			q(this, Y).status === ht.Created && t.get(N).setProps({ editable: () => !e });
		}), this), this.getMarkdown = () => q(this, Y).action(on()), this.setMarkdown = (e, t) => {
			let n = () => {
				q(this, Y).action(_t(e, t));
			}, { status: r } = q(this, Y);
			return r === ht.Created || r === ht.OnCreate && q(this, al) ? (J(this, il, null), n()) : q(this, sl).call(this) ? J(this, il, n) : q(this, Y).config((t) => {
				t.set(ge, e);
			}), this;
		}, this.on = (e) => {
			let { status: t } = q(this, Y);
			if (t === ht.Created) return q(this, Y).action((t) => e(t.get(ic))), this;
			if (q(this, sl).call(this)) {
				let n = t === ht.OnCreate ? q(this, cl) : null;
				return n ? e(n) : q(this, ll).push(e), this;
			}
			return q(this, Y).config((t) => {
				e(t.get(ic));
			}), this;
		}, J(this, nl, (typeof e == "string" ? document.querySelector(e) : e) ?? document.body), J(this, Y, ut.make().config((e) => {
			e.inject(hc, this), e.inject(mc, []);
		}).config((e) => {
			e.set(te, q(this, nl)), e.set(ge, t), e.set(ie, n), e.set(ue, { editable: () => q(this, rl) }), e.update(ec.key, (e) => ({
				...e,
				size: 4
			})), e.update(dc.key, (e) => ({
				...e,
				uploader: async (e, t, n) => {
					let r = gc(n).get().includes(pc.ImageBlock), i = r ? t.nodes["image-block"] : t.nodes.image;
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
		}).use(sr).use(oc).use(q(this, ul)).use(gs).use(tc).use(cc).use(ds).use(fc).use(o));
	}
	get editor() {
		return q(this, Y);
	}
	get readonly() {
		return !q(this, rl);
	}
};
Y = /* @__PURE__ */ new WeakMap(), nl = /* @__PURE__ */ new WeakMap(), rl = /* @__PURE__ */ new WeakMap(), il = /* @__PURE__ */ new WeakMap(), al = /* @__PURE__ */ new WeakMap(), ol = /* @__PURE__ */ new WeakMap(), sl = /* @__PURE__ */ new WeakMap(), cl = /* @__PURE__ */ new WeakMap(), ll = /* @__PURE__ */ new WeakMap(), ul = /* @__PURE__ */ new WeakMap();
function fl(e) {
	return e.nodeType === 1 && e.namespaceURI === "http://www.w3.org/1999/xhtml";
}
// node_modules/.pnpm/prosemirror-drop-indicator@0.1.4/node_modules/prosemirror-drop-indicator/dist/index.js
function pl(e) {
	let t = [[-1, e.state.doc]], n = [];
	for (; t.length > 0;) {
		let [r, i] = t.pop();
		if (r >= 0) {
			let t = e.nodeDOM(r);
			if (t && fl(t)) {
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
function ml(e, t) {
	let n = [], r, i, a = () => {
		let t = e.dom.getBoundingClientRect(), a = e.state.doc;
		return n && r && i && t.width === i.width && t.height === i.height && t.x === i.x && t.y === i.y && r.eq(a) ? n : (i = t, r = a, n = pl(e));
	}, o = (n, r) => {
		if (!e.editable || e.isDestroyed) return;
		let i = (e, t) => {
			let [r, i] = e, [a, o] = t;
			return gl(n, i) - gl(n, o) || r - a;
		}, o = a();
		o.sort(i), o = o.slice(0, 8);
		let s = o.find((n) => t?.({
			view: e,
			pos: n[0],
			event: r
		}) !== !1);
		if (!(s && _l(e, s[0]))) return s;
	}, s, c;
	return (e, t) => s && function(e, t) {
		return e[0] === t[0] && e[1] === t[1];
	}(s, e) ? c : (s = e, c = o(e, t));
}
function hl(e, t) {
	return Math.abs(e[0] - t[0]) + Math.abs(e[1] - t[1]);
}
function gl(e, t) {
	return Math.min(hl(e, [t[0], t[1]]), hl(e, [t[2], t[3]]));
}
function _l(e, t) {
	let n = e.dragging;
	if (!n) return;
	let { move: r } = n;
	if (!r) return;
	let i = e.state.selection;
	if (!(i instanceof lt)) return;
	let { from: a, to: o } = i;
	return a <= t && t <= o;
}
function eu(e) {
	let t;
	return new F({
		key: new P("prosemirror-drop-indicator"),
		view: (n) => (t = ml(n, e.onDrag), tu(n, t, e)),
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
			if (l && lt.isSelectable(r.content.firstChild) && d.nodeAfter && d.nodeAfter.sameMarkup(r.content.firstChild)) s.setSelection(new lt(d));
			else {
				let t = s.mapping.map(o);
				s.mapping.maps[s.mapping.maps.length - 1].forEach((e, n, r, i) => t = i), s.setSelection(function(e, t, n, r) {
					return e.someProp("createSelectionBetween", (r) => r(e, t, n)) || z.between(t, n, r);
				}(e, d, s.doc.resolve(t)));
			}
			return e.focus(), e.dispatch(s.setMeta("uiEvent", "drop")), !0;
		} }
	});
}
function tu(e, t, n) {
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
		} else c();
	};
	return r.addEventListener("dragover", l), r.addEventListener("dragend", c), r.addEventListener("drop", c), r.addEventListener("dragleave", c), { destroy: () => {
		r.removeEventListener("dragover", l), r.removeEventListener("dragend", c), r.removeEventListener("drop", c), r.removeEventListener("dragleave", c);
	} };
}
// node_modules/.pnpm/prosemirror-gapcursor@1.4.1/node_modules/prosemirror-gapcursor/dist/index.js
var X = class e extends fe {
	constructor(e) {
		super(e, e);
	}
	map(t, n) {
		let r = t.resolve(n.map(this.head));
		return e.valid(r) ? new e(r) : fe.near(r);
	}
	content() {
		return j.empty;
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
		return new nu(this.anchor);
	}
	static valid(e) {
		let t = e.parent;
		if (t.inlineContent || !iu(e) || !au(e)) return !1;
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
					if (a.isAtom && !a.isText && !lt.isSelectable(a)) {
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
X.prototype.visible = !1, X.findFrom = X.findGapCursorFrom, fe.jsonID("gapcursor", X);
var nu = class e {
	constructor(e) {
		this.pos = e;
	}
	map(t) {
		return new e(t.map(this.pos));
	}
	resolve(e) {
		let t = e.resolve(this.pos);
		return X.valid(t) ? new X(t) : fe.near(t);
	}
};
function ru(e) {
	return e.isAtom || e.spec.isolating || e.spec.createGapCursor;
}
function iu(e) {
	for (let t = e.depth; t >= 0; t--) {
		let n = e.index(t), r = e.node(t);
		if (n == 0) {
			if (r.type.spec.isolating) return !0;
		} else for (let e = r.child(n - 1);; e = e.lastChild) {
			if (e.childCount == 0 && !e.inlineContent || ru(e.type)) return !0;
			if (e.inlineContent) return !1;
		}
	}
	return !0;
}
function au(e) {
	for (let t = e.depth; t >= 0; t--) {
		let n = e.indexAfter(t), r = e.node(t);
		if (n == r.childCount) {
			if (r.type.spec.isolating) return !0;
		} else for (let e = r.child(n);; e = e.firstChild) {
			if (e.childCount == 0 && !e.inlineContent || ru(e.type)) return !0;
			if (e.inlineContent) return !1;
		}
	}
	return !0;
}
var ou = ee({
	ArrowLeft: su("horiz", -1),
	ArrowRight: su("horiz", 1),
	ArrowUp: su("vert", -1),
	ArrowDown: su("vert", 1)
});
function su(e, t) {
	let n = e == "vert" ? t > 0 ? "down" : "up" : t > 0 ? "right" : "left";
	return function(e, r, i) {
		let a = e.selection, o = t > 0 ? a.$to : a.$from, s = a.empty;
		if (a instanceof z) {
			if (!i.endOfTextblock(n) || o.depth == 0) return !1;
			s = !1, o = e.doc.resolve(t > 0 ? o.after() : o.before());
		}
		let c = X.findGapCursorFrom(o, t, s);
		return c ? (r && r(e.tr.setSelection(new X(c))), !0) : !1;
	};
}
function cu(e, t, n) {
	if (!e || !e.editable) return !1;
	let r = e.state.doc.resolve(t);
	if (!X.valid(r)) return !1;
	let i = e.posAtCoords({
		left: n.clientX,
		top: n.clientY
	});
	return i && i.inside > -1 && lt.isSelectable(e.state.doc.nodeAt(i.inside)) ? !1 : (e.dispatch(e.state.tr.setSelection(new X(r))), !0);
}
function lu(e, t) {
	if (t.inputType != "insertCompositionText" || !(e.state.selection instanceof X)) return !1;
	let { $from: n } = e.state.selection, r = n.parent.contentMatchAt(n.index()).findWrapping(e.state.schema.nodes.text);
	if (!r) return !1;
	let i = O.empty;
	for (let e = r.length - 1; e >= 0; e--) i = O.from(r[e].createAndFill(null, i));
	let a = e.state.tr.replace(n.pos, n.pos, new j(i, 0, 0));
	return a.setSelection(z.near(a.doc.resolve(n.pos + 1))), e.dispatch(a), !1;
}
function uu(e) {
	if (!(e.selection instanceof X)) return null;
	let t = document.createElement("div");
	return t.className = "ProseMirror-gapcursor", A.create(e.doc, [D.widget(e.selection.head, t, { key: "gapcursor" })]);
}
// node_modules/.pnpm/@milkdown+plugin-cursor@7.25.0/node_modules/@milkdown/plugin-cursor/lib/index.js
function du(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/plugin-cursor",
		...t
	} }), e;
}
var fu = /* @__PURE__ */ (() => {
	let e = B(null, "dropIndicatorState");
	return du(e, { displayName: "Ctx<dropIndicatorState>" }), e;
})(), pu = /* @__PURE__ */ (() => {
	let e = B({
		width: 2,
		color: !1,
		class: "milkdown-drop-indicator"
	}, "dropIndicatorConfig");
	return du(e, { displayName: "Ctx<dropIndicatorConfig>" }), e;
})(), mu = new P("MILKDOWN_DROP_INDICATOR_DOM");
function hu(e, t, n) {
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
var gu = /* @__PURE__ */ [
	/* @__PURE__ */ (() => {
		let e = V(() => new F({ props: {
			decorations: uu,
			createSelectionBetween(e, t, n) {
				return t.pos == n.pos && X.valid(n) ? new X(n) : null;
			},
			handleClick: cu,
			handleKeyDown: ou,
			handleDOMEvents: { beforeinput: lu }
		} }));
		return du(e, { displayName: "Prose<gapCursor>" }), e;
	})(),
	pu,
	fu,
	/* @__PURE__ */ (() => {
		let e = V((e) => new F({
			key: mu,
			view: (t) => {
				let n = e.get(pu.key), r = document.createElement("div");
				Object.assign(r.style, {
					position: "fixed",
					pointerEvents: "none",
					display: "none",
					backgroundColor: n.color,
					top: "0",
					left: "0"
				}), r.classList.add(n.class), r.classList.add("milkdown-drop-indicator"), t.dom.parentNode?.appendChild(r);
				let i = e.use(fu.key), a = (e) => {
					hu(r, e, n);
				};
				return i.on(a), { destroy: () => {
					i.off(a), r.remove();
				} };
			}
		}));
		return du(e, { displayName: "Prose<dropIndicatorDOM>" }), e;
	})(),
	/* @__PURE__ */ (() => {
		let e = V((e) => eu({
			onShow: (t) => {
				e.set(fu.key, t);
			},
			onHide: () => {
				e.set(fu.key, null);
			},
			onDrag: () => !0
		}));
		return du(e, { displayName: "Prose<dropIndicator>" }), e;
	})()
].flat();
// node_modules/.pnpm/prosemirror-virtual-cursor@0.4.2_prosemirror-model@1.25.12_prosemirror-state@1.4.4_prosemirror-view@1.42.8/node_modules/prosemirror-virtual-cursor/dist/index.js
function _u(e) {
	let t = e?.skipWarning ?? !1, n = typeof document > "u" ? null : document.createElement("div");
	return new F({
		key: ed,
		view: (e) => {
			t !== !0 && function(e, t) {
				for (let [n, r] of Object.entries(e.marks)) r.spec.inclusive === !1 && !t.includes(n) && console.warn(`[prosemirror-virtual-cursor] Virtual cursor does not work well with marks that have inclusive set to false. Please consider removing the inclusive option from the "${n}" mark or adding it to the "skipWarning" option.`);
			}(e.state.schema, t || []);
			let r = e.dom.ownerDocument;
			n ||= document.createElement("div");
			let i = n, a = () => {
				id(e, i);
			}, o;
			return window.ResizeObserver && (o = new window.ResizeObserver(() => a())).observe(e.dom), r.addEventListener("selectionchange", a), {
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
				if (t.altKey || t.ctrlKey || t.metaKey || t.shiftKey || t.isComposing || !["ArrowLeft", "ArrowRight"].includes(t.key) || !rd(n) || !n.empty) return !1;
				let r = n.$head, [i, a] = nd(r), o = e.state.storedMarks || r.marks();
				if (i && a && !re.sameSet(i, a)) {
					if (t.key === "ArrowLeft" && !re.sameSet(i, o)) return e.dispatch(e.state.tr.setStoredMarks(i)), !0;
					if (t.key === "ArrowRight" && !re.sameSet(a, o)) return e.dispatch(e.state.tr.setStoredMarks(a)), !0;
				}
				return t.key === "ArrowLeft" && r.textOffset === 1 ? (e.dispatch(e.state.tr.setSelection(z.create(e.state.doc, r.pos - 1)).setStoredMarks(r.marks())), !0) : t.key === "ArrowRight" && r.textOffset + 1 === r.parent.maybeChild(r.index())?.nodeSize && (e.dispatch(e.state.tr.setSelection(z.create(e.state.doc, r.pos + 1)).setStoredMarks(r.marks())), !0);
			},
			decorations: (e) => {
				if (n && rd(e.selection) && e.selection.empty) return A.create(e.doc, [D.widget(0, n, { key: "prosemirror-virtual-cursor" })]);
			},
			attributes: { class: "virtual-cursor-enabled" }
		}
	});
}
var ed = new P("prosemirror-virtual-cursor");
function td(e, t) {
	let n = window.getSelection();
	if (!n || !n.rangeCount) return null;
	let r = (n?.getRangeAt(0))?.cloneRange();
	if (!r) return null;
	r.collapse(t);
	let i = r.getClientRects(), a = i?.length ? i[i.length - 1] : null;
	return a?.height ? a : e.coordsAtPos(e.state.selection.head);
}
function nd(e) {
	let t = e.index(), n = e.parent.maybeChild(t), r = e.textOffset ? n : null;
	return !r && t > 0 && (r = e.parent.maybeChild(t - 1)), [r?.marks, n?.marks];
}
function rd(e) {
	return e && typeof e == "object" && "$cursor" in e;
}
function id(e, t) {
	if (!e || !e.dom || e.isDestroyed || !t) return;
	let { state: n, dom: r } = e, { selection: i } = n;
	if (!rd(i)) return;
	let a = td(e, i.$head === i.$from);
	if (!a) return t;
	let o = r.getBoundingClientRect(), s = "prosemirror-virtual-cursor", c = n.selection.$head, [l, u] = nd(c), d = n.storedMarks || c.marks();
	i.$cursor && l && u && d && !re.sameSet(l, u) && (re.sameSet(l, d) ? s += " prosemirror-virtual-cursor-left" : re.sameSet(u, d) && (s += " prosemirror-virtual-cursor-right")), t.className = s, function(e, t) {
		e.classList.remove(t), e.offsetWidth, e.classList.add(t);
	}(t, "prosemirror-virtual-cursor-animation"), t.style.height = `${a.bottom - a.top}px`, t.style.left = `${a.left - o.left}px`, t.style.top = `${a.top - o.top}px`;
}
R([], "FeaturesCtx"), R({}, "CrepeCtx");
var ad = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(ad || {}), od = (e, t) => {
	if (e.config(function(e) {
		return (t) => {
			t.use("FeaturesCtx").update((t) => t.includes(e) ? t : [...t, e]);
		};
	}(ad.Cursor)).config((e) => {
		e.update(pu.key, () => ({
			class: "crepe-drop-cursor",
			width: t?.width ?? 4,
			color: t?.color ?? !1
		}));
	}).use(gu), t?.virtual === !1) return;
	let n = _u({ skipWarning: ["inlineCode", "link"] });
	e.use(V(() => n));
};
R([], "FeaturesCtx"), R({}, "CrepeCtx");
var sd = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n    fill=\"none\"\n  >\n    <path\n      d=\"M9.00012 16.1998L5.50012 12.6998C5.11012 12.3098 4.49012 12.3098 4.10012 12.6998C3.71012 13.0898 3.71012 13.7098 4.10012 14.0998L8.29012 18.2898C8.68012 18.6798 9.31012 18.6798 9.70012 18.2898L20.3001 7.69982C20.6901 7.30982 20.6901 6.68982 20.3001 6.29982C19.9101 5.90982 19.2901 5.90982 18.9001 6.29982L9.00012 16.1998Z\"\n      fill=\"#817567\"\n    />\n  </svg>\n", cd = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    height=\"24px\"\n    viewBox=\"0 -960 960 960\"\n    width=\"24px\"\n    fill=\"none\"\n  >\n    <path\n      d=\"M360-240q-33 0-56.5-23.5T280-320v-480q0-33 23.5-56.5T360-880h360q33 0 56.5 23.5T800-800v480q0 33-23.5 56.5T720-240H360Zm0-80h360v-480H360v480ZM200-80q-33 0-56.5-23.5T120-160v-560h80v560h440v80H200Zm160-240v-480 480Z\"\n    />\n  </svg>\n", ld = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M14.06 9.02L14.98 9.94L5.92 19H5V18.08L14.06 9.02ZM17.66 3C17.41 3 17.15 3.1 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C18.17 3.09 17.92 3 17.66 3ZM14.06 6.19L3 17.25V21H6.75L17.81 9.94L14.06 6.19Z\"\n    />\n  </svg>\n", ud = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M7.30775 20.4997C6.81058 20.4997 6.385 20.3227 6.031 19.9687C5.677 19.6147 5.5 19.1892 5.5 18.692V5.99973H5.25C5.0375 5.99973 4.85942 5.92782 4.71575 5.78398C4.57192 5.64015 4.5 5.46198 4.5 5.24948C4.5 5.03682 4.57192 4.85873 4.71575 4.71523C4.85942 4.57157 5.0375 4.49973 5.25 4.49973H9C9 4.2549 9.08625 4.04624 9.25875 3.87374C9.43108 3.7014 9.63967 3.61523 9.8845 3.61523H14.1155C14.3603 3.61523 14.5689 3.7014 14.7413 3.87374C14.9138 4.04624 15 4.2549 15 4.49973H18.75C18.9625 4.49973 19.1406 4.57165 19.2843 4.71548C19.4281 4.85932 19.5 5.03748 19.5 5.24998C19.5 5.46265 19.4281 5.64073 19.2843 5.78423C19.1406 5.9279 18.9625 5.99973 18.75 5.99973H18.5V18.692C18.5 19.1892 18.323 19.6147 17.969 19.9687C17.615 20.3227 17.1894 20.4997 16.6923 20.4997H7.30775ZM17 5.99973H7V18.692C7 18.7818 7.02883 18.8556 7.0865 18.9132C7.14417 18.9709 7.21792 18.9997 7.30775 18.9997H16.6923C16.7821 18.9997 16.8558 18.9709 16.9135 18.9132C16.9712 18.8556 17 18.7818 17 18.692V5.99973ZM10.1543 16.9997C10.3668 16.9997 10.5448 16.9279 10.6885 16.7842C10.832 16.6404 10.9037 16.4622 10.9037 16.2497V8.74973C10.9037 8.53723 10.8318 8.35907 10.688 8.21523C10.5443 8.07157 10.3662 7.99973 10.1535 7.99973C9.941 7.99973 9.76292 8.07157 9.61925 8.21523C9.47575 8.35907 9.404 8.53723 9.404 8.74973V16.2497C9.404 16.4622 9.47583 16.6404 9.6195 16.7842C9.76333 16.9279 9.94158 16.9997 10.1543 16.9997ZM13.8465 16.9997C14.059 16.9997 14.2371 16.9279 14.3807 16.7842C14.5243 16.6404 14.596 16.4622 14.596 16.2497V8.74973C14.596 8.53723 14.5242 8.35907 14.3805 8.21523C14.2367 8.07157 14.0584 7.99973 13.8458 7.99973C13.6333 7.99973 13.4552 8.07157 13.3115 8.21523C13.168 8.35907 13.0962 8.53723 13.0962 8.74973V16.2497C13.0962 16.4622 13.1682 16.6404 13.312 16.7842C13.4557 16.9279 13.6338 16.9997 13.8465 16.9997Z\"\n    />\n  </svg>\n", dd = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(dd || {}), fd = (e, t) => {
	e.config(function(e) {
		return (t) => {
			t.use("FeaturesCtx").update((t) => t.includes(e) ? t : [...t, e]);
		};
	}(dd.LinkTooltip)).config(g).config((e) => {
		e.update(d.key, (e) => ({
			...e,
			linkIcon: t?.linkIcon ?? cd,
			editButton: t?.editButton ?? ld,
			removeButton: t?.removeButton ?? ud,
			confirmButton: t?.confirmButton ?? sd,
			inputPlaceholder: t?.inputPlaceholder ?? "Paste link...",
			onCopyLink: t?.onCopyLink ?? (() => {})
		}));
	}).use(m);
};
R([], "FeaturesCtx"), R({}, "CrepeCtx");
var pd = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(pd || {});
function md(e, t) {
	let { selection: n } = e;
	if (!n.empty) return null;
	let r = n.$anchor, i = r.parent;
	if (i.content.size > 0 || E((e) => e.type.name === "table")(r)) return null;
	let a = r.before();
	return D.node(a, a + i.nodeSize, {
		class: "crepe-placeholder",
		"data-placeholder": t
	});
}
var hd = B({
	text: "Please enter...",
	mode: "block"
}, "placeholderConfigCtx"), gd = V((e) => new F({
	key: new P("CREPE_PLACEHOLDER"),
	props: { decorations: (t) => {
		var n, r;
		if (e.get("CrepeCtx").readonly) return null;
		let i = e.get(hd.key);
		if (i.mode === "doc" && !((n = t.doc).childCount <= 1 && !n.firstChild?.content.size) || t.selection.$from.parent.type.name === "code_block" || (r = t.selection).$from.node(r.$from.depth - 1)?.type?.name === "list_item") return null;
		let a = md(t, i.text ?? "Please enter...");
		return a ? A.create(t.doc, [a]) : null;
	} }
})), _d = (e, t) => {
	e.config(function(e) {
		return (t) => {
			t.use("FeaturesCtx").update((t) => t.includes(e) ? t : [...t, e]);
		};
	}(pd.Placeholder)).config((e) => {
		t && e.update(hd.key, (e) => ({
			...e,
			...t
		}));
	}).use(gd).use(hd);
}, ef = Object.defineProperty, tf = Object.getOwnPropertySymbols, nf = Object.prototype.hasOwnProperty, rf = Object.prototype.propertyIsEnumerable, af = (e, t, n) => t in e ? ef(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, of = (e, t) => {
	for (var n in t ||= {}) nf.call(t, n) && af(e, n, t[n]);
	if (tf) for (var n of tf(t)) rf.call(t, n) && af(e, n, t[n]);
	return e;
};
function sf(e, t) {
	return Object.assign(e, { meta: of({ package: "@milkdown/components" }, t) }), e;
}
var cf = Object.defineProperty, lf = Object.getOwnPropertySymbols, uf = Object.prototype.hasOwnProperty, df = Object.prototype.propertyIsEnumerable, ff = (e, t, n) => t in e ? cf(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, pf = B(((e, t) => {
	for (var n in t ||= {}) uf.call(t, n) && ff(e, n, t[n]);
	if (lf) for (var n of lf(t)) df.call(t, n) && ff(e, n, t[n]);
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
sf(pf, {
	displayName: "Config<table-block>",
	group: "TableBlock"
});
function mf({ icon: e, class: t, onClick: n }) {
	return /* @__PURE__ */ U("span", {
		class: ai("milkdown-icon", t),
		onPointerdown: n,
		innerHTML: e ? ui.sanitize(e.trim()) : void 0
	});
}
mf.props = {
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
function hf(e) {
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
function gf(e) {
	for (; e.firstChild;) e.removeChild(e.firstChild);
}
function _f(e, t, n, r, i) {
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
function ep(e, t) {
	return (n) => {
		rp(e, n, t, (t) => {
			np("y", n, t, e);
			let { preview: r, content: i, previewRoot: a } = t;
			gf(a);
			let { hoverIndex: o } = e, [s] = o.value;
			_f("y", r, a, i, s);
		});
	};
}
function tp(e, t) {
	return (n) => {
		rp(e, n, t, (t) => {
			np("x", n, t, e);
			let { preview: r, content: i, previewRoot: a } = t, { hoverIndex: o } = e, [s, c] = o.value;
			gf(a), _f("x", r, a, i, c);
		});
	};
}
function np(e, t, n, r) {
	let { xHandle: i, yHandle: a, colHandle: o, rowHandle: s, preview: c } = n;
	i.dataset.displayType = e === "y" ? "indicator" : "none", a.dataset.displayType = e === "x" ? "indicator" : "none", e === "y" ? (o.dataset.show = "false", ip(s)) : (s.dataset.show = "false", ip(o));
	let { hoverIndex: l, dragInfo: u } = r, [d, f] = l.value;
	u.value = {
		startCoords: [t.clientX, t.clientY],
		startIndex: e === "y" ? d : f,
		endIndex: e === "y" ? d : f,
		type: e === "y" ? "row" : "col"
	}, c.dataset.direction = e === "y" ? "vertical" : "horizontal";
}
function rp(e, t, n, r) {
	if (!n?.get(N)?.editable) return;
	t.stopPropagation(), t.dataTransfer && (t.dataTransfer.effectAllowed = "move");
	let i = hf(e);
	i && requestAnimationFrame(() => {
		r(i);
	});
}
function ip(e) {
	var t;
	(t = e.querySelector(".button-group")) == null || t.setAttribute("data-show", "false");
}
function ap(e, t) {
	for (let n = 0; n < e.childCount; n++) if (e.child(n) === t) return n;
	return -1;
}
function op(e, t) {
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
		let o = ["table_cell", "table_header"], s = ["table_row", "table_header_row"], c = o.includes(a.type.name) ? a : E((e) => o.includes(e.type.name))(i)?.node, l = E((e) => s.includes(e.type.name))(i)?.node, u = E((e) => e.type.name === "table")(i)?.node;
		if (!c || !l || !u) return;
		let d = ap(l, c);
		return [ap(u, l), d];
	} catch {}
}
function sp(e, [t, n]) {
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
function cp(e, t, n) {
	if (!n || !t) return;
	let { selection: r } = t.state;
	if (!(r instanceof mr)) return;
	let { $from: i } = r, a = hr(i);
	if (a && a.node === n) {
		if (r.isColSelection()) {
			let { $head: t } = r;
			lp({
				refs: e,
				index: [0, t.index(t.depth - 1)],
				before: (e) => {
					var t;
					(t = e.querySelector(".button-group")) == null || t.setAttribute("data-show", "true");
				}
			});
		} else if (r.isRowSelection()) {
			let { $head: t } = r, n = E((e) => e.type.name === "table_row" || e.type.name === "table_header_row")(t);
			if (!n) return;
			let i = ap(a.node, n.node);
			up({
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
function lp({ refs: e, index: t, before: n, after: r }) {
	let { contentWrapperRef: i, colHandleRef: a, hoverIndex: o } = e, s = a.value;
	if (!s) return;
	o.value = t;
	let c = sp(i, t);
	if (!c) return;
	let { headerCol: l } = c;
	s.dataset.show = "true", n && n(s), ii(l, s, { placement: "top" }).then(({ x: e, y: t }) => {
		Object.assign(s.style, {
			left: `${e}px`,
			top: `${t}px`
		}), r && r(s);
	}).catch(console.error);
}
function up({ refs: e, index: t, before: n, after: r }) {
	let { contentWrapperRef: i, rowHandleRef: a, hoverIndex: o } = e, s = a.value;
	if (!s) return;
	o.value = t;
	let c = sp(i, t);
	if (!c) return;
	let { row: l } = c;
	s.dataset.show = "true", n && n(s), ii(l, s, { placement: "left" }).then(({ x: e, y: t }) => {
		Object.assign(s.style, {
			left: `${e}px`,
			top: `${t}px`
		}), r && r(s);
	}).catch(console.error);
}
function dp(e, t, n) {
	let r = n === "x" ? "left" : "top", i = n === "x" ? "right" : "bottom", a = e.length - 1, o = e.findIndex((e, n) => {
		let o = e.getBoundingClientRect(), s = o[r], c = o[i];
		return s <= t && t <= c || n === a && t > c || n === 0 && t < s;
	}), s = e[o];
	return s ? [s, o] : void 0;
}
function fp(e) {
	return mn((t) => {
		let n = hf(e);
		if (!n) return;
		let { preview: r, content: i, contentRoot: a, xHandle: o, yHandle: s } = n, { dragInfo: c, hoverIndex: l } = e;
		if (r.dataset.show === "false") return;
		let u = sp(e.contentWrapperRef, l.value);
		if (!u || !a.querySelector("tr")) return;
		let d = c.value;
		if (!d || !a.offsetParent) return;
		let f = a.offsetParent.offsetTop, p = a.offsetParent.offsetLeft;
		if (d.type === "col") {
			let e = u.col.getBoundingClientRect().width, { left: n, width: o } = a.getBoundingClientRect(), c = p - n, l = t.clientX + c - e / 2, [m] = d.startCoords, h = m < t.clientX ? "right" : "left";
			r.style.top = `${f}px`;
			let g = l < n + c - 20 ? n + c - 20 : l > n + o + c - e + 20 ? n + o + c - e + 20 : l;
			r.style.left = `${g}px`;
			let _ = function(e, t) {
				let n = e.querySelector("tr");
				if (n) return dp(Array.from(n.children), t, "x");
			}(a, t.clientX);
			if (_) {
				let [e, t] = _, n = s.getBoundingClientRect().width, r = i.getBoundingClientRect();
				d.endIndex = t, ii(e, s, {
					placement: h === "left" ? "left" : "right",
					middleware: [ti(h === "left" ? -1 * n : 0)]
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
			let v = function(e, t) {
				return dp(Array.from(e.querySelectorAll("tr")), t, "y");
			}(a, t.clientY);
			if (v) {
				let [e, t] = v, n = o.getBoundingClientRect().height, r = i.getBoundingClientRect();
				d.endIndex = t, ii(e, o, {
					placement: g === "up" ? "top" : "bottom",
					middleware: [ti(g === "up" ? -1 * n : 0)]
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
function pp(e, n, r) {
	let { dragPreviewRef: i, yLineHandleRef: a, xLineHandleRef: o, dragInfo: l } = e, d = ep(e, n), f = tp(e, n), p = () => {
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
		let h = n.get(I), g = {
			from: m.startIndex,
			to: m.endIndex,
			pos: (r?.() ?? 0) + 1
		};
		m.type === "col" ? (h.call(s.key, {
			pos: g.pos,
			index: m.startIndex
		}), h.call(u.key, g), lp({
			refs: e,
			index: [0, m.endIndex]
		})) : (h.call(t.key, {
			pos: g.pos,
			index: m.startIndex
		}), h.call(c.key, g), up({
			refs: e,
			index: [m.endIndex, 0]
		})), requestAnimationFrame(() => {
			n.get(N).focus();
		});
	}, h = fp(e);
	return oi(() => {
		window.addEventListener("dragover", h), window.addEventListener("dragend", p), window.addEventListener("drop", m);
	}), ri(() => {
		window.removeEventListener("dragover", h), window.removeEventListener("dragend", p), window.removeEventListener("drop", m);
	}), {
		dragRow: d,
		dragCol: f
	};
}
function mp(e, r, a) {
	let { xLineHandleRef: o, contentWrapperRef: c, colHandleRef: l, rowHandleRef: u, hoverIndex: d, lineHoverIndex: p } = e;
	return {
		onAddRow: () => {
			if (!r) return;
			let e = o.value;
			if (!e) return;
			let [n] = p.value;
			if (n < 0 || !r.get(N).editable) return;
			let s = Array.from(c.value?.querySelectorAll("tr") ?? []), l = r.get(I), u = (a?.() ?? 0) + 1;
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
			if (t < 0 || !r.get(N).editable) return;
			let i = Array.from(c.value?.querySelector("tr")?.children ?? []), l = r.get(I), u = (a?.() ?? 0) + 1;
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
			let [e, t] = d.value, n = r.get(I), i = (a?.() ?? 0) + 1;
			n.call(s.key, {
				pos: i,
				index: t
			});
			let o = l.value?.querySelector(".button-group");
			o && (o.dataset.show = o.dataset.show === "true" ? "false" : "true");
		},
		selectRow: () => {
			if (!r) return;
			let [e, n] = d.value, i = r.get(I), o = (a?.() ?? 0) + 1;
			i.call(t.key, {
				pos: o,
				index: e
			});
			let s = u.value?.querySelector(".button-group");
			s && e > 0 && (s.dataset.show = s.dataset.show === "true" ? "false" : "true");
		},
		deleteSelected: (e) => {
			r && r.get(N).editable && (e.preventDefault(), e.stopPropagation(), r.get(I).call(_.key), requestAnimationFrame(() => {
				r.get(N).focus();
			}));
		},
		onAlign: (e) => (t) => {
			r && r.get(N).editable && (t.preventDefault(), t.stopPropagation(), r.get(I).call(v.key, e), requestAnimationFrame(() => {
				r.get(N).focus();
			}));
		}
	};
}
function hp(e, t) {
	return mn((n) => {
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
		let h = op(n, t);
		if (!h) return;
		let g = sp(r, h);
		if (!g) return;
		let [_, v] = h, y = g.col.getBoundingClientRect(), b = Math.abs(n.clientX - y.left) < 8, x = Math.abs(y.right - n.clientX) < 8, S = Math.abs(n.clientY - y.top) < 8, C = Math.abs(y.bottom - n.clientY) < 8, ee = b || x || S || C, w = p.querySelector(".button-group"), T = m.querySelector(".button-group");
		if (w && (w.dataset.show = "false"), T && (T.dataset.show = "false"), ee) {
			let e = f.getBoundingClientRect();
			p.dataset.show = "false", m.dataset.show = "false", d.dataset.displayType = "tool", u.dataset.displayType = "tool";
			let t = u.getBoundingClientRect().width, n = d.getBoundingClientRect().height;
			b || x ? (l.value[1] = b ? v : v + 1, ii(g.col, u, {
				placement: b ? "left" : "right",
				middleware: [ti(b ? -1 * t : 0)]
			}).then(({ x: t }) => {
				u.dataset.show = "true", Object.assign(u.style, {
					height: `${e.height}px`,
					left: `${t}px`
				});
			}).catch(console.error)) : u.dataset.show = "false", h[0] !== 0 && (S || C) ? (l.value[0] = S ? _ : _ + 1, ii(g.row, d, {
				placement: S ? "top" : "bottom",
				middleware: [ti(S ? -1 * n : 0)]
			}).then(({ y: t }) => {
				d.dataset.show = "true", Object.assign(d.style, {
					width: `${e.width}px`,
					top: `${t}px`
				});
			}).catch(console.error)) : d.dataset.show = "false";
		} else l.value = [-1, -1], u.dataset.show = "false", d.dataset.show = "false", p.dataset.show = "true", m.dataset.show = "true", up({
			refs: e,
			index: h
		}), lp({
			refs: e,
			index: h
		}), c.value = h;
	}, 20);
}
function gp(e) {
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
var _p = ci({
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
		}, { pointerLeave: h, pointerMove: g } = function(e, t) {
			return {
				pointerMove: hp(e, t),
				pointerLeave: gp(e)
			};
		}(m, e), { dragRow: _, dragCol: v } = pp(m, n, r), { onAddRow: y, onAddCol: b, selectCol: x, selectRow: S, deleteSelected: C, onAlign: ee } = mp(m, n, r);
		return oi(() => {
			requestAnimationFrame(() => {
				e.editable && cp(m, e, t.value);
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
		}, /* @__PURE__ */ U(mf, { icon: i.renderButton("col_drag_handle") }), /* @__PURE__ */ U("div", {
			"data-show": "false",
			class: "button-group",
			onPointermove: (e) => e.stopPropagation()
		}, /* @__PURE__ */ U("button", {
			type: "button",
			onPointerdown: ee("left")
		}, /* @__PURE__ */ U(mf, { icon: i.renderButton("align_col_left") })), /* @__PURE__ */ U("button", {
			type: "button",
			onPointerdown: ee("center")
		}, /* @__PURE__ */ U(mf, { icon: i.renderButton("align_col_center") })), /* @__PURE__ */ U("button", {
			type: "button",
			onPointerdown: ee("right")
		}, /* @__PURE__ */ U(mf, { icon: i.renderButton("align_col_right") })), /* @__PURE__ */ U("button", {
			type: "button",
			onPointerdown: C
		}, /* @__PURE__ */ U(mf, { icon: i.renderButton("delete_col") })))), /* @__PURE__ */ U("div", {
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
		}, /* @__PURE__ */ U(mf, { icon: i.renderButton("row_drag_handle") }), /* @__PURE__ */ U("div", {
			"data-show": "false",
			class: "button-group",
			onPointermove: (e) => e.stopPropagation()
		}, /* @__PURE__ */ U("button", {
			type: "button",
			onPointerdown: C
		}, /* @__PURE__ */ U(mf, { icon: i.renderButton("delete_row") })))), /* @__PURE__ */ U("div", {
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
		}, /* @__PURE__ */ U(mf, { icon: i.renderButton("add_row") }))), /* @__PURE__ */ U("div", {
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
		}, /* @__PURE__ */ U(mf, { icon: i.renderButton("add_col") }))), /* @__PURE__ */ U("table", {
			ref: s,
			class: "children"
		})));
	}
}), em = (e) => {
	throw TypeError(e);
}, tm = (e, t, n) => t.has(e) || em("Cannot " + n), nm = (e, t, n) => t.has(e) ? em("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), rm = (e, t, n) => (tm(e, t, "access private method"), n), im, am, om = class {
	constructor(e, t, n, r) {
		this.ctx = e, this.node = t, this.view = n, this.getPos = r, nm(this, im);
		let i = document.createElement("div");
		i.className = "milkdown-table-block";
		let a = document.createElement("tbody");
		this.contentDOM = a, a.setAttribute("data-content-dom", "true"), a.classList.add("content-dom"), this.nodeRef = li(t);
		let o = si(_p, {
			view: n,
			ctx: e,
			getPos: r,
			config: e.get(pf.key),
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
		let { selectCellOnClick: n = !0 } = this.ctx.get(pf.key);
		return n && t.closest("th, td") ? rm(this, im, am).call(this, e) : !1;
	}
	ignoreMutation(e) {
		return !this.dom || !this.contentDOM ? !0 : e.type === "selection" ? !1 : this.contentDOM === e.target && e.type === "attributes" || !this.contentDOM.contains(e.target);
	}
	destroy() {
		this.app.unmount(), this.dom.remove(), this.contentDOM.remove();
	}
};
im = /* @__PURE__ */ new WeakSet(), am = function(e) {
	let t = this.view;
	if (!t.editable) return !1;
	let { state: n } = t, r = t.posAtCoords({
		left: e.clientX,
		top: e.clientY
	});
	if (!r) return !1;
	let i = n.doc.resolve(r.inside), a = E((e) => e.type.name === "table_cell" || e.type.name === "table_header")(i);
	if (!a || n.selection instanceof z && E((e) => e.type.name === "table_cell" || e.type.name === "table_header")(n.selection.$from)?.node === a.node) return !1;
	let { from: o, to: s } = a, c = lt.create(n.doc, o + 1);
	if (n.selection.eq(c)) return !1;
	let l = () => {
		let e = t.state;
		if (e.doc !== n.doc) return;
		let { selection: r } = e, i = r instanceof z && r.from > o && r.to < s;
		(r.eq(n.selection) || i) && t.dispatch(e.tr.setSelection(c).scrollIntoView());
	};
	return n.selection instanceof mr ? setTimeout(l, 20) : requestAnimationFrame(l), !0;
};
var sm = sn(r.node, (e) => (t, n, r) => new om(e, t, n, r));
sf(sm, {
	displayName: "NodeView<table-block>",
	group: "TableBlock"
});
var cm = [pf, sm];
R([], "FeaturesCtx"), R({}, "CrepeCtx");
var lm = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M4.25 20.5C4.0375 20.5 3.85942 20.4281 3.71575 20.2843C3.57192 20.1404 3.5 19.9622 3.5 19.7498C3.5 19.5371 3.57192 19.359 3.71575 19.2155C3.85942 19.0718 4.0375 19 4.25 19H19.75C19.9625 19 20.1406 19.0719 20.2843 19.2158C20.4281 19.3596 20.5 19.5378 20.5 19.7502C20.5 19.9629 20.4281 20.141 20.2843 20.2845C20.1406 20.4282 19.9625 20.5 19.75 20.5H4.25ZM8.25 16.625C8.0375 16.625 7.85942 16.5531 7.71575 16.4093C7.57192 16.2654 7.5 16.0872 7.5 15.8748C7.5 15.6621 7.57192 15.484 7.71575 15.3405C7.85942 15.1968 8.0375 15.125 8.25 15.125H15.75C15.9625 15.125 16.1406 15.1969 16.2843 15.3408C16.4281 15.4846 16.5 15.6628 16.5 15.8753C16.5 16.0879 16.4281 16.266 16.2843 16.4095C16.1406 16.5532 15.9625 16.625 15.75 16.625H8.25ZM4.25 12.75C4.0375 12.75 3.85942 12.6781 3.71575 12.5343C3.57192 12.3904 3.5 12.2122 3.5 11.9998C3.5 11.7871 3.57192 11.609 3.71575 11.4655C3.85942 11.3218 4.0375 11.25 4.25 11.25H19.75C19.9625 11.25 20.1406 11.3219 20.2843 11.4658C20.4281 11.6096 20.5 11.7878 20.5 12.0003C20.5 12.2129 20.4281 12.391 20.2843 12.5345C20.1406 12.6782 19.9625 12.75 19.75 12.75H4.25ZM8.25 8.875C8.0375 8.875 7.85942 8.80308 7.71575 8.65925C7.57192 8.51542 7.5 8.33725 7.5 8.12475C7.5 7.91208 7.57192 7.734 7.71575 7.5905C7.85942 7.44683 8.0375 7.375 8.25 7.375H15.75C15.9625 7.375 16.1406 7.44692 16.2843 7.59075C16.4281 7.73458 16.5 7.91275 16.5 8.12525C16.5 8.33792 16.4281 8.516 16.2843 8.6595C16.1406 8.80317 15.9625 8.875 15.75 8.875H8.25ZM4.25 5C4.0375 5 3.85942 4.92808 3.71575 4.78425C3.57192 4.64042 3.5 4.46225 3.5 4.24975C3.5 4.03708 3.57192 3.859 3.71575 3.7155C3.85942 3.57183 4.0375 3.5 4.25 3.5H19.75C19.9625 3.5 20.1406 3.57192 20.2843 3.71575C20.4281 3.85958 20.5 4.03775 20.5 4.25025C20.5 4.46292 20.4281 4.641 20.2843 4.7845C20.1406 4.92817 19.9625 5 19.75 5H4.25Z\"\n    />\n  </svg>\n", um = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M4.25 20.5C4.0375 20.5 3.85942 20.4281 3.71575 20.2843C3.57192 20.1404 3.5 19.9622 3.5 19.7498C3.5 19.5371 3.57192 19.359 3.71575 19.2155C3.85942 19.0718 4.0375 19 4.25 19H19.75C19.9625 19 20.1406 19.0719 20.2843 19.2158C20.4281 19.3596 20.5 19.5378 20.5 19.7502C20.5 19.9629 20.4281 20.141 20.2843 20.2845C20.1406 20.4282 19.9625 20.5 19.75 20.5H4.25ZM4.25 16.625C4.0375 16.625 3.85942 16.5531 3.71575 16.4093C3.57192 16.2654 3.5 16.0872 3.5 15.8748C3.5 15.6621 3.57192 15.484 3.71575 15.3405C3.85942 15.1968 4.0375 15.125 4.25 15.125H13.75C13.9625 15.125 14.1406 15.1969 14.2843 15.3408C14.4281 15.4846 14.5 15.6628 14.5 15.8753C14.5 16.0879 14.4281 16.266 14.2843 16.4095C14.1406 16.5532 13.9625 16.625 13.75 16.625H4.25ZM4.25 12.75C4.0375 12.75 3.85942 12.6781 3.71575 12.5343C3.57192 12.3904 3.5 12.2122 3.5 11.9998C3.5 11.7871 3.57192 11.609 3.71575 11.4655C3.85942 11.3218 4.0375 11.25 4.25 11.25H19.75C19.9625 11.25 20.1406 11.3219 20.2843 11.4658C20.4281 11.6096 20.5 11.7878 20.5 12.0003C20.5 12.2129 20.4281 12.391 20.2843 12.5345C20.1406 12.6782 19.9625 12.75 19.75 12.75H4.25ZM4.25 8.875C4.0375 8.875 3.85942 8.80308 3.71575 8.65925C3.57192 8.51542 3.5 8.33725 3.5 8.12475C3.5 7.91208 3.57192 7.734 3.71575 7.5905C3.85942 7.44683 4.0375 7.375 4.25 7.375H13.75C13.9625 7.375 14.1406 7.44692 14.2843 7.59075C14.4281 7.73458 14.5 7.91275 14.5 8.12525C14.5 8.33792 14.4281 8.516 14.2843 8.6595C14.1406 8.80317 13.9625 8.875 13.75 8.875H4.25ZM4.25 5C4.0375 5 3.85942 4.92808 3.71575 4.78425C3.57192 4.64042 3.5 4.46225 3.5 4.24975C3.5 4.03708 3.57192 3.859 3.71575 3.7155C3.85942 3.57183 4.0375 3.5 4.25 3.5H19.75C19.9625 3.5 20.1406 3.57192 20.2843 3.71575C20.4281 3.85958 20.5 4.03775 20.5 4.25025C20.5 4.46292 20.4281 4.641 20.2843 4.7845C20.1406 4.92817 19.9625 5 19.75 5H4.25Z\"\n    />\n  </svg>\n", dm = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M4.25 5C4.0375 5 3.85942 4.92808 3.71575 4.78425C3.57192 4.64042 3.5 4.46225 3.5 4.24975C3.5 4.03708 3.57192 3.859 3.71575 3.7155C3.85942 3.57183 4.0375 3.5 4.25 3.5H19.75C19.9625 3.5 20.1406 3.57192 20.2843 3.71575C20.4281 3.85958 20.5 4.03775 20.5 4.25025C20.5 4.46292 20.4281 4.641 20.2843 4.7845C20.1406 4.92817 19.9625 5 19.75 5H4.25ZM10.25 8.875C10.0375 8.875 9.85942 8.80308 9.71575 8.65925C9.57192 8.51542 9.5 8.33725 9.5 8.12475C9.5 7.91208 9.57192 7.734 9.71575 7.5905C9.85942 7.44683 10.0375 7.375 10.25 7.375H19.75C19.9625 7.375 20.1406 7.44692 20.2843 7.59075C20.4281 7.73458 20.5 7.91275 20.5 8.12525C20.5 8.33792 20.4281 8.516 20.2843 8.6595C20.1406 8.80317 19.9625 8.875 19.75 8.875H10.25ZM4.25 12.75C4.0375 12.75 3.85942 12.6781 3.71575 12.5343C3.57192 12.3904 3.5 12.2122 3.5 11.9998C3.5 11.7871 3.57192 11.609 3.71575 11.4655C3.85942 11.3218 4.0375 11.25 4.25 11.25H19.75C19.9625 11.25 20.1406 11.3219 20.2843 11.4658C20.4281 11.6096 20.5 11.7878 20.5 12.0003C20.5 12.2129 20.4281 12.391 20.2843 12.5345C20.1406 12.6782 19.9625 12.75 19.75 12.75H4.25ZM10.25 16.625C10.0375 16.625 9.85942 16.5531 9.71575 16.4093C9.57192 16.2654 9.5 16.0872 9.5 15.8748C9.5 15.6621 9.57192 15.484 9.71575 15.3405C9.85942 15.1968 10.0375 15.125 10.25 15.125H19.75C19.9625 15.125 20.1406 15.1969 20.2843 15.3408C20.4281 15.4846 20.5 15.6628 20.5 15.8753C20.5 16.0879 20.4281 16.266 20.2843 16.4095C20.1406 16.5532 19.9625 16.625 19.75 16.625H10.25ZM4.25 20.5C4.0375 20.5 3.85942 20.4281 3.71575 20.2843C3.57192 20.1404 3.5 19.9622 3.5 19.7498C3.5 19.5371 3.57192 19.359 3.71575 19.2155C3.85942 19.0718 4.0375 19 4.25 19H19.75C19.9625 19 20.1406 19.0719 20.2843 19.2158C20.4281 19.3596 20.5 19.5378 20.5 19.7502C20.5 19.9629 20.4281 20.141 20.2843 20.2845C20.1406 20.4282 19.9625 20.5 19.75 20.5H4.25Z\"\n    />\n  </svg>\n", fm = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"16\"\n    height=\"16\"\n    viewBox=\"0 0 16 16\"\n  >\n    <path\n      d=\"M3.5 9.83366C3.35833 9.83366 3.23961 9.78571 3.14383 9.68983C3.04794 9.59394 3 9.47516 3 9.33349C3 9.19171 3.04794 9.07299 3.14383 8.97733C3.23961 8.88155 3.35833 8.83366 3.5 8.83366H12.5C12.6417 8.83366 12.7604 8.8816 12.8562 8.97749C12.9521 9.07338 13 9.19216 13 9.33383C13 9.4756 12.9521 9.59433 12.8562 9.68999C12.7604 9.78577 12.6417 9.83366 12.5 9.83366H3.5ZM3.5 7.16699C3.35833 7.16699 3.23961 7.11905 3.14383 7.02316C3.04794 6.92727 3 6.80849 3 6.66683C3 6.52505 3.04794 6.40633 3.14383 6.31066C3.23961 6.21488 3.35833 6.16699 3.5 6.16699H12.5C12.6417 6.16699 12.7604 6.21494 12.8562 6.31083C12.9521 6.40671 13 6.52549 13 6.66716C13 6.80894 12.9521 6.92766 12.8562 7.02333C12.7604 7.1191 12.6417 7.16699 12.5 7.16699H3.5Z\"\n    />\n  </svg>\n", pm = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M18 13H13V18C13 18.55 12.55 19 12 19C11.45 19 11 18.55 11 18V13H6C5.45 13 5 12.55 5 12C5 11.45 5.45 11 6 11H11V6C11 5.45 11.45 5 12 5C12.55 5 13 5.45 13 6V11H18C18.55 11 19 11.45 19 12C19 12.55 18.55 13 18 13Z\"\n    />\n  </svg>\n", mm = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M7.30775 20.4997C6.81058 20.4997 6.385 20.3227 6.031 19.9687C5.677 19.6147 5.5 19.1892 5.5 18.692V5.99973H5.25C5.0375 5.99973 4.85942 5.92782 4.71575 5.78398C4.57192 5.64015 4.5 5.46198 4.5 5.24948C4.5 5.03682 4.57192 4.85873 4.71575 4.71523C4.85942 4.57157 5.0375 4.49973 5.25 4.49973H9C9 4.2549 9.08625 4.04624 9.25875 3.87374C9.43108 3.7014 9.63967 3.61523 9.8845 3.61523H14.1155C14.3603 3.61523 14.5689 3.7014 14.7413 3.87374C14.9138 4.04624 15 4.2549 15 4.49973H18.75C18.9625 4.49973 19.1406 4.57165 19.2843 4.71548C19.4281 4.85932 19.5 5.03748 19.5 5.24998C19.5 5.46265 19.4281 5.64073 19.2843 5.78423C19.1406 5.9279 18.9625 5.99973 18.75 5.99973H18.5V18.692C18.5 19.1892 18.323 19.6147 17.969 19.9687C17.615 20.3227 17.1894 20.4997 16.6923 20.4997H7.30775ZM17 5.99973H7V18.692C7 18.7818 7.02883 18.8556 7.0865 18.9132C7.14417 18.9709 7.21792 18.9997 7.30775 18.9997H16.6923C16.7821 18.9997 16.8558 18.9709 16.9135 18.9132C16.9712 18.8556 17 18.7818 17 18.692V5.99973ZM10.1543 16.9997C10.3668 16.9997 10.5448 16.9279 10.6885 16.7842C10.832 16.6404 10.9037 16.4622 10.9037 16.2497V8.74973C10.9037 8.53723 10.8318 8.35907 10.688 8.21523C10.5443 8.07157 10.3662 7.99973 10.1535 7.99973C9.941 7.99973 9.76292 8.07157 9.61925 8.21523C9.47575 8.35907 9.404 8.53723 9.404 8.74973V16.2497C9.404 16.4622 9.47583 16.6404 9.6195 16.7842C9.76333 16.9279 9.94158 16.9997 10.1543 16.9997ZM13.8465 16.9997C14.059 16.9997 14.2371 16.9279 14.3807 16.7842C14.5243 16.6404 14.596 16.4622 14.596 16.2497V8.74973C14.596 8.53723 14.5242 8.35907 14.3805 8.21523C14.2367 8.07157 14.0584 7.99973 13.8458 7.99973C13.6333 7.99973 13.4552 8.07157 13.3115 8.21523C13.168 8.35907 13.0962 8.53723 13.0962 8.74973V16.2497C13.0962 16.4622 13.1682 16.6404 13.312 16.7842C13.4557 16.9279 13.6338 16.9997 13.8465 16.9997Z\"\n    />\n  </svg>\n", hm = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(hm || {}), gm = (e, t) => {
	e.config(function(e) {
		return (t) => {
			t.use("FeaturesCtx").update((t) => t.includes(e) ? t : [...t, e]);
		};
	}(hm.Table)).config((e) => {
		e.update(pf.key, (e) => ({
			...e,
			selectCellOnClick: t?.selectCellOnClick ?? e.selectCellOnClick,
			renderButton: (e) => {
				switch (e) {
					case "add_row": return t?.addRowIcon ?? pm;
					case "add_col": return t?.addColIcon ?? pm;
					case "delete_row": return t?.deleteRowIcon ?? mm;
					case "delete_col": return t?.deleteColIcon ?? mm;
					case "align_col_left": return t?.alignLeftIcon ?? um;
					case "align_col_center": return t?.alignCenterIcon ?? lm;
					case "align_col_right": return t?.alignRightIcon ?? dm;
					case "col_drag_handle": return t?.colDragHandleIcon ?? fm;
					case "row_drag_handle": return t?.rowDragHandleIcon ?? fm;
				}
			}
		}));
	}).use(cm);
}, _m = new P("MILKDOWN_DIFF"), eh = /* @__PURE__ */ (() => {
	let e = ln("StartDiffReviewFromDoc", () => (e) => (t, n) => !e || e.type !== t.doc.type ? !1 : (n && n(t.tr.setMeta(_m, {
		type: "start",
		newDoc: e
	})), !0));
	return function(e, t) {
		return Object.assign(e, { meta: {
			package: "@milkdown/plugin-diff",
			...t
		} }), e;
	}(e, {
		displayName: "Command<startDiffReviewFromDoc>",
		group: "Diff"
	}), e;
})();
// node_modules/.pnpm/@milkdown+plugin-streaming@7.25.0/node_modules/@milkdown/plugin-streaming/lib/index.js
function th(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/plugin-streaming",
		...t
	} }), e;
}
var nh = /* @__PURE__ */ (() => {
	let e = B({
		throttleMs: 100,
		scrollFollow: !0,
		diffReviewOnEnd: !1,
		ignoreAttrs: {
			heading: ["id"],
			bullet_list: ["marker"],
			ordered_list: ["delimiter"]
		}
	}, "streamingConfig");
	return th(e, {
		displayName: "Ctx<streamingConfig>",
		group: "Streaming"
	}), e;
})();
function rh(e, t, n) {
	let r = dh(e.get(w), n);
	if (!r) return {
		tr: t,
		newDoc: null
	};
	let i = e.get(nh.key).ignoreAttrs, a = ce(t.doc, r, i ? { ignoreAttrs: i } : void 0);
	for (let e = a.length - 1; e >= 0; e--) {
		let n = a[e], i = r.slice(n.fromB, n.toB);
		t = t.replace(n.fromA, n.toA, i);
	}
	return {
		tr: t,
		newDoc: r
	};
}
function ih(e) {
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
function ah(e) {
	if (e.childCount === 0) return e;
	let t = e.lastChild;
	return t.type.name === "paragraph" && t.content.size === 0 ? e.cut(0, e.size - t.nodeSize) : e;
}
function oh(e, t, n) {
	let { insertPos: r, currentEndPos: i } = n, a = n.buffer.replace(/\r\n?/g, "\n");
	if (!a) return {
		tr: t,
		applied: !1,
		insertEndPos: i
	};
	let o = t.doc.content.size, s = Math.max(0, Math.min(r, o)), c = Math.max(s, Math.min(i, o)), l = t.doc.resolve(s), u = (e.get(nh.key).insertStrategy ?? ih)(l), d = {
		ctx: e,
		tr: t,
		buffer: a,
		from: s,
		to: c,
		resolved: l
	};
	switch (u.type) {
		case "plain-text": return sh(d, u.preserveNewlines ?? !1);
		case "split-block": return ph(d);
		case "block": return mh(d);
	}
}
function sh({ tr: e, buffer: t, from: n, to: r }, i) {
	let a = i ? t : t.replace(/\n/g, " "), o = e.doc.type.schema.text(a);
	return e = e.replaceWith(n, r, o), {
		tr: e,
		applied: !0,
		insertEndPos: n + a.length
	};
}
var ch = /[*_~`[\\<]|https?:\/\/|www\.|[\w.+-]@\w|&[a-zA-Z#]/, lh = /\$(?!\s)(?:[^$\n]*[^\s$])?\$(?!\d)/, uh = /:[\w+-]+:/;
function dh(e, t) {
	try {
		return e(t) ?? null;
	} catch {
		return null;
	}
}
function fh(e, t, n) {
	if (!n) return O.empty;
	if (!function(e, t) {
		return !!(ch.test(t) || e.nodes.math_inline && lh.test(t) || e.nodes.emoji && uh.test(t));
	}(t, n)) return O.from(t.text(n));
	let r = dh(e.get(w), n)?.firstChild;
	if (r?.type.name !== "paragraph" || r.content.size === 0) return O.from(t.text(n));
	let i = r.content, a = /^[ \t]+/.exec(n)?.[0];
	a && (i = O.from(t.text(a)).append(i));
	let o = /[ \t]+$/.exec(n)?.[0];
	return o && (i = i.append(O.from(t.text(o)))), i;
}
function ph({ ctx: e, tr: t, buffer: n, from: r, to: i, resolved: a }) {
	let o = t.doc.type.schema, s = n.indexOf("\n");
	if (s < 0) {
		let a = fh(e, o, n);
		return t = t.replaceWith(r, i, a), {
			tr: t,
			applied: !0,
			insertEndPos: r + a.size
		};
	}
	let c = n.substring(0, s), l = n.substring(s + 1), u = e.get(w), d = l.trim() ? dh(u, l) : null, f = d ? ah(d.content) : O.empty;
	if (f.childCount === 0) {
		let a = fh(e, o, n.replace(/\n/g, " "));
		return t = t.replaceWith(r, i, a), {
			tr: t,
			applied: !0,
			insertEndPos: r + a.size
		};
	}
	let p = a.depth, m = fh(e, o, c);
	for (let e = p; e > 0; e--) m = O.from(a.node(e).copy(m));
	let h = m.append(f), g = new j(h, p, 0), _ = t.doc.content.size, v = t.doc.resolve(Math.min(i, _)), y = i;
	p > 0 && v.depth === p && v.parentOffset === v.parent.content.size && (y = v.after(p)), t = t.replace(r, y, g);
	let b = h.size - p;
	return {
		tr: t,
		applied: !0,
		insertEndPos: r + b
	};
}
function mh({ ctx: e, tr: t, buffer: n, from: r, to: i }) {
	let a = dh(e.get(w), n);
	if (!a) return {
		tr: t,
		applied: !1,
		insertEndPos: i
	};
	let o = ah(a.content);
	return o.size === 0 ? {
		tr: t,
		applied: !1,
		insertEndPos: i
	} : (t = t.replace(r, i, new j(o, 0, 0)), {
		tr: t,
		applied: !0,
		insertEndPos: r + o.size
	});
}
function hh(e, t, n) {
	if (n.insertPos != null) {
		let r = n.insertPos, i = oh(e, t, {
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
	return rh(e, t, n.buffer);
}
var gh = new P("MILKDOWN_STREAMING"), _h = /* @__PURE__ */ (() => {
	let e = ln("StartStreaming", () => (e) => (t, n) => {
		if (gh.getState(t)?.active) return !1;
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
			n(t.tr.setMeta(gh, {
				type: "start",
				originalDoc: t.doc,
				insertPos: r,
				insertEndPos: i,
				lastApplyTime: Date.now()
			}));
		}
		return !0;
	});
	return th(e, {
		displayName: "Command<startStreaming>",
		group: "Streaming"
	}), e;
})(), eg = /* @__PURE__ */ (() => {
	let e = ln("PushChunk", () => (e) => (t, n) => e == null || !gh.getState(t)?.active ? !1 : (n && n(t.tr.setMeta(gh, {
		type: "push",
		token: e
	})), !0));
	return th(e, {
		displayName: "Command<pushChunk>",
		group: "Streaming"
	}), e;
})(), tg = /* @__PURE__ */ (() => {
	let e = ln("EndStreaming", (e) => (t) => (n, r) => {
		let i = gh.getState(n);
		if (!i?.active) return !1;
		if (r) {
			let a = e.get(nh.key), o = t?.diffReview ?? a.diffReviewOnEnd, s = hh(e, n.tr, i), c = s.tr;
			if (c = c.setMeta(gh, { type: "end" }), o && s.newDoc) {
				let t = c.doc;
				c = c.replace(0, c.doc.content.size, new j(i.originalDoc.content, 0, 0)), r(c);
				try {
					e.get(I).call(eh.key, t);
				} catch (e) {
					console.warn("[milkdown/streaming] diff review handoff skipped:", e);
				}
				return !0;
			}
			r(c);
		}
		return !0;
	});
	return th(e, {
		displayName: "Command<endStreaming>",
		group: "Streaming"
	}), e;
})(), ng = /* @__PURE__ */ (() => {
	let e = ln("AbortStreaming", (e) => (t) => (n, r) => {
		let i = gh.getState(n);
		if (!i?.active) return !1;
		if (r) {
			let a = t?.keep ?? !1, o = n.tr;
			o = a ? hh(e, o, i).tr : o.replace(0, n.doc.content.size, new j(i.originalDoc.content, 0, 0)), o = o.setMeta(gh, { type: "abort" }), r(o);
		}
		return !0;
	});
	return th(e, {
		displayName: "Command<abortStreaming>",
		group: "Streaming"
	}), e;
})();
R([], "FeaturesCtx"), R({}, "CrepeCtx");
function rg(e) {
	return e.use("FeaturesCtx");
}
var ig = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e))(ig || {}), ag = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      fill=\"currentColor\"\n      d=\"M19 9l1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25zm0 14l1.25-2.75L23 19l-2.75-1.25L19 15l-1.25 2.75L15 19l2.75 1.25zM9 20l3-6.5L18 10l-6-3.5L9 0L6 6.5L0 10l6 3.5z\"\n      transform=\"translate(3 3) scale(0.75)\"\n    />\n  </svg>\n", og = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M8.85758 18.625C8.4358 18.625 8.07715 18.4772 7.78163 18.1817C7.48613 17.8862 7.33838 17.5275 7.33838 17.1058V6.8942C7.33838 6.47242 7.48613 6.11377 7.78163 5.81825C8.07715 5.52275 8.4358 5.375 8.85758 5.375H12.1999C13.2191 5.375 14.1406 5.69231 14.9643 6.32693C15.788 6.96154 16.1999 7.81603 16.1999 8.89038C16.1999 9.63779 16.0194 10.2471 15.6585 10.7183C15.2976 11.1894 14.9088 11.5314 14.4922 11.7442C15.005 11.9211 15.4947 12.2708 15.9614 12.7933C16.428 13.3157 16.6614 14.0192 16.6614 14.9038C16.6614 16.182 16.1902 17.1217 15.2479 17.723C14.3056 18.3243 13.3563 18.625 12.3999 18.625H8.85758ZM9.4883 16.6327H12.3191C13.1063 16.6327 13.6627 16.4141 13.9884 15.9769C14.314 15.5397 14.4768 15.1205 14.4768 14.7192C14.4768 14.3179 14.314 13.8987 13.9884 13.4615C13.6627 13.0243 13.0909 12.8057 12.273 12.8057H9.4883V16.6327ZM9.4883 10.875H12.0826C12.6903 10.875 13.172 10.7013 13.5278 10.3539C13.8836 10.0064 14.0615 9.59037 14.0615 9.10575C14.0615 8.59035 13.8733 8.16918 13.497 7.84225C13.1207 7.51533 12.6595 7.35188 12.1133 7.35188H9.4883V10.875Z\"\n    />\n  </svg>\n", sg = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M9.4 16.6L4.8 12L9.4 7.4L8 6L2 12L8 18L9.4 16.6ZM14.6 16.6L19.2 12L14.6 7.4L16 6L22 12L16 18L14.6 16.6Z\"\n    />\n  </svg>\n", cg = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M6.29811 18.625C6.04505 18.625 5.83115 18.5375 5.65641 18.3626C5.48166 18.1877 5.39429 17.9736 5.39429 17.7203C5.39429 17.467 5.48166 17.2532 5.65641 17.0788C5.83115 16.9045 6.04505 16.8173 6.29811 16.8173H9.21159L12.452 7.18265H9.53851C9.28545 7.18265 9.07155 7.0952 8.89681 6.9203C8.72206 6.7454 8.63469 6.5313 8.63469 6.278C8.63469 6.02472 8.72206 5.81089 8.89681 5.63652C9.07155 5.46217 9.28545 5.375 9.53851 5.375H16.8847C17.1377 5.375 17.3516 5.46245 17.5264 5.63735C17.7011 5.81225 17.7885 6.02634 17.7885 6.27962C17.7885 6.53293 17.7011 6.74676 17.5264 6.92113C17.3516 7.09548 17.1377 7.18265 16.8847 7.18265H14.2789L11.0385 16.8173H13.6443C13.8973 16.8173 14.1112 16.9048 14.286 17.0797C14.4607 17.2546 14.5481 17.4687 14.5481 17.722C14.5481 17.9752 14.4607 18.1891 14.286 18.3634C14.1112 18.5378 13.8973 18.625 13.6443 18.625H6.29811Z\"\n    />\n  </svg>\n", lg = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M17.0385 19.5003V16.5388H14.0769V15.0388H17.0385V12.0773H18.5384V15.0388H21.5V16.5388H18.5384V19.5003H17.0385ZM10.8077 16.5388H7.03845C5.78282 16.5388 4.7125 16.0963 3.8275 15.2114C2.9425 14.3266 2.5 13.2564 2.5 12.0009C2.5 10.7454 2.9425 9.67504 3.8275 8.78979C4.7125 7.90454 5.78282 7.46191 7.03845 7.46191H10.8077V8.96186H7.03845C6.1987 8.96186 5.48235 9.25834 4.8894 9.85129C4.29645 10.4442 3.99998 11.1606 3.99998 12.0003C3.99998 12.8401 4.29645 13.5564 4.8894 14.1494C5.48235 14.7423 6.1987 15.0388 7.03845 15.0388H10.8077V16.5388ZM8.25 12.7503V11.2504H15.75V12.7503H8.25ZM21.5 12.0003H20C20 11.1606 19.7035 10.4442 19.1106 9.85129C18.5176 9.25834 17.8013 8.96186 16.9615 8.96186H13.1923V7.46191H16.9615C18.2171 7.46191 19.2875 7.90441 20.1725 8.78939C21.0575 9.67439 21.5 10.7447 21.5 12.0003Z\"\n    />\n  </svg>\n", ug = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M3.25 13.7404C3.0375 13.7404 2.85938 13.6684 2.71563 13.5246C2.57188 13.3808 2.5 13.2026 2.5 12.99C2.5 12.7774 2.57188 12.5993 2.71563 12.4558C2.85938 12.3122 3.0375 12.2404 3.25 12.2404H20.75C20.9625 12.2404 21.1406 12.3123 21.2843 12.4561C21.4281 12.5999 21.5 12.7781 21.5 12.9907C21.5 13.2033 21.4281 13.3814 21.2843 13.525C21.1406 13.6686 20.9625 13.7404 20.75 13.7404H3.25ZM10.9423 10.2596V6.62495H6.5673C6.2735 6.62495 6.02377 6.52201 5.8181 6.31613C5.61245 6.11026 5.50963 5.86027 5.50963 5.56615C5.50963 5.27205 5.61245 5.02083 5.8181 4.8125C6.02377 4.60417 6.2735 4.5 6.5673 4.5H17.4423C17.7361 4.5 17.9858 4.60294 18.1915 4.80883C18.3971 5.01471 18.5 5.2647 18.5 5.5588C18.5 5.85292 18.3971 6.10413 18.1915 6.31245C17.9858 6.52078 17.7361 6.62495 17.4423 6.62495H13.0673V10.2596H10.9423ZM10.9423 15.7211H13.0673V18.4423C13.0673 18.7361 12.9643 18.9858 12.7584 19.1915C12.5526 19.3971 12.3026 19.5 12.0085 19.5C11.7144 19.5 11.4631 19.3962 11.2548 19.1887C11.0465 18.9811 10.9423 18.7291 10.9423 18.4327V15.7211Z\"\n    />\n  </svg>\n", dg = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"32\"\n    height=\"32\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      fill=\"currentColor\"\n      d=\"M7 19v-.808L13.096 12L7 5.808V5h10v1.25H9.102L14.727 12l-5.625 5.77H17V19z\"\n    />\n  </svg>\n", fg = (e) => {
	throw TypeError(e);
}, pg = (e, t, n) => t.has(e) || fg("Cannot " + n), mg = (e, t, n) => (pg(e, t, "read from private field"), n ? n.call(e) : t.get(e)), hg = (e, t, n) => t.has(e) ? fg("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), gg = (e, t, n, r) => (pg(e, t, "write to private field"), t.set(e, n), n), _g, e_, t_ = class {
	constructor() {
		hg(this, _g, []), this.clear = () => (gg(this, _g, []), this), hg(this, e_, (e) => {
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
			return mg(this, _g).push(n), mg(this, e_).call(this, n);
		}, this.getGroup = (e) => {
			let t = mg(this, _g).find((t) => t.key === e);
			if (!t) throw Error(`Group with key ${e} not found`);
			return mg(this, e_).call(this, t);
		}, this.build = () => mg(this, _g);
	}
};
_g = /* @__PURE__ */ new WeakMap(), e_ = /* @__PURE__ */ new WeakMap();
function n_(e, t) {
	return {
		slice: e,
		entry: t
	};
}
function r_(e) {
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
function i_(e, t) {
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
	let l = r_(r);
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
function a_(e, t) {
	if (!e.isInjected(t.slice)) return;
	let n = e.get(t.slice)[t.entry], r = n ? [n.shortcuts].flat()[0] : void 0;
	if (r) return i_(r, T.mac);
}
function o_(e, t) {
	let n = e.get(N), r = e.get(k), { state: i } = n, a = r(i.doc), o = "";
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
var s_ = B({
	provider: void 0,
	buildContext: void 0,
	diffReviewOnEnd: !0,
	onError: (e) => {
		console.error(`[milkdown/ai] [${e.code}]`, e);
	},
	aiIcon: void 0
}, "aiProviderConfig"), c_ = B({
	abortController: null,
	label: "",
	lastInstruction: "",
	lastLabel: void 0,
	lastFrom: -1,
	lastTo: -1,
	diffOwnedByAI: !1
}, "aiSession");
function l_(e, t) {
	let n = e.get(s_.key);
	try {
		n.onError(t);
	} catch (e) {
		console.error("[milkdown/ai] onError handler failed:", e);
	}
}
function u_(e) {
	let t = e.get(c_.key);
	e.set(c_.key, {
		...t,
		abortController: null,
		label: ""
	});
}
async function d_(e, t, n, r) {
	try {
		let i = t(n, r.signal), a = e.get(I);
		for await (let e of i) {
			if (r.signal.aborted) break;
			a.call(eg.key, e);
		}
		if (r.signal.aborted) return;
		let o = e.get(s_.key);
		if (o.diffReviewOnEnd) {
			let t = e.get(c_.key);
			e.set(c_.key, {
				...t,
				diffOwnedByAI: !0
			});
		}
		let s = a.call(tg.key, { diffReview: o.diffReviewOnEnd });
		if (o.diffReviewOnEnd && !s) {
			let t = e.get(c_.key);
			e.set(c_.key, {
				...t,
				diffOwnedByAI: !1
			});
		}
	} catch (t) {
		if (r.signal.aborted) return;
		l_(e, pt(t)), e.get(I).call(ng.key, { keep: !1 });
	} finally {
		e.get(c_.key).abortController === r && u_(e);
	}
}
ln("RunAI", (e) => (t) => (n, r) => {
	if (!t?.instruction) return !1;
	let i = e.get(s_.key);
	if (!i.provider || e.get(c_.key).abortController || gh.getState(n)?.active || _m.getState(n)?.active) return !1;
	if (!r) return !0;
	let a = new AbortController(), { from: o, to: s } = n.selection;
	e.set(c_.key, {
		abortController: a,
		label: t.label ?? "",
		lastInstruction: t.instruction,
		lastLabel: t.label,
		lastFrom: o,
		lastTo: s,
		diffOwnedByAI: !1
	});
	let c = e.get(I), l = n.selection.empty ? "cursor" : "selection", u;
	if (!c.call(_h.key, { insertAt: l })) return u_(e), !1;
	try {
		u = (i.buildContext ?? o_)(e, t.instruction);
	} catch (t) {
		return l_(e, tt(t)), c.call(ng.key, { keep: !1 }), u_(e), !1;
	}
	return d_(e, i.provider, u, a), !0;
}), ln("AbortAI", (e) => (t) => (n, r) => {
	let i = e.get(c_.key);
	return r ? i.abortController ? (i.abortController.abort(), u_(e), gh.getState(n)?.active && e.get(I).call(ng.key, t), !0) : !1 : !!i.abortController;
});
function f_(e, t) {
	let n = t.trim();
	if (!n) return [e];
	let r = e.toLowerCase(), i = n.toLowerCase(), a = r.indexOf(i);
	return a === -1 ? [e] : [
		e.slice(0, a),
		U("mark", null, e.slice(a, a + n.length)),
		e.slice(a + n.length)
	];
}
ci({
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
		ei(t, () => {
			o.value = "", s.value = { kind: "main" }, c.value = 0;
		});
		let m = ni(() => {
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
		}), h = ni(() => s.value.kind === "submenu" ? n.submenus[s.value.id]?.def ?? null : null), g = ni(() => {
			let e = o.value.trim().toLowerCase();
			return e ? m.value.filter((t) => t.label.toLowerCase().includes(e)) : m.value;
		}), _ = ni(() => o.value.trim().length > 0), v = ni(() => g.value.length + +!!_.value);
		ei([
			g,
			s,
			_
		], () => {
			c.value = _.value ? g.value.length : 0;
		});
		let y = () => {
			_r(() => l.value?.focus());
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
		}, ee = () => {
			let e = c.value, t = g.value;
			e < t.length ? S(t[e]) : _.value && C();
		}, w = () => {
			_r(() => {
				let e = u.value;
				e && e.querySelector(`[data-index="${c.value}"]`)?.scrollIntoView({ block: "nearest" });
			});
		}, T = (e) => {
			if (e.stopPropagation(), e.key === "ArrowDown") {
				if (e.preventDefault(), v.value === 0) return;
				c.value = (c.value + 1) % v.value, w();
			} else if (e.key === "ArrowUp") {
				if (e.preventDefault(), v.value === 0) return;
				c.value = (c.value - 1 + v.value) % v.value, w();
			} else e.key === "Enter" ? (e.preventDefault(), ee()) : e.key === "Escape" ? (e.preventDefault(), s.value.kind === "submenu" ? x() : a()) : e.key === "Backspace" && o.value === "" && s.value.kind === "submenu" && (e.preventDefault(), x());
		}, E = (e) => {
			e.preventDefault();
		};
		return () => {
			let t = g.value, n = _.value, i = h.value;
			return /* @__PURE__ */ U("div", { class: "ai-instruction" }, /* @__PURE__ */ U("div", { class: "ai-instruction-input" }, /* @__PURE__ */ U("span", { class: "ai-instruction-input-prefix" }, /* @__PURE__ */ U(_n, { icon: r.aiIcon })), /* @__PURE__ */ U("input", {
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
				onKeydown: T
			}), /* @__PURE__ */ U("button", {
				type: "button",
				class: "ai-instruction-submit",
				"aria-label": r.submitButtonLabel,
				disabled: !n,
				onMousedown: E,
				onClick: C
			}, /* @__PURE__ */ U(_n, { icon: r.sendIcon }))), /* @__PURE__ */ U("div", {
				class: "ai-instruction-list",
				ref: u,
				id: d,
				role: "listbox",
				"aria-label": r.listboxLabel
			}, i && /* @__PURE__ */ U("button", {
				type: "button",
				class: "ai-instruction-back",
				onMousedown: E,
				onClick: x
			}, /* @__PURE__ */ U("span", {
				class: "ai-instruction-back-icon",
				"aria-hidden": "true"
			}, /* @__PURE__ */ U(_n, { icon: r.chevronLeftIcon })), /* @__PURE__ */ U("span", null, i.title)), t.length > 0 && /* @__PURE__ */ U("div", { class: "ai-instruction-section" }, /* @__PURE__ */ U("div", { class: "ai-instruction-section-header" }, r.suggestionsHeaderLabel), t.map((e, t) => /* @__PURE__ */ U("div", {
				key: e.id,
				id: f(t),
				"data-index": t,
				role: "option",
				"aria-selected": t === c.value,
				class: ["ai-instruction-item", t === c.value ? "active" : ""],
				onMousedown: E,
				onClick: () => S(e),
				onPointerenter: () => {
					c.value = t;
				}
			}, /* @__PURE__ */ U("span", { class: "ai-instruction-item-icon" }, /* @__PURE__ */ U(_n, { icon: e.icon })), /* @__PURE__ */ U("span", { class: "ai-instruction-item-label" }, f_(e.label, o.value)), e.hasSubmenu && /* @__PURE__ */ U("span", { class: "ai-instruction-item-arrow" }, /* @__PURE__ */ U(_n, { icon: r.chevronRightIcon }))))), n && /* @__PURE__ */ U("div", { class: "ai-instruction-section" }, /* @__PURE__ */ U("div", { class: "ai-instruction-section-header" }, r.sendAsPromptHeaderLabel), /* @__PURE__ */ U("div", {
				id: f(t.length),
				"data-index": t.length,
				role: "option",
				"aria-selected": c.value === t.length,
				class: [
					"ai-instruction-item",
					"ai-instruction-item-prompt",
					c.value === t.length ? "active" : ""
				],
				onMousedown: E,
				onClick: C,
				onPointerenter: () => {
					c.value = t.length;
				}
			}, /* @__PURE__ */ U("span", { class: "ai-instruction-item-icon" }, /* @__PURE__ */ U(_n, { icon: r.sendPromptIcon })), /* @__PURE__ */ U("span", { class: "ai-instruction-item-label" }, r.sendAsPromptLabel, " ", /* @__PURE__ */ U("span", { class: "ai-instruction-item-quote" }, "\"", o.value, "\"")), /* @__PURE__ */ U("span", { class: "ai-instruction-item-shortcut" }, /* @__PURE__ */ U(_n, { icon: r.enterKeyIcon }))))));
		};
	}
});
var p_ = B({ show: () => {} }, "aiInstructionTooltipAPI");
gn("CREPE_AI_INSTRUCTION");
var m_ = "math_inline", h_ = "ToggleLatex";
function g_(e, t) {
	var n;
	let r = new t_();
	r.addGroup("formatting", "Formatting").addItem("bold", {
		icon: e?.boldIcon ?? og,
		label: e?.boldLabel ?? "Bold",
		keymap: n_(pr.key, "ToggleBold"),
		active: (e) => a(e).strong,
		onRun: (e) => {
			e.get(I).call(cr.key);
		}
	}).addItem("italic", {
		icon: e?.italicIcon ?? cg,
		label: e?.italicLabel ?? "Italic",
		keymap: n_(rr.key, "ToggleEmphasis"),
		active: (e) => a(e).emphasis,
		onRun: (e) => {
			e.get(I).call(nr.key);
		}
	}).addItem("strikethrough", {
		icon: e?.strikethroughIcon ?? ug,
		label: e?.strikethroughLabel ?? "Strikethrough",
		keymap: n_(x.key, "ToggleStrikethrough"),
		active: (e) => a(e).strikethrough,
		onRun: (e) => {
			e.get(I).call(b.key);
		}
	});
	let i = r.addGroup("function", "Function");
	i.addItem("code", {
		icon: e?.codeIcon ?? sg,
		label: e?.codeLabel ?? "Inline code",
		keymap: n_(ar.key, "ToggleInlineCode"),
		active: (e) => a(e).inlineCode,
		onRun: (e) => {
			e.get(I).call(er.key);
		}
	});
	let o = t && rg(t).get();
	if (o?.includes(ig.Latex) && i.addItem("latex", {
		icon: e?.latexIcon ?? dg,
		label: e?.latexLabel ?? "Inline math",
		active: (e) => {
			let t = e.get(I), n = e.get(ne).nodes[m_];
			return t.call(dr.key, n);
		},
		onRun: (e) => {
			e.get(I).call(h_);
		}
	}), i.addItem("link", {
		icon: e?.linkIcon ?? lg,
		label: e?.linkLabel ?? "Link",
		active: (e) => ae(e.get(N).state, ur.type(e)),
		onRun: (e) => {
			e.get(I).call(l.key);
		}
	}), t && o?.includes(ig.AI)) {
		let n = t.get(s_.key);
		n.provider && i.addItem("ai", {
			icon: e?.aiIcon ?? n.aiIcon ?? ag,
			label: e?.aiLabel ?? "Ask AI",
			active: () => !1,
			onRun: (e) => {
				let t = e.get(p_.key), { from: n, to: r } = e.get(N).state.selection;
				t.show(n, r);
			}
		});
	}
	(n = e?.buildToolbar) == null || n.call(e, r);
	let s = r.build();
	if (t) for (let e of s) for (let n of e.items) {
		if (!n.keymap) continue;
		let e = a_(t, n.keymap);
		e && (n.shortcut ??= e.display, n.ariaKeyshortcuts ??= e.aria);
	}
	return s;
}
var __ = ci({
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
		}, i = ni(() => g_(n, t));
		return () => /* @__PURE__ */ U(gr, null, i.value.map((n) => n.items.map((n) => /* @__PURE__ */ U("button", {
			type: "button",
			class: ai("toolbar-item", t && function(n) {
				return e.selection.value, t.get(ft).status === ht.Created && n(t);
			}(n.active) && "active"),
			"data-toolbar-item": n.key,
			title: function(e) {
				if (e.label) return e.shortcut ? `${e.label} (${e.shortcut})` : e.label;
			}(n),
			"aria-label": n.label,
			"aria-keyshortcuts": n.ariaKeyshortcuts,
			onPointerdown: r(n.onRun)
		}, /* @__PURE__ */ U(_n, { icon: n.icon })))).reduce((e, t, n) => (n === 0 ? e.push(...t) : e.push(/* @__PURE__ */ U("div", { class: "divider" }), ...t), e), []));
	}
}), e1 = (e) => {
	throw TypeError(e);
}, t1 = (e, t, n) => t.has(e) || e1("Cannot " + n), Z = (e, t, n) => (t1(e, t, "read from private field"), n ? n.call(e) : t.get(e)), n1 = (e, t, n) => t.has(e) ? e1("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), r1 = (e, t, n, r) => (t1(e, t, "write to private field"), t.set(e, n), n), i1, a1, o1, s1, c1, l1 = gn("CREPE_TOOLBAR"), u1 = class {
	constructor(e, t, n) {
		n1(this, i1), n1(this, a1), n1(this, o1, null), n1(this, s1), n1(this, c1, H(!1)), this.update = (e, t) => {
			Z(this, i1).update(e, t), Z(this, s1).value = e.state.selection;
		}, this.destroy = () => {
			var e;
			Z(this, i1).destroy(), (e = Z(this, o1)) == null || e.unmount(), Z(this, a1).remove();
		}, this.hide = () => {
			Z(this, i1).hide();
		};
		let r = document.createElement("div");
		r.className = "milkdown-toolbar", r1(this, s1, li(t.state.selection)), r1(this, a1, r);
		let i = () => {
			if (Z(this, o1)) return;
			let t = si(__, {
				ctx: e,
				hide: this.hide,
				config: n,
				selection: Z(this, s1),
				show: Z(this, c1)
			});
			t.mount(r), r1(this, o1, t);
		};
		r1(this, i1, new hn({
			content: Z(this, a1),
			debounce: 20,
			offset: 10,
			shouldShow(e) {
				let { doc: t, selection: n } = e.state, { empty: a, from: o, to: s } = n, c = !t.textBetween(o, s).length && n instanceof z, l = !(n instanceof z), u = e.dom.getRootNode().activeElement, d = r.contains(u), f = !e.hasFocus() && !d, p = !e.editable;
				return f || l || a || c || p ? !1 : (i(), !0);
			}
		})), Z(this, i1).onShow = () => {
			Z(this, c1).value = !0;
		}, Z(this, i1).onHide = () => {
			Z(this, c1).value = !1;
		}, this.update(t);
	}
};
i1 = /* @__PURE__ */ new WeakMap(), a1 = /* @__PURE__ */ new WeakMap(), o1 = /* @__PURE__ */ new WeakMap(), s1 = /* @__PURE__ */ new WeakMap(), c1 = /* @__PURE__ */ new WeakMap();
var d1 = (e, t) => {
	e.config(function(e) {
		return (t) => {
			rg(t).update((t) => t.includes(e) ? t : [...t, e]);
		};
	}(ig.Toolbar)).config((e) => {
		e.set(l1.key, { view: (n) => new u1(e, n, t) });
	}).use(l1);
}, f1 = "", p1 = (e) => {
	f1 = e;
}, m1 = (e) => new URL(e, f1 || document.baseURI).href;
function h1(e, t = "") {
	let n = document.querySelector(`link[data-nowo-milkdown="${e}"]`);
	if (n) return n;
	let r = document.createElement("link");
	return r.rel = "stylesheet", r.href = new URL(e, f1 || document.baseURI).href, r.dataset.nowoMilkdown = e, t && (r.nonce = t), document.head.append(r), r;
}
var g1 = "katex/katex.min.css", _1 = { load: () => import("./chunks/katex-CE72JL_U.js").then((e) => a0(e.default ?? e)) }, e0 = /\\(?:def|gdef|edef|xdef|let|futurelet|newcommand|renewcommand|providecommand|global|long|csname|newenvironment|renewenvironment|DeclareMathOperator)(?![a-zA-Z])/, t0 = /\\(?:left|begin|bgroup|begingroup)(?![a-zA-Z])|\\(?:right|end|egroup|endgroup)(?![a-zA-Z])|\\[\s\S]|[{}^_]/g;
function n0(e) {
	if (e.length > 5e3 || e0.test(e)) return !1;
	let t = 0, n = 0;
	for (let [r] of e.matchAll(t0)) if (r === "^" || r === "_") {
		if (++n > 200) return !1;
	} else if (r === "{" || /^\\(?:left|begin|bgroup|begingroup)$/.test(r)) {
		if (++t > 50) return !1;
	} else (r === "}" || /^\\(?:right|end|egroup|endgroup)$/.test(r)) && (t = Math.max(0, t - 1));
	return !0;
}
function r0(e = {}) {
	return {
		...e,
		trust: !1,
		macros: {},
		maxExpand: 500
	};
}
var i0 = /* @__PURE__ */ new WeakSet();
function a0(e) {
	if (i0.has(e)) return e;
	i0.add(e);
	let t = e.render.bind(e);
	e.render = (e, n, r) => {
		try {
			if (!n0(e)) throw RangeError("formula too large");
			t(e, n, r0(r));
		} catch {
			n.textContent = e, n.setAttribute("data-math-error", "true");
		}
	};
	let n = e.renderToString?.bind(e);
	return n && (e.renderToString = (e, t) => {
		try {
			if (!n0(e)) throw RangeError("formula too large");
			return n(e, r0(t));
		} catch {
			let t = document.createElement("span");
			return t.setAttribute("data-math-error", "true"), t.textContent = e, t.outerHTML;
		}
	}), e;
}
var o0 = {
	throwOnError: !1,
	trust: !1,
	strict: "ignore",
	maxExpand: 500,
	maxSize: 50,
	output: "htmlAndMathml"
};
async function s0(e, t = {}) {
	let n = [...e.querySelectorAll("pre > code.language-mermaid")], r = [...e.querySelectorAll("[data-math]:not([data-math-rendered])")], i = n.map(async (e) => {
		let n = e.parentElement;
		try {
			let r = await di(e.textContent ?? "", t.nonce ?? "", t.dark === !0, t.diagramLabel ?? "Diagram", t.allowRemoteImages === !0), i = document.createElement("figure");
			i.className = "nowo-md-mermaid", i.append(r), n.replaceWith(i);
		} catch {
			n.classList.add("nowo-md-mermaid--error");
		}
	});
	r.length && (h1(g1, t.nonce ?? ""), i.push(_1.load().then((e) => {
		for (let t of r) {
			let n = t.textContent ?? "";
			try {
				if (!n0(n)) throw RangeError("formula too large");
				e.render(n, t, {
					...o0,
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
var c0 = {
	code: () => import("./chunks/code-BrtkYF1Y.js").then((e) => e.t),
	math: () => import("./chunks/latex-pRZPyGiD.js"),
	katex: () => import("./chunks/katex-CE72JL_U.js"),
	topBar: () => import("./chunks/top-bar-BgHhbdaI.js"),
	colors: () => import("./chunks/colors-YqEpsVr4.js").then((e) => e.t)
}, l0 = "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 16l5-12 5 12\"/><path d=\"M9 11h6\"/><path d=\"M4 20h16\"/></svg>", u0 = "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 5h16v11H9l-5 4z\"/></svg>";
async function d0(e, t, n) {
	let r = new Set(t.features), [i, a, o] = await Promise.all([
		r.has("code_mirror") ? c0.code() : null,
		r.has("math") ? c0.math() : null,
		r.has("top_bar") ? c0.topBar() : null
	]);
	if (r.has("cursor") && e.addFeature(od), r.has("placeholder") && e.addFeature(_d, {
		text: t.placeholder || W(n, "editor.placeholder"),
		mode: "doc"
	}), r.has("link_tooltip") && e.addFeature(fd), r.has("toolbar")) {
		let i = r.has("comments") && t.comments?.canCreate === !0;
		e.addFeature(d1, r.has("colors") || i || r.has("link_picker") ? { buildToolbar: (e) => {
			if (r.has("link_picker")) for (let t of e.build()) for (let e of t.items) {
				if (e.key !== "link" || !e.onRun) continue;
				let t = e.onRun;
				e.onRun = (e) => {
					n.openLinkPicker ? n.openLinkPicker(e.get(N)) : t(e);
				};
			}
			r.has("colors") && e.addGroup("nowo-color", W(n, "menu.color")).addItem("color", {
				icon: l0,
				label: W(n, "menu.color"),
				active: () => !1,
				onRun: (e) => {
					let t = e.get(N);
					c0.colors().then((e) => e.openColorMenu(t, n));
				}
			}), i && e.addGroup("nowo-comment", W(n, "comments.action")).addItem("comment", {
				icon: u0,
				label: W(n, "comments.action"),
				active: () => !1,
				onRun: () => n.comment?.()
			});
		} } : void 0);
	}
	if (r.has("table") && e.addFeature(gm), o && (n.topBar = o.addTopBar(e, n)), i && i.addCodeMirror(e, n, r.has("mermaid")), a) {
		let t = await c0.katex();
		a0(t.default ?? t), h1(g1, n.nonce), e.addFeature(a.latex, { katexOptions: {
			trust: !1,
			strict: "ignore",
			maxExpand: 500,
			maxSize: 50,
			macros: {}
		} });
	}
}
// src/Resources/assets/src/user-names.ts
var f0 = 50;
function p0(e, t = (...e) => fetch(...e)) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = !1;
	async function a() {
		i = !1;
		let n = r;
		r = /* @__PURE__ */ new Map();
		let a = [...n.keys()];
		for (let r = 0; r < a.length; r += f0) {
			let i = a.slice(r, r + f0), o = [];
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
var m0 = [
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
], h0 = [
	"toolbar",
	"link_tooltip",
	"table",
	"code_mirror",
	"placeholder",
	"cursor",
	"slash_menu"
], g0 = (e, t = "") => typeof e == "string" ? e : t, Q = (e) => typeof e == "string" && e !== "" ? e : null, _0 = (e) => Array.isArray(e) ? e.filter((e) => typeof e == "string") : [], ev = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function tv(e) {
	let t = Array.isArray(e) ? e.filter((e) => m0.includes(e)) : h0, n = new Set(t);
	return n.has("code_mirror") || (n.delete("math"), n.delete("mermaid")), n.has("version_view") && n.delete("comments"), n.has("block_actions") || n.delete("block_drag"), n.has("context_menu") || n.delete("insert_menu"), m0.filter((e) => n.has(e));
}
function nv(e) {
	let t = ev(e), n = Q(t.url), r = Q(t.hubUrl), i = Q(t.topic);
	if (!n || !r || !i) return null;
	let a = ev(t.user), o = {
		url: n,
		hubUrl: r,
		topic: i,
		user: {
			name: g0(a.name, "Anonymous"),
			color: /^#[0-9a-f]{6}$/i.test(g0(a.color)) ? g0(a.color) : "#1f6f54"
		}
	};
	return typeof t.updateDelay == "number" && (o.updateDelay = t.updateDelay), typeof t.awarenessDelay == "number" && (o.awarenessDelay = t.awarenessDelay), typeof t.maxUpdateBytes == "number" && (o.maxUpdateBytes = t.maxUpdateBytes), typeof t.connectTimeout == "number" && (o.connectTimeout = t.connectTimeout), o;
}
function rv(e) {
	let t = [
		"allow-scripts",
		"allow-same-origin",
		"allow-popups",
		"allow-popups-to-escape-sandbox",
		"allow-downloads"
	], n = [...new Set(String(typeof e == "string" ? e : "").toLowerCase().split(" "))].filter((e) => t.includes(e));
	return n.includes("allow-scripts") && (n = n.filter((e) => e !== "allow-same-origin" && e !== "allow-popups-to-escape-sandbox")), n.join(" ");
}
function iv(e) {
	let t = ev(e), n = Q(t.url);
	if (!n) return null;
	let r = {
		url: n,
		csrfToken: Q(t.csrfToken),
		maxSize: typeof t.maxSize == "number" && t.maxSize > 0 ? t.maxSize : 0,
		accept: _0(t.accept)
	};
	return Array.isArray(t.acceptImages) && (r.acceptImages = _0(t.acceptImages)), Array.isArray(t.acceptFiles) && (r.acceptFiles = _0(t.acceptFiles)), r;
}
function av(e) {
	if (e.startsWith("//") || e.startsWith("\\")) return !1;
	try {
		let t = new URL(e, window.location.href);
		return t.origin === window.location.origin && (t.protocol === "http:" || t.protocol === "https:");
	} catch {
		return !1;
	}
}
function ov(e, t) {
	if (!t) return null;
	let n = ev(e), r = Q(n.url), i = r !== null && av(r) ? r : null, a = i !== null && (n.panel === "margin" || n.panel === "sidebar" || n.panel === "container") ? n.panel : "none", o = Q(n.topic), s = a === "container" ? Q(n.container) : null;
	return {
		url: i,
		csrfToken: Q(n.csrfToken),
		canCreate: n.canCreate !== !1,
		panel: a,
		container: s !== null && s.length <= 200 ? s : null,
		topic: i === null ? null : o
	};
}
function sv(e) {
	let t;
	try {
		t = ev(JSON.parse(e ?? "{}"));
	} catch {
		t = {};
	}
	let n = {};
	for (let [e, r] of Object.entries(ev(t.suggestions))) (e === "@" || e === "[[" || e === ":") && typeof r == "string" && r !== "" && (n[e] = r);
	let r = g0(t.theme, "auto"), i = tv(t.features), a = i.includes("version_view"), o = ev(t.version), s = {};
	for (let [e, n] of Object.entries(ev(t.messages))) typeof n == "string" && (s[e] = n);
	return {
		features: i,
		theme: [
			"light",
			"dark",
			"auto"
		].includes(r) ? r : "auto",
		placeholder: g0(t.placeholder),
		label: g0(t.label),
		minHeight: /^\d+(\.\d+)?(px|rem|em|vh)$/.test(g0(t.minHeight)) ? g0(t.minHeight) : "12rem",
		readonly: t.readonly === !0 || a,
		suggestions: n,
		linkTitleUrl: Q(t.linkTitleUrl),
		iconSpriteUrl: Q(t.iconSpriteUrl),
		icons: Array.isArray(t.icons) ? t.icons.filter((e) => typeof e == "string" && fi(e)) : [],
		iconCatalog: t.iconCatalog === !0,
		toolbarIcons: t.toolbarIcons !== !1,
		menuIcons: t.menuIcons !== !1,
		upload: a ? null : iv(t.upload),
		actionBarInsert: function(e) {
			let t = ["file", "icon"];
			return Array.isArray(e) ? t.filter((t) => e.includes(t)) : t;
		}(t.actionBarInsert),
		hostSchemes: {},
		previewSandbox: "",
		maxPreviews: 500,
		previewWrittenUrls: !1,
		previewTypes: [],
		collaboration: a ? null : nv(t.collaboration),
		colors: Array.isArray(t.colors) ? t.colors.filter((e) => typeof e == "string") : [],
		mentionDisplay: t.mentionDisplay === "name" ? "name" : "handle",
		userTitleUrl: Q(t.userTitleUrl),
		comments: ov(t.comments, i.includes("comments")),
		version: a ? {
			label: g0(o.label).slice(0, 200),
			restore: o.restore !== !1,
			copy: o.copy !== !1
		} : null,
		linkSections: i.includes("link_picker") ? function(e) {
			let t = Q(e);
			return t !== null && t.includes("{id}") && t.length <= 2048 && av(t.replace("{id}", "x")) ? t : null;
		}(t.linkSections) : null,
		linkSchemes: la(t.linkSchemes),
		nonce: g0(t.nonce) || cv(),
		messages: s
	};
}
function cv(e = document) {
	let t = [...e.querySelectorAll("script[nonce]:not([data-nowo-milkdown-config])")], n = t.find((e) => e.src.includes("milkdown-editor")) ?? t[0];
	return n && (n.nonce || n.getAttribute("nonce")) || "";
}
function lv(e = document) {
	let t = cv(e);
	for (let n of e.querySelectorAll("script[type=\"application/json\"][data-nowo-milkdown-config]")) if ((n.nonce || n.getAttribute("nonce") || "") === t) try {
		let e = JSON.parse(n.textContent ?? ""), t = e.maxPreviews;
		return {
			hostSchemes: sa(e.hostSchemes),
			hostUrlPatterns: Array.isArray(e.hostUrlPatterns) ? e.hostUrlPatterns : [],
			hostUrlHosts: Array.isArray(e.hostUrlHosts) ? e.hostUrlHosts : [],
			previewSandbox: rv(e.previewSandbox),
			maxPreviews: typeof t == "number" && Number.isInteger(t) && t > 0 ? t : 500,
			previewWrittenUrls: e.previewWrittenUrls === !0,
			previewTypes: aa(e.previewTypes)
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
var uv = "embed", dv = [
	"16/9",
	"4/3",
	"3/2",
	"1/1",
	"21/9",
	"9/16",
	"3/4"
], fv = "allow-scripts allow-same-origin allow-presentation", pv = /^[a-z][a-z0-9-]{0,40}$/, mv = /^https:\/\/[a-z0-9](?:[a-z0-9.-]{0,251}[a-z0-9])?(?::[1-9]\d{0,4})?\/[^\s"'<>\\^`{}|]*$/i, hv = /^[\x20-\x7e]{1,300}$/, gv = "dDwW./-_~+?*()[]{}|^$\\=&%:";
function _v(e) {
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
function ey(e, t) {
	if (typeof e != "string" || !hv.test(e) || e.includes("#")) return null;
	for (let [, t] of e.matchAll(/\\([\s\S]?)/g)) if (!t || !gv.includes(t)) return null;
	let n = e.replace(/\\[\s\S]/g, "");
	if (/\((?!\?:|\?<id>)\?/.test(n) || /\(\*|\[:|\[\]|\[\^\]|\{,/.test(n)) return null;
	let { groups: r, alternation: i, nested: a, unbounded: o } = _v(n);
	if (a || o > 2 || t === "match" && (!e.startsWith("^https://") || r !== 1 || i) || t === "id" && r !== 0) return null;
	try {
		return new RegExp(t === "id" ? `^(?:${e})$` : e);
	} catch {
		return null;
	}
}
function ty(e) {
	if (typeof e != "string" || e.length > 500 || !e.startsWith("https://")) return !1;
	let t = e.indexOf("/", 8), n = e.indexOf("{id}"), r = e.indexOf("#");
	return t !== -1 && n > t && (r === -1 || !e.includes("{id}", r)) && mv.test(e.split("{id}").join("id"));
}
function ny(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return null;
	let t = e, n = t.name, r = t.template, i = t.aspect ?? "16/9", a = t.title ?? n;
	if (typeof n != "string" || !pv.test(n)) return null;
	let o = ey(t.match, "match"), s = ey(t.id, "id");
	return !o || !s || !ty(r) || !dv.includes(i) || typeof a != "string" || a === "" || a.length > 120 || [...a].some((e) => e.charCodeAt(0) < 32 || e.charCodeAt(0) === 127) ? null : {
		name: n,
		match: o,
		id: s,
		template: r,
		aspect: i,
		title: a
	};
}
function ry(e) {
	let t = Array.isArray(e) ? e : e && typeof e == "object" ? e.providers : null, n = [];
	for (let e of Array.isArray(t) ? t : []) {
		let t = ny(e);
		t && n.length < 20 && !n.some((e) => e.name === t.name) && n.push(t);
	}
	return n;
}
var iy = (e, t) => t !== "" && t.length <= 128 && !/^\.+$/.test(t) && e.id.test(t);
function ay(e, t) {
	if (!iy(e, t)) return null;
	try {
		return e.template.split("{id}").join(encodeURIComponent(t));
	} catch {
		return null;
	}
}
var oy = (e, t) => e.find((e) => e.name === t);
function sy(e, t) {
	if (t.length > 2048) return null;
	for (let n of e) {
		let e = n.match.exec(t), r = e ? e.groups?.id ?? e[1] ?? "" : "";
		if (e && iy(n, r)) return {
			provider: n.name,
			id: r
		};
	}
	return null;
}
function cy(e, t, n = "") {
	if (n !== "" || !t || typeof t != "object") return null;
	let r = Object.entries(t).map(([e]) => e).sort(), { provider: i, id: a } = t;
	if (r.join(",") !== "id,provider" || typeof i != "string" || typeof a != "string") return null;
	let o = oy(e, i);
	return o && ay(o, a) !== null ? {
		provider: i,
		id: a
	} : null;
}
var ly = (e) => /^[A-Za-z0-9_.~-]+$/.test(e) ? e : `"${e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/\n/g, "&#10;").replace(/\r/g, "&#13;")}"`, uy = (e) => `::${uv}{provider=${ly(e.provider)} id=${ly(e.id)}}`, dy = (e) => e.aspect.replace("/", "-");
function fy(e, t) {
	for (let n of e.querySelectorAll(":scope > script[type=\"application/json\"][data-nowo-milkdown-embeds]")) if ((n.nonce || n.getAttribute("nonce") || "") === t) try {
		return ry(JSON.parse(String(n.textContent)));
	} catch {}
	return [];
}
// src/Resources/assets/src/ui/embed-dialog.ts
var py = 0;
function my(e, t) {
	let n = `nowo-milkdown-embed-dialog-${++py}`, r = document.createElement("dialog");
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
function hy(e, t, n) {
	let r = document.createElement("button");
	return r.type = "submit", r.value = t, r.className = `nowo-milkdown-embed-dialog__button${n ? " nowo-milkdown-embed-dialog__button--primary" : ""}`, r.textContent = e, r;
}
function gy(e, t) {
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
async function _y(e, t, n) {
	let r = my(e, W(t, "embed.choose")), i = document.createElement("p");
	i.textContent = W(t, "embed.choose_text", { title: n.title }), r.body.append(i);
	let a = hy(W(t, "embed.embed"), "embed", !0);
	return a.autofocus = !0, r.actions.append(a, hy(W(t, "embed.keep_link"), "link", !1)), await gy(r, () => !0) === "embed";
}
async function e2(e, t) {
	let n = my(e, W(t, "embed.prompt")), r = n.dialog.getAttribute("aria-labelledby").replace(/-title$/, ""), i = document.createElement("label");
	i.className = "nowo-milkdown-embed-dialog__field", i.htmlFor = `${r}-url`, i.textContent = W(t, "embed.url");
	let a = document.createElement("input");
	a.type = "url", a.id = `${r}-url`, a.name = "url", a.required = !0, a.autocomplete = "off", a.spellcheck = !1, a.autofocus = !0, a.setAttribute("inputmode", "url");
	let o = document.createElement("p");
	o.id = `${r}-error`, o.className = "nowo-milkdown-embed-dialog__error", a.setAttribute("aria-describedby", o.id), n.body.append(i, a, o);
	let s = hy(W(t, "embed.cancel"), "cancel", !1);
	s.type = "button", s.dataset.close = "", n.actions.append(hy(W(t, "embed.insert"), "embed", !0), s);
	let c = null;
	return a.addEventListener("input", () => {
		o.textContent = "", a.removeAttribute("aria-invalid");
	}), await gy(n, (e) => e !== "embed" || (c = sy(t.embeds, a.value.trim())) ? !0 : (o.textContent = W(t, "embed.invalid", { providers: t.embeds.map((e) => e.title).join(", ") }), a.setAttribute("aria-invalid", "true"), a.focus(), !1)) === "embed" ? c : null;
}
// src/Resources/assets/src/embed/commands.ts
var t2 = (e) => e.dom.closest(".nowo-milkdown") ?? document.body;
function n2(e, t) {
	let n = e.state.schema.nodes.embed;
	if (!n) return !1;
	ua(e);
	let { $from: r } = e.state.selection;
	return e.dispatch(e.state.tr.replaceWith(r.before(), r.after(), n.create(t)).scrollIntoView()), !0;
}
async function r2(e, t) {
	await new Promise((e) => setTimeout(e));
	let n = await e2(t2(e), t);
	return !n || e.isDestroyed ? !1 : (n2(e, n), e.focus(), !0);
}
function i2(e, t, n, r, i) {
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
function a2(e) {
	return (t, n) => {
		if (!t.editable || e.embeds.length === 0) return !1;
		let r = (n.clipboardData?.getData("text/plain") ?? "").trim();
		if (r === "" || r.length > 2048 || /\s/.test(r)) return !1;
		let i = sy(e.embeds, r), a = t.state.schema.marks.link;
		if (!i || !a || !t.state.selection.$from.parent.isTextblock) return !1;
		n.preventDefault();
		let o = t.state.selection.from;
		t.dispatch(t.state.tr.replaceSelectionWith(t.state.schema.text(r, [a.create({ href: r })]), !1).scrollIntoView());
		let s = oy(e.embeds, i.provider);
		return _y(t2(t), e, s).then((e) => {
			t.isDestroyed || (e && i2(t, o, o + r.length, r, i), t.focus());
		}), !0;
	};
}
// src/Resources/assets/src/icons/open.ts
var o2 = {
	picker: () => import("./chunks/icon-picker-BrKkqN_L.js"),
	catalog: () => import("./chunks/catalog-yivAzdL_.js")
};
async function s2(e) {
	return e.catalogUrl ? (await o2.catalog()).catalog() : [];
}
function c2(e, t) {
	let n = e.state.schema.nodes.tablerIcon;
	if (!n) return;
	let { $from: r } = e.state.selection;
	r.parent.inlineContent && !r.parent.type.spec.code && r.parent.type.contentMatch.matchType(n) || ua(e), e.dispatch(e.state.tr.replaceSelectionWith(n.create({ name: t }), !1).insertText(" ").scrollIntoView());
}
async function l2(e, t, n = "") {
	let { open: r } = await o2.picker();
	if (e.isDestroyed) return;
	let i = e.dom.closest(".nowo-milkdown") ?? document.body, a = e.state.selection.from, o = e.coordsAtPos(a);
	r({
		host: i,
		runtime: t,
		x: o.left,
		y: o.bottom + 4,
		query: n,
		entries: () => s2(t),
		onPick: (t) => {
			e.focus(), a <= e.state.doc.content.size && e.state.selection.from !== a && e.dispatch(e.state.tr.setSelection(z.near(e.state.doc.resolve(a)))), t && c2(e, t);
		},
		onClose: (t) => {
			t && e.focus();
		}
	});
}
// src/Resources/assets/src/plugins/editable.ts
var u2 = /* @__PURE__ */ new WeakMap();
function d2(e, t) {
	let n = u2.get(e);
	return n || (n = /* @__PURE__ */ new Set(), u2.set(e, n)), n.add(t), () => n.delete(t);
}
var f2 = V(() => new F({
	key: new P("nowo-editable-watch"),
	view: (e) => {
		let t = e.editable;
		return { update: (e) => {
			if (e.editable !== t) {
				t = e.editable;
				for (let t of [...u2.get(e) ?? []]) t();
			}
		} };
	}
}));
// src/Resources/assets/src/nodes/embed.ts
function p2(e) {
	try {
		return e.get(G.key).embeds;
	} catch {
		return [];
	}
}
function m2(e, t, n, r) {
	let i = p2(e);
	if (i.length === 0) return !1;
	let a = cy(i, r, n);
	return a ? (t.addNode(t.schema.nodes.embed, a), !0) : (t.openNode(t.schema.nodes.paragraph), t.addText(function(e, t) {
		let n = Object.entries(t ?? {}).filter(([, e]) => e != null).map(([e, t]) => `${e}=${ly(String(t))}`).join(" ");
		return `::${uv}${e ? `[${e}]` : ""}${n ? `{${n}}` : ""}`;
	}(n, r)), t.closeNode(), !0);
}
var h2 = tn("embed", (e) => ({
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
			return cy(p2(e), {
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
function g2(e, t, n) {
	let r = oy(e.embeds, t), i = r ? ay(r, n) : null, a = document.createElement("div");
	a.className = `nowo-milkdown-embed${r ? ` nowo-milkdown-embed--${dy(r)}` : ""}`, a.contentEditable = "false", a.dataset.embedProvider = t, a.dataset.embedId = n, a.setAttribute("role", "group");
	let o = r?.title ?? t;
	a.setAttribute("aria-label", W(e, "embed.region", { title: o }));
	let s = document.createElement("div");
	s.className = "nowo-milkdown-embed__box";
	let c = document.createElement("div");
	c.className = "nowo-milkdown-embed__placeholder";
	let l = document.createElement("strong");
	l.textContent = o;
	let u = i !== null && function(e) {
		try {
			return new URL(e).origin === globalThis.location?.origin;
		} catch {
			return !0;
		}
	}(i), d;
	if (i && u) {
		let e = document.createElement("a");
		e.href = i, e.rel = "noopener noreferrer", e.target = "_blank", e.textContent = i, d = e;
	} else d = document.createElement("span"), d.textContent = i ? W(e, "embed.loading", { title: o }) : `${t} · ${n}`;
	if (c.append(l, d), s.append(c), r && i && !u) {
		let e = document.createElement("iframe");
		e.className = "nowo-milkdown-embed__frame", e.setAttribute("sandbox", fv), e.setAttribute("referrerpolicy", "no-referrer"), e.setAttribute("loading", "lazy"), e.setAttribute("allow", "fullscreen"), e.title = r.title, e.addEventListener("load", () => a.classList.add("nowo-milkdown-embed--loaded"), { once: !0 }), e.src = i, s.append(e);
	}
	return a.append(s), a;
}
var _2 = [h2, sn(h2.node, (e) => (t) => ({
	dom: g2(e.get(G.key), t.attrs.provider, t.attrs.id),
	ignoreMutation: () => !0
}))].flat(), e4 = (e) => typeof e.name == "string" && ga(e.name) ? e.name : "div", t4 = (e) => e?.type === "paragraph" && e.data?.directiveLabel === !0, n4 = (e) => typeof e.value == "string" ? e.value : (e.children ?? []).map(n4).join(""), r4 = tn("containerDirective", () => ({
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
			return ga(n) ? {
				name: n,
				label: "",
				attributes: ha(K(t.dataset.attributes))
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
			let r = [...t.children ?? []], i = t4(r[0]) ? n4(r.shift()) : "";
			r.length === 0 && r.push({
				type: "paragraph",
				children: []
			}), e.openNode(n, {
				name: e4(t),
				label: i,
				attributes: ha(ma(t.attributes))
			}).next(r).closeNode();
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === "containerDirective",
		runner: (e, t) => {
			e.openNode("containerDirective", void 0, {
				name: t.attrs.name,
				attributes: K(t.attrs.attributes)
			}), t.attrs.label && e.addNode("paragraph", [{
				type: "text",
				value: t.attrs.label
			}], void 0, { data: { directiveLabel: !0 } }), e.next(t.content).closeNode();
		}
	}
})), i4 = tn("leafDirective", (e) => ({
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
			return ga(n) ? {
				name: n,
				label: "",
				attributes: ha(K(t.dataset.attributes))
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
			i.name === "embed" && m2(e, t, n4(i), i.attributes) || t.addNode(r, {
				name: e4(n),
				label: n4(n),
				attributes: ha(ma(n.attributes))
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
				attributes: K(t.attrs.attributes)
			});
		}
	}
})), a4 = en("textDirective", () => ({
	attrs: {
		name: { default: "mark" },
		attributes: { default: "{}" }
	},
	inclusive: !1,
	parseDOM: [{
		tag: "mark[data-directive]",
		getAttrs: (e) => {
			let t = e, n = t.dataset.directive ?? "";
			return ga(n) ? {
				name: n,
				attributes: ha(K(t.dataset.attributes))
			} : !1;
		}
	}],
	toDOM: (e) => {
		let t = K(e.attrs.attributes), n = e.attrs.name === "mark" ? ro(t) : "none", r = e.attrs.name === "mark" ? eo(t) : null;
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
				name: e4(t),
				attributes: ha(ma(t.attributes))
			}), e.next(t.children), e.closeMark(n);
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === "textDirective",
		runner: (e, t) => {
			e.withMark(t, "textDirective", void 0, {
				name: t.attrs.name,
				attributes: K(t.attrs.attributes)
			});
		}
	}
}));
function o4(e, t, n, r, i) {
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
function s4(e, t, n, r) {
	let i = t();
	if (i === void 0 || i >= e.state.doc.content.size) return;
	let a = e.state.doc.nodeAt(i);
	if (!a) return;
	let o = {
		...K(a.attrs.attributes),
		[n]: r ?? ""
	};
	r === null && delete o[n], e.dispatch(e.state.tr.setNodeMarkup(i, void 0, {
		...a.attrs,
		attributes: ha(o)
	}));
}
function c4(e, t, n, r) {
	let i = no(t), a = document.createElement("button"), o;
	if (a.type = "button", a.className = "nowo-milkdown-directive__icon", a.setAttribute("aria-haspopup", "dialog"), a.setAttribute("aria-label", i ? W(e, "directive.callout_icon", { name: i.kind === "tabler" ? i.name : i.value }) : W(e, "directive.callout_icon_none")), a.disabled = !n.editable, i?.kind === "emoji") o = document.createElement("span"), o.className = "nowo-milkdown-directive__emoji", o.textContent = i.value;
	else if (i) {
		let t = i.name, n = () => {
			let e = document.createElement("span");
			return e.className = "nowo-milkdown-directive__icon-name", e.setAttribute("aria-hidden", "true"), e.textContent = t, e;
		};
		if ((o = gi(e, t) ?? n()) instanceof SVGElement && (!e.icons.has(t) || !e.spriteUrl)) {
			let e = o, r = () => e.replaceWith(n());
			o2.catalog().then((e) => {
				e.hasIcon(t) || r();
			}).catch(r);
		}
	} else o = so("mood-plus");
	return o?.setAttribute("aria-hidden", "true"), o && a.append(o), a.addEventListener("click", () => {
		if (!n.editable) return;
		let i = a.getBoundingClientRect(), o = n.dom.closest(".nowo-milkdown") ?? document.body, s = () => {
			let e = r();
			((e === void 0 ? null : n.nodeDOM(e))?.querySelector(".nowo-milkdown-directive__icon") ?? a).focus();
		};
		o2.picker().then(({ open: a }) => a({
			host: o,
			runtime: e,
			x: i.left,
			y: i.bottom + 4,
			current: t.icon ?? null,
			emoji: !0,
			icons: _i(e),
			allowNone: !0,
			entries: () => s2(e),
			onPick: (e) => {
				s4(n, r, "icon", e), s();
			},
			onClose: (e) => {
				e && s();
			}
		}));
	}), a;
}
function l4(e, t, n, r) {
	let i = document.createElement("div");
	i.className = "nowo-milkdown-directive__header", i.contentEditable = "false";
	let a = K(t.attrs.attributes), o = t.attrs.name;
	if (o === "callout") i.append(c4(e, a, n, r), o4(W(e, "directive.callout_type"), to, io(a), (t) => W(e, `directive.callout.${t}`), (e) => s4(n, r, "type", e)));
	else if (o === "details") {
		let t = document.createElement("label");
		t.className = "nowo-milkdown-directive__field";
		let o = document.createElement("span");
		o.textContent = W(e, "directive.summary");
		let s = document.createElement("input");
		s.type = "text", s.value = a.summary ?? "", s.addEventListener("change", () => s4(n, r, "summary", s.value)), t.append(o, s), i.append(t);
	} else o === "align" ? i.append(o4(W(e, "directive.align"), ao, _a(a), (t) => W(e, `directive.align.${t}`), (e) => s4(n, r, "align", e))) : i.textContent = o;
	return i;
}
function u4(e, t, n, r) {
	let i = K(t.attrs.attributes), a = t.attrs.name;
	if (a === "details") {
		n.classList.add("nowo-md-details");
		let e = document.createElement("div");
		return e.className = "nowo-milkdown-directive__summary", e.contentEditable = "false", e.textContent = i.summary ?? (t.attrs.label || "…"), e;
	}
	if (a !== "callout") return null;
	n.classList.add("nowo-md-callout", `nowo-md-callout--${io(i)}`);
	let o = no(i), s = null;
	if (o?.kind === "emoji") s = document.createElement("span"), s.className = "nowo-md-callout__icon nowo-md-callout__emoji", s.setAttribute("data-emoji", o.value);
	else if (o) {
		let t = gi(e, o.name);
		if (t && (t.setAttribute("class", "nowo-md-icon nowo-md-callout__icon"), s = t, !e.icons.has(o.name) || !e.spriteUrl)) {
			let e = () => {
				t.remove(), n.classList.remove("nowo-md-callout--icon"), r.classList.remove("nowo-md-callout__body");
			};
			o2.catalog().then((t) => {
				t.hasIcon(o.name) || e();
			}).catch(e);
		}
	}
	return s ? (s.setAttribute("aria-hidden", "true"), s.setAttribute("contenteditable", "false"), n.classList.add("nowo-md-callout--icon"), r.classList.add("nowo-md-callout__body"), s) : null;
}
var d4 = [
	r4,
	sn(r4.node, (e) => (t, n, r) => {
		let i = e.get(G.key), a = document.createElement("div"), o = document.createElement("div"), s = t, c = null, l = (e) => {
			let t = K(e.attrs.attributes), s = e.attrs.name, l = s === "align" ? eo(t) : null, u = s === "align" ? pa(t) : null;
			a.className = `nowo-milkdown-directive nowo-milkdown-directive--${s}${l ? ` nowo-milkdown-color--${l}` : ""}${u ? ` nowo-milkdown-bg--${u}` : ""}`, o.className = "nowo-milkdown-directive__content", a.dataset.directive = s, s === "callout" ? (a.dataset.type = io(t), a.setAttribute("role", "note"), a.setAttribute("aria-label", W(i, `directive.callout.${io(t)}`))) : s === "align" && (a.dataset.align = _a(t));
			let d = n.editable ? l4(i, e, n, r) : u4(i, e, a, o);
			c && c.remove(), (c = d) && a.insertBefore(c, o);
		};
		return a.append(o), l(t), {
			dom: a,
			contentDOM: o,
			update: (e) => e.type.name !== "containerDirective" || e.attrs.name !== t.attrs.name ? !1 : (s = e, l(e), !0),
			stopEvent: (e) => c?.contains(e.target) ?? !1,
			ignoreMutation: (e) => !o.contains(e.target),
			destroy: d2(n, () => l(s))
		};
	}),
	i4,
	sn(i4.node, (e) => (t) => {
		let n = e.get(G.key);
		if (t.attrs.name === "file") {
			let e = uo(t.attrs.label, K(t.attrs.attributes), {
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
		let i = K(t.attrs.attributes), a = document.createElement("strong");
		a.textContent = t.attrs.name;
		let o = document.createElement("span");
		return o.textContent = [t.attrs.label, ...Object.entries(i).map(([e, t]) => `${e}=${t}`)].filter(Boolean).join(" · "), r.append(a, o), {
			dom: r,
			ignoreMutation: () => !0
		};
	}),
	a4,
	_2
].flat();
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/factory-attributes.js
function f4(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m) {
	let h, g;
	return function(t) {
		return e.enter(r), e.enter(i), e.consume(t), e.exit(i), _;
	};
	function _(t) {
		return t === 35 ? (h = o, v(t)) : t === 46 ? (h = s, v(t)) : m && gt(t) ? M(e, _, "whitespace")(t) : !m && dt(t) ? mt(e, _)(t) : t === null || L(t) || me(t) || it(t) && t !== 45 && t !== 95 ? te(t) : (e.enter(a), e.enter(c), e.consume(t), x);
	}
	function v(t) {
		let n = h + "Marker";
		return e.enter(a), e.enter(h), e.enter(n), e.consume(t), e.exit(n), y;
	}
	function y(t) {
		if (t === null || t === 34 || t === 35 || t === 39 || t === 46 || t === 60 || t === 61 || t === 62 || t === 96 || t === 125 || dt(t)) return n(t);
		let r = h + "Value";
		return e.enter(r), e.consume(t), b;
	}
	function b(t) {
		if (t === null || t === 34 || t === 39 || t === 60 || t === 61 || t === 62 || t === 96) return n(t);
		if (t === 35 || t === 46 || t === 125 || dt(t)) {
			let n = h + "Value";
			return e.exit(n), e.exit(h), e.exit(a), _(t);
		}
		return e.consume(t), b;
	}
	function x(t) {
		return t === null || L(t) || me(t) || it(t) && t !== 45 && t !== 46 && t !== 58 && t !== 95 ? (e.exit(c), m && gt(t) ? M(e, S, "whitespace")(t) : !m && dt(t) ? mt(e, S)(t) : S(t)) : (e.consume(t), x);
	}
	function S(t) {
		return t === 61 ? (e.enter(l), e.consume(t), e.exit(l), C) : (e.exit(a), _(t));
	}
	function C(t) {
		return t === null || t === 60 || t === 61 || t === 62 || t === 96 || t === 125 || m && L(t) ? n(t) : t === 34 || t === 39 ? (e.enter(u), e.enter(f), e.consume(t), e.exit(f), g = t, w) : m && gt(t) ? M(e, C, "whitespace")(t) : !m && dt(t) ? mt(e, C)(t) : (e.enter(d), e.enter(p), e.consume(t), g = void 0, ee);
	}
	function ee(t) {
		return t === null || t === 34 || t === 39 || t === 60 || t === 61 || t === 62 || t === 96 ? n(t) : t === 125 || dt(t) ? (e.exit(p), e.exit(d), e.exit(a), _(t)) : (e.consume(t), ee);
	}
	function w(t) {
		return t === g ? (e.enter(f), e.consume(t), e.exit(f), e.exit(u), e.exit(a), D) : (e.enter(d), T(t));
	}
	function T(t) {
		return t === g ? (e.exit(d), w(t)) : t === null ? n(t) : L(t) ? m ? n(t) : mt(e, T)(t) : (e.enter(p), e.consume(t), E);
	}
	function E(t) {
		return t === g || t === null || L(t) ? (e.exit(p), T(t)) : (e.consume(t), E);
	}
	function D(e) {
		return e === 125 || dt(e) ? _(e) : te(e);
	}
	function te(a) {
		return a === 125 ? (e.enter(i), e.consume(a), e.exit(i), e.exit(r), t) : n(a);
	}
}
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/factory-label.js
function p4(e, t, n, r, i, a, o) {
	let s = 0, c = 0, l;
	return function(t) {
		return e.enter(r), e.enter(i), e.consume(t), e.exit(i), u;
	};
	function u(n) {
		return n === 93 ? (e.enter(i), e.consume(n), e.exit(i), e.exit(r), t) : (e.enter(a), d(n));
	}
	function d(t) {
		if (t === 93 && !c) return m(t);
		let n = e.enter("chunkText", {
			_contentTypeTextTrailing: !0,
			contentType: "text",
			previous: l
		});
		return l && (l.next = n), l = n, f(t);
	}
	function f(t) {
		return t === null || s > 999 || t === 91 && ++c > 32 ? n(t) : t === 93 && !c-- ? (e.exit("chunkText"), m(t)) : L(t) ? o ? n(t) : (e.consume(t), e.exit("chunkText"), d) : (e.consume(t), t === 92 ? p : f);
	}
	function p(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), s++, f) : f(t);
	}
	function m(n) {
		return e.exit(a), e.enter(i), e.consume(n), e.exit(i), e.exit(r), t;
	}
}
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/factory-name.js
function m4(e, t, n, r) {
	let i = this;
	return function(t) {
		return t === null || L(t) || it(t) || me(t) ? n(t) : (e.enter(r), e.consume(t), a);
	};
	function a(o) {
		return o === null || L(o) || me(o) || it(o) && o !== 45 && o !== 95 ? (e.exit(r), i.previous === 45 || i.previous === 95 ? n(o) : t(o)) : (e.consume(o), a);
	}
}
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/directive-container.js
var h4 = {
	tokenize: function(e, t, n) {
		let r = this, i = r.events[r.events.length - 1], a = i && i[1].type === "linePrefix" ? i[2].sliceSerialize(i[1], !0).length : 0, o = 0, s;
		return function(t) {
			return e.enter("directiveContainer"), e.enter("directiveContainerFence"), e.enter("directiveContainerSequence"), c(t);
		};
		function c(t) {
			return t === 58 ? (e.consume(t), o++, c) : o < 3 ? n(t) : (e.exit("directiveContainerSequence"), m4.call(r, e, l, n, "directiveContainerName")(t));
		}
		function l(t) {
			return t === 91 ? e.attempt(g4, u, u)(t) : u(t);
		}
		function u(t) {
			return t === 123 ? e.attempt(_4, d, d)(t) : d(t);
		}
		function d(t) {
			return M(e, f, "whitespace")(t);
		}
		function f(i) {
			return e.exit("directiveContainerFence"), i === null ? S(i) : L(i) ? r.interrupt ? t(i) : e.attempt(e3, p, S)(i) : n(i);
		}
		function p(t) {
			return t === null ? S(t) : L(t) ? e.check(e3, v, S)(t) : (e.enter("directiveContainerContent"), m(t));
		}
		function m(t) {
			return e.attempt({
				tokenize: C,
				partial: !0
			}, x, a ? M(e, h, "linePrefix", a + 1) : h)(t);
		}
		function h(t) {
			return t === null ? x(t) : L(t) ? e.check(e3, _, x)(t) : _(t);
		}
		function g(t) {
			if (t === null) {
				let n = e.exit("chunkDocument");
				return r.parser.lazy[n.start.line] = !1, x(t);
			}
			return L(t) ? e.check(e3, y, b)(t) : (e.consume(t), g);
		}
		function _(t) {
			let n = e.enter("chunkDocument", {
				contentType: "document",
				previous: s
			});
			return s && (s.next = n), s = n, g(t);
		}
		function v(t) {
			return e.enter("directiveContainerContent"), m(t);
		}
		function y(t) {
			e.consume(t);
			let n = e.exit("chunkDocument");
			return r.parser.lazy[n.start.line] = !1, m;
		}
		function b(t) {
			let n = e.exit("chunkDocument");
			return r.parser.lazy[n.start.line] = !1, x(t);
		}
		function x(t) {
			return e.exit("directiveContainerContent"), S(t);
		}
		function S(n) {
			return e.exit("directiveContainer"), t(n);
		}
		function C(e, t, n) {
			let i = 0;
			return M(e, function(t) {
				return e.enter("directiveContainerFence"), e.enter("directiveContainerSequence"), a(t);
			}, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
			function a(t) {
				return t === 58 ? (e.consume(t), i++, a) : i < o ? n(t) : (e.exit("directiveContainerSequence"), M(e, s, "whitespace")(t));
			}
			function s(r) {
				return r === null || L(r) ? (e.exit("directiveContainerFence"), t(r)) : n(r);
			}
		}
	},
	concrete: !0
}, g4 = {
	tokenize: function(e, t, n) {
		return p4(e, t, n, "directiveContainerLabel", "directiveContainerLabelMarker", "directiveContainerLabelString", !0);
	},
	partial: !0
}, _4 = {
	tokenize: function(e, t, n) {
		return f4(e, t, n, "directiveContainerAttributes", "directiveContainerAttributesMarker", "directiveContainerAttribute", "directiveContainerAttributeId", "directiveContainerAttributeClass", "directiveContainerAttributeName", "directiveContainerAttributeInitializerMarker", "directiveContainerAttributeValueLiteral", "directiveContainerAttributeValue", "directiveContainerAttributeValueMarker", "directiveContainerAttributeValueData", !0);
	},
	partial: !0
}, e3 = {
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i;
		};
		function i(e) {
			return r.parser.lazy[r.now().line] ? n(e) : t(e);
		}
	},
	partial: !0
}, t3 = { tokenize: function(e, t, n) {
	let r = this;
	return function(t) {
		return e.enter("directiveLeaf"), e.enter("directiveLeafSequence"), e.consume(t), i;
	};
	function i(t) {
		return t === 58 ? (e.consume(t), e.exit("directiveLeafSequence"), m4.call(r, e, a, n, "directiveLeafName")) : n(t);
	}
	function a(t) {
		return t === 91 ? e.attempt(n3, o, o)(t) : o(t);
	}
	function o(t) {
		return t === 123 ? e.attempt(r3, s, s)(t) : s(t);
	}
	function s(t) {
		return M(e, c, "whitespace")(t);
	}
	function c(r) {
		return r === null || L(r) ? (e.exit("directiveLeaf"), t(r)) : n(r);
	}
} }, n3 = {
	tokenize: function(e, t, n) {
		return p4(e, t, n, "directiveLeafLabel", "directiveLeafLabelMarker", "directiveLeafLabelString", !0);
	},
	partial: !0
}, r3 = {
	tokenize: function(e, t, n) {
		return f4(e, t, n, "directiveLeafAttributes", "directiveLeafAttributesMarker", "directiveLeafAttribute", "directiveLeafAttributeId", "directiveLeafAttributeClass", "directiveLeafAttributeName", "directiveLeafAttributeInitializerMarker", "directiveLeafAttributeValueLiteral", "directiveLeafAttributeValue", "directiveLeafAttributeValueMarker", "directiveLeafAttributeValueData", !0);
	},
	partial: !0
}, i3 = {
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return e.enter("directiveText"), e.enter("directiveTextMarker"), e.consume(t), e.exit("directiveTextMarker"), m4.call(r, e, i, n, "directiveTextName");
		};
		function i(t) {
			return t === 58 ? n(t) : t === 91 ? e.attempt(a3, a, a)(t) : a(t);
		}
		function a(t) {
			return t === 123 ? e.attempt(o3, o, o)(t) : o(t);
		}
		function o(n) {
			return e.exit("directiveText"), t(n);
		}
	},
	previous: function(e) {
		return e !== 58 || this.events[this.events.length - 1][1].type === "characterEscape";
	}
}, a3 = {
	tokenize: function(e, t, n) {
		return p4(e, t, n, "directiveTextLabel", "directiveTextLabelMarker", "directiveTextLabelString");
	},
	partial: !0
}, o3 = {
	tokenize: function(e, t, n) {
		return f4(e, t, n, "directiveTextAttributes", "directiveTextAttributesMarker", "directiveTextAttribute", "directiveTextAttributeId", "directiveTextAttributeClass", "directiveTextAttributeName", "directiveTextAttributeInitializerMarker", "directiveTextAttributeValueLiteral", "directiveTextAttributeValue", "directiveTextAttributeValueMarker", "directiveTextAttributeValueData");
	},
	partial: !0
}, s3 = /* @__PURE__ */ "AElig.AMP.Aacute.Acirc.Agrave.Aring.Atilde.Auml.COPY.Ccedil.ETH.Eacute.Ecirc.Egrave.Euml.GT.Iacute.Icirc.Igrave.Iuml.LT.Ntilde.Oacute.Ocirc.Ograve.Oslash.Otilde.Ouml.QUOT.REG.THORN.Uacute.Ucirc.Ugrave.Uuml.Yacute.aacute.acirc.acute.aelig.agrave.amp.aring.atilde.auml.brvbar.ccedil.cedil.cent.copy.curren.deg.divide.eacute.ecirc.egrave.eth.euml.frac12.frac14.frac34.gt.iacute.icirc.iexcl.igrave.iquest.iuml.laquo.lt.macr.micro.middot.nbsp.not.ntilde.oacute.ocirc.ograve.ordf.ordm.oslash.otilde.ouml.para.plusmn.pound.quot.raquo.reg.sect.shy.sup1.sup2.sup3.szlig.thorn.times.uacute.ucirc.ugrave.uml.uuml.yacute.yen.yuml".split("."), c3 = {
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
function l3(e) {
	let t = typeof e == "string" ? e.charCodeAt(0) : e;
	return t >= 48 && t <= 57;
}
// node_modules/.pnpm/is-hexadecimal@2.0.1/node_modules/is-hexadecimal/index.js
function u3(e) {
	let t = typeof e == "string" ? e.charCodeAt(0) : e;
	return t >= 97 && t <= 102 || t >= 65 && t <= 70 || t >= 48 && t <= 57;
}
// node_modules/.pnpm/is-alphanumerical@2.0.1/node_modules/is-alphanumerical/index.js
function d3(e) {
	return function(e) {
		let t = typeof e == "string" ? e.charCodeAt(0) : e;
		return t >= 97 && t <= 122 || t >= 65 && t <= 90;
	}(e) || l3(e);
}
// node_modules/.pnpm/parse-entities@4.0.2/node_modules/parse-entities/lib/index.js
var f3 = [
	"",
	"Named character references must be terminated by a semicolon",
	"Numeric character references must be terminated by a semicolon",
	"Named character references cannot be empty",
	"Numeric character references cannot be empty",
	"Named character references must be known",
	"Numeric character references cannot be disallowed",
	"Numeric character references cannot be outside the permissible Unicode range"
];
function p3(e, t) {
	let n = t || {}, r = typeof n.additional == "string" ? n.additional.charCodeAt(0) : n.additional, i = [], a = 0, o = -1, s = "", c, l;
	n.position && ("start" in n.position || "indent" in n.position ? (l = n.position.indent, c = n.position.start) : c = n.position);
	let u = (c ? c.line : 0) || 1, d = (c ? c.column : 0) || 1, f = m(), p;
	for (a--; ++a <= e.length;) if (p === 10 && (d = (l ? l[o] : 0) || 1), (p = e.charCodeAt(a)) === 38) {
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
		let _ = "", v = "", y = "", b = u === "named" ? d3 : u === "decimal" ? l3 : u3;
		for (l--; ++l <= e.length;) {
			let t = e.charCodeAt(l);
			if (!b(t)) break;
			y += String.fromCharCode(t), u === "named" && s3.includes(y) && (_ = y, v = st(y));
		}
		let x = e.charCodeAt(l) === 59;
		if (x) {
			l++;
			let e = u === "named" && st(y);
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
						n === 61 ? (h(t, S), v = "") : d3(n) ? v = "" : h(t, S);
					} else h(t, S);
				}
				C = v;
			} else {
				x || h(2, S);
				let e = Number.parseInt(y, u === "hexadecimal" ? 16 : 10);
				if (m3(e)) h(7, S), C = "�";
				else if (e in c3) h(6, S), C = c3[e];
				else {
					let t = "";
					h3(e) && h(6, S), e > 65535 && (e -= 65536, t += String.fromCharCode(e >>> 10 | 55296), e = 56320 | e & 1023), C = t + String.fromCharCode(e);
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
		n.warning && (r = m(), r.column += t, r.offset += t, n.warning.call(n.warningContext || void 0, f3[e], r, e));
	}
	function g() {
		s &&= (i.push(s), n.text && n.text.call(n.textContext || void 0, s, {
			start: f,
			end: m()
		}), "");
	}
}
function m3(e) {
	return e >= 55296 && e <= 57343 || e > 1114111;
}
function h3(e) {
	return e >= 1 && e <= 8 || e === 11 || e >= 13 && e <= 31 || e >= 127 && e <= 159 || e >= 64976 && e <= 65007 || (e & 65535) == 65535 || (e & 65535) == 65534;
}
// node_modules/.pnpm/stringify-entities@4.0.4/node_modules/stringify-entities/lib/core.js
var g3 = /["&'<>`]/g, _3 = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g, e6 = /[\x01-\t\v\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g, t6 = /[|\\{}()[\]^$+*?.]/g, n6 = /* @__PURE__ */ new WeakMap();
function r6(e, t) {
	var n, r;
	return e = e.replace(t.subset ? (n = t.subset, (r = n6.get(n)) || (r = i6(n), n6.set(n, r)), r) : g3, i), t.subset || t.escapeOnly ? e : e.replace(_3, function(e, n, r) {
		return t.format((e.charCodeAt(0) - 55296) * 1024 + e.charCodeAt(1) - 56320 + 65536, r.charCodeAt(n + 2), t);
	}).replace(e6, i);
	function i(e, n, r) {
		return t.format(e.charCodeAt(0), r.charCodeAt(n + 1), t);
	}
}
function i6(e) {
	let t = [], n = -1;
	for (; ++n < e.length;) t.push(e[n].replace(t6, "\\$&"));
	return RegExp("(?:" + t.join("|") + ")", "g");
}
// node_modules/.pnpm/stringify-entities@4.0.4/node_modules/stringify-entities/lib/util/format-basic.js
function a6(e) {
	return "&#x" + e.toString(16).toUpperCase() + ";";
}
// node_modules/.pnpm/mdast-util-directive@3.2.1/node_modules/mdast-util-directive/lib/index.js
var o6 = {}.hasOwnProperty, s6 = {}, c6 = {}, l6 = /^[^\t\n\r "#'.<=>`}]+$/, u6 = /^[^\t\n\r "'<=>`}]+$/;
function d6(e) {
	let t = e || s6;
	return {
		canContainEols: ["textDirective"],
		enter: {
			directiveContainer: p6,
			directiveContainerAttributes: rb,
			directiveContainerLabel: eb,
			directiveLeaf: m6,
			directiveLeafAttributes: rb,
			directiveText: h6,
			directiveTextAttributes: rb
		},
		exit: {
			directiveContainer: mb,
			directiveContainerAttributeClass: ib,
			directiveContainerAttributeClassValue: sb,
			directiveContainerAttributeId: ib,
			directiveContainerAttributeIdValue: ob,
			directiveContainerAttributeName: lb,
			directiveContainerAttributeValue: cb,
			directiveContainerAttributeValueLiteral: ab,
			directiveContainerAttributes: ub,
			directiveContainerLabel: tb,
			directiveContainerName: _6,
			directiveContainerSequence: n,
			directiveLeaf: mb,
			directiveLeafAttributeClass: ib,
			directiveLeafAttributeClassValue: sb,
			directiveLeafAttributeId: ib,
			directiveLeafAttributeIdValue: ob,
			directiveLeafAttributeName: lb,
			directiveLeafAttributeValue: cb,
			directiveLeafAttributeValueLiteral: ab,
			directiveLeafAttributes: ub,
			directiveLeafLabel: nb,
			directiveLeafName: _6,
			directiveLeafSequence: n,
			directiveText: mb,
			directiveTextAttributeClass: ib,
			directiveTextAttributeClassValue: sb,
			directiveTextAttributeId: ib,
			directiveTextAttributeIdValue: ob,
			directiveTextAttributeName: lb,
			directiveTextAttributeValue: cb,
			directiveTextAttributeValueLiteral: ab,
			directiveTextAttributes: ub,
			directiveTextLabel: nb,
			directiveTextMarker: n,
			directiveTextName: _6
		}
	};
	function n(e) {
		if (!t.verbose) return;
		let n = this.stack[this.stack.length - 1];
		n.type === "containerDirective" || n.type === "leafDirective" || n.type;
		let r = {
			start: pb(e.start),
			end: pb(e.end)
		};
		n.data && n.data.position ? (n.type, n.data.position.closing = r) : n.data = { position: { opening: r } };
	}
}
function f6(t) {
	let n = t || c6;
	if (n.quote !== "\"" && n.quote !== "'" && n.quote !== null && n.quote !== void 0) throw Error("Invalid quote `" + n.quote + "`, expected `'` or `\"`");
	return r.peek = hb, {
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
			let t = _b((e.children || [])[0]) ? e.children.slice(1) : e.children;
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
		let c = function(e, t) {
			let n = 0;
			return n = e.type === "containerDirective" ? Math.max(3, t + 1) : e.type === "leafDirective" ? 2 : 1, ":".repeat(n);
		}(e, s ? e8(s) : 0), l = a.move(c + (e.name || "")), u = i(e, n), d = r.after.charCodeAt(0), f;
		if (e.type === "containerDirective") {
			let t = (e.children || [])[0];
			f = _b(t) ? t : void 0;
		} else f = e;
		if (f && f.children && f.children.length > 0) {
			let t = n.enter("label"), r = `${e.type}Label`, i = n.enter(r);
			l += a.move("["), l += a.move(n.containerPhrasing(f, {
				...a.current(),
				before: l,
				after: "]"
			})), l += a.move("]"), i(), t();
		} else u || d !== 45 && d !== 58 && d !== 95 && (it(d) || me(d)) || (l += a.move("[]"));
		return l += a.move(u || (d === 123 ? "{}" : "")), e.type === "containerDirective" && (s && (l += a.move("\n" + s)), l += a.move("\n" + c)), o(), l;
	}
	function i(e, t) {
		let r = e.attributes || {}, i = [], o, s, c, l;
		for (l in r) if (o6.call(r, l) && r[l] !== void 0 && r[l] !== null) {
			let u = gb(String(r[l]));
			if (l === "id") c = n.preferShortcut !== !1 && l6.test(u) ? "#" + u : a("id", u, e, t);
			else if (l === "class") {
				let r = u.split(/[\t\n\r ]+/), i = [], c = [];
				for (let e of r) (n.preferShortcut !== !1 && l6.test(e) ? c : i).push(e);
				o = i.length > 0 ? a("class", i.join(" "), e, t) : "", s = c.length > 0 ? "." + c.join(".") : "";
			} else i.push(a(l, u, e, t));
		}
		return o && i.unshift(o), s && i.unshift(s), c && i.unshift(c), i.length > 0 ? "{" + i.join(" ") + "}" : "";
	}
	function a(t, r, i, a) {
		if (n.collapseEmptyAttributes !== !1 && !r) return t;
		if (n.preferUnquoted && u6.test(r)) return t + "=" + r;
		let o = n.quote || a.options.quote || "\"", s = o === "\"" ? "'" : "\"", c = n.quoteSmart && e(r, o) > e(r, s) ? s : o, l = i.type === "textDirective" ? [c] : [
			c,
			"\n",
			"\r"
		];
		return t + "=" + c + function(e, t) {
			return r6(e, Object.assign({ format: a6 }, t));
		}(r, { subset: l }) + c;
	}
}
function p6(e) {
	g6.call(this, "containerDirective", e);
}
function m6(e) {
	g6.call(this, "leafDirective", e);
}
function h6(e) {
	g6.call(this, "textDirective", e);
}
function g6(e, t) {
	this.enter({
		type: e,
		name: "",
		attributes: {},
		children: []
	}, t);
}
function _6(e) {
	let t = this.stack[this.stack.length - 1];
	t.type === "containerDirective" || t.type === "leafDirective" || t.type, t.name = this.sliceSerialize(e), db(t, e);
}
function eb(e) {
	this.enter({
		type: "paragraph",
		data: { directiveLabel: !0 },
		children: []
	}, e);
}
function tb(e) {
	this.exit(e);
	let t = this.stack[this.stack.length - 1];
	t.type, db(t, e);
}
function nb(e) {
	let t = this.stack[this.stack.length - 1];
	t.type === "leafDirective" || t.type, db(t, e);
}
function rb() {
	let e = this.stack[this.stack.length - 1];
	e.type === "containerDirective" || e.type === "leafDirective" || e.type, e.data && e.data.position && (this.data.directiveAttributePositions = {}), this.data.directiveAttributes = [], this.buffer();
}
function ib(e) {
	let t = this.data.directiveAttributePositions;
	if (t) {
		let n = this.data.directiveAttributes, r = n[n.length - 1];
		t[r[0]] = {
			start: pb(e.start),
			end: pb(e.end)
		};
	}
}
function ab(e) {
	fb(this, e);
}
function ob(e) {
	this.data.directiveAttributes.push(["id", p3(this.sliceSerialize(e), { attribute: !0 })]);
}
function sb(e) {
	this.data.directiveAttributes.push(["class", p3(this.sliceSerialize(e), { attribute: !0 })]);
}
function cb(e) {
	let t = this.data.directiveAttributes, n = t[t.length - 1];
	n[1] = p3(this.sliceSerialize(e), { attribute: !0 }), fb(this, e);
}
function lb(e) {
	let t = this.data.directiveAttributes, n = this.sliceSerialize(e);
	t.push([n, ""]);
	let r = this.data.directiveAttributePositions;
	r && (r[n] = {
		start: pb(e.start),
		end: pb(e.end)
	});
}
function ub(e) {
	let t = this.data.directiveAttributes, n = {};
	for (let e of t) e[0] === "class" && n.class ? n.class += " " + e[1] : n[e[0]] = e[1];
	let r = this.data.directiveAttributePositions;
	this.data.directiveAttributePositions = void 0, this.data.directiveAttributes = void 0, this.resume();
	let i = this.stack[this.stack.length - 1];
	i.type === "containerDirective" || i.type === "leafDirective" || i.type, i.attributes = n, r && (i.data && i.data.position, i.data.position.attributes = r), db(i, e);
}
function db(e, t) {
	if (e.data && e.data.position) {
		let { opening: n } = e.data.position;
		n.end = pb(t.end);
	}
}
function fb(e, t) {
	let n = e.data.directiveAttributePositions;
	if (n) {
		let r = e.data.directiveAttributes, i = n[r[r.length - 1][0]];
		i.end = pb(t.end);
	}
}
function pb(e) {
	return {
		line: e.line,
		column: e.column,
		offset: e.offset
	};
}
function mb(e) {
	this.exit(e);
}
function hb() {
	return ":";
}
function gb(e) {
	let t = [], n = 0, r = e.indexOf("&");
	for (; r !== -1;) {
		let i = e.charCodeAt(r + 1);
		(i === 35 || oe(i)) && (t.push(e.slice(n, r), "&#x26;"), n = r + 1), r = e.indexOf("&", r + 1);
	}
	return t.push(e.slice(n)), t.join("");
}
function _b(e) {
	return !!(e && e.type === "paragraph" && e.data && e.data.directiveLabel);
}
function e8(e) {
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
var t8 = "nowoHeadingId", n8 = "nowoHeadingIdLiteral", r8 = RegExp(`(?<![ \\t])[ \\t]+\\{#(${es})\\}$`, "u");
function i8(e, t) {
	let n = e.children ?? [], r = n[n.length - 1];
	if (!r || r.type !== "text" || typeof r.value != "string") return;
	let i = r8.exec(r.value);
	if (!i) return;
	let a = r.position, o = a?.start?.offset, s = a?.end?.offset;
	if (t !== null && typeof o == "number" && typeof s == "number") {
		let e = t.slice(o, s), n = r8.exec(e);
		if (!n || n[1] !== i[1]) return;
	}
	let c = _o(i[1]);
	c !== "" && (r.value = r.value.slice(0, i.index), r.value === "" && n.pop(), e.data = {
		...e.data ?? {},
		nowoHeadingId: c
	});
}
function a8(e) {
	return e.type === "text" || e.type === "inlineCode" ? typeof e.value == "string" ? e.value : "" : (e.children ?? []).map(a8).join("");
}
function o8(e) {
	let t = [], n = (e) => {
		t.length >= 1e3 || (e.type === "heading" ? t.push(e) : e.type !== "code" && e.type !== "html" && e.children?.forEach(n));
	};
	n(e);
	let r = ts(t.map((e) => ({
		text: a8(e),
		explicit: String(e.data?.nowoHeadingId ?? "")
	})));
	t.forEach((e, t) => {
		e.data = {
			...e.data ?? {},
			nowoResolvedId: r[t]
		};
	});
}
var s8 = {
	[t8]: Object.assign((e) => {
		let t = _o(e.id);
		return t ? ` {#${t}}` : "";
	}, { peek: () => " " }),
	[n8]: Object.assign((e) => typeof e.value == "string" ? e.value : "", { peek: () => " " })
};
function c8(e) {
	let t = r8.exec(e);
	if (!t) return null;
	let n = e.slice(t.index);
	return [e.slice(0, t.index), n.replace("{#", "\\{#")];
}
// src/Resources/assets/src/dialect/remark-dialect.ts
var l8 = /* @__PURE__ */ new Set([
	"code",
	"inlineCode",
	"link",
	"linkReference",
	"html",
	"math",
	"inlineMath",
	"definition"
]), u8 = "[A-Za-z][\\w-]*[\\[{]", d8 = [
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
		after: u8,
		inConstruct: ["phrasing"]
	},
	{
		atBreak: !0,
		character: ":",
		after: u8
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
], f8 = (e) => e.type === "textDirective" && (e.children?.length ?? 0) === 0 && Object.keys(e.attributes ?? {}).length === 0;
function p8(e) {
	if (!e.children || l8.has(e.type)) return;
	let t = [];
	for (let n of e.children) {
		let e = f8(n) ? {
			type: "text",
			value: `:${n.name ?? ""}`
		} : n, r = t[t.length - 1];
		e.type === "text" && r?.type === "text" ? r.value = `${r.value ?? ""}${e.value ?? ""}` : t.push(e.type === "text" ? { ...e } : e);
	}
	let n = [];
	for (let e of t) e.type === "text" && typeof e.value == "string" ? n.push(...mi(e.value)) : (p8(e), n.push(e));
	e.children = n;
}
var m8 = /^ {0,3}(`{3,}|~{3,})/;
function h8(e, t) {
	let n = null;
	return e.split("\n").map((e) => {
		let r = m8.exec(e);
		return n === null ? r ? (n = r[1], e) : t(e) : (r && r[1][0] === n[0] && r[1].length >= n.length && e.trim() === r[1] && (n = null), e);
	}).join("\n");
}
var g8 = (e) => h8(e, (e) => e.replace(/^( {0,3}:{3,}) *(\{)/, "$1align$2")), _8 = (e) => h8(e, (e) => e.replace(/^( {0,3}:{3,})align\{/, "$1 {")), ex = (e) => h8(e, (e) => e.replace(/^((?:[ \t]*>)*[ \t]*(?:(?:[*+-]|\d+[.)])[ \t]+(?:\[[ xX]\][ \t]+)?)?)<br \/>[ \t]*$/, (e, t) => t.trimEnd())).replace(/\n{3,}/g, "\n\n");
function tx() {
	let e = this.data(), t = this.parser, n = null;
	t && (this.parser = (e, r) => (n = g8(e), t(n, r)));
	let r = this.compiler;
	r && (this.compiler = (e, t) => {
		let n = r(e, t);
		return typeof n == "string" ? ex(_8(n)) : n;
	});
	let i = (t, n) => {
		(e[t] ??= []).push(n);
	}, a = f6();
	return i("micromarkExtensions", {
		text: { 58: i3 },
		flow: { 58: [h4, t3] }
	}), i("fromMarkdownExtensions", d6()), i("toMarkdownExtensions", {
		...a,
		unsafe: d8,
		handlers: {
			...a.handlers,
			wikiRef: (e) => pi.wikiRef(e),
			mention: (e) => pi.mention(e),
			tablerIcon: (e) => pi.tablerIcon(e),
			nowoEmbed: (e) => uy(e),
			...s8
		}
	}), (e, t) => {
		let r = n ?? (typeof t?.value == "string" ? g8(t.value) : null);
		n = null, function(e, t) {
			let n = (e) => {
				e.type === "heading" ? i8(e, t) : e.type !== "code" && e.type !== "html" && e.children?.forEach(n);
			};
			n(e);
		}(e, r), p8(e), o8(e);
	};
}
// src/Resources/assets/src/nodes/inline-refs.ts
function nx(e, t) {
	let n = na(t);
	if (!n) return e;
	let r = e.indexOf("#");
	return `${r === -1 ? e : e.slice(0, r)}#${rs}${n}`;
}
var rx = nn("nowoDialect", () => tx), ix = tn("wikiRef", () => ({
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
			let t = e, n = t.dataset.wikiRef ?? "", r = t.dataset.anchor ?? "", i = na(r);
			return hi(n) && (r === "" || i !== "") ? {
				pageId: n,
				anchor: i
			} : !1;
		}
	}],
	toDOM: (e) => [
		"a",
		{
			"data-wiki-ref": e.attrs.pageId,
			"data-anchor": na(e.attrs.anchor)
		},
		`[[wiki:${e.attrs.pageId}]]`
	],
	parseMarkdown: {
		match: ({ type: e }) => e === "wikiRef",
		runner: (e, t, n) => {
			e.addNode(n, {
				pageId: t.pageId,
				anchor: na(t.anchor)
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
})), ax = sn(ix.node, (e) => (t) => {
	let n = e.get(G.key), r = document.createElement("a");
	r.className = "nowo-milkdown-ref", r.contentEditable = "false", r.dataset.wikiRef = t.attrs.pageId;
	let i = na(t.attrs.anchor);
	i && (r.dataset.anchor = i);
	let a = gi(n, "file-text");
	a && r.append(a);
	let o = document.createElement("span");
	return o.className = "nowo-milkdown-ref__label", o.textContent = W(n, "ref.loading"), r.append(o), n.resolvePage(t.attrs.pageId).then((e) => {
		if (e.visible) {
			let a = i ? n.sectionText?.(t.attrs.pageId, i) : void 0;
			o.textContent = e.title + (i ? ` › ${a || `#${i}`}` : ""), e.url && (r.href = nx(e.url, i));
		} else r.classList.add("nowo-milkdown-ref--hidden"), o.textContent = W(n, "ref.hidden"), r.removeAttribute("href");
	}), {
		dom: r,
		ignoreMutation: () => !0
	};
}), ox = tn("mention", () => ({
	group: "inline",
	inline: !0,
	atom: !0,
	selectable: !0,
	attrs: { handle: { default: "" } },
	parseDOM: [{
		tag: "span[data-mention]",
		getAttrs: (e) => {
			let t = e.dataset.mention ?? "";
			return ea(t) ? { handle: t } : !1;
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
})), sx = sn(ox.node, (e) => (t) => {
	let n = e.get(G.key), r = String(t.attrs.handle), i = document.createElement("span");
	return i.className = "nowo-milkdown-mention", i.dataset.mention = r, i.title = `@${r}`, i.textContent = `@${r}`, n.resolveUser(r).then((e) => {
		e && (i.textContent = e);
	}), {
		dom: i,
		ignoreMutation: () => !0
	};
}), cx = tn("tablerIcon", () => ({
	group: "inline",
	inline: !0,
	atom: !0,
	selectable: !0,
	attrs: { name: { default: "" } },
	parseDOM: [{
		tag: "span[data-tabler]",
		getAttrs: (e) => {
			let t = e.dataset.tabler ?? "";
			return fi(t) ? { name: t } : !1;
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
})), lx = [
	rx,
	ix,
	ax,
	ox,
	cx,
	sn(cx.node, (e) => (t) => {
		let n = e.get(G.key), r = document.createElement("span");
		r.className = "nowo-milkdown-tabler", r.dataset.tabler = t.attrs.name;
		let i = String(t.attrs.name), a = () => {
			r.replaceChildren(), r.removeAttribute("role"), r.removeAttribute("aria-label"), r.classList.add("nowo-milkdown-tabler--unknown"), r.title = W(n, "icon.unknown"), r.textContent = `:tabler-${i}:`;
		}, o = gi(n, i);
		return o ? (r.setAttribute("role", "img"), r.setAttribute("aria-label", i), r.append(o), n.icons.has(i) && n.spriteUrl || o2.catalog().then((e) => {
			e.hasIcon(i) || a();
		}).catch(a)) : a(), {
			dom: r,
			ignoreMutation: () => !0
		};
	})
].flat(), ux = sn(or.node, (e) => (t, n, r) => {
	let i = e.get(G.key), a = document.createElement("li"), o = (e) => e.attrs.checked !== null && e.attrs.checked !== void 0;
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
	let d = d2(n, u);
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
}), dx = [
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
], fx = (e) => !!(e.getAttribute("aria-label") || e.getAttribute("aria-labelledby") || e.getAttribute("title") || e.textContent?.trim());
function px(e, t) {
	let n = 0;
	for (let [r, i] of dx) e.querySelectorAll(r).forEach((e) => {
		e.getAttribute("aria-label") || e.textContent?.trim() || (e.setAttribute("aria-label", W(t, i)), e.tagName !== "BUTTON" && e.tagName !== "INPUT" && !e.getAttribute("role") && e.setAttribute("role", "button"), n++);
	});
	return e.querySelectorAll("button, [role=\"button\"]").forEach((e) => {
		fx(e) || (e.setAttribute("aria-label", W(t, "editor.button")), n++);
	}), n;
}
function mx(e, t) {
	px(e, t);
	let n = !1, r = new MutationObserver(() => {
		n || (n = !0, queueMicrotask(() => {
			n = !1, px(e, t);
		}));
	});
	return r.observe(e, {
		childList: !0,
		subtree: !0
	}), () => r.disconnect();
}
// src/Resources/assets/src/triggers.ts
var hx = async (e, t) => {
	let n = await fetch(e, {
		signal: t,
		credentials: "same-origin",
		headers: { Accept: "application/json" }
	});
	if (!n.ok) throw Error(`${n.status}`);
	return n.json();
}, gx = (e, t) => `${e}${e.includes("?") ? "&" : "?"}q=${encodeURIComponent(t)}`;
async function _x(e, t, n, r) {
	let i = await e(gx(t, n), r);
	return Array.isArray(i) ? i.filter((e) => !!e && typeof e == "object" && typeof e.id == "string" && typeof e.label == "string").slice(0, 10) : [];
}
function e5(e, t, n, r) {
	n && e.dispatch(e.state.tr.replaceWith(t.from, t.to, n.create(r)).insertText(" ").scrollIntoView());
}
var t5 = "__browse_icons", n5 = (e) => e !== "" && !/^[\x20-\x7e]*$/.test(e) && [...e].length <= 8;
function r5(e, t) {
	let { options: n, runtime: r, remember: i } = t, a = t.fetcher ?? hx, o = [], s = n.suggestions["[["], c = n.suggestions["@"], l = n.suggestions[":"];
	if (s && !n.features.includes("link_picker") && o.push({
		name: "page",
		match: /\[\[([^\]\n]{0,60})$/,
		source: async (e, t) => (await _x(a, s, e, t)).filter((e) => hi(e.id)).map((e) => (i({
			id: e.id,
			title: e.label,
			url: ra(e.url),
			visible: !0
		}), {
			id: e.id,
			label: e.label,
			hint: e.hint,
			icon: "file-text"
		})),
		apply: (e, t, n) => e5(e, t, e.state.schema.nodes.wikiRef, {
			pageId: n.id,
			anchor: ""
		})
	}), c && o.push({
		name: "mention",
		match: /(?:^|[\s(])@([\w.-]{0,30})$/,
		lead: (e) => +!e[0].startsWith("@"),
		source: async (e, n) => (await _x(a, c, e, n)).filter((e) => ea(e.id)).map((e) => (t.rememberUser?.(e.id, e.label), {
			id: e.id,
			label: e.label,
			hint: e.hint ?? `@${e.id}`
		})),
		apply: (e, t, n) => e5(e, t, e.state.schema.nodes.mention, { handle: n.id })
	}), l || n.icons.length > 0 || r.catalogUrl) {
		let e = _i(r) ? [{
			id: t5,
			label: W(r, "icon.browse"),
			glyph: "search"
		}] : [];
		o.push({
			name: "icon",
			match: /(?:^|[\s(]):([a-z0-9_+-]{0,30})$/,
			lead: (e) => +!e[0].startsWith(":"),
			source: async (t, i) => {
				let o = t.toLowerCase();
				if (l) return [...(await _x(a, l, t, i)).map((e) => e.id.startsWith("tabler-") && r.icons.has(e.id.slice(7)) ? {
					id: e.id,
					label: e.label,
					hint: e.hint,
					icon: e.id.slice(7)
				} : n5(e.id) ? {
					id: e.id,
					label: e.label,
					hint: e.hint,
					emoji: e.id
				} : null).filter((e) => e !== null).slice(0, 10 - e.length), ...e];
				let s = os.filter(([e]) => e.includes(o)).slice(0, 4).map(([e, t]) => ({
					id: t,
					label: e,
					emoji: t
				})), c = ss(n.icons, await s2(r));
				return [
					...as(c, o, 10 - s.length - e.length).names.map((e) => ({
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
					e.dispatch(e.state.tr.delete(t.from, t.to)), l2(e, r, n);
				} else n.id.startsWith("tabler-") && fi(n.id.slice(7)) ? e5(e, t, e.state.schema.nodes.tablerIcon, { name: n.id.slice(7) }) : e.dispatch(e.state.tr.insertText(n.id, t.from, t.to).scrollIntoView());
			}
		});
	}
	if (n.features.includes("slash_menu")) {
		let t = i5(e, n, r);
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
function i5(e, t, n) {
	let r = (e) => e.state.schema.nodes, i = (e) => (t) => {
		e(t);
	}, a = (e, t) => ({
		item: {
			id: e,
			label: W(n, `slash.${e}`),
			...n.menuIcons ? { glyph: oo(e) } : {}
		},
		run: t
	}), o = (e, t) => i((n) => ct(r(n)[e], t)(n.state, n.dispatch)), s = (e) => (t) => t.dispatch(t.state.tr.insertText(e)), c = (e, t) => i((n) => _e(r(n).containerDirective, {
		name: e,
		label: "",
		attributes: ha(t)
	})(n.state, n.dispatch)), l = [
		a("text", o("paragraph")),
		a("h1", o("heading", { level: 1 })),
		a("h2", o("heading", { level: 2 })),
		a("h3", o("heading", { level: 3 })),
		a("bullet_list", i((e) => is(r(e).bullet_list)(e.state, e.dispatch))),
		a("ordered_list", i((e) => is(r(e).ordered_list)(e.state, e.dispatch))),
		a("task_list", (e) => {
			if (!is(r(e).bullet_list)(e.state, e.dispatch)) return;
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
		a("quote", i((e) => _e(r(e).blockquote)(e.state, e.dispatch))),
		a("code", o("code_block", { language: "" })),
		a("table", () => e.get(I).call(p.key, {
			row: 3,
			col: 3
		})),
		a("divider", (e) => e.dispatch(e.state.tr.replaceSelectionWith(r(e).hr.create()).scrollIntoView())),
		a("callout", c("callout", { type: "info" })),
		a("details", c("details", { summary: W(n, "directive.summary") }))
	];
	t.features.includes("mermaid") && l.push(a("mermaid", o("code_block", { language: "mermaid" }))), t.features.includes("math") && l.push(a("math", o("code_block", { language: "LaTeX" }))), t.suggestions["[["] && l.push(a("page_link", t.features.includes("link_picker") ? (e) => n.openLinkPicker ? n.openLinkPicker(e, { tab: "page" }) : s("[[")(e) : s("[["))), t.suggestions["@"] && l.push(a("mention", s("@")));
	let u = n.pickFiles;
	if (u && l.push(a("file", (e) => u(e))), _i(n) ? l.push(a("icon", (e) => void l2(e, n))) : t.suggestions[":"] && l.push(a("icon", s(":"))), n.embeds.length > 0 && !t.readonly && l.push(a("embed", (e) => void r2(e, n))), u && t.features.includes("file_cards")) for (let e of [
		"link",
		"icon",
		"preview"
	]) l.push(a(`file_${e}`, (t) => u(t, e)));
	return l;
}
// src/Resources/assets/src/upload.ts
var a5 = /^[a-z0-9][a-z0-9!#$&^_.+-]{0,63}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/i, o5 = class extends Error {
	key;
	constructor(e) {
		super(e), this.key = e;
	}
};
function s5(e, t) {
	let n = e.name.toLowerCase();
	return t.some((t) => {
		let r = t.toLowerCase();
		return r.startsWith(".") ? n.endsWith(r) : r.endsWith("/*") ? e.type.startsWith(r.slice(0, -1)) : e.type === r;
	});
}
function c5(e, t) {
	if (t.maxSize > 0 && e.size > t.maxSize) throw new o5("upload.too_large");
	if (t.accept.length !== 0 && !s5(e, t.accept)) throw new o5("upload.type");
}
function l5(e, t = {}) {
	return ca(e, t) || ra(e).replace(/["'<>`{}\s\\]/g, (e) => e === "'" ? "%27" : encodeURIComponent(e));
}
function u5(e, t, n) {
	return e.kind === "image" || e.kind === "file" ? e.kind : e.image === !0 ? "image" : e.image === !1 || n.acceptImages?.length && !s5(t, n.acceptImages) ? "file" : t.type.startsWith("image/") ? "image" : "file";
}
function d5(e, t, n) {
	let r = e && typeof e == "object" && !Array.isArray(e) ? e : {}, i = ra(r.url) || ca(r.url, n.hostSchemes ?? {}) || "";
	if (!i) return null;
	let a = go(typeof r.name == "string" && r.name.trim() !== "" ? r.name : t.name);
	return {
		url: i,
		name: a,
		size: typeof r.size == "number" && Number.isSafeInteger(r.size) && r.size >= 0 ? r.size : t.size,
		type: typeof r.type == "string" && a5.test(r.type) ? r.type.toLowerCase() : a5.test(t.type) ? t.type.toLowerCase() : "",
		kind: u5(r, t, n),
		alt: typeof r.alt == "string" ? r.alt.trim() === "" ? "" : go(r.alt) : a.replace(/\.[^.]+$/, "")
	};
}
function f5(e, t, n, r = () => new XMLHttpRequest()) {
	return new Promise((i, a) => {
		let o = r();
		o.open("POST", t.url), o.withCredentials = !0, o.setRequestHeader("Accept", "application/json"), t.csrfToken && o.setRequestHeader("X-CSRF-Token", t.csrfToken), o.upload.addEventListener("progress", (e) => {
			e.lengthComputable && e.total > 0 && n(Math.round(e.loaded / e.total * 100));
		}), o.addEventListener("error", () => a(new o5("upload.failed"))), o.addEventListener("load", () => {
			if (o.status < 200 || o.status >= 300) {
				a(new o5(o.status === 413 ? "upload.too_large" : o.status === 415 ? "upload.type" : "upload.failed"));
				return;
			}
			let n;
			try {
				n = JSON.parse(o.responseText);
			} catch {
				n = {};
			}
			let r = d5(n, e, t);
			r ? i(r) : a(new o5("upload.failed"));
		});
		let s = new FormData();
		s.append("file", e, e.name), o.send(s);
	});
}
function p5(e, t, n = !1, r = "card", i = {}) {
	if (t.kind === "image" && e.nodes.image) return e.nodes.image.create({
		src: t.url,
		alt: t.alt,
		title: ""
	});
	let a = l5(t.url, i);
	if (n && a && e.nodes.leafDirective) {
		let n = {
			href: a,
			size: String(t.size)
		};
		return t.type && (n.type = t.type), (r === "link" || r === "icon" || r === "preview") && (n.view = r), e.nodes.leafDirective.create({
			name: "file",
			label: t.name,
			attributes: ha(n)
		});
	}
	let o = e.marks.link;
	return o ? e.text(t.name, [o.create({
		href: t.url,
		title: null
	})]) : e.text(t.name);
}
async function m5(e, t, n, r, i, a = f5, o = () => void 0, s = "card") {
	try {
		c5(e, t), n("upload.uploading", {
			name: e.name,
			percent: 0
		}), o(0);
		let c = p5(r, await a(e, t, (t) => {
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
		let r = t instanceof o5 ? t.key : "upload.failed";
		return n(r, { name: e.name }, !0), {
			node: null,
			error: r
		};
	}
}
// src/Resources/assets/src/plugins/file-drop.ts
var h5 = new P("nowo-milkdown-file-drop"), g5 = 0, _5 = (e) => !!e && ((e.files?.length ?? 0) > 0 || Array.from(e.types ?? []).includes("Files"));
function e7(e, t) {
	let n = document.createElement("span");
	n.className = "nowo-milkdown-upload", n.contentEditable = "false", n.dataset.state = "waiting", n.setAttribute("aria-hidden", "true");
	let r = document.createElement("span");
	r.className = "nowo-milkdown-upload__name", r.textContent = t;
	let i = document.createElement("span");
	return i.className = "nowo-milkdown-upload__progress", i.textContent = W(e, "upload.waiting"), n.append(r, i), n;
}
function t7(e) {
	let { runtime: t, announce: n } = e, r = /* @__PURE__ */ new Map(), i = new F({
		key: h5,
		state: {
			init: () => A.empty,
			apply(e, n) {
				let i = n.map(e.mapping, e.doc), a = e.getMeta(h5);
				if (!a) return i;
				a.add && (i = i.add(e.doc, a.add.map((e) => {
					let n = e7(t, e.name);
					return r.set(e.id, n), D.widget(e.pos, n, {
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
					i = i.add(e.doc, [D.widget(n, u, {
						id: t,
						side: -1e3 + l,
						ignoreSelection: !0,
						stopEvent: () => !0
					})]);
				}
				return i;
			}
		},
		props: { decorations: (e) => h5.getState(e) }
	}), a = null, o = (e) => {
		a && !a.isDestroyed && a.dispatch(a.state.tr.setMeta(h5, { dismiss: e }));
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
		let n = h5.getState(e)?.find(void 0, void 0, (e) => e.id === t) ?? [];
		return n.length ? n[0].from : null;
	};
	async function l(i, o, s, l = "card") {
		a = i;
		let u = e.upload;
		if (!u || !o.length) return;
		let d = o.map((e, t) => ({
			file: e,
			index: t,
			id: ++g5
		}));
		i.dispatch(i.state.tr.setMeta(h5, { add: d.map((e) => ({
			id: e.id,
			pos: s,
			name: e.file.name,
			index: e.index
		})) }));
		for (let a of d) {
			let o = r.get(a.id), { node: s, error: d } = await m5(a.file, u, n, i.state.schema, e.cards, e.send, (e) => {
				o && (o.dataset.state = "uploading", o.lastElementChild.textContent = `${e}%`);
			}, l);
			if (i.isDestroyed) return;
			let f = c(i.state, a.id);
			if (f === null) continue;
			let p = i.state.tr;
			d === null ? (p.setMeta(h5, { remove: a.id }), s && p.replaceRangeWith(f, f, s)) : p.setMeta(h5, { error: {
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
				dragover: (t, n) => (!t.editable || !e.upload) && _5(n.dataTransfer) ? (n.preventDefault(), !0) : !1,
				drop: (t, n) => {
					let r = Array.from(n.dataTransfer?.files ?? []), i;
					if (!r.length || t.dragging) return !1;
					if (n.preventDefault(), !t.editable || !e.upload) return u();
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
var n7 = new P("nowo-milkdown-insert-button");
function r7(e) {
	let { selection: t } = e.state;
	if (!t.empty || !(t instanceof z)) return null;
	let n = t.$from;
	return n.depth !== 1 || n.parent.type.name !== "paragraph" || n.parent.content.size !== 0 ? null : n.before(1);
}
var i7 = class {
	view;
	button;
	host;
	target = null;
	constructor(e, t) {
		this.view = e, this.host = e.dom.closest(".nowo-milkdown") ?? document.body, this.button = document.createElement("button"), this.button.type = "button", this.button.tabIndex = -1, this.button.className = "nowo-milkdown-insert-button", this.button.setAttribute("aria-label", W(t, "insert.button")), this.button.textContent = "+", this.button.hidden = !0, this.button.addEventListener("mousedown", (e) => e.preventDefault()), this.button.addEventListener("click", () => this.insert()), this.host.append(this.button), e.dom.addEventListener("focus", this.refresh), e.dom.addEventListener("blur", this.refresh), this.update(e);
	}
	update(e) {
		this.target = e.editable && e.hasFocus() ? r7(e) : null;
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
		e.dispatch(e.state.tr.setSelection(z.create(e.state.doc, t)).insertText("/", t).scrollIntoView());
	}
	refresh = () => this.update(this.view);
	destroy() {
		this.view.dom.removeEventListener("focus", this.refresh), this.view.dom.removeEventListener("blur", this.refresh), this.button.remove();
	}
}, a7 = V((e) => new F({
	key: n7,
	view: (t) => new i7(t, e.get(G.key))
})), o7 = "stable_heading_ids", s7 = [
	1,
	2,
	3,
	4,
	5,
	6
];
function c7(e, t) {
	let n = e.attrs.id;
	if (!t && typeof n == "string" && n.startsWith("nowo-h-")) return "";
	let r = _o(n);
	return e.textContent.trim() === "" ? "" : r !== "" && r !== ns(e.textContent) ? r : "";
}
var l7 = (e) => rs + (_o(e.attrs.id) || ns(e.textContent));
function u7(e) {
	return (t) => {
		let n = e(t), r = () => t.get(G.key).features.has(o7);
		return {
			...n,
			parseDOM: s7.map((e) => ({
				tag: `h${e}`,
				getAttrs: (t) => ({
					level: e,
					id: r() && typeof t != "string" ? _o(t.id) : ""
				})
			})),
			toDOM: (e) => [
				`h${e.attrs.level}`,
				{
					...t.get(fr.key)(e),
					id: l7(e)
				},
				0
			],
			parseMarkdown: {
				match: ({ type: e }) => e === "heading",
				runner: (e, t, n) => {
					let i = t.data ?? {};
					e.openNode(n, {
						level: t.depth,
						id: _o(r() ? i.nowoResolvedId : i.nowoHeadingId)
					}), e.next(t.children), e.closeNode();
				}
			},
			toMarkdown: {
				match: (e) => e.type.name === "heading",
				runner: (e, t) => {
					e.openNode("heading", void 0, { depth: t.attrs.level });
					let n = t.content;
					n.lastChild?.type.name === "hardbreak" && (n = n.cut(0, n.size - n.lastChild.nodeSize));
					let i = n.lastChild, a = i && i.isText && i.marks.length === 0 ? c8(i.text ?? "") : null;
					i && a ? (e.next(n.cut(0, n.size - i.nodeSize)), a[0] !== "" && e.addNode("text", void 0, a[0]), e.addNode(n8, void 0, a[1])) : e.next(n);
					let o = c7(t, r());
					o !== "" && e.addNode(t8, void 0, void 0, { id: o }), e.closeNode();
				}
			}
		};
	};
}
// src/Resources/assets/src/editor.ts
var d7 = "_nowo_milkdown_collab", f7 = "_nowo_milkdown_collab_seq", p7 = "_nowo_milkdown_collab_epoch", m7 = 0, h7 = 4e3, g7 = (e) => e.replace(/\r\n?/g, "\n");
function _7(e) {
	let t = e.dataset.theme;
	if (t === "dark") return !0;
	if (t === "light") return !1;
	let n = e.parentElement?.closest("[data-theme]");
	return n ? n.dataset.theme === "dark" : typeof matchMedia == "function" && matchMedia("(prefers-color-scheme: dark)").matches;
}
function e9(e) {
	let t = e.ownerDocument, n = [...t.querySelectorAll("a[href], area[href], button, input:not([type=\"hidden\"]), select, textarea, summary, iframe, audio[controls], video[controls], [contenteditable]:not([contenteditable=\"false\"]), [tabindex]")].filter((n) => !(e.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) || Number(n.getAttribute("tabindex") ?? 0) < 0 || n.disabled ? !1 : n.getClientRects().length > 0 && t.defaultView?.getComputedStyle(n).visibility === "visible");
	for (let e of n.reverse()) if (e.focus(), t.activeElement === e) return !0;
	return !1;
}
function t9(e) {
	if (!e.id) return null;
	let t = document.querySelector(`label[for="${CSS.escape(e.id)}"]`);
	return t && !t.id && (t.id = `${e.id}_label`), t;
}
function n9(e, t) {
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
			(r ? a : i).textContent = u, r || (a.textContent = ""), l && !r && (s = u, o = setTimeout(c, h7));
		}
	};
}
function r9(e, t, n, r = null) {
	let i = document.createElement("button");
	i.type = "button", i.className = "nowo-milkdown__action";
	let a = r ? so(r, "nowo-milkdown__action-icon") : null;
	return a && i.append(a), i.append(t), i.addEventListener("click", n), e.append(i), i;
}
async function i9(e, t = {}) {
	let n = e.querySelector("textarea");
	if (!n) throw Error("nowo-milkdown: the widget has no textarea");
	let r = {
		...sv(e.dataset.nowoMilkdownOptions),
		...lv(e.ownerDocument),
		...t
	};
	r.hostSchemes = oa(r.hostSchemes, r.hostUrlPatterns, r.hostUrlHosts);
	let i = ia(r.linkTitleUrl), a = p0(r.mentionDisplay === "name" ? r.userTitleUrl : null), o = {
		...ta(),
		messages: r.messages,
		spriteUrl: r.iconSpriteUrl,
		icons: new Set(r.icons),
		catalogUrl: r.iconCatalog ? m1("icons/") : null,
		menuIcons: r.menuIcons,
		resolvePage: i.resolve,
		resolveUser: a.resolve,
		features: new Set(r.features),
		colors: r.colors,
		nonce: r.nonce,
		dark: () => _7(e),
		hostSchemes: r.hostSchemes,
		previewSandbox: r.previewSandbox,
		previewWrittenUrls: r.previewWrittenUrls === !0,
		previewTypes: aa(r.previewTypes),
		maxPreviews: r.maxPreviews,
		embeds: r.embeds === void 0 ? fy(e, cv(e.ownerDocument)) : ry(r.embeds)
	};
	if (r.features.includes("link_picker") && !r.readonly) {
		let t = r.suggestions["[["], n = t && av(t) ? t : null;
		o.linkPickerPages = n !== null, o.openLinkPicker = (t, i, a) => void import("./chunks/link-kgnmdwPL.js").then((s) => s.openLinkPicker(t, o, {
			root: e,
			candidatesUrl: n,
			sectionsUrl: r.linkSections,
			schemes: r.linkSchemes,
			fetcher: hx
		}, i, a));
	}
	e.classList.add("nowo-milkdown"), e.dataset.theme = r.theme, e.style.setProperty("--nowo-milkdown-min-height", r.minHeight), n.hidden = !0, n.value = g7(n.value);
	let { bar: s, surface: c, status: l, announce: u } = n9(e, o);
	r.version && e.insertBefore((await import("./chunks/version-CPcX9H1h.js")).versionBanner(e, r.version, o), s);
	let d = t9(n), f = n.value;
	r.upload && (r.upload.hostSchemes = r.hostSchemes);
	let p = t7({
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
	let g = new dl({
		root: c,
		defaultValue: f
	}), _ = g.editor;
	await _.remove(tr);
	let v = r.collaboration ? await import("./chunks/collab-Cx1DESTO.js") : null, y = r.features.includes("context_menu") ? await import("./chunks/context-menu-DgUWH8k9.js") : null, b = r.features.includes("block_actions") ? await import("./chunks/block-actions-BmKHNwq4.js") : null, x = r.features.includes("colors") ? await import("./chunks/colors-YqEpsVr4.js").then((e) => e.t) : null, S = r.features.includes("markdown_clipboard") ? await import("./chunks/markdown-clipboard-Cryn72k1.js") : null, C = r.comments ? await import("./chunks/comments-CGEEJ1dp.js") : null, ee = null, w = null, T = r.comments ? {
		root: e,
		announce: (e, t) => u(e, t),
		yjs: () => ee,
		canCreate: r.comments.canCreate
	} : null;
	_.config((e) => {
		if (e.set(G.key, o), e.set(ir.key, (e) => rs + ns(e.textContent)), e.update(lr.key, u7), e.update(ue, (e) => ({
			...e,
			attributes: {
				...function(e, t, n) {
					let r = {
						role: "textbox",
						"aria-multiline": "true"
					};
					return t ? r["aria-labelledby"] = t : r["aria-label"] = e, n && (r["aria-readonly"] = "true"), r;
				}(r.label || W(o, "editor.label"), d?.id ?? null, r.readonly),
				id: `nowo-milkdown-${++m7}`
			}
		})), e.update(dc.key, (e) => ({
			...e,
			uploader: async () => []
		})), e.update(ue, (e) => ({
			...e,
			handleDOMEvents: {
				...e.handleDOMEvents,
				...p.props.handleDOMEvents
			},
			handlePaste: (t, n, r) => p.props.handlePaste(t, n) || (e.handlePaste?.(t, n, r) ?? !1)
		})), S) {
			let t = S.smartPaste(S.markdownIo(e));
			e.update(ue, (e) => ({
				...e,
				handlePaste: (n, r, i) => t(n, r) || (e.handlePaste?.(n, r, i) ?? !1),
				transformPasted: (t, n, i) => S.cleanPasted(e.transformPasted ? e.transformPasted(t, n, i) : t, r.hostSchemes)
			}));
		}
		if (o.embeds.length > 0 && !r.readonly) {
			let t = a2(o);
			e.update(ue, (e) => ({
				...e,
				handlePaste: (n, r, i) => t(n, r) || (e.handlePaste?.(n, r, i) ?? !1)
			}));
		}
	}).use(G).use(lx).use(d4).use(ho).use(ux).use(f2).use(fo((e) => r5(e, {
		options: r,
		runtime: o,
		remember: i.remember,
		rememberUser: a.remember
	}))).use(mo).use(V(() => p.plugin)), r.mentionDisplay === "name" && _.use(sx);
	let E = Object.keys(r.hostSchemes).length > 0;
	(E || r.features.includes("image_block")) && _.use(po), E && _.use(co), r.features.includes("image_block") && _.use(lo), r.features.includes("insert_button") && !r.readonly && _.use(a7);
	let D = !1, te = !1, O = () => void 0;
	v && _.use(v.collab).use(V(() => v.waitPlugin(() => D, () => O()))), y && _.use(y.contextMenuPlugin), b && _.use(b.blockActionsPlugin(r.features.includes("block_drag"))), x && _.use(x.colorMenuPlugin), S && _.use(S.markdownClipboardPlugin((e, t) => u(e, {}, t, !0))), _.use((await import("./chunks/heading-ids-BxFm-yOV.js")).headingIdsPlugin), r.features.includes("stable_heading_ids") && _.use((await import("./chunks/heading-stable-ids-DObuuqMK.js")).stableIdsPlugin), o.openLinkPicker && _.use((await import("./chunks/link-trigger-DKIZHMSM.js")).linkTriggerPlugin), C && T && C.useComments(_, T, () => w), await d0(g, r, o);
	let ne = (e) => e;
	g.on((e) => e.markdownUpdated((e, t) => {
		let r = ne(t);
		r !== null && n.value !== r && (n.value = r, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
	})), (r.readonly || v) && g.setReadonly(!0), await g.create(), D = v !== null;
	let re = () => g.getMarkdown(), ie = () => {
		let e = ne(re());
		e !== null && (n.value = e);
	}, k = n.form;
	k?.addEventListener("submit", ie, !0), k?.addEventListener("formdata", ie, !0);
	let ae = () => {
		D ? (te = !0, c.focus({ preventScroll: !0 })) : _.action((e) => e.get(N).focus());
	};
	d?.addEventListener("click", ae);
	let oe = mx(c, o), A = o.topBar ? (await import("./chunks/top-bar-BgHhbdaI.js")).watchTopBar(c, e, o.topBar, o, {
		run: (e) => _.action(e),
		focusEditor: () => _.action((e) => e.get(N).focus())
	}) : () => void 0, j = (e) => {
		if (_i(o)) {
			l2(e, o);
			return;
		}
		let { $from: t } = e.state.selection, n = t.parent.textBetween(0, t.parentOffset, void 0, "￼");
		e.dispatch(e.state.tr.insertText(n === "" || /\s$/.test(n) ? ":" : " :")), e.focus();
	}, se = !!(r.suggestions[":"] || _i(o));
	if (m && r.actionBarInsert.includes("file") && r9(s, W(o, "upload.button"), () => _.action((e) => h(e.get(N))), r.toolbarIcons ? "file-upload" : null), se && !r.readonly && r.actionBarInsert.includes("icon") && r9(s, W(o, "icon.button"), () => _.action((e) => j(e.get(N))), r.toolbarIcons ? "icons" : null), r.features.includes("insert_menu") && !r.readonly) {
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
		}), _.action((t) => o.insert.push(...fa(i5(t, r, o), e)));
	}
	s.childElementCount || s.remove();
	let ce = null, le = () => void 0, M = null;
	if (v && r.collaboration) {
		e.dataset.collab = "connecting", e.setAttribute("aria-busy", "true");
		let t = r.collaboration.topic, i = v, a = [...s.querySelectorAll("button")];
		a.forEach((e) => e.disabled = !0);
		let d = re(), p = !1;
		ne = (e) => D ? null : p && e === d ? f : e;
		let m = null, h = (e) => {
			if (!D) return;
			e.preventDefault(), e.stopImmediatePropagation();
			let t = e.submitter ?? null;
			m = {
				submitter: t,
				name: t?.name ?? "",
				value: t?.value ?? ""
			}, u("collab.save_waiting", {});
		}, y = () => {
			let e = m;
			if (m = null, !e || !k?.isConnected) return;
			let { submitter: t, name: n, value: r } = e;
			if (t?.isConnected && !t.disabled && t.form === k) {
				k.requestSubmit(t);
				return;
			}
			let i = null;
			n && (i = document.createElement("input"), i.type = "hidden", i.name = n, i.value = r, k.append(i)), k.requestSubmit(), i?.remove();
		};
		k?.addEventListener("submit", h, !0), c.setAttribute("tabindex", "-1");
		let b = () => {
			te = !0, c.focus({ preventScroll: !0 });
		};
		c.addEventListener("pointerdown", b);
		let x = (e) => {
			e.key === "Tab" && e.shiftKey && e.type === "keydown" ? e9(c) ? e.preventDefault() : c.blur() : e.key !== "Tab" && e.key !== "Escape" && (e.stopPropagation(), e.ctrlKey || e.metaKey || e.altKey || /^F\d+$/.test(e.key) || e.preventDefault());
		}, S = [
			"keydown",
			"keypress",
			"keyup"
		];
		S.forEach((e) => c.addEventListener(e, x, !0));
		let w = () => {
			c.removeEventListener("pointerdown", b), S.forEach((e) => c.removeEventListener(e, x, !0));
		}, T = null, E = (e) => {
			T || (T = document.createElement("div"), T.className = "nowo-milkdown__notice", T.setAttribute("role", "alert"), l.before(T)), T.textContent = W(o, e);
		}, ie = () => {
			if (e.querySelector(".nowo-milkdown__reload")) return;
			let t = document.createElement("button");
			t.type = "button", t.className = "nowo-milkdown__reload", t.textContent = W(o, "collab.reload"), t.addEventListener("click", () => i.page.reload()), l.after(t);
		}, oe = n.defaultValue === "" ? f : g7(n.defaultValue), A = v.startCollaboration(_, r.collaboration, oe, {
			onStatus: (t) => {
				e.dataset.collab = t, t === "online" && (p = !1, T?.remove(), T = null), t === "standalone" ? (p = !0, l.textContent = "", E("collab.standalone")) : u(`collab.${t}`, {});
			},
			onReloadPaused: () => {
				u("collab.reset_paused", {}), ie();
			},
			onReplaced: () => {
				e.dataset.collab = "standalone", p = !0, l.textContent = "", E("collab.replaced"), ie();
			},
			onReady: () => {
				D = !1, g.setReadonly(r.readonly), e.removeAttribute("aria-busy"), a.forEach((e) => e.disabled = !1), w();
				let t = (e) => !e || e === document.body || e === c, n = te && (t(document.activeElement) || c.contains(document.activeElement));
				te = !1, window.setTimeout(() => {
					c.removeAttribute("tabindex"), n && t(document.activeElement) && ae(), y();
				}, 0);
			},
			isUntouched: () => re() === d
		});
		O = A.edited, ce = A.provider, M = A.ready, C && (ee = v.yjsAnchors(() => _.action((e) => e.get(N).state)));
		let j = ce, se = (e, t) => {
			let n = k?.querySelector(`input[name="${e}"]`) ?? null;
			t === null ? n?.remove() : (n || (n = document.createElement("input"), n.type = "hidden", n.name = e, k?.append(n)), n.value = t);
		}, ue = () => {
			j.flush(!0);
			let e = j.status === "online" && A.bound();
			se(d7, e ? t : null);
			let n = e ? j.includedSeq : null;
			se(f7, n === null ? null : String(n)), se(p7, A.bound() ? j.epoch : null);
		};
		k?.addEventListener("submit", ue, !0);
		let de = () => j.flush();
		c.addEventListener("focusout", de), le = () => {
			k?.removeEventListener("submit", h, !0), c.removeEventListener("pointerdown", b), k?.removeEventListener("submit", ue, !0), c.removeEventListener("focusout", de), A.stop();
		};
	}
	M && await M;
	let de = !1, fe = C && T ? C.commentsApi(_, T, () => w, () => !de) : void 0;
	fe && T?.canCreate && (o.comment = fe.start);
	let pe = () => void 0, me = r.comments;
	if (fe && C && me?.url && me.panel !== "none") {
		let t = me.url, { mountThreadPanel: n } = await import("./chunks/thread-ui-CcZ_mmOg.js"), i = n({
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
		w = {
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
		setMarkdown: (e) => _.action(an(g7(e))),
		focus: ae,
		destroy: async () => {
			de = !0, pe(), oe(), A(), le(), k?.removeEventListener("submit", ie, !0), k?.removeEventListener("formdata", ie, !0), d?.removeEventListener("click", ae), await g.destroy(), e.querySelectorAll(".nowo-milkdown__version, .nowo-milkdown__actions, .nowo-milkdown__surface, .nowo-milkdown__status, .nowo-milkdown__alert, .nowo-milkdown__notice, .nowo-milkdown__reload").forEach((e) => e.remove()), n.hidden = !1;
		}
	};
}
var a9 = {
	script: "color:#0ea5e9;font-weight:bold",
	debug: "color:#6b7280",
	info: "color:#2563eb",
	warn: "color:#d97706",
	error: "color:#dc2626;font-weight:bold"
}, $ = {
	script: "📦",
	debug: "🔍",
	info: "ℹ️",
	warn: "⚠️",
	error: "❌"
};
function o9(e) {
	return e.map((e) => typeof e == "object" && e && !(e instanceof Error) ? JSON.stringify(e) : e);
}
function s9(e) {
	let t = globalThis;
	t.__nowoScriptBannerNames instanceof Set || (t.__nowoScriptBannerNames = /* @__PURE__ */ new Set());
	let n = t.__nowoScriptBannerNames;
	return n.has(e) ? !0 : (n.add(e), !1);
}
(function(e, t = {}) {
	let n = `[${e}]`, { buildTime: r } = t, i = !1;
	return {
		scriptLoaded() {
			(function() {
				try {
					return globalThis.NOWO_CONSOLE === "quiet" || typeof document < "u" && document.documentElement.dataset.nowoConsole === "quiet";
				} catch {
					return !1;
				}
			})() || s9(e) || (r !== void 0 && r !== "" ? console.log(`%c${$.script} ${n} script loaded, build: %c${r}`, a9.script, "color:#059669") : console.log(`%c${$.script} ${n} script loaded`, a9.script));
		},
		setDebug(e) {
			i = e;
		},
		debug(...e) {
			i && (e.length > 0 ? console.debug(`%c${$.debug} ${n}`, a9.debug, ...o9(e)) : console.debug(`%c${$.debug} ${n}`, a9.debug));
		},
		info(...e) {
			i && (e.length > 0 ? console.info(`%c${$.info} ${n}`, a9.info, ...o9(e)) : console.info(`%c${$.info} ${n}`, a9.info));
		},
		warn(...e) {
			i && (e.length > 0 ? console.warn(`%c${$.warn} ${n}`, a9.warn, ...o9(e)) : console.warn(`%c${$.warn} ${n}`, a9.warn));
		},
		error(...e) {
			i && (e.length > 0 ? console.error(`%c${$.error} ${n}`, a9.error, ...o9(e)) : console.error(`%c${$.error} ${n}`, a9.error));
		}
	};
})("milkdown-editor", { buildTime: "2026-12-21 17:36 UTC" }).scriptLoaded(), p1(import.meta.url.replace(/[^/]*$/, ""));
var c9 = "[data-nowo-milkdown-options]", l9 = /* @__PURE__ */ new WeakMap();
function u9(e) {
	let t = l9.get(e);
	return t || (t = i9(e), l9.set(e, t), t.then(() => e.dispatchEvent(new CustomEvent("nowo-milkdown:ready", { bubbles: !0 })), (t) => {
		l9.delete(e), console.error("nowo-milkdown", t instanceof Error ? t.stack ?? t.message : t);
	})), t;
}
async function d9(e) {
	let t = l9.get(e);
	t && (l9.delete(e), await (await t).destroy());
}
var f9 = (e) => l9.get(e);
function p9(e = document) {
	return [...e.querySelectorAll(c9)].map(u9);
}
function m9(e) {
	return class extends e {
		connect() {
			u9(this.element);
		}
		disconnect() {
			d9(this.element);
		}
	};
}
var h9 = null, g9 = /* @__PURE__ */ new WeakSet(), _9 = 4e3, eS = /* @__PURE__ */ new WeakMap();
async function tS(e) {
	let t = e.closest("[data-nowo-milkdown-copy]"), n = t?.querySelector("[role=\"status\"]") ?? null;
	n && (clearTimeout(eS.get(n)), n.textContent = "");
	let r = t?.querySelector("template")?.content.textContent ?? "", i;
	try {
		await navigator.clipboard.writeText(r), i = !0;
	} catch {
		i = !1;
	}
	return n && (n.textContent = (i ? e.dataset.copied : e.dataset.failed) ?? "", eS.set(n, setTimeout(() => n.textContent = "", _9))), i;
}
function nS(e = document) {
	g9.has(e) || (g9.add(e), e.addEventListener("click", (e) => {
		let t = e.target?.closest?.("[data-nowo-milkdown-copy-markdown]");
		t && tS(t);
	}));
}
function rS(e = document) {
	return e.querySelector("[data-nowo-milkdown-diff]") ? import("./chunks/diff-nav-H3DoJKtV.js").then((t) => t.bindDiffs(e)) : Promise.resolve(0);
}
function iS(e = document) {
	let t = () => {
		p9(e), rS(e);
	};
	nS(e), e.readyState === "loading" ? e.addEventListener("DOMContentLoaded", t, { once: !0 }) : t(), e.addEventListener("turbo:load", t), h9?.disconnect(), (h9 = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof HTMLElement && (e.matches(c9) && u9(e), p9(e), rS(e.parentNode ?? e));
		});
	})).observe(e.documentElement, {
		childList: !0,
		subtree: !0
	});
}
var aS = {
	mount: u9,
	unmount: d9,
	mountAll: p9,
	instance: f9,
	renderRichContent: s0,
	createStimulusController: m9,
	start: iS,
	contextMenu: { register: da }
};
typeof window < "u" && !window.NowoMilkdownEditor && (window.NowoMilkdownEditor = aS, document.documentElement.hasAttribute("data-nowo-milkdown-manual") || iS());
export { _9 as COPY_STATUS_MS, nS as bindCopyButtons, rS as bindDiffNavigation, tS as copySource, i9 as createEditor, m9 as createStimulusController, f9 as instance, u9 as mount, p9 as mountAll, da as registerContextMenuItem, s0 as renderRichContent, iS as start, d9 as unmount };
