import { translations } from "@/infrastructure/i18n/translations";

export function AccessIssue({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <main className="grid min-h-svh place-items-center bg-brand-neutral px-6 py-12 text-brand-primary">
      <section className="w-full max-w-lg rounded-3xl border border-brand-primary/10 bg-white p-8 text-center sm:p-12">
        <p className="mb-6 text-sm font-semibold text-brand-secondary">{translations.auth.brand} · {translations.auth.area}</p>
        <p role="alert" className="text-lg leading-relaxed">{message}</p>
        {onRetry && (
          <button type="button" onClick={onRetry} className="mt-8 min-h-14 w-full rounded-lg bg-brand-secondary px-6 py-4 font-semibold text-white transition-colors hover:bg-brand-secondary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-secondary motion-reduce:transition-none">
            {translations.auth.retry}
          </button>
        )}
      </section>
    </main>
  );
}
