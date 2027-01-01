/* Watermark: Nisarg Raval */
/* Susmit S. Vaishnav — portfolio home
 *
 * Story, in order:
 *   1. Susmit fades up out of the dark in his presenting pose (open hands) and settles; WELCOME reveals letter by letter.
 *   2. He is a 2.5D rig: hair, head, torso and both arms are separate layers with their own pivots, so the head, hair,
 *      shoulders and hands move with the cursor and with a gentle idle, under a moving key light and rim light.
 *   3. On the first scroll the 19 project covers swing in round him and take their places on a 3D ring.
 *   4. From then on the ring turns by itself (time-based, never scroll-based) and his hands gently sway with it.
 *   5. Scroll on: skills, about, what he does, toolkit, contact.
 */
(function () {
  "use strict";

  var projects = window.PORTFOLIO_PROJECTS || [];
  var $ = function (id) { return document.getElementById(id); };
  var hero = $("home"), stage = $("stage"), welcome = $("welcome"), avatar = $("avatar");
  var avCanvas = $("avatarCanvas"), orbit = $("orbit"), fxBack = $("fxBack"), fxFront = $("fxFront"), hint = $("scrollHint");
  var actx = avCanvas.getContext("2d"), bctx = fxBack.getContext("2d"), fctx = fxFront.getContext("2d");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ───────── helpers ───────── */
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function sm(v, a, b) { var t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  function easeBack(t) { var c = 1.35; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }

  /* ───────── character rig (2.5D): five cut-out layers drawn in the 1145×832 space of the supplied artwork ───────── */
  var CW = 1480, CH = 1149, PAD = 60, CH2 = CH + PAD;   // PAD = transparent headroom above the figure (both assets)   // the open-hands figure, cropped tight to his silhouette (assets/char/hero-open.webp)
  var heroImg = new Image(), foldImg = new Image(), ready = false, readyAt = 0, loadedCount = 0;
  function imageDone() { if (++loadedCount === 2) ready = true; }
  heroImg.onload = heroImg.onerror = imageDone;
  foldImg.onload = foldImg.onerror = imageDone;
  heroImg.src = "assets/char/hero-open.webp";
  foldImg.src = "assets/char/hero-folded.webp";     // same canvas, pre-aligned to the open pose's head
  // The folded-arms pose is drawn 3% larger, growing upwards from the bottom edge, so its hair reaches about 28 rows
  // above the artwork's own canvas. HEAD is the extra canvas above it that keeps the whole head on screen.
  var HEAD = 48;
  avCanvas.width = CW; avCanvas.height = CH2 + HEAD;

  /* ───────── intro state: one GSAP timeline writes these, the render loop only reads them ───────── */
  var I = { char: 0, open: 0, rings: 0, ringDraw: 0, cards: 0 };
  var introDone = false;

  /* ───────── layout ───────── */
  var word = welcome.querySelector(".welcome-word");
  function fitWelcome(size) {        // never let the big word run off the screen, whatever font is in use
    var lines = [0];
    [].forEach.call(word.children, function (el) {
      if (el.classList.contains("wbr")) { if (getComputedStyle(el).display !== "none") lines.push(0); return; }
      lines[lines.length - 1] += el.offsetWidth;
    });
    var widest = Math.max.apply(null, lines), room = word.clientWidth * 0.92;
    if (widest > room) word.style.fontSize = (size * room / widest).toFixed(1) + "px";
  }

  var W = 0, H = 0, S = 1, L = 0, T = 0, cx = 0, cy = 0, Rx = 1, Rz = 1, cardW = 120, cardH = 86, dpr = 1;
  // M = places on the ring (fewer than the number of projects, so covers never pile up); ROLL = how far the ring leans, right side high
  var M = 14, ROLL = 0.11;
  var palmL = { x: 0, y: 0 }, palmR = { x: 0, y: 0 }, chest = { x: 0, y: 0 };

  // measured guard: after the computed fit, make sure the rendered letters really are inside the screen
  function keepWordOnScreen() {
    var sp = [].filter.call(word.children, function (el) { return el.offsetWidth; });
    for (var i = 0; i < 4 && sp.length; i++) {
      var rs = sp.map(function (el) { return el.getBoundingClientRect(); });
      var left = Math.min.apply(null, rs.map(function (r) { return r.left; }));
      var right = Math.max.apply(null, rs.map(function (r) { return r.right; }));
      var vw = document.documentElement.clientWidth, room = vw - 16;
      if (left >= 8 && right <= vw - 8) break;
      var fsNow = parseFloat(getComputedStyle(word).fontSize);
      word.style.fontSize = (fsNow * Math.min(1, room / Math.max(1, right - left))).toFixed(1) + "px";
    }
  }

  function layout() {
    W = stage.clientWidth; H = stage.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    var narrow = W <= 740;
    // the figure: on desktop he fills ~81% of the stage height with his head just under the top; on phones he fills the width
    S = narrow ? (W * 1.12) / CW : (H * 0.81) / CH;
    var cw = CW * S, ch = CH * S;
    L = W / 2 - cw / 2;
    T = narrow ? H - ch - H * 0.1 : H * 0.19;
    avatar.style.width = cw + "px"; avatar.style.height = ch + "px";
    avCanvas.style.top = (-(PAD + HEAD) * S).toFixed(2) + "px"; avCanvas.style.height = ((CH2 + HEAD) * S).toFixed(2) + "px";   // the figure itself stays exactly where it was
    avatar.style.left = L + "px"; avatar.style.top = T + "px";

    // WELCOME: desktop puts it top-left, clear of the figure; phones keep it centred above him
    var fs;
    if (narrow) {
      fs = clamp(W * 0.2, 48, W * 0.3);
      welcome.style.left = "0px"; welcome.style.right = "0px"; welcome.style.width = "auto";
      welcome.style.textAlign = "center";
      word.style.fontSize = fs.toFixed(1) + "px"; fitWelcome(fs); keepWordOnScreen();
      welcome.style.top = Math.max(70, T - 40 - welcome.offsetHeight) + "px";
    } else {
      fs = clamp(W * 0.078, 56, 150);
      welcome.style.left = "clamp(28px, 5vw, 96px)"; welcome.style.right = "auto";
      welcome.style.width = Math.min(W * 0.36, 640) + "px"; welcome.style.textAlign = "left";
      word.style.fontSize = fs.toFixed(1) + "px"; fitWelcome(fs); keepWordOnScreen();
      welcome.style.top = (H * 0.2).toFixed(0) + "px";
    }

    // ORBIT: its back passes behind the shoulders and its front across the torso, staying above both hands
    cx = W / 2;
    var span;
    if (narrow) { span = W * 0.46; Rx = span * 0.9; Rz = Rx * 0.64; cy = T + ch * 0.39; }   // phones: deeper ellipse, so 19 covers separate vertically
    else        { span = Math.min(W * 0.37, 720, H * 0.6); Rx = span * 0.88; Rz = Rx * 0.45; cy = H * 0.485; }
    M = Math.min(N, narrow ? 11 : 14); ROLL = narrow ? 0.05 : 0.11;
    palmL = { x: L + 0.097 * cw, y: T + 0.741 * ch };      // his open palms, from the figure's own geometry
    palmR = { x: L + 0.834 * cw, y: T + 0.628 * ch };
    chest = { x: L + 0.49 * cw, y: T + 0.37 * ch };
    cardW = (narrow ? clamp(span * 0.56, 84, 150) : clamp(span * 0.33, 96, 240)) * 0.94; cardH = cardW * 0.667;

    [fxBack, fxFront].forEach(function (c) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); });
    bctx.setTransform(dpr, 0, 0, dpr, 0, 0); fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cards.forEach(function (c) { c.el.style.width = cardW + "px"; c.el.style.height = cardH + "px"; });
  }

  /* ───────── project cards (covers only — no names on the home page) ───────── */
  var cards = projects.map(function (project, i) {
    var a = document.createElement("a");
    a.className = "orbit-card " + (i % 2 ? "glow-v" : "glow-c");
    a.href = "projects/" + project.slug + ".html";
    a.setAttribute("aria-label", "Open project " + (i + 1) + " of " + projects.length + ": " + project.title);
    a.tabIndex = -1;
    var img = document.createElement("img");
    img.src = project.thumb || project.cover; img.alt = ""; img.draggable = false; img.decoding = "async";
    a.appendChild(img);
    orbit.appendChild(a);
    return { el: a, live: false, front: false, u: 0 };
  });
  var hovering = 0;
  cards.forEach(function (c) {
    c.el.addEventListener("pointerenter", function () { hovering++; });
    c.el.addEventListener("pointerleave", function () { hovering = Math.max(0, hovering - 1); });
    // keyboard users: the focused project swings round to the front and the ring waits there
    c.el.addEventListener("focus", function () {
      if (!c.el.matches(":focus-visible")) return;
      focused = true; spin = 0; kick = -c.u * Math.PI * 2 / M;
    });
    c.el.addEventListener("blur", function () { focused = false; });
  });
  var focused = false;

  var N = Math.max(cards.length, 1);
  var FOCAL = 1500;
  var TILT = 0.44, pxo = 0;
  function project3d(th) {
    var cs = Math.cos(th), sn = Math.sin(th);
    var wz = Rz * cs, s = FOCAL / (FOCAL - wz);
    var dx = Rx * sn * s;
    return { x: cx + pxo + dx, y: cy + wz * TILT * s - dx * ROLL, s: s, cs: cs, sn: sn };
  }
  function projectK(th, kr) {
    var cs = Math.cos(th), sn = Math.sin(th);
    var wz = Rz * kr * cs, s = Math.min(FOCAL / Math.max(300, FOCAL - wz), 2.2);
    var dx = Rx * kr * sn * s;
    return { x: cx + pxo + dx, y: cy + wz * TILT * s - dx * ROLL, s: s, cs: cs, sn: sn };
  }
  // a second, wider ring of light just below the covers, leaning a little less (decoration only)
  function project3dB(th) {
    var cs = Math.cos(th), sn = Math.sin(th), R2 = Rx * 1.17, Z2 = Rz * 1.16;
    var wz = Z2 * cs, s = FOCAL / (FOCAL - wz);
    var dx = R2 * sn * s;
    return { x: cx + pxo + dx, y: cy + cardH * 0.34 + wz * TILT * s - dx * ROLL * 0.6, s: s, cs: cs, sn: sn };
  }

  /* ───────── scroll + pointer state ───────── */
  var target = 0, prog = 0, triggered = false, autoT = 0, SEQ_SECONDS = 6.5;
  var mx = 0, my = 0, tmx = 0, tmy = 0;
  var spin = 0, kick = 0, dragging = false, dragMoved = 0, lastDX = 0, ui = document.getElementById("orbitUi");
  function readScroll() {
    var r = hero.getBoundingClientRect();
    var span = Math.max(1, hero.offsetHeight - stage.clientHeight);
    target = clamp(-r.top / span, 0, 1);
  }
  window.addEventListener("scroll", readScroll, { passive: true });
  window.addEventListener("pointermove", function (e) {
    tmx = (e.clientX / window.innerWidth - 0.5) * 2; tmy = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });
  window.addEventListener("resize", function () { layout(); readScroll(); });

  // drag anywhere on the stage to spin the ring by hand; it carries on turning with the momentum
  stage.style.touchAction = "pan-y";
  stage.addEventListener("pointerdown", function (e) {
    if (prog < 0.62 || e.button > 0 || (e.target.closest && e.target.closest("button"))) return;
    dragging = true; dragMoved = 0; lastDX = e.clientX; spin = 0;
  });
  window.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    var d = e.clientX - lastDX; lastDX = e.clientX; dragMoved += Math.abs(d);
    var a = d / Math.max(Rx, 1) * 1.15;
    rot += a; spin = a / Math.max(0.008, 0.016);
    if (dragMoved > 6) stage.classList.add("dragging");
  });
  function endDrag() { dragging = false; stage.classList.remove("dragging"); }
  window.addEventListener("pointerup", endDrag); window.addEventListener("pointercancel", endDrag);
  orbit.addEventListener("click", function (e) { if (e.detail && dragMoved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);   // e.detail is 0 for the Enter key
  if (ui) ui.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    kick += (b.dataset.dir === "next" ? -1 : 1) * (Math.PI * 2 / M);
  });

  /* ───────── character drawing (2.5D rig) ───────── */
  var entered = 0, heroNote = document.getElementById("heroNote");
  var hair = { x: 0, y: 0 };
  var rimC = document.createElement("canvas"); rimC.width = CW; rimC.height = CH;
  var rctx = rimC.getContext("2d");
  // how much of a sideways lean reaches a given height: nothing at the hips, most at the shoulders and head
  function leanAt(y, lean) { return lean * Math.pow(clamp(1 - (y - 286) / (CH - 286), 0, 1.25), 1.5); }
  function rimLight(dx, dy, c0, c1, a) {
    rctx.globalCompositeOperation = "copy"; rctx.drawImage(avCanvas, 0, 0);
    rctx.globalCompositeOperation = "destination-out"; rctx.drawImage(avCanvas, -dx, -dy);   // what is left is the edge that faces the light
    rctx.globalCompositeOperation = "source-in";
    var g = rctx.createLinearGradient(0, 0, CW, CH); g.addColorStop(0, c0); g.addColorStop(1, c1);
    rctx.fillStyle = g; rctx.fillRect(0, 0, CW, CH);
    actx.globalCompositeOperation = "source-atop"; actx.globalAlpha = a; actx.drawImage(rimC, 0, 0);
    actx.globalAlpha = 1; actx.globalCompositeOperation = "source-over";
  }
  // Two scratch layers, each masked by a soft band that sweeps down the body: the open pose shows above the band, the folded pose below it.
  var tmpF = document.createElement("canvas"), tmpO = document.createElement("canvas");
  tmpF.width = tmpO.width = CW; tmpF.height = tmpO.height = CH2;
  var fctxT = tmpF.getContext("2d"), octxT = tmpO.getContext("2d");
  function bandMask(c, y0, y1, openAbove) {
    var g = c.createLinearGradient(0, y0, 0, y1);
    if (openAbove) { g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(1, "rgba(0,0,0,0)"); }
    else           { g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,1)"); }
    c.globalCompositeOperation = "destination-in";
    c.fillStyle = g; c.fillRect(0, 0, CW, CH2);
    c.globalCompositeOperation = "source-over";
  }
  function drawAvatar(t, dt, te, p) {
    actx.clearRect(0, 0, CW, CH2 + HEAD);
    if (!ready) return;
    var k = I.open;                                     // 0 = folded arms, 1 = open hands
    // one scale for the whole figure (both poses), so the seam between them never shifts
    var sc = 1 + 0.03 * (1 - k);
    actx.save();
    actx.translate(CW * 0.5, CH2 + HEAD); actx.scale(sc, sc); actx.translate(-CW * 0.5, -CH2);
    if (k >= 0.999) { actx.drawImage(heroImg, 0, 0, CW, CH2); actx.restore(); return; }
    var band = 80, m = -band + (CH2 + 2 * band) * k;    // the sweep line moves down through the body
    fctxT.clearRect(0, 0, CW, CH2); octxT.clearRect(0, 0, CW, CH2);
    fctxT.drawImage(foldImg, 0, 0, CW, CH2); bandMask(fctxT, m - band, m + band, false);
    octxT.drawImage(heroImg, 0, 0, CW, CH2); bandMask(octxT, m - band, m + band, true);
    actx.drawImage(tmpF, 0, 0);
    actx.drawImage(tmpO, 0, 0);
    actx.restore();
  }

  /* ───────── light effects ───────── */
  var particles = [];
  var dust = [];
  var bokeh = [];
  for (var bq = 0; bq < 26; bq++) bokeh.push({ x: Math.random(), y: Math.random(), z: Math.random(), ph: Math.random() * 6.28, warm: Math.random() > 0.35 });
  for (var d = 0; d < 46; d++) dust.push({ x: Math.random(), y: Math.random(), z: Math.random(), ph: Math.random() * 6.28 });

  function spawn(x, y, hue, spread) {
    particles.push({
      x: x, y: y, vx: (Math.random() - 0.5) * spread, vy: (Math.random() - 0.5) * spread - 8,
      life: 0, max: 0.55 + Math.random() * 0.6, r: 2 + Math.random() * 4.5, hue: hue
    });
  }
  function glow(ctx, x, y, r, rgb, a) {
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(" + rgb + "," + a + ")");
    g.addColorStop(0.4, "rgba(" + rgb + "," + (a * 0.35) + ")");
    g.addColorStop(1, "rgba(" + rgb + ",0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
  }
  function unusedOrb(u, side) {
    var to = side < 0 ? palmL : palmR;
    var e = easeOut(u);
    var x = lerp(chest.x, to.x, e);
    var y = lerp(chest.y, to.y, e) - Math.sin(Math.PI * u) * H * 0.11;
    return { x: x, y: y };
  }
  function drawFx(t, dt, p, rot) {
    bctx.clearRect(0, 0, W, H); fctx.clearRect(0, 0, W, H);
    bctx.globalCompositeOperation = "lighter"; fctx.globalCompositeOperation = "lighter";

    // atmosphere: a warm halo behind his head that swells in on entrance, and slow bokeh motes with depth parallax
    var hk = reduce ? 1 : entered;
    if (hk > 0.01 && W > 0) {
      var hx = L + 727 * S - mx * 10, hy = T + 200 * S;
      glow(bctx, hx, hy, Math.max(W, H) * 0.34 * (0.7 + 0.3 * hk), "255,214,150", 0.13 * hk);
      glow(bctx, hx, hy + 60 * S, Math.max(W, H) * 0.24 * (0.7 + 0.3 * hk), "120,215,225", 0.07 * hk);
      for (var bi = 0; bi < bokeh.length; bi++) {
        var bk = bokeh[bi];
        var by = ((bk.y - t * 0.012 * (0.3 + bk.z)) % 1 + 1) % 1;
        var bx = bk.x * W + Math.sin(t * 0.25 + bk.ph) * 18 * bk.z - mx * 26 * bk.z;
        var ba = (0.05 + 0.06 * Math.abs(Math.sin(t * 0.5 + bk.ph))) * hk * (0.5 + bk.z * 0.6);
        glow(bctx, bx, by * H, 5 + bk.z * 16, bk.warm ? "255,222,170" : "170,220,255", ba);
      }
    }
    // drifting dust
    if (!reduce) {
      for (var i = 0; i < dust.length; i++) {
        var q = dust[i];
        var yy = ((q.y - t * 0.006 * (0.4 + q.z)) % 1 + 1) % 1;
        var tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.8 + q.ph));
        bctx.fillStyle = "rgba(150,225,255," + (0.16 * tw * (0.4 + q.z)) + ")";
        bctx.fillRect(q.x * W, yy * H, 1 + q.z * 1.6, 1 + q.z * 1.6);
      }
    }

    // two fine rings the projects travel on
    var ringA = I.rings;
    if (ringA > 0.01) {
      var step = 90;
      function ring(proj, ctx, a, w, dash, color, back) {
        ctx.lineWidth = w; ctx.strokeStyle = color.replace("A", (a * ringA).toFixed(3));
        ctx.setLineDash(dash); ctx.lineDashOffset = -t * 26 * (dash.length ? 1 : 0);
        var started = false; ctx.beginPath();
        for (var s2 = 0, lim = Math.round(step * I.ringDraw); s2 <= lim; s2++) {
          var pp = proj(s2 / step * Math.PI * 2);
          var ok = back ? pp.cs < 0 : pp.cs >= 0;
          if (ok) { if (!started) { ctx.moveTo(pp.x, pp.y); started = true; } else ctx.lineTo(pp.x, pp.y); } else started = false;
        }
        ctx.stroke(); ctx.setLineDash([]);
      }
      bctx.globalCompositeOperation = "source-over"; fctx.globalCompositeOperation = "source-over";
      [[project3d, 1], [project3dB, 0.7]].forEach(function (r) {
        var k = r[1], line = "rgba(196,204,226,A)";
        ring(r[0], bctx, 0.26 * k, 1, [], line, true);
        ring(r[0], fctx, 0.44 * k, 1, [], line, false);
      });
      // the front lines pass behind his hands: erase them wherever a hand is, following the figure's pointer tilt
      if (ready) {
        fctx.globalCompositeOperation = "destination-out";
        var tilt = new DOMMatrix(avatar.style.transform || "none"), ox = L + CW * S / 2, oy = T + CH * S;
        var onScreen = function (x, y) { var q = tilt.transformPoint(new DOMPoint(x - ox, y - oy)); return [ox + q.x / q.w, oy + q.y / q.w]; };
        [[0, 805, 265, 215], [1225, 655, 255, 230]].forEach(function (h) {   // hand areas in the figure artwork
          var x = L + h[0] * S, y = T + (h[1] - PAD) * S;
          var p0 = onScreen(x, y), px = onScreen(x + h[2] * S, y), py = onScreen(x, y + h[3] * S);
          fctx.setTransform(dpr * (px[0] - p0[0]) / h[2], dpr * (px[1] - p0[1]) / h[2], dpr * (py[0] - p0[0]) / h[3], dpr * (py[1] - p0[1]) / h[3], dpr * p0[0], dpr * p0[1]);
          [[-2, 0], [2, 0], [0, -2], [0, 2], [0, 0]].forEach(function (n) {   // a hair wider than the hand, so no line fringes its edge
            fctx.drawImage(heroImg, h[0], h[1], h[2], h[3], n[0], n[1], h[2], h[3]);
          });
        });
        fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      bctx.globalCompositeOperation = "lighter"; fctx.globalCompositeOperation = "lighter";
    }

    // the covers leave from his open palms: a soft champagne glow rises on both while they swing in
    var pg = sm(p, 0.2, 0.32) * (1 - sm(p, 0.46, 0.7));
    if (pg > 0.01) { [palmL, palmR].forEach(function (pm) { glow(fctx, pm.x, pm.y, 90 * S, "255,222,160", 0.55 * pg); glow(fctx, pm.x, pm.y, 46 * S, "140,240,230", 0.4 * pg); }); }

    // particles
    for (var k = particles.length - 1; k >= 0; k--) {
      var pa = particles[k]; pa.life += dt;
      if (pa.life > pa.max) { particles.splice(k, 1); continue; }
      pa.x += pa.vx * dt; pa.y += pa.vy * dt; pa.vy += 20 * dt;
      var f = 1 - pa.life / pa.max;
      glow(fctx, pa.x, pa.y, pa.r * 3.2 * f + 1, pa.hue < 230 ? "120,230,255" : "190,150,255", 0.8 * f);
    }
    bctx.globalCompositeOperation = "source-over"; fctx.globalCompositeOperation = "source-over";
  }

  /* ───────── orbit cards ───────── */
  var rot = 0, speedFactor = 1;
  var BASE_SPEED = (Math.PI * 2) / 38;      // one full turn every ~38 s, forever
  function updateCards(t, p) {
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      var off = ((i * 5) % N) / N * 0.45;                 // each cover enters from its own moment
      // c.u = this project's place counted from the front; only M places are on the ring, the rest wait behind him
      var u = i + rot * M / (Math.PI * 2);
      u = (((u + N / 2) % N) + N) % N - N / 2;
      c.u = u;
      var room = M / 2 - Math.abs(u);                      // <= 0: waiting its turn
      var isFront = Math.abs(u) <= 0.5;
      if (isFront !== c.front) { c.el.classList.toggle("is-front", isFront); c.front = isFront; }
      var e = clamp((I.cards - off) / 0.55, 0, 1);
      if (e <= 0) { if (c.live) { c.el.style.opacity = "0"; c.el.style.pointerEvents = "none"; c.live = false; } continue; }
      // every cover starts at the same moment on a huge orbit outside the display, then swings inward
      // round him like a planet falling into its orbit, turning faster as it comes in
      var ee = 1 - Math.pow(1 - e, 3);
      var kr = lerp(3.1, 1, ee);
      var even = u / M * Math.PI * 2;
      // the ellipse turns sharply at its two ends, so give covers a little more room there and less at the front and back
      var th = even - 0.09 * Math.sin(2 * even) + Math.pow(1 - ee, 1.6) * 5.2;
      var pt = projectK(th, kr);
      var x = pt.x, y = pt.y;
      var sc = pt.s * 0.9;
      var spinZ = 0;
      var depthA = 0.5 + 0.5 * (pt.cs + 1) / 2; depthA = lerp(1, depthA, ee);
      var ry = pt.sn * 48;
      var dxT = Rx * pt.cs, dyT = -Rz * TILT * pt.sn, sg = pt.cs >= 0 ? 1 : -1;
      var rz = Math.atan2(dyT * sg, Math.abs(dxT) + Rx * 0.5) * 57.3 * 0.9 - Math.atan(ROLL) * 57.3 * 0.8;
      var bob = reduce ? 0 : Math.sin(t * 1.2 + i * 0.9) * 3;
      c.el.style.transform = "translate3d(" + (x - cardW / 2).toFixed(1) + "px," + (y - cardH / 2 + bob).toFixed(1) + "px,0) scale(" + sc.toFixed(3) + ") perspective(820px) rotateY(" + ry.toFixed(1) + "deg) rotateZ(" + (rz + spinZ).toFixed(1) + "deg)";
      // covers dissolve at the very back, behind his head, where one project hands over to the next
      var seen = sm(room, 0, 0.55);
      c.el.style.opacity = (depthA * seen).toFixed(3);
      // cards in the front of the ring pass over him; the rest pass behind his body and hands
      c.el.style.zIndex = pt.cs > 0.2 ? String(11 + Math.round((pt.cs - 0.2) * 10)) : String(3 + Math.round((pt.cs + 1) * 4));
      var live = e >= 1 && seen > 0.5;
      if (live !== c.live) { c.el.style.pointerEvents = live ? "auto" : "none"; c.live = live; }
      if (e >= 1 && c.el.tabIndex !== 0) c.el.tabIndex = 0;     // every project stays reachable by keyboard
    }
  }

  /* ───────── main loop ───────── */
  var last = 0, t0 = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    if (!last) { last = now; t0 = now; }
    var rdt = (now - last) / 1000; var dt = Math.min(rdt, 0.05); last = now;
    var t = (now - t0) / 1000;

    // the ring turns on its own — hovering a cover just slows it so it can be clicked
    speedFactor += ((focused ? 0 : hovering ? 0.22 : 1) - speedFactor) * Math.min(1, dt * 5);
    if (!dragging) {
      spin *= Math.pow(0.04, dt);                       // momentum fades out
      var kk = kick * Math.min(1, dt * 5); kick -= kk; rot += kk;
      rot += (BASE_SPEED * speedFactor * (reduce ? 0.4 : 1) + spin) * dt;      // never wrapped: it also counts which projects are on the ring
    }
    TILT += ((0.44 + tmy * 0.05) - TILT) * Math.min(1, dt * 3);
    pxo += (tmx * -16 - pxo) * Math.min(1, dt * 3);
    if (ui) ui.classList.toggle("show", introDone || prog > 0.64);

    var rect = hero.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;   // hero off-screen: nothing to draw

    // Once scrolling starts, the greeting → open hands → orbit sequence plays by itself like a video
    // (scrolling faster just plays it faster) and then stays locked: scrolling back up never reverses it.
    // the projects follow the intro timeline, then scrolling can only carry them further along (never back)
    var want = Math.max(target, I.cards);
    if (want > prog) prog += (want - prog) * Math.min(1, Math.min(rdt, 0.5) * 9);
    mx += (tmx - mx) * Math.min(1, dt * 3); my += (tmy - my) * Math.min(1, dt * 3);
    if (ready && !readyAt) readyAt = t;

    // entrance: he fades up out of the dark, rises a little and settles into the presenting pose
    var te = ready ? t - readyAt : -1;
    var enter = I.char;
    avatar.style.opacity = enter.toFixed(3);
    avatar.style.filter = enter < 1 ? "brightness(" + (0.35 + 0.65 * enter).toFixed(3) + ") blur(" + ((1 - enter) * 5).toFixed(2) + "px)" : "";
    var fol = reduce ? 0 : 1;
    avatar.style.transform =
      "translate3d(" + (mx * 8 * fol).toFixed(1) + "px," + (my * 4 * fol + (1 - enter) * 70).toFixed(1) + "px,0) perspective(1500px) rotateY(" + (mx * 2.4 * fol).toFixed(2) + "deg) rotateX(" + (-my * 1 * fol + (1 - enter) * 7).toFixed(2) + "deg) scale(" + (0.9 + 0.1 * enter).toFixed(4) + ")";
    entered = enter;
    if (I.char > 0.25 && !stage.classList.contains("lit")) stage.classList.add("lit");
        if (I.char > 0.85 && heroNote && !heroNote.classList.contains("go")) heroNote.classList.add("go");
    
    // WELCOME drifts back and dims as the scene opens up
    var wA = sm(target, 0.04, 0.34);
    welcome.style.opacity = (1 - 0.62 * wA).toFixed(3);
    welcome.style.transform = "translate3d(" + (-mx * 16).toFixed(1) + "px," + (-my * 7).toFixed(1) + "px,0) scale(" + (1 + 0.05 * wA).toFixed(3) + ")";
    hint.style.opacity = String(1 - sm(target, 0.01, 0.05));
    if (heroNote) {   // the editorial note belongs to the greeting: it eases away as the projects take the stage
      var nA = sm(target, 0.05, 0.3);
      heroNote.style.opacity = (1 - nA).toFixed(3);
      heroNote.style.transform = "translate3d(" + ((reduce ? 0 : mx * -7) - nA * 40).toFixed(1) + "px," + (reduce ? 0 : my * -4).toFixed(1) + "px,0)";
    }

    drawAvatar(t, dt, te, prog);
    updateCards(t, prog);
    drawFx(t, dt, prog, rot);
  }

  /* ───────── intro: one GSAP timeline, played once per page load ───────── */
  var wordEl = welcome.querySelector(".welcome-word"), wordSpans = welcome.querySelectorAll(".welcome-word span");
  var kickerEl = welcome.querySelector(".welcome-kicker"), roleEl = welcome.querySelector(".welcome-role");
  var introTl = null, introWatchdog = null, introStarted = false;
  function finishIntro() {
    I.char = 1; I.open = 1; I.rings = 1; I.ringDraw = 1; I.cards = 1;
    introDone = true;
  }
  // GSAP missing or reduced motion: the final scene at once. Never called while a timeline is running.
  function showFinalState() {
    document.querySelectorAll(".space, .site-header").forEach(function (el) { el.style.opacity = "1"; });
    wordSpans.forEach(function (el) { el.style.opacity = "1"; });
    if (wordEl) wordEl.style.clipPath = "none";
    [kickerEl, roleEl].forEach(function (el) { if (el) el.style.opacity = "0.92"; });
    finishIntro();
  }
  function playIntro() {
    if (introTl) return;                                   // one timeline per page load
    if (reduce || !window.gsap) { showFinalState(); return; }
    gsap.ticker.lagSmoothing(0);                           // timeline follows real time: a slow frame stretches nothing
    var tl = gsap.timeline({ onComplete: function () { clearTimeout(introWatchdog); finishIntro(); } });
    introTl = tl;
    tl.fromTo(".space", { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power1.out" }, 0)                       // 0–0.8  background
      .fromTo(".floor", { opacity: 0 }, { opacity: 1, duration: 1.0, ease: "power1.out" }, 0.2)
      .fromTo(wordEl, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.3, ease: "power2.inOut" }, 0.5)   // 0.5–1.8 heading
      .fromTo(wordSpans, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.07, ease: "power3.out" }, 0.55)
      .fromTo([kickerEl, roleEl], { opacity: 0, x: -14 }, { opacity: 0.92, x: 0, duration: 0.9, ease: "power2.out" }, 1.0)
      .fromTo(".site-header", { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 1.2)  // navigation
      .to(I, { char: 1, duration: 1.8, ease: "power3.out" }, 1.2)                                                 // 1.2–3.0 character rises
      .to(I, { open: 1, duration: 1.0, ease: "sine.inOut" }, 2.3)                                                 // folded → open hands
      .to(I, { rings: 1, duration: 1.1, ease: "sine.out" }, 2.6)                                                  // orbit paths appear
      .to(I, { ringDraw: 1, duration: 1.5, ease: "power2.inOut" }, 2.6)                                           // ...and draw round
      .to(I, { cards: 1, duration: 2.3, ease: "power2.out" }, 3.1);                                               // 3.1–5.4 covers settle
    // watchdog: only if the timeline is still unfinished 20 s after it started (a stalled tab). It jumps to the end state, so nothing is cut short.
    introWatchdog = setTimeout(function () { if (!introDone) tl.progress(1); }, 20000);
  }
  function startIntro() {
    if (introStarted) return; introStarted = true;
    layout();                                              // measure with the loaded font
    playIntro();
  }
  // Start when the figure images and the heading font are ready. A 12 s ceiling is a last resort for a stalled network only.
  var imagesReady = new Promise(function (res) {
    var iv = setInterval(function () { if (ready) { clearInterval(iv); res(); } }, 40);
  });
  var fontReady = (document.fonts && document.fonts.load)
    ? document.fonts.load('600 100px "Cormorant Garamond"').then(function () {}, function () {})
    : Promise.resolve();
  var ceiling = new Promise(function (res) { setTimeout(res, 12000); });
  Promise.race([Promise.all([imagesReady, fontReady]), ceiling]).then(startIntro);

  /* ───────── 3D reveal for the sections below ───────── */
  function countUp(el) {
    var to = parseInt(el.dataset.count, 10), t0r = performance.now();
    if (reduce || isNaN(to)) return;
    (function tick(n) {
      var q = clamp((n - t0r) / 1100, 0, 1), v = Math.round(to * easeOut(q));
      el.textContent = String(v).padStart(2, "0");
      if (q < 1) requestAnimationFrame(tick);
    })(t0r);
  }
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        var num = en.target.querySelector(".highlight-number");
        if (num) countUp(num);
        io.unobserve(en.target);
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  var year = $("copyrightYear");
  if (year) year.textContent = String(new Date().getFullYear());

  window.addEventListener("load", function () { layout(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layout(); });
  layout(); readScroll(); prog = target;

  /* ───────── "What I do": expanding panels (hover / tap / keys, auto-cycles until touched) ───────── */
  (function () {
    var grid = document.getElementById("whatGrid"); if (!grid) return;
    var cs = [].slice.call(grid.children), cur = 0, timer = 0, stopped = false;
    function show(i) { cur = i; cs.forEach(function (c, n) { var on = n === i; c.classList.toggle("active", on); c.setAttribute("aria-expanded", on); }); }
    function loop() { clearTimeout(timer); if (stopped || reduce) return; timer = setTimeout(function () { show((cur + 1) % cs.length); loop(); }, 4500); }
    function take(i) { stopped = true; grid.classList.add("paused"); clearTimeout(timer); show(i); }
    var rowMode = function () { return window.innerWidth > 740; };
    var pend = -1, pendT = 0;
    // Hover follows the card under the pointer. The open card stays open while the pointer is anywhere inside it,
    // so its labels can be reached, and a newly opened card always grows around the pointer (no flicker).
    grid.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse" || !rowMode()) return;
      var i = cs.indexOf(e.target.closest ? e.target.closest(".what-card") : null);
      if (i < 0) return;                                  // the gap between two cards
      if (i === cur) { pend = -1; clearTimeout(pendT); take(i); return; }
      if (i !== pend) { pend = i; clearTimeout(pendT); pendT = setTimeout(function () { pend = -1; take(i); }, 90); }
    });
    cs.forEach(function (c, i) {
      c.addEventListener("click", function () { take(i); });
      c.addEventListener("focus", function () { take(i); });
      c.addEventListener("pointermove", function (e) { var r = c.getBoundingClientRect(); c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px"); });
    });
    grid.addEventListener("pointerleave", function () { clearTimeout(pendT); pend = -1; stopped = false; grid.classList.remove("paused"); loop(); });
    loop();
  })();
  requestAnimationFrame(frame);
})();
