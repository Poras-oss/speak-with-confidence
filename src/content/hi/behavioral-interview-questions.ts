import type { PageContent } from "../types";

const page: PageContent = {
  title: "Behavioral Interview Questions और Answers हिंदी में",
  description:
    "30 आम behavioral interview questions, उस skill के हिसाब से जो वे जाँचते हैं, STAR में चार sample answers हिंदी मतलब के साथ, और संभावित फ़ॉलो-अप सवाल।",
  h1: "Behavioral interview questions और answers हिंदी में",
  lead: `Behavioral interview questions पूछते हैं कि आपने किसी असली स्थिति में क्या किया, और आम तौर पर "tell me about a time" (कोई ऐसा मौक़ा बताइए) से शुरू होते हैं। नीचे ऐसे 30 सवाल हैं, उस skill के हिसाब से बँटे हुए जो जाँची जा रही है, साथ में चार सैंपल जवाब और वे फ़ॉलो-अप सवाल जिनसे इंटरव्यूअर इन जवाबों को परखते हैं।`,
  closing:
    "इनमें से पाँच चुनें और बोलकर जवाब दें। इंटरव्यूअर वे फ़ॉलो-अप पूछेगा जो कोई लिस्ट नहीं पूछ सकती।",
  blocks: [
    { t: "h2", text: "Behavioral question क्या होता है" },
    {
      t: "p",
      text: `Behavioral question अतीत की कोई ख़ास घटना पूछता है: "Tell me about a time you missed a deadline." (कोई ऐसा मौक़ा बताइए जब आपसे डेडलाइन छूट गई।) Situational question पूछता है कि आप क्या करेंगे: "What would you do if you were about to miss a deadline?" (अगर आपसे डेडलाइन छूटने वाली हो तो आप क्या करेंगे?) पहला जाँचता है कि आपने क्या किया है, दूसरा यह कि आप क्या करने की बात कहते हैं।`,
    },
    {
      t: "p",
      text: "दोनों की तुलना करने वाले एक मेटा-एनालिसिस में पाया गया कि जब जवाबों को तय rating scales पर स्कोर किया गया, तब past-behaviour सवालों ने situational सवालों के मुक़ाबले जॉब परफ़ॉर्मेंस का बेहतर अंदाज़ा दिया, और validity .63 और .47 रही।[^1] ऐसे सवालों से बने structured interview हायरिंग के आम तरीकों में जॉब परफ़ॉर्मेंस के सबसे मज़बूत संकेतक माने जाते हैं।[^2]",
    },

    { t: "h2", text: "30 behavioral interview questions, skill के हिसाब से" },
    {
      t: "table",
      head: ["Skill", "सवाल"],
      rows: [
        [
          "Teamwork (टीम में काम)",
          "Tell me about a time you worked with someone difficult. (कोई ऐसा मौक़ा बताइए जब आपने किसी मुश्किल व्यक्ति के साथ काम किया।) Describe a team project that went well and your part in it. (कोई टीम प्रोजेक्ट बताइए जो अच्छा रहा, और उसमें आपकी भूमिका।) Tell me about a time you helped a teammate who was struggling. (कोई ऐसा मौक़ा बताइए जब आपने किसी परेशान टीममेट की मदद की।) Describe a time you disagreed with your team's decision. (कोई ऐसा मौक़ा बताइए जब आप अपनी टीम के फ़ैसले से असहमत थे।)",
        ],
        [
          "Conflict (टकराव)",
          "Tell me about a disagreement with your manager. (अपने मैनेजर के साथ हुई किसी असहमति के बारे में बताइए।) Describe a time you had to give difficult feedback. (कोई ऐसा मौक़ा बताइए जब आपको मुश्किल फ़ीडबैक देना पड़ा।) Tell me about a time you received criticism you thought was unfair. (कोई ऐसा मौक़ा बताइए जब आपको ऐसी आलोचना मिली जो आपको ग़लत लगी।) Describe a conflict between two colleagues that you helped resolve. (दो सहकर्मियों के बीच का कोई टकराव बताइए जिसे सुलझाने में आपने मदद की।)",
        ],
        [
          "Leadership (नेतृत्व)",
          "Tell me about a time you led without formal authority. (कोई ऐसा मौक़ा बताइए जब आपने बिना औपचारिक अधिकार के लीड किया।) Describe a time you had to motivate others. (कोई ऐसा मौक़ा बताइए जब आपको दूसरों को मोटिवेट करना पड़ा।) Tell me about a decision you made that was unpopular. (अपना कोई ऐसा फ़ैसला बताइए जो लोगों को पसंद नहीं आया।) Describe a time you delegated something important. (कोई ऐसा मौक़ा बताइए जब आपने कोई ज़रूरी काम किसी और को सौंपा।)",
        ],
        [
          "Problem solving (समस्या सुलझाना)",
          "Tell me about the hardest problem you have solved. (अपनी सुलझाई हुई सबसे मुश्किल समस्या के बारे में बताइए।) Describe a time you had to decide with incomplete information. (कोई ऐसा मौक़ा बताइए जब आपको अधूरी जानकारी के साथ फ़ैसला करना पड़ा।) Tell me about a time you found the root cause of a recurring issue. (कोई ऐसा मौक़ा बताइए जब आपने बार-बार आने वाली किसी दिक़्क़त की असली वजह ढूँढी।) Describe a time your first solution did not work. (कोई ऐसा मौक़ा बताइए जब आपका पहला हल काम नहीं आया।)",
        ],
        [
          "Failure and learning (नाकामी और सीख)",
          "Tell me about a time you failed. (कोई ऐसा मौक़ा बताइए जब आप नाकाम रहे।) Describe a mistake you made and how you handled it. (अपनी कोई ग़लती बताइए और यह कि आपने उसे कैसे सँभाला।) Tell me about a time you missed a deadline. (कोई ऐसा मौक़ा बताइए जब आपसे डेडलाइन छूट गई।) Describe feedback that changed how you work. (ऐसा फ़ीडबैक बताइए जिसने आपके काम करने का तरीका बदल दिया।)",
        ],
        [
          "Pressure and priorities (प्रेशर और प्राथमिकताएँ)",
          "Tell me about a time you had too much to do. (कोई ऐसा मौक़ा बताइए जब आपके पास बहुत ज़्यादा काम था।) Describe a time priorities changed suddenly. (कोई ऐसा मौक़ा बताइए जब प्राथमिकताएँ अचानक बदल गईं।) Tell me about working under a tight deadline. (तंग डेडलाइन में काम करने के बारे में बताइए।) Describe a time you had to say no. (कोई ऐसा मौक़ा बताइए जब आपको मना करना पड़ा।)",
        ],
        [
          "Initiative (पहल)",
          "Tell me about something you improved without being asked. (कोई ऐसी चीज़ बताइए जिसे आपने बिना कहे बेहतर किया।) Describe a time you learned a new skill quickly. (कोई ऐसा मौक़ा बताइए जब आपने कोई नई skill जल्दी सीखी।) Tell me about a goal you set and reached. (कोई ऐसा लक्ष्य बताइए जो आपने तय किया और पूरा किया।)",
        ],
        [
          "Customers and stakeholders (कस्टमर और stakeholders)",
          "Tell me about a time you dealt with an unhappy customer. (कोई ऐसा मौक़ा बताइए जब आपने किसी नाराज़ कस्टमर को सँभाला।) Describe a time you had to explain something technical to a non-technical person. (कोई ऐसा मौक़ा बताइए जब आपको कोई टेक्निकल बात किसी non-technical व्यक्ति को समझानी पड़ी।) Tell me about a time you persuaded someone to change their mind. (कोई ऐसा मौक़ा बताइए जब आपने किसी को अपनी राय बदलने के लिए राज़ी किया।)",
        ],
      ],
    },

    { t: "h2", text: "जवाब कैसे दें: STAR" },
    {
      t: "p",
      text: "जवाब का आम ढाँचा STAR है: situation, task, action, result, यानी स्थिति, काम, आपका क़दम, नतीजा। DDI का कहना है कि उसने यह फ़ॉर्मैट 1974 में अपने Targeted Selection इंटरव्यू सिस्टम के साथ शुरू किया।[^3] Situation और task छोटे रखें और जवाब का ज़्यादातर हिस्सा इस पर दें कि आपने क्या किया। एक गाइड के मुताबिक action आपके बोलने के समय का 60% तक ले सकता है।[^4] पूरा तरीका, एक template के साथ, [STAR method गाइड](/guides/star-method) में है।",
    },

    { t: "h2", text: "Sample answers (सैंपल जवाब)" },
    {
      t: "h3",
      text: "Tell me about a time you disagreed with your manager (कोई ऐसा मौक़ा बताइए जब आप अपने मैनेजर से असहमत थे)",
    },
    {
      t: "answer",
      text: `"My manager wanted to launch a pricing page on a Friday before a holiday week. I was the only engineer who would be on call, and I thought the risk was too high. I wrote up what could break and how long each fix would take, and asked for fifteen minutes to walk through it. We agreed to launch on the Tuesday with a feature flag. Two bugs came up that day, and both were fixed within the hour because the team was in the office."\n\n(मेरे मैनेजर एक pricing page को छुट्टियों वाले हफ़्ते से ठीक पहले के शुक्रवार को लॉन्च करना चाहते थे। On call रहने वाला अकेला इंजीनियर मैं था, और मुझे जोखिम बहुत ज़्यादा लगा। मैंने लिखा कि क्या-क्या टूट सकता है और हर फ़िक्स में कितना समय लगेगा, और यह समझाने के लिए पंद्रह मिनट माँगे। हम मंगलवार को feature flag के साथ लॉन्च करने पर राज़ी हुए। उस दिन दो बग आए, और दोनों एक घंटे के अंदर ठीक हो गए क्योंकि टीम ऑफ़िस में थी।)`,
    },
    { t: "h3", text: "Tell me about a time you failed (कोई ऐसा मौक़ा बताइए जब आप नाकाम रहे)" },
    {
      t: "answer",
      text: `"In my first year I estimated a data migration at two weeks without checking the legacy schema. It took six, and it delayed another team's release. I told both managers in week two, as soon as I knew, and we cut the scope so the other team could ship. Since then I spend a day investigating before I give any estimate longer than a week, and I state what I have not checked."\n\n(अपने पहले साल में मैंने legacy schema देखे बिना एक data migration का अनुमान दो हफ़्ते बताया। उसमें छह हफ़्ते लगे, और इससे दूसरी टीम की रिलीज़ में देरी हुई। दूसरे हफ़्ते में, जैसे ही मुझे पता चला, मैंने दोनों मैनेजरों को बता दिया, और हमने scope घटाया ताकि दूसरी टीम शिप कर सके। तब से एक हफ़्ते से लंबा कोई भी अनुमान देने से पहले मैं एक दिन जाँच-पड़ताल में लगाता हूँ, और बता देता हूँ कि मैंने क्या नहीं जाँचा है।)`,
    },
    {
      t: "h3",
      text: "Describe a time you led without authority (कोई ऐसा मौक़ा बताइए जब आपने बिना अधिकार के लीड किया)",
    },
    {
      t: "answer",
      text: `"Our on-call handovers were verbal, and incidents kept getting dropped between shifts. I had no say over the other teams' processes. I wrote a one-page handover template, used it myself for a month, and shared the two incidents it had caught. Three other teams adopted it within the quarter, and dropped incidents went from about four a month to one."\n\n(हमारे on-call handover ज़बानी होते थे, और शिफ़्ट बदलते समय incidents छूटते रहते थे। दूसरी टीमों के process पर मेरा कोई अधिकार नहीं था। मैंने एक पेज का handover template लिखा, एक महीने तक उसे ख़ुद इस्तेमाल किया, और वे दो incidents शेयर किए जो उससे पकड़ में आए थे। उसी तिमाही में तीन और टीमों ने उसे अपना लिया, और छूटने वाले incidents महीने में क़रीब चार से घटकर एक रह गए।)`,
    },
    {
      t: "h3",
      text: "Tell me about a time you worked under pressure (कोई ऐसा मौक़ा बताइए जब आपने प्रेशर में काम किया)",
    },
    {
      t: "answer",
      text: `"A client moved a demo forward by a week while two of our five people were on leave. I listed every remaining task, marked the four the demo could not run without, and told the client which three features would be shown as mock-ups. We delivered those four working, the demo went ahead, and the client signed the next phase."\n\n(एक क्लाइंट ने demo एक हफ़्ता पहले कर दिया, जबकि हमारे पाँच में से दो लोग छुट्टी पर थे। मैंने बचे हुए सारे काम लिस्ट किए, उन चार पर निशान लगाया जिनके बिना demo नहीं चल सकता था, और क्लाइंट को बताया कि कौन से तीन फ़ीचर mock-up के रूप में दिखाए जाएँगे। हमने वे चारों चलती हालत में दिए, demo हुआ, और क्लाइंट ने अगला phase साइन किया।)`,
    },
    {
      t: "p",
      text: "ये ढाँचा दिखाने के लिए उदाहरण हैं। आपके जवाबों में आपकी अपनी घटनाएँ और संख्याएँ होनी चाहिए।",
    },

    { t: "h2", text: "वे फ़ॉलो-अप जो behavioral जवाब को परखते हैं" },
    {
      t: "p",
      text: "तैयार की हुई कहानी सुनाना आसान है। इंटरव्यूअर उसे probing questions (कुरेदने वाले सवाल) से जाँचते हैं, जिन्हें structured interview की रिसर्च का मुख्य रिव्यू एक अलग विषय के रूप में देखता है।[^5] इनमें से कुछ की उम्मीद रखें:",
    },
    {
      t: "ul",
      items: [
        "What was your part, separate from the team's? (टीम के काम से अलग, आपका अपना हिस्सा क्या था?)",
        "What did you consider and reject? (आपने किन विकल्पों पर सोचा और उन्हें छोड़ दिया?)",
        "How did you know it worked? (आपको कैसे पता चला कि यह काम कर गया?)",
        "What would you do differently? (आप क्या अलग करेंगे?)",
        "What did the other person think of the outcome? (दूसरे व्यक्ति ने नतीजे के बारे में क्या सोचा?)",
      ],
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "We had a conflict about the design, but we talked it through and found a compromise.\n\n(Design को लेकर हमारे बीच टकराव था, लेकिन हमने बात करके बीच का रास्ता निकाल लिया।)",
        },
        {
          who: "i",
          text: "What exactly did you say to them?\n\n(आपने उनसे ठीक-ठीक क्या कहा?)",
        },
      ],
      caption: `"We talked it through" (हमने बात कर ली) में action छिप जाता है। बताएँ कि आपने क्या कहा या किया।`,
    },

    { t: "h2", text: "तैयारी कैसे करें" },
    {
      t: "ol",
      items: [
        "पिछले तीन साल की छह कहानियाँ लिखें: एक टकराव, एक नाकामी, एक कामयाबी, एक मौक़ा जब आपने लीड किया, एक प्रेशर वाला मौक़ा, और एक मौक़ा जब आपने कुछ सीखा।",
        "हर कहानी के साथ वह संख्या नोट करें जो नतीजा दिखाती है।",
        "कहानियों को ऊपर की आठ skills से जोड़ें। छह अच्छी कहानियों से 30 में से ज़्यादातर सवाल कवर हो जाते हैं।",
        "हर कहानी को दो मिनट से कम में बोलकर कहें। [वॉइस मॉक इंटरव्यू](/voice-mock-interview) ये सवाल पूछेगा और फ़ॉलो-अप भी करेगा।",
      ],
    },
    {
      t: "p",
      text: "HR राउंड के ख़ास सवालों के लिए [HR interview questions](/guides/hr-interview-questions) देखें।",
    },

    { t: "h2", text: "सवाल" },
    {
      t: "faq",
      items: [
        {
          q: "Behavioral interview questions क्या होते हैं?",
          a: `ऐसे सवाल जो पूछते हैं कि अतीत की किसी ख़ास स्थिति में आपने क्या किया। ये आम तौर पर "tell me about a time" (कोई ऐसा मौक़ा बताइए) या "describe a situation where" (ऐसी कोई स्थिति बताइए जब) से शुरू होते हैं।`,
        },
        {
          q: "Behavioral जवाब कितना लंबा होना चाहिए?",
          a: "एक से दो मिनट। इससे लंबा हुआ तो इंटरव्यूअर बात का सिरा खो देता है, और फ़ॉलो-अप सवालों के लिए जगह नहीं बचती।",
        },
        {
          q: "अगर मेरे पास कोई वर्क एक्सपीरियंस नहीं है तो?",
          a: "कॉलेज प्रोजेक्ट, इंटर्नशिप, volunteering या पार्ट-टाइम काम इस्तेमाल करें। इंटरव्यूअर यह देख रहा है कि आपने क्या किया, और ग्रुप प्रोजेक्ट में भी टकराव, डेडलाइन और नाकामी होती है।",
        },
        {
          q: "क्या मैं एक ही कहानी एक से ज़्यादा सवालों में इस्तेमाल कर सकता हूँ?",
          a: "हाँ, अलग-अलग इंटरव्यू में। एक ही इंटरव्यू में हर बार अलग कहानी लें, ताकि इंटरव्यूअर आपका ज़्यादा अनुभव देख सके।",
        },
        {
          q: "क्या किसी असली नाकामी के बारे में बताना ठीक है?",
          a: "हाँ, और इसकी उम्मीद भी की जाती है। ऐसी नाकामी चुनें जिसकी वजह आप थे, नुक़सान सीमित था, और उसके बाद आपने कुछ बदला।",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Taylor और Small (2002), Journal of Occupational and Organizational Psychology 75",
      title:
        "Asking applicants what they would do versus what they did do: a meta-analytic comparison of situational and past behaviour employment interview questions",
      url: "https://doi.org/10.1348/096317902320369712",
      note: "Peer-reviewed मेटा-एनालिसिस।",
    },
    {
      by: "Sackett, Zhang, Berry और Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "Peer-reviewed मेटा-एनालिसिस।",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "यह तरीका कहाँ से आया, इस पर कंपनी का अपना बयान।",
    },
    {
      by: "Built In",
      title: "How to use the STAR interview method to land a job",
      url: "https://builtin.com/articles/star-method",
    },
    {
      by: "Levashina, Hartwell, Morgeson और Campion (2014), Personnel Psychology 67",
      title:
        "The structured employment interview: narrative and quantitative review of the research literature",
      url: "https://doi.org/10.1111/peps.12052",
      note: "Peer-reviewed रिव्यू।",
    },
  ],
};

export default page;
