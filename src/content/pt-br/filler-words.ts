import type { PageContent } from "../types";

const page: PageContent = {
  title: "Palavras de preenchimento (filler words): o que são e lista",
  description:
    "O que são palavras de preenchimento (filler words), lista das mais comuns com exemplos, por que as usamos e o que a pesquisa diz sobre o efeito nos ouvintes.",
  h1: "Palavras de preenchimento (filler words): significado, lista e exemplos",
  lead: 'Palavras de preenchimento (em inglês, filler words) são sons e palavras curtas, como um ("hã"), uh ("ééé"), like ("tipo") e you know ("sabe"), que preenchem um intervalo enquanto a pessoa planeja o que vai dizer em seguida. Todo mundo usa. Na conversa comum, cerca de 6 palavras em cada 100 têm algum tipo de disfluência.',
  closing:
    "Uma simulação de entrevista conta suas palavras de preenchimento resposta por resposta, para você ver quais perguntas fazem com que elas apareçam.",
  blocks: [
    { t: "h2", text: "O que são palavras de preenchimento" },
    {
      t: "p",
      text: "Os linguistas chamam isso de disfluências. Um estudo com gravações de conversas entre duas pessoas mediu a frequência com que elas ocorrem, e revisões posteriores que se baseiam nele indicam uma taxa de cerca de 6 a cada 100 palavras.[^1] O mesmo estudo constatou que as pessoas eram mais disfluentes quando eram elas que davam as instruções e quando descreviam formas abstratas, que são as tarefas mais difíceis.",
    },

    { t: "h2", text: "Dois tipos de preenchimento" },
    {
      t: "p",
      text: 'Os pesquisadores separam as pausas preenchidas dos marcadores discursivos. As pausas preenchidas são os sons: um e uh. Os marcadores discursivos são palavras de verdade usadas como enchimento: like, you know e I mean ("quer dizer").',
    },
    {
      t: "p",
      text: "Uma análise de 263 transcrições de cinco estudos constatou que os dois tipos se comportam de maneira diferente. Homens e mulheres usaram pausas preenchidas em taxas parecidas. Os marcadores discursivos foram mais comuns entre mulheres, falantes mais jovens e pessoas com pontuação mais alta em conscienciosidade.[^2] A explicação dos autores para este último resultado é que pessoas conscienciosas prestam mais atenção em saber se o ouvinte está acompanhando.",
    },

    { t: "h2", text: "Lista de palavras de preenchimento com exemplos" },
    {
      t: "table",
      head: ["Palavra", "Tipo", "Exemplo"],
      rows: [
        [
          "um, uh, er, hmm",
          "Pausa preenchida",
          `"I worked on, um, the payments team." (Eu trabalhei, hã, na equipe de pagamentos.)`,
        ],
        [
          "like",
          "Marcador discursivo",
          `"It was, like, a really tight deadline." (Era, tipo, um prazo bem apertado.)`,
        ],
        [
          "you know",
          "Marcador discursivo",
          `"We had to, you know, start again." (A gente teve que, sabe, começar de novo.)`,
        ],
        [
          "I mean",
          "Marcador discursivo",
          `"I mean, it worked in the end." (Quer dizer, no fim deu certo.)`,
        ],
        ["so", "Abertura de frase", `"So, I joined in 2023." (Então, eu entrei em 2023.)`],
        [
          "basically",
          "Enchimento",
          `"Basically, I built the dashboard." (Basicamente, eu montei o painel.)`,
        ],
        [
          "actually",
          "Enchimento",
          `"I actually led that project." (Na verdade, eu liderei esse projeto.)`,
        ],
        [
          "literally",
          "Enchimento",
          `"We literally had two days." (A gente tinha literalmente dois dias.)`,
        ],
        [
          "kind of, sort of",
          "Atenuador",
          `"I kind of managed the team." (Eu meio que gerenciava a equipe.)`,
        ],
        [
          "right? okay?",
          "Pedido de confirmação",
          `"We shipped it on Friday, right?" (A gente entregou na sexta, né?)`,
        ],
        ["well", "Abertura de frase", `"Well, that depends." (Bom, depende.)`],
        [
          "just",
          "Atenuador",
          `"I just wanted to add one point." (Eu só queria acrescentar um ponto.)`,
        ],
      ],
    },
    {
      t: "p",
      text: "A maioria das palavras das linhas de baixo é palavra comum na maior parte do tempo. O teste é ver se a frase quer dizer a mesma coisa sem a palavra.",
    },

    { t: "h2", text: 'Por que as pessoas dizem "um"' },
    {
      t: "p",
      text: `A explicação mais conhecida é de Herbert Clark e Jean Fox Tree. Trabalhando com uma grande coleção de conversas britânicas gravadas, eles defenderam que uh e um são palavras que o falante escolhe: uh anuncia uma demora curta, e um, uma mais longa.[^3] Nessa visão, o um diz ao ouvinte "ainda não terminei, espere por mim".`,
    },
    {
      t: "p",
      text: "Nem todo mundo aceita isso. Um estudo de 2005 com entrevistas de uma única figura pública constatou que as pausas depois de uh e depois de um tinham mais ou menos a mesma duração, e concluiu que os dois não sinalizam demoras diferentes.[^4] De todo modo, as palavras de preenchimento tendem a aparecer onde o falante está planejando o que vem a seguir.",
    },

    { t: "h2", text: "Palavras de preenchimento são ruins?" },
    { t: "p", text: "As evidências apontam em duas direções." },
    {
      t: "p",
      text: "Para a memória de quem ouve, elas talvez ajudem. Em um experimento, as pessoas lembraram melhor os trechos de uma história que vinham depois de um um ou de um uh do que quando a fala era fluente, e uma tosse no mesmo lugar piorou a lembrança.[^5] Uma tentativa posterior de repetir o resultado não encontrou o benefício, então trate a questão como em aberto.",
    },
    {
      t: "p",
      text: "Para a imagem de quem fala, elas atrapalham. Um experimento com fala não roteirizada constatou que as pausas preenchidas baixaram as notas que os ouvintes deram para o preparo e a segurança do falante, mesmo quando o falante era especialista.[^6]",
    },
    {
      t: "p",
      text: "O número mais citado vem da Quantified Communications, uma empresa de análise de fala: o falante médio usa cerca de cinco palavras de preenchimento por minuto, e o ideal é cerca de uma.[^7] São dados da própria empresa, não um estudo revisado por pares, mas dão uma meta utilizável.",
    },

    { t: "h2", text: "Palavras de preenchimento em entrevistas" },
    {
      t: "p",
      text: "A entrevista é onde ser visto como menos preparado e menos seguro custa mais caro. O objetivo é ter menos palavras de preenchimento nos pontos que importam: a primeira frase de cada resposta e o momento em que você apresenta um resultado. Uma palavra de preenchimento no meio de uma resposta longa passa despercebida.",
    },
    {
      t: "ul",
      items: [
        "Conte as suas com o [contador de palavras de preenchimento](/tools/filler-word-counter).",
        'Depois leia [como parar de dizer "um"](/guides/how-to-stop-saying-um).',
      ],
    },

    { t: "h2", text: "Perguntas" },
    {
      t: "faq",
      items: [
        {
          q: "O que significa filler word?",
          a: "Uma filler word, ou palavra de preenchimento, é um som ou uma palavra que preenche um intervalo na fala enquanto a pessoa decide o que dizer em seguida. Ela não acrescenta sentido à frase. Um, uh, like e you know são os exemplos mais conhecidos em inglês.",
        },
        {
          q: `"Like" é sempre uma palavra de preenchimento?`,
          a: `Não. Em "I like this role" (eu gosto desta vaga) é um verbo, e em "it works like a queue" (funciona como uma fila) é uma comparação. É palavra de preenchimento quando a frase quer dizer a mesma coisa sem ela.`,
        },
        {
          q: "Palavras de preenchimento são pouco profissionais?",
          a: "Algumas são normais, e os ouvintes raramente percebem. Experimentos mostram que pausas preenchidas frequentes fazem o falante parecer menos preparado e menos seguro, o que pesa em uma entrevista.",
        },
        {
          q: "Outros idiomas têm palavras de preenchimento?",
          a: "Têm, embora os sons mudem de um idioma para outro. Este guia e o nosso contador cobrem só o inglês.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Bortfeld, Leon, Bloom, Schober e Brennan (2001), Language and Speech 44(2)",
      title:
        "Disfluency rates in conversation: effects of age, relationship, topic, role, and gender",
      url: "https://researchconnect.stonybrook.edu/en/publications/disfluency-rates-in-conversation-effects-of-age-relationship-topi/",
      note: "Revisado por pares. A taxa de cerca de 6 a cada 100 palavras é o número que revisões posteriores citam a partir deste estudo e de outros relacionados.",
    },
    {
      by: "Laserna, Seih e Pennebaker (2014), Journal of Language and Social Psychology, resumido pela British Psychological Society",
      title: "Links between use of speech fillers and personality",
      url: "https://www.bps.org.uk/research-digest/i-mean-you-know-im-conscientious-person-links-between-use-speech-fillers-and",
      note: "O resumo observa que a ligação com a personalidade pode ser um achado casual.",
    },
    {
      by: "Clark e Fox Tree (2002), Cognition 84",
      title: "Using uh and um in spontaneous speaking",
      url: "https://gwern.net/doc/psychology/linguistics/2002-clark-2.pdf",
      note: "Revisado por pares. Contestado depois por O'Connell e Kowal (2005).",
    },
    {
      by: "Language Log, University of Pennsylvania",
      title: "On thee-yuh fillers uh and um",
      url: "https://languagelog.ldc.upenn.edu/nll/?p=15718",
      note: "Discussão das evidências a favor e contra a explicação da demora.",
    },
    {
      by: "Fraundorf e Watson (2011), Journal of Memory and Language 65(2), resumido pelo Beckman Institute",
      title: "Speech fillers and listener recall",
      url: "https://beckman.illinois.edu/news/2012/01/watsonspeechfillers",
      note: "Uma replicação parcial de 2021, de Muhlack e colegas, não encontrou o mesmo benefício.",
    },
    {
      by: "University of California eScholarship",
      title: "Filled pauses and perceived speaker readiness and certainty",
      url: "https://escholarship.org/uc/item/8579j2fh",
    },
    {
      by: "Noah Zandan, Harvard Business Review (2018)",
      title: 'How to stop saying "um," "ah," and "you know"',
      url: "https://hbr.org/2018/08/how-to-stop-saying-um-ah-and-you-know",
      note: "Os números vêm da Quantified Communications, uma empresa de análise de fala, e não são revisados por pares.",
    },
  ],
};

export default page;
