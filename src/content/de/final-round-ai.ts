import type { PageContent } from "../types";

const page: PageContent = {
  title: "Final Round AI Alternative zum Üben von Interviews",
  description:
    "Was Final Round AI kann und kostet und was {brand} anders macht: Üben vor dem Interview, ohne Live-Copilot. Auch: wo Final Round AI die bessere Wahl ist.",
  h1: "Final Round AI Alternative zum Üben von Interviews",
  lead: "Final Round AI ist vor allem für seinen Interview Copilot bekannt, der bei einem laufenden Interview zuhört und Antwortvorschläge auf dem Bildschirm anzeigt. {brand} macht eine Sache: gesprochenes Üben vor dem Interview, mit Nachfragen und einer Auswertung. Wenn du üben willst, vergleicht diese Seite die beiden und sagt, wo Final Round AI die bessere Wahl ist.",
  closing:
    "Die erste Übungsrunde ist kostenlos und braucht keine Karte. Sie dauert etwa zehn Minuten.",
  blocks: [
    { t: "h2", text: "Was Final Round AI ist" },
    {
      t: "p",
      text: "Final Round AI verkauft ein Paket aus drei Tools. Die eigene Preisseite nennt Interview Copilot für Hilfe im laufenden Interview, AI Mock Interview für Übungsrunden und Career Coach.[^1] Bekannt ist das Unternehmen für den Copilot: Er hört dem Interviewer in einem echten Gespräch zu und zeigt Antwortvorschläge an, während du sprichst. Im G2-Eintrag des Produkts steht, dass er während des Interviews im Hintergrund läuft, auch wenn du deinen Bildschirm teilst.[^2]",
    },
    {
      t: "p",
      text: "Rezensenten trennen meist zwischen den beiden Hälften. Der Mock-Interview-Modus wird im Allgemeinen als nützlich für eine strukturierte Vorbereitung beschrieben. Die Kritik richtet sich gegen den Live-Copilot, vor allem in der Frage, ob seine Nutzung ehrlich ist und ob sie sich erkennen lässt.[^3]",
    },

    { t: "h2", text: "Final Round AI und {brand} im Vergleich" },
    {
      t: "table",
      head: ["", "Final Round AI", "{brand}"],
      rows: [
        ["Hauptzweck", "Hilfe im laufenden Interview, dazu Üben", "Üben vor dem Interview"],
        ["Hilfe im laufenden Interview", "Ja, Interview Copilot", "Nein"],
        ["Mock-Interviews", "Ja", "Ja, gesprochen, mit Nachfragen"],
        [
          "Fragen aus deinem Lebenslauf und der Stellenanzeige",
          "Hier nicht verglichen",
          "Ja",
        ],
        [
          "Feedback",
          "Hier nicht verglichen",
          "Ein Zitat aus jeder Antwort, was gefehlt hat, eine stärkere Fassung, dazu Tempo, Füllwörter und Pausen",
        ],
        [
          "Preis",
          "Die eigene Seite nennt $90 im Monat, $60 im Monat bei vierteljährlicher Abrechnung oder $25 im Monat bei jährlicher Abrechnung ($300 im Jahr)",
          "Kostenloses Tageskontingent. {price} für 30 Tage heben das Limit auf",
        ],
        ["Verlängerung", "Abonnement", "Eine Zahlung. Sie verlängert sich nicht von selbst"],
        ["Sprachen zum Üben", "Hier nicht verglichen", "Acht, auf Englisch mit sprechendem Interviewer"],
      ],
    },
    {
      t: "p",
      text: "Die Preise stammen von der eigenen Preisseite von Final Round AI.[^1] Ein Wettbewerber, der im September 2026 die Checkout-Seite geprüft hat, berichtete von einem höheren Monatspreis von $150.[^4] Prüf deshalb den aktuellen Betrag auf finalroundai.com, bevor du zahlst. Zeilen mit „hier nicht verglichen“ konnten wir aus öffentlichen Quellen nicht überprüfen. Stand: 21. Dezember 2026.",
    },

    { t: "h2", text: "Während des Interviews oder davor" },
    {
      t: "p",
      text: "Der Copilot liefert Antworten, während das Interview läuft. Mit {brand} übst du vorher, bis du ohne Hilfe antworten kannst.",
    },
    {
      t: "p",
      text: "Hilfe im laufenden Interview bringt ein Risiko mit sich, das du selbst abwägen solltest. Arbeitgeber haben öffentlich Bewerber kritisiert, von denen sie glaubten, dass sie KI-generierte Antworten ablasen,[^5] und Unternehmen, die Software zur Betrugserkennung verkaufen, veröffentlichen Anleitungen, wie sich bestimmte Tools erkennen lassen.[^3] Ob nicht offengelegte Hilfe während eines Interviews akzeptabel ist, ist umstritten.[^6] Eine Rezension schreibt, Arbeitgeber werteten sie ganz überwiegend als Falschdarstellung.[^3]",
    },
    {
      t: "p",
      text: "Beim Üben gibt es dieses Risiko nicht, und was du lernst, bleibt dir im nächsten Interview erhalten, auch in einem vor Ort.",
    },

    { t: "h2", text: "Wo Final Round AI die bessere Wahl ist" },
    {
      t: "ul",
      items: [
        "Du willst Hilfe im Interview selbst. Das bietet {brand} nicht an.",
        "Du willst Coaching und Üben in einem Abonnement. Final Round AI bündelt einen Career Coach mit seinen anderen Tools.[^1]",
      ],
    },

    { t: "h2", text: "Wo {brand} besser passt" },
    {
      t: "ul",
      items: [
        "Du willst besser antworten und bist bereit, dafür zu üben.",
        "Du willst Fragen, die aus deinem eigenen Lebenslauf entstehen. Sieh dir das [Mock-Interview aus deinem Lebenslauf](/ai-mock-interview-from-resume) an.",
        "Du willst gefordert werden. Der Interviewer hakt bei vagen Antworten nach, wie ein echter es tut.",
        "Du willst Zahlen dazu, wie du sprichst. Sieh dir an, [was eine Runde mit Stimme misst](/voice-mock-interview).",
        "Du willst kein Abonnement. Premium ist eine einmalige Zahlung von {price} für 30 Tage.",
      ],
    },

    { t: "h2", text: "Eine Übungsrunde, Schritt für Schritt" },
    {
      t: "ol",
      items: [
        "Öffne die App und wähle ein Mock-Interview. Zum Start brauchst du kein Konto.",
        "Gib die Stelle ein, füg deinen Lebenslauf hinzu und kopier die Stellenanzeige hinein.",
        "Wähle einen Interviewer und eine Länge: 3, 5 oder 7 Fragen.",
        "Antworte laut. Rechne mit einer Nachfrage, wenn eine Antwort vage ist.",
        "Lies die Auswertung und wiederhole deine schwächste Antwort.",
      ],
    },
    {
      t: "p",
      text: "Welche Fragen du zuerst üben solltest, steht unter [verhaltensbasierte Interviewfragen](/guides/behavioral-interview-questions) und [Fragen für das Mock-Interview](/guides/mock-interview-questions).",
    },

    { t: "h2", text: "Fragen" },
    {
      t: "faq",
      items: [
        {
          q: "Ist Final Round AI kostenlos?",
          a: "Die Preisseite nennt nur kostenpflichtige Tarife.[^1] Ob es gerade ein Testangebot gibt, siehst du auf der Website.",
        },
        {
          q: "Ist Final Round AI seriös?",
          a: "Ja. Es ist ein echtes Unternehmen mit einem funktionierenden Produkt und gibt an, $6,88 Millionen Wagniskapital eingesammelt zu haben.[^7] Uneins sind sich Rezensenten beim Einsatz des Live-Copilot in Interviews und bei der Abrechnung.",
        },
        {
          q: "Hat {brand} einen Interview Copilot?",
          a: "Nein. Es ist ein Tool zum Üben. Während deines echten Interviews läuft nichts.",
        },
        {
          q: "Können Interviewer erkennen, ob jemand einen Live-KI-Assistenten nutzt?",
          a: "Manchmal. Eine Rezension berichtet von Fällen, in denen das Overlay beim Teilen des Bildschirms zu sehen war.[^3] Kein Tool kann versprechen, dass es unbemerkt bleibt.",
        },
        {
          q: "Was ist günstiger?",
          a: "{brand}. Innerhalb eines Tageskontingents ist es kostenlos, und ohne Kontingent kostet es {price} für 30 Tage. Der niedrigste Preis, den Final Round AI nennt, ist $25 im Monat, gezahlt als $300 für das Jahr.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Final Round AI",
      title: "Final Round AI pricing",
      url: "https://www.finalroundai.com/blog/final-round-ai-pricing",
      note: "Die eigene Seite des Unternehmens.",
    },
    {
      by: "G2",
      title: "Final Round AI reviews",
      url: "https://www.g2.com/products/final-round-ai/reviews",
      note: "Produktbeschreibung vom Anbieter, dazu Nutzerbewertungen.",
    },
    {
      by: "Loopcv",
      title: "Final Round AI review: pricing, detection risk, and honest verdict",
      url: "https://blog.loopcv.pro/final-round-ai-review/",
      note: "Rezension eines Dritten, eines anderen Unternehmens aus dem Bereich Jobsuche.",
    },
    {
      by: "OphyAI (2026)",
      title: "Final Round AI pricing 2026",
      url: "https://ophyai.com/blog/career-advice/final-round-ai-pricing",
      note: "Von einem Wettbewerber veröffentlicht. Nennt Preise, die am 29. September 2026 zu sehen waren.",
    },
    {
      by: "Fortune (23. Oktober 2024)",
      title: "Elon Musk's xAI cofounder calls out cheating interviewee, and now employers are outing the AI tools being abused by savvy job seekers",
      url: "https://fortune.com/2024/10/23/elon-musks-xai-cofounder-calls-out-cheating-interviewee-and-now-employers-are-outing-the-ai-tools-being-abused-by-savvy-job-seekers/",
    },
    {
      by: "Built In",
      title: "The AI job interview cheating debate",
      url: "https://builtin.com/articles/ai-job-interview-cheating-debate",
    },
    {
      by: "Final Round AI",
      title: "Is Final Round AI legit?",
      url: "https://www.finalroundai.com/blog/is-final-round-ai-legit",
      note: "Die eigene Seite des Unternehmens.",
    },
  ],
};

export default page;
