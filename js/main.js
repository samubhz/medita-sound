/* ============ MEDITA SOUND · comportamento ============ */
(function () {
  "use strict";
  var semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var WHATS = "https://wa.me/5571991198081?text=";

  /* ---------- experiências (vêm de js/experiencias.js) ---------- */
  var lista = document.getElementById("listaExperiencias");
  (window.EXPERIENCIAS || []).forEach(function (e, i) {
    var art = document.createElement("article");
    art.className = "exp faixa--" + (e.cor === "azul" ? "azul" : "roxo");
    art.id = "exp-" + e.id;
    var msg = encodeURIComponent("Olá, Juliana! Vim pelo site da Medita Sound e quero saber mais sobre: " + e.nome.join(" ") + ".");
    var topicos = (e.topicos || []).map(function (t) { return "<li>" + t + "</li>"; }).join("");
    art.innerHTML =
      '<div class="exp__texto"><div class="arcos" aria-hidden="true"></div>' +
        '<p class="rotulo revela"><span class="exp__n">' + String(i + 1).padStart(2, "0") + "</span>" + e.rotulo + "</p>" +
        '<h3 class="titulo revela">' + e.nome.join("<br>") + "</h3>" +
        '<span class="fio revela"></span>' +
        '<p class="destaque revela">' + e.resumo + "</p>" +
        '<p class="revela">' + e.texto + "</p>" +
        (topicos ? '<ul class="exp__topicos revela">' + topicos + "</ul>" : "") +
        (e.embreve ? '<span class="selo revela">Em breve</span>'
                   : '<a class="botao botao--linha revela" target="_blank" rel="noopener" href="' + WHATS + msg + '">Quero essa experiência</a>') +
      "</div>" +
      '<div class="exp__foto"><img loading="lazy" src="assets/img/' + e.foto + '" alt="' + e.alt + '" style="object-position:' + (e.foco || "50% 50%") + '"></div>';
    lista.appendChild(art);
  });

  /* ---------- topo e menu ---------- */
  var topo = document.getElementById("topo");
  var btnMenu = document.getElementById("btnMenu");
  var nav = document.getElementById("nav");
  function aoRolar() { topo.classList.toggle("rolou", window.scrollY > 40); }
  window.addEventListener("scroll", aoRolar, { passive: true }); aoRolar();
  function fecharMenu() { nav.classList.remove("aberto"); btnMenu.setAttribute("aria-expanded", "false"); btnMenu.setAttribute("aria-label", "Abrir menu"); }
  btnMenu.addEventListener("click", function () {
    var abrir = !nav.classList.contains("aberto");
    nav.classList.toggle("aberto", abrir);
    btnMenu.setAttribute("aria-expanded", String(abrir));
    btnMenu.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
  });
  nav.addEventListener("click", function (ev) { if (ev.target.closest("a")) fecharMenu(); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") fecharMenu(); });

  /* ---------- entrada ao rolar ---------- */
  var alvos = document.querySelectorAll(".revela");
  if (semMovimento || !("IntersectionObserver" in window)) {
    alvos.forEach(function (el) { el.classList.add("visivel"); });
  } else {
    var obs = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        var irmaos = Array.prototype.filter.call(en.target.parentElement.children, function (c) { return c.classList.contains("revela"); });
        en.target.style.setProperty("--atraso", Math.min(irmaos.indexOf(en.target), 6) * 90 + "ms");
        en.target.classList.add("visivel"); obs.unobserve(en.target);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    alvos.forEach(function (el) { obs.observe(el); });
  }

  /* ---------- vídeo só toca quando aparece ---------- */
  var video = document.querySelector(".portal video");
  if (video && "IntersectionObserver" in window && !semMovimento) {
    new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { video.play().catch(function () {}); } else { video.pause(); } });
    }, { threshold: 0.35 }).observe(video);
  }

  /* ---------- a aura: raios dourados que vibram como onda sonora ---------- */
  var cv = document.getElementById("auraCanvas");
  var ctx = cv.getContext("2d");
  var N = 112, pulso = 0, ondas = [], visivel = true, t0 = performance.now();
  function ajustar() {
    var r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
  }
  function contorno(a, t) {
    // forma irregular da logo: cresce de um lado, recua do outro, e respira com o tempo
    return 0.60
      + 0.150 * Math.sin(3 * a + 0.9 + t * 0.22)
      + 0.095 * Math.sin(5 * a - 1.3 - t * 0.31)
      + 0.060 * Math.sin(2 * a + 2.1 + t * 0.13)
      + 0.030 * Math.sin(9 * a + t * 0.9);
  }
  function desenhar(agora) {
    var t = (agora - t0) / 1000, w = cv.width, h = cv.height, cx = w / 2, cy = h / 2;
    var R = Math.min(w, h) / 2, r0 = R * 0.262;
    ctx.clearRect(0, 0, w, h);
    // ondas que se abrem ao tocar
    for (var k = ondas.length - 1; k >= 0; k--) {
      var o = ondas[k], idade = (agora - o) / 1000;
      if (idade > 3.2) { ondas.splice(k, 1); continue; }
      var p = idade / 3.2;
      ctx.beginPath(); ctx.arc(cx, cy, r0 + (R * 0.98 - r0) * p, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(230,205,140," + (0.5 * (1 - p)) + ")"; ctx.lineWidth = Math.max(1, R * 0.006); ctx.stroke();
    }
    ctx.lineCap = "round"; ctx.strokeStyle = "#D2B362"; ctx.lineWidth = Math.max(1.2, R * 0.0125);
    ctx.beginPath();
    for (var i = 0; i < N; i++) {
      var a = (i / N) * Math.PI * 2 - Math.PI / 2;
      var jitter = 1 + pulso * 0.16 * Math.sin(i * 1.7 + t * 14);
      var rr = r0 + (R * 0.96 - r0) * Math.min(1, contorno(a, semMovimento ? 0 : t) * (1 + pulso * 0.12) * jitter);
      var c = Math.cos(a), s = Math.sin(a);
      ctx.moveTo(cx + c * r0, cy + s * r0); ctx.lineTo(cx + c * rr, cy + s * rr);
    }
    ctx.stroke();
    pulso *= 0.972;
    if (!semMovimento && visivel) requestAnimationFrame(desenhar);
  }
  ajustar(); requestAnimationFrame(desenhar);
  window.addEventListener("resize", function () { ajustar(); if (semMovimento) requestAnimationFrame(desenhar); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (ents) {
      var antes = visivel; visivel = ents[0].isIntersecting;
      if (visivel && !antes && !semMovimento) requestAnimationFrame(desenhar);
    }).observe(cv);
  }

  /* ---------- tocar a tigela: som gerado na hora, só quando a pessoa pede ---------- */
  var audio = null;
  function tocar() {
    pulso = 1; ondas.push(performance.now());
    if (semMovimento) requestAnimationFrame(desenhar);
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === "suspended") audio.resume();
      var agora = audio.currentTime, saida = audio.createGain();
      saida.gain.setValueAtTime(0.0001, agora);
      saida.gain.exponentialRampToValueAtTime(0.22, agora + 0.03);
      saida.gain.exponentialRampToValueAtTime(0.0001, agora + 7.5);
      saida.connect(audio.destination);
      // parciais de uma tigela de metal, com leve batimento
      [[196, 1], [197.2, 0.6], [531, 0.34], [533.4, 0.2], [1019, 0.12], [1654, 0.05]].forEach(function (par) {
        var o = audio.createOscillator(), g = audio.createGain();
        o.type = "sine"; o.frequency.value = par[0]; g.gain.value = par[1];
        o.connect(g); g.connect(saida); o.start(agora); o.stop(agora + 7.6);
      });
    } catch (e) { /* sem áudio: a animação continua */ }
  }
  document.getElementById("btnTocar").addEventListener("click", tocar);
  document.getElementById("btnOuvir").addEventListener("click", tocar);

  document.getElementById("ano").textContent = new Date().getFullYear();
})();
