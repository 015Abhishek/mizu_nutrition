import { createFileRoute } from "@tanstack/react-router";
import { MessageSquareHeart } from "lucide-react";

import { ctaClass } from "@/components/common/cta";
import { CTASection } from "@/components/common/CTASection";
import { PageHero } from "@/components/common/PageHero";
import { TestimonialCard } from "@/components/sections/Testimonials";
import { pageMeta } from "@/config/seo";
import { social } from "@/config/social";
import { testimonials } from "@/data/testimonials";

export const Route = createFileRoute("/success-stories")({
  head: () => ({
    meta: pageMeta(
      "Success Stories & Client Experiences",
      "Genuine client experiences with Misu The Diet Guru, shared with consent.",
    ),
  }),
  component: StoriesPage,
});

function StoriesPage() {
  return (
    <>
      <PageHero
        label="Client Experiences"
        title="Real people. Real experiences."
        text="Only genuine experiences, shared with each client's consent, are published here. Individual results vary."
        crumbs={[{ label: "Home", to: "/" }, { label: "Success Stories" }]}
      />
      <section className="section-y bg-cream">
        <div className="container-page">
          {testimonials.length > 0 ? (
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <li key={`${t.name}-${t.source}`}>
                  <TestimonialCard item={t} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mx-auto max-w-xl rounded-2xl border border-forest/15 bg-white p-10 text-center md:p-12">
              <MessageSquareHeart aria-hidden className="mx-auto size-10 text-forest/60" strokeWidth={1.5} />
              <h2 className="mt-5 text-h3 font-medium text-forest">Client stories are on their way.</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                We publish experiences only once clients have given their consent. Stories will appear here as they are shared.
              </p>
            </div>
          )}
          {social.googleReviews || social.googleBusinessProfile ? (
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {social.googleReviews ? (
                <a href={social.googleReviews} target="_blank" rel="noopener noreferrer" className={ctaClass("outline")}>
                  Read Google Reviews
                </a>
              ) : null}
              {social.googleBusinessProfile ? (
                <a href={social.googleBusinessProfile} target="_blank" rel="noopener noreferrer" className={ctaClass("outline")}>
                  View Google Business Profile
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>
      <CTASection location="stories_cta" title="Start your consultation." buttonLabel="Book Consultation" />
    </>
  );
}
