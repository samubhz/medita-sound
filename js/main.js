/* ============ MEDITA SOUND · comportamento ============ */
(function () {
  "use strict";
  var semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var WHATS = "https://wa.me/5571991198081?text=";

  /* ---------- experiências (vêm de js/experiencias.js) ---------- */
  var lista = document.getElementById("listaExperiencias");
  (window.EXPERIENCIAS || []).forEach(function (e, i) {
    var art = document.createElement("article");
    art.className = "exp faixa--" + (["roxo", "azul", "vinho", "ocre"].indexOf(e.cor) >= 0 ? e.cor : "roxo");
    art.id = "exp-" + e.id;
    var msg = encodeURIComponent("Olá, Juliana! Vim pelo site da Medita Sound e quero saber mais sobre: " + e.nome.join(" ") + ".");
    var topicos = (e.topicos || []).map(function (t) { return "<li>" + t + "</li>"; }).join("");
    art.innerHTML =
      '<div class="exp__texto"><div class="arcos" aria-hidden="true"></div>' +
        '<p class="rotulo revela"><span class="exp__n">' + String(i + 1).padStart(2, "0") + "</span>" + e.rotulo + "</p>" +
        '<h3 class="titulo revela">' + (e.pagina ? '<a class="exp__link" href="experiencias/' + e.pagina + '/">' + e.nome.join("<br>") + "</a>" : e.nome.join("<br>")) + "</h3>" +
        '<span class="fio revela"></span>' +
        '<p class="destaque revela">' + e.resumo + "</p>" +
        '<p class="revela">' + e.texto + "</p>" +
        (e.pagina ? '<a class="exp__mais revela" href="experiencias/' + e.pagina + '/">Conheça a experiência</a>' : "") +
        (topicos ? '<ul class="exp__topicos revela">' + topicos + "</ul>" : "") +
        (e.embreve ? '<span class="selo revela">Em breve</span>'
                   : '<div class="exp__acoes revela"><a class="botao botao--linha" target="_blank" rel="noopener" href="' + WHATS + msg + '">Quero essa experiência</a>' +
                     '<a class="partilha" data-partilha="exp" data-exp="' + i + '" href="https://wa.me/" target="_blank" rel="noopener">' +
                     '<span class="partilha__icone" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#i-whats"/></svg></span>' +
                     '<span class="partilha__texto">Compartilhar</span></a></div>') +
      "</div>" +
      '<div class="exp__foto"><img loading="lazy" src="assets/img/' + e.foto + '" alt="' + e.alt + '" style="object-position:' + (e.foco || "50% 50%") + '"></div>';
    lista.appendChild(art);
  });

  /* ---------- intenções (vêm de js/intencoes.js) ---------- */
  var listaInt = document.getElementById("listaIntencoes");
  (window.INTENCOES || []).forEach(function (it, i) {
    var li = document.createElement("li");
    li.className = "intencao revela" + (it.sobMedida ? " intencao--sob" : "");
    var msg = encodeURIComponent(it.sobMedida
      ? "Olá, Juliana! Vim pelo site da Medita Sound e quero desenhar uma experiência com uma intenção própria."
      : "Olá, Juliana! Vim pelo site da Medita Sound e quero uma experiência com o caminho " + it.nome + " (" + it.convite.replace(/\.$/, "").toLowerCase() + ").");
    if (!it.sobMedida) li.id = "int-" + it.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    li.innerHTML =
      '<a class="intencao__link" target="_blank" rel="noopener" href="' + WHATS + msg + '">' +
        '<span class="intencao__marca" aria-hidden="true"></span>' +
        '<span class="intencao__n">' + (it.sobMedida ? "✦" : String(i + 1).padStart(2, "0")) + "</span>" +
        '<h3 class="intencao__nome">' + it.nome + "</h3>" +
        '<p class="intencao__convite">' + it.convite + "</p>" +
        '<p class="intencao__como">' + it.como + "</p>" +
        (it.instrumentos ? '<p class="intencao__ideal"><span>Instrumentos</span>' + it.instrumentos + "</p>" : "") +
        '<span class="intencao__acao">' + (it.sobMedida ? "Desenhar a minha experiência" : "Quero essa intenção") + "</span>" +
      "</a>";
    if (!it.sobMedida) li.innerHTML +=
      '<a class="partilha intencao__partilha" data-partilha="int" data-int="' + i + '" href="https://wa.me/" target="_blank" rel="noopener">' +
        '<span class="partilha__icone" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#i-whats"/></svg></span>' +
        '<span class="partilha__texto">Compartilhar</span></a>';
    listaInt.appendChild(li);
  });

  /* ---------- compartilhar no WhatsApp (sem número: a pessoa escolhe o contato) ---------- */
  var SITE = location.protocol.indexOf("http") === 0 ? location.origin + location.pathname : "https://samubhz.github.io/medita-sound/";
  var TEXTOS = {
    som: "Você já viveu um banho de som? Na Medita Sound, tigelas, gongos e sinos conduzem o corpo a um relaxamento profundo e a mente ao silêncio. Lembrei de você ✨\n\n" + SITE + "#sound-healing",
    intencoes: "Sabia que dá para viver uma experiência de som com intenção? A Medita Sound cria cada vivência a partir de um propósito, inspirada nos elementos ✨\n\n" +
      (window.INTENCOES || []).filter(function (it) { return !it.sobMedida; }).map(function (it) { return "*" + it.nome + "*: " + it.convite.charAt(0).toLowerCase() + it.convite.slice(1, -1); }).join("\n") +
      "\n\nPensei em você. Qual delas é a sua?\n" + SITE + "#intencoes",
    sobre: "Quero te apresentar a Medita Sound: Juliana e Rick conduzem experiências de Sound Healing em Praia do Forte, em hotéis, empresas e eventos. É daquelas coisas que a gente sente no corpo ✨\n\n" + SITE + "#sobre",
    site: "Conheci a Medita Sound, experiências de Sound Healing em Praia do Forte: um banho de som para desacelerar, respirar e voltar para si. Lembrei de você ✨\n\n" + SITE
  };
  function textoExp(e) {
    // *texto* sai em negrito no WhatsApp
    var ben = (e.beneficios || []).map(function (b) { return "• " + b; }).join("\n");
    return "Olha que experiência linda: *" + e.nome.join(" ") + "*, da Medita Sound ✨\n\n" + e.resumo +
      (ben ? "\n\n*O que ela traz:*\n" + ben : "") +
      "\n\nLembrei de você. Dá uma olhada:\n" + SITE + (e.pagina ? "experiencias/" + e.pagina + "/" : "#exp-" + e.id);
  }
  function textoInt(it) {
    var ben = (it.beneficios || []).map(function (b) { return "• " + b; }).join("\n");
    var id = "int-" + it.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return "Olha que lindo: uma experiência de som com o caminho *" + it.nome + "*, da Medita Sound ✨\n\n" + it.convite + " " + it.como +
      (ben ? "\n\n*O que ela traz:*\n" + ben : "") +
      "\n\nLembrei de você. Dá uma olhada:\n" + SITE + "#" + id;
  }
  document.querySelectorAll("[data-partilha]").forEach(function (a) {
    var chave = a.getAttribute("data-partilha");
    var texto = chave === "exp" ? textoExp(window.EXPERIENCIAS[+a.getAttribute("data-exp")])
              : chave === "int" ? textoInt(window.INTENCOES[+a.getAttribute("data-int")]) : TEXTOS[chave];
    a.href = "https://wa.me/?text=" + encodeURIComponent(texto);
    a.setAttribute("aria-label", a.textContent.trim() + " no WhatsApp");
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
  var nivel = 0, ativo = 0, ultimaOnda = 0, suave = new Float32Array(N), som = null;
  // movimento medido da trilha (js/trilha.js): volume e 24 faixas de frequência, 20 vezes por segundo
  var trilha = null;
  (function () {
    var T = window.TRILHA; if (!T || !window.atob) return;
    function bytes(b64) { var bin = atob(b64), u = new Uint8Array(bin.length); for (var k = 0; k < bin.length; k++) u[k] = bin.charCodeAt(k); return u; }
    trilha = { fps: T.fps, faixas: T.faixas, quadros: T.quadros, nivel: bytes(T.nivel), dados: bytes(T.dados) };
  })();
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
    // acompanha a trilha: lê, no ponto em que a música está, o volume geral (abre a aura)
    // e a força de cada faixa de frequência (cada uma puxa um grupo de raios)
    var tocando = !!som && !som.paused, alvo = 0, q0 = 0, q1 = 0, mix = 0;
    if (tocando && trilha) {
      var pos = (som.currentTime * trilha.fps) % trilha.quadros;
      q0 = Math.floor(pos); q1 = (q0 + 1) % trilha.quadros; mix = pos - q0;
      alvo = (trilha.nivel[q0] * (1 - mix) + trilha.nivel[q1] * mix) / 255;
      if (alvo - nivel > 0.10 && agora - ultimaOnda > 1600) { ondas.push(agora); ultimaOnda = agora; }
    }
    nivel += (alvo - nivel) * 0.12;
    ativo += ((tocando ? 1 : 0) - ativo) * 0.03;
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
      var faixa = 0;
      if (tocando && trilha) {
        var fb = lado * (trilha.faixas - 1), f0 = Math.floor(fb), f1 = Math.min(trilha.faixas - 1, f0 + 1), fm = fb - f0;
        var antes = trilha.dados[q0 * trilha.faixas + f0] * (1 - fm) + trilha.dados[q0 * trilha.faixas + f1] * fm;
        var depois = trilha.dados[q1 * trilha.faixas + f0] * (1 - fm) + trilha.dados[q1 * trilha.faixas + f1] * fm;
        faixa = (antes * (1 - mix) + depois * mix) / 255;
      }
      suave[i] += (faixa - suave[i]) * 0.25;
      var forma = contorno(a, semMovimento ? 0 : t) * (1 - 0.24 * ativo + 0.42 * nivel) + (0.34 * suave[i] - 0.06) * ativo;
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

  /* ---------- raios de fundo (os "arcos" atrás dos títulos): 112 raios que ondulam
     como a aura da logo, giram devagar e respiram com a trilha. Cada arco tem a sua
     própria fase, para não ficarem todos iguais. Só os que estão na tela são desenhados. ---------- */
  (function () {
    var els = Array.prototype.slice.call(document.querySelectorAll(".arcos"));
    if (!els.length || semMovimento) return;
    var NR = 112, PASSO = Math.PI * 2 / NR, LARG = PASSO * (1.25 / (360 / 112));
    var itens = els.map(function (el, k) {
      var c = document.createElement("canvas"); c.setAttribute("aria-hidden", "true");
      el.appendChild(c); el.classList.add("arcos--vivo");
      return { el: el, cv: c, ctx: c.getContext("2d"), fase: k * 1.37, sentido: k % 2 ? -1 : 1, vis: false, cor: "", fundo: "" };
    });
    function medir(it) {
      var r = it.el.getBoundingClientRect(), lado = Math.min(1100, Math.round(r.width));
      it.cv.width = it.cv.height = Math.max(64, lado);
      var cs = getComputedStyle(it.el);
      it.cor = cs.getPropertyValue("--raio").trim() || "rgba(0,0,0,.12)";
      it.fundo = cs.getPropertyValue("--fundo").trim() || "transparent";
    }
    itens.forEach(medir);
    window.addEventListener("resize", function () { itens.forEach(medir); });
    var rodando = false, nivelF = 0;
    function quadro(agora) {
      var t = (agora - t0) / 1000, algum = false;
      var alvo = 0;
      if (som && !som.paused && trilha) {
        var q = Math.floor((som.currentTime * trilha.fps) % trilha.quadros);
        alvo = trilha.nivel[q] / 255;
      }
      nivelF += (alvo - nivelF) * 0.08;
      itens.forEach(function (it) {
        if (!it.vis) return; algum = true;
        var c = it.ctx, w = it.cv.width, R = w / 2, r0 = R * 0.304, giro = it.sentido * t * 0.026 + it.fase;
        c.clearRect(0, 0, w, w);
        c.fillStyle = it.cor; c.beginPath();
        for (var i = 0; i < NR; i++) {
          var a = i * PASSO + giro;
          // mesma família de ondas da logo: o contorno cresce de um lado, recua do outro
          var f = contorno(i * PASSO + it.fase, t * 0.55 + it.fase) * (1 + 0.22 * nivelF);
          var rr = R * (0.50 + 0.52 * Math.max(0.1, Math.min(1, f)));
          var a1 = a + LARG;
          c.moveTo(R + Math.cos(a) * r0, R + Math.sin(a) * r0);
          c.lineTo(R + Math.cos(a) * rr, R + Math.sin(a) * rr);
          c.lineTo(R + Math.cos(a1) * rr, R + Math.sin(a1) * rr);
          c.lineTo(R + Math.cos(a1) * r0, R + Math.sin(a1) * r0);
          c.closePath();
        }
        c.fill();
        // o disco liso do centro, como antes
        c.fillStyle = it.fundo; c.beginPath(); c.arc(R, R, r0, 0, Math.PI * 2); c.fill();
      });
      rodando = algum;
      if (algum) requestAnimationFrame(quadro);
    }
    function acordar() { if (!rodando) { rodando = true; requestAnimationFrame(quadro); } }
    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) {
          var it = itens.filter(function (x) { return x.el === en.target; })[0];
          if (it) it.vis = en.isIntersecting;
        });
        acordar();
      }, { rootMargin: "100px 0px" });
      itens.forEach(function (it) { obs.observe(it.el); });
    } else { itens.forEach(function (it) { it.vis = true; }); acordar(); }
  })();

  /* ---------- a aura da meditante (seção Sound Healing): os mesmos raios da logo,
     girando devagar em volta da cabeça e respirando com a trilha ---------- */
  (function () {
    var cv2 = document.getElementById("auraMeditante");
    if (!cv2) return;
    var c2 = cv2.getContext("2d"), N2 = 120, vis2 = false, niv2 = 0, ativ2 = 0, sv2 = new Float32Array(N2);
    function ajustar2() {
      var r = cv2.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      cv2.width = Math.round(r.width * d); cv2.height = Math.round(r.height * d);
    }
    function desenhar2(agora) {
      var t = (agora - t0) / 1000, w = cv2.width, h = cv2.height, cx = w / 2, cy = h / 2;
      var R = Math.min(w, h) / 2, r0 = R * 0.27, giro = semMovimento ? 0 : t * 0.16;
      c2.clearRect(0, 0, w, h);
      var tocando = !!som && !som.paused, alvo = 0, q0 = 0, q1 = 0, mix = 0;
      if (tocando && trilha) {
        var pos = (som.currentTime * trilha.fps) % trilha.quadros;
        q0 = Math.floor(pos); q1 = (q0 + 1) % trilha.quadros; mix = pos - q0;
        alvo = (trilha.nivel[q0] * (1 - mix) + trilha.nivel[q1] * mix) / 255;
      }
      niv2 += (alvo - niv2) * 0.12;
      ativ2 += ((tocando ? 1 : 0) - ativ2) * 0.03;
      // disco escuro atrás da cabeça, como no vídeo
      var g = c2.createRadialGradient(cx, cy, r0 * 0.2, cx, cy, r0 * 1.02);
      g.addColorStop(0, "rgba(16,24,38,.78)"); g.addColorStop(0.85, "rgba(16,24,38,.62)"); g.addColorStop(1, "rgba(16,24,38,0)");
      c2.fillStyle = g; c2.beginPath(); c2.arc(cx, cy, r0 * 1.02, 0, Math.PI * 2); c2.fill();
      c2.lineCap = "round"; c2.strokeStyle = "#D2B362"; c2.lineWidth = Math.max(1.1, R * 0.011);
      c2.beginPath();
      for (var i = 0; i < N2; i++) {
        var a = (i / N2) * Math.PI * 2 - Math.PI / 2 + giro;
        var lado = Math.abs((i / N2) * 2 - 1), faixa = 0;
        if (tocando && trilha) {
          var fb = lado * (trilha.faixas - 1), f0 = Math.floor(fb), f1 = Math.min(trilha.faixas - 1, f0 + 1), fm = fb - f0;
          var antes = trilha.dados[q0 * trilha.faixas + f0] * (1 - fm) + trilha.dados[q0 * trilha.faixas + f1] * fm;
          var depois = trilha.dados[q1 * trilha.faixas + f0] * (1 - fm) + trilha.dados[q1 * trilha.faixas + f1] * fm;
          faixa = (antes * (1 - mix) + depois * mix) / 255;
        }
        sv2[i] += (faixa - sv2[i]) * 0.25;
        // a forma ondulada acompanha o giro, como se a aura inteira rodasse
        var forma = contorno(a - giro * 0.35, semMovimento ? 0 : t * 0.8) * (1 - 0.2 * ativ2 + 0.36 * niv2) + (0.28 * sv2[i] - 0.05) * ativ2;
        var rr = r0 * 1.08 + (R * 0.97 - r0 * 1.08) * Math.max(0.12, Math.min(1, forma));
        var c = Math.cos(a), s2 = Math.sin(a);
        c2.moveTo(cx + c * r0 * 1.08, cy + s2 * r0 * 1.08); c2.lineTo(cx + c * rr, cy + s2 * rr);
      }
      c2.stroke();
      if (!semMovimento && vis2) requestAnimationFrame(desenhar2);
    }
    ajustar2();
    window.addEventListener("resize", function () { ajustar2(); requestAnimationFrame(desenhar2); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (ents) {
        var antes = vis2; vis2 = ents[0].isIntersecting;
        if (vis2 && !antes) requestAnimationFrame(desenhar2);
      }, { rootMargin: "120px 0px" }).observe(cv2);
    } else { vis2 = true; requestAnimationFrame(desenhar2); }
  })();

  /* ---------- trilha sonora: o áudio dos vídeos, em laço contínuo ----------
     É o player comum do navegador (o mesmo que toca qualquer música num site).
     Ele tenta começar ao abrir a página; se o navegador segurar, entra no primeiro
     toque, clique ou tecla. Os botões ligam e desligam de verdade (play e pause). */
  var btnSom = document.getElementById("btnSom"), btnOuvir = document.getElementById("btnOuvir");
  var rotuloOuvir = btnOuvir.querySelector(".ouvir__texto");
  var VOLUME = 0.9, querSom = true, subida = null;
  try { querSom = localStorage.getItem("medita-som") !== "off"; } catch (e) {}

  som = new Audio();
  som.loop = true; som.preload = "auto"; som.volume = VOLUME;
  som.src = som.canPlayType("audio/mp4") ? "assets/frequencia-loop.m4a" : "assets/frequencia-loop.mp3";

  function marcarBotao() {
    var tocando = !som.paused;
    btnSom.setAttribute("aria-pressed", String(tocando));
    btnSom.classList.toggle("ligado", tocando);
    btnSom.querySelector(".som__texto").textContent = tocando ? "Desligar som" : "Ligar som";
    rotuloOuvir.textContent = tocando ? "Pausar o som" : "Ouvir o som";
    btnOuvir.setAttribute("aria-pressed", String(tocando));
    if (semMovimento) requestAnimationFrame(desenhar);
  }
  ["play", "playing", "pause", "ended"].forEach(function (tipo) { som.addEventListener(tipo, marcarBotao); });

  function ligarSom() {
    if (!som.paused) return;
    clearInterval(subida);
    som.volume = 0.05;                       // entra subindo devagar (o iPhone ignora e toca direto)
    var r = som.play();
    subida = setInterval(function () {
      if (som.paused) { clearInterval(subida); return; }
      som.volume = Math.min(VOLUME, som.volume + 0.035);
      if (som.volume >= VOLUME) clearInterval(subida);
    }, 80);
    if (r && r.catch) r.catch(function () { clearInterval(subida); marcarBotao(); });
  }
  function desligarSom() { clearInterval(subida); som.pause(); }

  function alternarSom() {
    querSom = som.paused;
    if (querSom) ligarSom(); else desligarSom();
    try { localStorage.setItem("medita-som", querSom ? "on" : "off"); } catch (e) {}
  }
  [btnSom, btnOuvir, document.getElementById("btnTocar")].forEach(function (b) { b.addEventListener("click", alternarSom); });

  // primeiro gesto em qualquer lugar da página libera o som, se a pessoa não o desligou
  function gesto(ev) {
    if (ev.target && ev.target.closest && ev.target.closest("#btnSom, #btnOuvir, #btnTocar")) return;
    if (querSom && som.paused && !document.hidden) ligarSom();
  }
  ["pointerup", "touchend", "click", "keydown"].forEach(function (tipo) { document.addEventListener(tipo, gesto, { passive: true }); });
  if (querSom) ligarSom();
  // pausa quando a aba sai de vista e volta quando ela reaparece
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) desligarSom(); else if (querSom) ligarSom();
  });
  marcarBotao();

  document.getElementById("ano").textContent = new Date().getFullYear();
})();
