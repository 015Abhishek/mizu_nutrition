import { BookButton, WhatsAppLink } from "./cta";
import { Reveal } from "./Reveal";

export function CTASection({
  title = "Your Healthier Tomorrow Starts Today.",
  text = "Take the first step towards a more balanced lifestyle with personalised nutrition guidance.",
  buttonLabel = "Book Your Consultation",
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
    <section className="container-page section-y">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-forest px-6 py-14 text-center md:px-16 md:py-20">
          <div aria-hidden className="blob-a absolute -top-20 -left-16 size-64 bg-leaf/15" />
          <div aria-hidden className="blob-b absolute -right-10 -bottom-24 size-72 bg-sun/15" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-h2 font-medium text-balance text-cream">{title}</h2>
            <p className="mt-5 text-lead text-cream/80">{text}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <BookButton variant="light" location={location} {...(service ? { service } : {})}>
                {buttonLabel}
              </BookButton>
              <WhatsAppLink location={location} {...(whatsappMessage ? { message: whatsappMessage } : {})} />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
