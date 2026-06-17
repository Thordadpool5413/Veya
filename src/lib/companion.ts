import type { AgeMode } from "@/lib/age-mode";
import type { AnswerDepth, CompanionTone, SubscriptionPlan } from "@/lib/types";

export type GuideTopicId =
  | "body"
  | "mood"
  | "comfort"
  | "school"
  | "privacy"
  | "trusted-adult"
  | "appointment"
  | "friendship"
  | "general";

export interface GuideTopicCard {
  id: GuideTopicId;
  label: string;
  helper: string;
  premium: string;
  keywords: RegExp[];
}

export const companionToneValues = ["gentle", "warm", "direct", "coach"] as const;

export const companionToneOptions = [
  {
    value: "gentle",
    label: "Gentle",
    helper: "Soft, steady, and reassuring.",
  },
  {
    value: "warm",
    label: "Warm",
    helper: "Kind, personal, and calm.",
  },
  {
    value: "direct",
    label: "Direct",
    helper: "Clear, practical, and low-drama.",
  },
  {
    value: "coach",
    label: "Coach",
    helper: "Encouraging and action-focused.",
  },
] as const satisfies ReadonlyArray<{ value: CompanionTone; label: string; helper: string }>;

export const answerDepthValues = ["quick", "balanced", "deep"] as const;

export const answerDepthOptions = [
  {
    value: "quick",
    label: "Quick",
    helper: "One clear answer and a next step.",
  },
  {
    value: "balanced",
    label: "Balanced",
    helper: "A calm answer with a little context.",
  },
  {
    value: "deep",
    label: "Deep",
    helper: "More detail, examples, and a follow-up.",
  },
] as const satisfies ReadonlyArray<{ value: AnswerDepth; label: string; helper: string }>;

export const guideTopicCards: GuideTopicCard[] = [
  {
    id: "body",
    label: "Body changes",
    helper: "Periods, cramps, flow, growth, and what to notice.",
    premium: "Premium can save repeat body notes into a clean pattern summary.",
    keywords: [/\bcramp/i, /\bperiod/i, /\bflow\b/i, /\bbleed/i, /\bspotting/i, /\bbody\b/i, /\bspot\b/i],
  },
  {
    id: "mood",
    label: "Mood and stress",
    helper: "Feelings, embarrassment, overwhelm, and resets.",
    premium: "Premium can remember your preferred reassurance style across check-ins.",
    keywords: [/\bmood\b/i, /\bstress/i, /\boverwhelm/i, /\banx/i, /\bembarrass/i, /\bsad/i, /\bmad\b/i],
  },
  {
    id: "comfort",
    label: "Comfort planning",
    helper: "Pouches, warmth, water, snacks, and backup plans.",
    premium: "Premium can turn comfort items into a reusable school-and-night playbook.",
    keywords: [/\bcomfort/i, /\bpouch\b/i, /\bpad\b/i, /\bliner\b/i, /\bunderwear\b/i, /\bwater\b/i, /\bsnack\b/i, /\bwarm\b/i],
  },
  {
    id: "school",
    label: "School plans",
    helper: "Bathroom timing, nurse notes, locker backups, and quiet exits.",
    premium: "Premium can package a school-ready plan you can reuse fast.",
    keywords: [/\bschool\b/i, /\bclass\b/i, /\bbathroom\b/i, /\bnurse\b/i, /\blocker\b/i, /\bbus\b/i, /\bgym\b/i],
  },
  {
    id: "privacy",
    label: "Privacy and sharing",
    helper: "What stays private, what gets shared, and how to set boundaries.",
    premium: "Premium can keep your sharing boundaries and export preferences saved.",
    keywords: [/\bprivacy\b/i, /\bprivate\b/i, /\bshare\b/i, /\bjournal\b/i, /\bsecret\b/i, /\bkeep it to myself\b/i],
  },
  {
    id: "trusted-adult",
    label: "Trusted adult help",
    helper: "Scripts for mom, guardian, counselor, or another safe adult.",
    premium: "Premium can save your best scripts so you do not have to rewrite them.",
    keywords: [/\bmom\b/i, /\bmother\b/i, /\bguardian\b/i, /\bparent\b/i, /\badult\b/i, /\btell\b/i, /\bhelp me\b/i],
  },
  {
    id: "appointment",
    label: "Appointments",
    helper: "What to bring, what to say, and how to stay organized.",
    premium: "Premium can assemble a clean appointment summary from your notes.",
    keywords: [/\bdoctor\b/i, /\bappointment\b/i, /\bclinic\b/i, /\bnurse\b/i, /\bvisit\b/i, /\bmedical\b/i],
  },
  {
    id: "friendship",
    label: "Friendship stuff",
    helper: "Boundaries, awkward moments, and social stress.",
    premium: "Premium can keep a private list of scripts for awkward moments.",
    keywords: [/\bfriend/i, /\bawkward\b/i, /\bdrama\b/i, /\bboundary\b/i, /\bpeer\b/i, /\bclassmate\b/i],
  },
  {
    id: "general",
    label: "General support",
    helper: "Anything that does not fit one box yet.",
    premium: "Premium can remember the tone you like most when you are not sure what to ask.",
    keywords: [],
  },
];

