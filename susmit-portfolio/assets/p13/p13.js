/* Project 13 — Wagh Bakri Rebranding. Watermark: Nisarg Raval */
(function () {
  'use strict';
  var S = window.SSV, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  S.pageProgress($('#bar'));

  // lightbox + hover tilt
  var lb = $('#lb'), lbimg = $('#lbimg'), opener = null;
  $$('.zoom').forEach(function (b) {
    b.addEventListener('click', function () { opener = b; lbimg.src = b.getAttribute('data-src'); lbimg.alt = (b.querySelector('img') || {}).alt || ''; if (lb.showModal) lb.showModal(); else lb.setAttribute('open', ''); $('#lbx').focus(); });
    if (!S.touch && !S.reduced) {
      var im = b.querySelector('img');
      b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); im.style.setProperty('--hy', ((e.clientX - r.left) / r.width - .5) * 8 + 'deg'); im.style.setProperty('--hx', (.5 - (e.clientY - r.top) / r.height) * 6 + 'deg'); });
      b.addEventListener('pointerleave', function () { im.style.setProperty('--hx', '0deg'); im.style.setProperty('--hy', '0deg'); });
    }
  });
  function closeLb() { if (lb.close) lb.close(); else lb.removeAttribute('open'); if (opener) opener.focus(); }
  $('#lbx').addEventListener('click', closeLb); lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  lb.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); closeLb(); } });

  // sachet cards: press to turn over, press again to turn back
  var deck = $('#deck'), flips = $$('.flip', deck);
  function setFlip(b, on) { b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.setAttribute('aria-label', b.getAttribute(on ? 'data-back' : 'data-front')); }
  flips.forEach(function (b) {
    b.addEventListener('click', function () { setFlip(b, b.getAttribute('aria-pressed') !== 'true'); });
    b.addEventListener('keydown', function (e) { if (e.key === 'Escape') setFlip(b, false); });
  });

  // turning the box by hand: drag it, or pick a side. The hand turn is added on top of the scroll / auto rotation.
  var boxEl = $('#box'), pitchEl = $('#pitch'), spinEl = $('#spin'), tiltEl = $('#tilt'), wrapEl = $('#boxWrap'), stageEl = $('#stage'), views = $('#views'), viewBtns = $$('button', views);
  // [turn, tip, roll] for each side. The back artwork is printed portrait, so the box is stood on end to read it.
  var VIEWS = { front: [0, -4, 0], right: [-90, -4, 0], back: [180, 0, 90], left: [90, -4, 0], top: [0, -90, 0], bottom: [0, 90, 0] };
  var hand = { y: 0, p: 0, r: 0, s: 1, ty: 0 }, drag = null, ctl = { enabled: true, auto: null, tween: null, held: false };
  var faceEls = $$('.f', wrapEl), LIGHT = [-.34, -.5, .8], lastShade = '';
  var NORMALS = { 'f-front': [0, 0, 1], 'f-back': [0, 0, -1], 'f-right': [1, 0, 0], 'f-left': [-1, 0, 0], 'f-top': [0, -1, 0], 'f-bottom': [0, 1, 0] };
  function rad(d) { return d * Math.PI / 180; }
  function boxRot() { var g = window.gsap; return g ? [+g.getProperty(pitchEl, 'rotationX') || 0, +g.getProperty(boxEl, 'rotationY') || 0] : [-12, -32]; }
  function wrap180(a) { return ((a % 360) + 540) % 360 - 180; }
  function clampTip(p) { var base = boxRot()[0]; return Math.max(-90 - base, Math.min(90 - base, p)); }
  function paint() {
    spinEl.style.transform = 'rotateY(' + hand.y + 'deg)';
    tiltEl.style.transform = 'translate3d(0,' + hand.ty + 'px,0) rotateZ(' + hand.r + 'deg) rotateX(' + hand.p + 'deg) scale3d(' + hand.s + ',' + hand.s + ',' + hand.s + ')';
  }
  function shade() {   // studio light from the upper left: each face brightens as it turns towards it
    var g = boxRot(), yaw = rad(g[1] + hand.y), tip = rad(g[0] + hand.p), roll = rad(hand.r), key = yaw.toFixed(2) + tip.toFixed(2) + roll.toFixed(2);
    if (key === lastShade) return; lastShade = key;
    faceEls.forEach(function (f) {
      var n = NORMALS[f.classList[1]], x = n[0] * Math.cos(yaw) + n[2] * Math.sin(yaw), z = -n[0] * Math.sin(yaw) + n[2] * Math.cos(yaw);
      var y = n[1] * Math.cos(tip) - z * Math.sin(tip), z2 = n[1] * Math.sin(tip) + z * Math.cos(tip);
      var x3 = x * Math.cos(roll) - y * Math.sin(roll), y3 = x * Math.sin(roll) + y * Math.cos(roll);
      f.style.filter = 'brightness(' + (.78 + .28 * Math.max(0, x3 * LIGHT[0] + y3 * LIGHT[1] + z2 * LIGHT[2])).toFixed(3) + ')';
    });
  }
  function press(name) { viewBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-view') === name ? 'true' : 'false'); }); }
  function stop() { if (ctl.tween) ctl.tween.kill(); ctl.tween = null; }
  function turnTo(to, time, done) {
    var g = window.gsap, k;
    stop();
    if (!g || S.reduced || !time) { for (k in to) hand[k] = to[k]; paint(); shade(); if (done) done(); return; }
    var v = { duration: time, ease: 'power3.inOut', onUpdate: function () { paint(); shade(); }, onComplete: done };
    for (k in to) v[k] = to[k];
    ctl.tween = g.to(hand, v);
  }
  function grab() { if (ctl.auto) ctl.auto.pause(); stageEl.classList.remove('looking'); press(''); ctl.held = true; }
  function release(time) {   // put the box back the way the scroll sequence or the auto spin has it
    ctl.held = false; press(''); stageEl.classList.remove('looking'); hand.y = wrap180(hand.y);
    turnTo({ y: 0, p: 0, r: 0, s: 1, ty: 0 }, time, function () { if (ctl.auto) ctl.auto.play(); });
  }
  function viewFit(name) {   // bring a face as close as the space allows, so its print can be read
    var front = $('.f-front'), H = front.offsetHeight, L = front.offsetWidth, D = $('.f-right').offsetWidth;
    var stat = document.body.classList.contains('p13-static'), side = name === 'left' || name === 'right', flat = name === 'top' || name === 'bottom';
    // height and width of the face as it will sit on screen, and how far it stands towards the viewer
    var h = name === 'back' ? L : flat ? D : H, w = name === 'back' ? H : side ? D : L, near = side ? L / 2 : flat ? H / 2 : D / 2;
    var roomH, roomW = wrapEl.clientWidth * .9, ws = 1, ty = 0;
    if (stat) roomH = wrapEl.clientHeight * .92;
    else {
      ws = +window.gsap.getProperty(wrapEl, 'scaleX') || 1;
      var c = tiltEl.getBoundingClientRect().top - hand.ty * ws, below = views.getBoundingClientRect().top;
      if (side || name === 'back') {   // tall faces: the title steps aside and the box moves to the middle of the free space
        var top = stageEl.getBoundingClientRect().top;
        roomH = below - top - 36; ty = ((top + below) / 2 - c) / ws;
      } else roomH = 2 * Math.max(60, Math.min(c - $('.sh-sub').getBoundingClientRect().bottom, below - c) - 20);
    }
    var persp = stat ? 1400 : 1700, fit = function (room, size) { return room / (size * ws * 1.04 + room * near / persp); };
    return { s: Math.min(name === 'front' ? 1.12 : 2, fit(roomH, h), fit(roomW, w)), ty: ty };
  }
  viewBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var name = b.getAttribute('data-view'); grab(); press(name);
      var g = boxRot();
      if (name === 'spin') {   // one full turn from wherever the box is, then carry on as before
        hand.y = wrap180(hand.y);
        turnTo({ y: hand.y + 360, p: 0, r: 0, s: 1, ty: 0 }, S.reduced ? 0 : 7, function () { release(.6); });
        return;
      }
      var v = VIEWS[name];
      stageEl.classList.toggle('looking', name === 'left' || name === 'right' || name === 'back');
      hand.y = wrap180(hand.y);
      var fit = viewFit(name);
      turnTo({ y: hand.y + wrap180(v[0] - g[1] - hand.y), p: v[1] - g[0], r: v[2], s: fit.s, ty: fit.ty }, .9);
    });
  });
  wrapEl.addEventListener('pointerdown', function (e) {
    if (!ctl.enabled || (e.pointerType === 'mouse' && e.button !== 0)) return;
    grab(); stop();
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    if (hand.r || hand.s !== 1 || hand.ty) turnTo({ r: 0, s: 1, ty: 0 }, .35);
    wrapEl.classList.add('dragging');
    try { wrapEl.setPointerCapture(e.pointerId); } catch (err) {}
    if (e.pointerType === 'mouse') e.preventDefault();
  });
  wrapEl.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    hand.y += (e.clientX - drag.x) * .55;
    hand.p = clampTip(hand.p - (e.clientY - drag.y) * .45);
    drag.x = e.clientX; drag.y = e.clientY; paint(); shade();
  });
  function endDrag(e) { if (drag && e.pointerId === drag.id) { drag = null; wrapEl.classList.remove('dragging'); } }
  wrapEl.addEventListener('pointerup', endDrag); wrapEl.addEventListener('pointercancel', endDrag);
  views.addEventListener('keydown', function (e) {   // arrow keys nudge the box
    var d = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, 15], ArrowDown: [0, -15] }[e.key];
    if (!d) return;
    e.preventDefault(); grab();
    turnTo({ y: hand.y + d[0], p: clampTip(hand.p + d[1]), r: 0, s: 1, ty: 0 }, .25);
  });
  // while the box is open for the sachets it has to sit the way the scroll sequence expects it
  function allowHand(on) {
    if (on === ctl.enabled) return;
    ctl.enabled = on; views.classList.toggle('off', !on);
    if (!on) { drag = null; wrapEl.classList.remove('dragging'); }
    faceEls.forEach(function (f) { f.style.pointerEvents = on ? '' : 'none'; });
  }
  function resetHand() { drag = null; ctl.auto = null; allowHand(true); release(0); lastShade = ''; }

  // drifting tea-leaf dust
  var cv = $('#dust'), g = cv.getContext('2d');
  if (g && !S.reduced) {
    var n = S.touch ? 22 : 46, P = [], W, H;
    var size = function () { var d = S.dpr(1.5); W = cv.width = cv.clientWidth * d; H = cv.height = cv.clientHeight * d; }; size(); addEventListener('resize', size);
    for (var i = 0; i < n; i++) P.push({ x: Math.random(), y: Math.random(), r: Math.random() * 2.4 + .8, v: Math.random() * 2e-5 + 8e-6, p: Math.random() * 6.28, c: Math.random() < .5 ? '138,26,48' : '185,118,58' });
    S.loop(cv, function (t, dt) {
      g.clearRect(0, 0, W, H);
      for (var i = 0; i < n; i++) { var q = P[i]; q.y -= q.v * dt; q.x += Math.sin(t * .0004 + q.p) * 3e-5 * dt; if (q.y < -.03) { q.y = 1.03; q.x = Math.random(); } g.fillStyle = 'rgba(' + q.c + ',' + (.16 + .1 * Math.sin(t * .001 + q.p)) + ')'; g.beginPath(); g.ellipse(q.x * W, q.y * H, q.r * (W / innerWidth) * 1.6, q.r * (W / innerWidth), q.p, 0, 6.283); g.fill(); }
    });
  }

  // closing reveal (simple, scroll-linked)
  var gs = window.gsap, ST = window.ScrollTrigger;
  var show = $('#show');
  if (!gs || !ST) { show.classList.add('p13-static'); document.body.classList.add('p13-static'); shade(); return; }
  gs.registerPlugin(ST);
  var mm = gs.matchMedia();

  var WIDE = '(min-width: 1080px) and (min-height: 600px) and (prefers-reduced-motion: no-preference), (min-width: 861px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)';
  mm.add(WIDE, function () {
    document.body.classList.remove('p13-static');
    var stage = $('#stage'), box = $('#box'), pitch = $('#pitch'), wrap = $('#boxWrap'), lid = $('#lid'), fsh = $('#fshadow');
    var sachets = $$('.sachet');
    deck.classList.add('pinned');
    var vw = innerWidth, vh = innerHeight, Hpx = $('.f-front').offsetHeight;
    var BS = .72, BX = -.29 * vw;                             // box scale and shift to the left once it has turned
    var deg = Math.PI / 180, TILT = 16, STH = stage.clientHeight;

    // ---- measure, with the box in its opened position ----
    gs.set(wrap, { x: BX, scale: BS, transformOrigin: '50% 54%' });
    gs.set(pitch, { rotateX: -TILT });
    gs.set(box, { rotateY: 360 });
    gs.set(lid, { rotateX: 198 });
    var probe = sachets[0], st0 = stage.getBoundingClientRect();
    gs.set(probe, { x: 0, y: 0, z: 0, scale: 1, rotateX: TILT, rotateY: 0, rotateZ: 0 });
    var unitH = probe.getBoundingClientRect().height;
    // where must a sachet be, in box space, to sit exactly on its card? (z is in front of the box so it is never covered)
    var zf = $('.f-right').offsetWidth;
    function aim(card) {
      gs.set(wrap, { x: BX, scale: BS });
      var r0 = card.getBoundingClientRect(), tx = r0.left + r0.width / 2 - st0.left, ty = r0.top + r0.height / 2 - st0.top;
      var x = (tx - (vw / 2 + BX)) / BS, y = (ty - STH * .54) / BS, sc = r0.height / unitH;
      for (var i = 0; i < 9; i++) {
        gs.set(probe, { x: x, y: y, z: zf, scale: sc, rotateX: TILT, rotateY: 0, rotateZ: 0 });
        var r = probe.getBoundingClientRect();
        x += (tx - (r.left + r.width / 2 - st0.left)) / BS; y += (ty - (r.top + r.height / 2 - st0.top)) / BS;
        sc *= r0.height / r.height;
      }
      return [x, y, sc];
    }
    var spots = flips.map(function (b) { return aim(b); });

    // ---- initial states ----
    gs.set(pitch, { rotateX: -14 });
    gs.set(box, { rotateY: 0 });
    gs.set(wrap, { x: 0, scale: 1, transformOrigin: '50% 54%' });
    gs.set(lid, { rotateX: 90 });
    gs.set('.col-wrap', { display: 'none' });
    gs.set(sachets, { z: 0, y: 0, scale: 1, rotateX: 0, rotateY: 0, rotateZ: 0, x: function (i) { return (i % 3 - 1) * Hpx * .12; } });

    // P1: cinematic reveal on load (time based)
    gs.from(pitch, { y: -vh * .35, z: -900, rotateX: -40, duration: 1.6, ease: 'power3.out', onUpdate: shade });
    gs.from(wrap, { opacity: 0, duration: 1.1 });
    gs.from('.sh-hero > *', { y: 30, opacity: 0, duration: 1, stagger: .14, delay: .35, ease: 'power3.out' });
    gs.from(fsh, { scale: .3, opacity: 0, duration: 1.4, ease: 'power2.out' });

    shade();

    var T0 = 6.4, LAND = T0 + 4 * .45 + 2.3, LIVE = LAND + .35, OUT = LIVE + 6, C6 = OUT + 1.6;
    var C7 = C6 + 4 * .5 + 1.4, TOT = C7 + 4.4;
    var tl = gs.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger: show, start: 'top 70px', end: '+=' + Math.round(TOT * 175), pin: stage, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: function () { shade(); } } });
    var lastT = 0;
    tl.eventCallback('onUpdate', function () {
      var t = tl.time(), live = t >= LIVE - .1 && t <= OUT + .2;
      if (ctl.held && Math.abs(t - lastT) > .02) release(.45);   // scrolling on takes the box back
      lastT = t;
      allowHand(t < 5.2 || t > C7 + 1.2);
      if (live === deck.classList.contains('live')) return;
      deck.classList.toggle('live', live);
      if (!live) flips.forEach(function (b) { setFlip(b, false); });
    });
    // P1: the box turns through 360 degrees and glides left
    tl.to(box, { rotateY: 360, duration: 5.4, ease: 'power1.inOut' }, 0);
    tl.fromTo(pitch, { rotateX: -14 }, { rotateX: -TILT, duration: 5.4, ease: 'power1.inOut', immediateRender: false }, 0);   // not from the intro's tipped-back start
    tl.to(wrap, { x: BX, scale: BS, duration: 4.4, ease: 'power2.inOut' }, 1);
    tl.to('.sh-hero', { opacity: 0, y: -40, duration: 1.4 }, .2);
    tl.to('#cue', { opacity: 0, duration: .5 }, 0);
    tl.to(lid, { rotateX: 198, duration: .9, ease: 'power2.out' }, 5.5);
    // P2: five sachets rise out of the open box, turn once round their vertical axis and line up
    sachets.forEach(function (s, k) {
      var b = T0 + k * .45;
      tl.to(s, { x: 0, y: -Hpx * 1.02, z: 0, rotateZ: (k % 2 ? 4 : -4), duration: .8, ease: 'power2.out' }, b);
      tl.to(s, { x: spots[k][0], y: spots[k][1], z: zf, scale: spots[k][2], rotateX: TILT, rotateY: 360, rotateZ: 0, duration: 1.5 }, b + .8);
    });
    // P3: the two-sided cards take over in exactly the same places and the box drops out of the way
    tl.fromTo(deck, { opacity: 0 }, { opacity: 1, duration: .35, ease: 'none', immediateRender: false }, LAND);
    tl.set(sachets, { visibility: 'hidden' }, LIVE);
    tl.to(wrap, { y: STH, duration: 1.2 }, LIVE);
    // P4: the box comes back and the sachets travel home through the opening
    tl.to(wrap, { y: 0, duration: 1.1 }, OUT);
    tl.set(sachets, { visibility: 'visible' }, OUT + 1.15);
    tl.to(deck, { opacity: 0, duration: .3, ease: 'none' }, OUT + 1.15);
    sachets.slice().reverse().forEach(function (s, i) {
      var t = C6 + i * .5, k = 4 - i;
      tl.to(s, { x: 0, y: -Hpx * 1.02, z: 0, scale: 1, rotateX: 0, rotateY: 360, rotateZ: 0, duration: .8 }, t);
      tl.to(s, { x: (k % 3 - 1) * Hpx * .12, y: 0, duration: .5, ease: 'power2.in' }, t + .78);
    });
    tl.to(lid, { rotateX: 90, duration: .9, ease: 'power2.in' }, C7);
    tl.to(wrap, { x: 0, scale: 1.02, duration: 2.2 }, C7 + .6);
    tl.to(pitch, { rotateX: -14, duration: 2.2 }, C7 + .6);
    tl.to({}, { duration: 1.6 }, C7 + 2.8);
    // keyboard users who tab to a sachet are taken to the point where the cards are showing
    function reveal() {
      var st = tl.scrollTrigger;
      if (!deck.classList.contains('live') && st) window.scrollTo({ top: st.start + (st.end - st.start) * (LIVE + 2) / TOT, behavior: 'auto' });
    }
    deck.addEventListener('focusin', reveal);
    return function () {
      deck.removeEventListener('focusin', reveal); deck.classList.remove('pinned', 'live'); resetHand();
      gs.set([pitch, box, wrap, lid, fsh, deck, sachets, '.col-wrap', '.col', '#coltag', '.sh-hero', '#cue', '.f'], { clearProps: 'all' });
    };
  });

  mm.add('(max-width: 860px), (max-height: 599px), (max-width: 1079px) and (max-height: 759px), (prefers-reduced-motion: reduce)', function () {
    document.body.classList.add('p13-static');
    gs.set('#pitch', { rotateX: -12 });
    gs.set('#box', { rotateY: -32 });
    shade();
    if (!S.reduced) {
      gs.from('.sh-hero > *', { y: 24, opacity: 0, duration: .9, stagger: .12 });
      ctl.auto = gs.to('#box', { rotateY: -32 + 360, duration: 14, ease: 'none', repeat: -1, onUpdate: shade });
      gs.from('.deck-row li', { y: 40, opacity: 0, duration: .8, stagger: .08, scrollTrigger: { trigger: '.deck-row', start: 'top 88%', once: true } });
    }
    return function () { resetHand(); gs.set(['#pitch', '#box'], { clearProps: 'all' }); };
  });

  mm.add('(prefers-reduced-motion: no-preference)', function () {
    gs.from('.cl-line span', { y: 60, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.cl', start: 'top 65%', once: true } });
    gs.from('.cl-line em', { y: 60, opacity: 0, duration: 1.1, delay: .35, ease: 'power3.out', scrollTrigger: { trigger: '.cl', start: 'top 65%', once: true } });
    gs.from('.cl-thanks', { opacity: 0, letterSpacing: '.7em', duration: 1.4, delay: .9, ease: 'power2.out', scrollTrigger: { trigger: '.cl', start: 'top 60%', once: true } });
    gs.from('.cl-mascot', { y: 120, rotateZ: -4, opacity: 0, duration: 1.4, delay: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.cl', start: 'top 55%', once: true } });
    $$('.dc, .pn').forEach(function (el) { gs.from(el, { y: 50, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }); });
  });
})();
