import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileDown,
  Mail,
  MessageCircle,
  ShieldAlert,
} from "lucide-react";

import BrandLogo from "@/components/BrandLogo";
import PrintBrochureButton from "@/components/PrintBrochureButton";
import { countryPricingConfig, formatPrice } from "@/data/countries";
import { getProgramBySlug, programs } from "@/data/programs";
import { promoConfig, siteConfig } from "@/data/site-config";
import { buildWhatsAppUrl, generalWhatsAppUrl } from "@/data/whatsapp";

type BrochurePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return programs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BrochurePageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) {
    return { title: "Program Brochure Not Found" };
  }

  return {
    title: `${program.title} — Syllabus & Tuition Brochure`,
    description: `Structured curriculum roadmap, practical project portfolio, toolkits, baseline assessment, and USA/UK/India tuition for ${program.title}.`,
    alternates: { canonical: `/programs/${program.slug}/brochure` },
  };
}

export default async function ProgramBrochurePage({ params }: BrochurePageProps) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) notFound();

  const regionalMarkets = [
    {
      label: "United States",
      code: "USA / USD",
      offer: formatPrice(countryPricingConfig.US.introductoryPrice, "USD"),
      regular: formatPrice(countryPricingConfig.US.regularPrice, "USD"),
      savings: formatPrice(countryPricingConfig.US.savings, "USD"),
    },
    {
      label: "United Kingdom",
      code: "UK / GBP",
      offer: formatPrice(countryPricingConfig.GB.introductoryPrice, "GBP"),
      regular: formatPrice(countryPricingConfig.GB.regularPrice, "GBP"),
      savings: formatPrice(countryPricingConfig.GB.savings, "GBP"),
    },
    {
      label: "India",
      code: "IN / INR",
      offer: formatPrice(countryPricingConfig.IN.introductoryPrice, "INR"),
      regular: formatPrice(countryPricingConfig.IN.regularPrice, "INR"),
      savings: formatPrice(countryPricingConfig.IN.savings, "INR"),
    },
  ];

  // Dedicated 4-page brochure strictly using verified 6-month curriculum data (Data Science & AI)
  if (!program.months.some((m) => m.weeks && m.weeks.length > 0)) {
    const pdfHref =
      program.brochure.status === "available"
        ? program.brochure.pdfUrl
        : `/brochures/${program.slug}-career-bootcamp-brochure.pdf`;
    const pdfFileName =
      program.brochure.status === "available"
        ? program.brochure.fileName
        : "THS_Data_Science_AI_Career_Bootcamp_Brochure.pdf";

    return (
      <main className="bg-guild-ivory py-8 print:bg-white print:py-0">
        {/* Screen-only Action Toolbar */}
        <div className="no-print shell mx-auto mb-6 max-w-4xl print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-guild-rule bg-guild-vellum px-5 py-3.5 shadow-editorial">
            <Link
              href={`/programs/${program.slug}`}
              className="inline-flex items-center gap-2 text-xs font-semibold text-guild-slate transition-colors hover:text-guild-ink"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to {program.shortTitle}
            </Link>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={pdfHref}
                download={pdfFileName}
                className="btn-primary min-h-[40px] px-4 py-2 text-xs"
              >
                <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                Download PDF Brochure
              </a>
              <PrintBrochureButton className="btn-secondary min-h-[40px] px-4 py-2 text-xs" />
            </div>
          </div>
        </div>

        <article className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 print:max-w-none print:space-y-0 print:px-0">
          {/* PAGE 1: Cover & Program Snapshot */}
          <section className="rounded-2xl border border-guild-rule bg-white p-7 shadow-editorial sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none">
            <div className="flex flex-wrap items-center justify-between gap-6 border-b border-guild-rule pb-5 print:pb-3">
              <BrandLogo variant="light" size="md" />
              <div className="text-right">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-guild-teal">
                  {program.domain}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-guild-muted">
                  6 Months · Live Weekend Sessions · Online Bootcamp
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-guild-rule bg-guild-ivory p-6 sm:p-7 print:mt-3.5 print:p-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-guild-teal print:text-[10px]">
                Structured 6-Month Learning Roadmap
              </p>
              <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-guild-ink sm:text-4xl print:mt-1 print:text-[26px]">
                {program.title}
              </h1>
              <p className="mt-3 text-base font-medium text-guild-ink/85 print:mt-1.5 print:text-[13px]">
                {program.tagline}
              </p>
              <p className="mt-3 text-sm leading-6 text-guild-slate print:mt-1.5 print:text-[11.5px] print:leading-[1.45]">
                {program.fullDescription}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 print:mt-3 print:gap-2.5">
              <div className="rounded-lg border border-guild-rule border-t-2 border-t-guild-cobalt bg-guild-vellum p-3.5 print:p-2.5">
                <p className="font-mono text-xl font-semibold tabular-nums text-guild-ink print:text-base">
                  6 Months
                </p>
                <p className="mt-0.5 text-xs text-guild-slate print:text-[10.5px]">Guided roadmap</p>
              </div>
              <div className="rounded-lg border border-guild-rule border-t-2 border-t-guild-teal bg-guild-vellum p-3.5 print:p-2.5">
                <p className="font-mono text-xl font-semibold text-guild-ink print:text-base">
                  Live
                </p>
                <p className="mt-0.5 text-xs text-guild-slate print:text-[10.5px]">Weekend sessions</p>
              </div>
              <div className="rounded-lg border border-guild-rule border-t-2 border-t-guild-cobalt bg-guild-vellum p-3.5 print:p-2.5">
                <p className="font-mono text-xl font-semibold tabular-nums text-guild-ink print:text-base">
                  {program.portfolioProjects.length} Projects
                </p>
                <p className="mt-0.5 text-xs text-guild-slate print:text-[10.5px]">Portfolio outputs</p>
              </div>
              <div className="rounded-lg border border-guild-rule border-t-2 border-t-guild-teal bg-guild-vellum p-3.5 print:p-2.5">
                <p className="font-mono text-xl font-semibold text-guild-ink print:text-base">
                  Month 6
                </p>
                <p className="mt-0.5 text-xs text-guild-slate print:text-[10.5px]">Capstone defense</p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-guild-rule bg-guild-vellum p-5 print:mt-3 print:p-3.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-guild-teal print:text-[10px]">
                Program Snapshot
              </p>
              <div className="mt-3 grid gap-3 text-xs leading-5 sm:grid-cols-2 print:mt-2 print:gap-2 print:text-[11px] print:leading-[1.38]">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-guild-muted print:text-[9px]">
                    Target Entry-Level Role
                  </p>
                  <p className="mt-0.5 font-semibold text-guild-ink">
                    {program.targetRoles[0]}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-guild-muted print:text-[9px]">
                    Delivery Format
                  </p>
                  <p className="mt-0.5 font-semibold text-guild-ink">
                    {program.deliveryFormat.mode}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-guild-muted print:text-[9px]">
                    Live Schedule
                  </p>
                  <p className="mt-0.5 font-semibold text-guild-ink">
                    {program.deliveryFormat.schedule}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-guild-muted print:text-[9px]">
                    Prerequisites
                  </p>
                  <p className="mt-0.5 font-semibold text-guild-ink">
                    {program.prerequisites[0]}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-guild-rule bg-guild-ivory/75 p-5 print:mt-3 print:p-3.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-guild-teal print:text-[10px]">
                What You Will Be Able To Demonstrate
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2 print:mt-2 print:gap-1.5">
                {program.learningOutcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2 text-xs leading-5 text-guild-slate print:text-[10.5px] print:leading-[1.35]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-guild-teal print:h-3 print:w-3"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-xl border border-guild-rule-dark bg-guild-ink px-5 py-3.5 text-xs leading-5 text-guild-ivory/85 print:mt-3 print:px-4 print:py-2.5 print:text-[10px] print:leading-[1.35]">
              <strong className="font-semibold text-guild-teal-bright">
                Important Notice:{" "}
              </strong>
              {siteConfig.disclaimers.outcomeNotice} Exact batch session clock
              times are confirmed directly in writing prior to enrollment.
            </div>
          </section>

          {/* PAGE 2: 6-Month Learning Progression & Domain Architecture */}
          <section className="break-before-page rounded-2xl border border-guild-rule bg-white p-7 shadow-editorial sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none">
            <div className="flex items-baseline justify-between gap-6 border-b border-guild-rule pb-3 print:pb-2">
              <p className="shrink-0 font-mono text-[10.5px] font-semibold uppercase tracking-[0.13em] text-guild-teal">
                01 · Six-Month Curriculum
              </p>
              <p className="text-right font-mono text-[10.5px] text-guild-muted">
                {program.title}
              </p>
            </div>

            <h2 className="mt-4 font-display text-2xl font-semibold text-guild-ink print:mt-2 print:text-lg">
              Six-Month Learning Progression
            </h2>

            <div className="mt-4 space-y-2.5 print:mt-2 print:space-y-1.5">
              {program.months.map((m) => (
                <div
                  key={m.month}
                  className="break-inside-avoid rounded-xl border border-guild-rule bg-guild-ivory/50 p-3.5 print:px-3 print:py-2"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-sm font-semibold text-guild-ink print:text-[11.5px]">
                      <span className="mr-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-guild-cobalt print:text-[9.5px]">
                        {m.month}
                      </span>
                      {m.title}
                    </p>
                    {m.milestone && (
                      <p className="font-mono text-[10px] text-guild-teal print:text-[9px]">
                        Milestone: {m.milestone}
                      </p>
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-5 text-guild-slate print:mt-0.5 print:text-[10px] print:leading-[1.3]">
                    {m.focus}
                  </p>
                  <p className="mt-1.5 font-mono text-[10.5px] text-guild-ink/85 print:mt-0.5 print:text-[9.2px] print:leading-[1.28]">
                    Topics: {m.topics.join(" · ")}
                  </p>
                </div>
              ))}
            </div>

            {program.domainDistinctions && (
              <div className="break-inside-avoid mt-5 print:mt-3">
                <h3 className="font-display text-lg font-semibold text-guild-ink print:text-[15px]">
                  {program.domainDistinctionsTitle}
                </h3>
                <p className="mt-1 text-xs leading-5 text-guild-slate print:mt-0.5 print:text-[10px] print:leading-[1.3]">
                  {program.domainDistinctionsIntro}
                </p>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-3 print:mt-1.5 print:gap-2">
                  {program.domainDistinctions.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-lg border border-guild-rule bg-guild-vellum p-3 print:p-2"
                    >
                      <p className="font-display text-xs font-semibold text-guild-ink print:text-[10.5px]">
                        {item.term}
                      </p>
                      <p className="mt-0.5 font-mono text-[9.5px] text-guild-teal print:text-[9px]">
                        {item.roleInPractice}
                      </p>
                      <p className="mt-1 text-[11px] leading-4 text-guild-slate print:mt-0.5 print:text-[9.4px] print:leading-[1.28]">
                        {item.scopeAndOutput}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* PAGE 3: Portfolio Projects, Tools & Capstone */}
          <section className="break-before-page rounded-2xl border border-guild-rule bg-white p-7 shadow-editorial sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none">
            <div className="flex items-baseline justify-between gap-6 border-b border-guild-rule pb-3 print:pb-2">
              <p className="shrink-0 font-mono text-[10.5px] font-semibold uppercase tracking-[0.13em] text-guild-teal">
                02 · Projects, Toolkit &amp; Capstone
              </p>
              <p className="text-right font-mono text-[10.5px] text-guild-muted">
                {program.title}
              </p>
            </div>

            <h2 className="mt-4 font-display text-2xl font-semibold text-guild-ink print:mt-2.5 print:text-xl">
              Portfolio Projects Built Across 6 Months
            </h2>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 print:mt-2.5 print:gap-2.5">
              {program.portfolioProjects.map((project) => (
                <div
                  key={project.number}
                  className="rounded-xl border border-guild-rule bg-guild-vellum p-4 print:p-3"
                >
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-guild-teal">
                    Project {project.number}
                  </p>
                  <h3 className="mt-1 font-display text-sm font-semibold text-guild-ink print:text-[13px]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-guild-slate print:text-[10.5px] print:leading-[1.35]">
                    {project.summary}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-guild-rule-dark bg-guild-ink p-4 text-guild-ivory print:mt-3 print:p-3.5">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-guild-teal-bright">
                Month 6 Capstone Project
              </p>
              <h3 className="mt-1 font-display text-base font-semibold text-white">
                {program.capstone.title}
              </h3>
              <p className="mt-1 text-xs leading-5 text-guild-ivory/85 print:text-[10.5px] print:leading-[1.38]">
                {program.capstone.description}
              </p>
            </div>

            {program.toolCategories && (
              <div className="mt-5 print:mt-3.5">
                <h3 className="font-display text-lg font-semibold text-guild-ink print:text-base">
                  Tools &amp; Technologies Covered
                </h3>
                <div className="mt-2.5 overflow-hidden rounded-xl border border-guild-rule print:mt-1.5">
                  <table className="w-full border-collapse text-left text-xs print:text-[10.5px]">
                    <thead>
                      <tr className="bg-guild-ink text-guild-ivory">
                        <th className="px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] print:py-1.5">
                          Area
                        </th>
                        <th className="px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] print:py-1.5">
                          Tools / Technologies
                        </th>
                        <th className="px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] print:py-1.5">
                          Practical Purpose
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-guild-rule">
                      {program.toolCategories.map((cat, idx) => (
                        <tr
                          key={cat.area}
                          className={idx % 2 === 1 ? "bg-guild-ivory/60" : "bg-white"}
                        >
                          <td className="whitespace-nowrap px-3.5 py-2 font-semibold text-guild-ink print:py-1.5">
                            {cat.area}
                          </td>
                          <td className="px-3.5 py-2 font-mono text-[11px] text-guild-cobalt print:py-1.5 print:text-[10px]">
                            {cat.tools}
                          </td>
                          <td className="px-3.5 py-2 text-guild-slate print:py-1.5">
                            {cat.purpose}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-guild-rule bg-guild-ivory p-3.5 text-xs leading-5 text-guild-slate print:mt-3 print:p-2.5 print:text-[10px] print:leading-[1.35]">
              <ShieldAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-guild-teal"
                aria-hidden="true"
              />
              <span>{program.labAccessNote}</span>
            </div>
          </section>

          {/* PAGE 4: Roles, Career Preparation, Tuition & Enrollment Terms */}
          <section className="break-before-page rounded-2xl border border-guild-rule bg-white p-7 shadow-editorial sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none">
            <div className="flex items-baseline justify-between gap-6 border-b border-guild-rule pb-3 print:pb-2">
              <p className="shrink-0 font-mono text-[10.5px] font-semibold uppercase tracking-[0.13em] text-guild-teal">
                03 · Roles, Tuition &amp; Terms
              </p>
              <p className="text-right font-mono text-[10.5px] text-guild-muted">
                {program.title}
              </p>
            </div>

            <h2 className="mt-4 font-display text-2xl font-semibold text-guild-ink print:mt-2.5 print:text-xl">
              Target Roles, Career Support &amp; Published Tuition
            </h2>

            <div className="mt-3 flex flex-wrap gap-2 print:mt-2 print:gap-1.5">
              {program.targetRoles.map((role) => (
                <span
                  key={role}
                  className="rounded-md border border-guild-rule bg-guild-ivory px-3 py-1.5 text-xs font-medium text-guild-ink print:px-2.5 print:py-1 print:text-[10.5px]"
                >
                  {role}
                </span>
              ))}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 print:mt-2.5 print:gap-2">
              {program.careerSupport.map((svc) => (
                <div
                  key={svc.title}
                  className="rounded-lg border border-guild-rule bg-guild-ivory/60 p-3 print:p-2.5"
                >
                  <p className="text-xs font-semibold text-guild-ink print:text-[11px]">
                    {svc.title}
                  </p>
                  <p className="mt-1 text-[11px] leading-4 text-guild-slate print:text-[10px] print:leading-[1.32]">
                    {svc.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3 print:mt-3 print:gap-2.5">
              {regionalMarkets.map((market) => (
                <div
                  key={market.code}
                  className="rounded-xl border border-guild-rule-dark bg-guild-ink p-4 text-guild-ivory print:p-3"
                >
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-guild-teal-bright print:text-[9.5px]">
                    {market.label} ({market.code})
                  </p>
                  <div className="mt-2 flex items-baseline gap-2.5 print:mt-1">
                    <span className="font-mono text-2xl font-semibold tabular-nums text-white print:text-xl">
                      {market.offer}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-guild-ivory/60 line-through print:text-[10.5px]">
                      {market.regular}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-guild-ivory/80 print:mt-0.5 print:text-[10px]">
                    {promoConfig.label} · Save {market.savings}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-guild-rule print:mt-3">
              <table className="w-full border-collapse text-left text-xs print:text-[10.5px]">
                <thead>
                  <tr className="bg-guild-sand text-guild-ink">
                    <th className="px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] print:py-1.5">
                      Term
                    </th>
                    <th className="px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] print:py-1.5">
                      Published Policy
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-guild-rule text-guild-slate">
                  <tr>
                    <td className="whitespace-nowrap px-3.5 py-2 font-semibold text-guild-ink print:py-1.5">
                      Schedule
                    </td>
                    <td className="px-3.5 py-2 print:py-1.5">
                      {program.deliveryFormat.weeklyCommitment}. Exact batch
                      dates and weekend clock times are confirmed in writing prior
                      to start.
                    </td>
                  </tr>
                  <tr className="bg-guild-ivory/50">
                    <td className="whitespace-nowrap px-3.5 py-2 font-semibold text-guild-ink print:py-1.5">
                      Included
                    </td>
                    <td className="px-3.5 py-2 print:py-1.5">
                      Live online weekend instruction, guided exercises, 4
                      portfolio projects, capstone defense, and interview
                      preparation.
                    </td>
                  </tr>
                  <tr>
                    <td className="whitespace-nowrap px-3.5 py-2 font-semibold text-guild-ink print:py-1.5">
                      Not Included
                    </td>
                    <td className="px-3.5 py-2 print:py-1.5">
                      Paid third-party cloud compute, external certification exam
                      fees, and guaranteed job placement.
                    </td>
                  </tr>
                  <tr className="bg-guild-ivory/50">
                    <td className="whitespace-nowrap px-3.5 py-2 font-semibold text-guild-ink print:py-1.5">
                      Agreement
                    </td>
                    <td className="px-3.5 py-2 print:py-1.5">
                      Final tuition, schedule, rescheduling, cancellation, and
                      refund terms are confirmed directly in writing before
                      payment is collected.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-4 rounded-xl border border-guild-rule bg-guild-sand/65 p-5 text-center print:mt-3 print:p-3.5">
              <p className="font-display text-lg font-semibold text-guild-ink print:text-base">
                Ready to Request a Syllabus Walkthrough or Enroll?
              </p>
              <p className="mt-1.5 text-xs text-guild-slate print:mt-1 print:text-[10.5px]">
                <span className="whitespace-nowrap">thehackersmith.com</span>{" "}
                &nbsp;|&nbsp;{" "}
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="whitespace-nowrap text-guild-cobalt underline"
                >
                  {siteConfig.contactEmail}
                </a>{" "}
                &nbsp;|&nbsp;{" "}
                <a
                  href={`mailto:${siteConfig.secondaryEmail}`}
                  className="whitespace-nowrap text-guild-cobalt underline"
                >
                  {siteConfig.secondaryEmail}
                </a>{" "}
                &nbsp;|&nbsp;{" "}
                <span className="whitespace-nowrap">
                  WhatsApp: {siteConfig.whatsappDisplay}
                </span>
              </p>

              <div className="no-print mt-4 flex flex-wrap items-center justify-center gap-3 print:hidden">
                <Link
                  href={`/enroll?program=${program.slug}&intent=consultation`}
                  className="btn-primary min-h-[40px] px-4 py-2 text-xs"
                >
                  Book Free Consultation
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    `Hello The Hacker Smith, I reviewed the ${program.title} brochure and would like cohort details and next steps.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary min-h-[40px] px-4 py-2 text-xs"
                >
                  <MessageCircle
                    className="h-3.5 w-3.5 text-guild-teal"
                    aria-hidden="true"
                  />
                  Chat on WhatsApp
                </a>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="btn-secondary min-h-[40px] px-4 py-2 text-xs"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Email Admissions
                </a>
              </div>
            </div>
          </section>
        </article>
      </main>
    );
  }

  return (
    <main className="bg-guild-ivory py-8 print:bg-white print:py-0">
      {/* Screen-only Action Toolbar */}
      <div className="no-print shell mx-auto mb-6 max-w-4xl print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-guild-rule bg-guild-vellum px-5 py-3.5 shadow-editorial">
          <Link
            href={`/programs/${program.slug}`}
            className="inline-flex items-center gap-2 text-xs font-semibold text-guild-slate transition-colors hover:text-guild-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to {program.shortTitle}
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            {program.brochure.status === "available" && (
              <a
                href={program.brochure.pdfUrl}
                download={program.brochure.fileName}
                className="btn-primary min-h-[40px] px-4 py-2 text-xs"
              >
                <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                Download PDF Brochure
              </a>
            )}
            <PrintBrochureButton className="btn-secondary min-h-[40px] px-4 py-2 text-xs" />
          </div>
        </div>
      </div>

      {/* Printable Editorial Document (Tuned cleanly to fit 12 crisp Letter pages with zero orphan spill) */}
      <article className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 print:max-w-none print:space-y-0 print:px-0">
        {/* PAGE 1: Cover & Program Snapshot */}
        <section className="rounded-2xl border border-guild-rule bg-white p-7 shadow-editorial sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-guild-rule pb-5 print:pb-3">
            <BrandLogo variant="light" size="md" />
            <div className="text-right">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-guild-teal">
                {program.domain}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-guild-muted">
                6 Months · 24 Weeks · Live Online Bootcamp
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-guild-rule bg-guild-ivory p-6 sm:p-7 print:mt-3.5 print:p-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-guild-teal print:text-[10px]">
              Structured 24-Week Learning Roadmap
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-guild-ink sm:text-4xl print:mt-1 print:text-[26px]">
              {program.title}
            </h1>
            <p className="mt-3 text-base font-medium text-guild-ink/85 print:mt-1.5 print:text-[13px]">
              {program.tagline}
            </p>
            <p className="mt-3 text-sm leading-6 text-guild-slate print:mt-1.5 print:text-[11.5px] print:leading-[1.45]">
              {program.fullDescription}
            </p>
          </div>

          {/* 4-column commitment tiles */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 print:mt-3 print:gap-2.5">
            <div className="rounded-lg border border-guild-rule border-t-2 border-t-guild-cobalt bg-guild-vellum p-3.5 print:p-2.5">
              <p className="font-mono text-xl font-semibold tabular-nums text-guild-ink print:text-base">
                24 Weeks
              </p>
              <p className="mt-0.5 text-xs text-guild-slate print:text-[10.5px]">6-month roadmap</p>
            </div>
            <div className="rounded-lg border border-guild-rule border-t-2 border-t-guild-teal bg-guild-vellum p-3.5 print:p-2.5">
              <p className="font-mono text-xl font-semibold tabular-nums text-guild-ink print:text-base">
                ~7 Hours
              </p>
              <p className="mt-0.5 text-xs text-guild-slate print:text-[10.5px]">Weekly commitment</p>
            </div>
            <div className="rounded-lg border border-guild-rule border-t-2 border-t-guild-cobalt bg-guild-vellum p-3.5 print:p-2.5">
              <p className="font-mono text-xl font-semibold tabular-nums text-guild-ink print:text-base">
                70% / 30%
              </p>
              <p className="mt-0.5 text-xs text-guild-slate print:text-[10.5px]">Practical vs. theory</p>
            </div>
            <div className="rounded-lg border border-guild-rule border-t-2 border-t-guild-teal bg-guild-vellum p-3.5 print:p-2.5">
              <p className="font-mono text-xl font-semibold tabular-nums text-guild-ink print:text-base">
                ~168 Hours
              </p>
              <p className="mt-0.5 text-xs text-guild-slate print:text-[10.5px]">Total study time</p>
            </div>
          </div>

          {/* Snapshot Ledger */}
          <div className="mt-5 rounded-xl border border-guild-rule bg-guild-vellum p-5 print:mt-3 print:p-3.5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-guild-teal print:text-[10px]">
              Program Snapshot
            </p>
            <div className="mt-3 grid gap-3 text-xs leading-5 sm:grid-cols-2 print:mt-2 print:gap-2 print:text-[11px] print:leading-[1.38]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-guild-muted print:text-[9px]">
                  Target Entry-Level Role
                </p>
                <p className="mt-0.5 font-semibold text-guild-ink">
                  {program.targetRoles[0]}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-guild-muted print:text-[9px]">
                  Delivery Format
                </p>
                <p className="mt-0.5 font-semibold text-guild-ink">
                  {program.deliveryFormat.mode}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-guild-muted print:text-[9px]">
                  Live Schedule
                </p>
                <p className="mt-0.5 text-guild-slate">
                  {program.deliveryFormat.schedule}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-guild-muted print:text-[9px]">
                  Prerequisites
                </p>
                <p className="mt-0.5 text-guild-slate">
                  {program.prerequisites[0]}
                </p>
              </div>
            </div>
          </div>

          {/* Outcomes */}
          <div className="mt-5 rounded-xl border border-guild-rule bg-guild-ivory/80 p-5 print:mt-3 print:p-3.5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-guild-teal print:text-[10px]">
              What You Will Be Able to Demonstrate
            </p>
            <ul className="mt-2.5 grid gap-2 sm:grid-cols-2 print:mt-1.5 print:gap-x-3 print:gap-y-1.5">
              {program.learningOutcomes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-5 text-guild-slate print:text-[10.5px] print:leading-[1.35]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-guild-teal print:h-3 print:w-3"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 rounded-lg bg-guild-ink px-4 py-3 text-[11.5px] leading-5 text-guild-ivory/90 print:mt-3 print:px-3.5 print:py-2.5 print:text-[10.5px] print:leading-[1.38]">
            <strong className="font-semibold text-guild-teal-bright">
              Important Notice:
            </strong>{" "}
            {siteConfig.disclaimers.outcomeNotice}
          </div>
        </section>

        {/* PAGE 2: Progression Overview, Weekly Cadence & Domain Distinctions */}
        <section className="break-before-page rounded-2xl border border-guild-rule bg-white p-7 shadow-editorial sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none">
          <div className="flex items-baseline justify-between gap-6 border-b border-guild-rule pb-3 print:pb-2">
            <p className="shrink-0 font-mono text-[10.5px] font-semibold uppercase tracking-[0.13em] text-guild-teal">
              01 · Progression &amp; Weekly Routine
            </p>
            <p className="text-right font-mono text-[10.5px] text-guild-muted">
              {program.title}
            </p>
          </div>

          <h2 className="mt-4 font-display text-2xl font-semibold text-guild-ink print:mt-2.5 print:text-xl">
            Six-Month Learning Progression
          </h2>

          <div className="mt-4 overflow-hidden rounded-xl border border-guild-rule print:mt-2">
            <table className="w-full border-collapse text-left text-xs print:text-[10.5px]">
              <thead>
                <tr className="bg-guild-ink text-guild-ivory">
                  <th className="px-3.5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] print:py-1.5 print:text-[9.5px]">
                    Month
                  </th>
                  <th className="px-3.5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] print:py-1.5 print:text-[9.5px]">
                    Focus
                  </th>
                  <th className="px-3.5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] print:py-1.5 print:text-[9.5px]">
                    End-of-Month Milestone
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-guild-rule">
                {program.months.map((m, idx) => (
                  <tr
                    key={m.month}
                    className={idx % 2 === 1 ? "bg-guild-ivory/60" : "bg-white"}
                  >
                    <td className="whitespace-nowrap px-3.5 py-2.5 font-mono font-semibold text-guild-cobalt print:py-1.5">
                      {m.month}
                    </td>
                    <td className="px-3.5 py-2.5 font-medium text-guild-ink print:py-1.5">
                      {m.title}
                    </td>
                    <td className="px-3.5 py-2.5 text-guild-slate print:py-1.5">
                      {m.milestone || m.focus}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-6 font-display text-lg font-semibold text-guild-ink print:mt-3.5 print:text-base">
            Recommended Weekly Study Cadence (~7 Hours / Week)
          </h3>

          <div className="mt-3 grid gap-3 sm:grid-cols-2 print:mt-2 print:gap-2.5">
            <div className="rounded-lg border border-guild-rule bg-guild-ivory/60 p-4 print:p-2.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-guild-cobalt print:text-[10px]">
                Instructor-Led · ~4 Hrs / Week (~96 Hrs Total)
              </p>
              <p className="mt-1.5 text-xs leading-5 text-guild-slate print:mt-1 print:text-[10.5px] print:leading-[1.35]">
                <strong>3 hours</strong> live technical sessions (concepts,
                live tooling demonstrations &amp; walkthroughs) +{" "}
                <strong>1 hour</strong> guided lab with direct instructor support.
              </p>
            </div>
            <div className="rounded-lg border border-guild-rule bg-guild-ivory/60 p-4 print:p-2.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-guild-teal print:text-[10px]">
                Independent Practice · ~3 Hrs / Week (~72 Hrs Total)
              </p>
              <p className="mt-1.5 text-xs leading-5 text-guild-slate print:mt-1 print:text-[10.5px] print:leading-[1.35]">
                <strong>2 hours</strong> repeating lab exercises to build tool
                fluency + <strong>1 hour</strong> weekly output documentation and
                concept revision.
              </p>
            </div>
          </div>

          <h3 className="mt-6 font-display text-lg font-semibold text-guild-ink print:mt-3.5 print:text-base">
            {program.domainDistinctionsTitle}
          </h3>
          <p className="mt-1 text-xs leading-5 text-guild-slate print:mt-0.5 print:text-[10.5px] print:leading-[1.35]">
            {program.domainDistinctionsIntro}
          </p>

          <div className="mt-3 grid gap-2.5 sm:grid-cols-2 print:mt-2 print:gap-2">
            {program.domainDistinctions.map((item) => (
              <div
                key={item.term}
                className="rounded-lg border border-guild-rule bg-guild-vellum p-3.5 print:p-2.5"
              >
                <p className="text-xs font-semibold text-guild-ink print:text-[11px]">
                  {item.term}
                </p>
                <p className="mt-1 text-[11.5px] leading-5 text-guild-slate print:mt-0.5 print:text-[10px] print:leading-[1.32]">
                  {item.roleInPractice}
                </p>
                <p className="mt-1 font-mono text-[10.5px] text-guild-teal print:mt-0.5 print:text-[9.5px] print:leading-[1.3]">
                  Output: {item.scopeAndOutput}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* PAGES 3–8: Month-by-Month 24-Week Curriculum (Tuned cleanly to fit 1 Month / 4 Weeks per page) */}
        {program.months.map((month, monthIndex) => (
          <section
            key={month.month}
            className="break-before-page rounded-2xl border border-guild-rule bg-white p-7 shadow-editorial sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none"
          >
            <div className="flex items-center justify-between border-b border-guild-rule pb-3 print:pb-1.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-guild-teal print:text-[10px]">
                {month.month} · 4 Weeks ({`Weeks ${String(monthIndex * 4 + 1).padStart(2, "0")}–${String((monthIndex + 1) * 4).padStart(2, "0")}`})
              </p>
              <p className="font-mono text-[11px] text-guild-muted print:text-[10px]">
                {program.title}
              </p>
            </div>

            <h2 className="mt-3 font-display text-2xl font-semibold text-guild-ink print:mt-2 print:text-[19px] print:leading-tight">
              {month.title}
            </h2>
            <p className="mt-1 text-xs leading-5 text-guild-slate print:mt-0.5 print:text-[10.5px] print:leading-[1.35]">
              <strong>Monthly objective:</strong> {month.focus}
              {month.milestone ? ` — Milestone: ${month.milestone}` : ""}
            </p>

            <div className="mt-4 space-y-3 print:mt-2.5 print:space-y-2">
              {(month.weeks ?? []).map((week) => (
                <div
                  key={week.week}
                  className="break-inside-avoid rounded-xl border border-guild-rule bg-guild-ivory/50 p-4 print:rounded-lg print:p-2.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-guild-rule pb-2 print:pb-1">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-guild-cobalt print:text-[10.5px]">
                        {week.week}
                      </span>
                      <h3 className="font-display text-base font-semibold text-guild-ink print:text-[13.5px] print:leading-tight">
                        {week.title}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-2.5 grid gap-3 sm:grid-cols-2 print:mt-1.5 print:gap-2.5">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-guild-muted print:text-[9px]">
                        Topics to Learn
                      </p>
                      <ul className="mt-1 space-y-1 print:mt-0.5 print:space-y-0.5">
                        {week.topics.map((topic) => (
                          <li
                            key={topic}
                            className="text-[11.5px] leading-4 text-guild-slate print:text-[10px] print:leading-[1.32]"
                          >
                            • {topic}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-guild-muted print:text-[9px]">
                        Guided Practical Work
                      </p>
                      <ul className="mt-1 space-y-1 print:mt-0.5 print:space-y-0.5">
                        {week.practicalWork.map((work) => (
                          <li
                            key={work}
                            className="text-[11.5px] leading-4 text-guild-slate print:text-[10px] print:leading-[1.32]"
                          >
                            • {work}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-2.5 rounded-md bg-guild-sand/80 px-3 py-1.5 text-[11.5px] text-guild-ink print:mt-1.5 print:px-2.5 print:py-1 print:text-[10px] print:leading-[1.3]">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-guild-teal print:text-[9.5px]">
                      Weekly Output:
                    </span>{" "}
                    {week.output}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* PAGE 9: Portfolio Projects & Documentation Standard */}
        <section className="break-before-page rounded-2xl border border-guild-rule bg-white p-7 shadow-editorial sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none">
          <div className="flex items-baseline justify-between gap-6 border-b border-guild-rule pb-3 print:pb-2">
            <p className="shrink-0 font-mono text-[10.5px] font-semibold uppercase tracking-[0.13em] text-guild-teal">
              02 · Practical Project Portfolio
            </p>
            <p className="text-right font-mono text-[10.5px] text-guild-muted">
              {program.title}
            </p>
          </div>

          <h2 className="mt-4 font-display text-2xl font-semibold text-guild-ink print:mt-2.5 print:text-xl">
            {program.portfolioProjects.length} Documented Projects. Real Proof of Skills.
          </h2>

          {program.projectReportStructure && (
            <div className="mt-3 rounded-lg border border-guild-rule bg-guild-ivory px-4 py-3 print:mt-2 print:px-3.5 print:py-2">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-guild-cobalt print:text-[9.5px]">
                Standard 7-Part Project Report Format
              </p>
              <p className="mt-1 text-xs leading-5 text-guild-slate print:mt-0.5 print:text-[11px] print:leading-4">
                {program.projectReportStructure.join(" → ")}
              </p>
            </div>
          )}

          <div className="mt-4 grid gap-3 sm:grid-cols-2 print:mt-3 print:gap-2.5">
            {program.portfolioProjects.map((proj) => (
              <div
                key={proj.number}
                className="break-inside-avoid rounded-xl border border-guild-rule bg-guild-vellum p-4 print:p-3"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-semibold text-guild-teal print:text-[10.5px]">
                    PROJECT {proj.number}
                  </span>
                  <h3 className="font-display text-sm font-semibold text-guild-ink print:text-[13px]">
                    {proj.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-5 text-guild-slate print:mt-1 print:text-[10.5px] print:leading-[1.38]">
                  {proj.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* PAGE 10: Tool Stack & Assessments */}
        <section className="break-before-page rounded-2xl border border-guild-rule bg-white p-7 shadow-editorial sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none">
          <div className="flex items-baseline justify-between gap-6 border-b border-guild-rule pb-3 print:pb-2">
            <p className="shrink-0 font-mono text-[10.5px] font-semibold uppercase tracking-[0.13em] text-guild-teal">
              03 · Tools, Labs &amp; Assessment Model
            </p>
            <p className="text-right font-mono text-[10.5px] text-guild-muted">
              {program.title}
            </p>
          </div>

          <h2 className="mt-4 font-display text-2xl font-semibold text-guild-ink print:mt-2.5 print:text-xl">
            Tools &amp; Platforms Covered
          </h2>

          <div className="mt-3 overflow-hidden rounded-xl border border-guild-rule print:mt-2">
            <table className="w-full border-collapse text-left text-xs print:text-[10px]">
              <thead>
                <tr className="bg-guild-ink text-guild-ivory">
                  <th className="px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] print:py-1.5 print:text-[9.5px]">
                    Area
                  </th>
                  <th className="px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] print:py-1.5 print:text-[9.5px]">
                    Tools / Technologies
                  </th>
                  <th className="px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] print:py-1.5 print:text-[9.5px]">
                    Practical Purpose
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-guild-rule">
                {program.toolCategories.map((cat, idx) => (
                  <tr
                    key={cat.area}
                    className={idx % 2 === 1 ? "bg-guild-ivory/60" : "bg-white"}
                  >
                    <td className="whitespace-nowrap px-3.5 py-2 font-semibold text-guild-ink print:py-1.5">
                      {cat.area}
                    </td>
                    <td className="px-3.5 py-2 font-mono text-[11px] text-guild-cobalt print:py-1.5 print:text-[10px]">
                      {cat.tools}
                    </td>
                    <td className="px-3.5 py-2 text-guild-slate print:py-1.5">
                      {cat.purpose}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 flex items-start gap-2 rounded-lg border border-guild-rule bg-guild-ivory px-3.5 py-2.5 text-[11.5px] leading-5 text-guild-slate print:mt-2 print:py-1.5 print:text-[10px] print:leading-[1.35]">
            <ShieldAlert
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-guild-teal"
              aria-hidden="true"
            />
            <span>{program.labAccessNote}</span>
          </p>

          {program.assessments && (
            <>
              <h3 className="mt-5 font-display text-lg font-semibold text-guild-ink print:mt-3 print:text-base">
                How Progress Is Assessed
              </h3>
              <div className="mt-2.5 overflow-hidden rounded-xl border border-guild-rule print:mt-1.5">
                <table className="w-full border-collapse text-left text-xs print:text-[10px]">
                  <thead>
                    <tr className="bg-guild-sand text-guild-ink">
                      <th className="px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] print:py-1.5 print:text-[9.5px]">
                        Assessment
                      </th>
                      <th className="px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] print:py-1.5 print:text-[9.5px]">
                        Timing
                      </th>
                      <th className="px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] print:py-1.5 print:text-[9.5px]">
                        What Is Reviewed
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-guild-rule">
                    {program.assessments.map((a) => (
                      <tr key={a.name}>
                        <td className="whitespace-nowrap px-3.5 py-2 font-semibold text-guild-ink print:py-1.5">
                          {a.name}
                        </td>
                        <td className="whitespace-nowrap px-3.5 py-2 font-mono text-[11px] text-guild-teal print:py-1.5 print:text-[10px]">
                          {a.timing}
                        </td>
                        <td className="px-3.5 py-2 text-guild-slate print:py-1.5">
                          {a.reviewed}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>

        {/* PAGE 11: Career Preparation & 45–60 Min Baseline Assessment */}
        <section className="break-before-page rounded-2xl border border-guild-rule bg-white p-7 shadow-editorial sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none">
          <div className="flex items-baseline justify-between gap-6 border-b border-guild-rule pb-3 print:pb-2">
            <p className="shrink-0 font-mono text-[10.5px] font-semibold uppercase tracking-[0.13em] text-guild-teal">
              04 · Career &amp; Baseline Assessment
            </p>
            <p className="text-right font-mono text-[10.5px] text-guild-muted">
              {program.title}
            </p>
          </div>

          <h2 className="mt-4 font-display text-2xl font-semibold text-guild-ink print:mt-2.5 print:text-xl">
            Target Entry-Level Roles &amp; Interview Readiness
          </h2>

          <div className="mt-3 flex flex-wrap gap-2 print:mt-2 print:gap-1.5">
            {program.targetRoles.map((role) => (
              <span
                key={role}
                className="rounded-md border border-guild-rule bg-guild-ivory px-3 py-1.5 text-xs font-medium text-guild-ink print:px-2.5 print:py-1 print:text-[10.5px]"
              >
                {role}
              </span>
            ))}
          </div>

          {program.capstone.interviewFramework && (
            <div className="mt-4 rounded-lg bg-guild-ink px-4 py-3 text-center text-xs font-semibold text-guild-ivory print:mt-2.5 print:py-2 print:text-[11px]">
              Interview Walkthrough Framework:{" "}
              <span className="font-mono text-guild-teal-bright">
                {program.capstone.interviewFramework.join("  →  ")}
              </span>
            </div>
          )}

          {program.careerActivities && (
            <ul className="mt-3 grid gap-1.5 sm:grid-cols-2 print:mt-2 print:gap-1">
              {program.careerActivities.map((act) => (
                <li
                  key={act}
                  className="flex items-start gap-2 text-xs leading-5 text-guild-slate print:text-[10.5px] print:leading-[1.35]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-guild-teal print:h-3 print:w-3"
                    aria-hidden="true"
                  />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          )}

          {program.baselineCheck && (
            <>
              <h3 className="mt-6 font-display text-lg font-semibold text-guild-ink print:mt-3.5 print:text-base">
                Pre-Training Baseline Assessment ({program.baselineCheck.duration})
              </h3>
              <p className="mt-1 text-xs leading-5 text-guild-slate print:mt-0.5 print:text-[10.5px] print:leading-[1.35]">
                {program.baselineCheck.purpose}
              </p>

              <div className="mt-3 overflow-hidden rounded-xl border border-guild-rule print:mt-2">
                <table className="w-full border-collapse text-left text-xs print:text-[10.5px]">
                  <thead>
                    <tr className="bg-guild-ink text-guild-ivory">
                      <th className="px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] print:py-1.5 print:text-[9.5px]">
                        Area
                      </th>
                      <th className="px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] print:py-1.5 print:text-[9.5px]">
                        Baseline Questions Checked
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-guild-rule">
                    {program.baselineCheck.areas.map((b, idx) => (
                      <tr
                        key={b.area}
                        className={idx % 2 === 1 ? "bg-guild-ivory/60" : "bg-white"}
                      >
                        <td className="whitespace-nowrap px-3.5 py-2 font-semibold text-guild-ink print:py-1.5">
                          {b.area}
                        </td>
                        <td className="px-3.5 py-2 text-guild-slate print:py-1.5">
                          {b.checkQuestion}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>

        {/* PAGE 12: Regional Tuition, Delivery Terms & Admissions Contact */}
        <section className="break-before-page rounded-2xl border border-guild-rule bg-white p-7 shadow-editorial sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none">
          <div className="flex items-baseline justify-between gap-6 border-b border-guild-rule pb-3 print:pb-2">
            <p className="shrink-0 font-mono text-[10.5px] font-semibold uppercase tracking-[0.13em] text-guild-teal">
              05 · Published Tuition &amp; Terms
            </p>
            <p className="text-right font-mono text-[10.5px] text-guild-muted">
              {program.title}
            </p>
          </div>

          <h2 className="mt-4 font-display text-2xl font-semibold text-guild-ink print:mt-2.5 print:text-xl">
            Program Investment &amp; Delivery Terms
          </h2>
          <p className="mt-1 text-xs leading-5 text-guild-slate print:mt-0.5 print:text-[10.5px] print:leading-[1.35]">
            {promoConfig.message} All enrollment terms and payment schedules are
            confirmed directly in writing prior to payment.
          </p>

          {/* Tri-market Tuition Grid */}
          <div className="mt-4 grid gap-3 sm:grid-cols-3 print:mt-2.5 print:gap-2.5">
            {regionalMarkets.map((market) => (
              <div
                key={market.code}
                className="rounded-xl border border-guild-rule-dark bg-guild-ink p-4 text-guild-ivory print:p-3"
              >
                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-guild-teal-bright print:text-[9.5px]">
                  {market.label} ({market.code})
                </p>
                <div className="mt-2 flex items-baseline gap-2.5 print:mt-1">
                  <span className="font-mono text-2xl font-semibold tabular-nums text-white print:text-xl">
                    {market.offer}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-guild-ivory/60 line-through print:text-[10.5px]">
                    {market.regular}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-guild-ivory/80 print:mt-0.5 print:text-[10px]">
                  {promoConfig.label} · Save {market.savings}
                </p>
              </div>
            ))}
          </div>

          {/* Delivery Terms Table */}
          <div className="mt-4 overflow-hidden rounded-xl border border-guild-rule print:mt-2.5">
            <table className="w-full border-collapse text-left text-xs print:text-[10.5px]">
              <thead>
                <tr className="bg-guild-sand text-guild-ink">
                  <th className="px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] print:py-1.5 print:text-[9.5px]">
                    Term
                  </th>
                  <th className="px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] print:py-1.5 print:text-[9.5px]">
                    Published Policy
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-guild-rule text-guild-slate">
                <tr>
                  <td className="whitespace-nowrap px-3.5 py-2 font-semibold text-guild-ink print:py-1.5">
                    Included
                  </td>
                  <td className="px-3.5 py-2 print:py-1.5">
                    Live online instruction, guided lab support, weekly assignments,
                    8 project reviews, monthly progress checks, and interview preparation.
                  </td>
                </tr>
                <tr className="bg-guild-ivory/50">
                  <td className="whitespace-nowrap px-3.5 py-2 font-semibold text-guild-ink print:py-1.5">
                    Schedule
                  </td>
                  <td className="px-3.5 py-2 print:py-1.5">
                    Approximately 7 hours per week over 24 weeks (6 months);
                    cohort weekend timings confirmed prior to start.
                  </td>
                </tr>
                <tr>
                  <td className="whitespace-nowrap px-3.5 py-2 font-semibold text-guild-ink print:py-1.5">
                    Not Included
                  </td>
                  <td className="px-3.5 py-2 print:py-1.5">
                    Third-party tool licenses, paid cloud usage, external certification
                    exam vouchers/fees, and guaranteed job placement.
                  </td>
                </tr>
                <tr className="bg-guild-ivory/50">
                  <td className="whitespace-nowrap px-3.5 py-2 font-semibold text-guild-ink print:py-1.5">
                    Agreement
                  </td>
                  <td className="px-3.5 py-2 print:py-1.5">
                    Final tuition, schedule, rescheduling, cancellation, and refund
                    terms are confirmed directly in writing before payment is collected.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 print:mt-2.5 print:gap-2.5">
            {program.expectedDeliverables && (
              <div className="rounded-xl border border-guild-rule bg-guild-ivory/60 p-4 print:p-3">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-guild-teal print:text-[9.5px]">
                  Expected Final Deliverables
                </p>
                <ul className="mt-2 space-y-1.5 print:mt-1 print:space-y-1">
                  {program.expectedDeliverables.map((item) => (
                    <li
                      key={item}
                      className="text-[11.5px] leading-4 text-guild-slate print:text-[10px] print:leading-[1.32]"
                    >
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {program.importantExpectations && (
              <div className="rounded-xl border border-guild-rule bg-guild-ivory/60 p-4 print:p-3">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-guild-cobalt print:text-[9.5px]">
                  Important Expectations
                </p>
                <ul className="mt-2 space-y-1.5 print:mt-1 print:space-y-1">
                  {program.importantExpectations.map((item) => (
                    <li
                      key={item}
                      className="text-[11.5px] leading-4 text-guild-slate print:text-[10px] print:leading-[1.32]"
                    >
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Admissions Contact Card */}
          <div className="mt-5 rounded-xl border border-guild-rule bg-guild-sand/65 p-5 text-center print:mt-2.5 print:p-3.5">
            <p className="font-display text-lg font-semibold text-guild-ink print:text-base">
              Ready to Book Your 45–60 Min Baseline Check or Enroll?
            </p>
            <p className="mt-1.5 text-xs text-guild-slate print:mt-1 print:text-[10.5px]">
              <span className="whitespace-nowrap">thehackersmith.com</span> &nbsp;|&nbsp;{" "}
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="whitespace-nowrap text-guild-cobalt underline"
              >
                {siteConfig.contactEmail}
              </a>{" "}
              &nbsp;|&nbsp;{" "}
              <a
                href={`mailto:${siteConfig.secondaryEmail}`}
                className="whitespace-nowrap text-guild-cobalt underline"
              >
                {siteConfig.secondaryEmail}
              </a>{" "}
              &nbsp;|&nbsp;{" "}
              <span className="whitespace-nowrap">
                WhatsApp: {siteConfig.whatsappDisplay}
              </span>
            </p>

            <div className="no-print mt-4 flex flex-wrap items-center justify-center gap-3 print:hidden">
              <Link
                href={`/enroll?program=${program.slug}&intent=consultation`}
                className="btn-primary min-h-[40px] px-4 py-2 text-xs"
              >
                Book Free Consultation
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href={
                  program.title
                    ? buildWhatsAppUrl(
                        `Hello The Hacker Smith, I reviewed the ${program.title} brochure and would like cohort details and next steps.`
                      )
                    : generalWhatsAppUrl()
                }
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary min-h-[40px] px-4 py-2 text-xs"
              >
                <MessageCircle className="h-3.5 w-3.5 text-guild-teal" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="btn-secondary min-h-[40px] px-4 py-2 text-xs"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Email Admissions
              </a>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