export interface GuideResponseFrame {
  topic: GuideTopicCard;
  empathy: string;
  action: string;
  followUp: string;
  knowledgePoints: string[];
  premiumHint: string | null;
  summary: string;
}

export function getDefaultCompanionTone(age: number): CompanionTone {
  if (age <= 12) return "gentle";
  if (age <= 15) return "warm";
  return "direct";
}

export function getDefaultAnswerDepth(age: number): AnswerDepth {
  if (age <= 12) return "quick";
  if (age <= 15) return "balanced";
  return "deep";
}

export function getCompanionToneLabel(value: CompanionTone) {
  return companionToneOptions.find((option) => option.value === value)?.label ?? value;
}

export function getAnswerDepthLabel(value: AnswerDepth) {
  return answerDepthOptions.find((option) => option.value === value)?.label ?? value;
}

export function resolveGuideTopic(prompt: string): GuideTopicCard {
  const lower = prompt.toLowerCase();
  if (/\bmom\b/i.test(lower) || /\bmother\b/i.test(lower) || /\bguardian\b/i.test(lower) || /\bparent\b/i.test(lower) || /\badult\b/i.test(lower) || /\btell\b/i.test(lower)) {
    return guideTopicCards.find((topic) => topic.id === "trusted-adult") ?? guideTopicCards[guideTopicCards.length - 1];
  }

  if (/\bprivacy\b/i.test(lower) || /\bprivate\b/i.test(lower) || /\bjournal\b/i.test(lower) || /\bshare\b/i.test(lower) || /\bsecret\b/i.test(lower)) {
    return guideTopicCards.find((topic) => topic.id === "privacy") ?? guideTopicCards[guideTopicCards.length - 1];
  }

  if (/\bdoctor\b/i.test(lower) || /\bappointment\b/i.test(lower) || /\bclinic\b/i.test(lower) || /\bmedical\b/i.test(lower)) {
    return guideTopicCards.find((topic) => topic.id === "appointment") ?? guideTopicCards[guideTopicCards.length - 1];
  }

  if (/\bpouch\b/i.test(lower) || /\bcomfort\b/i.test(lower) || /\bpad\b/i.test(lower) || /\bliner\b/i.test(lower) || /\bwater\b/i.test(lower) || /\bsnack\b/i.test(lower) || /\bwarm\b/i.test(lower)) {
    return guideTopicCards.find((topic) => topic.id === "comfort") ?? guideTopicCards[guideTopicCards.length - 1];
  }

  if (/\bschool\b/i.test(lower) || /\bclass\b/i.test(lower) || /\bbathroom\b/i.test(lower) || /\bnurse\b/i.test(lower) || /\blocker\b/i.test(lower) || /\bbus\b/i.test(lower) || /\bgym\b/i.test(lower)) {
    return guideTopicCards.find((topic) => topic.id === "school") ?? guideTopicCards[guideTopicCards.length - 1];
  }

  return guideTopicCards.find((topic) => topic.keywords.some((keyword) => keyword.test(lower))) ?? guideTopicCards[guideTopicCards.length - 1];
}

function ageBandLabel(ageMode: AgeMode) {
  if (ageMode.age <= 12) {
    return "younger";
  }

  if (ageMode.age <= 15) {
    return "middle";
  }

  return "older";
}

