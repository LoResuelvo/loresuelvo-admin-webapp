"use client";

import { useState } from "react";
import { translations } from "@/infrastructure/i18n/translations";
import { DateInput } from "@/components/ui/date-input";
import type { FunnelSource } from "@/domain/metrics/funnel";
import type { FunnelView } from "./types";

import type { PeriodOption } from "@/domain/metrics/funnel-date-range";
export { computeDateRange, type PeriodOption } from "@/domain/metrics/funnel-date-range";

export interface CategoryOption {
  readonly id: number;
  readonly name: string;
}

export interface FunnelFiltersBarProps {
  availableSources?: readonly FunnelSource[];
  availableViews?: readonly FunnelView[];
  selectedSource?: FunnelSource;
  selectedView?: FunnelView;
  onSourceChange?: (source: FunnelSource) => void;
  onViewChange?: (view: FunnelView) => void;
  selectedPeriod?: PeriodOption;
  onPeriodChange?: (period: PeriodOption) => void;
  selectedCategoryId?: number | "";
  onCategoryChange?: (categoryId: number | "") => void;
  categoryOptions?: readonly CategoryOption[];
  fromDate?: string;
  toDate?: string;
  onFromDateChange?: (date: string) => void;
  onToDateChange?: (date: string) => void;
  onApplyFilters?: () => void;
  className?: string;
}

function FunnelSourceSelect({
  availableViews,
  selectedView,
  onViewChange,
}: {
  availableViews: readonly FunnelView[];
  selectedView: FunnelView;
  onViewChange?: (view: FunnelView) => void;
}) {
  const { source } = translations.metrics;
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="metrics-source-select" className="text-sm font-medium text-brand-primary">
        {source.label}
      </label>
      <select
        id="metrics-source-select"
        data-testid="metrics-source-select"
        aria-label={source.label}
        value={selectedView}
        onChange={(event) => {
          const nextView = availableViews.find((item) => item === event.target.value);
          if (nextView) onViewChange?.(nextView);
        }}
        className="rounded-lg border border-brand-primary/15 bg-white px-3 py-2 text-sm text-brand-primary transition-colors focus:border-brand-secondary focus:outline-hidden focus:ring-1 focus:ring-brand-secondary"
      >
        {availableViews.map((item) => (
          <option key={item} value={item}>{source[item]}</option>
        ))}
      </select>
    </div>
  );
}

const CUSTOM_PERIOD = "custom";

function PeriodFilterSelect({
  selectedPeriod,
  isCustom,
  onPresetChange,
  onCustomSelect,
}: {
  selectedPeriod: PeriodOption;
  isCustom: boolean;
  onPresetChange: (period: PeriodOption) => void;
  onCustomSelect: () => void;
}) {
  const { filters } = translations.metrics;
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="metrics-period-select" className="text-sm font-medium text-brand-primary">
        {filters.period.label}
      </label>
      <select
        id="metrics-period-select"
        data-testid="metrics-period-select"
        aria-label={filters.period.label}
        value={isCustom ? CUSTOM_PERIOD : selectedPeriod}
        onChange={(e) => {
          if (e.target.value === CUSTOM_PERIOD) onCustomSelect();
          else onPresetChange(e.target.value as PeriodOption);
        }}
        className="rounded-lg border border-brand-primary/15 bg-white px-3 py-2 text-sm text-brand-primary transition-colors focus:border-brand-secondary focus:outline-hidden focus:ring-1 focus:ring-brand-secondary"
      >
        <option value="7d">{filters.period.last7Days}</option>
        <option value="30d">{filters.period.last30Days}</option>
        <option value="90d">{filters.period.last90Days}</option>
        <option value={CUSTOM_PERIOD}>{filters.period.custom}</option>
      </select>
    </div>
  );
}

function CategoryFilterSelect({
  selectedCategoryId,
  onCategoryChange,
  categoryOptions,
}: {
  selectedCategoryId?: number | "";
  onCategoryChange?: (categoryId: number | "") => void;
  categoryOptions: readonly CategoryOption[];
}) {
  const { label: categoryLabel, all: allLabel } = translations.metrics.filters.category;
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="metrics-category-select" className="text-sm font-medium text-brand-primary">
        {categoryLabel}
      </label>
      <select
        id="metrics-category-select"
        data-testid="metrics-category-select"
        aria-label={categoryLabel}
        value={selectedCategoryId ?? ""}
        onChange={(e) => onCategoryChange?.(e.target.value ? Number(e.target.value) : "")}
        className="rounded-lg border border-brand-primary/15 bg-white px-3 py-2 text-sm text-brand-primary transition-colors focus:border-brand-secondary focus:outline-hidden focus:ring-1 focus:ring-brand-secondary"
      >
        <option value="">{allLabel}</option>
        {categoryOptions.map((cat) => (
          <option key={cat.id} value={cat.id}>{cat.name}</option>
        ))}
      </select>
    </div>
  );
}

