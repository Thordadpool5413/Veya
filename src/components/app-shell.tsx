"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentType, ReactNode } from "react";
import {
  HeartPulse,
  Home,
  NotebookPen,
  Sparkles,
  UserRound,
  Shield,
  BarChart3,
  MessageCircleMore,
} from "lucide-react";

import { useVeya } from "@/components/veya-provider";
import { Badge } from "@/components/ui";
import { cx } from "@/lib/cx";

const navItems = [
  { href: "/today", label: "Today", icon: Home },
  { href: "/journal", label: "Journal", icon: NotebookPen },
  { href: "/body", label: "Body", icon: HeartPulse },
  { href: "/comfort", label: "Comfort", icon: Sparkles },
  { href: "/ask", label: "Ask", icon: MessageCircleMore },
  { href: "/growth", label: "Growth", icon: BarChart3 },
  { href: "/safety", label: "Safety", icon: Shield },
  { href: "/me", label: "Me", icon: UserRound },
] as const;

function RouteLink({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={cx(
        "flex min-w-0 flex-1 flex-col items-center gap-1 rounded-[18px] px-2 py-2 text-[0.73rem] font-medium transition",
        active ? "bg-[var(--accent-soft)] text-[var(--accent)]" : "text-[var(--muted)]"
      )}
    >
      <Icon className="h-5 w-5" />
      <span className="truncate">{label}</span>
    </Link>
  );
}

export function AppShell({
  title,
  description,
  eyebrow,
  children,
  hideNav = false,
  backHref,
}: {
  title?: string;
  description?: string;
  eyebrow?: string;
  children: ReactNode;
  hideNav?: boolean;
  backHref?: string;
}) {
  const pathname = usePathname();
  const { ageMode, state, dataModeLabel } = useVeya();
  const activeLabel = navItems.find((item) => pathname.startsWith(item.href))?.label ?? "Home";

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text)]">
      <div className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col px-4 pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] sm:px-5">
        <header className="sticky top-0 z-20 -mx-4 mb-4 border-b border-[var(--border)] bg-[color:var(--page-bg)]/88 px-4 py-3 backdrop-blur-xl sm:-mx-5 sm:px-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] shadow-[0_14px_24px_-20px_var(--accent)]">
                  <Sparkles className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="text-[0.95rem] font-semibold tracking-[-0.02em] text-[var(--text)]">Veya</div>
                  <div className="text-[0.78rem] text-[var(--muted)]">Private body, mood, journal, and comfort space</div>
                </div>
              </div>
              {eyebrow ? <div className="text-[0.76rem] uppercase tracking-[0.22em] text-[var(--muted)]">{eyebrow}</div> : null}
              {title ? <h1 className="text-[1.6rem] font-semibold tracking-[-0.04em]">{title}</h1> : null}
              {description ? <p className="max-w-[34rem] text-[0.94rem] leading-6 text-[var(--muted)]">{description}</p> : null}
            </div>
            <div className="flex flex-col items-end gap-2">
              <Badge tone="soft">{activeLabel}</Badge>
              <Badge tone="neutral">{dataModeLabel}</Badge>
              {ageMode ? <Badge tone="accent">{ageMode.title}</Badge> : null}
              {state.profile ? (
                <div className="text-right text-[0.72rem] leading-5 text-[var(--muted)]">
                  <div>{state.profile.nickname}</div>
                  <div>Age {state.profile.exactAge}</div>
                </div>
              ) : null}
            </div>
          </div>
          {backHref ? (
            <div className="mt-3">
              <Link href={backHref} className="text-[0.86rem] font-medium text-[var(--accent)]">
                Back
              </Link>
            </div>
          ) : null}
        </header>

        <main className="flex-1 pb-28">{children}</main>

        {!hideNav ? (
          <nav className="sticky bottom-0 z-20 -mx-4 mt-4 border-t border-[var(--border)] bg-[color:var(--page-bg)]/94 px-3 py-3 backdrop-blur-xl sm:-mx-5">
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
              {navItems.map((item) => {
                const active = pathname.startsWith(item.href);
                return <RouteLink key={item.href} href={item.href} label={item.label} icon={item.icon} active={active} />;
              })}
            </div>
          </nav>
        ) : null}
      </div>
    </div>
  );
}
