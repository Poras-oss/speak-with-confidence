import type { PageContent } from "../types";

const page: PageContent = {
  title: "AI Mock Interview From Your Resume: Free Practice",
  description:
    "Upload your resume and paste the job post. The AI interviewer asks about the work you listed, follows up on your spoken answers, and writes a report that quotes what you said.",
  h1: "A mock interview built from your resume",
  lead: "Upload your resume and paste the job post. The interviewer asks about the work you listed, you answer out loud, and it follows up on what you say. The report afterwards quotes your own words back to you.",
  blocks: [
    { t: "h2", text: "How it works" },
    {
      t: "ol",
      items: [
        "Add your resume as a PDF or a text file. The file is read in your browser.",
        "Enter the role you are applying for and paste the job description. Before the first question, the interviewer drafts a short plan from the resume and the job post together.",
        "Choose a length and an interviewer. A round has 3, 5 or 7 planned questions, which takes about 10, 15 or 25 minutes. Follow-up questions come on top of those.",
        "Answer out loud. When the round ends you get a report for each answer.",
      ],
    },

    { t: "h2", text: "What a resume question sounds like" },
    {
      t: "p",
      text: `Suppose your resume says: "Reduced API response time by 40% by adding Redis caching." A question list would ask you to describe a technical challenge. An interviewer who has read your resume asks about that line.`,
    },
    {
      t: "talk",
      lines: [
        {
          who: "i",
          text: "You wrote that you cut API response time by 40 percent with Redis. What was slow before you started?",
        },
        {
          who: "y",
          text: "We improved the pipeline a lot. The team added caching and it got faster.",
        },
        {
          who: "i",
          text: "That's the team's result. I asked about yours. What did you change, and how do you know it worked?",
        },
      ],
      caption:
        "An example with the Tough interviewer. The Friendly one asks for the same detail more gently.",
    },
    {
      t: "p",
      text: "The second question is the one that catches people. It only exists because the first answer was vague, so you cannot prepare for it by memorising a script.",
    },

    { t: "h2", text: "Why practice against your own resume" },
    {
      t: "p",
      text: `Every line on a resume is a claim, and a real interviewer can ask you to back up any of them. Most people have written "led", "improved" or "owned" about something they would struggle to explain for two minutes. It is better to find those lines here than in the interview.`,
    },
    {
      t: "p",
      text: "The job post matters as much. If the role asks for experience your resume barely shows, expect a question on that gap. Pasting the job description is how the interviewer finds it.",
    },

    { t: "h2", text: "What the report gives you" },
    {
      t: "ul",
      items: [
        "For each answer: a quote of what you said, what was missing from it, and a stronger version built from the facts you gave.",
        "Numbers measured from the recording: speaking pace in words per minute, filler words, long pauses, and how long you took to begin each answer.",
        "Two or three short drills aimed at what went wrong, each 60 to 90 seconds.",
      ],
    },
    {
      t: "p",
      text: "Because each point is tied to a quote, you can check the feedback against what you said and disagree with it where it is wrong.",
    },

    { t: "h2", text: "Get your resume ready first" },
    {
      t: "p",
      text: "For each line you expect to be asked about, have three things ready to say out loud:",
    },
    {
      t: "ul",
      items: [
        "One number, and how it was measured.",
        "The part you did yourself, separate from what the team did.",
        "What you would do differently now.",
      ],
    },
    {
      t: "p",
      text: "If the interview is spoken, the practice should be too. The [voice mock interview](/voice-mock-interview) page explains what changes when you answer aloud.",
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        {
          q: "Which resume formats work?",
          a: "PDF, plain text and Markdown. For a PDF, the first six pages are read. A scanned resume that is only an image has no text to read, so export it from your editor instead.",
        },
        {
          q: "Can I practice without a resume?",
          a: "Yes. Enter the role and the interviewer will plan questions from that and from the job post if you paste one. The questions are more specific to you once a resume is added.",
        },
        {
          q: "What happens to my resume?",
          a: "The file is read in your browser and the text is kept in your browser's storage so you do not have to upload it again. The text is sent to the AI model so it can write your questions. You can remove it from the setup screen at any time.",
        },
        {
          q: "Is it free?",
          a: "There is a free daily allowance that resets every day and covers full mock interviews. Premium is {price} for 30 days, paid once, and removes the daily limit.",
        },
        {
          q: "Does it work for non-technical roles?",
          a: "Yes. The questions come from your resume and the job post, so a sales, design or operations resume gets questions about that work.",
        },
      ],
    },
  ],
};

export default page;
