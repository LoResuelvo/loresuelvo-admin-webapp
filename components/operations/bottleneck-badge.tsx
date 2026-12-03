import type { BottleneckType } from "@/domain/operations/operation-summary";
import { translations } from "@/infrastructure/i18n/translations";
import { statusToneDotClass, type StatusTone } from "@/components/ui/status-tone";

export type { BottleneckType };

export interface BottleneckBadgeProps {
  bottleneck: BottleneckType;
  className?: string;
}

const bottleneckTones: Record<BottleneckType, StatusTone> = {
  request_pending_over_24h: "pending",
  booking_deadline_passed: "pending",
  scheduled_today: "neutral",
  delayed: "danger",
  pending_final_payment: "pending",
  stalled: "danger",
  none: "neutral",
};

const toneText: Record<StatusTone, string> = {
  neutral: "text-brand-muted",
  pending: "text-brand-tertiary-fg",
  success: "text-brand-secondary-hover",
  danger: "text-red-700",
  info: "text-brand-primary",
};

export function BottleneckBadge({ bottleneck, className = "" }: BottleneckBadgeProps) {
  const tone = bottleneckTones[bottleneck] ?? bottleneckTones.none;
  const label = translations.operations.bottleneck[bottleneck] ?? translations.operations.bottleneck.none;

  return (
    <span
      data-testid="bottleneck-badge"
      className={`inline-flex items-center gap-1.5 text-xs font-medium ${toneText[tone]} ${className}`.trim()}
    >
      <span aria-hidden="true" className={`size-1.5 rounded-full ${statusToneDotClass[tone]}`} />
      <span>{label}</span>
    </span>
  );
}
