import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

export function PageHero({
  label,
  title,
  text,
  crumbs,
  tone = "bg-offwhite",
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
    <section className={cn("border-b border-forest/10", tone)}>
      <div className="container-page grid items-center gap-10 py-12 md:py-16 lg:grid-cols-12">
        <div className={cn(image ? "lg:col-span-7" : "lg:col-span-9")}>
          {crumbs ? <Breadcrumbs items={crumbs} /> : null}
          {label ? <p className="eyebrow mt-6 text-muted-foreground">{label}</p> : null}
          <h1 className="mt-3 text-hero font-medium text-balance text-forest">{title}</h1>
          {text ? <p className="mt-4 max-w-2xl text-lead text-ink/80">{text}</p> : null}
          {children ? <div className="mt-7 flex flex-wrap gap-3">{children}</div> : null}
        </div>
        {image ? (
          <div className="lg:col-span-5">
            <img
              src={image}
              alt={imageAlt}
              width={1400}
              height={1050}
              fetchPriority="high"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
