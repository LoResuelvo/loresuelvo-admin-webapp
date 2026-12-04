import Link from "next/link";
import type { PaymentIntentSummary } from "./types";
import { formatMoney } from "./format";
import { PaymentDetailsDialog } from "./payment-details-dialog";
import { PaymentPurposeBadge } from "./payment-purpose-badge";
import { PaymentStatusBadge } from "./payment-status-badge";
import { StatusText } from "@/components/ui/status-text";
import { translations } from "@/infrastructure/i18n/translations";
import { ARGENTINA_TIME_ZONE, formatDateTime } from "@/lib/date-format";
import { ROUTES } from "@/lib/routes";

export interface PaymentsTableProps {
  items: PaymentIntentSummary[];
  className?: string;
}

function formatDate(value: string): string {
  return formatDateTime(value, { timeZone: ARGENTINA_TIME_ZONE });
}

function getAnomalyMessages(payment: PaymentIntentSummary): string[] {
  const copy = translations.payments.anomalies;
  const knownMessages = Object.entries(copy.messages);
  const codes = new Set([...payment.anomalies, ...payment.summary.anomalies]);
  return [...new Set([...codes].map((code) => (
    knownMessages.find(([knownCode]) => knownCode === code)?.[1] ?? copy.unknown
  )))];
}

function PaymentParticipant({
  role,
  name,
  id,
  href,
}: {
  role: string;
  name?: string;
  id: number;
  href: string;
}) {
  return (
    <div className="min-w-0">
      <span className="block text-[11px] font-medium text-brand-muted">{role}</span>
      <Link
        href={href}
        className="block truncate font-medium text-brand-secondary underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
      >
        {name ?? `${role} #${id}`}
      </Link>
    </div>
  );
}

function PaymentAnomalyAlert({ messages }: { messages: string[] }) {
  if (messages.length === 0) return null;

  return (
    <ul role="alert" className="mt-1.5 space-y-1">
      {messages.map((message) => (
        <li key={message}>
          <StatusText tone="pending" size="xs">{message}</StatusText>
        </li>
      ))}
    </ul>
  );
}

export function PaymentsTable({ items, className = "" }: PaymentsTableProps) {
  const { table } = translations.payments;

  return (
    <div className={`admin-table-frame ${className}`.trim()}>
      <table aria-label={table.ariaLabel} className="w-full min-w-[700px] table-fixed text-left text-sm text-brand-primary">
        <thead className="admin-table-heading">
          <tr>
            <th scope="col" className="px-3 py-3">{table.date}</th>
            <th scope="col" className="px-3 py-3">{table.participants}</th>
            <th scope="col" className="px-3 py-3">{table.purpose}</th>
            <th scope="col" className="px-3 py-3 text-right">{table.total}</th>
            <th scope="col" className="px-3 py-3">{table.status}</th>
            <th scope="col" className="px-3 py-3">{table.details}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-divider">
          {items.map((item) => (
            <tr key={item.id} className="transition-colors hover:bg-brand-row-hover">
              <td className="px-3 py-3 text-xs text-brand-muted">
                <time dateTime={item.createdOn}>{formatDate(item.createdOn)}</time>
              </td>
              <td className="space-y-2 px-3 py-3">
                <PaymentParticipant
                  role={table.consumer}
                  name={item.consumerName}
                  id={item.consumerId}
                  href={ROUTES.consumerDetail(item.consumerId)}
                />
                <PaymentParticipant
                  role={table.provider}
                  name={item.providerName}
                  id={item.providerId}
                  href={ROUTES.providerDetail(item.providerId)}
                />
              </td>
              <td className="px-3 py-3">
                <PaymentPurposeBadge purpose={item.purpose} />
              </td>
              <td className="px-3 py-3 text-right font-semibold whitespace-nowrap">
                {formatMoney(item.totalAmountCents, item.currency)}
              </td>
              <td className="px-3 py-3">
                <PaymentStatusBadge status={item.status} />
                <PaymentAnomalyAlert messages={getAnomalyMessages(item)} />
              </td>
              <td className="px-3 py-3 align-top">
                <PaymentDetailsDialog payment={item} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
