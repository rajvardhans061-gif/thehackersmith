import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { programs } from "@/data/programs";

const monthStops = [
  { month: "Month 1", title: "Foundations", description: "Build the core fundamentals your program depends on." },
  { month: "Month 2", title: "Core Technical Skills", description: "Work with the primary platforms, languages, and concepts of your field." },
  { month: "Month 3", title: "Tools and Technologies", description: "Get hands-on with the tools used by working professionals." },
  { month: "Month 4", title: "Advanced Practical Skills", description: "Go deeper with advanced techniques and guided labs." },
  { month: "Month 5", title: "Real-World Projects", description: "Apply everything to realistic projects and case studies." },
  { month: "Month 6", title: "Capstone, Portfolio & Interviews", description: "Finish a capstone, build your portfolio, and prepare for interviews." },
];

export default function LearningJourney() {
  return (
    <section id="learning-experience" className="section border-t border-line">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left: explanation + selector-style list of programs */}
          <div>
            <p className="section-label">Six-Month Learning Experience</p>
            <h2 className="heading-lg mt-4">
              A clear journey from foundations to career readiness.
            </h2>
            <p className="body-text mt-4">
              Every Career Accelerator follows the same six-phase structure, but
              the content adapts to your program: SOC analysts investigate in a
              SIEM lab, ethical hackers run authorized test cycles, and data
              scientists build models and dashboards.
            </p>

            <div className="mt-8 space-y-3">
              {programs.map((program) => (
                <Link
                  key={program.slug}
                  href={`/programs/${program.slug}`}
                  className="card card-hover group flex items-center justify-between px-5 py-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-ink">{program.title}</p>
                    <p className="mt-1 text-xs text-muted">See the full month-by-month curriculum</p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-cyanx transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Right: timeline */}
          <div className="relative">
            <ol className="relative space-y-2 border-l border-line pl-0">
              {monthStops.map((stop, index) => (
                <li key={stop.month} className="relative flex gap-4 py-3">
                  <span
                    className="absolute -left-[7px] top-7 h-3.5 w-3.5 rounded-full border-2 border-base bg-cyanx"
                    aria-hidden="true"
                  />
                  <div className="ml-5 flex-1 rounded-xl border border-line bg-panel p-5">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-cyanx">
                        {stop.month}
                      </p>
                      <span className="chip !px-2.5 !py-1 !text-[11px]">Phase {index + 1}</span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-ink">{stop.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-mist">{stop.description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 flex items-center gap-2 pl-5 text-sm text-mist">
              <CheckCircle2 className="h-4 w-4 text-cyanx" aria-hidden="true" />
              Detailed curriculum on every program page.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
