"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { Modal } from "@/components/ui/modal";
import type {
  InfractionCategory,
  ReviewModerationCommand,
  ReviewModerationDetail,
} from "@/domain/reviews/review-moderation";
import { translations } from "@/infrastructure/i18n/translations";
import { ReviewDetailContent } from "./review-detail-content";

export interface ModerateReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  review: ReviewModerationDetail | null;
  action?: ReviewModerationCommand["action"];
  isLoadingDetail?: boolean;
  onSubmit: (data: { category?: InfractionCategory }) => Promise<void> | void;
  isSubmitting?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

const infractionOptions = [
  { value: "abusive_language", labelKey: "abusive_language" },
  { value: "personal_data", labelKey: "personal_data" },
  { value: "spam_advertising", labelKey: "spam_advertising" },
  { value: "unrelated_content", labelKey: "unrelated_content" },
] as const;

interface CategorySelectProps {
  id: string;
  errorId: string;
  value: InfractionCategory | "";
  error: string | null;
  disabled: boolean;
  onChange: (val: string) => void;
}

function CategorySelect({ id, errorId, value, error, disabled, onChange }: CategorySelectProps) {
  const copy = translations.moderation;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-brand-primary">{copy.modal.categoryLabel}</label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-brand-primary transition-colors focus:outline-none focus:ring-2 focus:ring-brand-secondary disabled:bg-brand-neutral ${
          error ? "border-brand-danger" : "border-brand-primary/20"
        }`}
      >
        <option value="">{copy.modal.categoryPlaceholder}</option>
        {infractionOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>{copy.infractions[opt.labelKey]}</option>
        ))}
      </select>
      {error && <p id={errorId} role="alert" className="text-xs font-medium text-brand-danger">{error}</p>}
    </div>
  );
}

interface ModalFooterProps {
  action: ReviewModerationCommand["action"];
  isSubmitting: boolean;
  isLoadingDetail: boolean;
  canSubmit: boolean;
  onCancel: () => void;
}

function ModalFooter({ action, isSubmitting, isLoadingDetail, canSubmit, onCancel }: ModalFooterProps) {
  const copy = translations.moderation;
  return (
    <div className="flex justify-end gap-3 pt-2">
      <button
        type="button"
        onClick={onCancel}
        disabled={isSubmitting}
        className="rounded-lg border border-brand-primary/20 px-4 py-2 text-sm font-medium text-brand-primary transition-colors hover:bg-brand-neutral disabled:opacity-50"
      >
        {copy.modal.cancel}
      </button>
      <button
        type="submit"
        disabled={isSubmitting || isLoadingDetail || !canSubmit}
        className="rounded-lg bg-brand-secondary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-secondary-hover disabled:opacity-50"
      >
        {isSubmitting
          ? action === "hide" ? copy.modal.submitting : copy.modal.restoring
          : action === "hide" ? copy.modal.confirm : copy.modal.restoreConfirm}
      </button>
    </div>
  );
}

function useModerateForm(
  action: ReviewModerationCommand["action"],
  reviewId: string | undefined,
  onSubmit: (data: { category?: InfractionCategory }) => Promise<void> | void,
  onClose: () => void,
  isSubmitting: boolean,
) {
  const [category, setCategory] = useState<InfractionCategory | "">("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const copy = translations.moderation;

  useEffect(() => {
    setCategory("");
    setValidationError(null);
  }, [action, reviewId]);

  const handleCancel = () => {
    if (isSubmitting) return;
    setCategory("");
    setValidationError(null);
    onClose();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (action === "hide" && !category) {
      setValidationError(copy.modal.errors.categoryRequired);
      return;
    }
    setValidationError(null);
    await onSubmit({
      category: action === "hide" ? (category as InfractionCategory) : undefined,
    });
  };

  const handleCategoryChange = (val: string) => {
    setCategory(val as InfractionCategory | "");
    setValidationError(null);
  };

  return { category, validationError, handleCancel, handleSubmit, handleCategoryChange };
}

interface ModerateReviewFormProps {
  review: ReviewModerationDetail | null;
  action: ReviewModerationCommand["action"];
  isLoadingDetail: boolean;
  onSubmit: (data: { category?: InfractionCategory }) => Promise<void> | void;
  onClose: () => void;
  isSubmitting: boolean;
  error: string | null;
  onRetry?: () => void;
}

function ModerateReviewForm({
  review,
  action,
  isLoadingDetail,
  onSubmit,
  onClose,
  isSubmitting,
  error,
  onRetry,
}: ModerateReviewFormProps) {
  const categoryId = useId();
  const errorId = useId();
  const form = useModerateForm(action, review?.review.id, onSubmit, onClose, isSubmitting);

  return (
    <form onSubmit={form.handleSubmit} noValidate className="space-y-4">
      {error && (
        <div
          role="alert"
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-lg border border-brand-danger-line bg-brand-danger-soft p-3 text-sm text-brand-danger-strong"
        >
          <span>{error}</span>
          {onRetry || review ? (
            <button
              type={onRetry ? "button" : "submit"}
              onClick={onRetry}
              disabled={isSubmitting || isLoadingDetail}
              className="inline-flex items-center justify-center rounded-lg bg-brand-danger px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-danger-strong disabled:opacity-50"
            >
              {translations.moderation.retry}
            </button>
          ) : null}
        </div>
      )}
      {isLoadingDetail && (
        <div role="status" className="rounded-lg bg-brand-neutral/60 p-4 text-sm text-brand-muted">
          {translations.moderation.modal.loadingDetail}
        </div>
      )}
      {review && <ReviewDetailContent review={review} />}
      {action === "hide" && (
        <CategorySelect
          id={categoryId}
          errorId={errorId}
          value={form.category}
          error={form.validationError}
          disabled={isSubmitting || isLoadingDetail}
          onChange={form.handleCategoryChange}
        />
      )}
      <ModalFooter
        action={action}
        isSubmitting={isSubmitting}
        isLoadingDetail={isLoadingDetail}
        canSubmit={Boolean(review)}
        onCancel={form.handleCancel}
      />
    </form>
  );
}

export function ModerateReviewModal({
  isOpen,
  onClose,
  review,
  action = "hide",
  isLoadingDetail = false,
  onSubmit,
  isSubmitting = false,
  error = null,
  onRetry,
}: ModerateReviewModalProps) {
  const copy = translations.moderation;
  const title = action === "hide" ? copy.modal.title : copy.modal.restoreTitle;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} className="max-w-2xl">
      <ModerateReviewForm
        review={review}
        action={action}
        isLoadingDetail={isLoadingDetail}
        onSubmit={onSubmit}
        onClose={onClose}
        isSubmitting={isSubmitting}
        error={error}
        onRetry={onRetry}
      />
    </Modal>
  );
}
