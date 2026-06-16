"use client";

import { useMemo } from "react";

import { AppShell } from "@/components/app-shell";
import {
  Badge,
  Card,
  ChoiceGrid,
  OptionCard,
  PrimaryButton,
  SectionHeader,
  SecondaryButton,
  StatCard,
} from "@/components/ui";
import { useVeya } from "@/components/veya-provider";
import {
  answerDepthOptions,
  companionToneOptions,
  getAnswerDepthLabel,
  getCompanionToneLabel,
  getDefaultAnswerDepth,
  getDefaultCompanionTone,
} from "@/lib/companion";
import { downloadJsonFile, buildExportPayload } from "@/lib/export-data";
import { getPrivacyPreferenceLabel, privacyOptions, subscriptionPlans } from "@/lib/constants";
import { getThemeLabel, themes } from "@/lib/theme";
import type { ConsentStatus } from "@/lib/types";

function getConsentStatusLabel(status: ConsentStatus) {
  if (status === "consented") {
    return "Consented";
  }

  if (status === "pending") {
    return "Pending guardian consent";
  }

  return "Not needed";
}

export default function MePage() {
  const {
    hasProfile,
    state,
    ageMode,
    dataModeLabel,
    setTheme,
    setPrivacyPreference,
    setCompanionPreferences,
    setSubscriptionPlan,
    requestExport,
    deleteAccount,
    exportPayload,
  } = useVeya();

  const currentExport = useMemo(() => exportPayload ?? buildExportPayload(state), [exportPayload, state]);

  return (
    <AppShell title="Me" description="Profile, theme, privacy, export, and plan preview." eyebrow="Me">
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Age mode" value={ageMode?.title ?? "Setup first"} helper={hasProfile ? `Age ${state.profile?.exactAge}` : "Exact age unlocks the mode"} />
          <StatCard label="Privacy" value={state.profile ? getPrivacyPreferenceLabel(state.profile.privacyPreference) : "Private first"} helper="Journal stays private by default" />
          <StatCard label="Theme" value={state.profile ? getThemeLabel(state.profile.theme) : "Cloud"} helper="Switch the look without changing the rules" />
          <StatCard label="Data mode" value={dataModeLabel} helper="Mock local data until Prisma credentials exist" />
        </div>

        <Card className="space-y-3">
          <SectionHeader title="Profile" subtitle="The app stays centered on exact age, a privacy preference, and a calm identity." />
          {hasProfile && state.profile ? (
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <div className="text-[0.78rem] uppercase tracking-[0.18em] text-[var(--muted)]">Nickname</div>
                <div className="mt-1 text-[1rem] font-semibold">{state.profile.nickname}</div>
              </div>
              <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <div className="text-[0.78rem] uppercase tracking-[0.18em] text-[var(--muted)]">Guardian consent</div>
                <div className="mt-1 text-[1rem] font-semibold">{getConsentStatusLabel(state.profile.consentStatus)}</div>
              </div>
            </div>
          ) : (
            <Badge tone="warning">No profile yet</Badge>
          )}
        </Card>

        <Card className="space-y-4">
          <SectionHeader title="Theme selection" subtitle="Soft premium themes with the same calm product language." />
          <ChoiceGrid className="md:grid-cols-3">
            {themes.map((theme) => (
              <OptionCard
                key={theme.id}
                title={theme.label}
                helper={theme.subtitle}
                active={state.profile?.theme === theme.id}
                onClick={() => setTheme(theme.id)}
              />
            ))}
          </ChoiceGrid>
        </Card>

        {state.profile ? (
          <Card className="space-y-4">
            <SectionHeader
              title="Companion profile"
              subtitle="This is how Veya should relate to you: the tone, speed, and detail level it uses when it answers."
            />
            <p className="text-[0.92rem] leading-6 text-[var(--muted)]">
              Veya currently sounds {getCompanionToneLabel(state.profile.companionTone)} and answers at{" "}
              {getAnswerDepthLabel(state.profile.answerDepth)} depth.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <div className="text-[0.93rem] font-semibold text-[var(--text)]">Tone</div>
                <ChoiceGrid className="md:grid-cols-2">
                  {companionToneOptions.map((option) => (
                    <OptionCard
                      key={option.value}
                      title={option.label}
                      helper={option.helper}
                      active={state.profile?.companionTone === option.value}
                      onClick={() =>
                        setCompanionPreferences({
                          companionTone: option.value,
                          answerDepth: state.profile?.answerDepth ?? getDefaultAnswerDepth(state.profile?.exactAge ?? 13),
                        })
                      }
                    />
                  ))}
                </ChoiceGrid>
              </div>

              <div className="space-y-2">
                <div className="text-[0.93rem] font-semibold text-[var(--text)]">Answer depth</div>
                <ChoiceGrid>
                  {answerDepthOptions.map((option) => (
                    <OptionCard
                      key={option.value}
                      title={option.label}
                      helper={option.helper}
                      active={state.profile?.answerDepth === option.value}
                      onClick={() =>
                        setCompanionPreferences({
                          companionTone: state.profile?.companionTone ?? getDefaultCompanionTone(state.profile?.exactAge ?? 13),
                          answerDepth: option.value,
                        })
                      }
                    />
                  ))}
                </ChoiceGrid>
              </div>
            </div>
          </Card>
        ) : null}

        <Card className="space-y-4">
          <SectionHeader
            title="Privacy settings"
            subtitle="Journal private by default. Sharing is intentional, not automatic."
          />
          <ChoiceGrid className="md:grid-cols-3">
            {privacyOptions.map((option) => (
              <OptionCard
                key={option.value}
                title={option.label}
                helper={option.helper}
                active={state.profile?.privacyPreference === option.value}
                onClick={() => setPrivacyPreference(option.value)}
              />
            ))}
          </ChoiceGrid>
        </Card>

        <Card className="space-y-4">
          <SectionHeader title="Data export" subtitle="Export is a JSON snapshot of the local state. A formal PDF export can be added later." />
          <div className="flex flex-wrap gap-3">
            <PrimaryButton
              onClick={() => {
                requestExport("json");
                downloadJsonFile("veya-export.json", currentExport);
              }}
            >
              Download data export
            </PrimaryButton>
            <SecondaryButton onClick={() => (window.location.href = "/safety")}>Review safety page</SecondaryButton>
          </div>
        </Card>

        <Card className="space-y-4">
          <SectionHeader title="Subscription preview" subtitle="The MVP can show the plan structure even before billing is wired up." />
          <div className="grid gap-3 md:grid-cols-3">
            {subscriptionPlans.map((plan) => (
              <div
                key={plan.plan}
                className={
                  state.subscription.planName === plan.plan
                    ? "rounded-[22px] border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4"
                    : "rounded-[22px] border border-[var(--border)] bg-[var(--surface-2)] p-4"
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="text-[1rem] font-semibold">{plan.label}</div>
                  {state.subscription.planName === plan.plan ? <Badge tone="accent">Current</Badge> : null}
                </div>
                <p className="mt-1 text-[0.86rem] leading-6 text-[var(--muted)]">{plan.helper}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {plan.benefits.map((benefit) => (
                    <Badge key={benefit} tone="neutral">
                      {benefit}
                    </Badge>
                  ))}
                </div>
                <div className="mt-4">
                  <SecondaryButton onClick={() => setSubscriptionPlan(plan.plan)}>Select</SecondaryButton>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-3">
          <SectionHeader title="Delete account placeholder" subtitle="This is intentionally present but not backed by a remote deletion workflow yet." />
          <p className="text-[0.92rem] leading-6 text-[var(--muted)]">
            A real delete-account flow needs backend deletion, policy review, and data retention decisions. For the MVP,
            the local button clears the on-device data only.
          </p>
          <div className="flex flex-wrap gap-3">
            <PrimaryButton
              onClick={() => {
                if (window.confirm("Clear local Veya data on this device?")) {
                  deleteAccount();
                }
              }}
            >
              Clear local data
            </PrimaryButton>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
