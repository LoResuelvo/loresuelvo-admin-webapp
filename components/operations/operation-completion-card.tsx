import type {
  CompletionReport,
  ServiceReview,
} from "@/domain/operations/unified-operation-detail";
import { translations } from "@/infrastructure/i18n/translations";
import { EvidencePhotoGallery } from "@/components/ui/evidence-photo-gallery";
import { formatDateTime } from "@/lib/date-format";

export interface OperationCompletionCardProps {
  readonly completionReport?: CompletionReport | null;
  readonly review?: ServiceReview | null;
}

function formatDate(isoString?: string | null): string {
  return isoString ? formatDateTime(isoString) : "";
}

function StarRating({ rating }: { rating: number }) {
  const clampedRating = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <div
      className="flex items-center gap-1"
      aria-label={translations.operations.review.ratingLabel.replace("{rating}", String(clampedRating))}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          aria-hidden="true"
          className={`text-base ${
            star <= clampedRating ? "text-brand-tertiary" : "text-brand-primary/15"
          }`}
        >
          ★
        </span>
      ))}
      <span className="ml-1.5 text-xs font-bold text-brand-primary">
        {clampedRating}/5
      </span>
    </div>
  );
}

function EvidencePhotosGallery({ photos }: { photos: readonly string[] }) {
  const copy = translations.operations.completion;
  if (photos.length === 0) return null;

  return (
    <div className="space-y-2">
      <h4 className="text-xs font-medium text-brand-muted">
        {copy.evidencePhotos} ({photos.length})
      </h4>
      <EvidencePhotoGallery
        photos={photos}
        photoAlt={translations.images.completionPhotoAlt}
      />
    </div>
  );
}

function CompletionReportSection({ report }: { report: CompletionReport }) {
  const copy = translations.operations.completion;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-brand-primary">
          {copy.title}
        </h3>
        {report.completedAt && (
          <span className="text-xs text-brand-muted">
            {copy.completedAt}: {formatDate(report.completedAt)}
          </span>
        )}
      </div>

      {report.notes && (
        <div className="border-l border-brand-border pl-4">
          <h4 className="text-xs font-medium text-brand-muted">
            {copy.notes}
          </h4>
          <p className="mt-1 text-sm leading-relaxed text-brand-primary">{report.notes}</p>
        </div>
      )}

      <EvidencePhotosGallery photos={report.photos} />
    </div>
  );
}

function CustomerReviewSection({ review }: { review: ServiceReview }) {
  const copy = translations.operations.review;

  return (
    <div
      data-testid="operation-review-card"
      aria-label={copy.title}
      className="space-y-3 rounded-lg border border-brand-tertiary/50 bg-brand-tertiary-soft p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-tertiary/40 pb-2.5">
        <h3 className="text-sm font-semibold text-brand-primary">{copy.title}</h3>
        <div className="flex items-center gap-2">
          <StarRating rating={review.rating} />
        </div>
      </div>

      {review.comment && (
        <blockquote className="border-l-2 border-brand-tertiary pl-3 text-sm italic leading-relaxed text-brand-primary">{review.comment}</blockquote>
      )}

      {review.createdAt && (
        <p className="text-right text-xs text-brand-muted">
          {formatDate(review.createdAt)}
        </p>
      )}
    </div>
  );
}

export function OperationCompletionCard({
  completionReport,
  review,
}: OperationCompletionCardProps) {
  if (!completionReport && !review) {
    return null;
  }

  return (
    <section
      data-testid="operation-completion-card"
      aria-label={translations.operations.closure.ariaLabel}
      className="space-y-5 admin-detail-section"
    >
      <header className="border-b border-brand-primary/10 pb-4">
        <h2 className="text-base font-semibold text-brand-primary">
          {translations.operations.closure.title}
        </h2>
      </header>

      {completionReport && <CompletionReportSection report={completionReport} />}

      {review && <CustomerReviewSection review={review} />}
    </section>
  );
}
