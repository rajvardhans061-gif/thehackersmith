"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { generalWhatsAppUrl } from "@/data/whatsapp";

/**
 * Sticky mobile bottom action bar (mobile conversion optimization).
 * - "Explore Programs" scrolls to the programs section.
 * - "WhatsApp" opens WhatsApp with the general prefilled message.
 * - Slides out of view when the footer is on screen so it never covers
 *   footer content or the floating WhatsApp button's rest position.
 * - Respects the mobile safe area (env(safe-area-inset-bottom)).
 * - Hidden on desktop (lg:hidden) so it never competes with the navbar CTAs.
 */
export default function StickyMobileCTA() {
  const [nearFooter, setNearFooter] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setNearFooter(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-label="Quick actions"
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-base/95 backdrop-blur-md transition-transform duration-200 lg:hidden ${
        nearFooter ? "translate-y-full" : "translate-y-0"
      }`}
    >
      <div
        className="mx-auto flex w-full max-w-xl items-center gap-3 px-4 pt-2.5"
        style={{
          paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom))",
        }}
      >
        <Link href="/#programs" className="btn-primary flex-1 !py-2.5 text-sm">
          Explore Programs
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <a
          href={generalWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/90 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
