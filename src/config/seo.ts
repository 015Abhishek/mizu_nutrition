import { site } from "./site";

/** Builds the per-page head metadata used by every route. */
export function pageMeta(title: string, description: string, type: "website" | "article" = "website") {
  const fullTitle = title.includes(site.name) ? title : `${title} | ${site.name}`;
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
