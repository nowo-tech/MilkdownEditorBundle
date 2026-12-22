// node_modules/.pnpm/@mermaid-js+shared@13.0.0_@mermaid-js+core@13.0.0/node_modules/@mermaid-js/shared/dist/ascii/forms.js
var e = () => ({ form: "rounded" }), t = (e) => ({
	top: e,
	right: e,
	bottom: e,
	left: e
}), n = /* @__PURE__ */ new Map([
	["rect", () => ({})],
	["rounded", e],
	["stadium", e],
	["circle", e],
	["ellipse", e],
	["diam", (e) => ({ marks: t(e.name === "unicode" ? "◇" : "*") })],
	["hex", () => ({ marks: {
		left: "<",
		right: ">"
	} })],
	["fr-rect", () => ({ form: "double-side" })],
	["cyl", () => ({ form: "caps" })],
	["collapsedGroup", () => ({ marker: "+" })]
]);
function r(e, t) {
	return n.get(e)?.(t);
}
export { r as t };
