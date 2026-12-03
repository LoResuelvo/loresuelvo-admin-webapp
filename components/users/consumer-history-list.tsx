"use client";

import type {
  ConsumerHistoryItem,
  ConsumerHistoryPagination,
} from "@/domain/users/consumer-history";
import { translations } from "@/infrastructure/i18n/translations";
import { ConsumerHistoryFilters } from "./consumer-history-filters";
import { ConsumerHistoryTable } from "./consumer-history-table";

export interface ConsumerHistoryListProps {
  history: ConsumerHistoryItem[];
  selectedType?: string;
  selectedStatus?: string;
  pagination?: ConsumerHistoryPagination;
  isLoading?: boolean;
  isLoadingMore?: boolean;
  preserveHistoryOnError?: boolean;
  error?: string | null;
  onTypeChange?: (type: string) => void;
  onStatusChange?: (status: string) => void;
  onLoadMore?: () => void;
  onRetry?: () => void;
}

function ConsumerHistoryEmpty() {
  const copy = translations.users.consumerDetail.history;

  return (
    <div
      role="status"
      className="p-12 text-center text-brand-muted"
    >
      <p className="text-base font-medium">{copy.empty}</p>
    </div>
  );
}

function ConsumerHistoryFilteredEmpty() {
  const copy = translations.users.consumerDetail.history;

  return (
    <div
      role="status"
      className="p-12 text-center text-brand-muted"
    >
      <p className="text-base font-medium">{copy.filters.emptyFiltered}</p>
    </div>
  );
}

export function ConsumerHistoryList({
  history,
  selectedType = "all",
  selectedStatus = "all",
  pagination,
  isLoading = false,
  isLoadingMore = false,
  preserveHistoryOnError = false,
  error,
  onTypeChange: onExternalTypeChange,
  onStatusChange: onExternalStatusChange,
  onLoadMore,
  onRetry,
}: ConsumerHistoryListProps) {
  const copy = translations.users.consumerDetail.history;
  const hasActiveFilters = selectedType !== "all" || selectedStatus !== "all";
  const showFilters = Boolean(onExternalTypeChange || onExternalStatusChange) ||
    history.length > 0 || hasActiveFilters;

  return (
    <section
      data-testid="consumer-history-list"
      aria-label={copy.title}
      className="rounded-lg border border-brand-primary/10 bg-white overflow-hidden"
    >
      <header className="flex flex-col gap-4 border-b border-brand-primary/10 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-brand-primary">
            {copy.title}
          </h2>
        </div>
        {showFilters && (
          <ConsumerHistoryFilters
            selectedType={selectedType}
            selectedStatus={selectedStatus}
            onTypeChange={onExternalTypeChange}
            onStatusChange={onExternalStatusChange}
          />
        )}
      </header>

      {error && (
        <div role="alert" className="p-6 text-center text-red-700">
          <p>{error}</p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-3 rounded-lg bg-brand-secondary px-4 py-2 text-sm font-medium text-white"
            >
              {copy.retry}
            </button>
          )}
        </div>
      )}

      {error && !preserveHistoryOnError ? null : isLoading && !isLoadingMore ? (
        <p role="status" aria-busy="true" className="p-6 text-center text-brand-muted">
          {copy.loading}
        </p>
      ) : history.length === 0 ? (
        hasActiveFilters ? <ConsumerHistoryFilteredEmpty /> : <ConsumerHistoryEmpty />
      ) : (
        <ConsumerHistoryTable history={history} />
      )}

      {pagination?.hasMore && !error && (
        <div className="border-t border-brand-primary/10 p-4 text-center">
          {isLoadingMore && (
            <p role="status" aria-busy="true" className="mb-3 text-sm text-brand-muted">
              {copy.loadingMore}
            </p>
          )}
          <button
            type="button"
            onClick={onLoadMore}
            disabled={!onLoadMore || isLoadingMore || isLoading}
            className="rounded-lg border border-brand-secondary/30 px-4 py-2 text-sm font-medium text-brand-secondary disabled:cursor-wait disabled:opacity-60"
          >
            {copy.loadMore}
          </button>
        </div>
      )}
    </section>
  );
}
