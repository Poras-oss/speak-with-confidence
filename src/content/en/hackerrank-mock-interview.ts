import type { PageContent } from "../types";

const page: PageContent = {
  title: "HackerRank Mock Interview Alternative for Spoken Practice",
  description:
    "HackerRank's AI mock interviews give you two free rounds, then charge credits. Here is what they cover, where they beat {brand}, and a free way to practice answers out loud.",
  h1: "HackerRank mock interview alternative",
  lead: "HackerRank's AI mock interviews are built around a code editor. You get one free coding round and one free technical screen, and after that each interview costs a credit. {brand} has no editor. It is a spoken interviewer for behavioral, HR and resume questions, with a free allowance that resets every day. This page compares the two and says when HackerRank is the better pick.",
  closing: "The first round is free and needs no account. It takes about ten minutes.",
  blocks: [
    { t: "h2", text: "What HackerRank's mock interviews are" },
    {
      t: "p",
      text: "They sit inside HackerRank Community, under the Prepare tab, and you need to log in to use them.[^1] HackerRank lists seven kinds of round: Technical Screen, Coding, System Design, AI Fluency, Behavioral, Frontend with React and Backend with Node.js. Each runs 30 or 60 minutes.[^2]",
    },
    {
      t: "p",
      text: "In a coding round you write in an editor that looks like VS Code, and you can type to the interviewer or record your voice.[^3] The behavioral round and the technical screen use a voice interviewer and ask for your camera and microphone.[^4] In both kinds of round the interviewer asks follow-up questions about what you said or wrote.",
    },

    { t: "h2", text: "HackerRank and {brand} side by side" },
    {
      t: "table",
      head: ["", "HackerRank mock interviews", "{brand}"],
      rows: [
        [
          "Best for",
          "Coding, system design and framework rounds",
          "Behavioral, HR and resume questions, answered out loud",
        ],
        ["Code editor", "Yes, with run and test", "No"],
        ["How you answer", "Code plus chat or voice, depending on the round", "Speaking"],
        [
          "Free use",
          "One coding round and one technical screen, once each",
          "A daily allowance that resets every day",
        ],
        [
          "Paying",
          "Credits, one per interview, or a monthly plan",
          "{price} for 30 days. It does not renew by itself",
        ],
        ["Account", "Required", "None needed to start"],
        [
          "Questions from the job post",
          "Yes, in a Technical Screen with a custom role",
          "Yes",
        ],
        ["Questions from your resume", "Not mentioned in its help pages", "Yes"],
        ["Follow-up questions", "Yes", "Yes"],
        [
          "Report",
          "Coding: code quality, problem solving, communication. Voice rounds: a fit rating, a recording and a transcript",
          "A quote from each answer, what was missing, a stronger version, and pace, filler words and pauses",
        ],
        ["Camera", "Requested for voice rounds", "Not used"],
      ],
    },
    {
      t: "p",
      text: "The HackerRank column comes from its own mock interview page and help articles.[^1][^2][^3][^4] HackerRank shows credit and plan prices inside the app, so they are not listed here. Checked on 28 December 2026.",
    },

    { t: "h2", text: "Where HackerRank is better" },
    {
      t: "ul",
      items: [
        "You write and run real code. If your next interview is a live coding round, practice in an editor, and {brand} does not have one.",
        "It has system design, React and Node.js rounds, with a live preview for the front-end and back-end ones.",
        "A coding round ends with 15 minutes to ask the interviewer about your solution.[^3]",
        "Voice rounds give you a recording with a transcript that follows along, so you can watch yourself answer.",
      ],
    },

    { t: "h2", text: "What you get here that HackerRank does not have" },
    {
      t: "p",
      text: "You can practice every day without paying. HackerRank's two free rounds can each be taken once.[^1] Here the free allowance covers full mock interviews and comes back the next day.",
    },
    {
      t: "p",
      text: "The questions come from your own resume. Add it with the job post and the interviewer asks about the projects and jobs you listed. The [resume-based mock interview](/ai-mock-interview-from-resume) page shows an example.",
    },
    {
      t: "p",
      text: "The report measures how you spoke as well as what you said: pace, filler words, pauses and how long you took to start. See [what a voice mock interview measures](/voice-mock-interview). You can also start without an account or a camera.",
    },

    { t: "h2", text: "Using both" },
    {
      t: "p",
      text: "Most software interviews have a coding part and a talking part, and the two tools cover different halves. Use HackerRank's free coding round for the first. Use {brand} for the recruiter screen, the behavioral round and the \"walk me through your resume\" questions, starting with [tell me about yourself](/guides/tell-me-about-yourself).",
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        {
          q: "Are HackerRank mock interviews free?",
          a: "Two are. HackerRank's help page says you can take one Software Engineer coding mock and one Technical Screen mock for free, once each. After that you buy credits, and one credit pays for one interview.",
        },
        {
          q: "Does HackerRank have behavioral mock interviews?",
          a: "Yes. It has a 30 minute behavioral round with a voice interviewer that asks follow-up questions.",
        },
        {
          q: "Can I practice coding on {brand}?",
          a: "No. {brand} has no code editor. It asks technical questions you answer by speaking, which suits explaining your work and your decisions. For writing code under time pressure, HackerRank is the better tool.",
        },
        {
          q: "Do I need an account to try {brand}?",
          a: "No. You can run the first round without signing up. HackerRank asks you to log in first.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "HackerRank Community help (2026)",
      title: "AI mock interviews: getting started",
      url: "https://hackerrank-community-knowledge-base.help.usepylon.com/articles/8988753946",
    },
    {
      by: "HackerRank (2026)",
      title: "AI-Powered Mock Interviews",
      url: "https://www.hackerrank.com/mock-interviews",
    },
    {
      by: "HackerRank help (2026)",
      title: "Coding mock interview",
      url: "https://help.hackerrank.com/articles/6795045456-coding-mock-interview",
    },
    {
      by: "HackerRank help (2026)",
      title: "Behavioural mock interview",
      url: "https://help.hackerrank.com/articles/5174727491-behavioural-mock-interview",
    },
  ],
};

export default page;
