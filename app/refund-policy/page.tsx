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
    <main className="section min-h-[60vh] bg-base">
      <div className="shell mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-mist">
          <Link href="/" className="transition-colors hover:text-cyanx">
            Home
          </Link>
          <span aria-hidden="true" className="mx-2 text-muted">/</span>
          <span className="text-ink">Refund Policy</span>
        </nav>

        <h1 className="heading-lg">Refund Policy</h1>

        <div className="mt-6 rounded-xl border border-amber-400/30 bg-amber-400/[0.06] p-5 text-sm leading-6 text-amber-200">
          <p className="font-semibold">Pending confirmation</p>
          <p className="mt-2">
            The refund policy is being finalized and will be published here
            before payment collection is enabled. Until then, every learner
            receives the current refund terms in writing before enrolling, and
            no payment is collected without those terms being confirmed first.
          </p>
        </div>

        <section className="mt-9 space-y-6 text-sm leading-7 text-mist">
          <div>
            <h2 className="text-lg font-semibold text-ink">Before payment</h2>
            <p className="mt-2">
              Inquiries and consultations are free and carry no obligation. You
              will never be charged through this website&apos;s forms.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-ink">After payment</h2>
            <p className="mt-2">
              Once payment collection is enabled, the applicable refund window
              and conditions will be documented on this page and included in
              your enrollment confirmation.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-ink">Questions</h2>
            <p className="mt-2">
              For the current refund terms, contact us at{" "}
              <a
                href="mailto:training@thehackersmith.com"
                className="text-cyanx underline underline-offset-4"
              >
                training@thehackersmith.com
              </a>
              .
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