function toneLead(tone: CompanionTone, ageMode: AgeMode) {
  const band = ageBandLabel(ageMode);

  if (tone === "gentle") {
    return band === "younger"
      ? "That makes sense. We can keep this calm and simple."
      : "That makes sense. We can keep it calm and simple.";
  }

  if (tone === "warm") {
    return band === "older"
      ? "I get why that feels like a lot. You are not making it bigger than it is."
      : "I get why that feels like a lot. You are not making it bigger than it is.";
  }

  if (tone === "direct") {
    return band === "younger"
      ? "Here is the simple version."
      : "Here is the straight version.";
  }

  return band === "older"
    ? "You can handle this in steps."
    : "You can handle this one step at a time.";
}

function bodyKnowledge(ageMode: AgeMode) {
  if (ageMode.age <= 12) {
    return [
      "Body clues are useful notes, not a diagnosis. Track the day, the clue, and what helped.",
      "Warmth, water, and rest can make a hard moment easier.",
      "If it feels strong or scary, tell a trusted adult.",
    ];
  }

  if (ageMode.age <= 15) {
    return [
      "Body clues are useful notes, not a diagnosis. Notice patterns across school days, sleep, stress, and flow.",
      "Keep a discreet backup kit for your backpack or locker.",
      "Share the summary, not every detail, if you want help.",
    ];
  }

  return [
    "Keep a clean history of dates, symptoms, and what helps.",
    "Export a tidy summary when you want care support.",
    "You stay in control of what gets shared and what stays private.",
  ];
}

function moodKnowledge(ageMode: AgeMode) {
  if (ageMode.age <= 12) {
    return [
      "Big feelings can move with sleep, hunger, and body changes.",
      "Name the feeling without forcing a perfect label.",
      "A trusted adult can help if the feeling gets too big.",
    ];
  }

  if (ageMode.age <= 15) {
    return [
      "Embarrassment, stress, and mood swings can look louder in middle school.",
      "Try one small reset: water, breath, quiet, or a short walk.",
      "You can ask for support without making it a huge moment.",
    ];
  }

  return [
    "Keep the note practical so the pattern is easier to see.",
    "Look for triggers like sleep, school stress, and timing.",
    "A clean summary can help if you want to talk to a clinician later.",
  ];
}

function comfortKnowledge(ageMode: AgeMode) {
  if (ageMode.age <= 12) {
    return [
      "A simple pouch can hold the most important backup pieces.",
      "Water, snacks, and warmth are small helpers that add up.",
      "Comfort is about feeling safe, not doing everything perfectly.",
    ];
  }

  if (ageMode.age <= 15) {
    return [
      "A discreet kit can make school and sports feel less stressful.",
      "Keep one backup product, a clean change, and a note for help.",
      "Choose the things that actually fit your day instead of overpacking.",
    ];
  }

  return [
    "Build a plan that works at school, at home, and on the move.",
    "Keep the pieces that match your schedule, not someone else's idea of enough.",
    "Premium can turn your comfort notes into a reusable playbook.",
  ];
}

function schoolKnowledge(ageMode: AgeMode) {
  if (ageMode.age <= 12) {
    return [
      "A quiet bathroom plan can lower stress before it starts.",
      "If you need help, the nurse or a trusted adult is a valid next step.",
      "A small backup kit makes surprises feel less scary.",
    ];
  }

  if (ageMode.age <= 15) {
    return [
      "Think in backups: a pouch, a spare product, and a fast exit plan.",
      "You do not have to explain everything to get useful help.",
      "Discreet is often better than perfect in a busy school day.",
    ];
  }

  return [
    "A clean school plan can save time and reduce friction later.",
    "Use short, direct wording if you need help during the day.",
    "Premium can package a school-ready summary you can reuse quickly.",
  ];
}

function privacyKnowledge(ageMode: AgeMode) {
  if (ageMode.age <= 12) {
    return [
      "Private first means you choose what gets shared.",
      "Journal notes stay locked down unless you decide otherwise.",
      "An adult can help without reading everything automatically.",
    ];
  }

  if (ageMode.age <= 15) {
    return [
      "Privacy and help can exist together.",
      "You can keep your journal private and still share a useful summary.",
      "Small boundaries make big conversations easier.",
    ];
  }

  return [
    "You own the record and the export choices.",
    "Use sharing only when it helps, not because it is expected.",
    "Premium can remember your boundaries so you do not have to reset them every time.",
  ];
}

