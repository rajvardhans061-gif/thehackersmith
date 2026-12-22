import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileDown } from "lucide-react";

import { programs } from "@/data/programs";
import { promoConfig } from "@/data/site-config";
import WhatsAppCta from "@/components/WhatsAppCta";
import {
  HeroPricingLine,
  HeroPromoLine,
  PriceIntro,
  PriceRegular,
} from "@/components/PricingDisplay";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative border-b border-guild-rule bg-guild-ink text-guild-ivory"
    >
      <div className="shell py-12 sm:py-16 lg:py-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14">
          {/* Left: Editorial US Bootcamp Proposition */}
          <div className="flex flex-col justify-between">
            <div>
              {promoConfig.enabled && (
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-guild-teal-bright">
                  <HeroPromoLine />
                </p>
              )}

              <h1 className="heading-xl mt-5 max-w-2xl text-guild-ivory">
                Practical Cybersecurity &amp; Data Bootcamps{" "}
                <span className="font-normal italic text-guild-ivory/90">
                  Built Around Real Labs.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-guild-ivory/85 md:text-lg">
                Live, instructor-led weekend bootcamps in{" "}
                <strong className="font-semibold text-guild-ivory">
                  SOC Analysis &amp; Cyber Defense
                </strong>
                ,{" "}
                <strong className="font-semibold text-guild-ivory">
                  Ethical Hacking &amp; Penetration Testing
                </strong>
                , and{" "}
                <strong className="font-semibold text-guild-ivory">
                  Data Science &amp; AI
                </strong>{" "}
                — built for US, UK, and Indian career switchers who want
                documented lab evidence and transparent tuition, not slide decks
                or five-figure bootcamp debt.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href="#programs" className="btn-primary">
                  Explore Bootcamps
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <WhatsAppCta label="Ask on WhatsApp" className="btn-secondary-dark" />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm">
                <Link
                  href="/enroll?intent=consultation"
                  className="inline-flex items-center gap-1.5 font-medium text-guild-ivory/90 underline decoration-guild-ivory/35 underline-offset-4 transition-colors hover:text-guild-ivory hover:decoration-guild-teal-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                >
                  Book a free consultation →
                </Link>
                <Link
                  href="#compare-programs"
                  className="inline-flex items-center gap-1.5 font-medium text-guild-teal-bright underline decoration-guild-teal-bright/40 underline-offset-4 transition-colors hover:text-guild-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                >
                  Compare all 3 tracks ↓
                </Link>
                <a
                  href="/brochures/soc-analyst-cyber-defense-bootcamp-brochure.pdf"
                  download
                  className="inline-flex items-center gap-1.5 font-medium text-guild-ivory/80 underline decoration-guild-ivory/30 underline-offset-4 transition-colors hover:text-guild-teal-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                >
                  <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  SOC Brochure (PDF)
                </a>
                <a
                  href="/brochures/ethical-hacking-penetration-testing-bootcamp-brochure.pdf"
                  download
                  className="inline-flex items-center gap-1.5 font-medium text-guild-ivory/80 underline decoration-guild-ivory/30 underline-offset-4 transition-colors hover:text-guild-teal-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                >
                  <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Ethical Hacking Brochure (PDF)
                </a>
                <a
                  href="/brochures/data-science-ai-career-bootcamp-brochure.pdf"
                  download
                  className="inline-flex items-center gap-1.5 font-medium text-guild-ivory/80 underline decoration-guild-ivory/30 underline-offset-4 transition-colors hover:text-guild-teal-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                >
                  <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Data Science &amp; AI Brochure (PDF)
                </a>
              </div>
            </div>

            <div className="mt-9 grid gap-4 border-t border-guild-rule-dark pt-5 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-guild-teal-bright">
                  Weekly Pace
                </p>
                <p className="mt-1 text-xs leading-5 text-guild-ivory/80">
                  6 months live weekends (cyber tracks: 24 wks, ~7 hrs/wk, ~168 hrs)
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-guild-teal-bright">
                  Method &amp; Balance
                </p>
                <p className="mt-1 text-xs leading-5 text-guild-ivory/80">
                  ~70% practical lab execution &amp; 30% core concepts after baseline check
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-guild-teal-bright">
                  Verified Output
                </p>
                <p className="mt-1 text-xs leading-5 text-guild-ivory/80">
                  8 investigation/audit reports (cyber tracks), capstone &amp; mock viva
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Studio Frame + Bootcamp Tuition Ledger */}
          <aside
            aria-label="Bootcamp tracks overview"
            className="flex flex-col overflow-hidden rounded-xl border border-guild-rule-dark bg-guild-ink-soft"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-guild-rule-dark bg-guild-ink">
              <Image
                src="/images/editorial/hero-studio.jpg"
                alt="Practitioner workstation in natural daylight with notebook and security terminal"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-guild-ink/85 via-guild-ink/20 to-transparent"
              />
              <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-guild-ivory/90">
                  Live Online Bootcamps · 6 Months
                </p>
                <p className="font-mono text-[11px] text-guild-teal-bright">
                  USA · UK · INDIA
                </p>
              </div>
            </div>

            <div className="divide-y divide-guild-rule-dark px-5 py-2">
              {programs.map((program) => (
                <Link
                  key={program.code}
                  href={`/programs/${program.slug}`}
                  className="group flex items-center justify-between gap-4 py-3.5 transition-colors hover:text-guild-teal-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-mono text-xs font-semibold text-guild-teal-bright">
                      {program.code}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-guild-ivory transition-colors group-hover:text-guild-teal-bright">
                        {program.title}
                      </p>
                      <p className="text-xs text-guild-ivory/65">
                        {program.domain} · {program.durationWeeksLabel}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="block font-mono text-sm font-semibold tabular-nums text-guild-ivory">
                      <PriceIntro />
                    </span>
                    <span className="block font-mono text-[11px] tabular-nums text-guild-ivory/50 line-through">
                      <PriceRegular />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-guild-rule-dark bg-guild-ink px-5 py-3.5">
              <p className="font-mono text-xs text-guild-ivory/80">
                <HeroPricingLine />
              </p>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-guild-teal-bright">
                Current Batch Offer
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
