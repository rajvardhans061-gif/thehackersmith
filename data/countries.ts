/**
 * Central country pricing configuration.
 *
 * Every price displayed on the website (homepage, program cards, program
 * detail pages, enrollment forms, checkout summaries, footers) must read
 * from this file. Never hard-code a price in a component.
 *
 * HOW TO EDIT:
 * - United States / United Kingdom: USD pricing is approved and published.
 * - India: INR pricing is ADMIN-CONFIGURABLE. Until the approved INR
 *   amounts are set below (introductoryPrice / regularPrice), India
 *   visitors are shown an honest "pricing being finalized" notice —
 *   the $999 USD price is NEVER auto-converted to INR.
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

export type CurrencyCode = "USD" | "INR";

export interface CountryPricing {
  currency: CurrencyCode;
  regularPrice: number | null;
  introductoryPrice: number | null;
  savings: number | null;
  /** True when prices are intentionally shown in USD for this country. */
  pricedInUsd: boolean;
  /** True while pricing is awaiting administrator configuration. */
  awaitingConfiguration: boolean;
}

/**
 * Per-country price table. All three flagship programs share the same
 * price within a country (product requirement).
 */
export const countryPricingConfig: Record<CountryCode, CountryPricing> = {
  US: {
    currency: "USD",
    regularPrice: 1499,
    introductoryPrice: 999,
    savings: 500,
    pricedInUsd: true,
    awaitingConfiguration: false,
  },
  GB: {
    currency: "USD",
    regularPrice: 1499,
    introductoryPrice: 999,
    savings: 500,
    pricedInUsd: true,
    awaitingConfiguration: false,
  },
  IN: {
    currency: "INR",
    // ADMIN-CONFIGURABLE: set the approved INR amounts here, e.g. 39999.
    // While null, India shows an honest "being finalized" notice.
    regularPrice: null,
    introductoryPrice: null,
    savings: null,
    pricedInUsd: false,
    awaitingConfiguration: true,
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
  return countryPricingConfig[code].introductoryPrice != null;
}

export function formatPrice(amount: number, currency: CurrencyCode): string {
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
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
