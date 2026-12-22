
import { NextResponse } from "next/server";
import {
  buildAppsScriptPayload,
  resolveEnrollmentContext,
} from "@/lib/enrollment-payload";
import { sendEnrollmentEmails } from "@/lib/mailer";
import { checkRateLimit, extractRateLimitKey } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16_000;
const ENROLL_RATE_LIMIT = 6;
const ENROLL_RATE_WINDOW_MS = 60_000;

const allowedExperienceLevels = [
  "Beginner",
  "Student",
  "IT or networking experience",
  "Cybersecurity experience",
  "Career changer",
];

type AppsScriptResponse = {
  success?: boolean;
  error?: string;
  message?: string;
};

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

function errorResponse(message: string, status: number) {
  return jsonResponse({ success: false, error: message }, status);
}

export async function POST(request: Request) {
  try {
    // 1. Payload size guard + rate limiting
    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader) {
      const contentLength = Number.parseInt(contentLengthHeader, 10);
      if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
        return errorResponse("Request payload is too large.", 400);
      }
    }

    let rawText: string;
    try {
      rawText = await request.text();
    } catch {
      return errorResponse("Invalid request data.", 400);
    }

    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return errorResponse("Request payload is too large.", 400);
    }

    let body: Record<string, unknown>;

    try {
      body = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      return errorResponse("Invalid request data.", 400);
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return errorResponse("Invalid request format.", 400);
    }

    // 2. Honeypot protection
    const website =
      typeof body.website === "string" ? body.website.trim() : "";

    if (website) {
      return jsonResponse({ success: true }, 200);
    }

    const rate = checkRateLimit(`enroll:${extractRateLimitKey(request)}`, {
      limit: ENROLL_RATE_LIMIT,
      windowMs: ENROLL_RATE_WINDOW_MS,
    });

    if (!rate.allowed) {
      return jsonResponse(
        {
          success: false,
          error:
            "Too many requests sent in a short time. Please wait a minute and try again.",
        },
        429,
        { "Retry-After": String(rate.retryAfterSeconds) }
      );
    }

    // 3. Extract fields
    const name =
      typeof body.name === "string" ? body.name.trim() : "";

    const email =
      typeof body.email === "string" ? body.email.trim() : "";

    const contactNumber =
      typeof body.contactNumber === "string"
        ? body.contactNumber.trim()
        : "";

    const experienceLevel =
      typeof body.experienceLevel === "string"
        ? body.experienceLevel.trim()
        : "";

    // 4. Validate name
    if (name.length < 2 || name.length > 100) {
      return errorResponse("Please enter a valid name.", 400);
    }

    // 5. Validate email
    if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return errorResponse("Please enter a valid email address.", 400);
    }

    // 6. Validate optional phone
    if (contactNumber.length > 0) {
      const normalizedPhone = contactNumber.replace(/[\s().-]/g, "");

      if (
        contactNumber.length > 25 ||
        !/^\+?[0-9]{7,15}$/.test(normalizedPhone)
      ) {
        return errorResponse(
          "Please enter a valid contact number, including country code if applicable.",
          400
        );
      }
    }

    // 7. Validate experience
    if (!allowedExperienceLevels.includes(experienceLevel)) {
      return errorResponse(
        "Please select a valid experience level.",
        400
      );
    }

    // 8. Canonical program, country, and tuition derivation (server-authoritative)
    const resolved = resolveEnrollmentContext({
      rawProgramSlug: body.programSlug,
      rawCountry: body.selectedCountry,
      rawProgramFee: body.programFee,
      rawFeeCurrency: body.feeCurrency,
    });

    if (!resolved.ok) {
      return errorResponse(resolved.error, 400);
    }

    const context = resolved.value;
    const programTitle = context.programInterest;
    const selectedCountry = context.countryCode;

    const intent =
      body.intent === "consultation" ? "consultation" : "enrollment";

    const goal =
      typeof body.goal === "string"
        ? body.goal.trim().slice(0, 500)
        : typeof body.learningGoal === "string"
          ? body.learningGoal.trim().slice(0, 500)
          : "";

    // 9. Read Google configuration
    const endpoint = process.env.GOOGLE_APPS_SCRIPT_URL?.trim();
    const secret = process.env.THS_ENROLLMENT_SECRET?.trim();

    if (!endpoint || !secret) {
      console.error("Enrollment configuration is missing.");

      return errorResponse(
        "Enrollment is temporarily unavailable.",
        503
      );
    }

    // 10. Validate Apps Script URL
    let endpointUrl: URL;

    try {
      endpointUrl = new URL(endpoint);
    } catch {
      return errorResponse(
        "Enrollment is temporarily unavailable.",
        503
      );
    }

    if (
      endpointUrl.protocol !== "https:" ||
      endpointUrl.hostname !== "script.google.com" ||
      !endpointUrl.pathname.includes("/macros/s/") ||
      !endpointUrl.pathname.endsWith("/exec")
    ) {
      return errorResponse(
        "Enrollment is temporarily unavailable.",
        503
      );
    }

    // 11. Save enrollment in Google Sheets
    let response: Response;

    try {
      response = await fetch(endpointUrl.toString(), {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(
          buildAppsScriptPayload({
            secret,
            name,
            email,
            experienceLevel,
            contactNumber,
            learningGoal: goal,
            context,
          })
        ),
        cache: "no-store",
        redirect: "follow",
        signal: AbortSignal.timeout(15000),
      });
    } catch (error) {
      console.error("Apps Script connection failed:", error);

      return errorResponse(
        "Enrollment service is temporarily unavailable. Please try again.",
        502
      );
    }

    // 12. Parse Apps Script response
    const responseText = await response.text();

    let result: AppsScriptResponse;

    try {
      result = JSON.parse(responseText) as AppsScriptResponse;
    } catch {
      console.error("Apps Script returned non-JSON response.", {
        status: response.status,
      });

      return errorResponse(
        "The enrollment service returned an unexpected response.",
        502
      );
    }

    // 13. Confirm successful Google Sheets saving
    if (!response.ok || result.success !== true) {
      console.error("Apps Script submission failed:", {
        status: response.status,
        error: result.error || "Unknown error",
      });

      return errorResponse(
        result.error === "Unauthorized"
          ? "Enrollment authentication failed. Please contact support."
          : "We couldn't save your request. Please try again later.",
        502
      );
    }

    // 14. Send Zoho email notifications
    let emailSent = false;

    try {
      await sendEnrollmentEmails({
        name,
        email,
        contactNumber,
        experienceLevel,
        programTitle: programTitle || undefined,
        intent,
        goal: goal || undefined,
        selectedCountry: selectedCountry || undefined,
      });

      emailSent = true;

      console.log("Enrollment email notifications sent.");
    } catch (emailError) {
      // Do not fail a successfully saved enrollment
      console.error("Enrollment saved, but email delivery failed:", emailError);
    }

    // 15. Return successful enrollment response
    return jsonResponse(
      {
        success: true,
        message: "Your inquiry has been received.",
        emailSent,
      },
      200
    );

  } catch (error) {
    console.error("THS enrollment request failed:", error);

    return errorResponse(
      "We couldn't save your request. Please try again later.",
      500
    );
  }
}
