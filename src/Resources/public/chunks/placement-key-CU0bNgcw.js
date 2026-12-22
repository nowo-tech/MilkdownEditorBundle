// node_modules/.pnpm/@mermaid-js+shared@13.0.0_@mermaid-js+core@13.0.0/node_modules/@mermaid-js/shared/dist/layout/placement-key.js
function e(e, t, n) {
	if (t.layout !== "grid") return e;
	let r = (e) => {
		let t = n(e.id);
		return t === void 0 || t === e.id ? e : {
			...e,
			placement: {
				...e.placement,
				key: t
			}
		};
	};
	return {
		...e,
		nodes: e.nodes.map(r),
		groups: e.groups.map(r)
	};
}
export { e as t };
