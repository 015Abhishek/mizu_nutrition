import { Link } from "@tanstack/react-router";

import logo from "@/assets/logo.jpg.asset.json";
import { ContactInfo, SocialLinks } from "@/components/common/ContactInfo";
import { site } from "@/config/site";
import { legalNav, mainNav } from "@/data/navigation";
import { services } from "@/data/services";

const linkClass = "text-cream/75 underline-offset-4 transition-colors hover:text-cream hover:underline";

export function Footer() {
  return (
    <footer className="bg-forest pb-24 text-cream lg:pb-0">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <div className="inline-block rounded-2xl bg-white p-2">
            <img src={logo.url} alt={`${site.name} logo`} width={640} height={723} loading="lazy" className="h-28 w-auto" />
          </div>
          <p className="mt-6 max-w-sm leading-relaxed text-cream/75">
            Personalised nutrition guidance in {site.city} and online — practical, sustainable and built around your everyday life.
          </p>
          <SocialLinks className="mt-6" />
        </div>

        <nav aria-label="Quick links" className="lg:col-span-2">
          <h2 className="eyebrow font-sans text-sun">Quick Links</h2>
          <ul className="mt-5 space-y-3">
            {mainNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Nutrition services" className="lg:col-span-3">
          <h2 className="eyebrow font-sans text-sun">Nutrition Services</h2>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className={linkClass}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="eyebrow font-sans text-sun">Contact</h2>
          <ContactInfo className="mt-5 text-cream/90 [&_.eyebrow]:hidden [&_span]:size-9" />
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="container-page flex flex-col gap-4 py-6 text-sm text-cream/70 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
            {site.credit.label ? (
              <>
                {" "}
                Website by{" "}
                {site.credit.url ? (
                  <a href={site.credit.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                    {site.credit.label}
                  </a>
                ) : (
                  site.credit.label
                )}
                .
              </>
            ) : null}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
