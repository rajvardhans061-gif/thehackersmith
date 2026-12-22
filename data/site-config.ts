/**
 * Central business configuration for The Hacker Smith.
 * Update values here when business details are confirmed.
 * Nothing in this file is fabricated: only verified facts and policies are published.
 */

export const siteConfig = {
  name: "The Hacker Smith",
  tagline: "Hands-on, practitioner-led technology bootcamps.",
  description:
    "The Hacker Smith delivers structured, live online technology bootcamps focused on security operations, ethical hacking, and applied data science—built around guided labs, documented portfolio projects, and direct interview preparation.",
  url: "https://thehackersmith.com",
  contactEmail: "training@thehackersmith.com",
  secondaryEmail: "rajvardhan@thehackersmith.com",
  whatsappNumber: "917415370530",
  whatsappDisplay: "+91 74153 70530",
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/the-hacker-smith",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@thehackersmith",
    },
    {
      label: "GitHub",
      href: "https://github.com/thehackersmith",
    },
  ],
  legal: {
    privacyPolicy: "/privacy-policy",
    termsUrl: "/terms",
    refundPolicyUrl: "/refund-policy",
  },
  founder: {
    name: "Rajvardhan Singh",
    role: "Founder & Lead Instructor",
    title:
      "Cybersecurity Trainer & Consultant | SOC, VAPT & Ethical Hacking | Cisco Networking Academy",
    location: "Bhopal, India",
    linkedin:
      "https://www.linkedin.com/in/rajvardhan-singh-cyber-security-analyst",
    photo: null as string | null,
    bio: "Rajvardhan Singh founded The Hacker Smith with over 3 years of experience delivering SOC, VAPT, ethical hacking, and network security training across India and internationally. He teaches Cisco CyberOps Associate and Cisco Junior Cybersecurity Analyst programs through NIIT Foundation and Cisco Networking Academy, and conducts recurring small-group cohorts for US-based IT and cybersecurity professionals—turning complex concepts into practical, scenario-based labs.",
    philosophy: [
      "Hands-on lab evidence outweighs passive video hours.",
      "A structured roadmap removes self-study guesswork.",
      "Reproducible project reports carry real weight in hiring conversations.",
    ],
    selectedHighlights: [
      {
        value: "30,000+",
        label: "Learners trained in India across institutional and training programs",
      },
      {
        value: "400+",
        label: "International students and professionals across the US, UK, Canada, and Nigeria",
      },
      {
        value: "100+",
        label: "Cybersecurity awareness workshops and training sessions delivered",
      },
    ],
    experienceDistinction:
      "All roles, tools, and technical areas listed reflect hands-on teaching, curriculum design, and authorized lab instruction. Listing a tool indicates instructional and lab familiarity—not implied enterprise production deployment.",
    experience: [
      {
        organization: "Support Me Techs LLC",
        role: "Cybersecurity Trainer (Contract)",
        period: "May 2026 – Present",
        location: "Remote · US-focused cohorts",
        points: [
          "Conduct recurring small-group cohorts, typically 3–5 working professionals per batch.",
          "Deliver an 8-week syllabus with 40 sessions, 8 hands-on labs, and 1 project.",
          "Teach ethical hacking, VAPT (Nmap, Nessus, Burp Suite, OWASP Top 10, web app security), IAM, Active Directory, authentication, access control, SOC fundamentals, SIEM, log analysis, threat detection, and incident response.",
          "Provide technical mentoring, mock interviews, and career guidance.",
        ],
      },
      {
        organization: "V-Edu",
        role: "Cyber Security Trainer",
        period: "July 2025 – October 2026",
        location: "Remote",
        points: [
          "Delivered cybersecurity training focused on ethical hacking, vulnerability assessment, and network security.",
          "Designed structured learning modules and conducted practical labs and demonstrations.",
        ],
      },
      {
        organization: "Hoping Minds",
        role: "Cyber Security Trainer",
        period: "April 2025 – June 2025",
        location: "Online",
        points: [
          "Delivered a 100-hour intensive penetration testing training program.",
          "Covered vulnerability scanning, exploitation, reporting, and practical attack and defense exercises.",
        ],
      },
      {
        organization: "Learning Saint",
        role: "Cyber Security Trainer",
        period: "December 2024 – Present",
        location: "Remote",
        points: [
          "Deliver structured cybersecurity learning paths for international working professionals.",
          "Cover cybersecurity fundamentals, penetration testing, and threat detection.",
          "Conduct practical labs and simulations.",
        ],
      },
      {
        organization: "NIIT Foundation — Cisco Networking Academy",
        role: "Cyber Security Trainer",
        period: "July 2024 – Present",
        location: "India",
        points: [
          "Teach Cisco CyberOps Associate and Cisco Junior Cybersecurity Analyst programs to university and college students across India.",
          "Cover network security, threat analysis, security monitoring, and incident response.",
          "Deliver cybersecurity awareness workshops and collaborate with universities and colleges.",
          "Develop structured learning materials and hands-on demonstrations.",
        ],
      },
      {
        organization: "Thinkcloudly",
        role: "Cybersecurity Instructor",
        period: "April 2024 – Present",
        location: "Remote",
        points: [
          "Deliver cybersecurity training to international learners.",
          "Teach network security, cryptography, SOC operations, and cybersecurity defense.",
          "Develop practical labs involving attack simulation and threat analysis.",
        ],
      },
      {
        organization: "Prakhar Software Solutions Pvt. Ltd.",
        role: "Cyber Security Trainer",
        period: "November 2023 – July 2024",
        location: "Government project supported by MeitY",
        points: [
          "Delivered cybersecurity training under a Government project supported by the Ministry of Electronics and Information Technology (MeitY).",
          "Conducted cybersecurity awareness programs and supported cybersecurity risk-mitigation initiatives.",
        ],
      },
    ],
    technicalExpertise: [
      {
        category: "SOC & Incident Response",
        items:
          "SOC operations, SIEM concepts, log analysis, security monitoring, threat detection, incident response, digital forensics, and OSINT.",
      },
      {
        category: "Vulnerability Assessment & Security Testing",
        items:
          "VAPT, ethical hacking, vulnerability scanning, penetration testing, network reconnaissance, web application security, and OWASP Top 10.",
      },
      {
        category: "Network & Identity Security",
        items:
          "TCP/IP, DNS, HTTP/HTTPS, IAM, Active Directory, Kerberos, NTLM, MFA, SSO, OAuth 2.0, OIDC, cloud IAM concepts, access control, and cryptography.",
      },
      {
        category: "Instructional Lab Tooling",
        items:
          "Nmap, Nessus, Wireshark, Burp Suite, Metasploit, SQLmap, Hydra, Nikto, Gobuster, John the Ripper, and Hashcat.",
      },
      {
        category: "Training & Mentoring",
        items:
          "Security awareness, curriculum development, hands-on lab development, technical mentoring, mock interviews, and interview preparation.",
      },
    ],
    education: [
      {
        degree: "Bachelor of Computer Applications (BCA)",
        institution: "Vikram University, Ujjain",
        period: "August 2020 – June 2023",
      },
      {
        degree: "Master's Diploma in Cyber Security and Ethical Hacking",
        institution: "Cybrom Technology Pvt. Ltd.",
        period: "January 2022 – July 2022",
      },
    ],
    certifications: [
      { name: "CyberOps Associate", issuer: "Cisco" },
      { name: "Ethical Hacker", issuer: "Cisco" },
      { name: "Ethical Hacking Essentials", issuer: "EC-Council" },
      { name: "IBM Cyber Security Analyst", issuer: "Coursera" },
      { name: "Junior Cyber Security Analyst", issuer: "Cisco" },
      { name: "Linux Essentials", issuer: "Cisco" },
      { name: "Cybersecurity Essentials", issuer: "Cisco" },
    ],
    programCredibility: {
      "soc-analyst":
        "Over 3 years of cybersecurity training experience including Cisco CyberOps Associate and Cisco Junior Cybersecurity Analyst instruction, SIEM concepts, log analysis, threat detection, and incident response labs for learners in India and the US.",
      "ethical-hacking":
        "Over 3 years of cybersecurity training experience including a 100-hour intensive penetration testing program and US small-group cohorts covering Nmap, Nessus, Burp Suite, OWASP Top 10, vulnerability assessment, and authorized lab reporting.",
      "data-science-ai":
        "Led by The Hacker Smith's founder using a structured, live online cohort format focused on guided hands-on practice, clear milestone reviews, capstone presentations, and practical interview preparation.",
    },
  },
  disclaimers: {
    outcomeNotice:
      "Every Hacker Smith program is a structured skills-development bootcamp. Enrollment provides instruction, lab practice, project reviews, and interview preparation—never a guarantee of employment, job placement, interview clearance, or specific salary.",
    labAccessNotice:
      "Tool access depends on available lab environments, licensing, and cloud costs. Third-party software subscriptions, cloud infrastructure usage, and external certification exam fees are not included by default unless separately agreed in writing. All offensive and defensive exercises run strictly inside authorized lab environments and simulated datasets.",
  },
} as const;

export const pricing = {
  regularPriceUsd: 1499,
  introductoryPriceUsd: 999,
  savingsUsd: 500,
  currency: "USD",
} as const;

/**
 * Configurable Current Batch Offer system.
 * Never add artificial countdown timers or fabricated scarcity.
 */
export const promoConfig = {
  enabled: true,
  label: "Current Batch Offer",
  message:
    "Current Batch Offer tuition across all six-month bootcamps: USA $999 (Reg. $1,499) · UK £999 (Reg. £1,499) · India ₹39,999 (Reg. ₹49,999).",
  deadline: null as string | null,
  nextCohortLabel: "Enrollment open for upcoming live cohorts",
} as const;

export const usd = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);

export const valueStack = [
  "24-week instructor-led live online bootcamp",
  "Guided weekend sessions plus structured independent lab work",
  "Portfolio projects with evidence, findings, and limitations",
  "Dedicated 45–60 minute pre-training baseline check (cybersecurity tracks)",
  "Capstone defense and practical viva feedback",
  "Resume, LinkedIn, and mock technical interview preparation",
] as const;
