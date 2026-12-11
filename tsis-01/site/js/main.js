(function () {
  'use strict';

  const STORAGE_KEY = 'lang';
  const DEFAULT_LANG = 'en';
  const FIELD_LIMITS = { name: 100, email: 254, message: 500 };
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const supportedLangs = Object.keys(I18N);
  const pageId = document.body.dataset.page;
  const urlParams = new URLSearchParams(location.search);
  let currentLang = DEFAULT_LANG;

  const isSupported = (code) => supportedLangs.includes(code);
  const t = (key) => I18N[currentLang][key];

  /* ---------- Saved language ---------- */

  function readSavedLang() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function saveLang(code) {
    try { localStorage.setItem(STORAGE_KEY, code); } catch (e) { /* storage blocked */ }
  }

  /* ---------- Language switching ---------- */

  function setLanguage(code) {
    currentLang = code;
    document.documentElement.lang = code;
    document.title = t('title.' + pageId);
    document.querySelector('meta[name="description"]').content = t('desc.' + pageId);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-label]').forEach((el) => {
      el.setAttribute('aria-label', t(el.dataset.i18nLabel));
    });
    document.querySelectorAll('#lang button').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.value === code));
    });
  }

  function updateUrlLang(code) {
    if (!urlParams.has('lang')) return;
    urlParams.set('lang', code);
    history.replaceState(null, '', '?' + urlParams + location.hash);
  }

  function createLanguageButtons() {
    const container = document.getElementById('lang');
    supportedLangs.forEach((code) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.value = code;
      button.lang = code;
      button.textContent = I18N[code].label;
      button.addEventListener('click', () => {
        setLanguage(code);
        saveLang(code);
        updateUrlLang(code);
      });
      container.append(button);
    });
  }

  function initLanguage() {
    createLanguageButtons();
    const urlLang = urlParams.get('lang');
    if (isSupported(urlLang)) saveLang(urlLang);
    setLanguage([urlLang, readSavedLang()].find(isSupported) || DEFAULT_LANG);
  }

  /* ---------- Mobile menu ---------- */

  function initMenu() {
    const button = document.getElementById('menu-btn');
    const menu = document.getElementById('menu');

    function setOpen(open) {
      menu.classList.toggle('open', open);
      button.setAttribute('aria-expanded', String(open));
    }

    button.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        setOpen(false);
        button.focus();
      }
    });
  }

  /* ---------- Contact form ---------- */

  // Shows a translated message in an element. The key stays in data-i18n,
  // so the message is re-translated when the language is switched.
  function showMessage(el, key) {
    if (key) el.dataset.i18n = key; else delete el.dataset.i18n;
    el.textContent = key ? t(key) : '';
  }

  function getErrorKey(field) {
    const value = field.value.trim();
    if (!value) return 'err.required';
    if (field.id === 'email' && !EMAIL_PATTERN.test(value)) return 'err.email';
    if (value.length > FIELD_LIMITS[field.id]) return 'err.' + field.id;
    return '';
  }

  function buildMailtoUrl(to, name, email, message) {
    const subject = encodeURIComponent(t('mail.subject') + ' ' + name);
    const body = encodeURIComponent(message + '\n\n' + name + '\n' + email);
    return to + '?subject=' + subject + '&body=' + body;
  }

  function initContactForm() {
    const form = document.getElementById('contact');
    if (!form) return; // this page has no form

    const fields = ['name', 'email', 'message'].map((id) => document.getElementById(id));
    const statusEl = document.getElementById('status');

    // Validates every field, shows the errors, returns the first invalid field.
    function validateFields() {
      let firstInvalid = null;
      fields.forEach((field) => {
        const key = getErrorKey(field);
        showMessage(document.getElementById(field.id + '-err'), key);
        field.setAttribute('aria-invalid', String(Boolean(key)));
        if (key && !firstInvalid) firstInvalid = field;
      });
      return firstInvalid;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const firstInvalid = validateFields();
      if (firstInvalid) {
        showMessage(statusEl, '');
        firstInvalid.focus();
        return;
      }
      const [name, email, message] = fields.map((field) => field.value.trim());
      const to = document.getElementById('mail').getAttribute('href');
      showMessage(statusEl, 'form.opened');
      location.href = buildMailtoUrl(to, name, email, message);
    });
  }

  /* ---------- Start ---------- */

  initLanguage();
  initMenu();
  initContactForm();
})();
