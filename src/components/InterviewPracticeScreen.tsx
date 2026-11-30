import { useCallback, useState, type ReactNode } from "react";
import { generateJson } from "@/hooks/useGroqAI";
import { interviewScenarioPrompt, interviewSystemPrompt } from "@/config/prompts";
import {
  DOMAINS,
  INTERVIEW_TYPES,
  type Difficulty,
  type Domain,
  type InterviewType,
} from "@/config/modes";
import {
  INTERVIEW_LENGTHS,
  PERSONAS,
  loadInterviewSetup,
  saveInterviewSetup,
  type InterviewSetup,
} from "@/config/interview";
import type { ResumeState } from "@/hooks/useSessionStore";
import { ResumePanel } from "./ResumePanel";
import { VoiceSessionScreen, type VoiceSessionResult } from "./VoiceSessionScreen";

interface Props {
  apiKey: string;
  userId?: string;
  difficulty: Difficulty;
  domain: Domain;
  onSettingsChange: (patch: { difficulty?: Difficulty; domain?: Domain }) => void;
  resume: ResumeState | null;
  onResumeChange: (resume: ResumeState | null) => void;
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

const DIFFICULTIES: Difficulty[] = ["Beginner", "Intermediate", "Advanced"];

const fieldClass =
  "w-full bg-input border border-border rounded-xl px-3 py-2.5 text-sm text-warm placeholder:text-warm-muted/50 focus:outline-none focus:border-primary/60";

export function InterviewPracticeScreen({
  apiKey,
  userId,
  difficulty,
  domain,
  onSettingsChange,
  resume,
  onResumeChange,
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
  const length =
    INTERVIEW_LENGTHS.find((l) => l.count === setup.questionCount) ?? INTERVIEW_LENGTHS[1];
  const resumeText = resume?.text;

  const loadScenario = useCallback(
    async (optionId: string | null) => {
      const scenario = await generateJson<Scenario>(
        apiKey,
        interviewScenarioPrompt(
          optionId as InterviewType,
          difficulty,
          domain,
          {
            targetRole: setup.targetRole,
            jobDescription: setup.jobDescription,
            resume: resumeText,
          },
          length.count,
        ),
      );
      if (!scenario?.openingQuestion) throw new Error("Scenario was incomplete");
      return {
        ...scenario,
        competencies: Array.isArray(scenario.competencies) ? scenario.competencies : [],
      };
    },
    [apiKey, difficulty, domain, resumeText, setup.targetRole, setup.jobDescription, length.count],
  );

  const selectionHeader = (
    <div className="bg-card border border-border rounded-2xl p-5 md:p-6 mb-6 space-y-6">
      <Group step="1" title="The job">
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
            <span className="block text-[11px] text-warm-muted/70 mt-1.5">
              Leave empty for a general software role.
            </span>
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
        <label className="block mt-4">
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
      </Group>

      <Group step="2" title="You">
        <ResumePanel resume={resume} onChange={onResumeChange} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <Choice label="Your level">
            {DIFFICULTIES.map((d) => (
              <ChoiceButton
                key={d}
                active={difficulty === d}
                onClick={() => onSettingsChange({ difficulty: d })}
              >
                {d}
              </ChoiceButton>
            ))}
          </Choice>
          <label className="block">
            <span className="block text-xs text-warm-muted mb-1.5">
              Focus area (used in the technical round)
            </span>
            <select
              className={fieldClass}
              value={domain}
              onChange={(e) => onSettingsChange({ domain: e.target.value as Domain })}
            >
              {DOMAINS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </label>
        </div>
      </Group>

      <Group step="3" title="The interview">
        <Choice label="Length">
          {INTERVIEW_LENGTHS.map((l) => (
            <ChoiceButton
              key={l.count}
              active={length.count === l.count}
              onClick={() => setSetup({ questionCount: l.count })}
              detail={l.detail}
            >
              {l.name}
            </ChoiceButton>
          ))}
        </Choice>
        <div className="mt-4">
          <Choice label="Interviewer style">
            {PERSONAS.map((p) => (
              <ChoiceButton
                key={p.id}
                active={setup.persona === p.id}
                onClick={() => setSetup({ persona: p.id })}
                detail={p.description}
              >
                {p.name}
              </ChoiceButton>
            ))}
          </Choice>
        </div>
      </Group>

      <div className="text-xs uppercase tracking-[0.2em] text-warm-muted pt-1">
        <span className="text-warm-muted/60 mr-2">4</span>Pick the round
      </div>
    </div>
  );

  return (
    <VoiceSessionScreen<Scenario>
      apiKey={apiKey}
      kind="interview"
      mode="interview"
      userId={userId}
      eyebrow="Mock interview"
      title="Set up your interview"
      intro={{
        heading: "Practice the interview, not just the answers",
        body: "Everything is set here, once. The interviewer asks follow-ups, pushes for specifics, and reports on the whole conversation.",
      }}
      options={INTERVIEW_TYPES}
      optionRoleLabel="Interviewer"
      selectionHeader={selectionHeader}
      continueLabel="Prepare my interview"
      plannedQuestions={(s) => s.plan?.length || length.count}
      loadScenario={loadScenario}
      briefing={(s) => ({
        title: s.interviewTitle,
        subtitle: `Role: ${s.role} · ${s.plan?.length || length.count} questions plus follow-ups · Interviewer style: ${persona.name}`,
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

function Group({ step, title, children }: { step: string; title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="text-xs uppercase tracking-[0.2em] text-warm-muted mb-3">
        <span className="text-warm-muted/60 mr-2">{step}</span>
        {title}
      </h3>
      {children}
    </section>
  );
}

function Choice({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="block text-xs text-warm-muted mb-1.5">{label}</legend>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">{children}</div>
    </fieldset>
  );
}

function ChoiceButton({
  active,
  onClick,
  detail,
  children,
}: {
  active: boolean;
  onClick: () => void;
  detail?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`text-left rounded-xl border px-3 py-2.5 transition ${
        active ? "border-primary/70 bg-primary/10" : "border-border hover:border-warm/30"
      }`}
    >
      <span className="block text-sm text-warm font-medium">{children}</span>
      {detail && (
        <span className="block text-[11px] text-warm-muted leading-snug mt-0.5">{detail}</span>
      )}
    </button>
  );
}
