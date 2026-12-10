import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { breadcrumbJsonLd } from "@/components/common/Breadcrumbs";
import { BookButton, ctaClass, WhatsAppLink } from "@/components/common/cta";
import { CTASection } from "@/components/common/CTASection";
import { FAQAccordion, faqJsonLd } from "@/components/common/FAQAccordion";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceCard } from "@/components/sections/ServiceBentoGrid";
import { pageMeta } from "@/config/seo";
import { contact } from "@/config/contact";
import { site } from "@/config/site";
import { images } from "@/data/images";
import { programmes } from "@/data/programmes";
import { coreServices, getService, services } from "@/data/services";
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
        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink/85 md:text-base">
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
  const coreMeta = coreServices.find((c) => c.id === service.slug);
  const coreIds = new Set(coreServices.map((c) => c.id));
  const related = services
    .filter((s) => s.slug !== service.slug && (coreIds.has(service.slug) ? coreIds.has(s.slug) : true))
    .slice(0, 3);

  return (
    <>
      <PageHero
        label="Nutrition Service"
        title={service.title}
        text={service.intro}
        crumbs={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: service.shortTitle }]}
        image={coreMeta?.image ?? images.kitchen}
        imageAlt={coreMeta?.imageAlt ?? "Fresh vegetables and fruit on a bright kitchen counter"}
      >
        <BookButton location="service_hero" service={service.slug} />
        <WhatsAppLink location="service_hero" message={message} variant="outline" />
      </PageHero>

      <section className="section-y bg-cream">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading label="Overview" title="A balanced starting point." />
            <p className="mt-6 text-lead text-ink/85">{service.understanding}</p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-forest/10 bg-white p-7 md:p-8">
              <h3 className="font-display text-xl font-medium text-forest">Key focus areas</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {service.focus.map((f) => (
                  <li key={f} className="rounded-full border border-forest/15 bg-offwhite px-3.5 py-1.5 text-xs font-medium text-forest">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-offwhite">
        <div className="container-page grid gap-12 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-h3 font-medium text-forest">Common goals and concerns</h2>
            <div className="mt-6">
              <CheckList items={service.goals} />
            </div>
          </div>
          <div>
            <h2 className="text-h3 font-medium text-forest">Who may benefit</h2>
            <div className="mt-6">
              <CheckList items={service.whoBenefits} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-cream">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading label="Approach" title="How guidance is shaped." />
            <ol className="mt-8 space-y-5 border-t border-forest/10 pt-6">
              {service.approach.map((item) => (
                <li key={item} className="list-none border-b border-forest/10 pb-5 text-base leading-relaxed text-ink/85">
                  {item}
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border border-forest/15 bg-white p-7 md:p-8">
            <h3 className="font-display text-xl font-medium text-forest">What to expect</h3>
            <div className="mt-5">
              <CheckList items={service.expect} />
            </div>
            <p className="mt-7 border-t border-forest/10 pt-5 text-xs leading-relaxed text-muted-foreground">
              Nutrition guidance supports healthy habits alongside your doctor's care. It is not a medical diagnosis or treatment, and individual results vary.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y bg-offwhite">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading label="FAQs" title={`Questions about ${service.shortTitle.toLowerCase()}.`} />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      <section className="section-y bg-cream">
        <div className="container-page">
          <SectionHeading
            label="Consultation Fees"
            title="Packages & pricing."
            {...(contact.hours ? { text: `Clinic timings: ${contact.hours}` } : {})}
          />
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {programmes.map((p) => (
              <li key={p.id}>
                <Link
                  to="/diet-programmes"
                  className="block h-full rounded-2xl border border-forest/10 bg-white p-6 shadow-soft transition-colors hover:border-forest/30"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="eyebrow text-muted-foreground">{p.duration}</p>
                    <span className="font-display text-2xl font-medium text-[#28592D]">{p.price}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-medium text-forest">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#28592D] group-hover:underline">
                    View Diet Programmes →
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y bg-offwhite">
        <div className="container-page">
          <SectionHeading label="Other Services" title="Explore more areas of care." />
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {related.map((s) => (
              <li key={s.slug}>
                <ServiceCard service={s} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection location="service_cta" service={service.slug} whatsappMessage={message} title={`Begin your ${service.shortTitle.toLowerCase()} consultation.`} />
    </>
  );
}
