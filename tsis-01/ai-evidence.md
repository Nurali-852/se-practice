# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Claude.ai (free plan), Claude Sonnet 5.5 |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | My FR, NFR, user stories and acceptance criteria from report.md §2.2–2.3, the list of pages, the constraints (static site, InfinityFree, kk/ru/en, one i18n.js file, no private data, free tools, no photo) |

### Prompt

```text
Context: I am a KBTU student (Information Systems). I am building my personal website for the course "AI-Driven Software Engineering", assignment TSIS 01. Here are my requirements, written by me:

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
| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | Site works from 360 px to 1920 px width without horizontal scroll, on screens smaller than 768 px the menu turns into a button |
| NFR-02 | Usability | Any page can be opened in max 2 clicks from any other page, language switch is in the same place on all pages |
| NFR-03 | Accessibility | Lighthouse Accessibility is 90 or more on every page, all images have alt, all form fields have labels, focus is visible when using Tab, contrast is at least 4.5:1 (WCAG AA) |
| NFR-04 | Privacy | No student ID, phone, address, grades or documents in site/ or in the URL, check W3 of tests/check_tsis.py is PASS |
| NFR-05 | Security | Site works on HTTPS, no passwords or keys in the repo, form fields are checked and have max length, external links have rel="noopener noreferrer" |
| NFR-06 | Performance | Lighthouse Performance on mobile is 85 or more, one page with all files is less than 1.5 MB, each image less than 300 KB |
| NFR-07 | Maintainability | All texts in 3 languages are in one file js/i18n.js, to add a new language you just add one more object, no inline styles, W3C validator shows 0 errors |
| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a groupmate, I want to see on the first screen who Nurali is and what he studies, so that I understand the site fast |
| US-02 | As a Kazakh-speaking visitor, I want to switch the site to Kazakh, so that I can read everything in my language |
| US-03 | As a visitor who comes back, I want the site to remember my language, so that I don't choose it again on every page |
| US-04 | As a phone user, I want the site to fit my screen, so that I don't need to zoom or scroll to the side |
| US-05 | As a teacher, I want to see which courses Nurali completed and what projects he did, so that I can understand his skills |
| US-06 | As a person who is also into drones or AI, I want to send Nurali a message through a form, so that I can contact him without his phone number |
| US-07 | As a user who uses only the keyboard, I want all links, buttons and images to be accessible, so that I can use the site without a mouse |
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

Pages: Home, About, Portfolio, Plans, Contact, plus 404.
Constraints: static site (HTML, CSS, plain JavaScript), hosted on InfinityFree (static files + PHP only), 3 languages kk/ru/en, all texts in one file js/i18n.js, no student ID, phone or address anywhere, free tools only, no photo of me.

Task (planning phase):
1. Sitemap as a text tree.
2. PlantUML use-case diagram, file design/use-case.puml: actor Visitor - view pages, switch language, read portfolio, send contact message, see 404.
3. PlantUML component diagram, file design/components.puml: HTML pages, css/style.css, js/i18n.js (translations object), js/main.js (language switch, mobile menu, form validation), browser localStorage, mail client (mailto), GitHub link.
4. Two low-fidelity wireframes in PlantUML salt: design/wireframe-desktop.puml and design/wireframe-mobile.puml (header with logo, menu and language switch; main content; footer).
5. Architecture short description: page structure, navigation, how language switching works, storage.
6. 2 design decisions with alternative and trade-off (e.g. one JS translations object vs 3 copies of HTML; multi-page vs single page).
Give every file in a separate code block with its file name.
```

### Response

Note: the response had its own code blocks; their fences are shown as ~~~ so this markdown file does not break. Nothing else is changed.

```text
## 1. Sitemap

~~~text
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
~~~

## 2. Use-case diagram

`design/use-case.puml`
~~~plantuml
@startuml
left to right direction
actor Visitor

rectangle "Personal website" {
  usecase "View pages" as UC1
  usecase "Switch language" as UC2
  usecase "Read portfolio" as UC3
  usecase "Send contact message" as UC4
  usecase "See 404 page" as UC5
  usecase "Validate form fields" as UC6
}

Visitor --> UC1
Visitor --> UC2
Visitor --> UC3
Visitor --> UC4
Visitor --> UC5

UC4 ..> UC6 : <<include>>
@enduml
~~~

## 3. Component diagram

`design/components.puml`
~~~plantuml
@startuml
package "Static site (InfinityFree)" {
  component "HTML pages\nindex, about, portfolio,\nplans, contact, 404" as HTML
  component "css/style.css" as CSS
  component "js/i18n.js\ntranslations object" as I18N
  component "js/main.js\nlanguage switch,\nmobile menu,\nform validation" as MAIN
}

database "Browser localStorage" as LS
component "Mail client" as MAIL
cloud "GitHub repository" as GH

HTML ..> CSS : uses
HTML ..> I18N : loads
HTML ..> MAIN : loads
MAIN --> I18N : reads translations
MAIN --> HTML : updates texts, lang, title
MAIN <--> LS : read / save language
MAIN --> MAIL : mailto
HTML --> GH : external link
@enduml
~~~

## 4. Wireframes

`design/wireframe-desktop.puml`
~~~plantuml
@startsalt
title Desktop: Home page
{+
  { <b>LOGO | Home | About | Portfolio | Plans | Contact | . | [ҚАЗ] | [РУС] | [ENG] }
  ==
  {
    <b>Nurali
    Information Systems, KBTU
    Short introduction text
    { [About me] | [Portfolio] | [Plans] | [Contact] }
  }
  ==
  { Footer: © 2026 Nurali | [GitHub] }
}
@endsalt
~~~

`design/wireframe-mobile.puml`
~~~plantuml
@startsalt
title Mobile (375 px): Home page, menu closed
{+
  { <b>LOGO | [ҚАЗ] | [РУС] | [ENG] | [<&menu>] }
  ==
  <b>Nurali
  Information Systems, KBTU
  Short introduction text
  [    About me    ]
  [    Portfolio    ]
  [      Plans      ]
  [     Contact     ]
  ==
  © 2026 Nurali
  [GitHub]
}
@endsalt
~~~

## 5. Architecture

`design/architecture.md`
~~~markdown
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
~~~

## 6. Design decisions

`design/decisions.md`
~~~markdown
# Design decisions

## D1. One translations object instead of 3 copies of HTML
- Alternative: separate /kk, /ru, /en folders.
- Why: layout is edited once, and the visitor stays on the same page.
- Trade-off: translation needs JavaScript, the default text may flash
  before it is replaced, and search engines may not index all languages.

## D2. Multi-page site instead of single page
- Alternative: one HTML page with sections and JavaScript routing.
- Why: real URLs, a natural 404 page, simple code.
- Trade-off: header and footer are repeated in 6 files, and each
  navigation reloads the page.
~~~

## Fix before coding
- **Language labels:** FR-06 says KZ / RU / EN, but AC-02 says "ҚАЗ". I used ҚАЗ / РУС / ENG, so update FR-06.
- **Message length:** limit it to about 500 characters. Cyrillic text gets much longer inside `mailto`, and some mail apps cut long links.
- **E-mail visibility:** `mailto` puts your address in the public code, so mention that in the privacy text.
- **InfinityFree:** enable its free SSL certificate for NFR-05. Also test Lighthouse on the live site early, because the host's browser check can interfere with automated tools.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

I used most of it. The sitemap and both diagrams match my requirements: all 5 pages are there, the use-case diagram has the actions from my user stories, and the component diagram shows that main.js reads texts from i18n.js and saves only the language in localStorage. I saved the diagrams and wireframes in design/ without changes and ran python tests/check_tsis.py: D1 and D2 are PASS.

Useful things it found that I did not see myself: FR-06 says "KZ / RU / EN" but AC-02 says "ҚАЗ". The baseline is already committed in CP1, so I don't change it; on the site the buttons will be ҚАЗ / РУС / ENG, so AC-02 can be tested as it is written. It also said that a long Cyrillic message can be cut in a mailto link, so for the "max length" from NFR-05 I will use 500 characters for the message. And it reminded that my e-mail will be visible in the page code because of mailto, so I will write this in the privacy text on the Contact page.

Not perfect: the wireframes are very simple and show only the Home page, and the architecture adds a .htaccess file and English as default language that I did not ask for. I kept .htaccess because the 404 page needs it on InfinityFree, and English as default is ok for me. The trade-offs in the decisions are real (text flash before JS replaces it, header repeated in 6 files), I agree with them.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Claude.ai (free plan), Claude Sonnet 5.5 |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Same chat as Exchange 1, so it had my FR, NFR, US and AC and its own design; plus my real facts, the list of files, the constraints (static, InfinityFree, kk/ru/en in one i18n.js, ҚАЗ / РУС / ENG, message max 500, no private data) |

### Prompt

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

### Response

```text
I built `site.zip` with all the files for `site/`. Only the JavaScript syntax was checked, so I haven't tested it in a browser or run Lighthouse, the W3C validator or `check_tsis.py`.
Before you submit:

