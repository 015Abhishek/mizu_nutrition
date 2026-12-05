import weight from "@/assets/svc-weight.jpg.asset.json";
import pcos from "@/assets/svc-pcos.jpg.asset.json";
import diabetes from "@/assets/svc-diabetes.jpg.asset.json";
import skin from "@/assets/svc-skin.jpg.asset.json";
import pregnancy from "@/assets/svc-pregnancy.jpg.asset.json";
import fitness from "@/assets/svc-fitness.jpg.asset.json";

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  /** Used in WhatsApp messages: "your {whatsappLabel} consultation". */
  whatsappLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Tailwind classes for the service's own colour identity. */
  tone: string;
  accent: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  understanding: string;
  focus: string[];
  goals: string[];
  whoBenefits: string[];
  approach: string[];
  expect: string[];
  faqs: { q: string; a: string }[];
};

const expectCommon = [
  "A relaxed conversation about your routine, food preferences and goals",
  "Practical guidance built around foods you already eat",
  "Clear next steps you can start with straight away",
  "Follow-up support according to the programme you choose",
];

// Edit service content here. Avoid medical diagnoses, cure claims and guaranteed outcomes.
export const services: Service[] = [
  {
    slug: "weight-management",
    title: "Weight Loss & Weight Gain Management",
    shortTitle: "Weight Management",
    whatsappLabel: "weight management",
    description:
      "Personalised nutrition strategies designed to support healthy weight management and sustainable lifestyle habits.",
    image: weight.url,
    imageAlt: "Balanced home-style Indian meal with rotis, dal, vegetables, salad and curd",
    tone: "bg-sage-soft",
    accent: "bg-sage",
    metaTitle: "Weight Management Dietitian in Ahmedabad",
    metaDescription:
      "Personalised weight loss and weight gain nutrition consultations in Ahmedabad and online, focused on balanced meals and sustainable habits.",
    intro:
      "Whether your goal is to lose weight or gain it in a healthy way, lasting change comes from habits you can keep. Guidance is shaped around your meals, routine and preferences.",
    understanding:
      "Body weight is influenced by many things — food, activity, sleep, stress and individual health. A plan that ignores your daily life is hard to follow, which is why the focus stays on balance and consistency rather than quick fixes.",
    focus: ["Sustainable weight management", "Healthy weight gain", "Balanced nutrition", "Portion awareness", "Lifestyle habits", "Individual dietary requirements"],
    goals: ["Managing weight without extreme restriction", "Gaining weight in a balanced way", "Understanding portions and meal timing", "Building a routine that fits work and family life"],
    whoBenefits: ["Adults looking for structured, realistic weight guidance", "People who have tried restrictive diets and want a steadier approach", "Individuals who want to gain weight healthily", "Anyone wanting to understand their eating habits better"],
    approach: ["Review of your current meals and routine", "A balanced plate built around familiar foods", "Portion and meal-timing guidance", "Gradual habit changes reviewed over time"],
    expect: expectCommon,
    faqs: [
      { q: "Will I have to give up my favourite foods?", a: "No. The aim is balance and portion awareness, so foods you enjoy can usually stay in your plan." },
      { q: "Do you also help with weight gain?", a: "Yes. Healthy weight gain is part of this service, with guidance on balanced, nourishing meals." },
      { q: "How quickly will I see changes?", a: "Everyone responds differently, so no timeline or result can be promised. The focus is on steady habits you can maintain." },
    ],
  },
  {
    slug: "pcos-pcod-nutrition",
    title: "PCOD/PCOS Nutrition",
    shortTitle: "PCOD/PCOS Nutrition",
    whatsappLabel: "PCOS nutrition",
    description:
      "Individualised nutrition guidance to support women's health, metabolic wellness and sustainable eating habits.",
    image: pcos.url,
    imageAlt: "Hands holding a bowl of yoghurt topped with seeds, walnuts and berries",
    tone: "bg-peach",
    accent: "bg-coral",
    metaTitle: "PCOS & PCOD Nutrition Consultant in Ahmedabad",
    metaDescription:
      "Individualised PCOD/PCOS nutrition guidance in Ahmedabad and online — balanced eating habits that work alongside your doctor's care.",
    intro:
      "Living with PCOD or PCOS can make food feel confusing. This service offers calm, individualised guidance on everyday eating that supports your overall wellbeing.",
    understanding:
      "PCOD/PCOS is a medical condition diagnosed and managed by your doctor. Balanced nutrition and lifestyle habits are commonly recommended as part of overall care, and guidance here is designed to work alongside that care.",
    focus: ["Balanced nutrition for women's health", "Individualised eating habits", "Metabolic wellness", "Sustainable lifestyle changes", "Appropriate professional support"],
    goals: ["Building regular, balanced meals", "Making sense of conflicting diet advice", "Creating habits that feel manageable", "Eating well without cutting out whole food groups unnecessarily"],
    whoBenefits: ["Women diagnosed with PCOD/PCOS seeking dietary guidance", "Those who want an eating pattern suited to their routine", "Anyone feeling overwhelmed by online diet advice"],
    approach: ["Understanding your routine, preferences and concerns", "Balanced meal structure using familiar foods", "Gentle, sustainable lifestyle changes", "Coordination with the advice of your treating doctor"],
    expect: expectCommon,
    faqs: [
      { q: "Can diet cure PCOS?", a: "No. Nutrition guidance does not cure PCOS. It supports healthy eating habits alongside the medical care you receive." },
      { q: "Do I need to stop eating rice or roti?", a: "Not necessarily. Guidance is individual and usually focuses on balance and portions rather than removing staple foods." },
      { q: "Should I continue seeing my doctor?", a: "Yes. Please continue your medical care. Nutrition guidance is designed to complement it." },
    ],
  },
  {
    slug: "diabetes-thyroid-nutrition",
    title: "Diabetes & Thyroid Nutrition",
    shortTitle: "Diabetes & Thyroid",
    whatsappLabel: "diabetes and thyroid nutrition",
    description:
      "Practical nutrition guidance tailored to individual health needs, food preferences and lifestyle.",
    image: diabetes.url,
    imageAlt: "Bowls of whole grains and millets with fresh vegetables on a kitchen counter",
    tone: "bg-sage-soft",
    accent: "bg-sage",
    metaTitle: "Diabetes & Thyroid Nutrition Consultation in Ahmedabad",
    metaDescription:
      "Practical diabetes and thyroid nutrition guidance in Ahmedabad and online — balanced meal planning alongside your medical care.",
    intro:
      "Eating well with diabetes or a thyroid condition does not have to mean separate meals from your family. Guidance focuses on balanced plates and food awareness.",
    understanding:
      "Diabetes and thyroid conditions are diagnosed and treated by your doctor. Thoughtful meal planning is a helpful part of day-to-day management, and never a replacement for prescribed treatment.",
    focus: ["Balanced meal planning", "Individual dietary needs", "Food awareness", "Sustainable eating habits", "Nutrition guidance alongside appropriate medical care"],
    goals: ["Planning balanced meals through the day", "Understanding how different foods fit into your plate", "Eating out and festive meals with more confidence", "Building habits the whole household can share"],
    whoBenefits: ["Adults managing diabetes or a thyroid condition with their doctor", "Family members who cook for someone with these needs", "People wanting clearer everyday food choices"],
    approach: ["Review of your usual meals and timings", "Balanced plates with whole grains, vegetables and protein", "Practical swaps rather than strict lists", "Guidance that respects your doctor's advice and medication"],
    expect: expectCommon,
    faqs: [
      { q: "Will this replace my medication?", a: "No. Never change or stop medication without your doctor's advice. Nutrition guidance works alongside your treatment." },
      { q: "Can I still eat traditional Indian meals?", a: "Yes. Guidance is built around familiar foods with attention to balance and portions." },
      { q: "Should I bring my reports?", a: "If you have recent reports from your doctor, keep them handy to discuss during the consultation." },
    ],
  },
  {
    slug: "skin-hair-nutrition",
    title: "Skin & Hair Nutrition",
    shortTitle: "Skin & Hair Nutrition",
    whatsappLabel: "skin and hair nutrition",
    description:
      "Nutrient-focused dietary guidance designed to support healthy skin and hair from within.",
    image: skin.url,
    imageAlt: "Avocado, berries, nuts, seeds and orange slices on a peach linen surface",
    tone: "bg-peach",
    accent: "bg-coral",
    metaTitle: "Skin & Hair Nutrition Guidance in Ahmedabad",
    metaDescription:
      "Nutrient-focused dietary guidance in Ahmedabad and online to support normal skin and hair health through balanced eating and hydration.",
    intro:
      "What you eat is one part of caring for your skin and hair. This service looks at the variety and balance of your everyday diet.",
    understanding:
      "Skin and hair are affected by many factors, including genetics, health and environment. A varied, balanced diet and good hydration contribute to normal skin and hair health, alongside any care advised by your dermatologist.",
    focus: ["Nutrient-rich foods", "Balanced dietary habits", "Hydration", "Nutrition that supports normal skin and hair health"],
    goals: ["Including a wider variety of nutrient-rich foods", "Building better hydration habits", "Balancing meals during busy days", "Understanding which foods add variety to your plate"],
    whoBenefits: ["Anyone wanting a more balanced, varied diet", "People with irregular eating patterns", "Those who want food-first guidance alongside dermatological care"],
    approach: ["Review of dietary variety and meal patterns", "Adding fruits, vegetables, nuts, seeds and protein sources", "Simple hydration routines", "Realistic changes for busy schedules"],
    expect: expectCommon,
    faqs: [
      { q: "Will diet alone fix hair fall or acne?", a: "No single diet can promise that. Nutrition supports overall health; persistent concerns should be assessed by a doctor." },
      { q: "Do I need supplements?", a: "Supplements are not prescribed here by default. Any such need is best discussed with your doctor." },
    ],
  },
  {
    slug: "pregnancy-lactation-nutrition",
    title: "Pregnancy & Lactation Nutrition",
    shortTitle: "Pregnancy & Lactation",
    whatsappLabel: "pregnancy and lactation nutrition",
    description:
      "Personalised nutrition support for the changing nutritional needs of pregnancy and breastfeeding.",
    image: pregnancy.url,
    imageAlt: "Expectant mother by a window holding a bowl of fresh cut fruit",
    tone: "bg-sun-soft",
    accent: "bg-sun",
    metaTitle: "Pregnancy & Lactation Nutrition Consultant in Ahmedabad",
    metaDescription:
      "Personalised pregnancy and breastfeeding nutrition guidance in Ahmedabad and online, coordinated with your doctor's advice.",
    intro:
      "Nutritional needs change through pregnancy and breastfeeding. This service offers gentle, practical guidance on balanced meals during this stage.",
    understanding:
      "Every pregnancy is different, and your obstetrician guides your medical care. Nutrition guidance here focuses on balanced, comfortable eating and is always coordinated with your doctor's advice.",
    focus: ["Changing nutritional requirements", "Balanced meals", "Personalised nutrition", "Pregnancy and postpartum wellness", "Coordination with appropriate medical guidance"],
    goals: ["Eating balanced meals through each trimester", "Managing changing appetite and food preferences", "Nourishing meals while breastfeeding", "Sorting helpful advice from food myths"],
    whoBenefits: ["Expectant mothers seeking balanced meal guidance", "New mothers who are breastfeeding", "Families supporting a mother's nutrition at home"],
    approach: ["Understanding your stage, routine and preferences", "Balanced, home-style meal ideas", "Comfortable meal timing and portions", "Guidance aligned with your doctor's recommendations"],
    expect: expectCommon,
    faqs: [
      { q: "Is this a substitute for antenatal care?", a: "No. Please continue all check-ups and advice from your doctor. Nutrition guidance complements that care." },
      { q: "Can I consult after delivery?", a: "Yes. Guidance is available for the postpartum and breastfeeding period as well." },
    ],
  },
  {
    slug: "fitness-lifestyle-nutrition",
    title: "Fitness & Lifestyle Nutrition",
    shortTitle: "Fitness & Lifestyle",
    whatsappLabel: "fitness and lifestyle nutrition",
    description:
      "Balanced nutrition guidance to support daily energy, physical activity and healthier lifestyle habits.",
    image: fitness.url,
    imageAlt: "Yoga mat, water bottle, banana, almonds and a wholesome lunch box by a window",
    tone: "bg-sage-soft",
    accent: "bg-leaf",
    metaTitle: "Fitness & Lifestyle Nutrition Consultant in Ahmedabad",
    metaDescription:
      "Balanced fitness and lifestyle nutrition guidance in Ahmedabad and online for everyday energy, active routines and sustainable habits.",
    intro:
      "Whether you train regularly or simply want more energy through the day, the right eating pattern makes an active life easier to sustain.",
    understanding:
      "Energy levels depend on what, when and how much you eat, along with sleep and activity. Guidance here is about balanced everyday nutrition rather than extreme sports diets.",
    focus: ["Everyday energy", "Nutrition for physical activity", "Balanced meals", "Active lifestyles", "Sustainable habits"],
    goals: ["Steadier energy through work days", "Eating well around workouts", "Simple meal planning for busy professionals", "Healthy habits while travelling or eating out"],
    whoBenefits: ["Working professionals with long or irregular days", "People who exercise regularly", "Anyone starting a more active routine"],
    approach: ["Review of your schedule and activity", "Balanced meals and snacks timed around your day", "Easy meal-prep and tiffin ideas", "Habits that hold up during travel and busy weeks"],
    expect: expectCommon,
    faqs: [
      { q: "Do I need to go to a gym for this?", a: "No. Guidance suits any activity level, from daily walks to regular training." },
      { q: "Will you recommend protein supplements?", a: "The focus is on food first. Any supplement use is best discussed individually and with your doctor where relevant." },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
