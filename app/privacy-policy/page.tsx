import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy Information",
  description:
    "Current information about data submitted through The Hacker Smith website.",
  alternates: { canonical: "/privacy-policy" },
};

const collectedInformation = [
  "Name and email address",
  "Optional contact number",
  "Experience level",
  "Selected program",
  "Learning goal or enquiry message, if provided",
];

export default function PrivacyPolicyPage() {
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
          <span className="text-guild-ink">Privacy Policy</span>
        </nav>

        <div className="rounded-2xl border border-guild-rule bg-guild-vellum p-7 shadow-editorial sm:p-10">
          <p className="section-label">Privacy information</p>
          <h1 className="heading-lg mt-3">Privacy Policy</h1>

          <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50/90 p-5 text-sm leading-6 text-amber-950">
            <p className="font-semibold">Preparation draft</p>
            <p className="mt-2">
              This page records currently verifiable website practices. The
              business identity, applicable jurisdiction, retention periods, and
              legal terms have not been confirmed by the owner, so this page is
              not presented as a complete legal policy.
            </p>
          </div>

          <section className="mt-9">
            <h2 className="font-display text-xl font-semibold text-guild-ink">
              Information submitted through the enquiry form
            </h2>
            <p className="mt-3 text-sm leading-7 text-guild-slate">
              The form asks for the following information:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-6 text-guild-slate">
              {collectedInformation.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="mt-8 border-t border-guild-rule pt-7">
            <h2 className="font-display text-xl font-semibold text-guild-ink">
              How enquiry information is used
            </h2>
            <p className="mt-3 text-sm leading-7 text-guild-slate">
              The website describes this information as being used to respond to
              an enquiry and provide requested program and next-step information.
              Submitting the form is an enquiry; it does not process payment or
              reserve a seat.
            </p>
          </section>

          <section className="mt-8 border-t border-guild-rule pt-7">
            <h2 className="font-display text-xl font-semibold text-guild-ink">
              Website analytics
            </h2>
            <p className="mt-3 text-sm leading-7 text-guild-slate">
              The website includes Vercel Analytics. Further details about
              analytics data handling are not specified on this draft page.
            </p>
          </section>

          <section className="mt-8 border-t border-guild-rule pt-7">
            <h2 className="font-display text-xl font-semibold text-guild-ink">
              Contact
            </h2>
            <p className="mt-3 text-sm leading-7 text-guild-slate">
              For questions about a website enquiry, contact{" "}
              <a
                className="text-guild-cobalt underline underline-offset-4 hover:text-guild-cobalt-hover"
                href="mailto:training@thehackersmith.com"
              >
                training@thehackersmith.com
              </a>{" "}
              or{" "}
              <a
                className="text-guild-cobalt underline underline-offset-4 hover:text-guild-cobalt-hover"
                href="mailto:rajvardhan@thehackersmith.com"
              >
                rajvardhan@thehackersmith.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
