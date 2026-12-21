import type { PageContent } from "../types";

const page: PageContent = {
  title: "STAR 기법 면접 답변법: 예시와 템플릿",
  description:
    "STAR 기법이 무엇인지, 각 부분을 얼마나 길게 말해야 하는지, 빈칸을 채워 쓰는 템플릿, 답변 예시 3개, STAR 답변을 약하게 만드는 실수를 정리했습니다.",
  h1: "면접 STAR 기법: 예시와 템플릿",
  lead: "STAR 기법(STAR method)은 과거 경험을 묻는 면접 질문에 situation(상황), task(과제), action(행동), result(결과)의 네 부분으로 답하는 방법입니다. 앞의 두 부분에는 두 문장 정도만 쓰고, 시간의 대부분을 행동에 쓰고, 숫자가 들어간 결과로 끝내세요.",
  closing: "STAR 답변을 하나 써 본 다음, 빠뜨린 부분을 묻는 면접관에게 소리 내어 말해 보세요.",
  blocks: [
    { t: "h2", text: "STAR의 뜻" },
    {
      t: "table",
      head: ["부분", "말할 내용", "답변에서 차지하는 비중"],
      rows: [
        ["Situation(상황)", "언제 어디서 있었던 일인지 한두 문장으로.", "약 10%"],
        ["Task(과제)", "내가 책임진 일, 또는 목표.", "약 10%"],
        [
          "Action(행동)",
          '내가 한 일을 단계별로. "we"(우리)가 아니라 "I"(저)로 말하세요.',
          "약 60%",
        ],
        ["Result(결과)", "무엇이 달라졌는지 숫자와 함께, 그리고 무엇을 배웠는지.", "약 20%"],
      ],
    },
    {
      t: "p",
      text: "이 비중은 참고용입니다. 행동이 답변의 대부분, 많게는 말하는 시간의 60%를 차지해야 한다는 일반적인 조언을 따랐습니다.[^1]",
    },

    { t: "h2", text: "이 기법의 유래" },
    {
      t: "p",
      text: "리더십 컨설팅 회사인 DDI는 자사의 행동 면접 시스템인 Targeted Selection의 일부로 1974년에 STAR를 도입했다고 밝히고 있습니다.[^2] 지금은 대학 취업 지원 센터들이 행동 질문 답변을 구성하는 기본 방법으로 지원자에게 가르칩니다.[^4]",
    },
    {
      t: "p",
      text: "면접 연구들을 종합한 메타분석에 따르면 과거 행동에 대한 질문이 어떻게 할 것인지 묻는 질문보다 직무 성과를 더 잘 예측하며,[^3] 면접관이 이런 질문을 계속 하는 것도 그래서입니다.",
    },

    { t: "h2", text: "빈칸을 채워 쓰는 템플릿" },
    {
      t: "ol",
      items: [
        'Situation(상황): "At [company or course], in [month and year], [what was happening]." ([회사 또는 수업]에서 [연월]에 [당시 벌어지던 일].)',
        'Task(과제): "I was responsible for [goal], and the problem was [obstacle]." (저는 [목표]를 맡았고, 문제는 [장애물]이었습니다.)',
        'Action(행동): "First I [step]. Then I [step]. When [complication], I [step]." (먼저 [단계]를 했습니다. 그다음 [단계]를 했습니다. [돌발 상황]이 생겼을 때는 [단계]를 했습니다.)',
        'Result(결과): "As a result, [number changed from X to Y]. Since then I [what you do differently]." (그 결과 [숫자가 X에서 Y로 바뀌었습니다]. 그 뒤로 저는 [달라진 일하는 방식].)',
      ],
    },
    {
      t: "p",
      text: "초안을 [STAR 답변 체커](/tools/star-answer-checker)에 붙여 넣으면 어떤 부분이 들어 있는지와 답변을 말하는 데 얼마나 걸리는지 볼 수 있습니다.",
    },

    { t: "h2", text: "답변 예시 세 가지" },
    {
      t: "h3",
      text: '경력직: "Tell me about a time you improved a process" (프로세스를 개선한 경험을 말해 주세요)',
    },
    {
      t: "answer",
      text: `"At my last company, in early 2026, our release process took a full day and failed about one time in four. I owned the deployment pipeline. I timed each stage for two weeks and found that manual database checks took five of the eight hours. I wrote scripts for the three checks we ran every time, added them to the pipeline, and kept one manual review for schema changes. As a result, releases dropped from eight hours to ninety minutes and failures fell to about one in twenty. Since then I measure a process before I change it."\n\n(이전 회사에서 2026년 초에 저희 릴리스 절차는 하루가 꼬박 걸렸고 네 번에 한 번꼴로 실패했습니다. 배포 파이프라인은 제 담당이었습니다. 2주 동안 단계별 소요 시간을 재 보니 8시간 중 5시간이 수동 데이터베이스 점검에 쓰이고 있었습니다. 매번 하던 점검 세 가지를 스크립트로 만들어 파이프라인에 넣었고, 스키마 변경에 대해서만 수동 검토를 하나 남겼습니다. 그 결과 릴리스 시간은 8시간에서 90분으로 줄었고 실패는 스무 번에 한 번 정도로 떨어졌습니다. 그 뒤로 저는 프로세스를 바꾸기 전에 먼저 측정합니다.)`,
    },
    {
      t: "h3",
      text: '신입: "Tell me about a time you worked in a team" (팀으로 일한 경험을 말해 주세요)',
    },
    {
      t: "answer",
      text: `"In my final-year project, four of us built an attendance app for our department, and two weeks before the deadline we had no working login. I was responsible for the backend. I listed what was blocking each person, found that we were all waiting on one database design, and proposed we freeze it that evening. I then paired with the teammate building the login screen for two days until it worked. We submitted on time, the department used the app for the next semester, and I learned to settle shared decisions early."\n\n(졸업 프로젝트에서 저희 네 명은 학과용 출석 앱을 만들었는데, 마감 2주 전까지 로그인이 작동하지 않았습니다. 저는 백엔드를 맡고 있었습니다. 각자 무엇 때문에 막혀 있는지 적어 보니 모두가 데이터베이스 설계 하나를 기다리고 있었고, 그날 저녁에 설계를 확정하자고 제안했습니다. 그런 다음 로그인 화면을 만들던 팀원과 이틀 동안 함께 작업해 로그인이 작동하게 했습니다. 저희는 제때 제출했고, 학과는 다음 학기에 그 앱을 사용했으며, 저는 함께 내려야 하는 결정은 일찍 정해야 한다는 것을 배웠습니다.)`,
    },
    {
      t: "h3",
      text: '고객 응대: "Tell me about a difficult customer" (응대하기 어려웠던 고객에 대해 말해 주세요)',
    },
    {
      t: "answer",
      text: `"Last year a client called three times in one morning because an invoice had been charged twice. I handled their account. I confirmed the duplicate in our billing system while they were on the line, told them the refund would take three working days, and emailed the confirmation before we hung up. I then checked their other invoices and found a second duplicate they had not noticed. Both were refunded that week, the client renewed two months later, and I reported the bug that had caused it."\n\n(작년에 한 고객사가 송장 한 건이 두 번 청구되었다며 오전에만 세 번 전화했습니다. 제가 그 고객사 담당이었습니다. 통화 중에 저희 청구 시스템에서 중복 청구를 확인했고, 환불에 영업일 기준 3일이 걸린다고 안내했으며, 전화를 끊기 전에 확인 이메일을 보냈습니다. 그런 다음 그 고객사의 다른 송장도 확인해 고객이 알아채지 못한 두 번째 중복 청구를 찾았습니다. 두 건 모두 그 주에 환불되었고, 고객사는 두 달 뒤 계약을 갱신했으며, 저는 원인이 된 버그를 보고했습니다.)`,
    },

    { t: "h2", text: "약한 STAR 답변과 그에 따라오는 꼬리 질문" },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "Our team was behind on a project, so we all worked hard, communicated better, and we delivered it on time.\n\n(저희 팀은 프로젝트 일정이 밀려 있었고, 그래서 모두 열심히 일하고 소통을 더 잘해서 제때 끝냈습니다.)",
        },
        {
          who: "i",
          text: "What did you personally do that changed the outcome?\n\n(결과를 바꾼 일 가운데 본인이 직접 한 것은 무엇인가요?)",
        },
      ],
      caption: "이 답변에는 상황과 결과는 있지만 행동이 없습니다.",
    },

    { t: "h2", text: "STAR 답변을 약하게 만드는 실수" },
    {
      t: "ul",
      items: [
        "상황 설명이 너무 긴 것. 30초가 지났는데 아직 배경을 설명하고 있다면 줄이세요.",
        '처음부터 끝까지 "we"(우리)로 말하는 것. 면접관은 나를 채용하려는 것이므로 내가 한 일을 말하세요.',
        '결과가 없거나, 결과에 숫자가 없는 것. "It went well"(잘 됐습니다)은 결과가 아닙니다.',
        "내 것이 아닌 결과. 내가 없었어도 같은 결과가 나왔을 일이라면 다른 이야기를 고르세요.",
        "외워서 읊는 것. 네 가지 요점을 익히고 말할 때마다 새로운 표현으로 말하세요.",
      ],
    },

    { t: "h2", text: "들을 수 있는 변형" },
    {
      t: "p",
      text: "CAR(challenge, action, result: 도전, 행동, 결과)는 상황과 과제를 하나로 합친 것입니다. STAR-L 또는 STARR는 끝에 배운 점이나 돌아보기를 더합니다. 모두 같은 생각에서 나온 것이어서 하나에 맞는 답변은 나머지에도 맞습니다.",
    },

    { t: "h2", text: "STAR를 쓸 때와 쓰지 말아야 할 때" },
    {
      t: "p",
      text: '과거에 있었던 일을 묻는 질문이라면 어디에나 쓰세요. [행동 면접 질문](/guides/behavioral-interview-questions)과 기술 면접의 "tell me about a project"(프로젝트 하나를 말해 주세요)가 여기에 해당합니다. "why do you want this role"(왜 이 직무를 원하나요)이나 "where do you see yourself in five years"(5년 뒤 자신의 모습은 어떨 것 같나요)처럼 의견이나 계획을 묻는 질문에는 억지로 끼워 맞추지 마세요. 그런 질문에는 바로 답해야 합니다.',
    },

    { t: "h2", text: "자주 묻는 질문" },
    {
      t: "faq",
      items: [
        {
          q: "STAR는 무엇의 약자인가요?",
          a: "Situation(상황), task(과제), action(행동), result(결과)입니다.",
        },
        {
          q: "STAR 답변은 얼마나 길어야 하나요?",
          a: "말로 했을 때 1분에서 2분이며, 영어로 대략 150~300단어입니다.",
        },
        {
          q: "상황과 과제는 어떻게 다른가요?",
          a: "상황은 누구라도 설명할 수 있는 배경입니다. 과제는 그 안에서 내가 책임진 부분입니다. 둘을 나누기 어렵다면 각각 한 문장씩만 말하고 넘어가세요.",
        },
        {
          q: "서류 지원서에도 STAR를 쓸 수 있나요?",
          a: "네. 지원서의 역량 문항에 잘 맞습니다. 같은 비중을 유지하고 분량 제한을 지키세요.",
        },
        {
          q: "결과가 나빴다면 어떻게 하나요?",
          a: "그렇다고 말한 다음, 무엇을 배웠고 무엇을 바꿨는지 말하세요. 실패를 분명하게 설명한 답변은 많은 행동 질문에 좋은 답이 됩니다.",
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
      note: "이 방법의 유래에 대한 회사 자체의 설명입니다.",
    },
    {
      by: "Taylor, Small (2002), Journal of Occupational and Organizational Psychology 75",
      title:
        "Asking applicants what they would do versus what they did do: a meta-analytic comparison of situational and past behaviour employment interview questions",
      url: "https://doi.org/10.1348/096317902320369712",
      note: "동료 심사를 거친 메타분석입니다.",
    },
    {
      by: "MIT Career Advising and Professional Development",
      title: "Using the STAR method for your next behavioral interview",
      url: "https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews",
    },
  ],
};

export default page;
