/* Project 17 — Product Photography */
(function () {
  'use strict';
  var S = window.SSV;
  var dots = [], n = window.IX.low ? 22 : 55;
  for (var i = 0; i < n; i++) dots.push({ x: Math.random(), y: Math.random(), z: Math.random(), p: Math.random() * 6.28 });
  window.IX.canvas('ixbg', function (c, W, H, t, sc) {
    dots.forEach(function (d) {
      var y = (((d.y - t * 0.008 * (0.3 + d.z) - sc * 0.00012 * d.z) % 1) + 1) % 1 * H, x = d.x * W + Math.sin(t * 0.2 + d.p) * 30 * d.z;
      var a = 0.12 + 0.4 * Math.abs(Math.sin(t * 0.6 + d.p)) * d.z;
      c.fillStyle = 'rgba(232,200,150,' + a.toFixed(3) + ')'; c.beginPath(); c.arc(x, y, 0.6 + d.z * 1.8, 0, 6.29); c.fill();
      if (d.z > 0.85) { c.fillStyle = 'rgba(232,200,150,' + (a * 0.09).toFixed(3) + ')'; c.beginPath(); c.arc(x, y, 18 * d.z, 0, 6.29); c.fill(); }
    });
  });
  if (!window.IX.motion) return;

  /* hero: mask reveal, then a slow camera push as the page scrolls */
  gsap.from('.p17-copy > *:not(h1)', { y: 36, opacity: 0, duration: 0.9, stagger: 0.12, delay: 0.25, ease: 'power3.out' });
  gsap.fromTo('.p17-frame', { clipPath: 'inset(50% 0% 50% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power4.inOut', clearProps: 'clipPath' });
  gsap.from('.p17-side img', { opacity: 0, scale: 0.7, duration: 1.2, delay: 0.7, stagger: 0.2, ease: 'power3.out', clearProps: 'scale,opacity' });
  gsap.fromTo('.p17-frame img', { scale: 1 }, { scale: 1.22, transformOrigin: '50% 35%', ease: 'none', scrollTrigger: { trigger: '.p17-hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.p17-a', { yPercent: -35, ease: 'none', scrollTrigger: { trigger: '.p17-hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.p17-b', { yPercent: 40, ease: 'none', scrollTrigger: { trigger: '.p17-hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* campaign: a pinned three-sheet carousel turned by scrolling */
  var cards = gsap.utils.toArray('.p17-deck li');
  function deck(p) {
    var pos = S.clamp((p - 0.08) / 0.84, 0, 1) * (cards.length - 1), i = Math.floor(pos), f = S.clamp((pos - i - 0.2) / 0.6, 0, 1);
    pos = i + f * f * (3 - 2 * f);                       // hold, turn, hold
    var gap = window.innerWidth < 700 ? 82 : 88;
    cards.forEach(function (c, k) {
      var o = k - pos, a = Math.abs(o);
      c.style.transform = 'translate3d(' + (o * gap).toFixed(2) + '%,0,' + (-a * 280).toFixed(1) + 'px) rotateY(' + (-o * 34).toFixed(2) + 'deg)';
      c.style.opacity = S.clamp(1 - a * 0.42, 0, 1); c.style.zIndex = String(10 - Math.round(a * 3));
    });
  }
  ScrollTrigger.create({ trigger: '.p17-campaign', start: 'top top', end: 'bottom bottom', onUpdate: function (st) { deck(st.progress); }, onRefresh: function (st) { deck(st.progress); } });
  deck(0);

  /* advertising: the hoarding swings square to the viewer, the street scene grows into place */
  gsap.fromTo('.p17-board > div', { rotateY: -28, rotateX: 8, scale: 0.82 }, { rotateY: 0, rotateX: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '.p17-board', start: 'top 95%', end: 'top 20%', scrub: 0.4 } });
  gsap.fromTo('.p17-street .s-scene', { scale: 0.8, rotateY: -20 }, { scale: 1, rotateY: 0, ease: 'none', scrollTrigger: { trigger: '.p17-street', start: 'top 95%', end: 'top 30%', scrub: 0.4 } });
  gsap.fromTo('.p17-street .s-art', { x: -60, rotateY: 30 }, { x: 0, rotateY: 8, ease: 'none', scrollTrigger: { trigger: '.p17-street', start: 'top 95%', end: 'top 30%', scrub: 0.4 } });

  /* finale: the two hands reach in and settle into the original composition */
  var st = { trigger: '.p17-hands', start: 'top 90%', end: 'center 52%', scrub: 0.5 };
  gsap.fromTo('.p17-hands .h-pink', { xPercent: 80 }, { xPercent: 0, ease: 'power1.out', scrollTrigger: st });
  gsap.fromTo('.p17-hands .h-blue', { xPercent: -80 }, { xPercent: 0, ease: 'power1.out', scrollTrigger: st });
})();
