/**
 * Central, editable business configuration for The Hacker Smith.
 * Update values here when business details are confirmed.
 * Nothing in this file should be invented: placeholders are marked.
 */

export const siteConfig = {
  name: "The Hacker Smith",
  tagline: "Practical, career-focused technology education.",
  description:
    "The Hacker Smith provides practical, career-focused technology education designed to help learners develop real-world skills through structured learning, hands-on projects, and guided career development.",
  url: "https://thehackersmith.com", // TODO: confirm production domain
  contactEmail: "training@thehackersmith.com",
  whatsappNumber: "917415370530", // Official WhatsApp Business number: +91 74153 70530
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
    termsUrl: "/terms", // Configurable until confirmed by the business
    refundPolicyUrl: "/refund-policy", // Configurable until confirmed by the business
  },
  founder: {
    name: "Rajvardhan Singh",
    role: "Founder & Lead Instructor",
    photo: null as string | null, // Add "/founder.jpg" when a photo is available
    bio: "Rajvardhan Singh founded The Hacker Smith as a cybersecurity and technology educator with practical teaching experience across international learner groups. His teaching philosophy is simple: learn by doing, build real projects, and prepare for the way technology careers are actually hired for.",
    // NOTE: No certifications, employment history, or credentials are claimed
    // because none are published in the repository. Extend this section only
    // with verified information.
    philosophy: [
      "Practical skills beat passive theory.",
      "Structured programs beat scattered tutorials.",
      "Projects and portfolios beat certificates alone.",
    ],
  },
} as const;

export const pricing = {
  regularPriceUsd: 1499,
  introductoryPriceUsd: 999,
  savingsUsd: 500,
  currency: "USD",
} as const;

/**
 * Configurable promotional offer system.
 * Set `enabled` to true/false and edit the copy to run or stop the offer.
 * Never use fake countdown timers or fabricated scarcity: `deadline` is an
 * optional plain-language label (e.g. "Enrollment closes May 30") — leave it
 * null until a real date is confirmed.
 */
export const promoConfig = {
  enabled: true,
  label: "Introductory Enrollment Pricing",
  message: "Save $500 on every flagship program while introductory pricing is active.",
  deadline: null as string | null,
  nextCohortLabel: "Next cohort enrollment is open", // Edit when cohort dates are fixed
} as const;

export const usd = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);

export const valueStack = [
  "Six months of structured, instructor-guided learning",
  "Practical hands-on labs in every phase",
  "Guided projects and real-world case studies",
  "Learning resources and practice environments",
  "A portfolio-ready capstone project",
  "Resume, LinkedIn, and interview preparation",
] as const;
