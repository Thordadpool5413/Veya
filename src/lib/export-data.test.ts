import { describe, expect, it } from "vitest";

import { buildExportPayload } from "@/lib/export-data";
import { createEmptyState } from "@/lib/mock-store";

describe("export payload", () => {
  it("includes the current state collections", () => {
    const payload = buildExportPayload({
      ...createEmptyState(),
      profile: {
        id: "profile-1",
        nickname: "Lane",
        exactAge: 14,
        ageBand: "13-15",
        ageMode: "pattern",
        privacyPreference: "private",
        companionTone: "warm",
        answerDepth: "balanced",
        theme: "cloud",
        subscriptionPlan: "free",
        consentStatus: "not-needed",
        guardianEmail: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    });

    expect(payload.profile?.nickname).toBe("Lane");
    expect(payload.exportRequests).toEqual([]);
    expect(payload.dataMode).toBe("mock");
  });
});
