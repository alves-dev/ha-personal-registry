const N = globalThis, j = N.ShadowRoot && (N.ShadyCSS === void 0 || N.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, rt = /* @__PURE__ */ Symbol(), V = /* @__PURE__ */ new WeakMap();
let ct = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== rt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (j && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = V.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && V.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const st = (r) => new ct(typeof r == "string" ? r : r + "", void 0, rt), ht = (r, t) => {
  if (j) r.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), s = N.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = e.cssText, r.appendChild(i);
  }
}, K = j ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return st(e);
})(r) : r;
const { is: pt, defineProperty: ut, getOwnPropertyDescriptor: gt, getOwnPropertyNames: vt, getOwnPropertySymbols: ft, getPrototypeOf: mt } = Object, T = globalThis, J = T.trustedTypes, $t = J ? J.emptyScript : "", yt = T.reactiveElementPolyfillSupport, S = (r, t) => r, M = { toAttribute(r, t) {
  switch (t) {
    case Boolean:
      r = r ? $t : null;
      break;
    case Object:
    case Array:
      r = r == null ? r : JSON.stringify(r);
  }
  return r;
}, fromAttribute(r, t) {
  let e = r;
  switch (t) {
    case Boolean:
      e = r !== null;
      break;
    case Number:
      e = r === null ? null : Number(r);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(r);
      } catch {
        e = null;
      }
  }
  return e;
} }, I = (r, t) => !pt(r, t), F = { attribute: !0, type: String, converter: M, reflect: !1, useDefault: !1, hasChanged: I };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), T.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let w = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = F) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(t, i, e);
      s !== void 0 && ut(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: s, set: a } = gt(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: s, set(o) {
      const l = s?.call(this);
      a?.call(this, o), this.requestUpdate(t, l, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? F;
  }
  static _$Ei() {
    if (this.hasOwnProperty(S("elementProperties"))) return;
    const t = mt(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(S("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(S("properties"))) {
      const e = this.properties, i = [...vt(e), ...ft(e)];
      for (const s of i) this.createProperty(s, e[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [i, s] of e) this.elementProperties.set(i, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, i] of this.elementProperties) {
      const s = this._$Eu(e, i);
      s !== void 0 && this._$Eh.set(s, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const s of i) e.unshift(K(s));
    } else t !== void 0 && e.push(K(t));
    return e;
  }
  static _$Eu(t, e) {
    const i = e.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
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
    for (const i of e.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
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
  attributeChangedCallback(t, e, i) {
    this._$AK(t, i);
  }
  _$ET(t, e) {
    const i = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, i);
    if (s !== void 0 && i.reflect === !0) {
      const a = (i.converter?.toAttribute !== void 0 ? i.converter : M).toAttribute(e, i.type);
      this._$Em = t, a == null ? this.removeAttribute(s) : this.setAttribute(s, a), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const i = this.constructor, s = i._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const a = i.getPropertyOptions(s), o = typeof a.converter == "function" ? { fromAttribute: a.converter } : a.converter?.fromAttribute !== void 0 ? a.converter : M;
      this._$Em = s;
      const l = o.fromAttribute(e, a.type);
      this[s] = l ?? this._$Ej?.get(s) ?? l, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, s = !1, a) {
    if (t !== void 0) {
      const o = this.constructor;
      if (s === !1 && (a = this[t]), i ??= o.getPropertyOptions(t), !((i.hasChanged ?? I)(a, e) || i.useDefault && i.reflect && a === this._$Ej?.get(t) && !this.hasAttribute(o._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: s, wrapped: a }, o) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, o ?? e ?? this[t]), a !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), s === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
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
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [s, a] of i) {
        const { wrapped: o } = a, l = this[s];
        o !== !0 || this._$AL.has(s) || l === void 0 || this.C(s, void 0, a, l);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach((i) => i.hostUpdate?.()), this.update(e)) : this._$EM();
    } catch (i) {
      throw t = !1, this._$EM(), i;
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
w.elementStyles = [], w.shadowRootOptions = { mode: "open" }, w[S("elementProperties")] = /* @__PURE__ */ new Map(), w[S("finalized")] = /* @__PURE__ */ new Map(), yt?.({ ReactiveElement: w }), (T.reactiveElementVersions ??= []).push("2.1.2");
const W = globalThis, Z = (r) => r, L = W.trustedTypes, Y = L ? L.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, at = "$lit$", y = `lit$${Math.random().toFixed(9).slice(2)}$`, ot = "?" + y, bt = `<${ot}>`, _ = document, P = () => _.createComment(""), R = (r) => r === null || typeof r != "object" && typeof r != "function", q = Array.isArray, xt = (r) => q(r) || typeof r?.[Symbol.iterator] == "function", H = `[ 	
\f\r]`, E = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, G = /-->/g, Q = />/g, b = RegExp(`>|${H}(?:([^\\s"'>=/]+)(${H}*=${H}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), X = /'/g, tt = /"/g, nt = /^(?:script|style|textarea|title)$/i, _t = (r) => (t, ...e) => ({ _$litType$: r, strings: t, values: e }), c = _t(1), A = /* @__PURE__ */ Symbol.for("lit-noChange"), d = /* @__PURE__ */ Symbol.for("lit-nothing"), et = /* @__PURE__ */ new WeakMap(), x = _.createTreeWalker(_, 129);
function lt(r, t) {
  if (!q(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Y !== void 0 ? Y.createHTML(t) : t;
}
const wt = (r, t) => {
  const e = r.length - 1, i = [];
  let s, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = E;
  for (let l = 0; l < e; l++) {
    const n = r[l];
    let p, u, h = -1, m = 0;
    for (; m < n.length && (o.lastIndex = m, u = o.exec(n), u !== null); ) m = o.lastIndex, o === E ? u[1] === "!--" ? o = G : u[1] !== void 0 ? o = Q : u[2] !== void 0 ? (nt.test(u[2]) && (s = RegExp("</" + u[2], "g")), o = b) : u[3] !== void 0 && (o = b) : o === b ? u[0] === ">" ? (o = s ?? E, h = -1) : u[1] === void 0 ? h = -2 : (h = o.lastIndex - u[2].length, p = u[1], o = u[3] === void 0 ? b : u[3] === '"' ? tt : X) : o === tt || o === X ? o = b : o === G || o === Q ? o = E : (o = b, s = void 0);
    const $ = o === b && r[l + 1].startsWith("/>") ? " " : "";
    a += o === E ? n + bt : h >= 0 ? (i.push(p), n.slice(0, h) + at + n.slice(h) + y + $) : n + y + (h === -2 ? l : $);
  }
  return [lt(r, a + (r[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class D {
  constructor({ strings: t, _$litType$: e }, i) {
    let s;
    this.parts = [];
    let a = 0, o = 0;
    const l = t.length - 1, n = this.parts, [p, u] = wt(t, e);
    if (this.el = D.createElement(p, i), x.currentNode = this.el.content, e === 2 || e === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (s = x.nextNode()) !== null && n.length < l; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const h of s.getAttributeNames()) if (h.endsWith(at)) {
          const m = u[o++], $ = s.getAttribute(h).split(y), O = /([.?@])?(.*)/.exec(m);
          n.push({ type: 1, index: a, name: O[2], strings: $, ctor: O[1] === "." ? kt : O[1] === "?" ? Et : O[1] === "@" ? St : z }), s.removeAttribute(h);
        } else h.startsWith(y) && (n.push({ type: 6, index: a }), s.removeAttribute(h));
        if (nt.test(s.tagName)) {
          const h = s.textContent.split(y), m = h.length - 1;
          if (m > 0) {
            s.textContent = L ? L.emptyScript : "";
            for (let $ = 0; $ < m; $++) s.append(h[$], P()), x.nextNode(), n.push({ type: 2, index: ++a });
            s.append(h[m], P());
          }
        }
      } else if (s.nodeType === 8) if (s.data === ot) n.push({ type: 2, index: a });
      else {
        let h = -1;
        for (; (h = s.data.indexOf(y, h + 1)) !== -1; ) n.push({ type: 7, index: a }), h += y.length - 1;
      }
      a++;
    }
  }
  static createElement(t, e) {
    const i = _.createElement("template");
    return i.innerHTML = t, i;
  }
}
function k(r, t, e = r, i) {
  if (t === A) return t;
  let s = i !== void 0 ? e._$Co?.[i] : e._$Cl;
  const a = R(t) ? void 0 : t._$litDirective$;
  return s?.constructor !== a && (s?._$AO?.(!1), a === void 0 ? s = void 0 : (s = new a(r), s._$AT(r, e, i)), i !== void 0 ? (e._$Co ??= [])[i] = s : e._$Cl = s), s !== void 0 && (t = k(r, s._$AS(r, t.values), s, i)), t;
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
    const { el: { content: e }, parts: i } = this._$AD, s = (t?.creationScope ?? _).importNode(e, !0);
    x.currentNode = s;
    let a = x.nextNode(), o = 0, l = 0, n = i[0];
    for (; n !== void 0; ) {
      if (o === n.index) {
        let p;
        n.type === 2 ? p = new U(a, a.nextSibling, this, t) : n.type === 1 ? p = new n.ctor(a, n.name, n.strings, this, t) : n.type === 6 && (p = new Ct(a, this, t)), this._$AV.push(p), n = i[++l];
      }
      o !== n?.index && (a = x.nextNode(), o++);
    }
    return x.currentNode = _, s;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class U {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, i, s) {
    this.type = 2, this._$AH = d, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    const { values: e, _$litType$: i } = t, s = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = D.createElement(lt(i.h, i.h[0]), this.options)), i);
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
    let i, s = 0;
    for (const a of t) s === e.length ? e.push(i = new U(this.O(P()), this.O(P()), this, this.options)) : i = e[s], i._$AI(a), s++;
    s < e.length && (this._$AR(i && i._$AB.nextSibling, s), e.length = s);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const i = Z(t).nextSibling;
      Z(t).remove(), t = i;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class z {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, s, a) {
    this.type = 1, this._$AH = d, this._$AN = void 0, this.element = t, this.name = e, this._$AM = s, this.options = a, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = d;
  }
  _$AI(t, e = this, i, s) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) t = k(this, t, e, 0), o = !R(t) || t !== this._$AH && t !== A, o && (this._$AH = t);
    else {
      const l = t;
      let n, p;
      for (t = a[0], n = 0; n < a.length - 1; n++) p = k(this, l[i + n], e, n), p === A && (p = this._$AH[n]), o ||= !R(p) || p !== this._$AH[n], p === d ? t = d : t !== d && (t += (p ?? "") + a[n + 1]), this._$AH[n] = p;
    }
    o && !s && this.j(t);
  }
  j(t) {
    t === d ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class kt extends z {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === d ? void 0 : t;
  }
}
class Et extends z {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== d);
  }
}
class St extends z {
  constructor(t, e, i, s, a) {
    super(t, e, i, s, a), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = k(this, t, e, 0) ?? d) === A) return;
    const i = this._$AH, s = t === d && i !== d || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, a = t !== d && (i === d || s);
    s && this.element.removeEventListener(this.name, this, i), a && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Ct {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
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
const Rt = (r, t, e) => {
  const i = e?.renderBefore ?? t;
  let s = i._$litPart$;
  if (s === void 0) {
    const a = e?.renderBefore ?? null;
    i._$litPart$ = s = new U(t.insertBefore(P(), a), a, void 0, e ?? {});
  }
  return s._$AI(r), s;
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
const Ut = ':host{display:block;min-height:100%;color:var(--primary-text-color);background:var(--primary-background-color);font-family:var(--paper-font-body1_-_font-family, Roboto, sans-serif);--registry-radius: var(--ha-card-border-radius, 16px);--registry-border: var(--ha-card-border-color, var(--divider-color))}*,*:before,*:after{box-sizing:border-box}main{max-width:1160px;margin:0 auto;padding:40px 32px 64px}header{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-bottom:30px}.heading{display:flex;align-items:center;gap:16px;min-width:0}.heading-icon,.record-icon{display:grid;place-items:center;flex:none;color:var(--primary-color);background:color-mix(in srgb,var(--primary-color) 12%,var(--card-background-color))}.heading-icon{width:52px;height:52px;border-radius:16px;--mdc-icon-size: 27px}.heading h1{margin:0;font-size:clamp(1.5rem,3vw,2rem);line-height:1.15;font-weight:700;letter-spacing:-.035em}.heading p{margin:6px 0 0;color:var(--secondary-text-color);font-size:.9rem}.header-actions,.bar,.tabs,.row,.actions,.cardhead,.field-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}button,input,select,textarea{font:inherit;color:var(--primary-text-color)}button{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:40px;padding:9px 14px;border:1px solid var(--registry-border);border-radius:10px;background:var(--card-background-color);cursor:pointer;font-size:.875rem;font-weight:600;line-height:1.2;transition:background-color .15s,border-color .15s,color .15s}button:hover:not(:disabled){border-color:var(--primary-color);color:var(--primary-color);background:color-mix(in srgb,var(--primary-color) 6%,var(--card-background-color))}button:disabled{opacity:.38;cursor:default}button.primary{background:var(--primary-color);color:var(--text-primary-color, white);border-color:var(--primary-color)}button.primary:hover:not(:disabled){background:var(--dark-primary-color, var(--primary-color));color:var(--text-primary-color, white)}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}button ha-icon{--mdc-icon-size: 18px}.tabs{gap:4px;border-bottom:1px solid var(--divider-color)}.tabs button{position:relative;gap:9px;padding:13px 16px 15px;min-height:48px;color:var(--secondary-text-color);background:transparent;border:0;border-radius:0}.tabs button:hover:not(:disabled){background:transparent;color:var(--primary-color)}.tabs button[aria-selected=true]{color:var(--primary-color)}.tabs button[aria-selected=true]:after{content:"";position:absolute;height:3px;bottom:-1px;left:12px;right:12px;border-radius:3px 3px 0 0;background:var(--primary-color)}.count{min-width:22px;padding:2px 7px;border-radius:999px;background:var(--secondary-background-color, var(--primary-background-color));color:var(--secondary-text-color);font-size:.75rem;text-align:center}.tabs [aria-selected=true] .count{background:color-mix(in srgb,var(--primary-color) 15%,var(--card-background-color));color:var(--primary-color)}.bar{margin:22px 0;gap:12px}.search-box{display:flex;align-items:center;flex:1 1 240px;min-width:0;padding:0 13px;border:1px solid var(--registry-border);border-radius:10px;background:var(--card-background-color);color:var(--secondary-text-color)}.search-box:focus-within{border-color:var(--primary-color)}.search-box ha-icon{--mdc-icon-size: 20px;flex:none}input:not([type=checkbox]),select,textarea{min-width:0;min-height:42px;padding:10px 12px;border:1px solid var(--registry-border);border-radius:10px;background:var(--card-background-color)}.search-box input{flex:1;width:100%;border:0;background:transparent;outline:none}.search-box input:focus-visible{outline:none}select{cursor:pointer}article,section.editor,.empty-state{background:var(--card-background-color);border:1px solid var(--registry-border);border-radius:var(--registry-radius);box-shadow:var(--ha-card-box-shadow, none)}article{padding:20px 22px;margin:12px 0}.cardhead{gap:10px}.record-icon,.avatar{width:46px;height:46px;border-radius:14px;object-fit:cover}.record-title{flex:1 1 150px;min-width:0}.cardhead h2{margin:0;overflow-wrap:anywhere;font-size:1.05rem;line-height:1.3;font-weight:650}.cardhead button{min-height:36px;padding:7px 11px}.cardhead button.icon-button{width:36px;padding:0}.record-description{margin:10px 0 0 56px;color:var(--secondary-text-color);line-height:1.5;overflow-wrap:anywhere}.field{display:grid;grid-template-columns:minmax(120px,23%) minmax(0,1fr) auto;gap:16px;align-items:start;padding:16px 0;border-top:1px solid var(--divider-color)}.fields{margin-top:18px}.field strong{color:var(--secondary-text-color);font-size:.875rem;font-weight:600;overflow-wrap:anywhere}.field-actions{justify-content:flex-end}.field-actions button{min-height:34px;padding:6px 10px}.value{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.55}.links{display:flex;gap:12px;flex-wrap:wrap;margin-top:6px}.links:empty{display:none}a{color:var(--primary-color);overflow-wrap:anywhere;text-decoration:none}a:hover{text-decoration:underline}.editor{padding:24px;margin:16px 0}.editor h2{margin:0 0 20px;font-size:1.25rem}.editor h3{margin:28px 0 12px}.editor h4{margin:18px 0 8px;color:var(--secondary-text-color)}label{display:flex;flex-direction:column;gap:7px;margin:10px 0;flex:1 1 150px;min-width:0;color:var(--secondary-text-color);font-size:.875rem;font-weight:600}textarea{min-height:85px;resize:vertical}.group{border:1px solid var(--divider-color);border-radius:12px;padding:16px;margin:12px 0}label.check{display:flex;flex-direction:row;align-items:center;gap:8px}input[type=checkbox]{accent-color:var(--primary-color);width:17px;height:17px}.actions{padding-top:20px;margin-top:24px;border-top:1px solid var(--divider-color)}.notice{padding:12px 16px;margin-bottom:16px;border-radius:10px;background:color-mix(in srgb,var(--primary-color) 10%,var(--card-background-color));color:var(--primary-text-color)}.empty-state{display:grid;justify-items:center;gap:10px;padding:48px 20px;color:var(--secondary-text-color);text-align:center}.empty-state ha-icon{--mdc-icon-size: 34px;color:var(--primary-color)}small{color:var(--secondary-text-color)}@media(max-width:700px){main{padding:24px 16px 48px}header{align-items:flex-start;flex-direction:column;gap:20px}.header-actions{width:100%}.tabs{flex-wrap:nowrap;overflow-x:auto}.tabs button{flex:1 0 auto;padding-inline:10px}article{padding:16px}.cardhead{gap:8px}.cardhead h2{font-size:1rem}.cardhead button{flex:0 0 auto}.record-description{margin-left:0}.field{grid-template-columns:minmax(0,1fr);gap:7px}.field-actions{justify-content:flex-start}.editor{padding:16px}}@media(max-width:400px){main{padding-inline:12px}.heading-icon{width:44px;height:44px}.heading h1{font-size:1.35rem}.header-actions button{flex:1 1 auto}.bar select{flex:1 1 100%}}';
const Ot = (r) => (t, e) => {
  e !== void 0 ? e.addInitializer(() => {
    customElements.define(r, t);
  }) : customElements.define(r, t);
};
const Nt = { attribute: !0, type: String, converter: M, reflect: !1, hasChanged: I }, Mt = (r = Nt, t, e) => {
  const { kind: i, metadata: s } = e;
  let a = globalThis.litPropertyMetadata.get(s);
  if (a === void 0 && globalThis.litPropertyMetadata.set(s, a = /* @__PURE__ */ new Map()), i === "setter" && ((r = Object.create(r)).wrapped = !0), a.set(e.name, r), i === "accessor") {
    const { name: o } = e;
    return { set(l) {
      const n = t.get.call(this);
      t.set.call(this, l), this.requestUpdate(o, n, r, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(o, void 0, r, l), l;
    } };
  }
  if (i === "setter") {
    const { name: o } = e;
    return function(l) {
      const n = this[o];
      t.call(this, l), this.requestUpdate(o, n, r, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function dt(r) {
  return (t, e) => typeof e == "object" ? Mt(r, t, e) : ((i, s, a) => {
    const o = s.hasOwnProperty(a);
    return s.constructor.createProperty(a, i), o ? Object.getOwnPropertyDescriptor(s, a) : void 0;
  })(r, t, e);
}
function f(r) {
  return dt({ ...r, state: !0, attribute: !1 });
}
function Lt(r, t) {
  const e = t.trim().toLocaleLowerCase();
  return !e || [r.name, r.description, ...r.fields.flatMap((i) => [i.key, ...i.sensitive ? [] : [i.value]])].some((i) => i.toLocaleLowerCase().includes(e));
}
function Tt(r, t, e) {
  return [...new Map(r.filter((i) => i.category === t).flatMap((i) => i.fields).map((i) => [i.key.trim().toLocaleLowerCase(), i.key.trim()])).values()].filter(Boolean).sort((i, s) => i.localeCompare(s, e));
}
var zt = Object.defineProperty, Ht = Object.getOwnPropertyDescriptor, v = (r, t, e, i) => {
  for (var s = i > 1 ? void 0 : i ? Ht(t, e) : t, a = r.length - 1, o; a >= 0; a--)
    (o = r[a]) && (s = (i ? o(t, e, s) : o(s)) || s);
  return i && s && zt(t, e, s), s;
};
const it = {
  en: { subtitle: "Your information, thoughtfully organized", person: "People", vehicle: "Vehicles", property: "Properties", new: "New record", search: "Search", manual: "Manual order", alpha: "Alphabetical", edit: "Edit", duplicate: "Duplicate", delete: "Delete", save: "Save", cancel: "Cancel", name: "Name", category: "Category", description: "Description", icon: "Icon", image: "Image URL", personEntity: "Person entity", none: "None", unavailable: "Unavailable", fields: "Fields", addField: "Add field", key: "Key", value: "Value", sensitive: "Sensitive", links: "Links", addLink: "Add link", url: "URL", up: "Move up", down: "Move down", remove: "Remove", copy: "Copy", show: "Show", hide: "Hide", export: "Export", loading: "Loading…", empty: "No records.", error: "Operation failed. Check the data and try again.", saved: "Saved.", discard: "Discard unsaved changes?", deleteConfirm: "Permanently delete this record? Type its name to confirm:", exportWarning: "The export contains sensitive information in plain text. Continue?", duplicateWarning: "This copy includes sensitive values. Review before saving.", remote: "Remote images are loaded by your browser.", reloaded: "Record changed elsewhere. Reload and try again." },
  pt: { subtitle: "Suas informações, organizadas em um só lugar", person: "Pessoas", vehicle: "Veículos", property: "Imóveis", new: "Novo registro", search: "Pesquisar", manual: "Ordem manual", alpha: "Alfabética", edit: "Editar", duplicate: "Duplicar", delete: "Excluir", save: "Salvar", cancel: "Cancelar", name: "Nome", category: "Categoria", description: "Descrição", icon: "Ícone", image: "URL da imagem", personEntity: "Pessoa vinculada", none: "Nenhuma", unavailable: "Indisponível", fields: "Campos", addField: "Adicionar campo", key: "Chave", value: "Valor", sensitive: "Sensível", links: "Links", addLink: "Adicionar link", url: "URL", up: "Mover para cima", down: "Mover para baixo", remove: "Remover", copy: "Copiar", show: "Mostrar", hide: "Ocultar", export: "Exportar", loading: "Carregando…", empty: "Nenhum registro.", error: "Não foi possível concluir. Confira os dados e tente novamente.", saved: "Salvo.", discard: "Descartar alterações não salvas?", deleteConfirm: "Excluir permanentemente? Digite o nome do registro para confirmar:", exportWarning: "A exportação contém dados sensíveis em texto puro. Continuar?", duplicateWarning: "Esta cópia inclui valores sensíveis. Revise antes de salvar.", remote: "Imagens remotas são carregadas pelo navegador.", reloaded: "O registro foi alterado em outra sessão. Recarregue e tente novamente." }
}, jt = (r) => ({ name: "", category: r, description: "", icon: null, image_url: null, person_entity_id: null, fields: [] });
let g = class extends C {
  constructor() {
    super(...arguments), this.records = [], this.category = "person", this.sort = "manual", this.search = "", this.expanded = [], this.revealed = [], this.editReveal = [], this.draft = null, this.duplicate = !1, this.notice = "", this.loading = !0, this.initialized = !1, this.initialDraft = null, this.beforeUnload = (r) => {
      this.isDirty() && (r.preventDefault(), r.returnValue = "");
    }, this.guardNavigation = (r) => {
      if (!this.isDirty() || r.defaultPrevented || r.button !== 0 || r.ctrlKey || r.metaKey || r.shiftKey || r.altKey) return;
      const t = r.composedPath().find((i) => i instanceof HTMLAnchorElement && i.hasAttribute("href"));
      if (!t || t.target && t.target !== "_self" || t.hasAttribute("download")) return;
      const e = new URL(t.href, window.location.href);
      e.origin !== window.location.origin || e.href === window.location.href || confirm(this.t("discard")) || (r.preventDefault(), r.stopImmediatePropagation());
    };
  }
  isDirty() {
    return this.draft !== null && JSON.stringify(this.draft) !== this.initialDraft;
  }
  t(r) {
    return (this.hass?.language?.toLowerCase().startsWith("pt") ? it.pt : it.en)[r] || r;
  }
  prefKey() {
    return `personal_registry:${this.hass.user.id}`;
  }
  updated() {
    if (this.hass && !this.initialized) {
      this.initialized = !0;
      try {
        const r = JSON.parse(localStorage.getItem(this.prefKey()) || "{}");
        ["person", "vehicle", "property"].includes(r.category) && (this.category = r.category), ["manual", "alpha"].includes(r.sort) && (this.sort = r.sort), Array.isArray(r.expanded) && (this.expanded = r.expanded.filter((t) => typeof t == "string"));
      } catch {
      }
      this.load();
    }
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("beforeunload", this.beforeUnload), window.addEventListener("click", this.guardNavigation, !0), this.initialized && this.load();
  }
  disconnectedCallback() {
    window.removeEventListener("beforeunload", this.beforeUnload), window.removeEventListener("click", this.guardNavigation, !0), super.disconnectedCallback(), this.revealed = [], this.editReveal = [];
  }
  prefs() {
    localStorage.setItem(this.prefKey(), JSON.stringify({ category: this.category, sort: this.sort, expanded: this.expanded }));
  }
  async call(r, t = {}) {
    return this.hass.callWS({ type: `personal_registry/${r}`, ...t });
  }
  async load() {
    try {
      this.records = (await this.call("list")).records, this.loading = !1;
    } catch {
      this.notice = this.t("error"), this.loading = !1;
    }
  }
  async action(r) {
    try {
      await r(), this.notice = this.t("saved");
    } catch (t) {
      this.notice = t?.code === "conflict" ? this.t("reloaded") : this.t("error");
    }
  }
  updateDraft(r) {
    this.draft && (r(this.draft), this.requestUpdate());
  }
  move(r, t, e) {
    const i = t + e;
    i < 0 || i >= r.length || ([r[t], r[i]] = [r[i], r[t]], this.editReveal = [], this.requestUpdate());
  }
  edit(r, t = !1) {
    this.isDirty() && !confirm(this.t("discard")) || (this.duplicate = t, this.editReveal = [], this.draft = r ? structuredClone(r) : jt(this.category), t && this.draft && (this.draft.name += this.hass.language?.startsWith("pt") ? " (cópia)" : " (copy)", delete this.draft.id, delete this.draft.updated_at, this.draft.person_entity_id = null, this.draft.fields.forEach((e) => {
      delete e.id, e.links.forEach((i) => delete i.id);
    })), this.initialDraft = JSON.stringify(this.draft));
  }
  close() {
    (!this.isDirty() || confirm(this.t("discard"))) && (this.draft = null, this.initialDraft = null, this.editReveal = []);
  }
  async save() {
    if (!this.draft) return;
    const r = this.draft;
    await this.action(async () => {
      r.id ? await this.call("update", { record_id: r.id, expected_updated_at: r.updated_at, record: r }) : await this.call("create", { record: r }), this.draft = null, this.initialDraft = null, this.editReveal = [], await this.load();
    });
  }
  toggle(r) {
    this.expanded.includes(r) ? (this.expanded = this.expanded.filter((t) => t !== r), this.revealed = []) : this.expanded = [...this.expanded, r], this.prefs();
  }
  async reorder(r, t) {
    const e = this.visible(), i = e.findIndex((a) => a.id === r), s = i + t;
    s < 0 || s >= e.length || ([e[i], e[s]] = [e[s], e[i]], await this.action(async () => {
      await this.call("reorder", { category: this.category, record_ids: e.map((a) => a.id) }), await this.load();
    }));
  }
  visible() {
    let r = this.records.filter((e) => e.category === this.category);
    const t = this.search.trim().toLocaleLowerCase();
    return t && (r = r.filter((e) => Lt(e, t))), r.sort((e, i) => this.sort === "alpha" ? e.name.localeCompare(i.name, this.hass.language) || String(e.id).localeCompare(String(i.id)) : (e.order || 0) - (i.order || 0));
  }
  async exportData() {
    confirm(this.t("exportWarning")) && await this.action(async () => {
      const r = await this.call("export"), t = new Blob([JSON.stringify(r, null, 2)], { type: "application/json" }), e = document.createElement("a");
      e.href = URL.createObjectURL(t), e.download = `personal_registry_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, e.click(), URL.revokeObjectURL(e.href);
    });
  }
  render() {
    return this.hass ? c`<main><header><div class="heading"><span class="heading-icon"><ha-icon icon="mdi:card-account-details-outline"></ha-icon></span><div><h1>Personal Registry</h1><p>${this.t("subtitle")}</p></div></div><div class="header-actions"><button class="primary" @click=${() => this.edit()}><ha-icon icon="mdi:plus"></ha-icon>${this.t("new")}</button><button @click=${this.exportData}><ha-icon icon="mdi:export-variant"></ha-icon>${this.t("export")}</button></div></header>${this.notice ? c`<div class="notice" role="status">${this.notice}</div>` : d}${this.draft ? this.editor() : c`<nav class="tabs">${["person", "vehicle", "property"].map((r) => c`<button aria-selected=${this.category === r} @click=${() => {
      this.category = r, this.search = "", this.revealed = [], this.prefs();
    }}><ha-icon icon=${r === "person" ? "mdi:account-outline" : r === "vehicle" ? "mdi:car-outline" : "mdi:home-outline"}></ha-icon>${this.t(r)} <span class="count">${this.records.filter((t) => t.category === r).length}</span></button>`)}</nav><div class="bar"><div class="search-box"><ha-icon icon="mdi:magnify"></ha-icon><input aria-label=${this.t("search")} placeholder=${this.t("search")} .value=${this.search} @input=${(r) => this.search = r.target.value}></div><select aria-label=${this.t("manual")} .value=${this.sort} @change=${(r) => {
      this.sort = r.target.value, this.prefs();
    }}><option value="manual">${this.t("manual")}</option><option value="alpha">${this.t("alpha")}</option></select></div>${this.loading ? this.t("loading") : this.visible().length ? this.visible().map((r, t) => this.card(r, t)) : c`<div class="empty-state"><ha-icon icon="mdi:card-search-outline"></ha-icon><span>${this.t("empty")}</span></div>`}`}</main>` : d;
  }
  card(r, t) {
    const e = r.id, i = this.expanded.includes(e), s = r.person_entity_id ? this.hass.states[r.person_entity_id] : null, a = r.image_url || s?.attributes.entity_picture;
    return c`<article><div class="cardhead">${a ? c`<img class="avatar" src=${a} alt="">` : c`<span class="record-icon"><ha-icon icon=${r.icon || "mdi:card-account-details-outline"}></ha-icon></span>`}<div class="record-title"><h2>${r.name}</h2></div>${!this.search && this.sort === "manual" ? c`<button class="icon-button" aria-label=${this.t("up")} ?disabled=${t === 0} @click=${() => this.reorder(e, -1)}>↑</button><button class="icon-button" aria-label=${this.t("down")} ?disabled=${t === this.visible().length - 1} @click=${() => this.reorder(e, 1)}>↓</button>` : d}<button @click=${() => this.edit(r)}>${this.t("edit")}</button><button @click=${() => this.edit(r, !0)}>${this.t("duplicate")}</button><button @click=${() => {
      prompt(this.t("deleteConfirm")) === r.name && this.action(async () => {
        await this.call("delete", { record_id: e, expected_updated_at: r.updated_at }), await this.load();
      });
    }}>${this.t("delete")}</button><button class="icon-button" aria-expanded=${i} aria-label=${i ? this.t("hide") : this.t("show")} @click=${() => this.toggle(e)}>${i ? "⌃" : "⌄"}</button></div>${r.description ? c`<p class="record-description">${r.description}</p>` : d}${r.person_entity_id && !s ? c`<small>${this.t("unavailable")}: ${r.person_entity_id}</small>` : d}${i ? c`<div class="fields">${r.fields.map((o) => {
      const l = !o.sensitive || this.revealed.includes(o.id);
      return c`<div class="field"><strong>${o.key}</strong><div><div class="value">${l ? o.value : "••••••••"}</div>${l ? c`<div class="links">${o.links.map((n) => c`<a href=${n.url} target="_blank" rel="noopener noreferrer">${n.name} ↗</a>`)}</div>` : d}</div><div class="field-actions">${o.sensitive ? c`<button @click=${() => this.revealed = l ? this.revealed.filter((n) => n !== o.id) : [...this.revealed, o.id]}>${this.t(l ? "hide" : "show")}</button>` : d}<button ?disabled=${!l} @click=${() => navigator.clipboard.writeText(o.value)}>${this.t("copy")}</button></div></div>`;
    })}</div>` : d}</article>`;
  }
  editor() {
    const r = this.draft, t = Tt(this.records, r.category, this.hass.language);
    return c`<section class="editor"><h2>${this.t(r.id ? "edit" : "new")}</h2>${this.duplicate ? c`<p>${this.t("duplicateWarning")}</p>` : d}<form @submit=${(e) => {
      e.preventDefault(), this.save();
    }}><div class="row"><label>${this.t("name")}<input required .value=${r.name} @input=${(e) => this.updateDraft((i) => i.name = e.target.value)}></label><label>${this.t("category")}<select .value=${r.category} @change=${(e) => this.updateDraft((i) => {
      i.category = e.target.value, i.category !== "person" && (i.person_entity_id = null);
    })}>${["person", "vehicle", "property"].map((e) => c`<option value=${e}>${this.t(e)}</option>`)}</select></label></div><label>${this.t("description")}<textarea .value=${r.description} @input=${(e) => this.updateDraft((i) => i.description = e.target.value)}></textarea></label><div class="row"><label>${this.t("icon")}<input .value=${r.icon || ""} @input=${(e) => this.updateDraft((i) => i.icon = e.target.value || null)}></label><label>${this.t("image")}<input .value=${r.image_url || ""} @input=${(e) => this.updateDraft((i) => i.image_url = e.target.value || null)}><small>${this.t("remote")}</small></label></div>${r.category === "person" ? c`<label>${this.t("personEntity")}<select .value=${r.person_entity_id || ""} @change=${(e) => this.updateDraft((i) => {
      i.person_entity_id = e.target.value || null, !i.name && i.person_entity_id && (i.name = this.hass.states[i.person_entity_id]?.attributes.friendly_name || "");
    })}><option value="">${this.t("none")}</option>${r.person_entity_id && !this.hass.states[r.person_entity_id] ? c`<option value=${r.person_entity_id}>${this.t("unavailable")}: ${r.person_entity_id}</option>` : d}${Object.keys(this.hass.states).filter((e) => e.startsWith("person.")).sort().map((e) => c`<option value=${e}>${this.hass.states[e].attributes.friendly_name || e}</option>`)}</select></label>` : d}<h3>${this.t("fields")}</h3><datalist id="keys">${t.map((e) => c`<option value=${e}></option>`)}</datalist>${r.fields.map((e, i) => c`<div class="group"><div class="row"><label>${this.t("key")}<input list="keys" required .value=${e.key} @input=${(s) => this.updateDraft(() => e.key = s.target.value)}></label><button type="button" aria-label=${this.t("up")} @click=${() => this.move(r.fields, i, -1)}>↑</button><button type="button" aria-label=${this.t("down")} @click=${() => this.move(r.fields, i, 1)}>↓</button><button type="button" @click=${() => this.updateDraft(() => (r.fields.splice(i, 1), this.editReveal = []))}>${this.t("remove")}</button></div><label class="check"><input type="checkbox" .checked=${e.sensitive} @change=${(s) => this.updateDraft(() => e.sensitive = s.target.checked)}> ${this.t("sensitive")}</label>${e.sensitive && !this.editReveal.includes(i) ? c`<div>•••••••• <button type="button" @click=${() => this.editReveal = [...this.editReveal, i]}>${this.t("show")}</button></div>` : c`<label>${this.t("value")}<textarea .value=${e.value} @input=${(s) => this.updateDraft(() => e.value = s.target.value)}></textarea></label>${e.sensitive ? c`<button type="button" @click=${() => this.editReveal = this.editReveal.filter((s) => s !== i)}>${this.t("hide")}</button>` : d}`}${!e.sensitive || this.editReveal.includes(i) ? c`<h4>${this.t("links")}</h4>${e.links.map((s, a) => c`<div class="row"><label>${this.t("name")}<input required .value=${s.name} @input=${(o) => this.updateDraft(() => s.name = o.target.value)}></label><label>${this.t("url")}<input required type="url" .value=${s.url} @input=${(o) => this.updateDraft(() => s.url = o.target.value)}></label><button type="button" aria-label=${this.t("up")} @click=${() => this.move(e.links, a, -1)}>↑</button><button type="button" aria-label=${this.t("down")} @click=${() => this.move(e.links, a, 1)}>↓</button><button type="button" @click=${() => this.updateDraft(() => e.links.splice(a, 1))}>${this.t("remove")}</button></div>`)}<button type="button" @click=${() => this.updateDraft(() => e.links.push({ name: "", url: "" }))}>${this.t("addLink")}</button>` : d}</div>`)}<button type="button" @click=${() => this.updateDraft(() => r.fields.push({ key: "", value: "", sensitive: !1, links: [] }))}>${this.t("addField")}</button><div class="actions"><button class="primary" type="submit">${this.t("save")}</button><button type="button" @click=${this.close}>${this.t("cancel")}</button></div></form></section>`;
  }
};
g.styles = st(Ut);
v([
  dt({ attribute: !1 })
], g.prototype, "hass", 2);
v([
  f()
], g.prototype, "records", 2);
v([
  f()
], g.prototype, "category", 2);
v([
  f()
], g.prototype, "sort", 2);
v([
  f()
], g.prototype, "search", 2);
v([
  f()
], g.prototype, "expanded", 2);
v([
  f()
], g.prototype, "revealed", 2);
v([
  f()
], g.prototype, "editReveal", 2);
v([
  f()
], g.prototype, "draft", 2);
v([
  f()
], g.prototype, "duplicate", 2);
v([
  f()
], g.prototype, "notice", 2);
v([
  f()
], g.prototype, "loading", 2);
g = v([
  Ot("personal-registry-panel")
], g);
export {
  g as RegistryPanel
};
