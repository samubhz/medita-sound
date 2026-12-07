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
  var N = 112, ondas = [], visivel = true, t0 = performance.now();
  var nivel = 0, ativo = 0, ultimaOnda = 0;
  function ajustar() {
    var r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
  }
  function contorno(a, t) {
    // forma irregular da logo: cresce de um lado, recua do outro, e respira com o tempo
    return 0.54
      + 0.170 * Math.sin(3 * a + 0.9 + t * 0.62)
      + 0.120 * Math.sin(5 * a - 1.3 - t * 0.85)
      + 0.085 * Math.sin(2 * a + 2.1 + t * 0.41)
      + 0.070 * Math.sin(7 * a - 0.4 + t * 1.30)
      + 0.045 * Math.sin(11 * a + t * 2.10);
  }
  function desenhar(agora) {
    var t = (agora - t0) / 1000, w = cv.width, h = cv.height, cx = w / 2, cy = h / 2;
    var R = Math.min(w, h) / 2, r0 = R * 0.262;
    ctx.clearRect(0, 0, w, h);
    // escuta a trilha: o volume geral abre a aura e cada faixa de frequência puxa um grupo de raios
    var esp = null, alvo = 0;
    if (fundo && fundo.analisador) {
      esp = fundo.dados; fundo.analisador.getByteFrequencyData(esp);
      fundo.analisador.getByteTimeDomainData(fundo.forma);
      // a trilha é grave: quase toda a energia fica abaixo de 2,5 kHz (primeiras ~115 faixas)
      for (var b = 2; b < 115; b++) alvo += esp[b];
      alvo = alvo / (113 * 255);
      if (fundo.ligado && alvo - nivel > 0.07 && agora - ultimaOnda > 1600) { ondas.push(agora); ultimaOnda = agora; }
    }
    nivel += (alvo - nivel) * 0.14;
    ativo += ((fundo && fundo.ligado ? 1 : 0) - ativo) * 0.03;
    // ondas que se abrem quando a trilha cresce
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
      var lado = Math.abs((i / N) * 2 - 1);           // espelha os dois lados, sem emenda no topo
      var faixa = esp ? esp[2 + Math.floor(Math.pow(lado, 1.6) * 110)] / 255 : 0;
      var onda = esp ? (fundo.forma[Math.floor(lado * 900)] - 128) / 128 : 0;
      var forma = contorno(a, semMovimento ? 0 : t) * (1 - 0.24 * ativo + 0.45 * nivel) + (0.26 * faixa + 0.22 * onda) * ativo;
      var rr = r0 + (R * 0.96 - r0) * Math.max(0.10, Math.min(1, forma));
      var c = Math.cos(a), s = Math.sin(a);
      ctx.moveTo(cx + c * r0, cy + s * r0); ctx.lineTo(cx + c * rr, cy + s * rr);
    }
    ctx.stroke();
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

  var audio = null;

  /* ---------- som de fundo: a frequência dos vídeos, em laço contínuo ----------
     O navegador só deixa o som começar depois de um toque ou clique; por isso ele
     entra no primeiro gesto da pessoa e o botão "Som" liga e desliga quando quiser. */
  var btnSom = document.getElementById("btnSom"), btnOuvir = document.getElementById("btnOuvir");
  var rotuloOuvir = btnOuvir.querySelector(".ouvir__texto");
  var FUSAO = 4, VOLUME = 0.9;
  var fundo = { buffer: null, carregando: null, ligado: false, ganho: null, relogio: null, proximo: 0, analisador: null, dados: null, fontes: [] };
  var somDesligado = false;
  try { somDesligado = localStorage.getItem("medita-som") === "off"; } catch (e) {}

  function contexto() {
    if (!audio) { audio = new (window.AudioContext || window.webkitAudioContext)(); audio.onstatechange = marcarBotao; }
    if (audio.state !== "running") audio.resume().catch(function () {});
    return audio;
  }
  function carregarFundo() {
    if (fundo.buffer) return Promise.resolve(fundo.buffer);
    if (!fundo.carregando) {
      fundo.carregando = fetch("assets/frequencia.m4a")
        .then(function (r) { if (!r.ok) throw new Error("som"); return r.arrayBuffer(); })
        .then(function (dados) {
          return new Promise(function (ok, erro) { contexto().decodeAudioData(dados, ok, erro); });
        })
        .then(function (b) { fundo.buffer = b; return b; });
      fundo.carregando.catch(function () { fundo.carregando = null; });
    }
    return fundo.carregando;
  }
  // cada volta entra em fusão com o fim da anterior, para o laço não ter emenda
  function agendarVolta(quando) {
    if (!fundo.ligado) return;
    var ac = audio, dur = fundo.buffer.duration;
    var fonte = ac.createBufferSource(), g = ac.createGain();
    fonte.buffer = fundo.buffer;
    g.gain.setValueAtTime(0, quando);
    g.gain.linearRampToValueAtTime(1, quando + FUSAO);
    g.gain.setValueAtTime(1, quando + dur - FUSAO);
    g.gain.linearRampToValueAtTime(0, quando + dur);
    fonte.connect(g); g.connect(fundo.ganho); g.connect(fundo.analisador);
    fonte.start(quando); fonte.stop(quando + dur + 0.1);
    fundo.fontes.push(fonte);
    fonte.onended = function () { var k = fundo.fontes.indexOf(fonte); if (k >= 0) fundo.fontes.splice(k, 1); };
    fundo.proximo = quando + dur - FUSAO;
    fundo.relogio = setTimeout(function () { agendarVolta(fundo.proximo); },
      Math.max(0, (fundo.proximo - ac.currentTime - 6) * 1000));
  }
  function marcarBotao() {
    // só mostra "ligado" quando o som está saindo de verdade
    var tocando = fundo.ligado && !!audio && audio.state === "running";
    btnSom.setAttribute("aria-pressed", String(tocando));
    btnSom.classList.toggle("ligado", tocando);
    btnSom.querySelector(".som__texto").textContent = tocando ? "Desligar som" : "Ligar som";
    rotuloOuvir.textContent = tocando ? "Pausar o som" : "Ouvir o som";
    btnOuvir.setAttribute("aria-pressed", String(tocando));
  }
  function ligarFundo() {
    if (fundo.ligado) return;
    fundo.ligado = true; marcarBotao();
    var ac;
    try { ac = contexto(); } catch (e) { fundo.ligado = false; marcarBotao(); return; }
    carregarFundo().then(function () {
      if (!fundo.ligado || fundo.ganho) return;
      fundo.ganho = ac.createGain();
      fundo.ganho.gain.setValueAtTime(0.0001, ac.currentTime);
      fundo.ganho.gain.exponentialRampToValueAtTime(VOLUME, ac.currentTime + 3);
      if (!fundo.analisador) {
        fundo.analisador = ac.createAnalyser(); fundo.analisador.fftSize = 2048; fundo.analisador.smoothingTimeConstant = 0.82;
        fundo.dados = new Uint8Array(fundo.analisador.frequencyBinCount);
        fundo.forma = new Uint8Array(fundo.analisador.fftSize);
        var mudo = ac.createGain(); mudo.gain.value = 0; fundo.analisador.connect(mudo); mudo.connect(ac.destination);
      }
      fundo.ganho.connect(ac.destination);
      agendarVolta(ac.currentTime + 0.05);
      if (semMovimento) requestAnimationFrame(desenhar);
    }).catch(function () { fundo.ligado = false; marcarBotao(); });
  }
  function desligarFundo() {
    if (!fundo.ligado) return;
    fundo.ligado = false; marcarBotao();
    clearTimeout(fundo.relogio);
    var g = fundo.ganho; fundo.ganho = null;
    var parar = fundo.fontes.slice(); fundo.fontes = [];
    parar.forEach(function (f) { try { f.stop(audio.currentTime + 1.3); } catch (e) {} });
    if (g && audio) {
      g.gain.cancelScheduledValues(audio.currentTime);
      g.gain.setValueAtTime(Math.max(g.gain.value, 0.0001), audio.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 1.2);
      setTimeout(function () { try { g.disconnect(); } catch (e) {} }, 1500);
    }
    // corte seco depois do fade: para tudo, mesmo que alguma fonte não tenha obedecido ao stop
    setTimeout(function () {
      if (fundo.ligado || !audio) return;
      parar.forEach(function (f) { try { f.disconnect(); } catch (e) {} });
      audio.suspend().catch(function () {});
    }, 1400);
  }
  // no iPhone, a chave de silencioso cala este tipo de som; isto pede para tocar como música
  function comoMusica() { try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {} }
  function acordar() { comoMusica(); if (audio && audio.state !== "running") audio.resume().catch(function () {}); }
  function alternarSom() {
    // se o navegador ainda segurava o som, o clique só destrava: não desliga
    if (fundo.ligado && audio && audio.state !== "running") { acordar(); return; }
    if (fundo.ligado) desligarFundo(); else { comoMusica(); ligarFundo(); }
    try { localStorage.setItem("medita-som", fundo.ligado ? "on" : "off"); } catch (e) {}
  }
  [btnSom, btnOuvir, document.getElementById("btnTocar")].forEach(function (b) { b.addEventListener("click", alternarSom); });
  // entra sozinho: tenta ao abrir a página e, se o navegador segurar, no primeiro toque,
  // clique ou tecla (no celular só o fim do toque libera o som, por isso vários eventos)
  function gesto(ev) {
    if (ev.target && ev.target.closest && ev.target.closest("#btnSom, #btnOuvir, #btnTocar")) return;
    if (fundo.ligado) { acordar(); return; }
    if (!somDesligado && !gesto.feito) { gesto.feito = true; comoMusica(); ligarFundo(); }
  }
  ["pointerup", "touchend", "click", "keydown"].forEach(function (tipo) { document.addEventListener(tipo, gesto, { passive: true }); });
  if (!somDesligado) { gesto.feito = true; ligarFundo(); }
  // silencia quando a aba sai de vista
  document.addEventListener("visibilitychange", function () {
    if (!audio || !fundo.ligado) return;
    if (document.hidden) audio.suspend(); else audio.resume().catch(function () {});
  });

  document.getElementById("ano").textContent = new Date().getFullYear();
})();
