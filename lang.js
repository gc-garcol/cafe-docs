// English / Vietnamese switch for doc pages. Loaded by every doc (build-search.mjs adds the tag).
//
// English stays in the HTML. A doc's Vietnamese lives next to it in <name>.vi.js, written by
// `node build-i18n.mjs build` from <name>.vi.json. Each translatable block (heading, paragraph,
// list item, table cell, button...) is matched by a hash of its text, so a translation can never
// land on the wrong block, and a block whose English changed simply shows English until retranslated.
// The chosen language is kept in localStorage ('lang'), shared with the home page.
(function () {
  var LANG = 'en';
  try { LANG = localStorage.getItem('lang') === 'vi' ? 'vi' : 'en'; } catch (e) {}

  // ---- which elements count as one translatable block ----
  var SEL = 'h1,h2,h3,h4,h5,h6,p,li,td,th,dt,dd,figcaption,caption,summary,blockquote,label,button,option,' +
    '.eyebrow,.lede,.hint,.note,.cap,.card-title,a.back';
  var SKIP = 'script,style,svg,pre,code,textarea,select,canvas,.katex,[data-no-i18n],[contenteditable]';
  var LIVE = '[id],input,select,textarea,canvas,svg,[aria-live],[role="status"]';

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36) + s.length.toString(36);
  }
  // Formulas: pages render $..$ / $$..$$ with KaTeX at load. We always work on the source form, so a
  // block has the same key and the same "en" whether or not KaTeX has run yet, and after swapping
  // text we render the formulas again.
  var MATH = { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
    ignoredTags: ['script', 'style', 'textarea', 'pre', 'code'], throwOnError: false };
  function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function source(el) {
    var c = el.cloneNode(true);
    c.querySelectorAll('.katex-display').forEach(function (d) {
      var a = d.querySelector('annotation[encoding="application/x-tex"]');
      d.replaceWith(document.createTextNode(a ? '$$' + a.textContent + '$$' : d.textContent));
    });
    c.querySelectorAll('.katex').forEach(function (d) {
      var a = d.querySelector('annotation[encoding="application/x-tex"]');
      d.replaceWith(document.createTextNode(a ? '$' + a.textContent + '$' : d.textContent));
    });
    return c;
  }
  function renderMath(el) {
    if (window.renderMathInElement && /\$/.test(el.textContent)) { try { window.renderMathInElement(el, MATH); } catch (e) {} }
  }
  // blocks as {el, key, text, html}; leaf blocks only, nothing the page's own scripts update in place
  function collect(root) {
    var out = [];
    (root || document).querySelectorAll(SEL).forEach(function (el) {
      if (el.closest(SKIP) || el.querySelector(SEL)) return;
      if (el.dataset.en != null) { out.push({ el: el, key: hash(el.dataset.enText), text: el.dataset.enText, html: el.dataset.en }); return; }
      var c = source(el);
      if (c.querySelector(LIVE)) return;
      var text = norm(c.textContent);
      if (text.length < 2 || !/[A-Za-z\u00C0-\u1EF9]/.test(text)) return;
      out.push({ el: el, key: hash(text), text: text, html: c.innerHTML });
    });
    return out;
  }
  window.CafeLang = { collect: collect, hash: hash };

  // Blocks with the same text share one translation, e.g. the "Sources" heading and its link in the contents.
  // When a whole block is wrapped in one inline tag, or not wrapped, keep it the way the English has it.
  var WRAP = /^\s*(<(a|b|strong|em|i|code)\b[^>]*>)([^<]*)<\/\2>\s*$/i;
  function fit(en, vi) {
    var e = en.match(WRAP), v = vi.match(WRAP);
    if (!e && (!v || en.indexOf('<') >= 0) || !v && vi.indexOf('<') >= 0) return vi;
    var text = v ? v[3] : vi;
    return e ? e[1] + text + '</' + e[2] + '>' : text;
  }

  // ---- apply ----
  var applied = false;
  function apply() {
    var tr = window.CAFE_VI || {}, n = 0, total = 0;
    collect().forEach(function (b) {
      total++;
      var el = b.el;
      if (el.dataset.en == null) { el.dataset.en = b.html; el.dataset.enText = b.text; }
      if (LANG === 'vi' && tr[b.key]) { el.innerHTML = fit(el.dataset.en, tr[b.key]); renderMath(el); n++; }
      else if (el.dataset.swapped) { el.innerHTML = el.dataset.en; renderMath(el); }
      if (LANG === 'vi' && tr[b.key]) el.dataset.swapped = '1'; else delete el.dataset.swapped;
    });
    applied = true;
    notice(LANG === 'vi' && total && n === 0);
    document.documentElement.lang = LANG;
    var t = document.querySelector('title');
    if (t) { if (t.dataset.en == null) t.dataset.en = t.textContent; t.textContent = LANG === 'vi' && tr['@title'] || t.dataset.en; }
  }

  function loadTranslations(cb) {
    if (window.CAFE_VI || window.__caf_vi_tried) return cb();
    window.__caf_vi_tried = true;
    var s = document.createElement('script');
    s.src = location.pathname.split('/').pop().replace(/\.html?$/i, '') + '.vi.js';
    if (!/\.vi\.js$/.test(s.src)) { s.src = 'index.vi.js'; }
    s.onload = s.onerror = function () { cb(); };
    document.head.appendChild(s);
  }

  // ---- UI ----
  var bar, note;
  function notice(show) {
    if (!show) { if (note) { note.remove(); note = null; } return; }
    if (note) return;
    note = document.createElement('div');
    note.className = 'cafe-lang-note'; note.setAttribute('data-no-i18n', ''); note.setAttribute('role', 'status');
    note.textContent = 'Trang này chưa có bản dịch tiếng Việt, đang hiển thị tiếng Anh.';
    document.body.appendChild(note);
  }
  function build() {
    var style = document.createElement('style');
    style.textContent =
      '.cafe-lang{position:fixed;top:12px;right:12px;z-index:2147482000;display:inline-flex;border:1px solid #bfc0c0;border-radius:6px;overflow:hidden;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.08)}' +
      '.cafe-lang button{min-width:44px;min-height:32px;border:0;background:transparent;font:500 12px/1 "Geist Mono",ui-monospace,monospace;letter-spacing:.08em;color:#5a6580;cursor:pointer}' +
      '.cafe-lang button+button{border-left:1px solid #bfc0c0}' +
      '.cafe-lang button[aria-pressed="true"]{background:#2d3142;color:#fff}' +
      '.cafe-lang button:focus-visible{outline:2px solid #bf4520;outline-offset:-2px}' +
      '.cafe-lang-note{position:fixed;left:50%;top:52px;transform:translateX(-50%);z-index:2147482000;max-width:calc(100vw - 32px);padding:8px 14px;border-radius:6px;background:#2d3142;color:#fff;font:500 13px/1.3 system-ui,sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.2)}' +
      '@media print{.cafe-lang,.cafe-lang-note{display:none}}';
    document.head.appendChild(style);
    bar = document.createElement('div');
    bar.className = 'cafe-lang'; bar.setAttribute('data-no-i18n', ''); bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Language / Ngôn ngữ');
    [['en', 'EN', 'English'], ['vi', 'VI', 'Tiếng Việt']].forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = l[1]; b.title = l[2]; b.dataset.lang = l[0];
      b.addEventListener('click', function () { set(l[0]); });
      bar.appendChild(b);
    });
    document.body.appendChild(bar);
    mark();
  }
  function mark() {
    if (bar) bar.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === LANG); });
  }
  function set(l) {
    LANG = l === 'vi' ? 'vi' : 'en';
    try { localStorage.setItem('lang', LANG); } catch (e) {}
    mark();
    if (LANG === 'vi') loadTranslations(apply); else apply();
  }

  function init() {
    build();
    if (LANG === 'vi') loadTranslations(apply);
    else document.documentElement.lang = 'en';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
