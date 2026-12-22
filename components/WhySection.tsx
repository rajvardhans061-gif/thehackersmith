import Link from "next/link";
import { ArrowRight } from "lucide-react";

const reasons = [
  {
    index: "01",
    title: "Baseline-tuned cohort pacing",
    description:
      "Cybersecurity learners complete a 45–60 minute pre-training skills check across networking, OS logs, and scripting so Months 1 and 2 build momentum without repeating what you already know.",
  },
  {
    index: "02",
    title: "70% hands-on lab execution",
    description:
      "You spend ~7 hours per week practicing on real tasks: packet captures in Wireshark, Windows Event IDs, SPL/KQL detection rules, Nmap scans, Burp Suite requests, or Python/SQL notebooks.",
  },
  {
    index: "03",
    title: "Authorized environments & scope discipline",
    description:
      "All offensive and defensive security labs use isolated virtual machines and supplied datasets—reinforcing rules of engagement and lawful assessment habits from Week 01.",
  },
  {
    index: "04",
    title: "Evidence reports that stand up in interviews",
    description:
      "Each cybersecurity project records your objective, lab setup, steps, log/query evidence, findings, caveats, and remediation—producing concrete work samples you can walk through aloud.",
  },
  {
    index: "05",
    title: "Transparent regional tuition",
    description:
      "Avoid $10,000+ university bootcamp debt or self-paced video isolation. Current Batch Offer rates are published upfront ($999 USA · £999 UK · ₹39,999 India) and confirmed in writing.",
  },
  {
    index: "06",
    title: "Honest career & viva preparation",
    description:
      "Month 6 covers evidence-based resume mapping, LinkedIn positioning, and mock technical interviews—with zero fabricated placement percentages or false job guarantees.",
  },
];

export default function WhySection() {
  return (
    <section
      id="about"
      className="section border-t border-guild-rule bg-guild-sand/55"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="section-label">Why The Hacker Smith</p>
            <h2 className="heading-lg mt-3">
              Built like a practitioner bench, not a passive video library.
            </h2>
            <p className="body-text mt-4">
              Hiring managers test whether you can inspect logs, separate false
              positives from real exposure, and explain your findings clearly. Every
              bootcamp focuses on reproducible proof over marketing hype.
            </p>
            <div className="mt-8">
              <Link href="/#compare-programs" className="btn-secondary">
                <span>Compare all three bootcamps</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {reasons.map(({ index, title, description }) => (
              <div key={title} className="border-t border-guild-rule pt-5">
                <p className="font-mono text-xs font-medium tracking-[0.14em] tabular-nums text-guild-teal">
                  {index}
                </p>
                <h3 className="mt-2.5 font-display text-lg font-semibold text-guild-ink">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-guild-slate">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
