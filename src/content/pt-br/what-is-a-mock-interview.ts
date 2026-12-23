import type { PageContent } from "../types";

const page: PageContent = {
  title: "Simulação de entrevista de emprego: o que é e como fazer",
  description:
    "Simulação de entrevista de emprego (mock interview) é um treino feito antes da entrevista real. Veja o que é, os tipos, o que dizem os estudos e como fazer.",
  h1: "O que é uma simulação de entrevista de emprego?",
  lead: "Uma simulação de entrevista de emprego (em inglês, mock interview) é uma entrevista de treino feita antes da real. Alguém faz o papel do entrevistador, faz perguntas realistas e dá um retorno no final. O objetivo é encontrar respostas fracas e acalmar os nervos enquanto nada depende do resultado.",
  closing:
    "A simulação de entrevista com IA é o tipo mais rápido de experimentar. Leva uns dez minutos e não precisa de agendamento.",
  blocks: [
    { t: "h2", text: "O que significa mock interview" },
    {
      t: "p",
      text: `"Mock", em mock interview, quer dizer imitação. As perguntas, o tempo e a pressão copiam uma entrevista real o mais fielmente possível, e a diferença é que depois contam a você o que deu errado. Um entrevistador de verdade raramente explica uma reprovação, então o treino é o único lugar onde você consegue essa informação.`,
    },

    { t: "h2", text: "Tipos de simulação de entrevista" },
    {
      t: "table",
      head: ["Tipo", "Quem entrevista você", "O que saber"],
      rows: [
        [
          "Entre colegas",
          "Um amigo ou colega de turma faz as perguntas",
          "Gratuita e fácil de combinar. O retorno é gentil, mas muitas vezes vago",
        ],
        [
          "Centro de carreiras ou mentor",
          "Um orientador, um veterano ou um ex-aluno conduz",
          "Retorno de quem tem experiência. Os horários são limitados",
        ],
        [
          "Coach pago",
          "Um entrevistador profissional, muitas vezes da sua área",
          "Retorno detalhado. Cada sessão custa dinheiro",
        ],
        [
          "Banca",
          "Duas ou mais pessoas entrevistam você juntas",
          "A mais próxima de uma etapa final. Difícil de organizar",
        ],
        [
          "Técnica",
          "Perguntas de programação, design de sistemas ou estudos de caso",
          "Testa o trabalho em si. Precisa de um entrevistador que conheça a área",
        ],
        [
          "RH ou comportamental",
          "Motivação, comportamento, remuneração e encaixe",
          "A mais fácil de treinar sem ajuda, já que as perguntas são previsíveis",
        ],
        [
          "IA",
          "Um software faz as perguntas e escreve o retorno",
          "Disponível a qualquer hora e repetível. Não consegue avaliar a linguagem corporal",
        ],
      ],
    },

    { t: "h2", text: "Funciona? O que os estudos encontraram" },
    {
      t: "p",
      text: "O efeito mais claro é sobre o nervosismo. Em um estudo com estudantes de profissões da saúde em que cada um fez uma simulação de entrevista virtual, a confiança e a sensação de preparo subiram de forma significativa e a ansiedade caiu de forma significativa. O estudo era pequeno, com 19 estudantes e sem grupo de comparação.[^1]",
    },
    {
      t: "p",
      text: "O nervosismo importa porque custa pontos. Uma meta-análise de 2018 constatou que candidatos que relataram mais ansiedade na entrevista receberam avaliações mais baixas, com uma correlação de cerca de −0,19.[^2] É uma relação modesta, e ela não mostra que a ansiedade seja a causa.",
    },
    {
      t: "p",
      text: "Sobre o desempenho em si, a melhor evidência vem da pesquisa sobre coaching. Em um estudo com entrevistas estruturadas, os candidatos que receberam um coaching mais completo tiveram avaliações mais altas, e parte do ganho veio de saber mais sobre o que a entrevista procurava.[^3]",
    },
    {
      t: "p",
      text: "Nem todo resultado é positivo. Uma avaliação da Northwestern University constatou que os estudantes ganharam confiança com as simulações de entrevista, mas encontrou pouca evidência de que os materiais de preparação melhorassem o desempenho depois de considerado o conhecimento prévio.[^4] Um resumo justo é que as simulações de entrevista deixam você mais calmo e mais bem informado de forma consistente, e provavelmente melhoram o seu desempenho.",
    },

    { t: "h2", text: "Como fazer uma simulação de entrevista" },
    {
      t: "ol",
      items: [
        "Escolha a vaga. Treine com uma descrição de vaga real, já que uma sessão genérica dá um retorno genérico.",
        "Escolha as perguntas. Pegue de cinco a sete da lista de [perguntas de entrevista de emprego](/guides/mock-interview-questions) e acrescente duas tiradas da descrição da vaga.",
        "Escolha o entrevistador e peça que ele aprofunde tudo o que soar vago. A pergunta de aprofundamento é o que separa uma simulação de entrevista de um ensaio sozinho.",
        "Defina as condições. Use o mesmo formato da entrevista real: videochamada, telefone ou presencial. Respeite o tempo.",
        "Grave, com permissão. Você não vai se lembrar do que disse.",
        "Peça retorno sobre o conteúdo e sobre a forma de falar separadamente. Conteúdo é o que você disse. Forma de falar é ritmo, palavras de preenchimento e pausas.",
        "Refaça sua resposta mais fraca no mesmo dia.",
      ],
    },
    {
      t: "p",
      text: "Muitas entrevistas reais seguem um roteiro. As entrevistas estruturadas, em que todos os candidatos recebem as mesmas perguntas, foram classificadas como o melhor preditor de desempenho no trabalho em uma meta-análise de 2022.[^5] Quanto mais perto desse formato estiver o seu treino, mais ele se transfere para a entrevista.",
    },

    { t: "h2", text: "O que dizer quando a simulação de entrevista começa" },
    {
      t: "p",
      text: `Cumprimente o entrevistador como faria no dia e espere a primeira pergunta. Muitas vezes é ["tell me about yourself" (fale sobre você)](/guides/tell-me-about-yourself), então tenha essa resposta pronta. Se der branco em uma pergunta, diga "let me think for a moment" (deixe-me pensar um instante) e faça a pausa.`,
    },

    { t: "h2", text: "Simulação de entrevista com IA" },
    {
      t: "p",
      text: "Um entrevistador de IA serve bem às primeiras rodadas de treino, quando você precisa mais de repetições do que de uma avaliação especializada. O nosso faz as perguntas em voz alta, monta as perguntas a partir do seu currículo e da descrição da vaga, aprofunda suas respostas e escreve um relatório que cita o que você disse. Veja como funciona uma [simulação de entrevista por voz](/voice-mock-interview), ou como ela usa [o seu currículo](/ai-mock-interview-from-resume). Para uma checagem final antes de uma entrevista importante, ainda vale a pena procurar uma pessoa que conheça a sua área.",
    },

    { t: "h2", text: "Perguntas" },
    {
      t: "faq",
      items: [
        {
          q: "Qual é o significado de mock interview?",
          a: "Mock interview é uma entrevista de treino, ou simulação de entrevista. Alguém faz o papel do entrevistador e faz o tipo de pergunta que a entrevista real vai trazer, e depois diz como você se saiu. Nada depende do resultado.",
        },
        {
          q: "Para que serve uma simulação de entrevista?",
          a: "Para encontrar suas respostas fracas enquanto ainda é seguro dá-las, para se acostumar a falar sob uma pressão leve e para ouvir um retorno que você nunca receberia de um entrevistador de verdade.",
        },
        {
          q: "As simulações de entrevista ajudam?",
          a: "Os estudos mostram que elas reduzem a ansiedade e aumentam a confiança. A evidência de que aumentam a nota na entrevista é mais fraca, embora os estudos sobre coaching apontem na mesma direção.",
        },
        {
          q: "Quanto custa uma simulação de entrevista?",
          a: "Treinar com um amigo é de graça, e os centros de carreiras das faculdades não costumam cobrar dos próprios alunos. Coaches profissionais cobram por sessão. Nossas simulações de entrevista com IA têm uma cota diária gratuita, e {price} por 30 dias removem o limite.",
        },
        {
          q: "O que devo fazer em uma simulação de entrevista?",
          a: "Trate como se fosse de verdade. Vista-se como no dia, responda em voz alta com frases completas, não recomece uma resposta que vai mal e anote o retorno depois.",
        },
        {
          q: "Quantas simulações de entrevista devo fazer?",
          a: "Não há um número pesquisado. Faça pelo menos uma, e depois uma segunda, quando já tiver trabalhado no retorno da primeira.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Journal of Nursing Education (2023), via PubMed",
      title:
        "Evaluating the effectiveness of a virtual mock interview for health professions students",
      url: "https://pubmed.ncbi.nlm.nih.gov/37561904/",
      note: "Revisado por pares. 19 estudantes, questionários de antes e depois, sem grupo de controle.",
    },
    {
      by: "Powell e Bonaccio, CERIC",
      title: "Understanding interview anxiety: causes, coping and consequences",
      url: "https://cannexus.ceric.ca/download/378/en/2735/deborah-powell-silvia-bonaccio-understanding-interview-anxiety-causes-coping-and-consequences.pdf",
      note: "Apresentação das pesquisadoras. A correlação é da meta-análise de 2018 de Powell, Stanley e Brown.",
    },
    {
      by: "Tross e Maurer (2008), Journal of Occupational and Organizational Psychology 81",
      title:
        "The effect of coaching interviewees on subsequent interview performance in structured experience-based interviews",
      url: "https://doi.org/10.1348/096317907X248653",
      note: "Revisado por pares.",
    },
    {
      by: "Northwestern University Student Affairs Assessment (2014)",
      title: "Mock interview learning assessment 2013-2014",
      url: "https://www.northwestern.edu/studentaffairs/assessment/images/mock-interview-learning-assessment2013-2014.pdf",
      note: "Relatório interno da universidade, não revisado por pares.",
    },
    {
      by: "Sackett, Zhang, Berry e Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "Meta-análise revisada por pares.",
    },
  ],
};

export default page;
