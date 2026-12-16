import type { PageContent } from "../types";

const page: PageContent = {
  title: "필러 워드: 뜻, 목록, 예시",
  description:
    "필러 워드가 무엇인지, 자주 쓰이는 필러 워드 목록과 예시, 사람들이 쓰는 이유, 듣는 사람에게 미치는 영향에 대한 연구 결과를 정리했습니다.",
  h1: "필러 워드: 뜻, 목록, 예시",
  lead: "필러 워드(filler words)는 말하는 사람이 다음에 할 말을 생각하는 동안 빈틈을 채우는 소리와 짧은 단어로, um(음), uh(어), like(약간, 그러니까), you know(있잖아요) 같은 것들입니다. 누구나 씁니다. 일상 대화에서는 100단어 가운데 6단어 정도가 어떤 식으로든 유창하지 않습니다.",
  closing:
    "모의면접은 필러 워드를 답변별로 세어 주므로, 어떤 질문에서 필러 워드가 나오는지 확인할 수 있습니다.",
  blocks: [
    { t: "h2", text: "필러 워드란 무엇인가" },
    {
      t: "p",
      text: "언어학자들은 이를 비유창성(disfluency)이라고 부릅니다. 녹음된 두 사람 간 대화를 분석한 한 연구가 비유창성이 얼마나 자주 나타나는지 측정했고, 이 연구를 인용한 이후의 리뷰 논문들은 그 비율을 100단어당 약 6회로 제시합니다.[^1] 같은 연구에서 사람들은 자신이 길이나 방법을 설명하는 쪽일 때, 그리고 추상적인 도형을 묘사할 때 더 유창하지 않았는데, 둘 다 더 어려운 과제입니다.",
    },

    { t: "h2", text: "필러의 두 종류" },
    {
      t: "p",
      text: "연구자들은 채움말(filled pause)과 담화 표지(discourse marker)를 구분합니다. 채움말은 um, uh 같은 소리입니다. 담화 표지는 like, you know, I mean(그러니까 제 말은)처럼 실제 단어가 군말로 쓰인 것입니다.",
    },
    {
      t: "p",
      text: "다섯 개 연구에서 모은 스크립트 263건을 분석한 결과, 이 둘은 다르게 나타났습니다. 채움말은 남성과 여성이 비슷한 비율로 사용했습니다. 담화 표지는 여성, 더 젊은 화자, 성실성 점수가 높은 사람에게서 더 흔했습니다.[^2] 마지막 결과에 대해 저자들은 성실한 사람일수록 듣는 사람이 잘 따라오고 있는지에 더 주의를 기울이기 때문이라고 설명합니다.",
    },

    { t: "h2", text: "필러 워드 목록과 예시" },
    {
      t: "table",
      head: ["필러 워드", "종류", "예시"],
      rows: [
        [
          "um, uh, er, hmm",
          "채움말",
          `"I worked on, um, the payments team." (저는, 음, 결제 팀에서 일했습니다.)`,
        ],
        [
          "like",
          "담화 표지",
          `"It was, like, a really tight deadline." (그게, 약간, 마감이 정말 빠듯했어요.)`,
        ],
        [
          "you know",
          "담화 표지",
          `"We had to, you know, start again." (저희는, 있잖아요, 다시 시작해야 했어요.)`,
        ],
        [
          "I mean",
          "담화 표지",
          `"I mean, it worked in the end." (그러니까 제 말은, 결국에는 됐어요.)`,
        ],
        ["so", "문장을 여는 말", `"So, I joined in 2023." (그래서, 저는 2023년에 입사했습니다.)`],
        [
          "basically",
          "군더더기",
          `"Basically, I built the dashboard." (기본적으로, 제가 대시보드를 만들었습니다.)`,
        ],
        [
          "actually",
          "군더더기",
          `"I actually led that project." (사실 그 프로젝트는 제가 이끌었습니다.)`,
        ],
        [
          "literally",
          "군더더기",
          `"We literally had two days." (저희한테는 말 그대로 이틀밖에 없었어요.)`,
        ],
        [
          "kind of, sort of",
          "완곡 표현",
          `"I kind of managed the team." (제가 팀을 어느 정도 관리했습니다.)`,
        ],
        [
          "right? okay?",
          "부가 의문",
          `"We shipped it on Friday, right?" (저희가 금요일에 출시했잖아요, 그렇죠?)`,
        ],
        ["well", "문장을 여는 말", `"Well, that depends." (글쎄요, 상황에 따라 다릅니다.)`],
        [
          "just",
          "완곡 표현",
          `"I just wanted to add one point." (그냥 한 가지만 덧붙이고 싶었습니다.)`,
        ],
      ],
    },
    {
      t: "p",
      text: "아래쪽 행에 있는 단어 대부분은 평범한 단어로 쓰일 때가 많습니다. 판단 기준은 그 단어를 빼도 문장의 뜻이 같은지입니다.",
    },

    { t: "h2", text: "사람들이 um이라고 말하는 이유" },
    {
      t: "p",
      text: `가장 잘 알려진 설명은 Herbert Clark와 Jean Fox Tree의 것입니다. 이들은 녹음된 영국 영어 대화를 모은 대규모 자료를 바탕으로, uh와 um은 화자가 선택하는 단어라고 주장했습니다. uh는 짧은 지연을, um은 더 긴 지연을 예고한다는 것입니다.[^3] 이 관점에서 um은 듣는 사람에게 "아직 말하는 중이니 기다려 주세요"라고 알리는 말입니다.`,
    },
    {
      t: "p",
      text: "모두가 이 설명을 받아들이는 것은 아닙니다. 한 대중 연설가의 인터뷰들을 분석한 2005년 연구는 uh 뒤의 멈춤과 um 뒤의 멈춤이 거의 같은 길이였다는 것을 확인하고, 둘이 서로 다른 지연을 알리는 것은 아니라고 결론지었습니다.[^4] 어느 쪽이든 필러는 화자가 다음에 올 말을 계획하는 지점에서 나타나는 경향이 있습니다.",
    },

    { t: "h2", text: "필러 워드는 나쁜가요?" },
    { t: "p", text: "증거는 두 방향을 가리킵니다." },
    {
      t: "p",
      text: "듣는 사람의 기억에는 필러가 도움이 될 수도 있습니다. 한 실험에서 사람들은 이야기 가운데 um이나 uh 뒤에 나온 부분을, 말이 유창하게 이어졌을 때보다 더 잘 기억했고, 같은 자리에 기침 소리를 넣으면 기억이 더 나빠졌습니다.[^5] 이후 이 결과를 재현하려는 시도에서는 그런 이점이 확인되지 않았으므로, 아직 결론이 나지 않은 문제로 보는 것이 좋습니다.",
    },
    {
      t: "p",
      text: "화자가 어떤 인상을 주는지에 대해서는 필러가 불리하게 작용합니다. 대본 없는 말하기를 사용한 한 실험에서 채움말은 화자가 얼마나 준비되어 있고 얼마나 확신이 있는지에 대한 청자의 평가를 낮추었고, 화자가 전문가일 때도 마찬가지였습니다.[^6]",
    },
    {
      t: "p",
      text: "가장 자주 인용되는 수치는 스피치 분석 회사 Quantified Communications에서 나온 것입니다. 평균적인 화자는 1분에 필러를 약 5개 쓰고, 최적 수준은 약 1개라는 내용입니다.[^7] 동료 심사를 거친 연구가 아니라 회사의 자체 데이터이지만, 쓸 만한 목표치가 됩니다.",
    },

    { t: "h2", text: "면접에서의 필러 워드" },
    {
      t: "p",
      text: "면접은 준비가 덜 되어 있고 확신이 부족하다는 평가를 받았을 때 치르는 대가가 가장 큰 자리입니다. 목표는 중요한 지점에서 필러를 줄이는 것입니다. 각 답변의 첫 문장, 그리고 결과를 말하는 순간이 그 지점입니다. 긴 답변 중간에 나온 필러 하나는 눈에 띄지 않고 지나갑니다.",
    },
    {
      t: "ul",
      items: [
        "[필러 워드 카운터](/tools/filler-word-counter)로 내 필러 워드를 세어 보세요.",
        "그런 다음 [um 소리를 줄이는 방법](/guides/how-to-stop-saying-um)을 읽어 보세요.",
      ],
    },

    { t: "h2", text: "자주 묻는 질문" },
    {
      t: "faq",
      items: [
        {
          q: "필러 워드는 무슨 뜻인가요?",
          a: "필러 워드는 화자가 다음에 할 말을 정하는 동안 말의 빈틈을 채우는 소리나 단어입니다. 문장에 아무 의미도 더하지 않습니다. 영어에서는 um, uh, like, you know가 가장 익숙한 예입니다.",
        },
        {
          q: `"like"는 항상 필러 워드인가요?`,
          a: `아닙니다. "I like this role"(이 직무가 마음에 듭니다)에서는 동사이고, "it works like a queue"(큐처럼 작동합니다)에서는 비교 표현입니다. 그 단어를 빼도 문장의 뜻이 같다면 필러 워드입니다.`,
        },
        {
          q: "필러 워드는 프로답지 않게 들리나요?",
          a: "몇 개 정도는 정상이고 듣는 사람도 거의 알아차리지 못합니다. 실험에 따르면 채움말이 잦으면 화자가 덜 준비되어 있고 확신이 부족한 것처럼 들리며, 면접에서는 이것이 중요합니다.",
        },
        {
          q: "다른 언어에도 필러 워드가 있나요?",
          a: "네. 다만 소리는 언어마다 다릅니다. 이 가이드와 저희 카운터는 영어만 다룹니다.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Bortfeld, Leon, Bloom, Schober, Brennan (2001), Language and Speech 44(2)",
      title:
        "Disfluency rates in conversation: effects of age, relationship, topic, role, and gender",
      url: "https://researchconnect.stonybrook.edu/en/publications/disfluency-rates-in-conversation-effects-of-age-relationship-topi/",
      note: "동료 심사를 거친 논문입니다. 100단어당 약 6회라는 비율은 이후의 리뷰 논문들이 이 연구와 관련 연구에서 인용하는 수치입니다.",
    },
    {
      by: "Laserna, Seih, Pennebaker (2014), Journal of Language and Social Psychology, British Psychological Society 요약",
      title: "Links between use of speech fillers and personality",
      url: "https://www.bps.org.uk/research-digest/i-mean-you-know-im-conscientious-person-links-between-use-speech-fillers-and",
      note: "요약 글은 성격과의 연관성이 우연히 나온 결과일 수 있다고 언급합니다.",
    },
    {
      by: "Clark, Fox Tree (2002), Cognition 84",
      title: "Using uh and um in spontaneous speaking",
      url: "https://gwern.net/doc/psychology/linguistics/2002-clark-2.pdf",
      note: "동료 심사를 거친 논문입니다. 이후 O'Connell과 Kowal(2005)이 반론을 제기했습니다.",
    },
    {
      by: "Language Log, University of Pennsylvania",
      title: "On thee-yuh fillers uh and um",
      url: "https://languagelog.ldc.upenn.edu/nll/?p=15718",
      note: "지연 설명을 지지하는 증거와 반대하는 증거에 대한 논의입니다.",
    },
    {
      by: "Fraundorf, Watson (2011), Journal of Memory and Language 65(2), Beckman Institute 요약",
      title: "Speech fillers and listener recall",
      url: "https://beckman.illinois.edu/news/2012/01/watsonspeechfillers",
      note: "Muhlack과 동료들의 2021년 부분 재현 연구에서는 같은 이점이 확인되지 않았습니다.",
    },
    {
      by: "University of California eScholarship",
      title: "Filled pauses and perceived speaker readiness and certainty",
      url: "https://escholarship.org/uc/item/8579j2fh",
    },
    {
      by: "Noah Zandan, Harvard Business Review (2018)",
      title: 'How to stop saying "um," "ah," and "you know"',
      url: "https://hbr.org/2018/08/how-to-stop-saying-um-ah-and-you-know",
      note: "수치는 스피치 분석 회사 Quantified Communications에서 나온 것이며 동료 심사를 거치지 않았습니다.",
    },
  ],
};

export default page;
