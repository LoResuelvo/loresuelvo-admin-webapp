"use client";

import { useId, useState, type FormEvent } from "react";
import { Modal } from "@/components/ui/modal";
import { translations } from "@/infrastructure/i18n/translations";
import { ResolutionModalFooter } from "./claim-resolution-modal-footer";
import {
  ResolutionTypeSelect,
  ResolutionReasonTextarea,
  ResolutionCompensationInput,
} from "./claim-resolution-modal-fields";
import type { ResolutionType, ResolutionInput } from "@/domain/claims/claim";

export type { ResolutionType };
export type ClaimResolutionFormData = ResolutionInput;

export interface ClaimResolutionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ClaimResolutionFormData) => Promise<void> | void;
  isSubmitting?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

interface ClaimResolutionFormProps {
  onClose: () => void;
  onSubmit: (data: ClaimResolutionFormData) => Promise<void> | void;
  isSubmitting: boolean;
  error: string | null;
  onRetry?: () => void;
}

function parseCompensationCents(amount: string): number | null {
  if (!amount) return null;
  const cents = Math.round(Number(amount) * 100);
  return Number.isFinite(cents) ? cents : null;
}

function useResolutionForm(
  onSubmit: (data: ClaimResolutionFormData) => Promise<void> | void,
  onClose: () => void,
  isSubmitting: boolean,
  onRetry?: () => void,
) {
  const [resolutionType, setResolutionType] = useState<ResolutionType | "">("");
  const [reason, setReason] = useState("");
  const [compensationAmount, setCompensationAmount] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [typeError, setTypeError] = useState<string | null>(null);
  const copy = translations.claims.resolution;

  const handleClose = () => {
    if (isSubmitting) return;
    setReason("");
    setResolutionType("");
    setCompensationAmount("");
    setTypeError(null);
    setValidationError(null);
    onClose();
  };

  const submitWithCurrentValues = async () => {
    setTypeError(null);
    const trimmedReason = reason.trim();
    if (!trimmedReason) {
      setValidationError(copy.errors.reasonRequired);
      return;
    }
    if (!resolutionType) {
      setValidationError(null);
      setTypeError(copy.errors.typeRequired);
      return;
    }
    const cents = parseCompensationCents(compensationAmount);
    if (compensationAmount && (cents === null || !Number.isSafeInteger(cents) || cents <= 0)) {
      setValidationError(copy.errors.compensationInvalid);
      return;
    }
    setValidationError(null);
    setTypeError(null);
    await onSubmit({
      resolutionType,
      reason: trimmedReason,
      compensationAmountCents: cents,
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await submitWithCurrentValues();
  };

  const handleRetry = () => (onRetry ? onRetry() : void submitWithCurrentValues());

  const handleReasonChange = (val: string) => {
    setReason(val);
    if (validationError) setValidationError(null);
  };

  const handleTypeChange = (value: ResolutionType | "") => {
    setResolutionType(value);
    setTypeError(null);
  };

  return {
    resolutionType, handleTypeChange, typeError,
    reason, handleReasonChange,
    compensationAmount, setCompensationAmount,
    validationError, handleClose, handleSubmit, handleRetry,
  };
}

function ClaimResolutionErrorAlert({
  error,
  onRetry,
  disabled,
}: {
  error: string;
  onRetry: () => void;
  disabled: boolean;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col gap-2 rounded-lg border border-brand-danger-line bg-brand-danger-soft p-3 text-sm text-brand-danger-strong"
    >
      <p>{error}</p>
      <div>
        <button
          type="button"
          onClick={onRetry}
          disabled={disabled}
          className="inline-flex items-center rounded-lg bg-brand-danger-strong px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-danger-deep disabled:opacity-50"
        >
          {translations.claims.retry}
        </button>
      </div>
    </div>
  );
}

function ClaimResolutionForm({
  onClose,
  onSubmit,
  isSubmitting,
  error,
  onRetry,
}: ClaimResolutionFormProps) {
  const ids = { type: useId(), typeError: useId(), reason: useId(), comp: useId(), error: useId() };
  const form = useResolutionForm(onSubmit, onClose, isSubmitting, onRetry);
  const copy = translations.claims.resolution;

  return (
    <form onSubmit={form.handleSubmit} noValidate className="space-y-4">
      {error && (
        <ClaimResolutionErrorAlert
          error={error}
          onRetry={form.handleRetry}
          disabled={isSubmitting}
        />
      )}
      <ResolutionTypeSelect
        id={ids.type}
        value={form.resolutionType}
        onChange={form.handleTypeChange}
        error={form.typeError}
        errorId={ids.typeError}
        disabled={isSubmitting}
      />
      <ResolutionReasonTextarea
        id={ids.reason}
        errorId={ids.error}
        value={form.reason}
        onChange={form.handleReasonChange}
        error={form.validationError}
        disabled={isSubmitting}
      />
      <ResolutionCompensationInput
        id={ids.comp}
        value={form.compensationAmount}
        onChange={form.setCompensationAmount}
        disabled={isSubmitting}
      />
      <ResolutionModalFooter
        isSubmitting={isSubmitting}
        onCancel={form.handleClose}
        cancelLabel={copy.cancelButton}
        submitLabel={copy.submitButton}
        submittingLabel={copy.submittingButton}
      />
    </form>
  );
}

export function ClaimResolutionModal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting = false,
  error = null,
  onRetry,
}: ClaimResolutionModalProps) {
  const copy = translations.claims.resolution;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={copy.modalTitle}
      closeAriaLabel={copy.closeAriaLabel}
    >
      <ClaimResolutionForm
        onClose={onClose}
        onSubmit={onSubmit}
        isSubmitting={isSubmitting}
        error={error}
        onRetry={onRetry}
      />
    </Modal>
  );
}

