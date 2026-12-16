import type { PageContent } from "../types";

const HEAD = ["質問", "確認されること", "想定される深掘りの質問"];

const page: PageContent = {
  title: "面接練習の質問20選と回答例",
  description:
    "面接練習の質問を5つのグループに分けて20問紹介します。それぞれの質問で確認されること、想定される深掘りの質問、回答例に加え、30分の練習プランも載せています。",
  h1: "面接練習の質問と回答例",
  lead: "面接練習（模擬面接）に使える質問を、5つのグループに分けて20問紹介します。質問ごとに、確認されることと想定される深掘りの質問を示し、回答例と、声に出して練習するための30分のプランも載せています。",
  closing: "これらの質問を声で尋ねてもらい、あなたの答えに応じた深掘りの質問を受けてみてください。",
  blocks: [
    { t: "h2", text: "決まったリストで練習する価値" },
    {
      t: "p",
      text: "面接は、感じているよりも予測しやすいものです。2022年のメタ分析は、すべての候補者に同じ質問をする構造化面接を、一般的な選考手法の中で職務成績を最もよく予測するものと位置づけました。[^1] そのため多くの雇用主は決まったリストに沿って面接を行い、同じ質問が何度も出てきます。",
    },
    {
      t: "p",
      text: "予測できないのは深掘りの質問です。構造化面接の研究についての主要なレビューは、掘り下げる質問と追加の質問を独立したテーマとして扱っています。[^4] 以下の質問には、それぞれ想定される深掘りの質問を添えています。",
    },

    { t: "h2", text: "最初の質問" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Tell me about yourself（自己紹介をしてください）",
          "要約できるか、関係のある話にとどまれるか",
          "Which of those are you proudest of?（その中でいちばん誇りに思っているのはどれですか）",
        ],
        [
          "Walk me through your resume（履歴書に沿って経歴を説明してください）",
          "経歴が一つの筋の通った話になっているか",
          "Why did you leave that role?（なぜその職を離れたのですか）",
        ],
        [
          "Why are you looking for a new job?（なぜ新しい仕事を探しているのですか）",
          "動機と、雇用主についての話し方",
          "What would have made you stay?（何があれば残っていましたか）",
        ],
        [
          "What do you know about us?（当社について何を知っていますか）",
          "準備をしてきたか",
          "What would you change about our product?（当社の製品のどこを変えますか）",
        ],
      ],
    },

    { t: "h2", text: "志望動機と適性" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Why do you want this role?（なぜこの職種を希望するのですか）",
          "仕事の内容を理解しているか",
          "Which part of it will be hardest for you?（その中であなたにとっていちばん難しいのはどの部分ですか）",
        ],
        [
          "Why should we hire you?（なぜあなたを採用すべきですか）",
          "自分の経験を会社のニーズに結びつけられるか",
          "What would the other candidates say?（他の候補者なら何と言うでしょうか）",
        ],
        [
          "What are your strengths?（あなたの強みは何ですか）",
          "根拠に裏付けられた自己理解",
          "Give me an example from this year（今年の例を1つ挙げてください）",
        ],
        [
          "What is your biggest weakness?（最大の弱みは何ですか）",
          "正直さと、フィードバックを受けて行動するか",
          "When did it last cause a problem?（それが最後に問題になったのはいつですか）",
        ],
      ],
    },

    { t: "h2", text: "行動についての質問" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Tell me about a time you disagreed with a colleague（同僚と意見が対立したときのことを教えてください）",
          "対立にどう対処するか",
          "What did they think of the outcome?（相手はその結果をどう思いましたか）",
        ],
        [
          "Describe a time you failed（失敗したときのことを教えてください）",
          "当事者意識と学び",
          "What would you do differently?（今ならどこを変えますか）",
        ],
        [
          "Tell me about a time you led without authority（権限のない立場で主導したときのことを教えてください）",
          "影響力",
          "Who resisted, and why?（誰が、なぜ反対しましたか）",
        ],
        [
          "Describe a decision you made with incomplete information（情報が不十分なまま下した決断について教えてください）",
          "不確実な状況での判断力",
          "How did you know it was the right call?（それが正しい判断だったと、どうしてわかったのですか）",
        ],
      ],
    },

    { t: "h2", text: "仕事の内容についての質問" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Explain a project on your resume（履歴書にあるプロジェクトを説明してください）",
          "理解の深さ",
          "What was your part, separate from the team's?（チームとは別に、あなたが担当した部分は何ですか）",
        ],
        [
          "What was the hardest problem you solved?（解決した中でいちばん難しかった問題は何ですか）",
          "どう筋道を立てて考えるか",
          "What else did you try first?（その前にほかに何を試しましたか）",
        ],
        [
          "How did you measure success?（成功をどう測りましたか）",
          "数字にもとづいて仕事をしているか",
          "How was that number collected?（その数字はどうやって集めたのですか）",
        ],
        [
          "What would you do in your first 90 days?（最初の90日間に何をしますか）",
          "どう計画を立てるか",
          "What if that takes twice as long?（それに倍の時間がかかったらどうしますか）",
        ],
      ],
    },

    { t: "h2", text: "最後の質問" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Where do you see yourself in five years?（5年後の自分をどう思い描いていますか）",
          "その職種に見合った向上心",
          "What if that path is not available here?（その道が当社になかったらどうしますか）",
        ],
        [
          "What are your salary expectations?（希望給与はどのくらいですか）",
          "予算に合うか",
          "How did you arrive at that figure?（その金額はどうやって出したのですか）",
        ],
        [
          "When can you join?（いつ入社できますか）",
          "退職予告期間と他社の内定",
          "Can that be shortened?（それは短縮できますか）",
        ],
        [
          "Do you have any questions for us?（何か質問はありますか）",
          "関心の度合いと、何を重視しているか",
          "ありません。ここはあなたが主導する場面です。",
        ],
      ],
    },
    {
      t: "p",
      text: `このうち3つは、候補者が最も恐れる質問です。求職者約6,000人を対象にした Totaljobs の調査では、上位3つは "why should I hire you?"、"tell me about yourself"、"what is your biggest weakness?" でした。[^2] 練習はこの3つから始めてください。`,
    },

    { t: "h2", text: "回答例" },

    { t: "h3", text: "Why should we hire you?（なぜあなたを採用すべきですか）" },
    {
      t: "answer",
      text: `"You need someone who can take over the reporting pipeline without a long handover. I built and ran the same kind of pipeline at my current company for two years, moving it from weekly manual exports to a daily automated job, and I have already worked with the warehouse you use."\n\n（御社が必要としているのは、長い引き継ぎなしでレポーティングのパイプラインを引き受けられる人です。私は現在の会社で同じ種類のパイプラインを構築して2年間運用し、週次の手作業でのエクスポートから日次の自動ジョブへと移行させました。御社が使っているデータウェアハウスも、すでに扱った経験があります。）`,
    },

    { t: "h3", text: "Describe a time you failed（失敗したときのことを教えてください）" },
    {
      t: "answer",
      text: `"Last year I launched an email campaign to 40,000 customers with a broken discount code. I had tested the email but not the checkout. We fixed it within two hours and honoured the discount manually for 300 orders. Since then nothing I send goes out until someone else has completed a purchase with it."\n\n（昨年、40,000人の顧客に向けたメールキャンペーンを、使えない割引コードのまま配信してしまいました。メールはテストしていましたが、購入手続きはテストしていませんでした。2時間以内に修正し、300件の注文には手作業で割引を適用しました。それ以来、私が送るものは、ほかの誰かがそれを使って購入を完了するまで配信しないことにしています。）`,
    },
    {
      t: "p",
      text: "この答えは STAR に沿っています。Situation（状況）、Task（課題）、Action（行動）、Result（結果）の頭文字です。DDI は、1974年にこの形式を導入したと述べています。[^3] 省かれがちなのは結果の部分なので、その後何が変わったかを話してください。",
    },

    { t: "h3", text: "What is your biggest weakness?（最大の弱みは何ですか）" },
    {
      t: "answer",
      text: `"I tend to go quiet in large meetings and send my thoughts afterwards, by which time the decision is made. I now prepare one point before every meeting and make it in the first ten minutes."\n\n（私は大人数の会議では黙ってしまい、あとから考えを送る傾向があります。その頃にはもう結論が出ています。今は毎回、会議の前に意見を1つ用意し、最初の10分のうちに発言するようにしています。）`,
    },
    {
      t: "p",
      text: `より詳しいガイド：[面接の自己紹介 "tell me about yourself" の答え方](/guides/tell-me-about-yourself)と[人事面接の質問](/guides/hr-interview-questions)。`,
    },

    { t: "h2", text: "30分の練習プラン" },
    {
      t: "ol",
      items: [
        "5分。各グループから質問を1つずつ選び、それぞれに箇条書きを3つ書きます。",
        "15分。誰かにその5つの質問を声で尋ねてもらい、それぞれ深掘りの質問を1つしてもらいます。録音してください。",
        "5分。いちばん弱かった答えだけを聞き返します。",
        "5分。その質問にもう一度答えます。",
      ],
    },
    {
      t: "p",
      text: "いちばん強い材料は早めに出してください。実際の面接691件を調べたある研究では、面接官自身の報告によると、約60%の判断が最初の15分以内に下されていました。[^5]",
    },
    {
      t: "p",
      text: "質問を尋ねてくれる人がいない場合は、[音声の模擬面接](/voice-mock-interview)が質問をして、あなたの発言を文章にまとめます。模擬面接が初めてであれば、[模擬面接とは](/guides/what-is-a-mock-interview)をお読みください。",
    },

    { t: "h2", text: "よくある質問" },
    {
      t: "faq",
      items: [
        {
          q: "模擬面接の質問は何問がよいですか？",
          a: "1回の練習には5問から7問で十分です。深掘りの質問を含めて15分から25分かかり、いちばん弱かった答えをやり直す余力も残ります。",
        },
        {
          q: "答えを書き出しておくべきですか？",
          a: "答えごとに箇条書きを3つ書き、それ以上は書かないでください。完全な台本を作ると暗唱しているように聞こえますし、どのみち深掘りの質問で台本から外れることになります。",
        },
        {
          q: "自分の職種に合った質問はどこで手に入りますか？",
          a: `求人票からです。要件の一つひとつを質問に変えてください。"experience with stakeholder management"（ステークホルダー管理の経験）は、"tell me about a time you managed a difficult stakeholder"（難しいステークホルダーに対応したときのことを教えてください）になります。`,
        },
        {
          q: "誰に質問してもらえばよいですか？",
          a: "深掘りの質問をしてくれる人なら誰でも構いません。友人、メンター、AI面接官のどれでも役に立ちます。リストを自分で読むだけでは役に立ちません。誰も突っ込んでこないからです。",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Sackett, Zhang, Berry, Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "査読を経たメタ分析。",
    },
    {
      by: "World Economic Forum (2017)",
      title: "The 3 interview questions job seekers are most scared of being asked",
      url: "https://www.weforum.org/stories/jobs-and-the-future-of-work/the-3-interview-questions-job-seekers-are-most-scared-of-being-asked/",
      note: "求職者約6,000人を対象にした Totaljobs の調査を報じたもの。",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "この手法の由来についての同社自身の説明。",
    },
    {
      by: "Levashina, Hartwell, Morgeson, Campion (2014), Personnel Psychology 67",
      title:
        "The structured employment interview: narrative and quantitative review of the research literature",
      url: "https://doi.org/10.1111/peps.12052",
      note: "査読を経たレビュー。掘り下げる質問と追加の質問を扱っています。",
    },
    {
      by: "Frieder, Van Iddekinge, Raymark (2016), Journal of Occupational and Organizational Psychology 89",
      title: "How quickly do interviewers reach decisions?",
      url: "https://doi.org/10.1111/joop.12118",
      note: "査読あり。",
    },
  ],
};

export default page;
