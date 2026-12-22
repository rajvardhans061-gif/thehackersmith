import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Compass,
  FileDown,
  FlaskConical,
  GraduationCap,
  LayoutList,
  MonitorCheck,
  Presentation,
  Printer,
  Rocket,
  ShieldAlert,
  Trophy,
  UserCheck,
  Video,
  Wrench,
} from "lucide-react";

import { countryPricingConfig } from "@/data/countries";
import { getProgramBySlug, programs } from "@/data/programs";
import { promoConfig, siteConfig, valueStack } from "@/data/site-config";
import CurriculumExplorer from "@/components/CurriculumExplorer";
import WhatsAppCta from "@/components/WhatsAppCta";
import {
  EnrollCtaLabel,
  PricingBigBlock,
  PricingDetailBlock,
  PricingFaqAnswer,
  PriceAfterDuration,
} from "@/components/PricingDisplay";

type ProgramPageProps = {
  params: Promise<{ slug: string }>;
};

const programImagery: Record<string, { src: string; alt: string }> = {
  "soc-analyst": {
    src: "/images/editorial/soc-workstation.jpg",
    alt: "Security operations analyst reviewing system logs and network traffic graphs",
  },
  "ethical-hacking": {
    src: "/images/editorial/ethical-hacking-lab.jpg",
    alt: "Penetration testing workspace with Linux terminal and hand-drawn network diagram",
  },
  "data-science-ai": {
    src: "/images/editorial/data-science-studio.jpg",
    alt: "Data scientist workstation with statistical scatter plots and Python notebooks",
  },
};

export function generateStaticParams() {
  return programs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProgramPageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);

  if (!program) {
    return { title: "Program Not Found" };
  }

  return {
    title: program.seoTitle,
    description: program.seoDescription,
    alternates: { canonical: `/programs/${program.slug}` },
  };
}

const sectionIcons = {
  who: UserCheck,
  prerequisites: LayoutList,
  outcomes: GraduationCap,
  tools: Wrench,
  projects: FlaskConical,
  capstone: Trophy,
  experience: MonitorCheck,
  distinctions: Compass,
  assessments: ClipboardCheck,
  roles: BriefcaseBusiness,
  disclaimer: ShieldAlert,
};

function SectionHeading({
  icon,
  children,
}: {
  icon: keyof typeof sectionIcons;
  children: React.ReactNode;
}) {
  const Icon = sectionIcons[icon];
  return (
    <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-guild-ink">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-guild-rule bg-guild-ivory text-guild-teal">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span>{children}</span>
    </h2>
  );
}

