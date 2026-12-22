import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Mail, ShieldCheck } from "lucide-react";

import Founder from "@/components/Founder";
import { programs } from "@/data/programs";
import { siteConfig, valueStack } from "@/data/site-config";

export const metadata: Metadata = {
  title: "About Us — Founder, Practitioner Approach & Bootcamp Standards",
  description:
    "Meet The Hacker Smith: a practitioner-led technology bootcamp serving the US, UK, and India across cybersecurity defense, ethical hacking, and applied data science.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main>
      {/* Intro */}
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
            <span className="text-guild-ink">About Us</span>
          </nav>

          <div className="max-w-3xl">
            <p className="section-label">About The Hacker Smith</p>
            <h1 className="heading-xl mt-4">
              Practical education, taught by a practitioner.
            </h1>
            <p className="body-text mt-5">{siteConfig.description}</p>
          </div>
        </div>
      </section>

      {/* Founder & instructor */}
      <Founder />

      {/* What we teach */}
      <section className="section border-t border-guild-rule bg-guild-ivory">
        <div className="shell">
          <div className="grid gap-6 border-b border-guild-rule pb-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <p className="section-label">Bootcamp Tracks</p>
              <h2 className="heading-lg mt-3">
                Three structured six-month bootcamps.
              </h2>
            </div>
            <p className="body-text lg:pb-1">
              Every cohort progresses from foundations through guided labs,
              documented weekly outputs, milestone reviews, a portfolio capstone,
              and technical interview defense.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {programs.map((program) => {
              const Icon = program.icon;
              return (
                <Link
                  key={program.slug}
                  href={`/programs/${program.slug}`}
                  className="card card-hover group flex h-full flex-col p-6 md:p-7"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-guild-rule bg-guild-ivory text-guild-teal">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-guild-teal">
                    {program.domain} · {program.durationWeeksLabel}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-guild-ink">
                    {program.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-guild-slate">
                    {program.tagline}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-guild-cobalt">
                    View syllabus
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How we teach */}
      <section className="section border-t border-guild-rule bg-guild-sand/55">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <p className="section-label">Teaching Standard</p>
              <h2 className="heading-lg mt-3">
                Structured weekly labs, honest expectations.
              </h2>
              <p className="body-text mt-4">
                Cybersecurity bootcamps average ~7 hours weekly (~168 total hours,
                ~70% practical / 30% theory) following a 45–60 minute baseline
                assessment. We publish verbatim feedback from recorded live
                cohorts and confirm all enrollment, schedule, and lab terms in
                writing before any payment.
              </p>
              <p className="mt-5 flex items-start gap-2.5 rounded-lg border border-guild-rule bg-guild-vellum p-4 text-sm leading-6 text-guild-slate">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-guild-teal"
                  aria-hidden="true"
                />
                <span>{siteConfig.disclaimers.outcomeNotice}</span>
              </p>
            </div>

            <ol className="divide-y divide-guild-rule rounded-xl border border-guild-rule bg-guild-vellum px-6 shadow-editorial">
              {valueStack.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-4 py-5 text-sm leading-6 text-guild-slate"
                >
                  <span className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-guild-teal">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section border-t border-guild-rule bg-guild-ivory">
        <div className="shell">
          <div className="overflow-hidden rounded-2xl border border-guild-rule-dark bg-guild-ink p-8 text-guild-ivory shadow-editorial-lg md:p-12">
            <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-guild-teal-bright">
                  Direct Admissions Contact
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.015em] text-guild-ivory sm:text-3xl">
                  Speak directly before enrolling.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-guild-ivory/75">
                  Questions on prerequisites, weekly timing, or regional pricing?
                  Book a consultation or write to{" "}
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="underline decoration-guild-ivory/40 underline-offset-4 hover:text-guild-teal-bright"
                  >
                    {siteConfig.contactEmail}
                  </a>{" "}
                  or{" "}
                  <a
                    href={`mailto:${siteConfig.secondaryEmail}`}
                    className="underline decoration-guild-ivory/40 underline-offset-4 hover:text-guild-teal-bright"
                  >
                    {siteConfig.secondaryEmail}
                  </a>
                  .
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link href="/enroll?intent=consultation" className="btn-primary">
                  Book Free Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="btn-secondary-dark"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
