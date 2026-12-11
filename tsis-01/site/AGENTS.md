# AGENTS.md

## Scope
Static personal website: HTML, CSS, plain JavaScript. Use only facts given by the owner.
No phone, address, student ID, grades, documents or photo.

## Commands
- Run: `python -m http.server 8000 -d site`
- Syntax check: `node --check site/js/main.js && node --check site/js/i18n.js`
- Course check: `tests/check_tsis.py` (W3 must be PASS)

## Conventions
- All texts live in `js/i18n.js`; HTML uses `data-i18n` keys.
- Every key exists in kk, ru and en. Language keys are written `kk: {`, `ru: {`, `en: {`.
- No inline styles, no external libraries. `404.html` uses root paths.
- External links use `rel="noopener noreferrer"`.

## Acceptance criteria
- AC-01: Home shows name, "Information Systems, KBTU" and page buttons without scrolling on PC.
- AC-02: "ҚАЗ" on portfolio.html shows the same page in Kazakh, `<html lang="kk">`, Kazakh tab title.
- AC-03: The chosen language stays after reload and on other pages.
- AC-04: At 375 px there is no horizontal scroll, the menu opens with a button, text is readable.
- AC-05: Courses and project have short descriptions; team project stated; GitHub opens in a new tab; no grades.
- AC-06: Empty field or wrong e-mail shows an error near the field in the current language; nothing is sent.
- AC-07: Valid form opens the mail app with e-mail, subject and message filled.
- AC-08: Tab gives visible focus on every link and button in normal order; every image has alt.
