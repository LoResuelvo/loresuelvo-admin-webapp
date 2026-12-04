"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import type { ProviderDiagnostic } from "@/domain/users/provider-diagnostic";
import { getProviderDiagnosticAction } from "@/app/(dashboard)/usuarios/actions";
import { translations } from "@/infrastructure/i18n/translations";
import { ProviderDiagnosticView } from "./provider-diagnostic-view";
import { ProviderDiagnosticSkeleton } from "./provider-diagnostic-skeleton";

export interface ProviderDiagnosticClientProps {
  id: string | number;
}

interface DiagnosticState {
  data: ProviderDiagnostic | null;
  isLoading: boolean;
  error: string | null;
  isForbidden: boolean;
  isNotFound: boolean;
}

function DiagnosticForbidden() {
  return (
    <div
      role="alert"
      className="rounded-lg border border-brand-tertiary/60 bg-brand-tertiary-soft p-6 text-center text-brand-tertiary-fg"
    >
      <p className="font-medium">{translations.users.diagnostic.forbidden}</p>
    </div>
  );
}

function DiagnosticNotFound() {
  return (
    <div
      role="alert"
      className="rounded-lg border border-brand-primary/10 bg-white p-12 text-center"
    >
      <p className="text-base font-medium text-brand-primary/80">
        {translations.users.diagnostic.notFound}
      </p>
      <div className="mt-4">
        <Link
          href={ROUTES.users}
          className="inline-flex items-center text-sm font-medium text-brand-secondary hover:underline"
        >
          {translations.users.diagnostic.backToList}
        </Link>
      </div>
    </div>
  );
}

function DiagnosticError({
  error,
  onRetry,
}: {
  error: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-brand-danger-line bg-brand-danger-soft p-6 text-center text-brand-danger-strong"
    >
      <p className="font-medium">{error}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center rounded-lg bg-brand-secondary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
        >
          {translations.users.diagnostic.retry}
        </button>
      )}
    </div>
  );
}

function useProviderDiagnostic(id: string | number) {
  const [state, setState] = useState<DiagnosticState>({
    data: null,
    isLoading: true,
    error: null,
    isForbidden: false,
    isNotFound: false,
  });

  const load = useCallback(async () => {
    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
      isForbidden: false,
      isNotFound: false,
    }));
    try {
      const result = await getProviderDiagnosticAction(id);
      if (result.success) {
        setState({
          data: result.data,
          isLoading: false,
          error: null,
          isForbidden: false,
          isNotFound: false,
        });
      } else {
        setState({
          data: null,
          isLoading: false,
          error: result.error,
          isForbidden: result.isForbidden ?? false,
          isNotFound: result.isNotFound ?? false,
        });
      }
    } catch {
      setState({
        data: null,
        isLoading: false,
        error: translations.users.diagnostic.error,
        isForbidden: false,
        isNotFound: false,
      });
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  return { state, reload: load };
}

export function ProviderDiagnosticClient({ id }: ProviderDiagnosticClientProps) {
  const { state, reload } = useProviderDiagnostic(id);

  if (state.isLoading) {
    return <ProviderDiagnosticSkeleton />;
  }

  if (state.isForbidden) {
    return <DiagnosticForbidden />;
  }

  if (state.isNotFound) {
    return <DiagnosticNotFound />;
  }

  if (state.error) {
    return <DiagnosticError error={state.error} onRetry={reload} />;
  }

  if (!state.data) {
    return <DiagnosticNotFound />;
  }

  return <ProviderDiagnosticView diagnostic={state.data} />;
}
