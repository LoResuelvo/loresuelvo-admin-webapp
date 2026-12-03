import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { translations } from "@/infrastructure/i18n/translations";
import type { ClaimDetails, ClaimantType, ClaimResolution, ClaimStatus, ClaimUrgency } from "@/domain/claims/claim";
import { ClaimEvidenceGallery } from "./claim-evidence-gallery";
import { OperationLinkCard } from "./operation-link-card";

export type ClaimDetailViewModel = ClaimDetails;

export interface ClaimDetailViewProps {
  claim: ClaimDetailViewModel;
  onOpenResolutionModal?: () => void;
  successMessage?: string | null;
  className?: string;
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

function ClaimHeaderActions({
  claim,
  onOpenResolutionModal,
}: {
  claim: ClaimDetailViewModel;
  onOpenResolutionModal?: () => void;
}) {
  const copy = translations.claims;
  const statusLabel = copy.status[claim.status] ?? claim.status;
  const urgencyLabel = claim.urgency ? copy.urgency[claim.urgency] : copy.notAvailable;
  const canResolve = (claim.status === "open" || claim.status === "in_review") && Boolean(onOpenResolutionModal);

  return (
    <div className="flex flex-wrap items-center gap-2">
      {canResolve && (
        <button
          type="button"
          onClick={onOpenResolutionModal}
          data-testid="resolve-claim-button"
          className="inline-flex items-center gap-1.5 rounded-lg bg-brand-secondary px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
        >
          {copy.detail.resolveButton}
        </button>
      )}
      <span
        data-testid="claim-status-badge"
        className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-semibold ${
          statusStyles[claim.status] ?? "border-brand-border bg-white text-brand-muted"
        }`}
      >
        {statusLabel}
      </span>
      <span
        className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-semibold ${
          urgencyStyles[claim.urgency ?? "low"] ?? "border-brand-border bg-white text-brand-muted"
        }`}
      >
        {copy.table.urgency}: {urgencyLabel}
      </span>
    </div>
  );
}

function ClaimHeader({
  claim,
  onOpenResolutionModal,
}: {
  claim: ClaimDetailViewModel;
  onOpenResolutionModal?: () => void;
}) {
  const copy = translations.claims;

  return (
    <div className="space-y-4">
      <div>
        <Link
          href={ROUTES.claims}
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-secondary transition-colors hover:text-brand-secondary-hover"
        >
          <svg
            aria-hidden="true"
            className="size-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
          {copy.detail.backToList}
        </Link>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-brand-primary/10 pb-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-brand-primary">
            {copy.detail.title} — <span className="font-mono text-xl">{claim.id}</span>
          </h1>
          <p className="mt-1 text-sm text-brand-muted">{copy.detail.subtitle}</p>
        </div>

        <ClaimHeaderActions
          claim={claim}
          onOpenResolutionModal={onOpenResolutionModal}
        />
      </div>
    </div>
  );
}

function participantProfileRoute(id?: number, type?: ClaimantType): string | undefined {
  if (!id || !type) return undefined;
  return type === "consumer" ? ROUTES.consumerDetail(id) : ROUTES.providerDetail(id);
}

function ClaimParticipantCard({
  label,
  id,
  type,
  name,
  email,
}: {
  label: string;
  id?: number;
  type?: ClaimantType;
  name?: string;
  email?: string;
}) {
  const copy = translations.claims;
  const displayName = name ?? copy.notAvailable;
  const profileRoute = participantProfileRoute(id, type);

  return (
    <div className="rounded-lg border border-brand-primary/10 bg-brand-neutral/20 p-3.5">
      <span className="text-xs font-medium text-brand-muted">{label}</span>
      {profileRoute ? (
        <Link
          href={profileRoute}
          className="mt-1 block break-words text-sm font-semibold text-brand-secondary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
        >{displayName}</Link>
      ) : (
        <p className="mt-1 break-words text-sm font-semibold text-brand-primary">{displayName}</p>
      )}
      {email && email !== name && <p className="break-words text-xs text-brand-muted">{email}</p>}
      {id && <p className="text-xs text-brand-muted">{`${copy.detail.participantId}: ${id}`}</p>}
      {type && <span className="text-xs text-brand-muted">({copy.claimantType[type] ?? type})</span>}
    </div>
  );
}

