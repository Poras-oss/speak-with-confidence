import type { PageContent } from "../types";

const page: PageContent = {
  title: "생성형 AI 면접 질문 24개와 답변",
  description:
    "생성형 AI 면접 질문 24개와 짧은 답변입니다. transformer, token, 프롬프트, RAG, fine-tuning과 LoRA, 평가, 배포를 다루며 출처를 함께 실었습니다.",
  h1: "생성형 AI 면접 질문과 답변",
  lead: "생성형 AI(Gen AI) 면접 질문 24개를 언어 모델의 작동 원리부터 출시 방법까지 짧은 답변과 함께 정리했습니다. 각 답변에는 가장 먼저 말할 두세 문장을 담았고, 이름이 붙은 기법에 대한 설명은 맨 아래에 실은 원 논문을 근거로 했습니다.",
  closing:
    "답을 아는 것과 그것을 90초 안에 분명하게 말하는 것은 서로 다른 능력입니다. 두 번째 능력은 소리 내어 연습하세요.",
  blocks: [
    { t: "h2", text: "누가 이런 질문을 받나" },
    {
      t: "p",
      text: "이제 AI 질문은 머신러닝 직무가 아니어도 나옵니다. Lightcast가 2026 Stanford AI Index를 위해 분석한 결과, 미국 전체 채용 공고의 2.5%가 AI 역량을 언급하고 있으며 이는 1년 사이 55% 늘어난 수치입니다. AI 역량을 요구하는 공고의 51%는 IT와 컴퓨터 과학 밖의 직무였습니다.[^1] 데이터, 백엔드, 제품 직무에 지원한다면 적어도 아래의 처음 두 그룹은 나올 것으로 보고 준비하세요.",
    },

    { t: "h2", text: "모델의 작동 원리" },
    { t: "h3", text: "1. What is generative AI? (생성형 AI란 무엇인가요?)" },
    {
      t: "p",
      text: "학습 데이터의 패턴을 익혀 텍스트, 이미지, 오디오, 코드 같은 새로운 콘텐츠를 만들어 내는 모델입니다. 대규모 언어 모델(LLM)은 텍스트를 token(토큰) 하나씩 생성하며, 각 token은 다음에 올 수 있는 것들의 확률 분포에서 뽑습니다.",
    },
    { t: "h3", text: "2. What is a transformer? (transformer란 무엇인가요?)" },
    {
      t: "p",
      text: '현재 언어 모델의 바탕이 되는 신경망 아키텍처로, 2017년 논문 "Attention Is All You Need"에서 소개되었습니다. 순환(recurrence) 구조를 attention(어텐션)으로 대체했고, 그 덕분에 모델이 시퀀스의 모든 위치를 병렬로 처리할 수 있습니다.[^2]',
    },
    { t: "h3", text: "3. What does attention do? (attention은 무슨 일을 하나요?)" },
    {
      t: "p",
      text: "token마다, 컨텍스트 안의 다른 모든 token이 그 token의 표현에 얼마나 영향을 줘야 하는지 계산합니다. 모델이 대명사를 그것이 가리키는 명사와 연결하는 방식이 이것이며, 둘이 여러 단어 떨어져 있어도 연결됩니다.",
    },
    { t: "h3", text: "4. What is a token? (token이란 무엇인가요?)" },
    {
      t: "p",
      text: "모델이 읽고 쓰는 단위로, 단어 하나, 단어의 일부, 또는 문장 부호 하나입니다. 한도, 속도, 가격은 모두 token 수로 계산하며, 같은 텍스트라도 모델에 따라 token 수가 다릅니다.",
    },
    { t: "h3", text: "5. What is the context window? (context window란 무엇인가요?)" },
    {
      t: "p",
      text: "모델이 한 번에 고려할 수 있는 최대 token 수로, 프롬프트와 출력을 합친 것입니다. 그 밖에 있는 내용은 모델에게 존재하지 않습니다.",
    },
    {
      t: "h3",
      text: "6. What do temperature and top-p control? (temperature와 top-p는 무엇을 조절하나요?)",
    },
    {
      t: "p",
      text: "다음 token을 샘플링하는 방식입니다. temperature가 낮으면 모델이 가장 확률 높은 token을 고르므로 정보 추출과 코드에 맞습니다. 값이 높으면 다양성이 늘어 브레인스토밍에 맞습니다. top-p는 확률의 합이 p가 되는 가장 작은 token 집합으로 샘플링 범위를 제한합니다.",
    },
    { t: "h3", text: "7. What is an embedding? (embedding이란 무엇인가요?)" },
    {
      t: "p",
      text: "텍스트의 의미를 나타내는 숫자 목록으로, 비슷한 텍스트끼리 가까이 놓이게 합니다. 의미 기반 검색(semantic search)은 embedding이 있어서 가능합니다.",
    },

    { t: "h2", text: "프롬프트" },
    {
      t: "h3",
      text: "8. What is the difference between zero-shot and few-shot prompting? (zero-shot과 few-shot 프롬프트는 어떻게 다른가요?)",
    },
    {
      t: "p",
      text: "zero-shot은 지시만 줍니다. few-shot은 프롬프트에 풀이 예시를 몇 개 더하며, 출력 형식이 구체적으로 정해져 있을 때 가장 도움이 됩니다.",
    },
    { t: "h3", text: "9. What is a system prompt? (system prompt란 무엇인가요?)" },
    {
      t: "p",
      text: "개발자가 정해 두는 지시로, 대화 전체에 적용됩니다. 역할, 규칙, 맥락을 담습니다. 사용자의 메시지는 그 뒤에 옵니다.",
    },
    {
      t: "h3",
      text: "10. How do you get structured output reliably? (구조화된 출력을 안정적으로 얻으려면 어떻게 하나요?)",
    },
    {
      t: "p",
      text: "모델에 스키마를 주고, 제공업체의 structured output 기능이나 tool calling 기능이 있으면 그것을 사용하세요. 결과는 코드로 검증하고 실패하면 재시도합니다. JSON으로 달라고 정중하게 부탁하는 것이 가장 불안정한 방법입니다.",
    },
    {
      t: "h3",
      text: "11. What is a hallucination, and how do you reduce it? (hallucination이란 무엇이고, 어떻게 줄이나요?)",
    },
    {
      t: "p",
      text: "유창하지만 틀린 출력입니다. 모델에 원문 자료를 주고, 답하기 전에 인용하게 하고, 모른다고 말할 수 있게 허용하고, 주장을 원문과 대조하면 줄일 수 있습니다.",
    },

    { t: "h2", text: "RAG와 fine-tuning" },
    { t: "h3", text: "12. What is RAG? (RAG란 무엇인가요?)" },
    {
      t: "p",
      text: "Retrieval-augmented generation(검색 증강 생성)입니다. 관련 문서를 먼저 가져온 다음 모델이 그 문서를 근거로 답하게 합니다. 이 이름을 붙인 2020년 논문은 생성기에 Wikipedia 인덱스를 검색하는 retriever(검색기)를 결합했고, 파라미터만으로 답하는 모델보다 출력이 더 구체적이고 사실에 가깝다고 보고했습니다.[^3]",
    },
    {
      t: "h3",
      text: "13. Walk me through a RAG pipeline (RAG 파이프라인을 단계별로 설명해 주세요)",
    },
    {
      t: "p",
      text: "문서를 chunk(청크)로 나누고, embedding으로 바꿔 벡터를 저장합니다. 질의 시점에는 질문을 embedding으로 바꾸고, 가장 가까운 chunk를 검색하고, 필요하면 rerank(재순위화)한 뒤, 가장 좋은 것들을 프롬프트에 넣고 그것을 근거로 답하고 출처를 표시하라고 지시합니다.",
    },
    { t: "h3", text: "14. How do you choose a chunk size? (chunk 크기는 어떻게 정하나요?)" },
    {
      t: "p",
      text: "테스트해서 정합니다. chunk가 작으면 검색은 정밀하지만 주변 맥락을 잃고, 크면 맥락은 남지만 일치도가 흐려집니다. 섹션처럼 문서가 원래 나뉘는 단위에서 시작해 실제 질문으로 검색 품질을 측정하세요.",
    },
    {
      t: "h3",
      text: "15. When would you fine-tune instead of using RAG? (RAG 대신 fine-tuning을 하는 것은 언제인가요?)",
    },
    {
      t: "p",
      text: "모델이 행동하는 방식, 즉 문체, 형식, 좁은 과제를 수행하는 능력을 바꾸려면 fine-tuning(미세 조정)을 합니다. 모델이 아는 내용을 바꾸려면 RAG를 쓰며, 그 지식이 바뀌는 경우라면 특히 그렇습니다. 논문은 검색 인덱스를 교체하면 재학습 없이 지식을 갱신할 수 있다고 적고 있습니다.[^3]",
    },
    { t: "h3", text: "16. What is LoRA? (LoRA란 무엇인가요?)" },
    {
      t: "p",
      text: "Low-rank adaptation(저랭크 적응)입니다. 원래 가중치는 고정하고 작은 행렬을 추가해 그것만 학습합니다. 논문은 GPT-3 기준으로 전체 fine-tuning과 비슷한 품질을 내면서 학습 파라미터는 10,000배 적고 GPU 메모리는 3분의 1이라고 보고합니다.[^4]",
    },
    { t: "h3", text: "17. What is a vector database? (vector database란 무엇인가요?)" },
    {
      t: "p",
      text: "쿼리 벡터에 가장 가까운 벡터를 빠르게 찾도록 만든 저장소로, 보통 approximate nearest-neighbour(근사 최근접 이웃) 인덱스를 씁니다. 말뭉치가 작다면 일반 배열과 전수 탐색으로도 충분할 수 있습니다.",
    },

    { t: "h2", text: "평가" },
    {
      t: "h3",
      text: "18. How do you evaluate a generative AI feature? (생성형 AI 기능은 어떻게 평가하나요?)",
    },
    {
      t: "p",
      text: "좋은 출력이 알려진 실제 입력을 모으고, 입력마다 무엇이 정답인지 정의하고, 변경할 때마다 그 세트로 점수를 매깁니다. 가능한 곳에는 정확 일치 검사를, 그럴 수 없는 곳에는 두 번째 모델을 심사자로 쓰고, 일부 표본은 사람이 봅니다.",
    },
    {
      t: "h3",
      text: "19. How do you evaluate a RAG system specifically? (RAG 시스템은 구체적으로 어떻게 평가하나요?)",
    },
    {
      t: "p",
      text: "두 부분으로 나눠 평가합니다. 검색에서는 올바른 chunk가 돌아왔는지를 봅니다. 생성에서는 답변이 그 chunk로 뒷받침되는지, 질문에 답하고 있는지를 봅니다. 틀린 답은 둘 중 어느 쪽에서도 나올 수 있습니다.",
    },
    {
      t: "h3",
      text: "20. What are the limits of using a model as a judge? (모델을 심사자로 쓸 때의 한계는 무엇인가요?)",
    },
    {
      t: "p",
      text: "평가받는 모델과 같은 맹점을 가질 수 있고, 유창한 글에 휘둘릴 수 있습니다. 믿고 쓰기 전에 표본을 뽑아 사람의 평가와 점수를 비교하세요.",
    },

    { t: "h2", text: "출시하기" },
    { t: "h3", text: "21. How do you control cost? (비용은 어떻게 관리하나요?)" },
    {
      t: "p",
      text: "평가를 통과하는 가장 작은 모델을 쓰고, 반복되는 프롬프트 앞부분을 캐시하고, 컨텍스트를 줄이고, 출력 길이에 상한을 두고, 급하지 않은 작업은 배치로 처리합니다.",
    },
    { t: "h3", text: "22. How do you reduce latency? (지연 시간은 어떻게 줄이나요?)" },
    {
      t: "p",
      text: "출력을 스트리밍해 사용자가 첫 단어를 바로 보게 하고, 프롬프트와 답변을 짧게 하고, 서로 독립적인 호출은 병렬로 실행하고, 단순한 요청은 더 빠른 모델로 보냅니다.",
    },
    { t: "h3", text: "23. What are the main security risks? (주요 보안 위험은 무엇인가요?)" },
    {
      t: "p",
      text: "사용자 입력이나 검색된 문서를 통한 prompt injection, 프롬프트나 로그를 통한 개인 정보 유출, 검증되지 않은 출력을 그대로 실행하는 것입니다. 모델이 읽는 것은 모두 신뢰할 수 없는 것으로, 모델이 쓰는 것은 모두 검증되지 않은 것으로 다루세요.",
    },
    {
      t: "h3",
      text: "24. Tell me about a gen AI project you built (직접 만든 생성형 AI 프로젝트를 말해 주세요)",
    },
    {
      t: "p",
      text: "이 질문을 가장 꼼꼼히 준비하세요. 문제가 무엇이었는지, 왜 모델이 알맞은 도구였는지, 품질을 어떻게 측정했는지, 실패한 것 한 가지와 무엇을 바꿨는지를 다루세요.",
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I built a RAG chatbot over our documentation and it worked really well.\n\n(저희 문서를 바탕으로 RAG 챗봇을 만들었고 아주 잘 작동했습니다.)",
        },
        {
          who: "i",
          text: "How do you know it worked well? What did you measure?\n\n(잘 작동했다는 것을 어떻게 아나요? 무엇을 측정했나요?)",
        },
      ],
      caption:
        "숫자를 준비해 두세요. 테스트 세트에서의 답변 정확도, deflection rate(상담원 연결 없이 해결된 문의 비율), 절약한 시간 같은 것입니다.",
    },
    {
      t: "p",
      text: "직무에 에이전트가 포함된다면 [에이전틱 AI 면접 질문](/questions/agentic-ai-interview-questions)으로 이어 가세요. 프로젝트 질문에는 [STAR 기법](/guides/star-method)으로 답변의 구조를 잡으세요.",
    },

    { t: "h2", text: "자주 묻는 질문" },
    {
      t: "faq",
      items: [
        {
          q: "신입에게 가장 중요한 질문은 무엇인가요?",
          a: "1번부터 13번까지와 24번입니다. 처음부터 끝까지 설명할 수 있는 작은 프로젝트 하나가 외운 정의보다 더 가치 있습니다.",
        },
        {
          q: "수학을 알아야 하나요?",
          a: "엔지니어링 직무라면 attention과 embedding이 무슨 일을 하고 왜 필요한지 알아야 합니다. 연구 직무라면 직접 유도하게 될 것으로 보고 준비하세요.",
        },
        {
          q: "답변은 얼마나 최신이어야 하나요?",
          a: "개념은 천천히 바뀌고, 모델 이름과 한도는 몇 달마다 바뀝니다. 어떤 버전을 언제 썼는지 말하고, 최근에 확인하지 않은 숫자는 인용하지 마세요.",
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
      by: "Vaswani 외 (2017), NeurIPS",
      title: "Attention Is All You Need",
      url: "https://arxiv.org/abs/1706.03762",
      note: "동료 심사를 거친 논문입니다.",
    },
    {
      by: "Lewis 외 (2020), NeurIPS",
      title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
      url: "https://arxiv.org/abs/2005.11401",
      note: "동료 심사를 거친 논문입니다.",
    },
    {
      by: "Hu 외 (2021)",
      title: "LoRA: Low-Rank Adaptation of Large Language Models",
      url: "https://arxiv.org/abs/2106.09685",
      note: "10,000배라는 수치는 논문 자체의 설정에서 GPT-3에 대해 나온 것입니다.",
    },
  ],
};

export default page;
