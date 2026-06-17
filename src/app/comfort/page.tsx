"use client";

import { useMemo, useState } from "react";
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
  TextArea,
} from "@/components/ui";
import { useVeya } from "@/components/veya-provider";
import { comfortKitItems, productTypes, talkToMomScripts } from "@/lib/constants";
import { comfortKitSchema } from "@/lib/schemas";
import { formatRelativeTime } from "@/lib/format";
import type { ProductType } from "@/lib/types";

export default function ComfortPage() {
  const { hasProfile, state, saveProductPreference, saveComfortItem, saveConversationScript } = useVeya();
  const [selectedKitItems, setSelectedKitItems] = useState<string[]>([]);
  const [preferredProduct, setPreferredProduct] = useState(productTypes[0]);
  const [kitNotes, setKitNotes] = useState("");

  const form = useForm<z.input<typeof comfortKitSchema>, object, z.output<typeof comfortKitSchema>>({
    resolver: zodResolver(comfortKitSchema),
    defaultValues: {
      productType: productTypes[0],
      comfortRating: 3,
      leakConcern: 3,
      schoolUse: 3,
      nightUse: 3,
      wouldUseAgain: false,
      wantsAdultHelp: false,
      notes: "",
    },
  });
  const selectedProductType = useWatch({ control: form.control, name: "productType" });

  const recentPreferences = useMemo(() => state.productPreferences.slice(0, 4), [state.productPreferences]);
  const recentKitItems = useMemo(() => state.comfortItems.slice(0, 4), [state.comfortItems]);
  const recentScripts = useMemo(() => state.conversationScripts.slice(0, 4), [state.conversationScripts]);

  if (!hasProfile) {
    return (
      <AppShell hideNav title="Comfort tools" description="Set up your profile first so Veya can adapt tone and privacy framing." eyebrow="Comfort">
        <Card className="space-y-4">
          <SectionHeader title="No profile yet" subtitle="Comfort planning works best once exact age is known." />
          <PrimaryButton onClick={() => (window.location.href = "/onboarding")}>Go to onboarding</PrimaryButton>
        </Card>
      </AppShell>
    );
  }

  return (
    <AppShell title="Comfort planner" description="Product explorer, comfort kit builder, and talk-to-Mom helper." eyebrow="Comfort">
      <div className="space-y-4">
        <form
          className="space-y-4"
          onSubmit={form.handleSubmit((values) => {
            saveProductPreference({
              productType: values.productType as ProductType,
              comfortRating: Number(values.comfortRating),
              leakConcern: Number(values.leakConcern),
              schoolUse: Number(values.schoolUse),
              nightUse: Number(values.nightUse),
              wouldUseAgain: values.wouldUseAgain ?? false,
              wantsAdultHelp: values.wantsAdultHelp ?? false,
              notes: values.notes,
            });
            form.reset({
              productType: productTypes[0],
              comfortRating: 3,
              leakConcern: 3,
              schoolUse: 3,
              nightUse: 3,
              wouldUseAgain: false,
              wantsAdultHelp: false,
              notes: "",
            });
          })}
        >
          <Card className="space-y-4">
            <SectionHeader
              title="Product explorer"
              subtitle="Track what feels comfortable, what leaks, and what makes sense for school or night use."
            />

            <div className="space-y-2">
              <div className="text-[0.93rem] font-semibold text-[var(--text)]">Product type</div>
              <ChoiceGrid>
                {productTypes.map((option) => (
                  <OptionCard
                    key={option}
                    title={option}
                    active={selectedProductType === option}
                    onClick={() => form.setValue("productType", option, { shouldValidate: true })}
                  />
                ))}
              </ChoiceGrid>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Comfort rating" helper="1 is a bad fit. 5 is a great fit.">
                <Select {...form.register("comfortRating", { valueAsNumber: true })}>
                  {[1, 2, 3, 4, 5].map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Leak concern">
                <Select {...form.register("leakConcern", { valueAsNumber: true })}>
                  {[1, 2, 3, 4, 5].map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="School use">
                <Select {...form.register("schoolUse", { valueAsNumber: true })}>
                  {[1, 2, 3, 4, 5].map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Night use">
                <Select {...form.register("nightUse", { valueAsNumber: true })}>
                  {[1, 2, 3, 4, 5].map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>

            <label className="flex items-start gap-3 rounded-[18px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <input type="checkbox" className="mt-1 h-4 w-4 rounded border-[var(--border)]" {...form.register("wouldUseAgain")} />
              <span className="space-y-1">
                <span className="block text-[0.92rem] font-medium text-[var(--text)]">Would use again</span>
                <span className="block text-[0.82rem] leading-5 text-[var(--muted)]">A simple yes or no helps future recommendations stay private and practical.</span>
              </span>
            </label>

            <label className="flex items-start gap-3 rounded-[18px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <input type="checkbox" className="mt-1 h-4 w-4 rounded border-[var(--border)]" {...form.register("wantsAdultHelp")} />
              <span className="space-y-1">
                <span className="block text-[0.92rem] font-medium text-[var(--text)]">Wants adult help</span>
                <span className="block text-[0.82rem] leading-5 text-[var(--muted)]">Lets Veya know when a trusted adult would make the next step easier.</span>
              </span>
            </label>

            <Field label="Notes">
              <TextArea placeholder="What felt off, good, or worth remembering?" {...form.register("notes")} />
            </Field>

            <div className="flex flex-wrap gap-3">
              <PrimaryButton type="submit">Save product preference</PrimaryButton>
              <SecondaryButton onClick={() => (window.location.href = "/journal")}>Open Journal</SecondaryButton>
            </div>
          </Card>
        </form>

        <Card className="space-y-4">
          <SectionHeader
            title="Comfort kit builder"
            subtitle="A school pouch, quiet backup plan, and the things that make a hard day easier."
          />
          <Field label="Preferred product">
            <Select value={preferredProduct} onChange={(event) => setPreferredProduct(event.target.value as ProductType)}>
              {productTypes.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </Field>
          <div className="space-y-2">
            <div className="text-[0.93rem] font-semibold text-[var(--text)]">Kit items</div>
            <ChoiceGrid className="md:grid-cols-3">
              {comfortKitItems.map((item) => (
                <OptionCard
                  key={item}
                  title={item}
                  active={selectedKitItems.includes(item)}
                  onClick={() =>
                    setSelectedKitItems((current) =>
                      current.includes(item) ? current.filter((value) => value !== item) : [...current, item]
                    )
                  }
                />
              ))}
            </ChoiceGrid>
          </div>
          <Field label="Kit notes">
            <TextArea
              placeholder="Anything else in the pouch?"
              value={kitNotes}
              onChange={(event) => setKitNotes(event.target.value)}
            />
          </Field>
          <div className="flex flex-wrap gap-3">
            <PrimaryButton
              onClick={() => {
                saveComfortItem({
                  itemName: preferredProduct,
                  itemType: "comfort-kit",
                  helpfulFor: selectedKitItems.join(", "),
                  usedDuringCycle: true,
                  notes: [kitNotes, `Kit items: ${selectedKitItems.join(", ") || "none"}`].filter(Boolean).join(" | "),
                });
                setSelectedKitItems([]);
                setKitNotes("");
              }}
            >
              Save comfort kit
            </PrimaryButton>
          </div>
        </Card>

        <Card className="space-y-4">
          <SectionHeader title="Talk to Mom helper" subtitle="Short scripts that stay respectful, direct, and not childish." />
          <div className="grid gap-3">
            {talkToMomScripts.map((script) => (
              <button
                key={script}
                type="button"
                className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4 text-left text-[0.92rem] leading-6 text-[var(--text)]"
                onClick={() => {
                  saveConversationScript({
                    scriptType: "Talk to Mom",
                    recipientType: "Guardian",
                    generatedText: script,
                    sharedStatus: "private",
                  });
                  if (navigator.clipboard) {
                    navigator.clipboard.writeText(script).catch(() => undefined);
                  }
                }}
              >
                {script}
              </button>
            ))}
          </div>
        </Card>

        <Card>
          <SectionHeader title="Recent comfort history" subtitle="What has helped most recently." />
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-2">
              <div className="text-[0.92rem] font-semibold text-[var(--text)]">Product preferences</div>
              {recentPreferences.length === 0 ? (
                <p className="text-[0.9rem] leading-6 text-[var(--muted)]">Saved product preferences will appear here.</p>
              ) : (
                recentPreferences.map((entry) => (
                  <div key={entry.id} className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="font-medium">{entry.productType}</div>
                      <Badge tone="neutral">{entry.comfortRating}/5 comfort</Badge>
                    </div>
                    <p className="mt-2 text-[0.86rem] leading-6 text-[var(--muted)]">{entry.notes || "No notes yet."}</p>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-2">
              <div className="text-[0.92rem] font-semibold text-[var(--text)]">Kit and scripts</div>
              {recentKitItems.length === 0 && recentScripts.length === 0 ? (
                <p className="text-[0.9rem] leading-6 text-[var(--muted)]">Kit items and talk-to-Mom drafts will show up after you save them.</p>
              ) : (
                <div className="space-y-2">
                  {recentKitItems.map((entry) => (
                    <div key={entry.id} className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                      <div className="font-medium">{entry.itemName}</div>
                      <p className="mt-1 text-[0.86rem] leading-6 text-[var(--muted)]">{entry.helpfulFor || "Useful items only."}</p>
                    </div>
                  ))}
                  {recentScripts.map((entry) => (
                    <div key={entry.id} className="rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
                      <div className="font-medium">Talk to Mom</div>
                      <p className="mt-1 text-[0.86rem] leading-6 text-[var(--muted)]">{entry.generatedText}</p>
                      <div className="mt-2 text-[0.75rem] text-[var(--muted)]">{formatRelativeTime(entry.createdAt)}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
