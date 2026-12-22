/**
 * Central country pricing configuration.
 *
 * Every price displayed on the website (homepage, program cards, program
 * detail pages, enrollment forms, checkout summaries, footers) reads
 * from this file. Never hard-code or auto-convert prices across markets.
 *
 * Approved fixed market-specific Current Batch Offer tuition:
 * - United States (US / USD): Regular $1,499 -> Offer $999 (Save $500)
 * - United Kingdom (GB / GBP): Regular £1,499 -> Offer £999 (Save £500)
 * - India (IN / INR): Regular ₹49,999 -> Offer ₹39,999 (Save ₹10,000)
 */

export type CountryCode = "US" | "GB" | "IN";

export interface CountryOption {
  code: CountryCode;
  name: string;
  flag: string;
}

export const countries: CountryOption[] = [
  { code: "US", name: "United States", flag: "\u{1F1FA}\u{1F1F8}" },
  { code: "GB", name: "United Kingdom", flag: "\u{1F1EC}\u{1F1E7}" },
  { code: "IN", name: "India", flag: "\u{1F1EE}\u{1F1F3}" },
];

export type CurrencyCode = "USD" | "GBP" | "INR";

export interface CountryPricing {
  currency: CurrencyCode;
  regularPrice: number;
  introductoryPrice: number;
  savings: number;
  /** Regional market label for clarity in UI and JSON-LD. */
  marketLabel: string;
  /** Kept for compatibility checks; always false once regional pricing is configured. */
  awaitingConfiguration: boolean;
}

/**
 * Per-country fixed price table. All three flagship 6-month programs share
 * the same tuition within each market.
 */
export const countryPricingConfig: Record<CountryCode, CountryPricing> = {
  US: {
    currency: "USD",
    regularPrice: 1499,
    introductoryPrice: 999,
    savings: 500,
    marketLabel: "United States",
    awaitingConfiguration: false,
  },
  GB: {
    currency: "GBP",
    regularPrice: 1499,
    introductoryPrice: 999,
    savings: 500,
    marketLabel: "United Kingdom",
    awaitingConfiguration: false,
  },
  IN: {
    currency: "INR",
    regularPrice: 49999,
    introductoryPrice: 39999,
    savings: 10000,
    marketLabel: "India",
    awaitingConfiguration: false,
  },
};

export const defaultCountry: CountryCode = "US";

export function isCountryCode(value: unknown): value is CountryCode {
  return value === "US" || value === "GB" || value === "IN";
}

export function getCountryPricing(code: CountryCode): CountryPricing {
  return countryPricingConfig[code];
}

export function hasPublishedPricing(code: CountryCode): boolean {
  return countryPricingConfig[code].introductoryPrice > 0;
}

export function formatPrice(amount: number, currency: CurrencyCode): string {
  const locale =
    currency === "INR" ? "en-IN" : currency === "GBP" ? "en-GB" : "en-US";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Best-effort timezone-based country suggestion (no external requests). */
export function detectCountryFromTimezone(): CountryCode {
  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (timeZone === "Asia/Kolkata" || timeZone === "Asia/Calcutta") return "IN";
    if (timeZone === "Europe/London" || timeZone === "Europe/Belfast") return "GB";
    if (timeZone.startsWith("America/") || timeZone.startsWith("US/")) return "US";
  } catch {
    // Ignore detection failures and fall back to the default country.
  }
  return defaultCountry;
}

export function getCountryName(code: CountryCode): string {
  return countries.find((country) => country.code === code)?.name ?? "United States";
}
