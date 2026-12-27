/* Project 19 — History */
(function () {
  'use strict';
  var S = window.SSV, low = window.IX.low;
  var bits = [], n = low ? 20 : 48;
  for (var i = 0; i < n; i++) bits.push({ x: Math.random(), y: Math.random(), z: Math.random(), p: Math.random() * 6.28, k: i % 4 });
  /* atmosphere: perspective floor grid, editorial column lines, drifting geometry, a slow beam of light */
  window.IX.canvas('ixbg', function (c, W, H, t, sc) {
    var hz = H * 0.56, x, y, i;
    c.lineWidth = 1;
    c.strokeStyle = 'rgba(130,160,255,.07)';
    for (i = 1; i < 8; i++) { x = W * i / 8; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, hz); c.stroke(); }
    var off = (t * 0.12 + sc * 0.0012) % 1;
    for (i = 0; i < 14; i++) {
      var d = (i + off) / 14; y = hz + (H - hz) * d * d;
      c.strokeStyle = 'rgba(130,160,255,' + (0.26 * d).toFixed(3) + ')'; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
    }
    c.strokeStyle = 'rgba(130,160,255,.13)';
    for (i = -10; i <= 10; i++) { c.beginPath(); c.moveTo(W / 2 + i * W * 0.03, hz); c.lineTo(W / 2 + i * W * 0.2, H); c.stroke(); }
    var bx = (Math.sin(t * 0.17) * 0.45 + 0.5) * W, g = c.createRadialGradient(bx, 0, 0, bx, 0, H * 0.9);
    g.addColorStop(0, 'rgba(255,160,90,.13)'); g.addColorStop(1, 'rgba(255,160,90,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    bits.forEach(function (b) {
      var yy = (((b.y - t * 0.01 * (0.3 + b.z) - sc * 0.00025 * b.z) % 1) + 1) % 1 * H, xx = b.x * W + Math.sin(t * 0.3 + b.p) * 20;
      var a = (0.15 + b.z * 0.35).toFixed(2), r = 2 + b.z * 7;
      c.save(); c.translate(xx, yy); c.rotate(t * 0.2 * (b.z - 0.5) + b.p);
      c.strokeStyle = b.k % 2 ? 'rgba(255,155,74,' + a + ')' : 'rgba(125,215,255,' + a + ')'; c.fillStyle = c.strokeStyle;
      if (b.k === 0) c.strokeRect(-r / 2, -r / 2, r, r);
      else if (b.k === 1) { c.beginPath(); c.arc(0, 0, r / 2, 0, 6.29); c.stroke(); }
      else if (b.k === 2) { c.beginPath(); c.moveTo(-r, 0); c.lineTo(r, 0); c.moveTo(0, -r); c.lineTo(0, r); c.stroke(); }
      else c.fillRect(-1, -1, 2, 2);
      c.restore();
    });
  });

  /* viewer extra: a way through to the original file */
  var head = document.querySelector('.sc-viewer header');
  if (head) { var a = document.createElement('a'); a.href = '../assets/p19/history-posters.pdf'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'ORIGINAL PDF ↗'; head.insertBefore(a, head.firstChild); }

  if (!window.IX.motion) return;
  var all = gsap.utils.toArray;
  gsap.from('.p19-copy > *:not(h1)', { y: 34, opacity: 0, duration: 0.9, stagger: 0.1, delay: 0.2, ease: 'power3.out' });
  gsap.fromTo('.p19-rig img', { clipPath: 'inset(0% 0% 100% 0%)', y: -60 }, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 1.2, stagger: { each: 0.14, from: 'center' }, ease: 'power3.inOut', clearProps: 'clipPath,transform' });
  var hs = { trigger: '.p19-hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.p19-fan', { scale: 1.25, rotateX: 14, y: 90, ease: 'none', scrollTrigger: hs });   // camera push
  gsap.to('.p19-ghost', { xPercent: -8, ease: 'none', scrollTrigger: hs });
  gsap.to('.p19-shape.a', { y: 220, rotate: 160, ease: 'none', scrollTrigger: hs });
  gsap.to('.p19-shape.b', { y: -220, rotate: 225, ease: 'none', scrollTrigger: hs });

  all('.p19-feature').forEach(function (f, i) {
    gsap.fromTo(f.querySelector('figure'), { rotateY: i % 2 ? -28 : 28, rotateZ: i % 2 ? 3 : -3, scale: 0.84 }, { rotateY: 0, rotateZ: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: f, start: 'top 95%', end: 'top 20%', scrub: 0.4 } });
  });
  gsap.set('.p19-wall .p19-in', { opacity: 0, y: 110, rotateX: -30, transformPerspective: 900 });
  ScrollTrigger.batch('.p19-wall .p19-in', { start: 'top 92%', once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, rotateX: 0, duration: 1, stagger: 0.11, ease: 'power3.out' }); } });

  /* horizontal exhibition: vertical scrolling walks past all fifteen */
  var rail = document.querySelector('.p19-rail'), track = document.querySelector('.p19-track'), items = all('.p19-track li'), bar = document.querySelector('.p19-progress i');
  var dist = 0, centres = [], p = 0;
  function measure() {
    var first = items[0].offsetWidth, side = Math.max(18, (window.innerWidth - first) / 2);
    track.style.paddingLeft = track.style.paddingRight = side + 'px';
    centres = items.map(function (li) { return li.offsetLeft + li.offsetWidth / 2; });
    dist = Math.max(0, centres[centres.length - 1] - centres[0]);
    rail.style.height = (window.innerHeight + dist) + 'px';
  }
  function move() {
    var shift = p * dist, mid = centres[0] + shift;
    track.style.transform = 'translate3d(' + (-shift).toFixed(1) + 'px,0,0)';
    items.forEach(function (li, i) {
      var o = S.clamp((centres[i] - mid) / window.innerWidth, -1, 1), a = Math.abs(o);
      li.style.transform = 'perspective(1600px) translateZ(' + (-a * 150).toFixed(1) + 'px) rotateY(' + (-o * 26).toFixed(2) + 'deg)';
      li.style.opacity = (1 - a * 0.35).toFixed(3);
    });
    bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
  }
  measure();
  var st = ScrollTrigger.create({ trigger: rail, start: 'top top', end: 'bottom bottom', onUpdate: function (s) { p = s.progress; move(); }, onRefresh: function (s) { p = s.progress; move(); } });
  ScrollTrigger.addEventListener('refreshInit', measure);
  move();
  /* keyboard users: bring the focused poster to the centre */
  items.forEach(function (li, i) {
    li.addEventListener('focusin', function (e) {
      if (!e.target.matches(':focus-visible') || !dist) return;
      window.scrollTo(0, st.start + (st.end - st.start) * (centres[i] - centres[0]) / dist);
    });
  });
  gsap.from('.p19-end blockquote', { rotateX: 55, y: 80, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.p19-end', start: 'top 75%', once: true } });
})();
