import Link from "next/link";
import { ArrowRight, FileDown } from "lucide-react";

import { programs } from "@/data/programs";
import {
  PriceIntro,
  PriceRegular,
  PricingSummaryLine,
} from "@/components/PricingDisplay";

type ComparisonSpec = {
  duration: string;
  subject: string;
  curriculumAreas: string;
  practicalRatio: string;
  tools: string;
  projects: string;
  intendedAudience: string;
  prerequisites: string;
  learningFormat: string;
  support: string;
};

const trackSpecs: Record<string, ComparisonSpec> = {
  "soc-analyst": {
    duration: "24 weeks (6 months) · ~7 hrs/week (~168 total hours)",
    subject: "Defensive security operations, SIEM monitoring, triage & incident response",
    curriculumAreas:
      "IT & Networking, Linux/Windows/AD logs, Splunk SPL & Sentinel KQL, MITRE ATT&CK, OSINT/IOC triage, IR lifecycle, Threat Hunting",
    practicalRatio:
      "~70% practical work / 30% theory (4 hrs instructor-led + 3 hrs independent labs weekly)",
    tools:
      "Wireshark, Nmap, Sysmon, Event Viewer, Active Directory, Splunk, Microsoft Sentinel, VirusTotal, AbuseIPDB, URLScan, MITRE ATT&CK, Microsoft Defender",
    projects:
      "8 portfolio projects (PCAPs, Windows Event IDs, Linux auth, Splunk dashboard, Sentinel KQL, brute-force, phishing, end-to-end SOC incident)",
    intendedAudience:
      "Beginners, IT support/helpdesk pros, and career switchers targeting Junior SOC Analyst Tier 1 roles",
    prerequisites:
      "Basic IT and networking knowledge is helpful + 45–60 min baseline skills check before start",
    learningFormat:
      "Live online weekend sessions + guided labs + weekly assignments & monthly assessments",
    support:
      "Portfolio walkthrough, evidence-based resume/LinkedIn review, Month 6 technical viva & mock interviews",
  },
  "ethical-hacking": {
    duration: "24 weeks (6 months) · ~7 hrs/week (~168 total hours)",
    subject: "Authorized offensive security, vulnerability assessment & penetration testing",
    curriculumAreas:
      "Ethics & Rules of Engagement, Networking/PCAPs, Linux/Bash & Hash Auditing, OSINT/Shodan & Nmap, Nessus/OpenVAS & CVSS, OWASP Top 10 & Burp Suite, Exploitation & PrivEsc",
    practicalRatio:
      "~70% practical work / 30% theory inside isolated VirtualBox labs & deliberate vulnerable targets",
    tools:
      "Kali Linux, VirtualBox, Bash, PowerShell, Wireshark, Nmap, Shodan, Nessus, OpenVAS, Burp Suite Community, OWASP ZAP, Metasploit, Hashcat, John the Ripper, GPG",
    projects:
      "8 portfolio projects (PCAPs, Linux/Win audit, password hash audit, OSINT/Nmap recon, VA report, Burp/OWASP web test, Metasploit/PrivEsc, full capstone pentest report)",
    intendedAudience:
      "Beginners, IT admins, and learners targeting Junior Penetration Tester, Vulnerability Analyst & AppSec Associate roles",
    prerequisites:
      "Basic computer knowledge; no prior security experience required + 45–60 min baseline check",
    learningFormat:
      "Live online weekend sessions + isolated VM labs + weekly deliverables & Month 3/5/6 assessments",
    support:
      "Scope → Recon → Finding → Impact → Fix presentation coaching, resume/LinkedIn review & mock technical viva",
  },
  "data-science-ai": {
    duration: "6 months · Live weekend cohort cadence",
    subject: "Data analysis, SQL querying, BI reporting, machine learning & applied GenAI",
    curriculumAreas:
      "Python from scratch, NumPy & Pandas wrangling, SQL databases, Statistics & Probability, Matplotlib/Seaborn & Power BI, scikit-learn ML, Generative AI workflows",
    practicalRatio:
      "Project-driven coding labs, SQL/BI builds, and ML model evaluations across all 6 months",
    tools:
      "Python, Jupyter Notebook, NumPy, Pandas, SQL, Matplotlib, Seaborn, Power BI, scikit-learn, Generative AI tools",
    projects:
      "Data cleaning & EDA reports, analytical SQL & Power BI dashboards, ML modeling studies & end-to-end capstone portfolio project",
    intendedAudience:
      "Beginners, analysts, and career changers targeting Junior Data Analyst, Junior Data Scientist & BI Associate roles",
    prerequisites:
      "Basic computer literacy; no prior coding required (Python taught from scratch in Month 1)",
    learningFormat:
      "Live online weekend instructor-led sessions with guided exercises, case studies, and capstone review",
    support:
      "GitHub/portfolio guidance, resume & LinkedIn positioning, and technical interview preparation",
  },
};

