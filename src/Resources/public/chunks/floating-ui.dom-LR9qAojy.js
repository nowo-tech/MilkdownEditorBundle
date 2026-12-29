// node_modules/.pnpm/dompurify@3.5.2/node_modules/dompurify/dist/purify.es.mjs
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
				if (!c && (o = n.return) != null && (o = o.call(n), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function r(e, t) {
	return n(e, t) || i(e, t) || function() {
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
var o = Object.entries, s = Object.keys, c = Object.setPrototypeOf, l = Object.getPrototypeOf, u = Object.getOwnPropertyDescriptor, d = Object.freeze, f = Object.seal, p = Object.create, m = Reflect.apply, h = Reflect.construct, g = {
	element: 1,
	text: 3,
	processingInstruction: 7,
	comment: 8,
	document: 9,
	documentFragment: 11
}, _ = A(Array.prototype.forEach), v = A(Array.prototype.lastIndexOf), y = A(Array.prototype.pop), b = A(Array.prototype.push), x = A(Array.prototype.slice), ee = A(Array.prototype.splice), S = Array.isArray, te = j(Set), ne = A(Set.prototype.add), C = A(Set.prototype.has), re = A(Set.prototype.delete), ie = j(Map), ae = A(Map.prototype.get), oe = A(Map.prototype.set), w = A(String.prototype.toLowerCase), se = A(String.prototype.toString), ce = A(String.prototype.match), le = A(String.prototype.replace), T = A(String.prototype.indexOf), ue = A(String.prototype.trim), E = A(Number.prototype.toString), de = A(Boolean.prototype.toString), fe = typeof BigInt > "u" ? null : A(BigInt.prototype.toString), pe = typeof Symbol > "u" ? null : A(Symbol.prototype.toString), D = A(Object.prototype.hasOwnProperty), O = A(Object.prototype.toString), me = RegExp.prototype.test, k = function(e, t) {
	return e instanceof RegExp && (e.lastIndex = 0), m(me, e, [t]);
}, he = j(TypeError);
function A(e) {
	return function(t) {
		return m(e, t, [...arguments].slice(1));
	};
}
function j(e) {
	return function() {
		return h(e, [...arguments]);
	};
}
function M(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : w;
	if (c(e, null), !S(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		e[typeof i == "string" ? n(i) : i] = !0;
	}
	return e;
}
function ge(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) t[n] = D(e, n) ? e[n] : null;
	return t;
}
function _e(e) {
	let t = p(null);
	for (let i of o(e)) {
		var n = r(i, 2);
		let e = n[0], a = n[1];
		t[e] = S(a) ? ge(a) : a && typeof a == "object" && a.constructor === Object ? _e(a) : a;
	}
	return t;
}
function et(e) {
	let t = p(null), n = s(e), r = n.length;
	for (; r--;) t[n[r]] = e[n[r]];
	return t;
}
function tt(e) {
	switch (typeof e) {
		case "string": return e;
		case "number": return E(e);
		case "boolean": return de(e);
		case "bigint": return fe ? fe(e) : "0";
		case "symbol": return pe ? pe(e) : "Symbol()";
		case "undefined": return O(e);
		case "function":
		case "object": {
			if (e === null) return O(e);
			let t = e, n = nt(t, "toString");
			if (typeof n == "function") {
				let e = n(t);
				return typeof e == "string" ? e : O(e);
			}
			return O(e);
		}
		default: return O(e);
	}
}
function nt(e, t) {
	for (; e !== null;) {
		let n = u(e, t);
		if (n) {
			if (n.get) return A(n.get);
			if (typeof n.value == "function") return A(n.value);
		}
		e = l(e);
	}
	return function() {
		return null;
	};
}
function rt(e, t) {
	for (; e !== null;) {
		let n = u(e, t);
		if (n) return n.get ? A(n.get) : null;
		e = l(e);
	}
	return null;
}
function it(e) {
	if (!e) return !1;
	try {
		return k(e, ""), !0;
	} catch {
		return !1;
	}
}
var at = d(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), ot = d(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), st = d([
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
]), ct = d([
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
]), lt = d(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), ut = d([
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
	"none"
]), dt = d(["#text"]), ft = d(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), pt = d(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), mt = d(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), ht = d([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), gt = f(/{{[\w\W]*|^[\w\W]*}}/g), _t = f(/<%[\w\W]*|^[\w\W]*%>/g), en = f(/\${[\w\W]*/g), tn = f(/{{|}}|\${|<%|%>/), nn = f(/[{}%$<]+$/g), rn = f(/[^\t\n\f\r ]/), an = f(/\u0000/g), on = f(/^data-[\-\w.\u00B7-\uFFFF]+$/), sn = f(/^aria-[\-\w]+$/), cn = f(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), ln = f(/^(?:\w+script|data):/i), un = f(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), dn = f(/^html$/i), fn = f(/^[a-z][.\w]*(-[.\w]+)+$/i), pn = f(/<[/\w!]/g), mn = f(/<[/\w]/g), hn = f(/<[/\w]|^-?>|--!?>|<!-$/g), gn = f(/<\/no(script|embed|frames)/i), _n = f(/\/>/i), er = f(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), tr = f(/^[\r\n\t ]+/);
function nr(e) {
	let t = e.getAttributes, n = e.getChildNodes, r = e.getParentNode, i = e.getShadowRoot, a = e.removeChild, o = e.MutationObserver, s = e.readNodeType, c = e.readNodeName, l = e.isDocumentFragment, u = e.stripAttributeNode, d = e.isPatchLinkageAttribute, f = e.transformCase, p = e.isAllowedAttribute, m = e.isSafeForXml, h = e.getRemoved, v = e.createNodeIterator, y = e.sanitizeNode, ee = e.runShadowNodeHooks, S = null, w = null, se = function() {
		return {
			visitedNodes: S,
			returnCounts: w
		};
	}, ce = function() {
		S = te(), w = ie();
	}, le = function(e) {
		S = e.visitedNodes, w = e.returnCounts;
	}, T = function(e, t) {
		let r = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], a = [e];
		for (; a.length > 0;) {
			let e = a.pop();
			if (t(e) === !1) continue;
			if (r && s(e) === g.element) {
				let t = i(e);
				l(t) && a.push(t);
			}
			let o = n(e);
			if (o) for (let e = o.length - 1; e >= 0; --e) a.push(o[e]);
		}
	}, ue = function(e, n) {
		let r = t(e);
		if (r) for (let t = r.length - 1; t >= 0; --t) {
			let i = r[t], a = i && i.name;
			typeof a == "string" && !(n && p(a)) && u(e, i, a);
		}
	}, E = function(e) {
		T(e, (e) => {
			s(e) === g.element && ue(e, !0);
		});
	}, de = function(e) {
		E(e);
		let t = n(e);
		t && _(x(t), (t) => {
			try {
				a(e, t);
			} catch {}
		}), s(e) === g.element && ue(e, !1);
	}, fe = function(e) {
		let t = [];
		return T(e, (e) => {
			t.push(e);
		}, !0), t;
	}, pe = function(e) {
		let t = null;
		return o && _(e, (e) => {
			s(e) === g.element && f(c(e)) === "selectedcontent" && (t ||= new o(() => void 0)).observe(e, { childList: !0 });
		}), t;
	}, D = function(e) {
		_(e.takeRecords(), (e) => {
			_(e.addedNodes, E), _(e.removedNodes, E);
		}), e.disconnect();
	}, O = function(e, t) {
		let n = te();
		_(fe(e), (e) => {
			s(e) === g.element && ne(n, e);
		}), _(t, (e) => {
			s(e) === g.element && !C(n, e) && ue(e, !0);
		});
	}, me = function(e, t) {
		let n = !1;
		return _(h(), (t) => {
			t.element && (n ||= t.element === e, E(t.element));
		}), O(e, t), n;
	}, A = function(e, t) {
		de(e), me(e, t);
	}, j = "the tree kept changing during in-place sanitization; refusing to return it", M = function(e) {
		if (!S) return;
		ne(S, e);
		let t = ae(w, e);
		if (t !== void 0) {
			if (t >= 8) throw he(j);
			oe(w, e, t + 1);
		}
	}, ge = function(e) {
		S && (re(S, e), ae(w, e) === void 0 && oe(w, e, 0));
	}, _e = function(e, t, n, r) {
		let i = v(e), a;
		for (; a = i.nextNode();) C(r, a) && !C(S, a) && (t && ee(a), y(a, n));
	};
	return {
		saveTracking: se,
		startTracking: ce,
		restoreTracking: le,
		markVisited: M,
		unmarkVisited: ge,
		neutralizeSubtree: E,
		neutralizePatchLinkage: function(e) {
			m() && T(e, (t) => {
				let n = s(t);
				if (n === g.processingInstruction || n === g.comment && k(mn, t.data)) {
					let n = t === e ? null : r(t);
					return n && (b(h(), { element: t }), a(n, t)), !1;
				}
				if (n === g.element) {
					let e = t, n = f(c(t));
					try {
						e.hasAttribute && e.hasAttribute("patchsrc") && e.removeAttribute("patchsrc"), e.hasAttribute && e.hasAttribute("for") && d("for", n) && e.removeAttribute("for");
					} catch {}
				}
				return !0;
			});
		},
		collectLiveNodes: fe,
		observeMirrorTargets: pe,
		neutralizeMirrorCopies: D,
		sanitizeUnvisitedNodes: function(e, t) {
			let n = S, r = null, i = () => (r || (r = te(), _(t, (e) => {
				ne(r, e);
			})), r);
			for (let t = 0;; t++) {
				let r = fe(e), a = [e], o = !1;
				if (_(r, (e) => {
					s(e) === g.documentFragment ? b(a, e) : !o && !C(n, e) && (o = C(i(), e));
				}), !o) return;
				if (t >= 8) throw he(j);
				_(a, (t, n) => {
					_e(t, n > 0, e, i());
				});
			}
		},
		neutralizeDiscarded: me,
		failClosed: A
	};
}
var rr = d(M({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
])), ir = d(M({}, ["textarea", "title"])), ar = d(M({}, [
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
])), or = function() {
	return typeof window > "u" ? null : window;
}, sr = function(e, t) {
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
}, cr = function() {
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
}, lr = function(e, t, n, r) {
	return D(e, t) && S(e[t]) ? M(r.base ? et(r.base) : {}, e[t], r.transform) : n;
}, ur = function(e, t, n) {
	let r = D(e, t) ? e[t] : void 0;
	return r && typeof r == "object" ? _e(r) : n;
};
function dr() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : or(), t = (e) => dr(e);
	if (t.version = "3.5.2", t.removed = [], !e || !e.document || e.document.nodeType !== g.document || !e.Element) return t.isSupported = !1, t;
	let n = e.document, r = n, i = e.HTMLTemplateElement, a = e.Node, o = e.Element, s = e.NodeFilter, c = e.DOMParser, l = e.MutationObserver, u = e.trustedTypes, m = o.prototype, h = nt(m, "removeChild"), re = nt(m, "removeAttributeNode"), ie = nt(m, "nextSibling"), ae = nt(m, "closest"), oe = nt(m, "childNodes"), E = nt(m, "parentNode"), de = nt(m, "shadowRoot"), fe = nt(m, "attributes"), pe = a && a.prototype ? nt(a.prototype, "nodeType") : null, O = a && a.prototype ? nt(a.prototype, "nodeName") : null, me = a && a.prototype ? nt(a.prototype, "ownerDocument") : null, A = function(e) {
		return pe ? pe(e) : e.nodeType;
	}, j = function(e) {
		return O ? O(e) : e.nodeName;
	}, ge = r.currentScript, mn = ge && O && w(O(ge)) === "script" ? ge : null, fr = rt(m, "namespaceURI"), pr = function(e) {
		return fr ? fr(e) : e.namespaceURI;
	}, N = function(e) {
		return A(e) === g.element ? fe(e) : null;
	};
	if (typeof i == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let P, F = "", mr, hr = !1, gr = 0, I = function() {
		if (gr > 0) throw he("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, _r = function(e, t) {
		I(), gr++;
		try {
			return P[e](t);
		} finally {
			gr--;
		}
	}, ei = function(e) {
		return _r("createHTML", e);
	}, L = function(e) {
		return _r("createScriptURL", e);
	}, R = function(e) {
		return P && ha ? ei(e) : e;
	}, ti = function() {
		return hr ||= (mr = sr(u, mn), !0), mr;
	}, ni = n, ri = ni.implementation, z = ni.createNodeIterator, B = ni.createDocumentFragment, ii = ni.getElementsByTagName, V = r.importNode, H = cr();
	t.isSupported = !!ri && typeof ri.createDocument == "function";
	let ai = gt, oi = _t, si = en, ci = on, li = sn, ui = ln, di = un, fi = fn, pi = cn, U = null, mi = M({}, [
		...at,
		...ot,
		...st,
		...lt,
		...dt
	]), W = null, hi = M({}, [
		...ft,
		...pt,
		...mt,
		...ht
	]), gi = null, G = null, _i = null, ea = null, ta = null, na = !0, ra = !0, ia = !1, aa = !0, oa = !1, sa = !0, ca = !1, la = !1, ua = null, da = null, fa = !1, pa = !1, ma = !1, ha = !1, ga = !0, _a = !1, eo = "user-content-", K = !0, to = !1, no = null, ro = !1, q = null, io = M({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), ao = null, oo = M({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), so = null, co = M({}, [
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
	]), lo = "http://www.w3.org/1998/Math/MathML", uo = "http://www.w3.org/2000/svg", fo = "http://www.w3.org/1999/xhtml", po = fo, mo = null, ho = M({}, [
		lo,
		uo,
		fo
	], se), go = d(M({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	])), _o = null, es = d(M({}, ["annotation-xml"])), ts = null, ns = d(p(null)), rs = M({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), J = null, is = ["application/xhtml+xml", "text/html"], Y = null, as = null, os = null, ss = n.createElement("form"), cs = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, ls = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		e && typeof e == "object" || (e = {}), e = _e(e), J = is.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, Y = J === "application/xhtml+xml" ? se : w, U = lr(e, "ALLOWED_TAGS", mi, { transform: Y }), W = lr(e, "ALLOWED_ATTR", hi, { transform: Y }), mo = lr(e, "ALLOWED_NAMESPACES", ho, { transform: se }), so = lr(e, "ADD_URI_SAFE_ATTR", co, {
			transform: Y,
			base: co
		}), ao = lr(e, "ADD_DATA_URI_TAGS", oo, {
			transform: Y,
			base: oo
		}), q = lr(e, "FORBID_CONTENTS", io, { transform: Y }), G = lr(e, "FORBID_TAGS", p(null), { transform: Y }), _i = lr(e, "FORBID_ATTR", p(null), { transform: Y }), ro = D(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? _e(e.USE_PROFILES) : e.USE_PROFILES : !1, na = e.ALLOW_ARIA_ATTR !== !1, ra = e.ALLOW_DATA_ATTR !== !1, ia = e.ALLOW_UNKNOWN_PROTOCOLS || !1, aa = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, oa = e.SAFE_FOR_TEMPLATES || !1, sa = e.SAFE_FOR_XML !== !1, ca = e.WHOLE_DOCUMENT || !1, pa = e.RETURN_DOM || !1, ma = e.RETURN_DOM_FRAGMENT || !1, ha = e.RETURN_TRUSTED_TYPE || !1, fa = e.FORCE_BODY || !1, ga = e.SANITIZE_DOM !== !1, _a = e.SANITIZE_NAMED_PROPS || !1, K = e.KEEP_CONTENT !== !1, to = e.IN_PLACE || !1, pi = it(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : cn, po = typeof e.NAMESPACE == "string" ? e.NAMESPACE : fo, _o = ur(e, "MATHML_TEXT_INTEGRATION_POINTS", go), ts = ur(e, "HTML_INTEGRATION_POINTS", es);
		let t = ur(e, "CUSTOM_ELEMENT_HANDLING", ns);
		if (gi = p(null), D(t, "tagNameCheck") && cs(t.tagNameCheck) && (gi.tagNameCheck = t.tagNameCheck), D(t, "attributeNameCheck") && cs(t.attributeNameCheck) && (gi.attributeNameCheck = t.attributeNameCheck), D(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (gi.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), f(gi), oa && (ra = !1), ma && (pa = !0), ro && ((D(e, "ALLOWED_TAGS") || D(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), U = M({}, dt), W = p(null), ro.html === !0 && (M(U, at), M(W, ft)), ro.svg === !0 && (M(U, ot), M(W, pt), M(W, ht)), ro.svgFilters === !0 && (M(U, st), M(W, pt), M(W, ht)), ro.mathMl === !0 && (M(U, lt), M(W, mt), M(W, ht))), ea = null, ta = null, D(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? ea = e.ADD_TAGS : S(e.ADD_TAGS) && (U === mi && (U = et(U)), M(U, e.ADD_TAGS, Y))), D(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? ta = e.ADD_ATTR : S(e.ADD_ATTR) && (W === hi && (W = et(W)), M(W, e.ADD_ATTR, Y))), D(e, "ADD_FORBID_CONTENTS") && S(e.ADD_FORBID_CONTENTS) && (q === io && (q = et(q)), M(q, e.ADD_FORBID_CONTENTS, Y)), K && (U["#text"] = !0), ca && M(U, [
			"html",
			"head",
			"body"
		]), U.table && (U.tbody = !0, delete G.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw he("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw he("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = P;
			P = e.TRUSTED_TYPES_POLICY;
			try {
				F = ei("");
			} catch (e) {
				throw P = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (P = void 0, F = "") : (P === void 0 && (P = ti()), P && typeof F == "string" && (F = ei("")));
		as = d(e);
	}, us = M({}, [
		...ot,
		...st,
		...ct
	]), ds = M({}, [...lt, ...ut]), X = function(e, t, n) {
		return t === fo ? e === "svg" : t === lo ? e === "svg" && (n === "annotation-xml" || _o[n]) : !!us[e];
	}, fs = function(e, t, n) {
		return t === fo ? e === "math" : t === uo ? e === "math" && ts[n] : !!ds[e];
	}, ps = function(e, t, n) {
		return t === uo && !ts[n] || t === lo && !_o[n] ? !1 : !ds[e] && (rs[e] || !us[e]);
	}, ms = function(e) {
		let t = pr(e), n = w(j(e)), r = E(e), i = po, a = "template";
		return r && A(r) === g.element && (i = pr(r), a = w(j(r))), mo[t] ? t === uo ? X(n, i, a) : t === lo ? fs(n, i, a) : t === fo ? ps(n, i, a) : J === "application/xhtml+xml" : !1;
	}, hs = function(e) {
		b(t.removed, { element: e }), Z.unmarkVisited(e);
		let n = e ? E(e) : null;
		if (!n) throw he("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		h(n, e);
	}, gs = function(e, t, n) {
		try {
			re(e, t);
		} catch {
			try {
				e.removeAttribute(n);
			} catch {}
		}
	}, _s = function(e, n, r) {
		if (!r) try {
			r = n.getAttributeNode(e);
		} catch {
			r = null;
		}
		if (b(t.removed, {
			attribute: r || null,
			from: n
		}), r) gs(n, r, e);
		else try {
			n.removeAttribute(e);
		} catch {}
		if (e === "is") {
			if (pa || ma) try {
				hs(n);
			} catch {}
			else try {
				n.setAttribute(e, "");
			} catch {}
		}
	}, ec = function(e, t) {
		return sa ? e === "patchsrc" || e === "for" && t !== "label" && t !== "output" : !1;
	}, Z = nr({
		getAttributes: fe,
		getChildNodes: oe,
		getParentNode: E,
		getShadowRoot: de,
		removeChild: h,
		MutationObserver: l,
		readNodeType: A,
		readNodeName: j,
		isDocumentFragment: (e) => pc(e),
		stripAttributeNode: gs,
		isPatchLinkageAttribute: ec,
		transformCase: (e) => Y(e),
		isAllowedAttribute: (e) => !!W[Y(e)],
		isSafeForXml: () => sa,
		getRemoved: () => t.removed,
		createNodeIterator: (e) => rc(e),
		sanitizeNode(e, t) {
			fl(e, t);
		},
		runShadowNodeHooks(e) {
			hc(H.uponSanitizeShadowNode, e, null);
		}
	}), tc = function(e) {
		let t = oe(e)[0];
		t && w(j(t)) === "remove" && hs(t);
	}, nc = function(e) {
		let t = null, r = null;
		if (fa) e = "<remove></remove>" + e;
		else {
			let t = ce(e, tr);
			r = t && t[0];
		}
		J === "application/xhtml+xml" && po === fo && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = P ? ei(e) : e;
		if (po === fo) try {
			t = new c().parseFromString(i, J);
		} catch {}
		if (!t || !t.documentElement) {
			t = ri.createDocument(po, "template", null);
			try {
				t.documentElement.innerHTML = i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return fa && tc(a), e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null), po === fo ? ii.call(t, ca ? "html" : "body")[0] : ca ? t.documentElement : a;
	}, rc = function(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1], n = me ? me(e) : e.ownerDocument;
		return z.call(n || e, e, (t ? 0 : s.SHOW_ELEMENT) | s.SHOW_COMMENT | s.SHOW_TEXT | s.SHOW_PROCESSING_INSTRUCTION | s.SHOW_CDATA_SECTION, null);
	}, ic = function(e) {
		return e = le(e, ai, " "), e = le(e, oi, " "), e = le(e, si, " ");
	}, ac = function(e) {
		uc(e);
		let t = e.querySelectorAll?.call(e, "template");
		t && _(t, (e) => {
			pc(e.content) && ac(e.content);
		});
	}, oc = M({}, [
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
	]), sc = function(e) {
		if (J === "application/xhtml+xml") return;
		let t = e.querySelectorAll?.call(e, "table,tbody,thead,tfoot,tr,colgroup");
		t && t.length !== 0 && _(t, (t) => {
			_(x(oe(t)), (n) => {
				let r = A(n);
				if (!(r === g.text ? k(rn, n.data) : r === g.element && !oc[w(j(n))])) return;
				let i = t;
				for (; i && w(j(i)) !== "table";) i = i === e ? null : E(i);
				let a = i && i !== e ? E(i) : null;
				if (a) try {
					a.insertBefore(n, i);
				} catch {}
			});
		});
	}, cc = function(e) {
		if (J === "application/xhtml+xml") return !1;
		let t = e.querySelectorAll?.call(e, "caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr");
		if (!t || t.length === 0) return !1;
		let n = !1;
		return _(t, (e) => {
			if (n) return;
			let t = E(e), r = t && A(t) === g.element ? ae(t, "table,caption,td,th") : null;
			r && w(j(r)) !== "table" && (n = !0);
		}), n;
	}, lc = function(e, t) {
		return T(e, "{") !== -1 && T(t, "{") !== -1 || T(e, "}") !== -1 && T(t, "}") !== -1 || T(e, "$") !== -1 && T(t, "{") !== -1 || T(e, "<") !== -1 && T(t, "%") !== -1 || T(e, "%") !== -1 && T(t, ">") !== -1;
	}, uc = function(e) {
		sc(e), e.normalize();
		let t = rc(e, !0), n = null, r = [], i = "", a = "", o = t.nextNode();
		for (; o;) {
			let e = o.data;
			if (k(an, e) && (e = le(e, an, ""), o.data = e), k(tn, e) && (e = ic(e), o.data = e), e && A(o) === g.text) {
				let t = e[0], s = e.slice(-1);
				if (T("{}%$<", s) !== -1 && (i += s, b(r, o)), T("{}%>", t) !== -1 && (a += t), n) {
					let t = n.data;
					k(tn, t[t.length - 1] + e[0]) && (n.data = ic(t + e[0]));
				}
				n = o;
			}
			o = t.nextNode();
		}
		lc(i, a) && cc(e) && _(r, (e) => {
			e.data = le(e.data, nn, "");
		});
	}, dc = function(e) {
		let t = O ? O(e) : null;
		return typeof t != "string" || Y(t) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== fe(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== pe(e) || e.childNodes !== oe(e);
	}, fc = function(e) {
		if (!pe || typeof e != "object" || !e) return null;
		try {
			let t = pe(e);
			return typeof t == "number" ? t : null;
		} catch {
			return null;
		}
	}, pc = function(e) {
		return fc(e) === g.documentFragment;
	}, mc = function(e) {
		return fc(e) !== null;
	};
	function hc(e, n, r) {
		e.length !== 0 && _(e, (e) => {
			e.call(t, n, r, as);
		});
	}
	let gc = function(e, t) {
		let n = !!ar[t], r = !!rr[t];
		return !n && !r && !ir[t] || pr(e) !== fo ? !1 : n ? e.hasChildNodes() : mc(e.firstElementChild) ? !0 : r && typeof e.textContent == "string" && k(pn, e.textContent);
	}, _c = function(e, t, n, r) {
		return !!(sa && n === g.element && (t !== "body" || E(e) !== r) && e.hasChildNodes() && !mc(e.firstElementChild) && k(pn, e.textContent) && k(pn, e.innerHTML) || sa && n === g.element && gc(e, t) || n === g.processingInstruction || sa && n === g.comment && k(hn, e.data));
	}, el = function(e, t) {
		return e instanceof RegExp ? k(e, t) : e instanceof Function && !!e(t, ...[...arguments].slice(2));
	}, tl = function(e, t, n) {
		if (!G[t] && sl(t) && el(gi.tagNameCheck, t)) return !1;
		if (K && !q[t] && !q[w(t)]) {
			let t = E(e), r = oe(e);
			if (r && t && e !== n) {
				let n = r.length;
				for (let i = n - 1; i >= 0; --i) t.insertBefore(r[i], ie(e));
			}
		}
		return hs(e), !0;
	}, nl = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? et(t) : t;
	}, rl = function(e, t) {
		return e === t || E(e) !== null ? !1 : (to && Z.neutralizeSubtree(e), Z.unmarkVisited(e), !0);
	}, il = function(e, n) {
		if (Z.markVisited(e), hc(H.beforeSanitizeElements, e, null), rl(e, n)) return !0;
		if (dc(e)) return hs(e), !0;
		let r = Y(j(e)), i = A(e);
		if (U = nl(H.uponSanitizeElement, U, mi, ua), hc(H.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: U
		}), rl(e, n)) return !0;
		if (_c(e, r, i, n)) return hs(e), !0;
		if ((G[r] || !U[r] && !(ea && ea(r))) && tl(e, r, n)) return !0;
		if (i === g.element && !ms(e) || (r === "noscript" || r === "noembed" || r === "noframes") && k(gn, e.innerHTML)) return hs(e), !0;
		if (oa && i === g.text) {
			let n = e.textContent, r = ic(n);
			n !== r && (b(t.removed, { element: e.cloneNode() }), e.textContent = r);
		}
		return hc(H.afterSanitizeElements, e, null), rl(e, n);
	}, al = function(e, t, r) {
		if (_i[t] || ec(t, e) || ga && (t === "id" || t === "name") && (r in n || r in ss)) return !1;
		if (ra && k(ci, t) || na && k(li, t)) return !0;
		if (!(W[t] || ta && ta(t, e))) return sl(e) && el(gi.tagNameCheck, e) && el(gi.attributeNameCheck, t, e) || t === "is" && gi.allowCustomizedBuiltInElements && el(gi.tagNameCheck, r);
		if (so[t]) return !0;
		let i = le(r, di, "");
		return k(pi, i) || (t === "src" || t === "xlink:href" || t === "href") && e !== "script" && T(r, "data:") === 0 && ao[e] || ia && !k(ui, i) ? !0 : !r;
	}, ol = M({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), sl = function(e) {
		return !ol[w(e)] && k(fi, e);
	}, cl = function(e, t, n, r) {
		if (P && typeof u == "object" && typeof u.getAttributeType == "function" && !n) switch (u.getAttributeType(e, t)) {
			case "TrustedHTML": return ei(r);
			case "TrustedScriptURL": return L(r);
		}
		return r;
	}, ll = function(e, t, n, r) {
		try {
			return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !dc(e) || (hs(e), !1);
		} catch {
			return _s(t, e), !1;
		}
	}, ul = function(e, t) {
		return sa && k(er, t) ? !0 : w(e) === "attributename" && T(t, "href") !== -1;
	}, dl = function(e, n) {
		if (hc(H.beforeSanitizeAttributes, e, null), rl(e, n)) return;
		let r = N(e);
		if (!r || dc(e)) return;
		W = nl(H.uponSanitizeAttribute, W, hi, da);
		let i = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: W,
			forceKeepAttr: void 0
		}, a = r.length, o = Y(j(e));
		for (; a--;) {
			let n = r[a];
			if (!n) continue;
			let s = n.name, c = n.namespaceURI, l = n.value, u = Y(s), d = l, f = s === "value" ? d : ue(d), p = !1;
			i.attrName = u, i.attrValue = f, i.keepAttr = !0, i.forceKeepAttr = void 0, hc(H.uponSanitizeAttribute, e, i), f = i.attrValue, _a && (u === "id" || u === "name") && T(f, eo) !== 0 && (_s(s, e, n), f = eo + f, p = !0), ul(s, f) ? _s(s, e, n) : i.forceKeepAttr || (i.keepAttr ? !aa && k(_n, f) ? _s(s, e, n) : (oa && (f = ic(f)), al(o, u, f) ? (f = cl(o, u, c, f)) !== d && ll(e, s, c, f) && p && y(t.removed) : _s(s, e, n)) : _s(s, e, n));
		}
		hc(H.afterSanitizeAttributes, e, null), rl(e, n);
	}, fl = function(e, t) {
		il(e, t), dl(e, t), pc(e.content) && hl(e.content);
	}, pl = function(e) {
		if (!U.selectedcontent && !ea) return;
		let t = e.querySelectorAll?.call(e, "selectedcontent");
		t && t.length !== 0 && _(x(t), (e) => {
			let t = rc(e), n = t.nextNode();
			for (; n = t.nextNode();) fl(n, e);
		});
	}, ml = function(e) {
		return no !== null && C(no, e);
	}, hl = function(e) {
		no && ne(no, e);
		let t = null, n = rc(e);
		for (hc(H.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if (hc(H.uponSanitizeShadowNode, t, null), fl(t, e), A(t) === g.element) {
			let e = de(t);
			pc(e) && !ml(e) && (gl(e), hl(e));
		}
		pl(e), oa && uc(e), hc(H.afterSanitizeShadowDOM, e, null);
	}, gl = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				ml(e.shadow) || hl(e.shadow);
				continue;
			}
			let n = e.node, r = A(n) === g.element, i = oe(n);
			if (i) for (let e = i.length - 1; e >= 0; --e) t.push({
				node: i[e],
				shadow: null
			});
			if (r) {
				let e = O ? O(n) : null;
				if (typeof e == "string" && Y(e) === "template") {
					let e = n.content;
					pc(e) && t.push({
						node: e,
						shadow: null
					});
				}
			}
			if (r) {
				let e = de(n);
				pc(e) && t.push({
					node: null,
					shadow: e
				}, {
					node: e,
					shadow: null
				});
			}
		}
	}, _l = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = null, a = null, o = null, s = null;
		if (typeof (e ||= "") != "string" && !mc(e) && typeof (e = tt(e)) != "string") throw he("dirty is not a string, aborting");
		if (!t.isSupported) return e;
		la ? (U = ua, W = da) : ls(n), os = as, t.removed = [];
		let c = to && typeof e != "string" && mc(e), l = [], u = Z.saveTracking();
		if (no = mc(e) ? te() : null, c) {
			Z.neutralizePatchLinkage(e), l = Z.collectLiveNodes(e);
			let t = j(e);
			if (typeof t == "string") {
				let n = Y(t);
				if (!U[n] || G[n]) throw Z.failClosed(e, l), he("root node is forbidden and cannot be sanitized in-place");
			}
			if (dc(e)) throw Z.failClosed(e, l), he("root node is clobbered and cannot be sanitized in-place");
			Z.startTracking();
		} else if (mc(e)) {
			i = nc("<!---->");
			let t = i.ownerDocument;
			a = t.importNode(e, !0);
			let n = a.nodeType === g.element && pr(a) === fo;
			n && t.body && a.nodeName === "BODY" ? (t.documentElement.replaceChild(a, t.body), i = a) : n && a.nodeName === "HTML" ? (t.replaceChild(a, t.documentElement), i = a) : i.appendChild(a), gl(i);
		} else {
			if (!pa && !oa && !ca && e.indexOf("<") === -1) return R(e);
			if (!(i = nc(e))) return pa ? null : ha ? F : "";
		}
		let d = c ? e : i, f = null;
		try {
			c && (f = Z.observeMirrorTargets(l), gl(e));
			let t = rc(d);
			for (; o = t.nextNode();) fl(o, d);
			c ? Z.sanitizeUnvisitedNodes(e, l) : pl(i);
		} catch (t) {
			throw c && Z.failClosed(e, l), t;
		} finally {
			f && Z.neutralizeMirrorCopies(f), Z.restoreTracking(u);
		}
		if (c) {
			if (Z.neutralizeDiscarded(e, l)) throw he("a node selected for removal could not be safely returned; refusing to sanitize in place");
			return oa && ac(e), e;
		}
		if (pa) {
			if (oa && ac(i), ma) for (s = B.call(i.ownerDocument); i.firstChild;) s.appendChild(i.firstChild);
			else s = i;
			return (W.shadowroot || W.shadowrootmode) && (s = V.call(r, s, !0)), s;
		}
		oa && uc(i);
		let p = ca ? i.outerHTML : i.innerHTML;
		return ca && U["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && k(dn, i.ownerDocument.doctype.name) && (p = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + p), R(p);
	};
	return t.sanitize = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = os, i = U, a = W, o = t.removed, s = no;
		os = null;
		try {
			return _l(e, n);
		} finally {
			os = r, no = s, r && (la || ls(r), U = i, W = a, t.removed = o);
		}
	}, t.setConfig = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		ls(e), la = !0, ua = U, da = W;
	}, t.clearConfig = function() {
		as = null, la = !1, ua = null, da = null, P = mr, F = "";
	}, t.isValidAttribute = function(e, t, n) {
		as || ls({});
		let r = Y(e), i = Y(t);
		return typeof n == "string" && (ul(t, n) || !aa && k(_n, n)) ? !1 : al(r, i, n);
	}, t.addHook = function(e, t) {
		typeof t == "function" && D(H, e) && b(H[e], t);
	}, t.removeHook = function(e, t) {
		if (D(H, e)) {
			if (t !== void 0) {
				let n = v(H[e], t);
				return n === -1 ? void 0 : ee(H[e], n, 1)[0];
			}
			return y(H[e]);
		}
	}, t.removeHooks = function(e) {
		D(H, e) && (H[e] = []);
	}, t.removeAllHooks = function() {
		H = cr();
	}, t;
}
var fr = dr();
// node_modules/.pnpm/@vue+shared@3.5.48/node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function pr(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var N = {}, P = [], F = () => {}, mr = () => !1, hr = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), gr = (e) => e.startsWith("onUpdate:"), I = Object.assign, _r = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, ei = Object.prototype.hasOwnProperty, L = (e, t) => ei.call(e, t), R = Array.isArray, ti = (e) => oi(e) === "[object Map]", ni = (e) => oi(e) === "[object Set]", ri = (e) => oi(e) === "[object Date]", z = (e) => typeof e == "function", B = (e) => typeof e == "string", ii = (e) => typeof e == "symbol", V = (e) => typeof e == "object" && !!e, H = (e) => (V(e) || z(e)) && z(e.then) && z(e.catch), ai = Object.prototype.toString, oi = (e) => ai.call(e), si = (e) => oi(e).slice(8, -1), ci = (e) => oi(e) === "[object Object]", li = (e) => B(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, ui = /* @__PURE__ */ pr(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), di = 1e4, fi = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > di && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, pi = /-\w/g, U = /* @__PURE__ */ fi((e) => e.replace(pi, (e) => e.slice(1).toUpperCase())), mi = /\B([A-Z])/g, W = /* @__PURE__ */ fi((e) => e.replace(mi, "-$1").toLowerCase()), hi = /* @__PURE__ */ fi((e) => e.charAt(0).toUpperCase() + e.slice(1)), gi = /* @__PURE__ */ fi((e) => e ? `on${hi(e)}` : ""), G = (e, t) => !Object.is(e, t), _i = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, ea = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, ta = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, na, ra = () => na ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function ia(e) {
	if (R(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = B(r) ? ca(r) : ia(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (B(e) || V(e)) return e;
}
var aa = /;(?![^(]*\))/g, oa = /:([^]+)/, sa = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function ca(e) {
	let t = {};
	return e.replace(sa, (e) => e.startsWith("/*") ? "" : e).split(aa).forEach((e) => {
		if (e) {
			let n = e.split(oa);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function la(e) {
	let t = "";
	if (B(e)) t = e;
	else if (R(e)) for (let n = 0; n < e.length; n++) {
		let r = la(e[n]);
		r && (t += r + " ");
	}
	else if (V(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var ua = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", da = /* @__PURE__ */ pr(ua);
ua + "";
function fa(e) {
	return !!e || e === "";
}
function pa(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = _a(e[i], t[i], n);
	return r;
}
function ma(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && _a(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function ha(e, t, n) {
	let r = ti(e), i = ti(t);
	if (r || i || (r = ni(e), i = ni(t), r || i)) return r && i ? ma(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = L(e, r), a = L(t, r);
		if (i && !a || !i && a || !_a(e[r], t[r], n)) return !1;
	}
	return eo(e) === eo(t);
}
function ga(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function _a(e, t, n) {
	if (e === t) return !0;
	let r = ri(e), i = ri(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = ii(e), i = ii(t), r || i ? e === t : (r = R(e), i = R(t), r || i ? r && i ? ga(e, t, n, pa) : !1 : (r = V(e), i = V(t), r || i ? !r || !i ? !1 : ga(e, t, n, ha) : String(e) === String(t))));
}
function eo(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? oi(e) : String(e);
}
// node_modules/.pnpm/@vue+reactivity@3.5.48/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var K, to = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && K && (K.active ? (this.parent = K, this.index = (K.scopes || (K.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = K;
			try {
				return K = this, e();
			} finally {
				K = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = K, K = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (K === this) K = this.prevScope;
			else {
				let e = K;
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
function no() {
	return K;
}
function ro(e, t = !1) {
	K && (K.active ? K.cleanups.push(e) : e());
}
var q, io = /* @__PURE__ */ new WeakSet(), ao = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, K && (K.active ? K.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, io.has(this) && (io.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || lo(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, is(this), po(this);
		let e = q, t = ts;
		q = this, ts = !0;
		try {
			return this.fn();
		} finally {
			mo(this), q = e, ts = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) _o(e);
			this.deps = this.depsTail = void 0, is(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? io.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		ho(this) && this.run();
	}
	get dirty() {
		return ho(this);
	}
}, oo = 0, so, co;
function lo(e, t = !1) {
	e.flags |= 8, t ? (e.next = co, co = e) : (e.next = so, so = e);
}
function uo() {
	oo++;
}
function fo() {
	if (--oo > 0) return;
	if (co) {
		let e = co;
		for (co = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; so;) {
		let t = so;
		for (so = void 0; t;) {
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
function po(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function mo(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), _o(r), es(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function ho(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (go(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function go(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Y) || (e.globalVersion = Y, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ho(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = q, r = ts;
	q = e, ts = !0;
	try {
		po(e);
		let n = e.fn(e._value);
		(t.version === 0 || G(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		q = n, ts = r, mo(e), e.flags &= -3;
	}
}
function _o(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) _o(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function es(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var ts = !0, ns = [];
function rs() {
	ns.push(ts), ts = !1;
}
function J() {
	let e = ns.pop();
	ts = e === void 0 || e;
}
function is(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = q;
		q = void 0;
		try {
			t();
		} finally {
			q = e;
		}
	}
}
var Y = 0, as = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, os = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!q || !ts || q === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== q) t = this.activeLink = new as(q, this), q.deps ? (t.prevDep = q.depsTail, q.depsTail.nextDep = t, q.depsTail = t) : q.deps = q.depsTail = t, ss(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = q.depsTail, t.nextDep = void 0, q.depsTail.nextDep = t, q.depsTail = t, q.deps === t && (q.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Y++, this.notify(e);
	}
	notify(e) {
		uo();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			fo();
		}
	}
};
function ss(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) ss(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var cs = /* @__PURE__ */ new WeakMap(), ls = /* @__PURE__ */ Symbol(""), us = /* @__PURE__ */ Symbol(""), ds = /* @__PURE__ */ Symbol("");
function X(e, t, n) {
	if (ts && q) {
		let t = cs.get(e);
		t || cs.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new os()), r.map = t, r.key = n), r.track();
	}
}
function fs(e, t, n, r, i, a) {
	let o = cs.get(e);
	if (!o) {
		Y++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (uo(), t === "clear") o.forEach(s);
	else {
		let i = R(e), a = i && li(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === ds || !ii(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(ds)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(ls)), ti(e) && s(o.get(us)));
				break;
			case "delete":
				i || (s(o.get(ls)), ti(e) && s(o.get(us)));
				break;
			case "set": ti(e) && s(o.get(ls));
		}
	}
	fo();
}
function ps(e) {
	let t = /* @__PURE__ */ Q(e);
	return t === e || (X(t, "iterate", ds), /* @__PURE__ */ gl(e)) ? t : /* @__PURE__ */ hl(e) ? /* @__PURE__ */ ml(e) ? t.map((e) => tu(eu(e))) : t.map(tu) : t.map(eu);
}
function ms(e) {
	return X(e = /* @__PURE__ */ Q(e), "iterate", ds), e;
}
var hs = (e) => tu(eu(e));
function gs(e) {
	return /* @__PURE__ */ hl(e) ? /* @__PURE__ */ ml(e) ? hs : tu : eu;
}
var _s = {
	__proto__: null,
	[Symbol.iterator]() {
		return ec(this, Symbol.iterator, gs(this));
	},
	concat(...e) {
		return ps(this).concat(...e.map((e) => R(e) ? ps(e) : e));
	},
	entries() {
		let e = gs(this);
		return ec(this, "entries", (t) => (t[1] = e(t[1]), t));
	},
	every(e, t) {
		return nc(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return nc(this, "filter", e, t, (e) => e.map(gs(this)), arguments);
	},
	find(e, t) {
		return nc(this, "find", e, t, (e) => gs(this)(e), arguments);
	},
	findIndex(e, t) {
		return nc(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return nc(this, "findLast", e, t, (e) => gs(this)(e), arguments);
	},
	findLastIndex(e, t) {
		return nc(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return nc(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return ic(this, "includes", e);
	},
	indexOf(...e) {
		return ic(this, "indexOf", e);
	},
	join(e) {
		return ps(this).join(e);
	},
	lastIndexOf(...e) {
		return ic(this, "lastIndexOf", e);
	},
	map(e, t) {
		return nc(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return ac(this, "pop");
	},
	push(...e) {
		return ac(this, "push", e);
	},
	reduce(e, ...t) {
		return rc(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return rc(this, "reduceRight", e, t);
	},
	shift() {
		return ac(this, "shift");
	},
	some(e, t) {
		return nc(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return ac(this, "splice", e);
	},
	toReversed() {
		return ps(this).toReversed();
	},
	toSorted(e) {
		return ps(this).toSorted(e);
	},
	toSpliced(...e) {
		return ps(this).toSpliced(...e);
	},
	unshift(...e) {
		return ac(this, "unshift", e);
	},
	values() {
		return ec(this, "values", gs(this));
	}
};
function ec(e, t, n) {
	let r = ms(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ gl(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => Z(a.next(), n), i !== tc[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => Z(a._next(), n);
	}
	return a;
}
function Z(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var tc = Array.prototype;
function nc(e, t, n, r, i, a) {
	let o = ms(e), s = o !== e && !/* @__PURE__ */ gl(e), c = o[t];
	if (c !== tc[t]) {
		let t = c.apply(e, a);
		return s ? eu(t) : t;
	}
	let l = n;
	if (o !== e) {
		if (s) {
			let t = gs(e);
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
function rc(e, t, n, r) {
	let i = ms(e), a = i !== e && !/* @__PURE__ */ gl(e), o = n, s = !1;
	if (i !== e) {
		if (a) {
			let t = gs(e);
			s = r.length === 0, o = function(r, i, a) {
				return s && (s = !1, r = t(r)), n.call(this, r, t(i), a, e);
			};
		} else n.length > 3 && (o = function(t, r, i) {
			return n.call(this, t, r, i, e);
		});
	}
	let c = i[t](o, ...r);
	return s ? gs(e)(c) : c;
}
function ic(e, t, n) {
	let r = /* @__PURE__ */ Q(e);
	X(r, "iterate", ds);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ _l(n[0]) ? (n[0] = /* @__PURE__ */ Q(n[0]), r[t](...n)) : i;
}
function ac(e, t, n = []) {
	rs(), uo();
	let r = (/* @__PURE__ */ Q(e))[t].apply(e, n);
	return fo(), J(), r;
}
var oc = /* @__PURE__ */ pr("__proto__,__v_isRef,__isVue"), sc = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ii));
function cc(e) {
	ii(e) || (e = String(e));
	let t = /* @__PURE__ */ Q(this);
	return X(t, "has", e), t.hasOwnProperty(e);
}
var lc = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? ll : cl : i ? sl : ol).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = R(e);
		if (!r) {
			let e;
			if (a && (e = _s[t])) return e;
			if (t === "hasOwnProperty") return cc;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ $(e) ? e : n);
		if ((ii(t) ? sc.has(t) : oc(t)) || (r || X(e, "get", t), i)) return o;
		if (/* @__PURE__ */ $(o)) {
			let e = a && li(t) ? o : o.value;
			return r && V(e) ? /* @__PURE__ */ fl(e) : e;
		}
		return V(o) ? r ? /* @__PURE__ */ fl(o) : /* @__PURE__ */ dl(o) : o;
	}
}, uc = class extends lc {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = R(e) && li(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ hl(i);
			if (!/* @__PURE__ */ gl(n) && !/* @__PURE__ */ hl(n) && (i = /* @__PURE__ */ Q(i), n = /* @__PURE__ */ Q(n)), !a && /* @__PURE__ */ $(i) && !/* @__PURE__ */ $(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : L(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ $(e) ? e : r);
		return e === /* @__PURE__ */ Q(r) && s && (o ? G(n, i) && fs(e, "set", t, n, i) : fs(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = L(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && fs(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return ii(t) && sc.has(t) || X(e, "has", t), n;
	}
	ownKeys(e) {
		return X(e, "iterate", R(e) ? "length" : ls), Reflect.ownKeys(e);
	}
}, dc = class extends lc {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, fc = /* @__PURE__ */ new uc(), pc = /* @__PURE__ */ new dc(), mc = /* @__PURE__ */ new uc(!0), hc = (e) => e, gc = (e) => Reflect.getPrototypeOf(e);
function _c(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ Q(i), o = ti(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, l = i[e](...r), u = n ? hc : t ? tu : eu;
		return !t && X(a, "iterate", c ? us : ls), I(Object.create(l), { next() {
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
function el(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function tl(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ Q(r), a = /* @__PURE__ */ Q(n);
			e || (G(n, a) && X(i, "get", n), X(i, "get", a));
			let { has: o } = gc(i), s = t ? hc : e ? tu : eu;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && X(/* @__PURE__ */ Q(t), "iterate", ls), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ Q(n), i = /* @__PURE__ */ Q(t);
			return e || (G(t, i) && X(r, "has", t), X(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ Q(a), s = t ? hc : e ? tu : eu;
			return !e && X(o, "iterate", ls), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return I(n, e ? {
		add: el("add"),
		set: el("set"),
		delete: el("delete"),
		clear: el("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ Q(this), r = gc(n), i = /* @__PURE__ */ Q(e), a = !t && !/* @__PURE__ */ gl(e) && !/* @__PURE__ */ hl(e) ? i : e;
			return r.has.call(n, a) || G(e, a) && r.has.call(n, e) || G(i, a) && r.has.call(n, i) || (n.add(a), fs(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ gl(n) || /* @__PURE__ */ hl(n) || (n = /* @__PURE__ */ Q(n));
			let r = /* @__PURE__ */ Q(this), { has: i, get: a } = gc(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ Q(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? G(n, s) && fs(r, "set", e, n, s) : fs(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ Q(this), { has: n, get: r } = gc(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ Q(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && fs(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ Q(this), t = e.size !== 0, n = e.clear();
			return t && fs(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = _c(r, e, t);
	}), n;
}
function nl(e, t) {
	let n = tl(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(L(n, i) && i in r ? n : r, i, a);
}
var rl = { get: /* @__PURE__ */ nl(!1, !1) }, il = { get: /* @__PURE__ */ nl(!1, !0) }, al = { get: /* @__PURE__ */ nl(!0, !1) }, ol = /* @__PURE__ */ new WeakMap(), sl = /* @__PURE__ */ new WeakMap(), cl = /* @__PURE__ */ new WeakMap(), ll = /* @__PURE__ */ new WeakMap();
function ul(e) {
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
function dl(e) {
	return /* @__PURE__ */ hl(e) ? e : pl(e, !1, fc, rl, ol);
}
// @__NO_SIDE_EFFECTS__
function fl(e) {
	return pl(e, !0, pc, al, cl);
}
function pl(e, t, n, r, i) {
	if (!V(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = ul(si(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function ml(e) {
	return /* @__PURE__ */ hl(e) ? /* @__PURE__ */ ml(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function hl(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function gl(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function _l(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function Q(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ Q(t) : e;
}
var eu = (e) => V(e) ? /* @__PURE__ */ dl(e) : e, tu = (e) => V(e) ? /* @__PURE__ */ fl(e) : e;
// @__NO_SIDE_EFFECTS__
function $(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function nu(e) {
	return iu(e, !1);
}
// @__NO_SIDE_EFFECTS__
function ru(e) {
	return iu(e, !0);
}
function iu(e, t) {
	return /* @__PURE__ */ $(e) ? e : new au(e, t);
}
var au = class {
	constructor(e, t) {
		this.dep = new os(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ Q(e), this._value = t ? e : eu(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ gl(e) || /* @__PURE__ */ hl(e);
		e = n ? e : /* @__PURE__ */ Q(e), G(e, t) && (this._rawValue = e, this._value = n ? e : eu(e), this.dep.trigger());
	}
}, ou = {
	get: (e, t, n) => {
		var r;
		return t === "__v_raw" ? e : (r = Reflect.get(e, t, n), /* @__PURE__ */ $(r) ? r.value : r);
	},
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ $(i) && !/* @__PURE__ */ $(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function su(e) {
	return /* @__PURE__ */ ml(e) ? e : new Proxy(e, ou);
}
var cu = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new os(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Y - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && q !== this) return lo(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return go(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function lu(e, t, n = !1) {
	let r, i;
	return z(e) ? r = e : (r = e.get, i = e.set), new cu(r, i, n);
}
var uu = {}, du = /* @__PURE__ */ new WeakMap(), fu = void 0;
function pu(e, t = !1, n = fu) {
	if (n) {
		let t = du.get(n);
		t || du.set(n, t = []), t.push(e);
	}
}
function mu(e, t, n = N) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: c, onStop: l } = n, u = (e) => i ? e : /* @__PURE__ */ gl(e) || i === !1 || i === 0 ? hu(e, 1) : hu(e), d, f, p, m, h = !1, g = !1;
	if (/* @__PURE__ */ $(e) ? (f = () => e.value, h = /* @__PURE__ */ gl(e)) : /* @__PURE__ */ ml(e) ? (f = () => u(e), h = !0) : R(e) ? (g = !0, h = e.some((e) => /* @__PURE__ */ ml(e) || /* @__PURE__ */ gl(e)), f = () => e.map((e) => {
		if (/* @__PURE__ */ $(e)) return e.value;
		if (/* @__PURE__ */ ml(e)) return u(e);
		if (z(e)) return c ? c(e, 2) : e();
	})) : f = z(e) ? t ? c ? () => c(e, 2) : e : () => {
		if (p) {
			rs();
			try {
				p();
			} finally {
				J();
			}
		}
		let t = fu;
		fu = d;
		try {
			return c ? c(e, 3, [m]) : e(m);
		} finally {
			fu = t;
		}
	} : F, t && i) {
		let e = f, t = i === !0 ? 1e400 : i;
		f = () => hu(e(), g ? t + 1 : t);
	}
	let _ = no(), v = () => {
		d.stop(), _ && _.active && _r(_.effects, d);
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
	let b = g ? Array(e.length).fill(uu) : uu, x = (e) => {
		if (!y && d.flags & 1 && (d.dirty || e)) {
			if (t) {
				let n = d.run();
				if (e || i || h || (g ? n.some((e, t) => G(e, b[t])) : G(n, b))) {
					let e = fu;
					rs();
					try {
						p && p(), fu = d;
						let e = [
							n,
							b === uu ? void 0 : g && b[0] === uu ? [] : b,
							m
						];
						b = n, c ? c(t, 3, e) : t(...e);
					} finally {
						fu = e, J();
					}
				}
			} else d.run();
		}
	};
	return s && s(x), d = new ao(f), d.scheduler = o ? () => o(x, !1) : x, m = (e) => pu(e, !1, d), p = d.onStop = () => {
		let e = du.get(d);
		if (e) {
			if (c) c(e, 4);
			else for (let t of e) t();
			du.delete(d);
		}
	}, l && (d.onStop = () => {
		p(), l();
	}), t ? r ? x(!0) : b = d.run() : o ? o(x.bind(null, !0), !0) : d.run(), v.pause = d.pause.bind(d), v.resume = d.resume.bind(d), v.stop = v, v;
}
function hu(e, t = 1e400, n) {
	if (t <= 0 || !V(e) || e.__v_skip || ((n ||= /* @__PURE__ */ new Map()).get(e) || 0) >= t) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ $(e)) hu(e.value, t, n);
	else if (R(e)) {
		if (/* @__PURE__ */ ml(e) && !/* @__PURE__ */ hl(e) && !/* @__PURE__ */ gl(e)) {
			let r = /* @__PURE__ */ Q(e);
			X(r, "iterate", ds);
			for (let e = 0; e < r.length; e++) {
				let i = r[e];
				hu(/* @__PURE__ */ $(i) ? i : eu(i), t, n);
			}
		} else for (let r = 0; r < e.length; r++) hu(e[r], t, n);
	} else if (ni(e) || ti(e)) e.forEach((e) => {
		hu(e, t, n);
	});
	else if (ci(e)) {
		for (let r in e) hu(e[r], t, n);
		let r = /* @__PURE__ */ Q(e);
		for (let i of Object.getOwnPropertySymbols(r)) Object.prototype.propertyIsEnumerable.call(r, i) && hu(e[i], t, n);
	}
	return e;
}
// node_modules/.pnpm/@vue+runtime-core@3.5.48/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function gu(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		ed(e, t, n);
	}
}
function _u(e, t, n, r) {
	if (z(e)) {
		let i = gu(e, t, n, r);
		return i && H(i) && i.catch((e) => {
			ed(e, t, n, void 0, !0);
		}), i;
	}
	if (R(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(_u(e[a], t, n, r));
		return i;
	}
}
function ed(e, t, n, r = !0, i = !1) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || N;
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
			rs(), gu(o, null, 10, [
				e,
				a,
				s
			]), J();
			return;
		}
	}
	td(e, n, a, r, s);
}
function td(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var nd = [], rd = -1, id = [], ad = null, od = 0, sd = /* @__PURE__ */ Promise.resolve(), cd = null;
function ld(e) {
	let t = cd || sd;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function ud(e) {
	let t = rd + 1, n = nd.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = nd[r], a = ef(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function dd(e) {
	if (!(e.flags & 1)) {
		let t = ef(e), n = nd[nd.length - 1];
		!n || !(e.flags & 2) && t >= ef(n) ? nd.push(e) : nd.splice(ud(t), 0, e), e.flags |= 1, fd();
	}
}
function fd() {
	cd ||= sd.then(tf);
}
function pd(e) {
	if (!R(e)) ad && e.id === -1 ? ad.splice(od + 1, 0, e) : e.flags & 1 || (id.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) id.push(e[t]);
	fd();
}
function md(e, t, n, r = rd + 1) {
	for (; r < nd.length; r++) {
		let n = nd[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			nd.splice(r, 1), r = e ? r - 1 : rd, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function hd(e, t, n = 0) {
	if (id.length) {
		let e = id, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < id.length; i++) {
				let a = id[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? id[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => ef(e) - ef(t));
		if (id.length = r, ad) {
			for (let e = 0; e < i.length; e++) ad.push(i[e]);
			return;
		}
		for (ad = i, od = 0; od < ad.length; od++) {
			let e = ad[od];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		ad = null, od = 0;
	}
}
var gd = !1;
function _d(e, t) {
	if (gd) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(id);
	e(), gd = !0;
	try {
		md(void 0, t), hd(void 0, n, t);
	} finally {
		gd = !1;
	}
}
var ef = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function tf(e) {
	try {
		for (rd = 0; rd < nd.length; rd++) {
			let e = nd[rd];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), gu(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; rd < nd.length; rd++) {
			let e = nd[rd];
			e && (e.flags &= -2);
		}
		rd = -1, nd.length = 0, hd(e), cd = null, (nd.length || id.length) && tf(e);
	}
}
var nf, rf = [], af = !1;
function of(e, ...t) {
	nf ? nf.emit(e, ...t) : af || rf.push({
		event: e,
		args: t
	});
}
function sf(e, t) {
	(nf = e) ? (nf.enabled = !0, rf.forEach(({ event: e, args: t }) => nf.emit(e, ...t)), rf = []) : typeof window < "u" && window.HTMLElement && !(window.navigator?.userAgent)?.includes("jsdom") ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((e) => {
		sf(e, t);
	}), setTimeout(() => {
		nf || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, af = !0, rf = []);
	}, 3e3)) : (af = !0, rf = []);
}
var cf = /* @__PURE__ */ ff("component:added"), lf = /* @__PURE__ */ ff("component:updated"), uf = /* @__PURE__ */ ff("component:removed"), df = (e) => {
	nf && typeof nf.cleanupBuffer == "function" && !nf.cleanupBuffer(e) && uf(e);
};
// @__NO_SIDE_EFFECTS__
function ff(e) {
	return (t) => {
		of(e, t.appContext.app, t.uid, t.parent ? t.parent.uid : void 0, t);
	};
}
var pf = null, mf = null;
function hf(e) {
	let t = pf;
	return pf = e, mf = e && e.type.__scopeId || null, t;
}
function gf(e, t = pf, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && a0(-1);
		let i = hf(t), a = t0.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = t0.length; e > a; e--) r0();
			hf(i), r._d && a0(1);
		}
		return __VUE_PROD_DEVTOOLS__ && lf(t), o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function _f(e, t, n, r) {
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
		o ? c.oldValue = o[s].value : r === "mounted" && c.oldValue !== void 0 && (c = I({}, c, { oldValue: void 0 }));
		let l = c.dir[r];
		l && (rs(), _u(l, n, 8, [
			e.el,
			c,
			i,
			t
		]), J());
	}
}
function ep(e, t) {
	if (iv) {
		let n = iv.provides, r = iv.parent && iv.parent.provides;
		r === n && (n = iv.provides = Object.create(r)), n[e] = t;
	}
}
function tp(e, t, n = !1) {
	let r = av();
	if (r || cg) {
		let i = cg ? cg._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && z(t) ? t.call(r && r.proxy) : t;
	}
}
var np = /* @__PURE__ */ Symbol.for("v-scx"), rp = () => tp(np);
function ip(e, t) {
	return op(e, null, t);
}
function ap(e, t, n) {
	return op(e, t, n);
}
function op(e, t, n = N) {
	let { immediate: r, deep: i, flush: a, once: o } = n, s = I({}, n), c = t && r || !t && a !== "post", l;
	if (dv) {
		if (a === "sync") {
			let e = rp();
			l = e.__watcherHandles ||= [];
		} else if (!c) {
			let e = () => {};
			return e.stop = F, e.resume = F, e.pause = F, e;
		}
	}
	let u = iv, d;
	if (u && no() !== u.scope) {
		if (u.scope.active) {
			let e = u.scope.run(() => new to());
			e.run(() => ro(() => Promise.resolve().then(() => {
				u = null, d && (d.i = null);
			}))), s.onStop = () => e.stop();
		} else u = null;
	}
	s.call = (e, t, n) => _u(e, u, t, n);
	let f = !1;
	a === "post" ? s.scheduler = (e) => {
		e.i = u, i1(e, u && u.suspense);
	} : a !== "sync" && (f = !0, s.scheduler = (e, t) => {
		t ? e() : dd(e);
	}), s.augmentJob = (e) => {
		d = e, t && (e.flags |= 4), f && (e.flags |= 2, u && (e.id = u.uid, e.i = u));
	};
	let p = mu(e, t, s);
	return dv && (l ? l.push(p) : c && p()), p;
}
function sp(e, t, n) {
	let r = this.proxy, i = B(e) ? e.includes(".") ? cp(r, e) : () => r[e] : e.bind(r, r), a;
	z(t) ? a = t : (a = t.handler, n = t);
	let o = cv(this), s = op(i, a.bind(r), n);
	return o(), s;
}
function cp(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var lp = /* @__PURE__ */ Symbol("_vte"), up = (e) => e.__isTeleport, dp = /* @__PURE__ */ Symbol("_leaveCb");
function fp(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== _1) {
			t = n;
			break;
		}
	}
	return t;
}
function pp(e) {
	if (!am(e)) return up(e.type) && e.children ? fp(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && z(n.default)) return n.default();
	}
}
function mp(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		mp(up(n.type) && pp(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && mp(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === h1 && R(e.children)) {
		let n = hg(e.children, !1);
		n && mp(n, t);
	}
}
function hp(e) {
	if (e.component) return hp(e.component.subTree);
	if (e.type === h1) {
		let t = R(e.children) && hg(e.children, !1);
		return t ? hp(t) : void 0;
	}
	if (e.type !== _1) return e;
}
// @__NO_SIDE_EFFECTS__
function gp(e, t) {
	return z(e) ? /* @__PURE__ */ I({ name: e.name }, t, { setup: e }) : e;
}
function _p(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function em(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var tm = /* @__PURE__ */ new WeakMap();
function nm(e, t, n, r, i = !1) {
	if (R(e)) {
		e.forEach((e, a) => nm(e, t && (R(t) ? t[a] : t), n, r, i));
		return;
	}
	if (im(r) && !i) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && nm(e, t, n, r.component.subTree);
		return;
	}
	let a = r.shapeFlag & 4 ? ey(r.component) : r.el, o = i ? null : a, { i: s, r: c } = e, l = t && t.r, u = s.refs === N ? s.refs = {} : s.refs, d = s.setupState, f = /* @__PURE__ */ Q(d), p = d === N ? mr : (e) => !em(u, e) && L(f, e), m = (e, t) => !(t && em(u, t));
	if (l != null && l !== c) {
		if (rm(t), B(l)) u[l] = null, p(l) && (d[l] = null);
		else if (/* @__PURE__ */ $(l)) {
			let e = t;
			m(l, e.k) && (l.value = null), e.k && (u[e.k] = null);
		}
	}
	if (z(c)) gu(c, s, 12, [o, u]);
	else {
		let t = B(c), r = /* @__PURE__ */ $(c);
		if (t || r) {
			let s = () => {
				if (e.f) {
					let n = t ? p(c) ? d[c] : u[c] : m(c) || !e.k ? c.value : u[e.k];
					if (i) R(n) && _r(n, a);
					else if (R(n)) n.includes(a) || n.push(a);
					else if (t) u[c] = [a], p(c) && (d[c] = u[c]);
					else {
						let t = [a];
						m(c, e.k) && (c.value = t), e.k && (u[e.k] = t);
					}
				} else t ? (u[c] = o, p(c) && (d[c] = o)) : r && (m(c, e.k) && (c.value = o), e.k && (u[e.k] = o));
			};
			if (o) {
				let t = () => {
					s(), tm.delete(e);
				};
				t.id = -1, tm.set(e, t), i1(t, n);
			} else rm(e), s();
		}
	}
}
function rm(e) {
	let t = tm.get(e);
	t && (t.flags |= 8, tm.delete(e));
}
ra().requestIdleCallback, ra().cancelIdleCallback;
var im = (e) => !!e.type.__asyncLoader, am = (e) => e.type.__isKeepAlive;
function om(e, t) {
	cm(e, "a", t);
}
function sm(e, t) {
	cm(e, "da", t);
}
function cm(e, t, n = iv) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (um(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) am(e.parent.vnode) && lm(r, t, n, e), e = e.parent;
	}
}
function lm(e, t, n, r) {
	let i = um(t, e, r, !0), a = um("um", () => _r(r[t], i), n);
	a.flags = 16;
}
function um(e, t, n = iv, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			rs();
			let i = cv(n), a = _u(t, n, e, r);
			return i(), J(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var dm = (e) => (t, n = iv) => {
	dv && e !== "sp" || um(e, (...e) => t(...e), n);
}, fm = dm("bm"), pm = dm("m"), mm = dm("bu"), hm = dm("u"), gm = dm("bum"), _m = dm("um"), eh = dm("sp"), th = dm("rtg"), nh = dm("rtc");
function rh(e, t = iv) {
	um("ec", e, t);
}
var ih = /* @__PURE__ */ Symbol.for("v-ndc"), ah = (e) => e ? uv(e) ? ey(e) : ah(e.parent) : null, oh = /* @__PURE__ */ I(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => ah(e.parent),
	$root: (e) => ah(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => __VUE_OPTIONS_API__ ? hh(e) : e.type,
	$forceUpdate: (e) => e.f ||= () => {
		dd(e.update);
	},
	$nextTick: (e) => e.n ||= ld.bind(e.proxy),
	$watch: (e) => __VUE_OPTIONS_API__ ? sp.bind(e) : F
}), sh = (e, t) => e !== N && !e.__isScriptSetup && L(e, t), ch = {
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
			else if (sh(r, t)) return o[t] = 1, r[t];
			else if (__VUE_OPTIONS_API__ && i !== N && L(i, t)) return o[t] = 2, i[t];
			else if (L(a, t)) return o[t] = 3, a[t];
			else if (n !== N && L(n, t)) return o[t] = 4, n[t];
			else (!__VUE_OPTIONS_API__ || uh) && (o[t] = 0);
		}
		let l = oh[t], u, d;
		if (l) return t === "$attrs" && X(e.attrs, "get", ""), l(e);
		if ((u = s.__cssModules) && (u = u[t])) return u;
		if (n !== N && L(n, t)) return o[t] = 4, n[t];
		if (d = c.config.globalProperties, L(d, t)) return d[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return sh(i, t) ? (i[t] = n, !0) : __VUE_OPTIONS_API__ && r !== N && L(r, t) ? (r[t] = n, !0) : L(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || __VUE_OPTIONS_API__ && e !== N && s[0] !== "$" && L(e, s) || sh(t, s) || L(a, s) || L(r, s) || L(oh, s) || L(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? L(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function lh(e) {
	return R(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var uh = !0;
function dh(e) {
	let t = hh(e), n = e.proxy, r = e.ctx;
	uh = !1, t.beforeCreate && ph(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: d, mounted: f, beforeUpdate: p, updated: m, activated: h, deactivated: g, beforeDestroy: _, beforeUnmount: v, destroyed: y, unmounted: b, render: x, renderTracked: ee, renderTriggered: S, errorCaptured: te, serverPrefetch: ne, expose: C, inheritAttrs: re, components: ie, directives: ae, filters: oe } = t;
	if (l && fh(l, r, null), o) for (let e in o) {
		let t = o[e];
		z(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		V(t) && (e.data = /* @__PURE__ */ dl(t));
	}
	if (uh = !0, a) for (let e in a) {
		let t = a[e], i = ty({
			get: z(t) ? t.bind(n, n) : z(t.get) ? t.get.bind(n, n) : F,
			set: !z(t) && z(t.set) ? t.set.bind(n) : F
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) mh(s[e], r, n, e);
	if (c) {
		let e = z(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			ep(t, e[t]);
		});
	}
	u && ph(u, e, "c");
	function w(e, t) {
		R(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (w(fm, d), w(pm, f), w(mm, p), w(hm, m), w(om, h), w(sm, g), w(rh, te), w(nh, ee), w(th, S), w(gm, v), w(_m, b), w(eh, ne), R(C)) {
		if (C.length) {
			let t = e.exposed ||= {};
			C.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	x && e.render === F && (e.render = x), re != null && (e.inheritAttrs = re), ie && (e.components = ie), ae && (e.directives = ae), ne && _p(e);
}
function fh(e, t, n = F) {
	R(e) && (e = tg(e));
	for (let n in e) {
		let r = e[n], i;
		i = V(r) ? "default" in r ? tp(r.from || n, r.default, !0) : tp(r.from || n) : tp(r), /* @__PURE__ */ $(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function ph(e, t, n) {
	_u(R(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function mh(e, t, n, r) {
	let i = r.includes(".") ? cp(n, r) : () => n[r];
	if (B(e)) {
		let n = t[e];
		z(n) && ap(i, n);
	} else if (z(e)) ap(i, e.bind(n));
	else if (V(e)) {
		if (R(e)) e.forEach((e) => mh(e, t, n, r));
		else {
			let r = z(e.handler) ? e.handler.bind(n) : t[e.handler];
			z(r) && ap(i, r, e);
		}
	}
}
function hh(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => gh(c, e, o, !0)), gh(c, t, o)), V(t) && a.set(t, c), c;
}
function gh(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && gh(e, a, n, !0), i && i.forEach((t) => gh(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = _h[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var _h = {
	data: eg,
	props: ig,
	emits: ig,
	methods: rg,
	computed: rg,
	beforeCreate: ng,
	created: ng,
	beforeMount: ng,
	mounted: ng,
	beforeUpdate: ng,
	updated: ng,
	beforeDestroy: ng,
	beforeUnmount: ng,
	destroyed: ng,
	unmounted: ng,
	activated: ng,
	deactivated: ng,
	errorCaptured: ng,
	serverPrefetch: ng,
	components: rg,
	directives: rg,
	watch: function(e, t) {
		if (!e) return t;
		if (!t) return e;
		let n = I(/* @__PURE__ */ Object.create(null), e);
		for (let r in t) n[r] = ng(e[r], t[r]);
		return n;
	},
	provide: eg,
	inject: function(e, t) {
		return rg(tg(e), tg(t));
	}
};
function eg(e, t) {
	return t ? e ? function() {
		return I(z(e) ? e.call(this, this) : e, z(t) ? t.call(this, this) : t);
	} : t : e;
}
function tg(e) {
	if (R(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function ng(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function rg(e, t) {
	return e ? I(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ig(e, t) {
	return e ? R(e) && R(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : I(/* @__PURE__ */ Object.create(null), lh(e), lh(t ?? {})) : t;
}
function ag() {
	return {
		app: null,
		config: {
			isNativeTag: mr,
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
var og = 0;
function sg(e, t) {
	return function(n, r = null) {
		z(n) || (n = I({}, n)), r != null && !V(r) && (r = null);
		let i = ag(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: og++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: ry,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && z(e.install) ? (a.add(e), e.install(c, ...t)) : z(e) && (a.add(e), e(c, ...t))), c;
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
					let u = c._ceVNode || d0(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, __VUE_PROD_DEVTOOLS__ && (c._instance = u.component, function(e, t) {
						of("app:init", e, t, {
							Fragment: h1,
							Text: g1,
							Comment: _1,
							Static: e0
						});
					}(c, ry)), ey(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (_u(o, c._instance, 16), e(null, c._container), __VUE_PROD_DEVTOOLS__ && (c._instance = null, function(e) {
					of("app:unmount", e);
				}(c)), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = cg;
				cg = c;
				try {
					return e();
				} finally {
					cg = t;
				}
			}
		};
		return c;
	};
}
var cg = null, lg = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${U(t)}Modifiers`] || e[`${W(t)}Modifiers`];
function ug(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || N, i = n, a = t.startsWith("update:"), o = a && lg(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => B(e) ? e.trim() : e)), o.number && (i = i.map(ta))), __VUE_PROD_DEVTOOLS__ && function(e, t, n) {
		of("component:emit", e.appContext.app, e, t, n);
	}(e, t, i);
	let s, c = r[s = gi(t)] || r[s = gi(U(t))];
	!c && a && (c = r[s = gi(W(t))]), c && _u(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, _u(l, e, 6, i);
	}
}
var dg = /* @__PURE__ */ new WeakMap();
function fg(e, t, n = !1) {
	let r = __VUE_OPTIONS_API__ && n ? dg : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (__VUE_OPTIONS_API__ && !z(e)) {
		let r = (e) => {
			let n = fg(e, t, !0);
			n && (s = !0, I(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (V(e) && r.set(e, null), null) : (R(a) ? a.forEach((e) => o[e] = null) : I(o, a), V(e) && r.set(e, o), o);
}
function pg(e, t) {
	return !e || !hr(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), L(e, t[0].toLowerCase() + t.slice(1)) || L(e, W(t)) || L(e, t));
}
function mg(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: c, render: l, renderCache: u, props: d, data: f, setupState: p, ctx: m, inheritAttrs: h } = e, g = hf(e), _, v;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			_ = m0(l.call(t, e, u, d, p, f, m)), v = s;
		} else {
			let e = t;
			_ = m0(e.length > 1 ? e(d, {
				attrs: s,
				slots: o,
				emit: c
			}) : e(d, null)), v = t.props ? s : gg(s);
		}
	} catch (t) {
		t0.length = 0, ed(t, e, 1), _ = d0(_1);
	}
	let y = _;
	if (v && h !== !1) {
		let e = Object.keys(v), { shapeFlag: t } = y;
		e.length && t & 7 && (a && e.some(gr) && (v = _g(v, a)), y = f0(y, v, !1, !0));
	}
	return n.dirs && (y = f0(y, null, !1, !0), y.dirs = y.dirs ? y.dirs.concat(n.dirs) : n.dirs), n.transition && mp(up(y.type) && pp(y) || y, n.transition), _ = y, hf(g), _;
}
function hg(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (o0(r)) {
			if (r.type !== _1 || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var gg = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || hr(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, _g = (e, t) => {
	let n = {};
	for (let r in e) gr(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function e_(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? t_(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (n_(o, r, n) && !pg(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || t_(r, o, l) : !!o;
	return !1;
}
function t_(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!L(e, a) || n_(t, e, a) && !pg(n, a)) return !0;
	}
	return !1;
}
function n_(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && V(r) && V(i) ? !_a(r, i) : r !== i;
}
function r_({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var i_ = {}, a_ = () => Object.create(i_), o_ = (e) => Object.getPrototypeOf(e) === i_;
function s_(e, t, n, r = !1) {
	let i = {}, a = a_();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), l_(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ function(e) {
		return pl(e, !1, mc, il, sl);
	}(i) : e.type.props ? i : a, e.attrs = a;
}
function c_(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ Q(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (pg(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (L(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = U(o);
						i[t] = u_(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		l_(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (L(t, a) || (r = W(a)) !== a && L(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = u_(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && L(t, e) || (delete a[e], l = !0);
	}
	l && fs(e.attrs, "set", "");
}
function l_(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (ui(c)) continue;
		let l = t[c], u;
		i && L(i, u = U(c)) ? !a || !a.includes(u) ? n[u] = l : (s ||= {})[u] = l : pg(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ Q(n), r = s || N;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = u_(i, t, s, r[s], e, !L(r, s));
		}
	}
	return o;
}
function u_(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = L(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && z(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = cv(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === W(n)) && (r = !0));
	}
	return r;
}
var d_ = /* @__PURE__ */ new WeakMap();
function f_(e, t, n = !1) {
	let r = __VUE_OPTIONS_API__ && n ? d_ : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, s = [], c = !1;
	if (__VUE_OPTIONS_API__ && !z(e)) {
		let r = (e) => {
			c = !0;
			let [n, r] = f_(e, t, !0);
			I(o, n), r && s.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !c) return V(e) && r.set(e, P), P;
	if (R(a)) for (let e = 0; e < a.length; e++) {
		let t = U(a[e]);
		p_(t) && (o[t] = N);
	}
	else if (a) for (let e in a) {
		let t = U(e);
		if (p_(t)) {
			let n = a[e], r = o[t] = R(n) || z(n) ? { type: n } : I({}, n), i = r.type, c = !1, l = !0;
			if (R(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = z(t) && t.name;
				if (n === "Boolean") {
					c = !0;
					break;
				}
				n === "String" && (l = !1);
			}
			else c = z(i) && i.name === "Boolean";
			r[0] = c, r[1] = l, (c || L(r, "default")) && s.push(t);
		}
	}
	let l = [o, s];
	return V(e) && r.set(e, l), l;
}
function p_(e) {
	return e[0] !== "$" && !ui(e);
}
var m_ = (e) => e === "_" || e === "_ctx" || e === "$stable", h_ = (e) => R(e) ? e.map(m0) : [m0(e)], g_ = (e, t, n) => {
	if (t._n) return t;
	let r = gf((...e) => h_(t(...e)), n);
	return r._c = !1, r;
}, __ = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (m_(n)) continue;
		let i = e[n];
		if (z(i)) t[n] = g_(n, i, r);
		else if (i != null) {
			let e = h_(i);
			t[n] = () => e;
		}
	}
}, e1 = (e, t) => {
	let n = h_(t);
	e.slots.default = () => n;
}, t1 = (e, t, n) => {
	for (let r in t) (n || !m_(r)) && (e[r] = t[r]);
}, n1 = (e, t, n) => {
	let r = e.slots = a_();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (t1(r, t, n), n && ea(r, "_", e, !0)) : __(t, r);
	} else t && e1(e, t);
}, r1 = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = N;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : t1(i, t, n) : (a = !t.$stable, __(t, i)), o = t;
	} else t && (e1(e, t), o = { default: 1 });
	if (a) for (let e in i) !m_(e) && o[e] == null && delete i[e];
}, i1 = function(e, t) {
	t && t.pendingBranch ? R(e) ? t.effects.push(...e) : t.effects.push(e) : pd(e);
};
function a1(e, t) {
	typeof __VUE_OPTIONS_API__ != "boolean" && (ra().__VUE_OPTIONS_API__ = !0), typeof __VUE_PROD_DEVTOOLS__ != "boolean" && (ra().__VUE_PROD_DEVTOOLS__ = !1), typeof __VUE_PROD_HYDRATION_MISMATCH_DETAILS__ != "boolean" && (ra().__VUE_PROD_HYDRATION_MISMATCH_DETAILS__ = !1);
	let n = ra();
	n.__VUE__ = !0, __VUE_PROD_DEVTOOLS__ && sf(n.__VUE_DEVTOOLS_GLOBAL_HOOK__, n);
	let { insert: r, remove: i, patchProp: a, createElement: o, createText: s, createComment: c, setText: l, setElementText: u, parentNode: d, nextSibling: f, setScopeId: p = F, insertStaticContent: m } = e, h = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !s0(e, t) && (r = me(e), de(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === P && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case g1:
				g(e, t, n, r);
				break;
			case _1:
				_(e, t, n, r);
				break;
			case e0:
				e ?? v(t, n, r, o);
				break;
			case h1:
				ie(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? x(e, t, n, r, i, a, o, s, c) : d & 6 ? ae(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, he);
		}
		u != null && i ? nm(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && nm(e.ref, null, a, e, !0);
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
				n && n._beginPatch(), ne(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ee = (e, t, n, i, s, c, l, d) => {
		let f, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (f = e.el = o(e.type, c, m && m.is, m), h & 8 ? u(f, e.children) : h & 16 && te(e.children, f, null, i, s, o1(e, c), l, d), _ && _f(e, null, i, "created"), S(f, e, e.scopeId, l, i), m) {
			for (let e in m) e !== "value" && !ui(e) && a(f, e, null, m[e], c, i);
			"value" in m && a(f, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && ev(p, i, e);
		}
		__VUE_PROD_DEVTOOLS__ && (ea(f, "__vnode", e, !0), ea(f, "__vueParentComponent", i, !0)), _ && _f(e, null, i, "beforeMount");
		let v = function(e, t) {
			return (!e || e && !e.pendingBranch) && t && !t.persisted;
		}(s, g);
		v ? g.beforeEnter(f) : g && !g.persisted && (f[m1] = !0), r(f, t, n), ((p = m && m.onVnodeMounted) || v || _) && i1(() => {
			try {
				p && ev(p, i, e), v && g.enter(f), _ && _f(e, null, i, "mounted");
			} finally {}
		}, s);
	}, S = (e, t, n, r, i) => {
		if (n && p(e, n), r) for (let t = 0; t < r.length; t++) p(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || p1(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				S(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, te = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? h0(e[l]) : m0(e[l]);
			h(null, c, t, n, r, i, a, o, s);
		}
	}, ne = (e, t, n, r, i, o, s) => {
		let c = t.el = e.el;
		__VUE_PROD_DEVTOOLS__ && (c.__vnode = t);
		let { patchFlag: l, dynamicChildren: d, dirs: f } = t;
		l |= e.patchFlag & 16;
		let p = e.props || N, m = t.props || N, h;
		if (n && s1(n, !1), (h = m.onVnodeBeforeUpdate) && ev(h, n, t, e), f && _f(t, e, n, "beforeUpdate"), n && s1(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (l = 0, s = !1, d = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && u(c, ""), d ? C(e.dynamicChildren, d, c, n, r, o1(t, i), o) : s || le(e, t, c, null, n, r, o1(t, i), o, !1), l > 0) {
			if (l & 16) re(c, p, m, n, i);
			else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], o = p[r], s = m[r];
					(s !== o || r === "value") && a(c, r, o, s, i, n);
				}
			}
			l & 1 && e.children !== t.children && u(c, t.children);
		} else !s && d == null && re(c, p, m, n, i);
		((h = m.onVnodeUpdated) || f) && i1(() => {
			h && ev(h, n, t, e), f && _f(t, e, n, "updated");
		}, r);
	}, C = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || f1(c), f = u && (c.type === h1 || !s0(c, l) || c.shapeFlag & 198) ? d(u) : n;
			h(c, l, f, null, r, i, a, o, !0);
		}
	}, re = (e, t, n, r, i) => {
		if (t !== n) {
			if (t !== N) for (let o in t) !ui(o) && !(o in n) && a(e, o, t[o], null, i, r);
			for (let o in n) {
				if (ui(o)) continue;
				let s = n[o], c = t[o];
				s !== c && o !== "value" && a(e, o, c, s, i, r);
			}
			"value" in n && a(e, "value", t.value, n.value, i);
		}
	}, ie = (e, t, n, i, a, o, c, l, u) => {
		let d = t.el = e ? e.el : s(""), f = t.anchor = e ? e.anchor : s(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), te(t.children || [], n, f, a, o, c, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (C(e.dynamicChildren, m, n, a, o, c, l), (t.key != null || a && t === a.subTree) && c1(e, t, !0)) : le(e, t, n, f, a, o, c, l, u);
	}, ae = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : oe(t, n, r, i, a, o, c) : w(e, t, c);
	}, oe = (e, t, n, r, i, a, o) => {
		let s = e.component = rv(e, r, i);
		if (am(e) && (s.ctx.renderer = he), fv(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, se, o, a), !e.el) {
				let r = s.subTree = d0(_1);
				_(null, r, t, n), e.placeholder = r.el;
			}
		} else se(s, e, t, n, i, a, o);
	}, w = (e, t, n) => {
		let r = t.component = e.component;
		if (e_(e, t, n)) {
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
					let n = u1(e);
					if (n) {
						t && (t.el = c.el, ce(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? i1(t, i) : l());
							};
							t.flags = 48, i1(t, i);
						});
						return;
					}
				}
				let u = t, f;
				s1(e, !1), t ? (t.el = c.el, ce(e, t, o)) : t = c, n && _i(n), (f = t.props && t.props.onVnodeBeforeUpdate) && ev(f, s, t, c), s1(e, !0);
				let p = mg(e), m = e.subTree;
				e.subTree = p, h(m, p, d(m.el || f1(m)), me(m), e, i, a), t.el = p.el, u === null && r_(e, p.el), r && i1(r, i), (f = t.props && t.props.onVnodeUpdated) && i1(() => ev(f, s, t, c), i), __VUE_PROD_DEVTOOLS__ && lf(e);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = im(t);
				if (s1(e, !1), l && _i(l), !m && (o = c && c.onVnodeBeforeMount) && ev(o, d, t), s1(e, !0), s && j) {
					let t = () => {
						e.subTree = mg(e), j(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = mg(e);
					h(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && i1(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					i1(() => ev(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && im(d.vnode) && d.vnode.shapeFlag & 256) && e.a && i1(e.a, i), e.isMounted = !0, __VUE_PROD_DEVTOOLS__ && cf(e), t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new ao(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => dd(u), s1(e, !0), l();
	}, ce = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, c_(e, t.props, r, n), r1(e, t.children, n), rs(), md(e), J();
	}, le = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, d = e ? e.shapeFlag : 0, f = t.children, { patchFlag: p, shapeFlag: m } = t;
		if (p > 0) {
			if (p & 128) {
				ue(l, f, n, r, i, a, o, s, c);
				return;
			}
			if (p & 256) {
				T(l, f, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (d & 16 && O(l, i, a), f !== l && u(n, f)) : d & 16 ? m & 16 ? ue(l, f, n, r, i, a, o, s, c) : O(l, i, a, !0) : (d & 8 && u(n, ""), m & 16 && te(f, n, r, i, a, o, s, c));
	}, T = (e, t, n, r, i, a, o, s, c) => {
		e ||= P, t ||= P;
		let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
		for (; f < d; f++) {
			let r = t[f] = c ? h0(t[f]) : m0(t[f]);
			h(e[f], r, n, null, i, a, o, s, c);
		}
		l > u ? O(e, i, a, !0, !1, d) : te(t, n, r, i, a, o, s, c, d);
	}, ue = (e, t, n, r, i, a, o, s, c) => {
		let l = 0, u = t.length, d = e.length - 1, f = u - 1;
		for (; l <= d && l <= f;) {
			let r = e[l], u = t[l] = c ? h0(t[l]) : m0(t[l]);
			if (s0(r, u)) h(r, u, n, null, i, a, o, s, c);
			else break;
			l++;
		}
		for (; l <= d && l <= f;) {
			let r = e[d], l = t[f] = c ? h0(t[f]) : m0(t[f]);
			if (s0(r, l)) h(r, l, n, null, i, a, o, s, c);
			else break;
			d--, f--;
		}
		if (l > d) {
			if (l <= f) {
				let e = f + 1, d = e < u ? t[e].el : r;
				for (; l <= f;) h(null, t[l] = c ? h0(t[l]) : m0(t[l]), n, d, i, a, o, s, c), l++;
			}
		} else if (l > f) for (; l <= d;) de(e[l], i, a, !0), l++;
		else {
			let p = l, m = l, g = /* @__PURE__ */ new Map();
			for (l = m; l <= f; l++) {
				let e = t[l] = c ? h0(t[l]) : m0(t[l]);
				e.key != null && g.set(e.key, l);
			}
			let _, v = 0, y = f - m + 1, b = !1, x = 0, ee = Array(y);
			for (l = 0; l < y; l++) ee[l] = 0;
			for (l = p; l <= d; l++) {
				let r = e[l], u;
				if (v >= y) de(r, i, a, !0);
				else {
					if (r.key != null) u = g.get(r.key);
					else for (_ = m; _ <= f; _++) if (ee[_ - m] === 0 && s0(r, t[_])) {
						u = _;
						break;
					}
					u === void 0 ? de(r, i, a, !0) : (ee[u - m] = l + 1, u >= x ? x = u : b = !0, h(r, t[u], n, null, i, a, o, s, c), v++);
				}
			}
			let S = b ? l1(ee) : P;
			for (_ = S.length - 1, l = y - 1; l >= 0; l--) {
				let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || f1(f) : r;
				ee[l] === 0 ? h(null, d, n, p, i, a, o, s, c) : b && (_ < 0 || l !== S[_] ? E(d, n, p, 2) : _--);
			}
		}
	}, E = (e, t, n, a, o = null) => {
		let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) E(e.component.subTree, t, n, a);
		else if (d & 128) e.suspense.move(t, n, a);
		else if (d & 64) c.move(e, t, n, he);
		else if (c === h1) {
			r(s, t, n);
			for (let e = 0; e < u.length; e++) E(u[e], t, n, a);
			r(e.anchor, t, n);
		} else if (c === e0) y(e, t, n);
		else if (a !== 2 && d & 1 && l) {
			if (a === 0) l.persisted && !s[dp] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), i1(() => l.enter(s), o));
			else {
				let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? i(s) : r(s, t, n);
				}, d = () => {
					let e = s._isLeaving || !!s[dp];
					s._isLeaving && s[dp](!0), l.persisted && !e ? u() : a(s, () => {
						u(), c && c();
					});
				};
				o ? o(s, u, d) : d();
			}
		} else r(s, t, n);
	}, de = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (rs(), nm(s, null, n, e, !0), J()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !im(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && ev(_, t, e), u & 6) D(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && _f(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, he, r) : l && !l.hasOnce && (a !== h1 || d > 0 && d & 64) ? O(l, t, n, !1, !0) : (a === h1 && d & 384 || !i && u & 16) && O(c, t, n), r && fe(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && i1(() => {
			_ && ev(_, t, e), h && _f(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, fe = (e) => {
		let { type: t, el: n, anchor: r, transition: a } = e, o = t === h1;
		if (o && !a) {
			pe(n, r);
			return;
		}
		if (t === e0) {
			b(e), a && !a.persisted && a.afterLeave && a.afterLeave();
			return;
		}
		let s = o ? hp(e) : e, c = () => {
			o ? d(n) && pe(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
		};
		if (s && s.shapeFlag & 1 && a && !a.persisted) {
			let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, pe = (e, t) => {
		let n;
		for (; e !== t;) n = f(e), i(e), e = n;
		i(t);
	}, D = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		d1(c), d1(l), r && _i(r), i.stop(), a ? (a.flags |= 8, de(o, e, t, n)) : o && (o.transition = e.vnode.transition, de(o, e, t, n)), s && i1(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, i1(u, t), __VUE_PROD_DEVTOOLS__ && df(e);
	}, O = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) de(e[o], t, n, r, i);
	}, me = (e) => {
		if (e.shapeFlag & 6) return me(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = f(e.anchor || e.el), n = t && t[lp];
		return n ? f(n) : t;
	}, k = (e, t, n) => {
		_d(() => {
			e == null ? t._vnode && de(t._vnode, null, null, !0) : h(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : nv);
	}, he = {
		p: h,
		um: de,
		m: E,
		r: fe,
		mt: oe,
		mc: te,
		pc: le,
		pbc: C,
		n: me,
		o: e
	}, A, j;
	return t && ([A, j] = t(he)), {
		render: k,
		hydrate: A,
		createApp: sg(k, A)
	};
}
function o1({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function s1({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function c1(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (R(r) && R(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = h0(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && c1(t, a)), a.type === g1 && (a.patchFlag === -1 && (a = i[e] = h0(a)), a.el = t.el), a.type === e0 && (a = i[e] = h0(a), a.el = t.el, a.anchor = t.anchor), a.type === _1 && !a.el && (a.el = t.el);
	}
}
function l1(e) {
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
function u1(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : u1(t);
}
function d1(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function f1(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return f1(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? f1(n.activeBranch) : null;
}
var p1 = (e) => e.__isSuspense, m1 = /* @__PURE__ */ Symbol("_deferredEnter"), h1 = /* @__PURE__ */ Symbol.for("v-fgt"), g1 = /* @__PURE__ */ Symbol.for("v-txt"), _1 = /* @__PURE__ */ Symbol.for("v-cmt"), e0 = /* @__PURE__ */ Symbol.for("v-stc"), t0 = [], n0 = null;
function r0() {
	t0.pop(), n0 = t0[t0.length - 1] || null;
}
var i0 = 1;
function a0(e, t = !1) {
	i0 += e, e < 0 && n0 && t && (n0.hasOnce = !0);
}
function o0(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function s0(e, t) {
	return e.type === t.type && e.key === t.key;
}
var c0 = ({ key: e }) => e ?? null, l0 = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : B(e) || /* @__PURE__ */ $(e) || z(e) ? {
	i: pf,
	r: e,
	k: t,
	f: !!n
} : e);
function u0(e, t = null, n = null, r = 0, i = null, a = e === h1 ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && c0(t),
		ref: t && l0(t),
		scopeId: mf,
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
		ctx: pf
	};
	return s ? (g0(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= B(n) ? 8 : 16), i0 > 0 && !o && n0 && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && n0.push(c), c;
}
var d0 = function(e, t = null, n = null, r = 0, i = null, a = !1) {
	var o;
	if (e && e !== ih || (e = _1), o0(e)) {
		let r = f0(e, t, !0);
		if (n && g0(r, n), i0 > 0 && !a && n0) {
			let t = r.shapeFlag & 6 ? n0.indexOf(e) : -1;
			t > -1 ? n0[t] = r : n0.push(r);
		}
		return r.patchFlag = -2, r;
	}
	if (o = e, z(o) && "__vccOpts" in o && (e = e.__vccOpts), t) {
		t = function(e) {
			return e ? /* @__PURE__ */ _l(e) ? I({}, e) : o_(e) ? I({}, e[gv] || e) : e : null;
		}(t);
		let { class: e, style: n } = t;
		e && !B(e) && (t.class = la(e)), V(n) && (/* @__PURE__ */ _l(n) && !R(n) && (n = I({}, n)), t.style = ia(n));
	}
	let s = B(e) ? 1 : p1(e) ? 128 : up(e) ? 64 : V(e) ? 4 : z(e) ? 2 : 0;
	return u0(e, t, n, r, i, s, a, !0);
};
function f0(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? _0(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && c0(l),
		ref: t && t.ref ? n && a ? R(a) ? a.concat(l0(t)) : [a, l0(t)] : l0(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== h1 ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && f0(e.ssContent),
		ssFallback: e.ssFallback && f0(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && mp(u, c.clone(u)), u;
}
function p0(e = " ", t = 0) {
	return d0(g1, null, e, t);
}
function m0(e) {
	return e == null || typeof e == "boolean" ? d0(_1) : R(e) ? d0(h1, null, e.slice()) : o0(e) ? h0(e) : d0(g1, null, String(e));
}
function h0(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : f0(e);
}
function g0(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (R(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), g0(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !o_(t) ? t._ctx = pf : r === 3 && pf && (pf.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (z(t)) {
		if (r & 65) {
			g0(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: pf
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [p0(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function _0(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = la([t.class, r.class]));
		else if (e === "style") t.style = ia([t.style, r.style]);
		else if (hr(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(R(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !gr(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function ev(e, t, n, r = null) {
	_u(e, t, 7, [n, r]);
}
var tv = /* @__PURE__ */ ag(), nv = 0;
function rv(e, t, n) {
	let r = e.type, i = (t ? t.appContext : e.appContext) || tv, a = {
		uid: nv++,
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
		scope: new to(!0),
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
		propsOptions: f_(r, i),
		emitsOptions: fg(r, i),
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
	return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = ug.bind(null, a), e.ce && e.ce(a), a;
}
var iv = null, av = () => iv || pf, ov, sv;
{
	let e = ra(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	ov = t("__VUE_INSTANCE_SETTERS__", (e) => iv = e), sv = t("__VUE_SSR_SETTERS__", (e) => dv = e);
}
var cv = (e) => {
	let t = iv;
	return ov(e), e.scope.on(), () => {
		e.scope.off(), ov(t);
	};
}, lv = () => {
	iv && iv.scope.off(), ov(null);
};
function uv(e) {
	return e.vnode.shapeFlag & 4;
}
var dv = !1;
function fv(e, t = !1, n = !1) {
	t && sv(t);
	let { props: r, children: i } = e.vnode, a = uv(e);
	s_(e, r, a, t), n1(e, i, n || t);
	let o = a ? pv(e, t) : void 0;
	return t && sv(!1), o;
}
function pv(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ch);
	let { setup: r } = n;
	if (r) {
		rs();
		let n = e.setupContext = r.length > 1 ? function(e) {
			return {
				attrs: new Proxy(e.attrs, _v),
				slots: e.slots,
				emit: e.emit,
				expose: (t) => {
					e.exposed = t || {};
				}
			};
		}(e) : null, i = cv(e), a = gu(r, e, 0, [e.props, n]), o = H(a);
		if (J(), i(), (o || e.sp) && !im(e) && _p(e), o) {
			if (a.then(lv, lv), t) return a.then((n) => {
				sv(!0);
				try {
					mv(e, n, t);
				} finally {
					sv(!1);
				}
			}).catch((t) => {
				ed(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else mv(e, a, t);
	} else hv(e, t);
}
function mv(e, t, n) {
	z(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : V(t) && (__VUE_PROD_DEVTOOLS__ && (e.devtoolsRawSetupState = t), e.setupState = su(t)), hv(e, n);
}
function hv(e, t, n) {
	let r = e.type;
	if (e.render ||= r.render || F, __VUE_OPTIONS_API__) {
		let t = cv(e);
		rs();
		try {
			dh(e);
		} finally {
			J(), t();
		}
	}
}
var gv = /* @__PURE__ */ Symbol(), _v = { get(e, t) {
	return X(e, "get", ""), t === gv ? e : e[t];
} };
function ey(e) {
	var t;
	return e.exposed ? e.exposeProxy ||= new Proxy(su((t = e.exposed, !L(t, "__v_skip") && Object.isExtensible(t) && ea(t, "__v_skip", !0), t)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in oh) return oh[n](e);
		},
		has(e, t) {
			return t in e || t in oh;
		}
	}) : e.proxy;
}
var ty = (e, t) => /* @__PURE__ */ lu(e, t, dv);
function ny(e, t, n) {
	try {
		a0(-1);
		let r = arguments.length;
		return r === 2 ? V(t) && !R(t) ? o0(t) ? d0(e, null, [t]) : d0(e, t) : d0(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && o0(n) && (n = [n]), d0(e, t, n));
	} finally {
		a0(1);
	}
}
var ry = "3.5.48", iy = void 0, ay = typeof window < "u" && window.trustedTypes;
if (ay) try {
	iy = /* @__PURE__ */ ay.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var oy = iy ? (e) => iy.createHTML(e) : (e) => e, sy = "http://www.w3.org/2000/svg", cy = "http://www.w3.org/1998/Math/MathML", ly = typeof document < "u" ? document : null, uy = ly && /* @__PURE__ */ ly.createElement("template"), dy = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? ly.createElementNS(sy, e) : t === "mathml" ? ly.createElementNS(cy, e) : n ? ly.createElement(e, { is: n }) : ly.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => ly.createTextNode(e),
	createComment: (e) => ly.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => ly.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			uy.innerHTML = oy(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = uy.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, fy = /* @__PURE__ */ Symbol("_vtc"), py = /* @__PURE__ */ Symbol("_vod"), my = /* @__PURE__ */ Symbol("_vsh"), hy = /* @__PURE__ */ Symbol(""), gy = /(?:^|;)\s*display\s*:/;
function _y(e, t, n) {
	let r = e.style, i = B(n), a = !1;
	if (n && !i) {
		if (t) {
			if (B(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? t2(r, t, "");
			}
			else for (let e in t) n[e] ?? t2(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? t2(r, i, "") : a2(e, i, !B(t) && t ? t[i] : void 0, o) || t2(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[hy];
			e && (n += ";" + e), r.cssText = n, a = gy.test(n);
		}
	} else t && e.removeAttribute("style");
	py in e && (i && t === n || (e[py] = a ? r.display : ""), e[my] && (r.display = "none"));
}
var e2 = /\s*!important$/;
function t2(e, t, n) {
	if (R(n)) n.forEach((n) => t2(e, t, n));
	else if (n ??= "", t.startsWith("--")) e2.test(n) ? e.setProperty(t, n.replace(e2, ""), "important") : e.setProperty(t, n);
	else {
		let r = i2(e, t);
		e2.test(n) ? e.setProperty(W(r), n.replace(e2, ""), "important") : e[r] = n;
	}
}
var n2 = [
	"Webkit",
	"Moz",
	"ms"
], r2 = {};
function i2(e, t) {
	let n = r2[t];
	if (n) return n;
	let r = U(t);
	if (r !== "filter" && r in e) return r2[t] = r;
	r = hi(r);
	for (let n = 0; n < n2.length; n++) {
		let i = n2[n] + r;
		if (i in e) return r2[t] = i;
	}
	return t;
}
function a2(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && B(r) && n === r;
}
var o2 = "http://www.w3.org/1999/xlink";
function s2(e, t, n, r, i, a = da(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(o2, t.slice(6, t.length)) : e.setAttributeNS(o2, t, n) : n == null || a && !fa(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : ii(n) ? String(n) : n);
}
function c2(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? oy(n) : n);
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
		r === "boolean" ? n = fa(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
var l2 = /* @__PURE__ */ Symbol("_vei");
function u2(e, t, n, r, i = null) {
	let a = e[l2] || (e[l2] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = p2(t);
		r ? function(e, t, n, r) {
			e.addEventListener(t, n, r);
		}(e, n, a[t] = _2(r, i), s) : o && (function(e, t, n, r) {
			e.removeEventListener(t, n, r);
		}(e, n, o, s), a[t] = void 0);
	}
}
var d2 = /(Once|Passive|Capture)$/, f2 = /^on:?(?:Once|Passive|Capture)$/;
function p2(e) {
	let t, n;
	for (; (n = e.match(d2)) && !f2.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : W(e.slice(2)), t];
}
var m2 = 0, h2 = /* @__PURE__ */ Promise.resolve(), g2 = () => m2 ||= (h2.then(() => m2 = 0), Date.now());
function _2(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (R(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && _u(e, t, 5, a);
			}
		} else _u(r, t, 5, [e]);
	};
	return n.value = e, n.attached = g2(), n;
}
var e4 = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123;
function t4(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && e4(t) && z(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return e4(t) && B(n) ? !1 : t in e;
}
function n4(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = U(t);
	return Array.isArray(n) ? n.some((e) => U(e) === r) : Object.keys(n).some((e) => U(e) === r);
}
var r4 = /* @__PURE__ */ I({ patchProp: (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? function(e, t, n) {
		let r = e[fy];
		r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
	}(e, r, o) : t === "style" ? _y(e, n, r) : hr(t) ? gr(t) || u2(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : t4(e, t, r, o)) ? (c2(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || s2(e, t, r, o, a, t !== "value")) : e._isVueCE && (n4(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !B(r))) ? c2(e, U(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), s2(e, t, r, o));
} }, dy), i4, a4 = ((...e) => {
	let t = (i4 ||= function(e) {
		return a1(e);
	}(r4)).createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = B(e) ? document.querySelector(e) : e;
		if (!r) return;
		let i = t._component;
		z(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, o4(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function o4(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function s4(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = s4(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function c4() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = s4(e)) && (r && (r += " "), r += t);
	return r;
}
// node_modules/.pnpm/@floating-ui+utils@0.2.13/node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var l4 = Math.min, u4 = Math.max, d4 = Math.round, f4 = Math.floor, p4 = (e) => ({
	x: e,
	y: e
}), m4 = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function h4(e, t, n) {
	return u4(e, l4(t, n));
}
function g4(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function _4(e) {
	return e.split("-")[0];
}
function e3(e) {
	return e.split("-")[1];
}
function t3(e) {
	return e === "x" ? "y" : "x";
}
function n3(e) {
	return e === "y" ? "height" : "width";
}
function r3(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function i3(e) {
	return t3(r3(e));
}
function a3(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function o3(e) {
	let t = _4(e);
	return m4[t] + e.slice(t.length);
}
function s3(e) {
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
// node_modules/.pnpm/@floating-ui+core@1.8.1/node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function c3(e, t, n) {
	let { reference: r, floating: i } = e, a = r3(t), o = i3(t), s = n3(a), c = n3(o), l = _4(t), u = e3(t), d = r[c] / 2 - i[c] / 2;
	return {
		[a]: l === "top" || l === "left" ? r[a] - i[s] : r[a] + r[s],
		[o]: r[o] + r[c] / 2 - i[c] / 2 + (u ? d * (u === "end" ? 1 : -1) * (n && a === "y" ? -1 : 1) : 0)
	};
}
async function l3(e, t) {
	var n, r;
	t === void 0 && (t = {});
	let { x: i, y: a, platform: o, rects: s, elements: c, strategy: l } = e, { boundary: u = "clippingAncestors", rootBoundary: d = "viewport", elementContext: f = "floating", altBoundary: p = !1, padding: m = 0 } = g4(t, e), h = typeof (r = m) == "number" ? {
		top: r,
		right: r,
		bottom: r,
		left: r
	} : (n = r, {
		top: n.top ?? 0,
		right: n.right ?? 0,
		bottom: n.bottom ?? 0,
		left: n.left ?? 0
	}), g = c[p ? f === "floating" ? "reference" : "floating" : f], _ = s3(await o.getClippingRect({
		element: await (o.isElement == null ? void 0 : o.isElement(g)) ?? !0 ? g : g.contextElement || await (o.getDocumentElement == null ? void 0 : o.getDocumentElement(c.floating)),
		boundary: u,
		rootBoundary: d,
		strategy: l
	})), v = f === "floating" ? {
		x: i,
		y: a,
		width: s.floating.width,
		height: s.floating.height
	} : s.reference, y = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(c.floating)), b = s3(o.convertOffsetParentRelativeRectToViewportRelativeRect ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: c,
		rect: v,
		offsetParent: y,
		strategy: l
	}) : v), x = v.width ? b.width / v.width : 0, ee = v.height ? b.height / v.height : 0, S = await (o.isElement == null ? void 0 : o.isElement(y)) && await (o.getScale == null ? void 0 : o.getScale(y)) || {
		x: x || ee || 1,
		y: ee || x || 1
	};
	return {
		top: (_.top - b.top + h.top) / S.y,
		bottom: (b.bottom - _.bottom + h.bottom) / S.y,
		left: (_.left - b.left + h.left) / S.x,
		right: (b.right - _.right + h.right) / S.x
	};
}
var u3 = 50, d3 = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: l3
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = c3(l, r, c), f = r, p = 0, m = {};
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
		}, x && p < u3 && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = c3(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, f3 = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n, r, i;
			let { placement: a, middlewareData: o, rects: s, initialPlacement: c, platform: l, elements: u } = t, { mainAxis: d = !0, crossAxis: f = !0, fallbackPlacements: p, fallbackStrategy: m = "bestFit", fallbackAxisSideDirection: h = "none", flipAlignment: g = !0, ..._ } = g4(e, t);
			if ((i = o.arrow) != null && i.alignmentOffset) return {};
			let v = _4(a), y = r3(c), b = _4(c) === c, x = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)), ee = p || (b || !g ? [o3(c)] : (n = c, r = o3(n), [
				a3(n),
				r,
				a3(r)
			])), S = h !== "none";
			!p && S && ee.push(...function(e, t, n, r) {
				let i = e3(e), a = function(e, t, n) {
					return r3(e) === "y" ? t === !!n ? ["right", "left"] : ["left", "right"] : t ? ["top", "bottom"] : ["bottom", "top"];
				}(e, n === "start", r);
				return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(a3)))), a;
			}(c, g, h, x));
			let te = [c, ...ee], ne = await l.detectOverflow(t, _), C = [], re = o.flip?.overflows || [];
			if (d && C.push(ne[v]), f) {
				let e = function(e, t, n) {
					n === void 0 && (n = !1);
					let r = e3(e), i = i3(e), a = n3(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
					return t.reference[a] > t.floating[a] && (o = o3(o)), [o, o3(o)];
				}(a, s, x);
				C.push(ne[e[0]], ne[e[1]]);
			}
			if (re = [...re, {
				placement: a,
				overflows: C
			}], !C.every((e) => e <= 0)) {
				let e = (o.flip?.index || 0) + 1, t = te[e];
				if (t && (f !== "alignment" || y === r3(t) || re.every((e) => r3(e.placement) !== y || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: re
					},
					reset: { placement: t }
				};
				let n = re.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (n || (m === "bestFit" ? n = re.filter((e) => {
					let t = r3(e.placement);
					return !S || t === y || t === "y";
				}).map((e) => [e.placement, e.overflows.reduce((e, t) => e + (t > 0 ? t : 0), 0)]).sort((e, t) => e[1] - t[1])[0]?.[0] : m === "initialPlacement" && (n = c)), a !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, p3 = /*#__PURE__*/ new Set(["left", "top"]);
async function m3(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = _4(n), s = e3(n), c = r3(n) === "y", l = p3.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = g4(t, e), f, p = 0, m;
	return typeof d == "number" ? f = d : (f = d.mainAxis || 0, p = d.crossAxis || 0, m = d.alignmentAxis), s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var h3 = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await m3(t, e);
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
}, g3 = function(e) {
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
			} }, ...l } = g4(e, t), u = await a.detectOverflow(t, l), d = r3(i), f = t3(d), p = t[f], m = t[d], h = (e, t) => h4(t + u[e === "y" ? "top" : "left"], t, t - u[e === "y" ? "bottom" : "right"]);
			o && (p = h(f, p)), s && (m = h(d, m));
			let g = c.fn({
				...t,
				[f]: p,
				[d]: m
			});
			return {
				...g,
				data: {
					x: g.x - n,
					y: g.y - r,
					enabled: {
						[f]: o,
						[d]: s
					}
				}
			};
		}
	};
};
// node_modules/.pnpm/@floating-ui+utils@0.2.13/node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function _3() {
	return typeof window < "u";
}
function e6(e) {
	return r6(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function t6(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function n6(e) {
	return ((r6(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function r6(e) {
	return _3() ? e instanceof Node || e instanceof t6(e).Node : !1;
}
function i6(e) {
	return _3() ? e instanceof Element || e instanceof t6(e).Element : !1;
}
function a6(e) {
	return _3() ? e instanceof HTMLElement || e instanceof t6(e).HTMLElement : !1;
}
function o6(e) {
	return !_3() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof t6(e).ShadowRoot;
}
function s6(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = tb(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function c6(e) {
	return /^(table|td|th)$/.test(e6(e));
}
var l6 = [":popover-open", ":modal"];
function u6(e) {
	if (typeof e.matches != "function") return !1;
	for (let t = 0; t < l6.length;) try {
		if (e.matches(l6[t])) return !0;
		t++;
	} catch {
		l6.splice(t, 1);
	}
	return !1;
}
var d6 = /transform|translate|scale|rotate|perspective|filter/, f6 = /paint|layout|strict|content/, p6 = (e) => !!e && e !== "none", m6;
function h6(e) {
	let t = i6(e) ? tb(e) : e;
	return p6(t.transform) || p6(t.translate) || p6(t.scale) || p6(t.rotate) || p6(t.perspective) || !_6() && (p6(t.backdropFilter) || p6(t.filter)) || d6.test(t.willChange || "") || f6.test(t.contain || "");
}
function g6(e) {
	let t = rb(e);
	for (; a6(t) && !eb(t);) {
		if (h6(t)) return t;
		if (u6(t)) return null;
		t = rb(t);
	}
	return null;
}
function _6() {
	return m6 ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
}
function eb(e) {
	return /^(html|body|#document)$/.test(e6(e));
}
function tb(e) {
	return t6(e).getComputedStyle(e);
}
function nb(e) {
	return i6(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function rb(e) {
	if (e6(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || o6(e) && e.host || n6(e);
	return o6(t) ? t.host : t;
}
function ib(e) {
	let t = rb(e);
	return eb(t) ? (e.ownerDocument || e).body || n6(e) : a6(t) && s6(t) ? t : ib(t);
}
function ab(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = ib(e), i = r === e.ownerDocument?.body || r === n6(e), a = t6(r);
	if (i) {
		let e = ob(a);
		return t.concat(a, a.visualViewport || [], r && s6(r) ? r : [], e && n ? ab(e) : []);
	}
	return t.concat(r, ab(r, [], n));
}
function ob(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// node_modules/.pnpm/@floating-ui+dom@1.8.1/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function sb(e) {
	let t = tb(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = a6(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = d4(n) !== a || d4(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function cb(e) {
	return i6(e) ? e : e.contextElement;
}
function lb(e) {
	let t = cb(e);
	if (!a6(t)) return p4(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = sb(t), o = (a ? d4(n.width) : n.width) / r, s = (a ? d4(n.height) : n.height) / i;
	return {
		x: o && Number.isFinite(o) ? o : 1,
		y: s && Number.isFinite(s) ? s : 1
	};
}
var ub = /*#__PURE__*/ p4(0);
function db(e) {
	let t = t6(e);
	return !_6() || !t.visualViewport ? ub : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function fb(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = cb(e), o = t && (!r || i6(r)) ? lb(r || e) : p4(1), s = function(e, t, n) {
		return t === void 0 && (t = !1), !!n && t && n === t6(e);
	}(a, n, r) ? db(a) : p4(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = t6(a), t = i6(r) ? t6(r) : r, n = e, i = ob(n);
		for (; i && t !== n;) {
			let e = lb(i), t = i.getBoundingClientRect(), r = tb(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = t6(i), i = ob(n);
		}
	}
	return s3({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function pb(e) {
	return e.currentCSSZoom || 1;
}
function mb(e, t) {
	return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function hb(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - mb(e, n),
		y: n.top + t.scrollTop
	};
}
function gb(e) {
	let t = nb(e), n = e.ownerDocument.body || e, r = u4(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = u4(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + mb(e), o = -t.scrollTop;
	return tb(n).direction === "rtl" && (a += u4(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var _b = 25;
function e8(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = t6(e), a = n6(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !_6() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	let d = mb(a, a.getBoundingClientRect()), f = i.document.compatMode === "BackCompat" ? s - a.clientWidth : a.clientWidth - a.offsetWidth * pb(a);
	if (d <= 0 && f > 0 && f / pb(a.ownerDocument.body || a) <= _b) {
		let e = tb(a).scrollbarGutter;
		e && e !== "auto" && (s -= f);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function t8(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = e8(e, n, t);
	else if (t === "document") r = gb(n6(e));
	else if (i6(t)) r = function(e, t) {
		let n = fb(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = lb(e);
		return {
			width: e.clientWidth * a.x,
			height: e.clientHeight * a.y,
			x: i * a.x,
			y: r * a.y
		};
	}(t, n);
	else {
		let n = db(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return s3(r);
}
function n8(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = ab(e, [], !1).filter((e) => i6(e) && !eb(e)), i = null, a = tb(e).position === "fixed", o = a ? rb(e) : e;
	for (; i6(o) && !eb(o);) {
		let e = tb(o), t = h6(o), n = i ? i.position : a ? "fixed" : "";
		if (!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, u6(o)) {
			let e = ab(o, [], !1);
			r = r.filter((t) => !e.includes(t));
			break;
		}
		o = rb(o);
	}
	return t.set(e, r), r;
}
function r8(e, t, n, r) {
	let i = a6(t), a = n6(t), o = n === "fixed", s = fb(e, !0, o, t), c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = 0, u = 0;
	if ((i || !o) && ((e6(t) !== "body" || s6(a)) && (c = nb(t)), i)) {
		let e = fb(t, !0, o, t);
		l = e.x + t.clientLeft, u = e.y + t.clientTop;
	}
	i || (l = mb(a));
	let d = !i && !o ? hb(a, c) : p4(0), f = i6(t) ? 1 : pb(r);
	return {
		x: (s.left + c.scrollLeft - l - d.x) / f,
		y: (s.top + c.scrollTop - u - d.y) / f,
		width: s.width / f,
		height: s.height / f
	};
}
function i8(e) {
	return tb(e).position === "static";
}
function a8(e, t) {
	if (!a6(e) || tb(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return n6(e) === n && (n = n.ownerDocument.body), n;
}
function o8(e, t) {
	let n = t6(e);
	if (u6(e)) return n;
	if (!a6(e)) {
		let t = rb(e);
		for (; t && !eb(t);) {
			if (i6(t) && !i8(t)) return t;
			t = rb(t);
		}
		return n;
	}
	let r = a8(e, t);
	for (; r && c6(r) && i8(r);) r = a8(r, t);
	return r && eb(r) && i8(r) && !h6(r) ? n : r || g6(e) || n;
}
var s8 = {
	convertOffsetParentRelativeRectToViewportRelativeRect: function(e) {
		let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = n6(r);
		if (r === o) return n;
		let s = {
			scrollLeft: 0,
			scrollTop: 0
		}, c = p4(1), l = 0, u = 0, d = a6(r);
		if ((d || !a) && ((e6(r) !== "body" || s6(o)) && (s = nb(r)), d)) {
			let e = fb(r);
			c = lb(r), l = e.x + r.clientLeft * c.x, u = e.y + r.clientTop * c.y;
		}
		let f = !d && !a ? hb(o, s) : p4(0);
		return !i6(r) && t && (c = p4(pb(t.floating))), {
			width: n.width * c.x,
			height: n.height * c.y,
			x: n.x * c.x - s.scrollLeft * (d ? c.x : 1) + l + f.x,
			y: n.y * c.y - s.scrollTop * (d ? c.y : 1) + u + f.y
		};
	},
	getDocumentElement: n6,
	getClippingRect: function(e) {
		let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? u6(t) ? [] : n8(t, this._c) : [].concat(n), r], o = t8(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
		for (let e = 1; e < a.length; e++) {
			let n = t8(t, a[e], i);
			s = u4(n.top, s), c = l4(n.right, c), l = l4(n.bottom, l), u = u4(n.left, u);
		}
		return {
			width: c - u,
			height: l - s,
			x: u,
			y: s
		};
	},
	getOffsetParent: o8,
	getElementRects: async function(e) {
		let t = this.getOffsetParent || o8, n = await (0, this.getDimensions)(e.floating);
		return {
			reference: r8(e.reference, await t(e.floating), e.strategy, e.floating),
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
		let { width: t, height: n } = sb(e);
		return {
			width: t,
			height: n
		};
	},
	getScale: lb,
	isElement: i6,
	isRTL: function(e) {
		return tb(e).direction === "rtl";
	}
};
function c8(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function l8(e, t, n) {
	let r = null, i, a = n6(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = f4(d), h = f4(a.clientWidth - (u + f)), g = f4(a.clientHeight - (d + p)), _ = f4(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: h4(0, c, 1) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!c8(l, e.getBoundingClientRect())) return s();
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
	let c = t6(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function u8(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = cb(e), u = i || a ? [...l ? ab(l) : [], ...t ? ab(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? l8(l, n, a) : null, f = -1, p = null, m = -1, h = -1, g = !1;
	o && (p = new ResizeObserver((e) => {
		let r = !1, i = !1;
		e.forEach((e) => {
			let { target: n, contentRect: a } = e;
			if (n !== t) {
				r = !0, i = !0;
				return;
			}
			g && (g = !1, r = !0);
			let { width: o, height: s } = a;
			(o !== m || s !== h) && (r = !0), m = o, h = s;
		}), r && (p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		}), g = i), n());
	}), l && !c && p.observe(l), t && p.observe(t));
	let _, v = null, y = !1;
	c && b();
	function b() {
		let t = fb(e);
		v && !c8(v, t) && n(), v = t, y || (_ = requestAnimationFrame(b));
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && (y = !0, cancelAnimationFrame(_));
	};
}
var d8 = h3, f8 = g3, p8 = f3, m8 = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...s8,
		...i.platform,
		_c: r
	};
	return d3(e, t, {
		...i,
		platform: a
	});
};
export { ip as _, f8 as a, fr as b, h1 as c, ny as d, ld as f, ap as g, _m as h, d8 as i, ty as l, pm as m, m8 as n, c4 as o, gm as p, p8 as r, a4 as s, u8 as t, gp as u, nu as v, ru as y };
