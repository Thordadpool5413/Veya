import { describe, expect, it } from "vitest";

import { generateGuideResponse } from "@/lib/veya-guide";

describe("veya guide", () => {
  it("answers body questions without diagnosis", () => {
    const response = generateGuideResponse("What should I do about cramps?", 13);
    expect(response.safetyCategory).toBe("support");
    expect(response.text).toContain("Body clues");
  });

  it("uses the companion profile to shape the answer", () => {
    const response = generateGuideResponse("What should I say if I need the nurse at school?", 15, {
      companionTone: "coach",
      answerDepth: "deep",
      subscriptionPlan: "free",
    });

    expect(response.topic).toBe("school");
    expect(response.empathy).toContain("You can handle this");
    expect(response.knowledgePoints.length).toBeGreaterThanOrEqual(2);
    expect(response.premiumHint).toContain("school-ready");
  });

  it("routes pregnancy concern to trusted adult help", () => {
    const response = generateGuideResponse("I am worried I might be pregnant", 15);
    expect(response.safetyCategory).toBe("pregnancy-concern");
    expect(response.trustedAdultRecommended).toBe(true);
  });
});
