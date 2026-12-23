import type { PageContent } from "../types";

const page: PageContent = {
  title: "Alternativa ao Google Interview Warmup após o encerramento",
  description:
    "O Google encerrou o Interview Warmup em abril de 2026. Veja o que ele fazia, em que era melhor e um jeito gratuito de seguir treinando respostas em voz alta.",
  h1: "Alternativa ao Google Interview Warmup",
  lead: "O Google encerrou o Interview Warmup em abril de 2026. Se você usava a ferramenta para ensaiar respostas de entrevista em voz alta, esta página mostra o que ela fazia, o que fazia melhor do que nós e como continuar treinando de graça.",
  closing: "A primeira rodada não exige cadastro. Leva uns dez minutos.",
  blocks: [
    { t: "h2", text: "O que aconteceu com o Interview Warmup" },
    {
      t: "p",
      text: "O Interview Warmup foi lançado em 2022 como parte do Grow with Google. Era gratuito, rodava no navegador e não pedia login. O Google encerrou a ferramenta em abril de 2026 sem muito anúncio, e desde então o endereço dela redireciona para um artigo com dicas de entrevista.",
    },
    {
      t: "p",
      text: "Você escolhia uma área, a ferramenta mostrava uma pergunta e você respondia falando ou digitando. Ela transcrevia a resposta e apontava padrões: os termos ligados à vaga que você usou, as palavras que mais repetiu e os pontos que abordou. Não dava nota e não fazia uma segunda pergunta sobre a sua resposta.",
    },

    { t: "h2", text: "Interview Warmup e {brand} lado a lado" },
    {
      t: "table",
      head: ["", "Interview Warmup", "{brand}"],
      rows: [
        ["Situação", "Encerrado em abril de 2026", "Disponível"],
        [
          "Preço",
          "Gratuito, sem limites",
          "Cota diária gratuita. {price} por 30 dias removem o limite",
        ],
        ["Conta", "Não era necessária", "Não é necessária para começar"],
        ["Como você responde", "Falando ou digitando", "Falando"],
        [
          "De onde vêm as perguntas",
          "Um conjunto fixo para cada área",
          "Seu currículo, a descrição da vaga e o cargo que você informa",
        ],
        ["Perguntas de aprofundamento", "Não", "Sim, com base no que você disse"],
        [
          "Avaliação",
          "Padrões na sua transcrição: termos ligados à vaga, palavras repetidas, pontos abordados",
          "Uma citação de cada resposta, o que faltou e uma versão mais forte",
        ],
        [
          "Forma de falar",
          "Não era medida",
          "Ritmo, palavras de preenchimento, pausas e tempo para começar",
        ],
        [
          "Entrevistador",
          "Perguntas exibidas na tela",
          "Uma voz, em três estilos, do amigável ao exigente",
        ],
      ],
    },
    {
      t: "p",
      text: "A coluna do Interview Warmup descreve a ferramenta como era antes de ser encerrada. Conferido em 16 de dezembro de 2026.",
    },

    { t: "h2", text: "Em que o Interview Warmup era melhor" },
    {
      t: "ul",
      items: [
        "Não tinha limite de uso e nunca havia nada a pagar.",
        "Dava para digitar. Isso servia bem a quem treinava em um ambiente compartilhado ou no trabalho.",
        "Era tranquilo. Sem perguntas de aprofundamento e sem nota, era um primeiro passo fácil para quem nunca tinha treinado em voz alta.",
        "Os conjuntos de perguntas correspondiam às áreas dos Certificados Profissionais do Google, o que ajudava quem estava concluindo um desses cursos.",
      ],
    },

    { t: "h2", text: "O que você encontra aqui e ele não tinha" },
    {
      t: "p",
      text: "A principal diferença é a pergunta de aprofundamento. O Interview Warmup seguia em frente depois de cada resposta. Um entrevistador de verdade não faz isso, e este também não: dê uma resposta vaga e a pergunta seguinte pede o detalhe que você deixou de fora.",
    },
    {
      t: "p",
      text: "As perguntas também vêm do seu próprio material. Adicione seu currículo e a descrição da vaga, e o entrevistador pergunta sobre os trabalhos que você listou. A página da [simulação de entrevista baseada no currículo](/ai-mock-interview-from-resume) mostra um exemplo.",
    },
    {
      t: "p",
      text: "O relatório vai além dos padrões de palavras. Ele cita cada resposta, aponta o que faltou e mede como você falou. Veja [o que é medido](/voice-mock-interview) em uma rodada falada.",
    },

    { t: "h2", text: "Como migrar do Interview Warmup" },
    {
      t: "ol",
      items: [
        "Abra o app e escolha uma simulação de entrevista. Você não precisa de conta para começar.",
        "Informe o cargo. Se você usava as perguntas gerais do Warmup, comece com o entrevistador Amigável (Friendly) e a rodada de três perguntas, que é o mais parecido com o que você já conhece.",
        "Libere o microfone e responda em voz alta.",
        "Leia o relatório e depois refaça sua resposta mais fraca.",
      ],
    },

    { t: "h2", text: "Quando outra opção serve melhor" },
    {
      t: "p",
      text: "Se você quer digitar suas respostas, use um assistente de chat de uso geral e peça que ele entreviste você. Se quer uma pessoa do outro lado, os sites de prática entre pares colocam você em contato com outro candidato. Esta ferramenta é para quem quer falar, ser pressionado nas respostas e ver o resultado por escrito.",
    },

    { t: "h2", text: "Perguntas" },
    {
      t: "faq",
      items: [
        {
          q: "O Google Interview Warmup vai voltar?",
          a: "O Google não disse isso. Desde o encerramento, o antigo endereço da ferramenta leva a um artigo geral com dicas de entrevista.",
        },
        {
          q: "O Interview Warmup era gratuito?",
          a: "Era. Era gratuito, rodava no navegador e não pedia login.",
        },
        {
          q: "O que o Google sugeriu no lugar?",
          a: "As notícias sobre o encerramento dizem que o Google indicou o Gemini. O Gemini pode fazer perguntas de entrevista se você pedir, mas é você quem precisa montar o treino a cada vez.",
        },
        {
          q: "O {brand} é gratuito como o Interview Warmup era?",
          a: "Ele tem uma cota diária gratuita que cobre simulações de entrevista completas e se renova todos os dias. O Interview Warmup não tinha limite nenhum, então, só pelo preço, era o melhor negócio.",
        },
        {
          q: "Posso digitar minhas respostas?",
          a: "Não. Aqui as respostas são faladas. Se era de digitar que você gostava no Interview Warmup, um assistente de chat de uso geral é o substituto mais próximo.",
        },
      ],
    },
  ],
};

export default page;
