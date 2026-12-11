# Architecture

## Structure
site/
  index.html, about.html, portfolio.html, plans.html, contact.html, 404.html
  css/style.css
  js/i18n.js, js/main.js
  img/
  .htaccess

Every page has the same header (logo, menu, language switch), main and footer.

## Navigation
All five main pages are in the header, so each is 1 click away.
Below 768 px the menu opens with a button. The language switch stays
in the header, outside the collapsible menu.

## Language switching
- js/i18n.js holds one object per language: kk, ru, en.
- Translatable elements have data-i18n keys. Alt texts, placeholders
  and aria-labels are translated too.
- main.js builds the switch from the object's keys, so a new language
  needs changes only in i18n.js.
- On click: replace texts, set <html lang> and the tab title, save the choice.
- On load: use the saved language, otherwise English.

## Storage
- localStorage keeps only the language code (wrapped in try/catch).
- No server, no database. Form data is not stored by the site.

## Form
JavaScript validates the fields, then opens a mailto link.
Inputs have no name attributes, so data cannot end up in the page URL.

## 404
.htaccess: ErrorDocument 404 /404.html
404.html uses root paths (/css/style.css, /js/main.js, /index.html),
so it also works for missing nested URLs.
