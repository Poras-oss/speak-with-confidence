import type { PageContent } from "../types";

const page: PageContent = {
  title: "KI Interviewfragen zu generativer KI (Gen AI) mit Antworten",
  description:
    "24 KI Interviewfragen zu generativer KI mit Kurzantworten: Transformer, Token, Prompting, RAG, Fine-Tuning, LoRA, Evaluation und Deployment. Mit Quellen.",
  h1: "KI Interviewfragen und Antworten zu generativer KI (Gen AI)",
  lead: "Hier sind 24 Interviewfragen zu generativer KI mit kurzen Antworten, von der Funktionsweise eines Sprachmodells bis zum Betrieb in Produktion. Jede Antwort nennt die zwei oder drei Sätze, die du zuerst sagen solltest, und die Aussagen zu namentlich genannten Verfahren stammen aus den Originalpapers am Ende der Seite.",
  closing:
    "Die Antwort zu kennen und sie in neunzig Sekunden klar zu sagen sind zwei verschiedene Fähigkeiten. Übe die zweite laut.",
  blocks: [
    { t: "h2", text: "Wem diese Fragen gestellt werden" },
    {
      t: "p",
      text: "KI-Fragen kommen inzwischen auch außerhalb von Machine-Learning-Stellen vor. Die Auswertung von Lightcast für den Stanford AI Index 2026 ergab, dass inzwischen 2,5 % aller US-Stellenanzeigen KI-Kenntnisse nennen, 55 % mehr als ein Jahr zuvor, und dass 51 % der Anzeigen, die KI-Kenntnisse verlangen, außerhalb von IT und Informatik liegen.[^1] Wenn du dich auf eine Daten-, Backend- oder Produktstelle bewirbst, rechne mindestens mit den ersten beiden Gruppen unten.",
    },

    { t: "h2", text: "Wie die Modelle funktionieren" },
    { t: "h3", text: "1. What is generative AI? (Was ist generative KI?)" },
    {
      t: "p",
      text: "Modelle, die neue Inhalte erzeugen, etwa Text, Bilder, Audio oder Code, indem sie die Muster in Trainingsdaten lernen. Ein großes Sprachmodell (Large Language Model, LLM) erzeugt Text Token für Token und wählt jedes aus einer Wahrscheinlichkeitsverteilung über das, was als Nächstes kommen könnte.",
    },
    { t: "h3", text: "2. What is a transformer? (Was ist ein Transformer?)" },
    {
      t: "p",
      text: "Die Architektur neuronaler Netze hinter den heutigen Sprachmodellen, vorgestellt 2017 im Paper „Attention Is All You Need“. Sie ersetzte Rekurrenz durch Attention, sodass das Modell alle Positionen einer Sequenz parallel verarbeiten kann.[^2]",
    },
    { t: "h3", text: "3. What does attention do? (Was macht Attention?)" },
    {
      t: "p",
      text: "Sie berechnet für jedes Token, wie stark jedes andere Token im Kontext seine Repräsentation beeinflussen soll. So verknüpft das Modell ein Pronomen mit dem Substantiv, auf das es sich bezieht, auch wenn viele Wörter dazwischen liegen.",
    },
    { t: "h3", text: "4. What is a token? (Was ist ein Token?)" },
    {
      t: "p",
      text: "Die Einheit, die ein Modell liest und schreibt: ein Wort, ein Wortteil oder ein Satzzeichen. Limits, Geschwindigkeit und Preis werden in Token gezählt, und die Zahl ist für denselben Text von Modell zu Modell verschieden.",
    },
    { t: "h3", text: "5. What is the context window? (Was ist das Context Window?)" },
    {
      t: "p",
      text: "Die maximale Zahl an Token, die das Modell auf einmal berücksichtigen kann, Prompt und Ausgabe zusammengerechnet. Was außerhalb dieses Kontextfensters liegt, existiert für das Modell nicht.",
    },
    {
      t: "h3",
      text: "6. What do temperature and top-p control? (Was steuern Temperature und Top-p?)",
    },
    {
      t: "p",
      text: "Wie das nächste Token ausgewählt wird (Sampling). Bei niedriger Temperature wählt das Modell die wahrscheinlichsten Token, was zu Extraktion und Code passt. Höhere Werte bringen mehr Vielfalt, was zu Brainstorming passt. Top-p beschränkt das Sampling auf die kleinste Menge an Token, deren Wahrscheinlichkeiten zusammen p ergeben.",
    },
    { t: "h3", text: "7. What is an embedding? (Was ist ein Embedding?)" },
    {
      t: "p",
      text: "Eine Liste von Zahlen, die die Bedeutung eines Textstücks abbildet, sodass ähnliche Texte nah beieinander liegen. Embeddings machen semantische Suche möglich.",
    },

    { t: "h2", text: "Prompting" },
    {
      t: "h3",
      text: "8. What is the difference between zero-shot and few-shot prompting? (Was ist der Unterschied zwischen Zero-Shot- und Few-Shot-Prompting?)",
    },
    {
      t: "p",
      text: "Zero-Shot gibt nur die Anweisung. Few-Shot ergänzt im Prompt eine Handvoll ausgearbeiteter Beispiele. Das hilft am meisten, wenn das Ausgabeformat genau vorgegeben ist.",
    },
    { t: "h3", text: "9. What is a system prompt? (Was ist ein System Prompt?)" },
    {
      t: "p",
      text: "Anweisungen, die der Entwickler festlegt und die für das ganze Gespräch gelten: die Rolle, die Regeln und der Kontext. Die Nachrichten des Nutzers kommen danach.",
    },
    {
      t: "h3",
      text: "10. How do you get structured output reliably? (Wie bekommt man zuverlässig strukturierte Ausgaben?)",
    },
    {
      t: "p",
      text: "Gib dem Modell ein Schema und nutze die Funktion des Anbieters für Structured Output oder Tool Calling, wo es sie gibt. Validiere das Ergebnis im Code und wiederhole den Aufruf, wenn es fehlschlägt. Höflich um JSON zu bitten ist die unzuverlässigste Variante.",
    },
    {
      t: "h3",
      text: "11. What is a hallucination, and how do you reduce it? (Was ist eine Halluzination, und wie reduziert man sie?)",
    },
    {
      t: "p",
      text: "Eine Ausgabe, die flüssig klingt und falsch ist. Du reduzierst sie, indem du dem Modell das Quellmaterial gibst, es vor der Antwort zitieren lässt, ihm erlaubst zu sagen, dass es etwas nicht weiß, und Aussagen gegen die Quelle prüfst.",
    },

    { t: "h2", text: "RAG und Fine-Tuning" },
    { t: "h3", text: "12. What is RAG? (Was ist RAG?)" },
    {
      t: "p",
      text: "Retrieval-Augmented Generation: Erst werden passende Dokumente abgerufen, dann antwortet das Modell auf ihrer Grundlage. Das Paper von 2020, das den Namen prägte, kombinierte einen Generator mit einem Retriever über einem Wikipedia-Index und berichtete von spezifischeren und faktentreueren Ausgaben als bei einem Modell, das nur aus seinen Parametern schöpft.[^3]",
    },
    {
      t: "h3",
      text: "13. Walk me through a RAG pipeline (Führen Sie mich durch eine RAG-Pipeline)",
    },
    {
      t: "p",
      text: "Teile die Dokumente in Chunks (Abschnitte), berechne ihre Embeddings und speichere die Vektoren. Bei einer Anfrage berechnest du das Embedding der Frage, rufst die nächstgelegenen Chunks ab, sortierst sie bei Bedarf mit einem Reranker neu und setzt die besten in den Prompt, mit der Anweisung, auf ihrer Grundlage zu antworten und sie zu zitieren.",
    },
    {
      t: "h3",
      text: "14. How do you choose a chunk size? (Wie wählt man die Chunk-Größe?)",
    },
    {
      t: "p",
      text: "Durch Testen. Kleine Chunks treffen genau und verlieren den umgebenden Kontext. Große Chunks behalten den Kontext und verwässern den Treffer. Geh von den natürlichen Einheiten des Dokuments aus, etwa Abschnitten, und miss die Retrieval-Qualität an echten Fragen.",
    },
    {
      t: "h3",
      text: "15. When would you fine-tune instead of using RAG? (Wann würden Sie Fine-Tuning statt RAG einsetzen?)",
    },
    {
      t: "p",
      text: "Fine-Tuning ändert, wie sich das Modell verhält: seinen Stil, sein Format oder sein Können bei einer eng umrissenen Aufgabe. RAG ändert, was es weiß, und passt besonders, wenn sich das Wissen ändert. Das Paper merkt an, dass sich ein Retrieval-Index austauschen lässt, um Wissen zu aktualisieren, ohne neu zu trainieren.[^3]",
    },
    { t: "h3", text: "16. What is LoRA? (Was ist LoRA?)" },
    {
      t: "p",
      text: "Low-Rank Adaptation: Die ursprünglichen Gewichte werden eingefroren, und trainiert werden stattdessen kleine zusätzliche Matrizen. Für GPT-3 nennt das Paper 10.000-mal weniger trainierbare Parameter und ein Drittel des GPU-Speichers im Vergleich zu vollständigem Fine-Tuning, bei ähnlicher Qualität.[^4]",
    },
    { t: "h3", text: "17. What is a vector database? (Was ist eine Vektordatenbank?)" },
    {
      t: "p",
      text: "Ein Speicher, der dafür gebaut ist, schnell die Vektoren zu finden, die einem Anfragevektor am nächsten liegen, meist mit einem Index für die näherungsweise Suche nach nächsten Nachbarn (Approximate Nearest Neighbour). Bei einem kleinen Korpus können ein einfaches Array und eine Brute-Force-Suche genügen.",
    },

    { t: "h2", text: "Evaluation" },
    {
      t: "h3",
      text: "18. How do you evaluate a generative AI feature? (Wie evaluiert man ein Feature mit generativer KI?)",
    },
    {
      t: "p",
      text: "Sammle echte Eingaben mit bekannten guten Ausgaben, lege für jede fest, was korrekt bedeutet, und bewerte jede Änderung an diesem Satz. Nimm exakte Prüfungen, wo es geht, ein zweites Modell als Judge (Bewerter), wo es nicht geht, und Menschen für eine Stichprobe.",
    },
    {
      t: "h3",
      text: "19. How do you evaluate a RAG system specifically? (Wie evaluiert man speziell ein RAG-System?)",
    },
    {
      t: "p",
      text: "In zwei Teilen. Retrieval: Sind die richtigen Chunks zurückgekommen? Generierung: Wird die Antwort von diesen Chunks gestützt, und beantwortet sie die Frage? Eine falsche Antwort kann aus jeder der beiden Hälften kommen.",
    },
    {
      t: "h3",
      text: "20. What are the limits of using a model as a judge? (Wo liegen die Grenzen, wenn ein Modell als Judge dient?)",
    },
    {
      t: "p",
      text: "Es kann die blinden Flecken des bewerteten Modells teilen und sich von flüssigem Stil beeinflussen lassen. Vergleiche seine Bewertungen an einer Stichprobe mit menschlichen Urteilen, bevor du ihm vertraust.",
    },

    { t: "h2", text: "In Produktion bringen" },
    { t: "h3", text: "21. How do you control cost? (Wie hält man die Kosten im Griff?)" },
    {
      t: "p",
      text: "Nimm das kleinste Modell, das deine Evaluation besteht, cache wiederkehrende Prompt-Präfixe, kürze den Kontext, begrenze die Ausgabelänge und verarbeite Aufgaben, die nicht eilen, im Batch.",
    },
    { t: "h3", text: "22. How do you reduce latency? (Wie senkt man die Latenz?)" },
    {
      t: "p",
      text: "Streame die Ausgabe, damit der Nutzer die ersten Wörter sofort sieht, kürze Prompt und Antwort, lass unabhängige Aufrufe parallel laufen und leite einfache Anfragen an ein schnelleres Modell.",
    },
    {
      t: "h3",
      text: "23. What are the main security risks? (Was sind die größten Sicherheitsrisiken?)",
    },
    {
      t: "p",
      text: "Prompt Injection über Nutzereingaben oder abgerufene Dokumente, private Daten, die über Prompts oder Logs nach außen gelangen, und Handeln auf Grundlage ungeprüfter Ausgaben. Behandle alles, was das Modell liest, als nicht vertrauenswürdig und alles, was es schreibt, als ungeprüft.",
    },
    {
      t: "h3",
      text: "24. Tell me about a gen AI project you built (Erzählen Sie von einem Gen-AI-Projekt, das Sie gebaut haben)",
    },
    {
      t: "p",
      text: "Bereite diese Frage am sorgfältigsten vor. Geh auf das Problem ein, darauf, warum ein Modell das richtige Werkzeug war, wie du die Qualität gemessen hast, auf eine Sache, die nicht funktioniert hat, und auf das, was du geändert hast.",
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I built a RAG chatbot over our documentation and it worked really well.\n\n(Ich habe einen RAG-Chatbot über unserer Dokumentation gebaut, und er hat richtig gut funktioniert.)",
        },
        {
          who: "i",
          text: "How do you know it worked well? What did you measure?\n\n(Woher wissen Sie, dass er gut funktioniert hat? Was haben Sie gemessen?)",
        },
      ],
      caption:
        "Halte eine Zahl bereit: die Trefferquote der Antworten auf einem Testsatz, die Deflection Rate (der Anteil der Anfragen, die ohne Support-Team gelöst wurden) oder die gesparte Zeit.",
    },
    {
      t: "p",
      text: "Wenn es in der Stelle um Agenten geht, mach mit den [Agentic AI Interviewfragen](/questions/agentic-ai-interview-questions) weiter. Die Antwort auf die Projektfrage kannst du mit der [STAR-Methode](/guides/star-method) gliedern.",
    },

    { t: "h2", text: "Fragen" },
    {
      t: "faq",
      items: [
        {
          q: "Welche Fragen sind für Berufseinsteiger am wichtigsten?",
          a: "Die Fragen 1 bis 13 und Frage 24. Ein kleines Projekt, das du von Anfang bis Ende erklären kannst, zählt mehr als auswendig gelernte Definitionen.",
        },
        {
          q: "Muss ich die Mathematik dahinter kennen?",
          a: "Für Engineering-Stellen solltest du wissen, was Attention und Embeddings tun und warum. Bei Research-Stellen musst du damit rechnen, sie herzuleiten.",
        },
        {
          q: "Wie aktuell müssen meine Antworten sein?",
          a: "Konzepte ändern sich langsam. Modellnamen und Limits ändern sich alle paar Monate. Sag, welche Version du wann verwendet hast, und nenne keine Zahlen, die du nicht vor Kurzem geprüft hast.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Lightcast (2026)",
      title: "Four takeaways from the 2026 Stanford AI Index",
      url: "https://lightcast.io/resources/blog/stanford-ai-2026",
      note: "Daten aus Stellenanzeigen, die in Kapitel 4 des Stanford AI Index Report verwendet werden.",
    },
    {
      by: "Vaswani und Kollegen (2017), NeurIPS",
      title: "Attention Is All You Need",
      url: "https://arxiv.org/abs/1706.03762",
      note: "Begutachtet (Peer-Review).",
    },
    {
      by: "Lewis und Kollegen (2020), NeurIPS",
      title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
      url: "https://arxiv.org/abs/2005.11401",
      note: "Begutachtet (Peer-Review).",
    },
    {
      by: "Hu und Kollegen (2021)",
      title: "LoRA: Low-Rank Adaptation of Large Language Models",
      url: "https://arxiv.org/abs/2106.09685",
      note: "Der Faktor 10.000 gilt für GPT-3 im Versuchsaufbau des Papers.",
    },
  ],
};

export default page;
