import type { PageContent } from "../types";

const page: PageContent = {
  title: "STAR Method Interview Guide: Examples and Template",
  description:
    "What the STAR method is, how long each part should be, a fill-in template, three worked examples and the mistakes that weaken a STAR answer.",
  h1: "STAR method for interviews: examples and template",
  lead: "The STAR method is a way to answer interview questions about past experience in four parts: situation, task, action and result. Spend about two sentences on the first two, most of your time on the action, and end on a result with a number in it.",
  closing: "Write one STAR answer, then say it aloud to an interviewer that asks what you left out.",
  blocks: [
    { t: "h2", text: "What STAR stands for" },
    {
      t: "table",
      head: ["Part", "What to say", "Share of the answer"],
      rows: [
        ["Situation", "Where and when this happened, in one or two sentences.", "About 10%"],
        ["Task", "What you were responsible for, or the goal.", "About 10%"],
        ["Action", "What you did, step by step. Say \"I\", not \"we\".", "About 60%"],
        ["Result", "What changed, with a number, and what you learned.", "About 20%"],
      ],
    },
    {
      t: "p",
      text: "The shares are a guide. They follow the common advice that the action should take up most of the answer, as much as 60% of your speaking time.[^1]",
    },

    { t: "h2", text: "Where the method comes from" },
    {
      t: "p",
      text: "DDI, a leadership consulting firm, says it introduced STAR in 1974 as part of Targeted Selection, its behavioural interviewing system.[^2] University career offices now teach it to candidates as the standard way to structure a behavioral answer.[^4]",
    },
    {
      t: "p",
      text: "Questions about past behaviour predict job performance better than questions about what you would do, according to a meta-analysis of interview studies,[^3] which is why interviewers keep asking them.",
    },

    { t: "h2", text: "A template you can fill in" },
    {
      t: "ol",
      items: [
        "Situation: \"At [company or course], in [month and year], [what was happening].\"",
        "Task: \"I was responsible for [goal], and the problem was [obstacle].\"",
        "Action: \"First I [step]. Then I [step]. When [complication], I [step].\"",
        "Result: \"As a result, [number changed from X to Y]. Since then I [what you do differently].\"",
      ],
    },
    {
      t: "p",
      text: "Paste your draft into the [STAR answer checker](/tools/star-answer-checker) to see which parts it finds and how long the answer would take to say.",
    },

    { t: "h2", text: "Three worked examples" },
    { t: "h3", text: "Experienced: \"Tell me about a time you improved a process\"" },
    {
      t: "answer",
      text: "\"At my last company, in early 2026, our release process took a full day and failed about one time in four. I owned the deployment pipeline. I timed each stage for two weeks and found that manual database checks took five of the eight hours. I wrote scripts for the three checks we ran every time, added them to the pipeline, and kept one manual review for schema changes. As a result, releases dropped from eight hours to ninety minutes and failures fell to about one in twenty. Since then I measure a process before I change it.\"",
    },
    { t: "h3", text: "Fresher: \"Tell me about a time you worked in a team\"" },
    {
      t: "answer",
      text: "\"In my final-year project, four of us built an attendance app for our department, and two weeks before the deadline we had no working login. I was responsible for the backend. I listed what was blocking each person, found that we were all waiting on one database design, and proposed we freeze it that evening. I then paired with the teammate building the login screen for two days until it worked. We submitted on time, the department used the app for the next semester, and I learned to settle shared decisions early.\"",
    },
    { t: "h3", text: "Customer-facing: \"Tell me about a difficult customer\"" },
    {
      t: "answer",
      text: "\"Last year a client called three times in one morning because an invoice had been charged twice. I handled their account. I confirmed the duplicate in our billing system while they were on the line, told them the refund would take three working days, and emailed the confirmation before we hung up. I then checked their other invoices and found a second duplicate they had not noticed. Both were refunded that week, the client renewed two months later, and I reported the bug that had caused it.\"",
    },

    { t: "h2", text: "A weak STAR answer and the follow-up it gets" },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "Our team was behind on a project, so we all worked hard, communicated better, and we delivered it on time.",
        },
        { who: "i", text: "What did you personally do that changed the outcome?" },
      ],
      caption: "The answer has a situation and a result, and no action.",
    },

    { t: "h2", text: "Mistakes that weaken a STAR answer" },
    {
      t: "ul",
      items: [
        "Too much situation. If you are still setting the scene after thirty seconds, cut.",
        "\"We\" throughout. The interviewer is hiring you, so say what you did.",
        "No result, or a result with no number. \"It went well\" is not a result.",
        "A result that is not yours. If the outcome would have happened without you, pick another story.",
        "Reciting it. Learn the four points and say them in fresh words.",
      ],
    },

    { t: "h2", text: "Variants you may hear" },
    {
      t: "p",
      text: "CAR (challenge, action, result) merges situation and task. STAR-L or STARR adds what you learned or a reflection at the end. They are the same idea, and an answer that works for one works for the others.",
    },

    { t: "h2", text: "When to use STAR and when not to" },
    {
      t: "p",
      text: "Use it for any question about a past event: [behavioral interview questions](/guides/behavioral-interview-questions), and \"tell me about a project\" in technical rounds. Do not force it onto questions about opinions or plans, such as \"why do you want this role\" or \"where do you see yourself in five years\". Those need a direct answer.",
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        {
          q: "What does STAR stand for?",
          a: "Situation, task, action, result.",
        },
        {
          q: "How long should a STAR answer be?",
          a: "One to two minutes when spoken, which is roughly 150 to 300 words.",
        },
        {
          q: "What is the difference between situation and task?",
          a: "The situation is the background anyone could describe. The task is your own responsibility within it. If you find them hard to separate, give them one sentence each and move on.",
        },
        {
          q: "Can I use STAR in a written application?",
          a: "Yes. It suits competency questions on application forms. Keep the same proportions and stay within the word limit.",
        },
        {
          q: "What if the result was bad?",
          a: "Say so, then say what you learned and what you changed. A clear account of a failure is a good answer to many behavioral questions.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Built In",
      title: "How to use the STAR interview method to land a job",
      url: "https://builtin.com/articles/star-method",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "The company's own account of where the method came from.",
    },
    {
      by: "Taylor and Small (2002), Journal of Occupational and Organizational Psychology 75",
      title:
        "Asking applicants what they would do versus what they did do: a meta-analytic comparison of situational and past behaviour employment interview questions",
      url: "https://doi.org/10.1348/096317902320369712",
      note: "Peer-reviewed meta-analysis.",
    },
    {
      by: "MIT Career Advising and Professional Development",
      title: "Using the STAR method for your next behavioral interview",
      url: "https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews",
    },
  ],
};

export default page;
