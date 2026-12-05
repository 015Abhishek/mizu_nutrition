import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { track } from "@/lib/tracking";
import { defaultWhatsAppMessage, whatsappUrl } from "@/lib/whatsapp";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0";

const variants = {
  primary: "bg-forest text-cream shadow-soft hover:bg-forest-deep",
  outline: "border border-forest/30 text-forest hover:border-forest hover:bg-forest/5",
  light: "bg-cream text-forest hover:bg-white",
  ghostLight: "border border-cream/40 text-cream hover:bg-cream/10",
  whatsapp: "bg-leaf text-forest-deep hover:brightness-95",
} as const;

export type CtaVariant = keyof typeof variants;

export function ctaClass(variant: CtaVariant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

export function CtaArrow() {
  return <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />;
}

/** The main conversion button: always leads to the booking page. */
export function BookButton({
  children = "Book Your Consultation",
  variant = "primary",
  service,
  className,
  location,
}: {
  children?: ReactNode;
  variant?: CtaVariant;
  service?: string;
  className?: string;
  location: string;
}) {
  return (
    <Link
      to="/book-consultation"
      search={service ? { service } : {}}
      className={ctaClass(variant, className)}
      onClick={() => track("book_consultation_click", { location })}
    >
      {children}
      <CtaArrow />
    </Link>
  );
}

/** Renders nothing until a WhatsApp number is configured in src/config/contact.ts. */
export function WhatsAppLink({
  message = defaultWhatsAppMessage,
  children = "Enquire on WhatsApp",
  variant = "whatsapp",
  className,
  location,
}: {
  message?: string;
  children?: ReactNode;
  variant?: CtaVariant;
  className?: string;
  location: string;
}) {
  const url = whatsappUrl(message);
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={ctaClass(variant, className)}
      onClick={() => track("whatsapp_click", { location })}
    >
      <MessageCircle aria-hidden className="size-4" />
      {children}
    </a>
  );
}
