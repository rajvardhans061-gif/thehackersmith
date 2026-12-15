import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Mail, ShieldCheck } from "lucide-react";

import Founder from "@/components/Founder";
import { programs } from "@/data/programs";
import { siteConfig, valueStack } from "@/data/site-config";

export const metadata: Metadata = {
  title: "About Us — Founder & Teaching Approach",
  description:
    "Meet The Hacker Smith: a founder-led technology education venture teaching cybersecurity, ethical hacking, and data science & AI through structured, hands-on six-month career accelerator programs.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main>
      {/* Intro */}
      <section className="relative isolate overflow-hidden border-b border-line pb-14 pt-14 sm:pt-16">
        <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="bg-grid-faint pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="shell relative">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-mist">
            <Link href="/" className="transition-colors hover:text-cyanx">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2 text-muted">/</span>
            <span className="text-ink">About Us</span>
          </nav>

          <div className="mx-auto max-w-3xl">
            <p className="section-label">About The Hacker Smith</p>
            <h1 className="heading-xl mt-4">
              Practical education, taught by a practitioner.
            </h1>
            <p className="body-text mt-5">{siteConfig.description}</p>
          </div>
        </div>
      </section>

      {/* Founder & instructor (reuses the verified founder section) */}
      <Founder />

      {/* What we teach */}
      <section className="section border-t border-line">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label">What We Teach</p>
            <h2 className="heading-lg mt-4">
              Three flagship career accelerator programs.
            </h2>
            <p className="body-text mt-4">
              Every program runs for six months and follows the same proven
              structure: foundations, core technical skills, tools, advanced
              practice, real-world projects, and a portfolio-ready capstone.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {programs.map((program) => {
              const Icon = program.icon;
              return (
                <Link
                  key={program.slug}
                  href={`/programs/${program.slug}`}
                  className="card card-hover group flex h-full flex-col p-6"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-brand/30 bg-brand/10 text-cyanx">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold leading-6 text-ink">
                    {program.title}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-wider text-muted">
                    {program.domain} · {program.duration}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-mist">
                    {program.tagline}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-cyanx">
                    View curriculum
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
      <section className="section border-t border-line bg-surface">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <p className="section-label">How We Teach</p>
              <h2 className="heading-lg mt-4">
                Structured learning, honest outcomes.
              </h2>
              <p className="body-text mt-4">
                Our programs combine live instructor-led weekend sessions with
                hands-on labs, guided assignments, and projects you keep. We
                publish only feedback we can verify from recorded sessions, and
                we are always upfront about what enrollment does and does not
                include.
              </p>
              <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-muted">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyanx" aria-hidden="true" />
                <span>
                  We provide preparation and guidance only — we never promise
                  job placement or employment outcomes.
                </span>
              </p>
            </div>
            <ul className="space-y-3">
              {valueStack.map((item) => (
                <li
                  key={item}
                  className="card flex items-start gap-3 p-5 text-sm leading-6 text-mist"
                >
                  <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-cyanx" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section border-t border-line">
        <div className="shell">
          <div className="card relative overflow-hidden p-8 md:p-10">
            <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-2xl font-semibold tracking-[-0.01em] text-ink">
                  Talk to us directly.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-mist">
                  Questions about a program, your background, or which path
                  fits your goals? Book a free, no-obligation consultation or
                  email us — we will confirm all terms in writing before any
                  payment.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/enroll?intent=consultation" className="btn-primary">
                  Book a Free Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a href={`mailto:${siteConfig.contactEmail}`} className="btn-secondary">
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
