import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { promoConfig, valueStack } from "@/data/site-config";
import WhatsAppCta from "@/components/WhatsAppCta";
import { FinalCtaPromo } from "@/components/PricingDisplay";

export default function FinalCTA() {
  return (
    <section id="contact" className="section border-t border-line">
      <div className="shell">
        <div className="card relative overflow-hidden p-8 md:p-12">
          <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <p className="section-label">Start Today</p>
              <h2 className="heading-lg mt-4">
                Your Next Career Move Starts With the Right Skills.
              </h2>
              <p className="body-text mt-4 max-w-xl">
                Explore a structured six-month learning experience designed to
                help you build practical technology skills.
              </p>

              {promoConfig.enabled && (
                <div className="mt-6 rounded-xl border border-cyanx/25 bg-cyanx/[0.06] p-4">
                  <p className="text-sm font-semibold text-[#BFEFF8]">
                    {promoConfig.nextCohortLabel} · {promoConfig.label}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-mist">
                    <FinalCtaPromo />
                  </p>
                </div>
              )}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/enroll" className="btn-primary">
                  Enroll Now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <WhatsAppCta
                  label="WhatsApp Consultation"
                  className="btn-secondary inline-flex items-center justify-center gap-2"
                />
              </div>
            </div>

            {/* Value stack */}
            <div className="rounded-2xl border border-line bg-surface/80 p-6">
              <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                <ShieldCheck className="h-4 w-4 text-cyanx" aria-hidden="true" />
                What you get in every program
              </p>
              <ul className="mt-4 space-y-3">
                {valueStack.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-mist">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyanx" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-xs leading-5 text-muted">
                Payment is only collected after terms are confirmed with you
                directly. Inquiries are free and carry no obligation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
