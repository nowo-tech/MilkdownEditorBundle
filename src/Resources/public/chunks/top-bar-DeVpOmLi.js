import { P as e, Q as t, _t as n, g as r, gt as i, i as a, l as o, p as s, r as c, vn as l, vt as u } from "./lib-DngqToqI.js";
import { n as d, u as f } from "./lib-A6rTC8Zi.js";
import { d as p, g as m, h, l as g, m as _, o as v, s as y, u as b, v as x, y as S } from "./floating-ui.dom-LR9qAojy.js";
import { t as C } from "./lib-B2YFMmF1.js";
import { A as w, I as T, M as E, N as ee, h as D, i as te, p as ne, u as re, y as ie } from "./link-tooltip-CEfHhbI_.js";
import { A as ae, C as oe, D as se, F as ce, M as le, P as ue, _ as O, b as de, d as k, f as et, h as tt, i as A, j as nt, k as rt, n as it, s as at, t as j, w as M } from "./lib-Dp5axpaV.js";
import { a as N } from "./runtime-Dk3RquuY.js";
import { i as ot } from "./layer-o2wpoTkp.js";
import { t as st } from "./menu-17LOoJSU.js";
l([], "FeaturesCtx"), l(!0, "CrepeTabIndentCtx"), l({}, "CrepeCtx");
function ct(e) {
	return e.use("FeaturesCtx");
}
function P(e) {
	return e.get("CrepeLocaleCtx");
}
function lt(e, t) {
	return e.use("CrepeLocaleCtx").on((n) => {
		if (P(e) === n) try {
			t(n);
		} catch (e) {
			console.error(e);
		}
	});
}
var F = /* @__PURE__ */ ((e) => (e.CodeMirror = "code-mirror", e.ListItem = "list-item", e.LinkTooltip = "link-tooltip", e.Cursor = "cursor", e.ImageBlock = "image-block", e.BlockEdit = "block-edit", e.Toolbar = "toolbar", e.Placeholder = "placeholder", e.Table = "table", e.Latex = "latex", e.TopBar = "top-bar", e.AI = "ai", e.Mdx = "mdx", e.Frontmatter = "frontmatter", e))(F || {});
function ut(t, { id: n }) {
	let { nodes: r, marks: i } = t.get(e);
	return !!(r[n] ?? i[n]);
}
var dt = (e) => {
	throw TypeError(e);
}, I = (e, t, n) => t.has(e) || dt("Cannot " + n), L = (e, t, n) => (I(e, t, "read from private field"), n ? n.call(e) : t.get(e)), en = (e, t, n) => t.has(e) ? dt("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), tn = (e, t, n, r) => (I(e, t, "write to private field"), t.set(e, n), n), R, z, nn = class {
	constructor() {
		en(this, R, []), this.clear = () => (tn(this, R, []), this), en(this, z, (e) => {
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
			return L(this, R).push(n), L(this, z).call(this, n);
		}, this.getGroup = (e) => {
			let t = L(this, R).find((t) => t.key === e);
			if (!t) throw Error(`Group with key ${e} not found`);
			return L(this, z).call(this, t);
		}, this.build = () => L(this, R);
	}
};
R = /* @__PURE__ */ new WeakMap(), z = /* @__PURE__ */ new WeakMap();
function rn(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/crepe",
		...t
	} }), e;
}
function B(e) {
	return {
		onPointerdown: (t) => {
			t.preventDefault(), e(t);
		},
		onClick: (t) => {
			t.detail === 0 && (t.preventDefault(), e(t));
		}
	};
}
var an = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M8.85758 18.625C8.4358 18.625 8.07715 18.4772 7.78163 18.1817C7.48613 17.8862 7.33838 17.5275 7.33838 17.1058V6.8942C7.33838 6.47242 7.48613 6.11377 7.78163 5.81825C8.07715 5.52275 8.4358 5.375 8.85758 5.375H12.1999C13.2191 5.375 14.1406 5.69231 14.9643 6.32693C15.788 6.96154 16.1999 7.81603 16.1999 8.89038C16.1999 9.63779 16.0194 10.2471 15.6585 10.7183C15.2976 11.1894 14.9088 11.5314 14.4922 11.7442C15.005 11.9211 15.4947 12.2708 15.9614 12.7933C16.428 13.3157 16.6614 14.0192 16.6614 14.9038C16.6614 16.182 16.1902 17.1217 15.2479 17.723C14.3056 18.3243 13.3563 18.625 12.3999 18.625H8.85758ZM9.4883 16.6327H12.3191C13.1063 16.6327 13.6627 16.4141 13.9884 15.9769C14.314 15.5397 14.4768 15.1205 14.4768 14.7192C14.4768 14.3179 14.314 13.8987 13.9884 13.4615C13.6627 13.0243 13.0909 12.8057 12.273 12.8057H9.4883V16.6327ZM9.4883 10.875H12.0826C12.6903 10.875 13.172 10.7013 13.5278 10.3539C13.8836 10.0064 14.0615 9.59037 14.0615 9.10575C14.0615 8.59035 13.8733 8.16918 13.497 7.84225C13.1207 7.51533 12.6595 7.35188 12.1133 7.35188H9.4883V10.875Z\"\n    />\n  </svg>\n", on = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M4 10.5C3.17 10.5 2.5 11.17 2.5 12C2.5 12.83 3.17 13.5 4 13.5C4.83 13.5 5.5 12.83 5.5 12C5.5 11.17 4.83 10.5 4 10.5ZM4 4.5C3.17 4.5 2.5 5.17 2.5 6C2.5 6.83 3.17 7.5 4 7.5C4.83 7.5 5.5 6.83 5.5 6C5.5 5.17 4.83 4.5 4 4.5ZM4 16.5C3.17 16.5 2.5 17.18 2.5 18C2.5 18.82 3.18 19.5 4 19.5C4.82 19.5 5.5 18.82 5.5 18C5.5 17.18 4.83 16.5 4 16.5ZM8 19H20C20.55 19 21 18.55 21 18C21 17.45 20.55 17 20 17H8C7.45 17 7 17.45 7 18C7 18.55 7.45 19 8 19ZM8 13H20C20.55 13 21 12.55 21 12C21 11.45 20.55 11 20 11H8C7.45 11 7 11.45 7 12C7 12.55 7.45 13 8 13ZM7 6C7 6.55 7.45 7 8 7H20C20.55 7 21 6.55 21 6C21 5.45 20.55 5 20 5H8C7.45 5 7 5.45 7 6Z\"\n    />\n  </svg>\n", sn = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    fill=\"none\"\n    viewBox=\"0 0 24 24\"\n    stroke-width=\"1.5\"\n    stroke=\"currentColor\"\n    class=\"w-6 h-6\"\n  >\n    <path\n      stroke-linecap=\"round\"\n      stroke-linejoin=\"round\"\n      d=\"M19.5 8.25l-7.5 7.5-7.5-7.5\"\n    />\n  </svg>\n", cn = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M9.4 16.6L4.8 12L9.4 7.4L8 6L2 12L8 18L9.4 16.6ZM14.6 16.6L19.2 12L14.6 7.4L16 6L22 12L16 18L14.6 16.6Z\"\n    />\n  </svg>\n", ln = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M3 3h18a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v14h16V5H4zm8 10h6v2h-6v-2zm-3.333-3L5.838 9.172l1.415-1.415L11.495 12l-4.242 4.243-1.415-1.415L8.667 12z\"\n    />\n  </svg>\n", un = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      fill-rule=\"evenodd\"\n      clip-rule=\"evenodd\"\n      d=\"M19 13H5C4.45 13 4 12.55 4 12C4 11.45 4.45 11 5 11H19C19.55 11 20 11.45 20 12C20 12.55 19.55 13 19 13Z\"\n    />\n  </svg>\n", dn = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M19 5V19H5V5H19ZM19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM14.14 11.86L11.14 15.73L9 13.14L6 17H18L14.14 11.86Z\"\n    />\n  </svg>\n", er = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M6.29811 18.625C6.04505 18.625 5.83115 18.5375 5.65641 18.3626C5.48166 18.1877 5.39429 17.9736 5.39429 17.7203C5.39429 17.467 5.48166 17.2532 5.65641 17.0788C5.83115 16.9045 6.04505 16.8173 6.29811 16.8173H9.21159L12.452 7.18265H9.53851C9.28545 7.18265 9.07155 7.0952 8.89681 6.9203C8.72206 6.7454 8.63469 6.5313 8.63469 6.278C8.63469 6.02472 8.72206 5.81089 8.89681 5.63652C9.07155 5.46217 9.28545 5.375 9.53851 5.375H16.8847C17.1377 5.375 17.3516 5.46245 17.5264 5.63735C17.7011 5.81225 17.7885 6.02634 17.7885 6.27962C17.7885 6.53293 17.7011 6.74676 17.5264 6.92113C17.3516 7.09548 17.1377 7.18265 16.8847 7.18265H14.2789L11.0385 16.8173H13.6443C13.8973 16.8173 14.1112 16.9048 14.286 17.0797C14.4607 17.2546 14.5481 17.4687 14.5481 17.722C14.5481 17.9752 14.4607 18.1891 14.286 18.3634C14.1112 18.5378 13.8973 18.625 13.6443 18.625H6.29811Z\"\n    />\n  </svg>\n", tr = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M17.0385 19.5003V16.5388H14.0769V15.0388H17.0385V12.0773H18.5384V15.0388H21.5V16.5388H18.5384V19.5003H17.0385ZM10.8077 16.5388H7.03845C5.78282 16.5388 4.7125 16.0963 3.8275 15.2114C2.9425 14.3266 2.5 13.2564 2.5 12.0009C2.5 10.7454 2.9425 9.67504 3.8275 8.78979C4.7125 7.90454 5.78282 7.46191 7.03845 7.46191H10.8077V8.96186H7.03845C6.1987 8.96186 5.48235 9.25834 4.8894 9.85129C4.29645 10.4442 3.99998 11.1606 3.99998 12.0003C3.99998 12.8401 4.29645 13.5564 4.8894 14.1494C5.48235 14.7423 6.1987 15.0388 7.03845 15.0388H10.8077V16.5388ZM8.25 12.7503V11.2504H15.75V12.7503H8.25ZM21.5 12.0003H20C20 11.1606 19.7035 10.4442 19.1106 9.85129C18.5176 9.25834 17.8013 8.96186 16.9615 8.96186H13.1923V7.46191H16.9615C18.2171 7.46191 19.2875 7.90441 20.1725 8.78939C21.0575 9.67439 21.5 10.7447 21.5 12.0003Z\"\n    />\n  </svg>\n", nr = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M8 7H20C20.55 7 21 6.55 21 6C21 5.45 20.55 5 20 5H8C7.45 5 7 5.45 7 6C7 6.55 7.45 7 8 7ZM20 17H8C7.45 17 7 17.45 7 18C7 18.55 7.45 19 8 19H20C20.55 19 21 18.55 21 18C21 17.45 20.55 17 20 17ZM20 11H8C7.45 11 7 11.45 7 12C7 12.55 7.45 13 8 13H20C20.55 13 21 12.55 21 12C21 11.45 20.55 11 20 11ZM4.5 16H2.5C2.22 16 2 16.22 2 16.5C2 16.78 2.22 17 2.5 17H4V17.5H3.5C3.22 17.5 3 17.72 3 18C3 18.28 3.22 18.5 3.5 18.5H4V19H2.5C2.22 19 2 19.22 2 19.5C2 19.78 2.22 20 2.5 20H4.5C4.78 20 5 19.78 5 19.5V16.5C5 16.22 4.78 16 4.5 16ZM2.5 5H3V7.5C3 7.78 3.22 8 3.5 8C3.78 8 4 7.78 4 7.5V4.5C4 4.22 3.78 4 3.5 4H2.5C2.22 4 2 4.22 2 4.5C2 4.78 2.22 5 2.5 5ZM4.5 10H2.5C2.22 10 2 10.22 2 10.5C2 10.78 2.22 11 2.5 11H3.8L2.12 12.96C2.04 13.05 2 13.17 2 13.28V13.5C2 13.78 2.22 14 2.5 14H4.5C4.78 14 5 13.78 5 13.5C5 13.22 4.78 13 4.5 13H3.2L4.88 11.04C4.96 10.95 5 10.83 5 10.72V10.5C5 10.22 4.78 10 4.5 10Z\"\n    />\n  </svg>\n", rr = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M7.17 17C7.68 17 8.15 16.71 8.37 16.26L9.79 13.42C9.93 13.14 10 12.84 10 12.53V8C10 7.45 9.55 7 9 7H5C4.45 7 4 7.45 4 8V12C4 12.55 4.45 13 5 13H7L5.97 15.06C5.52 15.95 6.17 17 7.17 17ZM17.17 17C17.68 17 18.15 16.71 18.37 16.26L19.79 13.42C19.93 13.14 20 12.84 20 12.53V8C20 7.45 19.55 7 19 7H15C14.45 7 14 7.45 14 8V12C14 12.55 14.45 13 15 13H17L15.97 15.06C15.52 15.95 16.17 17 17.17 17Z\"\n    />\n  </svg>\n", ir = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M3.25 13.7404C3.0375 13.7404 2.85938 13.6684 2.71563 13.5246C2.57188 13.3808 2.5 13.2026 2.5 12.99C2.5 12.7774 2.57188 12.5993 2.71563 12.4558C2.85938 12.3122 3.0375 12.2404 3.25 12.2404H20.75C20.9625 12.2404 21.1406 12.3123 21.2843 12.4561C21.4281 12.5999 21.5 12.7781 21.5 12.9907C21.5 13.2033 21.4281 13.3814 21.2843 13.525C21.1406 13.6686 20.9625 13.7404 20.75 13.7404H3.25ZM10.9423 10.2596V6.62495H6.5673C6.2735 6.62495 6.02377 6.52201 5.8181 6.31613C5.61245 6.11026 5.50963 5.86027 5.50963 5.56615C5.50963 5.27205 5.61245 5.02083 5.8181 4.8125C6.02377 4.60417 6.2735 4.5 6.5673 4.5H17.4423C17.7361 4.5 17.9858 4.60294 18.1915 4.80883C18.3971 5.01471 18.5 5.2647 18.5 5.5588C18.5 5.85292 18.3971 6.10413 18.1915 6.31245C17.9858 6.52078 17.7361 6.62495 17.4423 6.62495H13.0673V10.2596H10.9423ZM10.9423 15.7211H13.0673V18.4423C13.0673 18.7361 12.9643 18.9858 12.7584 19.1915C12.5526 19.3971 12.3026 19.5 12.0085 19.5C11.7144 19.5 11.4631 19.3962 11.2548 19.1887C11.0465 18.9811 10.9423 18.7291 10.9423 18.4327V15.7211Z\"\n    />\n  </svg>\n", ar = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M20 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H20C21.1 21 22 20.1 22 19V5C22 3.9 21.1 3 20 3ZM20 5V8H5V5H20ZM15 19H10V10H15V19ZM5 10H8V19H5V10ZM17 19V10H20V19H17Z\"\n    />\n  </svg>\n", or = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"24\"\n    height=\"24\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      d=\"M5.66936 16.3389L9.39244 12.6158C9.54115 12.4671 9.71679 12.3937 9.91936 12.3957C10.1219 12.3976 10.2975 12.4761 10.4463 12.6312C10.5847 12.7823 10.654 12.9585 10.654 13.1599C10.654 13.3613 10.5847 13.5363 10.4463 13.6851L6.32704 17.8197C6.14627 18.0004 5.93538 18.0908 5.69436 18.0908C5.45333 18.0908 5.24243 18.0004 5.06166 17.8197L3.01744 15.7754C2.87899 15.637 2.81136 15.4629 2.81456 15.2533C2.81776 15.0437 2.88859 14.8697 3.02706 14.7312C3.16551 14.5928 3.34008 14.5235 3.55076 14.5235C3.76144 14.5235 3.93494 14.5928 4.07126 14.7312L5.66936 16.3389ZM5.66936 8.72359L9.39244 5.00049C9.54115 4.85177 9.71679 4.77838 9.91936 4.78031C10.1219 4.78223 10.2975 4.86075 10.4463 5.01586C10.5847 5.16691 10.654 5.34314 10.654 5.54454C10.654 5.74592 10.5847 5.92097 10.4463 6.06969L6.32704 10.2043C6.14627 10.3851 5.93538 10.4755 5.69436 10.4755C5.45333 10.4755 5.24243 10.3851 5.06166 10.2043L3.01744 8.16009C2.87899 8.02162 2.81136 7.84759 2.81456 7.63799C2.81776 7.42837 2.88859 7.25433 3.02706 7.11586C3.16551 6.97741 3.34008 6.90819 3.55076 6.90819C3.76144 6.90819 3.93494 6.97741 4.07126 7.11586L5.66936 8.72359ZM13.7597 16.5581C13.5472 16.5581 13.3691 16.4862 13.2253 16.3424C13.0816 16.1986 13.0097 16.0204 13.0097 15.8078C13.0097 15.5952 13.0816 15.4171 13.2253 15.2735C13.3691 15.13 13.5472 15.0582 13.7597 15.0582H20.7597C20.9722 15.0582 21.1503 15.1301 21.2941 15.2739C21.4378 15.4177 21.5097 15.5959 21.5097 15.8085C21.5097 16.0211 21.4378 16.1992 21.2941 16.3427C21.1503 16.4863 20.9722 16.5581 20.7597 16.5581H13.7597ZM13.7597 8.94276C13.5472 8.94276 13.3691 8.87085 13.2253 8.72704C13.0816 8.58324 13.0097 8.40504 13.0097 8.19244C13.0097 7.97985 13.0816 7.80177 13.2253 7.65819C13.3691 7.5146 13.5472 7.44281 13.7597 7.44281H20.7597C20.9722 7.44281 21.1503 7.51471 21.2941 7.65851C21.4378 7.80233 21.5097 7.98053 21.5097 8.19311C21.5097 8.40571 21.4378 8.5838 21.2941 8.72739C21.1503 8.87097 20.9722 8.94276 20.7597 8.94276H13.7597Z\"\n    />\n  </svg>\n", sr = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"32\"\n    height=\"32\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      fill=\"currentColor\"\n      d=\"M7 19v-.808L13.096 12L7 5.808V5h10v1.25H9.102L14.727 12l-5.625 5.77H17V19z\"\n    />\n  </svg>\n", cr = "\n  <svg\n    xmlns=\"http://www.w3.org/2000/svg\"\n    width=\"32\"\n    height=\"32\"\n    viewBox=\"0 0 24 24\"\n  >\n    <path\n      fill=\"currentColor\"\n      d=\"M22 7h-2v1h3v1h-4V7c0-.55.45-1 1-1h2V5h-3V4h3c.55 0 1 .45 1 1v1c0 .55-.45 1-1 1M5.88 20h2.66l3.4-5.42h.12l3.4 5.42h2.66l-4.65-7.27L17.81 6h-2.68l-3.07 4.99h-.12L8.85 6H6.19l4.32 6.73z\"\n    />\n  </svg>\n", lr = [
	{
		label: "Paragraph",
		level: null
	},
	{
		label: "Heading 1",
		level: 1
	},
	{
		label: "Heading 2",
		level: 2
	},
	{
		label: "Heading 3",
		level: 3
	},
	{
		label: "Heading 4",
		level: 4
	},
	{
		label: "Heading 5",
		level: 5
	},
	{
		label: "Heading 6",
		level: 6
	}
];
function ur(e) {
	return [
		{
			label: e["block.paragraph"],
			level: null
		},
		{
			label: e["block.heading1"],
			level: 1
		},
		{
			label: e["block.heading2"],
			level: 2
		},
		{
			label: e["block.heading3"],
			level: 3
		},
		{
			label: e["block.heading4"],
			level: 4
		},
		{
			label: e["block.heading5"],
			level: 5
		},
		{
			label: e["block.heading6"],
			level: 6
		}
	];
}
function dr(e, t) {
	let n = t ?? lr, { $from: i } = e.get(r).state.selection, a = i.parent, o = n.find((e) => e.level === null) ?? n[0];
	if (a.type === k.type(e)) {
		let e = a.attrs.level;
		return n.find((t) => t.level === e) ?? o;
	}
	return o;
}
function ei(e, t) {
	let n = e.get(o);
	if (t == null) {
		let t = de.type(e);
		n.call(M.key, { nodeType: t });
	} else {
		let r = k.type(e);
		n.call(M.key, {
			nodeType: r,
			attrs: { level: t }
		});
	}
}
function ti(e) {
	var t = e.get(r).state.selection;
	return (t instanceof i ? t.node : t.$from.parent).type.name === "frontmatter";
}
function ni(e) {
	return function(e) {
		let t = e.$from.doc.firstChild;
		return t?.type.name === "frontmatter" && e.from < t.nodeSize;
	}(e.get(r).state.selection);
}
function ri(e, n) {
	var i;
	let a = P(n), s = ct(n).get(), c = s.includes(F.Latex), l = s.includes(F.ImageBlock), u = s.includes(F.Table), d = new nn(), f = (e) => ut(n, e), p = d.addGroup("heading", "Heading");
	f(k) && p.addItem("heading-selector", { ...function(e, t) {
		let n = e ?? lr;
		return {
			icon: "",
			active: () => !1,
			selector: {
				chevronIcon: t ?? sn,
				activeLabel: (e) => dr(e, n).label,
				options: n.map((e) => ({
					label: e.label,
					onSelect: (t) => ei(t, e.level)
				}))
			}
		};
	}(e?.headingOptions ?? ur(a), e?.chevronDownIcon) });
	let m = d.addGroup("formatting", "Formatting");
	f(se) && m.addItem("bold", {
		icon: e?.boldIcon ?? an,
		label: e?.boldLabel ?? a["format.bold"],
		active: (e) => D(e).strong,
		onRun: (e) => {
			e.get(o).call(ce.key);
		}
	}), f(at) && m.addItem("italic", {
		icon: e?.italicIcon ?? er,
		label: e?.italicLabel ?? a["format.italic"],
		active: (e) => D(e).emphasis,
		onRun: (e) => {
			e.get(o).call(nt.key);
		}
	}), f(w) && m.addItem("strikethrough", {
		icon: e?.strikethroughIcon ?? ir,
		label: e?.strikethroughLabel ?? a["format.strikethrough"],
		active: (e) => D(e).strikethrough,
		onRun: (e) => {
			e.get(o).call(E.key);
		}
	}), f(tt) && m.addItem("code", {
		icon: e?.codeIcon ?? cn,
		label: e?.codeLabel ?? a["format.inlineCode"],
		active: (e) => D(e).inlineCode,
		onRun: (e) => {
			e.get(o).call(le.key);
		}
	}), d.addGroup("list", "List").addItem("bullet-list", {
		icon: e?.bulletListIcon ?? on,
		label: e?.bulletListLabel ?? a["block.bulletList"],
		active: (e) => D(e).list === "bullet",
		onRun: (e) => {
			e.get(o).call(ae.key);
		}
	}).addItem("ordered-list", {
		icon: e?.orderedListIcon ?? nr,
		label: e?.orderedListLabel ?? a["block.orderedList"],
		active: (e) => D(e).list === "ordered",
		onRun: (e) => {
			e.get(o).call(ue.key);
		}
	}).addItem("task-list", {
		icon: e?.taskListIcon ?? or,
		label: e?.taskListLabel ?? a["block.taskList"],
		active: (e) => D(e).list === "task",
		onRun: (e) => {
			e.get(o).call(ee.key);
		}
	});
	let h = d.addGroup("insert", "Insert");
	f(O) && s.includes(F.LinkTooltip) && h.addItem("link", {
		icon: e?.linkIcon ?? tr,
		label: e?.linkLabel ?? a["format.link"],
		active: (e) => t(e.get(r).state, O.type(e)),
		onRun: (e) => {
			let n = e.get(r), { state: i } = n, a = O.type(e);
			i.selection.empty && t(i, a) ? n.dispatch(i.tr.removeStoredMark(a)) : e.get(o).call(te.key);
		}
	}), l && h.addItem("image", {
		icon: e?.imageIcon ?? dn,
		label: e?.imageLabel ?? a["block.image"],
		active: () => !1,
		onRun: (e) => {
			let t = e.get(o), n = T.type(e);
			t.call(j.key, { nodeType: n });
		}
	}), u && h.addItem("table", {
		icon: e?.tableIcon ?? ar,
		label: e?.tableLabel ?? a["block.table"],
		active: () => !1,
		onRun: (e) => {
			let t = e.get(o), { from: n } = e.get(r).state.selection;
			t.call(j.key, { nodeType: re(e, 3, 3) }), t.call(oe.key, { pos: n });
		}
	}), f(ne) && h.addItem("footnote", {
		icon: e?.footnoteIcon ?? cr,
		label: e?.footnoteLabel ?? a["format.footnote"],
		active: () => !1,
		onRun: (e) => {
			e.get(o).call(ie.key);
		}
	});
	let g = d.addGroup("block", "Block");
	f(A) && g.addItem("code-block", {
		icon: e?.codeBlockIcon ?? ln,
		label: e?.codeBlockLabel ?? a["block.codeBlock"],
		active: (e) => D(e).block === A.type(e).name,
		onRun: (e) => {
			let t = e.get(o), n = A.type(e);
			t.call(M.key, { nodeType: n });
		}
	}), c && g.addItem("math", {
		icon: e?.mathIcon ?? sr,
		label: e?.mathLabel ?? a["block.mathBlock"],
		active: () => !1,
		onRun: (e) => {
			let t = e.get(o), n = A.type(e);
			t.call(j.key, {
				nodeType: n,
				attrs: { language: "LaTeX" }
			});
		}
	});
	let _ = d.addGroup("more", "More");
	f(it) && _.addItem("quote", {
		icon: e?.quoteIcon ?? rr,
		label: e?.quoteLabel ?? a["block.quote"],
		active: (e) => D(e).blockquote,
		onRun: (e) => {
			e.get(o).call(rt.key);
		}
	}), f(et) && _.addItem("hr", {
		icon: e?.hrIcon ?? un,
		label: e?.hrLabel ?? a["block.divider"],
		active: () => !1,
		onRun: (e) => {
			let t = e.get(o), n = et.type(e);
			t.call(j.key, { nodeType: n });
		}
	}), d.build().forEach((e) => {
		e.items.forEach((e) => {
			e.disabled = function(e) {
				switch (e) {
					case "heading-selector":
					case "bullet-list":
					case "ordered-list":
					case "task-list":
					case "code-block":
					case "quote": return !0;
					default: return !1;
				}
			}(e.key) ? ni : ti;
			let { selector: t } = e;
			t && (e.selector = {
				...t,
				activeLabel: (e) => ni(e) ? P(e)["block.frontmatter"] : t.activeLabel(e)
			});
		});
	});
	let v = function(e) {
		let t = new Set(e.filter((e) => e.items.length === 0).map(({ key: e }) => e));
		return (e) => e.filter((e) => e.items.length > 0 || !t.has(e.key));
	}(d.build());
	return (i = e?.buildTopBar) == null || i.call(e, d), v(d.build());
}
var ii = b({
	props: {
		ctx: {
			type: Object,
			required: !0
		},
		version: {
			type: Object,
			required: !0
		},
		viewReady: {
			type: Object,
			required: !0
		},
		config: {
			type: Object,
			required: !1
		}
	},
	setup(e) {
		let { ctx: t, config: n } = e, i = S(null);
		function a() {
			let n = t.get(s).status;
			return n === c.Created || n === c.OnCreate && e.viewReady.value;
		}
		function o() {
			e.version.value;
		}
		function l(e) {
			return o(), !e || !a() ? !1 : e(t);
		}
		function u(e) {
			var t;
			(t = (e.currentTarget?.closest(".top-bar-heading-selector"))?.querySelector(".top-bar-heading-button")) == null || t.focus();
		}
		function d(e) {
			let t = e.currentTarget;
			if (!t) return !1;
			if (t.getRootNode().activeElement === t) return !0;
			let n = t.ownerDocument;
			return !n.activeElement || n.activeElement === n.body;
		}
		function f(e) {
			e.key === "Escape" && i.value !== null && (e.preventDefault(), e.stopPropagation(), u(e), i.value = null);
		}
		let y = (e) => {
			e.target.closest(".top-bar-heading-selector") || (i.value = null);
		};
		_(() => {
			window.addEventListener("pointerdown", y);
		}), h(() => {
			window.removeEventListener("pointerdown", y);
		});
		let b = g(() => ri(n, t));
		function x(e) {
			return a() && t.get(r).editable && !e?.(t);
		}
		m(() => e.version.value, () => {
			let e = i.value;
			e && a() && e.checker?.call(e, t) && (i.value = null);
		});
		function w(e, n, r, s, c) {
			let l = !s && i.value?.id === e, m = (o(), a() ? r.activeLabel(t) : r.options[0]?.label ?? "");
			return /* @__PURE__ */ p("div", {
				key: n,
				class: "top-bar-heading-selector",
				onKeydown: f
			}, /* @__PURE__ */ p("button", {
				type: "button",
				class: "top-bar-heading-button",
				"aria-expanded": l ? "true" : "false",
				disabled: s,
				...B((t) => {
					s || function(e, t, n) {
						n.stopPropagation(), i.value = i.value?.id === e ? null : {
							id: e,
							checker: t
						};
					}(e, c, t);
				})
			}, /* @__PURE__ */ p("span", { class: "top-bar-heading-label" }, m), r.chevronIcon && /* @__PURE__ */ p("span", { class: "top-bar-chevron" }, /* @__PURE__ */ p(C, { icon: r.chevronIcon }))), l && /* @__PURE__ */ p("div", { class: "top-bar-heading-dropdown" }, r.options.map((e, r) => /* @__PURE__ */ p("button", {
				key: `${n}-${r}`,
				type: "button",
				class: v("top-bar-heading-option", m === e.label && "active"),
				...B((n) => {
					n.stopPropagation(), i.value = null, x(c) && e.onSelect(t), n.type === "click" && d(n) && u(n);
				})
			}, e.label))));
		}
		function T(e) {
			let n = l(e.disabled);
			return /* @__PURE__ */ p("button", {
				key: e.key,
				type: "button",
				class: v("top-bar-item", function(e) {
					return o(), a() ? e(t) : !1;
				}(e.active) && "active"),
				"data-top-bar-item": e.key,
				title: e.label,
				"aria-label": e.label,
				disabled: n,
				...B(() => {
					n || x(e.disabled) && e.onRun(t);
				})
			}, /* @__PURE__ */ p(C, { icon: e.icon }));
		}
		return () => {
			o();
			let e = a() ? t.get(r) : null;
			return e && !e.editable ? null : /* @__PURE__ */ p("div", { class: "top-bar-inner" }, b.value.map((e) => e.items.map((t) => t.selector ? w(`${e.key}:${t.key}`, t.key, t.selector, l(t.disabled), t.disabled) : t.onRun ? T(t) : null)).reduce((e, t, n) => {
				if (n === 0) e.push(...t);
				else {
					let r = b.value[n]?.key ?? n;
					e.push(/* @__PURE__ */ p("div", {
						key: `divider-${r}`,
						class: "top-bar-divider"
					}), ...t);
				}
				return e;
			}, []));
		};
	}
}), ai = (e) => {
	throw TypeError(e);
}, oi = (e, t, n) => t.has(e) || ai("Cannot " + n), V = (e, t, n) => (oi(e, t, "read from private field"), n ? n.call(e) : t.get(e)), H = (e, t, n) => t.has(e) ? ai("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), U = (e, t, n, r) => (oi(e, t, "write to private field"), t.set(e, n), n), W, G, K, q, J, Y, si = new u("CREPE_TOP_BAR"), ci = class {
	constructor(e, t, n) {
		H(this, W), H(this, G), H(this, K), H(this, q, x(!1)), H(this, J, !1), H(this, Y), this.update = (e, t) => {
			V(this, W).style.display = e.editable ? "" : "none", V(this, K).value++;
		}, this.destroy = () => {
			U(this, J, !0), V(this, Y).call(this), V(this, G).unmount(), V(this, W).remove();
		}, U(this, K, x(0));
		let r = document.createElement("div");
		r.className = "milkdown-top-bar";
		let i = () => {
			let t = y(ii, {
				ctx: e,
				config: n,
				version: V(this, K),
				viewReady: V(this, q)
			});
			return t.mount(r), t;
		};
		U(this, W, r), U(this, G, i()), U(this, Y, lt(e, () => {
			V(this, G).unmount(), U(this, G, i());
		})), e.wait(a).then(() => {
			V(this, J) || (V(this, q).value = !0);
		}).catch(() => {});
		let o = t.dom.parentElement;
		o && o.insertBefore(r, o.firstChild), this.update(t);
	}
};
W = /* @__PURE__ */ new WeakMap(), G = /* @__PURE__ */ new WeakMap(), K = /* @__PURE__ */ new WeakMap(), q = /* @__PURE__ */ new WeakMap(), J = /* @__PURE__ */ new WeakMap(), Y = /* @__PURE__ */ new WeakMap();
var X = d({ view: () => ({
	update: () => {},
	destroy: () => {}
}) }, "topBarConfig");
rn(X, {
	displayName: "Ctx<topBarConfig>",
	group: "TopBar"
});
var li = f((e) => {
	let t = e.get(X.key);
	return new n({
		key: si,
		view: t.view
	});
});
rn(li, {
	displayName: "Prose<topBar>",
	group: "TopBar"
});
var ui = (e, t) => {
	e.config(function(e) {
		return (t) => {
			ct(t).update((t) => t.includes(e) ? t : [...t, e]);
		};
	}(F.TopBar)).config((e) => {
		e.set(X.key, { view: (n) => new ci(e, n, t) });
	}).use(X).use(li);
}, di = "(max-width: 767.98px)", Z = "nowo-milkdown-top-bar--grouped", Q = "data-nowo-overflow", ea = {
	"heading-selector": {
		key: "topbar.heading",
		icon: "pilcrow"
	},
	bold: {
		key: "topbar.bold",
		icon: "bold"
	},
	italic: {
		key: "topbar.italic",
		icon: "italic"
	},
	strikethrough: {
		key: "topbar.strikethrough",
		icon: "strikethrough"
	},
	code: {
		key: "topbar.code",
		icon: "code"
	},
	"bullet-list": {
		key: "topbar.bullet_list",
		icon: "list"
	},
	"ordered-list": {
		key: "topbar.ordered_list",
		icon: "list-numbers"
	},
	"task-list": {
		key: "topbar.task_list",
		icon: "list-check"
	},
	link: {
		key: "topbar.link",
		icon: "link"
	},
	image: {
		key: "topbar.image",
		icon: "photo"
	},
	table: {
		key: "topbar.table",
		icon: "table"
	},
	"code-block": {
		key: "topbar.code_block",
		icon: "file-code"
	},
	math: {
		key: "topbar.math",
		icon: "math-function"
	},
	quote: {
		key: "topbar.quote",
		icon: "quote"
	},
	hr: {
		key: "topbar.hr",
		icon: "separator-horizontal"
	}
};
function ta(e) {
	return [{
		label: N(e, "topbar.paragraph"),
		level: null
	}, ...[
		1,
		2,
		3,
		4,
		5,
		6
	].map((t) => ({
		label: N(e, `topbar.h${t}`),
		level: t
	}))];
}
function na(e, t) {
	let n = [];
	return e.addFeature(ui, {
		headingOptions: ta(t),
		buildTopBar: (e) => {
			n.length = 0;
			for (let i of e.build()) for (let e of i.items) {
				if (!e.selector && !e.onRun) continue;
				let a = ea[e.key], o = {
					key: e.key,
					group: i.key,
					label: a ? N(t, a.key) : N(t, "editor.button"),
					...a?.icon ? { icon: a.icon } : {}
				};
				if (e.selector) {
					let t = e.selector;
					o.options = t.options.map((e) => ({
						label: e.label,
						run: e.onSelect
					})), o.current = (e) => t.activeLabel(e);
				} else {
					if (e.key === "link" && e.onRun) {
						let n = e.onRun;
						e.onRun = (e) => {
							t.openLinkPicker ? t.openLinkPicker(e.get(r)) : n(e);
						};
					}
					o.run = e.onRun;
				}
				n.push(o);
			}
		}
	}), n;
}
var $ = (e) => e.classList.contains("top-bar-divider");
function ra(e, t, n, r, i) {
	let a = e.querySelector(".milkdown-top-bar");
	if (!a) return () => void 0;
	let o = typeof matchMedia == "function" ? matchMedia(di) : null, s = document.createElement("button");
	s.type = "button", s.className = "nowo-milkdown-top-bar__more", s.setAttribute("aria-label", N(r, "topbar.more")), s.title = N(r, "topbar.more"), s.setAttribute("aria-haspopup", "menu"), s.setAttribute("aria-expanded", "false"), s.hidden = !0;
	let c = ot("dots-vertical", "nowo-milkdown-top-bar__more-icon");
	c ? s.append(c) : s.textContent = "⋮";
	let l = [], u = [], d = s, f = !1, p = !1, m = new st(t, N(r, "topbar.more"), (e) => {
		d.setAttribute("aria-expanded", "false"), d.removeAttribute("aria-controls"), setTimeout(() => {
			p = m.isOpen;
		}, 0), e && d.focus();
	});
	m.icons = r.menuIcons;
	let h = (e) => {
		let t = "";
		return i.run((n) => {
			t = e.current?.(n) ?? "";
		}), e.options.map((e, n) => ({
			id: `top_bar_heading_${n}`,
			label: e.label,
			checked: e.label === t,
			run: () => {
				i.run(e.run), i.focusEditor();
			}
		}));
	}, g = () => {
		let e = [], t = null;
		for (let n of l) {
			n.group !== t && e.push([]), t = n.group;
			let r = {
				id: `top_bar_${n.key}`,
				label: n.label,
				...n.icon ? { icon: n.icon } : {}
			};
			if (n.options) r.items = h(n);
			else {
				let e = n.run;
				r.run = () => {
					i.run(e), i.focusEditor();
				};
			}
			e[e.length - 1].push(r);
		}
		return e;
	}, _ = (e, t) => {
		m.isOpen && m.closeAll(!1), d = e;
		let n = e.getBoundingClientRect();
		m.open(t, n.left, n.bottom), e.setAttribute("aria-expanded", "true"), e.setAttribute("aria-controls", m.element.id), p = !0;
	}, v = () => {
		l.length && _(s, g());
	};
	s.addEventListener("pointerdown", () => {
		f = p && !m.isOpen;
	}), s.addEventListener("mousedown", (e) => e.preventDefault()), s.addEventListener("click", () => {
		f ? f = !1 : m.isOpen ? m.closeAll(!0) : v();
	}), s.addEventListener("keydown", (e) => {
		(e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), m.isOpen || v());
	});
	let y = (e) => {
		if (e.detail !== 0) return;
		let t = u.find((t) => t.contains(e.target)), r = t ? n[u.indexOf(t)] : void 0;
		if (t && r) {
			if (e.preventDefault(), r.options) {
				let e = t.matches("button") ? t : t.querySelector("button");
				e && _(e, [h(r)]);
			} else i.run(r.run);
		}
	};
	a.addEventListener("click", y), a.append(s);
	let b = () => {
		u.forEach((e, t) => {
			let r = n[t], i = r && (e.matches("button") ? e : e.querySelector("button"));
			r && i && (r.options ? (i.setAttribute("aria-haspopup", "menu"), i.hasAttribute("aria-expanded") || i.setAttribute("aria-expanded", "false")) : (i.setAttribute("aria-label", r.label), i.setAttribute("title", r.label)));
		});
	}, x = (e, t) => e.findIndex((e) => !$(e) && e.getBoundingClientRect().right > t + .5), S = () => {
		let e = a.querySelector(".top-bar-inner"), t = e ? [...e.children] : [];
		t.forEach((e) => e.removeAttribute(Q)), u = t.filter((e) => !$(e)), b();
		let r = o?.matches === !0;
		if (a.classList.toggle(Z, r), l = [], s.hidden = !0, !r || !e) {
			m.isOpen && m.closeAll(!1);
			return;
		}
		let i = x(t, e.getBoundingClientRect().right);
		i >= 0 && (s.hidden = !1, (i = x(t, e.getBoundingClientRect().right)) < 0 && (i = t.length - 1), i > 0 && $(t[i - 1]) && i--, t.slice(i).forEach((e) => e.setAttribute(Q, "")), l = u.filter((e) => e.hasAttribute(Q)).map((e) => n[u.indexOf(e)]).filter((e) => !!e), s.hidden = l.length === 0), !l.length && m.isOpen && m.closeAll(!1);
	}, C = !1, w = () => {
		C || (C = !0, queueMicrotask(() => {
			C = !1, S();
		}));
	}, T = new MutationObserver((e) => {
		e.some((e) => e.target !== a || [...e.addedNodes, ...e.removedNodes].some((e) => e !== s)) && w();
	});
	T.observe(a, {
		childList: !0,
		subtree: !0
	});
	let E = typeof ResizeObserver == "function" ? new ResizeObserver(w) : null;
	return E?.observe(a), o?.addEventListener?.("change", w), S(), () => {
		T.disconnect(), E?.disconnect(), a.removeEventListener("click", y), o?.removeEventListener?.("change", w), m.destroy(), s.remove(), a.classList.remove(Z);
	};
}
export { Z as GROUPED_CLASS, Q as OVERFLOW_ATTR, di as TOP_BAR_GROUP_MEDIA_QUERY, ea as TOP_BAR_ITEMS, na as addTopBar, ta as headingOptions, ra as watchTopBar };
