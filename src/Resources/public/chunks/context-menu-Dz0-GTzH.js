import { u as e } from "./lib-A6rTC8Zi.js";
import { _t as t, gt as n, vt as r, xt as i } from "./lib-DngqToqI.js";
import { a, c as o, i as s, l as c, o as l, r as u, u as d } from "./dist-DE2m1k_G.js";
import { a as f, i as p } from "./runtime-Dk3RquuY.js";
import { t as m } from "./menu-17LOoJSU.js";
import { a as h, c as g, colorItems as _, i as v, l as y, n as b, o as x, r as S, s as C } from "./colors-C1FhzA_T.js";
import { r as w, s as T, t as E } from "./keyboard-CMbVuUVG.js";
import { t as D } from "./file-view-CSai15Tg.js";
import { s as O } from "./host-BC1hQcWv.js";
import { i as k, n as A, t as j } from "./context-menu-registry-Fj3Zx7DQ.js";
import { copyMarkdown as M, markdownIo as N, pasteMarkdown as P } from "./markdown-clipboard-5pjADesQ.js";
// src/Resources/assets/src/plugins/context-menu.ts
var F = new r("nowo-milkdown-context-menu"), I = () => typeof navigator < "u" && navigator.clipboard ? navigator.clipboard : {};
function L(e, t, n) {
	let r = e.doc.resolve(t), i = [], a = r.start();
	return r.parent.forEach((e) => {
		let t = n.isInSet(e.marks), r = i[i.length - 1];
		t && r && r.to === a && r.mark.eq(t) ? r.to = a + e.nodeSize : t && i.push({
			from: a,
			to: a + e.nodeSize,
			mark: t
		}), a += e.nodeSize;
	}), i.find((e) => e.from <= t && t <= e.to) ?? null;
}
var R = class {
	view;
	runtime;
	io;
	menu;
	onContextMenu = (e) => this.handleContextMenu(e);
	onKeyDown = (e) => {
		if (e.key !== "ContextMenu" && (e.key !== "F10" || !e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) || e.defaultPrevented || e.target?.closest?.(".cm-editor")) return;
		e.preventDefault(), E(this.view);
		let t = this.view.coordsAtPos(this.view.state.selection.head);
		this.open(t.left, t.bottom);
	};
	constructor(e, t, n = null) {
		this.view = e, this.runtime = t, this.io = n;
		let r = e.dom.closest(".nowo-milkdown") ?? document.body;
		this.menu = new m(r, f(t, "menu.label"), (t) => {
			t && e.focus();
		}), this.menu.icons = t.menuIcons, e.dom.addEventListener("contextmenu", this.onContextMenu), e.dom.addEventListener("keydown", this.onKeyDown);
	}
	update(e, t) {
		this.menu.isOpen && e.state.doc !== t.doc && this.menu.closeAll(!1);
	}
	destroy() {
		this.view.dom.removeEventListener("contextmenu", this.onContextMenu), this.view.dom.removeEventListener("keydown", this.onKeyDown), this.menu.destroy();
	}
	handleContextMenu(e) {
		if (e.shiftKey || e.defaultPrevented || e.pointerType === "touch" || e.target?.closest?.(".cm-editor, input, textarea, select")) return;
		let { view: t } = this, r = t.posAtCoords({
			left: e.clientX,
			top: e.clientY
		}), { from: a, to: o } = t.state.selection;
		if (r && (r.pos < a || r.pos > o)) {
			let e = r.inside >= 0 ? t.state.doc.nodeAt(r.inside) : null, a = e && (e.type.name === "leafDirective" && e.attrs.name === "file" || e.type.name === "image" && this.runtime.features.has("image_block"));
			t.dispatch(t.state.tr.setSelection(a ? n.create(t.state.doc, r.inside) : i.near(t.state.doc.resolve(r.pos))));
		}
		e.preventDefault(), this.open(e.clientX, e.clientY);
	}
	context() {
		let { view: e } = this, { from: t, to: n, empty: r } = e.state.selection;
		return {
			root: e.dom.closest(".nowo-milkdown") ?? e.dom,
			selection: {
				from: t,
				to: n,
				empty: r
			},
			text: e.state.doc.textBetween(t, n, "\n"),
			blockType: S(e.state)?.node.type.name ?? "doc",
			readonly: !e.editable,
			insertText: (t) => {
				e.editable && e.dispatch(e.state.tr.insertText(t).scrollIntoView());
			}
		};
	}
	groups() {
		let { view: e, runtime: t } = this, r = e.state, i = e.editable, p = g(e), m = (e) => () => p(e), x = (e, n, r = {}) => ({
			id: e,
			label: f(t, `menu.${e}`),
			run: n,
			...r
		}), S = I(), E = r.selection.empty, A = [];
		i && A.push(x("cut", () => this.exec("cut"), {
			shortcut: "Control+X",
			disabled: E
		})), A.push(x("copy", () => this.exec("copy"), {
			shortcut: "Control+C",
			disabled: E
		})), i && (A.push(x("paste", () => void this.paste(), {
			shortcut: "Control+V",
			disabled: !S.read,
			hint: f(t, "menu.paste_hint")
		})), A.push(x("paste_plain", () => void this.pastePlain(), {
			shortcut: "Control+Shift+V",
			disabled: !S.readText,
			hint: f(t, "menu.paste_hint")
		})));
		let N = this.io;
		if (N && (i && A.push(x("paste_markdown", () => void P(e, N, S), {
			shortcut: "Control+Alt+V",
			disabled: !S.readText,
			hint: f(t, "menu.paste_hint")
		})), A.push(x("copy_markdown", () => void M(r, N, S).then((e) => this.announce(e ? "clipboard.copied_markdown" : "clipboard.copy_failed")), {
			shortcut: "Control+Alt+Shift+C",
			disabled: E || !S.writeText
		}))), t.comment && !E) {
			let e = t.comment;
			A.push({
				id: "comment",
				label: f(t, "comments.action"),
				shortcut: "Control+Alt+M",
				run: () => e()
			});
		}
		let F = [A];
		if (i && t.insert.length && F.push([{
			id: "insert",
			label: f(t, "menu.insert"),
			items: t.insert.map((t) => ({
				id: `insert_${t.id}`,
				label: t.label,
				run: () => p(() => (t.inline || k(e), t.run(e), !0))
			}))
		}]), i) {
			let i = r.schema.marks.link ? L(r, r.selection.head, r.schema.marks.link) : null;
			if (i) {
				let n = O(String(i.mark.attrs.href ?? ""), "file", t.hostSchemes);
				F.push([
					...t.openLinkPicker ? [x("link_edit", () => t.openLinkPicker?.(e))] : [],
					x("link_open", () => window.open(n, "_blank", "noopener,noreferrer"), { disabled: n === "" }),
					x("link_copy", () => void S.writeText?.(n), { disabled: n === "" || !S.writeText }),
					x("link_remove", m((e, t) => {
						let n = e.schema.marks.link, r = L(e, e.selection.head, n);
						return r ? (t?.(e.tr.removeMark(r.from, r.to, n)), !0) : !1;
					}))
				]);
			}
			!i && t.openLinkPicker && r.selection instanceof n && r.selection.node.type.name === "wikiRef" && F.push([x("link_edit", () => t.openLinkPicker?.(e))]), w(r) === "table" && F.push([
				x("row_above", m(l)),
				x("row_below", m(a)),
				x("column_left", m(s)),
				x("column_right", m(u)),
				x("delete_row", m(c)),
				x("delete_column", m(o)),
				x("delete_table", m(d))
			]);
			let p = b.filter((e) => y(e)(r)).map((e) => ({
				id: `turn_${e}`,
				label: f(t, `slash.${e}`),
				run: m(y(e))
			})), g = [];
			p.length && g.push({
				id: "turn_into",
				label: f(t, "menu.turn_into"),
				items: p
			}), t.features.has("colors") && g.push({
				id: "color",
				label: f(t, "menu.color"),
				items: _(r, t, !E, (e) => m(e)())
			}), g.push(...D(r, t, (e) => m(e)())), g.push(...T(e, t)), g.push(x("duplicate", m(h)), x("move_up", m(C(-1)), { disabled: !C(-1)(r) }), x("move_down", m(C(1)), { disabled: !C(1)(r) }), x("delete", m(v))), F.push(g);
		}
		let R = this.context(), z = [...j.values()].filter((e) => !e.when || e.when(R)).map((e) => ({
			id: `host:${e.id}`,
			label: e.label,
			shortcut: e.shortcut,
			run: () => e.run(this.context())
		}));
		return F.push(z), F;
	}
	open(e, t) {
		let n = {
			groups: this.groups(),
			context: this.context()
		}, r = new CustomEvent("nowo-milkdown:contextmenu", {
			bubbles: !0,
			cancelable: !0,
			detail: n
		});
		return n.context.root.dispatchEvent(r) ? (this.menu.open(n.groups, e, t), !0) : !1;
	}
	exec(e) {
		let { view: t } = this, n;
		t.focus();
		try {
			n = document.execCommand(e);
		} catch {
			n = !1;
		}
		if (n) return;
		let { from: r, to: i } = t.state.selection, a = t.state.doc.textBetween(r, i, "\n");
		I().writeText?.(a), e === "cut" && t.editable && t.dispatch(t.state.tr.deleteSelection().scrollIntoView());
	}
	announce(e) {
		let t = this.view.dom.closest(".nowo-milkdown")?.querySelector(".nowo-milkdown__status");
		t && (t.textContent = f(this.runtime, e));
	}
	async paste() {
		let { view: e } = this, t = await I().read?.() ?? [];
		for (let n of t) {
			if (n.types.includes("text/html")) {
				e.pasteHTML(await (await n.getType("text/html")).text()), e.focus();
				return;
			}
			if (n.types.includes("text/plain")) {
				e.pasteText(await (await n.getType("text/plain")).text()), e.focus();
				return;
			}
		}
	}
	async pastePlain() {
		let { view: e } = this, t = await I().readText?.() ?? "";
		t !== "" && x(t, e.state.schema)(e.state, e.dispatch), e.focus();
	}
}, z = e((e) => new t({
	key: F,
	view: (t) => {
		let n = e.get(p.key);
		return new R(t, n, n.features.has("markdown_clipboard") ? N(e) : null);
	}
}));
export { R as ContextMenuView, F as contextMenuKey, z as contextMenuPlugin, L as markRange, A as registerContextMenuItem };
