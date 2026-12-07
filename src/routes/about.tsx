import { createFileRoute } from "@tanstack/react-router";

import { SocialLinks } from "@/components/common/ContactInfo";
import { BookButton } from "@/components/common/cta";
import { CTASection } from "@/components/common/CTASection";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Testimonials } from "@/components/sections/Testimonials";
import { pageMeta } from "@/config/seo";
import { site } from "@/config/site";
import { about } from "@/data/about";
import { images } from "@/data/images";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: pageMeta(
      "About Misu — Clinical Dietitian & Lifestyle Counselor",
      "Misu (M.Sc., B.Sc. Nutrition) is a Clinical Dietitian & Lifestyle Counselor with 2+ years experience including 6 months at SVP Hospital, honored with Divya Bhaskar's Inspiring Women of Gujarat award.",
    ),
  }),
  component: AboutPage,
});

function CredentialList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className="font-display text-xl font-medium text-forest">{title}</h3>
      <ul className="mt-4 space-y-2 text-sm text-ink/85">
        {items.map((item) => (
          <li key={item} className="border-l-2 border-forest/20 pl-4">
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
      <section className="border-b border-forest/10 bg-offwhite">
        <div className="container-page grid items-center gap-12 py-12 md:py-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-muted-foreground">Clinical Dietitian &amp; Lifestyle Counselor</p>
            <h1 className="mt-3 text-hero font-medium text-balance text-forest">{site.tagline}</h1>
            <p className="mt-5 max-w-2xl text-lead text-ink/80">{about.intro}</p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
              {about.founderIntro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <BookButton location="about_hero">Speak With Misu</BookButton>
              <SocialLinks className="text-forest" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src={images.misuPortrait}
              alt={`Misu of ${site.name} reading a nutrition book`}
              width={682}
              height={1024}
              fetchPriority="high"
              className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
            />
          </div>
        </div>
      </section>

      <section className="section-y bg-cream">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading label="Philosophy" title="Healthy living without the extremes." />
          </div>
          <div className="space-y-6 lg:col-span-7">
            {about.philosophy.map((p) => (
              <p key={p} className="border-l-2 border-forest/20 pl-6 text-lead text-ink/85">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-offwhite">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <img
              src={images.kitchen}
              alt="Fresh vegetables and fruit on a sunlit kitchen counter"
              width={1400}
              height={933}
              loading="lazy"
              className="aspect-[3/2] w-full rounded-2xl object-cover"
            />
          </div>
          <div className="lg:col-span-6">
            <SectionHeading label="Approach" title="How consultations work." />
            <ol className="mt-8 space-y-6 border-t border-forest/10 pt-8">
              {about.approach.map((item) => (
                <li key={item.title} className="list-none">
                  <h3 className="font-display text-xl font-medium text-forest">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {hasCredentials ? (
        <section className="section-y bg-cream">
          <div className="container-page">
            <SectionHeading label="Background" title="Qualifications, hospital experience & recognition." />
            <div className="mt-10 grid gap-10 md:grid-cols-3">
              <CredentialList title="Academic Qualifications" items={about.qualifications} />
              <CredentialList title="Clinical Experience" items={about.experience} />
              <CredentialList title="Recognition" items={[about.recognition.summary]} />
            </div>
          </div>
        </section>
      ) : null}

      <Testimonials className="border-forest/5 bg-offwhite" />

      {about.milestones.length > 0 ? (
        <section className="section-y bg-offwhite">
          <div className="container-page">
            <SectionHeading label="Journey" title="Milestones along the way." />
            <ol className="mt-10 space-y-8 border-l border-forest/20 pl-8">
              {about.milestones.map((m) => (
                <li key={m.year + m.title} className="relative">
                  <span aria-hidden className="absolute top-2 -left-[2.3rem] size-2.5 rounded-full bg-forest" />
                  <p className="eyebrow text-muted-foreground">{m.year}</p>
                  <h3 className="mt-1.5 font-display text-xl font-medium text-forest">{m.title}</h3>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      <CTASection location="about_cta" buttonLabel="Speak With Misu" />
    </>
  );
}
