import type { PageContent } from "../types";

const page: PageContent = {
  title: "行動面接の質問30選と回答例：STAR法での答え方",
  description:
    "行動面接でよく聞かれる質問30問を、確認されるスキル別にまとめました。STAR法で組み立てた回答例4つと、想定される深掘りの質問、研究の出典も載せています。",
  h1: "行動面接の質問と回答例",
  lead: `行動面接の質問（behavioral interview questions）は、実際の場面であなたが何をしたかを尋ねるもので、たいてい "tell me about a time"（〜したときのことを教えてください）で始まります。以下に、確認されるスキル別にまとめた30の質問、回答例4つ、そして面接官が答えを確かめるために使う深掘りの質問を載せています。`,
  closing:
    "この中から5つ選び、声に出して答えてみてください。一覧には載せられない深掘りの質問を、面接官がします。",
  blocks: [
    { t: "h2", text: "行動面接の質問とは" },
    {
      t: "p",
      text: `行動面接の質問は、過去の具体的な出来事を尋ねます。たとえば "Tell me about a time you missed a deadline."（締め切りに間に合わなかったときのことを教えてください）です。状況面接の質問（situational question）は、あなたならどうするかを尋ねます。たとえば "What would you do if you were about to miss a deadline?"（締め切りに間に合いそうにない場合、どうしますか）です。前者は実際にしたことを、後者はするつもりだと言うことを確かめます。`,
    },
    {
      t: "p",
      text: "この2つを比べたメタ分析では、定義された評価尺度で回答を採点した場合、過去の行動を尋ねる質問のほうが状況を尋ねる質問より職務成績をよく予測し、妥当性はそれぞれ .63 と .47 でした。[^1] こうした質問で組み立てた構造化面接は、一般的な採用手法の中で、職務成績を最もよく予測するものと位置づけられています。[^2]",
    },

    { t: "h2", text: "スキル別：行動面接の質問30選" },
    {
      t: "table",
      head: ["スキル", "質問"],
      rows: [
        [
          "チームワーク",
          "Tell me about a time you worked with someone difficult.（付き合いにくい人と一緒に働いたときのことを教えてください） Describe a team project that went well and your part in it.（うまくいったチームのプロジェクトと、その中でのあなたの役割を説明してください） Tell me about a time you helped a teammate who was struggling.（苦戦しているチームメイトを助けたときのことを教えてください） Describe a time you disagreed with your team's decision.（チームの決定に反対だったときのことを説明してください）",
        ],
        [
          "対立",
          "Tell me about a disagreement with your manager.（上司と意見が食い違ったときのことを教えてください） Describe a time you had to give difficult feedback.（言いにくいフィードバックを伝えなければならなかったときのことを説明してください） Tell me about a time you received criticism you thought was unfair.（不当だと感じた批判を受けたときのことを教えてください） Describe a conflict between two colleagues that you helped resolve.（同僚2人の対立の解決を手助けしたときのことを説明してください）",
        ],
        [
          "リーダーシップ",
          "Tell me about a time you led without formal authority.（正式な権限なしに周りを率いたときのことを教えてください） Describe a time you had to motivate others.（他の人のやる気を引き出す必要があったときのことを説明してください） Tell me about a decision you made that was unpopular.（あなたが下した、周りに歓迎されなかった決定について教えてください） Describe a time you delegated something important.（重要な仕事を人に任せたときのことを説明してください）",
        ],
        [
          "問題解決",
          "Tell me about the hardest problem you have solved.（これまでに解決したいちばん難しい問題について教えてください） Describe a time you had to decide with incomplete information.（情報が足りないまま決断しなければならなかったときのことを説明してください） Tell me about a time you found the root cause of a recurring issue.（繰り返し起きる問題の根本原因を突き止めたときのことを教えてください） Describe a time your first solution did not work.（最初の解決策がうまくいかなかったときのことを説明してください）",
        ],
        [
          "失敗と学び",
          "Tell me about a time you failed.（失敗したときのことを教えてください） Describe a mistake you made and how you handled it.（あなたがしたミスと、それにどう対処したかを説明してください） Tell me about a time you missed a deadline.（締め切りに間に合わなかったときのことを教えてください） Describe feedback that changed how you work.（仕事の進め方が変わるきっかけになったフィードバックを説明してください）",
        ],
        [
          "プレッシャーと優先順位",
          "Tell me about a time you had too much to do.（やることが多すぎたときのことを教えてください） Describe a time priorities changed suddenly.（優先順位が急に変わったときのことを説明してください） Tell me about working under a tight deadline.（厳しい締め切りのもとで働いたときのことを教えてください） Describe a time you had to say no.（断らなければならなかったときのことを説明してください）",
        ],
        [
          "主体性",
          "Tell me about something you improved without being asked.（頼まれずに自分から改善したことを教えてください） Describe a time you learned a new skill quickly.（新しいスキルを短期間で身につけたときのことを説明してください） Tell me about a goal you set and reached.（自分で立てて達成した目標について教えてください）",
        ],
        [
          "顧客と関係者",
          "Tell me about a time you dealt with an unhappy customer.（不満を持った顧客に対応したときのことを教えてください） Describe a time you had to explain something technical to a non-technical person.（技術的な内容を、技術者ではない人に説明しなければならなかったときのことを説明してください） Tell me about a time you persuaded someone to change their mind.（相手を説得して考えを変えてもらったときのことを教えてください）",
        ],
      ],
    },

    { t: "h2", text: "答え方：STAR法" },
    {
      t: "p",
      text: "標準的な構成は STAR です。Situation（状況）、Task（課題）、Action（行動）、Result（結果）の頭文字です。DDI は、同社の面接システム Targeted Selection とともに、1974年にこの形式を導入したと述べています。[^3] 状況と課題は短くまとめ、答えの大部分を自分がしたことに使います。あるガイドは、行動の部分を話す時間の最大60%としています。[^4] テンプレートを含む詳しい方法は、[STAR法のガイド](/guides/star-method)にあります。",
    },

    { t: "h2", text: "回答例" },
    {
      t: "h3",
      text: "Tell me about a time you disagreed with your manager（上司と意見が対立したときのことを教えてください）",
    },
    {
      t: "answer",
      text: `"My manager wanted to launch a pricing page on a Friday before a holiday week. I was the only engineer who would be on call, and I thought the risk was too high. I wrote up what could break and how long each fix would take, and asked for fifteen minutes to walk through it. We agreed to launch on the Tuesday with a feature flag. Two bugs came up that day, and both were fixed within the hour because the team was in the office."\n\n（上司は、祝日のある週の前の金曜日に料金ページを公開したいと考えていました。その期間にオンコールで対応するエンジニアは私だけで、リスクが高すぎると思いました。そこで、不具合が起こりうる箇所と、それぞれの修正にかかる時間を文書にまとめ、説明のために15分もらえるよう頼みました。話し合った結果、機能フラグを付けて火曜日に公開することになりました。当日はバグが2件出ましたが、チームが出社していたので、どちらも1時間以内に修正できました。）`,
    },
    { t: "h3", text: "Tell me about a time you failed（失敗したときのことを教えてください）" },
    {
      t: "answer",
      text: `"In my first year I estimated a data migration at two weeks without checking the legacy schema. It took six, and it delayed another team's release. I told both managers in week two, as soon as I knew, and we cut the scope so the other team could ship. Since then I spend a day investigating before I give any estimate longer than a week, and I state what I have not checked."\n\n（入社1年目に、既存システムのスキーマを確認しないまま、データ移行を2週間と見積もりました。実際には6週間かかり、別のチームのリリースを遅らせてしまいました。2週目に状況がわかった時点で、すぐ両方のマネージャーに伝え、そのチームがリリースできるように範囲を縮小しました。それ以来、1週間を超える見積もりを出す前には1日かけて調査し、確認できていない点を明示しています。）`,
    },
    {
      t: "h3",
      text: "Describe a time you led without authority（権限なしに周りを率いたときのことを説明してください）",
    },
    {
      t: "answer",
      text: `"Our on-call handovers were verbal, and incidents kept getting dropped between shifts. I had no say over the other teams' processes. I wrote a one-page handover template, used it myself for a month, and shared the two incidents it had caught. Three other teams adopted it within the quarter, and dropped incidents went from about four a month to one."\n\n（私たちのオンコールの引き継ぎは口頭で行われていて、シフトの合間にインシデントが抜け落ちることが続いていました。他のチームのやり方について、私に決める権限はありませんでした。そこで1ページの引き継ぎテンプレートを書き、1か月間自分で使い、それで拾えたインシデント2件を共有しました。その四半期のうちに他の3チームが採用し、抜け落ちるインシデントは月に約4件から1件に減りました。）`,
    },
    {
      t: "h3",
      text: "Tell me about a time you worked under pressure（プレッシャーの中で働いたときのことを教えてください）",
    },
    {
      t: "answer",
      text: `"A client moved a demo forward by a week while two of our five people were on leave. I listed every remaining task, marked the four the demo could not run without, and told the client which three features would be shown as mock-ups. We delivered those four working, the demo went ahead, and the client signed the next phase."\n\n（5人のチームのうち2人が休暇中のときに、顧客がデモの日程を1週間前倒ししました。私は残っているタスクをすべて書き出し、デモに欠かせない4つに印を付け、どの3つの機能がモックアップでの紹介になるかを顧客に伝えました。その4つは動く状態で仕上げ、デモは予定どおり行われ、顧客は次のフェーズの契約を結びました。）`,
    },
    {
      t: "p",
      text: "以上は形を示すための例です。実際の答えには、あなた自身の出来事と数字を使ってください。",
    },

    { t: "h2", text: "行動面接の答えを確かめる深掘りの質問" },
    {
      t: "p",
      text: "用意した話をするのは簡単です。面接官は探りを入れる質問（probing questions）でそれを確かめます。構造化面接の研究をまとめた主要なレビューは、これを独立したテーマとして扱っています。[^5] 次のような質問が来ると考えてください。",
    },
    {
      t: "ul",
      items: [
        "What was your part, separate from the team's?（チームの分とは別に、あなた自身の担当は何でしたか）",
        "What did you consider and reject?（検討したうえで採らなかった案は何ですか）",
        "How did you know it worked?（うまくいったと、どうしてわかりましたか）",
        "What would you do differently?（やり直すなら、何を変えますか）",
        "What did the other person think of the outcome?（相手はその結果をどう受け止めましたか）",
      ],
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "We had a conflict about the design, but we talked it through and found a compromise.\n\n（設計について対立がありましたが、話し合って妥協点を見つけました。）",
        },
        {
          who: "i",
          text: "What exactly did you say to them?\n\n（相手に、具体的に何と言いましたか。）",
        },
      ],
      caption: `"We talked it through"（話し合いました）では、行動が見えません。自分が言ったこと、したことを話してください。`,
    },

    { t: "h2", text: "準備の方法" },
    {
      t: "ol",
      items: [
        "過去3年間の出来事から話を6つ書きます。対立、失敗、成功、周りを率いたとき、プレッシャーを受けたとき、何かを学んだときです。",
        "それぞれについて、結果を示す数字を書き留めます。",
        "その話を、上の8つのスキルに対応させます。良い話が6つあれば、30の質問のほとんどをカバーできます。",
        "1つずつ、2分以内で声に出して話します。[音声の模擬面接](/voice-mock-interview)なら、これらの質問をして深掘りもします。",
      ],
    },
    {
      t: "p",
      text: "人事面接に特有の質問は、[人事面接の質問](/guides/hr-interview-questions)をご覧ください。",
    },

    { t: "h2", text: "よくある質問" },
    {
      t: "faq",
      items: [
        {
          q: "行動面接の質問とは何ですか？",
          a: `過去の具体的な場面であなたがどう行動したかを尋ねる質問です。たいてい "tell me about a time" や "describe a situation where"（〜した場面を説明してください）で始まります。`,
        },
        {
          q: "行動面接の答えの長さはどのくらいがよいですか？",
          a: "1分から2分です。それより長いと面接官が話の筋を見失い、深掘りの質問を受ける時間もなくなります。",
        },
        {
          q: "職歴がない場合はどうすればよいですか？",
          a: "大学でのプロジェクト、インターンシップ、ボランティア、アルバイトを使ってください。面接官が見ているのはあなたがどう行動したかで、グループでのプロジェクトにも対立、締め切り、失敗はあります。",
        },
        {
          q: "同じ話を複数の質問に使ってもよいですか？",
          a: "はい、別々の面接でなら使えます。同じ面接の中では、面接官にあなたの経験をより多く見せるために、毎回違う話を使ってください。",
        },
        {
          q: "本当の失敗を話しても大丈夫ですか？",
          a: "はい。面接官もそれを期待しています。原因が自分にあり、被害が限られていて、その後に何かを変えた失敗を選んでください。",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Taylor, Small (2002), Journal of Occupational and Organizational Psychology 75",
      title:
        "Asking applicants what they would do versus what they did do: a meta-analytic comparison of situational and past behaviour employment interview questions",
      url: "https://doi.org/10.1348/096317902320369712",
      note: "査読を経たメタ分析。",
    },
    {
      by: "Sackett, Zhang, Berry, Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "査読を経たメタ分析。",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "この手法の由来についての同社自身の説明。",
    },
    {
      by: "Built In",
      title: "How to use the STAR interview method to land a job",
      url: "https://builtin.com/articles/star-method",
    },
    {
      by: "Levashina, Hartwell, Morgeson, Campion (2014), Personnel Psychology 67",
      title:
        "The structured employment interview: narrative and quantitative review of the research literature",
      url: "https://doi.org/10.1111/peps.12052",
      note: "査読を経たレビュー論文。",
    },
  ],
};

export default page;
