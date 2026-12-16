import { languageInstruction } from "@/config/practiceLanguage";
import { geminiChat, geminiChatStream } from "@/server/gemini.functions";
import type { SessionMetrics, TurnRecord } from "@/utils/speechMetrics";
import { recordUsage, recordUsageFromHeaders, reportLimitHit } from "@/utils/usage";

/** Feedback on one answer, tied to the user's own words. */
export interface AnswerFeedback {
  /** Which of the user's replies this is about, counting from 1. Absent on older reports. */
  answer?: number;
  question: string;
  quote: string;
  competency: string;
  score: number;
  missing: string;
  stronger: string;
}

export interface Drill {
  title: string;
  focus: string;
  prompt: string;
  seconds: number;
}

/** Thrown when the server refuses a request because a usage limit was reached. */
export class LimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LimitError";
  }
}

const isLimitMessage = (message: string | null | undefined) =>
  !!message && /limit reached|limit exceeded/i.test(message);

export interface FeedbackPayload {
  scores: {
    structure: number;
    clarity: number;
    completeness: number;
    confidence_estimate: number;
  };
  nailed: string[];
  improve: string[];
  ideal_framework: string[];
  improved_response: string;
  reframe: string;
  resources: { title: string; description: string; type: string }[];
  // Present on reports for spoken, two-way sessions.
  answers?: AnswerFeedback[];
  competencies?: { name: string; score: number }[];
  drills?: Drill[];
  /** Computed in code from turn timing, not by the model. */
  metrics?: SessionMetrics;
  turns?: TurnRecord[];
}

/** Adds the practice-language instruction to a conversation. A no-op in English. */
function inPracticeLanguage<T extends { role: string; content: string }[] | undefined>(
  messages: T,
): T {
  const note = languageInstruction();
  if (!note || !messages) return messages;
  const first = messages.findIndex((m) => m.role === "system");
  if (first === -1) return [{ role: "system", content: note.trim() }, ...messages] as T;
  return messages.map((m, i) => (i === first ? { ...m, content: m.content + note } : m)) as T;
}

async function chat(
  apiKey: string,
  prompt: string | undefined,
  messages: { role: string; content: string }[] | undefined,
  opts?: {
    temperature?: number;
    max_tokens?: number;
    reasoning_effort?: "low" | "medium" | "high";
    tier?: "fast" | "report";
    schema?: Record<string, unknown>;
    /** Ask for Claude. The server uses it when it has an Anthropic key, else Gemini. */
    claude?: boolean;
  },
) {
  const result = await geminiChat({
    data: {
      prompt: prompt === undefined ? undefined : prompt + languageInstruction(),
      messages: inPracticeLanguage(messages),
      temperature: opts?.temperature ?? 0.7,
      max_tokens: opts?.max_tokens ?? 1024,
      apiKeyOverride: apiKey || undefined,
      tier: opts?.tier,
      schema: opts?.schema,
      provider: opts?.claude ? "claude" : undefined,
    },
  });
  recordUsage("chat", result.usage);
  if (!result.ok) {
    if (isLimitMessage(result.error)) {
      reportLimitHit();
      throw new LimitError(result.error!);
    }
    throw new Error(result.error || "Gemini request failed");
  }
  if (!result.content?.trim()) {
    throw new Error("Empty response from Gemini API.");
  }
  return result.content;
}

