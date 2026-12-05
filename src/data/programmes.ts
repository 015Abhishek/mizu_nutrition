export type Programme = {
  id: string;
  name: string;
  summary: string;
  duration: string;
  /** Leave empty to show "Contact for Pricing". Use INR, e.g. "₹2,500". */
  price: string;
  features: string[];
  cta: string;
  featured: boolean;
  whatsappLabel: string;
};

// Edit programme details and prices here. Empty prices show "Contact for Pricing".
export const programmes: Programme[] = [
  {
    id: "one-time-consultation",
    name: "One-Time Consultation",
    summary: "Designed for individuals seeking initial nutrition guidance.",
    duration: "Single session",
    price: "",
    features: ["Personal assessment", "Initial nutrition recommendations", "Online or clinic consultation"],
    cta: "Book Consultation",
    featured: false,
    whatsappLabel: "one-time consultation",
  },
  {
    id: "one-month-programme",
    name: "One-Month Nutrition Programme",
    summary: "Designed for individuals looking for structured nutrition support.",
    duration: "One month",
    price: "",
    features: ["Personalised nutrition plan", "Scheduled consultations", "Regular follow-ups", "Progress review"],
    cta: "Choose This Programme",
    featured: true,
    whatsappLabel: "one-month nutrition programme",
  },
  {
    id: "three-month-programme",
    name: "Three-Month Wellness Programme",
    summary: "Designed for longer-term nutrition guidance and sustainable lifestyle support.",
    duration: "Three months",
    price: "",
    features: ["Personalised nutrition plan", "Scheduled follow-ups", "Progress reviews", "Lifestyle guidance"],
    cta: "Start Your Programme",
    featured: false,
    whatsappLabel: "three-month wellness programme",
  },
];

export const comparisonRows: { label: string; values: [string, string, string] }[] = [
  { label: "Duration", values: ["Single session", "One month", "Three months"] },
  { label: "Personal assessment", values: ["Included", "Included", "Included"] },
  { label: "Personalised nutrition plan", values: ["Initial recommendations", "Included", "Included"] },
  { label: "Follow-ups", values: ["—", "Regular", "Scheduled throughout"] },
  { label: "Progress reviews", values: ["—", "Included", "Included"] },
  { label: "Lifestyle guidance", values: ["—", "—", "Included"] },
  { label: "Online or clinic", values: ["Both", "Both", "Both"] },
];

export const programmeFaqs = [
  {
    q: "How do I know which programme suits me?",
    a: "If you are unsure, start with a one-time consultation. After understanding your goals and routine, Misu can suggest whether a longer programme would help.",
  },
  {
    q: "Are the programmes available online?",
    a: "Yes. Every programme can be taken online or at the clinic in Ahmedabad.",
  },
  {
    q: "What are the programme fees?",
    a: "Fees are shared when you enquire, so you get accurate, current pricing for the programme and consultation type you choose.",
  },
];
