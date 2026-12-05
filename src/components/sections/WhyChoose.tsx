import { BookOpenCheck, CalendarHeart, Laptop, Sprout, UserRoundCheck, UtensilsCrossed } from "lucide-react";

import thali from "@/assets/thali.jpg.asset.json";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";

export const benefits = [
  { icon: UserRoundCheck, title: "Personalised Nutrition Plans", text: "Nutrition guidance tailored to individual goals, food habits and lifestyle." },
  { icon: Sprout, title: "Practical & Sustainable Approach", text: "Focus on realistic habits rather than restrictive short-term diets." },
  { icon: UtensilsCrossed, title: "Indian Food Compatibility", text: "Practical meal guidance that can incorporate familiar Indian foods." },
  { icon: BookOpenCheck, title: "Evidence-Informed Nutrition", text: "Nutrition recommendations guided by appropriate professional knowledge." },
  { icon: CalendarHeart, title: "Regular Guidance & Follow-Ups", text: "Ongoing support and adjustments according to the selected programme." },
  { icon: Laptop, title: "Flexible Consultations", text: "Choose between online consultations and clinic appointments." },
];

function Benefit({ item, align }: { item: (typeof benefits)[number]; align: "left" | "right" }) {
  const Icon = item.icon;
  return (
    <div className={align === "right" ? "lg:text-right" : ""}>
      <span className={`grid size-12 place-items-center rounded-full bg-white text-forest shadow-soft ${align === "right" ? "lg:ml-auto" : ""}`}>
        <Icon aria-hidden className="size-5" strokeWidth={1.5} />
      </span>
      <h3 className="mt-4 font-display text-xl font-medium text-forest">{item.title}</h3>
      <p className="mt-2 leading-relaxed text-ink/75">{item.text}</p>
    </div>
  );
}

export function WhyChoose() {
  return (
    <section className="section-y relative overflow-hidden bg-sage-soft">
      <div className="container-page">
        <SectionHeading
          align="center"
          label="The Misu Difference"
          title="Nutrition That Understands You."
          text="Your nutrition journey should be practical, personalised and designed around your real life."
        />
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-3 lg:gap-10">
          <div className="grid gap-10 sm:grid-cols-3 lg:grid-cols-1">
            {benefits.slice(0, 3).map((b, i) => (
              <Reveal key={b.title} delay={i * 0.1}>
                <Benefit item={b} align="right" />
              </Reveal>
            ))}
          </div>
          <Reveal className="order-first lg:order-none">
            <div className="relative mx-auto max-w-sm">
              <div aria-hidden className="absolute -inset-4 rounded-full border border-forest/20" />
              <img
                src={thali.url}
                alt="Overhead view of a balanced Indian thali with rice, dal, vegetables and curd"
                width={1120}
                height={1400}
                loading="lazy"
                className="arch relative aspect-[4/5] w-full object-cover shadow-lift"
              />
            </div>
          </Reveal>
          <div className="grid gap-10 sm:grid-cols-3 lg:grid-cols-1">
            {benefits.slice(3).map((b, i) => (
              <Reveal key={b.title} delay={i * 0.1}>
                <Benefit item={b} align="left" />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
