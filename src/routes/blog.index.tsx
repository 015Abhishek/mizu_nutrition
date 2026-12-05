import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";

import { ctaClass } from "@/components/common/cta";
import { CTASection } from "@/components/common/CTASection";
import { PageHero } from "@/components/common/PageHero";
import { BlogCard } from "@/components/sections/BlogCards";
import { pageMeta } from "@/config/seo";
import { blogCategories, posts } from "@/data/blog";
import { cn } from "@/lib/utils";

type BlogSearch = { q?: string; category?: string };
const PAGE_SIZE = 4;

export const Route = createFileRoute("/blog/")({
  validateSearch: (search: Record<string, unknown>): BlogSearch => {
    const q = search["q"];
    const category = search["category"];
    return {
      ...(typeof q === "string" && q ? { q } : {}),
      ...(typeof category === "string" && category ? { category } : {}),
    };
  },
  head: () => ({
    meta: pageMeta(
      "Nutrition Blog — The Healthy Read",
      "Practical articles on balanced Indian meals, weight management, PCOS, healthy recipes and sustainable eating habits.",
    ),
  }),
  component: BlogPage,
});

function BlogPage() {
  const { q = "", category = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [visible, setVisible] = useState(PAGE_SIZE);

  const update = (next: BlogSearch) => {
    setVisible(PAGE_SIZE);
    void navigate({ to: ".", search: next, replace: true, resetScroll: false });
  };
  const withQ = (value: string): BlogSearch => ({ ...(value ? { q: value } : {}), ...(category ? { category } : {}) });
  const withCategory = (value: string): BlogSearch => ({ ...(q ? { q } : {}), ...(value ? { category: value } : {}) });

  const term = q.trim().toLowerCase();
  const filtered = posts.filter(
    (p) =>
      (!category || p.category === category) &&
      (!term || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(term)),
  );
  const filtering = Boolean(term || category);
  const [featured, ...rest] = filtered;
  const list = filtering ? filtered : rest;

  return (
    <>
      <PageHero
        label="The Healthy Read"
        title="A little knowledge. A healthier lifestyle."
        text="General nutrition information to help you make informed everyday choices. Articles are not a substitute for personal medical advice."
        crumbs={[{ label: "Home", to: "/" }, { label: "Nutrition Blog" }]}
      />
      <section className="section-y bg-cream">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
              {["", ...blogCategories].map((c) => (
                <button
                  key={c || "all"}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => update(withCategory(c))}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                    category === c ? "border-forest bg-forest text-cream" : "border-forest/20 text-forest hover:border-forest",
                  )}
                >
                  {c || "All"}
                </button>
              ))}
            </div>
            <label className="relative block w-full shrink-0 lg:w-72">
              <span className="sr-only">Search articles</span>
              <Search aria-hidden className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={q}
                onChange={(e) => update(withQ(e.target.value))}
                placeholder="Search articles"
                className="w-full rounded-full border border-input bg-white py-3 pr-4 pl-11 text-sm focus:border-forest focus:outline-hidden focus:ring-2 focus:ring-forest/20"
              />
            </label>
          </div>

          {!filtering && featured ? (
            <div className="mt-14">
              <BlogCard post={featured} featured />
            </div>
          ) : null}

          {filtered.length === 0 ? (
            <p role="status" className="mt-16 text-center text-lg text-muted-foreground">
              No articles match your search yet. Try another category or search term.
            </p>
          ) : (
            <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {list.slice(0, visible).map((post) => (
                <li key={post.slug}>
                  <BlogCard post={post} />
                </li>
              ))}
            </ul>
          )}

          {list.length > visible ? (
            <div className="mt-14 text-center">
              <button type="button" onClick={() => setVisible((v) => v + PAGE_SIZE)} className={ctaClass("outline")}>
                Load More Articles
              </button>
            </div>
          ) : null}
        </div>
      </section>
      <CTASection location="blog_cta" title="Want guidance made for you?" buttonLabel="Get Personalised Nutrition Guidance" />
    </>
  );
}
