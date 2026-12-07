import { images } from "@/data/images";
import { BookButton, WhatsAppLink } from "./cta";

export function CTASection({
  title = "Ready to get started?",
  text = "Request your consultation appointment or message us directly with your questions.",
  buttonLabel = "Book Consultation",
  service,
  whatsappMessage,
  location,
}: {
  title?: string;
  text?: string;
  buttonLabel?: string;
  service?: string;
  whatsappMessage?: string;
  location: string;
}) {
  return (
    <section className="container-page pt-4 pb-14 md:pb-20">
      <div className="relative overflow-hidden rounded-3xl bg-[#1B4B2A] text-cream shadow-lift md:grid md:grid-cols-12">
        <div className="relative z-10 px-7 py-10 sm:px-10 md:col-span-6 md:py-12 lg:py-14 lg:pr-4 lg:pl-12">
          <div className="flex items-center gap-3">
            <p className="eyebrow text-cream/75">Take The First Step</p>
            <span aria-hidden className="h-px w-12 bg-cream/30" />
          </div>
          <h2 className="mt-3 text-h2 font-medium text-balance text-cream">{title}</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/80 md:text-base">{text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <BookButton variant="light" location={location} {...(service ? { service } : {})}>
              {buttonLabel}
            </BookButton>
            <WhatsAppLink
              variant="ghostLight"
              location={location}
              {...(whatsappMessage ? { message: whatsappMessage } : {})}
            />
          </div>

          {/* Subtle dark-green leaf detail matching the mockup */}
          <svg
            aria-hidden
            viewBox="0 0 80 60"
            fill="none"
            className="pointer-events-none absolute right-6 bottom-0 hidden w-16 text-[#27653A] md:block"
          >
            <path d="M12 58C18 28 42 10 70 8C64 38 42 56 12 58Z" fill="currentColor" opacity="0.7" />
          </svg>
        </div>

        <div className="relative hidden min-h-[16rem] md:col-span-6 md:block">
          <img
            src={images.kitchen}
            alt="Sunlit kitchen counter with fresh vegetables, citrus and a meal-planning notebook"
            width={1400}
            height={933}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* Smooth convex-sweeping dark forest curve blending seamlessly into the photo */}
          <svg
            aria-hidden
            viewBox="0 0 180 300"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-y-0 -left-1 h-full w-36 lg:w-44"
          >
            <path d="M0 0H152C82 68 38 188 18 300H0V0Z" fill="#1B4B2A" />
            <path d="M152 0H174C106 72 60 192 40 300H18C38 188 82 68 152 0Z" fill="#CFE4B4" opacity="0.35" />
          </svg>
        </div>
      </div>
    </section>
  );
}
