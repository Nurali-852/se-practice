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
