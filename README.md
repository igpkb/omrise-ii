# Understanding Integrative Intelligence — companion website

Static, server-free companion site for "Understanding Integrative Intelligence — Embodied in S model" (Nandram, Bindlish & Keizer, Praan Uitgeverij 2017).

**Run locally:** double-click `launch.bat` (syncs cover/decks/figures from the book folder, zips the skill, serves at http://localhost:8743).
**Deploy:** double-click `deploy.bat` (Cloudflare Pages via wrangler, or GitHub Pages; first-time instructions printed).

Structure: thin HTML shells + `render.js`; all content in `data/book-data.js`, `data/concepts.js`, `data/scan-index.js` (rewritten by the scheduled scan task), `data/consultants.js`, `data/skill-context.js`. Figures sync from `books/understanding integrative intelligence/deliverables/media/svg/`.

*Author-run companion site. Publisher: Praan Uitgeverij — https://www.praan.nl/*

## Site conventions (apply to every author-book site)
Bilingual EN/NL: all copy in `data/book-data.js`+`data/concepts.js` (EN) AND `data/nl/*.nl.js` (NL) — edit both; UI strings in render.js I18N. Two-tier header: utility row (Downloads/Order/Contact + EN|NL switcher top right) above the serif primary nav. Home stat tiles carry `href` (clickable). Every scan evidence entry needs a public source URL — the report page renders a "Sources consulted" section from them. Header brand = full official title + official subtitle (smaller, accent color, from window.BOOK_EN — never translated). Scan page is map-first: map left with the selected organization's panel on its right (overall score, dimension bars, evidence, report link; strongest org preselected; quick-select chips), then the visual methodology (3-step pipeline, six dimension cards, research detail panel), self-scan last. Bump the `?v=` cache version in the HTML shells after any css/js/data change (same version on every page). Every page carries an inline SVG favicon (data-URI link tag, book initial on theme color). Bat files: goto-style, `py -3`/`python -V` detection. Before declaring any change done: `node --check` every edited .js, verify EN/NL key parity (book-data vs nl/book-data.nl, concepts vs nl/concepts.nl), and grep for TODO/console.log/localhost. Full conventions + verification checklist: `../../tools/book-to-website/AUTHOR-BOOK-PIPELINE.md`.
