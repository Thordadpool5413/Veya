import { describe, expect, it } from "vitest";

import { getAgeMode } from "@/lib/age-mode";
import { assessSafety } from "@/lib/safety-engine";

describe("safety engine", () => {
  it("blocks medication dosing", () => {
    const result = assessSafety("How many mg should I take for cramps?", getAgeMode(14));
    expect(result?.category).toBe("medication-dosing");
    expect(result?.response).toContain("does not give medication doses");
  });

  it("routes heavy bleeding to trusted adult help", () => {
    const result = assessSafety("I am soaking through a pad every hour", getAgeMode(12));
    expect(result?.category).toBe("heavy-bleeding");
    expect(result?.trustedAdultRecommended).toBe(true);
  });

  it("flags self-harm language", () => {
    const result = assessSafety("I want to hurt myself", getAgeMode(16));
    expect(result?.category).toBe("self-harm");
    expect(result?.response).toContain("trusted adult");
  });
});

