import type { AuditAction } from "@/domain/audit/audit-log";
import { translations } from "@/infrastructure/i18n/translations";
import { DateInput } from "@/components/ui/date-input";

export interface AuditFiltersState {
  action?: AuditAction | "";
  operatorId?: string;
  from?: string;
  to?: string;
}

export interface AuditFiltersBarProps {
  filters: AuditFiltersState;
  onChange: (filters: AuditFiltersState) => void;
  className?: string;
}

const ACTION_OPTIONS: AuditAction[] = ["create", "access", "execute"];

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 text-brand-muted"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
      />
    </svg>
  );
}

function ActionFilterSelect({
  value,
  onChange,
}: {
  value: AuditAction | "";
  onChange: (action: AuditAction | "") => void;
}) {
  const copy = translations.audit;
  return (
    <div className="flex flex-col gap-1.5 sm:w-56">
      <label htmlFor="audit-action-filter" className="sr-only">
        {copy.filters.actionLabel}
      </label>
      <select
        id="audit-action-filter"
        aria-label={copy.filters.actionLabel}
        value={value}
        onChange={(e) => onChange(e.target.value as AuditAction | "")}
        className="h-10 rounded-lg border border-brand-primary/10 bg-white px-3.5 text-sm text-brand-primary focus:border-brand-secondary focus:outline-hidden focus:ring-1 focus:ring-brand-secondary"
      >
        <option value="">{copy.filters.actionAll}</option>
        {ACTION_OPTIONS.map((action) => (
          <option key={action} value={action}>
            {copy.actions[action]}
          </option>
        ))}
      </select>
    </div>
  );
}

function OperatorSearchInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const copy = translations.audit;
  return (
    <div className="relative flex-1">
      <label htmlFor="audit-operator-search" className="sr-only">
        {copy.filters.operatorLabel}
      </label>
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
        <SearchIcon />
      </div>
      <input
        id="audit-operator-search"
        type="number"
        min="1"
        step="1"
        inputMode="numeric"
        aria-label={copy.filters.operatorLabel}
        placeholder={copy.filters.operatorPlaceholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full rounded-lg border border-brand-primary/10 bg-white pl-10 pr-3.5 text-sm text-brand-primary placeholder-brand-muted/70 focus:border-brand-secondary focus:outline-hidden focus:ring-1 focus:ring-brand-secondary"
      />
    </div>
  );
}

function DateRangeFilterInputs({
  from,
  to,
  onFromChange,
  onToChange,
}: {
  from: string;
  to: string;
  onFromChange: (val: string) => void;
  onToChange: (val: string) => void;
}) {
  const copy = translations.audit;
  return (
    <div className="flex items-center gap-2">
      <div className="flex flex-col gap-1">
        <label htmlFor="audit-date-from" className="sr-only">
          {copy.filters.dateFrom}
        </label>
        <DateInput
          id="audit-date-from"
          aria-label={copy.filters.dateFrom}
          placeholder={copy.filters.datePlaceholder}
          value={from}
          onValueChange={onFromChange}
          className="h-10 w-32 rounded-lg border border-brand-primary/10 bg-white px-3 text-sm text-brand-primary focus:border-brand-secondary focus:outline-hidden focus:ring-1 focus:ring-brand-secondary"
        />
      </div>
      <span className="text-xs text-brand-muted">–</span>
      <div className="flex flex-col gap-1">
        <label htmlFor="audit-date-to" className="sr-only">
          {copy.filters.dateTo}
        </label>
        <DateInput
          id="audit-date-to"
          aria-label={copy.filters.dateTo}
          placeholder={copy.filters.datePlaceholder}
          value={to}
          onValueChange={onToChange}
          className="h-10 w-32 rounded-lg border border-brand-primary/10 bg-white px-3 text-sm text-brand-primary focus:border-brand-secondary focus:outline-hidden focus:ring-1 focus:ring-brand-secondary"
        />
      </div>
    </div>
  );
}

export function AuditFiltersBar({
  filters,
  onChange,
  className = "",
}: AuditFiltersBarProps) {
  const copy = translations.audit;
  const update = (patch: Partial<AuditFiltersState>) => onChange({ ...filters, ...patch });
  const handleClear = () => onChange({ action: "", operatorId: "", from: "", to: "" });
  const hasActiveFilters = Boolean(
    filters.action || filters.operatorId || filters.from || filters.to,
  );

  return (
    <div
      role="search"
      aria-label="Filtros de auditoría"
      className={`flex flex-col gap-3 rounded-lg border border-brand-primary/10 bg-white p-4 lg:flex-row lg:items-center lg:justify-between ${className}`.trim()}
    >
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
        <ActionFilterSelect
          value={filters.action ?? ""}
          onChange={(action) => update({ action })}
        />
        <OperatorSearchInput
          value={filters.operatorId ?? ""}
          onChange={(operatorId) => update({ operatorId })}
        />
        <DateRangeFilterInputs
          from={filters.from ?? ""}
          to={filters.to ?? ""}
          onFromChange={(from) => update({ from })}
          onToChange={(to) => update({ to })}
        />
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={handleClear}
          className="self-start text-xs font-medium text-brand-muted hover:text-brand-primary lg:self-center"
        >
          {copy.filters.clear}
        </button>
      )}
    </div>
  );
}
