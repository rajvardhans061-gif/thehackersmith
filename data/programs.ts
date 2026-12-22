import {
  BrainCircuit,
  Radar,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type ProgramDomain =
  | "Cyber Defense & SOC Operations"
  | "Offensive Security & Pentesting"
  | "Data Science & Applied AI";

export type WeeklyModule = {
  week: string;
  title: string;
  topics: string[];
  practicalWork: string[];
  output: string;
};

export type ProgramMonth = {
  month: string;
  title: string;
  focus: string;
  milestone?: string;
  topics: string[];
  weeks?: WeeklyModule[];
};

export type PortfolioProject = {
  number: string;
  title: string;
  summary: string;
};

export type ToolCategory = {
  area: string;
  tools: string;
  purpose: string;
};

export type AssessmentMilestone = {
  name: string;
  timing: string;
  reviewed: string;
};

export type BaselineArea = {
  area: string;
  checkQuestion: string;
};

export type DomainDistinction = {
  term: string;
  roleInPractice: string;
  scopeAndOutput: string;
};

export type CareerSupportService = {
  title: string;
  description: string;
};

export type ProgramDeliveryFormat = {
  mode: string;
  schedule: string;
  weeklyCommitment: string;
  practicalRatio: string;
  totalHours?: string;
  instructorHours?: string;
  independentHours?: string;
  approach: string;
};

export type BrochureAsset =
  | {
      status: "available";
      pdfUrl: string;
      viewUrl: string;
      fileName: string;
      summary: string;
    }
  | {
      status: "pending";
      summary: string;
    };

export type Program = {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  domain: ProgramDomain;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  duration: "6 Months";
  durationWeeksLabel: string;
  regularPriceUsd: number;
  introductoryPriceUsd: number;
  savingsUsd: number;
  availability: "Enrollment open";
  skillHighlights: string[];
  whoShouldEnroll: string[];
  targetRoles: string[];
  prerequisites: string[];
  learningOutcomes: string[];
  domainDistinctionsTitle: string;
  domainDistinctionsIntro: string;
  domainDistinctions: DomainDistinction[];
  months: ProgramMonth[];
  tools: string[];
  toolCategories: ToolCategory[];
  handsOnProjects: string[];
  portfolioProjects: PortfolioProject[];
  projectReportStructure?: string[];
  assessments?: AssessmentMilestone[];
  progressIndicators?: string[];
  baselineCheck?: {
    duration: string;
    purpose: string;
    areas: BaselineArea[];
  };
  capstone: {
    title: string;
    description: string;
    interviewFramework?: string[];
  };
  deliveryFormat: ProgramDeliveryFormat;
  careerSupport: CareerSupportService[];
  careerActivities?: string[];
  expectedDeliverables?: string[];
  importantExpectations?: string[];
  labAccessNote: string;
  brochure: BrochureAsset;
  seoTitle: string;
  seoDescription: string;
  icon: LucideIcon;
};

const careerSupport: CareerSupportService[] = [
  {
    title: "Evidence-Based Resume & Portfolio Review",
    description:
      "Map demonstrated lab projects and tools directly to target job descriptions—never padding resumes with tools you have not operated.",
  },
  {
    title: "LinkedIn Profile Positioning",
    description:
      "Communicate your technical focus, investigation write-ups, and practical deliverables clearly to US, UK, and international recruiters.",
  },
  {
    title: "Technical Viva & Mock Interviews",
    description:
      "Walk through your investigations or pentest reports step by step and practice defending real decisions under technical questioning.",
  },
  {
    title: "Targeted Role Strategy",
    description:
      "Align project narratives with entry-level job requirements and organize realistic, steady application workflows.",
  },
];

export const programs: Program[] = [
  {
    slug: "soc-analyst",
    code: "SOC",
    title: "SOC Analyst & Cyber Defense Bootcamp",
    shortTitle: "SOC Analyst & Cyber Defense",
    domain: "Cyber Defense & SOC Operations",
    tagline: "Monitor telemetry. Triage alerts. Investigate real security events.",
    shortDescription:
      "A 24-week live online bootcamp building entry-level SOC Analyst capabilities across Wireshark, Windows & Linux logs, Active Directory, Splunk SPL, Microsoft Sentinel KQL, MITRE ATT&CK, and incident response.",
    fullDescription:
      "Designed for beginners, IT support staff, and career changers entering defensive security, this 24-week (~168-hour) program follows a ~70% practical / 30% theory workflow. After a 45–60 minute baseline skills check to tune the pace of your first two months, you progress weekly from TCP/IP packet captures and Event Viewer into Splunk SPL, Microsoft Sentinel KQL, threat intelligence, and end-to-end Tier 1 incident investigations.",
    duration: "6 Months",
    durationWeeksLabel: "24 Weeks · ~7 Hours/Week",
    regularPriceUsd: 1499,
    introductoryPriceUsd: 999,
    savingsUsd: 500,
    availability: "Enrollment open",
    skillHighlights: [
      "~168 total hours (24 weeks, ~7 hrs/week, 70% practical labs)",
      "SIEM querying in Splunk (SPL) & Microsoft Sentinel (KQL)",
      "8 evidence-based SOC projects from PCAPs to phishing & brute-force triage",
      "45–60 min baseline skills check + Month 6 practical viva & mock interview",
    ],
    whoShouldEnroll: [
      "IT support, helpdesk, and systems professionals moving into defensive security",
      "Career changers and motivated beginners targeting entry-level SOC Tier 1 roles",
      "Students and recent graduates who want reproducible investigation reports instead of theory slides",
      "Learners who prefer a fixed 24-week weekly deliverable schedule with live instructor guidance",
    ],
    targetRoles: [
      "Junior SOC Analyst / SOC Analyst Tier 1",
      "Security Operations Analyst",
      "Security Monitoring Analyst",
      "Junior Information Security Analyst",
      "Cybersecurity Operations Support Analyst",
    ],
    prerequisites: [
      "Basic IT and networking knowledge is helpful",
      "Complete the 45–60 minute pre-training baseline assessment so Month 1–2 pacing fits your starting level",
      "Commit approximately 7 hours weekly (live weekend sessions plus independent lab practice and assignments)",
    ],
    learningOutcomes: [
      "Explain SOC architecture, Tier 1 / Tier 2 / Tier 3 workflows, alert prioritization, SLA handling, and escalation criteria.",
      "Capture and interpret network traffic in Wireshark and identify exposed lab services with Nmap.",
      "Investigate Linux authentication logs (/var/log/auth.log, journalctl) and Windows Security Event IDs (4624, 4625, 4688, 4720, 4728, 4732, 4740) with Sysmon and PowerShell.",
      "Search security telemetry, build monitoring dashboards, and investigate alerts using Splunk SPL and Microsoft Sentinel KQL.",
      "Perform IOC enrichment with VirusTotal, AbuseIPDB, URLScan, and WHOIS—and document source confidence and limitations.",
      "Map multi-stage activity to MITRE ATT&CK and write structured incident timelines and escalation reports.",
      "Present investigation case studies cleanly during a Month 6 technical viva and mock interview.",
    ],
    domainDistinctionsTitle: "How SOC Operations Work Together in Practice",
    domainDistinctionsIntro:
      "Employers expect Tier 1 analysts to know where monitoring ends and formal incident response begins. Every stage is trained explicitly across the 24-week roadmap.",
    domainDistinctions: [
      {
        term: "Security Monitoring",
        roleInPractice: "Continuous log visibility & rule firing (Months 2–3)",
        scopeAndOutput:
          "Collecting Windows, Linux, firewall, and endpoint logs into Splunk or Sentinel, tuning SPL/KQL searches, and maintaining queue visibility.",
      },
      {
        term: "Threat Detection",
        roleInPractice: "Recognizing attacker behavior patterns (Month 4)",
        scopeAndOutput:
          "Identifying brute-force attempts, suspicious process creation, and anomalous traffic, then mapping observed activity to MITRE ATT&CK techniques.",
      },
      {
        term: "Alert Investigation & Triage",
        roleInPractice: "Validating evidence before escalation (Months 4–5)",
        scopeAndOutput:
          "Distinguishing true positives from false positives using PCAPs, email headers (SPF/DKIM/DMARC), OSINT/IOC lookups, and documented facts.",
      },
      {
        term: "Incident Response & Escalation",
        roleInPractice: "Structured containment & reporting (Months 5–6)",
        scopeAndOutput:
          "Reconstructing timelines, isolating affected accounts or hosts in simulated cases, and writing concise Tier 1-to-Tier 2 escalation handoffs.",
      },
    ],
    months: [
      {
        month: "Month 1",
        title: "IT, Networking & Cybersecurity Foundations",
        focus:
          "Build the networking and security fundamentals needed to understand enterprise environments and security events.",
        milestone: "Explain network communication and analyze basic packet captures.",
        topics: [
          "Week 01: Cybersecurity & SOC Fundamentals (CIA Triad, Tier 1–3, alert lifecycle)",
          "Week 02: Networking Fundamentals (OSI, TCP/IP, IPv4 subnetting, DNS/DHCP)",
          "Week 03: Protocols & Traffic Analysis (Wireshark TCP handshakes, HTTP/DNS, Nmap)",
          "Week 04: Network Security Fundamentals (Firewalls, IDS/IPS, VPNs, DMZ, segmentation)",
        ],
        weeks: [
          {
            week: "Week 01",
            title: "Cybersecurity and SOC fundamentals",
            topics: [
              "CIA Triad; security principles; threats, vulnerabilities, and risks.",
              "SOC purpose, architecture, Tier 1 / Tier 2 / Tier 3 responsibilities, and alert lifecycle.",
            ],
            practicalWork: [
              "Walk through a simulated SOC alert queue.",
              "Classify sample alerts and trace the path from detection to closure.",
            ],
            output: "Draw a basic SOC workflow and explain the role of a Tier 1 analyst.",
          },
          {
            week: "Week 02",
            title: "Networking fundamentals",
            topics: [
              "OSI and TCP/IP models; IPv4 and subnetting basics.",
              "MAC, ARP, DNS, DHCP, routing, and switching concepts.",
            ],
            practicalWork: [
              "Use ipconfig / ifconfig, ping, tracert / traceroute, nslookup, and arp.",
              "Capture basic traffic in Wireshark and identify source/destination details.",
            ],
            output: "Document the path taken by a sample network communication.",
          },
          {
            week: "Week 03",
            title: "Protocols and traffic analysis",
            topics: [
              "TCP vs. UDP; TCP handshake; common ports and protocols.",
              "HTTP/HTTPS, DNS, SSH, FTP, SMTP, and TLS basics.",
            ],
            practicalWork: [
              "Use Wireshark to identify TCP handshakes and DNS queries.",
              "Inspect HTTP traffic in a safe sample capture and identify unusual connections.",
              "Use Nmap in an authorized lab to identify exposed services.",
            ],
            output: "Analyze a supplied PCAP and report notable traffic.",
          },
          {
            week: "Week 04",
            title: "Network security fundamentals",
            topics: [
              "Firewalls, IDS/IPS, VPNs, proxies, and network segmentation.",
              "DMZ concepts, network monitoring, and common attack patterns.",
            ],
            practicalWork: [
              "Review sample firewall events and IDS alerts.",
              "Create or inspect basic host firewall rules in a lab.",
              "Identify allowed, blocked, and unusual connections.",
            ],
            output: "Monthly assessment: explain a network scenario and identify suspicious traffic.",
          },
        ],
      },
      {
        month: "Month 2",
        title: "Linux, Windows & Active Directory Security",
        focus:
          "Learn where operating-system security events are generated and how to investigate authentication and system activity.",
        milestone: "Investigate authentication and system events.",
        topics: [
          "Week 05: Linux Administration (filesystem, users, groups, processes, services)",
          "Week 06: Linux Security & Logs (/var/log/auth.log, journalctl, SSH, sudo)",
          "Week 07: Windows Admin & Security (Event Viewer, Registry, PowerShell, Sysmon)",
          "Week 08: Active Directory & Authentication (Event IDs 4624, 4625, 4688, 4720, 4740)",
        ],
        weeks: [
          {
            week: "Week 05",
            title: "Linux administration",
            topics: [
              "Linux file system, users, groups, and permissions.",
              "Processes, services, package management, and command-line basics.",
            ],
            practicalWork: [
              "Create lab users and groups; inspect permissions.",
              "Review running processes and services; practice essential shell commands.",
            ],
            output: "Complete a Linux administration checklist with command explanations.",
          },
          {
            week: "Week 06",
            title: "Linux security and logs",
            topics: [
              "SSH, sudo, authentication, system logs, and common Linux security concerns.",
              "Failed logins, privilege use, and suspicious process indicators.",
            ],
            practicalWork: [
              "Review /var/log/auth.log where available or journalctl on systemd systems.",
              "Identify failed SSH attempts and sudo activity in sample logs.",
              "Investigate simulated suspicious login behavior.",
            ],
            output: "Write a short Linux authentication investigation report.",
          },
          {
            week: "Week 07",
            title: "Windows administration and security",
            topics: [
              "Windows users and groups, services, Registry basics, and Event Viewer.",
              "Security logs, PowerShell basics, and Sysmon telemetry.",
            ],
            practicalWork: [
              "Review Windows Security and System event logs.",
              "Investigate successful/failed logons and process creation.",
              "Use basic PowerShell commands to inspect system activity.",
            ],
            output: "Document evidence from a simulated suspicious Windows event.",
          },
          {
            week: "Week 08",
            title: "Active Directory and authentication",
            topics: [
              "Domains, Domain Controllers, OUs, Group Policy, and DNS.",
              "LDAP, Kerberos, NTLM, and critical Windows Security Event IDs.",
            ],
            practicalWork: [
              "Explore a controlled AD lab or prepared event dataset.",
              "Investigate Event IDs 4624, 4625, 4688, 4720, 4728, 4732, and 4740.",
              "Review account creation, lockout, and group membership events.",
            ],
            output: "Monthly assessment: investigate a simulated account/security event.",
          },
        ],
      },
      {
        month: "Month 3",
        title: "SIEM, Splunk & Microsoft Sentinel",
        focus:
          "Learn how security teams collect, search, correlate, and investigate logs using enterprise SIEM platforms.",
        milestone: "Run SIEM searches, investigate alerts, and build a monitoring dashboard.",
        topics: [
          "Week 09: SIEM Fundamentals (ingestion, parsing, normalization, correlation)",
          "Week 10: Splunk Fundamentals & SPL (search, stats, table, sort, time filters)",
          "Week 11: Splunk Security Monitoring (dashboards, alerts, false positives)",
          "Week 12: Microsoft Sentinel & KQL (Log Analytics Workspace, connectors, workbooks)",
        ],
        weeks: [
          {
            week: "Week 09",
            title: "SIEM fundamentals",
            topics: [
              "SIEM purpose and architecture; log sources, ingestion, parsing, and normalization.",
              "Events, correlation, alerts, dashboards, and detection use cases.",
            ],
            practicalWork: [
              "Inspect sample Windows, Linux, and network logs.",
              "Trace how a raw log becomes a searchable event and an alert.",
            ],
            output: "Sketch a SIEM data flow for a small organization.",
          },
          {
            week: "Week 10",
            title: "Splunk fundamentals",
            topics: [
              "Splunk components; indexes, sourcetypes, events, and fields.",
              "Search Processing Language (SPL), time filters, and search operators.",
            ],
            practicalWork: [
              "Run searches against an available Splunk lab or sample dataset.",
              "Filter authentication events and group results by source IP/user.",
              "Practice SPL commands including search, stats, table, and sort.",
            ],
            output: "Submit 10 useful SPL searches with a one-line explanation each.",
          },
          {
            week: "Week 11",
            title: "Splunk security monitoring",
            topics: [
              "Statistical searches, event correlation, dashboards, alerts, and false positives.",
              "Authentication monitoring and basic detection logic.",
            ],
            practicalWork: [
              "Search for repeated failed logins and unusual login patterns.",
              "Build a basic authentication dashboard and configure a sample alert.",
            ],
            output: "Build and explain a Splunk security monitoring dashboard.",
          },
          {
            week: "Week 12",
            title: "Microsoft Sentinel and KQL",
            topics: [
              "Sentinel architecture, Log Analytics Workspace, and data connectors.",
              "KQL basics, analytics rules, workbooks, incidents, and investigation.",
            ],
            practicalWork: [
              "Use a provisioned lab or available sample data.",
              "Write KQL filters and summarize authentication activity.",
              "Review a simulated Sentinel incident and its entities.",
            ],
            output: "Month 3 SIEM assessment: investigate sample alerts using SIEM searches.",
          },
        ],
      },
      {
        month: "Month 4",
        title: "Threat Detection, Threat Intelligence & Investigation",
        focus:
          "Recognize common attacker behaviors and use evidence and intelligence sources to support alert triage.",
        milestone: "Triage simulated alerts and support findings with verified evidence.",
        topics: [
          "Week 13: Threat Landscape (malware, ransomware, phishing, insider threats)",
          "Week 14: MITRE ATT&CK Tactics & Techniques Mapping",
          "Week 15: Threat Intelligence & OSINT (VirusTotal, AbuseIPDB, URLScan, WHOIS)",
          "Week 16: Alert Triage & Detection (true/false positives, brute-force, severity)",
        ],
        weeks: [
          {
            week: "Week 13",
            title: "Threat landscape",
            topics: [
              "Malware, ransomware, phishing, credential theft, and insider threats.",
              "Attack vectors, indicators of compromise, and common attacker behavior.",
            ],
            practicalWork: [
              "Review safe sample phishing and malware indicators.",
              "Classify suspicious domains, IP addresses, and file hashes.",
            ],
            output: "Write a short threat analysis for a simulated organization.",
          },
          {
            week: "Week 14",
            title: "MITRE ATT&CK",
            topics: [
              "ATT&CK tactics, techniques, and procedures.",
              "Initial Access, Execution, Persistence, Privilege Escalation, Defense Evasion, Credential Access, Discovery, Lateral Movement, Exfiltration, and Impact.",
            ],
            practicalWork: [
              "Map a simulated sequence of events to relevant ATT&CK techniques.",
              "Explain which log evidence supports each mapping.",
            ],
            output: "Create an ATT&CK mapping for a supplied incident scenario.",
          },
          {
            week: "Week 15",
            title: "Threat intelligence and OSINT",
            topics: [
              "Threat intelligence types; IOC handling; IP, domain, URL, and hash reputation.",
              "Use and limitations of VirusTotal, AbuseIPDB, URLScan, and WHOIS.",
            ],
            practicalWork: [
              "Investigate supplied indicators using public intelligence sources.",
              "Record source, timestamp, reputation, and confidence limitations.",
            ],
            output: "Prepare an IOC investigation report with evidence and caveats.",
          },
          {
            week: "Week 16",
            title: "Alert triage and detection",
            topics: [
              "Triage process; true/false positives; severity and prioritization.",
              "Brute-force patterns, suspicious processes, and network anomalies.",
            ],
            practicalWork: [
              "Investigate simulated brute-force and suspicious process alerts.",
              "Write basic detection searches and explain possible false positives.",
            ],
            output: "Monthly assessment: triage a set of simulated alerts and justify decisions.",
          },
        ],
      },
      {
        month: "Month 5",
        title: "SOC Operations & Incident Response",
        focus:
          "Practice the workflow used by SOC teams to validate alerts, investigate incidents, document evidence, and escalate.",
        milestone: "Complete a structured Tier 1 incident investigation and escalation.",
        topics: [
          "Week 17: SOC Operations & Alert Management (queues, SLA, escalation tickets)",
          "Week 18: Incident Response Lifecycle (PICERL, evidence preservation, timelines)",
          "Week 19: Phishing & Endpoint Investigation (SPF/DKIM/DMARC, Microsoft Defender/EDR concepts)",
          "Week 20: Network & Enterprise Incident Investigation (cross-log correlation)",
        ],
        weeks: [
          {
            week: "Week 17",
            title: "SOC operations and alert management",
            topics: [
              "Tier 1 / Tier 2 responsibilities, queues, severity, priority, and SLA concepts.",
              "Ticket management, evidence notes, escalation, and communication.",
            ],
            practicalWork: [
              "Review a sample alert queue and prioritize cases.",
              "Create investigation notes and escalation tickets from supplied evidence.",
            ],
            output: "Complete five alert triage exercises with clear dispositions.",
          },
          {
            week: "Week 18",
            title: "Incident response lifecycle",
            topics: [
              "Preparation, identification, containment, eradication, recovery, and lessons learned.",
              "Evidence preservation, incident timeline, and communication.",
            ],
            practicalWork: [
              "Investigate a simulated incident from initial alert.",
              "Build a timeline, identify affected assets, and recommend response actions.",
            ],
            output: "Write an incident response report with findings and recommended next steps.",
          },
          {
            week: "Week 19",
            title: "Phishing and endpoint investigation",
            topics: [
              "Email headers; SPF, DKIM, and DMARC concepts; suspicious links and attachments.",
              "Endpoint telemetry, Microsoft Defender concepts, malware triage, and suspicious execution.",
            ],
            practicalWork: [
              "Analyze sample email headers and URLs.",
              "Review endpoint events and identify suspicious execution indicators.",
            ],
            output: "Complete a phishing investigation case study.",
          },
          {
            week: "Week 20",
            title: "Network and enterprise incident investigation",
            topics: [
              "Account compromise, lateral movement indicators, and log correlation.",
              "Network/endpoint evidence, incident documentation, and escalation.",
            ],
            practicalWork: [
              "Correlate Windows, network, and authentication logs.",
              "Reconstruct a simulated incident timeline and prepare escalation notes.",
            ],
            output: "Month 5 Incident Response assessment: complete an end-to-end Tier 1 simulation.",
          },
        ],
      },
      {
        month: "Month 6",
        title: "Advanced SOC Practice, Portfolio & Interview Preparation",
        focus:
          "Combine all six months of skills, run hypothesis-driven threat hunting, finalize your portfolio, and complete technical interviews.",
        milestone: "Present portfolio case studies and pass the final SOC practical & viva.",
        topics: [
          "Week 21: End-to-End Multi-Source SOC Investigations & Detection Tuning",
          "Week 22: Hypothesis-Driven Threat Hunting & Persistence Indicators",
          "Week 23: Portfolio Walkthrough, Resume & LinkedIn Mapping",
          "Week 24: Final Practical Exam, Technical Viva & Mock Interviews",
        ],
        weeks: [
          {
            week: "Week 21",
            title: "End-to-end SOC investigations",
            topics: [
              "Multi-source correlation, evidence collection, investigation methodology, and detection tuning.",
            ],
            practicalWork: [
              "Investigate a simulated multi-stage alert using available log sources.",
              "Identify affected accounts/assets, establish a timeline, and recommend response.",
            ],
            output: "Submit a complete investigation case study.",
          },
          {
            week: "Week 22",
            title: "Threat hunting",
            topics: [
              "Hypothesis-driven hunting, endpoint/network telemetry, and persistence indicators.",
            ],
            practicalWork: [
              "Hunt for suspicious logins, unusual process execution, and abnormal network activity.",
              "Write and explain hunting queries.",
            ],
            output: "Prepare a threat-hunting report with hypothesis, queries, and findings.",
          },
          {
            week: "Week 23",
            title: "Portfolio and career preparation",
            topics: [
              "Project documentation, resume, LinkedIn, and job-description analysis.",
              "Presenting technical work clearly and honestly.",
            ],
            practicalWork: [
              "Polish selected investigation reports and SIEM screenshots.",
              "Prepare a portfolio walkthrough and map skills to target job descriptions.",
            ],
            output: "Submit a portfolio containing selected project reports and evidence.",
          },
          {
            week: "Week 24",
            title: "Final assessment and mock interviews",
            topics: [
              "SOC fundamentals, networking, Windows/Linux, SIEM, ATT&CK, threat intelligence, and incident response review.",
            ],
            practicalWork: [
              "Complete a practical SOC investigation and explain each decision.",
              "Participate in a mock technical interview and scenario discussion.",
            ],
            output: "Final practical examination, technical viva, and development feedback.",
          },
        ],
      },
    ],
    tools: [
      "Wireshark",
      "Nmap",
      "Windows",
      "Linux",
      "Event Viewer",
      "Sysmon",
      "PowerShell",
      "Active Directory",
      "Splunk (SPL)",
      "Microsoft Sentinel (KQL)",
      "VirusTotal",
      "AbuseIPDB",
      "URLScan",
      "MITRE ATT&CK",
      "Microsoft Defender",
    ],
    toolCategories: [
      {
        area: "Network analysis",
        tools: "Wireshark, Nmap",
        purpose: "Inspect packet traffic and understand network exposure in an authorized lab.",
      },
      {
        area: "Operating systems",
        tools: "Windows, Linux",
        purpose: "Investigate system activity, users, processes, and authentication logs.",
      },
      {
        area: "Windows telemetry",
        tools: "Event Viewer, Sysmon, PowerShell",
        purpose: "Examine endpoint activity and Windows Security Event IDs.",
      },
      {
        area: "Enterprise identity",
        tools: "Active Directory",
        purpose: "Understand domains, accounts, group memberships, and Kerberos/NTLM auth.",
      },
      {
        area: "SIEM platforms",
        tools: "Splunk, Microsoft Sentinel",
        purpose: "Search, correlate, visualize, and triage security events.",
      },
      {
        area: "Query languages",
        tools: "SPL, KQL",
        purpose: "Retrieve and summarize relevant log events and detections.",
      },
      {
        area: "Threat intelligence",
        tools: "VirusTotal, AbuseIPDB, URLScan, WHOIS",
        purpose: "Enrich supplied IOCs while noting source timestamps and limitations.",
      },
      {
        area: "Frameworks & Endpoint",
        tools: "MITRE ATT&CK, Microsoft Defender",
        purpose: "Classify attacker TTPs and inspect endpoint protection signals.",
      },
    ],
    handsOnProjects: [
      "01. Network traffic investigation (PCAP & Wireshark)",
      "02. Windows security monitoring (Event Viewer & Event IDs)",
      "03. Linux authentication investigation (/var/log/auth.log & SSH)",
      "04. Splunk monitoring dashboard (SPL detections)",
      "05. Microsoft Sentinel investigation (KQL & incidents)",
      "06. Brute-force investigation & impact assessment",
      "07. Phishing investigation (headers, SPF/DKIM/DMARC & URLs)",
      "08. End-to-end SOC incident (triage, correlation, ATT&CK, escalation)",
    ],
    portfolioProjects: [
      {
        number: "01",
        title: "Network traffic investigation",
        summary:
          "Analyze a supplied PCAP using Wireshark; identify key conversations, DNS requests, ports, and unusual connections; document evidence.",
      },
      {
        number: "02",
        title: "Windows security monitoring",
        summary:
          "Review Windows event logs; investigate authentication and process creation events; explain relevant Event IDs and findings.",
      },
      {
        number: "03",
        title: "Linux authentication investigation",
        summary:
          "Review authentication records; identify failed SSH attempts and privilege activity; prepare an evidence-based report.",
      },
      {
        number: "04",
        title: "Splunk monitoring dashboard",
        summary:
          "Use an available lab dataset to create SPL searches and a dashboard for authentication monitoring and suspicious login patterns.",
      },
      {
        number: "05",
        title: "Microsoft Sentinel investigation",
        summary:
          "Use a provisioned workspace or sample dataset to write KQL queries, review an incident, and document the investigation.",
      },
      {
        number: "06",
        title: "Brute-force investigation",
        summary:
          "Investigate simulated repeated login failures, identify affected accounts and source addresses, assess impact, and recommend next steps.",
      },
      {
        number: "07",
        title: "Phishing investigation",
        summary:
          "Review sample email headers, URLs, and indicators; assess risk and document the triage decision.",
      },
      {
        number: "08",
        title: "End-to-end SOC incident",
        summary:
          "Take a simulated alert through triage, evidence collection, correlation, MITRE ATT&CK mapping, severity assessment, recommendations, and escalation.",
      },
    ],
    projectReportStructure: [
      "Short objective",
      "Lab setup or dataset",
      "Steps performed",
      "Evidence (queries, screenshots, log excerpts)",
      "Findings",
      "Limitations",
      "Recommendations",
    ],
    assessments: [
      {
        name: "Knowledge check",
        timing: "Weekly",
        reviewed: "Understanding of security concepts and SOC terminology.",
      },
      {
        name: "Practical assignment",
        timing: "Weekly",
        reviewed: "Ability to complete the lab exercise and explain the result.",
      },
      {
        name: "Monthly review",
        timing: "End of each month (M1–M6)",
        reviewed: "Technical understanding, lab performance, and report documentation.",
      },
      {
        name: "SIEM assessment",
        timing: "Month 3",
        reviewed: "SPL/KQL searches, alert investigation, and monitoring dashboard quality.",
      },
      {
        name: "Incident response assessment",
        timing: "Month 5",
        reviewed: "Alert triage, evidence, timeline reconstruction, escalation, and report clarity.",
      },
      {
        name: "Final assessment & technical viva",
        timing: "Month 6",
        reviewed: "End-to-end practical case, decision defense, and mock interview.",
      },
    ],
    progressIndicators: [
      "Can the learner explain what an alert means and what evidence is needed?",
      "Can the learner locate and interpret relevant Windows, Linux, or network log events?",
      "Can the learner write a basic SPL or KQL query for a defined question?",
      "Can the learner distinguish an observed fact from an assumption?",
      "Can the learner communicate a clear disposition and escalation recommendation?",
      "Can the learner produce a concise, reproducible investigation report?",
    ],
    baselineCheck: {
      duration: "45–60 minutes before training",
      purpose:
        "Prevents unnecessary repetition for IT practitioners and helps personalize the pacing of Months 1 and 2 while preserving six-month learning objectives.",
      areas: [
        {
          area: "Networking",
          checkQuestion:
            "Can the learner explain TCP/IP, DNS, common ports, subnetting, and basic packet flow?",
        },
        {
          area: "Linux",
          checkQuestion:
            "Has the learner used the Linux command line, users, permissions, and authentication logs?",
        },
        {
          area: "Windows",
          checkQuestion:
            "Can the learner navigate Event Viewer and explain basic Windows authentication events?",
        },
        {
          area: "Active Directory",
          checkQuestion:
            "Does the learner understand domains, users, groups, and authentication?",
        },
        {
          area: "SIEM",
          checkQuestion:
            "Has the learner used Splunk, Microsoft Sentinel, or another log-monitoring platform?",
        },
        {
          area: "Security",
          checkQuestion:
            "Has the learner investigated alerts, suspicious IPs, phishing, or endpoint activity?",
        },
        {
          area: "Availability",
          checkQuestion:
            "Can the learner commit approximately seven hours each week, including independent practice?",
        },
        {
          area: "Career target",
          checkQuestion:
            "Which entry-level SOC roles is the learner targeting, and when do they plan to apply?",
        },
      ],
    },
    capstone: {
      title: "Capstone SOC Investigation & Technical Viva",
      description:
        "Take a realistic multi-stage simulated incident from raw alert through triage, evidence correlation across network, endpoint, and SIEM logs, MITRE ATT&CK mapping, timeline construction, and Tier 2 escalation—then defend every decision in a live technical viva.",
      interviewFramework: ["Alert", "Evidence", "Analysis", "Decision", "Escalation"],
    },
    deliveryFormat: {
      mode: "Live online instruction, guided labs & independent practice",
      schedule: "Live weekend sessions across 24 weeks (6 months)",
      weeklyCommitment: "Approximately 7 hours per week (~168 total hours)",
      practicalRatio: "Approximately 70% practical work and 30% theory",
      totalHours: "~168 total learning hours over 24 weeks",
      instructorHours: "~96 hrs instructor-led (3 hrs technical sessions + 1 hr guided lab weekly)",
      independentHours: "~72 hrs independent work (2 hrs lab practice + 1 hr assignment/revision weekly)",
      approach:
        "Built around weekly practical outputs, 8 documented investigation reports, monthly milestone reviews, and Month 6 mock interviews.",
    },
    careerSupport,
    careerActivities: [
      "Review relevant SOC job descriptions and identify recurring technical requirements.",
      "Map demonstrated skills and projects to requirements without claiming unused tools.",
      "Prepare a concise, evidence-based cybersecurity resume and LinkedIn profile.",
      "Practice defending investigations using the Alert → Evidence → Analysis → Decision → Escalation structure.",
      "Complete technical and scenario-based mock interviews.",
    ],
    expectedDeliverables: [
      "24-week learning roadmap and completed weekly assignments",
      "Practical lab notes and selected evidence of exercises completed",
      "Selected investigation reports: network traffic, Windows logs, Linux authentication, SIEM, phishing, and incident investigation",
      "A portfolio walkthrough demonstrating the learner's own work",
      "Resume and LinkedIn feedback aligned to target entry-level SOC roles",
      "Final practical assessment feedback and mock interview feedback",
    ],
    importantExpectations: [
      "Learners attend agreed live sessions and complete weekly independent lab practice.",
      "All practical exercises take place strictly inside authorized lab environments or supplied datasets.",
      "Progress depends on attendance, practice, prior background, and time invested outside live sessions.",
      "The curriculum and pacing may be adjusted after the baseline assessment while preserving six-month objectives.",
    ],
    labAccessNote:
      "Tool access depends on available lab environments, licensing, and cloud costs. Paid subscriptions, cloud infrastructure, and external certification exam fees are not included unless separately agreed in writing.",
    brochure: {
      status: "available",
      pdfUrl: "/brochures/soc-analyst-cyber-defense-bootcamp-brochure.pdf",
      viewUrl: "/programs/soc-analyst/brochure",
      fileName: "THS_SOC_Analyst_Cyber_Defense_Bootcamp_Brochure.pdf",
      summary: "Complete 24-week syllabus, 8 projects, tool stack, baseline check & tri-market tuition (PDF).",
    },
    seoTitle: "SOC Analyst & Cyber Defense Bootcamp | 24-Week Online Training",
    seoDescription:
      "24-week (~168 hour) live online SOC Analyst & Cyber Defense Bootcamp covering Wireshark, Windows/Linux logs, Active Directory, Splunk SPL, Microsoft Sentinel KQL, MITRE ATT&CK, and 8 portfolio projects. USA $999 · UK £999 · India ₹39,999.",
    icon: ShieldCheck,
  },
  {
    slug: "ethical-hacking",
    code: "EHC",
    title: "Ethical Hacking & Penetration Testing Bootcamp",
    shortTitle: "Ethical Hacking & Penetration Testing",
    domain: "Offensive Security & Pentesting",
    tagline: "Scope engagements. Validate vulnerabilities. Write actionable pentest reports.",
    shortDescription:
      "A 24-week live online bootcamp building authorized offensive security and penetration testing skills across Kali Linux, Nmap, OSINT/Shodan, Nessus/OpenVAS, Burp Suite, OWASP Top 10, Metasploit, and privilege escalation.",
    fullDescription:
      "Structured for motivated beginners, IT professionals, and aspiring penetration testers, this 24-week (~168-hour) program follows a ~70% practical / 30% theory rhythm inside isolated authorized labs. Starting with a 45–60 minute baseline assessment to calibrate Months 1–2, learners progress through networking, Linux & Bash scripting, password auditing, vulnerability scanning, web app testing, lab exploitation, and a full capstone penetration test report.",
    duration: "6 Months",
    durationWeeksLabel: "24 Weeks · ~7 Hours/Week",
    regularPriceUsd: 1499,
    introductoryPriceUsd: 999,
    savingsUsd: 500,
    availability: "Enrollment open",
    skillHighlights: [
      "~168 total hours (24 weeks, ~7 hrs/week, 70% authorized hands-on labs)",
      "Recon, vulnerability scanning & web app testing (Nmap, Nessus/OpenVAS, Burp Suite, OWASP ZAP)",
      "Exploitation, privilege escalation & 8 documented offensive assessment projects",
      "45–60 min baseline skills check + capstone pentest report & technical viva",
    ],
    whoShouldEnroll: [
      "Beginners and students seeking a disciplined, legal pathway into offensive security",
      "IT and network administrators moving toward vulnerability assessment and penetration testing",
      "Career changers targeting entry-level penetration tester or vulnerability analyst roles",
      "Learners who want methodical testing and professional remediation reporting—not reckless scripts",
    ],
    targetRoles: [
      "Junior Penetration Tester",
      "Ethical Hacker (entry-level)",
      "Vulnerability Analyst",
      "Junior Security Consultant",
      "Application Security Associate",
    ],
    prerequisites: [
      "Basic computer knowledge; no prior cybersecurity experience required",
      "Complete the 45–60 minute baseline assessment before training to personalize the first two months",
      "A system capable of running isolated VirtualBox labs (Kali Linux and target VMs) plus ~7 hours weekly commitment",
    ],
    learningOutcomes: [
      "Explain how ethical hacking engagements are scoped, authorized, and governed by rules of engagement.",
      "Interpret network traffic in Wireshark and enumerate hosts and exposed services with Nmap and OSINT/Shodan.",
      "Work confidently across Linux, Windows, Bash scripting, PowerShell, and credential auditing tools (Hashcat, John the Ripper, GPG).",
      "Identify, manually validate, and prioritize vulnerabilities using Nessus/OpenVAS scanners and CVE/CVSS scoring.",
      "Test web applications against the OWASP Top 10 (SQLi, XSS, CSRF, LFI, broken access control) with Burp Suite Community and OWASP ZAP.",
      "Exploit authorized lab systems with Metasploit, explain Linux/Windows privilege escalation paths, and map defensive detections.",
      "Deliver a professional penetration test report with clear findings, evidence, risk ratings, and remediation guidance.",
    ],
    domainDistinctionsTitle: "Ethical Hacking vs. Vulnerability Assessment vs. Penetration Testing",
    domainDistinctionsIntro:
      "Hiring managers look for candidates who understand the legal and technical differences across security testing engagements. We train all three stages clearly.",
    domainDistinctions: [
      {
        term: "Ethical Hacking Foundations",
        roleInPractice: "Authorization, mindset & baseline hygiene (Months 1–2)",
        scopeAndOutput:
          "Working strictly inside written scope and rules of engagement—building isolated VirtualBox/Kali labs, understanding attacker vs. defender mindsets, and auditing credentials.",
      },
      {
        term: "Vulnerability Assessment",
        roleInPractice: "Broad discovery, scanning & CVSS triage (Month 3)",
        scopeAndOutput:
          "Using OSINT, Nmap, Nessus, and OpenVAS to inventory services, separate false positives from verified weaknesses, and produce a risk-prioritized remediation list.",
      },
      {
        term: "Penetration Testing",
        roleInPractice: "Controlled exploitation & impact proof (Months 4–6)",
        scopeAndOutput:
          "Chaining verified flaws (OWASP Top 10, Metasploit, privilege escalation) in authorized targets to prove business impact and deliver an executive + technical pentest report.",
      },
    ],
    months: [
      {
        month: "Month 1",
        title: "IT, Networking & Security Foundations",
        focus:
          "Build the networking and security fundamentals needed to understand how systems communicate and where weaknesses appear.",
        milestone: "Explain network communication and analyze basic packet captures.",
        topics: [
          "Week 01: Ethics, Scope, Rules of Engagement & VirtualBox/Kali/Windows Lab Setup",
          "Week 02: Networking Fundamentals (OSI, TCP/IP, IPv4/IPv6, subnetting, DNS/DHCP)",
          "Week 03: Protocols & Traffic Analysis (Wireshark TCP handshakes, unencrypted vs TLS)",
          "Week 04: Network Security Fundamentals (Firewalls, IDS/IPS, VPNs, WPA2/WPA3)",
        ],
        weeks: [
          {
            week: "Week 01",
            title: "Cybersecurity and ethical hacking fundamentals",
            topics: [
              "CIA Triad; threats, vulnerabilities, and risks; hacker categories (White, Grey, Black Hat).",
              "Ethical hacking phases, legal and ethical considerations, scope, and written authorization.",
            ],
            practicalWork: [
              "Set up a virtual lab with VirtualBox, Kali Linux, and a Windows VM.",
              "Review a sample rules-of-engagement document and identify the authorized scope.",
            ],
            output: "Build a working isolated lab and document its network layout.",
          },
          {
            week: "Week 02",
            title: "Networking fundamentals",
            topics: [
              "OSI and TCP/IP models; IPv4, IPv6, and subnetting basics.",
              "MAC, ARP, DNS, DHCP, routing, and switching concepts.",
            ],
            practicalWork: [
              "Use ipconfig / ifconfig, ping, traceroute, nslookup, and arp.",
              "Capture basic traffic in Wireshark and identify source/destination details.",
            ],
            output: "Document the path taken by a sample network communication.",
          },
          {
            week: "Week 03",
            title: "Protocols and traffic analysis",
            topics: [
              "TCP vs. UDP; TCP handshake; common ports and protocols.",
              "HTTP/HTTPS, DNS, SSH, FTP, SMTP, and TLS basics.",
            ],
            practicalWork: [
              "Use Wireshark to identify TCP handshakes and DNS queries.",
              "Inspect HTTP traffic in a safe sample capture and identify unusual connections.",
              "Compare encrypted and unencrypted protocols in a lab.",
            ],
            output: "Analyze a supplied PCAP and report notable traffic.",
          },
          {
            week: "Week 04",
            title: "Network security fundamentals",
            topics: [
              "Firewalls, IDS/IPS, VPNs, proxies, and network segmentation.",
              "Common network attacks, wireless security (WPA2/WPA3), and defensive controls.",
            ],
            practicalWork: [
              "Configure and test basic host firewall rules in a lab.",
              "Review sample IDS alerts and identify allowed, blocked, and unusual connections.",
            ],
            output: "Monthly assessment: explain a network scenario and identify suspicious traffic.",
          },
        ],
      },
      {
        month: "Month 2",
        title: "Linux, Windows & Password Security",
        focus:
          "Work confidently across Linux and Windows environments and understand how credentials are protected, audited, and attacked.",
        milestone: "Administer lab systems and explain password attack and defense concepts.",
        topics: [
          "Week 05: Linux Administration (users, groups, chmod/chown/chgrp, processes)",
          "Week 06: Linux Security & Bash Scripting (SSH, sudo hardening, automation)",
          "Week 07: Windows Admin & Security (Registry, Event Viewer, PowerShell, AD basics)",
          "Week 08: Password Security & Cryptography (Hashcat, John the Ripper, GPG, SSL/TLS)",
        ],
        weeks: [
          {
            week: "Week 05",
            title: "Linux administration",
            topics: [
              "Linux file system, users, groups, and permissions (chmod, chown, chgrp).",
              "Processes, services, package management, and command-line basics.",
            ],
            practicalWork: [
              "Create lab users and groups; inspect and change permissions.",
              "Review running processes and services; practice essential shell commands.",
            ],
            output: "Complete a Linux administration checklist with command explanations.",
          },
          {
            week: "Week 06",
            title: "Linux security and Bash scripting",
            topics: [
              "SSH, sudo, authentication, system logs, and system hardening basics.",
              "Bash scripting fundamentals and task automation.",
            ],
            practicalWork: [
              "Review authentication logs and identify failed SSH attempts.",
              "Write short Bash scripts to automate routine system checks.",
            ],
            output: "Submit a Bash script with a clear explanation of what it does.",
          },
          {
            week: "Week 07",
            title: "Windows administration and security",
            topics: [
              "Windows users and groups, services, Registry basics, and Event Viewer.",
              "PowerShell basics, Windows security settings, and Active Directory concepts.",
            ],
            practicalWork: [
              "Review Windows Security and System event logs.",
              "Use basic PowerShell commands to inspect users, services, and processes.",
              "Explore a controlled Active Directory lab or prepared dataset.",
            ],
            output: "Document a Windows system's users, services, and security settings.",
          },
          {
            week: "Week 08",
            title: "Password security and cryptography basics",
            topics: [
              "Hashing, salting, and encryption; symmetric and asymmetric cryptography; SSL/TLS basics.",
              "Password policies; brute-force and dictionary attack concepts.",
            ],
            practicalWork: [
              "Test password strength and crack sample hashes with Hashcat or John the Ripper on lab data.",
              "Encrypt and decrypt data with GPG.",
            ],
            output: "Monthly assessment: audit sample passwords/hashes and recommend a password policy.",
          },
        ],
      },
      {
        month: "Month 3",
        title: "Reconnaissance, Scanning & Vulnerability Assessment",
        focus:
          "Learn how authorized assessors discover systems and services, validate weaknesses, and prioritize remediation.",
        milestone: "Map a lab network and deliver a validated vulnerability assessment report.",
        topics: [
          "Week 09: Reconnaissance & OSINT (active vs. passive footprinting, Shodan)",
          "Week 10: Network Scanning & Enumeration (Nmap host, port, and service discovery)",
          "Week 11: Vulnerability Assessment (CVE/CVSS, Nessus, OpenVAS, misconfigurations)",
          "Week 12: Vulnerability Analysis & Reporting (manual validation, false-positive filtering)",
        ],
        weeks: [
          {
            week: "Week 09",
            title: "Reconnaissance and OSINT",
            topics: [
              "Active vs. passive reconnaissance and footprinting.",
              "OSINT sources, DNS and domain information, search techniques, and Shodan.",
            ],
            practicalWork: [
              "Collect public information about a permitted practice target.",
              "Organize findings into a structured reconnaissance summary.",
            ],
            output: "Prepare a reconnaissance report for a permitted target.",
          },
          {
            week: "Week 10",
            title: "Network scanning and enumeration",
            topics: [
              "Host discovery, port scanning, and service/version detection with Nmap.",
              "Basic enumeration of common services.",
            ],
            practicalWork: [
              "Run Nmap scans against lab systems and compare scan types.",
              "Identify open ports, running services, and exposed misconfigurations.",
            ],
            output: "Produce a network map and service inventory for a lab network.",
          },
          {
            week: "Week 11",
            title: "Vulnerability assessment",
            topics: [
              "Vulnerability assessment lifecycle and categories of weaknesses.",
              "CVE and CVSS fundamentals; Nessus and OpenVAS; security misconfigurations.",
            ],
            practicalWork: [
              "Run a vulnerability scan against a lab system.",
              "Interpret scan results and separate false positives from confirmed findings.",
            ],
            output: "Write a prioritized list of vulnerabilities with severity and reasoning.",
          },
          {
            week: "Week 12",
            title: "Vulnerability analysis and reporting",
            topics: [
              "Risk-based prioritization, evidence quality, and remediation advice.",
              "Writing clear, actionable vulnerability findings.",
            ],
            practicalWork: [
              "Validate selected findings manually in the lab.",
              "Draft finding descriptions with evidence, impact, and fixes.",
            ],
            output: "Month 3 Vulnerability Assessment: submit a validated VA report.",
          },
        ],
      },
      {
        month: "Month 4",
        title: "Web Application Security",
        focus:
          "Understand how web applications fail and practice testing HTTP workflows safely inside deliberately vulnerable labs.",
        milestone: "Find, validate, and document common OWASP Top 10 web vulnerabilities.",
        topics: [
          "Week 13: Web Fundamentals & OWASP Top 10 (HTTP requests/responses, cookies, sessions)",
          "Week 14: Injection & Cross-Site Scripting (SQLi, reflected/stored/DOM XSS)",
          "Week 15: Authentication, Sessions & Access Control (CSRF, LFI, broken access)",
          "Week 16: Burp Suite Community & OWASP ZAP Workflow (proxy, repeater, intruder, WAF/API)",
        ],
        weeks: [
          {
            week: "Week 13",
            title: "Web fundamentals and OWASP Top 10",
            topics: [
              "How websites work; web server and application architecture; HTTP requests and responses.",
              "Cookies, sessions, and the OWASP Top 10.",
            ],
            practicalWork: [
              "Inspect HTTP requests and responses in the browser and an intercepting proxy.",
              "Set up and explore a deliberately vulnerable web application.",
            ],
            output: "Map the main pages, inputs, and parameters of a vulnerable web app.",
          },
          {
            week: "Week 14",
            title: "Injection and cross-site scripting",
            topics: [
              "SQL Injection fundamentals and defensive parameterized handling.",
              "Cross-Site Scripting (XSS): reflected, stored, and DOM-based concepts.",
            ],
            practicalWork: [
              "Identify and demonstrate SQL injection in an authorized vulnerable lab.",
              "Demonstrate XSS and explain how input handling and encoding prevent it.",
            ],
            output: "Document one injection and one XSS finding with evidence and fixes.",
          },
          {
            week: "Week 15",
            title: "Authentication, sessions, and access control",
            topics: [
              "Authentication and session flaws; broken access control.",
              "Cross-Site Request Forgery (CSRF) and Local File Inclusion (LFI).",
            ],
            practicalWork: [
              "Test login and session handling in a vulnerable lab.",
              "Demonstrate CSRF and LFI and explain countermeasures.",
            ],
            output: "Write a short report on authentication and access-control weaknesses found.",
          },
          {
            week: "Week 16",
            title: "Burp Suite and web assessment workflow",
            topics: [
              "Burp Suite Community: proxy, repeater, and intruder concepts; OWASP ZAP overview.",
              "Web Application Firewalls, API security basics, and countermeasures.",
            ],
            practicalWork: [
              "Intercept and modify requests with Burp Suite.",
              "Scan a vulnerable web application and validate findings manually.",
            ],
            output: "Monthly assessment: complete a web application assessment of a lab target.",
          },
        ],
      },
      {
        month: "Month 5",
        title: "Exploitation & Post-Exploitation (Authorized Labs)",
        focus:
          "Practice how weaknesses are exploited in isolated labs so you can prove impact and advise defenders.",
        milestone: "Exploit authorized lab machines and document attack paths and detections.",
        topics: [
          "Week 17: Exploitation Fundamentals & Metasploit Framework",
          "Week 18: Linux & Windows Privilege Escalation Concepts",
          "Week 19: Post-Exploitation, Pivoting, Lateral Movement & Defender Detection",
          "Week 20: Wireless (WPA2/WPA3), Phishing Awareness & DoS Concepts",
        ],
        weeks: [
          {
            week: "Week 17",
            title: "Exploitation fundamentals",
            topics: [
              "Exploitation concepts, payloads, and the Metasploit framework.",
              "Matching vulnerabilities to exploits; exploit risks and safe lab practice.",
            ],
            practicalWork: [
              "Exploit a vulnerable lab machine using Metasploit.",
              "Record each step and the evidence collected.",
            ],
            output: "Write a step-by-step walkthrough of a lab exploitation.",
          },
          {
            week: "Week 18",
            title: "Privilege escalation",
            topics: [
              "Linux and Windows privilege escalation concepts.",
              "Common misconfigurations that enable escalation and how to fix them.",
            ],
            practicalWork: [
              "Enumerate a lab host for privilege escalation paths.",
              "Escalate privileges on a lab machine and document root cause.",
            ],
            output: "Document an escalation path and remediation steps.",
          },
          {
            week: "Week 19",
            title: "Post-exploitation and lateral movement concepts",
            topics: [
              "Post-exploitation phases: persistence, data access, and covering tracks (concepts and detection).",
              "Pivoting and lateral movement concepts; how blue teams detect them.",
            ],
            practicalWork: [
              "Demonstrate post-exploitation activity in an isolated lab.",
              "Identify the log evidence the activity leaves behind.",
            ],
            output: "Map an attack path and defensive detections for each step.",
          },
          {
            week: "Week 20",
            title: "Wireless, social engineering, and DoS concepts",
            topics: [
              "Wireless assessment concepts, WPA2/WPA3 weaknesses, and defenses.",
              "Social engineering and phishing awareness; DoS attack and detection concepts.",
            ],
            practicalWork: [
              "Review a wireless assessment scenario or captured sample data.",
              "Analyze a simulated phishing campaign in an authorized exercise.",
            ],
            output: "Month 5 Exploitation assessment: exploit and document a multi-step lab scenario.",
          },
        ],
      },
      {
        month: "Month 6",
        title: "Reporting, Capstone & Interview Preparation",
        focus:
          "Execute an end-to-end controlled lab penetration test, deliver a formal report and presentation, and prepare for interviews.",
        milestone: "Deliver the capstone pentest report, presentation, and pass final technical viva.",
        topics: [
          "Week 21: Penetration Testing Methodology, Scoping & Executive Report Design",
          "Week 22: End-to-End Controlled Lab Capstone Assessment",
          "Week 23: Final Report, Remediation Advice, Retesting & Portfolio Walkthrough",
          "Week 24: Capstone Presentation, Final Practical Exam & Mock Technical Interviews",
        ],
        weeks: [
          {
            week: "Week 21",
            title: "Penetration testing methodology and reporting",
            topics: [
              "Scoping, rules of engagement, methodology, and test planning.",
              "Report structure: executive summary, technical findings, risk ratings, and remediation.",
            ],
            practicalWork: [
              "Plan a capstone assessment and agree on its authorized scope.",
              "Draft a report template with severity ratings.",
            ],
            output: "Submit a capstone scope and test plan.",
          },
          {
            week: "Week 22",
            title: "Capstone assessment",
            topics: [
              "End-to-end assessment: reconnaissance, scanning, vulnerability assessment, exploitation, and evidence collection.",
            ],
            practicalWork: [
              "Perform the capstone assessment inside a controlled authorized lab.",
              "Collect evidence and maintain structured working notes throughout.",
            ],
            output: "Submit capstone evidence and working notes.",
          },
          {
            week: "Week 23",
            title: "Reporting, remediation, and portfolio",
            topics: [
              "Writing the final report; remediation verification and retesting.",
              "Resume, LinkedIn, and job-description analysis; presenting technical work honestly.",
            ],
            practicalWork: [
              "Finish and polish the capstone penetration test report and presentation.",
              "Prepare a portfolio walkthrough and map skills to target job descriptions.",
            ],
            output: "Submit the final report, presentation, and portfolio.",
          },
          {
            week: "Week 24",
            title: "Final assessment and mock interviews",
            topics: [
              "Comprehensive review of networking, Linux/Windows, scanning, web security, exploitation, and reporting.",
            ],
            practicalWork: [
              "Present the capstone assessment and defend each finding.",
              "Participate in a mock technical interview and scenario discussion.",
            ],
            output: "Final practical examination, technical viva, and development feedback.",
          },
        ],
      },
    ],
    tools: [
      "Kali Linux",
      "VirtualBox",
      "Windows",
      "Linux",
      "Bash",
      "PowerShell",
      "Nmap",
      "Wireshark",
      "Shodan",
      "Nessus",
      "OpenVAS",
      "Burp Suite Community",
      "OWASP ZAP",
      "Metasploit",
      "Hashcat",
      "John the Ripper",
      "GPG",
      "OWASP Top 10 / CVE / CVSS",
    ],
    toolCategories: [
      {
        area: "Lab environment",
        tools: "VirtualBox, Kali Linux, Windows VM",
        purpose: "Isolated, authorized practice environment with controlled target machines.",
      },
      {
        area: "Operating systems",
        tools: "Linux, Windows, Bash, PowerShell",
        purpose: "Manage permissions, logs, and automate repetitive assessment checks.",
      },
      {
        area: "Network analysis",
        tools: "Wireshark, Nmap",
        purpose: "Inspect traffic, discover live hosts, and enumerate open services.",
      },
      {
        area: "Reconnaissance",
        tools: "OSINT techniques, Shodan",
        purpose: "Gather public exposure data for permitted targets responsibly.",
      },
      {
        area: "Vulnerability scanning",
        tools: "Nessus, OpenVAS",
        purpose: "Identify, manually validate, and rate weaknesses using CVE and CVSS.",
      },
      {
        area: "Web app testing",
        tools: "Burp Suite Community, OWASP ZAP",
        purpose: "Intercept, tamper with, and audit web requests inside vulnerable labs.",
      },
      {
        area: "Exploitation",
        tools: "Metasploit",
        purpose: "Verify exploitability on authorized targets and trace impact paths.",
      },
      {
        area: "Passwords & crypto",
        tools: "Hashcat, John the Ripper, GPG",
        purpose: "Test password policy resilience and cryptographic workflows in labs.",
      },
      {
        area: "Frameworks & standards",
        tools: "OWASP Top 10, CVE, CVSS",
        purpose: "Classify security weaknesses and assign reproducible risk ratings.",
      },
    ],
    handsOnProjects: [
      "01. Network traffic investigation (PCAP & Wireshark)",
      "02. Linux and Windows system hardening audit",
      "03. Password security & hash audit (Hashcat / John the Ripper)",
      "04. Reconnaissance and service mapping report (OSINT & Nmap)",
      "05. Vulnerability assessment & CVSS triage (Nessus / OpenVAS)",
      "06. Web application security assessment (Burp Suite / OWASP Top 10)",
      "07. Authorized lab exploitation & privilege escalation (Metasploit)",
      "08. Capstone: end-to-end penetration test report & presentation",
    ],
    portfolioProjects: [
      {
        number: "01",
        title: "Network traffic investigation",
        summary:
          "Analyze a supplied PCAP using Wireshark; identify key conversations, DNS requests, ports, and unusual connections; document evidence.",
      },
      {
        number: "02",
        title: "Linux and Windows system audit",
        summary:
          "Review users, permissions, services, and logs on lab systems; identify weak settings and recommend hardening steps.",
      },
      {
        number: "03",
        title: "Password security audit",
        summary:
          "Test password strength and crack sample hashes on lab data; evaluate results and recommend an enforceable password policy.",
      },
      {
        number: "04",
        title: "Reconnaissance and scanning report",
        summary:
          "Use OSINT techniques and Nmap against a permitted target to map hosts, open ports, and services; document findings cleanly.",
      },
      {
        number: "05",
        title: "Vulnerability assessment",
        summary:
          "Scan a lab system with Nessus or OpenVAS, validate findings manually, and prioritize remediation using CVSS.",
      },
      {
        number: "06",
        title: "Web application assessment",
        summary:
          "Test a deliberately vulnerable web application for OWASP Top 10 issues using Burp Suite; document reproducible steps and fixes.",
      },
      {
        number: "07",
        title: "Exploitation and privilege escalation",
        summary:
          "Exploit a lab machine with Metasploit, escalate privileges safely, and document the attack path and remediation.",
      },
      {
        number: "08",
        title: "Capstone: full penetration test report",
        summary:
          "Run an end-to-end assessment of a controlled lab environment and deliver an executive + technical report and presentation.",
      },
    ],
    projectReportStructure: [
      "Short objective",
      "Lab setup or dataset",
      "Steps performed",
      "Evidence (commands, screenshots, log excerpts)",
      "Findings",
      "Limitations",
      "Recommendations",
    ],
    assessments: [
      {
        name: "Knowledge check",
        timing: "Weekly",
        reviewed: "Understanding of security testing principles, scoping, and terminology.",
      },
      {
        name: "Practical assignment",
        timing: "Weekly",
        reviewed: "Ability to run lab tooling responsibly and explain results.",
      },
      {
        name: "Monthly review",
        timing: "End of each month (M1–M6)",
        reviewed: "Technical depth, lab performance, and structured report writing.",
      },
      {
        name: "Vulnerability assessment",
        timing: "Month 3",
        reviewed: "Scanning accuracy, false-positive filtering, CVSS prioritization, and VA report clarity.",
      },
      {
        name: "Exploitation assessment",
        timing: "Month 5",
        reviewed: "Controlled lab exploitation, privilege escalation evidence, and remediation advice.",
      },
      {
        name: "Capstone & final assessment",
        timing: "Month 6",
        reviewed: "Full lab pentest report, presentation defense, and mock interview.",
      },
    ],
    progressIndicators: [
      "Can the learner explain why an assessment is authorized and what lies inside vs. outside scope?",
      "Can the learner execute a scan and interpret service output accurately?",
      "Can the learner separate a confirmed finding from an automated false positive?",
      "Can the learner demonstrate how a flaw is exploited in a lab and specify the exact code/config fix?",
      "Can the learner distinguish verified evidence from assumptions inside a report?",
      "Can the learner write a clear, reproducible finding with actionable remediation guidance?",
    ],
    baselineCheck: {
      duration: "45–60 minutes before training",
      purpose:
        "Assesses existing networking, Linux, Windows, and scripting familiarity so Months 1 and 2 move at the right speed without skipping critical authorization habits.",
      areas: [
        {
          area: "Networking",
          checkQuestion:
            "Can the learner explain TCP/IP, DNS, common ports, subnetting, and basic packet flow?",
        },
        {
          area: "Linux",
          checkQuestion:
            "Has the learner used the Linux command line, users, permissions, and logs?",
        },
        {
          area: "Windows",
          checkQuestion:
            "Can the learner navigate Windows settings, Event Viewer, and basic PowerShell?",
        },
        {
          area: "Scripting",
          checkQuestion:
            "Is the learner comfortable reading or writing basic Bash or Python scripts?",
        },
        {
          area: "Security",
          checkQuestion:
            "Has the learner used network scanners, vulnerable labs, or capture-the-flag platforms?",
        },
        {
          area: "Availability",
          checkQuestion:
            "Can the learner commit approximately seven hours each week, including independent practice?",
        },
        {
          area: "Career target",
          checkQuestion:
            "Which offensive or AppSec roles is the learner targeting, and when do they plan to apply?",
        },
      ],
    },
    capstone: {
      title: "Capstone Penetration Test Report & Viva",
      description:
        "Scope and execute an authorized end-to-end penetration test against an isolated lab environment—reconnaissance, scanning, vulnerability validation, controlled exploitation, privilege escalation, and executive + technical reporting—then present and defend your findings in a mock interview.",
      interviewFramework: ["Scope", "Recon", "Finding", "Impact", "Fix"],
    },
    deliveryFormat: {
      mode: "Live online instruction, guided labs & independent practice",
      schedule: "Live weekend sessions across 24 weeks (6 months)",
      weeklyCommitment: "Approximately 7 hours per week (~168 total hours)",
      practicalRatio: "Approximately 70% practical work and 30% theory",
      totalHours: "~168 total learning hours over 24 weeks",
      instructorHours: "~96 hrs instructor-led (3 hrs technical sessions + 1 hr guided lab weekly)",
      independentHours: "~72 hrs independent work (2 hrs lab practice + 1 hr assignment/revision weekly)",
      approach:
        "All offensive testing runs strictly inside authorized virtual labs with 8 documented assessment projects and formal Month 6 viva evaluation.",
    },
    careerSupport,
    careerActivities: [
      "Review junior pentester and vulnerability analyst job descriptions for recurring technical requirements.",
      "Map lab findings and projects honestly to requirements without overclaiming tools.",
      "Build an evidence-based resume and LinkedIn profile anchored in reproducible lab reports.",
      "Practice presenting technical findings using Scope → Recon → Finding → Impact → Fix.",
      "Complete technical and scenario-based mock interviews.",
    ],
    expectedDeliverables: [
      "24-week learning roadmap and completed weekly assignments",
      "Practical lab notes and verified evidence from guided exercises",
      "Selected assessment reports: network traffic, OS audit, scanning, vulnerability assessment, web application, and exploitation",
      "Full capstone penetration test report and walkthrough presentation",
      "Portfolio showcase demonstrating the learner's own documented findings",
      "Resume, LinkedIn, final assessment, and mock interview feedback",
    ],
    importantExpectations: [
      "Learners attend live sessions and complete weekly independent practice.",
      "Practical exercises are performed ONLY in authorized lab environments or deliberately vulnerable targets—never against unauthorized systems.",
      "Progress depends on attendance, practice, prior knowledge, and independent study time.",
      "Curriculum pacing may be adjusted after the baseline assessment while preserving six-month learning objectives.",
    ],
    labAccessNote:
      "Tool access depends on available lab environments, licensing, and cloud costs. Paid third-party software subscriptions, cloud infrastructure, and certification exam fees are not included by default unless separately agreed in writing. All labs use authorized local VMs and deliberately vulnerable targets.",
    brochure: {
      status: "available",
      pdfUrl: "/brochures/ethical-hacking-penetration-testing-bootcamp-brochure.pdf",
      viewUrl: "/programs/ethical-hacking/brochure",
      fileName: "THS_Ethical_Hacking_Penetration_Testing_Bootcamp_Brochure.pdf",
      summary: "Complete 24-week syllabus, 8 projects, tool stack, baseline check & tri-market tuition (PDF).",
    },
    seoTitle: "Ethical Hacking & Penetration Testing Bootcamp | 24-Week Online Training",
    seoDescription:
      "24-week (~168 hour) live online Ethical Hacking & Penetration Testing Bootcamp covering Kali Linux, Nmap, Shodan, Nessus/OpenVAS, Burp Suite, OWASP Top 10, Metasploit, and 8 assessment projects. USA $999 · UK £999 · India ₹39,999.",
    icon: Radar,
  },
  {
    slug: "data-science-ai",
    code: "DSA",
    title: "Data Science & AI Career Bootcamp",
    shortTitle: "Data Science & AI",
    domain: "Data Science & Applied AI",
    tagline: "Turn messy datasets into structured analysis, models, and defendable business insight.",
    shortDescription:
      "A six-month live online bootcamp developing practical data analysis, Python, SQL, visualization, machine learning with scikit-learn, Power BI, and applied generative AI workflows.",
    fullDescription:
      "Structured across six months of live online weekend sessions and hands-on assignments, this program builds data analytics and machine learning fluency from scratch. Learners start with Python fundamentals before moving into NumPy, Pandas, SQL querying, statistics, Matplotlib/Seaborn, Power BI dashboards, scikit-learn modeling, and applied generative AI workflows—culminating in an end-to-end capstone portfolio project.",
    duration: "6 Months",
    durationWeeksLabel: "6 Months · Live Weekend Sessions",
    regularPriceUsd: 1499,
    introductoryPriceUsd: 999,
    savingsUsd: 500,
    availability: "Enrollment open",
    skillHighlights: [
      "Python, NumPy, Pandas, and SQL taught from first principles",
      "Exploratory data analysis, statistics, Matplotlib, Seaborn & Power BI",
      "Supervised & unsupervised machine learning with scikit-learn",
      "Applied generative AI tools and a defendable portfolio capstone",
    ],
    whoShouldEnroll: [
      "Beginners starting a career in data analytics, data science, or applied AI",
      "Business analysts and working professionals formalizing Python, SQL, and ML workflows",
      "Career changers targeting entry-level data analyst or junior data scientist roles",
      "Recent graduates who want cleaned datasets, dashboards, and evaluated models to show hiring teams",
    ],
    targetRoles: [
      "Junior Data Analyst",
      "Junior Data Scientist",
      "Business Intelligence & Analytics Associate",
      "Applied AI / Analytics Practitioner",
    ],
    prerequisites: [
      "Basic computer literacy; no prior programming required—Python starts from fundamentals in Month 1",
      "Familiarity with spreadsheets is helpful but not required",
      "A laptop capable of running Python, Jupyter Notebook, and Power BI Desktop (or compatible cloud tools)",
    ],
    learningOutcomes: [
      "Write Python programs using clean data structures and reproducible notebooks.",
      "Load, clean, join, and audit real datasets with NumPy, Pandas, and SQL.",
      "Analyze distributions, variance, and relationships using statistics, Matplotlib, and Seaborn.",
      "Build interactive executive dashboards and reporting views in Power BI.",
      "Train, tune, and evaluate supervised and unsupervised machine learning models with scikit-learn.",
      "Apply generative AI tools responsibly inside documented practical workflows and defend a full capstone project.",
    ],
    domainDistinctionsTitle: "How Data Analytics, Machine Learning & Applied AI Connect",
    domainDistinctionsIntro:
      "Clear data work requires knowing when clean SQL and exploratory analysis answer a question—and when predictive modeling adds real value.",
    domainDistinctions: [
      {
        term: "Data Wrangling & Exploratory Analytics",
        roleInPractice: "Cleaning, SQL querying & visual storytelling (Months 1–3)",
        scopeAndOutput:
          "Using Python, Pandas, SQL, statistics, and Power BI to turn raw, incomplete tables into accurate visual findings.",
      },
      {
        term: "Machine Learning Modeling",
        roleInPractice: "Feature engineering & model evaluation (Month 4)",
        scopeAndOutput:
          "Building supervised and unsupervised models in scikit-learn with transparent validation metrics rather than black-box claims.",
      },
      {
        term: "Applied Generative AI Workflows",
        roleInPractice: "Documented practical AI integration (Months 5–6)",
        scopeAndOutput:
          "Evaluating where generative AI assists analysis and reporting responsibly alongside human verification in a capstone project.",
      },
    ],
    months: [
      {
        month: "Month 1",
        title: "Python & Programming Foundations",
        focus: "Build programming logic and clean data structures in Python from scratch.",
        milestone: "Complete foundational Python exercises in a configured Jupyter environment.",
        topics: [
          "Python Programming Fundamentals",
          "Data Structures & Control Flow",
          "Functions & Modular Scripts",
          "Jupyter & Local Development Setup",
        ],
      },
      {
        month: "Month 2",
        title: "Data Wrangling & SQL Fundamentals",
        focus: "Work confidently with messy real-world datasets and relational databases.",
        milestone: "Clean a raw dataset and query structured records with SQL.",
        topics: [
          "NumPy & Array Operations",
          "Pandas DataFrames & Cleaning",
          "Exploratory Data Analysis (EDA)",
          "SQL & Database Fundamentals",
        ],
      },
      {
        month: "Month 3",
        title: "Statistics, Visualization & Business Intelligence",
        focus: "Communicate quantitative findings clearly through statistics and BI dashboards.",
        milestone: "Publish an interactive Power BI and statistical visualization report.",
        topics: [
          "Statistics & Probability Foundations",
          "Data Visualization Principles",
          "Matplotlib & Seaborn",
          "Power BI Interactive Dashboards",
        ],
      },
      {
        month: "Month 4",
        title: "Machine Learning with scikit-learn",
        focus: "Train, validate, and evaluate predictive models responsibly.",
        milestone: "Compare baseline vs. engineered models with clear evaluation metrics.",
        topics: [
          "Machine Learning Fundamentals",
          "Supervised Learning (Regression & Classification)",
          "Unsupervised Learning (Clustering & Dimensionality)",
          "Feature Engineering & Model Evaluation (scikit-learn)",
        ],
      },
      {
        month: "Month 5",
        title: "Generative AI & Applied Case Studies",
        focus: "Apply analytics, ML, and generative AI tools across real-world scenarios.",
        milestone: "Document an applied data and AI workflow case study.",
        topics: [
          "Generative AI Fundamentals",
          "Applied AI Tools & Practical Workflows",
          "End-to-End Data Science Projects",
          "Real-World Case Studies",
        ],
      },
      {
        month: "Month 6",
        title: "Capstone Portfolio & Interview Preparation",
        focus: "Deliver an original portfolio capstone project and prepare for technical interviews.",
        milestone: "Present and defend your capstone project in a mock interview setting.",
        topics: [
          "Capstone Data Science Project",
          "GitHub & Portfolio Documentation",
          "Resume & LinkedIn Positioning",
          "Technical Interview Preparation",
        ],
      },
    ],
    tools: [
      "Python",
      "Jupyter Notebook",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "scikit-learn",
      "SQL",
      "Power BI",
      "Generative AI tools",
    ],
    toolCategories: [
      {
        area: "Core programming",
        tools: "Python, Jupyter Notebook",
        purpose: "Write reproducible data pipelines and documented analyses.",
      },
      {
        area: "Data & querying",
        tools: "NumPy, Pandas, SQL",
        purpose: "Clean, transform, join, and summarize relational and tabular datasets.",
      },
      {
        area: "Statistics & BI",
        tools: "Matplotlib, Seaborn, Power BI",
        purpose: "Explore distributions and build stakeholder-ready dashboards.",
      },
      {
        area: "Machine learning & AI",
        tools: "scikit-learn, Generative AI tools",
        purpose: "Train/evaluate ML models and integrate applied AI tools responsibly.",
      },
    ],
    handsOnProjects: [
      "Clean, audit, and analyze messy real-world datasets end to end",
      "Design relational SQL queries and interactive Power BI dashboards",
      "Train, evaluate, and document classification & regression models with scikit-learn",
      "Apply generative AI tools inside a structured practical workflow",
    ],
    portfolioProjects: [
      {
        number: "01",
        title: "Messy Dataset Audit & EDA Report",
        summary:
          "Load, clean, validate, and explore a real-world dataset using Python, NumPy, and Pandas with clear findings and caveats.",
      },
      {
        number: "02",
        title: "SQL Analysis & Power BI Dashboard",
        summary:
          "Write analytical SQL queries and build an interactive Power BI dashboard answering concrete business questions.",
      },
      {
        number: "03",
        title: "Supervised & Unsupervised ML Study",
        summary:
          "Engineer features, train baseline and tuned models in scikit-learn, and document evaluation metrics honestly.",
      },
      {
        number: "04",
        title: "Capstone Data Science & AI Project",
        summary:
          "Deliver a complete end-to-end dataset, model evaluation, visual report, and applied AI workflow ready to defend in interviews.",
      },
    ],
    capstone: {
      title: "Capstone Data Science & AI Portfolio Project",
      description:
        "Take a real dataset from raw files to defendable insight: clean and explore the data, engineer features, train and evaluate machine learning models in scikit-learn, visualize results cleanly, and present the full analysis in a portfolio project built for interviews.",
    },
    deliveryFormat: {
      mode: "Live instructor-led online sessions & guided projects",
      schedule: "Weekend live sessions across 6 months",
      weeklyCommitment: "Live weekend instruction plus guided assignments and project work",
      practicalRatio: "Hands-on coding, SQL, BI, and modeling practice throughout all 6 months",
      approach:
        "Structured six-month curriculum progressing from Python basics through real datasets, Power BI, scikit-learn, applied AI, and a final capstone defense.",
    },
    careerSupport,
    labAccessNote:
      "Learners work with local free/open tooling (Python, Jupyter, scikit-learn, Power BI Desktop) or available cloud notebooks. Paid third-party cloud compute or external certification fees are not included unless separately agreed in writing.",
    brochure: {
      status: "available",
      pdfUrl: "/brochures/data-science-ai-career-bootcamp-brochure.pdf",
      viewUrl: "/programs/data-science-ai/brochure",
      fileName: "THS_Data_Science_AI_Career_Bootcamp_Brochure.pdf",
      summary:
        "Verified 6-month curriculum, 4 portfolio projects, tool stack, capstone & tri-market tuition (PDF).",
    },
    seoTitle: "Data Science & AI Career Bootcamp | 6-Month Live Online Training",
    seoDescription:
      "Six-month live online Data Science & AI Career Bootcamp covering Python, Pandas, SQL, statistics, Power BI, scikit-learn machine learning, and generative AI with a portfolio capstone. USA $999 · UK £999 · India ₹39,999.",
    icon: BrainCircuit,
  },
];

export const flagshipPrograms = programs;

export function getProgramBySlug(slug: string) {
  return programs.find((program) => program.slug === slug);
}