* School name: your requirements say RFMSh, but this message says NSPM. I used NSPM, so update FR-02 to match.
* GitHub link: `github.com/Nurali-852` is your profile, not the project itself. For FR-03 and AC-05, use the repository link if it's public (check that it contains no keys, and ask your teammate first).
* Kazakh text: read it once yourself, especially the technical terms such as «санамалау комбинаторикасы» and «себет логикасы», and compare them with what your university uses.
* Texts and JavaScript: the HTML contains only translation keys, so pages are almost empty with JavaScript off.
* Upload: put the contents of `site/` directly into `htdocs`, because the 404 page uses root paths.

[... 12 files omitted: site.zip with site/.htaccess, 404.html, about.html, AGENTS.md, contact.html, index.html, plans.html, portfolio.html, README.md, css/style.css, js/i18n.js, js/main.js, as committed unchanged in eabb0a4]
```

### My evaluation

<!-- Write below this line -->

Mostly good. All 12 files came, the texts are only in js/i18n.js with kk:, ru:, en: objects, the HTML has only data-i18n keys, the buttons are ҚАЗ / РУС / ENG like in AC-02, and the form has the 500 character limit for the message. It used only my facts: no invented projects or awards, the Django project is called a team project and only my part (cart, catalog view, login page) is described. The privacy text says that my e-mail is visible in the code because of mailto. I committed it without any changes in eabb0a4, and tests/check_tsis.py shows W1-W6 PASS for site/.

Problems: it did not test it in a browser, so I still have to test everything myself (§7). Without JavaScript the pages are almost empty, this is the minus of my design decision 1, I keep it as a known limitation. The GitHub link goes to my profile, not to the repository. The Kazakh terms like "санамалау комбинаторикасы" and "себет логикасы" I need to check myself. Its note about RFMSh in FR-02 is not right anymore: my FR-02 already says NSPM.

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Claude.ai (free plan, new chat on another account because the first one ran out of free limits), Claude Sonnet 5.5 |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | New chat, so I gave everything again: my FR, NFR, US and AC tables, the architecture table from §4.3, a repository map of site/, the live URL, the constraints, and the 9 site files attached (6 HTML, style.css, main.js, i18n.js) |

### Prompt

```text
[Message 1, new chat on another free Claude account, with the 9 site files attached. The chat cut it after this line:]
Context: I am a KBTU student (Information Systems). I am building my personal website for the course "AI-Driven Software Engineering", assignment TSIS 01. I started in another chat with Claude, it ran out of free limits, so I give you the full context again.

The site is static (HTML, CSS, plain JavaScript, no framework), in Kazakh, Russian and English, hosted on InfinityFree (free subdomain, automatic system SSL), live at https://nurali-myrzaly.infinityfree.io
Constraints: free tools only, no student ID, phone, address, grades, documents or photo on the site, all texts in one file js/i18n.js, language buttons ҚАЗ / РУС / ENG, message in the contact form max 500 characters.

My requirements (written by me):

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
| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | Site works from 360 px to 1920 px width without horizontal scroll, on screens smaller than 768 px the menu turns into a button |
| NFR-02 | Usability | Any page can be opened in max 2 clicks from any other page, language switch is in the same place on all pages |
| NFR-03 | Accessibility | Lighthouse Accessibility is 90 or more on every page, all images have alt, all form fields have labels, focus is visible when using Tab, contrast is at least 4.5:1 (WCAG AA) |
| NFR-04 | Privacy | No student ID, phone, address, grades or documents in site/ or in the URL, check W3 of tests/check_tsis.py is PASS |
| NFR-05 | Security | Site works on HTTPS, no passwords or keys in the repo, form fields are checked and have max length, external links have rel="noopener noreferrer" |
| NFR-06 | Performance | Lighthouse Performance on mobile is 85 or more, one page with all files is less than 1.5 MB, each image less than 300 KB |
| NFR-07 | Maintainability | All texts in 3 languages are in one file js/i18n.js, to add a new language you just add one more object, no inline styles, W3C validator shows 0 errors |
| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a groupmate, I want to see on the first screen who Nurali is and what he studies, so that I understand the site fast |
| US-02 | As a Kazakh-speaking visitor, I want to switch the site to Kazakh, so that I can read everything in my language |
| US-03 | As a visitor who comes back, I want the site to remember my language, so that I don't choose it again on every page |
| US-04 | As a phone user, I want the site to fit my screen, so that I don't need to zoom or scroll to the side |
| US-05 | As a teacher, I want to see which courses Nurali completed and what projects he did, so that I can understand his skills |
| US-06 | As a person who is also into drones or AI, I want to send Nurali a message through a form, so that I can contact him without his phone number |
| US-07 | As a user who uses only the keyboard, I want all links, buttons and images to be accessible, so that I can use the site without a mouse |
| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | visitor opens the public URL on PC | Home page loads | name, "Information Systems, KBTU" and buttons to other pages are visible without scrolling |
| AC-02 | US-02 | visitor is on portfolio.html in English | he clicks "ҚАЗ" | the same page is shown in Kazakh, `<html lang="kk">` is set and the tab title is in Kazakh |
| AC-03 | US-03 | visitor chose Russian before | he opens another page or reloads | the page is in Russian |
| AC-04 | US-04 | browser width is 375 px | any page is opened | no horizontal scroll, menu opens with a button, text is readable without zoom |
| AC-05 | US-05 | visitor is on Portfolio page | he opens the courses and projects blocks | every course and project has a short

