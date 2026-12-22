import Link from "next/link";
import { ArrowRight, CheckCircle2, FileDown } from "lucide-react";

import { programs } from "@/data/programs";

const monthStops = [
  {
    month: "Month 1",
    phase: "Weeks 01–04",
    title: "IT, Networking & Security Foundations",
    description:
      "Build TCP/IP, subnetting, Wireshark packet analysis, and virtual lab setup (or Python fundamentals in Data Science & AI).",
  },
  {
    month: "Month 2",
    phase: "Weeks 05–08",
    title: "Operating Systems, Auth & Core Mechanics",
    description:
      "Work inside Linux/Windows logs, Active Directory, Bash/PowerShell, and credential security (or NumPy, Pandas & SQL).",
  },
  {
    month: "Month 3",
    phase: "Weeks 09–12",
    title: "Primary Tools & Mid-Program Assessment",
    description:
      "Operate Splunk SPL & Microsoft Sentinel KQL (SOC), OSINT/Nmap & Nessus/OpenVAS VA (Hacking), or Statistics & Power BI (Data)—capped with a formal Month 3 assessment.",
  },
  {
    month: "Month 4",
    phase: "Weeks 13–16",
    title: "Threat Detection, Web Security & Modeling",
    description:
      "Run MITRE ATT&CK & IOC triage, OWASP Top 10 testing in Burp Suite/OWASP ZAP, or scikit-learn ML training and validation.",
  },
  {
    month: "Month 5",
    phase: "Weeks 17–20",
    title: "Live Operations, Exploitation & Casework",
    description:
      "Handle SOC alert queues, phishing & IR timelines, authorized Metasploit/privilege escalation labs, or applied GenAI workflows—followed by Month 5 practical assessment.",
  },
  {
    month: "Month 6",
    phase: "Weeks 21–24",
    title: "Capstone Defense, Portfolio & Technical Viva",
    description:
      "Deliver your full capstone investigation, penetration test report, or ML project, refine your resume/LinkedIn honestly, and complete mock interviews.",
  },
];

export default function LearningJourney() {
  return (
    <section
      id="learning-experience"
      className="section border-t border-guild-rule bg-guild-ivory"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left: explanation + weekly time table + track directory */}
          <div>
            <p className="section-label">24-Week Learning Structure</p>
            <h2 className="heading-lg mt-3">
              From Week 01 setup to Week 24 technical defense.
            </h2>
            <p className="body-text mt-4">
              Every cybersecurity bootcamp averages{" "}
              <strong className="font-semibold text-guild-ink">
                ~7 hours per week (~168 total hours)
              </strong>{" "}
              split roughly{" "}
              <strong className="font-semibold text-guild-ink">
                70% hands-on lab work / 30% theory
              </strong>
              : 3 hours of live instruction, 1 hour guided lab, 2 hours
              independent practice, and 1 hour documented weekly assignment.
            </p>

            <div className="mt-7 divide-y divide-guild-rule rounded-xl border border-guild-rule bg-guild-vellum">
              {programs.map((program) => (
                <div
                  key={program.slug}
                  className="flex items-center justify-between gap-4 px-5 py-4"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/programs/${program.slug}`}
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-guild-ink hover:text-guild-cobalt"
                    >
                      <span>{program.title}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-guild-cobalt transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                    <p className="mt-0.5 text-xs text-guild-slate">
                      {program.durationWeeksLabel}
                    </p>
                  </div>
                  {program.brochure.status === "available" ? (
                    <a
                      href={program.brochure.pdfUrl}
                      download={program.brochure.fileName}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-guild-rule bg-guild-ivory px-3 py-1.5 font-mono text-[11px] font-medium text-guild-cobalt transition-colors hover:border-guild-cobalt/40 hover:bg-guild-cobalt-soft/30"
                      aria-label={`Download ${program.title} PDF brochure`}
                    >
                      <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>PDF</span>
                    </a>
                  ) : (
                    <span className="shrink-0 font-mono text-[11px] text-guild-muted">
                      On-page syllabus
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: structured 6-month / 24-week progression */}
          <div>
            <ol className="divide-y divide-guild-rule rounded-xl border border-guild-rule bg-guild-vellum shadow-editorial">
              {monthStops.map((stop) => (
                <li
                  key={stop.month}
                  className="grid gap-2 px-6 py-5 sm:grid-cols-[132px_1fr] sm:gap-6"
                >
                  <div className="flex items-center gap-3 sm:block">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-guild-teal">
                      {stop.month}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] tabular-nums text-guild-muted sm:mt-1">
                      {stop.phase}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-guild-ink">
                      {stop.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-guild-slate">
                      {stop.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 flex items-center gap-2 text-sm text-guild-slate">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-guild-teal" aria-hidden="true" />
              <span>
                Week-by-week topics, guided labs, and outputs are published inside every bootcamp page and PDF brochure.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
