import type { PageContent } from "../types";

const page: PageContent = {
  title: "STAR Method क्या है: Examples और Template हिंदी में",
  description:
    "STAR method क्या है, हर हिस्सा कितना लंबा हो, भरने लायक़ एक template, तीन पूरे examples हिंदी मतलब के साथ, और वे ग़लतियाँ जो STAR जवाब को कमज़ोर करती हैं।",
  h1: "STAR method क्या है: interview के लिए examples और template",
  lead: "STAR method अतीत के अनुभव पर पूछे गए इंटरव्यू सवालों का जवाब चार हिस्सों में देने का तरीका है: situation, task, action और result, यानी स्थिति, काम, आपका क़दम और नतीजा। पहले दो पर क़रीब दो वाक्य दें, ज़्यादातर समय action पर, और अंत ऐसे result से करें जिसमें एक संख्या हो।",
  closing:
    "एक STAR जवाब लिखें, फिर उसे ऐसे इंटरव्यूअर को बोलकर सुनाएँ जो पूछता है कि आपने क्या छोड़ दिया।",
  blocks: [
    { t: "h2", text: "STAR का मतलब क्या है" },
    {
      t: "table",
      head: ["हिस्सा", "क्या कहें", "जवाब में हिस्सेदारी"],
      rows: [
        ["Situation (स्थिति)", "यह कहाँ और कब हुआ, एक या दो वाक्यों में।", "क़रीब 10%"],
        ["Task (काम)", "आपकी ज़िम्मेदारी क्या थी, या लक्ष्य क्या था।", "क़रीब 10%"],
        [
          "Action (आपका क़दम)",
          `आपने क्या किया, एक-एक क़दम करके। "we" (हम) की जगह "I" (मैं) कहें।`,
          "क़रीब 60%",
        ],
        ["Result (नतीजा)", "क्या बदला, एक संख्या के साथ, और आपने क्या सीखा।", "क़रीब 20%"],
      ],
    },
    {
      t: "p",
      text: "ये हिस्सेदारियाँ मोटा अंदाज़ा हैं। ये उस आम सलाह पर चलती हैं कि जवाब का ज़्यादातर हिस्सा action को मिले, आपके बोलने के समय का 60% तक।[^1]",
    },

    { t: "h2", text: "यह तरीका कहाँ से आया" },
    {
      t: "p",
      text: "DDI, जो एक leadership consulting फ़र्म है, का कहना है कि उसने STAR को 1974 में Targeted Selection के हिस्से के रूप में शुरू किया, जो उसका behavioural interviewing सिस्टम है।[^2] यूनिवर्सिटी के करियर ऑफ़िस अब कैंडिडेट्स को behavioral जवाब का ढाँचा बनाने के आम तरीके के रूप में यही सिखाते हैं।[^4]",
    },
    {
      t: "p",
      text: "इंटरव्यू स्टडीज़ के एक मेटा-एनालिसिस के मुताबिक अतीत के बर्ताव पर पूछे गए सवाल जॉब परफ़ॉर्मेंस का बेहतर अंदाज़ा देते हैं, उन सवालों के मुक़ाबले जो पूछते हैं कि आप क्या करेंगे,[^3] और इसी वजह से इंटरव्यूअर इन्हें पूछते रहते हैं।",
    },

    { t: "h2", text: "एक template जिसे आप भर सकते हैं" },
    {
      t: "ol",
      items: [
        `Situation: "At [company or course], in [month and year], [what was happening]." ([कंपनी या कोर्स] में, [महीना और साल] में, [क्या चल रहा था]।)`,
        `Task: "I was responsible for [goal], and the problem was [obstacle]." ([लक्ष्य] मेरी ज़िम्मेदारी थी, और दिक़्क़त थी [रुकावट]।)`,
        `Action: "First I [step]. Then I [step]. When [complication], I [step]." (पहले मैंने [क़दम]। फिर मैंने [क़दम]। जब [उलझन] आई, तो मैंने [क़दम]।)`,
        `Result: "As a result, [number changed from X to Y]. Since then I [what you do differently]." (नतीजा यह हुआ कि [संख्या X से बदलकर Y हुई]। तब से मैं [जो आप अब अलग करते हैं]।)`,
      ],
    },
    {
      t: "p",
      text: "अपना ड्राफ़्ट [STAR answer checker](/tools/star-answer-checker) में पेस्ट करें और देखें कि उसे कौन से हिस्से मिलते हैं और जवाब बोलने में कितना समय लगेगा।",
    },

    { t: "h2", text: "तीन पूरे examples" },
    {
      t: "h3",
      text: `Experienced: "Tell me about a time you improved a process" (कोई ऐसा मौक़ा बताइए जब आपने कोई process बेहतर किया)`,
    },
    {
      t: "answer",
      text: `"At my last company, in early 2026, our release process took a full day and failed about one time in four. I owned the deployment pipeline. I timed each stage for two weeks and found that manual database checks took five of the eight hours. I wrote scripts for the three checks we ran every time, added them to the pipeline, and kept one manual review for schema changes. As a result, releases dropped from eight hours to ninety minutes and failures fell to about one in twenty. Since then I measure a process before I change it."\n\n(अपनी पिछली कंपनी में, 2026 की शुरुआत में, हमारे release process में पूरा दिन लगता था और वह क़रीब चार में से एक बार fail होता था। Deployment pipeline मेरी ज़िम्मेदारी थी। मैंने दो हफ़्ते तक हर stage का समय नापा और पाया कि आठ में से पाँच घंटे database की manual जाँचों में जाते थे। जो तीन जाँचें हम हर बार चलाते थे, उनके लिए मैंने scripts लिखीं, उन्हें pipeline में जोड़ा, और schema changes के लिए एक manual review रखा। नतीजा यह हुआ कि release आठ घंटे से घटकर नब्बे मिनट का रह गया और failures क़रीब बीस में एक रह गए। तब से मैं किसी process को बदलने से पहले उसे नापता हूँ।)`,
    },
    {
      t: "h3",
      text: `Fresher: "Tell me about a time you worked in a team" (कोई ऐसा मौक़ा बताइए जब आपने टीम में काम किया)`,
    },
    {
      t: "answer",
      text: `"In my final-year project, four of us built an attendance app for our department, and two weeks before the deadline we had no working login. I was responsible for the backend. I listed what was blocking each person, found that we were all waiting on one database design, and proposed we freeze it that evening. I then paired with the teammate building the login screen for two days until it worked. We submitted on time, the department used the app for the next semester, and I learned to settle shared decisions early."\n\n(अपने फ़ाइनल ईयर प्रोजेक्ट में हम चार लोगों ने अपने डिपार्टमेंट के लिए एक attendance app बनाया, और डेडलाइन से दो हफ़्ते पहले हमारे पास चलता हुआ login नहीं था। बैकएंड मेरी ज़िम्मेदारी थी। मैंने लिस्ट बनाई कि हर व्यक्ति का काम किस चीज़ पर अटका है, पाया कि हम सब एक ही database design का इंतज़ार कर रहे थे, और सुझाव दिया कि उसे उसी शाम फ़ाइनल कर दें। फिर मैंने login screen बना रहे टीममेट के साथ दो दिन बैठकर काम किया, जब तक वह चल नहीं गया। हमने समय पर सबमिट किया, डिपार्टमेंट ने अगले सेमेस्टर में app इस्तेमाल किया, और मैंने सीखा कि साझा फ़ैसले जल्दी तय कर लेने चाहिए।)`,
    },
    {
      t: "h3",
      text: `Customer-facing: "Tell me about a difficult customer" (किसी मुश्किल कस्टमर के बारे में बताइए)`,
    },
    {
      t: "answer",
      text: `"Last year a client called three times in one morning because an invoice had been charged twice. I handled their account. I confirmed the duplicate in our billing system while they were on the line, told them the refund would take three working days, and emailed the confirmation before we hung up. I then checked their other invoices and found a second duplicate they had not noticed. Both were refunded that week, the client renewed two months later, and I reported the bug that had caused it."\n\n(पिछले साल एक क्लाइंट ने एक ही सुबह में तीन बार कॉल किया, क्योंकि एक invoice का पैसा दो बार कट गया था। उनका account मैं सँभालता था। जब वे लाइन पर थे, तभी मैंने अपने billing system में duplicate की पुष्टि की, उन्हें बताया कि refund में तीन working days लगेंगे, और कॉल ख़त्म होने से पहले confirmation ईमेल कर दिया। फिर मैंने उनके बाक़ी invoices देखे और एक दूसरा duplicate मिला, जिस पर उनका ध्यान नहीं गया था। दोनों उसी हफ़्ते refund हुए, क्लाइंट ने दो महीने बाद renew किया, और मैंने उस बग की रिपोर्ट की जिसकी वजह से यह हुआ था।)`,
    },

    { t: "h2", text: "एक कमज़ोर STAR जवाब और उस पर आने वाला फ़ॉलो-अप" },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "Our team was behind on a project, so we all worked hard, communicated better, and we delivered it on time.\n\n(हमारी टीम एक प्रोजेक्ट में पीछे चल रही थी, तो हम सबने मेहनत की, बेहतर तालमेल रखा, और हमने उसे समय पर डिलीवर किया।)",
        },
        {
          who: "i",
          text: "What did you personally do that changed the outcome?\n\n(आपने ख़ुद ऐसा क्या किया जिससे नतीजा बदला?)",
        },
      ],
      caption: "जवाब में situation और result हैं, action नहीं है।",
    },

    { t: "h2", text: "वे ग़लतियाँ जो STAR जवाब को कमज़ोर करती हैं" },
    {
      t: "ul",
      items: [
        "Situation बहुत लंबा। अगर तीस सेकंड बाद भी आप पृष्ठभूमि ही बता रहे हैं, तो उसे काटें।",
        `पूरे जवाब में "we" (हम)। इंटरव्यूअर आपको हायर कर रहा है, इसलिए बताएँ कि आपने क्या किया।`,
        `Result नहीं है, या result में कोई संख्या नहीं है। "It went well" (सब ठीक रहा) कोई result नहीं है।`,
        "ऐसा result जो आपका नहीं है। अगर नतीजा आपके बिना भी वही आता, तो दूसरी कहानी चुनें।",
        "रटकर सुनाना। चारों पॉइंट याद रखें और उन्हें नए शब्दों में कहें।",
      ],
    },

    { t: "h2", text: "इसके दूसरे रूप जो आप सुन सकते हैं" },
    {
      t: "p",
      text: "CAR (challenge, action, result) में situation और task एक हो जाते हैं। STAR-L या STARR में अंत में यह जुड़ता है कि आपने क्या सीखा, या एक reflection। सोच वही है, और जो जवाब एक के लिए चलता है वह बाक़ियों के लिए भी चलता है।",
    },

    { t: "h2", text: "STAR कब इस्तेमाल करें और कब नहीं" },
    {
      t: "p",
      text: `इसे अतीत की किसी घटना पर पूछे गए हर सवाल के लिए इस्तेमाल करें: [behavioral interview questions](/guides/behavioral-interview-questions), और टेक्निकल राउंड में "tell me about a project" (किसी प्रोजेक्ट के बारे में बताइए)। राय या योजना वाले सवालों पर इसे ज़बरदस्ती न लगाएँ, जैसे "why do you want this role" (आप यह रोल क्यों चाहते हैं) या "where do you see yourself in five years" (पाँच साल बाद आप ख़ुद को कहाँ देखते हैं)। उन पर सीधा जवाब चाहिए।`,
    },

    { t: "h2", text: "सवाल" },
    {
      t: "faq",
      items: [
        {
          q: "STAR का full form क्या है?",
          a: "Situation (स्थिति), task (काम), action (आपका क़दम), result (नतीजा)।",
        },
        {
          q: "STAR जवाब कितना लंबा होना चाहिए?",
          a: "बोलने में एक से दो मिनट, यानी मोटे तौर पर 150 से 300 शब्द।",
        },
        {
          q: "Situation और task में क्या फ़र्क़ है?",
          a: "Situation वह पृष्ठभूमि है जो कोई भी बता सकता है। Task उसके अंदर आपकी अपनी ज़िम्मेदारी है। अगर दोनों को अलग करना मुश्किल लगे, तो दोनों को एक-एक वाक्य दें और आगे बढ़ें।",
        },
        {
          q: "क्या मैं STAR को लिखित application में इस्तेमाल कर सकता हूँ?",
          a: "हाँ। यह application forms के competency questions के लिए ठीक बैठता है। हिस्सों का वही अनुपात रखें और word limit के अंदर रहें।",
        },
        {
          q: "अगर result ख़राब रहा हो तो?",
          a: "वही बताएँ, फिर बताएँ कि आपने क्या सीखा और क्या बदला। किसी नाकामी का साफ़ ब्योरा कई behavioral सवालों का अच्छा जवाब है।",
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
      note: "यह तरीका कहाँ से आया, इस पर कंपनी का अपना बयान।",
    },
    {
      by: "Taylor और Small (2002), Journal of Occupational and Organizational Psychology 75",
      title:
        "Asking applicants what they would do versus what they did do: a meta-analytic comparison of situational and past behaviour employment interview questions",
      url: "https://doi.org/10.1348/096317902320369712",
      note: "Peer-reviewed मेटा-एनालिसिस।",
    },
    {
      by: "MIT Career Advising and Professional Development",
      title: "Using the STAR method for your next behavioral interview",
      url: "https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews",
    },
  ],
};

export default page;
