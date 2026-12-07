import { Link } from "@tanstack/react-router";
import { Leaf } from "lucide-react";

import { ctaClass } from "@/components/common/cta";
import { programmes } from "@/data/programmes";

/** Compact Home teaser of consultation fees directing visitors to /diet-programmes for full inclusions. */
export function HomeProgrammes() {
  return (
    <section className="border-t border-forest/5 bg-[#FAFBF5] py-16 md:py-20">
      <div className="container-page">
        <div className="mx-auto max-w-xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#E4F0D6] px-3.5 py-1.5 text-xs font-medium text-[#28592D]">
            <Leaf aria-hidden className="size-3.5" />
            Packages &amp; Pricing
          </p>
          <h2 className="mt-4 text-h2 font-medium text-balance text-[#1F3124]">
            Simple consultation <span className="text-[#3A7D38]">options.</span>
          </h2>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {programmes.map((p) => (
            <li
              key={p.id}
              className="flex flex-col rounded-2xl border border-forest/10 bg-white p-6 shadow-soft md:p-7"
            >
              <div className="flex items-baseline justify-between gap-3">
                <p className="eyebrow text-muted-foreground">{p.duration}</p>
                <span className="font-display text-2xl font-medium text-[#28592D]">{p.price}</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-medium text-[#1F3124]">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
              <div className="mt-5 grid grid-cols-2 gap-2.5">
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
