import Link from "next/link";
import { CalendarDays, Clock3, Video } from "lucide-react";

import type { Program } from "@/data/programs";
import { formatProgramPrice } from "@/lib/commercial-config";

export default function ProgramCard({ program }: { program: Program }) {
  const Icon = program.icon;
  const curriculumButtonClassName =
    "inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D] focus-visible:ring-offset-2 focus-visible:ring-offset-panel active:scale-[0.98]";
  const enquiryButtonClassName =
    "inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-[#D59B3D] px-5 py-3 text-sm font-medium text-[#17120b] transition-colors hover:bg-[#EDBC65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D] focus-visible:ring-offset-2 focus-visible:ring-offset-panel active:scale-[0.98]";

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#161A22] p-6 shadow-[0_16px_32px_rgba(0,0,0,0.16)] transition-colors duration-200 hover:border-[#D59B3D]/40">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D59B3D]/30 bg-[#D59B3D]/10 text-[#D59B3D]">
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </div>
        <span className="relative font-mono text-xs text-[#D59B3D]">
          {program.availability}
        </span>
      </div>

      <p className="relative mt-2 font-mono text-xs text-[#A3A9B8]">
        {program.domain}
      </p>
      <h3 className="relative mt-2 text-2xl font-medium leading-snug tracking-[-0.02em] text-white">
        {program.title}
      </h3>
      <p className="relative mt-3 text-[15px] leading-7 text-slate-300">
        {program.shortDescription}
      </p>

      <dl className="relative mt-6 grid gap-3 border-y border-white/10 py-5 text-sm text-slate-200 sm:grid-cols-3">
        <div className="flex min-h-6 items-center gap-2">
          <Clock3 className="h-4 w-4 shrink-0 text-[#A3A9B8]" aria-hidden="true" />
          <dt className="sr-only">Duration</dt>
          <dd>{program.duration}</dd>
        </div>
        <div className="flex min-h-10 items-start gap-2">
          <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[#A3A9B8]" aria-hidden="true" />
          <dt className="sr-only">Schedule</dt>
          <dd>{program.deliveryFormat.schedule}</dd>
        </div>
        <div className="flex min-h-10 items-start gap-2">
          <Video className="mt-0.5 h-4 w-4 shrink-0 text-[#A3A9B8]" aria-hidden="true" />
          <dt className="sr-only">Delivery</dt>
          <dd>{program.deliveryFormat.mode}</dd>
        </div>
      </dl>

      <div className="mt-auto pt-5">
        <div className="rounded-xl border border-white/10 bg-[#11141C] p-4">
          <p className="text-xs font-medium text-slate-400">Program price</p>
          <p className="mt-1 text-lg font-medium tabular-nums text-white">
            {formatProgramPrice(program.priceUsd)} USD
          </p>
        </div>

        <div className="mt-4 grid gap-3">
          <Link href={`/programs/${program.slug}`} className={curriculumButtonClassName}>
            View curriculum
          </Link>
          {program.availability === "Pilot enrollment" && (
            <Link href={`/enroll?program=${program.slug}`} className={enquiryButtonClassName}>
              Request Pilot Details
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
