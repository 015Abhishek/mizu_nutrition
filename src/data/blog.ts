import thali from "@/assets/thali.jpg.asset.json";
import pcos from "@/assets/svc-pcos.jpg.asset.json";
import weight from "@/assets/svc-weight.jpg.asset.json";
import breakfast from "@/assets/breakfast.jpg.asset.json";
import kitchen from "@/assets/kitchen.jpg.asset.json";
import skin from "@/assets/svc-skin.jpg.asset.json";
import { site } from "@/config/site";

export const blogCategories = [
  "Healthy Recipes",
  "Nutrition Tips",
  "PCOS & Women's Health",
  "Weight Management",
  "Diabetes & Thyroid",
  "Food Myths",
  "Fitness & Lifestyle",
  "Pregnancy Nutrition",
] as const;

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: (typeof blogCategories)[number];
  image: string;
  imageAlt: string;
  author: string;
  published: string;
  updated: string;
  readingMinutes: number;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
};

// Articles are general information and should be reviewed by Misu before the site goes live.
// This is a small fixed set; as the blog grows, move articles out of the code into the database.
export const posts: BlogPost[] = [
  {
    slug: "building-a-balanced-indian-plate",
    title: "Building a Balanced Indian Plate",
    excerpt: "A simple way to look at your everyday thali so each meal has variety, colour and balance.",
    category: "Nutrition Tips",
    image: thali.url,
    imageAlt: "Balanced Indian thali with rice, dal, vegetables, salad, roti and curd",
    author: site.author,
    published: "2026-12-05",
    updated: "2026-12-05",
    readingMinutes: 3,
    sections: [
      {
        heading: "Start with what is already on your plate",
        paragraphs: [
          "A traditional Indian meal already has the makings of a balanced plate: grains, dal or another protein, vegetables and often curd. Balance is usually a matter of proportion rather than replacing foods.",
        ],
      },
      {
        heading: "A simple way to divide the plate",
        paragraphs: ["A commonly used guide is to picture your plate in parts:"],
        bullets: [
          "About half: vegetables and salad, cooked or raw",
          "About a quarter: grains such as roti, rice or millets",
          "About a quarter: protein such as dal, pulses, paneer, curd, eggs or lean meat",
          "A small amount of fat from cooking oil, ghee, nuts or seeds",
        ],
      },
      {
        heading: "Make it work for your home",
        paragraphs: [
          "You do not need separate cooking. Serve yourself a little more sabzi and dal, keep grains to a comfortable portion and add a seasonal salad when you can.",
          "Individual needs vary with age, activity and health conditions, so treat this as a general guide rather than a prescription.",
        ],
      },
    ],
  },
  {
    slug: "understanding-nutrition-for-pcos",
    title: "Understanding Nutrition for PCOS",
    excerpt: "Why steady, balanced eating habits matter more than strict food rules when living with PCOS.",
    category: "PCOS & Women's Health",
    image: pcos.url,
    imageAlt: "Bowl of yoghurt with seeds, nuts and berries held in two hands",
    author: site.author,
    published: "2026-12-05",
    updated: "2026-12-05",
    readingMinutes: 3,
    sections: [
      {
        heading: "Food is one part of overall care",
        paragraphs: [
          "PCOS is a medical condition that should be diagnosed and managed by a doctor. Balanced eating and regular activity are widely recommended as part of overall care, alongside any treatment you are advised.",
        ],
      },
      {
        heading: "Habits that are generally helpful",
        paragraphs: ["General healthy-eating principles apply:"],
        bullets: [
          "Regular meals rather than long gaps followed by large portions",
          "Whole grains, pulses, vegetables and fruit for fibre",
          "A source of protein with each meal",
          "Fewer sugary drinks and heavily processed snacks",
        ],
      },
      {
        heading: "Be cautious with strict rules",
        paragraphs: [
          "Cutting out whole food groups is rarely necessary and can be hard to maintain. What works is individual, which is why personal guidance is more useful than a generic list found online.",
        ],
      },
    ],
  },
  {
    slug: "common-weight-management-myths",
    title: "Common Weight Management Myths",
    excerpt: "Skipping meals, banning rice, chasing quick fixes — a calm look at ideas that often do more harm than good.",
    category: "Food Myths",
    image: weight.url,
    imageAlt: "Home-style Indian meal with rotis, dal, sabzi, salad and curd",
    author: site.author,
    published: "2026-12-05",
    updated: "2026-12-05",
    readingMinutes: 3,
    sections: [
      {
        heading: "Myth: skipping meals helps",
        paragraphs: [
          "Skipping meals often leads to stronger hunger and larger portions later. Many people find regular, balanced meals easier to sustain.",
        ],
      },
      {
        heading: "Myth: rice and roti must go",
        paragraphs: [
          "Staple grains can be part of a balanced plate. Portion size and what accompanies them — vegetables, dal, curd — usually matter more than removing them.",
        ],
      },
      {
        heading: "Myth: faster is better",
        paragraphs: [
          "Very restrictive plans are difficult to continue, and habits tend to return once they end. Gradual changes you can keep are a steadier route. No approach can guarantee a particular result, because every body responds differently.",
        ],
      },
    ],
  },
  {
    slug: "simple-high-protein-indian-breakfast-ideas",
    title: "Simple High-Protein Indian Breakfast Ideas",
    excerpt: "Everyday breakfast ideas from the Indian kitchen that bring more protein to the start of your day.",
    category: "Healthy Recipes",
    image: breakfast.url,
    imageAlt: "Moong dal chilla with chutney, sprout salad, paneer and buttermilk",
    author: site.author,
    published: "2026-12-05",
    updated: "2026-12-05",
    readingMinutes: 2,
    sections: [
      {
        heading: "Why add protein in the morning",
        paragraphs: [
          "A breakfast with some protein and fibre tends to be more filling than one based on refined cereals alone, which many people find helps them through the morning.",
        ],
      },
      {
        heading: "Ideas to try",
        paragraphs: ["These use ingredients found in most Indian kitchens:"],
        bullets: [
          "Moong dal chilla with mint chutney",
          "Besan chilla with vegetables and a bowl of curd",
          "Sprouted moong salad with lemon and coriander",
          "Paneer bhurji with a whole wheat roti",
          "Idli with sambar, which adds dal to the meal",
          "Vegetable poha or upma with peanuts and a glass of buttermilk",
        ],
      },
      {
        heading: "Keep it practical",
        paragraphs: [
          "Soak dals or make batter the night before so mornings stay easy. Portions and choices depend on your needs, so adjust to your appetite and any advice from your doctor or dietitian.",
        ],
      },
    ],
  },
  {
    slug: "how-to-build-sustainable-eating-habits",
    title: "How to Build Sustainable Eating Habits",
    excerpt: "Small, repeatable changes are easier to keep than big overhauls. Here is how to begin.",
    category: "Nutrition Tips",
    image: kitchen.url,
    imageAlt: "Bright kitchen counter with chopped vegetables, fruit and a notebook",
    author: site.author,
    published: "2026-12-05",
    updated: "2026-12-05",
    readingMinutes: 2,
    sections: [
      {
        heading: "Change one thing at a time",
        paragraphs: [
          "Trying to change everything at once is tiring. Choose one habit — adding a vegetable to lunch, drinking water through the day — and let it settle before adding another.",
        ],
      },
      {
        heading: "Plan for real life",
        paragraphs: ["Habits last when they fit your routine:"],
        bullets: [
          "Keep simple, nourishing options at home",
          "Plan a few meals for the week rather than every meal",
          "Allow for festivals, travel and eating out",
          "Notice progress beyond the weighing scale, such as energy and routine",
        ],
      },
      {
        heading: "Be patient with yourself",
        paragraphs: [
          "An off day does not undo your effort. Returning to your routine at the next meal matters more than being perfect.",
        ],
      },
    ],
  },
  {
    slug: "nutrition-and-healthy-skin",
    title: "Nutrition and Healthy Skin",
    excerpt: "How a varied, balanced diet and good hydration contribute to normal skin health.",
    category: "Nutrition Tips",
    image: skin.url,
    imageAlt: "Avocado, berries, nuts and seeds arranged on linen",
    author: site.author,
    published: "2026-12-05",
    updated: "2026-12-05",
    readingMinutes: 2,
    sections: [
      {
        heading: "Skin reflects many factors",
        paragraphs: [
          "Genetics, sun exposure, sleep, stress and health conditions all affect skin. Diet is one contributor, not a cure for skin concerns.",
        ],
      },
      {
        heading: "Eat for variety",
        paragraphs: ["A varied diet supplies a range of vitamins and minerals. Aim to include:"],
        bullets: [
          "Colourful fruits and vegetables",
          "Nuts and seeds",
          "Pulses, dairy or other protein sources",
          "Enough water through the day",
        ],
      },
      {
        heading: "When to seek medical advice",
        paragraphs: [
          "Persistent acne, rashes or hair loss should be assessed by a doctor. Nutrition guidance can sit alongside that care.",
        ],
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d ?? 1} ${months[(m ?? 1) - 1] ?? ""} ${y ?? ""}`;
}

export function headingId(heading: string): string {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
