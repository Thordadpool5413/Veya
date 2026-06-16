"use client";

import { useMemo, useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { AppShell } from "@/components/app-shell";
import {
  Badge,
  Card,
  Field,
  PrimaryButton,
  SecondaryButton,
  SectionHeader,
  TextArea,
} from "@/components/ui";
import { useVeya } from "@/components/veya-provider";
import { guideTopicCards, getAnswerDepthLabel, getCompanionToneLabel } from "@/lib/companion";
import { askStarterPrompts } from "@/lib/constants";
import { askSchema } from "@/lib/schemas";
import { formatRelativeTime } from "@/lib/format";
import { generateGuideResponse, type GuideResponse } from "@/lib/veya-guide";

export default function AskPage() {
  const { hasProfile, state, ageMode, createGuideSession, appendGuideMessage, addSafetyEvent } = useVeya();
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [lastResponse, setLastResponse] = useState<GuideResponse | null>(null);

  const form = useForm<z.input<typeof askSchema>, object, z.output<typeof askSchema>>({
    resolver: zodResolver(askSchema),
    defaultValues: {
      prompt: "",
    },
  });

  const currentMessages = useMemo(() => {
    if (!activeSessionId) return [];
    return state.guideMessages.filter((message) => message.chatSessionId === activeSessionId).reverse();
  }, [activeSessionId, state.guideMessages]);

  if (!hasProfile || !state.profile || !ageMode) {
    return (
      <AppShell hideNav title="Ask Veya" description="Complete onboarding first so the safety engine can adapt to exact age." eyebrow="Ask">
        <Card className="space-y-4">
          <SectionHeader title="No profile yet" subtitle="Ask Veya stays age-aware and private." />
          <PrimaryButton onClick={() => (window.location.href = "/onboarding")}>Go to onboarding</PrimaryButton>
        </Card>
      </AppShell>
    );
  }

  return (
    <AppShell title="Ask Veya" description="Local safety engine first. No live AI call in the MVP." eyebrow="Ask">
      <div className="space-y-4">
        <Card className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="accent">{ageMode.title}</Badge>
            <Badge tone="neutral">Age {state.profile.exactAge}</Badge>
            <Badge tone="neutral">Tone: {getCompanionToneLabel(state.profile.companionTone)}</Badge>
            <Badge tone="neutral">Depth: {getAnswerDepthLabel(state.profile.answerDepth)}</Badge>
            <Badge tone="neutral">Safety first</Badge>
          </div>
          <SectionHeader
            title="Safe local chat"
            subtitle="Ask about body changes, mood, comfort, school, privacy, or how to talk to a trusted adult. Veya adapts to age and your chosen companion profile."
          />
          <div className="flex flex-wrap gap-2">
            {askStarterPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-left text-[0.84rem] leading-5 text-[var(--text)]"
                onClick={() => form.setValue("prompt", prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <SectionHeader
            title="What Veya knows well"
            subtitle="Topic lanes are clearer than generic teen advice. Each lane has a different job and a different kind of support."
          />
          <div className="grid gap-3 md:grid-cols-2">
            {guideTopicCards.map((topic) => (
              <div key={topic.id} className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-[1rem] font-semibold text-[var(--text)]">{topic.label}</div>
                  <Badge tone="neutral">{topic.id}</Badge>
                </div>
                <p className="mt-2 text-[0.86rem] leading-6 text-[var(--muted)]">{topic.helper}</p>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-3">
          {currentMessages.length === 0 ? (
            <Card className="space-y-2">
              <p className="text-[0.93rem] leading-6 text-[var(--muted)]">
                Start a conversation below. Ask Veya will stay private and grounded.
              </p>
            </Card>
          ) : (
            currentMessages.map((message) => (
              <div
                key={message.id}
                className={
                  message.role === "user"
                    ? "ml-8 rounded-[24px] rounded-tr-md bg-[var(--accent-soft)] p-4 text-[var(--text)]"
                    : "mr-8 rounded-[24px] rounded-tl-md border border-[var(--border)] bg-[var(--surface-2)] p-4"
                }
              >
                <div className="flex items-center justify-between gap-3">
                  <Badge tone={message.role === "user" ? "accent" : "neutral"}>
                    {message.role === "user" ? "You" : "Veya"}
                  </Badge>
                  <span className="text-[0.74rem] text-[var(--muted)]">{formatRelativeTime(message.createdAt)}</span>
                </div>
                <p className="mt-2 whitespace-pre-line text-[0.94rem] leading-6">{message.messageText}</p>
              </div>
            ))
          )}
        </div>

        <form
          className="space-y-4"
          onSubmit={form.handleSubmit((values) => {
            const response = generateGuideResponse(values.prompt, state.profile!.exactAge, {
              companionTone: state.profile!.companionTone,
              answerDepth: state.profile!.answerDepth,
              subscriptionPlan: state.profile!.subscriptionPlan,
            });
            setLastResponse(response);

            let sessionId = activeSessionId;
            if (!sessionId) {
              const session = createGuideSession({
                prompt: values.prompt,
                ageAtTime: state.profile!.exactAge,
                modeAtTime: ageMode.id,
                summary: response.summary,
              });
              sessionId = session.id;
              setActiveSessionId(sessionId);
            }

            appendGuideMessage({
              chatSessionId: sessionId!,
              role: "user",
              messageText: values.prompt,
              safetyCategory: "support",
              trustedAdultRecommended: false,
            });

            appendGuideMessage({
              chatSessionId: sessionId!,
              role: "assistant",
              messageText: response.text,
              safetyCategory: response.safetyCategory,
              trustedAdultRecommended: response.trustedAdultRecommended,
            });

            if (response.safetyCategory !== "support" && response.safetyCategory !== "none") {
              addSafetyEvent({
                eventCategory: response.safetyCategory,
                triggerSource: values.prompt,
                actionTaken: response.summary,
                trustedAdultRecommended: response.trustedAdultRecommended,
              });
            }

            form.reset({ prompt: "" });
          })}
        >
          <Card className="space-y-4">
            <SectionHeader title="Ask a question" subtitle="Keep it simple. The response engine handles safety before anything else." />
            <Field label="Prompt">
              <TextArea placeholder="What should I do if..." {...form.register("prompt")} />
            </Field>
            <div className="flex flex-wrap gap-3">
              <PrimaryButton type="submit">Send</PrimaryButton>
              <SecondaryButton
                onClick={() => {
                  setActiveSessionId(null);
                  setLastResponse(null);
                  form.reset({ prompt: "" });
                }}
              >
                New chat
              </SecondaryButton>
            </div>
          </Card>
        </form>

        {lastResponse ? (
          <Card className="space-y-4">
            <SectionHeader
              title={guideTopicCards.find((topic) => topic.id === lastResponse.topic)?.label ?? "Veya response"}
              subtitle={lastResponse.empathy}
            />
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <div className="text-[0.76rem] uppercase tracking-[0.18em] text-[var(--muted)]">Next step</div>
                <p className="mt-2 text-[0.92rem] leading-6 text-[var(--text)]">{lastResponse.nextStep}</p>
              </div>
              <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <div className="text-[0.76rem] uppercase tracking-[0.18em] text-[var(--muted)]">Knowledge points</div>
                <ul className="mt-2 space-y-2">
                  {lastResponse.knowledgePoints.map((point) => (
                    <li key={point} className="text-[0.92rem] leading-6 text-[var(--text)]">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-center">
              <div className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <div className="text-[0.76rem] uppercase tracking-[0.18em] text-[var(--muted)]">Follow-up</div>
                <p className="mt-2 text-[0.92rem] leading-6 text-[var(--text)]">{lastResponse.followUp}</p>
              </div>
              {lastResponse.premiumHint ? (
                <div className="rounded-[20px] border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4">
                  <div className="text-[0.76rem] uppercase tracking-[0.18em] text-[var(--accent)]">Premium value</div>
                  <p className="mt-2 max-w-[28rem] text-[0.88rem] leading-6 text-[var(--text)]">{lastResponse.premiumHint}</p>
                </div>
              ) : null}
            </div>
          </Card>
        ) : null}

        <Card>
          <SectionHeader title="Safety rules in plain language" subtitle="What Veya will never do." />
          <div className="grid gap-3 md:grid-cols-2">
            {[
              "No diagnosis, prescribing, or medication doses.",
              "No dieting advice or pressure around body shape.",
              "No encouragement to hide from safe adults.",
              "No emotional dependence language.",
            ].map((line) => (
              <div key={line} className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4 text-[0.92rem] leading-6 text-[var(--text)]">
                {line}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
