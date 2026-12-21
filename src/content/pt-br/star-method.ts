import type { PageContent } from "../types";

const page: PageContent = {
  title: "Método STAR na entrevista: exemplos e modelo de resposta",
  description:
    "O que é o método STAR, quanto tempo cada parte deve durar, um modelo para preencher, três exemplos resolvidos e os erros que enfraquecem uma resposta STAR.",
  h1: "Método STAR para entrevistas: exemplos e modelo",
  lead: "O método STAR é um jeito de responder a perguntas de entrevista sobre experiências passadas em quatro partes: situation (situação), task (tarefa), action (ação) e result (resultado). Gaste umas duas frases nas duas primeiras, a maior parte do tempo na ação, e termine em um resultado que tenha um número.",
  closing:
    "Escreva uma resposta STAR e depois diga em voz alta a um entrevistador que pergunta o que você deixou de fora.",
  blocks: [
    { t: "h2", text: "O que significa STAR" },
    {
      t: "table",
      head: ["Parte", "O que dizer", "Parcela da resposta"],
      rows: [
        [
          "Situation (situação)",
          "Onde e quando isso aconteceu, em uma ou duas frases.",
          "Cerca de 10%",
        ],
        ["Task (tarefa)", "Pelo que você era responsável, ou qual era a meta.", "Cerca de 10%"],
        [
          "Action (ação)",
          'O que você fez, passo a passo. Diga "I" (eu), e não "we" (nós).',
          "Cerca de 60%",
        ],
        [
          "Result (resultado)",
          "O que mudou, com um número, e o que você aprendeu.",
          "Cerca de 20%",
        ],
      ],
    },
    {
      t: "p",
      text: "As parcelas são uma referência. Elas seguem o conselho comum de que a ação deve ocupar a maior parte da resposta, até 60% do seu tempo de fala.[^1]",
    },

    { t: "h2", text: "De onde vem o método" },
    {
      t: "p",
      text: "A DDI, uma consultoria de liderança, diz que introduziu o STAR em 1974 como parte do Targeted Selection, o seu sistema de entrevistas comportamentais.[^2] Hoje os centros de carreiras das universidades ensinam o método aos candidatos como o jeito padrão de estruturar uma resposta comportamental.[^4]",
    },
    {
      t: "p",
      text: "Segundo uma meta-análise de estudos sobre entrevistas, as perguntas sobre comportamento passado preveem o desempenho no trabalho melhor do que as perguntas sobre o que você faria,[^3] e é por isso que os entrevistadores continuam a fazê-las.",
    },

    { t: "h2", text: "Um modelo para você preencher" },
    {
      t: "ol",
      items: [
        'Situation: "At [company or course], in [month and year], [what was happening]." (Na [empresa ou curso], em [mês e ano], [o que estava acontecendo].)',
        'Task: "I was responsible for [goal], and the problem was [obstacle]." (Eu era responsável por [meta], e o problema era [obstáculo].)',
        'Action: "First I [step]. Then I [step]. When [complication], I [step]." (Primeiro eu [passo]. Depois eu [passo]. Quando [complicação], eu [passo].)',
        'Result: "As a result, [number changed from X to Y]. Since then I [what you do differently]." (Como resultado, [o número mudou de X para Y]. Desde então eu [o que você faz de diferente].)',
      ],
    },
    {
      t: "p",
      text: "Cole o seu rascunho no [verificador de respostas STAR](/tools/star-answer-checker) para ver quais partes ele encontra e quanto tempo a resposta levaria para ser dita.",
    },

    { t: "h2", text: "Três exemplos resolvidos" },
    {
      t: "h3",
      text: 'Profissional experiente: "Tell me about a time you improved a process" (conte sobre uma vez em que você melhorou um processo)',
    },
    {
      t: "answer",
      text: `"At my last company, in early 2026, our release process took a full day and failed about one time in four. I owned the deployment pipeline. I timed each stage for two weeks and found that manual database checks took five of the eight hours. I wrote scripts for the three checks we ran every time, added them to the pipeline, and kept one manual review for schema changes. As a result, releases dropped from eight hours to ninety minutes and failures fell to about one in twenty. Since then I measure a process before I change it."\n\n(Na minha última empresa, no começo de 2026, o nosso processo de release levava um dia inteiro e falhava cerca de uma vez a cada quatro. Eu era responsável pelo pipeline de deploy. Cronometrei cada etapa por duas semanas e descobri que as verificações manuais do banco de dados tomavam cinco das oito horas. Escrevi scripts para as três verificações que rodávamos todas as vezes, adicionei os scripts ao pipeline e mantive uma revisão manual para mudanças de schema. Como resultado, os releases caíram de oito horas para noventa minutos e as falhas caíram para cerca de uma a cada vinte. Desde então, meço um processo antes de mudá-lo.)`,
    },
    {
      t: "h3",
      text: 'Início de carreira: "Tell me about a time you worked in a team" (conte sobre uma vez em que você trabalhou em equipe)',
    },
    {
      t: "answer",
      text: `"In my final-year project, four of us built an attendance app for our department, and two weeks before the deadline we had no working login. I was responsible for the backend. I listed what was blocking each person, found that we were all waiting on one database design, and proposed we freeze it that evening. I then paired with the teammate building the login screen for two days until it worked. We submitted on time, the department used the app for the next semester, and I learned to settle shared decisions early."\n\n(No meu projeto de último ano, quatro de nós construímos um app de controle de presença para o nosso departamento, e duas semanas antes do prazo ainda não tínhamos um login funcionando. Eu era responsável pelo backend. Listei o que estava travando cada pessoa, descobri que todos esperávamos pela mesma modelagem do banco de dados e propus que ela fosse congelada naquela noite. Depois trabalhei em par por dois dias com o colega que fazia a tela de login, até ela funcionar. Entregamos no prazo, o departamento usou o app no semestre seguinte, e eu aprendi a fechar cedo as decisões compartilhadas.)`,
    },
    {
      t: "h3",
      text: 'Atendimento ao cliente: "Tell me about a difficult customer" (conte sobre um cliente difícil)',
    },
    {
      t: "answer",
      text: `"Last year a client called three times in one morning because an invoice had been charged twice. I handled their account. I confirmed the duplicate in our billing system while they were on the line, told them the refund would take three working days, and emailed the confirmation before we hung up. I then checked their other invoices and found a second duplicate they had not noticed. Both were refunded that week, the client renewed two months later, and I reported the bug that had caused it."\n\n(No ano passado, um cliente ligou três vezes na mesma manhã porque uma fatura tinha sido cobrada duas vezes. Eu cuidava da conta dele. Confirmei a duplicidade no nosso sistema de cobrança enquanto ele estava na linha, avisei que o reembolso levaria três dias úteis e mandei a confirmação por e-mail antes de desligarmos. Depois conferi as outras faturas dele e encontrei uma segunda duplicidade que ele não tinha notado. As duas foram reembolsadas naquela semana, o cliente renovou o contrato dois meses depois, e eu reportei o bug que tinha causado o problema.)`,
    },

    { t: "h2", text: "Uma resposta STAR fraca e a pergunta de aprofundamento que ela recebe" },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "Our team was behind on a project, so we all worked hard, communicated better, and we delivered it on time.\n\n(Nossa equipe estava atrasada em um projeto, então todos nós trabalhamos duro, nos comunicamos melhor e entregamos no prazo.)",
        },
        {
          who: "i",
          text: "What did you personally do that changed the outcome?\n\n(O que você, pessoalmente, fez que mudou o resultado?)",
        },
      ],
      caption: "A resposta tem situação e resultado, e nenhuma ação.",
    },

    { t: "h2", text: "Erros que enfraquecem uma resposta STAR" },
    {
      t: "ul",
      items: [
        "Situação demais. Se você ainda está montando o cenário depois de trinta segundos, corte.",
        '"We" (nós) do começo ao fim. O entrevistador está contratando você, então diga o que você fez.',
        'Nenhum resultado, ou um resultado sem número. "It went well" (correu tudo bem) não é um resultado.',
        "Um resultado que não é seu. Se o desfecho teria acontecido sem você, escolha outra história.",
        "Recitar a resposta. Aprenda os quatro pontos e diga-os com palavras novas.",
      ],
    },

    { t: "h2", text: "Variantes que você pode ouvir" },
    {
      t: "p",
      text: "O CAR (challenge, action, result, ou desafio, ação e resultado) junta situação e tarefa. O STAR-L ou STARR acrescenta no final o que você aprendeu ou uma reflexão. A ideia é a mesma, e uma resposta que funciona para um funciona para os outros.",
    },

    { t: "h2", text: "Quando usar o STAR e quando não usar" },
    {
      t: "p",
      text: 'Use para qualquer pergunta sobre um acontecimento passado: as [perguntas de entrevista comportamental](/guides/behavioral-interview-questions) e o "tell me about a project" (conte sobre um projeto) das etapas técnicas. Não force o formato em perguntas sobre opiniões ou planos, como "why do you want this role" (por que você quer esta vaga) ou "where do you see yourself in five years" (onde você se vê daqui a cinco anos). Essas pedem uma resposta direta.',
    },

    { t: "h2", text: "Perguntas" },
    {
      t: "faq",
      items: [
        {
          q: "O que significa STAR?",
          a: "Situation, task, action, result: situação, tarefa, ação e resultado.",
        },
        {
          q: "Quanto tempo uma resposta STAR deve durar?",
          a: "De um a dois minutos falando, o que dá mais ou menos de 150 a 300 palavras.",
        },
        {
          q: "Qual é a diferença entre situação e tarefa?",
          a: "A situação é o contexto que qualquer pessoa poderia descrever. A tarefa é a sua responsabilidade dentro dele. Se for difícil separar as duas, dê uma frase a cada uma e siga em frente.",
        },
        {
          q: "Posso usar o STAR em uma candidatura por escrito?",
          a: "Pode. Ele serve para as perguntas por competências dos formulários de candidatura. Mantenha as mesmas proporções e respeite o limite de palavras.",
        },
        {
          q: "E se o resultado foi ruim?",
          a: "Diga isso, depois diga o que você aprendeu e o que mudou. Um relato claro de um fracasso é uma boa resposta para muitas perguntas comportamentais.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Built In",
      title: "How to use the STAR interview method to land a job",
      url: "https://builtin.com/articles/star-method",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "O relato da própria empresa sobre a origem do método.",
    },
    {
      by: "Taylor e Small (2002), Journal of Occupational and Organizational Psychology 75",
      title:
        "Asking applicants what they would do versus what they did do: a meta-analytic comparison of situational and past behaviour employment interview questions",
      url: "https://doi.org/10.1348/096317902320369712",
      note: "Meta-análise revisada por pares.",
    },
    {
      by: "MIT Career Advising and Professional Development",
      title: "Using the STAR method for your next behavioral interview",
      url: "https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews",
    },
  ],
};

export default page;
