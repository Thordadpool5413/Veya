"use client";

import { ReactNode } from "react";

import { cx } from "@/lib/cx";

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cx(
        "rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/92 p-5 shadow-[0_24px_48px_-28px_rgba(12,18,28,0.35)] backdrop-blur-xl",
        className
      )}
    >
      {children}
    </section>
  );
}

export function SectionHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="space-y-1.5">
        <h2 className="text-[1.06rem] font-semibold tracking-[-0.02em] text-[var(--text)]">{title}</h2>
        {subtitle ? (
          <p className="max-w-[34rem] text-[0.92rem] leading-6 text-[var(--muted)]">{subtitle}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "accent" | "success" | "warning" | "danger" | "soft";
}) {
  const tones: Record<string, string> = {
    neutral: "border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]",
    accent: "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]",
    success: "border-[rgba(72,196,144,0.3)] bg-[rgba(72,196,144,0.12)] text-[var(--success)]",
    warning: "border-[rgba(231,167,56,0.28)] bg-[rgba(231,167,56,0.12)] text-[var(--warning)]",
    danger: "border-[rgba(232,86,86,0.28)] bg-[rgba(232,86,86,0.12)] text-[var(--danger)]",
    soft: "border-[var(--border)] bg-white/35 text-[var(--text)]",
  };

  return (
    <span
      className={cx(
        "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[0.73rem] font-medium tracking-[0.04em]",
        tones[tone]
      )}
    >
      {children}
    </span>
  );
}

export function PrimaryButton({
  children,
  onClick,
  type = "button",
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cx(
        "inline-flex h-11 items-center justify-center rounded-full px-4 text-[0.92rem] font-semibold text-white transition active:scale-[0.99]",
        "bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] shadow-[0_18px_30px_-18px_var(--accent)]",
        disabled && "cursor-not-allowed opacity-60"
      )}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  onClick,
  type = "button",
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cx(
        "inline-flex h-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-4 text-[0.92rem] font-semibold text-[var(--text)] transition active:scale-[0.99]",
        disabled && "cursor-not-allowed opacity-60"
      )}
    >
      {children}
    </button>
  );
}

export function Field({
  label,
  helper,
  className,
  children,
}: {
  label: string;
  helper?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={cx("space-y-2", className)}>
      <div className="space-y-1">
        <div className="text-[0.93rem] font-semibold text-[var(--text)]">{label}</div>
        {helper ? <p className="text-[0.84rem] leading-5 text-[var(--muted)]">{helper}</p> : null}
      </div>
      {children}
    </label>
  );
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cx(
        "h-11 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] px-4 text-[0.95rem] text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent-border)] focus:ring-2 focus:ring-[var(--accent-soft)]",
        props.className
      )}
    />
  );
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cx(
        "min-h-28 w-full rounded-[20px] border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 text-[0.95rem] leading-6 text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent-border)] focus:ring-2 focus:ring-[var(--accent-soft)]",
        props.className
      )}
    />
  );
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={cx(
        "h-11 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] px-4 text-[0.95rem] text-[var(--text)] outline-none transition focus:border-[var(--accent-border)] focus:ring-2 focus:ring-[var(--accent-soft)]",
        props.className
      )}
    />
  );
}

export function TogglePill({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        "rounded-full border px-3 py-2 text-left text-[0.86rem] transition active:scale-[0.99]",
        active
          ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
          : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)]"
      )}
    >
      {label}
    </button>
  );
}

export function ChoiceGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cx("grid grid-cols-2 gap-2.5 sm:grid-cols-3", className)}>{children}</div>;
}

export function OptionCard({
  title,
  helper,
  active,
  onClick,
}: {
  title: string;
  helper?: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        "rounded-[20px] border p-3 text-left transition active:scale-[0.99]",
        active
          ? "border-[var(--accent-border)] bg-[var(--accent-soft)] shadow-[0_14px_24px_-20px_var(--accent)]"
          : "border-[var(--border)] bg-[var(--surface-2)]"
      )}
    >
      <div className="text-[0.9rem] font-semibold text-[var(--text)]">{title}</div>
      {helper ? <p className="mt-1 text-[0.82rem] leading-5 text-[var(--muted)]">{helper}</p> : null}
    </button>
  );
}

export function StatCard({
  label,
  value,
  helper,
}: {
  label: string;
  value: string;
  helper?: string;
}) {
  return (
    <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
      <div className="text-[0.73rem] font-medium uppercase tracking-[0.18em] text-[var(--muted)]">{label}</div>
      <div className="mt-2 text-[1.45rem] font-semibold tracking-[-0.03em] text-[var(--text)]">{value}</div>
      {helper ? <p className="mt-1 text-[0.8rem] leading-5 text-[var(--muted)]">{helper}</p> : null}
    </div>
  );
}

export function SectionList({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className={cx("space-y-2", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-[0.92rem] leading-6 text-[var(--text)]">
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

