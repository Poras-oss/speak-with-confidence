import type { PageContent } from "../types";

const page: PageContent = {
  title: "フィラーワードとは：意味・一覧・例文",
  description:
    "フィラーワードとは何か、英語でよく使われるものの一覧と例文、人がフィラーを使う理由、聞き手への影響について研究でわかっていることをまとめました。",
  h1: "フィラーワードとは：意味、一覧、例文",
  lead: "フィラーワードとは、話し手が次に言うことを考えている間のすき間を埋める音や短い言葉で、英語では um（えーと）、uh（あー）、like（なんか）、you know（ほら）などがあります。誰でも使います。普段の会話では、100語のうち約6語に何らかの言いよどみが含まれます。",
  closing:
    "模擬面接では答えごとにフィラーを数えるので、どの質問でフィラーが出るのかがわかります。",
  blocks: [
    { t: "h2", text: "フィラーワードとは何か" },
    {
      t: "p",
      text: "言語学者はこれを非流暢性（disfluency）と呼びます。録音された二者間の会話を調べたある研究が出現頻度を測定しており、この研究を引く後年のレビューは100語あたり約6回という割合を示しています。[^1] 同じ研究では、指示を出す側に回ったときや抽象的な図形を説明するとき、つまり難しい課題のときに、言いよどみが増えることもわかりました。",
    },

    { t: "h2", text: "フィラーの2つの種類" },
    {
      t: "p",
      text: "研究者は、有声休止（filled pause）と談話標識（discourse marker）を区別します。有声休止は音そのもので、um と uh がこれにあたります。談話標識は、詰め物として使われる実在の単語で、like、you know、I mean（つまり）がこれにあたります。",
    },
    {
      t: "p",
      text: "5つの研究から集めた263件の書き起こしを分析したところ、この2つは異なる振る舞いをすることがわかりました。有声休止は、男女でほぼ同じ頻度で使われていました。談話標識は、女性、若い話し手、誠実性のスコアが高い人に多く見られました。[^2] 最後の結果について著者らは、誠実性の高い人は聞き手が話についてきているかどうかに、より注意を払うからだと説明しています。",
    },

    { t: "h2", text: "フィラーワードの一覧と例文" },
    {
      t: "table",
      head: ["フィラー", "種類", "例文"],
      rows: [
        [
          "um, uh, er, hmm",
          "有声休止",
          `"I worked on, um, the payments team."（私は、えーと、決済チームで働いていました。）`,
        ],
        [
          "like",
          "談話標識",
          `"It was, like, a really tight deadline."（なんか、すごく厳しい締め切りでした。）`,
        ],
        [
          "you know",
          "談話標識",
          `"We had to, you know, start again."（ほら、最初からやり直すしかなかったんです。）`,
        ],
        ["I mean", "談話標識", `"I mean, it worked in the end."（つまり、最終的にはうまくいきました。）`],
        ["so", "文頭の言葉", `"So, I joined in 2023."（それで、2023年に入社しました。）`],
        [
          "basically",
          "詰め物",
          `"Basically, I built the dashboard."（基本的に、私がダッシュボードを作りました。）`,
        ],
        [
          "actually",
          "詰め物",
          `"I actually led that project."（実は私がそのプロジェクトを主導しました。）`,
        ],
        ["literally", "詰め物", `"We literally had two days."（文字どおり2日しかありませんでした。）`],
        [
          "kind of, sort of",
          "ぼかし表現",
          `"I kind of managed the team."（チームをまとめていたような感じです。）`,
        ],
        [
          "right? okay?",
          "付加表現",
          `"We shipped it on Friday, right?"（金曜日にリリースしたんですよね。）`,
        ],
        ["well", "文頭の言葉", `"Well, that depends."（まあ、場合によります。）`],
        [
          "just",
          "ぼかし表現",
          `"I just wanted to add one point."（ちょっと一点だけ付け加えたかったのです。）`,
        ],
      ],
    },
    {
      t: "p",
      text: "下のほうの行にある語の大半は、多くの場合、普通の単語として使われます。その語を取り除いても文の意味が変わらないかどうかが、見分ける基準です。",
    },

    { t: "h2", text: "人はなぜ um と言うのか" },
    {
      t: "p",
      text: "最もよく知られた説明は、Herbert Clark と Jean Fox Tree によるものです。2人は録音されたイギリス英語の会話の大規模なコレクションをもとに、uh と um は話し手が選んで使う単語であり、uh は短い遅れを、um は長めの遅れを予告すると論じました。[^3] この見方では、um は聞き手に「まだ続けるので待ってください」と伝えていることになります。",
    },
    {
      t: "p",
      text: "誰もがこの説を受け入れているわけではありません。ある一人の講演者へのインタビューを調べた2005年の研究は、uh のあとの沈黙と um のあとの沈黙がほぼ同じ長さだったことを見いだし、2つが異なる長さの遅れを示しているわけではないと結論づけました。[^4] いずれにせよ、フィラーは話し手が次の内容を考えている箇所に現れやすいものです。",
    },

    { t: "h2", text: "フィラーワードは悪いものか" },
    { t: "p", text: "研究結果は2つの方向を指しています。" },
    {
      t: "p",
      text: "聞き手の記憶にとっては、フィラーが役立つ可能性があります。ある実験では、流暢に話された場合よりも、um や uh のあとに続いた部分のほうが、物語の内容がよく思い出されました。同じ箇所に咳を入れると、記憶は悪くなりました。[^5] その後の追試ではこの効果が確認されなかったため、結論は出ていないと考えてください。",
    },
    {
      t: "p",
      text: "話し手の印象にとっては、フィラーは不利に働きます。台本のない発話を使った実験では、話し手が専門家であっても、有声休止があると、話し手の準備の程度と確信の程度についての聞き手の評価が下がりました。[^6]",
    },
    {
      t: "p",
      text: "最もよく引用される数字は、スピーチ分析会社の Quantified Communications によるものです。平均的な話し手は1分間に約5回フィラーを使い、最適な回数は約1回だとされています。[^7] これは一企業の自社データであり、査読を経た研究ではありませんが、実用的な目標にはなります。",
    },

    { t: "h2", text: "面接でのフィラーワード" },
    {
      t: "p",
      text: "準備が足りない、確信がないと判断されることの代償が最も大きいのが面接です。目指すのは、大事な箇所、つまり各回答の最初の一文と成果を述べる瞬間のフィラーを減らすことです。長い答えの途中に入るフィラーは、気づかれずに過ぎていきます。",
    },
    {
      t: "ul",
      items: [
        "[フィラーワードカウンター](/tools/filler-word-counter)で自分のフィラーを数えます。",
        "次に、[um を言わない方法](/guides/how-to-stop-saying-um)を読みます。",
      ],
    },

    { t: "h2", text: "よくある質問" },
    {
      t: "faq",
      items: [
        {
          q: "フィラーワードとはどういう意味ですか？",
          a: "フィラーワードとは、話し手が次に何を言うか決めている間、発話のすき間を埋める音や言葉です。文に意味を加えることはありません。英語では um、uh、like、you know が最もなじみのある例です。",
        },
        {
          q: `"like" は常にフィラーワードですか？`,
          a: `いいえ。"I like this role"（この職種が好きです）では動詞で、"it works like a queue"（キューのように動きます）では比較を表します。その語がなくても文の意味が変わらないときに、フィラーになります。`,
        },
        {
          q: "フィラーワードは仕事の場にふさわしくないのでしょうか？",
          a: "少しであれば普通のことで、聞き手はほとんど気づきません。実験では、有声休止が多いと話し手の準備が足りず、確信がないように聞こえることがわかっており、面接ではこれが影響します。",
        },
        {
          q: "他の言語にもフィラーワードはありますか？",
          a: "あります。ただし音は言語によって異なります。このガイドと当サイトのカウンターが扱うのは英語のみです。",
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
      note: "査読あり。100語あたり約6回という割合は、この研究と関連研究から後年のレビューが引用している数字です。",
    },
    {
      by: "Laserna, Seih, Pennebaker (2014), Journal of Language and Social Psychology。British Psychological Society による要約",
      title: "Links between use of speech fillers and personality",
      url: "https://www.bps.org.uk/research-digest/i-mean-you-know-im-conscientious-person-links-between-use-speech-fillers-and",
      note: "この要約記事は、性格との関連が偶然の結果である可能性を指摘しています。",
    },
    {
      by: "Clark, Fox Tree (2002), Cognition 84",
      title: "Using uh and um in spontaneous speaking",
      url: "https://gwern.net/doc/psychology/linguistics/2002-clark-2.pdf",
      note: "査読あり。のちに O'Connell と Kowal (2005) が異論を唱えています。",
    },
    {
      by: "Language Log, University of Pennsylvania",
      title: "On thee-yuh fillers uh and um",
      url: "https://languagelog.ldc.upenn.edu/nll/?p=15718",
      note: "遅れを予告するという説を支持する証拠と反対する証拠についての議論。",
    },
    {
      by: "Fraundorf, Watson (2011), Journal of Memory and Language 65(2)。Beckman Institute による要約",
      title: "Speech fillers and listener recall",
      url: "https://beckman.illinois.edu/news/2012/01/watsonspeechfillers",
      note: "Muhlack らによる2021年の部分的な追試では、同じ効果は確認されませんでした。",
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
      note: "数字はスピーチ分析会社 Quantified Communications のもので、査読は経ていません。",
    },
  ],
};

export default page;
