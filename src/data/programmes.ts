export type Programme = {
  id: string;
  name: string;
  summary: string;
  duration: string;
  /** Verified INR fee, or leave empty to show "Contact for Pricing". */
  price: string;
  features: string[];
  cta: string;
  featured: boolean;
  whatsappLabel: string;
};

// Verified packages and fees strictly matching Misu The Diet Guru Profile.
export const programmes: Programme[] = [
  {
    id: "initial-consultation",
    name: "Initial Consultation",
    summary: "Recommended starting session for first-time clients beginning a personalized nutrition plan.",
    duration: "First-Time Visit",
    price: "₹1,999/-",
    features: [
      "Detailed clinical assessment",
      "Body composition evaluation",
      "Disease recovery guidance",
      "Customized diet plan formulation",
    ],
    cta: "Book Initial Consultation",
    featured: false,
    whatsappLabel: "Initial Consultation (₹1,999/-)",
  },
  {
    id: "follow-up-package",
    name: "Follow-Up Package",
    summary: "Continued guidance and plan adjustments across your next two visits after the initial plan.",
    duration: "Next 2 Sessions",
    price: "₹999/-",
    features: [
      "Progress evaluation",
      "Dietary modifications",
      "Ongoing lifestyle counseling",
      "Includes two follow-up visits",
    ],
    cta: "Book Follow-Up Package",
    featured: false,
    whatsappLabel: "Follow-Up Package (₹999/-)",
  },
];

export const programmeFaqs = [
  {
    q: "Should first-time visitors book the Initial Consultation?",
    a: "Yes. Everyone starts with a first-time Initial Consultation so Misu can complete a clinical assessment and prepare your customized diet plan.",
  },
  {
    q: "When should I choose the Follow-Up Package?",
    a: "After starting your initial plan, the Follow-Up Package covers two follow-up visits to review progress and adjust meals as needed.",
  },
  {
    q: "What are the clinic consultation timings?",
    a: "Clinic timings are 10:30 AM to 1:00 PM.",
  },
];
