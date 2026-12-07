import Image from "next/image";
import { CheckCircle2, Quote } from "lucide-react";

import { siteConfig } from "@/data/site-config";

export default function Founder() {
  const { founder } = siteConfig;

  return (
    <section id="founder" className="section border-t border-line bg-surface">
      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Photo / avatar */}
          <div className="mx-auto w-full max-w-sm">
            <div className="card overflow-hidden">
              {founder.photo ? (
                <Image
                  src={founder.photo}
                  alt={`${founder.name}, ${founder.role} of The Hacker Smith`}
                  width={480}
                  height={520}
                  className="h-auto w-full object-cover"
                />
              ) : (
                <div
                  className="bg-hero-glow flex aspect-[4/4.3] flex-col items-center justify-center gap-4 border-b border-line"
                  aria-hidden="true"
                >
                  <span className="flex h-24 w-24 items-center justify-center rounded-full border border-brand/40 bg-brand/10 text-3xl font-bold text-ink">
                    {founder.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </span>
                  <p className="font-mono text-xs text-muted">FOUNDER PORTRAIT</p>
                </div>
              )}
              <div className="p-6">
                <p className="text-lg font-semibold text-ink">{founder.name}</p>
                <p className="mt-1 text-sm text-cyanx">{founder.role}</p>
                <p className="mt-3 text-xs leading-5 text-muted">
                  The Hacker Smith · Practical technology education
                </p>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div>
            <p className="section-label">Instructor & Founder</p>
            <h2 className="heading-lg mt-4">
              Taught by a practitioner, built for learners.
            </h2>
            <p className="body-text mt-5">{founder.bio}</p>

            <div className="mt-7 space-y-3">
              {founder.philosophy.map((item) => (
                <p key={item} className="flex items-start gap-3 text-sm leading-6 text-mist">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyanx" aria-hidden="true" />
                  {item}
                </p>
              ))}
            </div>

            <div className="card mt-8 flex gap-4 p-6">
              <Quote className="h-6 w-6 shrink-0 text-cyanx" aria-hidden="true" />
              <div>
                <p className="text-sm leading-7 text-mist">
                  &ldquo;Technology careers are built on demonstrated skills. My
                  goal is to make sure every learner finishes the program with
                  work they can show — not just topics they recognize.&rdquo;
                </p>
                <p className="mt-3 text-sm font-semibold text-ink">
                  — {founder.name}, {founder.role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
