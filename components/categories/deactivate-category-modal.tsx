"use client";

import { useId, useState } from "react";

import type { Category } from "@/domain/categories/category";
import type { CategoryImpact } from "@/domain/categories/category-impact";
import { Modal } from "@/components/ui/modal";
import { translations } from "@/infrastructure/i18n/translations";

export interface DeactivateCategoryModalProps {
  isOpen: boolean;
  category: Category | null;
  impact: CategoryImpact | null;
  isLoadingImpact?: boolean;
  impactError?: string | null;
  onClose: () => void;
  onConfirm: (
    id: number,
    expectedVersion: number,
    confirmOngoingOrders: boolean,
  ) => Promise<void> | void;
  isSubmitting?: boolean;
  error?: string | null;
}

function SpinnerIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0 motion-safe:animate-spin"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-brand-tertiary-fg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
      />
    </svg>
  );
}

function ProvidersIcon() {
  return (
    <svg aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
    </svg>
  );
}

function DeactivateModalLoading() {
  const copy = translations.categories.deactivateModal;
  return (
    <div
      role="status"
      className="flex items-center justify-center gap-3 rounded-lg bg-brand-neutral/50 p-6 text-sm text-brand-primary/70"
    >
      <SpinnerIcon />
      <span>{copy.loading}</span>
    </div>
  );
}

function DeactivateModalContent({ impact }: { impact: CategoryImpact }) {
  const copy = translations.categories.deactivateModal;

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-brand-primary">{copy.impactHeading}</p>
      <ul className="space-y-2 text-sm text-brand-primary">
        <li className="flex items-start gap-2">
          <ProvidersIcon />
          <span>
            {impact.providerCount > 0
              ? copy.impactNotice(impact.providerCount)
              : copy.noProvidersNotice}
          </span>
        </li>
        {impact.hasOngoingOrders && (
          <li className="flex items-start gap-2 rounded-md bg-brand-tertiary-soft px-2 py-1.5 text-brand-tertiary-fg">
            <WarningIcon />
            <span role="alert">{copy.ongoingOrdersWarning(impact.activeOrdersCount)}</span>
          </li>
        )}
      </ul>
    </div>
  );
}

interface DeactivateModalFooterProps {
  isSubmitting: boolean;
  isLoadingImpact: boolean;
  hasImpact: boolean;
  canConfirm: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

function DeactivateModalFooter({
  isSubmitting,
  isLoadingImpact,
  hasImpact,
  canConfirm,
  onClose,
  onConfirm,
}: DeactivateModalFooterProps) {
  const copy = translations.categories.deactivateModal;
  return (
    <div className="flex items-center justify-end gap-3 pt-2">
      <button
        type="button"
        onClick={onClose}
        disabled={isSubmitting}
        className="rounded-lg px-4 py-2 text-sm font-medium text-brand-primary/70 transition-colors hover:bg-brand-neutral hover:text-brand-primary disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
      >
        {copy.cancelButton}
      </button>
      <button
        type="button"
        onClick={onConfirm}
        disabled={isSubmitting || isLoadingImpact || !hasImpact || !canConfirm}
        aria-busy={isSubmitting}
        className="inline-flex items-center gap-2 rounded-lg bg-brand-danger px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-danger-strong disabled:cursor-not-allowed disabled:bg-brand-primary/10 disabled:text-brand-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-danger"
      >
        {isSubmitting && <SpinnerIcon />}
        <span>{isSubmitting ? copy.confirmingButton : copy.confirmButton}</span>
      </button>
    </div>
  );
}

export function DeactivateCategoryModal({
  isOpen,
  category,
  impact,
  isLoadingImpact = false,
  impactError = null,
  onClose,
  onConfirm,
  isSubmitting = false,
  error = null,
}: DeactivateCategoryModalProps) {
  const copy = translations.categories.deactivateModal;
  const confirmationId = useId();
  const [confirmedOngoingOrders, setConfirmedOngoingOrders] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const requiresConfirmation = Boolean(impact?.requiresConfirmation);
  const hasVersion = Boolean(category?.version);
  const canConfirm = Boolean(
    hasVersion && (!requiresConfirmation || confirmedOngoingOrders),
  );

  const handleClose = () => {
    if (isSubmitting) return;
    setConfirmedOngoingOrders(false);
    setValidationError(null);
    onClose();
  };

  const handleConfirm = async () => {
    if (!category || !impact || isLoadingImpact || isSubmitting) return;
    if (!category.version) {
      setValidationError(copy.versionRequired);
      return;
    }
    if (requiresConfirmation && !confirmedOngoingOrders) return;
    setValidationError(null);
    await onConfirm(category.id, category.version, confirmedOngoingOrders);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={isSubmitting ? () => {} : handleClose}
      title={copy.title(category?.name)}
      closeAriaLabel={copy.closeAriaLabel}
    >
      <div className="space-y-4">
        {(error || impactError) && (
          <div role="alert" className="rounded-lg border border-brand-danger-line bg-brand-danger-soft p-3 text-sm text-brand-danger-strong">
            {error || impactError}
          </div>
        )}

        {isLoadingImpact && <DeactivateModalLoading />}

        {!isLoadingImpact && impact && category && (
          <>
            <DeactivateModalContent impact={impact} />
            <div className="space-y-3">
              {requiresConfirmation && (
                <label htmlFor={confirmationId} className="flex items-start gap-2 text-sm text-brand-primary">
                  <input
                    id={confirmationId}
                    type="checkbox"
                    checked={confirmedOngoingOrders}
                    onChange={(event) => setConfirmedOngoingOrders(event.target.checked)}
                    disabled={isSubmitting}
                    className="mt-0.5 size-4 rounded border-brand-primary/30 text-brand-secondary focus:ring-brand-secondary"
                  />
                  <span>{copy.confirmationLabel}</span>
                </label>
              )}
            </div>
          </>
        )}

        {validationError && <p role="alert" className="text-sm text-brand-danger">{validationError}</p>}

        <DeactivateModalFooter
          isSubmitting={isSubmitting}
          isLoadingImpact={isLoadingImpact}
          hasImpact={Boolean(impact)}
          canConfirm={canConfirm}
          onClose={handleClose}
          onConfirm={handleConfirm}
        />
      </div>
    </Modal>
  );
}