[Message 2, the rest:]
Sorry, my message was cut. Here is the rest. Please answer in English.

| AC-05 | US-05 | visitor is on Portfolio page | he opens the courses and projects blocks | every course and project has a short description, the project says it was a team project and its GitHub link opens in a new tab, and there are no grades |
| AC-06 | US-06 | visitor is on Contact page | he sends the form with an empty field or a wrong e-mail | an error in the current language appears near the field and nothing is sent |
| AC-07 | US-06 | all fields are filled correctly | he presses "Send" | the mail app opens with my e-mail, subject and message already filled |
| AC-08 | US-07 | visitor uses only the keyboard | he presses Tab on any page | every link and button gets a visible focus in normal order and every image has alt |

My architecture:

| | |
| --- | --- |
| Page or component structure | 6 HTML pages (index, about, portfolio, plans, contact, 404), one css/style.css, js/i18n.js with all texts and js/main.js with the logic. Every page has the same header (logo, menu, language switch), main and footer |
| Navigation | All 5 main pages are in the header, so every page is 1 click away. Below 768 px the menu opens with a button, the language switch stays visible outside the menu. 404 is not in the menu and has a link to Home |
| Language switching | Elements have data-i18n keys, main.js takes the texts from the I18N object (kk, ru, en) and replaces them on the same page, also sets html lang and the tab title. The choice is saved, on load the saved language is used, otherwise English |
| Storage | Only the language code in browser localStorage (in try/catch). No server, no database, form data is not saved anywhere, it just opens a mailto link |

Repository map (folder tsis-01/site/):
- index.html, about.html, portfolio.html, plans.html, contact.html, 404.html
- css/style.css
- js/i18n.js (all texts, objects kk, ru, en)
- js/main.js (language switch, mobile menu, contact form validation, mailto)
- .htaccess (ErrorDocument 404, commented HTTPS redirect)
- README.md, AGENTS.md
Task: the testing phase.
Write a manual test plan of 14 tests, numbered T-01..T-14, that covers all of these categories at least once: navigation, language switching, responsive layout, links, forms, accessibility, browser compatibility, error handling (404, invalid form), deployed-site checks (HTTPS, Kazakh letters ә ғ қ ң ө ұ ү һ і shown correctly on the live site).
For each test give: ID, category, exact steps, expected result, which AC it covers. Every AC-01..AC-08 must be covered by at least one test.
Also tell me how to run Lighthouse and the W3C validator (validator.w3.org) on the live site, and what to paste into my report.
Do not invent results: I will run the tests myself and write what I observed.
```

### Response

```text
[Response to message 1, the model answered in Kazakh by itself:]
Контекстті толық түсіндім, рахмет. Сайттың қазіргі күйі менің алдымда: 7 файл (бес бет, 404, CSS, i18n.js, main.js), үш тіл, форма, құпиялылық мәтіні бар.
Бірақ соңғы хабарламаңда нақты сұрақ немесе тапсырма жоқ. Бірінші құжат «AC-05 ... every course and project has a short» деген жерден үзіліп қалған, сондықтан сіз нені сұрағыңыз келгенін білмеймін.
Қазір файлдарды қарап шыққанда мына жерлерді байқадым, соның бірі сіздің мақсатыңыз болуы мүмкін:

1. 404.html абсолютті жолдарды (`/css/style.css`, `/index.html`) қолданады. Бұл InfinityFree-де түбірлік доменде жұмыс істейді, бірақ папка ішінде тексерсеңіз стиль жүктелмейді.
2. hreflang сілтемелері `?lang=` параметрін қолданады, бірақ `x-default` жоқ.
3. Контраст: `.lang button[aria-pressed="true"]` және `.btn` ақ мәтін `#1747a6` фонында, бұл WCAG AA-дан өтеді (шамамен 7:1). `--muted` (`#46556e`) ақ фонда да өтеді.
4. NFR-07: «no inline styles» талабы орындалған, HTML-да `style=` жоқ.
5. NFR-02 (2 клик): меню әр бетте бар, сондықтан орындалады.

Мына нұсқалардың қайсысы керек екенін айтыңыз:

* осы кодты NFR/AC талаптарына қарсы тексеріп, нақты ақаулар тізімін жасау;
* `tests/check_tsis.py` файлын (W3 privacy тексерісі) жазу;
* AC-05 және одан кейінгі қабылдау критерийлерін аяқтау (үзілген құжаттың жалғасын жіберсеңіз);
* нақты бір бетті немесе мәтінді өзгерту.

Не істеу керектігін жазсаңыз, бірден бастаймын.

[Response to message 2:]
# Manual test plan for the live site

**Base URL:** https://nurali-myrzaly.infinityfree.io

**Setup before every test unless a test says otherwise:**
- Use a clean state: open an Incognito/Private window, or in DevTools go to Application → Local Storage → delete the `lang` key.
- With no saved language the site must open in English.
- Default test browser: desktop Chrome, window 1920×1080. Record the browser name and version in your report.

---

## T-01. Home first screen
**Category:** Navigation / content · **Covers:** AC-01
**Steps:**
1. Open `/index.html` (or the bare URL) at 1920×1080, without scrolling.
2. Repeat at 1366×768.

**Expected:** Without scrolling you see the name "Nurali Myrzaly" as the main heading, the line "Information Systems, KBTU", the short intro, and four buttons (About, Portfolio, Plans, Contact).

## T-02. Navigation between all pages
**Category:** Navigation · **Covers:** AC-01 (buttons to other pages)
**Steps:**
1. On Home, click each of the 4 buttons in turn, using Back after each.
2. From each of the 5 main pages, click every other link in the header menu.
3. Click the logo on every page.
4. On each page, check which menu link is marked current and where the language buttons are.

**Expected:**
- Every link opens the correct page in one click, so any page is reachable in at most 2 clicks.
- The logo opens Home.
- The current page's link is bold/underlined (`aria-current="page"` in DevTools).
- The ҚАЗ / РУС / ENG buttons are in the same place on all pages.

## T-03. Language switching on the same page
**Category:** Language switching · **Covers:** AC-02
**Steps:**
1. Open `/portfolio.html` with no saved language (English).
2. Right-click, Inspect, and note `<html lang>` and the tab title.
3. Click **ҚАЗ**.
4. Click **РУС**, then **ENG**.

