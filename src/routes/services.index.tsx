import { createFileRoute } from "@tanstack/react-router";

import { BookButton } from "@/components/common/cta";
import { CTASection } from "@/components/common/CTASection";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CoreServicePillars } from "@/components/sections/HomeServices";
import { pageMeta } from "@/config/seo";
import { images } from "@/data/images";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: pageMeta(
      "Nutrition Services — Misu The Diet Guru",
      "Clinical Nutrition & Disease Management, Customized Body-Composition Diet Plans, and Clean Eating & Lifestyle Counseling by Misu The Diet Guru.",
    ),
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services & Descriptions"
        title="Clinical nutrition & lifestyle care."
        text="Clean, evidence-based dietary guidance tailored to your medical profile, body composition, and everyday routine."
        crumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}
        image={images.kitchen}
        imageAlt="Fresh vegetables and fruit on a bright kitchen counter"
      >
        <BookButton location="services_hero">Book Consultation</BookButton>
      </PageHero>
      <section className="section-y bg-cream">
        <div className="container-page">
          <SectionHeading
            label="Our Services"
            title="How Misu supports your health."
            text="Focused on sustainable life transformation without temporary fad diets or unnecessary medication."
          />
          <div className="mt-8">
            <CoreServicePillars />
          </div>
        </div>
      </section>
      <CTASection location="services_cta" />
    </>
  );
}
