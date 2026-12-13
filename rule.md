# Cafe Docs: Contribution Rules

These rules apply to every doc added to this repository, by people and by AI agents.

## 1. Tooling

Use these skills when creating or editing a doc:

- `anatomy`: isometric, interactive SVG figures that explain an idea as a physical object.
- `diagram-design`: branded diagrams and charts.
- `math`: required for any doc that contains math. Render every formula (equations, fractions, sums, integrals, limits, matrices, Greek letters, complexity notation such as O(n log n)) with this skill (LaTeX via KaTeX). Do not use plain text or hand-built HTML sub/sup for formulas.

## 2. Language

Every page is bilingual, English and Vietnamese, and always will be. Readers switch with the **EN | VI** button (top right of the home page and of every doc); the choice is remembered.

- **English is the source.** Page text, code comments and the registry in `index.js` are written in English.
- **Vietnamese is required for every doc**, never optional. A doc is not finished until its Vietnamese covers every block. See "Bilingual docs" below.
- The home page's own interface text is translated in the `VI` table at the top of `index.js`; when you add or change a home-page label, add its Vietnamese there and a `data-i18n` attribute in `index.html`.
- Keep technical terms, code, identifiers, formulas and proper names (AWS, CloudWatch, `SKIP LOCKED`) in their original form inside Vietnamese text; translate the explanation around them.

### Bilingual docs

Do not hand-write Vietnamese into the doc's HTML. Keep the HTML in English and put the translation in a sidecar next to it:

1. Write the English doc. Give the page its structure with real elements (`h1`-`h3`, `p`, `li`, `td`, `figcaption`, `button`, `label`, `.card-title`, `.eyebrow`, `.hint`). Text in a bare `<div>` or `<span>` that is not one of these is not picked up for translation, and text inside `<pre>`, `<code>`, `<svg>` and blocks that contain an `id`, an input or an `aria-live` region is left alone on purpose, because the page's own scripts update them.
2. Run `node build-i18n.mjs extract content/.../<name>.html`. It writes `<name>.vi.json` with one entry per block: `{ "<key>": { "en": "<English>", "vi": "" } }`.
3. Fill every `"vi"` with the Vietnamese. Keep the inline tags (`<b>`, `<code>`, `<a href>`) exactly as in `"en"` and translate only the words. Translate `@title` and the `Back to ...` links too.
4. Run `node build-i18n.mjs build`. It writes `<name>.vi.js` (loaded on demand when the reader picks VI) and prints any `partial` doc, which means blocks are still untranslated.
5. If you edit the English later, run `extract` again: blocks whose English changed get an empty `"vi"` and must be retranslated (the old translation is dropped, so a stale one never shows).
6. Commit the `.vi.json` and `.vi.js` files with the doc.

### How the Vietnamese should read

Write it the way a good Vietnamese teacher would explain the idea, not as a translation. A reader should not be able to tell that an English page came first.

- **Rewrite the sentence, don't map it word for word.** Put the Vietnamese in its own natural order: topic first, then the comment. Split long English sentences, or join short ones, when that reads better.
- **Avoid calques:** overusing "nó", "của việc", "được … bởi", "một cách + adjective", "trong khi" for "while", "thực hiện", "tiến hành", "điều này" at the start of every sentence. Use natural connectors instead: "thì", "mà", "nên", "vì vậy", "tức là", "nói cách khác", "lúc này".
- **Terms:** use the standard Vietnamese term where one exists and is really used (đạo hàm, tích phân, ma trận, kỳ vọng, phương sai, xác suất, phân phối chuẩn, quyền chọn mua/bán for call/put, danh mục, phòng hộ, lợi suất, độ biến động). Keep the English term when Vietnamese engineers and quants normally say it in English (cache, thread, commit, deadlock, hash, API, backtest, drawdown, martingale, VaR). On first use, a term that could be unclear may carry the other language in brackets once, e.g. "độ trôi (drift)".
- **Tone:** direct and friendly, addressing the reader as "bạn" where the English uses "you". Keep sentences short.
- **Never change meaning, numbers, formulas, code or tags.** Formulas, `<code>`, names and every HTML tag stay exactly as in the English.

`node build-search.mjs` adds `lang.js` (the switch) and `search-highlight.js` to every page. Interactive widgets keep their English labels only where the page's own script sets the text at run time; put that text in a block the script does not touch, or have the script read its strings from the page.

## 3. Content pages

