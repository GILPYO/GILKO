(function () {
  var KEY = "gilko-lang";

  function apply(lang) {
    document.documentElement.lang = lang;
    var t = document.querySelector('meta[name="title-' + lang + '"]');
    if (t) document.title = t.content;
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.set === lang));
    });
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest(".lang button");
    if (!b) return;
    try { localStorage.setItem(KEY, b.dataset.set); } catch (err) {}
    apply(b.dataset.set);
  });

  document.addEventListener("DOMContentLoaded", function () {
    apply(document.documentElement.lang);
    var y = document.querySelectorAll("[data-year]");
    y.forEach(function (el) { el.textContent = new Date().getFullYear(); });
  });
})();
