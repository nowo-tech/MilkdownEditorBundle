import { At as e, Dt as t, Ft as n, It as r, Nt as i, Pt as a } from "./dist-DOnphVI9.js";
import { o } from "./scales-bR3aJONf.js";
import { a as s, n as c, o as l, r as u, t as d } from "./redux-dark-values-it_Vw9T9.js";
// node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/theme/specs/redux-dark-color.js
var f = {
	name: "redux-dark-color",
	dark: !0,
	family: "redux",
	base: d,
	tokens: s,
	rules: { ...o("invert(lightenHsl(#1f2020, 16%))", "#cccccc") },
	values: {
		...l,
		seriesTextColor: "#28253d"
	},
	palettes: {
		plotColorArray: t,
		borderColorArray: a,
		bkgColorArray: [],
		cScale: i,
		cScaleInv: e,
		cScaleLabel: n((e) => `darkenHsl(cScale${e}, 75%)`),
		seriesColorArray: [...n((e) => `cScale${e}`), ...r("#701a75 #134e4a #7c2d12 #581c87 #14532d #4c1d95 #7f1d1d #713f12")],
		...c
	},
	darkModePalettes: u
};
export { f as default };
