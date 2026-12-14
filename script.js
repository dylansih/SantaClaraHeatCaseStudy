(function () {
  var panel = document.getElementById("panel");

  /* Scroll animation: content starts slightly small and transparent, then
     grows to full size as it enters view. */
  var io = null;
  function reveal(root) {
    if (io) { io.disconnect(); io = null; }
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -5% 0px" });
    var els = root.querySelectorAll(".case-head > *, .hero, .case > .ph, .sec > h2, .sec .body > *, .interviewee, .next");
    for (var i = 0; i < els.length; i++) { els[i].classList.add("reveal"); io.observe(els[i]); }
  }

  /* Scaled embed: the prototype renders at its native size and scales to fit the laptop frame. */
  var scaleObs = [];
  function initScaleFrames(root) {
    scaleObs.forEach(function (o) { o.disconnect(); });
    scaleObs = [];
    var els = root.querySelectorAll("[data-scale-frame]");
    for (var i = 0; i < els.length; i++) (function (el) {
      var native = +el.getAttribute("data-scale-frame") || 1024;
      var fit = function () { el.style.setProperty("--s", (el.clientWidth / native).toFixed(4)); };
      fit();
      if (window.ResizeObserver) { var o = new ResizeObserver(fit); o.observe(el); scaleObs.push(o); }
    })(els[i]);
  }

  reveal(panel);
  initScaleFrames(panel);
})();
