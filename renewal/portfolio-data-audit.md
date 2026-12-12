# NINEWORKS Portfolio Data Audit

- Audit date: 2026-12-12
- Repository: `jyhome1228-cyber/nineworks-website`
- Scope: existing portfolio index, visual archives, detail archives, image/summary archives, project case data, static detail pages, and page-level script references.
- Safety: this audit adds documentation only. No existing portfolio records, images, live pages, or production code were changed.

## 1. Executive summary

The existing site already contains a substantial reusable portfolio data library. The new site should not recreate or manually re-enter these records. It should use a normalized data index/adapter that can search across the existing source collections and load only the selected projects and images.

| Data source | Current inventory |
|---|---:|
| Main project index | 77 unique records |
| Main project thumbnails | 74 records (3 text-first system cards have no thumbnail) |
| Visual archive | 160 records: 96 package, 36 editorial, 28 IR/PPT |
| Instagram archive | 18 client collections, 293 image references |
| Detail-page archive | 37 records, 69 image references |
| Local-branding archive | 36 records |
| Project image archive | 68 project IDs, 883 image references |
| Project summary archive | 67 project IDs |
| Bundled detailed case data | 24 records across 4 bundle files |
| Individual work JS files | 18 files, 17 distinct IDs (the-petrichor is duplicated) |
| Dedicated project/solution HTML pages | 21 pages, excluding shared/special archive templates |

Counts refer to records or image references in the source files, not deduplicated unique businesses or unique image binaries. Some records describe the same client/project across different collections.

## 2. Main project index

Source files:
- `assets/js/portfolio-list-1.js`
- `assets/js/portfolio-list-2.js`
- `assets/js/portfolio-list-3.js`
- `assets/js/portfolio-list-4.js`
- `assets/js/portfolio-list-5.js`
- `assets/js/portfolio-taxonomy.js`

There are 77 unique base project IDs across the five list files. `portfolio-list-5.js` contains two separate concatenated arrays; the second adds three system case cards.

The standard portfolio page also adds `steapin` at runtime when it is not already present. The major-portfolio page has additional conditional records for `relim-branding` and `west-bromwich-albion`. These runtime/major-page additions must be captured in the future normalized index rather than overlooked by a simple list-file import.

### Base project IDs

```text
wooje-stay, ouga, centellian-24, hollys, cocos-matcha,
somsomlike, 1616-brunch-coffee, chapter, seolgadang, puur,
beauness-dailyb, mayer, eat, 1plan, kookmin-university,
acliv, blondy, breeze-coffee, cafood, chajang, demassia,
dev-coffee, doctor-tips, dreamhanger, fulim, gong-cha,
greedy-scent, healthd, helibean, hi-protein, hi-scale-up,
hollys-coffee, hollys-coffee-home, hurbi, myungwon-museum,
jadam, jewood, jincheon-tigre, kidsten, leanbody-lab,
make-pasta, megagen, miel, milk-please, modicus, mohb,
muscovy-duvet, must-it, myv, ouga-x-monggo, pajama-jam,
pausenality, pizza-mama, pour-and-bake, pudada, quest-school,
roasting-visor, the-spa, toylub, trestle-corp, umer, vaquer,
we-bring, wiggly-yum, world-cross, yoriko, fineb, tne-epc,
relim, aesost, kekomi, thomastone, recelleclore, nineworks-crm,
system-relim, system-fineb, system-taepyung
```

### Taxonomy

Applying the current taxonomy rules to the 77 base records produces overlapping filters:

| Filter | Records |
|---|---:|
| branding | 67 |
| package | 40 |
| digital | 10 |
| content | 13 |
| event | 6 |
| develop | 7 |
| website | 7 |
| system | 3 |
| detailpage | 1 |
| landing | 1 |
| editorial | 1 |

The counts are intentionally non-exclusive: one project can belong to multiple filters.

## 3. Archive collections

### Visual archive

Source: `assets/js/portfolio-archive-data.js`

- Package: 96 records
- Editorial: 36 records
- IR/PPT: 28 records
- Total: 160 records

The six Instagram data scripts also append 18 Instagram client collections to the shared visual archive array on the main portfolio page. This means the main page's visual archive pool contains 178 source records after those scripts load.

### Detail-page archive

Source: `assets/js/detailpage-archive-data.js`

- 37 records
- 69 image references
- 22 records contain more than one image

### Local-branding archive

Source: `assets/js/localbranding-archive-data-20260826.js`

- 36 records
- Each record has a title, image, source ID, and local-branding category.

### Instagram archive

Sources: `assets/js/instagram-feed-data-1.js` through `instagram-feed-data-6.js`

- 18 client collections
- 293 image references
- Each collection has a client/title, thumbnail, category, and image array.

## 4. Project detail data

### Image archive

Sources:
- `assets/js/works/image-archive-1.js`
- `assets/js/works/image-archive-2.js`
- `assets/js/works/image-archive-3.js`

The image archive contains 68 project IDs and 883 section-level image references. Some entries use compact `@B` and `@U` image tokens that are expanded by the existing detail renderer. The new site must preserve this URL-expansion behavior or normalize the resolved URL without changing the source.

### Summary archive

Source: `assets/js/works/summary-archive.js`

- 67 project IDs
- Contains lead and overview copy used by the generic project detail renderer.

### Bundled case data

Four bundle files provide 24 detailed `NW_WORKS` records:
- `works-bundle-1.js`
- `works-bundle-2.js`
- `works-rem-01.js`
- `works-rem-02.js`

### Individual case data

There are 18 individual JS files that define `NW_WORK` or `NW_WORKS` data. They contain 17 distinct IDs because both `the-petrichor.js` and `the-petrichor-safe.js` define the same project ID.