const rows: { key: keyof ComparisonSpec; label: string }[] = [
  { key: "duration", label: "Duration & Weekly Pace" },
  { key: "subject", label: "Core Subject Focus" },
  { key: "curriculumAreas", label: "Curriculum Areas" },
  { key: "practicalRatio", label: "Practical Ratio" },
  { key: "tools", label: "Tools & Platforms" },
  { key: "projects", label: "Projects & Capstone" },
  { key: "intendedAudience", label: "Intended Audience" },
  { key: "prerequisites", label: "Prerequisites & Check" },
  { key: "learningFormat", label: "Learning Format" },
  { key: "support", label: "Assessments & Support" },
];

export default function ProgramComparison() {
  return (
    <div id="compare-programs" className="mt-14 border-t border-guild-rule pt-12">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="section-label">11-Point Side-by-Side Comparison</p>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-guild-ink sm:text-[1.75rem]">
            Compare all three bootcamps before choosing your track
          </h3>
        </div>
        <p className="font-mono text-xs text-guild-teal">
          <PricingSummaryLine />
        </p>
      </div>

      {/* Desktop & Tablet Editorial Ledger Table (md+) */}
      <div className="mt-6 hidden overflow-hidden rounded-xl border border-guild-rule bg-guild-vellum shadow-editorial md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b border-guild-rule bg-guild-sand/55">
                <th
                  scope="col"
                  className="w-[185px] px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-guild-slate"
                >
                  Dimension
                </th>
                {programs.map((program) => (
                  <th
                    key={program.slug}
                    scope="col"
                    className="border-l border-guild-rule px-5 py-4 align-top"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-guild-teal">
                      {program.domain}
                    </p>
                    <p className="mt-1 font-display text-base font-semibold leading-snug text-guild-ink">
                      {program.title}
                    </p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-guild-rule text-sm leading-6 text-guild-slate">
              {rows.map((row) => (
                <tr key={row.key}>
                  <th
                    scope="row"
                    className="bg-guild-ivory/60 px-5 py-4 align-top font-mono text-xs font-medium uppercase tracking-[0.1em] text-guild-ink"
                  >
                    {row.label}
                  </th>
                  {programs.map((program) => (
                    <td
                      key={program.slug}
                      className={`border-l border-guild-rule px-5 py-4 align-top ${
                        row.key === "tools" ? "font-mono text-xs leading-5 text-guild-ink" : ""
                      }`}
                    >
                      {trackSpecs[program.slug]?.[row.key]}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <th
                  scope="row"
                  className="bg-guild-ivory/60 px-5 py-4 align-top font-mono text-xs font-medium uppercase tracking-[0.1em] text-guild-ink"
                >
                  Current Batch Offer Tuition
                </th>
                {programs.map((program) => (
                  <td
                    key={program.slug}
                    className="border-l border-guild-rule px-5 py-4 align-top"
                  >
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="font-mono text-lg font-semibold tabular-nums text-guild-ink">
                        <PriceIntro />
                      </span>
                      <span className="price-strike">
                        <PriceRegular />
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-guild-muted">
                      USA $999 · UK £999 · India ₹39,999
                    </p>
                  </td>
                ))}
              </tr>
              <tr>
                <th
                  scope="row"
                  className="bg-guild-ivory/60 px-5 py-4 align-middle font-mono text-xs font-medium uppercase tracking-[0.1em] text-guild-ink"
                >
                  Syllabus &amp; Actions
                </th>
                {programs.map((program) => (
                  <td
                    key={program.slug}
                    className="border-l border-guild-rule px-5 py-4 align-middle"
                  >
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <Link
                        href={`/programs/${program.slug}`}
                        className="text-xs font-semibold text-guild-cobalt underline underline-offset-4 hover:text-guild-cobalt-hover"
                      >
                        Full Syllabus
                      </Link>
                      {program.brochure.status === "available" ? (
                        <a
                          href={program.brochure.pdfUrl}
                          download={program.brochure.fileName}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-guild-teal hover:underline"
                        >
                          <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Brochure PDF</span>
                        </a>
                      ) : (
                        <span className="font-mono text-[11px] text-guild-muted">
                          Brochure pending
                        </span>
                      )}
                      <Link
                        href={`/enroll?program=${program.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-guild-ink hover:text-guild-cobalt"
                      >
                        <span>Enroll</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Compact Comparison Stack (<md, 360px & 390px safe) */}
      <div className="mt-6 space-y-4 md:hidden">
        {programs.map((program) => {
          const spec = trackSpecs[program.slug];
          return (
            <div
              key={program.slug}
              className="rounded-xl border border-guild-rule bg-guild-vellum p-5 shadow-editorial"
            >
              <div className="flex items-start justify-between gap-3 border-b border-guild-rule pb-3.5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-guild-teal">
                    {program.domain}
                  </p>
                  <h4 className="mt-1 font-display text-lg font-semibold leading-snug text-guild-ink">
                    {program.title}
                  </h4>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-mono text-base font-semibold tabular-nums text-guild-ink">
                    <PriceIntro />
                  </p>
                  <p className="price-strike !text-xs">
                    <PriceRegular />
                  </p>
                </div>
              </div>

              <dl className="mt-3.5 space-y-2.5 text-xs leading-5">
                <div>
                  <dt className="font-mono uppercase tracking-[0.1em] text-guild-muted">
                    Duration &amp; Pace
                  </dt>
                  <dd className="mt-0.5 text-guild-slate">{spec?.duration}</dd>
                </div>
                <div>
                  <dt className="font-mono uppercase tracking-[0.1em] text-guild-muted">
                    Intended Audience
                  </dt>
                  <dd className="mt-0.5 text-guild-slate">{spec?.intendedAudience}</dd>
                </div>
                <div>
                  <dt className="font-mono uppercase tracking-[0.1em] text-guild-muted">
                    Tools Covered
                  </dt>
                  <dd className="mt-0.5 font-mono text-guild-ink">{spec?.tools}</dd>
                </div>
                <div>
                  <dt className="font-mono uppercase tracking-[0.1em] text-guild-muted">
                    Projects &amp; Support
                  </dt>
                  <dd className="mt-0.5 text-guild-slate">
                    {spec?.projects} · {spec?.support}
                  </dd>
                </div>
              </dl>

              <details className="group mt-3.5 rounded-lg border border-guild-rule bg-guild-ivory/70 px-3.5 py-2.5 text-xs">
                <summary className="flex cursor-pointer list-none items-center justify-between font-mono font-medium uppercase tracking-[0.08em] text-guild-cobalt marker:hidden [&::-webkit-details-marker]:hidden">
                  <span>See full 11-point details</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-150 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <dl className="mt-3 space-y-2.5 border-t border-guild-rule pt-3 leading-5">
                  <div>
                    <dt className="font-mono uppercase tracking-[0.1em] text-guild-muted">
                      Curriculum Areas
                    </dt>
                    <dd className="mt-0.5 text-guild-slate">{spec?.curriculumAreas}</dd>
                  </div>
                  <div>
                    <dt className="font-mono uppercase tracking-[0.1em] text-guild-muted">
                      Practical Ratio
                    </dt>
                    <dd className="mt-0.5 text-guild-slate">{spec?.practicalRatio}</dd>
                  </div>
                  <div>
                    <dt className="font-mono uppercase tracking-[0.1em] text-guild-muted">
                      Prerequisites &amp; Check
                    </dt>
                    <dd className="mt-0.5 text-guild-slate">{spec?.prerequisites}</dd>
                  </div>
                  <div>
                    <dt className="font-mono uppercase tracking-[0.1em] text-guild-muted">
                      Learning Format
                    </dt>
                    <dd className="mt-0.5 text-guild-slate">{spec?.learningFormat}</dd>
                  </div>
                </dl>
              </details>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-guild-rule pt-3.5">
                <Link
                  href={`/programs/${program.slug}`}
                  className="btn-secondary min-h-[42px] flex-1 px-3 py-2 text-xs"
                >
                  Syllabus
                </Link>
                {program.brochure.status === "available" && (
                  <a
                    href={program.brochure.pdfUrl}
                    download={program.brochure.fileName}
                    className="btn-secondary min-h-[42px] px-3 py-2 text-xs"
                  >
                    <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>PDF</span>
                  </a>
                )}
                <Link
                  href={`/enroll?program=${program.slug}`}
                  className="btn-primary min-h-[42px] flex-1 px-3 py-2 text-xs"
                >
                  <span>Enroll</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
