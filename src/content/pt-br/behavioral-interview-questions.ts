import type { PageContent } from "../types";

const page: PageContent = {
  title: "Entrevista comportamental: perguntas e exemplos de resposta",
  description:
    "30 perguntas de entrevista comportamental agrupadas pela competência avaliada, quatro exemplos de resposta no formato STAR e os aprofundamentos esperados.",
  h1: "Entrevista comportamental: perguntas e respostas",
  lead: 'As perguntas de entrevista comportamental (behavioral interview questions) pedem que você conte o que fez em uma situação real, e em inglês costumam começar com "tell me about a time" (conte sobre uma vez em que). Abaixo há 30 delas, agrupadas pela competência avaliada, quatro exemplos de resposta e as perguntas de aprofundamento que os entrevistadores usam para conferir essas respostas.',
  closing:
    "Escolha cinco destas perguntas e responda em voz alta. O entrevistador faz as perguntas de aprofundamento que uma lista não consegue fazer.",
  blocks: [
    { t: "h2", text: "O que é uma pergunta comportamental" },
    {
      t: "p",
      text: 'Uma pergunta comportamental pede um acontecimento específico do passado: "Tell me about a time you missed a deadline" (conte sobre uma vez em que você perdeu um prazo). Uma pergunta situacional pergunta o que você faria: "What would you do if you were about to miss a deadline?" (o que você faria se estivesse prestes a perder um prazo?). A primeira testa o que você fez, e a segunda, o que você diz que faria.',
    },
    {
      t: "p",
      text: "Uma meta-análise que comparou os dois tipos constatou que as perguntas sobre comportamento passado previram o desempenho no trabalho melhor do que as situacionais quando as respostas eram pontuadas em escalas de avaliação definidas, com validades de 0,63 e 0,47.[^1] As entrevistas estruturadas montadas com perguntas desse tipo aparecem como o melhor preditor de desempenho no trabalho entre os métodos comuns de contratação.[^2]",
    },

    { t: "h2", text: "30 perguntas de entrevista comportamental por competência" },
    {
      t: "table",
      head: ["Competência", "Perguntas"],
      rows: [
        [
          "Trabalho em equipe",
          "Tell me about a time you worked with someone difficult (conte sobre uma vez em que você trabalhou com alguém difícil). Describe a team project that went well and your part in it (descreva um projeto em equipe que deu certo e a sua parte nele). Tell me about a time you helped a teammate who was struggling (conte sobre uma vez em que você ajudou um colega de equipe que estava com dificuldade). Describe a time you disagreed with your team's decision (descreva uma vez em que você discordou da decisão da sua equipe).",
        ],
        [
          "Conflito",
          "Tell me about a disagreement with your manager (conte sobre uma divergência com o seu gestor). Describe a time you had to give difficult feedback (descreva uma vez em que você teve que dar um feedback difícil). Tell me about a time you received criticism you thought was unfair (conte sobre uma vez em que você recebeu uma crítica que achou injusta). Describe a conflict between two colleagues that you helped resolve (descreva um conflito entre dois colegas que você ajudou a resolver).",
        ],
        [
          "Liderança",
          "Tell me about a time you led without formal authority (conte sobre uma vez em que você liderou sem autoridade formal). Describe a time you had to motivate others (descreva uma vez em que você teve que motivar outras pessoas). Tell me about a decision you made that was unpopular (conte sobre uma decisão impopular que você tomou). Describe a time you delegated something important (descreva uma vez em que você delegou algo importante).",
        ],
        [
          "Resolução de problemas",
          "Tell me about the hardest problem you have solved (conte sobre o problema mais difícil que você já resolveu). Describe a time you had to decide with incomplete information (descreva uma vez em que você teve que decidir com informações incompletas). Tell me about a time you found the root cause of a recurring issue (conte sobre uma vez em que você encontrou a causa raiz de um problema recorrente). Describe a time your first solution did not work (descreva uma vez em que a sua primeira solução não funcionou).",
        ],
        [
          "Fracasso e aprendizado",
          "Tell me about a time you failed (conte sobre uma vez em que você fracassou). Describe a mistake you made and how you handled it (descreva um erro que você cometeu e como lidou com ele). Tell me about a time you missed a deadline (conte sobre uma vez em que você perdeu um prazo). Describe feedback that changed how you work (descreva um feedback que mudou o seu jeito de trabalhar).",
        ],
        [
          "Pressão e prioridades",
          "Tell me about a time you had too much to do (conte sobre uma vez em que você tinha coisas demais para fazer). Describe a time priorities changed suddenly (descreva uma vez em que as prioridades mudaram de repente). Tell me about working under a tight deadline (conte como foi trabalhar com um prazo apertado). Describe a time you had to say no (descreva uma vez em que você teve que dizer não).",
        ],
        [
          "Iniciativa",
          "Tell me about something you improved without being asked (conte sobre algo que você melhorou sem que ninguém pedisse). Describe a time you learned a new skill quickly (descreva uma vez em que você aprendeu rápido uma habilidade nova). Tell me about a goal you set and reached (conte sobre uma meta que você definiu e alcançou).",
        ],
        [
          "Clientes e stakeholders",
          "Tell me about a time you dealt with an unhappy customer (conte sobre uma vez em que você lidou com um cliente insatisfeito). Describe a time you had to explain something technical to a non-technical person (descreva uma vez em que você teve que explicar algo técnico a uma pessoa leiga). Tell me about a time you persuaded someone to change their mind (conte sobre uma vez em que você convenceu alguém a mudar de ideia).",
        ],
      ],
    },

    { t: "h2", text: "Como responder: STAR" },
    {
      t: "p",
      text: "A estrutura padrão é o STAR: situation (situação), task (tarefa), action (ação) e result (resultado). A DDI diz que introduziu o formato em 1974, com o seu sistema de entrevistas Targeted Selection.[^3] Seja breve na situação e na tarefa e gaste a maior parte da resposta no que você fez. Um guia diz que a ação pode ocupar até 60% do seu tempo de fala.[^4] O método completo, com um modelo para preencher, está no [guia do método STAR](/guides/star-method).",
    },

    { t: "h2", text: "Exemplos de resposta" },
    {
      t: "h3",
      text: "Tell me about a time you disagreed with your manager (conte sobre uma vez em que você discordou do seu gestor)",
    },
    {
      t: "answer",
      text: `"My manager wanted to launch a pricing page on a Friday before a holiday week. I was the only engineer who would be on call, and I thought the risk was too high. I wrote up what could break and how long each fix would take, and asked for fifteen minutes to walk through it. We agreed to launch on the Tuesday with a feature flag. Two bugs came up that day, and both were fixed within the hour because the team was in the office."\n\n(Meu gestor queria lançar uma página de preços em uma sexta-feira, antes de uma semana de feriado. Eu era o único engenheiro que estaria de plantão e achei o risco alto demais. Escrevi o que poderia quebrar e quanto tempo cada correção levaria, e pedi quinze minutos para apresentar isso. Combinamos de lançar na terça-feira, com uma feature flag. Dois bugs apareceram naquele dia, e os dois foram corrigidos em menos de uma hora porque a equipe estava no escritório.)`,
    },
    { t: "h3", text: "Tell me about a time you failed (conte sobre uma vez em que você fracassou)" },
    {
      t: "answer",
      text: `"In my first year I estimated a data migration at two weeks without checking the legacy schema. It took six, and it delayed another team's release. I told both managers in week two, as soon as I knew, and we cut the scope so the other team could ship. Since then I spend a day investigating before I give any estimate longer than a week, and I state what I have not checked."\n\n(No meu primeiro ano, estimei uma migração de dados em duas semanas sem conferir o schema legado. Ela levou seis e atrasou o lançamento de outra equipe. Avisei os dois gestores na segunda semana, assim que soube, e reduzimos o escopo para que a outra equipe pudesse lançar. Desde então, passo um dia investigando antes de dar qualquer estimativa maior que uma semana, e digo o que não conferi.)`,
    },
    {
      t: "h3",
      text: "Describe a time you led without authority (descreva uma vez em que você liderou sem autoridade)",
    },
    {
      t: "answer",
      text: `"Our on-call handovers were verbal, and incidents kept getting dropped between shifts. I had no say over the other teams' processes. I wrote a one-page handover template, used it myself for a month, and shared the two incidents it had caught. Three other teams adopted it within the quarter, and dropped incidents went from about four a month to one."\n\n(As nossas passagens de plantão eram verbais, e incidentes viviam se perdendo entre um turno e outro. Eu não tinha poder sobre os processos das outras equipes. Escrevi um modelo de passagem de plantão de uma página, usei eu mesmo por um mês e mostrei os dois incidentes que ele tinha pegado. Outras três equipes adotaram o modelo naquele trimestre, e os incidentes perdidos caíram de cerca de quatro por mês para um.)`,
    },
    {
      t: "h3",
      text: "Tell me about a time you worked under pressure (conte sobre uma vez em que você trabalhou sob pressão)",
    },
    {
      t: "answer",
      text: `"A client moved a demo forward by a week while two of our five people were on leave. I listed every remaining task, marked the four the demo could not run without, and told the client which three features would be shown as mock-ups. We delivered those four working, the demo went ahead, and the client signed the next phase."\n\n(Um cliente antecipou uma demonstração em uma semana enquanto duas das nossas cinco pessoas estavam de licença. Listei todas as tarefas que faltavam, marquei as quatro sem as quais a demonstração não rodaria e avisei o cliente de quais três funcionalidades seriam mostradas como protótipos. Entregamos essas quatro funcionando, a demonstração aconteceu e o cliente assinou a fase seguinte.)`,
    },
    {
      t: "p",
      text: "Estes são exemplos do formato. As suas respostas devem usar os seus próprios acontecimentos e números.",
    },

    { t: "h2", text: "As perguntas de aprofundamento que testam uma resposta comportamental" },
    {
      t: "p",
      text: "Uma história preparada é fácil de contar. Os entrevistadores a conferem com perguntas de sondagem (probing questions), que a principal revisão da pesquisa sobre entrevistas estruturadas trata como um tema à parte.[^5] Espere algumas destas:",
    },
    {
      t: "ul",
      items: [
        "What was your part, separate from the team's? (qual foi a sua parte, separada da parte da equipe?)",
        "What did you consider and reject? (o que você considerou e descartou?)",
        "How did you know it worked? (como você soube que funcionou?)",
        "What would you do differently? (o que você faria de diferente?)",
        "What did the other person think of the outcome? (o que a outra pessoa achou do resultado?)",
      ],
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "We had a conflict about the design, but we talked it through and found a compromise.\n\n(Tivemos um conflito sobre o design, mas conversamos e chegamos a um meio-termo.)",
        },
        {
          who: "i",
          text: "What exactly did you say to them?\n\n(O que exatamente você disse a eles?)",
        },
      ],
      caption:
        '"We talked it through" (conversamos) esconde a ação. Diga o que você falou ou fez.',
    },

    { t: "h2", text: "Como se preparar" },
    {
      t: "ol",
      items: [
        "Escreva seis histórias dos últimos três anos: um conflito, um fracasso, um sucesso, uma vez em que você liderou, uma vez sob pressão e uma vez em que aprendeu algo.",
        "Para cada uma, anote o número que mostra o resultado.",
        "Relacione as histórias com as oito competências acima. Seis boas histórias cobrem a maior parte das 30 perguntas.",
        "Diga cada uma em voz alta em menos de dois minutos. Uma [simulação de entrevista por voz](/voice-mock-interview) faz as perguntas e aprofunda.",
      ],
    },
    {
      t: "p",
      text: "Para as perguntas específicas da etapa de RH, veja as [perguntas da entrevista de RH](/guides/hr-interview-questions).",
    },

    { t: "h2", text: "Perguntas" },
    {
      t: "faq",
      items: [
        {
          q: "O que são perguntas de entrevista comportamental?",
          a: 'Perguntas sobre como você agiu em uma situação específica do passado. Em inglês, elas costumam começar com "tell me about a time" (conte sobre uma vez em que) ou "describe a situation where" (descreva uma situação em que).',
        },
        {
          q: "Quanto tempo uma resposta comportamental deve durar?",
          a: "De um a dois minutos. Mais do que isso e o entrevistador perde o fio, e você não deixa espaço para perguntas de aprofundamento.",
        },
        {
          q: "E se eu não tiver experiência profissional?",
          a: "Use projetos da faculdade, estágios, trabalho voluntário ou empregos de meio período. O entrevistador está olhando como você agiu, e um trabalho em grupo também tem conflito, prazos e fracasso.",
        },
        {
          q: "Posso usar a mesma história em mais de uma pergunta?",
          a: "Pode, em entrevistas diferentes. Na mesma entrevista, use uma história diferente a cada vez, para que o entrevistador veja mais da sua experiência.",
        },
        {
          q: "Tudo bem falar de um fracasso real?",
          a: "Tudo bem, e é o que se espera. Escolha um em que a causa foi sua, o dano foi limitado e você mudou alguma coisa depois.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Taylor e Small (2002), Journal of Occupational and Organizational Psychology 75",
      title:
        "Asking applicants what they would do versus what they did do: a meta-analytic comparison of situational and past behaviour employment interview questions",
      url: "https://doi.org/10.1348/096317902320369712",
      note: "Meta-análise revisada por pares.",
    },
    {
      by: "Sackett, Zhang, Berry e Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "Meta-análise revisada por pares.",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "O relato da própria empresa sobre a origem do método.",
    },
    {
      by: "Built In",
      title: "How to use the STAR interview method to land a job",
      url: "https://builtin.com/articles/star-method",
    },
    {
      by: "Levashina, Hartwell, Morgeson e Campion (2014), Personnel Psychology 67",
      title:
        "The structured employment interview: narrative and quantitative review of the research literature",
      url: "https://doi.org/10.1111/peps.12052",
      note: "Revisão da literatura, revisada por pares.",
    },
  ],
};

export default page;
