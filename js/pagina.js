/* páginas próprias das experiências: menu, entrada ao rolar e ano */
(function () {
  "use strict";
  var btn = document.getElementById("btnMenu"), nav = document.getElementById("nav");
  function fechar() { nav.classList.remove("aberto"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-label", "Abrir menu"); }
  btn.addEventListener("click", function () {
    var abrir = !nav.classList.contains("aberto");
    nav.classList.toggle("aberto", abrir); btn.setAttribute("aria-expanded", String(abrir));
    btn.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
  });
  nav.addEventListener("click", function (ev) { if (ev.target.closest("a")) fechar(); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") fechar(); });
  var alvos = document.querySelectorAll(".revela");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    alvos.forEach(function (el) { el.classList.add("visivel"); });
  } else {
    var obs = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visivel"); obs.unobserve(en.target); } });
    }, { threshold: 0.12 });
    alvos.forEach(function (el) { obs.observe(el); });
  }
  var ano = document.getElementById("ano"); if (ano) ano.textContent = new Date().getFullYear();
})();
