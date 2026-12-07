import { Link } from "@tanstack/react-router";
import { Award, GraduationCap, Stethoscope } from "lucide-react";

import { CtaArrow, ctaClass } from "@/components/common/cta";

const trustHighlights = [
  {
    icon: GraduationCap,
    title: "Academic Training",
    text: "M.Sc. & B.Sc. in Nutrition.",
  },
  {
    icon: Stethoscope,
    title: "Hospital Experience",
    text: "2+ years clinical experience, including 6 months at SVP Hospital.",
  },
  {
    icon: Award,
    title: "Award Recognition",
    text: "“Inspiring Women of Gujarat” by Divya Bhaskar News.",
  },
] as const;

/** Concise Home trust highlight band linking to Misu's full biography on /about. */
export function HomeApproach() {
  return (
    <section className="relative overflow-hidden border-t border-forest/5 bg-[#FFFDF8] py-16 md:py-20">
      <svg
        aria-hidden
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full"
      >
        <path d="M0 190C360 110 720 230 1120 130C1260 95 1365 45 1440 20V280H0V190Z" fill="#EDF4E2" opacity="0.65" />
      </svg>

      <div className="container-page relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <p className="eyebrow text-[#3A7D38]">Why Misu</p>
            <span aria-hidden className="h-px w-12 bg-forest/20" />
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

        <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
          {trustHighlights.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex flex-col items-center rounded-2xl border border-forest/10 bg-white px-5 py-7 text-center shadow-soft"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-[#E7F2D9] text-[#28592D]">
                <Icon aria-hidden className="size-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-4 font-display text-lg font-medium text-[#1F3124]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
