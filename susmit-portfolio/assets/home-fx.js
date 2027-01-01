/* Watermark: Nisarg Raval */
/* Homepage hover depth: each category label and the About portrait reacts on its own.
   Mouse / trackpad only; does nothing on touch screens or when reduced motion is requested. */
(function () {
  "use strict";
  if (!window.matchMedia) return;
  var fine = matchMedia("(hover: hover) and (pointer: fine)");
  var reduce = matchMedia("(prefers-reduced-motion: reduce)");

  // area = the element that listens (it must not move, or the edges would flicker); apply = what gets the values
  function track(area, target, apply) {
    area.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch" || !fine.matches || reduce.matches) return;
      var r = area.getBoundingClientRect();
      var x = Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / r.width - 0.5));
      var y = Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / r.height - 0.5));
      apply(target.style, x, y);
      target.classList.add("is-live");
    });
    area.addEventListener("pointerleave", function () { target.classList.remove("is-live"); });
  }

  function tile(el, o) {
    el.classList.add("tilt3d");
    track(el, el, function (s, x, y) {
      s.setProperty("--persp", o.persp + "px");
      s.setProperty("--rx", (-y * o.rx).toFixed(2) + "deg");
      s.setProperty("--ry", (x * o.ry).toFixed(2) + "deg");
      s.setProperty("--tx", (x * o.shift).toFixed(1) + "px");
      s.setProperty("--ty", (y * o.shift - o.lift).toFixed(1) + "px");
    });
  }

  [].forEach.call(document.querySelectorAll(".wc-more li"), function (el) { tile(el, { persp: 300, rx: 22, ry: 22, shift: 4, lift: 3 }); });

  var portrait = document.querySelector(".portrait"), card = portrait && portrait.querySelector(".portrait-cut");
  // only the cut-out figure moves; the frame, background and corners stay put
  if (card) track(portrait, card, function (s, x, y) {
    s.setProperty("--rx", (-y * 7).toFixed(2) + "deg");
    s.setProperty("--ry", (x * 9).toFixed(2) + "deg");
    s.setProperty("--sx", (-x * 30).toFixed(1) + "px");
    s.setProperty("--sy", (24 - y * 20).toFixed(1) + "px");
  });
})();
