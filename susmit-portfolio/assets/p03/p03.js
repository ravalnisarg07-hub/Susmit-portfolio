(function () {
  'use strict';
  var body = document.body;
  var y = document.getElementById('y'); if (y) y.textContent = new Date().getFullYear();
  var items = [].slice.call(document.querySelectorAll('.g3-pg'));
  var bookEl = document.getElementById('book');
  if (!items.length || !bookEl) return;
  body.classList.add('g3-js');

  var PAGES = items.map(function (li) {
    return { lg: new URL(li.querySelector('.g3-pgbtn').getAttribute('data-lg'), document.baseURI).href, alt: li.querySelector('img').alt };
  });
  var N = PAGES.length;
  var prev = document.getElementById('rPrev'), next = document.getElementById('rNext');
  var count = document.getElementById('rCount'), fill = document.getElementById('rFill');
  var thumbBtns = [].slice.call(document.querySelectorAll('#thumbs button'));
  var lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap');
  var lbPrev = document.getElementById('lbPrev'), lbNext = document.getElementById('lbNext'), lbClose = document.getElementById('lbClose');
  var mqSingle = window.matchMedia('(max-width: 359px)'), mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var BEND = 11;                                    // degrees of curl added between neighbouring strips at mid-turn
  var single = mqSingle.matches, state = 0, target = 0, busy = false, sheets = [], lbN = 1, opener = null;
  var base, pagesEl, castL, castR, hitL, hitR, blkL, blkR;

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function div(cls, tag) { var e = document.createElement(tag || 'div'); e.className = cls; return e; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  var MAXS = function () { return single ? N - 1 : Math.ceil(N / 2); };
  // the two page numbers on show for a state (0 = nothing on that side)
  function visible(s) { return single ? [0, s + 1] : [s === 0 ? 0 : 2 * s, 2 * s + 1 <= N ? 2 * s + 1 : 0]; }
  function stateOf(n) { return single ? n - 1 : Math.floor(n / 2); }

  // ---------- build ----------
  function build() {
    bookEl.innerHTML = ''; sheets = [];
    bookEl.className = 'g3-book' + (single ? ' single' : '');
    base = div('g3-base'); bookEl.appendChild(base);
    bookEl.appendChild(div('g3-under'));
    blkL = div('g3-blk l'); blkR = div('g3-blk r'); bookEl.appendChild(blkL); bookEl.appendChild(blkR);
    pagesEl = div('g3-pages'); bookEl.appendChild(pagesEl);
    castL = div('g3-cast l'); castR = div('g3-cast r'); pagesEl.appendChild(castL); pagesEl.appendChild(castR);
    var count = single ? N : Math.ceil(N / 2);
    for (var j = 0; j < count; j++) sheets.push(makeSheet(j));
    hitL = div('g3-hit l', 'button'); hitR = div('g3-hit r', 'button');
    hitL.type = hitR.type = 'button';
    hitL.addEventListener('click', function () { openLb(hitL, hitL._n); });
    hitR.addEventListener('click', function () { openLb(hitR, hitR._n); });
    bookEl.appendChild(hitL); bookEl.appendChild(hitR);
  }
  function makeSheet(j) {
    var el = div('g3-sheet'), strips = [], parent = el;
    var fp = single ? j + 1 : 2 * j + 1, bp = single ? 0 : 2 * j + 2;
    for (var i = 0; i < 4; i++) {
      var st = div('g3-st'), sf = div('g3-sf'), sb = div('g3-sb');
      st.style.setProperty('--i', i); sf.style.setProperty('--i', i); sb.style.setProperty('--i', i);
      if (i === 3) {
        var a = div('g3-fo', 'b'); a.textContent = pad(fp); sf.appendChild(a);
        if (bp && bp <= N) { var b = div('g3-fo', 'b'); b.textContent = pad(bp); sb.appendChild(b); }
      }
      st.appendChild(sf); st.appendChild(sb); parent.appendChild(st); parent = st;
      strips.push({ st: st, sf: sf, sb: sb });
    }
    pagesEl.appendChild(el);
    var sh = { el: el, strips: strips, fp: fp, bp: bp <= N ? bp : 0, t: 0, loaded: false };
    return sh;
  }
  function load(sh) {
    if (sh.loaded) return; sh.loaded = true;
    sh.strips.forEach(function (s) {
      if (sh.fp) s.sf.style.setProperty('--img', 'url("' + PAGES[sh.fp - 1].lg + '")');
      if (sh.bp) s.sb.style.setProperty('--img', 'url("' + PAGES[sh.bp - 1].lg + '")');
    });
  }

  // ---------- paint: one leaf at turn progress t (0 = lying on the right, 1 = lying on the left) ----------
  function paint(j, t) {
    var sh = sheets[j], max = single ? 112 : 180, ang = -max * t, bend = Math.sin(Math.PI * t) * BEND * (single ? .8 : 1);
    var n = sheets.length, rest = t < .5 ? (n - j) * .5 : (j + 1) * .5, lift = Math.sin(Math.PI * t) * 14;
    sh.t = t;
    sh.el.style.transform = 'translateZ(' + (rest + lift + (t > 0 && t < 1 ? 8 : 0)).toFixed(2) + 'px) rotateY(' + ang.toFixed(2) + 'deg)';
    sh.el.style.visibility = single && t >= 1 ? 'hidden' : 'visible';
    sh.el.style.opacity = 1; // the leaf stays solid all the way over: it must turn, not dissolve into the next page
    for (var i = 0; i < 4; i++) {
      var s = sh.strips[i];
      if (i) s.st.style.transform = 'rotateY(' + bend.toFixed(2) + 'deg)';
      var a = ang + i * bend, rad = (a + 24) * Math.PI / 180;
      s.sf.style.setProperty('--sh', ((1 - Math.max(0, Math.cos(rad))) * .5).toFixed(3));
      var radb = (a + 180 - 24) * Math.PI / 180;
      s.sb.style.setProperty('--sh', ((1 - Math.max(0, Math.cos(radb))) * .5).toFixed(3));
    }
  }
  function paintAll() {
    for (var j = 0; j < sheets.length; j++) paint(j, j < state ? 1 : 0);
    castL.style.opacity = castR.style.opacity = 0;
    settle();
  }
  // everything that depends on which pages are open
  function settle() {
    var v = visible(state), l = v[0], r = v[1];
    count.textContent = single ? pad(r) + ' / ' + pad(N) : (l && r ? pad(l) + '–' + pad(r) : pad(l || r)) + ' / ' + pad(N);
    fill.style.width = ((r || l) / N * 100) + '%';
    prev.disabled = state === 0; next.disabled = state === MAXS();
    hitL.hidden = !l; hitR.hidden = !r; hitL._n = l; hitR._n = r;
    hitL.setAttribute('aria-label', 'Enlarge page ' + l + ' of ' + N); hitR.setAttribute('aria-label', 'Enlarge page ' + r + ' of ' + N);
    var unit = 1.6, left = single ? state : state, right = MAXS() - state;
    blkL.style.setProperty('--w', Math.min(10, left * unit) + 'px'); blkR.style.setProperty('--w', Math.min(10, right * unit) + 'px');
    thumbBtns.forEach(function (b, i) {
      var here = i + 1 === l || i + 1 === r;
      if (here) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      if (i + 1 === (r || l)) { var s = b.parentNode.parentNode; s.scrollLeft = b.parentNode.offsetLeft - s.clientWidth / 2 + b.offsetWidth / 2; }
    });
    for (var j = Math.max(0, state - 2); j <= Math.min(sheets.length - 1, state + 2); j++) load(sheets[j]);
  }

  // ---------- turning ----------
  function turn(dir, dur, done) {
    var j = dir > 0 ? state : state - 1, from = dir > 0 ? 0 : 1, to = dir > 0 ? 1 : 0;
    if (j < 0 || j >= sheets.length) { done(); return; }
    load(sheets[j]); if (sheets[j + dir]) load(sheets[j + dir]);
    if (mqReduce.matches) { state += dir; paint(j, to); settle(); done(); return; }
    bookEl.classList.add('busy');
    var t0 = null;
    function frame(ts) {
      if (t0 === null) t0 = ts;
      var k = clamp((ts - t0) / dur, 0, 1), t = from + (to - from) * ease(k);
      paint(j, t);
      var s = Math.sin(Math.PI * t);
      castR.style.opacity = (s * (1 - t) * 1.1).toFixed(3); castL.style.opacity = (s * t * 1.1).toFixed(3);
      if (k < 1) requestAnimationFrame(frame);
      else { state += dir; paint(j, to); castL.style.opacity = castR.style.opacity = 0; bookEl.classList.remove('busy'); settle(); done(); }
    }
    requestAnimationFrame(frame);
  }
  function run() {
    if (busy || state === target) return;
    busy = true;
    var dir = target > state ? 1 : -1, far = Math.abs(target - state) > 1;
    turn(dir, far ? 420 : 980, function () { busy = false; run(); });
  }
  function goState(s) { target = clamp(s, 0, MAXS()); run(); }
  function goPage(n) { goState(stateOf(clamp(n, 1, N))); }

  // ---------- lightbox ----------
  function showLb() {
    lbImg.src = PAGES[lbN - 1].lg; lbImg.alt = PAGES[lbN - 1].alt;
    lbCap.textContent = pad(lbN) + ' / ' + pad(N);
    lbPrev.disabled = lbN === 1; lbNext.disabled = lbN === N;
  }
  function openLb(btn, n) {
    if (!n) return; opener = btn; lbN = n; showLb();
    if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
    lbClose.focus();
  }
  function closeLb() {
    if (lb.close) lb.close(); else lb.removeAttribute('open');
    if (opener) opener.focus();
  }
  lbPrev.addEventListener('click', function () { lbN = Math.max(1, lbN - 1); showLb(); });
  lbNext.addEventListener('click', function () { lbN = Math.min(N, lbN + 1); showLb(); });
  lbClose.addEventListener('click', closeLb);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });

  // ---------- controls ----------
  prev.addEventListener('click', function () { goState(target - 1); });
  next.addEventListener('click', function () { goState(target + 1); });
  thumbBtns.forEach(function (b) { b.addEventListener('click', function () { goPage(+b.getAttribute('data-go')); }); });
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (lb.open) {
      if (e.key === 'Escape') { e.preventDefault(); closeLb(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); lbN = Math.max(1, lbN - 1); showLb(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); lbN = Math.min(N, lbN + 1); showLb(); }
      return;
    }
    var inReader = (t && t.closest && t.closest('#reader')) || readerVisible;
    if (!inReader) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); goState(target - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); goState(target + 1); }
    else if (e.key === 'Home') { e.preventDefault(); goState(0); }
    else if (e.key === 'End') { e.preventDefault(); goState(MAXS()); }
  });
  var readerVisible = false;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { readerVisible = en[0].isIntersecting; }, { threshold: 0.35 }).observe(document.getElementById('reader'));
  // swipe on touch screens
  var sx = null, st = document.getElementById('bookstage');
  st.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  st.addEventListener('touchend', function (e) {
    if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) goState(target + (dx < 0 ? 1 : -1));
  }, { passive: true });
  // one page on a phone, a spread elsewhere
  function onMode() {
    var r = visible(state), page = r[1] || r[0];
    single = mqSingle.matches; build(); state = target = clamp(stateOf(page), 0, MAXS()); paintAll();
  }
  if (mqSingle.addEventListener) mqSingle.addEventListener('change', onMode); else mqSingle.addListener(onMode);

  build(); paintAll();
})();
