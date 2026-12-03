import type { OperationStatus } from "@/domain/operations/operation-summary";
import { translations } from "@/infrastructure/i18n/translations";
import {
  statusBadgeBaseClass,
  statusToneBadgeClass,
  statusToneDotClass,
  type StatusTone,
} from "@/components/ui/status-tone";

const operationStatusTones: Record<OperationStatus, StatusTone> = {
  request_pending: "pending",
  request_accepted: "info",
  proposal_pending: "pending",
  proposal_accepted: "info",
  proposal_rejected: "danger",
  work_order_scheduled: "info",
  work_order_awaiting_payment: "pending",
  work_order_paid: "success",
  requested: "pending",
  quoted: "info",
  in_progress: "info",
  completed: "success",
  cancelled: "danger",
};

/** Operation stage pill, colored with the shared status scale. */
export function OperationStatusBadge({ status }: { status: OperationStatus }) {
  const tone = operationStatusTones[status] ?? "neutral";

  return (
    <span data-testid="operation-status-badge" className={`${statusBadgeBaseClass} max-w-full leading-tight ${statusToneBadgeClass[tone]}`}>
      <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${statusToneDotClass[tone]}`} />
      <span>{translations.operations.status[status] ?? translations.operations.unavailable}</span>
    </span>
  );
}
