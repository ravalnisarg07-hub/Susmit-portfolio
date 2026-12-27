/* Shared motion for project pages 17-19. Needs ssv-core.js and showcase.js; gsap + ScrollTrigger are optional. */
(function () {
  'use strict';
  var S = window.SSV, motion = window.SC && window.SC.motion, root = document.documentElement;
  var low = S.touch || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  if (low) root.classList.add('ix-low');
  var IX = window.IX = { low: low, motion: motion };

  /* lightweight animated canvas background: draw(ctx, width, height, seconds, scrollY) at about 30 fps */
  IX.canvas = function (id, draw) {
    var cv = document.getElementById(id); if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d'), W = 0, H = 0, last = 0;
    function size() {
      var d = S.dpr(low ? 1 : 1.5); W = window.innerWidth; H = window.innerHeight;
      cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      ctx.clearRect(0, 0, W, H); draw(ctx, W, H, last / 1000, window.scrollY);
    }
    size(); window.addEventListener('resize', size);
    if (S.reduced) return;
    S.loop(null, function (now) {
      if (now - last < 32) return; last = now;
      ctx.clearRect(0, 0, W, H); draw(ctx, W, H, now / 1000, window.scrollY);
    });
  };

  /* the viewer grows out of whichever picture was chosen */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-zoom]'); if (!b) return;
    var r = b.getBoundingClientRect();
    root.style.setProperty('--ox', ((r.left + r.width / 2) / window.innerWidth * 100).toFixed(1) + '%');
    root.style.setProperty('--oy', ((r.top + r.height / 2) / window.innerHeight * 100).toFixed(1) + '%');
  }, true);

  if (!motion) return;
  var all = gsap.utils.toArray;

  /* staggered typography: split headings into words (the full text stays readable to screen readers) */
  all('[data-words]').forEach(function (h) {
    h.setAttribute('aria-label', h.textContent.trim());
    var words = h.textContent.trim().split(/\s+/);
    h.textContent = '';
    words.forEach(function (w, i) {
      var s = document.createElement('span'); s.className = 'ix-word'; s.textContent = w; s.setAttribute('aria-hidden', 'true');
      h.appendChild(s); if (i < words.length - 1) h.appendChild(document.createTextNode(' '));
    });
    gsap.from(h.children, { yPercent: 60, rotateX: -70, opacity: 0, transformPerspective: 700, transformOrigin: '50% 100%', duration: 1, stagger: 0.1, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: h, start: 'top 90%', once: true } });
  });
  /* mask reveals */
  all('[data-reveal]').forEach(function (el) {
    var side = el.getAttribute('data-reveal');
    var from = side === 'left' ? 'inset(0% 100% 0% 0%)' : side === 'right' ? 'inset(0% 0% 0% 100%)' : 'inset(100% 0% 0% 0%)';
    gsap.fromTo(el, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power3.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: el.parentNode, start: 'top 85%', once: true } });
  });
  /* perspective entrances, staggered within a group */
  all('[data-enter]').forEach(function (group) {
    gsap.from(group.children, { y: 90, rotateX: -16, rotateY: function (i) { return i % 2 ? -14 : 14; }, opacity: 0, transformPerspective: 1100, duration: 1.1, stagger: 0.12, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: group, start: 'top 86%', once: true } });
  });
  /* depth: larger numbers travel further and read as nearer */
  all('[data-depth]').forEach(function (el) {
    var d = parseFloat(el.getAttribute('data-depth')) * (window.innerWidth < 700 ? 0.4 : 1);
    gsap.fromTo(el, { y: d }, { y: -d, ease: 'none', scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  /* gentle cursor following */
  if (!S.touch) {
    var follow = all('[data-mouse]').map(function (el) {
      var k = parseFloat(el.getAttribute('data-mouse'));
      return { k: k, x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }), y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }) };
    });
    window.addEventListener('pointermove', function (e) {
      var x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
      follow.forEach(function (f) { f.x(x * f.k); f.y(y * f.k); });
    }, { passive: true });
  }
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
