import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock } from "lucide-react";

import { formatDate, type BlogPost } from "@/data/blog";
import { cn } from "@/lib/utils";

export function PostMeta({ post, className }: { post: BlogPost; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground", className)}>
      <span>{post.author}</span>
      <span aria-hidden>·</span>
      <time dateTime={post.published}>{formatDate(post.published)}</time>
      <span aria-hidden>·</span>
      <span className="inline-flex items-center gap-1">
        <Clock aria-hidden className="size-3.5" />
        {post.readingMinutes} min read
      </span>
    </p>
  );
}

export function BlogCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <article className={cn("group h-full", featured && "lg:grid lg:grid-cols-12 lg:items-center lg:gap-10")}>
      <Link
        to="/blog/$slug"
        params={{ slug: post.slug }}
        className={cn("block overflow-hidden rounded-3xl", featured && "lg:col-span-7")}
        tabIndex={-1}
        aria-hidden
      >
        <img
          src={post.image}
          alt=""
          width={1400}
          height={933}
          loading="lazy"
          className={cn("w-full object-cover transition-transform duration-700 group-hover:scale-105", featured ? "aspect-[3/2]" : "aspect-[4/3]")}
        />
      </Link>
      <div className={cn("pt-6", featured && "lg:col-span-5 lg:pt-0")}>
        <p className="eyebrow inline-block rounded-full bg-peach px-3 py-1.5 text-[0.65rem] text-forest-deep">{post.category}</p>
        <h3 className={cn("mt-4 font-display font-medium text-forest", featured ? "text-h3 md:text-4xl md:leading-tight" : "text-2xl leading-snug")}>
          <Link to="/blog/$slug" params={{ slug: post.slug }} className="underline-offset-4 hover:underline">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <PostMeta post={post} className="mt-4" />
        <Link to="/blog/$slug" params={{ slug: post.slug }} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:underline" aria-label={`Read article: ${post.title}`}>
          Read Article
          <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
