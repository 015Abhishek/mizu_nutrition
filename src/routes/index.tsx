import { createFileRoute } from "@tanstack/react-router";

import { faqJsonLd } from "@/components/common/FAQAccordion";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Hero } from "@/components/sections/Hero";
import { BlogSection, ContactSection, FaqSection, ProgrammesSection, ServicesSection } from "@/components/sections/HomeSections";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { pageMeta } from "@/config/seo";
import { site } from "@/config/site";
import { faqs } from "@/data/faqs";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      `${site.name} — Dietitian & Nutritionist in ${site.city}`,
      "Personalised nutrition consultations in Ahmedabad and online. Weight management, PCOD/PCOS, diabetes and thyroid, skin and hair, pregnancy and lifestyle nutrition.",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: site.name,
          description: site.description,
          address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, addressCountry: "IN" },
          areaServed: site.country,
        }),
      },
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd(faqs)) },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <AboutPreview />
      <ServicesSection />
      <WhyChoose />
      <HowItWorks />
      <Testimonials />
      <ProgrammesSection />
      <BlogSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
