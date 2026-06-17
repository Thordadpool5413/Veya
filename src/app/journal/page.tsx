"use client";

import { Suspense, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { AppShell } from "@/components/app-shell";
import {
  Badge,
  Card,
  ChoiceGrid,
  Field,
  OptionCard,
  PrimaryButton,
  SectionHeader,
  SecondaryButton,
  Select,
  TextArea,
  TextInput,
} from "@/components/ui";
import { useVeya } from "@/components/veya-provider";
import { journalEntryTypes, moodOptions } from "@/lib/constants";
import { journalEntrySchema } from "@/lib/schemas";
import { formatRelativeTime } from "@/lib/format";
import type { JournalEntryType, Mood } from "@/lib/types";

export default function JournalPage() {
  return (
    <Suspense fallback={<JournalPageLoading />}>
      <JournalPageContent />
    </Suspense>
  );
}

function JournalPageLoading() {
  return (
    <AppShell hideNav title="Private journal" description="Loading your private journal." eyebrow="Journal">
      <Card className="space-y-4">
        <SectionHeader title="Loading" subtitle="Opening your private notes..." />
      </Card>
    </AppShell>
  );
}

function JournalPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const savedFromToday = searchParams.get("saved") === "today";
  const { hasProfile, state, saveJournalEntry } = useVeya();

  const form = useForm<z.input<typeof journalEntrySchema>, object, z.output<typeof journalEntrySchema>>({
    resolver: zodResolver(journalEntrySchema),
    defaultValues: {
      entryType: "Body note",
      title: "",
      content: "",
      mood: "",
      tags: "",
      sharedWithGuardian: false,
    },
  });
  const selectedEntryType = useWatch({ control: form.control, name: "entryType" });

  const recent = useMemo(() => state.journalEntries.slice(0, 12), [state.journalEntries]);

  if (!hasProfile) {
    return (
      <AppShell hideNav title="Private journal" description="Set up your profile first so the journal can adapt to exact age and privacy settings." eyebrow="Journal">
        <Card className="space-y-4">
          <SectionHeader title="No profile yet" subtitle="The journal stays private by default once the account exists." />
          <PrimaryButton onClick={() => router.push("/onboarding")}>Go to onboarding</PrimaryButton>
        </Card>
      </AppShell>
    );
  }

  return (
    <AppShell title="Private journal" description="Entries are private by default. Sharing later is intentional, not automatic." eyebrow="Journal">
      <div className="space-y-4">
        {savedFromToday ? (
          <Card className="space-y-2">
            <Badge tone="success">Saved from Today</Badge>
            <p className="text-[0.94rem] leading-6 text-[var(--muted)]">
              Your daily check-in note landed here as a private journal entry.
            </p>
          </Card>
        ) : null}

        <form
          className="space-y-4"
          onSubmit={form.handleSubmit((values) => {
            saveJournalEntry({
              entryType: values.entryType as JournalEntryType,
              title: values.title,
              content: values.content,
              mood: (values.mood || "") as Mood | "",
              tags: values.tags ?? "",
              sharedWithGuardian: values.sharedWithGuardian ?? false,
            });
            form.reset({
              entryType: "Body note",
              title: "",
              content: "",
              mood: "",
              tags: "",
              sharedWithGuardian: false,
            });
          })}
        >
          <Card className="space-y-4">
            <SectionHeader title="New entry" subtitle="Add a private note, then decide later if anything should be shared." />

            <div className="space-y-2">
              <div className="text-[0.93rem] font-semibold text-[var(--text)]">Entry type</div>
              <ChoiceGrid className="md:grid-cols-2">
                {journalEntryTypes.map((option) => (
                  <OptionCard
                    key={option}
                    title={option}
                    active={selectedEntryType === option}
                    onClick={() => form.setValue("entryType", option, { shouldValidate: true })}
                  />
                ))}
              </ChoiceGrid>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Title">
                <TextInput placeholder="A short title" {...form.register("title")} />
              </Field>
              <Field label="Mood">
                <Select {...form.register("mood")}>
                  <option value="">No mood tag</option>
                  {moodOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>

            <Field label="Note">
              <TextArea placeholder="What do you want to remember?" {...form.register("content")} />
            </Field>

            <Field label="Tags" helper="Optional comma-separated tags.">
              <TextInput placeholder="school, cramps, friends" {...form.register("tags")} />
            </Field>

            <label className="flex items-start gap-3 rounded-[18px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 rounded border-[var(--border)]"
                {...form.register("sharedWithGuardian")}
              />
              <span className="space-y-1">
                <span className="block text-[0.92rem] font-medium text-[var(--text)]">Mark for sharing later</span>
                <span className="block text-[0.82rem] leading-5 text-[var(--muted)]">
                  This does not share automatically. It only marks the note as share-ready if you choose.
                </span>
              </span>
            </label>

            <div className="flex flex-wrap gap-3">
              <PrimaryButton type="submit">Save journal entry</PrimaryButton>
              <SecondaryButton onClick={() => router.push("/today")}>Back to Today</SecondaryButton>
            </div>
          </Card>
        </form>

        <Card>
          <SectionHeader title="Recent entries" subtitle="Private notes first. Share-ready entries are labeled." />
          <div className="space-y-3">
            {recent.length === 0 ? (
              <p className="text-[0.92rem] leading-6 text-[var(--muted)]">
                Your journal will appear here after you add the first entry.
              </p>
            ) : (
              recent.map((entry) => (
                <article key={entry.id} className="space-y-3 rounded-[22px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="accent">{entry.entryType}</Badge>
                    <Badge tone="neutral">{entry.privateByDefault ? "Private" : "Visible"}</Badge>
                    {entry.sharedWithGuardian ? <Badge tone="warning">Marked to share later</Badge> : null}
                    {entry.mood ? <Badge tone="soft">{entry.mood}</Badge> : null}
                    <span className="ml-auto text-[0.78rem] text-[var(--muted)]">{formatRelativeTime(entry.createdAt)}</span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-[1rem] font-semibold">{entry.title}</h3>
                    <p className="text-[0.92rem] leading-6 text-[var(--muted)]">{entry.content}</p>
                  </div>
                  {entry.tags.length ? (
                    <div className="flex flex-wrap gap-2">
                      {entry.tags.map((tag) => (
                        <Badge key={tag} tone="neutral">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  ) : null}
                </article>
              ))
            )}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
