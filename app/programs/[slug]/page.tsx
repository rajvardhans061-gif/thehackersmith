import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  FlaskConical,
  GraduationCap,
  LayoutList,
  MonitorCheck,
  Presentation,
  Rocket,
  Trophy,
  UserCheck,
  Video,
  Wrench,
} from "lucide-react";

import { getProgramBySlug, programs } from "@/data/programs";
import { pricing, promoConfig, siteConfig, usd, valueStack } from "@/data/site-config";

type ProgramPageProps = {
  params: Promise<{ slug: string }>;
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
    openGraph: {
      title: program.seoTitle,
      description: program.seoDescription,
      type: "website",
    },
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
    <h2 className="flex items-center gap-3 text-2xl font-semibold text-ink">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand/30 bg-brand/10 text-cyanx">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      {children}
    </h2>
  );
}

export default async function ProgramPage({ params }: ProgramPageProps) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);

  if (!program) notFound();

  const Icon = program.icon;
  const otherPrograms = programs.filter((item) => item.slug !== program.slug);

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
    offers: {
      "@type": "Offer",
      price: program.introductoryPriceUsd,
      priceCurrency: pricing.currency,
      availability: "https://schema.org/InStock",
      url: `${siteConfig.url}/programs/${program.slug}`,
    },
  };

  return (
    <main>
      {/* 1. Hero */}
      <section className="relative isolate overflow-hidden border-b border-line pb-16 pt-14 sm:pt-16 lg:pb-20">
        <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="bg-grid-faint pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="shell relative">
          <Link
            href="/programs"
            className="mb-8 inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-cyanx"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Programs
          </Link>

          <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="chip !border-cyanx/30 !bg-cyanx/[0.08] !text-cyanx">
                  <Clock3 className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  {program.duration}
                </span>
                <span className="chip">{program.domain}</span>
                <span className="chip">{program.availability}</span>
              </div>

              <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
                {program.title}
              </h1>
              <p className="mt-3 text-lg font-medium text-cyanx">{program.tagline}</p>
              <p className="body-text mt-4 max-w-2xl">{program.shortDescription}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={`/enroll?program=${program.slug}`} className="btn-primary">
                  Enroll Now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/enroll?intent=consultation" className="btn-secondary">
                  Book a Free Consultation
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mist">
                {program.skillHighlights.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-cyanx before:content-['']"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Pricing card */}
            <div className="card p-7 lg:sticky lg:top-24">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyanx">
                Program Pricing
              </p>
              <div className="mt-4 flex items-baseline gap-3">
                <p className="text-4xl font-bold tabular-nums text-white">
                  {usd(pricing.introductoryPriceUsd)}
                </p>
                <p className="price-strike">{usd(pricing.regularPriceUsd)}</p>
              </div>
              <p className="mt-2 rounded-lg border border-cyanx/25 bg-cyanx/[0.07] px-3 py-2 text-sm font-medium text-[#BFEFF8]">
                Save {usd(pricing.savingsUsd)} with introductory pricing
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                {valueStack.slice(0, 5).map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-mist">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyanx" aria-hidden="true" />
                    {item}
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
              <p className="mt-3 text-center text-xs leading-5 text-muted">
                Payment details are confirmed before enrollment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Program overview + 3. Who should enroll + 4. Prerequisites */}
      <section className="section">
        <div className="shell grid gap-6 lg:grid-cols-2">
          <div className="card p-7 lg:col-span-2">
            <SectionHeading icon="outcomes">Program Overview</SectionHeading>
            <p className="body-text mt-5">{program.fullDescription}</p>
          </div>

          <div className="card p-7">
            <SectionHeading icon="who">Who Should Enroll</SectionHeading>
            <ul className="mt-5 space-y-3">
              {program.whoShouldEnroll.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-mist">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyanx" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-7">
            <SectionHeading icon="prerequisites">Prerequisites</SectionHeading>
            <ul className="mt-5 space-y-3">
              {program.prerequisites.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-mist">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyanx" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-7 lg:col-span-2">
            <SectionHeading icon="outcomes">Learning Outcomes</SectionHeading>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {program.learningOutcomes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-mist">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyanx" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Complete six-month curriculum */}
      <section className="section border-t border-line bg-surface">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label">Complete Curriculum</p>
            <h2 className="heading-lg mt-4">Six months, six phases, one clear path.</h2>
            <p className="body-text mt-4">{program.tagline}</p>
          </div>

          <div className="mt-12 space-y-5">
            {program.months.map((month, index) => (
              <article key={month.month} className="card p-6 md:p-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-lg border border-cyanx/30 bg-cyanx/[0.08] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-cyanx">
                    {month.month}
                  </span>
                  <h3 className="text-lg font-semibold text-ink">{month.title}</h3>
                  <span className="chip ml-auto hidden sm:inline-flex">Phase {index + 1} of 6</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-mist">{month.focus}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {month.topics.map((topic) => (
                    <span key={topic} className="chip !normal-case">
                      {topic}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Tools + 8. Hands-on projects */}
      <section className="section">
        <div className="shell grid gap-6 lg:grid-cols-2">
          <div className="card p-7">
            <SectionHeading icon="tools">Tools & Technologies</SectionHeading>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {program.tools.map((tool) => (
                <span key={tool} className="chip !border-brand/30 !bg-brand/10 !text-[13px] !text-[#BFD2FF]">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="card p-7">
            <SectionHeading icon="projects">Hands-On Projects</SectionHeading>
            <ul className="mt-5 space-y-3">
              {program.handsOnProjects.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-mist">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyanx" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. Capstone */}
      <section className="section border-t border-line bg-surface">
        <div className="shell">
          <div className="card relative overflow-hidden p-8 md:p-10">
            <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <p className="section-label">Capstone Project</p>
              <h2 className="mt-4 flex items-center gap-3 text-2xl font-semibold text-ink md:text-3xl">
                <Trophy className="h-8 w-8 text-cyanx" aria-hidden="true" />
                {program.capstone.title}
              </h2>
              <p className="body-text mt-5 max-w-3xl">{program.capstone.description}</p>
              <p className="mt-5 flex items-center gap-2 text-sm text-mist">
                <Presentation className="h-4 w-4 text-cyanx" aria-hidden="true" />
                Presented in Month 6 and added to your professional portfolio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Learning experience */}
      <section className="section">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="card p-7">
              <SectionHeading icon="experience">Learning Experience</SectionHeading>
              <div className="mt-5 space-y-4 text-sm leading-6 text-mist">
                <p className="flex items-start gap-3">
                  <Video className="mt-1 h-4 w-4 shrink-0 text-cyanx" aria-hidden="true" />
                  {program.deliveryFormat.mode}
                </p>
                <p className="flex items-start gap-3">
                  <Clock3 className="mt-1 h-4 w-4 shrink-0 text-cyanx" aria-hidden="true" />
                  {program.deliveryFormat.schedule}
                </p>
                <p className="flex items-start gap-3">
                  <MonitorCheck className="mt-1 h-4 w-4 shrink-0 text-cyanx" aria-hidden="true" />
                  {program.deliveryFormat.approach}
                </p>
              </div>
            </div>

            <div className="card p-7 lg:col-span-2">
              <h2 className="text-xl font-semibold text-ink">Career Preparation Included</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {program.careerSupport.map((service) => (
                  <div key={service.title} className="rounded-xl border border-line bg-surface p-5">
                    <h3 className="text-sm font-semibold text-ink">{service.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-mist">{service.description}</p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs leading-5 text-muted">
                We provide preparation and guidance only — we never promise job
                placement or employment outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Pricing section */}
      <section className="section border-t border-line bg-surface">
        <div className="shell mx-auto max-w-3xl text-center">
          <p className="section-label">Enrollment</p>
          <h2 className="heading-lg mt-4">
            One simple price. Everything included.
          </h2>
          <div className="card mt-10 p-8 md:p-10">
            <div className="flex flex-wrap items-baseline justify-center gap-4">
              <p className="text-5xl font-bold tabular-nums text-white">
                {usd(pricing.introductoryPriceUsd)}
              </p>
              <p className="price-strike !text-lg">{usd(pricing.regularPriceUsd)}</p>
              <span className="rounded-lg bg-cyanx px-3 py-1.5 text-sm font-bold text-slate-950">
                SAVE {usd(pricing.savingsUsd)}
              </span>
            </div>
            <p className="mt-3 text-sm text-mist">
              {program.duration} program · USD · {promoConfig.nextCohortLabel}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href={`/enroll?program=${program.slug}`} className="btn-primary">
                Enroll Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/enroll?intent=consultation" className="btn-secondary">
                Book a Free Consultation
              </Link>
            </div>
            <p className="mt-6 text-xs leading-5 text-muted">
              Questions first? Email {siteConfig.contactEmail} — we will confirm
              all terms, including the refund policy, in writing before any payment.
            </p>
          </div>
        </div>
      </section>

      {/* 12. FAQ (short, program-relevant) */}
      <section className="section">
        <div className="shell mx-auto max-w-4xl">
          <div className="text-center">
            <p className="section-label">Program FAQ</p>
            <h2 className="heading-lg mt-4">Quick answers about {program.title}</h2>
          </div>
          <div className="mt-10 divide-y divide-line rounded-2xl border border-line bg-panel px-5 sm:px-7">
            {[
              {
                question: "Is this program suitable for beginners?",
                answer:
                  "Yes. Month 1 builds the foundations the program depends on, and prerequisites are listed above — no prior experience in this field is required.",
              },
              {
                question: "How is the program delivered?",
                answer: `${program.deliveryFormat.mode}; ${program.deliveryFormat.schedule}. ${program.deliveryFormat.approach}`,
              },
              {
                question: "What does the capstone involve?",
                answer: program.capstone.description,
              },
              {
                question: "How much does the program cost?",
                answer: `The regular price is ${usd(pricing.regularPriceUsd)}. The current introductory price is ${usd(pricing.introductoryPriceUsd)} — a saving of ${usd(pricing.savingsUsd)}. All three flagship programs share the same price.`,
              },
              {
                question: "Do you guarantee a job after the program?",
                answer:
                  "No. We provide practical skills, projects, and career preparation — but we never promise job placement or employment outcomes, and we believe any provider that does should be treated with caution.",
              },
            ].map(({ question, answer }) => (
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
                <p className="mt-3 text-sm leading-7 text-mist">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Enrollment CTA */}
      <section className="section border-t border-line bg-surface">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label">Ready to Start?</p>
            <h2 className="heading-lg mt-4">
              Six months from now, you could have the skills — and the proof.
            </h2>
            <p className="body-text mt-4">
              Enroll in {program.title} today, or book a free consultation to
              talk through your goals first.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href={`/enroll?program=${program.slug}`} className="btn-primary">
                <Rocket className="h-4 w-4" aria-hidden="true" />
                Enroll Now — {usd(pricing.introductoryPriceUsd)}
              </Link>
              <Link href="/enroll?intent=consultation" className="btn-secondary">
                Book a Free Consultation
              </Link>
            </div>
          </div>

          {/* Internal linking */}
          <div className="mx-auto mt-14 max-w-3xl">
            <p className="text-center font-mono text-xs uppercase tracking-[0.18em] text-muted">
              Explore other flagship programs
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
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brand/30 bg-brand/10 text-cyanx">
                      <OtherIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-ink">{other.title}</p>
                      <p className="mt-0.5 text-xs text-muted">
                        6 Months · {usd(pricing.introductoryPriceUsd)}
                      </p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-cyanx transition-transform group-hover:translate-x-1"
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
    </main>
  );
}
