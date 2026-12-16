import { createServerFn } from "@tanstack/react-start";
import { enforceUsageLimit, type UsageCount } from "./limits";

const BASE_URL = "https://api.groq.com/openai/v1";
const MODEL = "openai/gpt-oss-120b";

interface ChatInput {
  prompt?: string;
  messages?: { role: string; content: string }[];
  temperature?: number;
  max_tokens?: number;
  apiKeyOverride?: string;
  reasoning_effort?: "low" | "medium" | "high";
}

function extractMessageContent(message: any): string {
  const raw = message?.content;
  if (typeof raw === "string") return raw.trim();
  if (Array.isArray(raw)) {
    return raw
      .map((part) => {
        if (typeof part === "string") return part;
        if (part && typeof part.text === "string") return part.text;
        return "";
      })
      .join("")
      .trim();
  }
  return "";
}

export const groqChat = createServerFn({ method: "POST" })
  .inputValidator((input: ChatInput) => {
    if (!input || (!input.prompt && !input.messages)) {
      throw new Error("prompt or messages is required");
    }
    return {
      prompt: input.prompt,
      messages: input.messages,
      temperature: typeof input.temperature === "number" ? input.temperature : 0.7,
      max_tokens: typeof input.max_tokens === "number" ? input.max_tokens : 1024,
      apiKeyOverride: typeof input.apiKeyOverride === "string" ? input.apiKeyOverride : undefined,
      reasoning_effort:
        input.reasoning_effort === "medium" || input.reasoning_effort === "high"
          ? input.reasoning_effort
          : "low",
    };
  })
  .handler(async ({ data }) => {
    let apiKey = data.apiKeyOverride;
    
    if (!apiKey) {
      // If no override, check server limits and use server key
      const limitCheck = await enforceUsageLimit("chat");
      if (!limitCheck.ok) {
        return { ok: false as const, error: limitCheck.error || "Limit exceeded", content: "" };
      }
      apiKey = process.env.GROQ_API_KEY;
    }

    if (!apiKey) {
      return { ok: false as const, error: "GROQ_API_KEY not configured on server.", content: "" };
    }
    try {
      const res = await fetch(`${BASE_URL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: MODEL,
          messages: data.messages || [{ role: "user", content: data.prompt }],
          temperature: data.temperature,
          max_tokens: data.max_tokens,
          max_completion_tokens: data.max_tokens,
          reasoning_effort: data.reasoning_effort,
          include_reasoning: false,
          stream: false,
        }),
      });
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        return { ok: false as const, error: `Groq API ${res.status}: ${text.slice(0, 200)}`, content: "" };
      }
      const json: any = await res.json();
      const content = extractMessageContent(json?.choices?.[0]?.message);
      if (!content) {
        const finish = json?.choices?.[0]?.finish_reason;
        const reasoningTokens = json?.usage?.completion_tokens_details?.reasoning_tokens;
        console.warn("[Groq Server] Empty content", {
          finish_reason: finish,
          usage: json?.usage,
        });
        const error =
          finish === "length"
            ? `Empty Groq response: token budget spent on reasoning (${reasoningTokens ?? "?"} tokens) with no answer.`
            : "Empty response from Groq API.";
        return { ok: false as const, error, content: "" };
      }
      return { ok: true as const, content, error: null };
    } catch (e: any) {
      return { ok: false as const, error: e?.message || "Request failed", content: "" };
    }
  });

/**
 * Average probability (0 to 1) the recogniser gave the words it chose, weighted by
 * how long each stretch lasted. Low values mean it struggled to make the speech out.
 * Null when the service did not report it.
 */
function recogniserConfidence(json: any): number | null {
  const segments: any[] = Array.isArray(json?.segments) ? json.segments : [];
  let weight = 0;
  let sum = 0;
  for (const seg of segments) {
    if (typeof seg?.avg_logprob !== "number") continue;
    const length = Math.max(0.1, (Number(seg.end) || 0) - (Number(seg.start) || 0));
    weight += length;
    sum += Math.exp(Math.min(0, seg.avg_logprob)) * length;
  }
  return weight > 0 ? Math.round((sum / weight) * 1000) / 1000 : null;
}

// Languages a practice session can be transcribed in. Mirrors config/practiceLanguage.
const STT_LANGUAGES = ["en", "hi", "ja", "ko", "pt", "es", "de", "fr"];

interface TranscribeInput {
  audioBase64: string;
  /** ISO 639-1 code of the spoken language. Defaults to English. */
  language?: string;
  apiKeyOverride?: string;
}

export const groqTranscribe = createServerFn({ method: "POST" })
  .inputValidator((input: TranscribeInput) => {
    if (!input || typeof input.audioBase64 !== "string" || input.audioBase64.length === 0) {
      throw new Error("audioBase64 is required");
    }
    return {
      audioBase64: input.audioBase64,
      language: STT_LANGUAGES.includes(input.language ?? "") ? (input.language as string) : "en",
      apiKeyOverride: typeof input.apiKeyOverride === "string" ? input.apiKeyOverride : undefined,
    };
  })
  .handler(async ({ data }) => {
    let apiKey = data.apiKeyOverride;
    // Today's count for the caller, when this request was metered.
    let usage: UsageCount | null = null;
    
    if (!apiKey) {
      // If no override, check server limits and use server key
      const limitCheck = await enforceUsageLimit("stt");
      usage = limitCheck.usage ?? null;
      if (!limitCheck.ok) {
        return { ok: false as const, error: limitCheck.error || "Limit exceeded", text: "", confidence: null, usage };
      }
      apiKey = process.env.GROQ_API_KEY;
    }

    if (!apiKey) {
      return { ok: false as const, error: "GROQ_API_KEY not configured on server.", text: "", confidence: null, usage };
    }
    try {
      const buffer = Buffer.from(data.audioBase64, "base64");
      const request = (format: "verbose_json" | "json") => {
        const formData = new FormData();
        formData.append("file", new Blob([buffer], { type: "audio/wav" }), "audio.wav");
        formData.append("model", "whisper-large-v3-turbo");
        formData.append("response_format", format);
        formData.append("language", data.language);
        return fetch(`${BASE_URL}/audio/transcriptions`, {
          method: "POST",
          headers: { Authorization: `Bearer ${apiKey}` },
          body: formData,
        });
      };

      // The verbose format also says how sure the recogniser was of what it heard.
      let res = await request("verbose_json");
      if (res.status === 400) res = await request("json");

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        return { ok: false as const, error: `Groq STT API ${res.status}: ${text.slice(0, 200)}`, text: "", confidence: null, usage };
      }

      const json: any = await res.json();
      const text: string = json?.text ?? "";
      return { ok: true as const, text: text.trim(), confidence: recogniserConfidence(json), error: null, usage };
    } catch (e: any) {
      return { ok: false as const, error: e?.message || "Request failed", text: "", confidence: null, usage };
    }
  });
