import { Link } from "@tanstack/react-router";
import { ArrowRight, Leaf, Scale, Sparkles, Stethoscope, type LucideIcon } from "lucide-react";

import { ctaClass } from "@/components/common/cta";
import { coreServices } from "@/data/services";

const pillarIcons: Record<string, LucideIcon> = {
  "clinical-nutrition": Stethoscope,
  "body-composition": Scale,
  "clean-eating": Leaf,
};

/** Reusable 3-column grid of Misu The Diet Guru's core clinical services for /services. */
export function CoreServicePillars() {
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      {coreServices.map((pillar) => {
        const Icon = pillarIcons[pillar.id] ?? Sparkles;
        return (
          <li key={pillar.id}>
            <Link
              to="/services/$slug"
              params={{ slug: pillar.id }}
              className="group flex h-full flex-col rounded-2xl border border-forest/10 bg-white p-6 shadow-soft transition-colors hover:border-forest/30 md:p-7"
            >
              <span className="grid size-11 place-items-center rounded-full bg-[#E7F2D9] text-[#28592D]">
                <Icon aria-hidden className="size-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 font-display text-xl font-medium text-[#1F3124]">{pillar.title}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">{pillar.description}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#28592D]">
                Learn more
                <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Home services grid with image cards, hover blur details, and View Service + Contact buttons. */
export function HomeServices() {
  return (
    <section className="relative overflow-hidden border-t border-forest/5 bg-[#FAFBF5] py-16 md:py-20">
      <div className="container-page relative z-10">
        <div>
          <div className="flex items-center gap-3">
            <p className="eyebrow text-[#3A7D38]">Our Services</p>
            <span aria-hidden className="h-px w-12 bg-forest/20" />
            <span aria-hidden className="-rotate-3 font-script text-2xl font-semibold text-[#2E6B34]">
              Tailored For You~
            </span>
          </div>
          <h2 className="mt-3 text-h2 font-medium text-balance text-[#1F3124]">
            How we support <span className="text-[#3A7D38]">your health.</span>
          </h2>
        </div>

        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {coreServices.map((pillar) => {
            const Icon = pillarIcons[pillar.id] ?? Sparkles;
            return (
              <li key={pillar.id}>
                <div className="flex h-full flex-col rounded-2xl border border-forest/10 bg-white p-5 shadow-lift">
                    <div className="flex min-h-[3.5rem] items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#E7F2D9] text-[#28592D]">
                        <Icon aria-hidden className="size-4" strokeWidth={1.75} />
                      </span>
                      <h3 className="font-display text-lg leading-snug font-medium text-[#1F3124]">{pillar.title}</h3>
                    </div>

                    <div
                      tabIndex={0}
                      className="group relative mt-4 aspect-[4/3] overflow-hidden rounded-xl bg-sage-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                    >
                      <img
                        src={pillar.image}
                        alt={pillar.imageAlt}
                        width={800}
                        height={600}
                        loading="lazy"
                        className="h-full w-full object-cover transition-all duration-300 group-hover:scale-105 group-hover:blur-sm group-focus-within:scale-105 group-focus-within:blur-sm"
                      />
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#163620]/70 p-5 text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                        <p className="text-sm leading-relaxed text-cream">{pillar.description}</p>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <Link
                        to="/services/$slug"
                        params={{ slug: pillar.id }}
                        className={ctaClass("primary", "w-full justify-center px-3 py-2.5 text-xs sm:text-sm")}
                      >
                        View Service
                      </Link>
                      <Link
                        to="/contact"
                        className={ctaClass("outline", "w-full justify-center px-3 py-2.5 text-xs sm:text-sm")}
                      >
                        Contact
                      </Link>
                    </div>
                  </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
