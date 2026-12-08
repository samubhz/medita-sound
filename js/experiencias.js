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
    resumo: "Uma experiência sonora imersiva, conduzida por sons e vibrações de instrumentos terapêuticos.",
    texto: "Deitados e confortáveis, os participantes são envolvidos por tigelas, gongos e sinos. O som conduz a um relaxamento profundo, favorece a redução do estresse e abre espaço para a percepção do próprio corpo.",
    topicos: ["Sessões em grupo, em hotéis, spas, eventos ou no nosso espaço.", "Indicado para quem busca pausa, descanso e presença."],
    foto: "banho-de-som-em-grupo-ao-ar-livre-praia-do-forte.webp",
    alt: "Grupo deitado em roda sob as árvores durante um banho de som ao ar livre em Praia do Forte",
    foco: "50% 55%",
    cor: "roxo",
    beneficios: ["relaxamento profundo do corpo e da mente", "alívio do estresse e da tensão acumulada", "sono mais tranquilo e sensação de leveza", "um momento de presença, longe da pressa do dia"]
  },
  {
    id: "flutuasom",
    pagina: "flutuasom",
    rotulo: "Sound Healing na água",
    nome: ["FlutuaSOM"],
    resumo: "Flutuação, água e som em uma única experiência.",
    texto: "Os participantes são acomodados em colchões infláveis sobre a piscina enquanto recebem o Sound Healing. A água propaga as vibrações e cria uma percepção sensorial que não se encontra em uma sessão convencional.",
    topicos: ["Uma vivência exclusiva, pensada para hotéis, pousadas e casas com piscina.", "Formato e duração definidos em conjunto com cada espaço."],
    foto: "flutuasom-banho-de-som-na-piscina-praia-do-forte.webp",
    alt: "Participantes flutuando em colchões na piscina durante o FlutuaSOM, banho de som na água da Medita Sound",
    foco: "40% 72%",
    cor: "azul",
    beneficios: ["a sensação de leveza de flutuar sobre a água", "as vibrações do som sentidas no corpo inteiro, pela água", "um relaxamento profundo, embalado pela água e pelo som", "uma vivência sensorial rara, difícil de esquecer"]
  },
  {
    id: "equipes",
    pagina: "sound-healing-para-equipes",
    rotulo: "Sound Healing",
    nome: ["Para quem cuida"],
    resumo: "Uma pausa restauradora para equipes que passam o dia cuidando dos outros.",
    texto: "Sessões exclusivas para colaboradores de hotéis, spas e empresas. O relaxamento profundo favorece a redução da tensão acumulada e traz mais presença e disposição para o dia a dia.",
    topicos: ["Sessões periódicas, dentro da programação de bem-estar da equipe.", "Quem vive a experiência apresenta o cuidado com mais propriedade."],
    foto: "sound-healing-para-equipes-e-empresas-bahia.webp",
    alt: "Equipe deitada em um salão iluminado por velas durante uma sessão de Sound Healing para empresas",
    foco: "45% 55%",
    cor: "ocre",
    beneficios: ["uma pausa real para quem passa o dia cuidando dos outros", "menos tensão e cansaço acumulados na rotina", "mais disposição, foco e bom humor no trabalho", "uma equipe que sente na pele o cuidado que oferece"]
  },
  {
    id: "em-breve",
    rotulo: "Em breve",
    nome: ["Novas", "experiências"],
    resumo: "O som continua se desdobrando em novos formatos.",
    texto: "Estamos preparando novas vivências sonoras para diferentes espaços e contextos. Fale com a gente para saber das próximas datas.",
    topicos: [],
    foto: "condutores-medita-sound-tigelas-e-velas.webp",
    alt: "Condutores da Medita Sound à noite, entre velas, gongo e tigelas tibetanas",
    foco: "40% 50%",
    cor: "vinho",
    embreve: true
  }
];
