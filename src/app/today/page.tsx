"use client";

import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { AppShell } from "@/components/app-shell";
import {
  Badge,
  Card,
  ChoiceGrid,
  Field,
  OptionCard,
  PrimaryButton,
  SecondaryButton,
  Select,
  SectionHeader,
  StatCard,
  TextArea,
  TextInput,
} from "@/components/ui";
import { useVeya } from "@/components/veya-provider";
import {
  bodyClueOptions,
  cravingOptions,
  flowOptions,
  moodOptions,
  painOptions,
  productFeelOptions,
} from "@/lib/constants";
import { dailyCheckInSchema } from "@/lib/schemas";
import { formatRelativeTime } from "@/lib/format";
import type { BodyClue, Craving, FlowLevel, Mood, PainLevel, ProductFeel } from "@/lib/types";
import { z } from "zod";

export default function TodayPage() {
  const router = useRouter();
  const { ageMode, hasProfile, state, saveDailyCheckIn } = useVeya();

  const form = useForm<z.input<typeof dailyCheckInSchema>, object, z.output<typeof dailyCheckInSchema>>({
    resolver: zodResolver(dailyCheckInSchema),
    defaultValues: {
      mood: "Fine",
      bodyClue: "Nothing big",
      flow: "None",
      painLevel: "None",
      craving: "None",
      comfortItem: "",
      productFeel: "Want to learn",
      journalNote: "",
    },
  });
  const selectedMood = useWatch({ control: form.control, name: "mood" });
  const selectedBodyClue = useWatch({ control: form.control, name: "bodyClue" });
  const selectedCraving = useWatch({ control: form.control, name: "craving" });
  const selectedProductFeel = useWatch({ control: form.control, name: "productFeel" });

  if (!hasProfile) {
    return (
      <AppShell hideNav title="Start with onboarding." description="Set your nickname, age, privacy, and theme before using Today." eyebrow="Today">
        <Card className="space-y-4">
          <SectionHeader
            title="No profile yet"
            subtitle="Veya needs exact age before it can adapt tone and privacy framing."
          />
          <div className="flex flex-wrap gap-3">
            <PrimaryButton onClick={() => router.push("/onboarding")}>Go to onboarding</PrimaryButton>
            <SecondaryButton onClick={() => router.push("/")}>Back to home</SecondaryButton>
          </div>
        </Card>
      </AppShell>
    );
  }

  const submit = form.handleSubmit((values) => {
    saveDailyCheckIn({
      mood: values.mood as Mood,
      bodyClue: values.bodyClue as BodyClue,
      flow: values.flow as FlowLevel,
      painLevel: values.painLevel as PainLevel,
      craving: values.craving as Craving,
      comfortItem: values.comfortItem.trim(),
      productFeel: values.productFeel as ProductFeel,
      journalNote: values.journalNote?.trim() ?? "",
    });
    router.push("/journal?saved=today");
  });

  const recent = state.dailyCheckIns.slice(0, 3);

  return (
    <AppShell
      title={ageMode ? `${ageMode.title} check-in` : "Daily check-in"}
      description={ageMode?.headline ?? "Your private daily check-in."}
      eyebrow="Today"
    >
      <div className="space-y-4">
        <Card>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <Badge tone="accent">Private by default</Badge>
              <h2 className="font-serif text-[1.8rem] leading-tight tracking-[-0.04em]">
                {ageMode?.age && ageMode.age <= 12
                  ? "Keep it simple. What changed today?"
                  : ageMode?.age && ageMode.age <= 15
                    ? "What did your body, mood, or schedule notice today?"
                    : "What deserves a note today?"}
              </h2>
              <p className="max-w-[34rem] text-[0.95rem] leading-6 text-[var(--muted)]">
                Today saves one calm record. If you add a journal note, Veya creates a private journal entry automatically.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <StatCard label="Entries" value={String(state.dailyCheckIns.length)} helper="Daily check-ins saved locally" />
              <StatCard label="Journal" value={String(state.journalEntries.length)} helper="Private notes in your space" />
            </div>
          </div>
        </Card>

        <form className="space-y-4" onSubmit={submit}>
          <Card className="space-y-4">
            <SectionHeader
              title="Check in"
              subtitle="Mood, body clue, flow, pain, craving, comfort item, product feel, and an optional note."
            />

            <div className="space-y-2">
              <div className="text-[0.93rem] font-semibold text-[var(--text)]">Mood</div>
              <ChoiceGrid>
                {moodOptions.map((option) => (
                  <OptionCard
                    key={option}
                    title={option}
                    active={selectedMood === option}
                    onClick={() => form.setValue("mood", option, { shouldValidate: true })}
                  />
                ))}
              </ChoiceGrid>
            </div>

            <div className="space-y-2">
              <div className="text-[0.93rem] font-semibold text-[var(--text)]">Body clue</div>
              <ChoiceGrid>
                {bodyClueOptions.map((option) => (
                  <OptionCard
                    key={option}
                    title={option}
                    active={selectedBodyClue === option}
                    onClick={() => form.setValue("bodyClue", option, { shouldValidate: true })}
                  />
                ))}
              </ChoiceGrid>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Flow" helper="How it looks right now.">
                <Select {...form.register("flow")}>
                  {flowOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </Select>
              </Field>

              <Field label="Pain level" helper="Use the word that fits best.">
                <Select {...form.register("painLevel")}>
                  {painOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>

            <div className="space-y-2">
              <div className="text-[0.93rem] font-semibold text-[var(--text)]">Craving</div>
              <ChoiceGrid className="md:grid-cols-4">
                {cravingOptions.map((option) => (
                  <OptionCard
                    key={option}
                    title={option}
                    active={selectedCraving === option}
                    onClick={() => form.setValue("craving", option, { shouldValidate: true })}
                  />
                ))}
              </ChoiceGrid>
            </div>

            <div className="space-y-2">
              <div className="text-[0.93rem] font-semibold text-[var(--text)]">Product feel</div>
              <ChoiceGrid>
                {productFeelOptions.map((option) => (
                  <OptionCard
                    key={option}
                    title={option}
                    active={selectedProductFeel === option}
                    onClick={() => form.setValue("productFeel", option, { shouldValidate: true })}
                  />
                ))}
              </ChoiceGrid>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Comfort item" helper="Example: warm tea, hoodie, pad, snack, water, or a note to a trusted adult.">
                <TextInput placeholder="What helps today?" {...form.register("comfortItem")} />
              </Field>
              <Field label="Optional journal note" helper="If you write one here, Veya saves a private journal entry too.">
                <TextArea placeholder="Private note..." {...form.register("journalNote")} />
              </Field>
            </div>

            <div className="flex flex-wrap gap-3">
              <PrimaryButton type="submit">Save daily check-in</PrimaryButton>
              <SecondaryButton onClick={() => router.push("/journal")}>Skip to journal</SecondaryButton>
            </div>
          </Card>
        </form>

        <Card>
          <SectionHeader
            title="Recent check-ins"
            subtitle="A tiny pattern view. If pain or bleeding feels serious, open Safety right away."
          />
          <div className="space-y-3">
            {recent.length === 0 ? (
              <p className="text-[0.92rem] leading-6 text-[var(--muted)]">Your recent check-ins will appear here after you save the first one.</p>
            ) : (
              recent.map((entry) => (
                <div key={entry.id} className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="font-medium text-[var(--text)]">{entry.mood}</div>
                      <div className="text-[0.85rem] text-[var(--muted)]">
                        {entry.bodyClue} • {entry.flow} flow • {entry.painLevel}
                      </div>
                    </div>
                    <div className="text-right text-[0.78rem] text-[var(--muted)]">{formatRelativeTime(entry.createdAt)}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
