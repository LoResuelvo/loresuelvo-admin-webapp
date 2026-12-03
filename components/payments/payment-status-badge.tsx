import type { PaymentStatus } from "./types";
import { translations } from "@/infrastructure/i18n/translations";
import {
  statusBadgeBaseClass,
  statusToneBadgeClass,
  statusToneDotClass,
  type StatusTone,
} from "@/components/ui/status-tone";

export interface PaymentStatusBadgeProps {
  status: PaymentStatus;
  className?: string;
}

const statusTones: Record<PaymentStatus, StatusTone> = {
  requires_checkout: "neutral",
  checkout_ready: "info",
  processing: "pending",
  paid: "success",
  rejected: "danger",
  expired: "neutral",
  cancelled: "neutral",
  refunded: "info",
  disputed: "danger",
  payment_mismatch: "danger",
};

export function PaymentStatusBadge({
  status,
  className = "",
}: PaymentStatusBadgeProps) {
  const copy = translations.payments;
  const tone = statusTones[status];

  return (
    <div className={`inline-flex flex-col items-start gap-0.5 ${className}`.trim()}>
      <span
        data-testid="payment-status-badge"
        className={`${statusBadgeBaseClass} ${statusToneBadgeClass[tone]}`}
      >
        <span aria-hidden="true" className={`size-1.5 rounded-full ${statusToneDotClass[tone]}`} />
        <span>{copy.statuses[status]}</span>
      </span>
      {status !== "paid" && (
        <span className="text-[11px] font-normal text-brand-tertiary-fg">
          {copy.checkout.notAccredited}
        </span>
      )}
    </div>
  );
}
