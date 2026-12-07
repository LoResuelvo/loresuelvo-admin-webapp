"use client";

import { useId, useState, type FormEvent } from "react";
import { Modal } from "@/components/ui/modal";
import { trimDraft, type CategoryDraft } from "@/domain/categories/category";
import { translations } from "@/infrastructure/i18n/translations";
import { CategoryIconPicker } from "./category-icon-picker";
import { CategoryDescriptionField } from "./category-description-field";
import { CategoryCardPreview } from "./category-card-preview";

export interface CreateCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (draft: CategoryDraft) => Promise<void> | void;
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
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

interface CategoryModalFooterProps {
  isSubmitting: boolean;
  onCancel: () => void;
  cancelLabel: string;
  submitLabel: string;
  submittingLabel: string;
}

function CategoryModalFooter({
  isSubmitting,
  onCancel,
  cancelLabel,
  submitLabel,
  submittingLabel,
}: CategoryModalFooterProps) {
  return (
    <div className="flex items-center justify-end gap-3 pt-2">
      <button
        type="button"
        onClick={onCancel}
        disabled={isSubmitting}
        className="rounded-lg px-4 py-2 text-sm font-medium text-brand-primary/70 transition-colors hover:bg-brand-neutral hover:text-brand-primary disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
      >
        {cancelLabel}
      </button>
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

interface CategoryNameFieldProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  disabled: boolean;
  label: string;
  placeholder: string;
  error?: string | null;
  errorId: string;
}

function CategoryNameField({
  id,
  value,
  onChange,
  disabled,
  label,
  placeholder,
  error,
  errorId,
}: CategoryNameFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-brand-primary">
        {label}
      </label>
      <input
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
        className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-brand-primary placeholder-brand-primary/40 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:cursor-not-allowed disabled:bg-brand-neutral ${
          error
            ? "border-brand-danger focus:border-brand-danger focus:ring-brand-danger"
            : "border-brand-primary/20 focus:border-brand-secondary focus:ring-brand-secondary"
        }`}
      />
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-brand-danger">
          {error}
        </p>
      )}
    </div>
  );
}

const emptyDraft: CategoryDraft = { name: "", icon: "", description: "" };

function useCategoryForm(
  onSubmit: (draft: CategoryDraft) => Promise<void> | void,
  onClose: () => void,
  isSubmitting: boolean,
) {
  const [draft, setDraft] = useState<CategoryDraft>(emptyDraft);
  const [validationError, setValidationError] = useState<string | null>(null);
  const copy = translations.categories.modal;

  const handleClose = () => {
    if (isSubmitting) return;
    setDraft(emptyDraft);
    setValidationError(null);
    onClose();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.name.trim()) {
      setValidationError(copy.errors.nameRequired);
      return;
    }

    setValidationError(null);
    await onSubmit(trimDraft(draft));
  };

  const updateDraft = (changes: Partial<CategoryDraft>) => setDraft((current) => ({ ...current, ...changes }));

  return { draft, updateDraft, validationError, setValidationError, handleClose, handleSubmit };
}

export function CreateCategoryModal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting = false,
  error = null,
}: CreateCategoryModalProps) {
  const nameInputId = useId();
  const errorId = useId();
  const copy = translations.categories.modal;
  const { draft, updateDraft, validationError, setValidationError, handleClose, handleSubmit } =
    useCategoryForm(onSubmit, onClose, isSubmitting);

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={copy.title}
      closeAriaLabel={copy.closeAriaLabel}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <CategoryNameField
          id={nameInputId}
          value={draft.name}
          onChange={(val) => {
            updateDraft({ name: val });
            if (validationError) setValidationError(null);
          }}
          disabled={isSubmitting}
          label={copy.nameLabel}
          placeholder={copy.namePlaceholder}
          error={validationError || error}
          errorId={errorId}
        />
        <CategoryIconPicker value={draft.icon} onChange={(icon) => updateDraft({ icon })} disabled={isSubmitting} />
        <CategoryDescriptionField
          value={draft.description}
          onChange={(description) => updateDraft({ description })}
          disabled={isSubmitting}
        />
        <CategoryCardPreview name={draft.name} icon={draft.icon} description={draft.description} />

        <CategoryModalFooter
          isSubmitting={isSubmitting}
          onCancel={handleClose}
          cancelLabel={copy.cancelButton}
          submitLabel={copy.submitButton}
          submittingLabel={copy.submittingButton}
        />
      </form>
    </Modal>
  );
}
