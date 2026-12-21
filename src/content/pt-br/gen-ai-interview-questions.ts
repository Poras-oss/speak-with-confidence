import type { PageContent } from "../types";

const page: PageContent = {
  title: "Perguntas de entrevista sobre IA generativa, com respostas",
  description:
    "24 perguntas de entrevista sobre IA generativa com respostas curtas: transformers, tokens, prompts, RAG, fine-tuning e LoRA, avaliação e deploy. Com fontes.",
  h1: "Perguntas e respostas de entrevista sobre IA generativa (gen AI)",
  lead: "Aqui estão 24 perguntas de entrevista sobre IA generativa (gen AI), com respostas curtas, de como um modelo de linguagem funciona até como colocar um em produção. Cada resposta traz as duas ou três frases para dizer primeiro, e as afirmações sobre técnicas com nome próprio vêm dos artigos originais listados no final.",
  closing:
    "Saber a resposta e dizê-la com clareza em noventa segundos são habilidades diferentes. Treine a segunda em voz alta.",
  blocks: [
    { t: "h2", text: "Quem ouve essas perguntas" },
    {
      t: "p",
      text: "Perguntas sobre IA agora aparecem fora dos cargos de machine learning. A análise da Lightcast para o Stanford AI Index de 2026 constatou que 2,5% de todos os anúncios de emprego nos Estados Unidos já mencionam competências em IA, um aumento de 55% em um ano, e que 51% das vagas que exigem competências em IA estão fora de TI e ciência da computação.[^1] Se você está se candidatando a uma vaga de dados, backend ou produto, espere pelo menos os dois primeiros grupos abaixo.",
    },

    { t: "h2", text: "Como os modelos funcionam" },
    { t: "h3", text: "1. What is generative AI? (o que é IA generativa?)" },
    {
      t: "p",
      text: "Modelos que produzem conteúdo novo, como texto, imagens, áudio ou código, aprendendo os padrões dos dados de treinamento. Um grande modelo de linguagem (LLM) gera texto um token por vez, cada um escolhido a partir de uma distribuição de probabilidade sobre o que poderia vir em seguida.",
    },
    { t: "h3", text: "2. What is a transformer? (o que é um transformer?)" },
    {
      t: "p",
      text: 'A arquitetura de rede neural por trás dos modelos de linguagem atuais, apresentada no artigo de 2017 "Attention Is All You Need". Ela substituiu a recorrência pela atenção, o que permite ao modelo processar todas as posições de uma sequência em paralelo.[^2]',
    },
    { t: "h3", text: "3. What does attention do? (o que a atenção faz?)" },
    {
      t: "p",
      text: "Para cada token, ela calcula quanto cada um dos outros tokens do contexto deve influenciar a representação dele. É assim que o modelo liga um pronome ao substantivo a que ele se refere, mesmo com muitas palavras entre os dois.",
    },
    { t: "h3", text: "4. What is a token? (o que é um token?)" },
    {
      t: "p",
      text: "A unidade que um modelo lê e escreve: uma palavra, parte de uma palavra ou um sinal de pontuação. Limites, velocidade e preço são todos contados em tokens, e a contagem para o mesmo texto varia de um modelo para outro.",
    },
    {
      t: "h3",
      text: "5. What is the context window? (o que é a janela de contexto?)",
    },
    {
      t: "p",
      text: "O número máximo de tokens que o modelo consegue considerar de uma vez, somando o prompt e a saída. O que fica fora dela não existe para o modelo.",
    },
    {
      t: "h3",
      text: "6. What do temperature and top-p control? (o que a temperatura e o top-p controlam?)",
    },
    {
      t: "p",
      text: "A forma como o token seguinte é amostrado. Com temperatura baixa, o modelo escolhe os tokens mais prováveis, o que serve para extração e código. Valores mais altos acrescentam variedade, o que serve para brainstorming. O top-p limita a amostragem ao menor conjunto de tokens cujas probabilidades somam p.",
    },
    { t: "h3", text: "7. What is an embedding? (o que é um embedding?)" },
    {
      t: "p",
      text: "Uma lista de números que representa o significado de um trecho de texto, de modo que textos parecidos ficam próximos uns dos outros. São os embeddings que tornam possível a busca semântica.",
    },

    { t: "h2", text: "Prompts" },
    {
      t: "h3",
      text: "8. What is the difference between zero-shot and few-shot prompting? (qual é a diferença entre prompts zero-shot e few-shot?)",
    },
    {
      t: "p",
      text: "No zero-shot, você dá só a instrução. No few-shot, o prompt também traz alguns exemplos resolvidos, o que ajuda mais quando o formato da saída é específico.",
    },
    { t: "h3", text: "9. What is a system prompt? (o que é um system prompt?)" },
    {
      t: "p",
      text: "Instruções definidas pelo desenvolvedor que valem para a conversa inteira: o papel, as regras e o contexto. As mensagens do usuário vêm depois dele.",
    },
    {
      t: "h3",
      text: "10. How do you get structured output reliably? (como obter saída estruturada de forma confiável?)",
    },
    {
      t: "p",
      text: "Dê um schema ao modelo e use o recurso de saída estruturada ou de tool calling (chamada de ferramentas) do provedor, quando existir. Valide o resultado no código e tente de novo em caso de falha. Pedir JSON com educação é a opção menos confiável.",
    },
    {
      t: "h3",
      text: "11. What is a hallucination, and how do you reduce it? (o que é uma alucinação e como reduzi-la?)",
    },
    {
      t: "p",
      text: "Uma saída fluente e errada. Você a reduz dando o material de origem ao modelo, pedindo que ele cite antes de responder, permitindo que ele diga que não sabe e conferindo as afirmações com a fonte.",
    },

    { t: "h2", text: "RAG e fine-tuning" },
    { t: "h3", text: "12. What is RAG? (o que é RAG?)" },
    {
      t: "p",
      text: "Retrieval-augmented generation, ou geração aumentada por recuperação: primeiro buscar os documentos relevantes, depois fazer o modelo responder a partir deles. O artigo de 2020 que deu nome à técnica combinou um gerador com um recuperador sobre um índice da Wikipédia e relatou uma saída mais específica e factual do que a de um modelo que trabalha só com os próprios parâmetros.[^3]",
    },
    {
      t: "h3",
      text: "13. Walk me through a RAG pipeline (explique um pipeline de RAG passo a passo)",
    },
    {
      t: "p",
      text: "Divida os documentos em chunks (trechos), gere os embeddings deles e armazene os vetores. Na hora da consulta, gere o embedding da pergunta, recupere os chunks mais próximos, reordene-os (rerank) se quiser, e coloque os melhores no prompt com a instrução de responder a partir deles e citar.",
    },
    {
      t: "h3",
      text: "14. How do you choose a chunk size? (como escolher o tamanho do chunk?)",
    },
    {
      t: "p",
      text: "Testando. Chunks pequenos recuperam com precisão e perdem o contexto ao redor, enquanto chunks grandes mantêm o contexto e diluem a correspondência. Comece pelas unidades naturais do documento, como as seções, e meça a qualidade da recuperação com perguntas reais.",
    },
    {
      t: "h3",
      text: "15. When would you fine-tune instead of using RAG? (quando fazer fine-tuning em vez de usar RAG?)",
    },
    {
      t: "p",
      text: "Faça fine-tuning (ajuste fino) para mudar como o modelo se comporta: o estilo, o formato ou a habilidade em uma tarefa restrita. Use RAG para mudar o que ele sabe, principalmente se o conhecimento muda. O artigo observa que um índice de recuperação pode ser trocado para atualizar o conhecimento sem retreinar o modelo.[^3]",
    },
    { t: "h3", text: "16. What is LoRA? (o que é LoRA?)" },
    {
      t: "p",
      text: "Low-rank adaptation, ou adaptação de baixo posto: congelar os pesos originais e treinar, no lugar deles, pequenas matrizes adicionadas. Para o GPT-3, o artigo relata 10.000 vezes menos parâmetros treináveis e um terço da memória de GPU em comparação com o fine-tuning completo, com qualidade parecida.[^4]",
    },
    {
      t: "h3",
      text: "17. What is a vector database? (o que é um banco de dados vetorial?)",
    },
    {
      t: "p",
      text: "Um armazenamento feito para encontrar rápido os vetores mais próximos de um vetor de consulta, em geral com um índice de vizinhos mais próximos aproximados. Para um corpus pequeno, um array simples e uma busca por força bruta podem bastar.",
    },

    { t: "h2", text: "Avaliação" },
    {
      t: "h3",
      text: "18. How do you evaluate a generative AI feature? (como avaliar uma funcionalidade de IA generativa?)",
    },
    {
      t: "p",
      text: "Reúna entradas reais com saídas corretas conhecidas, defina o que é correto para cada uma e pontue cada mudança contra esse conjunto. Use verificações exatas onde der, um segundo modelo como juiz onde não der, e pessoas para uma amostra.",
    },
    {
      t: "h3",
      text: "19. How do you evaluate a RAG system specifically? (como avaliar especificamente um sistema de RAG?)",
    },
    {
      t: "p",
      text: "Em duas partes. Recuperação: os chunks certos voltaram? Geração: a resposta se apoia nesses chunks e responde à pergunta? Uma resposta errada pode vir de qualquer uma das metades.",
    },
    {
      t: "h3",
      text: "20. What are the limits of using a model as a judge? (quais são os limites de usar um modelo como juiz?)",
    },
    {
      t: "p",
      text: "Ele pode ter os mesmos pontos cegos do modelo avaliado e pode se deixar levar por um texto fluente. Compare as notas dele com avaliações humanas em uma amostra antes de confiar.",
    },

    { t: "h2", text: "Como colocar em produção" },
    { t: "h3", text: "21. How do you control cost? (como controlar o custo?)" },
    {
      t: "p",
      text: "Use o menor modelo que passa na sua avaliação, coloque em cache os prefixos de prompt repetidos, enxugue o contexto, limite o tamanho da saída e processe em lote o trabalho que não é urgente.",
    },
    { t: "h3", text: "22. How do you reduce latency? (como reduzir a latência?)" },
    {
      t: "p",
      text: "Transmita a saída em streaming para o usuário ver as primeiras palavras na hora, encurte o prompt e a resposta, rode em paralelo as chamadas independentes e encaminhe as requisições simples para um modelo mais rápido.",
    },
    {
      t: "h3",
      text: "23. What are the main security risks? (quais são os principais riscos de segurança?)",
    },
    {
      t: "p",
      text: "Prompt injection (injeção de prompt) pela entrada do usuário ou por documentos recuperados, vazamento de dados privados em prompts ou logs, e agir com base em uma saída não verificada. Trate tudo o que o modelo lê como não confiável e tudo o que ele escreve como não verificado.",
    },
    {
      t: "h3",
      text: "24. Tell me about a gen AI project you built (conte sobre um projeto de IA generativa que você construiu)",
    },
    {
      t: "p",
      text: "Prepare esta com mais cuidado do que as outras. Fale do problema, de por que um modelo era a ferramenta certa, de como você mediu a qualidade, de uma coisa que falhou e do que você mudou.",
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I built a RAG chatbot over our documentation and it worked really well.\n\n(Construí um chatbot com RAG sobre a nossa documentação e ele funcionou muito bem.)",
        },
        {
          who: "i",
          text: "How do you know it worked well? What did you measure?\n\n(Como você sabe que funcionou bem? O que você mediu?)",
        },
      ],
      caption:
        "Tenha um número pronto: a precisão das respostas em um conjunto de teste, a taxa de chamados evitados (deflection rate) ou o tempo economizado.",
    },
    {
      t: "p",
      text: "Se a vaga envolve agentes, continue com as [perguntas de entrevista sobre IA agêntica](/questions/agentic-ai-interview-questions). Para a pergunta sobre o projeto, estruture a resposta com o [método STAR](/guides/star-method).",
    },

    { t: "h2", text: "Perguntas" },
    {
      t: "faq",
      items: [
        {
          q: "Quais perguntas pesam mais para quem está em início de carreira?",
          a: "As perguntas de 1 a 13 e a pergunta 24. Um projeto pequeno que você consegue explicar de ponta a ponta vale mais do que definições decoradas.",
        },
        {
          q: "Preciso saber a matemática?",
          a: "Para vagas de engenharia, saiba o que a atenção e os embeddings fazem e por quê. Para vagas de pesquisa, espere ter que deduzi-los.",
        },
        {
          q: "Quão atualizadas minhas respostas precisam estar?",
          a: "Os conceitos mudam devagar, e os nomes e limites dos modelos mudam a cada poucos meses. Diga qual versão você usou e quando, e não cite números que você não conferiu recentemente.",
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
      by: "Vaswani e colaboradores (2017), NeurIPS",
      title: "Attention Is All You Need",
      url: "https://arxiv.org/abs/1706.03762",
      note: "Revisado por pares.",
    },
    {
      by: "Lewis e colaboradores (2020), NeurIPS",
      title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
      url: "https://arxiv.org/abs/2005.11401",
      note: "Revisado por pares.",
    },
    {
      by: "Hu e colaboradores (2021)",
      title: "LoRA: Low-Rank Adaptation of Large Language Models",
      url: "https://arxiv.org/abs/2106.09685",
      note: "O número de 10.000 vezes vale para o GPT-3, na configuração do próprio artigo.",
    },
  ],
};

export default page;
