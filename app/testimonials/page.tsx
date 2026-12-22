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
      <section className="border-b border-guild-rule bg-guild-ivory pb-12 pt-12 sm:pt-16">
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
            <span className="text-guild-ink">Student Testimonials</span>
          </nav>

          <div className="max-w-3xl">
            <p className="section-label">Learners &amp; Proof</p>
            <h1 className="heading-xl mt-4">Student Testimonials.</h1>
            <p className="body-text mt-5">
              Every screenshot below comes from our own recorded live
              sessions (May&ndash;June 2025), and every quote is transcribed
              verbatim from those session records. We publish only what we
              can verify &mdash; no invented reviews, no invented numbers.
            </p>
            <p className="mt-5 flex items-start gap-2.5 rounded-lg border border-guild-rule bg-guild-vellum p-4 text-sm leading-6 text-guild-slate">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-guild-teal"
                aria-hidden="true"
              />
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
      <section
        className="section border-b border-guild-rule bg-guild-ivory"
        aria-label="Testimonial screenshot gallery"
      >
        <div className="shell">
          <TestimonialGallery />
        </div>
      </section>

      {/* Verbatim quotes */}
      <section
        className="section border-b border-guild-rule bg-guild-sand/55"
        aria-label="Verbatim learner feedback"
      >
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label">Session Transcripts</p>
            <h2 className="heading-lg mt-3">In their own words.</h2>
            <p className="body-text mt-4">
              Feedback transcribed verbatim from our live session chats &mdash;
              exactly as learners wrote it, with nothing added.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
            {verbatimQuotes.map((item) => (
              <figure
                key={`${item.name}-${item.quote}`}
                className="card flex flex-col justify-between p-6 md:p-7"
              >
                <blockquote className="font-display text-base leading-7 text-guild-ink">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 border-t border-guild-rule pt-4 text-sm font-semibold text-guild-ink">
                  {item.name}
                  <span className="ml-2 font-mono text-xs font-normal text-guild-muted">
                    {item.context}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center font-mono text-xs leading-5 text-guild-muted">
            MORE RECORDS WILL BE ADDED AS NEW COHORTS COMPLETE — WITH LEARNER
            PERMISSION, ALWAYS.
          </p>
        </div>
      </section>

      {/* Next step */}
      <section className="section bg-guild-ivory">
        <div className="shell">
          <div className="overflow-hidden rounded-2xl border border-guild-rule-dark bg-guild-ink p-8 text-guild-ivory shadow-editorial-lg md:p-12">
            <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-guild-teal-bright">
                  Join a Live Cohort
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.015em] text-guild-ivory sm:text-3xl">
                  Want to experience a class yourself?
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-guild-ivory/75">
                  Explore our six-month live online bootcamps, or ask us
                  anything directly on WhatsApp before you decide.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link href="/programs" className="btn-primary">
                  Explore Programs
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <WhatsAppCta
                  label="WhatsApp Consultation"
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
