import { describe, expect, it } from "vitest";

import { getDefaultAnswerDepth, getDefaultCompanionTone, resolveGuideTopic } from "@/lib/companion";

describe("companion helpers", () => {
  it("defaults younger users to softer, shorter support", () => {
    expect(getDefaultCompanionTone(10)).toBe("gentle");
    expect(getDefaultAnswerDepth(10)).toBe("quick");
    expect(getDefaultCompanionTone(18)).toBe("direct");
    expect(getDefaultAnswerDepth(18)).toBe("deep");
  });

  it("resolves topic lanes from prompts", () => {
    expect(resolveGuideTopic("How do I talk to mom about cramps?").id).toBe("trusted-adult");
    expect(resolveGuideTopic("What should I pack in my school pouch?").id).toBe("comfort");
    expect(resolveGuideTopic("What do I say if I need the nurse at school?").id).toBe("school");
  });
});