**Expected:**
- After step 3 you stay on `portfolio.html` and all visible texts, the menu and the footer change to Kazakh.
- `<html lang="kk">` is set, the tab title is `Портфолио — Нурали Мырзалы`, and the ҚАЗ button has `aria-pressed="true"`.
- РУС gives `lang="ru"` and `Портфолио — Нурали Мырзалы`, with the RU texts.
- ENG gives `lang="en"` and `Portfolio — Nurali Myrzaly`.
- No text stays in the old language.

## T-04. Language is remembered
**Category:** Language switching · **Covers:** AC-03
**Steps:**
1. Clean state. On Home, click **РУС**.
2. Open About via the menu, then Contact, then Plans.
3. Press F5 on Plans.
4. Close the tab, open a new one, and open the site URL again.
5. Open `/contact.html?lang=kk`, then open `/about.html` without the parameter.
6. In DevTools, check Application → Local Storage → `lang`.

**Expected:**
- Steps 2–4: every page is in Russian.
- Step 5: the second page opens in Kazakh, because the `?lang=` value was saved.
- Step 6: the `lang` key holds the last chosen code.
- With a cleared state the site opens in English.

## T-05. Responsive layout at 375 px
**Category:** Responsive layout · **Covers:** AC-04
**Steps:**
1. DevTools → Toggle device toolbar → Responsive, width **375**.
2. Open all 6 pages (Home, About, Portfolio, Plans, Contact, 404).
3. On each page, paste in the Console: `document.documentElement.scrollWidth <= document.documentElement.clientWidth`
4. Check that the menu is hidden and the ☰ button is visible.
5. Click ☰, then press Esc.
6. Check that the ҚАЗ/РУС/ENG buttons are visible outside the menu.
7. Read the text without zooming.

**Expected:**
- The console prints `true` on every page, with no sideways scroll.
- ☰ opens the menu (`aria-expanded="true"`).
- Esc closes it and returns focus to the button.
- The language buttons stay visible.
- The text is readable without zoom.

## T-06. Responsive range and breakpoint
**Category:** Responsive layout · **Covers:** AC-04
**Steps:**
1. For widths 360, 767, 768, 1024 and 1920, open Home and Contact.
2. At each width run the scrollWidth check from T-05.
3. At 767 and 768 look at the header.

**Expected:**
- No horizontal scroll at any width.
- At 767 the ☰ button is shown and the menu is collapsed.
- At 768 the ☰ button is gone and the menu is a horizontal row.
- The form fields fit the screen at 360.

## T-07. Links and Portfolio content
**Category:** Links · **Covers:** AC-05
**Steps:**
1. On `/portfolio.html` read the Courses, Projects and Achievements blocks (do this in all three languages).
2. Click "My GitHub" in the Projects block.
3. In DevTools Elements, check the `rel` and `target` of every external link on Portfolio, Contact and the footer.
4. On Contact, click the e-mail link.

**Expected:**
- Each of the 2 courses and the project has a short description.
- The project text says it was a team project of two people, and there are no grades anywhere.
- The GitHub link opens `github.com/Nurali-852` in a new tab, and every external link has `target="_blank"` and `rel="noopener noreferrer"`.
- The e-mail link opens a mail composer addressed to your address.
- No internal link leads to an error page.

## T-08. Contact form with invalid data
**Category:** Forms / error handling (invalid form) · **Covers:** AC-06
**Steps:**
1. Open `/contact.html` in English and press Send with all fields empty.
2. Fill the name with only spaces.
3. Enter these e-mails one by one and press Send each time: `abc`, `a@b`, `a@b.c`.
4. Try typing or pasting 501+ characters into Message, and 101+ into Name.
5. While errors are shown, click **РУС**, then **ҚАЗ**.
6. Check that the mail app does not open.

**Expected:**
- Under each bad field an error appears: "Please fill in this field." / "Enter a valid e-mail, for example name@example.com." The field gets a red border and `aria-invalid="true"`, and focus moves to the first bad field.
- Nothing is sent and no mail app opens.
- The textarea stops at 500 characters and Name at 100, so 501+ cannot be entered.
- Step 5: the shown errors switch to Russian and then Kazakh.

## T-09. Contact form with valid data
**Category:** Forms · **Covers:** AC-07
**Steps:**
1. Make sure a mail app or webmail handler is set for mailto links (otherwise nothing will open, so record that).
2. Fill Name `Test User`, E-mail `test@example.com`, Message `Hello, test`, then press Send.
3. Repeat with a Kazakh message, e.g. one sentence with ә, қ, ң.
4. Do not actually send the draft; close it.

**Expected:**
- The mail app opens with To = your e-mail from the page.
- Subject = `Message from your website: Test User`.
- Body = the message, an empty line, then name and e-mail.
- The status text "Your mail app should open…" appears on the page.
- The Kazakh letters in the body are not corrupted.

## T-10. Keyboard accessibility
**Category:** Accessibility · **Covers:** AC-08
**Steps:**
1. On each page click on empty space, then press Tab repeatedly (Shift+Tab to go back).
2. Note the order. On Contact continue through all form fields and the Send button.
3. Open and close the menu at 375 px using only Enter/Space/Esc.
4. In the Console run: `[...document.images].filter(i => !i.alt).length` and `document.images.length`.
5. Click each form label and see which field gets focus.

**Expected:**
- The first Tab shows the "Skip to content" link, and Enter on it jumps to the main content.
- After that the order is logo, language buttons, ☰ (only below 768 px), menu links, page content, footer.
- Every focused element has a clearly visible outline.
- The menu is fully usable by keyboard.
- Every `<img>` has `alt`. The site as built may have no `<img>` at all (the logo is an inline SVG with a text alternative for screen readers), so write the actual count you see.
- A label click focuses its field.

## T-11. Browser compatibility
**Category:** Browser compatibility · **Covers:** AC-02, AC-03, AC-04, AC-07
**Steps:** Run this short checklist in at least three browsers, for example Chrome, Firefox, and Edge or Safari. If you can, also use a real phone.
1. Switch languages on Portfolio.
2. Reload and open another page (language remembered).
3. Use the mobile menu on a narrow window.
4. Submit the invalid form, then the valid form (mailto).
5. Check that the Kazakh letters render in all browsers.

**Expected:** The same results as T-03, T-04, T-05, T-08 and T-09 in every browser, with no layout differences that hurt reading. Write down the browser name and version for each one.

## T-12. 404 page
**Category:** Error handling (404) · **Covers:** FR-09 (no AC)
**Steps:**
1. Set the saved language to Kazakh (click ҚАЗ on any page).
2. Open `https://nurali-myrzaly.infinityfree.io/no-such-page.html` and also `/abc/xyz`.
3. In DevTools → Network, check the status code of the main document.
4. Click the back link.
5. Repeat with Russian and English saved.

**Expected:**
- Your own 404 page appears, styled (the CSS loads) and in the saved language, with the heading "404: бет табылмады" and a Home link.
- The status is 404.
- The link opens `index.html`.
- If you see the hosting provider's own error page instead, record exactly what appears. This is a finding, not something to hide.

