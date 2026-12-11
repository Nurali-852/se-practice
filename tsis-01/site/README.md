# Nurali Myrzaly: personal website (TSIS 01)

## Scope
Static site in Kazakh, Russian and English: Home, About, Portfolio, Plans, Contact, 404.
No backend and no message storage. JavaScript is required to show the texts.

## Open locally
From the folder that contains `site/`:

    python -m http.server 8000 -d site

Open http://localhost:8000. The local server ignores `.htaccess`, so open `/404.html` directly.

## Deploy to InfinityFree
1. Create a hosting account and a free subdomain.
2. Open File Manager, go to `htdocs`.
3. Upload the **contents** of `site/` (not the folder itself), including `.htaccess`.
4. Install the free SSL certificate, then uncomment the HTTPS redirect in `.htaccess`.
5. Test the pages, a wrong URL (404) and the contact form.

## Licences of reused parts
None. System fonts and own inline SVG.
