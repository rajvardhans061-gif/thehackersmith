import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, FileDown } from "lucide-react";

import { programs, type Program } from "@/data/programs";
import { PricingCardBox } from "@/components/PricingDisplay";
import ProgramComparison from "@/components/ProgramComparison";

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

export function ProgramCard({
  program,
  priority = false,
}: {
  program: Program;
  priority?: boolean;
}) {
  const media = programImagery[program.slug];

  return (
    <article className="card card-hover flex h-full flex-col overflow-hidden">
      {/* Bespoke Documentary Frame */}
      {media && (
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-guild-rule bg-guild-sand">
          <Image
            src={media.src}
            alt={media.alt}
            fill
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-guild-teal">
          {program.domain} · {program.durationWeeksLabel}
        </p>

        <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-guild-ink md:text-[1.4rem]">
          {program.title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-guild-slate">
          {program.shortDescription}
        </p>

        <p className="mt-3 border-l-2 border-guild-teal pl-3 text-xs leading-5 text-guild-ink">
          <span className="font-mono uppercase tracking-[0.08em] text-guild-muted">
            Target roles:{" "}
          </span>
          {program.targetRoles.slice(0, 2).join(" · ")}
        </p>

        {/* Key capabilities */}
        <ul className="mt-5 space-y-2.5 border-t border-guild-rule pt-5">
          {program.skillHighlights.map((skill) => (
            <li
              key={skill}
              className="flex items-start gap-2.5 text-sm leading-6 text-guild-slate"
            >
              <CheckCircle2
                className="mt-1 h-4 w-4 shrink-0 text-guild-teal"
                aria-hidden="true"
              />
              <span>{skill}</span>
            </li>
          ))}
        </ul>

        {/* Country-aware pricing & Brochure status */}
        <div className="mt-auto">
          <PricingCardBox />

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <Link
              href={`/programs/${program.slug}`}
              className="btn-secondary flex-1 px-4 py-2.5 text-xs sm:text-sm"
            >
              <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Syllabus</span>
            </Link>
            <Link
              href={`/enroll?program=${program.slug}`}
              className="btn-primary flex-1 px-4 py-2.5 text-xs sm:text-sm"
            >
              <span>Enroll Now</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-3 border-t border-guild-rule pt-3 text-xs">
            {program.brochure.status === "available" ? (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={program.brochure.pdfUrl}
                  download={program.brochure.fileName}
                  className="inline-flex items-center gap-1.5 font-semibold text-guild-cobalt underline underline-offset-4 hover:text-guild-cobalt-hover"
                >
                  <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Download Brochure (PDF)</span>
                </a>
                <Link
                  href={program.brochure.viewUrl}
                  className="font-mono text-[11px] uppercase tracking-[0.08em] text-guild-slate hover:text-guild-ink"
                >
                  Print view →
                </Link>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[11px] text-guild-slate">
                  PDF brochure pending · Live syllabus ready
                </p>
                <Link
                  href={`/enroll?program=${program.slug}&intent=consultation`}
                  className="font-mono text-[11px] uppercase tracking-[0.08em] text-guild-cobalt hover:underline"
                >
                  Walkthrough →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProgramsSection() {
  return (
    <section id="programs" className="section bg-guild-ivory">
      <div className="shell">
        <div className="grid gap-6 border-b border-guild-rule pb-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="section-label">Flagship Bootcamps</p>
            <h2 className="heading-lg mt-3">
              Three focused career tracks. One structured six-month system.
            </h2>
          </div>
          <p className="body-text lg:pb-1">
            Compare our live online bootcamps side by side. Each track combines
            instructor-led weekend sessions, structured lab practice, portfolio
            deliverables, and interview defense under one transparent tuition rate.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {programs.map((program) => (
            <ProgramCard key={program.slug} program={program} />
          ))}
        </div>

        <ProgramComparison />
      </div>
    </section>
  );
}
