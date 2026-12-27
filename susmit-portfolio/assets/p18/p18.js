/* Project 18 — Sustainable Mobile Cover */
(function () {
  'use strict';
  var S = window.SSV;
  if (!window.IX.motion) return;
  gsap.from('.p18-copy > *:not(h1)', { y: 34, opacity: 0, duration: 0.9, stagger: 0.12, delay: 0.2, ease: 'power3.out' });
  gsap.fromTo('.p18-product', { clipPath: 'circle(0% at 50% 50%)', scale: 0.8 }, { clipPath: 'circle(75% at 50% 50%)', scale: 1, duration: 1.6, ease: 'power3.inOut', clearProps: 'clipPath' });
  gsap.to('.p18-product', { rotate: 14, rotateY: -22, y: 90, ease: 'none', scrollTrigger: { trigger: '.p18-hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.p18-halo', { scale: 1.3, opacity: 0.3, ease: 'none', scrollTrigger: { trigger: '.p18-hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.p18-leaves', { yPercent: -9, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

  /* details: one camera moving between parts of the same photograph */
  var cam = document.getElementById('cam'), steps = gsap.utils.toArray('.p18-steps li'), p = 0, current = -1;
  function shot(i) {
    var r = steps[i].getAttribute('data-r').split(',').map(Number);
    var z = i ? Math.min(2.6, 0.95 * Math.min(1 / r[2], 1 / r[3])) : 1;
    var cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2;
    return { z: z, x: (0.5 - cx) * z * 100 * 0.9, y: (0.5 - cy) * z * 100 };   // 0.9 = picture width / frame width
  }
  function draw() {
    var pos = p * (steps.length - 1), i = Math.min(Math.floor(pos), steps.length - 2), t = S.clamp((pos - i - 0.2) / 0.6, 0, 1);
    t = t * t * (3 - 2 * t);
    var a = shot(i), b = shot(i + 1), L = S.lerp;
    cam.style.transform = 'translate(' + L(a.x, b.x, t).toFixed(2) + '%,' + L(a.y, b.y, t).toFixed(2) + '%) scale(' + L(a.z, b.z, t).toFixed(3) + ')';
    var on = Math.round(pos);
    if (on !== current) { current = on; steps.forEach(function (s, k) { s.classList.toggle('on', k === on); }); }
  }
  ScrollTrigger.create({ trigger: '.p18-details', start: 'top top', end: 'bottom bottom', onUpdate: function (st) { p = st.progress; draw(); }, onRefresh: function (st) { p = st.progress; draw(); } });
  draw();
  gsap.fromTo('.p18-float', { scale: 0.82, rotateX: 18 }, { scale: 1, rotateX: 0, ease: 'none', scrollTrigger: { trigger: '.p18-final', start: 'top 90%', end: 'top 15%', scrub: 0.5 } });
})();
