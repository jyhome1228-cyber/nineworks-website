# NINEWORKS official website

Official website: https://9works.kr/ — static HTML, CSS and JavaScript served by GitHub Pages.

## Public pages

- `index.html`: original animated sculpture hero and a three-column rolling grid of six representative works
- `about.html`: company, capabilities and working process
- `projects.html`: five project types, scope, deliverables and related cases
- `selected-works.html`: ten curated project stories
- `portfolio.html`: individual works gallery, 337 public project and archive records with categories and search
- `portfolio-detail.html?work=ID`: project stories, design images and implementation details
- `lab.html`: BRAMER, NINEMARKETER and research areas
- `news.html`, `news-detail.html?article=ID`: studio and research updates
- `contact.html`: inquiry form using the existing Firestore inquiries collection
- `services.html`, `performance.html`, `recruit.html`: retained supporting pages, accessible within the relevant independent pages

The eight main navigation items link directly to independent URLs. The homepage is not a collection of anchor destinations. Bookmarks to its previous About, Business, Projects, Services, Research and Contact sections are forwarded to the relevant pages.

## Assets and content

The public UI uses `assets/css/white-gallery.css`, `site-shell.css`, `responsive-gallery.css`, `works-gallery.css` and `site-pages.css`. Navigation behavior is in `assets/js/site-shell.js`.

The homepage keeps the original sculpture motion in `object-09.js`, followed by static representative-work markup and `home-showcase.css/js`; it does not load the complete portfolio data. The portfolio displays three cards per page on desktop, two on tablet and one on mobile. The carousel warms its next group of images, pauses on hover/focus/hidden tabs, supports touch and keyboard input, and starts paused when reduced motion is requested. `selected-works.css/js`, `about-lab.css` and `editorial-pages.css` provide the independent page layouts. News content lives in `assets/js/news-data.js`.

Original portfolio records remain in `assets/js/portfolio-list-*.js`, archive files and `assets/js/works/`. The read-only `portfolio-data-hub.js` indexes these files. `portfolio-dedicated-cases.js` contains content extracted from the existing dedicated HTML cases and loads only when needed. `works-gallery.js` renders the list and detail pages.

Detail links may include `from=home`, `from=selected` or `from=projects` to preserve the return destination. Gallery filters, search and pagination remain in the URL. Canonical detail URLs contain only the work ID.

Historical case HTML is retained as source and routes visitors to the corresponding current detail. The `/renewal/` entry pages redirect to official pages and preserve query parameters. The old preview is no longer the public entry point.

## Local checks

Serve the repository with `python3 -m http.server 8000`. Source JavaScript can be checked with `node --check`. Do not send test inquiries to the production database; use a mocked Firebase module for form verification.

## Publication

Publish a reviewed commit to `main`; GitHub Pages serves the root with the existing `CNAME` (9works.kr). Check the actual Pages deployment and public pages after a push. Git history preserves the prelaunch website for rollback. Do not change Firebase rules, DNS or hosting providers to publish a UI change.
