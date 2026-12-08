/**
 * WhatsApp URL helpers — plain module, safe to import from both server and
 * client components. The official WhatsApp Business number lives in
 * data/site-config.ts.
 */
import { siteConfig } from "@/data/site-config";

export const WHATSAPP_GENERAL_MESSAGE =
  "Hello The Hacker Smith, I am interested in your six-month career accelerator programs. Please share the program details, curriculum, pricing, and enrollment information.";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function generalWhatsAppUrl(): string {
  return buildWhatsAppUrl(WHATSAPP_GENERAL_MESSAGE);
}
