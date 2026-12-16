import { createServerFn } from "@tanstack/react-start";
import { enforceUsageLimit, type UsageCount } from "./limits";
import { CLAUDE_MODEL, claudeComplete, describeClaudeError } from "./anthropic";

const BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models";
const MODEL = "gemini-3.5-flash-lite";
// The report is one call per session and is what the user came for, so it gets a
// stronger model than the live interviewer, where speed matters most.
const REPORT_MODEL = process.env.GEMINI_REPORT_MODEL || "gemini-3.8-flash";

interface ChatInput {
  prompt?: string;
  messages?: { role: string; content: string }[];
  temperature?: number;
  max_tokens?: number;
  apiKeyOverride?: string;
  /** "report" uses the stronger model. */
  tier?: "fast" | "report";
  /** A Gemini response schema. When given, the reply is JSON in that shape. */
  schema?: Record<string, unknown>;
  /** Questions, scenarios and reports ask for Claude; it is used when the server has a key. */
  provider?: "claude";
}

interface ChatStreamInput {
  messages: { role: string; content: string }[];
  temperature?: number;
  max_tokens?: number;
  apiKeyOverride?: string;
}

/**
 * Streams the model's reply as plain text chunks so the voice engine can start
 * speaking the first sentence before the rest has been generated.
 * Returns a raw Response; errors come back as a non-2xx status with a text body.
 */
