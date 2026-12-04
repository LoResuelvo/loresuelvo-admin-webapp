import type { ReactNode } from "react";
import { statusToneTextClass, type StatusTone } from "./status-tone";

const iconPaths: Partial<Record<StatusTone, string>> = {
  success: "m4.5 12.75 6 6 9-13.5",
  pending: "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  danger: "M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z",
};

/** Icon alone, for lists where the label sits elsewhere. Renders nothing for tones without an icon. */
export function StatusIcon({ tone }: { tone: StatusTone }) {
  const iconPath = iconPaths[tone];
  if (!iconPath) return <span aria-hidden="true" className="size-3.5 shrink-0" />;
  return (
    <svg aria-hidden="true" className={`size-3.5 shrink-0 ${statusToneTextClass[tone]}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d={iconPath} />
    </svg>
  );
}

export interface StatusTextProps {
  tone: StatusTone;
  children: ReactNode;
  /** `xs` for secondary lines such as row alerts. */
  size?: "sm" | "xs";
  className?: string;
  "data-testid"?: string;
}

/**
 * A state written as colored text. Only states that ask for attention or
 * confirm a result carry an icon, so color is never the only signal.
 */
export function StatusText({ tone, children, size = "sm", className = "", "data-testid": testId }: StatusTextProps) {
  return (
    <span
      data-testid={testId}
      data-tone={tone}
      className={`inline-flex items-center gap-1 font-medium ${size === "xs" ? "text-xs" : "text-sm"} ${statusToneTextClass[tone]} ${className}`.trim()}
    >
      {iconPaths[tone] && <StatusIcon tone={tone} />}
      <span>{children}</span>
    </span>
  );
}
