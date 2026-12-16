import type { PageContent } from "../types";

const page: PageContent = {
  title: "Tell me about yourself का जवाब कैसे दें, sample answers",
  description:
    '"Tell me about yourself" का 60 से 90 सेकंड का जवाब: तीन हिस्सों का ढाँचा, fresher, experienced और करियर बदलने वालों के sample answers, और संभावित फ़ॉलो-अप सवाल।',
  h1: '"Tell me about yourself" का जवाब कैसे दें',
  lead: "60 से 90 सेकंड का जवाब तीन हिस्सों में दीजिए: आप अभी क्या करते हैं, पिछला कौन सा अनुभव इस जॉब के लिए मायने रखता है, और आप यह रोल क्यों चाहते हैं। नीचे fresher, experienced कैंडिडेट और करियर बदलने वाले के लिए सैंपल जवाब हैं, साथ में वह फ़ॉलो-अप सवाल जो हर जवाब के बाद आ सकता है।",
  closing:
    "अपना जवाब ऐसे इंटरव्यूअर को बोलकर सुनाइए जो फ़ॉलो-अप पूछता है। रिपोर्ट आपकी रफ़्तार दिखाती है और उन हिस्सों को कोट करती है जो गोलमोल थे।",
  blocks: [
    { t: "h2", text: "यह सवाल लोगों को परेशान क्यों करता है" },
    {
      t: "p",
      text: `"Tell me about yourself" (अपने बारे में बताइए) आम तौर पर पहला सवाल होता है, और इसका कोई एक साफ़ सही जवाब नहीं है। क़रीब 6,000 जॉब सीकर्स के Totaljobs सर्वे में यह इंटरव्यू का दूसरा सबसे डरावना सवाल निकला, "why should I hire you?" (मैं आपको क्यों हायर करूँ?) के बाद।[^1]`,
    },
    {
      t: "p",
      text: "हालाँकि शुरुआत से इंटरव्यू का फ़ैसला नहीं होता। 166 इंटरव्यूअर और 691 आवेदकों की एक स्टडी में पाया गया कि हायरिंग के सिर्फ़ 4.9% फ़ैसले पहले मिनट में हुए और 25.5% पहले पाँच मिनट के अंदर। क़रीब 60% फ़ैसले पंद्रह मिनट तक हो चुके थे।[^2][^3] साफ़ पहला जवाब मदद करता है, और पहला जवाब डगमगा जाए तो भी बात सँभाली जा सकती है।",
    },

    { t: "h2", text: "तीन हिस्सों का ढाँचा" },
    {
      t: "p",
      text: "कई यूनिवर्सिटी के करियर ऑफ़िस एक ही ढाँचा सिखाते हैं: present, past, future, यानी वर्तमान, अतीत, भविष्य। यह The Muse के लिए Lily Zhang की सलाह से आया है।[^4]",
    },
    {
      t: "ol",
      items: [
        "Present (वर्तमान)। आपका मौजूदा रोल या कोर्स, और उसमें हाल में किया गया एक काम।",
        "Past (अतीत)। पहले के एक या दो अनुभव जो इस जॉब के लिए सबसे ज़्यादा मायने रखते हैं। बाक़ी रिज़्यूमे में रहने दें।",
        "Future (भविष्य)। आप इस कंपनी में यह रोल क्यों चाहते हैं।",
      ],
    },
    {
      t: "p",
      text: "क्रम बदल सकता है। अगर आपका अतीत आपके वर्तमान से मज़बूत है, जैसा अक्सर किसी स्टूडेंट या दो नौकरियों के बीच वाले व्यक्ति के साथ होता है, तो वहीं से शुरू करें।[^5]",
    },

    { t: "h2", text: "Sample answers (सैंपल जवाब)" },
    {
      t: "p",
      text: "ये ढाँचा दिखाने के लिए उदाहरण हैं। आपके जवाब में आपके अपने तथ्य होने चाहिए।",
    },

    { t: "h3", text: "Fresher" },
    {
      t: "answer",
      text: `"I'm in my final year of computer science at Pune University. This semester I built a placement tracker for our department that about 300 students now use to follow their applications. I wrote the backend in Node and learned more from the bugs than from any course. Before that I interned for two months at a logistics startup, where I fixed issues in their order API. I'm applying here because your graduate programme puts new engineers on a product team from the first month, and I want to keep working on software that real users depend on."\n\n(मैं Pune University में computer science के फ़ाइनल ईयर में हूँ। इस सेमेस्टर में मैंने अपने डिपार्टमेंट के लिए एक placement tracker बनाया, जिससे अब क़रीब 300 स्टूडेंट अपने एप्लिकेशन ट्रैक करते हैं। बैकएंड मैंने Node में लिखा और किसी भी कोर्स से ज़्यादा उसके बग्स से सीखा। उससे पहले मैंने दो महीने एक लॉजिस्टिक्स स्टार्टअप में इंटर्नशिप की, जहाँ मैंने उनके order API की दिक़्क़तें ठीक कीं। मैं यहाँ इसलिए अप्लाई कर रहा हूँ कि आपका graduate programme नए इंजीनियरों को पहले महीने से ही प्रोडक्ट टीम में रखता है, और मैं ऐसे सॉफ़्टवेयर पर काम करते रहना चाहता हूँ जिस पर असली यूज़र निर्भर हों।)`,
    },

    { t: "h3", text: "Experienced" },
    {
      t: "answer",
      text: `"I'm a backend engineer with four years in payments. At my current company I own the refunds service, and last year I cut its failure rate from about 2% to under 0.3% by adding idempotency keys and a retry queue. Before that I spent two years at a services firm building APIs for a bank, which is where I learned to work with compliance teams. I'm looking for a role with more system design in it, and this team is rebuilding its ledger, which is the problem I most want to work on."\n\n(मैं बैकएंड इंजीनियर हूँ और payments में मेरा चार साल का अनुभव है। अपनी मौजूदा कंपनी में refunds service मेरी ज़िम्मेदारी है, और पिछले साल मैंने idempotency keys और retry queue जोड़कर उसका failure rate क़रीब 2% से घटाकर 0.3% से नीचे किया। उससे पहले मैंने दो साल एक सर्विसेज़ फ़र्म में एक बैंक के लिए API बनाए, और वहीं मैंने compliance टीमों के साथ काम करना सीखा। मैं ऐसा रोल ढूँढ रहा हूँ जिसमें system design ज़्यादा हो, और यह टीम अपना ledger दोबारा बना रही है, जो वही समस्या है जिस पर मैं सबसे ज़्यादा काम करना चाहता हूँ।)`,
    },

    { t: "h3", text: "करियर बदलने वाले" },
    {
      t: "answer",
      text: `"I taught secondary school maths for six years. In the last two I also ran our school's move to online assessment, which meant analysing results for 900 students each term in spreadsheets and then in SQL. I found I liked that work more than the teaching, so I completed a data analytics certificate last year and built two projects on public education data. I'm applying for this analyst role because it combines that analysis with explaining results to non-specialists, which is what I did every day in a classroom."\n\n(मैंने छह साल सेकेंडरी स्कूल में मैथ्स पढ़ाया। आख़िरी दो सालों में मैंने अपने स्कूल को ऑनलाइन असेसमेंट पर ले जाने का काम भी सँभाला, जिसका मतलब था हर टर्म में 900 स्टूडेंट के रिज़ल्ट का विश्लेषण, पहले स्प्रेडशीट में और फिर SQL में। मुझे लगा कि यह काम मुझे पढ़ाने से ज़्यादा पसंद है, इसलिए पिछले साल मैंने data analytics का सर्टिफ़िकेट पूरा किया और पब्लिक एजुकेशन डेटा पर दो प्रोजेक्ट बनाए। मैं इस analyst रोल के लिए इसलिए अप्लाई कर रहा हूँ कि इसमें वही विश्लेषण है और साथ में नतीजे उन लोगों को समझाना है जो इस फ़ील्ड के नहीं हैं, और क्लासरूम में मैं रोज़ यही करता था।)`,
    },

    { t: "h2", text: "एक कमज़ोर जवाब और उस पर आने वाला फ़ॉलो-अप" },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I'm a hardworking and passionate person. I was born in Nagpur, did my schooling there, and then I did my B.Tech. I'm a quick learner and a team player.\n\n(मैं मेहनती और जोशीला इंसान हूँ। मेरा जन्म नागपुर में हुआ, स्कूलिंग वहीं हुई, और फिर मैंने B.Tech किया। मैं जल्दी सीखता हूँ और टीम प्लेयर हूँ।)",
        },
        {
          who: "i",
          text: "What is one thing you have built or done that shows that?\n\n(ऐसी कौन सी एक चीज़ है जो आपने बनाई या की है और जिससे यह दिखता है?)",
        },
      ],
      caption:
        "फ़ॉलो-अप वही सबूत माँगता है जो पहले जवाब में छूट गया। अच्छे पहले जवाब में वह पहले से होता है।",
    },
    {
      t: "p",
      text: "hardworking (मेहनती) और passionate (जोशीला) जैसे शब्द दावे हैं। कोई संख्या, कोई प्रोजेक्ट या कोई नतीजा सबूत है, और इंटरव्यूअर वही नोट करता है।",
    },

    { t: "h2", text: "आम ग़लतियाँ" },
    {
      t: "ul",
      items: [
        "रिज़्यूमे को लाइन-दर-लाइन पढ़कर सुनाना। वह इंटरव्यूअर के पास पहले से है।",
        "अपने बचपन या परिवार के बैकग्राउंड से शुरू करना।",
        "दो मिनट से ज़्यादा बोलते जाना। अगर आप अब भी अपनी दूसरी नौकरी पर हैं, तो छोटा करें।",
        "यह बताए बिना ख़त्म करना कि आप यह रोल क्यों चाहते हैं।",
        `ख़ाली जगहों को "um" (अं) और "so basically" (तो बेसिकली) से भरना। [Filler word counter](/tools/filler-word-counter) दिखा देगा कि आप ऐसा कितनी बार करते हैं।`,
      ],
    },

    { t: "h2", text: "बोलकर प्रैक्टिस करें" },
    {
      t: "p",
      text: "तीनों पॉइंट काग़ज़ पर लिखें, फिर जवाब बोलकर दें और समय नापें। बिना पढ़े ऐसा तीन बार करें। अगर आप इसके बाद सवाल भी चाहते हैं, तो [वॉइस मॉक इंटरव्यू](/voice-mock-interview) आपकी कही बात के आधार पर फ़ॉलो-अप पूछता है।",
    },

    { t: "h2", text: "सवाल" },
    {
      t: "faq",
      items: [
        {
          q: "जवाब कितना लंबा होना चाहिए?",
          a: "60 से 90 सेकंड के बीच। यूनिवर्सिटी की करियर गाइड ऊपरी सीमा दो मिनट बताती हैं। बोलने की सामान्य रफ़्तार पर 90 सेकंड में क़रीब 200 शब्द आते हैं।",
        },
        {
          q: 'क्या "walk me through your resume" (अपना रिज़्यूमे समझाइए) वही सवाल है?',
          a: "लगभग। वही तीन हिस्से इस्तेमाल करें, लेकिन अतीत पर ज़्यादा समय दें और उसे तारीख़ों के क्रम में बताएँ, क्योंकि इंटरव्यूअर ने आपका पूरा सफ़र पूछा है।",
        },
        {
          q: "क्या मुझे हॉबी या परिवार का ज़िक्र करना चाहिए?",
          a: "तभी, जब उनमें से कोई चीज़ बताती हो कि आप यह जॉब क्यों चाहते हैं। सवाल एक कैंडिडेट के तौर पर आपके बारे में है। आपका जन्म कहाँ हुआ और आपके माता-पिता क्या करते हैं, यह छोड़ा जा सकता है।",
        },
        {
          q: "अगर मेरे पास कोई वर्क एक्सपीरियंस नहीं है तो?",
          a: "अपनी डिग्री, एक प्रोजेक्ट और क्लास के बाहर किया गया एक काम बताएँ, जैसे इंटर्नशिप, कोई कॉम्पिटिशन या किसी सोसाइटी में ज़िम्मेदारी। ऊपर का fresher वाला सैंपल इसी पैटर्न पर है।",
        },
        {
          q: "क्या मुझे अपना जवाब रट लेना चाहिए?",
          a: "तीनों पॉइंट याद रखें और हर बार उन्हें नए शब्दों में कहें। शब्द-दर-शब्द रटी हुई स्क्रिप्ट रटी हुई ही सुनाई देती है, और एक लाइन भूलने पर पूरा जवाब अटक सकता है।",
        },
      ],
    },
  ],
  sources: [
    {
      by: "World Economic Forum (2017)",
      title: "The 3 interview questions job seekers are most scared of being asked",
      url: "https://www.weforum.org/stories/jobs-and-the-future-of-work/the-3-interview-questions-job-seekers-are-most-scared-of-being-asked/",
      note: "क़रीब 6,000 जॉब सीकर्स के Totaljobs सर्वे की रिपोर्ट।",
    },
    {
      by: "Frieder, Van Iddekinge और Raymark (2016), Journal of Occupational and Organizational Psychology 89",
      title: "How quickly do interviewers reach decisions?",
      url: "https://doi.org/10.1111/joop.12118",
      note: "Peer-reviewed। आँकड़े इंटरव्यूअर के अपने बताए हुए हैं कि उन्होंने फ़ैसला कब किया।",
    },
    {
      by: "British Psychological Society Research Digest",
      title: "Do interviewers really make a hiring decision in the first four minutes?",
      url: "https://bps.org.uk/research-digest/do-interviewers-really-make-hiring-decision-first-four-minutes",
      note: "ऊपर की स्टडी का आसान भाषा में सारांश।",
    },
    {
      by: "Lily Zhang, The Muse, Time में दोबारा प्रकाशित (2015)",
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
