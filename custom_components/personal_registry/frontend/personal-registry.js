const M = globalThis, j = M.ShadowRoot && (M.ShadyCSS === void 0 || M.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, rt = /* @__PURE__ */ Symbol(), V = /* @__PURE__ */ new WeakMap();
let ct = class {
  constructor(t, e, r) {
    if (this._$cssResult$ = !0, r !== rt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (j && t === void 0) {
      const r = e !== void 0 && e.length === 1;
      r && (t = V.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), r && V.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const st = (i) => new ct(typeof i == "string" ? i : i + "", void 0, rt), ht = (i, t) => {
  if (j) i.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const r = document.createElement("style"), s = M.litNonce;
    s !== void 0 && r.setAttribute("nonce", s), r.textContent = e.cssText, i.appendChild(r);
  }
}, F = j ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const r of t.cssRules) e += r.cssText;
  return st(e);
})(i) : i;
const { is: pt, defineProperty: ut, getOwnPropertyDescriptor: mt, getOwnPropertyNames: gt, getOwnPropertySymbols: vt, getPrototypeOf: $t } = Object, z = globalThis, J = z.trustedTypes, ft = J ? J.emptyScript : "", bt = z.reactiveElementPolyfillSupport, S = (i, t) => i, N = { toAttribute(i, t) {
  switch (t) {
    case Boolean:
      i = i ? ft : null;
      break;
    case Object:
    case Array:
      i = i == null ? i : JSON.stringify(i);
  }
  return i;
}, fromAttribute(i, t) {
  let e = i;
  switch (t) {
    case Boolean:
      e = i !== null;
      break;
    case Number:
      e = i === null ? null : Number(i);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(i);
      } catch {
        e = null;
      }
  }
  return e;
} }, I = (i, t) => !pt(i, t), K = { attribute: !0, type: String, converter: N, reflect: !1, useDefault: !1, hasChanged: I };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), z.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let w = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = K) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const r = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(t, r, e);
      s !== void 0 && ut(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, e, r) {
    const { get: s, set: a } = mt(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: s, set(o) {
      const l = s?.call(this);
      a?.call(this, o), this.requestUpdate(t, l, r);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? K;
  }
  static _$Ei() {
    if (this.hasOwnProperty(S("elementProperties"))) return;
    const t = $t(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(S("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(S("properties"))) {
      const e = this.properties, r = [...gt(e), ...vt(e)];
      for (const s of r) this.createProperty(s, e[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [r, s] of e) this.elementProperties.set(r, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, r] of this.elementProperties) {
      const s = this._$Eu(e, r);
      s !== void 0 && this._$Eh.set(s, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const r = new Set(t.flat(1 / 0).reverse());
      for (const s of r) e.unshift(F(s));
    } else t !== void 0 && e.push(F(t));
    return e;
  }
  static _$Eu(t, e) {
    const r = e.attribute;
    return r === !1 ? void 0 : typeof r == "string" ? r : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const r of e.keys()) this.hasOwnProperty(r) && (t.set(r, this[r]), delete this[r]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ht(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, e, r) {
    this._$AK(t, r);
  }
  _$ET(t, e) {
    const r = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, r);
    if (s !== void 0 && r.reflect === !0) {
      const a = (r.converter?.toAttribute !== void 0 ? r.converter : N).toAttribute(e, r.type);
      this._$Em = t, a == null ? this.removeAttribute(s) : this.setAttribute(s, a), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const r = this.constructor, s = r._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const a = r.getPropertyOptions(s), o = typeof a.converter == "function" ? { fromAttribute: a.converter } : a.converter?.fromAttribute !== void 0 ? a.converter : N;
      this._$Em = s;
      const l = o.fromAttribute(e, a.type);
      this[s] = l ?? this._$Ej?.get(s) ?? l, this._$Em = null;
    }
  }
  requestUpdate(t, e, r, s = !1, a) {
    if (t !== void 0) {
      const o = this.constructor;
      if (s === !1 && (a = this[t]), r ??= o.getPropertyOptions(t), !((r.hasChanged ?? I)(a, e) || r.useDefault && r.reflect && a === this._$Ej?.get(t) && !this.hasAttribute(o._$Eu(t, r)))) return;
      this.C(t, e, r);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: r, reflect: s, wrapped: a }, o) {
    r && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, o ?? e ?? this[t]), a !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || r || (e = void 0), this._$AL.set(t, e)), s === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [s, a] of this._$Ep) this[s] = a;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [s, a] of r) {
        const { wrapped: o } = a, l = this[s];
        o !== !0 || this._$AL.has(s) || l === void 0 || this.C(s, void 0, a, l);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach((r) => r.hostUpdate?.()), this.update(e)) : this._$EM();
    } catch (r) {
      throw t = !1, this._$EM(), r;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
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
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
w.elementStyles = [], w.shadowRootOptions = { mode: "open" }, w[S("elementProperties")] = /* @__PURE__ */ new Map(), w[S("finalized")] = /* @__PURE__ */ new Map(), bt?.({ ReactiveElement: w }), (z.reactiveElementVersions ??= []).push("2.1.2");
const W = globalThis, Z = (i) => i, L = W.trustedTypes, Y = L ? L.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, at = "$lit$", b = `lit$${Math.random().toFixed(9).slice(2)}$`, ot = "?" + b, yt = `<${ot}>`, _ = document, P = () => _.createComment(""), R = (i) => i === null || typeof i != "object" && typeof i != "function", q = Array.isArray, xt = (i) => q(i) || typeof i?.[Symbol.iterator] == "function", H = `[ 	
\f\r]`, E = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, G = /-->/g, Q = />/g, y = RegExp(`>|${H}(?:([^\\s"'>=/]+)(${H}*=${H}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), X = /'/g, tt = /"/g, nt = /^(?:script|style|textarea|title)$/i, _t = (i) => (t, ...e) => ({ _$litType$: i, strings: t, values: e }), c = _t(1), A = /* @__PURE__ */ Symbol.for("lit-noChange"), d = /* @__PURE__ */ Symbol.for("lit-nothing"), et = /* @__PURE__ */ new WeakMap(), x = _.createTreeWalker(_, 129);
function lt(i, t) {
  if (!q(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Y !== void 0 ? Y.createHTML(t) : t;
}
const wt = (i, t) => {
  const e = i.length - 1, r = [];
  let s, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = E;
  for (let l = 0; l < e; l++) {
    const n = i[l];
    let p, m, h = -1, $ = 0;
    for (; $ < n.length && (o.lastIndex = $, m = o.exec(n), m !== null); ) $ = o.lastIndex, o === E ? m[1] === "!--" ? o = G : m[1] !== void 0 ? o = Q : m[2] !== void 0 ? (nt.test(m[2]) && (s = RegExp("</" + m[2], "g")), o = y) : m[3] !== void 0 && (o = y) : o === y ? m[0] === ">" ? (o = s ?? E, h = -1) : m[1] === void 0 ? h = -2 : (h = o.lastIndex - m[2].length, p = m[1], o = m[3] === void 0 ? y : m[3] === '"' ? tt : X) : o === tt || o === X ? o = y : o === G || o === Q ? o = E : (o = y, s = void 0);
    const f = o === y && i[l + 1].startsWith("/>") ? " " : "";
    a += o === E ? n + yt : h >= 0 ? (r.push(p), n.slice(0, h) + at + n.slice(h) + b + f) : n + b + (h === -2 ? l : f);
  }
  return [lt(i, a + (i[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
};
class D {
  constructor({ strings: t, _$litType$: e }, r) {
    let s;
    this.parts = [];
    let a = 0, o = 0;
    const l = t.length - 1, n = this.parts, [p, m] = wt(t, e);
    if (this.el = D.createElement(p, r), x.currentNode = this.el.content, e === 2 || e === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (s = x.nextNode()) !== null && n.length < l; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const h of s.getAttributeNames()) if (h.endsWith(at)) {
          const $ = m[o++], f = s.getAttribute(h).split(b), O = /([.?@])?(.*)/.exec($);
          n.push({ type: 1, index: a, name: O[2], strings: f, ctor: O[1] === "." ? kt : O[1] === "?" ? Et : O[1] === "@" ? St : T }), s.removeAttribute(h);
        } else h.startsWith(b) && (n.push({ type: 6, index: a }), s.removeAttribute(h));
        if (nt.test(s.tagName)) {
          const h = s.textContent.split(b), $ = h.length - 1;
          if ($ > 0) {
            s.textContent = L ? L.emptyScript : "";
            for (let f = 0; f < $; f++) s.append(h[f], P()), x.nextNode(), n.push({ type: 2, index: ++a });
            s.append(h[$], P());
          }
        }
      } else if (s.nodeType === 8) if (s.data === ot) n.push({ type: 2, index: a });
      else {
        let h = -1;
        for (; (h = s.data.indexOf(b, h + 1)) !== -1; ) n.push({ type: 7, index: a }), h += b.length - 1;
      }
      a++;
    }
  }
  static createElement(t, e) {
    const r = _.createElement("template");
    return r.innerHTML = t, r;
  }
}
function k(i, t, e = i, r) {
  if (t === A) return t;
  let s = r !== void 0 ? e._$Co?.[r] : e._$Cl;
  const a = R(t) ? void 0 : t._$litDirective$;
  return s?.constructor !== a && (s?._$AO?.(!1), a === void 0 ? s = void 0 : (s = new a(i), s._$AT(i, e, r)), r !== void 0 ? (e._$Co ??= [])[r] = s : e._$Cl = s), s !== void 0 && (t = k(i, s._$AS(i, t.values), s, r)), t;
}
class At {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: r } = this._$AD, s = (t?.creationScope ?? _).importNode(e, !0);
    x.currentNode = s;
    let a = x.nextNode(), o = 0, l = 0, n = r[0];
    for (; n !== void 0; ) {
      if (o === n.index) {
        let p;
        n.type === 2 ? p = new U(a, a.nextSibling, this, t) : n.type === 1 ? p = new n.ctor(a, n.name, n.strings, this, t) : n.type === 6 && (p = new Ct(a, this, t)), this._$AV.push(p), n = r[++l];
      }
      o !== n?.index && (a = x.nextNode(), o++);
    }
    return x.currentNode = _, s;
  }
  p(t) {
    let e = 0;
    for (const r of this._$AV) r !== void 0 && (r.strings !== void 0 ? (r._$AI(t, r, e), e += r.strings.length - 2) : r._$AI(t[e])), e++;
  }
}
class U {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, r, s) {
    this.type = 2, this._$AH = d, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = r, this.options = s, this._$Cv = s?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && t?.nodeType === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = k(this, t, e), R(t) ? t === d || t == null || t === "" ? (this._$AH !== d && this._$AR(), this._$AH = d) : t !== this._$AH && t !== A && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : xt(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== d && R(this._$AH) ? this._$AA.nextSibling.data = t : this.T(_.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: e, _$litType$: r } = t, s = typeof r == "number" ? this._$AC(t) : (r.el === void 0 && (r.el = D.createElement(lt(r.h, r.h[0]), this.options)), r);
    if (this._$AH?._$AD === s) this._$AH.p(e);
    else {
      const a = new At(s, this), o = a.u(this.options);
      a.p(e), this.T(o), this._$AH = a;
    }
  }
  _$AC(t) {
    let e = et.get(t.strings);
    return e === void 0 && et.set(t.strings, e = new D(t)), e;
  }
  k(t) {
    q(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let r, s = 0;
    for (const a of t) s === e.length ? e.push(r = new U(this.O(P()), this.O(P()), this, this.options)) : r = e[s], r._$AI(a), s++;
    s < e.length && (this._$AR(r && r._$AB.nextSibling, s), e.length = s);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const r = Z(t).nextSibling;
      Z(t).remove(), t = r;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class T {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, r, s, a) {
    this.type = 1, this._$AH = d, this._$AN = void 0, this.element = t, this.name = e, this._$AM = s, this.options = a, r.length > 2 || r[0] !== "" || r[1] !== "" ? (this._$AH = Array(r.length - 1).fill(new String()), this.strings = r) : this._$AH = d;
  }
  _$AI(t, e = this, r, s) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) t = k(this, t, e, 0), o = !R(t) || t !== this._$AH && t !== A, o && (this._$AH = t);
    else {
      const l = t;
      let n, p;
      for (t = a[0], n = 0; n < a.length - 1; n++) p = k(this, l[r + n], e, n), p === A && (p = this._$AH[n]), o ||= !R(p) || p !== this._$AH[n], p === d ? t = d : t !== d && (t += (p ?? "") + a[n + 1]), this._$AH[n] = p;
    }
    o && !s && this.j(t);
  }
  j(t) {
    t === d ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class kt extends T {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === d ? void 0 : t;
  }
}
class Et extends T {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== d);
  }
}
class St extends T {
  constructor(t, e, r, s, a) {
    super(t, e, r, s, a), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = k(this, t, e, 0) ?? d) === A) return;
    const r = this._$AH, s = t === d && r !== d || t.capture !== r.capture || t.once !== r.once || t.passive !== r.passive, a = t !== d && (r === d || s);
    s && this.element.removeEventListener(this.name, this, r), a && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Ct {
  constructor(t, e, r) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = r;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    k(this, t);
  }
}
const Pt = W.litHtmlPolyfillSupport;
Pt?.(D, U), (W.litHtmlVersions ??= []).push("3.3.3");
const Rt = (i, t, e) => {
  const r = e?.renderBefore ?? t;
  let s = r._$litPart$;
  if (s === void 0) {
    const a = e?.renderBefore ?? null;
    r._$litPart$ = s = new U(t.insertBefore(P(), a), a, void 0, e ?? {});
  }
  return s._$AI(i), s;
};
const B = globalThis;
class C extends w {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Rt(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return A;
  }
}
C._$litElement$ = !0, C.finalized = !0, B.litElementHydrateSupport?.({ LitElement: C });
const Dt = B.litElementPolyfillSupport;
Dt?.({ LitElement: C });
(B.litElementVersions ??= []).push("4.2.2");
const Ut = ':host{display:block;min-height:100%;color:var(--primary-text-color);background:var(--primary-background-color);font-family:var(--paper-font-body1_-_font-family, Roboto, sans-serif);--registry-radius: var(--ha-card-border-radius, 16px);--registry-border: var(--ha-card-border-color, var(--divider-color))}*,*:before,*:after{box-sizing:border-box}main{max-width:1160px;margin:0 auto;padding:40px 32px 64px}header{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-bottom:30px}.heading{display:flex;align-items:center;gap:16px;min-width:0}.heading-icon,.record-icon{display:grid;place-items:center;flex:none;color:var(--primary-color);background:color-mix(in srgb,var(--primary-color) 12%,var(--card-background-color))}.heading-icon{width:52px;height:52px;border-radius:16px;--mdc-icon-size: 27px}.heading h1{margin:0;font-size:clamp(1.5rem,3vw,2rem);line-height:1.15;font-weight:700;letter-spacing:-.035em}.heading p{margin:6px 0 0;color:var(--secondary-text-color);font-size:.9rem}.header-actions,.bar,.tabs,.row,.actions,.cardhead,.field-actions,.import-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}button,input,select,textarea{font:inherit;color:var(--primary-text-color)}button,.file-button{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:40px;padding:9px 14px;border:1px solid var(--registry-border);border-radius:10px;background:var(--card-background-color);cursor:pointer;font-size:.875rem;font-weight:600;line-height:1.2;transition:background-color .15s,border-color .15s,color .15s}button:hover:not(:disabled),.file-button:hover{border-color:var(--primary-color);color:var(--primary-color);background:color-mix(in srgb,var(--primary-color) 6%,var(--card-background-color))}button:disabled{opacity:.38;cursor:default}button.primary{background:var(--primary-color);color:var(--text-primary-color, white);border-color:var(--primary-color)}button.primary:hover:not(:disabled){background:var(--dark-primary-color, var(--primary-color));color:var(--text-primary-color, white)}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,.file-button:focus-within{outline:2px solid var(--primary-color);outline-offset:2px}.file-button{position:relative;overflow:hidden;margin:0;min-width:0}.file-button input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}button ha-icon,.file-button ha-icon{--mdc-icon-size: 18px}.tabs{gap:4px;border-bottom:1px solid var(--divider-color)}.tabs button{position:relative;gap:9px;padding:13px 16px 15px;min-height:48px;color:var(--secondary-text-color);background:transparent;border:0;border-radius:0}.tabs button:hover:not(:disabled){background:transparent;color:var(--primary-color)}.tabs button[aria-selected=true]{color:var(--primary-color)}.tabs button[aria-selected=true]:after{content:"";position:absolute;height:3px;bottom:-1px;left:12px;right:12px;border-radius:3px 3px 0 0;background:var(--primary-color)}.count{min-width:22px;padding:2px 7px;border-radius:999px;background:var(--secondary-background-color, var(--primary-background-color));color:var(--secondary-text-color);font-size:.75rem;text-align:center}.tabs [aria-selected=true] .count{background:color-mix(in srgb,var(--primary-color) 15%,var(--card-background-color));color:var(--primary-color)}.bar{margin:22px 0;gap:12px}.search-box{display:flex;align-items:center;flex:1 1 240px;min-width:0;padding:0 13px;border:1px solid var(--registry-border);border-radius:10px;background:var(--card-background-color);color:var(--secondary-text-color)}.search-box:focus-within{border-color:var(--primary-color)}.search-box ha-icon{--mdc-icon-size: 20px;flex:none}input:not([type=checkbox]),select,textarea{min-width:0;min-height:42px;padding:10px 12px;border:1px solid var(--registry-border);border-radius:10px;background:var(--card-background-color)}.search-box input{flex:1;width:100%;border:0;background:transparent;outline:none}.search-box input:focus-visible{outline:none}select{cursor:pointer}article,section.editor,.import,.empty-state{background:var(--card-background-color);border:1px solid var(--registry-border);border-radius:var(--registry-radius);box-shadow:var(--ha-card-box-shadow, none)}article{padding:20px 22px;margin:12px 0}.cardhead{gap:10px}.record-icon,.avatar{width:46px;height:46px;border-radius:14px;object-fit:cover}.record-title{flex:1 1 150px;min-width:0}.cardhead h2{margin:0;overflow-wrap:anywhere;font-size:1.05rem;line-height:1.3;font-weight:650}.cardhead button{min-height:36px;padding:7px 11px}.cardhead button.icon-button{width:36px;padding:0}.record-description{margin:10px 0 0 56px;color:var(--secondary-text-color);line-height:1.5;overflow-wrap:anywhere}.field{display:grid;grid-template-columns:minmax(120px,23%) minmax(0,1fr) auto;gap:16px;align-items:start;padding:16px 0;border-top:1px solid var(--divider-color)}.fields{margin-top:18px}.field strong{color:var(--secondary-text-color);font-size:.875rem;font-weight:600;overflow-wrap:anywhere}.field-actions{justify-content:flex-end}.field-actions button{min-height:34px;padding:6px 10px}.value{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.55}.links{display:flex;gap:12px;flex-wrap:wrap;margin-top:6px}.links:empty{display:none}a{color:var(--primary-color);overflow-wrap:anywhere;text-decoration:none}a:hover{text-decoration:underline}.editor,.import{padding:24px;margin:16px 0}.editor h2,.import h2{margin:0 0 20px;font-size:1.25rem}.editor h3{margin:28px 0 12px}.editor h4{margin:18px 0 8px;color:var(--secondary-text-color)}label:not(.file-button){display:flex;flex-direction:column;gap:7px;margin:10px 0;flex:1 1 150px;min-width:0;color:var(--secondary-text-color);font-size:.875rem;font-weight:600}textarea{min-height:85px;resize:vertical}.group{border:1px solid var(--divider-color);border-radius:12px;padding:16px;margin:12px 0}label.check{display:flex;flex-direction:row;align-items:center;gap:8px}input[type=checkbox]{accent-color:var(--primary-color);width:17px;height:17px}.actions{padding-top:20px;margin-top:24px;border-top:1px solid var(--divider-color)}.notice{padding:12px 16px;margin-bottom:16px;border-radius:10px;background:color-mix(in srgb,var(--primary-color) 10%,var(--card-background-color));color:var(--primary-text-color)}.empty-state{display:grid;justify-items:center;gap:10px;padding:48px 20px;color:var(--secondary-text-color);text-align:center}.empty-state ha-icon{--mdc-icon-size: 34px;color:var(--primary-color)}small{color:var(--secondary-text-color)}@media(max-width:700px){main{padding:24px 16px 48px}header{align-items:flex-start;flex-direction:column;gap:20px}.header-actions{width:100%}.tabs{flex-wrap:nowrap;overflow-x:auto}.tabs button{flex:1 0 auto;padding-inline:10px}article{padding:16px}.cardhead{gap:8px}.cardhead h2{font-size:1rem}.cardhead button{flex:0 0 auto}.record-description{margin-left:0}.field{grid-template-columns:minmax(0,1fr);gap:7px}.field-actions{justify-content:flex-start}.editor,.import{padding:16px}}@media(max-width:400px){main{padding-inline:12px}.heading-icon{width:44px;height:44px}.heading h1{font-size:1.35rem}.header-actions button,.header-actions .file-button{flex:1 1 auto}.bar select{flex:1 1 100%}}';
const Ot = (i) => (t, e) => {
  e !== void 0 ? e.addInitializer(() => {
    customElements.define(i, t);
  }) : customElements.define(i, t);
};
const Mt = { attribute: !0, type: String, converter: N, reflect: !1, hasChanged: I }, Nt = (i = Mt, t, e) => {
  const { kind: r, metadata: s } = e;
  let a = globalThis.litPropertyMetadata.get(s);
  if (a === void 0 && globalThis.litPropertyMetadata.set(s, a = /* @__PURE__ */ new Map()), r === "setter" && ((i = Object.create(i)).wrapped = !0), a.set(e.name, i), r === "accessor") {
    const { name: o } = e;
    return { set(l) {
      const n = t.get.call(this);
      t.set.call(this, l), this.requestUpdate(o, n, i, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(o, void 0, i, l), l;
    } };
  }
  if (r === "setter") {
    const { name: o } = e;
    return function(l) {
      const n = this[o];
      t.call(this, l), this.requestUpdate(o, n, i, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + r);
};
function dt(i) {
  return (t, e) => typeof e == "object" ? Nt(i, t, e) : ((r, s, a) => {
    const o = s.hasOwnProperty(a);
    return s.constructor.createProperty(a, r), o ? Object.getOwnPropertyDescriptor(s, a) : void 0;
  })(i, t, e);
}
function v(i) {
  return dt({ ...i, state: !0, attribute: !1 });
}
function Lt(i, t) {
  const e = t.trim().toLocaleLowerCase();
  return !e || [i.name, i.description, ...i.fields.flatMap((r) => [r.key, ...r.sensitive ? [] : [r.value]])].some((r) => r.toLocaleLowerCase().includes(e));
}
function zt(i, t, e) {
  return [...new Map(i.filter((r) => r.category === t).flatMap((r) => r.fields).map((r) => [r.key.trim().toLocaleLowerCase(), r.key.trim()])).values()].filter(Boolean).sort((r, s) => r.localeCompare(s, e));
}
var Tt = Object.defineProperty, Ht = Object.getOwnPropertyDescriptor, g = (i, t, e, r) => {
  for (var s = r > 1 ? void 0 : r ? Ht(t, e) : t, a = i.length - 1, o; a >= 0; a--)
    (o = i[a]) && (s = (r ? o(t, e, s) : o(s)) || s);
  return r && s && Tt(t, e, s), s;
};
const it = {
  en: { subtitle: "Your information, thoughtfully organized", person: "People", vehicle: "Vehicles", property: "Properties", new: "New record", search: "Search", manual: "Manual order", alpha: "Alphabetical", edit: "Edit", duplicate: "Duplicate", delete: "Delete", save: "Save", cancel: "Cancel", name: "Name", category: "Category", description: "Description", icon: "Icon", image: "Image URL", personEntity: "Person entity", none: "None", unavailable: "Unavailable", fields: "Fields", addField: "Add field", key: "Key", value: "Value", sensitive: "Sensitive", links: "Links", addLink: "Add link", url: "URL", up: "Move up", down: "Move down", remove: "Remove", copy: "Copy", show: "Show", hide: "Hide", export: "Export", import: "Import", merge: "Merge", replace: "Replace", loading: "Loading…", empty: "No records.", error: "Operation failed. Check the data and try again.", saved: "Saved.", discard: "Discard unsaved changes?", deleteConfirm: "Permanently delete this record? Type its name to confirm:", exportWarning: "The export contains sensitive information in plain text. Continue?", replaceWarning: "Replace all current records? Export first if you need a backup.", duplicateWarning: "This copy includes sensitive values. Review before saving.", remote: "Remote images are loaded by your browser.", reloaded: "Record changed elsewhere. Reload and try again.", summary: "Import summary", added: "Added", updated: "Updated", removed: "Removed" },
  pt: { subtitle: "Suas informações, organizadas em um só lugar", person: "Pessoas", vehicle: "Veículos", property: "Imóveis", new: "Novo registro", search: "Pesquisar", manual: "Ordem manual", alpha: "Alfabética", edit: "Editar", duplicate: "Duplicar", delete: "Excluir", save: "Salvar", cancel: "Cancelar", name: "Nome", category: "Categoria", description: "Descrição", icon: "Ícone", image: "URL da imagem", personEntity: "Pessoa vinculada", none: "Nenhuma", unavailable: "Indisponível", fields: "Campos", addField: "Adicionar campo", key: "Chave", value: "Valor", sensitive: "Sensível", links: "Links", addLink: "Adicionar link", url: "URL", up: "Mover para cima", down: "Mover para baixo", remove: "Remover", copy: "Copiar", show: "Mostrar", hide: "Ocultar", export: "Exportar", import: "Importar", merge: "Mesclar", replace: "Substituir", loading: "Carregando…", empty: "Nenhum registro.", error: "Não foi possível concluir. Confira os dados e tente novamente.", saved: "Salvo.", discard: "Descartar alterações não salvas?", deleteConfirm: "Excluir permanentemente? Digite o nome do registro para confirmar:", exportWarning: "A exportação contém dados sensíveis em texto puro. Continuar?", replaceWarning: "Substituir todos os registros atuais? Exporte antes para guardar uma cópia.", duplicateWarning: "Esta cópia inclui valores sensíveis. Revise antes de salvar.", remote: "Imagens remotas são carregadas pelo navegador.", reloaded: "O registro foi alterado em outra sessão. Recarregue e tente novamente.", summary: "Resumo da importação", added: "Adicionados", updated: "Atualizados", removed: "Removidos" }
}, jt = (i) => ({ name: "", category: i, description: "", icon: null, image_url: null, person_entity_id: null, fields: [] });
let u = class extends C {
  constructor() {
    super(...arguments), this.records = [], this.category = "person", this.sort = "manual", this.search = "", this.expanded = [], this.revealed = [], this.editReveal = [], this.draft = null, this.duplicate = !1, this.notice = "", this.loading = !0, this.importData = null, this.importMode = "merge", this.initialized = !1, this.beforeUnload = (i) => {
      this.draft && (i.preventDefault(), i.returnValue = "");
    };
  }
  t(i) {
    return (this.hass?.language?.toLowerCase().startsWith("pt") ? it.pt : it.en)[i] || i;
  }
  prefKey() {
    return `personal_registry:${this.hass.user.id}`;
  }
  updated() {
    if (this.hass && !this.initialized) {
      this.initialized = !0;
      try {
        const i = JSON.parse(localStorage.getItem(this.prefKey()) || "{}");
        ["person", "vehicle", "property"].includes(i.category) && (this.category = i.category), ["manual", "alpha"].includes(i.sort) && (this.sort = i.sort), Array.isArray(i.expanded) && (this.expanded = i.expanded.filter((t) => typeof t == "string"));
      } catch {
      }
      this.load();
    }
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("beforeunload", this.beforeUnload), this.initialized && this.load();
  }
  disconnectedCallback() {
    window.removeEventListener("beforeunload", this.beforeUnload), super.disconnectedCallback(), this.revealed = [], this.editReveal = [];
  }
  prefs() {
    localStorage.setItem(this.prefKey(), JSON.stringify({ category: this.category, sort: this.sort, expanded: this.expanded }));
  }
  async call(i, t = {}) {
    return this.hass.callWS({ type: `personal_registry/${i}`, ...t });
  }
  async load() {
    try {
      this.records = (await this.call("list")).records, this.loading = !1;
    } catch {
      this.notice = this.t("error"), this.loading = !1;
    }
  }
  async action(i) {
    try {
      await i(), this.notice = this.t("saved");
    } catch (t) {
      this.notice = t?.code === "conflict" ? this.t("reloaded") : this.t("error");
    }
  }
  updateDraft(i) {
    this.draft && (i(this.draft), this.requestUpdate());
  }
  move(i, t, e) {
    const r = t + e;
    r < 0 || r >= i.length || ([i[t], i[r]] = [i[r], i[t]], this.editReveal = [], this.requestUpdate());
  }
  edit(i, t = !1) {
    this.draft && !confirm(this.t("discard")) || (this.duplicate = t, this.editReveal = [], this.draft = i ? structuredClone(i) : jt(this.category), t && this.draft && (this.draft.name += this.hass.language?.startsWith("pt") ? " (cópia)" : " (copy)", delete this.draft.id, delete this.draft.updated_at, this.draft.person_entity_id = null, this.draft.fields.forEach((e) => {
      delete e.id, e.links.forEach((r) => delete r.id);
    })));
  }
  close() {
    confirm(this.t("discard")) && (this.draft = null, this.editReveal = []);
  }
  async save() {
    if (!this.draft) return;
    const i = this.draft;
    await this.action(async () => {
      i.id ? await this.call("update", { record_id: i.id, expected_updated_at: i.updated_at, record: i }) : await this.call("create", { record: i }), this.draft = null, this.editReveal = [], await this.load();
    });
  }
  toggle(i) {
    this.expanded.includes(i) ? (this.expanded = this.expanded.filter((t) => t !== i), this.revealed = []) : this.expanded = [...this.expanded, i], this.prefs();
  }
  async reorder(i, t) {
    const e = this.visible(), r = e.findIndex((a) => a.id === i), s = r + t;
    s < 0 || s >= e.length || ([e[r], e[s]] = [e[s], e[r]], await this.action(async () => {
      await this.call("reorder", { category: this.category, record_ids: e.map((a) => a.id) }), await this.load();
    }));
  }
  visible() {
    let i = this.records.filter((e) => e.category === this.category);
    const t = this.search.trim().toLocaleLowerCase();
    return t && (i = i.filter((e) => Lt(e, t))), i.sort((e, r) => this.sort === "alpha" ? e.name.localeCompare(r.name, this.hass.language) || String(e.id).localeCompare(String(r.id)) : (e.order || 0) - (r.order || 0));
  }
  async exportData() {
    confirm(this.t("exportWarning")) && await this.action(async () => {
      const i = await this.call("export"), t = new Blob([JSON.stringify(i, null, 2)], { type: "application/json" }), e = document.createElement("a");
      e.href = URL.createObjectURL(t), e.download = `personal_registry_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, e.click(), URL.revokeObjectURL(e.href);
    });
  }
  async selectFile(i) {
    const t = i.target, e = t.files?.[0];
    if (e) {
      try {
        if (e.size > 5 * 1024 * 1024) throw Error();
        this.importData = JSON.parse(await e.text());
      } catch {
        this.notice = this.t("error");
      }
      t.value = "";
    }
  }
  async importConfirm() {
    this.importMode === "replace" && !confirm(this.t("replaceWarning")) || await this.action(async () => {
      const i = await this.call("import", { mode: this.importMode, data: this.importData });
      this.importData = null, await this.load(), alert(`${this.t("summary")}: ${this.t("added")} ${i.added}, ${this.t("updated")} ${i.updated}, ${this.t("removed")} ${i.removed}`);
    });
  }
  render() {
    return this.hass ? c`<main><header><div class="heading"><span class="heading-icon"><ha-icon icon="mdi:card-account-details-outline"></ha-icon></span><div><h1>Personal Registry</h1><p>${this.t("subtitle")}</p></div></div><div class="header-actions"><button class="primary" @click=${() => this.edit()}><ha-icon icon="mdi:plus"></ha-icon>${this.t("new")}</button><button @click=${this.exportData}><ha-icon icon="mdi:export-variant"></ha-icon>${this.t("export")}</button><label class="file-button"><ha-icon icon="mdi:import"></ha-icon><span>${this.t("import")}</span><input type="file" aria-label=${this.t("import")} accept="application/json,.json" @change=${this.selectFile}></label></div></header>${this.notice ? c`<div class="notice" role="status">${this.notice}</div>` : d}${this.draft ? this.editor() : c`<nav class="tabs">${["person", "vehicle", "property"].map((i) => c`<button aria-selected=${this.category === i} @click=${() => {
      this.category = i, this.search = "", this.revealed = [], this.prefs();
    }}><ha-icon icon=${i === "person" ? "mdi:account-outline" : i === "vehicle" ? "mdi:car-outline" : "mdi:home-outline"}></ha-icon>${this.t(i)} <span class="count">${this.records.filter((t) => t.category === i).length}</span></button>`)}</nav><div class="bar"><div class="search-box"><ha-icon icon="mdi:magnify"></ha-icon><input aria-label=${this.t("search")} placeholder=${this.t("search")} .value=${this.search} @input=${(i) => this.search = i.target.value}></div><select aria-label=${this.t("manual")} .value=${this.sort} @change=${(i) => {
      this.sort = i.target.value, this.prefs();
    }}><option value="manual">${this.t("manual")}</option><option value="alpha">${this.t("alpha")}</option></select></div>${this.loading ? this.t("loading") : this.visible().length ? this.visible().map((i, t) => this.card(i, t)) : c`<div class="empty-state"><ha-icon icon="mdi:card-search-outline"></ha-icon><span>${this.t("empty")}</span></div>`}`}${this.importData ? c`<section class="import"><h2>${this.t("summary")}</h2><p>${this.t("added")}: ${Array.isArray(this.importData.records) ? this.importData.records.filter((i) => !this.records.some((t) => t.id === i.id)).length : "?"}, ${this.t("updated")}: ${Array.isArray(this.importData.records) ? this.importData.records.filter((i) => this.records.some((t) => t.id === i.id)).length : "?"}, ${this.t("removed")}: ${this.importMode === "replace" && Array.isArray(this.importData.records) ? this.records.filter((i) => !this.importData.records.some((t) => t.id === i.id)).length : 0}</p><select .value=${this.importMode} @change=${(i) => this.importMode = i.target.value}><option value="merge">${this.t("merge")}</option><option value="replace">${this.t("replace")}</option></select><button @click=${this.importConfirm}>${this.t("import")}</button><button @click=${() => this.importData = null}>${this.t("cancel")}</button><button @click=${this.exportData}>${this.t("export")}</button></section>` : d}</main>` : d;
  }
  card(i, t) {
    const e = i.id, r = this.expanded.includes(e), s = i.person_entity_id ? this.hass.states[i.person_entity_id] : null, a = i.image_url || s?.attributes.entity_picture;
    return c`<article><div class="cardhead">${a ? c`<img class="avatar" src=${a} alt="">` : c`<span class="record-icon"><ha-icon icon=${i.icon || "mdi:card-account-details-outline"}></ha-icon></span>`}<div class="record-title"><h2>${i.name}</h2></div>${!this.search && this.sort === "manual" ? c`<button class="icon-button" aria-label=${this.t("up")} ?disabled=${t === 0} @click=${() => this.reorder(e, -1)}>↑</button><button class="icon-button" aria-label=${this.t("down")} ?disabled=${t === this.visible().length - 1} @click=${() => this.reorder(e, 1)}>↓</button>` : d}<button @click=${() => this.edit(i)}>${this.t("edit")}</button><button @click=${() => this.edit(i, !0)}>${this.t("duplicate")}</button><button @click=${() => {
      prompt(this.t("deleteConfirm")) === i.name && this.action(async () => {
        await this.call("delete", { record_id: e, expected_updated_at: i.updated_at }), await this.load();
      });
    }}>${this.t("delete")}</button><button class="icon-button" aria-expanded=${r} aria-label=${r ? this.t("hide") : this.t("show")} @click=${() => this.toggle(e)}>${r ? "⌃" : "⌄"}</button></div>${i.description ? c`<p class="record-description">${i.description}</p>` : d}${i.person_entity_id && !s ? c`<small>${this.t("unavailable")}: ${i.person_entity_id}</small>` : d}${r ? c`<div class="fields">${i.fields.map((o) => {
      const l = !o.sensitive || this.revealed.includes(o.id);
      return c`<div class="field"><strong>${o.key}</strong><div><div class="value">${l ? o.value : "••••••••"}</div>${l ? c`<div class="links">${o.links.map((n) => c`<a href=${n.url} target="_blank" rel="noopener noreferrer">${n.name} ↗</a>`)}</div>` : d}</div><div class="field-actions">${o.sensitive ? c`<button @click=${() => this.revealed = l ? this.revealed.filter((n) => n !== o.id) : [...this.revealed, o.id]}>${this.t(l ? "hide" : "show")}</button>` : d}<button ?disabled=${!l} @click=${() => navigator.clipboard.writeText(o.value)}>${this.t("copy")}</button></div></div>`;
    })}</div>` : d}</article>`;
  }
  editor() {
    const i = this.draft, t = zt(this.records, i.category, this.hass.language);
    return c`<section class="editor"><h2>${this.t(i.id ? "edit" : "new")}</h2>${this.duplicate ? c`<p>${this.t("duplicateWarning")}</p>` : d}<form @submit=${(e) => {
      e.preventDefault(), this.save();
    }}><div class="row"><label>${this.t("name")}<input required .value=${i.name} @input=${(e) => this.updateDraft((r) => r.name = e.target.value)}></label><label>${this.t("category")}<select .value=${i.category} @change=${(e) => this.updateDraft((r) => {
      r.category = e.target.value, r.category !== "person" && (r.person_entity_id = null);
    })}>${["person", "vehicle", "property"].map((e) => c`<option value=${e}>${this.t(e)}</option>`)}</select></label></div><label>${this.t("description")}<textarea .value=${i.description} @input=${(e) => this.updateDraft((r) => r.description = e.target.value)}></textarea></label><div class="row"><label>${this.t("icon")}<input .value=${i.icon || ""} @input=${(e) => this.updateDraft((r) => r.icon = e.target.value || null)}></label><label>${this.t("image")}<input .value=${i.image_url || ""} @input=${(e) => this.updateDraft((r) => r.image_url = e.target.value || null)}><small>${this.t("remote")}</small></label></div>${i.category === "person" ? c`<label>${this.t("personEntity")}<select .value=${i.person_entity_id || ""} @change=${(e) => this.updateDraft((r) => {
      r.person_entity_id = e.target.value || null, !r.name && r.person_entity_id && (r.name = this.hass.states[r.person_entity_id]?.attributes.friendly_name || "");
    })}><option value="">${this.t("none")}</option>${i.person_entity_id && !this.hass.states[i.person_entity_id] ? c`<option value=${i.person_entity_id}>${this.t("unavailable")}: ${i.person_entity_id}</option>` : d}${Object.keys(this.hass.states).filter((e) => e.startsWith("person.")).sort().map((e) => c`<option value=${e}>${this.hass.states[e].attributes.friendly_name || e}</option>`)}</select></label>` : d}<h3>${this.t("fields")}</h3><datalist id="keys">${t.map((e) => c`<option value=${e}></option>`)}</datalist>${i.fields.map((e, r) => c`<div class="group"><div class="row"><label>${this.t("key")}<input list="keys" required .value=${e.key} @input=${(s) => this.updateDraft(() => e.key = s.target.value)}></label><button type="button" aria-label=${this.t("up")} @click=${() => this.move(i.fields, r, -1)}>↑</button><button type="button" aria-label=${this.t("down")} @click=${() => this.move(i.fields, r, 1)}>↓</button><button type="button" @click=${() => this.updateDraft(() => (i.fields.splice(r, 1), this.editReveal = []))}>${this.t("remove")}</button></div><label class="check"><input type="checkbox" .checked=${e.sensitive} @change=${(s) => this.updateDraft(() => e.sensitive = s.target.checked)}> ${this.t("sensitive")}</label>${e.sensitive && !this.editReveal.includes(r) ? c`<div>•••••••• <button type="button" @click=${() => this.editReveal = [...this.editReveal, r]}>${this.t("show")}</button></div>` : c`<label>${this.t("value")}<textarea .value=${e.value} @input=${(s) => this.updateDraft(() => e.value = s.target.value)}></textarea></label>${e.sensitive ? c`<button type="button" @click=${() => this.editReveal = this.editReveal.filter((s) => s !== r)}>${this.t("hide")}</button>` : d}`}${!e.sensitive || this.editReveal.includes(r) ? c`<h4>${this.t("links")}</h4>${e.links.map((s, a) => c`<div class="row"><label>${this.t("name")}<input required .value=${s.name} @input=${(o) => this.updateDraft(() => s.name = o.target.value)}></label><label>${this.t("url")}<input required type="url" .value=${s.url} @input=${(o) => this.updateDraft(() => s.url = o.target.value)}></label><button type="button" aria-label=${this.t("up")} @click=${() => this.move(e.links, a, -1)}>↑</button><button type="button" aria-label=${this.t("down")} @click=${() => this.move(e.links, a, 1)}>↓</button><button type="button" @click=${() => this.updateDraft(() => e.links.splice(a, 1))}>${this.t("remove")}</button></div>`)}<button type="button" @click=${() => this.updateDraft(() => e.links.push({ name: "", url: "" }))}>${this.t("addLink")}</button>` : d}</div>`)}<button type="button" @click=${() => this.updateDraft(() => i.fields.push({ key: "", value: "", sensitive: !1, links: [] }))}>${this.t("addField")}</button><div class="actions"><button class="primary" type="submit">${this.t("save")}</button><button type="button" @click=${this.close}>${this.t("cancel")}</button></div></form></section>`;
  }
};
u.styles = st(Ut);
g([
  dt({ attribute: !1 })
], u.prototype, "hass", 2);
g([
  v()
], u.prototype, "records", 2);
g([
  v()
], u.prototype, "category", 2);
g([
  v()
], u.prototype, "sort", 2);
g([
  v()
], u.prototype, "search", 2);
g([
  v()
], u.prototype, "expanded", 2);
g([
  v()
], u.prototype, "revealed", 2);
g([
  v()
], u.prototype, "editReveal", 2);
g([
  v()
], u.prototype, "draft", 2);
g([
  v()
], u.prototype, "duplicate", 2);
g([
  v()
], u.prototype, "notice", 2);
g([
  v()
], u.prototype, "loading", 2);
g([
  v()
], u.prototype, "importData", 2);
g([
  v()
], u.prototype, "importMode", 2);
u = g([
  Ot("personal-registry-panel")
], u);
export {
  u as RegistryPanel
};
