import Link from "next/link";
import { ArrowRight, Briefcase, Building2, GraduationCap, RefreshCcw, Sparkles } from "lucide-react";

const reasons = [
  {
    icon: Building2,
    title: "Industry-relevant curriculum",
    description:
      "Topics are selected around the tools, workflows, and problems that show up in real entry-level technology roles — not around a textbook table of contents.",
  },
  {
    icon: Briefcase,
    title: "Practical learning methodology",
    description:
      "Every concept is followed by an exercise, a lab, or a project. You spend your time doing the work, not just watching someone else explain it.",
  },
  {
    icon: Sparkles,
    title: "Hands-on labs",
    description:
      "Practice in guided lab environments where it is safe to break things, repeat exercises, and build genuine confidence with real tooling.",
  },
  {
    icon: RefreshCcw,
    title: "Project-based learning",
    description:
      "Each phase of the program produces work you keep: investigations, test reports, dashboards, and analyses that become your portfolio.",
  },
  {
    icon: GraduationCap,
    title: "Structured learning paths",
    description:
      "A clear six-month sequence removes the guesswork of self-study. You always know what to learn next and why it matters for your goal.",
  },
  {
    icon: Briefcase,
    title: "Career preparation built in",
    description:
      "Resume and portfolio guidance, LinkedIn feedback, and interview practice are part of the final month — not an optional extra.",
  },
];

export default function WhySection() {
  return (
    <section id="about" className="section border-t border-line bg-surface">
      <div className="shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-label">Why The Hacker Smith</p>
          <h2 className="heading-lg mt-4">
            Practical education is how tech careers actually start.
          </h2>
          <p className="body-text mt-4">
            Employers hire people who can demonstrate skills. Our programs are
            built to get you to that point, step by step, with structure and
            support along the way.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, description }) => (
            <div key={title} className="card card-hover p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand/30 bg-brand/10 text-cyanx">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-mist">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/#programs" className="btn-secondary">
            Compare the three programs
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
