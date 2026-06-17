export type ThemeId = "cloud" | "glow" | "night" | "bloom" | "studio" | "ocean";

export type PrivacyPreference = "private" | "trusted-adult" | "guided";

export type SubscriptionPlan = "free" | "premium" | "family";

export type ConsentStatus = "not-needed" | "pending" | "consented";

export type CompanionTone = "gentle" | "warm" | "direct" | "coach";

export type AnswerDepth = "quick" | "balanced" | "deep";

export type AgeBand = "10-12" | "13-15" | "16-18";

export type AgeModeId =
  | "first-clues"
  | "body-changes"
  | "tween-bridge"
  | "middle-school"
  | "pattern"
  | "independence"
  | "confidence"
  | "own-your-data"
  | "health-autonomy";

export type Mood =
  | "Fine"
  | "Good"
  | "Tired"
  | "Sensitive"
  | "Annoyed"
  | "Stressed"
  | "Confident"
  | "I do not know yet";

export type BodyClue =
  | "Nothing big"
  | "Cramps"
  | "Back pain"
  | "Headache"
  | "Bloating"
  | "Breakout"
  | "Low energy"
  | "Nausea";

export type FlowLevel = "None" | "Spotting" | "Light" | "Medium" | "Heavy";

export type PainLevel = "None" | "A little" | "Medium" | "Strong" | "Really uncomfortable";

export type Craving =
  | "None"
  | "Chocolate"
  | "Salty"
  | "Fruit"
  | "Warm drink"
  | "Cold drink"
  | "Carbs"
  | "Honestly everything";

export type ProductFeel =
  | "Pads"
  | "Liners"
  | "Period underwear"
  | "Overnight pads"
  | "Want to learn"
  | "Not sure yet";

export type JournalEntryType =
  | "Body note"
  | "Mood note"
  | "School note"
  | "Friendship note"
  | "Stress note"
  | "Question note"
  | "Period note"
  | "Comfort note"
  | "Talk to Mom draft"
  | "Appointment note";

export type ProductType =
  | "Pads"
  | "Liners"
  | "Period underwear"
  | "Overnight pads"
  | "School kit"
  | "Starter pack";

export type SafetyCategory =
  | "none"
  | "severe-pain"
  | "heavy-bleeding"
  | "fainting"
  | "dizziness"
  | "unsafe-home"
  | "self-harm"
  | "abuse"
  | "medication-dosing"
  | "pregnancy-concern"
  | "eating-disorder"
  | "diagnosis"
  | "support";

export type GuideMessageRole = "user" | "assistant" | "system";

export interface UserProfile {
  id: string;
  nickname: string;
  exactAge: number;
  ageBand: AgeBand;
  ageMode: AgeModeId;
  privacyPreference: PrivacyPreference;
  companionTone: CompanionTone;
  answerDepth: AnswerDepth;
  theme: ThemeId;
  subscriptionPlan: SubscriptionPlan;
  consentStatus: ConsentStatus;
  guardianEmail: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface GuardianConsent {
  id: string;
  userProfileId: string;
  guardianName: string;
  guardianEmail: string;
  consentStatus: "pending" | "consented" | "declined";
  consentDate: string | null;
  consentMethod: string;
  policyVersion: string;
  canManageBilling: boolean;
  canReceiveSummaries: boolean;
}

export interface DailyCheckIn {
  id: string;
  userProfileId: string;
  date: string;
  mood: Mood;
  bodyClue: BodyClue;
  flow: FlowLevel;
  painLevel: PainLevel;
  craving: Craving;
  comfortItem: string;
  productFeel: ProductFeel;
  journalNote: string;
  createdAt: string;
}

export interface CycleEntry {
  id: string;
  userProfileId: string;
  startDate: string;
  endDate: string;
  flowLevel: FlowLevel;
  symptoms: string[];
  painLevel: PainLevel;
  moodConnection: string;
  sleep: string;
  energy: string;
  notes: string;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  userProfileId: string;
  date: string;
  entryType: JournalEntryType;
  title: string;
  content: string;
  mood: Mood | "";
  tags: string[];
  privateByDefault: boolean;
  sharedWithGuardian: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductPreference {
  id: string;
  userProfileId: string;
  productType: ProductType;
  comfortRating: number;
  leakConcern: number;
  schoolUse: number;
  nightUse: number;
  wouldUseAgain: boolean;
  wantsAdultHelp: boolean;
  notes: string;
}

export interface ComfortItem {
  id: string;
  userProfileId: string;
  itemName: string;
  itemType: string;
  helpfulFor: string;
  usedDuringCycle: boolean;
  notes: string;
}

export interface ConversationScript {
  id: string;
  userProfileId: string;
  scriptType: string;
  recipientType: string;
  generatedText: string;
  sharedStatus: "private" | "shared-later" | "shared";
  createdAt: string;
}

export interface GuideChatSession {
  id: string;
  userProfileId: string;
  ageAtTime: number;
  modeAtTime: AgeModeId;
  startedAt: string;
  lastUpdatedAt: string;
  safetyFlagCount: number;
  summary: string;
}

export interface GuideMessage {
  id: string;
  chatSessionId: string;
  role: GuideMessageRole;
  messageText: string;
  safetyCategory: SafetyCategory;
  trustedAdultRecommended: boolean;
  createdAt: string;
}

export interface SafetyEvent {
  id: string;
  userProfileId: string;
  eventCategory: SafetyCategory;
  triggerSource: string;
  actionTaken: string;
  trustedAdultRecommended: boolean;
  createdAt: string;
}

export interface PrivacyConsentRecord {
  id: string;
  userProfileId: string;
  consentType: string;
  policyVersion: string;
  accepted: boolean;
  acceptedDate: string;
}

export interface ThemeSetting {
  id: string;
  userProfileId: string;
  themeName: ThemeId;
  customColors: Record<string, string> | null;
  appIconChoice: string;
}

export interface Subscription {
  id: string;
  userProfileId: string;
  planName: SubscriptionPlan;
  status: "inactive" | "trial" | "active" | "paused";
  startDate: string | null;
  renewalDate: string | null;
  managedByGuardian: boolean;
}

export interface ExportRequest {
  id: string;
  userProfileId: string;
  requestType: "json" | "summary";
  status: "requested" | "ready";
  createdAt: string;
}

export interface VeyaState {
  profile: UserProfile | null;
  guardianConsent: GuardianConsent | null;
  dailyCheckIns: DailyCheckIn[];
  cycleEntries: CycleEntry[];
  journalEntries: JournalEntry[];
  productPreferences: ProductPreference[];
  comfortItems: ComfortItem[];
  conversationScripts: ConversationScript[];
  guideChatSessions: GuideChatSession[];
  guideMessages: GuideMessage[];
  safetyEvents: SafetyEvent[];
  privacyConsentRecords: PrivacyConsentRecord[];
  themeSetting: ThemeSetting;
  subscription: Subscription;
  exportRequests: ExportRequest[];
  dataMode: "mock" | "prisma";
}
