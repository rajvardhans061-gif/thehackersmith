import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, Video } from "lucide-react";

import { getProgramBySlug, programs } from "@/data/programs";
import { formatProgramPrice } from "@/lib/commercial-config";

type ProgramPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return programs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProgramPageProps) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);

  if (!program) {
    return { title: "Program Not Found | The Hacker Smith" };
  }

  return {
    title: `${program.title} | The Hacker Smith`,
    description: program.shortDescription,
  };
}

export default async function ProgramPage({ params }: ProgramPageProps) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);

  if (!program) notFound();

  const Icon = program.icon;

  return (
    <main className="min-h-screen bg-base">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="shell relative py-16 md:py-24">
          <Link
            href="/programs"
            className="mb-9 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-[#D59B3D]"
          >
            <ArrowLeft size={16} /> Back to Programs
          </Link>

          <div className="max-w-4xl">
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#D59B3D]/30 bg-[#D59B3D]/10 text-[#D59B3D]">
                <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-xs text-[#D59B3D]">
                  {program.domain}
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  {program.pathway} <span aria-hidden="true">·</span> {program.duration}
                </p>
              </div>
            </div>

            <h1 className="text-4xl font-medium tracking-[-0.03em] text-white md:text-6xl">
              {program.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300 md:text-xl">
              {program.shortDescription}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {program.availability === "Pilot enrollment" ? (
                <Link
                  href={`/enroll?program=${program.slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D59B3D] px-6 py-3.5 text-sm font-medium text-[#17120b] transition-colors hover:bg-[#EDBC65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D]"
                >
                  Request Pilot Details
                  <ArrowRight size={17} />
                </Link>
              ) : (
                <span className="inline-flex items-center justify-center rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-slate-300">
                  This pathway is in development
                </span>
              )}
              <span className="inline-flex items-center justify-center rounded-lg border border-white/15 px-5 py-3 text-sm font-medium tabular-nums text-slate-300">
                {formatProgramPrice(program.priceUsd)} USD
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-8 lg:grid-cols-[1.5fr_0.8fr]">
          <div className="space-y-8">
            <section className="rounded-2xl border border-white/10 bg-[#161A22] p-6 md:p-8">
              <p className="section-label mb-4">Program overview</p>
              <h2 className="mb-4 text-2xl font-medium text-white md:text-3xl">
                Practical Technology Education
              </h2>
              <p className="text-base leading-8 text-slate-300">
                {program.fullDescription}
              </p>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#161A22] p-6 md:p-8">
              <p className="section-label mb-5">Curriculum and modules</p>
              <div className="grid gap-4 sm:grid-cols-2">
                {program.modules.map((module, index) => (
                  <article
                    key={module.title}
                    className="rounded-xl border border-white/10 bg-[#11141C] p-5"
                  >
                    <p className="font-mono text-xs text-[#D59B3D]">
                      Module {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 font-semibold text-white">
                      {module.title}
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {module.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2 text-sm leading-6 text-slate-400">
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#A3A9B8]" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#161A22] p-6 md:p-8">
              <p className="section-label mb-5">Learning outcomes</p>
              <ul className="space-y-3">
                {program.learningOutcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3 text-sm leading-7 text-slate-300">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#A3A9B8]" />
                    {outcome}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#161A22] p-6 md:p-8">
              <p className="section-label mb-5">Practical learning</p>
              <ul className="space-y-3">
                {program.practicalActivities.map((activity) => (
                  <li key={activity} className="flex items-start gap-3 text-sm leading-7 text-slate-300">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#A3A9B8]" />
                    {activity}
                  </li>
                ))}
              </ul>
              <h3 className="mt-7 font-medium text-white">Projects and assessment</h3>
              <ul className="mt-3 space-y-2">
                {program.projects.map((project) => (
                  <li key={project} className="flex items-start gap-3 text-sm leading-6 text-slate-400">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#A3A9B8]" />
                    {project}
                  </li>
                ))}
              </ul>
            </section>

            {program.careerSupport && program.availability === "Pilot enrollment" && (
              <section className="rounded-2xl border border-cyan-400/25 bg-[#06131d] p-6 md:p-8">
                <p className="section-label mb-2">Career preparation</p>
                <h2 className="text-2xl font-bold text-white md:text-3xl">
                  Dedicated Career Support
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                  Practical guidance to help you prepare your application materials, communicate your skills, and approach a job search.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {program.careerSupport.map((service) => (
                    <div key={service.title} className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                      <h3 className="font-semibold text-cyan-100">{service.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-400">{service.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="rounded-2xl border border-white/10 bg-[#161A22] p-6 md:p-7">
              <p className="font-mono text-xs text-[#D59B3D]">
                Program format
              </p>
              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                  <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-[#A3A9B8]" />
                  {program.duration}
                </div>
                <div className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                  <Video className="mt-0.5 h-4 w-4 shrink-0 text-[#A3A9B8]" />
                  {program.deliveryFormat.mode}; {program.deliveryFormat.schedule}. {program.deliveryFormat.approach}
                </div>
              </div>
              <div className="my-6 h-px bg-white/[0.08]" />
              <p className="text-sm font-medium tabular-nums text-white">
                {formatProgramPrice(program.priceUsd)} USD
              </p>
              {program.availability === "Pilot enrollment" ? (
                <Link
                  href={`/enroll?program=${program.slug}`}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#D59B3D] px-5 py-3 font-medium text-[#17120b] transition-colors hover:bg-[#EDBC65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D]"
                >
                  Request Pilot Details
                  <ArrowRight size={17} />
                </Link>
              ) : (
                <p className="mt-6 text-sm leading-6 text-slate-400">This curriculum is a planned outline. Enrollment is not open.</p>
              )}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
