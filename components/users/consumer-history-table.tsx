import Link from "next/link";
import type { ConsumerHistoryItem } from "@/domain/users/consumer-history";
import { translations } from "@/infrastructure/i18n/translations";
import { ROUTES } from "@/lib/routes";
import { ArrowLinkIcon } from "@/components/ui/arrow-link-icon";
import { InitialsAvatar } from "@/components/ui/initials-avatar";

export interface ConsumerHistoryTableProps {
  history: ConsumerHistoryItem[];
}

const STATUS_STYLES: Record<string, string> = {
  scheduled: "border-brand-primary/15 bg-brand-neutral text-brand-primary",
  awaiting_payment: "border-brand-tertiary/60 bg-brand-tertiary-soft text-brand-tertiary-fg",
  paid: "border-brand-secondary/25 bg-brand-secondary/10 text-brand-secondary-hover",
  accepted: "border-brand-primary/15 bg-brand-neutral text-brand-primary",
  rejected: "border-red-200 bg-red-50 text-red-700",
  in_progress: "border-brand-primary/15 bg-brand-neutral text-brand-primary",
  completed: "border-brand-secondary/25 bg-brand-secondary/10 text-brand-secondary-hover",
  cancelled: "border-red-200 bg-red-50 text-red-700",
  pending: "border-brand-tertiary/60 bg-brand-tertiary-soft text-brand-tertiary-fg",
};

function formatDate(isoOrDate: string): string {
  try {
    const parts = isoOrDate.split("T")[0].split("-");
    if (parts.length === 3) {
      const [year, month, day] = parts;
      return `${day}/${month}/${year}`;
    }
    return isoOrDate;
  } catch {
    return isoOrDate;
  }
}

function ConsumerHistoryRow({ item }: { item: ConsumerHistoryItem }) {
  const copy = translations.users.consumerDetail.history;
  const statusClass =
    STATUS_STYLES[item.status] ?? "border-brand-border bg-white text-brand-muted";
  const statusLabel =
    (copy.statuses as Record<string, string>)[item.status] ?? item.status;

  return (
    <tr className="transition-colors hover:bg-brand-neutral/30">
      <td className="px-6 py-4 whitespace-nowrap text-brand-muted">
        {formatDate(item.createdAt)}
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <InitialsAvatar fullName={item.provider.name} photoUrl={item.provider.profilePhotoUrl} size="sm" />
          <span className="font-medium text-brand-primary">{item.provider.name}</span>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusClass}`}
        >
          {statusLabel}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right">
        <Link
          href={ROUTES.operationDetail(item.operationId)}
          className="group inline-flex items-center gap-1 rounded-sm text-sm font-medium text-brand-secondary hover:text-brand-secondary-hover hover:underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
        >
          {copy.viewOperation}
          <ArrowLinkIcon />
        </Link>
      </td>
    </tr>
  );
}

export function ConsumerHistoryTable({ history }: ConsumerHistoryTableProps) {
  const { columns } = translations.users.consumerDetail.history;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-brand-primary">
        <thead className="admin-table-heading">
          <tr>
            <th scope="col" className="px-6 py-4">{columns.date}</th>
            <th scope="col" className="px-6 py-4">{columns.provider}</th>
            <th scope="col" className="px-6 py-4">{columns.status}</th>
            <th scope="col" className="px-6 py-4 text-right">{columns.actions}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-primary/5">
          {history.map((item) => (
            <ConsumerHistoryRow
              key={`${item.resourceType}-${item.resourceId}`}
              item={item}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
