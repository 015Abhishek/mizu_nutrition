import { Link } from "@tanstack/react-router";
import { Leaf } from "lucide-react";

import { BookButton, CtaArrow, ctaClass } from "@/components/common/cta";
import { site } from "@/config/site";
import { images } from "@/data/images";

const archStyle = {
  borderRadius: "50% 50% 1.75rem 1.75rem / 42% 42% 1.75rem 1.75rem",
} as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FAFBF5]">
      {/* Full-bleed background waves flowing edge-to-edge */}
      <svg
        aria-hidden
        viewBox="0 0 1440 620"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Pale sage wash rising gracefully behind the right half */}
        <path
          d="M0 440C280 510 580 540 900 470C1140 415 1290 280 1440 240V620H0V440Z"
          fill="#EDF4E2"
        />
        {/* Brighter soft green sweep wrapping behind lower-right of the arched portrait */}
        <path
          d="M840 585C1040 540 1210 385 1440 285V620H780C800 604 820 592 840 585Z"
          fill="#D2E6B5"
        />
      </svg>

      <div className="container-page relative z-10 grid items-center gap-10 pt-10 pb-16 md:pt-12 md:pb-20 lg:grid-cols-12 lg:gap-8 lg:pt-14 lg:pb-20">
        <div className="lg:col-span-6">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#E4F0D6] px-3.5 py-1.5 text-xs font-medium text-[#28592D]">
            <Leaf aria-hidden className="size-3.5" />
            Healthy Choices. Everyday Balance.
          </p>
          <h1 className="mt-5 text-hero font-medium text-balance text-[#1F3124]">
            Personalised nutrition built around your{" "}
            <span className="relative inline-block text-[#3A7D38]">
              everyday life.
              <svg
                aria-hidden
                viewBox="0 0 260 14"
                fill="none"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-2.5 w-full text-[#83BC6A]"
              >
                <path
                  d="M2 10C68 3 176 2 258 9"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-lead text-ink/75">
            Discover practical nutrition guidance tailored to your routine, familiar Indian meals, and health goals — online or in {site.city}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookButton location="hero" />
            <Link to="/services" className={ctaClass("outline", "bg-white/85")}>
              Explore Services
              <CtaArrow />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-[25.5rem] pr-14 sm:max-w-[29.5rem] sm:pr-20 lg:-mr-3 lg:ml-auto xl:-mr-12">
            {/* Handwritten "Healthy Lifestyle~" + heart outside upper-right arch curve */}
            <div
              aria-hidden
              className="pointer-events-none absolute top-[6%] -right-2 z-20 flex -rotate-6 items-center gap-1.5 text-[#2E6B34] sm:-right-10 lg:-right-7 xl:-right-10"
            >
              <span className="font-script text-2xl leading-[0.95] font-semibold sm:text-[1.85rem]">
                Healthy
                <br />
                Lifestyle~
              </span>
              <svg viewBox="0 0 24 22" fill="none" className="mt-2 size-5 shrink-0 sm:size-6">
                <path
                  d="M12 19.5C12 19.5 2.5 13.4 2.5 6.8C2.5 4 4.7 1.8 7.4 1.8C9.3 1.8 10.9 2.9 12 4.5C13.1 2.9 14.7 1.8 16.6 1.8C19.3 1.8 21.5 4 21.5 6.8C21.5 13.4 12 19.5 12 19.5Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Three radiating green strokes sitting over the full-bleed sage wave outside the arch */}
            <svg
              aria-hidden
              viewBox="0 0 56 56"
              fill="none"
              className="pointer-events-none absolute right-1.5 bottom-[20%] z-20 w-10 sm:right-2 sm:w-12"
            >
              <path
                d="M8 22L14 6M14 31L31 15M18 42L38 35"
                stroke="#2E6B34"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Arched portrait */}
            <div className="relative z-10 overflow-hidden shadow-lift" style={archStyle}>
              <img
                src={images.misuPortrait}
                alt={`Misu, nutritionist at ${site.name}, reading a nutrition book`}
                width={682}
                height={1024}
                fetchPriority="high"
                style={archStyle}
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Smooth S-wave dipping under text and rising softly under the portrait */}
      <svg
        aria-hidden
        viewBox="0 0 1440 84"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 w-full md:h-16"
      >
        <path d="M0 16C340 78 960 76 1440 18V84H0V16Z" fill="#FFFDF8" />
      </svg>
    </section>
  );
}
