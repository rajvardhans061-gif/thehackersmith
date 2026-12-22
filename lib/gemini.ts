import { GoogleGenAI } from "@google/genai";

import type { CountryCode } from "@/data/countries";
import { buildGroundedSystemInstruction } from "@/lib/assistant-grounding";

export const DEFAULT_GEMINI_MODEL = "gemini-helium";
const REQUEST_TIMEOUT_MS = 20_000;
const TRANSIENT_RETRY_DELAY_MS = 350;

export type ChatRole = "user" | "assistant";

export interface ChatTurn {
  role: ChatRole;
  content: string;
}

export type ChatErrorCode =
  | "INVALID_INPUT"
  | "RATE_LIMITED"
  | "ASSISTANT_UNAVAILABLE"
  | "INVALID_API_KEY"
  | "MODEL_UNAVAILABLE"
  | "QUOTA_EXCEEDED"
  | "TIMEOUT"
  | "UPSTREAM_ERROR";

export class ChatServiceError extends Error {
  readonly status: number;
  readonly code: ChatErrorCode;
  readonly publicMessage: string;

  constructor({
    status,
    code,
    publicMessage,
    internalReason,
  }: {
    status: number;
    code: ChatErrorCode;
    publicMessage: string;
    internalReason: string;
  }) {
    super(internalReason);
    this.status = status;
    this.code = code;
    this.publicMessage = publicMessage;
  }
}

