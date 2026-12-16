import type { PageContent } from "../types";

const page: PageContent = {
  title: "um（えーと）を言わない方法：面接とプレゼンで",
  description:
    "英語を話すときの um や uh を減らす7つのステップです。まず自分が何回言っているかを数えることから始めます。公表された研究とコミュニケーションのデータにもとづいています。",
  h1: "um（えーと）を言わないようにする方法",
  lead: "um（えーと）を無言の間に置き換えます。自分が何回言っているかを数え、出てくる場面を見つけ、そこに間を置く練習をします。Quantified Communications のデータによると、平均的な話し手のフィラーは1分間に約5回で、最適な回数は約1回です。",
  closing:
    "模擬面接のレポートでは、1分あたりのフィラーの回数と、どの答えにいちばん多かったかがわかります。",
  blocks: [
    { t: "h2", text: "何を目指すのか" },
    {
      t: "p",
      text: "ゼロにする必要はありません。録音された発話を分析する会社である Quantified Communications によると、平均的な話し手は1分間に約5回フィラーを使い、最適な回数は約1回です。同じ分析では、平均的な話し手が間を置くのは1分間に3.5回だけで、これは少なすぎることもわかりました。[^1] フィラーを減らすことと間を増やすことは、同じ変化を2つの側から見たものです。",
    },
    {
      t: "p",
      text: "面接の前に取り組む価値はあります。台本のない発話を使った実験では、有声休止（um や uh（あー）のような音）があると、話し手の準備の程度と確信の程度についての聞き手の評価が下がりました。[^4]",
    },

    { t: "h2", text: "7つのステップ" },

    { t: "h3", text: "1. 数える" },
    {
      t: "p",
      text: "話している最中は、自分のフィラーが聞こえません。1分間の答えを録音して数えるか、書き起こしを[フィラーワードカウンター](/tools/filler-word-counter)に貼り付けてください。Toastmasters のクラブでは、毎回の例会でこれを行っています。Ah-Counter と呼ばれる役割の会員が、各スピーカーのフィラーの音や言葉を記録し、最後に報告します。[^3]",
    },

    { t: "h3", text: "2. どこで出るかを見つける" },
    {
      t: "p",
      text: "フィラーは均等に散らばっているわけではありません。Clark と Fox Tree による録音会話の分析は、um を長めの遅れの予告として説明しています。話し手が新しい考えを組み立てているときに生じる種類の遅れです。[^2] 実際には、答えの出だしと、論点と論点のつなぎ目がそれにあたります。書き起こしのその箇所に印を付けてください。",
    },

    { t: "h3", text: "3. フィラーを小さな動作と結びつける" },
    {
      t: "p",
      text: "Zandan のアドバイスは、フィラーに気づくたびに、足を軽くたたくといった体の動作と結びつけることです。[^1] たたくことで、無意識の癖に気づけるようになります。何かを変えようとする前に、普段の会話で数日間これを続けてください。",
    },

    { t: "h3", text: "4. um があった場所に間を置く" },
    {
      t: "p",
      text: "フィラーが出そうだと感じられるようになったら、口を閉じて何も言わないようにします。5秒までの間であれば、聞き手が気にすることはまずありません。[^1] 次の言葉を見つけるには、たいてい1秒で足ります。",
    },

    { t: "h3", text: "5. 話す前に最初の一文を決める" },
    {
      t: "p",
      text: `多くの答えが "so, um"（それで、えーと）で始まるのは、方向を決める前に話し始めてしまったからです。質問のあとで一呼吸置き、最初の一文を選んでから話し始めます。面接では、質問の一部を繰り返す（"The project I'm proudest of is..."（私がいちばん誇りに思っているプロジェクトは…））ことで、その1秒が生まれます。`,
    },

    { t: "h3", text: "6. 誰かに合図してもらう" },
    {
      t: "p",
      text: "練習の質問に答えている間、フィラーを使うたびに友人に手をたたくか指を鳴らしてもらいます。[^1] 居心地は悪いですが、だからこそすぐに効果が出ます。",
    },

    { t: "h3", text: "7. 実際に話す答えを練習する" },
    {
      t: "p",
      text: "話し手は、課題が難しいほど言いよどみが増えます。[^6] そして、一度も声に出したことのない答えは、5回言ったことのある答えよりも難しいものです。プレゼンテーションについての Zandan のルールは、話す時間1分につき1時間の練習です。[^1] 面接については、最も聞かれそうな10の質問への答えを、それぞれの最初の一文が考えなくても出てくるようになるまで声に出して言ってください。",
    },

    { t: "h2", text: "面接では" },
    {
      t: "ul",
      items: [
        "質問のあとで間を置きます。そこでの1秒の沈黙は普通のことです。",
        "最初の一文をゆっくり話します。口が考えより先に進んでしまう原因は速さです。",
        `話の筋を見失ったら、止まって "let me put that another way"（別の言い方をさせてください）と言います。フィラーを3つ続けるよりもすっきりします。`,
        `ほぼ毎回聞かれる質問を準備します。まずは ["tell me about yourself"（自己紹介をしてください）](/guides/tell-me-about-yourself) からです。`,
      ],
    },

    { t: "h2", text: "プレゼンテーションでは" },
    {
      t: "p",
      text: "フィラーはスライドの切り替えに集まります。切り替えごとにつなぎの一文を書き、ほかの部分は即興で話すとしても、その文だけは覚えておきます。一文を言い終えるまで一人の人を見て、次の人に視線を移す間に間を置きます。",
    },

    { t: "h2", text: "um が問題にならない場合" },
    {
      t: "p",
      text: "Harvard Business Review のその後の記事は、フィラーが役立つ場面もあると論じています。[^5] 研究でわかっていることについて詳しくは、[フィラーワード](/guides/filler-words)のガイドをご覧ください。",
    },

    { t: "h2", text: "よくある質問" },
    {
      t: "faq",
      items: [
        {
          q: "なぜ um をこんなに言ってしまうのですか？",
          a: "um は、何を言うか決める前に話し始めたときに出てきます。考えている間、話す順番を保つ役目をしています。緊張すると悪化するのは、早口になって考える時間が減るからです。",
        },
        {
          q: "やめられるまでどのくらいかかりますか？",
          a: "公表された数字はありません。この癖は無意識のものなので、最初の進歩は自分の耳で気づくことから生まれます。それは1回分の答えを録音するだけでもできます。減らすには、同じ答えを繰り返し練習する必要があります。",
        },
        {
          q: "um はすべてなくすべきですか？",
          a: "いいえ。1分間に1回という目標を広めた Harvard Business Review の記事も、少しのフィラーは話し手に親しみを感じさせることがあると述べています。文の頭に出るものを減らすことを目指してください。",
        },
        {
          q: "間を置くほうが本当に um よりよいのですか？",
          a: "同じ記事によると、5秒までの間であれば聴衆が気にすることはまずありません。話し手には、実際に聞こえるよりもはるかに長く感じられます。",
        },
        {
          q: `"like"（なんか）や "you know"（ほら）にも効きますか？`,
          a: "効きます。方法は同じです。その言葉に気づき、それが入るはずの場所に沈黙を置きます。",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Noah Zandan, Harvard Business Review (2018)",
      title: 'How to stop saying "um," "ah," and "you know"',
      url: "https://hbr.org/2018/08/how-to-stop-saying-um-ah-and-you-know",
      note: "数字はスピーチ分析会社 Quantified Communications のもので、査読は経ていません。",
    },
    {
      by: "Clark, Fox Tree (2002), Cognition 84",
      title: "Using uh and um in spontaneous speaking",
      url: "https://gwern.net/doc/psychology/linguistics/2002-clark-2.pdf",
      note: "査読あり。",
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
      note: "査読あり。",
    },
  ],
};

export default page;
