/* Proxi promo — deterministic timeline engine (window.renderAt(t) in seconds, t in [0, 45]). */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const clamp = (x, a, b) => Math.min(b === undefined ? 1 : b, Math.max(a === undefined ? 0 : a, x));
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const lerp = (a, b, u) => a + (b - a) * u;
  const eoc = (u) => 1 - Math.pow(1 - u, 3);
  const eic = (u) => u * u * u;
  const eio = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
  const eob = (u) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };
  const sin = Math.sin;
  const F = (x) => x.toFixed(4);

  // ------------------------------------------------------------------ backgrounds
  const FOREST_HTML = `
    <div class="blob o"></div><div class="blob m"></div><div class="blob c"></div>
    <div class="contours"><svg viewBox="0 0 1600 1600" width="1600" height="1600">
      <g fill="none" stroke="#B9F0D8" stroke-opacity=".09" stroke-width="2.4">
        <ellipse cx="800" cy="800" rx="770" ry="566" transform="rotate(-18 800 800)"/>
        <ellipse cx="800" cy="800" rx="696" ry="506" transform="rotate(-18 800 800)"/>
        <ellipse cx="800" cy="800" rx="616" ry="436" transform="rotate(-18 800 800)"/>
        <ellipse cx="800" cy="800" rx="534" ry="368" transform="rotate(-18 800 800)"/>
        <ellipse cx="800" cy="800" rx="446" ry="302" transform="rotate(-18 800 800)"/>
        <ellipse cx="800" cy="800" rx="352" ry="236" transform="rotate(-18 800 800)"/>
      </g>
      <g fill="none" stroke="#FFB25C" stroke-opacity=".20" stroke-width="3.5" stroke-dasharray="3 17" stroke-linecap="round">
        <path d="M 110 1150 C 420 860, 660 1280, 990 760 S 1300 420, 1500 380"/>
        <path d="M 220 1370 C 560 1090, 780 1440, 1120 930"/>
      </g>
    </svg></div>
    <div class="veil"></div>`;
  const CREAM_HTML = `<div class="dots"></div><div class="blob c1"></div><div class="blob c2"></div>`;
  document.querySelectorAll('[data-bg="forest"]').forEach((el) => { el.innerHTML = FOREST_HTML; });
  document.querySelectorAll('[data-bg="cream"]').forEach((el) => { el.innerHTML = CREAM_HTML; });

  const bgForests = Array.from(document.querySelectorAll('.bg-forest')).map((el) => ({
    o: el.querySelector('.blob.o'), m: el.querySelector('.blob.m'), c: el.querySelector('.blob.c'), ct: el.querySelector('.contours'),
  }));
  const bgCreams = Array.from(document.querySelectorAll('.bg-cream')).map((el) => ({
    c1: el.querySelector('.blob.c1'), c2: el.querySelector('.blob.c2'),
  }));

  // ------------------------------------------------------------------ element cache
  const E = {};
  ['s1', 's2', 'stageClient', 's4', 's5a', 's5b', 's6', 'subs',
    's1-plate', 's1-l1', 's1-l2', 's1-ul', 's1-dash', 's1-b1', 's1-b2', 's1-orb', 's1-orb2', 's1-rpath', 's1-n1', 's1-n2', 's1-n3', 's1-route',
    's2-arc', 's2-kicker', 'endHead', 'endHeadTxt', 'endHeadUl', 's3head', 's3kicker', 'pClient', 'plusOne',
    's4kicker', 's4title', 'arcs', 'arc1', 'arc2', 'arc3', 'hub', 'pC4', 'pM', 'pD', 'lblC', 'lblM', 'lblD', 'rg-m', 'rg-d',
    's5a-in', 's5a-kicker', 's5a-route-fill', 's5b-kicker', 's5b-bus', 's5b-bus-dash', 's5b-dot1', 's5b-dot2', 'p5L', 'p5C', 'p5R', 's5b-line1', 's5b-line2', 's5b-pre',
    's6-flash', 's6-glow', 's6-plate', 's6-l1', 's6-l2', 's6-ul', 's6-foot', 's6-r0', 's6-r1', 's6-r2', 's6-r3'].forEach((id) => { E[id] = $(id); });

  // ------------------------------------------------------------------ S1 / S2 elements
  const s1Chips = Array.from(document.querySelectorAll('#s1-chips .chip'));
  const s1ChipBase = [{ t0: 3.62 }, { t0: 3.76 }, { t0: 3.90 }];
  const s1Nodes = [
    { el: E['s1-n1'], cx: 70, cy: 214, t0: 1.30 },
    { el: E['s1-n2'], cx: 540, cy: 150, t0: 2.00 },
    { el: E['s1-n3'], cx: 1010, cy: 168, t0: 2.70 },
  ];
  const s2Heads = Array.from(document.querySelectorAll('#s2-heads .head'));
  const S2_HEAD_WIN = [[5.10, 6.76], [6.76, 7.80], [7.80, 9.64]];
  const s2Cards = Array.from(document.querySelectorAll('#s2-cards .fcard'));
  const S2_CARD_T = [5.22, 6.80, 7.76];
  const s2CardBaseShadow = s2Cards.map((c) => getComputedStyle(c).boxShadow);

  // ------------------------------------------------------------------ stageClient elements
  const orbitEls = Array.from(document.querySelectorAll('#orbit .ob, #stageClient > .ob'));
  const ORBIT = [
    { el: orbitEls[0], left: 70, top: 560, t0: 9.98 },
    { el: orbitEls[1], left: 906, top: 486, t0: 10.16 },
    { el: orbitEls[2], left: 930, top: 1192, t0: 10.34 },
  ];
  const s3Counts = Array.from(document.querySelectorAll('#s3count .count'));
  const s3Titles = Array.from(document.querySelectorAll('#s3titles .stitle'));
  const s3Segs = Array.from(document.querySelectorAll('#s3segs .seg i'));
  const STEPS = [
    { a: 12.86, b: 15.78 }, { a: 15.78, b: 17.24 }, { a: 17.24, b: 19.24 }, { a: 19.24, b: 21.42 }, { a: 21.42, b: 24.95 },
  ];
  const pClientShots = {};
  document.querySelectorAll('#pClient .shot').forEach((el) => { pClientShots[el.dataset.shot] = el; });
  const SHOTS_C = [
    { id: 'welcome', a: 9.55, b: 13.06, type: 'initial', zin: 9.90, zoom: 0.035, ox: 50, oy: 50 },
    { id: 'client-home', a: 13.05, b: 15.15, type: 'fade', zoom: 0.055, ox: 50, oy: 64 },
    { id: 'client-explore', a: 15.15, b: 16.15, type: 'slide', zoom: 0.03, ox: 50, oy: 52 },
    { id: 'client-store', a: 16.15, b: 16.72, type: 'slide', zoom: 0.025, ox: 50, oy: 42 },
    { id: 'client-store-products', a: 16.72, b: 17.25, type: 'slide', zoom: 0.04, ox: 50, oy: 66 },
    { id: 'client-product', a: 17.25, b: 18.25, type: 'slide', zoom: 0.03, ox: 50, oy: 56 },
    { id: 'client-product-added', a: 18.25, b: 18.95, type: 'pop', zoom: 0.015, ox: 50, oy: 50 },
    { id: 'client-cart', a: 18.95, b: 19.25, type: 'slide', zoom: 0.02, ox: 50, oy: 30 },
    { id: 'client-checkout', a: 19.25, b: 20.55, type: 'slide', zoom: 0.025, ox: 50, oy: 54 },
    { id: 'client-confirmation', a: 20.55, b: 21.42, type: 'fade', zoom: 0.02, ox: 50, oy: 30 },
    { id: 'client-tracking', a: 21.42, b: 25.5, type: 'slide', zoom: 0.045, ox: 50, oy: 50, pan: -1.5, panA: 21.95, panB: 23.5 },
  ];
  SHOTS_C.forEach((s) => { s.el = pClientShots[s.id]; if (s.el) { s.el.style.transformOrigin = s.ox + '% ' + s.oy + '%'; } });

  const RING_C = [
    { el: $('rg1'), t0: 17.99, dur: 0.42, x: 56, y: 95.7, d: 94, c: '#FFB25C' },
    { el: $('rg2'), t0: 18.08, dur: 0.42, x: 56, y: 95.7, d: 94, c: '#FFB25C' },
    { el: $('rg3'), t0: 18.29, dur: 0.46, x: 92.2, y: 4.6, d: 76, c: '#FFB25C' },
    { el: $('rg4'), t0: 18.40, dur: 0.46, x: 92.2, y: 4.6, d: 76, c: '#FFB25C' },
    { el: $('rg5'), t0: 20.04, dur: 0.42, x: 51, y: 95.7, d: 96, c: '#8FE0BE' },
    { el: $('rg6'), t0: 20.13, dur: 0.42, x: 51, y: 95.7, d: 96, c: '#8FE0BE' },
    { el: $('rg7'), t0: 20.62, dur: 0.62, x: 50, y: 11.3, d: 150, c: '#FFB25C' },
    { el: $('rg8'), t0: 20.80, dur: 0.62, x: 50, y: 11.3, d: 150, c: '#FFB25C' },
    { el: $('rg9'), t0: 22.05, dur: 0.62, period: 0.62, until: 23.72, x: 9.6, y: 34.0, d: 64, c: '#8FE0BE' },
    { el: $('rg10'), t0: 22.28, dur: 0.62, period: 0.62, until: 23.72, x: 9.6, y: 34.0, d: 64, c: '#8FE0BE' },
    { el: $('rg11'), t0: 22.62, dur: 0.62, period: 0.62, until: 23.72, x: 9.6, y: 34.0, d: 64, c: '#FFB25C' },
    { el: $('rg12'), t0: 22.86, dur: 0.62, period: 0.62, until: 23.72, x: 9.6, y: 34.0, d: 64, c: '#FFB25C' },
  ];
  RING_C.forEach((r) => { r.el.style.borderColor = r.c; r.el.style.width = r.d + 'px'; r.el.style.height = r.d + 'px'; r.el.style.left = r.x + '%'; r.el.style.top = r.y + '%'; });

  function pulseRing(r, t) {
    let local, u;
    if (t < r.t0) { r.el.style.opacity = 0; return; }
    if (r.period) {
      if (t > r.until) { r.el.style.opacity = 0; return; }
      local = (t - r.t0) % r.period;
      if (local > r.dur) { r.el.style.opacity = 0; return; }
      u = local / r.dur;
    } else {
      u = (t - r.t0) / r.dur;
      if (u > 1) { r.el.style.opacity = 0; return; }
    }
    const op = (u < 0.12 ? u / 0.12 : 1) * Math.pow(1 - u, 1.25);
    const sc = lerp(0.5, 2.05, eoc(u));
    r.el.style.opacity = F(op);
    r.el.style.transform = `translate(-50%,-50%) scale(${F(sc)})`;
  }

  // ------------------------------------------------------------------ S4 elements
  const pC4Shot = document.querySelector('#pC4 .shot');
  const pMShots = {}; document.querySelectorAll('#pM .shot').forEach((el) => { pMShots[el.dataset.shot] = el; });
  const pDShot = document.querySelector('#pD .shot');
  const s4Phones = {
    C: { el: E.pC4, lbl: E.lblC },
    M: { el: E.pM, lbl: E.lblM },
    D: { el: E.pD, lbl: E.lblD },
  };
  const KF = {
    C: [
      { t: 24.9, cx: 540, cy: 880, s: 0.60, rot: 0, d: 0, f: 0 },
      { t: 27.92, cx: 540, cy: 880, s: 0.60, rot: 0, d: 0, f: 0 },
      { t: 28.50, cx: 118, cy: 1000, s: 0.42, rot: -7, d: 0.72, f: 0 },
      { t: 33.72, cx: 118, cy: 1000, s: 0.42, rot: -7, d: 0.72, f: 0 },
      { t: 34.32, cx: 540, cy: 880, s: 0.60, rot: 0, d: 0, f: 0 },
      { t: 35.4, cx: 540, cy: 880, s: 0.60, rot: 0, d: 0, f: 0 },
    ],
    M: [
      { t: 24.9, cx: 168, cy: 985, s: 0.50, rot: -6, d: 0, f: 0 },
      { t: 27.92, cx: 168, cy: 985, s: 0.50, rot: -6, d: 0, f: 0 },
      { t: 28.50, cx: 540, cy: 905, s: 1.0, rot: 0, d: 0, f: 1 },
      { t: 30.98, cx: 540, cy: 905, s: 1.0, rot: 0, d: 0, f: 1 },
      { t: 31.42, cx: 962, cy: 1000, s: 0.42, rot: 7, d: 0.72, f: 0 },
      { t: 33.72, cx: 962, cy: 1000, s: 0.42, rot: 7, d: 0.72, f: 0 },
      { t: 34.32, cx: 168, cy: 985, s: 0.50, rot: -6, d: 0, f: 0 },
      { t: 35.4, cx: 168, cy: 985, s: 0.50, rot: -6, d: 0, f: 0 },
    ],
    D: [
      { t: 24.9, cx: 912, cy: 985, s: 0.50, rot: 6, d: 0, f: 0 },
      { t: 27.92, cx: 912, cy: 985, s: 0.50, rot: 6, d: 0, f: 0 },
      { t: 28.50, cx: 962, cy: 1000, s: 0.42, rot: 7, d: 0.72, f: 0 },
      { t: 30.98, cx: 962, cy: 1000, s: 0.42, rot: 7, d: 0.72, f: 0 },
      { t: 31.42, cx: 540, cy: 905, s: 1.0, rot: 0, d: 0, f: 1 },
      { t: 33.72, cx: 540, cy: 905, s: 1.0, rot: 0, d: 0, f: 1 },
      { t: 34.32, cx: 912, cy: 985, s: 0.50, rot: 6, d: 0, f: 0 },
      { t: 35.4, cx: 912, cy: 985, s: 0.50, rot: 6, d: 0, f: 0 },
    ],
  };
  function track(kfs, t) {
    if (t <= kfs[0].t) return Object.assign({}, kfs[0]);
    for (let i = 0; i < kfs.length - 1; i++) {
      const a = kfs[i], b = kfs[i + 1];
      if (t <= b.t) {
        const u = eio(seg(t, a.t, b.t));
        const o = { t: t };
        ['cx', 'cy', 's', 'rot', 'd', 'f'].forEach((k) => { o[k] = lerp(a[k], b[k], u); });
        return o;
      }
    }
    return Object.assign({}, kfs[kfs.length - 1]);
  }
  const RING_M = { el: E['rg-m'], t0: 28.28, dur: 0.48, period: 0.48, until: 29.2, x: 76.5, y: 87.6, d: 112, c: '#FFB25C' };
  const RING_D = { el: E['rg-d'], t0: 32.35, dur: 0.55, period: 0.55, until: 33.55, x: 91.6, y: 76.1, d: 86, c: '#8FE0BE' };
  [RING_M, RING_D].forEach((r) => { r.el.style.borderColor = r.c; r.el.style.width = r.d + 'px'; r.el.style.height = r.d + 'px'; r.el.style.left = r.x + '%'; r.el.style.top = r.y + '%'; });
  pMShots['merchant-orders'].style.transformOrigin = '50% 50%';
  pMShots['merchant-products'].style.transformOrigin = '50% 42%';
  pDShot.style.transformOrigin = '50% 44%';
  pC4Shot.style.transformOrigin = '50% 50%';
  const s4Labels = {};
  ['C', 'M', 'D'].forEach((k) => {
    const lbl = s4Phones[k].lbl;
    s4Labels[k] = { short: lbl.querySelector('.short'), long: lbl.querySelector('.long') };
  });
  const LBL_IN = { C: 25.78, M: 25.92, D: 26.06 };

  // ------------------------------------------------------------------ S5a / S5b / S6 elements
  const vRows = Array.from(document.querySelectorAll('.vrow')).map((row) => ({
    row, icon: row.querySelector('.vicon'), word: row.querySelector('.vword'), cap: row.querySelector('.vcap'), mark: row.querySelector('.vmark'),
  }));
  const V_T0 = [35.00, 36.00, 37.00];
  const s5bPhones = [
    { el: E.p5L, cx: 188, cy: 590, s: 0.44, rot: -7, rot0: -16, tIn: 38.22, z: 2, shot: E.p5L.querySelector('.shot'), zoom: 0.05, ox: 50, oy: 45 },
    { el: E.p5C, cx: 540, cy: 560, s: 0.48, rot: 0, rot0: 0, tIn: 38.14, z: 3, shot: E.p5C.querySelector('.shot'), zoom: 0.04, ox: 50, oy: 50 },
    { el: E.p5R, cx: 892, cy: 590, s: 0.44, rot: 7, rot0: 16, tIn: 38.30, z: 1, shot: E.p5R.querySelector('.shot'), zoom: 0.035, ox: 50, oy: 45 },
  ];
  s5bPhones.forEach((p) => { p.el.style.left = p.cx + 'px'; p.el.style.top = p.cy + 'px'; p.el.style.zIndex = p.z; p.shot.style.transformOrigin = p.ox + '% ' + p.oy + '%'; });
  const s5bPills = Array.from(document.querySelectorAll('#s5b-pills .pill'));
  const s6Chips = Array.from(document.querySelectorAll('#s6-chips .chip'));
  const S6_RINGS = [
    { el: E['s6-r1'], t0: 42.00, dur: 1.10, c: '#FFB25C' },
    { el: E['s6-r2'], t0: 42.14, dur: 1.20, c: '#8FE0BE' },
    { el: E['s6-r3'], t0: 42.30, dur: 1.30, c: '#FFB25C' },
  ];
  S6_RINGS.forEach((r) => { r.el.style.opacity = 0; });

  // ------------------------------------------------------------------ subtitles
  const SUBS = window.SUBS || [];
  const cueEls = SUBS.map((c) => {
    const el = document.createElement('div');
    el.className = 'cue';
    c.lines.forEach((ln) => {
      const d = document.createElement('div'); d.className = 'ln';
      ln.forEach((tk, k) => {
        const noSpaceBefore = /^[.,)\]]+$/.test(tk.t);
        const noSpaceAfterPrev = k > 0 && /^[«(\[]+$/.test(ln[k - 1].t);
        const sp = (k > 0 && !noSpaceBefore && !noSpaceAfterPrev) ? ' ' : '';
        if (tk.hl) { const s = document.createElement('span'); s.className = 'hl'; s.textContent = sp + tk.t; d.appendChild(s); }
        else { d.appendChild(document.createTextNode(sp + tk.t)); }
      });
      el.appendChild(d);
    });
    E.subs.appendChild(el);
    return el;
  });

  // ================================================================== renderers
  function renderBg(t) {
    for (let i = 0; i < bgForests.length; i++) {
      const b = bgForests[i];
      b.o.style.transform = `translate(${F(sin(t * 0.32) * 70 - Math.cos(t * 0.21) * 30)}px, ${F(Math.cos(t * 0.27) * 52)}px)`;
      b.m.style.transform = `translate(${F(sin(t * 0.24 + 1.3) * 84 - Math.cos(t * 0.3) * 30)}px, ${F(Math.cos(t * 0.3 + 0.4) * 62)}px)`;
      b.c.style.transform = `translate(${F(sin(t * 0.4 + 0.6) * 56)}px, ${F(Math.cos(t * 0.33 + 1) * 44)}px)`;
      b.ct.style.transform = `rotate(${F(t * 1.05)}deg) scale(1.04)`;
    }
    for (let i = 0; i < bgCreams.length; i++) {
      const b = bgCreams[i];
      b.c1.style.transform = `translate(${F(sin(t * 0.3) * 54)}px, ${F(Math.cos(t * 0.24) * 42)}px)`;
      b.c2.style.transform = `translate(${F(sin(t * 0.26 + 2) * 48)}px, ${F(Math.cos(t * 0.3) * 38)}px)`;
    }
  }

  function renderS1(t) {
    const show = t >= 0 && t <= 5.46;
    E.s1.style.display = show ? 'block' : 'none';
    if (!show) return;
    // logo plate
    const u = seg(t, 0.42, 1.08);
    const sc = lerp(0.62, 1, eob(seg(t, 0.42, 1.08)));
    const op = seg(t, 0.42, 0.70);
    let y = lerp(74, 0, eoc(u));
    if (t > 1.3) y += sin((t - 1.3) * 1.7) * 5 * seg(t, 1.3, 1.8);
    const rot = lerp(-7, 0, eoc(seg(t, 0.42, 1.12)));
    E['s1-plate'].style.opacity = F(op);
    E['s1-plate'].style.transform = `translateY(${F(y)}px) rotate(${F(rot)}deg) scale(${F(sc)})`;
    // rings
    E['s1-dash'].setAttribute('transform', `rotate(${F(t * 14)} 540 496)`);
    E['s1-dash'].style.opacity = F(seg(t, 0.7, 1.3));
    const bursts = [E['s1-b1'], E['s1-b2']];
    [0.45, 0.62].forEach((t0, i) => {
      const bu = seg(t, t0, t0 + 1.15);
      if (bu <= 0 || bu >= 1) { bursts[i].style.opacity = 0; return; }
      const bs = lerp(0.66, 1.78, eoc(bu));
      bursts[i].setAttribute('transform', `translate(540 496) scale(${F(bs)}) translate(-540 -496)`);
      bursts[i].style.opacity = F((1 - bu) * 0.6);
    });
    // tagline
    const l1u = eoc(seg(t, 2.00, 2.55));
    E['s1-l1'].style.opacity = F(seg(t, 2.00, 2.28));
    E['s1-l1'].style.transform = `translateY(${F(lerp(42, 0, l1u))}px)`;
    const l2u = seg(t, 3.30, 3.86);
    E['s1-l2'].style.opacity = F(seg(t, 3.30, 3.54));
    E['s1-l2'].style.transform = `translateY(${F(lerp(30, 0, eoc(l2u)))}px) scale(${F(lerp(0.84, 1, eob(l2u)))})`;
    E['s1-ul'].style.opacity = F(seg(t, 3.42, 3.58));
    E['s1-ul'].style.transform = `scaleX(${F(eoc(seg(t, 3.42, 3.96)))})`;
    // chips
    s1Chips.forEach((c, i) => {
      const t0 = s1ChipBase[i].t0;
      let cy = lerp(28, 0, eoc(seg(t, t0, t0 + 0.44)));
      if (t > t0 + 0.5) cy += sin((t - t0) * 2 + i * 1.3) * 2.4;
      c.style.opacity = F(seg(t, t0, t0 + 0.26));
      c.style.transform = `translateY(${F(cy)}px)`;
    });
    // route
    E['s1-route'].style.opacity = F(seg(t, 0.95, 1.5) * 0.95);
    E['s1-rpath'].setAttribute('stroke-dashoffset', F(-t * 30));
    s1Nodes.forEach((n) => {
      const nu = seg(t, n.t0, n.t0 + 0.42);
      const ns = nu <= 0 ? 0 : eob(nu);
      n.el.style.opacity = F(seg(t, n.t0, n.t0 + 0.2));
      n.el.setAttribute('transform', `translate(${n.cx} ${n.cy}) scale(${F(ns)}) translate(${-n.cx} ${-n.cy})`);
    });
  }

  function renderS2(t) {
    const show = t >= 4.78 && t <= 10.3;
    E.s2.style.display = show ? 'block' : 'none';
    if (!show) return;
    const ty = lerp(1920, 0, eoc(seg(t, 4.80, 5.32)));
    const rad = lerp(90, 0, seg(t, 5.24, 5.46));
    E.s2.style.transform = `translateY(${F(ty)}px)`;
    E.s2.style.borderRadius = F(rad) + 'px';
    // kicker
    E['s2-kicker'].style.opacity = F(seg(t, 5.14, 5.40));
    E['s2-kicker'].style.transform = `translateX(${F(lerp(-26, 0, eoc(seg(t, 5.14, 5.56))))}px)`;
    // headline
    s2Heads.forEach((h, i) => {
      const [a, b] = S2_HEAD_WIN[i];
      if (t < a || t > b) { h.style.opacity = 0; return; }
      const pin = seg(t, a, a + 0.30);
      const pout = seg(t, b - 0.16, b);
      h.style.opacity = F(Math.min(seg(t, a, a + 0.20), 1 - pout));
      h.style.transform = `translateY(${F(lerp(36, 0, eoc(pin)) - 28 * eic(pout))}px)`;
    });
    // cards
    const ex = eic(seg(t, 9.46, 9.82));
    const dim01 = seg(t, 7.86, 8.24);
    s2Cards.forEach((c, i) => {
      const t0 = S2_CARD_T[i];
      const u = seg(t, t0, t0 + 0.52);
      const p = seg(t, t0, t0 + 0.28);
      if (t < t0) { c.style.opacity = 0; return; }
      let op = p * (1 - ex);
      if (i < 2) op *= lerp(1, 0.48, dim01);
      const cy = lerp(78, 0, eoc(u));
      const r0 = i === 0 ? -1.8 : i === 1 ? 1.6 : -1.4;
      const rot = r0 * (1 - eob(u));
      c.style.opacity = F(clamp(op));
      c.style.transform = `translateY(${F(cy - 44 * ex)}px) rotate(${F(rot)}deg) scale(${F(1 - 0.08 * ex)})`;
      c.style.filter = ex > 0.001 ? `blur(${F(ex * 10)}px)` : 'none';
      if (i === 2) {
        const hl = eoc(seg(t, 7.84, 8.2));
        c.style.boxShadow = `${s2CardBaseShadow[i]}, 0 0 0 ${F(2 * hl)}px rgba(249,155,50,${F(0.95 * hl)}), 0 0 ${F(64 * hl)}px rgba(249,155,50,${F(0.32 * hl)})`;
      }
    });
    // clock arc
    const L = 2 * Math.PI * 418;
    const prog = seg(t, 5.16, 9.5);
    E['s2-arc'].setAttribute('stroke-dashoffset', F(L * (1 - 0.82 * prog)));
    E['s2-arc'].setAttribute('transform', 'rotate(-90 540 900)');
    E['s2-arc'].style.opacity = F(seg(t, 5.1, 5.5) * (1 - eic(seg(t, 9.46, 9.82))) * 0.95);
  }

  function renderStageClient(t) {
    const show = t >= 9.54 && t <= 25.86;
    E.stageClient.style.display = show ? 'block' : 'none';
    if (!show) return;
    const R = lerp(0, 1520, eoc(seg(t, 9.55, 10.16)));
    E.stageClient.style.clipPath = R >= 1519 ? 'none' : `circle(${F(R)}px at 50% 49%)`;

    // S2-end orbit badges
    ORBIT.forEach((o, i) => {
      const t0 = o.t0;
      const u = seg(t, t0, t0 + 0.46);
      const sc = u <= 0 ? 0 : eob(u);
      const out = eic(seg(t, 12.42, 12.80));
      let fy = sin((t - t0) * 1.55 + i * 1.2) * 9;
      const op = seg(t, t0, t0 + 0.25) * (1 - seg(t, 12.46, 12.80));
      o.el.style.opacity = F(op);
      o.el.style.transform = `translateY(${F(fy - 26 * out)}px) scale(${F(sc * 1.0)})`;
      o.el.style.left = o.left + 'px';
      o.el.style.top = o.top + 'px';
    });

    // end of S2 headline
    const ehIn = eoc(seg(t, 9.84, 10.34));
    const ehOut = eic(seg(t, 12.55, 12.86));
    const ehOp = seg(t, 9.84, 10.14) * (1 - ehOut);
    E.endHeadTxt.style.opacity = F(ehOp);
    E.endHeadTxt.style.transform = `translateY(${F(lerp(42, 0, ehIn) - 30 * ehOut)}px)`;
    E.endHeadUl.style.transformOrigin = '50% 50%';
    E.endHeadUl.style.transform = `scaleX(${F(eoc(seg(t, 10.06, 10.62)) * (1 - ehOut))})`;

    // S3 header
    const s3In = seg(t, 12.84, 13.2);
    const s3Out = seg(t, 24.86, 25.04);
    E.s3head.style.opacity = F(s3In * (1 - s3Out));
    E.s3kicker.style.opacity = F(s3In);
    E.s3kicker.style.transform = `translateY(${F(lerp(-14, 0, eoc(seg(t, 12.84, 13.24))))}px)`;
    STEPS.forEach((st, i) => {
      const c = s3Counts[i], ti = s3Titles[i], bar = s3Segs[i];
      // counter
      if (t < st.a || t > st.b) { c.style.opacity = 0; }
      else { c.style.opacity = F(Math.min(seg(t, st.a, st.a + 0.22), 1 - seg(t, st.b - 0.14, st.b))); }
      // title
      if (t < st.a || t > st.b) { ti.style.opacity = 0; }
      else {
        const pin = seg(t, st.a, st.a + 0.32);
        const pout = seg(t, st.b - 0.17, st.b);
        ti.style.opacity = F(Math.min(seg(t, st.a, st.a + 0.2), 1 - pout));
        ti.style.transform = `translateY(${F(lerp(28, 0, eoc(pin)) - 24 * eic(pout))}px)`;
      }
      // segment
      if (t < st.a) { bar.style.width = '0%'; }
      else if (t > st.b) { bar.style.width = '100%'; bar.style.background = '#8FE0BE'; bar.style.opacity = '0.75'; }
      else { bar.style.width = F(seg(t, st.a, st.b) * 100) + '%'; bar.style.background = '#FF9B32'; bar.style.opacity = '1'; }
    });

    // client phone entrance
    const pIn = eoc(seg(t, 9.80, 10.50));
    let py = 96 * (1 - pIn);
    if (t > 10.7) py += sin((t - 10.7) * 1.35) * 4 * seg(t, 10.7, 11.3);
    E.pClient.style.opacity = F(seg(t, 9.80, 10.22));
    E.pClient.style.transform = `translateY(${F(py)}px) scale(${F(lerp(0.93, 1, pIn))})`;

    // screen layers
    SHOTS_C.forEach((s, si) => {
      const el = s.el; if (!el) return;
      if (s.type === 'initial') {
        if (t < s.a) { el.style.display = 'none'; return; }
        el.style.display = 'block'; el.style.opacity = 1; el.style.zIndex = 10 + si;
        el.style.transform = `scale(${F(1 + s.zoom * seg(t, s.zin, s.b))})`;
      } else if (s.type === 'slide') {
        if (t < s.a) { el.style.display = 'none'; return; }
        el.style.display = 'block'; el.style.zIndex = 10 + si; el.style.opacity = 1;
        const p = eoc(seg(t, s.a, s.a + 0.42));
        const panY = s.pan ? s.pan * eio(seg(t, s.panA, s.panB)) : 0;
        const sc = 1 + s.zoom * seg(t, s.a, s.b);
        el.style.transform = `translateY(calc(${F((1 - p) * 100)}% + ${F(panY)}%)) scale(${F(sc)})`;
      } else if (s.type === 'fade') {
        if (t < s.a) { el.style.display = 'none'; return; }
        el.style.display = 'block'; el.style.zIndex = 10 + si;
        const p = eoc(seg(t, s.a, s.a + 0.30));
        el.style.opacity = F(p);
        el.style.transform = `scale(${F((1 + s.zoom * seg(t, s.a, s.b)) * (0.985 + 0.015 * p))})`;
      } else if (s.type === 'pop') {
        if (t < s.a) { el.style.display = 'none'; return; }
        el.style.display = 'block'; el.style.zIndex = 10 + si;
        const p = seg(t, s.a, s.a + 0.24);
        el.style.opacity = F(p <= 0 ? 0 : 1);
        el.style.transform = `scale(${F((1 + s.zoom * seg(t, s.a, s.b)) * lerp(0.962, 1, eoc(p)))})`;
      }
    });

    // "+1" chip
    const po = seg(t, 18.28, 18.56);
    if (po <= 0 || t > 18.98) { E.plusOne.style.opacity = 0; }
    else {
      const out = eic(seg(t, 18.82, 18.98));
      E.plusOne.style.opacity = F(Math.min(seg(t, 18.28, 18.42), 1 - out));
      E.plusOne.style.transform = `translateY(${F(lerp(14, 0, eoc(po)) - 14 * out)}px) scale(${F(eob(po))})`;
    }

    RING_C.forEach((r) => pulseRing(r, t));
  }

  function renderS4(t) {
    const show = t >= 24.98 && t <= 35.42;
    E.s4.style.display = show ? 'block' : 'none';
    if (!show) return;
    const R = lerp(0, 1700, eoc(seg(t, 25.0, 25.62)));
    E.s4.style.clipPath = R >= 1699 ? 'none' : `circle(${F(R)}px at 50% 49%)`;

    // header
    E.s4kicker.style.opacity = F(seg(t, 25.22, 25.50));
    E.s4kicker.style.transform = `translateX(${F(lerp(-24, 0, eoc(seg(t, 25.22, 25.60))))}px)`;
    E.s4title.style.opacity = F(seg(t, 25.30, 25.66));
    E.s4title.style.transform = `translateY(${F(lerp(30, 0, eoc(seg(t, 25.30, 25.76))))}px)`;

    // hub + arcs
    const kC = track(KF.C, t), kM = track(KF.M, t), kD = track(KF.D, t);
    const hubOp = (1 - clamp(Math.max(kM.f, kD.f))) * seg(t, 25.36, 25.72);
    const hubIn = seg(t, 25.36, 25.84);
    E.hub.style.opacity = F(seg(t, 25.36, 25.58) * (1 - clamp(Math.max(kM.f, kD.f))));
    E.hub.style.transform = `scale(${F(hubIn <= 0 ? 0 : eob(hubIn))})`;
    E.arcs.style.opacity = F(seg(t, 25.45, 25.92) * hubOp);
    const dOff = -t * 24;
    E.arc1.setAttribute('stroke-dashoffset', F(dOff));
    E.arc2.setAttribute('stroke-dashoffset', F(dOff));
    E.arc3.setAttribute('stroke-dashoffset', F(dOff));

    const ent = eoc(seg(t, 25.12, 25.74));
    const opIn = seg(t, 25.12, 25.42);
    const states = { C: kC, M: kM, D: kD };
    ['C', 'M', 'D'].forEach((k) => {
      const st = states[k];
      const ph = s4Phones[k];
      const cy = st.cy + 90 * (1 - ent);
      const s = st.s * lerp(0.9, 1, ent);
      ph.el.style.left = st.cx + 'px';
      ph.el.style.top = cy + 'px';
      ph.el.style.transform = `rotate(${F(st.rot)}deg) scale(${F(s)})`;
      ph.el.style.opacity = F(opIn * lerp(1, 0.40, st.d));
      ph.el.style.filter = st.d > 0.001 ? `saturate(${F(lerp(1, 0.62, st.d))}) brightness(${F(lerp(1, 0.8, st.d))})` : 'none';
      ph.el.style.zIndex = Math.round(s * 100);
      // label
      const li = seg(t, LBL_IN[k], LBL_IN[k] + 0.28);
      const ls = lerp(0.86, 1.12, st.f);
      const lbl = ph.lbl;
      lbl.style.left = st.cx + 'px';
      lbl.style.top = F(cy + 577.5 * s + 14) + 'px';
      lbl.style.opacity = F(li * (1 - seg(st.d, 0.08, 0.5)));
      lbl.style.transform = `translate(-50%, ${F(16 * (1 - eoc(seg(t, LBL_IN[k], LBL_IN[k] + 0.46))))}px) scale(${F(ls)})`;
      const ff = seg(st.f, 0.35, 0.75);
      s4Labels[k].short.style.opacity = F(1 - ff);
      s4Labels[k].long.style.opacity = F(ff);
    });

    // screens
    const pEnt = t >= 25.0 ? 1 : 0;
    pC4Shot.style.display = pEnt ? 'block' : 'none';
    pC4Shot.style.opacity = 1;
    pC4Shot.style.transform = `scale(${F(1 + 0.045 * seg(t, 25.1, 35.0))})`;

    // merchant: orders -> products at 29.28
    const mo = pMShots['merchant-orders'], mp = pMShots['merchant-products'];
    mo.style.display = pEnt ? 'block' : 'none';
    mo.style.opacity = 1;
    mo.style.transform = `scale(${F(1 + 0.04 * seg(t, 25.1, 29.3))})`;
    if (t >= 29.28) {
      mp.style.display = 'block'; mp.style.opacity = 1;
      const p = eoc(seg(t, 29.28, 29.70));
      mp.style.transform = `translateY(${F((1 - p) * 100)}%) scale(${F(1 + 0.035 * seg(t, 29.3, 35.0))})`;
    } else { mp.style.display = 'none'; }
    pDShot.style.display = pEnt ? 'block' : 'none';
    pDShot.style.opacity = 1;
    pDShot.style.transform = `scale(${F(1 + 0.05 * seg(t, 25.1, 35.0))})`;

    pulseRing(RING_M, t);
    pulseRing(RING_D, t);
  }

  function renderS5a(t) {
    const show = t >= 34.78 && t <= 42.25;
    E.s5a.style.display = show ? 'block' : 'none';
    if (!show) return;
    const ty = lerp(1920, 0, eoc(seg(t, 34.80, 35.34)));
    const rad = lerp(92, 0, seg(t, 35.26, 35.48));
    E.s5a.style.transform = `translateY(${F(ty)}px)`;
    E.s5a.style.borderRadius = F(rad) + 'px';

    const under = eoc(seg(t, 37.82, 38.38));
    E['s5a-in'].style.transform = `translateY(${F(-70 * under)}px)`;
    E['s5a-in'].style.opacity = F(1 - 0.25 * under);

    E['s5a-kicker'].style.opacity = F(seg(t, 35.12, 35.38));
    E['s5a-kicker'].style.transform = `translateX(${F(lerp(-24, 0, eoc(seg(t, 35.12, 35.52))))}px)`;

    // route progress
    E['s5a-route-fill'].setAttribute('stroke-dashoffset', F(760 * (1 - seg(t, 35.05, 37.55))));
    E['s5a-route-fill'].style.opacity = F(seg(t, 35.0, 35.2) * 0.9);

    vRows.forEach((r, i) => {
      const t0 = V_T0[i];
      const iu = seg(t, t0 - 0.04, t0 + 0.42);
      r.icon.style.opacity = F(seg(t, t0 - 0.04, t0 + 0.18));
      r.icon.style.transform = `scale(${F(iu <= 0 ? 0 : eob(iu))}) rotate(${F(lerp(-12, 0, eoc(iu)))}deg)`;
      const wu = seg(t, t0, t0 + 0.42);
      r.word.style.opacity = F(seg(t, t0, t0 + 0.22));
      r.word.style.transform = `translateY(${F(lerp(84, 0, eoc(wu)))}px) scale(${F(lerp(0.92, 1, eoc(wu)))})`;
      r.mark.style.transform = `scaleX(${F(eoc(seg(t, t0 + 0.14, t0 + 0.70)))})`;
      r.cap.style.opacity = F(seg(t, t0 + 0.24, t0 + 0.50));
      r.cap.style.transform = `translateY(${F(lerp(18, 0, eoc(seg(t, t0 + 0.24, t0 + 0.62))))}px)`;
    });
  }

  function renderS5b(t) {
    const show = t >= 37.80 && t <= 42.25;
    E.s5b.style.display = show ? 'block' : 'none';
    if (!show) return;
    const ty = lerp(1920, 0, eio(seg(t, 37.82, 38.30)));
    const rad = lerp(96, 0, seg(t, 38.22, 38.40));
    E.s5b.style.transform = `translateY(${F(ty)}px)`;
    E.s5b.style.borderRadius = F(rad) + 'px';

    E['s5b-kicker'].style.opacity = F(seg(t, 38.10, 38.38));
    E['s5b-kicker'].style.transform = `translateY(${F(lerp(-14, 0, eoc(seg(t, 38.10, 38.5))))}px)`;
    E['s5b-bus'].style.opacity = F(seg(t, 38.28, 38.66));
    E['s5b-bus-dash'].setAttribute('stroke-dashoffset', F(t * 70));
    E['s5b-dot1'].setAttribute('cx', F(30 + ((t * 0.36) % 1) * 1020));
    E['s5b-dot2'].setAttribute('cx', F(30 + (((t + 0.5) * 0.36) % 1) * 1020));

    s5bPhones.forEach((p) => {
      const u = seg(t, p.tIn, p.tIn + 0.62);
      const e = eoc(u);
      const y = 96 * (1 - e);
      const rot = lerp(p.rot0, p.rot, e);
      const sc = p.s * lerp(0.88, 1, e);
      p.el.style.opacity = F(seg(t, p.tIn, p.tIn + 0.30));
      p.el.style.transform = `translateY(${F(y)}px) rotate(${F(rot)}deg) scale(${F(sc)})`;
      p.shot.style.display = 'block';
      p.shot.style.opacity = 1;
      p.shot.style.transform = `scale(${F(1 + p.zoom * seg(t, 38.3, 42.0))})`;
    });

    const i1 = seg(t, 39.22, 39.66);
    E['s5b-line1'].style.opacity = F(seg(t, 39.22, 39.42));
    E['s5b-line1'].style.transform = `translateY(${F(lerp(38, 0, eoc(i1)))}px)`;
    const i2 = seg(t, 40.46, 40.92);
    E['s5b-line2'].style.opacity = F(seg(t, 40.46, 40.66));
    E['s5b-line2'].style.transform = `translateY(${F(lerp(38, 0, eoc(i2)))}px)`;
    s5bPills.forEach((p, i) => {
      const t0 = 40.96 + i * 0.15;
      const u = eoc(seg(t, t0, t0 + 0.42));
      p.style.opacity = F(seg(t, t0, t0 + 0.24));
      p.style.transform = `translateY(${F(lerp(20, 0, u))}px) scale(${F(lerp(0.9, 1, eob(seg(t, t0, t0 + 0.46))))})`;
    });
    E['s5b-pre'].style.opacity = F(seg(t, 41.34, 41.70));
    E['s5b-pre'].style.transform = `translateY(${F(lerp(14, 0, eoc(seg(t, 41.34, 41.8))))}px)`;
  }

  function renderS6(t) {
    const show = t >= 41.96;
    E.s6.style.display = show ? 'block' : 'none';
    if (!show) return;
    E.s6.style.opacity = F(seg(t, 41.96, 42.10));

    E['s6-glow'].style.opacity = F(seg(t, 42.0, 42.7) * (0.86 + 0.14 * sin((t - 42) * 2.2)));

    const fu = seg(t, 41.98, 42.55);
    E['s6-flash'].style.opacity = F(Math.pow(1 - fu, 2.2) * 0.78);

    // rings
    E['s6-r0'].setAttribute('transform', `rotate(${F(t * 10)} 540 600)`);
    E['s6-r0'].style.opacity = F(seg(t, 42.05, 42.55) * 0.9);
    S6_RINGS.forEach((r) => {
      const u = seg(t, r.t0, r.t0 + r.dur);
      if (u <= 0 || u >= 1) { r.el.style.opacity = 0; return; }
      const sc = lerp(0.72, 1.72, eoc(u));
      r.el.setAttribute('transform', `translate(540 600) scale(${F(sc)}) translate(-540 -600)`);
      r.el.setAttribute('stroke', r.c);
      r.el.style.opacity = F((1 - u) * 0.62);
    });

    // logo plate
    const u = seg(t, 41.98, 42.56);
    const sc = lerp(0.52, 1, eob(u));
    const op = seg(t, 41.98, 42.18);
    const rot = lerp(-9, 0, eoc(seg(t, 41.98, 42.68)));
    let py = sin((t - 42.6) * 1.55) * 4 * seg(t, 42.5, 42.95);
    E['s6-plate'].style.opacity = F(op);
    E['s6-plate'].style.transform = `translateY(${F(py)}px) rotate(${F(rot)}deg) scale(${F(sc)})`;

    // tagline
    const a1 = seg(t, 42.70, 43.14);
    E['s6-l1'].style.opacity = F(seg(t, 42.70, 42.94));
    E['s6-l1'].style.transform = `translateY(${F(lerp(38, 0, eoc(a1)))}px)`;
    const a2 = seg(t, 43.36, 43.90);
    E['s6-l2'].style.opacity = F(seg(t, 43.36, 43.58));
    E['s6-l2'].style.transform = `translateY(${F(lerp(40, 0, eoc(seg(t, 43.36, 43.86))))}px) scale(${F(lerp(0.9, 1, eob(a2)))})`;
    E['s6-ul'].style.transform = `scaleX(${F(eoc(seg(t, 43.55, 44.02)))})`;
    E['s6-ul'].style.opacity = '1';

    s6Chips.forEach((c, i) => {
      const t0 = 43.78 + i * 0.12;
      c.style.opacity = F(seg(t, t0, t0 + 0.26));
      c.style.transform = `translateY(${F(lerp(20, 0, eoc(seg(t, t0, t0 + 0.44))))}px)`;
    });
    E['s6-foot'].style.opacity = F(seg(t, 44.12, 44.42));
    E['s6-foot'].style.transform = `translateY(${F(lerp(14, 0, eoc(seg(t, 44.12, 44.55))))}px)`;
  }

  function renderSubs(t) {
    for (let i = 0; i < SUBS.length; i++) {
      const c = SUBS[i], el = cueEls[i];
      if (t < c.start || t > c.end) { if (el.style.display !== 'none') el.style.display = 'none'; continue; }
      const a = seg(t, c.start, c.start + 0.14);
      const b = 1 - seg(t, c.end - 0.12, c.end);
      const op = Math.min(a, b);
      el.style.display = 'block';
      el.style.opacity = F(op);
      el.style.transform = `translateY(${F(12 * (1 - eoc(a)))}px) scale(${F(0.975 + 0.025 * eoc(a))})`;
    }
  }

  window.renderAt = function (t) {
    renderBg(t);
    renderS1(t);
    renderS2(t);
    renderStageClient(t);
    renderS4(t);
    renderS5a(t);
    renderS5b(t);
    renderS6(t);
    renderSubs(t);
  };

  // ------------------------------------------------------------------ preload
  const IMG_SRCS = [
    'assets/logo-proxi.png', 'assets/screens/welcome.png', 'assets/screens/client-home.png', 'assets/screens/client-explore.png',
    'assets/screens/client-store.png', 'assets/screens/client-store-products.png', 'assets/screens/client-product.png',
    'assets/screens/client-product-added.png', 'assets/screens/client-cart.png', 'assets/screens/client-checkout.png',
    'assets/screens/client-confirmation.png', 'assets/screens/client-tracking.png', 'assets/screens/merchant-orders.png',
    'assets/screens/merchant-products.png', 'assets/screens/driver-dashboard.png',
  ];
  window.__ready = false;
  Promise.all([
    document.fonts.load('800 40px Sora'), document.fonts.load('700 40px Sora'), document.fonts.load('800 40px Manrope'),
    document.fonts.load('600 40px Manrope'), document.fonts.ready,
    ...IMG_SRCS.map((src) => new Promise((res, rej) => {
      const im = new Image(); im.onload = () => { (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(res); }; im.onerror = () => rej(new Error('img ' + src)); im.src = src;
    })),
  ]).then(() => {
    // static phone shots default state
    document.querySelectorAll('#pC4 .shot, #pM .shot, #pD .shot, #p5L .shot, #p5C .shot, #p5R .shot').forEach((el) => { el.style.opacity = 0; });
    window.renderAt(0);
    window.__ready = true;
  }).catch((e) => { window.__error = String(e); });
})();
