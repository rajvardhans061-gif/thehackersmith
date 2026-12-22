"use client";

import { useState } from "react";
import type { ProgramMonth } from "@/data/programs";

export default function CurriculumExplorer({
  months,
}: {
  months: ProgramMonth[];
}) {
  const hasWeeklyBreakdown = months.some((m) => m.weeks && m.weeks.length > 0);
  const [selectedMonth, setSelectedMonth] = useState<string>(months[0]?.month ?? "Month 1");

  const visibleMonths =
    selectedMonth === "ALL"
      ? months
      : months.filter((m) => m.month === selectedMonth);

  if (!hasWeeklyBreakdown) {
    return (
      <div className="mt-10 divide-y divide-guild-rule rounded-xl border border-guild-rule bg-guild-vellum shadow-editorial">
        {months.map((month, index) => (
          <article key={month.month} className="p-6 md:p-8">
            <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-guild-teal">
                  {month.month} · Phase {index + 1} of {months.length}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-guild-ink">
                  {month.title}
                </h3>
                {month.milestone && (
                  <p className="mt-2 text-xs leading-5 text-guild-slate">
                    <span className="font-semibold text-guild-ink">Milestone:</span>{" "}
                    {month.milestone}
                  </p>
                )}
              </div>
              <div>
                <p className="text-sm leading-6 text-guild-slate">{month.focus}</p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {month.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2 rounded-md border border-guild-rule bg-guild-ivory/70 px-3 py-2 text-xs font-medium text-guild-ink"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-guild-teal"
                        aria-hidden="true"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-10">
      {/* Month selector tabs (interactive segmented buttons) */}
      <div
        role="tablist"
        aria-label="Filter 24-week curriculum by month"
        className="flex flex-wrap gap-1.5 rounded-xl border border-guild-rule bg-guild-vellum p-1.5 shadow-sm"
      >
        {months.map((month, index) => {
          const isActive = selectedMonth === month.month;
          return (
            <button
              key={month.month}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedMonth(month.month)}
              className={`min-h-[40px] flex-1 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-cobalt ${
                isActive
                  ? "bg-guild-ink text-guild-ivory shadow-sm"
                  : "text-guild-slate hover:bg-guild-sand/70 hover:text-guild-ink"
              }`}
            >
              {month.month} (W{String(index * 4 + 1).padStart(2, "0")}–W
              {String((index + 1) * 4).padStart(2, "0")})
            </button>
          );
        })}
        <button
          type="button"
          role="tab"
          aria-selected={selectedMonth === "ALL"}
          onClick={() => setSelectedMonth("ALL")}
          className={`min-h-[40px] whitespace-nowrap rounded-lg px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-[0.06em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-cobalt ${
            selectedMonth === "ALL"
              ? "bg-guild-cobalt text-white shadow-sm"
              : "text-guild-cobalt hover:bg-guild-cobalt-soft/40"
          }`}
        >
          View All 24 Weeks
        </button>
      </div>

      <div
        role="tabpanel"
        aria-label={selectedMonth === "ALL" ? "All 24 Weeks" : selectedMonth}
        className="mt-6 space-y-6"
      >
        {visibleMonths.map((month) => (
          <article
            key={month.month}
            className="overflow-hidden rounded-xl border border-guild-rule bg-guild-vellum shadow-editorial"
          >
            <div className="border-b border-guild-rule bg-guild-sand/45 p-6 md:p-7">
              <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-guild-teal">
                    {month.month} · 4 Weeks
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-guild-ink">
                    {month.title}
                  </h3>
                </div>
                {month.milestone && (
                  <p className="max-w-md text-xs leading-5 text-guild-slate md:text-right">
                    <span className="font-mono uppercase tracking-[0.08em] text-guild-teal">
                      Month Milestone:
                    </span>{" "}
                    <strong className="font-semibold text-guild-ink">
                      {month.milestone}
                    </strong>
                  </p>
                )}
              </div>
              <p className="mt-2.5 max-w-3xl text-sm leading-6 text-guild-slate">
                {month.focus}
              </p>
            </div>

            {month.weeks && (
              <div className="divide-y divide-guild-rule">
                {month.weeks.map((weekItem) => (
                  <div key={weekItem.week} className="p-6 md:px-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-lg font-semibold text-guild-ink">
                        <span className="mr-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] tabular-nums text-guild-cobalt">
                          {weekItem.week}
                        </span>
                        {weekItem.title}
                      </h4>
                    </div>

                    <div className="mt-4 grid gap-6 md:grid-cols-2">
                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-guild-teal">
                          Topics Covered
                        </p>
                        <ul className="mt-2 space-y-1.5 text-sm leading-6 text-guild-slate">
                          {weekItem.topics.map((topic) => (
                            <li key={topic} className="flex items-start gap-2">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 bg-guild-ink/40"
                                aria-hidden="true"
                              />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-guild-teal">
                          Guided Practical Lab Work
                        </p>
                        <ul className="mt-2 space-y-1.5 text-sm leading-6 text-guild-slate">
                          {weekItem.practicalWork.map((work) => (
                            <li key={work} className="flex items-start gap-2">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 bg-guild-teal"
                                aria-hidden="true"
                              />
                              <span>{work}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <p className="mt-4 border-t border-guild-rule pt-3 text-xs leading-5 text-guild-ink">
                      <span className="font-mono font-semibold uppercase tracking-[0.1em] text-guild-cobalt">
                        Weekly Output ·{" "}
                      </span>
                      {weekItem.output}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
