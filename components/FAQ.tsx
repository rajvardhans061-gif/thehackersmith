import Link from "next/link";

import { siteConfig } from "@/data/site-config";
import WhatsAppCta from "@/components/WhatsAppCta";
import { PricingFaqAnswer } from "@/components/PricingDisplay";

const faqs = [
  {
    question: "Who can enroll?",
    answer:
      "Anyone motivated to build a technology career: students, recent graduates, working professionals upgrading their skills, and career changers. Each program page lists who the program fits best.",
  },
  {
    question: "Do I need previous IT experience?",
    answer:
      "No. Every program starts with foundations in Month 1. Basic computer literacy is enough — the fundamentals of networking, programming, or operating systems are taught as part of the program.",
  },
  {
    question: "How long are the programs?",
    answer:
      "Each flagship program runs for six months, with live weekend sessions plus structured labs, assignments, and projects between sessions.",
  },
  {
    question: "What is included in the program price?",
    answer: "",
  },
  {
    question: "Are practical labs included?",
    answer:
      "Yes. Labs are a core part of every program: SOC monitoring labs with Splunk and Microsoft Sentinel, authorized security testing labs with Kali Linux and Burp Suite, and data labs with Python, SQL, and Power BI.",
  },
  {
    question: "Will I work on real-world projects?",
    answer:
      "Yes. Each program includes guided projects and real-world case studies in Month 5, and finishes with a capstone project you can present in your portfolio and defend in interviews.",
  },
  {
    question: "Is the program suitable for career changers?",
    answer:
      "Yes. The structured month-by-month path exists precisely for people moving into technology from another field. Career preparation in the final month focuses on positioning your new skills for entry-level roles.",
  },
  {
    question: "What happens after completing the program?",
    answer:
      "You finish with a capstone project, a portfolio, and interview preparation. You keep your project work and lab experience, and you can stay connected for guidance on your next steps.",
  },
  {
    question: "How can I book a consultation?",
    answer:
      "Use the \u201cBook a Free Consultation\u201d button anywhere on this site. It opens a short form — tell us your background and goals, and we will get back to you with guidance on choosing the right program.",
  },
  {
    question: "What is the refund policy?",
    answer:
      `Our refund terms are being finalized and will be published before payment is collected. Until then, please contact us at ${siteConfig.contactEmail} with any questions — we will confirm the current terms in writing before you enroll.`,
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="section border-t border-line bg-surface">
      <div className="shell mx-auto max-w-4xl">
        <div className="text-center">
          <p className="section-label">Frequently Asked Questions</p>
          <h2 className="heading-lg mt-4">Everything you need to know before enrolling</h2>
        </div>

        <div className="mt-10 divide-y divide-line rounded-2xl border border-line bg-panel px-5 sm:px-7">
          {faqs.map(({ question, answer }) => (
            <details key={question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[15px] font-medium text-ink marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanx [&::-webkit-details-marker]:hidden">
                <span>{question}</span>
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line text-lg leading-none text-cyanx transition-transform duration-150 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-7 text-mist">
                {question === "What is included in the program price?" ? (
                  <PricingFaqAnswer />
                ) : (
                  answer
                )}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-4">
          <p className="text-center text-sm font-medium text-ink">
            Still Have Questions? Chat With Us
          </p>
          <WhatsAppCta
            label="Chat With Us on WhatsApp"
            className="btn-primary inline-flex items-center gap-2"
          />
          <p className="text-center text-sm text-mist">
            Still deciding?{" "}
            <Link
              href="/enroll?intent=consultation"
              className="font-medium text-cyanx underline underline-offset-4 hover:text-cyanx-soft"
            >
              Book a free consultation
            </Link>{" "}
            and we will help you choose.
          </p>
        </div>
      </div>
    </section>
  );
}
