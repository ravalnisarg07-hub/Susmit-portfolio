/* Project 09 — 3D Brand Identity Gallery. Watermark: Nisarg Raval */
(function () {
  'use strict';
  var S = window.SSV, motion = window.SC.motion;

  /* presentation switchers (work with or without motion) */
  [].forEach.call(document.querySelectorAll('.p09-switch'), function (sw) {
    var tabs = [].slice.call(sw.querySelectorAll('[role=tab]')), views = [].slice.call(sw.querySelectorAll('[role=tabpanel]')), at = 0;
    function show(i) {
      i = (i + tabs.length) % tabs.length;
      if (i === at) return;
      var dir = i > at ? 1 : -1, out = views[at], inn = views[i];
      tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
      at = i;
      if (!motion) { out.classList.remove('on'); inn.classList.add('on'); return; }
      views.forEach(function (v) { gsap.killTweensOf(v); if (v !== out && v !== inn) { v.classList.remove('on'); gsap.set(v, { clearProps: 'all' }); } });
      inn.classList.add('on');
      gsap.fromTo(out, { rotateY: 0, z: 0, opacity: 1 }, { rotateY: -70 * dir, z: -260, opacity: 0, duration: 0.55, ease: 'power2.in', onComplete: function () { out.classList.remove('on'); gsap.set(out, { clearProps: 'all' }); } });
      gsap.fromTo(inn, { rotateY: 75 * dir, z: -300, opacity: 0 }, { rotateY: 0, z: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: 'power3.out', clearProps: 'transform,opacity' });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(i); });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); show(at + d); tabs[at].focus(); }
      });
    });
  });

  if (!motion) return;
  var $ = function (id) { return document.getElementById(id); };
  var hero = $('hero'), logo = $('logo3d');

  /* cinematic entrance: the mark swings out of the dark, then light runs across it */
  gsap.set(logo, { transformPerspective: 1300 });
  gsap.from('.p09-podium', { z: -900, rotateY: -115, rotateX: 18, opacity: 0, duration: 2, ease: 'power3.out', transformPerspective: 1300 });
  gsap.from('.p09-reflect', { opacity: 0, duration: 1, delay: 1.3 });
  gsap.fromTo(logo, { '--sheen': '130%' }, { '--sheen': '-30%', duration: 1.5, delay: 1.2, ease: 'power1.inOut' });
  gsap.from('.p09-herocopy > *', { y: 40, opacity: 0, duration: 1, delay: 0.5, stagger: 0.12, ease: 'power3.out' });

  if (!S.touch) {
    var rx = gsap.quickTo(logo, 'rotationX', { duration: 0.7 }), ry = gsap.quickTo(logo, 'rotationY', { duration: 0.7 });
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      ry((x - 0.6) * 34); rx((0.5 - y) * 18);
      hero.style.setProperty('--lx', (x * 100).toFixed(0) + '%'); hero.style.setProperty('--ly', (y * 100).toFixed(0) + '%');
      logo.style.setProperty('--sheen', (130 - x * 160).toFixed(0) + '%');
    });
    hero.addEventListener('pointerleave', function () { rx(0); ry(0); });
  }
  gsap.to('.p09-podium', { yPercent: 18, scale: 0.82, ease: 'none', immediateRender: false, scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });

  /* construction of the mark: four plates revolve through one stage as you scroll */
  var steps = [].slice.call(document.querySelectorAll('.p09-step')), rail = $('rail');
  function build(p) {
    var pos = p * (steps.length - 1);
    steps.forEach(function (li, i) {
      var d = i - pos, a = Math.abs(d), hold = a < 0.3 ? 0 : (a - 0.3) / 0.7 * (d < 0 ? -1 : 1);
      var plate = li.firstElementChild;
      li.style.visibility = a < 0.85 ? 'visible' : 'hidden';
      li.style.opacity = S.clamp(1 - Math.abs(hold) * 3, 0, 1).toFixed(3);
      li.style.zIndex = 10 - Math.round(a * 5);
      plate.style.transform = 'translate3d(' + (hold * 40).toFixed(1) + '%,0,' + (-Math.abs(hold) * 500).toFixed(0) + 'px) rotateY(' + (hold * 80 - 6).toFixed(1) + 'deg)';
      li.lastElementChild.style.transform = 'translateY(' + (hold * 90).toFixed(1) + 'px)';
    });
    rail.style.transform = 'scaleX(' + p + ')';
  }
  ScrollTrigger.create({ trigger: '#build', start: 'top top', end: 'bottom bottom', onUpdate: function (st) { build(st.progress); }, onRefresh: function (st) { build(st.progress); } });
  build(0);

  [].forEach.call(document.querySelectorAll('.p09-head'), function (h) {
    gsap.from(h.children, { y: 60, rotateX: -50, opacity: 0, transformPerspective: 900, stagger: 0.12, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 80%' } });
  });
  [].forEach.call(document.querySelectorAll('.p09-board, .p09-switch'), function (el) {
    gsap.fromTo(el, { rotateX: 32, y: 80, scale: 0.9, transformPerspective: 1500 }, { rotateX: 0, y: 0, scale: 1, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 50%', scrub: 0.6 } });
  });
  /* the wordmark is written on from left to right */
  gsap.fromTo('.p09-card img', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: { trigger: '#write', start: 'top 80%', end: 'top 25%', scrub: 0.4 } });
  gsap.fromTo('.p09-card', { rotateX: 28, rotateY: -14 }, { rotateX: 0, rotateY: 0, ease: 'none', scrollTrigger: { trigger: '#write', start: 'top bottom', end: 'top 30%', scrub: true } });
  gsap.from('.p09-process li', { x: 80, opacity: 0, stagger: 0.15, duration: 0.7, scrollTrigger: { trigger: '.p09-process', start: 'top 80%' } });
})();
