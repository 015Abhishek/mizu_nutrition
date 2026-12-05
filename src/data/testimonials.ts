export type Testimonial = {
  name: string;
  text: string;
  rating: number;
  category: string;
  source: string;
  photoUrl?: string;
  videoUrl?: string;
};

// Add only genuine, consented client reviews. While this list is empty,
// testimonial sections stay hidden and the Success Stories page shows a neutral note.
export const testimonials: Testimonial[] = [];
