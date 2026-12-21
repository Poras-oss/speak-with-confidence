import type { PageContent } from "../types";

const page: PageContent = {
  title: "STAR-Antwort prüfen: kostenlos, ohne Anmeldung",
  description:
    "Füg eine Interviewantwort ein und sieh, ob sie Situation, Aufgabe, Handlung und Ergebnis hat, wie viel davon Handlung ist und wie lange sie dauert. Gratis.",
  h1: "STAR-Antwort-Checker",
  lead: "Füg eine Interviewantwort ein, die auf Englisch geschrieben ist. Der Checker markiert, welche Sätze sich als Situation, Task, Action und Result lesen (Situation, Aufgabe, Handlung und Ergebnis), zeigt, wie viel der Antwort Handlung ist, und schätzt, wie lange du zum Sprechen brauchst. Er ist kostenlos und braucht kein Konto.",
  closing:
    "Der Checker liest die Struktur. Ein Mock-Interview prüft, ob die Antwort einer Nachfrage standhält.",
  blocks: [
    { t: "tool", id: "star-checker" },

    { t: "h2", text: "So benutzt du ihn" },
    {
      t: "ol",
      items: [
        "Schreib deine Antwort auf eine Verhaltensfrage, etwa „tell me about a time you failed“ (Erzählen Sie von einer Situation, in der Sie gescheitert sind).",
        "Füg sie ein. Jeder Satz bekommt den Teil zugeordnet, dem er am meisten ähnelt.",
        "Behebe, was die Checkliste anzeigt, und prüf dann noch einmal.",
        "Sprich die fertige Fassung laut und stopp die Zeit.",
      ],
    },

    { t: "h2", text: "Was er prüft" },
    {
      t: "table",
      head: ["Prüfung", "Was besteht"],
      rows: [
        ["Alle vier Teile", "Mindestens je ein Satz zu Situation, Aufgabe, Handlung und Ergebnis."],
        ["Anteil der Handlung", "Mindestens die Hälfte der Wörter steht in Sätzen zur Handlung."],
        ["Eine Zahl im Ergebnis", "Das Ergebnis enthält eine Zahl: einen Prozentwert, einen Betrag oder eine Zeitangabe."],
        ["„I“ vor „we“", "Du sagst „I“ (ich) mindestens so oft wie „we“ (wir)."],
        ["Länge", "Zwischen 150 und 300 Wörtern, gesprochen sind das ein bis zwei Minuten."],
      ],
    },
    {
      t: "p",
      text: "Die Zielwerte folgen den üblichen Empfehlungen für STAR-Antworten, die der [Ratgeber zur STAR-Methode](/guides/star-method) erklärt.",
    },

    { t: "h2", text: "Was er nicht kann" },
    {
      t: "p",
      text: "Der Checker gleicht Wörter und Wendungen ab. Er versteht deine Antwort nicht und kann nicht beurteilen, ob die Geschichte gut ist, ob das Ergebnis beeindruckt oder ob sie die Frage beantwortet, die dir gestellt wurde. Ein Satz kann falsch zugeordnet werden, besonders einer, der zwei Teile mischt. Nimm die Zuordnungen als Anlass, noch einmal zu lesen, und verlass dich auf dein eigenes Urteil, wo du anderer Meinung bist.",
    },
    {
      t: "p",
      text: "Für Feedback zum Inhalt stellt ein [Mock-Interview mit Stimme](/voice-mock-interview) die Frage, hakt bei deiner Antwort nach und schreibt eine Auswertung, die zitiert, was du gesagt hast.",
    },

    { t: "h2", text: "Fragen" },
    {
      t: "faq",
      items: [
        { q: "Ist er kostenlos?", a: "Ja. Es gibt kein Konto und kein Limit." },
        {
          q: "Wohin geht meine Antwort?",
          a: "Nirgendwohin. Die Prüfung läuft in deinem Browser, und diese Seite lädt nicht hoch, was du einfügst.",
        },
        {
          q: "Funktioniert er in anderen Sprachen?",
          a: "Nein. Er erkennt nur englische Wörter und Wendungen.",
        },
        {
          q: "Mit welchen Fragen sollte ich ihn testen?",
          a: "Mit jeder Frage nach einem Ereignis in der Vergangenheit. Eine Liste mit 30 steht im Ratgeber zu [verhaltensbasierten Interviewfragen](/guides/behavioral-interview-questions).",
        },
      ],
    },
  ],
};

export default page;
