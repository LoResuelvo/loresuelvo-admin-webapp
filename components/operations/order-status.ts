import { translations } from "@/infrastructure/i18n/translations";

/** Spanish label for a work order status code ("paid" → "Pagada"). */
export function orderStatusLabel(status: string): string {
  const orderStatuses: Record<string, string> = translations.operations.order.status;
  const stageStatuses: Record<string, string> = translations.operations.status;
  return orderStatuses[status] ?? stageStatuses[`work_order_${status}`] ?? stageStatuses[status] ?? status;
}
