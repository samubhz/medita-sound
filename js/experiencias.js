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
    embreve  -> true mostra o selo "em breve" e esconde o botão
*/
window.EXPERIENCIAS = [
  {
    id: "sound-healing",
    rotulo: "Sound Healing",
    nome: ["Banho de som", "em grupo"],
    resumo: "Uma experiência sonora imersiva, conduzida por sons e vibrações de instrumentos terapêuticos.",
    texto: "Deitados e confortáveis, os participantes são envolvidos por tigelas, gongos e sinos. O som conduz a um relaxamento profundo, favorece a redução do estresse e abre espaço para a percepção do próprio corpo.",
    topicos: ["Sessões em grupo, em hotéis, spas, eventos ou no nosso espaço.", "Indicado para quem busca pausa, descanso e presença."],
    foto: "roda-arvores.webp",
    alt: "Grupo deitado em roda sob as árvores durante um banho de som",
    foco: "50% 55%",
    cor: "roxo"
  },
  {
    id: "flutuasom",
    rotulo: "Sound Healing na água",
    nome: ["FlutuaSOM"],
    resumo: "Flutuação, água e som em uma única experiência.",
    texto: "Os participantes são acomodados em colchões infláveis sobre a piscina enquanto recebem o Sound Healing. A água propaga as vibrações e cria uma percepção sensorial que não se encontra em uma sessão convencional.",
    topicos: ["Uma vivência exclusiva, pensada para hotéis, pousadas e casas com piscina.", "Formato e duração definidos em conjunto com cada espaço."],
    foto: "flutuasom.webp",
    alt: "Participantes flutuando em colchões na piscina durante o FlutuaSOM",
    foco: "40% 72%",
    cor: "azul"
  },
  {
    id: "equipes",
    rotulo: "Sound Healing",
    nome: ["Para quem cuida"],
    resumo: "Uma pausa restauradora para equipes que passam o dia cuidando dos outros.",
    texto: "Sessões exclusivas para colaboradores de hotéis, spas e empresas. O relaxamento profundo favorece a redução da tensão acumulada e traz mais presença e disposição para o dia a dia.",
    topicos: ["Sessões periódicas, dentro da programação de bem-estar da equipe.", "Quem vive a experiência apresenta o cuidado com mais propriedade."],
    foto: "grupo-salao.webp",
    alt: "Equipe deitada em um salão iluminado por velas durante uma sessão",
    foco: "45% 55%",
    cor: "ocre"
  },
  {
    id: "em-breve",
    rotulo: "Em breve",
    nome: ["Novas", "experiências"],
    resumo: "O som continua se desdobrando em novos formatos.",
    texto: "Estamos preparando novas vivências sonoras para diferentes espaços e contextos. Fale com a gente para saber das próximas datas.",
    topicos: [],
    foto: "dupla-noite.webp",
    alt: "Condutores da Medita Sound à noite, entre velas e instrumentos",
    foco: "40% 50%",
    cor: "vinho",
    embreve: true
  }
];
