import type { OrderDetail } from "@/domain/operations/unified-operation-detail";
import { translations } from "@/infrastructure/i18n/translations";
import { ARGENTINA_TIME_ZONE, formatLongDateTime } from "@/lib/date-format";
import { orderStatusLabel } from "./order-status";

export interface OperationOrderCardProps {
  readonly order?: OrderDetail | null;
}

function formatScheduledDate(isoString?: string | null): string {
  if (!isoString) return translations.operations.order.notScheduled;
  return formatLongDateTime(isoString, { timeZone: ARGENTINA_TIME_ZONE });
}

export function OperationOrderCard({ order }: OperationOrderCardProps) {
  const copy = translations.operations.order;

  if (!order) {
    return null;
  }

  return (
    <section
      data-testid="operation-order-card"
      aria-label={copy.title}
      className="space-y-4 admin-detail-section"
    >
      <header className="border-b border-brand-primary/10 pb-4">
        <h2 className="text-base font-semibold text-brand-primary">{copy.title}</h2>
        <p className="mt-0.5 text-xs text-brand-muted">{copy.subtitle}</p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="border-l border-brand-border pl-4">
          <span className="text-xs font-medium text-brand-muted">
            {copy.statusLabel}
          </span>
          <p className="mt-1 text-base font-semibold text-brand-primary">
            {orderStatusLabel(order.status)}
          </p>
        </div>

        <div className="border-l border-brand-border pl-4">
          <span className="text-xs font-medium text-brand-muted">
            {copy.scheduledFor}
          </span>
          <p className="mt-1 text-base font-semibold text-brand-primary">
            {formatScheduledDate(order.scheduledFor)}
          </p>
        </div>
      </div>
    </section>
  );
}