## T-13. Deployed site: HTTPS
**Category:** Deployed-site checks · **Covers:** NFR-05
**Steps:**
1. Open `https://nurali-myrzaly.infinityfree.io`.
2. Click the padlock icon, then "Connection is secure", then Certificate. Note who issued it and the expiry date.
3. Open the Console and Network tabs and look for mixed-content warnings (any `http://` resource).
4. Open `http://nurali-myrzaly.infinityfree.io` and note whether it redirects to https.
5. Check that the address bar URL never contains personal data.

**Expected:**
- The page loads over https with a valid certificate and no browser warning.
- There are no mixed-content messages, and all resources load over https.
- Write down what the http:// version does. The redirect in `.htaccess` is currently commented out, so it may not redirect, and that is fine to record.

## T-14. Deployed site: Kazakh letters
**Category:** Deployed-site checks · **Covers:** AC-02
**Steps:**
1. Open the live site with `?lang=kk` and find each letter on the page listed below.
2. In DevTools → Network, click the HTML page and check that the `Content-Type` response header has `charset=utf-8` (if the header has no charset, the `<meta charset="utf-8">` in the page is still the fallback).
3. Check the tab title as well.

| Letter | Where to look (page → text) |
| --- | --- |
| ә | Home → "Сәлем!" |
| ғ | Contact → privacy, "бағалар" |
| қ | About → "Қазақстан-Британ…" |
| ң | Portfolio → "Терең оқыту" |
| ө | Plans → "жөнінде" |
| ұ | About → "Ұлттық" |
| ү | Home → "жүйелер" |
| һ | I found no word with һ in the current Kazakh texts. Write "not used on the site", or add a test word if you want it checked. |
| і | Portfolio → "Жетістіктер" |

**Expected:** Every letter is shown correctly, with no `?`, empty squares or garbled characters (like `Ð°`), in page text, the title and the mailto body.

---

## AC coverage

| AC | Tests |
| --- | --- |
| AC-01 | T-01, T-02 |
| AC-02 | T-03, T-11, T-14 |
| AC-03 | T-04, T-11 |
| AC-04 | T-05, T-06, T-11 |
| AC-05 | T-07 |
| AC-06 | T-08 |
| AC-07 | T-09, T-11 |
| AC-08 | T-10 |

All your categories are covered: navigation (T-01, T-02), language (T-03, T-04), responsive (T-05, T-06), links (T-07), forms (T-08, T-09), accessibility (T-10), browser compatibility (T-11), error handling (T-08, T-12) and deployed-site checks (T-13, T-14).

---

## Running Lighthouse on the live site

1. Use desktop Chrome in an Incognito window, so extensions don't change the scores.
2. Open the page (e.g. `https://nurali-myrzaly.infinityfree.io/portfolio.html`), press F12, and open the **Lighthouse** tab.
3. Choose **Navigation** mode. Tick Performance, Accessibility, Best practices and SEO.
4. Choose **Mobile** (NFR-06 is about mobile performance), then click **Analyze page load**.
5. Repeat for all pages: Home, About, Portfolio, Plans, Contact, and 404 (open a non-existent URL). Lighthouse may flag the 404 page for its HTTP status in SEO, so record that honestly.
6. Performance varies between runs, so run each page 3 times and write down all values.
7. For NFR-06 weight, open DevTools → Network, reload with cache disabled, and read the transferred size at the bottom. It should be under 1.5 MB per page, and there are no large images.

**Paste into the report:**
- A table with one row per page and columns for Performance (mobile), Accessibility, Best practices and SEO, filled with your own numbers.
- The date, Chrome version, mobile/desktop mode, and the URL.
- One screenshot of the score circles per page, or at least for the worst page.
- For every score below target (Accessibility under 90, Performance under 85): the names of the failed audits and what you changed. Add the new result after the fix.

## Running the W3C validator

1. Go to https://validator.w3.org/ and use the **Validate by URI** tab.
2. Enter the full live URL of one page and click **Check**. Do this for all 6 pages.
3. Free hosts sometimes show non-browser tools a JavaScript or cookie check page instead of your HTML. Open "Show source" in the result and make sure it is really your page. If not, use **Validate by Direct Input** and paste the page's source (Ctrl+U in the browser), or use **Validate by File Upload** with the local `.html` file.
4. The validator checks the static HTML only, not texts that JavaScript inserts, which is expected.

**Paste into the report:**
- A table with one row per page: URL, date, number of errors, number of warnings.
- The validator's summary line, e.g. "Document checking completed. No errors or warnings to show", copied exactly as you see it.
- A screenshot for at least one page.
- If there are errors, the message text, the line number, and what you fixed, followed by the re-check result. The requirement NFR-07 is **0 errors**.

## What to record for each test in the report

| Test ID | Date | Browser / device | Result (Pass/Fail) | What I observed | Screenshot or evidence | Bug / fix, if any |
| --- | --- | --- | --- | --- | --- | --- |

Fill the "observed" column with what actually happened, even when it differs from the expected result. A failed test with a fix and a re-test is better evidence than an unexplained pass.
```

### My evaluation

<!-- Write below this line -->

Good and useful. It gave 14 tests T-01..T-14 with exact steps and expected results, every AC-01..AC-08 is covered and all 9 categories from the task are there, so I use this plan for §7.2 and §7.1. Good details I would not think about myself: the console check scrollWidth <= clientWidth for horizontal scroll, checking aria-pressed and aria-expanded, the http:// version of the site, the charset header on the live site, and the warning that InfinityFree can show a JS check page to the W3C validator.

Problems: my first message was cut by the chat at AC-05, the model did not get the task and answered in Kazakh by itself, so I had to send the rest in a second message and ask for English. In the table of Kazakh letters it says there is no word with һ on the site, so I will write "not used". It also says the site may have no img at all, so the alt test is about the count I really see. The results in §7.2 are only what I observed myself, the AI did not give any results.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Claude.ai (free plan, the same new chat as Exchange 3), Claude Sonnet 5.5 |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Same new chat as Exchange 3, so it had my FR, NFR, US, AC, the architecture, the repository map, the live URL and the 9 site files, plus the bug from T-13, the Lighthouse result and the current .htaccess |

### Prompt

```text
Debugging. Bug found in my test T-13: when I open http://nurali-myrzaly.infinityfree.io (without s), Chrome shows "Not secure" and the page stays on http, it is not redirected to https. Lighthouse also ran on the http URL and gave Best Practices 78. The https version works and has a valid certificate. Hosting: InfinityFree free subdomain with the automatic system-wide SSL certificate.
Current site/.htaccess:
ErrorDocument 404 /404.html

# Enable after the SSL certificate is installed:
# RewriteEngine On
# RewriteCond %{HTTPS} off
# RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

Find the cause and give the minimal fix for .htaccess that works on InfinityFree without a redirect loop, and tell me exactly how to check the fix on the live site.
```

### Response

Note: the response had its own code blocks; their fences are shown as ~~~ so this markdown file does not break. Nothing else is changed.

```text
Cause
The HTTPS redirect in your `.htaccess` is commented out (every line starts with `#`), so Apache never redirects `http://` to `https://`. Your certificate is fine, but nothing sends visitors to the secure URL.
Your Best Practices 78 is very likely the same problem. Lighthouse tests whatever URL you give it, and on `http://` it fails the "Uses HTTPS" audit. Re-run it on the `https://` URL and read the failed audits there.
Minimal fix
Replace the whole file with this:

