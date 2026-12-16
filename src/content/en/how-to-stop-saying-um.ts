import type { PageContent } from "../types";

const page: PageContent = {
  title: "How to Stop Saying Um in Interviews and Presentations",
  description:
    "Seven steps to cut um and uh from your speech, starting with a count of how often you say them. Based on published research and communication data.",
  h1: "How to stop saying um",
  lead: "Replace the um with a silent pause. Count how often you say it, find the moments it appears, and practice leaving a gap there. Data from Quantified Communications puts the average speaker at about five fillers a minute and the optimum at about one.",
  closing:
    "The report from a mock interview shows your fillers per minute and which answers had the most.",
  blocks: [
    { t: "h2", text: "What you are aiming for" },
    {
      t: "p",
      text: "You do not need zero. Quantified Communications, a company that analyses recorded speech, reports that the average speaker uses about five fillers a minute, while the optimum is about one. The same analysis found the average speaker pauses only 3.5 times a minute, which is too few.[^1] Fewer fillers and more pauses are the same change seen from two sides.",
    },
    {
      t: "p",
      text: "It is worth the effort before an interview. In an experiment with unscripted speech, filled pauses lowered listeners' ratings of how ready and how certain the speaker was.[^4]",
    },

    { t: "h2", text: "Seven steps" },

    { t: "h3", text: "1. Count them" },
    {
      t: "p",
      text: "You cannot hear your own fillers while you speak. Record a one-minute answer and count, or paste the transcript into the [filler word counter](/tools/filler-word-counter). Toastmasters clubs do this at every meeting: one member, the Ah-Counter, notes each speaker's filler sounds and words and reports back at the end.[^3]",
    },

    { t: "h3", text: "2. Find where they fall" },
    {
      t: "p",
      text: "Fillers are not spread evenly. Clark and Fox Tree's analysis of recorded conversation describes um as announcing a longer delay, the kind that comes when a speaker is planning a new thought.[^2] In practice that means the start of an answer and the joins between points. Mark those places in your transcript.",
    },

    { t: "h3", text: "3. Pair the filler with a small action" },
    {
      t: "p",
      text: "Zandan's advice is to tie each filler to a physical action, such as tapping your leg, every time you catch yourself.[^1] The tap makes an unconscious habit noticeable. Do this for a few days of ordinary conversation before you try to change anything.",
    },

    { t: "h3", text: "4. Put a pause where the um was" },
    {
      t: "p",
      text: "Once you can feel the filler coming, close your mouth and say nothing. A pause of up to five seconds is unlikely to bother listeners.[^1] One second is usually enough to find the next word.",
    },

    { t: "h3", text: "5. Decide your first sentence before you speak" },
    {
      t: "p",
      text: `Many answers begin "so, um" because the speaker started talking before choosing a direction. Take a breath after the question, pick the first sentence, then begin. In an interview, repeating part of the question back ("The project I'm proudest of is...") gives you that second.`,
    },

    { t: "h3", text: "6. Ask someone to signal" },
    {
      t: "p",
      text: "Have a friend clap or snap their fingers each time you use a filler while you answer a practice question.[^1] It is uncomfortable, and it works quickly for the same reason.",
    },

    { t: "h3", text: "7. Rehearse the answers you will give" },
    {
      t: "p",
      text: "Speakers are more disfluent when the task is harder,[^6] and an answer you have never said aloud is harder than one you have said five times. For a presentation, Zandan's rule is one hour of practice for each minute of speaking.[^1] For an interview, say your answers to the ten most likely questions aloud until the first sentence of each comes without thought.",
    },

    { t: "h2", text: "In an interview" },
    {
      t: "ul",
      items: [
        "Pause after the question. A second of silence there is normal.",
        "Slow your first sentence. Speed is what pushes the mouth ahead of the thought.",
        `If you lose the thread, stop, and say "let me put that another way". It is cleaner than three fillers in a row.`,
        `Prepare the questions that are asked nearly every time, starting with ["tell me about yourself"](/guides/tell-me-about-yourself).`,
      ],
    },

    { t: "h2", text: "In a presentation" },
    {
      t: "p",
      text: "Fillers gather at slide changes. Write a linking sentence for each transition and learn those sentences even if you improvise the rest. Look at one person while you finish a sentence, then pause as you move your eyes to the next.",
    },

    { t: "h2", text: "When um is fine" },
    {
      t: "p",
      text: "A later Harvard Business Review article makes the case that fillers are useful in some situations.[^5] For more on what the research says, see the guide to [filler words](/guides/filler-words).",
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        {
          q: "Why do I say um so much?",
          a: "Um appears when you start speaking before you have decided what to say. It holds your turn while you plan. Nerves make it worse because you speak faster and leave yourself less time to think.",
        },
        {
          q: "How long does it take to stop?",
          a: "There is no published figure. The habit is unconscious, so the first gain comes from hearing it, which a single recorded answer can do. Reducing it takes repeated practice on the same answers.",
        },
        {
          q: "Should I get rid of every um?",
          a: "No. The Harvard Business Review article that popularised the one-per-minute target also says a few fillers can make a speaker more relatable. Aim to cut the ones at the start of sentences.",
        },
        {
          q: "Is a pause really better than um?",
          a: "According to the same article, a pause of up to five seconds is unlikely to bother an audience. To the speaker it feels far longer than it sounds.",
        },
        {
          q: `Does this work for "like" and "you know" too?`,
          a: "Yes. The method is the same: notice the word, then leave a silence where it would go.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Noah Zandan, Harvard Business Review (2018)",
      title: 'How to stop saying "um," "ah," and "you know"',
      url: "https://hbr.org/2018/08/how-to-stop-saying-um-ah-and-you-know",
      note: "Figures come from Quantified Communications, a speech analytics company, and are not peer-reviewed.",
    },
    {
      by: "Clark and Fox Tree (2002), Cognition 84",
      title: "Using uh and um in spontaneous speaking",
      url: "https://gwern.net/doc/psychology/linguistics/2002-clark-2.pdf",
      note: "Peer-reviewed.",
    },
    {
      by: "Toastmasters International",
      title: "Ah-Counter",
      url: "https://www.toastmasters.org/membership/club-meeting-roles/ah-counter",
    },
    {
      by: "University of California eScholarship",
      title: "Filled pauses and perceived speaker readiness and certainty",
      url: "https://escholarship.org/uc/item/8579j2fh",
    },
    {
      by: "Harvard Business Review (2019)",
      title: 'Why filler words like "um" and "ah" are actually useful',
      url: "https://hbr.org/2019/08/why-filler-words-like-um-and-ah-are-actually-useful",
    },
    {
      by: "Bortfeld, Leon, Bloom, Schober and Brennan (2001), Language and Speech 44(2)",
      title:
        "Disfluency rates in conversation: effects of age, relationship, topic, role, and gender",
      url: "https://researchconnect.stonybrook.edu/en/publications/disfluency-rates-in-conversation-effects-of-age-relationship-topi/",
      note: "Peer-reviewed.",
    },
  ],
};

export default page;
