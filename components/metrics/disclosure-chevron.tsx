/** Summary styling for `<details>` that hides the native marker in favor of `DisclosureChevron`. */
export const disclosureSummaryClassName =
  "flex w-fit cursor-pointer list-none items-center gap-1.5 rounded-sm font-semibold text-brand-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-secondary [&::-webkit-details-marker]:hidden";

/** Chevron that rotates when the parent `<details className="group">` opens. */
export function DisclosureChevron() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0 text-brand-muted transition-transform group-open:rotate-180"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
    </svg>
  );
}
