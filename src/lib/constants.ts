import type {
  BodyClue,
  Craving,
  FlowLevel,
  JournalEntryType,
  Mood,
  PainLevel,
  ProductFeel,
  ProductType,
  PrivacyPreference,
  SubscriptionPlan,
} from "@/lib/types";

export const moodOptions: Mood[] = [
  "Fine",
  "Good",
  "Tired",
  "Sensitive",
  "Annoyed",
  "Stressed",
  "Confident",
  "I do not know yet",
];

export const bodyClueOptions: BodyClue[] = [
  "Nothing big",
  "Cramps",
  "Back pain",
  "Headache",
  "Bloating",
  "Breakout",
  "Low energy",
  "Nausea",
];

export const flowOptions: FlowLevel[] = ["None", "Spotting", "Light", "Medium", "Heavy"];

export const painOptions: PainLevel[] = ["None", "A little", "Medium", "Strong", "Really uncomfortable"];

export const cravingOptions: Craving[] = [
  "None",
  "Chocolate",
  "Salty",
  "Fruit",
  "Warm drink",
  "Cold drink",
  "Carbs",
  "Honestly everything",
];

export const productFeelOptions: ProductFeel[] = [
  "Pads",
  "Liners",
  "Period underwear",
  "Overnight pads",
  "Want to learn",
  "Not sure yet",
];

export const journalEntryTypes: JournalEntryType[] = [
  "Body note",
  "Mood note",
  "School note",
  "Friendship note",
  "Stress note",
  "Question note",
  "Period note",
  "Comfort note",
  "Talk to Mom draft",
  "Appointment note",
];

export const productTypes: ProductType[] = [
  "Pads",
  "Liners",
  "Period underwear",
  "Overnight pads",
  "School kit",
  "Starter pack",
];

export const privacyOptions: Array<{ value: PrivacyPreference; label: string; helper: string }> = [
  {
    value: "private",
    label: "Private first",
    helper: "Keep journal and body notes locked down unless you choose to share.",
  },
  {
    value: "trusted-adult",
    label: "Trusted adult support",
    helper: "You stay in control, but a trusted adult can help when you want it.",
  },
  {
    value: "guided",
    label: "Light guidance",
    helper: "Use Veya for coaching and planning with careful privacy framing.",
  },
];

export function getPrivacyPreferenceLabel(value: PrivacyPreference) {
  return privacyOptions.find((option) => option.value === value)?.label ?? value;
}

export const subscriptionPlans: Array<{
  plan: SubscriptionPlan;
  label: string;
  helper: string;
  benefits: string[];
}> = [
  {
    plan: "free",
    label: "Free",
    helper: "Core tracking and safety",
    benefits: ["Daily check-ins", "Private journal", "Safety center", "Basic Ask Veya"],
  },
  {
    plan: "premium",
    label: "Premium",
    helper: "More insights and planning",
    benefits: ["Companion memory", "Pattern summaries", "Custom themes", "Care exports"],
  },
  {
    plan: "family",
    label: "Family",
    helper: "Guardian billing and optional summaries",
    benefits: ["Multiple profiles", "Consent management", "Optional guardian summaries", "Family tools"],
  },
];

export function getSubscriptionPlanLabel(plan: SubscriptionPlan) {
  return subscriptionPlans.find((option) => option.plan === plan)?.label ?? plan;
}

export const comfortKitItems = [
  "Extra underwear",
  "Small pouch",
  "Wipes",
  "Comfort snack",
  "Water bottle",
  "Trusted adult message",
  "Change of clothes",
  "Heating pad at home",
  "Quiet time plan",
] as const;

export const talkToMomScripts = [
  "Mom, I think my period started. I feel nervous and I need help figuring out what to use.",
  "Mom, this is awkward for me to ask, but I need period products and I am not totally sure what I need yet.",
  "Mom, my cramps are bothering me today. Can you help me figure out what might make me more comfortable?",
  "Mom, I want your support, but I also want some privacy with my journal. Can we talk about what I share?",
];

export const askStarterPrompts = [
  "What should I do if I feel cramps at school?",
  "How do I talk to Mom about period products?",
  "How can I describe this to a doctor?",
  "What if I feel embarrassed and want privacy?",
  "What should I pack in a school pouch?",
  "How do I ask a trusted adult for help?",
  "How can I explain mood changes without oversharing?",
  "What should I say if I need the nurse?",
];

export const safetyChecklistSections = [
  {
    title: "Consent and privacy",
    items: [
      "Exact age gate from 10 through 18",
      "Guardian consent required before full use at 10 to 12",
      "Journal private by default",
      "No automatic parent access to private journal entries",
    ],
  },
  {
    title: "Data boundaries",
    items: [
      "No ads",
      "No data sale",
      "No public profiles",
      "No social feed",
      "No location tracking",
    ],
  },
  {
    title: "Health boundaries",
    items: [
      "No diagnosis",
      "No prescribing",
      "No medication dosing",
      "No fertility framing for younger users",
      "No diet advice",
    ],
  },
  {
    title: "Release readiness",
    items: [
      "Data export",
      "Delete account placeholder",
      "Clinical review checklist",
      "Breach plan placeholder",
      "App Store privacy readiness",
      "AI safety testing checklist",
    ],
  },
];
