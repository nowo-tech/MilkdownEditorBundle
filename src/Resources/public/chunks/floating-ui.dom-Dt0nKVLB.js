// node_modules/.pnpm/dompurify@3.4.17/node_modules/dompurify/dist/purify.es.mjs
function e(e, t) {
	this.v = e, this.k = t;
}
function t(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function n(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function r(e, t) {
	return function(e) {
		if (Array.isArray(e)) return e;
	}(e) || n(e, t) || i(e, t) || function() {
		throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}();
}
function i(e, n) {
	if (e) {
		if (typeof e == "string") return t(e, n);
		var r = {}.toString.call(e).slice(8, -1);
		return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? t(e, n) : void 0;
	}
}
function a(t) {
	var n, r;
	function i(n, r) {
		try {
			var o = t[n](r), s = o.value, c = s instanceof e;
			Promise.resolve(c ? s.v : s).then(function(e) {
				if (c) {
					var r = n === "return" && s.k ? n : "next";
					if (!s.k || e.done) return i(r, e);
					e = t[r](e).value;
				}
				a(!!o.done, e);
			}, function(e) {
				i("throw", e);
			});
		} catch (e) {
			a(2, e);
		}
	}
	function a(e, t) {
		e === 2 ? n.reject(t) : n.resolve({
			value: t,
			done: e
		}), (n = n.next) ? i(n.key, n.arg) : r = null;
	}
	this._invoke = function(e, t) {
		return new Promise(function(a, o) {
			var s = {
				key: e,
				arg: t,
				resolve: a,
				reject: o,
				next: null
			};
			r ? r = r.next = s : (n = r = s, i(e, t));
		});
	}, typeof t.return != "function" && (this.return = void 0);
}
a.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, a.prototype.next = function(e) {
	return this._invoke("next", e);
}, a.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, a.prototype.return = function(e) {
	return this._invoke("return", e);
};
var o = Object.entries, s = Object.setPrototypeOf, c = Object.isFrozen, l = Object.getPrototypeOf, u = Object.getOwnPropertyDescriptor, d = Object.freeze, f = Object.seal, p = Object.create, m = typeof Reflect < "u" && Reflect, h = m.apply, g = m.construct;
d ||= function(e) {
	return e;
}, f ||= function(e) {
	return e;
}, h ||= function(e, t) {
	var n = [...arguments].slice(2);
	return e.apply(t, n);
}, g ||= function(e) {
	return new e(...[...arguments].slice(1));
};
var _ = O(Array.prototype.forEach), v = O(Array.prototype.lastIndexOf), y = O(Array.prototype.pop), b = O(Array.prototype.push), x = O(Array.prototype.slice), ee = O(Array.prototype.splice), te = Array.isArray, ne = pe(Set), re = O(Set.prototype.add), S = O(Set.prototype.has), C = O(String.prototype.toLowerCase), ie = O(String.prototype.toString), ae = O(String.prototype.match), oe = O(String.prototype.replace), w = O(String.prototype.indexOf), se = O(String.prototype.trim), ce = O(Number.prototype.toString), le = O(Boolean.prototype.toString), ue = typeof BigInt > "u" ? null : O(BigInt.prototype.toString), de = typeof Symbol > "u" ? null : O(Symbol.prototype.toString), T = O(Object.prototype.hasOwnProperty), E = O(Object.prototype.toString), D = O(RegExp.prototype.test), fe = pe(TypeError);
function O(e) {
	return function(t) {
		t instanceof RegExp && (t.lastIndex = 0);
		var n = [...arguments].slice(1);
		return h(e, t, n);
	};
}
function pe(e) {
	return function() {
		return g(e, [...arguments]);
	};
}
function k(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : C;
	if (s && s(e, null), !te(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		if (typeof i == "string") {
			let e = n(i);
			e !== i && (c(t) || (t[r] = e), i = e);
		}
		e[i] = !0;
	}
	return e;
}
function me(e) {
	for (let t = 0; t < e.length; t++) T(e, t) || (e[t] = null);
	return e;
}
function A(e) {
	let t = p(null);
	for (let i of o(e)) {
		var n = r(i, 2);
		let a = n[0], o = n[1];
		T(e, a) && (t[a] = te(o) ? me(o) : o && typeof o == "object" && o.constructor === Object ? A(o) : o);
	}
	return t;
}
function he(e) {
	switch (typeof e) {
		case "string": return e;
		case "number": return ce(e);
		case "boolean": return le(e);
		case "bigint": return ue ? ue(e) : "0";
		case "symbol": return de ? de(e) : "Symbol()";
		case "undefined": return E(e);
		case "function":
		case "object": {
			if (e === null) return E(e);
			let t = e, n = j(t, "toString");
			if (typeof n == "function") {
				let e = n(t);
				return typeof e == "string" ? e : E(e);
			}
			return E(e);
		}
		default: return E(e);
	}
}
function j(e, t) {
	for (; e !== null;) {
		let n = u(e, t);
		if (n) {
			if (n.get) return O(n.get);
			if (typeof n.value == "function") return O(n.value);
		}
		e = l(e);
	}
	return function() {
		return null;
	};
}
function ge(e, t) {
	for (; e !== null;) {
		let n = u(e, t);
		if (n) return n.get ? O(n.get) : null;
		e = l(e);
	}
	return null;
}
var _e = d(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), et = d(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.enterkeyhint.exportparts.filter.font.g.glyph.glyphref.hkern.image.inputmode.line.lineargradient.marker.mask.metadata.mpath.part.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), tt = d([
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence"
]), nt = d([
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
]), rt = d(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), it = d([
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"mprescripts",
	"none"
]), at = d(["#text"]), ot = d(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), st = d(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), ct = d(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), lt = d([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), ut = f(/{{[\w\W]*|^[\w\W]*}}/g), dt = f(/<%[\w\W]*|^[\w\W]*%>/g), ft = f(/\${[\w\W]*/g), pt = f(/^data-[\-\w.\u00B7-\uFFFF]+$/), mt = f(/^aria-[\-\w]+$/), ht = f(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), gt = f(/^(?:\w+script|data):/i), _t = f(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), en = f(/^html$/i), tn = f(/^[a-z][.\w]*(-[.\w]+)+$/i), nn = f(/<[/\w!]/g), rn = f(/<[/\w]/g), an = f(/<\/no(script|embed|frames)/i), on = f(/\/>/i), M = {
	element: 1,
	attribute: 2,
	text: 3,
	cdataSection: 4,
	entityReference: 5,
	entityNode: 6,
	processingInstruction: 7,
	comment: 8,
	document: 9,
	documentType: 10,
	documentFragment: 11,
	notation: 12
}, sn = d(k({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
])), cn = function() {
	return typeof window > "u" ? null : window;
}, ln = function(e, t) {
	if (typeof e != "object" || typeof e.createPolicy != "function") return null;
	let n = null, r = "data-tt-policy-suffix";
	t && t.hasAttribute(r) && (n = t.getAttribute(r));
	let i = "dompurify" + (n ? "#" + n : "");
	try {
		return e.createPolicy(i, {
			createHTML(e) {
				return e;
			},
			createScriptURL(e) {
				return e;
			}
		});
	} catch {
		return console.warn("TrustedTypes policy " + i + " could not be created."), null;
	}
}, un = function() {
	return {
		afterSanitizeAttributes: [],
		afterSanitizeElements: [],
		afterSanitizeShadowDOM: [],
		beforeSanitizeAttributes: [],
		beforeSanitizeElements: [],
		beforeSanitizeShadowDOM: [],
		uponSanitizeAttribute: [],
		uponSanitizeElement: [],
		uponSanitizeShadowNode: []
	};
}, dn = function(e, t, n, r) {
	return T(e, t) && te(e[t]) ? k(r.base ? A(r.base) : {}, e[t], r.transform) : n;
}, fn = function(e, t, n) {
	let r = T(e, t) ? e[t] : void 0;
	return r && typeof r == "object" ? A(r) : n();
};
function pn() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : cn(), t = (e) => pn(e);
	if (t.version = "3.4.17", t.removed = [], !e || !e.document || e.document.nodeType !== M.document || !e.Element) return t.isSupported = !1, t;
	let n = e.document, r = n, i = r.currentScript;
	e.DocumentFragment;
	let a = e.HTMLTemplateElement, s = e.Node, c = e.Element, l = e.NodeFilter;
	e.NamedNodeMap === void 0 && (e.NamedNodeMap || e.MozNamedAttrMap), e.HTMLFormElement;
	let u = e.DOMParser, m = e.trustedTypes, h = c.prototype, g = j(h, "cloneNode"), ce = j(h, "remove"), le = j(h, "removeAttributeNode"), ue = j(h, "nextSibling"), de = j(h, "childNodes"), E = j(h, "parentNode"), O = j(h, "shadowRoot"), pe = j(h, "attributes"), me = s && s.prototype ? j(s.prototype, "nodeType") : null, mn = s && s.prototype ? j(s.prototype, "nodeName") : null, hn = s && s.prototype ? j(s.prototype, "ownerDocument") : null, N = function(e) {
		return me ? me(e) : e.nodeType;
	}, gn = function(e) {
		return mn ? mn(e) : e.nodeName;
	}, _n = ge(h, "namespaceURI"), er = function(e) {
		return _n ? _n(e) : e.namespaceURI;
	};
	if (typeof a == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let P, tr = "", F, nr = !1, rr = 0, I = function() {
		if (rr > 0) throw fe("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, L = function(e) {
		I(), rr++;
		try {
			return P.createHTML(e);
		} finally {
			rr--;
		}
	}, ir = function(e) {
		I(), rr++;
		try {
			return P.createScriptURL(e);
		} finally {
			rr--;
		}
	}, ar = function() {
		return nr ||= (F = ln(m, i), !0), F;
	}, or = n, R = or.implementation, z = or.createNodeIterator, sr = or.createDocumentFragment, B = or.getElementsByTagName, cr = r.importNode, V = un();
	t.isSupported = typeof o == "function" && typeof E == "function" && R && R.createHTMLDocument !== void 0;
	let lr = ut, ur = dt, dr = ft, fr = pt, pr = mt, mr = gt, hr = _t, gr = tn, _r = ht, H = null, ei = k({}, [
		..._e,
		...et,
		...tt,
		...rt,
		...at
	]), U = null, ti = k({}, [
		...ot,
		...st,
		...ct,
		...lt
	]), ni = Object.seal(p(null, {
		tagNameCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeNameCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		allowCustomizedBuiltInElements: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: !1
		}
	})), ri = null, ii = null, ai = Object.seal(p(null, {
		tagCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		}
	})), oi = !0, si = !0, ci = !1, li = !0, ui = !1, di = !0, fi = !1, pi = !1, mi = null, hi = null, gi = !1, _i = !1, ea = !1, ta = !1, na = !0, W = !1, ra = "user-content-", G = !0, ia = !1, aa = null, oa = {}, sa = null, ca = k({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), la = null, ua = k({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), da = null, fa = k({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns"
	]), pa = "http://www.w3.org/1998/Math/MathML", ma = "http://www.w3.org/2000/svg", ha = "http://www.w3.org/1999/xhtml", ga = ha, _a = !1, eo = null, to = k({}, [
		pa,
		ma,
		ha
	], ie), no = d([
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	]), ro = k({}, no), io = d(["annotation-xml"]), ao = k({}, io), oo = k({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), so = null, co = ["application/xhtml+xml", "text/html"], K = null, lo = null, uo = n.createElement("form"), fo = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, q = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		if (lo && lo === e) return;
		e && typeof e == "object" || (e = {}), e = A(e), so = co.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, K = so === "application/xhtml+xml" ? ie : C, H = dn(e, "ALLOWED_TAGS", ei, { transform: K }), U = dn(e, "ALLOWED_ATTR", ti, { transform: K }), eo = dn(e, "ALLOWED_NAMESPACES", to, { transform: ie }), da = dn(e, "ADD_URI_SAFE_ATTR", fa, {
			transform: K,
			base: fa
		}), la = dn(e, "ADD_DATA_URI_TAGS", ua, {
			transform: K,
			base: ua
		}), sa = dn(e, "FORBID_CONTENTS", ca, { transform: K }), ri = dn(e, "FORBID_TAGS", A({}), { transform: K }), ii = dn(e, "FORBID_ATTR", A({}), { transform: K }), oa = T(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? A(e.USE_PROFILES) : e.USE_PROFILES : !1, oi = e.ALLOW_ARIA_ATTR !== !1, si = e.ALLOW_DATA_ATTR !== !1, ci = e.ALLOW_UNKNOWN_PROTOCOLS || !1, li = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, ui = e.SAFE_FOR_TEMPLATES || !1, di = e.SAFE_FOR_XML !== !1, fi = e.WHOLE_DOCUMENT || !1, _i = e.RETURN_DOM || !1, ea = e.RETURN_DOM_FRAGMENT || !1, ta = e.RETURN_TRUSTED_TYPE || !1, gi = e.FORCE_BODY || !1, na = e.SANITIZE_DOM !== !1, W = e.SANITIZE_NAMED_PROPS || !1, G = e.KEEP_CONTENT !== !1, ia = e.IN_PLACE || !1, _r = function(e) {
			try {
				return D(e, ""), !0;
			} catch {
				return !1;
			}
		}(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : ht, ga = typeof e.NAMESPACE == "string" ? e.NAMESPACE : ha, ro = fn(e, "MATHML_TEXT_INTEGRATION_POINTS", () => k({}, no)), ao = fn(e, "HTML_INTEGRATION_POINTS", () => k({}, io));
		let t = fn(e, "CUSTOM_ELEMENT_HANDLING", () => p(null));
		if (ni = p(null), T(t, "tagNameCheck") && fo(t.tagNameCheck) && (ni.tagNameCheck = t.tagNameCheck), T(t, "attributeNameCheck") && fo(t.attributeNameCheck) && (ni.attributeNameCheck = t.attributeNameCheck), T(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (ni.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), f(ni), ui && (si = !1), ea && (_i = !0), oa && (H = k({}, at), U = p(null), oa.html === !0 && (k(H, _e), k(U, ot)), oa.svg === !0 && (k(H, et), k(U, st), k(U, lt)), oa.svgFilters === !0 && (k(H, tt), k(U, st), k(U, lt)), oa.mathMl === !0 && (k(H, rt), k(U, ct), k(U, lt))), ai.tagCheck = null, ai.attributeCheck = null, T(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? ai.tagCheck = e.ADD_TAGS : te(e.ADD_TAGS) && (H === ei && (H = A(H)), k(H, e.ADD_TAGS, K))), T(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? ai.attributeCheck = e.ADD_ATTR : te(e.ADD_ATTR) && (U === ti && (U = A(U)), k(U, e.ADD_ATTR, K))), T(e, "ADD_FORBID_CONTENTS") && te(e.ADD_FORBID_CONTENTS) && (sa === ca && (sa = A(sa)), k(sa, e.ADD_FORBID_CONTENTS, K)), G && (H["#text"] = !0), fi && k(H, [
			"html",
			"head",
			"body"
		]), H.table && (k(H, ["tbody"]), delete ri.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw fe("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw fe("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = P;
			P = e.TRUSTED_TYPES_POLICY;
			try {
				tr = L("");
			} catch (e) {
				throw P = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (P = void 0, tr = "") : (P === void 0 && (P = ar()), P && typeof tr == "string" && (tr = L("")));
		d && d(e), lo = e;
	}, po = k({}, [
		...et,
		...tt,
		...nt
	]), mo = k({}, [...rt, ...it]), ho = function(e, t, n) {
		return t.namespaceURI === ha ? e === "svg" : t.namespaceURI === pa ? e === "svg" && (n === "annotation-xml" || ro[n]) : !!po[e];
	}, go = function(e, t, n) {
		return t.namespaceURI === ha ? e === "math" : t.namespaceURI === ma ? e === "math" && ao[n] : !!mo[e];
	}, _o = function(e, t, n) {
		return t.namespaceURI === ma && !ao[n] || t.namespaceURI === pa && !ro[n] ? !1 : !mo[e] && (oo[e] || !po[e]);
	}, es = function(e) {
		let t = er(e), n = C(gn(e)), r = E(e), i, a;
		return r && N(r) === M.element ? (i = { namespaceURI: er(r) }, a = C(gn(r))) : (i = { namespaceURI: ga }, a = "template"), eo[t] ? t === ma ? ho(n, i, a) : t === pa ? go(n, i, a) : t === ha ? _o(n, i, a) : !!(so === "application/xhtml+xml" && eo[t]) : !1;
	}, ts = function(e) {
		b(t.removed, { element: e });
		try {
			E(e).removeChild(e);
		} catch {
			if (ce(e), !E(e)) throw fe("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		}
	}, ns = function(e, t, n) {
		try {
			le(e, t);
		} catch {
			try {
				e.removeAttribute(n);
			} catch {}
		}
	}, rs = function(e) {
		ss(e);
		let t = de(e);
		t && _(x(t), (e) => {
			try {
				ce(e);
			} catch {}
		});
		let n = N(e) === M.element ? pe(e) : null;
		if (n) for (let t = n.length - 1; t >= 0; --t) {
			let r = n[t], i = r && r.name;
			typeof i == "string" && ns(e, r, i);
		}
	}, is = function(e, n, r) {
		if (!r) try {
			r = n.getAttributeNode(e);
		} catch {
			r = null;
		}
		b(t.removed, {
			attribute: r || null,
			from: n
		});
		try {
			r ? le(n, r) : n.removeAttribute(e);
		} catch {
			try {
				n.removeAttribute(e);
			} catch {}
		}
		if (e === "is") {
			if (_i || ea) try {
				ts(n);
			} catch {}
			else try {
				n.setAttribute(e, "");
			} catch {}
		}
	}, as = function(e) {
		let t = pe(e);
		if (t) for (let n = t.length - 1; n >= 0; --n) {
			let r = t[n], i = r && r.name;
			typeof i != "string" || U[K(i)] || ns(e, r, i);
		}
	}, os = function(e, t) {
		let n = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r = [e];
		for (; r.length > 0;) {
			let e = r.pop();
			if (t(e) === !1) continue;
			if (n && N(e) === M.element) {
				let t = O(e);
				ic(t) && r.push(t);
			}
			let i = de(e);
			if (i) for (let e = i.length - 1; e >= 0; --e) r.push(i[e]);
		}
	}, ss = function(e) {
		os(e, (e) => {
			N(e) === M.element && as(e);
		});
	}, cs = function(e) {
		let t = [];
		return os(e, (e) => {
			t.push(e);
		}, !0), t;
	}, ls = function(e, t) {
		let n = ne();
		_(cs(e), (e) => {
			N(e) === M.element && re(n, e);
		}), _(t, (e) => {
			N(e) === M.element && !S(n, e) && as(e);
		});
	}, us = function(e, n) {
		let r = !1;
		return _(t.removed, (t) => {
			t.element && (r ||= t.element === e, ss(t.element));
		}), ls(e, n), r;
	}, ds = function(e, t) {
		let n = aa, r = null, i = () => (r || (r = ne(), _(t, (e) => {
			re(r, e);
		})), r);
		for (let t = 0;; t++) {
			let r = cs(e), a = [e], o = !1;
			if (_(r, (e) => {
				N(e) === M.documentFragment ? b(a, e) : !o && !S(n, e) && (o = S(i(), e));
			}), !o) return;
			if (t >= 8) throw fe("the tree kept changing during in-place sanitization; refusing to return it");
			_(a, (t, n) => {
				fs(t, n > 0, e, i());
			});
		}
	}, fs = function(e, t, n, r) {
		let i = _s(e), a;
		for (; a = i.nextNode();) S(r, a) && !S(aa, a) && (t && oc(V.uponSanitizeShadowNode, a, null), fc(a, n), J(a, n), ic(a.content) && Y(a.content));
	}, ps = function(e) {
		aa && re(aa, e);
	}, ms = function(e, t) {
		return di ? e === "patchsrc" || e === "for" && t !== "label" && t !== "output" : !1;
	}, hs = function(e) {
		di && os(e, (e) => {
			let t = N(e);
			if (t === M.processingInstruction || t === M.comment && D(rn, e.data)) {
				try {
					ce(e);
				} catch {}
				return !1;
			}
			if (t === M.element) {
				let t = e, n = K(gn(e));
				try {
					t.hasAttribute && t.hasAttribute("patchsrc") && t.removeAttribute("patchsrc"), t.hasAttribute && t.hasAttribute("for") && ms("for", n) && t.removeAttribute("for");
				} catch {}
			}
			return !0;
		});
	}, gs = function(e) {
		let t = null, r = null;
		if (gi) e = "<remove></remove>" + e;
		else {
			let t = ae(e, /^[\r\n\t ]+/);
			r = t && t[0];
		}
		so === "application/xhtml+xml" && ga === ha && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = P ? L(e) : e;
		if (ga === ha) try {
			t = new u().parseFromString(i, so);
		} catch {}
		if (!t || !t.documentElement) {
			t = R.createDocument(ga, "template", null);
			try {
				t.documentElement.innerHTML = _a ? tr : i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null), ga === ha ? B.call(t, fi ? "html" : "body")[0] : fi ? t.documentElement : a;
	}, _s = function(e) {
		let t = hn ? hn(e) : e.ownerDocument;
		return z.call(t || e, e, l.SHOW_ELEMENT | l.SHOW_COMMENT | l.SHOW_TEXT | l.SHOW_PROCESSING_INSTRUCTION | l.SHOW_CDATA_SECTION, null);
	}, ec = function(e) {
		return e = oe(e, lr, " "), e = oe(e, ur, " "), e = oe(e, dr, " ");
	}, tc = function(e) {
		nc(e);
		let t = e.querySelectorAll?.call(e, "template");
		t && _(t, (e) => {
			ic(e.content) && tc(e.content);
		});
	}, nc = function(e) {
		e.normalize();
		let t = hn ? hn(e) : e.ownerDocument, n = z.call(t || e, e, l.SHOW_TEXT | l.SHOW_COMMENT | l.SHOW_CDATA_SECTION | l.SHOW_PROCESSING_INSTRUCTION, null), r = n.nextNode();
		for (; r;) r.data = ec(r.data), r = n.nextNode();
	}, rc = function(e) {
		let t = mn ? mn(e) : null;
		return typeof t != "string" || K(t) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== pe(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== me(e) || e.childNodes !== de(e);
	}, ic = function(e) {
		if (!me || typeof e != "object" || !e) return !1;
		try {
			return me(e) === M.documentFragment;
		} catch {
			return !1;
		}
	}, ac = function(e) {
		if (!me || typeof e != "object" || !e) return !1;
		try {
			return typeof me(e) == "number";
		} catch {
			return !1;
		}
	};
	function oc(e, n, r) {
		e.length !== 0 && _(e, (e) => {
			e.call(t, n, r, lo);
		});
	}
	let sc = function(e, t) {
		return !!(di && e.hasChildNodes() && !ac(e.firstElementChild) && D(nn, e.textContent) && D(nn, e.innerHTML) || di && sn[t] && N(e) === M.element && er(e) === ha && (ac(e.firstElementChild) || typeof e.textContent == "string" && D(nn, e.textContent)) || e.nodeType === M.processingInstruction || di && e.nodeType === M.comment && D(rn, e.data));
	}, cc = function(e, t) {
		return e instanceof RegExp ? D(e, t) : e instanceof Function && !!e(t, ...[...arguments].slice(2));
	}, lc = function(e, t, n) {
		if (!ri[t] && hc(t) && cc(ni.tagNameCheck, t)) return !1;
		if (G && !sa[t] && !sa[C(t)]) {
			let t = E(e), r = de(e);
			if (r && t) {
				let i = r.length;
				for (let a = i - 1; a >= 0; --a) {
					let i = e === n ? g(r[a], !0) : r[a];
					t.insertBefore(i, ue(e));
				}
			}
		}
		return ts(e), !0;
	}, uc = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? A(t) : t;
	}, dc = function(e, t) {
		return e === t || E(e) !== null ? !1 : (ia && ss(e), !0);
	}, fc = function(e, n) {
		if (ps(e), oc(V.beforeSanitizeElements, e, null), dc(e, n)) return !0;
		if (rc(e)) return ts(e), !0;
		let r = K(gn(e));
		if (H = uc(V.uponSanitizeElement, H, ei, mi), oc(V.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: H
		}), dc(e, n)) return !0;
		if (sc(e, r)) return ts(e), !0;
		if (ri[r] || !(ai.tagCheck instanceof Function && ai.tagCheck(r)) && !H[r]) {
			let t = lc(e, r, n);
			return t === !1 && (oc(V.afterSanitizeElements, e, null), dc(e, n)) ? !0 : t;
		}
		if (N(e) === M.element && !es(e) || (r === "noscript" || r === "noembed" || r === "noframes") && D(an, e.innerHTML)) return ts(e), !0;
		if (ui && e.nodeType === M.text) {
			let n = ec(e.textContent);
			e.textContent !== n && (b(t.removed, { element: e.cloneNode() }), e.textContent = n);
		}
		return oc(V.afterSanitizeElements, e, null), dc(e, n);
	}, pc = function(e, t, r) {
		if (ii[t] || ms(t, e) || na && (t === "id" || t === "name") && (r in n || r in uo)) return !1;
		let i = U[t] || ai.attributeCheck instanceof Function && ai.attributeCheck(t, e);
		return si && D(fr, t) || oi && D(pr, t) ? !0 : i ? da[t] || D(_r, oe(r, hr, "")) || (t === "src" || t === "xlink:href" || t === "href") && e !== "script" && w(r, "data:") === 0 && la[e] || ci && !D(mr, oe(r, hr, "")) ? !0 : !r : hc(e) && cc(ni.tagNameCheck, e) && cc(ni.attributeNameCheck, t, e) || t === "is" && ni.allowCustomizedBuiltInElements && cc(ni.tagNameCheck, r);
	}, mc = k({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), hc = function(e) {
		return !mc[C(e)] && D(gr, e);
	}, gc = function(e, t, n, r) {
		if (P && typeof m == "object" && typeof m.getAttributeType == "function" && !n) switch (m.getAttributeType(e, t)) {
			case "TrustedHTML": return L(r);
			case "TrustedScriptURL": return ir(r);
		}
		return r;
	}, _c = function(e, t, n, r) {
		try {
			return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !rc(e) || (ts(e), !1);
		} catch {
			return is(t, e), !1;
		}
	}, el = function(e, t) {
		return di && D(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, t) ? !0 : C(e) === "attributename" && ae(t, "href") !== null;
	}, J = function(e, n) {
		if (oc(V.beforeSanitizeAttributes, e, null), dc(e, n)) return;
		let r = e.attributes;
		if (!r || rc(e)) return;
		U = uc(V.uponSanitizeAttribute, U, ti, hi);
		let i = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: U,
			forceKeepAttr: void 0
		}, a = r.length, o = K(e.nodeName);
		for (; a--;) {
			let n = r[a], s = n.name, c = n.namespaceURI, l = n.value, u = K(s), d = l, f = s === "value" ? d : se(d), p = !1;
			i.attrName = u, i.attrValue = f, i.keepAttr = !0, i.forceKeepAttr = void 0, oc(V.uponSanitizeAttribute, e, i), f = i.attrValue, W && (u === "id" || u === "name") && w(f, ra) !== 0 && (is(s, e, n), f = ra + f, p = !0), el(s, f) ? is(s, e, n) : i.forceKeepAttr || (i.keepAttr ? !li && D(on, f) ? is(s, e, n) : (ui && (f = ec(f)), pc(o, u, f) ? (f = gc(o, u, c, f)) !== d && _c(e, s, c, f) && p && y(t.removed) : is(s, e, n)) : is(s, e, n));
		}
		oc(V.afterSanitizeAttributes, e, null), dc(e, n);
	}, Y = function(e) {
		let t = null, n = _s(e);
		for (oc(V.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if (oc(V.uponSanitizeShadowNode, t, null), fc(t, e), J(t, e), ic(t.content) && Y(t.content), N(t) === M.element) {
			let e = O(t);
			ic(e) && (tl(e), Y(e));
		}
		ui && nc(e), oc(V.afterSanitizeShadowDOM, e, null);
	}, tl = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				Y(e.shadow);
				continue;
			}
			let n = e.node, r = N(n) === M.element, i = de(n);
			if (i) for (let e = i.length - 1; e >= 0; --e) t.push({
				node: i[e],
				shadow: null
			});
			if (r) {
				let e = mn ? mn(n) : null;
				if (typeof e == "string" && K(e) === "template") {
					let e = n.content;
					ic(e) && t.push({
						node: e,
						shadow: null
					});
				}
			}
			if (r) {
				let e = O(n);
				ic(e) && t.push({
					node: null,
					shadow: e
				}, {
					node: e,
					shadow: null
				});
			}
		}
	};
	return t.sanitize = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = null, a = null, o = null, s = null;
		if ((_a = !e) && (e = "<!-->"), typeof e != "string" && !ac(e) && typeof (e = he(e)) != "string") throw fe("dirty is not a string, aborting");
		if (!t.isSupported) return e;
		pi ? (H = mi, U = hi) : q(n), (V.uponSanitizeElement.length > 0 || V.uponSanitizeAttribute.length > 0) && (H = A(H)), V.uponSanitizeAttribute.length > 0 && (U = A(U)), t.removed = [];
		let c = ia && typeof e != "string" && ac(e), l = [], u = aa;
		if (c) {
			hs(e);
			let t = gn(e);
			if (typeof t == "string") {
				let n = K(t);
				if (!H[n] || ri[n]) throw rs(e), fe("root node is forbidden and cannot be sanitized in-place");
			}
			if (rc(e)) throw rs(e), fe("root node is clobbered and cannot be sanitized in-place");
			l = cs(e), aa = ne();
		} else if (ac(e)) i = gs("<!---->"), (a = i.ownerDocument.importNode(e, !0)).nodeType === M.element && a.nodeName === "BODY" || a.nodeName === "HTML" ? i = a : i.appendChild(a), tl(i);
		else {
			if (!_i && !ui && !fi && e.indexOf("<") === -1) return P && ta ? L(e) : e;
			if (!(i = gs(e))) return _i ? null : ta ? tr : "";
		}
		i && gi && ts(i.firstChild);
		let d = c ? e : i;
		try {
			c && tl(e);
			let t = _s(d);
			for (; o = t.nextNode();) fc(o, d), J(o, d), ic(o.content) && Y(o.content);
			c && ds(e, l);
		} catch (t) {
			throw c && (rs(e), us(e, l)), t;
		} finally {
			aa = u;
		}
		if (c) {
			if (us(e, l)) throw fe("a node selected for removal could not be safely returned; refusing to sanitize in place");
			return ui && tc(e), e;
		}
		if (_i) {
			if (ui && tc(i), ea) for (s = sr.call(i.ownerDocument); i.firstChild;) s.appendChild(i.firstChild);
			else s = i;
			return (U.shadowroot || U.shadowrootmode) && (s = cr.call(r, s, !0)), s;
		}
		let f = fi ? i.outerHTML : i.innerHTML;
		return fi && H["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && D(en, i.ownerDocument.doctype.name) && (f = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + f), ui && (f = ec(f)), P && ta ? L(f) : f;
	}, t.setConfig = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		q(e), pi = !0, mi = H, hi = U;
	}, t.clearConfig = function() {
		lo = null, pi = !1, mi = null, hi = null, P = F, tr = "";
	}, t.isValidAttribute = function(e, t, n) {
		lo || q({});
		let r = K(e), i = K(t);
		return typeof n == "string" && (el(t, n) || !li && D(on, n)) ? !1 : pc(r, i, n);
	}, t.addHook = function(e, t) {
		typeof t == "function" && T(V, e) && b(V[e], t);
	}, t.removeHook = function(e, t) {
		if (T(V, e)) {
			if (t !== void 0) {
				let n = v(V[e], t);
				return n === -1 ? void 0 : ee(V[e], n, 1)[0];
			}
			return y(V[e]);
		}
	}, t.removeHooks = function(e) {
		T(V, e) && (V[e] = []);
	}, t.removeAllHooks = function() {
		V = un();
	}, t;
}
var mn = pn();
// node_modules/.pnpm/@vue+shared@3.5.44/node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function hn(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var N = {}, gn = [], _n = () => {}, er = () => !1, P = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), tr = (e) => e.startsWith("onUpdate:"), F = Object.assign, nr = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, rr = Object.prototype.hasOwnProperty, I = (e, t) => rr.call(e, t), L = Array.isArray, ir = (e) => lr(e) === "[object Map]", ar = (e) => lr(e) === "[object Set]", or = (e) => lr(e) === "[object Date]", R = (e) => typeof e == "function", z = (e) => typeof e == "string", sr = (e) => typeof e == "symbol", B = (e) => typeof e == "object" && !!e, cr = (e) => (B(e) || R(e)) && R(e.then) && R(e.catch), V = Object.prototype.toString, lr = (e) => V.call(e), ur = (e) => lr(e).slice(8, -1), dr = (e) => lr(e) === "[object Object]", fr = (e) => z(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, pr = /* @__PURE__ */ hn(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), mr = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, hr = /-\w/g, gr = mr((e) => e.replace(hr, (e) => e.slice(1).toUpperCase())), _r = /\B([A-Z])/g, H = mr((e) => e.replace(_r, "-$1").toLowerCase()), ei = mr((e) => e.charAt(0).toUpperCase() + e.slice(1)), U = mr((e) => e ? `on${ei(e)}` : ""), ti = (e, t) => !Object.is(e, t), ni = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, ri = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, ii = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ai, oi = () => ai ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function si(e) {
	if (L(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = z(r) ? di(r) : si(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (z(e) || B(e)) return e;
}
var ci = /;(?![^(]*\))/g, li = /:([^]+)/, ui = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function di(e) {
	let t = {};
	return e.replace(ui, (e) => e.startsWith("/*") ? "" : e).split(ci).forEach((e) => {
		if (e) {
			let n = e.split(li);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function fi(e) {
	let t = "";
	if (z(e)) t = e;
	else if (L(e)) for (let n = 0; n < e.length; n++) {
		let r = fi(e[n]);
		r && (t += r + " ");
	}
	else if (B(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var pi = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", mi = /* @__PURE__ */ hn(pi);
pi + "";
function hi(e) {
	return !!e || e === "";
}
function gi(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = na(e[i], t[i], n);
	return r;
}
function _i(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && na(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function ea(e, t, n) {
	let r = ir(e), i = ir(t);
	if (r || i || (r = ar(e), i = ar(t), r || i)) return r && i ? _i(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !na(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function ta(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function na(e, t, n) {
	if (e === t) return !0;
	let r = or(e), i = or(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = sr(e), i = sr(t), r || i ? e === t : (r = L(e), i = L(t), r || i ? r && i ? ta(e, t, n, gi) : !1 : (r = B(e), i = B(t), r || i ? !r || !i ? !1 : ta(e, t, n, ea) : String(e) === String(t))));
}
// node_modules/.pnpm/@vue+reactivity@3.5.44/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var W, ra = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && W && (W.active ? (this.parent = W, this.index = (W.scopes || (W.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = W;
			try {
				return W = this, e();
			} finally {
				W = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = W, W = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (W === this) W = this.prevScope;
			else {
				let e = W;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
}, G, ia = /* @__PURE__ */ new WeakSet(), aa = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, W && (W.active ? W.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, ia.has(this) && (ia.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || la(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, io(this), fa(this);
		let e = G, t = eo;
		G = this, eo = !0;
		try {
			return this.fn();
		} finally {
			pa(this), G = e, eo = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) ga(e);
			this.deps = this.depsTail = void 0, io(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? ia.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		ma(this) && this.run();
	}
	get dirty() {
		return ma(this);
	}
}, oa = 0, sa, ca;
function la(e, t = !1) {
	e.flags |= 8, t ? (e.next = ca, ca = e) : (e.next = sa, sa = e);
}
function ua() {
	oa++;
}
function da() {
	if (--oa > 0) return;
	if (ca) {
		let e = ca;
		for (ca = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; sa;) {
		let t = sa;
		for (sa = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function fa(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function pa(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), ga(r), _a(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function ma(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (ha(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function ha(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === ao) || (e.globalVersion = ao, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ma(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = G, r = eo;
	G = e, eo = !0;
	try {
		fa(e);
		let n = e.fn(e._value);
		(t.version === 0 || ti(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		G = n, eo = r, pa(e), e.flags &= -3;
	}
}
function ga(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) ga(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function _a(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var eo = !0, to = [];
function no() {
	to.push(eo), eo = !1;
}
function ro() {
	let e = to.pop();
	eo = e === void 0 || e;
}
function io(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = G;
		G = void 0;
		try {
			t();
		} finally {
			G = e;
		}
	}
}
var ao = 0, oo = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, so = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!G || !eo || G === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== G) t = this.activeLink = new oo(G, this), G.deps ? (t.prevDep = G.depsTail, G.depsTail.nextDep = t, G.depsTail = t) : G.deps = G.depsTail = t, co(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = G.depsTail, t.nextDep = void 0, G.depsTail.nextDep = t, G.depsTail = t, G.deps === t && (G.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, ao++, this.notify(e);
	}
	notify(e) {
		ua();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			da();
		}
	}
};
function co(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) co(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var K = /* @__PURE__ */ new WeakMap(), lo = /* @__PURE__ */ Symbol(""), uo = /* @__PURE__ */ Symbol(""), fo = /* @__PURE__ */ Symbol("");
function q(e, t, n) {
	if (eo && G) {
		let t = K.get(e);
		t || K.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new so()), r.map = t, r.key = n), r.track();
	}
}
function po(e, t, n, r, i, a) {
	let o = K.get(e);
	if (!o) {
		ao++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (ua(), t === "clear") o.forEach(s);
	else {
		let i = L(e), a = i && fr(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === fo || !sr(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(fo)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(lo)), ir(e) && s(o.get(uo)));
				break;
			case "delete":
				i || (s(o.get(lo)), ir(e) && s(o.get(uo)));
				break;
			case "set": ir(e) && s(o.get(lo));
		}
	}
	da();
}
function mo(e) {
	let t = /* @__PURE__ */ J(e);
	return t === e || (q(t, "iterate", fo), /* @__PURE__ */ _c(e)) ? t : /* @__PURE__ */ gc(e) ? /* @__PURE__ */ hc(e) ? t.map((e) => tl(Y(e))) : t.map(tl) : t.map(Y);
}
function ho(e) {
	return q(e = /* @__PURE__ */ J(e), "iterate", fo), e;
}
function go(e, t) {
	return /* @__PURE__ */ gc(e) ? tl(/* @__PURE__ */ hc(e) ? Y(t) : t) : Y(t);
}
var _o = {
	__proto__: null,
	[Symbol.iterator]() {
		return es(this, Symbol.iterator, (e) => go(this, e));
	},
	concat(...e) {
		return mo(this).concat(...e.map((e) => L(e) ? mo(e) : e));
	},
	entries() {
		return es(this, "entries", (e) => (e[1] = go(this, e[1]), e));
	},
	every(e, t) {
		return rs(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return rs(this, "filter", e, t, (e) => e.map((e) => go(this, e)), arguments);
	},
	find(e, t) {
		return rs(this, "find", e, t, (e) => go(this, e), arguments);
	},
	findIndex(e, t) {
		return rs(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return rs(this, "findLast", e, t, (e) => go(this, e), arguments);
	},
	findLastIndex(e, t) {
		return rs(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return rs(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return as(this, "includes", e);
	},
	indexOf(...e) {
		return as(this, "indexOf", e);
	},
	join(e) {
		return mo(this).join(e);
	},
	lastIndexOf(...e) {
		return as(this, "lastIndexOf", e);
	},
	map(e, t) {
		return rs(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return os(this, "pop");
	},
	push(...e) {
		return os(this, "push", e);
	},
	reduce(e, ...t) {
		return is(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return is(this, "reduceRight", e, t);
	},
	shift() {
		return os(this, "shift");
	},
	some(e, t) {
		return rs(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return os(this, "splice", e);
	},
	toReversed() {
		return mo(this).toReversed();
	},
	toSorted(e) {
		return mo(this).toSorted(e);
	},
	toSpliced(...e) {
		return mo(this).toSpliced(...e);
	},
	unshift(...e) {
		return os(this, "unshift", e);
	},
	values() {
		return es(this, "values", (e) => go(this, e));
	}
};
function es(e, t, n) {
	let r = ho(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ _c(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => ts(a.next(), n), i !== ns[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => ts(a._next(), n);
	}
	return a;
}
function ts(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var ns = Array.prototype;
function rs(e, t, n, r, i, a) {
	let o = ho(e), s = o !== e && !/* @__PURE__ */ _c(e), c = o[t];
	if (c !== ns[t]) {
		let t = c.apply(e, a);
		return s ? Y(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, go(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function is(e, t, n, r) {
	let i = ho(e), a = i !== e && !/* @__PURE__ */ _c(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = go(e, t)), n.call(this, t, go(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? go(e, c) : c;
}
function as(e, t, n) {
	let r = /* @__PURE__ */ J(e);
	q(r, "iterate", fo);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ el(n[0]) ? (n[0] = /* @__PURE__ */ J(n[0]), r[t](...n)) : i;
}
function os(e, t, n = []) {
	no(), ua();
	let r = (/* @__PURE__ */ J(e))[t].apply(e, n);
	return da(), ro(), r;
}
var ss = /* @__PURE__ */ hn("__proto__,__v_isRef,__isVue"), cs = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(sr));
function ls(e) {
	sr(e) || (e = String(e));
	let t = /* @__PURE__ */ J(this);
	return q(t, "has", e), t.hasOwnProperty(e);
}
var us = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? uc : lc : i ? cc : sc).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = L(e);
		if (!r) {
			let e;
			if (a && (e = _o[t])) return e;
			if (t === "hasOwnProperty") return ls;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ X(e) ? e : n);
		if ((sr(t) ? cs.has(t) : ss(t)) || (r || q(e, "get", t), i)) return o;
		if (/* @__PURE__ */ X(o)) {
			let e = a && fr(t) ? o : o.value;
			return r && B(e) ? /* @__PURE__ */ pc(e) : e;
		}
		return B(o) ? r ? /* @__PURE__ */ pc(o) : /* @__PURE__ */ fc(o) : o;
	}
}, ds = class extends us {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = L(e) && fr(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ gc(i);
			if (!/* @__PURE__ */ _c(n) && !/* @__PURE__ */ gc(n) && (i = /* @__PURE__ */ J(i), n = /* @__PURE__ */ J(n)), !a && /* @__PURE__ */ X(i) && !/* @__PURE__ */ X(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : I(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ X(e) ? e : r);
		return e === /* @__PURE__ */ J(r) && s && (o ? ti(n, i) && po(e, "set", t, n, i) : po(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = I(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && po(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return sr(t) && cs.has(t) || q(e, "has", t), n;
	}
	ownKeys(e) {
		return q(e, "iterate", L(e) ? "length" : lo), Reflect.ownKeys(e);
	}
}, fs = class extends us {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, ps = /* @__PURE__ */ new ds(), ms = /* @__PURE__ */ new fs(), hs = /* @__PURE__ */ new ds(!0), gs = (e) => e, _s = (e) => Reflect.getPrototypeOf(e);
function ec(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ J(i), o = ir(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? gs : t ? tl : Y;
		return !t && q(a, "iterate", c ? uo : lo), F(Object.create(l), { next() {
			let { value: e, done: t } = l.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: s ? [u(e[0]), u(e[1])] : u(e),
				done: t
			};
		} });
	};
}
function tc(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function nc(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ J(r), a = /* @__PURE__ */ J(n);
			e || (ti(n, a) && q(i, "get", n), q(i, "get", a));
			let { has: o } = _s(i), s = t ? gs : e ? tl : Y;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && q(/* @__PURE__ */ J(t), "iterate", lo), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ J(n), i = /* @__PURE__ */ J(t);
			return e || (ti(t, i) && q(r, "has", t), q(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ J(a), s = t ? gs : e ? tl : Y;
			return !e && q(o, "iterate", lo), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return F(n, e ? {
		add: tc("add"),
		set: tc("set"),
		delete: tc("delete"),
		clear: tc("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ J(this), r = _s(n), i = /* @__PURE__ */ J(e), a = !t && !/* @__PURE__ */ _c(e) && !/* @__PURE__ */ gc(e) ? i : e;
			return r.has.call(n, a) || ti(e, a) && r.has.call(n, e) || ti(i, a) && r.has.call(n, i) || (n.add(a), po(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ _c(n) || /* @__PURE__ */ gc(n) || (n = /* @__PURE__ */ J(n));
			let r = /* @__PURE__ */ J(this), { has: i, get: a } = _s(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ J(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? ti(n, s) && po(r, "set", e, n, s) : po(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ J(this), { has: n, get: r } = _s(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ J(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && po(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ J(this), t = e.size !== 0, n = e.clear();
			return t && po(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = ec(r, e, t);
	}), n;
}
function rc(e, t) {
	let n = nc(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(I(n, i) && i in r ? n : r, i, a);
}
var ic = { get: /* @__PURE__ */ rc(!1, !1) }, ac = { get: /* @__PURE__ */ rc(!1, !0) }, oc = { get: /* @__PURE__ */ rc(!0, !1) }, sc = /* @__PURE__ */ new WeakMap(), cc = /* @__PURE__ */ new WeakMap(), lc = /* @__PURE__ */ new WeakMap(), uc = /* @__PURE__ */ new WeakMap();
function dc(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function fc(e) {
	return /* @__PURE__ */ gc(e) ? e : mc(e, !1, ps, ic, sc);
}
// @__NO_SIDE_EFFECTS__
function pc(e) {
	return mc(e, !0, ms, oc, lc);
}
function mc(e, t, n, r, i) {
	if (!B(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = dc(ur(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function hc(e) {
	return /* @__PURE__ */ gc(e) ? /* @__PURE__ */ hc(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function gc(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function _c(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function el(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function J(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ J(t) : e;
}
var Y = (e) => B(e) ? /* @__PURE__ */ fc(e) : e, tl = (e) => B(e) ? /* @__PURE__ */ pc(e) : e;
// @__NO_SIDE_EFFECTS__
function X(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function nl(e) {
	return il(e, !1);
}
// @__NO_SIDE_EFFECTS__
function rl(e) {
	return il(e, !0);
}
function il(e, t) {
	return /* @__PURE__ */ X(e) ? e : new al(e, t);
}
var al = class {
	constructor(e, t) {
		this.dep = new so(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ J(e), this._value = t ? e : Y(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ _c(e) || /* @__PURE__ */ gc(e);
		e = n ? e : /* @__PURE__ */ J(e), ti(e, t) && (this._rawValue = e, this._value = n ? e : Y(e), this.dep.trigger());
	}
}, ol = {
	get: (e, t, n) => {
		var r;
		return t === "__v_raw" ? e : (r = Reflect.get(e, t, n), /* @__PURE__ */ X(r) ? r.value : r);
	},
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ X(i) && !/* @__PURE__ */ X(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function sl(e) {
	return /* @__PURE__ */ hc(e) ? e : new Proxy(e, ol);
}
var cl = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new so(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = ao - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && G !== this) return la(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return ha(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function ll(e, t, n = !1) {
	let r, i;
	return R(e) ? r = e : (r = e.get, i = e.set), new cl(r, i, n);
}
var ul = {}, dl = /* @__PURE__ */ new WeakMap(), fl = void 0;
function pl(e, t = !1, n = fl) {
	if (n) {
		let t = dl.get(n);
		t || dl.set(n, t = []), t.push(e);
	}
}
function ml(e, t, n = N) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c } = n, l = (e) => i ? e : /* @__PURE__ */ _c(e) || i === !1 || i === 0 ? hl(e, 1) : hl(e), u, d, f, p, m = !1, h = !1;
	if (/* @__PURE__ */ X(e) ? (d = () => e.value, m = /* @__PURE__ */ _c(e)) : /* @__PURE__ */ hc(e) ? (d = () => l(e), m = !0) : L(e) ? (h = !0, m = e.some((e) => /* @__PURE__ */ hc(e) || /* @__PURE__ */ _c(e)), d = () => e.map((e) => {
		if (/* @__PURE__ */ X(e)) return e.value;
		if (/* @__PURE__ */ hc(e)) return l(e);
		if (R(e)) return c ? c(e, 2) : e();
	})) : d = R(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (f) {
			no();
			try {
				f();
			} finally {
				ro();
			}
		}
		let t = fl;
		fl = u;
		try {
			return c ? c(e, 3, [p]) : e(p);
		} finally {
			fl = t;
		}
	} : _n, t && i) {
		let e = d, t = i === !0 ? 1e400 : i;
		d = () => hl(e(), t);
	}
	let g = W, _ = () => {
		u.stop(), g && g.active && nr(g.effects, u);
	};
	if (a && t) {
		let e = t;
		t = (...t) => {
			try {
				return e(...t);
			} finally {
				_();
			}
		};
	}
	let v = h ? Array(e.length).fill(ul) : ul, y = (e) => {
		if (u.flags & 1 && (u.dirty || e)) {
			if (t) {
				let n = u.run();
				if (e || i || m || (h ? n.some((e, t) => ti(e, v[t])) : ti(n, v))) {
					let e = fl;
					no();
					try {
						f && f(), fl = u;
						let e = [
							n,
							v === ul ? void 0 : h && v[0] === ul ? [] : v,
							p
						];
						v = n, c ? c(t, 3, e) : t(...e);
					} finally {
						fl = e, ro();
					}
				}
			} else u.run();
		}
	};
	return s && s(y), u = new aa(d), u.scheduler = o ? () => o(y, !1) : y, p = (e) => pl(e, !1, u), f = u.onStop = () => {
		let e = dl.get(u);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			dl.delete(u);
		}
	}, t ? r ? y(!0) : v = u.run() : o ? o(y.bind(null, !0), !0) : u.run(), _.pause = u.pause.bind(u), _.resume = u.resume.bind(u), _.stop = _, _;
}
function hl(e, t = 1e400, n) {
	if (t <= 0 || !B(e) || e.__v_skip || ((n ||= /* @__PURE__ */ new Map()).get(e) || 0) >= t) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ X(e)) hl(e.value, t, n);
	else if (L(e)) for (let r = 0; r < e.length; r++) hl(e[r], t, n);
	else if (ar(e) || ir(e)) e.forEach((e) => {
		hl(e, t, n);
	});
	else if (dr(e)) {
		for (let r in e) hl(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && hl(e[r], t, n);
	}
	return e;
}
// node_modules/.pnpm/@vue+runtime-core@3.5.44/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function gl(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		eu(e, t, n);
	}
}
function _l(e, t, n, r) {
	if (R(e)) {
		let i = gl(e, t, n, r);
		return i && cr(i) && i.catch((e) => {
			eu(e, t, n);
		}), i;
	}
	if (L(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(_l(e[a], t, n, r));
		return i;
	}
}
function eu(e, t, n, r = !0) {
	let i = t ? t.vnode : null, { errorHandler: a, throwUnhandledErrorInProduction: o } = t && t.appContext.config || N;
	if (t) {
		let r = t.parent, i = t.proxy, o = `https://vuejs.org/error-reference/#runtime-${n}`;
		for (; r;) {
			let t = r.ec;
			if (t) {
				for (let n = 0; n < t.length; n++) if (t[n](e, i, o) === !1) return;
			}
			r = r.parent;
		}
		if (a) {
			no(), gl(a, null, 10, [
				e,
				i,
				o
			]), ro();
			return;
		}
	}
	tu(e, n, i, r, o);
}
function tu(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var Z = [], nu = -1, ru = [], iu = null, au = 0, ou = /* @__PURE__ */ Promise.resolve(), su = null;
function cu(e) {
	let t = su || ou;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function lu(e) {
	let t = nu + 1, n = Z.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = Z[r], a = _u(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function uu(e) {
	if (!(e.flags & 1)) {
		let t = _u(e), n = Z[Z.length - 1];
		!n || !(e.flags & 2) && t >= _u(n) ? Z.push(e) : Z.splice(lu(t), 0, e), e.flags |= 1, du();
	}
}
function du() {
	su ||= ou.then(ed);
}
function fu(e) {
	if (!L(e)) iu && e.id === -1 ? iu.splice(au + 1, 0, e) : e.flags & 1 || (ru.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) ru.push(e[t]);
	du();
}
function pu(e, t, n, r = nu + 1) {
	for (; r < Z.length; r++) {
		let n = Z[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			Z.splice(r, 1), r = e ? r - 1 : nu, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function mu(e, t, n = 0) {
	if (ru.length) {
		let e = ru, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < ru.length; i++) {
				let a = ru[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? ru[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => _u(e) - _u(t));
		if (ru.length = r, iu) {
			for (let e = 0; e < i.length; e++) iu.push(i[e]);
			return;
		}
		for (iu = i, au = 0; au < iu.length; au++) {
			let e = iu[au];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		iu = null, au = 0;
	}
}
var hu = !1;
function gu(e, t) {
	if (hu) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(ru);
	e(), hu = !0;
	try {
		pu(void 0, t), mu(void 0, n, t);
	} finally {
		hu = !1;
	}
}
var _u = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function ed(e) {
	try {
		for (nu = 0; nu < Z.length; nu++) {
			let e = Z[nu];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), gl(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; nu < Z.length; nu++) {
			let e = Z[nu];
			e && (e.flags &= -2);
		}
		nu = -1, Z.length = 0, mu(e), su = null, (Z.length || ru.length) && ed(e);
	}
}
var td, nd = [], rd = !1;
function id(e, ...t) {
	td ? td.emit(e, ...t) : rd || nd.push({
		event: e,
		args: t
	});
}
function ad(e, t) {
	(td = e) ? (td.enabled = !0, nd.forEach(({ event: e, args: t }) => td.emit(e, ...t)), nd = []) : typeof window < "u" && window.HTMLElement && !(window.navigator?.userAgent)?.includes("jsdom") ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((e) => {
		ad(e, t);
	}), setTimeout(() => {
		td || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, rd = !0, nd = []);
	}, 3e3)) : (rd = !0, nd = []);
}
var od = /* @__PURE__ */ ud("component:added"), sd = /* @__PURE__ */ ud("component:updated"), cd = /* @__PURE__ */ ud("component:removed"), ld = (e) => {
	td && typeof td.cleanupBuffer == "function" && !td.cleanupBuffer(e) && cd(e);
};
// @__NO_SIDE_EFFECTS__
function ud(e) {
	return (t) => {
		id(e, t.appContext.app, t.uid, t.parent ? t.parent.uid : void 0, t);
	};
}
var dd = null, fd = null;
function pd(e) {
	let t = dd;
	return dd = e, fd = e && e.type.__scopeId || null, t;
}
function md(e, t = dd, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && n1(-1);
		let i = pd(t), a = g_.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = g_.length; e > a; e--) e1();
			pd(i), r._d && n1(1);
		}
		return __VUE_PROD_DEVTOOLS__ && sd(t), o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function hd(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (no(), _l(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), ro());
	}
}
function gd(e, t) {
	if ($) {
		let n = $.provides, r = $.parent && $.parent.provides;
		r === n && (n = $.provides = Object.create(r)), n[e] = t;
	}
}
function _d(e, t, n = !1) {
	let r = t0();
	if (r || oh) {
		let i = oh ? oh._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && R(t) ? t.call(r && r.proxy) : t;
	}
}
var ef = /* @__PURE__ */ Symbol.for("v-scx"), tf = () => _d(ef);
function nf(e, t) {
	return af(e, null, t);
}
function rf(e, t, n) {
	return af(e, t, n);
}
function af(e, t, n = N) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = F({}, n), c = t && r || !t && a !== "post", l;
	if (s0) {
		if (a === "sync") {
			let e = tf();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = _n, e.resume = _n, e.pause = _n, e;
		}
	}
	let u = $;
	s.call = (e, t, n) => _l(e, u, t, n);
	let d = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, n_(e, u && u.suspense);
	} : a !== "sync" && (d = !0, s.scheduler = (e, t) => {
		t ? e() : uu(e);
	}), s.augmentJob = (e) => {
		t && (e.flags |= 4), d && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let f = ml(e, t, s);
	return s0 && (l ? l.push(f) : c && f()), f;
}
function of(e, t, n) {
	let r = this.proxy, i = z(e) ? e.includes(".") ? sf(r, e) : () => r[e] : e.bind(r, r), a;
	R(t) ? a = t : (a = t.handler, n = t);
	let o = i0(this), s = af(i, a.bind(r), n);
	return o(), s;
}
function sf(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var cf = /* @__PURE__ */ Symbol("_vte"), lf = (e) => e.__isTeleport, uf = /* @__PURE__ */ Symbol("_leaveCb");
function df(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== m_) {
			t = n;
			break;
		}
	}
	return t;
}
function ff(e) {
	if (!ip(e)) return lf(e.type) && e.children ? df(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && R(n.default)) return n.default();
	}
}
function pf(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		pf(lf(n.type) && ff(n) || n, t);
	} else if (e.shapeFlag & 128) e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	else if (e.transition = t, e.type === f_ && L(e.children)) {
		let n = ph(e.children, !1);
		n && pf(n, t);
	}
}
function mf(e) {
	if (e.component) return mf(e.component.subTree);
	if (e.type === f_) {
		let t = L(e.children) && ph(e.children, !1);
		return t ? mf(t) : void 0;
	}
	if (e.type !== m_) return e;
}
// @__NO_SIDE_EFFECTS__
function hf(e, t) {
	return R(e) ? /* @__PURE__ */ F({ name: e.name }, t, { setup: e }) : e;
}
function gf(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function _f(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var ep = /* @__PURE__ */ new WeakMap();
function tp(e, t, n, r, i = !1) {
	if (L(e)) {
		e.forEach((e, a) => tp(e, t && (L(t) ? t[a] : t), n, r, i));
		return;
	}
	if (rp(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && tp(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? p0(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === N ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ J(d), p = d === N ? er : (e) => !_f(u, e) && I(f, e), m = (e, t) => !(t && _f(u, t));
	if (l != null && l !== c) {
		if (np(t), z(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ X(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (R(c)) gl(c, s, 12, [o, u]);
	else {
		let t = z(c), r = /* @__PURE__ */ X(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) L(n) && nr(n, a);
					else if (L(n)) n.includes(a) || n.push(a);
					else if (t) u[c] = [a], p(c) && (d[c] = u[c]);
					else {
						let t = [a];
						m(c, e.k) && (c.value = t), e.k && (u[e.k] = t);
					}
				} else t ? (u[c] = o, p(c) && (d[c] = o)) : r && (m(c, e.k) && (c.value = o), e.k && (u[e.k] = o));
			};
			if (o) {
				let t = () => {
					s(), ep.delete(e);
				};
				t.id = -1, ep.set(e, t), n_(t, n);
			} else np(e), s();
		}
	}
}
function np(e) {
	let t = ep.get(e);
	t && (t.flags |= 8, ep.delete(e));
}
oi().requestIdleCallback, oi().cancelIdleCallback;
var rp = (e) => !!e.type.__asyncLoader, ip = (e) => e.type.__isKeepAlive;
function ap(e, t) {
	sp(e, "a", t);
}
function op(e, t) {
	sp(e, "da", t);
}
function sp(e, t, n = $) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (lp(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) ip(e.parent.vnode) && cp(r, t, n, e), e = e.parent;
	}
}
function cp(e, t, n, r) {
	let i = lp(t, e, r, !0);
	gp(() => {
		nr(r[t], i);
	}, n);
}
function lp(e, t, n = $, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			no();
			let i = i0(n), a = _l(t, n, e, r);
			return i(), ro(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var up = (e) => (t, n = $) => {
	s0 && e !== "sp" || lp(e, (...e) => t(...e), n);
}, dp = up("bm"), fp = up("m"), pp = up("bu"), mp = up("u"), hp = up("bum"), gp = up("um"), _p = up("sp"), em = up("rtg"), tm = up("rtc");
function nm(e, t = $) {
	lp("ec", e, t);
}
var rm = /* @__PURE__ */ Symbol.for("v-ndc"), im = (e) => e ? o0(e) ? p0(e) : im(e.parent) : null, am = /* @__PURE__ */ F(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => im(e.parent),
	$root: (e) => im(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => __VUE_OPTIONS_API__ ? mm(e) : e.type,
	$forceUpdate: (e) => e.f ||= () => {
		uu(e.update);
	},
	$nextTick: (e) => e.n ||= cu.bind(e.proxy),
	$watch: (e) => __VUE_OPTIONS_API__ ? of.bind(e) : _n
}), om = (e, t) => e !== N && !e.__isScriptSetup && I(e, t), sm = {
	get({ _: e }, t) {
		if (t === "__v_skip") return !0;
		let { ctx: n, setupState: r, data: i, props: a, accessCache: o, type: s, appContext: c } = e;
		if (t[0] !== "$") {
			let e = o[t];
			if (e !== void 0) switch (e) {
				case 1: return r[t];
				case 2: return i[t];
				case 4: return n[t];
				case 3: return a[t];
			}
			else if (om(r, t)) return o[t] = 1, r[t];
			else if (__VUE_OPTIONS_API__ && i !== N && I(i, t)) return o[t] = 2, i[t];
			else if (I(a, t)) return o[t] = 3, a[t];
			else if (n !== N && I(n, t)) return o[t] = 4, n[t];
			else (!__VUE_OPTIONS_API__ || lm) && (o[t] = 0);
		}
		let l = am[t], u, d;
		if (l) return t === "$attrs" && q(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== N && I(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, I(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return om(i, t) ? (i[t] = n, !0) : __VUE_OPTIONS_API__ && r !== N && I(r, t) ? (r[t] = n, !0) : I(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || __VUE_OPTIONS_API__ && e !== N && s[0] !== "$" && I(e, s) || om(t, s) || I(a, s) || I(r, s) || I(am, s) || I(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? I(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function cm(e) {
	return L(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var lm = !0;
function um(e) {
	let t = mm(e), n = e.proxy, r = e.ctx;
	lm = !1, t.beforeCreate && fm(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: b, render: x, renderTracked: ee, renderTriggered: te, errorCaptured: ne, serverPrefetch: re, expose: S, inheritAttrs: C, components: ie, directives: ae, filters: oe } = t;
	if (l && dm(l, r, null), o) for (let e in o) {
		let t = o[e];
		R(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		B(t) && (e.data = /* @__PURE__ */ fc(t));
	}
	if (lm = !0, a) for (let e in a) {
		let t = a[e], i = m0({
			get: R(t) ? t.bind(n, n) : R(t.get) ? t.get.bind(n, n) : _n,
			set: !R(t) && R(t.set) ? t.set.bind(n) : _n
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) pm(s[e], r, n, e);
	if (c) {
		let e = R(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			gd(t, e[t]);
		});
	}
	u && fm(u, e, "c");
	function w(e, t) {
		L(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (w(dp, d), w(fp, f), w(pp, p), w(mp, m), w(ap, h), w(op, g), w(nm, ne), w(tm, ee), w(em, te), w(hp, v), w(gp, b), w(_p, re), L(S)) {
		if (S.length) {
			let t = e.exposed ||= {};
			S.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	x && e.render === _n && (e.render = x), C != null && (e.inheritAttrs = C), ie && (e.components = ie), ae && (e.directives = ae), re && gf(e);
}
function dm(e, t, n = _n) {
	L(e) && (e = eh(e));
	for (let n in e) {
		let r = e[n], i;
		i = B(r) ? "default" in r ? _d(r.from || n, r.default, !0) : _d(r.from || n) : _d(r), /* @__PURE__ */ X(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function fm(e, t, n) {
	_l(L(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function pm(e, t, n, r) {
	let i = r.includes(".") ? sf(n, r) : () => n[r];
	if (z(e)) {
		let n = t[e];
		R(n) && rf(i, n);
	} else if (R(e)) rf(i, e.bind(n));
	else if (B(e)) {
		if (L(e)) e.forEach((e) => pm(e, t, n, r));
		else {
			let r = R(e.handler) ? e.handler.bind(n) : t[e.handler];
			R(r) && rf(i, r, e);
		}
	}
}
function mm(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => hm(c, e, o, !0)), hm(c, t, o)), B(t) && a.set(t, c), c;
}
function hm(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && hm(e, a, n, !0), i && i.forEach((t) => hm(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = gm[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var gm = {
	data: _m,
	props: nh,
	emits: nh,
	methods: th,
	computed: th,
	beforeCreate: Q,
	created: Q,
	beforeMount: Q,
	mounted: Q,
	beforeUpdate: Q,
	updated: Q,
	beforeDestroy: Q,
	beforeUnmount: Q,
	destroyed: Q,
	unmounted: Q,
	activated: Q,
	deactivated: Q,
	errorCaptured: Q,
	serverPrefetch: Q,
	components: th,
	directives: th,
	watch: function(e, t) {
		if (!e) return t;
		if (!t) return e;
		let n = F(/* @__PURE__ */ Object.create(null), e);
		for (let r in t) n[r] = Q(e[r], t[r]);
		return n;
	},
	provide: _m,
	inject: function(e, t) {
		return th(eh(e), eh(t));
	}
};
function _m(e, t) {
	return t ? e ? function() {
		return F(R(e) ? e.call(this, this) : e, R(t) ? t.call(this, this) : t);
	} : t : e;
}
function eh(e) {
	if (L(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function Q(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function th(e, t) {
	return e ? F(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function nh(e, t) {
	return e ? L(e) && L(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : F(/* @__PURE__ */ Object.create(null), cm(e), cm(t ?? {})) : t;
}
function rh() {
	return {
		app: null,
		config: {
			isNativeTag: er,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var ih = 0;
function ah(e, t) {
	return function(n, r = null) {
		R(n) || (n = F({}, n)), r != null && !B(r) && (r = null);
		let i = rh(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: ih++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: g0,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && R(e.install) ? (a.add(e), e.install(c, ...t)) : R(e) && (a.add(e), e(c, ...t))), c;
			},
			mixin(e) {
				return __VUE_OPTIONS_API__ && (i.mixins.includes(e) || i.mixins.push(e)), c;
			},
			component(e, t) {
				return t ? (i.components[e] = t, c) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, c) : i.directives[e];
			},
			mount(a, o, l) {
				if (!s) {
					let u = c._ceVNode || c1(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, __VUE_PROD_DEVTOOLS__ && (c._instance = u.component, function(e, t) {
						id("app:init", e, t, {
							Fragment: f_,
							Text: p_,
							Comment: m_,
							Static: h_
						});
					}(c, g0)), p0(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (_l(o, c._instance, 16), e(null, c._container), __VUE_PROD_DEVTOOLS__ && (c._instance = null, function(e) {
					id("app:unmount", e);
				}(c)), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = oh;
				oh = c;
				try {
					return e();
				} finally {
					oh = t;
				}
			}
		};
		return c;
	};
}
var oh = null, sh = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${gr(t)}Modifiers`] || e[`${H(t)}Modifiers`];
function ch(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || N, i = n, a = t.startsWith("update:"), o = a && sh(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => z(e) ? e.trim() : e)), o.number && (i = i.map(ii))), __VUE_PROD_DEVTOOLS__ && function(e, t, n) {
		id("component:emit", e.appContext.app, e, t, n);
	}(e, t, i);
	let s, c = r[s = U(t)] || r[s = U(gr(t))];
	!c && a && (c = r[s = U(H(t))]), c && _l(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, _l(l, e, 6, i);
	}
}
var lh = /* @__PURE__ */ new WeakMap();
function uh(e, t, n = !1) {
	let r = __VUE_OPTIONS_API__ && n ? lh : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (__VUE_OPTIONS_API__ && !R(e)) {
		let r = (e) => {
			let n = uh(e, t, !0);
			n && (s = !0, F(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (B(e) && r.set(e, null), null) : (L(a) ? a.forEach((e) => o[e] = null) : F(o, a), B(e) && r.set(e, o), o);
}
function dh(e, t) {
	return !e || !P(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), I(e, t[0].toLowerCase() + t.slice(1)) || I(e, H(t)) || I(e, t));
}
function fh(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = pd(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = d1(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = d1(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : mh(s);
		}
	} catch (t) {
		g_.length = 0, eu(t, e, 1), _ = c1(m_);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(tr) && (v = hh(v, a)), y = l1(y, v, !1, !0));
	}
	return n.dirs && (y = l1(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && pf(lf(y.type) && ff(y) || y, n.transition), _ = y, pd(g), _;
}
function ph(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (r1(r)) {
			if (r.type !== m_ || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var mh = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || P(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, hh = (e, t) => {
	let n = {};
	for (let r in e) tr(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function gh(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? _h(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (eg(o, r, n) && !dh(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || _h(r, o, l) : !!o;
	return !1;
}
function _h(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!I(e, a) || eg(t, e, a) && !dh(n, a)) return !0;
	}
	return !1;
}
function eg(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && B(r) && B(i) ? !na(r, i) : r !== i;
}
function tg({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var ng = {}, rg = () => Object.create(ng), ig = (e) => Object.getPrototypeOf(e) === ng;
function ag(e, t, n, r = !1) {
	let i = {}, a = rg();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), sg(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ function(e) {
		return mc(e, !1, hs, ac, cc);
	}(i) : e.type.props ? i : a, e.attrs = a;
}
function og(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ J(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (dh(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (I(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = gr(o);
						i[t] = cg(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		sg(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (I(t, a) || (r = H(a)) !== a && I(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = cg(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && I(t, e) || (delete a[e], l = !0);
	}
	l && po(e.attrs, "set", "");
}
function sg(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (pr(c)) continue;
		let l = t[c], u;
		i && I(i, u = gr(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : dh(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ J(n), r = s || N;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = cg(i, t, s, r[s], e, !I(r, s));
		}
	}
	return o;
}
function cg(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = I(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && R(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = i0(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === H(n)) && (r = !0));
	}
	return r;
}
var lg = /* @__PURE__ */ new WeakMap();
function ug(e, t, n = !1) {
	let r = __VUE_OPTIONS_API__ && n ? lg : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (__VUE_OPTIONS_API__ && !R(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = ug(e, t, !0);
			F(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return B(e) && r.set(e, gn), gn;
	if (L(a)) for (let e = 0; e < a.length; e++) {
		let t = gr(a[e]);
		dg(t) && (o[t] = N);
	}
	else if (a) for (let e in a) {
		let t = gr(e);
		if (dg(t)) {
			let n = a[e], r = o[t] = L(n) || R(n) ? { type: n } : F({}, n), i = r.type, c = !1, l = !0;
			if (L(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = R(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = R(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || I(r, "default")) && s.push(t);
		}
	}
	let l = [o, s];
	return B(e) && r.set(e, l), l;
}
function dg(e) {
	return e[0] !== "$" && !pr(e);
}
var fg = (e) => e === "_" || e === "_ctx" || e === "$stable", pg = (e) => L(e) ? e.map(d1) : [d1(e)], mg = (e, t, n) => {
	if (t._n) return t;
	let r = md((...e) => pg(t(...e)), n);
	return r._c = !1, r;
}, hg = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (fg(n)) continue;
		let i = e[n];
		if (R(i)) t[n] = mg(n, i, r);
		else if (i != null) {
			let e = pg(i);
			t[n] = () => e;
		}
	}
}, gg = (e, t) => {
	let n = pg(t);
	e.slots.default = () => n;
}, _g = (e, t, n) => {
	for (let r in t) (n || !fg(r)) && (e[r] = t[r]);
}, e_ = (e, t, n) => {
	let r = e.slots = rg();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (_g(r, t, n), n && ri(r, "_", e, !0)) : hg(t, r);
	} else t && gg(e, t);
}, t_ = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = N;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : _g(i, t, n) : (a = !t.$stable, hg(t, i)), o = t;
	} else t && (gg(e, t), o = { default: 1 });
	if (a) for (let e in i) !fg(e) && o[e] == null && delete i[e];
}, n_ = function(e, t) {
	t && t.pendingBranch ? L(e) ? t.effects.push(...e) : t.effects.push(e) : fu(e);
};
function r_(e, t) {
	typeof __VUE_OPTIONS_API__ != "boolean" && (oi().__VUE_OPTIONS_API__ = !0), typeof __VUE_PROD_DEVTOOLS__ != "boolean" && (oi().__VUE_PROD_DEVTOOLS__ = !1), typeof __VUE_PROD_HYDRATION_MISMATCH_DETAILS__ != "boolean" && (oi().__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ = !1);
	let n = oi();
	n.__VUE__ = !0, __VUE_PROD_DEVTOOLS__ && ad(n.__VUE_DEVTOOLS_GLOBAL_HOOK__, n);
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = _n, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !i1(e, t) && (r = k(e), E(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === gn && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case p_:
				g(e, t, n, r);
				break;
			case m_:
				_(e, t, n, r);
				break;
			case h_:
				e ?? v(t, n, r, o);
				break;
			case f_:
				ie(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? x(e, t, n, r, i, a, o, s, c) : d & 6 ? ae(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, A);
		}
		u != null && i ? tp(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && tp(e.ref, null, a, e, !0);
	}, g = (e, t, n, i) => {
		if (e == null) r(t.el = s(t.children), n, i);
		else {
			let n = t.el = e.el;
			t.children !== e.children && l(n, t.children);
		}
	}, _ = (e, t, n, i) => {
		e == null ? r(t.el = c(t.children || ""), n, i) : t.el = e.el;
	}, v = (e, t, n, r) => {
		[e.el, e.anchor] = m(e.children, t, n, r, e.el, e.anchor);
	}, y = ({ el: e, anchor: t }, n, i) => {
		let a;
		for (; e && e !== t;) a = f(e), r(e, n, i), e = a;
		r(t, n, i);
	}, b = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, x = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) ee(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), re(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ee = (e, t, n, i, s, c, l, d) => {
		let f, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && ne(e.children, f, null, i, s, i_(e, c), l, d), _ && hd(e, null, i, "created"), te(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !pr(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && h1(p, i, e);
		}
		__VUE_PROD_DEVTOOLS__ && (ri(f, "__vnode", e, !0), ri(f, "__vueParentComponent", i, !0)), _ && hd(e, null, i, "beforeMount");
		let v = function(e, t) {
			return (!e || e && !e.pendingBranch) && t && !t.persisted;
		}(s, g);
		v && g.beforeEnter(f), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && n_(() => {
			try {
				p && h1(p, i, e), v && g.enter(f), _ && hd(e, null, i, "mounted");
			} finally {}
		}, s);
	}, te = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || d_(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				te(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ne = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? f1(e[l]) : d1(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, re = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el;
		__VUE_PROD_DEVTOOLS__ && (c.__vnode = t);
		let { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || N, m = t.props || N, h;
		if (n && a_(n, !1), (h = m.onVnodeBeforeUpdate) && h1(h, n, t, e), f && hd(t, e, n, "beforeUpdate"), n && a_(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? S(e.dynamicChildren, d, c, n, r, i_(t, i), o) : s || le(e, t, c, null, n, r, i_(t, i), o, !1), l > 0) {
			if (l & 16) C(c, p, m, n, i);
			else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], o = p[r], s = m[r];
					(s !== o || r === "value") && a(c, r, o, s, i, n);
				}
			}
			l & 1 && e.children !== t.children && u(c, t.children);
		} else !s && d == null && C(c, p, m, n, i);
		((h = m.onVnodeUpdated) || f) && n_(() => {
			h && h1(h, n, t, e), f && hd(t, e, n, "updated");
		}, r);
	}, S = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || u_(c), f = u && (c.type === f_ || !i1(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, C = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== N) for (let o in t) !pr(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (pr(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, ie = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), ne(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (S(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && o_(e, t, !0)) : le(e, t, n, f, a, o, c, l, u);
	}, ae = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : oe(t, n, r, i, a, o, c) : w(e, t, c);
	}, oe = (e, t, n, r, i, a, o) => {
		let s = e.component = e0(e, r, i);
		if (ip(e) && (s.ctx.renderer = A), c0(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, se, o, a), !e.el) {
				let r = s.subTree = c1(m_);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else se(s, e, t, n, i, a, o);
	}, w = (e, t, n) => {
		let r = t.component = e.component;
		if (gh(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, ce(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, se = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = c_(e);
					if (n) {
						t && (t.el = c.el, ce(e, t, o)), n.asyncDep.then(() => {
							n_(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, f;
				a_(e, !1), t ? (t.el = c.el, ce(e, t, o)) : t = c, n && ni(n), (f = t.props && t.props.onVnodeBeforeUpdate) && h1(f, s, t, c), a_(e, !0);
				let p = fh(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el), k(m), e, i, a), t.el = p.el, u === null && tg(e, p.el), r && n_(r, i), (f = t.props && t.props.onVnodeUpdated) && n_(() => h1(f, s, t, c), i), __VUE_PROD_DEVTOOLS__ && sd(e);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = rp(t);
				if (a_(e, !1), l && ni(l), !m && (o = c && c.onVnodeBeforeMount) && h1(o, d, t), a_(e, !0), s && j) {
					let t = () => {
						e.subTree = fh(e), j(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = fh(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && n_(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					n_(() => h1(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && rp(d.vnode) && d.vnode.shapeFlag & 256) && e.a && n_(e.a, i), e.isMounted = !0, __VUE_PROD_DEVTOOLS__ && od(e), t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new aa(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => uu(u), a_(e, !0), l();
	}, ce = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, og(e, t.props, r, n), t_(e, t.children, n), no(), pu(e), ro();
	}, le = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				de(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				ue(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && pe(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? de(l, f, n, r, i, a, o, s, c) : pe(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && ne(f, n, r, i, a, o, s, c));
	}, ue = (e, t, n, r, i, a, o, s, c) => {
		e ||= gn, t ||= gn;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? f1(t[f]) : d1(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? pe(e, i, a, !0, !1, d) : ne(t, n, r, i, a, o, s, c, d);
	}, de = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? f1(t[l]) : d1(t[l]);
			if (i1(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? f1(t[f]) : d1(t[f]);
			if (i1(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? f1(t[l]) : d1(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) E(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? f1(t[l]) : d1(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, b = !1, x = 0, ee = Array(y);
			for (l = 0; l < y; l++) ee[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l], u;
				if (v >= y) E(r, i, a, !0);
				else {
					if (r.key != null) u = g.get(r.key);
					else for (_ = m; _ <= f; _++) if (ee[_ - m] === 0 && i1(r, t[_])) {
						u = _;
						break;
					}
					u === void 0 ? E(r, i, a, !0) : (ee[u - m] = l + 1, u >= x ? x = u : b = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
				}
			}
			let te = b ? s_(ee) : gn;
			for (_ = te.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || u_(f) : r;
				ee[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : b && (_ < 0 || l !== te[_] ? T(d, n, p, 2) : _--);
			}
		}
	}, T = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) T(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, A);
		else if (c === f_) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) T(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === h_) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[uf] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), n_(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[uf];
					s._isLeaving && s[uf](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, E = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (no(), tp(s, null, n, e, !0), ro()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !rp(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && h1(_, t, e), u & 6) O(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && hd(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, A, r) : l && !l.hasOnce && (a !== f_ || d > 0 && d & 64) ? pe(l, t, n, !1, !0) : (a === f_ && d & 384 || !i && u & 16) && pe(c, t, n), r && D(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && n_(() => {
			_ && h1(_, t, e), h && hd(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, D = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === f_;
		if (o && !a) {
			fe(n, r);
			return;
		}
		if (t === h_) {
			b(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? mf(e) : e, c = () => {
			o ? d(n) && fe(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, fe = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, O = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		l_(c), l_(l), r && ni(r), i.stop(), a ? (a.flags |= 8, E(o, e, t, n)) : e.vnode.el && o && (o.transition = e.vnode.transition, E(o, e, t, n)), s && n_(s, t), n_(() => {
			e.isUnmounted = !0;
		}, t), __VUE_PROD_DEVTOOLS__ && ld(e);
	}, pe = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) E(e[o], t, n, r, i);
	}, k = (e) => {
		if (e.shapeFlag & 6) return k(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[cf];
		return n ? f(n) : t;
	}, me = (e, t, n) => {
		gu(() => {
			e == null ? t._vnode && E(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : _1);
	}, A = {
		p: h,
		um: E,
		m: T,
		r: D,
		mt: oe,
		mc: ne,
		pc: le,
		pbc: S,
		n: k,
		o: e
	}, he, j;
	return t && ([he, j] = t(A)), {
		render: me,
		hydrate: he,
		createApp: ah(me, he)
	};
}
function i_({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function a_({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function o_(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (L(r) && L(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = f1(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && o_(t, a)), a.type === p_ && (a.patchFlag === -1 && (a = i[e] = f1(a)), a.el = t.el), a.type === m_ && !a.el && (a.el = t.el);
	}
}
function s_(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function c_(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : c_(t);
}
function l_(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function u_(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? u_(t.subTree) : null;
}
var d_ = (e) => e.__isSuspense, f_ = /* @__PURE__ */ Symbol.for("v-fgt"), p_ = /* @__PURE__ */ Symbol.for("v-txt"), m_ = /* @__PURE__ */ Symbol.for("v-cmt"), h_ = /* @__PURE__ */ Symbol.for("v-stc"), g_ = [], __ = null;
function e1() {
	g_.pop(), __ = g_[g_.length - 1] || null;
}
var t1 = 1;
function n1(e, t = !1) {
	t1 += e, e < 0 && __ && t && (__.hasOnce = !0);
}
function r1(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function i1(e, t) {
	return e.type === t.type && e.key === t.key;
}
var a1 = ({ key: e }) => e ?? null, o1 = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : z(e) || /* @__PURE__ */ X(e) || R(e) ? {
	i: dd,
	r: e,
	k: t,
	f: !!n
} : e);
function s1(e, t = null, n = null, r = 0, i = null, a = e === f_ ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && a1(t),
		ref: t && o1(t),
		scopeId: fd,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: dd
	};
	return s ? (p1(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= z(n) ? 8 : 16), t1 > 0 && !o && __ && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && __.push(c), c;
}
var c1 = function(e, t = null, n = null, r = 0, i = null, a = !1) {
	var o;
	if (e && e !== rm || (e = m_), r1(e)) {
		let r = l1(e, t, !0);
		return n && p1(r, n), t1 > 0 && !a && __ && (r.shapeFlag & 6 ? __[__.indexOf(e)] = r : __.push(r)), r.patchFlag = -2, r;
	}
	if (o = e, R(o) && "__vccOpts" in o && (e = e.__vccOpts), t) {
		t = function(e) {
			return e ? /* @__PURE__ */ el(e) || ig(e) ? F({}, e) : e : null;
		}(t);
		let { class: e, style: n } = t;
		e && !z(e) && (t.class = fi(e)), B(n) && (/* @__PURE__ */ el(n) && !L(n) && (n = F({}, n)), t.style = si(n));
	}
	let s = z(e) ? 1 : d_(e) ? 128 : lf(e) ? 64 : B(e) ? 4 : R(e) ? 2 : 0;
	return s1(e, t, n, r, i, s, a, !0);
};
function l1(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? m1(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && a1(l),
		ref: t && t.ref ? n && a ? L(a) ? a.concat(o1(t)) : [a, o1(t)] : o1(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== f_ ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && l1(e.ssContent),
		ssFallback: e.ssFallback && l1(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && pf(u, c.clone(u)), u;
}
function u1(e = " ", t = 0) {
	return c1(p_, null, e, t);
}
function d1(e) {
	return e == null || typeof e == "boolean" ? c1(m_) : L(e) ? c1(f_, null, e.slice()) : r1(e) ? f1(e) : c1(p_, null, String(e));
}
function f1(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : l1(e);
}
function p1(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (L(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), p1(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !ig(t) ? t._ctx = dd : r === 3 && dd && (dd.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (R(t)) {
		if (r & 65) {
			p1(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: dd
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [u1(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function m1(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = fi([t.class, r.class]));
		else if (e === "style") t.style = si([t.style, r.style]);
		else if (P(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(L(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !tr(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function h1(e, t, n, r = null) {
	_l(e, t, 7, [n, r]);
}
var g1 = rh(), _1 = 0;
function e0(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || g1, a = {
		uid: _1++,
		vnode: e,
		type: r,
		parent: t,
		appContext: i,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new ra(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: t ? t.provides : Object.create(i.provides),
		ids: t ? t.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: ug(r, i),
		emitsOptions: uh(r, i),
		emit: null,
		emitted: null,
		propsDefaults: N,
		inheritAttrs: r.inheritAttrs,
		ctx: N,
		data: N,
		props: N,
		attrs: N,
		slots: N,
		refs: N,
		setupState: N,
		setupContext: null,
		suspense: n,
		suspenseId: n ? n.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = ch.bind(null, a), e.ce && e.ce(a), a;
}
var $ = null, t0 = () => $ || dd, n0, r0;
{
	let e = oi(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	n0 = t("__VUE_INSTANCE_SETTERS__", (e) => $ = e), r0 = t("__VUE_SSR_SETTERS__", (e) => s0 = e);
}
var i0 = (e) => {
	let t = $;
	return n0(e), e.scope.on(), () => {
		e.scope.off(), n0(t);
	};
}, a0 = () => {
	$ && $.scope.off(), n0(null);
};
function o0(e) {
	return e.vnode.shapeFlag & 4;
}
var s0 = !1;
function c0(e, t = !1, n = !1) {
	t && r0(t);
	let { props: r, children: i } = e.vnode, a = o0(e);
	ag(e, r, a, t), e_(e, i, n || t);
	let o = a ? l0(e, t) : void 0;
	return t && r0(!1), o;
}
function l0(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, sm);
	let { setup: r } = n;
	if (r) {
		no();
		let n = e.setupContext = r.length > 1 ? function(e) {
			return {
				attrs: new Proxy(e.attrs, f0),
				slots: e.slots,
				emit: e.emit,
				expose: (t) => {
					e.exposed = t || {};
				}
			};
		}(e) : null, i = i0(e), a = gl(r, e, 0, [e.props, n]), o = cr(a);
		if (ro(), i(), (o || e.sp) && !rp(e) && gf(e), o) {
			if (a.then(a0, a0), t) return a.then((n) => {
				r0(!0);
				try {
					u0(e, n, t);
				} finally {
					r0(!1);
				}
			}).catch((t) => {
				eu(t, e, 0);
			});
			e.asyncDep = a;
		} else u0(e, a, t);
	} else d0(e, t);
}
function u0(e, t, n) {
	R(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : B(t) && (__VUE_PROD_DEVTOOLS__ && (e.devtoolsRawSetupState = t), e.setupState = sl(t)), d0(e, n);
}
function d0(e, t, n) {
	let r = e.type;
	if (e.render ||= r.render || _n, __VUE_OPTIONS_API__) {
		let t = i0(e);
		no();
		try {
			um(e);
		} finally {
			ro(), t();
		}
	}
}
var f0 = { get(e, t) {
	return q(e, "get", ""), e[t];
} };
function p0(e) {
	var t;
	return e.exposed ? e.exposeProxy ||= new Proxy(sl((t = e.exposed, !I(t, "__v_skip") && Object.isExtensible(t) && ri(t, "__v_skip", !0), t)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in am) return am[n](e);
		},
		has(e, t) {
			return t in e || t in am;
		}
	}) : e.proxy;
}
var m0 = (e, t) => /* @__PURE__ */ ll(e, t, s0);
function h0(e, t, n) {
	try {
		n1(-1);
		let r = arguments.length;
		return r === 2 ? B(t) && !L(t) ? r1(t) ? c1(e, null, [t]) : c1(e, t) : c1(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && r1(n) && (n = [n]), c1(e, t, n));
	} finally {
		n1(1);
	}
}
var g0 = "3.5.44", _0 = void 0, ev = typeof window < "u" && window.trustedTypes;
if (ev) try {
	_0 = /* @__PURE__ */ ev.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var tv = _0 ? (e) => _0.createHTML(e) : (e) => e, nv = "http://www.w3.org/2000/svg", rv = "http://www.w3.org/1998/Math/MathML", iv = typeof document < "u" ? document : null, av = iv && /* @__PURE__ */ iv.createElement("template"), ov = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? iv.createElementNS(nv, e) : t === "mathml" ? iv.createElementNS(rv, e) : n ? iv.createElement(e, { is: n }) : iv.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => iv.createTextNode(e),
	createComment: (e) => iv.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => iv.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			av.innerHTML = tv(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = av.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, sv = /* @__PURE__ */ Symbol("_vtc"), cv = /* @__PURE__ */ Symbol("_vod"), lv = /* @__PURE__ */ Symbol("_vsh"), uv = /* @__PURE__ */ Symbol(""), dv = /(?:^|;)\s*display\s*:/;
function fv(e, t, n) {
	let r = e.style, i = z(n), a = !1;
	if (n && !i) {
		if (t) {
			if (z(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? mv(r, t, "");
			}
			else for (let e in t) n[e] ?? mv(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? mv(r, i, "") : ey(e, i, !z(t) && t ? t[i] : void 0, o) || mv(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[uv];
			e && (n += ";" + e), r.cssText = n, a = dv.test(n);
		}
	} else t && e.removeAttribute("style");
	cv in e && (i && t === n || (e[cv] = a ? r.display : ""), e[lv] && (r.display = "none"));
}
var pv = /\s*!important$/;
function mv(e, t, n) {
	if (L(n)) n.forEach((n) => mv(e, t, n));
	else if (n ??= "", t.startsWith("--")) pv.test(n) ? e.setProperty(t, n.replace(pv, ""), "important") : e.setProperty(t, n);
	else {
		let r = _v(e, t);
		pv.test(n) ? e.setProperty(H(r), n.replace(pv, ""), "important") : e[r] = n;
	}
}
var hv = [
	"Webkit",
	"Moz",
	"ms"
], gv = {};
function _v(e, t) {
	let n = gv[t];
	if (n) return n;
	let r = gr(t);
	if (r !== "filter" && r in e) return gv[t] = r;
	r = ei(r);
	for (let n = 0; n < hv.length; n++) {
		let i = hv[n] + r;
		if (i in e) return gv[t] = i;
	}
	return t;
}
function ey(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && z(r) && n === r;
}
var ty = "http://www.w3.org/1999/xlink";
function ny(e, t, n, r, i, a = mi(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ty, t.slice(6, t.length)) : e.setAttributeNS(ty, t, n) : n == null || a && !hi(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : sr(n) ? String(n) : n);
}
function ry(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? tv(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = hi(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
var iy = /* @__PURE__ */ Symbol("_vei");
function ay(e, t, n, r, i = null) {
	let a = e[iy] || (e[iy] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = cy(t);
		r ? function(e, t, n, r) {
			e.addEventListener(t, n, r);
		}(e, n, a[t] = fy(r, i), s) : o && (function(e, t, n, r) {
			e.removeEventListener(t, n, r);
		}(e, n, o, s), a[t] = void 0);
	}
}
var oy = /(Once|Passive|Capture)$/, sy = /^on:?(?:Once|Passive|Capture)$/;
function cy(e) {
	let t, n;
	for (; (n = e.match(oy)) && !sy.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : H(e.slice(2)), t];
}
var ly = 0, uy = /* @__PURE__ */ Promise.resolve(), dy = () => ly ||= (uy.then(() => ly = 0), Date.now());
function fy(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (L(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && _l(e, t, 5, a);
			}
		} else _l(r, t, 5, [e]);
	};
	return n.value = e, n.attached = dy(), n;
}
var py = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123;
function my(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && py(t) && R(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return py(t) && z(n) ? !1 : t in e;
}
function hy(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = gr(t);
	return Array.isArray(n) ? n.some((e) => gr(e) === r) : Object.keys(n).some((e) => gr(e) === r);
}
var gy = /* @__PURE__ */ F({ patchProp: (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? function(e, t, n) {
		let r = e[sv];
		r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
	}(e, r, o) : t === "style" ? fv(e, n, r) : P(t) ? tr(t) || ay(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : my(e, t, r, o)) ? (ry(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || ny(e, t, r, o, a, t !== "value")) : e._isVueCE && (hy(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !z(r))) ? ry(e, gr(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), ny(e, t, r, o));
} }, ov), _y, e2 = ((...e) => {
	let t = (_y ||= function(e) {
		return r_(e);
	}(gy)).createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = z(e) ? document.querySelector(e) : e;
		if (!r) return;
		let i = t._component;
		R(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, t2(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function t2(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function n2(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = n2(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function r2() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = n2(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/@floating-ui+utils@0.2.12/node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var i2 = Math.min, a2 = Math.max, o2 = Math.round, s2 = Math.floor, c2 = (e) => ({
	x: e,
	y: e
}), l2 = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function u2(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function d2(e) {
	return e.split("-")[0];
}
function f2(e) {
	return e.split("-")[1];
}
function p2(e) {
	return e === "x" ? "y" : "x";
}
function m2(e) {
	return e === "y" ? "height" : "width";
}
function h2(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function g2(e) {
	return p2(h2(e));
}
function _2(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var e4 = ["left", "right"], t4 = ["right", "left"], n4 = ["top", "bottom"], r4 = ["bottom", "top"];
function i4(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? t4 : e4 : t ? e4 : t4;
		case "left":
		case "right": return t ? n4 : r4;
		default: return [];
	}
}
function a4(e) {
	let t = d2(e);
	return l2[t] + e.slice(t.length);
}
function o4(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
// node_modules/.pnpm/@floating-ui+core@1.8.0/node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function s4(e, t, n) {
	let { reference: r, floating: i } = e, a = h2(t), o = g2(t), s = m2(o), c = d2(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	let m = f2(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function c4(e, t) {
	var n, r;
	t === void 0 && (t = {});
	let { x: i, y: a, platform: o, rects: s, elements: c, strategy: l } = e, { boundary: u = "clippingAncestors", rootBoundary: d = "viewport", elementContext: f = "floating", altBoundary: p = !1, padding: m = 0 } = u2(t, e), h = typeof (r = m) == "number" ? {
		top: r,
		right: r,
		bottom: r,
		left: r
	} : (n = r, {
		top: n.top ?? 0,
		right: n.right ?? 0,
		bottom: n.bottom ?? 0,
		left: n.left ?? 0
	}), g = c[p ? f === "floating" ? "reference" : "floating" : f], _ = o4(await o.getClippingRect({
		element: await (o.isElement == null ? void 0 : o.isElement(g)) ?? !0 ? g : g.contextElement || await (o.getDocumentElement == null ? void 0 : o.getDocumentElement(c.floating)),
		boundary: u,
		rootBoundary: d,
		strategy: l
	})), v = f === "floating" ? {
		x: i,
		y: a,
		width: s.floating.width,
		height: s.floating.height
	} : s.reference, y = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(c.floating)), b = await (o.isElement == null ? void 0 : o.isElement(y)) && await (o.getScale == null ? void 0 : o.getScale(y)) || {
		x: 1,
		y: 1
	}, x = o4(o.convertOffsetParentRelativeRectToViewportRelativeRect ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: c,
		rect: v,
		offsetParent: y,
		strategy: l
	}) : v);
	return {
		top: (_.top - x.top + h.top) / b.y,
		bottom: (x.bottom - _.bottom + h.bottom) / b.y,
		left: (_.left - x.left + h.left) / b.x,
		right: (x.right - _.right + h.right) / b.x
	};
}
var l4 = 50, u4 = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: c4
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = s4(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < l4 && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = s4(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, d4 = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n, r, i;
			let { placement: a, middlewareData: o, rects: s, initialPlacement: c, platform: l, elements: u } = t, { mainAxis: d = !0, crossAxis: f = !0, fallbackPlacements: p, fallbackStrategy: m = "bestFit", fallbackAxisSideDirection: h = "none", flipAlignment: g = !0, ..._ } = u2(e, t);
			if ((i = o.arrow) != null && i.alignmentOffset) return {};
			let v = d2(a), y = h2(c), b = d2(c) === c, x = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)), ee = p || (b || !g ? [a4(c)] : (n = c, r = a4(n), [
				_2(n),
				r,
				_2(r)
			])), te = h !== "none";
			!p && te && ee.push(...function(e, t, n, r) {
				let i = f2(e), a = i4(d2(e), n === "start", r);
				return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(_2)))), a;
			}(c, g, h, x));
			let ne = [c, ...ee], re = await l.detectOverflow(t, _), S = [], C = o.flip?.overflows || [];
			if (d && S.push(re[v]), f) {
				let e = function(e, t, n) {
					n === void 0 && (n = !1);
					let r = f2(e), i = g2(e), a = m2(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
					return t.reference[a] > t.floating[a] && (o = a4(o)), [o, a4(o)];
				}(a, s, x);
				S.push(re[e[0]], re[e[1]]);
			}
			if (C = [...C, {
				placement: a,
				overflows: S
			}], !S.every((e) => e <= 0)) {
				let e = (o.flip?.index || 0) + 1, t = ne[e];
				if (t && (f !== "alignment" || y === h2(t) || C.every((e) => h2(e.placement) !== y || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: C
					},
					reset: { placement: t }
				};
				let n = C.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (m) {
					case "bestFit": {
						let e = C.filter((e) => {
							if (te) {
								let t = h2(e.placement);
								return t === y || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement": n = c;
				}
				if (a !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, f4 = /*#__PURE__*/ new Set(["left", "top"]);
async function p4(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = d2(n), s = f2(n), c = h2(n) === "y", l = f4.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = u2(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var m4 = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await p4(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, h4 = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = u2(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = h2(i), p = p2(f), m = u[p], h = u[f], g = (e, t) => function(e, t, n) {
				return a2(e, i2(t, n));
			}(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
			o && (m = g(p, m)), s && (h = g(f, h));
			let _ = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				..._,
				data: {
					x: _.x - n,
					y: _.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
};
// node_modules/.pnpm/@floating-ui+utils@0.2.12/node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function g4() {
	return typeof window < "u";
}
function _4(e) {
	return n3(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function e3(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function t3(e) {
	return ((n3(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function n3(e) {
	return g4() ? e instanceof Node || e instanceof e3(e).Node : !1;
}
function r3(e) {
	return g4() ? e instanceof Element || e instanceof e3(e).Element : !1;
}
function i3(e) {
	return g4() ? e instanceof HTMLElement || e instanceof e3(e).HTMLElement : !1;
}
function a3(e) {
	return !g4() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof e3(e).ShadowRoot;
}
function o3(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = _3(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function s3(e) {
	return /^(table|td|th)$/.test(_4(e));
}
function c3(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var l3 = /transform|translate|scale|rotate|perspective|filter/, u3 = /paint|layout|strict|content/, d3 = (e) => !!e && e !== "none", f3;
function p3(e) {
	let t = r3(e) ? _3(e) : e;
	return d3(t.transform) || d3(t.translate) || d3(t.scale) || d3(t.rotate) || d3(t.perspective) || !h3() && (d3(t.backdropFilter) || d3(t.filter)) || l3.test(t.willChange || "") || u3.test(t.contain || "");
}
function m3(e) {
	let t = t6(e);
	for (; i3(t) && !g3(t);) {
		if (p3(t)) return t;
		if (c3(t)) return null;
		t = t6(t);
	}
	return null;
}
function h3() {
	return f3 ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
}
function g3(e) {
	return /^(html|body|#document)$/.test(_4(e));
}
function _3(e) {
	return e3(e).getComputedStyle(e);
}
function e6(e) {
	return r3(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function t6(e) {
	if (_4(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || a3(e) && e.host || t3(e);
	return a3(t) ? t.host : t;
}
function n6(e) {
	let t = t6(e);
	return g3(t) ? (e.ownerDocument || e).body : i3(t) && o3(t) ? t : n6(t);
}
function r6(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = n6(e), i = r === e.ownerDocument?.body, a = e3(r);
	if (i) {
		let e = i6(a);
		return t.concat(a, a.visualViewport || [], o3(r) ? r : [], e && n ? r6(e) : []);
	}
	return t.concat(r, r6(r, [], n));
}
function i6(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// node_modules/.pnpm/@floating-ui+dom@1.8.0/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function a6(e) {
	let t = _3(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = i3(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = o2(n) !== a || o2(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function o6(e) {
	return r3(e) ? e : e.contextElement;
}
function s6(e) {
	let t = o6(e);
	if (!i3(t)) return c2(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = a6(t), o = (a ? o2(n.width) : n.width) / r, s = (a ? o2(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var c6 = /*#__PURE__*/ c2(0);
function l6(e) {
	let t = e3(e);
	return !h3() || !t.visualViewport ? c6 : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function u6(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = o6(e), o = c2(1);
	t && (r ? r3(r) && (o = s6(r)) : o = s6(e));
	let s = function(e, t, n) {
		return t === void 0 && (t = !1), !!n && t && n === e3(e);
	}(a, n, r) ? l6(a) : c2(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = e3(a), t = r3(r) ? e3(r) : r, n = e, i = i6(n);
		for (; i && t !== n;) {
			let e = s6(i), t = i.getBoundingClientRect(), r = _3(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = e3(i), i = i6(n);
		}
	}
	return o4({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function d6(e, t) {
	let n = e6(e).scrollLeft;
	return t ? t.left + n : u6(t3(e)).left + n;
}
function f6(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - d6(e, n),
		y: n.top + t.scrollTop
	};
}
function p6(e) {
	let t = e6(e), n = e.ownerDocument.body, r = a2(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = a2(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + d6(e), o = -t.scrollTop;
	return _3(n).direction === "rtl" && (a += a2(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var m6 = 25;
function h6(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = e3(e), a = t3(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !h3() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (d6(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= m6 && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function g6(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = h6(e, n, t);
	else if (t === "document") r = p6(t3(e));
	else if (r3(t)) r = function(e, t) {
		let n = u6(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = s6(e);
		return {
			width: e.clientWidth * a.x,
			height: e.clientHeight * a.y,
			x: i * a.x,
			y: r * a.y
		};
	}(t, n);
	else {
		let n = l6(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return o4(r);
}
function _6(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = r6(e, [], !1).filter((e) => r3(e) && _4(e) !== "body"), i = null, a = _3(e).position === "fixed", o = a ? t6(e) : e;
	for (; r3(o) && !g3(o);) {
		let e = _3(o), t = p3(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = t6(o);
	}
	return t.set(e, r), r;
}
function eb(e, t, n) {
	let r = i3(t), i = t3(t), a = n === "fixed", o = u6(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = c2(0);
	if ((r || !a) && ((_4(t) !== "body" || o3(i)) && (s = e6(t)), r)) {
		let e = u6(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = d6(i));
	let l = i && !r && !a ? f6(i, s) : c2(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function tb(e) {
	return _3(e).position === "static";
}
function nb(e, t) {
	if (!i3(e) || _3(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return t3(e) === n && (n = n.ownerDocument.body), n;
}
function rb(e, t) {
	let n = e3(e);
	if (c3(e)) return n;
	if (!i3(e)) {
		let t = t6(e);
		for (; t && !g3(t);) {
			if (r3(t) && !tb(t)) return t;
			t = t6(t);
		}
		return n;
	}
	let r = nb(e, t);
	for (; r && s3(r) && tb(r);) r = nb(r, t);
	return r && g3(r) && tb(r) && !p3(r) ? n : r || m3(e) || n;
}
var ib = {
	convertOffsetParentRelativeRectToViewportRelativeRect: function(e) {
		let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = t3(r), s = t ? c3(t.floating) : !1;
		if (r === o || s && a) return n;
		let c = {
			scrollLeft: 0,
			scrollTop: 0
		}, l = c2(1), u = c2(0), d = i3(r);
		if ((d || !a) && ((_4(r) !== "body" || o3(o)) && (c = e6(r)), d)) {
			let e = u6(r);
			l = s6(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
		}
		let f = o && !d && !a ? f6(o, c) : c2(0);
		return {
			width: n.width * l.x,
			height: n.height * l.y,
			x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
			y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
		};
	},
	getDocumentElement: t3,
	getClippingRect: function(e) {
		let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? c3(t) ? [] : _6(t, this._c) : [].concat(n), r], o = g6(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
		for (let e = 1; e < a.length; e++) {
			let n = g6(t, a[e], i);
			s = a2(n.top, s), c = i2(n.right, c), l = i2(n.bottom, l), u = a2(n.left, u);
		}
		return {
			width: c - u,
			height: l - s,
			x: u,
			y: s
		};
	},
	getOffsetParent: rb,
	getElementRects: async function(e) {
		let t = this.getOffsetParent || rb, n = await (0, this.getDimensions)(e.floating);
		return {
			reference: eb(e.reference, await t(e.floating), e.strategy),
			floating: {
				x: 0,
				y: 0,
				width: n.width,
				height: n.height
			}
		};
	},
	getClientRects: function(e) {
		return e.getClientRects ? Array.from(e.getClientRects()) : [];
	},
	getDimensions: function(e) {
		let { width: t, height: n } = a6(e);
		return {
			width: t,
			height: n
		};
	},
	getScale: s6,
	isElement: r3,
	isRTL: function(e) {
		return _3(e).direction === "rtl";
	}
};
function ab(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function ob(e, t, n) {
	let r = null, i, a = t3(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = s2(d), h = s2(a.clientWidth - (u + f)), g = s2(a.clientHeight - (d + p)), _ = s2(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: a2(0, i2(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!ab(l, e.getBoundingClientRect())) return s();
			if (n !== c) {
				if (!y) return s();
				n ? s(!1, n) : i = setTimeout(() => {
					s(!1, 1e-7);
				}, 1e3);
			}
			y = !1;
		}
		try {
			r = new IntersectionObserver(b, {
				...v,
				root: a.ownerDocument
			});
		} catch {
			r = new IntersectionObserver(b, v);
		}
		r.observe(e);
	}
	let c = e3(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function sb(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = o6(e), u = i || a ? [...l ? r6(l) : [], ...t ? r6(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? ob(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? u6(e) : null;
	c && g();
	function g() {
		let t = u6(e);
		h && !ab(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var cb = m4, lb = h4, ub = d4, db = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...ib,
		...i.platform,
		_c: r
	};
	return u4(e, t, {
		...i,
		platform: a
	});
};
export { nl as _, lb as a, f_ as c, h0 as d, cu as f, nf as g, rf as h, cb as i, m0 as l, gp as m, db as n, r2 as o, fp as p, ub as r, e2 as s, sb as t, hf as u, rl as v, mn as y };
