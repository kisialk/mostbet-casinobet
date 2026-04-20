(function () {
  "use strict";

  var burger = document.querySelector(".burger");
  var panel = document.querySelector(".nav-mobile-panel");

  if (!burger || !panel) return;

  function setOpen(open) {
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    panel.classList.toggle("is-open", open);
    panel.setAttribute("aria-hidden", open ? "false" : "true");
  }

  function close() {
    setOpen(false);
  }

  burger.addEventListener("click", function () {
    var open = !panel.classList.contains("is-open");
    setOpen(open);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
  });

  document.addEventListener("click", function (e) {
    if (!panel.classList.contains("is-open")) return;
    var t = e.target;
    if (t instanceof Node && !panel.contains(t) && !burger.contains(t)) close();
  });

  window.addEventListener("resize", function () {
    if (window.matchMedia("(min-width: 1024px)").matches) close();
  });

  panel.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", close);
  });
})();
