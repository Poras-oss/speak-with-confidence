import type { PageContent } from "../types";

const page: PageContent = {
  title: "Mock-Interview mit Stimme: Antworten laut üben",
  description:
    "Ein Mock-Interview zum Sprechen statt Tippen. Der Interviewer redet, hört zu, hakt nach. Die Auswertung zeigt Tempo, Füllwörter und Pausen am Transkript.",
  h1: "Mock-Interview mit Stimme: sprich deine Antworten laut aus",
  lead: "Ein Mock-Interview mit Stimme ist ein Übungsinterview, bei dem du sprichst statt tippst. Hier redet der Interviewer, hört sich deine Antwort an und stellt eine Nachfrage zu dem, was du gesagt hast. Die Auswertung zeigt dein Tempo, deine Füllwörter und deine Pausen direkt neben dem Transkript.",
  blocks: [
    { t: "h2", text: "Was in einer Runde passiert" },
    {
      t: "ol",
      items: [
        "Du gibst die Stelle ein und ergänzt deinen Lebenslauf und die Stellenanzeige, wenn du sie hast.",
        "Der Interviewer stellt die erste Frage laut.",
        "Du antwortest in dein Mikrofon. Zwischen den Redebeiträgen musst du nichts drücken: Er hört, wenn du aufhörst.",
        "Er hakt bei deiner Antwort nach oder geht zur nächsten geplanten Frage über. Eine Runde besteht aus 3, 5 oder 7 geplanten Fragen.",
        "Die Auswertung ist fertig, sobald die Runde endet.",
      ],
    },

    { t: "h2", text: "Was Sprechen zeigt und Tippen verbirgt" },
    {
      t: "p",
      text: "Eine getippte Antwort kannst du so lange überarbeiten, bis sie sich gut liest. Eine gesprochene kommt genau einmal heraus, in dem Tempo, in dem du eben redest, wenn du nervös bist.",
    },
    {
      t: "p",
      text: "Das Tempo ist das Erste, was Tippen verbirgt. Unter Druck wird man oft schneller, ohne es zu merken, und ein Transkript mit Zeitangaben macht das sichtbar. Füllwörter sind das Zweite, denn niemand tippt „um“ (das englische „ähm“). Der [Füllwort-Zähler](/tools/filler-word-counter) zählt sie in jedem Transkript. Sprechen zeigt außerdem, wie du anfängst: wie lange du bis zum ersten Wort brauchst und ob dein erster Satz die Frage beantwortet oder um sie herumredet.",
    },
    {
      t: "p",
      text: "Eine Antwort, die du einmal laut gesagt hast, fällt dir beim zweiten Mal auch leichter. Musterantworten zu lesen bringt dir das nicht.",
    },

    { t: "h2", text: "Was gemessen wird" },
    {
      t: "p",
      text: "Diese Werte stammen aus den Zeitdaten der Aufnahme und fallen deshalb jedes Mal gleich aus:",
    },
    {
      t: "table",
      head: ["Messwert", "Was er bedeutet"],
      rows: [
        ["Tempo", "Wörter pro Minute, während du sprichst, für jede Antwort und insgesamt."],
        [
          "Füllwörter",
          "Eine Zählung für jede Antwort und Füllwörter pro Minute über die ganze Runde.",
        ],
        ["Stockungen", "Pausen von 1,5 Sekunden oder länger mitten in einer Antwort."],
        ["Startverzögerung", "Wie lange du nach dem Ende der Frage gebraucht hast, um anzufangen."],
        [
          "Deutlichkeit",
          "Wie sicher sich die Spracherkennung bei deinen Wörtern war. Ein niedriger Wert bei einer einzelnen Antwort bedeutet meist Nuscheln oder Hintergrundgeräusche.",
        ],
      ],
    },
    {
      t: "p",
      text: "Das schriftliche Feedback baut auf diesen Werten auf. Zu jeder Antwort zitiert es, was du gesagt hast, benennt, was gefehlt hat, und liefert eine stärkere Fassung aus deinen eigenen Fakten.",
    },

    { t: "h2", text: "Drei Interviewer" },
    {
      t: "p",
      text: "Auf dieselbe vage Antwort reagiert jeder von ihnen anders.",
    },
    {
      t: "ul",
      items: [
        "Friendly (freundlich). Warm und geduldig. Gut für einen ersten Durchgang oder um die Nerven zu beruhigen.",
        "Neutral. Professionell und gleichmäßig. Am nächsten an einem typischen echten Vorstellungsgespräch.",
        "Tough (streng). Skeptisch und schnell. Unterbricht, wenn du abschweifst, und stellt Behauptungen infrage.",
      ],
    },

    { t: "h2", text: "So holst du mehr aus jeder Runde" },
    {
      t: "ul",
      items: [
        "Steh auf oder sitz so, wie du im echten Gespräch sitzen wirst.",
        "Wiederhole eine schwache Antwort sofort, statt eine neue Runde zu beginnen. Beim zweiten Versuch zeigt sich die Verbesserung.",
        "Wenn du merkst, dass gleich ein „um“ kommt, halte inne und sag nichts. Eine Pause von einer Sekunde klingt für dein Gegenüber völlig in Ordnung.",
        "Nimm deinen echten Lebenslauf. Das [Mock-Interview auf Basis deines Lebenslaufs](/ai-mock-interview-from-resume) fragt nach der Arbeit, die du dort aufgeführt hast.",
      ],
    },

    { t: "h2", text: "Fragen" },
    {
      t: "faq",
      items: [
        {
          q: "Was brauche ich?",
          a: "Ein Mikrofon und einen aktuellen Desktop-Browser. Chrome oder Edge funktionieren am besten. Kopfhörer helfen, weil dann die Stimme des Interviewers nicht als deine aufgenommen wird.",
        },
        {
          q: "Unterbricht mich der Interviewer?",
          a: "Der Interviewer Tough geht dazwischen, wenn eine Antwort ausufert. Friendly und Neutral warten, bis du fertig bist.",
        },
        { q: "Welche Sprachen versteht er?", a: "Englisch, Hindi, Japanisch, Koreanisch, Portugiesisch, Spanisch, Deutsch und Französisch. Laut vorgelesen werden die Fragen nur auf Englisch. In den anderen Sprachen erscheinen sie als Text, und du antwortest laut." },
        {
          q: "Wer hört meine Aufnahmen?",
          a: "Deine Sprache wird zur Transkription übertragen, und der Text geht an das KI-Modell, das die Antworten und die Auswertung schreibt. Die Aufnahmen, die du noch einmal anhören kannst, bleiben im Speicher deines Browsers und sind weg, wenn du den Tab schließt.",
        },
        {
          q: "Ich bin beim Sprechen sehr nervös. Womit fange ich an?",
          a: "Wähle den Interviewer Friendly und die kurze Runde mit drei Fragen. Wenn selbst das noch zu viel ist, gibt es in der App eine Übung mit einem Thema für sechzig Sekunden, ganz ohne Interviewer.",
        },
      ],
    },
  ],
};

export default page;
