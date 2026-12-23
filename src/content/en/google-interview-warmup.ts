import type { PageContent } from "../types";

const page: PageContent = {
  title: "Google Interview Warmup Alternative After the Shutdown",
  description:
    "Google retired Interview Warmup in April 2026. Here is what it did, where it was better, and a free way to keep practicing interview answers out loud.",
  h1: "Google Interview Warmup alternative",
  lead: "Google retired Interview Warmup in April 2026. If you used it to rehearse interview answers out loud, this page covers what it did, what it did better than we do, and how to keep practicing for free.",
  closing: "No sign-up is needed for the first round. It takes about ten minutes.",
  blocks: [
    { t: "h2", text: "What happened to Interview Warmup" },
    {
      t: "p",
      text: "Interview Warmup launched in 2022 as part of Grow with Google. It was free, ran in the browser and needed no login. Google closed it in April 2026 without much of an announcement, and its address has since redirected to an article of interview tips.",
    },
    {
      t: "p",
      text: "You picked a field, it showed you a question, and you answered by speaking or typing. It transcribed the answer and pointed out patterns: the job-related terms you used, the words you repeated most, and the talking points you covered. It did not score you, and it did not ask a second question about your answer.",
    },

    { t: "h2", text: "Interview Warmup and {brand} side by side" },
    {
      t: "table",
      head: ["", "Interview Warmup", "{brand}"],
      rows: [
        ["Status", "Retired in April 2026", "Available"],
        [
          "Price",
          "Free, with no limits",
          "Free daily allowance. {price} for 30 days removes the limit",
        ],
        ["Account", "None needed", "None needed to start"],
        ["How you answer", "Speaking or typing", "Speaking"],
        [
          "Where questions come from",
          "A fixed set for each field",
          "Your resume, the job post and the role you enter",
        ],
        ["Follow-up questions", "No", "Yes, based on what you said"],
        [
          "Feedback",
          "Patterns in your transcript: job-related terms, words you repeated, talking points",
          "A quote from each answer, what was missing, and a stronger version",
        ],
        ["Delivery", "Not measured", "Pace, filler words, pauses and time to start"],
        [
          "Interviewer",
          "Questions shown on screen",
          "A voice, in three styles from friendly to tough",
        ],
      ],
    },
    {
      t: "p",
      text: "The Interview Warmup column describes the tool as it was before it closed. Checked on 16 December 2026.",
    },

    { t: "h2", text: "Where Interview Warmup was better" },
    {
      t: "ul",
      items: [
        "It had no usage limit and nothing to pay for, ever.",
        "You could type. That suited people practicing in a shared room or at work.",
        "It was calm. With no follow-up questions and no score, it was an easy first step for someone who had never practiced aloud.",
        "Its question sets matched the Google Career Certificate fields, which helped people finishing one of those courses.",
      ],
    },

    { t: "h2", text: "What you get here that it did not have" },
    {
      t: "p",
      text: "The main difference is the follow-up. Interview Warmup moved on after each answer. A real interviewer does not, and neither does this one: give a vague answer and the next question asks for the detail you left out.",
    },
    {
      t: "p",
      text: "The questions also come from your own material. Add your resume and the job post, and the interviewer asks about the work you listed. The [resume-based mock interview](/ai-mock-interview-from-resume) page shows an example.",
    },
    {
      t: "p",
      text: "The report goes further than word patterns. It quotes each answer, says what was missing, and measures how you spoke. See [what gets measured](/voice-mock-interview) in a spoken round.",
    },

    { t: "h2", text: "Moving over from Interview Warmup" },
    {
      t: "ol",
      items: [
        "Open the app and choose a mock interview. You do not need an account to begin.",
        "Enter the role. If you used Warmup's general questions, start with the Friendly interviewer and the three-question round, which is the closest to what you are used to.",
        "Allow the microphone and answer out loud.",
        "Read the report, then redo your weakest answer.",
      ],
    },

    { t: "h2", text: "When something else fits better" },
    {
      t: "p",
      text: "If you want to type your answers, use a general chat assistant and ask it to interview you. If you want a person on the other side, peer practice sites pair you with another candidate. This tool is for people who want to speak, be pushed on their answers, and see the result written down.",
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        {
          q: "Is Google Interview Warmup coming back?",
          a: "Google has not said so. The tool's old address has led to a general article of interview tips since the shutdown.",
        },
        {
          q: "Was Interview Warmup free?",
          a: "Yes. It was free, ran in the browser and did not ask you to sign in.",
        },
        {
          q: "What did Google suggest instead?",
          a: "Coverage of the shutdown says Google pointed people to Gemini. Gemini can ask you interview questions if you prompt it, but you have to set up the practice yourself each time.",
        },
        {
          q: "Is {brand} free like Interview Warmup was?",
          a: "It has a free daily allowance that covers full mock interviews and resets every day. Interview Warmup had no limit at all, so on price alone it was the better deal.",
        },
        {
          q: "Can I type my answers?",
          a: "No. Answers here are spoken. If typing is what you liked about Interview Warmup, a general chat assistant is the closer replacement.",
        },
      ],
    },
  ],
};

export default page;
