import { createFileRoute } from "@tanstack/react-router";

import { posts } from "@/data/blog";
import { services } from "@/data/services";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const paths = [
          "/",
          "/about",
          "/services",
          ...services.map((s) => `/services/${s.slug}`),
          "/diet-programmes",
          "/success-stories",
          "/blog",
          ...posts.map((p) => `/blog/${p.slug}`),
          "/contact",
          "/book-consultation",
          "/privacy-policy",
          "/terms-and-conditions",
          "/medical-disclaimer",
          "/cancellation-refund-policy",
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${origin}${p}</loc></url>`).join("\n")}
</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
