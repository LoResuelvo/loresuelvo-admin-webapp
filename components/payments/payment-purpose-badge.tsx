import type { PaymentPurpose } from "./types";
import { translations } from "@/infrastructure/i18n/translations";

export interface PaymentPurposeBadgeProps {
  purpose: PaymentPurpose;
  className?: string;
}

export function PaymentPurposeBadge({
  purpose,
  className = "",
}: PaymentPurposeBadgeProps) {
  const label = translations.payments.purposes[purpose];

  return (
    <span
      data-testid="payment-purpose-badge"
      className={`text-sm text-brand-primary ${className}`.trim()}
    >
      {label}
    </span>
  );
}
