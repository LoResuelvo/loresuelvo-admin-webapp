import type {
  ActionResponsible,
  BottleneckType,
  OperationAlert,
  OperationParty,
  OperationStatus,
  OperationSummary,
} from "@/domain/operations/operation-summary";
import { lastActivityOn, sortByUrgency } from "@/domain/operations/operation-summary";
import { operationNextStep, type AlertSeverity } from "@/domain/operations/operation-next-step";
import { ARGENTINA_TIME_ZONE, formatDateTime, formatRelativeTime } from "@/lib/date-format";
import { translations } from "@/infrastructure/i18n/translations";
import { OperationNextStepCell } from "./operation-next-step-cell";
import { OperationStageProgress } from "./operation-stage-progress";
import { EmptyValue } from "@/components/ui/empty-value";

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

const rowHighlight: Record<AlertSeverity, string> = {
  late: "shadow-[inset_3px_0_0_var(--color-brand-tertiary)]",
  blocking: "shadow-[inset_3px_0_0_var(--color-brand-danger)]",
};

export function OperationsTable({ operations, onSelectOperation }: OperationsTableProps) {
  return (
    <div className="admin-table-frame">
      <table aria-label={translations.operations.table.caption} className="w-full min-w-[900px] table-fixed text-left text-sm text-brand-primary">
        <thead className="admin-table-heading">
          <tr>
            <th scope="col" className="w-[15%] px-3 py-3">{translations.operations.table.columns.consumer}</th>
            <th scope="col" className="w-[15%] px-3 py-3">{translations.operations.table.columns.provider}</th>
            <th scope="col" className="w-[12%] px-3 py-3">{translations.operations.table.columns.category}</th>
            <th scope="col" className="w-[17%] px-3 py-3">{translations.operations.table.columns.status}</th>
            <th scope="col" className="w-[24%] px-3 py-3">{translations.operations.table.columns.nextStep}</th>
            <th scope="col" className="w-[13%] px-3 py-3">{translations.operations.table.columns.lastActivity}</th>
            <th scope="col" className="w-8 px-2 py-3"><span className="sr-only">{translations.operations.table.openDetail}</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-divider">
          {sortByUrgency(operations).map((op) => {
            const step = operationNextStep(op);
            const severity = step.kind === "alert" ? step.severity : null;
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
              data-alert={severity ?? undefined}
              className={`group transition-colors hover:bg-brand-row-hover ${severity ? rowHighlight[severity] : ""} ${onSelectOperation ? "cursor-pointer focus:bg-brand-neutral/50 focus:outline-none focus:ring-1 focus:ring-brand-secondary" : ""}`.trim()}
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
                <OperationStageProgress status={op.status} />
              </td>
              <td className="px-3 py-3">
                <OperationNextStepCell step={step} />
              </td>
              <td className="px-3 py-3 text-sm text-brand-muted">
                <time dateTime={lastActivityOn(op)} title={formatDateTime(lastActivityOn(op), { timeZone: ARGENTINA_TIME_ZONE })}>
                  {formatRelativeTime(lastActivityOn(op))}
                </time>
              </td>
              <td className="px-2 py-3 text-brand-primary/30 transition-colors group-hover:text-brand-secondary" aria-hidden="true">
                <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </td>
            </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
