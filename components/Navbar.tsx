"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "About", href: "/#about" },
  { label: "Pilot", href: "/#programs" },
  { label: "How it works", href: "/#workshops" },
  { label: "FAQ", href: "/#faq" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => {
    setMobileOpen(false);
  };

  return (
    <header className="absolute left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Main Navigation */}
        <nav className="relative flex min-h-[64px] items-center justify-between border-b border-white/10 bg-[#0B0D14]/95 px-2 sm:px-4 lg:min-h-[72px] lg:px-5">

          {/* Logo */}
          <Link
            href="/#home"
            aria-label="The Hacker Smith Home"
            className="relative z-10 flex shrink-0 items-center"
          >
            <Image
              src="/logo.png"
              alt="The Hacker Smith"
              width={180}
              height={70}
              priority
              className="h-[44px] w-auto object-contain sm:h-[49px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="relative z-10 hidden items-center gap-6 lg:flex xl:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group relative rounded-sm py-2 text-[15px] font-medium text-[#DCE6ED] transition-colors duration-200 hover:text-[#D59B3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D]"
              >
                {item.label}

                <span className="absolute bottom-0 left-0 h-px w-0 bg-[#D59B3D] transition-[width] duration-200 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="relative z-10 hidden items-center gap-2.5 lg:flex">

            {/* Contact */}
            <Link
              href="/#contact"
            className="rounded-lg px-4 py-2.5 text-sm font-medium text-[#DCE6ED] transition-colors duration-200 hover:text-[#D59B3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D]"
            >
              Contact
            </Link>

            {/* Primary CTA */}
            <Link
              href="/#programs"
              className="inline-flex items-center rounded-lg bg-[#D59B3D] px-5 py-2.5 text-sm font-medium text-[#17120b] transition-colors duration-200 hover:bg-[#EDBC65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D14]"
            >
              Request details
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#161A22] text-[#DCE6ED] transition-colors duration-200 hover:border-[#D59B3D] hover:text-[#D59B3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="relative mt-3 overflow-hidden rounded-xl border border-white/10 bg-[#161A22] p-3 shadow-[0_16px_32px_rgba(0,0,0,0.2)] lg:hidden">
            <div className="relative flex flex-col">

              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMobile}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-[#DCE6ED] transition-colors hover:bg-[#1C212B] hover:text-[#D59B3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D]"
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href="/#contact"
                onClick={closeMobile}
                className="rounded-lg px-4 py-3 text-sm font-medium text-[#DCE6ED] transition-colors hover:bg-[#1C212B] hover:text-[#D59B3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D]"
              >
                Contact
              </Link>

              <div className="my-2 h-px bg-white/[0.07]" />

              <Link
                href="/#programs"
                onClick={closeMobile}
                className="inline-flex items-center justify-center rounded-lg bg-[#D59B3D] px-5 py-3 text-sm font-medium text-[#17120b] transition-colors duration-200 hover:bg-[#EDBC65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D59B3D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D14]"
              >
                Request details
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
