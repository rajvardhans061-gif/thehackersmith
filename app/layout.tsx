import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import LearningAssistant from "@/components/LearningAssistant";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import { CountryProvider } from "@/components/CountryProvider";
import { siteConfig } from "@/data/site-config";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "The Hacker Smith | Online Cyber & Data Bootcamps",
    template: "%s | The Hacker Smith",
  },
  description:
    "Live online 6-month bootcamps in SOC Analyst, Ethical Hacking, and Data Science & AI for USA, UK, and India learners. Batch Offer: $999 / £999 / ₹39,999.",
  keywords: [
    "online cybersecurity bootcamp",
    "SOC analyst bootcamp",
    "ethical hacking penetration testing bootcamp",
    "data science AI bootcamp",
    "cybersecurity training USA",
    "SOC analyst training",
    "penetration testing training",
    "6 month cybersecurity bootcamp",
    "hands on cyber defense training",
  ],
  openGraph: {
    title: "The Hacker Smith | Live Online Tech Bootcamps",
    description:
      "Six-month live online bootcamps in SOC Analyst & Cyber Defense, Ethical Hacking & Penetration Testing, and Data Science & AI across the USA, UK, and India.",
    url: siteConfig.url,
    siteName: "The Hacker Smith",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Hacker Smith | Live Online Tech Bootcamps",
    description:
      "24-week live online bootcamps in SOC Analyst & Cyber Defense, Ethical Hacking & Penetration Testing, and Data Science & AI.",
  },
  robots: { index: true, follow: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "The Hacker Smith",
  description: siteConfig.description,
  url: siteConfig.url,
  email: siteConfig.contactEmail,
  telephone: siteConfig.whatsappDisplay,
  contactPoint: [
    {
      "@type": "ContactPoint",
      email: siteConfig.contactEmail,
      contactType: "admissions",
      areaServed: ["US", "GB", "IN"],
    },
    {
      "@type": "ContactPoint",
      email: siteConfig.secondaryEmail,
      contactType: "academic inquiries",
      areaServed: ["US", "GB", "IN"],
    },
  ],
  areaServed: ["United States", "United Kingdom", "India"],
  sameAs: siteConfig.socials.map((social) => social.href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakartaSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-guild-ivory font-sans text-guild-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-guild-ink focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-guild-ivory focus:shadow-editorial-lg focus:outline-none focus:ring-2 focus:ring-guild-teal-bright"
        >
          Skip to main content
        </a>
        <CountryProvider>
          <Navbar />
          <div id="main-content" tabIndex={-1} className="focus:outline-none">
            {children}
          </div>
          <Footer />
          <LearningAssistant />
        </CountryProvider>
        <FloatingWhatsApp />
        <StickyMobileCTA />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
