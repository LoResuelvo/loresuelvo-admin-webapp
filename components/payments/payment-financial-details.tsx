import Link from "next/link";
import type { ReactNode } from "react";
import type { PaymentIntentSummary } from "./types";
import { formatMoney } from "./format";
import { PaymentBreakdownTable } from "./payment-breakdown-table";
import { translations } from "@/infrastructure/i18n/translations";
import { ROUTES } from "@/lib/routes";
import { ARGENTINA_TIME_ZONE, formatDateTime } from "@/lib/date-format";

interface PaymentFinancialDetailsProps {
  payment: PaymentIntentSummary;
}

function formatPaymentDate(value: string): string {
  return formatDateTime(value, { timeZone: ARGENTINA_TIME_ZONE });
}

function formatNullableMoney(value: number | null, currency: string): string {
  if (value === null) return translations.payments.detail.notReported;
  return formatMoney(value, currency);
}

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-b border-brand-primary/5 py-2 last:border-b-0 sm:grid-cols-[minmax(11rem,1fr)_minmax(0,1.2fr)] sm:gap-4">
      <dt className="text-xs text-brand-muted">{label}</dt>
      <dd className="min-w-0 break-words text-sm font-medium text-brand-primary">{children}</dd>
    </div>
  );
}

function PaymentFigure({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-brand-muted">{label}</dt>
      <dd className="mt-0.5 text-lg font-semibold tabular-nums text-brand-primary">{value}</dd>
      {note && <dd className="text-[11px] leading-snug text-brand-muted">{note}</dd>}
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h3 className="mb-2 text-sm font-semibold text-brand-primary">{children}</h3>;
}

function ThisPaymentSummary({ payment }: PaymentFinancialDetailsProps) {
  const copy = translations.payments.detail;

  return (
    <section aria-label={copy.financialSummary}>
      <SectionTitle>{copy.financialSummary}</SectionTitle>
      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <PaymentFigure label={copy.clientPaysNow} value={formatMoney(payment.totalAmountCents, payment.currency)} />
        <PaymentFigure label={copy.platformFee} value={formatMoney(payment.platformFeeCents, payment.currency)} />
        <PaymentFigure
          label={copy.sellerAmount}
          value={formatMoney(payment.sellerAmountCents, payment.currency)}
          note={copy.sellerAmountHelp}
        />
      </dl>
    </section>
  );
}

function OtherPaymentData({ payment }: PaymentFinancialDetailsProps) {
  const copy = translations.payments.detail;
  const { breakdown, summary } = payment;

  return (
    <section aria-label={copy.otherData}>
      <SectionTitle>{copy.otherData}</SectionTitle>
      <dl>
        <DetailRow label={copy.approvedAmounts}>
          {summary.approvedAmounts.length === 0 ? (
            copy.noApprovedAmounts
          ) : (
            <ul className="space-y-1">
              {summary.approvedAmounts.map((amount, index) => (
                <li key={`${amount.currency}-${index}`}>
                  {formatMoney(amount.amountCents, amount.currency)}
                </li>
              ))}
            </ul>
          )}
        </DetailRow>
        <DetailRow label={copy.pendingAmount}>
          {summary.pendingAmount
            ? formatMoney(summary.pendingAmount.amountCents, summary.pendingAmount.currency)
            : translations.payments.summary.noPendingAmount}
        </DetailRow>
        <DetailRow label={copy.bookingPaymentDeadline}>
          {formatPaymentDate(breakdown.bookingPaymentDeadline)}
        </DetailRow>
      </dl>
    </section>
  );
}

function PaymentReferences({ payment }: PaymentFinancialDetailsProps) {
  const copy = translations.payments.detail;

  return (
    <section aria-label={copy.references}>
      <SectionTitle>{copy.references}</SectionTitle>
      <dl>
        <DetailRow label={copy.paymentIntentId}>
          <span className="font-mono text-xs">{payment.id}</span>
        </DetailRow>
        <DetailRow label={copy.consumerId}>#{payment.consumerId}</DetailRow>
        <DetailRow label={copy.providerId}>#{payment.providerId}</DetailRow>
        {payment.operationId && (
          <DetailRow label={copy.operationId}>
            <Link
              href={ROUTES.operationDetail(payment.operationId)}
              className="text-brand-secondary underline-offset-2 hover:underline"
            >
              {payment.operationId}
            </Link>
          </DetailRow>
        )}
        <DetailRow label={copy.serviceProposalId}>#{payment.serviceProposalId}</DetailRow>
        <DetailRow label={copy.workOrderId}>
          {payment.workOrderId === null ? copy.noWorkOrder : `#${payment.workOrderId}`}
        </DetailRow>
      </dl>
    </section>
  );
}

function PaymentTransactions({ payment }: PaymentFinancialDetailsProps) {
  const copy = translations.payments.detail;

  return (
    <section aria-label={copy.transactions}>
      <SectionTitle>{copy.transactions}</SectionTitle>
      {payment.transactions.length === 0 ? (
        <p className="text-sm text-brand-muted">{copy.noTransactions}</p>
      ) : (
        <ul className="space-y-3">
          {payment.transactions.map((transaction) => (
            <li key={transaction.id} className="rounded-md bg-brand-neutral/60 p-3">
              <h4 className="mb-1 text-xs font-semibold text-brand-primary">
                {copy.transaction} #{transaction.id}
              </h4>
              <dl>
                <DetailRow label={copy.processor}>{copy.processors[transaction.processor] ?? transaction.processor}</DetailRow>
                <DetailRow label={copy.transactionStatus}>
                  <span className="font-mono text-xs">{transaction.status}</span>
                </DetailRow>
                <DetailRow label={copy.externalPaymentId}>
                  <span className="font-mono text-xs">{transaction.externalPaymentId}</span>
                </DetailRow>
                <DetailRow label={copy.transactionAmount}>
                  {formatMoney(transaction.amountCents, transaction.currency)}
                </DetailRow>
                <DetailRow label={copy.processorFee}>
                  {formatNullableMoney(transaction.processorFeeCents, transaction.currency)}
                </DetailRow>
                <DetailRow label={copy.netSettlement}>
                  {formatNullableMoney(transaction.netSettlementCents, transaction.currency)}
                </DetailRow>
                <DetailRow label={copy.verifiedOn}>
                  {transaction.verifiedOn
                    ? formatPaymentDate(transaction.verifiedOn)
                    : copy.notReported}
                </DetailRow>
              </dl>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function PaymentFinancialDetails({ payment }: PaymentFinancialDetailsProps) {
  const copy = translations.payments.detail;

  return (
    <div className="max-w-2xl space-y-6 text-left whitespace-normal">
      <ThisPaymentSummary payment={payment} />

      <section aria-label={copy.breakdown}>
        <SectionTitle>{copy.breakdown}</SectionTitle>
        <PaymentBreakdownTable breakdown={payment.breakdown} purpose={payment.purpose} />
      </section>

      <OtherPaymentData payment={payment} />
      <PaymentReferences payment={payment} />
      <PaymentTransactions payment={payment} />
    </div>
  );
}
