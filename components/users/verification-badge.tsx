import type { VerificationStatus } from "@/domain/users/provider";
import { translations } from "@/infrastructure/i18n/translations";
import { statusToneBadgeClass, statusToneDotClass, type StatusTone } from "@/components/ui/status-tone";

export interface VerificationBadgeProps {
  status: VerificationStatus;
  className?: string;
}

const statusTones: Record<VerificationStatus, StatusTone> = {
  approved: "success",
  in_review: "pending",
  declined: "danger",
  not_started: "neutral",
  in_progress: "info",
  awaiting_user: "pending",
  resubmitted: "pending",
  abandoned: "neutral",
  expired: "danger",
  kyc_expired: "danger",
  unverified: "neutral",
};

export function VerificationBadge({ status, className = "" }: VerificationBadgeProps) {
  const tone = statusTones[status] ?? statusTones.unverified;
  const labels = translations.users.providers.status;
  const label = labels[status as keyof typeof labels] ?? status;

  return (
    <span
      data-testid="verification-badge"
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusToneBadgeClass[tone]} ${className}`.trim()}
    >
      <span aria-hidden="true" className={`size-1.5 rounded-full ${statusToneDotClass[tone]}`} />
      <span>{label}</span>
    </span>
  );
}
