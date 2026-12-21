import { r as y, n as g, a as l, i as v, b as i, A as h, t as f } from "./state.js";
const m = ":host{display:block;color:var(--primary-text-color)}ha-card{overflow:hidden;background:var(--card-background-color);color:var(--primary-text-color)}.content{padding:16px}.header{display:flex;gap:16px;align-items:flex-start}.media{display:grid;place-items:center;flex:0 0 88px;width:88px;height:88px;overflow:hidden;border-radius:var(--ha-card-border-radius, 12px);background:var(--secondary-background-color, var(--primary-background-color));color:var(--primary-color)}.media img{display:block;width:100%;height:100%;object-fit:cover}.media ha-icon{--mdc-icon-size: 40px}.heading{min-width:0}h1{margin:0;font-size:1.25rem;line-height:1.3;overflow-wrap:anywhere}p{margin:8px 0 0;color:var(--secondary-text-color);line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere}dl{margin:18px 0 0}.field{display:grid;grid-template-columns:minmax(90px,30%) minmax(0,1fr);gap:14px;padding:12px 0;border-top:1px solid var(--divider-color)}dt{color:var(--secondary-text-color);font-size:.875rem;font-weight:600;overflow-wrap:anywhere}dd{min-width:0;margin:0;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.45}.field-value{display:flex;align-items:flex-start;gap:8px}.field-value>span{min-width:0;flex:1}.copy-button{flex:none;min-width:32px;min-height:30px;padding:4px 7px;border:1px solid var(--divider-color);border-radius:6px;background:var(--card-background-color);color:var(--secondary-text-color);cursor:pointer;font:inherit;line-height:1}.copy-button:hover{border-color:var(--primary-color);color:var(--primary-color)}.copy-button:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}.links{display:flex;gap:10px;flex-wrap:wrap;margin-top:6px}a{color:var(--primary-color);overflow-wrap:anywhere}.status{padding:24px 16px;color:var(--secondary-text-color);text-align:center}.error{color:var(--error-color, var(--primary-color))}.editor{display:flex;flex-direction:column;gap:8px;padding:8px 0}label{color:var(--primary-text-color);font-weight:500}select{min-height:42px;padding:8px 10px;border:1px solid var(--divider-color);border-radius:var(--ha-card-border-radius, 8px);background:var(--card-background-color);color:var(--primary-text-color);font:inherit}select:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}@media(max-width:420px){.field{grid-template-columns:1fr;gap:5px}}";
var b = Object.defineProperty, w = Object.getOwnPropertyDescriptor, t = (r, e, o, n) => {
  for (var a = n > 1 ? void 0 : n ? w(e, o) : e, c = r.length - 1, p; c >= 0; c--)
    (p = r[c]) && (a = (n ? p(e, o, a) : p(a)) || a);
  return n && a && b(e, o, a), a;
};
const u = {
  en: { select: "Select a record", record: "Record", loading: "Loading…", empty: "No record selected.", unavailable: "Record unavailable.", error: "Unable to load this record.", copy: "Copy", copied: "Copied" },
  pt: { select: "Selecione um registro", record: "Registro", loading: "Carregando…", empty: "Nenhum registro selecionado.", unavailable: "Registro indisponível.", error: "Não foi possível carregar este registro.", copy: "Copiar", copied: "Copiado" }
}, x = (r) => r?.language?.toLowerCase().startsWith("pt") ? u.pt : u.en;
let s = class extends v {
  constructor() {
    super(...arguments), this.config = { type: "custom:personal-registry-card" }, this.record = null, this.loading = !1, this.error = !1, this.copiedField = null;
  }
  static getConfigElement() {
    return document.createElement("personal-registry-card-editor");
  }
  static getStubConfig() {
    return { type: "custom:personal-registry-card" };
  }
  setConfig(r) {
    if (!r || r.type !== "custom:personal-registry-card") throw new Error("Invalid Personal Registry card configuration");
    this.config = { ...r }, this.record = null, this.lastRecordId = void 0, this.isConnected && this.load();
  }
  getCardSize() {
    return 3;
  }
  updated() {
    this.hass && this.config.record_id !== this.lastRecordId && this.load();
  }
  async load() {
    if (this.lastRecordId = this.config.record_id, this.error = !1, !this.config.record_id) {
      this.record = null;
      return;
    }
    this.loading = !0;
    try {
      const r = await this.hass.callWS({ type: "personal_registry/list" });
      this.record = r.records.find((e) => e.id === this.config.record_id) ?? null;
    } catch {
      this.error = !0, this.record = null;
    } finally {
      this.loading = !1;
    }
  }
  renderImage(r) {
    const e = r.person_entity_id ? this.hass.states?.[r.person_entity_id]?.attributes.entity_picture : void 0, o = r.image_url || e;
    return o ? i`<img src=${o} alt="" loading="lazy" />` : i`<ha-icon icon=${r.icon || (r.category === "person" ? "mdi:account" : r.category === "vehicle" ? "mdi:car" : "mdi:home")}></ha-icon>`;
  }
  async copyField(r, e) {
    try {
      await navigator.clipboard.writeText(r.value), this.copiedField = e, window.setTimeout(() => {
        this.copiedField === e && (this.copiedField = null);
      }, 1600);
    } catch {
      this.copiedField = null;
    }
  }
  render() {
    const r = x(this.hass);
    if (this.loading) return i`<ha-card><div class="status" role="status">${r.loading}</div></ha-card>`;
    if (this.error) return i`<ha-card><div class="status error" role="alert">${r.error}</div></ha-card>`;
    if (!this.record) return i`<ha-card><div class="status">${this.config.record_id ? r.unavailable : r.empty}</div></ha-card>`;
    const e = this.record.fields.filter((o) => !o.sensitive);
    return i`
      <ha-card>
        <div class="content">
          <div class="header">
            <div class="media">${this.renderImage(this.record)}</div>
            <div class="heading">
              <h1>${this.config.name || this.record.name}</h1>
              ${this.record.description ? i`<p>${this.record.description}</p>` : h}
            </div>
          </div>
          ${e.length ? i`<dl>${e.map((o, n) => {
      const a = o.id || String(n), c = this.copiedField === a;
      return i`<div class="field"><dt>${o.key}</dt><dd><div class="field-value"><span>${o.value || "—"}</span><button class="copy-button" type="button" aria-label=${`${c ? r.copied : r.copy}: ${o.key}`} title=${c ? r.copied : r.copy} @click=${() => this.copyField(o, a)}>${c ? "✓" : "⧉"}</button></div>${o.links.length ? i`<span class="links">${o.links.map((p) => i`<a href=${p.url} target="_blank" rel="noopener noreferrer">${p.name}</a>`)}</span>` : h}</dd></div>`;
    })}</dl>` : h}
        </div>
      </ha-card>
    `;
  }
};
s.styles = y(m);
t([
  g({ attribute: !1 })
], s.prototype, "hass", 2);
t([
  l()
], s.prototype, "config", 2);
t([
  l()
], s.prototype, "record", 2);
t([
  l()
], s.prototype, "loading", 2);
t([
  l()
], s.prototype, "error", 2);
t([
  l()
], s.prototype, "copiedField", 2);
s = t([
  f("personal-registry-card")
], s);
let d = class extends v {
  constructor() {
    super(...arguments), this.config = { type: "custom:personal-registry-card" }, this.records = [], this.loading = !0, this.error = !1, this.loaded = !1;
  }
  setConfig(r) {
    this.config = { ...r };
  }
  updated() {
    this.hass && !this.loaded && (this.loaded = !0, this.load());
  }
  async load() {
    try {
      this.records = (await this.hass.callWS({ type: "personal_registry/list" })).records;
    } catch {
      this.error = !0;
    } finally {
      this.loading = !1;
    }
  }
  change(r) {
    const e = r.target.value || void 0;
    this.config = { ...this.config, ...e ? { record_id: e } : {} }, e || delete this.config.record_id, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: !0, composed: !0 }));
  }
  render() {
    const r = x(this.hass);
    return i`<div class="editor">
      <label for="record">${r.record}</label>
      <select id="record" @change=${this.change} .value=${this.config.record_id || ""} ?disabled=${this.loading || this.error}>
        <option value="">${this.loading ? r.loading : this.error ? r.error : r.select}</option>
        ${this.records.map((e) => i`<option value=${e.id}>${e.name}</option>`)}</select>
    </div>`;
  }
};
d.styles = y(m);
t([
  g({ attribute: !1 })
], d.prototype, "hass", 2);
t([
  g({ attribute: !1 })
], d.prototype, "config", 2);
t([
  l()
], d.prototype, "records", 2);
t([
  l()
], d.prototype, "loading", 2);
t([
  l()
], d.prototype, "error", 2);
d = t([
  f("personal-registry-card-editor")
], d);
window.customCards = window.customCards || [];
window.customCards.push({ type: "personal-registry-card", name: "Personal Registry card", description: "Displays one Personal Registry record.", preview: !0 });
export {
  s as PersonalRegistryCard,
  d as PersonalRegistryCardEditor
};
