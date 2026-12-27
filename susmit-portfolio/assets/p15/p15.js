/* Project 15 — T-Shirt Design. Watermark: Nisarg Raval */
(function () {
  'use strict';
  var motion = window.SC.motion;
  var all$ = function (sel) { return [].slice.call(document.querySelectorAll(sel)); };

  /* choose a word, find it on the symbol: works with or without animation */
  var ring = document.getElementById('ring'), chips = all$('#chips button');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var was = c.getAttribute('aria-pressed') === 'true';
      chips.forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
      if (was) { ring.classList.remove('on'); return; }
      c.setAttribute('aria-pressed', 'true');
      var b = c.getAttribute('data-box').split(',');
      ring.style.left = b[0] + '%'; ring.style.top = b[1] + '%'; ring.style.width = b[2] + '%'; ring.style.height = b[3] + '%';
      ring.classList.add('on');
      /* on a phone the list sits below the artwork, so bring the artwork back into view */
      var r = ring.parentNode.getBoundingClientRect();
      if (r.top < 0 && window.innerWidth <= 860) ring.parentNode.scrollIntoView({ block: 'nearest', behavior: motion ? 'smooth' : 'auto' });
    });
  });

  if (!motion) return;

  gsap.from('.p15 h1 span', { y: 90, opacity: 0, skewY: 7, duration: 1, stagger: 0.14, delay: 0.15, ease: 'power4.out' });
  gsap.from('.p15-herocopy > :not(h1)', { y: 30, opacity: 0, duration: 0.8, stagger: 0.12, delay: 0.5 });
  gsap.from('.p15-rack', { rotationY: -75, z: -500, opacity: 0, transformPerspective: 1200, duration: 1.6, delay: 0.3, ease: 'power3.out' });
  var out = { trigger: '.p15-hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.p15-rig img', { yPercent: 14, rotation: -5, ease: 'none', scrollTrigger: out });
  gsap.fromTo('.p15-hero > .p15-ghost', { xPercent: 6 }, { xPercent: -14, ease: 'none', scrollTrigger: out });
  gsap.fromTo('.p15-final > .p15-ghost', { xPercent: -18 }, { xPercent: 18, ease: 'none', scrollTrigger: { trigger: '.p15-final', start: 'top bottom', end: 'bottom top', scrub: true } });

  var mm = gsap.matchMedia();
  mm.add('(min-width: 861px) and (min-height: 560px)', function () {
    document.body.classList.add('pin');
    var forms = all$('.p15-form'), fill = document.querySelector('.p15-meter i');
    function show(p) {
      var n = Math.min(forms.length - 1, Math.floor(p * forms.length));
      forms.forEach(function (f, i) { f.classList.toggle('on', i === n); f.classList.toggle('past', i < n); });
      fill.style.transform = 'scaleX(' + p.toFixed(3) + ')';
    }
    var st = ScrollTrigger.create({ trigger: '#turn', start: 'top top', end: 'bottom bottom', onUpdate: function (s) { show(s.progress); }, onRefresh: function (s) { show(s.progress); } });
    show(st.progress);
    return function () { document.body.classList.remove('pin'); forms.forEach(function (f, i) { f.classList.toggle('on', i === 0); f.classList.remove('past'); }); fill.removeAttribute('style'); };
  });
  mm.add('(max-width: 860px), (max-height: 559px)', function () {
    all$('.p15-form figure').forEach(function (f) {
      gsap.from(f, { rotationX: 40, scale: 0.8, opacity: 0, transformPerspective: 900, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: f, start: 'top 85%' } });
    });
  });

  all$('.p15-title').forEach(function (h) {
    gsap.from(h.children, { y: 44, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 85%' } });
  });
  gsap.from('.p15-specimen', { rotationY: 40, x: -60, opacity: 0, transformPerspective: 1100, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.p15-anatomy', start: 'top 80%' } });
  gsap.from('.p15-chips li', { y: 22, opacity: 0, stagger: 0.05, duration: 0.5, scrollTrigger: { trigger: '.p15-chips', start: 'top 85%' } });
  gsap.fromTo('.p15-sheet', { y: 110, rotation: 9 }, { y: -20, rotation: -1.6, ease: 'none', scrollTrigger: { trigger: '.p15-paper', start: 'top bottom', end: 'bottom 40%', scrub: true } });
  gsap.from('.p15-step', { rotationY: -70, x: -40, opacity: 0, transformOrigin: '0 50%', stagger: 0.28, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.p15-steps', start: 'top 80%' } });
  gsap.fromTo('.p15-product', { scale: 0.62, rotationY: -38, transformPerspective: 1200 }, { scale: 1, rotationY: 0, ease: 'none', scrollTrigger: { trigger: '.p15-product', start: 'top bottom', end: 'center 52%', scrub: 0.5 } });
  gsap.from('.p15-board', { y: 70, opacity: 0, duration: 1, scrollTrigger: { trigger: '.p15-board', start: 'top 90%' } });
  addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