export default async function ProgramPage({ params }: ProgramPageProps) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);

  if (!program) notFound();

  const otherPrograms = programs.filter((item) => item.slug !== program.slug);
  const media = programImagery[program.slug];

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: program.title,
    description: program.seoDescription,
    provider: {
      "@type": "EducationalOrganization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    timeRequired: "P6M",
    offers: (["US", "GB", "IN"] as const).map((code) => ({
      "@type": "Offer",
      name: `Current Batch Offer (${countryPricingConfig[code].marketLabel})`,
      price: countryPricingConfig[code].introductoryPrice,
      priceCurrency: countryPricingConfig[code].currency,
      availability: "https://schema.org/InStock",
      url: `${siteConfig.url}/programs/${program.slug}`,
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Programs", item: `${siteConfig.url}/programs` },
      {
        "@type": "ListItem",
        position: 3,
        name: program.title,
        item: `${siteConfig.url}/programs/${program.slug}`,
      },
    ],
  };

  const faqItems = [
    {
      question: "Is this program suitable for beginners?",
      answer:
        "Yes. Month 1 covers the IT, networking, operating systems, or Python foundations required, and prerequisites are listed transparently above.",
    },
    {
      question: "How is the weekly schedule structured?",
      answer: `${program.deliveryFormat.mode}; ${program.deliveryFormat.weeklyCommitment}. ${program.deliveryFormat.approach}`,
    },
    {
      question: "What does the capstone and final interview defense involve?",
      answer: program.capstone.description,
    },
    {
      question: "How much does tuition cost across USA, UK, and India?",
      answer:
        "Current Batch Offer tuition is $999 in the USA (regular $1,499), £999 in the UK (regular £1,499), and ₹39,999 in India (regular ₹49,999) for the complete 6-month bootcamp.",
    },
    {
      question: "Are external certification exams or paid cloud subscriptions included?",
      answer: program.labAccessNote,
    },
    {
      question: "Do you guarantee job placement?",
      answer: siteConfig.disclaimers.outcomeNotice,
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <main>
      {/* 1. Hero — Deep Ink Masthead */}
      <section className="border-b border-guild-rule-dark bg-guild-ink pb-16 pt-10 text-guild-ivory sm:pt-14 lg:pb-20">
        <div className="shell">
          <Link
            href="/programs"
            className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-guild-ivory/75 transition-colors hover:text-guild-teal-bright"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Bootcamps
          </Link>

          <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="inline-flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-guild-teal-bright">
                <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {program.domain} · {program.durationWeeksLabel} · {program.availability}
                </span>
              </p>

              <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.06] tracking-[-0.025em] text-guild-ivory sm:text-5xl">
                {program.title}
              </h1>
              <p className="mt-3 text-lg font-medium text-guild-teal-bright">
                {program.tagline}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-7 text-guild-ivory/80">
                {program.shortDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href={`/enroll?program=${program.slug}`} className="btn-primary">
                  Enroll Now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <WhatsAppCta
                  label="Ask on WhatsApp"
                  className="btn-secondary-dark"
                  programTitle={program.title}
                />
                {program.brochure.status === "available" && (
                  <a
                    href={program.brochure.pdfUrl}
                    download={program.brochure.fileName}
                    className="btn-secondary-dark"
                  >
                    <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Download Syllabus PDF
                  </a>
                )}
              </div>

              <div className="mt-8 grid gap-x-6 gap-y-2.5 border-t border-guild-rule-dark pt-6 text-sm text-guild-ivory/85 sm:grid-cols-2">
                {program.skillHighlights.map((skill) => (
                  <span key={skill} className="inline-flex items-start gap-2">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-guild-teal-bright"
                      aria-hidden="true"
                    />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Sticky Tuition Card (Dark Ink Ledger) */}
            <aside className="rounded-2xl border border-guild-rule-dark bg-guild-ivory/[0.04] p-7 lg:sticky lg:top-24">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-guild-teal-bright">
                Program Tuition
              </p>
              <PricingDetailBlock tone="dark" />
              <ul className="mt-5 space-y-2.5 border-t border-guild-rule-dark pt-5">
                {valueStack.slice(0, 5).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-6 text-guild-ivory/80"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-guild-teal-bright"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/enroll?program=${program.slug}`}
                className="btn-primary mt-6 w-full"
              >
                Enroll Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {program.brochure.status === "available" ? (
                <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                  <a
                    href={program.brochure.pdfUrl}
                    download={program.brochure.fileName}
                    className="inline-flex items-center gap-1.5 font-medium text-guild-teal-bright hover:underline"
                  >
                    <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download PDF Brochure</span>
                  </a>
                  <Link
                    href={program.brochure.viewUrl}
                    className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.06em] text-guild-ivory/75 hover:text-guild-ivory"
                  >
                    <Printer className="h-3 w-3" aria-hidden="true" />
                    <span>Print View</span>
                  </Link>
                </div>
              ) : (
                <p className="mt-3 text-center text-xs leading-5 text-guild-ivory/65">
                  Updated PDF brochure pending · Full syllabus published below
                </p>
              )}
              <p className="mt-3 border-t border-guild-rule-dark pt-3 text-center text-xs leading-5 text-guild-ivory/65">
                USA $999 · UK £999 · India ₹39,999 · Terms confirmed in writing prior to payment.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Snapshot Metrics & Practitioner Distinctions */}
      <section className="section bg-guild-ivory">
        <div className="shell grid gap-6 lg:grid-cols-2">
          <div className="card overflow-hidden p-7 lg:col-span-2">
            <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.65fr]">
              <div>
                <SectionHeading icon="outcomes">Program Overview &amp; Commitment</SectionHeading>
                <p className="body-text mt-5">{program.fullDescription}</p>

                <dl className="mt-6 grid gap-4 border-t border-guild-rule pt-5 sm:grid-cols-4">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-guild-slate">
                      Duration
                    </dt>
                    <dd className="mt-1 font-mono text-base font-semibold tabular-nums text-guild-ink">
                      {program.durationWeeksLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-guild-slate">
                      Learning Split
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-guild-ink">
                      {program.deliveryFormat.practicalRatio}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-guild-slate">
                      Portfolio Proof
                    </dt>
                    <dd className="mt-1 font-mono text-base font-semibold tabular-nums text-guild-ink">
                      {program.portfolioProjects.length} Projects
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-guild-slate">
                      Instructor / Self Study
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-guild-ink">
                      {program.deliveryFormat.instructorHours
                        ? `${program.deliveryFormat.instructorHours} + ${program.deliveryFormat.independentHours}`
                        : program.deliveryFormat.weeklyCommitment}
                    </dd>
                  </div>
                </dl>
              </div>
              {media && (
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-guild-rule bg-guild-sand">
                  <Image
                    src={media.src}
                    alt={media.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Domain Distinctions Explainer */}
          <div className="card p-7 lg:col-span-2">
            <SectionHeading icon="distinctions">
              {program.domainDistinctionsTitle}
            </SectionHeading>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-guild-slate">
              {program.domainDistinctionsIntro}
            </p>
            <div
              className={`mt-6 grid gap-5 ${
                program.domainDistinctions.length === 4
                  ? "md:grid-cols-2 lg:grid-cols-4"
                  : "md:grid-cols-3"
              }`}
            >
              {program.domainDistinctions.map((item) => (
                <div
                  key={item.term}
                  className="rounded-xl border border-guild-rule bg-guild-ivory/75 p-5"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-guild-teal">
                    {item.roleInPractice}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-guild-ink">
                    {item.term}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-guild-slate">
                    {item.scopeAndOutput}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-7">
            <SectionHeading icon="who">Who Should Enroll</SectionHeading>
            <ul className="mt-5 space-y-3">
              {program.whoShouldEnroll.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-guild-slate"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-guild-teal"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-7">
            <SectionHeading icon="prerequisites">Prerequisites &amp; Expectations</SectionHeading>
            <ul className="mt-5 space-y-3">
              {program.prerequisites.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-guild-slate"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-guild-teal"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-7 lg:col-span-2">
            <SectionHeading icon="outcomes">
              What You Will Be Able to Demonstrate
            </SectionHeading>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {program.learningOutcomes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-guild-slate"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-guild-teal"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Complete 24-Week Interactive Curriculum */}
      <section className="section border-t border-guild-rule bg-guild-sand/55">
        <div className="shell">
          <div className="grid gap-6 border-b border-guild-rule pb-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="section-label">Complete Curriculum</p>
              <h2 className="heading-lg mt-3">
                Six months, week by week: topics, guided labs &amp; outputs.
              </h2>
            </div>
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <p className="body-text">{program.deliveryFormat.weeklyCommitment}</p>
              {program.brochure.status === "available" ? (
                <a
                  href={program.brochure.pdfUrl}
                  download={program.brochure.fileName}
                  className="btn-secondary"
                >
                  <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Download Full Syllabus PDF</span>
                </a>
              ) : (
                <p className="font-mono text-xs text-guild-slate">
                  {program.brochure.summary}
                </p>
              )}
            </div>
          </div>

          <CurriculumExplorer months={program.months} />
        </div>
      </section>

      {/* 4. 8 Portfolio Projects + Toolkit & Lab Note */}
      <section className="section border-t border-guild-rule bg-guild-ivory">
        <div className="shell space-y-8">
          <div className="card p-7">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <SectionHeading icon="projects">
                Practical Project Portfolio ({program.portfolioProjects.length} Projects)
              </SectionHeading>
              {program.projectReportStructure && (
                <p className="font-mono text-xs text-guild-slate">
                  Each report documents: {program.projectReportStructure.join(" · ")}
                </p>
              )}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {program.portfolioProjects.map((proj) => (
                <div
                  key={proj.number}
                  className="rounded-xl border border-guild-rule bg-guild-ivory/75 p-5"
                >
                  <p className="font-mono text-xs font-semibold tabular-nums text-guild-teal">
                    Project {proj.number}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-guild-ink">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-guild-slate">
                    {proj.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-7">
            <SectionHeading icon="tools">Tools, Platforms &amp; Methodologies</SectionHeading>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-guild-rule bg-guild-sand/50 font-mono text-[11px] uppercase tracking-[0.12em] text-guild-slate">
                    <th className="px-4 py-3">Area</th>
                    <th className="px-4 py-3">Tools / Technologies</th>
                    <th className="px-4 py-3">Purpose in Training</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-guild-rule">
                  {program.toolCategories.map((cat) => (
                    <tr key={cat.area}>
                      <td className="px-4 py-3 font-medium text-guild-ink">{cat.area}</td>
                      <td className="px-4 py-3 font-mono text-xs text-guild-cobalt">
                        {cat.tools}
                      </td>
                      <td className="px-4 py-3 text-guild-slate">{cat.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 rounded-lg border border-guild-rule bg-guild-sand/45 p-4 text-xs leading-5 text-guild-slate">
              <strong className="font-semibold text-guild-ink">Lab Access &amp; Tooling Note:</strong>{" "}
              {program.labAccessNote}
            </p>
          </div>
        </div>
      </section>

      {/* 5. Assessments + Baseline Check + Target Roles (Cybersecurity Tracks) */}
      {(program.assessments || program.baselineCheck) && (
        <section className="section border-t border-guild-rule bg-guild-sand/55">
          <div className="shell space-y-8">
            {program.assessments && (
              <div className="card p-7">
                <SectionHeading icon="assessments">
                  How Progress Is Measured
                </SectionHeading>
                <div className="mt-6 overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-guild-rule bg-guild-sand/50 font-mono text-[11px] uppercase tracking-[0.12em] text-guild-slate">
                        <th className="px-4 py-3">Assessment</th>
                        <th className="px-4 py-3">When</th>
                        <th className="px-4 py-3">What Is Reviewed</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-guild-rule">
                      {program.assessments.map((item) => (
                        <tr key={item.name}>
                          <td className="px-4 py-3 font-semibold text-guild-ink">
                            {item.name}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-guild-teal">
                            {item.timing}
                          </td>
                          <td className="px-4 py-3 text-guild-slate">{item.reviewed}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {program.progressIndicators && (
                  <div className="mt-6 border-t border-guild-rule pt-5">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-guild-teal">
                      Suggested Progress Readiness Checks
                    </p>
                    <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {program.progressIndicators.map((ind) => (
                        <li
                          key={ind}
                          className="flex items-start gap-2.5 text-sm leading-6 text-guild-slate"
                        >
                          <CheckCircle2
                            className="mt-1 h-4 w-4 shrink-0 text-guild-teal"
                            aria-hidden="true"
                          />
                          <span>{ind}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {program.baselineCheck && (
              <div className="card p-7">
                <SectionHeading icon="roles">
                  Target Entry-Level Roles &amp; Baseline Assessment ({program.baselineCheck.duration})
                </SectionHeading>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-guild-slate">
                  {program.baselineCheck.purpose}
                </p>

                <div className="mt-5 border-t border-guild-rule pt-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-guild-teal">
                    Target Entry-Level Job Titles
                  </p>
                  <p className="mt-2 text-sm font-medium leading-7 text-guild-ink">
                    {program.targetRoles.join(" · ")}
                  </p>
                </div>

                <div className="mt-6 overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-guild-rule bg-guild-sand/50 font-mono text-[11px] uppercase tracking-[0.12em] text-guild-slate">
                        <th className="w-[180px] px-4 py-3">Baseline Area</th>
                        <th className="px-4 py-3">Pre-Training Diagnostic Check</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-guild-rule">
                      {program.baselineCheck.areas.map((row) => (
                        <tr key={row.area}>
                          <td className="px-4 py-3 font-semibold text-guild-ink">
                            {row.area}
                          </td>
                          <td className="px-4 py-3 text-guild-slate">
                            {row.checkQuestion}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 6. Capstone & Technical Interview Defense */}
      <section className="section border-t border-guild-rule bg-guild-ivory">
        <div className="shell">
          <div className="overflow-hidden rounded-2xl border border-guild-rule-dark bg-guild-ink p-8 text-guild-ivory shadow-editorial-lg md:p-12">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-guild-teal-bright">
              Month 6 Capstone &amp; Technical Defense
            </p>
            <h2 className="mt-4 flex items-center gap-3 font-display text-2xl font-semibold text-guild-ivory md:text-3xl">
              <Trophy
                className="h-8 w-8 shrink-0 text-guild-teal-bright"
                aria-hidden="true"
              />
              <span>{program.capstone.title}</span>
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-7 text-guild-ivory/80">
              {program.capstone.description}
            </p>
            {program.capstone.interviewFramework && (
              <p className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-guild-teal-bright">
                Interview Explanation Structure:{" "}
                {program.capstone.interviewFramework.join(" → ")}
              </p>
            )}
            <p className="mt-6 flex items-center gap-2 font-mono text-xs tracking-[0.04em] text-guild-ivory/75">
              <Presentation
                className="h-4 w-4 shrink-0 text-guild-teal-bright"
                aria-hidden="true"
              />
              <span>
                {program.baselineCheck
                  ? "Presented in Week 24 with final examination & mock interview feedback."
                  : "Presented in Month 6 with capstone review & mock interview feedback."}
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* 7. Learning Experience, Career Preparation & Important Disclaimers */}
      <section className="section border-t border-guild-rule bg-guild-sand/55">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="card p-7">
              <SectionHeading icon="experience">Weekly Delivery Format</SectionHeading>
              <div className="mt-5 space-y-4 text-sm leading-6 text-guild-slate">
                <p className="flex items-start gap-3">
                  <Video className="mt-1 h-4 w-4 shrink-0 text-guild-teal" aria-hidden="true" />
                  <span>{program.deliveryFormat.mode}</span>
                </p>
                <p className="flex items-start gap-3">
                  <Clock3 className="mt-1 h-4 w-4 shrink-0 text-guild-teal" aria-hidden="true" />
                  <span>{program.deliveryFormat.weeklyCommitment}</span>
                </p>
                <p className="flex items-start gap-3">
                  <MonitorCheck
                    className="mt-1 h-4 w-4 shrink-0 text-guild-teal"
                    aria-hidden="true"
                  />
                  <span>{program.deliveryFormat.approach}</span>
                </p>
              </div>
            </div>

            <div className="card p-7 lg:col-span-2">
              <h2 className="font-display text-2xl font-semibold text-guild-ink">
                Career Preparation &amp; Expectations
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {program.careerSupport.map((service) => (
                  <div
                    key={service.title}
                    className="rounded-xl border border-guild-rule bg-guild-ivory/75 p-5"
                  >
                    <h3 className="text-sm font-semibold text-guild-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-guild-slate">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-5 rounded-lg border border-guild-rule bg-guild-sand/50 p-4 text-xs leading-5 text-guild-slate">
                <strong className="font-semibold text-guild-ink">Disclosure:</strong>{" "}
                {siteConfig.disclaimers.outcomeNotice}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Pricing section */}
      <section className="section border-t border-guild-rule bg-guild-ivory">
        <div className="shell mx-auto max-w-3xl text-center">
          <p className="section-label">Enrollment &amp; Tuition</p>
          <h2 className="heading-lg mt-3">
            Published tuition. External exam fees optional &amp; separate.
          </h2>
          <div className="card mt-10 p-8 md:p-10">
            <PricingBigBlock />
            <p className="mt-3 text-sm text-guild-slate">
              {program.durationWeeksLabel} · {promoConfig.nextCohortLabel}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href={`/enroll?program=${program.slug}`} className="btn-primary">
                Enroll Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/enroll?intent=consultation" className="btn-secondary">
                Book a Free Consultation
              </Link>
              <WhatsAppCta
                label="Ask on WhatsApp"
                className="btn-secondary"
                programTitle={program.title}
              />
              {program.brochure.status === "available" && (
                <a
                  href={program.brochure.pdfUrl}
                  download={program.brochure.fileName}
                  className="btn-secondary"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Brochure (PDF)</span>
                </a>
              )}
            </div>

            <ol className="mt-8 grid gap-4 border-t border-guild-rule pt-6 text-left sm:grid-cols-3">
              <li>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-guild-teal">
                  Step 01 · Free Inquiry
                </p>
                <p className="mt-1 text-xs leading-5 text-guild-slate">
                  Submit the short form or message WhatsApp. No card or payment is collected online.
                </p>
              </li>
              <li>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-guild-teal">
                  {program.baselineCheck
                    ? "Step 02 · Baseline Check"
                    : "Step 02 · Syllabus Walkthrough"}
                </p>
                <p className="mt-1 text-xs leading-5 text-guild-slate">
                  {program.baselineCheck
                    ? "Complete a 45–60 minute starting-point discussion to calibrate Months 1–2."
                    : "Walk through the 6-month roadmap, tooling requirements, and cohort timing."}
                </p>
              </li>
              <li>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-guild-teal">
                  Step 03 · Written Terms
                </p>
                <p className="mt-1 text-xs leading-5 text-guild-slate">
                  Receive batch dates, schedule, lab notes, and refund terms in writing before paying.
                </p>
              </li>
            </ol>

            <p className="mt-6 border-t border-guild-rule pt-5 text-xs leading-5 text-guild-slate">
              Fee schedule, cohort start date, lab access method, and refund terms
              are shared and confirmed in writing prior to payment. Questions?{" "}
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="font-medium text-guild-cobalt underline underline-offset-4"
              >
                {siteConfig.contactEmail}
              </a>{" "}
              or{" "}
              <a
                href={`mailto:${siteConfig.secondaryEmail}`}
                className="font-medium text-guild-cobalt underline underline-offset-4"
              >
                {siteConfig.secondaryEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="section border-t border-guild-rule bg-guild-sand/55">
        <div className="shell mx-auto max-w-4xl">
          <div className="text-center">
            <p className="section-label">Bootcamp FAQ</p>
            <h2 className="heading-lg mt-3">Quick answers about {program.title}</h2>
          </div>
          <div className="mt-10 divide-y divide-guild-rule rounded-xl border border-guild-rule bg-guild-vellum px-5 shadow-editorial sm:px-7">
            {faqItems.map(({ question, answer }) => (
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
                  {question === "How much does tuition cost across USA, UK, and India?" ? (
                    <PricingFaqAnswer />
                  ) : (
                    answer
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Final CTA + Explore Other Bootcamps */}
      <section className="section border-t border-guild-rule bg-guild-ivory">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label">Next Steps</p>
            <h2 className="heading-lg mt-3">
              Leave with documented skills—and the portfolio evidence to back them up.
            </h2>
            <p className="body-text mt-4">
              {program.baselineCheck
                ? `Start an enrollment inquiry for ${program.title}, or schedule a free 45–60 minute consultation to review your starting baseline.`
                : `Start an enrollment inquiry for ${program.title}, or schedule a free consultation to walk through the six-month syllabus and goals.`}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href={`/enroll?program=${program.slug}`} className="btn-primary">
                <Rocket className="h-4 w-4" aria-hidden="true" />
                <EnrollCtaLabel />
              </Link>
              <WhatsAppCta
                label="Ask on WhatsApp"
                className="btn-secondary"
                programTitle={program.title}
              />
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-3xl">
            <p className="text-center font-mono text-xs uppercase tracking-[0.16em] text-guild-slate">
              Explore other bootcamps
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {otherPrograms.map((other) => {
                const OtherIcon = other.icon;
                return (
                  <Link
                    key={other.slug}
                    href={`/programs/${other.slug}`}
                    className="card card-hover group flex items-center gap-4 p-5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-guild-rule bg-guild-ivory text-guild-teal">
                      <OtherIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="flex-1">
                      <p className="font-display text-base font-semibold text-guild-ink">
                        {other.title}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-guild-slate">
                        <PriceAfterDuration duration="6 Months" />
                      </p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-guild-cobalt transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </main>
  );
}
