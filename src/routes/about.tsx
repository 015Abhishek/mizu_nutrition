import { createFileRoute } from "@tanstack/react-router";

import portrait from "@/assets/misu-portrait.jpg.asset.json";
import kitchen from "@/assets/kitchen.jpg.asset.json";
import { SocialLinks } from "@/components/common/ContactInfo";
import { BookButton } from "@/components/common/cta";
import { CTASection } from "@/components/common/CTASection";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { pageMeta } from "@/config/seo";
import { site } from "@/config/site";
import { about } from "@/data/about";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: pageMeta(
      "About Misu — Nutritionist in Ahmedabad",
      "Meet Misu, the nutrition guide behind Misu The Diet Guru, and her practical, personalised approach to sustainable healthy eating.",
    ),
  }),
  component: AboutPage,
});

function CredentialList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className="font-display text-2xl font-medium text-forest">{title}</h3>
      <ul className="mt-4 space-y-2 text-ink/85">
        {items.map((item) => (
          <li key={item} className="border-l-2 border-sage pl-4">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function AboutPage() {
  const hasCredentials = about.qualifications.length + about.certifications.length + about.experience.length > 0;
  return (
    <>
      <section className="relative overflow-hidden bg-peach/50">
        <div className="container-page grid items-center gap-12 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <p className="eyebrow rise-in text-coral-deep">About Misu</p>
            <h1 className="rise-in mt-4 text-hero font-medium text-balance text-forest">
              Nutrition guidance that feels <em className="text-coral-deep">personal.</em>
            </h1>
            <p className="rise-in mt-6 max-w-2xl text-lead text-ink/80">{about.intro}</p>
            <div className="rise-in mt-8 flex flex-wrap items-center gap-5">
              <BookButton location="about_hero">Speak With Misu</BookButton>
              <SocialLinks className="text-forest" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              <div aria-hidden className="blob-a absolute -inset-5 bg-cream" />
              <img
                src={portrait.url}
                alt={`Misu of ${site.name} at her clinic desk`}
                width={1200}
                height={1500}
                fetchPriority="high"
                className="reveal-mask arch relative aspect-[4/5] w-full object-cover shadow-lift"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-cream">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading label="Nutrition Philosophy" title="Healthy living, without the extremes." />
          </div>
          <div className="space-y-6 lg:col-span-7">
            {about.philosophy.map((p, i) => (
              <Reveal key={p} delay={i * 0.08}>
                <p className="border-l-2 border-coral pl-6 font-display text-xl leading-relaxed text-ink md:text-2xl">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-sage-soft">
        <div className="container-page grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <img src={kitchen.url} alt="Fresh vegetables and fruit on a bright kitchen counter" width={1400} height={933} loading="lazy" className="blob-b aspect-[3/2] w-full object-cover shadow-lift" />
          </Reveal>
          <div className="lg:col-span-6">
            <SectionHeading label="Personalised Wellness" title="An approach built around you." />
            <ol className="mt-10 space-y-8">
              {about.approach.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.08}>
                  <li className="grid list-none grid-cols-[auto_minmax(0,1fr)] gap-5">
                    <span className="font-display text-4xl text-coral-deep">0{i + 1}</span>
                    <div>
                      <h3 className="font-display text-2xl font-medium text-forest">{item.title}</h3>
                      <p className="mt-2 leading-relaxed text-ink/80">{item.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {hasCredentials ? (
        <section className="section-y bg-offwhite">
          <div className="container-page">
            <SectionHeading label="Professional Background" title="Qualifications & experience." />
            <div className="mt-12 grid gap-12 md:grid-cols-3">
              <CredentialList title="Education" items={about.qualifications} />
              <CredentialList title="Certifications" items={about.certifications} />
              <CredentialList title="Experience" items={about.experience} />
            </div>
          </div>
        </section>
      ) : null}

      {about.milestones.length > 0 ? (
        <section className="section-y bg-cream">
          <div className="container-page">
            <SectionHeading label="Professional Journey" title="Milestones along the way." />
            <ol className="mt-12 space-y-10 border-l border-forest/20 pl-8">
              {about.milestones.map((m) => (
                <li key={m.year + m.title} className="relative">
                  <span aria-hidden className="absolute top-2 -left-[2.3rem] size-3 rounded-full bg-coral" />
                  <p className="eyebrow text-coral-deep">{m.year}</p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-forest">{m.title}</h3>
                  <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      <HowItWorks />
      <CTASection location="about_cta" buttonLabel="Speak With Misu" />
    </>
  );
}
