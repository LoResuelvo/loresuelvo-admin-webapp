import { translations } from "@/infrastructure/i18n/translations";
import type { FunnelInitialUnit, FunnelSource } from "@/domain/metrics/funnel";
import { formatPercentage } from "./formatters";
import { DisclosureChevron, disclosureSummaryClassName } from "./disclosure-chevron";

export interface FunnelOverviewCardProps {
  source: FunnelSource;
  initialUnit: FunnelInitialUnit;
  globalConversionRate: number | null;
  globalConversionNumerator: number;
  globalConversionDenominator: number;
}

export function FunnelOverviewCard({
  source,
  initialUnit,
  globalConversionRate,
  globalConversionNumerator,
  globalConversionDenominator,
}: FunnelOverviewCardProps) {
  const t = translations.metrics;
  const formattedRate =
    globalConversionRate === null ? t.unavailable : formatPercentage(globalConversionRate);
  const isAiRequest = source === "ai" && initialUnit === "request";
  const initialUnitLabel = isAiRequest
    ? t.source.initialUnits.ai_request
    : t.source.initialUnits[initialUnit];
  const numeratorLabel = globalConversionNumerator === 1
    ? t.overview.numeratorSingular
    : t.overview.numerator.toLowerCase();
  const description = isAiRequest
    ? t.overview.description.aiComparison
    : t.overview.description[source];

  return (
    <section
      aria-label={t.overview.ariaLabel}
      className="@container rounded-md border border-brand-border bg-white p-5 text-brand-primary sm:p-6"
    >
      <div className="flex flex-col gap-5 @2xl:flex-row @2xl:items-center @2xl:justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-brand-muted">
            {t.overview.performance}
          </p>
          <h2 className="text-lg font-semibold mt-1 tracking-tight">
            {t.globalConversionRate}
          </h2>
          <details className="group mt-3 max-w-md rounded-lg text-sm text-brand-muted">
            <summary className={disclosureSummaryClassName}>
              {t.methodologySummary}
              <DisclosureChevron />
            </summary>
            <p className="pt-2 leading-relaxed">{description}</p>
          </details>
        </div>
  
        <div className="grid w-full gap-3 @sm:grid-cols-2 @2xl:w-auto">
          <div className="border-l-2 border-brand-secondary px-5 py-2">
            <span className="block text-xs font-medium text-brand-muted">
              {t.overview.rate}
            </span>
            <span
              data-testid="global-conversion-rate"
              className="mt-1 block text-3xl font-semibold text-brand-primary tracking-tight"
            >
              {formattedRate}
            </span>
          </div>
  
          <div className="border-l border-brand-border px-5 py-2 text-brand-muted">
            <span className="block text-xs font-medium text-brand-muted">
              {t.overview.numerator} / {t.overview.denominator}
            </span>
            <span
              data-testid="global-conversion-count"
              aria-label={`${globalConversionNumerator} ${numeratorLabel} de ${globalConversionDenominator} ${initialUnitLabel}`}
              className="mt-1 block text-2xl font-semibold tracking-tight text-brand-primary"
            >
              {globalConversionNumerator.toLocaleString("es-AR")} de {globalConversionDenominator.toLocaleString("es-AR")}
            </span>
            <span className="mt-1 block text-xs text-brand-muted">{initialUnitLabel}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
