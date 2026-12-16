import type { PageContent } from "../types";

const page: PageContent = {
  title: 'Como parar de dizer "um" em entrevistas e apresentações',
  description:
    'Sete passos para cortar o "um" e o "uh" da sua fala, começando por contar quantas vezes você os diz. Com base em pesquisas publicadas e dados de comunicação.',
  h1: 'Como parar de dizer "um"',
  lead: 'Troque o "um" (o "hã" do inglês) por uma pausa em silêncio. Conte quantas vezes você o diz, descubra em que momentos ele aparece e treine deixar um intervalo ali. Dados da Quantified Communications indicam que o falante médio usa cerca de cinco palavras de preenchimento por minuto e que o ideal é cerca de uma.',
  closing:
    "O relatório de uma simulação de entrevista mostra suas palavras de preenchimento por minuto e quais respostas tiveram mais.",
  blocks: [
    { t: "h2", text: "Qual é a meta" },
    {
      t: "p",
      text: "Você não precisa chegar a zero. A Quantified Communications, uma empresa que analisa falas gravadas, informa que o falante médio usa cerca de cinco palavras de preenchimento por minuto, enquanto o ideal é cerca de uma. A mesma análise constatou que o falante médio faz só 3,5 pausas por minuto, o que é pouco.[^1] Menos palavras de preenchimento e mais pausas são a mesma mudança vista de dois lados.",
    },
    {
      t: "p",
      text: "Vale o esforço antes de uma entrevista. Em um experimento com fala não roteirizada, as pausas preenchidas baixaram as notas que os ouvintes deram para o preparo e a segurança do falante.[^4]",
    },

    { t: "h2", text: "Sete passos" },

    { t: "h3", text: "1. Conte" },
    {
      t: "p",
      text: "Você não consegue ouvir suas próprias palavras de preenchimento enquanto fala. Grave uma resposta de um minuto e conte, ou cole a transcrição no [contador de palavras de preenchimento](/tools/filler-word-counter). Os clubes Toastmasters fazem isso em todas as reuniões: um dos membros, o Ah-Counter, anota os sons e as palavras de preenchimento de cada orador e apresenta a contagem no final.[^3]",
    },

    { t: "h3", text: "2. Descubra onde elas caem" },
    {
      t: "p",
      text: 'As palavras de preenchimento não se distribuem por igual. A análise de conversas gravadas feita por Clark e Fox Tree descreve o "um" como o anúncio de uma demora mais longa, do tipo que surge quando o falante está planejando uma ideia nova.[^2] Na prática, isso quer dizer o começo de uma resposta e as passagens entre um ponto e outro. Marque esses lugares na sua transcrição.',
    },

    { t: "h3", text: "3. Associe a palavra de preenchimento a um pequeno gesto" },
    {
      t: "p",
      text: "O conselho de Zandan é ligar cada palavra de preenchimento a um gesto físico, como dar um tapinha na perna, toda vez que você se pegar dizendo uma.[^1] O tapinha torna perceptível um hábito inconsciente. Faça isso por alguns dias de conversa comum antes de tentar mudar qualquer coisa.",
    },

    { t: "h3", text: '4. Coloque uma pausa onde estava o "um"' },
    {
      t: "p",
      text: "Quando você já consegue sentir a palavra de preenchimento chegando, feche a boca e não diga nada. Uma pausa de até cinco segundos dificilmente incomoda os ouvintes.[^1] Um segundo costuma bastar para encontrar a próxima palavra.",
    },

    { t: "h3", text: "5. Decida sua primeira frase antes de falar" },
    {
      t: "p",
      text: `Muitas respostas começam com "so, um" ("então, hã") porque a pessoa começou a falar antes de escolher um rumo. Respire depois da pergunta, escolha a primeira frase e então comece. Em uma entrevista, repetir parte da pergunta ("The project I'm proudest of is...", ou "O projeto de que mais me orgulho é...") dá a você esse segundo.`,
    },

    { t: "h3", text: "6. Peça que alguém sinalize" },
    {
      t: "p",
      text: "Peça a um amigo que bata palmas ou estale os dedos cada vez que você usar uma palavra de preenchimento enquanto responde a uma pergunta de treino.[^1] É desconfortável, e funciona rápido pelo mesmo motivo.",
    },

    { t: "h3", text: "7. Ensaie as respostas que você vai dar" },
    {
      t: "p",
      text: "Os falantes ficam mais disfluentes quando a tarefa é mais difícil,[^6] e uma resposta que você nunca disse em voz alta é mais difícil do que uma que você já disse cinco vezes. Para uma apresentação, a regra de Zandan é uma hora de treino para cada minuto de fala.[^1] Para uma entrevista, diga em voz alta suas respostas para as dez perguntas mais prováveis até que a primeira frase de cada uma saia sem você pensar.",
    },

    { t: "h2", text: "Em uma entrevista" },
    {
      t: "ul",
      items: [
        "Faça uma pausa depois da pergunta. Um segundo de silêncio ali é normal.",
        "Desacelere a primeira frase. É a velocidade que faz a boca passar à frente do pensamento.",
        `Se perder o fio, pare e diga "let me put that another way" (deixe-me dizer de outro jeito). Fica mais limpo do que três palavras de preenchimento seguidas.`,
        `Prepare as perguntas que são feitas quase sempre, começando por ["tell me about yourself" (fale sobre você)](/guides/tell-me-about-yourself).`,
      ],
    },

    { t: "h2", text: "Em uma apresentação" },
    {
      t: "p",
      text: "As palavras de preenchimento se acumulam nas trocas de slide. Escreva uma frase de ligação para cada transição e aprenda essas frases, mesmo que improvise o resto. Olhe para uma pessoa enquanto termina uma frase e faça uma pausa enquanto leva o olhar para a próxima.",
    },

    { t: "h2", text: 'Quando o "um" não é problema' },
    {
      t: "p",
      text: "Um artigo posterior da Harvard Business Review defende que as palavras de preenchimento são úteis em algumas situações.[^5] Para saber mais sobre o que a pesquisa diz, veja o guia sobre [palavras de preenchimento](/guides/filler-words).",
    },

    { t: "h2", text: "Perguntas" },
    {
      t: "faq",
      items: [
        {
          q: 'Por que eu digo "um" tantas vezes?',
          a: 'O "um" aparece quando você começa a falar antes de decidir o que vai dizer. Ele segura a sua vez enquanto você planeja. O nervosismo piora isso, porque você fala mais rápido e se dá menos tempo para pensar.',
        },
        {
          q: "Quanto tempo leva para parar?",
          a: "Não há um número publicado. O hábito é inconsciente, então o primeiro ganho vem de ouvi-lo, e para isso basta uma única resposta gravada. Para reduzi-lo, é preciso treinar repetidamente as mesmas respostas.",
        },
        {
          q: 'Devo eliminar todos os "um"?',
          a: "Não. O artigo da Harvard Business Review que popularizou a meta de uma por minuto também diz que algumas palavras de preenchimento podem aproximar o falante de quem ouve. Procure cortar as que ficam no começo das frases.",
        },
        {
          q: 'Uma pausa é mesmo melhor do que o "um"?',
          a: "Segundo o mesmo artigo, uma pausa de até cinco segundos dificilmente incomoda a plateia. Para quem fala, ela parece muito mais longa do que soa.",
        },
        {
          q: `Isso também funciona para "like" (tipo) e "you know" (sabe)?`,
          a: "Funciona. O método é o mesmo: perceba a palavra e depois deixe um silêncio onde ela entraria.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Noah Zandan, Harvard Business Review (2018)",
      title: 'How to stop saying "um," "ah," and "you know"',
      url: "https://hbr.org/2018/08/how-to-stop-saying-um-ah-and-you-know",
      note: "Os números vêm da Quantified Communications, uma empresa de análise de fala, e não são revisados por pares.",
    },
    {
      by: "Clark e Fox Tree (2002), Cognition 84",
      title: "Using uh and um in spontaneous speaking",
      url: "https://gwern.net/doc/psychology/linguistics/2002-clark-2.pdf",
      note: "Revisado por pares.",
    },
    {
      by: "Toastmasters International",
      title: "Ah-Counter",
      url: "https://www.toastmasters.org/membership/club-meeting-roles/ah-counter",
    },
    {
      by: "University of California eScholarship",
      title: "Filled pauses and perceived speaker readiness and certainty",
      url: "https://escholarship.org/uc/item/8579j2fh",
    },
    {
      by: "Harvard Business Review (2019)",
      title: 'Why filler words like "um" and "ah" are actually useful',
      url: "https://hbr.org/2019/08/why-filler-words-like-um-and-ah-are-actually-useful",
    },
    {
      by: "Bortfeld, Leon, Bloom, Schober e Brennan (2001), Language and Speech 44(2)",
      title:
        "Disfluency rates in conversation: effects of age, relationship, topic, role, and gender",
      url: "https://researchconnect.stonybrook.edu/en/publications/disfluency-rates-in-conversation-effects-of-age-relationship-topi/",
      note: "Revisado por pares.",
    },
  ],
};

export default page;
