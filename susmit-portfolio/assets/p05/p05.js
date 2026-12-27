/* Project 05 — Infinite Pattern Lab. Watermark: Nisarg Raval */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var S = window.SSV;

  /* hotspots: tap toggles, only one open at a time */
  var spots = [].slice.call(document.querySelectorAll('.p05-spot'));
  function close(except) { spots.forEach(function (s) { if (s !== except) { s.classList.remove('on'); s.setAttribute('aria-expanded', 'false'); } }); }
  spots.forEach(function (s) {
    s.addEventListener('click', function (e) { e.stopPropagation(); close(s); var on = s.classList.toggle('on'); s.setAttribute('aria-expanded', on); });
  });
  document.addEventListener('click', function () { close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  if (!window.SC.motion) return;

  /* nested hexagons and triangles: the lab's backdrop structure */
  function poly(n, r, turn) {
    for (var k = 0, p = []; k < n; k++) { var a = turn + k / n * Math.PI * 2; p.push((50 + r * Math.cos(a)).toFixed(2) + ',' + (50 + r * Math.sin(a)).toFixed(2)); }
    return '<polygon points="' + p.join(' ') + '"/>';
  }
  var lat = $('lattice');
  [[6, 0], [3, 0.5], [6, 0.26]].forEach(function (cfg, layer) {
    var h = '';
    for (var i = 0; i < 7; i++) h += poly(cfg[0], 48 - i * 5.5 - layer * 2, cfg[1] + i * 0.09);
    lat.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 100 100">' + h + '</svg>');
  });
  var layers = lat.querySelectorAll('svg');

  /* two-faced hexagonal tiles cut from the real artworks */
  var stage = $('stage'), box = $('tiles'), whole = [$('wholeA'), $('wholeB')], label = $('label');
  var tiles = [], intro = { v: 0 }, progress = 0, builtW = 0;
  function rnd(i, k) { var v = Math.sin(i * 91.7 + k * 17.3) * 43758.5453; return v - Math.floor(v); }
  function build() {
    var W = stage.clientWidth, H = stage.clientHeight;
    if (!W || W === builtW) return;
    builtW = W; box.textContent = ''; tiles = [];
    var cols = 6, w = W / cols, h = w * 1.1547, rows = Math.ceil(H / (h * 0.75)) + 1, n = 0;
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c <= cols; c++) {
        var x = c * w - (r % 2 ? 0 : w / 2), y = r * h * 0.75 - h * 0.25;
        if (x >= W || y >= H) continue;
        var t = document.createElement('div'); t.className = 'p05-tile';
        t.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + (w + 1) + 'px;height:' + (h + 1) + 'px';
        ['hex', 'tri'].forEach(function (k) {
          var f = document.createElement('i');
          f.style.backgroundImage = 'url(../assets/p05/img/' + k + '-art.webp)';
          f.style.backgroundSize = W + 'px ' + H + 'px';
          f.style.backgroundPosition = (-x) + 'px ' + (-y) + 'px';
          t.appendChild(f);
        });
        box.appendChild(t);
        tiles.push({ el: t, order: ((x + w / 2) / W + (y + h / 2) / H) / 2, a: rnd(n, 1) - 0.5, b: rnd(n, 2) - 0.5, c: rnd(n, 3) }); n++;
      }
    }
    render();
  }
  function ease(v) { v = S.clamp(v, 0, 1); return v * v * (3 - 2 * v); }
  function render() {
    var p = progress, flip = S.map(p, 0.18, 0.72, 0, 1), rest = 0;
    tiles.forEach(function (t) {
      var a = ease(intro.v * 1.7 - t.c * 0.7), k = ease(flip * 1.8 - S.clamp(t.order, 0, 1) * 0.8), u = 1 - a, lift = Math.sin(k * Math.PI);
      t.el.style.opacity = Math.min(1, a * 2);
      t.el.style.transform = 'translate3d(' + (t.a * 520 * u).toFixed(1) + 'px,' + (t.b * 520 * u).toFixed(1) + 'px,' + ((t.c - 0.3) * 700 * u + lift * 90).toFixed(1) + 'px) rotateX(' + (t.b * 220 * u).toFixed(1) + 'deg) rotateY(' + (t.a * 220 * u + k * 180).toFixed(1) + 'deg)';
    });
    /* once settled, swap in the uncut artwork so no tile seams remain */
    if (intro.v >= 1 && flip <= 0) rest = 1; else if (flip >= 1) rest = 2;
    whole[0].style.opacity = rest === 1 ? 1 : 0; whole[1].style.opacity = rest === 2 ? 1 : 0;
    box.style.visibility = rest ? 'hidden' : 'visible';
    stage.style.transform = 'rotateY(' + (-16 + 30 * p).toFixed(2) + 'deg) rotateX(' + (7 - 12 * p).toFixed(2) + 'deg)';
    label.textContent = flip < 0.5 ? 'Hexagon tessellation' : 'Triangle tessellation';
    for (var i = 0; i < layers.length; i++) layers[i].style.transform = 'translateZ(' + (-i * 160 + p * (120 + i * 90)) + 'px) rotateX(' + (28 - p * 36) + 'deg) rotate(' + ((i % 2 ? -1 : 1) * (p * 110 + (1 - intro.v) * 90) + i * 12) + 'deg)';
  }
  build();
  var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(build, 150); });
  gsap.to(intro, { v: 1, duration: 2.4, delay: 0.15, ease: 'none', onUpdate: render, onComplete: render });
  gsap.from('.p05-title > *', { y: 46, rotateX: -60, opacity: 0, duration: 1, stagger: 0.14, ease: 'power3.out' });
  ScrollTrigger.create({ trigger: '#track', start: 'top top', end: 'bottom bottom', onUpdate: function (st) { progress = st.progress; if (progress > 0.02) intro.v = 1; render(); } });

  [].forEach.call(document.querySelectorAll('.p05-spec'), function (sec, i) {
    var dir = i % 2 ? -1 : 1;
    gsap.fromTo(sec.querySelector('.p05-rig'), { rotateY: 46 * dir, z: -260, y: 90, transformPerspective: 1500 }, { rotateY: 0, z: 0, y: 0, ease: 'power2.out', scrollTrigger: { trigger: sec, start: 'top 85%', end: 'top 20%', scrub: 0.6 } });
    gsap.from(sec.querySelectorAll('.p05-copy > *'), { x: -50 * dir, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: sec, start: 'top 65%' } });
    gsap.from(sec.querySelectorAll('.p05-steps li'), { rotateY: -90, z: -200, opacity: 0, transformOrigin: 'left center', stagger: 0.35, ease: 'power2.out', scrollTrigger: { trigger: sec.querySelector('.p05-steps'), start: 'top 92%', end: 'top 45%', scrub: 0.5 } });
  });

  /* fly through the details */
  var figs = [].slice.call(document.querySelectorAll('.p05-space figure'));
  var pos = [[-1, -0.55], [0.9, -0.35], [-0.75, 0.6], [1, 0.55], [-1.05, 0], [0.55, -0.8], [-0.35, 0.85], [0.95, 0.1]];
  function fly(p) {
    var narrow = innerWidth < 800;
    figs.forEach(function (f, i) {
      var z = -2600 + p * 4700 - i * 320 + 900;
      var x = pos[i][0] * innerWidth * (narrow ? 0.34 : 0.3), y = pos[i][1] * innerHeight * 0.34;
      f.style.transform = 'translate(-50%,-50%) translate3d(' + x + 'px,' + y + 'px,' + z.toFixed(0) + 'px) rotateY(' + (-pos[i][0] * 18) + 'deg)';
      f.style.opacity = (S.map(z, -2400, -1200, 0, 1) * (1 - S.map(z, 250, 520, 0, 1))).toFixed(3);
    });
  }
  ScrollTrigger.create({ trigger: '#deep', start: 'top top', end: 'bottom bottom', onUpdate: function (st) { fly(st.progress); }, onRefresh: function (st) { fly(st.progress); } });
  fly(0);
})();
