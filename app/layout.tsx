import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import { CountryProvider } from "@/components/CountryProvider";
import { siteConfig } from "@/data/site-config";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "The Hacker Smith | Cybersecurity, Ethical Hacking & Data Science Training",
    template: "%s | The Hacker Smith",
  },
  description:
    "Practical, career-focused technology education in cybersecurity, ethical hacking, and data science & AI. Six-month career accelerator programs with hands-on labs, guided projects, and career preparation.",
  keywords: [
    "cybersecurity training",
    "SOC analyst course",
    "SOC analyst training",
    "ethical hacking course",
    "penetration testing training",
    "data science course",
    "artificial intelligence training",
    "cybersecurity career program",
    "six month IT training program",
    "online technology training",
  ],
  openGraph: {
    title: "The Hacker Smith | Practical Technology Education",
    description:
      "Six-month career accelerator programs in Cybersecurity, Ethical Hacking, and Data Science & AI. Hands-on labs, guided projects, and career preparation.",
    url: siteConfig.url,
    siteName: "The Hacker Smith",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Hacker Smith | Practical Technology Education",
    description:
      "Six-month career accelerator programs in Cybersecurity, Ethical Hacking, and Data Science & AI.",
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
  areaServed: ["United States", "United Kingdom", "India"],
  sameAs: siteConfig.socials.map((social) => social.href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-base font-sans text-ink antialiased">
        <CountryProvider>
          <Navbar />
          {children}
          <Footer />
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
