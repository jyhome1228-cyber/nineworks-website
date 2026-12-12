# NINEWORKS renewal staging

- Live site: https://9works.kr/
- Working preview: https://9works.kr/renewal/
- This directory is an independent first-pass homepage scaffold.
- CSS is isolated under renewal/assets/css. Do not edit root index.html or shared styling during renewal development.
- Meta robots is set to noindex,nofollow,noarchive. This is **not access control**. The preview URL is public to anyone who knows it. Use a protected staging deployment for confidential material.
- Before launch: verify data and claims; build complete internal pages; review navigation; ensure responsive/keyboard accessibility; audit all links; back up live files; check analytics, SEO, redirects and forms.
- Launch should happen only after review, by replacing the root entry points in a controlled change.

## Portfolio data hub (Phase 2)

- QA preview: https://9works.kr/renewal/portfolio-data.html
- Runtime adapter: \`renewal/assets/js/portfolio-data-hub.js\`
- Browser QA interface: \`renewal/assets/js/portfolio-data-browser.js\`
- Isolated styles: \`renewal/assets/css/portfolio-data-hub.css\`
- Audit report: \`renewal/portfolio-data-audit.md\`

The data hub loads the existing portfolio sources read-only and exposes \`window.NW_PORTFOLIO_HUB\` after \`ready\` resolves. It normalizes the main project list, adds a small set of dedicated-page-only projects, indexes archive collections, and supports Korean/English alias search, category synonyms, request words, and quantity queries.

Available methods:
- \`getStats()\`
- \`getProjects()\`
- \`search(query, { category, limit })\`
- \`getClient(query)\`
- \`getProject(id)\`
- \`loadCase(id)\`
- \`resolveImageUrl(value)\`

The current index includes 78 runtime main-list records (77 list records plus the existing runtime-added STEAPIN record) and 9 additional dedicated-page-only records, for 87 searchable project records in the renewal index. The visual archive and Instagram collection are counted separately to avoid double counting.

The hub does not write to or delete the legacy portfolio sources. Project selection in the QA page is temporary browser state only; it is not yet the final featured-project configuration for the new homepage.

Important: the QA page is marked noindex but is not access-controlled. Do not put confidential client data or private material in it.
