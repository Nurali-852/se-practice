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
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->
