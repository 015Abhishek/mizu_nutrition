import { Link } from "@tanstack/react-router";

import { ContactInfo, SocialLinks } from "@/components/common/ContactInfo";
import { CtaArrow, ctaClass } from "@/components/common/cta";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { posts } from "@/data/blog";
import { faqs } from "@/data/faqs";
import { BlogCard } from "./BlogCards";
import { ProgrammeGrid } from "./Programmes";
import { ServiceBentoGrid } from "./ServiceBentoGrid";

export function ServicesSection() {
  return (
    <section className="section-y bg-cream">
      <div className="container-page">
        <SectionHeading
          label="Personalised For You"
          title="Your Health Goals. Our Personalised Approach."
          text="Every individual is different. Discover nutrition guidance designed around your health concerns, lifestyle and personal goals."
        />
        <div className="mt-14">
          <ServiceBentoGrid />
        </div>
        <Reveal className="mt-12 text-center">
          <Link to="/services" className={ctaClass("outline")}>
            Explore All Nutrition Services
            <CtaArrow />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function ProgrammesSection() {
  return (
    <section className="section-y bg-offwhite">
      <div className="container-page">
        <SectionHeading align="center" label="Invest In Your Wellness" title="Find the Right Plan for Your Wellness Journey." />
        <div className="mt-16">
          <ProgrammeGrid />
        </div>
        <Reveal className="mt-12 text-center">
          <Link to="/diet-programmes" className={ctaClass("outline")}>
            View All Programmes
            <CtaArrow />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function BlogSection() {
  const [featured, ...rest] = posts;
  if (!featured) return null;
  return (
    <section className="section-y bg-cream">
      <div className="container-page">
        <SectionHeading label="The Healthy Read" title="A Little Knowledge. A Healthier Lifestyle." />
        <Reveal className="mt-14">
          <BlogCard post={featured} featured />
        </Reveal>
        <ul className="mt-14 grid gap-10 md:grid-cols-3">
          {rest.slice(0, 3).map((post, i) => (
            <li key={post.slug}>
              <Reveal delay={i * 0.1}>
                <BlogCard post={post} />
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-12 text-center">
          <Link to="/blog" className={ctaClass("outline")}>
            Explore the Nutrition Blog
            <CtaArrow />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function FaqSection({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <section className="section-y bg-peach/40">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading label="We Are Here To Help" title="Your Questions, Answered." />
        </div>
        <Reveal className="lg:col-span-8">
          <FAQAccordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}

export function ContactSection({ heading = true }: { heading?: boolean }) {
  return (
    <section className="section-y bg-forest text-cream">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          {heading ? (
            <SectionHeading
              tone="light"
              label="Let's Get Started"
              title="Your Healthier Tomorrow Starts Today."
              text="Take the first step towards a more balanced and healthier lifestyle with personalised nutrition guidance."
            />
          ) : null}
          <Reveal delay={0.1}>
            <ContactInfo className="mt-10 text-cream" />
            <SocialLinks className="mt-8" />
          </Reveal>
        </div>
        <Reveal delay={0.15} className="text-ink lg:col-span-7">
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
