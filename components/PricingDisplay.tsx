"use client";

import { useCountry } from "@/components/CountryProvider";
import {
  formatPrice,
  getCountryPricing,
  hasPublishedPricing,
} from "@/data/countries";

/**
 * Country-aware pricing display components.
 *
 * Every price on the website renders through one of these components so
 * pricing is always consistent between pages and always follows the
 * country selected in the navigation. India shows an honest
 * "pricing being finalized" notice until the administrator configures
 * approved INR amounts in data/countries.ts — USD is never auto-converted.
 */

const INDIA_NOTICE =
  "India pricing is being finalized. Contact admissions for current INR pricing.";

export function PriceIntro({ className }: { className?: string }) {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);
  return (
    <span className={className}>
      {pricing.introductoryPrice != null
        ? formatPrice(pricing.introductoryPrice, pricing.currency)
        : "Contact Us"}
    </span>
  );
}

export function PriceRegular({ className }: { className?: string }) {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);
  return (
    <span className={className}>
      {pricing.regularPrice != null
        ? formatPrice(pricing.regularPrice, pricing.currency)
        : "Contact Us"}
    </span>
  );
}

/** Card-style pricing box used on program cards. */
export function PricingCardBox() {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);

  if (pricing.introductoryPrice == null) {
    return (
      <div className="mt-6 rounded-xl border border-line bg-surface p-4">
        <p className="text-base font-bold text-ink">India pricing</p>
        <p className="mt-1 text-xs leading-5 text-muted">{INDIA_NOTICE}</p>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-xl border border-line bg-surface p-4">
      <div className="flex items-baseline gap-3">
        <p className="price-intro">
          {formatPrice(pricing.introductoryPrice, pricing.currency)}
        </p>
        <p className="price-strike">
          {formatPrice(pricing.regularPrice ?? 0, pricing.currency)}
        </p>
        <span className="rounded-md bg-cyanx px-2 py-0.5 text-[11px] font-bold text-slate-950">
          SAVE {formatPrice(pricing.savings ?? 0, pricing.currency)}
        </span>
      </div>
      <p className="mt-1.5 text-xs text-muted">
        Introductory price · {pricing.currency} · Payment details confirmed
        before enrollment
      </p>
    </div>
  );
}

/** Large pricing block used in program detail hero cards. */
export function PricingDetailBlock() {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);

  if (pricing.introductoryPrice == null) {
    return (
      <>
        <p className="mt-4 text-2xl font-bold text-ink">India pricing</p>
        <p className="mt-2 rounded-lg border border-cyanx/25 bg-cyanx/[0.07] px-3 py-2 text-sm font-medium text-[#BFEFF8]">
          {INDIA_NOTICE}
        </p>
      </>
    );
  }

  return (
    <>
      <div className="mt-4 flex items-baseline gap-3">
        <p className="text-4xl font-bold tabular-nums text-white">
          {formatPrice(pricing.introductoryPrice, pricing.currency)}
        </p>
        <p className="price-strike">
          {formatPrice(pricing.regularPrice ?? 0, pricing.currency)}
        </p>
      </div>
      <p className="mt-2 rounded-lg border border-cyanx/25 bg-cyanx/[0.07] px-3 py-2 text-sm font-medium text-[#BFEFF8]">
        Save {formatPrice(pricing.savings ?? 0, pricing.currency)} with
        introductory pricing
      </p>
    </>
  );
}

/** Big centered pricing row used in the program detail enrollment section. */
export function PricingBigBlock() {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);

  if (pricing.introductoryPrice == null) {
    return (
      <>
        <p className="text-3xl font-bold text-white">India pricing</p>
        <p className="mt-3 text-sm text-mist">{INDIA_NOTICE}</p>
      </>
    );
  }

  return (
    <>
      <div className="flex flex-wrap items-baseline justify-center gap-4">
        <p className="text-5xl font-bold tabular-nums text-white">
          {formatPrice(pricing.introductoryPrice, pricing.currency)}
        </p>
        <p className="price-strike !text-lg">
          {formatPrice(pricing.regularPrice ?? 0, pricing.currency)}
        </p>
        <span className="rounded-lg bg-cyanx px-3 py-1.5 text-sm font-bold text-slate-950">
          SAVE {formatPrice(pricing.savings ?? 0, pricing.currency)}
        </span>
      </div>
      <p className="mt-3 text-sm text-mist">
        Introductory price · {pricing.currency}
      </p>
    </>
  );
}