export async function generateText(apiKey: string, prompt: string) {
  // gpt-oss-120b counts reasoning toward max_tokens; 200 was often all reasoning and no question.
  const out = await chat(apiKey, prompt, undefined, { temperature: 0.85, max_tokens: 1024, reasoning_effort: "low", claude: true });
  return out.replace(/^["']|["']$/g, "").trim();
}

/** Generates text and parses the JSON object in it. Throws if none is found. */
export async function generateJson<T>(apiKey: string, prompt: string): Promise<T> {
  const out = await chat(apiKey, prompt, undefined, { temperature: 0.8, max_tokens: 1536, claude: true });
  return extractJson(out) as T;
}

export async function generateChatResponse(apiKey: string, messages: { role: string; content: string }[]) {
  const out = await chat(apiKey, undefined, messages, { temperature: 0.7, max_tokens: 800, reasoning_effort: "low" });
  return out.trim();
}

/** Yields the reply as text chunks while the model is still generating. */
export async function* streamChatResponse(
  apiKey: string,
  messages: { role: string; content: string }[],
  signal?: AbortSignal,
): AsyncGenerator<string> {
  const res = await geminiChatStream({
    data: { messages: inPracticeLanguage(messages), temperature: 0.7, max_tokens: 400, apiKeyOverride: apiKey || undefined },
    signal,
  });
  recordUsageFromHeaders("chat", res.headers);
  if (!res.ok || !res.body) {
    const text = await res.text().catch(() => "");
    if (res.status === 429 || isLimitMessage(text)) {
      reportLimitHit();
      throw new LimitError(text || "Usage limit reached.");
    }
    throw new Error(text || `Chat stream failed (${res.status})`);
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value, { stream: true });
      if (chunk) yield chunk;
    }
  } finally {
    reader.cancel().catch(() => {});
  }
}

export async function generateFeedback(apiKey: string, prompt: string): Promise<FeedbackPayload> {
  try {
    const out = await chat(apiKey, prompt, undefined, { temperature: 0.4, max_tokens: 2048, reasoning_effort: "low", claude: true });
    const json = extractJson(out);
    return normalizeFeedback(json);
  } catch (e) {
    if (e instanceof LimitError) throw e;
    // Fallback only when the main call fails
    return fallbackFeedback();
  }
}

/**
 * Full report for a spoken session. Unlike generateFeedback this throws on
 * failure: a made-up fallback report would be worse than an honest retry, and
 * the conversation itself is already saved.
 */
export async function generateReport(apiKey: string, prompt: string): Promise<FeedbackPayload> {
  const out = await chat(apiKey, prompt, undefined, {
    temperature: 0.3,
    // Room for a long interview's answers, plus whatever the model spends thinking.
    max_tokens: 12000,
    tier: "report",
    schema: REPORT_SCHEMA,
    claude: true,
  });
  return normalizeFeedback(extractJson(out));
}

const text = { type: "STRING" };
const score = { type: "INTEGER" };
const list = (items: unknown) => ({ type: "ARRAY", items });
const object = (properties: Record<string, unknown>) => ({
  type: "OBJECT",
  properties,
  required: Object.keys(properties),
});

/** The shape the report model must answer in, so the reply always parses. */
const REPORT_SCHEMA = object({
  scores: object({
    structure: score,
    clarity: score,
    completeness: score,
    confidence_estimate: score,
  }),
  nailed: list(text),
  improve: list(text),
  ideal_framework: list(text),
  improved_response: text,
  reframe: text,
  resources: list(object({ title: text, description: text, type: text })),
  answers: list(
    object({
      answer: score,
      question: text,
      quote: text,
      competency: text,
      score,
      missing: text,
      stronger: text,
    }),
  ),
  competencies: list(object({ name: text, score })),
  drills: list(object({ title: text, focus: text, prompt: text, seconds: score })),
});

/** Most replies a report gives feedback on. */
export const MAX_REPORT_ANSWERS = 12;

export async function testApiKey(apiKey: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const result = await geminiChat({
      data: {
        prompt: "Say hi",
        temperature: 0,
        max_tokens: 64,
        apiKeyOverride: apiKey || undefined,
      },
    });
    if (result.ok && result.content) return { ok: true };
    return { ok: false, error: result.error || "Empty response from Gemini API." };
  } catch (e: any) {
    return { ok: false, error: e?.message || "Request failed." };
  }
}

/** True if the server has a configured GEMINI_API_KEY (no client key needed). */
export async function serverKeyAvailable(): Promise<boolean> {
  try {
    const result = await geminiChat({
      data: { prompt: "ping", temperature: 0, max_tokens: 32 },
    });
    // ok=true means it worked. ok=false with "not configured" means no env key.
    if (result.ok) return true;
    if (result.error && result.error.includes("not configured")) return false;
    // Other errors (e.g. rate limit) still mean a key is configured.
    return true;
  } catch {
    return false;
  }
}

