import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";

import { ctaClass } from "@/components/common/cta";
import { SectionHeading } from "@/components/common/SectionHeading";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { social } from "@/config/social";
import { testimonials, type Testimonial } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-forest/10 bg-white p-7 shadow-soft">
      <Quote aria-hidden className="size-7 text-forest/30" />
      <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink">{item.text}</blockquote>
      <p className="mt-6 flex gap-1" aria-label={`${item.rating} out of 5 stars`}>
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} aria-hidden className={i < item.rating ? "size-4 fill-sun text-sun" : "size-4 text-border"} />
        ))}
      </p>
      <figcaption className="mt-4 flex items-center gap-3">
        {item.photoUrl ? (
          <img
            src={item.photoUrl}
            alt=""
            loading="lazy"
            width={48}
            height={48}
            className="size-12 rounded-full object-cover"
          />
        ) : null}
        <span>
          <span className="block font-semibold text-forest">{item.name}</span>
          <span className="block text-sm text-muted-foreground">
            {item.category} · {item.source}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Auto-sliding Success Stories carousel; pauses on hover/focus and supports arrow & touch navigation. */
export function Testimonials({ className }: { className?: string }) {
  const [api, setApi] = useState<CarouselApi>();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!api || paused || testimonials.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      api.scrollNext();
    }, 4500);

    return () => window.clearInterval(timer);
  }, [api, paused]);

  if (testimonials.length === 0) return null;

  return (
    <section className={cn("section-y border-t border-forest/10 bg-cream", className)}>
      <div className="container-page">
        <SectionHeading
          label="Success Stories"
          title="Client experiences."
          text="Client feedback on practical, individualized nutrition and lifestyle counseling."
        />
        <div
          className="mt-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <Carousel
            setApi={setApi}
            opts={{ align: "start", loop: true }}
            className="px-0 md:px-12"
            aria-label="Success stories"
          >
            <CarouselContent>
              {testimonials.map((t) => (
                <CarouselItem key={`${t.name}-${t.source}`} className="md:basis-1/2 lg:basis-1/3">
                  <TestimonialCard item={t} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0 hidden border-forest/20 bg-white text-forest hover:bg-sage-soft md:inline-flex" />
            <CarouselNext className="right-0 hidden border-forest/20 bg-white text-forest hover:bg-sage-soft md:inline-flex" />
          </Carousel>

          <div className="mt-6 flex items-center justify-center gap-3 md:hidden">
            <button
              type="button"
              onClick={() => api?.scrollPrev()}
              aria-label="Previous story"
              className="grid size-9 place-items-center rounded-full border border-forest/20 bg-white text-forest"
            >
              <ArrowLeft aria-hidden className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => api?.scrollNext()}
              aria-label="Next story"
              className="grid size-9 place-items-center rounded-full border border-forest/20 bg-white text-forest"
            >
              <ArrowRight aria-hidden className="size-4" />
            </button>
          </div>
        </div>

        {social.googleReviews ? (
          <div className="mt-10 flex justify-center">
            <a href={social.googleReviews} target="_blank" rel="noopener noreferrer" className={ctaClass("outline")}>
              Read Google Reviews
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
