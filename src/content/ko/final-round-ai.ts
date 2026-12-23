import type { PageContent } from "../types";

const page: PageContent = {
  title: "Final Round AI 대안: 면접 연습 도구 비교",
  description:
    "Final Round AI의 기능과 가격을 정리하고, 실시간 코파일럿 없이 면접 전 연습만 하는 {brand}와 비교합니다. Final Round AI가 더 나은 경우도 적었습니다.",
  h1: "면접 연습을 위한 Final Round AI 대안",
  lead: "Final Round AI는 Interview Copilot으로 가장 잘 알려져 있습니다. 실제 면접을 실시간으로 듣고 추천 답변을 화면에 띄워 주는 도구입니다. {brand}는 한 가지만 합니다. 면접 전에 말로 하는 연습이고, 꼬리 질문과 리포트가 따라옵니다. 연습이 목적이라면 이 페이지에서 두 도구를 비교하고 Final Round AI가 더 나은 선택인 경우를 확인하세요.",
  closing: "첫 연습 라운드는 무료이고 카드가 필요 없습니다. 10분 정도 걸립니다.",
  blocks: [
    { t: "h2", text: "Final Round AI는 어떤 서비스인가" },
    {
      t: "p",
      text: "Final Round AI는 세 가지 도구를 묶어 판매합니다. 이 회사의 가격 페이지에는 실시간 면접 지원용 Interview Copilot, 연습 세션용 AI Mock Interview, 그리고 Career Coach가 올라 있습니다.[^1] 이 가운데 회사를 알린 제품은 Copilot입니다. 실제 통화 중에 면접관의 말을 듣고, 지원자가 말하는 동안 추천 답변을 보여 줍니다. G2의 제품 소개에는 화면을 공유하는 동안을 포함해 면접 중에 백그라운드에서 실행된다고 적혀 있습니다.[^2]",
    },
    {
      t: "p",
      text: "리뷰어들은 대체로 두 기능을 나누어 평가합니다. 모의면접 모드는 체계적인 준비에 유용하다는 평가가 일반적입니다. 비판은 실시간 Copilot에 몰리는데, 주로 이것을 쓰는 것이 정직한지, 그리고 들킬 수 있는지에 대한 것입니다.[^3]",
    },

    { t: "h2", text: "Final Round AI와 {brand} 비교" },
    {
      t: "table",
      head: ["", "Final Round AI", "{brand}"],
      rows: [
        ["주된 용도", "실제 면접 중 지원, 그리고 연습", "면접 전 연습"],
        ["실시간 면접 지원", "있음. Interview Copilot", "없음"],
        ["모의면접", "있음", "있음. 말로 답하며 꼬리 질문이 따라옴"],
        [
          "내 이력서와 채용 공고에서 만든 질문",
          "여기서는 비교하지 않음",
          "있음",
        ],
        [
          "피드백",
          "여기서는 비교하지 않음",
          "답변별 인용, 빠진 내용, 더 탄탄한 답변, 그리고 말하기 속도, 필러 워드, 멈춤",
        ],
        [
          "가격",
          "이 회사 페이지에는 월 $90, 분기 결제 시 월 $60, 연간 결제 시 월 $25(연 $300)로 올라 있음",
          "무료 하루 사용량 제공. 30일에 {price}로 제한 해제",
        ],
        ["갱신", "구독", "한 번 결제. 자동으로 갱신되지 않음"],
        ["연습 언어", "여기서는 비교하지 않음", "8개. 영어에서는 면접관이 음성으로 말함"],
      ],
    },
    {
      t: "p",
      text: '가격은 Final Round AI의 가격 페이지에 나온 것입니다.[^1] 2026년 9월에 결제 페이지를 확인한 한 경쟁사는 월 요금이 $150로 더 높았다고 보고했으므로,[^4] 결제하기 전에 finalroundai.com에서 현재 금액을 확인하세요. "여기서는 비교하지 않음"이라고 적은 행은 공개된 자료로 확인하지 못한 항목입니다. 2026년 12월 21일에 확인했습니다.',
    },

    { t: "h2", text: "면접 중에 쓰는가, 면접 전에 쓰는가" },
    {
      t: "p",
      text: "Copilot은 면접이 진행되는 동안 답변을 제공합니다. {brand}는 도움 없이 답할 수 있을 때까지 미리 연습하게 합니다.",
    },
    {
      t: "p",
      text: "실시간 지원을 쓰는 데에는 스스로 따져 봐야 할 위험이 있습니다. AI가 만든 답변을 읽고 있다고 판단한 지원자를 고용주가 공개적으로 지목한 사례가 있고,[^5] 부정행위 탐지 서비스를 파는 회사들은 특정 도구를 알아보는 방법을 안내하는 글을 내고 있습니다.[^3] 면접 중에 알리지 않고 도움을 받는 것이 용인되는지는 논쟁 중입니다.[^6] 한 리뷰는 고용주 절대다수가 이를 허위 표시로 본다고 말합니다.[^3]",
    },
    {
      t: "p",
      text: "연습에는 그런 위험이 없고, 배운 것은 다음 면접에서도, 대면 면접에서도 그대로 남습니다.",
    },

    { t: "h2", text: "Final Round AI가 더 나은 선택인 경우" },
    {
      t: "ul",
      items: [
        "면접 도중에 도움을 받고 싶은 경우. {brand}에는 그 기능이 없습니다.",
        "구독 하나로 코칭과 연습을 모두 받고 싶은 경우. Final Round AI는 Career Coach를 다른 도구와 함께 묶어 제공합니다.[^1]",
      ],
    },

    { t: "h2", text: "{brand}가 더 잘 맞는 경우" },
    {
      t: "ul",
      items: [
        "답변 실력을 키우고 싶고, 그만큼 연습할 생각이 있는 경우.",
        "내 이력서로 만든 질문을 원하는 경우. [이력서 기반 모의면접](/ai-mock-interview-from-resume)을 참고하세요.",
        "압박을 받아 보고 싶은 경우. 실제 면접관처럼 모호한 답변에는 꼬리 질문을 합니다.",
        "내 말하기를 숫자로 보고 싶은 경우. [음성 라운드가 측정하는 것](/voice-mock-interview)을 참고하세요.",
        "구독을 원하지 않는 경우. 프리미엄은 30일에 {price}를 한 번만 결제합니다.",
      ],
    },

    { t: "h2", text: "연습 라운드 진행 순서" },
    {
      t: "ol",
      items: [
        "앱을 열고 모의면접을 선택합니다. 시작할 때는 계정이 필요 없습니다.",
        "직무를 입력하고, 이력서를 추가하고, 채용 공고를 붙여 넣습니다.",
        "면접관과 길이를 고릅니다. 질문 3개, 5개, 7개 가운데 선택할 수 있습니다.",
        "소리 내어 답합니다. 답변이 모호하면 꼬리 질문이 나옵니다.",
        "리포트를 읽고 가장 약했던 답변을 다시 해 봅니다.",
      ],
    },
    {
      t: "p",
      text: "먼저 연습할 질문은 [행동 면접 질문](/guides/behavioral-interview-questions)과 [모의면접 질문](/guides/mock-interview-questions)에서 확인하세요.",
    },

    { t: "h2", text: "자주 묻는 질문" },
    {
      t: "faq",
      items: [
        {
          q: "Final Round AI는 무료인가요?",
          a: "가격 페이지에는 유료 요금제만 올라 있습니다.[^1] 현재 체험 혜택이 있는지는 사이트에서 확인하세요.",
        },
        {
          q: "Final Round AI는 믿을 만한 서비스인가요?",
          a: "네. 실제로 작동하는 제품이 있는 실제 회사이고, 벤처 투자로 $6.88 million(688만 달러)을 유치했다고 밝히고 있습니다.[^7] 리뷰어들의 의견이 갈리는 부분은 면접에서 실시간 Copilot을 쓰는 것과 결제 문제입니다.",
        },
        {
          q: "{brand}에 인터뷰 코파일럿이 있나요?",
          a: "없습니다. 연습 도구이며, 실제 면접 중에는 아무것도 실행되지 않습니다.",
        },
        {
          q: "면접관은 지원자가 실시간 AI 도우미를 쓰는지 알 수 있나요?",
          a: "알 수 있을 때도 있습니다. 한 리뷰는 화면 공유 중에 오버레이가 보인 사례를 전합니다.[^3] 들키지 않는다고 보장할 수 있는 도구는 없습니다.",
        },
        {
          q: "어느 쪽이 더 저렴한가요?",
          a: "{brand}입니다. 하루 사용량 안에서는 무료이고, 30일에 {price}를 내면 사용량 제한이 없습니다. Final Round AI에서 가장 낮은 공시 가격은 월 $25이며, 1년 치 $300를 한 번에 결제합니다.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Final Round AI",
      title: "Final Round AI pricing",
      url: "https://www.finalroundai.com/blog/final-round-ai-pricing",
      note: "회사 자체 페이지입니다.",
    },
    {
      by: "G2",
      title: "Final Round AI reviews",
      url: "https://www.g2.com/products/final-round-ai/reviews",
      note: "판매사가 제공한 제품 설명과 사용자 리뷰입니다.",
    },
    {
      by: "Loopcv",
      title: "Final Round AI review: pricing, detection risk, and honest verdict",
      url: "https://blog.loopcv.pro/final-round-ai-review/",
      note: "다른 구직 서비스 회사가 쓴 제3자 리뷰입니다.",
    },
    {
      by: "OphyAI (2026)",
      title: "Final Round AI pricing 2026",
      url: "https://ophyai.com/blog/career-advice/final-round-ai-pricing",
      note: "경쟁사가 게시한 글입니다. 2026년 9월 29일에 확인한 가격을 전합니다.",
    },
    {
      by: "Fortune (2024년 10월 23일)",
      title: "Elon Musk's xAI cofounder calls out cheating interviewee, and now employers are outing the AI tools being abused by savvy job seekers",
      url: "https://fortune.com/2024/10/23/elon-musks-xai-cofounder-calls-out-cheating-interviewee-and-now-employers-are-outing-the-ai-tools-being-abused-by-savvy-job-seekers/",
    },
    {
      by: "Built In",
      title: "The AI job interview cheating debate",
      url: "https://builtin.com/articles/ai-job-interview-cheating-debate",
    },
    {
      by: "Final Round AI",
      title: "Is Final Round AI legit?",
      url: "https://www.finalroundai.com/blog/is-final-round-ai-legit",
      note: "회사 자체 페이지입니다.",
    },
  ],
};

export default page;