~~~apache
ErrorDocument 404 /404.html

RewriteEngine On
RewriteCond %{HTTPS} !=on
RewriteCond %{HTTP:X-Forwarded-Proto} !https
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=302]
~~~

* The two `RewriteCond` lines are joined by AND. The redirect happens only if the request is not HTTPS according to either the server variable or the proxy header. That is what protects against a loop when SSL is handled by a proxy in front of Apache.
* It uses `R=302` for now. Browsers cache a 301 permanently, so a wrong rule would be hard to undo while testing. After the checks below pass, change `302` to `301`.
* `REQUEST_URI` keeps the path and the query string, so `?lang=kk` survives the redirect.
* The file must stay in the web root (`htdocs/`), next to `index.html`.

I can't see InfinityFree's server setup, so I can't promise there is no loop. If a loop happens, the test below shows it right away.
How to check on the live site
1. Redirect from http (the bug itself)
Run this in a terminal (Windows 10+ and macOS/Linux have `curl`):

~~~
curl -I http://nurali-myrzaly.infinityfree.io/portfolio.html?lang=kk
~~~

Expected: `HTTP/1.1 302` (later `301`) and `Location: https://nurali-myrzaly.infinityfree.io/portfolio.html?lang=kk`.
2. No loop on https

~~~
curl -I https://nurali-myrzaly.infinityfree.io/portfolio.html?lang=kk
~~~

Expected: `HTTP/1.1 200` with no `Location` header.
3. In the browser

* Open an Incognito window, press F12 → Network, tick Preserve log, and open `http://nurali-myrzaly.infinityfree.io`.
* Expected: the first request is 302/301, then a 200 on https. The address bar shows `https://` with no "Not secure" label.
* If you see `ERR_TOO_MANY_REDIRECTS`, you have a loop. Go to the fallback below.

4. Other paths

* `http://nurali-myrzaly.infinityfree.io/no-such-page` should redirect to https and then show your 404 page with status 404.
* `http://nurali-myrzaly.infinityfree.io/css/style.css` should redirect too.

5. Mixed content
On the https page, check the Console for mixed-content warnings. Your code uses only relative links and https GitHub links, so there should be none.
6. Lighthouse again
Run it on `https://nurali-myrzaly.infinityfree.io/` (mobile, Incognito). Compare Best Practices before and after, and write down any audit that still fails.
7. Switch to 301
When steps 1–5 pass, change `R=302` to `R=301`, upload, and repeat steps 1 and 3.
Fallback if there is a loop
Remove the rewrite rules, keep only `ErrorDocument 404 /404.html`, and add this at the top of `js/main.js`:

~~~js
if (location.protocol === 'http:' && location.hostname !== 'localhost') {
  location.replace('https://' + location.host + location.pathname + location.search + location.hash);
}
~~~

This works only after the page has loaded, so it is weaker than a server redirect. Say so in your report.
For the report

* Bug: `http://` stayed on http and showed "Not secure" (T-13).
* Cause: the redirect block in `.htaccess` was commented out.
* Fix: the rule above.
* Re-test: the curl output from steps 1 and 2, a screenshot of the Network tab, and the new Lighthouse Best Practices score. Include the actual numbers you observe.
```

### My evaluation

<!-- Write below this line -->

Correct cause: the redirect in .htaccess was commented out. I used the fix exactly (R=302) and committed it in 733452d. The curl checks did not work: curl got "Empty reply from server" and "server closed abruptly", because InfinityFree blocks programs that are not a browser (same as the W3C validator). In the browser http:// opened as https://, but later I found that .htaccess was not on the hosting at all, File Manager did not show it, so that first time it was probably Chrome that upgraded to https by itself. After I uploaded .htaccess again (29372d7) the Network tab shows plans.html 302 and then 200 on https (evidence/t13-redirect-302.png), so the server redirect really works now (T-15). The same missing file also broke my 404 page (the script showed 70 PASS 1 FAIL, T-16), after re-upload it is 71 PASS. I kept 302 and did not switch to 301 yet, I noted it as a limitation.

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Claude.ai (free plan, the same new chat as Exchange 3), Claude Sonnet 5.5 |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Same new chat as Exchange 3, so it had my FR, NFR, US, AC, the architecture, the repository map, the live URL and the 9 site files, plus the request to keep the behaviour and the tests I have |

### Prompt

```text
Refactoring. Look at js/main.js (attached before). Suggest a small refactoring for maintainability WITHOUT changing behaviour: better names, less duplication, clearer structure. Keep all texts in js/i18n.js. Give the full new main.js, explain every change in a short list, and tell me which of my tests (language switch, remembered language, mobile menu, form validation) I must re-run after it.
```

### Response

Note: the response had its own code blocks; their fences are shown as ~~~ so this markdown file does not break. Nothing else is changed.

```text
## New `js/main.js`

