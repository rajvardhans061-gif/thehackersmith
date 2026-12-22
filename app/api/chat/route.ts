import { NextResponse } from "next/server";

import { defaultCountry, isCountryCode, type CountryCode } from "@/data/countries";
import {
  ChatServiceError,
  generateAssistantReply,
  type ChatTurn,
} from "@/lib/gemini";
import { checkRateLimit, extractRateLimitKey } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 24_000;
const MAX_TURNS = 12;
const MAX_MESSAGE_CHARS = 1200;
const MAX_TOTAL_CHARS = 6500;
const RATE_LIMIT_MAX_REQUESTS = 12;
const RATE_LIMIT_WINDOW_MS = 60_000;

const AI_DISCLOSURE =
  "AI-powered assistant grounded in official The Hacker Smith website content.";

function jsonResponse(
  payload: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>
) {
  return NextResponse.json(payload, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function sanitizeControlChars(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}

function sanitizeCurrentPath(value: unknown): string {
  if (typeof value !== "string") return "/";
  const trimmed = value.trim();
  if (!trimmed.startsWith("/")) return "/";
  const cleaned = trimmed.replace(/[^a-zA-Z0-9/_-]/g, "").slice(0, 80);
  return cleaned || "/";
}

function validateTurns(rawMessages: unknown): {
  turns?: ChatTurn[];
  error?: string;
} {
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return { error: "Please enter a question to start the conversation." };
  }

  if (rawMessages.length > 24) {
    return {
      error:
        "This conversation has grown too long. Please start a new chat to continue.",
    };
  }

  const turns: ChatTurn[] = [];
  let totalChars = 0;

  for (const item of rawMessages) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      return { error: "Invalid conversation message format." };
    }

    const record = item as { role?: unknown; content?: unknown };
    if (record.role !== "user" && record.role !== "assistant") {
      return { error: "Invalid message sender role." };
    }

    if (typeof record.content !== "string") {
      return { error: "Message content must be plain text." };
    }

    const cleaned = sanitizeControlChars(record.content).trim();
    if (cleaned.length === 0) {
      return { error: "Messages cannot be empty." };
    }

    if (cleaned.length > MAX_MESSAGE_CHARS) {
      return {
        error: `Messages must be ${MAX_MESSAGE_CHARS} characters or fewer.`,
      };
    }

    turns.push({ role: record.role, content: cleaned });
  }

  const trimmedTurns = turns.slice(-MAX_TURNS);

  for (const turn of trimmedTurns) {
    totalChars += turn.content.length;
  }

  if (totalChars > MAX_TOTAL_CHARS) {
    return {
      error:
        "Conversation limit reached. Please start a fresh chat or ask a shorter question.",
    };
  }

  const lastTurn = trimmedTurns[trimmedTurns.length - 1];
  if (!lastTurn || lastTurn.role !== "user") {
    return { error: "The latest message must be from the learner." };
  }

  return { turns: trimmedTurns };
}

export async function POST(request: Request) {
  try {
    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader) {
      const contentLength = Number.parseInt(contentLengthHeader, 10);
      if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
        return jsonResponse(
          {
            success: false,
            code: "INVALID_INPUT",
            error: "Request payload is too large.",
          },
          400
        );
      }
    }

    let rawText: string;
    try {
      rawText = await request.text();
    } catch {
      return jsonResponse(
        {
          success: false,
          code: "INVALID_INPUT",
          error: "Unable to read request body.",
        },
        400
      );
    }

    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return jsonResponse(
        {
          success: false,
          code: "INVALID_INPUT",
          error: "Request payload is too large.",
        },
        400
      );
    }

    let body: Record<string, unknown>;
    try {
      body = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      return jsonResponse(
        {
          success: false,
          code: "INVALID_INPUT",
          error: "Invalid JSON request body.",
        },
        400
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return jsonResponse(
        {
          success: false,
          code: "INVALID_INPUT",
          error: "Invalid request format.",
        },
        400
      );
    }

    const clientKey = extractRateLimitKey(request);
    const rate = checkRateLimit(clientKey, {
      limit: RATE_LIMIT_MAX_REQUESTS,
      windowMs: RATE_LIMIT_WINDOW_MS,
    });

    if (!rate.allowed) {
      return jsonResponse(
        {
          success: false,
          code: "RATE_LIMITED",
          error:
            "Too many messages sent in a short time. Please wait a moment and try again, or contact us on WhatsApp.",
          retryAfterSeconds: rate.retryAfterSeconds,
        },
        429,
        {
          "Retry-After": String(rate.retryAfterSeconds),
        }
      );
    }

    const validation = validateTurns(body.messages);
    if (!validation.turns) {
      return jsonResponse(
        {
          success: false,
          code: "INVALID_INPUT",
          error: validation.error || "Invalid question input.",
        },
        400
      );
    }

    const country: CountryCode = isCountryCode(body.country)
      ? body.country
      : defaultCountry;
    const currentPath = sanitizeCurrentPath(body.currentPath);

    const result = await generateAssistantReply({
      turns: validation.turns,
      country,
      currentPath,
    });

    return jsonResponse(
      {
        success: true,
        reply: result.reply,
        model: result.model,
        aiDisclosure: AI_DISCLOSURE,
      },
      200
    );
  } catch (err) {
    if (err instanceof ChatServiceError) {
      console.error(
        `THS Learning Assistant error [${err.code}]: ${err.message}`
      );
      return jsonResponse(
        {
          success: false,
          code: err.code,
          error: err.publicMessage,
        },
        err.status
      );
    }

    console.error("THS Learning Assistant unexpected failure.");
    return jsonResponse(
      {
        success: false,
        code: "UPSTREAM_ERROR",
        error:
          "Something went wrong while reaching the assistant. Please try again or contact us on WhatsApp.",
      },
      500
    );
  }
}
