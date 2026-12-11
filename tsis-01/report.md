# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Myrzaly Nurali
**Group:** Monday 16:00
**Date:** 11.12.2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | free Claude.ai |
| Assistant (tool) | Claude (claude.ai chat) |
| Exact model (with its version, or `not displayed`) | Claude Sonnet 5.5 |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | HTML5, CSS3, vanilla JavaScript; no CSS framework |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English |
| Hosting (InfinityFree, the subdomain) | InfinityFree, nurali-myrzaly.infinityfree.io |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | My groupmates and teachers at KBTU, people who are into drones, neural networks or CS2, and anyone who wants to know more about me. Visitors can speak Kazakh, Russian or English |
| User goals | Find out quickly who I am and what I study, see what courses and projects I did, read about my plans, read it in their own language, write me a message |
| Scope | Small static website with 5 pages (Home, About, Portfolio, Plans, Contact) and a 404 page, in 3 languages, works on PC and phone, hosted on InfinityFree with HTTPS |
| Constraints | Only free stuff (Claude free plan, InfinityFree free subdomain), only static files (no database), I don't publish my student ID, phone, address, grades or documents |
| Risks | AI can write wrong things about me, Kazakh translation can be bad or unnatural, SSL on InfinityFree can take long, AI can leave placeholder text, free tokens can run out |
| Exclusions | No login, no blog, no database, no sending mail from the server, no photos of other people, no grades or certificate files |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | Home page shows my name, that I study Information Systems at KBTU, a short intro and buttons to other pages |
| FR-02 | About page tells about my study at KBTU, my school (NSPM Almaty, graduated 2023) and my hobbies: CS2, anime, drones and neural networks |
| FR-03 | Portfolio page shows courses I completed (Enumerative Combinatorics, Deep Learning) with a short text what I learned there, without grades, and a Projects block with my team web project (Django marketplace) |
| FR-04 | Portfolio page has an achievements block (finished the hard courses above, learned to drive a manual car) |
| FR-05 | Plans page describes my future plans: research how technology can solve city problems, for example a centralized city monitoring system like in China, how it works and how it could be done in Kazakhstan |
| FR-06 | Every page has a language switch KZ / RU / EN, it changes all texts on the same page and remembers the language |
| FR-07 | Contact page has a form (name, e-mail, message) with checking of fields, after sending it opens the mail app with my e-mail |
| FR-08 | Contact page has a short privacy text: what I publish, what I don't, and what happens with the message |
| FR-09 | If a page doesn't exist, a 404 page in the current language is shown with a link back to Home |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | Site works from 360 px to 1920 px width without horizontal scroll, on screens smaller than 768 px the menu turns into a button |
| NFR-02 | Usability | Any page can be opened in max 2 clicks from any other page, language switch is in the same place on all pages |
| NFR-03 | Accessibility | Lighthouse Accessibility is 90 or more on every page, all images have alt, all form fields have labels, focus is visible when using Tab, contrast is at least 4.5:1 (WCAG AA) |
| NFR-04 | Privacy | No student ID, phone, address, grades or documents in site/ or in the URL, check W3 of tests/check_tsis.py is PASS |
| NFR-05 | Security | Site works on HTTPS, no passwords or keys in the repo, form fields are checked and have max length, external links have rel="noopener noreferrer" |
| NFR-06 | Performance | Lighthouse Performance on mobile is 85 or more, one page with all files is less than 1.5 MB, each image less than 300 KB |
| NFR-07 | Maintainability | All texts in 3 languages are in one file js/i18n.js, to add a new language you just add one more object, no inline styles, W3C validator shows 0 errors |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a groupmate, I want to see on the first screen who Nurali is and what he studies, so that I understand the site fast |
| US-02 | As a Kazakh-speaking visitor, I want to switch the site to Kazakh, so that I can read everything in my language |
| US-03 | As a visitor who comes back, I want the site to remember my language, so that I don't choose it again on every page |
| US-04 | As a phone user, I want the site to fit my screen, so that I don't need to zoom or scroll to the side |
| US-05 | As a teacher, I want to see which courses Nurali completed and what projects he did, so that I can understand his skills |
| US-06 | As a person who is also into drones or AI, I want to send Nurali a message through a form, so that I can contact him without his phone number |
| US-07 | As a user who uses only the keyboard, I want all links, buttons and images to be accessible, so that I can use the site without a mouse |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | visitor opens the public URL on PC | Home page loads | name, "Information Systems, KBTU" and buttons to other pages are visible without scrolling |
| AC-02 | US-02 | visitor is on portfolio.html in English | he clicks "ҚАЗ" | the same page is shown in Kazakh, `<html lang="kk">` is set and the tab title is in Kazakh |
| AC-03 | US-03 | visitor chose Russian before | he opens another page or reloads | the page is in Russian |
| AC-04 | US-04 | browser width is 375 px | any page is opened | no horizontal scroll, menu opens with a button, text is readable without zoom |
| AC-05 | US-05 | visitor is on Portfolio page | he opens the courses and projects blocks | every course and project has a short description, the project says it was a team project and its GitHub link opens in a new tab, and there are no grades |
| AC-06 | US-06 | visitor is on Contact page | he sends the form with an empty field or a wrong e-mail | an error in the current language appears near the field and nothing is sent |
| AC-07 | US-06 | all fields are filled correctly | he presses "Send" | the mail app opens with my e-mail, subject and message already filled |
| AC-08 | US-07 | visitor uses only the keyboard | he presses Tab on any page | every link and button gets a visible focus in normal order and every image has alt |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Pages and navigation (Home, About, Portfolio, Plans, Contact) | US-01, FR-01, FR-02, FR-05, NFR-02 | must | 1 | planned |
| Texts in js/i18n.js and language switch | US-02, US-03, FR-06, NFR-07 | must | 1 | planned |
| Responsive layout and mobile menu | US-04, NFR-01 | must | 1 | planned |
| Contact form with checking and privacy text | US-06, FR-07, FR-08, NFR-05 | must | 1 | planned |
| Upload to InfinityFree with HTTPS | NFR-05 | must | 1 | planned |
| Portfolio: courses, team project and achievements | US-05, FR-03, FR-04 | should | 2 | planned |
| Accessibility fixes after Lighthouse | US-07, NFR-03 | should | 2 | planned |
| Making images smaller, speed | NFR-06 | should | 2 | planned |
| 404 page | FR-09 | could | 2 | planned |
| Small CSS animations (off if reduced motion) | NFR-02 | could | 2 | planned |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | e0c8793 | none | Wrote baseline, 9 FR, 7 NFR, 7 user stories with 8 criteria, backlog for 2 iterations, content list and privacy decisions |
| CP2 Design | 2026-12-11 | 80df25c | none | Sitemap, desktop and mobile wireframes, use-case and component diagrams in PlantUML, architecture with language switching, 2 design decisions with trade-offs |
| CP3 Prototype | 2026-12-11 | 69f9586 | none | First AI output committed unchanged (eabb0a4), the prompt in §5.1, site uploaded to https://nurali-myrzaly.infinityfree.io. Risks I see: pages are almost empty without JavaScript, GitHub link goes to my profile not the repo, Kazakh terms still need my check, http:// is not redirected to https:// |
| CP4 Quality | 2026-12-11 | 29372d7 | none | Translations table, 17 executed tests (T-13 FAIL then fixed, T-15 PASS), Lighthouse, W3C, console script in Chrome and Edge, user test with a friend, debugging of http redirect (733452d), refactoring of main.js (9f7c451), review fixes (0900f5b), 404 regression fixed (29372d7), Exchanges 4-6 |
| CP5 Launch | 2026-12-11 | 4a6063a | none | Site live on https://nurali-myrzaly.infinityfree.io with the http to https redirect and the review fixes, all 71 console checks PASS, Lighthouse on https 99/100/100/90, reflection written, launch record §9, release tag tsis-01-release on 4a6063a, AI_USAGE.md and submission.yml filled |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home: name, major, short intro | yes | yes | yes | Written by me, owner me, AI helped with draft and I checked it | My own content |
| About: KBTU, NSPM Almaty 2023, hobbies | yes | yes | yes | Written by me, owner me | My own content |
| Portfolio: Enumerative Combinatorics, Deep Learning, achievements | yes | yes | yes | Written by me from my real courses, owner me | My own content |
| Portfolio: team project Django marketplace (description, my part) | yes | yes | yes | Team project of 2 people from the web development course, I am one of the authors, repository on my GitHub | Only my own part is described; my teammate is not named, only "team project" |
| Plans: city problems and monitoring system | yes | yes | yes | Written by me, owner me | My own content |
| Contact form, error messages, privacy text | yes | yes | yes | Written by me with help of Claude, checked by me | My own content |
| Menu, buttons, page titles and descriptions | yes | yes | yes | Written by me, owner me | My own content |
| Photo | n/a | n/a | n/a | Not used, I decided not to publish my photo | Not used |
| Icons (menu, e-mail, GitHub) | n/a | n/a | n/a | Simple inline SVG in the code | My own code |
| Link to GitHub | n/a | n/a | n/a | My own GitHub profile Nurali-852 | Only a link |
| Fonts | n/a | n/a | n/a | System fonts of the device | Nothing downloaded, no licence needed |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name | public | It's my personal site, without name it makes no sense |
| KBTU and major Information Systems | public | Main info of the site |
| School NSPM Almaty, graduated 2023 | public | The brief asks for it, it's not sensitive |
| Hobbies (CS2, anime, drones, neural networks) | public | Normal info, nothing private |
| E-mail nurali_myrzali.06@mail.ru | public | Contact method, safer than a phone |
| GitHub (Nurali-852) | public | Shows my code and the team project, it's public anyway |
| Name of my teammate in the Django project | omitted | It's another person, I don't publish his data, I just write "team project" |
| Student ID | omitted | Private identifier, the brief forbids it |
| Phone number | omitted | Spam calls and scam risk |
| Home address | omitted | Safety |
| Grades for courses | omitted | Private, I only write what I learned |
| Date of birth | omitted | Not needed, often used to check identity |
| Photo of me | omitted | I don't want my face on a public site |
| Driving licence and certificates as files | omitted | Documents have ID numbers, I only write about it in words |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Phone, address, ID or grades can get into the texts or files | Decided for every detail in §3.2, ran tests/check_tsis.py (W3), uploaded no documents and no photo |
| Copyright | I could want to put CS2 or anime pictures, the AI could take a template or icons with unclear licence | No game or anime images, only my texts, my own SVG icons and system fonts, all reused stuff is in §4.5 |
| False claims | AI can add projects, awards or skills I don't have, or say I did the whole team project alone | Gave the AI only my real facts, wrote clearly which part of the team project is mine, read every sentence in all 3 languages and deleted anything that is not true |
| Bias in generated text | AI text can be too "perfect" or exaggerated, the monitoring topic can sound one-sided, the translation can change the meaning | Rewrote texts in a simple normal tone, wrote that monitoring has privacy questions too, compared kk/ru/en sentence by sentence |
| Account security | Someone can hack my InfinityFree, GitHub or mail and change the site | Different strong passwords on GitHub and mail, no passwords in the repo, code is saved in Git |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

