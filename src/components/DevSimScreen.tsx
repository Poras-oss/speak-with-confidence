import { useCallback } from "react";
import { generateJson } from "@/hooks/useGroqAI";
import { devSimScenarioPrompt, devSimSystemPrompt } from "@/config/prompts";
import { DEV_SIM_SUBMODES, type DevSimSubMode, type Difficulty } from "@/config/modes";
import { useT } from "@/i18n";
import { VoiceSessionScreen, type VoiceSessionResult } from "./VoiceSessionScreen";

interface Props {
  apiKey: string;
  userId?: string;
  difficulty: Difficulty;
  onExit: () => void;
  onFinish: (
    transcript: string,
    durationSec: number,
    label: string,
    result: VoiceSessionResult,
  ) => void;
}

interface Scenario {
  scenarioTitle: string;
  context: string;
  codeSnippet: string | null;
  goal: string;
}

export function DevSimScreen({ apiKey, userId, difficulty, onExit, onFinish }: Props) {
  const t = useT();
  const loadScenario = useCallback(
    async (optionId: string | null) => {
      const scenario = await generateJson<Scenario>(
        apiKey,
        devSimScenarioPrompt(optionId as DevSimSubMode, difficulty),
      );
      if (!scenario?.scenarioTitle) throw new Error("Scenario was incomplete");
      return scenario;
    },
    [apiKey, difficulty],
  );

  return (
    <VoiceSessionScreen<Scenario>
      apiKey={apiKey}
      kind="devsim"
      mode="devsim"
      userId={userId}
      eyebrow={t("Technical collaboration")}
      title={t("Engineering scenarios")}
      intro={{
        heading: t("Talk through real engineering work"),
        body: t(
          "Pick a scenario and speak out loud to review code, explain a design, or guide a teammate through a bug.",
        ),
      }}
      options={DEV_SIM_SUBMODES}
      optionRoleLabel={t("You're talking to")}
      loadScenario={loadScenario}
      briefing={(s) => ({
        title: s.scenarioTitle,
        context: s.context,
        code: s.codeSnippet,
        highlightLabel: t("Your goal"),
        highlight: s.goal,
      })}
      systemPrompt={(s, option) =>
        devSimSystemPrompt(option!.id as DevSimSubMode, option!.name, JSON.stringify(s, null, 2))
      }
      fallbackOpening={() => "Hey, ready to look at this together? Walk me through what you see."}
      sessionLabel={(s, option) =>
        `[Dev simulation - ${option?.name}]\nScenario: ${s.scenarioTitle}\nGoal: ${s.goal}`
      }
      startLabel={t("Start session")}
      onExit={onExit}
      onFinish={onFinish}
    />
  );
}
