import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

/**
 * Homepage social-proof section — deliberately clean.
 *
 * No screenshots or quote cards are shown here; all genuine session
 * screenshots live on the dedicated /testimonials gallery page so the
 * homepage stays uncluttered. COMPLIANCE: only verified feedback from real,
 * recorded live sessions is ever published — never invent student names,
 * outcomes, ratings, or employment claims.
 */
export default function Testimonials() {
  return (
    <section id="testimonials" className="section border-t border-line">
      <div className="shell">
        <div className="card relative overflow-hidden px-6 py-12 text-center md:px-12 md:py-16">
          <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative mx-auto max-w-2xl">
            <p className="section-label">Learners &amp; Proof</p>
            <h2 className="heading-lg mt-4">
              Real Feedback. Real Learning Experiences.
            </h2>
            <p className="body-text mt-5">
              Our live classes are recorded, and we publish feedback straight
              from those session records — verbatim quotes and genuine
              screenshots from learners across multiple countries.
            </p>
            <p className="mx-auto mt-4 flex max-w-xl items-start justify-center gap-2 text-sm leading-6 text-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyanx" aria-hidden="true" />
              <span className="text-left">
                Nothing invented, nothing exaggerated — no fabricated reviews,
                no made-up placement numbers.
              </span>
            </p>

            <div className="mt-8 flex justify-center">
              <Link href="/testimonials" className="btn-primary">
                View Student Testimonials
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <p className="mt-5 font-mono text-xs text-muted">
              SCREENSHOT GALLERY · RECORDED LIVE SESSIONS · MAY&ndash;JUNE 2025
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
