import { Link, useLocation } from "@tanstack/react-router";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { motion } from "motion/react";

import { track } from "@/lib/tracking";
import { messageForPath, whatsappUrl } from "@/lib/whatsapp";

/** Desktop floating WhatsApp button. Hidden until a number is configured. */
export function WhatsAppButton() {
  const { pathname } = useLocation();
  const url = whatsappUrl(messageForPath(pathname));
  if (!url) return null;
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      onClick={() => track("whatsapp_click", { location: "floating" })}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.6 }}
      className="fixed right-6 bottom-6 z-40 hidden size-14 place-items-center rounded-full bg-leaf text-forest-deep shadow-lift transition-transform hover:scale-105 lg:grid"
    >
      <MessageCircle aria-hidden className="size-6" />
    </motion.a>
  );
}

/** Mobile bottom bar with the two main actions. The footer reserves space for it. */
export function MobileStickyCTA() {
  const { pathname } = useLocation();
  const url = whatsappUrl(messageForPath(pathname));
  if (pathname.startsWith("/book-consultation")) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-lg gap-3">
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp_click", { location: "mobile_bar" })}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-leaf px-4 py-3 text-sm font-semibold text-forest-deep"
          >
            <MessageCircle aria-hidden className="size-4" />
            WhatsApp
          </a>
        ) : null}
        <Link
          to="/book-consultation"
          search={{}}
          onClick={() => track("book_consultation_click", { location: "mobile_bar" })}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-forest px-4 py-3 text-sm font-semibold text-cream"
        >
          <CalendarCheck aria-hidden className="size-4" />
          Book Consultation
        </Link>
      </div>
    </div>
  );
}
