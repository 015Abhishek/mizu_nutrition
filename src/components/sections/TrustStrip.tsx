import { CalendarClock, Leaf, Salad, Video } from "lucide-react";

const items = [
  { icon: Salad, label: "Personalised Nutrition" },
  { icon: Video, label: "Online & Clinic Consultations" },
  { icon: Leaf, label: "Sustainable Lifestyle Approach" },
  { icon: CalendarClock, label: "Regular Guidance & Follow-Ups" },
];

export function TrustStrip() {
  return (
    <section aria-label="What to expect" className="border-y border-forest/10 bg-white">
      <ul className="container-page grid grid-cols-2 gap-x-6 gap-y-6 py-8 lg:grid-cols-4">
        {items.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sage-soft text-forest">
              <Icon aria-hidden className="size-5" strokeWidth={1.5} />
            </span>
            <span className="font-display text-base leading-snug text-forest md:text-lg">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
