import type { PageContent } from "../types";

const page: PageContent = {
  title: "Gen AI Interview Questions and Answers",
  description:
    "24 generative AI interview questions with short answers: transformers, tokens, prompting, RAG, fine-tuning and LoRA, evaluation and deployment. With sources.",
  h1: "Gen AI interview questions and answers",
  lead: "These are 24 generative AI interview questions with short answers, from how a language model works to how you ship one. Each answer gives the two or three sentences to say first, and the claims about named techniques come from the original papers listed at the end.",
  closing:
    "Knowing the answer and saying it clearly in ninety seconds are different skills. Practice the second one out loud.",
  blocks: [
    { t: "h2", text: "Who gets asked these" },
    {
      t: "p",
      text: "AI questions now come up outside machine learning roles. Lightcast's analysis for the 2026 Stanford AI Index found that 2.5% of all US job postings now mention AI skills, up 55% in a year, and that 51% of postings requiring AI skills sit outside IT and computer science.[^1] If you are applying for a data, backend or product role, expect at least the first two groups below.",
    },

    { t: "h2", text: "How the models work" },
    { t: "h3", text: "1. What is generative AI?" },
    {
      t: "p",
      text: "Models that produce new content, such as text, images, audio or code, by learning the patterns in training data. A large language model generates text one token at a time, each chosen from a probability distribution over what could come next.",
    },
    { t: "h3", text: "2. What is a transformer?" },
    {
      t: "p",
      text: "The neural network architecture behind current language models, introduced in the 2017 paper \"Attention Is All You Need\". It replaced recurrence with attention, which lets the model process all positions of a sequence in parallel.[^2]",
    },
    { t: "h3", text: "3. What does attention do?" },
    {
      t: "p",
      text: "For each token, it computes how much every other token in the context should influence its representation. That is how the model links a pronoun to the noun it refers to, even many words apart.",
    },
    { t: "h3", text: "4. What is a token?" },
    {
      t: "p",
      text: "The unit a model reads and writes: a word, part of a word or a punctuation mark. Limits, speed and price are all counted in tokens, and the count differs between models for the same text.",
    },
    { t: "h3", text: "5. What is the context window?" },
    {
      t: "p",
      text: "The maximum number of tokens the model can consider at once, covering the prompt and the output together. Anything outside it does not exist for the model.",
    },
    { t: "h3", text: "6. What do temperature and top-p control?" },
    {
      t: "p",
      text: "How the next token is sampled. Low temperature makes the model pick the likeliest tokens, which suits extraction and code. Higher values add variety, which suits brainstorming. Top-p limits sampling to the smallest set of tokens whose probabilities add up to p.",
    },
    { t: "h3", text: "7. What is an embedding?" },
    {
      t: "p",
      text: "A list of numbers that represents the meaning of a piece of text, so that similar texts sit close together. Embeddings are what make semantic search possible.",
    },

    { t: "h2", text: "Prompting" },
    { t: "h3", text: "8. What is the difference between zero-shot and few-shot prompting?" },
    {
      t: "p",
      text: "Zero-shot gives only the instruction. Few-shot adds a handful of worked examples in the prompt, which helps most when the output format is specific.",
    },
    { t: "h3", text: "9. What is a system prompt?" },
    {
      t: "p",
      text: "Instructions set by the developer that apply to the whole conversation: the role, the rules and the context. The user's messages come after it.",
    },
    { t: "h3", text: "10. How do you get structured output reliably?" },
    {
      t: "p",
      text: "Give the model a schema and use the provider's structured output or tool calling feature where it exists. Validate the result in code and retry on failure. Asking politely for JSON is the least reliable option.",
    },
    { t: "h3", text: "11. What is a hallucination, and how do you reduce it?" },
    {
      t: "p",
      text: "Output that is fluent and wrong. You reduce it by giving the model the source material, asking it to quote before answering, allowing it to say it does not know, and checking claims against the source.",
    },

    { t: "h2", text: "RAG and fine-tuning" },
    { t: "h3", text: "12. What is RAG?" },
    {
      t: "p",
      text: "Retrieval-augmented generation: fetch relevant documents first, then have the model answer from them. The 2020 paper that named it combined a generator with a retriever over a Wikipedia index and reported more specific and factual output than a model working from its parameters alone.[^3]",
    },
    { t: "h3", text: "13. Walk me through a RAG pipeline" },
    {
      t: "p",
      text: "Split documents into chunks, embed them and store the vectors. At query time, embed the question, retrieve the closest chunks, optionally rerank them, and put the best ones in the prompt with an instruction to answer from them and cite.",
    },
    { t: "h3", text: "14. How do you choose a chunk size?" },
    {
      t: "p",
      text: "By testing. Small chunks retrieve precisely and lose surrounding context; large chunks keep context and dilute the match. Start from the natural units of the document, such as sections, and measure retrieval quality on real questions.",
    },
    { t: "h3", text: "15. When would you fine-tune instead of using RAG?" },
    {
      t: "p",
      text: "Fine-tune to change how the model behaves: its style, format or skill at a narrow task. Use RAG to change what it knows, especially if the knowledge changes. The paper notes that a retrieval index can be swapped to update knowledge without retraining.[^3]",
    },
    { t: "h3", text: "16. What is LoRA?" },
    {
      t: "p",
      text: "Low-rank adaptation: freeze the original weights and train small added matrices instead. For GPT-3, the paper reports 10,000 times fewer trainable parameters and a third of the GPU memory compared with full fine-tuning, at similar quality.[^4]",
    },
    { t: "h3", text: "17. What is a vector database?" },
    {
      t: "p",
      text: "A store built to find the vectors nearest to a query vector quickly, usually with an approximate nearest-neighbour index. For a small corpus, a plain array and a brute-force search can be enough.",
    },

    { t: "h2", text: "Evaluation" },
    { t: "h3", text: "18. How do you evaluate a generative AI feature?" },
    {
      t: "p",
      text: "Collect real inputs with known good outputs, define what correct means for each, and score every change against that set. Use exact checks where you can, a second model as a judge where you cannot, and people for a sample.",
    },
    { t: "h3", text: "19. How do you evaluate a RAG system specifically?" },
    {
      t: "p",
      text: "In two parts. Retrieval: did the right chunks come back? Generation: is the answer supported by those chunks, and does it answer the question? A wrong answer can come from either half.",
    },
    { t: "h3", text: "20. What are the limits of using a model as a judge?" },
    {
      t: "p",
      text: "It can share the blind spots of the model being judged and can be swayed by fluent writing. Check its scores against human ratings on a sample before trusting it.",
    },

    { t: "h2", text: "Shipping it" },
    { t: "h3", text: "21. How do you control cost?" },
    {
      t: "p",
      text: "Use the smallest model that passes your evaluation, cache repeated prompt prefixes, trim the context, cap output length, and batch work that is not urgent.",
    },
    { t: "h3", text: "22. How do you reduce latency?" },
    {
      t: "p",
      text: "Stream the output so the user sees the first words at once, shorten the prompt and the answer, run independent calls in parallel, and route simple requests to a faster model.",
    },
    { t: "h3", text: "23. What are the main security risks?" },
    {
      t: "p",
      text: "Prompt injection through user input or retrieved documents, leaking private data in prompts or logs, and acting on unverified output. Treat everything the model reads as untrusted and everything it writes as unverified.",
    },
    { t: "h3", text: "24. Tell me about a gen AI project you built" },
    {
      t: "p",
      text: "Prepare this one most carefully. Cover the problem, why a model was the right tool, how you measured quality, one thing that failed and what you changed.",
    },
    {
      t: "talk",
      lines: [
        { who: "y", text: "I built a RAG chatbot over our documentation and it worked really well." },
        { who: "i", text: "How do you know it worked well? What did you measure?" },
      ],
      caption:
        "Have a number ready: answer accuracy on a test set, deflection rate, or time saved.",
    },
    {
      t: "p",
      text: "If the role involves agents, continue with [agentic AI interview questions](/questions/agentic-ai-interview-questions). For the project question, structure your answer with the [STAR method](/guides/star-method).",
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        {
          q: "Which questions matter most for a fresher?",
          a: "Questions 1 to 13 and question 24. A small project you can explain end to end is worth more than memorised definitions.",
        },
        {
          q: "Do I need to know the maths?",
          a: "For engineering roles, know what attention and embeddings do and why. For research roles, expect to derive them.",
        },
        {
          q: "How current do my answers need to be?",
          a: "Concepts change slowly; model names and limits change every few months. Say which version you used and when, and do not quote numbers you have not checked recently.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Lightcast (2026)",
      title: "Four takeaways from the 2026 Stanford AI Index",
      url: "https://lightcast.io/resources/blog/stanford-ai-2026",
      note: "Job posting data used in Chapter 4 of the Stanford AI Index Report.",
    },
    {
      by: "Vaswani and colleagues (2017), NeurIPS",
      title: "Attention Is All You Need",
      url: "https://arxiv.org/abs/1706.03762",
      note: "Peer-reviewed.",
    },
    {
      by: "Lewis and colleagues (2020), NeurIPS",
      title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
      url: "https://arxiv.org/abs/2005.11401",
      note: "Peer-reviewed.",
    },
    {
      by: "Hu and colleagues (2021)",
      title: "LoRA: Low-Rank Adaptation of Large Language Models",
      url: "https://arxiv.org/abs/2106.09685",
      note: "The 10,000 times figure is for GPT-3 in the paper's own setup.",
    },
  ],
};

export default page;
