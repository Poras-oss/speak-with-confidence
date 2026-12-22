import { conversationSystemPrompt } from "@/config/prompts";
import { useT } from "@/i18n";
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

const SCENARIO = {};

export function ConversationScreen({ apiKey, userId, onExit, onFinish }: Props) {
  const t = useT();
  return (
    <VoiceSessionScreen<typeof SCENARIO>
      apiKey={apiKey}
      kind="conversation"
      mode="conversation"
      userId={userId}
      eyebrow={t("Everyday practice")}
      title={t("1-on-1 conversation")}
      intro={{ heading: "", body: "" }}
      staticScenario={SCENARIO}
      briefing={() => ({
        title: t("Casual conversation"),
        context: t(
          "A relaxed back-and-forth chat to build spoken fluency. Your partner keeps replies short so you do most of the talking, and quietly models the correct phrasing when you slip.",
        ),
        highlightLabel: t("How to get the most from it"),
        highlight: t("Answer in full sentences and add a detail or a reason each time."),
      })}
      systemPrompt={() => conversationSystemPrompt()}
      fallbackOpening={() => "Hi! How has your day been so far?"}
      fallbackReply="Sorry, I missed that. Could you say it again?"
      sessionLabel={() => "[Everyday conversation practice]"}
      startLabel={t("Start conversation")}
      onExit={onExit}
      onFinish={onFinish}
    />
  );
}
