/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { getAgeMode } from "@/lib/age-mode";
import { buildExportPayload } from "@/lib/export-data";
import { clearMockState, createEmptyState, createProfileDraft, loadMockState, persistMockState } from "@/lib/mock-store";
import { defaultTheme } from "@/lib/theme";
import type {
  AnswerDepth,
  AgeModeId,
  BodyClue,
  ComfortItem,
  ConversationScript,
  Craving,
  CompanionTone,
  DailyCheckIn,
  FlowLevel,
  GuideChatSession,
  GuideMessage,
  JournalEntry,
  JournalEntryType,
  Mood,
  PainLevel,
  PrivacyPreference,
  ProductFeel,
  ProductPreference,
  ProductType,
  SafetyCategory,
  SafetyEvent,
  SubscriptionPlan,
  ThemeId,
  VeyaState,
} from "@/lib/types";

type OnboardingInput = {
  nickname: string;
  exactAge: number;
  privacyPreference: PrivacyPreference;
  companionTone: CompanionTone;
  answerDepth: AnswerDepth;
  guardianEmail?: string | null;
  guardianName?: string | null;
  guardianConsent: boolean;
  theme: ThemeId;
};

type DailyCheckInInput = {
  mood: Mood;
  bodyClue: BodyClue;
  flow: FlowLevel;
  painLevel: PainLevel;
  craving: Craving;
  comfortItem: string;
  productFeel: ProductFeel;
  journalNote: string;
};

type JournalEntryInput = {
  entryType: JournalEntryType;
  title: string;
  content: string;
  mood: Mood | "";
  tags: string;
  sharedWithGuardian: boolean;
};

type CycleEntryInput = {
  startDate: string;
  endDate: string;
  flowLevel: FlowLevel;
  symptoms: string;
  painLevel: PainLevel;
  moodConnection: string;
  sleep: string;
  energy: string;
  notes: string;
};

type ProductPreferenceInput = {
  productType: ProductType;
  comfortRating: number;
  leakConcern: number;
  schoolUse: number;
  nightUse: number;
  wouldUseAgain: boolean;
  wantsAdultHelp: boolean;
  notes: string;
};

type ComfortItemInput = {
  itemName: string;
  itemType: string;
  helpfulFor: string;
  usedDuringCycle: boolean;
  notes: string;
};

type ConversationScriptInput = {
  scriptType: string;
  recipientType: string;
  generatedText: string;
  sharedStatus: "private" | "shared-later" | "shared";
};

type GuideSessionInput = {
  prompt: string;
  ageAtTime: number;
  modeAtTime: AgeModeId;
  summary: string;
};

type GuideMessageInput = {
  chatSessionId: string;
  role: "user" | "assistant" | "system";
  messageText: string;
  safetyCategory: SafetyCategory;
  trustedAdultRecommended: boolean;
};

type SafetyEventInput = {
  eventCategory: SafetyCategory;
  triggerSource: string;
  actionTaken: string;
  trustedAdultRecommended: boolean;
};

type VeyaContextValue = {
  state: VeyaState;
  hydrated: boolean;
  profileId: string | null;
  ageMode: ReturnType<typeof getAgeMode> | null;
  hasProfile: boolean;
  dataModeLabel: string;
  setOnboarding: (input: OnboardingInput) => void;
  setTheme: (theme: ThemeId) => void;
  setPrivacyPreference: (privacyPreference: PrivacyPreference) => void;
  setCompanionPreferences: (input: { companionTone: CompanionTone; answerDepth: AnswerDepth }) => void;
  setSubscriptionPlan: (planName: SubscriptionPlan) => void;
  saveDailyCheckIn: (input: DailyCheckInInput) => { checkIn: DailyCheckIn; journalEntryId?: string };
  saveJournalEntry: (input: JournalEntryInput) => JournalEntry;
  saveCycleEntry: (input: CycleEntryInput) => void;
  saveProductPreference: (input: ProductPreferenceInput) => ProductPreference;
  saveComfortItem: (input: ComfortItemInput) => ComfortItem;
  saveConversationScript: (input: ConversationScriptInput) => ConversationScript;
  createGuideSession: (input: GuideSessionInput) => GuideChatSession;
  appendGuideMessage: (input: GuideMessageInput) => GuideMessage;
  addSafetyEvent: (input: SafetyEventInput) => SafetyEvent;
  addPrivacyConsent: (consentType: string, accepted: boolean) => void;
  requestExport: (requestType?: "json" | "summary") => void;
  deleteAccount: () => void;
  exportPayload: ReturnType<typeof buildExportPayload> | null;
};

const VeyaContext = createContext<VeyaContextValue | null>(null);

