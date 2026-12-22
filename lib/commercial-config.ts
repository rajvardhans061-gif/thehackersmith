import "server-only";

import { countryPricingConfig, formatPrice, type CountryCode } from "@/data/countries";

/** Server-side regional currency settings for catalog prices. */
export const commercialConfig = {
  defaultCountry: "US" as CountryCode,
  currency: "USD",
} as const;

export function formatProgramPrice(
  amount: number,
  country: CountryCode = commercialConfig.defaultCountry
) {
  return formatPrice(amount, countryPricingConfig[country].currency);
}
