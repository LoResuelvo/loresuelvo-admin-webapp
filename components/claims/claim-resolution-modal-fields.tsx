"use client";

import { translations } from "@/infrastructure/i18n/translations";
import type { ResolutionType } from "@/domain/claims/claim";

interface ResolutionTypeSelectProps {
  id: string;
  value: ResolutionType | "";
  onChange: (val: ResolutionType | "") => void;
  disabled: boolean;
  error: string | null;
  errorId: string;
}

export function ResolutionTypeSelect({
  id,
  value,
  onChange,
  disabled,
  error,
  errorId,
}: ResolutionTypeSelectProps) {
  const copy = translations.claims.resolution;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-brand-primary">
        {copy.typeLabel}
      </label>
      <select
        id={id}
        name="resolutionType"
        value={value}
        onChange={(e) => onChange(e.target.value as ResolutionType | "")}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className="mt-1.5 block w-full rounded-lg border border-brand-primary/20 bg-white px-3.5 py-2.5 text-sm text-brand-primary transition-colors focus:border-brand-secondary focus:outline-none focus:ring-2 focus:ring-brand-secondary/20 disabled:cursor-not-allowed disabled:bg-brand-neutral"
      >
        <option value="">{copy.typePlaceholder}</option>
        <option value="favor_consumer">{copy.types.favor_consumer}</option>
        <option value="favor_provider">{copy.types.favor_provider}</option>
        <option value="mutual_agreement">{copy.types.mutual_agreement}</option>
        <option value="dismissed">{copy.types.dismissed}</option>
      </select>
      {error && <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-brand-danger">{error}</p>}
    </div>
  );
}

interface ResolutionReasonTextareaProps {
  id: string;
  errorId: string;
  value: string;
  onChange: (val: string) => void;
  error: string | null;
  disabled: boolean;
}

export function ResolutionReasonTextarea({
  id,
  errorId,
  value,
  onChange,
  error,
  disabled,
}: ResolutionReasonTextareaProps) {
  const copy = translations.claims.resolution;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-brand-primary">
        {copy.reasonLabel}
      </label>
      <textarea
        id={id}
        name="reason"
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={copy.reasonPlaceholder}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-brand-primary placeholder-brand-primary/40 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-brand-neutral ${
          error
            ? "border-brand-danger focus:border-brand-danger focus:ring-brand-danger/20"
            : "border-brand-primary/20 focus:border-brand-secondary focus:ring-brand-secondary/20"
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

interface ResolutionCompensationInputProps {
  id: string;
  value: string;
  onChange: (val: string) => void;
  disabled: boolean;
}

export function ResolutionCompensationInput({
  id,
  value,
  onChange,
  disabled,
}: ResolutionCompensationInputProps) {
  const copy = translations.claims.resolution;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-brand-primary">
        {copy.compensationLabel}
      </label>
      <input
        id={id}
        type="number"
        min="0.01"
        step="0.01"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder="0"
        className="mt-1.5 block w-full rounded-lg border border-brand-primary/20 bg-white px-3.5 py-2.5 text-sm text-brand-primary transition-colors focus:border-brand-secondary focus:outline-none focus:ring-2 focus:ring-brand-secondary/20 disabled:cursor-not-allowed disabled:bg-brand-neutral"
      />
    </div>
  );
}
