import { createFileRoute } from "@tanstack/react-router";
import { Clock } from "lucide-react";

import { BookButton, WhatsAppLink } from "@/components/common/cta";
import { CTASection } from "@/components/common/CTASection";
import { FAQAccordion, faqJsonLd } from "@/components/common/FAQAccordion";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProgrammeGrid } from "@/components/sections/Programmes";
import { pageMeta } from "@/config/seo";
import { contact } from "@/config/contact";
import { programmeFaqs } from "@/data/programmes";

export const Route = createFileRoute("/diet-programmes")({
  head: () => ({
    meta: pageMeta(
      "Diet Programmes, Packages & Pricing — Misu The Diet Guru",
      "Initial Consultation (₹1,999/-) and Follow-Up Package (₹999/- for the next 2 sessions). Clinical nutrition and lifestyle counseling.",
    ),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqJsonLd(programmeFaqs)) }],
  }),
  component: ProgrammesPage,
});

function ProgrammesPage() {
  return (
    <>
      <PageHero
        label="Diet Programmes, Packages & Pricing"
        title="Consultation packages."
        text="Initial Consultation (₹1,999/-) for clinical assessment and diet formulation, followed by our 2-session Follow-Up Package (₹999/-)."
        crumbs={[{ label: "Home", to: "/" }, { label: "Diet Programmes" }]}
      >
        <BookButton location="programmes_hero">Book Consultation</BookButton>
        <WhatsAppLink location="programmes_hero" variant="outline" />
      </PageHero>

      <section className="section-y bg-cream">
        <div className="container-page">
          <ProgrammeGrid />
          {contact.hours ? (
            <div className="mx-auto mt-10 flex max-w-md items-center justify-center gap-3 rounded-2xl border border-forest/10 bg-white px-6 py-4 text-sm text-ink shadow-soft">
              <Clock aria-hidden className="size-4 shrink-0 text-forest" />
              <span>
                <strong className="font-semibold text-forest">Clinic Timings:</strong> {contact.hours}
              </span>
            </div>
          ) : null}
        </div>
      </section>

      <section className="section-y bg-offwhite">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading label="FAQs" title="Good to know before you begin." />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={programmeFaqs} />
          </div>
        </div>
      </section>

      <CTASection location="programmes_cta" buttonLabel="Book Consultation" title="Ready to get started?" />
    </>
  );
}
