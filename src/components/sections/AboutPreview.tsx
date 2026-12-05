import { Link } from "@tanstack/react-router";

import portrait from "@/assets/misu-portrait.jpg.asset.json";
import thali from "@/assets/thali.jpg.asset.json";
import { CtaArrow, ctaClass } from "@/components/common/cta";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { about } from "@/data/about";

export function AboutPreview() {
  return (
    <section className="section-y bg-offwhite">
      <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            <div aria-hidden className="blob-b absolute -top-8 -left-8 size-40 bg-peach" />
            <img
              src={portrait.url}
              alt="Misu at her clinic in Ahmedabad"
              width={1200}
              height={1500}
              loading="lazy"
              className="blob-a relative aspect-[4/5] w-full object-cover object-top shadow-lift"
            />
            <img
              src={thali.url}
              alt="Balanced Indian thali"
              width={1120}
              height={1400}
              loading="lazy"
              className="absolute -right-4 -bottom-8 aspect-square w-32 rounded-full border-4 border-offwhite object-cover shadow-soft sm:w-40"
            />
            <p aria-hidden className="absolute -bottom-4 left-4 -rotate-6 font-display text-5xl text-forest italic">
              Misu
            </p>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <SectionHeading label="Meet Your Nutrition Guide" title="Meet the Mind Behind Your Healthier Tomorrow." />
          <Reveal delay={0.1}>
            <blockquote className="mt-8 border-l-2 border-coral pl-6 font-display text-xl leading-relaxed text-ink md:text-2xl">
              {about.intro}
            </blockquote>
          </Reveal>
          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {about.approach.map((item, i) => (
              <Reveal key={item.title} delay={0.15 + i * 0.08}>
                <li className="list-none">
                  <p className="font-display text-3xl text-sage">0{i + 1}</p>
                  <h3 className="mt-2 font-sans text-base font-semibold text-forest">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.3}>
            <Link to="/about" className={ctaClass("primary", "mt-10")}>
              Learn More About Misu
              <CtaArrow />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
