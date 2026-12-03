/**
 * Shared status scale for badges across the admin: one visual language for
 * every state (neutral, pending, success, danger, info) built on brand tokens.
 */
export type StatusTone = "neutral" | "pending" | "success" | "danger" | "info";

/** Background, text and border classes for a bordered status pill. */
export const statusToneBadgeClass: Record<StatusTone, string> = {
  neutral: "border-brand-border bg-white text-brand-muted",
  pending: "border-brand-tertiary/60 bg-brand-tertiary-soft text-brand-tertiary-fg",
  success: "border-brand-secondary/25 bg-brand-secondary/10 text-brand-secondary-hover",
  danger: "border-red-200 bg-red-50 text-red-700",
  info: "border-brand-primary/15 bg-brand-neutral text-brand-primary",
};

/** Dot color matching each tone. */
export const statusToneDotClass: Record<StatusTone, string> = {
  neutral: "bg-brand-muted/60",
  pending: "bg-brand-tertiary",
  success: "bg-brand-secondary",
  danger: "bg-red-600",
  info: "bg-brand-primary",
};

/** Base layout for a status pill; combine with `statusToneBadgeClass`. */
export const statusBadgeBaseClass =
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium";
