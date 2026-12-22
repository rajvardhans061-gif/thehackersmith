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
    photo: null as string | null,
    bio: "Rajvardhan Singh founded The Hacker Smith as a cybersecurity and technology educator teaching cohorts across the United States, United Kingdom, and India. His approach cuts out passive slide marathons: learn through real tooling, build documented lab reports, and prepare honestly for technical interviews.",
    philosophy: [
      "Hands-on lab evidence outweighs passive video hours.",
      "A 24-week structured roadmap removes self-study guesswork.",
      "Reproducible project reports carry real weight in hiring conversations.",
    ],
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
