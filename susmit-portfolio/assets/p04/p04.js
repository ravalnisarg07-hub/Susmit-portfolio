(function () {
  'use strict';
  var S = window.SSV, $ = function (id) { return document.getElementById(id); };
  document.body.classList.add('p04-js');
  S.pageProgress($('bar'));
  var track = $('track'), plane = $('plane'), scene = $('scene'), label = $('steplabel');

  // hero: an exhibition. The painting opens from the centre of its frame while the room swings round it in perspective,
  // and four framed details drift in from the edges of the screen at different depths.
  var matte = $('matte'), spot = scene.querySelector('.p04-spot'), lineRect = $('lineRect');
  var sats = [].map.call(document.querySelectorAll('.p04-sat'), function (el) {
    var f = el.getAttribute('data-from').split(',').map(Number); return { el: el, dx: f[0], dy: f[1], z: f[2], r: f[3] };
  });
  function ease(x) { return x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  var tx = 0, ty = 0, cx = 0, cy = 0, prog = 0, tNow = 0;
  function hero() { prog = S.reduced ? 1 : S.trackProgress(track); render(); }
  function render() {
    var p = prog, open = ease(S.map(p, 0.02, 0.34, 0, 1)), enter = ease(S.map(p, 0, 0.5, 0, 1)), turn = S.map(p, 0.5, 1, 0, 1);
    var narrow = innerWidth < 820;
    matte.style.setProperty('--cx', ((1 - open) * 50).toFixed(2) + '%');
    matte.style.setProperty('--cy', ((1 - open) * 50).toFixed(2) + '%');
    plane.style.setProperty('--rx', (lerp(34, 0, enter) + cy * 0.6 + Math.sin(turn * 3.1416) * -3).toFixed(2) + 'deg');
    plane.style.setProperty('--ry', (lerp(-26, 0, enter) + cx + Math.sin(turn * 3.1416) * 7).toFixed(2) + 'deg');
    plane.style.setProperty('--rz', (lerp(-5, 0, enter)).toFixed(2) + 'deg');
    plane.style.setProperty('--tz', lerp(-520, 0, enter).toFixed(1) + 'px');
    plane.style.setProperty('--sc', (lerp(0.72, 1, enter) + turn * 0.05).toFixed(4));
    plane.style.setProperty('--ty', (lerp(40, 0, enter) - turn * 14).toFixed(1) + 'px');
    plane.style.setProperty('--ld', (1 - ease(S.map(p, 0.12, 0.5, 0, 1))).toFixed(3));
    spot.style.setProperty('--spot', ease(S.map(p, 0.05, 0.5, 0, 1)).toFixed(3));
    for (var i = 0; i < sats.length; i++) {
      var s = sats[i], k = ease(S.map(p, 0.16 + i * 0.07, 0.62 + i * 0.05, 0, 1));
      var fl = S.reduced ? 0 : Math.sin(tNow * 0.0009 + i * 1.7);
      var x = lerp(s.dx * innerWidth * 0.7, 0, k) + cx * (i % 2 ? -3 : 3) * 2, y = lerp(s.dy * innerHeight * 0.5, 0, k) + fl * 7 + cy * (i % 2 ? 2 : -2);
      var z = lerp(s.z, 0, k) + (i % 2 ? 18 : 40) * (1 - Math.cos(turn * 3.1416)) * 0.5;
      s.el.style.opacity = (0.15 + 0.85 * ease(S.map(k, 0, 0.35, 0, 1))).toFixed(3);
      s.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + z.toFixed(1) + 'px) rotateY(' + (lerp(s.r * 2.2, s.r * 0.35, k) + cx * 1.5).toFixed(2) + 'deg) rotateZ(' + (lerp(s.r * 0.6, s.r * -0.08, k)).toFixed(2) + 'deg)';
    }
    label.textContent = p < 0.04 ? 'Opening night' : open < 0.98 ? 'The painting opens' : 'On the wall';
  }
  function tilt(t) {
    tNow = t || 0; cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08; render();
  }
  if (!S.reduced) {
    addEventListener('scroll', hero, { passive: true }); addEventListener('resize', hero);
    if (!S.touch) addEventListener('pointermove', function (e) { tx = (e.clientX / innerWidth - 0.5) * 10; ty = (0.5 - e.clientY / innerHeight) * 6; }, { passive: true });
    S.loop(track, tilt);
  }
  hero();

  // composition: golden spiral path + draw-on
  (function () {
    var W = 1600, H = 1200, phi = 1.6180339, d = '', x = 0, y = 0, w = W, h = H;
    // quarter-arcs of a golden rectangle spiral, subdividing 7 times
    var dir = 0, pts = [];
    for (var i = 0; i < 8; i++) {
      var s;
      if (dir % 4 === 0) { s = h; d += (i ? 'A' : 'M' + (x + s) + ' ' + y + 'A') + s + ' ' + s + ' 0 0 0 ' + x + ' ' + (y + s); x += 0; w -= s; x += s; if (i === 0) { } }
      dir++; break;
    }
    // simpler and exact: build with a logarithmic spiral through the golden rectangle centre
    var cxs = 1030, cys = 560, pr = [], th;
    for (th = -2.2; th < 8.6; th += 0.06) {
      var r = 26 * Math.pow(phi, th * 2 / Math.PI);
      pr.push((cxs + r * Math.cos(th + 3.4)).toFixed(1) + ' ' + (cys + r * Math.sin(th + 3.4)).toFixed(1));
    }
    $('spiral').setAttribute('d', 'M' + pr.join('L'));
  })();
  var sp = $('spiral'), frame = $('compFrame'), len = 1;
  try { len = sp.getTotalLength(); } catch (e) { len = 4000; }
  sp.style.strokeDasharray = len; sp.style.strokeDashoffset = S.reduced ? 0 : len;
  function comp() {
    var p = S.reduced ? 1 : S.map(S.sectionProgress(frame), 0.3, 0.62, 0, 1);
    frame.style.setProperty('--d', p);
    sp.style.strokeDashoffset = len * (1 - S.map(p, 0.35, 1, 0, 1));
  }
  addEventListener('scroll', comp, { passive: true }); addEventListener('resize', comp); comp();

  // light: slider + gentle scroll drift
  var lr = $('lightRange'), lf = $('lightFrame');
  function setLight() { lf.style.setProperty('--lx', lr.value + '%'); }
  lr.addEventListener('input', setLight); setLight();

  // colour chips pop in
  var chips = $('chips');
  [].forEach.call(chips.children, function (li, i) { li.style.setProperty('--i', i); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { chips.classList.add('in'); o.disconnect(); } }, { threshold: 0.2 }).observe(chips);
  } else chips.classList.add('in');

  // surface: magnifier
  var lo = $('loupe'), lens = $('lens'), Z = 2.6, lx = 0.5, ly = 0.5;
  function lensAt(fx, fy) {
    var r = lo.getBoundingClientRect(), x = fx * r.width, y = fy * r.height;
    lens.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    var iw = r.width * Z, ih = r.height * Z;
    lens.style.backgroundImage = 'url(' + lo.querySelector('img').currentSrc + ')';
    lens.style.backgroundSize = iw + 'px ' + ih + 'px';
    lens.style.backgroundPosition = (-(x * Z - 85)) + 'px ' + (-(y * Z - 85)) + 'px';
  }
  function pt(e) { var r = lo.getBoundingClientRect(); lx = S.clamp((e.clientX - r.left) / r.width, 0, 1); ly = S.clamp((e.clientY - r.top) / r.height, 0, 1); lensAt(lx, ly); }
  lo.addEventListener('pointerenter', function (e) { lo.classList.add('on'); pt(e); });
  lo.addEventListener('pointermove', pt);
  lo.addEventListener('pointerleave', function () { lo.classList.remove('on'); });
  lo.addEventListener('pointerdown', function (e) { lo.classList.add('on'); pt(e); });
  lo.addEventListener('focus', function () { lo.classList.add('on'); lensAt(lx, ly); });
  lo.addEventListener('blur', function () { lo.classList.remove('on'); });
  lo.addEventListener('keydown', function (e) {
    var k = { ArrowLeft: [-0.04, 0], ArrowRight: [0.04, 0], ArrowUp: [0, -0.04], ArrowDown: [0, 0.04] }[e.key];
    if (k) { e.preventDefault(); lx = S.clamp(lx + k[0], 0, 1); ly = S.clamp(ly + k[1], 0, 1); lo.classList.add('on'); lensAt(lx, ly); }
  });

  // dust: slow warm specks behind the page
  var cv = $('dust'), g = cv.getContext('2d');
  if (g && !S.reduced) {
    var P = [], n = S.touch ? 40 : 90, W, H;
    function size() { var d = S.dpr(1.5); W = cv.width = innerWidth * d; H = cv.height = innerHeight * d; }
    size(); addEventListener('resize', size);
    for (var i = 0; i < n; i++) P.push({ x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + .5, v: Math.random() * .00003 + .00001, a: Math.random() * .5 + .15, p: Math.random() * 6.28 });
    S.loop(null, function (t, dt) {
      g.clearRect(0, 0, W, H);
      for (var i = 0; i < n; i++) {
        var q = P[i]; q.y -= q.v * dt; q.x += Math.sin(t * .0003 + q.p) * .00004 * dt; if (q.y < -.02) { q.y = 1.02; q.x = Math.random(); }
        g.fillStyle = 'rgba(255,214,150,' + (q.a * (.6 + .4 * Math.sin(t * .001 + q.p))) + ')';
        g.beginPath(); g.arc(q.x * W, q.y * H, q.r * (W / innerWidth), 0, 6.283); g.fill();
      }
    });
  }
})();
