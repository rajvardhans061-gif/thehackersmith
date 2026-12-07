
import type { Metadata } from "next";
import EnrollmentForm from "@/components/EnrollmentForm";
import { pricing, usd } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Enroll or Book a Free Consultation",
  description:
    "Enroll in a six-month Career Accelerator program at The Hacker Smith, or book a free consultation to find the right program for your goals. Introductory pricing: $999 (regular $1,499).",
  alternates: { canonical: "/enroll" },
};

export default function EnrollPage({
  searchParams,
}: {
  searchParams?: { program?: string; intent?: string };
}) {
  const intent = searchParams?.intent === "consultation" ? "consultation" : "enroll";
  const program = searchParams?.program;

  return (
    <main className="section bg-base">
      <div className="shell mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <p className="section-label">The Hacker Smith · Enrollment & Consultations</p>

          <h1 className="heading-lg mt-4">Take the next step in your tech career.</h1>

          <p className="body-text mx-auto mt-4 max-w-2xl">
            Choose a flagship program and submit an enrollment inquiry, or book
            a free consultation to talk through your goals first. All three
            programs: 6 months · {usd(pricing.introductoryPriceUsd)} introductory (regular{" "}
            {usd(pricing.regularPriceUsd)}).
          </p>
        </div>

        <EnrollmentForm program={program} intent={intent} />

        <p className="mt-6 text-center text-xs leading-5 text-muted">
          Submitting this form is an inquiry only — no payment is processed and
          no seat is reserved. All program terms are confirmed with you directly
          before enrollment.
        </p>
      </div>
    </main>
  );
}
