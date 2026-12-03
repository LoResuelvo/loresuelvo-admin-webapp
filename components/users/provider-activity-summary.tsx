import Link from "next/link";
import type { ProviderActivitySummary as ProviderActivitySummaryData } from "@/domain/users/provider-diagnostic";
import { translations } from "@/infrastructure/i18n/translations";
import { ROUTES } from "@/lib/routes";
import { ArrowLinkIcon } from "@/components/ui/arrow-link-icon";

export interface ProviderActivitySummaryProps {
  activitySummary?: ProviderActivitySummaryData;
}

const STATUS_STYLES: Record<string, string> = {
  pending: "border-brand-tertiary/60 bg-brand-tertiary-soft text-brand-tertiary-fg",
  accepted: "border-brand-secondary/25 bg-brand-secondary/10 text-brand-secondary-hover",
  rejected: "border-red-200 bg-red-50 text-red-700",
  scheduled: "border-brand-primary/15 bg-brand-neutral text-brand-primary",
  awaiting_payment: "border-brand-tertiary/60 bg-brand-tertiary-soft text-brand-tertiary-fg",
  paid: "border-brand-secondary/25 bg-brand-secondary/10 text-brand-secondary-hover",
  in_progress: "border-brand-primary/15 bg-brand-neutral text-brand-primary",
  completed: "border-brand-secondary/25 bg-brand-secondary/10 text-brand-secondary-hover",
  cancelled: "border-red-200 bg-red-50 text-red-700",
  requested: "border-brand-tertiary/60 bg-brand-tertiary-soft text-brand-tertiary-fg",
  quoted: "border-brand-primary/15 bg-brand-neutral text-brand-primary",
};

function formatOperationDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return new Intl.DateTimeFormat("es-AR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date);
  } catch {
    return dateString;
  }
}

function MetricCard({
  label,
  value,
  secondary,
}: {
  label: string;
  value: string | number;
  secondary?: string;
}) {
  return (
    <div className="flex flex-col justify-between rounded-lg border border-brand-primary/10 bg-white p-5">
      <span className="text-xs font-semibold text-brand-primary/60">
        {label}
      </span>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-2xl font-bold tracking-tight text-brand-primary">
          {value}
        </span>
        {secondary && (
          <span className="text-xs font-medium text-brand-muted">{secondary}</span>
        )}
      </div>
    </div>
  );
}

function OperationListItem({
  op,
  copy,
}: {
  op: ProviderActivitySummaryData["recentOperations"][number];
  copy: typeof translations.users.diagnostic.activity.recentOperations;
}) {
  const statusClass =
    STATUS_STYLES[op.status] ?? "border-brand-border bg-white text-brand-muted";
  const statusLabel =
    (copy.statuses as Record<string, string>)[op.status] ?? op.status;

  return (
    <li className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-brand-primary">
            {op.consumerName ?? `${(copy.types as Record<string, string>)[op.resourceType ?? ""] ?? op.resourceType} #${op.id}`}
          </span>
          {op.categoryName && (
            <span className="inline-flex items-center rounded-md bg-brand-neutral px-2 py-0.5 text-xs font-medium text-brand-muted">
              {op.categoryName}
            </span>
          )}
          <span
            className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${statusClass}`}
          >
            {statusLabel}
          </span>
        </div>
        <p className="mt-1 text-xs text-brand-muted">
          {copy.date}: {formatOperationDate(op.createdAt)}
        </p>
      </div>

      <div className="flex items-center sm:self-center">
        <Link
          href={op.operationsHref ?? ROUTES.operationDetail(op.id)}
          className="group inline-flex items-center gap-1 rounded-sm text-sm font-medium text-brand-secondary hover:text-brand-secondary-hover hover:underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
        >
          {copy.viewDetail}
          <ArrowLinkIcon />
        </Link>
      </div>
    </li>
  );
}

function RecentOperationsList({
  operations,
}: {
  operations: ProviderActivitySummaryData["recentOperations"];
}) {
  const copy = translations.users.diagnostic.activity.recentOperations;

  if (operations.length === 0) {
    return (
      <div className="rounded-lg border border-brand-primary/10 bg-brand-neutral/40 p-6 text-center text-sm text-brand-muted">
        {copy.empty}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-brand-primary/10 bg-white">
      <ul className="divide-y divide-brand-primary/5" aria-label={copy.title}>
        {operations.map((op) => (
          <OperationListItem key={`${op.resourceType ?? "operation"}-${op.id}`} op={op} copy={copy} />
        ))}
      </ul>
    </div>
  );
}

function ActivityMetricsGrid({
  summary,
  copy,
}: {
  summary: ProviderActivitySummaryData;
  copy: typeof translations.users.diagnostic.activity;
}) {
  const {
    totalRequests,
    activeOrders,
    completedOrders,
    averageRating,
    reviewsCount,
  } = summary;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <MetricCard label={copy.metrics.totalRequests} value={totalRequests ?? copy.notAvailable} />
      <MetricCard label={copy.metrics.activeOrders} value={activeOrders ?? copy.notAvailable} />
      <MetricCard label={copy.metrics.completedOrders} value={completedOrders ?? copy.notAvailable} />
      <MetricCard
        label={copy.metrics.averageRating}
        value={averageRating > 0 ? averageRating.toFixed(1) : "—"}
        secondary={
          reviewsCount > 0
            ? `(${reviewsCount} ${copy.metrics.reviewsCount})`
            : undefined
        }
      />
    </div>
  );
}

function EmptyActivitySummary({
  copy,
}: {
  copy: typeof translations.users.diagnostic.activity;
}) {
  return (
    <section
      data-testid="provider-activity-summary"
      aria-labelledby="activity-summary-title"
      className="rounded-lg border border-brand-primary/10 bg-white p-6"
    >
      <h2
        id="activity-summary-title"
        className="text-lg font-semibold tracking-tight text-brand-primary"
      >
        {copy.title}
      </h2>
      <p className="mt-2 text-sm text-brand-muted">{copy.empty}</p>
    </section>
  );
}

export function ProviderActivitySummary({
  activitySummary,
}: ProviderActivitySummaryProps) {
  const copy = translations.users.diagnostic.activity;

  if (!activitySummary) {
    return <EmptyActivitySummary copy={copy} />;
  }

  return (
    <section
      data-testid="provider-activity-summary"
      aria-labelledby="activity-summary-title"
      className="space-y-4"
    >
      <div>
        <h2
          id="activity-summary-title"
          className="text-lg font-semibold tracking-tight text-brand-primary"
        >
          {copy.title}
        </h2>
        <p className="text-sm text-brand-muted">{copy.subtitle}</p>
      </div>

      <ActivityMetricsGrid summary={activitySummary} copy={copy} />

      <div className="space-y-2">
        <h3 className="text-sm font-semibold tracking-tight text-brand-primary">
          {copy.recentOperations.title}
        </h3>
        <RecentOperationsList operations={activitySummary.recentOperations} />
      </div>
    </section>
  );
}
