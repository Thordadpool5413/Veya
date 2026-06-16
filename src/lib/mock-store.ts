import { defaultTheme } from "@/lib/theme";
import { getDefaultAnswerDepth, getDefaultCompanionTone } from "@/lib/companion";
import { getAgeBand, getAgeMode } from "@/lib/age-mode";
import type { AnswerDepth, CompanionTone, PrivacyPreference, SubscriptionPlan, ThemeId, VeyaState } from "@/lib/types";

const STORAGE_KEY = "veya-state-v1";

export function createEmptyState(): VeyaState {
  return {
    profile: null,
    guardianConsent: null,
    dailyCheckIns: [],
    cycleEntries: [],
    journalEntries: [],
    productPreferences: [],
    comfortItems: [],
    conversationScripts: [],
    guideChatSessions: [],
    guideMessages: [],
    safetyEvents: [],
    privacyConsentRecords: [],
    themeSetting: {
      id: "theme-setting",
      userProfileId: "local",
      themeName: defaultTheme,
      customColors: null,
      appIconChoice: "default",
    },
    subscription: {
      id: "subscription",
      userProfileId: "local",
      planName: "free",
      status: "inactive",
      startDate: null,
      renewalDate: null,
      managedByGuardian: false,
    },
    exportRequests: [],
    dataMode: "mock",
  };
}

function readStorage(): VeyaState {
  if (typeof window === "undefined") {
    return createEmptyState();
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return createEmptyState();
  }

  try {
    const parsed = JSON.parse(raw) as VeyaState;
    return {
      ...createEmptyState(),
      ...parsed,
      themeSetting: parsed.themeSetting ?? createEmptyState().themeSetting,
      subscription: parsed.subscription ?? createEmptyState().subscription,
    };
  } catch {
    return createEmptyState();
  }
}

function saveStorage(state: VeyaState) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function normalizeProfile(profile: VeyaState["profile"]): VeyaState["profile"] {
  if (!profile) {
    return null;
  }

  return {
    ...profile,
    companionTone: profile.companionTone ?? getDefaultCompanionTone(profile.exactAge),
    answerDepth: profile.answerDepth ?? getDefaultAnswerDepth(profile.exactAge),
  };
}

export function loadMockState() {
  const state = readStorage();
  const profile = normalizeProfile(state.profile);
  return {
    ...state,
    profile:
      profile && profile.exactAge <= 12 && state.guardianConsent?.consentStatus === "consented"
        ? {
            ...profile,
            consentStatus: "consented" as const,
          }
        : profile,
  };
}

export function persistMockState(state: VeyaState) {
  saveStorage(state);
}

export function clearMockState() {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.removeItem(STORAGE_KEY);
}

export function createProfileDraft(input: {
  nickname: string;
  exactAge: number;
  privacyPreference: PrivacyPreference;
  companionTone?: CompanionTone;
  answerDepth?: AnswerDepth;
  theme?: ThemeId;
  subscriptionPlan?: SubscriptionPlan;
  guardianEmail?: string | null;
  guardianConsent?: boolean;
}) {
  const ageMode = getAgeMode(input.exactAge);
  const ageBand = getAgeBand(input.exactAge);
  const now = new Date().toISOString();

  return {
    id: `profile-${Date.now()}`,
    nickname: input.nickname.trim(),
    exactAge: input.exactAge,
    ageBand,
    ageMode: ageMode.id,
    privacyPreference: input.privacyPreference,
    companionTone: input.companionTone ?? getDefaultCompanionTone(input.exactAge),
    answerDepth: input.answerDepth ?? getDefaultAnswerDepth(input.exactAge),
    theme: input.theme ?? defaultTheme,
    subscriptionPlan: input.subscriptionPlan ?? "free",
    consentStatus:
      input.exactAge <= 12
        ? input.guardianConsent
          ? ("consented" as const)
          : ("pending" as const)
        : ("not-needed" as const),
    guardianEmail: input.guardianEmail ?? null,
    createdAt: now,
    updatedAt: now,
  };
}