/** Inline label: "Enroll Now — $999" / "Enroll Now". */
export function EnrollCtaLabel({ prefix = "Enroll Now" }: { prefix?: string }) {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);
  return (
    <>
      {prefix}
      {pricing.introductoryPrice != null
        ? ` — ${formatPrice(pricing.introductoryPrice, pricing.currency)}`
        : ""}
    </>
  );
}

/** Inline price used in "6 Months · $999" secondary references. */
export function PriceAfterDuration({ duration = "6 Months" }: { duration?: string }) {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);
  return (
    <>
      {duration}
      {pricing.introductoryPrice != null
        ? ` · ${formatPrice(pricing.introductoryPrice, pricing.currency)}`
        : " · Contact for pricing"}
    </>
  );
}

/** Programs overview line: "All programs: $1,499 regular · $999 introductory · save $500". */
export function PricingSummaryLine() {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);

  if (pricing.introductoryPrice == null) {
    return <>All programs run six months. {INDIA_NOTICE}</>;
  }
  return (
    <>
      All programs: {formatPrice(pricing.regularPrice ?? 0, pricing.currency)}{" "}
      regular · {formatPrice(pricing.introductoryPrice, pricing.currency)}{" "}
      introductory · save {formatPrice(pricing.savings ?? 0, pricing.currency)}
    </>
  );
}

/** Hero program snapshot footer line. */
export function HeroPricingLine() {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);

  if (pricing.introductoryPrice == null) {
    return <>India pricing being finalized · Contact admissions</>;
  }
  return (
    <>
      Regular price {formatPrice(pricing.regularPrice ?? 0, pricing.currency)} ·
      Save {formatPrice(pricing.savings ?? 0, pricing.currency)} today
    </>
  );
}

/** FAQ answer about program cost, per country. */
export function PricingFaqAnswer() {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);

  if (pricing.introductoryPrice == null) {
    return (
      <>India-specific pricing is being finalized. Please contact admissions for current INR pricing — all three flagship programs share the same price.</>
    );
  }
  return (
    <>
      The regular price is{" "}
      {formatPrice(pricing.regularPrice ?? 0, pricing.currency)}. The current
      introductory price is{" "}
      {formatPrice(pricing.introductoryPrice, pricing.currency)} — a saving of{" "}
      {formatPrice(pricing.savings ?? 0, pricing.currency)}. All three flagship
      programs share the same price.
    </>
  );
}

/** Final CTA promo sentence, per country. */
export function FinalCtaPromo({ cohortLabel }: { cohortLabel?: string }) {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);

  if (pricing.introductoryPrice == null) {
    return <>India pricing is being finalized — contact admissions for current INR pricing.</>;
  }
  return (
    <>
      Enroll at {formatPrice(pricing.introductoryPrice, pricing.currency)}{" "}
      instead of {formatPrice(pricing.regularPrice ?? 0, pricing.currency)} and
      save {formatPrice(pricing.savings ?? 0, pricing.currency)}
      {cohortLabel ? ` · ${cohortLabel}` : "."}
    </>
  );
}

/** Footer line: "All programs: 6 months · $999 introductory". */
export function FooterPricingLine() {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);
  return (
    <>
      All programs: 6 months ·{" "}
      {pricing.introductoryPrice != null
        ? `${formatPrice(pricing.introductoryPrice, pricing.currency)} introductory`
        : "India pricing on request"}
    </>
  );
}

/** Enroll page intro line, per country. */
export function EnrollIntroLine() {
  const { country } = useCountry();
  const pricing = getCountryPricing(country);
  if (pricing.introductoryPrice == null) {
    return <>All programs run six months. {INDIA_NOTICE}</>;
  }
  return (
    <>
      All three programs: 6 months ·{" "}
      {formatPrice(pricing.introductoryPrice, pricing.currency)} introductory
      (regular {formatPrice(pricing.regularPrice ?? 0, pricing.currency)}).
    </>
  );
}

export { hasPublishedPricing };
