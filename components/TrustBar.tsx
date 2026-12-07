import { FlaskConical, Layers, Map, Target, UserCheck } from "lucide-react";

const trustItems = [
  {
    icon: Layers,
    title: "Structured 6-Month Programs",
    description:
      "Every program follows a clear month-by-month path from fundamentals to capstone.",
  },
  {
    icon: FlaskConical,
    title: "Practical Learning",
    description:
      "Learn by doing: guided labs, exercises, and real tooling from the first month.",
  },
  {
    icon: Target,
    title: "Hands-On Projects",
    description:
      "Build projects and case studies you can show, explain, and defend in interviews.",
  },
  {
    icon: Map,
    title: "Career-Focused Curriculum",
    description:
      "Curriculum designed around the skills employers ask for in entry-level roles.",
  },
  {
    icon: UserCheck,
    title: "Instructor-Led Learning",
    description:
      "Live weekend sessions with instructor feedback, assignments, and assessment.",
  },
];

export default function TrustBar() {
  return (
    <section aria-label="Why learners choose The Hacker Smith" className="border-b border-line bg-surface">
      <div className="shell grid gap-x-8 gap-y-10 py-12 sm:grid-cols-2 lg:grid-cols-5 lg:py-14">
        {trustItems.map(({ icon: Icon, title, description }) => (
          <div key={title}>
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand/30 bg-brand/10 text-cyanx">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-[15px] font-semibold leading-6 text-ink">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-mist">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
