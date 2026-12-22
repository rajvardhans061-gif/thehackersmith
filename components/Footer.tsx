import Link from "next/link";
import { Linkedin, Youtube, Github, Mail, MessageCircle, FileDown } from "lucide-react";

import BrandLogo from "@/components/BrandLogo";
import { siteConfig } from "@/data/site-config";
import { programs } from "@/data/programs";
import { FooterPricingLine } from "@/components/PricingDisplay";
import { generalWhatsAppUrl } from "@/data/whatsapp";

const socials = [
  { icon: Linkedin, href: "https://www.linkedin.com/company/the-hacker-smith", label: "LinkedIn" },
  { icon: Youtube, href: "https://www.youtube.com/@thehackersmith", label: "YouTube" },
  { icon: Github, href: "https://github.com/thehackersmith", label: "GitHub" },
  { icon: Mail, href: `mailto:${siteConfig.contactEmail}`, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="border-t border-guild-rule bg-guild-ink text-guild-ivory">
      <div className="shell py-14 md:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr] lg:gap-12">
          {/* Brand */}
          <div className="min-w-0">
            <Link
              href="/"
              aria-label="The Hacker Smith Home"
              className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright focus-visible:ring-offset-2 focus-visible:ring-offset-guild-ink"
            >
              <BrandLogo variant="dark" size="lg" />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-guild-ivory/75">
              {siteConfig.description}
            </p>

            <p className="mt-4 font-mono text-xs text-guild-teal-bright">
              Cyber Defense · Penetration Testing · Data Science &amp; AI
            </p>

            <div className="mt-6 flex gap-2.5">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-guild-rule-dark bg-guild-ivory/[0.04] text-guild-ivory/75 transition-colors hover:border-guild-teal-bright/50 hover:text-guild-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                >
                  <social.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Bootcamps & Brochures */}
          <nav aria-label="Bootcamp Programs" className="min-w-0">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-guild-ivory/60">
              Bootcamps
            </h3>
            <ul className="mt-5 space-y-3.5">
              {programs.map((program) => (
                <li key={program.slug}>
                  <Link
                    href={`/programs/${program.slug}`}
                    className="text-sm text-guild-ivory/85 transition-colors hover:text-guild-teal-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                  >
                    {program.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href="/brochures/soc-analyst-cyber-defense-bootcamp-brochure.pdf"
                  download
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-guild-teal-bright hover:underline"
                >
                  <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>SOC Analyst Brochure (PDF)</span>
                </a>
              </li>
              <li>
                <a
                  href="/brochures/ethical-hacking-penetration-testing-bootcamp-brochure.pdf"
                  download
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-guild-teal-bright hover:underline"
                >
                  <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Ethical Hacking Brochure (PDF)</span>
                </a>
              </li>
              <li>
                <a
                  href="/brochures/data-science-ai-career-bootcamp-brochure.pdf"
                  download
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-guild-teal-bright hover:underline"
                >
                  <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Data Science &amp; AI Brochure (PDF)</span>
                </a>
              </li>
              <li className="pt-1 font-mono text-xs text-guild-ivory/65">
                <FooterPricingLine />
              </li>
            </ul>
          </nav>

          {/* Institution */}
          <nav aria-label="Institution" className="min-w-0">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-guild-ivory/60">
              Institution
            </h3>
            <ul className="mt-5 space-y-3.5">
              {[
                { label: "About Us", href: "/about" },
                { label: "Compare Bootcamps", href: "/#compare-programs" },
                { label: "24-Week Roadmap", href: "/#learning-experience" },
                { label: "Student Testimonials", href: "/testimonials" },
                { label: "FAQ", href: "/#faq" },
                { label: "Book Free Consultation", href: "/enroll?intent=consultation" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-guild-ivory/85 transition-colors hover:text-guild-teal-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact & legal */}
          <nav aria-label="Contact and policies" className="min-w-0">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-guild-ivory/60">
              Contact &amp; Policies
            </h3>
            <ul className="mt-5 space-y-3.5">
              <li>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="break-words text-sm text-guild-ivory/85 transition-colors hover:text-guild-teal-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                >
                  {siteConfig.contactEmail}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.secondaryEmail}`}
                  className="break-words text-sm text-guild-ivory/85 transition-colors hover:text-guild-teal-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                >
                  {siteConfig.secondaryEmail}
                </a>
              </li>
              <li>
                <a
                  href={generalWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-guild-ivory/85 transition-colors hover:text-guild-teal-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  WhatsApp ({siteConfig.whatsappDisplay})
                </a>
              </li>
              <li>
                <Link
                  href={siteConfig.legal.privacyPolicy}
                  className="text-sm text-guild-ivory/85 transition-colors hover:text-guild-teal-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href={siteConfig.legal.termsUrl}
                  className="text-sm text-guild-ivory/85 transition-colors hover:text-guild-teal-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                >
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link
                  href={siteConfig.legal.refundPolicyUrl}
                  className="text-sm text-guild-ivory/85 transition-colors hover:text-guild-teal-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                >
                  Refund Policy
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Bottom */}
        <div className="mt-14 flex flex-col gap-3 border-t border-guild-rule-dark pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-guild-ivory/65">
            © {new Date().getFullYear()} The Hacker Smith. All rights reserved. Practical skills training—no guaranteed job placement.
          </p>
          <p className="font-mono text-xs text-guild-ivory/65">
            Serving United States · United Kingdom · India
          </p>
        </div>
      </div>
    </footer>
  );
}
