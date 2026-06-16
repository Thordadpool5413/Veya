import { describe, expect, it } from "vitest";

import { createProfileDraft } from "@/lib/mock-store";

describe("mock store profile draft", () => {
  it("marks ages 10 to 12 as consented when guardian consent is present", () => {
    const profile = createProfileDraft({
      nickname: "Sam",
      exactAge: 12,
      privacyPreference: "private",
      guardianConsent: true,
    });

    expect(profile.consentStatus).toBe("consented");
  });

  it("keeps ages 10 to 12 pending until guardian consent exists", () => {
    const profile = createProfileDraft({
      nickname: "Sam",
      exactAge: 11,
      privacyPreference: "private",
    });

    expect(profile.consentStatus).toBe("pending");
  });

  it("does not require guardian consent for ages 13 and up", () => {
    const profile = createProfileDraft({
      nickname: "Sam",
      exactAge: 13,
      privacyPreference: "private",
    });

    expect(profile.consentStatus).toBe("not-needed");
  });
});
