import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { CtaArrow, ctaClass, WhatsAppLink } from "@/components/common/cta";
import { Reveal } from "@/components/common/Reveal";
import { programmes, type Programme } from "@/data/programmes";
import { track } from "@/lib/tracking";
import { programmeWhatsAppMessage } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function ProgrammeCard({ programme }: { programme: Programme }) {
  const featured = programme.featured;
  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-3xl p-8 transition-all duration-500 hover:-translate-y-1.5 md:p-10",
        featured ? "bg-forest text-cream shadow-lift" : "border border-forest/15 bg-white text-ink hover:shadow-soft",
      )}
    >
      {featured ? (
        <p className="eyebrow absolute -top-3 left-8 rounded-full bg-sun px-4 py-1.5 text-[0.65rem] text-forest-deep">Featured</p>
      ) : null}
      <p className={cn("eyebrow", featured ? "text-sun" : "text-coral-deep")}>{programme.duration}</p>
      <h3 className={cn("mt-4 text-h3 font-medium", featured ? "text-cream" : "text-forest")}>{programme.name}</h3>
      <p className={cn("mt-3 leading-relaxed", featured ? "text-cream/80" : "text-muted-foreground")}>{programme.summary}</p>
      <p className={cn("mt-8 border-y py-5 font-display text-3xl", featured ? "border-cream/20" : "border-forest/10 text-forest")}>
        {programme.price || "Contact for Pricing"}
      </p>
      <ul className="mt-6 flex-1 space-y-3">
        {programme.features.map((f) => (
          <li key={f} className="flex items-start gap-3">
            <Check aria-hidden className={cn("mt-1 size-4 shrink-0", featured ? "text-leaf" : "text-forest")} />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8 space-y-3">
        <Link
          to="/book-consultation"
          search={{}}
          onClick={() => track("programme_selected", { programme: programme.id })}
          className={ctaClass(featured ? "light" : "primary", "w-full")}
        >
          {programme.cta}
          <CtaArrow />
        </Link>
        <WhatsAppLink
          location={`programme_${programme.id}`}
          message={programmeWhatsAppMessage(programme.whatsappLabel)}
          variant={featured ? "ghostLight" : "outline"}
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
    <ul className="grid gap-8 lg:grid-cols-3 lg:gap-6">
      {programmes.map((p, i) => (
        <li key={p.id}>
          <Reveal delay={i * 0.1} className="h-full">
            <ProgrammeCard programme={p} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
