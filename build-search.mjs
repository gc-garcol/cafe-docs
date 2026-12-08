// Builds search-index.js (full-text index of every doc, split by heading) and makes sure
// every doc page loads lang.js and search-highlight.js. Run it after adding or editing a doc:
//   node build-search.mjs
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep, posix } from 'node:path';

const ROOT = new URL('.', import.meta.url).pathname;
const SCRIPT_NAME = 'search-highlight.js';

function walk(dir) {
  return readdirSync(dir).flatMap(f => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
  });
}

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–', hellip: '…', rarr: '→', larr: '←' };
const decode = s => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m);
const textOf = html => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

function sections(html) {
  const body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [, html])[1]
    .replace(/<(script|style|svg|noscript|template)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ');
  const out = [];
  let head = '', buf = '', last = 0;
  const re = /<h([23])\b[^>]*>([\s\S]*?)<\/h\1>/gi;
  let m;
  const flush = () => { const t = textOf(buf); if (t || head) out.push({ h: head, t }); };
  while ((m = re.exec(body))) {
    buf = body.slice(last, m.index); flush();
    head = textOf(m[2]); last = re.lastIndex; buf = '';
  }
  buf = body.slice(last); flush();
  // the first block (before any heading) is the page header: attribute it to the page itself
  // drop tables of contents: they repeat every heading and would match every query
  return out.filter(s => (s.t || s.h) && !/^(table of )?contents$/i.test(s.h));
}

const files = walk(join(ROOT, 'content')).sort();
const index = [];
let injected = 0;
for (const f of files) {
  let html = readFileSync(f, 'utf8');
  const path = relative(ROOT, f).split(sep).join('/');
  const secs = sections(html);
  index.push({ p: path, s: secs.map(s => (s.h ? [s.h, s.t] : ['', s.t])) });

  // make sure the page loads lang.js (EN/VI switch) and the highlighter (idempotent)
  const depth = path.split('/').length - 1;
  const up = '../'.repeat(depth);
  let next = html;
  for (const name of ['lang.js', SCRIPT_NAME]) {
    if (next.includes(`${name}"`)) continue;
    next = next.replace(/<\/body>/i, `<script src="${up}${name}" defer></script>\n</body>`);
  }
  if (next !== html) { writeFileSync(f, next); injected++; }
}

writeFileSync(join(ROOT, 'search-index.js'), 'window.SEARCH_INDEX=' + JSON.stringify(index) + ';\n');
const kb = Math.round(statSync(join(ROOT, 'search-index.js')).size / 1024);
console.log(`indexed ${index.length} docs, ${index.reduce((n, d) => n + d.s.length, 0)} sections, ${kb} KB; added the script tag to ${injected} pages`);
