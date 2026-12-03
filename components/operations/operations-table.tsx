import type {
  ActionResponsible,
  BottleneckType,
  OperationAlert,
  OperationParty,
  OperationStatus,
  OperationSummary,
} from "@/domain/operations/operation-summary";
import { resolveNextActionOwner } from "@/domain/operations/operation-summary";
import { translations } from "@/infrastructure/i18n/translations";
import { BottleneckBadge } from "./bottleneck-badge";
import { ResponsibleBadge } from "./responsible-badge";
import { OperationStatusBadge } from "./operation-status-badge";
import { EmptyValue } from "@/components/ui/empty-value";
import { statusToneBadgeClass, type StatusTone } from "@/components/ui/status-tone";

export type {
  ActionResponsible,
  BottleneckType,
  OperationAlert,
  OperationParty,
  OperationStatus,
  OperationSummary,
};

export interface OperationsTableProps {
  operations: readonly OperationSummary[];
  onSelectOperation?: (operation: OperationSummary) => void;
}

const alertTones: Record<OperationAlert, Extract<StatusTone, "pending" | "danger">> = {
  request_pending_over_24h: "pending",
  booking_deadline_passed: "pending",
  delayed: "danger",
  stalled: "danger",
};

const rowHighlight: Record<"pending" | "danger", string> = {
  pending: "shadow-[inset_3px_0_0_var(--color-brand-tertiary)]",
  danger: "shadow-[inset_3px_0_0_var(--color-brand-danger)]",
};

function highestAlertTone(alerts: readonly OperationAlert[] | undefined): "pending" | "danger" | null {
  if (!alerts?.length) return null;
  return alerts.some((alert) => alertTones[alert] === "danger") ? "danger" : "pending";
}

function AlertIcon() {
  return (
    <svg aria-hidden="true" className="size-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
    </svg>
  );
}

function OperationAlertBadges({ alerts }: { alerts: readonly OperationAlert[] }) {
  const labels = translations.operations.alerts;

  return (
    <div className="flex flex-wrap gap-1.5">
      {alerts.map((alert) => (
        <span
          key={alert}
          className={`inline-flex max-w-full items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-semibold ${statusToneBadgeClass[alertTones[alert]]}`}
        >
          <AlertIcon />
          {labels[alert]}
        </span>
      ))}
    </div>
  );
}

export function OperationsTable({ operations, onSelectOperation }: OperationsTableProps) {
  return (
    <div className="admin-table-frame">
      <table aria-label={translations.operations.table.caption} className="w-full min-w-[700px] table-fixed text-left text-sm text-brand-primary">
        <thead className="admin-table-heading">
          <tr>
            <th scope="col" className="px-3 py-3">{translations.operations.table.columns.consumer}</th>
            <th scope="col" className="px-3 py-3">{translations.operations.table.columns.provider}</th>
            <th scope="col" className="px-3 py-3">{translations.operations.table.columns.category}</th>
            <th scope="col" className="px-3 py-3">{translations.operations.table.columns.status}</th>
            <th scope="col" className="px-3 py-3">{translations.operations.table.columns.bottleneck}</th>
            <th scope="col" className="px-3 py-3">{translations.operations.table.columns.responsible}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#e8ebee]">
          {operations.map((op) => {
            const alertTone = highestAlertTone(op.alerts);
            return (
            <tr
              key={op.id}
              onClick={() => onSelectOperation?.(op)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectOperation?.(op);
                }
              }}
              tabIndex={onSelectOperation ? 0 : undefined}
              data-alert={alertTone ?? undefined}
              className={`transition-colors hover:bg-[#f8f9fa] ${alertTone ? rowHighlight[alertTone] : ""} ${onSelectOperation ? "cursor-pointer focus:bg-brand-neutral/50 focus:outline-none focus:ring-1 focus:ring-brand-secondary" : ""}`.trim()}
            >

              <td className="min-w-0 px-3 py-3">
                <div className="truncate font-medium text-brand-primary">
                  {op.consumer.name} {op.consumer.surname}
                </div>
                {op.consumer.email && <div className="truncate text-xs text-brand-muted">{op.consumer.email}</div>}
              </td>
              <td className="min-w-0 px-3 py-3">
                <div className="truncate font-medium text-brand-primary">
                  {op.provider.name} {op.provider.surname}
                </div>
                {op.provider.email && <div className="truncate text-xs text-brand-muted">{op.provider.email}</div>}
              </td>
              <td className="px-3 py-3 font-medium text-brand-primary">
                {op.category?.name ?? <EmptyValue label={translations.operations.unavailable} />}
              </td>
              <td className="px-3 py-3">
                <OperationStatusBadge status={op.status} />
              </td>
              <td className="px-3 py-3">
                {op.alerts?.length ? (
                  <OperationAlertBadges alerts={op.alerts} />
                ) : (
                  <BottleneckBadge bottleneck={op.bottleneck ?? "none"} />
                )}
              </td>
              <td className="px-3 py-3">
                <ResponsibleBadge owner={resolveNextActionOwner(op)} />
              </td>
            </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
