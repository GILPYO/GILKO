(function () {
  var labels = { ko: ["예고편 일시정지", "예고편 재생"], en: ["Pause trailer", "Play trailer"] };
  document.addEventListener("DOMContentLoaded", function () {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll(".trailer").forEach(function (t) {
      var v = t.querySelector("video"), b = t.querySelector(".trailer-toggle"), userPaused = reduce;
      function sync() {
        var l = labels[document.documentElement.lang] || labels.en;
        t.classList.toggle("is-paused", v.paused);
        b.setAttribute("aria-label", v.paused ? l[1] : l[0]);
      }
      if (reduce) { v.removeAttribute("autoplay"); v.pause(); }
      v.addEventListener("play", sync); v.addEventListener("pause", sync);
      document.addEventListener("click", function (e) { if (e.target.closest(".lang button")) sync(); });
      b.addEventListener("click", function () {
        if (v.paused) { userPaused = false; v.play().catch(function () {}); }
        else { userPaused = true; v.pause(); }
      });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            if (e.isIntersecting) { if (!userPaused) v.play().catch(function () {}); }
            else v.pause();
          });
        }, { threshold: 0.25 }).observe(t);
      }
      sync();
    });
  });
})();
