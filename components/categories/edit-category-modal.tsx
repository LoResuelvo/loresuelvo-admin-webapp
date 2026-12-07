"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { trimDraft, type Category, type CategoryDraft } from "@/domain/categories/category";
import { Modal } from "@/components/ui/modal";
import { translations } from "@/infrastructure/i18n/translations";
import { CategoryIconPicker } from "./category-icon-picker";
import { CategoryDescriptionField } from "./category-description-field";
import { CategoryCardPreview } from "./category-card-preview";

export interface EditCategoryModalProps {
  isOpen: boolean;
  category: Category | null;
  onClose: () => void;
  onSubmit: (id: number, draft: CategoryDraft, expectedVersion: number) => Promise<void> | void;
  isSubmitting?: boolean;
  error?: string | null;
}

function SpinnerIcon() {
  return (
    <svg aria-hidden="true" className="size-4 shrink-0 motion-safe:animate-spin" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
    </svg>
  );
}

interface EditCategoryModalFooterProps {
  isSubmitting: boolean;
  onCancel: () => void;
  cancelLabel: string;
  submitLabel: string;
  submittingLabel: string;
}

function EditCategoryModalFooter({
  isSubmitting,
  onCancel,
  cancelLabel,
  submitLabel,
  submittingLabel,
}: EditCategoryModalFooterProps) {
  return (
    <div className="flex items-center justify-end gap-3 pt-2">
      <button
        type="button"
        onClick={onCancel}
        disabled={isSubmitting}
        className="rounded-lg px-4 py-2 text-sm font-medium text-brand-primary/70 transition-colors hover:bg-brand-neutral hover:text-brand-primary disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
      >{cancelLabel}</button>
      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="inline-flex items-center gap-2 rounded-lg bg-brand-secondary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-secondary-hover disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
      >
        {isSubmitting && <SpinnerIcon />}
        <span>{isSubmitting ? submittingLabel : submitLabel}</span>
      </button>
    </div>
  );
}

interface EditCategoryFieldProps {
  id: string;
  inputRef: React.RefObject<HTMLInputElement | null>;
  value: string;
  onChange: (value: string) => void;
  disabled: boolean;
  label: string;
  placeholder: string;
  error?: string | null;
  errorId: string;
  isRetryable?: boolean;
}

function EditCategoryField({
  id,
  inputRef,
  value,
  onChange,
  disabled,
  label,
  placeholder,
  error,
  errorId,
  isRetryable = false,
}: EditCategoryFieldProps) {
  const borderClasses = error
    ? "border-brand-danger focus:border-brand-danger focus:ring-brand-danger"
    : "border-brand-primary/20 focus:border-brand-secondary focus:ring-brand-secondary";

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-brand-primary">{label}</label>
      <input
        ref={inputRef}
        id={id}
        type="text"
        name="name"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={100}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-brand-primary placeholder-brand-primary/40 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:cursor-not-allowed disabled:bg-brand-neutral ${borderClasses}`}
      />
      {error && (
        <div role="alert" className="mt-1.5 flex items-center justify-between gap-2">
          <p id={errorId} className="text-xs font-medium text-brand-danger">{error}</p>
          {isRetryable && (
            <button
              type="submit"
              disabled={disabled}
              className="shrink-0 text-xs font-semibold text-brand-secondary underline underline-offset-2 hover:text-brand-secondary-hover disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
            >
              {translations.categories.retry}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function useEditCategoryForm(
  category: Category | null,
  isOpen: boolean,
  onClose: () => void,
  onSubmit: (id: number, draft: CategoryDraft, expectedVersion: number) => Promise<void> | void,
  isSubmitting: boolean,
) {
  const inputRef = useRef<HTMLInputElement>(null);
  const copy = translations.categories.editModal;
  const [draft, setDraft] = useState<CategoryDraft>({ name: "", icon: "", description: "" });
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (category && isOpen) {
      setDraft({ name: category.name, icon: category.icon, description: category.description });
      setValidationError(null);
    }
  }, [category, isOpen]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const handleClose = () => {
    if (isSubmitting) return;
    setValidationError(null);
    onClose();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!category) return;
    const currentName = inputRef.current ? inputRef.current.value : draft.name;
    const trimmed = trimDraft({ ...draft, name: currentName });
    if (!trimmed.name) {
      setValidationError(copy.errors.nameRequired);
      inputRef.current?.focus();
      return;
    }
    if (!category.version) {
      setValidationError(copy.errors.versionRequired);
      return;
    }
    setValidationError(null);
    await onSubmit(category.id, trimmed, category.version);
  };

  const updateDraft = (changes: Partial<CategoryDraft>) => setDraft((current) => ({ ...current, ...changes }));

  return { draft, updateDraft, inputRef, validationError, setValidationError, handleClose, handleSubmit };
}

interface EditCategoryFormContentProps {
  nameInputId: string;
  errorId: string;
  formState: ReturnType<typeof useEditCategoryForm>;
  isSubmitting: boolean;
  error?: string | null;
}

function EditCategoryFormContent({
  nameInputId,
  errorId,
  formState,
  isSubmitting,
  error,
}: EditCategoryFormContentProps) {
  const copy = translations.categories.editModal;
  const isRetryable = Boolean(
    error && !formState.validationError && error !== copy.errors.duplicate && error !== copy.errors.forbidden
  );

  return (
    <form onSubmit={formState.handleSubmit} noValidate className="space-y-4">
      <EditCategoryField
        id={nameInputId}
        inputRef={formState.inputRef}
        value={formState.draft.name}
        onChange={(val) => {
          formState.updateDraft({ name: val });
          if (formState.validationError) formState.setValidationError(null);
        }}
        disabled={isSubmitting}
        label={copy.nameLabel}
        placeholder={copy.namePlaceholder}
        error={formState.validationError || error}
        errorId={errorId}
        isRetryable={isRetryable}
      />
      <CategoryIconPicker
        value={formState.draft.icon}
        onChange={(icon) => formState.updateDraft({ icon })}
        disabled={isSubmitting}
      />
      <CategoryDescriptionField
        value={formState.draft.description}
        onChange={(description) => formState.updateDraft({ description })}
        disabled={isSubmitting}
      />
      <CategoryCardPreview {...formState.draft} />
      <EditCategoryModalFooter
        isSubmitting={isSubmitting}
        onCancel={formState.handleClose}
        cancelLabel={copy.cancelButton}
        submitLabel={copy.submitButton}
        submittingLabel={copy.submittingButton}
      />
    </form>
  );
}

export function EditCategoryModal({
  isOpen,
  category,
  onClose,
  onSubmit,
  isSubmitting = false,
  error = null,
}: EditCategoryModalProps) {
  const nameInputId = useId();
  const errorId = useId();
  const copy = translations.categories.editModal;
  const formState = useEditCategoryForm(category, isOpen, onClose, onSubmit, isSubmitting);

  return (
    <Modal
      isOpen={isOpen}
      onClose={formState.handleClose}
      title={copy.title}
      closeAriaLabel={copy.closeAriaLabel}
    >
      <EditCategoryFormContent
        nameInputId={nameInputId}
        errorId={errorId}
        formState={formState}
        isSubmitting={isSubmitting}
        error={error}
      />
    </Modal>
  );
}
