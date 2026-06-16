import type { VeyaState } from "@/lib/types";
import { formatDateTime } from "@/lib/format";

export function buildExportPayload(state: VeyaState) {
  return {
    exportedAt: new Date().toISOString(),
    exportedAtLabel: formatDateTime(new Date()),
    dataMode: state.dataMode,
    profile: state.profile,
    guardianConsent: state.guardianConsent,
    dailyCheckIns: state.dailyCheckIns,
    cycleEntries: state.cycleEntries,
    journalEntries: state.journalEntries,
    productPreferences: state.productPreferences,
    comfortItems: state.comfortItems,
    conversationScripts: state.conversationScripts,
    guideChatSessions: state.guideChatSessions,
    guideMessages: state.guideMessages,
    safetyEvents: state.safetyEvents,
    privacyConsentRecords: state.privacyConsentRecords,
    themeSetting: state.themeSetting,
    subscription: state.subscription,
    exportRequests: state.exportRequests,
  };
}

export function downloadJsonFile(filename: string, payload: unknown) {
  if (typeof window === "undefined") {
    return;
  }

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

