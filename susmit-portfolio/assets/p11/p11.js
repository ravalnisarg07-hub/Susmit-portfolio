/* Project 11 — Visual Narrative.
   A conceptual, abstract city map (generated here, no real streets or places) with one SVG route drawn by scroll.
   GSAP + ScrollTrigger (vendored). Reduced-motion and no-GSAP users get a static, fully drawn route. */
(function () {
  'use strict';

  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var world = $('#world');
  if (!world) return;

  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var smooth = function (t) { return t * t * (3 - 2 * t); };
  var year = $('#y'); if (year) year.textContent = new Date().getFullYear();

  /* ===================================================================== map */
  function rng(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function curve(p, ax, k) {            /* smooth path through points, tangents along one axis */
    k = k == null ? .5 : k;
    var d = 'M' + p[0][0] + ' ' + p[0][1], i, a, b, e;
    for (i = 1; i < p.length; i++) {
      a = p[i - 1]; b = p[i];
      if (ax === 'v') { e = (b[1] - a[1]) * k; d += 'C' + a[0] + ' ' + (a[1] + e) + ' ' + b[0] + ' ' + (b[1] - e) + ' ' + b[0] + ' ' + b[1]; }
      else { e = (b[0] - a[0]) * k; d += 'C' + (a[0] + e) + ' ' + a[1] + ' ' + (b[0] - e) + ' ' + b[1] + ' ' + b[0] + ' ' + b[1]; }
    }
    return d;
  }
  function bez(a, b, ax, k, t) {        /* point on one segment of curve() */
    var c1, c2, u = 1 - t, e;
    if (ax === 'v') { e = (b[1] - a[1]) * k; c1 = [a[0], a[1] + e]; c2 = [b[0], b[1] - e]; }
    else { e = (b[0] - a[0]) * k; c1 = [a[0] + e, a[1]]; c2 = [b[0] - e, b[1]]; }
    return [u * u * u * a[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * b[0],
            u * u * u * a[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * b[1]];
  }

  function buildMap(svg) {
    var W = 2000, H = 12000, r = rng(11), i, j, x, y;
    var rect = function (x, y, w, h) { return 'M' + x + ' ' + y + 'h' + w + 'v' + h + 'h' + (-w) + 'z'; };
    var blocks = [], bldg = [], f = 1, bandEnd = 0;

    /* city blocks: irregular rows, varying density by band, occasional avenue */
    y = -20;
    while (y < H) {
      if (y >= bandEnd) { f = .7 + r() * .9; bandEnd = y + 900 + r() * 1100; }
      var rh = Math.round((44 + r() * 54) * f), gap = Math.round(9 + r() * 6);
      if (r() < .12) gap += 16;
      x = -Math.round(r() * 80);
      while (x < W) {
        var bw = Math.round((52 + r() * 84) * f), g2 = Math.round(9 + r() * 6);
        if (r() < .1) { x += bw + g2; continue; }
        if (bw > 100 * f && r() < .5) {
          var a = Math.round(bw * (.35 + r() * .3));
          blocks.push(rect(x, y, a, rh), rect(x + a + 8, y, bw - a - 8, rh));
        } else {
          blocks.push(rect(x, y, bw, rh));
          if (r() < .45 && bw > 30 && rh > 30) bldg.push(rect(x + 6, y + 6, bw - 12, rh - 12));
        }
        x += bw + g2;
      }
      y += rh + gap;
    }

    /* river: one long meander, crosses the centre of the map several times */
    var river = [], ry = -200, ph = r() * 6;
    while (ry < H + 300) { river.push([Math.round(1000 + 560 * Math.sin(ry / 1650 + ph) + (r() - .5) * 260), ry]); ry += 760 + r() * 520; }
    var riverD = curve(river, 'v', .5);
    var waves = [];
    [-46, 46].forEach(function (off) { waves.push(curve(river.map(function (p) { return [p[0] + off, p[1]]; }), 'v', .5)); });

    /* roads: long verticals + cross boulevards */
    var roads = [], mids = [], nodes = [], lightsRoad = [];
    for (i = 0; i < 8; i++) {
      var pts = [], px = 130 + i * 250 + (r() - .5) * 110; y = -150;
      while (y < H + 200) { pts.push([Math.round(px), y]); px = clamp(px + (r() - .5) * 460, 60, W - 60); y += 900 + r() * 700; }
      roads.push(curve(pts, 'v', .5)); if (i % 2 === 0) mids.push(curve(pts, 'v', .5));
      pts.forEach(function (p, n) { if (n && n < pts.length - 1) nodes.push(p); });
      for (j = 1; j < pts.length; j++) for (var t = 0; t < 1; t += .12) if (r() < .55) lightsRoad.push(bez(pts[j - 1], pts[j], 'v', .5, t));
    }
    for (i = 0; i < 9; i++) {
      var hp = [], hy = 300 + i * 1300 + r() * 500;
      for (x = -150; x < W + 400; x += 700) hp.push([x, Math.round(hy + (r() - .5) * 520)]);
      roads.push(curve(hp, 'h', .5)); if (i % 2) mids.push(curve(hp, 'h', .5));
      for (j = 1; j < hp.length; j++) for (var t2 = 0; t2 < 1; t2 += .1) if (r() < .55) lightsRoad.push(bez(hp[j - 1], hp[j], 'h', .5, t2));
    }
    var rings = [];
    for (i = 0; i < 14; i++) { var n = nodes[Math.floor(r() * nodes.length)]; if (n) rings.push('<circle class="m-ring" cx="' + n[0] + '" cy="' + n[1] + '" r="24"/>'); }

    /* railway line */
    var rail = [], rx = 1450; for (y = -200; y < H + 300; y += 1400 + r() * 700) { rail.push([Math.round(rx), y]); rx = clamp(rx + (r() - .5) * 900, 500, 1800); }
    var railD = curve(rail, 'v', .5);

    /* parks (soft blobs) + trees */
    var parks = [], trees = [];
    for (i = 0; i < 22; i++) {
      var cx = 120 + r() * 1760, cy = 250 + r() * (H - 500), rr = 90 + r() * 170, pts2 = [], na = 9;
      for (j = 0; j < na; j++) { var an = j / na * Math.PI * 2, rad = rr * (.72 + r() * .5); pts2.push([cx + Math.cos(an) * rad * (1 + r() * .35), cy + Math.sin(an) * rad * .78]); }
      var dd = '', m0 = [(pts2[na - 1][0] + pts2[0][0]) / 2, (pts2[na - 1][1] + pts2[0][1]) / 2];
      dd = 'M' + m0[0].toFixed(0) + ' ' + m0[1].toFixed(0);
      for (j = 0; j < na; j++) { var q = pts2[j], nx = pts2[(j + 1) % na]; dd += 'Q' + q[0].toFixed(0) + ' ' + q[1].toFixed(0) + ' ' + ((q[0] + nx[0]) / 2).toFixed(0) + ' ' + ((q[1] + nx[1]) / 2).toFixed(0); }
      parks.push(dd + 'z');
      for (j = 0; j < 22; j++) { var ta = r() * 6.283, tr = Math.sqrt(r()) * rr * .7; trees.push('M' + (cx + Math.cos(ta) * tr).toFixed(0) + ' ' + (cy + Math.sin(ta) * tr * .8).toFixed(0) + 'm-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0'); }
    }

    /* graticule ticks + city lights */
    var grid = ''; for (y = 250; y < H; y += 250) for (x = 250; x < W; x += 250) grid += 'M' + (x - 6) + ' ' + y + 'h12M' + x + ' ' + (y - 6) + 'v12';
    var la = '', lb = '', lc = '', all = [];
    for (i = 0; i < 520; i++) all.push([r() * W, r() * H]);
    lightsRoad.forEach(function (p) { all.push(p); });
    all.forEach(function (p, n) {
      var rr2 = (1.3 + r() * 1.7).toFixed(1), s = 'M' + p[0].toFixed(0) + ' ' + p[1].toFixed(0) + 'm-' + rr2 + ' 0a' + rr2 + ' ' + rr2 + ' 0 1 0 ' + (rr2 * 2).toFixed(1) + ' 0a' + rr2 + ' ' + rr2 + ' 0 1 0-' + (rr2 * 2).toFixed(1) + ' 0';
      if (n % 3 === 0) la += s; else if (n % 3 === 1) lb += s; else lc += s;
    });

    svg.innerHTML =
      '<rect class="m-land" width="' + W + '" height="' + H + '"/>' +
      '<path class="m-grid" d="' + grid + '"/>' +
      '<path class="m-block" d="' + blocks.join('') + '"/>' +
      '<path class="m-bldg" d="' + bldg.join('') + '"/>' +
      '<path class="m-park" d="' + parks.join('') + '"/>' +
      '<path class="m-tree" d="' + trees.join('') + '"/>' +
      '<path class="m-shore" stroke-width="224" d="' + riverD + '"/>' +
      '<path class="m-water" stroke-width="176" d="' + riverD + '"/>' +
      '<path class="m-wave" d="' + waves.join('') + '"/>' +
      '<path class="m-rail" d="' + railD + '"/><path class="m-rail2" d="' + railD + '"/>' +
      '<path class="m-case" stroke-width="30" d="' + roads.join('') + '"/>' +
      '<path class="m-main" stroke-width="16" d="' + roads.join('') + '"/>' +
      '<path class="m-mid" d="' + mids.join('') + '"/>' +
      rings.join('') +
      '<g class="m-lights"><path class="m-light a" d="' + la + '"/><path class="m-light b" d="' + lb + '"/><path class="m-light c" d="' + lc + '"/></g>';
  }

  /* ===================================================================== atmosphere
     Palette keyframes along the route: s = 0 start, 1..10 stops, 11 destination.
     Every value is interpolated, so the map never jumps. This is the story's arc, not photo metadata. */
  var hex = function (h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; };
  function K(s, o) {
    return {
      s: s,
      c: { land: hex(o.land), block: hex(o.block), bldg: hex(o.bldg), park: hex(o.park), tree: hex(o.tree), water: hex(o.water), shore: hex(o.shore), wave: hex(o.wave), main: hex(o.main), mid: hex(o.mid), rail: hex(o.rail), route: hex(o.route),
              grid: o.grid, soft: o.soft, ghost: o.ghost, glow: o.glow, haze: o.haze },
      n: { lights: o.lights, glowA: o.glowA, gx: o.gx, gy: o.gy, hazeA: o.hazeA, vig: o.vig }
    };
  }
  var NIGHT = { land: '#151823', block: '#0d0f17', bldg: '#11141d', park: '#0f1a17', tree: '#0c1512', water: '#0a1521', shore: '#192233', wave: '#0f1d2c', main: '#2a2a38', mid: '#3a3640', rail: '#1b1d28', grid: [160, 180, 255, .06], lights: 1, route: '#ffc46b', soft: [255, 176, 70, .30], ghost: [255, 196, 107, .30], glow: [110, 150, 255], glowA: .14, gx: 76, gy: 14, haze: [60, 80, 160], hazeA: .10, vig: .62 };
  var KEYS = [
    K(0, { land: '#1b1814', block: '#141210', bldg: '#191613', park: '#1a2018', tree: '#151b14', water: '#10181c', shore: '#1d2528', wave: '#1c262b', main: '#2d261d', mid: '#3d3326', rail: '#2a2620', grid: [243, 233, 212, .06], lights: .4, route: '#ffc46b', soft: [255, 176, 70, .22], ghost: [255, 196, 107, .30], glow: [255, 170, 80], glowA: .10, gx: 62, gy: 72, haze: [255, 150, 70], hazeA: .10, vig: .55 }),
    K(1.15, { land: '#dcc79f', block: '#c1a67c', bldg: '#cdb28a', park: '#a9ad7d', tree: '#929a69', water: '#8ea6a1', shore: '#c6b794', wave: '#a3b8b1', main: '#efdfbc', mid: '#c2ab80', rail: '#a3926f', grid: [90, 65, 30, .10], lights: 0, route: '#b4590f', soft: [184, 89, 15, .20], ghost: [110, 62, 18, .46], glow: [255, 196, 110], glowA: .34, gx: 24, gy: 10, haze: [255, 200, 120], hazeA: 0, vig: .26 }),
    K(3.2, { land: '#e0d4b9', block: '#c4b698', bldg: '#cfc1a3', park: '#a4ab83', tree: '#8e9770', water: '#91a8a8', shore: '#c9bf9f', wave: '#a7bbba', main: '#efe5cd', mid: '#c0b08b', rail: '#a1957a', grid: [80, 62, 36, .10], lights: 0, route: '#b05510', soft: [176, 85, 16, .20], ghost: [100, 62, 22, .46], glow: [255, 232, 180], glowA: .30, gx: 50, gy: 6, haze: [255, 220, 160], hazeA: 0, vig: .22 }),
    K(5.4, { land: '#b5ab96', block: '#978d77', bldg: '#a2977f', park: '#8a8f71', tree: '#7b8062', water: '#7b9093', shore: '#a49c87', wave: '#8da1a2', main: '#d2c9b3', mid: '#a1967e', rail: '#7d7463', grid: [50, 40, 25, .12], lights: 0, route: '#a8530f', soft: [168, 83, 15, .24], ghost: [255, 200, 130, .40], glow: [255, 184, 110], glowA: .20, gx: 56, gy: 6, haze: [255, 190, 130], hazeA: .04, vig: .32 }),
    K(7.0, { land: '#675c66', block: '#4f4559', bldg: '#584e62', park: '#4a4f47', tree: '#41473f', water: '#41546a', shore: '#5b5967', wave: '#4c5f76', main: '#a58c7c', mid: '#7e6a65', rail: '#483f51', grid: [255, 220, 180, .07], lights: .5, route: '#ff9a3c', soft: [255, 150, 50, .28], ghost: [255, 175, 95, .38], glow: [255, 128, 80], glowA: .30, gx: 82, gy: 86, haze: [255, 120, 70], hazeA: .30, vig: .44 }),
    K(8.6, { land: '#2b2a3a', block: '#1e1d2b', bldg: '#232233', park: '#222a2c', tree: '#1c2426', water: '#1b2837', shore: '#2d3445', wave: '#223244', main: '#4a4254', mid: '#5a4e50', rail: '#2f2c3b', grid: [200, 200, 255, .06], lights: .85, route: '#ffb04a', soft: [255, 160, 60, .28], ghost: [255, 176, 90, .34], glow: [130, 120, 230], glowA: .12, gx: 78, gy: 12, haze: [255, 110, 70], hazeA: .12, vig: .54 }),
    K(10, NIGHT), K(11, NIGHT)
  ];
  var PHASES = [[.5, 'First light'], [3, 'Morning'], [5, 'Midday'], [6.8, 'Afternoon'], [8.4, 'Dusk'], [99, 'Night']];
  var mixArr = function (a, b, t) { var o = [], i; for (i = 0; i < a.length; i++) o.push(lerp(a[i], b[i], t)); return o; };
  var rgb = function (c) { return 'rgb(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ')'; };
  var rgba = function (c) { return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + c[3].toFixed(3) + ')'; };
  var trip = function (c) { return (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0); };
  var VARS = { land: '--m-land', block: '--m-block', bldg: '--m-bldg', park: '--m-park', tree: '--m-tree', water: '--m-water', shore: '--m-shore', wave: '--m-wave', main: '--m-main', mid: '--m-mid', rail: '--m-rail', route: '--route' };
  var lastS = -99;
  function applyAtmosphere(s) {
    if (Math.abs(s - lastS) < .004) return; lastS = s;
    var i = 0; while (i < KEYS.length - 2 && s > KEYS[i + 1].s) i++;
    var a = KEYS[i], b = KEYS[i + 1], t = smooth(clamp((s - a.s) / (b.s - a.s), 0, 1)), st = world.style, k;
    for (k in VARS) st.setProperty(VARS[k], rgb(mixArr(a.c[k], b.c[k], t)));
    st.setProperty('--m-grid', rgba(mixArr(a.c.grid, b.c.grid, t)));
    st.setProperty('--route-soft', rgba(mixArr(a.c.soft, b.c.soft, t)));
    st.setProperty('--route-ghost', rgba(mixArr(a.c.ghost, b.c.ghost, t)));
    st.setProperty('--glow', trip(mixArr(a.c.glow, b.c.glow, t)));
    st.setProperty('--haze', trip(mixArr(a.c.haze, b.c.haze, t)));
    var n = {}; for (k in a.n) n[k] = lerp(a.n[k], b.n[k], t);
    st.setProperty('--m-lights', n.lights.toFixed(3)); st.setProperty('--glow-a', n.glowA.toFixed(3)); st.setProperty('--glow-x', n.gx.toFixed(1) + '%');
    st.setProperty('--glow-y', n.gy.toFixed(1) + '%'); st.setProperty('--haze-a', n.hazeA.toFixed(3)); st.setProperty('--vig', n.vig.toFixed(3));
  }
  function phaseName(s) { for (var i = 0; i < PHASES.length; i++) if (s < PHASES[i][0]) return PHASES[i][1]; return 'Night'; }

  /* ===================================================================== route */
  var svgMap = $('#mapSvg'); buildMap(svgMap);
  var routeSvg = $('#route'), pLine = $('#routeLine'), pGlow = $('#routeGlow'), pGhost = $('#routeGhost'), tip = $('#routeTip');
  var pinEls = $$('.pin', world), anchors = pinEls.map(function (p) { return $('.pin-anchor', p); });
  var stopEls = $$('.stop', world);
  var hud = $('#hud'), hudNum = $('#hudNum'), hudTitle = $('#hudTitle'), hudPhase = $('#hudPhase'), hudDot = $('#hudDot');
  var titles = stopEls.map(function (e) { return $('h2', e).textContent.trim(); });

  var G = { L: 0, ys: null, step: 5, pinLen: [], docTop: 0, W: 0, H: 0, tipRatio: .62, amp: 70, drawn: 0, target: 0, active: true, lastHud: -1, mode: 'anim' };

  function measure() {
    var wr = world.getBoundingClientRect(), pts = anchors.map(function (a) { var r = a.getBoundingClientRect(); return { x: r.left - wr.left, y: r.top - wr.top }; }), i;
    G.W = wr.width; G.H = wr.height; G.docTop = wr.top + window.pageYOffset;
    var wp = [pts[0]], dir;
    for (i = 0; i < pts.length - 1; i++) {
      dir = i % 2 ? 1 : -1;
      wp.push({ x: (pts[i].x + pts[i + 1].x) / 2 + dir * G.amp, y: (pts[i].y + pts[i + 1].y) / 2 }, pts[i + 1]);
    }
    var d = 'M' + wp[0].x.toFixed(1) + ' ' + wp[0].y.toFixed(1), a, b, e;
    for (i = 1; i < wp.length; i++) {
      a = wp[i - 1]; b = wp[i]; e = (b.y - a.y) * .84;
      d += 'C' + a.x.toFixed(1) + ' ' + (a.y + e).toFixed(1) + ' ' + b.x.toFixed(1) + ' ' + (b.y - e).toFixed(1) + ' ' + b.x.toFixed(1) + ' ' + b.y.toFixed(1);
    }
    routeSvg.setAttribute('viewBox', '0 0 ' + G.W.toFixed(0) + ' ' + G.H.toFixed(0));
    routeSvg.setAttribute('preserveAspectRatio', 'none');
    pLine.setAttribute('d', d); pGlow.setAttribute('d', d); pGhost.setAttribute('d', d);
    G.L = pLine.getTotalLength();
    var n = Math.ceil(G.L / G.step) + 1, ys = new Float32Array(n), p;
    for (i = 0; i < n; i++) { p = pLine.getPointAtLength(Math.min(G.L, i * G.step)); ys[i] = p.y; }
    G.ys = ys;
    G.pinLen = pts.map(function (q) { return lenForY(q.y); });
    pLine.style.strokeDasharray = pGlow.style.strokeDasharray = G.L + ' ' + (G.L + 20);
  }
  function lenForY(y) {
    var ys = G.ys, lo = 0, hi = ys.length - 1, mid;
    if (y <= ys[0]) return 0; if (y >= ys[hi]) return G.L;
    while (hi - lo > 1) { mid = (lo + hi) >> 1; if (ys[mid] <= y) lo = mid; else hi = mid; }
    var span = ys[hi] - ys[lo] || 1;
    return Math.min(G.L, (lo + (y - ys[lo]) / span) * G.step);
  }
  function targetLen() { return lenForY(window.pageYOffset + window.innerHeight * G.tipRatio - G.docTop); }
  function sFor(len) {
    var pl = G.pinLen, i;
    if (len <= pl[0]) return 0; if (len >= pl[pl.length - 1]) return pl.length - 1;
    for (i = 0; i < pl.length - 1; i++) if (len < pl[i + 1]) return i + (len - pl[i]) / ((pl[i + 1] - pl[i]) || 1);
    return pl.length - 1;
  }

  function render() {
    var len = G.mode === 'static' ? G.L : G.drawn, off = G.L - len;
    pLine.style.strokeDashoffset = off; pGlow.style.strokeDashoffset = off;
    if (G.mode !== 'static') {
      var p = pLine.getPointAtLength(len);
      tip.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ')');
      tip.style.opacity = (len > 3 && len < G.L - 3) ? 1 : 0;
    }
    var i, on, drive = G.mode === 'static' ? G.target : len;
    for (i = 0; i < pinEls.length; i++) {
      on = G.mode === 'static' || i === 0 || len >= G.pinLen[i] - 1;
      if (on !== pinEls[i].classList.contains('is-on')) pinEls[i].classList.toggle('is-on', on);
    }
    var s = sFor(drive);
    applyAtmosphere(s);
    var stopN = clamp(Math.round(s), 1, 10), show = s > .55 && s < 10.7;
    if (hud.classList.contains('is-visible') !== show) hud.classList.toggle('is-visible', show);
    if (show) {
      if (stopN !== G.lastHud) { G.lastHud = stopN; hudNum.textContent = (stopN < 10 ? '0' : '') + stopN; hudTitle.textContent = titles[stopN - 1]; }
      hudPhase.textContent = phaseName(s);
      hudDot.style.left = (clamp(s / 11, 0, 1) * 100).toFixed(1) + '%';
    }
  }

  /* ===================================================================== reveals (one recipe per photograph) */
  var HID = 'inset(0% 0% 0% 0%)';
  function buildReveal(el, i, narrow) {
    var side = el.classList.contains('stop--l') ? 'l' : 'r';
    var kind = el.getAttribute('data-reveal');
    var shot = $('.shot', el), tilt = $('.shot-tilt', el), frame = $('.shot-frame', el), clip = $('.shot-clip', el), zoom = $('.shot-zoom', el), img = $('.shot-img', el);
    var dim = $('.shot-dim', el), shadow = $('.shot-shadow', el), tag = $('.shot-tag', el), leader = $('.leader', el), anchor = $('.pin-anchor', el);
    var fromMarker = narrow ? 'l' : (side === 'l' ? 'r' : 'l');       /* which edge of the photo faces the marker */
    var dirTilt = side === 'l' ? 1 : -1, w = narrow ? 20 : 30;
    gsap.set(frame, { opacity: 1 }); gsap.set([shadow, tag], { opacity: 0 }); gsap.set(img, { scale: 1.045 });
    gsap.set(leader, { opacity: 1, scaleX: 0 });
    var tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      scrollTrigger: narrow
        ? { trigger: shot, start: 'top 86%', end: 'top 40%', scrub: .6 }
        : { trigger: anchor, start: 'top ' + (G.tipRatio * 100 + 6) + '%', end: 'top 50%', scrub: .6 }   /* fully revealed when the photograph is centred on screen */
    });
    var maskIt = function () { tl.eventCallback('onUpdate', function () { clip.classList.toggle('is-full', tl.progress() >= .995); }); };
    var maskCSS = function (v) { clip.style.webkitMaskImage = v; clip.style.maskImage = v; };

    /* common: leader grows out of the marker, frame tilts into place, shadow + tag settle */
    tl.to(leader, { scaleX: 1, duration: .22, ease: 'power2.out' }, 0);
    tl.fromTo(frame, { rotationY: narrow ? 0 : dirTilt * 15, rotationX: kind === 'rise' ? 18 : 5, scale: .93, transformOrigin: kind === 'rise' ? '50% 100%' : '50% 50%' },
                     { rotationY: 0, rotationX: 0, scale: 1, duration: 1, ease: 'power3.out' }, 0);
    tl.to(shadow, { opacity: .75, duration: .35, ease: 'power1.out' }, .65);
    tl.to(tag, { opacity: 1, duration: .25, ease: 'power1.out' }, .75);

    switch (kind) {
      case 'iris': {                                   /* grows from the marker edge like a lens opening */
        var ox = fromMarker === 'r' ? 100 : 0;
        tl.fromTo(clip, { clipPath: 'circle(0% at ' + ox + '% 50%)' }, { clipPath: 'circle(142% at ' + ox + '% 50%)', duration: .9 }, .1);
        tl.fromTo(zoom, { scale: 1.4 }, { scale: 1, duration: 1, ease: 'power2.out' }, .1);
        break; }
      case 'wipe': {                                   /* slides in like a passing car, from the marker side */
        var a = fromMarker === 'r' ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)';
        tl.fromTo(clip, { clipPath: a }, { clipPath: HID, duration: .85 }, .1);
        tl.fromTo(zoom, { xPercent: fromMarker === 'r' ? 9 : -9, scale: 1.14 }, { xPercent: 0, scale: 1, duration: 1, ease: 'power2.out' }, .1);
        break; }
      case 'split': {                                  /* two figures: opens from the centre line */
        tl.fromTo(clip, { clipPath: 'inset(0% 50% 0% 50%)' }, { clipPath: HID, duration: .9 }, .1);
        tl.fromTo(zoom, { scale: 1.28 }, { scale: 1, duration: 1, ease: 'power2.out' }, .1);
        break; }
      case 'rise': {                                   /* a stall's awning: lifts up from the ground */
        tl.fromTo(clip, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: HID, duration: .9 }, .1);
        tl.fromTo(zoom, { yPercent: 24, scale: 1.12 }, { yPercent: 0, scale: 1, duration: 1, ease: 'power2.out' }, .1);
        break; }
      case 'diagonal': {                               /* a road cutting across the frame */
        tl.fromTo(clip, { clipPath: 'polygon(0% 0%, 0% 0%, -30% 100%, -30% 100%)' }, { clipPath: 'polygon(0% 0%, 130% 0%, 100% 100%, -30% 100%)', duration: .95 }, .1);
        tl.fromTo(zoom, { xPercent: -7, scale: 1.2 }, { xPercent: 0, scale: 1, duration: 1, ease: 'power2.out' }, .1);
        break; }
      case 'focus': {                                  /* a pause: the frame settles into focus */
        tl.fromTo(clip, { opacity: 0 }, { opacity: 1, duration: .45, ease: 'power1.out' }, .08);
        tl.fromTo(zoom, { scale: 1.34, filter: 'blur(22px)' }, { scale: 1, filter: 'blur(0px)', duration: 1, ease: 'sine.out' }, .08);
        break; }
      case 'slats': {                                  /* bars of a fence open up across the photograph */
        var sm = 'repeating-linear-gradient(90deg,#000 0,#000 calc(var(--r)*' + w + 'px),transparent calc(var(--r)*' + w + 'px),transparent ' + w + 'px)';
        maskCSS(sm);
        tl.fromTo(clip, { '--r': 0 }, { '--r': 1.01, duration: .95, ease: 'power1.inOut' }, .1);
        tl.fromTo(zoom, { scale: 1.14 }, { scale: 1, duration: 1, ease: 'power2.out' }, .1);
        maskIt(); break; }
      case 'lights': {                                 /* lights come on, with a flicker */
        tl.fromTo(clip, { opacity: 0 }, { opacity: 1, duration: .12, ease: 'none' }, .06);
        tl.fromTo(dim, { opacity: 1 }, { keyframes: [{ opacity: .55, duration: .18 }, { opacity: .9, duration: .08 }, { opacity: .25, duration: .22 }, { opacity: .5, duration: .08 }, { opacity: 0, duration: .34 }], ease: 'none' }, .1);
        tl.fromTo(zoom, { scale: 1.16 }, { scale: 1, duration: 1, ease: 'power2.out' }, .1);
        break; }
      case 'shutter': {                                /* a shutter drawn down, slowly */
        tl.fromTo(clip, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: HID, duration: 1, ease: 'power1.inOut' }, .08);
        tl.fromTo(zoom, { yPercent: -16, scale: 1.14 }, { yPercent: 0, scale: 1, duration: 1, ease: 'power1.out' }, .08);
        tl.fromTo(dim, { opacity: .8 }, { opacity: 0, duration: .9, ease: 'power1.out' }, .1);
        break; }
      case 'spotlight': {                              /* a pool of light spreads from the sleeper */
        var sp = 'radial-gradient(circle at 76% 62%,#000 calc(var(--r)*125% - 25%),transparent calc(var(--r)*125%))';
        maskCSS(sp);
        tl.fromTo(clip, { '--r': 0 }, { '--r': 1.01, duration: 1, ease: 'power1.inOut' }, .08);
        tl.fromTo(zoom, { scale: 1.22 }, { scale: 1, duration: 1, ease: 'power2.out' }, .08);
        maskIt(); break; }
    }

    /* depth: the photograph drifts inside its frame */
    gsap.fromTo(img, { yPercent: -2.1 }, { yPercent: 2.1, ease: 'none', scrollTrigger: { trigger: shot, start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  function buildPlaque(el, narrow) {
    var side = el.classList.contains('stop--l') ? 1 : -1, pq = $('.plaque', el), anchor = $('.pin-anchor', el);
    gsap.set(pq, { visibility: 'visible' });
    var tl = gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: anchor, start: 'top ' + (G.tipRatio * 100 + 6) + '%', toggleActions: 'play none none reverse' } });
    tl.from(pq, narrow ? { opacity: 0, y: 26, duration: .7 } : { opacity: 0, x: side * 46, duration: .8 }, 0)
      .from($('.plaque-k span', pq), { yPercent: 130, duration: .6 }, .15)
      .from($$('h2 .ln > span', pq), { yPercent: 118, duration: .8 }, .22)
      .from($('.plaque-t', pq), { opacity: 0, y: 16, filter: 'blur(6px)', duration: .8 }, .4);
  }

  /* ===================================================================== lightbox */
  (function () {
    var lb = $('#lb'), img = $('#lbImg'), cap = $('#lbCap'), btns = $$('.g-btn'), cur = 0;
    if (!lb || !lb.showModal) return;
    function show(i) {
      cur = (i + btns.length) % btns.length;
      var n = cur + 1, nn = (n < 10 ? '0' : '') + n;
      img.src = '../assets/p11/img/photo-' + nn + '-' + (n === 9 ? 940 : 1600) + '.webp';
      img.alt = $('img', btns[cur]).alt; cap.textContent = nn + ' / 10 · ' + titles[cur];
    }
    btns.forEach(function (b, i) { b.addEventListener('click', function () { show(i); lb.showModal(); }); });
    $('#lbX').addEventListener('click', function () { lb.close(); });
    $('#lbPrev').addEventListener('click', function () { show(cur - 1); });
    $('#lbNext').addEventListener('click', function () { show(cur + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(cur - 1); else if (e.key === 'ArrowRight') show(cur + 1); });
    lb.addEventListener('wheel', function (e) { e.preventDefault(); }, { passive: false });
    lb.addEventListener('touchmove', function (e) { e.preventDefault(); }, { passive: false });
  })();

  var topLink = $('[data-top]');
  if (topLink) topLink.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });

  /* ===================================================================== modes */
  function setAmp(narrow, tablet) { G.amp = narrow ? 12 : Math.max(36, G.W * (tablet ? .035 : .05)); }

  function staticMode() {                     /* reduced motion, or GSAP unavailable: route fully drawn, content static */
    root.classList.remove('p11-js'); root.classList.add('p11-static'); G.mode = 'static';
    var narrow = window.matchMedia('(max-width: 760px)').matches;
    G.tipRatio = narrow ? .58 : .62;
    var raf = 0, ro;
    function upd() { raf = 0; G.target = targetLen(); render(); }
    function rebuild() { G.W = world.getBoundingClientRect().width; setAmp(narrow, G.W < 1100); measure(); upd(); }
    var onScroll = function () { if (!raf) raf = requestAnimationFrame(upd); };
    window.addEventListener('scroll', onScroll, { passive: true });
    if ('ResizeObserver' in window) { ro = new ResizeObserver(rebuild); ro.observe(world); } else window.addEventListener('resize', rebuild);
    rebuild();
    var barEl = $('#bar'); if (barEl) window.addEventListener('scroll', function () { var h = root.scrollHeight - innerHeight; barEl.style.transform = 'scaleX(' + (h > 0 ? pageYOffset / h : 0) + ')'; }, { passive: true });
    return function () { window.removeEventListener('scroll', onScroll); if (ro) ro.disconnect(); };
  }

  function animatedMode(cond) {
    root.classList.add('p11-js'); root.classList.remove('p11-static'); G.mode = 'anim';
    var narrow = cond.narrow, tablet = !narrow && window.innerWidth < 1100, fine = cond.fine;
    G.tipRatio = narrow ? .58 : .62;
    G.W = world.getBoundingClientRect().width; setAmp(narrow, tablet);
    measure();
    G.drawn = G.target = targetLen(); render();

    /* the route: a smoothed follower of the scroll position */
    var tick = function (time, delta) {
      if (!G.active) return;
      var diff = G.target - G.drawn;
      if (Math.abs(diff) < .25) { if (diff) { G.drawn = G.target; render(); } return; }
      G.drawn += diff * (1 - Math.exp(-delta / 85)); render();
    };
    gsap.ticker.add(tick);
    var onRefreshInit = function () { G.W = world.getBoundingClientRect().width; setAmp(narrow, G.W < 1100); measure(); };
    ScrollTrigger.addEventListener('refreshInit', onRefreshInit);
    ScrollTrigger.create({
      trigger: world, start: 'top bottom', end: 'bottom top',
      onToggle: function (self) { G.active = self.isActive; G.target = targetLen(); if (!G.active) { G.drawn = G.target; render(); } },
      onUpdate: function () { G.target = targetLen(); },
      onRefresh: function () { G.target = targetLen(); G.drawn = G.target; render(); }
    });

    /* SCENE 1: opening */
    var hero = $('#hero');
    gsap.set($$('.plaque'), { visibility: 'hidden' });
    var intro = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: .1 });
    intro.from('.map', { opacity: 0, duration: 1.6, ease: 'power1.out' }, 0)
         .from('.hero-top p', { opacity: 0, y: -10, duration: .8, stagger: .1 }, .3)
         .from('.h1-l > span', { yPercent: 112, duration: 1.2, stagger: .14 }, .35)
         .from('.hero-sub', { opacity: 0, y: 26, duration: .9 }, .95)
         .from('.hero-desc', { opacity: 0, y: 20, duration: .9 }, 1.1)
         .from('.pin--start', { scale: 0, duration: 1, ease: 'back.out(2.2)' }, 1.2)
         .from('.hero-cue, .hero-note', { opacity: 0, duration: .8 }, 1.5);
    gsap.to('.hero-core', { yPercent: -10, opacity: .15, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 35%', scrub: true } });

    /* SCENES 2–5 */
    stopEls.forEach(function (el, i) {
      buildReveal(el, i, narrow);
      buildPlaque(el, narrow);
      if (fine && !narrow) {
        var shot = $('.shot', el), tilt = $('.shot-tilt', el), frame = $('.shot-frame', el);
        var qx = gsap.quickTo(tilt, 'rotationX', { duration: .7, ease: 'power3' }), qy = gsap.quickTo(tilt, 'rotationY', { duration: .7, ease: 'power3' });
        shot.addEventListener('pointermove', function (e) {
          var r = shot.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          qy((px - .5) * 8); qx(-(py - .5) * 6);
          frame.style.setProperty('--mx', (px * 100).toFixed(0) + '%'); frame.style.setProperty('--my', (py * 100).toFixed(0) + '%');
        });
        shot.addEventListener('pointerleave', function () { qx(0); qy(0); });
        $('.shot-sheen', el).style.opacity = '';
        shot.addEventListener('pointerenter', function () { $('.shot-sheen', el).style.opacity = 1; });
        shot.addEventListener('pointerleave', function () { $('.shot-sheen', el).style.opacity = 0; });
      }
    });

    /* SCENE 6: from the map into the gallery */
    var finale = $('#finale'), plate = $('#plate'), endAnchor = $('#pinEnd .pin-anchor');
    var oy = function () { return endAnchor.getBoundingClientRect().top - finale.getBoundingClientRect().top; };
    var R = function () { var r = finale.getBoundingClientRect(), x = endAnchor.getBoundingClientRect().left - r.left; return Math.ceil(Math.hypot(Math.max(x, r.width - x), r.height - oy())) + 40; };
    gsap.fromTo(plate, { clipPath: function () { return 'circle(0px at 50% ' + oy() + 'px)'; } },
      { clipPath: function () { return 'circle(' + R() + 'px at 50% ' + oy() + 'px)'; }, ease: 'power2.in', immediateRender: true,
        scrollTrigger: { trigger: endAnchor, start: 'top 86%', end: 'top 6%', scrub: .8, invalidateOnRefresh: true } });
    gsap.set(['.dest-k', '.finale-sub'], { opacity: 0 });
    gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: '.dest-k', start: 'top 62%', toggleActions: 'play none none reverse' } })
      .to('.dest-k', { opacity: 1, duration: .7 }, 0)
      .from('.finale-title .ln > span', { yPercent: 118, duration: 1, stagger: .12 }, .15)
      .to('.finale-sub', { opacity: 1, duration: .9 }, .6);
    var items = $$('.g-item'), off = [[-90, 120, -5], [10, 160, 3], [90, 130, 5], [-60, 170, 4], [70, 150, -4], [-80, 140, -3], [20, 180, 2], [80, 150, 5], [-70, 160, -5], [60, 130, 3]];
    gsap.fromTo(items, { x: function (i) { return narrow ? 0 : off[i][0]; }, y: function (i) { return off[i][1]; }, rotation: function (i) { return narrow ? 0 : off[i][2]; }, scale: .86, opacity: 0 },
      { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, ease: 'power3.out', stagger: narrow ? .0 : .07, scrollTrigger: { trigger: '#gallery', start: 'top 92%', end: narrow ? 'top 60%' : 'top 28%', scrub: .9 } });
    if (narrow) items.forEach(function (it) { gsap.from(it, { opacity: 0, y: 40, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: it, start: 'top 90%', toggleActions: 'play none none none' } }); });

    gsap.to('#bar', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

    return function () {
      gsap.ticker.remove(tick);
      ScrollTrigger.removeEventListener('refreshInit', onRefreshInit);
    };
  }

  /* ===================================================================== boot */
  var ready = function () {
    if (!window.gsap || !window.ScrollTrigger) { staticMode(); return; }
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    var mm = gsap.matchMedia();
    mm.add({ narrow: '(max-width: 760px)', fine: '(hover: hover) and (pointer: fine)', reduce: '(prefers-reduced-motion: reduce)' }, function (ctx) {
      var c = ctx.conditions;
      return c.reduce ? staticMode() : animatedMode(c);
    });
    var refresh = function () { ScrollTrigger.refresh(); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    window.addEventListener('load', refresh);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
