import type { PageContent } from "../types";

const page: PageContent = {
  title: "Verhaltensbasierte Interviewfragen mit Beispielantworten",
  description:
    "30 verhaltensbasierte Interviewfragen, geordnet nach der geprüften Fähigkeit, vier Beispielantworten nach STAR und die Nachfragen dazu. Mit Studienquellen.",
  h1: "Verhaltensbasierte Interviewfragen (behavioral interview questions) und Antworten",
  lead: "Verhaltensbasierte Interviewfragen (behavioral interview questions) fragen, was du in einer echten Situation getan hast, und beginnen meist mit „tell me about a time“ (Erzählen Sie von einer Situation). Unten stehen 30 davon, geordnet nach der geprüften Fähigkeit, dazu vier Beispielantworten und die Nachfragen, mit denen Interviewer sie prüfen.",
  closing:
    "Such dir fünf davon aus und beantworte sie laut. Der Interviewer stellt die Nachfragen, die eine Liste nicht stellen kann.",
  blocks: [
    { t: "h2", text: "Was eine Verhaltensfrage ist" },
    {
      t: "p",
      text: "Eine Verhaltensfrage verlangt ein konkretes Ereignis aus der Vergangenheit: „Tell me about a time you missed a deadline.“ (Erzählen Sie von einer Situation, in der Sie eine Frist verpasst haben.) Eine situative Frage will wissen, was du tun würdest: „What would you do if you were about to miss a deadline?“ (Was würden Sie tun, wenn Sie kurz davor wären, eine Frist zu verpassen?) Die erste prüft, was du getan hast, die zweite, was du nach eigener Aussage tun würdest.",
    },
    {
      t: "p",
      text: "Eine Metaanalyse, die beide verglich, ergab: Fragen nach früherem Verhalten sagten die Arbeitsleistung besser vorher als situative Fragen, wenn die Antworten anhand festgelegter Bewertungsskalen bewertet wurden, mit Validitäten von 0,63 und 0,47.[^1] Strukturierte Interviews aus solchen Fragen gelten unter den gängigen Auswahlverfahren als stärkster Prädiktor für die Arbeitsleistung.[^2]",
    },

    { t: "h2", text: "30 verhaltensbasierte Interviewfragen nach Fähigkeit" },
    {
      t: "table",
      head: ["Fähigkeit", "Fragen"],
      rows: [
        [
          "Teamarbeit",
          "Tell me about a time you worked with someone difficult (Erzählen Sie von einer Situation, in der Sie mit einer schwierigen Person zusammengearbeitet haben). Describe a team project that went well and your part in it (Beschreiben Sie ein Teamprojekt, das gut lief, und Ihren Anteil daran). Tell me about a time you helped a teammate who was struggling (Erzählen Sie von einer Situation, in der Sie einem Teamkollegen geholfen haben, der nicht weiterkam). Describe a time you disagreed with your team's decision (Beschreiben Sie eine Situation, in der Sie mit der Entscheidung Ihres Teams nicht einverstanden waren).",
        ],
        [
          "Konflikte",
          "Tell me about a disagreement with your manager (Erzählen Sie von einer Meinungsverschiedenheit mit Ihrer Führungskraft). Describe a time you had to give difficult feedback (Beschreiben Sie eine Situation, in der Sie schwieriges Feedback geben mussten). Tell me about a time you received criticism you thought was unfair (Erzählen Sie von einer Situation, in der Sie Kritik bekamen, die Sie für unfair hielten). Describe a conflict between two colleagues that you helped resolve (Beschreiben Sie einen Konflikt zwischen zwei Kollegen, bei dessen Lösung Sie geholfen haben).",
        ],
        [
          "Führung",
          "Tell me about a time you led without formal authority (Erzählen Sie von einer Situation, in der Sie ohne formale Weisungsbefugnis geführt haben). Describe a time you had to motivate others (Beschreiben Sie eine Situation, in der Sie andere motivieren mussten). Tell me about a decision you made that was unpopular (Erzählen Sie von einer Entscheidung, die Sie getroffen haben und die unbeliebt war). Describe a time you delegated something important (Beschreiben Sie eine Situation, in der Sie etwas Wichtiges delegiert haben).",
        ],
        [
          "Problemlösung",
          "Tell me about the hardest problem you have solved (Erzählen Sie vom schwierigsten Problem, das Sie gelöst haben). Describe a time you had to decide with incomplete information (Beschreiben Sie eine Situation, in der Sie mit unvollständigen Informationen entscheiden mussten). Tell me about a time you found the root cause of a recurring issue (Erzählen Sie von einer Situation, in der Sie die eigentliche Ursache eines wiederkehrenden Problems gefunden haben). Describe a time your first solution did not work (Beschreiben Sie eine Situation, in der Ihre erste Lösung nicht funktioniert hat).",
        ],
        [
          "Scheitern und Lernen",
          "Tell me about a time you failed (Erzählen Sie von einer Situation, in der Sie gescheitert sind). Describe a mistake you made and how you handled it (Beschreiben Sie einen Fehler, den Sie gemacht haben, und wie Sie damit umgegangen sind). Tell me about a time you missed a deadline (Erzählen Sie von einer Situation, in der Sie eine Frist verpasst haben). Describe feedback that changed how you work (Beschreiben Sie ein Feedback, das Ihre Arbeitsweise verändert hat).",
        ],
        [
          "Druck und Prioritäten",
          "Tell me about a time you had too much to do (Erzählen Sie von einer Situation, in der Sie zu viel zu tun hatten). Describe a time priorities changed suddenly (Beschreiben Sie eine Situation, in der sich die Prioritäten plötzlich geändert haben). Tell me about working under a tight deadline (Erzählen Sie von der Arbeit unter einer knappen Frist). Describe a time you had to say no (Beschreiben Sie eine Situation, in der Sie Nein sagen mussten).",
        ],
        [
          "Eigeninitiative",
          "Tell me about something you improved without being asked (Erzählen Sie von etwas, das Sie unaufgefordert verbessert haben). Describe a time you learned a new skill quickly (Beschreiben Sie eine Situation, in der Sie eine neue Fähigkeit schnell gelernt haben). Tell me about a goal you set and reached (Erzählen Sie von einem Ziel, das Sie sich gesetzt und erreicht haben).",
        ],
        [
          "Kunden und Stakeholder",
          "Tell me about a time you dealt with an unhappy customer (Erzählen Sie von einer Situation, in der Sie mit einem unzufriedenen Kunden zu tun hatten). Describe a time you had to explain something technical to a non-technical person (Beschreiben Sie eine Situation, in der Sie einem Laien etwas Technisches erklären mussten). Tell me about a time you persuaded someone to change their mind (Erzählen Sie von einer Situation, in der Sie jemanden dazu gebracht haben, seine Meinung zu ändern).",
        ],
      ],
    },

    { t: "h2", text: "So antwortest du: STAR" },
    {
      t: "p",
      text: "Die übliche Struktur ist STAR: Situation, Task, Action, Result, also Situation, Aufgabe, Handlung, Ergebnis. DDI gibt an, das Format 1974 mit seinem Interviewsystem Targeted Selection eingeführt zu haben.[^3] Halte Situation und Aufgabe kurz und verwende den größten Teil der Antwort auf das, was du getan hast. Ein Ratgeber setzt für die Handlung bis zu 60 % der Redezeit an.[^4] Die ganze Methode mit einer Vorlage steht im [Ratgeber zur STAR-Methode](/guides/star-method).",
    },

    { t: "h2", text: "Beispielantworten" },
    {
      t: "h3",
      text: "Tell me about a time you disagreed with your manager (Erzählen Sie von einer Situation, in der Sie mit Ihrer Führungskraft uneins waren)",
    },
    {
      t: "answer",
      text: `"My manager wanted to launch a pricing page on a Friday before a holiday week. I was the only engineer who would be on call, and I thought the risk was too high. I wrote up what could break and how long each fix would take, and asked for fifteen minutes to walk through it. We agreed to launch on the Tuesday with a feature flag. Two bugs came up that day, and both were fixed within the hour because the team was in the office."\n\n(Meine Führungskraft wollte eine Preisseite an einem Freitag vor einer Feiertagswoche live schalten. Ich war der einzige Entwickler, der Bereitschaft gehabt hätte, und hielt das Risiko für zu hoch. Ich habe aufgeschrieben, was kaputtgehen könnte und wie lange jeder Fix dauern würde, und um fünfzehn Minuten gebeten, um es durchzugehen. Wir haben uns auf den Dienstag geeinigt, mit einem Feature Flag. An dem Tag traten zwei Bugs auf, und beide waren innerhalb einer Stunde behoben, weil das Team im Büro war.)`,
    },
    {
      t: "h3",
      text: "Tell me about a time you failed (Erzählen Sie von einer Situation, in der Sie gescheitert sind)",
    },
    {
      t: "answer",
      text: `"In my first year I estimated a data migration at two weeks without checking the legacy schema. It took six, and it delayed another team's release. I told both managers in week two, as soon as I knew, and we cut the scope so the other team could ship. Since then I spend a day investigating before I give any estimate longer than a week, and I state what I have not checked."\n\n(In meinem ersten Jahr habe ich eine Datenmigration auf zwei Wochen geschätzt, ohne das alte Schema zu prüfen. Sie hat sechs gedauert und das Release eines anderen Teams verzögert. Ich habe es beiden Führungskräften in der zweiten Woche gesagt, sobald ich es wusste, und wir haben den Umfang gekürzt, damit das andere Team ausliefern konnte. Seitdem nehme ich mir einen Tag für die Analyse, bevor ich eine Schätzung von mehr als einer Woche abgebe, und ich sage dazu, was ich nicht geprüft habe.)`,
    },
    {
      t: "h3",
      text: "Describe a time you led without authority (Beschreiben Sie eine Situation, in der Sie ohne Weisungsbefugnis geführt haben)",
    },
    {
      t: "answer",
      text: `"Our on-call handovers were verbal, and incidents kept getting dropped between shifts. I had no say over the other teams' processes. I wrote a one-page handover template, used it myself for a month, and shared the two incidents it had caught. Three other teams adopted it within the quarter, and dropped incidents went from about four a month to one."\n\n(Unsere Übergaben im Bereitschaftsdienst liefen mündlich, und zwischen den Schichten gingen immer wieder Incidents verloren. Über die Prozesse der anderen Teams hatte ich nichts zu bestimmen. Ich habe eine einseitige Übergabevorlage geschrieben, sie einen Monat lang selbst benutzt und die zwei Incidents gezeigt, die sie aufgefangen hatte. Drei andere Teams haben sie innerhalb des Quartals übernommen, und die Zahl der verlorenen Incidents sank von etwa vier im Monat auf einen.)`,
    },
    {
      t: "h3",
      text: "Tell me about a time you worked under pressure (Erzählen Sie von einer Situation, in der Sie unter Druck gearbeitet haben)",
    },
    {
      t: "answer",
      text: `"A client moved a demo forward by a week while two of our five people were on leave. I listed every remaining task, marked the four the demo could not run without, and told the client which three features would be shown as mock-ups. We delivered those four working, the demo went ahead, and the client signed the next phase."\n\n(Ein Kunde hat eine Demo um eine Woche vorgezogen, während zwei unserer fünf Leute im Urlaub waren. Ich habe alle offenen Aufgaben aufgelistet, die vier markiert, ohne die die Demo nicht laufen konnte, und dem Kunden gesagt, welche drei Features als Mock-ups gezeigt würden. Diese vier haben wir funktionsfähig geliefert, die Demo fand statt, und der Kunde hat die nächste Phase unterschrieben.)`,
    },
    {
      t: "p",
      text: "Das sind Beispiele, die die Form zeigen. Deine Antworten sollten deine eigenen Ereignisse und Zahlen enthalten.",
    },

    { t: "h2", text: "Die Nachfragen, die eine Antwort auf eine Verhaltensfrage prüfen" },
    {
      t: "p",
      text: "Eine vorbereitete Geschichte ist leicht erzählt. Interviewer prüfen sie mit vertiefenden Nachfragen (probing questions), die die wichtigste Übersichtsarbeit zur Forschung über strukturierte Interviews als eigenes Thema behandelt.[^5] Rechne mit einigen davon:",
    },
    {
      t: "ul",
      items: [
        "What was your part, separate from the team's? (Was war Ihr Anteil, getrennt von dem des Teams?)",
        "What did you consider and reject? (Was haben Sie erwogen und verworfen?)",
        "How did you know it worked? (Woran haben Sie gemerkt, dass es funktioniert hat?)",
        "What would you do differently? (Was würden Sie anders machen?)",
        "What did the other person think of the outcome? (Wie fand die andere Person das Ergebnis?)",
      ],
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "We had a conflict about the design, but we talked it through and found a compromise.\n\n(Wir hatten einen Konflikt über das Design, aber wir haben es ausdiskutiert und einen Kompromiss gefunden.)",
        },
        {
          who: "i",
          text: "What exactly did you say to them?\n\n(Was genau haben Sie zu ihnen gesagt?)",
        },
      ],
      caption:
        "„We talked it through“ (Wir haben es ausdiskutiert) verdeckt die Handlung. Sag, was du gesagt oder getan hast.",
    },

    { t: "h2", text: "So bereitest du dich vor" },
    {
      t: "ol",
      items: [
        "Schreib sechs Geschichten aus den letzten drei Jahren auf: einen Konflikt, einen Misserfolg, einen Erfolg, eine Situation, in der du geführt hast, eine unter Druck und eine, in der du etwas gelernt hast.",
        "Notiere zu jeder die Zahl, die das Ergebnis belegt.",
        "Ordne die Geschichten den acht Fähigkeiten oben zu. Sechs gute Geschichten decken die meisten der 30 Fragen ab.",
        "Sprich jede in unter zwei Minuten laut. Ein [Mock-Interview mit Stimme](/voice-mock-interview) stellt die Fragen und hakt nach.",
      ],
    },
    {
      t: "p",
      text: "Fragen speziell für die HR-Runde findest du unter [Fragen im HR-Interview](/guides/hr-interview-questions).",
    },

    { t: "h2", text: "Fragen" },
    {
      t: "faq",
      items: [
        {
          q: "Was sind verhaltensbasierte Interviewfragen?",
          a: "Fragen dazu, wie du in einer bestimmten früheren Situation gehandelt hast. Sie beginnen meist mit „tell me about a time“ (Erzählen Sie von einer Situation) oder „describe a situation where“ (Beschreiben Sie eine Situation, in der).",
        },
        {
          q: "Wie lang sollte eine Antwort auf eine Verhaltensfrage sein?",
          a: "Ein bis zwei Minuten. Dauert sie länger, verliert der Interviewer den Faden, und du lässt keinen Raum für Nachfragen.",
        },
        {
          q: "Was, wenn ich keine Berufserfahrung habe?",
          a: "Nimm Studienprojekte, Praktika, Ehrenämter oder Nebenjobs. Der Interviewer achtet darauf, wie du gehandelt hast, und auch in einer Gruppenarbeit gibt es Konflikte, Fristen und Misserfolge.",
        },
        {
          q: "Kann ich dieselbe Geschichte für mehrere Fragen verwenden?",
          a: "Ja, in verschiedenen Interviews. Im selben Interview nimmst du jedes Mal eine andere Geschichte, damit der Interviewer mehr von deiner Erfahrung sieht.",
        },
        {
          q: "Darf ich über einen echten Misserfolg sprechen?",
          a: "Ja, und es wird erwartet. Wähle einen, bei dem die Ursache bei dir lag, der Schaden begrenzt war und du danach etwas geändert hast.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Taylor und Small (2002), Journal of Occupational and Organizational Psychology 75",
      title:
        "Asking applicants what they would do versus what they did do: a meta-analytic comparison of situational and past behaviour employment interview questions",
      url: "https://doi.org/10.1348/096317902320369712",
      note: "Begutachtete Metaanalyse (Peer-Review).",
    },
    {
      by: "Sackett, Zhang, Berry und Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "Begutachtete Metaanalyse (Peer-Review).",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "Die eigene Darstellung des Unternehmens zur Herkunft der Methode.",
    },
    {
      by: "Built In",
      title: "How to use the STAR interview method to land a job",
      url: "https://builtin.com/articles/star-method",
    },
    {
      by: "Levashina, Hartwell, Morgeson und Campion (2014), Personnel Psychology 67",
      title:
        "The structured employment interview: narrative and quantitative review of the research literature",
      url: "https://doi.org/10.1111/peps.12052",
      note: "Begutachtete Übersichtsarbeit (Peer-Review).",
    },
  ],
};

export default page;
