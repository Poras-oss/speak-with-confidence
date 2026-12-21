import type { PageContent } from "../types";

const page: PageContent = {
  title: "Agentic AI Interview Questions and Answers",
  description:
    "24 agentic AI interview questions with short answers: agents and workflows, tool use, ReAct, memory, MCP, multi-agent design, evaluation and safety. With sources.",
  h1: "Agentic AI interview questions and answers",
  lead: "These are 24 agentic AI interview questions with short answers, grouped from basics to system design. Each answer is the two or three sentences an interviewer wants to hear first, and the definitions come from the published sources listed at the end.",
  closing:
    "Explaining an agent design out loud is harder than reading about one. Practice with an interviewer that asks why.",
  blocks: [
    { t: "h2", text: "Why these questions are being asked now" },
    {
      t: "p",
      text: "Lightcast's analysis for the 2026 Stanford AI Index found that postings mentioning agentic AI skills rose from 0.06% of US job postings in 2024 to 0.23% in 2025.[^1] Gartner expects 33% of enterprise software applications to include agentic AI by 2028, up from less than 1% in 2024.[^2]",
    },
    {
      t: "p",
      text: "The same Gartner release predicts that over 40% of agentic AI projects will be cancelled by the end of 2027 because of cost, unclear value or weak risk controls.[^2] Expect questions that test whether you know when an agent is the wrong choice.",
    },

    { t: "h2", text: "Basics" },
    { t: "h3", text: "1. What is an AI agent?" },
    {
      t: "p",
      text: "A system in which a language model decides its own next step: which tool to call, with what input, and when to stop. Anthropic's definition is a system where the model dynamically directs its own process and tool usage.[^3]",
    },
    { t: "h3", text: "2. How is an agent different from a workflow?" },
    {
      t: "p",
      text: "In a workflow the steps are fixed in code and the model fills them in. In an agent the model chooses the steps at run time. Workflows are more predictable and cheaper; agents handle tasks whose steps cannot be known in advance.[^3]",
    },
    { t: "h3", text: "3. What is an augmented LLM?" },
    {
      t: "p",
      text: "A model with retrieval, tools and memory attached. It is the building block that both workflows and agents are made from.[^3]",
    },
    { t: "h3", text: "4. When should you not build an agent?" },
    {
      t: "p",
      text: "When a single model call or a fixed workflow does the job. Agents trade latency and cost for flexibility, so the usual advice is to start with the simplest design and add autonomy only when it measurably helps.[^3]",
    },
    { t: "h3", text: "5. What is the agent loop?" },
    {
      t: "p",
      text: "Observe, decide, act, repeat. The model reads the task and the results so far, picks an action, the system runs it, and the result goes back into the context until the model decides it is done or a limit is hit.",
    },

    { t: "h2", text: "Tools and reasoning" },
    { t: "h3", text: "6. What is tool calling?" },
    {
      t: "p",
      text: "The model outputs a structured request, usually JSON matching a schema you gave it, and your code executes it and returns the result. The model never runs anything itself.",
    },
    { t: "h3", text: "7. What is ReAct?" },
    {
      t: "p",
      text: "A pattern from a 2022 paper in which the model alternates reasoning steps with actions. The reasoning plans and updates the next action, and the action brings in outside information. The authors showed it reduced hallucination compared with reasoning alone on question-answering tasks.[^4]",
    },
    { t: "h3", text: "8. How do you write a good tool description?" },
    {
      t: "p",
      text: "Name it for what it does, say when to use it and when not to, describe every parameter, and return errors the model can act on. A vague description is a common cause of wrong tool calls.",
    },
    { t: "h3", text: "9. What is the Model Context Protocol?" },
    {
      t: "p",
      text: "An open standard Anthropic released in November 2024 for connecting AI applications to data sources and tools. One MCP server can serve any client that speaks the protocol, which replaces a custom integration for every pairing.[^5]",
    },
    { t: "h3", text: "10. What are the common workflow patterns?" },
    {
      t: "p",
      text: "Prompt chaining, routing, parallelization, orchestrator-workers and evaluator-optimizer.[^3] Be ready to give one use case for each: for example, routing for support queries of different types, and evaluator-optimizer for translation that needs a review pass.",
    },

    { t: "h2", text: "Memory and context" },
    { t: "h3", text: "11. What kinds of memory can an agent have?" },
    {
      t: "p",
      text: "Short-term memory is the context window: the conversation and tool results so far. Long-term memory is anything stored outside it, such as files, a database or a vector store, that the agent reads back when needed.",
    },
    { t: "h3", text: "12. What happens when the context window fills up?" },
    {
      t: "p",
      text: "Old content has to be dropped, summarised or moved to external storage. Naive truncation loses the original instructions, so most systems keep the task and key decisions and compress the middle.",
    },
    { t: "h3", text: "13. How is retrieval used in an agent?" },
    {
      t: "p",
      text: "As a tool. Instead of retrieving once before the model answers, the agent decides when to search, reads the results, and can search again with a better query.",
    },

    { t: "h2", text: "Multi-agent systems" },
    { t: "h3", text: "14. When does a multi-agent design make sense?" },
    {
      t: "p",
      text: "When subtasks are independent enough to run in parallel, or need separate context so one does not crowd out another. It costs more tokens and adds coordination failures, so a single agent is the default.",
    },
    { t: "h3", text: "15. What is the orchestrator-workers pattern?" },
    {
      t: "p",
      text: "A lead model breaks the task into subtasks at run time, hands each to a worker model, and combines the results. It differs from parallelization in that the subtasks are not known in advance.[^3]",
    },
    { t: "h3", text: "16. How do agents hand work to each other?" },
    {
      t: "p",
      text: "Through a written brief. The receiving agent sees only what it is given, so the handoff must state the goal, what has been tried and what the output should look like.",
    },

    { t: "h2", text: "Evaluation and reliability" },
    { t: "h3", text: "17. How do you evaluate an agent?" },
    {
      t: "p",
      text: "On outcomes first: did the task end in the right state? Then on the path: number of steps, tool errors, cost and time. Build a fixed set of tasks with known good outcomes and rerun it on every change.",
    },
    { t: "h3", text: "18. Why do agents fail on long tasks?" },
    {
      t: "p",
      text: "Errors compound. If each step is right 95% of the time, a 20-step task finishes cleanly about 36% of the time (0.95 to the power of 20). Checkpoints, verification steps and shorter tasks are the fixes.",
    },
    { t: "h3", text: "19. How do you stop an agent looping forever?" },
    {
      t: "p",
      text: "Set hard limits on steps, time and spend in code, detect repeated identical calls, and give the model a way to stop and report that it is stuck.",
    },
    { t: "h3", text: "20. How do you debug an agent?" },
    {
      t: "p",
      text: "Log every model input, tool call and result as a trace, then read the trace of a failing run from the first wrong step. The cause is often missing context or an unclear tool.",
    },

    { t: "h2", text: "Safety" },
    { t: "h3", text: "21. What is prompt injection?" },
    {
      t: "p",
      text: "Text in something the agent reads, such as a web page or an email, that is written to look like an instruction. The defence is to treat tool output as data, limit what the agent can do, and require approval for actions that cannot be undone.",
    },
    { t: "h3", text: "22. What does human in the loop mean here?" },
    {
      t: "p",
      text: "A person approves certain actions before they run, such as sending money, deleting data or emailing a customer. Decide the list by how reversible the action is.",
    },
    { t: "h3", text: "23. What is least privilege for an agent?" },
    {
      t: "p",
      text: "Give it only the tools and credentials the task needs, scoped as narrowly as possible. An agent that only reads cannot delete.",
    },

    { t: "h2", text: "A design question to practice" },
    { t: "h3", text: "24. Design an agent that handles customer refund requests" },
    {
      t: "p",
      text: "A strong answer covers, in order: whether this needs an agent at all, the tools (order lookup, policy lookup, refund), which actions need approval, how you would evaluate it, and what happens when it is unsure.",
    },
    {
      t: "talk",
      lines: [
        { who: "y", text: "I'd build an agent with access to the orders database and the payments API." },
        { who: "i", text: "Why an agent? What part of this can't a fixed workflow do?" },
      ],
      caption:
        "Have a reason ready, or say that you would start with a workflow.",
    },
    {
      t: "p",
      text: "For the wider set of model questions, see [gen AI interview questions](/questions/gen-ai-interview-questions). To rehearse system design answers aloud, try a [voice mock interview](/voice-mock-interview).",
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        {
          q: "What should a fresher prepare for agentic AI interviews?",
          a: "Questions 1 to 10 and one small project. Build an agent with two or three tools, and be able to explain one thing that went wrong and how you fixed it.",
        },
        {
          q: "Do I need to know a specific framework?",
          a: "Know one well enough to explain what it does for you, and be able to describe the same loop without it. Interviewers ask about concepts more often than about a library's API.",
        },
        {
          q: "Are these questions the same as generative AI questions?",
          a: "They overlap. Generative AI questions cover the model itself: transformers, RAG and fine-tuning. Agentic questions cover what you build around the model.",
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
      by: "Gartner (25 June 2025)",
      title: "Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027",
      url: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027",
      note: "Analyst forecast, not a measurement.",
    },
    {
      by: "Anthropic (December 2024)",
      title: "Building effective agents",
      url: "https://www.anthropic.com/engineering/building-effective-agents",
    },
    {
      by: "Yao and colleagues (2022), published at ICLR 2023",
      title: "ReAct: Synergizing Reasoning and Acting in Language Models",
      url: "https://arxiv.org/abs/2210.03629",
      note: "Peer-reviewed.",
    },
    {
      by: "Anthropic (25 November 2024)",
      title: "Introducing the Model Context Protocol",
      url: "https://www.anthropic.com/news/model-context-protocol",
    },
  ],
};

export default page;
