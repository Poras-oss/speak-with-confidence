import type { PageContent } from "../types";

const page: PageContent = {
  title: "Filler Words क्या हैं: मतलब, लिस्ट और उदाहरण",
  description:
    "Filler words क्या हैं, आम फ़िलर शब्दों की लिस्ट उदाहरणों के साथ, लोग इन्हें क्यों बोलते हैं, और रिसर्च के मुताबिक़ सुनने वालों पर इनका क्या असर पड़ता है।",
  h1: "Filler words: मतलब, लिस्ट और उदाहरण",
  lead: "Filler words यानी फ़िलर शब्द वे आवाज़ें और छोटे शब्द हैं, जैसे um (अं), uh (अ), like (मतलब, जैसे) और you know (पता है ना), जो बोलने वाले के अगली बात सोचने तक ख़ाली जगह भरते हैं। इन्हें हर कोई इस्तेमाल करता है। आम बातचीत में हर 100 में से क़रीब 6 शब्द किसी न किसी तरह अटकाव वाले होते हैं।",
  closing:
    "मॉक इंटरव्यू आपके फ़िलर हर जवाब के हिसाब से गिनता है, ताकि आप देख सकें कि वे किन सवालों पर निकलते हैं।",
  blocks: [
    { t: "h2", text: "फ़िलर शब्द क्या हैं" },
    {
      t: "p",
      text: "भाषा-वैज्ञानिक इन्हें disfluencies (बोलने में अटकाव) कहते हैं। दो लोगों की रिकॉर्ड की गई बातचीत पर हुई एक स्टडी ने मापा कि ये कितनी बार आते हैं, और उसी पर आधारित बाद के रिव्यू हर 100 शब्दों में क़रीब 6 की दर बताते हैं।[^1] उसी स्टडी में पाया गया कि लोग तब ज़्यादा अटकते थे जब रास्ता या निर्देश वही बता रहे होते थे और जब वे अमूर्त आकृतियों का वर्णन कर रहे होते थे, यानी ज़्यादा मुश्किल कामों में।",
    },

    { t: "h2", text: "फ़िलर के दो प्रकार" },
    {
      t: "p",
      text: "रिसर्चर filled pauses (आवाज़ से भरे ठहराव) और discourse markers (बातचीत के जोड़ने वाले शब्द) को अलग मानते हैं। Filled pauses आवाज़ें हैं: um और uh। Discourse markers असली शब्द हैं जो भराव की तरह इस्तेमाल होते हैं: like, you know और I mean (मेरा मतलब है)।",
    },
    {
      t: "p",
      text: "पाँच स्टडी के 263 ट्रांसक्रिप्ट के एक विश्लेषण में पाया गया कि दोनों का बर्ताव अलग है। Filled pauses पुरुषों और महिलाओं में लगभग बराबर दर से इस्तेमाल हुए। Discourse markers महिलाओं में, कम उम्र के बोलने वालों में और उन लोगों में ज़्यादा थे जिनका conscientiousness (कर्तव्यनिष्ठा) का स्कोर ऊँचा था।[^2] आख़िरी नतीजे पर लेखकों की व्याख्या यह है कि ऐसे लोग इस पर ज़्यादा ध्यान देते हैं कि सुनने वाला बात समझ पा रहा है या नहीं।",
    },

    { t: "h2", text: "उदाहरणों के साथ फ़िलर शब्दों की लिस्ट" },
    {
      t: "table",
      head: ["फ़िलर", "प्रकार", "उदाहरण"],
      rows: [
        [
          "um, uh, er, hmm",
          "Filled pause",
          `"I worked on, um, the payments team." (मैंने, अं, पेमेंट्स टीम में काम किया।)`,
        ],
        [
          "like",
          "Discourse marker",
          `"It was, like, a really tight deadline." (वह, मतलब, बहुत टाइट डेडलाइन थी।)`,
        ],
        [
          "you know",
          "Discourse marker",
          `"We had to, you know, start again." (हमें, पता है ना, फिर से शुरू करना पड़ा।)`,
        ],
        [
          "I mean",
          "Discourse marker",
          `"I mean, it worked in the end." (मेरा मतलब, आख़िर में काम बन गया।)`,
        ],
        ["so", "वाक्य की शुरुआत", `"So, I joined in 2023." (तो, मैंने 2023 में जॉइन किया।)`],
        [
          "basically",
          "भराव",
          `"Basically, I built the dashboard." (बेसिकली, डैशबोर्ड मैंने बनाया।)`,
        ],
        [
          "actually",
          "भराव",
          `"I actually led that project." (असल में वह प्रोजेक्ट मैंने लीड किया।)`,
        ],
        [
          "literally",
          "भराव",
          `"We literally had two days." (हमारे पास सच में दो ही दिन थे।)`,
        ],
        [
          "kind of, sort of",
          "बात को हल्का करना",
          `"I kind of managed the team." (मैंने एक तरह से टीम सँभाली।)`,
        ],
        [
          "right? okay?",
          "पुष्टि माँगने वाला टैग",
          `"We shipped it on Friday, right?" (हमने उसे शुक्रवार को शिप किया, है ना?)`,
        ],
        ["well", "वाक्य की शुरुआत", `"Well, that depends." (देखिए, यह निर्भर करता है।)`],
        [
          "just",
          "बात को हल्का करना",
          `"I just wanted to add one point." (मैं बस एक बात जोड़ना चाहता था।)`,
        ],
      ],
    },
    {
      t: "p",
      text: "नीचे की पंक्तियों के ज़्यादातर शब्द अक्सर आम शब्द ही होते हैं। कसौटी यह है कि शब्द हटाने पर भी वाक्य का मतलब वही रहता है या नहीं।",
    },

    { t: "h2", text: "लोग um क्यों कहते हैं" },
    {
      t: "p",
      text: `सबसे जानी-मानी व्याख्या Herbert Clark और Jean Fox Tree की है। रिकॉर्ड की गई ब्रिटिश बातचीत के एक बड़े संग्रह पर काम करते हुए उन्होंने तर्क दिया कि uh और um ऐसे शब्द हैं जिन्हें बोलने वाला चुनता है: uh छोटी देरी का संकेत देता है और um लंबी देरी का।[^3] इस नज़रिए से um सुनने वाले से कहता है "मैं अभी बोल रहा हूँ, रुकिए"।`,
    },
    {
      t: "p",
      text: "हर कोई इससे सहमत नहीं है। 2005 में एक सार्वजनिक वक्ता के इंटरव्यू पर हुई स्टडी में पाया गया कि uh के बाद और um के बाद के ठहराव लगभग बराबर लंबे थे, और उसका निष्कर्ष था कि दोनों अलग-अलग देरी का संकेत नहीं देते।[^4] दोनों ही सूरतों में, फ़िलर अक्सर वहाँ आते हैं जहाँ बोलने वाला आगे की बात सोच रहा होता है।",
    },

    { t: "h2", text: "क्या फ़िलर शब्द बुरे हैं?" },
    { t: "p", text: "सबूत दो दिशाओं में जाते हैं।" },
    {
      t: "p",
      text: "सुनने वाले की याददाश्त के लिए फ़िलर शायद मददगार हों। एक प्रयोग में लोगों को कहानी के वे हिस्से बेहतर याद रहे जो um या uh के बाद आए थे, उन हिस्सों की तुलना में जहाँ बोलना बिना अटके था, और उसी जगह खाँसी रखने पर याददाश्त और ख़राब हुई।[^5] बाद में यह नतीजा दोहराने की एक कोशिश में यह फ़ायदा नहीं मिला, इसलिए इसे अभी खुला सवाल मानें।",
    },
    {
      t: "p",
      text: "बोलने वाले की छाप के लिए फ़िलर नुक़सान करते हैं। बिना स्क्रिप्ट की बातचीत पर हुए एक प्रयोग में पाया गया कि filled pauses से सुनने वालों की नज़र में बोलने वाला कम तैयार और कम पक्का लगा, तब भी जब बोलने वाला एक्सपर्ट था।[^6]",
    },
    {
      t: "p",
      text: "सबसे ज़्यादा दोहराया जाने वाला आँकड़ा Quantified Communications का है, जो स्पीच एनालिटिक्स कंपनी है: औसत वक्ता एक मिनट में क़रीब पाँच फ़िलर इस्तेमाल करता है, और सबसे अच्छा स्तर क़रीब एक है।[^7] यह एक कंपनी का अपना डेटा है, peer-reviewed स्टडी नहीं, लेकिन इससे काम का एक लक्ष्य मिल जाता है।",
    },

    { t: "h2", text: "इंटरव्यू में फ़िलर शब्द" },
    {
      t: "p",
      text: "कम तैयार और कम पक्का समझे जाने की क़ीमत इंटरव्यू में सबसे ज़्यादा होती है। मक़सद यह है कि फ़िलर उन जगहों पर कम हों जो मायने रखती हैं: हर जवाब का पहला वाक्य और वह पल जब आप कोई नतीजा बताते हैं। लंबे जवाब के बीच का फ़िलर किसी के ध्यान में नहीं आएगा।",
    },
    {
      t: "ul",
      items: [
        "अपने फ़िलर [filler word counter](/tools/filler-word-counter) से गिनें।",
        "फिर पढ़ें [um कहना कैसे बंद करें](/guides/how-to-stop-saying-um)।",
      ],
    },

    { t: "h2", text: "सवाल" },
    {
      t: "faq",
      items: [
        {
          q: "Filler word का मतलब क्या है?",
          a: "फ़िलर शब्द वह आवाज़ या शब्द है जो बोलने में आई ख़ाली जगह भरता है, जब तक बोलने वाला तय करता है कि आगे क्या कहना है। वह वाक्य में कोई मतलब नहीं जोड़ता। English में um, uh, like और you know इसके सबसे जाने-पहचाने उदाहरण हैं।",
        },
        {
          q: `क्या "like" हमेशा फ़िलर शब्द होता है?`,
          a: `नहीं। "I like this role" (मुझे यह रोल पसंद है) में यह क्रिया है, और "it works like a queue" (यह क़तार की तरह काम करता है) में तुलना। यह फ़िलर तब है जब इसके बिना भी वाक्य का मतलब वही रहे।`,
        },
        {
          q: "क्या फ़िलर शब्द अनप्रोफ़ेशनल लगते हैं?",
          a: "कुछ फ़िलर सामान्य हैं और सुनने वाले उन पर कम ही ध्यान देते हैं। प्रयोगों में पाया गया है कि बार-बार आने वाले filled pauses से बोलने वाला कम तैयार और कम पक्का लगता है, और इंटरव्यू में यह मायने रखता है।",
        },
        {
          q: "क्या दूसरी भाषाओं में भी फ़िलर शब्द होते हैं?",
          a: "हाँ, हालाँकि हर भाषा में आवाज़ें अलग होती हैं। यह गाइड और हमारा काउंटर सिर्फ़ English के लिए हैं।",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Bortfeld, Leon, Bloom, Schober और Brennan (2001), Language and Speech 44(2)",
      title:
        "Disfluency rates in conversation: effects of age, relationship, topic, role, and gender",
      url: "https://researchconnect.stonybrook.edu/en/publications/disfluency-rates-in-conversation-effects-of-age-relationship-topi/",
      note: "Peer-reviewed। हर 100 शब्दों में क़रीब 6 की दर वह आँकड़ा है जिसे बाद के रिव्यू इस और इससे जुड़ी स्टडी से लेते हैं।",
    },
    {
      by: "Laserna, Seih और Pennebaker (2014), Journal of Language and Social Psychology, सारांश British Psychological Society का",
      title: "Links between use of speech fillers and personality",
      url: "https://www.bps.org.uk/research-digest/i-mean-you-know-im-conscientious-person-links-between-use-speech-fillers-and",
      note: "डाइजेस्ट में लिखा है कि व्यक्तित्व से जुड़ा यह संबंध संयोग से मिला नतीजा भी हो सकता है।",
    },
    {
      by: "Clark और Fox Tree (2002), Cognition 84",
      title: "Using uh and um in spontaneous speaking",
      url: "https://gwern.net/doc/psychology/linguistics/2002-clark-2.pdf",
      note: "Peer-reviewed। बाद में O'Connell और Kowal (2005) ने इस पर सवाल उठाया।",
    },
    {
      by: "Language Log, University of Pennsylvania",
      title: "On thee-yuh fillers uh and um",
      url: "https://languagelog.ldc.upenn.edu/nll/?p=15718",
      note: "देरी वाली व्याख्या के पक्ष और विपक्ष के सबूतों पर चर्चा।",
    },
    {
      by: "Fraundorf और Watson (2011), Journal of Memory and Language 65(2), सारांश Beckman Institute का",
      title: "Speech fillers and listener recall",
      url: "https://beckman.illinois.edu/news/2012/01/watsonspeechfillers",
      note: "2021 में Muhlack और साथियों की आंशिक रेप्लिकेशन स्टडी में वही फ़ायदा नहीं मिला।",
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
      note: "आँकड़े Quantified Communications के हैं, जो स्पीच एनालिटिक्स कंपनी है, और peer-reviewed नहीं हैं।",
    },
  ],
};

export default page;
