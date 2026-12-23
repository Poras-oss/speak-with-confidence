import type { PageContent } from "../types";

const page: PageContent = {
  title: "Simulação de entrevista com IA a partir do seu currículo",
  description:
    "Envie seu currículo e cole a vaga. O entrevistador de IA pergunta sobre o que você listou, aprofunda suas respostas faladas e gera um relatório que cita você.",
  h1: "Uma simulação de entrevista montada a partir do seu currículo",
  lead: "Envie seu currículo e cole a descrição da vaga. O entrevistador pergunta sobre os trabalhos que você listou, você responde em voz alta e ele aprofunda o que você diz. O relatório final cita as suas próprias palavras.",
  blocks: [
    { t: "h2", text: "Como funciona" },
    {
      t: "ol",
      items: [
        "Adicione seu currículo em PDF ou em arquivo de texto. O arquivo é lido no seu navegador.",
        "Informe o cargo a que você está se candidatando e cole a descrição da vaga. Antes da primeira pergunta, o entrevistador esboça um plano curto com o currículo e a vaga juntos.",
        "Escolha a duração e o entrevistador. Uma rodada tem 3, 5 ou 7 perguntas planejadas, o que leva cerca de 10, 15 ou 25 minutos. As perguntas de aprofundamento vêm além dessas.",
        "Responda em voz alta. Quando a rodada termina, você recebe um relatório para cada resposta.",
      ],
    },

    { t: "h2", text: "Como é uma pergunta sobre o currículo" },
    {
      t: "p",
      text: `Imagine que seu currículo diz: "Reduced API response time by 40% by adding Redis caching." (Reduzi em 40% o tempo de resposta da API ao adicionar cache com Redis.) Uma lista de perguntas pediria para você descrever um desafio técnico. Um entrevistador que leu seu currículo pergunta sobre essa linha.`,
    },
    {
      t: "talk",
      lines: [
        {
          who: "i",
          text: "You wrote that you cut API response time by 40 percent with Redis. What was slow before you started?\n\n(Você escreveu que reduziu em 40% o tempo de resposta da API com Redis. O que estava lento antes de você começar?)",
        },
        {
          who: "y",
          text: "We improved the pipeline a lot. The team added caching and it got faster.\n\n(Nós melhoramos bastante o pipeline. A equipe adicionou cache e ficou mais rápido.)",
        },
        {
          who: "i",
          text: "That's the team's result. I asked about yours. What did you change, and how do you know it worked?\n\n(Esse é o resultado da equipe. Eu perguntei sobre o seu. O que você mudou, e como sabe que funcionou?)",
        },
      ],
      caption:
        "Um exemplo com o entrevistador Exigente (Tough). O Amigável (Friendly) pede o mesmo detalhe com mais delicadeza.",
    },
    {
      t: "p",
      text: "É a segunda pergunta que pega as pessoas. Ela só existe porque a primeira resposta foi vaga, então não dá para se preparar para ela decorando um roteiro.",
    },

    { t: "h2", text: "Por que treinar com o seu próprio currículo" },
    {
      t: "p",
      text: `Cada linha de um currículo é uma afirmação, e um entrevistador de verdade pode pedir que você sustente qualquer uma delas. A maioria das pessoas já escreveu "led" (liderei), "improved" (melhorei) ou "owned" (fui responsável por) sobre algo que teria dificuldade de explicar por dois minutos. É melhor encontrar essas linhas aqui do que na entrevista.`,
    },
    {
      t: "p",
      text: "A descrição da vaga pesa tanto quanto. Se o cargo pede uma experiência que seu currículo quase não mostra, espere uma pergunta sobre essa lacuna. É colando a descrição da vaga que o entrevistador a encontra.",
    },

    { t: "h2", text: "O que o relatório entrega" },
    {
      t: "ul",
      items: [
        "Para cada resposta: uma citação do que você disse, o que faltou nela e uma versão mais forte, montada com os fatos que você deu.",
        "Números medidos na gravação: ritmo de fala em palavras por minuto, palavras de preenchimento, pausas longas e quanto tempo você levou para começar cada resposta.",
        "Dois ou três exercícios curtos voltados para o que não foi bem, cada um com 60 a 90 segundos.",
      ],
    },
    {
      t: "p",
      text: "Como cada ponto está ligado a uma citação, você pode conferir a avaliação com o que disse e discordar dela onde estiver errada.",
    },

    { t: "h2", text: "Prepare seu currículo antes" },
    {
      t: "p",
      text: "Para cada linha sobre a qual você espera ser questionado, tenha três coisas prontas para dizer em voz alta:",
    },
    {
      t: "ul",
      items: [
        "Um número, e como ele foi medido.",
        "A parte que você mesmo fez, separada do que a equipe fez.",
        "O que você faria diferente hoje.",
      ],
    },
    {
      t: "p",
      text: "Se a entrevista é falada, o treino também deve ser. A página da [simulação de entrevista por voz](/voice-mock-interview) explica o que muda quando você responde em voz alta.",
    },

    { t: "h2", text: "Perguntas" },
    {
      t: "faq",
      items: [
        {
          q: "Quais formatos de currículo funcionam?",
          a: "PDF, texto simples e Markdown. Em um PDF, são lidas as seis primeiras páginas. Um currículo escaneado, que é só uma imagem, não tem texto para ler, então exporte o arquivo a partir do seu editor.",
        },
        {
          q: "Posso treinar sem currículo?",
          a: "Pode. Informe o cargo e o entrevistador planeja as perguntas a partir dele e da descrição da vaga, se você colar uma. As perguntas ficam mais específicas para você quando há um currículo.",
        },
        {
          q: "O que acontece com meu currículo?",
          a: "O arquivo é lido no seu navegador e o texto fica guardado no armazenamento do navegador, para você não precisar enviar de novo. O texto é enviado ao modelo de IA para que ele escreva as suas perguntas. Você pode removê-lo na tela de configuração quando quiser.",
        },
        {
          q: "É gratuito?",
          a: "Há uma cota diária gratuita que se renova todos os dias e cobre simulações de entrevista completas. O Premium custa {price} por 30 dias, pagos uma única vez, e remove o limite diário.",
        },
        {
          q: "Funciona para cargos que não são técnicos?",
          a: "Funciona. As perguntas vêm do seu currículo e da descrição da vaga, então um currículo de vendas, design ou operações recebe perguntas sobre esse trabalho.",
        },
      ],
    },
  ],
};

export default page;