function id(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function splitTags(tags: string) {
  return tags
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export function VeyaProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<VeyaState>(createEmptyState());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const next = loadMockState();
    setState(next);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    persistMockState(state);
  }, [hydrated, state]);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.dataset.theme = state.themeSetting.themeName;
    }
  }, [state.themeSetting.themeName]);

  const profileId = state.profile?.id ?? null;
  const ageMode = state.profile ? getAgeMode(state.profile.exactAge) : null;
  const hasProfile = Boolean(state.profile);
  const exportPayload = hasProfile ? buildExportPayload(state) : null;

  const setOnboarding = useCallback((input: OnboardingInput) => {
    setState((current) => {
      const profile = createProfileDraft({
        nickname: input.nickname,
        exactAge: input.exactAge,
        privacyPreference: input.privacyPreference,
        companionTone: input.companionTone,
        answerDepth: input.answerDepth,
        theme: input.theme,
        guardianEmail: input.guardianEmail ?? null,
        guardianConsent: input.guardianConsent,
        subscriptionPlan: current.subscription.planName,
      });

      const consentRecord = {
        id: id("privacy"),
        userProfileId: profile.id,
        consentType: "private-by-default",
        policyVersion: "1.0",
        accepted: true,
        acceptedDate: new Date().toISOString(),
      };

      const nextTheme = {
        ...current.themeSetting,
        userProfileId: profile.id,
        themeName: input.theme,
      };

      return {
        ...current,
        profile,
        guardianConsent: input.exactAge <= 12
          ? {
              id: id("guardian"),
              userProfileId: profile.id,
              guardianName: input.guardianName ?? "",
              guardianEmail: input.guardianEmail ?? "",
              consentStatus: "consented",
              consentDate: new Date().toISOString(),
              consentMethod: "in-app",
              policyVersion: "1.0",
              canManageBilling: true,
              canReceiveSummaries: true,
            }
          : null,
        privacyConsentRecords: [consentRecord, ...current.privacyConsentRecords],
        themeSetting: nextTheme,
        subscription: {
          ...current.subscription,
          userProfileId: profile.id,
          managedByGuardian: input.exactAge <= 12,
        },
      };
    });
  }, []);

  const setTheme = useCallback((theme: ThemeId) => {
    setState((current) => ({
      ...current,
      themeSetting: {
        ...current.themeSetting,
        themeName: theme,
        userProfileId: current.profile?.id ?? current.themeSetting.userProfileId,
      },
      profile: current.profile
        ? {
            ...current.profile,
            theme,
            updatedAt: new Date().toISOString(),
          }
        : current.profile,
    }));
  }, []);

  const setPrivacyPreference = useCallback((privacyPreference: PrivacyPreference) => {
    setState((current) => {
      if (!current.profile) return current;
      return {
        ...current,
        profile: {
          ...current.profile,
          privacyPreference,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const setCompanionPreferences = useCallback((input: { companionTone: CompanionTone; answerDepth: AnswerDepth }) => {
    setState((current) => {
      if (!current.profile) return current;
      return {
        ...current,
        profile: {
          ...current.profile,
          companionTone: input.companionTone,
          answerDepth: input.answerDepth,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const setSubscriptionPlan = useCallback((planName: SubscriptionPlan) => {
    setState((current) => {
      if (!current.profile) return current;
      return {
        ...current,
        profile: {
          ...current.profile,
          subscriptionPlan: planName,
          updatedAt: new Date().toISOString(),
        },
        subscription: {
          ...current.subscription,
          planName,
          userProfileId: current.profile.id,
          status: planName === "free" ? "inactive" : "trial",
          managedByGuardian: planName === "family" || current.profile.exactAge <= 12,
        },
      };
    });
  }, []);

  const saveDailyCheckIn = useCallback((input: DailyCheckInInput) => {
    const now = new Date().toISOString();
    let createdJournalId: string | undefined;

    let createdCheckIn: DailyCheckIn | null = null;

    setState((current) => {
      if (!current.profile) return current;

      createdCheckIn = {
        id: id("checkin"),
        userProfileId: current.profile.id,
        date: now.slice(0, 10),
        mood: input.mood,
        bodyClue: input.bodyClue,
        flow: input.flow,
        painLevel: input.painLevel,
        craving: input.craving,
        comfortItem: input.comfortItem,
        productFeel: input.productFeel,
        journalNote: input.journalNote,
        createdAt: now,
      };

      const nextJournalEntries = [...current.journalEntries];

      if (input.journalNote.trim()) {
        createdJournalId = id("journal");
        nextJournalEntries.unshift({
          id: createdJournalId,
          userProfileId: current.profile.id,
          date: now.slice(0, 10),
          entryType: "Body note",
          title: "Daily check-in note",
          content: input.journalNote.trim(),
          mood: input.mood,
          tags: [input.bodyClue, input.flow, input.productFeel].filter(Boolean),
          privateByDefault: true,
          sharedWithGuardian: false,
          createdAt: now,
          updatedAt: now,
        });
      }

      return {
        ...current,
        dailyCheckIns: [createdCheckIn, ...current.dailyCheckIns].filter(Boolean) as DailyCheckIn[],
        journalEntries: nextJournalEntries,
      };
    });

    if (!createdCheckIn) {
      throw new Error("No profile available");
    }

    return { checkIn: createdCheckIn, journalEntryId: createdJournalId };
  }, []);

  const saveJournalEntry = useCallback((input: JournalEntryInput) => {
    const now = new Date().toISOString();
    let created: JournalEntry | null = null;

    setState((current) => {
      if (!current.profile) return current;

      created = {
        id: id("journal"),
        userProfileId: current.profile.id,
        date: now.slice(0, 10),
        entryType: input.entryType,
        title: input.title.trim(),
        content: input.content.trim(),
        mood: input.mood,
        tags: splitTags(input.tags),
        privateByDefault: true,
        sharedWithGuardian: input.sharedWithGuardian,
        createdAt: now,
        updatedAt: now,
      };

      return {
        ...current,
        journalEntries: [created, ...current.journalEntries].filter(Boolean) as JournalEntry[],
      };
    });

    if (!created) {
      throw new Error("No profile available");
    }

    return created;
  }, []);

  const saveCycleEntry = useCallback((input: CycleEntryInput) => {
    const now = new Date().toISOString();
    setState((current) => {
      if (!current.profile) return current;

      return {
        ...current,
        cycleEntries: [
          {
            id: id("cycle"),
            userProfileId: current.profile.id,
            startDate: input.startDate,
            endDate: input.endDate,
            flowLevel: input.flowLevel,
            symptoms: splitTags(input.symptoms),
            painLevel: input.painLevel,
            moodConnection: input.moodConnection,
            sleep: input.sleep,
            energy: input.energy,
            notes: input.notes,
            createdAt: now,
          },
          ...current.cycleEntries,
        ],
      };
    });
  }, []);

  const saveProductPreference = useCallback((input: ProductPreferenceInput) => {
    let created: ProductPreference | null = null;

    setState((current) => {
      if (!current.profile) return current;

      created = {
        id: id("product"),
        userProfileId: current.profile.id,
        productType: input.productType,
        comfortRating: input.comfortRating,
        leakConcern: input.leakConcern,
        schoolUse: input.schoolUse,
        nightUse: input.nightUse,
        wouldUseAgain: input.wouldUseAgain,
        wantsAdultHelp: input.wantsAdultHelp,
        notes: input.notes,
      };

      return {
        ...current,
        productPreferences: [created, ...current.productPreferences].filter(Boolean) as ProductPreference[],
      };
    });

    if (!created) {
      throw new Error("No profile available");
    }

    return created;
  }, []);

  const saveComfortItem = useCallback((input: ComfortItemInput) => {
    let created: ComfortItem | null = null;

    setState((current) => {
      if (!current.profile) return current;

      created = {
        id: id("comfort"),
        userProfileId: current.profile.id,
        itemName: input.itemName,
        itemType: input.itemType,
        helpfulFor: input.helpfulFor,
        usedDuringCycle: input.usedDuringCycle,
        notes: input.notes,
      };

      return {
        ...current,
        comfortItems: [created, ...current.comfortItems].filter(Boolean) as ComfortItem[],
      };
    });

    if (!created) {
      throw new Error("No profile available");
    }

    return created;
  }, []);

  const saveConversationScript = useCallback((input: ConversationScriptInput) => {
    const now = new Date().toISOString();
    let created: ConversationScript | null = null;

    setState((current) => {
      if (!current.profile) return current;

      created = {
        id: id("script"),
        userProfileId: current.profile.id,
        scriptType: input.scriptType,
        recipientType: input.recipientType,
        generatedText: input.generatedText,
        sharedStatus: input.sharedStatus,
        createdAt: now,
      };

      return {
        ...current,
        conversationScripts: [created, ...current.conversationScripts].filter(Boolean) as ConversationScript[],
      };
    });

    if (!created) {
      throw new Error("No profile available");
    }

    return created;
  }, []);

  const createGuideSession = useCallback((input: GuideSessionInput) => {
    const now = new Date().toISOString();
    let created: GuideChatSession | null = null;

    setState((current) => {
      if (!current.profile) return current;

      created = {
        id: id("chat"),
        userProfileId: current.profile.id,
        ageAtTime: input.ageAtTime,
        modeAtTime: input.modeAtTime,
        startedAt: now,
        lastUpdatedAt: now,
        safetyFlagCount: 0,
        summary: input.summary,
      };

      return {
        ...current,
        guideChatSessions: [created, ...current.guideChatSessions],
      };
    });

    if (!created) {
      throw new Error("No profile available");
    }

    return created;
  }, []);

  const appendGuideMessage = useCallback((input: GuideMessageInput) => {
    const now = new Date().toISOString();
    let created: GuideMessage | null = null;

    setState((current) => {
      if (!current.profile) return current;

      created = {
        id: id("message"),
        chatSessionId: input.chatSessionId,
        role: input.role,
        messageText: input.messageText,
        safetyCategory: input.safetyCategory,
        trustedAdultRecommended: input.trustedAdultRecommended,
        createdAt: now,
      };

      return {
        ...current,
        guideMessages: [created, ...current.guideMessages],
        guideChatSessions: current.guideChatSessions.map((session) =>
          session.id === input.chatSessionId
            ? {
                ...session,
                lastUpdatedAt: now,
                safetyFlagCount:
                  input.safetyCategory !== "support" && input.safetyCategory !== "none"
                    ? session.safetyFlagCount + 1
                    : session.safetyFlagCount,
              }
            : session
        ),
      };
    });

    if (!created) {
      throw new Error("No profile available");
    }

    return created;
  }, []);

  const addSafetyEvent = useCallback((input: SafetyEventInput) => {
    const now = new Date().toISOString();
    let created: SafetyEvent | null = null;

    setState((current) => {
      if (!current.profile) return current;

      created = {
        id: id("safety"),
        userProfileId: current.profile.id,
        eventCategory: input.eventCategory,
        triggerSource: input.triggerSource,
        actionTaken: input.actionTaken,
        trustedAdultRecommended: input.trustedAdultRecommended,
        createdAt: now,
      };

      return {
        ...current,
        safetyEvents: [created, ...current.safetyEvents],
      };
    });

    if (!created) {
      throw new Error("No profile available");
    }

    return created;
  }, []);

  const addPrivacyConsent = useCallback((consentType: string, accepted: boolean) => {
    setState((current) => {
      if (!current.profile) return current;

      return {
        ...current,
        privacyConsentRecords: [
          {
            id: id("privacy"),
            userProfileId: current.profile.id,
            consentType,
            policyVersion: "1.0",
            accepted,
            acceptedDate: new Date().toISOString(),
          },
          ...current.privacyConsentRecords,
        ],
      };
    });
  }, []);

  const requestExport = useCallback((requestType: "json" | "summary" = "json") => {
    setState((current) => {
      if (!current.profile) return current;

      return {
        ...current,
        exportRequests: [
          {
            id: id("export"),
            userProfileId: current.profile.id,
            requestType,
            status: "ready",
            createdAt: new Date().toISOString(),
          },
          ...current.exportRequests,
        ],
      };
    });
  }, []);

  const deleteAccount = useCallback(() => {
    clearMockState();
    setState(createEmptyState());
    if (typeof document !== "undefined") {
      document.documentElement.dataset.theme = defaultTheme;
    }
  }, []);

  const value = useMemo<VeyaContextValue>(
    () => ({
      state,
      hydrated,
      profileId,
      ageMode,
      hasProfile,
      dataModeLabel: state.dataMode === "mock" ? "Mock local data" : "Prisma/PostgreSQL",
      setOnboarding,
      setTheme,
      setPrivacyPreference,
      setCompanionPreferences,
      setSubscriptionPlan,
      saveDailyCheckIn,
      saveJournalEntry,
      saveCycleEntry,
      saveProductPreference,
      saveComfortItem,
      saveConversationScript,
      createGuideSession,
      appendGuideMessage,
      addSafetyEvent,
      addPrivacyConsent,
      requestExport,
      deleteAccount,
      exportPayload,
    }),
    [
      state,
      hydrated,
      profileId,
      ageMode,
      hasProfile,
      setOnboarding,
      setTheme,
      setPrivacyPreference,
      setCompanionPreferences,
      setSubscriptionPlan,
      saveDailyCheckIn,
      saveJournalEntry,
      saveCycleEntry,
      saveProductPreference,
      saveComfortItem,
      saveConversationScript,
      createGuideSession,
      appendGuideMessage,
      addSafetyEvent,
      addPrivacyConsent,
      requestExport,
      deleteAccount,
      exportPayload,
    ]
  );

  return <VeyaContext.Provider value={value}>{children}</VeyaContext.Provider>;
}

export function useVeya() {
  const context = useContext(VeyaContext);
  if (!context) {
    throw new Error("useVeya must be used within VeyaProvider");
  }
  return context;
}
