import type { FunnelStepData } from "./types";
import { formatDurationMinutes, formatPercentage } from "./formatters";
import { translations } from "@/infrastructure/i18n/translations";

export interface FunnelChartProps {
  steps: readonly FunnelStepData[];
}

function FunnelChartRow({ step }: { step: FunnelStepData }) {
  const t = translations.metrics;
  const widthPercent = step.count === 0
    ? 0
    : Math.max(0, Math.min(100, Math.round((step.conversionFromStart ?? 0) * 100)));

  return (
    <div
      data-testid={`funnel-chart-step-${step.stepName}`}
      className="space-y-1.5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-xs">
        <span className="font-medium text-brand-primary">
          {step.label}
        </span>
        <div className="flex flex-wrap items-baseline gap-x-3 whitespace-nowrap text-brand-muted">
          <span className="font-semibold text-brand-primary">
            {step.count.toLocaleString("es-AR")}
          </span>
          <span>
            ({step.conversionFromStart === null ? t.unavailable : `${formatPercentage(step.conversionFromStart)} ${t.fromInitialBase}`})
          </span>
          {step.avgDurationMinutes ? (
            <span className="text-[11px] text-brand-muted/80">
              {formatDurationMinutes(step.avgDurationMinutes)}
            </span>
          ) : null}
        </div>
      </div>

      <div className="w-full bg-brand-neutral rounded-lg h-7 p-1 flex items-center">
        <div
          data-testid={`funnel-chart-bar-${step.stepName}`}
          role="progressbar"
          aria-valuenow={widthPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${step.label}: ${step.conversionFromStart === null ? t.unavailable : `${formatPercentage(step.conversionFromStart)} ${t.fromInitialBase}`}`}
          className={`min-w-0 bg-brand-secondary h-full rounded-md transition-all duration-300 flex items-center text-[11px] font-semibold text-white justify-end ${widthPercent > 0 ? "px-2" : "px-0"}`}
          style={{ width: `${widthPercent}%` }}
        >
          {widthPercent >= 20 ? formatPercentage(step.conversionFromStart) : ""}
        </div>
      </div>
    </div>
  );
}

export function FunnelChart({ steps }: FunnelChartProps) {
  return (
    <section
      aria-label={translations.metrics.chartAriaLabel}
      className="p-6 rounded-lg bg-white border border-brand-primary/10"
    >
      <h2 className="text-base font-semibold text-brand-primary mb-4">
        {translations.metrics.chartTitle}
      </h2>

      <div className="space-y-4">
        {steps.map((step) => (
          <FunnelChartRow key={step.stepName} step={step} />
        ))}
      </div>
    </section>
  );
}
