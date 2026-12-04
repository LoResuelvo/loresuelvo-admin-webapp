import { translations } from "@/infrastructure/i18n/translations";

export interface MetricsAlertStateProps {
  isForbidden: boolean;
  error: string | null;
  onRetry?: () => void;
}

export function MetricsAlertState({
  isForbidden,
  error,
  onRetry,
}: MetricsAlertStateProps) {
  const t = translations.metrics;
  if (isForbidden) {
    return (
      <div
        role="alert"
        className="p-6 rounded-lg bg-brand-tertiary-soft border border-brand-tertiary/60 text-brand-tertiary-fg"
      >
        <p className="font-semibold text-sm">{t.forbidden}</p>
      </div>
    );
  }
  if (error) {
    return (
      <div
        role="alert"
        className="p-6 rounded-lg bg-brand-danger-soft border border-brand-danger-line text-brand-danger-deep space-y-3"
      >
        <p className="font-semibold text-sm">{error}</p>
        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-brand-danger-strong text-white hover:bg-brand-danger-deep transition-colors"
          >
            {t.retry}
          </button>
        ) : null}
      </div>
    );
  }
  return null;
}
