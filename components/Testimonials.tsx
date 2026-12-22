import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { verbatimQuotes } from "@/data/testimonials";

/**
 * Homepage social-proof section — strictly compliant.
 *
 * Publishes only verified verbatim quotes and directs visitors to the
 * full /testimonials recorded-session screenshot gallery.
 */
export default function Testimonials() {
  const featuredQuotes = verbatimQuotes.slice(0, 2);

  return (
    <section
      id="testimonials"
      className="section border-t border-guild-rule bg-guild-vellum"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          {/* Left: Claim & Verification Promise */}
          <div>
            <p className="section-label">Verified Session Feedback</p>
            <h2 className="heading-lg mt-3">
              Real Learner Comments. Straight From Live Sessions.
            </h2>
            <p className="body-text mt-4">
              Every feedback card comes directly from recorded live Zoom
              cohorts—unmodified verbatim chat notes and genuine screenshots
              rather than anonymous stock reviews.
            </p>
            <p className="mt-4 flex items-start gap-2.5 text-sm leading-6 text-guild-slate">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-guild-teal"
                aria-hidden="true"
              />
              <span>
                No fabricated 5-star counters, no paid avatars, and no invented
                job-placement statistics.
              </span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/testimonials" className="btn-primary">
                <span>View Student Testimonials</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-guild-slate">
                Recorded live sessions · May–June 2025
              </span>
            </div>
          </div>

          {/* Right: Adjacent Verbatim Excerpts */}
          <div className="divide-y divide-guild-rule rounded-xl border border-guild-rule bg-guild-ivory">
            {featuredQuotes.map((item) => (
              <figure key={`${item.name}-${item.quote}`} className="p-6 sm:p-7">
                <blockquote className="font-display text-lg leading-7 text-guild-ink">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-3 font-mono text-xs text-guild-slate">
                  <span className="font-semibold text-guild-ink">{item.name}</span>
                  {" · "}
                  <span>{item.context}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