~~~js
(function () {
  'use strict';

  const STORAGE_KEY = 'lang';
  const DEFAULT_LANG = 'en';
  const FIELD_LIMITS = { name: 100, message: 500 };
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
~~~

## What changed

1. **Everything is wrapped in a function** `(function () { ... })();`, so `lang`, `page`, `form` and the others are no longer global variables and cannot clash with `I18N` from `i18n.js`. I also added `'use strict'`. The old code had no undeclared variables, so nothing changes.
2. **Magic values became named constants:** `STORAGE_KEY`, `DEFAULT_LANG`, `FIELD_LIMITS` and `EMAIL_PATTERN`. The values are the same as before.
3. **Better names:**
   - `LANGS` is now `supportedLangs`.
   - `page` is now `pageId`.
   - `lang` is now `currentLang`.
   - `load`/`save` are now `readSavedLang`/`saveLang`.
   - `apply` is now `setLanguage`.
   - `show` is now `showMessage`.
   - `errorKey` is now `getErrorKey`.
   - `firstBad` is now `firstInvalid`.
   - `status` is now `statusEl`.
4. **Less repetition:** the new `t(key)` helper replaces the repeated `I18N[lang][key]`, and `isSupported(code)` replaces the repeated `LANGS.includes(...)`.
5. **One function per job:** the long top-level script was split into `initLanguage`, `initMenu` and `initContactForm`. The old inline click handler was split into `createLanguageButtons` and `updateUrlLang`, and the submit handler into `validateFields` and `buildMailtoUrl`. The start of the file now shows the order at a glance: language, menu, form.
6. **Same order of execution as before:** the buttons are created first, then the `?lang=` value is saved, then the language is applied. This order matters, because `setLanguage` sets `aria-pressed` on buttons that must already exist.
7. **Left unchanged on purpose:** the e-mail field has no length check in code (only `maxlength="254"` in the HTML), exactly as in the old version. If you want a check there, that is a behaviour change, so do it as a separate step. All texts stay in `js/i18n.js`, and no HTML or CSS file needs to change.

## Tests to re-run (numbers from my test plan)

After uploading, press **Ctrl+F5** or turn on "Disable cache" in DevTools, because the browser may keep the old `main.js`.

- **Language switch: T-03** on all three languages. Check `<html lang>`, the tab title and `aria-pressed`.
- **Remembered language: T-04**, including the `?lang=kk` case and the clean-state check (English by default). The `?lang=` handling was moved into two functions, so test it carefully.
- **Mobile menu: T-05 and T-10 step 3.** Test the ☰ button, `aria-expanded`, and Esc closing the menu and returning focus.
- **Form validation: T-08**, including the language switch while errors are shown. This checks that `showMessage` still keeps the `data-i18n` key.
- **Valid form: T-09.** You did not list it, but `buildMailtoUrl` was extracted, so check the subject, the body and the Kazakh letters again.
- **404 page: T-12.** `initContactForm` now returns early when the page has no form, so this checks that the 404 page still works.

Also open all 6 pages once with the Console open and confirm there are no red errors, then repeat T-03 and T-08 in a second browser (T-11). Write in your report that the refactoring was behaviour-preserving and the tests above were re-run, with the results you observed.
```

### My evaluation

<!-- Write below this line -->

Good refactoring: it wrapped main.js in a function with 'use strict', made named constants (STORAGE_KEY, DEFAULT_LANG, FIELD_LIMITS, EMAIL_PATTERN), gave better names (apply to setLanguage, show to showMessage) and split the code into initLanguage, initMenu and initContactForm. I took the new main.js without my own changes and committed it in 9f7c451. To check that the behaviour did not change I uploaded it, pressed Ctrl+F5 and ran my console script again on the live site: 71 PASS, 0 FAIL in Chrome, no red errors in the Console (T-17). It honestly said that the e-mail has no JS length check, this came back in the review as finding 12.

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Claude.ai (free plan, the same new chat as Exchange 3), Claude Sonnet 5.5 |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Same new chat as Exchange 3, so it had my FR, NFR, US, AC, the architecture, the repository map, the live URL and the 9 site files, plus my four review areas: requirements, security, accessibility, maintainability |

### Prompt

```text
Code review. You are a strict reviewer. Review my site (all files attached before) against:
1) my requirements FR-01..FR-09, NFR-01..NFR-07 and acceptance criteria AC-01..AC-08 from the beginning of this chat,
2) security (HTTPS, secrets, input validation, external links),
3) accessibility (labels, focus, contrast, lang attribute, keyboard, screen readers),
4) maintainability (duplication, separation of content and presentation, naming).
List numbered findings. For each: file and line or element, which requirement or area it is about, severity (high/medium/low), and a concrete fix. Do not praise, only findings. At least 6 findings.
```

### Response

```text
# Code review: findings

Sorted by severity. The HTML files are single-line, so I name the element or selector instead of a line number. I could not review `tests/check_tsis.py`, `.htaccess` behaviour on the server, `README.md` or `AGENTS.md`, because I have not seen their contents or the live response headers.

## High

**1. `.htaccess`: the HTTPS redirect is commented out.**
- **Area:** NFR-05 (security).
- **Problem:** `http://` stays on http and Chrome shows "Not secure".
- **Fix:** Use the rule from my previous answer, with `RewriteCond %{HTTPS} !=on` and the `X-Forwarded-Proto` condition. Test it with `curl -I` for 302 first, then 301. Add `Strict-Transport-Security` only after the redirect works.

## Medium

**2. All HTML files: every `data-i18n` element is empty in the source.**
- **Elements:** the nav links, the logo's `.sr` text, `<h1>`, `<p>` and the skip link.
- **Area:** NFR-03, NFR-06, NFR-07, FR-01..FR-05.
- **Problem:** If `i18n.js` or `main.js` fails to load, or JS is disabled, the page has no text and no usable navigation. Before the script runs, the page also renders empty and then fills in, which hurts LCP and CLS and makes the W3C validator report empty-heading warnings. Search engines see only the static `<title>` and description (English).
- **Fix:** Put the English text into the HTML as a fallback. To keep texts in one file, generate the HTML from `I18N.en` with a small Python build script, or add a test that checks the HTML fallbacks equal `I18N.en`. Add a `<noscript>` line as well.

**3. `css/style.css`: `nav { order: 1 }` and `.lang { order: 2 }` in the 768 px media query.**
- **Area:** NFR-03 and AC-08 (WCAG 2.4.3, 1.3.2).
- **Problem:** The DOM order is logo, language buttons, ☰, nav. Visually, at 768 px and above, the nav comes before the language buttons. Tab goes through the language buttons first, so the order does not match the screen.
- **Fix:** Remove the `order` rules and place the language switch after the nav in the layout using margins. Or reorder the DOM so the nav comes before the language buttons, and handle the mobile layout with `order` only where DOM and visual order still agree.

**4. `.htaccess`: no charset set.**
- **Area:** deployed Kazakh letters (T-14), FR-06.
- **Problem:** The HTTP `Content-Type` header overrides `<meta charset>`. If the host sends no charset or a different one, `i18n.js` (loaded without a charset) can show ә ғ қ ң ө ұ ү һ і as garbage.
- **Fix:** Add `AddDefaultCharset UTF-8` to `.htaccess`, then check the `Content-Type` header of `index.html` and `js/i18n.js` in the Network tab.

**5. Repository and `site/` folder: `README.md`, `AGENTS.md` and `tests/` are not part of what I could check.**
- **Area:** NFR-04, NFR-05 (no secrets or personal data in `site/`).
- **Problem:** If the contents of `site/` are uploaded as they are, `README.md` and `AGENTS.md` become public at `/README.md` and `/AGENTS.md`. Directory listing of `/css/` and `/js/` may also be open.
- **Fix:** Upload only the HTML, `css/`, `js/` and `.htaccess`. Open the two URLs on the live site and expect 404. Add `Options -Indexes` to `.htaccess`. Grep both documents for keys, ID numbers and names.

**6. `main.js`, `buildMailtoUrl` (submit handler): the mailto URL can get very long.**
- **Area:** FR-07, AC-07.
- **Problem:** A 500-character Cyrillic or Kazakh message becomes about 3000 characters after `encodeURIComponent`, because each letter turns into `%XX%XX`. Some mail clients and Windows handlers truncate or reject long mailto URLs. If no mail client is set, nothing happens and the status text still says the mail app should open.
- **Fix:** Test T-09 with exactly 500 Kazakh characters. If it breaks, add a fallback line in the status text and in the privacy text ("if nothing opened, write to the address above"), or a "copy message" button.

**7. `contact.html`: the `.error` paragraphs and the form status.**
- **Area:** AC-06, AC-08, NFR-03.
- **Problem:** Only the first invalid field receives focus, and its error is read through `aria-describedby`. The errors of the other fields are not announced to screen-reader users, because the `<p class="error">` elements are not live regions.
- **Fix:** Add `role="alert"` (or `aria-live="polite"`) to the `.error` paragraphs, or show one summary message such as "3 fields need fixing" in the existing `role="status"` element.

