import type { PageContent } from "../types";

const page: PageContent = {
  title: "AIエージェント（Agentic AI）の面接質問24選と回答",
  description:
    "AIエージェント（agentic AI）の面接質問24問に短い回答を付けました。agent と workflow の違い、tool の使い方、ReAct、メモリ、MCP、マルチエージェント設計、評価、安全性を扱い、出典も載せています。",
  h1: "AIエージェント（Agentic AI）の面接質問と回答",
  lead: "AIエージェント（agentic AI）の面接質問24問を、基礎からシステム設計までの順に分け、短い回答を付けました。どの回答も、面接官が最初に聞きたい2、3文にまとめています。定義は、末尾に挙げた公開資料にもとづいています。",
  closing:
    "エージェントの設計は、読むより声に出して説明するほうが難しいものです。「なぜ」と聞いてくる面接官を相手に練習してください。",
  blocks: [
    { t: "h2", text: "今これらの質問が聞かれる理由" },
    {
      t: "p",
      text: "Lightcast が2026年版 Stanford AI Index 向けに行った分析では、agentic AI のスキルに触れた求人が米国の求人全体に占める割合は、2024年の0.06%から2025年には0.23%に増えました。[^1] Gartner は、agentic AI を組み込んだ企業向けソフトウェアアプリケーションが、2024年の1%未満から2028年には33%になると見込んでいます。[^2]",
    },
    {
      t: "p",
      text: "同じ Gartner の発表は、agentic AI プロジェクトの40%超が、コスト、価値の不明確さ、リスク管理の弱さを理由に2027年末までに中止されるとも予測しています。[^2] agent を選ぶべきでない場面がわかっているかを確かめる質問が来ると考えてください。",
    },

    { t: "h2", text: "基礎" },
    { t: "h3", text: "1. What is an AI agent?（AIエージェントとは何ですか）" },
    {
      t: "p",
      text: "言語モデルが次の一手を自分で決めるシステムです。どの tool（ツール）を、どんな入力で呼ぶか、いつ止めるかをモデルが判断します。Anthropic は、モデルが自らのプロセスと tool の使い方を動的に指揮するシステムと定義しています。[^3]",
    },
    {
      t: "h3",
      text: "2. How is an agent different from a workflow?（agent と workflow はどう違いますか）",
    },
    {
      t: "p",
      text: "workflow では手順がコードで決まっていて、モデルは各手順の中身を埋めます。agent では、モデルが実行時に手順を選びます。workflow のほうが予測しやすく安価で、agent は手順を事前に決められないタスクを扱えます。[^3]",
    },
    { t: "h3", text: "3. What is an augmented LLM?（augmented LLM とは何ですか）" },
    {
      t: "p",
      text: "検索（retrieval）、tool、メモリを付け加えたモデルです。workflow も agent も、これを部品として組み立てられます。[^3]",
    },
    {
      t: "h3",
      text: "4. When should you not build an agent?（agent を作るべきでないのはどんなときですか）",
    },
    {
      t: "p",
      text: "モデルを1回呼ぶだけ、または固定の workflow で済むときです。agent は柔軟性と引き換えに遅延とコストが増えます。そのため、いちばん単純な設計から始め、効果が測定できた場合にだけ自律性を足す、というのが一般的な助言です。[^3]",
    },
    { t: "h3", text: "5. What is the agent loop?（agent loop とは何ですか）" },
    {
      t: "p",
      text: "観察し、決め、実行し、これを繰り返すことです。モデルがタスクとそれまでの結果を読んで行動を1つ選び、システムがそれを実行し、結果がコンテキストに戻ります。モデルが完了と判断するか、上限に達するまで続きます。",
    },

    { t: "h2", text: "tool と推論" },
    { t: "h3", text: "6. What is tool calling?（tool calling とは何ですか）" },
    {
      t: "p",
      text: "モデルが構造化されたリクエストを出力し、あなたのコードがそれを実行して結果を返す仕組みです。リクエストはたいてい、あらかじめ渡したスキーマに沿った JSON です。モデル自身が何かを実行することはありません。",
    },
    { t: "h3", text: "7. What is ReAct?（ReAct とは何ですか）" },
    {
      t: "p",
      text: "2022年の論文で示されたパターンで、モデルが推論のステップと行動を交互に行います。推論で次の行動を計画して更新し、行動で外部の情報を取り込みます。著者らは、質問応答タスクで、推論だけの場合よりハルシネーション（事実と異なる出力）が減ることを示しました。[^4]",
    },
    {
      t: "h3",
      text: "8. How do you write a good tool description?（良い tool の説明はどう書きますか）",
    },
    {
      t: "p",
      text: "何をするかがわかる名前を付け、使う場面と使わない場面を書き、すべてのパラメータを説明し、モデルが対処できるエラーを返します。説明があいまいだと、誤った tool 呼び出しがよく起こります。",
    },
    {
      t: "h3",
      text: "9. What is the Model Context Protocol?（Model Context Protocol とは何ですか）",
    },
    {
      t: "p",
      text: "Anthropic が2024年11月に公開した、AI アプリケーションをデータソースや tool につなぐためのオープン標準です。1つの MCP サーバーは、このプロトコルに対応したどのクライアントからも使えるので、組み合わせごとに個別の連携を作る必要がなくなります。[^5]",
    },
    {
      t: "h3",
      text: "10. What are the common workflow patterns?（代表的な workflow のパターンは何ですか）",
    },
    {
      t: "p",
      text: "prompt chaining、routing、parallelization、orchestrator-workers、evaluator-optimizer です。[^3] それぞれの用途を1つずつ言えるようにしておいてください。たとえば routing は種類の違うサポートの問い合わせに、evaluator-optimizer は見直しの工程が必要な翻訳に使います。",
    },

    { t: "h2", text: "メモリとコンテキスト" },
    {
      t: "h3",
      text: "11. What kinds of memory can an agent have?（agent はどんな種類のメモリを持てますか）",
    },
    {
      t: "p",
      text: "短期メモリは context window で、それまでの会話と tool の結果が入ります。長期メモリはその外に保存したもの全般で、ファイル、データベース、ベクトルストアなどです。agent は必要なときにそれを読み戻します。",
    },
    {
      t: "h3",
      text: "12. What happens when the context window fills up?（context window がいっぱいになるとどうなりますか）",
    },
    {
      t: "p",
      text: "古い内容を捨てるか、要約するか、外部ストレージに移すことになります。単純に切り詰めると最初の指示が失われるので、多くのシステムはタスクと主要な決定を残し、中間部分を圧縮します。",
    },
    {
      t: "h3",
      text: "13. How is retrieval used in an agent?（agent では retrieval をどう使いますか）",
    },
    {
      t: "p",
      text: "tool として使います。モデルが答える前に1回だけ検索する方式とは違い、agent はいつ検索するかを自分で決め、結果を読み、より良いクエリで検索し直すこともできます。",
    },

    { t: "h2", text: "マルチエージェントシステム" },
    {
      t: "h3",
      text: "14. When does a multi-agent design make sense?（マルチエージェント設計が適しているのはどんなときですか）",
    },
    {
      t: "p",
      text: "サブタスクが並列に実行できるほど独立しているとき、または、あるサブタスクが別のサブタスクのコンテキストを圧迫しないように分ける必要があるときです。token の消費が増え、連携の失敗も起こるようになるので、基本は単一の agent です。",
    },
    {
      t: "h3",
      text: "15. What is the orchestrator-workers pattern?（orchestrator-workers パターンとは何ですか）",
    },
    {
      t: "p",
      text: "リード役のモデルが実行時にタスクをサブタスクに分け、それぞれをワーカーのモデルに渡し、結果をまとめます。サブタスクが事前にわかっていない点が parallelization と違います。[^3]",
    },
    {
      t: "h3",
      text: "16. How do agents hand work to each other?（agent 同士はどうやって仕事を引き継ぎますか）",
    },
    {
      t: "p",
      text: "文章で書いた指示書（brief）で引き継ぎます。受け取る側の agent には渡されたものしか見えないので、引き継ぎには、目的、すでに試したこと、出力の形を書く必要があります。",
    },

    { t: "h2", text: "評価と信頼性" },
    { t: "h3", text: "17. How do you evaluate an agent?（agent はどう評価しますか）" },
    {
      t: "p",
      text: "まず結果を見ます。タスクが正しい状態で終わったかどうかです。次に経路を見ます。ステップ数、tool のエラー、コスト、時間です。正しい結果がわかっているタスクを固定のセットとして用意し、変更のたびに実行し直します。",
    },
    {
      t: "h3",
      text: "18. Why do agents fail on long tasks?（agent が長いタスクで失敗するのはなぜですか）",
    },
    {
      t: "p",
      text: "誤りが積み重なるからです。各ステップが95%の確率で正しいとすると、20ステップのタスクが誤りなく終わる確率は約36%です（0.95の20乗）。対策は、チェックポイント、検証のステップ、タスクを短くすることです。",
    },
    {
      t: "h3",
      text: "19. How do you stop an agent looping forever?（agent の無限ループはどう防ぎますか）",
    },
    {
      t: "p",
      text: "ステップ数、時間、費用の上限をコードで固定し、同じ呼び出しの繰り返しを検出し、行き詰まったら止まってそう報告する手段をモデルに与えます。",
    },
    { t: "h3", text: "20. How do you debug an agent?（agent はどうデバッグしますか）" },
    {
      t: "p",
      text: "モデルへの入力、tool の呼び出し、結果をすべてトレースとして記録し、失敗した実行のトレースを最初に誤ったステップから読みます。原因は、コンテキストの不足か、わかりにくい tool であることがよくあります。",
    },

    { t: "h2", text: "安全性" },
    { t: "h3", text: "21. What is prompt injection?（prompt injection とは何ですか）" },
    {
      t: "p",
      text: "Web ページやメールなど agent が読むものの中に、指示に見えるように書かれた文章のことです。防御策は、tool の出力をデータとして扱うこと、agent にできることを絞ること、取り消せない操作には承認を必須にすることです。",
    },
    {
      t: "h3",
      text: "22. What does human in the loop mean here?（ここでの human in the loop とは何を指しますか）",
    },
    {
      t: "p",
      text: "送金、データの削除、顧客へのメール送信など、特定の操作を実行前に人が承認することです。どの操作を対象にするかは、どれだけ元に戻せるかで決めます。",
    },
    {
      t: "h3",
      text: "23. What is least privilege for an agent?（agent における最小権限とは何ですか）",
    },
    {
      t: "p",
      text: "タスクに必要な tool と認証情報だけを、できるだけ狭い範囲で与えることです。読み取りしかできない agent は、削除ができません。",
    },

    { t: "h2", text: "練習用の設計問題" },
    {
      t: "h3",
      text: "24. Design an agent that handles customer refund requests（顧客の返金依頼を処理する agent を設計してください）",
    },
    {
      t: "p",
      text: "良い回答は、次の点を順に取り上げます。そもそも agent が必要か、使う tool（注文の照会、ポリシーの照会、返金）、承認が必要な操作、評価の方法、確信が持てないときの動作です。",
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I'd build an agent with access to the orders database and the payments API.\n\n（注文データベースと決済 API にアクセスできる agent を作ります。）",
        },
        {
          who: "i",
          text: "Why an agent? What part of this can't a fixed workflow do?\n\n（なぜ agent なのですか。固定の workflow ではできない部分はどこですか。）",
        },
      ],
      caption: "理由を用意しておくか、workflow から始めると答えてください。",
    },
    {
      t: "p",
      text: "モデルそのものに関する幅広い質問は、[生成AIの面接質問](/questions/gen-ai-interview-questions)をご覧ください。システム設計の回答を声に出して練習するには、[音声の模擬面接](/voice-mock-interview)を試してください。",
    },

    { t: "h2", text: "よくある質問" },
    {
      t: "faq",
      items: [
        {
          q: "新卒は agentic AI の面接に向けて何を準備すればよいですか？",
          a: "質問1から10と、小さなプロジェクトを1つです。tool を2つか3つ持つ agent を作り、うまくいかなかったことを1つと、その直し方を説明できるようにしてください。",
        },
        {
          q: "特定のフレームワークを知っている必要はありますか？",
          a: "1つを、それが何を肩代わりしてくれるのか説明できる程度に理解し、同じループをフレームワークなしで説明できるようにしてください。面接官は、ライブラリの API よりも概念について尋ねることのほうが多いです。",
        },
        {
          q: "これらは生成AIの質問と同じですか？",
          a: "重なる部分があります。生成AIの質問はモデルそのものを扱い、transformer、RAG、fine-tuning が対象です。agentic AI の質問は、モデルの周りに作るものを扱います。",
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
      by: "Gartner (2025年6月25日)",
      title: "Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027",
      url: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027",
      note: "アナリストによる予測で、測定値ではありません。",
    },
    {
      by: "Anthropic (2024年12月)",
      title: "Building effective agents",
      url: "https://www.anthropic.com/engineering/building-effective-agents",
    },
    {
      by: "Yao ほか (2022)、ICLR 2023 で発表",
      title: "ReAct: Synergizing Reasoning and Acting in Language Models",
      url: "https://arxiv.org/abs/2210.03629",
      note: "査読あり。",
    },
    {
      by: "Anthropic (2024年11月25日)",
      title: "Introducing the Model Context Protocol",
      url: "https://www.anthropic.com/news/model-context-protocol",
    },
  ],
};

export default page;
