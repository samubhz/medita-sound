/*
  EXPERIÊNCIAS DA MEDITA SOUND
  ----------------------------
  Para acrescentar uma experiência nova, copie um bloco { ... } abaixo,
  cole no fim da lista e troque os textos e a foto.

  campos:
    id       -> apelido curto, sem espaços (usado no link: #exp-id)
    rotulo   -> linha pequena acima do título
    nome     -> título da experiência (cada item da lista é uma linha)
    resumo   -> frase de destaque, em itálico dourado
    texto    -> parágrafo de explicação
    topicos  -> lista de pontos curtos (pode ficar vazia: [])
    foto     -> arquivo dentro de assets/img/
    alt      -> descrição da foto, para acessibilidade
    foco     -> ponto da foto que deve aparecer (ex.: "50% 60%")
    cor      -> cor do fundo: "roxo", "azul", "vinho" ou "ocre"
    beneficios -> benefícios que vão na mensagem de compartilhar no WhatsApp
    pagina   -> endereço da página própria da experiência (experiencias/<pagina>/)
    embreve  -> true mostra o selo "em breve" e esconde o botão
*/
window.EXPERIENCIAS = [
  {
    id: "sound-healing",
    pagina: "banho-de-som",
    rotulo: "Sound Healing",
    nome: ["Banho de som", "em grupo"],
    resumo: "Uma experiência sonora imersiva, conduzida por sons e vibrações de instrumentos de alta frequência.",
    texto: "Deitados e confortáveis, os participantes são envolvidos em um ambiente tranquilo e acolhedor para receber essa experiência sonora. O som conduz a um relaxamento profundo, favorece a redução do estresse e abre espaço para a percepção do próprio corpo.",
    topicos: ["Sessões em grupo realizadas em hotéis, spas, eventos ou no nosso espaço.", "Indicado para quem busca pausa, descanso, regulação do sistema nervoso, relaxamento e ampliação de consciência."],
    foto: "banho-de-som-em-grupo-ao-ar-livre-praia-do-forte.webp",
    alt: "Grupo deitado em roda sob as árvores durante um banho de som ao ar livre em Praia do Forte",
    foco: "50% 55%",
    cor: "roxo",
    beneficios: ["relaxamento profundo do corpo e da mente", "redução do estresse e da tensão acumulada", "uma pausa de verdade, longe da pressa do dia", "mais percepção do próprio corpo"]
  },
  {
    id: "flutuasom",
    pagina: "flutuasom",
    rotulo: "Sound Healing na água",
    nome: ["FlutuaSOM"],
    resumo: "Flutuação, água e som em uma única experiência.",
    texto: "Os participantes são acomodados em colchões infláveis sobre a piscina enquanto recebem o Sound Healing. A água propaga as vibrações e cria uma percepção sensorial que não se encontra em uma sessão convencional.",
    topicos: ["Pode ser realizada em piscinas de hotéis, residências e espaços parceiros.", "Uma vivência para relaxar profundamente e perceber o som e o próprio corpo de outro jeito, flutuando sobre a água."],
    foto: "flutuasom-banho-de-som-na-piscina-praia-do-forte.webp",
    alt: "Participantes flutuando em colchões na piscina durante o FlutuaSOM, banho de som na água da Medita Sound",
    foco: "40% 72%",
    cor: "azul",
    beneficios: ["a sensação de leveza de flutuar sobre a água", "as vibrações do som sentidas no corpo inteiro, pela água", "um relaxamento profundo, embalado pela água e pelo som", "uma vivência sensorial rara, difícil de esquecer"]
  },
  {
    id: "equipes",
    pagina: "sound-healing-para-equipes",
    rotulo: "Sound Healing para equipes",
    nome: ["Cuidar de", "quem cuida"],
    resumo: "Uma pausa restauradora para equipes que passam o dia cuidando dos outros.",
    texto: "Sessões exclusivas para colaboradores de hotéis, spas e empresas. O relaxamento profundo favorece a redução da tensão acumulada e traz mais presença e disposição para o dia a dia.",
    topicos: ["Sessões periódicas dentro da programação de bem-estar da equipe.", "Quem vive a experiência apresenta o cuidado com mais propriedade: conhece no próprio corpo aquilo que oferece ao outro. E quem está relaxado, presente e restaurado, trabalha melhor, atende melhor e produz mais."],
    foto: "cuidar-de-quem-cuida-sound-healing-equipes-praia-do-forte.webp",
    alt: "Grupo deitado em um deque durante uma sessão de Sound Healing para equipes, em Praia do Forte",
    foco: "50% 62%",
    cor: "ocre",
    beneficios: ["uma pausa real para quem passa o dia cuidando dos outros", "menos tensão acumulada na rotina", "mais presença e disposição no trabalho", "uma equipe que conhece no próprio corpo o cuidado que oferece"]
  }
];
