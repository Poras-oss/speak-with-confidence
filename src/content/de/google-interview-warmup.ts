import type { PageContent } from "../types";

const page: PageContent = {
  title: "Google Interview Warmup: Alternative nach dem Aus",
  description:
    "Google hat Interview Warmup im April 2026 eingestellt. Was es konnte, wo es besser war und wie du Interviewantworten kostenlos weiter laut übst.",
  h1: "Alternative zu Google Interview Warmup",
  lead: "Google hat Interview Warmup im April 2026 eingestellt. Wenn du damit Interviewantworten laut geprobt hast, erfährst du auf dieser Seite, was das Tool konnte, was es besser gemacht hat als wir und wie du kostenlos weiterüben kannst.",
  closing: "Für die erste Runde brauchst du keine Anmeldung. Sie dauert etwa zehn Minuten.",
  blocks: [
    { t: "h2", text: "Was mit Interview Warmup passiert ist" },
    {
      t: "p",
      text: "Interview Warmup startete 2022 als Teil von Grow with Google. Es war kostenlos, lief im Browser und brauchte kein Login. Google hat es im April 2026 ohne große Ankündigung geschlossen, und seine Adresse leitet seitdem auf einen Artikel mit Interviewtipps weiter.",
    },
    {
      t: "p",
      text: "Du hast ein Fachgebiet gewählt, das Tool hat dir eine Frage gezeigt, und du hast gesprochen oder getippt. Es hat die Antwort transkribiert und auf Muster hingewiesen: die berufsbezogenen Begriffe, die du verwendet hast, die Wörter, die du am häufigsten wiederholt hast, und die Gesprächspunkte, die du abgedeckt hast. Es hat dich nicht bewertet, und es hat keine zweite Frage zu deiner Antwort gestellt.",
    },

    { t: "h2", text: "Interview Warmup und {brand} im Vergleich" },
    {
      t: "table",
      head: ["", "Interview Warmup", "{brand}"],
      rows: [
        ["Status", "Im April 2026 eingestellt", "Verfügbar"],
        [
          "Preis",
          "Kostenlos, ohne Limits",
          "Kostenloses Tageskontingent. {price} für 30 Tage heben das Limit auf",
        ],
        ["Konto", "Keins nötig", "Für den Start keins nötig"],
        ["Wie du antwortest", "Sprechen oder Tippen", "Sprechen"],
        [
          "Woher die Fragen kommen",
          "Ein fester Satz für jedes Fachgebiet",
          "Dein Lebenslauf, die Stellenanzeige und die Stelle, die du eingibst",
        ],
        ["Nachfragen", "Nein", "Ja, auf Basis dessen, was du gesagt hast"],
        [
          "Feedback",
          "Muster in deinem Transkript: berufsbezogene Begriffe, wiederholte Wörter, Gesprächspunkte",
          "Ein Zitat aus jeder Antwort, was gefehlt hat, und eine stärkere Fassung",
        ],
        ["Vortragsweise", "Nicht gemessen", "Tempo, Füllwörter, Pausen und Zeit bis zum Start"],
        [
          "Interviewer",
          "Fragen auf dem Bildschirm",
          "Eine Stimme, in drei Stilen von freundlich bis streng",
        ],
      ],
    },
    {
      t: "p",
      text: "Die Spalte zu Interview Warmup beschreibt das Tool, wie es vor der Schließung war. Stand: 16. Dezember 2026.",
    },

    { t: "h2", text: "Wo Interview Warmup besser war" },
    {
      t: "ul",
      items: [
        "Es hatte kein Nutzungslimit und kostete nie etwas.",
        "Du konntest tippen. Das passte für alle, die in einem geteilten Raum oder bei der Arbeit geübt haben.",
        "Es war ruhig. Ohne Nachfragen und ohne Bewertung war es ein leichter erster Schritt für jemanden, der noch nie laut geübt hatte.",
        "Seine Fragensätze passten zu den Fachgebieten der Google Career Certificates, was allen half, die gerade einen dieser Kurse abschlossen.",
      ],
    },

    { t: "h2", text: "Was du hier bekommst und dort nicht hattest" },
    {
      t: "p",
      text: "Der wichtigste Unterschied ist die Nachfrage. Interview Warmup ging nach jeder Antwort einfach weiter. Ein echter Interviewer tut das nicht, und dieser hier auch nicht: Gib eine vage Antwort, und die nächste Frage verlangt das Detail, das du ausgelassen hast.",
    },
    {
      t: "p",
      text: "Die Fragen stammen außerdem aus deinem eigenen Material. Füge deinen Lebenslauf und die Stellenanzeige hinzu, und der Interviewer fragt nach der Arbeit, die du aufgeführt hast. Die Seite zum [Mock-Interview auf Basis deines Lebenslaufs](/ai-mock-interview-from-resume) zeigt ein Beispiel.",
    },
    {
      t: "p",
      text: "Die Auswertung geht über Wortmuster hinaus. Sie zitiert jede Antwort, benennt, was gefehlt hat, und misst, wie du gesprochen hast. Sieh dir an, [was gemessen wird](/voice-mock-interview), wenn eine Runde gesprochen wird.",
    },

    { t: "h2", text: "Der Umstieg von Interview Warmup" },
    {
      t: "ol",
      items: [
        "Öffne die App und wähle ein Mock-Interview. Für den Anfang brauchst du kein Konto.",
        "Gib die Stelle ein. Wenn du bei Warmup die allgemeinen Fragen genutzt hast, starte mit dem Interviewer Friendly (freundlich) und der Runde mit drei Fragen. Das kommt dem am nächsten, was du gewohnt bist.",
        "Erlaube den Zugriff auf das Mikrofon und antworte laut.",
        "Lies die Auswertung und wiederhole dann deine schwächste Antwort.",
      ],
    },

    { t: "h2", text: "Wann etwas anderes besser passt" },
    {
      t: "p",
      text: "Wenn du deine Antworten tippen möchtest, nimm einen allgemeinen Chat-Assistenten und bitte ihn, dich zu interviewen. Wenn du einen Menschen als Gegenüber willst, bringen dich Plattformen für Peer-Übungen mit einem anderen Bewerber zusammen. Dieses Tool ist für alle, die sprechen, bei ihren Antworten gefordert werden und das Ergebnis schriftlich sehen wollen.",
    },

    { t: "h2", text: "Fragen" },
    {
      t: "faq",
      items: [
        {
          q: "Kommt Google Interview Warmup zurück?",
          a: "Google hat das nicht angekündigt. Die alte Adresse des Tools führt seit der Einstellung zu einem allgemeinen Artikel mit Interviewtipps.",
        },
        {
          q: "War Interview Warmup kostenlos?",
          a: "Ja. Es war kostenlos, lief im Browser und verlangte keine Anmeldung.",
        },
        {
          q: "Was hat Google stattdessen empfohlen?",
          a: "Berichten über die Einstellung zufolge hat Google auf Gemini verwiesen. Gemini kann dir Interviewfragen stellen, wenn du es dazu aufforderst, aber du musst die Übung jedes Mal selbst einrichten.",
        },
        {
          q: "Ist {brand} kostenlos, so wie Interview Warmup es war?",
          a: "Es gibt ein kostenloses Tageskontingent, das für vollständige Mock-Interviews reicht und sich jeden Tag erneuert. Interview Warmup hatte überhaupt kein Limit und war damit rein vom Preis her das bessere Angebot.",
        },
        {
          q: "Kann ich meine Antworten tippen?",
          a: "Nein. Antworten werden hier gesprochen. Wenn dir an Interview Warmup gerade das Tippen gefallen hat, ist ein allgemeiner Chat-Assistent der passendere Ersatz.",
        },
      ],
    },
  ],
};

export default page;
