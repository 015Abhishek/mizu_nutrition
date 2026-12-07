import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { services, type Service } from "@/data/services";
import { cn } from "@/lib/utils";

export function ServiceCard({ service, className }: { service: Service; className?: string }) {
  return (
    <Link
      to="/services/$slug"
      params={{ slug: service.slug }}
      className={cn(
        "group flex h-full flex-col rounded-2xl border border-forest/10 bg-white p-6 transition-colors hover:border-forest/30 md:p-7",
        className,
      )}
    >
      <h3 className="font-display text-xl font-medium text-forest">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-forest">
        Learn more
        <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export function ServiceBentoGrid() {
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <li key={service.slug}>
          <ServiceCard service={service} />
        </li>
      ))}
    </ul>
  );
}