Each doc is a single self-contained HTML file at `content/datastructure-algorithm/<name>/<name>.html` (math docs live in `content/math/<name>/<name>.html`, at the same depth). AI docs sit one level deeper, under a topic folder: `content/AI/machine-learning/<name>/<name>.html` and `content/AI/deep-learning/<name>/<name>.html`. Engineering docs do the same: `content/engineering/<topic>/<name>/<name>.html`, for example `content/engineering/caching/caching-strategies/caching-strategies.html`. Interview practice problems (worked solutions to specific problems such as LeetCode) also sit one level deeper: `content/datastructure-algorithm/interview-practice/<name>/<name>.html`, registered in the Algorithms category with a topic such as `Interview practice: dynamic programming`. Math practice problems (probability, quant and trading questions) stay in `content/math/<name>/` and use the topic `Math Dojo`, in both Mathematics and Quant (through `also`).

- **Navigation:** every page must start with a "Back to home" link that points to `../../../index.html` (use `../../../../index.html` for docs under `content/AI/`, `content/engineering/` and `content/datastructure-algorithm/interview-practice/`), placed at the top of `<main>`, before the header. Right after it, add a "Back to <category>" link (class `back back-cat`) that points to the same `index.html` with `#cat=<category>` (URL-encoded, for example `#cat=Data%20structures`), using the doc's `category` from `DOCS`.
- **Main tags:** put a `<nav class="doc-tags" aria-label="Main tags">` at the end of `<header>`, with the doc's first 4 `tags` from `DOCS`. Each tag links to the home page with `index.html#tag=<tag>` (same relative path as "Back to home"), so a click opens the home filtered to that tag.
- **Styling:** reuse the shared design tokens and fonts from the existing pages (Instrument Serif, Geist, Geist Mono).
- **Accessibility:** give every SVG a `<title>` and `<desc>`, keep controls keyboard reachable with a visible focus state, and respect `prefers-reduced-motion`.

## 4. Registry

The category, index, and search data live in `index.js`, not in the HTML.

- Register every new doc by adding an entry to `DOCS` in `index.js`.
- Required fields: `title`, `path`, `category`, `topic`, `level`, `order`, `tags`, `summary`.
- `order` is a number for the reading order inside a category (lower comes first). Put prerequisites before what builds on them, for example Limits, then Derivatives, then Integrals. Cards, the contents list and the mind map all follow it, and topics are ordered by their first doc. When you insert a doc in the middle, shift the `order` of the docs after it.
- **Contents ordering in each group:** a group is a `category` (for example Data structures, Algorithms, Mathematics, or an AI category).
  - Numbering is per group. Start at `1` in every group and do not share or continue numbers across groups.
  - Within a group, `order` values are unique and contiguous (1, 2, 3, ...) with no gaps or duplicates.
  - The contents list shows each group's docs sorted by `order`, lowest first. Docs of the same topic stay next to each other, and a topic's position is set by its first doc.
  - When you add, move, or remove a doc, renumber the affected group so it stays contiguous and in reading order (prerequisites first).
- Optional field: `related`, a list of other doc titles.
- **Several categories:** a doc can belong to more than one category. `category`, `topic` and `order` give its home category, which the page's "Back to <category>" link uses. Add the others with the optional `also` field, one entry per extra category: `also: [{ category: 'Mathematics', topic: 'Probability', order: 16 }]`. Each entry has its own topic and its own `order` in that category, and counts toward that group's contiguous numbering. List a doc in every category it really belongs to, for example a Quant doc that is mainly math also goes under Mathematics.
- Categories, tags, the mind map, and the contents list are derived from `DOCS`. Do not edit them by hand.
- Do not list docs in `readme.md`. It has no `## Docs` section, so there is nothing to update there when adding a doc.

- **Full-text search:** after adding or editing a doc, run `node build-search.mjs`. It regenerates `search-index.js` (the text of every doc, split by `<h2>`/`<h3>`) and adds `<script src="…/search-highlight.js" defer></script>` before `</body>` of any page missing it. Commit the regenerated index. Give each section an `<h2>` or `<h3>` so search results can jump to it.

## 5. Commits
- Write a short, imperative commit message in English, such as `Add Octree doc`.

## 6. Checklist before merging

- [ ] The page opens correctly from the file system.
- [ ] The "Back to home" and "Back to <category>" links work.
- [ ] The doc is registered in `DOCS` and appears in search, the mind map, and contents.
- [ ] The doc has `<name>.vi.json` and `<name>.vi.js` with every block translated (`node build-i18n.mjs build` shows no `partial` line for it), and the EN | VI button switches the whole page.
- [ ] `node build-search.mjs` was run, so the search index and the page scripts are current.
