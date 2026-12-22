/**
 * WhatsApp URL helpers — plain module safe to import from server and client components.
 */
import { siteConfig } from "@/data/site-config";

export const WHATSAPP_GENERAL_MESSAGE =
  "Hello The Hacker Smith, I am interested in your 6-month live bootcamps. Please share cohort details, curriculum brochures, tuition, and next steps.";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function generalWhatsAppUrl(): string {
  return buildWhatsAppUrl(WHATSAPP_GENERAL_MESSAGE);
}
