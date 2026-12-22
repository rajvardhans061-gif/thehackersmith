import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and conditions for The Hacker Smith programs and website.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <main className="section min-h-[60vh] bg-guild-ivory">
      <div className="shell mx-auto max-w-3xl">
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
          <span className="text-guild-ink">Terms and Conditions</span>
        </nav>

        <div className="rounded-2xl border border-guild-rule bg-guild-vellum p-7 shadow-editorial sm:p-10">
          <p className="section-label">Terms &amp; Disclosures</p>
          <h1 className="heading-lg mt-3">Terms and Conditions</h1>

          <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50/90 p-5 text-sm leading-6 text-amber-950">
            <p className="font-semibold">Pending confirmation</p>
            <p className="mt-2">
              The complete terms and conditions are being prepared and will be
              published here once confirmed by the business. Enrollment terms are
              always confirmed with you directly, in writing, before any payment
              is collected.
            </p>
          </div>

          <section className="mt-9 space-y-7 text-sm leading-7 text-guild-slate">
            <div>
              <h2 className="font-display text-xl font-semibold text-guild-ink">
                General use of this website
              </h2>
              <p className="mt-2">
                This website provides information about The Hacker Smith programs.
                Program details, prices, and availability shown here may be
                updated, and the terms that apply to your enrollment are the ones
                confirmed to you directly before payment.
              </p>
            </div>
            <div className="border-t border-guild-rule pt-7">
              <h2 className="font-display text-xl font-semibold text-guild-ink">
                Inquiries, authorized labs, and exclusions
              </h2>
              <p className="mt-2">
                Submitting the enrollment or consultation form is an inquiry only.
                It does not process payment, reserve a seat, or create an
                enrollment agreement. All practical cybersecurity work runs
                strictly inside authorized lab environments or supplied datasets.
                Third-party software licensing, paid cloud infrastructure usage,
                and external certification exam fees are excluded by default
                unless separately agreed in writing. No employer, interview, or
                salary outcomes are guaranteed by enrolling in a bootcamp.
              </p>
            </div>
            <div className="border-t border-guild-rule pt-7">
              <h2 className="font-display text-xl font-semibold text-guild-ink">
                Questions
              </h2>
              <p className="mt-2">
                For any questions about these terms, contact us at{" "}
                <a
                  href="mailto:training@thehackersmith.com"
                  className="text-guild-cobalt underline underline-offset-4 hover:text-guild-cobalt-hover"
                >
                  training@thehackersmith.com
                </a>{" "}
                or{" "}
                <a
                  href="mailto:rajvardhan@thehackersmith.com"
                  className="text-guild-cobalt underline underline-offset-4 hover:text-guild-cobalt-hover"
                >
                  rajvardhan@thehackersmith.com
                </a>
                .
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
