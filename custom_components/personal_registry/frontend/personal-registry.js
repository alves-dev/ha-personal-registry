import { r as g, n as b, a as p, i as m, A as d, b as o, t as y } from "./state.js";
const f = ':host{display:block;min-height:100%;color:var(--primary-text-color);background:var(--primary-background-color);font-family:var(--paper-font-body1_-_font-family, Roboto, sans-serif);--registry-radius: var(--ha-card-border-radius, 16px);--registry-border: var(--ha-card-border-color, var(--divider-color))}*,*:before,*:after{box-sizing:border-box}main{max-width:1160px;margin:0 auto;padding:40px 32px 64px}header{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-bottom:30px}.heading{display:flex;align-items:center;gap:16px;min-width:0}.heading-icon,.record-icon{display:grid;place-items:center;flex:none;color:var(--primary-color);background:color-mix(in srgb,var(--primary-color) 12%,var(--card-background-color))}.heading-icon{width:52px;height:52px;border-radius:16px;--mdc-icon-size: 27px}.heading h1{margin:0;font-size:clamp(1.5rem,3vw,2rem);line-height:1.15;font-weight:700;letter-spacing:-.035em}.heading p{margin:6px 0 0;color:var(--secondary-text-color);font-size:.9rem}.header-actions,.bar,.tabs,.row,.actions,.cardhead,.field-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}button,input,select,textarea{font:inherit;color:var(--primary-text-color)}button{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:40px;padding:9px 14px;border:1px solid var(--registry-border);border-radius:10px;background:var(--card-background-color);cursor:pointer;font-size:.875rem;font-weight:600;line-height:1.2;transition:background-color .15s,border-color .15s,color .15s}button:hover:not(:disabled){border-color:var(--primary-color);color:var(--primary-color);background:color-mix(in srgb,var(--primary-color) 6%,var(--card-background-color))}button:disabled{opacity:.38;cursor:default}button.primary{background:var(--primary-color);color:var(--text-primary-color, white);border-color:var(--primary-color)}button.primary:hover:not(:disabled){background:var(--dark-primary-color, var(--primary-color));color:var(--text-primary-color, white)}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}button ha-icon{--mdc-icon-size: 18px}.tabs{gap:4px;border-bottom:1px solid var(--divider-color)}.tabs button{position:relative;gap:9px;padding:13px 16px 15px;min-height:48px;color:var(--secondary-text-color);background:transparent;border:0;border-radius:0}.tabs button:hover:not(:disabled){background:transparent;color:var(--primary-color)}.tabs button[aria-selected=true]{color:var(--primary-color)}.tabs button[aria-selected=true]:after{content:"";position:absolute;height:3px;bottom:-1px;left:12px;right:12px;border-radius:3px 3px 0 0;background:var(--primary-color)}.count{min-width:22px;padding:2px 7px;border-radius:999px;background:var(--secondary-background-color, var(--primary-background-color));color:var(--secondary-text-color);font-size:.75rem;text-align:center}.tabs [aria-selected=true] .count{background:color-mix(in srgb,var(--primary-color) 15%,var(--card-background-color));color:var(--primary-color)}.bar{margin:22px 0;gap:12px}.search-box{display:flex;align-items:center;flex:1 1 240px;min-width:0;padding:0 13px;border:1px solid var(--registry-border);border-radius:10px;background:var(--card-background-color);color:var(--secondary-text-color)}.search-box:focus-within{border-color:var(--primary-color)}.search-box ha-icon{--mdc-icon-size: 20px;flex:none}input:not([type=checkbox]),select,textarea{min-width:0;min-height:42px;padding:10px 12px;border:1px solid var(--registry-border);border-radius:10px;background:var(--card-background-color)}.search-box input{flex:1;width:100%;border:0;background:transparent;outline:none}.search-box input:focus-visible{outline:none}select{cursor:pointer}article,section.editor,.empty-state{background:var(--card-background-color);border:1px solid var(--registry-border);border-radius:var(--registry-radius);box-shadow:var(--ha-card-box-shadow, none)}article{padding:20px 22px;margin:12px 0}.cardhead{gap:10px}.record-icon,.avatar{width:46px;height:46px;border-radius:14px;object-fit:cover}.record-title{flex:1 1 150px;min-width:0}.cardhead h2{margin:0;overflow-wrap:anywhere;font-size:1.05rem;line-height:1.3;font-weight:650}.cardhead button{min-height:36px;padding:7px 11px}.cardhead button.icon-button{width:36px;padding:0}.record-description{margin:10px 0 0 56px;color:var(--secondary-text-color);line-height:1.5;overflow-wrap:anywhere}.field{display:grid;grid-template-columns:minmax(120px,23%) minmax(0,1fr) auto;gap:16px;align-items:start;padding:16px 0;border-top:1px solid var(--divider-color)}.fields{margin-top:18px}.field strong{color:var(--secondary-text-color);font-size:.875rem;font-weight:600;overflow-wrap:anywhere}.field-actions{justify-content:flex-end}.field-actions button{min-height:34px;padding:6px 10px}.value{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.55}.links{display:flex;gap:12px;flex-wrap:wrap;margin-top:6px}.links:empty{display:none}a{color:var(--primary-color);overflow-wrap:anywhere;text-decoration:none}a:hover{text-decoration:underline}.editor{padding:24px;margin:16px 0}.editor h2{margin:0 0 20px;font-size:1.25rem}.editor h3{margin:28px 0 12px}.editor h4{margin:18px 0 8px;color:var(--secondary-text-color)}label{display:flex;flex-direction:column;gap:7px;margin:10px 0;flex:1 1 150px;min-width:0;color:var(--secondary-text-color);font-size:.875rem;font-weight:600}textarea{min-height:85px;resize:vertical}.group{border:1px solid var(--divider-color);border-radius:12px;padding:16px;margin:12px 0}label.check{display:flex;flex-direction:row;align-items:center;gap:8px}input[type=checkbox]{accent-color:var(--primary-color);width:17px;height:17px}.actions{padding-top:20px;margin-top:24px;border-top:1px solid var(--divider-color)}.notice{padding:12px 16px;margin-bottom:16px;border-radius:10px;background:color-mix(in srgb,var(--primary-color) 10%,var(--card-background-color));color:var(--primary-text-color)}.empty-state{display:grid;justify-items:center;gap:10px;padding:48px 20px;color:var(--secondary-text-color);text-align:center}.empty-state ha-icon{--mdc-icon-size: 34px;color:var(--primary-color)}small{color:var(--secondary-text-color)}@media(max-width:700px){main{padding:24px 16px 48px}header{align-items:flex-start;flex-direction:column;gap:20px}.header-actions{width:100%}.tabs{flex-wrap:nowrap;overflow-x:auto}.tabs button{flex:1 0 auto;padding-inline:10px}article{padding:16px}.cardhead{gap:8px}.cardhead h2{font-size:1rem}.cardhead button{flex:0 0 auto}.record-description{margin-left:0}.field{grid-template-columns:minmax(0,1fr);gap:7px}.field-actions{justify-content:flex-start}.editor{padding:16px}}@media(max-width:400px){main{padding-inline:12px}.heading-icon{width:44px;height:44px}.heading h1{font-size:1.35rem}.header-actions button{flex:1 1 auto}.bar select{flex:1 1 100%}}';
function x(t, a) {
  const e = a.trim().toLocaleLowerCase();
  return !e || [t.name, t.description, ...t.fields.flatMap((i) => [i.key, ...i.sensitive ? [] : [i.value]])].some((i) => i.toLocaleLowerCase().includes(e));
}
function $(t, a, e) {
  return [...new Map(t.filter((i) => i.category === a).flatMap((i) => i.fields).map((i) => [i.key.trim().toLocaleLowerCase(), i.key.trim()])).values()].filter(Boolean).sort((i, r) => i.localeCompare(r, e));
}
var w = Object.defineProperty, k = Object.getOwnPropertyDescriptor, c = (t, a, e, i) => {
  for (var r = i > 1 ? void 0 : i ? k(a, e) : a, l = t.length - 1, s; l >= 0; l--)
    (s = t[l]) && (r = (i ? s(a, e, r) : s(r)) || r);
  return i && r && w(a, e, r), r;
};
const v = {
  en: { subtitle: "Your information, thoughtfully organized", person: "People", vehicle: "Vehicles", property: "Properties", new: "New record", search: "Search", manual: "Manual order", alpha: "Alphabetical", edit: "Edit", duplicate: "Duplicate", delete: "Delete", save: "Save", cancel: "Cancel", name: "Name", category: "Category", description: "Description", icon: "Icon", image: "Image URL", personEntity: "Person entity", none: "None", unavailable: "Unavailable", fields: "Fields", addField: "Add field", key: "Key", value: "Value", sensitive: "Sensitive", links: "Links", addLink: "Add link", url: "URL", up: "Move up", down: "Move down", remove: "Remove", copy: "Copy", show: "Show", hide: "Hide", export: "Export", loading: "Loading…", empty: "No records.", error: "Operation failed. Check the data and try again.", saved: "Saved.", discard: "Discard unsaved changes?", deleteConfirm: "Permanently delete this record? Type its name to confirm:", exportWarning: "The export contains sensitive information in plain text. Continue?", duplicateWarning: "This copy includes sensitive values. Review before saving.", remote: "Remote images are loaded by your browser.", reloaded: "Record changed elsewhere. Reload and try again." },
  pt: { subtitle: "Suas informações, organizadas em um só lugar", person: "Pessoas", vehicle: "Veículos", property: "Imóveis", new: "Novo registro", search: "Pesquisar", manual: "Ordem manual", alpha: "Alfabética", edit: "Editar", duplicate: "Duplicar", delete: "Excluir", save: "Salvar", cancel: "Cancelar", name: "Nome", category: "Categoria", description: "Descrição", icon: "Ícone", image: "URL da imagem", personEntity: "Pessoa vinculada", none: "Nenhuma", unavailable: "Indisponível", fields: "Campos", addField: "Adicionar campo", key: "Chave", value: "Valor", sensitive: "Sensível", links: "Links", addLink: "Adicionar link", url: "URL", up: "Mover para cima", down: "Mover para baixo", remove: "Remover", copy: "Copiar", show: "Mostrar", hide: "Ocultar", export: "Exportar", loading: "Carregando…", empty: "Nenhum registro.", error: "Não foi possível concluir. Confira os dados e tente novamente.", saved: "Salvo.", discard: "Descartar alterações não salvas?", deleteConfirm: "Excluir permanentemente? Digite o nome do registro para confirmar:", exportWarning: "A exportação contém dados sensíveis em texto puro. Continuar?", duplicateWarning: "Esta cópia inclui valores sensíveis. Revise antes de salvar.", remote: "Imagens remotas são carregadas pelo navegador.", reloaded: "O registro foi alterado em outra sessão. Recarregue e tente novamente." }
}, _ = (t) => ({ name: "", category: t, description: "", icon: null, image_url: null, person_entity_id: null, fields: [] });
let n = class extends m {
  constructor() {
    super(...arguments), this.records = [], this.category = "person", this.sort = "manual", this.search = "", this.expanded = [], this.revealed = [], this.editReveal = [], this.draft = null, this.duplicate = !1, this.notice = "", this.loading = !0, this.initialized = !1, this.initialDraft = null, this.beforeUnload = (t) => {
      this.isDirty() && (t.preventDefault(), t.returnValue = "");
    }, this.guardNavigation = (t) => {
      if (!this.isDirty() || t.defaultPrevented || t.button !== 0 || t.ctrlKey || t.metaKey || t.shiftKey || t.altKey) return;
      const a = t.composedPath().find((i) => i instanceof HTMLAnchorElement && i.hasAttribute("href"));
      if (!a || a.target && a.target !== "_self" || a.hasAttribute("download")) return;
      const e = new URL(a.href, window.location.href);
      e.origin !== window.location.origin || e.href === window.location.href || confirm(this.t("discard")) || (t.preventDefault(), t.stopImmediatePropagation());
    };
  }
  isDirty() {
    return this.draft !== null && JSON.stringify(this.draft) !== this.initialDraft;
  }
  t(t) {
    return (this.hass?.language?.toLowerCase().startsWith("pt") ? v.pt : v.en)[t] || t;
  }
  prefKey() {
    return `personal_registry:${this.hass.user.id}`;
  }
  updated() {
    if (this.hass && !this.initialized) {
      this.initialized = !0;
      try {
        const t = JSON.parse(localStorage.getItem(this.prefKey()) || "{}");
        ["person", "vehicle", "property"].includes(t.category) && (this.category = t.category), ["manual", "alpha"].includes(t.sort) && (this.sort = t.sort), Array.isArray(t.expanded) && (this.expanded = t.expanded.filter((a) => typeof a == "string"));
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
  async call(t, a = {}) {
    return this.hass.callWS({ type: `personal_registry/${t}`, ...a });
  }
  async load() {
    try {
      this.records = (await this.call("list")).records, this.loading = !1;
    } catch {
      this.notice = this.t("error"), this.loading = !1;
    }
  }
  async action(t) {
    try {
      await t(), this.notice = this.t("saved");
    } catch (a) {
      this.notice = a?.code === "conflict" ? this.t("reloaded") : this.t("error");
    }
  }
  updateDraft(t) {
    this.draft && (t(this.draft), this.requestUpdate());
  }
  move(t, a, e) {
    const i = a + e;
    i < 0 || i >= t.length || ([t[a], t[i]] = [t[i], t[a]], this.editReveal = [], this.requestUpdate());
  }
  edit(t, a = !1) {
    this.isDirty() && !confirm(this.t("discard")) || (this.duplicate = a, this.editReveal = [], this.draft = t ? structuredClone(t) : _(this.category), a && this.draft && (this.draft.name += this.hass.language?.startsWith("pt") ? " (cópia)" : " (copy)", delete this.draft.id, delete this.draft.updated_at, this.draft.person_entity_id = null, this.draft.fields.forEach((e) => {
      delete e.id, e.links.forEach((i) => delete i.id);
    })), this.initialDraft = JSON.stringify(this.draft));
  }
  close() {
    (!this.isDirty() || confirm(this.t("discard"))) && (this.draft = null, this.initialDraft = null, this.editReveal = []);
  }
  async save() {
    if (!this.draft) return;
    const t = this.draft;
    await this.action(async () => {
      t.id ? await this.call("update", { record_id: t.id, expected_updated_at: t.updated_at, record: t }) : await this.call("create", { record: t }), this.draft = null, this.initialDraft = null, this.editReveal = [], await this.load();
    });
  }
  toggle(t) {
    this.expanded.includes(t) ? (this.expanded = this.expanded.filter((a) => a !== t), this.revealed = []) : this.expanded = [...this.expanded, t], this.prefs();
  }
  async reorder(t, a) {
    const e = this.visible(), i = e.findIndex((l) => l.id === t), r = i + a;
    r < 0 || r >= e.length || ([e[i], e[r]] = [e[r], e[i]], await this.action(async () => {
      await this.call("reorder", { category: this.category, record_ids: e.map((l) => l.id) }), await this.load();
    }));
  }
  visible() {
    let t = this.records.filter((e) => e.category === this.category);
    const a = this.search.trim().toLocaleLowerCase();
    return a && (t = t.filter((e) => x(e, a))), t.sort((e, i) => this.sort === "alpha" ? e.name.localeCompare(i.name, this.hass.language) || String(e.id).localeCompare(String(i.id)) : (e.order || 0) - (i.order || 0));
  }
  async exportData() {
    confirm(this.t("exportWarning")) && await this.action(async () => {
      const t = await this.call("export"), a = new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }), e = document.createElement("a");
      e.href = URL.createObjectURL(a), e.download = `personal_registry_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, e.click(), URL.revokeObjectURL(e.href);
    });
  }
  render() {
    return this.hass ? o`<main><header><div class="heading"><span class="heading-icon"><ha-icon icon="mdi:card-account-details-outline"></ha-icon></span><div><h1>Personal Registry</h1><p>${this.t("subtitle")}</p></div></div><div class="header-actions"><button class="primary" @click=${() => this.edit()}><ha-icon icon="mdi:plus"></ha-icon>${this.t("new")}</button><button @click=${this.exportData}><ha-icon icon="mdi:export-variant"></ha-icon>${this.t("export")}</button></div></header>${this.notice ? o`<div class="notice" role="status">${this.notice}</div>` : d}${this.draft ? this.editor() : o`<nav class="tabs">${["person", "vehicle", "property"].map((t) => o`<button aria-selected=${this.category === t} @click=${() => {
      this.category = t, this.search = "", this.revealed = [], this.prefs();
    }}><ha-icon icon=${t === "person" ? "mdi:account-outline" : t === "vehicle" ? "mdi:car-outline" : "mdi:home-outline"}></ha-icon>${this.t(t)} <span class="count">${this.records.filter((a) => a.category === t).length}</span></button>`)}</nav><div class="bar"><div class="search-box"><ha-icon icon="mdi:magnify"></ha-icon><input aria-label=${this.t("search")} placeholder=${this.t("search")} .value=${this.search} @input=${(t) => this.search = t.target.value}></div><select aria-label=${this.t("manual")} .value=${this.sort} @change=${(t) => {
      this.sort = t.target.value, this.prefs();
    }}><option value="manual">${this.t("manual")}</option><option value="alpha">${this.t("alpha")}</option></select></div>${this.loading ? this.t("loading") : this.visible().length ? this.visible().map((t, a) => this.card(t, a)) : o`<div class="empty-state"><ha-icon icon="mdi:card-search-outline"></ha-icon><span>${this.t("empty")}</span></div>`}`}</main>` : d;
  }
  card(t, a) {
    const e = t.id, i = this.expanded.includes(e), r = t.person_entity_id ? this.hass.states[t.person_entity_id] : null, l = t.image_url || r?.attributes.entity_picture;
    return o`<article><div class="cardhead">${l ? o`<img class="avatar" src=${l} alt="">` : o`<span class="record-icon"><ha-icon icon=${t.icon || "mdi:card-account-details-outline"}></ha-icon></span>`}<div class="record-title"><h2>${t.name}</h2></div>${!this.search && this.sort === "manual" ? o`<button class="icon-button" aria-label=${this.t("up")} ?disabled=${a === 0} @click=${() => this.reorder(e, -1)}>↑</button><button class="icon-button" aria-label=${this.t("down")} ?disabled=${a === this.visible().length - 1} @click=${() => this.reorder(e, 1)}>↓</button>` : d}<button @click=${() => this.edit(t)}>${this.t("edit")}</button><button @click=${() => this.edit(t, !0)}>${this.t("duplicate")}</button><button @click=${() => {
      prompt(this.t("deleteConfirm")) === t.name && this.action(async () => {
        await this.call("delete", { record_id: e, expected_updated_at: t.updated_at }), await this.load();
      });
    }}>${this.t("delete")}</button><button class="icon-button" aria-expanded=${i} aria-label=${i ? this.t("hide") : this.t("show")} @click=${() => this.toggle(e)}>${i ? "⌃" : "⌄"}</button></div>${t.description ? o`<p class="record-description">${t.description}</p>` : d}${t.person_entity_id && !r ? o`<small>${this.t("unavailable")}: ${t.person_entity_id}</small>` : d}${i ? o`<div class="fields">${t.fields.map((s) => {
      const h = !s.sensitive || this.revealed.includes(s.id);
      return o`<div class="field"><strong>${s.key}</strong><div><div class="value">${h ? s.value : "••••••••"}</div>${h ? o`<div class="links">${s.links.map((u) => o`<a href=${u.url} target="_blank" rel="noopener noreferrer">${u.name} ↗</a>`)}</div>` : d}</div><div class="field-actions">${s.sensitive ? o`<button @click=${() => this.revealed = h ? this.revealed.filter((u) => u !== s.id) : [...this.revealed, s.id]}>${this.t(h ? "hide" : "show")}</button>` : d}<button ?disabled=${!h} @click=${() => navigator.clipboard.writeText(s.value)}>${this.t("copy")}</button></div></div>`;
    })}</div>` : d}</article>`;
  }
  editor() {
    const t = this.draft, a = $(this.records, t.category, this.hass.language);
    return o`<section class="editor"><h2>${this.t(t.id ? "edit" : "new")}</h2>${this.duplicate ? o`<p>${this.t("duplicateWarning")}</p>` : d}<form @submit=${(e) => {
      e.preventDefault(), this.save();
    }}><div class="row"><label>${this.t("name")}<input required .value=${t.name} @input=${(e) => this.updateDraft((i) => i.name = e.target.value)}></label><label>${this.t("category")}<select .value=${t.category} @change=${(e) => this.updateDraft((i) => {
      i.category = e.target.value, i.category !== "person" && (i.person_entity_id = null);
    })}>${["person", "vehicle", "property"].map((e) => o`<option value=${e}>${this.t(e)}</option>`)}</select></label></div><label>${this.t("description")}<textarea .value=${t.description} @input=${(e) => this.updateDraft((i) => i.description = e.target.value)}></textarea></label><div class="row"><label>${this.t("icon")}<input .value=${t.icon || ""} @input=${(e) => this.updateDraft((i) => i.icon = e.target.value || null)}></label><label>${this.t("image")}<input .value=${t.image_url || ""} @input=${(e) => this.updateDraft((i) => i.image_url = e.target.value || null)}><small>${this.t("remote")}</small></label></div>${t.category === "person" ? o`<label>${this.t("personEntity")}<select .value=${t.person_entity_id || ""} @change=${(e) => this.updateDraft((i) => {
      i.person_entity_id = e.target.value || null, !i.name && i.person_entity_id && (i.name = this.hass.states[i.person_entity_id]?.attributes.friendly_name || "");
    })}><option value="">${this.t("none")}</option>${t.person_entity_id && !this.hass.states[t.person_entity_id] ? o`<option value=${t.person_entity_id}>${this.t("unavailable")}: ${t.person_entity_id}</option>` : d}${Object.keys(this.hass.states).filter((e) => e.startsWith("person.")).sort().map((e) => o`<option value=${e}>${this.hass.states[e].attributes.friendly_name || e}</option>`)}</select></label>` : d}<h3>${this.t("fields")}</h3><datalist id="keys">${a.map((e) => o`<option value=${e}></option>`)}</datalist>${t.fields.map((e, i) => o`<div class="group"><div class="row"><label>${this.t("key")}<input list="keys" required .value=${e.key} @input=${(r) => this.updateDraft(() => e.key = r.target.value)}></label><button type="button" aria-label=${this.t("up")} @click=${() => this.move(t.fields, i, -1)}>↑</button><button type="button" aria-label=${this.t("down")} @click=${() => this.move(t.fields, i, 1)}>↓</button><button type="button" @click=${() => this.updateDraft(() => (t.fields.splice(i, 1), this.editReveal = []))}>${this.t("remove")}</button></div><label class="check"><input type="checkbox" .checked=${e.sensitive} @change=${(r) => this.updateDraft(() => e.sensitive = r.target.checked)}> ${this.t("sensitive")}</label>${e.sensitive && !this.editReveal.includes(i) ? o`<div>•••••••• <button type="button" @click=${() => this.editReveal = [...this.editReveal, i]}>${this.t("show")}</button></div>` : o`<label>${this.t("value")}<textarea .value=${e.value} @input=${(r) => this.updateDraft(() => e.value = r.target.value)}></textarea></label>${e.sensitive ? o`<button type="button" @click=${() => this.editReveal = this.editReveal.filter((r) => r !== i)}>${this.t("hide")}</button>` : d}`}${!e.sensitive || this.editReveal.includes(i) ? o`<h4>${this.t("links")}</h4>${e.links.map((r, l) => o`<div class="row"><label>${this.t("name")}<input required .value=${r.name} @input=${(s) => this.updateDraft(() => r.name = s.target.value)}></label><label>${this.t("url")}<input required type="url" .value=${r.url} @input=${(s) => this.updateDraft(() => r.url = s.target.value)}></label><button type="button" aria-label=${this.t("up")} @click=${() => this.move(e.links, l, -1)}>↑</button><button type="button" aria-label=${this.t("down")} @click=${() => this.move(e.links, l, 1)}>↓</button><button type="button" @click=${() => this.updateDraft(() => e.links.splice(l, 1))}>${this.t("remove")}</button></div>`)}<button type="button" @click=${() => this.updateDraft(() => e.links.push({ name: "", url: "" }))}>${this.t("addLink")}</button>` : d}</div>`)}<button type="button" @click=${() => this.updateDraft(() => t.fields.push({ key: "", value: "", sensitive: !1, links: [] }))}>${this.t("addField")}</button><div class="actions"><button class="primary" type="submit">${this.t("save")}</button><button type="button" @click=${this.close}>${this.t("cancel")}</button></div></form></section>`;
  }
};
n.styles = g(f);
c([
  b({ attribute: !1 })
], n.prototype, "hass", 2);
c([
  p()
], n.prototype, "records", 2);
c([
  p()
], n.prototype, "category", 2);
c([
  p()
], n.prototype, "sort", 2);
c([
  p()
], n.prototype, "search", 2);
c([
  p()
], n.prototype, "expanded", 2);
c([
  p()
], n.prototype, "revealed", 2);
c([
  p()
], n.prototype, "editReveal", 2);
c([
  p()
], n.prototype, "draft", 2);
c([
  p()
], n.prototype, "duplicate", 2);
c([
  p()
], n.prototype, "notice", 2);
c([
  p()
], n.prototype, "loading", 2);
n = c([
  y("personal-registry-panel")
], n);
export {
  n as RegistryPanel
};
