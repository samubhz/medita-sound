"""Gera as páginas próprias de cada experiência em experiencias/<slug>/index.html.
Uso: python3 _ferramentas/gerar_paginas.py   (na pasta site/)"""
import json, subprocess, os, html, sys, re
from urllib.parse import quote
sys.path.insert(0, os.path.dirname(__file__))
from paginas_conteudo import PAGINAS

BASE = "https://samubhz.github.io/medita-sound/"
WHATS = "https://wa.me/5571991198081?text="
EXPS = json.loads(subprocess.check_output(["node", "-e",
  'global.window={};require("./js/experiencias.js");console.log(JSON.stringify(window.EXPERIENCIAS))']))
V = re.search(r'style\.css\?v=(\d+)', open("index.html").read()).group(1)
WA_ICON = open("index.html").read().split('<symbol id="i-whats"')[1].split("</symbol>")[0]
CORES = ["roxo", "azul", "vinho", "ocre"]

def e(t): return html.escape(t, quote=True)
def partilha(texto, rotulo="Compartilhar"):
  return ('<a class="partilha" href="https://wa.me/?text=' + quote(texto) + '" target="_blank" rel="noopener" aria-label="' + rotulo + ' no WhatsApp">'
          '<span class="partilha__icone" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#i-whats"/></svg></span>'
          '<span class="partilha__texto">' + rotulo + '</span></a>')

