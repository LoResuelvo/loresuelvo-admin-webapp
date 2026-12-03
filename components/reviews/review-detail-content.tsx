import Link from "next/link";
import type { ReviewModerationDetail } from "@/domain/reviews/review-moderation";
import { translations } from "@/infrastructure/i18n/translations";
import { ROUTES } from "@/lib/routes";
import { statusBadgeBaseClass, statusToneBadgeClass } from "@/components/ui/status-tone";

interface ReviewDetailContentProps {
  review: ReviewModerationDetail;
}

function formatDate(value: string): string {
  const date = value.slice(0, 10);
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  return match ? `${match[3]}/${match[2]}/${match[1]}` : value;
}

function translateCategory(category: string): string {
  const labels = translations.moderation.infractions;
  const match = Object.entries(labels).find(([key]) => key === category);
  return match?.[1] ?? category;
}

function translateDecision(action: string): string {
  const labels = translations.moderation.decisionActions;
  if (action === "hide") return labels.hide;
  if (action === "unhide") return labels.unhide;
  return action;
}

function translateReportStatus(status: string): string {
  if (status === "pending") return translations.moderation.reportStatuses.pending;
  return status;
}

function RatingStars({ rating }: { rating: number }) {
  const clamped = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span
      className="inline-flex items-center gap-0.5"
      aria-label={translations.moderation.table.ratingLabel.replace("{rating}", String(clamped))}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} aria-hidden="true" className={star <= clamped ? "text-brand-tertiary" : "text-brand-primary/15"}>
          ★
        </span>
      ))}
      <span aria-hidden="true" className="ml-1 text-xs font-semibold text-brand-primary">{clamped}/5</span>
    </span>
  );
}

const profileLinkClassName = "font-semibold text-brand-primary underline-offset-2 hover:text-brand-secondary hover:underline";

function ReviewSummary({ review }: { review: ReviewModerationDetail }) {
  const copy = translations.moderation.modal;
  const item = review.review;
  const visibilityTone = item.visibility === "hidden" ? "danger" : "success";

  return (
    <section aria-label={copy.reviewSummary} className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <dl className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-brand-muted">{copy.consumer}</dt>
            <dd>
              <Link className={profileLinkClassName} href={ROUTES.consumerDetail(item.consumerId)}>
                {item.consumerName ?? item.consumerId}
              </Link>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-brand-muted">{copy.provider}</dt>
            <dd>
              <Link className={profileLinkClassName} href={ROUTES.providerDetail(item.providerId)}>
                {item.providerName ?? item.providerId}
              </Link>
            </dd>
          </div>
        </dl>
        <div className="flex items-center gap-3">
          <RatingStars rating={item.rating} />
          <span className={`${statusBadgeBaseClass} ${statusToneBadgeClass[visibilityTone]}`}>
            <span className="sr-only">{copy.visibility}: </span>
            {translations.moderation.status[item.visibility]}
          </span>
        </div>
      </div>

      <section aria-label={copy.description}>
        <h3 className="sr-only">{copy.description}</h3>
        <blockquote className="whitespace-pre-wrap border-l-2 border-brand-tertiary pl-4 text-base italic leading-relaxed text-brand-primary">
          {review.description}
        </blockquote>
      </section>

      <p className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-brand-muted">
        <span>{copy.reviewId}: {item.id}</span>
        <span>{copy.consumerId}: {item.consumerId}</span>
        <span>{copy.providerId}: {item.providerId}</span>
        <span>
          {copy.operationId}:{" "}
          <Link className="underline-offset-2 hover:text-brand-secondary hover:underline" href={ROUTES.operationDetail(item.operationId)}>
            {item.operationId}
          </Link>
        </span>
      </p>
    </section>
  );
}

function ReviewReport({ review }: { review: ReviewModerationDetail }) {
  const copy = translations.moderation.modal;
  if (!review.report) return null;

  return (
    <section className="mt-5 space-y-1 border-t border-brand-border pt-4" aria-label={copy.report}>
      <h3 className="text-sm font-semibold text-brand-primary">{copy.report}</h3>
      <dl className="space-y-1 text-xs text-brand-muted">
        <div><dt className="inline font-semibold text-brand-primary">{copy.reportId}: </dt><dd className="inline">{review.report.id}</dd></div>
        <div><dt className="inline font-semibold text-brand-primary">{copy.reportCategory}: </dt><dd className="inline">{translateCategory(review.report.category)}</dd></div>
        <div><dt className="inline font-semibold text-brand-primary">{copy.reportStatus}: </dt><dd className="inline">{translateReportStatus(review.report.status)}</dd></div>
        <div><dt className="inline font-semibold text-brand-primary">{copy.reportDate}: </dt><dd className="inline">{formatDate(review.report.createdOn)}</dd></div>
      </dl>
      <p className="pt-1 text-sm text-brand-muted">{review.report.explanation}</p>
    </section>
  );
}

function ReviewDecisionHistory({ review }: { review: ReviewModerationDetail }) {
  const copy = translations.moderation.modal;
  const decisions = review.decisions.items;

  return (
    <section className="mt-4 space-y-2" aria-labelledby="review-moderation-history-title">
      <h3 id="review-moderation-history-title" className="text-sm font-semibold text-brand-primary">{copy.history}</h3>
      {decisions.length === 0 ? (
        <p className="text-xs text-brand-muted">{copy.noHistory}</p>
      ) : (
        <ul aria-label={copy.history} className="space-y-3">
          {decisions.map((decision) => (
            <li key={decision.id} className="rounded-lg border border-brand-primary/10 p-3 text-xs text-brand-muted">
              <p className="font-semibold text-brand-primary">{translateDecision(decision.action)} · {formatDate(decision.createdOn)}</p>
              <p><strong className="text-brand-primary">{copy.operatorId}:</strong> {decision.operatorId}</p>
              {decision.category && (
                <p><strong className="text-brand-primary">{copy.categoryLabel}:</strong> {translateCategory(decision.category)}</p>
              )}
              <p><strong className="text-brand-primary">{copy.reasonLabel}:</strong> {decision.reason}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function ReviewDetailContent({ review }: ReviewDetailContentProps) {
  return (
    <div className="space-y-1">
      <ReviewSummary review={review} />
      <ReviewReport review={review} />
      <ReviewDecisionHistory review={review} />
    </div>
  );
}
