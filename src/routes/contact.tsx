import { createFileRoute } from "@tanstack/react-router";

import { GoogleMap } from "@/components/common/ContactInfo";
import { BookButton, WhatsAppLink } from "@/components/common/cta";
import { PageHero } from "@/components/common/PageHero";
import { ContactSection, FaqSection } from "@/components/sections/HomeSections";
import { contact } from "@/config/contact";
import { pageMeta } from "@/config/seo";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: pageMeta(
      "Contact Us — Nutrition Consultant in Ahmedabad",
      "Send an enquiry or request a nutrition consultation with Misu The Diet Guru — online or at the clinic in Ahmedabad.",
    ),
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact Us"
        title="Let's talk about your health goals."
        text="Send a short enquiry and we will get back to you, or request a consultation with your preferred date and time."
        tone="bg-sage-soft"
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact Us" }]}
      >
        <BookButton location="contact_hero" />
        <WhatsAppLink location="contact_hero" variant="outline" />
      </PageHero>
      <ContactSection heading={false} />
      {contact.mapsEmbedUrl ? (
        <section className="section-y bg-cream">
          <div className="container-page">
            <h2 className="text-h2 font-medium text-forest">Find the clinic</h2>
            <div className="mt-10">
              <GoogleMap />
            </div>
          </div>
        </section>
      ) : null}
      <FaqSection />
    </>
  );
}
