import { gt as e, ht as t } from "./lib-DjsgQUR_.js";
import { u as n } from "./lib-D8lPGthu.js";
import { i as r } from "./runtime-CGRvsWQU.js";
// src/Resources/assets/src/plugins/link-trigger.ts
var i = new e("nowo-milkdown-link-trigger"), a = n((e) => new t({
	key: i,
	props: { handleTextInput: (t, n, i, a) => {
		let o = e.get(r.key);
		if (a !== "[" || !o.openLinkPicker || !o.linkPickerPages || n !== i || n < 1) return !1;
		let s = t.state.doc.resolve(n);
		if (s.parent.type.spec.code || s.marks().some((e) => e.type.spec.code) || t.state.doc.textBetween(n - 1, n, "", "") !== "[") return !1;
		t.dispatch(t.state.tr.delete(n - 1, n));
		let c = t.state.doc;
		return o.openLinkPicker(t, { tab: "page" }, () => {
			if (t.isDestroyed) return;
			let e = t.state.selection;
			t.state.doc.eq(c) ? t.dispatch(t.state.tr.insertText("[[", n - 1)) : e.empty && t.dispatch(t.state.tr.insertText("[[", e.from));
		}), !0;
	} }
}));
export { a as linkTriggerPlugin };
