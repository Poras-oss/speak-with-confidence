import type { PageContent } from "../types";

const HEAD = ["Pergunta", "O que avalia", "Aprofundamento esperado"];

const page: PageContent = {
  title: "Perguntas entrevista de emprego: 20 para treinar, com respostas",
  description:
    "20 perguntas de entrevista de emprego em cinco grupos: o que cada uma avalia, o aprofundamento esperado, exemplos de resposta e um plano de treino de 30 minutos.",
  h1: "Perguntas de entrevista de emprego para treinar, com respostas",
  lead: "Aqui estão 20 perguntas de entrevista de emprego para simulação, em cinco grupos. Para cada uma, você vê o que ela avalia e a pergunta de aprofundamento que deve esperar, com exemplos de resposta e um plano de 30 minutos para treiná-las em voz alta.",
  closing: "Ouça essas perguntas em voz alta, com aprofundamentos que dependem do que você diz.",
  blocks: [
    { t: "h2", text: "Por que vale a pena treinar com uma lista fixa" },
    {
      t: "p",
      text: "As entrevistas são mais previsíveis do que parecem. Uma meta-análise de 2022 classificou a entrevista estruturada, em que todos os candidatos ouvem as mesmas perguntas, como o melhor preditor de desempenho no trabalho entre os métodos comuns de seleção.[^1] Por isso, muitos empregadores trabalham com uma lista definida, e as mesmas perguntas aparecem de novo e de novo.",
    },
    {
      t: "p",
      text: "O que você não consegue prever é a pergunta de aprofundamento. A principal revisão da pesquisa sobre entrevistas estruturadas trata as perguntas de sondagem e de aprofundamento como um tema à parte.[^4] Cada pergunta abaixo vem com uma provável.",
    },

    { t: "h2", text: "Perguntas de abertura" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Tell me about yourself (fale sobre você)",
          "Se você consegue resumir e se manter no que é relevante",
          "Which of those are you proudest of? (De qual dessas coisas você mais se orgulha?)",
        ],
        [
          "Walk me through your resume (conte seu currículo passo a passo)",
          "Se a sua trajetória faz sentido como história",
          "Why did you leave that role? (Por que você saiu desse cargo?)",
        ],
        [
          "Why are you looking for a new job? (por que você está procurando um novo emprego?)",
          "Seus motivos, e como você fala dos empregadores",
          "What would have made you stay? (O que teria feito você ficar?)",
        ],
        [
          "What do you know about us? (o que você sabe sobre nós?)",
          "Se você se preparou",
          "What would you change about our product? (O que você mudaria no nosso produto?)",
        ],
      ],
    },

    { t: "h2", text: "Motivação e encaixe" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Why do you want this role? (por que você quer esta vaga?)",
          "Se você entende o trabalho",
          "Which part of it will be hardest for you? (Qual parte vai ser mais difícil para você?)",
        ],
        [
          "Why should we hire you? (por que deveríamos contratar você?)",
          "Se você consegue ligar sua experiência à necessidade deles",
          "What would the other candidates say? (O que os outros candidatos diriam?)",
        ],
        [
          "What are your strengths? (quais são os seus pontos fortes?)",
          "Autoconhecimento apoiado em evidências",
          "Give me an example from this year (Dê um exemplo deste ano)",
        ],
        [
          "What is your biggest weakness? (qual é o seu maior ponto fraco?)",
          "Honestidade, e se você age a partir do retorno que recebe",
          "When did it last cause a problem? (Quando isso causou um problema pela última vez?)",
        ],
      ],
    },

    { t: "h2", text: "Perguntas comportamentais" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Tell me about a time you disagreed with a colleague (conte sobre uma vez em que você discordou de um colega)",
          "Como você lida com conflitos",
          "What did they think of the outcome? (O que a pessoa achou do resultado?)",
        ],
        [
          "Describe a time you failed (descreva uma vez em que você fracassou)",
          "Responsabilidade e aprendizado",
          "What would you do differently? (O que você faria diferente?)",
        ],
        [
          "Tell me about a time you led without authority (conte sobre uma vez em que você liderou sem ter autoridade formal)",
          "Influência",
          "Who resisted, and why? (Quem resistiu, e por quê?)",
        ],
        [
          "Describe a decision you made with incomplete information (descreva uma decisão que você tomou com informações incompletas)",
          "Discernimento diante da incerteza",
          "How did you know it was the right call? (Como você soube que era a decisão certa?)",
        ],
      ],
    },

    { t: "h2", text: "Perguntas sobre o seu trabalho" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Explain a project on your resume (explique um projeto do seu currículo)",
          "Profundidade de entendimento",
          "What was your part, separate from the team's? (Qual foi a sua parte, separada da parte da equipe?)",
        ],
        [
          "What was the hardest problem you solved? (qual foi o problema mais difícil que você resolveu?)",
          "Como você raciocina",
          "What else did you try first? (O que mais você tentou antes?)",
        ],
        [
          "How did you measure success? (como você mediu o sucesso?)",
          "Se você trabalha com números",
          "How was that number collected? (Como esse número foi coletado?)",
        ],
        [
          "What would you do in your first 90 days? (o que você faria nos seus primeiros 90 dias?)",
          "Como você planeja",
          "What if that takes twice as long? (E se isso levar o dobro do tempo?)",
        ],
      ],
    },

    { t: "h2", text: "Perguntas de encerramento" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Where do you see yourself in five years? (onde você se vê daqui a cinco anos?)",
          "Ambição compatível com a vaga",
          "What if that path is not available here? (E se esse caminho não existir aqui?)",
        ],
        [
          "What are your salary expectations? (qual é a sua pretensão salarial?)",
          "Compatibilidade com o orçamento",
          "How did you arrive at that figure? (Como você chegou a esse valor?)",
        ],
        [
          "When can you join? (quando você pode começar?)",
          "Aviso prévio e outras propostas",
          "Can that be shortened? (Dá para reduzir esse prazo?)",
        ],
        [
          "Do you have any questions for us? (você tem alguma pergunta para nós?)",
          "Interesse, e o que importa para você",
          "Nenhum. Aqui é você quem conduz.",
        ],
      ],
    },
    {
      t: "p",
      text: `Três dessas são as perguntas que os candidatos mais temem. Em uma pesquisa da Totaljobs com cerca de 6.000 pessoas em busca de emprego, as três primeiras foram "why should I hire you?" (por que eu deveria contratar você?), "tell me about yourself" e "what is your biggest weakness?"[^2] Comece seu treino por elas.`,
    },

    { t: "h2", text: "Exemplos de resposta" },

    { t: "h3", text: "Why should we hire you? (por que deveríamos contratar você?)" },
    {
      t: "answer",
      text: `"You need someone who can take over the reporting pipeline without a long handover. I built and ran the same kind of pipeline at my current company for two years, moving it from weekly manual exports to a daily automated job, and I have already worked with the warehouse you use."\n\n(Vocês precisam de alguém que consiga assumir o pipeline de relatórios sem uma longa passagem de atividades. Eu construí e operei o mesmo tipo de pipeline na minha empresa atual por dois anos, levando-o de exportações manuais semanais para uma rotina automatizada diária, e já trabalhei com o data warehouse que vocês usam.)`,
    },

    { t: "h3", text: "Describe a time you failed (descreva uma vez em que você fracassou)" },
    {
      t: "answer",
      text: `"Last year I launched an email campaign to 40,000 customers with a broken discount code. I had tested the email but not the checkout. We fixed it within two hours and honoured the discount manually for 300 orders. Since then nothing I send goes out until someone else has completed a purchase with it."\n\n(No ano passado, lancei uma campanha de e-mail para 40.000 clientes com um código de desconto que não funcionava. Eu tinha testado o e-mail, mas não o checkout. Corrigimos em duas horas e aplicamos o desconto manualmente em 300 pedidos. Desde então, nada do que eu envio sai antes que outra pessoa conclua uma compra com aquilo.)`,
    },
    {
      t: "p",
      text: "Essa resposta segue o STAR: situação, tarefa, ação e resultado. A DDI diz que introduziu o formato em 1974.[^3] A parte que as pessoas pulam é o resultado, então diga o que mudou depois.",
    },

    { t: "h3", text: "What is your biggest weakness? (qual é o seu maior ponto fraco?)" },
    {
      t: "answer",
      text: `"I tend to go quiet in large meetings and send my thoughts afterwards, by which time the decision is made. I now prepare one point before every meeting and make it in the first ten minutes."\n\n(Eu costumo ficar em silêncio em reuniões grandes e mandar minhas ideias depois, quando a decisão já foi tomada. Agora preparo um ponto antes de cada reunião e o apresento nos primeiros dez minutos.)`,
    },
    {
      t: "p",
      text: `Guias mais longos: [como responder "tell me about yourself"](/guides/tell-me-about-yourself) e [perguntas da entrevista de RH](/guides/hr-interview-questions).`,
    },

    { t: "h2", text: "Um plano de treino de 30 minutos" },
    {
      t: "ol",
      items: [
        "Cinco minutos. Escolha uma pergunta de cada grupo e escreva três tópicos para cada uma.",
        "Quinze minutos. Peça a alguém que faça as cinco perguntas em voz alta, com um aprofundamento para cada. Grave.",
        "Cinco minutos. Ouça de novo só a sua resposta mais fraca.",
        "Cinco minutos. Responda a essa pergunta outra vez.",
      ],
    },
    {
      t: "p",
      text: "Coloque seu material mais forte no começo. Em um estudo com 691 entrevistas reais, cerca de 60% das decisões tinham sido tomadas nos primeiros quinze minutos, segundo o relato dos próprios entrevistadores.[^5]",
    },
    {
      t: "p",
      text: "Se ninguém estiver disponível para fazer as perguntas, uma [simulação de entrevista por voz](/voice-mock-interview) faz isso e registra por escrito o que você disse. A ideia é nova para você? Leia [o que é uma simulação de entrevista](/guides/what-is-a-mock-interview).",
    },

    { t: "h2", text: "Perguntas" },
    {
      t: "faq",
      items: [
        {
          q: "Quantas perguntas uma simulação de entrevista deve ter?",
          a: "De cinco a sete bastam para uma sessão. Isso leva de 15 a 25 minutos com os aprofundamentos e deixa energia para refazer a resposta mais fraca.",
        },
        {
          q: "Devo escrever minhas respostas?",
          a: "Escreva três tópicos para cada resposta, e não mais do que isso. Roteiros completos fazem a pessoa soar decorada, e a pergunta de aprofundamento vai tirar você do roteiro de qualquer jeito.",
        },
        {
          q: "Onde encontro perguntas para o meu cargo específico?",
          a: `Na descrição da vaga. Transforme cada requisito em uma pergunta: "experience with stakeholder management" (experiência com gestão de stakeholders) vira "tell me about a time you managed a difficult stakeholder" (conte sobre uma vez em que você lidou com um stakeholder difícil).`,
        },
        {
          q: "Quem deve fazer as perguntas?",
          a: "Qualquer pessoa que faça uma pergunta de aprofundamento. Um amigo, um mentor ou um entrevistador de IA servem. Ler a lista para si mesmo não serve, porque ninguém contesta.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Sackett, Zhang, Berry e Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "Meta-análise revisada por pares.",
    },
    {
      by: "World Economic Forum (2017)",
      title: "The 3 interview questions job seekers are most scared of being asked",
      url: "https://www.weforum.org/stories/jobs-and-the-future-of-work/the-3-interview-questions-job-seekers-are-most-scared-of-being-asked/",
      note: "Relata uma pesquisa da Totaljobs com cerca de 6.000 pessoas em busca de emprego.",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "O relato da própria empresa sobre a origem do método.",
    },
    {
      by: "Levashina, Hartwell, Morgeson e Campion (2014), Personnel Psychology 67",
      title:
        "The structured employment interview: narrative and quantitative review of the research literature",
      url: "https://doi.org/10.1111/peps.12052",
      note: "Revisão revisada por pares. Trata das perguntas de sondagem e de aprofundamento.",
    },
    {
      by: "Frieder, Van Iddekinge e Raymark (2016), Journal of Occupational and Organizational Psychology 89",
      title: "How quickly do interviewers reach decisions?",
      url: "https://doi.org/10.1111/joop.12118",
      note: "Revisado por pares.",
    },
  ],
};

export default page;
