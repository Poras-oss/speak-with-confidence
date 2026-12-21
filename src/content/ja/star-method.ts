import type { PageContent } from "../types";

const page: PageContent = {
  title: "STAR法とは：面接での答え方、例文とテンプレート",
  description:
    "STAR法とは何か、各部分にかける長さ、穴埋め式のテンプレート、3つの例文、そして STAR の答えを弱くする失敗を紹介します。",
  h1: "面接で使う STAR法：例文とテンプレート",
  lead: "STAR法は、過去の経験についての面接の質問に、Situation（状況）、Task（課題）、Action（行動）、Result（結果）の4つの部分で答える方法です。最初の2つは合わせて2文ほどにとどめ、時間の大半を行動に使い、数字の入った結果で締めくくります。",
  closing:
    "STAR の答えを1つ書いたら、省いた点を尋ねてくる面接官に声に出して話してみてください。",
  blocks: [
    { t: "h2", text: "STAR は何の略か" },
    {
      t: "table",
      head: ["部分", "話す内容", "答えに占める割合"],
      rows: [
        ["Situation（状況）", "いつ、どこで起きたことかを、1、2文で。", "約10%"],
        ["Task（課題）", "自分が責任を負っていたこと、または目標。", "約10%"],
        [
          "Action（行動）",
          `自分がしたことを、順を追って。"we"（私たち）ではなく "I"（私）で話します。`,
          "約60%",
        ],
        ["Result（結果）", "何が変わったかを数字で。そして学んだこと。", "約20%"],
      ],
    },
    {
      t: "p",
      text: "割合は目安です。行動が答えの大半を占め、話す時間の最大60%になるという一般的な助言に沿っています。[^1]",
    },

    { t: "h2", text: "この方法の由来" },
    {
      t: "p",
      text: "リーダーシップ分野のコンサルティング会社 DDI は、同社の行動面接システム Targeted Selection の一部として、1974年に STAR を導入したと述べています。[^2] 現在では大学のキャリアセンターが、行動面接の答えを組み立てる標準的な方法として、求職者に教えています。[^4]",
    },
    {
      t: "p",
      text: "面接研究のメタ分析によると、過去の行動についての質問は、あなたならどうするかを尋ねる質問より職務成績をよく予測します。[^3] 面接官がこうした質問を続けるのはそのためです。",
    },

    { t: "h2", text: "穴埋め式のテンプレート" },
    {
      t: "ol",
      items: [
        `Situation（状況）： "At [company or course], in [month and year], [what was happening]."（[会社または授業] で、[年月] に、[起きていたこと]。）`,
        `Task（課題）： "I was responsible for [goal], and the problem was [obstacle]."（私は [目標] を担当していて、問題は [障害] でした。）`,
        `Action（行動）： "First I [step]. Then I [step]. When [complication], I [step]."（まず [手順] をしました。次に [手順] をしました。[想定外の事態] が起きたときは、[手順] をしました。）`,
        `Result（結果）： "As a result, [number changed from X to Y]. Since then I [what you do differently]."（その結果、[数字が X から Y に変化]。それ以来、[変えたやり方] をしています。）`,
      ],
    },
    {
      t: "p",
      text: "下書きを[STAR 回答チェッカー](/tools/star-answer-checker)に貼り付けると、どの部分が見つかったかと、話すのにかかる時間がわかります。",
    },

    { t: "h2", text: "3つの例文" },
    {
      t: "h3",
      text: `経験者："Tell me about a time you improved a process"（プロセスを改善したときのことを教えてください）`,
    },
    {
      t: "answer",
      text: `"At my last company, in early 2026, our release process took a full day and failed about one time in four. I owned the deployment pipeline. I timed each stage for two weeks and found that manual database checks took five of the eight hours. I wrote scripts for the three checks we ran every time, added them to the pipeline, and kept one manual review for schema changes. As a result, releases dropped from eight hours to ninety minutes and failures fell to about one in twenty. Since then I measure a process before I change it."\n\n（前職では2026年の初め、リリース作業に丸1日かかり、4回に1回ほど失敗していました。私はデプロイパイプラインの担当でした。2週間かけて各段階の時間を計ったところ、8時間のうち5時間を手作業のデータベース確認が占めていることがわかりました。そこで、毎回行っていた3つの確認をスクリプトにしてパイプラインに組み込み、スキーマ変更についてだけ手作業のレビューを1つ残しました。その結果、リリースは8時間から90分に短縮され、失敗は20回に1回ほどに減りました。それ以来、プロセスを変える前にまず計測するようにしています。）`,
    },
    {
      t: "h3",
      text: `新卒："Tell me about a time you worked in a team"（チームで取り組んだときのことを教えてください）`,
    },
    {
      t: "answer",
      text: `"In my final-year project, four of us built an attendance app for our department, and two weeks before the deadline we had no working login. I was responsible for the backend. I listed what was blocking each person, found that we were all waiting on one database design, and proposed we freeze it that evening. I then paired with the teammate building the login screen for two days until it worked. We submitted on time, the department used the app for the next semester, and I learned to settle shared decisions early."\n\n（最終学年のプロジェクトでは、4人で学科向けの出席管理アプリを作りましたが、締め切りの2週間前になってもログイン機能が動いていませんでした。私はバックエンドの担当でした。各メンバーの作業を止めている原因を書き出すと、全員が1つのデータベース設計を待っていることがわかったので、その日の夜に設計を確定させようと提案しました。その後、ログイン画面を作っていたチームメイトと2日間ペアで作業し、動くようにしました。期限どおりに提出でき、アプリは次の学期に学科で使われました。この経験から、全員に関わる決定は早めに固めることを学びました。）`,
    },
    {
      t: "h3",
      text: `顧客対応："Tell me about a difficult customer"（対応が難しかった顧客について教えてください）`,
    },
    {
      t: "answer",
      text: `"Last year a client called three times in one morning because an invoice had been charged twice. I handled their account. I confirmed the duplicate in our billing system while they were on the line, told them the refund would take three working days, and emailed the confirmation before we hung up. I then checked their other invoices and found a second duplicate they had not noticed. Both were refunded that week, the client renewed two months later, and I reported the bug that had caused it."\n\n（昨年、ある顧客から、請求書が二重に請求されたという電話が午前中だけで3回ありました。私はその顧客の担当でした。電話がつながっている間に請求システムで重複を確認し、返金には3営業日かかると伝え、電話を切る前に確認のメールを送りました。そのあと他の請求書も調べ、顧客が気づいていなかった2件目の重複を見つけました。どちらもその週のうちに返金され、顧客は2か月後に契約を更新しました。原因になっていたバグは私が報告しました。）`,
    },

    { t: "h2", text: "弱い STAR の答えと、それに対する深掘りの質問" },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "Our team was behind on a project, so we all worked hard, communicated better, and we delivered it on time.\n\n（チームのプロジェクトが遅れていたので、全員で懸命に働き、連携を良くして、期限どおりに納品しました。）",
        },
        {
          who: "i",
          text: "What did you personally do that changed the outcome?\n\n（結果を変えるために、あなた個人は何をしましたか。）",
        },
      ],
      caption: "この答えには状況と結果がありますが、行動がありません。",
    },

    { t: "h2", text: "STAR の答えを弱くする失敗" },
    {
      t: "ul",
      items: [
        "状況の説明が長すぎる。30秒たってもまだ背景を話しているなら、削ってください。",
        `最初から最後まで "we"（私たち）で話す。面接官が採用するのはあなたなので、自分がしたことを話してください。`,
        `結果がない、または結果に数字がない。"It went well"（うまくいきました）は結果になりません。`,
        "自分の成果ではない結果を話す。あなたがいなくても同じ結果になっていたなら、別の話を選んでください。",
        "暗唱する。4つの要点を覚え、毎回新しい言葉で話してください。",
      ],
    },

    { t: "h2", text: "耳にするかもしれない派生形" },
    {
      t: "p",
      text: "CAR は Challenge（困難）、Action（行動）、Result（結果）の略で、状況と課題を1つにまとめたものです。STAR-L や STARR は、最後に学んだことや振り返りを加えます。考え方はどれも同じで、1つの形で通用する答えは他の形でも通用します。",
    },

    { t: "h2", text: "STAR を使う場面と使わない場面" },
    {
      t: "p",
      text: `過去の出来事についての質問なら、どれにでも使えます。[行動面接の質問](/guides/behavioral-interview-questions)や、技術面接での "tell me about a project"（プロジェクトについて教えてください）がそうです。"why do you want this role"（なぜこの職種を希望するのですか）や "where do you see yourself in five years"（5年後の自分をどう思い描いていますか）のように、意見や計画を尋ねる質問には無理に当てはめないでください。そうした質問には、直接答えます。`,
    },

    { t: "h2", text: "よくある質問" },
    {
      t: "faq",
      items: [
        {
          q: "STAR は何の略ですか？",
          a: "Situation（状況）、Task（課題）、Action（行動）、Result（結果）です。",
        },
        {
          q: "STAR の答えの長さはどのくらいがよいですか？",
          a: "話して1分から2分です。英語でおよそ150語から300語にあたります。",
        },
        {
          q: "Situation と Task の違いは何ですか？",
          a: "Situation は、誰でも説明できる背景です。Task は、その中であなた自身が負っていた責任です。分けにくいと感じたら、それぞれ1文で済ませて先へ進んでください。",
        },
        {
          q: "応募書類でも STAR を使えますか？",
          a: "使えます。応募フォームのコンピテンシー（行動特性）に関する設問に向いています。割合は同じに保ち、語数制限を守ってください。",
        },
        {
          q: "結果が悪かった場合はどうすればよいですか？",
          a: "そのまま伝え、そのうえで学んだことと変えたことを話してください。失敗をはっきり説明できれば、多くの行動面接の質問に対する良い答えになります。",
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
      note: "この手法の由来についての同社自身の説明。",
    },
    {
      by: "Taylor, Small (2002), Journal of Occupational and Organizational Psychology 75",
      title:
        "Asking applicants what they would do versus what they did do: a meta-analytic comparison of situational and past behaviour employment interview questions",
      url: "https://doi.org/10.1348/096317902320369712",
      note: "査読を経たメタ分析。",
    },
    {
      by: "MIT Career Advising and Professional Development",
      title: "Using the STAR method for your next behavioral interview",
      url: "https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews",
    },
  ],
};

export default page;
