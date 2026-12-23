import type { PageContent } from "../types";

// Português (Brasil): conteúdo da página inicial neste idioma.
const page: PageContent = {
  title: "Simulador de entrevista de emprego com IA, grátis e por voz",
  description:
    "Simulador de entrevista de emprego com IA para treinar em voz alta. Faz perguntas do seu currículo e da vaga, aprofunda as respostas e mostra o que melhorar.",
  h1: "Simulador de entrevista de emprego: treine em voz alta com uma IA",
  lead: "Responda falando a um entrevistador de IA que faz perguntas de aprofundamento de verdade. Ele monta as perguntas a partir do seu currículo e da descrição da vaga, e o relatório final cita o que você disse e mostra como dizer melhor.",
  blocks: [
    { t: "h2", text: "Como funciona" },
    {
      t: "ol",
      items: [
        "Informe o cargo que você quer. Adicione seu currículo e cole a descrição da vaga, se tiver.",
        "Escolha um entrevistador: Amigável (Friendly), Neutro (Neutral) ou Exigente (Tough). Escolha 3, 5 ou 7 perguntas.",
        "Responda em voz alta. O entrevistador ouve e aprofunda o que você diz.",
        "Leia o relatório. Ele fica pronto assim que a rodada termina.",
      ],
    },
    {
      t: "p",
      text: "Veja como funciona uma [simulação de entrevista por voz](/voice-mock-interview), ou como o entrevistador usa [o seu currículo](/ai-mock-interview-from-resume).",
    },

    { t: "h2", text: "O que o relatório mostra" },
    {
      t: "ul",
      items: [
        "Para cada resposta: uma citação do que você disse, o que faltou e uma versão mais forte, montada com os seus próprios fatos.",
        "Seu ritmo de fala em palavras por minuto, suas palavras de preenchimento, suas pausas longas e quanto tempo você levou para começar cada resposta.",
        "Dois ou três exercícios curtos voltados para o que não foi bem.",
      ],
    },

    { t: "h2", text: "O que você pode treinar" },
    {
      t: "table",
      head: ["Situação", "O que você recebe"],
      rows: [
        [
          "Uma entrevista de emprego",
          "Uma rodada completa, com perguntas de aprofundamento e um relatório resposta por resposta.",
        ],
        [
          "Conversa do dia a dia",
          "Um bate-papo tranquilo, com observações sobre gramática, escolha de palavras e ritmo.",
        ],
        ["Apresentar uma ideia", "Um ouvinte cético que levanta objeções enquanto você fala."],
        [
          "Falar de improviso",
          "Um tema aleatório e sessenta segundos. O jeito mais fácil de começar.",
        ],
        [
          "Explicar seu trabalho",
          "Revisões de código, design de sistemas e depuração, explicados em voz alta.",
        ],
        ["Contar uma história", "Um tema e noventa segundos para prender a atenção de alguém."],
      ],
    },

    { t: "h2", text: "Preços" },
    {
      t: "table",
      head: ["Plano", "Preço", "O que está incluído"],
      rows: [
        [
          "Gratuito",
          "{free}",
          "Todos os modos de prática e o relatório completo, com uma cota diária que se renova todos os dias.",
        ],
        [
          "Premium",
          "{price} por 30 dias",
          "Sem limite diário. Você paga uma vez, e o plano não se renova sozinho.",
        ],
      ],
    },

    { t: "h2", text: "Guias e ferramentas gratuitas" },
    {
      t: "ul",
      items: [
        '[Como responder "tell me about yourself" (fale sobre você)](/guides/tell-me-about-yourself)',
        "[Perguntas da entrevista de RH e respostas](/guides/hr-interview-questions)",
        "[Perguntas de entrevista de emprego para treinar](/guides/mock-interview-questions)",
        "[O que é uma simulação de entrevista](/guides/what-is-a-mock-interview)",
        "[Palavras de preenchimento: significado e lista](/guides/filler-words)",
        '[Como parar de dizer "um"](/guides/how-to-stop-saying-um)',
        "[Contador gratuito de palavras de preenchimento](/tools/filler-word-counter)",
        "[Alternativa ao Google Interview Warmup](/alternatives/google-interview-warmup)",
      ],
    },

    { t: "h2", text: "Perguntas" },
    {
      t: "faq",
      items: [
        {
          q: "Do que eu preciso para começar?",
          a: "De um microfone e de um navegador atualizado no computador. Chrome e Edge funcionam melhor. Fones de ouvido ajudam, porque evitam que a voz do entrevistador seja captada como se fosse a sua.",
        },
        {
          q: "Eu fico muito ansioso. Vai ser pesado?",
          a: "Só se você pedir. O entrevistador Amigável é paciente e dá espaço para você pensar. Você também pode deixar as entrevistas de lado e começar com um tema de um minuto ou com uma conversa tranquila.",
        },
        {
          q: "De onde vêm as perguntas?",
          a: "Do cargo que você informa, da descrição da vaga que você cola e do currículo que você envia. O entrevistador esboça um plano curto com esse material e depois aprofunda o que você de fato disser.",
        },
        {
          q: "Quem ouve minhas gravações?",
          a: "Sua fala é enviada para transcrição, e o texto é enviado ao modelo de IA para escrever as respostas do entrevistador e o relatório. As gravações que você pode ouvir de novo ficam na memória do seu navegador e somem quando você fecha a aba.",
        },
      ],
    },
  ],
};

export default page;