function ClaimPartiesCard({ claim }: { claim: ClaimDetailViewModel }) {
  const copy = translations.claims;

  return (
    <div className="rounded-lg border border-brand-primary/10 bg-white p-6">
      <h2 className="text-base font-semibold text-brand-primary">{copy.detail.parties}</h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ClaimParticipantCard
          label={copy.detail.claimant}
          id={claim.claimantId}
          type={claim.claimantType}
          name={claim.claimantName}
          email={claim.claimantEmail}
        />
        <ClaimParticipantCard
          label={copy.detail.respondent}
          id={claim.respondentId}
          type={claim.respondentType}
          name={claim.respondentName}
          email={claim.respondentEmail}
        />
        <div className="rounded-lg border border-brand-primary/10 bg-brand-neutral/20 p-3.5">
          <span className="text-xs font-medium text-brand-muted">{copy.detail.category}</span>
          <p className="mt-1 text-sm font-semibold text-brand-primary">{claim.categoryName ?? copy.notAvailable}</p>
        </div>
        <div className="rounded-lg border border-brand-primary/10 bg-brand-neutral/20 p-3.5">
          <span className="text-xs font-medium text-brand-muted">{copy.detail.createdAt}</span>
          <p className="mt-1 text-sm font-semibold text-brand-primary">{formatDate(claim.createdAt)}</p>
        </div>
      </div>
    </div>
  );
}

function ClaimConflictSection({ claim }: { claim: ClaimDetailViewModel }) {
  const copy = translations.claims.detail;

  return (
    <section
      aria-label={copy.description}
      className="rounded-lg border border-brand-primary/10 bg-white p-6"
    >
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex size-2 rounded-full bg-rose-500" />
          <h2 className="text-base font-semibold text-brand-primary">{(translations.claims.reasons as Record<string, string>)[claim.claimReason] ?? claim.claimReason}</h2>
        </div>
        <div
          data-testid="claim-description"
          className="rounded-lg border border-brand-primary/10 bg-brand-neutral/30 p-4 text-sm leading-relaxed text-brand-primary whitespace-pre-line"
        >
          {claim.description}
        </div>
      </div>
    </section>
  );
}

function ClaimResolutionCard({ resolution }: { resolution: ClaimResolution }) {
  const copy = translations.claims;
  const resCopy = copy.resolution;
  const typeKey = resolution.resolutionType as keyof typeof resCopy.types;
  const typeLabel = resCopy.types[typeKey] ?? resolution.resolutionType;

  return (
    <section
      aria-label={copy.detail.resolutionTitle}
      data-testid="claim-resolution-card"
      className="rounded-lg border border-brand-secondary/25 bg-brand-secondary/5 p-6"
    >
      <h2 className="text-base font-semibold text-brand-primary">{copy.detail.resolutionTitle}</h2>
      <div className="mt-4 space-y-3">
        <div>
          <span className="text-xs font-medium text-brand-muted">{resCopy.typeLabel}</span>
          <p className="text-sm font-semibold text-brand-primary">{typeLabel}</p>
        </div>
        <div>
          <span className="text-xs font-medium text-brand-muted">{resCopy.reasonLabel}</span>
          <p className="mt-1 text-sm text-brand-primary whitespace-pre-line rounded-lg border border-brand-primary/10 bg-white p-3">
            {resolution.reason}
          </p>
        </div>
      </div>
    </section>
  );
}

export function ClaimDetailView({
  claim,
  onOpenResolutionModal,
  successMessage,
  className = "",
}: ClaimDetailViewProps) {
  return (
    <article className={`space-y-6 ${className}`.trim()}>
      <ClaimHeader claim={claim} onOpenResolutionModal={onOpenResolutionModal} />
      {successMessage && (
        <div
          role="status"
          data-testid="claim-resolution-success"
          className="rounded-lg border border-brand-secondary/40 bg-brand-secondary/10 p-4 text-sm font-medium text-brand-secondary-hover"
        >
          {successMessage}
        </div>
      )}
      {claim.resolution && <ClaimResolutionCard resolution={claim.resolution} />}
      <ClaimPartiesCard claim={claim} />
      <ClaimConflictSection claim={claim} />
      <ClaimEvidenceGallery photoUrls={claim.evidencePhotoUrls} />
      <OperationLinkCard operationId={claim.operationId} />
    </article>
  );
}
