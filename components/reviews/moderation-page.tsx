"use client";

import type { ReviewListFilter, ReviewModerationItem } from "@/domain/reviews/review-moderation";
import { translations } from "@/infrastructure/i18n/translations";
import { ReviewModerationTable } from "./review-moderation-table";
import { ReviewStatusTabs } from "./review-status-tabs";
import { ModerateReviewModal } from "./moderate-review-modal";
import { ReviewDetailsModal } from "./review-details-modal";
import { useModerationState } from "./use-moderation-state";
import { ModerationSkeleton } from "./moderation-skeleton";

function ModerationError({
  error,
  isForbidden = false,
  onRetry,
}: {
  error: string;
  isForbidden?: boolean;
  onRetry: () => void;
}) {
  const message = isForbidden
    ? translations.moderation.forbidden
    : error;

  return (
    <div role="alert" className="rounded-lg border border-brand-danger-line bg-brand-danger-soft p-6 text-center text-brand-danger-strong">
      <p className="font-medium">{message}</p>
      {!isForbidden && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center rounded-lg bg-brand-secondary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
        >
          {translations.moderation.retry}
        </button>
      )}
    </div>
  );
}

function ModerationFeedbackBanner({
  message,
  onDismiss,
}: {
  message: string;
  onDismiss: () => void;
}) {
  return (
    <div
      data-testid="moderation-feedback"
      role="status"
      aria-live="polite"
      className="flex items-center justify-between rounded-lg border border-brand-secondary/25 bg-brand-secondary/10 p-4 text-sm font-medium text-brand-secondary-hover"
    >
      <span>{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label={translations.moderation.feedback.dismiss}
        className="rounded-md p-1 text-brand-secondary-hover hover:bg-brand-secondary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-secondary"
      >
        <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}

export interface ModerationPageProps {
  initialReviews?: ReviewModerationItem[];
  initialStatus?: ReviewListFilter;
}

export function ModerationPage(props: ModerationPageProps = {}) {
  const copy = translations.moderation;
  const state = useModerationState(props);
  const selectedReview = state.selectedReview;
  const retryReviewDetails = selectedReview
    ? () => state.openReviewDetails(selectedReview)
    : undefined;

  return (
    <div className="space-y-6">
      <ReviewStatusTabs currentStatus={state.statusFilter} onStatusChange={state.setStatusFilter} />
      {state.feedback && (
        <ModerationFeedbackBanner
          message={state.feedback}
          onDismiss={state.dismissFeedback}
        />
      )}
      {state.error ? (
        <ModerationError
          error={state.error}
          isForbidden={state.isForbidden}
          onRetry={state.reload}
        />
      ) : state.isLoading ? (
        <ModerationSkeleton />
      ) : (
        <ReviewModerationTable
          reviews={state.reviews}
          emptyMessage={state.statusFilter === "reported"
            ? copy.table.emptyReported
            : state.statusFilter
              ? copy.table.emptyFiltered
              : copy.table.empty}
          onViewReview={state.openReviewDetails}
          onHideReview={state.openModerateModal}
          onRestoreReview={state.openRestoreModal}
        />
      )}
      <ModerateReviewModal
        isOpen={state.dialogMode === "moderate"}
        onClose={state.closeModerateModal}
        review={state.reviewDetail}
        action={state.moderationAction ?? "hide"}
        isLoadingDetail={state.isLoadingDetail}
        onSubmit={state.submitModerate}
        isSubmitting={state.isSubmitting}
        error={state.modalError}
      />
      <ReviewDetailsModal
        isOpen={state.dialogMode === "view"}
        onClose={state.closeModerateModal}
        review={state.reviewDetail}
        isLoading={state.isLoadingDetail}
        error={state.modalError}
        onRetry={retryReviewDetails}
      />
    </div>
  );
}
