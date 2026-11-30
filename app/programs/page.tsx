import Link from "next/link";
import { ArrowRight } from "lucide-react";

import ProgramCard from "@/components/ProgramCard";
import { pilotProgram, programs } from "@/data/programs";

export const metadata = {
  title: "Programs | The Hacker Smith",
  description:
    "Explore The Hacker Smith's first small-group Ethical Hacking Foundation pilot.",
};

export default function ProgramsPage() {
  return (
    <main className="min-h-screen bg-base text-ink">
      <section className="border-b border-white/10 pb-14 pt-32 sm:pb-16 md:pt-36">
        <div className="shell max-w-4xl text-center">
          <p className="mb-5 font-mono text-xs text-[#D59B3D]">Program profiles</p>
          <h1 className="text-4xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-6xl">
            Find the program that matches your starting point
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            We are validating a beginner-friendly Ethical Hacking Foundation
            program before expanding into additional subjects and pathways.
          </p>
        </div>
      </section>

      <section className="border-b border-white/10 py-12 md:py-16">
        <div className="shell">
          {pilotProgram && (
            <div className="mx-auto max-w-md">
              <ProgramCard program={pilotProgram} />
            </div>
          )}
          <div className="mt-16 border-t border-white/10 pt-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#D59B3D]">Planned pathways</p>
              <h2 className="mt-3 text-3xl font-medium tracking-[-0.02em] text-white">Explore the full learning map</h2>
              <p className="mt-3 text-base leading-7 text-slate-300">These outlines show the subjects and depth we plan to offer. Only Ethical Hacking Foundation is currently accepting enquiries.</p>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {programs.filter((program) => program.slug !== pilotProgram?.slug).map((program) => (
                <ProgramCard key={program.slug} program={program} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="shell">
          <div className="rounded-2xl border border-white/10 bg-[#161A22] px-6 py-10 text-center sm:px-10 sm:py-12">
            <p className="font-mono text-xs text-[#D59B3D]">
              Not sure where to start?
            </p>
            <h2 className="mt-4 text-3xl font-medium text-white sm:text-4xl">
              Ask about the pilot
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Tell us about your goals and experience. We will share pilot details and let you know when other pathways are ready.
            </p>
            <Link
              href="/enroll"
              className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-[#02141c] transition-colors hover:bg-brand-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:translate-y-px"
            >
              Request Pilot Details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