paginas = [(x, PAGINAS[x["id"]]) for x in EXPS if x["id"] in PAGINAS]
for x, p in paginas:
  url = BASE + "experiencias/" + p["slug"] + "/"
  nome = " ".join(x["nome"])
  cor = x["cor"]; outras = [c for c in CORES if c != cor]
  foto = "../../assets/img/" + x["foto"]
  msg = WHATS + quote("Olá, Juliana! Vim pelo site da Medita Sound e quero saber mais sobre: " + nome + ".")
  ben = x.get("beneficios", [])
  share_txt = ("Olha que experiência linda: *" + nome + "*, da Medita Sound ✨\n\n" + x["resumo"] +
               ("\n\n*O que ela traz:*\n" + "\n".join("• " + b for b in ben) if ben else "") +
               "\n\nLembrei de você. Dá uma olhada:\n" + url)
  ld = {"@context": "https://schema.org", "@graph": [
    {"@type": "Service", "@id": url + "#servico", "name": nome, "serviceType": "Sound Healing",
     "description": p["descricao"], "url": url, "image": BASE + "assets/img/" + x["foto"],
     "provider": {"@id": BASE + "#negocio"},
     "areaServed": ["Praia do Forte", "Mata de São João", "Litoral Norte da Bahia", "Salvador"]},
    {"@type": "BreadcrumbList", "itemListElement": [
      {"@type": "ListItem", "position": 1, "name": "Medita Sound", "item": BASE},
      {"@type": "ListItem", "position": 2, "name": "Experiências", "item": BASE + "#experiencias"},
      {"@type": "ListItem", "position": 3, "name": nome, "item": url}]},
    {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p["faq"]]},
  ]}
  def faq_html(a):
    return e(a).replace("(71) 99119-8081", '<a href="https://wa.me/5571991198081" target="_blank" rel="noopener">(71) 99119-8081</a>')
  outras_exps = [(y, PAGINAS[y["id"]]) for y in EXPS if y["id"] in PAGINAS and y["id"] != x["id"]]
  doc = f'''<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{e(p["titulo_seo"])}</title>
  <meta name="description" content="{e(p["descricao"])}">
  <link rel="canonical" href="{url}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="Medita Sound">
  <meta property="og:title" content="{e(nome)} · Medita Sound">
  <meta property="og:description" content="{e(x["resumo"])}">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{BASE}assets/img/{x["foto"]}">
  <meta property="og:image:alt" content="{e(x["alt"])}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#61354C">
  <link rel="icon" href="../../assets/simbolo.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="../../assets/icone-180.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600;1,700family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Montserrat:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../css/style.css?v={V}">
  <script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body class="pagina">
  <svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-whats"{WA_ICON}</symbol><symbol id="i-insta" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/></symbol></svg>
  <a class="pular" href="#conteudo">Pular para o conteúdo</a>

  <header class="topo rolou" id="topo">
    <a class="topo__marca" href="../../" aria-label="Medita Sound, página inicial">
      <img src="../../assets/simbolo.svg" alt="" width="34" height="40">
      <img class="topo__nome" src="../../assets/nome.svg" alt="Medita Sound" width="150" height="18">
    </a>
    <button class="topo__menu" id="btnMenu" aria-expanded="false" aria-controls="nav" aria-label="Abrir menu">
      <span></span><span></span>
    </button>
    <nav class="topo__nav" id="nav" aria-label="Principal">
      <a href="../../#sound-healing">Sound Healing</a>
      <a href="../../#experiencias">Experiências</a>
      <a href="../../#intencoes">Intenções</a>
      <a href="../../#meditacao">Meditação</a>
      <a href="../../#sobre">Quem somos</a>
      <a href="../../#junte-se">Junte-se a nós</a>
      <a class="topo__insta" href="https://www.instagram.com/medita.sound/" target="_blank" rel="noopener" aria-label="Instagram da Medita Sound (@medita.sound)"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-insta"/></svg><span class="topo__insta-texto">Instagram</span></a>
      <a class="botao botao--linha" href="#contato">Fale com a gente</a>
    </nav>
  </header>

  <main id="conteudo">
    <article class="exp faixa--{cor} pagina__topo">
      <div class="exp__texto">
        <div class="arcos" aria-hidden="true"></div>
        <nav class="trilha revela" aria-label="Você está em"><a href="../../">Início</a><span aria-hidden="true">/</span><a href="../../#experiencias">Experiências</a><span aria-hidden="true">/</span><span aria-current="page">{e(nome)}</span></nav>
        <p class="rotulo revela">{e(x["rotulo"])}</p>
        <h1 class="titulo revela">{"<br>".join(e(n) for n in x["nome"])}<span class="pagina__sub">{e(p["h1_extra"])}</span></h1>
        <span class="fio revela"></span>
        <p class="destaque revela">{e(x["resumo"])}</p>
        <div class="exp__acoes revela">
          <a class="botao" target="_blank" rel="noopener" href="{msg}">Quero essa experiência</a>
          {partilha(share_txt)}
        </div>
      </div>
      <div class="exp__foto"><img src="{foto}" alt="{e(x["alt"])}" style="object-position:{x.get("foco","50% 50%")}" width="960" height="1280"></div>
    </article>

    <section class="faixa faixa--{outras[0]}">
      <div class="arcos arcos--esq" aria-hidden="true"></div>
      <div class="miolo pagina__texto revela">
        <p class="rotulo">A experiência</p>
        <h2 class="titulo">{"Por que " if x["id"] == "equipes" else "O que é "}{e(nome) if x["id"] != "equipes" else "cuidar de quem cuida"}</h2>
        <span class="fio"></span>
        {"".join("<p>" + e(t) + "</p>" for t in p["intro"])}
      </div>
    </section>

    <section class="faixa faixa--{outras[1]}">
      <div class="arcos arcos--dir" aria-hidden="true"></div>
      <div class="miolo">
        <div class="revela">
          <p class="rotulo">Benefícios</p>
          <h2 class="titulo">O que ela traz</h2>
          <span class="fio"></span>
        </div>
        <ul class="cartoes">
{chr(10).join(f'          <li class="cartao revela"><span class="cartao__n">{i+1:02d}</span><p>{e(b[0].upper() + b[1:])}.</p></li>' for i, b in enumerate(ben))}
        </ul>
      </div>
    </section>

    <section class="faixa faixa--{outras[2]} sessao">
      <div class="miolo sessao__grade">
        <figure class="foto-degrade foto-degrade--esq revela">
          <img src="../../assets/img/{p["foto2"]}" alt="{e(p["foto2_alt"])}" loading="lazy" width="720" height="1280">
        </figure>
        <div class="revela">
          <p class="rotulo">Passo a passo</p>
          <h2 class="titulo">{e(p["passos_titulo"])}</h2>
          <span class="fio"></span>
          <ol class="passos">
{chr(10).join(f'            <li><span>{i+1}</span><div><h3>{e(t)}</h3><p>{e(d)}</p></div></li>' for i, (t, d) in enumerate(p["passos"]))}
          </ol>
          {"<ul class='exp__topicos'>" + "".join("<li>" + e(t) + "</li>" for t in x.get("topicos", [])) + "</ul>" if x.get("topicos") else ""}
        </div>
      </div>
    </section>

    <section class="faixa faixa--azul perguntas" aria-labelledby="tFaq">
      <div class="arcos arcos--dir" aria-hidden="true"></div>
      <div class="miolo perguntas__grade">
        <div class="revela">
          <p class="rotulo">Perguntas frequentes</p>
          <h2 class="titulo" id="tFaq">Sobre {e(nome)}</h2>
          <span class="fio"></span>
        </div>
        <div class="perguntas__lista">
{chr(10).join(f'          <details class="pergunta revela"><summary><h3>{e(q)}</h3><span class="pergunta__sinal" aria-hidden="true"></span></summary><p>{faq_html(a)}</p></details>' for q, a in p["faq"])}
        </div>
      </div>
    </section>

    <section class="faixa faixa--roxo contato" id="contato">
      <div class="arcos arcos--centro" aria-hidden="true"></div>
      <div class="miolo contato__centro revela">
        <img class="contato__simbolo" src="../../assets/simbolo.svg" alt="" width="110" height="131">
        <p class="rotulo">Contato</p>
        <h2 class="titulo">Vamos levar o som<br>ao seu espaço?</h2>
        <p class="destaque">Conte como é o lugar e o momento, e a gente desenha a experiência.</p>
        <div class="inicio__acoes">
          <a class="botao" href="{msg}" target="_blank" rel="noopener">Conversar no WhatsApp</a>
        </div>
        <p class="contato__fone">Juliana Santos · (71) 99119-8081</p>
        <a class="partilha contato__insta" href="https://www.instagram.com/medita.sound/" target="_blank" rel="noopener" aria-label="Instagram da Medita Sound"><span class="partilha__icone" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#i-insta"/></svg></span><span class="partilha__texto">@medita.sound</span></a>
        <p class="partilha-linha partilha-linha--fim"><span>Conhece alguém que vai amar viver isso?</span>{partilha(share_txt, "Envie esta experiência")}</p>
      </div>
    </section>

    <nav class="faixa faixa--vinho outras" aria-labelledby="tOutras">
      <div class="miolo">
        <p class="rotulo revela">Continue explorando</p>
        <h2 class="titulo revela" id="tOutras">Outras experiências</h2>
        <ul class="outras__lista">
{chr(10).join(f'          <li class="revela"><a href="../{q["slug"]}/"><img src="../../assets/img/{y["foto"]}" alt="" loading="lazy" width="960" height="1280"><span class="outras__rotulo">{e(y["rotulo"])}</span><span class="outras__nome">{e(" ".join(y["nome"]))}</span></a></li>' for y, q in outras_exps)}
          <li class="revela"><a href="../../#intencoes" class="outras__int"><span class="outras__rotulo">Sob medida</span><span class="outras__nome">Experiências com intenção</span></a></li>
        </ul>
      </div>
    </nav>
  </main>

  <footer class="rodape">
    <img src="../../assets/nome.svg" alt="Medita Sound" width="170" height="20">
    <p>Experiências sonoras. Bem-estar em diferentes espaços e contextos.</p>
    <a class="rodape__insta" href="https://www.instagram.com/medita.sound/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-insta"/></svg>@medita.sound</a>
    <p class="rodape__fim">© <span id="ano"></span> Medita Sound · Praia do Forte, Bahia</p>
  </footer>
  <script src="../../js/pagina.js?v={V}"></script>
</body>
</html>
'''
  os.makedirs("experiencias/" + p["slug"], exist_ok=True)
  open("experiencias/" + p["slug"] + "/index.html", "w").write(doc)
  print("ok", p["slug"])
