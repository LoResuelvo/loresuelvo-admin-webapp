export interface EmptyStateProps {
  title: string;
  /** What makes items appear here, or what to try next. */
  hint?: string;
  className?: string;
  "data-testid"?: string;
}

/** Compact placeholder for a list with nothing to show. */
export function EmptyState({ title, hint, className = "", "data-testid": testId }: EmptyStateProps) {
  return (
    <div
      role="status"
      data-testid={testId}
      className={`rounded-lg border border-dashed border-brand-primary/20 px-6 py-8 text-center ${className}`.trim()}
    >
      <p className="text-sm font-semibold text-brand-primary">{title}</p>
      {hint && <p className="mx-auto mt-1 max-w-md text-sm text-brand-muted">{hint}</p>}
    </div>
  );
}
