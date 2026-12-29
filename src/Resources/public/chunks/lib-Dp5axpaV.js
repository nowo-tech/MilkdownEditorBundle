import { $t as e, A as t, Cn as n, Ct as r, Dt as i, Et as a, Ft as o, Ht as s, It as c, Jt as l, K as u, Lt as d, M as f, P as p, Pt as ee, Q as te, R as ne, St as re, Tt as ie, X as ae, Xt as oe, Yt as m, Z as se, _t as h, at as ce, dt as g, ft as le, g as ue, gt as de, it as et, kt as tt, l as _, lt as nt, ot as rt, pt as v, tt as y, vt as b, wt as it, xt as x, yt as at, z as ot } from "./lib-DngqToqI.js";
import { a as S, c as C, d as w, i as st, n as ct, o as lt, p as T, r as E, s as D, t as O, u as k } from "./lib-A6rTC8Zi.js";
import { a as ut, n as dt, r as en, t as tn } from "./dist-BFkWcDLn.js";
// node_modules/.pnpm/rope-sequence@1.3.4/node_modules/rope-sequence/dist/index.js
var A = 200, j = function() {};
j.prototype.append = function(e) {
	return e.length ? (e = j.from(e), !this.length && e || e.length < A && this.leafAppend(e) || this.length < A && e.leafPrepend(this) || this.appendInner(e)) : this;
}, j.prototype.prepend = function(e) {
	return e.length ? j.from(e).append(this) : this;
}, j.prototype.appendInner = function(e) {
	return new rn(this, e);
}, j.prototype.slice = function(e, t) {
	return e === void 0 && (e = 0), t === void 0 && (t = this.length), e >= t ? j.empty : this.sliceInner(Math.max(0, e), Math.min(this.length, t));
}, j.prototype.get = function(e) {
	if (!(e < 0 || e >= this.length)) return this.getInner(e);
}, j.prototype.forEach = function(e, t, n) {
	t === void 0 && (t = 0), n === void 0 && (n = this.length), t <= n ? this.forEachInner(e, t, n, 0) : this.forEachInvertedInner(e, t, n, 0);
}, j.prototype.map = function(e, t, n) {
	t === void 0 && (t = 0), n === void 0 && (n = this.length);
	var r = [];
	return this.forEach(function(t, n) {
		return r.push(e(t, n));
	}, t, n), r;
}, j.from = function(e) {
	return e instanceof j ? e : e && e.length ? new nn(e) : j.empty;
};
var nn = /* @__PURE__ */ function(e) {
	function t(t) {
		e.call(this), this.values = t;
	}
	e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t;
	var n = {
		length: { configurable: !0 },
		depth: { configurable: !0 }
	};
	return t.prototype.flatten = function() {
		return this.values;
	}, t.prototype.sliceInner = function(e, n) {
		return e == 0 && n == this.length ? this : new t(this.values.slice(e, n));
	}, t.prototype.getInner = function(e) {
		return this.values[e];
	}, t.prototype.forEachInner = function(e, t, n, r) {
		for (var i = t; i < n; i++) if (e(this.values[i], r + i) === !1) return !1;
	}, t.prototype.forEachInvertedInner = function(e, t, n, r) {
		for (var i = t - 1; i >= n; i--) if (e(this.values[i], r + i) === !1) return !1;
	}, t.prototype.leafAppend = function(e) {
		if (this.length + e.length <= A) return new t(this.values.concat(e.flatten()));
	}, t.prototype.leafPrepend = function(e) {
		if (this.length + e.length <= A) return new t(e.flatten().concat(this.values));
	}, n.length.get = function() {
		return this.values.length;
	}, n.depth.get = function() {
		return 0;
	}, Object.defineProperties(t.prototype, n), t;
}(j);
j.empty = new nn([]);
var rn = /* @__PURE__ */ function(e) {
	function t(t, n) {
		e.call(this), this.left = t, this.right = n, this.length = t.length + n.length, this.depth = Math.max(t.depth, n.depth) + 1;
	}
	return e && (t.__proto__ = e), t.prototype = Object.create(e && e.prototype), t.prototype.constructor = t, t.prototype.flatten = function() {
		return this.left.flatten().concat(this.right.flatten());
	}, t.prototype.getInner = function(e) {
		return e < this.left.length ? this.left.get(e) : this.right.get(e - this.left.length);
	}, t.prototype.forEachInner = function(e, t, n, r) {
		var i = this.left.length;
		if (t < i && this.left.forEachInner(e, t, Math.min(n, i), r) === !1 || n > i && this.right.forEachInner(e, Math.max(t - i, 0), Math.min(this.length, n) - i, r + i) === !1) return !1;
	}, t.prototype.forEachInvertedInner = function(e, t, n, r) {
		var i = this.left.length;
		if (t > i && this.right.forEachInvertedInner(e, t - i, Math.max(n, i) - i, r + i) === !1 || n < i && this.left.forEachInvertedInner(e, Math.min(t, i), n, r) === !1) return !1;
	}, t.prototype.sliceInner = function(e, t) {
		if (e == 0 && t == this.length) return this;
		var n = this.left.length;
		return t <= n ? this.left.slice(e, t) : e >= n ? this.right.slice(e - n, t - n) : this.left.slice(e, n).append(this.right.slice(0, t - n));
	}, t.prototype.leafAppend = function(e) {
		var n = this.right.leafAppend(e);
		if (n) return new t(this.left, n);
	}, t.prototype.leafPrepend = function(e) {
		var n = this.left.leafPrepend(e);
		if (n) return new t(n, this.right);
	}, t.prototype.appendInner = function(e) {
		return this.left.depth >= Math.max(this.right.depth, e.depth) + 1 ? new t(this.left, new t(this.right, e)) : new t(this, e);
	}, t;
}(j), an = 500, M = class e {
	constructor(e, t) {
		this.items = e, this.eventCount = t;
	}
	popEvent(t, n) {
		if (this.eventCount == 0) return null;
		let r = this.items.length;
		for (;; r--) if (this.items.get(r - 1).selection) {
			--r;
			break;
		}
		let i, a;
		n && (i = this.remapping(r, this.items.length), a = i.maps.length);
		let o = t.tr, s, c, l = [], u = [];
		return this.items.forEach((t, n) => {
			if (!t.step) i || (i = this.remapping(r, n + 1), a = i.maps.length), a--, u.push(t);
			else {
				if (i) {
					u.push(new N(t.map));
					let e = t.step.map(i.slice(a)), n;
					e && o.maybeStep(e).doc && (n = o.mapping.maps[o.mapping.maps.length - 1], l.push(new N(n, void 0, void 0, l.length + u.length))), a--, n && i.appendMap(n, a);
				} else o.maybeStep(t.step);
				if (t.selection) return s = i ? t.selection.map(i.slice(a)) : t.selection, c = new e(this.items.slice(0, r).append(u.reverse().concat(l)), this.eventCount - 1), !1;
			}
		}, this.items.length, 0), {
			remaining: c,
			transform: o,
			selection: s
		};
	}
	addTransform(t, n, r, i) {
		let a = [], o = this.eventCount, s = this.items, c = !i && s.length ? s.get(s.length - 1) : null;
		for (let e = 0; e < t.steps.length; e++) {
			let r = t.steps[e].invert(t.docs[e]), l = new N(t.mapping.maps[e], r, n), u;
			(u = c && c.merge(l)) && (l = u, e ? a.pop() : s = s.slice(0, s.length - 1)), a.push(l), n &&= (o++, void 0), i || (c = l);
		}
		let l = o - r.depth;
		return l > sn && (s = on(s, l), o -= l), new e(s.append(a), o);
	}
	remapping(e, t) {
		let n = new ie();
		return this.items.forEach((t, r) => {
			let i = t.mirrorOffset != null && r - t.mirrorOffset >= e ? n.maps.length - t.mirrorOffset : void 0;
			n.appendMap(t.map, i);
		}, e, t), n;
	}
	addMaps(t) {
		return this.eventCount == 0 ? this : new e(this.items.append(t.map((e) => new N(e))), this.eventCount);
	}
	rebased(t, n) {
		if (!this.eventCount) return this;
		n = Math.min(this.items.length, n);
		let r = [], i = this.items.length - n, a = t.mapping, o = t.steps.length, s = this.eventCount;
		this.items.forEach((e) => {
			e.selection && s--;
		}, i);
		let c = n;
		this.items.forEach((e) => {
			let n = a.getMirror(--c);
			if (n == null) return;
			o = Math.min(o, n);
			let i = a.maps[n];
			if (e.step) {
				let o = t.steps[n].invert(t.docs[n]), l = e.selection && e.selection.map(a.slice(c + 1, n));
				l && s++, r.push(new N(i, o, l));
			} else r.push(new N(i));
		}, i);
		let l = [];
		for (let e = n; e < o; e++) l.push(new N(a.maps[e]));
		let u = this.items.slice(0, i).append(l).append(r), d = new e(u, s);
		return d.emptyItemCount() > an && (d = d.compress(this.items.length - r.length)), d;
	}
	emptyItemCount() {
		let e = 0;
		return this.items.forEach((t) => {
			t.step || e++;
		}), e;
	}
	compress(t = this.items.length) {
		let n = this.remapping(0, t), r = n.maps.length, i = [], a = 0;
		return this.items.forEach((e, o) => {
			if (o >= t) i.push(e), e.selection && a++;
			else if (e.step) {
				let t = e.step.map(n.slice(r)), o = t && t.getMap();
				if (r--, o && n.appendMap(o, r), t) {
					let s = e.selection && e.selection.map(n.slice(r));
					s && a++;
					let c = new N(o.invert(), t, s), l, u = i.length - 1;
					(l = i.length && i[u].merge(c)) ? i[u] = l : i.push(c);
				}
			} else e.map && r--;
		}, this.items.length, 0), new e(j.from(i.reverse()), a);
	}
};
M.empty = new M(j.empty, 0);
function on(e, t) {
	let n;
	return e.forEach((e, r) => {
		if (e.selection && t-- == 0) return n = r, !1;
	}), e.slice(n);
}
var N = class e {
	constructor(e, t, n, r) {
		this.map = e, this.step = t, this.selection = n, this.mirrorOffset = r;
	}
	merge(t) {
		if (this.step && t.step && !t.selection) {
			let n = t.step.merge(this.step);
			if (n) return new e(n.getMap().invert(), n, this.selection);
		}
	}
}, P = class {
	constructor(e, t, n, r, i, a) {
		this.done = e, this.undone = t, this.prevRanges = n, this.prevTime = r, this.prevComposition = i, this.selectionMoved = a;
	}
}, sn = 20;
function cn(e, t, n, r) {
	let i = n.getMeta(I), a;
	if (i) return i.historyState;
	n.getMeta(ir) && (e = new P(e.done, e.undone, null, 0, -1, e.selectionMoved));
	let o = n.getMeta("appendedTransaction");
	if (n.steps.length == 0) return e.selectionMoved || !n.selectionSet ? e : new P(e.done, e.undone, e.prevRanges, e.prevTime, e.prevComposition, !0);
	if (o && o.getMeta(I)) return o.getMeta(I).redo ? new P(e.done.addTransform(n, void 0, r, F(t)), e.undone, un(n.mapping.maps), e.prevTime, e.prevComposition, e.selectionMoved) : new P(e.done, e.undone.addTransform(n, void 0, r, F(t)), null, e.prevTime, e.prevComposition, e.selectionMoved);
	if (n.getMeta("addToHistory") !== !1 && !(o && o.getMeta("addToHistory") === !1)) {
		let i = n.getMeta("composition"), a = e.prevTime == 0 || !o && e.prevComposition != i && (e.prevTime < (n.time || 0) - r.newGroupDelay || !ln(n, e.prevRanges)), s = o ? dn(e.prevRanges, n.mapping) : un(n.mapping.maps);
		return new P(e.done.addTransform(n, a ? t.selection.getBookmark() : void 0, r, F(t)), M.empty, s, n.time, i ?? e.prevComposition, !1);
	}
	return (a = n.getMeta("rebased")) ? new P(e.done.rebased(n, a), e.undone.rebased(n, a), dn(e.prevRanges, n.mapping), e.prevTime, e.prevComposition, e.selectionMoved) : new P(e.done.addMaps(n.mapping.maps), e.undone.addMaps(n.mapping.maps), dn(e.prevRanges, n.mapping), e.prevTime, e.prevComposition, e.selectionMoved);
}
function ln(e, t) {
	if (!t) return !1;
	if (!e.docChanged) return !0;
	let n = !1;
	return e.mapping.maps[0].forEach((e, r) => {
		for (let i = 0; i < t.length; i += 2) e <= t[i + 1] && r >= t[i] && (n = !0);
	}), n;
}
function un(e) {
	let t = [];
	for (let n = e.length - 1; n >= 0 && t.length == 0; n--) e[n].forEach((e, n, r, i) => t.push(r, i));
	return t;
}
function dn(e, t) {
	if (!e) return null;
	let n = [];
	for (let r = 0; r < e.length; r += 2) {
		let i = t.map(e[r], 1), a = t.map(e[r + 1], -1);
		i <= a && n.push(i, a);
	}
	return n;
}
function er(e, t) {
	for (let n = 0; n < t.steps.length; n++) {
		let r = t.mapping.maps[n], i = -1;
		if (r.forEach((e, t) => i = t), i < 0) {
			let e = t.steps[n];
			(e instanceof re || e instanceof a) && (i = e.to);
		}
		if (i > -1) return at.near(e.doc.resolve(i));
	}
	return e.selection;
}
function tr(e, t, n) {
	let r = F(t), i = I.get(t).spec.config, a = (n ? e.undone : e.done).popEvent(t, r);
	if (!a) return null;
	let o = a.selection.resolve(a.transform.doc), s = (n ? e.done : e.undone).addTransform(a.transform, (e.selectionMoved ? er(t, a.transform) : t.selection).getBookmark(), i, r), c = new P(n ? s : a.remaining, n ? a.remaining : s, null, 0, -1, !0);
	return a.transform.setSelection(o).setMeta(I, {
		redo: n,
		historyState: c
	});
}
var nr = !1, rr = null;
function F(e) {
	let t = e.plugins;
	if (rr != t) {
		nr = !1, rr = t;
		for (let e = 0; e < t.length; e++) if (t[e].spec.historyPreserveItems) {
			nr = !0;
			break;
		}
	}
	return nr;
}
var I = new b("history"), ir = new b("closeHistory");
function ar(e = {}) {
	return e = {
		depth: e.depth || 100,
		newGroupDelay: e.newGroupDelay || 500
	}, new h({
		key: I,
		state: {
			init() {
				return new P(M.empty, M.empty, null, 0, -1, !1);
			},
			apply(t, n, r) {
				return cn(n, r, t, e);
			}
		},
		config: e,
		props: { handleDOMEvents: { beforeinput(e, t) {
			let n = t.inputType, r = n == "historyUndo" ? sr : n == "historyRedo" ? cr : null;
			return !r || !e.editable ? !1 : (t.preventDefault(), r(e.state, e.dispatch));
		} } }
	});
}
function or(e, t) {
	return (n, r) => {
		let i = I.getState(n);
		if (!i || (e ? i.undone : i.done).eventCount == 0) return !1;
		if (r) {
			let a = tr(i, n, e);
			a && r(t ? a.scrollIntoView() : a);
		}
		return !0;
	};
}
var sr = or(!1, !0), cr = or(!0, !0);
// node_modules/.pnpm/mdast-util-definitions@6.0.0/node_modules/mdast-util-definitions/lib/index.js
function lr(e) {
	let t = /* @__PURE__ */ new Map();
	if (!e || !e.type) throw Error("mdast-util-definitions expected node");
	return l(e, "definition", function(e) {
		let n = ur(e.identifier);
		n && !t.get(n) && t.set(n, e);
	}), function(e) {
		let n = ur(e);
		return t.get(n);
	};
}
function ur(e) {
	return String(e || "").toUpperCase();
}
// node_modules/.pnpm/remark-inline-links@7.0.0/node_modules/remark-inline-links/lib/index.js
function dr() {
	return function(e) {
		let t = lr(e);
		l(e, function(e, n, r) {
			if (e.type === "definition" && r !== void 0 && typeof n == "number") return r.children.splice(n, 1), [m, n];
			if (e.type === "imageReference" || e.type === "linkReference") {
				let i = t(e.identifier);
				if (i && r && typeof n == "number") return r.children[n] = e.type === "imageReference" ? {
					type: "image",
					url: i.url,
					title: i.title,
					alt: e.alt
				} : {
					type: "link",
					url: i.url,
					title: i.title,
					children: e.children
				}, [m, n];
			}
		});
	};
}
// node_modules/.pnpm/@milkdown+preset-commonmark@7.27.0_@types+mdast@4.0.4_micromark-util-types@2.0.3_micromark@4.0.3/node_modules/@milkdown/preset-commonmark/lib/index.js
var ei = (e, t) => (e.marker || t.options[e.type]) === "_" ? "_" : "*", ti = (e) => e.markerContext ??= { ownMarkerOnly: /* @__PURE__ */ new WeakSet() };
function ni(e, t, n) {
	return Object.assign((n, r, i, a) => {
		let o = ei(n, i).repeat(t), s = i.enter(e), c = i.createTracker(a), l = c.move(o);
		return l += c.move(i.containerPhrasing(n, {
			before: l,
			after: o.charAt(0),
			...c.current()
		})), l += c.move(o), s(), l;
	}, {
		attention: (r, i) => {
			let a = ei(r, i), o = a === "*" ? "_" : "*";
			return {
				construct: e,
				markers: n.ownMarkerOnly.has(i) ? [a] : [a, o],
				sizes: [t]
			};
		},
		peek: (e, t, n) => ei(e, n)
	});
}
var ri = (e) => e.type === "strong" || e.type === "emphasis" || !!e.children?.some(ri), ii = (e) => {
	if (e.type === "text") return String(e.value).replace(/\s+/g, "");
	let t = typeof e.value == "string" ? e.value : e.alt, n = typeof t == "string" ? t.replace(/\s+/g, "") : "";
	return `<${e.type}>${n}${(e.children ?? []).map(ii).join("")}</>`;
};
function ai(e, t, n) {
	let { ownMarkerOnly: r } = n;
	return (n, i, a, o) => {
		if (r.has(a) || !ri(n)) return e(n, i, a, o);
		r.add(a);
		let s, c;
		try {
			s = e(n, i, a, o);
		} finally {
			r.delete(a);
		}
		try {
			c = t(s).children;
		} catch {
			c = void 0;
		}
		return c?.length === 1 && ii(c[0]) === ii(n) ? s : e(n, i, a, o);
	};
}
function oi(e) {
	return e instanceof re || e instanceof a ? [e.from, e.to] : e instanceof it || e instanceof r || e instanceof i ? [e.pos, e.pos + 1] : null;
}
function si(e, t, n = !1) {
	let r = [];
	return e.forEach((e) => {
		e.steps.forEach((i, a) => {
			let o = e.mapping.maps[a];
			r = r.map(([e, t]) => [o.map(e, -1), o.map(t, 1)]);
			let s = e.docs[a + 1] ?? e.doc, c = (e, n) => {
				t(s, e, n) && r.push([e, n]);
			};
			o.forEach((e, t, n, r) => c(n, r));
			let l = n ? null : oi(i);
			l && c(...l);
		});
	}), r;
}
function ci(e) {
	let t = { ...e };
	return t.position &&= {
		start: { ...t.position.start },
		end: { ...t.position.end }
	}, delete t.children, t;
}
var li = "<br />", ui = /^<br\s*\/?\s*>$/i, di = (e) => typeof e == "string" && ui.test(e.trim()), L = (e) => e === "-" || e === "*" || e === "+", R = (e) => e === "." || e === ")", ea = (e) => e.type.name === "heading" && Number(e.attrs.level) >= 3, ta = (e) => e.type.name === "hardbreak", na = (e) => e.isText && e.marks.every((e) => !e.type.spec.code) && /^[ \t]*$/.test(e.text);
function ra(e) {
	let t = e.childCount;
	for (let n = e.childCount - 1; n >= 0; n--) {
		let r = e.child(n);
		if (ta(r)) t = n;
		else if (!na(r)) break;
	}
	let n = 0;
	for (let r = 0; r < t; r++) n += e.child(r).nodeSize;
	return e.cut(0, n);
}
function z(e, t) {
	return Object.assign(e, { meta: {
		package: "@milkdown/preset-commonmark",
		...t
	} }), e;
}
var ia = /* @__PURE__ */ (() => {
	let e = st("emphasis");
	return z(e, {
		displayName: "Attr<emphasis>",
		group: "Emphasis"
	}), e;
})(), B = /* @__PURE__ */ (() => {
	let e = S("emphasis", (e) => ({
		attrs: { marker: {
			default: e.get(f).emphasis || "*",
			validate: "string"
		} },
		parseDOM: [
			{ tag: "i" },
			{ tag: "em" },
			{
				style: "font-style",
				getAttrs: (e) => e === "italic"
			}
		],
		toDOM: (t) => ["em", e.get(ia.key)(t)],
		parseMarkdown: {
			match: (e) => e.type === "emphasis",
			runner: (e, t, n) => {
				e.hasMark(n) ? e.next(t.children) : (e.openMark(n, { marker: t.marker }), e.next(t.children), e.closeMark(n));
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "emphasis",
			runner: (e, t) => {
				e.withMark(t, "emphasis", void 0, { marker: t.attrs.marker });
			}
		}
	}));
	return z(e.mark, {
		displayName: "MarkSchema<emphasis>",
		group: "Emphasis"
	}), z(e.ctx, {
		displayName: "MarkSchemaCtx<emphasis>",
		group: "Emphasis"
	}), e;
})(), aa = /* @__PURE__ */ (() => {
	let e = O("ToggleEmphasis", (e) => () => le(B.type(e)));
	return z(e, {
		displayName: "Command<toggleEmphasisCommand>",
		group: "Emphasis"
	}), e;
})(), oa = /* @__PURE__ */ (() => {
	let e = E((e) => y(/(?:^|[^*])\*(?!\s)([^*]+?)(?<!\s)\*$/, B.type(e), {
		getAttr: () => ({ marker: "*" }),
		updateCaptured: ({ fullMatch: e, start: t }) => e.startsWith("*") ? {} : {
			fullMatch: e.slice(1),
			start: t + 1
		}
	}));
	return z(e, {
		displayName: "InputRule<emphasis>|Star",
		group: "Emphasis"
	}), e;
})(), sa = /* @__PURE__ */ (() => {
	let e = E((e) => y(/\b_(?![_\s])(.*?[^_\s])_$/, B.type(e), {
		getAttr: () => ({ marker: "_" }),
		updateCaptured: ({ fullMatch: e, start: t }) => e.startsWith("_") ? {} : {
			fullMatch: e.slice(1),
			start: t + 1
		}
	}));
	return z(e, {
		displayName: "InputRule<emphasis>|Underscore",
		group: "Emphasis"
	}), e;
})(), ca = /* @__PURE__ */ (() => {
	let e = T("emphasisKeymap", { ToggleEmphasis: {
		shortcuts: "Mod-i",
		command: (e) => {
			let t = e.get(_);
			return () => t.call(aa.key);
		}
	} });
	return z(e.ctx, {
		displayName: "KeymapCtx<emphasis>",
		group: "Emphasis"
	}), z(e.shortcuts, {
		displayName: "Keymap<emphasis>",
		group: "Emphasis"
	}), e;
})(), la = /* @__PURE__ */ (() => {
	let e = st("strong");
	return z(e, {
		displayName: "Attr<strong>",
		group: "Strong"
	}), e;
})(), V = /* @__PURE__ */ (() => {
	let e = S("strong", (e) => ({
		attrs: { marker: {
			default: e.get(f).strong || "*",
			validate: "string"
		} },
		parseDOM: [
			{
				tag: "b",
				getAttrs: (e) => e.style.fontWeight != "normal" && null
			},
			{ tag: "strong" },
			{
				style: "font-style",
				getAttrs: (e) => e === "bold"
			},
			{
				style: "font-weight=400",
				clearMark: (e) => e.type.name == "strong"
			},
			{
				style: "font-weight",
				getAttrs: (e) => /^(bold(er)?|[5-9]\d{2,})$/.test(e) && null
			}
		],
		toDOM: (t) => ["strong", e.get(la.key)(t)],
		parseMarkdown: {
			match: (e) => e.type === "strong",
			runner: (e, t, n) => {
				e.hasMark(n) ? e.next(t.children) : (e.openMark(n, { marker: t.marker }), e.next(t.children), e.closeMark(n));
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "strong",
			runner: (e, t) => {
				e.withMark(t, "strong", void 0, { marker: t.attrs.marker });
			}
		}
	}));
	return z(e.mark, {
		displayName: "MarkSchema<strong>",
		group: "Strong"
	}), z(e.ctx, {
		displayName: "MarkSchemaCtx<strong>",
		group: "Strong"
	}), e;
})(), ua = /* @__PURE__ */ (() => {
	let e = O("ToggleStrong", (e) => () => le(V.type(e)));
	return z(e, {
		displayName: "Command<toggleStrongCommand>",
		group: "Strong"
	}), e;
})(), da = /* @__PURE__ */ (() => {
	let e = E((e) => y(/(?<![\w:/])(\*\*|__)(?![\s*_])((?:(?!\1)[\s\S])+?)(?<![\s*_])\1(?![\w/])$/, V.type(e), { getAttr: (e) => ({ marker: e[0].startsWith("*") ? "*" : "_" }) }));
	return z(e, {
		displayName: "InputRule<strong>",
		group: "Strong"
	}), e;
})(), eo = /* @__PURE__ */ (() => {
	let e = T("strongKeymap", { ToggleBold: {
		shortcuts: ["Mod-b"],
		command: (e) => {
			let t = e.get(_);
			return () => t.call(ua.key);
		}
	} });
	return z(e.ctx, {
		displayName: "KeymapCtx<strong>",
		group: "Strong"
	}), z(e.shortcuts, {
		displayName: "Keymap<strong>",
		group: "Strong"
	}), e;
})(), to = /* @__PURE__ */ (() => {
	let e = st("inlineCode");
	return z(e, {
		displayName: "Attr<inlineCode>",
		group: "InlineCode"
	}), e;
})(), H = /* @__PURE__ */ (() => {
	let e = S("inlineCode", (e) => ({
		priority: 100,
		code: !0,
		inclusive: !1,
		parseDOM: [{ tag: "code" }],
		toDOM: (t) => ["code", e.get(to.key)(t)],
		parseMarkdown: {
			match: (e) => e.type === "inlineCode",
			runner: (e, t, n) => {
				e.openMark(n), e.addText(t.value), e.closeMark(n);
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "inlineCode",
			runner: (e, t, n) => (e.withMark(t, "inlineCode", n.text || ""), !0)
		}
	}));
	return z(e.mark, {
		displayName: "MarkSchema<inlineCode>",
		group: "InlineCode"
	}), z(e.ctx, {
		displayName: "MarkSchemaCtx<inlineCode>",
		group: "InlineCode"
	}), e;
})(), no = /* @__PURE__ */ (() => {
	let e = O("ToggleInlineCode", (e) => () => (t, n) => {
		let { selection: r, tr: i } = t, { from: a, to: o, $from: s } = r;
		if (r.empty) {
			let r = H.type(e);
			return s.parent.type.allowsMarkType(r) ? (n?.(te(t, r) ? i.removeStoredMark(r) : i.setStoredMarks([r.create()])), !0) : !1;
		}
		return t.doc.rangeHasMark(a, o, H.type(e)) ? (n?.(i.removeMark(a, o, H.type(e))), !0) : (Object.keys(t.schema.marks).filter((e) => e !== H.type.name).map((e) => t.schema.marks[e]).forEach((e) => {
			i.removeMark(a, o, e);
		}), n?.(i.addMark(a, o, H.type(e).create())), !0);
	});
	return z(e, {
		displayName: "Command<toggleInlineCodeCommand>",
		group: "InlineCode"
	}), e;
})(), ro = /* @__PURE__ */ (() => {
	let e = E((e) => y(/(?:`)([^`]+)(?:`)$/, H.type(e)));
	return z(e, {
		displayName: "InputRule<inlineCodeInputRule>",
		group: "InlineCode"
	}), e;
})(), io = /* @__PURE__ */ (() => {
	let e = T("inlineCodeKeymap", { ToggleInlineCode: {
		shortcuts: "Mod-e",
		command: (e) => {
			let t = e.get(_);
			return () => t.call(no.key);
		}
	} });
	return z(e.ctx, {
		displayName: "KeymapCtx<inlineCode>",
		group: "InlineCode"
	}), z(e.shortcuts, {
		displayName: "Keymap<inlineCode>",
		group: "InlineCode"
	}), e;
})(), ao = /* @__PURE__ */ new Set([
	"http:",
	"https:",
	"mailto:",
	"tel:",
	"ftp:"
]);
function oo(e) {
	return e <= 32 || e >= 127 && e <= 160 || e >= 8203 && e <= 8205 || e === 8232 || e === 8233 || e === 65279;
}
function so(e) {
	let t = "";
	for (let n of e) oo(n.codePointAt(0) ?? 0) || (t += n);
	return t;
}
function co(e) {
	if (typeof e != "string") return "";
	let t = e.trim();
	if (!t) return "";
	let n = so(t), r = /^([a-z][a-z0-9+.-]*):/i.exec(n)?.[1];
	return !r || ao.has(`${r.toLowerCase()}:`) ? t : "";
}
var lo = /* @__PURE__ */ (() => {
	let e = st("link");
	return z(e, {
		displayName: "Attr<link>",
		group: "Link"
	}), e;
})(), U = /* @__PURE__ */ (() => {
	let e = S("link", (e) => ({
		attrs: {
			href: { validate: "string" },
			title: {
				default: null,
				validate: "string|null"
			}
		},
		inclusive: !1,
		parseDOM: [{
			tag: "a[href]",
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw n(e);
				return {
					href: e.getAttribute("href"),
					title: e.getAttribute("title")
				};
			}
		}],
		toDOM: (t) => ["a", {
			...e.get(lo.key)(t),
			...t.attrs,
			href: co(t.attrs.href)
		}],
		parseMarkdown: {
			match: (e) => e.type === "link",
			runner: (e, t, n) => {
				let r = t.url, i = t.title;
				e.openMark(n, {
					href: r,
					title: i
				}), e.next(t.children), e.closeMark(n);
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "link",
			runner: (e, t) => {
				e.withMark(t, "link", void 0, {
					title: t.attrs.title,
					url: t.attrs.href
				});
			}
		}
	}));
	return z(e.ctx, {
		displayName: "MarkSchemaCtx<link>",
		group: "Link"
	}), z(e.mark, {
		displayName: "MarkSchema<link>",
		group: "Link"
	}), e;
})(), uo = /* @__PURE__ */ (() => {
	let e = O("ToggleLink", (e) => (t = {}) => le(U.type(e), t));
	return z(e, {
		displayName: "Command<toggleLinkCommand>",
		group: "Link"
	}), e;
})(), es = /* @__PURE__ */ (() => {
	let e = O("UpdateLink", (e) => (t = {}) => (n, r) => {
		if (!r) return !1;
		let i, a = -1, { selection: o } = n, { from: s, to: c } = o;
		if (n.doc.nodesBetween(s, s === c ? c + 1 : c, (t, n) => {
			if (U.type(e).isInSet(t.marks)) return i = t, a = n, !1;
		}), !i) return !1;
		let l = i.marks.find(({ type: t }) => t === U.type(e));
		if (!l) return !1;
		let u = a, d = a + i.nodeSize, { tr: f } = n, p = U.type(e).create({
			...l.attrs,
			...t
		});
		return p ? (r(f.removeMark(u, d, l).addMark(u, d, p).setSelection(new x(f.selection.$anchor)).scrollIntoView()), !0) : !1;
	});
	return z(e, {
		displayName: "Command<updateLinkCommand>",
		group: "Link"
	}), e;
})(), ts = /* @__PURE__ */ (() => {
	let e = C("doc", () => ({
		content: "block+",
		parseMarkdown: {
			match: ({ type: e }) => e === "root",
			runner: (e, t, n) => {
				e.injectRoot(t, n);
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "doc",
			runner: (e, t) => {
				let n = t.childCount > 0 ? t.child(t.childCount - 1) : null, r = n?.type.name === "paragraph" && n.content.size === 0 ? t.content.cut(0, t.content.size - n.nodeSize) : t.content;
				e.injectRoot("root", r);
			}
		}
	}));
	return z(e.node, {
		displayName: "NodeSchema<doc>",
		group: "Doc"
	}), z(e.ctx, {
		displayName: "NodeSchemaCtx<doc>",
		group: "Doc"
	}), e;
})(), ns = Object.freeze([
	"root",
	"blockquote",
	"listItem",
	"footnoteDefinition"
]), rs = /* @__PURE__ */ new Set([
	"paragraph",
	"heading",
	"tableCell",
	"link",
	"linkReference",
	"emphasis",
	"strong",
	"delete",
	"footnote"
]), is = /* @__PURE__ */ (() => {
	let e = ct(ns, "blockContainerTypes");
	return z(e, {
		displayName: "Ctx<blockContainerTypes>",
		group: "Remark"
	}), e;
})(), as = /* @__PURE__ */ new Set();
function os(e) {
	let t = e.isInjected(is.key) ? e.get(is.key) : ns, n = /* @__PURE__ */ new Set();
	for (let e of t) rs.has(e) ? as.has(e) || (as.add(e), console.warn(`[milkdown/preset-commonmark] "${e}" holds phrasing content and cannot be a block container; it is ignored in blockContainerTypes.`)) : n.add(e);
	return n;
}
var ss = /* @__PURE__ */ new Set(["paragraph", "tableCell"]);
function cs(e, t) {
	return oe(e, (e) => e.type === "html" && di(e.value), (e, n) => {
		let r = n[n.length - 1];
		if (r) {
			if (ss.has(r.type)) r.children.length === 1 && (r.children = []);
			else if (t.has(r.type)) {
				let t = e;
				return t.children = [], delete t.value, t.type = "paragraph", m;
			}
		}
	});
}
var ls = (e, t, n) => {
	if (e.type !== "paragraph" || e.children?.length !== 1) return;
	let r = e.children[0];
	if (r.type === "html" && di(r.value) && "spread" in n && n.spread === !1 && (n.type !== "listItem" || typeof n.checked != "boolean" || n.children[0] !== e)) return 1;
}, us = (e) => e.isInjected(ds.options.key), ds = /* @__PURE__ */ (() => {
	let e = w("remark-preserve-empty-line", (e) => function() {
		let t = this.data();
		return t.toMarkdownExtensions ??= [], t.toMarkdownExtensions.push({ join: [ls] }), (t) => cs(t, os(e));
	});
	return z(e.plugin, {
		displayName: "Remark<remarkPreserveEmptyLine>",
		group: "Remark"
	}), z(e.options, {
		displayName: "RemarkConfig<remarkPreserveEmptyLine>",
		group: "Remark"
	}), e;
})(), ec = /* @__PURE__ */ (() => {
	let e = D("paragraph");
	return z(e, {
		displayName: "Attr<paragraph>",
		group: "Paragraph"
	}), e;
})(), W = /* @__PURE__ */ (() => {
	let e = C("paragraph", (e) => ({
		content: "inline*",
		group: "block",
		parseDOM: [{ tag: "p" }],
		toDOM: (t) => [
			"p",
			e.get(ec.key)(t),
			0
		],
		parseMarkdown: {
			match: (e) => e.type === "paragraph",
			runner: (e, t, n) => {
				e.openNode(n), t.children ? e.next(t.children) : e.addText(t.value || ""), e.closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "paragraph",
			runner: (t, n) => {
				t.openNode("paragraph");
				let r = ra(n.content);
				r.size === 0 && us(e) ? t.addNode("html", void 0, li) : t.next(r), t.closeNode();
			}
		}
	}));
	return z(e.node, {
		displayName: "NodeSchema<paragraph>",
		group: "Paragraph"
	}), z(e.ctx, {
		displayName: "NodeSchemaCtx<paragraph>",
		group: "Paragraph"
	}), e;
})(), tc = /* @__PURE__ */ (() => {
	let e = O("TurnIntoText", (e) => () => g(W.type(e)));
	return z(e, {
		displayName: "Command<turnIntoTextCommand>",
		group: "Paragraph"
	}), e;
})(), nc = /* @__PURE__ */ (() => {
	let e = T("paragraphKeymap", { TurnIntoText: {
		shortcuts: "Mod-Alt-0",
		command: (e) => {
			let t = e.get(_);
			return () => t.call(tc.key);
		}
	} });
	return z(e.ctx, {
		displayName: "KeymapCtx<paragraph>",
		group: "Paragraph"
	}), z(e.shortcuts, {
		displayName: "Keymap<paragraph>",
		group: "Paragraph"
	}), e;
})(), rc = [
	,
	,
	,
	,
	,
	,
].fill(0).map((e, t) => t + 1);
function ic(e) {
	return e.textContent.toLowerCase().trim().replace(/\s+/g, "-");
}
var G = /* @__PURE__ */ (() => {
	let e = ct(ic, "headingIdGenerator");
	return z(e, {
		displayName: "Ctx<HeadingIdGenerator>",
		group: "Heading"
	}), e;
})(), ac = /* @__PURE__ */ (() => {
	let e = D("heading");
	return z(e, {
		displayName: "Attr<heading>",
		group: "Heading"
	}), e;
})(), K = /* @__PURE__ */ (() => {
	let e = C("heading", (e) => {
		let t = e.get(G.key);
		return {
			content: "inline*",
			group: "block",
			defining: !0,
			attrs: {
				id: {
					default: "",
					validate: "string"
				},
				level: {
					default: 1,
					validate: "number"
				}
			},
			parseDOM: rc.map((e) => ({
				tag: `h${e}`,
				getAttrs: (t) => {
					if (!(t instanceof HTMLElement)) throw n(t);
					return {
						level: e,
						id: t.id
					};
				}
			})),
			toDOM: (n) => [
				`h${n.attrs.level}`,
				{
					...e.get(ac.key)(n),
					id: n.attrs.id || t(n)
				},
				0
			],
			parseMarkdown: {
				match: ({ type: e }) => e === "heading",
				runner: (e, t, n) => {
					let r = t.depth;
					e.openNode(n, { level: r }), e.next(t.children), e.closeNode();
				}
			},
			toMarkdown: {
				match: (e) => e.type.name === "heading",
				runner: (e, t) => {
					e.openNode("heading", void 0, { depth: t.attrs.level }), function(e, t) {
						e.next(ra(t.content));
					}(e, t), e.closeNode();
				}
			}
		};
	});
	return z(e.node, {
		displayName: "NodeSchema<heading>",
		group: "Heading"
	}), z(e.ctx, {
		displayName: "NodeSchemaCtx<heading>",
		group: "Heading"
	}), e;
})(), oc = /* @__PURE__ */ (() => {
	let e = E((e) => ce(/^(?<hashes>#+)\s$/, K.type(e), (t) => {
		let n = t.groups?.hashes?.length || 0, { $from: r } = e.get(ue).state.selection, i = r.node();
		if (i.type.name === "heading") {
			let e = Number(i.attrs.level) + Number(n);
			return e > 6 && (e = 6), { level: e };
		}
		return { level: n };
	}));
	return z(e, {
		displayName: "InputRule<wrapInHeadingInputRule>",
		group: "Heading"
	}), e;
})(), q = /* @__PURE__ */ (() => {
	let e = O("WrapInHeading", (e) => (t) => (t ??= 1) < 1 ? g(W.type(e)) : g(K.type(e), { level: t }));
	return z(e, {
		displayName: "Command<wrapInHeadingCommand>",
		group: "Heading"
	}), e;
})(), sc = /* @__PURE__ */ (() => {
	let e = O("DowngradeHeading", (e) => () => (t, n, r) => {
		let { $from: i } = t.selection, a = i.node();
		if (a.type !== K.type(e) || !t.selection.empty || i.parentOffset !== 0) return !1;
		let o = a.attrs.level - 1;
		return o ? (n?.(t.tr.setNodeMarkup(t.selection.$from.before(), void 0, {
			...a.attrs,
			level: o
		})), !0) : g(W.type(e))(t, n, r);
	});
	return z(e, {
		displayName: "Command<downgradeHeadingCommand>",
		group: "Heading"
	}), e;
})(), cc = /* @__PURE__ */ (() => {
	let e = T("headingKeymap", {
		TurnIntoH1: {
			shortcuts: "Mod-Alt-1",
			command: (e) => {
				let t = e.get(_);
				return () => t.call(q.key, 1);
			}
		},
		TurnIntoH2: {
			shortcuts: "Mod-Alt-2",
			command: (e) => {
				let t = e.get(_);
				return () => t.call(q.key, 2);
			}
		},
		TurnIntoH3: {
			shortcuts: "Mod-Alt-3",
			command: (e) => {
				let t = e.get(_);
				return () => t.call(q.key, 3);
			}
		},
		TurnIntoH4: {
			shortcuts: "Mod-Alt-4",
			command: (e) => {
				let t = e.get(_);
				return () => t.call(q.key, 4);
			}
		},
		TurnIntoH5: {
			shortcuts: "Mod-Alt-5",
			command: (e) => {
				let t = e.get(_);
				return () => t.call(q.key, 5);
			}
		},
		TurnIntoH6: {
			shortcuts: "Mod-Alt-6",
			command: (e) => {
				let t = e.get(_);
				return () => t.call(q.key, 6);
			}
		},
		DowngradeHeading: {
			shortcuts: ["Delete", "Backspace"],
			command: (e) => {
				let t = e.get(_);
				return () => t.call(sc.key);
			}
		}
	});
	return z(e.ctx, {
		displayName: "KeymapCtx<heading>",
		group: "Heading"
	}), z(e.shortcuts, {
		displayName: "Keymap<heading>",
		group: "Heading"
	}), e;
})(), lc = /* @__PURE__ */ (() => {
	let e = D("blockquote");
	return z(e, {
		displayName: "Attr<blockquote>",
		group: "Blockquote"
	}), e;
})(), J = /* @__PURE__ */ (() => {
	let e = C("blockquote", (e) => ({
		content: "block+",
		group: "block",
		defining: !0,
		parseDOM: [{ tag: "blockquote" }],
		toDOM: (t) => [
			"blockquote",
			e.get(lc.key)(t),
			0
		],
		parseMarkdown: {
			match: ({ type: e }) => e === "blockquote",
			runner: (e, t, n) => {
				e.openNode(n).next(t.children).closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "blockquote",
			runner: (e, t) => {
				e.openNode("blockquote").next(t.content).closeNode();
			}
		}
	}));
	return z(e.node, {
		displayName: "NodeSchema<blockquote>",
		group: "Blockquote"
	}), z(e.ctx, {
		displayName: "NodeSchemaCtx<blockquote>",
		group: "Blockquote"
	}), e;
})(), uc = /* @__PURE__ */ (() => {
	let e = E((e) => rt(/^\s*>\s$/, J.type(e)));
	return z(e, {
		displayName: "InputRule<wrapInBlockquoteInputRule>",
		group: "Blockquote"
	}), e;
})(), dc = /* @__PURE__ */ (() => {
	let e = O("WrapInBlockquote", (e) => () => v(J.type(e)));
	return z(e, {
		displayName: "Command<wrapInBlockquoteCommand>",
		group: "Blockquote"
	}), e;
})(), el = /* @__PURE__ */ (() => {
	let e = T("blockquoteKeymap", { WrapInBlockquote: {
		shortcuts: "Mod-Shift-b",
		command: (e) => {
			let t = e.get(_);
			return () => t.call(dc.key);
		}
	} });
	return z(e.ctx, {
		displayName: "KeymapCtx<blockquote>",
		group: "Blockquote"
	}), z(e.shortcuts, {
		displayName: "Keymap<blockquote>",
		group: "Blockquote"
	}), e;
})(), tl = /* @__PURE__ */ (() => {
	let e = D("codeBlock", () => ({
		pre: {},
		code: {}
	}));
	return z(e, {
		displayName: "Attr<codeBlock>",
		group: "CodeBlock"
	}), e;
})(), Y = /* @__PURE__ */ (() => {
	let e = C("code_block", (e) => ({
		content: "text*",
		group: "block",
		marks: "",
		defining: !0,
		code: !0,
		attrs: {
			language: {
				default: "",
				validate: "string"
			},
			meta: {
				default: null,
				validate: "string|null"
			}
		},
		parseDOM: [{
			tag: "pre",
			preserveWhitespace: "full",
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw n(e);
				let t = e.dataset.language;
				return {
					language: t,
					meta: t ? e.dataset.meta ?? null : null
				};
			}
		}],
		toDOM: (t) => {
			let n = e.get(tl.key)(t), r = t.attrs.language, i = r && r.length > 0 ? { "data-language": r } : void 0, a = t.attrs.meta, o = a ? { "data-meta": a } : void 0;
			return [
				"pre",
				{
					...n.pre,
					...i,
					...o
				},
				[
					"code",
					n.code,
					0
				]
			];
		},
		parseMarkdown: {
			match: ({ type: e }) => e === "code",
			runner: (e, t, n) => {
				let r = t.lang ?? "", i = t.meta ?? null, a = t.value;
				e.openNode(n, {
					language: r,
					meta: i
				}), a && e.addText(a.replace(/\r\n?/g, "\n")), e.closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "code_block",
			runner: (e, t) => {
				e.addNode("code", void 0, t.content.firstChild?.text || "", {
					lang: t.attrs.language,
					meta: t.attrs.meta
				});
			}
		}
	}));
	return z(e.node, {
		displayName: "NodeSchema<codeBlock>",
		group: "CodeBlock"
	}), z(e.ctx, {
		displayName: "NodeSchemaCtx<codeBlock>",
		group: "CodeBlock"
	}), e;
})(), nl = /* @__PURE__ */ (() => {
	let e = E((e) => ce(/^```(?<language>[^\s`]*)?[\s\n]$/, Y.type(e), (e) => ({ language: e.groups?.language ?? "" })));
	return z(e, {
		displayName: "InputRule<createCodeBlockInputRule>",
		group: "CodeBlock"
	}), e;
})(), rl = /* @__PURE__ */ (() => {
	let e = O("CreateCodeBlock", (e) => (t = "") => g(Y.type(e), { language: t }));
	return z(e, {
		displayName: "Command<createCodeBlockCommand>",
		group: "CodeBlock"
	}), e;
})(), il = /* @__PURE__ */ (() => {
	let e = O("UpdateCodeBlockLanguage", () => ({ pos: e, language: t } = {
		pos: -1,
		language: ""
	}) => (n, r) => {
		if (e >= 0) {
			let i = n.tr.setNodeAttribute(e, "language", t);
			return t || i.setNodeAttribute(e, "meta", null), r?.(i), !0;
		}
		return !1;
	});
	return z(e, {
		displayName: "Command<updateCodeBlockLanguageCommand>",
		group: "CodeBlock"
	}), e;
})(), al = /* @__PURE__ */ (() => {
	let e = T("codeBlockKeymap", { CreateCodeBlock: {
		shortcuts: "Mod-Alt-c",
		command: (e) => {
			let t = e.get(_);
			return () => t.call(rl.key);
		}
	} });
	return z(e.ctx, {
		displayName: "KeymapCtx<codeBlock>",
		group: "CodeBlock"
	}), z(e.shortcuts, {
		displayName: "Keymap<codeBlock>",
		group: "CodeBlock"
	}), e;
})(), ol = /* @__PURE__ */ (() => {
	let e = D("image");
	return z(e, {
		displayName: "Attr<image>",
		group: "Image"
	}), e;
})(), X = /* @__PURE__ */ (() => {
	let e = C("image", (e) => ({
		inline: !0,
		group: "inline",
		selectable: !0,
		draggable: !0,
		marks: "",
		atom: !0,
		defining: !0,
		isolating: !0,
		attrs: {
			src: {
				default: "",
				validate: "string"
			},
			alt: {
				default: "",
				validate: "string"
			},
			title: {
				default: "",
				validate: "string"
			}
		},
		parseDOM: [{
			tag: "img[src]",
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw n(e);
				return {
					src: e.getAttribute("src") || "",
					alt: e.getAttribute("alt") || "",
					title: e.getAttribute("title") || e.getAttribute("alt") || ""
				};
			}
		}],
		toDOM: (t) => ["img", {
			...e.get(ol.key)(t),
			...t.attrs
		}],
		parseMarkdown: {
			match: ({ type: e }) => e === "image",
			runner: (e, t, n) => {
				let r = t.url, i = t.alt ?? "", a = t.title ?? "";
				e.addNode(n, {
					src: r,
					alt: i,
					title: a
				});
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "image",
			runner: (e, t) => {
				e.addNode("image", void 0, void 0, {
					title: t.attrs.title,
					url: t.attrs.src,
					alt: t.attrs.alt
				});
			}
		}
	}));
	return z(e.node, {
		displayName: "NodeSchema<image>",
		group: "Image"
	}), z(e.ctx, {
		displayName: "NodeSchemaCtx<image>",
		group: "Image"
	}), e;
})(), sl = /* @__PURE__ */ (() => {
	let e = O("InsertImage", (e) => (t = {}) => (n, r) => {
		if (!r) return !0;
		let { src: i = "", alt: a = "", title: o = "" } = t, s = X.type(e).create({
			src: i,
			alt: a,
			title: o
		});
		return s && r(n.tr.replaceSelectionWith(s).scrollIntoView()), !0;
	});
	return z(e, {
		displayName: "Command<insertImageCommand>",
		group: "Image"
	}), e;
})(), cl = /* @__PURE__ */ (() => {
	let e = O("UpdateImage", (e) => (t = {}) => (n, r) => {
		let i = ae(n.selection, X.type(e));
		if (!i) return !1;
		let { node: a, pos: o } = i, s = { ...a.attrs }, { src: c, alt: l, title: u } = t;
		return c !== void 0 && (s.src = c), l !== void 0 && (s.alt = l), u !== void 0 && (s.title = u), r?.(n.tr.setNodeMarkup(o, void 0, s).scrollIntoView()), !0;
	});
	return z(e, {
		displayName: "Command<updateImageCommand>",
		group: "Image"
	}), e;
})(), ll = /* @__PURE__ */ (() => {
	let e = D("hardbreak", (e) => ({
		"data-type": "hardbreak",
		"data-is-inline": e.attrs.isInline
	}));
	return z(e, {
		displayName: "Attr<hardbreak>",
		group: "Hardbreak"
	}), e;
})(), ul = /* @__PURE__ */ (() => {
	let e = C("hardbreak", (e) => ({
		inline: !0,
		group: "inline",
		attrs: { isInline: {
			default: !1,
			validate: "boolean"
		} },
		selectable: !1,
		linebreakReplacement: !0,
		parseDOM: [{ tag: "br" }, {
			tag: "span[data-type=\"hardbreak\"]",
			getAttrs: () => ({ isInline: !0 })
		}],
		toDOM: (t) => t.attrs.isInline ? [
			"span",
			e.get(ll.key)(t),
			" "
		] : ["br", e.get(ll.key)(t)],
		parseMarkdown: {
			match: ({ type: e }) => e === "break",
			runner: (e, t, n) => {
				e.addNode(n, { isInline: !!t.data?.isInline });
			}
		},
		leafText: () => "\n",
		toMarkdown: {
			match: (e) => e.type.name === "hardbreak",
			runner: (e, t) => {
				t.attrs.isInline ? e.addNode("text", void 0, "\n") : e.addNode("break");
			}
		}
	}));
	return z(e.node, {
		displayName: "NodeSchema<hardbreak>",
		group: "Hardbreak"
	}), z(e.ctx, {
		displayName: "NodeSchemaCtx<hardbreak>",
		group: "Hardbreak"
	}), e;
})(), dl = /* @__PURE__ */ (() => {
	let e = O("InsertHardbreak", (e) => () => (t, n) => {
		let { selection: r, tr: i } = t;
		if (!(r instanceof x)) return !1;
		if (r.empty) {
			let e = r.$from.node();
			if (e.childCount > 0 && e.lastChild?.type.name === "hardbreak") return n?.(i.replaceRangeWith(r.to - 1, r.to, t.schema.node("paragraph")).setSelection(at.near(i.doc.resolve(r.to))).scrollIntoView()), !0;
		}
		return n?.(i.setMeta("hardbreak", !0).replaceSelectionWith(ul.type(e).create(), !1).scrollIntoView()), !0;
	});
	return z(e, {
		displayName: "Command<insertHardbreakCommand>",
		group: "Hardbreak"
	}), e;
})(), eu = /* @__PURE__ */ (() => {
	let e = T("hardbreakKeymap", { InsertHardbreak: {
		shortcuts: "Shift-Enter",
		command: (e) => {
			let t = e.get(_);
			return () => t.call(dl.key);
		}
	} });
	return z(e.ctx, {
		displayName: "KeymapCtx<hardbreak>",
		group: "Hardbreak"
	}), z(e.shortcuts, {
		displayName: "Keymap<hardbreak>",
		group: "Hardbreak"
	}), e;
})(), tu = /* @__PURE__ */ (() => {
	let e = D("hr");
	return z(e, {
		displayName: "Attr<hr>",
		group: "Hr"
	}), e;
})(), nu = /* @__PURE__ */ (() => {
	let e = C("hr", (e) => ({
		group: "block",
		parseDOM: [{ tag: "hr" }],
		toDOM: (t) => ["hr", e.get(tu.key)(t)],
		parseMarkdown: {
			match: ({ type: e }) => e === "thematicBreak",
			runner: (e, t, n) => {
				e.addNode(n);
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "hr",
			runner: (e) => {
				e.addNode("thematicBreak");
			}
		}
	}));
	return z(e.node, {
		displayName: "NodeSchema<hr>",
		group: "Hr"
	}), z(e.ctx, {
		displayName: "NodeSchemaCtx<hr>",
		group: "Hr"
	}), e;
})(), ru = /* @__PURE__ */ (() => {
	let e = E((e) => new et(/^(?:---|___\s|\*\*\*\s)$/, (t, n, r, i) => {
		let { tr: a } = t;
		return n[0] && a.replaceWith(r - 1, i, nu.type(e).create()), a;
	}));
	return z(e, {
		displayName: "InputRule<insertHrInputRule>",
		group: "Hr"
	}), e;
})(), iu = /* @__PURE__ */ (() => {
	let e = O("InsertHr", (e) => () => (t, n) => {
		if (!n) return !0;
		let r = W.node.type(e).create(), { tr: i, selection: a } = t, { from: o } = a, s = nu.type(e).create();
		if (!s) return !0;
		let c = i.replaceSelectionWith(s).insert(o, r), l = at.findFrom(c.doc.resolve(o), 1, !0);
		return l && n(c.setSelection(l).scrollIntoView()), !0;
	});
	return z(e, {
		displayName: "Command<insertHrCommand>",
		group: "Hr"
	}), e;
})(), au = /^\d{1,9}(.)/, ou = (e, t, n, r) => {
	let { bullet: i, bulletOther: a, bulletOrdered: o } = n.options, { marker: s, delimiter: c } = e;
	!e.ordered && L(s) && (n.options.bullet = s, a === s && (n.options.bulletOther = void 0)), e.ordered && R(c) && (n.options.bulletOrdered = c);
	try {
		return d.list(e, t, n, r);
	} finally {
		n.options.bullet = i, n.options.bulletOther = a, n.options.bulletOrdered = o;
	}
}, su = (e) => e.isInjected(cu.options.key) && e.get(cu.options.key).list !== !1, cu = /* @__PURE__ */ (() => {
	let t = w("remarkMarker", () => function(t) {
		let n = t?.list !== !1, r = this.data();
		r.toMarkdownExtensions ??= [];
		let i = ti(r), a = (t) => e(t, {
			extensions: r.micromarkExtensions,
			mdastExtensions: r.fromMarkdownExtensions
		});
		return r.toMarkdownExtensions.unshift({ handlers: {
			strong: ni("strong", 2, i),
			emphasis: ni("emphasis", 1, i),
			paragraph: ai(d.paragraph, a, i),
			heading: ai(d.heading, a, i),
			...n ? { list: ou } : {}
		} }), (e, t) => {
			let r = t.value;
			l(e, (e) => {
				if (e.type === "strong" || e.type === "emphasis") {
					e.marker = r.charAt(e.position.start.offset);
					return;
				}
				if (!n || e.type !== "list") return;
				let t = e, i = t.children[0]?.position?.start.offset;
				if (i != null) {
					if (t.ordered) {
						let e = r.slice(i, i + 10), n = au.exec(e)?.[1];
						R(n) && (t.delimiter = n);
					} else {
						let e = r.charAt(i);
						L(e) && (t.marker = e);
					}
				}
			});
		};
	}, {});
	return z(t.plugin, {
		displayName: "Remark<remarkMarker>",
		group: "Remark"
	}), z(t.options, {
		displayName: "RemarkConfig<remarkMarker>",
		group: "Remark"
	}), t;
})(), lu = /* @__PURE__ */ (() => {
	let e = D("bulletList");
	return z(e, {
		displayName: "Attr<bulletList>",
		group: "BulletList"
	}), e;
})(), Z = /* @__PURE__ */ (() => {
	let e = C("bullet_list", (e) => ({
		content: "listItem+",
		group: "block",
		attrs: {
			spread: {
				default: !1,
				validate: "boolean"
			},
			marker: {
				default: null,
				validate: "string|null"
			}
		},
		parseDOM: [{
			tag: "ul",
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw n(e);
				let { marker: t } = e.dataset;
				return {
					spread: e.dataset.spread === "true",
					marker: L(t) ? t : null
				};
			}
		}],
		toDOM: (t) => [
			"ul",
			{
				...e.get(lu.key)(t),
				"data-spread": t.attrs.spread,
				...t.attrs.marker ? { "data-marker": t.attrs.marker } : {}
			},
			0
		],
		parseMarkdown: {
			match: ({ type: e, ordered: t }) => e === "list" && !t,
			runner: (e, t, n) => {
				let r = t.spread ?? !1, i = L(t.marker) ? t.marker : null;
				e.openNode(n, {
					spread: r,
					marker: i
				}).next(t.children).closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "bullet_list",
			runner: (e, t) => {
				e.openNode("list", void 0, {
					ordered: !1,
					spread: t.attrs.spread,
					marker: t.attrs.marker
				}).next(t.content).closeNode();
			}
		}
	}));
	return z(e.node, {
		displayName: "NodeSchema<bulletList>",
		group: "BulletList"
	}), z(e.ctx, {
		displayName: "NodeSchemaCtx<bulletList>",
		group: "BulletList"
	}), e;
})(), uu = /* @__PURE__ */ (() => {
	let e = E((e) => rt(/^\s*([-+*])\s$/, Z.type(e), (t) => ({ marker: su(e) ? t[1] : null })));
	return z(e, {
		displayName: "InputRule<wrapInBulletListInputRule>",
		group: "BulletList"
	}), e;
})(), du = /* @__PURE__ */ (() => {
	let e = O("WrapInBulletList", (e) => () => v(Z.type(e)));
	return z(e, {
		displayName: "Command<wrapInBulletListCommand>",
		group: "BulletList"
	}), e;
})(), ed = /* @__PURE__ */ (() => {
	let e = T("bulletListKeymap", { WrapInBulletList: {
		shortcuts: "Mod-Alt-8",
		command: (e) => {
			let t = e.get(_);
			return () => t.call(du.key);
		}
	} });
	return z(e.ctx, {
		displayName: "KeymapCtx<bulletListKeymap>",
		group: "BulletList"
	}), z(e.shortcuts, {
		displayName: "Keymap<bulletListKeymap>",
		group: "BulletList"
	}), e;
})(), td = /* @__PURE__ */ (() => {
	let e = D("orderedList");
	return z(e, {
		displayName: "Attr<orderedList>",
		group: "OrderedList"
	}), e;
})(), Q = /* @__PURE__ */ (() => {
	let e = C("ordered_list", (e) => ({
		content: "listItem+",
		group: "block",
		attrs: {
			order: {
				default: 1,
				validate: "number"
			},
			spread: {
				default: !1,
				validate: "boolean"
			},
			delimiter: {
				default: null,
				validate: "string|null"
			}
		},
		parseDOM: [{
			tag: "ol",
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw n(e);
				let { delimiter: t } = e.dataset;
				return {
					spread: e.dataset.spread === "true",
					order: e.hasAttribute("start") ? Number(e.getAttribute("start")) : 1,
					delimiter: R(t) ? t : null
				};
			}
		}],
		toDOM: (t) => [
			"ol",
			{
				...e.get(td.key)(t),
				...t.attrs.order === 1 ? {} : { start: t.attrs.order },
				"data-spread": t.attrs.spread,
				...t.attrs.delimiter ? { "data-delimiter": t.attrs.delimiter } : {}
			},
			0
		],
		parseMarkdown: {
			match: ({ type: e, ordered: t }) => e === "list" && !!t,
			runner: (e, t, n) => {
				let r = t.spread ?? !0, i = R(t.delimiter) ? t.delimiter : null;
				e.openNode(n, {
					spread: r,
					order: t.start ?? 1,
					delimiter: i
				}).next(t.children).closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "ordered_list",
			runner: (e, t) => {
				e.openNode("list", void 0, {
					ordered: !0,
					start: t.attrs.order ?? 1,
					spread: t.attrs.spread,
					delimiter: t.attrs.delimiter
				}), e.next(t.content), e.closeNode();
			}
		}
	}));
	return z(e.node, {
		displayName: "NodeSchema<orderedList>",
		group: "OrderedList"
	}), z(e.ctx, {
		displayName: "NodeSchemaCtx<orderedList>",
		group: "OrderedList"
	}), e;
})(), nd = /* @__PURE__ */ (() => {
	let e = E((e) => rt(/^\s*(\d+)\.\s$/, Q.type(e), (e) => ({ order: Number(e[1]) }), (e, t) => t.childCount + t.attrs.order === Number(e[1])));
	return z(e, {
		displayName: "InputRule<wrapInOrderedListInputRule>",
		group: "OrderedList"
	}), e;
})(), rd = /* @__PURE__ */ (() => {
	let e = O("WrapInOrderedList", (e) => () => v(Q.type(e)));
	return z(e, {
		displayName: "Command<wrapInOrderedListCommand>",
		group: "OrderedList"
	}), e;
})(), id = /* @__PURE__ */ (() => {
	let e = T("orderedListKeymap", { WrapInOrderedList: {
		shortcuts: "Mod-Alt-7",
		command: (e) => {
			let t = e.get(_);
			return () => t.call(rd.key);
		}
	} });
	return z(e.ctx, {
		displayName: "KeymapCtx<orderedList>",
		group: "OrderedList"
	}), z(e.shortcuts, {
		displayName: "Keymap<orderedList>",
		group: "OrderedList"
	}), e;
})(), ad = /* @__PURE__ */ (() => {
	let e = D("listItem");
	return z(e, {
		displayName: "Attr<listItem>",
		group: "ListItem"
	}), e;
})(), $ = /* @__PURE__ */ (() => {
	let e = C("list_item", (e) => ({
		group: "listItem",
		content: "paragraph block*",
		attrs: {
			label: {
				default: "•",
				validate: "string"
			},
			listType: {
				default: "bullet",
				validate: "string"
			},
			spread: {
				default: !0,
				validate: "boolean"
			}
		},
		defining: !0,
		parseDOM: [{
			tag: "li",
			getAttrs: (e) => {
				if (!(e instanceof HTMLElement)) throw n(e);
				return {
					label: e.dataset.label,
					listType: e.dataset.listType,
					spread: e.dataset.spread === "true"
				};
			}
		}],
		toDOM: (t) => [
			"li",
			{
				...e.get(ad.key)(t),
				"data-label": t.attrs.label,
				"data-list-type": t.attrs.listType,
				"data-spread": t.attrs.spread
			},
			0
		],
		parseMarkdown: {
			match: ({ type: e }) => e === "listItem",
			runner: (e, t, n) => {
				let r = t.label == null ? "•" : `${t.label}.`, i = t.label == null ? "bullet" : "ordered", a = t.spread ?? !0;
				e.openNode(n, {
					label: r,
					listType: i,
					spread: a
				}), e.next(t.children), e.closeNode();
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "list_item",
			runner: (t, n) => {
				t.openNode("listItem", void 0, { spread: n.attrs.spread });
				let r = n.firstChild, i = n.maybeChild(1), a = !n.attrs.spread && r?.type.name === "paragraph" && r.content.size === 0 && i != null && i.type.name !== "paragraph" && us(e);
				t.next(a ? n.content.cut(r.nodeSize) : n.content), t.closeNode();
			}
		}
	}));
	return z(e.node, {
		displayName: "NodeSchema<listItem>",
		group: "ListItem"
	}), z(e.ctx, {
		displayName: "NodeSchemaCtx<listItem>",
		group: "ListItem"
	}), e;
})(), od = /* @__PURE__ */ (() => {
	let e = O("SinkListItem", (e) => () => dt($.type(e)));
	return z(e, {
		displayName: "Command<sinkListItemCommand>",
		group: "ListItem"
	}), e;
})(), sd = /* @__PURE__ */ (() => {
	let e = O("LiftListItem", (e) => () => tn($.type(e)));
	return z(e, {
		displayName: "Command<liftListItemCommand>",
		group: "ListItem"
	}), e;
})(), cd = /* @__PURE__ */ (() => {
	let e = O("SplitListItem", (e) => () => (t, n, r) => en($.type(e))(t, n && ((e) => {
		let { $from: r } = t.selection;
		if (r.parent.content.size === 0 && r.node(-1).childCount === r.indexAfter(-1)) {
			let { $from: t } = e.selection;
			e.setNodeMarkup(t.before(-1), void 0, r.node(-3).attrs);
		}
		n(e);
	}), r));
	return z(e, {
		displayName: "Command<splitListItemCommand>",
		group: "ListItem"
	}), e;
})();
function ld(e) {
	return (t, n, r) => {
		let { selection: i } = t;
		if (!(i instanceof x)) return !1;
		let { empty: a, $from: o } = i;
		if (!a || o.parentOffset !== 0) return !1;
		let s = $.type(e);
		return o.node(-1).type === s ? nt(t, n, r) ? !0 : tn(s)(t, n) : !1;
	};
}
var ud = /* @__PURE__ */ (() => {
	let e = O("LiftFirstListItem", (e) => () => ld(e));
	return z(e, {
		displayName: "Command<liftFirstListItemCommand>",
		group: "ListItem"
	}), e;
})(), dd = /* @__PURE__ */ (() => {
	let e = T("listItemKeymap", {
		NextListItem: {
			shortcuts: "Enter",
			command: (e) => {
				let t = e.get(_);
				return () => t.call(cd.key);
			}
		},
		SinkListItem: {
			shortcuts: ["Tab", "Mod-]"],
			command: (e) => {
				let t = e.get(_);
				return () => t.call(od.key);
			}
		},
		LiftListItem: {
			shortcuts: ["Shift-Tab", "Mod-["],
			command: (e) => {
				let t = e.get(_);
				return () => t.call(sd.key);
			}
		},
		LiftFirstListItem: {
			shortcuts: ["Backspace", "Delete"],
			command: (e) => {
				let t = e.get(_);
				return () => t.call(ud.key);
			}
		}
	});
	return z(e.ctx, {
		displayName: "KeymapCtx<listItem>",
		group: "ListItem"
	}), z(e.shortcuts, {
		displayName: "Keymap<listItem>",
		group: "ListItem"
	}), e;
})(), ef = /* @__PURE__ */ (() => {
	let e = lt("text", () => ({
		group: "inline",
		parseMarkdown: {
			match: ({ type: e }) => e === "text",
			runner: (e, t) => {
				e.addText(t.value);
			}
		},
		toMarkdown: {
			match: (e) => e.type.name === "text",
			runner: (e, t) => {
				e.addNode("text", void 0, t.text);
			}
		}
	}));
	return z(e, {
		displayName: "NodeSchema<text>",
		group: "Text"
	}), e;
})(), tf = /* @__PURE__ */ (() => {
	let e = D("html");
	return z(e, {
		displayName: "Attr<html>",
		group: "Html"
	}), e;
})(), nf = /* @__PURE__ */ [
	ts,
	ec,
	W,
	G,
	ac,
	K,
	ll,
	ul,
	lc,
	J,
	tl,
	Y,
	tu,
	nu,
	ol,
	X,
	lu,
	Z,
	td,
	Q,
	ad,
	$,
	ia,
	B,
	la,
	V,
	to,
	H,
	lo,
	U,
	tf,
	/* @__PURE__ */ (() => {
		let e = C("html", (e) => ({
			atom: !0,
			group: "inline",
			inline: !0,
			attrs: { value: {
				default: "",
				validate: "string"
			} },
			toDOM: (t) => {
				let n = document.createElement("span"), r = {
					...e.get(tf.key)(t),
					"data-value": t.attrs.value,
					"data-type": "html"
				};
				return n.textContent = t.attrs.value, [
					"span",
					r,
					t.attrs.value
				];
			},
			parseDOM: [{
				tag: "span[data-type=\"html\"]",
				getAttrs: (e) => ({ value: e.dataset.value ?? "" })
			}],
			parseMarkdown: {
				match: ({ type: e }) => e === "html",
				runner: (e, t, n) => {
					e.addNode(n, { value: t.value });
				}
			},
			toMarkdown: {
				match: (e) => e.type.name === "html",
				runner: (e, t) => {
					e.addNode("html", void 0, t.attrs.value);
				}
			}
		}));
		return z(e.node, {
			displayName: "NodeSchema<html>",
			group: "Html"
		}), z(e.ctx, {
			displayName: "NodeSchemaCtx<html>",
			group: "Html"
		}), e;
	})(),
	ef
].flat(), rf = /* @__PURE__ */ [
	uc,
	uu,
	nd,
	nl,
	ru,
	oc
].flat(), af = [
	oa,
	sa,
	ro,
	da
], of = /* @__PURE__ */ (() => {
	let e = O("IsMarkSelected", () => (e) => (t) => {
		if (!e) return !1;
		let { doc: n, selection: r } = t;
		return n.rangeHasMark(r.from, r.to, e);
	});
	return z(e, {
		displayName: "Command<isMarkSelectedCommand>",
		group: "Command"
	}), e;
})(), sf = /* @__PURE__ */ (() => {
	let e = O("IsNoteSelected", () => (e) => (t) => e ? u(t, e).hasNode : !1);
	return z(e, {
		displayName: "Command<isNodeSelectedCommand>",
		group: "Command"
	}), e;
})(), cf = /* @__PURE__ */ (() => {
	let e = O("ClearTextInCurrentBlock", () => () => (e, t) => {
		let n = e.tr, { $from: r, $to: i } = n.selection, { pos: a } = r, { pos: o } = i, s = a - r.node().content.size;
		return s < 0 ? !1 : (n = n.deleteRange(s, o), t?.(n), !0);
	});
	return z(e, {
		displayName: "Command<clearTextInCurrentBlockCommand>",
		group: "Command"
	}), e;
})(), lf = /* @__PURE__ */ (() => {
	let e = O("SetBlockType", () => (e) => (t, n) => {
		let { nodeType: r, attrs: i = null } = e ?? {};
		if (!r) return !1;
		let a = t.tr, { from: o, to: s } = a.selection;
		try {
			a.setBlockType(o, s, r, i);
		} catch {
			return !1;
		}
		return n?.(a), !0;
	});
	return z(e, {
		displayName: "Command<setBlockTypeCommand>",
		group: "Command"
	}), e;
})(), uf = /* @__PURE__ */ (() => {
	let e = O("WrapInBlockType", () => (e) => (t, n) => {
		let { nodeType: r, attrs: i = null } = e ?? {};
		if (!r) return !1;
		let a = t.tr;
		try {
			let { $from: e, $to: t } = a.selection, n = e.blockRange(t), o = n && ee(n, r, i);
			if (!o) return !1;
			a = a.wrap(n, o);
		} catch {
			return !1;
		}
		return n?.(a), !0;
	});
	return z(e, {
		displayName: "Command<wrapInBlockTypeCommand>",
		group: "Command"
	}), e;
})(), df = /* @__PURE__ */ (() => {
	let e = O("AddBlockType", () => (e) => (t, n) => {
		let { nodeType: r, attrs: i = null } = e ?? {};
		if (!r) return !1;
		let a = t.tr;
		try {
			let e = r instanceof s ? r : r.createAndFill(i);
			if (!e) return !1;
			a.replaceSelectionWith(e);
		} catch {
			return !1;
		}
		return n?.(a), !0;
	});
	return z(e, {
		displayName: "Command<addBlockTypeCommand>",
		group: "Command"
	}), e;
})(), ep = /* @__PURE__ */ (() => {
	let e = O("SelectTextNearPos", () => (e) => (t, n) => {
		let { pos: r } = e ?? {};
		if (r == null) return !1;
		let i = (e, t, n) => Math.min(Math.max(e, t), n), a = t.tr;
		try {
			let e = t.doc.resolve(i(r, 0, t.doc.content.size));
			a.setSelection(x.near(e));
		} catch {
			return !1;
		}
		return n?.(a.scrollIntoView()), !0;
	});
	return z(e, {
		displayName: "Command<selectTextNearPosCommand>",
		group: "Command"
	}), e;
})(), tp = /* @__PURE__ */ (() => {
	let e = O("ToggleBlockquote", (e) => () => (t, n) => {
		let r = J.type(e), { $from: i, $to: a } = t.selection, s = i.blockRange(a, (e) => e.type === r);
		if (!s) return v(r)(t, n);
		let c = o(s);
		return c != null && (n?.(t.tr.lift(s, c).scrollIntoView()), !0);
	});
	return z(e, {
		displayName: "Command<toggleBlockquoteCommand>",
		group: "Blockquote"
	}), e;
})();
function np(e, t) {
	let { doc: n, selection: r } = e, i;
	if (r.empty) i = se(r.$from, t);
	else for (let { $from: e, $to: a } of r.ranges) n.nodesBetween(e.pos, a.pos, (e, r) => {
		if (i && r >= i.from) return !1;
		e.isInline && t.isInSet(e.marks) && (i = se(n.resolve(r), t));
	});
	if (i) return {
		href: String(i.mark.attrs.href ?? ""),
		title: i.mark.attrs.title ?? null,
		from: i.from,
		to: i.to
	};
}
function rp(e, t) {
	let { empty: n, $from: r, ranges: i } = e.selection;
	return n ? r.parent.type.allowsMarkType(t) : i.some((n) => {
		let r = !1;
		return e.doc.nodesBetween(n.$from.pos, n.$to.pos, (e) => {
			if (r) return !1;
			r = e.inlineContent && e.type.allowsMarkType(t);
		}), r;
	});
}
var ip = /* @__PURE__ */ (() => {
	let e = O("SetLink", (e) => (t) => (n, r) => {
		let i = co(t?.href);
		if (!i) return !1;
		let a = U.type(e), { from: o, empty: s, ranges: c } = n.selection;
		if (!rp(n, a)) return !1;
		if (!r) return !0;
		let l = np(n, a), u = t?.title === void 0 ? l?.title ?? null : t.title, d = a.create({
			href: i,
			title: u
		}), f = n.tr;
		if (!s) for (let { $from: e, $to: t } of c) f.removeMark(e.pos, t.pos, a).addMark(e.pos, t.pos, d);
		else if (l) f.removeMark(l.from, l.to, a).addMark(l.from, l.to, d);
		else {
			let e = t?.text || i;
			f.insertText(e, o).addMark(o, o + e.length, d);
		}
		return r(f.scrollIntoView()), !0;
	});
	return z(e, {
		displayName: "Command<setLinkCommand>",
		group: "Link"
	}), e;
})(), ap = /* @__PURE__ */ (() => {
	let e = O("RemoveLink", (e) => () => (t, n) => {
		let r = U.type(e), i = np(t, r);
		if (!i) return !1;
		if (!n) return !0;
		let { empty: a, ranges: o } = t.selection, s = t.tr;
		if (a) s.removeMark(i.from, i.to, r);
		else for (let { $from: e, $to: t } of o) s.removeMark(e.pos, t.pos, r);
		return n(s), !0;
	});
	return z(e, {
		displayName: "Command<removeLinkCommand>",
		group: "Link"
	}), e;
})();
function op(e, t, n, r, i) {
	let a = e.doc.nodeAt(t);
	a && a.forEach((o, s, c) => {
		c < r || c >= i || e.setNodeMarkup(t + 1 + s, void 0, n.itemAttrs(o, c, a));
	});
}
function sp(e, t) {
	return (n, r) => {
		let { $from: i, $to: a } = n.selection, o = i.blockRange(a, (t) => t.firstChild?.type === e);
		if (!o) {
			let o = i.blockRange(a);
			if (!o) return !1;
			let s = n.tr;
			if (!ut(r ? s : null, o, t.listType)) return !1;
			if (!r) return !0;
			let { $from: c, $to: l } = s.selection, u = c.blockRange(l, (t) => t.firstChild?.type === e);
			return u && op(s, c.before(u.depth), t, u.startIndex, u.endIndex), r(s.scrollIntoView()), !0;
		}
		let s = o.parent, c = t.convertList && s.type !== t.listType, l = !c;
		for (let e = o.startIndex; l && e < o.endIndex; e++) l = t.isKind(s.child(e));
		if (l) return tn(e)(n, r);
		if (!r) return !0;
		let u = n.tr, d = i.before(o.depth);
		if (c) {
			let e = {};
			for (let n of Object.keys(t.listType.spec.attrs ?? {})) n in s.attrs && (e[n] = s.attrs[n]);
			u.setNodeMarkup(d, t.listType, e), op(u, d, t, 0, s.childCount);
		} else op(u, d, t, o.startIndex, o.endIndex);
		return r(u.scrollIntoView()), !0;
	};
}
var cp = [
	"label",
	"listType",
	"spread"
];
function lp(e) {
	let t = e.type.create().attrs;
	return Object.keys(t).every((n) => cp.includes(n) || e.attrs[n] === t[n]);
}
function up(e, t, n) {
	return {
		...e.type.create().attrs,
		spread: e.attrs.spread,
		listType: t,
		label: n
	};
}
var dp = /* @__PURE__ */ (() => {
	let e = O("ToggleBulletList", (e) => () => sp($.type(e), {
		listType: Z.type(e),
		convertList: !0,
		isKind: lp,
		itemAttrs: (e) => up(e, "bullet", "•")
	}));
	return z(e, {
		displayName: "Command<toggleBulletListCommand>",
		group: "BulletList"
	}), e;
})(), em = /* @__PURE__ */ (() => {
	let e = O("ToggleOrderedList", (e) => () => sp($.type(e), {
		listType: Q.type(e),
		convertList: !0,
		isKind: lp,
		itemAttrs: (e, t, n) => up(e, "ordered", `${Number(n.attrs.order ?? 1) + t}.`)
	}));
	return z(e, {
		displayName: "Command<toggleOrderedListCommand>",
		group: "OrderedList"
	}), e;
})();
function tm(e, t = e.get(ue).state) {
	let { selection: n } = t, { $from: r } = n, i = n instanceof de ? n.node : r.parent, { nodes: a, marks: o } = t.schema, s = a[Z.id], c = a[Q.id], l = a[J.id], u = o[U.id], d = (e) => {
		let n = o[e];
		return !!n && te(t, n);
	}, f = null, p = !1;
	for (let e = r.depth; e > 0; e--) {
		let { type: t } = r.node(e);
		t === l ? p = !0 : f || (t === s ? f = "bullet" : t === c && (f = "ordered"));
	}
	return {
		strong: d(V.id),
		emphasis: d(B.id),
		inlineCode: d(H.id),
		link: (u && np(t, u)) ?? null,
		block: i.type.name,
		headingLevel: i.type === a[K.id] ? Number(i.attrs.level) : null,
		list: f,
		blockquote: p
	};
}
var nm = [
	tc,
	dc,
	q,
	sc,
	rl,
	il,
	dl,
	iu,
	sl,
	cl,
	rd,
	du,
	od,
	cd,
	sd,
	ud,
	aa,
	no,
	ua,
	uo,
	es,
	ip,
	ap,
	tp,
	dp,
	em,
	of,
	sf,
	cf,
	lf,
	uf,
	df,
	ep
], rm = /* @__PURE__ */ [
	el,
	al,
	eu,
	cc,
	dd,
	id,
	ed,
	nc,
	ca,
	io,
	eo
].flat(), im = /* @__PURE__ */ (() => {
	let e = w("remarkAddOrderInList", () => () => (e) => {
		l(e, "list", (e) => {
			if (e.ordered) {
				let t = e.start ?? 1;
				e.children.forEach((e, n) => {
					e.label = n + t;
				});
			}
		});
	});
	return z(e.plugin, {
		displayName: "Remark<remarkAddOrderInListPlugin>",
		group: "Remark"
	}), z(e.options, {
		displayName: "RemarkConfig<remarkAddOrderInListPlugin>",
		group: "Remark"
	}), e;
})(), am = /* @__PURE__ */ (() => {
	let e = w("remarkLineBreak", () => () => (e) => {
		let t = /(?<![\t ])[\t ]*(?:\r?\n|\r)/g;
		l(e, "text", (e, n, r) => {
			if (!e.value || typeof e.value != "string") return;
			let i = [], a = 0;
			t.lastIndex = 0;
			let o = t.exec(e.value);
			for (; o;) {
				let n = o.index;
				a !== n && i.push({
					type: "text",
					value: e.value.slice(a, n)
				}), i.push({
					type: "break",
					data: { isInline: !0 }
				}), a = n + o[0].length, o = t.exec(e.value);
			}
			if (i.length > 0 && r && typeof n == "number") return a < e.value.length && i.push({
				type: "text",
				value: e.value.slice(a)
			}), r.children.splice(n, 1, ...i), n + i.length;
		});
	});
	return z(e.plugin, {
		displayName: "Remark<remarkLineBreak>",
		group: "Remark"
	}), z(e.options, {
		displayName: "RemarkConfig<remarkLineBreak>",
		group: "Remark"
	}), e;
})(), om = (e) => e.type === "definition", sm = (e) => e.type === "linkReference" || e.type === "imageReference";
function cm(e) {
	if (!e.children?.some(om)) return;
	let t = [], n = [];
	l(e, (e) => {
		let r = e.position?.start.offset, i = e.position?.end.offset;
		r != null && i != null && (om(e) ? t.push({
			from: r,
			to: i,
			id: e.identifier
		}) : sm(e) && n.push({
			offset: r,
			id: e.identifier
		}));
	}), c(e, {
		detached: t,
		uses: n
	});
}
var lm = /* @__PURE__ */ (() => {
	let e = w("remarkInlineLink", () => () => {
		let e = dr();
		return (t) => {
			cm(t), e(t);
		};
	});
	return z(e.plugin, {
		displayName: "Remark<remarkInlineLinkPlugin>",
		group: "Remark"
	}), z(e.options, {
		displayName: "RemarkConfig<remarkInlineLinkPlugin>",
		group: "Remark"
	}), e;
})(), um = (e) => !!e.children, dm = (e) => e.type === "html";
function eh(e, t) {
	return n(e, 0, null)[0];
	function n(e, r, i) {
		if (um(e)) {
			let t = [];
			for (let r = 0, i = e.children.length; r < i; r++) {
				let i = e.children[r];
				if (i) {
					let a = n(i, r, e);
					if (a) for (let e = 0, n = a.length; e < n; e++) {
						let n = a[e];
						n && t.push(n);
					}
				}
			}
			e.children = t;
		}
		return t(e, r, i);
	}
}
var th = /* @__PURE__ */ (() => {
	let e = w("remarkHTMLTransformer", (e) => () => (t) => {
		let n = os(e);
		eh(t, (e, t, r) => (dm(e) && r && n.has(r.type) && (e.children = [ci(e)], delete e.value, e.type = "paragraph"), [e]));
	});
	return z(e.plugin, {
		displayName: "Remark<remarkHtmlTransformer>",
		group: "Remark"
	}), z(e.options, {
		displayName: "RemarkConfig<remarkHtmlTransformer>",
		group: "Remark"
	}), e;
})(), nh = /* @__PURE__ */ (() => {
	let e = w("remarkUnsupported", (e) => () => (n, r) => {
		let i = e.get(p), a = [...Object.values(i.nodes), ...Object.values(i.marks)].map((e) => e.spec.parseMarkdown), o = (e) => a.some((t) => t?.match(e)), s = String(r.value), c = os(e), u = (n, r) => {
			let i = n.position?.start.offset, a = n.position?.end.offset;
			if (i != null && a != null) return s.slice(i, a);
			let o = r ? n : {
				type: "paragraph",
				children: [n]
			};
			try {
				let n = {
					type: "root",
					children: [o]
				};
				return e.get(t).stringify(n).trimEnd();
			} catch {
				return "";
			}
		};
		l(n, (e, t, n) => {
			if (!n || t == null || o(e)) return;
			let r = c.has(n.type), i = u(e, r);
			if (!i) return n.children.splice(t, 1), [m, t];
			let a = {
				type: "text",
				value: i,
				position: e.position
			}, s = {
				type: "paragraph",
				children: [a],
				position: e.position
			};
			return n.children[t] = r ? s : a, m;
		});
	});
	return z(e.plugin, {
		displayName: "Remark<remarkUnsupportedPlugin>",
		group: "Remark"
	}), z(e.options, {
		displayName: "RemarkConfig<remarkUnsupportedPlugin>",
		group: "Remark"
	}), e;
})(), rh = /* @__PURE__ */ (() => {
	let e = k(() => {
		let e = !1, t = new b("MILKDOWN_INLINE_NODES_CURSOR"), n = new h({
			key: t,
			state: {
				init() {
					return !1;
				},
				apply(e) {
					if (!e.selection.empty) return !1;
					let t = e.selection.$from, n = t.nodeBefore, r = t.nodeAfter;
					return !!(n && r && n.isInline && !n.isText && r.isInline && !r.isText);
				}
			},
			props: {
				handleDOMEvents: {
					compositionend: (t, r) => e ? (e = !1, requestAnimationFrame(() => {
						if (n.getState(t.state)) {
							let e = t.state.selection.from;
							r.preventDefault(), t.dispatch(t.state.tr.insertText(r.data || "", e));
						}
					}), !0) : !1,
					compositionstart: (t) => (n.getState(t.state) && (e = !0), !1),
					beforeinput: (t, r) => {
						if (n.getState(t.state) && r instanceof InputEvent && r.data && !e) {
							let e = t.state.selection.from;
							return r.preventDefault(), t.dispatch(t.state.tr.insertText(r.data || "", e)), !0;
						}
						return !1;
					}
				},
				decorations(e) {
					if (n.getState(e)) {
						let t = e.selection.$from.pos, n = document.createElement("span"), r = ne.widget(t, n, { side: -1 }), i = document.createElement("span"), a = ne.widget(t, i);
						return setTimeout(() => {
							n.contentEditable = "true", i.contentEditable = "true";
						}), ot.create(e.doc, [r, a]);
					}
					return ot.empty;
				}
			}
		});
		return n;
	});
	return z(e, {
		displayName: "Prose<inlineNodesCursorPlugin>",
		group: "Prose"
	}), e;
})(), ih = /* @__PURE__ */ (() => {
	let e = k((e) => new h({
		key: new b("MILKDOWN_HARDBREAK_MARKS"),
		appendTransaction: (t, n, r) => {
			if (!t.length) return;
			let i = ul.type(e), a;
			return t.forEach((e, n) => {
				e.steps.forEach((e, o) => {
					if (!(e instanceof re)) return;
					let s = (e, r) => t.slice(n).reduce((e, t, n) => (n === 0 ? t.mapping.slice(o + 1) : t.mapping).map(e, r), e), c = s(e.from, -1), l = s(e.to, 1);
					r.doc.nodesBetween(c, l, (e, t) => {
						e.type !== i || e.attrs.isInline || e.marks.length && (a ??= r.tr).setNodeMarkup(t, i, e.attrs, []);
					});
				});
			}), a;
		}
	}));
	return z(e, {
		displayName: "Prose<hardbreakClearMarkPlugin>",
		group: "Hardbreak"
	}), e;
})(), ah = /* @__PURE__ */ (() => {
	let e = ct(["table", "code_block"], "hardbreakFilterNodes");
	return z(e, {
		displayName: "Ctx<hardbreakFilterNodes>",
		group: "Hardbreak"
	}), e;
})(), oh = /* @__PURE__ */ (() => {
	let e = k((e) => {
		let t = e.get(ah.key);
		return new h({
			key: new b("MILKDOWN_HARDBREAK_FILTER"),
			filterTransaction: (e, n) => {
				let r = e.getMeta("hardbreak"), [i] = e.steps;
				if (r && i instanceof tt) {
					let e = n.doc.resolve(i.from), r = e.depth, a = !0;
					for (; r > 0;) {
						let n = e.node(r);
						(t.includes(n.type.name) || ea(n)) && (a = !1), r--;
					}
					return a;
				}
				return !0;
			}
		});
	});
	return z(e, {
		displayName: "Prose<hardbreakFilterPlugin>",
		group: "Hardbreak"
	}), e;
})();
function sh(e, t, n, r) {
	e.nodesBetween(t, n, (e, t) => !e.isTextblock || (ea(e) && e.descendants((e, n) => {
		e.type.name === "hardbreak" && r(t + 1 + n, e);
	}), !1));
}
var ch = (e, t, n) => {
	let r = !1;
	return sh(e, t, n, () => {
		r = !0;
	}), r;
}, lh = /* @__PURE__ */ (() => {
	let e = k(() => new h({
		key: new b("MILKDOWN_HEADING_BREAK"),
		appendTransaction: (e, t, n) => {
			if (e.some((e) => e.getMeta(I) != null || e.getMeta("addToHistory") === !1)) return;
			let r = /* @__PURE__ */ new Map();
			if (si(e, ch).forEach(([e, t]) => sh(n.doc, e, t, (e, t) => r.set(e, t))), !r.size) return;
			let { tr: i } = n;
			return [...r].sort(([e], [t]) => t - e).forEach(([e, t]) => i.replaceWith(e, e + 1, n.schema.text(" ", t.marks))), i;
		}
	}));
	return z(e, {
		displayName: "Prose<headingBreakPlugin>",
		group: "Heading"
	}), e;
})(), uh = /\r\n?/g, dh = 64;
function eg(e, t, n, r) {
	e.nodesBetween(t, n, (e, t) => !e.isTextblock || (e.type.name === "code_block" && e.textContent.includes("\r") && r(t, e), !1));
}
var tg = (e, t, n) => {
	let r = !1;
	return eg(e, t, n, () => {
		r = !0;
	}), r;
};
function ng(e, t) {
	let n = [], r = "", i = 0, a = () => {
		for (let t of r.matchAll(uh)) n.push({
			pos: e + 1 + i + t.index,
			crlf: t[0].length === 2
		});
		r = "";
	};
	return t.forEach((e, t) => {
		e.isText ? (r || (i = t), r += e.text) : a();
	}), a(), n;
}
function rg(e) {
	let t = [];
	return [...e].sort((e, t) => e[0] - t[0]).forEach(([e, n]) => {
		let r = t.at(-1);
		r && e <= r[1] ? r[1] = Math.max(r[1], n) : t.push([e, n]);
	}), t;
}
function ig(e, t) {
	let n = 0, r = e.length;
	for (; n < r;) {
		let i = n + r >> 1, [a, o] = e[i];
		if (t >= o) n = i + 1;
		else if (t < a) r = i;
		else return i;
	}
	return -1;
}
function ag(e, t) {
	let n = 0, r = e.length;
	for (; n < r;) {
		let i = n + r >> 1;
		e[i] < t ? n = i + 1 : r = i;
	}
	return n;
}
function og(e, t, n) {
	let r = n[0].pos, i = n.at(-1).pos + 1, a = new Set(n.filter((e) => e.crlf).map((e) => e.pos)), o = [], s = r;
	e.doc.slice(r, i).content.forEach((t) => {
		if (!t.isText) {
			o.push(t), s += t.nodeSize;
			return;
		}
		let n = "", r = t.text;
		for (let e = 0; e < r.length; e++, s++) {
			let t = r[e];
			t === "\r" ? a.has(s) || (n += "\n") : n += t;
		}
		n && o.push(e.schema.text(n, t.marks));
	}), t.replaceWith(r, i, o);
}
function sg(e, t) {
	let n = rg(t), r = /* @__PURE__ */ new Map();
	n.forEach(([t, n]) => eg(e.doc, t, n, (e, t) => r.set(e, t)));
	let i = [...r].map(([e, t]) => {
		let r = /* @__PURE__ */ new Map(), i = [];
		return ng(e, t).forEach((e) => {
			let t = ig(n, e.pos);
			if (t < 0) i.push(e);
			else {
				let n = r.get(t);
				n ? n.push(e) : r.set(t, [e]);
			}
		}), {
			inRanges: [...r.values()],
			outside: i
		};
	}), a = i.reduce((e, t) => e + t.inRanges.length + t.outside.length, 0), o = i.flatMap(({ inRanges: e, outside: t }) => {
		if (a <= dh) return [...e, ...t.map((e) => [e])];
		let n = [...e.flat(), ...t].sort((e, t) => e.pos - t.pos);
		return n.length ? [n] : [];
	});
	if (!o.length) return;
	let { tr: s, selection: c } = e;
	o.sort((e, t) => t[0].pos - e[0].pos).forEach((t) => og(e, s, t));
	let l = o.flat().filter((e) => e.crlf).map((e) => e.pos).sort((e, t) => e - t), u = (e) => e - ag(l, e);
	return c instanceof x ? s.setSelection(x.create(s.doc, u(c.anchor), u(c.head))) : c instanceof de && s.setSelection(de.create(s.doc, u(c.from))), s;
}
var cg = /* @__PURE__ */ (() => {
	let e = k(() => new h({
		key: new b("MILKDOWN_CODE_LINE_END"),
		view: (e) => {
			let t = sg(e.state, [[0, e.state.doc.content.size]]);
			return t && e.dispatch(t.setMeta("addToHistory", !1)), {};
		},
		appendTransaction: (e, t, n) => sg(n, si(e, tg, !0))
	}));
	return z(e, {
		displayName: "Prose<codeLineEndPlugin>",
		group: "CodeBlock"
	}), e;
})(), lg = /* @__PURE__ */ (() => {
	let e = k((e) => {
		let t = new b("MILKDOWN_HEADING_ID"), n = (n) => {
			if (n.composing) return;
			let r = e.get(G.key), i = n.state.tr.setMeta("addToHistory", !1), a = !1, o = {};
			n.state.doc.descendants((n, s) => {
				if (n.type === K.type(e)) {
					if (n.textContent.trim().length === 0) return;
					let e = n.attrs, c = r(n);
					o[c] ? (o[c] += 1, c += `-#${o[c]}`) : o[c] = 1, e.id !== c && (a = !0, i.setMeta(t, !0).setNodeMarkup(s, void 0, {
						...e,
						id: c
					}));
				}
			}), a && n.dispatch(i);
		};
		return new h({
			key: t,
			view: (e) => (n(e), { update: (e, t) => {
				e.state.doc.eq(t.doc) || n(e);
			} })
		});
	});
	return z(e, {
		displayName: "Prose<syncHeadingIdPlugin>",
		group: "Heading"
	}), e;
})(), ug = /* @__PURE__ */ (() => {
	let e = k((e) => new h({
		key: new b("MILKDOWN_KEEP_LIST_ORDER"),
		appendTransaction: (t, n, r) => {
			if (!r.selection || t.some((e) => e.getMeta("addToHistory") === !1 || !e.isGeneric)) return null;
			let i = Q.type(e), a = Z.type(e), o = $.type(e), s = (e, t, n = 1) => {
				let r = !1, i = `${t + n}.`;
				return e.label !== i && (e.label = i, r = !0), r;
			}, c = r.tr, l = !1;
			return r.doc.descendants((e, t, n, r) => {
				if (e.type === a) {
					let n = e.maybeChild(0);
					n?.type === o && n.attrs.listType === "ordered" && (l = !0, c.setNodeMarkup(t, i, { spread: !0 }), e.descendants((e, n, r, i) => {
						if (e.type === o) {
							let r = { ...e.attrs };
							(s(r, i) || r.listType !== "ordered") && (r.listType = "ordered", c = c.setNodeMarkup(t + 1 + n, void 0, r));
						}
						return !1;
					}));
				} else if (e.type === o && n?.type === i) {
					let i = { ...e.attrs }, a = !1;
					i.listType !== "ordered" && (i.listType = "ordered", a = !0), n?.maybeChild(0) && (a = s(i, r, n?.attrs.order ?? 1)), a && (c = c.setNodeMarkup(t, void 0, i), l = !0);
				}
			}), l ? c.setMeta("addToHistory", !1) : null;
		}
	}));
	return z(e, {
		displayName: "Prose<syncListOrderPlugin>",
		group: "Prose"
	}), e;
})(), dg = /* @__PURE__ */ [
	is,
	im,
	lm,
	am,
	th,
	cu,
	ds
].flat(), e_ = /* @__PURE__ */ [
	nf,
	rf,
	af,
	nm,
	rm,
	/* @__PURE__ */ [/* @__PURE__ */ [
		cg,
		ih,
		ah,
		oh,
		lh,
		rh,
		lg,
		ug
	].flat(), dg].flat()
].flat();
export { dp as A, ep as C, V as D, eo as E, ua as F, ra as I, ar as L, no as M, sp as N, lg as O, em as P, cr as R, co as S, ip as T, U as _, e_ as a, W as b, tm as c, K as d, nu as f, sf as g, H as h, Y as i, aa as j, tp as k, ac as l, io as m, J as n, ca as o, X as p, Z as r, B as s, df as t, G as u, dd as v, lf as w, nh as x, $ as y, sr as z };
