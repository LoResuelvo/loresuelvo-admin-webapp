import type { PaymentPurpose } from "./types";
import { translations } from "@/infrastructure/i18n/translations";
import { statusToneBadgeClass, type StatusTone } from "@/components/ui/status-tone";

export interface PaymentPurposeBadgeProps {
  purpose: PaymentPurpose;
  className?: string;
}

const purposeTones: Record<PaymentPurpose, StatusTone> = {
  booking_deposit: "info",
  service_balance: "neutral",
};

export function PaymentPurposeBadge({
  purpose,
  className = "",
}: PaymentPurposeBadgeProps) {
  const label = translations.payments.purposes[purpose];

  return (
    <span
      data-testid="payment-purpose-badge"
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusToneBadgeClass[purposeTones[purpose]]} ${className}`.trim()}
    >
      {label}
    </span>
  );
}
