import type { VerificationStatus } from "@/domain/users/provider";
import { translations } from "@/infrastructure/i18n/translations";
import type { StatusTone } from "@/components/ui/status-tone";
import { StatusText } from "@/components/ui/status-text";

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
    <StatusText tone={tone} data-testid="verification-badge" className={className}>
      {label}
    </StatusText>
  );
}
