import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/common/Reveal";
import { services, type Service } from "@/data/services";
import { cn } from "@/lib/utils";

// Each position in the grid has its own size and image treatment.
const layout = [
  { span: "lg:col-span-7", row: false, ratio: "aspect-[16/9]" },
  { span: "lg:col-span-5", row: false, ratio: "aspect-[4/3] lg:aspect-[5/4]" },
  { span: "lg:col-span-4", row: false, ratio: "aspect-[4/3]" },
  { span: "lg:col-span-4", row: false, ratio: "aspect-[4/3]" },
  { span: "lg:col-span-4", row: false, ratio: "aspect-[4/3]" },
  { span: "lg:col-span-12", row: true, ratio: "aspect-[4/3] md:aspect-auto md:h-full" },
] as const;

export function ServiceCard({ service, row = false, ratio = "aspect-[4/3]", className }: { service: Service; row?: boolean; ratio?: string; className?: string }) {
  return (
    <Link
      to="/services/$slug"
      params={{ slug: service.slug }}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift",
        service.tone,
        row && "md:grid md:grid-cols-12",
        className,
      )}
    >
      <div className={cn("overflow-hidden", row ? "md:order-2 md:col-span-7" : "")}>
        <img
          src={service.image}
          alt={service.imageAlt}
          width={1400}
          height={1050}
          loading="lazy"
          className={cn("w-full object-cover transition-transform duration-700 group-hover:scale-105", ratio)}
        />
      </div>
      <div className={cn("flex flex-1 flex-col p-6 md:p-8", row && "md:col-span-5 md:justify-center md:p-12")}>
        <h3 className="text-h3 font-medium text-forest">{service.title}</h3>
        <p className="mt-3 leading-relaxed text-ink/75">{service.description}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-forest">
          Explore Service
          <span className="grid size-8 place-items-center rounded-full bg-forest text-cream transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
            <ArrowUpRight aria-hidden className="size-4" />
          </span>
        </span>
      </div>
    </Link>
  );
}

export function ServiceBentoGrid() {
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
      {services.map((service, i) => {
        const cell = layout[i % layout.length] ?? layout[2];
        return (
          <li key={service.slug} className={cn(cell.span, cell.row && "md:col-span-2")}>
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <ServiceCard service={service} row={cell.row} ratio={cell.ratio} />
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
