import { CalendarCheck, ClipboardList, HeartHandshake, MessagesSquare } from "lucide-react";
import { useEffect, useRef } from "react";

import { BookButton } from "@/components/common/cta";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";

export const steps = [
  { icon: CalendarCheck, title: "Book Your Consultation", text: "Choose your preferred nutrition service and consultation type." },
  { icon: MessagesSquare, title: "Understand Your Needs", text: "Discuss your lifestyle, health goals, dietary habits and personal requirements." },
  { icon: ClipboardList, title: "Receive Your Personalised Plan", text: "Get a nutrition plan designed around your individual needs." },
  { icon: HeartHandshake, title: "Stay Supported", text: "Receive guidance, progress reviews and follow-up support according to your selected programme." },
];

export function HowItWorks({ showHeading = true }: { showHeading?: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  // Timeline line fills as the section scrolls through the viewport (GSAP ScrollTrigger).
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let revert = () => {};
    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        const trigger = { trigger: el, start: "top 75%", end: "bottom 65%", scrub: 0.6 };
        gsap.fromTo("[data-line='x']", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: trigger });
        gsap.fromTo("[data-line='y']", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: trigger });
      }, el);
      revert = () => ctx.revert();
    })();
    return () => {
      cancelled = true;
      revert();
    };
  }, []);

  return (
    <section className="section-y bg-cream">
      <div className="container-page">
        {showHeading ? (
          <SectionHeading align="center" label="Your Wellness Journey" title="Four Simple Steps Towards a Healthier You." />
        ) : null}
        <div ref={root} className="relative mt-16">
          <div aria-hidden className="absolute top-7 right-[12.5%] left-[12.5%] hidden h-px bg-forest/15 lg:block">
            <div data-line="x" className="h-full origin-left bg-coral" />
          </div>
          <div aria-hidden className="absolute top-0 bottom-0 left-7 w-px bg-forest/15 lg:hidden">
            <div data-line="y" className="h-full origin-top bg-coral" />
          </div>
          <ol className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 0.12} className="relative grid grid-cols-[auto_minmax(0,1fr)] gap-6 lg:block lg:text-center">
                  <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border border-forest/15 bg-white text-forest shadow-soft lg:mx-auto">
                    <Icon aria-hidden className="size-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="eyebrow text-coral-deep lg:mt-6">Step 0{i + 1}</p>
                    <h3 className="mt-2 font-display text-xl font-medium text-forest md:text-2xl">{title}</h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground lg:mx-auto lg:max-w-xs">{text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <Reveal className="mt-14 text-center">
          <BookButton location="how_it_works">Start Your Wellness Journey</BookButton>
        </Reveal>
      </div>
    </section>
  );
}
