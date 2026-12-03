import type { PaymentBreakdown, PaymentPurpose } from "./types";
import { formatMoney } from "./format";
import { translations } from "@/infrastructure/i18n/translations";

interface PaymentBreakdownTableProps {
  breakdown: PaymentBreakdown;
  purpose: PaymentPurpose;
}

type BreakdownColumn = "deposit" | "balance" | "total";

interface BreakdownRow {
  readonly label: string;
  readonly values: Record<BreakdownColumn, number | null>;
}

/**
 * Booking terms as reported by the API: the client pays the service amount
 * plus the platform fee, and the provider is assigned the service amount.
 * Only the "total" client amount is derived (service total + total fee).
 */
function breakdownRows(breakdown: PaymentBreakdown): BreakdownRow[] {
  const copy = translations.payments.detail.breakdownTable;
  return [
    {
      label: copy.clientPays,
      values: {
        deposit: breakdown.amountDueNowCents,
        balance: breakdown.remainingAmountDueCents,
        total: breakdown.serviceTotalCents + breakdown.platformFeeTotalCents,
      },
    },
    {
      label: copy.platformFee,
      values: {
        deposit: breakdown.platformFeeDueNowCents,
        balance: breakdown.remainingPlatformFeeCents,
        total: breakdown.platformFeeTotalCents,
      },
    },
    {
      label: copy.providerReceives,
      values: {
        deposit: breakdown.depositCents,
        balance: breakdown.remainingServiceBalanceCents,
        total: breakdown.serviceTotalCents,
      },
    },
  ];
}

function SplitBar({ breakdown }: { breakdown: PaymentBreakdown }) {
  const copy = translations.payments.detail.breakdownTable;
  const total = breakdown.serviceTotalCents;
  if (total <= 0) return null;

  const depositShare = Math.min(100, Math.max(0, (breakdown.depositCents / total) * 100));
  const balanceCents = total - breakdown.depositCents;

  return (
    <div>
      <div
        role="img"
        aria-label={`${copy.deposit} ${formatMoney(breakdown.depositCents, breakdown.currency)} · ${copy.balance} ${formatMoney(balanceCents, breakdown.currency)}`}
        className="flex h-2.5 overflow-hidden rounded-full bg-brand-primary/10"
      >
        <span className="h-full bg-brand-tertiary" style={{ width: `${depositShare}%` }} />
        <span className="h-full flex-1 bg-brand-secondary" />
      </div>
      <div aria-hidden="true" className="mt-1.5 flex justify-between text-xs text-brand-muted">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-brand-tertiary" />
          {copy.deposit} · {Math.round(depositShare)}%
        </span>
        <span className="flex items-center gap-1.5">
          {copy.balance} · {100 - Math.round(depositShare)}%
          <span className="size-2 rounded-full bg-brand-secondary" />
        </span>
      </div>
    </div>
  );
}

/** Deposit / balance / total × client pays, fee and provider amount. */
export function PaymentBreakdownTable({ breakdown, purpose }: PaymentBreakdownTableProps) {
  const copy = translations.payments.detail.breakdownTable;
  const currentColumn: BreakdownColumn = purpose === "booking_deposit" ? "deposit" : "balance";
  const columns: { key: BreakdownColumn; label: string }[] = [
    { key: "deposit", label: copy.deposit },
    { key: "balance", label: copy.balance },
    { key: "total", label: copy.total },
  ];

  return (
    <div className="space-y-4">
      <SplitBar breakdown={breakdown} />
      <table className="w-full text-sm">
        <caption className="sr-only">{translations.payments.detail.breakdown}</caption>
        <thead>
          <tr className="border-b border-brand-border text-xs text-brand-muted">
            <td className="py-2" />
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={`py-2 pl-3 text-right font-medium ${column.key === currentColumn ? "text-brand-primary" : ""}`}
              >
                {column.label}
                {column.key === currentColumn && (
                  <span className="ml-1 rounded-sm bg-brand-tertiary-soft px-1 text-[10px] font-semibold text-brand-tertiary-fg">
                    {copy.thisPayment}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-primary/5">
          {breakdownRows(breakdown).map((row) => (
            <tr key={row.label}>
              <th scope="row" className="py-2 text-left text-xs font-medium text-brand-muted">{row.label}</th>
              {columns.map((column) => {
                const value = row.values[column.key];
                return (
                  <td
                    key={column.key}
                    className={`py-2 pl-3 text-right tabular-nums ${column.key === currentColumn ? "font-semibold text-brand-primary" : "text-brand-primary/80"}`}
                  >
                    {value === null ? translations.payments.detail.notReported : formatMoney(value, breakdown.currency)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
