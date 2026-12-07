/* أُنْس — brand layer over the app bundle.
   Name, latin line, dedication, medallion and the three blue/yellow palettes.
   Everything it needs comes from brand.config.js. */
(function () {
  var C = window.UNS || {};
  var KEY = 'uns-theme';
  var NAME = C.name || 'أُنْس';
  var LAT = C.latin || 'UNS';
  var DED = C.dedication || [];
  var PAL = C.palette || [{ id: '1', title: 'نهار أزرق', swatch: '#1f6fb2' }];

  /* dedication: its own font and fixed gold, two lines, never derived from the theme */
  function dedHTML() {
    var t = DED.map(function (l) { return '<span class="sir-dl">' + l + '</span>'; }).join('');
    return '<span class="sir-dedic">' + t + '</span>';
  }

  /* medallion: a ring with a twelve-ray glow, the name inside, latin + rule below */
  function medallion() {
    var rays = '', i, a, x1, y1, x2, y2;
    for (i = 0; i < 12; i++) {
      a = (Math.PI * 2 * i) / 12;
      x1 = 150 + Math.cos(a) * 112; y1 = 150 + Math.sin(a) * 112;
      x2 = 150 + Math.cos(a) * 121; y2 = 150 + Math.sin(a) * 121;
      rays += '<path d="M' + x1.toFixed(1) + ',' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ',' + y2.toFixed(1) + '"/>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="100%" role="img" aria-label="' + NAME + '">' +
      '<g fill="none" stroke="currentColor" stroke-linecap="round">' +
      '<circle cx="150" cy="150" r="104" stroke-width="1.4"/>' +
      '<circle cx="150" cy="150" r="88" stroke-width="0.8" opacity="0.5"/>' +
      '<g stroke-width="2" opacity="0.85">' + rays + '</g>' +
      '</g>' +
      '<g fill="currentColor"><path d="M150,16 L143,30 L150,44 L157,30 Z"/></g>' +
      '<text x="150" y="322" text-anchor="middle" font-family="Georgia,DejaVu Serif,serif" font-size="25" letter-spacing="9" fill="currentColor">' + LAT + '</text>' +
      '<path d="M62,346 H238" stroke="currentColor" stroke-width="1" opacity="0.5"/>' +
      '</svg>';
  }

  function cur() {
    var q = '';
    try { q = (location.search.match(/[?&]t=([123])/) || [])[1] || ''; } catch (e) {}
    if (q) { try { localStorage.setItem(KEY, q); } catch (e) {} return q; }
    var t = null;
    try { t = localStorage.getItem(KEY); } catch (e) {}
    return (t === '1' || t === '2' || t === '3') ? t : '2';
  }
  function setTheme(t) {
    try { localStorage.setItem(KEY, t); } catch (e) {}
    document.documentElement.setAttribute('data-ath', t);
    sync();
  }
  function sync() {
    var t = cur();
    document.querySelectorAll('.ath-sw button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-t') === t ? 'true' : 'false');
    });
    document.querySelectorAll('.sir-tiles button').forEach(function (b) {
      b.className = b.getAttribute('data-t') === t ? 'zad-on' : '';
    });
  }
  function setText(el, txt) { if (el && el.textContent !== txt) el.textContent = txt; }

  /* the app ships its own four-theme screen; it is dead weight under our palettes,
     so the screen is rebuilt with the three blue/yellow directions */
  function themesScreen() {
    var title = document.querySelector('.zad-top .zad-title');
    if (!title || title.textContent.trim() !== 'الألوان') return;
    var box = document.querySelector('main .zad-tiles');
    if (!box || box.getAttribute('data-sir') === '1') return;
    box.setAttribute('data-sir', '1');
    box.innerHTML = PAL.map(function (p) {
      return '<button type="button" data-t="' + p.id + '"><i style="color:' + p.swatch + ';font-size:34px">●</i><b>' + p.title + '</b></button>';
    }).join('');
    box.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function (ev) { ev.stopPropagation(); setTheme(b.getAttribute('data-t')); });
    });
    sync();
  }

  function brand() {
    document.querySelectorAll('.zad-brand b').forEach(function (e) { setText(e, NAME); });
    document.querySelectorAll('.zad-brand span').forEach(function (e) { setText(e, LAT); });

    document.querySelectorAll('.zad-dedic').forEach(function (e) {
      if (e.closest('.zad-splash')) return;
      var h = dedHTML();
      if (e.innerHTML !== h) e.innerHTML = h;
    });

    var sp = document.querySelector('.zad-splash');
    if (sp) {
      var w = sp.querySelector('.zad-mark-wrap');
      if (w && !w.querySelector('.ath-med')) {
        w.innerHTML = '<div class="uns-mark"><b class="uns-word">' + (C.word || NAME) + '</b><span class="uns-lat">' + LAT + '</span><i class="uns-rule"></i></div>';
        w.style.width = '212px'; w.style.height = 'auto'; w.style.display = 'block';
      }
      var sub = sp.querySelector('.zad-splash-sub');
      if (sub && sub.innerHTML !== dedHTML()) sub.innerHTML = dedHTML();
      var d = sp.querySelector('.zad-dedic-s');
      if (d && d.style.display !== 'none') d.style.display = 'none';
    }

    var top = document.querySelector('.zad-top');
    if (top && !top.querySelector('.ath-sw')) {
      var sw = document.createElement('div');
      sw.className = 'ath-sw';
      sw.setAttribute('role', 'group');
      sw.setAttribute('aria-label', 'اللون');
      sw.innerHTML = PAL.map(function (p) {
        return '<button type="button" data-t="' + p.id + '" aria-pressed="false" title="' + p.title + '" style="background:' + p.swatch + '"></button>';
      }).join('');
      sw.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function (ev) { ev.stopPropagation(); setTheme(b.getAttribute('data-t')); });
      });
      top.appendChild(sw);
      sync();
    }
    themesScreen();
    if (document.title !== NAME) document.title = NAME;
  }

  document.documentElement.setAttribute('data-ath', cur());
  var t = null;
  function queue() { if (t) return; t = setTimeout(function () { t = null; brand(); }, 120); }
  new MutationObserver(queue).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  document.addEventListener('DOMContentLoaded', brand);
  window.addEventListener('load', brand);
  try { brand(); } finally { document.documentElement.classList.add('brand-ready'); }
setTimeout(function () { document.documentElement.classList.add('brand-ready'); }, 1500);
})();
