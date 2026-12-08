import type { TimelineMilestone } from "@/domain/operations/unified-operation-detail";
import type { OperationStatus } from "@/domain/operations/operation-summary";
import { operationJourney, type JourneyStep } from "@/domain/operations/operation-journey";
import { translations } from "@/infrastructure/i18n/translations";
import { formatDateTime } from "@/lib/date-format";

export interface OperationTimelineProps {
  readonly milestones: readonly TimelineMilestone[];
  readonly status?: OperationStatus | null;
}

function stepTitle(step: JourneyStep): string {
  const known = translations.operations.timeline[step.type as keyof typeof translations.operations.timeline];
  return known ?? (step.reached ? step.title : step.type);
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  );
}

function TimelineItem({ step, index }: { step: JourneyStep; index: number }) {
  return (
    <li
      data-testid={step.reached ? "timeline-milestone" : "timeline-upcoming"}
      className="relative flex min-w-0 items-start gap-3 sm:flex-1 sm:flex-col sm:gap-2"
    >
      <div
        data-testid={step.reached ? "milestone-step" : "upcoming-step"}
        aria-label={`${translations.operations.timelineSection.step} ${index + 1}`}
        className={step.reached
          ? "relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-secondary text-white"
          : "relative z-10 size-6 shrink-0 rounded-full border-2 border-brand-primary/20 bg-white"}
      >
        {step.reached && <CheckIcon />}
      </div>
      <div className="min-w-0">
        <p className={`text-sm font-semibold ${step.reached ? "text-brand-primary" : "text-brand-muted"}`}>{stepTitle(step)}</p>
        {step.reached ? (
          <time dateTime={step.timestamp} className="mt-0.5 block text-xs tabular-nums text-brand-muted">
            {formatDateTime(step.timestamp)}
          </time>
        ) : (
          <p className="mt-0.5 text-xs text-brand-muted">{translations.operations.timelineSection.pending}</p>
        )}
      </div>
    </li>
  );
}

/** Compact summary of the service milestones, shown at the top of the operation file. */
export function OperationTimeline({ milestones, status = null }: OperationTimelineProps) {
  const copy = translations.operations.timelineSection;
  const steps = operationJourney(milestones, status);

  return (
    <section
      data-testid="operation-timeline"
      aria-label={copy.ariaLabel}
      className="admin-detail-section"
    >
      <h2 className="text-base font-semibold text-brand-primary">{copy.title}</h2>

      <div className="mt-4">
        {milestones.length === 0 ? (
          <p className="text-sm text-brand-muted">{copy.empty}</p>
        ) : (
          <ol className="relative flex flex-col gap-4 sm:flex-row sm:gap-6">
            <span aria-hidden="true" className="absolute left-3 top-3 bottom-3 w-px bg-brand-primary/15 sm:inset-x-3 sm:bottom-auto sm:left-3 sm:h-px sm:w-auto" />
            {steps.map((step, idx) => (
              <TimelineItem key={`${step.type}-${idx}`} step={step} index={idx} />
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
