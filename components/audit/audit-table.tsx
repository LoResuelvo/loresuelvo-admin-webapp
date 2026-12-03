import type { AuditLogEntry } from "@/domain/audit/audit-log";
import { translations } from "@/infrastructure/i18n/translations";
import { formatAuditDateTime, formatAuditResource } from "./audit-formatters";

export type AuditTableItem = AuditLogEntry;

export interface AuditTableProps {
  entries: readonly AuditTableItem[];
  emptyMessage?: string;
  className?: string;
  onSelectEntry?: (entry: AuditTableItem) => void;
}

function AuditTableEmpty({
  emptyMessage,
  className = "",
}: {
  emptyMessage?: string;
  className?: string;
}) {
  const copy = translations.audit;
  return (
    <div className={`rounded-lg border border-brand-primary/10 bg-white p-12 text-center ${className}`.trim()}>
      <p className="text-sm font-medium text-brand-muted">
        {emptyMessage ?? copy.table.empty}
      </p>
    </div>
  );
}

function AuditTableRow({
  entry,
  onSelectEntry,
}: {
  entry: AuditTableItem;
  onSelectEntry?: (entry: AuditTableItem) => void;
}) {
  const copy = translations.audit;
  const actionLabel = copy.actions[entry.action];
  const resultLabel = copy.results[entry.result];

  const handleKeyDown = onSelectEntry
    ? (e: React.KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelectEntry(entry);
        }
      }
    : undefined;

  return (
    <tr
      onClick={onSelectEntry ? () => onSelectEntry(entry) : undefined}
      onKeyDown={handleKeyDown}
      tabIndex={onSelectEntry ? 0 : undefined}
      className={`transition-colors hover:bg-[#F9F8F6] ${onSelectEntry ? "cursor-pointer focus:bg-[#F9F8F6] focus:outline-hidden" : ""}`}
    >
      <td className="whitespace-nowrap px-4 py-3.5 text-brand-muted">
        {formatAuditDateTime(entry.occurredOn)}
      </td>
      <td className="px-4 py-3.5 font-medium text-brand-primary">
        {entry.operatorName ? (
          <>
            <span className="block">{entry.operatorName}</span>
            <span className="block text-xs font-normal text-brand-muted">{copy.detail.operatorId}: {entry.operatorId}</span>
          </>
        ) : entry.operatorId}
      </td>
      <td className="whitespace-nowrap px-4 py-3.5 text-brand-primary">
        {formatAuditResource(entry.resourceType, entry.resourceId, copy.notAvailable)}
      </td>
      <td className="whitespace-nowrap px-4 py-3.5">
        <span className="inline-flex items-center rounded-md border border-brand-primary/15 bg-brand-neutral px-2 py-0.5 text-xs font-medium text-brand-primary">
          {actionLabel}
        </span>
      </td>
      <td className="whitespace-nowrap px-4 py-3.5 text-brand-primary">
        {resultLabel}
      </td>
      <td className="max-w-md px-4 py-3.5 text-brand-muted break-words">
        {entry.reason || copy.notAvailable}
      </td>
    </tr>
  );
}

export function AuditTable({
  entries,
  emptyMessage,
  className = "",
  onSelectEntry,
}: AuditTableProps) {
  const copy = translations.audit;

  if (entries.length === 0) {
    return <AuditTableEmpty emptyMessage={emptyMessage} className={className} />;
  }

  return (
    <div className={`overflow-x-auto rounded-lg border border-brand-primary/10 bg-white ${className}`.trim()}>
      <table aria-label={copy.table.ariaLabel} className="min-w-full divide-y divide-brand-primary/10 text-left text-sm">
        <thead className="admin-table-heading">
          <tr>
            <th scope="col" className="px-4 py-3.5">{copy.table.date}</th>
            <th scope="col" className="px-4 py-3.5">{copy.table.operator}</th>
            <th scope="col" className="px-4 py-3.5">{copy.table.resource}</th>
            <th scope="col" className="px-4 py-3.5">{copy.table.action}</th>
            <th scope="col" className="px-4 py-3.5">{copy.table.result}</th>
            <th scope="col" className="px-4 py-3.5">{copy.table.reason}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-primary/5">
          {entries.map((entry) => (
            <AuditTableRow
              key={entry.id}
              entry={entry}
              onSelectEntry={onSelectEntry}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
