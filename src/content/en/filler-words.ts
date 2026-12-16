import type { PageContent } from "../types";

const page: PageContent = {
  title: "Filler Words: Meaning, List and Examples",
  description:
    "What filler words are, a list of the common ones with examples, why people use them, and what research says about how they affect listeners.",
  h1: "Filler words: meaning, list and examples",
  lead: "Filler words are sounds and short words, such as um, uh, like and you know, that fill a gap while a speaker plans what to say next. Everyone uses them. In ordinary conversation about 6 words in every 100 are disfluent in some way.",
  closing:
    "A mock interview counts your fillers answer by answer, so you can see which questions bring them out.",
  blocks: [
    { t: "h2", text: "What filler words are" },
    {
      t: "p",
      text: "Linguists call them disfluencies. A study of recorded two-person conversations measured how often they occur, and later reviews that draw on it give a rate of about 6 per 100 words.[^1] The same study found that people were more disfluent when they were the one giving directions and when they were describing abstract shapes, which are the harder tasks.",
    },

    { t: "h2", text: "Two kinds of filler" },
    {
      t: "p",
      text: "Researchers separate filled pauses from discourse markers. Filled pauses are the sounds: um and uh. Discourse markers are real words used as padding: like, you know and I mean.",
    },
    {
      t: "p",
      text: "An analysis of 263 transcripts from five studies found that the two behave differently. Filled pauses were used at similar rates by men and women. Discourse markers were more common among women, younger speakers and people who scored higher on conscientiousness.[^2] The authors' explanation for the last finding is that conscientious people pay closer attention to whether the listener is following.",
    },

    { t: "h2", text: "List of filler words with examples" },
    {
      t: "table",
      head: ["Filler", "Kind", "Example"],
      rows: [
        ["um, uh, er, hmm", "Filled pause", `"I worked on, um, the payments team."`],
        ["like", "Discourse marker", `"It was, like, a really tight deadline."`],
        ["you know", "Discourse marker", `"We had to, you know, start again."`],
        ["I mean", "Discourse marker", `"I mean, it worked in the end."`],
        ["so", "Sentence opener", `"So, I joined in 2023."`],
        ["basically", "Padding", `"Basically, I built the dashboard."`],
        ["actually", "Padding", `"I actually led that project."`],
        ["literally", "Padding", `"We literally had two days."`],
        ["kind of, sort of", "Hedge", `"I kind of managed the team."`],
        ["right? okay?", "Tag", `"We shipped it on Friday, right?"`],
        ["well", "Sentence opener", `"Well, that depends."`],
        ["just", "Hedge", `"I just wanted to add one point."`],
      ],
    },
    {
      t: "p",
      text: "Most of the words in the lower rows are ordinary words much of the time. The test is whether the sentence means the same with the word removed.",
    },

    { t: "h2", text: "Why people say um" },
    {
      t: "p",
      text: `The best-known account is from Herbert Clark and Jean Fox Tree. Working from a large collection of recorded British conversations, they argued that uh and um are words speakers choose: uh announces a short delay and um a longer one.[^3] On this view, um tells the listener "I am still going, wait for me".`,
    },
    {
      t: "p",
      text: "Not everyone accepts this. A 2005 study of interviews with one public speaker found that the pauses after uh and after um were about the same length, and concluded that the two do not signal different delays.[^4] Either way, fillers tend to appear where the speaker is planning what comes next.",
    },

    { t: "h2", text: "Are filler words bad?" },
    { t: "p", text: "The evidence points in two directions." },
    {
      t: "p",
      text: "For the listener's memory, fillers may help. In one experiment, people recalled parts of a story better when those parts followed an um or uh than when the speech was fluent, and a cough in the same place made recall worse.[^5] A later attempt to repeat the result did not find the benefit, so treat it as open.",
    },
    {
      t: "p",
      text: "For how the speaker comes across, fillers hurt. An experiment using unscripted speech found that filled pauses lowered listeners' ratings of how ready and how certain the speaker was, even when the speaker was an expert.[^6]",
    },
    {
      t: "p",
      text: "The figure quoted most often comes from Quantified Communications, a speech analytics company: the average speaker uses about five fillers a minute, and the optimum is about one.[^7] It is a company's own data, not a peer-reviewed study, but it gives a usable target.",
    },

    { t: "h2", text: "Filler words in interviews" },
    {
      t: "p",
      text: "An interview is where being judged less ready and less certain costs the most. The aim is fewer fillers at the points that matter: the first sentence of each answer and the moment you state a result. A filler in the middle of a long answer will pass unnoticed.",
    },
    {
      t: "ul",
      items: [
        "Count yours with the [filler word counter](/tools/filler-word-counter).",
        "Then read [how to stop saying um](/guides/how-to-stop-saying-um).",
      ],
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        {
          q: "What does filler word mean?",
          a: "A filler word is a sound or word that fills a gap in speech while the speaker decides what to say next. It adds no meaning to the sentence. Um, uh, like and you know are the most familiar examples in English.",
        },
        {
          q: `Is "like" always a filler word?`,
          a: `No. In "I like this role" it is a verb, and in "it works like a queue" it is a comparison. It is a filler when the sentence means the same without it.`,
        },
        {
          q: "Are filler words unprofessional?",
          a: "A few are normal and listeners rarely notice them. Experiments find that frequent filled pauses make a speaker sound less prepared and less certain, which matters in an interview.",
        },
        {
          q: "Do other languages have filler words?",
          a: "Yes, though the sounds differ from language to language. This guide and our counter cover English only.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Bortfeld, Leon, Bloom, Schober and Brennan (2001), Language and Speech 44(2)",
      title:
        "Disfluency rates in conversation: effects of age, relationship, topic, role, and gender",
      url: "https://researchconnect.stonybrook.edu/en/publications/disfluency-rates-in-conversation-effects-of-age-relationship-topi/",
      note: "Peer-reviewed. The rate of about 6 per 100 words is the figure later reviews cite from this and related studies.",
    },
    {
      by: "Laserna, Seih and Pennebaker (2014), Journal of Language and Social Psychology, summarised by the British Psychological Society",
      title: "Links between use of speech fillers and personality",
      url: "https://www.bps.org.uk/research-digest/i-mean-you-know-im-conscientious-person-links-between-use-speech-fillers-and",
      note: "The digest notes the personality link could be a chance finding.",
    },
    {
      by: "Clark and Fox Tree (2002), Cognition 84",
      title: "Using uh and um in spontaneous speaking",
      url: "https://gwern.net/doc/psychology/linguistics/2002-clark-2.pdf",
      note: "Peer-reviewed. Later disputed by O'Connell and Kowal (2005).",
    },
    {
      by: "Language Log, University of Pennsylvania",
      title: "On thee-yuh fillers uh and um",
      url: "https://languagelog.ldc.upenn.edu/nll/?p=15718",
      note: "Discussion of the evidence for and against the delay account.",
    },
    {
      by: "Fraundorf and Watson (2011), Journal of Memory and Language 65(2), summarised by the Beckman Institute",
      title: "Speech fillers and listener recall",
      url: "https://beckman.illinois.edu/news/2012/01/watsonspeechfillers",
      note: "A 2021 partial replication by Muhlack and colleagues did not find the same benefit.",
    },
    {
      by: "University of California eScholarship",
      title: "Filled pauses and perceived speaker readiness and certainty",
      url: "https://escholarship.org/uc/item/8579j2fh",
    },
    {
      by: "Noah Zandan, Harvard Business Review (2018)",
      title: 'How to stop saying "um," "ah," and "you know"',
      url: "https://hbr.org/2018/08/how-to-stop-saying-um-ah-and-you-know",
      note: "Figures come from Quantified Communications, a speech analytics company, and are not peer-reviewed.",
    },
  ],
};

export default page;
