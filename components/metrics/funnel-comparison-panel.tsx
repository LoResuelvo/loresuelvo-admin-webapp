"use client";

import type { FunnelCohort, FunnelSource } from "@/domain/metrics/funnel";
import { translations } from "@/infrastructure/i18n/translations";
import { FunnelOverviewCard } from "./funnel-overview-card";
import { FunnelChart } from "./funnel-chart";
import { FunnelStepsTable } from "./funnel-steps-table";

export interface FunnelComparisonPanelProps {
  source: FunnelSource;
  title: string;
  criterionText: string;
  initialUnitText: string;
  cohort: FunnelCohort;
  panelTestId: string;
  criterionTestId: string;
  initialUnitTestId: string;
}

function PanelSteps({ steps }: { steps: FunnelCohort["steps"] }) {
  const t = translations.metrics;
  return (
    <section aria-label={t.stepsAriaLabel} className="space-y-3">
      <h3 className="text-base font-semibold text-brand-primary">{t.comparisonStepsTitle}</h3>
      <FunnelStepsTable steps={steps} />
      <p data-testid="funnel-delays-notice" className="text-xs text-brand-muted">
        {t.delays.notice}
      </p>
    </section>
  );
}

export function FunnelComparisonPanel({
  source,
  title,
  criterionText,
  initialUnitText,
  cohort,
  panelTestId,
  criterionTestId,
  initialUnitTestId,
}: FunnelComparisonPanelProps) {
  const t = translations.metrics;

  return (
    <section
      data-testid={panelTestId}
      aria-label={title}
      className="space-y-6 rounded-lg border border-brand-primary/10 bg-white p-4 lg:p-6"
    >
      <div className="space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-brand-primary">{title}</h2>
          <span
            data-testid={criterionTestId}
            className="text-xs font-medium text-brand-muted bg-white px-2.5 py-1 rounded-md border border-brand-primary/10"
          >
            {criterionText}
          </span>
        </div>
        <p data-testid={initialUnitTestId} className="text-xs text-brand-muted">
          {t.initialUnitLabel}: {initialUnitText}
        </p>
      </div>

      <FunnelOverviewCard
        source={source}
        initialUnit="request"
        globalConversionRate={cohort.globalConversionRate}
        globalConversionNumerator={cohort.globalConversionNumerator}
        globalConversionDenominator={cohort.globalConversionDenominator}
      />

      <FunnelChart steps={cohort.steps} />

      <PanelSteps steps={cohort.steps} />
    </section>
  );
}
