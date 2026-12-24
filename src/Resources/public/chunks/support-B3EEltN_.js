import { r as e } from "./entities-53z2R0Bp.js";
// node_modules/.pnpm/@mermaid-js+core@13.0.0/node_modules/@mermaid-js/core/dist/parser-kit/support.js
function t(t) {
	return !t.includes("ﬂ") && !t.includes("¶ß") ? t : t.replace(/ﬂ°(?!°)(\w+)¶ß/g, (t, n) => e(`&${n};`, 0) ? t : `#${n};`).replace(/ﬂ°°/g, "&#").replace(/ﬂ°/g, "&").replace(/¶ß/g, ";");
}
var n = (t) => t.includes("#") ? t.replace(/#(\w+);/g, (t, n) => {
	let r = /^\d+$/.test(n) ? `&#${n};` : `&${n};`;
	return r[1] === "#" || e(r, 0) ? r : t;
}) : t;
export { t as n, n as t };
