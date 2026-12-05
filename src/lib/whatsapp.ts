import { contact } from "@/config/contact";
import { site } from "@/config/site";
import { getService } from "@/data/services";

export const defaultWhatsAppMessage = `Hello ${site.name}, I would like to know more about your personalised nutrition consultation. Please share the details.`;

export function serviceWhatsAppMessage(label: string): string {
  return `Hello ${site.name}, I would like to enquire about your ${label} consultation. Please share the consultation details.`;
}

export function programmeWhatsAppMessage(label: string): string {
  return `Hello ${site.name}, I would like to know more about your ${label}.`;
}

/** Message for the page the visitor is on: service pages name their service. */
export function messageForPath(pathname: string): string {
  const match = /^\/services\/([^/]+)/.exec(pathname);
  const service = match?.[1] ? getService(match[1]) : undefined;
  return service ? serviceWhatsAppMessage(service.whatsappLabel) : defaultWhatsAppMessage;
}

/** Builds a wa.me link, or null when no valid number is configured. */
export function buildWhatsAppUrl(number: string, message: string): string | null {
  const digits = number.replace(/\D/g, "");
  if (digits.length < 10) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function whatsappUrl(message: string = defaultWhatsAppMessage): string | null {
  return buildWhatsAppUrl(contact.whatsappNumber, message);
}
