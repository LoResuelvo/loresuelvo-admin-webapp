import type { TimelineMilestone } from "@/domain/operations/unified-operation-detail";
import { translations } from "@/infrastructure/i18n/translations";
import { formatDateTime } from "@/lib/date-format";

export interface OperationTimelineProps {
  readonly milestones: readonly TimelineMilestone[];
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  );
}

function TimelineItem({ milestone, index }: { milestone: TimelineMilestone; index: number }) {
  return (
    <li
      data-testid="timeline-milestone"
      className="relative flex min-w-0 items-start gap-3 sm:flex-1 sm:flex-col sm:gap-2"
    >
      <div
        data-testid="milestone-step"
        aria-label={`${translations.operations.timelineSection.step} ${index + 1}`}
        className="relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-secondary text-white"
      >
        <CheckIcon />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-brand-primary">{milestone.title}</p>
        <time dateTime={milestone.timestamp} className="mt-0.5 block text-xs tabular-nums text-brand-muted">
          {formatDateTime(milestone.timestamp)}
        </time>
      </div>
    </li>
  );
}

/** Compact summary of the service milestones, shown at the top of the operation file. */
export function OperationTimeline({ milestones }: OperationTimelineProps) {
  const copy = translations.operations.timelineSection;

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
            {milestones.map((milestone, idx) => (
              <TimelineItem
                key={`${milestone.type}-${milestone.timestamp}-${idx}`}
                milestone={milestone}
                index={idx}
              />
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
