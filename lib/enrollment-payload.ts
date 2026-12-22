import {
  countryPricingConfig,
  defaultCountry,
  isCountryCode,
  type CountryCode,
  type CurrencyCode,
} from "@/data/countries";
import { getProgramBySlug, type Program } from "@/data/programs";

export const ALLOWED_CURRENCIES: readonly CurrencyCode[] = ["USD", "GBP", "INR"];

export const EXPECTED_FEE_BY_CURRENCY: Record<CurrencyCode, number> = {
  USD: countryPricingConfig.US.introductoryPrice, // 999
  GBP: countryPricingConfig.GB.introductoryPrice, // 999
  INR: countryPricingConfig.IN.introductoryPrice, // 39999
};

export interface EnrollmentAppsScriptPayload {
  secret: string;
  name: string;
  email: string;
  experienceLevel: string;
  contactNumber: string;
  programInterest: string;
  learningGoal: string;
  programFee: number;
  feeCurrency: CurrencyCode;
  duration: string;
  schedule: string;
  deliveryMode: string;
  cohortStartDate: string;
}

export interface ResolvedEnrollmentContext {
  program: Program;
  countryCode: CountryCode;
  programInterest: string;
  programFee: number;
  feeCurrency: CurrencyCode;
  duration: string;
  schedule: string;
  deliveryMode: string;
  cohortStartDate: string;
}

/**
 * Resolves canonical program metadata and regional tuition strictly from
 * server-side configuration. Rejects unknown programs, unsupported countries,
 * and tampered client-submitted fee/currency values if supplied.
 */
export function resolveEnrollmentContext(input: {
  rawProgramSlug: unknown;
  rawCountry: unknown;
  rawProgramFee?: unknown;
  rawFeeCurrency?: unknown;
}):
  | { ok: true; value: ResolvedEnrollmentContext }
  | { ok: false; error: string } {
  const slug =
    typeof input.rawProgramSlug === "string" ? input.rawProgramSlug.trim() : "";

  if (!slug) {
    return { ok: false, error: "Please select a valid program." };
  }

  const program = getProgramBySlug(slug);
  if (!program) {
    return { ok: false, error: "Please select a valid program." };
  }

  const normalizedCountry =
    typeof input.rawCountry === "string"
      ? input.rawCountry.trim().toUpperCase()
      : "";

  if (normalizedCountry && !isCountryCode(normalizedCountry)) {
    return { ok: false, error: "Please select a valid country." };
  }

  const countryCode: CountryCode = isCountryCode(normalizedCountry)
    ? normalizedCountry
    : defaultCountry;

  const pricing = countryPricingConfig[countryCode];
  const expectedCurrency = pricing.currency;
  const expectedFee = pricing.introductoryPrice;

  // Reject client-submitted currency overrides that are invalid or mismatched.
  if (input.rawFeeCurrency !== undefined && input.rawFeeCurrency !== "") {
    if (typeof input.rawFeeCurrency !== "string") {
      return { ok: false, error: "Invalid fee currency." };
    }
    const clientCurrency = input.rawFeeCurrency.trim().toUpperCase();
    if (
      !ALLOWED_CURRENCIES.includes(clientCurrency as CurrencyCode) ||
      clientCurrency !== expectedCurrency
    ) {
      return {
        ok: false,
        error: "Invalid fee currency for the selected country.",
      };
    }
  }

  // Reject client-submitted fee overrides that are invalid or mismatched.
  if (input.rawProgramFee !== undefined && input.rawProgramFee !== "") {
    const clientFee = Number(input.rawProgramFee);
    if (!Number.isFinite(clientFee) || clientFee <= 0 || clientFee !== expectedFee) {
      return {
        ok: false,
        error: "Invalid program fee for the selected country.",
      };
    }
  }

  return {
    ok: true,
    value: {
      program,
      countryCode,
      programInterest: program.title,
      programFee: expectedFee,
      feeCurrency: expectedCurrency,
      duration: program.duration,
      schedule: program.deliveryFormat.schedule,
      deliveryMode: program.deliveryFormat.mode,
      cohortStartDate: "To be confirmed",
    },
  };
}

/**
 * Builds the exact payload sent to the Google Apps Script webhook matching
 * the 13-column sheet schema (Timestamp is generated server-side in Apps Script).
 */
export function buildAppsScriptPayload(params: {
  secret: string;
  name: string;
  email: string;
  experienceLevel: string;
  contactNumber: string;
  learningGoal: string;
  context: ResolvedEnrollmentContext;
}): EnrollmentAppsScriptPayload {
  return {
    secret: params.secret,
    name: params.name,
    email: params.email,
    experienceLevel: params.experienceLevel,
    contactNumber: params.contactNumber,
    programInterest: params.context.programInterest,
    learningGoal: params.learningGoal,
    programFee: params.context.programFee,
    feeCurrency: params.context.feeCurrency,
    duration: params.context.duration,
    schedule: params.context.schedule,
    deliveryMode: params.context.deliveryMode,
    cohortStartDate: params.context.cohortStartDate,
  };
}
