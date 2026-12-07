import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";

import { ProgramCard } from "@/components/ProgramsSection";
import { programs } from "@/data/programs";
import { promoConfig, pricing, usd } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Career Accelerator Programs — Cybersecurity, Ethical Hacking, Data Science & AI",
  description:
    "Compare The Hacker Smith's three six-month career accelerator programs: SOC Analyst, Ethical Hacking, and Data Science & AI. Hands-on labs, guided projects, capstone, and career preparation — all at $999 introductory pricing.",
  alternates: { canonical: "/programs" },
};

export default function ProgramsPage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden border-b border-line pb-14 pt-14 sm:pt-16">
        <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="shell relative">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-mist">
            <Link href="/" className="transition-colors hover:text-cyanx">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2 text-muted">/</span>
            <span className="text-ink">Programs</span>
          </nav>

          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
            Flagship Career Accelerator Programs
          </h1>
          <p className="body-text mt-5 max-w-2xl">
            Three structured six-month pathways, one proven learning system.
            Every program includes hands-on labs, guided projects, a capstone,
            and career preparation.
          </p>
          {promoConfig.enabled && (
            <p className="chip mt-6 !border-cyanx/30 !bg-cyanx/[0.08] !text-cyanx">
              <Clock3 className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              All programs: {usd(pricing.regularPriceUsd)} regular ·{" "}
              {usd(pricing.introductoryPriceUsd)} introductory · save{" "}
              {usd(pricing.savingsUsd)}
            </p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-3">
            {programs.map((program) => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </div>

          <div className="card mt-12 p-7 md:p-8">
            <h2 className="text-xl font-semibold text-ink">
              Not sure which program fits your goals?
            </h2>
            <p className="body-text mt-3 max-w-2xl">
              Book a free consultation. We will review your background, your
              target role, and help you choose the program that gives you the
              strongest path forward.
            </p>
            <Link href="/enroll?intent=consultation" className="btn-primary mt-6">
              Book a Free Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
