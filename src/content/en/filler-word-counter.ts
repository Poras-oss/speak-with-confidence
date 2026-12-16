import type { PageContent } from "../types";

const page: PageContent = {
  title: "Filler Word Counter: Free, No Sign-Up",
  description:
    "Paste a transcript or speak into your microphone and count every um, like and you know. Free, runs in your browser, no account needed.",
  h1: "Filler word counter",
  lead: "Paste a transcript, or press Speak and talk. The counter marks every um, uh, like and you know, and tells you how many you used per 100 words. It is free and needs no account.",
  closing:
    "The counter shows how many fillers you used. A mock interview shows which questions bring them out.",
  blocks: [
    { t: "tool", id: "filler-counter" },

    { t: "h2", text: "How to use it" },
    {
      t: "ol",
      items: [
        `Pick an interview question you expect, such as "tell me about yourself", and press Speak. Answer for about a minute, then press Stop.`,
        "Read the marked text. Solid highlights are fillers. Underlined words are ones to check yourself.",
        "Answer the same question again and compare the two counts.",
      ],
    },
    {
      t: "p",
      text: "If you already have a transcript from a meeting recording or a practice session, paste it in.",
    },

    { t: "h2", text: "What counts as a filler word" },
    {
      t: "p",
      text: "A filler is a sound or word that holds your place while you work out what to say next. The counter sorts them into two groups.",
    },
    {
      t: "ul",
      items: [
        "Counted every time: um, uh, er, hmm, you know, I mean, basically, literally and actually.",
        `Marked for you to check: like, so, right, well, just, kind of and sort of. These are ordinary words much of the time. "I like the role" has no filler in it, and "it was, like, really hard" does.`,
      ],
    },
    {
      t: "p",
      text: "The second group is kept out of the main count so the number is not inflated by normal sentences.",
    },

    { t: "h2", text: "How to use fewer of them" },
    {
      t: "p",
      text: "Fillers come out when your mouth gets ahead of your thinking. Slowing the start of each answer does most of the work.",
    },
    {
      t: "ul",
      items: [
        "Pause where the filler would go. A second of silence feels long to you and sounds normal to the person listening.",
        `Decide your first sentence before you open your mouth. Many answers begin with "so, um" only because the speaker started before choosing a direction.`,
        "Find your one habit. The list above usually shows a single word doing most of the damage, and that word is easier to drop than fillers in general.",
        "Practice the answers you will give. Fillers cluster around questions you have not answered aloud before.",
      ],
    },
    {
      t: "p",
      text: "A [voice mock interview](/voice-mock-interview) counts fillers for every answer and reports them per minute, along with your pace and pauses, so you can see which questions cause them.",
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        { q: "Is the counter free?", a: "Yes. There is no account and no limit." },
        {
          q: "Where does my text go?",
          a: "The counting happens in your browser and this page does not upload what you type or paste. If you press Speak, your browser's own speech recognition turns the audio into text, and in Chrome that step uses Google's servers.",
        },
        {
          q: "Why did it miss some of my ums?",
          a: "Speech recognition often leaves out um and uh, because it is built to produce clean text. Word fillers such as like, you know and basically come through reliably. For an exact count of um and uh, paste a transcript that was typed word for word.",
        },
        {
          q: "How many filler words is too many?",
          a: "There is no agreed number. A few in a two-minute answer go unnoticed. What listeners notice is a filler at the start of every sentence, or the same one repeated. Compare your count with your own last attempt.",
        },
        { q: "Does it work in other languages?", a: "It only knows English fillers." },
      ],
    },
  ],
};

export default page;
