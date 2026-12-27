/* Project 12 — Poster Design. Watermark: Nisarg Raval */
(function () {
  'use strict';
  var S = window.SSV, motion = window.SC.motion;
  var $ = function (id) { return document.getElementById(id); };

  var range = $('range'), wipe = $('wipe');
  function split() { wipe.style.setProperty('--p', range.value + '%'); }
  range.addEventListener('input', split); split();

  /* composition spotlight: follows the step being read (also without motion, on hover/tap) */
  var lamp = $('lamp'), items = [].slice.call($('marks').children), current = -1;
  function light(i) {
    if (i === current) return;
    current = i;
    var b = items[i].dataset.box.split(',');
    lamp.style.display = 'block';
    lamp.style.left = b[0] + '%'; lamp.style.top = b[1] + '%'; lamp.style.width = b[2] + '%'; lamp.style.height = b[3] + '%';
    items.forEach(function (li, k) { li.classList.toggle('on', k === i); });
  }
  items.forEach(function (li, i) { li.addEventListener('pointerenter', function () { light(i); }); li.addEventListener('click', function () { light(i); }); });

  if (!motion) return;

  /* typography entrance: the two words rise letter by letter */
  var letters = [];
  [].forEach.call(document.querySelectorAll('.p12 h1 span'), function (word) {
    var t = word.textContent; word.textContent = ''; word.setAttribute('aria-hidden', 'true');
    t.split('').forEach(function (c) { var s = document.createElement('i'); s.textContent = c; s.style.cssText = 'display:inline-block;font-style:normal'; word.appendChild(s); letters.push(s); });
  });
  $('h1').setAttribute('aria-label', 'Poster Design');
  gsap.from(letters, { yPercent: 110, rotateX: -100, opacity: 0, transformPerspective: 700, duration: 0.9, stagger: 0.05, ease: 'back.out(1.6)' });
  gsap.from('.p12-heroposter', { rotateY: 65, z: -700, y: 120, opacity: 0, transformPerspective: 1500, duration: 1.7, ease: 'power3.out' });
  gsap.utils.toArray('.p12-bgtype span').forEach(function (s, i) {
    gsap.to(s, { xPercent: i % 2 ? 14 : -14, ease: 'none', scrollTrigger: { trigger: '.p12-hero', start: 'top top', end: 'bottom top', scrub: true } });
  });

  gsap.utils.toArray('.p12-head').forEach(function (h) {
    gsap.from(h.children, { y: 70, opacity: 0, skewY: 5, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 82%' } });
  });
  gsap.utils.toArray('.p12-art').forEach(function (a, i) {
    gsap.fromTo(a, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', ease: 'none', scrollTrigger: { trigger: a, start: 'top 90%', end: 'top 35%', scrub: 0.4 } });
    gsap.fromTo(a.querySelector('img'), { rotateY: i ? -28 : 28, scale: 1.18 }, { rotateY: 0, scale: 1, transformPerspective: 1600, ease: 'none', scrollTrigger: { trigger: a, start: 'top bottom', end: 'top 20%', scrub: true } });
  });
  /* the wipe opens itself once as it arrives */
  gsap.fromTo(range, { value: 92 }, { value: 50, duration: 1.4, ease: 'power2.inOut', onUpdate: split, scrollTrigger: { trigger: wipe, start: 'top 65%' } });
  gsap.from('.p12-pal li', { scaleY: 0, transformOrigin: 'bottom', stagger: 0.06, duration: 0.6, scrollTrigger: { trigger: '.p12-colour', start: 'top 75%' } });
  gsap.from('.p12-wall figure', { y: 140, rotateX: -35, opacity: 0, stagger: 0.18, duration: 1, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.p12-wall', start: 'top 80%' } });
  gsap.fromTo('.p12-fan img', { rotate: 0, yPercent: 40, xPercent: -50 }, { rotate: function (i) { return [-13, 13, 0][i]; }, yPercent: 0, xPercent: -50, ease: 'none', scrollTrigger: { trigger: '.p12-close', start: 'top 90%', end: 'top 25%', scrub: 0.5 } });

  /* layers lift off the sheet as you scroll */
  var layers = gsap.utils.toArray('.p12-layer'), stack = $('stack');
  function explode(p) {
    var e = S.clamp(p / 0.75, 0, 1), k = innerWidth < 861 ? 0.55 : 1;
    stack.style.transform = 'rotateY(' + (-32 * e) + 'deg) rotateX(' + (12 * e) + 'deg)';
    layers.forEach(function (l) { l.style.transform = 'translateZ(' + (e * l.dataset.z * k).toFixed(1) + 'px)'; l.style.opacity = e > 0.01 ? 1 : 0; });
  }
  ScrollTrigger.create({ trigger: '#layers', start: 'top top', end: 'bottom bottom', onUpdate: function (st) { explode(st.progress); }, onRefresh: function (st) { explode(st.progress); } });
  explode(0);

  /* wide screens pin the breakdown; phones keep a sticky-free, tap-to-light list */
  var mm = gsap.matchMedia();
  mm.add('(min-width: 861px) and (min-height: 600px)', function () {
    var sec = $('break'), pin = sec.firstElementChild, art = pin.firstElementChild;
    sec.style.height = '420vh';
    pin.style.cssText = 'position:sticky;top:0;height:100vh;overflow:hidden;align-items:center;padding-top:20px;padding-bottom:20px';
    $('frame').style.maxWidth = 'min(460px, calc((100vh - 60px) * .705))';
    items.forEach(function (li) { li.querySelector('p').style.display = 'none'; });
    function step(p) {
      var i = Math.min(items.length - 1, Math.floor(p * items.length));
      light(i);
      items.forEach(function (li, k) { li.querySelector('p').style.display = k === i ? 'block' : 'none'; li.style.opacity = k === i ? 1 : 0.45; li.style.padding = '8px 0'; li.querySelector('h3').style.fontSize = '16px'; });
    }
    var st = ScrollTrigger.create({ trigger: sec, start: 'top top', end: 'bottom bottom', onUpdate: function (s) { step(s.progress); }, onRefresh: function (s) { step(s.progress); } });
    step(0); ScrollTrigger.refresh();
    return function () {
      st.kill(); sec.style.height = ''; pin.style.cssText = ''; art.style.cssText = ''; $('frame').style.maxWidth = '';
      items.forEach(function (li) { li.style.cssText = ''; li.querySelector('p').style.display = ''; li.querySelector('h3').style.fontSize = ''; });
    };
  });
  mm.add('(max-width: 860px)', function () {
    var frame = $('frame'), box = frame.parentNode;
    box.style.cssText = 'position:sticky;top:0;z-index:3;background:#f4e9d2;padding:8px 0';
    frame.style.maxWidth = 'calc(46svh * .705)';
    var sts = items.map(function (li, i) { return ScrollTrigger.create({ trigger: li, start: 'top 75%', end: 'bottom 75%', onEnter: function () { light(i); }, onEnterBack: function () { light(i); } }); });
    return function () { sts.forEach(function (s) { s.kill(); }); box.style.cssText = ''; frame.style.maxWidth = ''; };
  });
})();
