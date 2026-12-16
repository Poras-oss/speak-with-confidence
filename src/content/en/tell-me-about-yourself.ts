import type { PageContent } from "../types";

const page: PageContent = {
  title: "Tell Me About Yourself: How to Answer, With Sample Answers",
  description:
    'A 60 to 90 second structure for answering "tell me about yourself", with sample answers for freshers, experienced hires and career changers, and the follow-up questions to expect.',
  h1: 'How to answer "tell me about yourself"',
  lead: "Give a 60 to 90 second answer in three parts: what you do now, the past experience that matters for this job, and why you want this role. Below are sample answers for a fresher, an experienced hire and a career changer, with the follow-up question each one invites.",
  closing:
    "Say your answer to an interviewer that asks follow-ups. The report shows your pace and quotes the parts that were vague.",
  blocks: [
    { t: "h2", text: "Why this question worries people" },
    {
      t: "p",
      text: `It is usually the first question, and it has no obvious right answer. In a Totaljobs survey of about 6,000 job seekers, "tell me about yourself" was the second most feared interview question, behind "why should I hire you?"[^1]`,
    },
    {
      t: "p",
      text: "The opening does not decide the interview, though. A study of 166 interviewers and 691 applicants found that only 4.9% of hiring decisions were made in the first minute and 25.5% within the first five. About 60% had been made by the fifteen-minute mark.[^2][^3] A clear first answer helps, and a shaky one can be recovered from.",
    },

    { t: "h2", text: "The three-part structure" },
    {
      t: "p",
      text: "Many university career offices teach the same structure: present, past, future. It comes from Lily Zhang's advice for The Muse.[^4]",
    },
    {
      t: "ol",
      items: [
        "Present. Your current role or course, and one recent thing you did in it.",
        "Past. The one or two earlier experiences that matter most for this job. Leave the rest on the resume.",
        "Future. Why you want this role at this company.",
      ],
    },
    {
      t: "p",
      text: "The order can change. If your past is stronger than your present, as it often is for a student or someone between jobs, start there.[^5]",
    },

    { t: "h2", text: "Sample answers" },
    {
      t: "p",
      text: "These are examples to show the shape. Yours should use your own facts.",
    },

    { t: "h3", text: "Fresher" },
    {
      t: "answer",
      text: `"I'm in my final year of computer science at Pune University. This semester I built a placement tracker for our department that about 300 students now use to follow their applications. I wrote the backend in Node and learned more from the bugs than from any course. Before that I interned for two months at a logistics startup, where I fixed issues in their order API. I'm applying here because your graduate programme puts new engineers on a product team from the first month, and I want to keep working on software that real users depend on."`,
    },

    { t: "h3", text: "Experienced" },
    {
      t: "answer",
      text: `"I'm a backend engineer with four years in payments. At my current company I own the refunds service, and last year I cut its failure rate from about 2% to under 0.3% by adding idempotency keys and a retry queue. Before that I spent two years at a services firm building APIs for a bank, which is where I learned to work with compliance teams. I'm looking for a role with more system design in it, and this team is rebuilding its ledger, which is the problem I most want to work on."`,
    },

    { t: "h3", text: "Career changer" },
    {
      t: "answer",
      text: `"I taught secondary school maths for six years. In the last two I also ran our school's move to online assessment, which meant analysing results for 900 students each term in spreadsheets and then in SQL. I found I liked that work more than the teaching, so I completed a data analytics certificate last year and built two projects on public education data. I'm applying for this analyst role because it combines that analysis with explaining results to non-specialists, which is what I did every day in a classroom."`,
    },

    { t: "h2", text: "A weak answer and the follow-up it gets" },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I'm a hardworking and passionate person. I was born in Nagpur, did my schooling there, and then I did my B.Tech. I'm a quick learner and a team player.",
        },
        {
          who: "i",
          text: "What is one thing you have built or done that shows that?",
        },
      ],
      caption:
        "The follow-up asks for the evidence the first answer left out. A good first answer includes it already.",
    },
    {
      t: "p",
      text: "Words like hardworking and passionate are claims. A number, a project or a result is evidence, and it is what the interviewer writes down.",
    },

    { t: "h2", text: "Common mistakes" },
    {
      t: "ul",
      items: [
        "Reading out the resume line by line. The interviewer has it already.",
        "Starting with your childhood or family background.",
        "Running past two minutes. If you are still on your second job, cut.",
        "Ending without saying why you want this role.",
        `Filling the gaps with "um" and "so basically". The [filler word counter](/tools/filler-word-counter) will show how often you do it.`,
      ],
    },

    { t: "h2", text: "Practice it out loud" },
    {
      t: "p",
      text: "Write the three points on paper, then say the answer aloud and time it. Do it three times without reading. If you want questions after it, a [voice mock interview](/voice-mock-interview) asks follow-ups based on what you say.",
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        {
          q: "How long should the answer be?",
          a: "Between 60 and 90 seconds. University career guides put the upper limit at two minutes. At a normal speaking pace, 90 seconds is about 200 words.",
        },
        {
          q: 'Is "walk me through your resume" the same question?',
          a: "Nearly. Use the same three parts, but spend more time on the past and move through it in date order, since the interviewer has asked for the history.",
        },
        {
          q: "Should I mention hobbies or family?",
          a: "Only if one of them explains why you want this job. The question is about you as a candidate. Where you were born and what your parents do can be left out.",
        },
        {
          q: "What if I have no work experience?",
          a: "Use your degree, one project and one thing you did outside class, such as an internship, a competition or a society role. The fresher sample above follows that pattern.",
        },
        {
          q: "Should I memorise my answer?",
          a: "Memorise the three points and say them in fresh words each time. A script recited word for word sounds recited, and one forgotten line can stall the whole answer.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "World Economic Forum (2017)",
      title: "The 3 interview questions job seekers are most scared of being asked",
      url: "https://www.weforum.org/stories/jobs-and-the-future-of-work/the-3-interview-questions-job-seekers-are-most-scared-of-being-asked/",
      note: "Reports a Totaljobs survey of about 6,000 job seekers.",
    },
    {
      by: "Frieder, Van Iddekinge and Raymark (2016), Journal of Occupational and Organizational Psychology 89",
      title: "How quickly do interviewers reach decisions?",
      url: "https://doi.org/10.1111/joop.12118",
      note: "Peer-reviewed. Figures are interviewers' own reports of when they decided.",
    },
    {
      by: "British Psychological Society Research Digest",
      title: "Do interviewers really make a hiring decision in the first four minutes?",
      url: "https://bps.org.uk/research-digest/do-interviewers-really-make-hiring-decision-first-four-minutes",
      note: "Plain-language summary of the study above.",
    },
    {
      by: "Lily Zhang, The Muse, reprinted in Time (2015)",
      title: 'A simple formula for answering "tell me about yourself"',
      url: "https://time.com/3654475/tell-me-about-yourself-formula",
    },
    {
      by: "Brandeis University, Graduate School of Arts and Sciences",
      title: 'How to answer "tell me about yourself"',
      url: "https://www.brandeis.edu/graduate-affairs/career-professional/tell-about-yourself.html",
    },
  ],
};

export default page;
