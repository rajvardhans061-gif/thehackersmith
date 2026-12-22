"use client";

import { useCountry } from "@/components/CountryProvider";
import {
  formatPrice,
  getCountryPricing,
  hasPublishedPricing,
} from "@/data/countries";

/**
 * Country-aware pricing display components (Editorial Guild & Craft).
 *
 * Every price on the website renders through one of these components so
 * pricing is always consistent between pages and always follows the
 * selected regional market (US USD, GB GBP, IN INR) without auto-conversion.
 */

export function PriceIntro({ className }: { className?: string }) {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);
  return (
    <span className={className}>
      {formatPrice(pricing.introductoryPrice, pricing.currency)}
    </span>
  );
}

export function PriceRegular({ className }: { className?: string }) {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);
  return (
    <span className={className}>
      {formatPrice(pricing.regularPrice, pricing.currency)}
    </span>
  );
}

/** Hero eyebrow promo line that stays accurate for US ($500), UK (£500), and India (₹10,000). */
export function HeroPromoLine() {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);
  const offer = formatPrice(pricing.introductoryPrice, pricing.currency);
  const regular = formatPrice(pricing.regularPrice, pricing.currency);
  const savings = formatPrice(pricing.savings, pricing.currency);

  return (
    <>
      Current Batch Offer · {offer} (Regular {regular} · Save {savings})
    </>
  );
}

/** Card-style pricing block used on program cards (light ivory/vellum surface). */
export function PricingCardBox() {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);

  return (
    <div className="mt-6 border-t border-guild-rule pt-5">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-guild-teal">
        Current Batch Offer · {pricing.marketLabel}
      </p>
      <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <p className="font-mono text-2xl font-semibold tabular-nums text-guild-ink sm:text-3xl">
          {formatPrice(pricing.introductoryPrice, pricing.currency)}
        </p>
        <p className="price-strike">
          {formatPrice(pricing.regularPrice, pricing.currency)}
        </p>
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-guild-teal">
          Save {formatPrice(pricing.savings, pricing.currency)}
        </span>
      </div>
      <p className="mt-1.5 text-xs text-guild-slate">
        Regular {formatPrice(pricing.regularPrice, pricing.currency)} ·{" "}
        {pricing.currency} · Confirmed in writing before enrollment
      </p>
    </div>
  );
}

/** Pricing block used in program detail hero cards (supports dark ink or light vellum surface). */
export function PricingDetailBlock({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);
  const isDark = tone === "dark";

  return (
    <>
      <p
        className={`mt-2 font-mono text-[11px] uppercase tracking-[0.12em] ${
          isDark ? "text-guild-ivory/70" : "text-guild-slate"
        }`}
      >
        Current Batch Offer · {pricing.marketLabel} ({pricing.currency})
      </p>
      <div className="mt-3 flex flex-wrap items-baseline gap-3">
        <p
          className={`font-mono text-4xl font-semibold tabular-nums ${
            isDark ? "text-guild-ivory" : "text-guild-ink"
          }`}
        >
          {formatPrice(pricing.introductoryPrice, pricing.currency)}
        </p>
        <p
          className={`font-mono text-base font-medium tabular-nums line-through ${
            isDark ? "text-guild-ivory/55" : "text-guild-slate/70"
          }`}
        >
          {formatPrice(pricing.regularPrice, pricing.currency)}
        </p>
      </div>
      <p
        className={`mt-3 font-mono text-xs font-medium tracking-[0.06em] ${
          isDark ? "text-guild-teal-bright" : "text-guild-teal"
        }`}
      >
        SAVE {formatPrice(pricing.savings, pricing.currency)} WITH CURRENT BATCH OFFER ·{" "}
        {pricing.currency}
      </p>
    </>
  );
}

