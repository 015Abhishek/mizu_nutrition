import { Link } from "@tanstack/react-router";
import { Quote, Star } from "lucide-react";

import { CtaArrow, ctaClass } from "@/components/common/cta";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { social } from "@/config/social";
import { testimonials, type Testimonial } from "@/data/testimonials";

export function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-3xl bg-white p-8 shadow-soft">
      <Quote aria-hidden className="size-10 text-sage" />
      <blockquote className="mt-5 flex-1 font-display text-lg leading-relaxed text-ink">{item.text}</blockquote>
      <p className="mt-6 flex gap-1" aria-label={`${item.rating} out of 5 stars`}>
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} aria-hidden className={i < item.rating ? "size-4 fill-sun text-sun" : "size-4 text-border"} />
        ))}
      </p>
      <figcaption className="mt-4 flex items-center gap-3">
        {item.photoUrl ? <img src={item.photoUrl} alt="" loading="lazy" width={48} height={48} className="size-12 rounded-full object-cover" /> : null}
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

/** Hidden entirely until genuine testimonials are added to src/data/testimonials.ts. */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="section-y bg-sage-soft">
      <div className="container-page">
        <SectionHeading align="center" label="Client Experiences" title="Real People. Real Experiences." />
        <Carousel opts={{ align: "start" }} className="mt-14 px-2 md:px-12" aria-label="Client testimonials">
          <CarouselContent>
            {testimonials.map((t) => (
              <CarouselItem key={`${t.name}-${t.source}`} className="md:basis-1/2 lg:basis-1/3">
                <TestimonialCard item={t} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:inline-flex" />
          <CarouselNext className="hidden md:inline-flex" />
        </Carousel>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Link to="/success-stories" className={ctaClass("primary")}>
            Read More Client Reviews
            <CtaArrow />
          </Link>
          {social.googleReviews ? (
            <a href={social.googleReviews} target="_blank" rel="noopener noreferrer" className={ctaClass("outline")}>
              Read Google Reviews
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
