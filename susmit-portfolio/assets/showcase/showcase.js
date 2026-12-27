/* Shared behaviour for project pages 05, 06 and 09. Needs ssv-core.js; uses gsap + ScrollTrigger when present.
   Watermark: Nisarg Raval */
(function () {
  'use strict';
  var S = window.SSV;
  var motion = !S.reduced && !!(window.gsap && window.ScrollTrigger);
  if (motion) { gsap.registerPlugin(ScrollTrigger); document.documentElement.classList.add('motion'); }
  window.SC = { motion: motion };
  S.pageProgress(document.getElementById('bar'));
  S.setYear();

  /* cursor-responsive tilt: sets --rx/--ry (deg) and --mx/--my (%) on [data-tilt3d] */
  if (motion && !S.touch) {
    [].forEach.call(document.querySelectorAll('[data-tilt3d]'), function (el) {
      var max = parseFloat(el.getAttribute('data-tilt3d')) || 8;
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--ry', ((x - 0.5) * max).toFixed(2) + 'deg');
        el.style.setProperty('--rx', ((0.5 - y) * max).toFixed(2) + 'deg');
        el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', function () { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    });
  }

  /* fullscreen viewer for every [data-zoom="group"] button */
  var buttons = document.querySelectorAll('[data-zoom]');
  if (!buttons.length || !window.HTMLDialogElement) return;
  var d = document.createElement('dialog');
  d.className = 'sc-viewer';
  d.setAttribute('aria-label', 'Artwork viewer');
  d.innerHTML = '<header><button type="button" data-a="out" aria-label="Zoom out">−</button><button type="button" data-a="in" aria-label="Zoom in">+</button><button type="button" data-a="close" aria-label="Close viewer">✕</button></header>' +
    '<div class="sc-stage"><img alt=""></div><footer><button type="button" data-a="prev" aria-label="Previous image">←</button><p aria-live="polite"></p><button type="button" data-a="next" aria-label="Next image">→</button></footer>';
  document.body.appendChild(d);
  var stage = d.querySelector('.sc-stage'), img = stage.querySelector('img'), cap = d.querySelector('p');
  var list = [], i = 0, scale = 1, x = 0, y = 0, pts = new Map(), start = null, pinch = 0, opener = null;
  function paint() {
    var mx = stage.clientWidth * (scale - 1) / 2, my = stage.clientHeight * (scale - 1) / 2;
    x = S.clamp(x, -mx, mx); y = S.clamp(y, -my, my);
    img.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')';
    stage.classList.toggle('zoomed', scale > 1);
  }
  function zoom(v) { scale = S.clamp(v, 1, 5); if (scale === 1) { x = 0; y = 0; } paint(); }
  function show(n) {
    i = (n + list.length) % list.length;
    var b = list[i], t = b.querySelector('img');
    img.src = b.getAttribute('data-full') || t.getAttribute('src');
    img.alt = t.alt;
    cap.textContent = (b.getAttribute('data-caption') || t.alt) + (list.length > 1 ? '  ·  ' + (i + 1) + ' / ' + list.length : '');
    d.querySelector('[data-a=prev]').style.visibility = d.querySelector('[data-a=next]').style.visibility = list.length > 1 ? '' : 'hidden';
    zoom(1);
  }
  [].forEach.call(buttons, function (b) {
    b.addEventListener('click', function () {
      list = [].slice.call(document.querySelectorAll('[data-zoom="' + b.getAttribute('data-zoom') + '"]'));
      opener = b; d.showModal(); document.documentElement.style.overflow = 'hidden'; show(list.indexOf(b));
    });
  });
  d.addEventListener('close', function () { document.documentElement.style.overflow = ''; if (opener) opener.focus({ preventScroll: true }); });
  d.addEventListener('click', function (e) {
    var a = e.target.getAttribute && e.target.getAttribute('data-a');
    if (a === 'close') d.close(); else if (a === 'in') zoom(scale * 1.5); else if (a === 'out') zoom(scale / 1.5);
    else if (a === 'prev') show(i - 1); else if (a === 'next') show(i + 1);
  });
  d.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(i - 1); else if (e.key === 'ArrowRight') show(i + 1);
    else if (e.key === '+' || e.key === '=') zoom(scale * 1.5); else if (e.key === '-') zoom(scale / 1.5);
  });
  stage.addEventListener('wheel', function (e) { e.preventDefault(); zoom(scale * (e.deltaY < 0 ? 1.15 : 0.87)); }, { passive: false });
  stage.addEventListener('dblclick', function () { zoom(scale > 1 ? 1 : 2.5); });
  stage.addEventListener('pointerdown', function (e) {
    stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, e);
    start = { x: e.clientX, y: e.clientY, ox: x, oy: y, multi: pts.size > 1 }; pinch = 0;
  });
  stage.addEventListener('pointermove', function (e) {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, e);
    if (pts.size === 2) {
      var p = Array.from(pts.values()), dist = Math.hypot(p[0].clientX - p[1].clientX, p[0].clientY - p[1].clientY);
      if (pinch) zoom(scale * dist / pinch);
      pinch = dist; if (start) start.multi = true;
    } else if (scale > 1 && start) { x = start.ox + e.clientX - start.x; y = start.oy + e.clientY - start.y; paint(); }
  });
  function up(e) {
    if (e.type === 'pointerup' && pts.size === 1 && start && !start.multi && scale === 1) {
      var dx = e.clientX - start.x;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - start.y)) show(i + (dx < 0 ? 1 : -1));
    }
    pts.delete(e.pointerId); pinch = 0; if (!pts.size) start = null;
  }
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  addEventListener('resize', function () { if (d.open) paint(); });
})();
