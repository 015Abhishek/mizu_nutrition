import { createFileRoute } from "@tanstack/react-router";

import kitchen from "@/assets/kitchen.jpg.asset.json";
import { BookButton } from "@/components/common/cta";
import { CTASection } from "@/components/common/CTASection";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FaqSection } from "@/components/sections/HomeSections";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ServiceBentoGrid } from "@/components/sections/ServiceBentoGrid";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { pageMeta } from "@/config/seo";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: pageMeta(
      "Nutrition Services in Ahmedabad & Online",
      "Explore six personalised nutrition services: weight management, PCOD/PCOS, diabetes and thyroid, skin and hair, pregnancy and lactation, and fitness and lifestyle nutrition.",
    ),
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        label="Nutrition Services"
        title="Guidance shaped around your goals."
        text="Personalised nutrition begins with listening. Each service is adapted to your routine, food preferences and health needs, online or at the clinic in Ahmedabad."
        crumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}
        image={kitchen.url}
        imageAlt="Fresh vegetables and fruit on a bright kitchen counter"
      >
        <BookButton location="services_hero">Get Personalised Nutrition Guidance</BookButton>
      </PageHero>
      <section className="section-y bg-cream">
        <div className="container-page">
          <SectionHeading
            label="Six Areas Of Care"
            title="Choose where you would like to begin."
            text="Not sure which service fits? Start with a consultation and Misu will guide you to the right one."
          />
          <div className="mt-14">
            <ServiceBentoGrid />
          </div>
        </div>
      </section>
      <HowItWorks />
      <WhyChoose />
      <FaqSection />
      <CTASection location="services_cta" />
    </>
  );
}
