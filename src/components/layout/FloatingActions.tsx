import { Link, useLocation } from "@tanstack/react-router";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";

import { contact } from "@/config/contact";
import { track } from "@/lib/tracking";
import { messageForPath, whatsappUrl } from "@/lib/whatsapp";

const floatingCircleClass =
  "grid size-12 place-items-center rounded-full border border-white/80 bg-forest text-cream shadow-lift transition-opacity hover:opacity-90";

/** Desktop floating Call & WhatsApp buttons stacked in bottom-right corner. */
export function FloatingContactButtons() {
  const { pathname } = useLocation();
  const telHref = contact.phone ? `tel:${contact.phone.replace(/\s/g, "")}` : null;
  const waHref = whatsappUrl(messageForPath(pathname));

  if (!telHref && !waHref) return null;

  return (
    <div className="fixed right-6 bottom-6 z-40 hidden flex-col gap-3 lg:flex">
      {telHref ? (
        <a
          href={telHref}
          aria-label={`Call ${contact.phone}`}
          onClick={() => track("phone_click", { location: "floating" })}
          className={floatingCircleClass}
        >
          <Phone aria-hidden className="size-5" />
        </a>
      ) : null}
      {waHref ? (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire on WhatsApp"
          onClick={() => track("whatsapp_click", { location: "floating" })}
          className={floatingCircleClass}
        >
          <MessageCircle aria-hidden className="size-5" />
        </a>
      ) : null}
    </div>
  );
}

/** Mobile bottom bar with the two main actions. The footer reserves space for it. */
export function MobileStickyCTA() {
  const { pathname } = useLocation();
  const url = whatsappUrl(messageForPath(pathname));
  if (pathname.startsWith("/contact")) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 px-4 py-2.5 backdrop-blur-sm lg:hidden">
      <div className="mx-auto flex max-w-lg gap-2.5">
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp_click", { location: "mobile_bar" })}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-forest/20 bg-white px-4 py-2.5 text-sm font-semibold text-forest"
          >
            <MessageCircle aria-hidden className="size-4" />
            WhatsApp
          </a>
        ) : null}
        <Link
          to="/contact"
          onClick={() => track("book_consultation_click", { location: "mobile_bar" })}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-forest px-4 py-2.5 text-sm font-semibold text-cream"
        >
          <CalendarCheck aria-hidden className="size-4" />
          Book Consultation
        </Link>
      </div>
    </div>
  );
}