---

People can contact me with the form on the Contact page or by the link to my GitHub (github.com/Nurali-852). The form checks name, e-mail and message in the browser and then opens the visitor's own mail app with my e-mail nurali_myrzali.06@mail.ru. The site has no server part and no database, so messages are not saved on the hosting and no third-party service gets them. I don't publish my phone, address or messenger accounts. Only the e-mail is open, and I can change it if spam starts.

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Home (index.html)
├── About (about.html)
├── Portfolio (portfolio.html)
│   ├── #courses
│   ├── #projects
│   └── #achievements
├── Plans (plans.html)
└── Contact (contact.html)
    ├── #form
    └── #privacy

404 (404.html): not in the menu, links back to Home
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | design/wireframe-desktop.puml (PlantUML salt) |
| Mobile | design/wireframe-mobile.puml (PlantUML salt, 375 px) |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case | design/use-case.puml |
| Structure | component | design/components.puml |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | 6 HTML pages (index, about, portfolio, plans, contact, 404), one css/style.css, js/i18n.js with all texts and js/main.js with the logic. Every page has the same header (logo, menu, language switch), main and footer |
| Navigation | All 5 main pages are in the header, so every page is 1 click away. Below 768 px the menu opens with a button, the language switch stays visible outside the menu. 404 is not in the menu and has a link to Home |
| Language switching | Elements have data-i18n keys, main.js takes the texts from the I18N object (kk, ru, en) and replaces them on the same page, also sets html lang and the tab title. The choice is saved, on load the saved language is used, otherwise English |
| Storage | Only the language code in browser localStorage (in try/catch). No server, no database, form data is not saved anywhere, it just opens a mailto link |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | One translations object js/i18n.js for all 3 languages | Three copies of the site in /kk, /ru, /en folders | Layout is edited only once and the visitor stays on the same page, but translation needs JavaScript, the default text can flash for a moment and search engines may not see all languages |
| 2 | Multi-page site (6 HTML files) | One page with sections and JavaScript routing | Real URLs, a normal 404 page and simple code, but header and footer are repeated in 6 files and each click reloads the page |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | — | — |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** eabb0a4

