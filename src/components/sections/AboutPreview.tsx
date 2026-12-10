import { Link } from "@tanstack/react-router";
import { Heart, Leaf, Zap } from "lucide-react";

import { CtaArrow, ctaClass } from "@/components/common/cta";
import { images } from "@/data/images";

const focusItems = [
  { icon: Leaf, title: "Evidence-Based Nutrition" },
  { icon: Heart, title: "Tailored to Your Routine" },
  { icon: Zap, title: "Sustainable Habits" },
] as const;

export function AboutPreview() {
  return (
    <section className="relative overflow-hidden bg-[#FFFDF8] py-14 md:py-20 lg:py-24">
      {/* Shared SVG clipPath matching the mockup's organic left-bleeding bowl silhouette */}
      <svg aria-hidden className="pointer-events-none absolute size-0">
        <defs>
          <clipPath id="focus-bowl-clip" clipPathUnits="objectBoundingBox">
            <path d="M0 0.14 C0.03 0.04 0.12 0.015 0.24 0.015 L0.74 0.015 C0.89 0.015 0.98 0.09 0.97 0.24 C0.96 0.44 0.92 0.68 0.89 0.80 C0.86 0.92 0.78 0.97 0.65 0.955 C0.44 0.93 0.20 0.86 0 0.65 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Left-bleeding bowl + tight bottom-left pale sage crescent matching mockup */}
      <div className="pointer-events-none relative mx-auto mb-10 max-w-md px-4 lg:absolute lg:top-1/2 lg:left-0 lg:mb-0 lg:w-[46vw] lg:max-w-[660px] lg:-translate-y-1/2 lg:px-0">
        <div className="relative aspect-[11/10] w-full">
          {/* Pale sage crescent hugging ONLY the lower-left curve (zero blob on the right) */}
          <svg
            aria-hidden
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <path
              d="M0 62 C18 84 42 93 66 95.5 C44 99.5 16 96 0 84 Z"
              fill="#EEF4E4"
            />
          </svg>

          <img
            src={images.hero}
            alt="Fresh nourish bowl with spinach, avocado, roasted chickpeas and tomatoes"
            width={1024}
            height={1024}
            loading="lazy"
            style={{ clipPath: "url(#focus-bowl-clip)" }}
            className="relative h-full w-full object-cover"
          />

          {/* Subtle leaf pair accent on the lower-right curve matching the mockup */}
          <svg
            aria-hidden
            viewBox="0 0 90 76"
            fill="none"
            className="pointer-events-none absolute right-[5%] bottom-[3%] z-10 w-16 sm:w-20"
          >
            <path
              d="M44 48 C48 22 66 10 82 14 C78 34 62 46 44 48 Z"
              fill="#5C9345"
              opacity="0.82"
            />
            <path
              d="M46 48 C56 32 70 22 80 15"
              stroke="#E6F2D6"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M42 50 C24 54 14 44 10 34 C26 32 38 40 42 50 Z"
              fill="#4B7F36"
              opacity="0.85"
            />
            <path
              d="M46 52 C60 48 74 56 80 68 C64 70 52 62 46 52 Z"
              fill="#4B7F36"
              opacity="0.9"
            />
          </svg>
        </div>
      </div>

      {/* Subtle botanical leaf watermark on far right edge */}
      <svg
        aria-hidden
        viewBox="0 0 120 180"
        fill="none"
        className="pointer-events-none absolute top-10 -right-4 hidden w-24 text-sage/25 lg:block"
      >
        <path d="M98 18C48 26 24 62 30 98C66 94 96 62 98 18Z" fill="currentColor" />
        <path d="M108 102C64 98 34 120 32 152C68 156 98 134 108 102Z" fill="currentColor" />
      </svg>

      <div className="container-page relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div aria-hidden className="hidden lg:col-span-6 lg:block lg:min-h-[26rem]" />

        <div className="lg:col-span-6">
          <div className="flex items-center gap-3">
            <p className="eyebrow text-[#3A7D38]">Our Focus</p>
            <span aria-hidden className="h-px w-12 bg-forest/20" />
            <span aria-hidden className="-rotate-3 font-script text-2xl font-semibold text-[#2E6B34]">
              Real Food. Real Balance~
            </span>
          </div>
          <h2 className="mt-3 text-h2 font-medium text-balance text-[#1F3124]">
            Clean nutrition for <span className="text-[#3A7D38]">lasting wellness.</span>
          </h2>
          <p className="mt-4 max-w-lg text-lead text-muted-foreground">
            Moving away from temporary fad diets toward practical, balanced food habits designed around your life.
          </p>

          <ul className="mt-8 grid grid-cols-3 gap-4">
            {focusItems.map(({ icon: Icon, title }) => (
              <li key={title} className="flex flex-col items-center text-center sm:items-start sm:text-left">
                <span className="grid size-12 place-items-center rounded-full bg-[#E7F2D9] text-[#28592D]">
                  <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                </span>
                <span className="mt-3 text-xs leading-snug font-medium text-ink sm:text-sm">{title}</span>
              </li>
            ))}
          </ul>

          <Link
            to="/about"
            className={ctaClass("outline", "mt-8 border-[#C8DEC0] bg-[#E5F0D8] text-[#1F4A26] hover:bg-[#D7E8C7]")}
          >
            Learn More
            <CtaArrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
