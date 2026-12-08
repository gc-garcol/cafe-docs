// Doc-page side of the home search. A result link looks like  page.html?hl=<terms>&sec=<heading>
// This script highlights every match of the terms, scrolls to the matching section and shows
// a small bar to step through the matches. It does nothing when the URL has no `hl` parameter.
(function () {
  var params = new URLSearchParams(location.search);
  var q = (params.get('hl') || '').trim();
  if (!q) return;
  var sec = (params.get('sec') || '').trim();
  var MAX = 500;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function run() {
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean)
      .sort(function (a, b) { return b.length - a.length; });
    if (!terms.length) return;
    var re = new RegExp(terms.map(function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|'), 'gi');
    var root = document.querySelector('main') || document.body;

    var style = document.createElement('style');
    style.textContent =
      'mark.cafe-hit{background:rgba(191,69,32,.28);color:inherit;border-radius:2px;padding:0 1px;scroll-margin:35vh 0}' +
      'mark.cafe-hit.cur{background:#f2c14e;outline:2px solid #bf4520}' +
      '.cafe-sec-flash{animation:cafeSec 2.4s ease-out}' +
      '@keyframes cafeSec{0%,40%{background:rgba(242,193,78,.45)}100%{background:transparent}}' +
      '.cafe-hitbar{position:fixed;right:16px;bottom:16px;z-index:2147483000;display:flex;gap:6px;align-items:center;' +
      'padding:6px 8px 6px 12px;background:#2d3142;color:#fff;border-radius:8px;font:500 13px/1.2 system-ui,sans-serif;' +
      'box-shadow:0 4px 16px rgba(0,0,0,.25);max-width:calc(100vw - 32px)}' +
      '.cafe-hitbar .q{max-width:18ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:.85}' +
      '.cafe-hitbar button{min-width:32px;min-height:32px;border:0;border-radius:6px;background:rgba(255,255,255,.14);color:#fff;font:inherit;cursor:pointer}' +
      '.cafe-hitbar button:hover{background:rgba(255,255,255,.26)}' +
      '.cafe-hitbar button:focus-visible{outline:2px solid #f2c14e;outline-offset:1px}' +
      '@media (prefers-reduced-motion:reduce){.cafe-sec-flash{animation:none;background:rgba(242,193,78,.45)}}';
    document.head.appendChild(style);

    // 1. wrap matches in <mark>
    var SKIP = /^(SCRIPT|STYLE|SVG|TEXTAREA|INPUT|SELECT|BUTTON|NOSCRIPT|MARK)$/i;
    var nodes = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        for (var e = n.parentNode; e && e !== root; e = e.parentNode) {
          if (e.nodeType === 1 && (SKIP.test(e.nodeName) || e.classList.contains('katex') || e.classList.contains('cafe-hitbar'))) return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (w.nextNode()) nodes.push(w.currentNode);
    var marks = [];
    nodes.forEach(function (n) {
      if (marks.length >= MAX) return;
      var s = n.nodeValue, m, last = 0, frag = null;
      re.lastIndex = 0;
      while ((m = re.exec(s)) && marks.length < MAX) {
        if (!m[0]) { re.lastIndex++; continue; }
        frag = frag || document.createDocumentFragment();
        if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        var k = document.createElement('mark');
        k.className = 'cafe-hit'; k.textContent = m[0];
        frag.appendChild(k); marks.push(k); last = m.index + m[0].length;
      }
      if (frag) {
        if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
        n.parentNode.replaceChild(frag, n);
      }
    });

    // 2. find the target section: the heading whose text equals `sec`
    var norm = function (t) { return t.replace(/\s+/g, ' ').trim().toLowerCase(); };
    var heading = null;
    if (sec) {
      var hs = root.querySelectorAll('h2,h3');
      for (var i = 0; i < hs.length; i++) if (norm(hs[i].dataset.enText || hs[i].textContent) === norm(sec)) { heading = hs[i]; break; }
    }
    function inSection(el) {
      if (!heading) return false;
      if (!(heading.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)) return false;
      var lvl = +heading.tagName[1], hs = root.querySelectorAll('h2,h3');
      for (var i = 0; i < hs.length; i++) {
        if (hs[i] !== heading && +hs[i].tagName[1] <= lvl &&
            (heading.compareDocumentPosition(hs[i]) & Node.DOCUMENT_POSITION_FOLLOWING)) {
          return !!(hs[i].compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING);
        }
      }
      return true;
    }

    var cur = -1;
    function go(i, smooth) {
      if (!marks.length) return;
      if (cur >= 0) marks[cur].classList.remove('cur');
      cur = (i + marks.length) % marks.length;
      var el = marks[cur]; el.classList.add('cur');
      el.scrollIntoView({ block: 'center', behavior: smooth && !reduce ? 'smooth' : 'auto' });
      count.textContent = (cur + 1) + ' / ' + marks.length;
    }

    // 3. bar
    var bar = document.createElement('div');
    bar.className = 'cafe-hitbar'; bar.setAttribute('role', 'status');
    var label = document.createElement('span'); label.className = 'q'; label.textContent = '“' + q + '”'; label.title = q;
    var count = document.createElement('span');
    function btn(t, aria, fn) { var b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('aria-label', aria); b.addEventListener('click', fn); return b; }
    bar.append(label, count,
      btn('↑', 'Previous match', function () { go(cur - 1, true); }),
      btn('↓', 'Next match', function () { go(cur + 1, true); }),
      btn('✕', 'Clear highlights', clear));
    document.body.appendChild(bar);
    count.textContent = marks.length ? '' : 'no matches';

    function clear() {
      marks.forEach(function (m) { m.replaceWith(document.createTextNode(m.textContent)); });
      root.normalize(); bar.remove(); style.remove();
      var u = new URL(location.href); u.searchParams.delete('hl'); u.searchParams.delete('sec');
      history.replaceState(null, '', u.pathname + (u.search || '') + u.hash);
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.contains(bar)) clear();
    });

    // 4. jump: first match inside the target section, else the section heading, else first match
    var start = 0;
    if (heading) {
      var idx = marks.findIndex(inSection);
      if (idx >= 0) start = idx;
      heading.classList.add('cafe-sec-flash');
      if (idx < 0) heading.scrollIntoView({ block: 'start', behavior: 'auto' });
    }
    if (marks.length && (!heading || marks.some(inSection))) go(start, false);
    else if (marks.length) { cur = -1; count.textContent = marks.length + ' matches'; }
  }

  // run after the page's own scripts have built their DOM
  if (document.readyState === 'complete') setTimeout(run, 0);
  else window.addEventListener('load', function () { setTimeout(run, 0); });
})();
