import { site } from "@/config/site";

export type LegalDoc = { title: string; description: string; sections: { heading: string; body: string[] }[] };

// DRAFT policy text. It must be reviewed and approved by the business before launch.
export const legal = {
  privacy: {
    title: "Privacy Policy",
    description: `How ${site.name} collects, uses and protects the information you share through this website.`,
    sections: [
      { heading: "Information we collect", body: ["When you send an enquiry or consultation request, we collect your name, mobile number, optional email address, the service you are interested in, your preferred consultation type, preferred date and time, and any message you choose to add.", "We do not ask for medical records or detailed medical history through this website."] },
      { heading: "How we use your information", body: ["Your details are used only to respond to your enquiry, arrange consultations and provide the services you request."] },
      { heading: "Sharing and storage", body: ["Your information is stored securely and is not sold. It is shared only with service providers needed to operate this website and respond to you, or where required by law."] },
      { heading: "Your choices", body: ["You may ask us to correct or delete the information you have submitted by contacting us through the Contact page."] },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    description: `The terms that apply when you use the ${site.name} website and request consultations.`,
    sections: [
      { heading: "Use of this website", body: ["This website provides general information about nutrition services. By using it, you agree to use it lawfully and not to misuse its forms or content."] },
      { heading: "Consultation requests", body: ["Submitting a booking form is a request, not a confirmed appointment. Appointments are confirmed directly with you."] },
      { heading: "Content", body: ["All text, design and brand elements on this website belong to the business and may not be reproduced without permission."] },
      { heading: "Changes", body: ["These terms may be updated from time to time. Continued use of the website means you accept the current version."] },
    ],
  },
  disclaimer: {
    title: "Medical Disclaimer",
    description: `Important information about the nature of the nutrition guidance offered by ${site.name}.`,
    sections: [
      { heading: "General information only", body: ["Content on this website, including blog articles, is for general information. It is not medical advice, diagnosis or treatment."] },
      { heading: "Not a substitute for medical care", body: ["Nutrition guidance complements, and does not replace, care from your doctor. Do not change or stop any medication or treatment without consulting your doctor."] },
      { heading: "Individual results vary", body: ["Every person responds differently. No specific health outcome, weight change or result is guaranteed."] },
      { heading: "Emergencies", body: ["If you have a medical emergency, contact your doctor or local emergency services immediately."] },
    ],
  },
  refund: {
    title: "Cancellation & Refund Policy",
    description: `How cancellations, rescheduling and refunds are handled for ${site.name} consultations and programmes.`,
    sections: [
      { heading: "Rescheduling", body: ["If you need to change your appointment, please let us know as early as possible so another time can be arranged."] },
      { heading: "Cancellations and refunds", body: ["Specific cancellation and refund terms for consultations and programmes are shared with you at the time of booking and payment."] },
      { heading: "Questions", body: ["For any question about a booking or payment, please reach out through the Contact page."] },
    ],
  },
} satisfies Record<string, LegalDoc>;
