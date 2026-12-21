import type { PageContent } from "../types";

const page: PageContent = {
  title: "Agentic AI Interviewfragen und Antworten (KI-Agenten)",
  description:
    "24 Agentic AI Interviewfragen mit Kurzantworten: Agenten, Workflows, Tool Use, ReAct, Memory, MCP, Multi-Agent-Design, Evaluation, Sicherheit. Mit Quellen.",
  h1: "Agentic AI Interviewfragen und Antworten zu KI-Agenten",
  lead: "Hier sind 24 Interviewfragen zu Agentic AI, also zu KI-Agenten, mit kurzen Antworten, geordnet von den Grundlagen bis zum Systemdesign. Jede Antwort besteht aus den zwei oder drei Sätzen, die ein Interviewer zuerst hören will, und die Definitionen stammen aus den veröffentlichten Quellen am Ende der Seite.",
  closing:
    "Ein Agenten-Design laut zu erklären ist schwerer, als darüber zu lesen. Übe mit einem Interviewer, der nach dem Warum fragt.",
  blocks: [
    { t: "h2", text: "Warum diese Fragen jetzt gestellt werden" },
    {
      t: "p",
      text: "Die Auswertung von Lightcast für den Stanford AI Index 2026 ergab, dass der Anteil der US-Stellenanzeigen, die Agentic-AI-Kenntnisse nennen, von 0,06 % im Jahr 2024 auf 0,23 % im Jahr 2025 gestiegen ist.[^1] Gartner erwartet, dass bis 2028 33 % der Unternehmenssoftware Agentic AI enthalten, gegenüber weniger als 1 % im Jahr 2024.[^2]",
    },
    {
      t: "p",
      text: "Dieselbe Mitteilung von Gartner sagt voraus, dass bis Ende 2027 mehr als 40 % der Agentic-AI-Projekte eingestellt werden, wegen der Kosten, eines unklaren Nutzens oder schwacher Risikokontrollen.[^2] Rechne mit Fragen, die prüfen, ob du weißt, wann ein Agent die falsche Wahl ist.",
    },

    { t: "h2", text: "Grundlagen" },
    { t: "h3", text: "1. What is an AI agent? (Was ist ein KI-Agent?)" },
    {
      t: "p",
      text: "Ein System, in dem ein Sprachmodell seinen nächsten Schritt selbst bestimmt: welches Tool es aufruft, mit welcher Eingabe, und wann es aufhört. Anthropic definiert einen Agenten als System, in dem das Modell seinen Ablauf und seine Tool-Nutzung dynamisch selbst steuert.[^3]",
    },
    {
      t: "h3",
      text: "2. How is an agent different from a workflow? (Worin unterscheidet sich ein Agent von einem Workflow?)",
    },
    {
      t: "p",
      text: "In einem Workflow sind die Schritte im Code festgelegt, und das Modell füllt sie aus. Bei einem Agenten wählt das Modell die Schritte zur Laufzeit. Workflows sind berechenbarer und günstiger. Agenten bewältigen Aufgaben, deren Schritte sich nicht im Voraus festlegen lassen.[^3]",
    },
    { t: "h3", text: "3. What is an augmented LLM? (Was ist ein erweitertes LLM?)" },
    {
      t: "p",
      text: "Ein Modell, an das Retrieval (das Abrufen von Dokumenten), Tools und Memory (ein Gedächtnis) angebunden sind. Es ist der Baustein, aus dem Workflows und Agenten bestehen.[^3]",
    },
    {
      t: "h3",
      text: "4. When should you not build an agent? (Wann sollte man keinen Agenten bauen?)",
    },
    {
      t: "p",
      text: "Wenn ein einzelner Modellaufruf oder ein fester Workflow die Aufgabe erledigt. Agenten erkaufen Flexibilität mit Latenz und Kosten. Der übliche Rat ist deshalb, mit dem einfachsten Design anzufangen und Autonomie erst dann hinzuzufügen, wenn sie messbar hilft.[^3]",
    },
    { t: "h3", text: "5. What is the agent loop? (Was ist der Agent Loop?)" },
    {
      t: "p",
      text: "Beobachten, entscheiden, handeln, wiederholen. Das Modell liest die Aufgabe und die bisherigen Ergebnisse und wählt eine Aktion, das System führt sie aus, und das Ergebnis geht zurück in den Kontext, bis das Modell entscheidet, dass es fertig ist, oder ein Limit erreicht wird.",
    },

    { t: "h2", text: "Tools und Reasoning" },
    { t: "h3", text: "6. What is tool calling? (Was ist Tool Calling?)" },
    {
      t: "p",
      text: "Das Modell gibt eine strukturierte Anfrage aus, meist JSON nach einem Schema, das du ihm vorgegeben hast. Dein Code führt sie aus und gibt das Ergebnis zurück. Das Modell selbst führt nie etwas aus.",
    },
    { t: "h3", text: "7. What is ReAct? (Was ist ReAct?)" },
    {
      t: "p",
      text: "Ein Muster aus einem Paper von 2022, bei dem das Modell zwischen Denkschritten (Reasoning) und Aktionen wechselt. Das Reasoning plant die nächste Aktion und passt sie an, und die Aktion holt Informationen von außen herein. Die Autoren zeigten, dass das Modell damit bei Frage-Antwort-Aufgaben weniger halluzinierte als mit Reasoning allein.[^4]",
    },
    {
      t: "h3",
      text: "8. How do you write a good tool description? (Wie schreibt man eine gute Tool-Beschreibung?)",
    },
    {
      t: "p",
      text: "Benenne das Tool nach dem, was es tut, sag, wann man es verwendet und wann nicht, beschreibe jeden Parameter und gib Fehler zurück, mit denen das Modell etwas anfangen kann. Eine vage Beschreibung ist eine häufige Ursache für falsche Tool Calls.",
    },
    {
      t: "h3",
      text: "9. What is the Model Context Protocol? (Was ist das Model Context Protocol?)",
    },
    {
      t: "p",
      text: "Ein offener Standard, den Anthropic im November 2024 veröffentlicht hat, um KI-Anwendungen mit Datenquellen und Tools zu verbinden. Ein MCP-Server kann jeden Client bedienen, der das Protokoll spricht. Das ersetzt eine eigene Integration für jede Kombination.[^5]",
    },
    {
      t: "h3",
      text: "10. What are the common workflow patterns? (Welche Workflow-Muster sind üblich?)",
    },
    {
      t: "p",
      text: "Prompt Chaining, Routing, Parallelization, Orchestrator-Workers und Evaluator-Optimizer.[^3] Halte für jedes Muster einen Anwendungsfall bereit, zum Beispiel Routing für Support-Anfragen verschiedener Art und Evaluator-Optimizer für Übersetzungen, die einen Prüfdurchgang brauchen.",
    },

    { t: "h2", text: "Memory und Kontext" },
    {
      t: "h3",
      text: "11. What kinds of memory can an agent have? (Welche Arten von Memory kann ein Agent haben?)",
    },
    {
      t: "p",
      text: "Das Kurzzeitgedächtnis ist das Context Window (Kontextfenster): das Gespräch und die bisherigen Tool-Ergebnisse. Langzeitgedächtnis ist alles, was außerhalb davon gespeichert ist und was der Agent bei Bedarf wieder einliest, etwa Dateien, eine Datenbank oder ein Vector Store.",
    },
    {
      t: "h3",
      text: "12. What happens when the context window fills up? (Was passiert, wenn das Context Window voll ist?)",
    },
    {
      t: "p",
      text: "Alte Inhalte müssen verworfen, zusammengefasst oder in externen Speicher verschoben werden. Wer einfach abschneidet, verliert die ursprünglichen Anweisungen. Die meisten Systeme behalten deshalb die Aufgabe und die wichtigsten Entscheidungen und komprimieren die Mitte.",
    },
    {
      t: "h3",
      text: "13. How is retrieval used in an agent? (Wie wird Retrieval in einem Agenten eingesetzt?)",
    },
    {
      t: "p",
      text: "Als Tool. Statt einmal Dokumente abzurufen, bevor das Modell antwortet, entscheidet der Agent, wann er sucht, liest die Ergebnisse und kann mit einer besseren Anfrage noch einmal suchen.",
    },

    { t: "h2", text: "Multi-Agent-Systeme" },
    {
      t: "h3",
      text: "14. When does a multi-agent design make sense? (Wann ist ein Multi-Agent-Design sinnvoll?)",
    },
    {
      t: "p",
      text: "Wenn Teilaufgaben unabhängig genug sind, um parallel zu laufen, oder getrennten Kontext brauchen, damit eine die andere nicht verdrängt. Es kostet mehr Token und bringt Koordinationsfehler mit sich, deshalb ist ein einzelner Agent der Normalfall.",
    },
    {
      t: "h3",
      text: "15. What is the orchestrator-workers pattern? (Was ist das Orchestrator-Workers-Muster?)",
    },
    {
      t: "p",
      text: "Ein führendes Modell zerlegt die Aufgabe zur Laufzeit in Teilaufgaben, übergibt jede an ein Worker-Modell und führt die Ergebnisse zusammen. Anders als bei der Parallelization sind die Teilaufgaben nicht im Voraus bekannt.[^3]",
    },
    {
      t: "h3",
      text: "16. How do agents hand work to each other? (Wie übergeben Agenten einander Arbeit?)",
    },
    {
      t: "p",
      text: "Über ein schriftliches Briefing. Der empfangende Agent sieht nur, was er bekommt. Die Übergabe muss deshalb das Ziel nennen, was schon versucht wurde und wie das Ergebnis aussehen soll.",
    },

    { t: "h2", text: "Evaluation und Zuverlässigkeit" },
    { t: "h3", text: "17. How do you evaluate an agent? (Wie evaluiert man einen Agenten?)" },
    {
      t: "p",
      text: "Zuerst am Ergebnis: Ist die Aufgabe im richtigen Zustand geendet? Dann am Weg: Zahl der Schritte, Tool-Fehler, Kosten und Zeit. Bau einen festen Satz von Aufgaben mit bekannten guten Ergebnissen und lass ihn bei jeder Änderung erneut laufen.",
    },
    {
      t: "h3",
      text: "18. Why do agents fail on long tasks? (Warum scheitern Agenten an langen Aufgaben?)",
    },
    {
      t: "p",
      text: "Fehler potenzieren sich. Wenn jeder Schritt in 95 % der Fälle stimmt, läuft eine Aufgabe mit 20 Schritten in etwa 36 % der Fälle fehlerfrei durch (0,95 hoch 20). Dagegen helfen Checkpoints, Prüfschritte und kürzere Aufgaben.",
    },
    {
      t: "h3",
      text: "19. How do you stop an agent looping forever? (Wie verhindert man, dass ein Agent endlos in einer Schleife läuft?)",
    },
    {
      t: "p",
      text: "Setz im Code harte Limits für Schritte, Zeit und Kosten, erkenne wiederholte identische Aufrufe und gib dem Modell eine Möglichkeit, abzubrechen und zu melden, dass es feststeckt.",
    },
    { t: "h3", text: "20. How do you debug an agent? (Wie debuggt man einen Agenten?)" },
    {
      t: "p",
      text: "Protokolliere jede Modelleingabe, jeden Tool Call und jedes Ergebnis als Trace und lies dann den Trace eines fehlgeschlagenen Laufs ab dem ersten falschen Schritt. Die Ursache ist oft fehlender Kontext oder ein unklares Tool.",
    },

    { t: "h2", text: "Sicherheit" },
    { t: "h3", text: "21. What is prompt injection? (Was ist Prompt Injection?)" },
    {
      t: "p",
      text: "Text in etwas, das der Agent liest, etwa in einer Webseite oder einer E-Mail, der so geschrieben ist, dass er wie eine Anweisung aussieht. Zur Abwehr behandelst du Tool-Ausgaben als Daten, begrenzt, was der Agent tun darf, und verlangst eine Freigabe für Aktionen, die sich nicht rückgängig machen lassen.",
    },
    {
      t: "h3",
      text: "22. What does human in the loop mean here? (Was bedeutet Human in the Loop hier?)",
    },
    {
      t: "p",
      text: "Ein Mensch gibt bestimmte Aktionen frei, bevor sie ausgeführt werden, etwa Geld senden, Daten löschen oder einem Kunden eine E-Mail schreiben. Welche Aktionen auf die Liste kommen, entscheidest du danach, wie gut sie sich rückgängig machen lassen.",
    },
    {
      t: "h3",
      text: "23. What is least privilege for an agent? (Was bedeutet Least Privilege bei einem Agenten?)",
    },
    {
      t: "p",
      text: "Gib ihm nur die Tools und Zugangsdaten, die die Aufgabe braucht, so eng begrenzt wie möglich. Ein Agent, der nur liest, kann nichts löschen.",
    },

    { t: "h2", text: "Eine Designfrage zum Üben" },
    {
      t: "h3",
      text: "24. Design an agent that handles customer refund requests (Entwerfen Sie einen Agenten, der Erstattungsanfragen von Kunden bearbeitet)",
    },
    {
      t: "p",
      text: "Eine starke Antwort behandelt der Reihe nach: ob die Aufgabe überhaupt einen Agenten braucht, die Tools (Bestellung nachschlagen, Richtlinie nachschlagen, Erstattung), welche Aktionen eine Freigabe brauchen, wie du den Agenten evaluieren würdest und was passiert, wenn er unsicher ist.",
    },
    {
      t: "talk",
      lines: [
        {
          who: "y",
          text: "I'd build an agent with access to the orders database and the payments API.\n\n(Ich würde einen Agenten bauen, der Zugriff auf die Bestelldatenbank und die Payments-API hat.)",
        },
        {
          who: "i",
          text: "Why an agent? What part of this can't a fixed workflow do?\n\n(Warum ein Agent? Welchen Teil davon kann ein fester Workflow nicht leisten?)",
        },
      ],
      caption: "Halte einen Grund bereit oder sag, dass du mit einem Workflow anfangen würdest.",
    },
    {
      t: "p",
      text: "Die Fragen zum Modell selbst stehen unter [Gen AI Interviewfragen](/questions/gen-ai-interview-questions). Um Antworten zum Systemdesign laut zu üben, probier ein [Mock-Interview mit Stimme](/voice-mock-interview).",
    },

    { t: "h2", text: "Fragen" },
    {
      t: "faq",
      items: [
        {
          q: "Was sollten Berufseinsteiger für Interviews zu Agentic AI vorbereiten?",
          a: "Die Fragen 1 bis 10 und ein kleines Projekt. Bau einen Agenten mit zwei oder drei Tools und sei in der Lage, eine Sache zu erklären, die schiefging, und wie du sie behoben hast.",
        },
        {
          q: "Muss ich ein bestimmtes Framework kennen?",
          a: "Kenne eines gut genug, um zu erklären, was es dir abnimmt, und beschreibe denselben Loop auch ohne es. Interviewer fragen häufiger nach Konzepten als nach der API einer Bibliothek.",
        },
        {
          q: "Sind das dieselben Fragen wie zu generativer KI?",
          a: "Sie überschneiden sich. Fragen zu generativer KI behandeln das Modell selbst: Transformer, RAG und Fine-Tuning. Fragen zu Agentic AI behandeln das, was du um das Modell herum baust.",
        },
      ],
    },
  ],
  sources: [
    {
      by: "Lightcast (2026)",
      title: "Four takeaways from the 2026 Stanford AI Index",
      url: "https://lightcast.io/resources/blog/stanford-ai-2026",
      note: "Daten aus Stellenanzeigen, die in Kapitel 4 des Stanford AI Index Report verwendet werden.",
    },
    {
      by: "Gartner (25. Juni 2025)",
      title: "Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027",
      url: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027",
      note: "Prognose von Analysten, keine Messung.",
    },
    {
      by: "Anthropic (Dezember 2024)",
      title: "Building effective agents",
      url: "https://www.anthropic.com/engineering/building-effective-agents",
    },
    {
      by: "Yao und Kollegen (2022), veröffentlicht auf der ICLR 2023",
      title: "ReAct: Synergizing Reasoning and Acting in Language Models",
      url: "https://arxiv.org/abs/2210.03629",
      note: "Begutachtet (Peer-Review).",
    },
    {
      by: "Anthropic (25. November 2024)",
      title: "Introducing the Model Context Protocol",
      url: "https://www.anthropic.com/news/model-context-protocol",
    },
  ],
};

export default page;
