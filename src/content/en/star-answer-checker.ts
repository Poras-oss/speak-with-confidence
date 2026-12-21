import type { PageContent } from "../types";

const page: PageContent = {
  title: "STAR Answer Checker: Free, No Sign-Up",
  description:
    "Paste an interview answer and see whether it has a situation, task, action and result, how much of it is action, and how long it takes to say. Free, in your browser.",
  h1: "STAR answer checker",
  lead: "Paste an interview answer written in English. The checker marks which sentences read as situation, task, action and result, shows how much of the answer is action, and estimates how long it takes to say. It is free and needs no account.",
  closing:
    "The checker reads structure. A mock interview tests whether the answer holds up to a follow-up question.",
  blocks: [
    { t: "tool", id: "star-checker" },

    { t: "h2", text: "How to use it" },
    {
      t: "ol",
      items: [
        "Write your answer to one behavioral question, such as \"tell me about a time you failed\".",
        "Paste it in. Each sentence is labelled with the part it most resembles.",
        "Fix what the checklist flags, then check again.",
        "Say the final version aloud and time yourself.",
      ],
    },

    { t: "h2", text: "What it checks" },
    {
      t: "table",
      head: ["Check", "What passes"],
      rows: [
        ["All four parts", "At least one sentence each of situation, task, action and result."],
        ["Action share", "Half or more of the words are in action sentences."],
        ["A number in the result", "The result contains a figure: a percentage, an amount or a time."],
        ["\"I\" over \"we\"", "You say \"I\" at least as often as \"we\"."],
        ["Length", "Between 150 and 300 words, which is one to two minutes spoken."],
      ],
    },
    {
      t: "p",
      text: "The targets follow the usual guidance for STAR answers, explained in the [STAR method guide](/guides/star-method).",
    },

    { t: "h2", text: "What it cannot do" },
    {
      t: "p",
      text: "The checker works by matching words and phrases. It does not understand your answer and cannot tell whether the story is a good one, whether the result is impressive, or whether it answers the question you were asked. A sentence can be labelled wrongly, especially one that mixes two parts. Treat the labels as a prompt to reread, and trust your own reading where you disagree.",
    },
    {
      t: "p",
      text: "For feedback on content, a [voice mock interview](/voice-mock-interview) asks the question, follows up on your answer and writes a report that quotes what you said.",
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        { q: "Is it free?", a: "Yes. There is no account and no limit." },
        {
          q: "Where does my answer go?",
          a: "Nowhere. The check runs in your browser and this page does not upload what you paste.",
        },
        {
          q: "Does it work in other languages?",
          a: "No. It recognises English words and phrases only.",
        },
        {
          q: "Which questions should I test it with?",
          a: "Any question about a past event. There is a list of 30 in the [behavioral interview questions](/guides/behavioral-interview-questions) guide.",
        },
      ],
    },
  ],
};

export default page;
