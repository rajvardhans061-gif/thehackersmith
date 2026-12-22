import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";

import { ProgramCard } from "@/components/ProgramsSection";
import ProgramComparison from "@/components/ProgramComparison";
import { PricingSummaryLine } from "@/components/PricingDisplay";
import WhatsAppCta from "@/components/WhatsAppCta";
import { programs } from "@/data/programs";
import { promoConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title:
    "Live Online Tech Bootcamps — SOC Analyst, Ethical Hacking & Data Science",
  description:
    "Compare The Hacker Smith's three six-month bootcamps: SOC Analyst & Cyber Defense Bootcamp, Ethical Hacking & Penetration Testing Bootcamp, and Data Science & AI Career Bootcamp. Current Batch Offer: USA $999 · UK £999 · India ₹39,999.",
  alternates: { canonical: "/programs" },
};

export default function ProgramsPage() {
  return (
    <main>
      <section className="border-b border-guild-rule bg-guild-ivory pb-14 pt-12 sm:pt-16">
        <div className="shell">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 font-mono text-xs uppercase tracking-[0.1em] text-guild-muted"
          >
            <Link href="/" className="transition-colors hover:text-guild-cobalt">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2 text-guild-muted">
              /
            </span>
            <span className="text-guild-ink">Bootcamps</span>
          </nav>

          <p className="section-label">Six-Month Live Bootcamps</p>
          <h1 className="heading-xl mt-4 max-w-3xl">
            Flagship Cybersecurity &amp; Data Bootcamps
          </h1>
          <p className="body-text mt-5 max-w-2xl">
            Three structured six-month tracks built around practical lab work,
            reproducible portfolio projects, and honest interview preparation—without
            $10,000+ university tuition inflation.
          </p>

          {promoConfig.enabled && (
            <div className="mt-7 inline-flex items-center gap-2.5 border-y border-guild-rule py-2.5 font-mono text-xs tracking-[0.04em] text-guild-teal sm:text-sm">
              <Clock3 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <PricingSummaryLine />
            </div>
          )}
        </div>
      </section>

      <section className="section bg-guild-ivory">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-3">
            {programs.map((program) => (
              <ProgramCard key={program.slug} program={program} priority />
            ))}
          </div>

          <ProgramComparison />

          <div className="mt-12 overflow-hidden rounded-2xl border border-guild-rule-dark bg-guild-ink p-8 text-guild-ivory shadow-editorial-lg md:p-10">
            <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-guild-teal-bright">
                  Baseline Guidance
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-guild-ivory sm:text-3xl">
                  Unsure whether defensive SOC or offensive pentesting fits best?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-guild-ivory/75">
                  Book a free consultation to walk through your current IT or
                  non-technical background and review the 24-week curriculum
                  before applying.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link href="/enroll?intent=consultation" className="btn-primary">
                  Book Free Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <WhatsAppCta
                  label="Ask on WhatsApp"
                  className="btn-secondary-dark"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
