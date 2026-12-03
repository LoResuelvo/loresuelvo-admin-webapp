import Link from "next/link";
import type { Consumer } from "@/domain/users/consumer";
import { translations } from "@/infrastructure/i18n/translations";
import { ROUTES } from "@/lib/routes";
import { InitialsAvatar } from "@/components/ui/initials-avatar";

export interface ConsumersViewProps {
  consumers?: Consumer[];
  isLoading?: boolean;
  error?: string | null;
  isForbidden?: boolean;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  onRetry?: () => void;
}

function formatDate(isoOrDate: string): string {
  try {
    const parts = isoOrDate.split("T")[0].split("-");
    if (parts.length === 3) {
      const [year, month, day] = parts;
      return `${day}/${month}/${year}`;
    }
    return isoOrDate;
  } catch {
    return isoOrDate;
  }
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 text-brand-muted"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
      />
    </svg>
  );
}

function ConsumersLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center py-16 text-center"
    >
      <span
        aria-hidden="true"
        className="mb-4 block size-8 rounded-full border-2 border-brand-secondary/20 border-t-brand-secondary motion-safe:animate-spin"
      />
      <p className="text-sm font-medium text-brand-primary/70">
        {translations.users.loading}
      </p>
    </div>
  );
}

function ConsumersForbidden() {
  return (
    <div
      role="alert"
      className="rounded-lg border border-brand-tertiary/60 bg-brand-tertiary-soft p-6 text-center text-brand-tertiary-fg"
    >
      <p className="font-medium">{translations.users.forbidden}</p>
    </div>
  );
}

function ConsumersError({
  error,
  onRetry,
}: {
  error: string;
  onRetry?: () => void;
}) {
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
          {translations.users.retry}
        </button>
      )}
    </div>
  );
}

function ConsumersEmpty() {
  return (
    <div
      role="status"
      className="rounded-lg border border-brand-primary/10 bg-white p-12 text-center"
    >
      <p className="text-base font-medium text-brand-primary/80">
        {translations.users.empty}
      </p>
    </div>
  );
}

function ConsumerRow({ consumer }: { consumer: Consumer }) {

  return (
    <tr className="transition-colors hover:bg-[#f8f9fa]">
      <td className="px-6 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <InitialsAvatar fullName={`${consumer.name} ${consumer.surname}`} photoUrl={consumer.profilePhotoUrl} />
          <div className="min-w-0">
            <Link
              href={ROUTES.consumerDetail(consumer.id)}
              className="block truncate font-semibold text-brand-secondary hover:underline"
            >
              {consumer.name} {consumer.surname}
            </Link>
            <p className="mt-0.5 break-all text-xs text-brand-muted">{consumer.email}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 text-brand-muted">{formatDate(consumer.createdOn)}</td>
    </tr>
  );
}

function ConsumersTable({ consumers }: { consumers: readonly Consumer[] }) {
  const { columns } = translations.users.table;

  return (
    <div className="admin-table-frame">
      <table aria-label={translations.users.table.caption} className="w-full text-left text-sm text-brand-primary">
        <thead className="admin-table-heading">
          <tr>
            <th scope="col" className="px-6 py-4">{columns.user}</th>
            <th scope="col" className="px-6 py-4">{columns.createdOn}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#e8ebee]">
          {consumers.map((consumer) => (
            <ConsumerRow key={consumer.id} consumer={consumer} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ConsumersView({
  consumers = [],
  isLoading = false,
  error = null,
  isForbidden = false,
  searchQuery = "",
  onSearchChange,
  onRetry,
}: ConsumersViewProps) {
  const { search } = translations.users;

  return (
    <div
      id="panel-consumers"
      role="tabpanel"
      aria-labelledby="tab-consumers"
      className="space-y-6"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <label htmlFor="consumer-search" className="sr-only">
            {search.label}
          </label>
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <SearchIcon />
          </div>
          <input
            id="consumer-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder={search.placeholder}
            className="w-full rounded-lg border border-brand-primary/15 bg-white py-2.5 pl-10 pr-4 text-sm text-brand-primary placeholder-brand-muted transition-colors focus:border-brand-secondary focus:outline-hidden focus:ring-1 focus:ring-brand-secondary"
          />
        </div>
      </div>

      {isLoading && <ConsumersLoading />}

      {!isLoading && isForbidden && <ConsumersForbidden />}

      {!isLoading && !isForbidden && error && (
        <ConsumersError error={error} onRetry={onRetry} />
      )}

      {!isLoading && !isForbidden && !error && consumers.length === 0 && (
        <ConsumersEmpty />
      )}

      {!isLoading && !isForbidden && !error && consumers.length > 0 && (
        <ConsumersTable consumers={consumers} />
      )}
    </div>
  );
}