export const geminiChatStream = createServerFn({ method: "POST" })
  .inputValidator((input: ChatStreamInput) => {
    if (!input || !Array.isArray(input.messages) || input.messages.length === 0) {
      throw new Error("messages is required");
    }
    return {
      messages: input.messages,
      temperature: typeof input.temperature === "number" ? input.temperature : 0.7,
      max_tokens: typeof input.max_tokens === "number" ? input.max_tokens : 400,
      apiKeyOverride: typeof input.apiKeyOverride === "string" ? input.apiKeyOverride : undefined,
    };
  })
  .handler(async ({ data }) => {
    // Today's count travels in headers so the app can show what is left.
    let usageHeaders: Record<string, string> = {};
    const fail = (status: number, message: string) =>
      new Response(message, {
        status,
        headers: { "Content-Type": "text/plain; charset=utf-8", ...usageHeaders },
      });

    let apiKey = data.apiKeyOverride;
    if (!apiKey) {
      const limitCheck = await enforceUsageLimit("chat");
      if (limitCheck.usage) {
        usageHeaders = {
          "X-Usage-Used": String(limitCheck.usage.used),
          "X-Usage-Limit": String(limitCheck.usage.limit),
        };
      }
      if (!limitCheck.ok) return fail(429, limitCheck.error || "Limit exceeded");
      apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
    }
    if (!apiKey) return fail(500, "GEMINI_API_KEY not configured on server.");

    const systemText = data.messages
      .filter((m) => m.role === "system")
      .map((m) => m.content)
      .join("\n\n");
    const contents = data.messages
      .filter((m) => m.role !== "system")
      .map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }));
    // Gemini needs at least one turn; the interviewer opens the conversation.
    if (contents.length === 0) contents.push({ role: "user", parts: [{ text: "Begin." }] });

    let upstream: Response;
    try {
      upstream = await fetch(`${BASE_URL}/${MODEL}:streamGenerateContent?alt=sse&key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents,
          ...(systemText ? { systemInstruction: { parts: [{ text: systemText }] } } : {}),
          generationConfig: { temperature: data.temperature, maxOutputTokens: data.max_tokens },
        }),
      });
    } catch (e: any) {
      return fail(502, e?.message || "Request failed");
    }
    if (!upstream.ok || !upstream.body) {
      const text = await upstream.text().catch(() => "");
      return fail(502, `Gemini API ${upstream.status}: ${text.slice(0, 200)}`);
    }

    const reader = upstream.body.getReader();
    const decoder = new TextDecoder();
    const encoder = new TextEncoder();
    let buffer = "";

    const stream = new ReadableStream<Uint8Array>({
      async pull(controller) {
        // A pull that enqueues nothing is never called again, so keep reading
        // until there is text to emit or the upstream ends.
        let emitted = false;
        while (!emitted) {
          const { done, value } = await reader.read();
          if (done) {
            controller.close();
            return;
          }
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data:")) continue;
            try {
              const json = JSON.parse(trimmed.slice(5));
              const text = (json?.candidates?.[0]?.content?.parts ?? [])
                .map((p: any) => (typeof p?.text === "string" ? p.text : ""))
                .join("");
              if (text) {
                controller.enqueue(encoder.encode(text));
                emitted = true;
              }
            } catch {
              // Ignore keep-alives and partial lines.
            }
          }
        }
      },
      cancel() {
        reader.cancel().catch(() => {});
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        ...usageHeaders,
      },
    });
  });

export const geminiChat = createServerFn({ method: "POST" })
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
      tier: input.tier === "report" ? ("report" as const) : ("fast" as const),
      schema: input.schema && typeof input.schema === "object" ? input.schema : undefined,
      provider: input.provider === "claude" ? ("claude" as const) : undefined,
    };
  })
  .handler(async ({ data }) => {
    let apiKey = data.apiKeyOverride;
    // Today's count for the caller, when this request was metered.
    let usage: UsageCount | null = null;

    if (!apiKey) {
      const limitCheck = await enforceUsageLimit("chat");
      usage = limitCheck.usage ?? null;
      if (!limitCheck.ok) {
        return { ok: false as const, error: limitCheck.error || "Limit exceeded", content: "", usage };
      }
      apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
    }

    // A user's own key is a Gemini key, so only server-keyed requests can go to Claude.
    const claudeKey = data.provider === "claude" && !data.apiKeyOverride ? process.env.ANTHROPIC_API_KEY : "";
    if (claudeKey) {
      try {
        const content = await claudeComplete(claudeKey, {
          messages: data.messages ?? [{ role: "user", content: data.prompt ?? "" }],
          maxTokens: data.max_tokens,
          schema: data.schema,
          effort: data.tier === "report" ? "medium" : "low",
        });
        return { ok: true as const, content, error: null, usage };
      } catch (e) {
        // Claude is unavailable: Gemini still answers, so the user is not left without a report.
        console.warn(`[Claude Server] ${CLAUDE_MODEL} failed (${describeClaudeError(e)}), using Gemini`);
      }
    }

    if (!apiKey) {
      return { ok: false as const, error: "GEMINI_API_KEY not configured on server.", content: "", usage };
    }

    try {
      const contents = data.messages
        ? data.messages.map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
          }))
        : [{ role: "user", parts: [{ text: data.prompt }] }];

      const request = (model: string) =>
        fetch(`${BASE_URL}/${model}:generateContent?key=${apiKey}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents,
            generationConfig: {
              temperature: data.temperature,
              maxOutputTokens: data.max_tokens,
              ...(data.schema
                ? { responseMimeType: "application/json", responseSchema: data.schema }
                : {}),
            },
          }),
        });

      let res = await request(data.tier === "report" ? REPORT_MODEL : MODEL);
      // The stronger model is missing, busy or not allowed for this key: the usual one still works.
      if (!res.ok && data.tier === "report" && REPORT_MODEL !== MODEL) {
        console.warn(`[Gemini Server] ${REPORT_MODEL} failed (${res.status}), using ${MODEL}`);
        res = await request(MODEL);
      }

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        return { ok: false as const, error: `Gemini API ${res.status}: ${text.slice(0, 200)}`, content: "", usage };
      }

      const json: any = await res.json();
      // Skip any "thought" parts; the answer is the rest.
      const content = (json?.candidates?.[0]?.content?.parts ?? [])
        .filter((p: any) => typeof p?.text === "string" && !p.thought)
        .map((p: any) => p.text)
        .join("");
      
      if (!content) {
        console.warn("[Gemini Server] Empty content", { json });
        return { ok: false as const, error: "Empty response from Gemini API.", content: "", usage };
      }

      return { ok: true as const, content: content.trim(), error: null, usage };
    } catch (e: any) {
      return { ok: false as const, error: e?.message || "Request failed", content: "", usage };
    }
  });
