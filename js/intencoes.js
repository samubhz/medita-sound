/*
  CADA SOM, UMA INTENÇÃO
  ----------------------
  Cada cartão da seção "Cada som, uma intenção" sai desta lista.
  Para mudar um texto, troque entre as aspas. Para tirar um caminho, apague o bloco { ... }.
  Para acrescentar, copie um bloco e cole antes do último (o "sob medida" fica sempre por último).

  campos:
    nome         -> nome do caminho (elemento)
    convite      -> frase curta, em itálico dourado
    como         -> a intenção do caminho
    instrumentos -> instrumentos usados nesse caminho
    beneficios   -> o que vai na mensagem de compartilhar no WhatsApp
    sobMedida: true -> cartão de destaque, com botão
*/
window.INTENCOES = [
  {
    nome: "Terra",
    convite: "Raízes, força e ancestralidade.",
    como: "Uma intenção de enraizamento, presença e conexão com a própria história.",
    instrumentos: "Tambor xamânico, maracas, chakapa, som de trovão, chacoalho de unhas de carneiro, tambor oceânico, didgeridoo, sino tibetano e handpan.",
    beneficios: ["enraizamento e presença", "força para sustentar o próprio caminho", "conexão com a própria história"]
  },
  {
    nome: "Água",
    convite: "Fluidez, emoção e purificação.",
    como: "Uma intenção de relaxar, deixar fluir e renovar as sensações do corpo e da mente.",
    instrumentos: "Tambor oceânico, chakapa, chacoalho de sementes, pau de chuva, tigela de quartzo, harpa de cristal e handpan.",
    beneficios: ["relaxamento e fluidez", "espaço para deixar as emoções fluírem", "corpo e mente renovados"]
  },
  {
    nome: "Fogo",
    convite: "Transformação, energia e vitalidade.",
    como: "Uma intenção de despertar a energia interna e abrir espaço para mudanças e novos começos.",
    instrumentos: "Gongo, didgeridoo, maraca, tambor xamânico, Arkana Kailani, tigelas tibetanas e handpan.",
    beneficios: ["energia interna desperta", "abertura para mudanças", "impulso para novos começos"]
  },
  {
    nome: "Ar",
    convite: "Respiração, liberdade e leveza.",
    como: "Uma intenção de respirar com mais consciência, aliviar a mente e criar espaço interno.",
    instrumentos: "Chakapa, maraca, som de trovão, sinos harmônicos, flauta nativo-americana, Arkana Kailani, diapasão e handpan.",
    beneficios: ["respiração mais consciente", "mente mais leve", "espaço interno para respirar"]
  },
  {
    nome: "Éter",
    convite: "Silêncio, expansão e consciência.",
    como: "Uma intenção de quietude profunda, escuta do silêncio entre os sons e ampliação da percepção.",
    instrumentos: "Gongo, harpa de cristal, sino tibetano, tigelas tibetanas, tigela de quartzo, Arkana Kailani, diapasão e handpan.",
    beneficios: ["quietude profunda", "a escuta do silêncio entre os sons", "percepção ampliada"]
  },
  {
    nome: "Sob medida",
    convite: "Traga a sua intenção.",
    como: "Se nenhum caminho traduz exatamente o seu momento, a vivência pode ser desenhada a partir da sua intenção, do seu grupo e do seu espaço.",
    sobMedida: true
  }
];
