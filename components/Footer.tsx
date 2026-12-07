import Image from "next/image";
import Link from "next/link";
import { Linkedin, Youtube, Github, Mail, MessageCircle } from "lucide-react";

import { pricing, siteConfig, usd } from "@/data/site-config";
import { programs } from "@/data/programs";

const socials = [
  { icon: Linkedin, href: "https://www.linkedin.com/company/the-hacker-smith", label: "LinkedIn" },
  { icon: Youtube, href: "https://www.youtube.com/@thehackersmith", label: "YouTube" },
  { icon: Github, href: "https://github.com/thehackersmith", label: "GitHub" },
  { icon: Mail, href: `mailto:${siteConfig.contactEmail}`, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="shell py-14 md:py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link href="/" aria-label="The Hacker Smith Home" className="inline-flex items-center">
              <Image
                src="/logo.png"
                alt="The Hacker Smith"
                width={190}
                height={70}
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-mist">
              The Hacker Smith provides practical, career-focused technology
              education designed to help learners develop real-world skills
              through structured learning, hands-on projects, and guided career
              development.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {["Cybersecurity", "Ethical Hacking", "Data Science & AI"].map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-6 flex gap-2.5">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white/[0.04] text-mist transition-colors hover:border-cyanx/50 hover:text-cyanx focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanx"
                >
                  <social.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Programs */}
          <nav aria-label="Programs">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink">
              Programs
            </h3>
            <ul className="mt-5 space-y-3.5">
              {programs.map((program) => (
                <li key={program.slug}>
                  <Link
                    href={`/programs/${program.slug}`}
                    className="text-sm text-mist transition-colors hover:text-cyanx focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanx"
                  >
                    {program.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1 text-xs text-muted">
                All programs: 6 months · {usd(pricing.introductoryPriceUsd)} introductory
              </li>
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink">
              Company
            </h3>
            <ul className="mt-5 space-y-3.5">
              {[
                { label: "About Us", href: "/#about" },
                { label: "Learning Experience", href: "/#learning-experience" },
                { label: "FAQ", href: "/#faq" },
                { label: "Book a Free Consultation", href: "/enroll?intent=consultation" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-mist transition-colors hover:text-cyanx focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanx"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact & legal */}
          <nav aria-label="Contact and legal">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink">
              Contact
            </h3>
            <ul className="mt-5 space-y-3.5">
              <li>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="text-sm text-mist transition-colors hover:text-cyanx focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanx"
                >
                  {siteConfig.contactEmail}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-mist transition-colors hover:text-cyanx focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanx"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
              <li>
                <Link
                  href={siteConfig.legal.privacyPolicy}
                  className="text-sm text-mist transition-colors hover:text-cyanx focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanx"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href={siteConfig.legal.termsUrl}
                  className="text-sm text-mist transition-colors hover:text-cyanx focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanx"
                >
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link
                  href={siteConfig.legal.refundPolicyUrl}
                  className="text-sm text-mist transition-colors hover:text-cyanx focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanx"
                >
                  Refund Policy
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Bottom */}
        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} The Hacker Smith. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Practical Technology Education · Learn \u2192 Practice \u2192 Build \u2192 Advance
          </p>
        </div>
      </div>
    </footer>
  );
}
