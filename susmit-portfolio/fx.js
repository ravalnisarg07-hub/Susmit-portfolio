/* Night sky (milky way + twinkling stars), star cursor with sparkle trail, 3D tilt cards, magnetic buttons */
(function () {
  "use strict";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia && matchMedia("(pointer: fine)").matches;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function gauss() { var u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

  /* ───────── Milky way: painted once into a picture, then drifted slowly with CSS ───────── */
  function paintMilkyWay() {
    var mw = document.querySelector(".mw"); if (!mw) return;
    var w = 1400, h = 900, c = document.createElement("canvas"); c.width = w; c.height = h;
    var g = c.getContext("2d");
    var ang = -0.5;                                   // tilt of the galactic band
    var ca = Math.cos(ang), sa = Math.sin(ang);
    function at(u, v) { return [w / 2 + u * ca - v * sa, h / 2 + u * sa + v * ca]; }

    g.fillStyle = "#03040e"; g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = "lighter";
    // soft glow of the band: violet-blue outside, warm dusty core
    function blob(u, v, r, rgba) {
      var p = at(u, v), gr = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], r);
      gr.addColorStop(0, rgba); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(p[0] - r, p[1] - r, r * 2, r * 2);
    }
    var i;
    for (i = 0; i < 26; i++) blob(rnd(-w * .8, w * .8), gauss() * 40, rnd(150, 330), "rgba(80,90,210,.15)");
    for (i = 0; i < 20; i++) blob(rnd(-w * .7, w * .7), gauss() * 28, rnd(110, 230), "rgba(165,110,245,.13)");
    for (i = 0; i < 14; i++) blob(rnd(-w * .5, w * .5), gauss() * 16, rnd(90, 190), "rgba(255,200,150,.12)");
    for (i = 0; i < 6; i++) blob(rnd(-w * .6, w * .6), rnd(-200, 200), rnd(180, 300), i % 2 ? "rgba(30,120,190,.06)" : "rgba(180,60,150,.05)");
    // dense star dust along the band
    for (i = 0; i < 42000; i++) {
      var u = rnd(-w * .85, w * .85), v = gauss() * (46 + 26 * Math.abs(Math.sin(u / 260)));
      var p = at(u, v), a = rnd(.18, .9) * Math.exp(-Math.abs(v) / 170);
      g.fillStyle = "rgba(" + (190 + (Math.random() * 65 | 0)) + "," + (200 + (Math.random() * 55 | 0)) + ",255," + a.toFixed(3) + ")";
      var r = Math.random() < .03 ? 1.4 : .7; g.fillRect(p[0], p[1], r, r);
    }
    // dark dust lanes cutting through the band
    g.globalCompositeOperation = "source-over";
    for (i = 0; i < 46; i++) {
      var du = rnd(-w * .75, w * .75), dv = gauss() * 20, dp = at(du, dv), dr = rnd(30, 110);
      var gd = g.createRadialGradient(dp[0], dp[1], 0, dp[0], dp[1], dr);
      gd.addColorStop(0, "rgba(2,3,12,.32)"); gd.addColorStop(1, "rgba(2,3,12,0)"); g.fillStyle = gd; g.fillRect(dp[0] - dr, dp[1] - dr, dr * 2, dr * 2);
    }
    // faint background haze of scattered stars everywhere
    g.globalCompositeOperation = "lighter";
    for (i = 0; i < 1400; i++) { g.fillStyle = "rgba(210,220,255," + rnd(.08, .4).toFixed(2) + ")"; g.fillRect(rnd(0, w), rnd(0, h), 1, 1); }
    try { mw.style.backgroundImage = "url(" + c.toDataURL("image/jpeg", 0.86) + ")"; } catch (e) { mw.style.background = "radial-gradient(ellipse at 50% 40%, rgba(90,80,200,.3), transparent 70%)"; }
  }

  /* ───────── Twinkling stars + shooting stars ───────── */
  function stars() {
    var cv = document.getElementById("space"); if (!cv) return;
    var ctx = cv.getContext("2d"), W = 0, H = 0, dpr = 1, list = [], shoot = null, nextShoot = 1.5;
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(W * H / 3300); list = [];
      for (var i = 0; i < n; i++) {
        var big = Math.random() < .06;
        list.push({ x: Math.random(), y: Math.random(), r: big ? rnd(1.1, 1.9) : rnd(.35, 1), z: Math.random(), ph: rnd(0, 6.28), sp: rnd(.6, 2.2),
          c: ["255,255,255", "190,210,255", "255,230,200", "210,190,255"][Math.random() * 4 | 0], big: big, vx: -(14 + Math.random() * 46), vy: 4 + Math.random() * 14 });
      }
    }
    size(); window.addEventListener("resize", size);
    var mx = 0, my = 0, sx = 0, sy = 0, t0 = performance.now(), lastT = t0, lastSc = window.scrollY || 0, warp = 0;
    window.addEventListener("pointermove", function (e) { mx = e.clientX / W - .5; my = e.clientY / H - .5; }, { passive: true });
    function draw(now) {
      requestAnimationFrame(draw);
      var t = (now - t0) / 1000, dt = Math.min((now - lastT) / 1000, .1); lastT = now;
      sx += (mx - sx) * .05; sy += (my - sy) * .05;
      var sc = window.scrollY || 0;
      warp += (((sc - lastSc) / Math.max(dt, .001)) - warp) * Math.min(1, dt * 8); lastSc = sc;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < list.length; i++) {
        var s = list[i];
        var dr = reduce ? 0 : t * s.z;                         // every star drifts, nearer ones faster
        var x = ((s.x * W + s.vx * dr - sx * 50 * s.z) % W + W) % W;
        var y = ((s.y * H + s.vy * dr - sy * 50 * s.z - sc * .14 * s.z) % H + H) % H;
        var tw = reduce ? .8 : .4 + .6 * Math.sin(t * s.sp * 1.7 + s.ph);
        var a = (.25 + .75 * s.z) * tw;
        ctx.fillStyle = "rgba(" + s.c + "," + a.toFixed(3) + ")";
        ctx.beginPath(); ctx.arc(x, y, s.r, 0, 6.2832); ctx.fill();
        if (Math.abs(warp) > 120 || (!reduce && s.z > .5)) {      // streaks along the motion: stronger while scrolling
          var ln = (Math.abs(warp) * .018 + 5) * s.z, dx = s.vx * .035 * s.z, dy = -Math.sign(warp || 1) * ln + s.vy * .02;
          ctx.strokeStyle = "rgba(" + s.c + "," + (a * .55).toFixed(3) + ")"; ctx.lineWidth = s.r * .9; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - dx, y - dy); ctx.stroke();
        }
        if (s.big) {                                   // cross sparkle on the brightest stars
          ctx.strokeStyle = "rgba(" + s.c + "," + (a * .5).toFixed(3) + ")"; ctx.lineWidth = .7;
          ctx.beginPath(); ctx.moveTo(x - s.r * 5 * tw, y); ctx.lineTo(x + s.r * 5 * tw, y); ctx.moveTo(x, y - s.r * 5 * tw); ctx.lineTo(x, y + s.r * 5 * tw); ctx.stroke();
        }
      }
      if (!reduce) {
        nextShoot -= dt;
        if (nextShoot <= 0 && !shoot) { shoot = { x: rnd(W * .2, W * 1.0), y: rnd(0, H * .4), vx: -rnd(700, 1100), vy: rnd(250, 460), life: 0 }; nextShoot = rnd(2, 4.5); }
        if (shoot) {
          shoot.life += dt; shoot.x += shoot.vx * dt; shoot.y += shoot.vy * dt;
          var f = 1 - shoot.life / 1.1;
          if (f <= 0) shoot = null; else {
            var gr = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * .22, shoot.y - shoot.vy * .22);
            gr.addColorStop(0, "rgba(255,255,255," + (.95 * f).toFixed(2) + ")"); gr.addColorStop(1, "rgba(150,170,255,0)");
            ctx.strokeStyle = gr; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(shoot.x, shoot.y); ctx.lineTo(shoot.x - shoot.vx * .22, shoot.y - shoot.vy * .22); ctx.stroke();
          }
        }
      }
    }
    requestAnimationFrame(draw);
  }

  /* ───────── Cursor ───────── */
  function cursor() {
    if (!fine) return;
    var root = document.documentElement;
    var star = document.createElement("div"); star.className = "cur-star";
    star.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M12 0 C12.7 7 17 11.3 24 12 C17 12.7 12.7 17 12 24 C11.3 17 7 12.7 0 12 C7 11.3 11.3 7 12 0Z" fill="#fff2c8"/></svg>';
    var ring = document.createElement("div"); ring.className = "cur-ring";
    var fx = document.createElement("canvas"); fx.id = "cursorFx";
    document.body.appendChild(fx); document.body.appendChild(ring); document.body.appendChild(star);
    var ctx = fx.getContext("2d"), W = 0, H = 0, dpr = 1;
    function size() { dpr = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight; fx.width = W * dpr; fx.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); window.addEventListener("resize", size);
    var x = -100, y = -100, rx = -100, ry = -100, seen = false, sp = [], lastX = 0, lastY = 0, hue = 0;
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY;
      if (!seen) { seen = true; rx = x; ry = y; root.classList.add("has-cursor"); }
      var d = Math.hypot(x - lastX, y - lastY);
      if (!reduce && d > 7) {
        lastX = x; lastY = y; hue = (hue + 14) % 360;
        for (var i = 0; i < 2; i++) sp.push({ x: x + rnd(-5, 5), y: y + rnd(-5, 5), vx: rnd(-26, 26), vy: rnd(-10, 40), r: rnd(2, 5.5), life: 0, max: rnd(.55, 1), h: 40 + (hue % 220) });
      }
      var t = e.target;
      var hov = t && t.closest && t.closest("a, button, [role=button], .what-card, .orbit-card, summary, input, textarea, [data-tilt]");
      root.classList.toggle("cur-hover", !!hov);
    }, { passive: true });
    document.addEventListener("pointerleave", function () { root.classList.remove("has-cursor"); seen = false; });
    window.addEventListener("pointerdown", function () { root.classList.add("cur-down"); });
    window.addEventListener("pointerup", function () { root.classList.remove("cur-down"); });
    var last = performance.now();
    function loop(now) {
      requestAnimationFrame(loop);
      var dt = Math.min((now - last) / 1000, .06); last = now;
      rx += (x - rx) * Math.min(1, dt * 14); ry += (y - ry) * Math.min(1, dt * 14);
      star.style.transform = "translate3d(" + x + "px," + y + "px,0) rotate(" + (now * .04 % 360) + "deg)";
      ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      for (var i = sp.length - 1; i >= 0; i--) {
        var s = sp[i]; s.life += dt; if (s.life > s.max) { sp.splice(i, 1); continue; }
        s.x += s.vx * dt; s.y += s.vy * dt; var f = 1 - s.life / s.max, r = s.r * f;
        ctx.fillStyle = "hsla(" + s.h + ",90%,78%," + (.85 * f).toFixed(2) + ")";
        ctx.beginPath();                              // little four-point star
        ctx.moveTo(s.x, s.y - r * 1.8); ctx.quadraticCurveTo(s.x, s.y, s.x + r * 1.8, s.y); ctx.quadraticCurveTo(s.x, s.y, s.x, s.y + r * 1.8);
        ctx.quadraticCurveTo(s.x, s.y, s.x - r * 1.8, s.y); ctx.quadraticCurveTo(s.x, s.y, s.x, s.y - r * 1.8); ctx.fill();
      }
    }
    requestAnimationFrame(loop);
  }

  /* ───────── 3D tilt with moving glare, and magnetic buttons ───────── */
  function tilt() {
    if (reduce) return;
    var els = document.querySelectorAll(".skill, .tool-card, .contact-link, .highlight, .about-portrait, .what-card, .coll-card");
    [].forEach.call(els, function (el) {
      if (el.classList.contains("what-card")) return;       // those already resize on hover
      el.setAttribute("data-tilt", "");
      var gl = document.createElement("i"); gl.className = "tilt-glare"; el.appendChild(gl);
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      el.addEventListener("pointermove", function (e) {
        if (e.pointerType === "touch") return;
        var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.transform = "perspective(800px) rotateX(" + ((.5 - py) * 12).toFixed(2) + "deg) rotateY(" + ((px - .5) * 14).toFixed(2) + "deg) translateZ(8px)";
        gl.style.background = "radial-gradient(circle at " + (px * 100) + "% " + (py * 100) + "%, rgba(255,255,255,.55), transparent 55%)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
    var mags = document.querySelectorAll(".nav-cta, .btn, .contact-link");
    [].forEach.call(document.querySelectorAll(".nav-cta"), function (el) {
      el.addEventListener("pointermove", function (e) { var r = el.getBoundingClientRect(); el.style.translate = ((e.clientX - r.left - r.width / 2) * .25) + "px " + ((e.clientY - r.top - r.height / 2) * .35) + "px"; });
      el.addEventListener("pointerleave", function () { el.style.translate = ""; });
    });
  }

  paintMilkyWay(); stars(); cursor(); tilt();
})();
