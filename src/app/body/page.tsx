"use client";

import { useMemo } from "react";
import { z } from "zod";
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
  SectionHeader,
  Select,
  SecondaryButton,
  StatCard,
  TextArea,
  TextInput,
} from "@/components/ui";
import { useVeya } from "@/components/veya-provider";
import { bodyEntrySchema } from "@/lib/schemas";
import { flowOptions, painOptions } from "@/lib/constants";
import { formatDate, formatRelativeTime } from "@/lib/format";
import type { FlowLevel, PainLevel } from "@/lib/types";

export default function BodyPage() {
  const { hasProfile, state, saveCycleEntry } = useVeya();

  const form = useForm<z.input<typeof bodyEntrySchema>, object, z.output<typeof bodyEntrySchema>>({
    resolver: zodResolver(bodyEntrySchema),
    defaultValues: {
      startDate: "",
      endDate: "",
      flowLevel: "None",
      symptoms: "",
      painLevel: "None",
      moodConnection: "",
      sleep: "",
      energy: "",
      notes: "",
    },
  });
  const selectedFlow = useWatch({ control: form.control, name: "flowLevel" });

  const latest = state.cycleEntries[0];
  const summary = useMemo(() => {
    if (!state.cycleEntries.length) {
      return "No cycle patterns yet. Start with one entry and Veya will build from there.";
    }

    const recent = state.cycleEntries.slice(0, 3);
    const flows = recent.map((entry) => entry.flowLevel).join(", ");
    return `Recent flow notes: ${flows}. Keep adding dates, symptoms, and mood connections for a cleaner summary.`;
  }, [state.cycleEntries]);

  if (!hasProfile) {
    return (
      <AppShell hideNav title="Body tracking" description="Set up your profile first so exact-age guidance can shape the page." eyebrow="Body">
        <Card className="space-y-4">
          <SectionHeader title="No profile yet" subtitle="Body tracking stays private and age-aware." />
          <PrimaryButton onClick={() => (window.location.href = "/onboarding")}>Go to onboarding</PrimaryButton>
        </Card>
      </AppShell>
    );
  }

  return (
    <AppShell title="Body tracking" description="Track start and end dates, flow, symptoms, pain, mood connection, sleep, and energy." eyebrow="Body">
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Cycle entries" value={String(state.cycleEntries.length)} helper="Saved locally" />
          <StatCard label="Latest flow" value={latest?.flowLevel ?? "None yet"} helper={latest ? formatDate(latest.createdAt) : "Add your first entry"} />
          <StatCard label="Pain note" value={latest?.painLevel ?? "None yet"} helper="Tracked without diagnosis" />
          <StatCard label="Mood link" value={latest?.moodConnection?.slice(0, 12) ?? "Pending"} helper="What your body felt like emotionally" />
        </div>

        <Card>
          <SectionHeader title="Pattern summary" subtitle={summary} />
          {latest ? (
            <div className="flex flex-wrap gap-2">
              <Badge tone="accent">{latest.flowLevel} flow</Badge>
              <Badge tone="neutral">{latest.painLevel} pain</Badge>
              <Badge tone="neutral">{formatRelativeTime(latest.createdAt)}</Badge>
            </div>
          ) : null}
        </Card>

        <form
          className="space-y-4"
          onSubmit={form.handleSubmit((values) => {
            saveCycleEntry({
              startDate: values.startDate,
              endDate: values.endDate,
              flowLevel: values.flowLevel as FlowLevel,
              symptoms: values.symptoms,
              painLevel: values.painLevel as PainLevel,
              moodConnection: values.moodConnection,
              sleep: values.sleep,
              energy: values.energy,
              notes: values.notes,
            });
            form.reset();
          })}
        >
          <Card className="space-y-4">
            <SectionHeader title="New cycle entry" subtitle="Use short, honest notes. This is for your records, not for diagnosis." />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Start date">
                <TextInput type="date" {...form.register("startDate")} />
              </Field>
              <Field label="End date">
                <TextInput type="date" {...form.register("endDate")} />
              </Field>
            </div>

            <div className="space-y-2">
              <div className="text-[0.93rem] font-semibold text-[var(--text)]">Flow level</div>
              <ChoiceGrid>
                {flowOptions.map((option) => (
                  <OptionCard
                    key={option}
                    title={option}
                    active={selectedFlow === option}
                    onClick={() => form.setValue("flowLevel", option, { shouldValidate: true })}
                  />
                ))}
              </ChoiceGrid>
            </div>

            <Field label="Symptoms" helper="Comma-separated notes like cramps, bloating, back pain, or headache.">
              <TextInput placeholder="cramps, bloating, headache" {...form.register("symptoms")} />
            </Field>

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Pain level">
                <Select {...form.register("painLevel")}>
                  {painOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Mood connection">
                <TextInput placeholder="stressed, tired, okay, upset" {...form.register("moodConnection")} />
              </Field>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Sleep">
                <TextInput placeholder="slept well / woke up a lot / low sleep" {...form.register("sleep")} />
              </Field>
              <Field label="Energy">
                <TextInput placeholder="low / medium / good / drained" {...form.register("energy")} />
              </Field>
            </div>

            <Field label="Notes">
              <TextArea placeholder="Anything else you want to remember?" {...form.register("notes")} />
            </Field>

            <div className="flex flex-wrap gap-3">
              <PrimaryButton type="submit">Save body entry</PrimaryButton>
              <SecondaryButton onClick={() => (window.location.href = "/safety")}>Open Safety</SecondaryButton>
            </div>
          </Card>
        </form>

        <Card>
          <SectionHeader
            title="Doctor summary placeholder"
            subtitle="This can become a more formal export later. For now it keeps the useful facts together."
          />
          <div className="grid gap-3 md:grid-cols-2">
            {[
              "Track date, start and end, flow, and pain level.",
              "Bring the words that feel true, not a guessed diagnosis.",
              "Include what helped, what did not help, and what felt different.",
              "Use export later if you want a cleaner care summary.",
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
