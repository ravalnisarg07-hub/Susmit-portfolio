/* Project 14 — Story Through Visual Art. Watermark: Nisarg Raval */
(function () {
  'use strict';
  var S = window.SSV, motion = window.SC.motion;
  var $ = function (id) { return document.getElementById(id); };
  var all$ = function (sel, el) { return [].slice.call((el || document).querySelectorAll(sel)); };

  /* ---------- eight panels / six after elimination ---------- */
  var tm = $('tm'), allBtn = $('all'), sixBtn = $('six');
  function setSix(isSix) {
    if (tm.classList.contains('six') === isSix) return;
    var items = [].slice.call(tm.children);
    if (motion) gsap.killTweensOf(items);
    var before = items.map(function (li) { return li.getBoundingClientRect(); });
    tm.classList.toggle('six', isSix);
    allBtn.setAttribute('aria-pressed', !isSix); sixBtn.setAttribute('aria-pressed', isSix);
    /* the viewer steps through only the panels that are on the wall */
    all$('li[data-cut] .sc-zoom', tm).forEach(function (b) { b.setAttribute('data-zoom', isSix ? 'time-off' : 'time'); });
    if (!motion) return;
    items.forEach(function (li, i) {
      var a = before[i], b = li.getBoundingClientRect();
      gsap.set(li, { clearProps: 'transform,opacity' });
      if (!b.width) return;
      if (!a.width) gsap.fromTo(li, { scale: 0.4, opacity: 0, rotationY: 90 }, { scale: 1, opacity: 1, rotationY: 0, duration: 0.6, delay: 0.25, clearProps: 'transform,opacity' });
      else {
        b = li.getBoundingClientRect();
        gsap.fromTo(li, { x: a.left - b.left, y: a.top - b.top, scale: a.width / b.width, transformOrigin: '0 0' }, { x: 0, y: 0, scale: 1, duration: 0.7, ease: 'power3.inOut', clearProps: 'transform,transformOrigin' });
      }
    });
    ScrollTrigger.refresh();
  }
  allBtn.addEventListener('click', function () { setSix(false); });
  sixBtn.addEventListener('click', function () { setSix(true); });

  /* ---------- chapter rail: works with or without animation ---------- */
  var index = $('index'), links = all$('a', index);
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var endSec = $('end');
  function mark() {
    var line = innerHeight * 0.5, on = -1;
    sections.forEach(function (s, i) { if (s.getBoundingClientRect().top < line) on = i; });
    links.forEach(function (a, i) { if (i === on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    index.classList.toggle('show', on >= 0 && endSec.getBoundingClientRect().top > line);
  }
  addEventListener('scroll', mark, { passive: true }); addEventListener('resize', mark); mark();

  /* ---------- artwork viewer: thumbnail strip, selected state, grow from / return to the wall ---------- */
  var seek = {};   /* per group: scroll a pinned sequence to panel n */
  var dlg = document.querySelector('.sc-viewer');
  if (dlg) {
    var big = dlg.querySelector('.sc-stage img'), strip = document.createElement('div'), list = [], opener = null, current = 0, closing = false;
    strip.className = 'p14-vstrip'; dlg.insertBefore(strip, dlg.querySelector('footer'));
    var srcOf = function (b) { return b.querySelector('img').getAttribute('src'); };
    var select = function () {
      list.forEach(function (b, i) { if (srcOf(b) === big.getAttribute('src')) current = i; });
      all$('button', strip).forEach(function (t, i) {
        if (i === current) { t.setAttribute('aria-current', 'true'); strip.scrollLeft = t.offsetLeft - strip.clientWidth / 2 + t.offsetWidth / 2; }
        else t.removeAttribute('aria-current');
      });
    };
    new MutationObserver(select).observe(big, { attributes: true, attributeFilter: ['src'] });
    /* shared viewer exposes prev/next buttons, so a thumbnail steps to its picture with them */
    var goTo = function (n) {
      var step = n > current ? 'next' : 'prev', k = Math.abs(n - current), btn = dlg.querySelector('[data-a=' + step + ']');
      while (k--) { btn.click(); }
      current = n; select();
    };
    var flip = function (from, back) {
      if (!motion || !big.animate || !from) return null;
      var r = from.getBoundingClientRect(), t = big.getBoundingClientRect();
      if (!r.width || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return null;
      var sc = Math.min(r.width, r.height) / Math.min(t.width, t.height);
      var small = 'translate(' + (r.left + r.width / 2 - t.left - t.width / 2) + 'px,' + (r.top + r.height / 2 - t.top - t.height / 2) + 'px) scale(' + sc + ')';
      return big.animate(back ? [{ transform: 'none' }, { transform: small }] : [{ transform: small }, { transform: 'none' }], { duration: back ? 280 : 420, easing: 'cubic-bezier(.2,.7,.2,1)', fill: back ? 'forwards' : 'none' });
    };
    all$('[data-zoom]').forEach(function (b) {
      b.addEventListener('click', function () {
        list = all$('[data-zoom="' + b.getAttribute('data-zoom') + '"]'); opener = b; current = list.indexOf(b);
        strip.innerHTML = ''; strip.hidden = list.length < 2;
        list.forEach(function (item, i) {
          var t = document.createElement('button'), im = document.createElement('img');
          t.type = 'button'; t.setAttribute('aria-label', 'Show image ' + (i + 1)); im.src = srcOf(item); im.alt = '';
          t.appendChild(im); t.addEventListener('click', function () { goTo(i); }); strip.appendChild(t);
        });
        select(); flip(b.querySelector('img'), false);
      });
    });
    var close = function () {
      if (closing) return;
      var target = list[current], group = target && target.getAttribute('data-zoom');
      if (target && target !== opener && seek[group]) seek[group](current);
      if (!motion) { dlg.close(); return; }
      closing = true; dlg.classList.add('p14-closing');
      var anim = flip(target && target.querySelector('img'), true);
      setTimeout(function () { if (anim) anim.cancel(); dlg.close(); dlg.classList.remove('p14-closing'); closing = false; }, 280);
    };
    dlg.addEventListener('click', function (e) { if (e.target.getAttribute && e.target.getAttribute('data-a') === 'close') { e.stopPropagation(); close(); } }, true);
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    dlg.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); close(); } });
    dlg.addEventListener('close', function () {
      all$('.p14-seen').forEach(function (b) { b.classList.remove('p14-seen'); });
      var target = list[current]; if (!target) return;
      target.classList.add('p14-seen');
      if (target.getClientRects().length && getComputedStyle(target).visibility !== 'hidden') target.focus({ preventScroll: true });
    });
  }

  if (!motion) return;

  /* ---------- opening: the screen opens like a cinema mask, words rise, panels arrive from three depths ---------- */
  gsap.fromTo('.p14-bars i', { scaleY: 1 }, { scaleY: 0, duration: 1.3, ease: 'power3.inOut' });
  gsap.from('.p14-lamp', { opacity: 0, duration: 2.2, delay: 0.5, ease: 'power1.inOut' });
  gsap.from('.p14-d', { z: -700, y: 120, opacity: 0, duration: 1.5, delay: 0.55, stagger: 0.22, ease: 'power3.out' });
  gsap.from('.p14 h1 .p14-mask > span', { yPercent: 115, duration: 1, delay: 0.75, stagger: 0.13, ease: 'power4.out' });
  gsap.from('.p14-herocopy > :not(h1)', { y: 34, opacity: 0, duration: 0.9, delay: 1.15, stagger: 0.14, ease: 'power2.out' });
  var out = { trigger: '.p14-hero', start: 'top top', end: 'bottom top', scrub: true };
  [['.p14-d1', -20, -24], ['.p14-d2', 24, -44], ['.p14-d3', 0, 20]].forEach(function (d) {
    gsap.fromTo(d[0], { xPercent: 0, yPercent: 0 }, { xPercent: d[1], yPercent: d[2], ease: 'none', immediateRender: false, scrollTrigger: out });
  });
  gsap.to('.p14-herocopy', { y: -90, opacity: 0.2, ease: 'none', scrollTrigger: out });
  var path = $('draw'), len = path.getTotalLength();
  gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 3, delay: 1, ease: 'power1.inOut', onComplete: function () { path.style.strokeDasharray = 'none'; } });
  gsap.utils.toArray('.p14-map').forEach(function (m) {
    gsap.fromTo(m, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: m.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ---------- wide screens pin chapters II and III; narrow or short ones run vertically ---------- */
  var mm = gsap.matchMedia();
  mm.add('(min-width: 861px) and (min-height: 560px)', function () {
    document.body.classList.add('pin');
    var off = [];

    /* chapter I: the panel on the easel turns over as each paragraph reaches the middle */
    var leaves = all$('.p14-leaf'), train = $('train');
    function leaf(i) { leaves.forEach(function (l, k) { l.classList.toggle('on', k === i); }); }
    all$('.p14-para').forEach(function (a, i) {
      ScrollTrigger.create({ trigger: a, start: 'top 55%', end: 'bottom 55%', onToggle: function (st) { if (st.isActive) leaf(i); } });
    });
    ScrollTrigger.create({ trigger: '.p14-paras', start: 'top 55%', end: 'bottom 60%', onUpdate: function (st) { train.style.setProperty('--at', (st.progress * 100).toFixed(1) + '%'); } });

    /* chapter II: scrolling carries the eight panels past, each turning as it crosses the middle */
    var run = $('chapter-2'), windows = $('windows'), rail = $('rail'), panes = gsap.utils.toArray(windows.children);
    function ride(p) {
      var first = panes[0], last = panes[panes.length - 1], travel = last.offsetLeft - first.offsetLeft;
      var x = -travel * p, mid = first.offsetLeft + first.offsetWidth / 2, near = Math.round(p * (panes.length - 1));
      windows.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
      panes.forEach(function (li, i) {
        var d = S.clamp((li.offsetLeft + li.offsetWidth / 2 + x - mid) / window.innerWidth, -1, 1);
        li.style.transform = 'perspective(1100px) rotateY(' + (-d * 42).toFixed(1) + 'deg) scale(' + (1 - Math.min(0.24, Math.abs(d) * 0.4)).toFixed(3) + ')';
        li.style.opacity = (1 - Math.abs(d) * 0.55).toFixed(2);
        li.classList.toggle('on', i === near);
      });
      rail.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    }
    var ridden = ScrollTrigger.create({ trigger: run, start: 'top top', end: 'bottom bottom', onUpdate: function (st) { ride(st.progress); }, onRefresh: function (st) { ride(st.progress); } });
    ride(ridden.progress);
    var jump = function (y) { window.scrollTo({ top: y, behavior: 'instant' }); ScrollTrigger.update(); };
    seek.drafts = function (i) { jump(ridden.start + (ridden.end - ridden.start) * i / (panes.length - 1) + 1); };
    panes.forEach(function (li, i) {
      var btn = li.querySelector('button');
      function f(e) { if (!dlg || (!dlg.open && e.target.matches(':focus-visible'))) seek.drafts(i); }
      btn.addEventListener('focus', f); off.push(function () { btn.removeEventListener('focus', f); });
    });

    /* chapter III: each matchstick panel irises open over the last, which tips back into the dark */
    var slides = gsap.utils.toArray('.p14-slide'), thumbs = all$('#strip button'), pin = $('seqpin'), seqAt = -1;
    function seq(p) {
      var pos = p * (slides.length - 1);
      slides.forEach(function (s, i) {
        var enter = S.clamp((pos - (i - 1) - 0.25) / 0.65, 0, 1), leave = S.clamp((pos - i - 0.25) / 0.65, 0, 1);
        var e = enter * enter * (3 - 2 * enter);
        s.style.visibility = enter > 0 && leave < 1 ? 'visible' : 'hidden';
        s.style.zIndex = i;
        s.style.clipPath = i && e < 1 ? 'circle(' + (e * 75).toFixed(1) + '% at 50% 50%)' : 'none';
        s.style.opacity = (1 - leave).toFixed(2);
        s.style.transform = 'translate3d(0,' + (-leave * 6).toFixed(1) + '%,' + (-leave * 320 + (1 - e) * 120).toFixed(0) + 'px) rotateX(' + (leave * 24).toFixed(1) + 'deg)';
      });
      /* warm the room as the red panels (5, 6, 7) arrive */
      pin.parentNode.style.setProperty('--heat', S.clamp(1 - Math.abs(pos - 5.2) / 2.4, 0, 1).toFixed(2));
      var n = Math.min(slides.length - 1, Math.max(0, Math.round(pos)));
      if (n !== seqAt) { seqAt = n; thumbs.forEach(function (t, i) { if (i === n) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); }); }
    }
    var seqST = ScrollTrigger.create({ trigger: '#chapter-3', start: 'top top', end: 'bottom bottom', onUpdate: function (st) { seq(st.progress); }, onRefresh: function (st) { seq(st.progress); } });
    seq(seqST.progress);
    seek.matches = function (i) { jump(seqST.start + (seqST.end - seqST.start) * i / (slides.length - 1) + 1); };
    thumbs.forEach(function (t, i) {
      function f() { window.scrollTo(0, seqST.start + (seqST.end - seqST.start) * i / (slides.length - 1) + 1); }
      t.addEventListener('click', f); off.push(function () { t.removeEventListener('click', f); });
    });

    ['#chapter-2', '#chapter-3'].forEach(function (sel) {
      gsap.fromTo(sel, { clipPath: 'inset(0% 7% 0% 7% round 34px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: sel, start: 'top bottom', end: 'top 25%', scrub: true } });
    });

    return function () {
      document.body.classList.remove('pin'); seek = {};
      off.forEach(function (f) { f(); });
      panes.concat(slides, [windows, rail]).forEach(function (el) { el.removeAttribute('style'); });
      panes.forEach(function (li) { li.classList.remove('on'); });
      pin.parentNode.style.removeProperty('--heat');
    };
  });
  mm.add('(max-width: 860px), (max-height: 559px)', function () {
    all$('.p14-windows li').forEach(function (li, i) {
      gsap.fromTo(li, { rotationY: i % 2 ? 24 : -24, x: i % 2 ? 36 : -36, opacity: 0.15, transformPerspective: 900 }, { rotationY: 0, x: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: li, start: 'top 95%', end: 'top 55%', scrub: true } });
    });
    all$('.p14-slide figure').forEach(function (f) {
      gsap.fromTo(f, { clipPath: 'circle(18% at 50% 50%)', scale: 0.92 }, { clipPath: 'circle(75% at 50% 50%)', scale: 1, ease: 'none', clearProps: 'clipPath', scrollTrigger: { trigger: f.parentNode, start: 'top 92%', end: 'top 50%', scrub: true } });
    });
    all$('.p14-inline').forEach(function (f) {
      gsap.from(f, { rotationX: 30, y: 40, opacity: 0, transformPerspective: 900, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: f, start: 'top 90%' } });
    });
  });

  /* ---------- text, grids, chapter entrances and exits ---------- */
  gsap.utils.toArray('.p14-title').forEach(function (h) {
    gsap.from(h.children, { y: 46, opacity: 0, rotationX: -55, transformPerspective: 900, stagger: 0.12, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 84%' } });
  });
  gsap.utils.toArray('.p14-para').forEach(function (a) {
    gsap.from(a.querySelectorAll('h3, p'), { y: 34, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: a, start: 'top 84%' } });
  });
  gsap.utils.toArray('.p14-tm li').forEach(function (li, i) {
    gsap.from(li, { z: -420, y: 60, rotationY: i % 2 ? 40 : -40, opacity: 0, duration: 0.9, delay: (i % 4) * 0.1, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: li, start: 'top 92%' } });
  });
  gsap.utils.toArray('.p14-notes article').forEach(function (a, i) {
    gsap.fromTo(a, { y: 50 + i * 40 }, { y: 0, ease: 'none', scrollTrigger: { trigger: '.p14-notes', start: 'top bottom', end: 'top 35%', scrub: true } });
  });
  gsap.from('.p14-trans li', { x: -40, opacity: 0, stagger: 0.18, scrollTrigger: { trigger: '.p14-trans', start: 'top 82%' } });
  gsap.utils.toArray('.p14-chapter').forEach(function (s) {
    var inner = s.querySelector('.p14-exit');
    gsap.fromTo(inner, { opacity: 1 }, { opacity: 0.25, ease: 'none', immediateRender: false, scrollTrigger: { trigger: s, start: 'bottom 55%', end: 'bottom 5%', scrub: true } });
  });

  /* ---------- ending: the light opens on the last panel, then the thanks ---------- */
  var end = { trigger: '.p14-end', start: 'top 80%', end: 'top 15%', scrub: 0.5 };
  gsap.fromTo('.p14-spot', { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, ease: 'none', scrollTrigger: end });
  gsap.fromTo('.p14-last', { clipPath: 'circle(0% at 50% 50%)', rotation: -6, y: 60 }, { clipPath: 'circle(80% at 50% 50%)', rotation: 0, y: 0, ease: 'none', clearProps: 'clipPath', scrollTrigger: end });
  gsap.from('.p14-end h2, .p14-end > p, .p14-again', { y: 40, opacity: 0, stagger: 0.2, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.p14-end h2', start: 'top 92%' } });
  addEventListener('load', function () { ScrollTrigger.refresh(); mark(); });
})();
