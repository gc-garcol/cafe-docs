# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Cafe Docs is a static site (https://gc-garcol.github.io/cafe-docs) of self-contained, interactive, bilingual (English/Vietnamese) HTML docs. There is no framework, package.json, bundler, linter or test suite; pages must work when opened straight from the file system.

**Read `rule.md` before adding or editing a doc.** It is the authoritative contribution guide: required skills (`anatomy`, `diagram-design`, `math`), page structure and back links, Vietnamese writing style, registry fields and the merge checklist. This file only covers how the pieces fit together.

## Git workflow

Always work on and commit to the `main` branch. Do not create feature branches. Run `git branch --show-current` before committing, and if it is not `main`, switch to `main` first.

## Commands

```bash
node build-search.mjs                          # rebuild search-index.js; inject lang.js + search-highlight.js into pages missing them
node build-i18n.mjs extract <path/to/doc.html> # write/refresh <name>.vi.json (new or changed blocks get "vi": "")
node build-i18n.mjs merge                      # fold <name>.vi.part*.json ({ "<key>": "<vi>" }) into <name>.vi.json, then delete the parts
node build-i18n.mjs build                      # write every <name>.vi.js and print coverage
node build-i18n.mjs build -v                   # also list translations rejected for tag/formula mismatches
```

`extract` drives headless Chrome through puppeteer. It uses an installed `puppeteer` or a copy in the npx cache, and the `CHROME` env var overrides the default macOS Chrome path.

### Order for a new doc

1. Write the English HTML and add its `DOCS` entry in `index.js`.
2. `build-search.mjs`. This must come before `extract`, which calls `window.CafeLang` and so fails on a page that does not load `lang.js` yet.
3. `build-i18n.mjs extract`, fill in the Vietnamese, then `build`. Expect no `partial` line for the doc.

After editing the English of an existing doc, run the same scripts again. A doc's commit normally contains the `.html`, `.vi.json`, `.vi.js`, `index.js` and `search-index.js`.

## Architecture

**Registry (`index.js`).** The `DOCS` array at the top is the single source of truth for the home page. Cards, contents, categories, tags, filters and the force-directed graph are all derived from it at run time, and the rest of the file is that rendering code. Things nothing checks for you:
- `order` must be unique and contiguous from 1 within each category, and `also` placements count in the category they name. Inserting a doc means shifting every later `order` in that category, including those inside other docs' `also`.
- `related` refers to docs by exact `title`, so renaming a doc means updating every `related` that names it.
- `path` must match the file. The search index is joined to `DOCS` by path, so results for unregistered pages are silently dropped.

Home-page state lives in the URL hash (`#cat=…`, `#tag=…`), which is what the docs' back links and tag links target.

**Doc pages (`content/**/<name>/<name>.html`).** Each has its own inline CSS and JS; the only shared code is `lang.js` and `search-highlight.js` at the root, loaded by relative path. Docs sit at two depths (`content/<area>/<name>/` and `content/<area>/<topic>/<name>/`), so the number of `../` differs. The best starting point for a new page is a recent doc in the same area.

**Translation.** English lives only in the HTML. `lang.js` defines which elements are translatable blocks and keys each one by a hash of its English text; `build-i18n.mjs extract` runs that same code in the browser, so keys always agree. Consequences:
- Changing the English text of a block changes its key, and its old translation is dropped on the next `extract`.
- Changing the selectors (`SEL`, `SKIP`, `LIVE`), `norm` or `hash` in `lang.js` affects the keys of every doc.
- Blocks containing an element with an `id`, an input, an SVG or a live region are skipped, because page scripts update them. Keep prose out of such blocks or it stays English.
- `build` discards a translation whose HTML tags or `$…$` formulas differ from the English, and the doc then shows as `partial`.

The home page does not use this mechanism: its UI strings are in the `VI` table in `index.js`, tied to `data-i18n*` attributes in `index.html`.

**Search.** `build-search.mjs` splits each page on `<h2>`/`<h3>` into `search-index.js`, which the home page loads on demand. A result opens the doc with `?hl=<terms>&sec=<heading>`, and `search-highlight.js` marks and scrolls to the match.

`search-index.js` and `*.vi.js` are generated; never edit them by hand.
