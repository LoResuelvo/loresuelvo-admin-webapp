"use client";

import { useId } from "react";
import { translations } from "@/infrastructure/i18n/translations";
import { CATEGORY_ICON_KEYS, categoryIcon } from "./category-icons";

const copy = translations.categories.presentation;

interface CategoryIconPickerProps {
  value: string;
  onChange: (icon: string) => void;
  disabled: boolean;
}

export function CategoryIconPicker({ value, onChange, disabled }: CategoryIconPickerProps) {
  const name = useId();
  const hintId = useId();

  return (
    <fieldset disabled={disabled} aria-describedby={hintId}>
      <legend className="block text-sm font-medium text-brand-primary">{copy.iconLegend}</legend>
      <p id={hintId} className="mt-0.5 text-xs text-brand-primary/60">{copy.iconHint}</p>
      <div className="mt-2 grid grid-cols-8 gap-1.5">
        {CATEGORY_ICON_KEYS.map((key) => {
          const Icon = categoryIcon(key);
          const label = copy.iconLabels[key];
          return (
            <label
              key={key}
              title={label}
              className="flex aspect-square cursor-pointer items-center justify-center rounded-lg border border-brand-primary/15 text-brand-primary/70 transition-colors hover:border-brand-secondary hover:text-brand-secondary has-checked:border-brand-secondary has-checked:bg-brand-secondary has-checked:text-white has-focus-visible:outline has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-secondary has-disabled:cursor-not-allowed has-disabled:opacity-60"
            >
              <input
                type="radio"
                name={name}
                value={key}
                checked={value === key}
                onChange={() => onChange(key)}
                aria-label={label}
                className="sr-only"
              />
              <Icon aria-hidden="true" className="size-5" />
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
