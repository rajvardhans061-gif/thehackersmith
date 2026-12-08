import Link from "next/link";
import { ArrowRight, GraduationCap, Terminal } from "lucide-react";

import { promoConfig } from "@/data/site-config";
import WhatsAppCta from "@/components/WhatsAppCta";
import { HeroPricingLine, PriceIntro } from "@/components/PricingDisplay";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden border-b border-line pb-20 pt-16 sm:pt-20 lg:pb-24 lg:pt-24"
    >
      {/* Subtle background treatment */}
      <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="bg-grid-faint pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="shell relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Copy */}
          <div className="animate-fade-up">
            {promoConfig.enabled && (
              <p className="chip mb-6 !border-brand/40 !bg-brand/10 !text-[13px] !text-[#BFD2FF]">
                <span className="mr-1 h-1.5 w-1.5 rounded-full bg-cyanx" aria-hidden="true" />
                {promoConfig.label} — {promoConfig.message}
              </p>
            )}

            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.6rem]">
              Build Real-World Tech Skills.{" "}
              <span className="text-gradient">Accelerate Your Career.</span>
            </h1>

            <p className="body-text mt-6 max-w-xl">
              Career-focused education in Cybersecurity, Ethical Hacking, Data
              Science and AI. Learn through practical projects, structured
              programs, and hands-on experience.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="#programs" className="btn-primary">
                Explore Career Programs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <WhatsAppCta label="WhatsApp Us" className="btn-secondary" />
            </div>

            <Link
              href="/enroll?intent=consultation"
              className="mt-3 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-mist underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanx"
            >
              Or book a free consultation →
            </Link>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-mist">
              {[
                "Six-month structured programs",
                "Hands-on labs and projects",
                "Live instructor-led sessions",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-cyanx before:content-['']">
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Visual: program snapshot panel */}
          <aside
            aria-label="Program overview"
            className="animate-fade-up relative overflow-hidden rounded-2xl border border-line bg-surface shadow-card-lg"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand/40 bg-brand/10 text-cyanx">
                  <Terminal className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">Flagship Programs</p>
                  <p className="font-mono text-xs text-muted">CAREER ACCELERATORS · 6 MONTHS</p>
                </div>
              </div>
              <GraduationCap className="h-5 w-5 text-muted" aria-hidden="true" />
            </div>

            <div className="space-y-3 p-6">
              {[
                { code: "SOC", name: "SOC Analyst Career Accelerator", domain: "Cybersecurity" },
                { code: "EHC", name: "Ethical Hacking Career Accelerator", domain: "Offensive Security" },
                { code: "DSA", name: "Data Science & AI Career Accelerator", domain: "Data & AI" },
              ].map((program) => (
                <div
                  key={program.code}
                  className="flex items-center justify-between rounded-xl border border-line bg-panel px-4 py-3.5 transition-colors hover:border-brand/40"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-cyanx">{program.code}</span>
                    <div>
                      <p className="text-sm font-medium leading-5 text-ink">{program.name}</p>
                      <p className="text-xs text-muted">{program.domain}</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold tabular-nums text-ink">
                    <PriceIntro />
                  </span>
                </div>
              ))}

              <div className="mt-1 flex items-center justify-between rounded-xl border border-cyanx/25 bg-cyanx/[0.06] px-4 py-3">
                <p className="text-xs font-medium text-[#BFEFF8]">
                  <HeroPricingLine />
                </p>
                <span className="rounded-md bg-cyanx px-2 py-1 text-[11px] font-bold text-slate-950">
                  INTRO
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
