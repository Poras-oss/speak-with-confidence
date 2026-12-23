import type { PageContent } from "../types";

const page: PageContent = {
  title: "Final Round AI の代わりになる面接練習ツール",
  description:
    "Final Round AI でできることと料金、{brand} との違いをまとめました。こちらは面接前の練習用で、面接中に使う copilot はありません。Final Round AI のほうが向いている場合も書いています。",
  h1: "Final Round AI の代わりになる面接練習ツール",
  lead: "Final Round AI は Interview Copilot で最もよく知られています。実際の面接を聞き取り、回答の候補を画面に表示するツールです。{brand} がするのは1つだけで、面接の前に声に出して練習することです。深掘りの質問があり、終わるとレポートが出ます。練習をしたい方のために、このページでは2つを比較し、Final Round AI のほうが向いている場合も示します。",
  closing: "最初の練習は無料で、カードの登録は要りません。10分ほどで終わります。",
  blocks: [
    { t: "h2", text: "Final Round AI とは" },
    {
      t: "p",
      text: "Final Round AI は3つのツールをセットで販売しています。同社の料金ページには、面接中のライブ支援を行う Interview Copilot、練習用の AI Mock Interview、そして Career Coach が載っています。[^1] よく知られているのは Copilot です。実際の通話中に面接官の発言を聞き取り、あなたが話している間に回答の候補を表示します。G2 の製品掲載ページには、面接中にバックグラウンドで動作し、画面共有中も動くと書かれています。[^2]",
    },
    {
      t: "p",
      text: "レビューでは、この2つの機能が分けて評価される傾向があります。模擬面接モードは、順序立てた準備に役立つとおおむね評されています。批判を受けているのはライブの Copilot で、その多くは、使うことが誠実と言えるのか、そして検出されうるのかという点です。[^3]",
    },

    { t: "h2", text: "Final Round AI と {brand} の比較" },
    {
      t: "table",
      head: ["", "Final Round AI", "{brand}"],
      rows: [
        ["主な用途", "実際の面接中の支援と、練習", "面接前の練習"],
        ["面接中のライブ支援", "あり（Interview Copilot）", "なし"],
        ["模擬面接", "あり", "あり。音声で行い、深掘りの質問がある"],
        [
          "履歴書と求人票にもとづく質問",
          "ここでは比較していません",
          "あり",
        ],
        [
          "フィードバック",
          "ここでは比較していません",
          "各回答からの引用、欠けていた点、より良い言い方、話す速さ、フィラーワード、間（ま）",
        ],
        [
          "料金",
          "同社のページには、月額 $90、四半期払いで月額 $60、年払いで月額 $25（年額 $300）と記載",
          "毎日の無料利用枠あり。30日間 {price} で上限なし",
        ],
        ["更新", "サブスクリプション", "1回払い。自動では更新されません"],
        ["練習できる言語", "ここでは比較していません", "8言語。英語では面接官が音声で話します"],
      ],
    },
    {
      t: "p",
      text: "料金は Final Round AI 自身の料金ページによるものです。[^1] 2026年9月に決済ページを確認した競合他社は、これより高い月額 $150 という金額を報告しています。[^4] 支払う前に、finalroundai.com で現在の金額を確かめてください。「ここでは比較していません」とした行は、公開情報からは私たちが確認できなかった項目です。2026年12月21日に確認しました。",
    },

    { t: "h2", text: "面接中に使うか、面接前に使うか" },
    {
      t: "p",
      text: "Copilot は、面接が進んでいる最中に答えを提供します。{brand} では、助けなしで答えられるようになるまで事前に練習します。",
    },
    {
      t: "p",
      text: "面接中の支援を使うことにはリスクがあり、それをどう見るかはご自身で判断してください。AI が生成した答えを読み上げていると考えた候補者を、雇用主が公の場で指摘した例があります。[^5] 不正検出を販売する企業は、特定のツールを見抜くためのガイドを公開しています。[^3] 面接中に、開示せずに支援を受けることが許されるかどうかは、議論が分かれています。[^6] あるレビューは、雇用主の圧倒的多数がそれを虚偽の申告とみなすと述べています。[^3]",
    },
    {
      t: "p",
      text: "練習にはそうしたリスクがありません。身につけたことは次の面接でも使え、対面の面接でも同じです。",
    },

    { t: "h2", text: "Final Round AI のほうが向いている場合" },
    {
      t: "ul",
      items: [
        "面接そのものの最中に支援がほしい。{brand} にはその機能がありません。",
        "コーチングと練習を1つのサブスクリプションで済ませたい。Final Round AI は、他のツールと Career Coach をセットにしています。[^1]",
      ],
    },

    { t: "h2", text: "{brand} のほうが向いている場合" },
    {
      t: "ul",
      items: [
        "答える力を伸ばしたくて、そのために練習するつもりがある。",
        "自分の履歴書から作られた質問がほしい。[履歴書をもとにした模擬面接](/ai-mock-interview-from-resume)をご覧ください。",
        "厳しく問われたい。実際の面接官と同じように、あいまいな答えには深掘りの質問が来ます。",
        "自分の話し方を数字で知りたい。[音声の模擬面接で測るもの](/voice-mock-interview)をご覧ください。",
        "サブスクリプションは避けたい。プレミアムは30日間 {price} の1回払いです。",
      ],
    },

    { t: "h2", text: "練習の進め方" },
    {
      t: "ol",
      items: [
        "アプリを開いて模擬面接を選びます。始めるのにアカウントは要りません。",
        "職種を入力し、履歴書を追加して、求人票を貼り付けます。",
        "面接官と長さを選びます。質問は3問、5問、7問のいずれかです。",
        "声に出して答えます。答えがあいまいだと、深掘りの質問が来ます。",
        "レポートを読み、いちばん弱かった答えをやり直します。",
      ],
    },
    {
      t: "p",
      text: "最初に練習する質問は、[行動面接の質問](/guides/behavioral-interview-questions)と[面接練習の質問](/guides/mock-interview-questions)をご覧ください。",
    },

    { t: "h2", text: "よくある質問" },
    {
      t: "faq",
      items: [
        {
          q: "Final Round AI は無料ですか？",
          a: "同社の料金ページに載っているのは有料プランだけです。[^1] 現在トライアルがあるかどうかは、サイトで確認してください。",
        },
        {
          q: "Final Round AI は信頼できるサービスですか？",
          a: "はい。実在する企業で、製品も実際に動いており、ベンチャー投資で $6.88 million（688万ドル）を調達したと同社は述べています。[^7] レビューで意見が分かれているのは、面接でライブの Copilot を使うことと、請求についてです。",
        },
        {
          q: "{brand} に interview copilot はありますか？",
          a: "ありません。練習用のツールです。実際の面接中に動くものは何もありません。",
        },
        {
          q: "面接官は、相手がライブの AI アシスタントを使っていると気づけますか？",
          a: "気づくこともあります。あるレビューは、画面共有中にオーバーレイが映り込んだ事例を報告しています。[^3] 気づかれないと保証できるツールはありません。",
        },
        {
          q: "どちらが安いですか？",
          a: "{brand} です。毎日の利用枠の範囲なら無料で、30日間 {price} でその枠がなくなります。Final Round AI で掲載されている最安値は月額 $25 で、年額 $300 としてまとめて支払います。",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Final Round AI",
      title: "Final Round AI pricing",
      url: "https://www.finalroundai.com/blog/final-round-ai-pricing",
      note: "同社自身のページ。",
    },
    {
      by: "G2",
      title: "Final Round AI reviews",
      url: "https://www.g2.com/products/final-round-ai/reviews",
      note: "ベンダーが提供した製品説明と、ユーザーレビュー。",
    },
    {
      by: "Loopcv",
      title: "Final Round AI review: pricing, detection risk, and honest verdict",
      url: "https://blog.loopcv.pro/final-round-ai-review/",
      note: "求職支援の別の企業による第三者レビュー。",
    },
    {
      by: "OphyAI (2026)",
      title: "Final Round AI pricing 2026",
      url: "https://ophyai.com/blog/career-advice/final-round-ai-pricing",
      note: "競合他社が公開したもの。2026年9月29日に確認した料金を報告しています。",
    },
    {
      by: "Fortune (2024年10月23日)",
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
      note: "同社自身のページ。",
    },
  ],
};

export default page;
