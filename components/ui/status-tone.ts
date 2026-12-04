/**
 * Shared status scale for the admin: one visual language for every state
 * (neutral, pending, success, danger, info) built on brand tokens.
 */
export type StatusTone = "neutral" | "pending" | "success" | "danger" | "info";

/** Text color for each tone. */
export const statusToneTextClass: Record<StatusTone, string> = {
  neutral: "text-brand-muted",
  pending: "text-brand-tertiary-fg",
  success: "text-brand-secondary-hover",
  danger: "text-red-700",
  info: "text-brand-primary",
};