/** Big centered pricing row used in the program detail enrollment section. */
export function PricingBigBlock() {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);

  return (
    <>
      <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-guild-teal">
        Current Batch Offer · {pricing.marketLabel}
      </p>
      <div className="flex flex-wrap items-baseline justify-center gap-4">
        <p className="font-mono text-5xl font-semibold tabular-nums text-guild-ink">
          {formatPrice(pricing.introductoryPrice, pricing.currency)}
        </p>
        <p className="price-strike !text-lg">
          {formatPrice(pricing.regularPrice, pricing.currency)}
        </p>
        <span className="font-mono text-sm font-semibold uppercase tracking-[0.08em] text-guild-teal">
          Save {formatPrice(pricing.savings, pricing.currency)}
        </span>
      </div>
      <p className="mt-3 font-mono text-xs uppercase tracking-[0.12em] text-guild-slate">
        Regular tuition {formatPrice(pricing.regularPrice, pricing.currency)} · {pricing.currency}
      </p>
    </>
  );
}

/** Inline label: "Enroll Now — ₹39,999" / "Enroll Now — $999" / "Enroll Now — £999". */
export function EnrollCtaLabel({ prefix = "Enroll Now" }: { prefix?: string }) {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);
  return (
    <>
      {prefix} — {formatPrice(pricing.introductoryPrice, pricing.currency)}
    </>
  );
}

/** Inline price used in "6 Months · $999" secondary references. */
export function PriceAfterDuration({ duration = "6 Months" }: { duration?: string }) {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);
  return (
    <>
      {duration} · {formatPrice(pricing.introductoryPrice, pricing.currency)}
    </>
  );
}

/** Programs overview line: "All programs: Regular ₹49,999 · Current Batch Offer ₹39,999 · Save ₹10,000". */
export function PricingSummaryLine() {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);

  return (
    <>
      All programs: Regular {formatPrice(pricing.regularPrice, pricing.currency)} ·{" "}
      Current Batch Offer {formatPrice(pricing.introductoryPrice, pricing.currency)} ·{" "}
      Save {formatPrice(pricing.savings, pricing.currency)}
    </>
  );
}

/** Hero program snapshot footer line. */
export function HeroPricingLine() {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);

  return (
    <>
      Regular {formatPrice(pricing.regularPrice, pricing.currency)} ·{" "}
      Save {formatPrice(pricing.savings, pricing.currency)} ({pricing.currency})
    </>
  );
}

/** FAQ answer about program cost, per country. */
export function PricingFaqAnswer() {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);

  return (
    <>
      For {pricing.marketLabel}, the regular program tuition is{" "}
      {formatPrice(pricing.regularPrice, pricing.currency)}. Under our Current
      Batch Offer, enrollment is{" "}
      {formatPrice(pricing.introductoryPrice, pricing.currency)} — a saving of{" "}
      {formatPrice(pricing.savings, pricing.currency)} (all three six-month
      flagship programs share the same market tuition: ₹39,999 in India, $999 in
      the USA, and £999 in the UK).
    </>
  );
}

/** Final CTA promo sentence, per country. */
export function FinalCtaPromo({ cohortLabel }: { cohortLabel?: string }) {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);

  return (
    <>
      Enroll at {formatPrice(pricing.introductoryPrice, pricing.currency)}{" "}
      instead of {formatPrice(pricing.regularPrice, pricing.currency)} and
      save {formatPrice(pricing.savings, pricing.currency)} ({pricing.currency})
      {cohortLabel ? ` · ${cohortLabel}` : "."}
    </>
  );
}

/** Footer line: "All programs: 6 months · ₹39,999 Current Batch Offer". */
export function FooterPricingLine() {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);
  return (
    <>
      All programs: 6 months ·{" "}
      {formatPrice(pricing.introductoryPrice, pricing.currency)} Current Batch
      Offer
    </>
  );
}

/** Enroll page intro line, per country. */
export function EnrollIntroLine() {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);
  return (
    <>
      All three programs: 6 months · Current Batch Offer{" "}
      {formatPrice(pricing.introductoryPrice, pricing.currency)} (Regular{" "}
      {formatPrice(pricing.regularPrice, pricing.currency)} · Save{" "}
      {formatPrice(pricing.savings, pricing.currency)} · {pricing.currency}).
    </>
  );
}

export { hasPublishedPricing };
