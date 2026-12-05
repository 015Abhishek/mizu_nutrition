import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { breadcrumbJsonLd } from "@/components/common/Breadcrumbs";
import { BookButton, ctaClass, WhatsAppLink } from "@/components/common/cta";
import { CTASection } from "@/components/common/CTASection";
import { FAQAccordion, faqJsonLd } from "@/components/common/FAQAccordion";
import { PageHero } from "@/components/common/PageHero";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ProgrammeGrid } from "@/components/sections/Programmes";
import { ServiceCard } from "@/components/sections/ServiceBentoGrid";
import { pageMeta } from "@/config/seo";
import { site } from "@/config/site";
import { getService, services } from "@/data/services";
import { cn } from "@/lib/utils";
import { serviceWhatsAppMessage } from "@/lib/whatsapp";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    if (!s) return { meta: [{ title: `Service not found | ${site.name}` }, { name: "robots", content: "noindex" }] };
    return {
      meta: pageMeta(s.metaTitle, s.metaDescription),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.title,
            description: s.description,
            provider: { "@type": "ProfessionalService", name: site.name },
            areaServed: site.country,
          }),
        },
        { type: "application/ld+json", children: JSON.stringify(faqJsonLd(s.faqs)) },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: s.shortTitle, path: `/services/${s.slug}` },
            ]),
          ),
        },
      ],
    };
  },
  component: ServicePage,
  notFoundComponent: ServiceNotFound,
  errorComponent: ServiceError,
});

function ServiceNotFound() {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-h2 font-medium text-forest">Service not found</h1>
      <p className="mt-4 text-muted-foreground">This service page does not exist. Explore all our nutrition services instead.</p>
      <Link to="/services" className={ctaClass("primary", "mt-8")}>
        View All Services
      </Link>
    </div>
  );
}

function ServiceError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-h2 font-medium text-forest">This page didn't load</h1>
      <Link to="/services" className={ctaClass("primary", "mt-8")}>
        View All Services
      </Link>
    </div>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 leading-relaxed text-ink/85">
          <Check aria-hidden className="mt-1 size-4 shrink-0 text-forest" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function ServicePage() {
  const { service } = Route.useLoaderData();
  const message = serviceWhatsAppMessage(service.whatsappLabel);
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        label="Nutrition Service"
        title={service.title}
        text={service.intro}
        tone={service.tone}
        image={service.image}
        imageAlt={service.imageAlt}
        crumbs={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: service.shortTitle }]}
      >
        <BookButton location="service_hero" service={service.slug} />
        <WhatsAppLink location="service_hero" message={message} variant="outline" />
      </PageHero>

      <section className="section-y bg-cream">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading label="Understanding The Concern" title="A clear, balanced starting point." />
            <Reveal delay={0.1}>
              <p className="mt-8 text-lead text-ink/85">{service.understanding}</p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="lg:col-span-5">
            <div className={cn("rounded-3xl p-8 md:p-10", service.tone)}>
              <h3 className="font-display text-2xl font-medium text-forest">What this service focuses on</h3>
              <ul className="mt-6 flex flex-wrap gap-2">
                {service.focus.map((f) => (
                  <li key={f} className="rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-forest">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-offwhite">
        <div className="container-page grid gap-12 md:grid-cols-2 lg:gap-20">
          <Reveal>
            <span aria-hidden className={cn("block h-1.5 w-16 rounded-full", service.accent)} />
            <h2 className="mt-6 text-h3 font-medium text-forest">Common goals and concerns</h2>
            <div className="mt-6">
              <CheckList items={service.goals} />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span aria-hidden className={cn("block h-1.5 w-16 rounded-full", service.accent)} />
            <h2 className="mt-6 text-h3 font-medium text-forest">Who may benefit</h2>
            <div className="mt-6">
              <CheckList items={service.whoBenefits} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-forest text-cream">
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading tone="light" label="Personalised Approach" title="How guidance is shaped for you." />
            <ol className="mt-10 space-y-6">
              {service.approach.map((item, i) => (
                <Reveal key={item} delay={i * 0.06}>
                  <li className="grid list-none grid-cols-[auto_minmax(0,1fr)] gap-5 border-b border-cream/15 pb-6">
                    <span className="font-display text-2xl text-sun">0{i + 1}</span>
                    <span className="text-lg leading-relaxed text-cream/90">{item}</span>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-cream p-8 text-ink md:p-10">
              <h3 className="font-display text-2xl font-medium text-forest">What to expect from a consultation</h3>
              <div className="mt-6">
                <CheckList items={service.expect} />
              </div>
              <p className="mt-8 border-t border-forest/10 pt-6 text-sm leading-relaxed text-muted-foreground">
                Nutrition guidance supports healthy habits and works alongside your doctor's care. It is not a medical
                diagnosis or treatment, and individual results vary.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <HowItWorks />

      <section className="section-y bg-offwhite">
        <div className="container-page">
          <SectionHeading align="center" label="Relevant Programmes" title="Choose the level of support you need." />
          <div className="mt-16">
            <ProgrammeGrid />
          </div>
        </div>
      </section>

      <section className="section-y bg-cream">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading label="Frequently Asked" title={`Questions about ${service.shortTitle.toLowerCase()}.`} />
          </div>
          <Reveal className="lg:col-span-8">
            <FAQAccordion items={service.faqs} />
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-sage-soft">
        <div className="container-page">
          <SectionHeading label="Related Services" title="You may also be interested in." />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {related.map((s) => (
              <li key={s.slug}>
                <ServiceCard service={s} className="bg-white" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection location="service_cta" service={service.slug} whatsappMessage={message} title={`Begin your ${service.shortTitle.toLowerCase()} journey.`} />
    </>
  );
}
