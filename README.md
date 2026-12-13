# NINEWORKS official website

Official website: https://9works.kr/ — static HTML, CSS and JavaScript served by GitHub Pages.

## Public pages

- `index.html`: homepage and selected projects
- `portfolio.html`: 337 public project and archive records, categories and search
- `portfolio-detail.html?work=ID`: project stories, design images and implementation details
- `about.html`, `services.html`, `lab.html`: company, services and research
- `contact.html`: inquiry form using the existing Firestore inquiries collection
- `performance.html`: existing company information and performance data
- `recruit.html`: current recruitment and application form

## Assets and content

The public UI uses `assets/css/white-gallery.css`, `site-shell.css`, `responsive-gallery.css`, `works-gallery.css` and `site-pages.css`. Navigation behavior is in `assets/js/site-shell.js`.

Original portfolio records remain in `assets/js/portfolio-list-*.js`, archive files and `assets/js/works/`. The read-only `portfolio-data-hub.js` indexes these files. `portfolio-dedicated-cases.js` contains content extracted from the existing dedicated HTML cases and loads only when needed. `works-gallery.js` renders the list and detail pages.

Historical case HTML is retained as source and routes visitors to the corresponding current detail. The `/renewal/` entry pages redirect to official pages and preserve query parameters. The old preview is no longer the public entry point.

## Local checks

Serve the repository with `python3 -m http.server 8000`. Source JavaScript can be checked with `node --check`. Do not send test inquiries to the production database; use a mocked Firebase module for form verification.

## Publication

Publish a reviewed commit to `main`; GitHub Pages serves the root with the existing `CNAME` (9works.kr). Check the actual Pages deployment and public pages after a push. Git history preserves the prelaunch website for rollback. Do not change Firebase rules, DNS or hosting providers to publish a UI change.
