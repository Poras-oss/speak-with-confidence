import type { PageContent } from "../types";

const page: PageContent = {
  title: "What Is a Mock Interview? Meaning, Types and How to Do One",
  description:
    "A mock interview is a practice interview held before the real one. Here is what it means, the main types, what studies say about whether it works, and how to run one.",
  h1: "What is a mock interview?",
  lead: "A mock interview is a practice interview held before the real one. Someone plays the interviewer, asks realistic questions, and gives you feedback afterwards. Its purpose is to find weak answers and settle nerves while nothing depends on the result.",
  closing:
    "An AI mock interview is the quickest kind to try. It takes about ten minutes and needs no booking.",
  blocks: [
    { t: "h2", text: "What a mock interview means" },
    {
      t: "p",
      text: `"Mock" here means imitation. The questions, the timing and the pressure copy a real interview as closely as possible, and the difference is that you are told afterwards what went wrong. A real interviewer rarely explains a rejection, so practice is the one place you can get that information.`,
    },

    { t: "h2", text: "Types of mock interview" },
    {
      t: "table",
      head: ["Type", "Who interviews you", "What to know"],
      rows: [
        [
          "Peer",
          "A friend or classmate asks the questions",
          "Free and easy to arrange. Feedback is kind but often vague",
        ],
        [
          "Career office or mentor",
          "A counsellor, senior or alumnus runs it",
          "Experienced feedback. Slots are limited",
        ],
        [
          "Paid coach",
          "A professional interviewer, often from your industry",
          "Detailed feedback. Costs money for each session",
        ],
        [
          "Panel",
          "Two or more people interview you together",
          "Closest to a final round. Hard to organise",
        ],
        [
          "Technical",
          "Coding, system design or case questions",
          "Tests the work itself. Needs an interviewer who knows the field",
        ],
        [
          "HR or behavioural",
          "Motivation, behaviour, pay and fit",
          "Easiest to practice alone, since the questions are predictable",
        ],
        [
          "AI",
          "Software asks the questions and writes the feedback",
          "Available at any hour and repeatable. It cannot judge body language",
        ],
      ],
    },

    { t: "h2", text: "Does it work? What studies found" },
    {
      t: "p",
      text: "The clearest effect is on nerves. In a study of health professions students who each did a virtual mock interview, confidence and preparedness rose significantly and anxiety fell significantly. The study was small, with 19 students and no comparison group.[^1]",
    },
    {
      t: "p",
      text: "Nerves matter because they cost marks. A 2018 meta-analysis found that candidates who reported more interview anxiety received lower interview ratings, with a correlation of about −0.19.[^2] That is a modest link, and it does not show that anxiety is the cause.",
    },
    {
      t: "p",
      text: "On performance itself, the best evidence comes from coaching research. In a study of structured interviews, candidates who received more thorough coaching were rated higher, and part of the gain came from knowing more about what the interview was looking for.[^3]",
    },
    {
      t: "p",
      text: "Not every result is positive. An assessment at Northwestern University found that students gained confidence from mock interviews, but found little evidence that preparation materials improved performance once prior knowledge was taken into account.[^4] A fair summary is that mock interviews reliably make you calmer and better informed, and probably make you perform better.",
    },

    { t: "h2", text: "How to do a mock interview" },
    {
      t: "ol",
      items: [
        "Choose the job. Practice against one real job description, since a general session gives general feedback.",
        "Choose the questions. Take five to seven from the [mock interview questions](/guides/mock-interview-questions) list and add two from the job description.",
        "Choose the interviewer, and ask them to follow up on anything vague. The follow-up is what separates a mock interview from rehearsing alone.",
        "Set the conditions. Use the same format as the real interview: video call, phone or in person. Keep to time.",
        "Record it, with permission. You will not remember what you said.",
        "Get feedback on content and delivery separately. Content is what you said. Delivery is pace, filler words and pauses.",
        "Redo your weakest answer the same day.",
      ],
    },
    {
      t: "p",
      text: "Many real interviews follow a script. Structured interviews, where every candidate gets the same questions, were ranked the strongest predictor of job performance in a 2022 meta-analysis.[^5] The closer your practice is to that format, the more it carries over.",
    },

    { t: "h2", text: "What to say when a mock interview starts" },
    {
      t: "p",
      text: `Greet the interviewer as you would on the day and wait for the first question. It is often ["tell me about yourself"](/guides/tell-me-about-yourself), so have that answer ready. If you blank on a question, say "let me think for a moment" and take the pause.`,
    },

    { t: "h2", text: "Mock interview with AI" },
    {
      t: "p",
      text: "An AI interviewer suits the early rounds of practice, when you need repetitions more than expert judgement. Ours speaks the questions, builds them from your resume and the job post, follows up on your answers, and writes a report that quotes what you said. See how a [voice mock interview](/voice-mock-interview) runs, or how it uses [your resume](/ai-mock-interview-from-resume). For a final check before an important interview, a person who knows your industry is still worth finding.",
    },

    { t: "h2", text: "Questions" },
    {
      t: "faq",
      items: [
        {
          q: "What is the meaning of mock interview?",
          a: "A mock interview is a practice interview. Someone plays the interviewer and asks you the kind of questions the real one will ask, then tells you how you did. Nothing depends on the result.",
        },
        {
          q: "What is the purpose of a mock interview?",
          a: "To find your weak answers while it is still safe to give them, to get used to speaking under mild pressure, and to hear feedback you would never get from a real interviewer.",
        },
        {
          q: "Are mock interviews helpful?",
          a: "Studies find they reduce anxiety and raise confidence. Evidence that they raise interview scores is thinner, though coaching studies point the same way.",
        },
        {
          q: "How much does a mock interview cost?",
          a: "Practicing with a friend is free, and college career offices do not usually charge their own students. Professional coaches charge per session. Our AI mock interviews have a free daily allowance, and {price} for 30 days removes the limit.",
        },
        {
          q: "What should I do in a mock interview?",
          a: "Treat it as real. Dress as you would on the day, answer aloud in full sentences, do not restart an answer that goes badly, and take notes on the feedback afterwards.",
        },
        {
          q: "How many mock interviews should I do?",
          a: "There is no researched number. Do at least one, then a second after you have worked on the feedback from the first.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Journal of Nursing Education (2023), via PubMed",
      title:
        "Evaluating the effectiveness of a virtual mock interview for health professions students",
      url: "https://pubmed.ncbi.nlm.nih.gov/37561904/",
      note: "Peer-reviewed. 19 students, before-and-after questionnaires, no control group.",
    },
    {
      by: "Powell and Bonaccio, CERIC",
      title: "Understanding interview anxiety: causes, coping and consequences",
      url: "https://cannexus.ceric.ca/download/378/en/2735/deborah-powell-silvia-bonaccio-understanding-interview-anxiety-causes-coping-and-consequences.pdf",
      note: "Presentation by the researchers. The correlation is from Powell, Stanley and Brown's 2018 meta-analysis.",
    },
    {
      by: "Tross and Maurer (2008), Journal of Occupational and Organizational Psychology 81",
      title:
        "The effect of coaching interviewees on subsequent interview performance in structured experience-based interviews",
      url: "https://doi.org/10.1348/096317907X248653",
      note: "Peer-reviewed.",
    },
    {
      by: "Northwestern University Student Affairs Assessment (2014)",
      title: "Mock interview learning assessment 2013-2014",
      url: "https://www.northwestern.edu/studentaffairs/assessment/images/mock-interview-learning-assessment2013-2014.pdf",
      note: "Internal university report, not peer-reviewed.",
    },
    {
      by: "Sackett, Zhang, Berry and Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "Peer-reviewed meta-analysis.",
    },
  ],
};

export default page;
