"use client";

import { useCallback, useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import type { Claim, ClaimPage } from "@/domain/claims/claim";
import { translations } from "@/infrastructure/i18n/translations";
import { ROUTES } from "@/lib/routes";
import { getClaimsAction } from "@/app/(dashboard)/reclamos/actions";
import { ClaimsFilters, type ClaimsFiltersState } from "./claims-filters";
import { ClaimsTable } from "./claims-table";

function ClaimsForbidden({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-brand-tertiary/60 bg-brand-tertiary-soft p-6 text-center text-brand-tertiary-fg"
    >
      <p className="font-medium">{message}</p>
    </div>
  );
}

function ClaimsError({ error, onRetry }: { error: string; onRetry: () => void }) {
  return (
    <div role="alert" className="rounded-lg border border-brand-danger-line bg-brand-danger-soft p-6 text-center text-brand-danger-strong">
      <p className="font-medium">{error}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 inline-flex items-center rounded-lg bg-brand-secondary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
      >
        {translations.claims.retry}
      </button>
    </div>
  );
}

function ClaimsSkeleton() {
  return (
    <div aria-busy="true" aria-label="Cargando reclamos" className="space-y-4">
      <div className="h-64 animate-pulse rounded-lg border border-brand-primary/10 bg-white" />
    </div>
  );
}

interface ClaimsState {
  loading: boolean;
  error: string | null;
  forbidden: boolean;
}

function useClaims(filters: ClaimsFiltersState, page: number) {
  const copy = translations.claims;
  const generation = useRef(0);
  const [resultPage, setResultPage] = useState<ClaimPage | null>(null);
  const [status, setStatus] = useState<ClaimsState>({
    loading: true,
    error: null,
    forbidden: false,
  });

  const loadClaims = useCallback(async () => {
    const requestId = ++generation.current;
    setStatus({ loading: true, error: null, forbidden: false });
    try {
      const result = await getClaimsAction({ ...filters, page });
      if (requestId !== generation.current) return;
      if (result.success) {
        setResultPage(result.data);
        setStatus({ loading: false, error: null, forbidden: false });
      } else {
        setStatus({ loading: false, error: result.error, forbidden: Boolean(result.isForbidden) });
      }
    } catch {
      if (requestId !== generation.current) return;
      setStatus({ loading: false, error: copy.error, forbidden: false });
    }
  }, [filters, page, copy.error]);

  useEffect(() => {
    void loadClaims();
    return () => {
      generation.current += 1;
    };
  }, [loadClaims]);

  const claims = resultPage?.items ?? [];
  const totalPages = resultPage ? Math.max(1, Math.ceil(resultPage.total / resultPage.limit)) : 1;

  return {
    claims,
    totalPages,
    status,
    loadClaims,
  };
}

interface ClaimsPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
}

function ClaimsPagination({ page, totalPages, onPageChange }: ClaimsPaginationProps) {
  const copy = translations.claims;
  return (
    <nav aria-label={copy.paginationLabel} className="flex items-center gap-3">
      <button type="button" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        {copy.previousPage}
      </button>
      <span>
        {copy.page} {page} / {totalPages}
      </span>
      <button type="button" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
        {copy.nextPage}
      </button>
    </nav>
  );
}

export function ClaimsInboxPage() {
  const router = useRouter();
  const copy = translations.claims;
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<ClaimsFiltersState>({ status: "", q: "" });
  const { claims, totalPages, status, loadClaims } = useClaims(filters, page);
  const { loading: isLoading, error, forbidden: isForbidden } = status;

  const handleSelectClaim = (claim: Claim) => {
    router.push(ROUTES.claimDetail(claim.id));
  };

  const hasActiveFilters = filters.status !== "" || filters.q !== "";

  return (
    <div className="space-y-6">
      <ClaimsFilters
        filters={filters}
        onChange={(next) => {
          setFilters(next);
          setPage(1);
        }}
      />

      {isForbidden ? (
        <ClaimsForbidden message={error ?? copy.forbidden} />
      ) : error ? (
        <ClaimsError error={error} onRetry={loadClaims} />
      ) : isLoading ? (
        <ClaimsSkeleton />
      ) : (
        <ClaimsTable
          claims={claims}
          onSelectClaim={handleSelectClaim}
          emptyMessage={hasActiveFilters ? copy.table.emptyFiltered : copy.table.empty}
        />
      )}
      {!isLoading && !error && !isForbidden && totalPages > 1 && (
        <ClaimsPagination page={page} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  );
}
