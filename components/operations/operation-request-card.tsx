import type { RequestDetail } from "@/domain/operations/unified-operation-detail";
import { EvidencePhotoGallery } from "@/components/ui/evidence-photo-gallery";
import { translations } from "@/infrastructure/i18n/translations";

export interface OperationRequestCardProps {
  readonly request: RequestDetail;
}

function AiDiagnosticBanner({
  summary,
  assessmentId,
}: {
  summary?: string | null;
  assessmentId?: string | null;
}) {
  return (
    <div className="rounded-lg border border-brand-secondary/20 bg-brand-secondary/5 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <svg
            aria-hidden="true"
            className="size-5 shrink-0 text-brand-secondary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"
            />
          </svg>
          <span className="text-sm font-semibold text-brand-secondary">
            {translations.operations.request.aiDiagnosis}
          </span>
        </div>
        {assessmentId && (
          <span className="text-xs tabular-nums text-brand-muted">
            {translations.operations.request.assessmentReference(assessmentId)}
          </span>
        )}
      </div>
      {summary && (
        <p className="mt-2 text-sm leading-relaxed text-brand-primary">{summary}</p>
      )}
    </div>
  );
}

function PhotoGallery({ photos }: { photos: readonly string[] }) {
  if (photos.length === 0) return null;

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-medium text-brand-muted">
        {translations.operations.request.photos(photos.length)}
      </h3>
      <EvidencePhotoGallery
        photos={photos}
        photoAlt={translations.images.requestPhotoAlt}
      />
    </div>
  );
}

export function OperationRequestCard({ request }: OperationRequestCardProps) {
  const copy = translations.operations.request;
  const hasAi = Boolean(request.diagnosticSummary || request.sourceAssessmentId);

  return (
    <section
      data-testid="operation-request-card"
      aria-label={copy.title}
      className="space-y-4 admin-detail-section"
    >
      <header className="border-b border-brand-primary/10 pb-4">
        <h2 className="text-base font-semibold text-brand-primary">{copy.title}</h2>
        <p className="mt-0.5 text-xs text-brand-muted">{copy.subtitle}</p>
      </header>

      <figure className="rounded-lg border border-brand-border bg-white p-4">
        <figcaption className="text-xs font-medium text-brand-muted">{copy.clientWrote}</figcaption>
        <h3 className="mt-2 text-base font-semibold text-brand-primary">{request.title}</h3>
        <blockquote className="mt-1 border-l-2 border-brand-secondary/40 pl-3 text-sm leading-relaxed text-brand-primary">
          {request.description}
        </blockquote>
      </figure>

      {hasAi && (
        <AiDiagnosticBanner
          summary={request.diagnosticSummary}
          assessmentId={request.sourceAssessmentId}
        />
      )}

      <PhotoGallery photos={request.photos} />
    </section>
  );
}
