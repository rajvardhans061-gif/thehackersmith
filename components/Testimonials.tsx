import { Quote } from "lucide-react";

/**
 * Social proof section.
 * IMPORTANT: This section renders placeholders only. Real, verified student
 * testimonials and project showcases can be added to the arrays below —
 * never invent student names, outcomes, ratings, or employment claims.
 */
export default function Testimonials() {
  const testimonials: {
    quote: string;
    name: string;
    context: string;
  }[] = [];

  const projects: { title: string; program: string }[] = [];

  const hasTestimonials = testimonials.length > 0;
  const hasProjects = projects.length > 0;

  return (
    <section id="testimonials" className="section border-t border-line">
      <div className="shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-label">Learners & Projects</p>
          <h2 className="heading-lg mt-4">
            Real work from real learners.
          </h2>
          <p className="body-text mt-4">
            We only publish verified student feedback and project showcases.
            As our first cohorts complete their programs, this section will
            feature their stories and capstone work.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Testimonials */}
          <div className="card p-7">
            <h3 className="text-lg font-semibold text-ink">Student Testimonials</h3>
            {hasTestimonials ? (
              <div className="mt-6 space-y-5">
                {testimonials.map((item) => (
                  <figure key={item.name} className="rounded-xl border border-line bg-surface p-5">
                    <blockquote className="text-sm leading-7 text-mist">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-3 text-sm font-semibold text-ink">
                      {item.name}
                      <span className="ml-2 font-normal text-muted">{item.context}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {[0, 1].map((slot) => (
                  <div
                    key={slot}
                    className="flex items-start gap-4 rounded-xl border border-dashed border-line bg-surface p-5"
                  >
                    <Quote className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
                    <div className="flex-1">
                      <div className="h-3 w-3/4 rounded bg-white/[0.06]" />
                      <div className="mt-2 h-3 w-1/2 rounded bg-white/[0.04]" />
                      <p className="mt-3 font-mono text-xs text-muted">
                        PLACEHOLDER · verified testimonial slot {slot + 1}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Project showcase */}
          <div className="card p-7">
            <h3 className="text-lg font-semibold text-ink">Student Project Showcase</h3>
            {hasProjects ? (
              <ul className="mt-6 space-y-4">
                {projects.map((project) => (
                  <li key={project.title} className="rounded-xl border border-line bg-surface p-5">
                    <p className="text-sm font-semibold text-ink">{project.title}</p>
                    <p className="mt-1 text-xs text-cyanx">{project.program}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-6 space-y-4">
                {[0, 1, 2].map((slot) => (
                  <div
                    key={slot}
                    className="flex items-center justify-between rounded-xl border border-dashed border-line bg-surface p-5"
                  >
                    <div className="flex-1">
                      <div className="h-3 w-2/3 rounded bg-white/[0.06]" />
                      <p className="mt-3 font-mono text-xs text-muted">
                        PLACEHOLDER · capstone project slot {slot + 1}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
