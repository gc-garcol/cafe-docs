// Vietnamese translations for the docs (every doc is bilingual, see rule.md).
//
//   node build-i18n.mjs extract <doc.html ...>   list a doc's blocks in <name>.vi.json (new blocks get "vi": "")
//   node build-i18n.mjs extract --all            the same for every doc
//   node build-i18n.mjs merge                    fold every <name>.vi.part.json ({ "<key>": "<vi>" }) into <name>.vi.json
//   node build-i18n.mjs build                    write <name>.vi.js from every <name>.vi.json, print coverage
//
// <name>.vi.json is the file you edit:  { "<key>": { "en": "<English innerHTML>", "vi": "<Vietnamese innerHTML>" } }
// Keep the inline tags (<code>, <b>, <a>...) in "vi" exactly as in "en"; translate only the words.
// Keys come from lang.js (the same code the page runs), so `extract` drives headless Chrome.
// It needs puppeteer: `npm i -D puppeteer`, or it falls back to a copy in the npx cache.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, unlinkSync } from 'node:fs';
import { join, resolve, relative, sep } from 'node:path';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';

const ROOT = new URL('.', import.meta.url).pathname;
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

function walk(dir) {
  return readdirSync(dir).flatMap(f => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
  });
}
const sidecar = (html, ext) => html.replace(/\.html$/, ext);

async function loadPuppeteer() {
  try { return (await import('puppeteer')).default; } catch {}
  const npx = join(homedir(), '.npm', '_npx');
  for (const d of existsSync(npx) ? readdirSync(npx) : []) {
    const p = join(npx, d, 'node_modules', 'puppeteer');
    if (existsSync(p)) return createRequire(join(npx, d, 'x.js'))('puppeteer');
  }
  throw new Error('puppeteer not found: run `npm i -D puppeteer`');
}

async function extract(targets) {
  const puppeteer = await loadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
  try {
    for (const file of targets) {
      const page = await browser.newPage();
      await page.evaluateOnNewDocument(() => { try { localStorage.setItem('lang', 'en'); } catch (e) {} });
      await page.goto('file://' + file, { waitUntil: 'load' });
      await new Promise(r => setTimeout(r, 400));
      const blocks = await page.evaluate(() => {
        const out = window.CafeLang.collect().map(b => ({ key: b.key, en: b.html.trim() }));
        const t = document.querySelector('title');
        if (t) out.unshift({ key: '@title', en: t.dataset.en || t.textContent });
        return out;
      });
      await page.close();
      const jf = sidecar(file, '.vi.json');
      const old = existsSync(jf) ? JSON.parse(readFileSync(jf, 'utf8')) : {};
      const next = {};
      let added = 0;
      for (const b of blocks) {
        if (next[b.key]) continue;
        if (!old[b.key]) added++;
        next[b.key] = { en: b.en, vi: old[b.key]?.vi || '' };
      }
      const gone = Object.keys(old).filter(k => !next[k]).length;
      writeFileSync(jf, JSON.stringify(next, null, 1) + '\n');
      console.log(`${relative(ROOT, jf)}: ${Object.keys(next).length} blocks, ${added} new, ${gone} dropped (changed or removed English)`);
    }
  } finally { await browser.close(); }
}

function merge() {
  const parts = [];
  const walkAll = d => readdirSync(d).forEach(f => { const p = join(d, f); if (statSync(p).isDirectory()) walkAll(p); else if (/\.vi\.part\d*\.json$/.test(p)) parts.push(p); });
  walkAll(join(ROOT, 'content'));
  for (const pf of parts.sort()) {
    const jf = pf.replace(/\.vi\.part\d*\.json$/, '.vi.json');
    let part;
    try { part = JSON.parse(readFileSync(pf, 'utf8')); } catch (e) { console.log(`BAD JSON ${relative(ROOT, pf)}: ${e.message}`); continue; }
    if (!existsSync(jf)) { console.log(`no ${relative(ROOT, jf)}`); continue; }
    const j = JSON.parse(readFileSync(jf, 'utf8'));
    let n = 0; const unknown = [];
    for (const [k, v] of Object.entries(part)) {
      if (!j[k]) { unknown.push(k); continue; }
      if (typeof v === 'string' && v.trim()) { j[k].vi = v; n++; }
    }
    const missing = Object.keys(j).filter(k => !j[k].vi).length;
    writeFileSync(jf, JSON.stringify(j, null, 1) + '\n');
    unlinkSync(pf);
    console.log(`${relative(ROOT, jf)}: merged ${n}${unknown.length ? `, ${unknown.length} unknown keys` : ''}${missing ? `, ${missing} still empty` : ''}`);
  }
}

