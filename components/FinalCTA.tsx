import Link from "next/link";
import { ArrowRight, CheckCircle2, FileDown, ShieldCheck } from "lucide-react";

import { promoConfig, siteConfig, valueStack } from "@/data/site-config";
import WhatsAppCta from "@/components/WhatsAppCta";
import { FinalCtaPromo } from "@/components/PricingDisplay";

export default function FinalCTA() {
  return (
    <section
      id="contact"
      className="section border-t border-guild-rule bg-guild-ivory"
    >
      <div className="shell">
        <div className="overflow-hidden rounded-2xl border border-guild-ink bg-guild-ink p-8 text-guild-ivory shadow-editorial-lg md:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <p className="section-label-dark">Admissions &amp; Syllabus Walkthrough</p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-guild-ivory sm:text-4xl">
                Ready to review the 24-week roadmap in detail?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-guild-ivory/80">
                Download the cybersecurity bootcamp brochures, compare all three
                tracks, or book a free consultation to walk through your
                baseline background before cohort enrollment opens.
              </p>

              {promoConfig.enabled && (
                <div className="mt-6 border-y border-guild-rule-dark py-4">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-guild-teal-bright">
                    {promoConfig.nextCohortLabel} · {promoConfig.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-guild-ivory/85">
                    <FinalCtaPromo />
                  </p>
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/enroll" className="btn-primary">
                  <span>Start Enrollment Inquiry</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/enroll?intent=consultation"
                  className="btn-secondary-dark"
                >
                  Book Free Consultation
                </Link>
                <WhatsAppCta
                  label="WhatsApp Us"
                  className="btn-secondary-dark"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-guild-ivory/80">
                <a
                  href="/brochures/soc-analyst-cyber-defense-bootcamp-brochure.pdf"
                  download
                  className="inline-flex items-center gap-1.5 underline decoration-guild-ivory/35 underline-offset-4 hover:text-guild-teal-bright"
                >
                  <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>SOC Analyst Brochure (PDF)</span>
                </a>
                <a
                  href="/brochures/ethical-hacking-penetration-testing-bootcamp-brochure.pdf"
                  download
                  className="inline-flex items-center gap-1.5 underline decoration-guild-ivory/35 underline-offset-4 hover:text-guild-teal-bright"
                >
                  <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Ethical Hacking Brochure (PDF)</span>
                </a>
                <a
                  href="/brochures/data-science-ai-career-bootcamp-brochure.pdf"
                  download
                  className="inline-flex items-center gap-1.5 underline decoration-guild-ivory/35 underline-offset-4 hover:text-guild-teal-bright"
                >
                  <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Data Science &amp; AI Brochure (PDF)</span>
                </a>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="underline decoration-guild-ivory/35 underline-offset-4 hover:text-guild-teal-bright"
                >
                  {siteConfig.contactEmail}
                </a>
              </div>
            </div>

            {/* Value stack */}
            <div className="rounded-xl border border-guild-rule-dark bg-guild-ink-soft p-6 sm:p-7">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-guild-teal-bright">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>What every enrollment covers</span>
              </p>
              <ul className="mt-5 space-y-3">
                {valueStack.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-6 text-guild-ivory/85"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-guild-teal-bright"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-guild-rule-dark pt-4 text-xs leading-5 text-guild-ivory/70">
                Tuition and schedule terms are confirmed in writing before any
                payment. Direct admissions contacts: {siteConfig.contactEmail} ·{" "}
                {siteConfig.secondaryEmail}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
