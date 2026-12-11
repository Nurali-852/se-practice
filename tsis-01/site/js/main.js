const LANGS = Object.keys(I18N);
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
let lang = 'en';

function load() {
  try { return localStorage.getItem('lang'); } catch (e) { return null; }
}
function save(value) {
  try { localStorage.setItem('lang', value); } catch (e) { /* storage blocked */ }
}

function apply(next) {
  lang = next;
  const t = I18N[lang];
  document.documentElement.lang = lang;
  document.title = t['title.' + page];
  document.querySelector('meta[name="description"]').content = t['desc.' + page];
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t[el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-label]').forEach((el) => { el.setAttribute('aria-label', t[el.dataset.i18nLabel]); });
  document.querySelectorAll('#lang button').forEach((b) => { b.setAttribute('aria-pressed', String(b.value === lang)); });
}

LANGS.forEach((code) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.value = code;
  button.lang = code;
  button.textContent = I18N[code].label;
  button.addEventListener('click', () => {
    apply(code);
    save(code);
    if (params.has('lang')) {
      params.set('lang', code);
      history.replaceState(null, '', '?' + params + location.hash);
    }
  });
  document.getElementById('lang').append(button);
});

const fromUrl = params.get('lang');
if (LANGS.includes(fromUrl)) save(fromUrl);
apply([fromUrl, load()].find((code) => LANGS.includes(code)) || 'en');

const menuButton = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}
menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});

const form = document.getElementById('contact');
if (form) {
  const fields = ['name', 'email', 'message'].map((id) => document.getElementById(id));
  const limits = { name: 100, message: 500 };
  const status = document.getElementById('status');

  const errorKey = (field) => {
    const value = field.value.trim();
    if (!value) return 'err.required';
    if (field.id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'err.email';
    if (value.length > limits[field.id]) return 'err.' + field.id;
    return '';
  };
  const show = (el, key) => {
    if (key) el.dataset.i18n = key; else delete el.dataset.i18n;
    el.textContent = key ? I18N[lang][key] : '';
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstBad = null;
    fields.forEach((field) => {
      const key = errorKey(field);
      show(document.getElementById(field.id + '-err'), key);
      field.setAttribute('aria-invalid', String(Boolean(key)));
      if (key && !firstBad) firstBad = field;
    });
    if (firstBad) {
      show(status, '');
      firstBad.focus();
      return;
    }
    const [name, email, message] = fields.map((f) => f.value.trim());
    const to = document.getElementById('mail').getAttribute('href');
    const subject = encodeURIComponent(I18N[lang]['mail.subject'] + ' ' + name);
    const body = encodeURIComponent(message + '\n\n' + name + '\n' + email);
    show(status, 'form.opened');
    location.href = to + '?subject=' + subject + '&body=' + body;
  });
}
