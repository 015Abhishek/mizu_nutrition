import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { Crumb } from "./Breadcrumbs";

export function PageHero({
  label: _label,
  title,
  text,
  crumbs: _crumbs,
  tone = "bg-[#1B4B2A] text-cream",
  image,
  imageAlt = "",
  children,
}: {
  label?: string;
  title: ReactNode;
  text?: string;
  crumbs?: Crumb[];
  tone?: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className={cn("relative overflow-hidden border-b border-forest/20", tone)}>
      {/* Subtle botanical & editorial background accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-28 -right-24 size-[30rem] rounded-full bg-[#2E6B34]/45 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-24 size-[22rem] rounded-full bg-[#86B86B]/15 blur-3xl"
      />

      <div className="container-page relative z-10 grid items-center gap-10 pt-28 pb-14 md:pt-32 md:pb-20 lg:grid-cols-12">
        <div className={cn(image ? "lg:col-span-7" : "lg:col-span-9")}>
          <h1 className="text-hero font-medium text-balance text-cream">{title}</h1>
          {text ? (
            <p className="mt-5 max-w-2xl border-l-2 border-[#86B86B]/70 pl-4 text-lead text-cream/85">
              {text}
            </p>
          ) : null}
          {children ? <div className="mt-7 flex flex-wrap gap-3">{children}</div> : null}
        </div>

        {image ? (
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-cream/15 bg-white/10 p-2.5 shadow-lift backdrop-blur-sm">
              <img
                src={image}
                alt={imageAlt}
                width={1400}
                height={1050}
                fetchPriority="high"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
