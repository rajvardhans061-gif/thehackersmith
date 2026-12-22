import { MessageCircle } from "lucide-react";

import { generalWhatsAppUrl } from "@/data/whatsapp";

/**
 * Floating WhatsApp button on desktop viewports.
 * Mobile uses StickyMobileCTA so bottom actions remain coordinated and uncluttered.
 */
export default function FloatingWhatsApp() {
  return (
    <a
      href={generalWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with The Hacker Smith on WhatsApp"
      className="no-print fixed bottom-6 right-6 z-40 hidden min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-guild-teal/25 bg-guild-teal px-4 py-2.5 text-sm font-semibold text-white shadow-editorial-lg transition-colors duration-150 hover:bg-[#0B5E57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal focus-visible:ring-offset-2 focus-visible:ring-offset-guild-ivory print:hidden lg:inline-flex"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
