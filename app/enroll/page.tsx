import Link from "next/link";
import type { Metadata } from "next";
import { FileDown } from "lucide-react";
import EnrollmentForm from "@/components/EnrollmentForm";
import { EnrollIntroLine } from "@/components/PricingDisplay";

export const metadata: Metadata = {
  title: "Enroll or Book a Free Consultation",
  description:
    "Enroll in a six-month bootcamp at The Hacker Smith (SOC Analyst, Ethical Hacking, or Data Science & AI) or book a free consultation. Batch Offer: $999 (USA), £999 (UK), ₹39,999 (India).",
  alternates: { canonical: "/enroll" },
};

export default async function EnrollPage({
  searchParams,
}: {
  searchParams: Promise<{ program?: string; intent?: string }>;
}) {
  const params = await searchParams;
  const intent = params.intent === "consultation" ? "consultation" : "enroll";
  const program = params.program;

  return (
    <main className="section bg-guild-ivory">
      <div className="shell mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center justify-center font-mono text-xs uppercase tracking-[0.1em] text-guild-muted"
          >
            <Link href="/" className="transition-colors hover:text-guild-cobalt">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2 text-guild-muted">
              /
            </span>
            <span className="text-guild-ink">
              {intent === "consultation" ? "Consultation" : "Enroll"}
            </span>
          </nav>

          <p className="section-label">The Hacker Smith · Admissions &amp; Baseline Checks</p>

          <h1 className="heading-lg mt-3">Take the next step in your tech bootcamp.</h1>

          <p className="body-text mx-auto mt-4 max-w-2xl">
            Submit an enrollment inquiry for our live online weekend bootcamps,
            or book a free consultation to walk through the syllabus and your
            starting background first.
          </p>
          <p className="mx-auto mt-3 max-w-4xl font-mono text-xs font-medium text-guild-teal sm:text-sm">
            <EnrollIntroLine />
          </p>
        </div>

        <ol className="mx-auto mb-8 grid max-w-3xl gap-3 rounded-xl border border-guild-rule bg-guild-vellum p-5 sm:grid-cols-3 sm:gap-5">
          <li>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-guild-teal">
              01 · Submit Inquiry
            </p>
            <p className="mt-1 text-xs leading-5 text-guild-slate">
              Share your target track and background. Zero payment is collected here.
            </p>
          </li>
          <li>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-guild-teal">
              02 · Baseline / Walkthrough
            </p>
            <p className="mt-1 text-xs leading-5 text-guild-slate">
              Review the curriculum and fit (45–60 min baseline check on cyber tracks).
            </p>
          </li>
          <li>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-guild-teal">
              03 · Written Terms
            </p>
            <p className="mt-1 text-xs leading-5 text-guild-slate">
              Confirm cohort dates, schedule, lab notes, and refund terms before paying.
            </p>
          </li>
        </ol>

        <EnrollmentForm program={program} intent={intent} />

        <div className="mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-guild-slate">
          <a
            href="/brochures/soc-analyst-cyber-defense-bootcamp-brochure.pdf"
            download
            className="inline-flex items-center gap-1.5 font-medium text-guild-cobalt underline underline-offset-4 hover:text-guild-cobalt-hover"
          >
            <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>SOC Analyst Brochure (PDF)</span>
          </a>
          <a
            href="/brochures/ethical-hacking-penetration-testing-bootcamp-brochure.pdf"
            download
            className="inline-flex items-center gap-1.5 font-medium text-guild-cobalt underline underline-offset-4 hover:text-guild-cobalt-hover"
          >
            <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Ethical Hacking Brochure (PDF)</span>
          </a>
          <a
            href="/brochures/data-science-ai-career-bootcamp-brochure.pdf"
            download
            className="inline-flex items-center gap-1.5 font-medium text-guild-cobalt underline underline-offset-4 hover:text-guild-cobalt-hover"
          >
            <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Data Science &amp; AI Brochure (PDF)</span>
          </a>
        </div>

        <p className="mx-auto mt-5 max-w-2xl text-center text-xs leading-5 text-guild-muted">
          Submitting this form is an inquiry only — no payment is processed and
          no seat is reserved. All program terms, schedule details, and written
          enrollment agreements are confirmed directly before payment.
        </p>
      </div>
    </main>
  );
}
