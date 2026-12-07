import { createFileRoute } from "@tanstack/react-router";

import { CTASection } from "@/components/common/CTASection";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Hero } from "@/components/sections/Hero";
import { HomeApproach } from "@/components/sections/HomeApproach";
import { HomeProgrammes } from "@/components/sections/HomeProgrammes";
import { HomeServices } from "@/components/sections/HomeServices";
import { Testimonials } from "@/components/sections/Testimonials";
import { pageMeta } from "@/config/seo";
import { site } from "@/config/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      `${site.name} — Clinical Nutrition & Lifestyle Counseling`,
      "Clinical Nutrition & Disease Management, Customized Body-Composition Diet Plans, and Clean Eating & Lifestyle Counseling by Misu (M.Sc., B.Sc. Nutrition).",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: site.name,
          description: site.description,
          areaServed: site.country,
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <HomeServices />
      <HomeApproach />
      <HomeProgrammes />
      <Testimonials className="border-forest/5 bg-[#FFFDF8]" />
      <CTASection location="home_cta" />
    </>
  );
}
