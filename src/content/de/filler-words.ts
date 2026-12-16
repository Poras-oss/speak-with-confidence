import type { PageContent } from "../types";

const page: PageContent = {
  title: "Füllwörter (Filler Words): Bedeutung, Liste, Beispiele",
  description:
    "Was Füllwörter sind, eine Liste der häufigsten englischen mit Beispielen, warum wir sie benutzen und was die Forschung über ihre Wirkung auf Zuhörer sagt.",
  h1: "Füllwörter: Bedeutung, Liste und Beispiele",
  lead: "Füllwörter (englisch „filler words“) sind Laute und kurze Wörter wie um, uh, like und you know (etwa „ähm“, „äh“, „so“ und „weißt du“), die eine Lücke füllen, während jemand plant, was er als Nächstes sagt. Jeder benutzt sie. Im normalen Gespräch sind etwa 6 von 100 Wörtern in irgendeiner Form unflüssig.",
  closing:
    "Ein Mock-Interview zählt deine Füllwörter Antwort für Antwort. So siehst du, bei welchen Fragen sie auftauchen.",
  blocks: [
    { t: "h2", text: "Was Füllwörter sind" },
    {
      t: "p",
      text: "In der Linguistik heißen sie Disfluenzen, also Unflüssigkeiten. Eine Studie mit aufgezeichneten Zweiergesprächen hat gemessen, wie oft sie vorkommen, und spätere Übersichtsarbeiten, die sich darauf stützen, nennen eine Rate von etwa 6 pro 100 Wörter.[^1] Dieselbe Studie ergab, dass Menschen unflüssiger sprachen, wenn sie diejenigen waren, die Anweisungen gaben, und wenn sie abstrakte Formen beschrieben. Das sind die schwierigeren Aufgaben.",
    },

    { t: "h2", text: "Zwei Arten von Füllwörtern" },
    {
      t: "p",
      text: "Die Forschung trennt gefüllte Pausen von Diskursmarkern. Gefüllte Pausen sind die Laute: um und uh. Diskursmarker sind echte Wörter, die als Polster dienen: like, you know und I mean (ich meine).",
    },
    {
      t: "p",
      text: "Eine Analyse von 263 Transkripten aus fünf Studien ergab, dass sich die beiden unterschiedlich verhalten. Gefüllte Pausen kamen bei Männern und Frauen ähnlich häufig vor. Diskursmarker waren häufiger bei Frauen, bei jüngeren Sprechern und bei Menschen mit höheren Werten für Gewissenhaftigkeit.[^2] Die Autoren erklären den letzten Befund damit, dass gewissenhafte Menschen genauer darauf achten, ob ihr Gegenüber folgen kann.",
    },

    { t: "h2", text: "Liste von Füllwörtern mit Beispielen" },
    {
      t: "table",
      head: ["Füllwort", "Art", "Beispiel"],
      rows: [
        [
          "um, uh, er, hmm",
          "Gefüllte Pause",
          `"I worked on, um, the payments team." (Ich habe, ähm, im Payments-Team gearbeitet.)`,
        ],
        [
          "like",
          "Diskursmarker",
          `"It was, like, a really tight deadline." (Das war, so, eine echt knappe Deadline.)`,
        ],
        [
          "you know",
          "Diskursmarker",
          `"We had to, you know, start again." (Wir mussten, weißt du, noch mal von vorn anfangen.)`,
        ],
        [
          "I mean",
          "Diskursmarker",
          `"I mean, it worked in the end." (Ich meine, am Ende hat es funktioniert.)`,
        ],
        ["so", "Satzeinstieg", `"So, I joined in 2023." (Also, ich bin 2023 dazugekommen.)`],
        [
          "basically",
          "Polsterwort",
          `"Basically, I built the dashboard." (Im Grunde habe ich das Dashboard gebaut.)`,
        ],
        [
          "actually",
          "Polsterwort",
          `"I actually led that project." (Ich habe das Projekt eigentlich geleitet.)`,
        ],
        [
          "literally",
          "Polsterwort",
          `"We literally had two days." (Wir hatten buchstäblich zwei Tage.)`,
        ],
        [
          "kind of, sort of",
          "Abschwächung",
          `"I kind of managed the team." (Ich habe das Team irgendwie geleitet.)`,
        ],
        [
          "right? okay?",
          "Rückversicherung",
          `"We shipped it on Friday, right?" (Wir haben es am Freitag ausgeliefert, ne?)`,
        ],
        ["well", "Satzeinstieg", `"Well, that depends." (Nun, das kommt darauf an.)`],
        [
          "just",
          "Abschwächung",
          `"I just wanted to add one point." (Ich wollte nur noch einen Punkt ergänzen.)`,
        ],
      ],
    },
    {
      t: "p",
      text: "Die meisten Wörter in den unteren Zeilen sind oft ganz normale Wörter. Der Test ist, ob der Satz dasselbe bedeutet, wenn du das Wort streichst.",
    },

    { t: "h2", text: "Warum Menschen um sagen" },
    {
      t: "p",
      text: "Die bekannteste Erklärung stammt von Herbert Clark und Jean Fox Tree. Auf Grundlage einer großen Sammlung aufgezeichneter britischer Gespräche argumentierten sie, dass uh und um Wörter sind, die Sprecher bewusst wählen: uh kündigt eine kurze Verzögerung an und um eine längere.[^3] Nach dieser Sicht sagt um dem Zuhörer: „Ich bin noch dran, warte auf mich.“",
    },
    {
      t: "p",
      text: "Nicht alle teilen diese Sicht. Eine Studie von 2005 zu Interviews mit einer einzelnen Person des öffentlichen Lebens ergab, dass die Pausen nach uh und nach um etwa gleich lang waren, und kam zu dem Schluss, dass die beiden keine unterschiedlichen Verzögerungen anzeigen.[^4] So oder so tauchen Füllwörter meist dort auf, wo jemand plant, was als Nächstes kommt.",
    },

    { t: "h2", text: "Sind Füllwörter schlecht?" },
    { t: "p", text: "Die Befunde weisen in zwei Richtungen." },
    {
      t: "p",
      text: "Dem Gedächtnis des Zuhörers helfen Füllwörter möglicherweise. In einem Experiment erinnerten sich Menschen besser an Teile einer Geschichte, wenn diese Teile auf ein um oder uh folgten, als wenn flüssig gesprochen wurde, und ein Husten an derselben Stelle verschlechterte die Erinnerung.[^5] Ein späterer Versuch, das Ergebnis zu wiederholen, fand den Vorteil nicht. Betrachte die Frage also als offen.",
    },
    {
      t: "p",
      text: "Für den Eindruck, den der Sprecher macht, sind Füllwörter schädlich. Ein Experiment mit frei gesprochener Sprache ergab, dass gefüllte Pausen die Einschätzung der Zuhörer senkten, wie vorbereitet und wie sicher der Sprecher war, selbst wenn es sich um einen Experten handelte.[^6]",
    },
    {
      t: "p",
      text: "Die am häufigsten zitierte Zahl stammt von Quantified Communications, einem Unternehmen für Sprachanalyse: Der durchschnittliche Sprecher benutzt etwa fünf Füllwörter pro Minute, und das Optimum liegt bei etwa einem.[^7] Das sind die eigenen Daten eines Unternehmens, keine begutachtete Studie, aber sie liefern ein brauchbares Ziel.",
    },

    { t: "h2", text: "Füllwörter im Vorstellungsgespräch" },
    {
      t: "p",
      text: "Im Vorstellungsgespräch kostet es am meisten, als weniger vorbereitet und weniger sicher eingeschätzt zu werden. Das Ziel sind weniger Füllwörter an den Stellen, auf die es ankommt: im ersten Satz jeder Antwort und in dem Moment, in dem du ein Ergebnis nennst. Ein Füllwort mitten in einer langen Antwort fällt niemandem auf.",
    },
    {
      t: "ul",
      items: [
        "Zähle deine mit dem [Füllwort-Zähler](/tools/filler-word-counter).",
        "Lies danach, [wie du aufhörst, um zu sagen](/guides/how-to-stop-saying-um).",
      ],
    },

    { t: "h2", text: "Fragen" },
    {
      t: "faq",
      items: [
        {
          q: "Was bedeutet Füllwort?",
          a: "Ein Füllwort ist ein Laut oder Wort, das beim Sprechen eine Lücke füllt, während der Sprecher entscheidet, was er als Nächstes sagt. Zur Bedeutung des Satzes trägt es nichts bei. Um, uh, like und you know sind die bekanntesten Beispiele im Englischen.",
        },
        {
          q: "Ist „like“ immer ein Füllwort?",
          a: "Nein. In „I like this role“ (Mir gefällt diese Stelle) ist es ein Verb, und in „it works like a queue“ (Es funktioniert wie eine Warteschlange) ist es ein Vergleich. Ein Füllwort ist es dann, wenn der Satz ohne es dasselbe bedeutet.",
        },
        {
          q: "Sind Füllwörter unprofessionell?",
          a: "Ein paar sind normal, und Zuhörer bemerken sie selten. Experimente zeigen, dass häufige gefüllte Pausen einen Sprecher weniger vorbereitet und weniger sicher klingen lassen, und das zählt im Vorstellungsgespräch.",
        },
        {
          q: "Gibt es Füllwörter auch in anderen Sprachen?",
          a: "Ja, allerdings unterscheiden sich die Laute von Sprache zu Sprache. Dieser Ratgeber und unser Zähler behandeln nur Englisch.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Bortfeld, Leon, Bloom, Schober und Brennan (2001), Language and Speech 44(2)",
      title:
        "Disfluency rates in conversation: effects of age, relationship, topic, role, and gender",
      url: "https://researchconnect.stonybrook.edu/en/publications/disfluency-rates-in-conversation-effects-of-age-relationship-topi/",
      note: "Begutachtet (Peer-Review). Die Rate von etwa 6 pro 100 Wörter ist die Zahl, die spätere Übersichtsarbeiten aus dieser und verwandten Studien zitieren.",
    },
    {
      by: "Laserna, Seih und Pennebaker (2014), Journal of Language and Social Psychology, zusammengefasst von der British Psychological Society",
      title: "Links between use of speech fillers and personality",
      url: "https://www.bps.org.uk/research-digest/i-mean-you-know-im-conscientious-person-links-between-use-speech-fillers-and",
      note: "Die Zusammenfassung weist darauf hin, dass der Zusammenhang mit der Persönlichkeit ein Zufallsbefund sein könnte.",
    },
    {
      by: "Clark und Fox Tree (2002), Cognition 84",
      title: "Using uh and um in spontaneous speaking",
      url: "https://gwern.net/doc/psychology/linguistics/2002-clark-2.pdf",
      note: "Begutachtet (Peer-Review). Später von O'Connell und Kowal (2005) bestritten.",
    },
    {
      by: "Language Log, University of Pennsylvania",
      title: "On thee-yuh fillers uh and um",
      url: "https://languagelog.ldc.upenn.edu/nll/?p=15718",
      note: "Diskussion der Belege für und gegen die Verzögerungsthese.",
    },
    {
      by: "Fraundorf und Watson (2011), Journal of Memory and Language 65(2), zusammengefasst vom Beckman Institute",
      title: "Speech fillers and listener recall",
      url: "https://beckman.illinois.edu/news/2012/01/watsonspeechfillers",
      note: "Eine teilweise Replikation von Muhlack und Kollegen aus dem Jahr 2021 fand denselben Vorteil nicht.",
    },
    {
      by: "University of California eScholarship",
      title: "Filled pauses and perceived speaker readiness and certainty",
      url: "https://escholarship.org/uc/item/8579j2fh",
    },
    {
      by: "Noah Zandan, Harvard Business Review (2018)",
      title: 'How to stop saying "um," "ah," and "you know"',
      url: "https://hbr.org/2018/08/how-to-stop-saying-um-ah-and-you-know",
      note: "Die Zahlen stammen von Quantified Communications, einem Unternehmen für Sprachanalyse, und sind nicht begutachtet.",
    },
  ],
};

export default page;
