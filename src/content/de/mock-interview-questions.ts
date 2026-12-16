import type { PageContent } from "../types";

const HEAD = ["Frage", "Was sie prüft", "Nachfrage, mit der du rechnen solltest"];

const page: PageContent = {
  title: "Vorstellungsgespräch Fragen und Antworten zum Üben",
  description:
    "20 Vorstellungsgespräch Fragen in fünf Gruppen: was jede prüft, welche Nachfrage folgt, dazu Beispielantworten und ein Übungsplan für 30 Minuten.",
  h1: "Vorstellungsgespräch Fragen und Antworten für dein Mock-Interview",
  lead: "Hier sind 20 Fragen für dein Mock-Interview in fünf Gruppen. Zu jeder erfährst du, was sie prüft und mit welcher Nachfrage du rechnen solltest, dazu gibt es Beispielantworten und einen 30-Minuten-Plan, mit dem du sie laut übst.",
  closing: "Lass dir diese Fragen laut stellen, mit Nachfragen, die davon abhängen, was du sagst.",
  blocks: [
    { t: "h2", text: "Warum es sich lohnt, eine feste Liste zu üben" },
    {
      t: "p",
      text: "Vorstellungsgespräche sind vorhersehbarer, als sie sich anfühlen. Eine Metaanalyse von 2022 stufte das strukturierte Interview, in dem jedem Bewerber dieselben Fragen gestellt werden, unter den gängigen Auswahlverfahren als den stärksten Prädiktor für die Arbeitsleistung ein.[^1] Viele Arbeitgeber arbeiten deshalb mit einer festen Liste, und dieselben Fragen tauchen immer wieder auf.",
    },
    {
      t: "p",
      text: "Was du nicht vorhersehen kannst, ist die Nachfrage. Die wichtigste Übersichtsarbeit zur Forschung über strukturierte Interviews behandelt vertiefende Fragen und Nachfragen als eigenes Thema.[^4] Zu jeder Frage unten steht eine wahrscheinliche.",
    },

    { t: "h2", text: "Einstiegsfragen" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Tell me about yourself (Erzählen Sie etwas über sich)",
          "Ob du zusammenfassen kannst und beim Relevanten bleibst",
          "Which of those are you proudest of? (Worauf davon sind Sie am stolzesten?)",
        ],
        [
          "Walk me through your resume (Führen Sie mich durch Ihren Lebenslauf)",
          "Ob dein Werdegang als Geschichte Sinn ergibt",
          "Why did you leave that role? (Warum haben Sie diese Stelle verlassen?)",
        ],
        [
          "Why are you looking for a new job? (Warum suchen Sie eine neue Stelle?)",
          "Deine Motive, und wie du über Arbeitgeber sprichst",
          "What would have made you stay? (Was hätte Sie zum Bleiben bewegt?)",
        ],
        [
          "What do you know about us? (Was wissen Sie über uns?)",
          "Ob du dich vorbereitet hast",
          "What would you change about our product? (Was würden Sie an unserem Produkt ändern?)",
        ],
      ],
    },

    { t: "h2", text: "Motivation und Passung" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Why do you want this role? (Warum möchten Sie diese Stelle?)",
          "Ob du die Stelle verstehst",
          "Which part of it will be hardest for you? (Welcher Teil davon wird Ihnen am schwersten fallen?)",
        ],
        [
          "Why should we hire you? (Warum sollten wir Sie einstellen?)",
          "Ob du deine Erfahrung mit dem Bedarf des Unternehmens verbinden kannst",
          "What would the other candidates say? (Was würden die anderen Bewerber sagen?)",
        ],
        [
          "What are your strengths? (Was sind Ihre Stärken?)",
          "Selbstkenntnis, die mit Belegen untermauert ist",
          "Give me an example from this year (Nennen Sie mir ein Beispiel aus diesem Jahr)",
        ],
        [
          "What is your biggest weakness? (Was ist Ihre größte Schwäche?)",
          "Ehrlichkeit, und ob du Feedback umsetzt",
          "When did it last cause a problem? (Wann hat sie zuletzt ein Problem verursacht?)",
        ],
      ],
    },

    { t: "h2", text: "Verhaltensfragen" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Tell me about a time you disagreed with a colleague (Erzählen Sie von einer Situation, in der Sie mit einem Kollegen uneins waren)",
          "Wie du mit Konflikten umgehst",
          "What did they think of the outcome? (Wie fand die andere Person das Ergebnis?)",
        ],
        [
          "Describe a time you failed (Beschreiben Sie eine Situation, in der Sie gescheitert sind)",
          "Verantwortung übernehmen und daraus lernen",
          "What would you do differently? (Was würden Sie anders machen?)",
        ],
        [
          "Tell me about a time you led without authority (Erzählen Sie von einer Situation, in der Sie ohne formale Autorität geführt haben)",
          "Einfluss",
          "Who resisted, and why? (Wer hat sich gesträubt, und warum?)",
        ],
        [
          "Describe a decision you made with incomplete information (Beschreiben Sie eine Entscheidung, die Sie mit unvollständigen Informationen getroffen haben)",
          "Urteilsvermögen bei Unsicherheit",
          "How did you know it was the right call? (Woher wussten Sie, dass es die richtige Entscheidung war?)",
        ],
      ],
    },

    { t: "h2", text: "Fragen zu deiner Arbeit" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Explain a project on your resume (Erklären Sie ein Projekt aus Ihrem Lebenslauf)",
          "Wie tief dein Verständnis reicht",
          "What was your part, separate from the team's? (Was war Ihr Anteil, getrennt von dem des Teams?)",
        ],
        [
          "What was the hardest problem you solved? (Was war das schwierigste Problem, das Sie gelöst haben?)",
          "Wie du denkst und argumentierst",
          "What else did you try first? (Was haben Sie vorher noch versucht?)",
        ],
        [
          "How did you measure success? (Wie haben Sie Erfolg gemessen?)",
          "Ob du mit Zahlen arbeitest",
          "How was that number collected? (Wie wurde diese Zahl erhoben?)",
        ],
        [
          "What would you do in your first 90 days? (Was würden Sie in Ihren ersten 90 Tagen tun?)",
          "Wie du planst",
          "What if that takes twice as long? (Und wenn das doppelt so lange dauert?)",
        ],
      ],
    },

    { t: "h2", text: "Abschlussfragen" },
    {
      t: "table",
      head: HEAD,
      rows: [
        [
          "Where do you see yourself in five years? (Wo sehen Sie sich in fünf Jahren?)",
          "Ehrgeiz, der zur Stelle passt",
          "What if that path is not available here? (Und wenn es diesen Weg hier nicht gibt?)",
        ],
        [
          "What are your salary expectations? (Was sind Ihre Gehaltsvorstellungen?)",
          "Ob du ins Budget passt",
          "How did you arrive at that figure? (Wie sind Sie auf diese Zahl gekommen?)",
        ],
        [
          "When can you join? (Wann können Sie anfangen?)",
          "Kündigungsfrist und andere Angebote",
          "Can that be shortened? (Lässt sich das verkürzen?)",
        ],
        [
          "Do you have any questions for us? (Haben Sie Fragen an uns?)",
          "Interesse, und was dir wichtig ist",
          "Keine. Hier führst du das Gespräch.",
        ],
      ],
    },
    {
      t: "p",
      text: "Drei davon sind die Fragen, vor denen sich Bewerber am meisten fürchten. In einer Umfrage von Totaljobs unter rund 6.000 Jobsuchenden waren die ersten drei „why should I hire you?“, „tell me about yourself“ und „what is your biggest weakness?“[^2] Fang beim Üben mit diesen an.",
    },

    { t: "h2", text: "Beispielantworten" },

    { t: "h3", text: "Why should we hire you? (Warum sollten wir Sie einstellen?)" },
    {
      t: "answer",
      text: `"You need someone who can take over the reporting pipeline without a long handover. I built and ran the same kind of pipeline at my current company for two years, moving it from weekly manual exports to a daily automated job, and I have already worked with the warehouse you use."\n\n(Sie brauchen jemanden, der die Reporting-Pipeline ohne lange Übergabe übernehmen kann. Ich habe bei meinem jetzigen Arbeitgeber zwei Jahre lang eine Pipeline derselben Art aufgebaut und betrieben, sie von wöchentlichen manuellen Exporten auf einen täglichen automatisierten Job umgestellt, und ich habe bereits mit dem Data Warehouse gearbeitet, das Sie einsetzen.)`,
    },

    {
      t: "h3",
      text: "Describe a time you failed (Beschreiben Sie eine Situation, in der Sie gescheitert sind)",
    },
    {
      t: "answer",
      text: `"Last year I launched an email campaign to 40,000 customers with a broken discount code. I had tested the email but not the checkout. We fixed it within two hours and honoured the discount manually for 300 orders. Since then nothing I send goes out until someone else has completed a purchase with it."\n\n(Letztes Jahr habe ich eine E-Mail-Kampagne an 40.000 Kunden mit einem defekten Rabattcode gestartet. Ich hatte die E-Mail getestet, aber nicht den Checkout. Wir haben es innerhalb von zwei Stunden behoben und den Rabatt bei 300 Bestellungen von Hand gewährt. Seitdem geht nichts von mir raus, bevor jemand anderes damit einen Kauf abgeschlossen hat.)`,
    },
    {
      t: "p",
      text: "Diese Antwort folgt STAR: Situation, Task, Action, Result, also Situation, Aufgabe, Handlung, Ergebnis. DDI gibt an, das Format 1974 eingeführt zu haben.[^3] Der Teil, den viele auslassen, ist das Ergebnis. Sag also, was sich danach geändert hat.",
    },

    { t: "h3", text: "What is your biggest weakness? (Was ist Ihre größte Schwäche?)" },
    {
      t: "answer",
      text: `"I tend to go quiet in large meetings and send my thoughts afterwards, by which time the decision is made. I now prepare one point before every meeting and make it in the first ten minutes."\n\n(In großen Meetings werde ich oft still und schicke meine Gedanken erst danach, und dann ist die Entscheidung schon gefallen. Inzwischen bereite ich vor jedem Meeting einen Punkt vor und bringe ihn in den ersten zehn Minuten ein.)`,
    },
    {
      t: "p",
      text: "Längere Ratgeber: [So antwortest du auf „Erzählen Sie etwas über sich“](/guides/tell-me-about-yourself) und [Fragen im HR-Interview](/guides/hr-interview-questions).",
    },

    { t: "h2", text: "Ein Übungsplan für 30 Minuten" },
    {
      t: "ol",
      items: [
        "Fünf Minuten. Wähle aus jeder Gruppe eine Frage und schreib zu jeder drei Stichpunkte auf.",
        "Fünfzehn Minuten. Lass dir die fünf Fragen von jemandem laut stellen, mit je einer Nachfrage. Nimm es auf.",
        "Fünf Minuten. Hör dir nur deine schwächste Antwort noch einmal an.",
        "Fünf Minuten. Beantworte diese Frage noch einmal.",
      ],
    },
    {
      t: "p",
      text: "Bring dein stärkstes Material früh. In einer Studie mit 691 echten Vorstellungsgesprächen waren nach eigener Auskunft der Interviewer etwa 60 % der Entscheidungen innerhalb der ersten fünfzehn Minuten gefallen.[^5]",
    },
    {
      t: "p",
      text: "Wenn niemand Zeit hat, dir die Fragen zu stellen, übernimmt das ein [Mock-Interview mit Stimme](/voice-mock-interview) und hält schriftlich fest, was du gesagt hast. Ist dir das Konzept neu? Lies, [was ein Mock-Interview ist](/guides/what-is-a-mock-interview).",
    },

    { t: "h2", text: "Fragen" },
    {
      t: "faq",
      items: [
        {
          q: "Wie viele Fragen sollte ein Mock-Interview haben?",
          a: "Fünf bis sieben reichen für eine Sitzung. Mit Nachfragen dauert das 15 bis 25 Minuten, und es bleibt Energie, um die schwächste Antwort zu wiederholen.",
        },
        {
          q: "Sollte ich meine Antworten aufschreiben?",
          a: "Schreib zu jeder Antwort drei Stichpunkte auf und nicht mehr. Mit ausformulierten Skripten klingt man wie aufgesagt, und die Nachfrage bringt dich ohnehin vom Skript ab.",
        },
        {
          q: "Woher bekomme ich Fragen für genau meine Stelle?",
          a: "Aus der Stellenbeschreibung. Mach aus jeder Anforderung eine Frage: Aus „experience with stakeholder management“ (Erfahrung im Stakeholder-Management) wird „tell me about a time you managed a difficult stakeholder“ (Erzählen Sie von einer Situation, in der Sie mit einem schwierigen Stakeholder umgegangen sind).",
        },
        {
          q: "Wer sollte die Fragen stellen?",
          a: "Jeder, der eine Nachfrage stellt. Ein Freund, ein Mentor oder ein KI-Interviewer funktionieren alle. Dir die Liste selbst vorzulesen funktioniert nicht, weil niemand dagegenhält.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Sackett, Zhang, Berry und Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "Begutachtete Metaanalyse (Peer-Review).",
    },
    {
      by: "World Economic Forum (2017)",
      title: "The 3 interview questions job seekers are most scared of being asked",
      url: "https://www.weforum.org/stories/jobs-and-the-future-of-work/the-3-interview-questions-job-seekers-are-most-scared-of-being-asked/",
      note: "Berichtet über eine Umfrage von Totaljobs unter rund 6.000 Jobsuchenden.",
    },
    {
      by: "DDI",
      title: "STAR method",
      url: "https://www.ddi.com/solutions/behavioral-interviewing/star-method",
      note: "Die eigene Darstellung des Unternehmens zur Herkunft der Methode.",
    },
    {
      by: "Levashina, Hartwell, Morgeson und Campion (2014), Personnel Psychology 67",
      title:
        "The structured employment interview: narrative and quantitative review of the research literature",
      url: "https://doi.org/10.1111/peps.12052",
      note: "Begutachtete Übersichtsarbeit (Peer-Review). Behandelt vertiefende Fragen und Nachfragen.",
    },
    {
      by: "Frieder, Van Iddekinge und Raymark (2016), Journal of Occupational and Organizational Psychology 89",
      title: "How quickly do interviewers reach decisions?",
      url: "https://doi.org/10.1111/joop.12118",
      note: "Begutachtet (Peer-Review).",
    },
  ],
};

export default page;
