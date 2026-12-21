import type { PageContent } from "../types";

const page: PageContent = {
  title: "행동 면접 질문 30개와 답변 예시",
  description:
    "자주 나오는 행동 면접 질문 30개를 평가하는 역량별로 묶고, STAR 형식 답변 예시 4개와 예상 꼬리 질문을 정리했습니다. 연구 출처도 함께 실었습니다.",
  h1: "행동 면접 질문과 답변",
  lead: '행동 면접 질문(behavioral interview questions)은 실제 상황에서 무엇을 했는지 묻는 질문으로, 보통 "tell me about a time"(~했던 경험을 말해 주세요)으로 시작합니다. 아래에 평가하는 역량별로 묶은 질문 30개와 답변 예시 4개, 그리고 면접관이 답변을 확인할 때 쓰는 꼬리 질문을 정리했습니다.',
  closing:
    "이 가운데 다섯 개를 골라 소리 내어 답해 보세요. 면접관은 목록이 하지 못하는 꼬리 질문을 합니다.",
  blocks: [
    { t: "h2", text: "행동 질문이란" },
    {
      t: "p",
      text: '행동 질문은 과거에 실제로 있었던 일을 묻습니다. "Tell me about a time you missed a deadline."(마감을 놓친 경험을 말해 주세요.) 같은 질문입니다. 상황 질문(situational question)은 어떻게 할 것인지를 묻습니다. "What would you do if you were about to miss a deadline?"(마감을 놓칠 것 같다면 어떻게 하시겠어요?) 같은 질문입니다. 앞의 것은 내가 실제로 한 일을, 뒤의 것은 내가 하겠다고 말하는 일을 확인합니다.',
    },
    {
      t: "p",
      text: "두 유형을 비교한 메타분석에 따르면, 답변을 정해진 평가 척도로 채점했을 때 과거 행동 질문이 상황 질문보다 직무 성과를 더 잘 예측했고 타당도는 각각 .63과 .47이었습니다.[^1] 이런 질문으로 구성한 구조화 면접은 흔히 쓰이는 채용 방법 가운데 직무 성과를 가장 잘 예측하는 요인으로 꼽힙니다.[^2]",
    },

    { t: "h2", text: "역량별 행동 면접 질문 30개" },
    {
      t: "table",
      head: ["역량", "질문"],
      rows: [
        [
          "팀워크",
          "Tell me about a time you worked with someone difficult. (함께 일하기 어려운 사람과 일한 경험을 말해 주세요.) Describe a team project that went well and your part in it. (잘 진행된 팀 프로젝트와 그 안에서 맡은 역할을 설명해 주세요.) Tell me about a time you helped a teammate who was struggling. (어려움을 겪던 팀원을 도운 경험을 말해 주세요.) Describe a time you disagreed with your team's decision. (팀의 결정에 동의하지 않았던 경험을 설명해 주세요.)",
        ],
        [
          "갈등",
          "Tell me about a disagreement with your manager. (매니저와 의견이 달랐던 일을 말해 주세요.) Describe a time you had to give difficult feedback. (하기 어려운 피드백을 줘야 했던 경험을 설명해 주세요.) Tell me about a time you received criticism you thought was unfair. (부당하다고 생각한 비판을 받은 경험을 말해 주세요.) Describe a conflict between two colleagues that you helped resolve. (두 동료 사이의 갈등을 해결하도록 도운 경험을 설명해 주세요.)",
        ],
        [
          "리더십",
          "Tell me about a time you led without formal authority. (공식 권한 없이 사람들을 이끈 경험을 말해 주세요.) Describe a time you had to motivate others. (다른 사람에게 동기를 부여해야 했던 경험을 설명해 주세요.) Tell me about a decision you made that was unpopular. (환영받지 못한 결정을 내린 경험을 말해 주세요.) Describe a time you delegated something important. (중요한 일을 다른 사람에게 맡긴 경험을 설명해 주세요.)",
        ],
        [
          "문제 해결",
          "Tell me about the hardest problem you have solved. (지금까지 해결한 가장 어려운 문제를 말해 주세요.) Describe a time you had to decide with incomplete information. (정보가 부족한 상태에서 결정해야 했던 경험을 설명해 주세요.) Tell me about a time you found the root cause of a recurring issue. (반복되는 문제의 근본 원인을 찾아낸 경험을 말해 주세요.) Describe a time your first solution did not work. (처음 낸 해결책이 통하지 않았던 경험을 설명해 주세요.)",
        ],
        [
          "실패와 배움",
          "Tell me about a time you failed. (실패한 경험을 말해 주세요.) Describe a mistake you made and how you handled it. (저지른 실수와 그것을 어떻게 수습했는지 설명해 주세요.) Tell me about a time you missed a deadline. (마감을 놓친 경험을 말해 주세요.) Describe feedback that changed how you work. (일하는 방식을 바꾸게 한 피드백을 설명해 주세요.)",
        ],
        [
          "압박과 우선순위",
          "Tell me about a time you had too much to do. (할 일이 너무 많았던 경험을 말해 주세요.) Describe a time priorities changed suddenly. (우선순위가 갑자기 바뀐 경험을 설명해 주세요.) Tell me about working under a tight deadline. (촉박한 마감 속에서 일한 경험을 말해 주세요.) Describe a time you had to say no. (거절해야 했던 경험을 설명해 주세요.)",
        ],
        [
          "주도성",
          "Tell me about something you improved without being asked. (누가 시키지 않았는데 개선한 일을 말해 주세요.) Describe a time you learned a new skill quickly. (새로운 기술을 빠르게 익힌 경험을 설명해 주세요.) Tell me about a goal you set and reached. (스스로 세우고 달성한 목표를 말해 주세요.)",
        ],
        [
          "고객과 이해관계자",
          "Tell me about a time you dealt with an unhappy customer. (불만이 있는 고객을 응대한 경험을 말해 주세요.) Describe a time you had to explain something technical to a non-technical person. (기술적인 내용을 비전문가에게 설명해야 했던 경험을 설명해 주세요.) Tell me about a time you persuaded someone to change their mind. (누군가를 설득해 생각을 바꾸게 한 경험을 말해 주세요.)",
        ],
      ],
    },

    { t: "h2", text: "답변 방법: STAR" },
    {
      t: "p",
      text: "기본 구조는 STAR, 즉 situation(상황), task(과제), action(행동), result(결과)입니다. DDI는 자사가 1974년에 Targeted Selection 면접 시스템과 함께 이 형식을 도입했다고 밝히고 있습니다.[^3] 상황과 과제는 짧게 말하고 답변의 대부분은 내가 한 일에 쓰세요. 한 가이드는 행동에 말하는 시간의 최대 60%를 쓰라고 합니다.[^4] 템플릿을 포함한 전체 방법은 [STAR 기법 가이드](/guides/star-method)에 있습니다.",
    },

    { t: "h2", text: "답변 예시" },
    {
      t: "h3",
      text: "Tell me about a time you disagreed with your manager (매니저와 의견이 달랐던 경험을 말해 주세요)",
    },
    {
      t: "answer",
      text: `"My manager wanted to launch a pricing page on a Friday before a holiday week. I was the only engineer who would be on call, and I thought the risk was too high. I wrote up what could break and how long each fix would take, and asked for fifteen minutes to walk through it. We agreed to launch on the Tuesday with a feature flag. Two bugs came up that day, and both were fixed within the hour because the team was in the office."\n\n(매니저는 연휴 주간을 앞둔 금요일에 가격 페이지를 출시하고 싶어 했습니다. 당직을 설 엔지니어는 저 혼자였고, 저는 위험이 너무 크다고 판단했습니다. 무엇이 고장 날 수 있고 각각을 고치는 데 얼마나 걸리는지 문서로 정리한 뒤, 그 내용을 설명할 시간을 15분 달라고 요청했습니다. 저희는 피처 플래그를 달아 화요일에 출시하기로 합의했습니다. 그날 버그가 두 개 나왔는데, 팀이 사무실에 있었기 때문에 둘 다 한 시간 안에 고쳤습니다.)`,
    },
    { t: "h3", text: "Tell me about a time you failed (실패한 경험을 말해 주세요)" },
    {
      t: "answer",
      text: `"In my first year I estimated a data migration at two weeks without checking the legacy schema. It took six, and it delayed another team's release. I told both managers in week two, as soon as I knew, and we cut the scope so the other team could ship. Since then I spend a day investigating before I give any estimate longer than a week, and I state what I have not checked."\n\n(입사 첫해에 레거시 스키마를 확인하지 않고 데이터 마이그레이션에 2주가 걸린다고 추정했습니다. 실제로는 6주가 걸렸고 다른 팀의 릴리스까지 늦어졌습니다. 상황을 파악한 2주 차에 바로 두 매니저에게 알렸고, 다른 팀이 출시할 수 있도록 범위를 줄였습니다. 그 뒤로는 1주일이 넘는 일정을 추정하기 전에 하루를 들여 조사하고, 확인하지 못한 부분을 밝힙니다.)`,
    },
    {
      t: "h3",
      text: "Describe a time you led without authority (권한 없이 이끈 경험을 설명해 주세요)",
    },
    {
      t: "answer",
      text: `"Our on-call handovers were verbal, and incidents kept getting dropped between shifts. I had no say over the other teams' processes. I wrote a one-page handover template, used it myself for a month, and shared the two incidents it had caught. Three other teams adopted it within the quarter, and dropped incidents went from about four a month to one."\n\n(저희 온콜 인수인계는 구두로 이뤄졌고, 교대 사이에 인시던트가 계속 누락되었습니다. 저에게는 다른 팀의 절차를 정할 권한이 없었습니다. 한 페이지짜리 인수인계 템플릿을 만들어 한 달 동안 직접 써 보고, 그 템플릿으로 잡아낸 인시던트 두 건을 공유했습니다. 그 분기 안에 다른 세 팀이 템플릿을 도입했고, 누락되는 인시던트는 한 달에 약 네 건에서 한 건으로 줄었습니다.)`,
    },
    {
      t: "h3",
      text: "Tell me about a time you worked under pressure (압박 속에서 일한 경험을 말해 주세요)",
    },
    {
      t: "answer",
      text: `"A client moved a demo forward by a week while two of our five people were on leave. I listed every remaining task, marked the four the demo could not run without, and told the client which three features would be shown as mock-ups. We delivered those four working, the demo went ahead, and the client signed the next phase."\n\n(팀원 다섯 명 중 두 명이 휴가 중일 때 고객사가 데모를 일주일 앞당겼습니다. 저는 남은 작업을 모두 적고, 없으면 데모를 진행할 수 없는 네 가지를 표시한 다음, 고객사에 어떤 기능 세 가지를 목업으로 보여 줄지 알렸습니다. 그 네 가지를 작동하는 상태로 전달했고, 데모는 예정대로 진행되었으며, 고객사는 다음 단계 계약을 맺었습니다.)`,
    },
    {
      t: "p",
      text: "형태를 보여 주기 위한 예시입니다. 실제 답변에는 본인이 겪은 일과 숫자를 넣어야 합니다.",
    },

    { t: "h2", text: "행동 답변을 검증하는 꼬리 질문" },
    {
      t: "p",
      text: "준비한 이야기를 말하기는 쉽습니다. 면접관은 probing question(파고드는 질문)으로 그 이야기를 확인하며, 구조화 면접 연구를 정리한 대표적인 리뷰 논문은 이를 별도의 주제로 다룹니다.[^5] 다음 가운데 몇 가지는 나올 것으로 보고 준비하세요.",
    },
    {
      t: "ul",
      items: [
        "What was your part, separate from the team's? (팀이 한 일과 구분해서, 본인이 맡은 부분은 무엇이었나요?)",
        "What did you consider and reject? (검토했다가 제외한 방안은 무엇이었나요?)",
        "How did you know it worked? (효과가 있었다는 것을 어떻게 알았나요?)",
        "What would you do differently? (다시 한다면 무엇을 다르게 하시겠어요?)",
        "What did the other person think of the outcome? (상대방은 그 결과를 어떻게 생각했나요?)",
      ],
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "We had a conflict about the design, but we talked it through and found a compromise.\n\n(설계를 두고 갈등이 있었지만, 충분히 이야기해서 절충안을 찾았습니다.)",
        },
        {
          who: "i",
          text: "What exactly did you say to them?\n\n(그분들에게 정확히 뭐라고 말씀하셨나요?)",
        },
      ],
      caption:
        '"We talked it through"(충분히 이야기했습니다)는 행동을 가립니다. 내가 한 말이나 한 일을 말하세요.',
    },

    { t: "h2", text: "준비 방법" },
    {
      t: "ol",
      items: [
        "최근 3년 사이의 이야기 여섯 개를 적으세요. 갈등, 실패, 성공, 리더 역할을 한 경험, 압박을 받은 경험, 무언가를 배운 경험입니다.",
        "이야기마다 결과를 보여 주는 숫자를 적어 두세요.",
        "이야기를 위의 여덟 가지 역량에 연결해 보세요. 좋은 이야기 여섯 개면 질문 30개 대부분에 대응할 수 있습니다.",
        "각 이야기를 2분 안에 소리 내어 말해 보세요. [음성 모의면접](/voice-mock-interview)이 이 질문들을 하고 꼬리 질문도 합니다.",
      ],
    },
    {
      t: "p",
      text: "HR 면접에 특화된 질문은 [HR 면접 질문](/guides/hr-interview-questions)을 참고하세요.",
    },

    { t: "h2", text: "자주 묻는 질문" },
    {
      t: "faq",
      items: [
        {
          q: "행동 면접 질문이란 무엇인가요?",
          a: '과거의 특정 상황에서 어떻게 행동했는지 묻는 질문입니다. 보통 "tell me about a time"이나 "describe a situation where"(~한 상황을 설명해 주세요)로 시작합니다.',
        },
        {
          q: "행동 질문 답변은 얼마나 길어야 하나요?",
          a: "1분에서 2분입니다. 그보다 길어지면 면접관이 흐름을 놓치고, 꼬리 질문을 할 여유도 남지 않습니다.",
        },
        {
          q: "경력이 전혀 없으면 어떻게 하나요?",
          a: "대학 프로젝트, 인턴십, 봉사 활동, 아르바이트 경험을 사용하세요. 면접관은 내가 어떻게 행동했는지를 보며, 조별 프로젝트에도 갈등과 마감과 실패가 있습니다.",
        },
        {
          q: "같은 이야기를 여러 질문에 써도 되나요?",
          a: "네, 서로 다른 면접이라면 됩니다. 같은 면접 안에서는 매번 다른 이야기를 써서 면접관이 내 경험을 더 많이 볼 수 있게 하세요.",
        },
        {
          q: "실제 실패 경험을 말해도 괜찮나요?",
          a: "네, 면접관도 그것을 기대합니다. 원인이 나에게 있었고, 피해가 제한적이었고, 그 뒤에 무언가를 바꾼 경험을 고르세요.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Taylor, Small (2002), Journal of Occupational and Organizational Psychology 75",
      title:
        "Asking applicants what they would do versus what they did do: a meta-analytic comparison of situational and past behaviour employment interview questions",
      url: "https://doi.org/10.1348/096317902320369712",
      note: "동료 심사를 거친 메타분석입니다.",
    },
    {
      by: "Sackett, Zhang, Berry, Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "동료 심사를 거친 메타분석입니다.",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "이 방법의 유래에 대한 회사 자체의 설명입니다.",
    },
    {
      by: "Built In",
      title: "How to use the STAR interview method to land a job",
      url: "https://builtin.com/articles/star-method",
    },
    {
      by: "Levashina, Hartwell, Morgeson, Campion (2014), Personnel Psychology 67",
      title:
        "The structured employment interview: narrative and quantitative review of the research literature",
      url: "https://doi.org/10.1111/peps.12052",
      note: "동료 심사를 거친 리뷰 논문입니다.",
    },
  ],
};

export default page;
