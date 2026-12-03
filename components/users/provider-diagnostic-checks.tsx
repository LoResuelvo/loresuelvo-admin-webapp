import type { DiagnosticCheck } from "@/domain/users/provider-diagnostic";
import { translations } from "@/infrastructure/i18n/translations";
import { ARGENTINA_TIME_ZONE, formatDateTime } from "@/lib/date-format";
import { statusToneDotClass, type StatusTone } from "@/components/ui/status-tone";

const resultTones: Record<DiagnosticCheck["result"], StatusTone> = {
  pass: "success",
  warning: "pending",
  unknown: "neutral",
};

function ChevronIcon() {
  return (
    <svg aria-hidden="true" className="size-4 shrink-0 text-brand-muted transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
    </svg>
  );
}

/** Collapsed list of the raw checks behind the operational conditions: control, reason and evidence date. */
export function ProviderDiagnosticChecks({ checks }: { checks: DiagnosticCheck[] }) {
  const copy = translations.users.diagnostic.checks;
  if (!checks.length) return null;
  const controls: Record<string, string> = copy.controls;
  const reasons: Record<string, string> = copy.reasons;

  return (
    <section aria-label={copy.title}>
      <details className="group border-t border-brand-border pt-4">
        <summary className="flex w-fit cursor-pointer list-none items-center gap-1.5 rounded-sm text-sm font-semibold text-brand-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-secondary [&::-webkit-details-marker]:hidden">
          {copy.summary}
          <ChevronIcon />
        </summary>
        <ul className="mt-3 divide-y divide-brand-primary/5 text-sm">
          {checks.map((check) => (
            <li key={check.control} className="flex flex-wrap items-center gap-x-3 gap-y-0.5 py-2">
              <span
                aria-hidden="true"
                className={`size-1.5 shrink-0 rounded-full ${statusToneDotClass[resultTones[check.result] ?? "neutral"]}`}
              />
              <span className="font-medium text-brand-primary">{controls[check.control] ?? check.control}</span>
              <span className="text-brand-muted">
                {reasons[check.reasonCode] ?? check.reasonCode}
                <span className="sr-only"> ({copy.results[check.result]})</span>
              </span>
              {check.evidenceOn && (
                <time dateTime={check.evidenceOn} className="ml-auto text-xs tabular-nums text-brand-muted">
                  {formatDateTime(check.evidenceOn, { timeZone: ARGENTINA_TIME_ZONE })}
                </time>
              )}
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