export function resolveConfiguredModel(): string {
  const raw = process.env.GEMINI_MODEL?.trim() || "";
  const normalized = raw.replace(/^models\//, "");

  if (normalized && /^[a-zA-Z0-9._:-]{2,80}$/.test(normalized)) {
    return normalized;
  }
  return DEFAULT_GEMINI_MODEL;
}

function createGeminiClient(apiKey: string): GoogleGenAI {
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function extractNumericStatus(err: unknown): number | undefined {
  if (!err || typeof err !== "object") return undefined;
  const candidate = err as { status?: unknown; statusCode?: unknown; code?: unknown };
  if (typeof candidate.status === "number") return candidate.status;
  if (typeof candidate.statusCode === "number") return candidate.statusCode;
  if (typeof candidate.code === "number") return candidate.code;
  return undefined;
}

function extractSafeErrorHint(err: unknown): string {
  if (!err || typeof err !== "object") return "";
  const candidate = err as {
    message?: unknown;
    body?: unknown;
    error?: unknown;
  };
  const parts: string[] = [];
  if (typeof candidate.message === "string") parts.push(candidate.message);
  if (typeof candidate.body === "string") parts.push(candidate.body);
  if (candidate.error != null) {
    try {
      parts.push(
        typeof candidate.error === "string"
          ? candidate.error
          : JSON.stringify(candidate.error)
      );
    } catch {
      // ignore unserializable error detail
    }
  }
  return parts
    .join(" ")
    .replace(/AIza[0-9A-Za-z_-]{10,}/g, "[redacted]")
    .slice(0, 800);
}

export function classifyGeminiError(err: unknown): ChatServiceError {
  if (err instanceof ChatServiceError) return err;

  const status = extractNumericStatus(err);
  const name =
    err && typeof err === "object" && "name" in err && typeof err.name === "string"
      ? err.name
      : "";
  const hint = extractSafeErrorHint(err).toUpperCase();

  if (
    name === "AbortError" ||
    name === "TimeoutError" ||
    name === "ContinuationInterruptedError" ||
    hint.includes("DEADLINE_EXCEEDED") ||
    hint.includes("TIMED OUT") ||
    hint.includes("TIMEOUT")
  ) {
    return new ChatServiceError({
      status: 504,
      code: "TIMEOUT",
      publicMessage:
        "The assistant took too long to respond. Please try again, or reach us directly on WhatsApp.",
      internalReason: `Gemini request timed out (${name || status || "timeout"})`,
    });
  }

  if (
    status === 429 ||
    hint.includes("RESOURCE_EXHAUSTED") ||
    hint.includes("QUOTA") ||
    hint.includes("RATE_LIMIT")
  ) {
    return new ChatServiceError({
      status: 429,
      code: "QUOTA_EXCEEDED",
      publicMessage:
        "The assistant has reached its temporary usage limit. Please wait a moment and retry, or contact us on WhatsApp or via /enroll.",
      internalReason: `Gemini quota/rate limit (${status ?? 429})`,
    });
  }

  if (
    status === 401 ||
    status === 403 ||
    hint.includes("API_KEY_INVALID") ||
    hint.includes("API KEY NOT VALID") ||
    hint.includes("PERMISSION_DENIED") ||
    hint.includes("UNAUTHENTICATED")
  ) {
    return new ChatServiceError({
      status: 502,
      code: "INVALID_API_KEY",
      publicMessage:
        "The AI Learning Assistant cannot connect right now due to service credentials. Please explore our programs or reach us directly via /enroll or WhatsApp.",
      internalReason: `Gemini credential failure (${status ?? "auth"})`,
    });
  }

  if (
    status === 404 ||
    hint.includes("NOT_FOUND") ||
    (hint.includes("MODEL") &&
      (hint.includes("NOT FOUND") ||
        hint.includes("UNSUPPORTED") ||
        hint.includes("INVALID")))
  ) {
    return new ChatServiceError({
      status: 502,
      code: "MODEL_UNAVAILABLE",
      publicMessage:
        "The configured assistant model is currently unavailable. Please explore our programs or contact admissions via WhatsApp or /enroll.",
      internalReason: `Gemini model unavailable (${status ?? 404})`,
    });
  }

  return new ChatServiceError({
    status: 503,
    code: "UPSTREAM_ERROR",
    publicMessage:
      "The AI Learning Assistant is temporarily unavailable. Please retry in a moment or chat with us on WhatsApp.",
    internalReason: `Gemini upstream error (${status ?? name ?? "unknown"})`,
  });
}

function isRetryableError(classified: ChatServiceError): boolean {
  return classified.code === "UPSTREAM_ERROR";
}

function toInteractionInput(turns: ChatTurn[]) {
  return turns.map((turn) => ({
    type: (turn.role === "assistant" ? "model_output" : "user_input") as
      | "model_output"
      | "user_input",
    content: [{ type: "text" as const, text: turn.content }],
  }));
}

export async function generateAssistantReply({
  turns,
  country,
  currentPath,
}: {
  turns: ChatTurn[];
  country: CountryCode;
  currentPath?: string;
}): Promise<{ reply: string; model: string }> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new ChatServiceError({
      status: 503,
      code: "ASSISTANT_UNAVAILABLE",
      publicMessage:
        "THS Learning Assistant is not enabled yet in this environment. You can browse all programs directly, book a free consultation, or message us on WhatsApp.",
      internalReason: "GEMINI_API_KEY is missing",
    });
  }

  const model = resolveConfiguredModel();
  const ai = createGeminiClient(apiKey);
  const systemInstruction = buildGroundedSystemInstruction({
    country,
    currentPath,
  });

  const inputPayload =
    turns.length === 1 ? turns[0].content : toInteractionInput(turns);

  const supportsThinkingLevel =
    model === "gemini-helium" ||
    model.startsWith("gemini-4-") ||
    model.startsWith("gemini-3");

  let lastError: ChatServiceError | null = null;

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutHandle = setTimeout(
        () => controller.abort(),
        REQUEST_TIMEOUT_MS
      );

      try {
        const interaction = await ai.interactions.create(
          {
            model,
            input: inputPayload,
            system_instruction: systemInstruction,
            ...(supportsThinkingLevel
              ? { generation_config: { thinking_level: "low" as const } }
              : {}),
            store: false,
          },
          {
            timeout_ms: REQUEST_TIMEOUT_MS,
            retries: { strategy: "none" },
            fetch_options: { signal: controller.signal },
          }
        );

        const text = interaction.output_text?.trim();
        if (!text) {
          throw new ChatServiceError({
            status: 502,
            code: "UPSTREAM_ERROR",
            publicMessage:
              "I could not generate a complete answer right now. Please try again or reach us on WhatsApp.",
            internalReason: "Empty interaction.output_text from Gemini",
          });
        }

        return { reply: text, model };
      } finally {
        clearTimeout(timeoutHandle);
      }
    } catch (err) {
      const classified = classifyGeminiError(err);
      lastError = classified;

      if (attempt === 0 && isRetryableError(classified)) {
        await sleep(TRANSIENT_RETRY_DELAY_MS);
        continue;
      }

      throw classified;
    }
  }

  throw (
    lastError ??
    new ChatServiceError({
      status: 503,
      code: "UPSTREAM_ERROR",
      publicMessage:
        "The AI Learning Assistant is temporarily unavailable. Please try again shortly.",
      internalReason: "Exhausted Gemini retry attempts",
    })
  );
}
