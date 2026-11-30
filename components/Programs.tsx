import Link from "next/link";

import { programs, pilotProgram } from "@/data/programs";
import ProgramCard from "@/components/ProgramCard";

const additionalFoundationPrograms = programs.filter(
  (program) =>
    program.pathway === "Foundation" && program.slug !== pilotProgram?.slug
);

export default function Programs() {
  return (
    <section id="programs" className="section border-y border-white/[0.08] bg-[#11141C]">
      <div className="shell">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow">A focused first step</p>
          <h2 className="mt-5 text-3xl font-medium tracking-[-0.02em] text-[#F4F7FA] sm:text-5xl">
            One thoughtful program, built for a real start
          </h2>
          <p className="mt-4 text-[16px] leading-7 text-[#A9BAC8]">
            We are validating one focused, beginner-friendly program before expanding our catalog.
          </p>
        </div>

        {pilotProgram && <div className="mx-auto max-w-xl"><ProgramCard program={pilotProgram} /></div>}

        <div className="mx-auto mt-12 max-w-5xl border-t border-white/10 pt-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#D59B3D]">More starting points</p>
            <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-white">Other foundation pathways</h3>
            <p className="mt-3 text-sm leading-6 text-[#A9BAC8]">These pathway outlines are in development. You can review what each one is designed to cover.</p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {additionalFoundationPrograms.map((program) => {
              const Icon = program.icon;

              return (
                <article key={program.slug} className="flex h-full flex-col rounded-xl border border-white/10 bg-[#161A22] p-6 transition-colors hover:border-[#D59B3D]/40">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D59B3D]/10 text-[#D59B3D]">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-[#A3A9B8]">In development</span>
                  </div>
                  <p className="mt-6 font-mono text-xs text-[#D59B3D]">{program.domain}</p>
                  <h4 className="mt-2 text-xl font-medium text-white">{program.title}</h4>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{program.shortDescription}</p>
                  <Link href={`/programs/${program.slug}`} className="mt-6 inline-flex items-center self-start border-b border-[#D59B3D]/60 pb-1 text-sm font-medium text-[#D59B3D] transition-colors hover:text-[#EDBC65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D]">
                    View pathway outline
                  </Link>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-xl border border-white/10 bg-[#161A22] p-6 text-center">
          <h3 className="text-xl font-medium tracking-[-0.02em] text-[#F4F7FA]">More pathways are in development</h3>
          <p className="mt-3 text-sm leading-6 text-[#A9BAC8]">
            Cybersecurity, Data Science &amp; AI, and extended career pathways are being developed. They are not open for enrollment yet.
          </p>
          <p className="mt-3 font-mono text-xs text-[#D59B3D]">{programs.filter((program) => program.availability === "In development").length} planned pathways</p>
        </div>

        <div className="mt-10 text-center">
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/enroll"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#D59B3D] px-6 py-3 font-medium text-[#17120b] transition-colors hover:bg-[#EDBC65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D14]"
            >
              Request Pilot Details
            </Link>
            <Link
              href="/programs"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/15 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D14]"
            >
              Explore all program profiles
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
