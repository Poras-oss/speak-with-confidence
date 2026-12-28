import type { PageContent } from "../types";

const page: PageContent = {
  title: "Pramp Alternative: Practice Without Waiting for a Partner",
  description:
    "Pramp sessions moved to Aced Practice in 2024. Here is how peer mock interviews work there, what they cost, where they beat {brand}, and how to practice alone at any hour.",
  h1: "Pramp alternative for mock interviews",
  lead: "Pramp paired you with another candidate, and the two of you interviewed each other. Since July 2024 its sessions have run on Aced Practice, the service that used to be called Exponent. If you want to practice at any hour without booking a partner, {brand} is an AI interviewer you talk to. This page compares the two and says where a human partner is the better choice.",
  closing: "The first round is free and needs no account. It takes about ten minutes.",
  blocks: [
    { t: "h2", text: "What happened to Pramp" },
    {
      t: "p",
      text: "pramp.com still loads, with a banner saying that all new sessions are hosted on Aced Practice as of July 2024.[^1] Aced is the new name of Exponent, the interview prep company that took Pramp over, and Aced's practice page says \"Pramp is now Aced (formerly Exponent)\".[^2] Existing Pramp users can link their old account to an Aced one.",
    },

    { t: "h2", text: "How peer practice works on Aced" },
    {
      t: "p",
      text: "You pick an interview type and a time slot, and Aced matches you with another candidate. The session is a live one-to-one call. One of you interviews the other for about 30 minutes, then you swap, so the whole thing takes roughly an hour. Sessions start at fixed times for each interview type.[^2]",
    },
    {
      t: "p",
      text: "The types are product management, data structures and algorithms, system design, behavioral and finance, with SQL, data science and front-end marked as beta. Coding sessions share an editor. Afterwards the two of you trade notes using a rubric. AI grading and transcripts need a paid membership.[^2]",
    },

    { t: "h2", text: "Pramp on Aced and {brand} side by side" },
    {
      t: "table",
      head: ["", "Pramp (Aced Practice)", "{brand}"],
      rows: [
        ["Who interviews you", "Another candidate", "An AI interviewer with a voice"],
        ["When you can practice", "At fixed start times, once matched", "Any time"],
        ["Session length", "About an hour, half of it as the interviewer", "About ten minutes for a short round"],
        ["Free use", "5 peer mocks a month", "A daily allowance that resets every day"],
        [
          "Paying",
          "Pro $79 a month, or $12 a month billed yearly. Expert $99 a month, or $20 a month billed yearly",
          "{price} for 30 days. It does not renew by itself",
        ],
        ["Account", "Required", "None needed to start"],
        ["Shared code editor", "Yes, for coding, SQL and front-end", "No"],
        [
          "Questions from your resume and the job post",
          "Not part of peer sessions",
          "Yes",
        ],
        [
          "Feedback",
          "Your partner's notes. AI feedback and transcripts on paid plans",
          "A quote from each answer, what was missing, a stronger version, and pace, filler words and pauses",
        ],
      ],
    },
    {
      t: "p",
      text: "The Aced column comes from its practice and pricing pages.[^2][^3] Checked on 28 December 2026.",
    },

    { t: "h2", text: "Where a Pramp session is better" },
    {
      t: "ul",
      items: [
        "A person is on the other side. Nerves in front of a stranger are part of what an interview tests, and an AI does not fully reproduce them.",
        "You spend half the session as the interviewer. Judging someone else's answer teaches you what a weak answer sounds like.",
        "Coding and SQL sessions use a shared editor. {brand} has no editor.",
        "Product management and finance interviews have their own sessions and rubrics.",
      ],
    },

    { t: "h2", text: "What you get here that peer practice does not give" },
    {
      t: "p",
      text: "You can start now. There is no slot to book and no partner to wait for, and a three-question round fits into ten minutes. That makes it practical to repeat one weak answer several times in an evening, which an hour-long paired session does not allow.",
    },
    {
      t: "p",
      text: "The feedback does not depend on who you were matched with. Every round ends with a report that quotes each answer, says what was missing and gives a stronger version. It also measures pace, filler words and pauses, which a peer rarely writes down. See [what a voice mock interview measures](/voice-mock-interview).",
    },
    {
      t: "p",
      text: "The questions are about you. Add your resume and the job post and the interviewer asks about the work you listed, as the [resume-based mock interview](/ai-mock-interview-from-resume) page shows.",
    },

    { t: "h2", text: "Using both" },
    {
      t: "p",
      text: "Practice alone first, then book a peer session. Run a few spoken rounds here until your answers to the common questions hold up, beginning with [tell me about yourself](/guides/tell-me-about-yourself). Then use one of Aced's five free peer mocks to try the same answers on a person.",
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        {
          q: "Is Pramp still free?",
          a: "Peer practice is free up to a limit. Aced's pricing page lists a $0 Basic plan with 5 peer mocks a month. Unlimited peer mocks are on the Pro plan.",
        },
        {
          q: "Is Pramp now Exponent?",
          a: "It was. Pramp's sessions moved to Exponent Practice in July 2024, and Exponent has since renamed itself Aced. The same service is now at aced.io.",
        },
        {
          q: "Does Pramp have an AI interviewer?",
          a: "Aced has one. AI mock interviews are listed on its Expert plan, the most expensive of the three.",
        },
        {
          q: "Can I practice system design or coding on {brand}?",
          a: "You can talk through technical questions, but there is no editor or whiteboard. For coding with a partner in a shared editor, Aced's peer sessions are the better fit.",
        },
      ],
    },
  ],
  sources: [
    { by: "Pramp (2026)", title: "Pramp home page", url: "https://www.pramp.com/" },
    { by: "Aced (2026)", title: "Aced Practice", url: "https://www.aced.io/practice" },
    { by: "Aced (2026)", title: "Aced membership plans", url: "https://www.aced.io/upgrade" },
  ],
};

export default page;
