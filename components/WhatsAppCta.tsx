"use client";

import { MessageCircle } from "lucide-react";

import { useCountry } from "@/components/CountryProvider";
import { countryPricingConfig, formatPrice, getCountryName } from "@/data/countries";
import { buildWhatsAppUrl, WHATSAPP_GENERAL_MESSAGE } from "@/data/whatsapp";

interface WhatsAppCtaProps {
  label?: string;
  className?: string;
  /** When provided, the prefilled message includes the program, country, and displayed price. */
  programTitle?: string;
}

/**
 * WhatsApp button with prefilled message.
 * - General CTA: general programs message.
 * - Program-specific CTA: includes selected program, selected country, and
 *   the currency/price currently displayed to the visitor.
 */
export default function WhatsAppCta({
  label = "WhatsApp Us",
  className = "btn-secondary",
  programTitle,
}: WhatsAppCtaProps) {
  const { country } = useCountry();

  let message = WHATSAPP_GENERAL_MESSAGE;

  if (programTitle) {
    const pricing = countryPricingConfig[country];
    const priceText =
      pricing.introductoryPrice != null
        ? `the displayed price is ${formatPrice(
            pricing.introductoryPrice,
            pricing.currency
          )}`
        : "please share the current India pricing";
    message =
      `Hello The Hacker Smith, I am interested in the ${programTitle}. ` +
      `Selected country: ${getCountryName(country)}; ${priceText}. ` +
      "Please share the curriculum, enrollment details, and next steps.";
  }

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}
