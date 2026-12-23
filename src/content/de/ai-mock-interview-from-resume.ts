import type { PageContent } from "../types";

const page: PageContent = {
  title: "KI-Mock-Interview aus deinem Lebenslauf, kostenlos",
  description:
    "Lade deinen Lebenslauf hoch und füge die Stellenanzeige ein. Der KI-Interviewer fragt nach deiner Arbeit, hakt nach und zitiert dich in der Auswertung.",
  h1: "Ein Mock-Interview, das aus deinem Lebenslauf entsteht",
  lead: "Lade deinen Lebenslauf hoch und füge die Stellenanzeige ein. Der Interviewer fragt nach der Arbeit, die du aufgeführt hast, du antwortest laut, und er hakt bei dem nach, was du sagst. Die Auswertung danach hält dir deine eigenen Worte als Zitat vor.",
  blocks: [
    { t: "h2", text: "So funktioniert es" },
    {
      t: "ol",
      items: [
        "Füge deinen Lebenslauf als PDF oder Textdatei hinzu. Die Datei wird in deinem Browser gelesen.",
        "Gib die Stelle ein, auf die du dich bewirbst, und füge die Stellenbeschreibung ein. Vor der ersten Frage entwirft der Interviewer aus Lebenslauf und Stellenanzeige zusammen einen kurzen Plan.",
        "Wähle eine Länge und einen Interviewer. Eine Runde hat 3, 5 oder 7 geplante Fragen, das dauert etwa 10, 15 oder 25 Minuten. Nachfragen kommen noch dazu.",
        "Antworte laut. Wenn die Runde endet, bekommst du eine Auswertung zu jeder Antwort.",
      ],
    },

    { t: "h2", text: "Wie eine Frage zum Lebenslauf klingt" },
    {
      t: "p",
      text: `Angenommen, in deinem Lebenslauf steht: "Reduced API response time by 40% by adding Redis caching." (API-Antwortzeit durch Redis-Caching um 40 % gesenkt.) Eine Fragenliste würde dich bitten, eine technische Herausforderung zu beschreiben. Ein Interviewer, der deinen Lebenslauf gelesen hat, fragt nach genau dieser Zeile.`,
    },
    {
      t: "talk",
      lines: [
        {
          who: "i",
          text: "You wrote that you cut API response time by 40 percent with Redis. What was slow before you started?\n\n(Sie schreiben, dass Sie die API-Antwortzeit mit Redis um 40 Prozent gesenkt haben. Was war langsam, bevor Sie angefangen haben?)",
        },
        {
          who: "y",
          text: "We improved the pipeline a lot. The team added caching and it got faster.\n\n(Wir haben die Pipeline stark verbessert. Das Team hat Caching eingebaut, und es wurde schneller.)",
        },
        {
          who: "i",
          text: "That's the team's result. I asked about yours. What did you change, and how do you know it worked?\n\n(Das ist das Ergebnis des Teams. Ich habe nach Ihrem gefragt. Was haben Sie geändert, und woher wissen Sie, dass es funktioniert hat?)",
        },
      ],
      caption:
        "Ein Beispiel mit dem Interviewer Tough (streng). Friendly (freundlich) fragt nach demselben Detail, nur sanfter.",
    },
    {
      t: "p",
      text: "Die zweite Frage ist die, an der viele hängen bleiben. Es gibt sie nur, weil die erste Antwort vage war. Deshalb kannst du dich nicht mit einem auswendig gelernten Skript auf sie vorbereiten.",
    },

    { t: "h2", text: "Warum du mit deinem eigenen Lebenslauf üben solltest" },
    {
      t: "p",
      text: "Jede Zeile in einem Lebenslauf ist eine Behauptung, und ein echter Interviewer kann dich bitten, jede davon zu belegen. Die meisten haben über irgendetwas „led“, „improved“ oder „owned“ (geleitet, verbessert, verantwortet) geschrieben, das sie nur mit Mühe zwei Minuten lang erklären könnten. Es ist besser, diese Zeilen hier zu finden als im Gespräch.",
    },
    {
      t: "p",
      text: "Die Stellenanzeige zählt genauso. Wenn die Stelle Erfahrung verlangt, die dein Lebenslauf kaum zeigt, rechne mit einer Frage zu dieser Lücke. Indem du die Stellenbeschreibung einfügst, findet der Interviewer sie.",
    },

    { t: "h2", text: "Was dir die Auswertung liefert" },
    {
      t: "ul",
      items: [
        "Zu jeder Antwort: ein Zitat dessen, was du gesagt hast, was darin gefehlt hat, und eine stärkere Fassung aus den Fakten, die du genannt hast.",
        "Werte, die aus der Aufnahme gemessen werden: Sprechtempo in Wörtern pro Minute, Füllwörter, lange Pausen und wie lange du bis zum Beginn jeder Antwort gebraucht hast.",
        "Zwei oder drei kurze Übungen, die dort ansetzen, wo es gehakt hat, jede 60 bis 90 Sekunden lang.",
      ],
    },
    {
      t: "p",
      text: "Weil jeder Punkt an ein Zitat gebunden ist, kannst du das Feedback mit dem abgleichen, was du gesagt hast, und ihm widersprechen, wo es falsch liegt.",
    },

    { t: "h2", text: "Bereite zuerst deinen Lebenslauf vor" },
    {
      t: "p",
      text: "Für jede Zeile, zu der du eine Frage erwartest, solltest du drei Dinge parat haben, die du laut sagen kannst:",
    },
    {
      t: "ul",
      items: [
        "Eine Zahl, und wie sie gemessen wurde.",
        "Den Teil, den du selbst gemacht hast, getrennt von dem, was das Team gemacht hat.",
        "Was du heute anders machen würdest.",
      ],
    },
    {
      t: "p",
      text: "Wenn das Gespräch gesprochen wird, sollte es die Übung auch sein. Die Seite zum [Mock-Interview mit Stimme](/voice-mock-interview) erklärt, was sich ändert, wenn du laut antwortest.",
    },

    { t: "h2", text: "Fragen" },
    {
      t: "faq",
      items: [
        {
          q: "Welche Formate für den Lebenslauf funktionieren?",
          a: "PDF, reiner Text und Markdown. Bei einem PDF werden die ersten sechs Seiten gelesen. Ein gescannter Lebenslauf, der nur aus einem Bild besteht, enthält keinen lesbaren Text. Exportiere ihn stattdessen aus deinem Textprogramm.",
        },
        {
          q: "Kann ich ohne Lebenslauf üben?",
          a: "Ja. Gib die Stelle ein, und der Interviewer plant die Fragen daraus und aus der Stellenanzeige, falls du eine einfügst. Sobald ein Lebenslauf dabei ist, sind die Fragen genauer auf dich zugeschnitten.",
        },
        {
          q: "Was passiert mit meinem Lebenslauf?",
          a: "Die Datei wird in deinem Browser gelesen, und der Text bleibt im Speicher deines Browsers, damit du ihn nicht noch einmal hochladen musst. Der Text wird an das KI-Modell gesendet, damit es deine Fragen schreiben kann. Du kannst ihn jederzeit im Einrichtungsbildschirm entfernen.",
        },
        {
          q: "Ist es kostenlos?",
          a: "Es gibt ein kostenloses Tageskontingent, das sich jeden Tag erneuert und für vollständige Mock-Interviews reicht. Premium kostet {price} für 30 Tage, wird einmal bezahlt und hebt das Tageslimit auf.",
        },
        {
          q: "Funktioniert es auch für nicht technische Stellen?",
          a: "Ja. Die Fragen kommen aus deinem Lebenslauf und der Stellenanzeige. Ein Lebenslauf aus Vertrieb, Design oder Operations bekommt also Fragen zu genau dieser Arbeit.",
        },
      ],
    },
  ],
};

export default page;