function extractJson(s: string): any {
  const fence = s.match(/```(?:json)?\s*([\s\S]*?)```/);
  const candidate = fence ? fence[1] : s;
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("No JSON found in feedback response");
  const slice = candidate.slice(start, end + 1);
  return JSON.parse(slice);
}

function clamp(n: any) {
  const v = Number(n);
  if (!Number.isFinite(v)) return 0;
  return Math.max(0, Math.min(10, Math.round(v)));
}

function normalizeFeedback(obj: any): FeedbackPayload {
  return {
    scores: {
      structure: clamp(obj?.scores?.structure),
      clarity: clamp(obj?.scores?.clarity),
      completeness: clamp(obj?.scores?.completeness),
      confidence_estimate: clamp(obj?.scores?.confidence_estimate),
    },
    nailed: Array.isArray(obj?.nailed) ? obj.nailed.slice(0, 4).map(String) : [],
    improve: Array.isArray(obj?.improve) ? obj.improve.slice(0, 4).map(String) : [],
    ideal_framework: Array.isArray(obj?.ideal_framework) ? obj.ideal_framework.slice(0, 8).map(String) : [],
    improved_response: typeof obj?.improved_response === "string" ? obj.improved_response : "Keep practicing to formulate a stronger response.",
    reframe: typeof obj?.reframe === "string" ? obj.reframe : "Every rep counts. Try again.",
    resources: Array.isArray(obj?.resources)
      ? obj.resources.slice(0, 3).map((r: any) => ({
          title: typeof r?.title === "string" ? r.title : "Resource",
          description: typeof r?.description === "string" ? r.description : "",
          type: typeof r?.type === "string" ? r.type : "article",
        }))
      : [],
    answers: Array.isArray(obj?.answers)
      ? obj.answers
          .slice(0, MAX_REPORT_ANSWERS)
          .map((a: any) => ({
            answer: Number.isInteger(a?.answer) && a.answer > 0 ? a.answer : undefined,
            question: String(a?.question ?? ""),
            quote: String(a?.quote ?? ""),
            competency: String(a?.competency ?? ""),
            score: clamp(a?.score),
            missing: String(a?.missing ?? ""),
            stronger: String(a?.stronger ?? ""),
          }))
          .filter((a: AnswerFeedback) => a.quote || a.stronger)
      : undefined,
    competencies: Array.isArray(obj?.competencies)
      ? obj.competencies
          .slice(0, 5)
          .map((c: any) => ({ name: String(c?.name ?? "").trim(), score: clamp(c?.score) }))
          .filter((c: { name: string }) => c.name)
      : undefined,
    drills: Array.isArray(obj?.drills)
      ? obj.drills
          .slice(0, 3)
          .map((d: any) => ({
            title: String(d?.title ?? "Drill"),
            focus: String(d?.focus ?? ""),
            prompt: String(d?.prompt ?? "").trim(),
            seconds: Math.max(30, Math.min(180, Math.round(Number(d?.seconds) || 90))),
          }))
          .filter((d: Drill) => d.prompt)
      : undefined,
  };
}

function fallbackFeedback(): FeedbackPayload {
  return {
    scores: { structure: 5, clarity: 5, completeness: 5, confidence_estimate: 5 },
    nailed: ["You showed up and spoke — that's the rep that matters."],
    improve: ["Feedback service was unreachable. Try again in a moment."],
    ideal_framework: [
      "Open with a one-line summary of your point.",
      "Give 2–3 supporting reasons or examples.",
      "Close with the takeaway or a confident summary.",
    ],
    improved_response: "The model hiccuped — your effort still counts. We cannot generate an improved response right now.",
    reframe: "The model hiccuped — your effort still counts. Try once more.",
    resources: [
      {
        title: "Communication Frameworks",
        description: "Explore the STAR method (Situation, Task, Action, Result) for structured storytelling.",
        type: "framework"
      }
    ],
  };
}
