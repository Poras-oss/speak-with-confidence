import type { PageContent } from "../types";

const page: PageContent = {
  title: "면접 자기소개 예시: tell me about yourself",
  description:
    '"tell me about yourself"에 60~90초로 답하는 구조와 신입, 경력직, 직무 전환자를 위한 면접 자기소개 예시, 예상 꼬리 질문을 정리했습니다.',
  h1: '면접 자기소개 "tell me about yourself" 답변 방법과 예시',
  lead: "면접 자기소개 질문인 \"tell me about yourself\"(자기소개를 해 주세요)에는 60~90초 분량으로 세 부분에 걸쳐 답하세요. 지금 하는 일, 이 직무와 관련된 과거 경험, 그리고 이 직무를 원하는 이유입니다. 아래에 신입, 경력직, 직무 전환자를 위한 답변 예시와 각 답변이 불러오는 꼬리 질문을 정리했습니다.",
  closing:
    "꼬리 질문을 하는 면접관에게 답변을 말해 보세요. 리포트는 말하기 속도를 보여 주고 모호했던 부분을 인용해 줍니다.",
  blocks: [
    { t: "h2", text: "이 질문이 걱정되는 이유" },
    {
      t: "p",
      text: `대개 첫 질문으로 나오고, 뚜렷한 정답이 없기 때문입니다. 구직자 약 6,000명을 대상으로 한 Totaljobs 설문에서 "tell me about yourself"는 "why should I hire you?"(왜 당신을 채용해야 하나요?)에 이어 두 번째로 두려운 면접 질문이었습니다.[^1]`,
    },
    {
      t: "p",
      text: "하지만 첫 답변이 면접 전체를 결정하지는 않습니다. 면접관 166명과 지원자 691명을 대상으로 한 연구에 따르면 채용 결정 가운데 첫 1분 안에 내려진 것은 4.9%뿐이었고, 첫 5분 안에 내려진 것은 25.5%였습니다. 15분 시점까지는 약 60%가 내려졌습니다.[^2][^3] 분명한 첫 답변은 도움이 되고, 흔들린 첫 답변도 만회할 수 있습니다.",
    },

    { t: "h2", text: "세 부분으로 된 구조" },
    {
      t: "p",
      text: "많은 대학의 취업 지원 센터가 같은 구조를 가르칩니다. 현재, 과거, 미래입니다. 이 구조는 Lily Zhang이 The Muse에 쓴 조언에서 나왔습니다.[^4]",
    },
    {
      t: "ol",
      items: [
        "현재. 지금 맡은 역할이나 전공 과정, 그리고 그 안에서 최근에 한 일 한 가지.",
        "과거. 이 직무에 가장 중요한 이전 경험 한두 가지. 나머지는 이력서에 남겨 두세요.",
        "미래. 이 회사에서 이 직무를 원하는 이유.",
      ],
    },
    {
      t: "p",
      text: "순서는 바꿀 수 있습니다. 학생이나 구직 중인 사람에게 흔히 그렇듯 과거가 현재보다 강하다면 과거부터 시작하세요.[^5]",
    },

    { t: "h2", text: "답변 예시" },
    {
      t: "p",
      text: "아래는 형태를 보여 주기 위한 예시입니다. 실제 답변에는 본인의 사실을 넣어야 합니다.",
    },

    { t: "h3", text: "신입" },
    {
      t: "answer",
      text: `"I'm in my final year of computer science at Pune University. This semester I built a placement tracker for our department that about 300 students now use to follow their applications. I wrote the backend in Node and learned more from the bugs than from any course. Before that I interned for two months at a logistics startup, where I fixed issues in their order API. I'm applying here because your graduate programme puts new engineers on a product team from the first month, and I want to keep working on software that real users depend on."\n\n(저는 Pune University 컴퓨터공학과 졸업반입니다. 이번 학기에는 학과용 취업 현황 트래커를 만들었고, 지금은 약 300명의 학생이 지원 현황을 확인하는 데 쓰고 있습니다. 백엔드는 Node로 작성했는데, 어떤 수업보다 버그에서 더 많이 배웠습니다. 그 전에는 물류 스타트업에서 두 달 동안 인턴으로 일하며 주문 API의 문제를 수정했습니다. 귀사의 신입 프로그램은 신입 엔지니어를 첫 달부터 제품 팀에 배치하기 때문에 지원했고, 저는 실제 사용자가 의존하는 소프트웨어를 계속 만들고 싶습니다.)`,
    },

    { t: "h3", text: "경력직" },
    {
      t: "answer",
      text: `"I'm a backend engineer with four years in payments. At my current company I own the refunds service, and last year I cut its failure rate from about 2% to under 0.3% by adding idempotency keys and a retry queue. Before that I spent two years at a services firm building APIs for a bank, which is where I learned to work with compliance teams. I'm looking for a role with more system design in it, and this team is rebuilding its ledger, which is the problem I most want to work on."\n\n(저는 결제 분야에서 4년간 일한 백엔드 엔지니어입니다. 현재 회사에서는 환불 서비스를 책임지고 있으며, 작년에 멱등성 키와 재시도 큐를 추가해 실패율을 약 2%에서 0.3% 미만으로 낮췄습니다. 그 전에는 IT 서비스 회사에서 2년 동안 은행용 API를 만들었고, 그곳에서 컴플라이언스 팀과 일하는 법을 배웠습니다. 저는 시스템 설계 비중이 더 큰 역할을 찾고 있는데, 이 팀은 원장을 새로 구축하고 있고 그것이 제가 가장 해 보고 싶은 문제입니다.)`,
    },

    { t: "h3", text: "직무 전환자" },
    {
      t: "answer",
      text: `"I taught secondary school maths for six years. In the last two I also ran our school's move to online assessment, which meant analysing results for 900 students each term in spreadsheets and then in SQL. I found I liked that work more than the teaching, so I completed a data analytics certificate last year and built two projects on public education data. I'm applying for this analyst role because it combines that analysis with explaining results to non-specialists, which is what I did every day in a classroom."\n\n(저는 6년 동안 중등학교에서 수학을 가르쳤습니다. 마지막 2년 동안은 학교의 온라인 평가 전환도 맡았는데, 매 학기 학생 900명의 성적을 스프레드시트로, 이후에는 SQL로 분석하는 일이었습니다. 가르치는 일보다 그 일이 더 좋다는 것을 알게 되어 작년에 데이터 분석 자격 과정을 마쳤고 공공 교육 데이터로 프로젝트 두 개를 만들었습니다. 이 애널리스트 직무에 지원하는 이유는 그런 분석과, 비전문가에게 결과를 설명하는 일이 결합되어 있기 때문입니다. 후자는 제가 교실에서 매일 하던 일입니다.)`,
    },

    { t: "h2", text: "약한 답변과 그에 따라오는 꼬리 질문" },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I'm a hardworking and passionate person. I was born in Nagpur, did my schooling there, and then I did my B.Tech. I'm a quick learner and a team player.\n\n(저는 성실하고 열정적인 사람입니다. 나그푸르에서 태어나 그곳에서 학교를 다녔고, 그다음 B.Tech 학위를 마쳤습니다. 저는 빨리 배우고 팀워크가 좋습니다.)",
        },
        {
          who: "i",
          text: "What is one thing you have built or done that shows that?\n\n(그것을 보여 주는, 직접 만들었거나 해낸 일을 하나 말해 주시겠어요?)",
        },
      ],
      caption:
        "꼬리 질문은 첫 답변에서 빠진 근거를 요구합니다. 좋은 첫 답변에는 그 근거가 이미 들어 있습니다.",
    },
    {
      t: "p",
      text: "성실하다(hardworking), 열정적이다(passionate) 같은 말은 주장입니다. 숫자, 프로젝트, 결과는 근거이고, 면접관이 받아 적는 것은 근거입니다.",
    },

    { t: "h2", text: "흔한 실수" },
    {
      t: "ul",
      items: [
        "이력서를 한 줄씩 읽어 내려가는 것. 면접관은 이미 이력서를 가지고 있습니다.",
        "어린 시절이나 가족 배경부터 시작하는 것.",
        "2분을 넘기는 것. 아직 두 번째 직장 이야기를 하고 있다면 줄이세요.",
        "이 직무를 원하는 이유를 말하지 않고 끝내는 것.",
        `빈틈을 "um"(음)과 "so basically"(그러니까 기본적으로)로 채우는 것. [필러 워드 카운터](/tools/filler-word-counter)를 쓰면 얼마나 자주 그러는지 볼 수 있습니다.`,
      ],
    },

    { t: "h2", text: "소리 내어 연습하세요" },
    {
      t: "p",
      text: "세 가지 요점을 종이에 적은 다음, 답변을 소리 내어 말하면서 시간을 재세요. 보지 않고 세 번 해 보세요. 답변 뒤에 질문도 받아 보고 싶다면 [음성 모의면접](/voice-mock-interview)이 내가 한 말을 바탕으로 꼬리 질문을 합니다.",
    },

    { t: "h2", text: "자주 묻는 질문" },
    {
      t: "faq",
      items: [
        {
          q: "답변은 얼마나 길어야 하나요?",
          a: "60초에서 90초 사이입니다. 대학 취업 가이드들은 상한을 2분으로 봅니다. 보통의 말하기 속도라면 90초는 영어로 약 200단어입니다.",
        },
        {
          q: '"walk me through your resume"(이력서를 차례로 설명해 주세요)도 같은 질문인가요?',
          a: "거의 같습니다. 같은 세 부분을 사용하되, 면접관이 이력을 물어본 것이므로 과거에 시간을 더 쓰고 날짜순으로 풀어 가세요.",
        },
        {
          q: "취미나 가족 이야기를 해야 하나요?",
          a: "그중 하나가 이 직무를 원하는 이유를 설명해 줄 때만 하세요. 이 질문은 지원자로서의 나에 대한 것입니다. 어디서 태어났는지, 부모님이 무슨 일을 하시는지는 빼도 됩니다.",
        },
        {
          q: "경력이 전혀 없으면 어떻게 하나요?",
          a: "전공, 프로젝트 하나, 그리고 인턴십, 대회, 동아리 임원 활동처럼 수업 밖에서 한 일 하나를 사용하세요. 위의 신입 예시가 이 패턴을 따릅니다.",
        },
        {
          q: "답변을 외워야 하나요?",
          a: "세 가지 요점을 외우고, 말할 때마다 새로운 표현으로 말하세요. 한 글자도 틀리지 않게 외운 대본은 외워서 읊는 것처럼 들리고, 한 줄만 잊어도 답변 전체가 막힐 수 있습니다.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "World Economic Forum (2017)",
      title: "The 3 interview questions job seekers are most scared of being asked",
      url: "https://www.weforum.org/stories/jobs-and-the-future-of-work/the-3-interview-questions-job-seekers-are-most-scared-of-being-asked/",
      note: "구직자 약 6,000명을 대상으로 한 Totaljobs 설문을 소개합니다.",
    },
    {
      by: "Frieder, Van Iddekinge, Raymark (2016), Journal of Occupational and Organizational Psychology 89",
      title: "How quickly do interviewers reach decisions?",
      url: "https://doi.org/10.1111/joop.12118",
      note: "동료 심사를 거친 논문입니다. 수치는 면접관이 언제 결정했는지 스스로 보고한 것입니다.",
    },
    {
      by: "British Psychological Society Research Digest",
      title: "Do interviewers really make a hiring decision in the first four minutes?",
      url: "https://bps.org.uk/research-digest/do-interviewers-really-make-hiring-decision-first-four-minutes",
      note: "위 연구를 쉬운 말로 요약한 글입니다.",
    },
    {
      by: "Lily Zhang, The Muse, Time 재게재 (2015)",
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