The bundled and individual data sources together contain 39 distinct ID strings, with overlaps and legacy aliases. They must be reconciled by canonical project ID, not simply concatenated.

## 5. Important data relationships and exceptions

### Missing thumbnail is limited to system cards

These three records have no thumbnail:
- `system-relim`
- `system-fineb`
- `system-taepyung`

They are currently text-first system case cards. Preserve this distinction; do not treat missing thumbnails as a broken asset without checking the intended text-first layout.

### Projects not represented in the generic summary/image archive

The following 11 base index IDs do not have a matching entry in both the generic summary and image archives:
- `fineb`
- `tne-epc`
- `relim`
- `aesost`
- `kekomi`
- `thomastone`
- `recelleclore`
- `nineworks-crm`
- `system-relim`
- `system-fineb`
- `system-taepyung`

Most have dedicated HTML case pages or text-first system pages. Treat these as alternate detail sources, not as missing projects.

### Archive IDs not in the base index

- `the-petrichor` exists in the summary and image archives and has a dedicated HTML page, but is not in the 77-record base index.
- `pausenality-archive` exists in the image archive but is not in the base index. Confirm whether this is an intentional legacy archive or an obsolete duplicate before surfacing it.

### Legacy ID aliases and duplicate case files

- `1616.js` defines ID `1616`, while the main project index and bundle use `1616-brunch-coffee`.
- `coco.js` defines ID `coco`, while the main project index uses `cocos-matcha`.
- `the-petrichor.js` and `the-petrichor-safe.js` both define `the-petrichor`.

These should be mapped as aliases or reconciled in the normalized data index. Do not delete the legacy files during this phase.

### Duplicate suppression can hide system case cards

`assets/js/portfolio.js` deduplicates cases by lowercased `client|title`. This creates two collisions:
- `fineb` and `system-fineb`
- `relim` and `system-relim`

Because the system records have the same client/title as the related website records, the current deduplication can suppress the separate system cards. The new data model should use stable IDs and explicit relationships instead of client/title as the unique key.

## 6. HOLLYS retrieval example

A request such as “할리스 가져와” must search across all relevant collections, not only the main portfolio list.

Current source matches:
- Main project index: 3 records — `hollys`, `hollys-coffee`, `hollys-coffee-home`
- Package visual archive: 8 records
- Detail-page archive: 2 records, 6 image references
- Detailed case data: `hollys.js`, 4 sections and 11 image references
- Project image archive: `hollys`, 3 sections and 11 image references
- Summary archive: `hollys` lead/overview copy

The individual case file and image archive share the `hollys` ID but represent separate source structures. The new data hub should group them under one canonical project while retaining each source and avoiding duplicate image presentation.

## 7. Page integration and detected reference issue

Page script checks:
- `portfolio.html`: 21 local script references checked; none missing.
- `majorportfolio/index.html`: 15 local script references checked; none missing.
- `majorportfolio/package.html` and `majorportfolio/detailpage.html`: no missing local script references.
- `portfolio-detail.html`: 17 local script references checked; `assets/js/works/works-final-1.js` is referenced but does not exist in the repository (404 from the GitHub contents API).

This missing reference should be reviewed before the generic detail renderer is reused. Do not create a replacement file blindly; first determine which project records it was intended to provide.

## 8. Dedicated HTML pages

The repository contains 21 project/solution-specific HTML pages, separate from the shared `portfolio-detail.html` template and special archive pages:

- `portfolio-aesost-branding.html`
- `portfolio-aesost.html`
- `portfolio-coventry-city.html`
- `portfolio-fineb.html`
- `portfolio-kekomi.html`
- `portfolio-laff.html`
- `portfolio-nineworks-crm.html`
- `portfolio-recelleclore.html`
- `portfolio-relim-branding.html`
- `portfolio-relim.html`
- `portfolio-taepyung-system.html`
- `portfolio-taepyung.html`
- `portfolio-the-petrichor.html`
- `portfolio-thomastone.html`
- `portfolio-tne-epc.html`
- `portfolio-tythonic-industries-en.html`
- `portfolio-tythonic-industries.html`
- `portfolio-west-bromwich-albion.html`
- `portfolio-wooje.html`
- `project-lorve.html`
- `project-operation.html`

Special/shared pages also include `portfolio-detail.html`, `local-branding-detail.html`, and `printing-portfolio.html`.

## 9. Source image handling

Existing image sources include Imweb CDN URLs and a secondary Bastani CDN prefix. Preserve original URLs during migration. The current audit confirms the presence and structure of image references, but has not yet performed an HTTP availability check for every remote image. Broken-image verification should be a separate QA step.

## 10. Recommendation for phase 2

Build a read-only normalized data hub before redesigning portfolio components.

Each normalized record should include:
- `canonicalId`: stable project identity
- `aliases`: Korean/English client names, old IDs, spelling variants
- `title`, `client`, `subtitle`, `scope`, `year`
- `categories` and `tags`
- `sourceCollection` and `sourcePath`
- `thumbnail` and references to original image groups
- `detailSource`: bundled data, individual JS, image archive, or dedicated HTML page
- `visibility` and `featured` flags, kept separate from original project content

The hub should support search by project title, client, Korean/English aliases, category, and service. A search for “할리스” should return the grouped records above, while a selection such as “메인에 할리스 넣어” should change only the new site's presentation/featured configuration.

**Phase 1 conclusion:** the current portfolio data is reusable, but it is distributed across multiple overlapping collections with a few legacy aliases, duplicate records, and one missing script reference. Phase 2 should normalize and index these sources without modifying or deleting the originals.
