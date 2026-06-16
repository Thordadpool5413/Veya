"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { AppShell } from "@/components/app-shell";
import { Badge, Card, ChoiceGrid, Field, OptionCard, PrimaryButton, SecondaryButton, Select, TextInput } from "@/components/ui";
import { useVeya } from "@/components/veya-provider";
import { answerDepthOptions, companionToneOptions, getDefaultAnswerDepth, getDefaultCompanionTone } from "@/lib/companion";
import { themes } from "@/lib/theme";
import { privacyOptions } from "@/lib/constants";
import { onboardingSchema } from "@/lib/schemas";
import { requiresGuardianConsent } from "@/lib/age-mode";
import type { AnswerDepth, CompanionTone, PrivacyPreference, ThemeId } from "@/lib/types";
const ages = Array.from({ length: 9 }, (_, index) => index + 10);

export default function OnboardingPage() {
  const router = useRouter();
  const { hasProfile, state, ageMode, setOnboarding } = useVeya();

  const form = useForm<z.input<typeof onboardingSchema>, object, z.output<typeof onboardingSchema>>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      nickname: state.profile?.nickname ?? "",
      exactAge: state.profile?.exactAge ?? 13,
      privacyPreference: state.profile?.privacyPreference ?? "private",
      companionTone: state.profile?.companionTone ?? getDefaultCompanionTone(state.profile?.exactAge ?? 13),
      answerDepth: state.profile?.answerDepth ?? getDefaultAnswerDepth(state.profile?.exactAge ?? 13),
      guardianName: state.guardianConsent?.guardianName ?? "",
      guardianEmail: state.guardianConsent?.guardianEmail ?? "",
      guardianConsent: state.guardianConsent?.consentStatus === "consented",
      theme: state.profile?.theme ?? "cloud",
    },
  });

  const exactAge = useWatch({ control: form.control, name: "exactAge" });
  const privacyPreference = useWatch({ control: form.control, name: "privacyPreference" });
  const selectedTheme = useWatch({ control: form.control, name: "theme" });
  const selectedCompanionTone = useWatch({ control: form.control, name: "companionTone" });
  const selectedAnswerDepth = useWatch({ control: form.control, name: "answerDepth" });
  const guardianRequired = requiresGuardianConsent(Number(exactAge));

  useEffect(() => {
    if (hasProfile) {
      form.reset({
        nickname: state.profile?.nickname ?? "",
        exactAge: state.profile?.exactAge ?? 13,
        privacyPreference: state.profile?.privacyPreference ?? "private",
        companionTone: state.profile?.companionTone ?? getDefaultCompanionTone(state.profile?.exactAge ?? 13),
        answerDepth: state.profile?.answerDepth ?? getDefaultAnswerDepth(state.profile?.exactAge ?? 13),
        guardianName: state.guardianConsent?.guardianName ?? "",
        guardianEmail: state.guardianConsent?.guardianEmail ?? "",
        guardianConsent: state.guardianConsent?.consentStatus === "consented",
        theme: state.profile?.theme ?? "cloud",
      });
    }
  }, [form, hasProfile, state.guardianConsent, state.profile]);

  return (
    <AppShell hideNav title="Set up your private space." description="Choose a nickname, exact age, privacy preference, and theme. Ages 10 to 12 need guardian consent before full use." eyebrow="Onboarding">
      <div className="space-y-4">
        {hasProfile ? (
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <Badge tone="accent">Current profile exists</Badge>
                <div className="text-[1rem] font-semibold text-[var(--text)]">
                  {state.profile?.nickname} • Age {state.profile?.exactAge} • {ageMode?.title ?? "Age mode"}
                </div>
                <p className="text-[0.9rem] leading-6 text-[var(--muted)]">
                  You can update the setup below, or jump straight to Today.
                </p>
              </div>
              <SecondaryButton onClick={() => router.push("/today")}>Open Today</SecondaryButton>
            </div>
          </Card>
        ) : null}

        <form
          className="space-y-4"
          onSubmit={form.handleSubmit((values) => {
            setOnboarding({
              nickname: values.nickname.trim(),
              exactAge: Number(values.exactAge),
              privacyPreference: values.privacyPreference as PrivacyPreference,
              companionTone: values.companionTone as CompanionTone,
              answerDepth: values.answerDepth as AnswerDepth,
              guardianName: values.guardianName?.trim() || null,
              guardianEmail: values.guardianEmail?.trim() || null,
              guardianConsent: values.guardianConsent,
              theme: values.theme as ThemeId,
            });
            router.push("/today");
          })}
        >
          <Card className="space-y-4">
            <Field label="Nickname" helper="Use a name that feels safe and private.">
              <TextInput placeholder="What should Veya call you?" {...form.register("nickname")} />
              {form.formState.errors.nickname ? (
                <p className="text-[0.82rem] text-[var(--danger)]">{form.formState.errors.nickname.message}</p>
              ) : null}
            </Field>

            <Field label="Exact age" helper="Pick the exact age so Veya can adapt tone, privacy framing, and prompts.">
              <Select {...form.register("exactAge", { valueAsNumber: true })}>
                {ages.map((age) => (
                  <option key={age} value={age}>
                    {age}
                  </option>
                ))}
              </Select>
              {guardianRequired ? (
                <p className="text-[0.82rem] text-[var(--warning)]">
                  Ages 10 to 12 need guardian consent before full account use.
                </p>
              ) : null}
            </Field>

            <div className="space-y-2">
              <div className="text-[0.93rem] font-semibold text-[var(--text)]">Privacy preference</div>
              <ChoiceGrid>
                {privacyOptions.map((option) => (
                  <OptionCard
                    key={option.value}
                    title={option.label}
                    helper={option.helper}
                    active={privacyPreference === option.value}
                    onClick={() => form.setValue("privacyPreference", option.value, { shouldValidate: true })}
                  />
                ))}
              </ChoiceGrid>
            </div>

            <div className="space-y-2">
              <div className="text-[0.93rem] font-semibold text-[var(--text)]">Theme</div>
              <ChoiceGrid className="md:grid-cols-3">
                {themes.map((theme) => (
                  <OptionCard
                    key={theme.id}
                    title={theme.label}
                    helper={theme.subtitle}
                    active={selectedTheme === theme.id}
                    onClick={() => form.setValue("theme", theme.id, { shouldValidate: true })}
                  />
                ))}
              </ChoiceGrid>
            </div>

            <div className="space-y-2">
              <div className="text-[0.93rem] font-semibold text-[var(--text)]">How should Veya sound?</div>
              <ChoiceGrid className="md:grid-cols-2">
                {companionToneOptions.map((option) => (
                  <OptionCard
                    key={option.value}
                    title={option.label}
                    helper={option.helper}
                    active={selectedCompanionTone === option.value}
                    onClick={() => form.setValue("companionTone", option.value, { shouldValidate: true })}
                  />
                ))}
              </ChoiceGrid>
            </div>

            <div className="space-y-2">
              <div className="text-[0.93rem] font-semibold text-[var(--text)]">How much detail?</div>
              <ChoiceGrid>
                {answerDepthOptions.map((option) => (
                  <OptionCard
                    key={option.value}
                    title={option.label}
                    helper={option.helper}
                    active={selectedAnswerDepth === option.value}
                    onClick={() => form.setValue("answerDepth", option.value, { shouldValidate: true })}
                  />
                ))}
              </ChoiceGrid>
            </div>

            {guardianRequired ? (
              <div className="space-y-4 rounded-[24px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                <div className="space-y-1">
                  <div className="text-[0.95rem] font-semibold">Guardian consent</div>
                  <p className="text-[0.86rem] leading-6 text-[var(--muted)]">
                    This stays intentional and limited. Parent access does not unlock the private journal automatically.
                  </p>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  <Field label="Guardian name">
                    <TextInput placeholder="Guardian name" {...form.register("guardianName")} />
                    {form.formState.errors.guardianName ? (
                      <p className="text-[0.82rem] text-[var(--danger)]">{form.formState.errors.guardianName.message}</p>
                    ) : null}
                  </Field>
                  <Field label="Guardian email">
                    <TextInput placeholder="guardian@example.com" {...form.register("guardianEmail")} />
                    {form.formState.errors.guardianEmail ? (
                      <p className="text-[0.82rem] text-[var(--danger)]">{form.formState.errors.guardianEmail.message}</p>
                    ) : null}
                  </Field>
                </div>
                <label className="flex items-start gap-3 rounded-[18px] border border-[var(--border)] bg-[var(--surface)] p-4">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 rounded border-[var(--border)]"
                    {...form.register("guardianConsent")}
                  />
                  <span className="space-y-1">
                    <span className="block text-[0.92rem] font-medium text-[var(--text)]">Guardian consent confirmed</span>
                    <span className="block text-[0.82rem] leading-5 text-[var(--muted)]">
                      Consent is required before full account use for ages 10 to 12.
                    </span>
                  </span>
                </label>
                {form.formState.errors.guardianConsent ? (
                  <p className="text-[0.82rem] text-[var(--danger)]">{form.formState.errors.guardianConsent.message}</p>
                ) : null}
              </div>
            ) : null}
          </Card>

          <div className="flex flex-wrap gap-3">
            <PrimaryButton type="submit">Save setup</PrimaryButton>
            <SecondaryButton onClick={() => router.push("/today")}>Skip to Today</SecondaryButton>
          </div>
        </form>
      </div>
    </AppShell>
  );
}
