import type { PageContent } from "../types";

const page: PageContent = {
  title: "Fale sobre você e sua trajetória profissional: como responder",
  description:
    'Como responder "fale sobre você e sua trajetória profissional" (tell me about yourself) em 60 a 90 segundos, com exemplos e os aprofundamentos esperados.',
  h1: 'Como responder "fale sobre você e sua trajetória profissional"',
  lead: 'Para responder "tell me about yourself", o "fale sobre você e sua trajetória profissional" das entrevistas em inglês, dê uma resposta de 60 a 90 segundos em três partes: o que você faz hoje, a experiência passada que importa para esta vaga e por que você quer este cargo. Abaixo há exemplos de resposta para alguém em início de carreira, um profissional experiente e alguém em transição de carreira, com a pergunta de aprofundamento que cada um provoca.',
  closing:
    "Diga sua resposta a um entrevistador que faz perguntas de aprofundamento. O relatório mostra seu ritmo e cita os trechos que ficaram vagos.",
  blocks: [
    { t: "h2", text: "Por que essa pergunta preocupa as pessoas" },
    {
      t: "p",
      text: `Ela costuma ser a primeira pergunta e não tem uma resposta certa óbvia. Em uma pesquisa da Totaljobs com cerca de 6.000 pessoas em busca de emprego, "tell me about yourself" foi a segunda pergunta de entrevista mais temida, atrás de "why should I hire you?" (por que eu deveria contratar você?).[^1]`,
    },
    {
      t: "p",
      text: "Mas a abertura não decide a entrevista. Um estudo com 166 entrevistadores e 691 candidatos constatou que só 4,9% das decisões de contratação foram tomadas no primeiro minuto e 25,5% nos primeiros cinco. Cerca de 60% tinham sido tomadas até a marca dos quinze minutos.[^2][^3] Uma primeira resposta clara ajuda, e de uma resposta insegura dá para se recuperar.",
    },

    { t: "h2", text: "A estrutura em três partes" },
    {
      t: "p",
      text: "Muitos centros de carreiras de universidades ensinam a mesma estrutura: presente, passado e futuro. Ela vem das orientações de Lily Zhang para o The Muse.[^4]",
    },
    {
      t: "ol",
      items: [
        "Presente. Seu cargo ou curso atual, e uma coisa recente que você fez nele.",
        "Passado. Uma ou duas experiências anteriores que mais importam para esta vaga. Deixe o resto no currículo.",
        "Futuro. Por que você quer este cargo nesta empresa.",
      ],
    },
    {
      t: "p",
      text: "A ordem pode mudar. Se o seu passado é mais forte do que o seu presente, como costuma acontecer com um estudante ou com alguém entre um emprego e outro, comece por ele.[^5]",
    },

    { t: "h2", text: "Exemplos de resposta" },
    {
      t: "p",
      text: "Estes são exemplos para mostrar o formato. A sua resposta deve usar os seus próprios fatos.",
    },

    { t: "h3", text: "Início de carreira" },
    {
      t: "answer",
      text: `"I'm in my final year of computer science at Pune University. This semester I built a placement tracker for our department that about 300 students now use to follow their applications. I wrote the backend in Node and learned more from the bugs than from any course. Before that I interned for two months at a logistics startup, where I fixed issues in their order API. I'm applying here because your graduate programme puts new engineers on a product team from the first month, and I want to keep working on software that real users depend on."\n\n(Estou no último ano de Ciência da Computação na Pune University. Neste semestre, construí para o nosso departamento um sistema de acompanhamento de processos seletivos que cerca de 300 alunos já usam para seguir suas candidaturas. Escrevi o backend em Node e aprendi mais com os bugs do que com qualquer disciplina. Antes disso, fiz um estágio de dois meses em uma startup de logística, onde corrigi problemas na API de pedidos. Estou me candidatando aqui porque o programa de recém-formados de vocês coloca os novos engenheiros em uma equipe de produto desde o primeiro mês, e eu quero continuar trabalhando em software do qual usuários reais dependem.)`,
    },

    { t: "h3", text: "Profissional experiente" },
    {
      t: "answer",
      text: `"I'm a backend engineer with four years in payments. At my current company I own the refunds service, and last year I cut its failure rate from about 2% to under 0.3% by adding idempotency keys and a retry queue. Before that I spent two years at a services firm building APIs for a bank, which is where I learned to work with compliance teams. I'm looking for a role with more system design in it, and this team is rebuilding its ledger, which is the problem I most want to work on."\n\n(Sou engenheiro de backend, com quatro anos na área de pagamentos. Na minha empresa atual, sou responsável pelo serviço de reembolsos, e no ano passado reduzi a taxa de falhas dele de cerca de 2% para menos de 0,3% ao adicionar chaves de idempotência e uma fila de novas tentativas. Antes disso, passei dois anos em uma empresa de serviços construindo APIs para um banco, e foi lá que aprendi a trabalhar com equipes de compliance. Procuro um cargo com mais design de sistemas, e esta equipe está reconstruindo o seu ledger, que é o problema em que eu mais quero trabalhar.)`,
    },

    { t: "h3", text: "Transição de carreira" },
    {
      t: "answer",
      text: `"I taught secondary school maths for six years. In the last two I also ran our school's move to online assessment, which meant analysing results for 900 students each term in spreadsheets and then in SQL. I found I liked that work more than the teaching, so I completed a data analytics certificate last year and built two projects on public education data. I'm applying for this analyst role because it combines that analysis with explaining results to non-specialists, which is what I did every day in a classroom."\n\n(Dei aulas de matemática no ensino médio por seis anos. Nos dois últimos, também conduzi a migração da nossa escola para a avaliação online, o que significava analisar os resultados de 900 alunos a cada período letivo, em planilhas e depois em SQL. Descobri que gostava mais desse trabalho do que de dar aula, então concluí um certificado em análise de dados no ano passado e montei dois projetos com dados públicos de educação. Estou me candidatando a esta vaga de analista porque ela combina essa análise com explicar resultados a quem não é especialista, que é o que eu fazia todos os dias em sala de aula.)`,
    },

    { t: "h2", text: "Uma resposta fraca e a pergunta de aprofundamento que ela recebe" },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I'm a hardworking and passionate person. I was born in Nagpur, did my schooling there, and then I did my B.Tech. I'm a quick learner and a team player.\n\n(Sou uma pessoa esforçada e apaixonada pelo que faz. Nasci em Nagpur, estudei lá e depois fiz meu B.Tech. Aprendo rápido e sei trabalhar em equipe.)",
        },
        {
          who: "i",
          text: "What is one thing you have built or done that shows that?\n\n(Qual é uma coisa que você construiu ou fez que mostra isso?)",
        },
      ],
      caption:
        "A pergunta de aprofundamento pede a evidência que a primeira resposta deixou de fora. Uma boa primeira resposta já a inclui.",
    },
    {
      t: "p",
      text: "Palavras como hardworking (esforçado) e passionate (apaixonado) são afirmações. Um número, um projeto ou um resultado é evidência, e é isso que o entrevistador anota.",
    },

    { t: "h2", text: "Erros comuns" },
    {
      t: "ul",
      items: [
        "Ler o currículo em voz alta, linha por linha. O entrevistador já tem o documento.",
        "Começar pela infância ou pela história da família.",
        "Passar de dois minutos. Se você ainda está no segundo emprego, corte.",
        "Terminar sem dizer por que você quer este cargo.",
        `Preencher os intervalos com "um" ("hã") e "so basically" ("então, basicamente"). O [contador de palavras de preenchimento](/tools/filler-word-counter) mostra com que frequência você faz isso.`,
      ],
    },

    { t: "h2", text: "Treine em voz alta" },
    {
      t: "p",
      text: "Escreva os três pontos no papel, depois diga a resposta em voz alta e cronometre. Faça isso três vezes sem ler. Se quiser perguntas depois da resposta, uma [simulação de entrevista por voz](/voice-mock-interview) faz perguntas de aprofundamento com base no que você diz.",
    },

    { t: "h2", text: "Perguntas" },
    {
      t: "faq",
      items: [
        {
          q: "Quanto tempo a resposta deve durar?",
          a: "Entre 60 e 90 segundos. Os guias de carreira das universidades colocam o limite máximo em dois minutos. Em um ritmo de fala normal, 90 segundos são cerca de 200 palavras.",
        },
        {
          q: '"Walk me through your resume" (conte seu currículo passo a passo) é a mesma pergunta?',
          a: "Quase. Use as mesmas três partes, mas gaste mais tempo no passado e siga a ordem cronológica, já que o entrevistador pediu o histórico.",
        },
        {
          q: "Devo mencionar hobbies ou família?",
          a: "Só se um deles explicar por que você quer esta vaga. A pergunta é sobre você como candidato. Onde você nasceu e o que seus pais fazem podem ficar de fora.",
        },
        {
          q: "E se eu não tiver experiência profissional?",
          a: "Use sua graduação, um projeto e uma coisa que você fez fora da sala de aula, como um estágio, uma competição ou uma função em uma associação estudantil. O exemplo de início de carreira acima segue esse padrão.",
        },
        {
          q: "Devo decorar minha resposta?",
          a: "Decore os três pontos e diga-os com palavras novas a cada vez. Um roteiro recitado palavra por palavra soa recitado, e uma linha esquecida pode travar a resposta inteira.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "World Economic Forum (2017)",
      title: "The 3 interview questions job seekers are most scared of being asked",
      url: "https://www.weforum.org/stories/jobs-and-the-future-of-work/the-3-interview-questions-job-seekers-are-most-scared-of-being-asked/",
      note: "Relata uma pesquisa da Totaljobs com cerca de 6.000 pessoas em busca de emprego.",
    },
    {
      by: "Frieder, Van Iddekinge e Raymark (2016), Journal of Occupational and Organizational Psychology 89",
      title: "How quickly do interviewers reach decisions?",
      url: "https://doi.org/10.1111/joop.12118",
      note: "Revisado por pares. Os números são relatos dos próprios entrevistadores sobre quando decidiram.",
    },
    {
      by: "British Psychological Society Research Digest",
      title: "Do interviewers really make a hiring decision in the first four minutes?",
      url: "https://bps.org.uk/research-digest/do-interviewers-really-make-hiring-decision-first-four-minutes",
      note: "Resumo em linguagem simples do estudo acima.",
    },
    {
      by: "Lily Zhang, The Muse, republicado na Time (2015)",
      title: 'A simple formula for answering "tell me about yourself"',
      url: "https://time.com/3654475/tell-me-about-yourself-formula",
    },
    {
      by: "Brandeis University, Graduate School of Arts and Sciences",
      title: 'How to answer "tell me about yourself"',
      url: "https://www.brandeis.edu/graduate-affairs/career-professional/tell-about-yourself.html",
    },
  ],
};

export default page;
