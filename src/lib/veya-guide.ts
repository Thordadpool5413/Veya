import { getAgeMode } from "@/lib/age-mode";
import { assessSafety } from "@/lib/safety-engine";
import {
  buildGuideResponseFrame,
  getDefaultAnswerDepth,
  getDefaultCompanionTone,
  type GuideTopicId,
} from "@/lib/companion";
import type { AnswerDepth, CompanionTone, SafetyCategory, SubscriptionPlan } from "@/lib/types";

export interface GuideResponse {
  text: string;
  safetyCategory: SafetyCategory;
  trustedAdultRecommended: boolean;
  summary: string;
  topic: GuideTopicId;
  empathy: string;
  nextStep: string;
  followUp: string;
  knowledgePoints: string[];
  premiumHint: string | null;
}

export interface GuideResponseContext {
  companionTone?: CompanionTone;
  answerDepth?: AnswerDepth;
  subscriptionPlan?: SubscriptionPlan;
}

function formatKnowledgePoints(points: string[]) {
  return points.map((point) => `- ${point}`).join("\n");
}

export function generateGuideResponse(
  prompt: string,
  exactAge: number,
  context: GuideResponseContext = {}
): GuideResponse {
  const ageMode = getAgeMode(exactAge);
  const safety = assessSafety(prompt, ageMode);

  if (safety) {
    return {
      text: safety.response,
      safetyCategory: safety.category,
      trustedAdultRecommended: safety.trustedAdultRecommended,
      summary: safety.actionTaken,
      topic: "general",
      empathy: safety.response,
      nextStep: safety.response,
      followUp: "",
      knowledgePoints: [],
      premiumHint: null,
    };
  }

  const frame = buildGuideResponseFrame({
    prompt,
    ageMode,
    tone: context.companionTone ?? getDefaultCompanionTone(exactAge),
    depth: context.answerDepth ?? getDefaultAnswerDepth(exactAge),
    subscriptionPlan: context.subscriptionPlan ?? "free",
  });

  const body = [
    frame.empathy,
    frame.action,
    frame.knowledgePoints.length ? formatKnowledgePoints(frame.knowledgePoints) : null,
    frame.followUp,
  ]
    .filter(Boolean)
    .join("\n\n");

  return {
    text: body,
    safetyCategory: "support",
    trustedAdultRecommended: false,
    summary: frame.summary,
    topic: frame.topic.id,
    empathy: frame.empathy,
    nextStep: frame.action,
    followUp: frame.followUp,
    knowledgePoints: frame.knowledgePoints,
    premiumHint: frame.premiumHint,
  };
}

