import type { PageContent } from "../types";

const page: PageContent = {
  title: "Entrevista de RH: perguntas e respostas, com ou sem experiência",
  description:
    "12 perguntas comuns da entrevista de RH, o que o entrevistador avalia em cada uma e um exemplo de resposta. Inclui salário, aviso prévio e lacunas na carreira.",
  h1: "Perguntas da entrevista de RH e respostas",
  lead: "A etapa de RH avalia motivação, comportamento, remuneração e condições de contratação. Aqui estão 12 perguntas que você provavelmente vai encontrar, o que o entrevistador avalia em cada uma e um exemplo de resposta que você pode adaptar.",
  closing:
    "Escolha as perguntas de RH que você acha mais difíceis e responda em voz alta. O entrevistador aprofunda quando a resposta é vaga.",
  blocks: [
    { t: "h2", text: "Por que as perguntas são tão previsíveis" },
    {
      t: "p",
      text: "Muitas equipes de RH fazem as mesmas perguntas a todos os candidatos de propósito. Uma meta-análise de 2022 no Journal of Applied Psychology classificou a entrevista estruturada, em que cada candidato recebe as mesmas perguntas, pontuadas da mesma forma, como o melhor preditor de desempenho no trabalho entre os métodos comuns de contratação.[^1][^2] Essa previsibilidade joga a seu favor, porque você pode se preparar para uma lista conhecida.",
    },
    {
      t: "p",
      text: `Três das perguntas abaixo também são as que os candidatos mais temem. Uma pesquisa da Totaljobs com cerca de 6.000 pessoas em busca de emprego colocou "why should I hire you?" (por que eu deveria contratar você?), "tell me about yourself" (fale sobre você) e "what is your biggest weakness?" (qual é o seu maior ponto fraco?) no topo.[^3]`,
    },

    { t: "h2", text: "Perguntas sobre você" },
    { t: "h3", text: "Tell me about yourself (fale sobre você)" },
    {
      t: "p",
      text: "O que o RH avalia: se você consegue se resumir em um minuto sem se afastar da vaga. Presente, passado e futuro, em 60 a 90 segundos.",
    },
    {
      t: "answer",
      text: `"I'm a final-year commerce student at Christ University. I spent last summer interning in accounts payable at a retail company, where I reconciled about 200 vendor invoices a week. I'm applying here because I want to start in a finance team that trains analysts on live accounts."\n\n(Estou no último ano do curso de Comércio na Christ University. No verão passado, fiz estágio em contas a pagar em uma empresa de varejo, onde conciliava cerca de 200 notas de fornecedores por semana. Estou me candidatando aqui porque quero começar em uma equipe de finanças que treina analistas em contas reais.)`,
    },
    { t: "h3", text: "What are your strengths? (quais são os seus pontos fortes?)" },
    {
      t: "p",
      text: "O que o RH avalia: se você sabe em que é bom e consegue provar. Cite um ou dois pontos fortes de que a vaga precisa, cada um com um exemplo.",
    },
    {
      t: "answer",
      text: `"I'm careful with detail. In my internship I found a duplicate payment of ₹1.8 lakh that had passed two earlier checks, because I matched invoice numbers against the bank file instead of the summary sheet."\n\n(Sou cuidadoso com os detalhes. No meu estágio, encontrei um pagamento em duplicidade de ₹1,8 lakh, ou seja, 180 mil rúpias, que tinha passado por duas conferências anteriores, porque comparei os números das notas com o arquivo do banco, e não com a planilha de resumo.)`,
    },
    { t: "h3", text: "What is your biggest weakness? (qual é o seu maior ponto fraco?)" },
    {
      t: "p",
      text: "O que o RH avalia: autoconhecimento, e se você age a partir do retorno que recebe. Escolha um ponto fraco real que não seja central para a vaga e diga o que está fazendo a respeito.",
    },
    {
      t: "answer",
      text: `"I used to take on tasks without asking how urgent they were, and then miss the ones that mattered. I now ask for a deadline every time and keep a single list ordered by date."\n\n(Eu costumava assumir tarefas sem perguntar qual era a urgência e depois perdia as que importavam. Agora peço um prazo todas as vezes e mantenho uma lista única, ordenada por data.)`,
    },
    {
      t: "p",
      text: `Há um guia mais longo sobre a primeira delas: [como responder "tell me about yourself"](/guides/tell-me-about-yourself).`,
    },

    { t: "h2", text: "Perguntas sobre motivação" },
    { t: "h3", text: "Why do you want to work here? (por que você quer trabalhar aqui?)" },
    {
      t: "p",
      text: "O que o RH avalia: se você leu sobre a empresa ou está se candidatando a tudo. Dê um fato específico sobre a empresa e ligue esse fato ao que você quer fazer.",
    },
    {
      t: "answer",
      text: `"You moved your support team to regional languages last year. I speak Kannada and Hindi, and I'd like to work somewhere that treats that as part of the job."\n\n(No ano passado, vocês passaram a equipe de suporte para os idiomas regionais. Eu falo canarês e hindi, e gostaria de trabalhar em um lugar que trata isso como parte do trabalho.)`,
    },
    { t: "h3", text: "Why should we hire you? (por que deveríamos contratar você?)" },
    {
      t: "p",
      text: "O que o RH avalia: se você consegue ligar sua experiência à necessidade deles. Diga do que a vaga precisa e, em seguida, a coisa mais próxima disso que você já fez.",
    },
    {
      t: "answer",
      text: `"The role needs someone who can handle a high volume of customer calls without losing accuracy. I handled about 60 calls a day in my last job with a quality score above 95% for six months."\n\n(A vaga precisa de alguém que dê conta de um grande volume de ligações de clientes sem perder a precisão. No meu último emprego, eu atendia cerca de 60 ligações por dia, com nota de qualidade acima de 95% por seis meses.)`,
    },
    {
      t: "h3",
      text: "Where do you see yourself in five years? (onde você se vê daqui a cinco anos?)",
    },
    {
      t: "p",
      text: "O que o RH avalia: se você pretende ficar e crescer nessa área. Descreva as competências e a responsabilidade que você quer ter, sem citar um cargo que não pode prometer.",
    },
    {
      t: "answer",
      text: `"I'd like to be leading a small team in this function, having first become the person others come to for the difficult cases."\n\n(Eu gostaria de estar liderando uma equipe pequena nessa área, depois de ter me tornado a pessoa que os outros procuram nos casos difíceis.)`,
    },

    { t: "h2", text: "Perguntas comportamentais" },
    {
      t: "h3",
      text: "Tell me about a time you disagreed with a colleague (conte sobre uma vez em que você discordou de um colega)",
    },
    {
      t: "p",
      text: "O que o RH avalia: como você se comporta quando uma relação de trabalho está sob tensão. Situação, tarefa, ação e resultado. Gaste a maior parte do tempo no que você fez.",
    },
    {
      t: "answer",
      text: `"A teammate and I disagreed on whether to delay a release for a bug. I wrote down the cost of each option, we took both to our lead, and we shipped with the fix two days late. We still work together."\n\n(Um colega de equipe e eu discordamos sobre adiar ou não um lançamento por causa de um bug. Anotei o custo de cada opção, levamos as duas ao nosso líder e lançamos com a correção, dois dias depois do previsto. Continuamos trabalhando juntos.)`,
    },
    { t: "h3", text: "Describe a failure (descreva um fracasso)" },
    {
      t: "p",
      text: "O que o RH avalia: se você assume a responsabilidade e aprende com o erro. Escolha um fracasso real, com uma causa clara, e termine com o que você mudou.",
    },
    {
      t: "answer",
      text: `"I missed a client deadline because I had not confirmed a dependency with another team. Since then I ask for written confirmation of every dependency in the first week."\n\n(Perdi o prazo de um cliente porque não tinha confirmado uma dependência com outra equipe. Desde então, peço a confirmação por escrito de cada dependência já na primeira semana.)`,
    },
    { t: "h3", text: "How do you handle pressure? (como você lida com a pressão?)" },
    {
      t: "p",
      text: "O que o RH avalia: o seu método, já que todo mundo diz que lida bem. Descreva o que você faz na primeira hora quando o trabalho se acumula.",
    },
    {
      t: "answer",
      text: `"I list everything, mark what is due today, and tell my manager early if two things cannot both be done. During quarter close I did that daily and we filed on time."\n\n(Eu listo tudo, marco o que vence hoje e aviso meu gestor cedo se duas coisas não puderem ser feitas ao mesmo tempo. No fechamento do trimestre, fiz isso todos os dias e entregamos no prazo.)`,
    },
    {
      t: "p",
      text: `Perguntas que começam com "tell me about a time" (conte sobre uma vez em que) são perguntas comportamentais. Elas partem da ideia de que o que você fez antes prevê o que vai fazer depois. O jeito habitual de responder é o STAR: situação, tarefa, ação e resultado. A DDI diz que introduziu o formato em 1974, como parte do seu sistema de entrevistas Targeted Selection.[^4]`,
    },

    { t: "h2", text: "Perguntas sobre remuneração e início" },
    {
      t: "h3",
      text: "What are your salary expectations? (qual é a sua pretensão salarial?)",
    },
    {
      t: "p",
      text: "O que o RH avalia: se o seu número cabe no orçamento deles. Dê uma faixa baseada nos valores de mercado para o cargo e a cidade. Na Índia, diga se você está falando do salário fixo ou do CTC total (cost to company, o custo total do funcionário para a empresa).",
    },
    {
      t: "answer",
      text: `"Based on what I've seen for this role in Bengaluru, I'm looking at ₹9 to 11 lakh fixed. I'm open to discussing how the total package is structured."\n\n(Pelo que vi para este cargo em Bengaluru, estou pensando em ₹9 a 11 lakh de fixo, ou seja, de 900 mil a 1,1 milhão de rúpias. Estou aberto a conversar sobre a composição do pacote total.)`,
    },
    { t: "h3", text: "What is your notice period? (qual é o seu aviso prévio?)" },
    {
      t: "p",
      text: "O que o RH avalia: em quanto tempo você pode começar. Diga o que está no seu contrato e se o prazo pode ser reduzido ou indenizado.",
    },
    {
      t: "answer",
      text: `"My notice period is 90 days. My manager has agreed to release me in 60 if the handover is complete."\n\n(Meu aviso prévio é de 90 dias. Meu gestor concordou em me liberar em 60 se a passagem de atividades estiver concluída.)`,
    },
    {
      t: "h3",
      text: "Can you explain this gap in your resume? (você pode explicar esta lacuna no seu currículo?)",
    },
    {
      t: "p",
      text: "O que o RH avalia: se a lacuna esconde um problema. Uma frase sobre o motivo, uma sobre o que você fez nesse período, e depois volte para a vaga.",
    },
    {
      t: "answer",
      text: `"I took eight months off to care for a parent. In that time I finished an AWS certification, and I'm now ready to work full time."\n\n(Fiquei oito meses afastado para cuidar de um dos meus pais. Nesse período, concluí uma certificação da AWS e agora estou pronto para trabalhar em tempo integral.)`,
    },
    {
      t: "p",
      text: "A pergunta sobre o aviso prévio pesa mais na Índia do que na maioria dos mercados. A TCS passou seus funcionários na Índia para um aviso prévio de 90 dias em 2016,[^6] e uma análise do setor encontrou um prazo de 90 dias em quase uma a cada três vagas de TI no país.[^7] Se o seu for longo, diga logo se é possível indenizar o aviso ou ser liberado antes.",
    },

    { t: "h2", text: "Uma resposta vaga e a pergunta de aprofundamento que ela recebe" },
    {
      t: "talk",
      lines: [
        {
          who: "i",
          text: "What are your strengths?\n\n(Quais são os seus pontos fortes?)",
        },
        {
          who: "y",
          text: "I'm a hard worker and a good team player. I always give 100 percent.\n\n(Sou muito trabalhador e sei trabalhar em equipe. Sempre dou 100 por cento.)",
        },
        {
          who: "i",
          text: "Give me one example from the last six months.\n\n(Dê um exemplo dos últimos seis meses.)",
        },
      ],
      caption:
        "Todo ponto forte precisa de um exemplo por trás. Prepare primeiro o exemplo, e a afirmação se sustenta sozinha.",
    },

    { t: "h2", text: "Se você está em início de carreira" },
    {
      t: "p",
      text: "Na Índia, o India Skills Report 2026 apontou uma empregabilidade de 56,35% entre os graduados, com base no Wheebox Global Employability Test.[^5] Sem histórico profissional para mostrar, o que você controla na etapa de RH é a clareza com que fala dos seus projetos e o realismo das suas expectativas. Tenha um projeto que você consiga explicar em um minuto, incluindo o que você mesmo construiu.",
    },

    { t: "h2", text: "Como se preparar" },
    {
      t: "ol",
      items: [
        "Escreva um exemplo para cada pergunta comportamental. Três exemplos costumam cobrir todas.",
        "Descubra a faixa salarial de mercado para o cargo e a cidade antes da conversa.",
        "Confira na sua carta-proposta o aviso prévio e qualquer cláusula de permanência.",
        "Diga as respostas em voz alta. Uma [simulação de entrevista por voz](/voice-mock-interview) faz as perguntas e aprofunda.",
      ],
    },

    { t: "h2", text: "Perguntas" },
    {
      t: "faq",
      items: [
        {
          q: "Qual é a diferença entre a etapa de RH e a etapa técnica?",
          a: "A etapa técnica testa se você consegue fazer o trabalho. A etapa de RH testa se você vai se encaixar, ficar e aceitar as condições. Ela cobre motivação, comportamento, remuneração e data de início.",
        },
        {
          q: "O que muda para quem está em início de carreira?",
          a: "Você vai ouvir perguntas sobre projetos da faculdade, mudança de cidade, turnos de trabalho e eventual cláusula de permanência, em vez de aviso prévio e empregadores anteriores. Use projetos e estágios como exemplos.",
        },
        {
          q: "O que muda para candidatos experientes?",
          a: "Espere mais perguntas sobre por que você está saindo, sua remuneração atual, seu aviso prévio e como você lidou com situações específicas no trabalho.",
        },
        {
          q: "Devo fazer perguntas no final?",
          a: "Deve. Duas bastam. Pergunte como são os três primeiros meses no cargo e como o desempenho é avaliado.",
        },
        {
          q: "Posso ser reprovado na etapa de RH?",
          a: "Pode. Os motivos comuns são uma pretensão salarial muito acima do orçamento, uma data de início tardia demais ou respostas que contradizem o que você disse nas etapas anteriores.",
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
      by: "Society for Industrial and Organizational Psychology",
      title: "Is cognitive ability the best predictor of job performance?",
      url: "https://www.siop.org/tip-article/is-cognitive-ability-the-best-predictor-of-job-performance",
      note: "Resumo da meta-análise acima.",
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
      by: "Careers360 (2025)",
      title: "India Skills Report 2026: employability reaches 56.35%",
      url: "https://news.careers360.com/india-skills-report-2026-employability-56-35-pc-ai-tools-digital-gig-economy-workforce-global-talent-hub",
      note: "Cobertura jornalística do relatório da Wheebox e da ETS.",
    },
    {
      by: "People Matters (2016)",
      title: "TCS extends notice period to three months",
      url: "https://www.peoplematters.in/amp/news/organisational-culture/tcs-extends-notice-period-three-months-13002",
    },
    {
      by: "Analytics India Magazine",
      title: "Report: notice periods in India IT",
      url: "https://analyticsindiamag.com/report-notice-periods-in-india-it/",
    },
  ],
};

export default page;
