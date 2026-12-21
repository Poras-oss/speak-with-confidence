import type { PageContent } from "../types";

const page: PageContent = {
  title: "STAR-Methode im Vorstellungsgespräch: Beispiele, Vorlage",
  description:
    "Die STAR-Methode erklärt: wie lang jeder Teil sein sollte, eine Vorlage zum Ausfüllen, drei Beispiele und die Fehler, die eine STAR-Antwort schwächen.",
  h1: "STAR-Methode im Vorstellungsgespräch: Beispiele und Vorlage",
  lead: "Mit der STAR-Methode beantwortest du Interviewfragen zu früheren Erfahrungen in vier Teilen: Situation, Task, Action und Result, also Situation, Aufgabe, Handlung und Ergebnis. Verwende etwa zwei Sätze auf die ersten beiden Teile und die meiste Zeit auf die Handlung, und schließ mit einem Ergebnis, in dem eine Zahl steht.",
  closing:
    "Schreib eine STAR-Antwort und sprich sie dann laut vor einem Interviewer, der fragt, was du ausgelassen hast.",
  blocks: [
    { t: "h2", text: "Wofür STAR steht" },
    {
      t: "table",
      head: ["Teil", "Was du sagst", "Anteil an der Antwort"],
      rows: [
        ["Situation","Wo und wann das passiert ist, in ein oder zwei Sätzen.", "Etwa 10 %"],
        ["Task (Aufgabe)", "Wofür du verantwortlich warst, oder das Ziel.", "Etwa 10 %"],
        [
          "Action (Handlung)",
          "Was du getan hast, Schritt für Schritt. Sag „I“ (ich), nicht „we“ (wir).",
          "Etwa 60 %",
        ],
        ["Result (Ergebnis)", "Was sich geändert hat, mit einer Zahl, und was du gelernt hast.", "Etwa 20 %"],
      ],
    },
    {
      t: "p",
      text: "Die Anteile sind Richtwerte. Sie folgen dem verbreiteten Rat, dass die Handlung den größten Teil der Antwort einnehmen sollte, bis zu 60 % der Redezeit.[^1]",
    },

    { t: "h2", text: "Woher die Methode kommt" },
    {
      t: "p",
      text: "DDI, ein Beratungsunternehmen für Führungskräfteentwicklung, gibt an, STAR 1974 als Teil von Targeted Selection eingeführt zu haben, seinem System für verhaltensbasierte Interviews.[^2] Karrierezentren an Universitäten bringen Bewerbern die Methode heute als übliche Gliederung für die Antwort auf eine Verhaltensfrage bei.[^4]",
    },
    {
      t: "p",
      text: "Fragen nach früherem Verhalten sagen die Arbeitsleistung laut einer Metaanalyse von Interviewstudien besser vorher als Fragen danach, was du tun würdest.[^3] Deshalb stellen Interviewer sie weiterhin.",
    },

    { t: "h2", text: "Eine Vorlage zum Ausfüllen" },
    {
      t: "ol",
      items: [
        `Situation: "At [company or course], in [month and year], [what was happening]." (Bei [Unternehmen oder Kurs], im [Monat und Jahr], [was gerade los war].)`,
        `Task: "I was responsible for [goal], and the problem was [obstacle]." (Ich war für [Ziel] verantwortlich, und das Problem war [Hindernis].)`,
        `Action: "First I [step]. Then I [step]. When [complication], I [step]." (Zuerst habe ich [Schritt]. Dann habe ich [Schritt]. Als [Komplikation], habe ich [Schritt].)`,
        `Result: "As a result, [number changed from X to Y]. Since then I [what you do differently]." (Dadurch [Zahl von X auf Y verändert]. Seitdem [was du anders machst].)`,
      ],
    },
    {
      t: "p",
      text: "Füg deinen Entwurf in den [STAR-Antwort-Checker](/tools/star-answer-checker) ein. Er zeigt, welche Teile er findet und wie lange du für die Antwort beim Sprechen brauchst.",
    },

    { t: "h2", text: "Drei ausgearbeitete Beispiele" },
    {
      t: "h3",
      text: "Mit Berufserfahrung: „Tell me about a time you improved a process“ (Erzählen Sie von einer Situation, in der Sie einen Prozess verbessert haben)",
    },
    {
      t: "answer",
      text: `"At my last company, in early 2026, our release process took a full day and failed about one time in four. I owned the deployment pipeline. I timed each stage for two weeks and found that manual database checks took five of the eight hours. I wrote scripts for the three checks we ran every time, added them to the pipeline, and kept one manual review for schema changes. As a result, releases dropped from eight hours to ninety minutes and failures fell to about one in twenty. Since then I measure a process before I change it."\n\n(Bei meinem letzten Arbeitgeber dauerte unser Release-Prozess Anfang 2026 einen ganzen Tag und schlug etwa jedes vierte Mal fehl. Ich war für die Deployment-Pipeline verantwortlich. Zwei Wochen lang habe ich die Dauer jeder Stufe gemessen und festgestellt, dass manuelle Datenbankprüfungen fünf der acht Stunden kosteten. Ich habe Skripte für die drei Prüfungen geschrieben, die wir jedes Mal durchführten, sie in die Pipeline eingebaut und ein manuelles Review für Schemaänderungen beibehalten. Dadurch sank die Dauer eines Releases von acht Stunden auf neunzig Minuten, und die Fehlschläge gingen auf etwa einen von zwanzig zurück. Seitdem messe ich einen Prozess, bevor ich ihn ändere.)`,
    },
    {
      t: "h3",
      text: "Berufseinsteiger: „Tell me about a time you worked in a team“ (Erzählen Sie von einer Situation, in der Sie im Team gearbeitet haben)",
    },
    {
      t: "answer",
      text: `"In my final-year project, four of us built an attendance app for our department, and two weeks before the deadline we had no working login. I was responsible for the backend. I listed what was blocking each person, found that we were all waiting on one database design, and proposed we freeze it that evening. I then paired with the teammate building the login screen for two days until it worked. We submitted on time, the department used the app for the next semester, and I learned to settle shared decisions early."\n\n(In meinem Abschlussprojekt haben wir zu viert eine Anwesenheits-App für unseren Fachbereich gebaut, und zwei Wochen vor der Abgabe hatten wir keinen funktionierenden Login. Ich war für das Backend verantwortlich. Ich habe aufgelistet, was jeden Einzelnen blockierte, festgestellt, dass wir alle auf ein Datenbankdesign warteten, und vorgeschlagen, es noch am selben Abend festzuschreiben. Danach habe ich zwei Tage lang mit dem Teamkollegen, der den Login-Screen baute, im Pair gearbeitet, bis er funktionierte. Wir haben pünktlich abgegeben, der Fachbereich hat die App im folgenden Semester genutzt, und ich habe gelernt, gemeinsame Entscheidungen früh zu klären.)`,
    },
    {
      t: "h3",
      text: "Mit Kundenkontakt: „Tell me about a difficult customer“ (Erzählen Sie von einem schwierigen Kunden)",
    },
    {
      t: "answer",
      text: `"Last year a client called three times in one morning because an invoice had been charged twice. I handled their account. I confirmed the duplicate in our billing system while they were on the line, told them the refund would take three working days, and emailed the confirmation before we hung up. I then checked their other invoices and found a second duplicate they had not noticed. Both were refunded that week, the client renewed two months later, and I reported the bug that had caused it."\n\n(Im vergangenen Jahr rief ein Kunde an einem Vormittag dreimal an, weil eine Rechnung doppelt abgebucht worden war. Ich habe sein Konto betreut. Noch während des Telefonats habe ich die doppelte Abbuchung in unserem Abrechnungssystem bestätigt, ihm gesagt, dass die Erstattung drei Werktage dauert, und die Bestätigung per E-Mail geschickt, bevor wir aufgelegt haben. Danach habe ich seine anderen Rechnungen geprüft und eine zweite doppelte Abbuchung gefunden, die er nicht bemerkt hatte. Beide wurden in derselben Woche erstattet, der Kunde hat zwei Monate später verlängert, und ich habe den Bug gemeldet, der das verursacht hatte.)`,
    },

    { t: "h2", text: "Eine schwache STAR-Antwort und die Nachfrage darauf" },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "Our team was behind on a project, so we all worked hard, communicated better, and we delivered it on time.\n\n(Unser Team lag bei einem Projekt im Rückstand, also haben wir alle hart gearbeitet, besser kommuniziert und es pünktlich geliefert.)",
        },
        {
          who: "i",
          text: "What did you personally do that changed the outcome?\n\n(Was haben Sie persönlich getan, das das Ergebnis verändert hat?)",
        },
      ],
      caption: "Die Antwort hat eine Situation und ein Ergebnis und keine Handlung.",
    },

    { t: "h2", text: "Fehler, die eine STAR-Antwort schwächen" },
    {
      t: "ul",
      items: [
        "Zu viel Situation. Wenn du nach dreißig Sekunden noch den Hintergrund schilderst, kürze.",
        "Durchgehend „we“ (wir). Der Interviewer stellt dich ein, also sag, was du getan hast.",
        "Kein Ergebnis oder ein Ergebnis ohne Zahl. „It went well“ (Es lief gut) ist kein Ergebnis.",
        "Ein Ergebnis, das nicht deines ist. Wenn es auch ohne dich so gekommen wäre, nimm eine andere Geschichte.",
        "Aufsagen. Lern die vier Punkte und sag sie jedes Mal mit frischen Worten.",
      ],
    },

    { t: "h2", text: "Varianten, die dir begegnen können" },
    {
      t: "p",
      text: "CAR (challenge, action, result, also Herausforderung, Handlung, Ergebnis) fasst Situation und Aufgabe zusammen. STAR-L oder STARR ergänzt am Ende, was du gelernt hast, oder eine Reflexion. Die Idee ist dieselbe, und eine Antwort, die für eine Variante funktioniert, funktioniert auch für die anderen.",
    },

    { t: "h2", text: "Wann du STAR verwendest und wann nicht" },
    {
      t: "p",
      text: "Verwende die Methode für jede Frage nach einem Ereignis in der Vergangenheit: für [verhaltensbasierte Interviewfragen](/guides/behavioral-interview-questions) und für „tell me about a project“ (Erzählen Sie von einem Projekt) in Fachrunden. Zwing sie keinen Fragen nach Meinungen oder Plänen auf, etwa „why do you want this role“ (Warum möchten Sie diese Stelle) oder „where do you see yourself in five years“ (Wo sehen Sie sich in fünf Jahren). Die brauchen eine direkte Antwort.",
    },

    { t: "h2", text: "Fragen" },
    {
      t: "faq",
      items: [
        {
          q: "Wofür steht STAR?",
          a: "Situation, Task, Action, Result, auf Deutsch Situation, Aufgabe, Handlung, Ergebnis.",
        },
        {
          q: "Wie lang sollte eine STAR-Antwort sein?",
          a: "Gesprochen ein bis zwei Minuten, das sind ungefähr 150 bis 300 Wörter.",
        },
        {
          q: "Was ist der Unterschied zwischen Situation und Aufgabe?",
          a: "Die Situation ist der Hintergrund, den jeder beschreiben könnte. Die Aufgabe ist deine eigene Verantwortung darin. Wenn dir die Trennung schwerfällt, gib beiden je einen Satz und geh weiter.",
        },
        {
          q: "Kann ich STAR in einer schriftlichen Bewerbung verwenden?",
          a: "Ja. Die Methode passt zu Kompetenzfragen in Bewerbungsformularen. Behalte dieselben Anteile bei und bleib innerhalb der Wortgrenze.",
        },
        {
          q: "Was, wenn das Ergebnis schlecht war?",
          a: "Sag das, und sag dann, was du gelernt und was du geändert hast. Ein klarer Bericht über einen Misserfolg ist auf viele Verhaltensfragen eine gute Antwort.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Built In",
      title: "How to use the STAR interview method to land a job",
      url: "https://builtin.com/articles/star-method",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "Die eigene Darstellung des Unternehmens zur Herkunft der Methode.",
    },
    {
      by: "Taylor und Small (2002), Journal of Occupational and Organizational Psychology 75",
      title:
        "Asking applicants what they would do versus what they did do: a meta-analytic comparison of situational and past behaviour employment interview questions",
      url: "https://doi.org/10.1348/096317902320369712",
      note: "Begutachtete Metaanalyse (Peer-Review).",
    },
    {
      by: "MIT Career Advising and Professional Development",
      title: "Using the STAR method for your next behavioral interview",
      url: "https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews",
    },
  ],
};

export default page;
