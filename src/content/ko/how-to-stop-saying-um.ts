import type { PageContent } from "../types";

const page: PageContent = {
  title: "면접과 발표에서 um 소리를 줄이는 방법",
  description:
    "말할 때 um과 uh를 줄이는 일곱 단계입니다. 얼마나 자주 말하는지 세는 것부터 시작합니다. 발표된 연구와 커뮤니케이션 데이터를 바탕으로 했습니다.",
  h1: "um 소리를 줄이는 방법",
  lead: "um(음)을 말없는 멈춤으로 바꾸세요. 얼마나 자주 말하는지 세고, 그 소리가 나오는 순간을 찾고, 그 자리를 비워 두는 연습을 합니다. Quantified Communications의 데이터에 따르면 평균적인 화자는 1분에 필러 워드를 약 5개 쓰고, 최적 수준은 약 1개입니다.",
  closing: "모의면접 리포트는 분당 필러 워드 수와 필러 워드가 가장 많았던 답변을 보여 줍니다.",
  blocks: [
    { t: "h2", text: "목표로 삼을 수준" },
    {
      t: "p",
      text: "0개까지 줄일 필요는 없습니다. 녹음된 말하기를 분석하는 회사인 Quantified Communications는 평균적인 화자가 1분에 필러 워드를 약 5개 쓰고, 최적 수준은 약 1개라고 보고합니다. 같은 분석에서 평균적인 화자는 1분에 3.5번만 멈추는 것으로 나타났는데, 이는 너무 적은 횟수입니다.[^1] 필러 워드를 줄이는 것과 멈춤을 늘리는 것은 같은 변화를 양쪽에서 본 것입니다.",
    },
    {
      t: "p",
      text: "면접을 앞두고 있다면 노력할 가치가 있습니다. 대본 없는 말하기를 사용한 한 실험에서 um, uh(어) 같은 채움말은 화자가 얼마나 준비되어 있고 얼마나 확신이 있는지에 대한 청자의 평가를 낮추었습니다.[^4]",
    },

    { t: "h2", text: "일곱 단계" },

    { t: "h3", text: "1. 횟수를 셉니다" },
    {
      t: "p",
      text: "말하는 동안에는 자신의 필러 워드가 들리지 않습니다. 1분짜리 답변을 녹음해서 세거나, 스크립트를 [필러 워드 카운터](/tools/filler-word-counter)에 붙여 넣으세요. Toastmasters 클럽은 모임마다 이렇게 합니다. Ah-Counter를 맡은 회원 한 명이 각 발표자의 필러 소리와 단어를 기록했다가 모임이 끝날 때 알려 줍니다.[^3]",
    },

    { t: "h3", text: "2. 어디에서 나오는지 찾습니다" },
    {
      t: "p",
      text: "필러 워드는 고르게 퍼져 있지 않습니다. Clark와 Fox Tree는 녹음된 대화를 분석하면서 um이 더 긴 지연을 예고한다고 설명하는데, 화자가 새로운 생각을 계획할 때 생기는 지연이 그런 종류입니다.[^2] 실제로는 답변의 첫머리와 요점 사이의 이음매가 그런 자리입니다. 스크립트에서 그 자리를 표시해 두세요.",
    },

    { t: "h3", text: "3. 필러 워드에 작은 동작을 짝지웁니다" },
    {
      t: "p",
      text: "Zandan의 조언은 필러 워드를 알아차릴 때마다 다리를 가볍게 두드리는 것 같은 신체 동작을 연결하라는 것입니다.[^1] 두드리는 동작이 무의식적인 습관을 알아차릴 수 있게 해 줍니다. 무언가를 바꾸려고 하기 전에 며칠 동안 일상 대화에서 이렇게 해 보세요.",
    },

    { t: "h3", text: "4. um이 있던 자리에 멈춤을 넣습니다" },
    {
      t: "p",
      text: "필러 워드가 나오려는 것이 느껴지면 입을 닫고 아무 말도 하지 마세요. 5초까지의 멈춤은 듣는 사람에게 거슬리지 않을 가능성이 큽니다.[^1] 다음 단어를 찾는 데는 대개 1초면 충분합니다.",
    },

    { t: "h3", text: "5. 말하기 전에 첫 문장을 정합니다" },
    {
      t: "p",
      text: `많은 답변이 "so, um"(그러니까, 음)으로 시작하는 이유는 화자가 방향을 정하기도 전에 말을 시작했기 때문입니다. 질문이 끝나면 숨을 한 번 쉬고, 첫 문장을 고른 다음 시작하세요. 면접에서는 질문의 일부를 되받아 말하면("The project I'm proudest of is...", 제가 가장 자랑스럽게 생각하는 프로젝트는...) 그 1초를 벌 수 있습니다.`,
    },

    { t: "h3", text: "6. 누군가에게 신호를 부탁합니다" },
    {
      t: "p",
      text: "연습 질문에 답하는 동안 필러 워드를 쓸 때마다 친구에게 손뼉을 치거나 손가락을 튕겨 달라고 부탁하세요.[^1] 불편한 방법이고, 바로 그 이유로 효과가 빠릅니다.",
    },

    { t: "h3", text: "7. 실제로 할 답변을 연습합니다" },
    {
      t: "p",
      text: "화자는 과제가 어려울수록 덜 유창해지고,[^6] 한 번도 소리 내어 말해 본 적 없는 답변은 다섯 번 말해 본 답변보다 어렵습니다. 발표의 경우 Zandan의 규칙은 말하는 시간 1분당 연습 1시간입니다.[^1] 면접의 경우 나올 가능성이 가장 높은 질문 열 개에 대한 답변을, 각각의 첫 문장이 생각하지 않아도 나올 때까지 소리 내어 말해 보세요.",
    },

    { t: "h2", text: "면접에서" },
    {
      t: "ul",
      items: [
        "질문이 끝나면 잠시 멈추세요. 그 자리에서 1초의 침묵은 자연스럽습니다.",
        "첫 문장을 천천히 말하세요. 입이 생각보다 앞서 나가게 만드는 것은 속도입니다.",
        `말의 흐름을 놓쳤다면 멈추고 "let me put that another way"(다른 식으로 말씀드리겠습니다)라고 말하세요. 필러 워드를 세 번 연달아 쓰는 것보다 깔끔합니다.`,
        `거의 매번 나오는 질문을 준비하세요. ["tell me about yourself"(자기소개를 해 주세요)](/guides/tell-me-about-yourself)부터 시작하면 됩니다.`,
      ],
    },

    { t: "h2", text: "발표에서" },
    {
      t: "p",
      text: "필러 워드는 슬라이드가 바뀌는 지점에 몰립니다. 전환마다 연결 문장을 하나씩 써 두고, 나머지는 즉흥으로 하더라도 그 문장들은 익혀 두세요. 한 문장을 마칠 때까지 한 사람을 바라보고, 시선을 다음 사람으로 옮기는 동안 멈추세요.",
    },

    { t: "h2", text: "um이 괜찮은 경우" },
    {
      t: "p",
      text: "이후에 나온 Harvard Business Review의 한 글은 필러 워드가 어떤 상황에서는 유용하다고 주장합니다.[^5] 연구 결과를 더 알고 싶다면 [필러 워드](/guides/filler-words) 가이드를 참고하세요.",
    },

    { t: "h2", text: "자주 묻는 질문" },
    {
      t: "faq",
      items: [
        {
          q: "저는 왜 um을 이렇게 많이 말할까요?",
          a: "um은 무슨 말을 할지 정하기 전에 말을 시작했을 때 나옵니다. 계획하는 동안 말할 차례를 붙잡아 두는 역할을 합니다. 긴장하면 말이 빨라지고 생각할 시간이 줄어들기 때문에 더 심해집니다.",
        },
        {
          q: "고치는 데 얼마나 걸리나요?",
          a: "발표된 수치는 없습니다. 무의식적인 습관이어서 첫 번째 진전은 그 소리를 스스로 듣는 데서 오며, 답변 하나를 녹음해 보는 것만으로도 가능합니다. 줄이려면 같은 답변을 반복해서 연습해야 합니다.",
        },
        {
          q: "um을 전부 없애야 하나요?",
          a: "아닙니다. 1분에 1개라는 목표를 널리 알린 Harvard Business Review 글도 필러 워드가 몇 개 있으면 화자가 더 친근하게 느껴질 수 있다고 말합니다. 문장 첫머리에 나오는 것을 줄이는 데 집중하세요.",
        },
        {
          q: "멈춤이 정말 um보다 나은가요?",
          a: "같은 글에 따르면 5초까지의 멈춤은 청중에게 거슬리지 않을 가능성이 큽니다. 말하는 사람에게는 실제로 들리는 것보다 훨씬 길게 느껴집니다.",
        },
        {
          q: `"like"(약간, 그러니까)와 "you know"(있잖아요)에도 효과가 있나요?`,
          a: "네. 방법은 같습니다. 그 단어를 알아차린 다음, 그 단어가 들어갈 자리를 침묵으로 비워 두면 됩니다.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Noah Zandan, Harvard Business Review (2018)",
      title: 'How to stop saying "um," "ah," and "you know"',
      url: "https://hbr.org/2018/08/how-to-stop-saying-um-ah-and-you-know",
      note: "수치는 스피치 분석 회사 Quantified Communications에서 나온 것이며 동료 심사를 거치지 않았습니다.",
    },
    {
      by: "Clark, Fox Tree (2002), Cognition 84",
      title: "Using uh and um in spontaneous speaking",
      url: "https://gwern.net/doc/psychology/linguistics/2002-clark-2.pdf",
      note: "동료 심사를 거친 논문입니다.",
    },
    {
      by: "Toastmasters International",
      title: "Ah-Counter",
      url: "https://www.toastmasters.org/membership/club-meeting-roles/ah-counter",
    },
    {
      by: "University of California eScholarship",
      title: "Filled pauses and perceived speaker readiness and certainty",
      url: "https://escholarship.org/uc/item/8579j2fh",
    },
    {
      by: "Harvard Business Review (2019)",
      title: 'Why filler words like "um" and "ah" are actually useful',
      url: "https://hbr.org/2019/08/why-filler-words-like-um-and-ah-are-actually-useful",
    },
    {
      by: "Bortfeld, Leon, Bloom, Schober, Brennan (2001), Language and Speech 44(2)",
      title:
        "Disfluency rates in conversation: effects of age, relationship, topic, role, and gender",
      url: "https://researchconnect.stonybrook.edu/en/publications/disfluency-rates-in-conversation-effects-of-age-relationship-topi/",
      note: "동료 심사를 거친 논문입니다.",
    },
  ],
};

export default page;
