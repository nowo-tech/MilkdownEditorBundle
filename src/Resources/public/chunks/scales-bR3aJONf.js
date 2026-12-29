import { Et as e, Ft as t } from "./dist-DOnphVI9.js";
// node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/theme/specs/scales.js
var n = /* @__PURE__ */ e(!0, "primaryColor", "ifSet(secondaryColor, lightenHsl(#1f2020, 16%))", "ifSet(tertiaryColor, adjustHue(#1f2020, -160))"), r = /* @__PURE__ */ t((e) => `contrast(cScale${e}, scaleLabelColor, #000000)`), i = (e = {}) => t((t) => e[t] ?? "ifSet(scaleLabelColor, #000000)"), a = (e) => t((t) => t === 0 || t === 3 ? `invert(${e})` : e, 8), o = (e) => ({
	git: e,
	gitInv: e.map((e) => `invert(${e})`)
}), s = (e, t, n = "secondaryColor") => ({
	badgeTextColor: `ifSet(secondaryTextColor, ${e})`,
	badgeBkg: n,
	calloutBorder: `ifSet(primaryBorderColor, ${t})`
});
export { o as a, i, n, s as o, a as r, r as t };
