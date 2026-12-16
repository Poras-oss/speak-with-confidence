import type { PageContent } from "../types";

const page: PageContent = {
  title: "HR 면접 질문과 답변 예시: 신입과 경력",
  description:
    "자주 나오는 HR 면접 질문 12개와 면접관이 각 질문으로 확인하는 것, 답변 예시를 정리했습니다. 연봉, 퇴사 통보 기간, 경력 공백도 다룹니다.",
  h1: "HR 면접 질문과 답변",
  lead: "HR 면접은 지원 동기, 행동, 급여, 입사 조건을 확인합니다. 만날 가능성이 높은 면접 질문 12개와 면접관이 각 질문으로 확인하는 것, 그리고 내 상황에 맞게 고쳐 쓸 수 있는 답변 예시를 소개합니다.",
  closing:
    "가장 어렵게 느껴지는 HR 면접 질문을 골라 소리 내어 답해 보세요. 답변이 모호하면 면접관이 꼬리 질문을 합니다.",
  blocks: [
    { t: "h2", text: "질문이 이렇게 예측 가능한 이유" },
    {
      t: "p",
      text: "많은 HR 팀은 일부러 모든 지원자에게 같은 질문을 합니다. Journal of Applied Psychology에 실린 2022년 메타분석은 흔히 쓰이는 채용 방법 가운데 구조화 면접, 즉 모든 지원자가 같은 질문을 받고 같은 방식으로 채점되는 면접을 직무 성과를 가장 잘 예측하는 요인으로 꼽았습니다.[^1][^2] 이런 예측 가능성은 지원자에게 유리합니다. 알려진 목록에 맞춰 준비할 수 있기 때문입니다.",
    },
    {
      t: "p",
      text: `아래 질문 가운데 세 개는 지원자들이 가장 두려워하는 질문이기도 합니다. 구직자 약 6,000명을 대상으로 한 Totaljobs 설문에서 "why should I hire you?"(왜 당신을 채용해야 하나요?), "tell me about yourself"(자기소개를 해 주세요), "what is your biggest weakness?"(가장 큰 약점은 무엇인가요?)가 상위를 차지했습니다.[^3]`,
    },

    { t: "h2", text: "나에 대한 질문" },
    { t: "h3", text: "Tell me about yourself (자기소개를 해 주세요)" },
    {
      t: "p",
      text: "HR이 확인하는 것: 1분 안에 자신을 요약하면서 직무에서 벗어나지 않을 수 있는지입니다. 현재, 과거, 미래 순서로 60~90초 안에 말하세요.",
    },
    {
      t: "answer",
      text: `"I'm a final-year commerce student at Christ University. I spent last summer interning in accounts payable at a retail company, where I reconciled about 200 vendor invoices a week. I'm applying here because I want to start in a finance team that trains analysts on live accounts."\n\n(저는 Christ University 상경계열 졸업반 학생입니다. 지난여름에는 한 유통 회사의 매입채무 부서에서 인턴으로 일하며 매주 거래처 송장 약 200건을 대사했습니다. 실제 계정을 맡기며 애널리스트를 교육하는 재무팀에서 일을 시작하고 싶어 이곳에 지원했습니다.)`,
    },
    { t: "h3", text: "What are your strengths? (강점은 무엇인가요?)" },
    {
      t: "p",
      text: "HR이 확인하는 것: 자신이 무엇을 잘하는지 알고 그것을 증명할 수 있는지입니다. 직무에 필요한 강점 한두 가지를 꼽고 각각 사례를 붙이세요.",
    },
    {
      t: "answer",
      text: `"I'm careful with detail. In my internship I found a duplicate payment of ₹1.8 lakh that had passed two earlier checks, because I matched invoice numbers against the bank file instead of the summary sheet."\n\n(저는 세부 사항을 꼼꼼히 챙깁니다. 인턴으로 일할 때 앞선 두 번의 검토를 통과한 ₹1.8 lakh(인도 단위로 18만 루피)의 중복 지급을 찾아냈는데, 요약 시트가 아니라 은행 파일과 송장 번호를 대조했기 때문입니다.)`,
    },
    { t: "h3", text: "What is your biggest weakness? (가장 큰 약점은 무엇인가요?)" },
    {
      t: "p",
      text: "HR이 확인하는 것: 자기 인식, 그리고 피드백을 받아 행동으로 옮기는지입니다. 직무의 핵심과는 거리가 있는 실제 약점을 고르고, 그것을 어떻게 고쳐 가고 있는지 말하세요.",
    },
    {
      t: "answer",
      text: `"I used to take on tasks without asking how urgent they were, and then miss the ones that mattered. I now ask for a deadline every time and keep a single list ordered by date."\n\n(예전에는 얼마나 급한 일인지 묻지 않고 업무를 맡았다가 정작 중요한 일을 놓치곤 했습니다. 지금은 매번 마감일을 물어보고, 날짜순으로 정리한 목록 하나로 관리합니다.)`,
    },
    {
      t: "p",
      text: `이 가운데 첫 번째 질문은 더 자세한 가이드가 있습니다. ["tell me about yourself"에 답하는 방법](/guides/tell-me-about-yourself)을 참고하세요.`,
    },

    { t: "h2", text: "지원 동기에 대한 질문" },
    { t: "h3", text: "Why do you want to work here? (왜 이곳에서 일하고 싶은가요?)" },
    {
      t: "p",
      text: "HR이 확인하는 것: 회사에 대해 알아보았는지, 아니면 아무 곳에나 지원하고 있는지입니다. 회사에 관한 구체적인 사실 하나를 들고, 그것을 내가 하고 싶은 일과 연결하세요.",
    },
    {
      t: "answer",
      text: `"You moved your support team to regional languages last year. I speak Kannada and Hindi, and I'd like to work somewhere that treats that as part of the job."\n\n(귀사는 작년에 고객 지원팀을 지역 언어로 응대하도록 전환했습니다. 저는 칸나다어와 힌디어를 할 줄 알고, 그것을 업무의 일부로 여기는 곳에서 일하고 싶습니다.)`,
    },
    { t: "h3", text: "Why should we hire you? (왜 당신을 채용해야 하나요?)" },
    {
      t: "p",
      text: "HR이 확인하는 것: 내 경험을 회사의 필요와 연결할 수 있는지입니다. 직무에 필요한 것을 먼저 말하고, 내가 해 본 일 가운데 그것에 가장 가까운 것을 말하세요.",
    },
    {
      t: "answer",
      text: `"The role needs someone who can handle a high volume of customer calls without losing accuracy. I handled about 60 calls a day in my last job with a quality score above 95% for six months."\n\n(이 직무에는 많은 고객 전화를 정확도를 잃지 않고 처리할 수 있는 사람이 필요합니다. 저는 이전 직장에서 하루 약 60통의 전화를 처리하면서 6개월 동안 품질 점수 95% 이상을 유지했습니다.)`,
    },
    {
      t: "h3",
      text: "Where do you see yourself in five years? (5년 뒤 자신의 모습은 어떨 것 같나요?)",
    },
    {
      t: "p",
      text: "HR이 확인하는 것: 이 분야에 머물며 성장할 계획이 있는지입니다. 갖추고 싶은 역량과 맡고 싶은 책임을 설명하되, 약속할 수 없는 직함은 말하지 마세요.",
    },
    {
      t: "answer",
      text: `"I'd like to be leading a small team in this function, having first become the person others come to for the difficult cases."\n\n(먼저 어려운 건이 생기면 다른 사람들이 찾아오는 사람이 되고, 그런 다음 이 직무에서 작은 팀을 이끌고 싶습니다.)`,
    },

    { t: "h2", text: "행동 질문" },
    {
      t: "h3",
      text: "Tell me about a time you disagreed with a colleague (동료와 의견이 달랐던 경험을 말해 주세요)",
    },
    {
      t: "p",
      text: "HR이 확인하는 것: 업무 관계에 갈등이 생겼을 때 어떻게 행동하는지입니다. 상황, 과제, 행동, 결과 순서로 말하세요. 시간의 대부분은 내가 한 일에 쓰세요.",
    },
    {
      t: "answer",
      text: `"A teammate and I disagreed on whether to delay a release for a bug. I wrote down the cost of each option, we took both to our lead, and we shipped with the fix two days late. We still work together."\n\n(팀 동료와 저는 버그 때문에 출시를 미룰지를 두고 의견이 달랐습니다. 제가 각 선택지의 비용을 정리했고, 둘이 함께 두 가지 안을 리드에게 가져갔으며, 수정 사항을 반영해 이틀 늦게 출시했습니다. 저희는 지금도 함께 일하고 있습니다.)`,
    },
    { t: "h3", text: "Describe a failure (실패한 경험을 말해 주세요)" },
    {
      t: "p",
      text: "HR이 확인하는 것: 책임을 지고 거기서 배우는지입니다. 원인이 분명한 실제 실패를 고르고, 그 뒤에 무엇을 바꿨는지로 마무리하세요.",
    },
    {
      t: "answer",
      text: `"I missed a client deadline because I had not confirmed a dependency with another team. Since then I ask for written confirmation of every dependency in the first week."\n\n(다른 팀에 의존하는 작업을 미리 확인하지 않아 고객사 마감을 놓친 적이 있습니다. 그 뒤로는 첫 주에 모든 의존 사항에 대해 서면 확인을 요청합니다.)`,
    },
    { t: "h3", text: "How do you handle pressure? (압박감은 어떻게 다루나요?)" },
    {
      t: "p",
      text: "HR이 확인하는 것: 나만의 방법입니다. 누구나 잘 다룬다고 말하기 때문입니다. 일이 쌓였을 때 첫 한 시간 동안 무엇을 하는지 설명하세요.",
    },
    {
      t: "answer",
      text: `"I list everything, mark what is due today, and tell my manager early if two things cannot both be done. During quarter close I did that daily and we filed on time."\n\n(모든 일을 목록으로 적고, 오늘 마감인 일을 표시하고, 두 가지를 모두 끝낼 수 없으면 매니저에게 일찍 알립니다. 분기 결산 기간에 매일 그렇게 했고 저희는 제때 제출했습니다.)`,
    },
    {
      t: "p",
      text: `"tell me about a time"(~했던 경험을 말해 주세요)으로 시작하는 질문은 행동 질문입니다. 과거에 한 행동이 앞으로 할 행동을 예측한다는 생각에 바탕을 두고 있습니다. 흔히 쓰는 답변 방식은 STAR, 즉 상황(situation), 과제(task), 행동(action), 결과(result)입니다. DDI는 자사가 1974년에 Targeted Selection 면접 시스템의 일부로 이 형식을 도입했다고 밝히고 있습니다.[^4]`,
    },

    { t: "h2", text: "급여와 입사에 대한 질문" },
    { t: "h3", text: "What are your salary expectations? (희망 연봉은 얼마인가요?)" },
    {
      t: "p",
      text: "HR이 확인하는 것: 내가 말하는 금액이 회사 예산에 맞는지입니다. 해당 직무와 도시의 시장 수준을 근거로 범위를 제시하세요. 인도에서는 고정급을 말하는 것인지 총 CTC(Cost to Company, 회사가 부담하는 총보상)를 말하는 것인지 밝히세요.",
    },
    {
      t: "answer",
      text: `"Based on what I've seen for this role in Bengaluru, I'm looking at ₹9 to 11 lakh fixed. I'm open to discussing how the total package is structured."\n\n(벵갈루루에서 이 직무에 대해 제가 확인한 수준을 바탕으로, 고정급 ₹9~11 lakh(인도 단위로 90만~110만 루피)를 생각하고 있습니다. 전체 보상 패키지를 어떻게 구성할지는 열어 두고 논의하고 싶습니다.)`,
    },
    { t: "h3", text: "What is your notice period? (퇴사 통보 기간은 얼마나 되나요?)" },
    {
      t: "p",
      text: "HR이 확인하는 것: 얼마나 빨리 입사할 수 있는지입니다. 계약서에 적힌 기간을 말하고, 기간을 줄이거나 금전으로 대신하는 바이아웃(buyout)이 가능한지도 말하세요.",
    },
    {
      t: "answer",
      text: `"My notice period is 90 days. My manager has agreed to release me in 60 if the handover is complete."\n\n(제 퇴사 통보 기간은 90일입니다. 인수인계가 끝나면 60일 만에 보내 주기로 매니저가 동의했습니다.)`,
    },
    {
      t: "h3",
      text: "Can you explain this gap in your resume? (이력서의 이 공백을 설명해 주시겠어요?)",
    },
    {
      t: "p",
      text: "HR이 확인하는 것: 공백 뒤에 문제가 숨어 있는지입니다. 이유를 한 문장, 그 기간에 한 일을 한 문장으로 말한 다음 직무 이야기로 돌아가세요.",
    },
    {
      t: "answer",
      text: `"I took eight months off to care for a parent. In that time I finished an AWS certification, and I'm now ready to work full time."\n\n(부모님을 돌보느라 8개월 동안 일을 쉬었습니다. 그 기간에 AWS 자격증을 취득했고, 이제 풀타임으로 일할 준비가 되어 있습니다.)`,
    },
    {
      t: "p",
      text: "퇴사 통보 기간 질문은 대부분의 시장보다 인도에서 더 중요합니다. TCS는 2016년에 인도 직원의 퇴사 통보 기간을 90일로 바꿨고,[^6] 한 업계 분석에 따르면 인도 IT 직무 세 곳 가운데 거의 한 곳이 90일을 적용하고 있었습니다.[^7] 통보 기간이 길다면 바이아웃이나 조기 퇴사가 가능한지 일찍 말하세요.",
    },

    { t: "h2", text: "모호한 답변과 그에 따라오는 꼬리 질문" },
    {
      t: "talk",
      lines: [
        { who: "i", text: "What are your strengths?\n\n(강점은 무엇인가요?)" },
        {
          who: "y",
          text: "I'm a hard worker and a good team player. I always give 100 percent.\n\n(저는 열심히 일하고 팀워크가 좋은 사람입니다. 언제나 100퍼센트를 다합니다.)",
        },
        {
          who: "i",
          text: "Give me one example from the last six months.\n\n(지난 6개월 사이의 사례를 하나 들어 주세요.)",
        },
      ],
      caption:
        "모든 강점에는 뒷받침하는 사례가 필요합니다. 사례를 먼저 준비하면 주장은 저절로 따라옵니다.",
    },

    { t: "h2", text: "신입이라면" },
    {
      t: "p",
      text: "인도의 India Skills Report 2026은 Wheebox Global Employability Test를 바탕으로 인도 대졸자의 취업 가능성을 56.35%로 제시했습니다.[^5] 내세울 경력이 없을 때 HR 면접에서 내가 통제할 수 있는 것은 프로젝트를 얼마나 분명하게 말하는지와 기대 수준이 얼마나 현실적인지입니다. 직접 만든 부분을 포함해 1분 안에 설명할 수 있는 프로젝트를 하나 준비해 두세요.",
    },

    { t: "h2", text: "준비 방법" },
    {
      t: "ol",
      items: [
        "행동 질문마다 사례를 하나씩 적으세요. 보통 사례 세 개면 모든 질문에 대응할 수 있습니다.",
        "통화 전에 해당 직무와 도시의 시장 급여 범위를 알아 두세요.",
        "오퍼 레터에서 퇴사 통보 기간과 의무 재직 약정(bond)이 있는지 확인하세요.",
        "답변을 소리 내어 말해 보세요. [음성 모의면접](/voice-mock-interview)이 질문을 하고 꼬리 질문도 합니다.",
      ],
    },

    { t: "h2", text: "자주 묻는 질문" },
    {
      t: "faq",
      items: [
        {
          q: "HR 면접은 기술 면접과 어떻게 다른가요?",
          a: "기술 면접은 그 일을 할 수 있는지를 평가합니다. HR 면접은 조직에 잘 맞을지, 오래 다닐지, 조건을 받아들일지를 평가합니다. 지원 동기, 행동, 급여, 입사일을 다룹니다.",
        },
        {
          q: "신입은 무엇이 달라지나요?",
          a: "퇴사 통보 기간이나 이전 직장 대신 대학 프로젝트, 근무지 이동, 교대 근무 시간, 의무 재직 약정에 대한 질문을 받습니다. 프로젝트와 인턴 경험을 사례로 사용하세요.",
        },
        {
          q: "경력직은 무엇이 달라지나요?",
          a: "이직하려는 이유, 현재 급여, 퇴사 통보 기간, 업무 중 특정 상황에 어떻게 대처했는지에 대한 질문이 더 많이 나옵니다.",
        },
        {
          q: "마지막에 질문을 해야 하나요?",
          a: "네. 두 개면 충분합니다. 이 직무에서 첫 3개월이 어떤 모습인지, 그리고 성과를 어떻게 평가하는지 물어보세요.",
        },
        {
          q: "HR 면접에서 탈락할 수도 있나요?",
          a: "네. 흔한 이유는 예산을 크게 넘는 희망 급여, 너무 늦은 입사 가능일, 또는 앞선 면접에서 한 말과 어긋나는 답변입니다.",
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
      by: "Society for Industrial and Organizational Psychology",
      title: "Is cognitive ability the best predictor of job performance?",
      url: "https://www.siop.org/tip-article/is-cognitive-ability-the-best-predictor-of-job-performance",
      note: "위 메타분석을 요약한 글입니다.",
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
      by: "Careers360 (2025)",
      title: "India Skills Report 2026: employability reaches 56.35%",
      url: "https://news.careers360.com/india-skills-report-2026-employability-56-35-pc-ai-tools-digital-gig-economy-workforce-global-talent-hub",
      note: "Wheebox ETS 보고서에 대한 인도 언론 보도입니다.",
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
