import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you are looking for does not exist. Explore The Hacker Smith's six-month career accelerator programs, verified testimonials, and enrollment options instead.",
};

export default function NotFound() {
  return (
    <main className="section min-h-[65vh] bg-base">
      <div className="shell mx-auto max-w-2xl text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-brand/30 bg-brand/10 text-cyanx">
          <Compass className="h-8 w-8" aria-hidden="true" />
        </span>
        <p className="section-label mt-6">404 · Page Not Found</p>
        <h1 className="heading-lg mt-4">This page doesn&apos;t exist.</h1>
        <p className="body-text mt-4">
          The link may be outdated or mistyped. Everything we offer is one
          click away: our three six-month career accelerator programs, verified
          student testimonials, and enrollment details.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            Back to Home
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/programs" className="btn-secondary">
            Explore Programs
          </Link>
        </div>

        <p className="mt-6 text-sm leading-6 text-mist">
          Not sure which program fits your goals?{" "}
          <Link
            href="/enroll?intent=consultation"
            className="font-medium text-cyanx underline underline-offset-4 hover:text-cyanx-soft"
          >
            Book a free consultation
          </Link>{" "}
          and we will help you choose.
        </p>
      </div>
    </main>
  );
}
