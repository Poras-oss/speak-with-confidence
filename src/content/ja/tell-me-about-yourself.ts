import type { PageContent } from "../types";

const page: PageContent = {
  title: "英語面接の自己紹介：Tell me about yourself の答え方と例文",
  description:
    '面接の自己紹介 "tell me about yourself" に60秒から90秒で答えるための構成を紹介します。新卒、経験者、キャリアチェンジ向けの例文と、想定される深掘りの質問も載せています。',
  h1: '面接の自己紹介 "tell me about yourself" の答え方',
  lead: '面接の自己紹介を求める "tell me about yourself"（自己紹介をしてください）には、60秒から90秒で、3つの部分に分けて答えます。今していること、この仕事に関係する過去の経験、そしてこの職種を希望する理由です。以下に、新卒、経験者、キャリアチェンジをする人向けの例文と、それぞれの答えが招く深掘りの質問を載せています。',
  closing:
    "深掘りの質問をしてくる面接官に、自分の答えを話してみてください。レポートでは話す速さがわかり、あいまいだった部分が引用されます。",
  blocks: [
    { t: "h2", text: "この質問が不安を呼ぶ理由" },
    {
      t: "p",
      text: `たいてい最初に聞かれる質問で、はっきりした正解がないからです。求職者約6,000人を対象にした Totaljobs の調査では、"tell me about yourself" は面接で2番目に恐れられている質問で、1位は "why should I hire you?"（なぜあなたを採用すべきですか）でした。[^1]`,
    },
    {
      t: "p",
      text: "とはいえ、出だしで面接の結果が決まるわけではありません。面接官166人と応募者691人を対象にした研究では、採用の判断のうち最初の1分で下されたものは4.9%だけで、最初の5分以内に下されたものは25.5%でした。約60%は15分の時点までに下されていました。[^2][^3] 明確な最初の答えは助けになりますが、つまずいても取り返すことはできます。",
    },

    { t: "h2", text: "3つの部分からなる構成" },
    {
      t: "p",
      text: "多くの大学のキャリアセンターが、現在、過去、未来という同じ構成を教えています。これは Lily Zhang が The Muse に書いたアドバイスに由来します。[^4]",
    },
    {
      t: "ol",
      items: [
        "現在。今の職務または専攻と、そこで最近行ったことを1つ。",
        "過去。この仕事に最も関係のある、以前の経験を1つか2つ。残りは履歴書に任せます。",
        "未来。なぜこの会社のこの職種を希望するのか。",
      ],
    },
    {
      t: "p",
      text: "順番は変えて構いません。学生や離職中の人によくあるように、現在よりも過去のほうが強い場合は、過去から始めてください。[^5]",
    },

    { t: "h2", text: "自己紹介の例文" },
    {
      t: "p",
      text: "以下は形を示すための例です。実際の答えには、あなた自身の事実を使ってください。",
    },

    { t: "h3", text: "新卒" },
    {
      t: "answer",
      text: `"I'm in my final year of computer science at Pune University. This semester I built a placement tracker for our department that about 300 students now use to follow their applications. I wrote the backend in Node and learned more from the bugs than from any course. Before that I interned for two months at a logistics startup, where I fixed issues in their order API. I'm applying here because your graduate programme puts new engineers on a product team from the first month, and I want to keep working on software that real users depend on."\n\n（私は Pune University のコンピューターサイエンス専攻の最終学年です。今学期は学科向けに就職活動の管理ツールを作り、今では約300人の学生が応募状況の確認に使っています。バックエンドは Node で書き、どの授業よりもバグから多くを学びました。その前は物流のスタートアップで2か月間インターンをし、注文 API の不具合を修正しました。御社に応募したのは、新卒向けプログラムで新人エンジニアが最初の月からプロダクトチームに配属されるからです。実際のユーザーが頼りにするソフトウェアに、これからも携わりたいと考えています。）`,
    },

    { t: "h3", text: "経験者" },
    {
      t: "answer",
      text: `"I'm a backend engineer with four years in payments. At my current company I own the refunds service, and last year I cut its failure rate from about 2% to under 0.3% by adding idempotency keys and a retry queue. Before that I spent two years at a services firm building APIs for a bank, which is where I learned to work with compliance teams. I'm looking for a role with more system design in it, and this team is rebuilding its ledger, which is the problem I most want to work on."\n\n（私は決済分野で4年の経験があるバックエンドエンジニアです。現在の会社では返金サービスを担当しており、昨年は冪等性キーとリトライキューを追加して、失敗率を約2%から0.3%未満に下げました。その前は受託開発の会社で2年間、銀行向けの API を構築し、そこでコンプライアンスチームとの仕事の進め方を学びました。システム設計により多く関われる職種を探しており、このチームは台帳を作り直しています。それは私がいちばん取り組みたい課題です。）`,
    },

    { t: "h3", text: "キャリアチェンジ" },
    {
      t: "answer",
      text: `"I taught secondary school maths for six years. In the last two I also ran our school's move to online assessment, which meant analysing results for 900 students each term in spreadsheets and then in SQL. I found I liked that work more than the teaching, so I completed a data analytics certificate last year and built two projects on public education data. I'm applying for this analyst role because it combines that analysis with explaining results to non-specialists, which is what I did every day in a classroom."\n\n（私は中等学校で6年間、数学を教えていました。最後の2年間は学校のオンライン評価への移行も担当し、毎学期900人の生徒の成績を、最初はスプレッドシートで、のちに SQL で分析しました。教えることよりもその仕事のほうが好きだと気づいたので、昨年データ分析の修了証を取得し、公開されている教育データを使ったプロジェクトを2つ作りました。このアナリスト職に応募したのは、そうした分析と、専門家ではない人に結果を説明することの両方が求められるからです。後者は、私が教室で毎日していたことです。）`,
    },

    { t: "h2", text: "弱い答えと、それに対する深掘りの質問" },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I'm a hardworking and passionate person. I was born in Nagpur, did my schooling there, and then I did my B.Tech. I'm a quick learner and a team player.\n\n（私は努力家で、情熱のある人間です。ナーグプルで生まれ、そこで学校に通い、その後 B.Tech を取得しました。物覚えが早く、チームワークが得意です。）",
        },
        {
          who: "i",
          text: "What is one thing you have built or done that shows that?\n\n（それを示す、あなたが作ったものや行ったことを1つ挙げてください。）",
        },
      ],
      caption:
        "深掘りの質問は、最初の答えに欠けていた根拠を求めています。良い最初の答えには、それがすでに含まれています。",
    },
    {
      t: "p",
      text: "hardworking（努力家）や passionate（情熱的）といった言葉は主張です。数字、プロジェクト、成果は根拠であり、面接官が書き留めるのはそちらです。",
    },

    { t: "h2", text: "よくある失敗" },
    {
      t: "ul",
      items: [
        "履歴書を一行ずつ読み上げる。面接官はすでに手元に持っています。",
        "子どもの頃の話や家族の背景から始める。",
        "2分を超えて話し続ける。まだ2社目の話をしているなら、削ってください。",
        "この職種を希望する理由を言わずに終える。",
        `すき間を "um"（えーと）や "so basically"（まあ要するに）で埋める。[フィラーワードカウンター](/tools/filler-word-counter)を使えば、どのくらいの頻度で言っているかがわかります。`,
      ],
    },

    { t: "h2", text: "声に出して練習する" },
    {
      t: "p",
      text: "3つの要点を紙に書き、それから答えを声に出して言い、時間を計ります。読まずに3回行ってください。そのあとに質問も受けたい場合は、[音声の模擬面接](/voice-mock-interview)が、あなたの話した内容にもとづいて深掘りの質問をします。",
    },

    { t: "h2", text: "よくある質問" },
    {
      t: "faq",
      items: [
        {
          q: "答えの長さはどのくらいがよいですか？",
          a: "60秒から90秒です。大学のキャリアガイドは上限を2分としています。普通の話す速さなら、90秒は英語で約200語です。",
        },
        {
          q: '"walk me through your resume"（履歴書に沿って経歴を説明してください）は同じ質問ですか？',
          a: "ほぼ同じです。同じ3つの部分を使いますが、面接官は経歴を尋ねているので、過去により多くの時間をかけ、年代順に話してください。",
        },
        {
          q: "趣味や家族のことに触れるべきですか？",
          a: "そのどれかが、この仕事を希望する理由の説明になる場合だけです。この質問は、候補者としてのあなたについて尋ねています。生まれた場所や両親の職業は省いて構いません。",
        },
        {
          q: "職歴がない場合はどうすればよいですか？",
          a: "学位、プロジェクトを1つ、そしてインターンシップ、コンテスト、サークルや学生団体での役割など、授業以外で行ったことを1つ使ってください。上の新卒の例文がその形になっています。",
        },
        {
          q: "答えを暗記するべきですか？",
          a: "3つの要点を覚え、毎回新しい言葉で話してください。一語一句暗唱した台本は暗唱にしか聞こえませんし、一行忘れただけで答え全体が止まってしまうことがあります。",
        },
      ],
    },
  ],
  sources: [
    {
      by: "World Economic Forum (2017)",
      title: "The 3 interview questions job seekers are most scared of being asked",
      url: "https://www.weforum.org/stories/jobs-and-the-future-of-work/the-3-interview-questions-job-seekers-are-most-scared-of-being-asked/",
      note: "求職者約6,000人を対象にした Totaljobs の調査を報じたもの。",
    },
    {
      by: "Frieder, Van Iddekinge, Raymark (2016), Journal of Occupational and Organizational Psychology 89",
      title: "How quickly do interviewers reach decisions?",
      url: "https://doi.org/10.1111/joop.12118",
      note: "査読あり。数字は、いつ判断したかについての面接官自身の報告です。",
    },
    {
      by: "British Psychological Society Research Digest",
      title: "Do interviewers really make a hiring decision in the first four minutes?",
      url: "https://bps.org.uk/research-digest/do-interviewers-really-make-hiring-decision-first-four-minutes",
      note: "上記の研究をわかりやすい言葉でまとめた要約。",
    },
    {
      by: "Lily Zhang, The Muse。Time に転載 (2015)",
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
