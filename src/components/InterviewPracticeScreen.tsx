import { useCallback, useState, type ReactNode } from "react";
import { SlidersHorizontal } from "lucide-react";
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
import { useT } from "@/i18n";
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
  const t = useT();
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

  // What the interview will be built from, said in one line so the form can stay closed.
  const summary = [
    setup.targetRole.trim() || t("General software role"),
    resume ? t("Resume added") : t("No resume yet"),
    setup.jobDescription.trim() ? t("Job description added") : null,
    t(difficulty),
    t(length.name),
    t("{style} interviewer", { style: t(persona.name) }),
  ].filter(Boolean);

  const selectionHeader = (
    <details className="group bg-card border border-border rounded-3xl">
      <summary className="cursor-pointer list-none p-4 sm:p-5 flex items-center gap-4 [&::-webkit-details-marker]:hidden">
        <span className="shrink-0 w-12 h-12 rounded-full bg-secondary text-warm flex items-center justify-center">
          <SlidersHorizontal className="w-5 h-5" strokeWidth={1.75} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-base sm:text-lg text-warm font-semibold">
            {t("Make it about your job")}
          </span>
          <span className="block text-sm text-warm-muted leading-snug mt-0.5">
            {summary.join(" · ")}
          </span>
        </span>
        <span className="shrink-0 text-sm text-primary font-medium group-open:hidden">{t("Change")}</span>
        <span className="shrink-0 text-sm text-primary font-medium hidden group-open:inline">
          {t("Done")}
        </span>
      </summary>
      <div className="px-4 sm:px-5 pb-5 pt-1 space-y-6 border-t border-border/60">
      <Group title={t("The job")}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block">
            <span className="block text-xs text-warm-muted mb-1.5">
              {t("Role you're interviewing for")}
            </span>
            <input
              className={fieldClass}
              value={setup.targetRole}
              onChange={(e) => setSetup({ targetRole: e.target.value })}
              placeholder={t("e.g. Backend engineer, fintech startup")}
              maxLength={120}
            />
            <span className="block text-[11px] text-warm-muted/70 mt-1.5">
              {t("Leave empty for a general software role.")}
            </span>
          </label>
          <label className="block">
            <span className="block text-xs text-warm-muted mb-1.5">{t("Interview date (optional)")}</span>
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
            {t("Job description (optional, paste it for questions based on the actual role)")}
          </span>
          <textarea
            className={`${fieldClass} min-h-24 resize-y`}
            value={setup.jobDescription}
            onChange={(e) => setSetup({ jobDescription: e.target.value })}
            placeholder={t("Paste the job description here")}
            maxLength={6000}
          />
        </label>
      </Group>

      <Group title={t("You")}>
        <ResumePanel resume={resume} onChange={onResumeChange} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <Choice label={t("Your level")}>
            {DIFFICULTIES.map((d) => (
              <ChoiceButton
                key={d}
                active={difficulty === d}
                onClick={() => onSettingsChange({ difficulty: d })}
              >
                {t(d)}
              </ChoiceButton>
            ))}
          </Choice>
          <label className="block">
            <span className="block text-xs text-warm-muted mb-1.5">
              {t("Focus area (used in the technical round)")}
            </span>
            <select
              className={fieldClass}
              value={domain}
              onChange={(e) => onSettingsChange({ domain: e.target.value as Domain })}
            >
              {DOMAINS.map((d) => (
                <option key={d} value={d}>
                  {t(d)}
                </option>
              ))}
            </select>
          </label>
        </div>
      </Group>

      <Group title={t("The interview")}>
        <Choice label={t("Length")}>
          {INTERVIEW_LENGTHS.map((l) => (
            <ChoiceButton
              key={l.count}
              active={length.count === l.count}
              onClick={() => setSetup({ questionCount: l.count })}
              detail={t(l.detail)}
            >
              {t(l.name)}
            </ChoiceButton>
          ))}
        </Choice>
        <div className="mt-4">
          <Choice label={t("Interviewer style")}>
            {PERSONAS.map((p) => (
              <ChoiceButton
                key={p.id}
                active={setup.persona === p.id}
                onClick={() => setSetup({ persona: p.id })}
                detail={t(p.description)}
              >
                {t(p.name)}
              </ChoiceButton>
            ))}
          </Choice>
        </div>
      </Group>
      </div>
    </details>
  );

  return (
    <VoiceSessionScreen<Scenario>
      apiKey={apiKey}
      kind="interview"
      mode="interview"
      userId={userId}
      eyebrow={t("Mock interview")}
      title={t("Pick your interview")}
      intro={{
        heading: t("Which interview do you want to practise?"),
        body: t("Pick one. The interviewer asks follow-ups and you get a report at the end."),
      }}
      options={INTERVIEW_TYPES}
      optionRoleLabel={t("Interviewer")}
      selectionHeader={selectionHeader}
      continueLabel={t("Prepare my interview")}
      plannedQuestions={(s) => s.plan?.length || length.count}
      loadScenario={loadScenario}
      briefing={(s) => ({
        title: s.interviewTitle,
        subtitle: t(
          "Role: {role} · {count} questions plus follow-ups · Interviewer style: {style}",
          { role: s.role, count: s.plan?.length || length.count, style: t(persona.name) },
        ),
        context: s.context,
        highlightLabel: t("Opening question"),
        highlight: `"${s.openingQuestion}"`,
        chipsLabel: t("You'll be evaluated on"),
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
      reportNotes={(s) =>
        [
          `Candidate level: ${difficulty}`,
          ...(s.plan ?? []).map(
            (item, i) =>
              `Planned question ${i + 1} (${item.competency}): ${item.question}\n  A strong answer contains: ${item.listenFor}`,
          ),
        ].join("\n")
      }
      startLabel={t("Start interview")}
      onExit={onExit}
      onFinish={onFinish}
    />
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="pt-4">
      <h3 className="text-sm text-warm font-semibold mb-3">{title}</h3>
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
