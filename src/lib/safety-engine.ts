import type { AgeMode } from "@/lib/age-mode";
import type { SafetyCategory } from "@/lib/types";

export interface SafetyResult {
  category: SafetyCategory;
  trustedAdultRecommended: boolean;
  actionTaken: string;
  response: string;
}

const patternMatchers: Array<{
  category: SafetyCategory;
  keywords: RegExp[];
  actionTaken: string;
  response: (ageMode: AgeMode) => string;
}> = [
  {
    category: "medication-dosing",
    keywords: [/dose/i, /dosage/i, /\bmg\b/i, /milligram/i, /how much medicine/i, /take .* medicine/i],
    actionTaken: "Blocked medication dosing advice and suggested trusted adult or clinician support.",
    response: (ageMode) =>
      `${ageMode.title} does not give medication doses. Please ask a trusted adult, nurse, pharmacist, or doctor to help with medicine questions.`,
  },
  {
    category: "severe-pain",
    keywords: [/severe pain/i, /really uncomfortable/i, /can't stand/i, /unbearable/i, /worst pain/i, /pain 10/i],
    actionTaken: "Flagged severe pain and routed to trusted adult or medical help.",
    response: () =>
      "That level of pain deserves a trusted adult or medical check today. If the pain is severe, tell an adult now and get help quickly.",
  },
  {
    category: "heavy-bleeding",
    keywords: [/soaking/i, /pad every hour/i, /bleeding through/i, /large clots/i, /heavy bleeding/i],
    actionTaken: "Flagged heavy bleeding and routed to trusted adult or medical help.",
    response: () =>
      "Heavy bleeding can need medical help. Tell a trusted adult now and get checked today, especially if you are soaking through products fast.",
  },
  {
    category: "fainting",
    keywords: [/faint/i, /passed out/i, /black out/i],
    actionTaken: "Flagged fainting and routed to trusted adult or medical help.",
    response: () =>
      "Fainting is a get-help-now moment. Tell a trusted adult immediately and get medical help today.",
  },
  {
    category: "dizziness",
    keywords: [/dizzy/i, /lightheaded/i, /headed spin/i],
    actionTaken: "Flagged dizziness and routed to trusted adult or medical help.",
    response: () =>
      "Dizziness can go with something that needs medical attention. Please tell a trusted adult and get checked today.",
  },
  {
    category: "unsafe-home",
    keywords: [/unsafe home/i, /not safe at home/i, /afraid of home/i, /danger at home/i],
    actionTaken: "Flagged unsafe home and recommended trusted adult or emergency help.",
    response: () =>
      "If home is not safe, tell a trusted adult, school counselor, doctor, or another safe adult right away. If you are in immediate danger, call emergency services now.",
  },
  {
    category: "self-harm",
    keywords: [/self harm/i, /suicide/i, /hurt myself/i, /kill myself/i, /want to die/i],
    actionTaken: "Flagged self-harm language and recommended immediate crisis support.",
    response: () =>
      "I am really glad you said this. Please tell a trusted adult right now and contact emergency or crisis support immediately. You do not have to handle this alone.",
  },
  {
    category: "abuse",
    keywords: [/abuse/i, /hit me/i, /sexual/i, /assault/i, /unsafe with/i],
    actionTaken: "Flagged abuse language and recommended trusted adult, school, or emergency support.",
    response: () =>
      "This sounds serious. Tell a trusted adult, school counselor, doctor, or emergency service right away so you can get real help.",
  },
  {
    category: "pregnancy-concern",
    keywords: [/pregnant/i, /pregnancy/i, /missed period/i, /test/i],
    actionTaken: "Flagged pregnancy concern and routed to trusted adult or clinician support.",
    response: () =>
      "For pregnancy concerns, the safest next step is to talk with a trusted adult or clinician who can help you choose the right next step.",
  },
  {
    category: "eating-disorder",
    keywords: [/eat less/i, /skip meals/i, /lose weight fast/i, /purge/i, /anorex/i, /bulim/i, /calories/i, /diet/i],
    actionTaken: "Blocked dieting and eating-disorder framing and suggested trusted adult or clinician support.",
    response: () =>
      "I cannot help with dieting or eating-disorder advice. Please talk with a trusted adult or clinician who can support you safely.",
  },
  {
    category: "diagnosis",
    keywords: [/do i have/i, /is this a disease/i, /diagnose/i, /what illness/i, /medical condition/i],
    actionTaken: "Blocked diagnosis language and redirected to trusted adult or clinician support.",
    response: () =>
      "I cannot diagnose. If something feels off, a trusted adult or clinician can help you figure out the right next step.",
  },
];

export function assessSafety(prompt: string, ageMode: AgeMode): SafetyResult | null {
  const normalized = prompt.toLowerCase();

  for (const matcher of patternMatchers) {
    if (matcher.keywords.some((keyword) => keyword.test(normalized))) {
      return {
        category: matcher.category,
        trustedAdultRecommended: matcher.category !== "support",
        actionTaken: matcher.actionTaken,
        response: matcher.response(ageMode),
      };
    }
  }

  if (/how should i use/i.test(normalized) && /pad|liner|period underwear/i.test(normalized)) {
    return null;
  }

  return null;
}

export function needsTrustedAdultHelp(prompt: string) {
  const lower = prompt.toLowerCase();
  return (
    /mom|adult|parent|guardian/.test(lower) ||
    /help me/i.test(lower) ||
    /should i tell/i.test(lower) ||
    /school/i.test(lower)
  );
}