// a translation must keep the English block's tags, links and formulas, or it is not used
// compared as sets: a translation may repeat a formula or a <code> term, but must not add or lose one
const uniq = a => [...new Set(a)].sort().join('|');
const tagsOf = h => uniq((h.match(/<\/?[a-z][a-z0-9]*\b[^>]*>/gi) || []).map(t => t.replace(/\s+/g, ' ')));
const mathOf = h => uniq((h.replace(/<code\b[\s\S]*?<\/code>|<span class="nomath">[\s\S]*?<\/span>|\\\$/g, ' ')
  .match(/\$\$[\s\S]+?\$\$|\$[^$]+\$/g) || []).map(m => m.replace(/\s+/g, '')));
function problem(en, vi) {
  if (tagsOf(en) !== tagsOf(vi)) return 'tags differ';
  // every English formula must survive; the Vietnamese may add a one-symbol formula such as $f$ or $k$
  const me = new Set(mathOf(en).split('|').filter(Boolean)), mv = mathOf(vi).split('|').filter(Boolean);
  if ([...me].some(m => !mv.includes(m)) || mv.some(m => !me.has(m) && !/^\$\\?[A-Za-z]+(_\w)?\$$/.test(m))) return 'formulas differ';
  return '';
}

function build() {
  let docs = 0, blocks = 0, done = 0, bad = 0, same = 0;
  for (const html of walk(join(ROOT, 'content'))) {
    const jf = sidecar(html, '.vi.json');
    if (!existsSync(jf)) continue;
    const j = JSON.parse(readFileSync(jf, 'utf8'));
    const vi = {};
    let n = 0;
    for (const [k, v] of Object.entries(j)) {
      if (!(v.vi && v.vi.trim())) continue;
      const p = problem(v.en, v.vi);
      if (p) { bad++; if (VERBOSE) console.log(`  ${p}: ${relative(ROOT, jf)} ${k}`); continue; }
      if (v.vi === v.en && v.en.replace(/<[^>]+>|\$[^$]*\$/g, ' ').split(/\s+/).filter(w => /^[A-Za-z]{3,}$/.test(w)).length > 5) same++;
      vi[k] = v.vi; n++;
    }
    writeFileSync(sidecar(html, '.vi.js'), 'window.CAFE_VI=' + JSON.stringify(vi) + ';\n');
    docs++; blocks += Object.keys(j).length; done += n;
    if (n < Object.keys(j).length) console.log(`partial ${n}/${Object.keys(j).length}: ${relative(ROOT, html)}`);
  }
  const all = walk(join(ROOT, 'content')).length;
  console.log(`${docs} of ${all} docs have a translation file; ${done}/${blocks} blocks translated`);
  if (bad) console.log(`${bad} translations skipped because their tags or formulas differ from the English (run with -v to list them)`);
  if (same) console.log(`${same} blocks look untranslated ("vi" is the same English sentence)`);
}

const VERBOSE = process.argv.includes('-v');
const [cmd, ...args] = process.argv.slice(2).filter(a => a !== '-v');
if (cmd === 'extract') {
  const targets = args.includes('--all') ? walk(join(ROOT, 'content')) : args.map(a => resolve(a));
  if (!targets.length) { console.error('give a doc path or --all'); process.exit(1); }
  await extract(targets.sort());
} else if (cmd === 'merge') merge();
else if (cmd === 'build') build();
else console.error('usage: node build-i18n.mjs extract <doc.html...|--all> | merge | build');
