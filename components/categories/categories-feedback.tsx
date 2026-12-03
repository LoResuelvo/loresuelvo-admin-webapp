import { translations } from "@/infrastructure/i18n/translations";

export function CategoriesSuccessAlert({ message }: { message: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-lg border border-brand-secondary/25 bg-brand-secondary/10 px-4 py-3 text-sm font-medium text-brand-secondary-hover"
    >
      {message}
    </div>
  );
}

export function CategoriesLoading() {
  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center justify-center py-16 text-center">
      <span
        aria-hidden="true"
        className="mb-4 block size-8 rounded-full border-2 border-brand-secondary/20 border-t-brand-secondary motion-safe:animate-spin"
      />
      <p className="text-sm font-medium text-brand-primary/70">
        {translations.categories.loading}
      </p>
    </div>
  );
}

export function CategoriesError({ error, onRetry }: { error: string; onRetry?: () => void }) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-red-200 bg-red-50 p-6 text-center text-red-700"
    >
      <p className="font-medium">{error}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center rounded-lg bg-brand-secondary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
        >
          {translations.categories.retry}
        </button>
      )}
    </div>
  );
}

export function CategoriesEmpty() {
  return (
    <div
      role="status"
      className="rounded-lg border border-brand-primary/10 bg-white p-12 text-center"
    >
      <p className="text-base font-medium text-brand-primary/80">
        {translations.categories.empty}
      </p>
    </div>
  );
}
