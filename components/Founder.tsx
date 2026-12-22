import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

import BrandLogo from "@/components/BrandLogo";
import { siteConfig } from "@/data/site-config";

export default function Founder() {
  const { founder } = siteConfig;

  return (
    <section
      id="founder"
      className="section border-t border-guild-rule bg-guild-sand/50"
    >
      <div className="shell">
        <div className="grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          {/* Monograph portrait panel */}
          <div className="mx-auto w-full max-w-sm lg:mx-0">
            <div className="overflow-hidden rounded-xl border border-guild-rule bg-guild-vellum shadow-editorial">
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
                  className="flex aspect-[4/4.2] flex-col items-center justify-center gap-5 border-b border-guild-rule bg-guild-ink px-6 text-center text-guild-ivory"
                  aria-hidden="true"
                >
                  <BrandLogo variant="dark" size="md" />
                  <span className="flex h-20 w-20 items-center justify-center rounded-full border border-guild-rule-dark bg-guild-ink-soft font-display text-2xl font-semibold text-guild-ivory">
                    {founder.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </span>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-guild-ivory/75">
                    Founder &amp; Lead Instructor
                  </p>
                </div>
              )}
              <div className="p-6">
                <p className="font-display text-xl font-semibold text-guild-ink">
                  {founder.name}
                </p>
                <p className="mt-1 text-sm font-medium text-guild-teal">
                  {founder.role}
                </p>
                <p className="mt-3 border-t border-guild-rule pt-3 font-mono text-xs text-guild-slate">
                  The Hacker Smith · Practical technology education
                </p>
              </div>
            </div>
          </div>

          {/* Bio & Teaching Manifesto */}
          <div>
            <p className="section-label">Instructor &amp; Founder</p>
            <h2 className="heading-lg mt-3">
              Taught by a practitioner, built for learners.
            </h2>
            <p className="body-text mt-5">{founder.bio}</p>

            <div className="mt-7 space-y-3">
              {founder.philosophy.map((item) => (
                <p
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-guild-ink"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-guild-teal"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </p>
              ))}
            </div>

            <blockquote className="mt-8 border-y border-guild-rule py-6">
              <p className="font-display text-lg leading-8 text-guild-ink sm:text-xl">
                &ldquo;Technology careers are built on demonstrated skills. My
                goal is to make sure every learner finishes the program with
                work they can show — not just topics they recognize.&rdquo;
              </p>
              <footer className="mt-3 font-mono text-xs uppercase tracking-[0.12em] text-guild-slate">
                — {founder.name}, {founder.role}
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
