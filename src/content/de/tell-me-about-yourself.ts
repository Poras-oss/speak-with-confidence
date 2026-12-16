import type { PageContent } from "../types";

const page: PageContent = {
  title: "„Erzählen Sie etwas über sich“: Antwort mit Beispielen",
  description:
    "60 bis 90 Sekunden für „Erzählen Sie etwas über sich“ (tell me about yourself): Beispiele für Einsteiger, Erfahrene und Quereinsteiger, mit Nachfragen.",
  h1: "„Erzählen Sie etwas über sich“: so antwortest du auf „tell me about yourself“",
  lead: "Gib eine Antwort von 60 bis 90 Sekunden in drei Teilen: was du jetzt machst, welche frühere Erfahrung für diese Stelle zählt und warum du diese Stelle willst. Unten findest du Beispielantworten für einen Berufseinsteiger, eine erfahrene Fachkraft und einen Quereinsteiger, jeweils mit der Nachfrage, die sie nach sich zieht.",
  closing:
    "Sprich deine Antwort vor einem Interviewer, der nachfragt. Die Auswertung zeigt dein Tempo und zitiert die Stellen, die vage waren.",
  blocks: [
    { t: "h2", text: "Warum diese Frage vielen Sorgen macht" },
    {
      t: "p",
      text: "Sie ist meist die erste Frage, und es gibt keine offensichtlich richtige Antwort. In einer Umfrage von Totaljobs unter rund 6.000 Jobsuchenden war „tell me about yourself“ (Erzählen Sie etwas über sich) die am zweithäufigsten gefürchtete Interviewfrage, hinter „why should I hire you?“ (Warum sollte ich Sie einstellen?)[^1]",
    },
    {
      t: "p",
      text: "Der Einstieg entscheidet das Gespräch allerdings nicht. Eine Studie mit 166 Interviewern und 691 Bewerbern ergab, dass nur 4,9 % der Einstellungsentscheidungen in der ersten Minute fielen und 25,5 % innerhalb der ersten fünf. Etwa 60 % waren bis zur fünfzehnten Minute gefallen.[^2][^3] Eine klare erste Antwort hilft, und eine wacklige lässt sich wieder ausgleichen.",
    },

    { t: "h2", text: "Die Struktur in drei Teilen" },
    {
      t: "p",
      text: "Viele Karrierezentren an Universitäten lehren dieselbe Struktur: Gegenwart, Vergangenheit, Zukunft. Sie geht auf einen Ratschlag von Lily Zhang für The Muse zurück.[^4]",
    },
    {
      t: "ol",
      items: [
        "Gegenwart. Deine aktuelle Stelle oder dein Studium und eine Sache, die du dort zuletzt gemacht hast.",
        "Vergangenheit. Die ein oder zwei früheren Erfahrungen, die für diese Stelle am meisten zählen. Den Rest lässt du im Lebenslauf.",
        "Zukunft. Warum du diese Stelle bei diesem Unternehmen willst.",
      ],
    },
    {
      t: "p",
      text: "Die Reihenfolge darf sich ändern. Wenn deine Vergangenheit stärker ist als deine Gegenwart, wie oft bei Studierenden oder bei jemandem zwischen zwei Jobs, fang dort an.[^5]",
    },

    { t: "h2", text: "Beispielantworten" },
    {
      t: "p",
      text: "Das sind Beispiele, die die Form zeigen. Deine Antwort sollte deine eigenen Fakten enthalten.",
    },

    { t: "h3", text: "Berufseinsteiger" },
    {
      t: "answer",
      text: `"I'm in my final year of computer science at Pune University. This semester I built a placement tracker for our department that about 300 students now use to follow their applications. I wrote the backend in Node and learned more from the bugs than from any course. Before that I interned for two months at a logistics startup, where I fixed issues in their order API. I'm applying here because your graduate programme puts new engineers on a product team from the first month, and I want to keep working on software that real users depend on."\n\n(Ich bin im letzten Jahr meines Informatikstudiums an der Pune University. In diesem Semester habe ich für unseren Fachbereich einen Placement-Tracker gebaut, mit dem inzwischen etwa 300 Studierende ihre Bewerbungen verfolgen. Das Backend habe ich in Node geschrieben und aus den Bugs mehr gelernt als aus jedem Kurs. Davor habe ich zwei Monate lang ein Praktikum bei einem Logistik-Start-up gemacht und dort Fehler in der Bestell-API behoben. Ich bewerbe mich hier, weil Ihr Graduate-Programm neue Entwickler vom ersten Monat an in ein Produktteam setzt, und ich möchte weiter an Software arbeiten, auf die sich echte Nutzer verlassen.)`,
    },

    { t: "h3", text: "Mit Berufserfahrung" },
    {
      t: "answer",
      text: `"I'm a backend engineer with four years in payments. At my current company I own the refunds service, and last year I cut its failure rate from about 2% to under 0.3% by adding idempotency keys and a retry queue. Before that I spent two years at a services firm building APIs for a bank, which is where I learned to work with compliance teams. I'm looking for a role with more system design in it, and this team is rebuilding its ledger, which is the problem I most want to work on."\n\n(Ich bin Backend-Entwickler mit vier Jahren Erfahrung im Zahlungsverkehr. Bei meinem jetzigen Arbeitgeber verantworte ich den Refund-Service, und im vergangenen Jahr habe ich dessen Fehlerquote mit Idempotenzschlüsseln und einer Retry-Queue von etwa 2 % auf unter 0,3 % gesenkt. Davor habe ich zwei Jahre bei einem IT-Dienstleister APIs für eine Bank gebaut und dort gelernt, mit Compliance-Teams zu arbeiten. Ich suche eine Stelle mit mehr Systemdesign, und dieses Team baut gerade sein Ledger neu. Das ist das Problem, an dem ich am liebsten arbeiten möchte.)`,
    },

    { t: "h3", text: "Quereinsteiger" },
    {
      t: "answer",
      text: `"I taught secondary school maths for six years. In the last two I also ran our school's move to online assessment, which meant analysing results for 900 students each term in spreadsheets and then in SQL. I found I liked that work more than the teaching, so I completed a data analytics certificate last year and built two projects on public education data. I'm applying for this analyst role because it combines that analysis with explaining results to non-specialists, which is what I did every day in a classroom."\n\n(Ich habe sechs Jahre lang Mathematik an einer weiterführenden Schule unterrichtet. In den letzten zwei Jahren habe ich außerdem die Umstellung unserer Schule auf Online-Prüfungen geleitet. Das hieß, jedes Trimester die Ergebnisse von 900 Schülern auszuwerten, erst in Tabellen und dann in SQL. Ich habe gemerkt, dass mir diese Arbeit mehr liegt als das Unterrichten. Deshalb habe ich letztes Jahr ein Zertifikat in Datenanalyse abgeschlossen und zwei Projekte mit öffentlichen Bildungsdaten gebaut. Ich bewerbe mich auf diese Analystenstelle, weil sie diese Analyse damit verbindet, Ergebnisse für Nichtfachleute zu erklären, und genau das habe ich im Klassenzimmer jeden Tag getan.)`,
    },

    { t: "h2", text: "Eine schwache Antwort und die Nachfrage darauf" },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I'm a hardworking and passionate person. I was born in Nagpur, did my schooling there, and then I did my B.Tech. I'm a quick learner and a team player.\n\n(Ich bin ein fleißiger und leidenschaftlicher Mensch. Ich wurde in Nagpur geboren, bin dort zur Schule gegangen und habe dann meinen B.Tech gemacht. Ich lerne schnell und bin ein Teamplayer.)",
        },
        {
          who: "i",
          text: "What is one thing you have built or done that shows that?\n\n(Was haben Sie gebaut oder getan, das das zeigt? Nennen Sie eine Sache.)",
        },
      ],
      caption:
        "Die Nachfrage verlangt den Beleg, den die erste Antwort ausgelassen hat. Eine gute erste Antwort enthält ihn schon.",
    },
    {
      t: "p",
      text: "Wörter wie hardworking und passionate (fleißig und leidenschaftlich) sind Behauptungen. Eine Zahl, ein Projekt oder ein Ergebnis ist ein Beleg, und den schreibt sich der Interviewer auf.",
    },

    { t: "h2", text: "Häufige Fehler" },
    {
      t: "ul",
      items: [
        "Den Lebenslauf Zeile für Zeile vorlesen. Der Interviewer hat ihn schon.",
        "Mit der Kindheit oder dem familiären Hintergrund anfangen.",
        "Länger als zwei Minuten reden. Wenn du dann noch bei deinem zweiten Job bist, kürze.",
        "Aufhören, ohne zu sagen, warum du diese Stelle willst.",
        "Die Lücken mit „um“ (ähm) und „so basically“ (also im Grunde) füllen. Der [Füllwort-Zähler](/tools/filler-word-counter) zeigt dir, wie oft du das tust.",
      ],
    },

    { t: "h2", text: "Übe es laut" },
    {
      t: "p",
      text: "Schreib die drei Punkte auf Papier, sprich die Antwort dann laut und stopp die Zeit. Mach das dreimal, ohne abzulesen. Wenn du danach Fragen dazu möchtest, stellt ein [Mock-Interview mit Stimme](/voice-mock-interview) Nachfragen zu dem, was du sagst.",
    },

    { t: "h2", text: "Fragen" },
    {
      t: "faq",
      items: [
        {
          q: "Wie lang sollte die Antwort sein?",
          a: "Zwischen 60 und 90 Sekunden. Karriereratgeber von Universitäten setzen die Obergrenze bei zwei Minuten. Bei normalem Sprechtempo sind 90 Sekunden etwa 200 Wörter.",
        },
        {
          q: "Ist „walk me through your resume“ (Führen Sie mich durch Ihren Lebenslauf) dieselbe Frage?",
          a: "Fast. Nimm dieselben drei Teile, aber verwende mehr Zeit auf die Vergangenheit und geh sie chronologisch durch, denn der Interviewer hat nach dem Werdegang gefragt.",
        },
        {
          q: "Sollte ich Hobbys oder Familie erwähnen?",
          a: "Nur wenn eines davon erklärt, warum du diese Stelle willst. Die Frage gilt dir als Bewerber. Wo du geboren wurdest und was deine Eltern machen, kannst du weglassen.",
        },
        {
          q: "Was, wenn ich keine Berufserfahrung habe?",
          a: "Nimm deinen Abschluss, ein Projekt und eine Sache, die du außerhalb der Lehrveranstaltungen gemacht hast, etwa ein Praktikum, einen Wettbewerb oder ein Amt in einer Hochschulgruppe. Das Beispiel für Berufseinsteiger oben folgt diesem Muster.",
        },
        {
          q: "Sollte ich meine Antwort auswendig lernen?",
          a: "Lern die drei Punkte auswendig und sag sie jedes Mal mit frischen Worten. Ein Wort für Wort aufgesagtes Skript klingt aufgesagt, und eine einzige vergessene Zeile kann die ganze Antwort ins Stocken bringen.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "World Economic Forum (2017)",
      title: "The 3 interview questions job seekers are most scared of being asked",
      url: "https://www.weforum.org/stories/jobs-and-the-future-of-work/the-3-interview-questions-job-seekers-are-most-scared-of-being-asked/",
      note: "Berichtet über eine Umfrage von Totaljobs unter rund 6.000 Jobsuchenden.",
    },
    {
      by: "Frieder, Van Iddekinge und Raymark (2016), Journal of Occupational and Organizational Psychology 89",
      title: "How quickly do interviewers reach decisions?",
      url: "https://doi.org/10.1111/joop.12118",
      note: "Begutachtet (Peer-Review). Die Zahlen beruhen auf den eigenen Angaben der Interviewer, wann sie sich entschieden haben.",
    },
    {
      by: "British Psychological Society Research Digest",
      title: "Do interviewers really make a hiring decision in the first four minutes?",
      url: "https://bps.org.uk/research-digest/do-interviewers-really-make-hiring-decision-first-four-minutes",
      note: "Allgemein verständliche Zusammenfassung der oben genannten Studie.",
    },
    {
      by: "Lily Zhang, The Muse, nachgedruckt in Time (2015)",
      title: 'A simple formula for answering "tell me about yourself"',
      url: "https://time.com/3654475/tell-me-about-yourself-formula",
    },
    {
      by: "Brandeis University, Graduate School of Arts and Sciences",
      title: 'How to answer "tell me about yourself"',
      url: "https://www.brandeis.edu/graduate-affairs/career-professional/tell-about-yourself.html",
    },
  ],
};

export default page;
