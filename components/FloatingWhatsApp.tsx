import { MessageCircle } from "lucide-react";

import { generalWhatsAppUrl } from "@/data/whatsapp";

/**
 * Floating WhatsApp button, visible on every page.
 * On mobile it sits above the sticky bottom action bar so the two never
 * overlap; on desktop it rests in the bottom-right corner.
 */
export default function FloatingWhatsApp() {
  return (
    <a
      href={generalWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with The Hacker Smith on WhatsApp"
      className="fixed bottom-5 right-5 z-40 hidden min-h-12 items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-500 px-4 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-base lg:inline-flex"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      WhatsApp
    </a>
  );
}
