import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";

import { formatDate, type BlogPost } from "@/data/blog";
import { cn } from "@/lib/utils";

export function PostMeta({ post, className }: { post: BlogPost; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted-foreground", className)}>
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

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-forest/10 bg-white p-6 transition-colors hover:border-forest/25">
      {post.image ? (
        <Link to="/blog/$slug" params={{ slug: post.slug }} className="mb-5 block overflow-hidden rounded-xl" tabIndex={-1} aria-hidden>
          <img
            src={post.image}
            alt=""
            width={1400}
            height={933}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover"
          />
        </Link>
      ) : null}
      <p className="eyebrow text-muted-foreground">{post.category}</p>
      <h3 className="mt-2.5 font-display text-xl leading-snug font-medium text-forest">
        <Link to="/blog/$slug" params={{ slug: post.slug }} className="underline-offset-4 hover:underline">
          {post.title}
        </Link>
      </h3>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
      <PostMeta post={post} className="mt-4" />
      <Link
        to="/blog/$slug"
        params={{ slug: post.slug }}
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:underline"
        aria-label={`Read article: ${post.title}`}
      >
        Read Article
        <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
    </article>
  );
}
