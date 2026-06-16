import type { AgeBand, AgeModeId } from "@/lib/types";

export interface AgeMode {
  id: AgeModeId;
  age: number;
  ageBand: AgeBand;
  title: string;
  tone: string;
  goal: string;
  privacyFrame: string;
  likelyNeeds: string[];
  soundLike: string[];
  confidenceGoals: string[];
  avoid: string[];
  headline: string;
}

const ageModes: Record<number, AgeMode> = {
  10: {
    id: "first-clues",
    age: 10,
    ageBand: "10-12",
    title: "First Clues",
    tone: "Simple, reassuring, concrete",
    goal: "Help her name body clues, understand basics, build a school pouch, and ask a trusted adult.",
    privacyFrame: "Keep it private first and only share what she wants help with.",
    likelyNeeds: ["A plain explanation", "A calm school plan", "A trusted adult message", "Something to pack"],
    soundLike: ["Short sentences", "Concrete steps", "Warm and steady"],
    confidenceGoals: ["Know what a body clue is", "Feel less confused", "Know who to ask for help"],
    avoid: ["Jargon", "Babyish wording", "Fertility framing", "Shame"],
    headline: "Small clues, clear steps, calm support.",
  },
  11: {
    id: "body-changes",
    age: 11,
    ageBand: "10-12",
    title: "Body Changes",
    tone: "Warm, curious, calm",
    goal: "Help her track first patterns, cramps, comfort items, and questions.",
    privacyFrame: "Private by default. Share later only if she chooses.",
    likelyNeeds: ["Pattern spotting", "Comfort ideas", "School confidence", "Simple answers"],
    soundLike: ["Gentle", "Curious", "Age-plain"],
    confidenceGoals: ["Notice patterns", "Name what feels different", "Feel okay asking for help"],
    avoid: ["Overexplaining", "Adult fertility framing", "Pressure", "Clinical tone"],
    headline: "Notice patterns without making it a big deal.",
  },
  12: {
    id: "tween-bridge",
    age: 12,
    ageBand: "10-12",
    title: "Tween Bridge",
    tone: "Respectful, private, not babyish",
    goal: "Support privacy, school prep, first cycle confidence, and simple pattern awareness.",
    privacyFrame: "You stay in charge of what is shared and what stays private.",
    likelyNeeds: ["Private planning", "School prep", "Confidence", "A simple routine"],
    soundLike: ["Respectful", "Clear", "Not childish"],
    confidenceGoals: ["Get ready quietly", "Understand her own patterns", "Feel more in control"],
    avoid: ["Talking down", "Overly medical language", "Fertility framing"],
    headline: "Private prep for a body that is changing fast.",
  },
  13: {
    id: "middle-school",
    age: 13,
    ageBand: "13-15",
    title: "Middle School Mode",
    tone: "Discreet, socially safe, peer aware",
    goal: "Help with embarrassment, school surprises, mood clues, and safe questions.",
    privacyFrame: "Use privacy that fits school life and trust without oversharing.",
    likelyNeeds: ["Embarrassment support", "School rescue plans", "Mood clue tracking", "Fast answers"],
    soundLike: ["Low-key", "Real", "Not over the top"],
    confidenceGoals: ["Handle surprises", "Carry what she needs", "Ask questions without feeling awkward"],
    avoid: ["Baby talk", "Panic", "Shame", "Secret-keeping language"],
    headline: "Keep it discreet and practical.",
  },
  14: {
    id: "pattern",
    age: 14,
    ageBand: "13-15",
    title: "Pattern Mode",
    tone: "Confident, low drama, emotionally intelligent",
    goal: "Connect mood, cramps, cravings, sleep, stress, and product fit.",
    privacyFrame: "Track for yourself first. Share only useful summaries if you want to.",
    likelyNeeds: ["Pattern summaries", "Comfort tuning", "School-ready planning", "Clear comparisons"],
    soundLike: ["Confident", "Direct", "Emotionally smart"],
    confidenceGoals: ["See patterns", "Choose comfort tools", "Know what helps"],
    avoid: ["Drama", "Shame", "Over-precision", "Diagnosis language"],
    headline: "See the pattern without losing the person.",
  },
  15: {
    id: "independence",
    age: 15,
    ageBand: "13-15",
    title: "Independence Mode",
    tone: "Direct, capable, calm",
    goal: "Help her build a comfort playbook and protect privacy.",
    privacyFrame: "This is your space. Share on purpose, not by default.",
    likelyNeeds: ["A comfort playbook", "Private notes", "Useful summaries", "More control"],
    soundLike: ["Capable", "Straightforward", "No fluff"],
    confidenceGoals: ["Run her own routine", "Protect her privacy", "Prepare for appointments"],
    avoid: ["Talking down", "Scary wording", "Fertility framing"],
    headline: "Own the routine, keep the privacy.",
  },
  16: {
    id: "confidence",
    age: 16,
    ageBand: "16-18",
    title: "Confidence Mode",
    tone: "Mature but teen safe",
    goal: "Support deeper tracking, privacy control, appointment prep, and useful summaries.",
    privacyFrame: "Share only what helps. Keep everything else private.",
    likelyNeeds: ["Deeper tracking", "Appointment prep", "Privacy control", "Useful exports"],
    soundLike: ["Mature", "Warm", "Precise"],
    confidenceGoals: ["Prepare for appointments", "Keep useful history", "Stay in control of sharing"],
    avoid: ["Patronizing language", "Overly cute tone", "Shame"],
    headline: "More precision, more privacy control.",
  },
  17: {
    id: "own-your-data",
    age: 17,
    ageBand: "16-18",
    title: "Own Your Data",
    tone: "Mature, clean, personal",
    goal: "Health history, exports, symptom patterns, independence.",
    privacyFrame: "This is your record. Export it, review it, keep it private.",
    likelyNeeds: ["Health history", "Exports", "Pattern clarity", "Independence"],
    soundLike: ["Clean", "Personal", "Adult-adjacent without being clinical"],
    confidenceGoals: ["Own her data", "Use clean summaries", "Move with confidence"],
    avoid: ["Babyish language", "Overexplaining", "Anything that feels surveillance-like"],
    headline: "Your record, your rules.",
  },
  18: {
    id: "health-autonomy",
    age: 18,
    ageBand: "16-18",
    title: "Health Autonomy",
    tone: "Warm, precise, adult adjacent",
    goal: "Long term records, privacy, useful health notes, exportable summaries.",
    privacyFrame: "You decide what stays private and what becomes a health summary.",
    likelyNeeds: ["Long-term records", "Summary exports", "Privacy control", "Useful health notes"],
    soundLike: ["Warm", "Precise", "Adult adjacent"],
    confidenceGoals: ["Keep the record tidy", "Get useful summaries", "Use it for real-world care"],
    avoid: ["Teen slang", "Parent-first framing", "Shame"],
    headline: "Private health notes that stay useful.",
  },
};

export const AGE_MODE_LIST = Object.values(ageModes).sort((left, right) => left.age - right.age);

export function getAgeMode(age: number): AgeMode {
  const selected = ageModes[age as keyof typeof ageModes];
  if (selected) {
    return selected;
  }

  return ageModes[18];
}

export function getAgeBand(age: number): AgeBand {
  if (age <= 12) return "10-12";
  if (age <= 15) return "13-15";
  return "16-18";
}

export function requiresGuardianConsent(age: number) {
  return age >= 10 && age <= 12;
}
