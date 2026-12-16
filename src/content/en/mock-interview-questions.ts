import type { PageContent } from "../types";

const HEAD = ["Question", "What it tests", "Follow-up to expect"];

const page: PageContent = {
  title: "Mock Interview Questions and Answers to Practice",
  description:
    "20 mock interview questions in five groups, what each one tests, the follow-up to expect, and sample answers. Includes a 30-minute practice plan.",
  h1: "Mock interview questions and answers",
  lead: "Here are 20 mock interview questions in five groups. For each one you get what it tests and the follow-up question to expect, with sample answers and a 30-minute plan for practicing them out loud.",
  closing: "Have these questions asked aloud, with follow-ups that depend on what you say.",
  blocks: [
    { t: "h2", text: "Why a fixed list is worth practicing" },
    {
      t: "p",
      text: "Interviews are more predictable than they feel. A 2022 meta-analysis ranked the structured interview, in which every candidate is asked the same questions, as the strongest predictor of job performance among common selection methods.[^1] Many employers therefore work from a set list, and the same questions turn up again and again.",
    },
    {
      t: "p",
      text: "What you cannot predict is the follow-up. The main review of structured interview research treats probing and follow-up questions as a topic of their own.[^4] Each question below comes with a likely one.",
    },

    { t: "h2", text: "Opening questions" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Tell me about yourself",
          "Whether you can summarise and stay relevant",
          "Which of those are you proudest of?",
        ],
        [
          "Walk me through your resume",
          "Whether your history makes sense as a story",
          "Why did you leave that role?",
        ],
        [
          "Why are you looking for a new job?",
          "Your motives, and how you speak about employers",
          "What would have made you stay?",
        ],
        [
          "What do you know about us?",
          "Whether you prepared",
          "What would you change about our product?",
        ],
      ],
    },

    { t: "h2", text: "Motivation and fit" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Why do you want this role?",
          "Whether you understand the job",
          "Which part of it will be hardest for you?",
        ],
        [
          "Why should we hire you?",
          "Whether you can link your experience to their need",
          "What would the other candidates say?",
        ],
        [
          "What are your strengths?",
          "Self-knowledge backed by evidence",
          "Give me an example from this year",
        ],
        [
          "What is your biggest weakness?",
          "Honesty, and whether you act on feedback",
          "When did it last cause a problem?",
        ],
      ],
    },

    { t: "h2", text: "Behavioural questions" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Tell me about a time you disagreed with a colleague",
          "How you handle conflict",
          "What did they think of the outcome?",
        ],
        ["Describe a time you failed", "Ownership and learning", "What would you do differently?"],
        [
          "Tell me about a time you led without authority",
          "Influence",
          "Who resisted, and why?",
        ],
        [
          "Describe a decision you made with incomplete information",
          "Judgement under uncertainty",
          "How did you know it was the right call?",
        ],
      ],
    },

    { t: "h2", text: "Questions about your work" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Explain a project on your resume",
          "Depth of understanding",
          "What was your part, separate from the team's?",
        ],
        [
          "What was the hardest problem you solved?",
          "How you reason",
          "What else did you try first?",
        ],
        [
          "How did you measure success?",
          "Whether you work to numbers",
          "How was that number collected?",
        ],
        [
          "What would you do in your first 90 days?",
          "How you plan",
          "What if that takes twice as long?",
        ],
      ],
    },

    { t: "h2", text: "Closing questions" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Where do you see yourself in five years?",
          "Ambition that fits the role",
          "What if that path is not available here?",
        ],
        [
          "What are your salary expectations?",
          "Fit with the budget",
          "How did you arrive at that figure?",
        ],
        ["When can you join?", "Notice period and other offers", "Can that be shortened?"],
        [
          "Do you have any questions for us?",
          "Interest, and what you care about",
          "None. This one is yours to lead.",
        ],
      ],
    },
    {
      t: "p",
      text: `Three of these are the questions candidates fear most. In a Totaljobs survey of about 6,000 job seekers, the top three were "why should I hire you?", "tell me about yourself" and "what is your biggest weakness?"[^2] Start your practice with those.`,
    },

    { t: "h2", text: "Sample answers" },

    { t: "h3", text: "Why should we hire you?" },
    {
      t: "answer",
      text: `"You need someone who can take over the reporting pipeline without a long handover. I built and ran the same kind of pipeline at my current company for two years, moving it from weekly manual exports to a daily automated job, and I have already worked with the warehouse you use."`,
    },

    { t: "h3", text: "Describe a time you failed" },
    {
      t: "answer",
      text: `"Last year I launched an email campaign to 40,000 customers with a broken discount code. I had tested the email but not the checkout. We fixed it within two hours and honoured the discount manually for 300 orders. Since then nothing I send goes out until someone else has completed a purchase with it."`,
    },
    {
      t: "p",
      text: "That answer follows STAR: situation, task, action, result. DDI says it introduced the format in 1974.[^3] The part people skip is the result, so say what changed afterwards.",
    },

    { t: "h3", text: "What is your biggest weakness?" },
    {
      t: "answer",
      text: `"I tend to go quiet in large meetings and send my thoughts afterwards, by which time the decision is made. I now prepare one point before every meeting and make it in the first ten minutes."`,
    },
    {
      t: "p",
      text: `Longer guides: [how to answer "tell me about yourself"](/guides/tell-me-about-yourself) and [HR interview questions](/guides/hr-interview-questions).`,
    },

    { t: "h2", text: "A 30-minute practice plan" },
    {
      t: "ol",
      items: [
        "Five minutes. Pick one question from each group and write three bullets for each.",
        "Fifteen minutes. Have someone ask the five questions aloud, with one follow-up each. Record it.",
        "Five minutes. Listen back to your weakest answer only.",
        "Five minutes. Answer that question again.",
      ],
    },
    {
      t: "p",
      text: "Put your strongest material early. In one study of 691 real interviews, about 60% of decisions had been made within the first fifteen minutes, by the interviewers' own account.[^5]",
    },
    {
      t: "p",
      text: "If nobody is free to ask the questions, a [voice mock interview](/voice-mock-interview) does it and writes up what you said. New to the idea? Read [what a mock interview is](/guides/what-is-a-mock-interview).",
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        {
          q: "How many questions should a mock interview have?",
          a: "Five to seven is enough for one sitting. That takes 15 to 25 minutes with follow-ups, and leaves energy to redo the weakest answer.",
        },
        {
          q: "Should I write my answers down?",
          a: "Write three bullet points for each answer and no more. Full scripts make people sound recited, and the follow-up question will take you off the script anyway.",
        },
        {
          q: "Where do I get questions for my specific role?",
          a: `From the job description. Turn each requirement into a question: "experience with stakeholder management" becomes "tell me about a time you managed a difficult stakeholder".`,
        },
        {
          q: "Who should ask the questions?",
          a: "Anyone who will ask a follow-up. A friend, a mentor or an AI interviewer all work. Reading the list to yourself does not, because nobody pushes back.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Sackett, Zhang, Berry and Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "Peer-reviewed meta-analysis.",
    },
    {
      by: "World Economic Forum (2017)",
      title: "The 3 interview questions job seekers are most scared of being asked",
      url: "https://www.weforum.org/stories/jobs-and-the-future-of-work/the-3-interview-questions-job-seekers-are-most-scared-of-being-asked/",
      note: "Reports a Totaljobs survey of about 6,000 job seekers.",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "The company's own account of where the method came from.",
    },
    {
      by: "Levashina, Hartwell, Morgeson and Campion (2014), Personnel Psychology 67",
      title:
        "The structured employment interview: narrative and quantitative review of the research literature",
      url: "https://doi.org/10.1111/peps.12052",
      note: "Peer-reviewed review. Covers probing and follow-up questions.",
    },
    {
      by: "Frieder, Van Iddekinge and Raymark (2016), Journal of Occupational and Organizational Psychology 89",
      title: "How quickly do interviewers reach decisions?",
      url: "https://doi.org/10.1111/joop.12118",
      note: "Peer-reviewed.",
    },
  ],
};

export default page;
