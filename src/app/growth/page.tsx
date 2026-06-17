"use client";

import { AppShell } from "@/components/app-shell";
import { Badge, Card, SectionHeader, SectionList } from "@/components/ui";
import { useVeya } from "@/components/veya-provider";
import { guideTopicCards, getAnswerDepthLabel, getCompanionToneLabel } from "@/lib/companion";
import { AGE_MODE_LIST } from "@/lib/age-mode";
import { getPrivacyPreferenceLabel } from "@/lib/constants";

export default function GrowthPage() {
  const { hasProfile, ageMode, state } = useVeya();
  const activeMode = ageMode ?? AGE_MODE_LIST[AGE_MODE_LIST.length - 1];

  return (
    <AppShell title="Growth profile" description="See exactly how Veya adapts to the current age mode." eyebrow="Growth">
      <div className="space-y-4">
        <Card className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <Badge tone="accent">{activeMode.title}</Badge>
            <Badge tone="neutral">Age {activeMode.age}</Badge>
            <Badge tone="neutral">
              {state.profile ? getPrivacyPreferenceLabel(state.profile.privacyPreference) : "Private first"}
            </Badge>
          </div>
          <SectionHeader
            title={hasProfile ? `Active exact age mode for age ${state.profile?.exactAge}` : "No profile yet"}
            subtitle={activeMode.headline}
          />
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <div className="text-[0.76rem] uppercase tracking-[0.18em] text-[var(--muted)]">What this age likely needs</div>
              <SectionList items={activeMode.likelyNeeds} className="mt-3" />
            </div>
            <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <div className="text-[0.76rem] uppercase tracking-[0.18em] text-[var(--muted)]">How Veya should sound</div>
              <SectionList items={activeMode.soundLike} className="mt-3" />
            </div>
            <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <div className="text-[0.76rem] uppercase tracking-[0.18em] text-[var(--muted)]">Privacy framing</div>
              <p className="mt-3 text-[0.93rem] leading-6 text-[var(--text)]">{activeMode.privacyFrame}</p>
            </div>
            <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <div className="text-[0.76rem] uppercase tracking-[0.18em] text-[var(--muted)]">Confidence goals</div>
              <SectionList items={activeMode.confidenceGoals} className="mt-3" />
            </div>
          </div>
          <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
            <div className="text-[0.76rem] uppercase tracking-[0.18em] text-[var(--muted)]">What to avoid</div>
            <SectionList items={activeMode.avoid} className="mt-3" />
          </div>
        </Card>

        <Card className="space-y-4">
          <SectionHeader
            title="Companion profile"
            subtitle="This is the layer that makes Veya feel personal: age-aware by default, but tuned to the way this one person wants to be spoken to."
          />
          {state.profile ? (
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <div className="text-[0.76rem] uppercase tracking-[0.18em] text-[var(--muted)]">Tone</div>
                <div className="mt-1 text-[1rem] font-semibold">{getCompanionToneLabel(state.profile.companionTone)}</div>
                <p className="mt-2 text-[0.86rem] leading-6 text-[var(--muted)]">
                  Veya changes how it opens, how much reassurance it gives, and how fast it moves.
                </p>
              </div>
              <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <div className="text-[0.76rem] uppercase tracking-[0.18em] text-[var(--muted)]">Answer depth</div>
                <div className="mt-1 text-[1rem] font-semibold">{getAnswerDepthLabel(state.profile.answerDepth)}</div>
                <p className="mt-2 text-[0.86rem] leading-6 text-[var(--muted)]">
                  Short, balanced, or deep depending on how much context feels helpful.
                </p>
              </div>
            </div>
          ) : (
            <Badge tone="warning">Set up onboarding to unlock personalization.</Badge>
          )}
        </Card>

        <Card className="space-y-4">
          <SectionHeader
            title="Knowledge map"
            subtitle="The app gets stronger by topic, not by generic teen advice. Each lane has a different job."
          />
          <div className="grid gap-3 md:grid-cols-2">
            {guideTopicCards.map((topic) => (
              <div key={topic.id} className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-[1rem] font-semibold text-[var(--text)]">{topic.label}</div>
                  <Badge tone="neutral">{topic.id}</Badge>
                </div>
                <p className="mt-2 text-[0.86rem] leading-6 text-[var(--muted)]">{topic.helper}</p>
                <p className="mt-3 text-[0.84rem] leading-6 text-[var(--accent)]">{topic.premium}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <SectionHeader
            title="Why premium is worth it"
            subtitle="Subscribers should pay for better memory, cleaner summaries, and less friction, not for gimmicks."
          />
          <div className="grid gap-3 md:grid-cols-2">
            {[
              "Remembers the tone and detail level that feel best for this person.",
              "Turns repeated notes into cleaner pattern summaries instead of making the user start over.",
              "Packages appointment-ready or trusted-adult-ready exports that feel polished and easy to share.",
              "Saves scripts, plans, and comfort setups so the best version is always ready.",
            ].map((line) => (
              <div key={line} className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4 text-[0.92rem] leading-6 text-[var(--text)]">
                {line}
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionHeader title="All age modes" subtitle="Each age has a distinct voice and goal. Exact age is never flattened into one generic teen bucket." />
          <div className="grid gap-3 md:grid-cols-3">
            {AGE_MODE_LIST.map((mode) => {
              const isActive = mode.age === activeMode.age;
              return (
                <div
                  key={mode.id}
                  className={
                    isActive
                      ? "rounded-[22px] border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4"
                      : "rounded-[22px] border border-[var(--border)] bg-[var(--surface-2)] p-4"
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[0.76rem] uppercase tracking-[0.18em] text-[var(--muted)]">Age {mode.age}</div>
                      <div className="mt-1 text-[1rem] font-semibold">{mode.title}</div>
                    </div>
                    {isActive ? <Badge tone="accent">Active</Badge> : null}
                  </div>
                  <p className="mt-2 text-[0.86rem] leading-6 text-[var(--muted)]">{mode.headline}</p>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
