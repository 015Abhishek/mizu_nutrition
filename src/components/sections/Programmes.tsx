import { Link } from "@tanstack/react-router";

import { CtaArrow, ctaClass, WhatsAppLink } from "@/components/common/cta";
import { programmes, type Programme } from "@/data/programmes";
import { track } from "@/lib/tracking";
import { programmeWhatsAppMessage } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function ProgrammeCard({ programme }: { programme: Programme }) {
  const featured = programme.featured;
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-2xl p-7 shadow-lift md:p-8",
        featured ? "border-2 border-forest bg-white" : "border border-forest/15 bg-white",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="eyebrow text-muted-foreground">{programme.duration}</p>
        {featured ? (
          <span className="rounded-full bg-sage-soft px-3 py-1 text-xs font-semibold text-forest">Popular</span>
        ) : null}
      </div>
      <h3 className="mt-3 text-h3 font-medium text-forest">{programme.name}</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{programme.summary}</p>
      <p className="mt-6 border-y border-forest/10 py-4 font-display text-2xl text-forest">
        {programme.price || "Contact for Pricing"}
      </p>
      <ul className="mt-6 flex-1 space-y-2.5 text-sm text-ink/85">
        {programme.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-forest" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <div className="mt-7 space-y-2.5">
        <Link
          to="/contact"
          onClick={() => track("programme_selected", { programme: programme.id })}
          className={ctaClass(featured ? "primary" : "outline", "w-full")}
        >
          {programme.cta}
          <CtaArrow />
        </Link>
        <WhatsAppLink
          location={`programme_${programme.id}`}
          message={programmeWhatsAppMessage(programme.whatsappLabel)}
          variant="outline"
          className="w-full"
        >
          Ask on WhatsApp
        </WhatsAppLink>
      </div>
    </article>
  );
}

export function ProgrammeGrid() {
  return (
    <ul className={cn("grid gap-6", programmes.length === 2 ? "mx-auto max-w-4xl md:grid-cols-2" : "lg:grid-cols-3")}>
      {programmes.map((p) => (
        <li key={p.id}>
          <ProgrammeCard programme={p} />
        </li>
      ))}
    </ul>
  );
}
