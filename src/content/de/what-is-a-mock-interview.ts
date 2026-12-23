import type { PageContent } from "../types";

const page: PageContent = {
  title: "Was ist ein Mock-Interview? Bedeutung, Arten, Ablauf",
  description:
    "Ein Mock-Interview ist ein Übungsgespräch vor dem echten Vorstellungsgespräch. Bedeutung, Arten, was Studien zeigen und wie du eins machst.",
  h1: "Was ist ein Mock-Interview?",
  lead: "Ein Mock-Interview ist ein Übungsgespräch, das vor dem echten Vorstellungsgespräch stattfindet. Jemand spielt den Interviewer, stellt realistische Fragen und gibt dir danach Feedback. Der Zweck ist, schwache Antworten zu finden und die Nerven zu beruhigen, solange nichts vom Ergebnis abhängt.",
  closing:
    "Ein KI-Mock-Interview lässt sich am schnellsten ausprobieren. Es dauert etwa zehn Minuten und braucht keinen Termin.",
  blocks: [
    { t: "h2", text: "Was Mock-Interview bedeutet" },
    {
      t: "p",
      text: "„Mock“ bedeutet hier Nachahmung. Die Fragen, die Zeitvorgaben und der Druck bilden ein echtes Vorstellungsgespräch so genau wie möglich nach, und der Unterschied ist, dass dir danach gesagt wird, was schiefgelaufen ist. Ein echter Interviewer erklärt eine Absage selten. Die Übung ist also der einzige Ort, an dem du diese Information bekommst.",
    },

    { t: "h2", text: "Arten von Mock-Interviews" },
    {
      t: "table",
      head: ["Art", "Wer dich interviewt", "Was du wissen solltest"],
      rows: [
        [
          "Peer",
          "Ein Freund oder Kommilitone stellt die Fragen",
          "Kostenlos und leicht zu organisieren. Das Feedback ist freundlich, aber oft vage",
        ],
        [
          "Career Service oder Mentor",
          "Ein Berater, ein erfahrener Kollege oder ein Alumnus führt es",
          "Feedback mit Erfahrung. Termine sind begrenzt",
        ],
        [
          "Bezahlter Coach",
          "Ein professioneller Interviewer, oft aus deiner Branche",
          "Detailliertes Feedback. Kostet Geld für jede Sitzung",
        ],
        [
          "Panel",
          "Zwei oder mehr Personen interviewen dich gemeinsam",
          "Am nächsten an einer Endrunde. Schwer zu organisieren",
        ],
        [
          "Fachlich",
          "Coding-, Systemdesign- oder Case-Fragen",
          "Prüft die Arbeit selbst. Braucht einen Interviewer, der das Fach kennt",
        ],
        [
          "HR oder verhaltensbezogen",
          "Motivation, Verhalten, Gehalt und Passung",
          "Am leichtesten allein zu üben, weil die Fragen vorhersehbar sind",
        ],
        [
          "KI",
          "Software stellt die Fragen und schreibt das Feedback",
          "Zu jeder Uhrzeit verfügbar und wiederholbar. Körpersprache kann sie nicht beurteilen",
        ],
      ],
    },

    { t: "h2", text: "Funktioniert es? Was Studien ergeben haben" },
    {
      t: "p",
      text: "Am deutlichsten ist die Wirkung auf die Nervosität. In einer Studie mit Studierenden der Gesundheitsberufe, die jeweils ein virtuelles Mock-Interview absolvierten, stiegen Selbstvertrauen und das Gefühl, vorbereitet zu sein, signifikant, und die Angst sank signifikant. Die Studie war klein, mit 19 Studierenden und ohne Vergleichsgruppe.[^1]",
    },
    {
      t: "p",
      text: "Nervosität zählt, weil sie Punkte kostet. Eine Metaanalyse von 2018 ergab, dass Bewerber, die mehr Angst vor dem Vorstellungsgespräch angaben, schlechtere Bewertungen im Gespräch bekamen, mit einer Korrelation von etwa −0,19.[^2] Das ist ein schwacher Zusammenhang, und er zeigt nicht, dass die Angst die Ursache ist.",
    },
    {
      t: "p",
      text: "Zur Leistung selbst kommen die besten Belege aus der Coaching-Forschung. In einer Studie zu strukturierten Interviews wurden Bewerber, die ein gründlicheres Coaching erhalten hatten, besser bewertet, und ein Teil des Zugewinns kam daher, dass sie mehr darüber wussten, worauf das Interview abzielte.[^3]",
    },
    {
      t: "p",
      text: "Nicht jedes Ergebnis ist positiv. Eine Auswertung an der Northwestern University ergab, dass Studierende durch Mock-Interviews an Selbstvertrauen gewannen, fand aber kaum Belege dafür, dass Vorbereitungsmaterialien die Leistung verbesserten, sobald das Vorwissen berücksichtigt wurde.[^4] Eine faire Zusammenfassung lautet: Mock-Interviews machen dich verlässlich ruhiger und besser informiert, und wahrscheinlich schneidest du damit auch besser ab.",
    },

    { t: "h2", text: "Wie du ein Mock-Interview machst" },
    {
      t: "ol",
      items: [
        "Wähle die Stelle. Übe mit einer echten Stellenbeschreibung, denn eine allgemeine Sitzung liefert allgemeines Feedback.",
        "Wähle die Fragen. Nimm fünf bis sieben aus der Liste der [Fragen für dein Mock-Interview](/guides/mock-interview-questions) und ergänze zwei aus der Stellenbeschreibung.",
        "Wähle den Interviewer und bitte ihn, bei allem Vagen nachzuhaken. Die Nachfrage unterscheidet ein Mock-Interview vom Proben allein.",
        "Leg die Bedingungen fest. Nimm dasselbe Format wie im echten Gespräch: Videocall, Telefon oder vor Ort. Halte die Zeit ein.",
        "Nimm es auf, mit Erlaubnis. Du wirst dich nicht erinnern, was du gesagt hast.",
        "Hol dir Feedback zu Inhalt und Vortragsweise getrennt. Inhalt ist, was du gesagt hast. Vortragsweise sind Tempo, Füllwörter und Pausen.",
        "Wiederhole deine schwächste Antwort noch am selben Tag.",
      ],
    },
    {
      t: "p",
      text: "Viele echte Vorstellungsgespräche folgen einem Skript. Strukturierte Interviews, bei denen jeder Bewerber dieselben Fragen bekommt, wurden in einer Metaanalyse von 2022 als stärkster Prädiktor für die Arbeitsleistung eingestuft.[^5] Je näher deine Übung an diesem Format ist, desto mehr lässt sich übertragen.",
    },

    { t: "h2", text: "Was du sagst, wenn ein Mock-Interview beginnt" },
    {
      t: "p",
      text: "Begrüße den Interviewer so, wie du es am Tag selbst tun würdest, und warte auf die erste Frage. Oft lautet sie [„tell me about yourself“](/guides/tell-me-about-yourself) (Erzählen Sie etwas über sich), also halte diese Antwort bereit. Wenn dir bei einer Frage nichts einfällt, sag „let me think for a moment“ (Lassen Sie mich kurz nachdenken) und nimm dir die Pause.",
    },

    { t: "h2", text: "Mock-Interview mit KI" },
    {
      t: "p",
      text: "Ein KI-Interviewer passt zu den frühen Übungsrunden, in denen du Wiederholungen mehr brauchst als das Urteil eines Experten. Unserer spricht die Fragen, leitet sie aus deinem Lebenslauf und der Stellenanzeige ab, hakt bei deinen Antworten nach und schreibt eine Auswertung, die zitiert, was du gesagt hast. Sieh dir an, wie ein [Mock-Interview mit Stimme](/voice-mock-interview) abläuft oder wie es [deinen Lebenslauf](/ai-mock-interview-from-resume) nutzt. Für einen letzten Check vor einem wichtigen Gespräch lohnt es sich weiterhin, einen Menschen zu finden, der deine Branche kennt.",
    },

    { t: "h2", text: "Fragen" },
    {
      t: "faq",
      items: [
        {
          q: "Was bedeutet Mock-Interview?",
          a: "Ein Mock-Interview ist ein Übungsinterview. Jemand spielt den Interviewer und stellt dir die Art von Fragen, die auch im echten Gespräch kommen, und sagt dir dann, wie du dich geschlagen hast. Vom Ergebnis hängt nichts ab.",
        },
        {
          q: "Was ist der Zweck eines Mock-Interviews?",
          a: "Deine schwachen Antworten zu finden, solange es noch folgenlos ist, sie zu geben, dich daran zu gewöhnen, unter leichtem Druck zu sprechen, und Feedback zu hören, das du von einem echten Interviewer nie bekommen würdest.",
        },
        {
          q: "Sind Mock-Interviews hilfreich?",
          a: "Studien zeigen, dass sie Angst verringern und das Selbstvertrauen stärken. Die Belege dafür, dass sie die Bewertung im Gespräch verbessern, sind dünner, auch wenn Coaching-Studien in dieselbe Richtung weisen.",
        },
        {
          q: "Was kostet ein Mock-Interview?",
          a: "Mit einem Freund zu üben ist kostenlos, und die Career Services von Hochschulen verlangen von den eigenen Studierenden meist nichts. Professionelle Coaches rechnen pro Sitzung ab. Unsere KI-Mock-Interviews haben ein kostenloses Tageskontingent, und {price} für 30 Tage heben das Limit auf.",
        },
        {
          q: "Was sollte ich in einem Mock-Interview tun?",
          a: "Behandle es wie ein echtes. Zieh dich so an wie am Tag selbst, antworte laut in ganzen Sätzen, fang eine Antwort, die schlecht läuft, nicht neu an und mach dir danach Notizen zum Feedback.",
        },
        {
          q: "Wie viele Mock-Interviews sollte ich machen?",
          a: "Eine erforschte Zahl gibt es nicht. Mach mindestens eins und dann ein zweites, nachdem du am Feedback aus dem ersten gearbeitet hast.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Journal of Nursing Education (2023), über PubMed",
      title:
        "Evaluating the effectiveness of a virtual mock interview for health professions students",
      url: "https://pubmed.ncbi.nlm.nih.gov/37561904/",
      note: "Begutachtet (Peer-Review). 19 Studierende, Fragebögen vorher und nachher, keine Kontrollgruppe.",
    },
    {
      by: "Powell und Bonaccio, CERIC",
      title: "Understanding interview anxiety: causes, coping and consequences",
      url: "https://cannexus.ceric.ca/download/378/en/2735/deborah-powell-silvia-bonaccio-understanding-interview-anxiety-causes-coping-and-consequences.pdf",
      note: "Präsentation der Forscherinnen. Die Korrelation stammt aus der Metaanalyse von Powell, Stanley und Brown von 2018.",
    },
    {
      by: "Tross und Maurer (2008), Journal of Occupational and Organizational Psychology 81",
      title:
        "The effect of coaching interviewees on subsequent interview performance in structured experience-based interviews",
      url: "https://doi.org/10.1348/096317907X248653",
      note: "Begutachtet (Peer-Review).",
    },
    {
      by: "Northwestern University Student Affairs Assessment (2014)",
      title: "Mock interview learning assessment 2013-2014",
      url: "https://www.northwestern.edu/studentaffairs/assessment/images/mock-interview-learning-assessment2013-2014.pdf",
      note: "Interner Bericht der Universität, nicht begutachtet.",
    },
    {
      by: "Sackett, Zhang, Berry und Lievens (2022), Journal of Applied Psychology 107(11)",
      title: "Revisiting meta-analytic estimates of validity in personnel selection",
      url: "https://doi.org/10.1037/apl0000994",
      note: "Begutachtete Metaanalyse (Peer-Review).",
    },
  ],
};

export default page;
