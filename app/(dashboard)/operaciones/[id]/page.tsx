import Link from "next/link";
import { translations } from "@/infrastructure/i18n/translations";
import { ROUTES } from "@/lib/routes";
import { OperationDetailClient } from "@/components/operations/operation-detail-client";

export interface OperationDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function OperationDetailPage({ params }: OperationDetailPageProps) {
  const { id } = await params;
  const copy = translations.operations.detail;

  return (
    <section aria-label={copy.title} className="max-w-4xl space-y-6">
      <div>
        <Link
          href={ROUTES.operations}
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-secondary hover:text-brand-secondary-hover transition-colors"
        >
          <svg
            aria-hidden="true"
            className="size-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
          {copy.backToList}
        </Link>
      </div>

      <header className="border-b border-brand-primary/10 pb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-brand-primary">
          {copy.title}
        </h1>
      </header>

      <OperationDetailClient id={id} />
    </section>
  );
}
