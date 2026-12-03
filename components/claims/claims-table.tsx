import type { Claim, ClaimantType, ClaimStatus, ClaimUrgency } from "@/domain/claims/claim";
import { translations } from "@/infrastructure/i18n/translations";
import { EmptyValue } from "@/components/ui/empty-value";

export type { ClaimantType, ClaimStatus, ClaimUrgency };
export type ClaimItem = Claim;

export interface ClaimsTableProps {
  claims: readonly ClaimItem[];
  onSelectClaim?: (claim: ClaimItem) => void;
  className?: string;
  emptyMessage?: string;
}

const statusStyles: Record<ClaimStatus, string> = {
  open: "border-brand-primary/15 bg-brand-neutral text-brand-primary",
  in_review: "border-brand-tertiary/60 bg-brand-tertiary-soft text-brand-tertiary-fg",
  resolved: "border-brand-secondary/25 bg-brand-secondary/10 text-brand-secondary-hover",
  dismissed: "border-brand-border bg-white text-brand-muted",
};

const urgencyStyles: Record<ClaimUrgency, string> = {
  high: "border-red-200 bg-red-50 text-red-700",
  medium: "border-brand-tertiary/60 bg-brand-tertiary-soft text-brand-tertiary-fg",
  low: "border-brand-border bg-white text-brand-muted",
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

function ClaimStatusBadge({ status }: { status: ClaimStatus }) {
  const copy = translations.claims.status;
  const label = copy[status] ?? status;
  const style = statusStyles[status] ?? "border-brand-border bg-white text-brand-muted";

  return (
    <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${style}`}>
      {label}
    </span>
  );
}

function ClaimUrgencyBadge({ urgency }: { urgency: ClaimUrgency }) {
  const copy = translations.claims.urgency;
  const label = copy[urgency] ?? urgency;
  const style = urgencyStyles[urgency] ?? "border-brand-border bg-white text-brand-muted";

  return (
    <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${style}`}>
      {label}
    </span>
  );
}

function ClaimsTableHeader() {
  const copy = translations.claims.table;
  return (
    <thead className="admin-table-heading">
      <tr>
        <th scope="col" className="px-6 py-4">{copy.date}</th>
        <th scope="col" className="px-6 py-4">{copy.claimant}</th>
        <th scope="col" className="px-6 py-4">{copy.respondent}</th>
        <th scope="col" className="px-6 py-4">{copy.category}</th>
        <th scope="col" className="px-6 py-4">{copy.status}</th>
        <th scope="col" className="px-6 py-4">{copy.urgency}</th>
      </tr>
    </thead>
  );
}

interface ClaimsTableRowProps {
  claim: ClaimItem;
  onSelectClaim?: (claim: ClaimItem) => void;
}

function ClaimsTableRow({ claim, onSelectClaim }: ClaimsTableRowProps) {
  const copy = translations.claims;
  return (
    <tr
      onClick={() => onSelectClaim?.(claim)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelectClaim?.(claim);
        }
      }}
      tabIndex={onSelectClaim ? 0 : undefined}
      className={`transition-colors hover:bg-brand-neutral/30 ${
        onSelectClaim ? "cursor-pointer focus:bg-brand-neutral/50 focus:outline-none focus:ring-1 focus:ring-brand-secondary" : ""
      }`.trim()}
    >
      <td className="px-6 py-4 whitespace-nowrap text-brand-muted font-mono text-xs">
        {formatDate(claim.createdAt)}
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="font-medium text-brand-primary">{claim.claimantName}</div>
        {claim.claimantEmail && claim.claimantEmail !== claim.claimantName && (
          <div className="text-xs text-brand-muted">{claim.claimantEmail}</div>
        )}
        <div className="text-xs text-brand-muted">
          {copy.claimantType[claim.claimantType] ?? claim.claimantType}
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="font-medium text-brand-primary">{claim.respondentName ?? <EmptyValue label={copy.notAvailable} />}</div>
      </td>
      <td className="px-6 py-4 font-medium text-brand-primary whitespace-nowrap">
        {claim.categoryName ?? <EmptyValue label={copy.notAvailable} />}
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <ClaimStatusBadge status={claim.status} />
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        {claim.urgency ? <ClaimUrgencyBadge urgency={claim.urgency} /> : <EmptyValue label={copy.notAvailable} />}
      </td>
    </tr>
  );
}

export function ClaimsTable({
  claims,
  onSelectClaim,
  className = "",
  emptyMessage,
}: ClaimsTableProps) {
  const copy = translations.claims;
  const emptyText = emptyMessage ?? copy.table.empty;

  return (
    <div className={`overflow-x-auto rounded-lg border border-brand-primary/10 bg-white ${className}`.trim()}>
      <table aria-label={copy.table.ariaLabel} className="w-full text-left text-sm text-brand-primary">
        <ClaimsTableHeader />
        <tbody className="divide-y divide-brand-primary/5">
          {claims.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-6 py-8 text-center text-sm text-brand-muted">
                {emptyText}
              </td>
            </tr>
          ) : (
            claims.map((claim) => (
              <ClaimsTableRow
                key={claim.id}
                claim={claim}
                onSelectClaim={onSelectClaim}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
