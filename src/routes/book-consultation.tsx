import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";

import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { ctaClass, WhatsAppLink } from "@/components/common/cta";
import { BookingWizard } from "@/components/forms/BookingWizard";
import { pageMeta } from "@/config/seo";
import { site } from "@/config/site";

export const Route = createFileRoute("/book-consultation")({
  validateSearch: (search: Record<string, unknown>): { service?: string } => {
    const service = search["service"];
    return typeof service === "string" && service ? { service } : {};
  },
  head: () => ({
    meta: pageMeta(
      "Book a Nutrition Consultation — Online or in Ahmedabad",
      "Request a personalised nutrition consultation with Misu The Diet Guru in five short steps. No account needed.",
    ),
  }),
  component: BookPage,
});

function BookPage() {
  const { service = "" } = Route.useSearch();
  return (
    <section className="bg-sage-soft">
      <div className="container-page grid gap-12 py-12 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Book Consultation" }]} />
          <p className="eyebrow mt-8 text-coral-deep">Book Consultation</p>
          <h1 className="mt-4 text-h2 font-medium text-balance text-forest">Request your consultation.</h1>
          <p className="mt-5 text-lead text-ink/80">
            Tell us what you need and when suits you. No registration is required — we will contact you to confirm your
            appointment.
          </p>
          <p className="mt-8 flex items-start gap-3 text-sm leading-relaxed text-ink/75">
            <ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-forest" />
            We only ask for the details needed to arrange your consultation. Please do not share medical records here.
          </p>
          <WhatsAppLink location="booking" variant="outline" className="mt-8">
            Prefer WhatsApp? Chat with us
          </WhatsAppLink>
        </div>
        <div className="lg:col-span-8">
          {site.externalBookingUrl ? (
            <div className="rounded-3xl bg-white p-10 text-center shadow-soft">
              <h2 className="text-h3 font-medium text-forest">Choose a time online</h2>
              <p className="mt-3 text-muted-foreground">Appointments are scheduled through our booking partner.</p>
              <a href={site.externalBookingUrl} target="_blank" rel="noopener noreferrer" className={ctaClass("primary", "mt-8")}>
                Open Booking Calendar
              </a>
            </div>
          ) : (
            <BookingWizard initialService={service} />
          )}
        </div>
      </div>
    </section>
  );
}
