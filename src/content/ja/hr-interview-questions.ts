import type { PageContent } from "../types";

const page: PageContent = {
  title: "人事面接（HR面接）の質問と回答例：新卒・経験者向け",
  description:
    "人事面接でよく聞かれる12の質問について、面接官が何を確認しているのかと回答例を紹介します。希望給与、退職予告期間、経歴の空白期間も取り上げます。",
  h1: "人事面接（HR面接）の質問と回答例",
  lead: "人事面接（HR面接）では、志望動機、行動、給与、入社条件が確認されます。ここでは、聞かれる可能性の高い12の質問について、面接官がそれぞれ何を確認しているのかと、自分用に書き換えて使える回答例を紹介します。",
  closing:
    "いちばん難しいと感じる人事面接の質問を選び、声に出して答えてみてください。答えがあいまいだと、面接官が深掘りします。",
  blocks: [
    { t: "h2", text: "質問が予測しやすい理由" },
    {
      t: "p",
      text: "多くの人事チームは、意図的にすべての候補者に同じ質問をします。Journal of Applied Psychology に掲載された2022年のメタ分析は、候補者全員に同じ質問をして同じ基準で採点する構造化面接を、一般的な採用手法の中で職務成績を最もよく予測するものと位置づけました。[^1][^2] 決まったリストに備えればよいので、この予測しやすさはあなたに有利に働きます。",
    },
    {
      t: "p",
      text: `以下の質問のうち3つは、候補者が最も恐れる質問でもあります。求職者約6,000人を対象にした Totaljobs の調査では、"why should I hire you?"（なぜあなたを採用すべきですか）、"tell me about yourself"（自己紹介をしてください）、"what is your biggest weakness?"（最大の弱みは何ですか）が上位に挙がりました。[^3]`,
    },

    { t: "h2", text: "あなた自身についての質問" },
    { t: "h3", text: "Tell me about yourself（自己紹介をしてください）" },
    {
      t: "p",
      text: "人事が見ている点：自分のことを1分で要約し、仕事の話から外れずにいられるかどうか。現在、過去、未来の順に、60秒から90秒で話します。",
    },
    {
      t: "answer",
      text: `"I'm a final-year commerce student at Christ University. I spent last summer interning in accounts payable at a retail company, where I reconciled about 200 vendor invoices a week. I'm applying here because I want to start in a finance team that trains analysts on live accounts."\n\n（私は Christ University の商学部の最終学年です。昨年の夏は小売企業の買掛金部門でインターンをし、週に約200件の仕入先請求書の照合を担当しました。御社に応募したのは、実際の取引先を担当させながらアナリストを育てる財務チームでキャリアを始めたいからです。）`,
    },
    { t: "h3", text: "What are your strengths?（あなたの強みは何ですか）" },
    {
      t: "p",
      text: "人事が見ている点：自分の得意なことを理解していて、それを証明できるかどうか。その仕事に必要な強みを1つか2つ挙げ、それぞれに例を添えます。",
    },
    {
      t: "answer",
      text: `"I'm careful with detail. In my internship I found a duplicate payment of ₹1.8 lakh that had passed two earlier checks, because I matched invoice numbers against the bank file instead of the summary sheet."\n\n（私は細部まで注意を払います。インターンでは、それまでの2回のチェックを通過していた ₹1.8 lakh（18万ルピー）の二重支払いを見つけました。集計表ではなく、銀行のファイルと請求書番号を照合したからです。）`,
    },
    { t: "h3", text: "What is your biggest weakness?（最大の弱みは何ですか）" },
    {
      t: "p",
      text: "人事が見ている点：自己認識と、フィードバックを受けて行動するかどうか。仕事の中心とはならない本当の弱みを選び、それにどう取り組んでいるかを話します。",
    },
    {
      t: "answer",
      text: `"I used to take on tasks without asking how urgent they were, and then miss the ones that mattered. I now ask for a deadline every time and keep a single list ordered by date."\n\n（以前は緊急度を確認せずに仕事を引き受け、重要なものを落としてしまうことがありました。今は毎回期限を確認し、日付順に並べた1つのリストで管理しています。）`,
    },
    {
      t: "p",
      text: `このうち最初の質問については、より詳しいガイドがあります：[面接の自己紹介 "tell me about yourself" の答え方](/guides/tell-me-about-yourself)。`,
    },

    { t: "h2", text: "志望動機についての質問" },
    { t: "h3", text: "Why do you want to work here?（なぜ当社で働きたいのですか）" },
    {
      t: "p",
      text: "人事が見ている点：会社について調べてきたのか、それとも手当たり次第に応募しているのか。会社についての具体的な事実を1つ挙げ、自分がやりたいことと結びつけます。",
    },
    {
      t: "answer",
      text: `"You moved your support team to regional languages last year. I speak Kannada and Hindi, and I'd like to work somewhere that treats that as part of the job."\n\n（御社は昨年、サポートチームを地域言語での対応に切り替えました。私はカンナダ語とヒンディー語を話せるので、それを仕事の一部として扱ってくれる職場で働きたいと考えています。）`,
    },
    { t: "h3", text: "Why should we hire you?（なぜあなたを採用すべきですか）" },
    {
      t: "p",
      text: "人事が見ている点：自分の経験を会社のニーズに結びつけられるかどうか。その職種に必要なことを述べ、次に、それにいちばん近い自分の経験を話します。",
    },
    {
      t: "answer",
      text: `"The role needs someone who can handle a high volume of customer calls without losing accuracy. I handled about 60 calls a day in my last job with a quality score above 95% for six months."\n\n（この職種には、正確さを保ったまま大量の顧客からの電話に対応できる人が必要です。私は前職で1日に約60件の電話に対応し、6か月間、品質スコア95%以上を維持しました。）`,
    },
    {
      t: "h3",
      text: "Where do you see yourself in five years?（5年後の自分をどう思い描いていますか）",
    },
    {
      t: "p",
      text: "人事が見ている点：この分野の仕事にとどまり、成長していくつもりがあるかどうか。約束できない役職名は挙げずに、身につけたいスキルと担いたい責任を説明します。",
    },
    {
      t: "answer",
      text: `"I'd like to be leading a small team in this function, having first become the person others come to for the difficult cases."\n\n（まずは難しい案件で周りから頼られる存在になり、そのうえで、この部門で小さなチームを率いていたいと考えています。）`,
    },

    { t: "h2", text: "行動についての質問" },
    {
      t: "h3",
      text: "Tell me about a time you disagreed with a colleague（同僚と意見が対立したときのことを教えてください）",
    },
    {
      t: "p",
      text: "人事が見ている点：仕事上の関係に緊張が生じたときにどう振る舞うか。状況、課題、行動、結果の順に話します。時間の大半は、自分がしたことに使います。",
    },
    {
      t: "answer",
      text: `"A teammate and I disagreed on whether to delay a release for a bug. I wrote down the cost of each option, we took both to our lead, and we shipped with the fix two days late. We still work together."\n\n（バグのためにリリースを遅らせるかどうかで、チームメイトと意見が分かれました。私がそれぞれの選択肢のコストを書き出し、2人でその両方をリーダーに持っていき、修正を入れて2日遅れでリリースしました。その同僚とは今も一緒に働いています。）`,
    },
    { t: "h3", text: "Describe a failure（失敗した経験を教えてください）" },
    {
      t: "p",
      text: "人事が見ている点：責任を引き受け、そこから学ぶかどうか。原因がはっきりした本当の失敗を選び、何を変えたかで締めくくります。",
    },
    {
      t: "answer",
      text: `"I missed a client deadline because I had not confirmed a dependency with another team. Since then I ask for written confirmation of every dependency in the first week."\n\n（別のチームとの依存関係を確認していなかったために、顧客の期限に間に合いませんでした。それ以来、最初の1週間のうちに、すべての依存関係について書面での確認をもらうようにしています。）`,
    },
    { t: "h3", text: "How do you handle pressure?（プレッシャーにどう対処しますか）" },
    {
      t: "p",
      text: "人事が見ている点：あなたのやり方です。うまく対処できると言うのは誰でも同じだからです。仕事が積み上がったとき、最初の1時間に何をするかを説明します。",
    },
    {
      t: "answer",
      text: `"I list everything, mark what is due today, and tell my manager early if two things cannot both be done. During quarter close I did that daily and we filed on time."\n\n（すべてを書き出し、今日が期限のものに印を付け、2つのことを両方は終えられないとわかったら早めに上司に伝えます。四半期決算の期間中はこれを毎日行い、期限どおりに提出できました。）`,
    },
    {
      t: "p",
      text: `"tell me about a time"（〜したときのことを教えてください）で始まる質問は、行動面接の質問です。過去にしたことが次にすることを予測する、という考え方にもとづいています。一般的な答え方は STAR です。Situation（状況）、Task（課題）、Action（行動）、Result（結果）の頭文字です。DDI は、同社の面接システム Targeted Selection の一部として、1974年にこの形式を導入したと述べています。[^4]`,
    },

    { t: "h2", text: "給与と入社についての質問" },
    { t: "h3", text: "What are your salary expectations?（希望給与はどのくらいですか）" },
    {
      t: "p",
      text: "人事が見ている点：あなたの金額が予算に収まるかどうか。その職種と都市の相場にもとづいた幅で答えます。インドでは、固定給のことなのか、CTC（Cost to Company、会社が負担する総額）のことなのかを伝えます。",
    },
    {
      t: "answer",
      text: `"Based on what I've seen for this role in Bengaluru, I'm looking at ₹9 to 11 lakh fixed. I'm open to discussing how the total package is structured."\n\n（ベンガルールでのこの職種の水準を見たかぎりでは、固定給で ₹9〜11 lakh（90万〜110万ルピー）を考えています。報酬全体の構成については、相談に応じます。）`,
    },
    { t: "h3", text: "What is your notice period?（退職予告期間はどのくらいですか）" },
    {
      t: "p",
      text: "人事が見ている点：どのくらい早く入社できるか。契約書に書かれている期間と、それを短縮したり金銭で買い取ったりできるかどうかを伝えます。",
    },
    {
      t: "answer",
      text: `"My notice period is 90 days. My manager has agreed to release me in 60 if the handover is complete."\n\n（私の退職予告期間は90日です。引き継ぎが完了すれば60日で退職させてもらえることで、上司の同意を得ています。）`,
    },
    {
      t: "h3",
      text: "Can you explain this gap in your resume?（履歴書のこの空白期間について説明してもらえますか）",
    },
    {
      t: "p",
      text: "人事が見ている点：空白期間が問題を隠していないかどうか。理由を一文で、その間にしたことを一文で述べ、それから仕事の話に戻ります。",
    },
    {
      t: "answer",
      text: `"I took eight months off to care for a parent. In that time I finished an AWS certification, and I'm now ready to work full time."\n\n（親の介護のために8か月間仕事を離れました。その間に AWS の認定資格を取得し、今はフルタイムで働ける状態です。）`,
    },
    {
      t: "p",
      text: "退職予告期間の質問は、他のほとんどの市場よりもインドで重要です。TCS は2016年にインド国内の従業員の退職予告期間を90日に変更しました。[^6] また、ある業界分析では、インドの IT 職のほぼ3件に1件で90日の期間が設定されていました。[^7] 自分の期間が長い場合は、買い取りや早期退職が可能かどうかを早めに伝えてください。",
    },

    { t: "h2", text: "あいまいな答えと、それに対する深掘りの質問" },
    {
      t: "talk",
      lines: [
        { who: "i", text: "What are your strengths?\n\n（あなたの強みは何ですか。）" },
        {
          who: "y",
          text: "I'm a hard worker and a good team player. I always give 100 percent.\n\n（私は努力家で、チームワークが得意です。いつも100パーセントの力を出します。）",
        },
        {
          who: "i",
          text: "Give me one example from the last six months.\n\n（この6か月の中から、例を1つ挙げてください。）",
        },
      ],
      caption:
        "どの強みにも、それを裏付ける例が必要です。先に例を用意しておけば、主張はおのずと成り立ちます。",
    },

    { t: "h2", text: "新卒の場合" },
    {
      t: "p",
      text: "インドの India Skills Report 2026 は、Wheebox Global Employability Test にもとづき、インドの大卒者のエンプロイアビリティ（就業可能性）を56.35%としました。[^5] 示せる職歴がない場合、人事面接で自分が左右できるのは、自分のプロジェクトについてどれだけ明確に話せるかと、期待がどれだけ現実的かです。自分で作った部分も含めて、1分で説明できるプロジェクトを1つ用意しておいてください。",
    },

    { t: "h2", text: "準備の方法" },
    {
      t: "ol",
      items: [
        "行動面接の質問ごとに例を1つ書きます。たいていは3つの例ですべてをカバーできます。",
        "面接の前に、その職種と都市の給与相場の幅を調べます。",
        "内定通知書（オファーレター）で、退職予告期間と、在籍期間の拘束契約（ボンド）の有無を確認します。",
        "答えを声に出して言います。[音声の模擬面接](/voice-mock-interview)なら、質問をして深掘りもしてくれます。",
      ],
    },

    { t: "h2", text: "よくある質問" },
    {
      t: "faq",
      items: [
        {
          q: "人事面接は技術面接とどう違いますか？",
          a: "技術面接は、その仕事ができるかどうかを確かめます。人事面接は、会社に合うか、長く働くか、条件を受け入れるかを確かめます。志望動機、行動、給与、入社日が対象です。",
        },
        {
          q: "新卒の場合は何が変わりますか？",
          a: "退職予告期間や過去の勤務先の代わりに、大学でのプロジェクト、転居、シフトの時間帯、一定期間の勤務を約束する契約について聞かれます。例にはプロジェクトとインターンシップを使ってください。",
        },
        {
          q: "経験者の場合は何が変わりますか？",
          a: "退職の理由、現在の給与、退職予告期間、仕事での具体的な場面にどう対処したかについて、より多く聞かれると考えてください。",
        },
        {
          q: "最後に質問をするべきですか？",
          a: "はい。2つで十分です。その職種での最初の3か月がどのようなものか、そして業績がどのように評価されるかを尋ねてください。",
        },
        {
          q: "人事面接で不採用になることはありますか？",
          a: "あります。よくある理由は、予算を大きく上回る希望給与、遅すぎる入社日、それまでの面接で話した内容と矛盾する答えです。",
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
      by: "Society for Industrial and Organizational Psychology",
      title: "Is cognitive ability the best predictor of job performance?",
      url: "https://www.siop.org/tip-article/is-cognitive-ability-the-best-predictor-of-job-performance",
      note: "上記のメタ分析の要約。",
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
      by: "Careers360 (2025)",
      title: "India Skills Report 2026: employability reaches 56.35%",
      url: "https://news.careers360.com/india-skills-report-2026-employability-56-35-pc-ai-tools-digital-gig-economy-workforce-global-talent-hub",
      note: "Wheebox ETS の報告書についての報道。",
    },
    {
      by: "People Matters (2016)",
      title: "TCS extends notice period to three months",
      url: "https://www.peoplematters.in/amp/news/organisational-culture/tcs-extends-notice-period-three-months-13002",
    },
    {
      by: "Analytics India Magazine",
      title: "Report: notice periods in India IT",
      url: "https://analyticsindiamag.com/report-notice-periods-in-india-it/",
    },
  ],
};

export default page;
