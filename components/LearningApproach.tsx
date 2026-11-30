import {
  CalendarDays,
  FolderKanban,
  MonitorPlay,
  Wrench,
} from "lucide-react";

import { pilotProgram } from "@/data/programs";

const delivery = pilotProgram!.deliveryFormat;

const features = [
  {
    icon: MonitorPlay,
    title: "Live online instruction",
    description: delivery.mode,
  },
  {
    icon: CalendarDays,
    title: "Weekend sessions",
    description: delivery.schedule,
  },
  {
    icon: Wrench,
    title: "Hands-on practice",
    description: delivery.approach,
  },
  {
    icon: FolderKanban,
    title: "Practical projects",
    description: "The pilot includes a beginner authorized security-testing project.",
  },
];

export default function LearningApproach() {
  return (
    <section className="section bg-[#F4F7FA]">
      <div className="shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-[#9A681E]">
            How the pilot works
          </p>
          <h2 className="mt-3 text-3xl font-medium leading-tight tracking-[-0.02em] text-[#10243A] sm:text-4xl">
            Learn with guidance, then test your understanding in practice
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-7 text-[#526477]">
            The pilot learning experience combines live online instruction,
            authorized exercises, feedback, and a practical project.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {features.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="h-full rounded-xl border border-[#DAD4C9] bg-white p-5 sm:p-6"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF2D9] text-[#9A681E]">
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-[16px] font-medium text-[#10243A]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#526477]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
