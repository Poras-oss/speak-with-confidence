import type { PageContent } from "../types";

const page: PageContent = {
  title: "Agentic AI Interview Questions और Answers हिंदी में",
  description:
    "24 agentic AI interview questions और छोटे जवाब: agent और workflow, tool use, ReAct, memory, MCP, multi-agent design, evaluation और safety। स्रोतों के साथ।",
  h1: "Agentic AI interview questions और answers",
  lead: "यहाँ 24 agentic AI interview questions छोटे जवाबों के साथ हैं, basics से system design तक के क्रम में। हर जवाब में वे दो या तीन वाक्य हैं जो इंटरव्यूअर सबसे पहले सुनना चाहता है, और परिभाषाएँ अंत में दिए गए प्रकाशित स्रोतों से ली गई हैं।",
  closing:
    'Agent का design बोलकर समझाना उसके बारे में पढ़ने से मुश्किल है। ऐसे इंटरव्यूअर के साथ प्रैक्टिस करें जो "क्यों" पूछता है।',
  blocks: [
    { t: "h2", text: "ये सवाल अब क्यों पूछे जा रहे हैं" },
    {
      t: "p",
      text: "Lightcast ने 2026 Stanford AI Index के लिए जो विश्लेषण किया, उसमें पाया गया कि agentic AI skills का ज़िक्र करने वाली postings 2024 में अमेरिका की job postings के 0.06% से बढ़कर 2025 में 0.23% हो गईं।[^1] Gartner का अनुमान है कि 2028 तक 33% enterprise software applications में agentic AI होगा, जबकि 2024 में यह 1% से कम था।[^2]",
    },
    {
      t: "p",
      text: "Gartner की उसी release का अनुमान है कि 2027 के अंत तक 40% से ज़्यादा agentic AI projects रद्द हो जाएँगे, और वजह होगी cost, अस्पष्ट value या कमज़ोर risk controls।[^2] ऐसे सवालों की उम्मीद रखें जो जाँचते हैं कि आपको पता है या नहीं कि agent कब ग़लत चुनाव है।",
    },

    { t: "h2", text: "Basics (बुनियादी सवाल)" },
    { t: "h3", text: "1. What is an AI agent? (AI agent क्या है?)" },
    {
      t: "p",
      text: "ऐसा सिस्टम जिसमें language model अपना अगला क़दम ख़ुद तय करता है: कौन सा tool call करना है, किस input के साथ, और कब रुकना है। Anthropic की परिभाषा में agent वह सिस्टम है जिसमें model अपना process और tool का इस्तेमाल चलते-चलते ख़ुद तय करता है।[^3]",
    },
    {
      t: "h3",
      text: "2. How is an agent different from a workflow? (Agent और workflow में क्या फ़र्क़ है?)",
    },
    {
      t: "p",
      text: "Workflow में steps कोड में पहले से तय होते हैं और model उन्हें भरता है। Agent में model run time पर steps चुनता है। Workflow ज़्यादा predictable और सस्ते होते हैं, जबकि agent ऐसे काम सँभालते हैं जिनके steps पहले से पता नहीं हो सकते।[^3]",
    },
    { t: "h3", text: "3. What is an augmented LLM? (Augmented LLM क्या है?)" },
    {
      t: "p",
      text: "ऐसा model जिसके साथ retrieval, tools और memory जुड़े हों। Workflow और agent दोनों इसी building block से बनते हैं।[^3]",
    },
    {
      t: "h3",
      text: "4. When should you not build an agent? (Agent कब नहीं बनाना चाहिए?)",
    },
    {
      t: "p",
      text: "जब एक model call या एक तय workflow से काम हो जाता हो। Agent में flexibility के बदले latency और cost बढ़ती है, इसलिए आम सलाह है कि सबसे सरल design से शुरू करें और autonomy तभी बढ़ाएँ जब उसका फ़ायदा नापा जा सके।[^3]",
    },
    { t: "h3", text: "5. What is the agent loop? (Agent loop क्या है?)" },
    {
      t: "p",
      text: "Observe, decide, act, repeat, यानी देखना, तय करना, करना और दोहराना। Model task और अब तक के नतीजे पढ़ता है और एक action चुनता है, सिस्टम उसे चलाता है, और नतीजा वापस context में जाता है। यह तब तक चलता है जब तक model तय न कर ले कि काम पूरा हुआ, या कोई limit न आ जाए।",
    },

    { t: "h2", text: "Tools और reasoning" },
    { t: "h3", text: "6. What is tool calling? (Tool calling क्या है?)" },
    {
      t: "p",
      text: "Model एक structured request देता है, आम तौर पर आपके दिए schema से मेल खाता JSON। आपका कोड उसे चलाता है और नतीजा लौटाता है। Model ख़ुद कभी कुछ नहीं चलाता।",
    },
    { t: "h3", text: "7. What is ReAct? (ReAct क्या है?)" },
    {
      t: "p",
      text: "2022 के एक paper का pattern, जिसमें model बारी-बारी से reasoning step और action लेता है। Reasoning अगले action की योजना बनाती है और उसे बदलती है, और action बाहर की जानकारी लाता है। लेखकों ने दिखाया कि question-answering tasks पर सिर्फ़ reasoning के मुक़ाबले इससे hallucination (model का ग़लत बात गढ़ लेना) कम हुआ।[^4]",
    },
    {
      t: "h3",
      text: "8. How do you write a good tool description? (अच्छा tool description कैसे लिखते हैं?)",
    },
    {
      t: "p",
      text: "नाम से पता चले कि tool क्या करता है। लिखें कि उसे कब इस्तेमाल करना है और कब नहीं, हर parameter समझाएँ, और ऐसे error लौटाएँ जिन पर model कुछ कर सके। अस्पष्ट description ग़लत tool call की एक आम वजह है।",
    },
    {
      t: "h3",
      text: "9. What is the Model Context Protocol? (Model Context Protocol यानी MCP क्या है?)",
    },
    {
      t: "p",
      text: "एक open standard, जिसे Anthropic ने नवंबर 2024 में AI applications को data sources और tools से जोड़ने के लिए जारी किया। एक MCP server उस हर client के काम आता है जो यह protocol समझता है, इसलिए हर जोड़ी के लिए अलग custom integration नहीं बनाना पड़ता।[^5]",
    },
    {
      t: "h3",
      text: "10. What are the common workflow patterns? (आम workflow patterns कौन से हैं?)",
    },
    {
      t: "p",
      text: "Prompt chaining, routing, parallelization, orchestrator-workers और evaluator-optimizer।[^3] हर एक का एक use case बताने के लिए तैयार रहें: जैसे अलग-अलग तरह की support queries के लिए routing, और ऐसे translation के लिए evaluator-optimizer जिसे एक review pass चाहिए।",
    },

    { t: "h2", text: "Memory और context" },
    {
      t: "h3",
      text: "11. What kinds of memory can an agent have? (Agent के पास किस तरह की memory हो सकती है?)",
    },
    {
      t: "p",
      text: "Short-term memory context window है, यानी अब तक की बातचीत और tool के नतीजे। Long-term memory वह सब है जो उसके बाहर रखा जाता है, जैसे files, database या vector store, और जिसे agent ज़रूरत पड़ने पर वापस पढ़ता है।",
    },
    {
      t: "h3",
      text: "12. What happens when the context window fills up? (Context window भर जाए तो क्या होता है?)",
    },
    {
      t: "p",
      text: "पुराना content हटाना पड़ता है, उसका summary बनाना पड़ता है या उसे बाहरी storage में भेजना पड़ता है। सीधे काट देने (naive truncation) से शुरुआती instructions खो जाते हैं, इसलिए ज़्यादातर सिस्टम task और मुख्य फ़ैसले रखते हैं और बीच का हिस्सा compress करते हैं।",
    },
    {
      t: "h3",
      text: "13. How is retrieval used in an agent? (Agent में retrieval कैसे इस्तेमाल होता है?)",
    },
    {
      t: "p",
      text: "एक tool की तरह। Model के जवाब देने से पहले एक बार retrieve करने के बजाय agent ख़ुद तय करता है कि कब search करना है, नतीजे पढ़ता है, और बेहतर query के साथ दोबारा search कर सकता है।",
    },

    { t: "h2", text: "Multi-agent systems" },
    {
      t: "h3",
      text: "14. When does a multi-agent design make sense? (Multi-agent design कब ठीक रहता है?)",
    },
    {
      t: "p",
      text: "जब subtasks इतने अलग हों कि parallel चल सकें, या उन्हें अलग context चाहिए ताकि एक का content दूसरे की जगह न घेरे। इसमें ज़्यादा tokens लगते हैं और coordination की ग़लतियाँ जुड़ती हैं, इसलिए default एक ही agent है।",
    },
    {
      t: "h3",
      text: "15. What is the orchestrator-workers pattern? (Orchestrator-workers pattern क्या है?)",
    },
    {
      t: "p",
      text: "एक lead model run time पर task को subtasks में तोड़ता है, हर subtask एक worker model को देता है, और नतीजे जोड़ता है। Parallelization से फ़र्क़ यह है कि यहाँ subtasks पहले से पता नहीं होते।[^3]",
    },
    {
      t: "h3",
      text: "16. How do agents hand work to each other? (Agents एक-दूसरे को काम कैसे सौंपते हैं?)",
    },
    {
      t: "p",
      text: "एक लिखित brief से। काम लेने वाला agent सिर्फ़ वही देखता है जो उसे दिया गया है, इसलिए handoff में लिखा होना चाहिए कि goal क्या है, अब तक क्या आज़माया गया और output कैसा दिखना चाहिए।",
    },

    { t: "h2", text: "Evaluation और reliability" },
    {
      t: "h3",
      text: "17. How do you evaluate an agent? (Agent को evaluate कैसे करते हैं?)",
    },
    {
      t: "p",
      text: "पहले outcome पर: क्या task सही state में ख़त्म हुआ? फिर रास्ते पर: steps की संख्या, tool errors, cost और समय। ऐसे tasks का एक तय set बनाएँ जिनके सही outcome पता हों, और हर बदलाव पर उसे दोबारा चलाएँ।",
    },
    {
      t: "h3",
      text: "18. Why do agents fail on long tasks? (लंबे tasks पर agent क्यों fail होते हैं?)",
    },
    {
      t: "p",
      text: "ग़लतियाँ जुड़ती जाती हैं। अगर हर step 95% बार सही है, तो 20 steps का task क़रीब 36% बार ही बिना ग़लती के पूरा होता है (0.95 की घात 20)। इसके इलाज हैं checkpoints, verification steps और छोटे tasks।",
    },
    {
      t: "h3",
      text: "19. How do you stop an agent looping forever? (Agent को हमेशा loop में घूमते रहने से कैसे रोकते हैं?)",
    },
    {
      t: "p",
      text: "कोड में steps, समय और ख़र्च पर सख़्त limits लगाएँ, एक जैसे call बार-बार आएँ तो उन्हें पकड़ें, और model को रुककर यह बताने का रास्ता दें कि वह अटक गया है।",
    },
    { t: "h3", text: "20. How do you debug an agent? (Agent को debug कैसे करते हैं?)" },
    {
      t: "p",
      text: "हर model input, tool call और नतीजे को trace के रूप में log करें, फिर fail हुए run का trace पहले ग़लत step से पढ़ें। वजह अक्सर छूटा हुआ context या अस्पष्ट tool होता है।",
    },

    { t: "h2", text: "Safety" },
    { t: "h3", text: "21. What is prompt injection? (Prompt injection क्या है?)" },
    {
      t: "p",
      text: "Agent जो कुछ पढ़ता है, जैसे कोई web page या email, उसमें मौजूद ऐसा text जो instruction जैसा दिखने के लिए लिखा गया हो। बचाव यह है कि tool output को data माना जाए, agent क्या-क्या कर सकता है यह सीमित रखा जाए, और जो actions वापस नहीं लिए जा सकते उनके लिए approval ज़रूरी हो।",
    },
    {
      t: "h3",
      text: "22. What does human in the loop mean here? (यहाँ human in the loop का क्या मतलब है?)",
    },
    {
      t: "p",
      text: "कुछ actions चलने से पहले कोई इंसान उन्हें approve करता है, जैसे पैसे भेजना, data delete करना या customer को email करना। यह list इस आधार पर बनाएँ कि action को कितनी आसानी से वापस लिया जा सकता है।",
    },
    {
      t: "h3",
      text: "23. What is least privilege for an agent? (Agent के लिए least privilege क्या है?)",
    },
    {
      t: "p",
      text: "उसे सिर्फ़ वही tools और credentials दें जो task के लिए चाहिए, और उनका दायरा जितना हो सके छोटा रखें। जो agent सिर्फ़ पढ़ सकता है, वह delete नहीं कर सकता।",
    },

    { t: "h2", text: "प्रैक्टिस के लिए एक design सवाल" },
    {
      t: "h3",
      text: "24. Design an agent that handles customer refund requests (ऐसा agent design कीजिए जो customers के refund requests सँभाले)",
    },
    {
      t: "p",
      text: "एक मज़बूत जवाब इस क्रम में ये बातें कवर करता है: क्या इसके लिए agent चाहिए भी, tools (order lookup, policy lookup, refund), किन actions के लिए approval चाहिए, आप इसे evaluate कैसे करेंगे, और जब agent को पक्का न हो तब क्या होगा।",
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I'd build an agent with access to the orders database and the payments API.\n\n(मैं एक ऐसा agent बनाऊँगा जिसके पास orders database और payments API का access हो।)",
        },
        {
          who: "i",
          text: "Why an agent? What part of this can't a fixed workflow do?\n\n(Agent क्यों? इसका कौन सा हिस्सा एक तय workflow नहीं कर सकता?)",
        },
      ],
      caption: "एक वजह तैयार रखें, या कहें कि आप workflow से शुरू करेंगे।",
    },
    {
      t: "p",
      text: "Model से जुड़े बाक़ी सवालों के लिए [Gen AI interview questions](/questions/gen-ai-interview-questions) देखें। System design के जवाब बोलकर दोहराने के लिए [वॉइस मॉक इंटरव्यू](/voice-mock-interview) आज़माएँ।",
    },

    { t: "h2", text: "सवाल" },
    {
      t: "faq",
      items: [
        {
          q: "Fresher को agentic AI interview के लिए क्या तैयार करना चाहिए?",
          a: "सवाल 1 से 10 और एक छोटा project। दो या तीन tools वाला एक agent बनाएँ, और यह समझा सकें कि उसमें कौन सी एक चीज़ बिगड़ी और आपने उसे कैसे ठीक किया।",
        },
        {
          q: "क्या मुझे कोई ख़ास framework आना चाहिए?",
          a: "एक framework इतना जानें कि बता सकें वह आपके लिए क्या करता है, और वही loop उसके बिना भी समझा सकें। इंटरव्यूअर किसी library के API से ज़्यादा concepts के बारे में पूछते हैं।",
        },
        {
          q: "क्या ये सवाल generative AI के सवालों जैसे ही हैं?",
          a: "कुछ हिस्सा दोनों में आता है। Generative AI के सवाल model के बारे में होते हैं: transformers, RAG और fine-tuning। Agentic सवाल इस बारे में होते हैं कि आप model के आसपास क्या बनाते हैं।",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Lightcast (2026)",
      title: "Four takeaways from the 2026 Stanford AI Index",
      url: "https://lightcast.io/resources/blog/stanford-ai-2026",
      note: "Job posting का data, जो Stanford AI Index Report के Chapter 4 में इस्तेमाल हुआ है।",
    },
    {
      by: "Gartner (25 जून 2025)",
      title: "Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027",
      url: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027",
      note: "Analyst का अनुमान है, कोई माप नहीं।",
    },
    {
      by: "Anthropic (दिसंबर 2024)",
      title: "Building effective agents",
      url: "https://www.anthropic.com/engineering/building-effective-agents",
    },
    {
      by: "Yao और सहयोगी (2022), ICLR 2023 में प्रकाशित",
      title: "ReAct: Synergizing Reasoning and Acting in Language Models",
      url: "https://arxiv.org/abs/2210.03629",
      note: "Peer-reviewed।",
    },
    {
      by: "Anthropic (25 नवंबर 2024)",
      title: "Introducing the Model Context Protocol",
      url: "https://www.anthropic.com/news/model-context-protocol",
    },
  ],
};

export default page;
