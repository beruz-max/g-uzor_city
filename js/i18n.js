/**
 * GUZOR CITY — Internationalization
 */
const GCi18n = {
  translations: {},
  currentLang: 'uz',

  async init() {
    this.currentLang = GCStorage.getLang();
    await this.load(this.currentLang);
    this.apply();
    document.documentElement.lang = this.currentLang;
  },

  async load(lang) {
    try {
      const base = GCHelpers.basePath();
      const res = await fetch(`${base}locales/${lang}.json`);
      if (!res.ok) throw new Error('Load failed');
      this.translations = await res.json();
      this.currentLang = lang;
      GCStorage.setLang(lang);
    } catch (e) {
      console.warn('i18n load failed, using fallback keys', e);
      this.translations = {};
    }
  },

  t(key, params = {}) {
    let text = this.translations[key] || key;
    Object.entries(params).forEach(([k, v]) => {
      text = text.replace(`{{${k}}}`, v);
    });
    return text;
  },

  apply() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = this.t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.placeholder = this.t(el.getAttribute('data-i18n-placeholder'));
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      el.title = this.t(el.getAttribute('data-i18n-title'));
    });
  },

  async setLang(lang) {
    if (!GC_CONFIG.SUPPORTED_LANGS.includes(lang)) return;
    await this.load(lang);
    this.apply();
    document.documentElement.lang = lang;
    // Update active state in switchers
    document.querySelectorAll('.lang-option').forEach((opt) => {
      opt.classList.toggle('active', opt.dataset.lang === lang);
    });
    GCHelpers.toast(this.t('lang_changed') || 'Language updated', 'success');
  }
};