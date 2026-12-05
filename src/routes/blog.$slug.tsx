import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { Check, Link2 } from "lucide-react";
import { useState } from "react";

import logo from "@/assets/logo.jpg.asset.json";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/common/Breadcrumbs";
import { ctaClass } from "@/components/common/cta";
import { CTASection } from "@/components/common/CTASection";
import { ScrollProgress } from "@/components/common/ScrollProgress";
import { BlogCard, PostMeta } from "@/components/sections/BlogCards";
import { pageMeta } from "@/config/seo";
import { site } from "@/config/site";
import { formatDate, getPost, headingId, posts } from "@/data/blog";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.post;
    if (!p) return { meta: [{ title: `Article not found | ${site.name}` }, { name: "robots", content: "noindex" }] };
    return {
      meta: pageMeta(p.title, p.excerpt, "article"),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: p.title,
            description: p.excerpt,
            datePublished: p.published,
            dateModified: p.updated,
            author: { "@type": "Organization", name: p.author },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Nutrition Blog", path: "/blog" },
              { name: p.title, path: `/blog/${p.slug}` },
            ]),
          ),
        },
      ],
    };
  },
  component: ArticlePage,
  notFoundComponent: ArticleNotFound,
  errorComponent: ArticleError,
});

function ArticleNotFound() {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-h2 font-medium text-forest">Article not found</h1>
      <p className="mt-4 text-muted-foreground">This article does not exist or has been moved.</p>
      <Link to="/blog" className={ctaClass("primary", "mt-8")}>
        Back to the Blog
      </Link>
    </div>
  );
}

function ArticleError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-h2 font-medium text-forest">This article didn't load</h1>
      <Link to="/blog" className={ctaClass("primary", "mt-8")}>
        Back to the Blog
      </Link>
    </div>
  );
}

function ShareLinks({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const share = (kind: "whatsapp" | "x" | "copy") => {
    const url = window.location.href;
    if (kind === "copy") {
      void navigator.clipboard.writeText(url).then(() => setCopied(true));
      return;
    }
    const target =
      kind === "whatsapp"
        ? `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`
        : `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
    window.open(target, "_blank", "noopener,noreferrer");
  };
  const btn = "rounded-full border border-forest/20 px-4 py-2 text-sm font-medium text-forest transition-colors hover:border-forest hover:bg-sage-soft";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-semibold text-forest">Share:</span>
      <button type="button" className={btn} onClick={() => share("whatsapp")}>WhatsApp</button>
      <button type="button" className={btn} onClick={() => share("x")}>X</button>
      <button type="button" className={btn} onClick={() => share("copy")}>
        {copied ? <Check aria-hidden className="mr-1 inline size-4" /> : <Link2 aria-hidden className="mr-1 inline size-4" />}
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}

function ArticlePage() {
  const { post } = Route.useLoaderData();
  const related = posts.filter((p) => p.slug !== post.slug).sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category)).slice(0, 3);

  return (
    <>
      <ScrollProgress />
      <article>
        <header className="bg-sage-soft">
          <div className="container-page max-w-4xl py-12 md:py-16">
            <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Nutrition Blog", to: "/blog" }, { label: post.title }]} />
            <p className="eyebrow mt-8 inline-block rounded-full bg-white px-3 py-1.5 text-[0.65rem] text-forest-deep">{post.category}</p>
            <h1 className="mt-5 text-h2 font-medium text-balance text-forest md:text-[clamp(2.5rem,5vw,4rem)] md:leading-[1.08]">{post.title}</h1>
            <p className="mt-5 text-lead text-ink/80">{post.excerpt}</p>
            <PostMeta post={post} className="mt-6" />
            {post.updated !== post.published ? (
              <p className="mt-1 text-sm text-muted-foreground">
                Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
              </p>
            ) : null}
          </div>
        </header>

        <div className="container-page max-w-4xl">
          <img
            src={post.image}
            alt={post.imageAlt}
            width={1400}
            height={933}
            fetchPriority="high"
            className="-mt-6 aspect-[16/9] w-full rounded-3xl object-cover shadow-lift"
          />
        </div>

        <div className="container-page grid max-w-6xl gap-12 py-14 lg:grid-cols-12 lg:py-20">
          <aside className="lg:col-span-4">
            <nav aria-label="Table of contents" className="rounded-2xl border border-forest/15 bg-white p-6 lg:sticky lg:top-28">
              <h2 className="eyebrow font-sans text-coral-deep">In this article</h2>
              <ol className="mt-4 space-y-3">
                {post.sections.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${headingId(s.heading)}`} className="text-sm leading-snug text-ink/80 underline-offset-4 hover:text-forest hover:underline">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="lg:col-span-8">
            {post.sections.map((s) => (
              <section key={s.heading} className="mb-10">
                <h2 id={headingId(s.heading)} className="text-h3 font-medium text-forest">
                  {s.heading}
                </h2>
                {s.paragraphs.map((p) => (
                  <p key={p} className="mt-4 text-lg leading-relaxed text-ink/85">
                    {p}
                  </p>
                ))}
                {s.bullets ? (
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-relaxed text-ink/85 marker:text-coral">
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            <p className="rounded-2xl bg-sun-soft px-5 py-4 text-sm leading-relaxed text-forest-deep">
              This article shares general nutrition information and is not medical advice. Please consult your doctor
              or a qualified dietitian for guidance specific to you. See our{" "}
              <Link to="/medical-disclaimer" className="font-semibold underline underline-offset-4">
                Medical Disclaimer
              </Link>
              .
            </p>

            <div className="mt-8 border-y border-forest/10 py-6">
              <ShareLinks title={post.title} />
            </div>

            <div className="mt-8 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 rounded-2xl bg-white p-6 shadow-soft">
              <img src={logo.url} alt="" width={640} height={723} loading="lazy" className="h-20 w-auto rounded-xl" />
              <div>
                <p className="eyebrow text-coral-deep">Written by</p>
                <p className="mt-1 font-display text-xl text-forest">{post.author}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Personalised nutrition guidance in {site.city} and online.{" "}
                  <Link to="/about" className="font-semibold text-forest underline underline-offset-4">
                    About Misu
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="section-y bg-offwhite">
        <div className="container-page">
          <h2 className="text-h2 font-medium text-forest">Related articles</h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CTASection location="article_cta" title="Want guidance made for you?" />
    </>
  );
}
