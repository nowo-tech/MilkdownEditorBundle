import { A as e, C as t, D as n, E as r, F as i, M as a, O as o, P as s, S as c, T as l, _ as u, a as d, b as f, c as p, d as m, f as h, g, h as _, i as v, j as y, k as b, l as x, m as S, n as C, o as ee, p as te, r as w, s as ne, t as re, v as ie, w as ae, x as oe, y as se } from "./chunks/link-tooltip-BCoRzPoP.js";
import { $ as ce, At as T, B as le, Bt as E, E as ue, F as de, G as fe, H as pe, Kt as me, N as he, O as ge, P as _e, Q as ve, R as ye, Rt as be, S as xe, Tn as Se, U as Ce, V as we, Vt as Te, _ as Ee, _t as D, a as et, an as tt, bn as nt, c as rt, cn as O, d as it, dn as at, dt as ot, en as st, et as ct, f as lt, fn as ut, ft as dt, g as k, gn as ft, gt as pt, ht as mt, i as ht, in as gt, k as _t, l as A, ln as vt, mt as yt, n as bt, p as xt, pt as St, q as Ct, r as wt, rt as Tt, st as Et, un as en, vn as j, vt as M, xn as tn, xt as N, yt as nn, z as rn, zt as an } from "./chunks/lib-DngqToqI.js";
import { _ as on, a as sn, c as cn, d as ln, f as un, g as dn, h as fn, m as pn, n as mn, p as hn, t as gn, u as P, v as _n } from "./chunks/lib-A6rTC8Zi.js";
import { D as vn, E as yn, F as bn, L as xn, M as Sn, O as Cn, R as wn, _ as Tn, a as En, d as er, g as tr, h as nr, j as rr, l as ir, m as ar, o as or, s as sr, u as cr, v as lr, x as ur, y as dr, z as fr } from "./chunks/lib-Dp5axpaV.js";
import { a as pr, i as mr, n as hr, r as gr, t as _r } from "./chunks/lib-_pXj7wzO.js";
import { d as vr, n as yr, s as br, t as xr } from "./chunks/dist-DE2m1k_G.js";
import { b as Sr, c as Cr, d as F, f as wr, g as Tr, h as Er, i as ei, l as ti, m as ni, n as ri, o as ii, p as ai, s as oi, u as si, v as I, y as ci } from "./chunks/floating-ui.dom-LR9qAojy.js";
import { t as li } from "./chunks/mermaid-BOMNEuxZ.js";
import { a as L, c as ui, d as di, f as fi, i as pi, l as mi, n as hi, r as gi, s as _i, t as vi, u as yi } from "./chunks/runtime-Dk3RquuY.js";
import { n as bi, t as xi } from "./chunks/link-titles-Cs1oogn7.js";
import { a as Si, c as Ci, i as wi, n as Ti } from "./chunks/host-BC1hQcWv.js";
import { n as Ei } from "./chunks/link-url-Cna7131J.js";
import { i as ea, n as ta, r as na } from "./chunks/context-menu-registry-Fj3Zx7DQ.js";
import { a as ra, c as ia, d as aa, f as oa, i as sa, m as ca, n as la, o as ua, p as da, s as fa, t as pa, u as R } from "./chunks/directives-ChUygqNQ.js";
import { a as ma, i as ha } from "./chunks/layer-o2wpoTkp.js";
import { a as ga, c as _a, f as va, i as ya, l as ba, n as xa, o as Sa, p as Ca } from "./chunks/keyboard-CMbVuUVG.js";
import { a as wa, n as Ta, o as Ea, s as eo, t as to } from "./chunks/heading-slug-DU8HfFXp.js";
import { i as no } from "./chunks/dist-BFkWcDLn.js";
import { n as ro, r as io, t as ao } from "./chunks/search-BYXNAND9.js";
// node_modules/.pnpm/@milkdown+plugin-clipboard@7.27.0/node_modules/@milkdown/plugin-clipboard/lib/index.js
function oo(e) {
	if (!e) return !1;
	if (Array.isArray(e)) return e.length > 1 ? !1 : oo(e[0]);
	let t = e.content;
	return t ? oo(t) : e.type === "text" && (!Array.isArray(e.marks) || e.marks.length === 0);
}
function so(e) {
	let t = e.getData("vscode-editor-data");
	if (!t) return null;
	try {
		let e = JSON.parse(t)?.mode;
		return typeof e == "string" && e.length > 0 ? e : null;
	} catch {
		return null;
	}
}
function co(e, t) {
	let n = t.nodes.paragraph ?? t.topNodeType.contentMatch.defaultType;
	if (!n?.isTextblock) return e;
	let { content: r } = e, i = (e) => !!e?.isTextblock && e?.type !== n, a = i(r.firstChild) ? 0 : e.openStart, o = i(r.lastChild) ? 0 : e.openEnd;
	return a === e.openStart && o === e.openEnd ? e : new me(r, a, o);
}
function lo(e, t) {
	let n = ce(t);
	if (n) return e.dispatch(e.state.tr.replaceSelectionWith(n, !0)), !0;
	try {
		return e.dispatch(e.state.tr.replaceSelection(t)), !0;
	} catch {
		return !1;
	}
}
var uo = /* @__PURE__ */ (() => {
	let e = P((e) => {
		let t = e.get(_e);
		e.update(Ee, (e) => ({
			...e,
			editable: e.editable ?? (() => !0),
			transformPastedHTML: (t, n) => {
				let r = e.transformPastedHTML;
				return r && (t = r(t, n)), t.includes("docs-internal-guid") && (t = t.replace(/<b[^>]*id="docs-internal-guid[^"]*"[^>]*>([\s\S]*)<\/b>/, "$1"), t = t.replace(/<div[^>]*>(<table[\s\S]*?<\/table>)<\/div>/g, "$1")), t;
			}
		}));
		let n = new M("MILKDOWN_CLIPBOARD");
		return new D({
			key: n,
			props: {
				handlePaste: (n, r, i) => {
					let a = e.get(ue), o = n.props.editable?.(n.state), { clipboardData: s } = r;
					if (!o || !s || n.state.selection.$from.node().type.spec.code) return !1;
					let c = s.getData("text/plain"), l = so(s), u = l === "markdown" || l === "plaintext", d = t.nodes.code_block, f = t.nodes.paragraph;
					if (c && l && !u && !d && f) {
						let e = c.split(/\r\n?|\n/).map((e) => f.create(null, e ? t.text(e) : null));
						return lo(n, new me(E.from(e), 1, 1));
					}
					if (c && l && !u && d) {
						let { tr: e } = n.state;
						return e.replaceSelectionWith(d.create({ language: l })).setSelection(N.near(e.doc.resolve(Math.max(0, e.selection.from - 2)))).insertText(c.replace(/\r\n?/g, "\n")), n.dispatch(e), !0;
					}
					let p = u ? "" : s.getData("text/html");
					if (p.length === 0 && c.length === 0) return !1;
					if (p.length > 0 && i) return lo(n, i);
					let m = (e, t) => (n.someProp("transformPasted", (r) => {
						e = r(e, n, t);
					}), e), h = be.fromSchema(t);
					if (p.length === 0) {
						let e = a(c);
						if (!e || typeof e == "string") return !1;
						let r = m(new me(e.content, 0, 0), !0), i = an.fromSchema(t).serializeFragment(r.content);
						return lo(n, co(h.parseSlice(i), t));
					}
					let g = document.createElement("template");
					g.innerHTML = p;
					let _ = g.content.cloneNode(!0);
					return g.remove(), lo(n, m(h.parseSlice(_), !1));
				},
				clipboardTextSerializer: (n) => {
					let r = e.get(de);
					if (oo(n.content.toJSON())) return n.content.textBetween(0, n.content.size, "\n\n");
					let i = !!n.content.firstChild?.isInline, a = n.openStart > 0 && n.openEnd > 0 && n.content.childCount === 1 && !!n.content.firstChild?.isTextblock, o = t.nodes.paragraph, s = i && o ? o.create(void 0, n.content) : n.content, c = t.topNodeType.createAndFill(void 0, s);
					if (!c) return "";
					let l = r(c);
					return i || a ? l.replace(/\n$/, "") : l;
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
// node_modules/.pnpm/@milkdown+plugin-history@7.27.0/node_modules/@milkdown/plugin-history/lib/index.js
function fo(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/plugin-history",
		...t
	} }), e;
}
var po = /* @__PURE__ */ (() => {
	let e = gn("Undo", () => () => fr);
	return fo(e, { displayName: "Command<undo>" }), e;
})(), mo = /* @__PURE__ */ (() => {
	let e = gn("Redo", () => () => wn);
	return fo(e, { displayName: "Command<redo>" }), e;
})(), ho = /* @__PURE__ */ (() => {
	let e = mn({}, "historyProviderConfig");
	return fo(e, { displayName: "Ctx<historyProviderConfig>" }), e;
})(), go = /* @__PURE__ */ [
	ho,
	/* @__PURE__ */ (() => {
		let e = P((e) => xn(e.get(ho.key)));
		return fo(e, { displayName: "Ctx<historyProviderPlugin>" }), e;
	})(),
	/* @__PURE__ */ (() => {
		let e = hn("historyKeymap", {
			Undo: {
				shortcuts: "Mod-z",
				command: (e) => {
					let t = e.get(A);
					return () => t.call(po.key);
				}
			},
			Redo: {
				shortcuts: ["Mod-y", "Shift-Mod-z"],
				command: (e) => {
					let t = e.get(A);
					return () => t.call(mo.key);
				}
			}
		});
		return fo(e.ctx, { displayName: "KeymapCtx<history>" }), fo(e.shortcuts, { displayName: "Keymap<history>" }), e;
	})(),
	po,
	mo
].flat();
// node_modules/.pnpm/@milkdown+plugin-indent@7.27.0/node_modules/@milkdown/plugin-indent/lib/index.js
function _o(e, t) {
	let { doc: n, selection: r } = e;
	if (!n || !r || !(r instanceof N || r instanceof yt)) return e;
	let { to: i } = r, a = t.type === "space" ? Array(t.size).fill(" ").join("") : "	";
	return e.insertText(a, i);
}
var vo = /* @__PURE__ */ (() => {
	let e = mn({
		type: "space",
		size: 2
	}, "indentConfig");
	return e.meta = {
		package: "@milkdown/plugin-indent",
		displayName: "Ctx<indentConfig>"
	}, e;
})(), yo = [vo, /* @__PURE__ */ (() => {
	let e = un((e) => ({ Tab: (t, n) => {
		let r = e.get(vo.key), { tr: i } = t, a = _o(i, r);
		return a.docChanged ? (n?.(a), !0) : !1;
	} }));
	return e.meta = {
		package: "@milkdown/plugin-indent",
		displayName: "Shortcut<indent>"
	}, e;
})()], bo = /* @__PURE__ */ j({ debounce: 200 }, "listenerConfig"), xo = class {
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
}, So = /* @__PURE__ */ j(new xo(), "listener"), Co = new M("MILKDOWN_LISTENER"), wo = /* @__PURE__ */ (() => {
	let e = (e) => (e.inject(So, new xo()), e.inject(bo, { debounce: 200 }), async () => {
		await e.wait(et);
		let t = e.get(So), { listeners: n } = t, { debounce: r } = e.get(bo);
		n.beforeMount.forEach((t) => t(e)), await e.wait(rt);
		let i = (e) => e ? xe.getState(e) : void 0, a = (t, n) => e.get(lt)(t, i(n)), o = null, s = null, c = null, l = null, u = null, d = null, f = [], p = () => {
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
		}, _ = r > 0 ? pr(g, r) : null, v = () => {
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
		}, S = new D({
			key: Co,
			view: (r) => (t.flusher = v, y = r.state, {
				update: (e) => {
					let t = [];
					try {
						x(e);
					} catch (e) {
						t.push(e);
					}
					try {
						let t = !e.isDestroyed && Co.get(e.state) === S;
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
		e.update(_t, (e) => e.concat(S)), await e.wait(ht), n.mounted.forEach((t) => t(e));
	});
	return e.meta = {
		package: "@milkdown/plugin-listener",
		displayName: "Listener"
	}, e;
})(), To = /* @__PURE__ */ (() => {
	let e = mn({
		shouldAppend: (e) => !(!e || ["heading", "paragraph"].includes(e.type.name)),
		getNode: (e) => e.schema.nodes.paragraph.create()
	}, "trailingConfig");
	return e.meta = {
		package: "@milkdown/plugin-trailing",
		displayName: "Ctx<trailingConfig>"
	}, e;
})(), Eo = [To, /* @__PURE__ */ (() => {
	let e = P((e) => {
		let t = new M("MILKDOWN_TRAILING"), { shouldAppend: n, getNode: r } = e.get(To.key), i = new D({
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
// node_modules/.pnpm/@milkdown+plugin-upload@7.27.0/node_modules/@milkdown/plugin-upload/lib/index.js
function es(e) {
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
var ts = async (e, t) => {
	let n = [];
	for (let t = 0; t < e.length; t++) {
		let r = e.item(t);
		r && r.type.includes("image") && n.push(r);
	}
	let { image: r } = t.nodes;
	if (!r) throw Se("image");
	return (await Promise.all(n.map((e) => es(e)))).map(({ alt: e, src: t }) => r.createAndFill({
		src: t,
		alt: e
	}));
}, ns = /* @__PURE__ */ (() => {
	let e = mn({
		uploader: ts,
		enableHtmlFileUploader: !1,
		uploadWidgetFactory: (e, t) => {
			let n = document.createElement("span");
			return n.textContent = "Upload in progress...", ye.widget(e, n, t);
		}
	}, "uploadConfig");
	return e.meta = {
		package: "@milkdown/plugin-upload",
		displayName: "Ctx<uploadConfig>"
	}, e;
})(), rs = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e.Mdx = "mdx", e.Frontmatter = "frontmatter", e))(rs || {});
function is(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/crepe",
		...t
	} }), e;
}
var as = new M("CREPE_FOCUS_SELECTION"), os = P(() => {
	let e = !1, t = !1, n;
	return new D({
		key: as,
		view: () => ({
			update: (t, n) => {
				t.hasFocus() || n.doc === t.state.doc && n.selection.eq(t.state.selection) || (e = !0);
			},
			destroy: () => {
				clearTimeout(n);
			}
		}),
		props: { handleDOMEvents: {
			mousedown: () => (t = !0, clearTimeout(n), n = setTimeout(() => {
				t = !1;
			}), !1),
			focus: (n) => (!e || (e = !1, t) || n.focus(), !1)
		} }
	});
});
is(os, {
	displayName: "Prose<focusSelection>",
	group: "Crepe"
});
var ss = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M18 13H13V18C13 18.55 12.55 19 12 19C11.45 19 11 18.55 11 18V13H6C5.45 13 5 12.55 5 12C5 11.45 5.45 11 6 11H11V6C11 5.45 11.45 5 12 5C12.55 5 13 5.45 13 6V11H18C18.55 11 19 11.45 19 12C19 12.55 18.55 13 18 13Z\"\n    />\n  </svg>\n", cs = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M7.30775 20.4997C6.81058 20.4997 6.385 20.3227 6.031 19.9687C5.677 19.6147 5.5 19.1892 5.5 18.692V5.99973H5.25C5.0375 5.99973 4.85942 5.92782 4.71575 5.78398C4.57192 5.64015 4.5 5.46198 4.5 5.24948C4.5 5.03682 4.57192 4.85873 4.71575 4.71523C4.85942 4.57157 5.0375 4.49973 5.25 4.49973H9C9 4.2549 9.08625 4.04624 9.25875 3.87374C9.43108 3.7014 9.63967 3.61523 9.8845 3.61523H14.1155C14.3603 3.61523 14.5689 3.7014 14.7413 3.87374C14.9138 4.04624 15 4.2549 15 4.49973H18.75C18.9625 4.49973 19.1406 4.57165 19.2843 4.71548C19.4281 4.85932 19.5 5.03748 19.5 5.24998C19.5 5.46265 19.4281 5.64073 19.2843 5.78423C19.1406 5.9279 18.9625 5.99973 18.75 5.99973H18.5V18.692C18.5 19.1892 18.323 19.6147 17.969 19.9687C17.615 20.3227 17.1894 20.4997 16.6923 20.4997H7.30775ZM17 5.99973H7V18.692C7 18.7818 7.02883 18.8556 7.0865 18.9132C7.14417 18.9709 7.21792 18.9997 7.30775 18.9997H16.6923C16.7821 18.9997 16.8558 18.9709 16.9135 18.9132C16.9712 18.8556 17 18.7818 17 18.692V5.99973ZM10.1543 16.9997C10.3668 16.9997 10.5448 16.9279 10.6885 16.7842C10.832 16.6404 10.9037 16.4622 10.9037 16.2497V8.74973C10.9037 8.53723 10.8318 8.35907 10.688 8.21523C10.5443 8.07157 10.3662 7.99973 10.1535 7.99973C9.941 7.99973 9.76292 8.07157 9.61925 8.21523C9.47575 8.35907 9.404 8.53723 9.404 8.74973V16.2497C9.404 16.4622 9.47583 16.6404 9.6195 16.7842C9.76333 16.9279 9.94158 16.9997 10.1543 16.9997ZM13.8465 16.9997C14.059 16.9997 14.2371 16.9279 14.3807 16.7842C14.5243 16.6404 14.596 16.4622 14.596 16.2497V8.74973C14.596 8.53723 14.5242 8.35907 14.3805 8.21523C14.2367 8.07157 14.0584 7.99973 13.8458 7.99973C13.6333 7.99973 13.4552 8.07157 13.3115 8.21523C13.168 8.35907 13.0962 8.53723 13.0962 8.74973V16.2497C13.0962 16.4622 13.1682 16.6404 13.312 16.7842C13.4557 16.9279 13.6338 16.9997 13.8465 16.9997Z\"\n    />\n  </svg>\n", ls = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      fill=\"currentColor\"\n      d=\"m20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8z\"\n    />\n  </svg>\n", us = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      fill=\"currentColor\"\n      d=\"m4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8z\"\n    />\n  </svg>\n", ds = j([], "FeaturesCtx"), fs = j(!0, "CrepeTabIndentCtx"), ps = j({}, "CrepeCtx");
function ms(e) {
	return e.use("FeaturesCtx");
}
function hs(e) {
	return e.get("CrepeLocaleCtx");
}
var gs = "footnote_reference", _s = "footnote_definition";
function vs(e) {
	let t = [];
	return e.descendants((e, n) => (e.type.name === _s && t.push({
		node: e,
		pos: n,
		key: h(e.attrs.label)
	}), !e.isTextblock)), t;
}
function ys(e, t, n) {
	let r = document.createElement("button");
	return r.type = "button", r.title = t, r.setAttribute("aria-label", t), r.innerHTML = e, r.addEventListener("mousedown", (e) => e.preventDefault()), r.addEventListener("click", (e) => {
		e.preventDefault(), n();
	}), r;
}
var bs = Object.freeze(["image", "image-block"]);
function xs(e) {
	let t = document.createElement("span");
	t.className = "footnote-image";
	let { alt: n, caption: r, src: i } = e.attrs;
	return t.textContent = String(n || r || i || ""), t;
}
var Ss = P((e) => {
	let n = null, r = (e) => (n?.doc !== e && (n = {
		doc: e,
		definitions: vs(e)
	}), n.definitions);
	return new D({
		key: new M("CREPE_FOOTNOTE_DEFINITION_ACTIONS"),
		props: { decorations: (n) => {
			let i = S(n);
			if (!i) return null;
			let a = hs(e), { from: o, to: s } = n.selection, c = [];
			for (let { node: l, pos: u, key: d } of r(n.doc)) {
				let n = u + l.nodeSize;
				o > u && s < n && c.push(ye.node(u, n, { class: "footnote-active" }));
				let r = String(l.attrs.label), f = !i.unreferenced.has(d), p = f ? a["footnote.goToReference"] : a["footnote.removeDefinition"];
				c.push(ye.widget(u + 1, (n) => {
					let i = e.get(A), a = document.createElement("div");
					return a.className = f ? "milkdown-footnote-actions" : "milkdown-footnote-actions footnote-remove", a.contentEditable = "false", a.appendChild(f ? ys(us, p, () => {
						i.call(ie.key, r), n.focus();
					}) : ys(cs, p, () => {
						n.editable && (i.call(t.key, r), n.focus());
					})), a;
				}, {
					key: `${f ? "back" : "remove"}:${d}:${p}`,
					side: -1,
					ignoreSelection: !0,
					stopEvent: () => !0
				}));
			}
			return rn.create(n.doc, c);
		} }
	});
});
is(Ss, {
	displayName: "Prose<footnoteDefinitionActions>",
	group: "Footnote"
});
var Cs = (e) => {
	throw TypeError(e);
}, ws = (e, t, n) => t.has(e) || Cs("Cannot " + n), z = (e, t, n) => (ws(e, t, "read from private field"), n ? n.call(e) : t.get(e)), Ts = (e, t, n) => t.has(e) ? Cs("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), B = (e, t, n, r) => (ws(e, t, "write to private field"), t.set(e, n), n), Es = (e, t, n) => (ws(e, t, "access private method"), n), ec, tc, nc, rc, ic, ac, oc, sc, cc, lc, uc, dc, fc, pc = new M("CREPE_FOOTNOTE_MENU"), mc = /\[\^([^\s[\]\uFFFC]*)$/;
function hc(e) {
	let { $from: t } = e.selection;
	if (!t.parent.isTextblock) return null;
	let n = t.parent.textBetween(0, t.parentOffset, void 0, "￼");
	return mc.exec(n)?.[1] ?? null;
}
function gc(e) {
	let { selection: t } = e;
	if (!t.empty) return null;
	let { $from: n } = t, { parent: r } = n;
	if (!r.isTextblock || r.type.spec.code || n.marks().some((e) => e.type.spec.code)) return null;
	let i = r.textBetween(0, n.parentOffset, void 0, "￼"), a = mc.exec(i);
	return !a || a.index === 0 ? null : {
		from: n.pos - a[0].length,
		to: n.pos,
		query: a[1] ?? ""
	};
}
function _c(e, t) {
	let n = /* @__PURE__ */ new Set(), r = [], i = t.toLowerCase(), a = h(t);
	for (let { node: t, key: o } of vs(e.doc)) {
		if (n.has(o)) continue;
		n.add(o);
		let e = {
			label: String(t.attrs.label),
			text: t.textContent
		};
		(o.includes(a) || e.text.toLowerCase().includes(i)) && r.push(e);
	}
	return r;
}
var vc = class {
	constructor(e, t) {
		Ts(this, lc), Ts(this, ec), Ts(this, tc), Ts(this, nc), Ts(this, rc), Ts(this, ic), Ts(this, ac, null), Ts(this, oc, []), Ts(this, sc, 0), Ts(this, cc, `footnote-menu-${Math.random().toString(36).slice(2)}`), this.update = (e, t) => {
			let n = e.editable ? gc(e.state) : null;
			if (!n || n.from === pc.getState(e.state)) return Es(this, lc, uc).call(this);
			let r = !!t && t.doc !== e.state.doc, i = r && hc(t) !== n.query;
			if (!this.isOpen && !i) return;
			if (!r && n.from !== z(this, ac)?.from) return Es(this, lc, uc).call(this);
			let a = _c(e.state, n.query);
			if (a.length === 0) return Es(this, lc, uc).call(this);
			n.query !== z(this, ac)?.query && B(this, sc, 0), B(this, ac, n), B(this, oc, a), B(this, sc, Math.min(z(this, sc), a.length - 1)), Es(this, lc, dc).call(this), z(this, ic).show({ getBoundingClientRect: () => Tt(e, n.from, n.to) }, e);
		}, this.destroy = () => {
			Es(this, lc, uc).call(this), z(this, ic).destroy(), z(this, nc).remove();
		}, B(this, ec, e), B(this, tc, t), B(this, nc, document.createElement("div")), z(this, nc).className = "milkdown-footnote-menu", B(this, rc, document.createElement("ul")), z(this, rc).setAttribute("role", "listbox"), z(this, rc).id = z(this, cc), z(this, nc).appendChild(z(this, rc)), B(this, ic, new hr({
			content: z(this, nc),
			debounce: 0,
			offset: 6,
			shouldShow: () => !1,
			floatingUIOptions: { placement: "bottom-start" }
		})), z(this, ic).update(t);
	}
	get isOpen() {
		return z(this, ac) != null;
	}
	handleKeyDown(e) {
		if (!this.isOpen || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) return !1;
		let t = z(this, oc).length;
		switch (e.key) {
			case "ArrowDown": return B(this, sc, (z(this, sc) + 1) % t), Es(this, lc, dc).call(this), !0;
			case "ArrowUp": return B(this, sc, (z(this, sc) - 1 + t) % t), Es(this, lc, dc).call(this), !0;
			case "Enter":
			case "Tab": return Es(this, lc, fc).call(this, z(this, sc)), !0;
			case "Escape": return z(this, tc).dispatch(z(this, tc).state.tr.setMeta(pc, z(this, ac)?.from ?? null)), Es(this, lc, uc).call(this), !0;
			default: return !1;
		}
	}
};
ec = /* @__PURE__ */ new WeakMap(), tc = /* @__PURE__ */ new WeakMap(), nc = /* @__PURE__ */ new WeakMap(), rc = /* @__PURE__ */ new WeakMap(), ic = /* @__PURE__ */ new WeakMap(), ac = /* @__PURE__ */ new WeakMap(), oc = /* @__PURE__ */ new WeakMap(), sc = /* @__PURE__ */ new WeakMap(), cc = /* @__PURE__ */ new WeakMap(), lc = /* @__PURE__ */ new WeakSet(), uc = function() {
	B(this, ac, null), B(this, oc, []), z(this, tc).dom.removeAttribute("aria-controls"), z(this, tc).dom.removeAttribute("aria-activedescendant"), z(this, ic).hide();
}, dc = function() {
	var e, t;
	z(this, rc).setAttribute("aria-label", hs(z(this, ec))["footnote.menu"]), z(this, rc).replaceChildren(...z(this, oc).map((e, t) => {
		let n = document.createElement("li");
		n.setAttribute("role", "option"), n.id = `${z(this, cc)}-${t}`, n.setAttribute("aria-selected", String(t === z(this, sc))), t === z(this, sc) && n.classList.add("active");
		let r = document.createElement("span");
		r.className = "footnote-menu-label", r.textContent = e.label;
		let i = document.createElement("span");
		return i.className = "footnote-menu-text", i.textContent = e.text, n.append(r, i), n.addEventListener("mousedown", (e) => e.preventDefault()), n.addEventListener("click", () => Es(this, lc, fc).call(this, t)), n;
	})), (t = (e = z(this, rc).querySelector(".active"))?.scrollIntoView) == null || t.call(e, { block: "nearest" }), z(this, tc).dom.setAttribute("aria-controls", z(this, cc)), z(this, tc).dom.setAttribute("aria-activedescendant", `${z(this, cc)}-${z(this, sc)}`);
}, fc = function(e) {
	let t = z(this, oc)[e], n = z(this, ac), r = z(this, tc).state.schema.nodes[gs];
	t && n && r && (Es(this, lc, uc).call(this), z(this, tc).dispatch(z(this, tc).state.tr.replaceWith(n.from, n.to, r.create({ label: t.label })).scrollIntoView()), z(this, tc).focus());
};
var yc = P((e) => {
	let t = null;
	return new D({
		key: pc,
		state: {
			init: () => null,
			apply: (e, t) => {
				let n = e.getMeta(pc);
				if (n !== void 0) return n;
				if (t == null || !e.docChanged) return t;
				let r = e.mapping.mapResult(t, 1);
				if (r.deleted) return null;
				let i = Math.min(r.pos + 2, e.doc.content.size);
				return e.doc.textBetween(r.pos, i) === "[^" ? r.pos : null;
			}
		},
		props: { handleKeyDown: (e, n) => t?.handleKeyDown(n) ?? !1 },
		view: (n) => {
			let r = new vc(e, n);
			return t = r, {
				update: r.update,
				destroy: () => {
					r.destroy(), t === r && (t = null);
				}
			};
		}
	});
});
is(yc, {
	displayName: "Prose<footnoteMenu>",
	group: "Footnote"
});
var bc = (e) => {
	throw TypeError(e);
}, xc = (e, t, n) => t.has(e) || bc("Cannot " + n), V = (e, t, n) => (xc(e, t, "read from private field"), n ? n.call(e) : t.get(e)), H = (e, t, n) => t.has(e) ? bc("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), U = (e, t, n, r) => (xc(e, t, "write to private field"), t.set(e, n), n), W = (e, t, n) => (xc(e, t, "access private method"), n), Sc, G, Cc, wc, Tc, Ec, el, tl, nl, K, rl, il, al, ol, sl, cl, ll, ul, dl, fl, pl, ml, hl;
function gl(e) {
	let t = [];
	return e.forEach((e) => {
		e.type.name === _s ? gl(e.content).forEach((e) => t.push(e)) : e.isLeaf || e.isText ? t.push(e) : t.push(e.copy(gl(e.content)));
	}), E.fromArray(t);
}
function _l(e, t) {
	let n = 0, r = t ? e.content.firstChild : e.content.lastChild, i = t ? e.openStart : e.openEnd;
	for (let e = 0; r && e < i; e++) r.type.name === _s && (n += 1), r = t ? r.firstChild : r.lastChild;
	return n;
}
var vl = `sup[data-type="${gs}"]`, yl = 200, bl = "fromDocument", xl = {
	strong: "Mod-b",
	emphasis: "Mod-i",
	inlineCode: "Mod-e"
}, Sl = class {
	constructor(e, t) {
		H(this, K), H(this, Sc), H(this, G), H(this, Cc), H(this, wc), H(this, Tc, null), H(this, Ec, !1), H(this, el, null), H(this, tl, null), H(this, nl, ""), H(this, al, (e) => {
			if (!(e.target instanceof Element)) return;
			let t = e.target.closest(vl);
			if (!t || !V(this, G).dom.contains(t) || (V(this, ll).call(this), V(this, Ec) || W(this, K, cl).call(this))) return;
			let n = W(this, K, ol).call(this, t);
			n != null && (U(this, Tc, t), W(this, K, ml).call(this, n));
		}), H(this, sl, (e) => {
			e.target instanceof Element && e.target.closest(vl) && V(this, ul).call(this);
		}), H(this, ll, () => {
			V(this, el) != null && clearTimeout(V(this, el)), U(this, el, null);
		}), H(this, ul, () => {
			V(this, ll).call(this), V(this, Ec) || U(this, el, setTimeout(() => {
				W(this, K, cl).call(this) || V(this, dl).call(this);
			}, yl));
		}), H(this, dl, () => {
			var e;
			V(this, ll).call(this), U(this, Tc, null), U(this, Ec, !1), U(this, nl, ""), (e = V(this, tl)) == null || e.destroy(), U(this, tl, null), V(this, wc).hide();
		}), this.update = (e) => {
			let { selection: t } = e.state;
			if (t instanceof pt && t.node.type.name === gs) {
				V(this, ll).call(this), U(this, Ec, !0);
				let n = e.nodeDOM(t.from);
				U(this, Tc, n instanceof Element ? n : null), W(this, K, ml).call(this, t.from);
				return;
			}
			if (V(this, Ec) && !W(this, K, cl).call(this)) return V(this, dl).call(this);
			if (U(this, Ec, !1), !V(this, Tc)) return;
			let n = W(this, K, ol).call(this, V(this, Tc));
			n == null ? V(this, dl).call(this) : W(this, K, ml).call(this, n);
		}, this.destroy = () => {
			var e;
			V(this, ll).call(this), V(this, G).dom.removeEventListener("mouseover", V(this, al)), V(this, G).dom.removeEventListener("mouseout", V(this, sl)), (e = V(this, tl)) == null || e.destroy(), V(this, wc).destroy(), V(this, Cc).remove();
		}, U(this, Sc, e), U(this, G, t), U(this, Cc, document.createElement("div")), V(this, Cc).className = "milkdown-footnote-tooltip", U(this, wc, new hr({
			content: V(this, Cc),
			debounce: 0,
			offset: 6,
			shouldShow: () => !1
		})), V(this, wc).update(t), t.dom.addEventListener("mouseover", V(this, al)), t.dom.addEventListener("mouseout", V(this, sl)), V(this, Cc).addEventListener("mouseenter", V(this, ll)), V(this, Cc).addEventListener("mouseleave", V(this, ul)), V(this, Cc).addEventListener("focusout", V(this, ul));
	}
};
Sc = /* @__PURE__ */ new WeakMap(), G = /* @__PURE__ */ new WeakMap(), Cc = /* @__PURE__ */ new WeakMap(), wc = /* @__PURE__ */ new WeakMap(), Tc = /* @__PURE__ */ new WeakMap(), Ec = /* @__PURE__ */ new WeakMap(), el = /* @__PURE__ */ new WeakMap(), tl = /* @__PURE__ */ new WeakMap(), nl = /* @__PURE__ */ new WeakMap(), K = /* @__PURE__ */ new WeakSet(), rl = function(e) {
	return vs(V(this, G).state.doc).find(({ key: t }) => t === h(e));
}, il = function(e) {
	if (e == null || e < 0 || e >= V(this, G).state.doc.content.size) return null;
	let t = V(this, G).state.doc.nodeAt(e);
	return t?.type.name === gs ? t : null;
}, al = /* @__PURE__ */ new WeakMap(), ol = function(e) {
	if (!e || !V(this, G).dom.contains(e)) return null;
	let t = V(this, G).posAtDOM(e, 0);
	return [t, t - 1].find((e) => W(this, K, il).call(this, e)) ?? null;
}, sl = /* @__PURE__ */ new WeakMap(), cl = function() {
	let e = V(this, Cc).getRootNode(), t = e instanceof Document || e instanceof ShadowRoot ? e.activeElement : null;
	return !!t && V(this, Cc).contains(t);
}, ll = /* @__PURE__ */ new WeakMap(), ul = /* @__PURE__ */ new WeakMap(), dl = /* @__PURE__ */ new WeakMap(), fl = function(e, t, n) {
	let r = V(this, G), { schema: i } = r.state, a = (e) => () => e(r.state, r.dispatch), o = {};
	for (let [e, t] of Object.entries(xl)) {
		let n = i.marks[e];
		n && (o[t] = dt(n));
	}
	let s = new le(e, {
		state: mt.create({
			doc: i.topNodeType.create(null, n.node.content),
			plugins: [pe({
				"Mod-z": a(fr),
				"Shift-Mod-z": a(wn),
				"Mod-y": a(wn),
				Escape: () => (V(this, dl).call(this), r.focus(), !0),
				...o
			}), pe(Et)]
		}),
		editable: () => r.editable,
		transformPastedHTML: (e) => (r.someProp("transformPastedHTML", (t) => {
			e = t(e, r);
		}), e),
		transformPasted: (e, t, n) => {
			let i = gl(e.content), a = i.eq(e.content) ? e : new me(i, e.openStart - _l(e, !0), e.openEnd - _l(e, !1));
			return r.someProp("transformPasted", (e) => {
				a = e(a, r, n);
			}), a;
		},
		nodeViews: Object.fromEntries(bs.map((e) => [e, (e) => ({ dom: xs(e) })])),
		attributes: { "aria-label": hs(V(this, Sc))["footnote.content"] },
		dispatchTransaction: (e) => {
			let { state: n, transactions: i } = s.state.applyTransaction(e);
			if (s.updateState(n), e.getMeta(bl)) return;
			let a = W(this, K, rl).call(this, t);
			if (!a) return;
			let o = T.offset(a.pos + 1), c = r.state.tr;
			for (let e of i) for (let t of e.steps) {
				let e = t.map(o);
				e && c.step(e);
			}
			if (!c.docChanged || (r.dispatch(c), V(this, tl) !== s)) return;
			let l = W(this, K, rl).call(this, t);
			l && W(this, K, pl).call(this, l);
		}
	});
	return s;
}, pl = function(e) {
	let t = V(this, tl);
	if (!t) return;
	let n = e.node.content, r = t.state.doc.content, i = n.findDiffStart(r);
	if (i == null) return;
	let { a, b: o } = n.findDiffEnd(r), s = i - Math.min(a, o);
	s > 0 && (a += s, o += s), t.dispatch(t.state.tr.replace(i, o, e.node.slice(i, a)).setMeta(bl, !0));
}, ml = function(e) {
	let t = W(this, K, il).call(this, e);
	if (!t) return V(this, dl).call(this);
	W(this, K, hl).call(this, t), V(this, wc).show({ getBoundingClientRect: () => {
		let t = V(this, G).nodeDOM(e);
		return t instanceof Element ? t.getBoundingClientRect() : new DOMRect();
	} }, V(this, G));
}, hl = function(e) {
	var t;
	let n = V(this, G), r = hs(V(this, Sc)), i = V(this, Sc).get(A), a = String(e.attrs.label), o = W(this, K, rl).call(this, a), s = [
		a,
		!!o,
		n.editable
	].join(":");
	if (s === V(this, nl)) {
		o && W(this, K, pl).call(this, o);
		return;
	}
	U(this, nl, s), (t = V(this, tl)) == null || t.destroy(), U(this, tl, null);
	let c = document.createElement("div");
	c.className = "footnote-preview", o ? U(this, tl, W(this, K, fl).call(this, c, a, o)) : (c.classList.add("footnote-missing"), c.textContent = r["footnote.missing"]);
	let l = document.createElement("div");
	l.className = "footnote-actions";
	let d = (e) => () => {
		let t = W(this, K, ol).call(this, V(this, Tc));
		V(this, dl).call(this), e(t), n.focus();
	};
	o ? l.appendChild(ys(ls, r["footnote.goToDefinition"], d(() => i.call(u.key, a)))) : n.editable && l.appendChild(ys(ss, r["footnote.addDefinition"], d(() => i.call(ne.key, a)))), n.editable && l.appendChild(ys(cs, r["footnote.removeReference"], d((e) => {
		let t = W(this, K, il).call(this, e);
		t && e != null && n.dispatch(n.state.tr.delete(e, e + t.nodeSize));
	}))), V(this, Cc).replaceChildren(c, l);
};
var Cl = P((e) => new D({
	key: new M("CREPE_FOOTNOTE_TOOLTIP"),
	view: (t) => new Sl(e, t)
}));
is(Cl, {
	displayName: "Prose<footnoteTooltip>",
	group: "Footnote"
});
var wl = [
	Cl,
	Ss,
	yc
].flat(), Tl = {
	Heading: !0,
	Blockquote: !0,
	CodeBlock: !0,
	Hr: !0,
	Image: !0,
	Html: !0,
	Hardbreak: !0,
	Strong: !0,
	Emphasis: !0,
	InlineCode: !0,
	Link: !0,
	Strikethrough: !0,
	Table: !0,
	Footnote: !0
};
function El(e = []) {
	let t = e.filter((e) => !Object.hasOwn(Tl, e));
	if (t.length) throw Error(`[Crepe]: ${t.map((e) => `"${e}"`).join(", ")} cannot be excluded.`);
	return new Set(e);
}
function eu(e, t) {
	let n = new Set(e.map((e) => e.meta?.group)), r = [...t].filter((e) => n.has(e));
	return r.length ? _n(e, ...r) : e;
}
var tu = Object.freeze({
	"common.confirm": "Confirm",
	"placeholder.text": "Please enter...",
	"format.bold": "Bold",
	"format.italic": "Italic",
	"format.strikethrough": "Strikethrough",
	"format.inlineCode": "Inline code",
	"format.inlineMath": "Inline math",
	"format.link": "Link",
	"format.footnote": "Footnote",
	"block.paragraph": "Paragraph",
	"block.heading1": "Heading 1",
	"block.heading2": "Heading 2",
	"block.heading3": "Heading 3",
	"block.heading4": "Heading 4",
	"block.heading5": "Heading 5",
	"block.heading6": "Heading 6",
	"block.quote": "Quote",
	"block.divider": "Divider",
	"block.bulletList": "Bullet list",
	"block.orderedList": "Ordered list",
	"block.taskList": "Task list",
	"block.image": "Image",
	"block.table": "Table",
	"block.codeBlock": "Code block",
	"block.mathBlock": "Math block",
	"block.frontmatter": "Frontmatter",
	"slashMenu.textGroup": "Text",
	"slashMenu.listGroup": "List",
	"slashMenu.advancedGroup": "Advanced",
	"slashMenu.componentGroup": "Components",
	"slashMenu.text": "Text",
	"slashMenu.bulletList": "Bullet List",
	"slashMenu.orderedList": "Ordered List",
	"slashMenu.taskList": "Task List",
	"slashMenu.codeBlock": "Code",
	"slashMenu.math": "Math",
	"blockHandle.add": "Add block",
	"link.placeholder": "Paste link...",
	"link.copy": "Copy link",
	"link.edit": "Edit link",
	"link.remove": "Remove link",
	"footnote.goToDefinition": "Go to footnote",
	"footnote.goToReference": "Back to text",
	"footnote.addDefinition": "Add footnote text",
	"footnote.removeReference": "Remove footnote",
	"footnote.removeDefinition": "Remove unused footnote",
	"footnote.missing": "This footnote has no text",
	"footnote.content": "Footnote text",
	"footnote.menu": "Footnotes",
	"image.upload": "Upload",
	"image.uploadFile": "Upload file",
	"image.pasteLink": "or paste link",
	"image.caption": "Write Image Caption",
	"code.searchLanguage": "Search language",
	"code.noResult": "No result",
	"code.noLanguage": "Text",
	"code.copy": "Copy",
	"code.edit": "Edit",
	"code.hide": "Hide",
	"code.preview": "Preview",
	"code.previewLoading": "Loading...",
	"table.addRow": "Add row",
	"table.addColumn": "Add column",
	"table.deleteRow": "Delete row",
	"table.deleteColumn": "Delete column",
	"table.alignLeft": "Align column left",
	"table.alignCenter": "Align column center",
	"table.alignRight": "Align column right",
	"ai.ask": "Ask AI",
	"ai.instructionPlaceholder": "Tell AI what to do with the selection…",
	"ai.suggestionsHeader": "SUGGESTIONS",
	"ai.sendAsPromptHeader": "SEND AS PROMPT",
	"ai.sendAsPrompt": "Ask AI:",
	"ai.submit": "Send prompt",
	"ai.listbox": "AI suggestions",
	"ai.generating": "Generating",
	"ai.cancelHint": "Esc to cancel",
	"ai.accept": "Accept",
	"ai.reject": "Reject",
	"ai.retry": "Retry",
	"ai.acceptAll": "Accept all",
	"ai.rejectAll": "Reject all",
	"ai.improve": "Improve writing",
	"ai.improving": "Improving writing",
	"ai.fixGrammar": "Fix grammar & spelling",
	"ai.fixingGrammar": "Fixing grammar & spelling",
	"ai.shorter": "Make shorter",
	"ai.makingShorter": "Making shorter",
	"ai.longer": "Make longer",
	"ai.makingLonger": "Expanding",
	"ai.tone": "Change tone…",
	"ai.toneTitle": "Change tone",
	"ai.searchTones": "Search tones…",
	"ai.adjustingTone": "Adjusting tone",
	"ai.tone.professional": "Professional",
	"ai.tone.casual": "Casual",
	"ai.tone.confident": "Confident",
	"ai.tone.friendly": "Friendly",
	"ai.tone.direct": "Direct",
	"ai.tone.formal": "Formal",
	"ai.translate": "Translate…",
	"ai.translateTitle": "Translate",
	"ai.searchLanguages": "Search languages…",
	"ai.translatingTo": "Translating to {language}",
	"ai.language.english": "English",
	"ai.language.chinese": "Chinese",
	"ai.language.japanese": "Japanese",
	"ai.language.korean": "Korean",
	"ai.language.spanish": "Spanish",
	"ai.language.french": "French",
	"ai.language.german": "German",
	"mdx.editProps": "Edit props",
	"mdx.invalidExpression": "This expression is not valid.",
	"mdx.misplacedValue": "This value does not fit where the element is.",
	"mdx.requiredProp": "This prop is required.",
	"mdx.typeMismatch": "This value does not fit the type. It is kept as written.",
	"mdx.esm": "import / export",
	"mdx.expression": "Expression",
	"mdx.invalid": "Invalid MDX",
	"frontmatter.source": "Source",
	"frontmatter.empty": "No properties",
	"frontmatter.invalidNumber": "Enter a number.",
	"frontmatter.invalidDate": "Enter a complete date.",
	"frontmatter.addItem": "Add item",
	"frontmatter.removeItem": "Remove {item}",
	"frontmatter.listItem": "Item {index}",
	"frontmatter.changed": "This value changed elsewhere. Press Enter to keep your text, or Escape to see the new value.",
	"frontmatter.addProperty": "Add property",
	"frontmatter.propertyName": "Property name",
	"frontmatter.typeOf": "Type of {key}: {type}",
	"frontmatter.newType": "Type: {type}",
	"frontmatter.type.text": "Text",
	"frontmatter.type.number": "Number",
	"frontmatter.type.checkbox": "Checkbox",
	"frontmatter.type.date": "Date",
	"frontmatter.type.datetime": "Date and time",
	"frontmatter.type.list": "List",
	"frontmatter.removeProperty": "Remove {key}",
	"frontmatter.renameProperty": "Rename {key}",
	"frontmatter.emptyName": "Enter a name.",
	"frontmatter.duplicateName": "A property has this name already.",
	"frontmatter.longName": "This name is too long.",
	"frontmatter.writeFailed": "This change cannot be written exactly. Edit the source to make it.",
	"frontmatter.flowDatetime": "A date and time cannot be in this frontmatter. Edit the source to make it.",
	"frontmatter.added": "Added {key}.",
	"frontmatter.removed": "Removed {key}.",
	"frontmatter.moveProperty": "Move {key}",
	"frontmatter.moveHint": "Drag to move. Or press Alt with Up or Down. Or press Space, then Up or Down, then Space again. Escape cancels.",
	"frontmatter.pickedUp": "Picked up {key}, at position {position} of {total}. Press Up or Down to move it, Space to drop it, or Escape to cancel.",
	"frontmatter.moving": "{key}: position {position} of {total}.",
	"frontmatter.moved": "Moved {key} to position {position} of {total}.",
	"frontmatter.moveCanceled": "Did not move {key}.",
	"frontmatter.moveFirst": "{key} is first.",
	"frontmatter.moveLast": "{key} is last.",
	"frontmatter.moveComment": "This property cannot move, because a comment cannot move with it. Edit the source to move it.",
	"frontmatter.reason.syntax": "The YAML has an error.",
	"frontmatter.reason.duplicate": "A key is in the YAML more than once.",
	"frontmatter.reason.documents": "The YAML has more than one document.",
	"frontmatter.reason.root": "The YAML is not a map of keys and values.",
	"frontmatter.reason.key": "A key is not plain text.",
	"frontmatter.reason.nested": "A value has keys of its own.",
	"frontmatter.reason.sequence": "A list has lists or maps in it.",
	"frontmatter.reason.anchor": "The YAML has an anchor.",
	"frontmatter.reason.alias": "The YAML has an alias.",
	"frontmatter.reason.tag": "The YAML has a tag.",
	"frontmatter.reason.value": "A value cannot show in the table.",
	"frontmatter.reason.write": "A change could not be written exactly.",
	"frontmatter.issue.fence": "A marked line ends the frontmatter. The text after it becomes part of the document.",
	"frontmatter.issue.cr": "The text ends with a lone carriage return. It is lost when the document is written.",
	"frontmatter.issue.nul": "The text has a U+0000 character. It changes to U+FFFD when the document is written."
}), nu = j({ ...tu }, "CrepeLocaleCtx");
function ru(e = {}) {
	let t = { ...tu };
	return Object.entries(e).forEach(([e, n]) => {
		n !== void 0 && (t[e] = n);
	}), t;
}
var iu = (e) => {
	throw TypeError(e);
}, au = (e, t, n) => t.has(e) || iu("Cannot " + n), q = (e, t, n) => (au(e, t, "read from private field"), n ? n.call(e) : t.get(e)), J = (e, t, n) => t.has(e) ? iu("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Y = (e, t, n, r) => (au(e, t, "write to private field"), t.set(e, n), n), X, ou, su, cu, lu, uu, du, fu, pu, mu, hu, gu, _u, vu, yu, bu, xu, Su, Cu, wu = class {
	constructor({ root: e, defaultValue: t = "", preserveSource: n = !1, ariaLabel: r, ariaLabelledBy: a, tabIndent: o = !0, locale: s, exclude: c } = {}) {
		J(this, X), J(this, ou), J(this, su, !0), J(this, cu), J(this, lu, null), J(this, uu, () => {
			if (q(this, cu).size === 0) return;
			let e = (t) => q(this, lu) === e ? ur.plugin(t) : () => {};
			is(e, {
				displayName: "Remark<remarkUnsupportedPlugin>",
				group: "Crepe"
			}), Y(this, lu, e), q(this, X).use(e);
		}), J(this, du), J(this, fu, !1), J(this, pu, /* @__PURE__ */ new WeakMap()), J(this, mu, null), J(this, hu, !1), J(this, gu, /* @__PURE__ */ new Set()), J(this, _u, () => q(this, gu).size > 0 || q(this, X).status === wt.OnCreate), J(this, vu, !1), J(this, yu, () => (q(this, X).status !== wt.OnCreate && Y(this, vu, !1), q(this, vu))), J(this, bu, null), J(this, xu, []), J(this, Su, (e) => {
			let t = e.get(So);
			Y(this, bu, t);
			let n = q(this, mu);
			Y(this, mu, n && !n.running ? {
				...n,
				running: !0
			} : null), Y(this, vu, !0);
			let r = !1;
			Promise.resolve().then(() => {
				r || (Y(this, vu, !1), q(this, mu)?.running && Y(this, mu, null));
			});
			let i = q(this, xu);
			return Y(this, xu, []), i.forEach((e) => e(t)), async () => {
				r = !0;
				try {
					await e.wait(ht);
				} catch (e) {
					throw Y(this, vu, !1), e;
				}
				Y(this, hu, !0);
				let n = q(this, mu);
				Y(this, mu, null);
				try {
					n?.apply();
				} catch (e) {
					console.error("[Crepe]: The markdown could not be set.", e);
				}
				return () => {
					Y(this, hu, !1), Y(this, fu, !1), Y(this, vu, !1), q(this, bu) === t && Y(this, bu, null);
				};
			};
		}), this.addFeature = (e, t) => (e.requires?.some((e) => q(this, cu).has(e)) || (e(q(this, X), t), q(this, uu).call(this)), this), this.create = async () => {
			q(this, yu).call(this);
			let e = {};
			q(this, gu).add(e);
			try {
				return await q(this, X).create();
			} catch (t) {
				throw q(this, gu).delete(e), q(this, gu).size === 0 && (Y(this, mu, null), Y(this, xu, [])), t;
			} finally {
				q(this, gu).delete(e);
			}
		}, this.destroy = () => (q(this, gu).size > 0 && q(this, X).status !== wt.OnCreate && (q(this, gu).clear(), Y(this, mu, null), Y(this, xu, [])), q(this, X).destroy()), this.setReadonly = (e) => (Y(this, su, !e), q(this, X).action((t) => {
			q(this, X).status === wt.Created && t.get(k).setProps({ editable: () => !e });
		}), this), this.setLocale = (e) => {
			Y(this, du, ru(e));
			let { ctx: t, status: n } = q(this, X), r = n === wt.Created, i = n === wt.OnCreate;
			return !r && !(i && q(this, fu)) || (t.set(nu, q(this, du)), (r || q(this, hu)) && q(this, Cu).call(this, t.get(k))), this;
		}, J(this, Cu, (e) => {
			let t = {};
			Object.entries(e.props.nodeViews ?? {}).forEach(([e, n]) => {
				let r = q(this, pu).get(n) ?? n, i = (...e) => r(...e);
				q(this, pu).set(i, r), t[e] = i;
			}), e.setProps({ nodeViews: t });
		}), this.getMarkdown = () => q(this, X).action(fn()), this.setMarkdown = (e, t) => {
			let n = () => {
				q(this, X).action(on(e, t));
			}, { status: r } = q(this, X);
			return r === wt.Created || r === wt.OnCreate && q(this, hu) ? (Y(this, mu, null), n()) : q(this, _u).call(this) ? Y(this, mu, {
				apply: n,
				running: q(this, yu).call(this)
			}) : q(this, X).config((t) => {
				t.set(it, e);
			}), this;
		}, this.on = (e) => {
			let { status: t } = q(this, X);
			if (t === wt.Created) return q(this, X).action((t) => e(t.get(So))), this;
			if (q(this, _u).call(this)) {
				let t = q(this, yu).call(this) ? q(this, bu) : null;
				return t ? e(t) : q(this, xu).push(e), this;
			}
			return q(this, X).config((t) => {
				e(t.get(So));
			}), this;
		}, Y(this, cu, El(c)), Y(this, ou, (typeof e == "string" ? document.querySelector(e) : e) ?? document.body), Y(this, du, ru(s)), is(q(this, Su), {
			displayName: "TrackCreation",
			group: "Crepe"
		}), Y(this, X, bt.make().config((e) => {
			e.inject(ps, this), e.inject(ds, []), e.inject(fs, o), e.inject(nu, q(this, du)), Y(this, fu, !0);
		}).config((e) => {
			e.set(he, q(this, ou)), e.set(it, t), e.set(ge, n);
			let s = {};
			if (r && (s["aria-label"] = r), a && (s["aria-labelledby"] = a), e.set(Ee, {
				editable: () => q(this, su),
				...Object.keys(s).length > 0 && { attributes: s }
			}), e.update(vo.key, (e) => ({
				...e,
				size: 4
			})), !o) {
				let t = (e) => [e].flat().filter((e) => e !== "Tab" && e !== "Shift-Tab");
				e.update(lr.key, (e) => ({
					...e,
					SinkListItem: {
						...e.SinkListItem,
						shortcuts: t(e.SinkListItem.shortcuts)
					},
					LiftListItem: {
						...e.LiftListItem,
						shortcuts: t(e.LiftListItem.shortcuts)
					}
				}));
			}
			e.update(ns.key, (e) => ({
				...e,
				uploader: async (e, t, n) => {
					let r = ms(n).get(), a = t.nodes["image-block"];
					if (!r.includes(rs.ImageBlock) || !a) return [];
					let { onUpload: o } = n.get(i.key), s = [];
					for (let t = 0; t < e.length; t++) {
						let n = e.item(t);
						n && n.type.includes("image") && s.push(n);
					}
					return await Promise.all(s.map(async (e) => a.createAndFill({ src: await o(e) })));
				}
			}));
		}).use(eu(En, q(this, cu))).use(wo).use(q(this, Su)).use(go).use(o ? yo : vo).use(Eo).use(uo).use(ns).use(eu(g, q(this, cu))).use(eu(wl, q(this, cu))).use(os)), q(this, cu).size > 0 && q(this, X).use(ur.options), q(this, uu).call(this);
	}
	get editor() {
		return q(this, X);
	}
	get readonly() {
		return !q(this, su);
	}
};
X = /* @__PURE__ */ new WeakMap(), ou = /* @__PURE__ */ new WeakMap(), su = /* @__PURE__ */ new WeakMap(), cu = /* @__PURE__ */ new WeakMap(), lu = /* @__PURE__ */ new WeakMap(), uu = /* @__PURE__ */ new WeakMap(), du = /* @__PURE__ */ new WeakMap(), fu = /* @__PURE__ */ new WeakMap(), pu = /* @__PURE__ */ new WeakMap(), mu = /* @__PURE__ */ new WeakMap(), hu = /* @__PURE__ */ new WeakMap(), gu = /* @__PURE__ */ new WeakMap(), _u = /* @__PURE__ */ new WeakMap(), vu = /* @__PURE__ */ new WeakMap(), yu = /* @__PURE__ */ new WeakMap(), bu = /* @__PURE__ */ new WeakMap(), xu = /* @__PURE__ */ new WeakMap(), Su = /* @__PURE__ */ new WeakMap(), Cu = /* @__PURE__ */ new WeakMap();
function Tu(e) {
	return e.nodeType === 1 && e.namespaceURI === "http://www.w3.org/1999/xhtml";
}
// node_modules/.pnpm/prosemirror-drop-indicator@0.1.6/node_modules/prosemirror-drop-indicator/dist/index.js
function Eu(e) {
	let t = [[-1, e.state.doc]], n = [];
	for (; t.length > 0;) {
		let [r, i] = t.pop();
		if (r >= 0) {
			let t = e.nodeDOM(r);
			if (t && Tu(t)) {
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
function ed(e, t) {
	let n = [], r, i, a, o, s = () => {
		let t = e.dom.getBoundingClientRect(), { scrollLeft: s, scrollTop: c } = e.dom, l = e.state.doc;
		return n && r && i && t.width === i.width && t.height === i.height && t.x === i.x && t.y === i.y && s === a && c === o && r.eq(l) ? n : (i = t, a = s, o = c, r = l, n = Eu(e));
	}, c = (n, r) => {
		if (!e.editable || e.isDestroyed) return;
		let i = (e, t) => {
			let [r, i] = e, [a, o] = t;
			return nd(n, i) - nd(n, o) || r - a;
		}, a = s();
		a.sort(i), a = a.slice(0, 8);
		let o = a.find((n) => t?.({
			view: e,
			pos: n[0],
			event: r
		}) !== !1);
		if (!(o && rd(e, o[0]))) return o;
	}, l, u, d;
	return (e, t) => {
		let n = s();
		return n === u && l && l[0] === e[0] && l[1] === e[1] ? d : (l = e, u = n, d = c(e, t));
	};
}
function td(e, t) {
	return Math.abs(e[0] - t[0]) + Math.abs(e[1] - t[1]);
}
function nd(e, t) {
	return Math.min(td(e, [t[0], t[1]]), td(e, [t[2], t[3]]));
}
function rd(e, t) {
	let n = e.dragging;
	if (!n) return;
	let { move: r } = n;
	if (!r) return;
	let i = e.state.selection;
	if (!(i instanceof pt)) return;
	let { from: a, to: o } = i;
	return a <= t && t <= o;
}
function id(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return new D({
		key: new M("prosemirror-drop-indicator"),
		view: (n) => {
			let r = ed(n, e.onDrag);
			return t.set(n, r), ad(n, r, e);
		},
		props: { handleDrop(e, n, r, i) {
			let a = t.get(e);
			if (!a) return !1;
			let o = a([n.clientX, n.clientY], n);
			if (!o) return !1;
			n.preventDefault();
			let s = o[0], c = e.state.tr;
			if (i) {
				let { node: t } = e.dragging || {};
				t ? t.replace(c) : c.deleteSelection();
			}
			let l = c.mapping.map(s), u = r.openStart == 0 && r.openEnd == 0 && r.content.childCount == 1, d = c.doc;
			if (u ? c.replaceRangeWith(l, l, r.content.firstChild) : c.replaceRange(l, l, r), c.doc.eq(d)) return !0;
			let f = c.doc.resolve(l);
			if (u && pt.isSelectable(r.content.firstChild) && f.nodeAfter && f.nodeAfter.sameMarkup(r.content.firstChild)) c.setSelection(new pt(f));
			else {
				let t = c.mapping.map(s);
				c.mapping.maps[c.mapping.maps.length - 1].forEach((e, n, r, i) => t = i), c.setSelection(function(e, t, n, r) {
					return e.someProp("createSelectionBetween", (r) => r(e, t, n)) || N.between(t, n, r);
				}(e, f, c.doc.resolve(t)));
			}
			return e.focus(), e.dispatch(c.setMeta("uiEvent", "drop")), !0;
		} }
	});
}
function ad(e, t, n) {
	let r = e.dom, i = new AbortController(), { signal: a } = i, o, s, c = () => {
		s = void 0, n.onHide?.();
	}, l = () => {
		clearTimeout(o), o = setTimeout(c, 30);
	};
	return r.addEventListener("dragover", (r) => {
		clearTimeout(o);
		let i = t([r.clientX, r.clientY], r);
		if (i === s) return;
		if (!i) {
			c();
			return;
		}
		s = i;
		let [a, [l, u, d, f]] = i, p = {
			p1: {
				x: l,
				y: u
			},
			p2: {
				x: d,
				y: f
			}
		};
		n.onShow?.({
			view: e,
			pos: a,
			line: p
		});
	}, { signal: a }), r.addEventListener("dragend", l, { signal: a }), r.addEventListener("drop", l, { signal: a }), r.addEventListener("dragleave", l, { signal: a }), { destroy: () => {
		i.abort(), clearTimeout(o);
	} };
}
// node_modules/.pnpm/prosemirror-gapcursor@1.4.1/node_modules/prosemirror-gapcursor/dist/index.js
var Z = class e extends nn {
	constructor(e) {
		super(e, e);
	}
	map(t, n) {
		let r = t.resolve(n.map(this.head));
		return e.valid(r) ? new e(r) : nn.near(r);
	}
	content() {
		return me.empty;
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
		return new od(this.anchor);
	}
	static valid(e) {
		let t = e.parent;
		if (t.inlineContent || !cd(e) || !ld(e)) return !1;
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
					if (a.isAtom && !a.isText && !pt.isSelectable(a)) {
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
Z.prototype.visible = !1, Z.findFrom = Z.findGapCursorFrom, nn.jsonID("gapcursor", Z);
var od = class e {
	constructor(e) {
		this.pos = e;
	}
	map(t) {
		return new e(t.map(this.pos));
	}
	resolve(e) {
		let t = e.resolve(this.pos);
		return Z.valid(t) ? new Z(t) : nn.near(t);
	}
};
function sd(e) {
	return e.isAtom || e.spec.isolating || e.spec.createGapCursor;
}
function cd(e) {
	for (let t = e.depth; t >= 0; t--) {
		let n = e.index(t), r = e.node(t);
		if (n == 0) {
			if (r.type.spec.isolating) return !0;
		} else for (let e = r.child(n - 1);; e = e.lastChild) {
			if (e.childCount == 0 && !e.inlineContent || sd(e.type)) return !0;
			if (e.inlineContent) return !1;
		}
	}
	return !0;
}
function ld(e) {
	for (let t = e.depth; t >= 0; t--) {
		let n = e.indexAfter(t), r = e.node(t);
		if (n == r.childCount) {
			if (r.type.spec.isolating) return !0;
		} else for (let e = r.child(n);; e = e.firstChild) {
			if (e.childCount == 0 && !e.inlineContent || sd(e.type)) return !0;
			if (e.inlineContent) return !1;
		}
	}
	return !0;
}
var ud = we({
	ArrowLeft: dd("horiz", -1),
	ArrowRight: dd("horiz", 1),
	ArrowUp: dd("vert", -1),
	ArrowDown: dd("vert", 1)
});
function dd(e, t) {
	let n = e == "vert" ? t > 0 ? "down" : "up" : t > 0 ? "right" : "left";
	return function(e, r, i) {
		let a = e.selection, o = t > 0 ? a.$to : a.$from, s = a.empty;
		if (a instanceof N) {
			if (!i.endOfTextblock(n) || o.depth == 0) return !1;
			s = !1, o = e.doc.resolve(t > 0 ? o.after() : o.before());
		}
		let c = Z.findGapCursorFrom(o, t, s);
		return c ? (r && r(e.tr.setSelection(new Z(c))), !0) : !1;
	};
}
function fd(e, t, n) {
	if (!e || !e.editable) return !1;
	let r = e.state.doc.resolve(t);
	if (!Z.valid(r)) return !1;
	let i = e.posAtCoords({
		left: n.clientX,
		top: n.clientY
	});
	return i && i.inside > -1 && pt.isSelectable(e.state.doc.nodeAt(i.inside)) ? !1 : (e.dispatch(e.state.tr.setSelection(new Z(r))), !0);
}
function pd(e, t) {
	if (t.inputType != "insertCompositionText" || !(e.state.selection instanceof Z)) return !1;
	let { $from: n } = e.state.selection, r = n.parent.contentMatchAt(n.index()).findWrapping(e.state.schema.nodes.text);
	if (!r) return !1;
	let i = E.empty;
	for (let e = r.length - 1; e >= 0; e--) i = E.from(r[e].createAndFill(null, i));
	let a = e.state.tr.replace(n.pos, n.pos, new me(i, 0, 0));
	return a.setSelection(N.near(a.doc.resolve(n.pos + 1))), e.dispatch(a), !1;
}
function md(e) {
	if (!(e.selection instanceof Z)) return null;
	let t = document.createElement("div");
	return t.className = "ProseMirror-gapcursor", rn.create(e.doc, [ye.widget(e.selection.head, t, { key: "gapcursor" })]);
}
// node_modules/.pnpm/@milkdown+plugin-cursor@7.27.0/node_modules/@milkdown/plugin-cursor/lib/index.js
function hd(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/plugin-cursor",
		...t
	} }), e;
}
var gd = /* @__PURE__ */ (() => {
	let e = mn(null, "dropIndicatorState");
	return hd(e, { displayName: "Ctx<dropIndicatorState>" }), e;
})(), _d = /* @__PURE__ */ (() => {
	let e = mn({
		width: 2,
		color: !1,
		class: "milkdown-drop-indicator"
	}, "dropIndicatorConfig");
	return hd(e, { displayName: "Ctx<dropIndicatorConfig>" }), e;
})(), vd = new M("MILKDOWN_DROP_INDICATOR_DOM");
function yd(e, t, n) {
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
var bd = /* @__PURE__ */ [
	/* @__PURE__ */ (() => {
		let e = P(() => new D({ props: {
			decorations: md,
			createSelectionBetween(e, t, n) {
				return t.pos == n.pos && Z.valid(n) ? new Z(n) : null;
			},
			handleClick: fd,
			handleKeyDown: ud,
			handleDOMEvents: { beforeinput: pd }
		} }));
		return hd(e, { displayName: "Prose<gapCursor>" }), e;
	})(),
	_d,
	gd,
	/* @__PURE__ */ (() => {
		let e = P((e) => new D({
			key: vd,
			view: (t) => {
				let n = e.get(_d.key), r = document.createElement("div");
				Object.assign(r.style, {
					position: "fixed",
					pointerEvents: "none",
					display: "none",
					backgroundColor: n.color,
					top: "0",
					left: "0"
				}), r.classList.add(n.class), r.classList.add("milkdown-drop-indicator"), t.dom.parentNode?.appendChild(r);
				let i = e.use(gd.key), a = (e) => {
					yd(r, e, n);
				};
				return i.on(a), { destroy: () => {
					i.off(a), r.remove();
				} };
			}
		}));
		return hd(e, { displayName: "Prose<dropIndicatorDOM>" }), e;
	})(),
	/* @__PURE__ */ (() => {
		let e = P((e) => id({
			onShow: (t) => {
				e.set(gd.key, t);
			},
			onHide: () => {
				e.set(gd.key, null);
			},
			onDrag: () => !0
		}));
		return hd(e, { displayName: "Prose<dropIndicator>" }), e;
	})()
].flat();
// node_modules/.pnpm/prosemirror-virtual-cursor@0.4.2_prosemirror-model@1.26.0_prosemirror-state@1.4.4_prosemirror-view@1.45.0/node_modules/prosemirror-virtual-cursor/dist/index.js
function xd(e) {
	let t = e?.skipWarning ?? !1, n = typeof document > "u" ? null : document.createElement("div");
	return new D({
		key: Sd,
		view: (e) => {
			t !== !0 && function(e, t) {
				for (let [n, r] of Object.entries(e.marks)) r.spec.inclusive === !1 && !t.includes(n) && console.warn(`[prosemirror-virtual-cursor] Virtual cursor does not work well with marks that have inclusive set to false. Please consider removing the inclusive option from the "${n}" mark or adding it to the "skipWarning" option.`);
			}(e.state.schema, t || []);
			let r = e.dom.ownerDocument;
			n ||= document.createElement("div");
			let i = n, a = () => {
				Ed(e, i);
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
				if (t.altKey || t.ctrlKey || t.metaKey || t.shiftKey || t.isComposing || !["ArrowLeft", "ArrowRight"].includes(t.key) || !Td(n) || !n.empty) return !1;
				let r = n.$head, [i, a] = wd(r), o = e.state.storedMarks || r.marks();
				if (i && a && !Te.sameSet(i, a)) {
					if (t.key === "ArrowLeft" && !Te.sameSet(i, o)) return e.dispatch(e.state.tr.setStoredMarks(i)), !0;
					if (t.key === "ArrowRight" && !Te.sameSet(a, o)) return e.dispatch(e.state.tr.setStoredMarks(a)), !0;
				}
				return t.key === "ArrowLeft" && r.textOffset === 1 ? (e.dispatch(e.state.tr.setSelection(N.create(e.state.doc, r.pos - 1)).setStoredMarks(r.marks())), !0) : t.key === "ArrowRight" && r.textOffset + 1 === r.parent.maybeChild(r.index())?.nodeSize && (e.dispatch(e.state.tr.setSelection(N.create(e.state.doc, r.pos + 1)).setStoredMarks(r.marks())), !0);
			},
			decorations: (e) => {
				if (n && Td(e.selection) && e.selection.empty) return rn.create(e.doc, [ye.widget(0, n, { key: "prosemirror-virtual-cursor" })]);
			},
			attributes: { class: "virtual-cursor-enabled" }
		}
	});
}
var Sd = new M("prosemirror-virtual-cursor");
function Cd(e, t) {
	let n = window.getSelection();
	if (!n || !n.rangeCount) return null;
	let r = (n?.getRangeAt(0))?.cloneRange();
	if (!r) return null;
	r.collapse(t);
	let i = r.getClientRects(), a = i?.length ? i[i.length - 1] : null;
	return a?.height ? a : e.coordsAtPos(e.state.selection.head);
}
function wd(e) {
	let t = e.index(), n = e.parent.maybeChild(t), r = e.textOffset ? n : null;
	return !r && t > 0 && (r = e.parent.maybeChild(t - 1)), [r?.marks, n?.marks];
}
function Td(e) {
	return e && typeof e == "object" && "$cursor" in e;
}
function Ed(e, t) {
	if (!e || !e.dom || e.isDestroyed || !t) return;
	let { state: n, dom: r } = e, { selection: i } = n;
	if (!Td(i)) return;
	let a = Cd(e, i.$head === i.$from);
	if (!a) return t;
	let o = r.getBoundingClientRect(), s = "prosemirror-virtual-cursor", c = n.selection.$head, [l, u] = wd(c), d = n.storedMarks || c.marks();
	i.$cursor && l && u && d && !Te.sameSet(l, u) && (Te.sameSet(l, d) ? s += " prosemirror-virtual-cursor-left" : Te.sameSet(u, d) && (s += " prosemirror-virtual-cursor-right")), t.className = s, function(e, t) {
		e.classList.remove(t), e.offsetWidth, e.classList.add(t);
	}(t, "prosemirror-virtual-cursor-animation"), t.style.height = `${a.bottom - a.top}px`, t.style.left = `${a.left - o.left}px`, t.style.top = `${a.top - o.top}px`;
}
j([], "FeaturesCtx"), j(!0, "CrepeTabIndentCtx"), j({}, "CrepeCtx");
var ef = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e.Mdx = "mdx", e.Frontmatter = "frontmatter", e))(ef || {}), tf = (e, t) => {
	if (e.config(function(e) {
		return (t) => {
			t.use("FeaturesCtx").update((t) => t.includes(e) ? t : [...t, e]);
		};
	}(ef.Cursor)).config((e) => {
		e.update(_d.key, () => ({
			class: "crepe-drop-cursor",
			width: t?.width ?? 4,
			color: t?.color ?? !1
		}));
	}).use(bd), t?.virtual === !1) return;
	let n = xd({ skipWarning: ["inlineCode", "link"] }), r = P(() => n);
	(function(e, t) {
		return Object.assign(e, { meta: {
			package: "@milkdown/crepe",
			...t
		} }), e;
	})(r, {
		displayName: "Prose<virtualCursor>",
		group: "Cursor"
	}), e.use(r);
};
j([], "FeaturesCtx"), j(!0, "CrepeTabIndentCtx"), j({}, "CrepeCtx");
function nf(e) {
	return e.get("CrepeLocaleCtx");
}
function rf(e, t) {
	return e.use("CrepeLocaleCtx").on((n) => {
		if (nf(e) === n) try {
			t(n);
		} catch (e) {
			console.error(e);
		}
	});
}
var af = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n    fill=\"none\"\n  >\n    <path\n      d=\"M9.00012 16.1998L5.50012 12.6998C5.11012 12.3098 4.49012 12.3098 4.10012 12.6998C3.71012 13.0898 3.71012 13.7098 4.10012 14.0998L8.29012 18.2898C8.68012 18.6798 9.31012 18.6798 9.70012 18.2898L20.3001 7.69982C20.6901 7.30982 20.6901 6.68982 20.3001 6.29982C19.9101 5.90982 19.2901 5.90982 18.9001 6.29982L9.00012 16.1998Z\"\n      fill=\"#817567\"\n    />\n  </svg>\n", of = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    height=\"24px\"\n    viewBox=\"0 -960 960 960\"\n    width=\"24px\"\n    fill=\"none\"\n  >\n    <path\n      d=\"M360-240q-33 0-56.5-23.5T280-320v-480q0-33 23.5-56.5T360-880h360q33 0 56.5 23.5T800-800v480q0 33-23.5 56.5T720-240H360Zm0-80h360v-480H360v480ZM200-80q-33 0-56.5-23.5T120-160v-560h80v560h440v80H200Zm160-240v-480 480Z\"\n    />\n  </svg>\n", sf = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M14.06 9.02L14.98 9.94L5.92 19H5V18.08L14.06 9.02ZM17.66 3C17.41 3 17.15 3.1 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C18.17 3.09 17.92 3 17.66 3ZM14.06 6.19L3 17.25V21H6.75L17.81 9.94L14.06 6.19Z\"\n    />\n  </svg>\n", cf = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M7.30775 20.4997C6.81058 20.4997 6.385 20.3227 6.031 19.9687C5.677 19.6147 5.5 19.1892 5.5 18.692V5.99973H5.25C5.0375 5.99973 4.85942 5.92782 4.71575 5.78398C4.57192 5.64015 4.5 5.46198 4.5 5.24948C4.5 5.03682 4.57192 4.85873 4.71575 4.71523C4.85942 4.57157 5.0375 4.49973 5.25 4.49973H9C9 4.2549 9.08625 4.04624 9.25875 3.87374C9.43108 3.7014 9.63967 3.61523 9.8845 3.61523H14.1155C14.3603 3.61523 14.5689 3.7014 14.7413 3.87374C14.9138 4.04624 15 4.2549 15 4.49973H18.75C18.9625 4.49973 19.1406 4.57165 19.2843 4.71548C19.4281 4.85932 19.5 5.03748 19.5 5.24998C19.5 5.46265 19.4281 5.64073 19.2843 5.78423C19.1406 5.9279 18.9625 5.99973 18.75 5.99973H18.5V18.692C18.5 19.1892 18.323 19.6147 17.969 19.9687C17.615 20.3227 17.1894 20.4997 16.6923 20.4997H7.30775ZM17 5.99973H7V18.692C7 18.7818 7.02883 18.8556 7.0865 18.9132C7.14417 18.9709 7.21792 18.9997 7.30775 18.9997H16.6923C16.7821 18.9997 16.8558 18.9709 16.9135 18.9132C16.9712 18.8556 17 18.7818 17 18.692V5.99973ZM10.1543 16.9997C10.3668 16.9997 10.5448 16.9279 10.6885 16.7842C10.832 16.6404 10.9037 16.4622 10.9037 16.2497V8.74973C10.9037 8.53723 10.8318 8.35907 10.688 8.21523C10.5443 8.07157 10.3662 7.99973 10.1535 7.99973C9.941 7.99973 9.76292 8.07157 9.61925 8.21523C9.47575 8.35907 9.404 8.53723 9.404 8.74973V16.2497C9.404 16.4622 9.47583 16.6404 9.6195 16.7842C9.76333 16.9279 9.94158 16.9997 10.1543 16.9997ZM13.8465 16.9997C14.059 16.9997 14.2371 16.9279 14.3807 16.7842C14.5243 16.6404 14.596 16.4622 14.596 16.2497V8.74973C14.596 8.53723 14.5242 8.35907 14.3805 8.21523C14.2367 8.07157 14.0584 7.99973 13.8458 7.99973C13.6333 7.99973 13.4552 8.07157 13.3115 8.21523C13.168 8.35907 13.0962 8.53723 13.0962 8.74973V16.2497C13.0962 16.4622 13.1682 16.6404 13.312 16.7842C13.4557 16.9279 13.6338 16.9997 13.8465 16.9997Z\"\n    />\n  </svg>\n", lf = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e.Mdx = "mdx", e.Frontmatter = "frontmatter", e))(lf || {}), uf = (e, t) => {
	e.config(function(e) {
		return (t) => {
			t.use("FeaturesCtx").update((t) => t.includes(e) ? t : [...t, e]);
		};
	}(lf.LinkTooltip)).config(re).config((e) => {
		let n = (e) => ({
			inputPlaceholder: t?.inputPlaceholder ?? e["link.placeholder"],
			copyLabel: t?.copyLabel ?? e["link.copy"],
			editLabel: t?.editLabel ?? e["link.edit"],
			removeLabel: t?.removeLabel ?? e["link.remove"],
			confirmLabel: t?.confirmLabel ?? e["common.confirm"]
		});
		e.update(C.key, (r) => ({
			...r,
			linkIcon: t?.linkIcon ?? of,
			editButton: t?.editButton ?? sf,
			removeButton: t?.removeButton ?? cf,
			confirmButton: t?.confirmButton ?? af,
			onCopyLink: t?.onCopyLink ?? (() => {}),
			...n(nf(e))
		})), rf(e, (t) => {
			e.update(C.key, (e) => ({
				...e,
				...n(t)
			}));
		});
	}).use(w);
};
uf.requires = ["Link"], j([], "FeaturesCtx"), j(!0, "CrepeTabIndentCtx"), j({}, "CrepeCtx");
function df(e) {
	return e.get("CrepeLocaleCtx");
}
function ff(e, t) {
	return e.use("CrepeLocaleCtx").on((n) => {
		if (df(e) === n) try {
			t(n);
		} catch (e) {
			console.error(e);
		}
	});
}
function pf(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/crepe",
		...t
	} }), e;
}
var mf = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e.Mdx = "mdx", e.Frontmatter = "frontmatter", e))(mf || {}), hf = "frontmatter";
function gf(e, t) {
	let { selection: n } = e;
	if (!n.empty) return null;
	let r = n.$anchor, i = r.parent;
	if (i.content.size > 0 || i.type.name === hf || Ct((e) => e.type.name === "table")(r)) return null;
	let a = r.before();
	return ye.node(a, a + i.nodeSize, {
		class: "crepe-placeholder",
		"data-placeholder": t
	});
}
var _f = mn({
	text: "Please enter...",
	mode: "block"
}, "placeholderConfigCtx");
pf(_f, {
	displayName: "Ctx<placeholderConfig>",
	group: "Placeholder"
});
var vf = P((e) => new D({
	key: new M("CREPE_PLACEHOLDER"),
	props: { decorations: (t) => {
		var n;
		if (e.get("CrepeCtx").readonly) return null;
		let r = e.get(_f.key);
		if (r.mode === "doc" && !function(e) {
			let t = +(e.firstChild?.type.name === hf);
			return e.childCount - t <= 1 && !e.maybeChild(t)?.content.size;
		}(t.doc) || t.selection.$from.parent.type.name === "code_block" || (n = t.selection).$from.node(n.$from.depth - 1)?.type?.name === "list_item") return null;
		let i = gf(t, r.text ?? "Please enter...");
		return i ? rn.create(t.doc, [i]) : null;
	} }
}));
pf(vf, {
	displayName: "Prose<placeholder>",
	group: "Placeholder"
});
var yf = (e, t) => {
	e.config(function(e) {
		return (t) => {
			t.use("FeaturesCtx").update((t) => t.includes(e) ? t : [...t, e]);
		};
	}(mf.Placeholder)).config((e) => {
		let n = (e) => t?.text ?? e["placeholder.text"];
		e.update(_f.key, (r) => ({
			...r,
			...t,
			text: n(df(e))
		})), ff(e, (t) => {
			e.update(_f.key, (e) => ({
				...e,
				text: n(t)
			}));
		});
	}).use(vf).use(_f);
}, bf = Object.defineProperty, xf = Object.getOwnPropertySymbols, Sf = Object.prototype.hasOwnProperty, Cf = Object.prototype.propertyIsEnumerable, wf = (e, t, n) => t in e ? bf(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, Tf = (e, t) => {
	for (var n in t ||= {}) Sf.call(t, n) && wf(e, n, t[n]);
	if (xf) for (var n of xf(t)) Cf.call(t, n) && wf(e, n, t[n]);
	return e;
};
function Ef(e, t) {
	return Object.assign(e, { meta: Tf({ package: "@milkdown/components" }, t) }), e;
}
var ep = Object.defineProperty, tp = Object.getOwnPropertySymbols, np = Object.prototype.hasOwnProperty, rp = Object.prototype.propertyIsEnumerable, ip = (e, t, n) => t in e ? ep(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n;
function ap(e) {
	switch (e) {
		case "add_row": return "Add row";
		case "add_col": return "Add column";
		case "delete_row": return "Delete row";
		case "delete_col": return "Delete column";
		case "align_col_left": return "Align column left";
		case "align_col_center": return "Align column center";
		case "align_col_right": return "Align column right";
		case "col_drag_handle": return "Drag column";
		case "row_drag_handle": return "Drag row";
	}
}
var op = mn(((e, t) => {
	for (var n in t ||= {}) np.call(t, n) && ip(e, n, t[n]);
	if (tp) for (var n of tp(t)) rp.call(t, n) && ip(e, n, t[n]);
	return e;
})({}, {
	selectCellOnClick: !0,
	renderLabel: ap,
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
Ef(op, {
	displayName: "Config<table-block>",
	group: "TableBlock"
});
var sp = j(void 0, "tableBlockToolsCtx"), cp = (e) => (e.inject(sp, /* @__PURE__ */ new WeakMap()), () => () => {
	e.remove(sp);
});
Ef(cp, {
	displayName: "Ctx<tableBlockTools>",
	group: "TableBlock"
});
function lp(e) {
	return e.isInjected(sp) ? e.get(sp) : void 0;
}
function up(e, t, n) {
	var r;
	(r = lp(e)) == null || r.set(t, n);
}
function dp(e, t) {
	return (i, a, o) => {
		var s;
		if (!o?.editable) return !1;
		let { selection: c } = i, u = c instanceof xr ? c.$headCell : br(c.$head);
		if (!u) return !1;
		let d = u.node(-1), f = u.start(-1), { top: p, left: m } = yr.get(d).findCell(u.pos - f);
		if (!a) return !0;
		let h = t === "row" ? p : m, g = (t === "row" ? r : ae)(h, f)(i.tr).selection, _ = t === "row" ? n.key : l.key;
		e.get(A).call(_, {
			pos: f,
			index: h
		});
		let v = o.state;
		return o.editable && v.doc === i.doc && v.selection.eq(g) && ((s = function(e, t, n) {
			let r = t.nodeDOM(n);
			return r ? lp(e)?.get(r) : void 0;
		}(e, o, f - 1)) == null || s.open(t, [p, m])), !0;
	};
}
var fp = hn("tableBlockKeymap", {
	ColumnTools: {
		shortcuts: "Alt-F10",
		command: (e) => dp(e, "col")
	},
	RowTools: {
		shortcuts: "Alt-Shift-F10",
		command: (e) => dp(e, "row")
	}
});
Ef(fp.ctx, {
	displayName: "KeymapCtx<table-block>",
	group: "TableBlock"
}), Ef(fp.shortcuts, {
	displayName: "Keymap<table-block>",
	group: "TableBlock"
});
function pp({ icon: e, class: t, onClick: n }) {
	return /* @__PURE__ */ F("span", {
		class: ii("milkdown-icon", t),
		onPointerdown: n,
		onClick: (e) => {
			e.detail === 0 && n?.(e);
		},
		innerHTML: e ? Sr.sanitize(e.trim()) : void 0
	});
}
pp.props = {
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
function mp(e) {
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
function hp(e, t) {
	for (let n = 0; n < e.childCount; n++) if (e.child(n) === t) return n;
	return -1;
}
function gp(e, t) {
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
		let o = ["table_cell", "table_header"], s = ["table_row", "table_header_row"], c = o.includes(a.type.name) ? a : Ct((e) => o.includes(e.type.name))(i)?.node, l = Ct((e) => s.includes(e.type.name))(i)?.node, u = Ct((e) => e.type.name === "table")(i)?.node;
		if (!c || !l || !u) return;
		let d = hp(l, c);
		return [hp(u, l), d];
	} catch {}
}
function _p(e) {
	let t = e.parentElement ?? e, n = t.currentCSSZoom;
	if (n !== void 0) return n;
	if (!(t instanceof HTMLElement)) return 1;
	let { offsetWidth: r, offsetHeight: i } = t;
	if (r === 0 || i === 0) return 1;
	let a = t.getBoundingClientRect(), o = a.width / r, s = a.height / i;
	return !Number.isFinite(o) || o <= 0 || Math.abs(o - s) > .05 ? 1 : o;
}
function vp(e, [t, n]) {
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
function yp(e, t, n) {
	if (!n || !t) return;
	let { selection: r } = t.state;
	if (!(r instanceof xr)) return;
	let { $from: i } = r, a = vr(i);
	if (a && a.node === n) {
		if (r.isColSelection()) {
			let { $head: t } = r;
			bp({
				refs: e,
				index: [0, t.index(t.depth - 1)],
				before: (e) => {
					var t;
					(t = e.querySelector(".button-group")) == null || t.setAttribute("data-show", "true");
				}
			});
		} else if (r.isRowSelection()) {
			let { $head: t } = r, n = Ct((e) => e.type.name === "table_row" || e.type.name === "table_header_row")(t);
			if (!n) return;
			let i = hp(a.node, n.node);
			xp({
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
function bp({ refs: e, index: t, before: n, after: r }) {
	let { contentWrapperRef: i, colHandleRef: a, hoverIndex: o } = e, s = a.value;
	if (!s) return Promise.resolve();
	o.value = t;
	let c = vp(i, t);
	if (!c) return Promise.resolve();
	let { headerCol: l } = c;
	return s.dataset.show = "true", n && n(s), ri(l, s, { placement: "top" }).then(({ x: e, y: t }) => {
		Object.assign(s.style, {
			left: `${e}px`,
			top: `${t}px`
		}), r && r(s);
	}).catch(console.error);
}
function xp({ refs: e, index: t, before: n, after: r }) {
	let { contentWrapperRef: i, rowHandleRef: a, hoverIndex: o } = e, s = a.value;
	if (!s) return Promise.resolve();
	o.value = t;
	let c = vp(i, t);
	if (!c) return Promise.resolve();
	let { row: l } = c;
	return s.dataset.show = "true", n && n(s), ri(l, s, { placement: "left" }).then(({ x: e, y: t }) => {
		Object.assign(s.style, {
			left: `${e}px`,
			top: `${t}px`
		}), r && r(s);
	}).catch(console.error);
}
function Sp(e, t, n, r) {
	let { contentWrapperRef: i, xLineHandleRef: a, yLineHandleRef: o, lineHoverIndex: s } = e, c = i.value, l = t === "row" ? a.value : o.value, u = vp(i, n);
	if (!c || !l || !u) return Promise.resolve();
	let [d, f] = n, p = c.getBoundingClientRect();
	l.dataset.displayType = "tool";
	let m = l.getBoundingClientRect(), h = _p(l);
	return t === "col" ? (s.value[1] = r ? f : f + 1, ri(u.col, l, {
		placement: r ? "left" : "right",
		middleware: [ei(r ? -1 * m.width / h : 0)]
	}).then(({ x: e }) => {
		l.dataset.show = "true", Object.assign(l.style, {
			height: `${p.height / h}px`,
			left: `${e}px`
		});
	}).catch(console.error)) : (s.value[0] = r ? d : d + 1, ri(u.row, l, {
		placement: r ? "top" : "bottom",
		middleware: [ei(r ? -1 * m.height / h : 0)]
	}).then(({ y: e }) => {
		l.dataset.show = "true", Object.assign(l.style, {
			width: `${p.width / h}px`,
			top: `${e}px`
		});
	}).catch(console.error));
}
function Cp(e) {
	let t = e.dom.ownerDocument, n = t.activeElement;
	if (n == null || n === t.body) return !0;
	let r = e.root;
	return "host" in r && n === r.host && r.activeElement == null;
}
function wp(e) {
	for (; e.firstChild;) e.removeChild(e.firstChild);
}
function Tp(e, t, n, r, i) {
	let { width: a, height: o } = r.querySelector("tbody").getBoundingClientRect(), s = _p(t);
	if (e === "y") {
		let e = r.querySelectorAll("tr")[i];
		if (!e) return;
		n.appendChild(e.cloneNode(!0));
		let o = e.getBoundingClientRect().height / s;
		Object.assign(t.style, {
			width: `${a / s}px`,
			height: `${o}px`
		}), t.dataset.show = "true";
	} else if (e === "x") {
		let e = r.querySelectorAll("tr"), a;
		Array.from(e).forEach((e) => {
			let t = e.children[i];
			if (!t) return;
			a === void 0 && (a = t.getBoundingClientRect().width / s);
			let r = t.parentElement.cloneNode(!1), o = t.cloneNode(!0);
			r.appendChild(o), n.appendChild(r);
		}), Object.assign(t.style, {
			width: `${a}px`,
			height: `${o / s}px`
		}), t.dataset.show = "true";
	}
}
function Ep(e, t) {
	return (n) => {
		nm(e, n, t, (t) => {
			tm("y", n, t, e);
			let { preview: r, content: i, previewRoot: a } = t;
			wp(a);
			let { hoverIndex: o } = e, [s] = o.value;
			Tp("y", r, a, i, s);
		});
	};
}
function em(e, t) {
	return (n) => {
		nm(e, n, t, (t) => {
			tm("x", n, t, e);
			let { preview: r, content: i, previewRoot: a } = t, { hoverIndex: o } = e, [s, c] = o.value;
			wp(a), Tp("x", r, a, i, c);
		});
	};
}
function tm(e, t, n, r) {
	let { xHandle: i, yHandle: a, colHandle: o, rowHandle: s, preview: c } = n;
	i.dataset.displayType = e === "y" ? "indicator" : "none", a.dataset.displayType = e === "x" ? "indicator" : "none", e === "y" ? (o.dataset.show = "false", rm(s)) : (s.dataset.show = "false", rm(o));
	let { hoverIndex: l, dragInfo: u } = r, [d, f] = l.value;
	u.value = {
		startCoords: [t.clientX, t.clientY],
		startIndex: e === "y" ? d : f,
		endIndex: e === "y" ? d : f,
		type: e === "y" ? "row" : "col"
	}, c.dataset.direction = e === "y" ? "vertical" : "horizontal";
}
function nm(e, t, n, r) {
	if (!n?.get(k)?.editable) return;
	t.stopPropagation(), t.dataTransfer && (t.dataTransfer.effectAllowed = "move");
	let i = mp(e);
	i && requestAnimationFrame(() => {
		r(i);
	});
}
function rm(e) {
	var t;
	(t = e.querySelector(".button-group")) == null || t.setAttribute("data-show", "false");
}
function im(e, t, n) {
	let r = n === "x" ? "left" : "top", i = n === "x" ? "right" : "bottom", a = e.length - 1, o = e.findIndex((e, n) => {
		let o = e.getBoundingClientRect(), s = o[r], c = o[i];
		return s <= t && t <= c || n === a && t > c || n === 0 && t < s;
	}), s = e[o];
	return s ? [s, o] : void 0;
}
function am(e) {
	return mr((t) => {
		let n = mp(e);
		if (!n) return;
		let { preview: r, content: i, contentRoot: a, xHandle: o, yHandle: s } = n, { dragInfo: c, hoverIndex: l } = e;
		if (r.dataset.show === "false") return;
		let u = vp(e.contentWrapperRef, l.value);
		if (!u || !a.querySelector("tr")) return;
		let d = c.value;
		if (!d || !a.offsetParent) return;
		let f = a.offsetParent.offsetTop, p = a.offsetParent.offsetLeft, m = _p(r);
		if (d.type === "col") {
			let e = u.col.getBoundingClientRect().width / m, n = a.getBoundingClientRect(), o = n.left / m, c = n.width / m, l = p - o, h = t.clientX / m + l - e / 2, [g] = d.startCoords, _ = g < t.clientX ? "right" : "left";
			r.style.top = `${f}px`;
			let v = h < o + l - 20 ? o + l - 20 : h > o + c + l - e + 20 ? o + c + l - e + 20 : h;
			r.style.left = `${v}px`;
			let y = function(e, t) {
				let n = e.querySelector("tr");
				if (n) return im(Array.from(n.children), t, "x");
			}(a, t.clientX);
			if (y) {
				let [e, t] = y, n = _p(s), r = s.getBoundingClientRect().width / n, a = i.getBoundingClientRect();
				d.endIndex = t, ri(e, s, {
					placement: _ === "left" ? "left" : "right",
					middleware: [ei(_ === "left" ? -1 * r : 0)]
				}).then(({ x: e }) => {
					s.dataset.show = "true", Object.assign(s.style, {
						height: `${a.height / n}px`,
						left: `${e}px`,
						top: `${f}px`
					});
				}).catch(console.error);
			}
		} else if (d.type === "row") {
			let e = u.row.getBoundingClientRect().height / m, n = a.getBoundingClientRect(), s = n.top / m, c = n.height / m, l = f - s, h = t.clientY / m + l - e / 2, [g, _] = d.startCoords, v = _ < t.clientY ? "down" : "up", y = h < s + l - 20 ? s + l - 20 : h > s + c + l - e + 20 ? s + c + l - e + 20 : h;
			r.style.top = `${y}px`, r.style.left = `${p}px`;
			let b = function(e, t) {
				return im(Array.from(e.querySelectorAll("tr")), t, "y");
			}(a, t.clientY);
			if (b) {
				let [e, t] = b, n = _p(o), r = o.getBoundingClientRect().height / n, a = i.getBoundingClientRect();
				d.endIndex = t, ri(e, o, {
					placement: v === "up" ? "top" : "bottom",
					middleware: [ei(v === "up" ? -1 * r : 0)]
				}).then(({ y: e }) => {
					o.dataset.show = "true", Object.assign(o.style, {
						width: `${a.width / n}px`,
						top: `${e}px`
					});
				}).catch(console.error);
			}
		}
	}, 20);
}
function om(e, t, r) {
	let { dragPreviewRef: i, yLineHandleRef: a, xLineHandleRef: o, dragInfo: s } = e, u = Ep(e, t), d = em(e, t), f = () => {
		let e = i.value;
		if (!e || e.dataset.show === "false") return;
		let t = e?.querySelector("tbody");
		for (; t?.firstChild;) t?.removeChild(t.firstChild);
		e && (e.dataset.show = "false");
	}, p = () => {
		let u = i.value;
		if (!u) return;
		let d = a.value;
		if (!d) return;
		let f = o.value;
		if (!f) return;
		let p = s.value;
		if (!p || !t || u.dataset.show === "false" || !e.colHandleRef.value || !e.rowHandleRef.value || (d.dataset.show = "false", f.dataset.show = "false", p.startIndex === p.endIndex)) return;
		let m = t.get(A), h = {
			from: p.startIndex,
			to: p.endIndex,
			pos: (r?.() ?? 0) + 1
		};
		p.type === "col" ? (m.call(l.key, {
			pos: h.pos,
			index: p.startIndex
		}), m.call(oe.key, h), bp({
			refs: e,
			index: [0, p.endIndex]
		})) : (m.call(n.key, {
			pos: h.pos,
			index: p.startIndex
		}), m.call(c.key, h), xp({
			refs: e,
			index: [p.endIndex, 0]
		})), requestAnimationFrame(() => {
			t.get(k).focus();
		});
	}, m = am(e);
	return ni(() => {
		window.addEventListener("dragover", m), window.addEventListener("dragend", f), window.addEventListener("drop", p);
	}), Er(() => {
		window.removeEventListener("dragover", m), window.removeEventListener("dragend", f), window.removeEventListener("drop", p);
	}), {
		dragRow: u,
		dragCol: d
	};
}
function sm(e, t, i) {
	let { xLineHandleRef: a, colHandleRef: s, rowHandleRef: c, hoverIndex: u, lineHoverIndex: f } = e, h = (e) => {
		let t = i?.();
		if (t == null) return null;
		let n = e.doc.nodeAt(t);
		return !n || n.type.name !== "table" ? null : {
			start: t + 1,
			map: yr.get(n)
		};
	}, g = (e, i) => {
		if (!t) return !1;
		let a = t.get(k);
		if (!a.editable) return !1;
		let { state: o } = a, s = h(o);
		if (!s) return !1;
		let c = e === "row" ? s.map.height : s.map.width;
		if (i < 0 || i > c) return !1;
		let u = i === c, f = u ? i - 1 : i, m = e === "row" ? r : ae, g = e === "row" ? n.key : l.key, _ = m(f, s.start)(o.tr).selection;
		if (!(_ instanceof xr)) return !1;
		let v = t.get(A);
		v.call(g, {
			pos: s.start,
			index: f
		});
		let y = a.state;
		if (!a.editable || y.doc !== o.doc || !y.selection.eq(_)) return !1;
		let b = e === "row" ? u ? p.key : x.key : u ? d.key : ee.key;
		if (!v.call(b)) return !1;
		let S = h(a.state);
		return S && v.call(g, {
			pos: S.start,
			index: i
		}), !0;
	}, _ = () => {
		if (!t) return;
		let [e, n] = u.value, r = t.get(A), a = (i?.() ?? 0) + 1;
		r.call(l.key, {
			pos: a,
			index: n
		});
		let o = s.value?.querySelector(".button-group");
		o && (o.dataset.show = o.dataset.show === "true" ? "false" : "true");
	}, v = () => {
		if (!t) return;
		let [e, r] = u.value, a = t.get(A), o = (i?.() ?? 0) + 1;
		a.call(n.key, {
			pos: o,
			index: e
		});
		let s = c.value?.querySelector(".button-group");
		s && e > 0 && (s.dataset.show = s.dataset.show === "true" ? "false" : "true");
	}, y = () => {
		if (!t) return !1;
		let n = i?.();
		if (n == null) return !1;
		let { state: r } = t.get(k), { selection: a } = r, o = e.keyboardSelection?.value;
		if (o && !a.eq(o)) return !1;
		let s = r.doc.nodeAt(n);
		return s ? a.from > n && a.to < n + s.nodeSize : !1;
	}, b = () => {
		let e = t?.get(k);
		if (!e) return;
		let n = e.root.activeElement;
		return {
			element: n,
			outside: !(n != null && e.dom.contains(n)) && !Cp(e)
		};
	}, S = (e) => {
		let n = t?.get(k);
		if (!n) return;
		let r = n.root, i = r.activeElement, a = i != null && n.dom.contains(i), o = e === void 0 ? !a : i != null && i !== e.element;
		e?.outside || (!o || Cp(n)) && requestAnimationFrame(() => {
			if (n.isDestroyed) return;
			let e = r.activeElement;
			(Cp(n) || e != null && e === i) && n.focus();
		});
	}, C = (e, n) => {
		let r = t?.get(k);
		r && (e || Cp(r)) && S(n);
	};
	return {
		onAddRow: (e) => {
			let t = a.value;
			if (!t) return;
			let n = b(), [r] = f.value, i = g("row", r);
			i && (t.dataset.show = "false"), e?.detail === 0 && C(i, n);
		},
		onAddCol: (e) => {
			let t = b(), [n, r] = f.value, i = g("col", r);
			e?.detail === 0 && C(i, t);
		},
		selectCol: _,
		selectRow: v,
		deleteSelected: (e) => {
			t && t.get(k).editable && (e.preventDefault(), e.stopPropagation(), y() && (t.get(A).call(m.key), S()));
		},
		onAlign: (e) => (n) => {
			t && t.get(k).editable && (n.preventDefault(), n.stopPropagation(), y() && (t.get(A).call(o.key, e), S()));
		}
	};
}
function cm(e, t) {
	return mr((n) => {
		if (!t?.editable || e.keyboardTools.value) return;
		let { contentWrapperRef: r, yLineHandleRef: i, xLineHandleRef: a, colHandleRef: o, rowHandleRef: s, hoverIndex: c, lineHoverIndex: l } = e, u = i.value;
		if (!u) return;
		let d = a.value;
		if (!d || !r.value) return;
		let f = s.value;
		if (!f) return;
		let p = o.value;
		if (!p) return;
		let m = gp(n, t);
		if (!m) return;
		let h = vp(r, m);
		if (!h) return;
		let [g] = m, _ = h.col.getBoundingClientRect(), v = Math.abs(n.clientX - _.left) < 8, y = Math.abs(_.right - n.clientX) < 8, b = Math.abs(n.clientY - _.top) < 8, x = Math.abs(_.bottom - n.clientY) < 8, S = g !== 0 && (b || x), C = v || y || S, ee = f.querySelector(".button-group"), te = p.querySelector(".button-group");
		ee && (ee.dataset.show = "false"), te && (te.dataset.show = "false"), C ? (f.dataset.show = "false", p.dataset.show = "false", d.dataset.displayType = "tool", u.dataset.displayType = "tool", v || y ? Sp(e, "col", m, v) : u.dataset.show = "false", S ? Sp(e, "row", m, b) : d.dataset.show = "false") : (l.value = [-1, -1], u.dataset.show = "false", d.dataset.show = "false", f.dataset.show = "true", p.dataset.show = "true", xp({
			refs: e,
			index: m
		}), bp({
			refs: e,
			index: m
		}), c.value = m);
	}, 20);
}
function lm(e) {
	let t, n = () => {
		t !== void 0 && (clearTimeout(t), t = void 0);
	};
	return {
		pointerLeave: () => {
			let { rowHandleRef: r, colHandleRef: i, yLineHandleRef: a, xLineHandleRef: o } = e;
			n(), t = setTimeout(() => {
				if (t = void 0, e.keyboardTools.value) return;
				let n = r.value;
				if (!n) return;
				let s = i.value;
				if (!s) return;
				let c = a.value;
				if (!c) return;
				let l = o.value;
				l && (n.dataset.show = "false", s.dataset.show = "false", c.dataset.show = "false", l.dataset.show = "false");
			}, 200);
		},
		pointerEnter: n
	};
}
var um = Object.defineProperty, dm = Object.defineProperties, fm = Object.getOwnPropertyDescriptors, pm = Object.getOwnPropertySymbols, mm = Object.prototype.hasOwnProperty, hm = Object.prototype.propertyIsEnumerable, gm = (e, t, n) => t in e ? um(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, _m = (e, t) => {
	for (var n in t ||= {}) mm.call(t, n) && gm(e, n, t[n]);
	if (pm) for (var n of pm(t)) hm.call(t, n) && gm(e, n, t[n]);
	return e;
}, vm = (e, t) => dm(e, fm(t)), ym = si({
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
		onTools: {
			type: Function,
			required: !0
		},
		node: {
			type: Object,
			required: !0
		}
	},
	setup({ view: e, node: t, ctx: n, getPos: r, config: i, onMount: a, onTools: o }) {
		let s = I(), c = I(), l = (e) => {
			e != null && (e instanceof HTMLElement ? (c.value = e, a(e)) : c.value = void 0);
		}, u = I(), d = I(), f = I(), p = I(), m = I(), h = I(), g = I([0, 0]), _ = I([-1, -1]), v = I(), y = I(!1), b = ci(), x = {
			dragPreviewRef: h,
			tableWrapperRef: m,
			contentWrapperRef: c,
			yLineHandleRef: p,
			xLineHandleRef: f,
			colHandleRef: u,
			rowHandleRef: d,
			hoverIndex: g,
			lineHoverIndex: _,
			dragInfo: v,
			keyboardTools: y,
			keyboardSelection: b
		}, { pointerLeave: S, pointerMove: C, pointerEnter: ee } = function(e, t) {
			let n = cm(e, t), { pointerLeave: r, pointerEnter: i } = lm(e);
			return {
				pointerMove: n,
				pointerLeave: r,
				pointerEnter: i
			};
		}(x, e), { dragRow: te, dragCol: w } = om(x, n, r), { onAddRow: ne, onAddCol: re, selectCol: ie, selectRow: ae, deleteSelected: oe, onAlign: se } = sm(x, n, r), ce = !0;
		ni(() => {
			requestAnimationFrame(() => {
				ce && e.editable && yp(x, e, t.value);
			});
		});
		let T = (e) => {
			let t = (i.renderLabel ?? ap)(e);
			return {
				title: t,
				"aria-label": t
			};
		}, le = (e, t) => vm(_m({}, T(e)), {
			onPointerdown: t,
			onClick: (e) => {
				e.detail === 0 && t(e);
			}
		}), E = () => Array.from(s.value?.querySelectorAll(".handle button") ?? []).filter((e) => {
			if (e.closest(".handle")?.dataset.show !== "true") return !1;
			let t = e.closest(".button-group");
			return !t || t.dataset.show === "true";
		}), ue = () => {
			for (let e of [f.value, p.value]) e && (e.dataset.show = "false");
		}, de = 0, fe = "col", pe = () => {
			if (y.value) {
				y.value = !1, b.value = void 0, de++, ue();
				for (let e of [u.value, d.value]) {
					if (!e) continue;
					e.dataset.show = "false";
					let t = e.querySelector(".button-group");
					t && (t.dataset.show = "false");
				}
			}
		};
		o({ open: (t, n) => {
			let r = ++de;
			ce = !1, fe = t, b.value = void 0;
			let [i, a] = n, o = (e) => e?.querySelector(".button-group"), s = o(u.value), c = o(d.value), l = t === "row" && i > 0;
			s && (s.dataset.show = String(t === "col")), c && (c.dataset.show = String(l));
			let m = t === "col" ? d.value : u.value;
			m && (m.dataset.show = "false"), ue(), y.value = !0;
			let h = t === "col" ? bp({
				refs: x,
				index: [0, a]
			}) : xp({
				refs: x,
				index: [i, 0]
			}), { doc: g, selection: _ } = e.state;
			Promise.all([h, Sp(x, t, n, !1)]).then(() => {
				if (r !== de) {
					let e = t === "col" ? p : f;
					!(y.value && fe === t) && e.value && (e.value.dataset.show = "false");
					return;
				}
				let n = e.state;
				if (!(!e.isDestroyed && e.editable && e.hasFocus() && n.doc === g && n.selection.eq(_))) {
					pe();
					return;
				}
				let i = E()[0];
				i?.focus();
				let a = e.root;
				!i || a.activeElement !== i ? pe() : b.value = _;
			});
		} }), Tr(t, () => {
			if (!y.value) return;
			let t = e.root, n = !!s.value?.contains(t.activeElement);
			pe(), n && e.focus();
		}, { flush: "sync" }), ai(() => {
			let t = e.root.activeElement;
			y.value && s.value?.contains(t) && requestAnimationFrame(() => {
				!e.isDestroyed && Cp(e) && e.focus();
			});
		});
		let me = (t) => {
			var n;
			let r = t.target;
			if (!(r instanceof HTMLElement) || !r.closest(".handle button")) return;
			if (t.key === "Escape") {
				t.preventDefault(), t.stopPropagation(), pe(), e.focus();
				return;
			}
			if (t.key !== "Tab" || !y.value) return;
			let i = E(), a = i.indexOf(r);
			a < 0 || (t.preventDefault(), (n = i[(a + (t.shiftKey ? -1 : 1) + i.length) % i.length]) == null || n.focus());
		}, he = (e) => {
			let t = e.relatedTarget;
			t instanceof Element && s.value?.contains(t) && t.closest(".handle") || pe();
		};
		return () => /* @__PURE__ */ F("div", {
			ref: s,
			onKeydown: me,
			onFocusout: he,
			onDragstart: (e) => e.preventDefault(),
			onDragover: (e) => e.preventDefault(),
			onDragleave: (e) => e.preventDefault(),
			onPointermove: C,
			onPointerleave: S,
			onPointerenter: ee
		}, /* @__PURE__ */ F("div", {
			"data-show": "false",
			contenteditable: "false",
			draggable: "true",
			"data-role": "col-drag-handle",
			class: "handle cell-handle",
			onDragstart: w,
			onClick: ie,
			onPointerdown: (e) => e.stopPropagation(),
			onPointermove: (e) => e.stopPropagation(),
			ref: u
		}, /* @__PURE__ */ F(pp, { icon: i.renderButton("col_drag_handle") }), /* @__PURE__ */ F("div", {
			"data-show": "false",
			class: "button-group",
			onPointermove: (e) => e.stopPropagation()
		}, /* @__PURE__ */ F("button", _m({ type: "button" }, le("align_col_left", se("left"))), /* @__PURE__ */ F(pp, { icon: i.renderButton("align_col_left") })), /* @__PURE__ */ F("button", _m({ type: "button" }, le("align_col_center", se("center"))), /* @__PURE__ */ F(pp, { icon: i.renderButton("align_col_center") })), /* @__PURE__ */ F("button", _m({ type: "button" }, le("align_col_right", se("right"))), /* @__PURE__ */ F(pp, { icon: i.renderButton("align_col_right") })), /* @__PURE__ */ F("button", _m({ type: "button" }, le("delete_col", oe)), /* @__PURE__ */ F(pp, { icon: i.renderButton("delete_col") })))), /* @__PURE__ */ F("div", {
			"data-show": "false",
			contenteditable: "false",
			draggable: "true",
			"data-role": "row-drag-handle",
			class: "handle cell-handle",
			onDragstart: te,
			onClick: ae,
			onPointerdown: (e) => e.stopPropagation(),
			onPointermove: (e) => e.stopPropagation(),
			ref: d
		}, /* @__PURE__ */ F(pp, { icon: i.renderButton("row_drag_handle") }), /* @__PURE__ */ F("div", {
			"data-show": "false",
			class: "button-group",
			onPointermove: (e) => e.stopPropagation()
		}, /* @__PURE__ */ F("button", _m({ type: "button" }, le("delete_row", oe)), /* @__PURE__ */ F(pp, { icon: i.renderButton("delete_row") })))), /* @__PURE__ */ F("div", {
			class: "table-wrapper",
			ref: m
		}, /* @__PURE__ */ F("div", {
			"data-show": "false",
			class: "drag-preview",
			"data-direction": "vertical",
			ref: h
		}, /* @__PURE__ */ F("table", null, /* @__PURE__ */ F("tbody", null))), /* @__PURE__ */ F("div", {
			"data-show": "false",
			contenteditable: "false",
			"data-display-type": "tool",
			"data-role": "x-line-drag-handle",
			class: "handle line-handle",
			onPointermove: (e) => e.stopPropagation(),
			ref: f
		}, /* @__PURE__ */ F("button", _m({
			type: "button",
			onClick: ne,
			class: "add-button"
		}, T("add_row")), /* @__PURE__ */ F(pp, { icon: i.renderButton("add_row") }))), /* @__PURE__ */ F("div", {
			"data-show": "false",
			contenteditable: "false",
			"data-display-type": "tool",
			"data-role": "y-line-drag-handle",
			class: "handle line-handle",
			onPointermove: (e) => e.stopPropagation(),
			ref: p
		}, /* @__PURE__ */ F("button", _m({
			type: "button",
			onClick: re,
			class: "add-button"
		}, T("add_col")), /* @__PURE__ */ F(pp, { icon: i.renderButton("add_col") }))), /* @__PURE__ */ F("table", {
			ref: l,
			class: "children"
		})));
	}
}), bm = (e) => {
	throw TypeError(e);
}, xm = (e, t, n) => t.has(e) || bm("Cannot " + n), Sm = (e, t, n) => t.has(e) ? bm("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), Cm = (e, t, n) => (xm(e, t, "access private method"), n), wm, Tm, Em = class {
	constructor(e, t, n, r) {
		this.ctx = e, this.node = t, this.view = n, this.getPos = r, Sm(this, wm);
		let i = document.createElement("div");
		i.className = "milkdown-table-block";
		let a = document.createElement("tbody");
		this.contentDOM = a, a.setAttribute("data-content-dom", "true"), a.classList.add("content-dom"), this.nodeRef = ci(t);
		let o = oi(ym, {
			view: n,
			ctx: e,
			getPos: r,
			config: e.get(op.key),
			onMount: (e) => {
				e.appendChild(a);
			},
			onTools: (t) => {
				up(e, i, t);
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
		let t = e.target;
		if (!(t instanceof Element)) return !1;
		if (e.type.startsWith("key")) return !!t.closest("button") && !this.contentDOM.contains(t);
		if (e.type !== "mousedown" && e.type !== "pointerdown") return !1;
		if (t.closest("button") || !this.contentDOM.contains(t)) return !0;
		let { selectCellOnClick: n = !0 } = this.ctx.get(op.key);
		return n && t.closest("th, td") ? Cm(this, wm, Tm).call(this, e) : !1;
	}
	ignoreMutation(e) {
		return !this.dom || !this.contentDOM ? !0 : e.type === "selection" ? !1 : this.contentDOM === e.target && e.type === "attributes" || !this.contentDOM.contains(e.target);
	}
	destroy() {
		this.app.unmount(), this.dom.remove(), this.contentDOM.remove();
	}
};
wm = /* @__PURE__ */ new WeakSet(), Tm = function(e) {
	let t = this.view;
	if (!t.editable) return !1;
	let { state: n } = t, r = t.posAtCoords({
		left: e.clientX,
		top: e.clientY
	});
	if (!r) return !1;
	let i = n.doc.resolve(r.inside), a = Ct((e) => e.type.name === "table_cell" || e.type.name === "table_header")(i);
	if (!a || n.selection instanceof N && Ct((e) => e.type.name === "table_cell" || e.type.name === "table_header")(n.selection.$from)?.node === a.node) return !1;
	let { from: o, to: s } = a, c = pt.create(n.doc, o + 1);
	if (n.selection.eq(c)) return !1;
	let l = () => {
		let e = t.state;
		if (e.doc !== n.doc) return;
		let { selection: r } = e, i = r instanceof N && r.from > o && r.to < s;
		(r.eq(n.selection) || i) && t.dispatch(e.tr.setSelection(c).scrollIntoView());
	};
	return n.selection instanceof xr ? setTimeout(l, 20) : requestAnimationFrame(l), !0;
};
var eh = pn(y.node, (e) => (t, n, r) => new Em(e, t, n, r));
Ef(eh, {
	displayName: "NodeView<table-block>",
	group: "TableBlock"
});
var th = [
	op,
	cp,
	eh,
	fp
].flat();
j([], "FeaturesCtx"), j(!0, "CrepeTabIndentCtx"), j({}, "CrepeCtx");
var nh = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M4.25 20.5C4.0375 20.5 3.85942 20.4281 3.71575 20.2843C3.57192 20.1404 3.5 19.9622 3.5 19.7498C3.5 19.5371 3.57192 19.359 3.71575 19.2155C3.85942 19.0718 4.0375 19 4.25 19H19.75C19.9625 19 20.1406 19.0719 20.2843 19.2158C20.4281 19.3596 20.5 19.5378 20.5 19.7502C20.5 19.9629 20.4281 20.141 20.2843 20.2845C20.1406 20.4282 19.9625 20.5 19.75 20.5H4.25ZM8.25 16.625C8.0375 16.625 7.85942 16.5531 7.71575 16.4093C7.57192 16.2654 7.5 16.0872 7.5 15.8748C7.5 15.6621 7.57192 15.484 7.71575 15.3405C7.85942 15.1968 8.0375 15.125 8.25 15.125H15.75C15.9625 15.125 16.1406 15.1969 16.2843 15.3408C16.4281 15.4846 16.5 15.6628 16.5 15.8753C16.5 16.0879 16.4281 16.266 16.2843 16.4095C16.1406 16.5532 15.9625 16.625 15.75 16.625H8.25ZM4.25 12.75C4.0375 12.75 3.85942 12.6781 3.71575 12.5343C3.57192 12.3904 3.5 12.2122 3.5 11.9998C3.5 11.7871 3.57192 11.609 3.71575 11.4655C3.85942 11.3218 4.0375 11.25 4.25 11.25H19.75C19.9625 11.25 20.1406 11.3219 20.2843 11.4658C20.4281 11.6096 20.5 11.7878 20.5 12.0003C20.5 12.2129 20.4281 12.391 20.2843 12.5345C20.1406 12.6782 19.9625 12.75 19.75 12.75H4.25ZM8.25 8.875C8.0375 8.875 7.85942 8.80308 7.71575 8.65925C7.57192 8.51542 7.5 8.33725 7.5 8.12475C7.5 7.91208 7.57192 7.734 7.71575 7.5905C7.85942 7.44683 8.0375 7.375 8.25 7.375H15.75C15.9625 7.375 16.1406 7.44692 16.2843 7.59075C16.4281 7.73458 16.5 7.91275 16.5 8.12525C16.5 8.33792 16.4281 8.516 16.2843 8.6595C16.1406 8.80317 15.9625 8.875 15.75 8.875H8.25ZM4.25 5C4.0375 5 3.85942 4.92808 3.71575 4.78425C3.57192 4.64042 3.5 4.46225 3.5 4.24975C3.5 4.03708 3.57192 3.859 3.71575 3.7155C3.85942 3.57183 4.0375 3.5 4.25 3.5H19.75C19.9625 3.5 20.1406 3.57192 20.2843 3.71575C20.4281 3.85958 20.5 4.03775 20.5 4.25025C20.5 4.46292 20.4281 4.641 20.2843 4.7845C20.1406 4.92817 19.9625 5 19.75 5H4.25Z\"\n    />\n  </svg>\n", rh = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M4.25 20.5C4.0375 20.5 3.85942 20.4281 3.71575 20.2843C3.57192 20.1404 3.5 19.9622 3.5 19.7498C3.5 19.5371 3.57192 19.359 3.71575 19.2155C3.85942 19.0718 4.0375 19 4.25 19H19.75C19.9625 19 20.1406 19.0719 20.2843 19.2158C20.4281 19.3596 20.5 19.5378 20.5 19.7502C20.5 19.9629 20.4281 20.141 20.2843 20.2845C20.1406 20.4282 19.9625 20.5 19.75 20.5H4.25ZM4.25 16.625C4.0375 16.625 3.85942 16.5531 3.71575 16.4093C3.57192 16.2654 3.5 16.0872 3.5 15.8748C3.5 15.6621 3.57192 15.484 3.71575 15.3405C3.85942 15.1968 4.0375 15.125 4.25 15.125H13.75C13.9625 15.125 14.1406 15.1969 14.2843 15.3408C14.4281 15.4846 14.5 15.6628 14.5 15.8753C14.5 16.0879 14.4281 16.266 14.2843 16.4095C14.1406 16.5532 13.9625 16.625 13.75 16.625H4.25ZM4.25 12.75C4.0375 12.75 3.85942 12.6781 3.71575 12.5343C3.57192 12.3904 3.5 12.2122 3.5 11.9998C3.5 11.7871 3.57192 11.609 3.71575 11.4655C3.85942 11.3218 4.0375 11.25 4.25 11.25H19.75C19.9625 11.25 20.1406 11.3219 20.2843 11.4658C20.4281 11.6096 20.5 11.7878 20.5 12.0003C20.5 12.2129 20.4281 12.391 20.2843 12.5345C20.1406 12.6782 19.9625 12.75 19.75 12.75H4.25ZM4.25 8.875C4.0375 8.875 3.85942 8.80308 3.71575 8.65925C3.57192 8.51542 3.5 8.33725 3.5 8.12475C3.5 7.91208 3.57192 7.734 3.71575 7.5905C3.85942 7.44683 4.0375 7.375 4.25 7.375H13.75C13.9625 7.375 14.1406 7.44692 14.2843 7.59075C14.4281 7.73458 14.5 7.91275 14.5 8.12525C14.5 8.33792 14.4281 8.516 14.2843 8.6595C14.1406 8.80317 13.9625 8.875 13.75 8.875H4.25ZM4.25 5C4.0375 5 3.85942 4.92808 3.71575 4.78425C3.57192 4.64042 3.5 4.46225 3.5 4.24975C3.5 4.03708 3.57192 3.859 3.71575 3.7155C3.85942 3.57183 4.0375 3.5 4.25 3.5H19.75C19.9625 3.5 20.1406 3.57192 20.2843 3.71575C20.4281 3.85958 20.5 4.03775 20.5 4.25025C20.5 4.46292 20.4281 4.641 20.2843 4.7845C20.1406 4.92817 19.9625 5 19.75 5H4.25Z\"\n    />\n  </svg>\n", ih = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M4.25 5C4.0375 5 3.85942 4.92808 3.71575 4.78425C3.57192 4.64042 3.5 4.46225 3.5 4.24975C3.5 4.03708 3.57192 3.859 3.71575 3.7155C3.85942 3.57183 4.0375 3.5 4.25 3.5H19.75C19.9625 3.5 20.1406 3.57192 20.2843 3.71575C20.4281 3.85958 20.5 4.03775 20.5 4.25025C20.5 4.46292 20.4281 4.641 20.2843 4.7845C20.1406 4.92817 19.9625 5 19.75 5H4.25ZM10.25 8.875C10.0375 8.875 9.85942 8.80308 9.71575 8.65925C9.57192 8.51542 9.5 8.33725 9.5 8.12475C9.5 7.91208 9.57192 7.734 9.71575 7.5905C9.85942 7.44683 10.0375 7.375 10.25 7.375H19.75C19.9625 7.375 20.1406 7.44692 20.2843 7.59075C20.4281 7.73458 20.5 7.91275 20.5 8.12525C20.5 8.33792 20.4281 8.516 20.2843 8.6595C20.1406 8.80317 19.9625 8.875 19.75 8.875H10.25ZM4.25 12.75C4.0375 12.75 3.85942 12.6781 3.71575 12.5343C3.57192 12.3904 3.5 12.2122 3.5 11.9998C3.5 11.7871 3.57192 11.609 3.71575 11.4655C3.85942 11.3218 4.0375 11.25 4.25 11.25H19.75C19.9625 11.25 20.1406 11.3219 20.2843 11.4658C20.4281 11.6096 20.5 11.7878 20.5 12.0003C20.5 12.2129 20.4281 12.391 20.2843 12.5345C20.1406 12.6782 19.9625 12.75 19.75 12.75H4.25ZM10.25 16.625C10.0375 16.625 9.85942 16.5531 9.71575 16.4093C9.57192 16.2654 9.5 16.0872 9.5 15.8748C9.5 15.6621 9.57192 15.484 9.71575 15.3405C9.85942 15.1968 10.0375 15.125 10.25 15.125H19.75C19.9625 15.125 20.1406 15.1969 20.2843 15.3408C20.4281 15.4846 20.5 15.6628 20.5 15.8753C20.5 16.0879 20.4281 16.266 20.2843 16.4095C20.1406 16.5532 19.9625 16.625 19.75 16.625H10.25ZM4.25 20.5C4.0375 20.5 3.85942 20.4281 3.71575 20.2843C3.57192 20.1404 3.5 19.9622 3.5 19.7498C3.5 19.5371 3.57192 19.359 3.71575 19.2155C3.85942 19.0718 4.0375 19 4.25 19H19.75C19.9625 19 20.1406 19.0719 20.2843 19.2158C20.4281 19.3596 20.5 19.5378 20.5 19.7502C20.5 19.9629 20.4281 20.141 20.2843 20.2845C20.1406 20.4282 19.9625 20.5 19.75 20.5H4.25Z\"\n    />\n  </svg>\n", ah = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"16\"\n    height=\"16\"\n    viewBox=\"0 0 16 16\"\n  >\n    <path\n      d=\"M3.5 9.83366C3.35833 9.83366 3.23961 9.78571 3.14383 9.68983C3.04794 9.59394 3 9.47516 3 9.33349C3 9.19171 3.04794 9.07299 3.14383 8.97733C3.23961 8.88155 3.35833 8.83366 3.5 8.83366H12.5C12.6417 8.83366 12.7604 8.8816 12.8562 8.97749C12.9521 9.07338 13 9.19216 13 9.33383C13 9.4756 12.9521 9.59433 12.8562 9.68999C12.7604 9.78577 12.6417 9.83366 12.5 9.83366H3.5ZM3.5 7.16699C3.35833 7.16699 3.23961 7.11905 3.14383 7.02316C3.04794 6.92727 3 6.80849 3 6.66683C3 6.52505 3.04794 6.40633 3.14383 6.31066C3.23961 6.21488 3.35833 6.16699 3.5 6.16699H12.5C12.6417 6.16699 12.7604 6.21494 12.8562 6.31083C12.9521 6.40671 13 6.52549 13 6.66716C13 6.80894 12.9521 6.92766 12.8562 7.02333C12.7604 7.1191 12.6417 7.16699 12.5 7.16699H3.5Z\"\n    />\n  </svg>\n", oh = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M18 13H13V18C13 18.55 12.55 19 12 19C11.45 19 11 18.55 11 18V13H6C5.45 13 5 12.55 5 12C5 11.45 5.45 11 6 11H11V6C11 5.45 11.45 5 12 5C12.55 5 13 5.45 13 6V11H18C18.55 11 19 11.45 19 12C19 12.55 18.55 13 18 13Z\"\n    />\n  </svg>\n", sh = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M7.30775 20.4997C6.81058 20.4997 6.385 20.3227 6.031 19.9687C5.677 19.6147 5.5 19.1892 5.5 18.692V5.99973H5.25C5.0375 5.99973 4.85942 5.92782 4.71575 5.78398C4.57192 5.64015 4.5 5.46198 4.5 5.24948C4.5 5.03682 4.57192 4.85873 4.71575 4.71523C4.85942 4.57157 5.0375 4.49973 5.25 4.49973H9C9 4.2549 9.08625 4.04624 9.25875 3.87374C9.43108 3.7014 9.63967 3.61523 9.8845 3.61523H14.1155C14.3603 3.61523 14.5689 3.7014 14.7413 3.87374C14.9138 4.04624 15 4.2549 15 4.49973H18.75C18.9625 4.49973 19.1406 4.57165 19.2843 4.71548C19.4281 4.85932 19.5 5.03748 19.5 5.24998C19.5 5.46265 19.4281 5.64073 19.2843 5.78423C19.1406 5.9279 18.9625 5.99973 18.75 5.99973H18.5V18.692C18.5 19.1892 18.323 19.6147 17.969 19.9687C17.615 20.3227 17.1894 20.4997 16.6923 20.4997H7.30775ZM17 5.99973H7V18.692C7 18.7818 7.02883 18.8556 7.0865 18.9132C7.14417 18.9709 7.21792 18.9997 7.30775 18.9997H16.6923C16.7821 18.9997 16.8558 18.9709 16.9135 18.9132C16.9712 18.8556 17 18.7818 17 18.692V5.99973ZM10.1543 16.9997C10.3668 16.9997 10.5448 16.9279 10.6885 16.7842C10.832 16.6404 10.9037 16.4622 10.9037 16.2497V8.74973C10.9037 8.53723 10.8318 8.35907 10.688 8.21523C10.5443 8.07157 10.3662 7.99973 10.1535 7.99973C9.941 7.99973 9.76292 8.07157 9.61925 8.21523C9.47575 8.35907 9.404 8.53723 9.404 8.74973V16.2497C9.404 16.4622 9.47583 16.6404 9.6195 16.7842C9.76333 16.9279 9.94158 16.9997 10.1543 16.9997ZM13.8465 16.9997C14.059 16.9997 14.2371 16.9279 14.3807 16.7842C14.5243 16.6404 14.596 16.4622 14.596 16.2497V8.74973C14.596 8.53723 14.5242 8.35907 14.3805 8.21523C14.2367 8.07157 14.0584 7.99973 13.8458 7.99973C13.6333 7.99973 13.4552 8.07157 13.3115 8.21523C13.168 8.35907 13.0962 8.53723 13.0962 8.74973V16.2497C13.0962 16.4622 13.1682 16.6404 13.312 16.7842C13.4557 16.9279 13.6338 16.9997 13.8465 16.9997Z\"\n    />\n  </svg>\n", ch = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e.Mdx = "mdx", e.Frontmatter = "frontmatter", e))(ch || {}), lh = (e, t) => {
	e.config(function(e) {
		return (t) => {
			t.use("FeaturesCtx").update((t) => t.includes(e) ? t : [...t, e]);
		};
	}(ch.Table)).config((e) => {
		e.update(op.key, (n) => ({
			...n,
			selectCellOnClick: t?.selectCellOnClick ?? n.selectCellOnClick,
			renderLabel: (r) => {
				let i = e.get("CrepeLocaleCtx");
				switch (r) {
					case "add_row": return t?.addRowLabel ?? i["table.addRow"];
					case "add_col": return t?.addColLabel ?? i["table.addColumn"];
					case "delete_row": return t?.deleteRowLabel ?? i["table.deleteRow"];
					case "delete_col": return t?.deleteColLabel ?? i["table.deleteColumn"];
					case "align_col_left": return t?.alignLeftLabel ?? i["table.alignLeft"];
					case "align_col_center": return t?.alignCenterLabel ?? i["table.alignCenter"];
					case "align_col_right": return t?.alignRightLabel ?? i["table.alignRight"];
					default: return (n.renderLabel ?? ap)(r);
				}
			},
			renderButton: (e) => {
				switch (e) {
					case "add_row": return t?.addRowIcon ?? oh;
					case "add_col": return t?.addColIcon ?? oh;
					case "delete_row": return t?.deleteRowIcon ?? sh;
					case "delete_col": return t?.deleteColIcon ?? sh;
					case "align_col_left": return t?.alignLeftIcon ?? rh;
					case "align_col_center": return t?.alignCenterIcon ?? nh;
					case "align_col_right": return t?.alignRightIcon ?? ih;
					case "col_drag_handle": return t?.colDragHandleIcon ?? ah;
					case "row_drag_handle": return t?.rowDragHandleIcon ?? ah;
				}
			}
		}));
	}).use(th);
};
lh.requires = ["Table"];
var uh = new M("MILKDOWN_DIFF"), dh = /* @__PURE__ */ (() => {
	let e = gn("StartDiffReviewFromDoc", () => (e) => (t, n) => !e || e.type !== t.doc.type ? !1 : (n && n(t.tr.setMeta(uh, {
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
// node_modules/.pnpm/@milkdown+plugin-streaming@7.27.0/node_modules/@milkdown/plugin-streaming/lib/index.js
function fh(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/plugin-streaming",
		...t
	} }), e;
}
var ph = /* @__PURE__ */ (() => {
	let e = mn({
		throttleMs: 100,
		scrollFollow: !0,
		diffReviewOnEnd: !1,
		ignoreAttrs: {
			heading: ["id"],
			bullet_list: ["marker"],
			ordered_list: ["delimiter"]
		}
	}, "streamingConfig");
	return fh(e, {
		displayName: "Ctx<streamingConfig>",
		group: "Streaming"
	}), e;
})();
function mh(e, t, n) {
	let r = Sh(e.get(ue), n);
	if (!r) return {
		tr: t,
		newDoc: null
	};
	let i = e.get(ph.key).ignoreAttrs, a = fe(t.doc, r, i ? { ignoreAttrs: i } : void 0), o = ct(a);
	for (let e = o.length - 1; e >= 0; e--) {
		let n = o[e], i = r.slice(n.fromB, n.toB);
		t = t.replace(n.fromA, n.toA, i);
	}
	return {
		tr: t,
		newDoc: r
	};
}
function hh(e) {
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
function gh(e) {
	if (e.childCount === 0) return e;
	let t = e.lastChild;
	return t.type.name === "paragraph" && t.content.size === 0 ? e.cut(0, e.size - t.nodeSize) : e;
}
function _h(e, t, n) {
	let { insertPos: r, currentEndPos: i } = n, a = n.buffer.replace(/\r\n?/g, "\n");
	if (!a) return {
		tr: t,
		applied: !1,
		insertEndPos: i
	};
	let o = t.doc.content.size, s = Math.max(0, Math.min(r, o)), c = Math.max(s, Math.min(i, o)), l = t.doc.resolve(s), u = (e.get(ph.key).insertStrategy ?? hh)(l), d = {
		ctx: e,
		tr: t,
		buffer: a,
		from: s,
		to: c,
		resolved: l
	};
	switch (u.type) {
		case "plain-text": return vh(d, u.preserveNewlines ?? !1);
		case "split-block": return Eh(d);
		case "block": return eg(d);
	}
}
function vh({ tr: e, buffer: t, from: n, to: r }, i) {
	let a = i ? t : t.replace(/\n/g, " "), o = e.doc.type.schema.text(a);
	return e = e.replaceWith(n, r, o), {
		tr: e,
		applied: !0,
		insertEndPos: n + a.length
	};
}
var yh = /[*_~`[\\<]|https?:\/\/|www\.|[\w.+-]@\w|&[a-zA-Z#]/, bh = /\$(?!\s)(?:[^$\n]*[^\s$])?\$(?!\d)/, xh = /:[\w+-]+:/;
function Sh(e, t) {
	try {
		return e(t) ?? null;
	} catch {
		return null;
	}
}
function Ch(e, t, n, r) {
	return (e.contentMatchAt(t).matchFragment(r)?.matchFragment(e.content, n))?.fillBefore(E.empty, !0) != null;
}
function wh(e, t, n, r, i) {
	let a = e.get(ue), o = Sh(a, t);
	if (!o) return null;
	let s = gh(o.content);
	if (Ch(n, r, i, s)) return s;
	let c = Sh(a, `
${t}`);
	if (!c) return s;
	let l = gh(c.content);
	return Ch(n, r, i, l) ? l : s;
}
function Th(e, t, n) {
	if (!n) return E.empty;
	if (!function(e, t) {
		return !!(yh.test(t) || e.nodes.math_inline && bh.test(t) || e.nodes.emoji && xh.test(t));
	}(t, n)) return E.from(t.text(n));
	let r = Sh(e.get(ue), n)?.firstChild;
	if (r?.type.name !== "paragraph" || r.content.size === 0) return E.from(t.text(n));
	let i = r.content, a = /^[ \t]+/.exec(n)?.[0];
	a && (i = E.from(t.text(a)).append(i));
	let o = /[ \t]+$/.exec(n)?.[0];
	return o && (i = i.append(E.from(t.text(o)))), i;
}
function Eh({ ctx: e, tr: t, buffer: n, from: r, to: i, resolved: a }) {
	let o = t.doc.type.schema, s = n.indexOf("\n");
	if (s < 0) {
		let a = Th(e, o, n);
		return t = t.replaceWith(r, i, a), {
			tr: t,
			applied: !0,
			insertEndPos: r + a.size
		};
	}
	let c = n.substring(0, s), l = n.substring(s + 1), u = a.index(0) + (a.depth === 0 ? 0 : 1), d = l.trim() && wh(e, l, t.doc, u, u) || E.empty;
	if (d.childCount === 0) {
		let a = Th(e, o, n.replace(/\n/g, " "));
		return t = t.replaceWith(r, i, a), {
			tr: t,
			applied: !0,
			insertEndPos: r + a.size
		};
	}
	let f = a.depth, p = Th(e, o, c);
	for (let e = f; e > 0; e--) p = E.from(a.node(e).copy(p));
	let m = p.append(d), h = new me(m, f, 0), g = t.doc.content.size, _ = t.doc.resolve(Math.min(i, g)), v = i;
	f > 0 && _.depth === f && _.parentOffset === _.parent.content.size && (v = _.after(f)), t = t.replace(r, v, h);
	let y = m.size - f;
	return {
		tr: t,
		applied: !0,
		insertEndPos: r + y
	};
}
function eg({ ctx: e, tr: t, buffer: n, from: r, to: i, resolved: a }) {
	let o = t.doc.resolve(i), s = wh(e, n, a.parent, a.index(), o.parent === a.parent ? o.index() : a.index());
	if (!s || s.size === 0) return {
		tr: t,
		applied: !1,
		insertEndPos: i
	};
	let c = t.doc.content.size;
	t = t.replace(r, i, new me(s, 0, 0));
	let l = i + t.doc.content.size - c;
	return {
		tr: t,
		applied: !0,
		insertEndPos: l
	};
}
function tg(e, t, n) {
	if (n.insertPos != null) {
		let r = n.insertPos, i = _h(e, t, {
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
	return mh(e, t, n.buffer);
}
var ng = new M("MILKDOWN_STREAMING");
function rg(e, t) {
	let n = e.contentMatchAt(t), r = /* @__PURE__ */ new Set(), i = [], a = (e) => {
		for (let t = 0; t < e.edgeCount; t++) {
			let { next: n } = e.edge(t);
			r.has(n) || (r.add(n), i.push(n));
		}
	};
	a(n);
	for (let n = i.shift(); n; n = i.shift()) {
		if (n.matchFragment(e.content, t)?.validEnd) return !0;
		a(n);
	}
	return !1;
}
function ig(e, t) {
	let n = e.resolve(t);
	if (n.depth !== 0) return t;
	for (let r = n.index(); r < e.childCount && !rg(e, r); r++) t += e.child(r).nodeSize;
	return t;
}
var ag = /* @__PURE__ */ (() => {
	let e = gn("StartStreaming", () => (e) => (t, n) => {
		if (ng.getState(t)?.active) return !1;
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
				(i == null || i === r) && (r = ig(t.doc, r));
			}
			n(t.tr.setMeta(ng, {
				type: "start",
				originalDoc: t.doc,
				insertPos: r,
				insertEndPos: i,
				lastApplyTime: Date.now()
			}));
		}
		return !0;
	});
	return fh(e, {
		displayName: "Command<startStreaming>",
		group: "Streaming"
	}), e;
})(), og = /* @__PURE__ */ (() => {
	let e = gn("PushChunk", () => (e) => (t, n) => e == null || !ng.getState(t)?.active ? !1 : (n && n(t.tr.setMeta(ng, {
		type: "push",
		token: e
	})), !0));
	return fh(e, {
		displayName: "Command<pushChunk>",
		group: "Streaming"
	}), e;
})(), sg = /* @__PURE__ */ (() => {
	let e = gn("EndStreaming", (e) => (t) => (n, r) => {
		let i = ng.getState(n);
		if (!i?.active) return !1;
		if (r) {
			let a = e.get(ph.key), o = t?.diffReview ?? a.diffReviewOnEnd, s = tg(e, n.tr, i), c = s.tr;
			if (c = c.setMeta(ng, { type: "end" }), o && s.newDoc) {
				let t = c.doc;
				c = c.replace(0, c.doc.content.size, new me(i.originalDoc.content, 0, 0)), r(c);
				try {
					e.get(A).call(dh.key, t);
				} catch (e) {
					console.warn("[milkdown/streaming] diff review handoff skipped:", e);
				}
				return !0;
			}
			r(c);
		}
		return !0;
	});
	return fh(e, {
		displayName: "Command<endStreaming>",
		group: "Streaming"
	}), e;
})(), cg = /* @__PURE__ */ (() => {
	let e = gn("AbortStreaming", (e) => (t) => (n, r) => {
		let i = ng.getState(n);
		if (!i?.active) return !1;
		if (r) {
			let a = t?.keep ?? !1, o = n.tr;
			o = a ? tg(e, o, i).tr : o.replace(0, n.doc.content.size, new me(i.originalDoc.content, 0, 0)), o = o.setMeta(ng, { type: "abort" }), r(o);
		}
		return !0;
	});
	return fh(e, {
		displayName: "Command<abortStreaming>",
		group: "Streaming"
	}), e;
})();
j([], "FeaturesCtx"), j(!0, "CrepeTabIndentCtx"), j({}, "CrepeCtx");
function lg(e) {
	return e.use("FeaturesCtx");
}
function ug(e) {
	return e.get("CrepeLocaleCtx");
}
function dg(e, t) {
	return e.use("CrepeLocaleCtx").on((n) => {
		if (ug(e) === n) try {
			t(n);
		} catch (e) {
			console.error(e);
		}
	});
}
var fg = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e.Mdx = "mdx", e.Frontmatter = "frontmatter", e))(fg || {});
function pg(e) {
	return (e instanceof pt ? e.node : e.$from.parent).type.name === "frontmatter";
}
function mg(e, { id: t }) {
	let { nodes: n, marks: r } = e.get(_e);
	return !!(n[t] ?? r[t]);
}
var hg = (e) => {
	throw TypeError(e);
}, gg = (e, t, n) => t.has(e) || hg("Cannot " + n), _g = (e, t, n) => (gg(e, t, "read from private field"), n ? n.call(e) : t.get(e)), vg = (e, t, n) => t.has(e) ? hg("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), yg = (e, t, n, r) => (gg(e, t, "write to private field"), t.set(e, n), n), bg, xg, Sg = class {
	constructor() {
		vg(this, bg, []), this.clear = () => (yg(this, bg, []), this), vg(this, xg, (e) => {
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
			return _g(this, bg).push(n), _g(this, xg).call(this, n);
		}, this.getGroup = (e) => {
			let t = _g(this, bg).find((t) => t.key === e);
			if (!t) throw Error(`Group with key ${e} not found`);
			return _g(this, xg).call(this, t);
		}, this.build = () => _g(this, bg);
	}
};
bg = /* @__PURE__ */ new WeakMap(), xg = /* @__PURE__ */ new WeakMap();
function Cg(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/crepe",
		...t
	} }), e;
}
var wg = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      fill=\"currentColor\"\n      d=\"M19 9l1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25zm0 14l1.25-2.75L23 19l-2.75-1.25L19 15l-1.25 2.75L15 19l2.75 1.25zM9 20l3-6.5L18 10l-6-3.5L9 0L6 6.5L0 10l6 3.5z\"\n      transform=\"translate(3 3) scale(0.75)\"\n    />\n  </svg>\n", Tg = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M8.85758 18.625C8.4358 18.625 8.07715 18.4772 7.78163 18.1817C7.48613 17.8862 7.33838 17.5275 7.33838 17.1058V6.8942C7.33838 6.47242 7.48613 6.11377 7.78163 5.81825C8.07715 5.52275 8.4358 5.375 8.85758 5.375H12.1999C13.2191 5.375 14.1406 5.69231 14.9643 6.32693C15.788 6.96154 16.1999 7.81603 16.1999 8.89038C16.1999 9.63779 16.0194 10.2471 15.6585 10.7183C15.2976 11.1894 14.9088 11.5314 14.4922 11.7442C15.005 11.9211 15.4947 12.2708 15.9614 12.7933C16.428 13.3157 16.6614 14.0192 16.6614 14.9038C16.6614 16.182 16.1902 17.1217 15.2479 17.723C14.3056 18.3243 13.3563 18.625 12.3999 18.625H8.85758ZM9.4883 16.6327H12.3191C13.1063 16.6327 13.6627 16.4141 13.9884 15.9769C14.314 15.5397 14.4768 15.1205 14.4768 14.7192C14.4768 14.3179 14.314 13.8987 13.9884 13.4615C13.6627 13.0243 13.0909 12.8057 12.273 12.8057H9.4883V16.6327ZM9.4883 10.875H12.0826C12.6903 10.875 13.172 10.7013 13.5278 10.3539C13.8836 10.0064 14.0615 9.59037 14.0615 9.10575C14.0615 8.59035 13.8733 8.16918 13.497 7.84225C13.1207 7.51533 12.6595 7.35188 12.1133 7.35188H9.4883V10.875Z\"\n    />\n  </svg>\n", Eg = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M9.4 16.6L4.8 12L9.4 7.4L8 6L2 12L8 18L9.4 16.6ZM14.6 16.6L19.2 12L14.6 7.4L16 6L22 12L16 18L14.6 16.6Z\"\n    />\n  </svg>\n", e_ = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M6.29811 18.625C6.04505 18.625 5.83115 18.5375 5.65641 18.3626C5.48166 18.1877 5.39429 17.9736 5.39429 17.7203C5.39429 17.467 5.48166 17.2532 5.65641 17.0788C5.83115 16.9045 6.04505 16.8173 6.29811 16.8173H9.21159L12.452 7.18265H9.53851C9.28545 7.18265 9.07155 7.0952 8.89681 6.9203C8.72206 6.7454 8.63469 6.5313 8.63469 6.278C8.63469 6.02472 8.72206 5.81089 8.89681 5.63652C9.07155 5.46217 9.28545 5.375 9.53851 5.375H16.8847C17.1377 5.375 17.3516 5.46245 17.5264 5.63735C17.7011 5.81225 17.7885 6.02634 17.7885 6.27962C17.7885 6.53293 17.7011 6.74676 17.5264 6.92113C17.3516 7.09548 17.1377 7.18265 16.8847 7.18265H14.2789L11.0385 16.8173H13.6443C13.8973 16.8173 14.1112 16.9048 14.286 17.0797C14.4607 17.2546 14.5481 17.4687 14.5481 17.722C14.5481 17.9752 14.4607 18.1891 14.286 18.3634C14.1112 18.5378 13.8973 18.625 13.6443 18.625H6.29811Z\"\n    />\n  </svg>\n", t_ = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M17.0385 19.5003V16.5388H14.0769V15.0388H17.0385V12.0773H18.5384V15.0388H21.5V16.5388H18.5384V19.5003H17.0385ZM10.8077 16.5388H7.03845C5.78282 16.5388 4.7125 16.0963 3.8275 15.2114C2.9425 14.3266 2.5 13.2564 2.5 12.0009C2.5 10.7454 2.9425 9.67504 3.8275 8.78979C4.7125 7.90454 5.78282 7.46191 7.03845 7.46191H10.8077V8.96186H7.03845C6.1987 8.96186 5.48235 9.25834 4.8894 9.85129C4.29645 10.4442 3.99998 11.1606 3.99998 12.0003C3.99998 12.8401 4.29645 13.5564 4.8894 14.1494C5.48235 14.7423 6.1987 15.0388 7.03845 15.0388H10.8077V16.5388ZM8.25 12.7503V11.2504H15.75V12.7503H8.25ZM21.5 12.0003H20C20 11.1606 19.7035 10.4442 19.1106 9.85129C18.5176 9.25834 17.8013 8.96186 16.9615 8.96186H13.1923V7.46191H16.9615C18.2171 7.46191 19.2875 7.90441 20.1725 8.78939C21.0575 9.67439 21.5 10.7447 21.5 12.0003Z\"\n    />\n  </svg>\n", n_ = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M3.25 13.7404C3.0375 13.7404 2.85938 13.6684 2.71563 13.5246C2.57188 13.3808 2.5 13.2026 2.5 12.99C2.5 12.7774 2.57188 12.5993 2.71563 12.4558C2.85938 12.3122 3.0375 12.2404 3.25 12.2404H20.75C20.9625 12.2404 21.1406 12.3123 21.2843 12.4561C21.4281 12.5999 21.5 12.7781 21.5 12.9907C21.5 13.2033 21.4281 13.3814 21.2843 13.525C21.1406 13.6686 20.9625 13.7404 20.75 13.7404H3.25ZM10.9423 10.2596V6.62495H6.5673C6.2735 6.62495 6.02377 6.52201 5.8181 6.31613C5.61245 6.11026 5.50963 5.86027 5.50963 5.56615C5.50963 5.27205 5.61245 5.02083 5.8181 4.8125C6.02377 4.60417 6.2735 4.5 6.5673 4.5H17.4423C17.7361 4.5 17.9858 4.60294 18.1915 4.80883C18.3971 5.01471 18.5 5.2647 18.5 5.5588C18.5 5.85292 18.3971 6.10413 18.1915 6.31245C17.9858 6.52078 17.7361 6.62495 17.4423 6.62495H13.0673V10.2596H10.9423ZM10.9423 15.7211H13.0673V18.4423C13.0673 18.7361 12.9643 18.9858 12.7584 19.1915C12.5526 19.3971 12.3026 19.5 12.0085 19.5C11.7144 19.5 11.4631 19.3962 11.2548 19.1887C11.0465 18.9811 10.9423 18.7291 10.9423 18.4327V15.7211Z\"\n    />\n  </svg>\n", r_ = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"32\"\n    height=\"32\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      fill=\"currentColor\"\n      d=\"M7 19v-.808L13.096 12L7 5.808V5h10v1.25H9.102L14.727 12l-5.625 5.77H17V19z\"\n    />\n  </svg>\n", i_ = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"32\"\n    height=\"32\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      fill=\"currentColor\"\n      d=\"M22 7h-2v1h3v1h-4V7c0-.55.45-1 1-1h2V5h-3V4h3c.55 0 1 .45 1 1v1c0 .55-.45 1-1 1M5.88 20h2.66l3.4-5.42h.12l3.4 5.42h2.66l-4.65-7.27L17.81 6h-2.68l-3.07 4.99h-.12L8.85 6H6.19l4.32 6.73z\"\n    />\n  </svg>\n";
function a_(e, t) {
	return {
		slice: e,
		entry: t
	};
}
function o_(e) {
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
function s_(e, t) {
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
	let l = o_(r);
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
function c_(e, t) {
	if (!e.isInjected(t.slice)) return;
	let n = e.get(t.slice)[t.entry], r = n ? [n.shortcuts].flat()[0] : void 0;
	if (r) return s_(r, Ce.mac);
}
function l_(e, t) {
	let n = e.get(k), r = e.get(de), { state: i } = n, a = r(i.doc), o = "";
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
var u_ = mn({
	provider: void 0,
	buildContext: void 0,
	diffReviewOnEnd: !0,
	onError: (e) => {
		console.error(`[milkdown/ai] [${e.code}]`, e);
	},
	aiIcon: void 0
}, "aiProviderConfig"), d_ = mn({
	abortController: null,
	label: "",
	lastInstruction: "",
	lastLabel: void 0,
	lastFrom: -1,
	lastTo: -1,
	diffOwnedByAI: !1
}, "aiSession");
function f_(e, t) {
	let n = e.get(u_.key);
	try {
		n.onError(t);
	} catch (e) {
		console.error("[milkdown/ai] onError handler failed:", e);
	}
}
function p_(e) {
	let t = e.get(d_.key);
	e.set(d_.key, {
		...t,
		abortController: null,
		label: ""
	});
}
async function m_(e, t, n, r) {
	try {
		let i = t(n, r.signal), a = e.get(A);
		for await (let e of i) {
			if (r.signal.aborted) break;
			a.call(og.key, e);
		}
		if (r.signal.aborted) return;
		let o = e.get(u_.key);
		if (o.diffReviewOnEnd) {
			let t = e.get(d_.key);
			e.set(d_.key, {
				...t,
				diffOwnedByAI: !0
			});
		}
		let s = a.call(sg.key, { diffReview: o.diffReviewOnEnd }) && !!uh.getState(e.get(k).state)?.active;
		if (o.diffReviewOnEnd && !s) {
			let t = e.get(d_.key);
			e.set(d_.key, {
				...t,
				diffOwnedByAI: !1
			});
		}
	} catch (t) {
		if (r.signal.aborted) return;
		f_(e, tn(t)), e.get(A).call(cg.key, { keep: !1 });
	} finally {
		e.get(d_.key).abortController === r && p_(e);
	}
}
var h_ = gn("RunAI", (e) => (t) => (n, r) => {
	if (!t?.instruction) return !1;
	let i = e.get(u_.key);
	if (!i.provider || e.get(d_.key).abortController || ng.getState(n)?.active || uh.getState(n)?.active) return !1;
	if (!r) return !0;
	let a = new AbortController(), { from: o, to: s } = n.selection;
	e.set(d_.key, {
		abortController: a,
		label: t.label ?? "",
		lastInstruction: t.instruction,
		lastLabel: t.label,
		lastFrom: o,
		lastTo: s,
		diffOwnedByAI: !1
	});
	let c = e.get(A), l = n.selection.empty ? "cursor" : "selection", u;
	if (!c.call(ag.key, { insertAt: l })) return p_(e), !1;
	try {
		u = (i.buildContext ?? l_)(e, t.instruction);
	} catch (t) {
		return f_(e, nt(t)), c.call(cg.key, { keep: !1 }), p_(e), !1;
	}
	return m_(e, i.provider, u, a), !0;
}), g_ = gn("AbortAI", (e) => (t) => (n, r) => {
	let i = e.get(d_.key);
	return r ? i.abortController ? (i.abortController.abort(), p_(e), ng.getState(n)?.active && e.get(A).call(cg.key, t), !0) : !1 : !!i.abortController;
});
Cg(u_, {
	displayName: "Ctx<aiProviderConfig>",
	group: "AI"
}), Cg(d_, {
	displayName: "Ctx<aiSession>",
	group: "AI"
}), Cg(h_, {
	displayName: "Command<runAICmd>",
	group: "AI"
}), Cg(g_, {
	displayName: "Command<abortAICmd>",
	group: "AI"
});
function __(e, t) {
	let n = t.trim();
	if (!n) return [e];
	let r = e.toLowerCase(), i = n.toLowerCase(), a = r.indexOf(i);
	return a === -1 ? [e] : [
		e.slice(0, a),
		F("mark", null, e.slice(a, a + n.length)),
		e.slice(a + n.length)
	];
}
si({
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
		let o = I(""), s = I({ kind: "main" }), c = I(0), l = I(null), u = I(null), d = `ai-instruction-list-${Math.random().toString(36).slice(2, 9)}`, f = (e) => `${d}-opt-${e}`, p = `ai-instruction-input-${Math.random().toString(36).slice(2, 9)}`;
		Tr(t, () => {
			o.value = "", s.value = { kind: "main" }, c.value = 0;
		});
		let m = ti(() => {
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
		}), h = ti(() => s.value.kind === "submenu" ? n.submenus[s.value.id]?.def ?? null : null), g = ti(() => {
			let e = o.value.trim().toLowerCase();
			return e ? m.value.filter((t) => t.label.toLowerCase().includes(e)) : m.value;
		}), _ = ti(() => o.value.trim().length > 0), v = ti(() => g.value.length + +!!_.value);
		Tr([
			g,
			s,
			o
		], ([e, t, n], [r, i, a]) => {
			if (t === i && n === a) {
				let t = c.value;
				if (_.value && t === r.length) {
					c.value = e.length;
					return;
				}
				let n = r[t]?.id, i = e.findIndex((e) => e.id === n);
				if (i >= 0) {
					c.value = i;
					return;
				}
			}
			c.value = _.value ? e.length : 0;
		});
		let y = () => {
			wr(() => l.value?.focus());
		}, b = (e) => {
			s.value = {
				kind: "submenu",
				id: e
			}, o.value = "", c.value = 0, y();
		}, x = () => {
			s.value = { kind: "main" }, o.value = "", c.value = 0, y();
		};
		Tr(() => s.value.kind === "submenu" && !n.submenus[s.value.id], (e) => {
			e && (s.value = { kind: "main" });
		});
		let S = (e) => {
			e.hasSubmenu ? b(e.id) : e.prompt && (i(e.prompt.text, e.prompt.streamingLabel), o.value = "");
		}, C = () => {
			let e = o.value.trim();
			e && (i(e), o.value = "");
		}, ee = () => {
			let e = c.value, t = g.value;
			e < t.length ? S(t[e]) : _.value && C();
		}, te = () => {
			wr(() => {
				let e = u.value;
				e && e.querySelector(`[data-index="${c.value}"]`)?.scrollIntoView({ block: "nearest" });
			});
		}, w = (e) => {
			if (e.stopPropagation(), e.key === "ArrowDown") {
				if (e.preventDefault(), v.value === 0) return;
				c.value = (c.value + 1) % v.value, te();
			} else if (e.key === "ArrowUp") {
				if (e.preventDefault(), v.value === 0) return;
				c.value = (c.value - 1 + v.value) % v.value, te();
			} else e.key === "Enter" ? (e.preventDefault(), ee()) : e.key === "Escape" ? (e.preventDefault(), s.value.kind === "submenu" ? x() : a()) : e.key === "Backspace" && o.value === "" && s.value.kind === "submenu" && (e.preventDefault(), x());
		}, ne = (e) => {
			e.preventDefault();
		};
		return () => {
			let t = g.value, n = _.value, i = h.value;
			return /* @__PURE__ */ F("div", { class: "ai-instruction" }, /* @__PURE__ */ F("div", { class: "ai-instruction-input" }, /* @__PURE__ */ F("span", { class: "ai-instruction-input-prefix" }, /* @__PURE__ */ F(_r, { icon: r.aiIcon })), /* @__PURE__ */ F("input", {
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
				onKeydown: w
			}), /* @__PURE__ */ F("button", {
				type: "button",
				class: "ai-instruction-submit",
				"aria-label": r.submitButtonLabel,
				disabled: !n,
				onMousedown: ne,
				onClick: C
			}, /* @__PURE__ */ F(_r, { icon: r.sendIcon }))), /* @__PURE__ */ F("div", {
				class: "ai-instruction-list",
				ref: u,
				id: d,
				role: "listbox",
				"aria-label": r.listboxLabel
			}, i && /* @__PURE__ */ F("button", {
				type: "button",
				class: "ai-instruction-back",
				onMousedown: ne,
				onClick: x
			}, /* @__PURE__ */ F("span", {
				class: "ai-instruction-back-icon",
				"aria-hidden": "true"
			}, /* @__PURE__ */ F(_r, { icon: r.chevronLeftIcon })), /* @__PURE__ */ F("span", null, i.title)), t.length > 0 && /* @__PURE__ */ F("div", { class: "ai-instruction-section" }, /* @__PURE__ */ F("div", { class: "ai-instruction-section-header" }, r.suggestionsHeaderLabel), t.map((e, t) => /* @__PURE__ */ F("div", {
				key: e.id,
				id: f(t),
				"data-index": t,
				role: "option",
				"aria-selected": t === c.value,
				class: ["ai-instruction-item", t === c.value ? "active" : ""],
				onMousedown: ne,
				onClick: () => S(e),
				onPointerenter: () => {
					c.value = t;
				}
			}, /* @__PURE__ */ F("span", { class: "ai-instruction-item-icon" }, /* @__PURE__ */ F(_r, { icon: e.icon })), /* @__PURE__ */ F("span", { class: "ai-instruction-item-label" }, __(e.label, o.value)), e.hasSubmenu && /* @__PURE__ */ F("span", { class: "ai-instruction-item-arrow" }, /* @__PURE__ */ F(_r, { icon: r.chevronRightIcon }))))), n && /* @__PURE__ */ F("div", { class: "ai-instruction-section" }, /* @__PURE__ */ F("div", { class: "ai-instruction-section-header" }, r.sendAsPromptHeaderLabel), /* @__PURE__ */ F("div", {
				id: f(t.length),
				"data-index": t.length,
				role: "option",
				"aria-selected": c.value === t.length,
				class: [
					"ai-instruction-item",
					"ai-instruction-item-prompt",
					c.value === t.length ? "active" : ""
				],
				onMousedown: ne,
				onClick: C,
				onPointerenter: () => {
					c.value = t.length;
				}
			}, /* @__PURE__ */ F("span", { class: "ai-instruction-item-icon" }, /* @__PURE__ */ F(_r, { icon: r.sendPromptIcon })), /* @__PURE__ */ F("span", { class: "ai-instruction-item-label" }, r.sendAsPromptLabel, " ", /* @__PURE__ */ F("span", { class: "ai-instruction-item-quote" }, "\"", o.value, "\"")), /* @__PURE__ */ F("span", { class: "ai-instruction-item-shortcut" }, /* @__PURE__ */ F(_r, { icon: r.enterKeyIcon }))))));
		};
	}
});
var v_ = mn({ show: () => {} }, "aiInstructionTooltipAPI");
Cg(v_, {
	displayName: "Ctx<aiInstructionTooltipAPI>",
	group: "AI"
});
var y_ = gr("CREPE_AI_INSTRUCTION");
Cg(y_[0], {
	displayName: "Ctx<aiInstructionTooltipSpec>",
	group: "AI"
}), Cg(y_[1], {
	displayName: "Prose<aiInstructionTooltip>",
	group: "AI"
});
var b_ = "math_inline", x_ = "ToggleLatex";
function S_(t, n) {
	var r;
	let i = ug(n), o = new Sg(), s = o.addGroup("formatting", "Formatting");
	mg(n, vn) && s.addItem("bold", {
		icon: t?.boldIcon ?? Tg,
		label: t?.boldLabel ?? i["format.bold"],
		keymap: a_(yn.key, "ToggleBold"),
		active: (e) => _(e).strong,
		onRun: (e) => {
			e.get(A).call(bn.key);
		}
	}), mg(n, sr) && s.addItem("italic", {
		icon: t?.italicIcon ?? e_,
		label: t?.italicLabel ?? i["format.italic"],
		keymap: a_(or.key, "ToggleEmphasis"),
		active: (e) => _(e).emphasis,
		onRun: (e) => {
			e.get(A).call(rr.key);
		}
	}), mg(n, e) && s.addItem("strikethrough", {
		icon: t?.strikethroughIcon ?? n_,
		label: t?.strikethroughLabel ?? i["format.strikethrough"],
		keymap: a_(b.key, "ToggleStrikethrough"),
		active: (e) => _(e).strikethrough,
		onRun: (e) => {
			e.get(A).call(a.key);
		}
	});
	let c = o.addGroup("function", "Function");
	mg(n, nr) && c.addItem("code", {
		icon: t?.codeIcon ?? Eg,
		label: t?.codeLabel ?? i["format.inlineCode"],
		keymap: a_(ar.key, "ToggleInlineCode"),
		active: (e) => _(e).inlineCode,
		onRun: (e) => {
			e.get(A).call(Sn.key);
		}
	});
	let l = lg(n).get();
	if (l.includes(fg.Latex) && c.addItem("latex", {
		icon: t?.latexIcon ?? r_,
		label: t?.latexLabel ?? i["format.inlineMath"],
		active: (e) => {
			let t = e.get(A), n = e.get(_e).nodes[b_];
			return t.call(tr.key, n);
		},
		onRun: (e) => {
			e.get(A).call(x_);
		}
	}), mg(n, Tn) && l.includes(fg.LinkTooltip) && c.addItem("link", {
		icon: t?.linkIcon ?? t_,
		label: t?.linkLabel ?? i["format.link"],
		active: (e) => ve(e.get(k).state, Tn.type(e)),
		onRun: (e) => {
			e.get(A).call(v.key);
		}
	}), mg(n, te) && c.addItem("footnote", {
		icon: t?.footnoteIcon ?? i_,
		label: t?.footnoteLabel ?? i["format.footnote"],
		active: () => !1,
		onRun: (e) => {
			e.get(A).call(se.key);
		}
	}), l.includes(fg.AI)) {
		let e = n.get(u_.key);
		e.provider && c.addItem("ai", {
			icon: t?.aiIcon ?? e.aiIcon ?? wg,
			label: t?.aiLabel ?? i["ai.ask"],
			active: () => !1,
			onRun: (e) => {
				let t = e.get(v_.key), { from: n, to: r } = e.get(k).state.selection;
				t.show(n, r);
			}
		});
	}
	let u = function(e) {
		let t = new Set(e.filter((e) => e.items.length === 0).map(({ key: e }) => e));
		return (e) => e.filter((e) => e.items.length > 0 || !t.has(e.key));
	}(o.build());
	(r = t?.buildToolbar) == null || r.call(t, o);
	let d = u(o.build());
	if (n) for (let e of d) for (let t of e.items) {
		if (!t.keymap) continue;
		let e = c_(n, t.keymap);
		e && (t.shortcut ??= e.display, t.ariaKeyshortcuts ??= e.aria);
	}
	return d;
}
var C_ = si({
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
		let { ctx: t, config: n } = e, r = (e) => function(e) {
			return {
				onPointerdown: (t) => {
					t.preventDefault(), e(t);
				},
				onClick: (t) => {
					t.detail === 0 && (t.preventDefault(), e(t));
				}
			};
		}(() => {
			t && t.get(k).editable && e?.(t);
		}), i = ti(() => S_(n, t));
		return () => /* @__PURE__ */ F(Cr, null, i.value.map((n) => n.items.map((n) => /* @__PURE__ */ F("button", {
			type: "button",
			class: ii("toolbar-item", t && function(n) {
				return e.selection.value, t.get(xt).status === wt.Created && n(t);
			}(n.active) && "active"),
			"data-toolbar-item": n.key,
			title: function(e) {
				if (e.label) return e.shortcut ? `${e.label} (${e.shortcut})` : e.label;
			}(n),
			"aria-label": n.label,
			"aria-keyshortcuts": n.ariaKeyshortcuts,
			...r(n.onRun)
		}, /* @__PURE__ */ F(_r, { icon: n.icon })))).reduce((e, t, n) => (n === 0 ? e.push(...t) : e.push(/* @__PURE__ */ F("div", { class: "divider" }), ...t), e), []));
	}
}), w_ = (e) => {
	throw TypeError(e);
}, T_ = (e, t, n) => t.has(e) || w_("Cannot " + n), Q = (e, t, n) => (T_(e, t, "read from private field"), n ? n.call(e) : t.get(e)), E_ = (e, t, n) => t.has(e) ? w_("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), e1 = (e, t, n, r) => (T_(e, t, "write to private field"), t.set(e, n), n), t1, n1, r1, i1, a1, o1, s1 = gr("CREPE_TOOLBAR");
Cg(s1[0], {
	displayName: "Ctx<toolbarTooltipSpec>",
	group: "Toolbar"
}), Cg(s1[1], {
	displayName: "Prose<toolbarTooltip>",
	group: "Toolbar"
});
var c1 = class {
	constructor(e, t, n) {
		E_(this, t1), E_(this, n1), E_(this, r1, null), E_(this, i1), E_(this, a1, I(!1)), E_(this, o1), this.update = (e, t) => {
			Q(this, t1).update(e, t), Q(this, i1).value = e.state.selection;
		}, this.destroy = () => {
			var e;
			Q(this, o1).call(this), Q(this, t1).destroy(), (e = Q(this, r1)) == null || e.unmount(), Q(this, n1).remove();
		}, this.hide = () => {
			Q(this, t1).hide();
		};
		let r = document.createElement("div");
		r.className = "milkdown-toolbar", e1(this, i1, ci(t.state.selection)), e1(this, n1, r);
		let i = () => {
			if (Q(this, r1)) return;
			let t = oi(C_, {
				ctx: e,
				hide: this.hide,
				config: n,
				selection: Q(this, i1),
				show: Q(this, a1)
			});
			t.mount(r), e1(this, r1, t);
		};
		e1(this, t1, new hr({
			content: Q(this, n1),
			debounce: 20,
			offset: 10,
			shouldShow(t) {
				let { doc: a, selection: o } = t.state, { empty: s, from: c, to: l } = o, u = !a.textBetween(c, l).length && o instanceof N, d = !(o instanceof N), f = t.dom.getRootNode().activeElement, p = r.contains(f), m = !t.hasFocus() && !p, h = !t.editable;
				return m || d || pg(o) || s || u || h || S_(n, e).length === 0 ? !1 : (i(), !0);
			}
		})), Q(this, t1).onShow = () => {
			Q(this, a1).value = !0;
		}, Q(this, t1).onHide = () => {
			Q(this, a1).value = !1;
		}, e1(this, o1, dg(e, () => {
			Q(this, r1) && (Q(this, r1).unmount(), e1(this, r1, null), Q(this, a1).value && i());
		})), this.update(t);
	}
};
t1 = /* @__PURE__ */ new WeakMap(), n1 = /* @__PURE__ */ new WeakMap(), r1 = /* @__PURE__ */ new WeakMap(), i1 = /* @__PURE__ */ new WeakMap(), a1 = /* @__PURE__ */ new WeakMap(), o1 = /* @__PURE__ */ new WeakMap();
var l1 = (e, t) => {
	e.config(function(e) {
		return (t) => {
			lg(t).update((t) => t.includes(e) ? t : [...t, e]);
		};
	}(fg.Toolbar)).config((e) => {
		e.set(s1.key, { view: (n) => new c1(e, n, t) });
	}).use(s1);
}, u1 = "", d1 = (e) => {
	u1 = e;
}, f1 = (e) => new URL(e, u1 || document.baseURI).href;
function p1(e, t = "") {
	let n = document.querySelector(`link[data-nowo-milkdown="${e}"]`);
	if (n) return n;
	let r = document.createElement("link");
	return r.rel = "stylesheet", r.href = new URL(e, u1 || document.baseURI).href, r.dataset.nowoMilkdown = e, t && (r.nonce = t), document.head.append(r), r;
}
var m1 = "katex/katex.min.css", h1 = { load: () => import("./chunks/katex-CE72JL_U.js").then((e) => x1(e.default ?? e)) }, g1 = /\\(?:def|gdef|edef|xdef|let|futurelet|newcommand|renewcommand|providecommand|global|long|csname|newenvironment|renewenvironment|DeclareMathOperator)(?![a-zA-Z])/, _1 = /\\(?:left|begin|bgroup|begingroup)(?![a-zA-Z])|\\(?:right|end|egroup|endgroup)(?![a-zA-Z])|\\[\s\S]|[{}^_]/g;
function v1(e) {
	if (e.length > 5e3 || g1.test(e)) return !1;
	let t = 0, n = 0;
	for (let [r] of e.matchAll(_1)) if (r === "^" || r === "_") {
		if (++n > 200) return !1;
	} else if (r === "{" || /^\\(?:left|begin|bgroup|begingroup)$/.test(r)) {
		if (++t > 50) return !1;
	} else (r === "}" || /^\\(?:right|end|egroup|endgroup)$/.test(r)) && (t = Math.max(0, t - 1));
	return !0;
}
function y1(e = {}) {
	return {
		...e,
		trust: !1,
		macros: {},
		maxExpand: 500
	};
}
var b1 = /* @__PURE__ */ new WeakSet();
function x1(e) {
	if (b1.has(e)) return e;
	b1.add(e);
	let t = e.render.bind(e);
	e.render = (e, n, r) => {
		try {
			if (!v1(e)) throw RangeError("formula too large");
			t(e, n, y1(r));
		} catch {
			n.textContent = e, n.setAttribute("data-math-error", "true");
		}
	};
	let n = e.renderToString?.bind(e);
	return n && (e.renderToString = (e, t) => {
		try {
			if (!v1(e)) throw RangeError("formula too large");
			return n(e, y1(t));
		} catch {
			let t = document.createElement("span");
			return t.setAttribute("data-math-error", "true"), t.textContent = e, t.outerHTML;
		}
	}), e;
}
var S1 = {
	throwOnError: !1,
	trust: !1,
	strict: "ignore",
	maxExpand: 500,
	maxSize: 50,
	output: "htmlAndMathml"
};
async function C1(e, t = {}) {
	let n = [...e.querySelectorAll("pre > code.language-mermaid")], r = [...e.querySelectorAll("[data-math]:not([data-math-rendered])")], i = n.map(async (e) => {
		let n = e.parentElement;
		try {
			let r = await li(e.textContent ?? "", t.nonce ?? "", t.dark === !0, t.diagramLabel ?? "Diagram", t.allowRemoteImages === !0), i = document.createElement("figure");
			i.className = "nowo-md-mermaid", i.append(r), n.replaceWith(i);
		} catch {
			n.classList.add("nowo-md-mermaid--error");
		}
	});
	r.length && (p1(m1, t.nonce ?? ""), i.push(h1.load().then((e) => {
		for (let t of r) {
			let n = t.textContent ?? "";
			try {
				if (!v1(n)) throw RangeError("formula too large");
				e.render(n, t, {
					...S1,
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
var w1 = {
	code: () => import("./chunks/code-fZmP_l02.js").then((e) => e.t),
	math: () => import("./chunks/latex-6WxtGN6M.js"),
	katex: () => import("./chunks/katex-CE72JL_U.js"),
	topBar: () => import("./chunks/top-bar-B3CG_J5e.js"),
	colors: () => import("./chunks/colors-C1FhzA_T.js").then((e) => e.t)
}, T1 = "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 16l5-12 5 12\"/><path d=\"M9 11h6\"/><path d=\"M4 20h16\"/></svg>", E1 = "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 5h16v11H9l-5 4z\"/></svg>";
async function e0(e, t, n) {
	let r = new Set(t.features), [i, a, o] = await Promise.all([
		r.has("code_mirror") ? w1.code() : null,
		r.has("math") ? w1.math() : null,
		r.has("top_bar") ? w1.topBar() : null
	]);
	if (r.has("cursor") && e.addFeature(tf), r.has("placeholder") && e.addFeature(yf, {
		text: t.placeholder || L(n, "editor.placeholder"),
		mode: "doc"
	}), r.has("link_tooltip") && e.addFeature(uf), r.has("toolbar")) {
		let i = r.has("comments") && t.comments?.canCreate === !0;
		e.addFeature(l1, r.has("colors") || i || r.has("link_picker") ? { buildToolbar: (e) => {
			if (r.has("link_picker")) for (let t of e.build()) for (let e of t.items) {
				if (e.key !== "link" || !e.onRun) continue;
				let t = e.onRun;
				e.onRun = (e) => {
					n.openLinkPicker ? n.openLinkPicker(e.get(k)) : t(e);
				};
			}
			r.has("colors") && e.addGroup("nowo-color", L(n, "menu.color")).addItem("color", {
				icon: T1,
				label: L(n, "menu.color"),
				active: () => !1,
				onRun: (e) => {
					let t = e.get(k);
					w1.colors().then((e) => e.openColorMenu(t, n));
				}
			}), i && e.addGroup("nowo-comment", L(n, "comments.action")).addItem("comment", {
				icon: E1,
				label: L(n, "comments.action"),
				active: () => !1,
				onRun: () => n.comment?.()
			});
		} } : void 0);
	}
	if (r.has("table") && e.addFeature(lh), o && (n.topBar = o.addTopBar(e, n)), i && i.addCodeMirror(e, n, r.has("mermaid")), a) {
		let t = await w1.katex();
		x1(t.default ?? t), p1(m1, n.nonce), e.addFeature(a.latex, { katexOptions: {
			trust: !1,
			strict: "ignore",
			maxExpand: 500,
			maxSize: 50,
			macros: {}
		} });
	}
}
// src/Resources/assets/src/user-names.ts
var t0 = 50;
function n0(e, t = (...e) => fetch(...e)) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = !1;
	async function a() {
		i = !1;
		let n = r;
		r = /* @__PURE__ */ new Map();
		let a = [...n.keys()];
		for (let r = 0; r < a.length; r += t0) {
			let i = a.slice(r, r + t0), o = [];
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
var r0 = [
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
], i0 = [
	"toolbar",
	"link_tooltip",
	"table",
	"code_mirror",
	"placeholder",
	"cursor",
	"slash_menu"
], a0 = (e, t = "") => typeof e == "string" ? e : t, $ = (e) => typeof e == "string" && e !== "" ? e : null, o0 = (e) => Array.isArray(e) ? e.filter((e) => typeof e == "string") : [], s0 = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {};
function c0(e) {
	let t = Array.isArray(e) ? e.filter((e) => r0.includes(e)) : i0, n = new Set(t);
	return n.has("code_mirror") || (n.delete("math"), n.delete("mermaid")), n.has("version_view") && n.delete("comments"), n.has("block_actions") || n.delete("block_drag"), n.has("context_menu") || n.delete("insert_menu"), r0.filter((e) => n.has(e));
}
function l0(e) {
	let t = s0(e), n = $(t.url), r = $(t.hubUrl), i = $(t.topic);
	if (!n || !r || !i) return null;
	let a = s0(t.user), o = {
		url: n,
		hubUrl: r,
		topic: i,
		user: {
			name: a0(a.name, "Anonymous"),
			color: /^#[0-9a-f]{6}$/i.test(a0(a.color)) ? a0(a.color) : "#1f6f54"
		}
	};
	return typeof t.updateDelay == "number" && (o.updateDelay = t.updateDelay), typeof t.awarenessDelay == "number" && (o.awarenessDelay = t.awarenessDelay), typeof t.maxUpdateBytes == "number" && (o.maxUpdateBytes = t.maxUpdateBytes), typeof t.connectTimeout == "number" && (o.connectTimeout = t.connectTimeout), o;
}
function u0(e) {
	let t = [
		"allow-scripts",
		"allow-same-origin",
		"allow-popups",
		"allow-popups-to-escape-sandbox",
		"allow-downloads"
	], n = [...new Set(String(typeof e == "string" ? e : "").toLowerCase().split(" "))].filter((e) => t.includes(e));
	return n.includes("allow-scripts") && (n = n.filter((e) => e !== "allow-same-origin" && e !== "allow-popups-to-escape-sandbox")), n.join(" ");
}
function d0(e) {
	let t = s0(e), n = $(t.url);
	if (!n) return null;
	let r = {
		url: n,
		csrfToken: $(t.csrfToken),
		maxSize: typeof t.maxSize == "number" && t.maxSize > 0 ? t.maxSize : 0,
		accept: o0(t.accept)
	};
	return Array.isArray(t.acceptImages) && (r.acceptImages = o0(t.acceptImages)), Array.isArray(t.acceptFiles) && (r.acceptFiles = o0(t.acceptFiles)), r;
}
function f0(e) {
	if (e.startsWith("//") || e.startsWith("\\")) return !1;
	try {
		let t = new URL(e, window.location.href);
		return t.origin === window.location.origin && (t.protocol === "http:" || t.protocol === "https:");
	} catch {
		return !1;
	}
}
function p0(e, t) {
	if (!t) return null;
	let n = s0(e), r = $(n.url), i = r !== null && f0(r) ? r : null, a = i !== null && (n.panel === "margin" || n.panel === "sidebar" || n.panel === "container") ? n.panel : "none", o = $(n.topic), s = a === "container" ? $(n.container) : null;
	return {
		url: i,
		csrfToken: $(n.csrfToken),
		canCreate: n.canCreate !== !1,
		panel: a,
		container: s !== null && s.length <= 200 ? s : null,
		topic: i === null ? null : o
	};
}
function m0(e) {
	let t;
	try {
		t = s0(JSON.parse(e ?? "{}"));
	} catch {
		t = {};
	}
	let n = {};
	for (let [e, r] of Object.entries(s0(t.suggestions))) (e === "@" || e === "[[" || e === ":") && typeof r == "string" && r !== "" && (n[e] = r);
	let r = a0(t.theme, "auto"), i = c0(t.features), a = i.includes("version_view"), o = s0(t.version), s = {};
	for (let [e, n] of Object.entries(s0(t.messages))) typeof n == "string" && (s[e] = n);
	return {
		features: i,
		theme: [
			"light",
			"dark",
			"auto"
		].includes(r) ? r : "auto",
		placeholder: a0(t.placeholder),
		label: a0(t.label),
		minHeight: /^\d+(\.\d+)?(px|rem|em|vh)$/.test(a0(t.minHeight)) ? a0(t.minHeight) : "12rem",
		readonly: t.readonly === !0 || a,
		suggestions: n,
		linkTitleUrl: $(t.linkTitleUrl),
		iconSpriteUrl: $(t.iconSpriteUrl),
		icons: Array.isArray(t.icons) ? t.icons.filter((e) => typeof e == "string" && ui(e)) : [],
		iconCatalog: t.iconCatalog === !0,
		toolbarIcons: t.toolbarIcons !== !1,
		menuIcons: t.menuIcons !== !1,
		upload: a ? null : d0(t.upload),
		actionBarInsert: function(e) {
			let t = ["file", "icon"];
			return Array.isArray(e) ? t.filter((t) => e.includes(t)) : t;
		}(t.actionBarInsert),
		hostSchemes: {},
		previewSandbox: "",
		maxPreviews: 500,
		previewWrittenUrls: !1,
		previewTypes: [],
		collaboration: a ? null : l0(t.collaboration),
		colors: Array.isArray(t.colors) ? t.colors.filter((e) => typeof e == "string") : [],
		mentionDisplay: t.mentionDisplay === "name" ? "name" : "handle",
		userTitleUrl: $(t.userTitleUrl),
		comments: p0(t.comments, i.includes("comments")),
		version: a ? {
			label: a0(o.label).slice(0, 200),
			restore: o.restore !== !1,
			copy: o.copy !== !1
		} : null,
		linkSections: i.includes("link_picker") ? function(e) {
			let t = $(e);
			return t !== null && t.includes("{id}") && t.length <= 2048 && f0(t.replace("{id}", "x")) ? t : null;
		}(t.linkSections) : null,
		linkSchemes: Ei(t.linkSchemes),
		nonce: a0(t.nonce) || h0(),
		messages: s
	};
}
function h0(e = document) {
	let t = [...e.querySelectorAll("script[nonce]:not([data-nowo-milkdown-config])")], n = t.find((e) => e.src.includes("milkdown-editor")) ?? t[0];
	return n && (n.nonce || n.getAttribute("nonce")) || "";
}
function g0(e = document) {
	let t = h0(e);
	for (let n of e.querySelectorAll("script[type=\"application/json\"][data-nowo-milkdown-config]")) if ((n.nonce || n.getAttribute("nonce") || "") === t) try {
		let e = JSON.parse(n.textContent ?? ""), t = e.maxPreviews;
		return {
			hostSchemes: wi(e.hostSchemes),
			hostUrlPatterns: Array.isArray(e.hostUrlPatterns) ? e.hostUrlPatterns : [],
			hostUrlHosts: Array.isArray(e.hostUrlHosts) ? e.hostUrlHosts : [],
			previewSandbox: u0(e.previewSandbox),
			maxPreviews: typeof t == "number" && Number.isInteger(t) && t > 0 ? t : 500,
			previewWrittenUrls: e.previewWrittenUrls === !0,
			previewTypes: Si(e.previewTypes)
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
var _0 = "embed", v0 = [
	"16/9",
	"4/3",
	"3/2",
	"1/1",
	"21/9",
	"9/16",
	"3/4"
], y0 = "allow-scripts allow-same-origin allow-presentation", b0 = /^[a-z][a-z0-9-]{0,40}$/, x0 = /^https:\/\/[a-z0-9](?:[a-z0-9.-]{0,251}[a-z0-9])?(?::[1-9]\d{0,4})?\/[^\s"'<>\\^`{}|]*$/i, S0 = /^[\x20-\x7e]{1,300}$/, C0 = "dDwW./-_~+?*()[]{}|^$\\=&%:";
function w0(e) {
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
function T0(e, t) {
	if (typeof e != "string" || !S0.test(e) || e.includes("#")) return null;
	for (let [, t] of e.matchAll(/\\([\s\S]?)/g)) if (!t || !C0.includes(t)) return null;
	let n = e.replace(/\\[\s\S]/g, "");
	if (/\((?!\?:|\?<id>)\?/.test(n) || /\(\*|\[:|\[\]|\[\^\]|\{,/.test(n)) return null;
	let { groups: r, alternation: i, nested: a, unbounded: o } = w0(n);
	if (a || o > 2 || t === "match" && (!e.startsWith("^https://") || r !== 1 || i) || t === "id" && r !== 0) return null;
	try {
		return new RegExp(t === "id" ? `^(?:${e})$` : e);
	} catch {
		return null;
	}
}
function E0(e) {
	if (typeof e != "string" || e.length > 500 || !e.startsWith("https://")) return !1;
	let t = e.indexOf("/", 8), n = e.indexOf("{id}"), r = e.indexOf("#");
	return t !== -1 && n > t && (r === -1 || !e.includes("{id}", r)) && x0.test(e.split("{id}").join("id"));
}
function ev(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return null;
	let t = e, n = t.name, r = t.template, i = t.aspect ?? "16/9", a = t.title ?? n;
	if (typeof n != "string" || !b0.test(n)) return null;
	let o = T0(t.match, "match"), s = T0(t.id, "id");
	return !o || !s || !E0(r) || !v0.includes(i) || typeof a != "string" || a === "" || a.length > 120 || [...a].some((e) => e.charCodeAt(0) < 32 || e.charCodeAt(0) === 127) ? null : {
		name: n,
		match: o,
		id: s,
		template: r,
		aspect: i,
		title: a
	};
}
function tv(e) {
	let t = Array.isArray(e) ? e : e && typeof e == "object" ? e.providers : null, n = [];
	for (let e of Array.isArray(t) ? t : []) {
		let t = ev(e);
		t && n.length < 20 && !n.some((e) => e.name === t.name) && n.push(t);
	}
	return n;
}
var nv = (e, t) => t !== "" && t.length <= 128 && !/^\.+$/.test(t) && e.id.test(t);
function rv(e, t) {
	if (!nv(e, t)) return null;
	try {
		return e.template.split("{id}").join(encodeURIComponent(t));
	} catch {
		return null;
	}
}
var iv = (e, t) => e.find((e) => e.name === t);
function av(e, t) {
	if (t.length > 2048) return null;
	for (let n of e) {
		let e = n.match.exec(t), r = e ? e.groups?.id ?? e[1] ?? "" : "";
		if (e && nv(n, r)) return {
			provider: n.name,
			id: r
		};
	}
	return null;
}
function ov(e, t, n = "") {
	if (n !== "" || !t || typeof t != "object") return null;
	let r = Object.entries(t).map(([e]) => e).sort(), { provider: i, id: a } = t;
	if (r.join(",") !== "id,provider" || typeof i != "string" || typeof a != "string") return null;
	let o = iv(e, i);
	return o && rv(o, a) !== null ? {
		provider: i,
		id: a
	} : null;
}
var sv = (e) => /^[A-Za-z0-9_.~-]+$/.test(e) ? e : `"${e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/\n/g, "&#10;").replace(/\r/g, "&#13;")}"`, cv = (e) => `::${_0}{provider=${sv(e.provider)} id=${sv(e.id)}}`, lv = (e) => e.aspect.replace("/", "-");
function uv(e, t) {
	for (let n of e.querySelectorAll(":scope > script[type=\"application/json\"][data-nowo-milkdown-embeds]")) if ((n.nonce || n.getAttribute("nonce") || "") === t) try {
		return tv(JSON.parse(String(n.textContent)));
	} catch {}
	return [];
}
// src/Resources/assets/src/ui/embed-dialog.ts
var dv = 0;
function fv(e, t) {
	let n = `nowo-milkdown-embed-dialog-${++dv}`, r = document.createElement("dialog");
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
function pv(e, t, n) {
	let r = document.createElement("button");
	return r.type = "submit", r.value = t, r.className = `nowo-milkdown-embed-dialog__button${n ? " nowo-milkdown-embed-dialog__button--primary" : ""}`, r.textContent = e, r;
}
function mv(e, t) {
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
async function hv(e, t, n) {
	let r = fv(e, L(t, "embed.choose")), i = document.createElement("p");
	i.textContent = L(t, "embed.choose_text", { title: n.title }), r.body.append(i);
	let a = pv(L(t, "embed.embed"), "embed", !0);
	return a.autofocus = !0, r.actions.append(a, pv(L(t, "embed.keep_link"), "link", !1)), await mv(r, () => !0) === "embed";
}
async function gv(e, t) {
	let n = fv(e, L(t, "embed.prompt")), r = n.dialog.getAttribute("aria-labelledby").replace(/-title$/, ""), i = document.createElement("label");
	i.className = "nowo-milkdown-embed-dialog__field", i.htmlFor = `${r}-url`, i.textContent = L(t, "embed.url");
	let a = document.createElement("input");
	a.type = "url", a.id = `${r}-url`, a.name = "url", a.required = !0, a.autocomplete = "off", a.spellcheck = !1, a.autofocus = !0, a.setAttribute("inputmode", "url");
	let o = document.createElement("p");
	o.id = `${r}-error`, o.className = "nowo-milkdown-embed-dialog__error", a.setAttribute("aria-describedby", o.id), n.body.append(i, a, o);
	let s = pv(L(t, "embed.cancel"), "cancel", !1);
	s.type = "button", s.dataset.close = "", n.actions.append(pv(L(t, "embed.insert"), "embed", !0), s);
	let c = null;
	return a.addEventListener("input", () => {
		o.textContent = "", a.removeAttribute("aria-invalid");
	}), await mv(n, (e) => e !== "embed" || (c = av(t.embeds, a.value.trim())) ? !0 : (o.textContent = L(t, "embed.invalid", { providers: t.embeds.map((e) => e.title).join(", ") }), a.setAttribute("aria-invalid", "true"), a.focus(), !1)) === "embed" ? c : null;
}
// src/Resources/assets/src/embed/commands.ts
var _v = (e) => e.dom.closest(".nowo-milkdown") ?? document.body;
function vv(e, t) {
	let n = e.state.schema.nodes.embed;
	if (!n) return !1;
	ea(e);
	let { $from: r } = e.state.selection;
	return e.dispatch(e.state.tr.replaceWith(r.before(), r.after(), n.create(t)).scrollIntoView()), !0;
}
async function yv(e, t) {
	await new Promise((e) => setTimeout(e));
	let n = await gv(_v(e), t);
	return !n || e.isDestroyed ? !1 : (vv(e, n), e.focus(), !0);
}
function bv(e, t, n, r, i) {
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
function xv(e) {
	return (t, n) => {
		if (!t.editable || e.embeds.length === 0) return !1;
		let r = (n.clipboardData?.getData("text/plain") ?? "").trim();
		if (r === "" || r.length > 2048 || /\s/.test(r)) return !1;
		let i = av(e.embeds, r), a = t.state.schema.marks.link;
		if (!i || !a || !t.state.selection.$from.parent.isTextblock) return !1;
		n.preventDefault();
		let o = t.state.selection.from;
		t.dispatch(t.state.tr.replaceSelectionWith(t.state.schema.text(r, [a.create({ href: r })]), !1).scrollIntoView());
		let s = iv(e.embeds, i.provider);
		return hv(_v(t), e, s).then((e) => {
			t.isDestroyed || (e && bv(t, o, o + r.length, r, i), t.focus());
		}), !0;
	};
}
// src/Resources/assets/src/icons/open.ts
var Sv = {
	picker: () => import("./chunks/icon-picker-D6TCKFv2.js"),
	catalog: () => import("./chunks/catalog-yivAzdL_.js")
};
async function Cv(e) {
	return e.catalogUrl ? (await Sv.catalog()).catalog() : [];
}
function wv(e, t) {
	let n = e.state.schema.nodes.tablerIcon;
	if (!n) return;
	let { $from: r } = e.state.selection;
	r.parent.inlineContent && !r.parent.type.spec.code && r.parent.type.contentMatch.matchType(n) || ea(e), e.dispatch(e.state.tr.replaceSelectionWith(n.create({ name: t }), !1).insertText(" ").scrollIntoView());
}
async function Tv(e, t, n = "") {
	let { open: r } = await Sv.picker();
	if (e.isDestroyed) return;
	let i = e.dom.closest(".nowo-milkdown") ?? document.body, a = e.state.selection.from, o = e.coordsAtPos(a);
	r({
		host: i,
		runtime: t,
		x: o.left,
		y: o.bottom + 4,
		query: n,
		entries: () => Cv(t),
		onPick: (t) => {
			e.focus(), a <= e.state.doc.content.size && e.state.selection.from !== a && e.dispatch(e.state.tr.setSelection(N.near(e.state.doc.resolve(a)))), t && wv(e, t);
		},
		onClose: (t) => {
			t && e.focus();
		}
	});
}
// src/Resources/assets/src/plugins/editable.ts
var Ev = /* @__PURE__ */ new WeakMap();
function ey(e, t) {
	let n = Ev.get(e);
	return n || (n = /* @__PURE__ */ new Set(), Ev.set(e, n)), n.add(t), () => n.delete(t);
}
var ty = P(() => new D({
	key: new M("nowo-editable-watch"),
	view: (e) => {
		let t = e.editable;
		return { update: (e) => {
			if (e.editable !== t) {
				t = e.editable;
				for (let t of [...Ev.get(e) ?? []]) t();
			}
		} };
	}
}));
// src/Resources/assets/src/nodes/embed.ts
function ny(e) {
	try {
		return e.get(pi.key).embeds;
	} catch {
		return [];
	}
}
function ry(e, t, n, r) {
	let i = ny(e);
	if (i.length === 0) return !1;
	let a = ov(i, r, n);
	return a ? (t.addNode(t.schema.nodes.embed, a), !0) : (t.openNode(t.schema.nodes.paragraph), t.addText(function(e, t) {
		let n = Object.entries(t ?? {}).filter(([, e]) => e != null).map(([e, t]) => `${e}=${sv(String(t))}`).join(" ");
		return `::${_0}${e ? `[${e}]` : ""}${n ? `{${n}}` : ""}`;
	}(n, r)), t.closeNode(), !0);
}
var iy = cn("embed", (e) => ({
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
			return ov(ny(e), {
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
function ay(e, t, n) {
	let r = iv(e.embeds, t), i = r ? rv(r, n) : null, a = document.createElement("div");
	a.className = `nowo-milkdown-embed${r ? ` nowo-milkdown-embed--${lv(r)}` : ""}`, a.contentEditable = "false", a.dataset.embedProvider = t, a.dataset.embedId = n, a.setAttribute("role", "group");
	let o = r?.title ?? t;
	a.setAttribute("aria-label", L(e, "embed.region", { title: o }));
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
	} else d = document.createElement("span"), d.textContent = i ? L(e, "embed.loading", { title: o }) : `${t} · ${n}`;
	if (c.append(l, d), s.append(c), r && i && !u) {
		let e = document.createElement("iframe");
		e.className = "nowo-milkdown-embed__frame", e.setAttribute("sandbox", y0), e.setAttribute("referrerpolicy", "no-referrer"), e.setAttribute("loading", "lazy"), e.setAttribute("allow", "fullscreen"), e.title = r.title, e.addEventListener("load", () => a.classList.add("nowo-milkdown-embed--loaded"), { once: !0 }), e.src = i, s.append(e);
	}
	return a.append(s), a;
}
var oy = [iy, pn(iy.node, (e) => (t) => ({
	dom: ay(e.get(pi.key), t.attrs.provider, t.attrs.id),
	ignoreMutation: () => !0
}))].flat(), sy = (e) => typeof e.name == "string" && oa(e.name) ? e.name : "div", cy = (e) => e?.type === "paragraph" && e.data?.directiveLabel === !0, ly = (e) => typeof e.value == "string" ? e.value : (e.children ?? []).map(ly).join(""), uy = cn("containerDirective", () => ({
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
			return oa(n) ? {
				name: n,
				label: "",
				attributes: aa(R(t.dataset.attributes))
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
			let r = [...t.children ?? []], i = cy(r[0]) ? ly(r.shift()) : "";
			r.length === 0 && r.push({
				type: "paragraph",
				children: []
			}), e.openNode(n, {
				name: sy(t),
				label: i,
				attributes: aa(ia(t.attributes))
			}).next(r).closeNode();
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === "containerDirective",
		runner: (e, t) => {
			e.openNode("containerDirective", void 0, {
				name: t.attrs.name,
				attributes: R(t.attrs.attributes)
			}), t.attrs.label && e.addNode("paragraph", [{
				type: "text",
				value: t.attrs.label
			}], void 0, { data: { directiveLabel: !0 } }), e.next(t.content).closeNode();
		}
	}
})), dy = cn("leafDirective", (e) => ({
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
			return oa(n) ? {
				name: n,
				label: "",
				attributes: aa(R(t.dataset.attributes))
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
			i.name === "embed" && ry(e, t, ly(i), i.attributes) || t.addNode(r, {
				name: sy(n),
				label: ly(n),
				attributes: aa(ia(n.attributes))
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
				attributes: R(t.attrs.attributes)
			});
		}
	}
})), fy = sn("textDirective", () => ({
	attrs: {
		name: { default: "mark" },
		attributes: { default: "{}" }
	},
	inclusive: !1,
	parseDOM: [{
		tag: "mark[data-directive]",
		getAttrs: (e) => {
			let t = e, n = t.dataset.directive ?? "";
			return oa(n) ? {
				name: n,
				attributes: aa(R(t.dataset.attributes))
			} : !1;
		}
	}],
	toDOM: (e) => {
		let t = R(e.attrs.attributes), n = e.attrs.name === "mark" ? da(t) : "none", r = e.attrs.name === "mark" ? ca(t) : null;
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
				name: sy(t),
				attributes: aa(ia(t.attributes))
			}), e.next(t.children), e.closeMark(n);
		}
	},
	toMarkdown: {
		match: (e) => e.type.name === "textDirective",
		runner: (e, t) => {
			e.withMark(t, "textDirective", void 0, {
				name: t.attrs.name,
				attributes: R(t.attrs.attributes)
			});
		}
	}
}));
function py(e, t, n, r, i) {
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
function my(e, t, n, r) {
	let i = t();
	if (i === void 0 || i >= e.state.doc.content.size) return;
	let a = e.state.doc.nodeAt(i);
	if (!a) return;
	let o = {
		...R(a.attrs.attributes),
		[n]: r ?? ""
	};
	r === null && delete o[n], e.dispatch(e.state.tr.setNodeMarkup(i, void 0, {
		...a.attrs,
		attributes: aa(o)
	}));
}
function hy(e, t, n, r) {
	let i = ua(t), a = document.createElement("button"), o;
	if (a.type = "button", a.className = "nowo-milkdown-directive__icon", a.setAttribute("aria-haspopup", "dialog"), a.setAttribute("aria-label", i ? L(e, "directive.callout_icon", { name: i.kind === "tabler" ? i.name : i.value }) : L(e, "directive.callout_icon_none")), a.disabled = !n.editable, i?.kind === "emoji") o = document.createElement("span"), o.className = "nowo-milkdown-directive__emoji", o.textContent = i.value;
	else if (i) {
		let t = i.name, n = () => {
			let e = document.createElement("span");
			return e.className = "nowo-milkdown-directive__icon-name", e.setAttribute("aria-hidden", "true"), e.textContent = t, e;
		};
		if ((o = hi(e, t) ?? n()) instanceof SVGElement && (!e.icons.has(t) || !e.spriteUrl)) {
			let e = o, r = () => e.replaceWith(n());
			Sv.catalog().then((e) => {
				e.hasIcon(t) || r();
			}).catch(r);
		}
	} else o = ha("mood-plus");
	return o?.setAttribute("aria-hidden", "true"), o && a.append(o), a.addEventListener("click", () => {
		if (!n.editable) return;
		let i = a.getBoundingClientRect(), o = n.dom.closest(".nowo-milkdown") ?? document.body, s = () => {
			let e = r();
			((e === void 0 ? null : n.nodeDOM(e))?.querySelector(".nowo-milkdown-directive__icon") ?? a).focus();
		};
		Sv.picker().then(({ open: a }) => a({
			host: o,
			runtime: e,
			x: i.left,
			y: i.bottom + 4,
			current: t.icon ?? null,
			emoji: !0,
			icons: gi(e),
			allowNone: !0,
			entries: () => Cv(e),
			onPick: (e) => {
				my(n, r, "icon", e), s();
			},
			onClose: (e) => {
				e && s();
			}
		}));
	}), a;
}
function gy(e, t, n, r) {
	let i = document.createElement("div");
	i.className = "nowo-milkdown-directive__header", i.contentEditable = "false";
	let a = R(t.attrs.attributes), o = t.attrs.name;
	if (o === "callout") i.append(hy(e, a, n, r), py(L(e, "directive.callout_type"), la, fa(a), (t) => L(e, `directive.callout.${t}`), (e) => my(n, r, "type", e)));
	else if (o === "details") {
		let t = document.createElement("label");
		t.className = "nowo-milkdown-directive__field";
		let o = document.createElement("span");
		o.textContent = L(e, "directive.summary");
		let s = document.createElement("input");
		s.type = "text", s.value = a.summary ?? "", s.addEventListener("change", () => my(n, r, "summary", s.value)), t.append(o, s), i.append(t);
	} else o === "align" ? i.append(py(L(e, "directive.align"), pa, sa(a), (t) => L(e, `directive.align.${t}`), (e) => my(n, r, "align", e))) : i.textContent = o;
	return i;
}
function _y(e, t, n, r) {
	let i = R(t.attrs.attributes), a = t.attrs.name;
	if (a === "details") {
		n.classList.add("nowo-md-details");
		let e = document.createElement("div");
		return e.className = "nowo-milkdown-directive__summary", e.contentEditable = "false", e.textContent = i.summary ?? (t.attrs.label || "…"), e;
	}
	if (a !== "callout") return null;
	n.classList.add("nowo-md-callout", `nowo-md-callout--${fa(i)}`);
	let o = ua(i), s = null;
	if (o?.kind === "emoji") s = document.createElement("span"), s.className = "nowo-md-callout__icon nowo-md-callout__emoji", s.setAttribute("data-emoji", o.value);
	else if (o) {
		let t = hi(e, o.name);
		if (t && (t.setAttribute("class", "nowo-md-icon nowo-md-callout__icon"), s = t, !e.icons.has(o.name) || !e.spriteUrl)) {
			let e = () => {
				t.remove(), n.classList.remove("nowo-md-callout--icon"), r.classList.remove("nowo-md-callout__body");
			};
			Sv.catalog().then((t) => {
				t.hasIcon(o.name) || e();
			}).catch(e);
		}
	}
	return s ? (s.setAttribute("aria-hidden", "true"), s.setAttribute("contenteditable", "false"), n.classList.add("nowo-md-callout--icon"), r.classList.add("nowo-md-callout__body"), s) : null;
}
var vy = [
	uy,
	pn(uy.node, (e) => (t, n, r) => {
		let i = e.get(pi.key), a = document.createElement("div"), o = document.createElement("div"), s = t, c = null, l = (e) => {
			let t = R(e.attrs.attributes), s = e.attrs.name, l = s === "align" ? ca(t) : null, u = s === "align" ? ra(t) : null;
			a.className = `nowo-milkdown-directive nowo-milkdown-directive--${s}${l ? ` nowo-milkdown-color--${l}` : ""}${u ? ` nowo-milkdown-bg--${u}` : ""}`, o.className = "nowo-milkdown-directive__content", a.dataset.directive = s, s === "callout" ? (a.dataset.type = fa(t), a.setAttribute("role", "note"), a.setAttribute("aria-label", L(i, `directive.callout.${fa(t)}`))) : s === "align" && (a.dataset.align = sa(t));
			let d = n.editable ? gy(i, e, n, r) : _y(i, e, a, o);
			c && c.remove(), (c = d) && a.insertBefore(c, o);
		};
		return a.append(o), l(t), {
			dom: a,
			contentDOM: o,
			update: (e) => e.type.name !== "containerDirective" || e.attrs.name !== t.attrs.name ? !1 : (s = e, l(e), !0),
			stopEvent: (e) => c?.contains(e.target) ?? !1,
			ignoreMutation: (e) => !o.contains(e.target),
			destroy: ey(n, () => l(s))
		};
	}),
	dy,
	pn(dy.node, (e) => (t) => {
		let n = e.get(pi.key);
		if (t.attrs.name === "file") {
			let e = va(t.attrs.label, R(t.attrs.attributes), {
				hostSchemes: n.hostSchemes,
				previewSandbox: n.previewSandbox,
				previewWrittenUrls: n.previewWrittenUrls,
				previewTypes: n.previewTypes,
				label: (e) => L(n, `file.${e}`),
				allowPreview: (e) => !n.previewFiles.has(e) && n.previewFiles.size >= n.maxPreviews ? !1 : (n.previewFiles.add(e), !0)
			});
			return e.contentEditable = "false", e.dataset.leafDirective = "file", {
				dom: e,
				ignoreMutation: () => !0,
				stopEvent: (e) => e.type === "click" && e.target.closest?.("a") !== null
			};
		}
		let r = document.createElement("div");
		r.className = "nowo-milkdown-leaf", r.contentEditable = "false", r.dataset.leafDirective = t.attrs.name, r.setAttribute("role", "group"), r.setAttribute("aria-label", L(n, "directive.block"));
		let i = R(t.attrs.attributes), a = document.createElement("strong");
		a.textContent = t.attrs.name;
		let o = document.createElement("span");
		return o.textContent = [t.attrs.label, ...Object.entries(i).map(([e, t]) => `${e}=${t}`)].filter(Boolean).join(" · "), r.append(a, o), {
			dom: r,
			ignoreMutation: () => !0
		};
	}),
	fy,
	oy
].flat();
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/factory-attributes.js
function yy(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m) {
	let h, g;
	return function(t) {
		return e.enter(r), e.enter(i), e.consume(t), e.exit(i), _;
	};
	function _(t) {
		return t === 35 ? (h = o, v(t)) : t === 46 ? (h = s, v(t)) : m && en(t) ? gt(e, _, "whitespace")(t) : !m && vt(t) ? st(e, _)(t) : t === null || O(t) || ut(t) || at(t) && t !== 45 && t !== 95 ? ie(t) : (e.enter(a), e.enter(c), e.consume(t), x);
	}
	function v(t) {
		let n = h + "Marker";
		return e.enter(a), e.enter(h), e.enter(n), e.consume(t), e.exit(n), y;
	}
	function y(t) {
		if (t === null || t === 34 || t === 35 || t === 39 || t === 46 || t === 60 || t === 61 || t === 62 || t === 96 || t === 125 || vt(t)) return n(t);
		let r = h + "Value";
		return e.enter(r), e.consume(t), b;
	}
	function b(t) {
		if (t === null || t === 34 || t === 39 || t === 60 || t === 61 || t === 62 || t === 96) return n(t);
		if (t === 35 || t === 46 || t === 125 || vt(t)) {
			let n = h + "Value";
			return e.exit(n), e.exit(h), e.exit(a), _(t);
		}
		return e.consume(t), b;
	}
	function x(t) {
		return t === null || O(t) || ut(t) || at(t) && t !== 45 && t !== 46 && t !== 58 && t !== 95 ? (e.exit(c), m && en(t) ? gt(e, S, "whitespace")(t) : !m && vt(t) ? st(e, S)(t) : S(t)) : (e.consume(t), x);
	}
	function S(t) {
		return t === 61 ? (e.enter(l), e.consume(t), e.exit(l), C) : (e.exit(a), _(t));
	}
	function C(t) {
		return t === null || t === 60 || t === 61 || t === 62 || t === 96 || t === 125 || m && O(t) ? n(t) : t === 34 || t === 39 ? (e.enter(u), e.enter(f), e.consume(t), e.exit(f), g = t, te) : m && en(t) ? gt(e, C, "whitespace")(t) : !m && vt(t) ? st(e, C)(t) : (e.enter(d), e.enter(p), e.consume(t), g = void 0, ee);
	}
	function ee(t) {
		return t === null || t === 34 || t === 39 || t === 60 || t === 61 || t === 62 || t === 96 ? n(t) : t === 125 || vt(t) ? (e.exit(p), e.exit(d), e.exit(a), _(t)) : (e.consume(t), ee);
	}
	function te(t) {
		return t === g ? (e.enter(f), e.consume(t), e.exit(f), e.exit(u), e.exit(a), re) : (e.enter(d), w(t));
	}
	function w(t) {
		return t === g ? (e.exit(d), te(t)) : t === null ? n(t) : O(t) ? m ? n(t) : st(e, w)(t) : (e.enter(p), e.consume(t), ne);
	}
	function ne(t) {
		return t === g || t === null || O(t) ? (e.exit(p), w(t)) : (e.consume(t), ne);
	}
	function re(e) {
		return e === 125 || vt(e) ? _(e) : ie(e);
	}
	function ie(a) {
		return a === 125 ? (e.enter(i), e.consume(a), e.exit(i), e.exit(r), t) : n(a);
	}
}
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/factory-label.js
function by(e, t, n, r, i, a, o) {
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
		return t === null || s > 999 || t === 91 && ++c > 32 ? n(t) : t === 93 && !c-- ? (e.exit("chunkText"), m(t)) : O(t) ? o ? n(t) : (e.consume(t), e.exit("chunkText"), d) : (e.consume(t), t === 92 ? p : f);
	}
	function p(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), s++, f) : f(t);
	}
	function m(n) {
		return e.exit(a), e.enter(i), e.consume(n), e.exit(i), e.exit(r), t;
	}
}
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/factory-name.js
function xy(e, t, n, r) {
	let i = this;
	return function(t) {
		return t === null || O(t) || at(t) || ut(t) ? n(t) : (e.enter(r), e.consume(t), a);
	};
	function a(o) {
		return o === null || O(o) || ut(o) || at(o) && o !== 45 && o !== 95 ? (e.exit(r), i.previous === 45 || i.previous === 95 ? n(o) : t(o)) : (e.consume(o), a);
	}
}
// node_modules/.pnpm/micromark-extension-directive@4.0.0/node_modules/micromark-extension-directive/lib/directive-container.js
var Sy = {
	tokenize: function(e, t, n) {
		let r = this, i = r.events[r.events.length - 1], a = i && i[1].type === "linePrefix" ? i[2].sliceSerialize(i[1], !0).length : 0, o = 0, s;
		return function(t) {
			return e.enter("directiveContainer"), e.enter("directiveContainerFence"), e.enter("directiveContainerSequence"), c(t);
		};
		function c(t) {
			return t === 58 ? (e.consume(t), o++, c) : o < 3 ? n(t) : (e.exit("directiveContainerSequence"), xy.call(r, e, l, n, "directiveContainerName")(t));
		}
		function l(t) {
			return t === 91 ? e.attempt(Cy, u, u)(t) : u(t);
		}
		function u(t) {
			return t === 123 ? e.attempt(wy, d, d)(t) : d(t);
		}
		function d(t) {
			return gt(e, f, "whitespace")(t);
		}
		function f(i) {
			return e.exit("directiveContainerFence"), i === null ? S(i) : O(i) ? r.interrupt ? t(i) : e.attempt(Ty, p, S)(i) : n(i);
		}
		function p(t) {
			return t === null ? S(t) : O(t) ? e.check(Ty, v, S)(t) : (e.enter("directiveContainerContent"), m(t));
		}
		function m(t) {
			return e.attempt({
				tokenize: C,
				partial: !0
			}, x, a ? gt(e, h, "linePrefix", a + 1) : h)(t);
		}
		function h(t) {
			return t === null ? x(t) : O(t) ? e.check(Ty, _, x)(t) : _(t);
		}
		function g(t) {
			if (t === null) {
				let n = e.exit("chunkDocument");
				return r.parser.lazy[n.start.line] = !1, x(t);
			}
			return O(t) ? e.check(Ty, y, b)(t) : (e.consume(t), g);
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
			return gt(e, function(t) {
				return e.enter("directiveContainerFence"), e.enter("directiveContainerSequence"), a(t);
			}, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
			function a(t) {
				return t === 58 ? (e.consume(t), i++, a) : i < o ? n(t) : (e.exit("directiveContainerSequence"), gt(e, s, "whitespace")(t));
			}
			function s(r) {
				return r === null || O(r) ? (e.exit("directiveContainerFence"), t(r)) : n(r);
			}
		}
	},
	concrete: !0
}, Cy = {
	tokenize: function(e, t, n) {
		return by(e, t, n, "directiveContainerLabel", "directiveContainerLabelMarker", "directiveContainerLabelString", !0);
	},
	partial: !0
}, wy = {
	tokenize: function(e, t, n) {
		return yy(e, t, n, "directiveContainerAttributes", "directiveContainerAttributesMarker", "directiveContainerAttribute", "directiveContainerAttributeId", "directiveContainerAttributeClass", "directiveContainerAttributeName", "directiveContainerAttributeInitializerMarker", "directiveContainerAttributeValueLiteral", "directiveContainerAttributeValue", "directiveContainerAttributeValueMarker", "directiveContainerAttributeValueData", !0);
	},
	partial: !0
}, Ty = {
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
}, Ey = { tokenize: function(e, t, n) {
	let r = this;
	return function(t) {
		return e.enter("directiveLeaf"), e.enter("directiveLeafSequence"), e.consume(t), i;
	};
	function i(t) {
		return t === 58 ? (e.consume(t), e.exit("directiveLeafSequence"), xy.call(r, e, a, n, "directiveLeafName")) : n(t);
	}
	function a(t) {
		return t === 91 ? e.attempt(e2, o, o)(t) : o(t);
	}
	function o(t) {
		return t === 123 ? e.attempt(t2, s, s)(t) : s(t);
	}
	function s(t) {
		return gt(e, c, "whitespace")(t);
	}
	function c(r) {
		return r === null || O(r) ? (e.exit("directiveLeaf"), t(r)) : n(r);
	}
} }, e2 = {
	tokenize: function(e, t, n) {
		return by(e, t, n, "directiveLeafLabel", "directiveLeafLabelMarker", "directiveLeafLabelString", !0);
	},
	partial: !0
}, t2 = {
	tokenize: function(e, t, n) {
		return yy(e, t, n, "directiveLeafAttributes", "directiveLeafAttributesMarker", "directiveLeafAttribute", "directiveLeafAttributeId", "directiveLeafAttributeClass", "directiveLeafAttributeName", "directiveLeafAttributeInitializerMarker", "directiveLeafAttributeValueLiteral", "directiveLeafAttributeValue", "directiveLeafAttributeValueMarker", "directiveLeafAttributeValueData", !0);
	},
	partial: !0
}, n2 = {
	tokenize: function(e, t, n) {
		let r = this;
		return function(t) {
			return e.enter("directiveText"), e.enter("directiveTextMarker"), e.consume(t), e.exit("directiveTextMarker"), xy.call(r, e, i, n, "directiveTextName");
		};
		function i(t) {
			return t === 58 ? n(t) : t === 91 ? e.attempt(r2, a, a)(t) : a(t);
		}
		function a(t) {
			return t === 123 ? e.attempt(i2, o, o)(t) : o(t);
		}
		function o(n) {
			return e.exit("directiveText"), t(n);
		}
	},
	previous: function(e) {
		return e !== 58 || this.events[this.events.length - 1][1].type === "characterEscape";
	}
}, r2 = {
	tokenize: function(e, t, n) {
		return by(e, t, n, "directiveTextLabel", "directiveTextLabelMarker", "directiveTextLabelString");
	},
	partial: !0
}, i2 = {
	tokenize: function(e, t, n) {
		return yy(e, t, n, "directiveTextAttributes", "directiveTextAttributesMarker", "directiveTextAttribute", "directiveTextAttributeId", "directiveTextAttributeClass", "directiveTextAttributeName", "directiveTextAttributeInitializerMarker", "directiveTextAttributeValueLiteral", "directiveTextAttributeValue", "directiveTextAttributeValueMarker", "directiveTextAttributeValueData");
	},
	partial: !0
}, a2 = /* @__PURE__ */ "AElig.AMP.Aacute.Acirc.Agrave.Aring.Atilde.Auml.COPY.Ccedil.ETH.Eacute.Ecirc.Egrave.Euml.GT.Iacute.Icirc.Igrave.Iuml.LT.Ntilde.Oacute.Ocirc.Ograve.Oslash.Otilde.Ouml.QUOT.REG.THORN.Uacute.Ucirc.Ugrave.Uuml.Yacute.aacute.acirc.acute.aelig.agrave.amp.aring.atilde.auml.brvbar.ccedil.cedil.cent.copy.curren.deg.divide.eacute.ecirc.egrave.eth.euml.frac12.frac14.frac34.gt.iacute.icirc.iexcl.igrave.iquest.iuml.laquo.lt.macr.micro.middot.nbsp.not.ntilde.oacute.ocirc.ograve.ordf.ordm.oslash.otilde.ouml.para.plusmn.pound.quot.raquo.reg.sect.shy.sup1.sup2.sup3.szlig.thorn.times.uacute.ucirc.ugrave.uml.uuml.yacute.yen.yuml".split("."), o2 = {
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
function s2(e) {
	let t = typeof e == "string" ? e.charCodeAt(0) : e;
	return t >= 48 && t <= 57;
}
// node_modules/.pnpm/is-hexadecimal@2.0.1/node_modules/is-hexadecimal/index.js
function c2(e) {
	let t = typeof e == "string" ? e.charCodeAt(0) : e;
	return t >= 97 && t <= 102 || t >= 65 && t <= 70 || t >= 48 && t <= 57;
}
// node_modules/.pnpm/is-alphanumerical@2.0.1/node_modules/is-alphanumerical/index.js
function l2(e) {
	return function(e) {
		let t = typeof e == "string" ? e.charCodeAt(0) : e;
		return t >= 97 && t <= 122 || t >= 65 && t <= 90;
	}(e) || s2(e);
}
// node_modules/.pnpm/parse-entities@4.0.2/node_modules/parse-entities/lib/index.js
var u2 = [
	"",
	"Named character references must be terminated by a semicolon",
	"Numeric character references must be terminated by a semicolon",
	"Named character references cannot be empty",
	"Numeric character references cannot be empty",
	"Named character references must be known",
	"Numeric character references cannot be disallowed",
	"Numeric character references cannot be outside the permissible Unicode range"
];
function d2(e, t) {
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
		let _ = "", v = "", y = "", b = u === "named" ? l2 : u === "decimal" ? s2 : c2;
		for (l--; ++l <= e.length;) {
			let t = e.charCodeAt(l);
			if (!b(t)) break;
			y += String.fromCharCode(t), u === "named" && a2.includes(y) && (_ = y, v = ft(y));
		}
		let x = e.charCodeAt(l) === 59;
		if (x) {
			l++;
			let e = u === "named" && ft(y);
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
						n === 61 ? (h(t, S), v = "") : l2(n) ? v = "" : h(t, S);
					} else h(t, S);
				}
				C = v;
			} else {
				x || h(2, S);
				let e = Number.parseInt(y, u === "hexadecimal" ? 16 : 10);
				if (f2(e)) h(7, S), C = "�";
				else if (e in o2) h(6, S), C = o2[e];
				else {
					let t = "";
					p2(e) && h(6, S), e > 65535 && (e -= 65536, t += String.fromCharCode(e >>> 10 | 55296), e = 56320 | e & 1023), C = t + String.fromCharCode(e);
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
		n.warning && (r = m(), r.column += t, r.offset += t, n.warning.call(n.warningContext || void 0, u2[e], r, e));
	}
	function g() {
		s &&= (i.push(s), n.text && n.text.call(n.textContext || void 0, s, {
			start: f,
			end: m()
		}), "");
	}
}
function f2(e) {
	return e >= 55296 && e <= 57343 || e > 1114111;
}
function p2(e) {
	return e >= 1 && e <= 8 || e === 11 || e >= 13 && e <= 31 || e >= 127 && e <= 159 || e >= 64976 && e <= 65007 || (e & 65535) == 65535 || (e & 65535) == 65534;
}
// node_modules/.pnpm/stringify-entities@4.0.4/node_modules/stringify-entities/lib/core.js
var m2 = /["&'<>`]/g, h2 = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g, g2 = /[\x01-\t\v\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g, _2 = /[|\\{}()[\]^$+*?.]/g, v2 = /* @__PURE__ */ new WeakMap();
function y2(e, t) {
	var n, r;
	return e = e.replace(t.subset ? (n = t.subset, (r = v2.get(n)) || (r = b2(n), v2.set(n, r)), r) : m2, i), t.subset || t.escapeOnly ? e : e.replace(h2, function(e, n, r) {
		return t.format((e.charCodeAt(0) - 55296) * 1024 + e.charCodeAt(1) - 56320 + 65536, r.charCodeAt(n + 2), t);
	}).replace(g2, i);
	function i(e, n, r) {
		return t.format(e.charCodeAt(0), r.charCodeAt(n + 1), t);
	}
}
function b2(e) {
	let t = [], n = -1;
	for (; ++n < e.length;) t.push(e[n].replace(_2, "\\$&"));
	return RegExp("(?:" + t.join("|") + ")", "g");
}
// node_modules/.pnpm/stringify-entities@4.0.4/node_modules/stringify-entities/lib/util/format-basic.js
function x2(e) {
	return "&#x" + e.toString(16).toUpperCase() + ";";
}
// node_modules/.pnpm/mdast-util-directive@3.2.1/node_modules/mdast-util-directive/lib/index.js
var S2 = {}.hasOwnProperty, C2 = {}, w2 = {}, T2 = /^[^\t\n\r "#'.<=>`}]+$/, E2 = /^[^\t\n\r "'<=>`}]+$/;
function e4(e) {
	let t = e || C2;
	return {
		canContainEols: ["textDirective"],
		enter: {
			directiveContainer: n4,
			directiveContainerAttributes: u4,
			directiveContainerLabel: s4,
			directiveLeaf: r4,
			directiveLeafAttributes: u4,
			directiveText: i4,
			directiveTextAttributes: u4
		},
		exit: {
			directiveContainer: x4,
			directiveContainerAttributeClass: d4,
			directiveContainerAttributeClassValue: m4,
			directiveContainerAttributeId: d4,
			directiveContainerAttributeIdValue: p4,
			directiveContainerAttributeName: g4,
			directiveContainerAttributeValue: h4,
			directiveContainerAttributeValueLiteral: f4,
			directiveContainerAttributes: _4,
			directiveContainerLabel: c4,
			directiveContainerName: o4,
			directiveContainerSequence: n,
			directiveLeaf: x4,
			directiveLeafAttributeClass: d4,
			directiveLeafAttributeClassValue: m4,
			directiveLeafAttributeId: d4,
			directiveLeafAttributeIdValue: p4,
			directiveLeafAttributeName: g4,
			directiveLeafAttributeValue: h4,
			directiveLeafAttributeValueLiteral: f4,
			directiveLeafAttributes: _4,
			directiveLeafLabel: l4,
			directiveLeafName: o4,
			directiveLeafSequence: n,
			directiveText: x4,
			directiveTextAttributeClass: d4,
			directiveTextAttributeClassValue: m4,
			directiveTextAttributeId: d4,
			directiveTextAttributeIdValue: p4,
			directiveTextAttributeName: g4,
			directiveTextAttributeValue: h4,
			directiveTextAttributeValueLiteral: f4,
			directiveTextAttributes: _4,
			directiveTextLabel: l4,
			directiveTextMarker: n,
			directiveTextName: o4
		}
	};
	function n(e) {
		if (!t.verbose) return;
		let n = this.stack[this.stack.length - 1];
		n.type === "containerDirective" || n.type === "leafDirective" || n.type;
		let r = {
			start: b4(e.start),
			end: b4(e.end)
		};
		n.data && n.data.position ? (n.type, n.data.position.closing = r) : n.data = { position: { opening: r } };
	}
}
function t4(e) {
	let t = e || w2;
	if (t.quote !== "\"" && t.quote !== "'" && t.quote !== null && t.quote !== void 0) throw Error("Invalid quote `" + t.quote + "`, expected `'` or `\"`");
	return n.peek = S4, {
		handlers: {
			containerDirective: n,
			leafDirective: n,
			textDirective: n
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
	function n(e, t, n, i) {
		let a = n.createTracker(i), o = n.enter(e.type), s;
		if (e.type === "containerDirective") {
			let t = w4((e.children || [])[0]) ? e.children.slice(1) : e.children;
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
		}(e, s ? T4(s) : 0), l = a.move(c + (e.name || "")), u = r(e, n), d = i.after.charCodeAt(0), f;
		if (e.type === "containerDirective") {
			let t = (e.children || [])[0];
			f = w4(t) ? t : void 0;
		} else f = e;
		if (f && f.children && f.children.length > 0) {
			let t = n.enter("label"), r = `${e.type}Label`, i = n.enter(r);
			l += a.move("["), l += a.move(n.containerPhrasing(f, {
				...a.current(),
				before: l,
				after: "]"
			})), l += a.move("]"), i(), t();
		} else u || d !== 45 && d !== 58 && d !== 95 && (at(d) || ut(d)) || (l += a.move("[]"));
		return l += a.move(u || (d === 123 ? "{}" : "")), e.type === "containerDirective" && (s && (l += a.move("\n" + s)), l += a.move("\n" + c)), o(), l;
	}
	function r(e, n) {
		let r = e.attributes || {}, a = [], o, s, c, l;
		for (l in r) if (S2.call(r, l) && r[l] !== void 0 && r[l] !== null) {
			let u = C4(String(r[l]));
			if (l === "id") c = t.preferShortcut !== !1 && T2.test(u) ? "#" + u : i("id", u, e, n);
			else if (l === "class") {
				let r = u.split(/[\t\n\r ]+/), a = [], c = [];
				for (let e of r) (t.preferShortcut !== !1 && T2.test(e) ? c : a).push(e);
				o = a.length > 0 ? i("class", a.join(" "), e, n) : "", s = c.length > 0 ? "." + c.join(".") : "";
			} else a.push(i(l, u, e, n));
		}
		return o && a.unshift(o), s && a.unshift(s), c && a.unshift(c), a.length > 0 ? "{" + a.join(" ") + "}" : "";
	}
	function i(e, n, r, i) {
		if (t.collapseEmptyAttributes !== !1 && !n) return e;
		if (t.preferUnquoted && E2.test(n)) return e + "=" + n;
		let a = t.quote || i.options.quote || "\"", o = a === "\"" ? "'" : "\"", c = t.quoteSmart && s(n, a) > s(n, o) ? o : a, l = r.type === "textDirective" ? [c] : [
			c,
			"\n",
			"\r"
		];
		return e + "=" + c + function(e, t) {
			return y2(e, Object.assign({ format: x2 }, t));
		}(n, { subset: l }) + c;
	}
}
function n4(e) {
	a4.call(this, "containerDirective", e);
}
function r4(e) {
	a4.call(this, "leafDirective", e);
}
function i4(e) {
	a4.call(this, "textDirective", e);
}
function a4(e, t) {
	this.enter({
		type: e,
		name: "",
		attributes: {},
		children: []
	}, t);
}
function o4(e) {
	let t = this.stack[this.stack.length - 1];
	t.type === "containerDirective" || t.type === "leafDirective" || t.type, t.name = this.sliceSerialize(e), v4(t, e);
}
function s4(e) {
	this.enter({
		type: "paragraph",
		data: { directiveLabel: !0 },
		children: []
	}, e);
}
function c4(e) {
	this.exit(e);
	let t = this.stack[this.stack.length - 1];
	t.type, v4(t, e);
}
function l4(e) {
	let t = this.stack[this.stack.length - 1];
	t.type === "leafDirective" || t.type, v4(t, e);
}
function u4() {
	let e = this.stack[this.stack.length - 1];
	e.type === "containerDirective" || e.type === "leafDirective" || e.type, e.data && e.data.position && (this.data.directiveAttributePositions = {}), this.data.directiveAttributes = [], this.buffer();
}
function d4(e) {
	let t = this.data.directiveAttributePositions;
	if (t) {
		let n = this.data.directiveAttributes, r = n[n.length - 1];
		t[r[0]] = {
			start: b4(e.start),
			end: b4(e.end)
		};
	}
}
function f4(e) {
	y4(this, e);
}
function p4(e) {
	this.data.directiveAttributes.push(["id", d2(this.sliceSerialize(e), { attribute: !0 })]);
}
function m4(e) {
	this.data.directiveAttributes.push(["class", d2(this.sliceSerialize(e), { attribute: !0 })]);
}
function h4(e) {
	let t = this.data.directiveAttributes, n = t[t.length - 1];
	n[1] = d2(this.sliceSerialize(e), { attribute: !0 }), y4(this, e);
}
function g4(e) {
	let t = this.data.directiveAttributes, n = this.sliceSerialize(e);
	t.push([n, ""]);
	let r = this.data.directiveAttributePositions;
	r && (r[n] = {
		start: b4(e.start),
		end: b4(e.end)
	});
}
function _4(e) {
	let t = this.data.directiveAttributes, n = {};
	for (let e of t) e[0] === "class" && n.class ? n.class += " " + e[1] : n[e[0]] = e[1];
	let r = this.data.directiveAttributePositions;
	this.data.directiveAttributePositions = void 0, this.data.directiveAttributes = void 0, this.resume();
	let i = this.stack[this.stack.length - 1];
	i.type === "containerDirective" || i.type === "leafDirective" || i.type, i.attributes = n, r && (i.data && i.data.position, i.data.position.attributes = r), v4(i, e);
}
function v4(e, t) {
	if (e.data && e.data.position) {
		let { opening: n } = e.data.position;
		n.end = b4(t.end);
	}
}
function y4(e, t) {
	let n = e.data.directiveAttributePositions;
	if (n) {
		let r = e.data.directiveAttributes, i = n[r[r.length - 1][0]];
		i.end = b4(t.end);
	}
}
function b4(e) {
	return {
		line: e.line,
		column: e.column,
		offset: e.offset
	};
}
function x4(e) {
	this.exit(e);
}
function S4() {
	return ":";
}
function C4(e) {
	let t = [], n = 0, r = e.indexOf("&");
	for (; r !== -1;) {
		let i = e.charCodeAt(r + 1);
		(i === 35 || tt(i)) && (t.push(e.slice(n, r), "&#x26;"), n = r + 1), r = e.indexOf("&", r + 1);
	}
	return t.push(e.slice(n)), t.join("");
}
function w4(e) {
	return !!(e && e.type === "paragraph" && e.data && e.data.directiveLabel);
}
function T4(e) {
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
var E4 = "nowoHeadingId", e3 = "nowoHeadingIdLiteral", t3 = RegExp(`(?<![ \\t])[ \\t]+\\{#(${Ta})\\}$`, "u");
function n3(e, t) {
	let n = e.children ?? [], r = n[n.length - 1];
	if (!r || r.type !== "text" || typeof r.value != "string") return;
	let i = t3.exec(r.value);
	if (!i) return;
	let a = r.position, o = a?.start?.offset, s = a?.end?.offset;
	if (t !== null && typeof o == "number" && typeof s == "number") {
		let e = t.slice(o, s), n = t3.exec(e);
		if (!n || n[1] !== i[1]) return;
	}
	let c = wa(i[1]);
	c !== "" && (r.value = r.value.slice(0, i.index), r.value === "" && n.pop(), e.data = {
		...e.data ?? {},
		nowoHeadingId: c
	});
}
function r3(e) {
	return e.type === "text" || e.type === "inlineCode" ? typeof e.value == "string" ? e.value : "" : (e.children ?? []).map(r3).join("");
}
function i3(e) {
	let t = [], n = (e) => {
		t.length >= 1e3 || (e.type === "heading" ? t.push(e) : e.type !== "code" && e.type !== "html" && e.children?.forEach(n));
	};
	n(e);
	let r = Ea(t.map((e) => ({
		text: r3(e),
		explicit: String(e.data?.nowoHeadingId ?? "")
	})));
	t.forEach((e, t) => {
		e.data = {
			...e.data ?? {},
			nowoResolvedId: r[t]
		};
	});
}
var a3 = {
	[E4]: Object.assign((e) => {
		let t = wa(e.id);
		return t ? ` {#${t}}` : "";
	}, { peek: () => " " }),
	[e3]: Object.assign((e) => typeof e.value == "string" ? e.value : "", { peek: () => " " })
};
function o3(e) {
	let t = t3.exec(e);
	if (!t) return null;
	let n = e.slice(t.index);
	return [e.slice(0, t.index), n.replace("{#", "\\{#")];
}
// src/Resources/assets/src/dialect/remark-dialect.ts
var s3 = /* @__PURE__ */ new Set([
	"code",
	"inlineCode",
	"link",
	"linkReference",
	"html",
	"math",
	"inlineMath",
	"definition"
]), c3 = "[A-Za-z][\\w-]*[\\[{]", l3 = [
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
		after: c3,
		inConstruct: ["phrasing"]
	},
	{
		atBreak: !0,
		character: ":",
		after: c3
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
], u3 = (e) => e.type === "textDirective" && (e.children?.length ?? 0) === 0 && Object.keys(e.attributes ?? {}).length === 0;
function d3(e) {
	if (!e.children || s3.has(e.type)) return;
	let t = [];
	for (let n of e.children) {
		let e = u3(n) ? {
			type: "text",
			value: `:${n.name ?? ""}`
		} : n, r = t[t.length - 1];
		e.type === "text" && r?.type === "text" ? r.value = `${r.value ?? ""}${e.value ?? ""}` : t.push(e.type === "text" ? { ...e } : e);
	}
	let n = [];
	for (let e of t) e.type === "text" && typeof e.value == "string" ? n.push(...fi(e.value)) : (d3(e), n.push(e));
	e.children = n;
}
var f3 = /^ {0,3}(`{3,}|~{3,})/;
function p3(e, t) {
	let n = null;
	return e.split("\n").map((e) => {
		let r = f3.exec(e);
		return n === null ? r ? (n = r[1], e) : t(e) : (r && r[1][0] === n[0] && r[1].length >= n.length && e.trim() === r[1] && (n = null), e);
	}).join("\n");
}
var m3 = (e) => p3(e, (e) => e.replace(/^( {0,3}:{3,}) *(\{)/, "$1align$2")), h3 = (e) => p3(e, (e) => e.replace(/^( {0,3}:{3,})align\{/, "$1 {")), g3 = (e) => p3(e, (e) => e.replace(/^((?:[ \t]*>)*[ \t]*(?:(?:[*+-]|\d+[.)])[ \t]+(?:\[[ xX]\][ \t]+)?)?)<br \/>[ \t]*$/, (e, t) => t.trimEnd())).replace(/\n{3,}/g, "\n\n");
function _3() {
	let e = this.data(), t = this.parser, n = null;
	t && (this.parser = (e, r) => (n = m3(e), t(n, r)));
	let r = this.compiler;
	r && (this.compiler = (e, t) => {
		let n = r(e, t);
		return typeof n == "string" ? g3(h3(n)) : n;
	});
	let i = (t, n) => {
		(e[t] ??= []).push(n);
	}, a = t4();
	return i("micromarkExtensions", {
		text: { 58: n2 },
		flow: { 58: [Sy, Ey] }
	}), i("fromMarkdownExtensions", e4()), i("toMarkdownExtensions", {
		...a,
		unsafe: l3,
		handlers: {
			...a.handlers,
			wikiRef: (e) => di.wikiRef(e),
			mention: (e) => di.mention(e),
			tablerIcon: (e) => di.tablerIcon(e),
			nowoEmbed: (e) => cv(e),
			...a3
		}
	}), (e, t) => {
		let r = n ?? (typeof t?.value == "string" ? m3(t.value) : null);
		n = null, function(e, t) {
			let n = (e) => {
				e.type === "heading" ? n3(e, t) : e.type !== "code" && e.type !== "html" && e.children?.forEach(n);
			};
			n(e);
		}(e, r), d3(e), i3(e);
	};
}
// src/Resources/assets/src/nodes/inline-refs.ts
function v3(e, t) {
	let n = yi(t);
	if (!n) return e;
	let r = e.indexOf("#");
	return `${r === -1 ? e : e.slice(0, r)}#${to}${n}`;
}
var y3 = ln("nowoDialect", () => _3), b3 = cn("wikiRef", () => ({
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
			let t = e, n = t.dataset.wikiRef ?? "", r = t.dataset.anchor ?? "", i = yi(r);
			return mi(n) && (r === "" || i !== "") ? {
				pageId: n,
				anchor: i
			} : !1;
		}
	}],
	toDOM: (e) => [
		"a",
		{
			"data-wiki-ref": e.attrs.pageId,
			"data-anchor": yi(e.attrs.anchor)
		},
		`[[wiki:${e.attrs.pageId}]]`
	],
	parseMarkdown: {
		match: ({ type: e }) => e === "wikiRef",
		runner: (e, t, n) => {
			e.addNode(n, {
				pageId: t.pageId,
				anchor: yi(t.anchor)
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
})), x3 = pn(b3.node, (e) => (t) => {
	let n = e.get(pi.key), r = document.createElement("a");
	r.className = "nowo-milkdown-ref", r.contentEditable = "false", r.dataset.wikiRef = t.attrs.pageId;
	let i = yi(t.attrs.anchor);
	i && (r.dataset.anchor = i);
	let a = hi(n, "file-text");
	a && r.append(a);
	let o = document.createElement("span");
	return o.className = "nowo-milkdown-ref__label", o.textContent = L(n, "ref.loading"), r.append(o), n.resolvePage(t.attrs.pageId).then((e) => {
		if (e.visible) {
			let a = i ? n.sectionText?.(t.attrs.pageId, i) : void 0;
			o.textContent = e.title + (i ? ` › ${a || `#${i}`}` : ""), e.url && (r.href = v3(e.url, i));
		} else r.classList.add("nowo-milkdown-ref--hidden"), o.textContent = L(n, "ref.hidden"), r.removeAttribute("href");
	}), {
		dom: r,
		ignoreMutation: () => !0
	};
}), S3 = cn("mention", () => ({
	group: "inline",
	inline: !0,
	atom: !0,
	selectable: !0,
	attrs: { handle: { default: "" } },
	parseDOM: [{
		tag: "span[data-mention]",
		getAttrs: (e) => {
			let t = e.dataset.mention ?? "";
			return _i(t) ? { handle: t } : !1;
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
})), C3 = pn(S3.node, (e) => (t) => {
	let n = e.get(pi.key), r = String(t.attrs.handle), i = document.createElement("span");
	return i.className = "nowo-milkdown-mention", i.dataset.mention = r, i.title = `@${r}`, i.textContent = `@${r}`, n.resolveUser(r).then((e) => {
		e && (i.textContent = e);
	}), {
		dom: i,
		ignoreMutation: () => !0
	};
}), w3 = cn("tablerIcon", () => ({
	group: "inline",
	inline: !0,
	atom: !0,
	selectable: !0,
	attrs: { name: { default: "" } },
	parseDOM: [{
		tag: "span[data-tabler]",
		getAttrs: (e) => {
			let t = e.dataset.tabler ?? "";
			return ui(t) ? { name: t } : !1;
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
})), T3 = [
	y3,
	b3,
	x3,
	S3,
	w3,
	pn(w3.node, (e) => (t) => {
		let n = e.get(pi.key), r = document.createElement("span");
		r.className = "nowo-milkdown-tabler", r.dataset.tabler = t.attrs.name;
		let i = String(t.attrs.name), a = () => {
			r.replaceChildren(), r.removeAttribute("role"), r.removeAttribute("aria-label"), r.classList.add("nowo-milkdown-tabler--unknown"), r.title = L(n, "icon.unknown"), r.textContent = `:tabler-${i}:`;
		}, o = hi(n, i);
		return o ? (r.setAttribute("role", "img"), r.setAttribute("aria-label", i), r.append(o), n.icons.has(i) && n.spriteUrl || Sv.catalog().then((e) => {
			e.hasIcon(i) || a();
		}).catch(a)) : a(), {
			dom: r,
			ignoreMutation: () => !0
		};
	})
].flat(), E3 = pn(dr.node, (e) => (t, n, r) => {
	let i = e.get(pi.key), a = document.createElement("li"), o = (e) => e.attrs.checked !== null && e.attrs.checked !== void 0;
	if (!o(t)) return {
		dom: a,
		contentDOM: a,
		update: (e) => e.type === t.type && !o(e)
	};
	a.className = "nowo-milkdown-task", a.dataset.itemType = "task";
	let s = document.createElement("input");
	s.type = "checkbox", s.className = "nowo-milkdown-task__box", s.setAttribute("aria-label", L(i, "task.toggle")), s.contentEditable = "false";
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
	let d = ey(n, u);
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
}), e6 = [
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
], t6 = (e) => !!(e.getAttribute("aria-label") || e.getAttribute("aria-labelledby") || e.getAttribute("title") || e.textContent?.trim());
function n6(e, t) {
	let n = 0;
	for (let [r, i] of e6) e.querySelectorAll(r).forEach((e) => {
		e.getAttribute("aria-label") || e.textContent?.trim() || (e.setAttribute("aria-label", L(t, i)), e.tagName !== "BUTTON" && e.tagName !== "INPUT" && !e.getAttribute("role") && e.setAttribute("role", "button"), n++);
	});
	return e.querySelectorAll("button, [role=\"button\"]").forEach((e) => {
		t6(e) || (e.setAttribute("aria-label", L(t, "editor.button")), n++);
	}), n;
}
function r6(e, t) {
	n6(e, t);
	let n = !1, r = new MutationObserver(() => {
		n || (n = !0, queueMicrotask(() => {
			n = !1, n6(e, t);
		}));
	});
	return r.observe(e, {
		childList: !0,
		subtree: !0
	}), () => r.disconnect();
}
// src/Resources/assets/src/triggers.ts
var i6 = async (e, t) => {
	let n = await fetch(e, {
		signal: t,
		credentials: "same-origin",
		headers: { Accept: "application/json" }
	});
	if (!n.ok) throw Error(`${n.status}`);
	return n.json();
}, a6 = (e, t) => `${e}${e.includes("?") ? "&" : "?"}q=${encodeURIComponent(t)}`;
async function o6(e, t, n, r) {
	let i = await e(a6(t, n), r);
	return Array.isArray(i) ? i.filter((e) => !!e && typeof e == "object" && typeof e.id == "string" && typeof e.label == "string").slice(0, 10) : [];
}
function s6(e, t, n, r) {
	n && e.dispatch(e.state.tr.replaceWith(t.from, t.to, n.create(r)).insertText(" ").scrollIntoView());
}
var c6 = "__browse_icons", l6 = (e) => e !== "" && !/^[\x20-\x7e]*$/.test(e) && [...e].length <= 8;
function u6(e, t) {
	let { options: n, runtime: r, remember: i } = t, a = t.fetcher ?? i6, o = [], s = n.suggestions["[["], c = n.suggestions["@"], l = n.suggestions[":"];
	if (s && !n.features.includes("link_picker") && o.push({
		name: "page",
		match: /\[\[([^\]\n]{0,60})$/,
		source: async (e, t) => (await o6(a, s, e, t)).filter((e) => mi(e.id)).map((e) => (i({
			id: e.id,
			title: e.label,
			url: bi(e.url),
			visible: !0
		}), {
			id: e.id,
			label: e.label,
			hint: e.hint,
			icon: "file-text"
		})),
		apply: (e, t, n) => s6(e, t, e.state.schema.nodes.wikiRef, {
			pageId: n.id,
			anchor: ""
		})
	}), c && o.push({
		name: "mention",
		match: /(?:^|[\s(])@([\w.-]{0,30})$/,
		lead: (e) => +!e[0].startsWith("@"),
		source: async (e, n) => (await o6(a, c, e, n)).filter((e) => _i(e.id)).map((e) => (t.rememberUser?.(e.id, e.label), {
			id: e.id,
			label: e.label,
			hint: e.hint ?? `@${e.id}`
		})),
		apply: (e, t, n) => s6(e, t, e.state.schema.nodes.mention, { handle: n.id })
	}), l || n.icons.length > 0 || r.catalogUrl) {
		let e = gi(r) ? [{
			id: c6,
			label: L(r, "icon.browse"),
			glyph: "search"
		}] : [];
		o.push({
			name: "icon",
			match: /(?:^|[\s(]):([a-z0-9_+-]{0,30})$/,
			lead: (e) => +!e[0].startsWith(":"),
			source: async (t, i) => {
				let o = t.toLowerCase();
				if (l) return [...(await o6(a, l, t, i)).map((e) => e.id.startsWith("tabler-") && r.icons.has(e.id.slice(7)) ? {
					id: e.id,
					label: e.label,
					hint: e.hint,
					icon: e.id.slice(7)
				} : l6(e.id) ? {
					id: e.id,
					label: e.label,
					hint: e.hint,
					emoji: e.id
				} : null).filter((e) => e !== null).slice(0, 10 - e.length), ...e];
				let s = io.filter(([e]) => e.includes(o)).slice(0, 4).map(([e, t]) => ({
					id: t,
					label: e,
					emoji: t
				})), c = ao(n.icons, await Cv(r));
				return [
					...ro(c, o, 10 - s.length - e.length).names.map((e) => ({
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
					e.dispatch(e.state.tr.delete(t.from, t.to)), Tv(e, r, n);
				} else n.id.startsWith("tabler-") && ui(n.id.slice(7)) ? s6(e, t, e.state.schema.nodes.tablerIcon, { name: n.id.slice(7) }) : e.dispatch(e.state.tr.insertText(n.id, t.from, t.to).scrollIntoView());
			}
		});
	}
	if (n.features.includes("slash_menu")) {
		let t = d6(e, n, r);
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
function d6(e, t, n) {
	let r = (e) => e.state.schema.nodes, i = (e) => (t) => {
		e(t);
	}, a = (e, t) => ({
		item: {
			id: e,
			label: L(n, `slash.${e}`),
			...n.menuIcons ? { glyph: ma(e) } : {}
		},
		run: t
	}), o = (e, t) => i((n) => ot(r(n)[e], t)(n.state, n.dispatch)), s = (e) => (t) => t.dispatch(t.state.tr.insertText(e)), c = (e, t) => i((n) => St(r(n).containerDirective, {
		name: e,
		label: "",
		attributes: aa(t)
	})(n.state, n.dispatch)), l = [
		a("text", o("paragraph")),
		a("h1", o("heading", { level: 1 })),
		a("h2", o("heading", { level: 2 })),
		a("h3", o("heading", { level: 3 })),
		a("bullet_list", i((e) => no(r(e).bullet_list)(e.state, e.dispatch))),
		a("ordered_list", i((e) => no(r(e).ordered_list)(e.state, e.dispatch))),
		a("task_list", (e) => {
			if (!no(r(e).bullet_list)(e.state, e.dispatch)) return;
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
		a("quote", i((e) => St(r(e).blockquote)(e.state, e.dispatch))),
		a("code", o("code_block", { language: "" })),
		a("table", () => e.get(A).call(f.key, {
			row: 3,
			col: 3
		})),
		a("divider", (e) => e.dispatch(e.state.tr.replaceSelectionWith(r(e).hr.create()).scrollIntoView())),
		a("callout", c("callout", { type: "info" })),
		a("details", c("details", { summary: L(n, "directive.summary") }))
	];
	t.features.includes("mermaid") && l.push(a("mermaid", o("code_block", { language: "mermaid" }))), t.features.includes("math") && l.push(a("math", o("code_block", { language: "LaTeX" }))), t.suggestions["[["] && l.push(a("page_link", t.features.includes("link_picker") ? (e) => n.openLinkPicker ? n.openLinkPicker(e, { tab: "page" }) : s("[[")(e) : s("[["))), t.suggestions["@"] && l.push(a("mention", s("@")));
	let u = n.pickFiles;
	if (u && l.push(a("file", (e) => u(e))), gi(n) ? l.push(a("icon", (e) => void Tv(e, n))) : t.suggestions[":"] && l.push(a("icon", s(":"))), n.embeds.length > 0 && !t.readonly && l.push(a("embed", (e) => void yv(e, n))), u && t.features.includes("file_cards")) for (let e of [
		"link",
		"icon",
		"preview"
	]) l.push(a(`file_${e}`, (t) => u(t, e)));
	return l;
}
// src/Resources/assets/src/upload.ts
var f6 = /^[a-z0-9][a-z0-9!#$&^_.+-]{0,63}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/i, p6 = class extends Error {
	key;
	constructor(e) {
		super(e), this.key = e;
	}
};
function m6(e, t) {
	let n = e.name.toLowerCase();
	return t.some((t) => {
		let r = t.toLowerCase();
		return r.startsWith(".") ? n.endsWith(r) : r.endsWith("/*") ? e.type.startsWith(r.slice(0, -1)) : e.type === r;
	});
}
function h6(e, t) {
	if (t.maxSize > 0 && e.size > t.maxSize) throw new p6("upload.too_large");
	if (t.accept.length !== 0 && !m6(e, t.accept)) throw new p6("upload.type");
}
function g6(e, t = {}) {
	return Ti(e, t) || bi(e).replace(/["'<>`{}\s\\]/g, (e) => e === "'" ? "%27" : encodeURIComponent(e));
}
function _6(e, t, n) {
	return e.kind === "image" || e.kind === "file" ? e.kind : e.image === !0 ? "image" : e.image === !1 || n.acceptImages?.length && !m6(t, n.acceptImages) ? "file" : t.type.startsWith("image/") ? "image" : "file";
}
function v6(e, t, n) {
	let r = e && typeof e == "object" && !Array.isArray(e) ? e : {}, i = bi(r.url) || Ti(r.url, n.hostSchemes ?? {}) || "";
	if (!i) return null;
	let a = Ca(typeof r.name == "string" && r.name.trim() !== "" ? r.name : t.name);
	return {
		url: i,
		name: a,
		size: typeof r.size == "number" && Number.isSafeInteger(r.size) && r.size >= 0 ? r.size : t.size,
		type: typeof r.type == "string" && f6.test(r.type) ? r.type.toLowerCase() : f6.test(t.type) ? t.type.toLowerCase() : "",
		kind: _6(r, t, n),
		alt: typeof r.alt == "string" ? r.alt.trim() === "" ? "" : Ca(r.alt) : a.replace(/\.[^.]+$/, "")
	};
}
function y6(e, t, n, r = () => new XMLHttpRequest()) {
	return new Promise((i, a) => {
		let o = r();
		o.open("POST", t.url), o.withCredentials = !0, o.setRequestHeader("Accept", "application/json"), t.csrfToken && o.setRequestHeader("X-CSRF-Token", t.csrfToken), o.upload.addEventListener("progress", (e) => {
			e.lengthComputable && e.total > 0 && n(Math.round(e.loaded / e.total * 100));
		}), o.addEventListener("error", () => a(new p6("upload.failed"))), o.addEventListener("load", () => {
			if (o.status < 200 || o.status >= 300) {
				a(new p6(o.status === 413 ? "upload.too_large" : o.status === 415 ? "upload.type" : "upload.failed"));
				return;
			}
			let n;
			try {
				n = JSON.parse(o.responseText);
			} catch {
				n = {};
			}
			let r = v6(n, e, t);
			r ? i(r) : a(new p6("upload.failed"));
		});
		let s = new FormData();
		s.append("file", e, e.name), o.send(s);
	});
}
function b6(e, t, n = !1, r = "card", i = {}) {
	if (t.kind === "image" && e.nodes.image) return e.nodes.image.create({
		src: t.url,
		alt: t.alt,
		title: ""
	});
	let a = g6(t.url, i);
	if (n && a && e.nodes.leafDirective) {
		let n = {
			href: a,
			size: String(t.size)
		};
		return t.type && (n.type = t.type), (r === "link" || r === "icon" || r === "preview") && (n.view = r), e.nodes.leafDirective.create({
			name: "file",
			label: t.name,
			attributes: aa(n)
		});
	}
	let o = e.marks.link;
	return o ? e.text(t.name, [o.create({
		href: t.url,
		title: null
	})]) : e.text(t.name);
}
async function x6(e, t, n, r, i, a = y6, o = () => void 0, s = "card") {
	try {
		h6(e, t), n("upload.uploading", {
			name: e.name,
			percent: 0
		}), o(0);
		let c = b6(r, await a(e, t, (t) => {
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
		let r = t instanceof p6 ? t.key : "upload.failed";
		return n(r, { name: e.name }, !0), {
			node: null,
			error: r
		};
	}
}
// src/Resources/assets/src/plugins/file-drop.ts
var S6 = new M("nowo-milkdown-file-drop"), C6 = 0, w6 = (e) => !!e && ((e.files?.length ?? 0) > 0 || Array.from(e.types ?? []).includes("Files"));
function T6(e, t) {
	let n = document.createElement("span");
	n.className = "nowo-milkdown-upload", n.contentEditable = "false", n.dataset.state = "waiting", n.setAttribute("aria-hidden", "true");
	let r = document.createElement("span");
	r.className = "nowo-milkdown-upload__name", r.textContent = t;
	let i = document.createElement("span");
	return i.className = "nowo-milkdown-upload__progress", i.textContent = L(e, "upload.waiting"), n.append(r, i), n;
}
function E6(e) {
	let { runtime: t, announce: n } = e, r = /* @__PURE__ */ new Map(), i = new D({
		key: S6,
		state: {
			init: () => rn.empty,
			apply(e, n) {
				let i = n.map(e.mapping, e.doc), a = e.getMeta(S6);
				if (!a) return i;
				a.add && (i = i.add(e.doc, a.add.map((e) => {
					let n = T6(t, e.name);
					return r.set(e.id, n), ye.widget(e.pos, n, {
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
					i = i.add(e.doc, [ye.widget(n, u, {
						id: t,
						side: -1e3 + l,
						ignoreSelection: !0,
						stopEvent: () => !0
					})]);
				}
				return i;
			}
		},
		props: { decorations: (e) => S6.getState(e) }
	}), a = null, o = (e) => {
		a && !a.isDestroyed && a.dispatch(a.state.tr.setMeta(S6, { dismiss: e }));
	}, s = (e, n) => {
		let r = document.createElement("span");
		r.className = "nowo-milkdown-upload nowo-milkdown-upload--error", r.contentEditable = "false", r.dataset.state = "error";
		let i = document.createElement("span");
		i.className = "nowo-milkdown-upload__message", i.textContent = e;
		let o = document.createElement("button");
		return o.type = "button", o.className = "nowo-milkdown-upload__dismiss", o.setAttribute("aria-label", L(t, "upload.dismiss")), o.textContent = "×", o.addEventListener("click", (e) => {
			e.preventDefault(), n(), a?.focus();
		}), r.append(i, o), r;
	}, c = (e, t) => {
		let n = S6.getState(e)?.find(void 0, void 0, (e) => e.id === t) ?? [];
		return n.length ? n[0].from : null;
	};
	async function l(i, o, s, l = "card") {
		a = i;
		let u = e.upload;
		if (!u || !o.length) return;
		let d = o.map((e, t) => ({
			file: e,
			index: t,
			id: ++C6
		}));
		i.dispatch(i.state.tr.setMeta(S6, { add: d.map((e) => ({
			id: e.id,
			pos: s,
			name: e.file.name,
			index: e.index
		})) }));
		for (let a of d) {
			let o = r.get(a.id), { node: s, error: d } = await x6(a.file, u, n, i.state.schema, e.cards, e.send, (e) => {
				o && (o.dataset.state = "uploading", o.lastElementChild.textContent = `${e}%`);
			}, l);
			if (i.isDestroyed) return;
			let f = c(i.state, a.id);
			if (f === null) continue;
			let p = i.state.tr;
			d === null ? (p.setMeta(S6, { remove: a.id }), s && p.replaceRangeWith(f, f, s)) : p.setMeta(S6, { error: {
				id: a.id,
				pos: f,
				index: a.index,
				message: L(t, d, { name: a.file.name })
			} }), i.dispatch(p);
		}
	}
	let u = () => (n("upload.off", {}), !0);
	return {
		plugin: i,
		props: {
			handleDOMEvents: {
				dragover: (t, n) => (!t.editable || !e.upload) && w6(n.dataTransfer) ? (n.preventDefault(), !0) : !1,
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
var eb = new M("nowo-milkdown-insert-button");
function tb(e) {
	let { selection: t } = e.state;
	if (!t.empty || !(t instanceof N)) return null;
	let n = t.$from;
	return n.depth !== 1 || n.parent.type.name !== "paragraph" || n.parent.content.size !== 0 ? null : n.before(1);
}
var nb = class {
	view;
	button;
	host;
	target = null;
	constructor(e, t) {
		this.view = e, this.host = e.dom.closest(".nowo-milkdown") ?? document.body, this.button = document.createElement("button"), this.button.type = "button", this.button.tabIndex = -1, this.button.className = "nowo-milkdown-insert-button", this.button.setAttribute("aria-label", L(t, "insert.button")), this.button.textContent = "+", this.button.hidden = !0, this.button.addEventListener("mousedown", (e) => e.preventDefault()), this.button.addEventListener("click", () => this.insert()), this.host.append(this.button), e.dom.addEventListener("focus", this.refresh), e.dom.addEventListener("blur", this.refresh), this.update(e);
	}
	update(e) {
		this.target = e.editable && e.hasFocus() ? tb(e) : null;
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
		e.dispatch(e.state.tr.setSelection(N.create(e.state.doc, t)).insertText("/", t).scrollIntoView());
	}
	refresh = () => this.update(this.view);
	destroy() {
		this.view.dom.removeEventListener("focus", this.refresh), this.view.dom.removeEventListener("blur", this.refresh), this.button.remove();
	}
}, rb = P((e) => new D({
	key: eb,
	view: (t) => new nb(t, e.get(pi.key))
})), ib = "stable_heading_ids", ab = [
	1,
	2,
	3,
	4,
	5,
	6
];
function ob(e, t) {
	let n = e.attrs.id;
	if (!t && typeof n == "string" && n.startsWith("nowo-h-")) return "";
	let r = wa(n);
	return e.textContent.trim() === "" ? "" : r !== "" && r !== eo(e.textContent) ? r : "";
}
var sb = (e) => to + (wa(e.attrs.id) || eo(e.textContent));
function cb(e) {
	return (t) => {
		let n = e(t), r = () => t.get(pi.key).features.has(ib);
		return {
			...n,
			parseDOM: ab.map((e) => ({
				tag: `h${e}`,
				getAttrs: (t) => ({
					level: e,
					id: r() && typeof t != "string" ? wa(t.id) : ""
				})
			})),
			toDOM: (e) => [
				`h${e.attrs.level}`,
				{
					...t.get(ir.key)(e),
					id: sb(e)
				},
				0
			],
			parseMarkdown: {
				match: ({ type: e }) => e === "heading",
				runner: (e, t, n) => {
					let i = t.data ?? {};
					e.openNode(n, {
						level: t.depth,
						id: wa(r() ? i.nowoResolvedId : i.nowoHeadingId)
					}), e.next(t.children), e.closeNode();
				}
			},
			toMarkdown: {
				match: (e) => e.type.name === "heading",
				runner: (e, t) => {
					e.openNode("heading", void 0, { depth: t.attrs.level });
					let n = t.content;
					n.lastChild?.type.name === "hardbreak" && (n = n.cut(0, n.size - n.lastChild.nodeSize));
					let i = n.lastChild, a = i && i.isText && i.marks.length === 0 ? o3(i.text ?? "") : null;
					i && a ? (e.next(n.cut(0, n.size - i.nodeSize)), a[0] !== "" && e.addNode("text", void 0, a[0]), e.addNode(e3, void 0, a[1])) : e.next(n);
					let o = ob(t, r());
					o !== "" && e.addNode(E4, void 0, void 0, { id: o }), e.closeNode();
				}
			}
		};
	};
}
// src/Resources/assets/src/editor.ts
var lb = "_nowo_milkdown_collab", ub = "_nowo_milkdown_collab_seq", db = "_nowo_milkdown_collab_epoch", fb = 0, pb = 4e3, mb = (e) => e.replace(/\r\n?/g, "\n");
function hb(e) {
	let t = e.dataset.theme;
	if (t === "dark") return !0;
	if (t === "light") return !1;
	let n = e.parentElement?.closest("[data-theme]");
	return n ? n.dataset.theme === "dark" : typeof matchMedia == "function" && matchMedia("(prefers-color-scheme: dark)").matches;
}
function gb(e) {
	let t = e.ownerDocument, n = [...t.querySelectorAll("a[href], area[href], button, input:not([type=\"hidden\"]), select, textarea, summary, iframe, audio[controls], video[controls], [contenteditable]:not([contenteditable=\"false\"]), [tabindex]")].filter((n) => !(e.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING) || Number(n.getAttribute("tabindex") ?? 0) < 0 || n.disabled ? !1 : n.getClientRects().length > 0 && t.defaultView?.getComputedStyle(n).visibility === "visible");
	for (let e of n.reverse()) if (e.focus(), t.activeElement === e) return !0;
	return !1;
}
function _b(e) {
	if (!e.id) return null;
	let t = document.querySelector(`label[for="${CSS.escape(e.id)}"]`);
	return t && !t.id && (t.id = `${e.id}_label`), t;
}
function vb(e, t) {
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
			let u = L(t, e, n);
			(r ? a : i).textContent = u, r || (a.textContent = ""), l && !r && (s = u, o = setTimeout(c, pb));
		}
	};
}
function yb(e, t, n, r = null) {
	let i = document.createElement("button");
	i.type = "button", i.className = "nowo-milkdown__action";
	let a = r ? ha(r, "nowo-milkdown__action-icon") : null;
	return a && i.append(a), i.append(t), i.addEventListener("click", n), e.append(i), i;
}
async function bb(e, t = {}) {
	let n = e.querySelector("textarea");
	if (!n) throw Error("nowo-milkdown: the widget has no textarea");
	let r = {
		...m0(e.dataset.nowoMilkdownOptions),
		...g0(e.ownerDocument),
		...t
	};
	r.hostSchemes = Ci(r.hostSchemes, r.hostUrlPatterns, r.hostUrlHosts);
	let i = xi(r.linkTitleUrl), a = n0(r.mentionDisplay === "name" ? r.userTitleUrl : null), o = {
		...vi(),
		messages: r.messages,
		spriteUrl: r.iconSpriteUrl,
		icons: new Set(r.icons),
		catalogUrl: r.iconCatalog ? f1("icons/") : null,
		menuIcons: r.menuIcons,
		resolvePage: i.resolve,
		resolveUser: a.resolve,
		features: new Set(r.features),
		colors: r.colors,
		nonce: r.nonce,
		dark: () => hb(e),
		hostSchemes: r.hostSchemes,
		previewSandbox: r.previewSandbox,
		previewWrittenUrls: r.previewWrittenUrls === !0,
		previewTypes: Si(r.previewTypes),
		maxPreviews: r.maxPreviews,
		embeds: r.embeds === void 0 ? uv(e, h0(e.ownerDocument)) : tv(r.embeds)
	};
	if (r.features.includes("link_picker") && !r.readonly) {
		let t = r.suggestions["[["], n = t && f0(t) ? t : null;
		o.linkPickerPages = n !== null, o.openLinkPicker = (t, i, a) => void import("./chunks/link-DlWZR8Wq.js").then((s) => s.openLinkPicker(t, o, {
			root: e,
			candidatesUrl: n,
			sectionsUrl: r.linkSections,
			schemes: r.linkSchemes,
			fetcher: i6
		}, i, a));
	}
	e.classList.add("nowo-milkdown"), e.dataset.theme = r.theme, e.style.setProperty("--nowo-milkdown-min-height", r.minHeight), n.hidden = !0, n.value = mb(n.value);
	let { bar: s, surface: c, status: l, announce: u } = vb(e, o);
	r.version && e.insertBefore((await import("./chunks/version-9RobAFgS.js")).versionBanner(e, r.version, o), s);
	let d = _b(n), f = n.value;
	r.upload && (r.upload.hostSchemes = r.hostSchemes);
	let p = E6({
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
	let g = new wu({
		root: c,
		defaultValue: f
	}), _ = g.editor;
	await _.remove(Cn);
	let v = r.collaboration ? await import("./chunks/collab-CCWplzXI.js") : null, y = r.features.includes("context_menu") ? await import("./chunks/context-menu-Dz0-GTzH.js") : null, b = r.features.includes("block_actions") ? await import("./chunks/block-actions-BS2PYc77.js") : null, x = r.features.includes("colors") ? await import("./chunks/colors-C1FhzA_T.js").then((e) => e.t) : null, S = r.features.includes("markdown_clipboard") ? await import("./chunks/markdown-clipboard-5pjADesQ.js") : null, C = r.comments ? await import("./chunks/comments-ZJT2MrED.js") : null, ee = null, te = null, w = r.comments ? {
		root: e,
		announce: (e, t) => u(e, t),
		yjs: () => ee,
		canCreate: r.comments.canCreate
	} : null;
	_.config((e) => {
		if (e.set(pi.key, o), e.set(cr.key, (e) => to + eo(e.textContent)), e.update(er.key, cb), e.update(Ee, (e) => ({
			...e,
			attributes: {
				...function(e, t, n) {
					let r = {
						role: "textbox",
						"aria-multiline": "true"
					};
					return t ? r["aria-labelledby"] = t : r["aria-label"] = e, n && (r["aria-readonly"] = "true"), r;
				}(r.label || L(o, "editor.label"), d?.id ?? null, r.readonly),
				id: `nowo-milkdown-${++fb}`
			}
		})), e.update(ns.key, (e) => ({
			...e,
			uploader: async () => []
		})), e.update(Ee, (e) => ({
			...e,
			handleDOMEvents: {
				...e.handleDOMEvents,
				...p.props.handleDOMEvents
			},
			handlePaste: (t, n, r, i) => p.props.handlePaste(t, n) || (e.handlePaste?.(t, n, r, i) ?? !1)
		})), S) {
			let t = S.smartPaste(S.markdownIo(e));
			e.update(Ee, (e) => ({
				...e,
				handlePaste: (n, r, i, a) => t(n, r) || (e.handlePaste?.(n, r, i, a) ?? !1),
				transformPasted: (t, n, i) => S.cleanPasted(e.transformPasted ? e.transformPasted(t, n, i) : t, r.hostSchemes)
			}));
		}
		if (o.embeds.length > 0 && !r.readonly) {
			let t = xv(o);
			e.update(Ee, (e) => ({
				...e,
				handlePaste: (n, r, i, a) => t(n, r) || (e.handlePaste?.(n, r, i, a) ?? !1)
			}));
		}
	}).use(pi).use(T3).use(vy).use(Sa).use(E3).use(ty).use(ya((e) => u6(e, {
		options: r,
		runtime: o,
		remember: i.remember,
		rememberUser: a.remember
	}))).use(xa).use(P(() => p.plugin)), r.mentionDisplay === "name" && _.use(C3);
	let ne = Object.keys(r.hostSchemes).length > 0;
	(ne || r.features.includes("image_block")) && _.use(ba), ne && _.use(ga), r.features.includes("image_block") && _.use(_a), r.features.includes("insert_button") && !r.readonly && _.use(rb);
	let re = !1, ie = !1, ae = () => void 0;
	v && _.use(v.collab).use(P(() => v.waitPlugin(() => re, () => ae()))), y && _.use(y.contextMenuPlugin), b && _.use(b.blockActionsPlugin(r.features.includes("block_drag"))), x && _.use(x.colorMenuPlugin), S && _.use(S.markdownClipboardPlugin((e, t) => u(e, {}, t, !0))), _.use((await import("./chunks/heading-ids-0h3iJxmN.js")).headingIdsPlugin), r.features.includes("stable_heading_ids") && _.use((await import("./chunks/heading-stable-ids-DvZ1_M5w.js")).stableIdsPlugin), o.openLinkPicker && _.use((await import("./chunks/link-trigger-CBu6RrxU.js")).linkTriggerPlugin), C && w && C.useComments(_, w, () => te), await e0(g, r, o);
	let oe = (e) => e;
	g.on((e) => e.markdownUpdated((e, t) => {
		let r = oe(t);
		r !== null && n.value !== r && (n.value = r, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
	})), (r.readonly || v) && g.setReadonly(!0), await g.create(), re = v !== null;
	let se = () => g.getMarkdown(), ce = () => {
		let e = oe(se());
		e !== null && (n.value = e);
	}, T = n.form;
	T?.addEventListener("submit", ce, !0), T?.addEventListener("formdata", ce, !0);
	let le = () => {
		re ? (ie = !0, c.focus({ preventScroll: !0 })) : _.action((e) => e.get(k).focus());
	};
	d?.addEventListener("click", le);
	let E = r6(c, o), ue = o.topBar ? (await import("./chunks/top-bar-B3CG_J5e.js")).watchTopBar(c, e, o.topBar, o, {
		run: (e) => _.action(e),
		focusEditor: () => _.action((e) => e.get(k).focus())
	}) : () => void 0, de = (e) => {
		if (gi(o)) {
			Tv(e, o);
			return;
		}
		let { $from: t } = e.state.selection, n = t.parent.textBetween(0, t.parentOffset, void 0, "￼");
		e.dispatch(e.state.tr.insertText(n === "" || /\s$/.test(n) ? ":" : " :")), e.focus();
	}, fe = !!(r.suggestions[":"] || gi(o));
	if (m && r.actionBarInsert.includes("file") && yb(s, L(o, "upload.button"), () => _.action((e) => h(e.get(k))), r.toolbarIcons ? "file-upload" : null), fe && !r.readonly && r.actionBarInsert.includes("icon") && yb(s, L(o, "icon.button"), () => _.action((e) => de(e.get(k))), r.toolbarIcons ? "icons" : null), r.features.includes("insert_menu") && !r.readonly) {
		let e = [];
		m && e.push({
			id: "file",
			label: L(o, "menu.insert_file"),
			run: (e) => h(e)
		}), fe && e.push({
			id: "icon",
			label: L(o, "slash.icon"),
			run: de,
			inline: !0
		}), _.action((t) => o.insert.push(...na(d6(t, r, o), e)));
	}
	s.childElementCount || s.remove();
	let pe = null, me = () => void 0, he = null;
	if (v && r.collaboration) {
		e.dataset.collab = "connecting", e.setAttribute("aria-busy", "true");
		let t = r.collaboration.topic, i = v, a = [...s.querySelectorAll("button")];
		a.forEach((e) => e.disabled = !0);
		let d = se(), p = !1;
		oe = (e) => re ? null : p && e === d ? f : e;
		let m = null, h = (e) => {
			if (!re) return;
			e.preventDefault(), e.stopImmediatePropagation();
			let t = e.submitter ?? null;
			m = {
				submitter: t,
				name: t?.name ?? "",
				value: t?.value ?? ""
			}, u("collab.save_waiting", {});
		}, y = () => {
			let e = m;
			if (m = null, !e || !T?.isConnected) return;
			let { submitter: t, name: n, value: r } = e;
			if (t?.isConnected && !t.disabled && t.form === T) {
				T.requestSubmit(t);
				return;
			}
			let i = null;
			n && (i = document.createElement("input"), i.type = "hidden", i.name = n, i.value = r, T.append(i)), T.requestSubmit(), i?.remove();
		};
		T?.addEventListener("submit", h, !0), c.setAttribute("tabindex", "-1");
		let b = () => {
			ie = !0, c.focus({ preventScroll: !0 });
		};
		c.addEventListener("pointerdown", b);
		let x = (e) => {
			e.key === "Tab" && e.shiftKey && e.type === "keydown" ? gb(c) ? e.preventDefault() : c.blur() : e.key !== "Tab" && e.key !== "Escape" && (e.stopPropagation(), e.ctrlKey || e.metaKey || e.altKey || /^F\d+$/.test(e.key) || e.preventDefault());
		}, S = [
			"keydown",
			"keypress",
			"keyup"
		];
		S.forEach((e) => c.addEventListener(e, x, !0));
		let te = () => {
			c.removeEventListener("pointerdown", b), S.forEach((e) => c.removeEventListener(e, x, !0));
		}, w = null, ne = (e) => {
			w || (w = document.createElement("div"), w.className = "nowo-milkdown__notice", w.setAttribute("role", "alert"), l.before(w)), w.textContent = L(o, e);
		}, ce = () => {
			if (e.querySelector(".nowo-milkdown__reload")) return;
			let t = document.createElement("button");
			t.type = "button", t.className = "nowo-milkdown__reload", t.textContent = L(o, "collab.reload"), t.addEventListener("click", () => i.page.reload()), l.after(t);
		}, E = n.defaultValue === "" ? f : mb(n.defaultValue), ue = v.startCollaboration(_, r.collaboration, E, {
			onStatus: (t) => {
				e.dataset.collab = t, t === "online" && (p = !1, w?.remove(), w = null), t === "standalone" ? (p = !0, l.textContent = "", ne("collab.standalone")) : u(`collab.${t}`, {});
			},
			onReloadPaused: () => {
				u("collab.reset_paused", {}), ce();
			},
			onReplaced: () => {
				e.dataset.collab = "standalone", p = !0, l.textContent = "", ne("collab.replaced"), ce();
			},
			onReady: () => {
				re = !1, g.setReadonly(r.readonly), e.removeAttribute("aria-busy"), a.forEach((e) => e.disabled = !1), te();
				let t = (e) => !e || e === document.body || e === c, n = ie && (t(document.activeElement) || c.contains(document.activeElement));
				ie = !1, window.setTimeout(() => {
					c.removeAttribute("tabindex"), n && t(document.activeElement) && le(), y();
				}, 0);
			},
			isUntouched: () => se() === d
		});
		ae = ue.edited, pe = ue.provider, he = ue.ready, C && (ee = v.yjsAnchors(() => _.action((e) => e.get(k).state)));
		let de = pe, fe = (e, t) => {
			let n = T?.querySelector(`input[name="${e}"]`) ?? null;
			t === null ? n?.remove() : (n || (n = document.createElement("input"), n.type = "hidden", n.name = e, T?.append(n)), n.value = t);
		}, ge = () => {
			de.flush(!0);
			let e = de.status === "online" && ue.bound();
			fe(lb, e ? t : null);
			let n = e ? de.includedSeq : null;
			fe(ub, n === null ? null : String(n)), fe(db, ue.bound() ? de.epoch : null);
		};
		T?.addEventListener("submit", ge, !0);
		let _e = () => de.flush();
		c.addEventListener("focusout", _e), me = () => {
			T?.removeEventListener("submit", h, !0), c.removeEventListener("pointerdown", b), T?.removeEventListener("submit", ge, !0), c.removeEventListener("focusout", _e), ue.stop();
		};
	}
	he && await he;
	let ge = !1, _e = C && w ? C.commentsApi(_, w, () => te, () => !ge) : void 0;
	_e && w?.canCreate && (o.comment = _e.start);
	let ve = () => void 0, ye = r.comments;
	if (_e && C && ye?.url && ye.panel !== "none") {
		let t = ye.url, { mountThreadPanel: n } = await import("./chunks/thread-ui-Dw68y6A9.js"), i = n({
			root: e,
			surface: c,
			options: {
				...ye,
				url: t
			},
			runtime: o,
			api: () => _e,
			announce: u,
			tops: () => C.threadTops(_, c),
			hubUrl: r.collaboration?.hubUrl ?? null
		});
		te = {
			create: (e) => i.create(e.anchor),
			open: (e) => i.open(e),
			refresh: (e) => i.refresh(e),
			mount: (e) => i.mount(e)
		}, ve = () => i.destroy();
	}
	return {
		root: e,
		textarea: n,
		options: r,
		builder: g,
		provider: pe,
		..._e ? { comments: _e } : {},
		getMarkdown: se,
		setMarkdown: (e) => _.action(dn(mb(e))),
		focus: le,
		destroy: async () => {
			ge = !0, ve(), E(), ue(), me(), T?.removeEventListener("submit", ce, !0), T?.removeEventListener("formdata", ce, !0), d?.removeEventListener("click", le), await g.destroy(), e.querySelectorAll(".nowo-milkdown__version, .nowo-milkdown__actions, .nowo-milkdown__surface, .nowo-milkdown__status, .nowo-milkdown__alert, .nowo-milkdown__notice, .nowo-milkdown__reload").forEach((e) => e.remove()), n.hidden = !1;
		}
	};
}
var xb = {
	script: "color:#0ea5e9;font-weight:bold",
	debug: "color:#6b7280",
	info: "color:#2563eb",
	warn: "color:#d97706",
	error: "color:#dc2626;font-weight:bold"
}, Sb = {
	script: "📦",
	debug: "🔍",
	info: "ℹ️",
	warn: "⚠️",
	error: "❌"
};
function Cb(e) {
	return e.map((e) => typeof e == "object" && e && !(e instanceof Error) ? JSON.stringify(e) : e);
}
function wb(e) {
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
			})() || wb(e) || (r !== void 0 && r !== "" ? console.log(`%c${Sb.script} ${n} script loaded, build: %c${r}`, xb.script, "color:#059669") : console.log(`%c${Sb.script} ${n} script loaded`, xb.script));
		},
		setDebug(e) {
			i = e;
		},
		debug(...e) {
			i && (e.length > 0 ? console.debug(`%c${Sb.debug} ${n}`, xb.debug, ...Cb(e)) : console.debug(`%c${Sb.debug} ${n}`, xb.debug));
		},
		info(...e) {
			i && (e.length > 0 ? console.info(`%c${Sb.info} ${n}`, xb.info, ...Cb(e)) : console.info(`%c${Sb.info} ${n}`, xb.info));
		},
		warn(...e) {
			i && (e.length > 0 ? console.warn(`%c${Sb.warn} ${n}`, xb.warn, ...Cb(e)) : console.warn(`%c${Sb.warn} ${n}`, xb.warn));
		},
		error(...e) {
			i && (e.length > 0 ? console.error(`%c${Sb.error} ${n}`, xb.error, ...Cb(e)) : console.error(`%c${Sb.error} ${n}`, xb.error));
		}
	};
})("milkdown-editor", { buildTime: "2026-12-29 17:09 UTC" }).scriptLoaded(), d1(import.meta.url.replace(/[^/]*$/, ""));
var Tb = "[data-nowo-milkdown-options]", Eb = /* @__PURE__ */ new WeakMap();
function e8(e) {
	let t = Eb.get(e);
	return t || (t = bb(e), Eb.set(e, t), t.then(() => e.dispatchEvent(new CustomEvent("nowo-milkdown:ready", { bubbles: !0 })), (t) => {
		Eb.delete(e), console.error("nowo-milkdown", t instanceof Error ? t.stack ?? t.message : t);
	})), t;
}
async function t8(e) {
	let t = Eb.get(e);
	t && (Eb.delete(e), await (await t).destroy());
}
var n8 = (e) => Eb.get(e);
function r8(e = document) {
	return [...e.querySelectorAll(Tb)].map(e8);
}
function i8(e) {
	return class extends e {
		connect() {
			e8(this.element);
		}
		disconnect() {
			t8(this.element);
		}
	};
}
var a8 = null, o8 = /* @__PURE__ */ new WeakSet(), s8 = 4e3, c8 = /* @__PURE__ */ new WeakMap();
async function l8(e) {
	let t = e.closest("[data-nowo-milkdown-copy]"), n = t?.querySelector("[role=\"status\"]") ?? null;
	n && (clearTimeout(c8.get(n)), n.textContent = "");
	let r = t?.querySelector("template")?.content.textContent ?? "", i;
	try {
		await navigator.clipboard.writeText(r), i = !0;
	} catch {
		i = !1;
	}
	return n && (n.textContent = (i ? e.dataset.copied : e.dataset.failed) ?? "", c8.set(n, setTimeout(() => n.textContent = "", s8))), i;
}
function u8(e = document) {
	o8.has(e) || (o8.add(e), e.addEventListener("click", (e) => {
		let t = e.target?.closest?.("[data-nowo-milkdown-copy-markdown]");
		t && l8(t);
	}));
}
function d8(e = document) {
	return e.querySelector("[data-nowo-milkdown-diff]") ? import("./chunks/diff-nav-H3DoJKtV.js").then((t) => t.bindDiffs(e)) : Promise.resolve(0);
}
function f8(e = document) {
	let t = () => {
		r8(e), d8(e);
	};
	u8(e), e.readyState === "loading" ? e.addEventListener("DOMContentLoaded", t, { once: !0 }) : t(), e.addEventListener("turbo:load", t), a8?.disconnect(), (a8 = new MutationObserver((e) => {
		for (let t of e) t.addedNodes.forEach((e) => {
			e instanceof HTMLElement && (e.matches(Tb) && e8(e), r8(e), d8(e.parentNode ?? e));
		});
	})).observe(e.documentElement, {
		childList: !0,
		subtree: !0
	});
}
var p8 = {
	mount: e8,
	unmount: t8,
	mountAll: r8,
	instance: n8,
	renderRichContent: C1,
	createStimulusController: i8,
	start: f8,
	contextMenu: { register: ta }
};
typeof window < "u" && !window.NowoMilkdownEditor && (window.NowoMilkdownEditor = p8, document.documentElement.hasAttribute("data-nowo-milkdown-manual") || f8());
export { s8 as COPY_STATUS_MS, u8 as bindCopyButtons, d8 as bindDiffNavigation, l8 as copySource, bb as createEditor, i8 as createStimulusController, n8 as instance, e8 as mount, r8 as mountAll, ta as registerContextMenuItem, C1 as renderRichContent, f8 as start, t8 as unmount };
