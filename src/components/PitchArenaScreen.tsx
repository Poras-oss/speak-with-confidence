import { useCallback } from "react";
import { generateJson } from "@/hooks/useGroqAI";
import { pitchScenarioPrompt, pitchSystemPrompt } from "@/config/prompts";
import { PITCH_TYPES, type PitchType } from "@/config/modes";
import { VoiceSessionScreen, type VoiceSessionResult } from "./VoiceSessionScreen";

interface Props {
  apiKey: string;
  userId?: string;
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
  goal: string;
}

export function PitchArenaScreen({ apiKey, userId, onExit, onFinish }: Props) {
  const loadScenario = useCallback(
    async (optionId: string | null) => {
      const scenario = await generateJson<Scenario>(
        apiKey,
        pitchScenarioPrompt(optionId as PitchType),
      );
      if (!scenario?.scenarioTitle) throw new Error("Scenario was incomplete");
      return scenario;
    },
    [apiKey],
  );

  return (
    <VoiceSessionScreen<Scenario>
      apiKey={apiKey}
      kind="pitch"
      mode="pitch"
      userId={userId}
      eyebrow="Persuasion"
      title="Convince the room"
      intro={{
        heading: "Pitch to a skeptical audience",
        body: "Choose who you're pitching to. They will raise objections and you answer them out loud.",
      }}
      options={PITCH_TYPES}
      optionRoleLabel="Audience"
      loadScenario={loadScenario}
      briefing={(s) => ({
        title: s.scenarioTitle,
        context: s.context,
        highlightLabel: "Your goal",
        highlight: s.goal,
      })}
      systemPrompt={(s, option) =>
        pitchSystemPrompt(option!.id as PitchType, option!.name, JSON.stringify(s, null, 2))
      }
      fallbackOpening={() => "Thanks for coming in. Go ahead with your pitch."}
      sessionLabel={(s, option) =>
        `[Convince the room - ${option?.name}]\nScenario: ${s.scenarioTitle}\nGoal: ${s.goal}`
      }
      startLabel="Start pitch"
      onExit={onExit}
      onFinish={onFinish}
    />
  );
}
