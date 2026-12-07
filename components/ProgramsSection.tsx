import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock3 } from "lucide-react";

import { programs, type Program } from "@/data/programs";
import { pricing, usd } from "@/data/site-config";

export function ProgramCard({ program }: { program: Program }) {
  const Icon = program.icon;

  return (
    <article className="card card-hover flex h-full flex-col p-6 md:p-7">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-cyanx">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <span className="chip !border-cyanx/30 !bg-cyanx/[0.08] !text-cyanx">
          <Clock3 className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
          6 Months
        </span>
      </div>

      <h3 className="mt-5 text-xl font-semibold leading-7 text-ink md:text-[1.35rem]">
        {program.title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-mist">{program.shortDescription}</p>

      {/* Skills */}
      <ul className="mt-5 space-y-2.5">
        {program.skillHighlights.map((skill) => (
          <li key={skill} className="flex items-start gap-2.5 text-sm leading-6 text-mist">
            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyanx" aria-hidden="true" />
            {skill}
          </li>
        ))}
      </ul>

      {/* Pricing — identical for every program */}
      <div className="mt-6 rounded-xl border border-line bg-surface p-4">
        <div className="flex items-baseline gap-3">
          <p className="price-intro">{usd(pricing.introductoryPriceUsd)}</p>
          <p className="price-strike">{usd(pricing.regularPriceUsd)}</p>
          <span className="rounded-md bg-cyanx px-2 py-0.5 text-[11px] font-bold text-slate-950">
            SAVE {usd(pricing.savingsUsd)}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-muted">
          Introductory price · USD · Payment details confirmed before enrollment
        </p>
      </div>

      {/* CTAs */}
      <div className="mt-6 flex flex-col gap-2.5 pt-1 sm:flex-row">
        <Link
          href={`/programs/${program.slug}`}
          className="btn-secondary flex-1 !py-3"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          View Curriculum
        </Link>
        <Link
          href={`/enroll?program=${program.slug}`}
          className="btn-primary flex-1 !py-3"
        >
          Enroll Now
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default function ProgramsSection() {
  return (
    <section id="programs" className="section">
      <div className="shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-label">Flagship Programs</p>
          <h2 className="heading-lg mt-4">
            Three career paths. One structured six-month system.
          </h2>
          <p className="body-text mt-4">
            Choose the track that matches your goal. Every program includes
            hands-on labs, guided projects, a capstone, and career preparation —
            at the same introductory price.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {programs.map((program) => (
            <ProgramCard key={program.slug} program={program} />
          ))}
        </div>
      </div>
    </section>
  );
}