**8. `plans.html`, `plans.*` in `i18n.js`: the content is much thinner than FR-05.**
- **Area:** FR-05.
- **Problem:** FR-05 says the page describes how a centralized city monitoring system works and how it could be done in Kazakhstan. The page has three short sentences that only say you want to learn this. It does not describe how it works or how it could be done.
- **Fix:** Add 3–5 sentences per language: what such a system collects, how data flows (sensors, cameras, data centre, dashboards), and what Kazakhstan would need (infrastructure, legal rules, privacy). Keep the privacy sentence.

## Low

**9. `i18n.js`: `c1` and `c2` (all three languages).**
- **Area:** FR-03, US-05.
- **Problem:** FR-03 asks for "a short text what I learned there". The texts describe the course in general, in the style of a catalogue. The Russian text starts with "Такой курс", which sounds unnatural.
- **Fix:** Rewrite as first-person statements, for example "I learned to count arrangements with generating functions", and change "Такой курс" to "Этот курс" or a first-person phrase.

**10. `style.css`, `body` grid background versus text outside `section` cards.**
- **Area:** NFR-03 (contrast 4.5:1).
- **Problem:** The `<h1>`, intro `<p>` and link list on Contact, and the `<h1>` on About, Portfolio and Plans, sit directly on the grid lines. Lighthouse/axe cannot compute contrast over background images and lists these as "needs review".
- **Fix:** Put that content inside a card (`section` or a wrapper with solid `--card` background) or remove the grid behind text.

**11. All HTML files: no Content-Security-Policy or other security headers.**
- **Area:** NFR-05.
- **Problem:** The site uses only its own scripts and no inline script, so a strict policy is possible.
- **Fix:** Try `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'">`, or the same as a header in `.htaccess`. Then open all pages with the Console open. The hosting provider may inject its own scripts, which a strict policy could block, so test before keeping it.

**12. `main.js`, `FIELD_LIMITS` / `getErrorKey`: no JS length check for the e-mail field.**
- **Area:** NFR-05 ("form fields are checked and have max length").
- **Problem:** Only the HTML attribute `maxlength="254"` limits the e-mail. Name and message are also checked in JS.
- **Fix:** Add `email: 254` to the limits and an `err.email.long` text in all three languages, or reuse `err.email`.

**13. External links (`target="_blank"`) in the footer of all pages, `portfolio.html` and `contact.html`.**
- **Area:** NFR-03, AC-05.
- **Problem:** The links open a new tab without warning. AC-05 requires the new tab, but a keyboard or screen-reader user is not told.
- **Fix:** Add a visually hidden `.sr` text from `i18n.js` ("opens in a new tab") inside each external link, so the translations stay in one file.

**14. All pages, `<head>`: `hreflang` links are relative, there is no `x-default` and no canonical link; `404.html` has no `noindex`.**
- **Area:** SEO and Lighthouse SEO score.
- **Problem:** Search engines expect absolute URLs in `hreflang`. The 404 page can get indexed.
- **Fix:** Use full `https://nurali-myrzaly.infinityfree.io/...` URLs, add an `x-default` entry, add a canonical link, and add `<meta name="robots" content="noindex">` to `404.html`.

**15. HTML structure: header, footer and logo SVG are copied into 6 files, and `aria-current` is set by hand in each file.**
- **Area:** maintainability, NFR-07.
- **Problem:** A change to the menu means editing 6 files, and `404.html` already differs (absolute paths). The GitHub URL appears in 8 places. "GitHub", "© 2026" and the e-mail address are hardcoded in HTML, outside `i18n.js`.
- **Fix:** Set `aria-current` in `main.js` from `data-page`. Move the repeated parts into one template used by the build script from finding 2. Keep the GitHub URL and e-mail in one place (the build script or `main.js` constants).

**16. `i18n.js`: duplicated and inconsistently named keys.**
- **Area:** maintainability, NFR-07.
- **Problem:** Each `desc.*` repeats a sentence already stored under another key (6 pages × 3 languages). The suffix `— Нурали Мырзалы` is repeated 18 times. Key names mix styles (`about.cs`, `c1`, `proj.1`, `404.h`, `title.home` next to `nav.home`).
- **Fix:** Build the title in JS as page heading + `' — ' + t('name')`. Reuse the existing intro keys for the descriptions, or keep only distinct ones. Choose one pattern such as `page.section.item` and rename the keys in all three objects.

**17. `main.js`, language start-up (`apply([fromUrl, load()]...|| 'en')`).**
- **Area:** US-02, US-03.
- **Problem:** A first-time visitor whose browser is in Kazakh or Russian still sees English first.
- **Fix:** Add `navigator.languages` as the next fallback before `'en'`. This changes behaviour, so retest T-03 and T-04, and update the architecture text in your report.

**18. `.htaccess`: no caching or compression rules.**
- **Area:** NFR-06.
- **Problem:** Lighthouse may report cache policy and text compression audits for the CSS and JS files.
- **Fix:** Add `mod_expires` and `mod_deflate` blocks wrapped in `<IfModule ...>` so the file does not break if a module is missing. Check the result with the Network tab. Do not claim a score gain without measuring it.

**19. `<main id="main">` in all pages: the skip-link target has no `tabindex="-1"`.**
- **Area:** AC-08, NFR-03.
- **Problem:** In some browsers, focus does not move into `main` after using the skip link, so the next Tab starts from the top again.
- **Fix:** Add `tabindex="-1"` to `<main id="main">`. `:focus-visible` will not show an outline on it for mouse clicks.

**20. All pages: inline `<svg>` logo with `focusable="false"` (validator check).**
- **Area:** NFR-07 (0 errors).
- **Problem:** I cannot confirm that the W3C validator accepts this attribute on `<svg>` in HTML. If it reports it, the requirement fails.
- **Fix:** Run the validator on all 6 live pages. If `focusable` is reported, remove it, since `aria-hidden="true"` already hides the SVG from screen readers.
```

### My evaluation

<!-- Write below this line -->

Useful review with 20 findings, I checked the important ones myself before acting. Accepted: 1 (HTTPS redirect, fixed in 733452d), 4 (AddDefaultCharset UTF-8), 5 partly (Options -Indexes, now /js/ gives 403; README and AGENTS stay because they have no secrets) and 19 (tabindex="-1" on main, after the skip link Tab goes to the content), all in 0900f5b. Corrected: 12, I added email: 254 to FIELD_LIMITS but reused the existing err.email text instead of a new key in 3 languages. Rejected: 17 (language from browser settings) because my architecture says English by default, and 2 (English text in HTML or a build script) because it goes against my design decision 1. Some findings I did not do because of time: 3 (tab order at 768+), 7 (live regions), 8 and 9 (more text, my friend also said this), they go to next improvements. After the fixes the script shows 71 PASS on the live site.
