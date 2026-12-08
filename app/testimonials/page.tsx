import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import TestimonialGallery from "@/components/TestimonialGallery";
import WhatsAppCta from "@/components/WhatsAppCta";
import { verbatimQuotes } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Student Testimonials — Real Screenshots from Live Sessions",
  description:
    "A gallery of genuine screenshots and verbatim feedback from The Hacker Smith's recorded live classes. Every screenshot is published from our own session records — nothing invented, nothing edited beyond privacy blurring.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <main>
      {/* Header */}
      <section className="relative isolate overflow-hidden border-b border-line pb-12 pt-14 sm:pt-16">
        <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="shell relative">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-mist">
            <Link href="/" className="transition-colors hover:text-cyanx">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2 text-muted">/</span>
            <span className="text-ink">Student Testimonials</span>
          </nav>

          <div className="mx-auto max-w-3xl">
            <p className="section-label">Learners &amp; Proof</p>
            <h1 className="heading-xl mt-4">
              Student Testimonials.
            </h1>
            <p className="body-text mt-5">
              Every screenshot below comes from our own recorded live
              sessions (May&ndash;June 2025), and every quote is transcribed
              verbatim from those session records. We publish only what we
              can verify &mdash; no invented reviews, no invented numbers.
            </p>
            <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyanx" aria-hidden="true" />
              <span>
                Browser chrome was cropped so meeting links and passwords are
                never exposed, and visible IP addresses are blurred. Screenshots
                are otherwise unmodified. Click any screenshot to enlarge it.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section border-b border-line" aria-label="Testimonial screenshot gallery">
        <div className="shell">
          <TestimonialGallery />
        </div>
      </section>

      {/* Verbatim quotes */}
      <section className="section border-b border-line" aria-label="Verbatim learner feedback">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="heading-lg">
              In their own words.
            </h2>
            <p className="body-text mt-4">
              Feedback transcribed verbatim from our live session chats &mdash;
              exactly as learners wrote it, with nothing added.
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
            {verbatimQuotes.map((item) => (
              <figure
                key={`${item.name}-${item.quote}`}
                className="card flex flex-col p-6"
              >
                <blockquote className="text-sm leading-7 text-mist">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-ink">
                  {item.name}
                  <span className="ml-2 font-normal text-muted">
                    {item.context}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center font-mono text-xs leading-5 text-muted">
            MORE RECORDS WILL BE ADDED AS NEW COHORTS COMPLETE — WITH LEARNER
            PERMISSION, ALWAYS.
          </p>
        </div>
      </section>

      {/* Next step */}
      <section className="section">
        <div className="shell">
          <div className="card relative overflow-hidden p-8 md:p-10">
            <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-2xl font-semibold tracking-[-0.01em] text-ink">
                  Want to experience a class yourself?
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-mist">
                  Explore the six-month career accelerator programs, or ask us
                  anything directly on WhatsApp before you decide.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/programs" className="btn-primary">
                  Explore Programs
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <WhatsAppCta
                  label="WhatsApp Consultation"
                  className="btn-secondary inline-flex items-center justify-center gap-2"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
