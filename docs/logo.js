// The Stagio logo, drawn and animated: the icon (the program screen in red, the preview in green,
// as in build/make-icons.ps1) and the wordmark (monoline lowercase "stagio", the i's dot is the
// red tally light). One drawing, three ways to show it: 'lockup' (icon + wordmark), 'icon',
// 'wordmark'. The animation is a function of time, so a page can play it and a recorder can step
// through it frame by frame (record.js).
//
//   const logo = StagioLogo.create(svgElement, { mode: 'lockup', ink: '#F2F4F5' });
//   logo.play();          // or logo.seek(seconds); logo.duration
//
// The story: the screens are drawn, a slide waiting in the preview goes up onto the program
// screen (what Stagio does all evening), the name writes itself, and the tally light comes on.
(function (root) {
  const NS = 'http://www.w3.org/2000/svg';
  const C = { tile: '#121416', black: '#000000', red: '#E5484D', redHi: '#FF8A8E', green: '#3DD68C', slide: '#D8DBDE' };
  // geometry: the icon on its 1024 grid, the wordmark with x-height 0..100 (baseline 100)
  const ICON = {
    tile: { x: 40, y: 40, w: 944, h: 944, r: 210 },
    program: { x: 150, y: 300, w: 600, h: 338, r: 28, sw: 40 },
    preview: { x: 560, y: 556, w: 314, h: 178, r: 20, sw: 28 },
  };
  const S_PATH = 'M 74,24 C 68,14 56,10 42,10 C 24,10 12,18 12,31 C 12,45 26,48 42,51 C 58,54 72,57 72,70 C 72,83 60,90 42,90 C 26,90 14,85 8,74';
  const LETTERS = [ // each letter: its strokes, drawn one after the other
    [{ d: S_PATH }],
    [{ d: 'M 132,-38 V 60 A 40 40 0 0 0 172,100 H 184' }, { d: 'M 110,10 H 170' }],
    [{ c: [256, 50, 40] }, { d: 'M 296,0 V 100' }],
    [{ c: [382, 50, 40] }, { d: 'M 422,0 V 100 A 40 40 0 0 1 347.36,120' }],
    [{ d: 'M 468,0 V 100' }],
    [{ c: [554, 50, 40], start: -90 }],
  ];
  const DOT = { cx: 468, cy: -32, r: 13 };
  const WM_STROKE = 20;
  // where the icon and the wordmark sit in the lockup (wordmark units)
  const LOCK = { iconX: -10, iconY: -70, iconScale: 230 / 1024, wmX: 262, wmY: 0, wmScale: 0.97 };
  const VIEW = {
    lockup: [-30, -90, 900, 270],
    icon: [-20, -80, 250, 250],
    wordmark: [LOCK.wmX - 20, -75, 640, 245],
  };

  const clamp = (x) => Math.max(0, Math.min(1, x));
  const ease = {
    out: (x) => 1 - Math.pow(1 - x, 3),
    inOut: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
    sine: (x) => -(Math.cos(Math.PI * x) - 1) / 2,
  };
  const seg = (t, a, b, e = ease.inOut) => e(clamp((t - a) / (b - a)));
  const mix = (a, b, p) => a + (b - a) * p;
  const mixColor = (a, b, p) => {
    const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
    const x = h(a), y = h(b);
    return `#${x.map((v, i) => Math.round(mix(v, y[i], p)).toString(16).padStart(2, '0')).join('')}`;
  };

  function el(name, attrs, parent) {
    const e = document.createElementNS(NS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const rect = (g, o, attrs, parent) => el('rect', { x: o.x, y: o.y, width: o.w, height: o.h, rx: o.r, ...attrs }, parent);

  /**
   * Draws the logo into `svg` and returns { seek(t), play(), stop(), duration }.
   * opts.mode: 'lockup' | 'icon' | 'wordmark'; opts.ink: the wordmark's colour (white on dark,
   * '#121416' on light); opts.still: draw the finished logo only.
   */
  function create(svg, opts = {}) {
    const mode = opts.mode || 'lockup';
    const ink = opts.ink || '#F2F4F5';
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.setAttribute('viewBox', VIEW[mode].join(' '));
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Stagio');

    const showIcon = mode !== 'wordmark';
    const showWord = mode !== 'icon';
    // In 'wordmark' the name starts at once; in 'lockup' it starts while the screens are drawn.
    const wOff = mode === 'wordmark' ? -0.85 : 0;
    const T = {
      tile: [0, 0.45], program: [0.25, 0.95], programFill: [0.55, 0.95], preview: [0.65, 1.2], previewFill: [0.9, 1.2],
      slideIn: [1.25, 1.4], take: [1.45, 1.95], flash: [1.95, 2.3], slideOut: [2.05, 2.45],
      letters: 1.0 + wOff, letterLen: 0.5, stagger: 0.12, dotPop: [2.3 + wOff, 2.5 + wOff], blink: [2.62 + wOff, 2.7 + wOff],
    };
    const duration = mode === 'icon' ? 2.6 : 2.85 + wOff;

    const parts = {};
    if (showIcon) {
      const g = el('g', { transform: `translate(${LOCK.iconX} ${LOCK.iconY}) scale(${LOCK.iconScale})` }, svg);
      parts.tileG = el('g', {}, g);
      rect(null, ICON.tile, { fill: C.tile }, parts.tileG);
      const P = ICON.program, V = ICON.preview;
      // as in today's icon: the preview (green) lies over the program screen's corner
      parts.programFill = rect(null, P, { fill: C.black }, g);
      parts.program = rect(null, P, { fill: 'none', stroke: C.red, 'stroke-width': P.sw }, g);
      parts.previewFill = rect(null, V, { fill: C.black }, g);
      parts.preview = rect(null, V, { fill: 'none', stroke: C.green, 'stroke-width': V.sw }, g);
      // the slide that goes from the preview up onto the program screen: a card with two lines of text
      parts.slideG = el('g', {}, g);
      parts.slide = el('rect', { fill: C.slide, rx: 10 }, parts.slideG);
      parts.lines = [0, 1].map(() => el('rect', { fill: '#6B7177', rx: 4 }, parts.slideG));
    }
    if (showWord) {
      const g = el('g', { transform: `translate(${LOCK.wmX} ${LOCK.wmY}) scale(${LOCK.wmScale})`, fill: 'none', stroke: ink, 'stroke-width': WM_STROKE, 'stroke-linejoin': 'round' }, svg);
      parts.letters = LETTERS.map((strokes) => strokes.map((s) => {
        if (s.d) return el('path', { d: s.d }, g);
        const [cx, cy, r] = s.c;
        // a circle drawn as a path, so the drawing starts where we want (3 o'clock unless said)
        const a = ((s.start || 0) * Math.PI) / 180;
        const x0 = cx + r * Math.cos(a), y0 = cy + r * Math.sin(a);
        const x1 = cx - r * Math.cos(a), y1 = cy - r * Math.sin(a);
        return el('path', { d: `M ${x0},${y0} A ${r} ${r} 0 1 1 ${x1},${y1} A ${r} ${r} 0 1 1 ${x0},${y0}` }, g);
      }));
      parts.dotG = el('g', {}, g);
      parts.dot = el('circle', { cx: DOT.cx, cy: DOT.cy, r: DOT.r, fill: C.red, stroke: 'none' }, parts.dotG);
    }
    // lengths for drawing the strokes
    const len = new Map();
    const measure = (e) => { if (!len.has(e)) len.set(e, e.getTotalLength ? e.getTotalLength() : 1000); return len.get(e); };
    const draw = (e, p) => {
      const L = measure(e) + 1;
      e.setAttribute('stroke-dasharray', `${L} ${L}`);
      e.setAttribute('stroke-dashoffset', String(L * (1 - p)));
      e.setAttribute('visibility', p <= 0 ? 'hidden' : 'visible');
    };

    function seek(t) {
      if (showIcon) {
        const s = seg(t, ...T.tile, ease.out);
        parts.tileG.setAttribute('opacity', s);
        parts.tileG.setAttribute('transform', `translate(512 512) scale(${mix(0.9, 1, s)}) translate(-512 -512)`);
        draw(parts.program, seg(t, ...T.program));
        parts.programFill.setAttribute('opacity', seg(t, ...T.programFill));
        draw(parts.preview, seg(t, ...T.preview));
        parts.previewFill.setAttribute('opacity', seg(t, ...T.previewFill));
        // slide: inside the preview, then onto the program, then it settles into the logo
        const P = ICON.program, V = ICON.preview;
        const from = { x: V.x + 30, y: V.y + 30, w: V.w - 60, h: V.h - 60 };
        const to = { x: P.x + 44, y: P.y + 44, w: P.w - 88, h: P.h - 88 };
        const m = seg(t, ...T.take);
        const r = { x: mix(from.x, to.x, m), y: mix(from.y, to.y, m), w: mix(from.w, to.w, m), h: mix(from.h, to.h, m) };
        const box = (e, x, y, w, h) => { e.setAttribute('x', x); e.setAttribute('y', y); e.setAttribute('width', Math.max(0, w)); e.setAttribute('height', Math.max(0, h)); };
        box(parts.slide, r.x, r.y, r.w, r.h);
        box(parts.lines[0], r.x + r.w * 0.14, r.y + r.h * 0.32, r.w * 0.72, r.h * 0.12);
        box(parts.lines[1], r.x + r.w * 0.26, r.y + r.h * 0.56, r.w * 0.48, r.h * 0.12);
        parts.slideG.setAttribute('opacity', seg(t, ...T.slideIn) * (1 - seg(t, ...T.slideOut)));
        // the program screen lights up as the slide lands on it
        const f = seg(t, ...T.flash, (x) => Math.sin(Math.PI * x));
        parts.program.setAttribute('stroke', mixColor(C.red, C.redHi, f));
      }
      if (showWord) {
        parts.letters.forEach((strokes, i) => {
          const a = T.letters + i * T.stagger;
          const each = T.letterLen / strokes.length;
          strokes.forEach((e, j) => draw(e, seg(t, a + j * each * 0.8, a + (j + 1) * each + 0.05, ease.sine)));
        });
        // the tally light: comes on with a small pop, flickers once, stays on
        const pop = clamp((t - T.dotPop[0]) / (T.dotPop[1] - T.dotPop[0]));
        const sc = pop <= 0 ? 0 : pop < 0.6 ? mix(0, 1.25, ease.out(pop / 0.6)) : mix(1.25, 1, ease.inOut((pop - 0.6) / 0.4));
        parts.dotG.setAttribute('transform', `translate(${DOT.cx} ${DOT.cy}) scale(${sc}) translate(${-DOT.cx} ${-DOT.cy})`);
        parts.dot.setAttribute('opacity', t >= T.blink[0] && t < T.blink[1] ? 0.15 : 1);
      }
    }

    let raf = 0;
    function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }
    function play(onEnd) {
      stop();
      const reduce = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) { seek(duration); if (onEnd) onEnd(); return; }
      const t0 = performance.now();
      const tick = (now) => {
        const t = (now - t0) / 1000;
        seek(Math.min(t, duration));
        if (t < duration) raf = requestAnimationFrame(tick); else { raf = 0; if (onEnd) onEnd(); }
      };
      seek(0);
      raf = requestAnimationFrame(tick);
    }
    seek(opts.still ? duration : 0);
    return { seek, play, stop, duration };
  }

  root.StagioLogo = { create, COLORS: C };
})(typeof window !== 'undefined' ? window : globalThis);