const dateInputClassName =
  "w-32 rounded-lg border border-brand-primary/15 bg-white px-3 py-2 text-sm text-brand-primary transition-colors focus:border-brand-secondary focus:outline-hidden focus:ring-1 focus:ring-brand-secondary";

function DateRangeInputs({
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
}: {
  fromDate?: string;
  toDate?: string;
  onFromDateChange?: (date: string) => void;
  onToDateChange?: (date: string) => void;
}) {
  const copy = translations.metrics.filters.dates;
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-1.5">
        <label htmlFor="metrics-from-date" className="text-sm font-medium text-brand-primary">{copy.from}</label>
        <DateInput
          id="metrics-from-date"
          data-testid="metrics-from-date"
          aria-label={copy.fromAriaLabel}
          placeholder={copy.placeholder}
          value={fromDate ?? ""}
          onValueChange={(date) => onFromDateChange?.(date)}
          className={dateInputClassName}
        />
      </div>
      <div className="flex items-center gap-1.5">
        <label htmlFor="metrics-to-date" className="text-sm font-medium text-brand-primary">{copy.to}</label>
        <DateInput
          id="metrics-to-date"
          data-testid="metrics-to-date"
          aria-label={copy.toAriaLabel}
          placeholder={copy.placeholder}
          value={toDate ?? ""}
          onValueChange={(date) => onToDateChange?.(date)}
          className={dateInputClassName}
        />
      </div>
    </div>
  );
}

function ApplyFiltersButton({ onApply }: { onApply?: () => void }) {
  return (
    <button
      type="button"
      data-testid="metrics-apply-filters"
      onClick={onApply}
      className="rounded-lg bg-brand-secondary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-secondary-hover focus:outline-hidden focus:ring-2 focus:ring-brand-secondary focus:ring-offset-2"
    >
      {translations.metrics.filters.apply}
    </button>
  );
}

export function FunnelFiltersBar({
  availableSources = ["ai"],
  availableViews,
  selectedSource = "ai",
  selectedView,
  onSourceChange,
  onViewChange,
  selectedPeriod = "7d",
  onPeriodChange,
  selectedCategoryId = "",
  onCategoryChange,
  categoryOptions = [],
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
  onApplyFilters,
  className = "",
}: FunnelFiltersBarProps) {
  const [isCustomPeriod, setIsCustomPeriod] = useState(false);
  const views: readonly FunnelView[] = availableViews ?? availableSources;
  const currentView: FunnelView = selectedView ?? selectedSource;
  const handleViewChange = (nextView: FunnelView) => {
    onViewChange?.(nextView);
    if (nextView === "ai" || nextView === "manual") {
      onSourceChange?.(nextView);
    }
  };

  return (
    <div
      data-testid="funnel-filters-bar"
      className={`flex flex-wrap items-center justify-between gap-4 rounded-lg border border-brand-primary/10 bg-white p-4 ${className}`.trim()}
    >
      <div className="flex flex-wrap items-center gap-4">
        <FunnelSourceSelect
          availableViews={views}
          selectedView={currentView}
          onViewChange={handleViewChange}
        />
        <PeriodFilterSelect
          selectedPeriod={selectedPeriod}
          isCustom={isCustomPeriod}
          onPresetChange={(period) => {
            setIsCustomPeriod(false);
            onPeriodChange?.(period);
          }}
          onCustomSelect={() => setIsCustomPeriod(true)}
        />
        <CategoryFilterSelect
          selectedCategoryId={selectedCategoryId}
          onCategoryChange={onCategoryChange}
          categoryOptions={categoryOptions}
        />
        {isCustomPeriod && (
          <DateRangeInputs
            fromDate={fromDate}
            toDate={toDate}
            onFromDateChange={onFromDateChange}
            onToDateChange={onToDateChange}
          />
        )}
      </div>
      <ApplyFiltersButton onApply={onApplyFilters} />
    </div>
  );
}
