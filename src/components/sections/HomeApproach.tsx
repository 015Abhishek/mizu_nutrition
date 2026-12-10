import { Link } from "@tanstack/react-router";
import { Award, GraduationCap, Stethoscope } from "lucide-react";

import { CtaArrow, ctaClass } from "@/components/common/cta";

const trustHighlights = [
  {
    num: "01",
    icon: GraduationCap,
    title: "Academic Training",
    text: "M.Sc. & B.Sc. in Nutrition.",
  },
  {
    num: "02",
    icon: Stethoscope,
    title: "Hospital Experience",
    text: "2+ years clinical experience, including 6 months at SVP Hospital.",
  },
  {
    num: "03",
    icon: Award,
    title: "Award Recognition",
    text: "“Inspiring Women of Gujarat” by Divya Bhaskar News.",
  },
] as const;

/** Concise Home trust highlight band linking to Misu's full biography on /about. */
export function HomeApproach() {
  return (
    <section className="border-t border-forest/10 bg-[#FFFDF8] py-16 md:py-22">
      <div className="container-page grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <p className="eyebrow text-[#3A7D38]">Why Misu</p>
            <span aria-hidden className="h-px w-12 bg-forest/20" />
            <span aria-hidden className="-rotate-2 font-script text-2xl font-semibold text-[#2E6B34]">
              Trusted Care~
            </span>
          </div>
          <h2 className="mt-3 text-h2 font-medium text-balance text-[#1F3124]">
            Clinical expertise. <span className="text-[#3A7D38]">Personal care.</span>
          </h2>
          <p className="mt-4 max-w-md text-lead text-muted-foreground">
            Hospital-trained clinical knowledge integrated with practical, individualized nutrition counseling.
          </p>
          <div className="mt-7">
            <Link to="/about" className={ctaClass("primary", "rounded-full")}>
              Read About Misu
              <CtaArrow />
            </Link>
          </div>
        </div>

        <ul className="divide-y divide-forest/10 border-y border-forest/10 lg:col-span-7">
          {trustHighlights.map(({ num, icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-5 py-6 first:pt-5 last:pb-5">
              <span className="font-display text-sm font-medium tracking-wider text-[#3A7D38]/75 pt-1">
                {num}
              </span>
              <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-forest/10 bg-[#F3F7EC] text-[#28592D]">
                <Icon aria-hidden className="size-4" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="font-display text-lg font-medium text-[#1F3124]">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
