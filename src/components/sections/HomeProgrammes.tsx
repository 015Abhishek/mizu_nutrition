import { Link } from "@tanstack/react-router";

import { ctaClass } from "@/components/common/cta";
import { programmes } from "@/data/programmes";

/** Compact Home teaser of consultation fees directing visitors to /diet-programmes for full inclusions. */
export function HomeProgrammes() {
  return (
    <section className="border-t border-forest/10 bg-[#FAFBF5] py-16 md:py-20">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-4 border-b border-forest/10 pb-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-h2 font-medium text-balance text-[#1F3124]">
              Simple consultation <span className="text-[#3A7D38]">options.</span>
            </h2>
          </div>
          <p aria-hidden className="-rotate-1 font-script text-2xl font-semibold text-[#2E6B34]">
            Simple &amp; Transparent~
          </p>
        </div>

        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {programmes.map((p) => (
            <li
              key={p.id}
              className="flex h-full flex-col rounded-xl border border-forest/12 bg-white p-6 transition-colors hover:border-forest/30 md:p-7"
            >
              <div className="flex items-baseline justify-between gap-3 border-b border-forest/8 pb-4">
                <p className="eyebrow text-muted-foreground">{p.duration}</p>
                <span className="font-display text-2xl font-medium text-[#28592D]">{p.price}</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-medium text-[#1F3124]">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
              <div className="mt-6 grid grid-cols-2 gap-2.5">
                <Link
                  to="/diet-programmes"
                  className={ctaClass("primary", "w-full justify-center px-3 py-2.5 text-xs sm:text-sm")}
                >
                  View
                </Link>
                <Link
                  to="/contact"
                  className={ctaClass("outline", "w-full justify-center px-3 py-2.5 text-xs sm:text-sm")}
                >
                  Contact
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
