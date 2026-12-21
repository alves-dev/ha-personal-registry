import {LitElement, html, nothing, unsafeCSS} from 'lit';
import {customElement, property, state} from 'lit/decorators.js';
import cardStyles from './card.css?inline';

type Field = {id?: string; key: string; value: string; sensitive: boolean; links: {name: string; url: string}[]};
type RecordItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: string | null;
  image_url: string | null;
  person_entity_id: string | null;
  fields: Field[];
};
type Hass = {
  language?: string;
  states?: Record<string, {attributes: {entity_picture?: string}}>
  callWS: (message: object) => Promise<{records: RecordItem[]}>;
};
type CardConfig = {type: string; record_id?: string; name?: string};

const labels = {
  en: {select: 'Select a record', record: 'Record', loading: 'Loading…', empty: 'No record selected.', unavailable: 'Record unavailable.', error: 'Unable to load this record.', copy: 'Copy', copied: 'Copied'},
  pt: {select: 'Selecione um registro', record: 'Registro', loading: 'Carregando…', empty: 'Nenhum registro selecionado.', unavailable: 'Registro indisponível.', error: 'Não foi possível carregar este registro.', copy: 'Copiar', copied: 'Copiado'},
};

const locale = (hass?: Hass) => (hass?.language?.toLowerCase().startsWith('pt') ? labels.pt : labels.en);

@customElement('personal-registry-card')
export class PersonalRegistryCard extends LitElement {
  @property({attribute: false}) hass!: Hass;
  @state() private config: CardConfig = {type: 'custom:personal-registry-card'};
  @state() private record: RecordItem | null = null;
  @state() private loading = false;
  @state() private error = false;
  @state() private copiedField: string | null = null;
  private lastRecordId?: string;

  static styles = unsafeCSS(cardStyles);

  static getConfigElement() { return document.createElement('personal-registry-card-editor'); }
  static getStubConfig(): CardConfig { return {type: 'custom:personal-registry-card'}; }

  setConfig(config: CardConfig) {
    if (!config || config.type !== 'custom:personal-registry-card') throw new Error('Invalid Personal Registry card configuration');
    this.config = {...config};
    this.record = null;
    this.lastRecordId = undefined;
    if (this.isConnected) void this.load();
  }

  getCardSize() { return 3; }

  protected updated() {
    if (this.hass && this.config.record_id !== this.lastRecordId) void this.load();
  }

  private async load() {
    this.lastRecordId = this.config.record_id;
    this.error = false;
    if (!this.config.record_id) { this.record = null; return; }
    this.loading = true;
    try {
      const result = await this.hass.callWS({type: 'personal_registry/list'});
      this.record = result.records.find((item) => item.id === this.config.record_id) ?? null;
    } catch { this.error = true; this.record = null; }
    finally { this.loading = false; }
  }

  private renderImage(record: RecordItem) {
    const entityPicture = record.person_entity_id ? this.hass.states?.[record.person_entity_id]?.attributes.entity_picture : undefined;
    const image = record.image_url || entityPicture;
    if (image) return html`<img src=${image} alt="" loading="lazy" />`;
    return html`<ha-icon icon=${record.icon || (record.category === 'person' ? 'mdi:account' : record.category === 'vehicle' ? 'mdi:car' : 'mdi:home')}></ha-icon>`;
  }

  private async copyField(field: Field, token: string) {
    try {
      await navigator.clipboard.writeText(field.value);
      this.copiedField = token;
      window.setTimeout(() => { if (this.copiedField === token) this.copiedField = null; }, 1600);
    } catch { this.copiedField = null; }
  }

  render() {
    const t = locale(this.hass);
    if (this.loading) return html`<ha-card><div class="status" role="status">${t.loading}</div></ha-card>`;
    if (this.error) return html`<ha-card><div class="status error" role="alert">${t.error}</div></ha-card>`;
    if (!this.record) return html`<ha-card><div class="status">${this.config.record_id ? t.unavailable : t.empty}</div></ha-card>`;
    const visibleFields = this.record.fields.filter((field) => !field.sensitive);
    return html`
      <ha-card>
        <div class="content">
          <div class="header">
            <div class="media">${this.renderImage(this.record)}</div>
            <div class="heading">
              <h1>${this.config.name || this.record.name}</h1>
              ${this.record.description ? html`<p>${this.record.description}</p>` : nothing}
            </div>
          </div>
          ${visibleFields.length ? html`<dl>${visibleFields.map((field, index) => {
            const token = field.id || String(index);
            const copied = this.copiedField === token;
            return html`<div class="field"><dt>${field.key}</dt><dd><div class="field-value"><span>${field.value || '—'}</span><button class="copy-button" type="button" aria-label=${`${copied ? t.copied : t.copy}: ${field.key}`} title=${copied ? t.copied : t.copy} @click=${()=>this.copyField(field, token)}>${copied ? '✓' : '⧉'}</button></div>${field.links.length ? html`<span class="links">${field.links.map((link) => html`<a href=${link.url} target="_blank" rel="noopener noreferrer">${link.name}</a>`)}</span>` : nothing}</dd></div>`;
          })}</dl>` : nothing}
        </div>
      </ha-card>
    `;
  }
}

@customElement('personal-registry-card-editor')
export class PersonalRegistryCardEditor extends LitElement {
  @property({attribute: false}) hass!: Hass;
  @property({attribute: false}) config: CardConfig = {type: 'custom:personal-registry-card'};
  @state() private records: RecordItem[] = [];
  @state() private loading = true;
  @state() private error = false;
  private loaded = false;

  static styles = unsafeCSS(cardStyles);

  setConfig(config: CardConfig) { this.config = {...config}; }

  protected updated() {
    if (this.hass && !this.loaded) { this.loaded = true; void this.load(); }
  }

  private async load() {
    try { this.records = (await this.hass.callWS({type: 'personal_registry/list'})).records; }
    catch { this.error = true; }
    finally { this.loading = false; }
  }

  private change(event: Event) {
    const recordId = (event.target as HTMLSelectElement).value || undefined;
    this.config = {...this.config, ...(recordId ? {record_id: recordId} : {})};
    if (!recordId) delete this.config.record_id;
    this.dispatchEvent(new CustomEvent('config-changed', {detail: {config: this.config}, bubbles: true, composed: true}));
  }

  render() {
    const t = locale(this.hass);
    return html`<div class="editor">
      <label for="record">${t.record}</label>
      <select id="record" @change=${this.change} .value=${this.config.record_id || ''} ?disabled=${this.loading || this.error}>
        <option value="">${this.loading ? t.loading : this.error ? t.error : t.select}</option>
        ${this.records.map((record) => html`<option value=${record.id}>${record.name}</option>`)}</select>
    </div>`;
  }
}

declare global {
  interface Window { customCards?: Array<Record<string, unknown>>; }
}

window.customCards = window.customCards || [];
window.customCards.push({type: 'personal-registry-card', name: 'Personal Registry card', description: 'Displays one Personal Registry record.', preview: true});
