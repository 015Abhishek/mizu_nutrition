import { ContactInfo, SocialLinks } from "@/components/common/ContactInfo";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { faqs } from "@/data/faqs";

export function FaqSection({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <section className="section-y border-t border-forest/10 bg-cream">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading label="FAQs" title="Common questions." />
        </div>
        <div className="lg:col-span-8">
          <FAQAccordion items={items} />
        </div>
      </div>
    </section>
  );
}

export function ContactSection({ heading = true }: { heading?: boolean }) {
  return (
    <section className="section-y bg-offwhite">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          {heading ? (
            <SectionHeading
              label="Contact"
              title="Get in touch."
              text="Send an enquiry and our team will reach out to confirm the next steps."
            />
          ) : null}
          <ContactInfo className="mt-8 text-ink" />
          <SocialLinks className="mt-8 text-forest" />
        </div>
        <div className="text-ink lg:col-span-7">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
