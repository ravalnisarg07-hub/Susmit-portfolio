/* Project 06 — Ek Kahaani. Watermark: Nisarg Raval */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var motion = window.SC.motion;
  var book = $('book'), cover = $('cover'), prev = $('prev'), next = $('next'), count = $('count'), dots = $('dots');
  var pages = [].slice.call($('pages').children);   /* 0 = title page, 1..13 = story pages */
  var mq = matchMedia('(max-width: 359px)');
  var single = mq.matches, at = 0, open = false, busy = false, timer = 0;

  /* a "view" is one page on phones, one spread on wider screens */
  function views() { return single ? pages.length : pages.length / 2; }
  function left(v) { return single ? null : pages[v * 2]; }
  function right(v) { return pages[single ? v : v * 2 + 1]; }
  function place(l, r) {
    pages.forEach(function (p) { p.classList.remove('left', 'right'); });
    if (l) l.classList.add('left');
    if (r) r.classList.add('right');
  }
  function status() {
    count.textContent = !open ? 'Cover' : at === 0 ? (single ? 'Title page' : 'Page 1') : single ? 'Page ' + at + ' / 13' : 'Pages ' + (at * 2) + '–' + (at * 2 + 1);
    prev.disabled = !open; next.disabled = open && at === views() - 1;
    [].forEach.call(dots.children, function (d, i) { d.setAttribute('aria-current', open && i === at); });
  }
  function settle() { place(left(at), right(at)); status(); }
  function reveal(list) {
    if (!motion) return;
    list.forEach(function (p) {
      var f = p && p.querySelector('figure');
      if (f) gsap.fromTo(f, { clipPath: 'circle(8% at 50% 55%)', scale: 0.94 }, { clipPath: 'circle(80% at 50% 55%)', scale: 1, duration: 0.9, ease: 'power2.out', clearProps: 'clipPath,transform' });
    });
  }

  function openBook() {
    if (open || busy) return;
    clearTimeout(timer);
    open = true; busy = true; at = 0; settle();
    book.classList.remove('closed'); book.classList.add('opening');
    var done = function () { cover.hidden = true; busy = false; book.classList.remove('opening'); };
    if (!motion) return done();
    gsap.to(cover, { rotateY: -180, z: 2, duration: 1.3, ease: 'power2.inOut', onComplete: done });
    reveal([right(0)]);
  }
  function closeBook() {
    if (busy) return;
    open = false; at = 0; cover.hidden = false; book.classList.add('closed');
    if (motion) { busy = true; gsap.fromTo(cover, { rotateY: -180 }, { rotateY: 0, duration: 1, ease: 'power2.inOut', onComplete: function () { busy = false; } }); }
    status();
  }

  function face(page, cls) {
    var f = document.createElement('div');
    f.className = 'p06-face ' + cls + (page && page.classList.contains('p06-titlepage') ? ' p06-titlepage' : '');
    if (page) f.innerHTML = page.innerHTML;
    [].forEach.call(f.querySelectorAll('img'), function (i) { i.loading = 'eager'; i.alt = ''; });
    return f;
  }
  function go(to) {
    if (!open || busy || to === at || to < 0 || to >= views()) return;
    var from = at, fwd = to > from;
    at = to;
    if (!motion) return settle();
    busy = true;
    var leaf = document.createElement('div'); leaf.className = 'p06-leaf'; leaf.setAttribute('aria-hidden', 'true');
    var front, back, start, end;
    if (single) {
      /* one page: the sheet lifts off the spine edge and away, or swings back down */
      front = face(right(fwd ? from : to), 'front'); leaf.appendChild(front);
      /* the reverse of the sheet carries the neighbouring page, so the leaf stays solid all the way over */
      var bi = fwd ? from - 1 : to + 1;
      back = bi >= 0 && bi < pages.length ? face(pages[bi], 'back') : face(null, 'back');
      leaf.appendChild(back);
      start = fwd ? 0 : -115; end = fwd ? -115 : 0;
      place(null, right(fwd ? to : from));
    } else {
      front = face(right(fwd ? from : to), 'front'); back = face(left(fwd ? to : from), 'back');
      leaf.appendChild(front); leaf.appendChild(back);
      start = fwd ? 0 : -180; end = fwd ? -180 : 0;
      place(left(fwd ? from : to), right(fwd ? to : from));
    }
    book.appendChild(leaf);
    var state = { r: start };
    function paint() {
      leaf.style.transform = 'translateZ(1px) rotateY(' + state.r + 'deg)';
      leaf.style.setProperty('--shade', (Math.sin(Math.min(Math.abs(state.r), 180) * Math.PI / 180) * 0.8).toFixed(3));
    }
    paint();
    gsap.to(state, { r: end, duration: single ? 0.65 : 1.05, ease: 'power2.inOut', onUpdate: paint, onComplete: function () {
      leaf.remove(); busy = false; settle();
    } });
    status();
    if (single && fwd) reveal([right(to)]);
  }
  function forward() { if (!open) openBook(); else go(at + 1); }
  function backward() { if (open && at === 0) closeBook(); else go(at - 1); }

  function buildDots() {
    dots.textContent = '';
    for (var i = 0; i < views(); i++) (function (i) {
      var b = document.createElement('button'); b.type = 'button';
      b.setAttribute('aria-label', single ? (i ? 'Go to page ' + i : 'Go to title page') : 'Go to spread ' + (i + 1));
      b.addEventListener('click', function () { if (!open) openBook(); setTimeout(function () { go(i); }, busy ? 1350 : 0); });
      dots.appendChild(b);
    })(i);
  }

  next.addEventListener('click', forward);
  prev.addEventListener('click', backward);
  cover.addEventListener('click', function (e) { e.stopPropagation(); openBook(); });
  book.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); forward(); } else if (e.key === 'ArrowLeft') { e.preventDefault(); backward(); }
  });
  var sx = null, sy = 0, swiped = false;
  book.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; swiped = false; });
  book.addEventListener('pointerup', function (e) {
    if (sx === null) return;
    var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
    if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) { swiped = true; dx < 0 ? forward() : backward(); }
  });
  book.addEventListener('pointercancel', function () { sx = null; });
  book.addEventListener('click', function (e) {
    if (swiped || !open) return;
    var r = book.getBoundingClientRect();
    e.clientX > r.left + r.width / 2 ? forward() : backward();
  });

  mq.addEventListener('change', function () {
    var page = single ? at : at * 2;
    single = mq.matches; book.classList.toggle('single', single);
    at = single ? page : Math.floor(page / 2);
    buildDots(); settle();
  });

  var inside = cover.querySelector('.p06-inside');
  inside.innerHTML = '<div class="p06-endpaper p06-titlepage">' + pages[0].innerHTML + '</div>';
  book.classList.toggle('single', single);
  book.classList.add('closed');
  cover.style.transform = 'translateZ(2px)';
  buildDots(); place(left(0), right(0)); status();

  if (!motion) return;
  /* opening sequence: the closed book is set down, then opens by itself */
  gsap.from('.p06-desk', { y: 120, rotateX: 38, rotateZ: -7, scale: 0.82, opacity: 0, duration: 1.4, ease: 'power3.out', transformPerspective: 1800, clearProps: 'transform,opacity' });
  gsap.from('.p06-intro > *', { y: 30, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power2.out' });
  timer = setTimeout(openBook, 2200);

  /* scroll storytelling: each page unfolds onto the table, its backing card drifting behind it */
  [].forEach.call(document.querySelectorAll('.p06-scene'), function (li, i) {
    var side = i % 2 ? -1 : 1, fig = li.querySelector('figure');
    gsap.fromTo(fig, { rotateX: 52, rotateZ: 6 * side, x: 110 * side, y: 80, opacity: 0.15 }, { rotateX: 0, rotateZ: 0, x: 0, y: 0, opacity: 1, ease: 'power1.out', scrollTrigger: { trigger: li, start: 'top 98%', end: 'top 48%', scrub: 0.5 } });
    gsap.fromTo(li.querySelector('.p06-mat'), { yPercent: 14 }, { yPercent: -7, ease: 'none', scrollTrigger: { trigger: li, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.from('.p06-sheet', { rotateX: 60, y: 90, transformOrigin: 'top center', transformPerspective: 1400, ease: 'power2.out', scrollTrigger: { trigger: '.p06-sheet', start: 'top bottom', end: 'top 75%', scrub: 0.6 } });
})();
