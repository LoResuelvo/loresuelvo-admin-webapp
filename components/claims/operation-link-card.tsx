import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { translations } from "@/infrastructure/i18n/translations";

export interface OperationLinkCardProps {
  operationId: string | number;
  className?: string;
}

function LinkIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
  );
}

export function OperationLinkCard({
  operationId,
  className = "",
}: OperationLinkCardProps) {
  const copy = translations.claims.detail;
  const href = ROUTES.operationDetail(operationId);

  return (
    <section
      aria-label={copy.operationTitle}
      className={`rounded-lg border border-brand-primary/10 bg-white p-6 ${className}`.trim()}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex size-8 items-center justify-center rounded-lg bg-brand-secondary/10 text-brand-secondary">
              <LinkIcon />
            </span>
            <h2 className="text-base font-semibold text-brand-primary">
              {copy.operationTitle}
            </h2>
          </div>
          <p className="text-sm text-brand-muted">{copy.operationDescription}</p>
        </div>

        <Link
          href={href}
          data-testid="operation-link"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-secondary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
        >
          <span>{copy.operationBadge}{operationId}</span>
          <ArrowRightIcon />
        </Link>
      </div>
    </section>
  );
}

