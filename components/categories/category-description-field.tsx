"use client";

import { useId } from "react";
import { CATEGORY_DESCRIPTION_MAX_LENGTH } from "@/domain/categories/category";
import { translations } from "@/infrastructure/i18n/translations";

const copy = translations.categories.presentation;

interface CategoryDescriptionFieldProps {
  value: string;
  onChange: (description: string) => void;
  disabled: boolean;
}

export function CategoryDescriptionField({ value, onChange, disabled }: CategoryDescriptionFieldProps) {
  const id = useId();
  const hintId = useId();
  const counterId = useId();

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-brand-primary">{copy.descriptionLabel}</label>
      <p id={hintId} className="mt-0.5 text-xs text-brand-primary/60">{copy.descriptionHint}</p>
      <textarea
        id={id}
        name="description"
        rows={2}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={copy.descriptionPlaceholder}
        maxLength={CATEGORY_DESCRIPTION_MAX_LENGTH}
        disabled={disabled}
        aria-describedby={`${hintId} ${counterId}`}
        className="mt-1.5 block w-full resize-none rounded-lg border border-brand-primary/20 px-3.5 py-2.5 text-sm text-brand-primary placeholder-brand-primary/40 transition-colors focus:border-brand-secondary focus:outline-none focus:ring-2 focus:ring-brand-secondary focus:ring-offset-1 disabled:cursor-not-allowed disabled:bg-brand-neutral"
      />
      <p id={counterId} className="mt-1 text-right text-xs tabular-nums text-brand-primary/60">
        {copy.descriptionCounter(value.length, CATEGORY_DESCRIPTION_MAX_LENGTH)}
      </p>
    </div>
  );
}
