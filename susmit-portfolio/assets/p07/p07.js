(function () {
  'use strict';
  var S = window.SSV, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  S.pageProgress($('#bar'));

  // ---------- lightbox + hover tilt (always on) ----------
  var lb = $('#lb'), lbimg = $('#lbimg'), opener = null;
  $$('.zoom').forEach(function (b) {
    b.addEventListener('click', function () { opener = b; lbimg.src = b.getAttribute('data-src'); lbimg.alt = (b.querySelector('img') || {}).alt || ''; if (lb.showModal) lb.showModal(); else lb.setAttribute('open', ''); $('#lbx').focus(); });
    if (!S.touch && !S.reduced) {
      var im = b.querySelector('img');
      b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); im.style.setProperty('--hy', ((e.clientX - r.left) / r.width - .5) * 10 + 'deg'); im.style.setProperty('--hx', (.5 - (e.clientY - r.top) / r.height) * 8 + 'deg'); });
      b.addEventListener('pointerleave', function () { im.style.setProperty('--hx', '0deg'); im.style.setProperty('--hy', '0deg'); });
    }
  });
  function closeLb() { if (lb.close) lb.close(); else lb.removeAttribute('open'); if (opener) opener.focus(); }
  $('#lbx').addEventListener('click', closeLb);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  lb.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); closeLb(); } });

  // ---------- board: static helpers ----------
  var board = $('#board'), flip = $('#bflip'), turn = $('#bturn');
  var mobileBoardST = null;   // the phone board's ScrollTrigger; the button scrolls it so one timeline owns the flip
  turn.addEventListener('click', function () {
    if (mobileBoardST) {
      var on0 = turn.getAttribute('aria-pressed') === 'true';
      var y = on0 ? mobileBoardST.start : mobileBoardST.start + (mobileBoardST.end - mobileBoardST.start) * .86;
      window.scrollTo({ top: y, behavior: S.reduced ? 'auto' : 'smooth' });
      return;
    }
    var on = flip.classList.toggle('turned'); turn.setAttribute('aria-pressed', on); turn.textContent = on ? 'Turn the board back' : 'Turn the board over'; $('#bcap').textContent = on ? 'From angles to alphabets' : 'Sixteen cards, one board'; });
  if (S.reduced) board.classList.add('p07-reducedx');

  if (!window.gsap || !window.ScrollTrigger) { board.classList.add('p07-static'); return; }
  var gsap = window.gsap, ST = window.ScrollTrigger; gsap.registerPlugin(ST);
  var mm = gsap.matchMedia();

  // hero construction lines draw themselves
  $$('#cons path').forEach(function (p) { p.setAttribute('pathLength', 1); });
  function heroIn() {
    gsap.fromTo('#cons path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.out', stagger: .08 });
    gsap.from('.p07-wordmark', { clipPath: 'inset(0 100% 0 0)', duration: 1.3, ease: 'power3.inOut' });
    gsap.from('.p07-hindi, .p07-tag', { y: 24, opacity: 0, duration: .9, delay: .8, stagger: .15 });
  }

  // split card headings into words so each can rise through a mask
  $$('.s-h').forEach(function (h) {
    var words = h.textContent.trim().split(/\s+/); h.setAttribute('aria-label', h.textContent.trim()); h.textContent = '';
    words.forEach(function (w, i) { var o = document.createElement('span'), n = document.createElement('span'); o.className = 'w'; o.setAttribute('aria-hidden', 'true'); n.textContent = w; o.appendChild(n); h.appendChild(o); if (i < words.length - 1) h.appendChild(document.createTextNode(' ')); });
  });

  // sixteen different entrances for the sixteen cards
  var FULL = 'inset(0% 0% 0% 0%)';
  var presets = [
    { rotateY: -70, x: -140, z: -300, opacity: 0 },
    { rotateX: 75, y: 160, opacity: 0 },
    { rotateZ: -14, scale: .6, x: 160, opacity: 0 },
    { rotateY: 75, x: 120, z: -200, opacity: 0 },
    { clipPath: 'inset(0% 100% 0% 0%)', x: -60 },
    { clipPath: 'inset(100% 0% 0% 0%)', rotateX: -35, transformOrigin: '50% 100%' },
    { rotateZ: 22, scale: .5, opacity: 0, y: 120 },
    { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)', rotateY: -20 },
    { rotateY: -95, transformOrigin: '0% 50%', opacity: 0 },
    { rotateX: -75, y: -120, opacity: 0, transformOrigin: '50% 0%' },
    { scale: 1.5, z: 200, opacity: 0, rotateZ: -6 },
    { clipPath: 'inset(50% 50% 50% 50%)', rotateZ: 8 },
    { rotateY: 95, transformOrigin: '100% 50%', opacity: 0 },
    { y: 220, rotateX: 55, rotateZ: 7, opacity: 0 },
    { clipPath: 'circle(0% at 50% 50%)', scale: .8 },
    { scale: .2, rotateZ: 180, opacity: 0 }
  ];
  var rest = { x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1, opacity: 1, clipPath: FULL, transformOrigin: '50% 50%' };

  mm.add('(min-width: 861px) and (prefers-reduced-motion: no-preference)', function () {
    board.classList.remove('p07-static');
    heroIn();
    gsap.to('.p07-wordmark', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.p07-hero', start: 'top top', end: 'bottom top', scrub: true } });

    $$('.s-card').forEach(function (card, i) {
      var el = $('.s-card3d', card), spans = $$('.s-h .w > span', card);
      var from = Object.assign({}, presets[i]); var to = Object.assign({}, rest, { ease: 'power3.out' });
      Object.keys(to).forEach(function (k) { if (k !== 'ease' && !(k in from)) delete to[k]; });
      if (!('clipPath' in from)) { delete to.clipPath; }
      var tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 82%', end: 'top 28%', scrub: .7 } });
      tl.fromTo(el, from, Object.assign({}, rest, { ease: 'power3.out' }), 0);
      tl.from(spans, { yPercent: 115, rotateZ: 4, stagger: .07, ease: 'power3.out' }, .08);
      tl.from($('.s-p', card), { y: 34, opacity: 0, ease: 'power2.out' }, .28);
      gsap.to($('.s-num', card), { yPercent: -35, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.to($('.s-stage', card), { rotateX: 7, y: -50, opacity: .35, ease: 'power1.in', scrollTrigger: { trigger: card, start: 'bottom 55%', end: 'bottom top', scrub: true } });
    });

    // scenes 2 and 3: assemble the 4x4 board, hold, turn it over
    var tiles = $$('.b-tile'), front = $('#bfront'), back = $('#bback'), cap = $('#bcap'), shadow = $('#bshadow');
    var rnd = function (n) { var s = Math.sin(n * 91.7) * 10000; return s - Math.floor(s); };
    var vw = innerWidth, vh = innerHeight;
    var tl = gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: board, start: 'top top', end: '+=4600', pin: '#pin', scrub: 1, anticipatePin: 1, onUpdate: function (self) {
      var p = self.progress; cap.textContent = p < .06 ? 'Sixteen cards, one board' : p < .5 ? 'The cards fall into place' : p < .6 ? 'One board' : p < .86 ? 'Turning it over' : 'From angles to alphabets';
    } } });
    tl.from(tiles, {
      x: function (i) { return (rnd(i + 1) - .5) * vw * 1.1; }, y: function (i) { return (rnd(i + 40) - .5) * vh * 1.1; },
      z: function (i) { return -600 - rnd(i + 80) * 900; }, rotateY: function (i) { return (rnd(i + 3) - .5) * 220; }, rotateX: function (i) { return (rnd(i + 9) - .5) * 160; }, rotateZ: function (i) { return (rnd(i + 17) - .5) * 80; },
      scale: .35, opacity: 0, duration: 2.2, stagger: { each: .26, from: 'start' }, ease: 'power3.out'
    }, 0);
    tl.fromTo(front, { gap: 14 }, { gap: 0, duration: 1.2, ease: 'power2.inOut' }, 5.2);
    tl.to({}, { duration: 1.6 }, 6.4);              // hold the assembled board
    tl.to(flip, { rotateY: 180, duration: 2.6, ease: 'power2.inOut' }, 8);
    tl.to(flip, { keyframes: [{ z: 160, duration: 1.3, ease: 'power1.out' }, { z: 0, duration: 1.3, ease: 'power1.in' }] }, 8);
    tl.to(shadow, { scaleX: .55, opacity: .35, duration: 1.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 8);
    tl.set(front, { visibility: 'hidden' }, 9.3);
    tl.to({}, { duration: 2 }, 10.6);                // hold the poster
    return function () { gsap.set([front, flip, shadow], { clearProps: 'all' }); };
  });

  mm.add('(prefers-reduced-motion: reduce)', function () {
    board.classList.add('p07-static'); heroIn();
    if (!S.reduced) {
      $$('.s-card').forEach(function (card) {
        gsap.from($$('.s-card3d, .s-text', card), { y: 40, opacity: 0, duration: .8, stagger: .12, ease: 'power2.out', scrollTrigger: { trigger: card, start: 'top 85%', once: true } });
      });
      gsap.from('#bscene', { y: 40, opacity: 0, duration: .9, scrollTrigger: { trigger: '#bscene', start: 'top 88%', once: true } });
    }
  });

  // phones with motion: the same scroll story as desktop, each card with its own entrance and the board pinned
  mm.add('(max-width: 860px) and (prefers-reduced-motion: no-preference)', function () {
    board.classList.add('p07-pinmode');
    heroIn();
    // phones: address-bar show/hide must not rebuild the scroll positions mid-scroll; refresh only once real layout changes
    ST.config({ ignoreMobileResize: true });
    var refreshST = function () { ST.refresh(); };
    if (document.readyState === 'complete') refreshST(); else window.addEventListener('load', refreshST);
    window.addEventListener('orientationchange', function () { setTimeout(refreshST, 350); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refreshST);
    $$('.s-card img, .b-tile img').forEach(function (img) { if (!img.complete) img.addEventListener('load', refreshST, { once: true }); });
    $$('.s-card').forEach(function (card, i) {
      var el = $('.s-card3d', card), spans = $$('.s-h .w > span', card);
      var from = Object.assign({}, presets[i]);
      ['x', 'y', 'z'].forEach(function (k) { if (typeof from[k] === 'number') from[k] = from[k] * .45; });
      var to = Object.assign({}, rest, { ease: 'power3.out' });
      Object.keys(to).forEach(function (k) { if (k !== 'ease' && !(k in from)) delete to[k]; });
      if (!('clipPath' in from)) { delete to.clipPath; }
      var tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 92%', end: 'top 50%', scrub: .6 } });
      tl.fromTo(el, from, to, 0);
      tl.from(spans, { yPercent: 115, rotateZ: 4, stagger: .07, ease: 'power3.out' }, .08);
      tl.from($('.s-p', card), { y: 24, opacity: 0, ease: 'power2.out' }, .28);
    });

    var tiles = $$('.b-tile'), front = $('#bfront'), flip2 = $('#bflip'), cap = $('#bcap'), shadow = $('#bshadow');
    var rnd = function (n) { var s = Math.sin(n * 91.7) * 10000; return s - Math.floor(s); };
    var vw = innerWidth, vh = innerHeight;
    var tl = gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: { trigger: board, start: 'top top', end: '+=2600', pin: '#pin', scrub: 1, anticipatePin: 1, onUpdate: function (self) {
      var p = self.progress, on = p > .6;
      cap.textContent = p < .06 ? 'Sixteen cards, one board' : p < .5 ? 'The cards fall into place' : p < .6 ? 'One board' : p < .86 ? 'Turning it over' : 'From angles to alphabets';
      turn.setAttribute('aria-pressed', on); turn.textContent = on ? 'Turn the board back' : 'Turn the board over';
    } } });
    mobileBoardST = tl.scrollTrigger;
    tl.from(tiles, {
      x: function (i) { return (rnd(i + 1) - .5) * vw * .9; }, y: function (i) { return (rnd(i + 40) - .5) * vh * .7; },
      z: function (i) { return -500 - rnd(i + 80) * 700; }, rotateY: function (i) { return (rnd(i + 3) - .5) * 200; }, rotateX: function (i) { return (rnd(i + 9) - .5) * 140; }, rotateZ: function (i) { return (rnd(i + 17) - .5) * 70; },
      scale: .4, opacity: 0, duration: 2.2, stagger: { each: .26, from: 'start' }, ease: 'power3.out'
    }, 0);
    tl.fromTo(front, { gap: 10 }, { gap: 0, duration: 1.2, ease: 'power2.inOut' }, 5.2);
    tl.to({}, { duration: 1.6 }, 6.4);
    tl.to(flip2, { rotateY: 180, duration: 2.6, ease: 'power2.inOut' }, 8);
    tl.to(flip2, { keyframes: [{ z: 120, duration: 1.3, ease: 'power1.out' }, { z: 0, duration: 1.3, ease: 'power1.in' }] }, 8);
    tl.to(shadow, { scaleX: .55, opacity: .35, duration: 1.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 8);
    tl.set(front, { visibility: 'hidden' }, 9.3);
    tl.to({}, { duration: 2 }, 10.6);
    return function () { mobileBoardST = null; board.classList.remove('p07-pinmode'); gsap.set([front, flip2, shadow], { clearProps: 'all' }); };
  });

  // docs: scroll-triggered reveals and the grid line drawing itself
  mm.add('(prefers-reduced-motion: no-preference)', function () {
    $$('.d-fig, .d-copy, .d-lead, .d-wm').forEach(function (el) {
      gsap.from(el, { clipPath: 'inset(0 0 100% 0)', y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, clearProps: 'clipPath,opacity,y' });
    });
    $$('#gridDraw path').forEach(function (p) { p.setAttribute('pathLength', 1); });
    gsap.fromTo('#gridDraw path', { '--dd': 1 }, { '--dd': 0, ease: 'none', stagger: .2, scrollTrigger: { trigger: '#gridDraw', start: 'top 85%', end: 'bottom 40%', scrub: true } });
  });
})();
