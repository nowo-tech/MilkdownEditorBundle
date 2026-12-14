// node_modules/.pnpm/dompurify@3.5.1/node_modules/dompurify/dist/purify.es.mjs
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
	if (Array.isArray(e) && (n == null || n === (typeof Symbol < "u" && [][Symbol.iterator]) || n === []["@@iterator"])) return e;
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
function r() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function i(e, t) {
	return n(e, t) || a(e, t) || r();
}
function a(e, n) {
	if (e) {
		if (typeof e == "string") return t(e, n);
		var r = {}.toString.call(e).slice(8, -1);
		return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? t(e, n) : void 0;
	}
}
function o(t) {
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
o.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, o.prototype.next = function(e) {
	return this._invoke("next", e);
}, o.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, o.prototype.return = function(e) {
	return this._invoke("return", e);
};
var s = Object.entries, c = Object.keys, l = Object.setPrototypeOf, u = Object.isFrozen, d = Object.getPrototypeOf, f = Object.getOwnPropertyDescriptor, p = Object.freeze, m = Object.seal, h = Object.create, g = typeof Reflect < "u" && Reflect, _ = g.apply, v = g.construct;
p ||= function(e) {
	return e;
}, m ||= function(e) {
	return e;
}, _ ||= function(e, t) {
	var n = [...arguments].slice(2);
	return e.apply(t, n);
}, v ||= function(e) {
	return new e(...[...arguments].slice(1));
};
var y = D(Array.prototype.forEach), b = D(Array.prototype.lastIndexOf), x = D(Array.prototype.pop), ee = D(Array.prototype.push), te = D(Array.prototype.slice), ne = D(Array.prototype.splice), S = Array.isArray, re = xe(Set), ie = D(Set.prototype.add), ae = D(Set.prototype.has), oe = D(Set.prototype.delete), se = xe(Map), C = D(Map.prototype.get), ce = D(Map.prototype.set), le = D(String.prototype.toLowerCase), ue = D(String.prototype.toString), de = D(String.prototype.match), fe = D(String.prototype.replace), pe = D(String.prototype.indexOf), me = D(String.prototype.trim), he = D(Number.prototype.toString), ge = D(Boolean.prototype.toString), _e = typeof BigInt > "u" ? null : D(BigInt.prototype.toString), w = typeof Symbol > "u" ? null : D(Symbol.prototype.toString), T = D(Object.prototype.hasOwnProperty), ve = D(Object.prototype.toString), ye = RegExp.prototype.test, E = function(e, t) {
	return e instanceof RegExp && (e.lastIndex = 0), _(ye, e, [t]);
}, be = xe(TypeError);
function D(e) {
	return function(t) {
		var n = [...arguments].slice(1);
		return _(e, t, n);
	};
}
function xe(e) {
	return function() {
		return v(e, [...arguments]);
	};
}
function O(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : le;
	if (l && l(e, null), !S(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		if (typeof i == "string") {
			let e = n(i);
			e !== i && (u(t) || (t[r] = e), i = e);
		}
		e[i] = !0;
	}
	return e;
}
function Se(e) {
	for (let t = 0; t < e.length; t++) T(e, t) || (e[t] = null);
	return e;
}
function Ce(e) {
	let t = h(null);
	for (let r of s(e)) {
		var n = i(r, 2);
		let a = n[0], o = n[1];
		T(e, a) && (t[a] = S(o) ? Se(o) : o && typeof o == "object" && o.constructor === Object ? Ce(o) : o);
	}
	return t;
}
function we(e) {
	let t = h(null), n = c(e), r = n.length;
	for (; r--;) t[n[r]] = e[n[r]];
	return t;
}
function Te(e) {
	switch (typeof e) {
		case "string": return e;
		case "number": return he(e);
		case "boolean": return ge(e);
		case "bigint": return _e ? _e(e) : "0";
		case "symbol": return w ? w(e) : "Symbol()";
		case "undefined": return ve(e);
		case "function":
		case "object": {
			if (e === null) return ve(e);
			let t = e, n = Ee(t, "toString");
			if (typeof n == "function") {
				let e = n(t);
				return typeof e == "string" ? e : ve(e);
			}
			return ve(e);
		}
		default: return ve(e);
	}
}
function Ee(e, t) {
	for (; e !== null;) {
		let n = f(e, t);
		if (n) {
			if (n.get) return D(n.get);
			if (typeof n.value == "function") return D(n.value);
		}
		e = d(e);
	}
	function n() {
		return null;
	}
	return n;
}
function De(e, t) {
	for (; e !== null;) {
		let n = f(e, t);
		if (n) return n.get ? D(n.get) : null;
		e = d(e);
	}
	return null;
}
function Oe(e) {
	if (!e) return !1;
	try {
		return E(e, ""), !0;
	} catch {
		return !1;
	}
}
var ke = p(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), Ae = p(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), je = p([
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
]), Me = p([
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
]), Ne = p(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), Pe = p([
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
]), Fe = p(["#text"]), Ie = p(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), Le = p(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), Re = p(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), ze = p([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), Be = m(/{{[\w\W]*|^[\w\W]*}}/g), Ve = m(/<%[\w\W]*|^[\w\W]*%>/g), He = m(/\${[\w\W]*/g), Ue = m(/{{|}}|\${|<%|%>/), We = m(/[^\t\n\f\r ]/), Ge = m(/\u0000/g), Ke = m(/^data-[\-\w.\u00B7-\uFFFF]+$/), qe = m(/^aria-[\-\w]+$/), Je = m(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), Ye = m(/^(?:\w+script|data):/i), Xe = m(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Ze = m(/^html$/i), Qe = m(/^[a-z][.\w]*(-[.\w]+)+$/i), $e = m(/<[/\w!]/g), et = m(/<[/\w]/g), tt = m(/<[/\w]|^-?>|--!?>|<!-$/g), nt = m(/<\/no(script|embed|frames)/i), rt = m(/\/>/i), it = m(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), at = m(/^[\r\n\t ]+/), k = {
	element: 1,
	text: 3,
	processingInstruction: 7,
	comment: 8,
	document: 9,
	documentFragment: 11
}, ot = p(O({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
])), st = p(O({}, ["textarea", "title"])), ct = p(O({}, [
	"area",
	"base",
	"basefont",
	"bgsound",
	"br",
	"col",
	"embed",
	"frame",
	"hr",
	"img",
	"input",
	"keygen",
	"link",
	"meta",
	"param",
	"source",
	"track",
	"wbr"
])), lt = function() {
	return typeof window > "u" ? null : window;
}, ut = function(e, t) {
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
}, dt = function() {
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
}, ft = function(e, t, n, r) {
	return T(e, t) && S(e[t]) ? O(r.base ? we(r.base) : {}, e[t], r.transform) : n;
}, pt = function(e, t, n) {
	let r = T(e, t) ? e[t] : void 0;
	return r && typeof r == "object" ? Ce(r) : n;
};
function mt() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : lt(), t = (e) => mt(e);
	if (t.version = "3.5.1", t.removed = [], !e || !e.document || e.document.nodeType !== k.document || !e.Element) return t.isSupported = !1, t;
	let n = e.document, r = n, i = r.currentScript, a = e.HTMLTemplateElement, o = e.Node, c = e.Element, l = e.NodeFilter, u = e.DOMParser, d = e.MutationObserver, f = e.trustedTypes, g = c.prototype, _ = Ee(g, "remove"), v = Ee(g, "removeChild"), he = Ee(g, "removeAttributeNode"), ge = Ee(g, "nextSibling"), _e = Ee(g, "childNodes"), w = Ee(g, "parentNode"), ve = Ee(g, "shadowRoot"), ye = Ee(g, "attributes"), D = o && o.prototype ? Ee(o.prototype, "nodeType") : null, xe = o && o.prototype ? Ee(o.prototype, "nodeName") : null, Se = o && o.prototype ? Ee(o.prototype, "ownerDocument") : null, A = function(e) {
		return D ? D(e) : e.nodeType;
	}, ht = function(e) {
		return xe ? xe(e) : e.nodeName;
	}, j = De(g, "namespaceURI"), gt = function(e) {
		return j ? j(e) : e.namespaceURI;
	}, _t = function(e) {
		return A(e) === k.element ? ye(e) : null;
	};
	if (typeof a == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let M, vt = "", yt, N = !1, bt = 0, xt = function() {
		if (bt > 0) throw be("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, P = function(e) {
		xt(), bt++;
		try {
			return M.createHTML(e);
		} finally {
			bt--;
		}
	}, F = function(e) {
		return M && en ? P(e) : e;
	}, St = function(e) {
		xt(), bt++;
		try {
			return M.createScriptURL(e);
		} finally {
			bt--;
		}
	}, Ct = function() {
		return N ||= (yt = ut(f, i), !0), yt;
	}, wt = n, I = wt.implementation, L = wt.createNodeIterator, Tt = wt.createDocumentFragment, R = wt.getElementsByTagName, Et = r.importNode, z = dt();
	t.isSupported = typeof s == "function" && typeof w == "function" && I && I.createHTMLDocument !== void 0;
	let Dt = Be, Ot = Ve, kt = He, At = Ke, jt = qe, Mt = Ye, Nt = Xe, Pt = Qe, Ft = Je, B = null, It = O({}, [
		...ke,
		...Ae,
		...je,
		...Ne,
		...Fe
	]), V = null, Lt = O({}, [
		...Ie,
		...Le,
		...Re,
		...ze
	]), H = null, Rt = null, zt = null, Bt = Object.seal(h(null, {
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
	})), Vt = !0, Ht = !0, Ut = !1, Wt = !0, Gt = !1, Kt = !0, qt = !1, Jt = !1, Yt = null, Xt = null, Zt = !1, Qt = !1, $t = !1, en = !1, tn = !0, nn = !1, rn = "user-content-", U = !0, an = !1, on = null, sn = null, W = !1, cn = null, ln = O({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), un = null, dn = O({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), fn = null, pn = O({}, [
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
	]), mn = "http://www.w3.org/1998/Math/MathML", hn = "http://www.w3.org/2000/svg", gn = "http://www.w3.org/1999/xhtml", _n = gn, vn = !1, yn = null, bn = O({}, [
		mn,
		hn,
		gn
	], ue), xn = p(O({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	])), Sn = null, Cn = p(O({}, ["annotation-xml"])), wn = null, Tn = p(h(null)), En = O({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), Dn = null, On = ["application/xhtml+xml", "text/html"], G = null, kn = null, An = null, jn = n.createElement("form"), Mn = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, Nn = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		e && typeof e == "object" || (e = {}), e = Ce(e), Dn = On.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, G = Dn === "application/xhtml+xml" ? ue : le, B = ft(e, "ALLOWED_TAGS", It, { transform: G }), V = ft(e, "ALLOWED_ATTR", Lt, { transform: G }), yn = ft(e, "ALLOWED_NAMESPACES", bn, { transform: ue }), fn = ft(e, "ADD_URI_SAFE_ATTR", pn, {
			transform: G,
			base: pn
		}), un = ft(e, "ADD_DATA_URI_TAGS", dn, {
			transform: G,
			base: dn
		}), cn = ft(e, "FORBID_CONTENTS", ln, { transform: G }), Rt = ft(e, "FORBID_TAGS", h(null), { transform: G }), zt = ft(e, "FORBID_ATTR", h(null), { transform: G }), W = T(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? Ce(e.USE_PROFILES) : e.USE_PROFILES : !1, Vt = e.ALLOW_ARIA_ATTR !== !1, Ht = e.ALLOW_DATA_ATTR !== !1, Ut = e.ALLOW_UNKNOWN_PROTOCOLS || !1, Wt = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Gt = e.SAFE_FOR_TEMPLATES || !1, Kt = e.SAFE_FOR_XML !== !1, qt = e.WHOLE_DOCUMENT || !1, Qt = e.RETURN_DOM || !1, $t = e.RETURN_DOM_FRAGMENT || !1, en = e.RETURN_TRUSTED_TYPE || !1, Zt = e.FORCE_BODY || !1, tn = e.SANITIZE_DOM !== !1, nn = e.SANITIZE_NAMED_PROPS || !1, U = e.KEEP_CONTENT !== !1, an = e.IN_PLACE || !1, Ft = Oe(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : Je, _n = typeof e.NAMESPACE == "string" ? e.NAMESPACE : gn, Sn = pt(e, "MATHML_TEXT_INTEGRATION_POINTS", xn), wn = pt(e, "HTML_INTEGRATION_POINTS", Cn);
		let t = pt(e, "CUSTOM_ELEMENT_HANDLING", Tn);
		if (H = h(null), T(t, "tagNameCheck") && Mn(t.tagNameCheck) && (H.tagNameCheck = t.tagNameCheck), T(t, "attributeNameCheck") && Mn(t.attributeNameCheck) && (H.attributeNameCheck = t.attributeNameCheck), T(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (H.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), m(H), Gt && (Ht = !1), $t && (Qt = !0), W && ((T(e, "ALLOWED_TAGS") || T(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), B = O({}, Fe), V = h(null), W.html === !0 && (O(B, ke), O(V, Ie)), W.svg === !0 && (O(B, Ae), O(V, Le), O(V, ze)), W.svgFilters === !0 && (O(B, je), O(V, Le), O(V, ze)), W.mathMl === !0 && (O(B, Ne), O(V, Re), O(V, ze))), Bt.tagCheck = null, Bt.attributeCheck = null, T(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? Bt.tagCheck = e.ADD_TAGS : S(e.ADD_TAGS) && (B === It && (B = we(B)), O(B, e.ADD_TAGS, G))), T(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? Bt.attributeCheck = e.ADD_ATTR : S(e.ADD_ATTR) && (V === Lt && (V = we(V)), O(V, e.ADD_ATTR, G))), T(e, "ADD_FORBID_CONTENTS") && S(e.ADD_FORBID_CONTENTS) && (cn === ln && (cn = we(cn)), O(cn, e.ADD_FORBID_CONTENTS, G)), U && (B["#text"] = !0), qt && O(B, [
			"html",
			"head",
			"body"
		]), B.table && (B.tbody = !0, delete Rt.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw be("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw be("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = M;
			M = e.TRUSTED_TYPES_POLICY;
			try {
				vt = P("");
			} catch (e) {
				throw M = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (M = void 0, vt = "") : (M === void 0 && (M = Ct()), M && typeof vt == "string" && (vt = P("")));
		kn = p(e);
	}, K = O({}, [
		...Ae,
		...je,
		...Me
	]), Pn = O({}, [...Ne, ...Pe]), Fn = function(e, t, n) {
		return t === gn ? e === "svg" : t === mn ? e === "svg" && (n === "annotation-xml" || Sn[n]) : !!K[e];
	}, In = function(e, t, n) {
		return t === gn ? e === "math" : t === hn ? e === "math" && wn[n] : !!Pn[e];
	}, Ln = function(e, t, n) {
		return t === hn && !wn[n] || t === mn && !Sn[n] ? !1 : !Pn[e] && (En[e] || !K[e]);
	}, Rn = function(e) {
		let t = gt(e), n = le(ht(e)), r = w(e), i = _n, a = "template";
		return r && A(r) === k.element && (i = gt(r), a = le(ht(r))), yn[t] ? t === hn ? Fn(n, i, a) : t === mn ? In(n, i, a) : t === gn ? Ln(n, i, a) : Dn === "application/xhtml+xml" : !1;
	}, zn = function(e) {
		ee(t.removed, { element: e }), tr(e);
		try {
			w(e).removeChild(e);
		} catch {
			if (_(e), !w(e)) throw be("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		}
	}, Bn = function(e, t, n) {
		try {
			he(e, t);
		} catch {
			try {
				e.removeAttribute(n);
			} catch {}
		}
	}, Vn = function(e) {
		Gn(e);
		let t = _e(e);
		t && y(te(t), (t) => {
			try {
				v(e, t);
			} catch {}
		}), A(e) === k.element && Un(e, !1);
	}, Hn = function(e, n, r) {
		if (!r) try {
			r = n.getAttributeNode(e);
		} catch {
			r = null;
		}
		if (ee(t.removed, {
			attribute: r || null,
			from: n
		}), r) Bn(n, r, e);
		else try {
			n.removeAttribute(e);
		} catch {}
		if (e === "is") {
			if (Qt || $t) try {
				zn(n);
			} catch {}
			else try {
				n.setAttribute(e, "");
			} catch {}
		}
	}, Un = function(e, t) {
		let n = ye(e);
		if (n) for (let r = n.length - 1; r >= 0; --r) {
			let i = n[r], a = i && i.name;
			typeof a == "string" && !(t && V[G(a)]) && Bn(e, i, a);
		}
	}, Wn = function(e, t) {
		let n = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r = [e];
		for (; r.length > 0;) {
			let e = r.pop();
			if (t(e) === !1) continue;
			if (n && A(e) === k.element) {
				let t = ve(e);
				pr(t) && r.push(t);
			}
			let i = _e(e);
			if (i) for (let e = i.length - 1; e >= 0; --e) r.push(i[e]);
		}
	}, Gn = function(e) {
		Wn(e, (e) => {
			A(e) === k.element && Un(e, !0);
		});
	}, Kn = function(e) {
		let t = [];
		return Wn(e, (e) => {
			t.push(e);
		}, !0), t;
	}, qn = function(e) {
		let t = null;
		return d && y(e, (e) => {
			A(e) === k.element && G(ht(e)) === "selectedcontent" && (t ||= new d(() => void 0), t.observe(e, { childList: !0 }));
		}), t;
	}, Jn = function(e) {
		y(e.takeRecords(), (e) => {
			y(e.addedNodes, Gn), y(e.removedNodes, Gn);
		}), e.disconnect();
	}, Yn = function(e, t) {
		let n = re();
		y(Kn(e), (e) => {
			A(e) === k.element && ie(n, e);
		}), y(t, (e) => {
			A(e) === k.element && !ae(n, e) && Un(e, !0);
		});
	}, Xn = function(e, n) {
		let r = !1;
		return y(t.removed, (t) => {
			t.element && (r ||= t.element === e, Gn(t.element));
		}), Yn(e, n), r;
	}, Zn = function(e, t) {
		Vn(e), Xn(e, t);
	}, Qn = function(e, t) {
		let n = on, r = null, i = () => (r || (r = re(), y(t, (e) => {
			ie(r, e);
		})), r);
		for (let t = 0;; t++) {
			let r = Kn(e), a = [e], o = !1;
			if (y(r, (e) => {
				A(e) === k.documentFragment ? ee(a, e) : !o && !ae(n, e) && (o = ae(i(), e));
			}), !o) return;
			if (t >= 8) throw be("the tree kept changing during in-place sanitization; refusing to return it");
			y(a, (t, n) => {
				$n(t, n > 0, e, i());
			});
		}
	}, $n = function(e, t, n, r) {
		let i = ar(e), a;
		for (; a = i.nextNode();) ae(r, a) && !ae(on, a) && (t && hr(z.uponSanitizeShadowNode, a, null), Dr(a, n));
	}, er = function(e) {
		if (!on) return;
		ie(on, e);
		let t = C(sn, e);
		if (t !== void 0) {
			if (t >= 8) throw be("the tree kept changing during in-place sanitization; refusing to return it");
			ce(sn, e, t + 1);
		}
	}, tr = function(e) {
		on && (oe(on, e), C(sn, e) === void 0 && ce(sn, e, 0));
	}, nr = function(e, t) {
		return Kt ? e === "patchsrc" || e === "for" && t !== "label" && t !== "output" : !1;
	}, rr = function(e) {
		Kt && Wn(e, (e) => {
			let t = A(e);
			if (t === k.processingInstruction || t === k.comment && E(et, e.data)) {
				try {
					_(e);
				} catch {}
				return !1;
			}
			if (t === k.element) {
				let t = e, n = G(ht(e));
				try {
					t.hasAttribute && t.hasAttribute("patchsrc") && t.removeAttribute("patchsrc"), t.hasAttribute && t.hasAttribute("for") && nr("for", n) && t.removeAttribute("for");
				} catch {}
			}
			return !0;
		});
	}, ir = function(e) {
		let t = null, r = null;
		if (Zt) e = "<remove></remove>" + e;
		else {
			let t = de(e, at);
			r = t && t[0];
		}
		Dn === "application/xhtml+xml" && _n === gn && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = M ? P(e) : e;
		if (_n === gn) try {
			t = new u().parseFromString(i, Dn);
		} catch {}
		if (!t || !t.documentElement) {
			t = I.createDocument(_n, "template", null);
			try {
				t.documentElement.innerHTML = vn ? vt : i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null), _n === gn ? R.call(t, qt ? "html" : "body")[0] : qt ? t.documentElement : a;
	}, ar = function(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1], n = Se ? Se(e) : e.ownerDocument;
		return L.call(n || e, e, (t ? 0 : l.SHOW_ELEMENT) | l.SHOW_COMMENT | l.SHOW_TEXT | l.SHOW_PROCESSING_INSTRUCTION | l.SHOW_CDATA_SECTION, null);
	}, or = function(e) {
		return e = fe(e, Dt, " "), e = fe(e, Ot, " "), e = fe(e, kt, " "), e;
	}, sr = function(e) {
		ur(e);
		let t = e.querySelectorAll?.call(e, "template");
		t && y(t, (e) => {
			pr(e.content) && sr(e.content);
		});
	}, cr = O({}, [
		"caption",
		"colgroup",
		"col",
		"thead",
		"tbody",
		"tfoot",
		"tr",
		"td",
		"th",
		"style",
		"script",
		"template"
	]), lr = function(e) {
		if (Dn === "application/xhtml+xml") return;
		let t = e.querySelectorAll?.call(e, "table,tbody,thead,tfoot,tr,colgroup");
		t && t.length !== 0 && y(t, (t) => {
			y(te(_e(t)), (n) => {
				let r = A(n);
				if (!(r === k.text ? E(We, n.data) : r === k.element && !cr[le(ht(n))])) return;
				let i = t;
				for (; i && le(ht(i)) !== "table";) i = i === e ? null : w(i);
				let a = i && i !== e ? w(i) : null;
				if (a) try {
					a.insertBefore(n, i);
				} catch {}
			});
		});
	}, ur = function(e) {
		lr(e), e.normalize();
		let t = ar(e, !0), n = null, r = t.nextNode();
		for (; r;) {
			let e = r.data;
			if (E(Ge, e) && (e = fe(e, Ge, ""), r.data = e), E(Ue, e) && (e = or(e), r.data = e), e && A(r) === k.text) {
				if (n) {
					let t = n.data;
					E(Ue, t[t.length - 1] + e[0]) && (n.data = or(t + e[0]));
				}
				n = r;
			}
			r = t.nextNode();
		}
	}, dr = function(e) {
		let t = xe ? xe(e) : null;
		return typeof t != "string" || G(t) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== ye(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== D(e) || e.childNodes !== _e(e);
	}, fr = function(e) {
		if (!D || typeof e != "object" || !e) return null;
		try {
			let t = D(e);
			return typeof t == "number" ? t : null;
		} catch {
			return null;
		}
	}, pr = function(e) {
		return fr(e) === k.documentFragment;
	}, mr = function(e) {
		return fr(e) !== null;
	};
	function hr(e, n, r) {
		e.length !== 0 && y(e, (e) => {
			e.call(t, n, r, kn);
		});
	}
	let gr = function(e, t) {
		let n = !!ct[t], r = !!ot[t];
		return !n && !r && !st[t] || gt(e) !== gn ? !1 : n ? e.hasChildNodes() : mr(e.firstElementChild) ? !0 : r && typeof e.textContent == "string" && E($e, e.textContent);
	}, _r = function(e, t, n, r) {
		return !!(Kt && n === k.element && (t !== "body" || w(e) !== r) && e.hasChildNodes() && !mr(e.firstElementChild) && E($e, e.textContent) && E($e, e.innerHTML) || Kt && n === k.element && gr(e, t) || n === k.processingInstruction || Kt && n === k.comment && E(tt, e.data));
	}, vr = function(e, t) {
		return e instanceof RegExp ? E(e, t) : e instanceof Function && !!e(t, ...[...arguments].slice(2));
	}, yr = function(e, t, n) {
		if (!Rt[t] && Cr(t) && vr(H.tagNameCheck, t)) return !1;
		if (U && !cn[t] && !cn[le(t)]) {
			let t = w(e), r = _e(e);
			if (r && t && e !== n) {
				let n = r.length;
				for (let i = n - 1; i >= 0; --i) t.insertBefore(r[i], ge(e));
			}
		}
		return zn(e), !0;
	}, br = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? we(t) : t;
	}, q = function(e, t) {
		return e === t || w(e) !== null ? !1 : (an && Gn(e), tr(e), !0);
	}, xr = function(e, n) {
		if (er(e), hr(z.beforeSanitizeElements, e, null), q(e, n)) return !0;
		if (dr(e)) return zn(e), !0;
		let r = G(ht(e)), i = A(e);
		if (B = br(z.uponSanitizeElement, B, It, Yt), hr(z.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: B
		}), q(e, n)) return !0;
		if (_r(e, r, i, n)) return zn(e), !0;
		if ((Rt[r] || !(Bt.tagCheck instanceof Function && Bt.tagCheck(r)) && !B[r]) && yr(e, r, n)) return !0;
		if (i === k.element && !Rn(e) || (r === "noscript" || r === "noembed" || r === "noframes") && E(nt, e.innerHTML)) return zn(e), !0;
		if (Gt && i === k.text) {
			let n = e.textContent, r = or(n);
			n !== r && (ee(t.removed, { element: e.cloneNode() }), e.textContent = r);
		}
		return hr(z.afterSanitizeElements, e, null), q(e, n);
	}, Sr = function(e, t, r) {
		if (zt[t] || nr(t, e) || tn && (t === "id" || t === "name") && (r in n || r in jn)) return !1;
		let i = V[t] || Bt.attributeCheck instanceof Function && Bt.attributeCheck(t, e);
		if (Ht && E(At, t) || Vt && E(jt, t)) return !0;
		if (!i) return Cr(e) && vr(H.tagNameCheck, e) && vr(H.attributeNameCheck, t, e) || t === "is" && H.allowCustomizedBuiltInElements && vr(H.tagNameCheck, r);
		if (fn[t]) return !0;
		let a = fe(r, Nt, "");
		return E(Ft, a) || (t === "src" || t === "xlink:href" || t === "href") && e !== "script" && pe(r, "data:") === 0 && un[e] || Ut && !E(Mt, a) ? !0 : !r;
	}, J = O({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), Cr = function(e) {
		return !J[le(e)] && E(Pt, e);
	}, wr = function(e, t, n, r) {
		if (M && typeof f == "object" && typeof f.getAttributeType == "function" && !n) switch (f.getAttributeType(e, t)) {
			case "TrustedHTML": return P(r);
			case "TrustedScriptURL": return St(r);
		}
		return r;
	}, Tr = function(e, t, n, r) {
		try {
			return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !dr(e) || (zn(e), !1);
		} catch {
			return Hn(t, e), !1;
		}
	}, Y = function(e, t) {
		return Kt && E(it, t) ? !0 : le(e) === "attributename" && pe(t, "href") !== -1;
	}, Er = function(e, n) {
		if (hr(z.beforeSanitizeAttributes, e, null), q(e, n)) return;
		let r = _t(e);
		if (!r || dr(e)) return;
		V = br(z.uponSanitizeAttribute, V, Lt, Xt);
		let i = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: V,
			forceKeepAttr: void 0
		}, a = r.length, o = G(ht(e));
		for (; a--;) {
			let n = r[a];
			if (!n) continue;
			let s = n.name, c = n.namespaceURI, l = n.value, u = G(s), d = l, f = s === "value" ? d : me(d), p = !1;
			i.attrName = u, i.attrValue = f, i.keepAttr = !0, i.forceKeepAttr = void 0, hr(z.uponSanitizeAttribute, e, i), f = i.attrValue, nn && (u === "id" || u === "name") && pe(f, rn) !== 0 && (Hn(s, e, n), f = rn + f, p = !0), Y(s, f) ? Hn(s, e, n) : i.forceKeepAttr || (i.keepAttr ? !Wt && E(rt, f) ? Hn(s, e, n) : (Gt && (f = or(f)), Sr(o, u, f) ? (f = wr(o, u, c, f), f !== d && Tr(e, s, c, f) && p && x(t.removed)) : Hn(s, e, n)) : Hn(s, e, n));
		}
		hr(z.afterSanitizeAttributes, e, null), q(e, n);
	}, Dr = function(e, t) {
		xr(e, t), Er(e, t), pr(e.content) && Or(e.content);
	}, Or = function(e) {
		let t = null, n = ar(e);
		for (hr(z.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if (hr(z.uponSanitizeShadowNode, t, null), Dr(t, e), A(t) === k.element) {
			let e = ve(t);
			pr(e) && (kr(e), Or(e));
		}
		Gt && ur(e), hr(z.afterSanitizeShadowDOM, e, null);
	}, kr = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				Or(e.shadow);
				continue;
			}
			let n = e.node, r = A(n) === k.element, i = _e(n);
			if (i) for (let e = i.length - 1; e >= 0; --e) t.push({
				node: i[e],
				shadow: null
			});
			if (r) {
				let e = xe ? xe(n) : null;
				if (typeof e == "string" && G(e) === "template") {
					let e = n.content;
					pr(e) && t.push({
						node: e,
						shadow: null
					});
				}
			}
			if (r) {
				let e = ve(n);
				pr(e) && t.push({
					node: null,
					shadow: e
				}, {
					node: e,
					shadow: null
				});
			}
		}
	}, Ar = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = null, a = null, o = null, s = null;
		if (vn = !e, vn && (e = "<!-->"), typeof e != "string" && !mr(e) && (e = Te(e), typeof e != "string")) throw be("dirty is not a string, aborting");
		if (!t.isSupported) return e;
		Jt ? (B = Yt, V = Xt) : Nn(n), An = kn, t.removed = [];
		let c = an && typeof e != "string" && mr(e), l = [], u = on, d = sn;
		if (c) {
			rr(e), l = Kn(e);
			let t = ht(e);
			if (typeof t == "string") {
				let n = G(t);
				if (!B[n] || Rt[n]) throw Zn(e, l), be("root node is forbidden and cannot be sanitized in-place");
			}
			if (dr(e)) throw Zn(e, l), be("root node is clobbered and cannot be sanitized in-place");
			on = re(), sn = se();
		} else if (mr(e)) {
			i = ir("<!---->");
			let t = i.ownerDocument;
			a = t.importNode(e, !0);
			let n = a.nodeType === k.element && gt(a) === gn;
			n && t.body && a.nodeName === "BODY" ? (t.documentElement.replaceChild(a, t.body), i = a) : n && a.nodeName === "HTML" ? (t.replaceChild(a, t.documentElement), i = a) : i.appendChild(a), kr(i);
		} else {
			if (!Qt && !Gt && !qt && e.indexOf("<") === -1) return F(e);
			if (i = ir(e), !i) return Qt ? null : en ? vt : "";
		}
		i && Zt && zn(i.firstChild);
		let f = c ? e : i, p = null;
		try {
			c && (p = qn(l), kr(e));
			let t = ar(f);
			for (; o = t.nextNode();) Dr(o, f);
			c && Qn(e, l);
		} catch (t) {
			throw c && Zn(e, l), t;
		} finally {
			p && Jn(p), on = u, sn = d;
		}
		if (c) {
			if (Xn(e, l)) throw be("a node selected for removal could not be safely returned; refusing to sanitize in place");
			return Gt && sr(e), e;
		}
		if (Qt) {
			if (Gt && sr(i), $t) for (s = Tt.call(i.ownerDocument); i.firstChild;) s.appendChild(i.firstChild);
			else s = i;
			return (V.shadowroot || V.shadowrootmode) && (s = Et.call(r, s, !0)), s;
		}
		Gt && ur(i);
		let m = qt ? i.outerHTML : i.innerHTML;
		return qt && B["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && E(Ze, i.ownerDocument.doctype.name) && (m = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + m), F(m);
	};
	return t.sanitize = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = An, i = B, a = V, o = t.removed;
		An = null;
		try {
			return Ar(e, n);
		} finally {
			An = r, r && (Jt || Nn(r), B = i, V = a, t.removed = o);
		}
	}, t.setConfig = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		Nn(e), Jt = !0, Yt = B, Xt = V;
	}, t.clearConfig = function() {
		kn = null, Jt = !1, Yt = null, Xt = null, M = yt, vt = "";
	}, t.isValidAttribute = function(e, t, n) {
		kn || Nn({});
		let r = G(e), i = G(t);
		return typeof n == "string" && (Y(t, n) || !Wt && E(rt, n)) ? !1 : Sr(r, i, n);
	}, t.addHook = function(e, t) {
		typeof t == "function" && T(z, e) && ee(z[e], t);
	}, t.removeHook = function(e, t) {
		if (T(z, e)) {
			if (t !== void 0) {
				let n = b(z[e], t);
				return n === -1 ? void 0 : ne(z[e], n, 1)[0];
			}
			return x(z[e]);
		}
	}, t.removeHooks = function(e) {
		T(z, e) && (z[e] = []);
	}, t.removeAllHooks = function() {
		z = dt();
	}, t;
}
var A = mt();
// node_modules/.pnpm/@vue+shared@3.5.47/node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function ht(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var j = {}, gt = [], _t = () => {}, M = () => !1, vt = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), yt = (e) => e.startsWith("onUpdate:"), N = Object.assign, bt = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, xt = Object.prototype.hasOwnProperty, P = (e, t) => xt.call(e, t), F = Array.isArray, St = (e) => Dt(e) === "[object Map]", Ct = (e) => Dt(e) === "[object Set]", wt = (e) => Dt(e) === "[object Date]", I = (e) => typeof e == "function", L = (e) => typeof e == "string", Tt = (e) => typeof e == "symbol", R = (e) => typeof e == "object" && !!e, Et = (e) => (R(e) || I(e)) && I(e.then) && I(e.catch), z = Object.prototype.toString, Dt = (e) => z.call(e), Ot = (e) => Dt(e).slice(8, -1), kt = (e) => Dt(e) === "[object Object]", At = (e) => L(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, jt = /* @__PURE__ */ ht(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), Mt = 1e4, Nt = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > Mt && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, Pt = /-\w/g, Ft = /* @__PURE__ */ Nt((e) => e.replace(Pt, (e) => e.slice(1).toUpperCase())), B = /\B([A-Z])/g, It = /* @__PURE__ */ Nt((e) => e.replace(B, "-$1").toLowerCase()), V = /* @__PURE__ */ Nt((e) => e.charAt(0).toUpperCase() + e.slice(1)), Lt = /* @__PURE__ */ Nt((e) => e ? `on${V(e)}` : ""), H = (e, t) => !Object.is(e, t), Rt = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, zt = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, Bt = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, Vt, Ht = () => Vt ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function Ut(e) {
	if (F(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = L(r) ? qt(r) : Ut(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (L(e) || R(e)) return e;
}
var Wt = /;(?![^(]*\))/g, Gt = /:([^]+)/, Kt = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function qt(e) {
	let t = {};
	return e.replace(Kt, (e) => e.startsWith("/*") ? "" : e).split(Wt).forEach((e) => {
		if (e) {
			let n = e.split(Gt);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function Jt(e) {
	let t = "";
	if (L(e)) t = e;
	else if (F(e)) for (let n = 0; n < e.length; n++) {
		let r = Jt(e[n]);
		r && (t += r + " ");
	}
	else if (R(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var Yt = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Xt = /* @__PURE__ */ ht(Yt);
Yt + "";
function Zt(e) {
	return !!e || e === "";
}
function Qt(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = nn(e[i], t[i], n);
	return r;
}
function $t(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && nn(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function en(e, t, n) {
	let r = St(e), i = St(t);
	if (r || i || (r = Ct(e), i = Ct(t), r || i)) return r && i ? $t(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = P(e, r), a = P(t, r);
		if (i && !a || !i && a || !nn(e[r], t[r], n)) return !1;
	}
	return rn(e) === rn(t);
}
function tn(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function nn(e, t, n) {
	if (e === t) return !0;
	let r = wt(e), i = wt(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = Tt(e), i = Tt(t), r || i ? e === t : (r = F(e), i = F(t), r || i ? r && i ? tn(e, t, n, Qt) : !1 : (r = R(e), i = R(t), r || i ? !r || !i ? !1 : tn(e, t, n, en) : String(e) === String(t))));
}
function rn(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? Dt(e) : String(e);
}
// node_modules/.pnpm/@vue+reactivity@3.5.47/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var U, an = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && U && (U.active ? (this.parent = U, this.index = (U.scopes || (U.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = U;
			try {
				return U = this, e();
			} finally {
				U = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = U, U = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (U === this) U = this.prevScope;
			else {
				let e = U;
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
};
function on() {
	return U;
}
function sn(e, t = !1) {
	U && (U.active ? U.cleanups.push(e) : e());
}
var W, cn = /* @__PURE__ */ new WeakSet(), ln = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, U && (U.active ? U.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, cn.has(this) && (cn.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || pn(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, En(this), gn(this);
		let e = W, t = Sn;
		W = this, Sn = !0;
		try {
			return this.fn();
		} finally {
			_n(this), W = e, Sn = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) bn(e);
			this.deps = this.depsTail = void 0, En(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? cn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		vn(this) && this.run();
	}
	get dirty() {
		return vn(this);
	}
}, un = 0, dn, fn;
function pn(e, t = !1) {
	e.flags |= 8, t ? (e.next = fn, fn = e) : (e.next = dn, dn = e);
}
function mn() {
	un++;
}
function hn() {
	if (--un > 0) return;
	if (fn) {
		let e = fn;
		for (fn = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; dn;) {
		let t = dn;
		for (dn = void 0; t;) {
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
function gn(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function _n(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), bn(r), xn(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function vn(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (yn(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function yn(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Dn) || (e.globalVersion = Dn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !vn(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = W, r = Sn;
	W = e, Sn = !0;
	try {
		gn(e);
		let n = e.fn(e._value);
		(t.version === 0 || H(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		W = n, Sn = r, _n(e), e.flags &= -3;
	}
}
function bn(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) bn(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function xn(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Sn = !0, Cn = [];
function wn() {
	Cn.push(Sn), Sn = !1;
}
function Tn() {
	let e = Cn.pop();
	Sn = e === void 0 || e;
}
function En(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = W;
		W = void 0;
		try {
			t();
		} finally {
			W = e;
		}
	}
}
var Dn = 0, On = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, G = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!W || !Sn || W === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== W) t = this.activeLink = new On(W, this), W.deps ? (t.prevDep = W.depsTail, W.depsTail.nextDep = t, W.depsTail = t) : W.deps = W.depsTail = t, kn(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = W.depsTail, t.nextDep = void 0, W.depsTail.nextDep = t, W.depsTail = t, W.deps === t && (W.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Dn++, this.notify(e);
	}
	notify(e) {
		mn();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			hn();
		}
	}
};
function kn(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) kn(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var An = /* @__PURE__ */ new WeakMap(), jn = /* @__PURE__ */ Symbol(""), Mn = /* @__PURE__ */ Symbol(""), Nn = /* @__PURE__ */ Symbol("");
function K(e, t, n) {
	if (Sn && W) {
		let t = An.get(e);
		t || An.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new G()), r.map = t, r.key = n), r.track();
	}
}
function Pn(e, t, n, r, i, a) {
	let o = An.get(e);
	if (!o) {
		Dn++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (mn(), t === "clear") o.forEach(s);
	else {
		let i = F(e), a = i && At(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === Nn || !Tt(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(Nn)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(jn)), St(e) && s(o.get(Mn)));
				break;
			case "delete":
				i || (s(o.get(jn)), St(e) && s(o.get(Mn)));
				break;
			case "set": St(e) && s(o.get(jn));
		}
	}
	hn();
}
function Fn(e) {
	let t = /* @__PURE__ */ J(e);
	return t === e || (K(t, "iterate", Nn), /* @__PURE__ */ xr(e)) ? t : /* @__PURE__ */ q(e) ? /* @__PURE__ */ br(e) ? t.map((e) => Tr(wr(e))) : t.map(Tr) : t.map(wr);
}
function In(e) {
	return K(e = /* @__PURE__ */ J(e), "iterate", Nn), e;
}
var Ln = (e) => Tr(wr(e));
function Rn(e) {
	return /* @__PURE__ */ q(e) ? /* @__PURE__ */ br(e) ? Ln : Tr : wr;
}
var zn = {
	__proto__: null,
	[Symbol.iterator]() {
		return Bn(this, Symbol.iterator, Rn(this));
	},
	concat(...e) {
		return Fn(this).concat(...e.map((e) => F(e) ? Fn(e) : e));
	},
	entries() {
		let e = Rn(this);
		return Bn(this, "entries", (t) => (t[1] = e(t[1]), t));
	},
	every(e, t) {
		return Un(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return Un(this, "filter", e, t, (e) => e.map(Rn(this)), arguments);
	},
	find(e, t) {
		return Un(this, "find", e, t, (e) => Rn(this)(e), arguments);
	},
	findIndex(e, t) {
		return Un(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return Un(this, "findLast", e, t, (e) => Rn(this)(e), arguments);
	},
	findLastIndex(e, t) {
		return Un(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return Un(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return Gn(this, "includes", e);
	},
	indexOf(...e) {
		return Gn(this, "indexOf", e);
	},
	join(e) {
		return Fn(this).join(e);
	},
	lastIndexOf(...e) {
		return Gn(this, "lastIndexOf", e);
	},
	map(e, t) {
		return Un(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return Kn(this, "pop");
	},
	push(...e) {
		return Kn(this, "push", e);
	},
	reduce(e, ...t) {
		return Wn(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return Wn(this, "reduceRight", e, t);
	},
	shift() {
		return Kn(this, "shift");
	},
	some(e, t) {
		return Un(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return Kn(this, "splice", e);
	},
	toReversed() {
		return Fn(this).toReversed();
	},
	toSorted(e) {
		return Fn(this).toSorted(e);
	},
	toSpliced(...e) {
		return Fn(this).toSpliced(...e);
	},
	unshift(...e) {
		return Kn(this, "unshift", e);
	},
	values() {
		return Bn(this, "values", Rn(this));
	}
};
function Bn(e, t, n) {
	let r = In(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ xr(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => Vn(a.next(), n), i !== Hn[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => Vn(a._next(), n);
	}
	return a;
}
function Vn(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var Hn = Array.prototype;
function Un(e, t, n, r, i, a) {
	let o = In(e), s = o !== e && !/* @__PURE__ */ xr(e), c = o[t];
	if (c !== Hn[t]) {
		let t = c.apply(e, a);
		return s ? wr(t) : t;
	}
	let l = n;
	if (o !== e) {
		if (s) {
			let t = Rn(e);
			l = function(r, i) {
				return n.call(this, t(r), i, e);
			};
		} else n.length > 2 && (l = function(t, r) {
			return n.call(this, t, r, e);
		});
	}
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function Wn(e, t, n, r) {
	let i = In(e), a = i !== e && !/* @__PURE__ */ xr(e), o = n, s = !1;
	if (i !== e) {
		if (a) {
			let t = Rn(e);
			s = r.length === 0, o = function(r, i, a) {
				return s && (s = !1, r = t(r)), n.call(this, r, t(i), a, e);
			};
		} else n.length > 3 && (o = function(t, r, i) {
			return n.call(this, t, r, i, e);
		});
	}
	let c = i[t](o, ...r);
	return s ? Rn(e)(c) : c;
}
function Gn(e, t, n) {
	let r = /* @__PURE__ */ J(e);
	K(r, "iterate", Nn);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Sr(n[0]) ? (n[0] = /* @__PURE__ */ J(n[0]), r[t](...n)) : i;
}
function Kn(e, t, n = []) {
	wn(), mn();
	let r = (/* @__PURE__ */ J(e))[t].apply(e, n);
	return hn(), Tn(), r;
}
var qn = /* @__PURE__ */ ht("__proto__,__v_isRef,__isVue"), Jn = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Tt));
function Yn(e) {
	Tt(e) || (e = String(e));
	let t = /* @__PURE__ */ J(this);
	return K(t, "has", e), t.hasOwnProperty(e);
}
var Xn = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? mr : pr : i ? fr : dr).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = F(e);
		if (!r) {
			let e;
			if (a && (e = zn[t])) return e;
			if (t === "hasOwnProperty") return Yn;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ Y(e) ? e : n);
		if ((Tt(t) ? Jn.has(t) : qn(t)) || (r || K(e, "get", t), i)) return o;
		if (/* @__PURE__ */ Y(o)) {
			let e = a && At(t) ? o : o.value;
			return r && R(e) ? /* @__PURE__ */ vr(e) : e;
		}
		return R(o) ? r ? /* @__PURE__ */ vr(o) : /* @__PURE__ */ gr(o) : o;
	}
}, Zn = class extends Xn {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = F(e) && At(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ q(i);
			if (!/* @__PURE__ */ xr(n) && !/* @__PURE__ */ q(n) && (i = /* @__PURE__ */ J(i), n = /* @__PURE__ */ J(n)), !a && /* @__PURE__ */ Y(i) && !/* @__PURE__ */ Y(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : P(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ Y(e) ? e : r);
		return e === /* @__PURE__ */ J(r) && s && (o ? H(n, i) && Pn(e, "set", t, n, i) : Pn(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = P(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && Pn(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return Tt(t) && Jn.has(t) || K(e, "has", t), n;
	}
	ownKeys(e) {
		return K(e, "iterate", F(e) ? "length" : jn), Reflect.ownKeys(e);
	}
}, Qn = class extends Xn {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, $n = /* @__PURE__ */ new Zn(), er = /* @__PURE__ */ new Qn(), tr = /* @__PURE__ */ new Zn(!0), nr = (e) => e, rr = (e) => Reflect.getPrototypeOf(e);
function ir(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ J(i), o = St(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? nr : t ? Tr : wr;
		return !t && K(a, "iterate", c ? Mn : jn), N(Object.create(l), { next() {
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
function ar(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function or(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ J(r), a = /* @__PURE__ */ J(n);
			e || (H(n, a) && K(i, "get", n), K(i, "get", a));
			let { has: o } = rr(i), s = t ? nr : e ? Tr : wr;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && K(/* @__PURE__ */ J(t), "iterate", jn), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ J(n), i = /* @__PURE__ */ J(t);
			return e || (H(t, i) && K(r, "has", t), K(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ J(a), s = t ? nr : e ? Tr : wr;
			return !e && K(o, "iterate", jn), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return N(n, e ? {
		add: ar("add"),
		set: ar("set"),
		delete: ar("delete"),
		clear: ar("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ J(this), r = rr(n), i = /* @__PURE__ */ J(e), a = !t && !/* @__PURE__ */ xr(e) && !/* @__PURE__ */ q(e) ? i : e;
			return r.has.call(n, a) || H(e, a) && r.has.call(n, e) || H(i, a) && r.has.call(n, i) || (n.add(a), Pn(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ xr(n) || /* @__PURE__ */ q(n) || (n = /* @__PURE__ */ J(n));
			let r = /* @__PURE__ */ J(this), { has: i, get: a } = rr(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ J(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? H(n, s) && Pn(r, "set", e, n, s) : Pn(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ J(this), { has: n, get: r } = rr(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ J(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && Pn(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ J(this), t = e.size !== 0, n = e.clear();
			return t && Pn(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = ir(r, e, t);
	}), n;
}
function sr(e, t) {
	let n = or(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(P(n, i) && i in r ? n : r, i, a);
}
var cr = { get: /* @__PURE__ */ sr(!1, !1) }, lr = { get: /* @__PURE__ */ sr(!1, !0) }, ur = { get: /* @__PURE__ */ sr(!0, !1) }, dr = /* @__PURE__ */ new WeakMap(), fr = /* @__PURE__ */ new WeakMap(), pr = /* @__PURE__ */ new WeakMap(), mr = /* @__PURE__ */ new WeakMap();
function hr(e) {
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
function gr(e) {
	return /* @__PURE__ */ q(e) ? e : yr(e, !1, $n, cr, dr);
}
// @__NO_SIDE_EFFECTS__
function _r(e) {
	return yr(e, !1, tr, lr, fr);
}
// @__NO_SIDE_EFFECTS__
function vr(e) {
	return yr(e, !0, er, ur, pr);
}
function yr(e, t, n, r, i) {
	if (!R(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = hr(Ot(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function br(e) {
	return /* @__PURE__ */ q(e) ? /* @__PURE__ */ br(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function q(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function xr(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Sr(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function J(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ J(t) : e;
}
function Cr(e) {
	return !P(e, "__v_skip") && Object.isExtensible(e) && zt(e, "__v_skip", !0), e;
}
var wr = (e) => R(e) ? /* @__PURE__ */ gr(e) : e, Tr = (e) => R(e) ? /* @__PURE__ */ vr(e) : e;
// @__NO_SIDE_EFFECTS__
function Y(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function Er(e) {
	return Or(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Dr(e) {
	return Or(e, !0);
}
function Or(e, t) {
	return /* @__PURE__ */ Y(e) ? e : new kr(e, t);
}
var kr = class {
	constructor(e, t) {
		this.dep = new G(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ J(e), this._value = t ? e : wr(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ xr(e) || /* @__PURE__ */ q(e);
		e = n ? e : /* @__PURE__ */ J(e), H(e, t) && (this._rawValue = e, this._value = n ? e : wr(e), this.dep.trigger());
	}
};
function Ar(e) {
	return /* @__PURE__ */ Y(e) ? e.value : e;
}
var jr = {
	get: (e, t, n) => t === "__v_raw" ? e : Ar(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ Y(i) && !/* @__PURE__ */ Y(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Mr(e) {
	return /* @__PURE__ */ br(e) ? e : new Proxy(e, jr);
}
var Nr = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new G(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Dn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && W !== this) return pn(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return yn(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function Pr(e, t, n = !1) {
	let r, i;
	return I(e) ? r = e : (r = e.get, i = e.set), new Nr(r, i, n);
}
var Fr = {}, Ir = /* @__PURE__ */ new WeakMap(), Lr = void 0;
function Rr(e, t = !1, n = Lr) {
	if (n) {
		let t = Ir.get(n);
		t || Ir.set(n, t = []), t.push(e);
	}
}
function zr(e, t, n = j) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c, onStop: l } = n, u = (e) => i ? e : /* @__PURE__ */ xr(e) || i === !1 || i === 0 ? Br(e, 1) : Br(e), d, f, p, m, h = !1, g = !1;
	if (/* @__PURE__ */ Y(e) ? (f = () => e.value, h = /* @__PURE__ */ xr(e)) : /* @__PURE__ */ br(e) ? (f = () => u(e), h = !0) : F(e) ? (g = !0, h = e.some((e) => /* @__PURE__ */ br(e) || /* @__PURE__ */ xr(e)), f = () => e.map((e) => {
		if (/* @__PURE__ */ Y(e)) return e.value;
		if (/* @__PURE__ */ br(e)) return u(e);
		if (I(e)) return c ? c(e, 2) : e();
	})) : f = I(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (p) {
			wn();
			try {
				p();
			} finally {
				Tn();
			}
		}
		let t = Lr;
		Lr = d;
		try {
			return c ? c(e, 3, [m]) : e(m);
		} finally {
			Lr = t;
		}
	} : _t, t && i) {
		let e = f, t = i === !0 ? 1e400 : i;
		f = () => Br(e(), g ? t + 1 : t);
	}
	let _ = on(), v = () => {
		d.stop(), _ && _.active && bt(_.effects, d);
	}, y = !1;
	if (a && t) {
		let e = t;
		t = (...t) => {
			y = !0;
			try {
				return e(...t);
			} finally {
				v();
			}
		};
	}
	let b = g ? Array(e.length).fill(Fr) : Fr, x = (e) => {
		if (!y && d.flags & 1 && (d.dirty || e)) {
			if (t) {
				let n = d.run();
				if (e || i || h || (g ? n.some((e, t) => H(e, b[t])) : H(n, b))) {
					let e = Lr;
					wn();
					try {
						p && p(), Lr = d;
						let e = [
							n,
							b === Fr ? void 0 : g && b[0] === Fr ? [] : b,
							m
						];
						b = n, c ? c(t, 3, e) : t(...e);
					} finally {
						Lr = e, Tn();
					}
				}
			} else d.run();
		}
	};
	return s && s(x), d = new ln(f), d.scheduler = o ? () => o(x, !1) : x, m = (e) => Rr(e, !1, d), p = d.onStop = () => {
		let e = Ir.get(d);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			Ir.delete(d);
		}
	}, l && (d.onStop = () => {
		p(), l();
	}), t ? r ? x(!0) : b = d.run() : o ? o(x.bind(null, !0), !0) : d.run(), v.pause = d.pause.bind(d), v.resume = d.resume.bind(d), v.stop = v, v;
}
function Br(e, t = 1e400, n) {
	if (t <= 0 || !R(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ Y(e)) Br(e.value, t, n);
	else if (F(e)) {
		if (/* @__PURE__ */ br(e) && !/* @__PURE__ */ q(e) && !/* @__PURE__ */ xr(e)) {
			let r = /* @__PURE__ */ J(e);
			K(r, "iterate", Nn);
			for (let e = 0; e < r.length; e++) {
				let i = r[e];
				Br(/* @__PURE__ */ Y(i) ? i : wr(i), t, n);
			}
		} else for (let r = 0; r < e.length; r++) Br(e[r], t, n);
	} else if (Ct(e) || St(e)) e.forEach((e) => {
		Br(e, t, n);
	});
	else if (kt(e)) {
		for (let r in e) Br(e[r], t, n);
		let r = /* @__PURE__ */ J(e);
		for (let i of Object.getOwnPropertySymbols(r)) Object.prototype.propertyIsEnumerable.call(r, i) && Br(e[i], t, n);
	}
	return e;
}
// node_modules/.pnpm/@vue+runtime-core@3.5.47/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function Vr(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		Ur(e, t, n);
	}
}
function Hr(e, t, n, r) {
	if (I(e)) {
		let i = Vr(e, t, n, r);
		return i && Et(i) && i.catch((e) => {
			Ur(e, t, n, void 0, !0);
		}), i;
	}
	if (F(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(Hr(e[a], t, n, r));
		return i;
	}
}
function Ur(e, t, n, r = !0, i = !1) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || j;
	if (t) {
		let r = t.parent, a = t.proxy, s = `https://vuejs.org/error-reference/#runtime-${n}`;
		for (; r;) {
			let t = r.ec;
			if (t && !r.isUnmounted && (!i || r.scope.active)) {
				for (let n = 0; n < t.length; n++) if (t[n](e, a, s) === !1) return;
			}
			r = r.parent;
		}
		if (o) {
			wn(), Vr(o, null, 10, [
				e,
				a,
				s
			]), Tn();
			return;
		}
	}
	Wr(e, n, a, r, s);
}
function Wr(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var X = [], Gr = -1, Kr = [], qr = null, Jr = 0, Yr = /* @__PURE__ */ Promise.resolve(), Xr = null;
function Zr(e) {
	let t = Xr || Yr;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Qr(e) {
	let t = Gr + 1, n = X.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = X[r], a = oi(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function $r(e) {
	if (!(e.flags & 1)) {
		let t = oi(e), n = X[X.length - 1];
		!n || !(e.flags & 2) && t >= oi(n) ? X.push(e) : X.splice(Qr(t), 0, e), e.flags |= 1, ei();
	}
}
function ei() {
	Xr ||= Yr.then(si);
}
function ti(e) {
	if (!F(e)) qr && e.id === -1 ? qr.splice(Jr + 1, 0, e) : e.flags & 1 || (Kr.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Kr.push(e[t]);
	ei();
}
function ni(e, t, n, r = Gr + 1) {
	for (; r < X.length; r++) {
		let n = X[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			X.splice(r, 1), r = e ? r - 1 : Gr, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function ri(e, t, n = 0) {
	if (Kr.length) {
		let e = Kr, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < Kr.length; i++) {
				let a = Kr[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Kr[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => oi(e) - oi(t));
		if (Kr.length = r, qr) {
			for (let e = 0; e < i.length; e++) qr.push(i[e]);
			return;
		}
		for (qr = i, Jr = 0; Jr < qr.length; Jr++) {
			let e = qr[Jr];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		qr = null, Jr = 0;
	}
}
var ii = !1;
function ai(e, t) {
	if (ii) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(Kr);
	e(), ii = !0;
	try {
		ni(void 0, t), ri(void 0, n, t);
	} finally {
		ii = !1;
	}
}
var oi = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function si(e) {
	try {
		for (Gr = 0; Gr < X.length; Gr++) {
			let e = X[Gr];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Vr(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; Gr < X.length; Gr++) {
			let e = X[Gr];
			e && (e.flags &= -2);
		}
		Gr = -1, X.length = 0, ri(e), Xr = null, (X.length || Kr.length) && si(e);
	}
}
var ci, li = [], ui = !1;
function di(e, ...t) {
	ci ? ci.emit(e, ...t) : ui || li.push({
		event: e,
		args: t
	});
}
function fi(e, t) {
	ci = e, ci ? (ci.enabled = !0, li.forEach(({ event: e, args: t }) => ci.emit(e, ...t)), li = []) : typeof window < "u" && window.HTMLElement && !(window.navigator?.userAgent)?.includes("jsdom") ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((e) => {
		fi(e, t);
	}), setTimeout(() => {
		ci || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, ui = !0, li = []);
	}, 3e3)) : (ui = !0, li = []);
}
function pi(e, t) {
	di("app:init", e, t, {
		Fragment: Oo,
		Text: ko,
		Comment: Ao,
		Static: jo
	});
}
function mi(e) {
	di("app:unmount", e);
}
var hi = /* @__PURE__ */ yi("component:added"), gi = /* @__PURE__ */ yi("component:updated"), _i = /* @__PURE__ */ yi("component:removed"), vi = (e) => {
	ci && typeof ci.cleanupBuffer == "function" && !ci.cleanupBuffer(e) && _i(e);
};
// @__NO_SIDE_EFFECTS__
function yi(e) {
	return (t) => {
		di(e, t.appContext.app, t.uid, t.parent ? t.parent.uid : void 0, t);
	};
}
function bi(e, t, n) {
	di("component:emit", e.appContext.app, e, t, n);
}
var xi = null, Si = null;
function Ci(e) {
	let t = xi;
	return xi = e, Si = e && e.type.__scopeId || null, t;
}
function wi(e, t = xi, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Io(-1);
		let i = Ci(t), a = Mo.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = Mo.length; e > a; e--) Po();
			Ci(i), r._d && Io(1);
		}
		return __VUE_PROD_DEVTOOLS__ && gi(t), o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Ti(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let s = 0; s < a.length; s++) {
		let c = a[s];
		o ? c.oldValue = o[s].value : r === "mounted" && c.oldValue !== void 0 && (c = N({}, c, { oldValue: void 0 }));
		let l = c.dir[r];
		l && (wn(), Hr(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), Tn());
	}
}
function Ei(e, t) {
	if ($) {
		let n = $.provides, r = $.parent && $.parent.provides;
		r === n && (n = $.provides = Object.create(r)), n[e] = t;
	}
}
function Di(e, t, n = !1) {
	let r = ns();
	if (r || Fa) {
		let i = Fa ? Fa._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && I(t) ? t.call(r && r.proxy) : t;
	}
}
var Oi = /* @__PURE__ */ Symbol.for("v-scx"), ki = () => Di(Oi);
function Ai(e, t) {
	return Mi(e, null, t);
}
function ji(e, t, n) {
	return Mi(e, t, n);
}
function Mi(e, t, n = j) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = N({}, n), c = t && r || !t && a !== "post", l;
	if (cs) {
		if (a === "sync") {
			let e = ki();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = _t, e.resume = _t, e.pause = _t, e;
		}
	}
	let u = $, d;
	if (u && on() !== u.scope) {
		if (u.scope.active) {
			let e = u.scope.run(() => new an());
			e.run(() => sn(() => Promise.resolve().then(() => {
				u = null, d && (d.i = null);
			}))), s.onStop = () => e.stop();
		} else u = null;
	}
	s.call = (e, t, n) => Hr(e, u, t, n);
	let f = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, Q(e, u && u.suspense);
	} : a !== "sync" && (f = !0, s.scheduler = (e, t) => {
		t ? e() : $r(e);
	}), s.augmentJob = (e) => {
		d = e, t && (e.flags |= 4), f && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let p = zr(e, t, s);
	return cs && (l ? l.push(p) : c && p()), p;
}
function Ni(e, t, n) {
	let r = this.proxy, i = L(e) ? e.includes(".") ? Pi(r, e) : () => r[e] : e.bind(r, r), a;
	I(t) ? a = t : (a = t.handler, n = t);
	let o = as(this), s = Mi(i, a.bind(r), n);
	return o(), s;
}
function Pi(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Fi = /* @__PURE__ */ Symbol("_vte"), Ii = (e) => e.__isTeleport, Li = /* @__PURE__ */ Symbol("_leaveCb");
function Ri(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== Ao) {
			t = n;
			break;
		}
	}
	return t;
}
function zi(e) {
	if (!Yi(e)) return Ii(e.type) && e.children ? Ri(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && I(n.default)) return n.default();
	}
}
function Bi(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Bi(Ii(n.type) && zi(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && Bi(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === Oo && F(e.children)) {
		let n = Ha(e.children, !1);
		n && Bi(n, t);
	}
}
function Vi(e) {
	if (e.component) return Vi(e.component.subTree);
	if (e.type === Oo) {
		let t = F(e.children) && Ha(e.children, !1);
		return t ? Vi(t) : void 0;
	}
	if (e.type !== Ao) return e;
}
// @__NO_SIDE_EFFECTS__
function Hi(e, t) {
	return I(e) ? /* @__PURE__ */ N({ name: e.name }, t, { setup: e }) : e;
}
function Ui(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Wi(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Gi = /* @__PURE__ */ new WeakMap();
function Ki(e, t, n, r, i = !1) {
	if (F(e)) {
		e.forEach((e, a) => Ki(e, t && (F(t) ? t[a] : t), n, r, i));
		return;
	}
	if (Ji(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && Ki(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? gs(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === j ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ J(d), p = d === j ? M : (e) => !Wi(u, e) && P(f, e), m = (e, t) => !(t && Wi(u, t));
	if (l != null && l !== c) {
		if (qi(t), L(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ Y(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (I(c)) Vr(c, s, 12, [o, u]);
	else {
		let t = L(c), r = /* @__PURE__ */ Y(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) F(n) && bt(n, a);
					else if (F(n)) n.includes(a) || n.push(a);
					else if (t) u[c] = [a], p(c) && (d[c] = u[c]);
					else {
						let t = [a];
						m(c, e.k) && (c.value = t), e.k && (u[e.k] = t);
					}
				} else t ? (u[c] = o, p(c) && (d[c] = o)) : r && (m(c, e.k) && (c.value = o), e.k && (u[e.k] = o));
			};
			if (o) {
				let t = () => {
					s(), Gi.delete(e);
				};
				t.id = -1, Gi.set(e, t), Q(t, n);
			} else qi(e), s();
		}
	}
}
function qi(e) {
	let t = Gi.get(e);
	t && (t.flags |= 8, Gi.delete(e));
}
Ht().requestIdleCallback, Ht().cancelIdleCallback;
var Ji = (e) => !!e.type.__asyncLoader, Yi = (e) => e.type.__isKeepAlive;
function Xi(e, t) {
	Qi(e, "a", t);
}
function Zi(e, t) {
	Qi(e, "da", t);
}
function Qi(e, t, n = $) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (ea(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) Yi(e.parent.vnode) && $i(r, t, n, e), e = e.parent;
	}
}
function $i(e, t, n, r) {
	let i = ea(t, e, r, !0), a = ea("um", () => bt(r[t], i), n);
	a.flags = 16;
}
function ea(e, t, n = $, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			wn();
			let i = as(n), a = Hr(t, n, e, r);
			return i(), Tn(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var ta = (e) => (t, n = $) => {
	cs && e !== "sp" || ea(e, (...e) => t(...e), n);
}, na = ta("bm"), ra = ta("m"), ia = ta("bu"), aa = ta("u"), oa = ta("bum"), sa = ta("um"), ca = ta("sp"), la = ta("rtg"), ua = ta("rtc");
function da(e, t = $) {
	ea("ec", e, t);
}
var fa = /* @__PURE__ */ Symbol.for("v-ndc"), pa = (e) => e ? ss(e) ? gs(e) : pa(e.parent) : null, ma = /* @__PURE__ */ N(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => pa(e.parent),
	$root: (e) => pa(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => __VUE_OPTIONS_API__ ? Ca(e) : e.type,
	$forceUpdate: (e) => e.f ||= () => {
		$r(e.update);
	},
	$nextTick: (e) => e.n ||= Zr.bind(e.proxy),
	$watch: (e) => __VUE_OPTIONS_API__ ? Ni.bind(e) : _t
}), ha = (e, t) => e !== j && !e.__isScriptSetup && P(e, t), ga = {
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
			else if (ha(r, t)) return o[t] = 1, r[t];
			else if (__VUE_OPTIONS_API__ && i !== j && P(i, t)) return o[t] = 2, i[t];
			else if (P(a, t)) return o[t] = 3, a[t];
			else if (n !== j && P(n, t)) return o[t] = 4, n[t];
			else (!__VUE_OPTIONS_API__ || va) && (o[t] = 0);
		}
		let l = ma[t], u, d;
		if (l) return t === "$attrs" && K(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== j && P(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, P(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return ha(i, t) ? (i[t] = n, !0) : __VUE_OPTIONS_API__ && r !== j && P(r, t) ? (r[t] = n, !0) : P(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || __VUE_OPTIONS_API__ && e !== j && s[0] !== "$" && P(e, s) || ha(t, s) || P(a, s) || P(r, s) || P(ma, s) || P(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? P(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function _a(e) {
	return F(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var va = !0;
function ya(e) {
	let t = Ca(e), n = e.proxy, r = e.ctx;
	va = !1, t.beforeCreate && xa(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: b, render: x, renderTracked: ee, renderTriggered: te, errorCaptured: ne, serverPrefetch: S, expose: re, inheritAttrs: ie, components: ae, directives: oe, filters: se } = t;
	if (l && ba(l, r, null), o) for (let e in o) {
		let t = o[e];
		I(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		R(t) && (e.data = /* @__PURE__ */ gr(t));
	}
	if (va = !0, a) for (let e in a) {
		let t = a[e], i = vs({
			get: I(t) ? t.bind(n, n) : I(t.get) ? t.get.bind(n, n) : _t,
			set: !I(t) && I(t.set) ? t.set.bind(n) : _t
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) Sa(s[e], r, n, e);
	if (c) {
		let e = I(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			Ei(t, e[t]);
		});
	}
	u && xa(u, e, "c");
	function C(e, t) {
		F(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (C(na, d), C(ra, f), C(ia, p), C(aa, m), C(Xi, h), C(Zi, g), C(da, ne), C(ua, ee), C(la, te), C(oa, v), C(sa, b), C(ca, S), F(re)) {
		if (re.length) {
			let t = e.exposed ||= {};
			re.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	x && e.render === _t && (e.render = x), ie != null && (e.inheritAttrs = ie), ae && (e.components = ae), oe && (e.directives = oe), S && Ui(e);
}
function ba(e, t, n = _t) {
	F(e) && (e = Oa(e));
	for (let n in e) {
		let r = e[n], i;
		i = R(r) ? "default" in r ? Di(r.from || n, r.default, !0) : Di(r.from || n) : Di(r), /* @__PURE__ */ Y(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function xa(e, t, n) {
	Hr(F(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Sa(e, t, n, r) {
	let i = r.includes(".") ? Pi(n, r) : () => n[r];
	if (L(e)) {
		let n = t[e];
		I(n) && ji(i, n);
	} else if (I(e)) ji(i, e.bind(n));
	else if (R(e)) {
		if (F(e)) e.forEach((e) => Sa(e, t, n, r));
		else {
			let r = I(e.handler) ? e.handler.bind(n) : t[e.handler];
			I(r) && ji(i, r, e);
		}
	}
}
function Ca(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => wa(c, e, o, !0)), wa(c, t, o)), R(t) && a.set(t, c), c;
}
function wa(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && wa(e, a, n, !0), i && i.forEach((t) => wa(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Ta[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Ta = {
	data: Ea,
	props: Aa,
	emits: Aa,
	methods: ka,
	computed: ka,
	beforeCreate: Z,
	created: Z,
	beforeMount: Z,
	mounted: Z,
	beforeUpdate: Z,
	updated: Z,
	beforeDestroy: Z,
	beforeUnmount: Z,
	destroyed: Z,
	unmounted: Z,
	activated: Z,
	deactivated: Z,
	errorCaptured: Z,
	serverPrefetch: Z,
	components: ka,
	directives: ka,
	watch: ja,
	provide: Ea,
	inject: Da
};
function Ea(e, t) {
	return t ? e ? function() {
		return N(I(e) ? e.call(this, this) : e, I(t) ? t.call(this, this) : t);
	} : t : e;
}
function Da(e, t) {
	return ka(Oa(e), Oa(t));
}
function Oa(e) {
	if (F(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function Z(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function ka(e, t) {
	return e ? N(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Aa(e, t) {
	return e ? F(e) && F(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : N(/* @__PURE__ */ Object.create(null), _a(e), _a(t ?? {})) : t;
}
function ja(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = N(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = Z(e[r], t[r]);
	return n;
}
function Ma() {
	return {
		app: null,
		config: {
			isNativeTag: M,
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
var Na = 0;
function Pa(e, t) {
	return function(n, r = null) {
		I(n) || (n = N({}, n)), r != null && !R(r) && (r = null);
		let i = Ma(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: Na++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: bs,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && I(e.install) ? (a.add(e), e.install(c, ...t)) : I(e) && (a.add(e), e(c, ...t))), c;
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
					let u = c._ceVNode || Ho(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, __VUE_PROD_DEVTOOLS__ && (c._instance = u.component, pi(c, bs)), gs(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (Hr(o, c._instance, 16), e(null, c._container), __VUE_PROD_DEVTOOLS__ && (c._instance = null, mi(c)), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = Fa;
				Fa = c;
				try {
					return e();
				} finally {
					Fa = t;
				}
			}
		};
		return c;
	};
}
var Fa = null, Ia = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ft(t)}Modifiers`] || e[`${It(t)}Modifiers`];
function La(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || j, i = n, a = t.startsWith("update:"), o = a && Ia(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => L(e) ? e.trim() : e)), o.number && (i = i.map(Bt))), __VUE_PROD_DEVTOOLS__ && bi(e, t, i);
	let s, c = r[s = Lt(t)] || r[s = Lt(Ft(t))];
	!c && a && (c = r[s = Lt(It(t))]), c && Hr(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, Hr(l, e, 6, i);
	}
}
var Ra = /* @__PURE__ */ new WeakMap();
function za(e, t, n = !1) {
	let r = __VUE_OPTIONS_API__ && n ? Ra : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (__VUE_OPTIONS_API__ && !I(e)) {
		let r = (e) => {
			let n = za(e, t, !0);
			n && (s = !0, N(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (R(e) && r.set(e, null), null) : (F(a) ? a.forEach((e) => o[e] = null) : N(o, a), R(e) && r.set(e, o), o);
}
function Ba(e, t) {
	return !e || !vt(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), P(e, t[0].toLowerCase() + t.slice(1)) || P(e, It(t)) || P(e, t));
}
function Va(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = Ci(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = qo(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = qo(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : Ua(s);
		}
	} catch (t) {
		Mo.length = 0, Ur(t, e, 1), _ = Ho(Ao);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(yt) && (v = Wa(v, a)), y = Go(y, v, !1, !0));
	}
	return n.dirs && (y = Go(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && Bi(Ii(y.type) && zi(y) || y, n.transition), _ = y, Ci(g), _;
}
function Ha(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Lo(r)) {
			if (r.type !== Ao || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var Ua = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || vt(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Wa = (e, t) => {
	let n = {};
	for (let r in e) yt(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function Ga(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? Ka(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (qa(o, r, n) && !Ba(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || Ka(r, o, l) : !!o;
	return !1;
}
function Ka(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!P(e, a) || qa(t, e, a) && !Ba(n, a)) return !0;
	}
	return !1;
}
function qa(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && R(r) && R(i) ? !nn(r, i) : r !== i;
}
function Ja({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Ya = {}, Xa = () => Object.create(Ya), Za = (e) => Object.getPrototypeOf(e) === Ya;
function Qa(e, t, n, r = !1) {
	let i = {}, a = Xa();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), eo(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ _r(i) : e.type.props ? i : a, e.attrs = a;
}
function $a(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ J(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Ba(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (P(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = Ft(o);
						i[t] = to(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		eo(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (P(t, a) || (r = It(a)) !== a && P(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = to(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && P(t, e) || (delete a[e], l = !0);
	}
	l && Pn(e.attrs, "set", "");
}
function eo(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (jt(c)) continue;
		let l = t[c], u;
		i && P(i, u = Ft(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : Ba(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ J(n), r = s || j;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = to(i, t, s, r[s], e, !P(r, s));
		}
	}
	return o;
}
function to(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = P(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && I(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = as(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === It(n)) && (r = !0));
	}
	return r;
}
var no = /* @__PURE__ */ new WeakMap();
function ro(e, t, n = !1) {
	let r = __VUE_OPTIONS_API__ && n ? no : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (__VUE_OPTIONS_API__ && !I(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = ro(e, t, !0);
			N(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return R(e) && r.set(e, gt), gt;
	if (F(a)) for (let e = 0; e < a.length; e++) {
		let t = Ft(a[e]);
		io(t) && (o[t] = j);
	}
	else if (a) for (let e in a) {
		let t = Ft(e);
		if (io(t)) {
			let n = a[e], r = o[t] = F(n) || I(n) ? { type: n } : N({}, n), i = r.type, c = !1, l = !0;
			if (F(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = I(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = I(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || P(r, "default")) && s.push(t);
		}
	}
	let l = [o, s];
	return R(e) && r.set(e, l), l;
}
function io(e) {
	return e[0] !== "$" && !jt(e);
}
var ao = (e) => e === "_" || e === "_ctx" || e === "$stable", oo = (e) => F(e) ? e.map(qo) : [qo(e)], so = (e, t, n) => {
	if (t._n) return t;
	let r = wi((...e) => oo(t(...e)), n);
	return r._c = !1, r;
}, co = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (ao(n)) continue;
		let i = e[n];
		if (I(i)) t[n] = so(n, i, r);
		else if (i != null) {
			let e = oo(i);
			t[n] = () => e;
		}
	}
}, lo = (e, t) => {
	let n = oo(t);
	e.slots.default = () => n;
}, uo = (e, t, n) => {
	for (let r in t) (n || !ao(r)) && (e[r] = t[r]);
}, fo = (e, t, n) => {
	let r = e.slots = Xa();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (uo(r, t, n), n && zt(r, "_", e, !0)) : co(t, r);
	} else t && lo(e, t);
}, po = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = j;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : uo(i, t, n) : (a = !t.$stable, co(t, i)), o = t;
	} else t && (lo(e, t), o = { default: 1 });
	if (a) for (let e in i) !ao(e) && o[e] == null && delete i[e];
};
function mo() {
	typeof __VUE_OPTIONS_API__ != "boolean" && (Ht().__VUE_OPTIONS_API__ = !0), typeof __VUE_PROD_DEVTOOLS__ != "boolean" && (Ht().__VUE_PROD_DEVTOOLS__ = !1), typeof __VUE_PROD_HYDRATION_MISMATCH_DETAILS__ != "boolean" && (Ht().__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ = !1);
}
var Q = Do;
function ho(e) {
	return go(e);
}
function go(e, t) {
	mo();
	let n = Ht();
	n.__VUE__ = !0, __VUE_PROD_DEVTOOLS__ && fi(n.__VUE_DEVTOOLS_GLOBAL_HOOK__, n);
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = _t, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Ro(e, t) && (r = T(e), me(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === gt && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case ko:
				g(e, t, n, r);
				break;
			case Ao:
				_(e, t, n, r);
				break;
			case jo:
				e ?? v(t, n, r, o);
				break;
			case Oo:
				ae(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? x(e, t, n, r, i, a, o, s, c) : d & 6 ? oe(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, ye);
		}
		u != null && i ? Ki(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && Ki(e.ref, null, a, e, !0);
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
				n && n._beginPatch(), S(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ee = (e, t, n, i, s, c, l, d) => {
		let f, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && ne(e.children, f, null, i, s, _o(e, c), l, d), _ && Ti(e, null, i, "created"), te(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !jt(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && Zo(p, i, e);
		}
		__VUE_PROD_DEVTOOLS__ && (zt(f, "__vnode", e, !0), zt(f, "__vueParentComponent", i, !0)), _ && Ti(e, null, i, "beforeMount");
		let v = yo(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[Eo] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && Q(() => {
			try {
				p && Zo(p, i, e), v && g.enter(f), _ && Ti(e, null, i, "mounted");
			} finally {}
		}, s);
	}, te = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || To(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				te(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ne = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Jo(e[l]) : qo(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, S = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el;
		__VUE_PROD_DEVTOOLS__ && (c.__vnode = t);
		let { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || j, m = t.props || j, h;
		if (n && vo(n, !1), (h = m.onVnodeBeforeUpdate) && Zo(h, n, t, e), f && Ti(t, e, n, "beforeUpdate"), n && vo(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? re(e.dynamicChildren, d, c, n, r, _o(t, i), o) : s || ue(e, t, c, null, n, r, _o(t, i), o, !1), l > 0) {
			if (l & 16) ie(c, p, m, n, i);
			else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], o = p[r], s = m[r];
					(s !== o || r === "value") && a(c, r, o, s, i, n);
				}
			}
			l & 1 && e.children !== t.children && u(c, t.children);
		} else !s && d == null && ie(c, p, m, n, i);
		((h = m.onVnodeUpdated) || f) && Q(() => {
			h && Zo(h, n, t, e), f && Ti(t, e, n, "updated");
		}, r);
	}, re = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || wo(c), f = u && (c.type === Oo || !Ro(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, ie = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== j) for (let o in t) !jt(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (jt(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, ae = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), ne(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (re(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && bo(e, t, !0)) : ue(e, t, n, f, a, o, c, l, u);
	}, oe = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : se(t, n, r, i, a, o, c) : C(e, t, c);
	}, se = (e, t, n, r, i, a, o) => {
		let s = e.component = ts(e, r, i);
		if (Yi(e) && (s.ctx.renderer = ye), ls(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ce, o, a), !e.el) {
				let r = s.subTree = Ho(Ao);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else ce(s, e, t, n, i, a, o);
	}, C = (e, t, n) => {
		let r = t.component = e.component;
		if (Ga(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, le(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, ce = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = So(e);
					if (n) {
						t && (t.el = c.el, le(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? Q(t, i) : l());
							};
							t.flags = 48, Q(t, i);
						});
						return;
					}
				}
				let u = t, f;
				vo(e, !1), t ? (t.el = c.el, le(e, t, o)) : t = c, n && Rt(n), (f = t.props && t.props.onVnodeBeforeUpdate) && Zo(f, s, t, c), vo(e, !0);
				let p = Va(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || wo(m)), T(m), e, i, a), t.el = p.el, u === null && Ja(e, p.el), r && Q(r, i), (f = t.props && t.props.onVnodeUpdated) && Q(() => Zo(f, s, t, c), i), __VUE_PROD_DEVTOOLS__ && gi(e);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Ji(t);
				if (vo(e, !1), l && Rt(l), !m && (o = c && c.onVnodeBeforeMount) && Zo(o, d, t), vo(e, !0), s && be) {
					let t = () => {
						e.subTree = Va(e), be(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Va(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && Q(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					Q(() => Zo(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Ji(d.vnode) && d.vnode.shapeFlag & 256) && e.a && Q(e.a, i), e.isMounted = !0, __VUE_PROD_DEVTOOLS__ && hi(e), t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new ln(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => $r(u), vo(e, !0), l();
	}, le = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, $a(e, t.props, r, n), po(e, t.children, n), wn(), ni(e), Tn();
	}, ue = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				fe(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				de(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && w(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? fe(l, f, n, r, i, a, o, s, c) : w(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && ne(f, n, r, i, a, o, s, c));
	}, de = (e, t, n, r, i, a, o, s, c) => {
		e ||= gt, t ||= gt;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? Jo(t[f]) : qo(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? w(e, i, a, !0, !1, d) : ne(t, n, r, i, a, o, s, c, d);
	}, fe = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? Jo(t[l]) : qo(t[l]);
			if (Ro(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? Jo(t[f]) : qo(t[f]);
			if (Ro(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? Jo(t[l]) : qo(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) me(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? Jo(t[l]) : qo(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, b = !1, x = 0, ee = Array(y);
			for (l = 0; l < y; l++) ee[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l];
				if (v >= y) {
					me(r, i, a, !0);
					continue;
				}
				let u;
				if (r.key != null) u = g.get(r.key);
				else for (_ = m; _ <= f; _++) if (ee[_ - m] === 0 && Ro(r, t[_])) {
					u = _;
					break;
				}
				u === void 0 ? me(r, i, a, !0) : (ee[u - m] = l + 1, u >= x ? x = u : b = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
			}
			let te = b ? xo(ee) : gt;
			for (_ = te.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || wo(f) : r;
				ee[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : b && (_ < 0 || l !== te[_] ? pe(d, n, p, 2) : _--);
			}
		}
	}, pe = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) pe(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, ye);
		else if (c === Oo) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) pe(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === jo) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[Li] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), Q(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[Li];
					s._isLeaving && s[Li](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, me = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (wn(), Ki(s, null, n, e, !0), Tn()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !Ji(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Zo(_, t, e), u & 6) _e(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Ti(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, ye, r) : l && !l.hasOnce && (a !== Oo || d > 0 && d & 64) ? w(l, t, n, !1, !0) : (a === Oo && d & 384 || !i && u & 16) && w(c, t, n), r && he(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && Q(() => {
			_ && Zo(_, t, e), h && Ti(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, he = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === Oo;
		if (o && !a) {
			ge(n, r);
			return;
		}
		if (t === jo) {
			b(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? Vi(e) : e, c = () => {
			o ? d(n) && ge(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, ge = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, _e = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Co(c), Co(l), r && Rt(r), i.stop(), a ? (a.flags |= 8, me(o, e, t, n)) : o && (o.transition = e.vnode.transition, me(o, e, t, n)), s && Q(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, Q(u, t), __VUE_PROD_DEVTOOLS__ && vi(e);
	}, w = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) me(e[o], t, n, r, i);
	}, T = (e) => {
		if (e.shapeFlag & 6) return T(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[Fi];
		return n ? f(n) : t;
	}, ve = (e, t, n) => {
		ai(() => {
			e == null ? t._vnode && me(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : es());
	}, ye = {
		p: h,
		um: me,
		m: pe,
		r: he,
		mt: se,
		mc: ne,
		pc: ue,
		pbc: re,
		n: T,
		o: e
	}, E, be;
	return t && ([E, be] = t(ye)), {
		render: ve,
		hydrate: E,
		createApp: Pa(ve, E)
	};
}
function _o({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function vo({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function yo(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function bo(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (F(r) && F(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Jo(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && bo(t, a)), a.type === ko && (a.patchFlag === -1 && (a = i[e] = Jo(a)), a.el = t.el), a.type === Ao && !a.el && (a.el = t.el);
	}
}
function xo(e) {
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
function So(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : So(t);
}
function Co(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function wo(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return wo(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? wo(n.activeBranch) : null;
}
var To = (e) => e.__isSuspense, Eo = /* @__PURE__ */ Symbol("_deferredEnter");
function Do(e, t) {
	t && t.pendingBranch ? F(e) ? t.effects.push(...e) : t.effects.push(e) : ti(e);
}
var Oo = /* @__PURE__ */ Symbol.for("v-fgt"), ko = /* @__PURE__ */ Symbol.for("v-txt"), Ao = /* @__PURE__ */ Symbol.for("v-cmt"), jo = /* @__PURE__ */ Symbol.for("v-stc"), Mo = [], No = null;
function Po() {
	Mo.pop(), No = Mo[Mo.length - 1] || null;
}
var Fo = 1;
function Io(e, t = !1) {
	Fo += e, e < 0 && No && t && (No.hasOnce = !0);
}
function Lo(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Ro(e, t) {
	return e.type === t.type && e.key === t.key;
}
var zo = ({ key: e }) => e ?? null, Bo = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : L(e) || /* @__PURE__ */ Y(e) || I(e) ? {
	i: xi,
	r: e,
	k: t,
	f: !!n
} : e);
function Vo(e, t = null, n = null, r = 0, i = null, a = e === Oo ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && zo(t),
		ref: t && Bo(t),
		scopeId: Si,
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
		ctx: xi
	};
	return s ? (Yo(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= L(n) ? 8 : 16), Fo > 0 && !o && No && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && No.push(c), c;
}
var Ho = Uo;
function Uo(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== fa || (e = Ao), Lo(e)) {
		let r = Go(e, t, !0);
		return n && Yo(r, n), Fo > 0 && !a && No && (r.shapeFlag & 6 ? No[No.indexOf(e)] = r : No.push(r)), r.patchFlag = -2, r;
	}
	if (_s(e) && (e = e.__vccOpts), t) {
		t = Wo(t);
		let { class: e, style: n } = t;
		e && !L(e) && (t.class = Jt(e)), R(n) && (/* @__PURE__ */ Sr(n) && !F(n) && (n = N({}, n)), t.style = Ut(n));
	}
	let o = L(e) ? 1 : To(e) ? 128 : Ii(e) ? 64 : R(e) ? 4 : I(e) ? 2 : 0;
	return Vo(e, t, n, r, i, o, a, !0);
}
function Wo(e) {
	return e ? /* @__PURE__ */ Sr(e) ? N({}, e) : Za(e) ? N({}, e[ps] || e) : e : null;
}
function Go(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Xo(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && zo(l),
		ref: t && t.ref ? n && a ? F(a) ? a.concat(Bo(t)) : [a, Bo(t)] : Bo(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== Oo ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && Go(e.ssContent),
		ssFallback: e.ssFallback && Go(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && Bi(u, c.clone(u)), u;
}
function Ko(e = " ", t = 0) {
	return Ho(ko, null, e, t);
}
function qo(e) {
	return e == null || typeof e == "boolean" ? Ho(Ao) : F(e) ? Ho(Oo, null, e.slice()) : Lo(e) ? Jo(e) : Ho(ko, null, String(e));
}
function Jo(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Go(e);
}
function Yo(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (F(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Yo(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !Za(t) ? t._ctx = xi : r === 3 && xi && (xi.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (I(t)) {
		if (r & 65) {
			Yo(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: xi
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Ko(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function Xo(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = Jt([t.class, r.class]));
		else if (e === "style") t.style = Ut([t.style, r.style]);
		else if (vt(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(F(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !yt(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Zo(e, t, n, r = null) {
	Hr(e, t, 7, [n, r]);
}
var Qo = /* @__PURE__ */ Ma(), $o = 0;
function es() {
	return $o;
}
function ts(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || Qo, a = {
		uid: $o++,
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
		scope: new an(!0),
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
		propsOptions: ro(r, i),
		emitsOptions: za(r, i),
		emit: null,
		emitted: null,
		propsDefaults: j,
		inheritAttrs: r.inheritAttrs,
		ctx: j,
		data: j,
		props: j,
		attrs: j,
		slots: j,
		refs: j,
		setupState: j,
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = La.bind(null, a), e.ce && e.ce(a), a;
}
var $ = null, ns = () => $ || xi, rs, is;
{
	let e = Ht(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	rs = t("__VUE_INSTANCE_SETTERS__", (e) => $ = e), is = t("__VUE_SSR_SETTERS__", (e) => cs = e);
}
var as = (e) => {
	let t = $;
	return rs(e), e.scope.on(), () => {
		e.scope.off(), rs(t);
	};
}, os = () => {
	$ && $.scope.off(), rs(null);
};
function ss(e) {
	return e.vnode.shapeFlag & 4;
}
var cs = !1;
function ls(e, t = !1, n = !1) {
	t && is(t);
	let { props: r, children: i } = e.vnode, a = ss(e);
	Qa(e, r, a, t), fo(e, i, n || t);
	let o = a ? us(e, t) : void 0;
	return t && is(!1), o;
}
function us(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ga);
	let { setup: r } = n;
	if (r) {
		wn();
		let n = e.setupContext = r.length > 1 ? hs(e) : null, i = as(e), a = Vr(r, e, 0, [e.props, n]), o = Et(a);
		if (Tn(), i(), (o || e.sp) && !Ji(e) && Ui(e), o) {
			if (a.then(os, os), t) return a.then((n) => {
				is(!0);
				try {
					ds(e, n, t);
				} finally {
					is(!1);
				}
			}).catch((t) => {
				Ur(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else ds(e, a, t);
	} else fs(e, t);
}
function ds(e, t, n) {
	I(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : R(t) && (__VUE_PROD_DEVTOOLS__ && (e.devtoolsRawSetupState = t), e.setupState = Mr(t)), fs(e, n);
}
function fs(e, t, n) {
	let r = e.type;
	if (e.render ||= r.render || _t, __VUE_OPTIONS_API__) {
		let t = as(e);
		wn();
		try {
			ya(e);
		} finally {
			Tn(), t();
		}
	}
}
var ps = /* @__PURE__ */ Symbol(), ms = { get(e, t) {
	return K(e, "get", ""), t === ps ? e : e[t];
} };
function hs(e) {
	return {
		attrs: new Proxy(e.attrs, ms),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function gs(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Mr(Cr(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in ma) return ma[n](e);
		},
		has(e, t) {
			return t in e || t in ma;
		}
	}) : e.proxy;
}
function _s(e) {
	return I(e) && "__vccOpts" in e;
}
var vs = (e, t) => /* @__PURE__ */ Pr(e, t, cs);
function ys(e, t, n) {
	try {
		Io(-1);
		let r = arguments.length;
		return r === 2 ? R(t) && !F(t) ? Lo(t) ? Ho(e, null, [t]) : Ho(e, t) : Ho(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && Lo(n) && (n = [n]), Ho(e, t, n));
	} finally {
		Io(1);
	}
}
var bs = "3.5.47", xs = void 0, Ss = typeof window < "u" && window.trustedTypes;
if (Ss) try {
	xs = /* @__PURE__ */ Ss.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Cs = xs ? (e) => xs.createHTML(e) : (e) => e, ws = "http://www.w3.org/2000/svg", Ts = "http://www.w3.org/1998/Math/MathML", Es = typeof document < "u" ? document : null, Ds = Es && /* @__PURE__ */ Es.createElement("template"), Os = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? Es.createElementNS(ws, e) : t === "mathml" ? Es.createElementNS(Ts, e) : n ? Es.createElement(e, { is: n }) : Es.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => Es.createTextNode(e),
	createComment: (e) => Es.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => Es.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			Ds.innerHTML = Cs(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Ds.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, ks = /* @__PURE__ */ Symbol("_vtc");
function As(e, t, n) {
	let r = e[ks];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var js = /* @__PURE__ */ Symbol("_vod"), Ms = /* @__PURE__ */ Symbol("_vsh"), Ns = /* @__PURE__ */ Symbol(""), Ps = /(?:^|;)\s*display\s*:/;
function Fs(e, t, n) {
	let r = e.style, i = L(n), a = !1;
	if (n && !i) {
		if (t) {
			if (L(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Ls(r, t, "");
			}
			else for (let e in t) n[e] ?? Ls(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Ls(r, i, "") : Vs(e, i, !L(t) && t ? t[i] : void 0, o) || Ls(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Ns];
			e && (n += ";" + e), r.cssText = n, a = Ps.test(n);
		}
	} else t && e.removeAttribute("style");
	js in e && (i && t === n || (e[js] = a ? r.display : ""), e[Ms] && (r.display = "none"));
}
var Is = /\s*!important$/;
function Ls(e, t, n) {
	if (F(n)) n.forEach((n) => Ls(e, t, n));
	else if (n ??= "", t.startsWith("--")) Is.test(n) ? e.setProperty(t, n.replace(Is, ""), "important") : e.setProperty(t, n);
	else {
		let r = Bs(e, t);
		Is.test(n) ? e.setProperty(It(r), n.replace(Is, ""), "important") : e[r] = n;
	}
}
var Rs = [
	"Webkit",
	"Moz",
	"ms"
], zs = {};
function Bs(e, t) {
	let n = zs[t];
	if (n) return n;
	let r = Ft(t);
	if (r !== "filter" && r in e) return zs[t] = r;
	r = V(r);
	for (let n = 0; n < Rs.length; n++) {
		let i = Rs[n] + r;
		if (i in e) return zs[t] = i;
	}
	return t;
}
function Vs(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && L(r) && n === r;
}
var Hs = "http://www.w3.org/1999/xlink";
function Us(e, t, n, r, i, a = Xt(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Hs, t.slice(6, t.length)) : e.setAttributeNS(Hs, t, n) : n == null || a && !Zt(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : Tt(n) ? String(n) : n);
}
function Ws(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Cs(n) : n);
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
		r === "boolean" ? n = Zt(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Gs(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Ks(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var qs = /* @__PURE__ */ Symbol("_vei");
function Js(e, t, n, r, i = null) {
	let a = e[qs] || (e[qs] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Zs(t);
		r ? Gs(e, n, a[t] = tc(r, i), s) : o && (Ks(e, n, o, s), a[t] = void 0);
	}
}
var Ys = /(Once|Passive|Capture)$/, Xs = /^on:?(?:Once|Passive|Capture)$/;
function Zs(e) {
	let t, n;
	for (; (n = e.match(Ys)) && !Xs.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : It(e.slice(2)), t];
}
var Qs = 0, $s = /* @__PURE__ */ Promise.resolve(), ec = () => Qs ||= ($s.then(() => Qs = 0), Date.now());
function tc(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (F(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && Hr(e, t, 5, a);
			}
		} else Hr(r, t, 5, [e]);
	};
	return n.value = e, n.attached = ec(), n;
}
var nc = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, rc = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? As(e, r, o) : t === "style" ? Fs(e, n, r) : vt(t) ? yt(t) || Js(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : ic(e, t, r, o)) ? (Ws(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Us(e, t, r, o, a, t !== "value")) : e._isVueCE && (ac(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !L(r))) ? Ws(e, Ft(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Us(e, t, r, o));
};
function ic(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && nc(t) && I(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return nc(t) && L(n) ? !1 : t in e;
}
function ac(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = Ft(t);
	return Array.isArray(n) ? n.some((e) => Ft(e) === r) : Object.keys(n).some((e) => Ft(e) === r);
}
var oc = /* @__PURE__ */ N({ patchProp: rc }, Os), sc;
function cc() {
	return sc ||= ho(oc);
}
var lc = ((...e) => {
	let t = cc().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = dc(e);
		if (!r) return;
		let i = t._component;
		I(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, uc(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function uc(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function dc(e) {
	return L(e) ? document.querySelector(e) : e;
}
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function fc(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = fc(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function pc() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = fc(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/@floating-ui+utils@0.2.12/node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var mc = Math.min, hc = Math.max, gc = Math.round, _c = Math.floor, vc = (e) => ({
	x: e,
	y: e
}), yc = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function bc(e, t, n) {
	return hc(e, mc(t, n));
}
function xc(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function Sc(e) {
	return e.split("-")[0];
}
function Cc(e) {
	return e.split("-")[1];
}
function wc(e) {
	return e === "x" ? "y" : "x";
}
function Tc(e) {
	return e === "y" ? "height" : "width";
}
function Ec(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function Dc(e) {
	return wc(Ec(e));
}
function Oc(e, t, n) {
	n === void 0 && (n = !1);
	let r = Cc(e), i = Dc(e), a = Tc(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = Lc(o)), [o, Lc(o)];
}
function kc(e) {
	let t = Lc(e);
	return [
		Ac(e),
		t,
		Ac(t)
	];
}
function Ac(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var jc = ["left", "right"], Mc = ["right", "left"], Nc = ["top", "bottom"], Pc = ["bottom", "top"];
function Fc(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? Mc : jc : t ? jc : Mc;
		case "left":
		case "right": return t ? Nc : Pc;
		default: return [];
	}
}
function Ic(e, t, n, r) {
	let i = Cc(e), a = Fc(Sc(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(Ac)))), a;
}
function Lc(e) {
	let t = Sc(e);
	return yc[t] + e.slice(t.length);
}
function Rc(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function zc(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : Rc(e);
}
function Bc(e) {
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
function Vc(e, t, n) {
	let { reference: r, floating: i } = e, a = Ec(t), o = Dc(t), s = Tc(o), c = Sc(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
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
	let m = Cc(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function Hc(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = xc(t, e), p = zc(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = Bc(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = Bc(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var Uc = 50, Wc = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: Hc
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = Vc(l, r, c), f = r, p = 0, m = {};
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
		}, x && p < Uc && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = Vc(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, Gc = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = xc(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = Sc(r), _ = Ec(o), v = Sc(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [Lc(o)] : kc(o)), x = p !== "none";
			!d && x && b.push(...Ic(o, m, p, y));
			let ee = [o, ...b], te = await s.detectOverflow(t, h), ne = [], S = i.flip?.overflows || [];
			if (l && ne.push(te[g]), u) {
				let e = Oc(r, a, y);
				ne.push(te[e[0]], te[e[1]]);
			}
			if (S = [...S, {
				placement: r,
				overflows: ne
			}], !ne.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = ee[e];
				if (t && (u !== "alignment" || _ === Ec(t) || S.every((e) => Ec(e.placement) !== _ || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: S
					},
					reset: { placement: t }
				};
				let n = S.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = S.filter((e) => {
							if (x) {
								let t = Ec(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement": n = o;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, Kc = /*#__PURE__*/ new Set(["left", "top"]);
async function qc(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = Sc(n), s = Cc(n), c = Ec(n) === "y", l = Kc.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = xc(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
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
var Jc = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await qc(t, e);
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
}, Yc = function(e) {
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
			} }, ...l } = xc(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = Ec(i), p = wc(f), m = u[p], h = u[f], g = (e, t) => bc(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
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
function Xc() {
	return typeof window < "u";
}
function Zc(e) {
	return el(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Qc(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function $c(e) {
	return ((el(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function el(e) {
	return Xc() ? e instanceof Node || e instanceof Qc(e).Node : !1;
}
function tl(e) {
	return Xc() ? e instanceof Element || e instanceof Qc(e).Element : !1;
}
function nl(e) {
	return Xc() ? e instanceof HTMLElement || e instanceof Qc(e).HTMLElement : !1;
}
function rl(e) {
	return !Xc() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Qc(e).ShadowRoot;
}
function il(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = hl(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function al(e) {
	return /^(table|td|th)$/.test(Zc(e));
}
function ol(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var sl = /transform|translate|scale|rotate|perspective|filter/, cl = /paint|layout|strict|content/, ll = (e) => !!e && e !== "none", ul;
function dl(e) {
	let t = tl(e) ? hl(e) : e;
	return ll(t.transform) || ll(t.translate) || ll(t.scale) || ll(t.rotate) || ll(t.perspective) || !pl() && (ll(t.backdropFilter) || ll(t.filter)) || sl.test(t.willChange || "") || cl.test(t.contain || "");
}
function fl(e) {
	let t = _l(e);
	for (; nl(t) && !ml(t);) {
		if (dl(t)) return t;
		if (ol(t)) return null;
		t = _l(t);
	}
	return null;
}
function pl() {
	return ul ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), ul;
}
function ml(e) {
	return /^(html|body|#document)$/.test(Zc(e));
}
function hl(e) {
	return Qc(e).getComputedStyle(e);
}
function gl(e) {
	return tl(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function _l(e) {
	if (Zc(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || rl(e) && e.host || $c(e);
	return rl(t) ? t.host : t;
}
function vl(e) {
	let t = _l(e);
	return ml(t) ? (e.ownerDocument || e).body : nl(t) && il(t) ? t : vl(t);
}
function yl(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = vl(e), i = r === e.ownerDocument?.body, a = Qc(r);
	if (i) {
		let e = bl(a);
		return t.concat(a, a.visualViewport || [], il(r) ? r : [], e && n ? yl(e) : []);
	}
	return t.concat(r, yl(r, [], n));
}
function bl(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// node_modules/.pnpm/@floating-ui+dom@1.8.0/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function xl(e) {
	let t = hl(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = nl(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = gc(n) !== a || gc(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function Sl(e) {
	return tl(e) ? e : e.contextElement;
}
function Cl(e) {
	let t = Sl(e);
	if (!nl(t)) return vc(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = xl(t), o = (a ? gc(n.width) : n.width) / r, s = (a ? gc(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var wl = /*#__PURE__*/ vc(0);
function Tl(e) {
	let t = Qc(e);
	return !pl() || !t.visualViewport ? wl : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function El(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === Qc(e);
}
function Dl(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = Sl(e), o = vc(1);
	t && (r ? tl(r) && (o = Cl(r)) : o = Cl(e));
	let s = El(a, n, r) ? Tl(a) : vc(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = Qc(a), t = tl(r) ? Qc(r) : r, n = e, i = bl(n);
		for (; i && t !== n;) {
			let e = Cl(i), t = i.getBoundingClientRect(), r = hl(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = Qc(i), i = bl(n);
		}
	}
	return Bc({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function Ol(e, t) {
	let n = gl(e).scrollLeft;
	return t ? t.left + n : Dl($c(e)).left + n;
}
function kl(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - Ol(e, n),
		y: n.top + t.scrollTop
	};
}
function Al(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = $c(r), s = t ? ol(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = vc(1), u = vc(0), d = nl(r);
	if ((d || !a) && ((Zc(r) !== "body" || il(o)) && (c = gl(r)), d)) {
		let e = Dl(r);
		l = Cl(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? kl(o, c) : vc(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function jl(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Ml(e) {
	let t = gl(e), n = e.ownerDocument.body, r = hc(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = hc(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + Ol(e), o = -t.scrollTop;
	return hl(n).direction === "rtl" && (a += hc(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var Nl = 25;
function Pl(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = Qc(e), a = $c(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !pl() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (Ol(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= Nl && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function Fl(e, t) {
	let n = Dl(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = Cl(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function Il(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = Pl(e, n, t);
	else if (t === "document") r = Ml($c(e));
	else if (tl(t)) r = Fl(t, n);
	else {
		let n = Tl(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return Bc(r);
}
function Ll(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = yl(e, [], !1).filter((e) => tl(e) && Zc(e) !== "body"), i = null, a = hl(e).position === "fixed", o = a ? _l(e) : e;
	for (; tl(o) && !ml(o);) {
		let e = hl(o), t = dl(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = _l(o);
	}
	return t.set(e, r), r;
}
function Rl(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? ol(t) ? [] : Ll(t, this._c) : [].concat(n), r], o = Il(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = Il(t, a[e], i);
		s = hc(n.top, s), c = mc(n.right, c), l = mc(n.bottom, l), u = hc(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function zl(e) {
	let { width: t, height: n } = xl(e);
	return {
		width: t,
		height: n
	};
}
function Bl(e, t, n) {
	let r = nl(t), i = $c(t), a = n === "fixed", o = Dl(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = vc(0);
	if ((r || !a) && ((Zc(t) !== "body" || il(i)) && (s = gl(t)), r)) {
		let e = Dl(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = Ol(i));
	let l = i && !r && !a ? kl(i, s) : vc(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function Vl(e) {
	return hl(e).position === "static";
}
function Hl(e, t) {
	if (!nl(e) || hl(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return $c(e) === n && (n = n.ownerDocument.body), n;
}
function Ul(e, t) {
	let n = Qc(e);
	if (ol(e)) return n;
	if (!nl(e)) {
		let t = _l(e);
		for (; t && !ml(t);) {
			if (tl(t) && !Vl(t)) return t;
			t = _l(t);
		}
		return n;
	}
	let r = Hl(e, t);
	for (; r && al(r) && Vl(r);) r = Hl(r, t);
	return r && ml(r) && Vl(r) && !dl(r) ? n : r || fl(e) || n;
}
var Wl = async function(e) {
	let t = this.getOffsetParent || Ul, n = await (0, this.getDimensions)(e.floating);
	return {
		reference: Bl(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: n.width,
			height: n.height
		}
	};
};
function Gl(e) {
	return hl(e).direction === "rtl";
}
var Kl = {
	convertOffsetParentRelativeRectToViewportRelativeRect: Al,
	getDocumentElement: $c,
	getClippingRect: Rl,
	getOffsetParent: Ul,
	getElementRects: Wl,
	getClientRects: jl,
	getDimensions: zl,
	getScale: Cl,
	isElement: tl,
	isRTL: Gl
};
function ql(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Jl(e, t, n) {
	let r = null, i, a = $c(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = _c(d), h = _c(a.clientWidth - (u + f)), g = _c(a.clientHeight - (d + p)), _ = _c(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: hc(0, mc(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!ql(l, e.getBoundingClientRect())) return s();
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
	let c = Qc(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function Yl(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = Sl(e), u = i || a ? [...l ? yl(l) : [], ...t ? yl(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? Jl(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? Dl(e) : null;
	c && g();
	function g() {
		let t = Dl(e);
		h && !ql(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var Xl = Jc, Zl = Yc, Ql = Gc, $l = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...Kl,
		...i.platform,
		_c: r
	};
	return Wc(e, t, {
		...i,
		platform: a
	});
};
export { Er as _, Zl as a, Oo as c, ys as d, Zr as f, Ai as g, ji as h, Xl as i, vs as l, sa as m, $l as n, pc as o, ra as p, Ql as r, lc as s, Yl as t, Hi as u, Dr as v, A as y };
