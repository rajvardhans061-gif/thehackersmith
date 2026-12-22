import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import ProgramsSection from "@/components/ProgramsSection";
import WhySection from "@/components/WhySection";
import LearningJourney from "@/components/LearningJourney";
import Founder from "@/components/Founder";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import { siteConfig } from "@/data/site-config";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const homeFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Who are these bootcamps built for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Beginners, IT support and network professionals, students, recent graduates, and career switchers across the United States, United Kingdom, and India looking for structured, instructor-led training with real portfolio proof.",
      },
    },
    {
      "@type": "Question",
      name: "What is the weekly time commitment and schedule?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Programs span 6 months (24 weeks) alongside live weekend instructor-led sessions. For our SOC Analyst & Cyber Defense and Ethical Hacking & Penetration Testing bootcamps, expect approximately 7 hours per week (~168 total hours): 3 hours live technical teaching, 1 hour guided lab, 2 hours independent lab practice, and 1 hour weekly assignment/revision.",
      },
    },
    {
      "@type": "Question",
      name: "What is the 45–60 minute pre-training baseline assessment?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Before confirming cohort pacing for SOC Analyst or Ethical Hacking learners, we conduct a 45–60 minute practical discussion covering Networking, Linux, Windows, scripting or SIEM familiarity, availability, and target job roles.",
      },
    },
    {
      "@type": "Question",
      name: "What is the program tuition for USA, UK, and India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Current Batch Offer tuition for each 6-month bootcamp is $999 in the USA (regular $1,499), £999 in the UK (regular £1,499), and ₹39,999 in India (regular ₹49,999).",
      },
    },
    {
      "@type": "Question",
      name: "Do you guarantee a job or placement after finishing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Every bootcamp is a structured skills-development program offering practical labs, portfolio projects, resume/LinkedIn review, and mock interviews. We never promise employment, job placement, interview clearance, or salary outcomes.",
      },
    },
    {
      "@type": "Question",
      name: "How do enrollment, written agreements, and refunds work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Submitting an inquiry or booking a consultation collects no payment and reserves no automatic seat. Before any tuition is collected, you receive exact batch dates, session counts, rescheduling rules, and refund terms in writing. Email ${siteConfig.contactEmail} or ${siteConfig.secondaryEmail}.`,
      },
    },
  ],
};

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <ProgramsSection />
      <WhySection />
      <LearningJourney />
      <Founder />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />
    </main>
  );
}
