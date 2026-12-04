import type { PaymentStatus } from "./types";
import { translations } from "@/infrastructure/i18n/translations";
import type { StatusTone } from "@/components/ui/status-tone";
import { StatusText } from "@/components/ui/status-text";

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

/** Started but not yet charged: the state most easily mistaken for a collected payment. */
const AWAITING_CHARGE: ReadonlySet<PaymentStatus> = new Set(["requires_checkout", "checkout_ready", "processing"]);

export function PaymentStatusBadge({
  status,
  className = "",
}: PaymentStatusBadgeProps) {
  const copy = translations.payments;
  const tone = statusTones[status];

  return (
    <div className={`inline-flex flex-col items-start gap-0.5 ${className}`.trim()}>
      <StatusText tone={tone} data-testid="payment-status-badge">
        {copy.statuses[status]}
      </StatusText>
      {AWAITING_CHARGE.has(status) && (
        <span className="text-xs text-brand-muted">
          {copy.checkout.notAccredited}
        </span>
      )}
    </div>
  );
}
