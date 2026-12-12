# NINEWORKS Portfolio Data Hub — Phase 2

## Purpose

The renewal site must reuse the existing portfolio library without copying, re-entering, or mutating legacy project records. The data hub is a read-only adapter between the legacy source collections and the new presentation layer.

## Preview

- QA page: https://9works.kr/renewal/portfolio-data.html
- Runtime adapter: \`renewal/assets/js/portfolio-data-hub.js\`
- QA browser: \`renewal/assets/js/portfolio-data-browser.js\`
- Styles: \`renewal/assets/css/portfolio-data-hub.css\`

## Loading sequence

The adapter loads 24 existing source files in dependency order:

1. Five portfolio index files.
2. Portfolio taxonomy.
3. Package/editorial/IR visual archive.
4. Detail-page archive and local-branding archive.
5. Six Instagram collections.
6. Three project image archives and the summary archive.
7. Four detailed project bundles.
8. The safe THE PETRICHOR case-data file.

Individual case files are lazy-loaded only when a user opens a project and requests its full case data. The 17 lazy-load mappings are validated against the repository tree.

## Current normalized index

- 78 runtime main-list records: 77 indexed records plus the existing runtime-added STEAPIN record.
- 9 supplemental dedicated-page records: RE:LIM Branding, West Bromwich Albion, THE PETRICHOR, AESOST Brand Identity, Coventry City FC, LAFF, TAEPYUNG PAPER Brand Identity, TYTHONIC INDUSTRIES, and L’ORVÉ.
- 87 searchable records in the renewal index.

Supplemental records are separate from the legacy main list. They do not overwrite existing projects with the same client name.

## API

Wait for the data source loading promise before using the API:

\`\`\`js
await window.NW_PORTFOLIO_HUB.ready;
\`\`\`

Available methods:

- \`getStats()\`: collection counts, missing thumbnails, duplicate client/title groups, loaded/failed source files.
- \`getProjects()\`: normalized project index.
- \`search(query, options)\`: synchronous project and archive search. Supports Korean and English terms, aliases, and common request words such as “가져와”, “불러와”, “넣어줘”.
- \`getClient(query)\`: asynchronous grouped client retrieval. Loads available detailed case data for matched projects.
- \`getProject(id)\`: synchronous project metadata and currently loaded related assets.
- \`getProjectBundle(id)\`: asynchronous full project retrieval, loading the case file when one is available.
- \`loadCase(id)\`: loads one detailed case file on demand.
- \`resolveImageUrl(value)\`: expands legacy image tokens such as \`@B\` and \`@U\`.

### Example: retrieve HOLLYS

\`\`\`js
const hub = window.NW_PORTFOLIO_HUB;
await hub.ready;

const hollys = await hub.getClient('할리스 가져와');

// hollys.projects
// hollys.visualArchive
// hollys.detailPageArchive
// hollys.imageGroups
// hollys.summaries
// hollys.cases
\`\`\`

Expected source matches from the audit:
- 3 main project records: \`hollys\`, \`hollys-coffee\`, \`hollys-coffee-home\`.
- 8 package visual-archive records.
- 2 detail-page archive records.
- The \`hollys\` image archive: 11 image references across 3 groups.
- The dedicated \`hollys.js\` case: 4 sections and 11 image references, loaded on demand.

The same client may have multiple distinct projects. Do not collapse them by client/title; use stable project IDs.

## Data integrity rules

1. Never delete or rewrite legacy source files from the data hub.
2. Never use client/title as the unique key. Use canonical project IDs.
3. Preserve legacy IDs and map aliases explicitly:
   - \`1616\` → \`1616-brunch-coffee\`
   - \`coco\` → \`cocos-matcha\`
4. Keep brand, website, and system projects separate even when they share a client and display title.
5. Keep source collection and source path available for traceability.
6. Preserve original image URLs and expand compact image tokens at render time.
7. Treat the QA page's selected-project list as temporary only. Final featured-project settings will be a separate configuration layer.
8. Do not infer that a remote image is healthy solely because its URL exists. Run image availability checks during QA.

## Known conditions

- FINE.B and RE:LIM each have multiple records with matching client/title but different project IDs and scopes. They must remain separate.
- Three system cards intentionally have no thumbnail and are text-first.
- L’ORVÉ has a dedicated HTML page but no standalone thumbnail image in the inspected markup. Its visual source needs manual review.
- The old generic detail page references a missing \`works-final-1.js\`. The data hub does not load this missing file.
- The QA preview is noindex but not access-controlled. It contains public project data only.
