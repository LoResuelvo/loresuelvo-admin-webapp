import type { FunnelStepData } from "./types";
import { formatDurationMinutes, formatPercentage } from "./formatters";
import { translations } from "@/infrastructure/i18n/translations";
import { EmptyValue } from "@/components/ui/empty-value";

export interface FunnelStepsTableProps {
  steps: readonly FunnelStepData[];
}

function ConversionFromStart({ step }: { step: FunnelStepData }) {
  const t = translations.metrics;
  const progressPercent = step.count === 0
    ? 0
    : Math.min(100, Math.round((step.conversionFromStart ?? 0) * 100));

  return (
    <div className="flex items-center justify-end gap-2">
      {step.conversionFromStart === null ? (
        <EmptyValue label={t.unavailable} />
      ) : (
        <span>{formatPercentage(step.conversionFromStart)}</span>
      )}
      <div className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-brand-neutral sm:block">
        <div
          className="h-full rounded-full bg-brand-secondary"
          data-testid={`funnel-step-progress-${step.stepName}`}
          style={{ width: `${progressPercent}%` }}
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${step.label}: ${step.conversionFromStart === null ? t.unavailable : `${formatPercentage(step.conversionFromStart)} ${t.fromInitialBase}`}`}
        />
      </div>
    </div>
  );
}

function ConversionFromPrevious({ step }: { step: FunnelStepData }) {
  const t = translations.metrics;
  const previous = step.conversionFromPrevious;

  return (
    <span data-testid={`retention-${step.stepName}`}>
      {!previous ? (
        <EmptyValue label={t.unavailable} />
      ) : (
        <>
          {previous.rate === null ? <EmptyValue label={t.unavailable} /> : formatPercentage(previous.rate)}
          {" "}
          <span className="text-xs text-brand-muted">
            ({previous.numerator} {t.stepOf} {previous.denominator})
          </span>
        </>
      )}
    </span>
  );
}

function AverageDuration({ step }: { step: FunnelStepData }) {
  const t = translations.metrics;
  const hasObservations =
    step.delayObservations !== undefined && step.delayObservations !== null && step.avgDurationMinutes !== null;

  return (
    <>
      <span data-testid={`duration-${step.stepName}`}>
        {step.avgDurationMinutes === null || step.avgDurationMinutes === undefined ? (
          <EmptyValue label={t.noData} />
        ) : (
          formatDurationMinutes(step.avgDurationMinutes)
        )}
      </span>
      {hasObservations ? (
        <span data-testid={`delay-observations-${step.stepName}`} className="block text-[11px] text-brand-muted">
          {step.delayObservations}{" "}
          {step.delayObservations === 1 ? t.delays.observationSingular : t.delays.observationPlural}
        </span>
      ) : null}
    </>
  );
}

/** Stage-by-stage detail: cases, share of the initial base, conversion from the previous stage and delay. */
export function FunnelStepsTable({ steps }: FunnelStepsTableProps) {
  const t = translations.metrics.stepsTable;

  return (
    <div className="admin-table-frame">
      <table className="w-full min-w-[640px] text-left text-sm text-brand-primary">
        <caption className="sr-only">{t.caption}</caption>
        <thead className="admin-table-heading">
          <tr>
            <th scope="col" className="px-3 py-2.5">{t.stage}</th>
            <th scope="col" className="px-3 py-2.5 text-right">{t.cases}</th>
            <th scope="col" className="px-3 py-2.5 text-right">{t.fromInitialBase}</th>
            <th scope="col" className="px-3 py-2.5 text-right">{t.fromPrevious}</th>
            <th scope="col" className="px-3 py-2.5 text-right">{t.averageDuration}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-divider tabular-nums">
          {steps.map((step) => (
            <tr key={step.stepName} data-testid={`funnel-step-${step.stepName}`}>
              <th scope="row" className="px-3 py-2.5 font-medium">{step.label}</th>
              <td className="px-3 py-2.5 text-right font-semibold">
                <span>{step.count.toLocaleString("es-AR")}</span>
              </td>
              <td className="px-3 py-2.5 text-right">
                <ConversionFromStart step={step} />
              </td>
              <td className="px-3 py-2.5 text-right">
                <ConversionFromPrevious step={step} />
              </td>
              <td className="px-3 py-2.5 text-right">
                <AverageDuration step={step} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
