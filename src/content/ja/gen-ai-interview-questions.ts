import type { PageContent } from "../types";

const page: PageContent = {
  title: "生成AIの面接質問24選と回答",
  description:
    "生成AIの面接質問24問に短い回答を付けました。transformer、token、prompt、RAG、fine-tuning と LoRA、評価、デプロイを扱い、出典も載せています。",
  h1: "生成AI（Gen AI）の面接質問と回答",
  lead: "生成AIの面接質問24問に短い回答を付けました。言語モデルの仕組みから、製品として出すまでを扱います。どの回答も、最初に言うべき2、3文です。名前の付いた手法についての記述は、末尾に挙げた原論文にもとづいています。",
  closing:
    "答えを知っていることと、それを90秒ではっきり話せることは別の技能です。後者を、声に出して練習してください。",
  blocks: [
    { t: "h2", text: "誰がこれらの質問を聞かれるのか" },
    {
      t: "p",
      text: "AI についての質問は、今では機械学習以外の職種でも出ます。Lightcast が2026年版 Stanford AI Index 向けに行った分析では、米国の求人全体の2.5%が AI スキルに触れており、1年で55%増えました。また、AI スキルを求める求人の51%は、IT とコンピューターサイエンス以外の分野のものでした。[^1] データ、バックエンド、プロダクトの職種に応募するなら、少なくとも下の最初の2グループは聞かれると考えてください。",
    },

    { t: "h2", text: "モデルの仕組み" },
    { t: "h3", text: "1. What is generative AI?（生成AIとは何ですか）" },
    {
      t: "p",
      text: "学習データのパターンを学び、テキスト、画像、音声、コードなどの新しいコンテンツを作り出すモデルです。大規模言語モデル（LLM）はテキストを token（トークン）1つずつ生成し、それぞれの token は、次に来うるものの確率分布から選ばれます。",
    },
    { t: "h3", text: "2. What is a transformer?（transformer とは何ですか）" },
    {
      t: "p",
      text: `現在の言語モデルのもとになっているニューラルネットワークのアーキテクチャで、2017年の論文 "Attention Is All You Need" で発表されました。再帰（recurrence）を attention に置き換えたことで、モデルは系列のすべての位置を並列に処理できます。[^2]`,
    },
    { t: "h3", text: "3. What does attention do?（attention は何をしますか）" },
    {
      t: "p",
      text: "token ごとに、コンテキスト内の他のすべての token がその表現にどれだけ影響すべきかを計算します。何語も離れていても、モデルが代名詞をそれが指す名詞に結びつけられるのは、この仕組みによります。",
    },
    { t: "h3", text: "4. What is a token?（token とは何ですか）" },
    {
      t: "p",
      text: "モデルが読み書きする単位で、単語、単語の一部、句読点などです。上限、速度、料金はすべて token 数で数えられ、同じテキストでもモデルによって数が違います。",
    },
    { t: "h3", text: "5. What is the context window?（context window とは何ですか）" },
    {
      t: "p",
      text: "モデルが一度に考慮できる token の最大数で、prompt（プロンプト）と出力の合計です。その外にあるものは、モデルにとって存在しません。",
    },
    {
      t: "h3",
      text: "6. What do temperature and top-p control?（temperature と top-p は何を制御しますか）",
    },
    {
      t: "p",
      text: "次の token をどうサンプリングするかです。temperature が低いと、モデルは確率の高い token を選ぶので、抽出やコードに向きます。値を上げると出力に幅が出るので、ブレインストーミングに向きます。top-p は、確率の合計が p になる最小の token の集合にサンプリングを限定します。",
    },
    { t: "h3", text: "7. What is an embedding?（embedding とは何ですか）" },
    {
      t: "p",
      text: "テキストの意味を表す数値の並びで、似たテキストどうしが近くに来るように作られます。意味検索（semantic search）は embedding があるからできることです。",
    },

    { t: "h2", text: "prompting（プロンプトの与え方）" },
    {
      t: "h3",
      text: "8. What is the difference between zero-shot and few-shot prompting?（zero-shot と few-shot の prompting はどう違いますか）",
    },
    {
      t: "p",
      text: "zero-shot は指示だけを与えます。few-shot は、解答付きの例を prompt にいくつか加えます。出力形式が細かく決まっているときに特に効果があります。",
    },
    { t: "h3", text: "9. What is a system prompt?（system prompt とは何ですか）" },
    {
      t: "p",
      text: "開発者が設定し、会話全体に適用される指示で、役割、ルール、背景情報を書きます。ユーザーのメッセージはその後に続きます。",
    },
    {
      t: "h3",
      text: "10. How do you get structured output reliably?（構造化された出力を確実に得るにはどうしますか）",
    },
    {
      t: "p",
      text: "モデルにスキーマを渡し、プロバイダーに structured output や tool calling の機能があればそれを使います。結果はコードで検証し、失敗したら再試行します。JSON で返すよう丁寧に頼むだけの方法は、いちばん当てになりません。",
    },
    {
      t: "h3",
      text: "11. What is a hallucination, and how do you reduce it?（ハルシネーションとは何で、どう減らしますか）",
    },
    {
      t: "p",
      text: "流暢でありながら誤っている出力です。減らすには、モデルに元の資料を渡し、答える前に引用させ、わからないと言うことを許し、主張を資料と照合します。",
    },

    { t: "h2", text: "RAG と fine-tuning" },
    { t: "h3", text: "12. What is RAG?（RAG とは何ですか）" },
    {
      t: "p",
      text: "Retrieval-augmented generation（検索拡張生成）の略で、まず関連する文書を取得し、それをもとにモデルに答えさせます。この名前を付けた2020年の論文は、生成器と、Wikipedia のインデックスを検索するリトリーバーを組み合わせ、パラメータだけに頼るモデルより具体的で事実に沿った出力が得られたと報告しました。[^3]",
    },
    {
      t: "h3",
      text: "13. Walk me through a RAG pipeline（RAG のパイプラインを順に説明してください）",
    },
    {
      t: "p",
      text: "文書をチャンクに分割し、embedding に変換してベクトルを保存します。クエリが来たら、質問を embedding に変換し、最も近いチャンクを取得し、必要なら並べ替え（rerank）、上位のものを prompt に入れます。prompt には、そのチャンクにもとづいて答え、出典を示すよう指示を添えます。",
    },
    { t: "h3", text: "14. How do you choose a chunk size?（チャンクサイズはどう決めますか）" },
    {
      t: "p",
      text: "テストして決めます。小さいチャンクは検索の精度が高い反面、前後の文脈を失います。大きいチャンクは文脈を保つ反面、一致の度合いが薄まります。セクションのような文書の自然な単位から始め、実際の質問で検索の質を測ってください。",
    },
    {
      t: "h3",
      text: "15. When would you fine-tune instead of using RAG?（RAG ではなく fine-tuning を選ぶのはどんなときですか）",
    },
    {
      t: "p",
      text: "fine-tuning（追加学習）は、文体、形式、狭いタスクでの能力など、モデルの振る舞いを変えたいときに使います。RAG は、モデルが知っている内容を変えたいときに使い、知識が更新されていく場合には特に向いています。論文は、検索インデックスを差し替えれば再学習なしで知識を更新できると述べています。[^3]",
    },
    { t: "h3", text: "16. What is LoRA?（LoRA とは何ですか）" },
    {
      t: "p",
      text: "Low-rank adaptation（低ランク適応）の略で、元の重みを固定し、追加した小さな行列だけを学習させます。論文は GPT-3 について、すべての重みを更新する fine-tuning と比べて、学習するパラメータ数が10,000分の1、GPU メモリが3分の1で、品質は同程度だったと報告しています。[^4]",
    },
    { t: "h3", text: "17. What is a vector database?（ベクトルデータベースとは何ですか）" },
    {
      t: "p",
      text: "クエリのベクトルに最も近いベクトルを高速に見つけるためのデータストアで、たいてい近似最近傍探索のインデックスを使います。コーパスが小さければ、ただの配列と総当たりの検索で足りることもあります。",
    },

    { t: "h2", text: "評価" },
    {
      t: "h3",
      text: "18. How do you evaluate a generative AI feature?（生成AIの機能はどう評価しますか）",
    },
    {
      t: "p",
      text: "正しい出力がわかっている実際の入力を集め、それぞれについて何をもって正解とするかを定義し、変更のたびにそのセットで採点します。できるところは厳密なチェックを使い、できないところは別のモデルを判定役にし、一部は人が確認します。",
    },
    {
      t: "h3",
      text: "19. How do you evaluate a RAG system specifically?（RAG システムの場合は具体的にどう評価しますか）",
    },
    {
      t: "p",
      text: "2つに分けて評価します。検索では、正しいチャンクが返ってきたかを見ます。生成では、答えがそのチャンクに裏付けられているか、質問に答えているかを見ます。誤った答えの原因は、どちらの側にもありえます。",
    },
    {
      t: "h3",
      text: "20. What are the limits of using a model as a judge?（モデルを判定役にすることの限界は何ですか）",
    },
    {
      t: "p",
      text: "判定されるモデルと同じ盲点を持っていることがあり、流暢な文章に引きずられることもあります。信頼する前に、一部のサンプルで人間の評価とスコアを照らし合わせてください。",
    },

    { t: "h2", text: "本番で動かす" },
    { t: "h3", text: "21. How do you control cost?（コストはどう抑えますか）" },
    {
      t: "p",
      text: "評価に合格する最小のモデルを使い、繰り返し使う prompt の先頭部分をキャッシュし、コンテキストを削り、出力の長さに上限を設け、急ぎでない処理はバッチにまとめます。",
    },
    { t: "h3", text: "22. How do you reduce latency?（遅延はどう減らしますか）" },
    {
      t: "p",
      text: "出力をストリーミングして最初の言葉がすぐユーザーに見えるようにし、prompt と答えを短くし、独立した呼び出しを並列に実行し、単純なリクエストは速いモデルに回します。",
    },
    {
      t: "h3",
      text: "23. What are the main security risks?（主なセキュリティリスクは何ですか）",
    },
    {
      t: "p",
      text: "ユーザー入力や検索で取得した文書を通じた prompt injection、prompt やログからの非公開データの漏えい、検証していない出力にもとづいて動作することです。モデルが読むものはすべて信頼できないもの、モデルが書くものはすべて未検証のものとして扱ってください。",
    },
    {
      t: "h3",
      text: "24. Tell me about a gen AI project you built（あなたが作った生成AIのプロジェクトについて教えてください）",
    },
    {
      t: "p",
      text: "この質問はいちばん念入りに準備してください。課題、モデルを使うのが適切だった理由、品質の測り方、失敗したことを1つ、そして何を変えたかを話します。",
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I built a RAG chatbot over our documentation and it worked really well.\n\n（社内ドキュメントを対象にした RAG のチャットボットを作り、とてもうまく動きました。）",
        },
        {
          who: "i",
          text: "How do you know it worked well? What did you measure?\n\n（うまく動いたと、どうしてわかるのですか。何を測定しましたか。）",
        },
      ],
      caption:
        "数字を1つ用意しておいてください。テストセットでの正答率、問い合わせの自己解決率（deflection rate）、削減できた時間などです。",
    },
    {
      t: "p",
      text: "職種が agent に関わるなら、続けて[AIエージェントの面接質問](/questions/agentic-ai-interview-questions)に進んでください。プロジェクトの質問には、[STAR法](/guides/star-method)で答えを組み立ててください。",
    },

    { t: "h2", text: "よくある質問" },
    {
      t: "faq",
      items: [
        {
          q: "新卒にとって特に重要なのはどの質問ですか？",
          a: "質問1から13と、質問24です。暗記した定義より、最初から最後まで自分で説明できる小さなプロジェクトのほうが評価されます。",
        },
        {
          q: "数学を知っている必要はありますか？",
          a: "エンジニア職なら、attention と embedding が何をするのか、なぜそうなるのかを理解しておいてください。研究職なら、導出を求められると考えてください。",
        },
        {
          q: "回答はどのくらい最新である必要がありますか？",
          a: "概念はゆっくり変わりますが、モデルの名前や上限は数か月ごとに変わります。使ったバージョンと時期を伝え、最近確認していない数字は挙げないでください。",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Lightcast (2026)",
      title: "Four takeaways from the 2026 Stanford AI Index",
      url: "https://lightcast.io/resources/blog/stanford-ai-2026",
      note: "Stanford AI Index Report の第4章で使われた求人データ。",
    },
    {
      by: "Vaswani ほか (2017)、NeurIPS",
      title: "Attention Is All You Need",
      url: "https://arxiv.org/abs/1706.03762",
      note: "査読あり。",
    },
    {
      by: "Lewis ほか (2020)、NeurIPS",
      title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
      url: "https://arxiv.org/abs/2005.11401",
      note: "査読あり。",
    },
    {
      by: "Hu ほか (2021)",
      title: "LoRA: Low-Rank Adaptation of Large Language Models",
      url: "https://arxiv.org/abs/2106.09685",
      note: "10,000分の1という数字は、論文自身の設定での GPT-3 についてのものです。",
    },
  ],
};

export default page;
