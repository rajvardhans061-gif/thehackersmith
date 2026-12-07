import {
  BrainCircuit,
  Radar,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type ProgramDomain = "Cybersecurity" | "Ethical Hacking" | "Data Science & AI";

export type ProgramMonth = {
  month: string;
  title: string;
  focus: string;
  topics: string[];
};

export type CareerSupportService = {
  title: string;
  description: string;
};

export type ProgramDeliveryFormat = {
  mode: string;
  schedule: string;
  approach: string;
};

export type Program = {
  slug: string;
  title: string;
  domain: ProgramDomain;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  duration: "6 Months";
  regularPriceUsd: number;
  introductoryPriceUsd: number;
  savingsUsd: number;
  availability: "Enrollment open";
  skillHighlights: string[];
  whoShouldEnroll: string[];
  prerequisites: string[];
  learningOutcomes: string[];
  months: ProgramMonth[];
  tools: string[];
  handsOnProjects: string[];
  capstone: { title: string; description: string };
  deliveryFormat: ProgramDeliveryFormat;
  careerSupport: CareerSupportService[];
  seoTitle: string;
  seoDescription: string;
  icon: LucideIcon;
};

const careerSupport: CareerSupportService[] = [
  {
    title: "Resume and Portfolio Guidance",
    description:
      "Get practical feedback on presenting your projects, skills, and learning journey in a resume and portfolio that recruiters can evaluate quickly.",
  },
  {
    title: "LinkedIn Profile Optimization",
    description:
      "Learn how to communicate your technical focus and project work clearly so your profile supports your job search.",
  },
  {
    title: "Technical Interview Preparation",
    description:
      "Practice explaining technical concepts and walking through your capstone project in a structured mock-interview setting.",
  },
  {
    title: "Job-Search Strategy",
    description:
      "Receive guidance on researching roles, targeting applications, and running a practical, organized job search.",
  },
];

const weekendZoomDelivery: ProgramDeliveryFormat = {
  mode: "Live instructor-led online sessions",
  schedule: "Weekend sessions across six months",
  approach:
    "Hands-on practical learning, guided assignments, instructor feedback, and assessment throughout the program.",
};

export const programs: Program[] = [
  {
    slug: "soc-analyst",
    title: "SOC Analyst Career Accelerator",
    domain: "Cybersecurity",
    tagline: "Defend networks. Investigate threats. Start a security operations career.",
    shortDescription:
      "Develop practical cybersecurity operations skills and prepare for entry-level SOC Analyst opportunities through a structured six-month pathway.",
    fullDescription:
      "A career-focused, six-month program covering IT and networking foundations, security operations, SIEM tooling, log analysis, threat detection, and incident response. You will build a working SOC lab, investigate realistic security events, and finish with a capstone investigation project and interview preparation for entry-level SOC Analyst roles.",
    duration: "6 Months",
    regularPriceUsd: 1499,
    introductoryPriceUsd: 999,
    savingsUsd: 500,
    availability: "Enrollment open",
    skillHighlights: [
      "SIEM analysis with Splunk and Microsoft Sentinel",
      "Log analysis, monitoring, and threat detection",
      "Incident response and SOC investigation workflows",
      "MITRE ATT&CK, EDR, and network traffic analysis",
    ],
    whoShouldEnroll: [
      "Beginners who want to enter cybersecurity through defensive security",
      "IT support and networking professionals moving into security operations",
      "Career changers targeting entry-level SOC Analyst roles",
      "Recent graduates who want hands-on, practical security skills",
    ],
    prerequisites: [
      "Basic computer literacy and comfort working with operating systems",
      "No prior cybersecurity experience required — networking fundamentals are taught in Month 1",
      "A laptop that can run virtual machines or free cloud-based lab tools",
    ],
    learningOutcomes: [
      "Apply networking, Windows, Linux, and Active Directory fundamentals in practical security exercises.",
      "Use SIEM platforms including Splunk (SPL) and Microsoft Sentinel (KQL) to investigate security events.",
      "Analyze Windows Event Logs and Sysmon telemetry to detect suspicious activity.",
      "Use MITRE ATT&CK to structure threat detection and investigation context.",
      "Perform guided incident response and digital forensics tasks in authorized labs.",
      "Complete a capstone SOC investigation and prepare for SOC Analyst interviews.",
    ],
    months: [
      {
        month: "Month 1",
        title: "Foundations",
        focus: "Build the IT and networking base every SOC analyst relies on.",
        topics: [
          "IT and Networking Fundamentals",
          "TCP/IP, DNS, HTTP/HTTPS",
          "Windows Fundamentals",
          "Linux Fundamentals",
        ],
      },
      {
        month: "Month 2",
        title: "Core Technical Skills",
        focus: "Understand identity infrastructure and how a SOC actually operates.",
        topics: [
          "Active Directory Fundamentals",
          "Security Operations Center Fundamentals",
          "SIEM Concepts",
          "Security monitoring workflows",
        ],
      },
      {
        month: "Month 3",
        title: "Tools and Technologies",
        focus: "Get hands-on with the SIEM and telemetry tools used in real SOCs.",
        topics: [
          "Splunk and SPL",
          "Microsoft Sentinel and KQL",
          "Sysmon",
          "Log Analysis and Monitoring",
        ],
      },
      {
        month: "Month 4",
        title: "Advanced Practical Skills",
        focus: "Detect, investigate, and respond to realistic threats.",
        topics: [
          "Threat Detection",
          "Incident Response",
          "Digital Forensics Fundamentals",
          "MITRE ATT&CK Framework",
          "Endpoint Detection and Response (EDR)",
          "Wireshark",
        ],
      },
      {
        month: "Month 5",
        title: "Real-World Projects",
        focus: "Run security monitoring and investigations end to end.",
        topics: [
          "Security Monitoring Labs",
          "Practical SOC Investigations",
          "Real-world case studies",
          "Detection documentation",
        ],
      },
      {
        month: "Month 6",
        title: "Capstone, Portfolio and Interview Preparation",
        focus: "Prove your skills and prepare for the hiring process.",
        topics: [
          "Capstone SOC Project",
          "Portfolio development",
          "Resume and LinkedIn guidance",
          "Interview Preparation",
        ],
      },
    ],
    tools: [
      "Splunk",
      "Microsoft Sentinel",
      "KQL",
      "Sysmon",
      "Wireshark",
      "Windows Event Logs",
      "VirtualBox / VMware",
      "Linux and Windows VMs",
    ],
    handsOnProjects: [
      "Build a home SOC lab with Windows and Linux virtual machines",
      "Write SPL and KQL detection queries against realistic log data",
      "Investigate simulated phishing, brute-force, and malware alert scenarios",
      "Map investigation findings to MITRE ATT&CK techniques",
    ],
    capstone: {
      title: "Capstone SOC Investigation",
      description:
        "Run a complete end-to-end investigation: detect suspicious activity across logs and endpoint telemetry, build a timeline, map findings to MITRE ATT&CK, and present your analysis and response recommendations in a professional investigation report.",
    },
    deliveryFormat: weekendZoomDelivery,
    careerSupport,
    seoTitle: "SOC Analyst Training & Course | 6-Month Career Accelerator | The Hacker Smith",
    seoDescription:
      "Six-month SOC Analyst training with hands-on SIEM labs in Splunk and Microsoft Sentinel, threat detection, incident response, a capstone investigation, and interview preparation. Introductory pricing $999.",
    icon: ShieldCheck,
  },
  {
    slug: "ethical-hacking",
    title: "Ethical Hacking Career Accelerator",
    domain: "Ethical Hacking",
    tagline: "Think like an attacker. Test like a professional. Report like an expert.",
    shortDescription:
      "Build practical offensive security and penetration testing skills through structured learning and hands-on security labs.",
    fullDescription:
      "A structured six-month pathway into authorized offensive security. You will progress from networking and Linux foundations through reconnaissance, vulnerability assessment, web application security, and exploitation fundamentals — practicing every technique in authorized lab environments and finishing with a full capstone penetration test and professional reporting.",
    duration: "6 Months",
    regularPriceUsd: 1499,
    introductoryPriceUsd: 999,
    savingsUsd: 500,
    availability: "Enrollment open",
    skillHighlights: [
      "Reconnaissance, OSINT, and Nmap vulnerability assessment",
      "Web application security testing with Burp Suite",
      "Exploitation and privilege escalation fundamentals",
      "Professional findings reporting and documentation",
    ],
    whoShouldEnroll: [
      "Beginners who want a structured path into offensive security",
      "IT and networking professionals moving into penetration testing",
      "Career changers targeting VAPT and security testing roles",
      "Learners who prefer hands-on labs over theory-only courses",
    ],
    prerequisites: [
      "Basic computer literacy and willingness to work in the command line",
      "No prior security experience required — networking and Linux fundamentals are taught in Month 1",
      "A laptop capable of running Kali Linux in a virtual machine",
    ],
    learningOutcomes: [
      "Conduct structured information gathering, OSINT, and reconnaissance in authorized environments.",
      "Perform network and vulnerability assessment with Nmap and complementary tooling.",
      "Assess web applications against the OWASP Top 10 using Burp Suite.",
      "Understand SQL Injection, Cross-Site Scripting, and authentication/authorization testing in labs.",
      "Use Metasploit and explain exploitation, privilege escalation, and Active Directory security fundamentals.",
      "Document findings and write professional penetration testing reports.",
    ],
    months: [
      {
        month: "Month 1",
        title: "Foundations",
        focus: "Master the networking, Linux, and Windows base for offensive security.",
        topics: [
          "Networking Fundamentals",
          "Linux and Kali Linux",
          "Windows Security Fundamentals",
          "Lab setup and authorization principles",
        ],
      },
      {
        month: "Month 2",
        title: "Core Technical Skills",
        focus: "Learn to gather information and assess targets methodically.",
        topics: [
          "Information Gathering",
          "OSINT",
          "Reconnaissance",
          "Nmap",
          "Vulnerability Assessment",
        ],
      },
      {
        month: "Month 3",
        title: "Tools and Technologies",
        focus: "Test web applications like a professional tester.",
        topics: [
          "Web Application Security",
          "OWASP Top 10",
          "Burp Suite",
          "SQL Injection",
          "Cross-Site Scripting (XSS)",
          "Authentication and Authorization Testing",
        ],
      },
      {
        month: "Month 4",
        title: "Advanced Practical Skills",
        focus: "Understand exploitation and post-exploitation in authorized labs.",
        topics: [
          "Metasploit",
          "Exploitation Fundamentals",
          "Privilege Escalation",
          "Active Directory Security Fundamentals",
          "Web Application Penetration Testing",
        ],
      },
      {
        month: "Month 5",
        title: "Real-World Projects",
        focus: "Run full test cycles and document them professionally.",
        topics: [
          "Practical Security Labs",
          "Reporting and Documentation",
          "Remediation guidance",
          "Real-world case studies",
        ],
      },
      {
        month: "Month 6",
        title: "Capstone, Portfolio and Interview Preparation",
        focus: "Prove your skills with a full authorized penetration test.",
        topics: [
          "Capstone Penetration Testing Project",
          "Portfolio development",
          "Resume and LinkedIn guidance",
          "Interview Preparation",
        ],
      },
    ],
    tools: [
      "Kali Linux",
      "Nmap",
      "Burp Suite",
      "Metasploit",
      "OWASP ZAP",
      "Wireshark",
      "VirtualBox / VMware",
      "Authorized vulnerable lab platforms",
    ],
    handsOnProjects: [
      "Build a personal penetration testing lab with Kali Linux and vulnerable targets",
      "Complete guided recon and enumeration exercises on authorized lab systems",
      "Test intentionally vulnerable web applications against the OWASP Top 10",
      "Escalate privileges on lab machines and document each step",
    ],
    capstone: {
      title: "Capstone Penetration Testing Project",
      description:
        "Perform a complete authorized penetration test against a lab environment: scope the engagement, run reconnaissance and vulnerability assessment, exploit findings safely, escalate privileges, and deliver a professional penetration testing report with remediation recommendations.",
    },
    deliveryFormat: weekendZoomDelivery,
    careerSupport,
    seoTitle: "Ethical Hacking Course & Penetration Testing Training | 6 Months | The Hacker Smith",
    seoDescription:
      "Six-month ethical hacking course covering OSINT, Nmap, Burp Suite, OWASP Top 10, Metasploit, and privilege escalation in authorized labs — with a capstone penetration test and interview preparation. Introductory pricing $999.",
    icon: Radar,
  },
  {
    slug: "data-science-ai",
    title: "Data Science & AI Career Accelerator",
    domain: "Data Science & AI",
    tagline: "Turn raw data into insight. Turn insight into a career.",
    shortDescription:
      "Develop practical data analysis, programming, machine learning, and applied AI skills through a structured six-month pathway.",
    fullDescription:
      "A career-focused, six-month program covering Python programming, data wrangling, SQL, statistics, visualization, machine learning, and applied generative AI. You will clean and explore real datasets, build and evaluate models, work with Power BI, and finish with a portfolio-ready capstone project and interview preparation for entry-level data roles.",
    duration: "6 Months",
    regularPriceUsd: 1499,
    introductoryPriceUsd: 999,
    savingsUsd: 500,
    availability: "Enrollment open",
    skillHighlights: [
      "Python, NumPy, Pandas, and SQL for real data work",
      "Statistics, visualization, and exploratory data analysis",
      "Machine learning with scikit-learn, from training to evaluation",
      "Generative AI tools and applied AI workflows",
    ],
    whoShouldEnroll: [
      "Beginners who want to start a data science or AI career",
      "Analysts and professionals formalizing their data skills",
      "Career changers targeting entry-level data roles",
      "Recent graduates who want a practical, project-based portfolio",
    ],
    prerequisites: [
      "Basic computer literacy; no prior programming required — Python is taught from scratch in Month 1",
      "Comfort with spreadsheets is helpful but not required",
      "A laptop that can run Python, Jupyter, and Power BI Desktop (free tools)",
    ],
    learningOutcomes: [
      "Write Python programs using proper data structures and clean coding habits.",
      "Load, clean, and explore datasets with NumPy, Pandas, and SQL.",
      "Analyze distributions and relationships using statistics, probability, Matplotlib, and Seaborn.",
      "Build interactive dashboards and reports in Power BI.",
      "Train, evaluate, and improve supervised and unsupervised machine learning models with scikit-learn.",
      "Apply generative AI tools responsibly and complete a portfolio capstone project.",
    ],
    months: [
      {
        month: "Month 1",
        title: "Foundations",
        focus: "Learn to program in Python from the ground up.",
        topics: [
          "Python Programming",
          "Programming Fundamentals",
          "Data Structures",
          "Development environment setup",
        ],
      },
      {
        month: "Month 2",
        title: "Core Technical Skills",
        focus: "Work confidently with real datasets and databases.",
        topics: [
          "NumPy",
          "Pandas",
          "Data Cleaning",
          "Exploratory Data Analysis",
          "SQL and Database Fundamentals",
        ],
      },
      {
        month: "Month 3",
        title: "Tools and Technologies",
        focus: "Visualize findings and ground them in statistics.",
        topics: [
          "Data Visualization",
          "Matplotlib and Seaborn",
          "Statistics and Probability",
          "Power BI",
        ],
      },
      {
        month: "Month 4",
        title: "Advanced Practical Skills",
        focus: "Build, evaluate, and improve machine learning models.",
        topics: [
          "Machine Learning Fundamentals",
          "Supervised Learning",
          "Unsupervised Learning",
          "Model Evaluation",
          "Feature Engineering",
          "Scikit-learn",
        ],
      },
      {
        month: "Month 5",
        title: "Real-World Projects",
        focus: "Apply everything to practical, portfolio-grade work.",
        topics: [
          "Generative AI Fundamentals",
          "AI Tools and Applications",
          "Practical Data Science Projects",
          "Real-world case studies",
        ],
      },
      {
        month: "Month 6",
        title: "Capstone, Portfolio and Interview Preparation",
        focus: "Ship a capstone project and prepare for the hiring process.",
        topics: [
          "Capstone Project",
          "Portfolio Development",
          "Resume and LinkedIn guidance",
          "Interview Preparation",
        ],
      },
    ],
    tools: [
      "Python",
      "Jupyter Notebook",
      "NumPy and Pandas",
      "Matplotlib and Seaborn",
      "scikit-learn",
      "SQL",
      "Power BI",
      "Generative AI tools",
    ],
    handsOnProjects: [
      "Clean and analyze messy real-world datasets end to end",
      "Design SQL queries and build a Power BI dashboard",
      "Train and evaluate classification and regression models with scikit-learn",
      "Apply generative AI tools to a documented practical workflow",
    ],
    capstone: {
      title: "Capstone Data Science Project",
      description:
        "Take a real dataset from raw files to insight: clean and explore the data, engineer features, build and evaluate machine learning models, visualize results, and present the full analysis in a portfolio project you can defend in interviews.",
    },
    deliveryFormat: weekendZoomDelivery,
    careerSupport,
    seoTitle: "Data Science Course & AI Training Program | 6 Months | The Hacker Smith",
    seoDescription:
      "Six-month data science and AI training covering Python, Pandas, SQL, statistics, machine learning with scikit-learn, Power BI, and generative AI — with a capstone portfolio project and interview preparation. Introductory pricing $999.",
    icon: BrainCircuit,
  },
];

export const flagshipPrograms = programs;

export function getProgramBySlug(slug: string) {
  return programs.find((program) => program.slug === slug);
}
