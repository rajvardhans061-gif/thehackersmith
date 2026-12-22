const trustItems = [
  {
    index: "01",
    title: "24 Weeks · ~168 Hours",
    description:
      "Clear six-month roadmap averaging ~7 hours weekly (live weekend sessions plus independent labs).",
  },
  {
    index: "02",
    title: "70% Practical Execution",
    description:
      "Hands-on telemetry, PCAP captures, Nmap/Burp labs, SPL/KQL queries, and live code from week one.",
  },
  {
    index: "03",
    title: "8 Evidence Reports (Cyber)",
    description:
      "Every cybersecurity project produces reproducible queries, logs, screenshots, findings, and limitations.",
  },
  {
    index: "04",
    title: "45–60 Min Baseline Check",
    description:
      "Pre-training skills review tunes Months 1–2 pacing to your background before live cohorts ramp.",
  },
  {
    index: "05",
    title: "Technical Viva & Career Prep",
    description:
      "Month 6 includes portfolio mapping, resume review, and structured mock interview defense.",
  },
];

export default function TrustBar() {
  return (
    <section
      aria-label="How The Hacker Smith bootcamps work"
      className="border-b border-guild-rule bg-guild-ivory"
    >
      <div className="shell py-12 lg:py-14">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-guild-rule">
          {trustItems.map(({ index, title, description }) => (
            <div key={title} className="lg:px-6 lg:first:pl-0 lg:last:pr-0">
              <p className="font-mono text-xs font-medium tracking-[0.14em] tabular-nums text-guild-teal">
                {index}
              </p>
              <h2 className="mt-2.5 text-[15px] font-semibold leading-6 text-guild-ink">
                {title}
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-guild-slate">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
