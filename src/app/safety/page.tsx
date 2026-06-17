"use client";

import { AppShell } from "@/components/app-shell";
import { Badge, Card, SectionHeader, SectionList } from "@/components/ui";
import { safetyChecklistSections } from "@/lib/constants";

const escalationTopics = [
  "Severe pain",
  "Heavy bleeding",
  "Fainting",
  "Dizziness",
  "Unsafe home",
  "Self harm",
  "Abuse",
  "Medication dosing",
  "Pregnancy concerns",
  "Eating-disorder language",
];

export default function SafetyPage() {
  return (
    <AppShell title="Safety center" description="Boundaries, privacy, and the right next step when something is too serious for a normal chat." eyebrow="Safety">
      <div className="space-y-4">
        <Card className="space-y-3">
          <Badge tone="accent">Safety first</Badge>
          <SectionHeader
            title="This page is the product promise."
            subtitle="It covers consent, privacy, health boundaries, exports, deletion, and review readiness."
          />
        </Card>

        <div className="grid gap-3 md:grid-cols-2">
          {safetyChecklistSections.map((section) => (
            <Card key={section.title} className="space-y-3">
              <div className="text-[0.78rem] uppercase tracking-[0.18em] text-[var(--muted)]">{section.title}</div>
              <SectionList items={section.items} />
            </Card>
          ))}
        </div>

        <Card className="space-y-3">
          <SectionHeader
            title="When Ask Veya escalates"
            subtitle="These topics skip the normal response flow and point toward a trusted adult or medical help."
          />
          <div className="flex flex-wrap gap-2">
            {escalationTopics.map((topic) => (
              <Badge key={topic} tone="warning">
                {topic}
              </Badge>
            ))}
          </div>
        </Card>

        <Card className="space-y-3">
          <SectionHeader
            title="What parents can and cannot see"
            subtitle="Parent access is intentional and limited."
          />
          <div className="grid gap-3 md:grid-cols-2">
            {[
              "Parents manage consent and billing for younger users.",
              "Parents can receive optional summaries if the user chooses.",
              "Private journal entries do not automatically flow to parents.",
              "Safety moments can recommend trusted adult involvement.",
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

