import { n as e, o as t, t as n } from "./isObject-B8z7zvJP.js";
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_trimmedEndIndex.js
var r = /\s/, i = /^\s+/;
function a(e) {
	return e && e.slice(0, function(e) {
		for (var t = e.length; t-- && r.test(e.charAt(t)););
		return t;
	}(e) + 1).replace(i, "");
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/toNumber.js
var o = NaN, s = /^[-+]0x[0-9a-f]+$/i, c = /^0b[01]+$/i, l = /^0o[0-7]+$/i, u = parseInt;
function d(t) {
	if (typeof t == "number") return t;
	if (e(t)) return o;
	if (n(t)) {
		var r = typeof t.valueOf == "function" ? t.valueOf() : t;
		t = n(r) ? r + "" : r;
	}
	if (typeof t != "string") return t === 0 ? t : +t;
	t = a(t);
	var i = c.test(t);
	return i || l.test(t) ? u(t.slice(2), i ? 2 : 8) : s.test(t) ? o : +t;
}
// node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/now.js
var f = function() {
	return t.Date.now();
};
export { d as n, f as t };