function trustedAdultKnowledge(ageMode: AgeMode) {
  if (ageMode.age <= 12) {
    return [
      "Short, direct scripts usually work best.",
      "Say what you need first, then add a little detail.",
      "If the topic feels big, the trusted adult is part of the solution, not a problem.",
    ];
  }

  if (ageMode.age <= 15) {
    return [
      "A calm, direct script keeps it easier to say out loud.",
      "You can ask for help without giving away everything.",
      "Saying what you need first makes the conversation less awkward.",
    ];
  }

  return [
    "Lead with the need, then add the context.",
    "A good script protects your privacy while still getting help.",
    "Premium can save your best scripts so you can reuse them fast.",
  ];
}

function appointmentKnowledge(ageMode: AgeMode) {
  if (ageMode.age <= 12) {
    return [
      "Bring the day, the symptom, and what felt different.",
      "A trusted adult can help you remember what to say.",
      "Keep the visit simple so it does not feel overwhelming.",
    ];
  }

  if (ageMode.age <= 15) {
    return [
      "Write down dates, symptoms, and what you already tried.",
      "If something feels awkward, use a short note instead of trying to say it perfectly.",
      "A summary is often easier than a long explanation.",
    ];
  }

  return [
    "A clean history makes appointments easier.",
    "Keep the summary focused on timing, symptoms, and what helped.",
    "Premium can package the notes into a care-ready export.",
  ];
}

function friendshipKnowledge(ageMode: AgeMode) {
  if (ageMode.age <= 12) {
    return [
      "Awkward moments happen and do not mean something is wrong with you.",
      "A boundary can be quiet and still be real.",
      "Tell a trusted adult if a friend situation stops feeling safe.",
    ];
  }

  if (ageMode.age <= 15) {
    return [
      "You can be kind without overexplaining yourself.",
      "A short boundary line is often enough in school or group chats.",
      "Private support can help you decide what to say next.",
    ];
  }

  return [
    "Keep the boundary clear and the tone calm.",
    "A clean script can save you from spiraling later.",
    "Premium can keep your favorite scripts ready when you need them.",
  ];
}

function generalKnowledge(ageMode: AgeMode) {
  if (ageMode.age <= 12) {
    return [
      "Start with one small detail and Veya can help sort the rest.",
      "You do not need a perfect question to get useful help.",
      "Private first still leaves room for trusted adult support later.",
    ];
  }

  if (ageMode.age <= 15) {
    return [
      "Veya can help turn a messy moment into one useful next step.",
      "A short question is enough to get started.",
      "You can ask for a script, a plan, or a calmer summary.",
    ];
  }

  return [
    "Tell Veya what you want the output to do, not just what happened.",
    "Use it for summaries, planning, and private organization.",
    "Premium can remember the response style you like most.",
  ];
}

function topicKnowledge(topic: GuideTopicCard, ageMode: AgeMode) {
  switch (topic.id) {
    case "body":
      return bodyKnowledge(ageMode);
    case "mood":
      return moodKnowledge(ageMode);
    case "comfort":
      return comfortKnowledge(ageMode);
    case "school":
      return schoolKnowledge(ageMode);
    case "privacy":
      return privacyKnowledge(ageMode);
    case "trusted-adult":
      return trustedAdultKnowledge(ageMode);
    case "appointment":
      return appointmentKnowledge(ageMode);
    case "friendship":
      return friendshipKnowledge(ageMode);
    case "general":
    default:
      return generalKnowledge(ageMode);
  }
}

