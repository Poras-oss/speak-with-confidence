import type { PageContent } from "../types";

const page: PageContent = {
  title: "Contador de palavras de preenchimento: grátis, sem cadastro",
  description:
    "Cole uma transcrição ou fale ao microfone e conte cada um, like e you know do seu inglês. Grátis, roda no seu navegador e não pede conta.",
  h1: "Contador de palavras de preenchimento",
  lead: 'Cole uma transcrição, ou clique em Falar e fale. O contador marca cada um ("hã"), uh ("ééé"), like ("tipo") e you know ("sabe") e mostra quantos você usou a cada 100 palavras. É gratuito e não pede conta.',
  closing:
    "O contador mostra quantas palavras de preenchimento você usou. Uma simulação de entrevista mostra quais perguntas fazem com que elas apareçam.",
  blocks: [
    { t: "tool", id: "filler-counter" },

    { t: "h2", text: "Como usar" },
    {
      t: "ol",
      items: [
        `Escolha uma pergunta de entrevista que você espera, como "tell me about yourself" (fale sobre você), e clique em Falar. Responda por cerca de um minuto e clique em Parar.`,
        "Leia o texto marcado. Os destaques cheios são palavras de preenchimento. As palavras sublinhadas são para você mesmo conferir.",
        "Responda à mesma pergunta de novo e compare as duas contagens.",
      ],
    },
    {
      t: "p",
      text: "Se você já tem a transcrição de uma reunião gravada ou de uma sessão de treino, cole aqui.",
    },

    { t: "h2", text: "O que conta como palavra de preenchimento" },
    {
      t: "p",
      text: "Uma palavra de preenchimento é um som ou uma palavra que segura o seu lugar enquanto você decide o que dizer em seguida. O contador separa essas palavras em dois grupos.",
    },
    {
      t: "ul",
      items: [
        "Contadas todas as vezes: um, uh, er, hmm, you know, I mean, basically, literally e actually.",
        `Marcadas para você conferir: like, so, right, well, just, kind of e sort of. Na maior parte do tempo, são palavras comuns. "I like the role" (eu gosto da vaga) não tem palavra de preenchimento, e "it was, like, really hard" (foi, tipo, muito difícil) tem.`,
      ],
    },
    {
      t: "p",
      text: "O segundo grupo fica fora da contagem principal para que o número não seja inflado por frases normais.",
    },

    { t: "h2", text: "Como usar menos" },
    {
      t: "p",
      text: "As palavras de preenchimento saem quando a boca passa à frente do pensamento. Desacelerar o começo de cada resposta resolve a maior parte.",
    },
    {
      t: "ul",
      items: [
        "Faça uma pausa onde a palavra de preenchimento entraria. Um segundo de silêncio parece longo para você e soa normal para quem está ouvindo.",
        `Decida sua primeira frase antes de abrir a boca. Muitas respostas começam com "so, um" ("então, hã") só porque a pessoa começou a falar antes de escolher um rumo.`,
        "Descubra qual é o seu hábito. A lista acima costuma mostrar uma única palavra causando a maior parte do estrago, e essa palavra é mais fácil de largar do que as palavras de preenchimento em geral.",
        "Treine as respostas que você vai dar. As palavras de preenchimento se concentram nas perguntas que você nunca respondeu em voz alta.",
      ],
    },
    {
      t: "p",
      text: "Uma [simulação de entrevista por voz](/voice-mock-interview) conta as palavras de preenchimento de cada resposta e informa a taxa por minuto, junto com seu ritmo e suas pausas, para você ver quais perguntas as provocam.",
    },

    { t: "h2", text: "Perguntas" },
    {
      t: "faq",
      items: [
        { q: "O contador é gratuito?", a: "É. Não há conta nem limite." },
        {
          q: "Para onde vai o meu texto?",
          a: "A contagem acontece no seu navegador, e esta página não envia o que você digita ou cola. Se você clicar em Falar, o reconhecimento de fala do próprio navegador transforma o áudio em texto, e no Chrome essa etapa usa os servidores do Google.",
        },
        {
          q: 'Por que ele deixou passar alguns dos meus "um"?',
          a: "O reconhecimento de fala muitas vezes omite um e uh, porque é feito para produzir um texto limpo. Palavras de preenchimento como like, you know e basically aparecem de forma confiável. Para uma contagem exata de um e uh, cole uma transcrição digitada palavra por palavra.",
        },
        {
          q: "Quantas palavras de preenchimento são demais?",
          a: "Não existe um número consensual. Algumas em uma resposta de dois minutos passam despercebidas. O que os ouvintes notam é uma palavra de preenchimento no começo de cada frase, ou a mesma repetida. Compare sua contagem com a da sua própria tentativa anterior.",
        },
        {
          q: "Funciona em outros idiomas?",
          a: "Ele só conhece as palavras de preenchimento do inglês.",
        },
      ],
    },
  ],
};

export default page;
