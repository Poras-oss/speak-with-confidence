import type { PageContent } from "../types";

const HEAD = ["질문", "확인하는 것", "예상 꼬리 질문"];

const page: PageContent = {
  title: "모의면접용 면접 질문 리스트와 답변 예시",
  description:
    "다섯 그룹으로 나눈 모의면접 면접 질문 20개와 각 질문이 확인하는 것, 예상 꼬리 질문, 답변 예시를 정리했습니다. 30분 연습 계획도 담았습니다.",
  h1: "모의면접 면접 질문 리스트와 답변",
  lead: "다섯 그룹으로 나눈 모의면접 면접 질문 20개입니다. 질문마다 무엇을 확인하는지와 예상되는 꼬리 질문을 정리했고, 답변 예시와 소리 내어 연습하는 30분 계획도 함께 담았습니다.",
  closing: "이 질문들을 소리로 듣고, 내가 한 말에 따라 달라지는 꼬리 질문까지 받아 보세요.",
  blocks: [
    { t: "h2", text: "정해진 목록으로 연습할 가치가 있는 이유" },
    {
      t: "p",
      text: "면접은 느껴지는 것보다 예측 가능합니다. 2022년의 한 메타분석은 흔히 쓰이는 선발 방법 가운데 모든 지원자에게 같은 질문을 하는 구조화 면접을 직무 성과를 가장 잘 예측하는 요인으로 꼽았습니다.[^1] 그래서 많은 고용주가 정해진 목록으로 면접을 진행하고, 같은 질문이 거듭해서 나옵니다.",
    },
    {
      t: "p",
      text: "예측할 수 없는 것은 꼬리 질문입니다. 구조화 면접 연구를 종합한 대표적인 리뷰 논문은 캐묻는 질문과 꼬리 질문을 별도의 주제로 다룹니다.[^4] 아래의 각 질문에는 나올 법한 꼬리 질문을 하나씩 붙였습니다.",
    },

    { t: "h2", text: "도입 질문" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Tell me about yourself (자기소개를 해 주세요)",
          "요약할 수 있는지, 직무와 관련된 이야기를 하는지",
          "Which of those are you proudest of? (그중 무엇이 가장 자랑스러운가요?)",
        ],
        [
          "Walk me through your resume (이력서를 차례로 설명해 주세요)",
          "경력이 하나의 이야기로 이어지는지",
          "Why did you leave that role? (그 자리는 왜 그만두었나요?)",
        ],
        [
          "Why are you looking for a new job? (왜 새 직장을 찾고 있나요?)",
          "동기, 그리고 고용주에 대해 어떻게 말하는지",
          "What would have made you stay? (무엇이 있었다면 남았을까요?)",
        ],
        [
          "What do you know about us? (저희 회사에 대해 무엇을 알고 있나요?)",
          "준비를 했는지",
          "What would you change about our product? (저희 제품에서 무엇을 바꾸고 싶은가요?)",
        ],
      ],
    },

    { t: "h2", text: "지원 동기와 적합성" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Why do you want this role? (왜 이 직무를 원하나요?)",
          "직무를 이해하고 있는지",
          "Which part of it will be hardest for you? (그중 어떤 부분이 가장 어려울 것 같나요?)",
        ],
        [
          "Why should we hire you? (왜 당신을 채용해야 하나요?)",
          "내 경험을 회사의 필요와 연결할 수 있는지",
          "What would the other candidates say? (다른 지원자들은 뭐라고 답할까요?)",
        ],
        [
          "What are your strengths? (강점은 무엇인가요?)",
          "근거가 뒷받침된 자기 이해",
          "Give me an example from this year (올해 있었던 사례를 하나 들어 주세요)",
        ],
        [
          "What is your biggest weakness? (가장 큰 약점은 무엇인가요?)",
          "솔직함, 그리고 피드백을 받아 행동으로 옮기는지",
          "When did it last cause a problem? (그 약점이 마지막으로 문제를 일으킨 것은 언제인가요?)",
        ],
      ],
    },

    { t: "h2", text: "행동 질문" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Tell me about a time you disagreed with a colleague (동료와 의견이 달랐던 경험을 말해 주세요)",
          "갈등을 어떻게 다루는지",
          "What did they think of the outcome? (그 동료는 결과를 어떻게 생각했나요?)",
        ],
        [
          "Describe a time you failed (실패한 경험을 말해 주세요)",
          "책임감과 배움",
          "What would you do differently? (지금이라면 무엇을 다르게 하겠습니까?)",
        ],
        [
          "Tell me about a time you led without authority (권한 없이 일을 이끌었던 경험을 말해 주세요)",
          "영향력",
          "Who resisted, and why? (누가 반대했고, 이유는 무엇이었나요?)",
        ],
        [
          "Describe a decision you made with incomplete information (정보가 부족한 상태에서 내린 결정을 말해 주세요)",
          "불확실한 상황에서의 판단력",
          "How did you know it was the right call? (그것이 옳은 결정이었다는 것을 어떻게 알았나요?)",
        ],
      ],
    },

    { t: "h2", text: "내 업무에 대한 질문" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Explain a project on your resume (이력서에 있는 프로젝트 하나를 설명해 주세요)",
          "이해의 깊이",
          "What was your part, separate from the team's? (팀이 한 일과 구분해서, 본인이 맡은 부분은 무엇이었나요?)",
        ],
        [
          "What was the hardest problem you solved? (해결한 문제 중 가장 어려웠던 것은 무엇인가요?)",
          "어떻게 추론하는지",
          "What else did you try first? (그 전에 먼저 시도한 다른 방법은 무엇이었나요?)",
        ],
        [
          "How did you measure success? (성공을 어떻게 측정했나요?)",
          "숫자를 기준으로 일하는지",
          "How was that number collected? (그 숫자는 어떻게 수집했나요?)",
        ],
        [
          "What would you do in your first 90 days? (입사 후 첫 90일 동안 무엇을 하겠습니까?)",
          "어떻게 계획하는지",
          "What if that takes twice as long? (그 일이 두 배로 오래 걸리면 어떻게 하겠습니까?)",
        ],
      ],
    },

    { t: "h2", text: "마무리 질문" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Where do you see yourself in five years? (5년 뒤 자신의 모습은 어떨 것 같나요?)",
          "직무에 맞는 포부",
          "What if that path is not available here? (그 경로가 이곳에 없다면 어떻게 하겠습니까?)",
        ],
        [
          "What are your salary expectations? (희망 연봉은 얼마인가요?)",
          "예산과 맞는지",
          "How did you arrive at that figure? (그 금액은 어떻게 산정했나요?)",
        ],
        [
          "When can you join? (언제 입사할 수 있나요?)",
          "퇴사 통보 기간과 다른 회사의 제안",
          "Can that be shortened? (그 기간을 줄일 수 있나요?)",
        ],
        [
          "Do you have any questions for us? (저희에게 궁금한 점이 있나요?)",
          "관심, 그리고 무엇을 중요하게 여기는지",
          "없습니다. 이 질문은 내가 이끌어 가는 차례입니다.",
        ],
      ],
    },
    {
      t: "p",
      text: `이 가운데 세 개는 지원자들이 가장 두려워하는 질문입니다. 구직자 약 6,000명을 대상으로 한 Totaljobs 설문에서 상위 세 개는 "why should I hire you?"(왜 당신을 채용해야 하나요?), "tell me about yourself"(자기소개를 해 주세요), "what is your biggest weakness?"(가장 큰 약점은 무엇인가요?)였습니다.[^2] 연습은 이 질문들부터 시작하세요.`,
    },

    { t: "h2", text: "답변 예시" },

    { t: "h3", text: "Why should we hire you? (왜 당신을 채용해야 하나요?)" },
    {
      t: "answer",
      text: `"You need someone who can take over the reporting pipeline without a long handover. I built and ran the same kind of pipeline at my current company for two years, moving it from weekly manual exports to a daily automated job, and I have already worked with the warehouse you use."\n\n(귀사에는 긴 인수인계 없이 리포팅 파이프라인을 넘겨받을 수 있는 사람이 필요합니다. 저는 현재 회사에서 같은 종류의 파이프라인을 2년 동안 구축하고 운영하면서 매주 수동으로 내보내던 작업을 매일 도는 자동화 작업으로 바꿨고, 귀사가 쓰는 데이터 웨어하우스도 이미 다뤄 보았습니다.)`,
    },

    { t: "h3", text: "Describe a time you failed (실패한 경험을 말해 주세요)" },
    {
      t: "answer",
      text: `"Last year I launched an email campaign to 40,000 customers with a broken discount code. I had tested the email but not the checkout. We fixed it within two hours and honoured the discount manually for 300 orders. Since then nothing I send goes out until someone else has completed a purchase with it."\n\n(작년에 저는 작동하지 않는 할인 코드가 들어간 이메일 캠페인을 고객 40,000명에게 발송했습니다. 이메일은 테스트했지만 결제 과정은 테스트하지 않았습니다. 저희는 두 시간 안에 문제를 고쳤고 주문 300건에는 할인을 수동으로 적용해 드렸습니다. 그 뒤로 제가 보내는 것은 다른 사람이 그 코드로 구매를 끝까지 마쳐 보기 전에는 발송되지 않습니다.)`,
    },
    {
      t: "p",
      text: "이 답변은 STAR, 즉 상황(situation), 과제(task), 행동(action), 결과(result)를 따릅니다. DDI는 자사가 1974년에 이 형식을 도입했다고 밝히고 있습니다.[^3] 사람들이 빠뜨리는 부분은 결과이므로, 그 뒤에 무엇이 달라졌는지 말하세요.",
    },

    { t: "h3", text: "What is your biggest weakness? (가장 큰 약점은 무엇인가요?)" },
    {
      t: "answer",
      text: `"I tend to go quiet in large meetings and send my thoughts afterwards, by which time the decision is made. I now prepare one point before every meeting and make it in the first ten minutes."\n\n(저는 큰 회의에서는 말이 없어지고 생각을 나중에 따로 보내는 편인데, 그때는 이미 결정이 내려진 뒤입니다. 지금은 회의 전마다 요점 하나를 준비해서 첫 10분 안에 말합니다.)`,
    },
    {
      t: "p",
      text: `더 자세한 가이드: ["tell me about yourself"에 답하는 방법](/guides/tell-me-about-yourself)과 [HR 면접 질문](/guides/hr-interview-questions).`,
    },

    { t: "h2", text: "30분 연습 계획" },
    {
      t: "ol",
      items: [
        "5분. 그룹마다 질문을 하나씩 고르고 각각 요점 세 개를 적습니다.",
        "15분. 누군가에게 다섯 질문을 소리 내어 묻고 꼬리 질문도 하나씩 해 달라고 부탁합니다. 녹음합니다.",
        "5분. 가장 약했던 답변만 다시 들어 봅니다.",
        "5분. 그 질문에 다시 답합니다.",
      ],
    },
    {
      t: "p",
      text: "가장 강한 내용을 앞쪽에 배치하세요. 실제 면접 691건을 다룬 한 연구에서 면접관들 스스로의 보고에 따르면 결정의 약 60%가 첫 15분 안에 내려졌습니다.[^5]",
    },
    {
      t: "p",
      text: "질문해 줄 사람이 없다면 [음성 모의면접](/voice-mock-interview)이 그 역할을 하고 내가 한 말을 글로 정리해 줍니다. 모의면접이 처음이라면 [모의면접이란 무엇인지](/guides/what-is-a-mock-interview) 읽어 보세요.",
    },

    { t: "h2", text: "자주 묻는 질문" },
    {
      t: "faq",
      items: [
        {
          q: "모의면접 한 번에 질문은 몇 개가 적당한가요?",
          a: "한 번에 다섯 개에서 일곱 개면 충분합니다. 꼬리 질문까지 포함해 15~25분이 걸리고, 가장 약했던 답변을 다시 해 볼 힘이 남습니다.",
        },
        {
          q: "답변을 글로 적어 두어야 하나요?",
          a: "답변마다 요점 세 개만 적고 그 이상은 적지 마세요. 전체 대본을 쓰면 외워서 읊는 것처럼 들리고, 어차피 꼬리 질문이 나오면 대본에서 벗어나게 됩니다.",
        },
        {
          q: "제 직무에 맞는 질문은 어디서 구하나요?",
          a: `채용 공고에서 구하세요. 요구 사항 하나하나를 질문으로 바꾸면 됩니다. "experience with stakeholder management"(이해관계자 관리 경험)는 "tell me about a time you managed a difficult stakeholder"(까다로운 이해관계자를 상대했던 경험을 말해 주세요)가 됩니다.`,
        },
        {
          q: "누가 질문해 주는 것이 좋은가요?",
          a: "꼬리 질문을 해 줄 사람이면 누구든 좋습니다. 친구, 멘토, AI 면접관 모두 괜찮습니다. 목록을 혼자 읽는 것은 효과가 없습니다. 아무도 되묻지 않기 때문입니다.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Sackett, Zhang, Berry, Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "동료 심사를 거친 메타분석입니다.",
    },
    {
      by: "World Economic Forum (2017)",
      title: "The 3 interview questions job seekers are most scared of being asked",
      url: "https://www.weforum.org/stories/jobs-and-the-future-of-work/the-3-interview-questions-job-seekers-are-most-scared-of-being-asked/",
      note: "구직자 약 6,000명을 대상으로 한 Totaljobs 설문을 소개합니다.",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "이 방법의 유래에 대한 회사 자체의 설명입니다.",
    },
    {
      by: "Levashina, Hartwell, Morgeson, Campion (2014), Personnel Psychology 67",
      title:
        "The structured employment interview: narrative and quantitative review of the research literature",
      url: "https://doi.org/10.1111/peps.12052",
      note: "동료 심사를 거친 리뷰 논문입니다. 캐묻는 질문과 꼬리 질문을 다룹니다.",
    },
    {
      by: "Frieder, Van Iddekinge, Raymark (2016), Journal of Occupational and Organizational Psychology 89",
      title: "How quickly do interviewers reach decisions?",
      url: "https://doi.org/10.1111/joop.12118",
      note: "동료 심사를 거친 논문입니다.",
    },
  ],
};

export default page;
