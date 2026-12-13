// The site's buttons: language, Windows / Mac, and on the guide the contents, search and the
// section you are in. prefs.js (in <head>) has already set the classes on <html>.
(function () {
  var P = window.stagioPrefs;
  var root = document.documentElement;
  var zh = P.lang === 'zh';
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  // ---- language ----
  function showLang(l) {
    P.lang = l; zh = l === 'zh';
    root.classList.remove('lang-zh', 'lang-en');
    root.classList.add('lang-' + l);
    root.lang = zh ? 'zh-Hans' : 'en';
    $$('[data-lang-toggle]').forEach(function (b) {
      b.innerHTML = zh ? '<span class="long">English</span><span class="short">EN</span>' : '中文'; // EN on a narrow phone
      b.setAttribute('aria-label', zh ? 'Switch to English' : '切换到中文');
    });
    $$('[data-guide]').forEach(function (a) { a.setAttribute('href', a.getAttribute('data-guide') + (zh ? 'zh.html' : '') + (a.getAttribute('data-hash') || '')); });
  }
  showLang(P.lang);
  $$('[data-lang-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      var next = P.lang === 'zh' ? 'en' : 'zh';
      P.setLang(next);
      if (P.only && P.other) location.href = P.other + location.hash; else showLang(next);
    });
  });

  // ---- Windows / Mac ----
  function showOS() {
    $$('[data-set-os]').forEach(function (b) {
      if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', String(b.getAttribute('data-set-os') === P.os));
    });
    if (typeof search === 'function' && q && q.value) search(); // what matches depends on what is shown
  }
  $$('[data-set-os]').forEach(function (b) {
    b.addEventListener('click', function () { P.setOS(b.getAttribute('data-set-os')); showOS(); });
  });

  // ---- download page: the Mac button is the main one on a Mac ----
  if (P.detectedMac) root.classList.add('on-mac');

  // ---- guide: contents, search, where you are ----
  var side = document.getElementById('side');
  var q = document.getElementById('q');
  var info = document.getElementById('qInfo');
  var sections = $$('.g-body > section[id]');
  var links = $$('#toc a');
  var search = null;

  if (side) {
    var toggle = side.querySelector('.side-toggle');
    var close = function () { side.classList.remove('open'); if (toggle) toggle.setAttribute('aria-expanded', 'false'); };
    if (toggle) toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = side.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('click', function (e) { if (!side.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  // The section in view: the last one whose top has passed the header.
  if (sections.length) {
    var current = null;
    var mark = function () {
      var top = (side && getComputedStyle(side).position === 'sticky' && innerWidth <= 960 ? side.getBoundingClientRect().bottom : 70) + 24;
      var now = null;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].offsetParent === null) continue; // hidden by the search
        if (sections[i].getBoundingClientRect().top <= top) now = sections[i].id; else break;
      }
      if (!now) { var first = sections.filter(function (s) { return s.offsetParent !== null; })[0]; now = first && first.id; }
      if (now === current) return;
      current = now;
      links.forEach(function (a) { a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + now)); });
    };
    var queued = false;
    addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; mark(); }); } }, { passive: true });
    addEventListener('resize', mark);
    mark();
  }

  // Learn: the tutorial and the guide are one area. Each page lists the other page's sections
  // (#tocOther) and its search also looks there (#otherHits), from the other page fetched once.
  var otherBox = document.getElementById('tocOther');
  var otherHits = document.getElementById('otherHits');
  var otherSecs = [];
  var otherLinks = '';
  var esc = function (t) { return t.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var searchOther = function (words) {
    if (!otherHits) return 0;
    var hits = !words.length ? [] : otherSecs.filter(function (s) { return words.every(function (w) { return s.text.indexOf(w) !== -1; }); });
    if (!hits.length) { otherHits.hidden = true; otherHits.innerHTML = ''; otherLinks = ''; return 0; }
    var qs = '?q=' + encodeURIComponent(words.join(' '));
    otherLinks = hits.slice(0, 8).map(function (s) {
      return '<a href="' + esc(otherBox.getAttribute('data-src') + qs + '#' + s.id) + '">' + esc(s.title) + '</a>';
    }).join('');
    otherHits.innerHTML = '<p>' + esc(otherBox.getAttribute('data-name')) + ' · ' + hits.length + '</p>' + otherLinks;
    otherHits.hidden = false;
    return hits.length;
  };
  if (otherBox && window.fetch && window.DOMParser) {
    fetch(otherBox.getAttribute('data-src')).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (html) {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var src = otherBox.getAttribute('data-src');
      otherSecs = Array.prototype.slice.call(doc.querySelectorAll('.g-body > section[id]')).map(function (s) {
        var h = s.querySelector('h2');
        var t = h ? h.cloneNode(true) : null;
        if (t) Array.prototype.slice.call(t.querySelectorAll('.tag')).forEach(function (x) { x.remove(); });
        // only the text of the system being shown counts, as on this page
        Array.prototype.slice.call(s.querySelectorAll('[data-os]')).forEach(function (x) { if (x.getAttribute('data-os') !== P.os) x.remove(); });
        return { id: s.id, title: t ? t.textContent.trim() : s.id, text: s.textContent.toLowerCase() };
      });
      otherBox.innerHTML = '<p class="toc-h"><span>' + esc(otherBox.getAttribute('data-name')) + '</span><a href="' + esc(src) + '">' + (zh ? '打开 →' : 'Open →') + '</a></p>' +
        '<nav class="toc">' + otherSecs.map(function (s) { return '<a href="' + esc(src + '#' + s.id) + '">' + esc(s.title) + '</a>'; }).join('') + '</nav>';
      if (q && q.value && typeof search === 'function') search();
    }).catch(function () { /* offline or opened from a file: this page alone */ });
  }

  // Search: shows only the sections that have every word typed, with the words marked.
  if (q && sections.length) {
    var marks = [];
    var unmark = function () {
      marks.forEach(function (m) { var p = m.parentNode; if (!p) return; p.replaceChild(document.createTextNode(m.textContent), m); p.normalize(); });
      marks = [];
    };
    var markIn = function (el, words) {
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
        // skip the text of the other system (hidden)
        acceptNode: function (n) { return n.parentNode.offsetParent === null ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; },
      });
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      var re = new RegExp('(' + words.map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')', 'gi');
      nodes.forEach(function (n) {
        if (!re.test(n.nodeValue)) return;
        re.lastIndex = 0;
        var frag = document.createDocumentFragment();
        var last = 0;
        n.nodeValue.replace(re, function (m, g, at) {
          if (at > last) frag.appendChild(document.createTextNode(n.nodeValue.slice(last, at)));
          var mk = document.createElement('mark'); mk.textContent = m; frag.appendChild(mk); marks.push(mk);
          last = at + m.length;
        });
        if (last < n.nodeValue.length) frag.appendChild(document.createTextNode(n.nodeValue.slice(last)));
        n.parentNode.replaceChild(frag, n);
      });
    };
    var none = document.getElementById('noResults');
    var noneText = none ? none.innerHTML : '';
    search = function () {
      unmark();
      var words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      root.classList.toggle('searching', words.length > 0);
      var found = 0;
      sections.forEach(function (s, i) {
        s.classList.remove('nomatch');
        var hit = !words.length || words.every(function (w) { return s.innerText.toLowerCase().indexOf(w) !== -1; });
        s.classList.toggle('nomatch', !hit);
        if (links[i]) links[i].classList.toggle('nomatch', !hit);
        if (hit && words.length) { found++; markIn(s, words); }
      });
      var there = searchOther(words);
      if (none) {
        none.hidden = !words.length || found > 0;
        // nothing here but something on the other page: say so where the reader is looking
        none.innerHTML = !found && there
          ? (zh ? '这一页没有。在' + otherBox.getAttribute('data-name') + '里：' : 'Not on this page. In the ' + otherBox.getAttribute('data-name').toLowerCase() + ':') + '<span class="other-hits">' + otherLinks + '</span>'
          : noneText;
      }
      if (info) info.textContent = !words.length ? '' : found
        ? (zh ? '找到 ' + found + ' 节 · Esc 清除' : found + (found === 1 ? ' section' : ' sections') + ' · Esc to clear')
        : there ? (zh ? '这一页没有，另一页有' : 'Not on this page; see below') : (zh ? '没有找到' : 'Nothing found');
      // the results start below the video: bring them up if the page is still at the top
      var lay = document.querySelector('.g-layout');
      var head = document.querySelector('.site-head');
      if (words.length && lay && head) {
        var gap = lay.getBoundingClientRect().top - head.getBoundingClientRect().bottom;
        if (gap > 1) scrollBy({ top: gap, behavior: 'instant' }); // 'auto' would follow the page's smooth scrolling
      }
    };
    var timer = null;
    q.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(search, 150); });
    q.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { q.value = ''; search(); q.blur(); }
      if (e.key === 'Enter') { var m = marks[0]; if (m) m.scrollIntoView({ block: 'center' }); q.blur(); if (side) side.classList.remove('open'); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement !== q && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); }
    });
    var clear = document.getElementById('qClear');
    if (clear) clear.addEventListener('click', function () { q.value = ''; search(); q.focus(); });
    var fromUrl = (/[?&]q=([^&#]*)/.exec(location.search) || [])[1];
    if (fromUrl) { q.value = decodeURIComponent(fromUrl.replace(/\+/g, ' ')); search(); }
  }

  showOS();

  // ---- the logo at the top of the download page: drawn once when it comes into view ----
  var holder = document.querySelector('.hero-logo');
  if (holder && window.StagioLogo) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    holder.replaceChild(svg, holder.firstElementChild); // in the page first: the strokes are measured
    var light = window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches;
    var logo = window.StagioLogo.create(svg, { mode: 'lockup', ink: light ? '#121416' : '#F2F4F5' });
    svg.setAttribute('viewBox', '-12 -72 864 234'); // without margins, like icons/lockup.svg
    var played = false;
    var go = function () { if (!played) { played = true; setTimeout(function () { logo.play(); }, 250); } };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); go(); } }, { threshold: 0.6 });
      io.observe(holder);
    } else go();
    holder.addEventListener('click', function () { played = true; logo.play(); });
  }

  // ---- the demo: a small console to press (slides, black, music fades, cues) ----
  // Nothing real happens: it shows what one person does during an event, in a few presses.
  var demo = document.getElementById('demo');
  if (demo) (function () {
    var SL = [
      { c: 's1', h: 'Welcome', p: 'Spring Gathering · 7 pm', bar: true },
      { c: 's4', h: 'Tonight', lines: 3 },
      { c: 's2', h: 'Building Together', p: 'Talk · 30 minutes' },
      { c: 's3', h: 'Three ideas', lines: 3 },
      { c: 's5', h: 'Thank you', p: 'See you in the hall' },
    ];
    var st = { i: 0, black: false, level: 70, playing: true };
    var fading = null;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var el = function (id) { return document.getElementById(id); };
    var slide = function (s) {
      if (!s) return '<div class="sl end"><p>End of show</p></div>';
      var h = '<div class="sl ' + s.c + '">' + (s.bar ? '<div class="bar"></div>' : '') + '<h4>' + s.h + '</h4>' + (s.p ? '<p>' + s.p + '</p>' : '');
      if (s.lines) { h += '<div class="lines">'; for (var k = 0; k < s.lines; k++) h += '<i></i>'; h += '</div>'; }
      return h + '</div>';
    };
    var music = function () {
      el('dmLevel').style.width = st.level.toFixed(1) + '%';
      el('dmLevelTxt').textContent = Math.round(st.level) + '%';
      var on = st.playing && st.level > 0.5;
      el('dmMusic').className = on ? '' : 'off';
      el('dmMusic').innerHTML = 'MUSIC <b>' + (fading ? 'FADING' : on ? 'PLAYING' : 'PAUSED') + '</b>';
    };
    var shown = -1;
    var render = function () {
      if (shown !== st.i) {
        shown = st.i;
        el('dmProg').querySelector('.host').innerHTML = slide(SL[st.i]);
        el('dmPrev').querySelector('.host').innerHTML = slide(SL[st.i + 1]);
      }
      var n = (st.i + 1) + '/' + SL.length;
      el('dmProgCap').textContent = (st.black ? 'Black · ' : '') + n + ' · ' + SL[st.i].h;
      el('dmPrevCap').textContent = SL[st.i + 1] ? (st.i + 2) + ' · ' + SL[st.i + 1].h : 'End of show';
      demo.classList.toggle('is-black', st.black);
      el('dmTally').textContent = st.black ? 'BLACK' : 'PROGRAM';
      el('dmBlack').classList.toggle('on', st.black);
      el('dmBlack').setAttribute('aria-pressed', String(st.black));
      el('dmPpt').innerHTML = 'PPT <b>' + (st.black ? 'BLACK ' : 'LIVE ') + n + '</b>';
      music();
    };
    // a fade: smooth, about 2 s, like Stagio's own; a fade to 0 pauses the player at the end
    var fadeTo = function (target) {
      if (fading) cancelAnimationFrame(fading.raf);
      if (target > 0) st.playing = true;
      var from = st.level, dur = reduce ? 1 : 1800, t0 = performance.now();
      fading = { raf: 0 };
      var step = function (now) {
        var p = Math.min(1, (now - t0) / dur);
        var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        st.level = from + (target - from) * e;
        if (p < 1) fading.raf = requestAnimationFrame(step);
        else { fading = null; if (target === 0) st.playing = false; }
        music();
      };
      fading.raf = requestAnimationFrame(step);
      music();
    };
    var go = function (n) { st.i = Math.max(0, Math.min(SL.length - 1, n)); render(); };
    var acts = {
      next: function () { go(st.i + 1); },
      prev: function () { go(st.i - 1); },
      black: function () { st.black = !st.black; render(); },
      fadeout: function () { fadeTo(0); },
      fadein: function () { fadeTo(70); },
    };
    var cues = {
      opening: function () { st.black = false; fadeTo(0); go(0); },
      'break': function () { st.black = true; fadeTo(70); render(); },
      resume: function () { st.black = false; fadeTo(0); render(); },
      close: function () { st.black = true; fadeTo(70); render(); },
    };
    demo.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-act], [data-cue]');
      if (!b) return;
      var a = b.getAttribute('data-act'), c = b.getAttribute('data-cue');
      if (a && acts[a]) acts[a]();
      if (c && cues[c]) {
        cues[c]();
        b.classList.add('ran');
        setTimeout(function () { b.classList.remove('ran'); }, 700);
      }
    });
    demo.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && e.target === demo)) { e.preventDefault(); acts.next(); }
      else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); acts.prev(); }
      else if (k === 'b' || k === 'B') { e.preventDefault(); acts.black(); }
    });
    render();
  })();
})();
