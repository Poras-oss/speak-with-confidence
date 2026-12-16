import type { PageContent } from "../types";

const page: PageContent = {
  title: "Voice Mock Interview: Practice Speaking Your Answers",
  description:
    "A mock interview you speak instead of type. The interviewer talks, listens, and asks follow-ups. The report shows your pace, filler words and pauses next to the transcript.",
  h1: "Voice mock interview: say your answers out loud",
  lead: "A voice mock interview is a practice interview you speak instead of type. Here the interviewer talks, listens to your answer, and asks a follow-up based on what you said. The report shows your pace, filler words and pauses next to the transcript.",
  blocks: [
    { t: "h2", text: "What happens in a round" },
    {
      t: "ol",
      items: [
        "You enter the role, and add your resume and the job post if you have them.",
        "The interviewer asks the first question aloud.",
        "You answer into your microphone. There is nothing to press between turns: it hears when you stop.",
        "It follows up on your answer or moves to the next planned question. A round is 3, 5 or 7 planned questions.",
        "The report is ready when the round ends.",
      ],
    },

    { t: "h2", text: "What speaking shows that typing hides" },
    {
      t: "p",
      text: "A typed answer can be edited until it reads well. A spoken one comes out once, at the speed you happen to talk when you are nervous.",
    },
    {
      t: "p",
      text: 'Pace is the first thing typing hides. It is common to speed up under pressure without noticing, and a transcript with timing shows it. Filler words are the second, since nobody types "um". The [filler word counter](/tools/filler-word-counter) will count them in any transcript. Speaking also shows how you start: how long you take to begin, and whether your first sentence answers the question or circles it.',
    },
    {
      t: "p",
      text: "An answer you have said aloud once is also easier to say a second time. Reading model answers does not give you that.",
    },

    { t: "h2", text: "What gets measured" },
    {
      t: "p",
      text: "These come from the timing of the recording, so they are the same every time:",
    },
    {
      t: "table",
      head: ["Measure", "What it is"],
      rows: [
        ["Pace", "Words per minute while you are talking, for each answer and overall."],
        ["Filler words", "A count for each answer, and fillers per minute across the round."],
        ["Hesitations", "Pauses of 1.5 seconds or longer in the middle of an answer."],
        ["Start delay", "How long you took to begin after the question ended."],
        [
          "Clarity",
          "How sure the speech recogniser was of your words. A low score on one answer usually means mumbling or background noise.",
        ],
      ],
    },
    {
      t: "p",
      text: "The written feedback sits on top of these. For each answer it quotes what you said, says what was missing, and gives a stronger version using your own facts.",
    },

    { t: "h2", text: "Three interviewers" },
    { t: "p", text: "The same vague answer gets a different response from each of them." },
    {
      t: "ul",
      items: [
        "Friendly. Warm and patient. Good for a first run or to settle nerves.",
        "Neutral. Professional and even. Closest to a typical real interview.",
        "Tough. Skeptical and fast. Interrupts rambling and challenges claims.",
      ],
    },

    { t: "h2", text: "Getting more out of each round" },
    {
      t: "ul",
      items: [
        "Stand up, or sit the way you will in the real interview.",
        "Redo one weak answer straight away instead of starting a new round. The second attempt is where the improvement shows.",
        'When you catch yourself about to say "um", stop and say nothing. A one-second pause sounds fine to the listener.',
        "Use your real resume. The [resume-based mock interview](/ai-mock-interview-from-resume) asks about the work you listed.",
      ],
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        {
          q: "What do I need?",
          a: "A microphone and a current desktop browser. Chrome or Edge work best. Headphones help, because they stop the interviewer's voice from being picked up as yours.",
        },
        {
          q: "Will the interviewer interrupt me?",
          a: "The Tough interviewer cuts in when an answer rambles. The Friendly and Neutral ones wait for you to finish.",
        },
        { q: "Which languages does it understand?", a: "English, Hindi, Japanese, Korean, Portuguese, Spanish, German and French. The interviewer speaks its questions aloud in English. In the other languages the questions appear as text and you answer aloud." },
        {
          q: "Who hears my recordings?",
          a: "Your speech is sent for transcription, and the text is sent to the AI model to write replies and the report. The recordings you can replay stay in your browser's memory and are gone when you close the tab.",
        },
        {
          q: "I get very nervous speaking. Where should I start?",
          a: "Pick the Friendly interviewer and the short round of three questions. If that is still too much, the app has a sixty-second topic exercise with no interviewer at all.",
        },
      ],
    },
  ],
};

export default page;
