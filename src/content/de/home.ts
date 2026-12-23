import type { PageContent } from "../types";

// English: supplies the title and description of "/", which renders the landing
// page component. Other languages render this content as their home page.
const page: PageContent = {
  title: "KI-Mock-Interview: Vorstellungsgespräch laut üben",
  description:
    "Übe Vorstellungsgespräche laut mit einem KI-Interviewer. Er fragt zu Lebenslauf und Stellenanzeige, hakt nach und zeigt, was du besser sagen kannst.",
  h1: "Vorstellungsgespräche laut üben, mit einem KI-Interviewer",
  lead: "Sprich deine Antworten laut aus. Der KI-Interviewer hört zu und stellt echte Nachfragen. Die Fragen leitet er aus deinem Lebenslauf und der Stellenanzeige ab, und die Auswertung danach zitiert, was du gesagt hast, und zeigt, was du besser sagen kannst.",
  blocks: [
    { t: "h2", text: "So funktioniert es" },
    {
      t: "ol",
      items: [
        "Gib die Stelle ein, die du haben möchtest. Lade deinen Lebenslauf hoch und füge die Stellenanzeige ein, wenn du beides zur Hand hast.",
        "Wähle einen Interviewer: Friendly, Neutral oder Tough (freundlich, neutral oder streng). Wähle 3, 5 oder 7 Fragen.",
        "Antworte laut. Der Interviewer hört zu und hakt bei dem nach, was du sagst.",
        "Lies die Auswertung. Sie ist fertig, sobald die Runde endet.",
      ],
    },
    {
      t: "p",
      text: "Sieh dir an, wie ein [Mock-Interview mit Stimme](/voice-mock-interview) abläuft oder wie der Interviewer [deinen Lebenslauf](/ai-mock-interview-from-resume) nutzt.",
    },

    { t: "h2", text: "Was die Auswertung zeigt" },
    {
      t: "ul",
      items: [
        "Zu jeder Antwort: ein Zitat dessen, was du gesagt hast, was gefehlt hat, und eine stärkere Fassung aus deinen eigenen Fakten.",
        "Dein Sprechtempo in Wörtern pro Minute, deine Füllwörter, deine langen Pausen und wie lange du bis zum Beginn jeder Antwort gebraucht hast.",
        "Zwei oder drei kurze Übungen, die genau dort ansetzen, wo es gehakt hat.",
      ],
    },

    { t: "h2", text: "Was du üben kannst" },
    {
      t: "table",
      head: ["Situation", "Was du bekommst"],
      rows: [
        [
          "Ein Vorstellungsgespräch",
          "Eine vollständige Runde mit Nachfragen und einer Auswertung Antwort für Antwort.",
        ],
        [
          "Alltäglicher Small Talk",
          "Ein entspanntes Gespräch, mit Hinweisen zu Grammatik, Wortwahl und Tempo.",
        ],
        ["Eine Idee pitchen", "Ein skeptischer Zuhörer, der unterwegs Einwände bringt."],
        [
          "Aus dem Stegreif sprechen",
          "Ein zufälliges Thema und sechzig Sekunden. Der leichteste Einstieg.",
        ],
        [
          "Deine Arbeit erklären",
          "Code-Reviews, Systemdesign und Debugging, laut durchgesprochen.",
        ],
        [
          "Eine Geschichte erzählen",
          "Ein Stichwort und neunzig Sekunden, um jemandes Aufmerksamkeit zu halten.",
        ],
      ],
    },

    { t: "h2", text: "Preise" },
    {
      t: "table",
      head: ["Tarif", "Preis", "Was enthalten ist"],
      rows: [
        [
          "Kostenlos",
          "{free}",
          "Alle Übungsmodi und die vollständige Auswertung, mit einem Tageskontingent, das sich jeden Tag erneuert.",
        ],
        [
          "Premium",
          "{price} für 30 Tage",
          "Kein Tageslimit. Du zahlst einmal, und es verlängert sich nicht von selbst.",
        ],
      ],
    },

    { t: "h2", text: "Ratgeber und kostenlose Tools" },
    {
      t: "ul",
      items: [
        "[So antwortest du auf „Erzählen Sie etwas über sich“](/guides/tell-me-about-yourself)",
        "[Fragen und Antworten im HR-Interview](/guides/hr-interview-questions)",
        "[Fragen im Vorstellungsgespräch zum Üben](/guides/mock-interview-questions)",
        "[Was ein Mock-Interview ist](/guides/what-is-a-mock-interview)",
        "[Füllwörter: Bedeutung und Liste](/guides/filler-words)",
        "[Wie du aufhörst, „um“ zu sagen](/guides/how-to-stop-saying-um)",
        "[Kostenloser Füllwort-Zähler](/tools/filler-word-counter)",
        "[Alternative zu Google Interview Warmup](/alternatives/google-interview-warmup)",
      ],
    },

    { t: "h2", text: "Fragen" },
    {
      t: "faq",
      items: [
        {
          q: "Was brauche ich für den Start?",
          a: "Ein Mikrofon und einen aktuellen Desktop-Browser. Chrome oder Edge funktionieren am besten. Kopfhörer helfen, weil dann die Stimme des Interviewers nicht als deine aufgenommen wird.",
        },
        {
          q: "Ich werde schnell sehr nervös. Wird das hart?",
          a: "Nur wenn du es so willst. Der Interviewer Friendly ist geduldig und lässt dir Zeit zum Nachdenken. Du kannst Interviews auch erst einmal auslassen und mit einem Thema für eine Minute oder einem entspannten Gespräch anfangen.",
        },
        {
          q: "Woher kommen die Fragen?",
          a: "Aus der Stelle, die du eingibst, der Stellenbeschreibung, die du einfügst, und dem Lebenslauf, den du hochlädst. Der Interviewer entwirft daraus einen kurzen Plan und hakt dann bei dem nach, was du tatsächlich sagst.",
        },
        {
          q: "Wer hört meine Aufnahmen?",
          a: "Deine Sprache wird zur Transkription übertragen, und der Text geht an das KI-Modell, das die Antworten und die Auswertung schreibt. Die Aufnahmen, die du noch einmal anhören kannst, bleiben im Speicher deines Browsers und sind weg, wenn du den Tab schließt.",
        },
      ],
    },
  ],
};

export default page;
