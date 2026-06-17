"use client";

import Link from "next/link";

import { AppShell } from "@/components/app-shell";
import { Badge, Card, SectionHeader, StatCard } from "@/components/ui";
import { useVeya } from "@/components/veya-provider";
import { AGE_MODE_LIST } from "@/lib/age-mode";
import { getAnswerDepthLabel, getCompanionToneLabel } from "@/lib/companion";
import { formatDate } from "@/lib/format";
import { getPrivacyPreferenceLabel, getSubscriptionPlanLabel } from "@/lib/constants";
import { getThemeLabel } from "@/lib/theme";

export default function HomePage() {
  const { hasProfile, profileId, state, ageMode } = useVeya();

  return (
    <AppShell hideNav title="Private, calm, and built around exact age." description="Veya is a discreet companion for body changes, moods, journal notes, comfort planning, and safer questions." eyebrow="Veya MVP">
      <div className="space-y-4">
        <Card className="overflow-hidden">
          <div className="grid gap-5 md:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge tone="accent">Private by default</Badge>
                <Badge tone="neutral">No ads</Badge>
                <Badge tone="neutral">No public feed</Badge>
                <Badge tone="neutral">Local mock mode</Badge>
              </div>

              <div className="space-y-3">
                <h1 className="max-w-[16ch] font-serif text-[2.2rem] leading-[1.02] tracking-[-0.05em] text-[var(--text)]">
                  A private daily space for a body that is changing.
                </h1>
                <p className="max-w-[34rem] text-[0.98rem] leading-7 text-[var(--muted)]">
                  Veya helps girls and young women ages 10 through 18 track body clues, mood, comfort, school surprises, and
                  questions without turning the app into a fertility app, a social feed, or a place that shares by accident.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/onboarding"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] px-4 text-[0.92rem] font-semibold text-white shadow-[0_18px_30px_-18px_var(--accent)]"
                >
                  Start onboarding
                </Link>
                <Link
                  href={hasProfile ? "/today" : "/safety"}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-4 text-[0.92rem] font-semibold text-[var(--text)]"
                >
                  {hasProfile ? "Open Today" : "Review safety"}
                </Link>
              </div>
            </div>

            <div className="grid gap-3">
              <StatCard label="Exact age" value={state.profile ? String(state.profile.exactAge) : "10-18"} helper={hasProfile ? `${state.profile?.nickname ?? "Profile"} is set up` : "Picked during onboarding"} />
              <StatCard
                label="Active mode"
                value={ageMode ? ageMode.title : "Setup required"}
                helper={ageMode ? ageMode.goal : "No profile yet"}
              />
              <StatCard
                label="Privacy"
                value={state.profile ? getPrivacyPreferenceLabel(state.profile.privacyPreference) : "Private first"}
                helper="Journal stays private unless she shares later."
              />
            </div>
          </div>
        </Card>

        <Card className="space-y-4">
          <SectionHeader
            title="Companion profile"
            subtitle="Age mode sets the baseline. Tone, detail, privacy, and theme make Veya feel personal without turning it into surveillance."
          />
          {hasProfile && state.profile ? (
            <div className="grid gap-3 md:grid-cols-[1.15fr_0.85fr]">
              <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <div className="text-[0.76rem] uppercase tracking-[0.18em] text-[var(--muted)]">Right now</div>
                <p className="mt-2 text-[0.93rem] leading-6 text-[var(--text)]">
                  Veya answers in {getCompanionToneLabel(state.profile.companionTone)} tone at{" "}
                  {getAnswerDepthLabel(state.profile.answerDepth)} depth. Privacy is{" "}
                  {getPrivacyPreferenceLabel(state.profile.privacyPreference)}, and the current look is{" "}
                  {getThemeLabel(state.profile.theme)}.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge tone="accent">{getCompanionToneLabel(state.profile.companionTone)}</Badge>
                  <Badge tone="neutral">{getAnswerDepthLabel(state.profile.answerDepth)}</Badge>
                  <Badge tone="neutral">{getPrivacyPreferenceLabel(state.profile.privacyPreference)}</Badge>
                  <Badge tone="neutral">{getThemeLabel(state.profile.theme)}</Badge>
                  <Badge tone="neutral">{getSubscriptionPlanLabel(state.profile.subscriptionPlan)} plan</Badge>
                </div>
              </div>
              <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <div className="text-[0.76rem] uppercase tracking-[0.18em] text-[var(--muted)]">Premium memory</div>
                <p className="mt-2 text-[0.93rem] leading-6 text-[var(--text)]">
                  Premium is about continuity, not gimmicks. It keeps the tone you chose, turns repeat notes into cleaner
                  summaries, and makes it easier to share only what helps.
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <p className="text-[0.93rem] leading-6 text-[var(--text)]">
                Exact age unlocks the default companion tone and detail level. Once you finish onboarding, Veya can adapt
                the way it speaks instead of treating every teen like the same user.
              </p>
            </div>
          )}
        </Card>

        <div className="grid gap-3 sm:grid-cols-2">
          <StatCard label="Today" value="Daily check-in" helper="Mood, flow, pain, craving, comfort, and a private note." />
          <StatCard label="Ask" value="Safe local chat" helper="Local safety engine first. No live AI call in MVP." />
          <StatCard label="Journal" value="Private notes" helper="Entries are private by default and never auto-shared." />
          <StatCard label="Safety" value="Trusted adult routing" helper="High concern topics jump to a safer next step." />
        </div>

        <Card>
          <SectionHeader
            title="What this app does not do"
            subtitle="The boundaries matter as much as the features."
          />
          <div className="grid gap-3 md:grid-cols-2">
            {[
              "No diagnosis, no prescribing, and no medication doses.",
              "No ads, no data sale, no public profiles, and no social feed.",
              "No location tracking or data-broker logic.",
              "No adult fertility framing for younger users.",
            ].map((line) => (
              <div key={line} className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4 text-[0.92rem] leading-6 text-[var(--text)]">
                {line}
              </div>
            ))}
          </div>
        </Card>

        {hasProfile ? (
          <Card>
            <SectionHeader
              title="Your current setup"
              subtitle={`Profile ID ${profileId ?? "local"} • updated ${formatDate(state.profile?.updatedAt ?? new Date())}`}
            />
            <div className="flex flex-wrap gap-2">
              <Badge tone="accent">{state.profile?.nickname ?? "Profile"}</Badge>
              <Badge tone="neutral">Age {state.profile?.exactAge ?? "?"}</Badge>
              <Badge tone="neutral">{state.profile ? getThemeLabel(state.profile.theme) : "Cloud"} theme</Badge>
              <Badge tone="neutral">{state.profile ? getSubscriptionPlanLabel(state.profile.subscriptionPlan) : "Free"} plan</Badge>
              <Badge tone="neutral">{state.dataMode === "mock" ? "Mock local data" : "Prisma mode"}</Badge>
            </div>
          </Card>
        ) : null}

        <Card>
          <SectionHeader title="Age modes" subtitle="Exact age 10 through 18 maps to a specific tone, goal, privacy frame, and avoid list." />
          <div className="grid gap-3 md:grid-cols-3">
            {AGE_MODE_LIST.map((mode) => (
              <div key={mode.id} className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <div className="text-[0.75rem] uppercase tracking-[0.18em] text-[var(--muted)]">Age {mode.age}</div>
                <div className="mt-1 text-[1rem] font-semibold">{mode.title}</div>
                <p className="mt-2 text-[0.86rem] leading-6 text-[var(--muted)]">{mode.headline}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