function actionLead(topic: GuideTopicCard, tone: CompanionTone, depth: AnswerDepth) {
  const depthSuffix =
    depth === "quick"
      ? "Keep it short and doable."
      : depth === "balanced"
        ? "Use one or two details so it stays useful."
        : "Add a little more context so the pattern stays clear.";

  const tonePrefix =
    tone === "gentle"
      ? "Start softly:"
      : tone === "warm"
        ? "Keep it supportive:"
        : tone === "direct"
          ? "Try this:"
          : "One useful move:";

  switch (topic.id) {
    case "body":
      return `${tonePrefix} note the day, the body clue, and what helped. ${depthSuffix}`;
    case "mood":
      return `${tonePrefix} name the feeling, the trigger, and one thing that steadied you. ${depthSuffix}`;
    case "comfort":
      return `${tonePrefix} build one small backup plan with water, warmth, and a spare. ${depthSuffix}`;
    case "school":
      return `${tonePrefix} make a discreet school plan with one backup and one exit option. ${depthSuffix}`;
    case "privacy":
      return `${tonePrefix} decide what stays private, what gets shared, and with whom. ${depthSuffix}`;
    case "trusted-adult":
      return `${tonePrefix} use one short script and say what you need first. ${depthSuffix}`;
    case "appointment":
      return `${tonePrefix} bring dates, symptoms, what you tried, and one question. ${depthSuffix}`;
    case "friendship":
      return `${tonePrefix} say what happened, what you need, and where the boundary is. ${depthSuffix}`;
    case "general":
    default:
      return `${tonePrefix} tell me a little more and I will sort it into something useful. ${depthSuffix}`;
  }
}

function followUpQuestion(topic: GuideTopicCard, ageMode: AgeMode, depth: AnswerDepth) {
  const quickSuffix = ageMode.age <= 12 ? "Want the shortest version?" : "Want the short version?";
  const balancedSuffix = ageMode.age <= 15 ? "Want a script, a checklist, or a summary?" : "Want a script, checklist, or summary?";
  const deepSuffix = ageMode.age <= 12 ? "Want a school plan or a trusted adult script?" : "Want a school plan, script, or summary export?";

  switch (topic.id) {
    case "body":
      return depth === "quick" ? quickSuffix : depth === "balanced" ? balancedSuffix : deepSuffix;
    case "mood":
      return depth === "quick" ? quickSuffix : depth === "balanced" ? balancedSuffix : "Want a reset plan or a longer pattern view?";
    case "comfort":
      return depth === "quick" ? quickSuffix : depth === "balanced" ? "Want a pack list or a backup plan?" : "Want a full comfort kit checklist or a school version?";
    case "school":
      return depth === "quick" ? "Want the 1-minute school version?" : depth === "balanced" ? "Want a bathroom plan or a backpack list?" : "Want a school plan, nurse note, or backup script?";
    case "privacy":
      return depth === "quick" ? "Want the private-first version?" : depth === "balanced" ? "Want a boundary script or sharing rule?" : "Want a sharing rule, journal note, or parent script?";
    case "trusted-adult":
      return depth === "quick" ? "Want a short script?" : depth === "balanced" ? "Want a text version or a say-it-out-loud version?" : "Want a text, call, or face-to-face script?";
    case "appointment":
      return depth === "quick" ? "Want the short appointment version?" : depth === "balanced" ? "Want a checklist or a note you can bring?" : "Want a full appointment summary template?";
    case "friendship":
      return depth === "quick" ? "Want a quick boundary line?" : depth === "balanced" ? "Want a text you can send or a line to say in person?" : "Want a boundary script and a reply if they push back?";
    case "general":
    default:
      return depth === "quick" ? "Want the short version?" : depth === "balanced" ? "Want me to make it into a plan or a script?" : "Want a plan, a script, or a summary you can save?";
  }
}

function premiumHint(topic: GuideTopicCard, plan: SubscriptionPlan) {
  if (plan !== "free" || topic.id === "general") {
    return null;
  }

  return topic.premium;
}

export function buildGuideResponseFrame(input: {
  prompt: string;
  ageMode: AgeMode;
  tone: CompanionTone;
  depth: AnswerDepth;
  subscriptionPlan: SubscriptionPlan;
}): GuideResponseFrame {
  const topic = resolveGuideTopic(input.prompt);
  const empathy = toneLead(input.tone, input.ageMode);
  const knowledgePoints = topicKnowledge(topic, input.ageMode);
  const action = actionLead(topic, input.tone, input.depth);
  const followUp = followUpQuestion(topic, input.ageMode, input.depth);
  const hint = premiumHint(topic, input.subscriptionPlan);

  return {
    topic,
    empathy,
    action,
    followUp,
    knowledgePoints,
    premiumHint: hint,
    summary: `${topic.label} support response.`,
  };
}
