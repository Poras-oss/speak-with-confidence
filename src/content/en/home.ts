import type { PageContent } from "../types";

// English: supplies the title and description of "/", which renders the landing
// page component. Other languages render this content as their home page.
const page: PageContent = {
  title: "Free AI Mock Interview Practice, Out Loud",
  description:
    "Practice job interviews out loud with an AI interviewer. It asks questions from your resume and the job post, follows up on your answers, and shows you what to say better.",
  h1: "Practice job interviews out loud with an AI interviewer",
  lead: "Speak your answers to an AI interviewer that asks real follow-up questions. It builds the questions from your resume and the job post, and the report afterwards quotes what you said and shows what to say better.",
  blocks: [
    { t: "h2", text: "How it works" },
    {
      t: "ol",
      items: [
        "Enter the role you want. Add your resume and paste the job post if you have them.",
        "Choose an interviewer: Friendly, Neutral or Tough. Choose 3, 5 or 7 questions.",
        "Answer out loud. The interviewer listens and follows up on what you say.",
        "Read the report. It is ready as soon as the round ends.",
      ],
    },
    {
      t: "p",
      text: "See how a [voice mock interview](/voice-mock-interview) runs, or how the interviewer uses [your resume](/ai-mock-interview-from-resume).",
    },

    { t: "h2", text: "What the report shows" },
    {
      t: "ul",
      items: [
        "For each answer: a quote of what you said, what was missing, and a stronger version built from your own facts.",
        "Your speaking pace in words per minute, your filler words, your long pauses and how long you took to start each answer.",
        "Two or three short drills aimed at what went wrong.",
      ],
    },

    { t: "h2", text: "What you can practice" },
    {
      t: "table",
      head: ["Situation", "What you get"],
      rows: [
        ["A job interview", "A full round with follow-ups and an answer-by-answer report."],
        ["Everyday small talk", "A relaxed chat, with notes on grammar, word choice and pace."],
        ["Pitching an idea", "A skeptical listener who raises objections as you go."],
        ["Being put on the spot", "A random topic and sixty seconds. The easiest place to begin."],
        ["Explaining your work", "Code reviews, system design and debugging, talked through aloud."],
        ["Telling a story", "A prompt and ninety seconds to hold someone's attention."],
      ],
    },

    { t: "h2", text: "Pricing" },
    {
      t: "table",
      head: ["Plan", "Price", "What is included"],
      rows: [
        [
          "Free",
          "{free}",
          "Every practice mode and the full report, with a daily allowance that resets every day.",
        ],
        [
          "Premium",
          "{price} for 30 days",
          "No daily limit. You pay once, and it does not renew by itself.",
        ],
      ],
    },

    { t: "h2", text: "Guides and free tools" },
    {
      t: "ul",
      items: [
        '[How to answer "tell me about yourself"](/guides/tell-me-about-yourself)',
        "[HR interview questions and answers](/guides/hr-interview-questions)",
        "[Mock interview questions to practice](/guides/mock-interview-questions)",
        "[What a mock interview is](/guides/what-is-a-mock-interview)",
        "[Filler words: meaning and list](/guides/filler-words)",
        "[How to stop saying um](/guides/how-to-stop-saying-um)",
        "[Free filler word counter](/tools/filler-word-counter)",
        "[Google Interview Warmup alternative](/alternatives/google-interview-warmup)",
      ],
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        {
          q: "What do I need to get started?",
          a: "A microphone and a current desktop browser. Chrome or Edge work best. Headphones help, because they stop the interviewer's voice from being picked up as yours.",
        },
        {
          q: "I get really anxious. Is this going to be brutal?",
          a: "Only if you ask for it. The Friendly interviewer is patient and gives you room to think. You can also skip interviews and begin with a one-minute topic or a relaxed conversation.",
        },
        {
          q: "Where do the questions come from?",
          a: "From the role you enter, the job description you paste and the resume you upload. The interviewer drafts a short plan from those, then follows up on whatever you actually say.",
        },
        {
          q: "Who hears my recordings?",
          a: "Your speech is sent for transcription, and the text is sent to the AI model to write replies and the report. The recordings you can replay stay in your browser's memory and are gone when you close the tab.",
        },
      ],
    },
  ],
};

export default page;
