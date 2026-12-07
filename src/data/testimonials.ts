export type Testimonial = {
  name: string;
  text: string;
  rating: number;
  category: string;
  source: string;
  photoUrl?: string;
  videoUrl?: string;
};

// Sample placeholder stories — replace with genuine, consented client experiences.
export const testimonials: Testimonial[] = [
  {
    name: "Priya S.",
    text: "Misu listened patiently during my initial consultation and created a customized meal plan around my daily schedule. No extreme restrictions — just clean food habits I could finally stick with.",
    rating: 5,
    category: "Customized Body-Composition Diet Plans",
    source: "Initial & Follow-Up Client",
  },
  {
    name: "Rohan M.",
    text: "Instead of temporary fad diets, every recommendation focused on practical everyday meals suited to my routine and health goals. The follow-up sessions kept me consistent and confident.",
    rating: 5,
    category: "Clinical Nutrition & Disease Management",
    source: "Clinic Consultation",
  },
  {
    name: "Neha K.",
    text: "Her clinical clarity made healthy eating feel straightforward. Adjusting meals across follow-up visits helped me build lasting habits without stressing over complicated diet rules.",
    rating: 5,
    category: "Clean Eating & Lifestyle Counseling",
    source: "Follow-Up Package",
  },
  {
    name: "Amit P.",
    text: "Having one-on-one nutrition guidance tailored to my medical profile cleared up years of conflicting diet advice. Simple, balanced meals fit comfortably into my daily routine.",
    rating: 5,
    category: "Clinical Nutrition & Disease Management",
    source: "Initial Consultation",
  },
  {
    name: "Kavita D.",
    text: "The body composition evaluation helped set realistic targets. Checking in during follow-up visits kept my meal plan practical even across busy work weeks.",
    rating: 5,
    category: "Customized Body-Composition Diet Plans",
    source: "Follow-Up Package",
  },
  {
    name: "Snehal B.",
    text: "What stood out was the calm, evidence-based approach — focusing on clean eating and sustainable habits instead of short-term crash diets.",
    rating: 5,
    category: "Clean Eating & Lifestyle Counseling",
    source: "Initial & Follow-Up Client",
  },
];
