import { useCallback, useMemo, useState } from "react";
import { generateJson } from "@/hooks/useGroqAI";
import { interviewScenarioPrompt, interviewSystemPrompt } from "@/config/prompts";
import { INTERVIEW_TYPES, type Difficulty, type InterviewType } from "@/config/modes";
import {
  PERSONAS,
  loadInterviewSetup,
  saveInterviewSetup,
  type InterviewSetup,
} from "@/config/interview";
import { VoiceSessionScreen, type VoiceSessionResult } from "./VoiceSessionScreen";

interface Props {
  apiKey: string;
  userId?: string;
  difficulty: Difficulty;
  domain: string;
  resumeText?: string;
  onExit: () => void;
  onFinish: (
    transcript: string,
    durationSec: number,
    label: string,
    result: VoiceSessionResult,
  ) => void;
}

interface PlanItem {
  competency: string;
  question: string;
  listenFor: string;
}

interface Scenario {
  interviewTitle: string;
  role: string;
  context: string;
  openingQuestion: string;
  competencies: string[];
  plan?: PlanItem[];
}

const fieldClass =
  "w-full bg-input border border-border rounded-xl px-3 py-2.5 text-sm text-warm placeholder:text-warm-muted/50 focus:outline-none focus:border-primary/60";

export function InterviewPracticeScreen({
  apiKey,
  userId,
  difficulty,
  domain,
  resumeText,
  onExit,
  onFinish,
}: Props) {
  const [setup, setSetupState] = useState<InterviewSetup>(() => loadInterviewSetup());
  const setSetup = (patch: Partial<InterviewSetup>) => {
    setSetupState((prev) => {
      const next = { ...prev, ...patch };
      saveInterviewSetup(next);
      return next;
    });
  };
  const persona = PERSONAS.find((p) => p.id === setup.persona) ?? PERSONAS[1];

  const loadScenario = useCallback(
    async (optionId: string | null) => {
      const scenario = await generateJson<Scenario>(
        apiKey,
        interviewScenarioPrompt(optionId as InterviewType, difficulty, domain, {
          targetRole: setup.targetRole,
          jobDescription: setup.jobDescription,
          resume: resumeText,
        }),
      );
      if (!scenario?.openingQuestion) throw new Error("Scenario was incomplete");
      return {
        ...scenario,
        competencies: Array.isArray(scenario.competencies) ? scenario.competencies : [],
      };
    },
    [apiKey, difficulty, domain, resumeText, setup.targetRole, setup.jobDescription],
  );

  const selectionHeader = useMemo(
    () => (
      <div className="bg-card border border-border rounded-2xl p-5 md:p-6 mb-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block">
            <span className="block text-xs text-warm-muted mb-1.5">
              Role you're interviewing for
            </span>
            <input
              className={fieldClass}
              value={setup.targetRole}
              onChange={(e) => setSetup({ targetRole: e.target.value })}
              placeholder="e.g. Backend engineer, fintech startup"
              maxLength={120}
            />
          </label>
          <label className="block">
            <span className="block text-xs text-warm-muted mb-1.5">Interview date (optional)</span>
            <input
              type="date"
              className={fieldClass}
              value={setup.interviewDate}
              onChange={(e) => setSetup({ interviewDate: e.target.value })}
            />
          </label>
        </div>
        <label className="block">
          <span className="block text-xs text-warm-muted mb-1.5">
            Job description (optional, paste it for questions based on the actual role)
          </span>
          <textarea
            className={`${fieldClass} min-h-24 resize-y`}
            value={setup.jobDescription}
            onChange={(e) => setSetup({ jobDescription: e.target.value })}
            placeholder="Paste the job description here"
            maxLength={6000}
          />
        </label>
        <fieldset>
          <legend className="block text-xs text-warm-muted mb-2">Interviewer style</legend>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {PERSONAS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSetup({ persona: p.id })}
                aria-pressed={setup.persona === p.id}
                className={`text-left rounded-xl border px-3 py-2.5 transition ${
                  setup.persona === p.id
                    ? "border-primary/70 bg-primary/10"
                    : "border-border hover:border-warm/30"
                }`}
              >
                <span className="block text-sm text-warm font-medium">{p.name}</span>
                <span className="block text-[11px] text-warm-muted leading-snug mt-0.5">
                  {p.description}
                </span>
              </button>
            ))}
          </div>
        </fieldset>
        <p className="text-[11px] text-warm-muted/70">
          {resumeText
            ? "Your uploaded resume will be used to ground the questions."
            : "Tip: upload your resume on the home screen for questions about your own projects."}
        </p>
      </div>
    ),
    [setup, resumeText],
  );

  return (
    <VoiceSessionScreen<Scenario>
      apiKey={apiKey}
      kind="interview"
      mode="interview"
      userId={userId}
      eyebrow="Mock interview"
      title="AI mock interview"
      intro={{
        heading: "Practice the interview, not just the answers",
        body: "Tell the interviewer what you're applying for, then pick a round. It asks follow-ups, pushes for specifics, and reports on the whole conversation.",
      }}
      options={INTERVIEW_TYPES}
      optionRoleLabel="Interviewer"
      selectionHeader={selectionHeader}
      loadScenario={loadScenario}
      briefing={(s) => ({
        title: s.interviewTitle,
        subtitle: `Role: ${s.role} · Interviewer style: ${persona.name}`,
        context: s.context,
        highlightLabel: "Opening question",
        highlight: `"${s.openingQuestion}"`,
        chipsLabel: "You'll be evaluated on",
        chips: s.competencies,
      })}
      systemPrompt={(s, option) =>
        interviewSystemPrompt(
          option?.name ?? "Interview",
          JSON.stringify(s, null, 2),
          persona.style,
        )
      }
      fallbackOpening={(s) => s.openingQuestion}
      fallbackReply="I missed part of that. Can you restate your answer with one concrete example?"
      sessionLabel={(s, option) =>
        `[Mock interview - ${option?.name ?? "Interview"}]\nRole: ${s.role}\nRound: ${s.interviewTitle}\nCompetencies: ${s.competencies.join(", ")}`
      }
      startLabel="Start interview"
      onExit={onExit}
      onFinish={onFinish}
    />
  );
}
