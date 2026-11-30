import Link from "next/link";
import {
  CalendarCheck,
  GraduationCap,
  MonitorPlay,
  ShieldCheck,
  TerminalSquare,
} from "lucide-react";

const learningFeatures = [
  {
    icon: MonitorPlay,
    title: "Live instructor-led online sessions",
  },
  {
    icon: CalendarCheck,
    title: "Saturday and Sunday delivery",
  },
  {
    icon: ShieldCheck,
    title: "Guided practice and practical projects",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden border-b border-white/[0.08] pb-20 pt-32 sm:pt-36 lg:min-h-[780px] lg:pb-28 lg:pt-40"
    >
      <div className="shell relative">
        <div className="grid items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
          <div>
            <p className="eyebrow">Ethical Hacking Foundation · Pilot cohort</p>

            <h1 className="mt-6 max-w-3xl text-5xl font-medium leading-[1.02] tracking-[-0.03em] text-[#F4F7FA] sm:text-6xl lg:text-7xl">
              Learn ethical hacking through guided, authorized practice
            </h1>

            <p className="mt-6 max-w-2xl text-[16px] leading-7 text-[#A9BAC8] sm:text-lg sm:leading-8">
              A small-group, instructor-guided starting point for people who
              want to learn ethical hacking through live teaching and
              authorized, hands-on practice.
            </p>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm text-[#DCE6ED]">
              {["8-week format", "Live online via Zoom", "Beginner-friendly"].map((item) => <span key={item} className="inline-flex items-center gap-2 before:h-1.5 before:w-1.5 before:bg-[#D59B3D] before:content-['']">{item}</span>)}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#programs"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#D59B3D] px-6 py-3 text-sm font-medium text-[#17120b] transition-colors hover:bg-[#EDBC65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D14]"
              >
                View Pilot Details
              </Link>
              <Link
                href="/enroll?intent=consultation"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-[#F4F7FA] transition-colors hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D14]"
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Request Pilot Details
              </Link>
            </div>
          </div>

          <aside aria-label="Ethical Hacking Foundation course plan" className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#11141c] p-6 shadow-[0_20px_48px_rgba(0,0,0,0.2)] sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D59B3D]/40 bg-[#D59B3D]/10 text-[#D59B3D]"><TerminalSquare className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                <div><p className="text-sm font-medium text-[#F4F7FA]">Practice sequence</p><p className="mt-1 font-mono text-xs text-[#7A8296]">ETH-FND · 08 WEEKS</p></div>
              </div>
              <span className="font-mono text-xs text-[#D59B3D]">PILOT</span>
            </div>
            <div className="relative mt-6 border-l border-[#D59B3D]/40 pl-5">
              {learningFeatures.map(({ icon: Icon, title }) => (
                <div key={title} className="relative flex items-center gap-3 py-4 first:pt-0 last:pb-0">
                  <span className="absolute -left-[25px] top-6 h-2 w-2 border-2 border-[#11141c] bg-[#D59B3D] first:top-2" />
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1C212B] text-[#A3A9B8]">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium leading-6 text-[#DCE6ED]">
                    {title}
                  </span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
