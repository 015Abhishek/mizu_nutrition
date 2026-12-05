import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { Component, lazy, Suspense, useEffect, useState, type CSSProperties, type ReactNode } from "react";

import bowl from "@/assets/hero.jpg.asset.json";
import portrait from "@/assets/misu-portrait.jpg.asset.json";
import { BookButton, CtaArrow, ctaClass } from "@/components/common/cta";
import { site } from "@/config/site";

const HeroScene = lazy(() => import("@/components/three/HeroScene"));

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/** Static decorative shapes: shown on mobile, low-power devices and when WebGL is unavailable. */
function StaticDecor() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <span className="drift absolute -top-4 left-2 size-14 rounded-full bg-sun" />
      <span className="drift absolute top-1/2 -left-5 size-6 rounded-full bg-coral" style={{ "--delay": "1.2s" } as CSSProperties} />
      <span className="drift blob-a absolute right-0 -bottom-5 size-16 bg-leaf/70" style={{ "--delay": "0.6s" } as CSSProperties} />
    </div>
  );
}

function HeroDecor() {
  const [use3d, setUse3d] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cores = navigator.hardwareConcurrency ?? 4;
    let webgl = false;
    try {
      webgl = Boolean(document.createElement("canvas").getContext("webgl2"));
    } catch {
      webgl = false;
    }
    setUse3d(desktop && !reduce && cores >= 4 && webgl);
  }, []);

  if (!use3d) return <StaticDecor />;
  return (
    <SceneBoundary fallback={<StaticDecor />}>
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>
    </SceneBoundary>
  );
}

const delay = (s: number) => ({ "--delay": `${s}s` }) as CSSProperties;

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div aria-hidden className="blob-b absolute -top-40 -left-40 size-[28rem] bg-sage-soft" />
      <div className="container-page relative grid items-center gap-14 pt-10 pb-16 lg:grid-cols-12 lg:gap-8 lg:pt-16 lg:pb-24">
        <div className="lg:col-span-6">
          <p className="eyebrow rise-in text-coral-deep">Personalised Nutrition • Healthier Living</p>
          <h1 className="mt-6 text-hero font-medium text-forest">
            <span className="rise-in block" style={delay(0.1)}>
              Eat <em className="text-coral-deep">Better.</em>
            </span>
            <span className="rise-in block" style={delay(0.22)}>
              Feel <em className="text-coral-deep">Better.</em>
            </span>
            <span className="rise-in block" style={delay(0.34)}>
              Live Better.
            </span>
          </h1>
          <p className="rise-in mt-7 max-w-xl text-lead text-ink/80" style={delay(0.5)}>
            Discover personalised nutrition that fits your lifestyle, supports your health goals and helps you build
            sustainable habits — without unnecessary restrictions.
          </p>
          <div className="rise-in mt-9 flex flex-wrap gap-3" style={delay(0.62)}>
            <BookButton location="hero" />
            <Link to="/services" className={ctaClass("outline")}>
              Explore Our Services
              <CtaArrow />
            </Link>
          </div>
          <p className="rise-in mt-8 flex items-center gap-2 text-sm font-medium text-forest" style={delay(0.74)}>
            <MapPin aria-hidden className="size-4 text-coral-deep" />
            Online &amp; Clinic Consultations Available
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="relative mx-auto w-full max-w-md lg:max-w-[30rem]">
            <div aria-hidden className="blob-a absolute -inset-x-6 top-10 -bottom-6 bg-sage/60" />
            <div aria-hidden className="absolute -top-6 -right-4 size-28 rounded-full bg-sun/70" />
            <img
              src={portrait.url}
              alt={`Misu, nutritionist at ${site.name}, seated at her clinic desk`}
              width={1200}
              height={1500}
              fetchPriority="high"
              className="reveal-mask arch relative aspect-[4/5] w-full object-cover shadow-lift"
            />
            <div className="rise-in absolute -bottom-6 -left-4 w-32 overflow-hidden rounded-2xl border-4 border-cream shadow-lift sm:w-40 lg:-left-10" style={delay(0.9)}>
              <img src={bowl.url} alt="Fresh nourish bowl with greens, avocado and chickpeas" width={1120} height={1400} className="aspect-square w-full object-cover" />
            </div>
            <p className="rise-in absolute top-8 -right-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-forest shadow-soft lg:-right-8" style={delay(1)}>
              {site.city} &amp; Online
            </p>
            <HeroDecor />
          </div>
        </div>
      </div>
    </section>
  );
}
