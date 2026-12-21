import type { PageContent } from "../types";

const page: PageContent = {
  title: "Gen AI Interview Questions और Answers हिंदी में",
  description:
    "24 generative AI interview questions और छोटे जवाब: transformers, tokens, prompting, RAG, fine-tuning और LoRA, evaluation और deployment। स्रोतों के साथ।",
  h1: "Gen AI interview questions और answers",
  lead: "यहाँ 24 generative AI interview questions छोटे जवाबों के साथ हैं, language model कैसे काम करता है से लेकर उसे ship कैसे करते हैं तक। हर जवाब में वे दो या तीन वाक्य हैं जो सबसे पहले कहने चाहिए, और जिन techniques का नाम लिया गया है उनके दावे अंत में दिए गए मूल papers से हैं।",
  closing:
    "जवाब पता होना और उसे नब्बे सेकंड में साफ़ बोल पाना दो अलग skills हैं। दूसरी की प्रैक्टिस बोलकर करें।",
  blocks: [
    { t: "h2", text: "ये सवाल किससे पूछे जाते हैं" },
    {
      t: "p",
      text: "AI के सवाल अब machine learning roles के बाहर भी आते हैं। Lightcast ने 2026 Stanford AI Index के लिए जो विश्लेषण किया, उसमें पाया गया कि अमेरिका की कुल job postings में से 2.5% में अब AI skills का ज़िक्र है, जो एक साल में 55% की बढ़त है, और AI skills माँगने वाली 51% postings IT और computer science के बाहर हैं।[^1] अगर आप data, backend या product role के लिए अप्लाई कर रहे हैं, तो कम से कम नीचे के पहले दो समूहों की उम्मीद रखें।",
    },

    { t: "h2", text: "Models कैसे काम करते हैं" },
    { t: "h3", text: "1. What is generative AI? (Generative AI क्या है?)" },
    {
      t: "p",
      text: "ऐसे models जो training data के patterns सीखकर नया content बनाते हैं, जैसे text, images, audio या code। Large language model एक बार में एक token बनाकर text लिखता है, और हर token इस probability distribution से चुना जाता है कि आगे क्या आ सकता है।",
    },
    { t: "h3", text: "2. What is a transformer? (Transformer क्या है?)" },
    {
      t: "p",
      text: 'आज के language models के पीछे का neural network architecture, जो 2017 के paper "Attention Is All You Need" में आया। इसने recurrence की जगह attention रखा, जिससे model किसी sequence की सारी positions को parallel में process कर पाता है।[^2]',
    },
    { t: "h3", text: "3. What does attention do? (Attention क्या करता है?)" },
    {
      t: "p",
      text: "हर token के लिए यह हिसाब लगाता है कि context के बाक़ी हर token का उसके representation पर कितना असर होना चाहिए। इसी से model किसी pronoun को उस noun से जोड़ता है जिसकी वह बात कर रहा है, चाहे दोनों के बीच कई शब्द हों।",
    },
    { t: "h3", text: "4. What is a token? (Token क्या है?)" },
    {
      t: "p",
      text: "वह इकाई जिसे model पढ़ता और लिखता है: एक शब्द, शब्द का हिस्सा या कोई punctuation mark। Limits, speed और price सब tokens में गिने जाते हैं, और एक ही text की गिनती अलग-अलग models में अलग आती है।",
    },
    { t: "h3", text: "5. What is the context window? (Context window क्या है?)" },
    {
      t: "p",
      text: "Tokens की वह अधिकतम संख्या जिसे model एक साथ देख सकता है। इसमें prompt और output दोनों गिने जाते हैं। जो इसके बाहर है, वह model के लिए मौजूद नहीं है।",
    },
    {
      t: "h3",
      text: "6. What do temperature and top-p control? (Temperature और top-p क्या control करते हैं?)",
    },
    {
      t: "p",
      text: "अगला token कैसे sample होता है। कम temperature पर model सबसे संभावित tokens चुनता है, जो extraction और code के लिए ठीक है। ज़्यादा value से विविधता बढ़ती है, जो brainstorming के लिए ठीक है। Top-p sampling को tokens के उस सबसे छोटे set तक सीमित करता है जिनकी probabilities का जोड़ p होता है।",
    },
    { t: "h3", text: "7. What is an embedding? (Embedding क्या है?)" },
    {
      t: "p",
      text: "संख्याओं की एक list जो किसी text का मतलब दिखाती है, ताकि मिलते-जुलते texts एक-दूसरे के पास रहें। Semantic search (मतलब के आधार पर search) embeddings से ही मुमकिन होता है।",
    },

    { t: "h2", text: "Prompting" },
    {
      t: "h3",
      text: "8. What is the difference between zero-shot and few-shot prompting? (Zero-shot और few-shot prompting में क्या फ़र्क़ है?)",
    },
    {
      t: "p",
      text: "Zero-shot में सिर्फ़ instruction दिया जाता है। Few-shot में prompt के अंदर कुछ हल किए हुए examples भी जोड़े जाते हैं, जो सबसे ज़्यादा तब काम आते हैं जब output का format ख़ास हो।",
    },
    { t: "h3", text: "9. What is a system prompt? (System prompt क्या है?)" },
    {
      t: "p",
      text: "Developer के दिए instructions जो पूरी बातचीत पर लागू होते हैं: role, rules और context। User के messages उसके बाद आते हैं।",
    },
    {
      t: "h3",
      text: "10. How do you get structured output reliably? (Structured output भरोसे के साथ कैसे पाते हैं?)",
    },
    {
      t: "p",
      text: "Model को एक schema दें और जहाँ provider का structured output या tool calling feature हो, उसे इस्तेमाल करें। नतीजे को कोड में validate करें और fail होने पर retry करें। विनम्रता से JSON माँगना सबसे कम भरोसेमंद तरीका है।",
    },
    {
      t: "h3",
      text: "11. What is a hallucination, and how do you reduce it? (Hallucination क्या है, और इसे कम कैसे करते हैं?)",
    },
    {
      t: "p",
      text: "ऐसा output जो पढ़ने में सहज हो और ग़लत हो। इसे कम करने के लिए model को source material दें, उससे कहें कि जवाब से पहले quote करे, उसे यह कहने की छूट दें कि उसे नहीं पता, और दावों को source से मिलाकर जाँचें।",
    },

    { t: "h2", text: "RAG और fine-tuning" },
    { t: "h3", text: "12. What is RAG? (RAG क्या है?)" },
    {
      t: "p",
      text: "Retrieval-augmented generation: पहले काम के documents लाएँ, फिर model से उन्हीं के आधार पर जवाब दिलवाएँ। 2020 के जिस paper ने इसे यह नाम दिया, उसने एक generator को Wikipedia index पर चलने वाले retriever के साथ जोड़ा, और बताया कि सिर्फ़ अपने parameters से काम करने वाले model के मुक़ाबले output ज़्यादा specific और factual रहा।[^3]",
    },
    {
      t: "h3",
      text: "13. Walk me through a RAG pipeline (RAG pipeline को step by step समझाइए)",
    },
    {
      t: "p",
      text: "Documents को chunks में बाँटें, उनके embeddings बनाएँ और vectors store करें। Query के समय सवाल का embedding बनाएँ, सबसे क़रीब के chunks retrieve करें, चाहें तो उन्हें rerank करें, और सबसे अच्छे chunks को prompt में इस instruction के साथ रखें कि जवाब इन्हीं से दिया जाए और cite किया जाए।",
    },
    {
      t: "h3",
      text: "14. How do you choose a chunk size? (Chunk size कैसे चुनते हैं?)",
    },
    {
      t: "p",
      text: "Test करके। छोटे chunks सटीक retrieve होते हैं लेकिन आसपास का context खो देते हैं। बड़े chunks context रखते हैं लेकिन match कमज़ोर कर देते हैं। Document की स्वाभाविक इकाइयों से शुरू करें, जैसे sections, और असली सवालों पर retrieval quality नापें।",
    },
    {
      t: "h3",
      text: "15. When would you fine-tune instead of using RAG? (RAG की जगह fine-tuning कब करेंगे?)",
    },
    {
      t: "p",
      text: "Fine-tuning तब करें जब model का बर्ताव बदलना हो: उसकी style, format या किसी छोटे दायरे के task में उसकी skill। RAG तब इस्तेमाल करें जब बदलना यह हो कि model क्या जानता है, ख़ासकर अगर वह जानकारी बदलती रहती है। Paper में लिखा है कि knowledge अपडेट करने के लिए retrieval index बदला जा सकता है और retraining की ज़रूरत नहीं पड़ती।[^3]",
    },
    { t: "h3", text: "16. What is LoRA? (LoRA क्या है?)" },
    {
      t: "p",
      text: "Low-rank adaptation: मूल weights को freeze कर दें और उनकी जगह छोटी जोड़ी गई matrices को train करें। GPT-3 के लिए paper बताता है कि full fine-tuning के मुक़ाबले trainable parameters 10,000 गुना कम रहे और GPU memory एक तिहाई लगी, जबकि quality लगभग बराबर रही।[^4]",
    },
    { t: "h3", text: "17. What is a vector database? (Vector database क्या है?)" },
    {
      t: "p",
      text: "ऐसा store जो किसी query vector के सबसे पास के vectors जल्दी ढूँढने के लिए बना है, आम तौर पर approximate nearest-neighbour index के साथ। छोटे corpus के लिए एक सादा array और brute-force search काफ़ी हो सकता है।",
    },

    { t: "h2", text: "Evaluation" },
    {
      t: "h3",
      text: "18. How do you evaluate a generative AI feature? (Generative AI feature को evaluate कैसे करते हैं?)",
    },
    {
      t: "p",
      text: "ऐसे असली inputs इकट्ठा करें जिनके सही outputs पता हों, हर एक के लिए तय करें कि सही का मतलब क्या है, और हर बदलाव को उसी set पर score करें। जहाँ हो सके exact checks लगाएँ, जहाँ न हो सके वहाँ दूसरे model को judge बनाएँ, और एक sample इंसानों से जँचवाएँ।",
    },
    {
      t: "h3",
      text: "19. How do you evaluate a RAG system specifically? (ख़ास तौर पर RAG system को evaluate कैसे करते हैं?)",
    },
    {
      t: "p",
      text: "दो हिस्सों में। Retrieval: क्या सही chunks वापस आए? Generation: क्या जवाब उन chunks से साबित होता है, और क्या वह सवाल का जवाब देता है? ग़लत जवाब दोनों में से किसी भी हिस्से से आ सकता है।",
    },
    {
      t: "h3",
      text: "20. What are the limits of using a model as a judge? (Model को judge बनाने की सीमाएँ क्या हैं?)",
    },
    {
      t: "p",
      text: "जिस model को जाँचा जा रहा है, judge में भी वही blind spots हो सकते हैं, और वह सहज लिखावट से प्रभावित हो सकता है। उस पर भरोसा करने से पहले एक sample पर उसके scores को इंसानों की ratings से मिलाकर देखें।",
    },

    { t: "h2", text: "Ship करना" },
    { t: "h3", text: "21. How do you control cost? (Cost कैसे control करते हैं?)" },
    {
      t: "p",
      text: "सबसे छोटा model लें जो आपका evaluation पास करता हो, बार-बार आने वाले prompt prefixes को cache करें, context छाँटें, output की लंबाई पर सीमा लगाएँ, और जो काम अर्जेंट नहीं है उसे batch में चलाएँ।",
    },
    { t: "h3", text: "22. How do you reduce latency? (Latency कैसे कम करते हैं?)" },
    {
      t: "p",
      text: "Output को stream करें ताकि user को पहले शब्द तुरंत दिखें, prompt और जवाब छोटे करें, एक-दूसरे पर निर्भर न रहने वाले calls parallel में चलाएँ, और आसान requests को तेज़ model पर भेजें।",
    },
    {
      t: "h3",
      text: "23. What are the main security risks? (मुख्य security risks क्या हैं?)",
    },
    {
      t: "p",
      text: "User input या retrieve किए गए documents से prompt injection, prompts या logs में private data का leak होना, और बिना जाँचे output पर action लेना। Model जो कुछ पढ़ता है उसे untrusted मानें, और जो कुछ लिखता है उसे unverified।",
    },
    {
      t: "h3",
      text: "24. Tell me about a gen AI project you built (अपने बनाए किसी gen AI project के बारे में बताइए)",
    },
    {
      t: "p",
      text: "इस सवाल की तैयारी सबसे ध्यान से करें। बताएँ कि problem क्या थी, model सही tool क्यों था, आपने quality कैसे नापी, कौन सी एक चीज़ fail हुई और आपने क्या बदला।",
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I built a RAG chatbot over our documentation and it worked really well.\n\n(मैंने अपने documentation पर एक RAG chatbot बनाया और वह बहुत अच्छा चला।)",
        },
        {
          who: "i",
          text: "How do you know it worked well? What did you measure?\n\n(आपको कैसे पता कि वह अच्छा चला? आपने क्या नापा?)",
        },
      ],
      caption:
        "एक संख्या तैयार रखें: test set पर जवाबों की accuracy, deflection rate, या बचा हुआ समय।",
    },
    {
      t: "p",
      text: "अगर role में agents हैं, तो आगे [Agentic AI interview questions](/questions/agentic-ai-interview-questions) पढ़ें। Project वाले सवाल के जवाब को [STAR method](/guides/star-method) से ढाँचा दें।",
    },

    { t: "h2", text: "सवाल" },
    {
      t: "faq",
      items: [
        {
          q: "Fresher के लिए कौन से सवाल सबसे ज़रूरी हैं?",
          a: "सवाल 1 से 13 और सवाल 24। एक छोटा project जिसे आप शुरू से अंत तक समझा सकें, रटी हुई परिभाषाओं से ज़्यादा काम आता है।",
        },
        {
          q: "क्या मुझे maths आना चाहिए?",
          a: "Engineering roles के लिए जानें कि attention और embeddings क्या करते हैं और क्यों। Research roles में उम्मीद रखें कि आपसे इन्हें derive करवाया जाएगा।",
        },
        {
          q: "मेरे जवाब कितने ताज़ा होने चाहिए?",
          a: "Concepts धीरे बदलते हैं, जबकि model के नाम और limits हर कुछ महीनों में बदल जाते हैं। बताएँ कि आपने कौन सा version कब इस्तेमाल किया, और ऐसी संख्याएँ न बताएँ जो आपने हाल में जाँची न हों।",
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
      by: "Vaswani और सहयोगी (2017), NeurIPS",
      title: "Attention Is All You Need",
      url: "https://arxiv.org/abs/1706.03762",
      note: "Peer-reviewed।",
    },
    {
      by: "Lewis और सहयोगी (2020), NeurIPS",
      title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
      url: "https://arxiv.org/abs/2005.11401",
      note: "Peer-reviewed।",
    },
    {
      by: "Hu और सहयोगी (2021)",
      title: "LoRA: Low-Rank Adaptation of Large Language Models",
      url: "https://arxiv.org/abs/2106.09685",
      note: "10,000 गुना वाला आँकड़ा GPT-3 के लिए है, paper के अपने setup में।",
    },
  ],
};

export default page;
