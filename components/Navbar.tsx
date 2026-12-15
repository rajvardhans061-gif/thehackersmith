"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import CountrySelector from "@/components/CountrySelector";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/#programs" },
  { label: "About Us", href: "/#about" },
  { label: "Learning Experience", href: "/#learning-experience" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={`sticky left-0 right-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled
          ? "border-line bg-base/90 backdrop-blur-md"
          : "border-transparent bg-base/60 backdrop-blur-sm"
      }`}
    >
      <nav className="shell flex min-h-[68px] items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          aria-label="The Hacker Smith Home"
          className="flex shrink-0 items-center"
        >
          <Image
            src="/logo.png"
            alt="The Hacker Smith"
            width={180}
            height={70}
            priority
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group relative py-2 text-sm font-medium text-mist transition-colors duration-150 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanx"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 h-px w-0 bg-cyanx transition-[width] duration-200 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <CountrySelector />
          <Link href="/enroll?intent=consultation" className="btn-secondary !py-2.5">
            Book a Free Consultation
          </Link>
          <Link href="/#programs" className="btn-primary !py-2.5">
            Explore Programs
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-panel text-ink transition-colors hover:border-brand-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanx lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-line bg-base lg:hidden">
          <div className="shell flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMobile}
                className="rounded-lg px-4 py-3 text-sm font-medium text-mist transition-colors hover:bg-panel hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanx"
              >
                {item.label}
              </Link>
            ))}

            <div className="my-2 h-px bg-line" />

            <div className="px-2 py-1">
              <CountrySelector align="left" />
            </div>

            <Link
              href="/enroll?intent=consultation"
              onClick={closeMobile}
              className="btn-secondary w-full"
            >
              Book a Free Consultation
            </Link>
            <Link
              href="/#programs"
              onClick={closeMobile}
              className="btn-primary mt-2 w-full"
            >
              Explore Programs
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
