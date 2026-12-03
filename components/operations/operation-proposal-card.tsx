import type { ProposalDetail } from "@/domain/operations/unified-operation-detail";
import { Money } from "@/domain/shared/Money";
import { translations } from "@/infrastructure/i18n/translations";
import { formatDateTime } from "@/lib/date-format";

export interface OperationProposalCardProps {
  readonly proposals?: readonly ProposalDetail[];
}

function formatDate(isoString: string): string {
  return isoString ? formatDateTime(isoString) : "";
}

function formatCents(cents: number): string {
  try {
    return Money.format(Money.create(cents, "ARS"));
  } catch {
    return `$ ${(cents / 100).toLocaleString("es-AR")}`;
  }
}

function ProposalCardHeader() {
  const copy = translations.operations.proposal;

  return (
    <header className="border-b border-brand-primary/10 pb-4">
      <h2 className="text-base font-semibold text-brand-primary">{copy.title}</h2>
      <p className="mt-0.5 text-xs text-brand-muted">{copy.subtitle}</p>
    </header>
  );
}

function ProposalCommercialGrid({ proposal }: { proposal: ProposalDetail }) {
  const copy = translations.operations.proposal;
  const depositPercent =
    proposal.amountCents > 0
      ? Math.round((proposal.bookingDepositCents / proposal.amountCents) * 100)
      : 0;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="border-l border-brand-border pl-4">
        <span className="text-xs font-medium text-brand-muted">
          {copy.totalAmount}
        </span>
        <p className="mt-1 text-xl font-bold tracking-tight text-brand-primary">
          {formatCents(proposal.amountCents)}
        </p>
      </div>

      <div className="border-l border-brand-border pl-4">
        <span className="text-xs font-medium text-brand-muted">
          {copy.bookingDeposit}
        </span>
        <div className="mt-1 flex items-baseline gap-2">
          <p className="text-xl font-bold tracking-tight text-brand-primary">
            {formatCents(proposal.bookingDepositCents)}
          </p>
          {depositPercent > 0 && (
            <span className="text-xs font-semibold text-brand-secondary">
              ({depositPercent}% {copy.depositPercentage})
            </span>
          )}
        </div>
      </div>

      <div className="border-l border-brand-border pl-4">
        <span className="text-xs font-medium text-brand-muted">
          {copy.estimatedDuration}
        </span>
        <p className="mt-1 text-base font-semibold text-brand-primary">
          {proposal.estimatedDurationMinutes !== undefined ? `${proposal.estimatedDurationMinutes} ${copy.durationMinutes}` : proposal.estimatedDuration || "—"}
        </p>
      </div>

      <div className="border-l border-brand-border pl-4">
        <span className="text-xs font-medium text-brand-muted">
          {copy.committedDates}
        </span>
        <p className="mt-1 text-base font-semibold text-brand-primary">
          {formatDate(proposal.scheduledFor ?? proposal.createdAt) || "—"}
        </p>
      </div>
    </div>
  );
}

function ProposalDescription({ description }: { description: string }) {
  const copy = translations.operations.proposal;
  return (
    <div className="py-2">
      <h3 className="text-xs font-medium text-brand-muted">
        {copy.description}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-brand-primary">{description}</p>
    </div>
  );
}

export function OperationProposalCard({ proposals = [] }: OperationProposalCardProps) {
  if (proposals.length === 0) {
    return null;
  }

  const activeProposal =
    proposals.find((p) => p.status === "accepted") ?? proposals[proposals.length - 1];

  return (
    <section
      data-testid="operation-proposal-card"
      aria-label={translations.operations.proposal.title}
      className="space-y-4 admin-detail-section"
    >
      <ProposalCardHeader />
      <ProposalCommercialGrid proposal={activeProposal} />
      {activeProposal.description && (
        <ProposalDescription description={activeProposal.description} />
      )}
    </section>
  );
}
