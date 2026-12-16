import type { PageContent } from "../types";

const HEAD = ["सवाल", "यह क्या जाँचता है", "संभावित फ़ॉलो-अप"];

const page: PageContent = {
  title: "Mock Interview Questions और Answers: प्रैक्टिस के लिए",
  description:
    "पाँच ग्रुप में 20 mock interview questions, हर सवाल क्या जाँचता है, कौन सा फ़ॉलो-अप आ सकता है, और sample answers। साथ में 30 मिनट का प्रैक्टिस प्लान।",
  h1: "Mock interview questions और answers",
  lead: "यहाँ पाँच ग्रुप में 20 मॉक इंटरव्यू सवाल हैं। हर सवाल के साथ लिखा है कि वह क्या जाँचता है और उसके बाद कौन सा फ़ॉलो-अप सवाल आ सकता है, साथ में सैंपल जवाब और इन्हें बोलकर प्रैक्टिस करने का 30 मिनट का प्लान।",
  closing: "ये सवाल बोलकर पुछवाइए, ऐसे फ़ॉलो-अप के साथ जो आपकी कही बात पर निर्भर करते हैं।",
  blocks: [
    { t: "h2", text: "तय लिस्ट की प्रैक्टिस क्यों काम की है" },
    {
      t: "p",
      text: "इंटरव्यू का अंदाज़ा लगाना उतना मुश्किल नहीं है जितना लगता है। 2022 के एक मेटा-एनालिसिस ने structured interview को, जिसमें हर कैंडिडेट से वही सवाल पूछे जाते हैं, सिलेक्शन के आम तरीकों में जॉब परफ़ॉर्मेंस का सबसे मज़बूत संकेतक माना।[^1] इसलिए कई एम्प्लॉयर एक तय लिस्ट से काम करते हैं, और वही सवाल बार-बार सामने आते हैं।",
    },
    {
      t: "p",
      text: "जिसका अंदाज़ा आप नहीं लगा सकते, वह फ़ॉलो-अप है। Structured interview की रिसर्च का मुख्य रिव्यू कुरेदने वाले और फ़ॉलो-अप सवालों को अपने आप में एक अलग विषय मानता है।[^4] नीचे हर सवाल के साथ एक संभावित फ़ॉलो-अप दिया है।",
    },

    { t: "h2", text: "शुरुआती सवाल" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Tell me about yourself (अपने बारे में बताइए)",
          "आप सार बता पाते हैं और काम की बात पर टिके रहते हैं या नहीं",
          "Which of those are you proudest of? (इनमें से किस पर आपको सबसे ज़्यादा गर्व है?)",
        ],
        [
          "Walk me through your resume (अपना रिज़्यूमे समझाइए)",
          "आपका सफ़र एक कहानी की तरह समझ आता है या नहीं",
          "Why did you leave that role? (आपने वह रोल क्यों छोड़ा?)",
        ],
        [
          "Why are you looking for a new job? (आप नई जॉब क्यों ढूँढ रहे हैं?)",
          "आपकी वजहें, और आप एम्प्लॉयर के बारे में कैसे बोलते हैं",
          "What would have made you stay? (किस चीज़ से आप वहीं रुक जाते?)",
        ],
        [
          "What do you know about us? (आप हमारे बारे में क्या जानते हैं?)",
          "आपने तैयारी की या नहीं",
          "What would you change about our product? (हमारे प्रोडक्ट में आप क्या बदलेंगे?)",
        ],
      ],
    },

    { t: "h2", text: "मोटिवेशन और फ़िट" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Why do you want this role? (आप यह रोल क्यों चाहते हैं?)",
          "आप जॉब को समझते हैं या नहीं",
          "Which part of it will be hardest for you? (इसका कौन सा हिस्सा आपके लिए सबसे मुश्किल होगा?)",
        ],
        [
          "Why should we hire you? (हम आपको क्यों हायर करें?)",
          "आप अपने अनुभव को उनकी ज़रूरत से जोड़ पाते हैं या नहीं",
          "What would the other candidates say? (दूसरे कैंडिडेट क्या कहेंगे?)",
        ],
        [
          "What are your strengths? (आपकी ख़ूबियाँ क्या हैं?)",
          "ख़ुद की समझ, सबूत के साथ",
          "Give me an example from this year (इस साल का एक उदाहरण दीजिए)",
        ],
        [
          "What is your biggest weakness? (आपकी सबसे बड़ी कमज़ोरी क्या है?)",
          "ईमानदारी, और आप फ़ीडबैक पर काम करते हैं या नहीं",
          "When did it last cause a problem? (पिछली बार इससे दिक़्क़त कब हुई?)",
        ],
      ],
    },

    { t: "h2", text: "Behavioural questions (बर्ताव से जुड़े सवाल)" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Tell me about a time you disagreed with a colleague (कोई ऐसा मौक़ा बताइए जब आप किसी सहकर्मी से असहमत थे)",
          "आप टकराव कैसे सँभालते हैं",
          "What did they think of the outcome? (नतीजे के बारे में उनकी क्या राय थी?)",
        ],
        [
          "Describe a time you failed (कोई ऐसा मौक़ा बताइए जब आप नाकाम हुए)",
          "ज़िम्मेदारी लेना और सीखना",
          "What would you do differently? (आप क्या अलग करेंगे?)",
        ],
        [
          "Tell me about a time you led without authority (कोई ऐसा मौक़ा बताइए जब आपने बिना पद के लीड किया)",
          "दूसरों पर असर",
          "Who resisted, and why? (किसने विरोध किया, और क्यों?)",
        ],
        [
          "Describe a decision you made with incomplete information (कोई ऐसा फ़ैसला बताइए जो आपने अधूरी जानकारी में लिया)",
          "अनिश्चितता में परख",
          "How did you know it was the right call? (आपको कैसे पता चला कि फ़ैसला सही था?)",
        ],
      ],
    },

    { t: "h2", text: "आपके काम के बारे में सवाल" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Explain a project on your resume (अपने रिज़्यूमे का कोई प्रोजेक्ट समझाइए)",
          "समझ की गहराई",
          "What was your part, separate from the team's? (टीम के काम से अलग, आपका हिस्सा क्या था?)",
        ],
        [
          "What was the hardest problem you solved? (आपने सबसे मुश्किल कौन सी समस्या सुलझाई?)",
          "आप कैसे सोचते हैं",
          "What else did you try first? (उससे पहले आपने और क्या आज़माया?)",
        ],
        [
          "How did you measure success? (आपने सफलता कैसे मापी?)",
          "आप संख्याओं के हिसाब से काम करते हैं या नहीं",
          "How was that number collected? (वह संख्या कैसे जुटाई गई?)",
        ],
        [
          "What would you do in your first 90 days? (पहले 90 दिनों में आप क्या करेंगे?)",
          "आप प्लान कैसे बनाते हैं",
          "What if that takes twice as long? (अगर उसमें दुगना समय लगे तो?)",
        ],
      ],
    },

    { t: "h2", text: "आख़िरी सवाल" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Where do you see yourself in five years? (पाँच साल बाद आप ख़ुद को कहाँ देखते हैं?)",
          "ऐसी महत्वाकांक्षा जो रोल से मेल खाती हो",
          "What if that path is not available here? (अगर वह रास्ता यहाँ न हो तो?)",
        ],
        [
          "What are your salary expectations? (आपकी सैलरी की उम्मीद क्या है?)",
          "बजट से मेल",
          "How did you arrive at that figure? (आप इस आँकड़े तक कैसे पहुँचे?)",
        ],
        [
          "When can you join? (आप कब जॉइन कर सकते हैं?)",
          "Notice period और दूसरे ऑफ़र",
          "Can that be shortened? (क्या इसे कम किया जा सकता है?)",
        ],
        [
          "Do you have any questions for us? (क्या आपको हमसे कुछ पूछना है?)",
          "दिलचस्पी, और आपको किस बात की परवाह है",
          "कोई नहीं। यहाँ बातचीत आपको आगे बढ़ानी है।",
        ],
      ],
    },
    {
      t: "p",
      text: `इनमें से तीन वही सवाल हैं जिनसे कैंडिडेट सबसे ज़्यादा डरते हैं। क़रीब 6,000 जॉब सीकर्स के Totaljobs सर्वे में सबसे ऊपर के तीन थे "why should I hire you?", "tell me about yourself" और "what is your biggest weakness?"[^2] अपनी प्रैक्टिस इन्हीं से शुरू करें।`,
    },

    { t: "h2", text: "Sample answers (सैंपल जवाब)" },

    { t: "h3", text: "Why should we hire you?" },
    {
      t: "answer",
      text: `"You need someone who can take over the reporting pipeline without a long handover. I built and ran the same kind of pipeline at my current company for two years, moving it from weekly manual exports to a daily automated job, and I have already worked with the warehouse you use."\n\n(आपको ऐसा व्यक्ति चाहिए जो लंबे handover के बिना reporting pipeline सँभाल ले। अपनी मौजूदा कंपनी में मैंने इसी तरह की pipeline बनाई और दो साल चलाई, और उसे हर हफ़्ते के manual export से रोज़ के automated job पर ले गया। जो warehouse आप इस्तेमाल करते हैं, उस पर मैं पहले काम कर चुका हूँ।)`,
    },

    { t: "h3", text: "Describe a time you failed" },
    {
      t: "answer",
      text: `"Last year I launched an email campaign to 40,000 customers with a broken discount code. I had tested the email but not the checkout. We fixed it within two hours and honoured the discount manually for 300 orders. Since then nothing I send goes out until someone else has completed a purchase with it."\n\n(पिछले साल मैंने 40,000 कस्टमर को एक ईमेल कैंपेन भेजा जिसका discount code काम नहीं कर रहा था। मैंने ईमेल टेस्ट किया था, लेकिन checkout नहीं। हमने दो घंटे के अंदर इसे ठीक किया और 300 ऑर्डर पर डिस्काउंट मैन्युअली दिया। तब से मेरी भेजी कोई भी चीज़ तब तक बाहर नहीं जाती जब तक कोई और उससे पूरी ख़रीदारी करके न देख ले।)`,
    },
    {
      t: "p",
      text: "यह जवाब STAR पर चलता है: situation, task, action, result यानी स्थिति, काम, आपका क़दम, नतीजा। DDI का कहना है कि उसने यह फ़ॉर्मैट 1974 में शुरू किया।[^3] लोग जो हिस्सा छोड़ देते हैं वह result है, इसलिए बताएँ कि उसके बाद क्या बदला।",
    },

    { t: "h3", text: "What is your biggest weakness?" },
    {
      t: "answer",
      text: `"I tend to go quiet in large meetings and send my thoughts afterwards, by which time the decision is made. I now prepare one point before every meeting and make it in the first ten minutes."\n\n(बड़ी मीटिंग में मैं अक्सर चुप रह जाता हूँ और अपनी बात बाद में भेजता हूँ, और तब तक फ़ैसला हो चुका होता है। अब मैं हर मीटिंग से पहले एक पॉइंट तैयार करता हूँ और उसे पहले दस मिनट में कह देता हूँ।)`,
    },
    {
      t: "p",
      text: `लंबी गाइड: ["tell me about yourself" का जवाब कैसे दें](/guides/tell-me-about-yourself) और [HR interview questions](/guides/hr-interview-questions)।`,
    },

    { t: "h2", text: "30 मिनट का प्रैक्टिस प्लान" },
    {
      t: "ol",
      items: [
        "पाँच मिनट। हर ग्रुप से एक सवाल चुनें और हर एक के लिए तीन बुलेट लिखें।",
        "पंद्रह मिनट। किसी से कहें कि वह पाँचों सवाल बोलकर पूछे, हर एक के साथ एक फ़ॉलो-अप। इसे रिकॉर्ड करें।",
        "पाँच मिनट। सिर्फ़ अपना सबसे कमज़ोर जवाब दोबारा सुनें।",
        "पाँच मिनट। उस सवाल का जवाब फिर से दें।",
      ],
    },
    {
      t: "p",
      text: "अपनी सबसे मज़बूत बातें शुरू में रखें। 691 असली इंटरव्यू की एक स्टडी में, इंटरव्यूअर के अपने बताने के मुताबिक़, क़रीब 60% फ़ैसले पहले पंद्रह मिनट के अंदर हो चुके थे।[^5]",
    },
    {
      t: "p",
      text: "अगर सवाल पूछने के लिए कोई ख़ाली नहीं है, तो [वॉइस मॉक इंटरव्यू](/voice-mock-interview) यह काम करता है और आपकी कही बात लिखकर देता है। यह सब आपके लिए नया है? पढ़ें [mock interview क्या है](/guides/what-is-a-mock-interview)।",
    },

    { t: "h2", text: "सवाल" },
    {
      t: "faq",
      items: [
        {
          q: "एक मॉक इंटरव्यू में कितने सवाल होने चाहिए?",
          a: "एक बैठक के लिए पाँच से सात काफ़ी हैं। फ़ॉलो-अप के साथ इसमें 15 से 25 मिनट लगते हैं, और सबसे कमज़ोर जवाब दोबारा देने की ताक़त बची रहती है।",
        },
        {
          q: "क्या मुझे अपने जवाब लिख लेने चाहिए?",
          a: "हर जवाब के लिए तीन बुलेट पॉइंट लिखें, उससे ज़्यादा नहीं। पूरी स्क्रिप्ट से लोग रटे हुए लगते हैं, और फ़ॉलो-अप सवाल वैसे भी आपको स्क्रिप्ट से बाहर ले जाएगा।",
        },
        {
          q: "अपने ख़ास रोल के लिए सवाल कहाँ से लाऊँ?",
          a: `जॉब डिस्क्रिप्शन से। हर ज़रूरत को एक सवाल में बदलें: "experience with stakeholder management" (stakeholder management का अनुभव) बन जाता है "tell me about a time you managed a difficult stakeholder" (कोई ऐसा मौक़ा बताइए जब आपने किसी मुश्किल stakeholder को सँभाला)।`,
        },
        {
          q: "सवाल कौन पूछे?",
          a: "कोई भी, जो फ़ॉलो-अप पूछे। दोस्त, मेंटर या AI इंटरव्यूअर, तीनों चलते हैं। ख़ुद को लिस्ट पढ़कर सुनाना काम नहीं करता, क्योंकि कोई आपके जवाब पर सवाल नहीं उठाता।",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Sackett, Zhang, Berry और Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "Peer-reviewed मेटा-एनालिसिस।",
    },
    {
      by: "World Economic Forum (2017)",
      title: "The 3 interview questions job seekers are most scared of being asked",
      url: "https://www.weforum.org/stories/jobs-and-the-future-of-work/the-3-interview-questions-job-seekers-are-most-scared-of-being-asked/",
      note: "क़रीब 6,000 जॉब सीकर्स के Totaljobs सर्वे की रिपोर्ट।",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "यह तरीका कहाँ से आया, इस पर कंपनी का अपना बयान।",
    },
    {
      by: "Levashina, Hartwell, Morgeson और Campion (2014), Personnel Psychology 67",
      title:
        "The structured employment interview: narrative and quantitative review of the research literature",
      url: "https://doi.org/10.1111/peps.12052",
      note: "Peer-reviewed रिव्यू। कुरेदने वाले और फ़ॉलो-अप सवालों को कवर करता है।",
    },
    {
      by: "Frieder, Van Iddekinge और Raymark (2016), Journal of Occupational and Organizational Psychology 89",
      title: "How quickly do interviewers reach decisions?",
      url: "https://doi.org/10.1111/joop.12118",
      note: "Peer-reviewed।",
    },
  ],
};

export default page;
