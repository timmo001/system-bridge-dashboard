// ../../../node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: ee, getOwnPropertyNames: te, getOwnPropertySymbols: ne, getPrototypeOf: re } = Object, ie = globalThis, ae = ie.trustedTypes, oe = ae ? ae.emptyScript : "", se = ie.reactiveElementPolyfillSupport, d = (e, t) => e, ce = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? oe : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, le = (e, t) => !l(e, t), ue = {
	attribute: !0,
	type: String,
	converter: ce,
	reflect: !1,
	useDefault: !1,
	hasChanged: le
};
Symbol.metadata ??= Symbol("metadata"), ie.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var f = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = ue) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = ee(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? ue;
	}
	static _$Ei() {
		if (this.hasOwnProperty(d("elementProperties"))) return;
		let e = re(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(d("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(d("properties"))) {
			let e = this.properties, t = [...te(e), ...ne(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? ce : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? ce : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? le)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			(e = this.shouldUpdate(t)) ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
f.elementStyles = [], f.shadowRootOptions = { mode: "open" }, f[d("elementProperties")] = /* @__PURE__ */ new Map(), f[d("finalized")] = /* @__PURE__ */ new Map(), se?.({ ReactiveElement: f }), (ie.reactiveElementVersions ??= []).push("2.1.2");
// ../../../node_modules/lit-html/lit-html.js
var de = globalThis, et = (e) => e, tt = de.trustedTypes, nt = tt ? tt.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, rt = "$lit$", p = `lit$${Math.random().toFixed(9).slice(2)}$`, it = "?" + p, at = `<${it}>`, m = document, h = () => m.createComment(""), g = (e) => e === null || typeof e != "object" && typeof e != "function", ot = Array.isArray, st = (e) => ot(e) || typeof e?.[Symbol.iterator] == "function", ct = "[ 	\n\f\r]", _ = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, lt = /-->/g, ut = />/g, v = RegExp(`>|${ct}(?:([^\\s"'>=/]+)(${ct}*=${ct}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`, "g"), dt = /'/g, en = /"/g, tn = /^(?:script|style|textarea|title)$/i, y = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), b = Symbol.for("lit-noChange"), x = Symbol.for("lit-nothing"), nn = /* @__PURE__ */ new WeakMap(), S = m.createTreeWalker(m, 129);
function rn(e, t) {
	if (!ot(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return nt === void 0 ? t : nt.createHTML(t);
}
var an = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = _;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === _ ? c[1] === "!--" ? o = lt : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = v) : (tn.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = v) : o = ut : o === v ? c[0] === ">" ? (o = i ?? _, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? v : c[3] === "\"" ? en : dt) : o === en || o === dt ? o = v : o === lt || o === ut ? o = _ : (o = v, i = void 0);
		let ee = o === v && e[t + 1].startsWith("/>") ? " " : "";
		a += o === _ ? n + at : l >= 0 ? (r.push(s), n.slice(0, l) + rt + n.slice(l) + p + ee) : n + p + (l === -2 ? t : ee);
	}
	return [rn(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, on = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = an(t, n);
		if (this.el = e.createElement(l, r), S.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = S.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(rt)) {
					let t = u[o++], n = i.getAttribute(e).split(p), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? un : r[1] === "?" ? dn : r[1] === "@" ? er : ln
					}), i.removeAttribute(e);
				} else e.startsWith(p) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (tn.test(i.tagName)) {
					let e = i.textContent.split(p), t = e.length - 1;
					if (t > 0) {
						i.textContent = tt ? tt.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], h()), S.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], h());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === it) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(p, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += p.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = m.createElement("template");
		return n.innerHTML = e, n;
	}
};
function C(e, t, n = e, r) {
	if (t === b) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = g(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = C(e, i._$AS(e, t.values), i, r)), t;
}
var sn = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? m).importNode(t, !0);
		S.currentNode = r;
		let i = S.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new cn(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new tr(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = S.nextNode(), a++);
		}
		return S.currentNode = m, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, cn = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = x, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = C(this, e, t), g(e) ? e === x || e == null || e === "" ? (this._$AH !== x && this._$AR(), this._$AH = x) : e !== this._$AH && e !== b && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? st(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== x && g(this._$AH) ? this._$AA.nextSibling.data = e : this.T(m.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = on.createElement(rn(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new sn(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = nn.get(e.strings);
		return t === void 0 && nn.set(e.strings, t = new on(e)), t;
	}
	k(t) {
		ot(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(h()), this.O(h()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = et(e).nextSibling;
			et(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, ln = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = x, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = x;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = C(this, e, t, 0), (a = !g(e) || e !== this._$AH && e !== b) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = C(this, r[n + o], t, o)) === b && (s = this._$AH[o]), a ||= !g(s) || s !== this._$AH[o], s === x ? e = x : e !== x && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === x ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, un = class extends ln {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === x ? void 0 : e;
	}
}, dn = class extends ln {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== x);
	}
}, er = class extends ln {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = C(this, e, t, 0) ?? x) === b) return;
		let n = this._$AH, r = e === x && n !== x || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== x && (n === x || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, tr = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		C(this, e);
	}
};
(0, de.litHtmlPolyfillSupport)?.(on, cn), (de.litHtmlVersions ??= []).push("3.3.3");
var nr = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new cn(t.insertBefore(h(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, rr = globalThis, w = class extends f {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = nr(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return b;
	}
};
w._$litElement$ = !0, w.finalized = !0, rr.litElementHydrateSupport?.({ LitElement: w }), (0, rr.litElementPolyfillSupport)?.({ LitElement: w }), (rr.litElementVersions ??= []).push("4.2.2");
// ../../../node_modules/@lit/reactive-element/decorators/custom-element.js
var ir = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, ar = {
	attribute: !0,
	type: String,
	converter: ce,
	reflect: !1,
	hasChanged: le
}, or = (e = ar, t, n) => {
	let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
	if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
		let { name: r } = n;
		return {
			set(n) {
				let i = t.get.call(this);
				t.set.call(this, n), this.requestUpdate(r, i, e, !0, n);
			},
			init(t) {
				return t !== void 0 && this.C(r, void 0, e, t), t;
			}
		};
	}
	if (r === "setter") {
		let { name: r } = n;
		return function(n) {
			let i = this[r];
			t.call(this, n), this.requestUpdate(r, i, e, !0, n);
		};
	}
	throw Error("Unsupported decorator location: " + r);
};
function sr(e) {
	return (t, n) => typeof n == "object" ? or(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// ../../../node_modules/@lit/reactive-element/decorators/state.js
function cr(e) {
	return sr({
		...e,
		state: !0,
		attribute: !1
	});
}
// src/cards.ts
var lr = /* @__PURE__ */ new Set(["select-options", "toggle"]), T = (e, t, n) => {
	let r = {
		type: "tile",
		entity: e,
		name: n ?? [{ type: "entity" }]
	};
	return t && (r.features = t), t?.some(({ type: e }) => lr.has(e)) && (r.state_content = "last_updated"), r;
}, ur = (e) => {
	switch (e) {
		case "bar": return [{ type: "bar-gauge" }];
		case "trend": return [{ type: "trend-graph" }];
	}
}, E = (e, t, n) => {
	let r = {
		type: "heading",
		heading: e
	};
	return t && (r.icon = t), n && (r.tap_action = {
		action: "navigate",
		navigation_path: n
	}), r;
}, dr = (e, t, n) => {
	let r = {
		type: "history-graph",
		hours_to_show: t,
		entities: e
	};
	return n && (r.title = n), r;
}, ei = (e, t, n) => {
	let r = e.single.get("version");
	return !e.webClientUrl || !r ? [] : [{
		type: "entity",
		entity: r,
		name: `${n} | System Bridge`,
		icon: "mdi:open-in-new",
		show_name: !0,
		show_state: !1,
		tap_action: {
			action: "url",
			url_path: `${e.webClientUrl}/${t === "overview" ? "" : t}`
		}
	}];
}, ti = [
	["update", "Update"],
	["version", "Version"],
	["os", "OS"],
	["kernel", "Kernel"],
	["boot_time", "Booted"],
	["pending_reboot", "Pending reboot"],
	["displays_connected", "Displays"]
], ni = (e) => ti.flatMap(([t, n]) => {
	let r = e.single.get(t);
	return r ? [{
		type: "entity",
		entity: r,
		name: n,
		show_name: !0,
		show_state: !0
	}] : [];
}), ri = "command_", ii = /* @__PURE__ */ new Map([
	["disk_device_read_rate", "2026.11"],
	["disk_device_write_rate", "2026.11"],
	["disk_read_rate", "2026.11"],
	["disk_write_rate", "2026.11"],
	["load_average", "2026.11"],
	["load_average_5", "2026.11"],
	["load_average_15", "2026.11"],
	["network_download_rate", "2026.11"],
	["network_upload_rate", "2026.11"],
	["network_interface_download_rate", "2026.11"],
	["network_interface_upload_rate", "2026.11"],
	["network_interface_ssid", "2026.11"],
	["network_interface_signal_strength", "2026.11"],
	["network_interface_link_rate", "2026.11"],
	["ac_connected", "2026.11"],
	["battery_info", "2026.11"],
	["battery_info_state", "2026.11"],
	["battery_power", "2026.11"],
	["battery_state", "2026.11"],
	["battery_voltage", "2026.11"],
	["display_brightness", "2026.12"],
	["display_power", "2026.12"],
	["gpu_decoder_usage_percentage", "2026.12"],
	["gpu_encoder_usage_percentage", "2026.12"],
	["gpu_fan_speed_percentage", "2026.12"],
	["gpu_memory_total", "2026.12"],
	["gpu_performance_state", "2026.12"],
	["gpu_power_limit", "2026.12"],
	["swap_used", "2026.12"],
	["swap_used_percentage", "2026.12"],
	["idle_time", "2026.12"],
	["locked", "2026.12"],
	["power_hibernate", "2026.12"],
	["power_lock", "2026.12"],
	["power_logout", "2026.12"],
	["power_restart", "2026.12"],
	["power_shutdown", "2026.12"],
	["power_sleep", "2026.12"],
	["audio", "2026.12"],
	["audio_input", "2026.12"],
	["audio_input_mute", "2026.12"],
	["audio_input_volume", "2026.12"],
	["audio_output", "2026.12"],
	["keep_awake", "2026.12"],
	["power_profile", "2026.12"],
	["notification", "2026.12"],
	[ri, "2026.12"]
]), ai = (e, t) => ii.get(e ?? (t.startsWith("command_") ? "command_" : t)), oi = (e) => {
	let [t = 0, n = 0] = e.split(".").map((e) => Number.parseInt(e, 10));
	return t * 100 + n;
}, si = (e, t) => oi(e) >= oi(t), ci = (e) => e.reduce((e, t) => e === void 0 || t === void 0 ? void 0 : oi(t) < oi(e) ? t : e, e[0]), D = (e, ...t) => [e, ci(t.map((e) => ii.get(e)))], li = new Map([
	D("audio", "audio"),
	D("audio-outputs", "audio", "audio_output"),
	D("audio-inputs", "audio_input", "audio_input_mute", "audio_input_volume"),
	D("device-batteries", "battery_info", "battery_info_state"),
	D("disk-activity", "disk_read_rate", "disk_write_rate", "disk_device_read_rate", "disk_device_write_rate"),
	D("network", "network_download_rate", "network_upload_rate"),
	D("network-activity", "network_download_rate", "network_upload_rate"),
	D("interface", "network_interface_download_rate", "network_interface_upload_rate", "network_interface_ssid", "network_interface_signal_strength", "network_interface_link_rate"),
	D("desktop", "locked", "idle_time"),
	D("power-commands", "power_lock", "power_logout", "power_sleep", "power_hibernate", "power_restart", "power_shutdown"),
	D("saved-commands", ri),
	D("notifications", "notification"),
	D("power", "power_profile", "keep_awake")
]), ui = (e, ...t) => [e, ci(t.map((e) => li.get(e)))], di = new Map([
	ui("audio", "audio-outputs", "audio-inputs"),
	ui("desktop", "desktop"),
	ui("networks", "network-activity", "interface")
]), O = (e, t) => ({
	cards: e,
	columnSpan: t
}), ea = (e, t) => {
	let n = e.filter((e) => e !== void 0);
	if (n.every((e) => e.type === "heading")) return;
	let r = {
		type: "grid",
		cards: n
	};
	if (t && (r.column_span = t), t && t > 1) {
		let e = n.filter((e) => e.type === "history-graph"), t = n.filter((e) => e.type !== "history-graph"), i = t.every((e) => e.type === "heading"), a = Array.from({ length: Math.ceil(e.length / 2) }, (t, n) => e.slice(n * 2, n * 2 + 2));
		r.cards = [...t, ...a.flatMap((e) => {
			let [t, n] = e;
			return t ? n ? i ? e : [{
				type: "grid",
				columns: 2,
				square: !1,
				cards: e,
				grid_options: { columns: "full" }
			}] : [{
				...t,
				grid_options: { columns: "full" }
			}] : [];
		})];
	}
	return r;
}, ta = (e) => {
	let t = Math.max(0, ...e.map(({ columnSpan: e }) => e ?? 0)) || void 0, n = e.flatMap(({ cards: e }) => ea(e, t)?.cards ?? []);
	if (n.length === 0) return;
	let r = {
		type: "grid",
		cards: n
	};
	return t && (r.column_span = t), r;
}, k = ({ single: e }, ...t) => t.flatMap((t) => e.get(t) ?? []), A = (e, ...t) => t.flatMap((t) => e?.fields.get(t) ?? []), j = ({ items: e }, t, n) => [...e[t].values()].flatMap((e) => A(e, n)), M = (e, t, n) => e.length > 0 ? dr(e, t, n) : void 0, na = (e) => e ? T(e) : void 0, N = (e, t) => e ? T(e, t) : void 0, ra = {
	source: { type: "media-player-source" },
	playback: {
		type: "media-player-playback",
		controls: [
			"shuffle",
			"media_previous_track",
			"media_play_pause",
			"media_stop",
			"media_next_track",
			"repeat"
		]
	},
	volume_buttons: { type: "media-player-volume-buttons" },
	volume_slider: { type: "media-player-volume-slider" }
}, ia = (e) => e.map((e) => ra[e]), aa = (e, t) => ({
	...T(e, ia(t)),
	features_position: "inline"
}), P = (e, t, n, r) => n.flatMap((n) => {
	let i = e?.fields.get(n);
	if (!i) return [];
	let a = e?.labels.get(n), o = a?.startsWith(t) ? a.slice(t.length).trim() : "";
	return [T(i, r, o ? `${o.charAt(0).toUpperCase()}${o.slice(1)}` : void 0)];
}), oa = {
	storage: ({ entities: e, link: t }) => O([E("Storage", "mdi:harddisk", t), ...j(e, "mount", "space_used").map((e) => T(e))]),
	audio: ({ entities: e, audioFeatures: t, link: n }) => O([E("Audio", "mdi:volume-high", n), ...k(e, "audio").map((e) => aa(e, t))]),
	"now-playing": ({ entities: e, mediaFeatures: t, link: n }) => O([E("Now playing", "mdi:play-circle-outline", n), ...k(e, "media").map((e) => aa(e, t))]),
	"audio-outputs": ({ entities: e, audioFeatures: t }) => O([
		E("Outputs", "mdi:speaker"),
		...k(e, "audio").map((e) => aa(e, t)),
		...j(e, "audio_output", "audio_output").map((e) => T(e, ia(t.filter((e) => e !== "source"))))
	]),
	"audio-inputs": ({ entities: e, inputSource: t }) => O([
		E("Inputs", "mdi:microphone"),
		...k(e, "audio_input").map((e) => T(e, t ? [{ type: "select-options" }] : [])),
		...[...e.items.audio_input.values()].flatMap((e) => [...A(e, "volume").map((e) => T(e, [{
			type: "numeric-input",
			style: "slider"
		}])), ...A(e, "mute").map((e) => T(e))])
	]),
	"overview-load": ({ entities: e, hours: t, link: n }) => O([E("CPU and memory", "mdi:cpu-64-bit", n), M(k(e, "processes_load", "memory_used_percentage"), t)]),
	"overview-power": ({ entities: e, hours: t, link: n }) => {
		let r = k(e, "power_usage", "cpu_power_package");
		return O([
			E("Power", "mdi:flash", n),
			...r.map((e) => T(e)),
			M(r, t)
		]);
	},
	"overview-temperatures": ({ entities: e, hours: t, link: n }) => {
		let r = [...k(e, "cpu_temperature"), ...j(e, "gpu", "temperature")];
		return O([
			E("Temperatures", "mdi:thermometer", n),
			...r.map((e) => T(e)),
			M(r, t)
		]);
	},
	battery: ({ entities: e, percentage: t }) => O([
		E("Battery", "mdi:battery"),
		N(e.single.get("battery"), t),
		...k(e, "battery_state", "battery_time_remaining", "battery_is_charging", "ac_connected", "battery_power", "battery_voltage").map((e) => T(e))
	]),
	"device-batteries": ({ entities: e, percentage: t }) => O([E("Devices", "mdi:battery-bluetooth"), ...[...e.items.battery.values()].flatMap((e) => [...A(e, "battery_info").map((e) => T(e, t)), ...A(e, "state").map((e) => T(e))])]),
	cpu: ({ entities: e, percentage: t }) => O([
		E("Usage", "mdi:cpu-64-bit"),
		N(e.single.get("processes_load"), t),
		...k(e, "cpu_speed", "cpu_power_package", "load_average", "cpu_temperature", "cpu_voltage").map((e) => T(e))
	]),
	"cpu-history": ({ entities: e, hours: t }) => O([
		E("Usage over time"),
		M(k(e, "processes_load"), t, "Usage"),
		M(k(e, "cpu_speed"), t, "Frequency"),
		M(k(e, "cpu_power_package"), t, "Power"),
		M(k(e, "load_average", "load_average_5", "load_average_15"), t, "Load average"),
		M(k(e, "cpu_temperature"), t, "Temperature")
	], 2),
	"cpu-cores": ({ entities: e }) => O([
		E("Cores"),
		...j(e, "core", "processes_load_cpu").map((e) => T(e)),
		...j(e, "core", "cpu_power_core").map((e) => T(e))
	]),
	memory: ({ entities: e, percentage: t }) => O([
		E("In use", "mdi:memory"),
		N(e.single.get("memory_used_percentage"), t),
		...k(e, "memory_free", "memory_used").map((e) => T(e)),
		N(e.single.get("swap_used_percentage"), t),
		na(e.single.get("swap_used"))
	]),
	"memory-history": ({ entities: e, hours: t }) => O([E("Usage over time"), M(k(e, "memory_used_percentage", "swap_used_percentage"), t)], 2),
	mount: ({ entities: e, item: t, percentage: n }) => {
		let r = t === void 0 ? void 0 : e.items.mount.get(t), i = r?.name ?? "";
		return O([E(i, "mdi:harddisk"), ...P(r, i, ["space_used"], n)]);
	},
	"disk-activity": ({ entities: e, hours: t }) => {
		let n = k(e, "disk_read_rate", "disk_write_rate");
		return O([
			E("Activity", "mdi:swap-vertical"),
			...n.map((e) => T(e)),
			M(n, t),
			M([...e.items.disk.values()].flatMap((e) => A(e, "read_rate", "write_rate")), t, "Per disk")
		], 2);
	},
	display: ({ entities: e, item: t }) => {
		let n = t === void 0 ? void 0 : e.items.display.get(t), r = `Display ${n?.name ?? ""}`;
		return O([
			E(r, "mdi:monitor"),
			...P(n, r, ["power"], [{ type: "toggle" }]),
			...P(n, r, ["brightness"], [{
				type: "numeric-input",
				style: "slider"
			}]),
			...P(n, r, [
				"resolution_x",
				"resolution_y",
				"refresh_rate"
			])
		]);
	},
	gpu: ({ entities: e, item: t, hours: n, percentage: r }) => {
		let i = t === void 0 ? void 0 : e.items.gpu.get(t), a = i?.name ?? "";
		return O([
			E(a, "mdi:expansion-card-variant"),
			...P(i, a, [
				"usage_percentage",
				"memory_used_percentage",
				"encoder_usage_percentage",
				"decoder_usage_percentage"
			], r),
			...P(i, a, [
				"memory_used",
				"memory_free",
				"memory_total",
				"power_usage",
				"power_limit",
				"temperature",
				"core_clock_speed",
				"memory_clock_speed",
				"fan_speed",
				"fan_speed_percentage",
				"performance_state"
			]),
			M(A(i, "usage_percentage", "encoder_usage_percentage", "decoder_usage_percentage"), n, "Load"),
			M(A(i, "memory_used_percentage"), n, "Memory"),
			M(A(i, "power_usage"), n, "Power"),
			M(A(i, "temperature"), n, "Temperature")
		], 2);
	},
	network: ({ entities: e, hours: t, link: n }) => {
		let r = k(e, "network_download_rate", "network_upload_rate");
		return O([
			E("Network", "mdi:lan", n),
			...r.map((e) => T(e)),
			M(r, t)
		]);
	},
	"network-activity": ({ entities: e, hours: t }) => {
		let n = k(e, "network_download_rate"), r = k(e, "network_upload_rate");
		return O([
			E("Network", "mdi:lan"),
			...[...n, ...r].map((e) => T(e)),
			M(n, t, "Download"),
			M(r, t, "Upload")
		], 2);
	},
	interface: ({ entities: e, item: t, hours: n }) => {
		let r = t === void 0 ? void 0 : e.items.interface.get(t), i = r?.name ?? "";
		return O([
			E(i, "mdi:ethernet"),
			...P(r, i, [
				"download_rate",
				"upload_rate",
				"ssid",
				"signal_strength",
				"link_rate"
			]),
			M(A(r, "download_rate"), n, "Download"),
			M(A(r, "upload_rate"), n, "Upload")
		], 2);
	},
	desktop: ({ entities: e, hours: t }) => O([
		E("Session", "mdi:account-clock-outline"),
		...k(e, "locked", "idle_time").map((e) => T(e)),
		M(k(e, "idle_time"), t)
	], 2),
	processes: ({ entities: e, hours: t }) => O([
		E("Processes", "mdi:application-cog-outline"),
		na(e.single.get("processes_count")),
		M(k(e, "processes_count"), t)
	], 2),
	"power-commands": ({ entities: e }) => O([E("Commands", "mdi:power"), ...k(e, "power_lock", "power_logout", "power_sleep", "power_hibernate", "power_restart", "power_shutdown").map((e) => T(e))]),
	"saved-commands": ({ entities: e }) => O([E("Saved commands", "mdi:console"), ...[...e.single].flatMap(([e, t]) => e.startsWith("command_") ? [T(t)] : [])]),
	notifications: ({ entities: e }) => O([
		E("Notifications", "mdi:bell-outline"),
		na(e.single.get("notify")),
		...k(e, "notification").map((e) => ({
			...T(e),
			state_content: ["event_type", "last_changed"]
		}))
	]),
	power: ({ entities: e }) => O([
		E("Power", "mdi:lightning-bolt"),
		...k(e, "power_profile").map((e) => T(e, [{ type: "select-options" }])),
		...k(e, "keep_awake").map((e) => T(e, [{ type: "toggle" }]))
	]),
	system: ({ entities: e }) => O([E("Device", "mdi:information-outline"), ...k(e, "power_usage", "camera_in_use").map((e) => T(e))])
}, F = (e) => Object.hasOwn(oa, e), I = (e, t, n) => [...e.items[t].keys()].map((e) => ({
	sections: [n],
	item: e
})), L = (e) => () => e.map((e) => ({ sections: [e] })), R = [
	{
		page: "overview",
		title: "Overview",
		description: "A summary of storage, audio, media, load, network and power",
		icon: "mdi:view-dashboard-outline",
		diagnostics: !0,
		sections: [
			"storage",
			"audio",
			"now-playing",
			"overview-load",
			"network",
			"overview-power",
			"overview-temperatures"
		],
		layout: () => [
			{
				sections: ["storage"],
				link: "disks"
			},
			{
				sections: ["audio"],
				link: "audio"
			},
			{
				sections: ["now-playing"],
				link: "media"
			},
			{
				sections: ["overview-load"],
				link: "cpu"
			},
			{
				sections: ["network"],
				link: "networks"
			},
			{
				sections: ["overview-power"],
				link: "system"
			},
			{
				sections: ["overview-temperatures"],
				link: "cpu"
			}
		]
	},
	{
		page: "audio",
		title: "Audio",
		description: "Output and input devices and their volume",
		icon: "mdi:volume-high",
		sections: ["audio-outputs", "audio-inputs"],
		layout: L(["audio-outputs", "audio-inputs"])
	},
	{
		page: "battery",
		title: "Battery",
		description: "Charge and time remaining, and connected devices' batteries",
		icon: "mdi:battery",
		sections: ["battery", "device-batteries"],
		layout: L(["battery", "device-batteries"])
	},
	{
		page: "cpu",
		title: "CPU",
		description: "Usage, frequency and each core",
		icon: "mdi:cpu-64-bit",
		sections: [
			"cpu",
			"cpu-history",
			"cpu-cores"
		],
		layout: L([
			"cpu",
			"cpu-history",
			"cpu-cores"
		])
	},
	{
		page: "desktop",
		title: "Desktop",
		description: "Whether the session is locked, and how long it's been idle",
		icon: "mdi:application-outline",
		sections: ["desktop"],
		layout: L(["desktop"])
	},
	{
		page: "disks",
		title: "Disks",
		description: "Space on each mount, and disk activity",
		icon: "mdi:harddisk",
		sections: ["mount", "disk-activity"],
		layout: (e) => [...I(e, "mount", "mount"), { sections: ["disk-activity"] }]
	},
	{
		page: "displays",
		title: "Displays",
		description: "Power, brightness, resolution and refresh rate",
		icon: "mdi:monitor",
		sections: ["display"],
		layout: (e) => I(e, "display", "display")
	},
	{
		page: "gpus",
		title: "GPUs",
		description: "Load, memory, clocks and power",
		icon: "mdi:expansion-card-variant",
		sections: ["gpu"],
		layout: (e) => I(e, "gpu", "gpu")
	},
	{
		page: "media",
		title: "Media",
		description: "What's playing and its controls",
		icon: "mdi:play-circle-outline",
		sections: ["now-playing"],
		layout: L(["now-playing"])
	},
	{
		page: "memory",
		title: "Memory",
		description: "Physical memory and swap",
		icon: "mdi:memory",
		sections: ["memory", "memory-history"],
		layout: L(["memory", "memory-history"])
	},
	{
		page: "networks",
		title: "Networks",
		description: "Interfaces and traffic",
		icon: "mdi:lan",
		sections: ["network-activity", "interface"],
		layout: (e) => [{ sections: ["network-activity"] }, ...I(e, "interface", "interface")]
	},
	{
		page: "processes",
		title: "Processes",
		description: "How many processes are running",
		icon: "mdi:application-cog-outline",
		sections: ["processes"],
		layout: L(["processes"])
	},
	{
		page: "system",
		title: "System",
		description: "The device, power, commands and notifications",
		icon: "mdi:information-outline",
		diagnostics: !0,
		sections: [
			"system",
			"power",
			"power-commands",
			"saved-commands",
			"notifications"
		],
		layout: () => [
			{ sections: ["system"] },
			{ sections: ["power"] },
			{ sections: ["power-commands", "saved-commands"] },
			{ sections: ["notifications"] }
		]
	}
], z = {
	module: "system",
	sections: ["system"]
}, sa = ({ type: e, device_id: t, ...n }) => Object.keys(n).length === 2 && n.module === z.module && n.sections?.length === 1 && n.sections[0] === z.sections[0], ca = (e) => R.find((t) => t.page === e), la = (e) => R.find(({ sections: t }) => t.some((t) => t === e)), ua = (e, t) => {
	let n = ca(e)?.sections;
	return n ? [...t].sort((e, t) => n.indexOf(e) - n.indexOf(t)) : [...t];
}, da = /* @__PURE__ */ new Map([["commands", ["power-commands", "saved-commands"]]]), eo = (e) => {
	let t = e.sections ?? (e.section === void 0 ? [] : da.get(e.section) ?? [e.section]);
	return {
		sections: ua(e.module, t.filter(F)),
		unknown: t.filter((e) => !F(e))
	};
}, B = (e) => ca(e.module) ?? la(eo(e).sections[0] ?? ""), to = "system_bridge", no = [
	{
		kind: "mount",
		translationPrefix: "space_used",
		keyPrefix: "filesystem_"
	},
	{
		kind: "disk",
		translationPrefix: "disk_device_",
		keyPrefix: "disk_"
	},
	{
		kind: "interface",
		translationPrefix: "network_interface_",
		keyPrefix: "network_"
	},
	{
		kind: "gpu",
		translationPrefix: "gpu_",
		keyPrefix: "gpu_"
	},
	{
		kind: "display",
		translationPrefix: "display_",
		keyPrefix: "display_"
	},
	{
		kind: "battery",
		translationPrefix: "battery_info_",
		keyPrefix: "battery_"
	},
	{
		kind: "battery",
		translationPrefix: "battery_info",
		keyPrefix: "battery_"
	},
	{
		kind: "core",
		translationPrefix: "processes_load_cpu",
		keyPrefix: "processes_load_cpu_"
	},
	{
		kind: "core",
		translationPrefix: "cpu_power_core",
		keyPrefix: "cpu_power_core_"
	},
	{
		kind: "audio_output",
		translationPrefix: "audio_output",
		keyPrefix: "audio_output_"
	},
	{
		kind: "audio_input",
		translationPrefix: "audio_input_",
		keyPrefix: "audio_input_"
	}
], ro = (e) => e.identifiers.find(([e]) => e === to)?.[1], io = (e) => Object.values(e.devices).filter((e) => e !== void 0 && ro(e) !== void 0), V = (e, t) => {
	if (!si(e.config.version, "2026.10")) return { error: "release" };
	let n = io(e);
	if (t) {
		let e = n.find(({ id: e }) => e === t);
		return e ? { device: e } : { error: "not_found" };
	}
	let [r, ...i] = n;
	return r ? i.length > 0 ? { error: "several" } : { device: r } : { error: "none" };
}, ao = (e, t) => {
	if (t) for (let n of no) {
		if (!t.startsWith(n.translationPrefix) || !e.startsWith(n.keyPrefix)) continue;
		let r = t.slice(n.translationPrefix.length), i = e.slice(n.keyPrefix.length, r ? -(r.length + 1) : void 0);
		return {
			kind: n.kind,
			id: i,
			field: r || t
		};
	}
}, oo = (e) => {
	let [t, ...n] = e.map((e) => e.split(" "));
	if (!t || n.length === 0) return;
	let r = t.findIndex((e, t) => n.some((n) => n[t] !== e));
	return (r === -1 ? t : t.slice(0, r)).join(" ") || void 0;
}, so = (e, t, n) => {
	let r = ro(t) ?? "", i = /* @__PURE__ */ new Map(), a = {
		audio_input: /* @__PURE__ */ new Map(),
		audio_output: /* @__PURE__ */ new Map(),
		battery: /* @__PURE__ */ new Map(),
		core: /* @__PURE__ */ new Map(),
		disk: /* @__PURE__ */ new Map(),
		display: /* @__PURE__ */ new Map(),
		gpu: /* @__PURE__ */ new Map(),
		interface: /* @__PURE__ */ new Map(),
		mount: /* @__PURE__ */ new Map()
	};
	for (let o of n) {
		if (o.platform !== to || o.device_id !== t.id || o.hidden_by !== null || e.states[o.entity_id] === void 0) continue;
		let n = String(o.unique_id), s = n.slice(r.length + 1), c = ai(o.translation_key, s);
		if (!n.startsWith(r) || c !== void 0 && !si(e.config.version, c)) continue;
		let l = ao(s, o.translation_key);
		if (!l) {
			i.set(s || o.entity_id.slice(0, o.entity_id.indexOf(".")), o.entity_id);
			continue;
		}
		let u = a[l.kind].get(l.id) ?? {
			name: l.id,
			fields: /* @__PURE__ */ new Map(),
			labels: /* @__PURE__ */ new Map()
		};
		u.fields.set(l.field, o.entity_id), o.original_name && u.labels.set(l.field, o.original_name), a[l.kind].set(l.id, u);
	}
	for (let [e, t] of a.gpu) t.name = oo([...t.labels.values()]) ?? `GPU ${e}`;
	return {
		device: t,
		webClientUrl: t.configuration_url ? URL.parse(t.configuration_url)?.origin : void 0,
		single: i,
		items: a
	};
}, co, lo = (e) => (co?.entities !== e.entities && (co = {
	entities: e.entities,
	entries: e.connection.sendMessagePromise({ type: "config/entity_registry/list" })
}), co.entries), uo = async (e, t) => so(e, t, await lo(e)), H = (e, t, n, r, i, a = 2) => `<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="${a}" fill="currentColor" fill-opacity="${i}"/>`, U = (e, t, n, r, i = 3) => `<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="${i}" stroke="currentColor" stroke-opacity="0.48" stroke-width="2"/>`, W = (e, t, n, r) => `<circle cx="${e}" cy="${t}" r="${n}" fill="currentColor" fill-opacity="${r}"/>`, G = (e, t) => `<path d="${e}" stroke="currentColor" stroke-opacity="${t}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`, K = (e, t) => `<path d="${e}" fill="currentColor" fill-opacity="${t}"/>`, q = (e, t) => Array.from({ length: e }, (e, n) => t(n)).join(""), es = "M8 28 L22 24 L36 30 L50 14 L64 20 L78 10 L86 12", ts = {
	storage: H(8, 10, 78, 6, .12, 3) + H(8, 10, 52, 6, .4, 3) + H(8, 19, 78, 6, .12, 3) + H(8, 19, 30, 6, .4, 3) + H(8, 28, 78, 6, .12, 3) + H(8, 28, 64, 6, .4, 3),
	audio: K("M14 17 L20 17 L28 10 L28 34 L20 27 L14 27 Z", .48) + H(36, 17, 50, 4, .12, 2) + H(36, 17, 34, 4, .4, 2) + H(36, 25, 30, 3, .24, 1.5),
	"now-playing": K("M12 12 L12 32 L28 22 Z", .48) + H(36, 17, 50, 3, .12, 1.5) + H(36, 17, 28, 3, .4, 1.5) + H(36, 25, 30, 3, .24, 1.5),
	"audio-outputs": K("M14 17 L20 17 L28 10 L28 34 L20 27 L14 27 Z", .48) + H(36, 15, 50, 4, .12, 2) + H(36, 15, 34, 4, .4, 2) + H(36, 25, 50, 4, .12, 2) + H(36, 25, 20, 4, .4, 2),
	"audio-inputs": H(17, 9, 10, 17, .48, 5) + G("M13 22 Q22 34 31 22 M22 30 L22 35", .48) + H(36, 15, 50, 4, .12, 2) + H(36, 15, 26, 4, .4, 2) + H(36, 25, 50, 4, .12, 2) + H(36, 25, 40, 4, .4, 2),
	"overview-load": G("M8 30 L22 24 L36 28 L50 16 L64 22 L78 12 L86 14", .72) + G("M8 34 L22 32 L36 33 L50 28 L64 30 L78 26 L86 27", .32),
	"overview-power": K("M46 6 L34 24 L43 24 L40 38 L56 18 L46 18 Z", .48),
	"overview-temperatures": H(24, 8, 8, 22, .24, 4) + W(28, 32, 6, .48) + H(26, 14, 4, 18, .48, 2) + G("M46 32 L56 24 L66 28 L78 12", .72),
	battery: U(24, 11, 44, 22, 4) + H(70, 18, 4, 8, .48, 1) + H(28, 15, 26, 14, .48),
	"device-batteries": q(3, (e) => U(10 + e * 26, 14, 18, 12, 3) + H(29 + e * 26, 18, 2, 4, .48, 1) + H(13 + e * 26, 17, [
		12,
		6,
		9
	][e] ?? 8, 6, .48, 1)),
	cpu: U(34, 10, 26, 24, 4) + H(41, 17, 12, 10, .48) + q(3, (e) => H(39 + e * 8, 5, 2, 5, .32, 1)) + q(3, (e) => H(39 + e * 8, 34, 2, 5, .32, 1)),
	"cpu-history": K(`${es} L86 34 L8 34 Z`, .12) + G(es, .72),
	"cpu-cores": q(8, (e) => H(8 + e % 4 * 20, 10 + Math.floor(e / 4) * 14, 18, 10, [
		.48,
		.24,
		.4,
		.12,
		.32,
		.48,
		.12,
		.24
	][e] ?? .24)),
	memory: U(8, 12, 78, 20, 3) + q(6, (e) => H(14 + e * 12, 18, 8, 8, e < 4 ? .48 : .12, 1)),
	"memory-history": G("M8 32 L24 32 L24 24 L40 24 L40 28 L58 28 L58 14 L72 14 L72 18 L86 18", .72),
	mount: H(8, 12, 78, 20, .12, 4) + H(14, 20, 40, 4, .32, 2) + W(76, 22, 3, .48),
	"disk-activity": q(11, (e) => {
		let t = [
			8,
			16,
			12,
			22,
			10,
			18,
			26,
			14,
			20,
			9,
			15
		][e] ?? 10;
		return H(10 + e * 7, 36 - t, 5, t, e % 2 == 0 ? .48 : .24, 1);
	}),
	display: U(24, 8, 46, 24, 3) + H(42, 32, 10, 3, .4) + H(36, 35, 22, 2, .4),
	gpu: U(12, 10, 70, 22, 3) + W(34, 21, 7, .32) + W(34, 21, 2.5, .48) + H(50, 16, 24, 3, .24, 1.5) + H(50, 23, 14, 3, .24, 1.5) + H(18, 32, 14, 3, .32),
	network: K("M30 8 L40 20 L34 20 L34 34 L26 34 L26 20 L20 20 Z", .48) + K("M64 36 L74 24 L68 24 L68 10 L60 10 L60 24 L54 24 Z", .32),
	"network-activity": G("M8 30 L18 24 L28 28 L38 14 L44 18", .72) + G("M50 34 L60 30 L70 32 L80 26 L86 28", .32),
	interface: W(20, 22, 6, .48) + W(74, 22, 6, .48) + H(26, 21, 42, 2, .32, 1) + H(43, 14, 8, 16, .24, 2),
	desktop: H(36, 20, 22, 16, .48, 3) + "<path d=\"M41 20 V15 A6 6 0 0 1 53 15 V20\" stroke=\"currentColor\" stroke-opacity=\"0.48\" stroke-width=\"2\"/>",
	processes: q(4, (e) => H(8, 9 + e * 8, 6, 5, .4, 1) + H(18, 9 + e * 8, [
		60,
		44,
		52,
		30
	][e] ?? 40, 5, .24)),
	"power-commands": q(3, (e) => H(10 + e * 26, 12, 22, 20, e === 0 ? .48 : .24, 4)),
	"saved-commands": H(10, 8, 30, 4, .48, 2) + q(3, (e) => H(10 + e * 26, 18, 22, 18, .24, 4)),
	notifications: K("M30 10 H60 A4 4 0 0 1 64 14 V28 A4 4 0 0 1 60 32 H40 L33 37 V32 H30 A4 4 0 0 1 26 28 V14 A4 4 0 0 1 30 10 Z", .24) + H(32, 16, 22, 3, .48, 1.5) + H(32, 23, 14, 3, .32, 1.5) + W(64, 11, 5, .48),
	power: U(8, 10, 36, 24) + H(13, 26, 26, 4, .48, 2) + U(50, 10, 36, 24) + H(56, 18, 24, 8, .24, 4) + W(76, 22, 3, .48),
	system: "<circle cx=\"47\" cy=\"22\" r=\"13\" stroke=\"currentColor\" stroke-opacity=\"0.48\" stroke-width=\"2\"/>" + W(47, 15.5, 2, .48) + H(45, 20, 4, 11, .48, 1)
}, ns = (e, t) => {
	let n = t ? "white" : "black", r = `<svg width="94" height="44" viewBox="0 0 94 44" fill="none" color="${n}" xmlns="http://www.w3.org/2000/svg"><rect width="94" height="44" rx="8" fill="${t ? "#1C1C1C" : "white"}"/><rect x="0.5" y="0.5" width="93" height="43" rx="7.5" stroke="${n}" stroke-opacity="${t ? .24 : .12}"/>${ts[e]}</svg>`;
	return `data:image/svg+xml,${encodeURIComponent(r)}`;
}, rs = "custom:system-bridge", is = [
	"none",
	"bar",
	"trend"
], as = [
	"source",
	"playback",
	"volume_buttons",
	"volume_slider"
], os = [
	"source",
	"volume_buttons",
	"volume_slider"
], ss = ["source", "playback"], cs = ["source", "volume_buttons"];
// \0@oxc-project+runtime@0.163.0/helpers/esm/decorate.js
function J(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// src/editor.ts
var ls = /* @__PURE__ */ new Map([
	["device_id", "Device"],
	["hours_to_show", "History"],
	["tile_feature", "Percentage tiles"],
	["page", "Page"],
	["item", "Item"],
	["show_icon_and_title", "Icon and title"],
	["show_top_links", "Web client link"],
	["max_columns", "Maximum columns"],
	["pages_options", "Page options"],
	["pages", "Pages"],
	["icon_and_title_pages", "Icon and title"],
	["top_links_pages", "Web client link"],
	["media_options", "Media"],
	["media_features", "Media tile"],
	["audio_options", "Audio"],
	["audio_features", "Audio tiles"],
	["show_input_source", "Audio input picker"]
]), us = /* @__PURE__ */ new Map([
	["source", "Source"],
	["playback", "Playback"],
	["volume_buttons", "Volume buttons"],
	["volume_slider", "Volume slider"]
]), ds = (e) => ({ select: {
	multiple: !0,
	reorder: !0,
	mode: "dropdown",
	options: e.map((e) => ({
		value: e,
		label: us.get(e) ?? e
	}))
} }), ec = /* @__PURE__ */ new Map([
	["none", "None"],
	["bar", "Bar"],
	["trend", "Trend"]
]), tc = /* @__PURE__ */ new Map([
	["none", "Only the value"],
	["bar", "The percentage as a bar"],
	["trend", "Recent values as a graph"]
]), nc = /* @__PURE__ */ new Map([
	["none", () => ""],
	["bar", (e) => `<rect x="8" y="32" width="78" height="6" rx="3" fill="${e}" fill-opacity="0.24"/><rect x="8" y="32" width="46" height="6" rx="3" fill="${e}" fill-opacity="0.48"/>`],
	["trend", (e) => `<path d="M8 37 L20 33 L32 36 L46 30 L60 34 L72 29 L86 32" stroke="${e}" stroke-opacity="0.72" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`]
]), rc = (e, t) => {
	let n = t ? "#1C1C1C" : "white", r = t ? "white" : "black", i = nc.get(e)?.(r) ?? "", a = `<svg width="94" height="44" viewBox="0 0 94 44" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="94" height="44" rx="8" fill="${n}"/><rect x="0.5" y="0.5" width="93" height="43" rx="7.5" stroke="${r}" stroke-opacity="${t ? .24 : .12}"/><circle cx="17" cy="15" r="7" fill="${r}" fill-opacity="${t ? .24 : .12}"/><rect x="30" y="9" width="30" height="3" rx="1.5" fill="${r}" fill-opacity="${t ? .72 : .48}"/><rect x="30" y="16" width="20" height="3" rx="1.5" fill="${r}" fill-opacity="${t ? .48 : .32}"/>${i}</svg>`;
	return `data:image/svg+xml,${encodeURIComponent(a)}`;
}, ic = {
	hours_to_show: 1,
	tile_feature: "bar",
	show_icon_and_title: !0,
	show_top_links: !0,
	show_input_source: !0,
	max_columns: 4,
	media_features: ss,
	audio_features: cs
}, Y = R.map(({ page: e }) => e), X = (e, t) => t === void 0 || e !== void 0 && si(e, t), ac = (e) => new Set(Y.filter((t) => !X(e, di.get(t)))), oc = (e, t, n) => {
	let r = e.filter((e) => !n.has(e)), i;
	for (let e of t) n.has(e) && r.splice(i === void 0 ? 0 : r.indexOf(i) + 1, 0, e), r.includes(e) && (i = e);
	return r;
}, sc = (e, t) => ({ select: {
	multiple: !0,
	reorder: e,
	mode: "dropdown",
	options: R.filter(({ page: e }) => t.includes(e)).map(({ page: e, title: t }) => ({
		value: e,
		label: t
	}))
} }), cc = (e) => [{
	name: "pages_options",
	type: "expandable",
	flatten: !0,
	expanded: !0,
	schema: [
		{
			name: "pages",
			selector: sc(!0, e)
		},
		{
			name: "icon_and_title_pages",
			selector: sc(!1, e)
		},
		{
			name: "top_links_pages",
			selector: sc(!1, e)
		}
	]
}], lc = /* @__PURE__ */ new Map([["cpu", "CPU"], ["gpu", "GPU"]]), uc = (e) => {
	let [t = "", ...n] = e.split("-").map((e) => lc.get(e) ?? e);
	return [t.charAt(0).toUpperCase() + t.slice(1), ...n].join(" ");
}, dc = {
	storage: "Space used on every mount.",
	audio: "The default audio output, with its output picker and volume.",
	"now-playing": "The media playing, with source and playback controls.",
	"audio-outputs": "Volume of each audio output, such as speakers.",
	"audio-inputs": "Volume of each audio input, such as a microphone.",
	"overview-load": "CPU and memory load in one graph.",
	"overview-power": "Power draw, with a graph.",
	"overview-temperatures": "CPU and GPU temperatures, with a graph.",
	battery: "Battery level, state, time remaining, AC power, power draw and voltage.",
	"device-batteries": "Battery level and state of connected devices, such as a wireless mouse.",
	cpu: "CPU usage, speed, power, load average, temperature and voltage.",
	"cpu-history": "Graphs of CPU usage, speed, power, load average and temperature.",
	"cpu-cores": "Load and power of each CPU core.",
	memory: "Memory and swap in use, free and used.",
	"memory-history": "Graph of memory and swap usage.",
	mount: "One mount point: space used. Set the item to the mount point.",
	"disk-activity": "Disk read and write rates, in total and per disk.",
	display: "One display: power, brightness, resolution and refresh rate. Set the item to the display name.",
	gpu: "One GPU: load, encoder and decoder, memory, power, temperature, clocks, fan and performance state. Set the item to the GPU name.",
	network: "Download and upload rates, with a graph.",
	"network-activity": "Download and upload rates, with a graph of each.",
	interface: "One network interface: rates, Wi-Fi details and a graph. Set the item to the interface name.",
	desktop: "Whether the session is locked, and how long it's been idle.",
	processes: "The number of processes, with a graph.",
	"power-commands": "Buttons to lock, log out, sleep, hibernate, restart or shut down.",
	"saved-commands": "A button for each saved command.",
	notifications: "The notify entity, and the last notification event, such as clicked or closed.",
	power: "The power profile, and a switch to keep the device awake.",
	system: "Device power usage and whether the camera is in use."
}, el = (e, t) => R.filter(({ page: n }) => n === B(e)?.page || X(t, di.get(n))).flatMap(({ page: e, title: t, description: n, sections: [r] }) => r ? [{
	value: e,
	label: t,
	description: n,
	image: {
		src: ns(r, !1),
		src_dark: ns(r, !0)
	}
}] : []), tl = (e, t) => (B(e)?.sections ?? []).filter((n) => Q(e).includes(n) || X(t, li.get(n))).map((e) => ({
	value: e,
	label: uc(e),
	description: dc[e],
	image: {
		src: ns(e, !1),
		src_dark: ns(e, !0)
	}
})), nl = (e) => e.currentTarget instanceof HTMLElement ? e.currentTarget.dataset.value : void 0, rl = "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z", il = "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z", al = /* @__PURE__ */ new Map([
	["device_id", "The System Bridge device to show."],
	["page", "The web client page this view shows."],
	["item", "For sections about one thing: its mount point, GPU, display or interface name."],
	["hours_to_show", "Hours that graphs go back."],
	["max_columns", "The most columns of sections a page shows side by side on a wide screen."],
	["tile_feature", "Shown under percentages such as CPU and memory usage."],
	["show_icon_and_title", "Show the icon next to the title in the tab."],
	["show_top_links", "Show a link to the System Bridge web client at the top."],
	["pages", "In tab order. Drag to reorder, remove to hide."],
	["icon_and_title_pages", "Pages whose tab shows the icon next to the title."],
	["top_links_pages", "Pages with a link to the web client at the top."],
	["media_features", "Controls on the Media tile, in order. Drag to reorder, remove to hide."],
	["audio_features", "Controls on the Audio and output tiles, in order. Drag to reorder, remove to hide."],
	["show_input_source", "Choose the default audio input."]
]), ol = /* @__PURE__ */ new Set([
	"overview-load",
	"overview-power",
	"overview-temperatures",
	"cpu-history",
	"memory-history",
	"disk-activity",
	"gpu",
	"network",
	"network-activity",
	"interface",
	"desktop",
	"processes"
]), sl = /* @__PURE__ */ new Set([
	"battery",
	"device-batteries",
	"cpu",
	"memory",
	"mount",
	"gpu"
]), cl = /* @__PURE__ */ new Map([
	["mount", "mount"],
	["gpu", "gpu"],
	["display", "display"],
	["interface", "interface"]
]), ll = [
	"media_features",
	"audio_features",
	"show_input_source"
], ul = /* @__PURE__ */ new Map([
	["audio", ["audio_features"]],
	["now-playing", ["media_features"]],
	["audio-outputs", ["audio_features"]],
	["audio-inputs", ["show_input_source"]]
]), dl = /* @__PURE__ */ new Map([
	["overview", ["media_features", "audio_features"]],
	["media", ["media_features"]],
	["audio", ["audio_features", "show_input_source"]]
]), eu = [{
	name: "media_options",
	options: ["media_features"]
}, {
	name: "audio_options",
	options: ["audio_features", "show_input_source"]
}], Z = (e) => "module" in e || "sections" in e || "section" in e, Q = (e) => Z(e) ? eo(e).sections : [], tu = (e) => {
	if (Z(e)) {
		let t = Q(e).flatMap((e) => ul.get(e) ?? []);
		return ll.filter((e) => t.includes(e));
	}
	return "page" in e ? dl.get(e.page) ?? [] : ll;
}, nu = (e, t) => [...ul].some(([n, r]) => r.includes(e) && X(t, li.get(n))), ru = (e, t) => {
	let n = tu(e).filter((e) => nu(e, t));
	return eu.flatMap(({ name: t, options: r }) => {
		let i = r.filter((e) => n.includes(e));
		return i.length > 0 ? [{
			name: t,
			type: "expandable",
			flatten: !0,
			expanded: Z(e),
			schema: i.map((e) => ({
				name: e,
				selector: iu(e)
			}))
		}] : [];
	});
}, iu = (e) => {
	switch (e) {
		case "media_features": return ds(as);
		case "audio_features": return ds(os);
		case "show_input_source": return { boolean: {} };
	}
}, au = (e, t) => e.length === t.length && e.every((e, n) => e === t[n]), ou = {
	name: "device_id",
	selector: { device: { integration: "system_bridge" } }
}, su = (e, t, n) => [
	ou,
	..."page" in e ? [{
		name: "page",
		required: !0,
		selector: { select: {
			mode: "dropdown",
			options: R.filter(({ page: t }) => t === e.page || X(n, di.get(t))).map(({ page: e, title: t }) => ({
				value: e,
				label: t
			}))
		} }
	}] : [],
	..."page" in e ? [{
		name: "links_and_titles",
		type: "grid",
		flatten: !0,
		column_min_width: "200px",
		schema: [{
			name: "show_icon_and_title",
			selector: { boolean: {} }
		}, {
			name: "show_top_links",
			selector: { boolean: {} }
		}]
	}] : [],
	...Z(e) ? [] : [{
		name: "max_columns",
		selector: { number: {
			min: 1,
			max: 6,
			mode: "slider",
			slider_ticks: !0
		} }
	}],
	...Z(e) ? [...Q(e).some((e) => cl.has(e)) ? [{
		name: "item",
		required: !0,
		selector: { select: {
			mode: "dropdown",
			sort: !0,
			options: t
		} }
	}] : []] : [],
	...!Z(e) || Q(e).some((e) => ol.has(e)) ? [{
		name: "hours_to_show",
		selector: { number: {
			min: 1,
			max: 48,
			mode: "slider",
			slider_ticks: !0,
			unit_of_measurement: "h"
		} }
	}] : [],
	...!Z(e) || Q(e).some((e) => sl.has(e)) ? [{
		name: "tile_feature",
		selector: { select: {
			mode: "box",
			box_max_columns: 3,
			options: is.map((e) => ({
				value: e,
				label: ec.get(e) ?? e,
				description: tc.get(e),
				image: {
					src: rc(e, !1),
					src_dark: rc(e, !0)
				}
			}))
		} }
	}] : [],
	...ru(e, n)
], cu = (e) => !("page" in e) && !Z(e), $ = class extends w {
	constructor(...e) {
		super(...e), this._pickingModule = !1, this._changeModule = () => {
			this._pickingModule = !0;
		}, this._moduleClicked = (e) => {
			let t = nl(e);
			t !== void 0 && (this._pickingModule = !1, this._changeConfig({ module: t }));
		}, this._sectionClicked = (e) => {
			let t = nl(e);
			if (!this._config || !Z(this._config) || t === void 0 || !F(t)) return;
			let n = Q(this._config);
			this._changeConfig({ sections: n.includes(t) ? n.filter((e) => e !== t) : [...n, t] });
		}, this._computeLabel = (e) => ls.get(e.name) ?? e.name, this._computeHelper = (e) => al.get(e.name), this._generalChanged = (e) => {
			e.stopPropagation(), this._changeConfig(e.detail.value);
		};
	}
	setConfig(e) {
		!this._config && Z(e) && sa(e) && (this._pickingModule = !0), this._config = e;
	}
	willUpdate() {
		let e = this.hass, t = this._config;
		if (!e || !t || !Z(t)) return;
		let n = t.device_id ?? "";
		if (this._entitiesFor === n) return;
		this._entitiesFor = n;
		let r = V(e, t.device_id);
		"device" in r ? uo(e, r.device).then((e) => {
			this._entitiesFor === n && (this._entities = e);
		}) : this._entities = void 0;
	}
	_itemOptions(e) {
		if (!Z(e)) return [];
		let t = Q(e).map((e) => cl.get(e)).find((e) => e !== void 0), n = t ? [...this._entities?.items[t] ?? []].map(([e, t]) => ({
			value: e,
			label: t.name
		})) : [];
		return e.item && !n.some(({ value: t }) => t === e.item) && n.push({
			value: e.item,
			label: e.item
		}), n;
	}
	render() {
		if (!this._config) return x;
		let e = this._config, t = this.hass?.config.version;
		if (Z(e)) {
			let n = B(e);
			return this._pickingModule || !n ? y`
            <ha-form
              .hass=${this.hass}
              .data=${{ device_id: e.device_id }}
              .schema=${[ou]}
              .computeLabel=${this._computeLabel}
              .computeHelper=${this._computeHelper}
              @value-changed=${this._generalChanged}
            ></ha-form>
            ${this._renderBoxes(el(e, t), (e) => e === n?.page, this._moduleClicked)}
          ` : y`
            <div class="back-title">
              <ha-icon-button
                .label=${"Change module"}
                .path=${document.dir === "rtl" ? il : rl}
                @click=${this._changeModule}
              ></ha-icon-button>
              <span>${n.title}</span>
            </div>
            ${this._renderBoxes(tl(e, t), (t) => Q(e).some((e) => e === t), this._sectionClicked, !0)}
            <ha-form
              .hass=${this.hass}
              .data=${{
				...ic,
				...e
			}}
              .schema=${su(e, this._itemOptions(e), t)}
              .computeLabel=${this._computeLabel}
              .computeHelper=${this._computeHelper}
              @value-changed=${this._generalChanged}
            ></ha-form>
          `;
		}
		let n = ac(t), r = (e) => e.filter((e) => !n.has(e)), i = cu(e) ? y`<ha-form
          .hass=${this.hass}
          .data=${{
			pages: r(e.pages ?? Y),
			icon_and_title_pages: r(e.icon_and_title_pages ?? Y),
			top_links_pages: r(e.top_links_pages ?? Y)
		}}
          .schema=${cc(r(Y))}
          .computeLabel=${this._computeLabel}
          .computeHelper=${this._computeHelper}
          @value-changed=${this._generalChanged}
        ></ha-form>` : x;
		return y`
      <ha-form
        .hass=${this.hass}
        .data=${{
			...ic,
			...e
		}}
        .schema=${su(e, this._itemOptions(e), t)}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._generalChanged}
      ></ha-form>
      ${i}
    `;
	}
	_renderBoxes(e, t, n, r = !1) {
		let i = this.hass?.themes?.darkMode ?? !1;
		return y`<div class="boxes">${e.map((e) => {
			let a = t(e.value);
			return y`
        <button
          type="button"
          class="option ${a ? "selected" : ""}"
          aria-pressed=${a}
          data-value=${e.value}
          @click=${n}
        >
          <div class="content">
            ${r ? y`<ha-checkbox
                    .checked=${a}
                    tabindex="-1"
                  ></ha-checkbox>` : x}
            <div class="text">
              <span class="label">${e.label}</span>
              <span class="description">${e.description}</span>
            </div>
          </div>
          <img alt="" src=${i ? e.image.src_dark : e.image.src} />
        </button>
      `;
		})}</div>`;
	}
	_changeConfig(e) {
		if (!this._config) return;
		let t = {
			...this._config,
			...e
		};
		if (t.hours_to_show === 1 && delete t.hours_to_show, t.tile_feature === "bar" && delete t.tile_feature, "show_icon_and_title" in t && t.show_icon_and_title && delete t.show_icon_and_title, "show_top_links" in t && t.show_top_links && delete t.show_top_links, "max_columns" in t && t.max_columns === 4 && delete t.max_columns, t.media_features && au(t.media_features, ss) && delete t.media_features, t.audio_features && au(t.audio_features, cs) && delete t.audio_features, t.show_input_source && delete t.show_input_source, Z(t) && Z(this._config)) {
			let e = B(this._config)?.page;
			t.module ??= e, t.sections ??= [...Q(this._config)], t.module === e ? t.sections = ua(t.module, t.sections.filter(F)) : (t.sections = [], delete t.item), delete t.section, Q(t).some((e) => cl.has(e)) || delete t.item;
		}
		if (cu(t)) {
			let e = cu(this._config) ? this._config : void 0, n = ac(this.hass?.config.version);
			for (let r of [
				"pages",
				"icon_and_title_pages",
				"top_links_pages"
			]) {
				let i = t[r];
				i && (t[r] = oc(i, e?.[r] ?? Y, n));
			}
			t.pages && au(t.pages, Y) && delete t.pages;
			let r = (e) => e && au([...e].sort(), [...Y].sort());
			r(t.icon_and_title_pages) && delete t.icon_and_title_pages, r(t.top_links_pages) && delete t.top_links_pages;
		}
		this._emit(t);
	}
	_emit(e) {
		this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: e },
			bubbles: !0,
			composed: !0
		}));
	}
	static {
		this.styles = o`
    :host {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    /* The heading of Home Assistant's own sub-editors, as for a tile feature */
    .back-title {
      display: flex;
      align-items: center;
      font-size: var(--ha-font-size-l);
    }

    .boxes {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--ha-space-3, 12px);
    }

    .option {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      gap: var(--ha-space-2, 8px);
      padding: 12px;
      overflow: hidden;
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg));
      background: none;
      color: inherit;
      font: inherit;
      text-align: start;
      cursor: pointer;
    }

    .option:before {
      content: "";
      position: absolute;
      inset: 0;
      background-color: transparent;
      pointer-events: none;
      opacity: 0.2;
      transition:
        background-color 180ms ease-in-out,
        opacity 180ms ease-in-out;
    }

    .option:hover:before {
      background-color: var(--divider-color);
    }

    .option.selected:before {
      background-color: var(--primary-color);
    }

    .content {
      display: flex;
      gap: var(--ha-space-2, 8px);
      width: 100%;
      min-width: 0;
    }

    ha-checkbox {
      flex: none;
      margin: 0;
      pointer-events: none;
    }

    .text {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: var(--ha-space-1, 4px);
      flex: 1;
      min-width: 0;
    }

    .label {
      color: var(--primary-text-color);
      font-size: var(--ha-font-size-m);
      line-height: var(--ha-line-height-condensed);
    }

    .description {
      color: var(--secondary-text-color);
      font-size: var(--ha-font-size-s);
      line-height: var(--ha-line-height-condensed);
    }

    img {
      max-width: var(--ha-select-box-image-size, 96px);
      max-height: var(--ha-select-box-image-size, 96px);
      margin: auto;
    }
  `;
	}
};
J([sr({ attribute: !1 })], $.prototype, "hass", void 0), J([cr()], $.prototype, "_config", void 0), J([cr()], $.prototype, "_entities", void 0), J([cr()], $.prototype, "_pickingModule", void 0), $ = J([ir("system-bridge-strategy-editor")], $);
// src/section-strategy.ts
var lu = ["entities", "devices"], uu = {
	release: "The System Bridge dashboard needs Home Assistant 2026.10 or later.",
	none: "No System Bridge devices found. Add the System Bridge integration first.",
	several: "There are several System Bridge devices. Choose one in the settings.",
	not_found: "The System Bridge device was not found. Choose another in the settings."
}, du = (e) => uu[e.error], ed = (e, { sections: t, item: n, link: r }, i) => {
	let a = {
		entities: e,
		item: n,
		link: r,
		hours: i.hours_to_show ?? 1,
		percentage: ur(i.tile_feature ?? "bar"),
		mediaFeatures: i.media_features ?? ss,
		audioFeatures: i.audio_features ?? cs,
		inputSource: i.show_input_source ?? !0
	};
	return ta(t.map((e) => oa[e](a)));
}, td = (e) => ({
	type: "grid",
	cards: [{
		type: "markdown",
		content: e
	}]
}), nd = class extends f {
	static {
		this.registryDependencies = lu;
	}
	static async generate(e, t) {
		let { sections: n, unknown: r } = eo(e);
		if (r.length > 0) return td(`Unknown System Bridge section ${r.map((e) => `"${e}"`).join(", ")}.`);
		if (n.length === 0) return td("Choose a System Bridge section in the settings.");
		let i = V(t, e.device_id);
		return "error" in i ? td(du(i)) : ed(await uo(t, i.device), {
			sections: n,
			item: e.item,
			link: e.link
		}, e) ?? td("No System Bridge entities for this section.");
	}
	static getConfigElement() {
		return document.createElement("system-bridge-strategy-editor");
	}
	static getStubConfig(e) {
		if (!si(e.config.version, "2026.10")) return;
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.values(e.entities)) n?.device_id && t.set(n.device_id, (t.get(n.device_id) ?? 0) + 1);
		let [n] = io(e).sort((e, n) => (t.get(n.id) ?? 0) - (t.get(e.id) ?? 0));
		return n ? {
			type: rs,
			device_id: n.id,
			module: z.module,
			sections: [...z.sections]
		} : void 0;
	}
};
nd = J([ir("ll-strategy-section-system-bridge")], nd);
// src/view-strategy.ts
var rd = (e, t, n, r = /* @__PURE__ */ new Set()) => e.layout(t).flatMap((e) => {
	let r = ed(t, e, n);
	return r ? [{
		ref: e,
		columnSpan: r.column_span
	}] : [];
}).map(({ ref: { link: i, sections: a, item: o }, columnSpan: s }) => {
	let c = {
		type: rs,
		device_id: t.device.id,
		module: e.page,
		sections: a
	};
	return o !== void 0 && (c.item = o), i !== void 0 && r.has(i) && (c.link = i), n.hours_to_show !== void 0 && (c.hours_to_show = n.hours_to_show), n.tile_feature !== void 0 && (c.tile_feature = n.tile_feature), n.media_features !== void 0 && (c.media_features = n.media_features), n.audio_features !== void 0 && (c.audio_features = n.audio_features), n.show_input_source !== void 0 && (c.show_input_source = n.show_input_source), s ? {
		strategy: c,
		column_span: s
	} : { strategy: c };
}), id = (e, t, n, r) => ({
	type: "sections",
	title: e.title,
	path: e.page,
	icon: e.icon,
	show_icon_and_title: n.show_icon_and_title ?? !0,
	max_columns: n.max_columns ?? 4,
	badges: [...n.show_top_links === !1 ? [] : ei(t, e.page, e.title), ...e.diagnostics ? ni(t) : []],
	sections: rd(e, t, n, r)
}), ad = class extends f {
	static {
		this.registryDependencies = lu;
	}
	static async generate(e, t) {
		let n = R.find(({ page: t }) => t === e.page);
		if (!n) return {
			title: "System Bridge",
			cards: [{
				type: "markdown",
				content: `Unknown System Bridge page "${e.page}".`
			}]
		};
		let r = V(t, e.device_id);
		return "error" in r ? {
			title: n.title,
			cards: [{
				type: "markdown",
				content: du(r)
			}]
		} : id(n, await uo(t, r.device), e);
	}
	static getConfigElement() {
		return document.createElement("system-bridge-strategy-editor");
	}
};
ad = J([ir("ll-strategy-view-system-bridge")], ad);
// src/dashboard-strategy.ts
var od = class extends f {
	static {
		this.registryDependencies = lu;
	}
	static async generate(e, t) {
		let n = V(t, e.device_id);
		if ("error" in n) return { views: [{
			title: "System Bridge",
			cards: [{
				type: "markdown",
				content: du(n)
			}]
		}] };
		let r = await uo(t, n.device), i = (e.pages ?? R.map(({ page: e }) => e)).flatMap((e) => R.filter(({ page: t }) => t === e)).filter((t) => rd(t, r, e).length > 0), a = new Set(i.map(({ page: e }) => e));
		return { views: i.map((t) => id(t, r, {
			...e,
			show_icon_and_title: e.icon_and_title_pages?.includes(t.page) ?? !0,
			show_top_links: e.top_links_pages?.includes(t.page) ?? !0
		}, a)) };
	}
	static getCreateSuggestions() {
		return {
			title: "System Bridge",
			icon: "mdi:desktop-tower-monitor"
		};
	}
	static getConfigElement() {
		return document.createElement("system-bridge-strategy-editor");
	}
};
od = J([ir("ll-strategy-dashboard-system-bridge")], od);
var sd = [{
	strategyType: "dashboard",
	description: "Your computer's System Bridge data, laid out like the web client."
}, {
	strategyType: "section",
	description: "One part of a System Bridge page, such as a GPU or a disk."
}];
window.customStrategies ??= [];
for (let { strategyType: e, description: t } of sd) window.customStrategies.some((t) => t.type === "system-bridge" && t.strategyType === e) || window.customStrategies.push({
	type: "system-bridge",
	name: "System Bridge",
	description: t,
	documentationURL: "https://system-bridge.timmo.dev/using/home-assistant/#dashboard",
	strategyType: e
});
