import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Refund policy information for The Hacker Smith programs.",
  alternates: { canonical: "/refund-policy" },
  robots: { index: true, follow: true },
};

export default function RefundPolicyPage() {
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
          <span className="text-guild-ink">Refund Policy</span>
        </nav>

        <div className="rounded-2xl border border-guild-rule bg-guild-vellum p-7 shadow-editorial sm:p-10">
          <p className="section-label">Enrollment Terms</p>
          <h1 className="heading-lg mt-3">Refund Policy</h1>

          <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50/90 p-5 text-sm leading-6 text-amber-950">
            <p className="font-semibold">Pending confirmation</p>
            <p className="mt-2">
              The refund policy is being finalized and will be published here
              before payment collection is enabled. Until then, every learner
              receives the current refund terms in writing before enrolling, and
              no payment is collected without those terms being confirmed first.
            </p>
          </div>

          <section className="mt-9 space-y-7 text-sm leading-7 text-guild-slate">
            <div>
              <h2 className="font-display text-xl font-semibold text-guild-ink">
                Before payment
              </h2>
              <p className="mt-2">
                Inquiries and consultations are free and carry no obligation. You
                will never be charged through this website&apos;s forms.
              </p>
            </div>
            <div className="border-t border-guild-rule pt-7">
              <h2 className="font-display text-xl font-semibold text-guild-ink">
                After payment
              </h2>
              <p className="mt-2">
                Once payment collection is enabled, the applicable refund window
                and conditions will be documented on this page and included in
                your enrollment confirmation.
              </p>
            </div>
            <div className="border-t border-guild-rule pt-7">
              <h2 className="font-display text-xl font-semibold text-guild-ink">
                Questions
              </h2>
              <p className="mt-2">
                For the current refund terms, contact us at{" "}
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
