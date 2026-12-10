import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export type Crumb = { label: string; to?: "/" | "/services" | "/blog" };

export function Breadcrumbs({ items, dark = false }: { items: Crumb[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${dark ? "text-cream/70" : "text-muted-foreground"}`}>
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {i > 0 ? <ChevronRight aria-hidden className="size-3.5" /> : null}
            {item.to ? (
              <Link
                to={item.to}
                className={`underline-offset-4 hover:underline ${dark ? "hover:text-cream" : "hover:text-forest"}`}
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={`font-medium ${dark ? "text-cream" : "text-forest"}`}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: item.path })),
  };
}
