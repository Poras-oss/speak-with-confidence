import type { PageContent } from "../types";

const page: PageContent = {
  title: "HR Interview Questions और Answers: Freshers, Experienced",
  description:
    "12 आम HR interview questions, हर सवाल से इंटरव्यूअर क्या जाँचता है, और एक sample answer हिंदी मतलब के साथ। Salary, notice period और career gap भी शामिल हैं।",
  h1: "HR interview questions और answers हिंदी में",
  lead: "HR राउंड में आपकी मोटिवेशन, बर्ताव, सैलरी और जॉइनिंग की शर्तें जाँची जाती हैं। यहाँ 12 ऐसे सवाल हैं जो आपसे पूछे जा सकते हैं, हर सवाल से इंटरव्यूअर क्या जाँचता है, और एक सैंपल जवाब जिसे आप अपने हिसाब से बदल सकते हैं।",
  closing:
    "जो HR सवाल आपको सबसे मुश्किल लगते हैं, उन्हें चुनें और बोलकर जवाब दें। जवाब गोलमोल हो तो इंटरव्यूअर फ़ॉलो-अप पूछता है।",
  blocks: [
    { t: "h2", text: "सवालों का अंदाज़ा लगाना इतना आसान क्यों है" },
    {
      t: "p",
      text: "कई HR टीमें जान-बूझकर हर कैंडिडेट से एक ही सवाल पूछती हैं। Journal of Applied Psychology में 2022 के एक मेटा-एनालिसिस ने structured interview को, जिसमें हर कैंडिडेट को वही सवाल मिलते हैं और उन्हें एक ही तरीके से स्कोर किया जाता है, हायरिंग के आम तरीकों में जॉब परफ़ॉर्मेंस का सबसे मज़बूत संकेतक माना।[^1][^2] यह बात आपके फ़ायदे की है, क्योंकि आप एक जानी-पहचानी लिस्ट की तैयारी कर सकते हैं।",
    },
    {
      t: "p",
      text: `नीचे के तीन सवाल वही हैं जिनसे कैंडिडेट सबसे ज़्यादा डरते हैं। क़रीब 6,000 जॉब सीकर्स के Totaljobs सर्वे में "why should I hire you?" (मैं आपको क्यों हायर करूँ?), "tell me about yourself" (अपने बारे में बताइए) और "what is your biggest weakness?" (आपकी सबसे बड़ी कमज़ोरी क्या है?) सबसे ऊपर रहे।[^3]`,
    },

    { t: "h2", text: "आपके बारे में सवाल" },
    { t: "h3", text: "Tell me about yourself (अपने बारे में बताइए)" },
    {
      t: "p",
      text: "HR क्या जाँचता है: आप एक मिनट में अपना सार बता पाते हैं या नहीं, और बात जॉब पर टिकी रहती है या नहीं। Present, past, future यानी वर्तमान, अतीत, भविष्य, 60 से 90 सेकंड में।",
    },
    {
      t: "answer",
      text: `"I'm a final-year commerce student at Christ University. I spent last summer interning in accounts payable at a retail company, where I reconciled about 200 vendor invoices a week. I'm applying here because I want to start in a finance team that trains analysts on live accounts."\n\n(मैं Christ University में कॉमर्स के फ़ाइनल ईयर का स्टूडेंट हूँ। पिछली गर्मियों में मैंने एक रिटेल कंपनी के accounts payable में इंटर्नशिप की, जहाँ मैं हर हफ़्ते क़रीब 200 vendor invoices का मिलान करता था। मैं यहाँ इसलिए अप्लाई कर रहा हूँ कि मैं ऐसी फ़ाइनेंस टीम से शुरुआत करना चाहता हूँ जो analysts को live accounts पर ट्रेन करती है।)`,
    },
    { t: "h3", text: "What are your strengths? (आपकी ख़ूबियाँ क्या हैं?)" },
    {
      t: "p",
      text: "HR क्या जाँचता है: आपको पता है या नहीं कि आप किस चीज़ में अच्छे हैं, और आप उसे साबित कर सकते हैं या नहीं। एक या दो ऐसी ख़ूबियाँ बताएँ जो जॉब के लिए ज़रूरी हैं, हर एक के साथ एक उदाहरण।",
    },
    {
      t: "answer",
      text: `"I'm careful with detail. In my internship I found a duplicate payment of ₹1.8 lakh that had passed two earlier checks, because I matched invoice numbers against the bank file instead of the summary sheet."\n\n(मैं बारीकियों पर ध्यान देता हूँ। इंटर्नशिप में मुझे ₹1.8 लाख का एक डुप्लिकेट पेमेंट मिला, जो पहले की दो जाँचों से निकल चुका था, क्योंकि मैंने invoice नंबरों का मिलान summary sheet के बजाय bank file से किया।)`,
    },
    { t: "h3", text: "What is your biggest weakness? (आपकी सबसे बड़ी कमज़ोरी क्या है?)" },
    {
      t: "p",
      text: "HR क्या जाँचता है: आप ख़ुद को कितना समझते हैं, और फ़ीडबैक पर काम करते हैं या नहीं। कोई असली कमज़ोरी चुनें जो जॉब के लिए सबसे ज़रूरी चीज़ न हो, और बताएँ कि आप उस पर क्या कर रहे हैं।",
    },
    {
      t: "answer",
      text: `"I used to take on tasks without asking how urgent they were, and then miss the ones that mattered. I now ask for a deadline every time and keep a single list ordered by date."\n\n(पहले मैं यह पूछे बिना काम ले लेता था कि वह कितना अर्जेंट है, और फिर ज़रूरी काम छूट जाते थे। अब मैं हर बार डेडलाइन पूछता हूँ और तारीख़ के क्रम में एक ही लिस्ट रखता हूँ।)`,
    },
    {
      t: "p",
      text: `इनमें से पहले सवाल पर एक लंबी गाइड है: ["tell me about yourself" का जवाब कैसे दें](/guides/tell-me-about-yourself)।`,
    },

    { t: "h2", text: "मोटिवेशन के सवाल" },
    { t: "h3", text: "Why do you want to work here? (आप यहाँ काम क्यों करना चाहते हैं?)" },
    {
      t: "p",
      text: "HR क्या जाँचता है: आपने कंपनी के बारे में पढ़ा है या आप हर जगह अप्लाई कर रहे हैं। कंपनी के बारे में एक ख़ास तथ्य बताएँ और उसे उससे जोड़ें जो आप करना चाहते हैं।",
    },
    {
      t: "answer",
      text: `"You moved your support team to regional languages last year. I speak Kannada and Hindi, and I'd like to work somewhere that treats that as part of the job."\n\n(पिछले साल आपने अपनी सपोर्ट टीम को क्षेत्रीय भाषाओं में शिफ़्ट किया। मैं कन्नड़ और हिंदी बोलता हूँ, और ऐसी जगह काम करना चाहूँगा जहाँ इसे काम का हिस्सा माना जाता है।)`,
    },
    { t: "h3", text: "Why should we hire you? (हम आपको क्यों हायर करें?)" },
    {
      t: "p",
      text: "HR क्या जाँचता है: आप अपने अनुभव को उनकी ज़रूरत से जोड़ पाते हैं या नहीं। पहले बताएँ कि रोल को क्या चाहिए, फिर उसके सबसे क़रीब का अपना काम।",
    },
    {
      t: "answer",
      text: `"The role needs someone who can handle a high volume of customer calls without losing accuracy. I handled about 60 calls a day in my last job with a quality score above 95% for six months."\n\n(इस रोल को ऐसा व्यक्ति चाहिए जो बड़ी संख्या में कस्टमर कॉल सँभाल सके और ग़लतियाँ न बढ़ें। अपनी पिछली जॉब में मैंने छह महीने तक रोज़ क़रीब 60 कॉल सँभालीं और quality score 95% से ऊपर रहा।)`,
    },
    {
      t: "h3",
      text: "Where do you see yourself in five years? (पाँच साल बाद आप ख़ुद को कहाँ देखते हैं?)",
    },
    {
      t: "p",
      text: "HR क्या जाँचता है: आप इस तरह के काम में टिकने और आगे बढ़ने का इरादा रखते हैं या नहीं। वे स्किल और ज़िम्मेदारी बताएँ जो आप चाहते हैं, कोई ऐसा पद बताए बिना जिसका आप वादा नहीं कर सकते।",
    },
    {
      t: "answer",
      text: `"I'd like to be leading a small team in this function, having first become the person others come to for the difficult cases."\n\n(मैं इस फ़ंक्शन में एक छोटी टीम लीड करना चाहूँगा, और उससे पहले वह व्यक्ति बनना चाहूँगा जिसके पास लोग मुश्किल केस लेकर आते हैं।)`,
    },

    { t: "h2", text: "Behavioural questions (बर्ताव से जुड़े सवाल)" },
    {
      t: "h3",
      text: "Tell me about a time you disagreed with a colleague (कोई ऐसा मौक़ा बताइए जब आप किसी सहकर्मी से असहमत थे)",
    },
    {
      t: "p",
      text: "HR क्या जाँचता है: जब काम के किसी रिश्ते में तनाव हो, तब आप कैसा बर्ताव करते हैं। Situation, task, action, result यानी स्थिति, काम, आपका क़दम, नतीजा। ज़्यादातर समय इस पर दें कि आपने क्या किया।",
    },
    {
      t: "answer",
      text: `"A teammate and I disagreed on whether to delay a release for a bug. I wrote down the cost of each option, we took both to our lead, and we shipped with the fix two days late. We still work together."\n\n(मेरे एक टीममेट और मेरी राय इस पर अलग थी कि एक बग के लिए रिलीज़ टालनी चाहिए या नहीं। मैंने दोनों विकल्पों की क़ीमत लिखी, हम दोनों विकल्प अपने लीड के पास ले गए, और हमने फ़िक्स के साथ दो दिन देर से शिप किया। हम आज भी साथ काम करते हैं।)`,
    },
    { t: "h3", text: "Describe a failure (अपनी कोई नाकामी बताइए)" },
    {
      t: "p",
      text: "HR क्या जाँचता है: आप ज़िम्मेदारी लेते हैं और उससे सीखते हैं या नहीं। कोई असली नाकामी चुनें जिसकी वजह साफ़ हो, और अंत में बताएँ कि आपने क्या बदला।",
    },
    {
      t: "answer",
      text: `"I missed a client deadline because I had not confirmed a dependency with another team. Since then I ask for written confirmation of every dependency in the first week."\n\n(मुझसे एक क्लाइंट डेडलाइन छूट गई, क्योंकि मैंने दूसरी टीम के साथ एक dependency कन्फ़र्म नहीं की थी। तब से मैं पहले हफ़्ते में ही हर dependency का लिखित कन्फ़र्मेशन माँगता हूँ।)`,
    },
    { t: "h3", text: "How do you handle pressure? (आप प्रेशर कैसे सँभालते हैं?)" },
    {
      t: "p",
      text: "HR क्या जाँचता है: आपका तरीका, क्योंकि हर कोई कहता है कि वह प्रेशर अच्छे से सँभाल लेता है। बताएँ कि काम का ढेर लग जाने पर आप पहले घंटे में क्या करते हैं।",
    },
    {
      t: "answer",
      text: `"I list everything, mark what is due today, and tell my manager early if two things cannot both be done. During quarter close I did that daily and we filed on time."\n\n(मैं सब कुछ लिस्ट करता हूँ, जो आज देना है उस पर निशान लगाता हूँ, और अगर दो काम साथ में नहीं हो सकते तो अपने मैनेजर को जल्दी बता देता हूँ। Quarter close के दौरान मैंने यह रोज़ किया और हमने समय पर फ़ाइल किया।)`,
    },
    {
      t: "p",
      text: `जो सवाल "tell me about a time" (कोई ऐसा मौक़ा बताइए) से शुरू होते हैं, वे behavioural questions हैं। इनके पीछे सोच यह है कि आपने पहले जो किया, उससे पता चलता है कि आप आगे क्या करेंगे। जवाब देने का आम तरीका STAR है: situation, task, action, result। DDI का कहना है कि उसने यह फ़ॉर्मैट 1974 में अपने Targeted Selection इंटरव्यू सिस्टम के हिस्से के रूप में शुरू किया।[^4]`,
    },

    { t: "h2", text: "सैलरी और जॉइनिंग के सवाल" },
    {
      t: "h3",
      text: "What are your salary expectations? (आपकी सैलरी की उम्मीद क्या है?)",
    },
    {
      t: "p",
      text: "HR क्या जाँचता है: आपकी संख्या उनके बजट में आती है या नहीं। रोल और शहर के मार्केट रेट के आधार पर एक रेंज बताएँ। भारत में यह भी बताएँ कि आप fixed pay की बात कर रहे हैं या कुल CTC की।",
    },
    {
      t: "answer",
      text: `"Based on what I've seen for this role in Bengaluru, I'm looking at ₹9 to 11 lakh fixed. I'm open to discussing how the total package is structured."\n\n(बेंगलुरु में इस रोल के लिए मैंने जो देखा है, उसके आधार पर मैं ₹9 से 11 लाख fixed की उम्मीद कर रहा हूँ। कुल पैकेज का स्ट्रक्चर कैसा होगा, इस पर बात करने के लिए मैं तैयार हूँ।)`,
    },
    { t: "h3", text: "What is your notice period? (आपका notice period कितना है?)" },
    {
      t: "p",
      text: "HR क्या जाँचता है: आप कितनी जल्दी जॉइन कर सकते हैं। बताएँ कि आपके कॉन्ट्रैक्ट में क्या लिखा है, और क्या इसे छोटा किया जा सकता है या buyout हो सकता है।",
    },
    {
      t: "answer",
      text: `"My notice period is 90 days. My manager has agreed to release me in 60 if the handover is complete."\n\n(मेरा notice period 90 दिन का है। मेरे मैनेजर इस पर राज़ी हैं कि handover पूरा हो जाए तो मुझे 60 दिन में रिलीज़ कर देंगे।)`,
    },
    {
      t: "h3",
      text: "Can you explain this gap in your resume? (क्या आप अपने रिज़्यूमे का यह गैप समझा सकते हैं?)",
    },
    {
      t: "p",
      text: "HR क्या जाँचता है: गैप के पीछे कोई समस्या तो नहीं छिपी। एक वाक्य वजह पर, एक इस पर कि आपने उस दौरान क्या किया, फिर जॉब की बात पर लौट आएँ।",
    },
    {
      t: "answer",
      text: `"I took eight months off to care for a parent. In that time I finished an AWS certification, and I'm now ready to work full time."\n\n(मैंने अपने माता-पिता में से एक की देखभाल के लिए आठ महीने का ब्रेक लिया। उस दौरान मैंने AWS certification पूरा किया, और अब मैं फ़ुल टाइम काम करने के लिए तैयार हूँ।)`,
    },
    {
      t: "p",
      text: "Notice period का सवाल भारत में ज़्यादातर दूसरे मार्केट से ज़्यादा मायने रखता है। TCS ने 2016 में अपने भारत के कर्मचारियों का notice period 90 दिन कर दिया,[^6] और इंडस्ट्री के एक विश्लेषण में लगभग हर तीन में से एक IT रोल में 90 दिन का notice period मिला।[^7] अगर आपका notice period लंबा है, तो शुरू में ही बता दें कि buyout या early release मुमकिन है या नहीं।",
    },

    { t: "h2", text: "एक गोलमोल जवाब और उस पर आने वाला फ़ॉलो-अप" },
    {
      t: "talk",
      lines: [
        { who: "i", text: "What are your strengths?\n\n(आपकी ख़ूबियाँ क्या हैं?)" },
        {
          who: "y",
          text: "I'm a hard worker and a good team player. I always give 100 percent.\n\n(मैं मेहनती हूँ और अच्छा टीम प्लेयर हूँ। मैं हमेशा अपना 100 प्रतिशत देता हूँ।)",
        },
        {
          who: "i",
          text: "Give me one example from the last six months.\n\n(पिछले छह महीनों का एक उदाहरण दीजिए।)",
        },
      ],
      caption:
        "हर ख़ूबी के पीछे एक उदाहरण चाहिए। पहले उदाहरण तैयार करें, दावा अपने आप सँभल जाएगा।",
    },

    { t: "h2", text: "अगर आप fresher हैं" },
    {
      t: "p",
      text: "India Skills Report 2026 ने Wheebox Global Employability Test के आधार पर ग्रैजुएट्स की employability 56.35% बताई।[^5] जब दिखाने के लिए कोई वर्क हिस्ट्री नहीं है, तब HR राउंड में आपके हाथ में यही है कि आप अपने प्रोजेक्ट के बारे में कितना साफ़ बोलते हैं और आपकी उम्मीदें कितनी व्यावहारिक हैं। एक ऐसा प्रोजेक्ट तैयार रखें जिसे आप एक मिनट में समझा सकें, यह बताते हुए कि आपने ख़ुद क्या बनाया।",
    },

    { t: "h2", text: "तैयारी कैसे करें" },
    {
      t: "ol",
      items: [
        "हर behavioural सवाल के लिए एक उदाहरण लिखें। आम तौर पर तीन उदाहरणों से सारे सवाल कवर हो जाते हैं।",
        "कॉल से पहले रोल और शहर के लिए मार्केट की सैलरी रेंज पता करें।",
        "अपने ऑफ़र लेटर में notice period और कोई bond हो तो देख लें।",
        "जवाब बोलकर दोहराएँ। [वॉइस मॉक इंटरव्यू](/voice-mock-interview) ये सवाल पूछेगा और फ़ॉलो-अप भी करेगा।",
      ],
    },

    { t: "h2", text: "सवाल" },
    {
      t: "faq",
      items: [
        {
          q: "HR राउंड टेक्निकल राउंड से कैसे अलग है?",
          a: "टेक्निकल राउंड जाँचता है कि आप काम कर सकते हैं या नहीं। HR राउंड जाँचता है कि आप फ़िट होंगे, टिकेंगे और शर्तें मानेंगे या नहीं। इसमें मोटिवेशन, बर्ताव, सैलरी और जॉइनिंग की तारीख़ आती है।",
        },
        {
          q: "Freshers के लिए क्या बदलता है?",
          a: "आपसे notice period और पिछले एम्प्लॉयर के बजाय कॉलेज प्रोजेक्ट, रीलोकेशन, शिफ़्ट टाइमिंग और किसी service agreement के बारे में पूछा जाएगा। उदाहरण के तौर पर प्रोजेक्ट और इंटर्नशिप इस्तेमाल करें।",
        },
        {
          q: "Experienced कैंडिडेट के लिए क्या बदलता है?",
          a: "इस पर ज़्यादा सवालों की उम्मीद रखें कि आप क्यों छोड़ रहे हैं, आपकी मौजूदा सैलरी क्या है, आपका notice period कितना है और आपने काम पर ख़ास स्थितियाँ कैसे सँभालीं।",
        },
        {
          q: "क्या मुझे आख़िर में सवाल पूछने चाहिए?",
          a: "हाँ। दो काफ़ी हैं। पूछें कि इस रोल में पहले तीन महीने कैसे होते हैं, और परफ़ॉर्मेंस का रिव्यू कैसे होता है।",
        },
        {
          q: "क्या मैं HR राउंड में रिजेक्ट हो सकता हूँ?",
          a: "हाँ। आम वजहें हैं बजट से बहुत ज़्यादा सैलरी की उम्मीद, बहुत देर की जॉइनिंग डेट, या ऐसे जवाब जो पहले के राउंड में कही गई बातों से मेल नहीं खाते।",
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
      by: "Society for Industrial and Organizational Psychology",
      title: "Is cognitive ability the best predictor of job performance?",
      url: "https://www.siop.org/tip-article/is-cognitive-ability-the-best-predictor-of-job-performance",
      note: "ऊपर के मेटा-एनालिसिस का सारांश।",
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
      by: "Careers360 (2025)",
      title: "India Skills Report 2026: employability reaches 56.35%",
      url: "https://news.careers360.com/india-skills-report-2026-employability-56-35-pc-ai-tools-digital-gig-economy-workforce-global-talent-hub",
      note: "Wheebox ETS रिपोर्ट की न्यूज़ कवरेज।",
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
