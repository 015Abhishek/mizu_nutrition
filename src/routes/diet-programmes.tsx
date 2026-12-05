import { createFileRoute } from "@tanstack/react-router";
import { Building2, Video } from "lucide-react";

import { BookButton, WhatsAppLink } from "@/components/common/cta";
import { CTASection } from "@/components/common/CTASection";
import { FAQAccordion, faqJsonLd } from "@/components/common/FAQAccordion";
import { PageHero } from "@/components/common/PageHero";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProgrammeGrid } from "@/components/sections/Programmes";
import { pageMeta } from "@/config/seo";
import { site } from "@/config/site";
import { comparisonRows, programmeFaqs, programmes } from "@/data/programmes";

export const Route = createFileRoute("/diet-programmes")({
  head: () => ({
    meta: pageMeta(
      "Diet Programmes — Personalised Diet Plans in Ahmedabad",
      "Compare the one-time consultation, one-month nutrition programme and three-month wellness programme. Available online and at the clinic in Ahmedabad.",
    ),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqJsonLd(programmeFaqs)) }],
  }),
  component: ProgrammesPage,
});

function ProgrammesPage() {
  return (
    <>
      <PageHero
        label="Diet Programmes"
        title="Find the right plan for your wellness journey."
        text="Three ways to work with Misu — from a single consultation to longer-term guidance. Every programme is available online or at the clinic."
        tone="bg-sun-soft"
        crumbs={[{ label: "Home", to: "/" }, { label: "Diet Programmes" }]}
      >
        <BookButton location="programmes_hero">Find Your Nutrition Plan</BookButton>
        <WhatsAppLink location="programmes_hero" variant="outline" />
      </PageHero>

      <section className="section-y bg-cream">
        <div className="container-page">
          <ProgrammeGrid />
        </div>
      </section>

      <section className="section-y bg-offwhite">
        <div className="container-page">
          <SectionHeading label="Compare Programmes" title="What each programme includes." />
          <Reveal className="mt-12 overflow-x-auto rounded-2xl border border-forest/15 bg-white">
            <table className="w-full min-w-[40rem] text-left">
              <caption className="sr-only">Programme feature comparison</caption>
              <thead>
                <tr className="bg-forest text-cream">
                  <th scope="col" className="px-6 py-4 text-sm font-semibold">Feature</th>
                  {programmes.map((p) => (
                    <th key={p.id} scope="col" className="px-6 py-4 font-display text-lg font-medium">{p.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-t border-forest/10">
                    <th scope="row" className="px-6 py-4 text-sm font-semibold text-forest">{row.label}</th>
                    {row.values.map((v, i) => (
                      <td key={`${row.label}-${i}`} className="px-6 py-4 text-ink/85">{v}</td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-forest/10 bg-sage-soft/50">
                  <th scope="row" className="px-6 py-4 text-sm font-semibold text-forest">Price (INR)</th>
                  {programmes.map((p) => (
                    <td key={p.id} className="px-6 py-4 font-semibold text-forest">{p.price || "Contact for Pricing"}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-sage-soft">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl bg-white p-8 md:p-10">
              <Video aria-hidden className="size-8 text-forest" strokeWidth={1.5} />
              <h2 className="mt-5 text-h3 font-medium text-forest">Online consultations</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">Consult from wherever you are. Every programme can be followed fully online.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl bg-white p-8 md:p-10">
              <Building2 aria-hidden className="size-8 text-forest" strokeWidth={1.5} />
              <h2 className="mt-5 text-h3 font-medium text-forest">Clinic consultations</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">Prefer to meet in person? Request a clinic consultation in {site.city} when you book.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-cream">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading label="Programme FAQs" title="Good to know before you begin." />
          </div>
          <Reveal className="lg:col-span-8">
            <FAQAccordion items={programmeFaqs} />
          </Reveal>
        </div>
      </section>

      <CTASection location="programmes_cta" buttonLabel="Book Your Programme" title="Ready to choose your programme?" />
    </>
  );
}
