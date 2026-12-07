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
    <main className="section min-h-[60vh] bg-base">
      <div className="shell mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-mist">
          <Link href="/" className="transition-colors hover:text-cyanx">
            Home
          </Link>
          <span aria-hidden="true" className="mx-2 text-muted">/</span>
          <span className="text-ink">Terms and Conditions</span>
        </nav>

        <h1 className="heading-lg">Terms and Conditions</h1>

        <div className="mt-6 rounded-xl border border-amber-400/30 bg-amber-400/[0.06] p-5 text-sm leading-6 text-amber-200">
          <p className="font-semibold">Pending confirmation</p>
          <p className="mt-2">
            The complete terms and conditions are being prepared and will be
            published here once confirmed by the business. Enrollment terms are
            always confirmed with you directly, in writing, before any payment
            is collected.
          </p>
        </div>

        <section className="mt-9 space-y-6 text-sm leading-7 text-mist">
          <div>
            <h2 className="text-lg font-semibold text-ink">General use of this website</h2>
            <p className="mt-2">
              This website provides information about The Hacker Smith programs.
              Program details, prices, and availability shown here may be
              updated, and the terms that apply to your enrollment are the ones
              confirmed to you directly before payment.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-ink">Inquiries and enrollment</h2>
            <p className="mt-2">
              Submitting the enrollment or consultation form is an inquiry only.
              It does not process payment, reserve a seat, or create an
              enrollment agreement. No employer or income outcomes are
              guaranteed by enrolling in a program.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-ink">Questions</h2>
            <p className="mt-2">
              For any questions about these terms, contact us at{" "}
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
