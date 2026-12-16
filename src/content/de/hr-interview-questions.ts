import type { PageContent } from "../types";

const page: PageContent = {
  title: "HR-Interview: Vorstellungsgespräch Fragen mit Antworten",
  description:
    "12 häufige Vorstellungsgespräch Fragen im HR-Interview: was geprüft wird, je eine Beispielantwort. Mit Gehalt, Kündigungsfrist und Lücken im Lebenslauf.",
  h1: "Vorstellungsgespräch Fragen und Antworten im HR-Interview",
  lead: "Die HR-Runde prüft Motivation, Verhalten, Gehalt und die Bedingungen für den Einstieg. Hier sind 12 Fragen, die dir wahrscheinlich begegnen, was der Interviewer mit jeder prüft, und eine Beispielantwort, die du anpassen kannst.",
  closing:
    "Such dir die HR-Fragen aus, die dir am schwersten fallen, und beantworte sie laut. Der Interviewer hakt nach, wenn eine Antwort vage bleibt.",
  blocks: [
    { t: "h2", text: "Warum die Fragen so vorhersehbar sind" },
    {
      t: "p",
      text: "Viele HR-Teams stellen allen Bewerbern absichtlich dieselben Fragen. Eine Metaanalyse von 2022 im Journal of Applied Psychology stufte das strukturierte Interview, bei dem jeder Bewerber dieselben Fragen bekommt und nach demselben Maßstab bewertet wird, unter den gängigen Auswahlverfahren als den stärksten Prädiktor für die Arbeitsleistung ein.[^1][^2] Diese Vorhersehbarkeit ist dein Vorteil, denn auf eine bekannte Liste kannst du dich vorbereiten.",
    },
    {
      t: "p",
      text: "Drei der Fragen unten sind zugleich die, vor denen sich Bewerber am meisten fürchten. In einer Umfrage von Totaljobs unter rund 6.000 Jobsuchenden lagen „why should I hire you?“ (Warum sollte ich Sie einstellen?), „tell me about yourself“ (Erzählen Sie etwas über sich) und „what is your biggest weakness?“ (Was ist Ihre größte Schwäche?) ganz vorn.[^3]",
    },

    { t: "h2", text: "Fragen zu dir" },
    { t: "h3", text: "Tell me about yourself (Erzählen Sie etwas über sich)" },
    {
      t: "p",
      text: "Das prüft HR: Ob du dich in einer Minute zusammenfassen kannst und dabei bei der Stelle bleibst. Gegenwart, Vergangenheit, Zukunft, in 60 bis 90 Sekunden.",
    },
    {
      t: "answer",
      text: `"I'm a final-year commerce student at Christ University. I spent last summer interning in accounts payable at a retail company, where I reconciled about 200 vendor invoices a week. I'm applying here because I want to start in a finance team that trains analysts on live accounts."\n\n(Ich studiere im letzten Jahr Wirtschaft an der Christ University. Im vergangenen Sommer habe ich ein Praktikum in der Kreditorenbuchhaltung eines Einzelhandelsunternehmens gemacht und dort pro Woche etwa 200 Lieferantenrechnungen abgestimmt. Ich bewerbe mich hier, weil ich in einem Finanzteam anfangen möchte, das Analysten an echten Konten ausbildet.)`,
    },
    { t: "h3", text: "What are your strengths? (Was sind Ihre Stärken?)" },
    {
      t: "p",
      text: "Das prüft HR: Ob du weißt, worin du gut bist, und es belegen kannst. Nenne ein oder zwei Stärken, die die Stelle braucht, jede mit einem Beispiel.",
    },
    {
      t: "answer",
      text: `"I'm careful with detail. In my internship I found a duplicate payment of ₹1.8 lakh that had passed two earlier checks, because I matched invoice numbers against the bank file instead of the summary sheet."\n\n(Ich arbeite sehr genau. In meinem Praktikum habe ich eine doppelte Zahlung über ₹1,8 Lakh, also 180.000 Rupien, gefunden, die zwei frühere Prüfungen durchlaufen hatte, weil ich die Rechnungsnummern mit der Bankdatei abgeglichen habe statt mit der Übersichtstabelle.)`,
    },
    { t: "h3", text: "What is your biggest weakness? (Was ist Ihre größte Schwäche?)" },
    {
      t: "p",
      text: "Das prüft HR: Selbsteinschätzung, und ob du Feedback umsetzt. Wähle eine echte Schwäche, die für die Stelle nicht zentral ist, und sag, was du dagegen tust.",
    },
    {
      t: "answer",
      text: `"I used to take on tasks without asking how urgent they were, and then miss the ones that mattered. I now ask for a deadline every time and keep a single list ordered by date."\n\n(Früher habe ich Aufgaben angenommen, ohne zu fragen, wie dringend sie sind, und dann die wichtigen verpasst. Heute frage ich jedes Mal nach einer Frist und führe eine einzige Liste, sortiert nach Datum.)`,
    },
    {
      t: "p",
      text: "Zur ersten dieser Fragen gibt es einen längeren Ratgeber: [So antwortest du auf „Erzählen Sie etwas über sich“](/guides/tell-me-about-yourself).",
    },

    { t: "h2", text: "Fragen zur Motivation" },
    { t: "h3", text: "Why do you want to work here? (Warum möchten Sie hier arbeiten?)" },
    {
      t: "p",
      text: "Das prüft HR: Ob du dich über das Unternehmen informiert hast oder dich überall bewirbst. Nenne eine konkrete Tatsache über das Unternehmen und verbinde sie mit dem, was du tun möchtest.",
    },
    {
      t: "answer",
      text: `"You moved your support team to regional languages last year. I speak Kannada and Hindi, and I'd like to work somewhere that treats that as part of the job."\n\n(Sie haben Ihr Support-Team im vergangenen Jahr auf Regionalsprachen umgestellt. Ich spreche Kannada und Hindi und möchte dort arbeiten, wo das als Teil der Arbeit gilt.)`,
    },
    { t: "h3", text: "Why should we hire you? (Warum sollten wir Sie einstellen?)" },
    {
      t: "p",
      text: "Das prüft HR: Ob du deine Erfahrung mit dem Bedarf des Unternehmens verbinden kannst. Sag, was die Stelle braucht, und dann das, was du gemacht hast und dem am nächsten kommt.",
    },
    {
      t: "answer",
      text: `"The role needs someone who can handle a high volume of customer calls without losing accuracy. I handled about 60 calls a day in my last job with a quality score above 95% for six months."\n\n(Die Stelle braucht jemanden, der ein hohes Aufkommen an Kundenanrufen bewältigt, ohne an Genauigkeit zu verlieren. In meinem letzten Job habe ich etwa 60 Anrufe am Tag bearbeitet, sechs Monate lang mit einem Qualitätswert über 95 %.)`,
    },
    {
      t: "h3",
      text: "Where do you see yourself in five years? (Wo sehen Sie sich in fünf Jahren?)",
    },
    {
      t: "p",
      text: "Das prüft HR: Ob du vorhast, in diesem Arbeitsfeld zu bleiben und dich darin zu entwickeln. Beschreibe die Fähigkeiten und die Verantwortung, die du dir wünschst, ohne einen Titel zu nennen, den du nicht versprechen kannst.",
    },
    {
      t: "answer",
      text: `"I'd like to be leading a small team in this function, having first become the person others come to for the difficult cases."\n\n(Ich möchte in diesem Bereich ein kleines Team leiten, nachdem ich zuerst die Person geworden bin, zu der andere mit den schwierigen Fällen kommen.)`,
    },

    { t: "h2", text: "Verhaltensfragen" },
    {
      t: "h3",
      text: "Tell me about a time you disagreed with a colleague (Erzählen Sie von einer Situation, in der Sie mit einem Kollegen uneins waren)",
    },
    {
      t: "p",
      text: "Das prüft HR: Wie du dich verhältst, wenn eine Arbeitsbeziehung unter Spannung steht. Situation, Aufgabe, Handlung, Ergebnis. Verwende die meiste Zeit auf das, was du getan hast.",
    },
    {
      t: "answer",
      text: `"A teammate and I disagreed on whether to delay a release for a bug. I wrote down the cost of each option, we took both to our lead, and we shipped with the fix two days late. We still work together."\n\n(Ein Teamkollege und ich waren uns uneins, ob wir ein Release wegen eines Bugs verschieben sollten. Ich habe die Kosten jeder Option aufgeschrieben, wir sind mit beiden zu unserer Teamleitung gegangen, und wir haben mit dem Fix zwei Tage später ausgeliefert. Wir arbeiten immer noch zusammen.)`,
    },
    { t: "h3", text: "Describe a failure (Beschreiben Sie einen Misserfolg)" },
    {
      t: "p",
      text: "Das prüft HR: Ob du Verantwortung übernimmst und daraus lernst. Wähle einen echten Misserfolg mit klarer Ursache und schließe mit dem, was du geändert hast.",
    },
    {
      t: "answer",
      text: `"I missed a client deadline because I had not confirmed a dependency with another team. Since then I ask for written confirmation of every dependency in the first week."\n\n(Ich habe eine Kundenfrist verpasst, weil ich eine Abhängigkeit nicht mit einem anderen Team abgestimmt hatte. Seitdem lasse ich mir jede Abhängigkeit in der ersten Woche schriftlich bestätigen.)`,
    },
    { t: "h3", text: "How do you handle pressure? (Wie gehen Sie mit Druck um?)" },
    {
      t: "p",
      text: "Das prüft HR: Deine Methode, denn jeder sagt, er komme gut damit zurecht. Beschreibe, was du in der ersten Stunde tust, wenn sich die Arbeit stapelt.",
    },
    {
      t: "answer",
      text: `"I list everything, mark what is due today, and tell my manager early if two things cannot both be done. During quarter close I did that daily and we filed on time."\n\n(Ich liste alles auf, markiere, was heute fällig ist, und sage meiner Führungskraft früh Bescheid, wenn zwei Dinge nicht beide zu schaffen sind. Im Quartalsabschluss habe ich das täglich gemacht, und wir haben pünktlich abgegeben.)`,
    },
    {
      t: "p",
      text: "Fragen, die mit „tell me about a time“ (Erzählen Sie von einer Situation) beginnen, sind Verhaltensfragen. Sie beruhen auf der Idee, dass dein früheres Verhalten vorhersagt, was du als Nächstes tun wirst. Die übliche Antwortform ist STAR: Situation, Task, Action, Result, also Situation, Aufgabe, Handlung, Ergebnis. DDI gibt an, das Format 1974 als Teil seines Interviewsystems Targeted Selection eingeführt zu haben.[^4]",
    },

    { t: "h2", text: "Fragen zu Gehalt und Einstieg" },
    {
      t: "h3",
      text: "What are your salary expectations? (Was sind Ihre Gehaltsvorstellungen?)",
    },
    {
      t: "p",
      text: "Das prüft HR: Ob deine Zahl ins Budget passt. Nenne eine Spanne, die sich an den Marktgehältern für die Stelle und die Stadt orientiert. In Indien solltest du dazusagen, ob du das Fixgehalt meinst oder das gesamte CTC (Cost to Company, das Gesamtpaket aus Sicht des Arbeitgebers).",
    },
    {
      t: "answer",
      text: `"Based on what I've seen for this role in Bengaluru, I'm looking at ₹9 to 11 lakh fixed. I'm open to discussing how the total package is structured."\n\n(Nach dem, was ich für diese Stelle in Bengaluru gesehen habe, liege ich bei ₹9 bis 11 Lakh fix. Über den Aufbau des Gesamtpakets spreche ich gern.)`,
    },
    { t: "h3", text: "What is your notice period? (Wie lang ist Ihre Kündigungsfrist?)" },
    {
      t: "p",
      text: "Das prüft HR: Wie bald du anfangen kannst. Sag, was in deinem Vertrag steht und ob sich die Frist verkürzen oder ablösen lässt.",
    },
    {
      t: "answer",
      text: `"My notice period is 90 days. My manager has agreed to release me in 60 if the handover is complete."\n\n(Meine Kündigungsfrist beträgt 90 Tage. Meine Führungskraft hat zugesagt, mich nach 60 Tagen freizugeben, wenn die Übergabe abgeschlossen ist.)`,
    },
    {
      t: "h3",
      text: "Can you explain this gap in your resume? (Können Sie diese Lücke in Ihrem Lebenslauf erklären?)",
    },
    {
      t: "p",
      text: "Das prüft HR: Ob sich hinter der Lücke ein Problem verbirgt. Ein Satz zum Grund, einer dazu, was du in der Zeit gemacht hast, dann zurück zur Stelle.",
    },
    {
      t: "answer",
      text: `"I took eight months off to care for a parent. In that time I finished an AWS certification, and I'm now ready to work full time."\n\n(Ich habe acht Monate ausgesetzt, um ein Elternteil zu pflegen. In dieser Zeit habe ich eine AWS-Zertifizierung abgeschlossen, und jetzt bin ich bereit, in Vollzeit zu arbeiten.)`,
    },
    {
      t: "p",
      text: "Die Frage nach der Kündigungsfrist spielt in Indien eine größere Rolle als in den meisten anderen Märkten. TCS hat seine Beschäftigten in Indien 2016 auf eine Kündigungsfrist von 90 Tagen umgestellt,[^6] und eine Branchenanalyse fand bei fast jeder dritten IT-Stelle in Indien eine Frist von 90 Tagen.[^7] Wenn deine lang ist, sag früh, ob eine Ablösung oder eine vorzeitige Freigabe möglich ist.",
    },

    { t: "h2", text: "Eine vage Antwort und die Nachfrage darauf" },
    {
      t: "talk",
      lines: [
        { who: "i", text: "What are your strengths?\n\n(Was sind Ihre Stärken?)" },
        {
          who: "y",
          text: "I'm a hard worker and a good team player. I always give 100 percent.\n\n(Ich arbeite hart und bin ein guter Teamplayer. Ich gebe immer 100 Prozent.)",
        },
        {
          who: "i",
          text: "Give me one example from the last six months.\n\n(Nennen Sie mir ein Beispiel aus den letzten sechs Monaten.)",
        },
      ],
      caption:
        "Hinter jeder Stärke muss ein Beispiel stehen. Bereite zuerst das Beispiel vor, dann ergibt sich die Aussage von selbst.",
    },

    { t: "h2", text: "Wenn du Berufseinsteiger bist" },
    {
      t: "p",
      text: "Für Indien bezifferte der India Skills Report 2026 die Beschäftigungsfähigkeit von Hochschulabsolventen auf 56,35 %, gestützt auf den Wheebox Global Employability Test.[^5] Ohne Berufserfahrung, auf die du verweisen kannst, hast du in der HR-Runde in der Hand, wie klar du über deine Projekte sprichst und wie realistisch deine Erwartungen sind. Halte ein Projekt bereit, das du in einer Minute erklären kannst, einschließlich dessen, was du selbst gebaut hast.",
    },

    { t: "h2", text: "So bereitest du dich vor" },
    {
      t: "ol",
      items: [
        "Schreib zu jeder Verhaltensfrage ein Beispiel auf. Drei Beispiele decken meist alle ab.",
        "Finde vor dem Gespräch die marktübliche Gehaltsspanne für die Stelle und die Stadt heraus.",
        "Prüfe in deinem Angebotsschreiben die Kündigungsfrist und eine mögliche Bindungsklausel (in Indien „Bond“ genannt).",
        "Sprich die Antworten laut. Ein [Mock-Interview mit Stimme](/voice-mock-interview) stellt die Fragen und hakt nach.",
      ],
    },

    { t: "h2", text: "Fragen" },
    {
      t: "faq",
      items: [
        {
          q: "Wie unterscheidet sich die HR-Runde von der Fachrunde?",
          a: "Die Fachrunde prüft, ob du die Arbeit kannst. Die HR-Runde prüft, ob du ins Unternehmen passt, bleibst und die Bedingungen annimmst. Es geht um Motivation, Verhalten, Gehalt und Eintrittsdatum.",
        },
        {
          q: "Was ändert sich für Berufseinsteiger?",
          a: "Statt nach Kündigungsfrist und früheren Arbeitgebern wirst du nach Studienprojekten, Umzugsbereitschaft, Schichtzeiten und einer möglichen Bindungsvereinbarung gefragt. Nimm Projekte und Praktika als Beispiele.",
        },
        {
          q: "Was ändert sich für Bewerber mit Berufserfahrung?",
          a: "Rechne mit mehr Fragen dazu, warum du gehst, zu deinem aktuellen Gehalt, zu deiner Kündigungsfrist und dazu, wie du mit bestimmten Situationen bei der Arbeit umgegangen bist.",
        },
        {
          q: "Sollte ich am Ende selbst Fragen stellen?",
          a: "Ja. Zwei genügen. Frag, wie die ersten drei Monate in der Stelle aussehen und wie die Leistung beurteilt wird.",
        },
        {
          q: "Kann ich in der HR-Runde abgelehnt werden?",
          a: "Ja. Häufige Gründe sind eine Gehaltsvorstellung weit über dem Budget, ein zu spätes Eintrittsdatum oder Antworten, die dem widersprechen, was du in früheren Runden gesagt hast.",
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
      by: "Society for Industrial and Organizational Psychology",
      title: "Is cognitive ability the best predictor of job performance?",
      url: "https://www.siop.org/tip-article/is-cognitive-ability-the-best-predictor-of-job-performance",
      note: "Zusammenfassung der oben genannten Metaanalyse.",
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
      by: "Careers360 (2025)",
      title: "India Skills Report 2026: employability reaches 56.35%",
      url: "https://news.careers360.com/india-skills-report-2026-employability-56-35-pc-ai-tools-digital-gig-economy-workforce-global-talent-hub",
      note: "Nachrichtenbericht über den Report von Wheebox und ETS.",
    },
    {
      by: "People Matters (2016)",
      title: "TCS extends notice period to three months",
      url: "https://www.peoplematters.in/amp/news/organisational-culture/tcs-extends-notice-period-three-months-13002",
    },
    {
      by: "Analytics India Magazine",
      title: "Report: notice periods in India IT",
      url: "https://analyticsindiamag.com/report-notice-periods-in-india-it/",
    },
  ],
};

export default page;