The exact initial prompt:

```text
Now build the first full version of the site, following my requirements and the design above.

My real content (use ONLY these facts, do not invent projects, awards, skills or numbers):
- Name: Nurali Myrzaly (in Kazakh and Russian: Нурали Мырзалы)
- Study: KBTU (Kazakh-British Technical University), major Information Systems
- School: NSPM (National School of Physics and Mathematics), Almaty, graduated in 2023
- Hobbies: playing and watching Counter-Strike 2, watching anime, learning new technologies in drones and neural networks
- Completed courses I am proud of: Enumerative Combinatorics, Deep Learning (at the university). Write 1-2 sentences what such a course teaches, no grades
- Project: team project of 2 people from the web development course - a marketplace website on Django with user roles and a product catalog. We split the work in half. My part: the cart logic and how the cart interacts with the models, the main catalog view, and the login (authentication) page. Say clearly it was a team project and only my part is described. Do not name my teammate. Link: https://github.com/Nurali-852
- Achievements: completed these two hard courses; learned to drive a car with a manual gearbox
- Plans: research how technology can solve problems of a city. Example: a centralized city monitoring system like in China - I want to learn how it works and how it could be implemented in Kazakhstan. Mention that such systems also raise privacy questions
- Contact: e-mail nurali_myrzali.06@mail.ru, GitHub https://github.com/Nurali-852

Files in folder site/:
- index.html, about.html, portfolio.html, plans.html, contact.html, 404.html. Semantic HTML5 (header, nav, main, section, footer). Each page: <meta charset="utf-8">, viewport, <title>, <meta name="description">, <link rel="alternate" hreflang="kk|ru|en">, alt on every img.
- js/i18n.js: ONE object `const I18N = {` where the language keys are written exactly `kk: {`, `ru: {`, `en: {` each on its own line. It holds ALL texts: content, menu, buttons, form labels, validation messages, privacy text, page titles and descriptions, 404 text. HTML only has data-i18n keys, no repeated texts.
- js/main.js: language switch with buttons ҚАЗ / РУС / ENG on every page, keeps the visitor on the same page, sets <html lang> and document.title, saves the choice in localStorage (in try/catch), also reads ?lang=kk|ru|en; mobile menu button with aria-expanded; contact form validation (all fields required, e-mail format, message max 500 characters, name max 100) with messages in the current language, then opens mailto with subject and body.
- The privacy text on the Contact page must say: what I publish (name, study, school, hobbies, e-mail, GitHub), what I don't publish (phone, address, student ID, grades, documents, photo), that the site does not store messages, and that my e-mail is visible in the page code because of mailto.
- .htaccess with ErrorDocument 404 /404.html; 404.html uses root paths (/css/style.css, /js/i18n.js, /js/main.js).
- css/style.css: mobile-first, breakpoint 768px, visible :focus-visible, contrast WCAG AA, small CSS animations turned off with prefers-reduced-motion, no inline styles, system font stack, simple inline SVG icons only (no CS2 or anime images).
- site/README.md: scope, how to open locally, how to deploy to InfinityFree (File Manager -> htdocs), licences of reused parts (none).
- site/AGENTS.md with headings: Scope, Commands, Conventions, Acceptance criteria (list my AC-01..AC-08).
Kazakh must be natural and use correct letters ә ғ қ ң ө ұ ү һ і. Write texts in a simple friendly student tone, not marketing style.
Output every file in full, one code block per file with its path.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Checked all 6 HTML files, style.css, main.js and i18n.js: all 77 text keys exist in kk, ru and en and all are used, all CSS classes are used. Only unused thing is the commented HTTPS redirect in .htaccess, I left it as it is because the site already works over HTTPS with the system SSL of InfinityFree |
| Placeholder text | Searched for lorem, todo, John, placeholder: none found. Only "name@example.com" in the e-mail error message, I kept it because it shows the format to the visitor |
| Fabricated claims | Read the texts about me and compared with my facts: no invented projects, awards or skills, the Django project is called a team project with only my part. The course descriptions (e.g. permutations, combinations, recurrence relations, generating functions) are true for my courses. Nothing removed |
| Exposed secrets | No keys, passwords or tokens in site/ (also W2 of check_tsis.py is PASS). The only contact data is my e-mail in the mailto link, it is public on purpose |
| Unnecessary packages | None: no package.json, no libraries, no CDN, only system fonts and inline SVG |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Menu: Home | navigation | Басты бет | Главная | Home |
| Menu: Contact | navigation | Байланыс | Контакты | Contact |
| Language buttons | button | ҚАЗ | РУС | ENG |
| Form button | button | Жіберу | Отправить | Send |
| Empty field error | validation | Бұл өрісті толтырыңыз. | Заполните это поле. | Please fill in this field. |
| Wrong e-mail error | validation | E-mail мекенжайын дұрыс жазыңыз, мысалы name@example.com. | Введите e-mail правильно, например name@example.com. | Enter a valid e-mail, for example name@example.com. |
| Message too long error | validation | Хабарлама 500 таңбадан аспауы керек. | Сообщение должно быть не длиннее 500 символов. | The message must be 500 characters or fewer. |
| Tab title of Home | metadata | Басты бет — Нурали Мырзалы | Главная — Нурали Мырзалы | Home — Nurali Myrzaly |
| Meta description of Contact | metadata | Дрондар немесе жасанды интеллект сізге де қызық болса, жазыңыз. | Если вам тоже интересны дроны или ИИ, напишите мне. | If you are into drones or AI too, write to me. |
| Study line on Home | content | Ақпараттық жүйелер, ҚБТУ | Информационные системы, КБТУ | Information Systems, KBTU |
| Course name | content | Санамалау комбинаторикасы | Перечислительная комбинаторика | Enumerative Combinatorics |
| My part in the project | content | себет логикасы және оның модельдермен байланысы | логика корзины и её взаимодействие с моделями | the cart logic and how the cart works with the models |
| 404 heading | content | 404: бет табылмады | 404: страница не найдена | 404: page not found |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | The first texts in all 3 languages were generated by Claude Sonnet 5.5 from my facts. I read every page in kk, ru and en on the live site and compared them sentence by sentence, Kazakh and Russian I know myself. The console script showed 0 empty texts on all 6 pages in every language (T-03), so nothing is untranslated |
| How the switch keeps the visitor on the same page | main.js does not change the URL, it only replaces the texts on the current page from js/i18n.js, sets html lang and the title, and saves the code in localStorage. T-03: on all 6 pages after ҚАЗ / РУС / ENG the page stays the same (for example portfolio.html stays portfolio.html) |
| `lang` attribute per language | lang="kk", lang="ru", lang="en" on html, set by main.js; checked on the live site on all 6 pages (T-03), in Chrome 158 and Edge 158 |
| UTF-8 and Kazakh letters checked on the deployed site | Every page has meta charset utf-8 and the live pages have characterSet UTF-8 (T-03). On the live site the letters ә ғ қ ң ө ұ ү і are shown correctly in texts and titles, see evidence/lang-kk.png (T-14). The letter һ is not used in my texts |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, NFR-02 | T-01 | PASS |
| AC-02 | FR-06, NFR-07 | T-03, T-11, T-14 | PASS |
| AC-03 | FR-06 | T-04, T-11 | PASS |
| AC-04 | NFR-01 | T-02, T-05, T-06 | PASS |
| AC-05 | FR-03, NFR-05 | T-07 | PASS |
| AC-06 | FR-07, NFR-05 | T-08, T-11 | PASS |
| AC-07 | FR-07 | T-09 | PASS |
| AC-08 | NFR-03 | T-10 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Open https://nurali-myrzaly.infinityfree.io at 1920 px, do not scroll | Name, Information Systems KBTU, intro and 4 buttons visible | All visible without scrolling, menu and ҚАЗ / РУС / ENG in the header (evidence/launch-desktop.png) | PASS | Chrome 158, Windows, live site |
| T-02 | navigation | On all 6 pages at 375 px check the menu button and open the menu (console script) | Menu hidden, ☰ visible, click opens it with aria-expanded=true | On all 6 pages menu hidden, button visible, opens with aria-expanded=true; on desktop the menu links work | PASS | Chrome 158, live site |
| T-03 | language switching | On all 6 pages click ҚАЗ, РУС, ENG (console script) | Same page, html lang and tab title change, no empty texts | All 18 checks: stays on the same page, lang=kk/ru/en, title translated (e.g. Портфолио — Нурали Мырзалы), 0 empty texts | PASS | Chrome 158, live site |
| T-04 | language switching | Choose Russian, then open plans.html | Page opens in Russian | plans.html opened with lang="ru" | PASS | Chrome 158, live site |
| T-05 | responsive layout | Open all 6 pages at 375 px, compare scrollWidth and clientWidth | No horizontal scroll | scrollWidth <= clientWidth on all 6 pages (375 or 360 without the scrollbar), see evidence/launch-mobile.png | PASS | Chrome 158, live site |
| T-06 | responsive layout | Open Home at 767, 768 and 1920 px | Menu button only below 768 px, no horizontal scroll | 767: button shown; 768 and 1920: button hidden; no horizontal scroll | PASS | Chrome 158, live site |
| T-07 | links | Check every external link on all 6 pages and click GitHub on Portfolio | target=_blank and rel noopener, GitHub opens in a new tab | 1-2 external links per page, all with target=_blank and noopener; GitHub opens my profile in a new tab | PASS | Chrome 158, live site |
| T-08 | forms | Send the contact form empty, then with e-mail abc, then switch to РУС; check maxlength | Errors near the fields, nothing sent, errors translated, max 500 and 100 | Please fill in this field x3, Enter a valid e-mail..., after РУС Введите e-mail правильно..., aria-invalid=true, maxlength 500 and 100, page not left | PASS | Chrome 158, live site |
| T-09 | forms | Fill Test user, test@example.com, Hello, test and press Send | Mail app opens with my e-mail, subject and message | Windows asked which app to use (evidence/t09-mailto-dialog.png), I chose Outlook once: To nurali_myrzali.06@mail.ru, subject Сообщение с сайта от Test user, body Hello, test + name + e-mail. Not sent | PASS | Chrome 158, Outlook, Windows |
| T-10 | accessibility | Press Tab through Home; check labels and images (script); Lighthouse | Visible focus, every field has a label, every img has alt | Focus outline visible on every link and button, 3/3 form fields have labels, 0 <img> on the site (logo is inline SVG), Lighthouse Accessibility 100 | PASS | Chrome 158, live site |
| T-11 | browser compatibility | Run the same console script (71 checks) in Edge | Same results as in Chrome | Edge 158: 71 PASS, 0 FAIL; Chrome 158: 71 PASS, 0 FAIL | PASS | Edge 158 and Chrome 158, Windows |
| T-12 | error handling | Open a page that does not exist (/no-such-page-....html) | My 404 page with status 404 | Status 404 and my 404.html, its title is translated in kk, ru, en | PASS | Chrome 158, live site |
| T-13 | deployed-site | Open https:// and http:// versions of the live site | https with a valid certificate, http goes to https | https works with the lock, but http:// shows Not secure and stays on http, no redirect | FAIL | Chrome 158, live site |
| T-14 | deployed-site | Open the live site in Kazakh and look for ә ғ қ ң ө ұ ү һ і | All letters shown correctly in UTF-8 | ә ғ қ ң ө ұ ү і shown correctly, characterSet UTF-8; һ is not used in my texts | PASS | Chrome 158, live site |
| T-15 | deployed-site | Re-test of T-13 after the fix: open http://nurali-myrzaly.infinityfree.io/plans.html with DevTools Network and Preserve log | Server answers 302 and the page opens on https | plans.html 302, then plans.html 200 on https, lock in the address bar (evidence/t13-redirect-302.png). curl could not check it: InfinityFree closes the connection for non-browser clients | PASS | Chrome 158, live site |
| T-16 | error handling | Run the console script after uploading the review fixes, then open /no-such-page.html | My 404 page with status 404 | First run: 70 PASS 1 FAIL, status 404 but the InfinityFree 404 page, because .htaccess was missing in htdocs. After uploading .htaccess again: my 404 page, 71 PASS | PASS | Chrome 158, live site |
| T-17 | browser compatibility | After the refactoring of main.js: Ctrl+F5 on the live site, check the Console, run the console script | No errors, same 71 checks pass | No red errors in the Console, 71 PASS, 0 FAIL | PASS | Chrome 158, live site |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Lighthouse (Chrome DevTools) | Home page on the live site (it ran on the http:// URL because InfinityFree redirected ?i=1 to ?i=2) | Performance 100, Accessibility 100, Best Practices 78, SEO 90 (evidence/lighthouse-home.png) |
| Lighthouse (Chrome DevTools), after the HTTPS fix | Home page on https://nurali-myrzaly.infinityfree.io/index.html (InfinityFree added ?i=1) | Performance 99, Accessibility 100, Best Practices 100, SEO 90 (evidence/lighthouse-https.png) |
| W3C Nu Html Checker, file upload (by URI was blocked by InfinityFree: 500 Server closed connection) | site/index.html and site/contact.html | 0 errors; warnings "Empty heading": 1 in index.html, 3 in contact.html, because the texts are put by JavaScript (evidence/w3c-index.png, w3c-contact.png) |
| Console script (written with AI help, run by me) | 71 checks on the live site: links, 375 px layout, menu, alt, labels, UTF-8, 3 languages on 6 pages, remembered language, breakpoints, form errors, 404, HTTPS, Kazakh letters | Chrome 158: 71 PASS, 0 FAIL; Edge 158: 71 PASS, 0 FAIL |
| tests/check_tsis.py | files of site/: W1-W6 | W1-W6 PASS |

```text
Lighthouse, http://nurali-myrzaly.infinityfree.io/?i=2
Performance 100 | Accessibility 100 | Best Practices 78 | SEO 90
"The page may not be loading as expected because your test URL (http://nurali-myrzaly.infinityfree.io/?i=1) was redirected to http://nurali-myrzaly.infinityfree.io/?i=2."

W3C, validator.w3.org by URI:
I got the following unexpected response when trying to retrieve <https://nurali-myrzaly.infinityfree.io/?i=2>:
500 Server closed connection without sending any data back

Nu Html Checker, uploaded file index.html (vnu 26.12.10):
1. Warning: Empty heading. From line 26, column 1; to line 26, column 21  <h1 data-i18n="name"></h1>
Document checking completed.

Nu Html Checker, uploaded file contact.html (vnu 26.12.10):
1. Warning: Empty heading. line 25  <h1 data-i18n="contact.h"></h1>
2. Warning: Empty heading. line 25  <h2 data-i18n="form.h"></h2>
3. Warning: Empty heading. line 38  <h2 data-i18n="priv.h"></h2>

Console script, Chrome:
71 PASS, 0 FAIL, Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36, 2026-12-11T15:33:41.795Z
Console script, Edge:
71 PASS, 0 FAIL, Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36 Edg/158.0.0.0, 2026-12-11T15:36:54.338Z
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| A friend | Opened the live site on his phone and looked through all pages | Everything works on the phone, but he said there is too little text on the pages | Not corrected yet: I noted it as the next improvement (more text about me in all 3 languages), see §10 |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | done | https:// works with the automatic InfinityFree certificate; http:// was not redirected (T-13 FAIL), fixed in .htaccess with a 302 redirect (733452d, 29372d7), re-test T-15 PASS |
| Input validation | done (client side) | main.js checks required fields, e-mail format, name max 100 and message max 500, plus maxlength in HTML (T-08 PASS) |
| Secret handling | no secrets | Static site, no keys or tokens, InfinityFree and GitHub passwords are only in my accounts, never in the repo; check_tsis.py W2 PASS |
| Authentication (`none`, or the threat model) | none | The site has no private content, so no login is needed |
| Graceful failure | done | Custom 404 page with status 404 (T-12); the form shows errors instead of sending; no images that can break. Limitation: without JavaScript the pages are almost empty |
| Backup of source files | done | All source in Git, branch tsis-01 pushed to GitHub at every checkpoint |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | I pasted my FR, NFR, US and AC tables from §2.2–2.3 into the first prompt of each chat (Exchanges 1 and 3), so every later prompt could say "my requirements from the beginning of this chat" |
| Repository map | In the new chat (Exchange 3) I gave a list of site/ files and what each one does (i18n.js = all texts, main.js = switch, menu, form, .htaccess = 404) |
| Constraints | Static site on InfinityFree, kk/ru/en in one i18n.js, ҚАЗ / РУС / ENG, message max 500, no private data, free tools, no photo, and "do not invent facts / results" |
| Relevant files | I attached the 9 site files in the new chat; for debugging I pasted the exact .htaccess and the observed bug from T-13; for refactoring I named js/main.js and the tests I have |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Code review. You are a strict reviewer. Review my site (all files attached before) against:
1) my requirements FR-01..FR-09, NFR-01..NFR-07 and acceptance criteria AC-01..AC-08 from the beginning of this chat,
2) security (HTTPS, secrets, input validation, external links),
3) accessibility (labels, focus, contrast, lang attribute, keyboard, screen readers),
4) maintainability (duplication, separation of content and presentation, naming).
List numbered findings. For each: file and line or element, which requirement or area it is about, severity (high/medium/low), and a concrete fix. Do not praise, only findings. At least 6 findings.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Finding 1: the HTTPS redirect in .htaccess is commented out (NFR-05) | accepted | It is the same bug as my T-13, http:// showed Not secure | 733452d and 29372d7; T-15: 302 then 200 on https (evidence/t13-redirect-302.png) |
| 2 | Finding 4: add AddDefaultCharset UTF-8 to .htaccess (T-14, FR-06) | accepted | One line, protects the Kazakh letters if the host sends another charset | 0900f5b; console script: characterSet UTF-8 and Kazakh letters PASS on all pages |
| 3 | Finding 5: add Options -Indexes, folders can be listed (NFR-04, NFR-05) | accepted | Nobody should see the file list of /js/ and /css/; README.md and AGENTS.md stay because they have no secrets | 0900f5b; https://nurali-myrzaly.infinityfree.io/js/ now gives 403 |
| 4 | Finding 19: tabindex="-1" on main for the skip link (AC-08, NFR-03) | accepted | Keyboard users go to the content after Skip to content | 0900f5b; I checked by hand: Tab, Enter on Skip to content, next Tab goes into the content |
| 5 | Finding 12: e-mail has no JS length check, add email: 254 and a new text err.email.long in 3 languages (NFR-05) | corrected | I added email: 254 to FIELD_LIMITS but reused the existing err.email text, so no new key in 3 languages is needed | 0900f5b; console script form checks 71 PASS |
| 6 | Finding 17: choose the first language from navigator.languages (US-02, US-03) | rejected | My architecture (§4.3) says English by default, and T-03, T-04 already pass | §4.3, T-03, T-04 |
| 7 | Finding 2: put English text into the HTML or generate HTML with a build script (NFR-03, NFR-07) | rejected | It goes against my design decision 1 (one translations object, §4.4) and needs a build step; I keep "pages are empty without JS" as a known limitation | §4.4, §9.1 |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://nurali-myrzaly.infinityfree.io |
| Final commit | 4a6063a |
| Release tag | tsis-01-release |
| Launch date | 2026-12-11 |
| Hosting limitations | Free InfinityFree subdomain: only the automatic system-wide SSL certificate (no custom certificate, evidence of the panel message), bot protection that adds ?i=1 / ?i=2 and blocks non-browser tools (curl, W3C validator by URI), File Manager did not show the uploaded .htaccess so it was missing once (T-16) |
| Known limitations | Too little text (my friend and review findings 8, 9); without JavaScript the pages are almost empty (design decision 1); the redirect is 302, not 301 yet; tab order at 768 px and wider (finding 3) and error messages not live regions (finding 7) are not fixed; GitHub link goes to my profile, not the project repository |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | kk, ru, en on all 6 pages, 0 empty texts (T-03, T-14) |
| Every navigation path | PASS | Header menu on every page, mobile menu on all 6 pages, 404 has a link to Home (T-01, T-02, T-12) |
| Every asset (images, fonts, styles) | PASS | style.css, i18n.js and main.js load on all pages, also on 404 with root paths; no images, system fonts |
| Every form | PASS | Contact form: errors for bad input and mailto for good input (T-08, T-09) |
| Mobile layout | PASS | 375 px without horizontal scroll, menu button works (T-05, evidence/launch-mobile.png) |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

