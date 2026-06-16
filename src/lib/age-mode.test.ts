import { describe, expect, it } from "vitest";

import { getAgeBand, getAgeMode, requiresGuardianConsent } from "@/lib/age-mode";

describe("age mode mapping", () => {
  it("maps exact ages to distinct modes", () => {
    expect(getAgeMode(10).title).toBe("First Clues");
    expect(getAgeMode(13).title).toBe("Middle School Mode");
    expect(getAgeMode(17).title).toBe("Own Your Data");
    expect(getAgeMode(18).title).toBe("Health Autonomy");
  });

  it("keeps age bands explicit", () => {
    expect(getAgeBand(10)).toBe("10-12");
    expect(getAgeBand(15)).toBe("13-15");
    expect(getAgeBand(18)).toBe("16-18");
  });

  it("requires guardian consent for ages 10 to 12", () => {
    expect(requiresGuardianConsent(10)).toBe(true);
    expect(requiresGuardianConsent(12)).toBe(true);
    expect(requiresGuardianConsent(13)).toBe(false);
  });
});

