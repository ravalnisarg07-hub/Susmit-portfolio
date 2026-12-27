/* Shared helpers for project pages 04-16. Exposes window.SSV. No dependencies. */
(function () {
  'use strict';
  var SSV = window.SSV = {};
  SSV.reduced = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  SSV.touch = !!(window.matchMedia && matchMedia('(hover: none), (pointer: coarse)').matches);
  SSV.hasWebGL = (function () {
    try { var c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; }
  })();
  SSV.dpr = function (max) { return Math.min(window.devicePixelRatio || 1, max || (SSV.touch ? 1.5 : 2)); };
  SSV.clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  SSV.lerp = function (a, b, t) { return a + (b - a) * t; };
  SSV.map = function (v, a, b, c, d) { return c + (d - c) * SSV.clamp((v - a) / (b - a), 0, 1); };
  /* progress 0..1 of an element passing through the viewport (0 when its top hits the bottom, 1 when its bottom hits the top) */
  SSV.sectionProgress = function (el) { var r = el.getBoundingClientRect(), h = window.innerHeight; return SSV.clamp((h - r.top) / (h + r.height), 0, 1); };
  /* progress 0..1 of a tall "track" element that contains a sticky stage: 0 when its top reaches the top, 1 when its bottom reaches the bottom */
  SSV.trackProgress = function (el) { var r = el.getBoundingClientRect(), h = window.innerHeight; return SSV.clamp(-r.top / Math.max(1, r.height - h), 0, 1); };
  SSV.onVisible = function (el, cb) {
    if (!('IntersectionObserver' in window)) { cb(true); return; }
    new IntersectionObserver(function (e) { cb(e[0].isIntersecting); }, { threshold: 0.01 }).observe(el);
  };
  /* rAF loop that pauses when off-screen or the tab is hidden. fn(timeMs, dtMs). returns {stop} */
  SSV.loop = function (el, fn) {
    var vis = true, raf = 0, last = performance.now();
    function tick(t) { raf = 0; if (vis && !document.hidden) { fn(t, t - last); last = t; raf = requestAnimationFrame(tick); } }
    function kick() { if (!raf && vis && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } }
    if (el) SSV.onVisible(el, function (v) { vis = v; kick(); });
    document.addEventListener('visibilitychange', kick);
    kick();
    return { stop: function () { vis = false; if (raf) cancelAnimationFrame(raf); } };
  };
  /* thin fixed progress bar at the top of the page, value = page scroll fraction */
  SSV.pageProgress = function (bar) {
    if (!bar) return;
    function u() { var h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')'; }
    addEventListener('scroll', u, { passive: true }); addEventListener('resize', u); u();
  };
  SSV.setYear = function () { var y = document.getElementById('y'); if (y) y.textContent = new Date().getFullYear(); };
  /* sets html classes: ssv-gl / ssv-nogl, ssv-reduced, ssv-touch  (run as early as possible) */
  (function () {
    var c = document.documentElement.classList;
    c.add(SSV.hasWebGL ? 'ssv-gl' : 'ssv-nogl'); if (SSV.reduced) c.add('ssv-reduced'); if (SSV.touch) c.add('ssv-touch');
  })();
  document.addEventListener('DOMContentLoaded', SSV.setYear);
})();
