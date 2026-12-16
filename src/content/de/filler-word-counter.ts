import type { PageContent } from "../types";

const page: PageContent = {
  title: "Füllwort-Zähler: kostenlos, ohne Anmeldung",
  description:
    "Füge ein Transkript ein oder sprich ins Mikrofon und zähle jedes um, like und you know. Kostenlos, läuft in deinem Browser, kein Konto nötig.",
  h1: "Füllwort-Zähler",
  lead: "Füge ein Transkript ein oder drück auf „Sprechen“ und rede los. Der Zähler markiert jedes um, uh, like und you know (englische Füllwörter, etwa „ähm“, „äh“, „so“ und „weißt du“) und sagt dir, wie viele du pro 100 Wörter benutzt hast. Er ist kostenlos und braucht kein Konto.",
  closing:
    "Der Zähler zeigt, wie viele Füllwörter du benutzt hast. Ein Mock-Interview zeigt, bei welchen Fragen sie auftauchen.",
  blocks: [
    { t: "tool", id: "filler-counter" },

    { t: "h2", text: "So benutzt du ihn" },
    {
      t: "ol",
      items: [
        "Such dir eine Interviewfrage aus, mit der du rechnest, zum Beispiel „tell me about yourself“ (Erzählen Sie etwas über sich), und drück auf „Sprechen“. Antworte etwa eine Minute lang und drück dann auf „Stopp“.",
        "Lies den markierten Text. Farbig hinterlegte Stellen sind Füllwörter. Unterstrichene Wörter solltest du selbst prüfen.",
        "Beantworte dieselbe Frage noch einmal und vergleiche die beiden Zählungen.",
      ],
    },
    {
      t: "p",
      text: "Wenn du schon ein Transkript aus einer Meeting-Aufnahme oder einer Übungsrunde hast, füge es einfach ein.",
    },

    { t: "h2", text: "Was als Füllwort zählt" },
    {
      t: "p",
      text: "Ein Füllwort ist ein Laut oder Wort, das dir den Platz freihält, während du überlegst, was du als Nächstes sagst. Der Zähler teilt sie in zwei Gruppen ein.",
    },
    {
      t: "ul",
      items: [
        "Jedes Mal gezählt: um, uh, er, hmm, you know, I mean, basically, literally und actually (etwa „ähm“, „äh“, „öh“, „hm“, „weißt du“, „ich meine“, „im Grunde“, „buchstäblich“ und „eigentlich“).",
        "Zur eigenen Prüfung markiert: like, so, right, well, just, kind of und sort of (etwa „so“, „also“, „ne?“, „nun“, „nur“, „irgendwie“ und „sozusagen“). Das sind oft ganz normale Wörter. In „I like the role“ (Mir gefällt die Stelle) steckt kein Füllwort, in „it was, like, really hard“ (Es war, so, echt schwer) schon.",
      ],
    },
    {
      t: "p",
      text: "Die zweite Gruppe bleibt aus der Hauptzählung heraus, damit normale Sätze die Zahl nicht aufblähen.",
    },

    { t: "h2", text: "Wie du weniger davon benutzt" },
    {
      t: "p",
      text: "Füllwörter kommen, wenn dein Mund schneller ist als dein Denken. Den Anfang jeder Antwort zu verlangsamen bringt am meisten.",
    },
    {
      t: "ul",
      items: [
        "Mach eine Pause, wo sonst das Füllwort käme. Eine Sekunde Stille fühlt sich für dich lang an und klingt für dein Gegenüber normal.",
        "Leg deinen ersten Satz fest, bevor du den Mund aufmachst. Viele Antworten beginnen nur deshalb mit „so, um“ (also, ähm), weil jemand losgeredet hat, bevor die Richtung klar war.",
        "Finde deine eine Angewohnheit. Die Liste oben zeigt meist ein einzelnes Wort, das den größten Schaden anrichtet, und dieses eine Wort wirst du leichter los als Füllwörter im Allgemeinen.",
        "Übe die Antworten, die du geben wirst. Füllwörter häufen sich bei Fragen, die du noch nie laut beantwortet hast.",
      ],
    },
    {
      t: "p",
      text: "Ein [Mock-Interview mit Stimme](/voice-mock-interview) zählt die Füllwörter für jede Antwort und gibt sie pro Minute an, zusammen mit deinem Tempo und deinen Pausen. So siehst du, welche Fragen sie auslösen.",
    },

    { t: "h2", text: "Fragen" },
    {
      t: "faq",
      items: [
        {
          q: "Ist der Zähler kostenlos?",
          a: "Ja. Es gibt kein Konto und kein Limit.",
        },
        {
          q: "Wohin geht mein Text?",
          a: "Gezählt wird in deinem Browser, und diese Seite lädt nicht hoch, was du tippst oder einfügst. Wenn du auf „Sprechen“ drückst, wandelt die Spracherkennung deines Browsers den Ton in Text um, und in Chrome läuft dieser Schritt über Server von Google.",
        },
        {
          q: "Warum hat er einige meiner ums übersehen?",
          a: "Spracherkennung lässt um und uh oft weg, weil sie darauf ausgelegt ist, sauberen Text zu liefern. Füllwörter, die echte Wörter sind, etwa like, you know und basically, kommen zuverlässig durch. Für eine genaue Zählung von um und uh füge ein Transkript ein, das Wort für Wort abgetippt wurde.",
        },
        {
          q: "Wie viele Füllwörter sind zu viele?",
          a: "Eine allgemein anerkannte Zahl gibt es nicht. Ein paar in einer Antwort von zwei Minuten fallen nicht auf. Was Zuhörern auffällt, ist ein Füllwort am Anfang jedes Satzes oder immer wieder dasselbe. Vergleiche deine Zahl mit deinem eigenen letzten Versuch.",
        },
        {
          q: "Funktioniert er in anderen Sprachen?",
          a: "Er kennt nur englische Füllwörter.",
        },
      ],
    },
  ],
};

export default page;
