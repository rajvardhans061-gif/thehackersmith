"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

import BrandLogo from "@/components/BrandLogo";
import CountrySelector from "@/components/CountrySelector";

const navItems = [
  { label: "Bootcamps", href: "/programs" },
  { label: "Compare", href: "/#compare-programs" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasMobileOpenRef = useRef(false);
  const restoreFocusOnCloseRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Focus entry, Tab containment, Escape handling, and focus restoration for the mobile drawer.
  useEffect(() => {
    if (mobileOpen) {
      wasMobileOpenRef.current = true;
      const frame = requestAnimationFrame(() => {
        const firstLink = drawerRef.current?.querySelector<HTMLElement>(
          "a[href], button:not([disabled])"
        );
        firstLink?.focus();
      });

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          event.preventDefault();
          restoreFocusOnCloseRef.current = true;
          setMobileOpen(false);
          return;
        }

        if (event.key === "Tab") {
          const drawerItems = Array.from(
            drawerRef.current?.querySelectorAll<HTMLElement>(
              "a[href], button:not([disabled])"
            ) ?? []
          ).filter((el) => el.offsetParent !== null);

          const focusables: HTMLElement[] = [];
          if (menuButtonRef.current && menuButtonRef.current.offsetParent !== null) {
            focusables.push(menuButtonRef.current);
          }
          focusables.push(...drawerItems);

          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          const active = document.activeElement as HTMLElement | null;

          if (!active || !focusables.includes(active)) {
            event.preventDefault();
            first.focus();
            return;
          }

          if (event.shiftKey && active === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && active === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      document.addEventListener("keydown", onKeyDown);
      return () => {
        cancelAnimationFrame(frame);
        document.removeEventListener("keydown", onKeyDown);
      };
    } else if (wasMobileOpenRef.current) {
      wasMobileOpenRef.current = false;
      if (restoreFocusOnCloseRef.current) {
        restoreFocusOnCloseRef.current = false;
        menuButtonRef.current?.focus();
      }
    }
  }, [mobileOpen]);

  const closeFromLink = () => {
    restoreFocusOnCloseRef.current = false;
    setMobileOpen(false);
  };

  const toggleMobile = () => {
    setMobileOpen((prev) => {
      if (prev) {
        restoreFocusOnCloseRef.current = true;
      }
      return !prev;
    });
  };

  return (
    <header
      className={`no-print sticky left-0 right-0 top-0 z-50 border-b border-guild-rule transition-colors duration-200 print:hidden ${
        scrolled
          ? "bg-guild-ivory/95 shadow-editorial backdrop-blur-md"
          : "bg-guild-ivory/90 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="shell flex min-h-[60px] items-center justify-between gap-4 sm:gap-6 lg:min-h-[72px] xl:gap-8"
      >
        {/* Zone 1: Original THS Brand Logo */}
        <Link
          href="/"
          aria-label="The Hacker Smith Home"
          className="shrink-0 rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-guild-ivory"
        >
          <BrandLogo variant="light" size="md" />
        </Link>

        {/* Zone 2: Clean Typography Navigation Links */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-7">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group relative shrink-0 whitespace-nowrap py-2 text-sm font-medium text-guild-slate transition-colors duration-150 hover:text-guild-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-guild-ivory"
            >
              {item.label}
              <span className="absolute bottom-1 left-0 h-[1.5px] w-0 bg-guild-cobalt transition-[width] duration-200 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Zone 3: Country Context + Primary Action */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <CountrySelector />
          <Link
            href="/enroll?intent=consultation"
            className="guild-cta-primary"
          >
            Book Consultation
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Menu Button (>= 44px touch target) */}
        <button
          ref={menuButtonRef}
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={toggleMobile}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-guild-rule bg-guild-vellum text-guild-ink transition-colors hover:border-guild-ink/30 hover:bg-guild-sand/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-cobalt lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </nav>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          ref={drawerRef}
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="border-t border-guild-rule bg-guild-ivory lg:hidden"
        >
          <div className="shell flex flex-col gap-1.5 py-5">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeFromLink}
                className="flex min-h-[44px] items-center rounded-lg px-3.5 text-[15px] font-medium text-guild-ink transition-colors hover:bg-guild-sand/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-cobalt"
              >
                {item.label}
              </Link>
            ))}

            <div className="my-2.5 h-px bg-guild-rule" />

            <div className="py-1">
              <p className="mb-2 px-1 font-mono text-[11px] uppercase tracking-[0.14em] text-guild-muted">
                Region &amp; Pricing Currency
              </p>
              <CountrySelector align="left" fullWidth />
            </div>

            <div className="mt-3 flex flex-col gap-2.5">
              <Link
                href="/enroll?intent=consultation"
                onClick={closeFromLink}
                className="guild-cta-primary min-h-[46px] w-full"
              >
                Book a Free Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/programs"
                onClick={closeFromLink}
                className="guild-cta-secondary min-h-[46px] w-full"
              >
                Explore All Programs
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
