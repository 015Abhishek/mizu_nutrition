import { Link } from "@tanstack/react-router";

import { ContactInfo, SocialLinks } from "@/components/common/ContactInfo";
import { site } from "@/config/site";
import { images } from "@/data/images";
import { legalNav, mainNav } from "@/data/navigation";
import { coreServices } from "@/data/services";

const linkClass = "text-sm text-cream/75 underline-offset-4 transition-colors hover:text-cream hover:underline";

export function Footer() {
  return (
    <footer className="bg-forest pb-20 text-cream lg:pb-0">
      <div className="mx-auto grid w-full max-w-[1380px] gap-10 px-5 py-14 md:grid-cols-2 md:px-8 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <img
              src={images.logo}
              alt=""
              width={56}
              height={56}
              loading="lazy"
              className="size-14 rounded-full bg-white p-1 object-contain"
            />
            <div>
              <p className="font-display text-xl font-medium text-cream">{site.name}</p>
              <p className="text-xs text-cream/70">Clinical Nutrition &amp; Lifestyle Counseling</p>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/75">{site.tagline}</p>
          <SocialLinks className="mt-5" />
        </div>

        <nav aria-label="Quick links" className="lg:col-span-2">
          <h2 className="text-xs font-semibold tracking-wider text-cream/60 uppercase">Pages</h2>
          <ul className="mt-4 space-y-2.5">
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
          <h2 className="text-xs font-semibold tracking-wider text-cream/60 uppercase">Services</h2>
          <ul className="mt-4 space-y-2.5">
            {coreServices.map((s) => (
              <li key={s.id}>
                <Link to="/services/$slug" params={{ slug: s.id }} className={linkClass}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="text-xs font-semibold tracking-wider text-cream/60 uppercase">Contact</h2>
          <ContactInfo className="mt-4 text-cream/85 [&_.eyebrow]:hidden [&_span]:size-8" />
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="mx-auto flex w-full max-w-[1380px] flex-col gap-3 px-5 py-5 text-xs text-cream/70 md:px-8 lg:flex-row lg:items-center lg:justify-between">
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
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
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
