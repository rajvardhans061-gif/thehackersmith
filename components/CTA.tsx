import Link from "next/link";
import { CalendarCheck, Mail } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="section bg-[#0B0D14]">
      <div className="shell">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#161A22] px-6 py-14 text-center shadow-[0_16px_32px_rgba(0,0,0,0.18)] sm:px-10 sm:py-20">
          <div className="relative">
          <p className="eyebrow">A considered next step</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-[#F4F7FA] sm:text-5xl">
            Ask whether the pilot fits where you are starting
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-7 text-[#A9BAC8]">
            Request details about Ethical Hacking Foundation, our first
            small-group instructor-led online pilot.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="#programs"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#D59B3D] px-6 py-3 text-sm font-medium text-[#17120b] transition-colors hover:bg-[#EDBC65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D14]"
            >
              View Pilot Details
            </Link>
            <Link
              href="/enroll?intent=consultation"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-medium text-[#F4F7FA] transition-colors hover:border-[#D59B3D] hover:text-[#D59B3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D14]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Request Pilot Details
            </Link>
          </div>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[#A9BAC8]">
            An inquiry is free and does not create an enrollment or process a
            payment. We will share the schedule, terms, and next steps before
            you decide whether to enroll.
          </p>

          <a
            href="mailto:training@thehackersmith.com"
            className="mt-6 inline-flex items-center gap-2 text-sm text-[#A9BAC8] transition-colors hover:text-[#20C9D8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20C9D8]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Contact The Hacker Smith
          </a>
          </div>
        </div>
      </div>
    </section>
  );
}
