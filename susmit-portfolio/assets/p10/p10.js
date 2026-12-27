/* Project 10 — Mouse Trap. Watermark: Nisarg Raval */
(function () {
  'use strict';
  var S = window.SSV, motion = window.SC.motion;
  var $ = function (id) { return document.getElementById(id); };

  /* product viewer: thumbnails, arrows and swipe */
  var shots = [].slice.call(document.querySelectorAll('.p10-shot')), thumbs = [].slice.call($('thumbs').children), at = 0;
  function show(i) {
    i = (i + shots.length) % shots.length;
    if (i === at) return;
    var dir = i > at ? 1 : -1;
    shots[at].classList.remove('on'); shots[i].classList.add('on'); at = i;
    thumbs.forEach(function (t, k) { t.setAttribute('aria-pressed', k === i); });
    if (motion) gsap.fromTo(shots[i].firstElementChild, { rotateY: 55 * dir, x: 90 * dir, opacity: 0, transformPerspective: 1500 }, { rotateY: 0, x: 0, opacity: 1, duration: 0.7, ease: 'power3.out', overwrite: true, clearProps: 'all' });
  }
  thumbs.forEach(function (t, i) {
    t.addEventListener('click', function () { show(i); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); show(at + d); thumbs[at].focus(); }
    });
  });
  var box = $('shots'), sx = null, swiped = false;
  box.addEventListener('pointerdown', function (e) { sx = e.clientX; swiped = false; });
  box.addEventListener('pointerup', function (e) { if (sx !== null && Math.abs(e.clientX - sx) > 40) { swiped = true; show(at + (e.clientX < sx ? 1 : -1)); } sx = null; });
  box.addEventListener('pointercancel', function () { sx = null; });
  box.addEventListener('click', function (e) { if (swiped) { e.stopPropagation(); e.preventDefault(); swiped = false; } }, true);

  if (!motion) return;

  gsap.from('.p10-herocopy > *', { y: 46, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' });
  gsap.from('.p10-herostage', { rotateY: -48, rotateX: 12, z: -500, opacity: 0, transformPerspective: 1400, duration: 1.6, ease: 'power3.out' });
  gsap.fromTo('.p10-call', { '--draw': 0, opacity: 0 }, { '--draw': 1, opacity: 1, duration: 0.6, delay: 1.2, stagger: 0.25 });
  gsap.to('.p10-heroshot img', { yPercent: 7, scale: 1.14, ease: 'none', scrollTrigger: { trigger: '.p10-hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* image reveals: a shutter wipes up while the picture settles */
  gsap.utils.toArray('.p10-reveal').forEach(function (el) {
    var tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%' } });
    tl.fromTo(el, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1, ease: 'power3.inOut', clearProps: 'clipPath' })
      .from(el.querySelector('img'), { scale: 1.3, duration: 1.2, ease: 'power2.out', clearProps: 'transform' }, 0);
  });
  gsap.utils.toArray('.p10-reveal-text').forEach(function (el) {
    gsap.from(el.children, { x: -44, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 78%' } });
  });
  /* the alarm signal travels along the four steps */
  gsap.fromTo('.p10-flow li', { '--on': 0 }, { '--on': 1, stagger: 1, ease: 'none', scrollTrigger: { trigger: '#flow', start: 'top 85%', end: 'top 35%', scrub: 0.4 } });
  gsap.from('.p10-ideas li', { rotateY: -70, y: 50, opacity: 0, stagger: 0.08, duration: 0.8, scrollTrigger: { trigger: '.p10-ideas ul', start: 'top 85%' } });
  gsap.fromTo('.p10-finalshot img', { rotateY: 30, scale: 0.86 }, { rotateY: -6, scale: 1, ease: 'none', scrollTrigger: { trigger: '.p10-final', start: 'top 90%', end: 'top 10%', scrub: true } });

  /* pinned sections only on wide screens; gsap.matchMedia reverts everything if the window crosses the breakpoint */
  gsap.matchMedia().add('(min-width: 861px) and (min-height: 560px)', function () {
    var root = document.body; root.classList.add('p10-pinned');
    var track = $('track'), stages = gsap.utils.toArray('.p10-stage');
    function turn() {
      var mid = innerWidth / 2;
      stages.forEach(function (s) {
        var r = s.getBoundingClientRect(), d = S.clamp((r.left + r.width / 2 - mid) / innerWidth, -1, 1);
        s.firstElementChild.style.transform = 'rotateY(' + (-d * 34).toFixed(2) + 'deg) translateZ(' + (-Math.abs(d) * 160).toFixed(0) + 'px)';
      });
    }
    gsap.to(track, { x: function () { return -(track.scrollWidth - innerWidth); }, ease: 'none', onUpdate: turn, scrollTrigger: { trigger: '#dev', start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true, onRefresh: turn } });
    turn();

    var win = $('window'), paper = $('paper'), notes = [].slice.call($('notes').children);
    var img = paper.querySelector('img');
    var views = notes.map(function (li) { return { x: +li.dataset.x, y: +li.dataset.y, s: +li.dataset.s }; });
    var progress = 0;
    function frame() {
      var W = win.clientWidth, H = win.clientHeight, ratio = img.height / img.width || 985 / 1396;
      var fit = Math.min(1, H / (W * ratio));          /* whole sheet fits the window */
      var pos = progress * (views.length - 1), i = Math.min(views.length - 2, Math.floor(pos)), t = gsap.parseEase('power2.inOut')(S.clamp((pos - i - 0.2) / 0.6, 0, 1));
      var a = views[i], b = views[i + 1], s = fit * S.lerp(a.s, b.s, t);
      var x = W / 2 - S.lerp(a.x, b.x, t) * W * s, y = H / 2 - S.lerp(a.y, b.y, t) * W * ratio * s;
      paper.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
      var current = Math.round(pos);
      notes.forEach(function (li, k) { li.classList.toggle('on', k === current); });
    }
    var st = ScrollTrigger.create({ trigger: '#draw', start: 'top top', end: 'bottom bottom', onUpdate: function (self) { progress = self.progress; frame(); }, onRefresh: function (self) { progress = self.progress; frame(); } });
    img.loading = 'eager'; img.addEventListener('load', frame);
    frame(); ScrollTrigger.refresh();

    return function () {
      st.kill(); root.classList.remove('p10-pinned'); img.removeEventListener('load', frame);
      paper.style.transform = ''; notes.forEach(function (li) { li.classList.remove('on'); });
      stages.forEach(function (s) { s.firstElementChild.style.transform = ''; });
    };
  });
})();
