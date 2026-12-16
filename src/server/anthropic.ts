// Claude Haiku writes the questions, the scenarios and the reports. Server only.
import Anthropic from "@anthropic-ai/sdk";

export const CLAUDE_MODEL = process.env.ANTHROPIC_MODEL || "claude-haiku-5-5";

interface ClaudeRequest {
  messages: { role: string; content: string }[];
  maxTokens: number;
  /** A response schema in Gemini's format (see REPORT_SCHEMA). The reply is JSON in that shape. */
  schema?: Record<string, unknown>;
  /** How hard the model works. Reports get more than one-line questions. */
  effort: "low" | "medium";
}

/** Gemini writes types in capitals and has no additionalProperties; JSON Schema needs both fixed. */
function toJsonSchema(node: any): any {
  if (!node || typeof node !== "object") return node;
  const type = typeof node.type === "string" ? node.type.toLowerCase() : node.type;
  if (type === "object") {
    const properties: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(node.properties ?? {})) {
      properties[key] = toJsonSchema(value);
    }
    return {
      type,
      properties,
      required: node.required ?? Object.keys(properties),
      additionalProperties: false,
    };
  }
  if (type === "array") return { type, items: toJsonSchema(node.items) };
  return { type };
}

/** Returns the reply text. Throws when the model declines, is cut off or says nothing. */
export async function claudeComplete(apiKey: string, request: ClaudeRequest): Promise<string> {
  const client = new Anthropic({ apiKey });
  const system = request.messages
    .filter((m) => m.role === "system")
    .map((m) => m.content)
    .join("\n\n");
  const messages: Anthropic.MessageParam[] = request.messages
    .filter((m) => m.role !== "system")
    .map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.content }));

  const response = await client.messages.create({
    model: CLAUDE_MODEL,
    // The model thinks before it answers, and that thinking counts toward this limit.
    max_tokens: Math.max(request.maxTokens, 4000),
    ...(system ? { system } : {}),
    messages,
    output_config: {
      effort: request.effort,
      ...(request.schema
        ? { format: { type: "json_schema" as const, schema: toJsonSchema(request.schema) } }
        : {}),
    },
  });

  if (response.stop_reason === "refusal") throw new Error("Claude declined this request.");
  if (response.stop_reason === "max_tokens") throw new Error("Claude's reply was cut off.");
  const text = response.content
    .filter((block): block is Anthropic.TextBlock => block.type === "text")
    .map((block) => block.text)
    .join("")
    .trim();
  if (!text) throw new Error("Empty response from Claude.");
  return text;
}

/** A short reason for the server log, without string-matching error messages. */
export function describeClaudeError(error: unknown): string {
  if (error instanceof Anthropic.AuthenticationError) return "the Anthropic API key was rejected";
  if (error instanceof Anthropic.RateLimitError) return "rate limited";
  if (error instanceof Anthropic.BadRequestError) return `bad request: ${error.message}`;
  if (error instanceof Anthropic.APIConnectionError) return "could not reach the Anthropic API";
  if (error instanceof Anthropic.APIError) return `API error ${error.status}`;
  return error instanceof Error ? error.message : "unknown error";
}
