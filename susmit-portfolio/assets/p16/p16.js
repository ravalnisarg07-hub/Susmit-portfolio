/* Project 16 — Website Development (Nephurocare). Watermark: Nisarg Raval */
(function () {
  'use strict';
  if (!window.SC.motion) return;           // reduced motion: the page stays as a plain, fully readable layout
  var S = window.SSV;
  var $ = function (id) { return document.getElementById(id); };
  var all = gsap.utils.toArray;

  /* hero entrance, then the browser window lies back and stands up as you scroll */
  gsap.from('.p16-herocopy > *', { y: 36, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' });
  gsap.from('.p16-rings circle', { scale: 0.6, opacity: 0, duration: 1.8, stagger: 0.15, ease: 'power2.out' });
  gsap.from('.p16-stage', { y: 130, opacity: 0, duration: 1.3, delay: 0.35, ease: 'power3.out' });
  gsap.from('.p16-float', { opacity: 0, scale: 0.6, duration: 0.8, delay: 1.2, stagger: 0.18, ease: 'back.out(1.8)', clearProps: 'scale' });
  gsap.fromTo('.p16-herowin', { rotateX: 20, scale: 0.94, transformOrigin: '50% 100%' }, { rotateX: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '.p16-stage', start: 'top 85%', end: 'top 15%', scrub: 0.4 } });
  gsap.to('.p16-f1', { y: -70, ease: 'none', scrollTrigger: { trigger: '.p16-hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.p16-f2', { y: -130, ease: 'none', scrollTrigger: { trigger: '.p16-hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.p16-sun', { yPercent: -22, ease: 'none', scrollTrigger: { trigger: '.p16-hero', start: 'top top', end: 'bottom top', scrub: true } });

  all('.p16-title').forEach(function (h) {
    gsap.from(h.children, { y: 34, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 85%' } });
  });
  gsap.from('.p16-card', { y: 60, rotateX: -18, opacity: 0, duration: 0.9, stagger: 0.14, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.p16-idgrid', start: 'top 82%' } });
  gsap.from('.p16-colours li', { y: 30, opacity: 0, stagger: 0.08, duration: 0.5, scrollTrigger: { trigger: '.p16-colours', start: 'top 85%' } });

  /* walkthrough: one camera glides between five regions of the same screen */
  var view = $('view'), cam = $('cam'), ring = $('ring'), steps = all('.p16-step');
  var W = 1500, H = 722, current = -1, progress = 0;
  function region(i) {
    var s = steps[i];
    return ((view.clientWidth < 600 && s.getAttribute('data-rect-narrow')) || s.getAttribute('data-rect')).split(',').map(Number);
  }
  function shot(i) {                        // camera position (in view pixels) that frames region i
    var r = region(i), vw = view.clientWidth, vh = view.clientHeight, k = vw / W;   // k: screen pixels to view pixels at zoom 1
    var z = i ? Math.min(vw < 600 ? 3.4 : 2.2, 0.9 * Math.min(vw / (r[2] * k), vh / (r[3] * k))) : 1;
    function axis(size, full, centre) { return full * z <= size ? (size - full * z) / 2 : S.clamp(size / 2 - centre * z, size - full * z, 0); }
    return { z: z, x: axis(vw, W * k, (r[0] + r[2] / 2) * k), y: axis(vh, H * k, (r[1] + r[3] / 2) * k), r: r, o: i ? 1 : 0 };
  }
  function draw() {
    var pos = progress * (steps.length - 1), i = Math.min(Math.floor(pos), steps.length - 2);
    var t = S.clamp((pos - i - 0.22) / 0.56, 0, 1); t = t * t * (3 - 2 * t);     // hold, glide, hold
    var a = shot(i), b = shot(i + 1), L = S.lerp;
    var z = L(a.z, b.z, t);
    cam.style.transform = 'translate(' + L(a.x, b.x, t).toFixed(1) + 'px,' + L(a.y, b.y, t).toFixed(1) + 'px) scale(' + z.toFixed(4) + ')';
    var from = a.o ? a.r : b.r;             // the outline does not sweep in from the full screen, it just fades up
    ring.style.left = L(from[0], b.r[0], t) / W * 100 + '%'; ring.style.top = L(from[1], b.r[1], t) / H * 100 + '%';
    ring.style.width = L(from[2], b.r[2], t) / W * 100 + '%'; ring.style.height = L(from[3], b.r[3], t) / H * 100 + '%';
    ring.style.opacity = L(a.o, b.o, t) * (1 - 0.9 * Math.sin(Math.PI * t));     // fades while the camera is moving
    ring.style.borderWidth = (2 / z) + 'px';
    var on = Math.round(pos);
    if (on !== current) { steps.forEach(function (s, k) { s.classList.toggle('on', k === on); if (k === on) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current'); }); current = on; }
  }
  var walk = ScrollTrigger.create({ trigger: '#walk', start: 'top top', end: 'bottom bottom', onUpdate: function (st) { progress = st.progress; draw(); }, onRefresh: function (st) { progress = st.progress; draw(); } });
  steps.forEach(function (s, i) {
    s.querySelector('button').addEventListener('click', function () {
      window.scrollTo({ top: walk.start + (walk.end - walk.start) * i / (steps.length - 1) + 1, behavior: 'smooth' });
    });
  });
  draw();

  /* layered view: starts as the flat screen, then each piece lifts out to its own depth */
  var stack = $('stack'), layers = all('.p16-layer'), base = stack.querySelector('.p16-base');
  function lift(p) {
    var e = S.clamp((p - 0.08) / 0.62, 0, 1); e = e * e * (3 - 2 * e);
    var k = stack.clientWidth / 1000, narrow = window.innerWidth < 700 ? 0.55 : 1;
    stack.style.transform = 'rotateX(' + (e * 40).toFixed(2) + 'deg) rotateZ(' + (e * -14).toFixed(2) + 'deg) scale(' + (1 - e * 0.1) + ')';
    base.style.opacity = 1 - e * 0.8;
    layers.forEach(function (l) {
      l.style.opacity = S.clamp(e * 8, 0, 1);
      l.style.transform = 'translate3d(' + (l.dataset.x * e * 7 * k * narrow).toFixed(1) + 'px,' + (l.dataset.y * e * 4 * k).toFixed(1) + 'px,' + (l.dataset.z * e * k).toFixed(1) + 'px)';
    });
  }
  ScrollTrigger.create({ trigger: '#layers', start: 'top top', end: 'bottom bottom', onUpdate: function (st) { lift(st.progress); }, onRefresh: function (st) { lift(st.progress); } });
  lift(0);

  gsap.fromTo('.p16-finalframe .p16-win', { rotateX: 24, y: 90, scale: 0.9 }, { rotateX: 0, y: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '.p16-finalframe', start: 'top 95%', end: 'top 30%', scrub: 0.4 } });

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