My first prompt gave Claude Sonnet 5.5 my requirements, the design and only real facts about me. In one answer it built six pages, i18n.js and main.js. A lot was already good: all texts were only in i18n.js, the ҚАЗ / РУС / ENG switch was there, the message was limited to 500 characters, and no projects were invented. Other things were weak: pages were empty without JavaScript, the GitHub link led to my profile instead of the project repository (my prompt gave only that link), the HTTPS redirect was commented out, and the course texts sounded like a catalogue. I committed this output unchanged (eabb0a4), so there is an honest starting point to compare later changes with.

The most useful problem appeared on the live site. In T-13, http:// showed "Not secure". I debugged it with AI and added a redirect to .htaccess. Testing it was harder than writing it: curl did not work because InfinityFree blocks non-browser tools, and the W3C validator could not open my URL, so I uploaded the files instead. Then I found that .htaccess was not on the hosting at all, and File Manager had hidden this from me. The first "redirect" I saw was probably Chrome itself. T-16 showed the problem: my 404 page stopped working (70 PASS, 1 FAIL). After I uploaded the file again, Network showed a 302 and all 71 checks passed. I learned to test the live site and check what is really on the server.

I ran a console script with 71 checks on the live site in Chrome and Edge, and ran it again after the refactoring and the review fixes. By hand I checked keyboard focus, the skip link, the mailto form in Outlook, the Kazakh letters and all three languages. Lighthouse on the home page first gave 100/100/78/90 on http; on https it gave 99/100/100/90, so the 78 was really because of http. W3C showed 0 errors on the two pages I uploaded, only empty-heading warnings. A friend tried the site on his phone: it worked, but he said there was too little text. The AI review gave 20 findings. I accepted four, corrected one and rejected two. For example, I rejected choosing the first language from the browser settings: I want every new visitor to start in English, and they can change it with one click, which the site remembers.

Some limitations remain. There is still too little text (my friend and review findings 8 and 9). Without JavaScript the pages are empty, which is the price of my first design decision. The redirect is 302, not 301. The tab order at 768 px and wider (finding 3) is not fixed, and error messages are not live regions (finding 7). InfinityFree also adds its own limits: bot protection and a free subdomain.

Next I will add more real text about me, give the plans page more details, link GitHub straight to the project repository and switch to 301. About working with AI, I learned to give it the full context, including requirements and files. It does not test the live site for me, so I have to check every claim. Separate commits also help, because each fix gets its own hash.
