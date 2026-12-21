import type { PageContent } from "../types";

const page: PageContent = {
  title: "에이전틱 AI 면접 질문 24개와 답변",
  description:
    "에이전틱 AI 면접 질문 24개와 짧은 답변입니다. 에이전트와 워크플로, tool 사용, ReAct, 메모리, MCP, 멀티 에이전트 설계, 평가, 안전을 다루며 출처를 함께 실었습니다.",
  h1: "에이전틱 AI 면접 질문과 답변",
  lead: "에이전틱 AI(agentic AI) 면접 질문 24개를 기초부터 시스템 설계까지 묶어 짧은 답변과 함께 정리했습니다. 각 답변은 면접관이 가장 먼저 듣고 싶어 하는 두세 문장이고, 정의는 맨 아래에 실은 공개 출처에서 가져왔습니다.",
  closing:
    "에이전트 설계를 소리 내어 설명하는 일은 글로 읽는 것보다 어렵습니다. 이유를 캐묻는 면접관과 연습해 보세요.",
  blocks: [
    { t: "h2", text: "이 질문이 지금 나오는 이유" },
    {
      t: "p",
      text: "Lightcast가 2026 Stanford AI Index를 위해 분석한 결과, 에이전틱 AI 역량을 언급한 채용 공고는 미국 전체 채용 공고의 0.06%(2024년)에서 0.23%(2025년)로 늘었습니다.[^1] Gartner는 에이전틱 AI를 포함한 기업용 소프트웨어 애플리케이션이 2024년 1% 미만에서 2028년 33%로 늘 것으로 전망합니다.[^2]",
    },
    {
      t: "p",
      text: "같은 Gartner 보도자료는 비용, 불분명한 가치, 미흡한 위험 통제 때문에 2027년 말까지 에이전틱 AI 프로젝트의 40% 이상이 취소될 것으로 예측합니다.[^2] 에이전트가 잘못된 선택인 경우를 아는지 확인하는 질문이 나올 것으로 보고 준비하세요.",
    },

    { t: "h2", text: "기초" },
    { t: "h3", text: "1. What is an AI agent? (AI 에이전트란 무엇인가요?)" },
    {
      t: "p",
      text: "언어 모델이 다음 단계를 스스로 정하는 시스템입니다. 어떤 tool(도구)을 어떤 입력으로 호출할지, 언제 멈출지를 모델이 결정합니다. Anthropic은 모델이 자신의 처리 과정과 tool 사용을 동적으로 지휘하는 시스템이라고 정의합니다.[^3]",
    },
    {
      t: "h3",
      text: "2. How is an agent different from a workflow? (에이전트는 워크플로와 어떻게 다른가요?)",
    },
    {
      t: "p",
      text: "워크플로에서는 단계가 코드로 고정되어 있고 모델은 그 안을 채웁니다. 에이전트에서는 모델이 실행 시점에 단계를 고릅니다. 워크플로는 더 예측 가능하고 비용이 적게 들며, 에이전트는 단계를 미리 알 수 없는 작업을 처리합니다.[^3]",
    },
    { t: "h3", text: "3. What is an augmented LLM? (augmented LLM이란 무엇인가요?)" },
    {
      t: "p",
      text: "검색(retrieval), tool, 메모리를 붙인 모델입니다. 워크플로와 에이전트는 모두 이것을 기본 단위로 삼아 만듭니다.[^3]",
    },
    {
      t: "h3",
      text: "4. When should you not build an agent? (에이전트를 만들지 말아야 할 때는 언제인가요?)",
    },
    {
      t: "p",
      text: "모델 호출 한 번이나 고정된 워크플로로 충분할 때입니다. 에이전트는 유연성을 얻는 대신 지연 시간과 비용이 늘어납니다. 그래서 가장 단순한 설계로 시작하고, 자율성은 효과가 측정으로 확인될 때만 더하라는 것이 일반적인 조언입니다.[^3]",
    },
    { t: "h3", text: "5. What is the agent loop? (agent loop란 무엇인가요?)" },
    {
      t: "p",
      text: "관찰하고, 결정하고, 실행하기를 반복하는 것입니다. 모델이 과제와 지금까지의 결과를 읽고 행동을 고르면 시스템이 그것을 실행하고, 결과는 다시 컨텍스트에 들어갑니다. 모델이 끝났다고 판단하거나 한도에 닿을 때까지 이 과정이 이어집니다.",
    },

    { t: "h2", text: "tool과 추론" },
    { t: "h3", text: "6. What is tool calling? (tool calling이란 무엇인가요?)" },
    {
      t: "p",
      text: "모델이 구조화된 요청을 출력하면 내 코드가 그것을 실행하고 결과를 돌려주는 방식입니다. 요청은 보통 미리 준 스키마에 맞춘 JSON입니다. 모델이 직접 무언가를 실행하는 일은 없습니다.",
    },
    { t: "h3", text: "7. What is ReAct? (ReAct란 무엇인가요?)" },
    {
      t: "p",
      text: "2022년 논문에서 나온 패턴으로, 모델이 추론 단계와 행동을 번갈아 수행합니다. 추론은 다음 행동을 계획하고 수정하며, 행동은 외부 정보를 가져옵니다. 저자들은 질의응답 과제에서 추론만 할 때보다 hallucination(환각)이 줄었음을 보였습니다.[^4]",
    },
    {
      t: "h3",
      text: "8. How do you write a good tool description? (좋은 tool 설명은 어떻게 쓰나요?)",
    },
    {
      t: "p",
      text: "하는 일이 드러나게 이름을 짓고, 언제 쓰고 언제 쓰지 말아야 하는지 밝히고, 모든 파라미터를 설명하고, 모델이 보고 대응할 수 있는 오류를 반환하세요. 설명이 모호하면 tool을 잘못 호출하는 일이 흔히 생깁니다.",
    },
    {
      t: "h3",
      text: "9. What is the Model Context Protocol? (Model Context Protocol이란 무엇인가요?)",
    },
    {
      t: "p",
      text: "Anthropic이 2024년 11월에 공개한 오픈 표준으로, AI 애플리케이션을 데이터 소스와 tool에 연결합니다. MCP 서버 하나가 이 프로토콜을 지원하는 모든 클라이언트에 대응할 수 있어서, 조합마다 따로 만들던 연동을 대체합니다.[^5]",
    },
    {
      t: "h3",
      text: "10. What are the common workflow patterns? (자주 쓰는 워크플로 패턴은 무엇인가요?)",
    },
    {
      t: "p",
      text: "prompt chaining(프롬프트 체이닝), routing(라우팅), parallelization(병렬화), orchestrator-workers(오케스트레이터와 워커), evaluator-optimizer(평가자와 최적화기)입니다.[^3] 각각의 사용 사례를 하나씩 말할 수 있게 준비하세요. 예를 들어 routing은 유형이 다른 고객 지원 문의에, evaluator-optimizer는 검토 단계가 필요한 번역에 씁니다.",
    },

    { t: "h2", text: "메모리와 컨텍스트" },
    {
      t: "h3",
      text: "11. What kinds of memory can an agent have? (에이전트는 어떤 종류의 메모리를 가질 수 있나요?)",
    },
    {
      t: "p",
      text: "단기 메모리는 context window, 즉 지금까지의 대화와 tool 결과입니다. 장기 메모리는 그 밖에 저장된 모든 것으로, 파일, 데이터베이스, vector store(벡터 저장소) 등이 있으며 에이전트가 필요할 때 다시 읽어 옵니다.",
    },
    {
      t: "h3",
      text: "12. What happens when the context window fills up? (context window가 가득 차면 어떻게 되나요?)",
    },
    {
      t: "p",
      text: "오래된 내용을 버리거나, 요약하거나, 외부 저장소로 옮겨야 합니다. 단순히 앞부분을 잘라 내면 처음의 지시가 사라지므로, 대부분의 시스템은 과제와 주요 결정은 남기고 중간 부분을 압축합니다.",
    },
    {
      t: "h3",
      text: "13. How is retrieval used in an agent? (에이전트에서 검색은 어떻게 쓰이나요?)",
    },
    {
      t: "p",
      text: "tool로 쓰입니다. 모델이 답하기 전에 한 번 검색하는 방식과 달리, 에이전트는 언제 검색할지 스스로 정하고 결과를 읽은 뒤 더 나은 쿼리로 다시 검색할 수 있습니다.",
    },

    { t: "h2", text: "멀티 에이전트 시스템" },
    {
      t: "h3",
      text: "14. When does a multi-agent design make sense? (멀티 에이전트 설계는 언제 적합한가요?)",
    },
    {
      t: "p",
      text: "하위 작업이 병렬로 돌릴 수 있을 만큼 서로 독립적일 때, 또는 한 작업이 다른 작업의 자리를 밀어내지 않도록 컨텍스트를 분리해야 할 때입니다. token이 더 많이 들고 조율 실패가 생길 수 있으므로 기본값은 단일 에이전트입니다.",
    },
    {
      t: "h3",
      text: "15. What is the orchestrator-workers pattern? (orchestrator-workers 패턴이란 무엇인가요?)",
    },
    {
      t: "p",
      text: "리드 모델이 실행 시점에 과제를 하위 작업으로 나누고, 각각을 워커 모델에 맡긴 뒤 결과를 합칩니다. 하위 작업을 미리 알 수 없다는 점에서 parallelization과 다릅니다.[^3]",
    },
    {
      t: "h3",
      text: "16. How do agents hand work to each other? (에이전트끼리는 일을 어떻게 넘기나요?)",
    },
    {
      t: "p",
      text: "글로 쓴 브리프를 통해 넘깁니다. 받는 에이전트는 전달받은 것만 볼 수 있으므로, 인계할 때 목표, 지금까지 시도한 것, 원하는 출력의 형태를 적어야 합니다.",
    },

    { t: "h2", text: "평가와 신뢰성" },
    { t: "h3", text: "17. How do you evaluate an agent? (에이전트는 어떻게 평가하나요?)" },
    {
      t: "p",
      text: "먼저 결과, 즉 과제가 올바른 상태로 끝났는지를 봅니다. 그다음 단계 수, tool 오류, 비용, 시간 같은 경로를 봅니다. 올바른 결과가 알려진 과제를 고정된 세트로 만들어 두고 변경할 때마다 다시 돌리세요.",
    },
    {
      t: "h3",
      text: "18. Why do agents fail on long tasks? (에이전트는 왜 긴 작업에서 실패하나요?)",
    },
    {
      t: "p",
      text: "오류가 누적되기 때문입니다. 각 단계가 95% 확률로 맞는다면 20단계짜리 작업이 문제없이 끝날 확률은 약 36%입니다(0.95의 20제곱). 체크포인트, 검증 단계, 더 짧은 작업으로 해결합니다.",
    },
    {
      t: "h3",
      text: "19. How do you stop an agent looping forever? (에이전트가 끝없이 반복하지 않게 하려면 어떻게 하나요?)",
    },
    {
      t: "p",
      text: "단계 수, 시간, 비용에 코드로 강제 한도를 두고, 똑같은 호출이 반복되는지 감지하고, 모델이 멈추고 막혔다고 보고할 방법을 마련합니다.",
    },
    { t: "h3", text: "20. How do you debug an agent? (에이전트는 어떻게 디버깅하나요?)" },
    {
      t: "p",
      text: "모든 모델 입력, tool 호출, 결과를 trace(실행 기록)로 남긴 다음, 실패한 실행의 trace를 처음 잘못된 단계부터 읽습니다. 원인은 컨텍스트 누락이나 불분명한 tool인 경우가 많습니다.",
    },

    { t: "h2", text: "안전" },
    { t: "h3", text: "21. What is prompt injection? (prompt injection이란 무엇인가요?)" },
    {
      t: "p",
      text: "웹 페이지나 이메일처럼 에이전트가 읽는 내용 안에 지시처럼 보이도록 써넣은 텍스트입니다. 방어하려면 tool 출력을 데이터로 취급하고, 에이전트가 할 수 있는 일을 제한하고, 되돌릴 수 없는 행동에는 승인을 요구합니다.",
    },
    {
      t: "h3",
      text: "22. What does human in the loop mean here? (여기서 human in the loop는 무슨 뜻인가요?)",
    },
    {
      t: "p",
      text: "송금, 데이터 삭제, 고객에게 이메일 보내기 같은 특정 행동은 실행 전에 사람이 승인한다는 뜻입니다. 어떤 행동을 목록에 넣을지는 얼마나 되돌릴 수 있는지를 기준으로 정하세요.",
    },
    {
      t: "h3",
      text: "23. What is least privilege for an agent? (에이전트의 최소 권한이란 무엇인가요?)",
    },
    {
      t: "p",
      text: "과제에 필요한 tool과 자격 증명만 주고, 범위는 가능한 한 좁게 잡는 것입니다. 읽기만 할 수 있는 에이전트는 삭제할 수 없습니다.",
    },

    { t: "h2", text: "연습해 볼 설계 질문" },
    {
      t: "h3",
      text: "24. Design an agent that handles customer refund requests (고객 환불 요청을 처리하는 에이전트를 설계해 보세요)",
    },
    {
      t: "p",
      text: "좋은 답변은 다음을 순서대로 다룹니다. 이 일에 에이전트가 필요하기는 한지, 어떤 tool을 쓸지(주문 조회, 정책 조회, 환불), 어떤 행동에 승인이 필요한지, 어떻게 평가할지, 그리고 확신이 없을 때 어떻게 되는지입니다.",
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I'd build an agent with access to the orders database and the payments API.\n\n(주문 데이터베이스와 결제 API에 접근할 수 있는 에이전트를 만들겠습니다.)",
        },
        {
          who: "i",
          text: "Why an agent? What part of this can't a fixed workflow do?\n\n(왜 에이전트인가요? 이 가운데 고정된 워크플로로 할 수 없는 부분이 무엇인가요?)",
        },
      ],
      caption: "이유를 준비해 두거나, 워크플로로 시작하겠다고 말하세요.",
    },
    {
      t: "p",
      text: "모델 자체에 대한 더 넓은 범위의 질문은 [생성형 AI 면접 질문](/questions/gen-ai-interview-questions)을 참고하세요. 시스템 설계 답변을 소리 내어 연습하려면 [음성 모의면접](/voice-mock-interview)을 이용해 보세요.",
    },

    { t: "h2", text: "자주 묻는 질문" },
    {
      t: "faq",
      items: [
        {
          q: "신입은 에이전틱 AI 면접에 무엇을 준비해야 하나요?",
          a: "1번부터 10번까지의 질문과 작은 프로젝트 하나입니다. tool 두세 개를 쓰는 에이전트를 만들고, 잘못된 점 한 가지와 그것을 어떻게 고쳤는지 설명할 수 있어야 합니다.",
        },
        {
          q: "특정 프레임워크를 알아야 하나요?",
          a: "하나를 골라 그것이 무엇을 대신 해 주는지 설명할 수 있을 만큼 익히고, 프레임워크 없이도 같은 loop를 설명할 수 있어야 합니다. 면접관은 라이브러리의 API보다 개념을 더 자주 묻습니다.",
        },
        {
          q: "이 질문들은 생성형 AI 질문과 같은가요?",
          a: "겹치는 부분이 있습니다. 생성형 AI 질문은 transformer, RAG, fine-tuning처럼 모델 자체를 다룹니다. 에이전틱 AI 질문은 모델을 둘러싸고 무엇을 만드는지를 다룹니다.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Lightcast (2026)",
      title: "Four takeaways from the 2026 Stanford AI Index",
      url: "https://lightcast.io/resources/blog/stanford-ai-2026",
      note: "Stanford AI Index Report 4장에 쓰인 채용 공고 데이터입니다.",
    },
    {
      by: "Gartner (2025년 6월 25일)",
      title: "Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027",
      url: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027",
      note: "애널리스트의 전망이며 측정값이 아닙니다.",
    },
    {
      by: "Anthropic (2024년 12월)",
      title: "Building effective agents",
      url: "https://www.anthropic.com/engineering/building-effective-agents",
    },
    {
      by: "Yao 외 (2022), ICLR 2023 게재",
      title: "ReAct: Synergizing Reasoning and Acting in Language Models",
      url: "https://arxiv.org/abs/2210.03629",
      note: "동료 심사를 거친 논문입니다.",
    },
    {
      by: "Anthropic (2024년 11월 25일)",
      title: "Introducing the Model Context Protocol",
      url: "https://www.anthropic.com/news/model-context-protocol",
    },
  ],
};

export default page;
