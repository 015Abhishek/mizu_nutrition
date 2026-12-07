import { Clock, Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Video, Youtube } from "lucide-react";
import type { ReactNode } from "react";

import { contact } from "@/config/contact";
import { site } from "@/config/site";
import { social } from "@/config/social";
import { cn } from "@/lib/utils";
import { track } from "@/lib/tracking";
import { whatsappUrl } from "@/lib/whatsapp";

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
      <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-full border border-current/20">{icon}</span>
      <div className="min-w-0">
        <p className="eyebrow opacity-70">{label}</p>
        <div className="mt-1 text-base leading-relaxed break-words">{children}</div>
      </div>
    </li>
  );
}

/** Shows only the contact details that have been filled in src/config/contact.ts. */
export function ContactInfo({ className }: { className?: string }) {
  const wa = whatsappUrl();
  return (
    <ul className={cn("space-y-6", className)}>
      {contact.address ? (
        <Row icon={<MapPin aria-hidden className="size-4" />} label="Clinic">
          {contact.address}
        </Row>
      ) : null}
      {contact.onlineConsultations ? (
        <Row icon={<Video aria-hidden className="size-4" />} label="Online">
          {contact.onlineConsultations}
        </Row>
      ) : null}
      {contact.phone ? (
        <Row icon={<Phone aria-hidden className="size-4" />} label="Phone">
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="underline-offset-4 hover:underline" onClick={() => track("phone_click")}>
            {contact.phone}
          </a>
        </Row>
      ) : null}
      {wa ? (
        <Row icon={<MessageCircle aria-hidden className="size-4" />} label="WhatsApp">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline" onClick={() => track("whatsapp_click", { location: "contact_info" })}>
            Chat with us on WhatsApp
          </a>
        </Row>
      ) : null}
      {contact.email ? (
        <Row icon={<Mail aria-hidden className="size-4" />} label="Email">
          <a href={`mailto:${contact.email}`} className="underline-offset-4 hover:underline">
            {contact.email}
          </a>
        </Row>
      ) : null}
      {contact.hours ? (
        <Row icon={<Clock aria-hidden className="size-4" />} label="Clinic hours">
          {contact.hours}
        </Row>
      ) : null}
    </ul>
  );
}

export function SocialLinks({ className }: { className?: string }) {
  const links = [
    { href: social.instagram, label: "Instagram", icon: <Instagram aria-hidden className="size-4" /> },
    { href: social.youtube, label: "YouTube", icon: <Youtube aria-hidden className="size-4" /> },
    { href: social.facebook, label: "Facebook", icon: <Facebook aria-hidden className="size-4" /> },
  ].filter((l) => l.href);
  if (links.length === 0) return null;
  return (
    <ul className={cn("flex gap-3", className)}>
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.name} on ${l.label}`}
            className="grid size-10 place-items-center rounded-full border border-current/25 transition-colors hover:bg-current/10"
          >
            {l.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function GoogleMap() {
  if (!contact.mapsEmbedUrl) return null;
  return (
    <div className="overflow-hidden rounded-2xl border border-border">
      <iframe
        title={`${site.name} clinic location`}
        src={contact.mapsEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="aspect-[16/9] w-full"
      />
      {contact.mapsLink ? (
        <a href={contact.mapsLink} target="_blank" rel="noopener noreferrer" className="block bg-white px-5 py-3 text-sm font-semibold text-forest hover:underline">
          Get Directions
        </a>
      ) : null}
    </div>
  );
}
