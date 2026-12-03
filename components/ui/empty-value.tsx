export interface EmptyValueProps {
  /** Accessible description of the missing value (e.g. "Información no disponible"). */
  readonly label: string;
}

/** Muted em dash for missing data; keeps a readable label for assistive tech. */
export function EmptyValue({ label }: EmptyValueProps) {
  return (
    <span title={label} className="text-brand-muted/60">
      <span aria-hidden="true">—</span>
      <span className="sr-only">{label}</span>
    </span>
  );
}
