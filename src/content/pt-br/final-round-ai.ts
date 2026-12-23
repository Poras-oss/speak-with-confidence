import type { PageContent } from "../types";

const page: PageContent = {
  title: "Alternativa ao Final Round AI para treinar entrevistas",
  description:
    "O que o Final Round AI faz, quanto custa e como o {brand} difere: treino antes da entrevista, sem copiloto ao vivo. E quando o Final Round AI é melhor.",
  h1: "Alternativa ao Final Round AI para treinar entrevistas",
  lead: "O Final Round AI é mais conhecido pelo Interview Copilot, que ouve uma entrevista ao vivo e mostra sugestões de resposta na tela. O {brand} faz uma coisa só: treino falado antes da entrevista, com perguntas de aprofundamento e um relatório. Se o que você quer é treinar, esta página compara os dois e diz em que casos o Final Round AI é a melhor opção.",
  closing:
    "A primeira rodada de treino é gratuita e não pede cartão. Leva uns dez minutos.",
  blocks: [
    { t: "h2", text: "O que é o Final Round AI" },
    {
      t: "p",
      text: "O Final Round AI vende um pacote de três ferramentas. A página de preços da própria empresa lista o Interview Copilot, para assistência em entrevistas ao vivo, o AI Mock Interview, para sessões de treino, e o Career Coach.[^1] O Copilot é o produto pelo qual a empresa é conhecida: ele ouve o entrevistador durante uma chamada real e exibe sugestões de resposta enquanto você fala. A página do produto no G2 diz que ele roda em segundo plano durante as entrevistas, inclusive enquanto você compartilha a tela.[^2]",
    },
    {
      t: "p",
      text: "Quem avalia o produto costuma separar as duas metades. O modo de simulação de entrevista é descrito, em geral, como útil para uma preparação estruturada. As críticas vão para o Copilot ao vivo, e tratam principalmente de saber se usá-lo é honesto e se ele pode ser detectado.[^3]",
    },

    { t: "h2", text: "Final Round AI e {brand} lado a lado" },
    {
      t: "table",
      head: ["", "Final Round AI", "{brand}"],
      rows: [
        [
          "Uso principal",
          "Ajuda durante uma entrevista ao vivo, além de treino",
          "Treino antes da entrevista",
        ],
        ["Assistência em entrevista ao vivo", "Sim, o Interview Copilot", "Não"],
        [
          "Simulações de entrevista",
          "Sim",
          "Sim, faladas, com perguntas de aprofundamento",
        ],
        [
          "Perguntas a partir do seu currículo e da descrição da vaga",
          "Não comparado aqui",
          "Sim",
        ],
        [
          "Feedback",
          "Não comparado aqui",
          "Uma citação de cada resposta, o que faltou, uma versão mais forte, e ritmo, palavras de preenchimento e pausas",
        ],
        [
          "Preço",
          "A página da própria empresa lista $90 por mês, $60 por mês com cobrança trimestral ou $25 por mês com cobrança anual ($300 por ano)",
          "Cota diária gratuita. {price} por 30 dias removem o limite",
        ],
        ["Renovação", "Assinatura", "Um pagamento único. Não se renova sozinho"],
        [
          "Idiomas para treinar",
          "Não comparado aqui",
          "Oito, com entrevistador falado em inglês",
        ],
      ],
    },
    {
      t: "p",
      text: 'Os preços são da página de preços do próprio Final Round AI.[^1] Um concorrente que conferiu a página de pagamento em setembro de 2026 relatou um preço mensal mais alto, de $150,[^4] então confirme o valor atual em finalroundai.com antes de pagar. As linhas marcadas com "não comparado aqui" são as que não conseguimos verificar em fontes públicas. Conferido em 21 de dezembro de 2026.',
    },

    { t: "h2", text: "Durante a entrevista ou antes dela" },
    {
      t: "p",
      text: "O Copilot fornece as respostas enquanto a entrevista acontece. No {brand}, você treina antes, até conseguir responder sem ajuda.",
    },
    {
      t: "p",
      text: "Usar assistência ao vivo traz um risco que cabe a você pesar. Empregadores já expuseram publicamente candidatos que, na avaliação deles, estavam lendo respostas geradas por IA,[^5] e empresas que vendem detecção de fraude publicam guias para identificar ferramentas específicas.[^3] Não há consenso sobre se é aceitável receber ajuda não declarada durante uma entrevista.[^6] Uma análise diz que a grande maioria dos empregadores trata isso como uma apresentação enganosa do candidato.[^3]",
    },
    {
      t: "p",
      text: "O treino não tem esse risco, e o que você aprende continua com você na entrevista seguinte, inclusive em uma presencial.",
    },

    { t: "h2", text: "Quando o Final Round AI é a melhor opção" },
    {
      t: "ul",
      items: [
        "Você quer ajuda durante a própria entrevista. O {brand} não oferece isso.",
        "Você quer coaching e treino em uma única assinatura. O Final Round AI inclui um Career Coach no pacote com as outras ferramentas.[^1]",
      ],
    },

    { t: "h2", text: "Quando o {brand} serve melhor" },
    {
      t: "ul",
      items: [
        "Você quer responder melhor e está disposto a treinar para isso.",
        "Você quer perguntas montadas a partir do seu próprio currículo. Veja a [simulação de entrevista baseada no currículo](/ai-mock-interview-from-resume).",
        "Você quer ser pressionado. O entrevistador aprofunda as respostas vagas, como um entrevistador de verdade faz.",
        "Você quer números sobre a sua fala. Veja [o que uma rodada por voz mede](/voice-mock-interview).",
        "Você não quer uma assinatura. O Premium é um pagamento único de {price} por 30 dias.",
      ],
    },

    { t: "h2", text: "Uma rodada de treino, passo a passo" },
    {
      t: "ol",
      items: [
        "Abra o app e escolha uma simulação de entrevista. Não precisa de conta para começar.",
        "Informe o cargo, adicione seu currículo e cole a descrição da vaga.",
        "Escolha um entrevistador e a duração: 3, 5 ou 7 perguntas.",
        "Responda em voz alta. Espere uma pergunta de aprofundamento quando a resposta for vaga.",
        "Leia o relatório e refaça a sua resposta mais fraca.",
      ],
    },
    {
      t: "p",
      text: "Para saber quais perguntas treinar primeiro, veja as [perguntas de entrevista comportamental](/guides/behavioral-interview-questions) e as [perguntas de entrevista de emprego](/guides/mock-interview-questions).",
    },

    { t: "h2", text: "Perguntas" },
    {
      t: "faq",
      items: [
        {
          q: "O Final Round AI é gratuito?",
          a: "A página de preços lista apenas planos pagos.[^1] Veja no site se há alguma oferta de teste no momento.",
        },
        {
          q: "O Final Round AI é confiável?",
          a: "É. Trata-se de uma empresa real, com um produto que funciona, e que diz ter captado $6,88 milhões em capital de risco.[^7] A divergência entre quem avalia o produto é sobre o uso do Copilot ao vivo em entrevistas e sobre a cobrança.",
        },
        {
          q: "O {brand} tem um copiloto de entrevista?",
          a: "Não. É uma ferramenta de treino. Nada roda durante a sua entrevista real.",
        },
        {
          q: "O entrevistador consegue perceber que alguém está usando um assistente de IA ao vivo?",
          a: "Às vezes. Uma análise relata casos em que a sobreposição apareceu durante o compartilhamento de tela.[^3] Nenhuma ferramenta pode prometer que não será notada.",
        },
        {
          q: "Qual é mais barato?",
          a: "O {brand}. Ele é gratuito dentro de uma cota diária e custa {price} por 30 dias sem ela. O menor preço listado do Final Round AI é de $25 por mês, pagos como $300 pelo ano.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Final Round AI",
      title: "Final Round AI pricing",
      url: "https://www.finalroundai.com/blog/final-round-ai-pricing",
      note: "Página da própria empresa.",
    },
    {
      by: "G2",
      title: "Final Round AI reviews",
      url: "https://www.g2.com/products/final-round-ai/reviews",
      note: "Descrição do produto fornecida pelo fabricante, com avaliações de usuários.",
    },
    {
      by: "Loopcv",
      title: "Final Round AI review: pricing, detection risk, and honest verdict",
      url: "https://blog.loopcv.pro/final-round-ai-review/",
      note: "Análise de terceiros, feita por outra empresa do setor de busca de emprego.",
    },
    {
      by: "OphyAI (2026)",
      title: "Final Round AI pricing 2026",
      url: "https://ophyai.com/blog/career-advice/final-round-ai-pricing",
      note: "Publicado por um concorrente. Relata os preços vistos em 29 de setembro de 2026.",
    },
    {
      by: "Fortune (23 de outubro de 2024)",
      title:
        "Elon Musk's xAI cofounder calls out cheating interviewee, and now employers are outing the AI tools being abused by savvy job seekers",
      url: "https://fortune.com/2024/10/23/elon-musks-xai-cofounder-calls-out-cheating-interviewee-and-now-employers-are-outing-the-ai-tools-being-abused-by-savvy-job-seekers/",
    },
    {
      by: "Built In",
      title: "The AI job interview cheating debate",
      url: "https://builtin.com/articles/ai-job-interview-cheating-debate",
    },
    {
      by: "Final Round AI",
      title: "Is Final Round AI legit?",
      url: "https://www.finalroundai.com/blog/is-final-round-ai-legit",
      note: "Página da própria empresa.",
    },
  ],
};

export default page;
