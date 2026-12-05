import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

export function PageHero({
  label,
  title,
  text,
  crumbs,
  tone = "bg-sage-soft",
  image,
  imageAlt = "",
  children,
}: {
  label: string;
  title: ReactNode;
  text?: string;
  crumbs?: Crumb[];
  tone?: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className={cn("relative overflow-hidden", tone)}>
      <div aria-hidden className="blob-a absolute -top-24 -right-24 size-80 bg-cream/60" />
      <div className="container-page relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-12">
        <div className={cn(image ? "lg:col-span-7" : "lg:col-span-9")}>
          {crumbs ? <Breadcrumbs items={crumbs} /> : null}
          <p className="eyebrow rise-in mt-6 text-coral-deep">{label}</p>
          <h1 className="rise-in mt-4 text-h2 font-medium text-balance text-forest md:text-[clamp(2.5rem,5vw,4.25rem)] md:leading-[1.05]" style={{ "--delay": "0.08s" } as CSSProperties}>
            {title}
          </h1>
          {text ? (
            <p className="rise-in mt-6 max-w-2xl text-lead text-ink/80" style={{ "--delay": "0.16s" } as CSSProperties}>
              {text}
            </p>
          ) : null}
          {children ? (
            <div className="rise-in mt-8 flex flex-wrap gap-3" style={{ "--delay": "0.24s" } as CSSProperties}>
              {children}
            </div>
          ) : null}
        </div>
        {image ? (
          <div className="lg:col-span-5">
            <img
              src={image}
              alt={imageAlt}
              width={1400}
              height={1050}
              fetchPriority="high"
              className="reveal-mask blob-b aspect-[4/3] w-full object-cover shadow-lift"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
