"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { generalWhatsAppUrl } from "@/data/whatsapp";

/**
 * Sticky mobile bottom action bar (mobile conversion optimization).
 * - Single-line labels with whitespace-nowrap so 390px viewports never wrap.
 * - Slides out of view near the footer.
 * - Respects safe-area-inset-bottom and stays comfortably within mobile sticky height limits.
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
      className={`no-print fixed inset-x-0 bottom-0 z-40 border-t border-guild-rule bg-guild-ivory/95 backdrop-blur-md transition-transform duration-200 print:hidden lg:hidden ${
        nearFooter ? "translate-y-full" : "translate-y-0"
      }`}
    >
      <div
        className="mx-auto flex w-full max-w-xl items-center gap-2.5 px-4 pt-2.5"
        style={{
          paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom))",
        }}
      >
        <Link
          href="/programs"
          className="guild-cta-primary min-h-[44px] flex-1 whitespace-nowrap px-3.5 py-2.5 text-[13px]"
        >
          <span>Programs</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
        <a
          href={generalWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-guild-teal/25 bg-guild-teal px-3.5 py-2.5 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-[#0B5E57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
