import Link from "next/link";

import { siteConfig } from "@/data/site-config";
import WhatsAppCta from "@/components/WhatsAppCta";
import { PricingFaqAnswer } from "@/components/PricingDisplay";

const faqs = [
  {
    question: "Who are these bootcamps built for?",
    answer:
      "Beginners, IT support and network professionals, students, recent graduates, and career switchers across the United States, United Kingdom, and India looking for structured, instructor-led training with real portfolio proof.",
  },
  {
    question: "What is the weekly time commitment and schedule?",
    answer:
      "Programs span 6 months (24 weeks) alongside live weekend instructor-led sessions. For our SOC Analyst & Cyber Defense and Ethical Hacking & Penetration Testing bootcamps, expect approximately 7 hours per week (~168 total hours): 3 hours live technical teaching, 1 hour guided lab, 2 hours independent lab practice, and 1 hour weekly assignment/revision.",
  },
  {
    question: "What is the 45–60 minute pre-training baseline assessment?",
    answer:
      "Before confirming cohort pacing for SOC Analyst or Ethical Hacking learners, we conduct a 45–60 minute practical discussion covering Networking, Linux, Windows, scripting or SIEM familiarity, availability, and target job roles. This prevents unnecessary repetition and helps tailor Months 1 and 2 while keeping six-month objectives intact.",
  },
  {
    question: "Do I need prior cybersecurity or coding experience?",
    answer:
      "No prior cybersecurity role or programming background is required. Basic computer literacy (and basic IT/networking comfort for SOC Analyst) is helpful, and Month 1 starts with networking, Linux/Windows, or Python fundamentals from first principles.",
  },
  {
    question: "What is the program tuition for USA, UK, and India?",
    answer: "",
  },
  {
    question: "Are downloadable syllabus brochures available?",
    answer:
      "Yes. Downloadable PDF brochures and print views are live for all three bootcamps: SOC Analyst & Cyber Defense Bootcamp (12-page 24-week syllabus), Ethical Hacking & Penetration Testing Bootcamp (12-page 24-week syllabus), and Data Science & AI Career Bootcamp (4-page verified 6-month roadmap).",
  },
  {
    question: "Are third-party software subscriptions, cloud bills, or certification exam vouchers included?",
    answer:
      "No by default. Tool access depends on available lab environments, licensing, and cloud costs. Paid software subscriptions, cloud infrastructure charges, and external certification exam fees are separate unless explicitly agreed in writing. Practical labs run in authorized environments and supplied datasets.",
  },
  {
    question: "Do you guarantee a job or placement after finishing?",
    answer:
      "No. Every bootcamp is a structured skills-development program (~70% practical execution, 8 portfolio projects on cybersecurity tracks, capstone defense, resume/LinkedIn review, and mock interviews). We never promise employment, job placement, interview clearance, or salary outcomes.",
  },
  {
    question: "How do enrollment, written agreements, and refunds work?",
    answer:
      `Submitting an inquiry or booking a consultation on this site collects no payment and reserves no automatic seat. Before any tuition is collected, you receive exact batch dates, session counts, rescheduling rules, and refund terms in writing. Questions? Email ${siteConfig.contactEmail} or ${siteConfig.secondaryEmail}.`,
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      className="section border-t border-guild-rule bg-guild-ivory"
    >
      <div className="shell mx-auto max-w-4xl">
        <div className="text-center">
          <p className="section-label">Frequently Asked Questions</p>
          <h2 className="heading-lg mt-3">
            Straight answers before you apply
          </h2>
        </div>

        <div className="mt-10 divide-y divide-guild-rule rounded-xl border border-guild-rule bg-guild-vellum px-5 shadow-editorial sm:px-8">
          {faqs.map(({ question, answer }) => (
            <details key={question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[15px] font-semibold text-guild-ink marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-cobalt [&::-webkit-details-marker]:hidden">
                <span>{question}</span>
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-guild-rule font-mono text-base leading-none text-guild-cobalt transition-transform duration-150 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-7 text-guild-slate">
                {question === "What is the program tuition for USA, UK, and India?" ? (
                  <PricingFaqAnswer />
                ) : (
                  answer
                )}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4">
          <p className="text-center text-sm font-semibold text-guild-ink">
            Want to talk through your starting point with our admissions team?
          </p>
          <WhatsAppCta
            label="Chat on WhatsApp"
            className="btn-primary"
          />
          <p className="text-center text-sm text-guild-slate">
            Or{" "}
            <Link
              href="/enroll?intent=consultation"
              className="font-semibold text-guild-cobalt underline underline-offset-4 hover:text-guild-cobalt-hover"
            >
              book a free consultation
            </Link>{" "}
            or email{" "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="font-semibold text-guild-cobalt underline underline-offset-4 hover:text-guild-cobalt-hover"
            >
              {siteConfig.contactEmail}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
