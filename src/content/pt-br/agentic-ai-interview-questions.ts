import type { PageContent } from "../types";

const page: PageContent = {
  title: "Perguntas de entrevista sobre IA agêntica, com respostas",
  description:
    "24 perguntas de entrevista sobre IA agêntica e respostas curtas: agentes, ferramentas, ReAct, memória, MCP, multiagentes, avaliação e segurança. Com fontes.",
  h1: "Perguntas e respostas de entrevista sobre IA agêntica (agentic AI)",
  lead: "Aqui estão 24 perguntas de entrevista sobre IA agêntica (agentic AI), com respostas curtas, agrupadas do básico ao design de sistemas. Cada resposta traz as duas ou três frases que o entrevistador quer ouvir primeiro, e as definições vêm das fontes publicadas listadas no final.",
  closing:
    "Explicar o design de um agente em voz alta é mais difícil do que ler sobre um. Treine com um entrevistador que pergunta o porquê.",
  blocks: [
    { t: "h2", text: "Por que essas perguntas estão sendo feitas agora" },
    {
      t: "p",
      text: "A análise da Lightcast para o Stanford AI Index de 2026 constatou que as vagas que mencionam competências em IA agêntica passaram de 0,06% dos anúncios de emprego nos Estados Unidos em 2024 para 0,23% em 2025.[^1] A Gartner prevê que 33% das aplicações de software corporativo vão incluir IA agêntica até 2028, contra menos de 1% em 2024.[^2]",
    },
    {
      t: "p",
      text: "O mesmo comunicado da Gartner prevê que mais de 40% dos projetos de IA agêntica serão cancelados até o fim de 2027 por causa do custo, do valor pouco claro ou de controles de risco fracos.[^2] Espere perguntas que testam se você sabe quando um agente é a escolha errada.",
    },

    { t: "h2", text: "O básico" },
    { t: "h3", text: "1. What is an AI agent? (o que é um agente de IA?)" },
    {
      t: "p",
      text: "Um sistema em que um modelo de linguagem decide o próprio passo seguinte: qual ferramenta chamar, com qual entrada e quando parar. A definição da Anthropic é a de um sistema em que o modelo dirige dinamicamente o próprio processo e o uso de ferramentas.[^3]",
    },
    {
      t: "h3",
      text: "2. How is an agent different from a workflow? (qual é a diferença entre um agente e um workflow?)",
    },
    {
      t: "p",
      text: "Em um workflow (fluxo de trabalho), os passos são fixos no código e o modelo os preenche. Em um agente, o modelo escolhe os passos em tempo de execução. Os workflows são mais previsíveis e mais baratos, e os agentes dão conta de tarefas cujos passos não podem ser conhecidos de antemão.[^3]",
    },
    { t: "h3", text: "3. What is an augmented LLM? (o que é um LLM aumentado?)" },
    {
      t: "p",
      text: "Um modelo com recuperação de informação (retrieval), ferramentas e memória acopladas. É o bloco de construção de que tanto os workflows quanto os agentes são feitos.[^3]",
    },
    {
      t: "h3",
      text: "4. When should you not build an agent? (quando você não deve construir um agente?)",
    },
    {
      t: "p",
      text: "Quando uma única chamada ao modelo ou um workflow fixo resolve. Os agentes trocam latência e custo por flexibilidade, então o conselho habitual é começar pelo design mais simples e só acrescentar autonomia quando ela ajuda de forma mensurável.[^3]",
    },
    { t: "h3", text: "5. What is the agent loop? (o que é o loop do agente?)" },
    {
      t: "p",
      text: "Observar, decidir, agir, repetir. O modelo lê a tarefa e os resultados obtidos até ali e escolhe uma ação, o sistema a executa, e o resultado volta para o contexto até o modelo decidir que terminou ou até um limite ser atingido.",
    },

    { t: "h2", text: "Ferramentas e raciocínio" },
    { t: "h3", text: "6. What is tool calling? (o que é tool calling, a chamada de ferramentas?)" },
    {
      t: "p",
      text: "O modelo gera uma requisição estruturada, em geral um JSON que segue um schema fornecido por você, e o seu código a executa e devolve o resultado. O modelo nunca executa nada por conta própria.",
    },
    { t: "h3", text: "7. What is ReAct? (o que é ReAct?)" },
    {
      t: "p",
      text: "Um padrão descrito em um artigo de 2022 em que o modelo alterna passos de raciocínio com ações. O raciocínio planeja e atualiza a ação seguinte, e a ação traz informação de fora. Os autores mostraram que ele reduziu a alucinação em comparação com o raciocínio sozinho em tarefas de perguntas e respostas.[^4]",
    },
    {
      t: "h3",
      text: "8. How do you write a good tool description? (como escrever uma boa descrição de ferramenta?)",
    },
    {
      t: "p",
      text: "Dê a ela um nome que diga o que ela faz, diga quando usar e quando não usar, descreva cada parâmetro e devolva erros com os quais o modelo consiga agir. Uma descrição vaga é uma causa comum de chamadas de ferramenta erradas.",
    },
    {
      t: "h3",
      text: "9. What is the Model Context Protocol? (o que é o Model Context Protocol?)",
    },
    {
      t: "p",
      text: "Um padrão aberto que a Anthropic lançou em novembro de 2024 para conectar aplicações de IA a fontes de dados e ferramentas. Um servidor MCP atende qualquer cliente que fale o protocolo, o que substitui uma integração sob medida para cada par.[^5]",
    },
    {
      t: "h3",
      text: "10. What are the common workflow patterns? (quais são os padrões de workflow mais comuns?)",
    },
    {
      t: "p",
      text: "Prompt chaining (encadeamento de prompts), routing (roteamento), parallelization (paralelização), orchestrator-workers (orquestrador e trabalhadores) e evaluator-optimizer (avaliador e otimizador).[^3] Tenha um caso de uso pronto para cada um: por exemplo, routing para consultas de suporte de tipos diferentes e evaluator-optimizer para uma tradução que precisa de uma etapa de revisão.",
    },

    { t: "h2", text: "Memória e contexto" },
    {
      t: "h3",
      text: "11. What kinds of memory can an agent have? (que tipos de memória um agente pode ter?)",
    },
    {
      t: "p",
      text: "A memória de curto prazo é a janela de contexto: a conversa e os resultados das ferramentas até ali. A memória de longo prazo é tudo o que fica guardado fora dela, como arquivos, um banco de dados ou um banco vetorial, e que o agente lê de volta quando precisa.",
    },
    {
      t: "h3",
      text: "12. What happens when the context window fills up? (o que acontece quando a janela de contexto enche?)",
    },
    {
      t: "p",
      text: "O conteúdo antigo tem que ser descartado, resumido ou movido para um armazenamento externo. O truncamento ingênuo perde as instruções originais, então a maioria dos sistemas mantém a tarefa e as decisões principais e comprime o meio.",
    },
    {
      t: "h3",
      text: "13. How is retrieval used in an agent? (como o retrieval é usado em um agente?)",
    },
    {
      t: "p",
      text: "Como uma ferramenta. Em vez de recuperar uma única vez antes de o modelo responder, o agente decide quando buscar, lê os resultados e pode buscar de novo com uma consulta melhor.",
    },

    { t: "h2", text: "Sistemas multiagentes" },
    {
      t: "h3",
      text: "14. When does a multi-agent design make sense? (quando um design multiagente faz sentido?)",
    },
    {
      t: "p",
      text: "Quando as subtarefas são independentes o bastante para rodar em paralelo, ou precisam de contextos separados para que uma não tome o espaço da outra. Ele gasta mais tokens e acrescenta falhas de coordenação, então o padrão é um agente único.",
    },
    {
      t: "h3",
      text: "15. What is the orchestrator-workers pattern? (o que é o padrão orchestrator-workers?)",
    },
    {
      t: "p",
      text: "Um modelo líder divide a tarefa em subtarefas em tempo de execução, entrega cada uma a um modelo trabalhador e combina os resultados. Ele difere da paralelização porque as subtarefas não são conhecidas de antemão.[^3]",
    },
    {
      t: "h3",
      text: "16. How do agents hand work to each other? (como os agentes passam trabalho uns aos outros?)",
    },
    {
      t: "p",
      text: "Por meio de um briefing escrito. O agente que recebe só vê o que lhe é entregue, então a passagem (handoff) precisa dizer o objetivo, o que já foi tentado e como a saída deve ser.",
    },

    { t: "h2", text: "Avaliação e confiabilidade" },
    { t: "h3", text: "17. How do you evaluate an agent? (como avaliar um agente?)" },
    {
      t: "p",
      text: "Primeiro pelos resultados: a tarefa terminou no estado certo? Depois pelo caminho: número de passos, erros de ferramenta, custo e tempo. Monte um conjunto fixo de tarefas com resultados corretos conhecidos e rode-o de novo a cada mudança.",
    },
    {
      t: "h3",
      text: "18. Why do agents fail on long tasks? (por que os agentes falham em tarefas longas?)",
    },
    {
      t: "p",
      text: "Os erros se acumulam. Se cada passo está certo 95% das vezes, uma tarefa de 20 passos termina sem erro cerca de 36% das vezes (0,95 elevado a 20). As correções são checkpoints, etapas de verificação e tarefas mais curtas.",
    },
    {
      t: "h3",
      text: "19. How do you stop an agent looping forever? (como impedir que um agente fique em loop para sempre?)",
    },
    {
      t: "p",
      text: "Defina no código limites rígidos de passos, tempo e gasto, detecte chamadas idênticas repetidas e dê ao modelo um jeito de parar e informar que está travado.",
    },
    { t: "h3", text: "20. How do you debug an agent? (como depurar um agente?)" },
    {
      t: "p",
      text: "Registre cada entrada do modelo, chamada de ferramenta e resultado em um trace (rastro de execução), depois leia o trace de uma execução que falhou a partir do primeiro passo errado. A causa muitas vezes é contexto faltando ou uma ferramenta pouco clara.",
    },

    { t: "h2", text: "Segurança" },
    { t: "h3", text: "21. What is prompt injection? (o que é prompt injection, a injeção de prompt?)" },
    {
      t: "p",
      text: "Um texto dentro de algo que o agente lê, como uma página da web ou um e-mail, escrito para parecer uma instrução. A defesa é tratar a saída das ferramentas como dado, limitar o que o agente pode fazer e exigir aprovação para ações que não podem ser desfeitas.",
    },
    {
      t: "h3",
      text: "22. What does human in the loop mean here? (o que significa human in the loop aqui?)",
    },
    {
      t: "p",
      text: "Uma pessoa aprova certas ações antes que elas sejam executadas, como enviar dinheiro, apagar dados ou mandar um e-mail a um cliente. Defina a lista pelo grau de reversibilidade de cada ação.",
    },
    {
      t: "h3",
      text: "23. What is least privilege for an agent? (o que é privilégio mínimo para um agente?)",
    },
    {
      t: "p",
      text: "Dê a ele só as ferramentas e credenciais de que a tarefa precisa, com o escopo mais restrito possível. Um agente que só lê não consegue apagar.",
    },

    { t: "h2", text: "Uma pergunta de design para treinar" },
    {
      t: "h3",
      text: "24. Design an agent that handles customer refund requests (projete um agente que trata pedidos de reembolso de clientes)",
    },
    {
      t: "p",
      text: "Uma resposta forte cobre, nesta ordem: se isso precisa mesmo de um agente, as ferramentas (consulta de pedidos, consulta da política, reembolso), quais ações precisam de aprovação, como você avaliaria o agente e o que acontece quando ele não tem certeza.",
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I'd build an agent with access to the orders database and the payments API.\n\n(Eu construiria um agente com acesso ao banco de dados de pedidos e à API de pagamentos.)",
        },
        {
          who: "i",
          text: "Why an agent? What part of this can't a fixed workflow do?\n\n(Por que um agente? Que parte disso um workflow fixo não consegue fazer?)",
        },
      ],
      caption: "Tenha um motivo pronto, ou diga que começaria com um workflow.",
    },
    {
      t: "p",
      text: "Para o conjunto mais amplo de perguntas sobre modelos, veja as [perguntas de entrevista sobre IA generativa](/questions/gen-ai-interview-questions). Para ensaiar respostas de design de sistemas em voz alta, experimente uma [simulação de entrevista por voz](/voice-mock-interview).",
    },

    { t: "h2", text: "Perguntas" },
    {
      t: "faq",
      items: [
        {
          q: "O que alguém em início de carreira deve preparar para entrevistas de IA agêntica?",
          a: "As perguntas de 1 a 10 e um projeto pequeno. Construa um agente com duas ou três ferramentas e saiba explicar uma coisa que deu errado e como você a corrigiu.",
        },
        {
          q: "Preciso conhecer um framework específico?",
          a: "Conheça um bem o bastante para explicar o que ele faz por você, e saiba descrever o mesmo loop sem ele. Os entrevistadores perguntam sobre conceitos com mais frequência do que sobre a API de uma biblioteca.",
        },
        {
          q: "Essas perguntas são as mesmas de IA generativa?",
          a: "Elas se sobrepõem. As perguntas de IA generativa tratam do modelo em si: transformers, RAG e fine-tuning. As perguntas de IA agêntica tratam do que você constrói em volta do modelo.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Lightcast (2026)",
      title: "Four takeaways from the 2026 Stanford AI Index",
      url: "https://lightcast.io/resources/blog/stanford-ai-2026",
      note: "Dados de anúncios de emprego usados no Capítulo 4 do Stanford AI Index Report.",
    },
    {
      by: "Gartner (25 de junho de 2025)",
      title:
        "Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027",
      url: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027",
      note: "Previsão de analistas, e não uma medição.",
    },
    {
      by: "Anthropic (dezembro de 2024)",
      title: "Building effective agents",
      url: "https://www.anthropic.com/engineering/building-effective-agents",
    },
    {
      by: "Yao e colaboradores (2022), publicado na ICLR 2023",
      title: "ReAct: Synergizing Reasoning and Acting in Language Models",
      url: "https://arxiv.org/abs/2210.03629",
      note: "Revisado por pares.",
    },
    {
      by: "Anthropic (25 de novembro de 2024)",
      title: "Introducing the Model Context Protocol",
      url: "https://www.anthropic.com/news/model-context-protocol",
    },
  ],
};

export default page;
