import type { PageContent } from "../types";

const page: PageContent = {
  title: "Behavioral Interview Questions and Answers, With Examples",
  description:
    "30 common behavioral interview questions grouped by the skill they test, four sample answers in STAR form, and the follow-up questions to expect. With research sources.",
  h1: "Behavioral interview questions and answers",
  lead: "Behavioral interview questions ask what you did in a real situation, usually starting with \"tell me about a time\". Below are 30 of them grouped by the skill being tested, four sample answers, and the follow-up questions interviewers use to check them.",
  closing:
    "Pick five of these and answer them out loud. The interviewer will ask the follow-ups a list cannot.",
  blocks: [
    { t: "h2", text: "What a behavioral question is" },
    {
      t: "p",
      text: "A behavioral question asks for a specific past event: \"Tell me about a time you missed a deadline.\" A situational question asks what you would do: \"What would you do if you were about to miss a deadline?\" The first tests what you have done, the second what you say you would do.",
    },
    {
      t: "p",
      text: "A meta-analysis comparing the two found that past-behaviour questions predicted job performance better than situational ones when answers were scored on defined rating scales, with validities of .63 and .47.[^1] Structured interviews built from such questions rank as the strongest predictor of job performance among common hiring methods.[^2]",
    },

    { t: "h2", text: "30 behavioral interview questions by skill" },
    {
      t: "table",
      head: ["Skill", "Questions"],
      rows: [
        [
          "Teamwork",
          "Tell me about a time you worked with someone difficult. Describe a team project that went well and your part in it. Tell me about a time you helped a teammate who was struggling. Describe a time you disagreed with your team's decision.",
        ],
        [
          "Conflict",
          "Tell me about a disagreement with your manager. Describe a time you had to give difficult feedback. Tell me about a time you received criticism you thought was unfair. Describe a conflict between two colleagues that you helped resolve.",
        ],
        [
          "Leadership",
          "Tell me about a time you led without formal authority. Describe a time you had to motivate others. Tell me about a decision you made that was unpopular. Describe a time you delegated something important.",
        ],
        [
          "Problem solving",
          "Tell me about the hardest problem you have solved. Describe a time you had to decide with incomplete information. Tell me about a time you found the root cause of a recurring issue. Describe a time your first solution did not work.",
        ],
        [
          "Failure and learning",
          "Tell me about a time you failed. Describe a mistake you made and how you handled it. Tell me about a time you missed a deadline. Describe feedback that changed how you work.",
        ],
        [
          "Pressure and priorities",
          "Tell me about a time you had too much to do. Describe a time priorities changed suddenly. Tell me about working under a tight deadline. Describe a time you had to say no.",
        ],
        [
          "Initiative",
          "Tell me about something you improved without being asked. Describe a time you learned a new skill quickly. Tell me about a goal you set and reached.",
        ],
        [
          "Customers and stakeholders",
          "Tell me about a time you dealt with an unhappy customer. Describe a time you had to explain something technical to a non-technical person. Tell me about a time you persuaded someone to change their mind.",
        ],
      ],
    },

    { t: "h2", text: "How to answer: STAR" },
    {
      t: "p",
      text: "The standard structure is STAR: situation, task, action, result. DDI says it introduced the format in 1974 with its Targeted Selection interviewing system.[^3] Keep the situation and task short and spend most of the answer on what you did. One guide puts the action at up to 60% of your speaking time.[^4] The full method, with a template, is in the [STAR method guide](/guides/star-method).",
    },

    { t: "h2", text: "Sample answers" },
    { t: "h3", text: "Tell me about a time you disagreed with your manager" },
    {
      t: "answer",
      text: "\"My manager wanted to launch a pricing page on a Friday before a holiday week. I was the only engineer who would be on call, and I thought the risk was too high. I wrote up what could break and how long each fix would take, and asked for fifteen minutes to walk through it. We agreed to launch on the Tuesday with a feature flag. Two bugs came up that day, and both were fixed within the hour because the team was in the office.\"",
    },
    { t: "h3", text: "Tell me about a time you failed" },
    {
      t: "answer",
      text: "\"In my first year I estimated a data migration at two weeks without checking the legacy schema. It took six, and it delayed another team's release. I told both managers in week two, as soon as I knew, and we cut the scope so the other team could ship. Since then I spend a day investigating before I give any estimate longer than a week, and I state what I have not checked.\"",
    },
    { t: "h3", text: "Describe a time you led without authority" },
    {
      t: "answer",
      text: "\"Our on-call handovers were verbal, and incidents kept getting dropped between shifts. I had no say over the other teams' processes. I wrote a one-page handover template, used it myself for a month, and shared the two incidents it had caught. Three other teams adopted it within the quarter, and dropped incidents went from about four a month to one.\"",
    },
    { t: "h3", text: "Tell me about a time you worked under pressure" },
    {
      t: "answer",
      text: "\"A client moved a demo forward by a week while two of our five people were on leave. I listed every remaining task, marked the four the demo could not run without, and told the client which three features would be shown as mock-ups. We delivered those four working, the demo went ahead, and the client signed the next phase.\"",
    },
    { t: "p", text: "These are examples of the shape. Your answers should use your own events and numbers." },

    { t: "h2", text: "The follow-ups that test a behavioral answer" },
    {
      t: "p",
      text: "A prepared story is easy to tell. Interviewers check it with probing questions, which the main review of structured interview research treats as a topic of its own.[^5] Expect some of these:",
    },
    {
      t: "ul",
      items: [
        "What was your part, separate from the team's?",
        "What did you consider and reject?",
        "How did you know it worked?",
        "What would you do differently?",
        "What did the other person think of the outcome?",
      ],
    },
    {
      t: "talk",
      lines: [
        { who: "y", text: "We had a conflict about the design, but we talked it through and found a compromise." },
        { who: "i", text: "What exactly did you say to them?" },
      ],
      caption: "\"We talked it through\" hides the action. Say what you said or did.",
    },

    { t: "h2", text: "How to prepare" },
    {
      t: "ol",
      items: [
        "Write six stories from the last three years: a conflict, a failure, a success, a time you led, a time under pressure, and a time you learned something.",
        "For each, note the number that shows the result.",
        "Map the stories to the eight skills above. Six good stories cover most of the 30 questions.",
        "Say each one aloud in under two minutes. A [voice mock interview](/voice-mock-interview) will ask them and follow up.",
      ],
    },
    {
      t: "p",
      text: "For questions specific to the HR round, see [HR interview questions](/guides/hr-interview-questions).",
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        {
          q: "What are behavioral interview questions?",
          a: "Questions about how you acted in a specific past situation. They usually begin with \"tell me about a time\" or \"describe a situation where\".",
        },
        {
          q: "How long should a behavioral answer be?",
          a: "One to two minutes. Longer than that and the interviewer loses the thread, and you leave no room for follow-up questions.",
        },
        {
          q: "What if I have no work experience?",
          a: "Use college projects, internships, volunteering or part-time work. The interviewer is looking at how you acted, and a group project has conflict, deadlines and failure in it too.",
        },
        {
          q: "Can I use the same story for more than one question?",
          a: "Yes, in different interviews. In the same interview, use a different story each time so the interviewer sees more of your experience.",
        },
        {
          q: "Is it fine to talk about a real failure?",
          a: "Yes, and it is expected. Choose one where the cause was yours, the damage was limited, and you changed something afterwards.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Taylor and Small (2002), Journal of Occupational and Organizational Psychology 75",
      title:
        "Asking applicants what they would do versus what they did do: a meta-analytic comparison of situational and past behaviour employment interview questions",
      url: "https://doi.org/10.1348/096317902320369712",
      note: "Peer-reviewed meta-analysis.",
    },
    {
      by: "Sackett, Zhang, Berry and Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "Peer-reviewed meta-analysis.",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "The company's own account of where the method came from.",
    },
    {
      by: "Built In",
      title: "How to use the STAR interview method to land a job",
      url: "https://builtin.com/articles/star-method",
    },
    {
      by: "Levashina, Hartwell, Morgeson and Campion (2014), Personnel Psychology 67",
      title:
        "The structured employment interview: narrative and quantitative review of the research literature",
      url: "https://doi.org/10.1111/peps.12052",
      note: "Peer-reviewed review.",
    },
  ],
};

export default page;
