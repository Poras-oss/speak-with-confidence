import type { PageContent } from "../types";

const page: PageContent = {
  title: "HR Interview Questions and Answers for Freshers and Experienced",
  description:
    "12 common HR interview questions, what the interviewer is checking with each one, and a sample answer. Covers salary, notice period and career gaps.",
  h1: "HR interview questions and answers",
  lead: "The HR round checks motivation, behaviour, pay and joining terms. Here are 12 questions you are likely to meet, what the interviewer is checking with each, and a sample answer you can adapt.",
  closing:
    "Pick the HR questions you find hardest and answer them out loud. The interviewer follows up when an answer is vague.",
  blocks: [
    { t: "h2", text: "Why the questions are so predictable" },
    {
      t: "p",
      text: "Many HR teams ask every candidate the same questions on purpose. A 2022 meta-analysis in the Journal of Applied Psychology ranked the structured interview, where each candidate gets the same questions scored the same way, as the strongest predictor of job performance among common hiring methods.[^1][^2] That predictability works in your favour, because you can prepare for a known list.",
    },
    {
      t: "p",
      text: `Three of the questions below are also the ones candidates fear most. A Totaljobs survey of about 6,000 job seekers put "why should I hire you?", "tell me about yourself" and "what is your biggest weakness?" at the top.[^3]`,
    },

    { t: "h2", text: "Questions about you" },
    { t: "h3", text: "Tell me about yourself" },
    {
      t: "p",
      text: "HR is checking: Whether you can summarise yourself in a minute and stay on the job. Present, past, future, in 60 to 90 seconds.",
    },
    {
      t: "answer",
      text: `"I'm a final-year commerce student at Christ University. I spent last summer interning in accounts payable at a retail company, where I reconciled about 200 vendor invoices a week. I'm applying here because I want to start in a finance team that trains analysts on live accounts."`,
    },
    { t: "h3", text: "What are your strengths?" },
    {
      t: "p",
      text: "HR is checking: Whether you know what you are good at and can prove it. Name one or two strengths the job needs, each with an example.",
    },
    {
      t: "answer",
      text: `"I'm careful with detail. In my internship I found a duplicate payment of ₹1.8 lakh that had passed two earlier checks, because I matched invoice numbers against the bank file instead of the summary sheet."`,
    },
    { t: "h3", text: "What is your biggest weakness?" },
    {
      t: "p",
      text: "HR is checking: Self-awareness, and whether you act on feedback. Pick a real weakness that is not central to the job, and say what you are doing about it.",
    },
    {
      t: "answer",
      text: `"I used to take on tasks without asking how urgent they were, and then miss the ones that mattered. I now ask for a deadline every time and keep a single list ordered by date."`,
    },
    {
      t: "p",
      text: `There is a longer guide to the first of these: [how to answer "tell me about yourself"](/guides/tell-me-about-yourself).`,
    },

    { t: "h2", text: "Questions about motivation" },
    { t: "h3", text: "Why do you want to work here?" },
    {
      t: "p",
      text: "HR is checking: Whether you have read about the company or are applying everywhere. Give one specific fact about the company and link it to what you want to do.",
    },
    {
      t: "answer",
      text: `"You moved your support team to regional languages last year. I speak Kannada and Hindi, and I'd like to work somewhere that treats that as part of the job."`,
    },
    { t: "h3", text: "Why should we hire you?" },
    {
      t: "p",
      text: "HR is checking: Whether you can connect your experience to their need. State what the role needs, then the closest thing you have done.",
    },
    {
      t: "answer",
      text: `"The role needs someone who can handle a high volume of customer calls without losing accuracy. I handled about 60 calls a day in my last job with a quality score above 95% for six months."`,
    },
    { t: "h3", text: "Where do you see yourself in five years?" },
    {
      t: "p",
      text: "HR is checking: Whether you plan to stay and grow in this line of work. Describe the skills and responsibility you want, without naming a title you cannot promise.",
    },
    {
      t: "answer",
      text: `"I'd like to be leading a small team in this function, having first become the person others come to for the difficult cases."`,
    },

    { t: "h2", text: "Behavioural questions" },
    { t: "h3", text: "Tell me about a time you disagreed with a colleague" },
    {
      t: "p",
      text: "HR is checking: How you behave when a working relationship is under strain. Situation, task, action, result. Spend most of the time on what you did.",
    },
    {
      t: "answer",
      text: `"A teammate and I disagreed on whether to delay a release for a bug. I wrote down the cost of each option, we took both to our lead, and we shipped with the fix two days late. We still work together."`,
    },
    { t: "h3", text: "Describe a failure" },
    {
      t: "p",
      text: "HR is checking: Whether you take responsibility and learn from it. Choose a real failure with a clear cause, and end with what you changed.",
    },
    {
      t: "answer",
      text: `"I missed a client deadline because I had not confirmed a dependency with another team. Since then I ask for written confirmation of every dependency in the first week."`,
    },
    { t: "h3", text: "How do you handle pressure?" },
    {
      t: "p",
      text: "HR is checking: Your method, since everyone says they handle it well. Describe what you do in the first hour when work piles up.",
    },
    {
      t: "answer",
      text: `"I list everything, mark what is due today, and tell my manager early if two things cannot both be done. During quarter close I did that daily and we filed on time."`,
    },
    {
      t: "p",
      text: `Questions that begin "tell me about a time" are behavioural questions. They rest on the idea that what you did before predicts what you will do next. The usual way to answer is STAR: situation, task, action, result. DDI says it introduced the format in 1974 as part of its Targeted Selection interviewing system.[^4]`,
    },

    { t: "h2", text: "Questions about pay and joining" },
    { t: "h3", text: "What are your salary expectations?" },
    {
      t: "p",
      text: "HR is checking: Whether your number fits their budget. Give a range based on market rates for the role and city. In India, say whether you mean fixed pay or total CTC.",
    },
    {
      t: "answer",
      text: `"Based on what I've seen for this role in Bengaluru, I'm looking at ₹9 to 11 lakh fixed. I'm open to discussing how the total package is structured."`,
    },
    { t: "h3", text: "What is your notice period?" },
    {
      t: "p",
      text: "HR is checking: How soon you can join. State what your contract says, and whether it can be shortened or bought out.",
    },
    {
      t: "answer",
      text: `"My notice period is 90 days. My manager has agreed to release me in 60 if the handover is complete."`,
    },
    { t: "h3", text: "Can you explain this gap in your resume?" },
    {
      t: "p",
      text: "HR is checking: Whether the gap hides a problem. One sentence on the reason, one on what you did in that time, then return to the job.",
    },
    {
      t: "answer",
      text: `"I took eight months off to care for a parent. In that time I finished an AWS certification, and I'm now ready to work full time."`,
    },
    {
      t: "p",
      text: "The notice period question matters more in India than in most markets. TCS moved its India staff to a 90-day notice period in 2016,[^6] and one industry analysis found a 90-day period in almost one in three IT roles.[^7] If yours is long, say early whether a buyout or early release is possible.",
    },

    { t: "h2", text: "A vague answer and the follow-up it gets" },
    {
      t: "talk",
      lines: [
        { who: "i", text: "What are your strengths?" },
        {
          who: "y",
          text: "I'm a hard worker and a good team player. I always give 100 percent.",
        },
        { who: "i", text: "Give me one example from the last six months." },
      ],
      caption:
        "Every strength needs an example behind it. Prepare the example first and the claim takes care of itself.",
    },

    { t: "h2", text: "If you are a fresher" },
    {
      t: "p",
      text: "The India Skills Report 2026 put graduate employability at 56.35%, based on the Wheebox Global Employability Test.[^5] With no work history to point to, what you control in the HR round is how clearly you speak about your projects and how realistic your expectations are. Have one project you can explain in a minute, including what you built yourself.",
    },

    { t: "h2", text: "How to prepare" },
    {
      t: "ol",
      items: [
        "Write one example for each behavioural question. Three examples usually cover them all.",
        "Find the market pay range for the role and city before the call.",
        "Check your offer letter for the notice period and any bond.",
        "Say the answers aloud. A [voice mock interview](/voice-mock-interview) will ask them and follow up.",
      ],
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        {
          q: "How is the HR round different from the technical round?",
          a: "The technical round tests whether you can do the work. The HR round tests whether you will fit, stay and accept the terms. It covers motivation, behaviour, pay and joining date.",
        },
        {
          q: "What changes for freshers?",
          a: "You will be asked about college projects, relocation, shift timings and any service agreement instead of notice period and past employers. Use projects and internships as your examples.",
        },
        {
          q: "What changes for experienced candidates?",
          a: "Expect more on why you are leaving, your current pay, your notice period and how you handled specific situations at work.",
        },
        {
          q: "Should I ask questions at the end?",
          a: "Yes. Two are enough. Ask what the first three months in the role look like, and how performance is reviewed.",
        },
        {
          q: "Can I be rejected in the HR round?",
          a: "Yes. Common reasons are a pay expectation far above the budget, a joining date that is too late, or answers that contradict what you said in earlier rounds.",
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
      by: "Society for Industrial and Organizational Psychology",
      title: "Is cognitive ability the best predictor of job performance?",
      url: "https://www.siop.org/tip-article/is-cognitive-ability-the-best-predictor-of-job-performance",
      note: "Summary of the meta-analysis above.",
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
      by: "Careers360 (2025)",
      title: "India Skills Report 2026: employability reaches 56.35%",
      url: "https://news.careers360.com/india-skills-report-2026-employability-56-35-pc-ai-tools-digital-gig-economy-workforce-global-talent-hub",
      note: "News coverage of the Wheebox ETS report.",
    },
    {
      by: "People Matters (2016)",
      title: "TCS extends notice period to three months",
      url: "https://www.peoplematters.in/amp/news/organisational-culture/tcs-extends-notice-period-three-months-13002",
    },
    {
      by: "Analytics India Magazine",
      title: "Report: notice periods in India IT",
      url: "https://analyticsindiamag.com/report-notice-periods-in-india-it/",
    },
  ],
};

export default page;
